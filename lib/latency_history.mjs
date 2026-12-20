/**
 * Pure 60-second rolling latency telemetry buffer, statistics, and
 * Recharts series builder for SSJ HoloMotion Studio.
 */

export const LATENCY_WINDOW_MS = 60_000;
export const DEFAULT_MAX_LATENCY_SAMPLES = 240;

/**
 * Classifies latencyMs into severity tiers matching the Studio telemetry HUD.
 */
export function getLatencySeverity(latencyMs) {
  if (!Number.isFinite(latencyMs)) return 'idle';
  if (latencyMs > 100) return 'high';
  if (latencyMs > 50) return 'elevated';
  return 'optimal';
}

/**
 * Removes samples outside the rolling `[nowMs - windowMs, nowMs]` window.
 */
export function pruneLatencyWindow(samples, nowMs = Date.now(), windowMs = LATENCY_WINDOW_MS) {
  if (!Array.isArray(samples) || samples.length === 0) return [];
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  const safeWindow = Math.max(1000, Number.isFinite(windowMs) ? windowMs : LATENCY_WINDOW_MS);
  const cutoff = safeNow - safeWindow;
  return samples.filter(
    (pt) =>
      pt &&
      Number.isFinite(pt.timestampMs) &&
      Number.isFinite(pt.latencyMs) &&
      pt.timestampMs >= cutoff &&
      pt.timestampMs <= safeNow + 2000
  );
}

/**
 * Rejects extreme cold-start / tab-warmup spikes (e.g. > 600ms before a steady
 * baseline exists) so initial load stalls don't pin P95/Peak at ~4,800ms.
 */
export function isWarmupLatencyOutlier(
  latencyMs,
  existingSamples = [],
  { warmupThresholdMs = 180, maxWarmupSamples = 4, spikeFactor = 3.5, minAbsoluteSpikeMs = 220 } = {}
) {
  if (!Number.isFinite(latencyMs)) return true;
  if (!Array.isArray(existingSamples) || existingSamples.length === 0) {
    return latencyMs > warmupThresholdMs;
  }
  if (existingSamples.length < maxWarmupSamples) {
    return latencyMs > warmupThresholdMs;
  }
  // If we already have a healthy baseline, ignore single extreme stall spikes
  const recent = existingSamples.slice(-8).map((s) => s.latencyMs).filter(Number.isFinite);
  if (recent.length >= 4) {
    const sorted = [...recent].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    if (median <= 120 && latencyMs > Math.max(minAbsoluteSpikeMs, median * spikeFactor)) {
      return true;
    }
  }
  return false;
}

/**
 * Appends a new telemetry sample `{ timestampMs, latencyMs, rawLatencyMs }`
 * and enforces the 60-second sliding window + optional sample throttle/cap.
 */
export function appendLatencySample(
  samples,
  { timestampMs = Date.now(), latencyMs, rawLatencyMs = null } = {},
  {
    windowMs = LATENCY_WINDOW_MS,
    maxPoints = DEFAULT_MAX_LATENCY_SAMPLES,
    minIntervalMs = 250,
    filterWarmupOutliers = false,
    warmupThresholdMs = 180,
  } = {}
) {
  const safeNow = Number.isFinite(timestampMs) ? Math.round(timestampMs) : Date.now();
  const pruned = pruneLatencyWindow(samples, safeNow, windowMs);

  if (!Number.isFinite(latencyMs)) {
    return pruned;
  }

  const clampedLatency = Math.max(0, Math.min(9999, Math.round(latencyMs)));
  if (
    filterWarmupOutliers &&
    isWarmupLatencyOutlier(clampedLatency, pruned, { warmupThresholdMs })
  ) {
    return pruned;
  }

  const clampedRaw = Number.isFinite(rawLatencyMs)
    ? Math.max(0, Math.min(9999, Math.round(rawLatencyMs)))
    : clampedLatency;

  const prev = pruned[pruned.length - 1];
  const minStep = Math.max(0, Number.isFinite(minIntervalMs) ? minIntervalMs : 0);

  let next;
  if (prev && safeNow - prev.timestampMs < minStep) {
    // Coalesce rapid ticks inside the active bucket while keeping bucket start time
    next = pruned.slice(0, -1).concat({
      timestampMs: prev.timestampMs,
      latencyMs: clampedLatency,
      rawLatencyMs: clampedRaw,
    });
  } else {
    next = pruned.concat({
      timestampMs: safeNow,
      latencyMs: clampedLatency,
      rawLatencyMs: clampedRaw,
    });
  }

  const safeMax = Math.max(10, Math.round(Number(maxPoints) || DEFAULT_MAX_LATENCY_SAMPLES));
  return next.length > safeMax ? next.slice(next.length - safeMax) : next;
}

/**
 * Computes summary telemetry statistics over the active 60-second buffer.
 */
export function computeLatencyWindowStats(samples) {
  if (!Array.isArray(samples) || samples.length === 0) {
    return {
      currentMs: null,
      avgMs: null,
      minMs: null,
      maxMs: null,
      p95Ms: null,
      sampleCount: 0,
      status: 'idle',
    };
  }

  const values = [];
  let sum = 0;
  let minMs = Infinity;
  let maxMs = -Infinity;

  for (const pt of samples) {
    if (!pt || !Number.isFinite(pt.latencyMs)) continue;
    const v = pt.latencyMs;
    values.push(v);
    sum += v;
    if (v < minMs) minMs = v;
    if (v > maxMs) maxMs = v;
  }

  if (values.length === 0) {
    return {
      currentMs: null,
      avgMs: null,
      minMs: null,
      maxMs: null,
      p95Ms: null,
      sampleCount: 0,
      status: 'idle',
    };
  }

  const currentMs = values[values.length - 1];
  const avgMs = Math.round(sum / values.length);
  const sorted = [...values].sort((a, b) => a - b);
  const p95Idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(sorted.length * 0.95) - 1));
  const p95Ms = sorted[p95Idx];

  return {
    currentMs,
    avgMs,
    minMs,
    maxMs,
    p95Ms,
    sampleCount: values.length,
    status: getLatencySeverity(currentMs),
  };
}

/**
 * Formats an exact wall-clock timestamp into HH:MM:SS for chart tooltips.
 */
export function formatClockLabel(timestampMs) {
  if (!Number.isFinite(timestampMs)) return '--:--:--';
  const d = new Date(timestampMs);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

/**
 * Formats relative X-axis ticks (`-60s`, `-45s`, `-30s`, `-15s`, `Now`).
 */
export function formatRelativeSecondTick(offsetSec) {
  const n = Math.round(Number(offsetSec));
  if (!Number.isFinite(n)) return '';
  if (n >= 0) return 'Now';
  return `${n}s`;
}

/**
 * Transforms buffered samples into Recharts data points projected onto
 * the rolling `[-60, 0]` relative seconds axis.
 */
export function buildLatencyChartSeries(samples, nowMs = Date.now(), windowMs = LATENCY_WINDOW_MS) {
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  const safeWindowSec = Math.max(5, Math.round((Number.isFinite(windowMs) ? windowMs : LATENCY_WINDOW_MS) / 1000));
  const pruned = pruneLatencyWindow(samples, safeNow, safeWindowSec * 1000);

  return pruned.map((pt) => {
    const rawOffset = (pt.timestampMs - safeNow) / 1000;
    const offsetSec = Math.max(-safeWindowSec, Math.min(0, Math.round(rawOffset * 10) / 10));
    return {
      offsetSec,
      latencyMs: pt.latencyMs,
      rawLatencyMs: Number.isFinite(pt.rawLatencyMs) ? pt.rawLatencyMs : pt.latencyMs,
      timestampMs: pt.timestampMs,
      timeLabel: formatClockLabel(pt.timestampMs),
    };
  });
}
