/**
 * SSJ HoloMotion — Precision Gesture Sensitivity & 1€ Jitter Filter Calibration
 *
 * Pure, deterministic parameter bounds, fine-step nudging, presets,
 * and 1€ filter cutoff response curve math shared across desktop, mobile,
 * the browser tracking pipeline, and the configuration server.
 */

export const CALIBRATION_STORAGE_KEY = 'ssj_holomotion_one_euro_calibration_v1';

export const ONE_EURO_LIMITS = Object.freeze({
  sensitivity: Object.freeze({
    key: 'sensitivity',
    label: 'Gesture Sensitivity',
    shortLabel: 'Sensitivity',
    hint: 'Active ergonomic zone scale (lower = larger hand travel, higher = faster cursor)',
    min: 0.4,
    max: 3.0,
    step: 0.01,
    decimals: 2,
    default: 1.15,
    unit: 'x',
  }),
  minCutoff: Object.freeze({
    key: 'minCutoff',
    label: '1€ Min Cutoff (f_c min)',
    shortLabel: 'Min Cutoff',
    hint: 'Resting jitter damping frequency (lower = steadier hold, higher = snappier micro-aim)',
    min: 0.1,
    max: 5.0,
    step: 0.05,
    decimals: 2,
    default: 1.4,
    unit: 'Hz',
  }),
  beta: Object.freeze({
    key: 'beta',
    label: '1€ Speed Slope (β)',
    shortLabel: 'Beta Slope',
    hint: 'Velocity lag reduction (higher = instant catch-up during fast hand sweeps)',
    min: 0.0,
    max: 50.0,
    step: 0.5,
    decimals: 1,
    default: 18.0,
    unit: '',
  }),
  dCutoff: Object.freeze({
    key: 'dCutoff',
    label: '1€ Derivative Cutoff (f_d)',
    shortLabel: 'dCutoff',
    hint: 'Smooths hand velocity estimation before adaptive cutoff scaling',
    min: 0.5,
    max: 5.0,
    step: 0.05,
    decimals: 2,
    default: 1.5,
    unit: 'Hz',
  }),
  deadzone: Object.freeze({
    key: 'deadzone',
    label: 'Micro-Tremor Deadzone',
    shortLabel: 'Deadzone',
    hint: 'Normalized rest radius that suppresses stationary hand tremor',
    min: 0.0,
    max: 0.005,
    step: 0.0001,
    decimals: 4,
    default: 0.0009,
    unit: '',
  }),
});

export const ONE_EURO_PARAM_KEYS = Object.freeze([
  'sensitivity',
  'minCutoff',
  'beta',
  'dCutoff',
  'deadzone',
]);

export const DEFAULT_CALIBRATION = Object.freeze({
  sensitivity: ONE_EURO_LIMITS.sensitivity.default,
  minCutoff: ONE_EURO_LIMITS.minCutoff.default,
  beta: ONE_EURO_LIMITS.beta.default,
  dCutoff: ONE_EURO_LIMITS.dCutoff.default,
  deadzone: ONE_EURO_LIMITS.deadzone.default,
});

export const ONE_EURO_PRESETS = Object.freeze({
  steady: Object.freeze({
    id: 'steady',
    label: 'Ultra Steady',
    badge: 'PRECISION',
    desc: 'Maximum tremor suppression for pixel-accurate clicks & reading',
    sensitivity: 0.9,
    minCutoff: 0.7,
    beta: 9.0,
    dCutoff: 1.2,
    deadzone: 0.0016,
  }),
  balanced: Object.freeze({
    id: 'balanced',
    label: 'Balanced 1€',
    badge: 'STUDIO',
    desc: 'Default Studio curve — steady at rest with zero-lag sweeps',
    sensitivity: 1.15,
    minCutoff: 1.4,
    beta: 18.0,
    dCutoff: 1.5,
    deadzone: 0.0009,
  }),
  snappy: Object.freeze({
    id: 'snappy',
    label: 'Esports Snap',
    badge: 'FAST',
    desc: 'High-speed flick tracking with ultra-low phase lag',
    sensitivity: 1.65,
    minCutoff: 2.6,
    beta: 34.0,
    dCutoff: 2.2,
    deadzone: 0.0003,
  }),
});

function roundToDecimals(value, decimals) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Clamps and quantizes a single calibration parameter cleanly without float drift.
 */
export function clampCalibrationParam(key, rawValue) {
  const spec = ONE_EURO_LIMITS[key];
  if (!spec) {
    throw new Error(`Unknown calibration parameter: ${key}`);
  }
  const parsed = typeof rawValue === 'number' ? rawValue : Number.parseFloat(String(rawValue ?? ''));
  if (!Number.isFinite(parsed)) {
    return spec.default;
  }
  const clamped = Math.max(spec.min, Math.min(spec.max, parsed));
  return roundToDecimals(clamped, spec.decimals);
}

/**
 * Normalizes a partial configuration object into a complete, clamped calibration config.
 */
export function normalizeCalibrationConfig(partial = {}) {
  const src = partial && typeof partial === 'object' ? partial : {};
  return {
    sensitivity: clampCalibrationParam('sensitivity', src.sensitivity),
    minCutoff: clampCalibrationParam('minCutoff', src.minCutoff),
    beta: clampCalibrationParam('beta', src.beta),
    dCutoff: clampCalibrationParam('dCutoff', src.dCutoff),
    deadzone: clampCalibrationParam('deadzone', src.deadzone),
  };
}

/**
 * Steps a parameter by deltaSteps * spec.step cleanly (for - / + precision nudge buttons).
 */
export function nudgeCalibrationParam(key, currentValue, deltaSteps = 1) {
  const spec = ONE_EURO_LIMITS[key];
  if (!spec) {
    throw new Error(`Unknown calibration parameter: ${key}`);
  }
  const base = clampCalibrationParam(key, currentValue);
  const steps = Number.isFinite(deltaSteps) ? deltaSteps : 0;
  return clampCalibrationParam(key, base + steps * spec.step);
}

/**
 * Formats a parameter value with fixed precision and optional unit suffix.
 */
export function formatCalibrationParam(key, value, { includeUnit = false } = {}) {
  const spec = ONE_EURO_LIMITS[key];
  if (!spec) return String(value ?? '');
  const clamped = clampCalibrationParam(key, value);
  const fixed = clamped.toFixed(spec.decimals);
  if (!includeUnit || !spec.unit) return fixed;
  return spec.unit === 'x' ? `${fixed}x` : `${fixed} ${spec.unit}`;
}

/**
 * Detects if the given config matches one of the named presets (within 1e-6).
 */
export function detectActivePreset(config) {
  const norm = normalizeCalibrationConfig(config);
  for (const preset of Object.values(ONE_EURO_PRESETS)) {
    const matches = ONE_EURO_PARAM_KEYS.every((k) => Math.abs(norm[k] - preset[k]) < 1e-6);
    if (matches) return preset.id;
  }
  return 'custom';
}

/**
 * Computes effective 1€ cutoff response metrics and SVG polyline coordinates
 * illustrating how cutoff frequency adapts from rest (speed = 0) to fast sweeps (speed = 1.0).
 */
export function computeFilterResponseSummary(config, sampleCount = 16) {
  const c = normalizeCalibrationConfig(config);
  const maxSpeed = 1.0; // normalized screen-widths per second
  const count = Math.max(4, Math.min(48, Math.round(sampleCount)));

  const restCutoffHz = roundToDecimals(c.minCutoff, 2);
  const fastSweepCutoffHz = roundToDecimals(c.minCutoff + c.beta * 0.85, 1);

  // Jitter damping score (0-100): higher when minCutoff is low & deadzone is generous
  const cutoffCalm = 1 - (c.minCutoff - ONE_EURO_LIMITS.minCutoff.min) / (ONE_EURO_LIMITS.minCutoff.max - ONE_EURO_LIMITS.minCutoff.min);
  const deadzoneCalm = (c.deadzone - ONE_EURO_LIMITS.deadzone.min) / (ONE_EURO_LIMITS.deadzone.max - ONE_EURO_LIMITS.deadzone.min);
  const jitterDampingPct = Math.round(Math.max(5, Math.min(99, (cutoffCalm * 0.72 + deadzoneCalm * 0.28) * 100)));

  // Lag responsiveness score (0-100): higher when beta + minCutoff are high
  const betaNorm = (c.beta - ONE_EURO_LIMITS.beta.min) / (ONE_EURO_LIMITS.beta.max - ONE_EURO_LIMITS.beta.min);
  const responsivenessPct = Math.round(Math.max(5, Math.min(99, (betaNorm * 0.68 + (1 - cutoffCalm) * 0.32) * 100)));

  let profileLabel = 'Balanced 1€';
  if (jitterDampingPct >= 72 && responsivenessPct <= 42) {
    profileLabel = 'Ultra Steady';
  } else if (responsivenessPct >= 68) {
    profileLabel = 'Esports Snap';
  } else if (responsivenessPct >= 52) {
    profileLabel = 'Agile Tracking';
  }

  // Build normalized curve points (Y scaled against 55 Hz reference ceiling)
  const maxRefHz = 55.0;
  const curvePoints = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const speed = roundToDecimals(t * maxSpeed, 3);
    const cutoff = roundToDecimals(c.minCutoff + c.beta * speed, 2);
    const normY = Math.max(0, Math.min(1, cutoff / maxRefHz));
    curvePoints.push({
      speed,
      cutoff,
      normX: roundToDecimals(t, 4),
      normY: roundToDecimals(normY, 4),
    });
  }

  return {
    restCutoffHz,
    fastSweepCutoffHz,
    jitterDampingPct,
    responsivenessPct,
    profileLabel,
    deadzonePx1080: roundToDecimals(c.deadzone * 1080, 2),
    curvePoints,
  };
}
