import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFrameMetadata,
  calculateEndToEndLatencyMs,
  createRafPollController,
  formatLatencyBadge,
  hasTelemetryValueChanged,
  selectActiveCursorCoords,
  shouldDispatchStatusPoll,
  smoothLatencyMs,
} from './telemetry_latency.mjs';

test('calculateEndToEndLatencyMs compares frame timestamp directly to current time on same clock', () => {
  const nowMs = 1_700_000_000_100;
  const frameTimestampMs = 1_700_000_000_072;
  const latency = calculateEndToEndLatencyMs({
    frameTimestampMs,
    nowMs,
    serverTimeMs: nowMs - 4,
    requestStartMs: nowMs - 8,
    requestEndMs: nowMs,
  });
  assert.equal(latency, 28);
});

test('calculateEndToEndLatencyMs compensates large cross-host clock skew while preserving transit latency', () => {
  // Server clock is 10 seconds behind browser clock
  const serverNowMs = 1_700_000_000_000;
  const clientNowMs = serverNowMs + 10_000;
  const frameTimestampMs = serverNowMs - 25; // Captured 25ms before server responded
  const rttMs = 20;

  const latency = calculateEndToEndLatencyMs({
    frameTimestampMs,
    nowMs: clientNowMs,
    serverTimeMs: serverNowMs,
    requestStartMs: clientNowMs - rttMs,
    requestEndMs: clientNowMs,
  });

  // 25ms server-side capture+pipeline + 10ms one-way network transit = 35ms
  assert.equal(latency, 35);
});

test('calculateEndToEndLatencyMs clamps small negative jitter to 0 and returns null for missing timestamp', () => {
  assert.equal(
    calculateEndToEndLatencyMs({ frameTimestampMs: 1005, nowMs: 1000 }),
    0
  );
  assert.equal(
    calculateEndToEndLatencyMs({ frameTimestampMs: null, nowMs: 1000 }),
    null
  );
  assert.equal(
    calculateEndToEndLatencyMs({ frameTimestampMs: 0, nowMs: 1000 }),
    null
  );
});

test('smoothLatencyMs applies EMA smoothing cleanly', () => {
  assert.equal(smoothLatencyMs(null, 32), 32);
  assert.equal(smoothLatencyMs(20, 40, 0.5), 30);
  assert.equal(smoothLatencyMs(20, null), null);
});

test('formatLatencyBadge returns proper labels and severity thresholds', () => {
  assert.deepEqual(formatLatencyBadge(24, true), {
    text: 'LATENCY: 24 ms',
    severity: 'good',
  });
  assert.deepEqual(formatLatencyBadge(72, true), {
    text: 'LATENCY: 72 ms',
    severity: 'warn',
  });
  assert.deepEqual(formatLatencyBadge(145, true), {
    text: 'LATENCY: 145 ms',
    severity: 'high',
  });
  assert.deepEqual(formatLatencyBadge(24, false), {
    text: 'LATENCY: -- ms',
    severity: 'idle',
  });
  assert.deepEqual(formatLatencyBadge(null, true), {
    text: 'LATENCY: -- ms',
    severity: 'idle',
  });
});

test('buildFrameMetadata produces realistic timestamps when active and null when stopped', () => {
  const nowMs = 1_700_000_000_510;
  const activeMeta = buildFrameMetadata(nowMs, {
    trackingActive: true,
    fps: 30,
    pipelineDelayMs: 14,
  });
  assert.equal(typeof activeMeta.timestamp_ms, 'number');
  const delta = nowMs - activeMeta.timestamp_ms;
  assert.ok(delta >= 14 && delta <= 50, `Expected delta in [14, 50], got ${delta}`);

  const stoppedMeta = buildFrameMetadata(nowMs, { trackingActive: false });
  assert.equal(stoppedMeta.timestamp_ms, null);
  assert.equal(stoppedMeta.seq, 0);
});

test('shouldDispatchStatusPoll enforces interval, in-flight lock, pause, and hidden tab guards', () => {
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 16, lastDispatchMs: -Infinity, minIntervalMs: 120 }),
    true
  );
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 100, lastDispatchMs: 16, minIntervalMs: 120 }),
    false
  );
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 136, lastDispatchMs: 16, minIntervalMs: 120 }),
    true
  );
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 500, lastDispatchMs: 16, minIntervalMs: 120, inFlight: true }),
    false
  );
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 500, lastDispatchMs: 16, minIntervalMs: 120, paused: true }),
    false
  );
  assert.equal(
    shouldDispatchStatusPoll({ nowMs: 500, lastDispatchMs: 16, minIntervalMs: 120, hidden: true }),
    false
  );
});

test('hasTelemetryValueChanged detects changes accurately for DOM diffing', () => {
  assert.equal(hasTelemetryValueChanged('FPS: 30', 'FPS: 30'), false);
  assert.equal(hasTelemetryValueChanged('FPS: 30', 'FPS: 31'), true);
});

test('createRafPollController aligns DOM commits to animation frames and handles visibility cleanly', async () => {
  const scheduled = new Map();
  let nextId = 1;
  let fetchCount = 0;
  const rendered = [];

  const controller = createRafPollController({
    minIntervalMs: 120,
    onFetch: async () => {
      fetchCount += 1;
      return { seq: fetchCount };
    },
    onRender: (payload, ts) => {
      rendered.push({ seq: payload.seq, ts });
    },
    scheduleFrame: (cb) => {
      const id = nextId++;
      scheduled.set(id, cb);
      return id;
    },
    cancelFrame: (id) => {
      scheduled.delete(id);
    },
  });

  const flushFrame = async (timestamp) => {
    const entries = Array.from(scheduled.entries());
    scheduled.clear();
    for (const [, cb] of entries) {
      cb(timestamp);
    }
    await new Promise((resolve) => setImmediate(resolve));
  };

  controller.start();
  assert.equal(scheduled.size, 1);

  // Frame 1 (t=16ms): dispatches first fetch, nothing rendered yet
  await flushFrame(16);
  assert.equal(fetchCount, 1);
  assert.equal(rendered.length, 0);

  // Frame 2 (t=32ms): commits payload #1 inside rAF, does not re-fetch (< 120ms elapsed)
  await flushFrame(32);
  assert.equal(fetchCount, 1);
  assert.deepEqual(rendered, [{ seq: 1, ts: 32 }]);

  // Frame 3 (t=140ms): >= 120ms since t=16ms -> dispatches fetch #2
  await flushFrame(140);
  assert.equal(fetchCount, 2);

  // Frame 4 (t=156ms): commits payload #2 inside rAF
  await flushFrame(156);
  assert.deepEqual(rendered, [
    { seq: 1, ts: 32 },
    { seq: 2, ts: 156 },
  ]);

  // Tab hidden: cancels scheduled animation frame
  controller.setHidden(true);
  assert.equal(scheduled.size, 0);
  assert.equal(controller.getState().hasScheduledFrame, false);

  // Tab visible again: resumes animation frame loop and immediately polls on next frame
  controller.setHidden(false);
  assert.equal(scheduled.size, 1);
  await flushFrame(172);
  assert.equal(fetchCount, 3);

  controller.stop();
  assert.equal(scheduled.size, 0);
});

test('selectActiveCursorCoords prioritizes live hand tracking and falls back to live pointer detection in preview', () => {
  // Active preview with live pointer movement and 0 backend hands -> uses pointer
  assert.deepEqual(
    selectActiveCursorCoords({
      trackingActive: true,
      isPaused: false,
      isBrowserWebcamMode: false,
      serverCursorPos: [960, 540],
      serverHandCount: 0,
      serverCursorChanged: false,
      pointerPos: { x: 420.4, y: 339.7 },
      pointerActive: true,
    }),
    { x: 420, y: 340, source: 'pointer' }
  );

  // Live backend hand detected -> backend hand coordinates take priority
  assert.deepEqual(
    selectActiveCursorCoords({
      trackingActive: true,
      isPaused: false,
      isBrowserWebcamMode: false,
      serverCursorPos: [1200, 300],
      serverHandCount: 1,
      serverCursorChanged: true,
      pointerPos: { x: 420, y: 340 },
      pointerActive: true,
    }),
    { x: 1200, y: 300, source: 'hand' }
  );

  // Tracking stopped -> freezes on server coordinates
  assert.deepEqual(
    selectActiveCursorCoords({
      trackingActive: false,
      serverCursorPos: [960, 540],
      pointerPos: { x: 100, y: 200 },
      pointerActive: true,
    }),
    { x: 960, y: 540, source: 'stopped' }
  );
});


