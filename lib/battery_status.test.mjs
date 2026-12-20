import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampBatteryPercent,
  classifyBatteryState,
  computeBatteryFillWidth,
  formatBatteryTimeRemaining,
  formatBatterySummary,
} from './battery_status.mjs';

test('clampBatteryPercent normalizes both 0..1 Web Battery ratios and 0..100 percentages', () => {
  assert.equal(clampBatteryPercent(0.84), 84);
  assert.equal(clampBatteryPercent(1), 100);
  assert.equal(clampBatteryPercent(0), 0);
  assert.equal(clampBatteryPercent(67), 67);
  assert.equal(clampBatteryPercent(140), 100);
  assert.equal(clampBatteryPercent(-5), 0);
  assert.equal(clampBatteryPercent(NaN), null);
});

test('classifyBatteryState distinguishes charging, ok, warn, critical, and unknown states', () => {
  assert.equal(classifyBatteryState(85, false, true), 'ok');
  assert.equal(classifyBatteryState(28, false, true), 'warn');
  assert.equal(classifyBatteryState(15, false, true), 'critical');
  assert.equal(classifyBatteryState(12, true, true), 'charging');
  assert.equal(classifyBatteryState(null, false, false), 'unknown');
});

test('computeBatteryFillWidth scales smoothly within SVG bounds', () => {
  assert.equal(computeBatteryFillWidth(100, 12), 12);
  assert.equal(computeBatteryFillWidth(50, 12), 6);
  assert.equal(computeBatteryFillWidth(2, 12), 1.2);
  assert.equal(computeBatteryFillWidth(0, 12), 0);
  assert.equal(computeBatteryFillWidth(null, 12), 0);
});

test('formatBatteryTimeRemaining formats hours/minutes and ignores non-finite values', () => {
  assert.equal(formatBatteryTimeRemaining(8100), '2h 15m');
  assert.equal(formatBatteryTimeRemaining(3600), '1h');
  assert.equal(formatBatteryTimeRemaining(1800), '30m');
  assert.equal(formatBatteryTimeRemaining(Infinity), null);
  assert.equal(formatBatteryTimeRemaining(0), null);
});

test('formatBatterySummary generates concise labels and streaming consumption summaries', () => {
  const active = formatBatterySummary({
    levelPct: 64,
    charging: false,
    dischargingTime: 5400,
    supported: true,
    streaming: true,
    drainDelta: 4,
  });
  assert.equal(active.shortText, '64%');
  assert.match(active.toastText, /Battery 64%/);
  assert.match(active.toastText, /~1h 30m left/);
  assert.match(active.toastText, /-4% this stream/);

  const charging = formatBatterySummary({
    levelPct: 78,
    charging: true,
    chargingTime: 1800,
    supported: true,
  });
  assert.equal(charging.shortText, '78%');
  assert.match(charging.toastText, /Charging \(30m to full\)/);

  const unsupported = formatBatterySummary({ supported: false });
  assert.equal(unsupported.shortText, '--%');
  assert.match(unsupported.ariaLabel, /unavailable/i);
});
