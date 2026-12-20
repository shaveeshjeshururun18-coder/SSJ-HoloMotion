/**
 * Resilient WebSocket telemetry client with exponential-backoff reconnect
 * and graceful HTTP polling fallback signaling.
 */

export function buildTelemetryWsUrl(locationLike = null) {
  const loc = locationLike || (typeof window !== 'undefined' ? window.location : null);
  if (!loc || !loc.host) return 'ws://localhost:3000/ws/telemetry';
  const proto = loc.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${loc.host}/ws/telemetry`;
}

export function createTelemetryWsClient({
  url,
  WebSocketImpl = typeof WebSocket !== 'undefined' ? WebSocket : null,
  onMessage,
  onTransportChange,
  onError,
  initialBackoffMs = 600,
  maxBackoffMs = 12000,
  backoffFactor = 1.8,
  setTimer = (fn, ms) => setTimeout(fn, ms),
  clearTimer = (id) => clearTimeout(id),
} = {}) {
  let ws = null;
  let closed = false;
  let retryAttempt = 0;
  let reconnectTimer = null;
  let transportState = 'polling'; // 'ws' | 'reconnecting' | 'polling' | 'closed'

  function emitTransport(next) {
    if (transportState === next) return;
    transportState = next;
    if (typeof onTransportChange === 'function') {
      onTransportChange(next);
    }
  }

  function scheduleReconnect() {
    if (closed || reconnectTimer !== null) return;
    const delay = Math.min(
      maxBackoffMs,
      Math.round(initialBackoffMs * Math.pow(backoffFactor, retryAttempt))
    );
    retryAttempt += 1;
    emitTransport('polling');
    reconnectTimer = setTimer(() => {
      reconnectTimer = null;
      connect();
    }, delay);
  }

  function connect() {
    if (closed) return false;
    if (typeof WebSocketImpl !== 'function') {
      emitTransport('polling');
      return false;
    }

    const targetUrl = url || buildTelemetryWsUrl();
    try {
      emitTransport(retryAttempt > 0 ? 'reconnecting' : 'polling');
      ws = new WebSocketImpl(targetUrl);
    } catch (err) {
      if (typeof onError === 'function') onError(err);
      scheduleReconnect();
      return false;
    }

    ws.onopen = () => {
      if (closed) {
        try { ws.close(); } catch {}
        return;
      }
      retryAttempt = 0;
      emitTransport('ws');
    };

    ws.onmessage = (event) => {
      if (closed) return;
      try {
        const raw = typeof event?.data === 'string' ? event.data : '';
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (typeof onMessage === 'function') {
          onMessage(parsed, Date.now());
        }
      } catch (err) {
        if (typeof onError === 'function') onError(err);
      }
    };

    ws.onerror = (err) => {
      if (typeof onError === 'function') onError(err);
    };

    ws.onclose = () => {
      ws = null;
      if (closed) {
        emitTransport('closed');
        return;
      }
      scheduleReconnect();
    };

    return true;
  }

  function close() {
    closed = true;
    if (reconnectTimer !== null) {
      clearTimer(reconnectTimer);
      reconnectTimer = null;
    }
    if (ws) {
      try {
        ws.close();
      } catch {}
      ws = null;
    }
    emitTransport('closed');
  }

  function requestSnapshot() {
    if (!ws || ws.readyState !== 1) return false;
    try {
      ws.send(JSON.stringify({ type: 'ping' }));
      return true;
    } catch {
      return false;
    }
  }

  function getState() {
    return {
      transport: transportState,
      isConnected: transportState === 'ws',
      retryAttempt,
      closed,
    };
  }

  return {
    connect,
    close,
    requestSnapshot,
    getState,
  };
}
