/**
 * Pure telemetry latency calculations and frame metadata builders
 * for SSJ HoloMotion Studio.
 */

export const DEFAULT_FRAME_WIDTH = 640;
export const DEFAULT_FRAME_HEIGHT = 480;
export const CLOCK_SKEW_THRESHOLD_MS = 500;

/**
 * Computes end-to-end latency in milliseconds by comparing the camera frame
 * metadata timestamp to the current time.
 *
 * When client and server share a clock (localhost / synchronized clocks),
 * this is directly `nowMs - frameTimestampMs`. If `serverTimeMs` reveals
 * cross-host clock skew (> 500ms), NTP midpoint offset compensation removes
 * static clock offset while preserving true capture + processing + network transit time.
 */
export function calculateEndToEndLatencyMs({
  frameTimestampMs,
  nowMs = Date.now(),
  serverTimeMs = null,
  requestStartMs = null,
  requestEndMs = null,
} = {}) {
  if (!Number.isFinite(frameTimestampMs) || frameTimestampMs <= 0) {
    return null;
  }
  if (!Number.isFinite(nowMs)) {
    return null;
  }

  let effectiveNowMs = nowMs;

  if (Number.isFinite(serverTimeMs) && serverTimeMs > 0) {
    const clientReferenceMs =
      Number.isFinite(requestStartMs) && Number.isFinite(requestEndMs)
        ? (requestStartMs + requestEndMs) / 2
        : nowMs;
    const estimatedClockOffsetMs = clientReferenceMs - serverTimeMs;
    if (Math.abs(estimatedClockOffsetMs) > CLOCK_SKEW_THRESHOLD_MS) {
      effectiveNowMs = nowMs - estimatedClockOffsetMs;
    }
  }

  const rawLatencyMs = effectiveNowMs - frameTimestampMs;
  if (!Number.isFinite(rawLatencyMs)) {
    return null;
  }

  // Clamp tiny sub-millisecond negative jitter to 0 ms and cap stale spikes at 9999 ms
  return Math.max(0, Math.min(9999, Math.round(rawLatencyMs)));
}

/**
 * Exponential moving average smoother for crisp, readable latency readouts.
 */
export function smoothLatencyMs(prevSmoothedMs, sampleMs, alpha = 0.35) {
  if (!Number.isFinite(sampleMs)) {
    return null;
  }
  if (!Number.isFinite(prevSmoothedMs)) {
    return Math.round(sampleMs);
  }
  const clampedAlpha = Math.max(0.05, Math.min(1, alpha));
  return Math.round(prevSmoothedMs * (1 - clampedAlpha) + sampleMs * clampedAlpha);
}

/**
 * Formats the latency telemetry badge text and severity bucket.
 */
export function formatLatencyBadge(latencyMs, isTrackingActive = true) {
  if (!isTrackingActive || !Number.isFinite(latencyMs)) {
    return {
      text: 'LATENCY: -- ms',
      severity: 'idle',
    };
  }

  const rounded = Math.max(0, Math.round(latencyMs));
  let severity = 'good';
  if (rounded > 100) {
    severity = 'high';
  } else if (rounded > 50) {
    severity = 'warn';
  }

  return {
    text: `LATENCY: ${rounded} ms`,
    severity,
  };
}

/**
 * Builds deterministic camera frame metadata for a given capture clock instant.
 */
export function buildFrameMetadata(
  nowMs,
  {
    trackingActive = true,
    fps = 30,
    width = DEFAULT_FRAME_WIDTH,
    height = DEFAULT_FRAME_HEIGHT,
    cameraFormat = '640x480@30fps (MJPG)',
    pipelineDelayMs = 14,
  } = {}
) {
  if (!trackingActive || !Number.isFinite(nowMs)) {
    return {
      timestamp_ms: null,
      seq: 0,
      width,
      height,
      camera_format: cameraFormat,
    };
  }

  const safeFps = Math.max(1, Number.isFinite(fps) ? fps : 30);
  const framePeriodMs = 1000 / safeFps;
  const seq = Math.floor(nowMs / framePeriodMs);
  const frameBoundaryMs = Math.floor(seq * framePeriodMs);
  const timestampMs = Math.max(1, Math.round(frameBoundaryMs - Math.max(0, pipelineDelayMs)));

  return {
    timestamp_ms: timestampMs,
    seq,
    width,
    height,
    camera_format: cameraFormat,
  };
}

/**
 * Determines whether a new /api/status fetch should be dispatched on the
 * current requestAnimationFrame tick without overlapping in-flight requests.
 */
export function shouldDispatchStatusPoll({
  nowMs,
  lastDispatchMs = -Infinity,
  minIntervalMs = 120,
  inFlight = false,
  paused = false,
  hidden = false,
} = {}) {
  if (inFlight || paused || hidden || !Number.isFinite(nowMs)) {
    return false;
  }
  if (!Number.isFinite(lastDispatchMs)) {
    return true;
  }
  const interval = Math.max(0, Number.isFinite(minIntervalMs) ? minIntervalMs : 120);
  return nowMs - lastDispatchMs >= interval;
}

/**
 * Lightweight change detector to prevent redundant DOM textContent / innerHTML
 * mutations inside requestAnimationFrame telemetry commits.
 */
export function hasTelemetryValueChanged(prevValue, nextValue) {
  return prevValue !== nextValue;
}

/**
 * Creates a requestAnimationFrame-driven telemetry poll scheduler that decouples
 * non-overlapping background fetches from vsync-aligned DOM commits.
 */
export function createRafPollController({
  minIntervalMs = 120,
  onFetch,
  onRender,
  scheduleFrame = (cb) => requestAnimationFrame(cb),
  cancelFrame = (id) => cancelAnimationFrame(id),
  getNow = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()),
} = {}) {
  let rafId = null;
  let running = false;
  let inFlight = false;
  let paused = false;
  let hidden = false;
  let lastDispatchMs = -Infinity;
  let pendingPayload = null;
  let hasPendingPayload = false;

  const triggerFetch = (dispatchTimeMs) => {
    inFlight = true;
    lastDispatchMs = dispatchTimeMs;
    let resultPromise;
    try {
      resultPromise = Promise.resolve(onFetch());
    } catch (err) {
      resultPromise = Promise.reject(err);
    }
    resultPromise
      .then((payload) => {
        if (payload !== undefined && payload !== null) {
          pendingPayload = payload;
          hasPendingPayload = true;
        }
      })
      .catch(() => {})
      .finally(() => {
        inFlight = false;
      });
  };

  const step = (frameTimestamp) => {
    rafId = null;
    if (!running || hidden) {
      return;
    }

    const nowMs = Number.isFinite(frameTimestamp) ? frameTimestamp : getNow();

    // Commit latest fetched telemetry strictly inside rAF for vsync alignment
    if (hasPendingPayload && !paused) {
      const payload = pendingPayload;
      pendingPayload = null;
      hasPendingPayload = false;
      if (typeof onRender === 'function') {
        onRender(payload, nowMs);
      }
    }

    // Schedule next non-overlapping fetch when interval has elapsed
    if (
      shouldDispatchStatusPoll({
        nowMs,
        lastDispatchMs,
        minIntervalMs,
        inFlight,
        paused,
        hidden,
      })
    ) {
      triggerFetch(nowMs);
    }

    if (running && !hidden) {
      rafId = scheduleFrame(step);
    }
  };

  return {
    start() {
      if (running) return;
      running = true;
      if (!hidden && rafId === null) {
        rafId = scheduleFrame(step);
      }
    },
    stop() {
      running = false;
      if (rafId !== null) {
        cancelFrame(rafId);
        rafId = null;
      }
    },
    setPaused(nextPaused) {
      paused = Boolean(nextPaused);
      if (paused) {
        pendingPayload = null;
        hasPendingPayload = false;
      } else {
        lastDispatchMs = -Infinity;
      }
    },
    setHidden(nextHidden) {
      hidden = Boolean(nextHidden);
      if (hidden) {
        if (rafId !== null) {
          cancelFrame(rafId);
          rafId = null;
        }
      } else if (running && rafId === null) {
        lastDispatchMs = -Infinity;
        rafId = scheduleFrame(step);
      }
    },
    requestImmediatePoll() {
      lastDispatchMs = -Infinity;
      if (running && !hidden && rafId === null) {
        rafId = scheduleFrame(step);
      }
    },
    getState() {
      return {
        running,
        inFlight,
        paused,
        hidden,
        hasPendingPayload,
        hasScheduledFrame: rafId !== null,
      };
    },
  };
}

/**
 * Selects the authoritative cursor coordinates for the HUD, giving priority to
 * live hand tracking from the backend while allowing vsync-synced local pointer
 * movement detection when idle in browser preview mode.
 */
export function selectActiveCursorCoords({
  trackingActive = true,
  isPaused = false,
  isBrowserWebcamMode = false,
  serverCursorPos = [960, 540],
  serverHandCount = 0,
  serverCursorChanged = false,
  pointerPos = null,
  pointerActive = false,
} = {}) {
  const sx = Array.isArray(serverCursorPos) && Number.isFinite(serverCursorPos[0])
    ? Math.round(serverCursorPos[0])
    : 0;
  const sy = Array.isArray(serverCursorPos) && Number.isFinite(serverCursorPos[1])
    ? Math.round(serverCursorPos[1])
    : 0;

  if (!trackingActive) {
    return { x: sx, y: sy, source: 'stopped' };
  }

  if (serverHandCount > 0 || serverCursorChanged) {
    return { x: sx, y: sy, source: 'hand' };
  }

  if (
    !isPaused &&
    !isBrowserWebcamMode &&
    pointerActive &&
    pointerPos &&
    Number.isFinite(pointerPos.x) &&
    Number.isFinite(pointerPos.y)
  ) {
    return {
      x: Math.round(pointerPos.x),
      y: Math.round(pointerPos.y),
      source: 'pointer',
    };
  }

  return { x: sx, y: sy, source: 'server' };
}

export const DEFAULT_FLASH_THRESHOLDS = {
  fps: 3,
  latency: 12,
  cursorPx: 48,
};

/**
 * Determines whether a telemetry metric changed significantly enough to warrant
 * a subtle visual flash pulse on its badge.
 *
 * Returns `{ shouldFlash, tone, delta }` where `tone` is `'accent'` or `'warn'`.
 */
export function detectTelemetryFlashDelta(kind, prevValue, nextValue, thresholds = DEFAULT_FLASH_THRESHOLDS) {
  if (prevValue === null || prevValue === undefined || nextValue === null || nextValue === undefined) {
    return { shouldFlash: false, tone: 'accent', delta: 0 };
  }

  const cfg = { ...DEFAULT_FLASH_THRESHOLDS, ...(thresholds || {}) };

  if (kind === 'fps') {
    const prevNum = Number(prevValue);
    const nextNum = Number(nextValue);
    if (!Number.isFinite(prevNum) || !Number.isFinite(nextNum)) {
      return { shouldFlash: false, tone: 'accent', delta: 0 };
    }
    const delta = Number((nextNum - prevNum).toFixed(2));
    const shouldFlash = Math.abs(delta) >= cfg.fps;
    return {
      shouldFlash,
      tone: delta < 0 ? 'warn' : 'accent',
      delta,
    };
  }

  if (kind === 'latency') {
    const prevNum = Number(prevValue);
    const nextNum = Number(nextValue);
    if (!Number.isFinite(prevNum) || !Number.isFinite(nextNum)) {
      return { shouldFlash: false, tone: 'accent', delta: 0 };
    }
    const delta = Math.round(nextNum - prevNum);
    const shouldFlash = Math.abs(delta) >= cfg.latency;
    return {
      shouldFlash,
      tone: delta > 0 ? 'warn' : 'accent',
      delta,
    };
  }

  if (kind === 'cursor') {
    const px = Array.isArray(prevValue) ? Number(prevValue[0]) : Number(prevValue?.x);
    const py = Array.isArray(prevValue) ? Number(prevValue[1]) : Number(prevValue?.y);
    const nx = Array.isArray(nextValue) ? Number(nextValue[0]) : Number(nextValue?.x);
    const ny = Array.isArray(nextValue) ? Number(nextValue[1]) : Number(nextValue?.y);
    if (![px, py, nx, ny].every(Number.isFinite)) {
      return { shouldFlash: false, tone: 'accent', delta: 0 };
    }
    const dist = Number(Math.hypot(nx - px, ny - py).toFixed(1));
    return {
      shouldFlash: dist >= cfg.cursorPx,
      tone: 'accent',
      delta: dist,
    };
  }

  if (kind === 'hands') {
    const prevNum = Number(prevValue);
    const nextNum = Number(nextValue);
    if (!Number.isFinite(prevNum) || !Number.isFinite(nextNum)) {
      return { shouldFlash: false, tone: 'accent', delta: 0 };
    }
    const delta = nextNum - prevNum;
    return {
      shouldFlash: delta !== 0,
      tone: nextNum === 0 ? 'warn' : 'accent',
      delta,
    };
  }

  // Discrete state / gesture string transitions
  const prevStr = String(prevValue).trim();
  const nextStr = String(nextValue).trim();
  const changed = Boolean(prevStr && nextStr && prevStr !== nextStr);
  const isWarn = /STOPPED|PAUSED|ERROR|RECONNECT/i.test(nextStr);
  return {
    shouldFlash: changed,
    tone: isWarn ? 'warn' : 'accent',
    delta: changed ? 1 : 0,
  };
}

/**
 * Tracks per-badge telemetry anchor baselines and enforces a per-badge cooldown
 * so badges flash crisply on significant changes (both sudden jumps and deliberate
 * cumulative cursor sweeps) without strobing on minor jitter or first load.
 */
export function createTelemetryFlashTracker({
  cooldownMs = 280,
  thresholds = DEFAULT_FLASH_THRESHOLDS,
} = {}) {
  const anchors = new Map();
  const lastFlashMs = new Map();

  return {
    evaluate(key, kind, nextValue, nowMs = Date.now()) {
      if (nextValue === null || nextValue === undefined) {
        return { shouldFlash: false, tone: 'accent', delta: 0 };
      }

      if (!anchors.has(key)) {
        anchors.set(key, Array.isArray(nextValue) ? [...nextValue] : nextValue);
        return { shouldFlash: false, tone: 'accent', delta: 0 };
      }

      const prevAnchor = anchors.get(key);
      const result = detectTelemetryFlashDelta(kind, prevAnchor, nextValue, thresholds);

      if (!result.shouldFlash) {
        return result;
      }

      const prevTime = lastFlashMs.get(key);
      if (Number.isFinite(prevTime) && nowMs - prevTime < cooldownMs) {
        return { shouldFlash: false, tone: result.tone, delta: result.delta };
      }

      anchors.set(key, Array.isArray(nextValue) ? [...nextValue] : nextValue);
      lastFlashMs.set(key, nowMs);
      return result;
    },
    reset(key) {
      if (key === undefined) {
        anchors.clear();
        lastFlashMs.clear();
      } else {
        anchors.delete(key);
        lastFlashMs.delete(key);
      }
    },
  };
}



