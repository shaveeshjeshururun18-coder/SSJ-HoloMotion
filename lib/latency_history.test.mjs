import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LATENCY_WINDOW_MS,
  appendLatencySample,
  pruneLatencyWindow,
  computeLatencyWindowStats,
  buildLatencyChartSeries,
  formatRelativeSecondTick,
  getLatencySeverity,
  isWarmupLatencyOutlier,
} from './latency_history.mjs';

test('appendLatencySample keeps only samples within the last 60 seconds and clamps values', () => {
  const base = 1_700_000_000_000;
  let buf = [];
  buf = appendLatencySample(buf, { timestampMs: base, latencyMs: 32, rawLatencyMs: 35 });
  buf = appendLatencySample(buf, { timestampMs: base + 30_000, latencyMs: 48, rawLatencyMs: 52 });
  buf = appendLatencySample(buf, { timestampMs: base + 65_000, latencyMs: 41, rawLatencyMs: 40 });

  assert.equal(buf.length, 2);
  assert.equal(buf[0].timestampMs, base + 30_000);
  assert.equal(buf[1].latencyMs, 41);

  // Invalid samples are ignored without corrupting existing history
  const same = appendLatencySample(buf, { timestampMs: base + 66_000, latencyMs: NaN });
  assert.equal(same.length, 2);

  // Negative values clamp to 0
  const clamped = appendLatencySample(buf, { timestampMs: base + 67_000, latencyMs: -12 });
  assert.equal(clamped[clamped.length - 1].latencyMs, 0);
});

test('appendLatencySample coalesces rapid ticks under minIntervalMs and enforces maxPoints', () => {
  const base = 1_700_000_000_000;
  let buf = [];
  buf = appendLatencySample(buf, { timestampMs: base, latencyMs: 30 }, { minIntervalMs: 500 });
  buf = appendLatencySample(buf, { timestampMs: base + 120, latencyMs: 36 }, { minIntervalMs: 500 });
  assert.equal(buf.length, 1);
  assert.equal(buf[0].latencyMs, 36);

  buf = appendLatencySample(buf, { timestampMs: base + 600, latencyMs: 42 }, { minIntervalMs: 500 });
  assert.equal(buf.length, 2);

  // Enforce maxPoints cap
  let capped = [];
  for (let i = 0; i < 30; i++) {
    capped = appendLatencySample(
      capped,
      { timestampMs: base + i * 1000, latencyMs: 20 + i },
      { maxPoints: 12, minIntervalMs: 0 }
    );
  }
  assert.equal(capped.length, 12);
  assert.equal(capped[0].latencyMs, 38);
  assert.equal(capped[11].latencyMs, 49);
});

test('computeLatencyWindowStats calculates current, avg, min, max, p95, and severity accurately', () => {
  const empty = computeLatencyWindowStats([]);
  assert.equal(empty.status, 'idle');
  assert.equal(empty.sampleCount, 0);
  assert.equal(empty.currentMs, null);

  const samples = [20, 25, 30, 35, 40, 45, 50, 55, 60, 120].map((v, i) => ({
    timestampMs: 1_700_000_000_000 + i * 1000,
    latencyMs: v,
  }));
  const stats = computeLatencyWindowStats(samples);
  assert.equal(stats.sampleCount, 10);
  assert.equal(stats.currentMs, 120);
  assert.equal(stats.minMs, 20);
  assert.equal(stats.maxMs, 120);
  assert.equal(stats.avgMs, 48);
  assert.equal(stats.p95Ms, 120);
  assert.equal(stats.status, 'high');

  assert.equal(getLatencySeverity(42), 'optimal');
  assert.equal(getLatencySeverity(75), 'elevated');
  assert.equal(getLatencySeverity(140), 'high');
});

test('buildLatencyChartSeries projects samples onto [-60, 0] relative seconds with formatted ticks', () => {
  const now = 1_700_000_100_000;
  const samples = [
    { timestampMs: now - 70_000, latencyMs: 99, rawLatencyMs: 99 }, // outside 60s window
    { timestampMs: now - 45_000, latencyMs: 34, rawLatencyMs: 38 },
    { timestampMs: now - 15_000, latencyMs: 42, rawLatencyMs: 40 },
    { timestampMs: now, latencyMs: 28, rawLatencyMs: 27 },
  ];

  const series = buildLatencyChartSeries(samples, now, LATENCY_WINDOW_MS);
  assert.equal(series.length, 3);
  assert.equal(series[0].offsetSec, -45);
  assert.equal(series[1].offsetSec, -15);
  assert.equal(series[2].offsetSec, 0);
  assert.match(series[2].timeLabel, /^\d{2}:\d{2}:\d{2}$/);

  assert.equal(formatRelativeSecondTick(-60), '-60s');
  assert.equal(formatRelativeSecondTick(-15), '-15s');
  assert.equal(formatRelativeSecondTick(0), 'Now');
  assert.equal(pruneLatencyWindow(samples, now).length, 3);
});

test('appendLatencySample filters cold-start warmup spikes without blocking real elevation', () => {
  const base = 1_700_000_000_000;
  let buf = [];
  // Cold-start stall of 4800ms should be rejected
  assert.equal(isWarmupLatencyOutlier(4800, buf), true);
  buf = appendLatencySample(buf, { timestampMs: base, latencyMs: 4800 }, { filterWarmupOutliers: true, minIntervalMs: 0 });
  assert.equal(buf.length, 0);

  // Normal samples populate baseline
  for (let i = 0; i < 6; i++) {
    buf = appendLatencySample(
      buf,
      { timestampMs: base + (i + 1) * 1000, latencyMs: 24 + (i % 4) * 3 },
      { filterWarmupOutliers: true, minIntervalMs: 0 }
    );
  }
  assert.equal(buf.length, 6);

  // Real modest spike (95ms) is retained
  buf = appendLatencySample(buf, { timestampMs: base + 7000, latencyMs: 95 }, { filterWarmupOutliers: true, minIntervalMs: 0 });
  assert.equal(buf.length, 7);
  assert.equal(buf[6].latencyMs, 95);

  // Extreme single stall spike (4200ms) against ~28ms median is filtered
  buf = appendLatencySample(buf, { timestampMs: base + 8000, latencyMs: 4200 }, { filterWarmupOutliers: true, minIntervalMs: 0 });
  assert.equal(buf.length, 7);
});
