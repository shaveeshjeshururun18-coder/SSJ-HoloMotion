import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTelemetryWsUrl, createTelemetryWsClient } from './telemetry_ws_client.mjs';

class FakeWebSocket {
  static instances = [];
  constructor(url) {
    this.url = url;
    this.readyState = 0;
    this.sent = [];
    this.onopen = null;
    this.onmessage = null;
    this.onerror = null;
    this.onclose = null;
    FakeWebSocket.instances.push(this);
  }
  triggerOpen() {
    this.readyState = 1;
    this.onopen?.();
  }
  triggerMessage(obj) {
    this.onmessage?.({ data: JSON.stringify(obj) });
  }
  triggerClose() {
    this.readyState = 3;
    this.onclose?.();
  }
  send(data) {
    this.sent.push(data);
  }
  close() {
    this.triggerClose();
  }
}

test('buildTelemetryWsUrl matches http/https protocol automatically', () => {
  assert.equal(
    buildTelemetryWsUrl({ protocol: 'http:', host: 'localhost:3000' }),
    'ws://localhost:3000/ws/telemetry'
  );
  assert.equal(
    buildTelemetryWsUrl({ protocol: 'https:', host: 'studio.example.com' }),
    'wss://studio.example.com/ws/telemetry'
  );
});

test('createTelemetryWsClient connects, parses telemetry, and reconnects with exponential backoff', () => {
  FakeWebSocket.instances = [];
  const transports = [];
  const received = [];
  const scheduled = [];
  let nextTimerId = 1;

  const client = createTelemetryWsClient({
    url: 'ws://localhost:3000/ws/telemetry',
    WebSocketImpl: FakeWebSocket,
    onTransportChange: (state) => transports.push(state),
    onMessage: (payload) => received.push(payload),
    initialBackoffMs: 500,
    maxBackoffMs: 2000,
    backoffFactor: 2,
    setTimer: (fn, ms) => {
      const id = nextTimerId++;
      scheduled.push({ id, fn, ms });
      return id;
    },
    clearTimer: (id) => {
      const idx = scheduled.findIndex((t) => t.id === id);
      if (idx >= 0) scheduled.splice(idx, 1);
    },
  });

  client.connect();
  assert.equal(FakeWebSocket.instances.length, 1);
  const ws1 = FakeWebSocket.instances[0];
  ws1.triggerOpen();
  assert.equal(client.getState().isConnected, true);
  assert.equal(transports.at(-1), 'ws');

  ws1.triggerMessage({ type: 'telemetry', data: { fps: 60 } });
  assert.equal(received.length, 1);
  assert.equal(received[0].data.fps, 60);

  assert.equal(client.requestSnapshot(), true);
  assert.equal(ws1.sent.length, 1);

  // Drop socket -> falls back to polling and schedules reconnect
  ws1.triggerClose();
  assert.equal(client.getState().transport, 'polling');
  assert.equal(scheduled.length, 1);
  assert.equal(scheduled[0].ms, 500);

  // Run retry #1 and drop again -> backoff doubles
  const retry1 = scheduled.shift();
  retry1.fn();
  assert.equal(FakeWebSocket.instances.length, 2);
  FakeWebSocket.instances[1].triggerClose();
  assert.equal(scheduled.length, 1);
  assert.equal(scheduled[0].ms, 1000);

  // Close client cleanly cancels pending timer
  client.close();
  assert.equal(scheduled.length, 0);
  assert.equal(client.getState().transport, 'closed');
});

test('createTelemetryWsClient stays in polling mode when WebSocket is unavailable', () => {
  const states = [];
  const client = createTelemetryWsClient({
    WebSocketImpl: null,
    onTransportChange: (s) => states.push(s),
  });
  assert.equal(client.connect(), false);
  assert.equal(client.getState().transport, 'polling');
});
