import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CALIBRATION,
  ONE_EURO_LIMITS,
  ONE_EURO_PRESETS,
  clampCalibrationParam,
  computeFilterResponseSummary,
  detectActivePreset,
  formatCalibrationParam,
  normalizeCalibrationConfig,
  nudgeCalibrationParam,
} from './one_euro_calibration.mjs';

test('clampCalibrationParam bounds, rounds, and handles invalid inputs', () => {
  assert.equal(clampCalibrationParam('sensitivity', 1.374), 1.37);
  assert.equal(clampCalibrationParam('sensitivity', 0.1), ONE_EURO_LIMITS.sensitivity.min);
  assert.equal(clampCalibrationParam('sensitivity', 9.9), ONE_EURO_LIMITS.sensitivity.max);
  assert.equal(clampCalibrationParam('sensitivity', 'not-a-number'), DEFAULT_CALIBRATION.sensitivity);

  assert.equal(clampCalibrationParam('minCutoff', 1.449), 1.45);
  assert.equal(clampCalibrationParam('beta', 22.46), 22.5);
  assert.equal(clampCalibrationParam('dCutoff', 0.2), ONE_EURO_LIMITS.dCutoff.min);
  assert.equal(clampCalibrationParam('deadzone', 0.00123), 0.0012);
  assert.equal(clampCalibrationParam('deadzone', -0.001), 0);
});

test('nudgeCalibrationParam increments cleanly without floating-point drift', () => {
  assert.equal(nudgeCalibrationParam('sensitivity', 1.15, 1), 1.16);
  assert.equal(nudgeCalibrationParam('sensitivity', 1.15, -1), 1.14);
  assert.equal(nudgeCalibrationParam('minCutoff', 1.4, 1), 1.45);
  assert.equal(nudgeCalibrationParam('minCutoff', 0.1, -5), 0.1);
  assert.equal(nudgeCalibrationParam('beta', 18.0, 1), 18.5);
  assert.equal(nudgeCalibrationParam('deadzone', 0.0009, 1), 0.001);
  assert.equal(nudgeCalibrationParam('deadzone', 0.0009, -1), 0.0008);
});

test('normalizeCalibrationConfig & detectActivePreset recognize presets and custom values', () => {
  const def = normalizeCalibrationConfig({});
  assert.deepEqual(def, DEFAULT_CALIBRATION);
  assert.equal(detectActivePreset(def), 'balanced');

  assert.equal(detectActivePreset(ONE_EURO_PRESETS.steady), 'steady');
  assert.equal(detectActivePreset(ONE_EURO_PRESETS.snappy), 'snappy');
  assert.equal(detectActivePreset({ ...DEFAULT_CALIBRATION, minCutoff: 1.75 }), 'custom');
});

test('formatCalibrationParam renders fixed decimals and units', () => {
  assert.equal(formatCalibrationParam('sensitivity', 1.1, { includeUnit: true }), '1.10x');
  assert.equal(formatCalibrationParam('minCutoff', 1.4, { includeUnit: true }), '1.40 Hz');
  assert.equal(formatCalibrationParam('beta', 18, { includeUnit: true }), '18.0');
  assert.equal(formatCalibrationParam('deadzone', 0.0009), '0.0009');
});

test('computeFilterResponseSummary produces monotonic cutoff curves and sensible profiles', () => {
  const steady = computeFilterResponseSummary(ONE_EURO_PRESETS.steady);
  const balanced = computeFilterResponseSummary(ONE_EURO_PRESETS.balanced);
  const snappy = computeFilterResponseSummary(ONE_EURO_PRESETS.snappy);

  assert.ok(steady.jitterDampingPct > balanced.jitterDampingPct);
  assert.ok(balanced.jitterDampingPct > snappy.jitterDampingPct);
  assert.ok(snappy.responsivenessPct > balanced.responsivenessPct);
  assert.ok(snappy.fastSweepCutoffHz > steady.fastSweepCutoffHz);
  assert.equal(balanced.curvePoints.length, 16);

  for (let i = 1; i < balanced.curvePoints.length; i += 1) {
    assert.ok(balanced.curvePoints[i].cutoff >= balanced.curvePoints[i - 1].cutoff);
  }
});
