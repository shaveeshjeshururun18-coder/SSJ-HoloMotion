/**
 * Pure physics, easing, 3D tilt, magnetic vector, scroll-parallax, text-split,
 * and responsive motion-profile engine for SSJ HoloMotion Studio.
 * Zero DOM dependencies so every calculation is deterministic and unit-testable.
 */

export const MOTION_EASING = {
  springCss: 'cubic-bezier(0.22, 1, 0.36, 1)',
  expoOutCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  overshootCss: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  smoothCss: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

export function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function easeOutExpo(t) {
  const x = clamp(t, 0, 1);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function easeOutQuint(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 5);
}

export function easeInOutQuart(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

export function easeOutBack(t, overshoot = 1.70158) {
  const x = clamp(t, 0, 1);
  if (x === 0) return 0;
  if (x === 1) return 1;
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + overshoot * Math.pow(x - 1, 2);
}

/**
 * Advances a 1D damped harmonic spring toward `target`.
 * Uses semi-implicit Euler clamped to safe dt so motion never explodes on tab switch.
 */
export function stepSpring(state, target, config = {}, dtSec = 1 / 60) {
  const stiffness = Number.isFinite(config.stiffness) ? config.stiffness : 210;
  const damping = Number.isFinite(config.damping) ? config.damping : 24;
  const mass = Number.isFinite(config.mass) && config.mass > 0 ? config.mass : 1;
  const precision = Number.isFinite(config.precision) ? config.precision : 0.008;

  const dt = clamp(dtSec, 0.001, 0.05);
  const pos = Number.isFinite(state?.value) ? state.value : 0;
  const vel = Number.isFinite(state?.velocity) ? state.velocity : 0;

  const displacement = pos - target;
  const springForce = -stiffness * displacement;
  const dampingForce = -damping * vel;
  const accel = (springForce + dampingForce) / mass;

  const nextVel = vel + accel * dt;
  const nextVal = pos + nextVel * dt;

  const settled = Math.abs(target - nextVal) < precision && Math.abs(nextVel) < precision;
  return {
    value: settled ? target : nextVal,
    velocity: settled ? 0 : nextVel,
    settled,
  };
}

/**
 * Computes responsive motion settings from user accessibility preference,
 * viewport width, pointer precision, and CPU core count.
 */
export function resolveMotionProfile({
  reducedMotion = false,
  viewportWidth = 1440,
  isCoarsePointer = false,
  hardwareConcurrency = 8,
} = {}) {
  if (reducedMotion) {
    return {
      tier: 'reduced',
      enableEntrance: false,
      enableScrollReveal: false,
      enableParallax: false,
      enableMagnetic: false,
      enableTilt3D: false,
      enableCursorAura: false,
      enableThemeRipple: false,
      tiltMaxDeg: 0,
      magneticStrength: 0,
      parallaxFactor: 0,
      staggerStepMs: 0,
    };
  }

  const isCompact = viewportWidth < 768;
  const isLowPower = Number.isFinite(hardwareConcurrency) && hardwareConcurrency > 0 && hardwareConcurrency <= 4;

  if (isCompact || isCoarsePointer) {
    return {
      tier: 'touch',
      enableEntrance: true,
      enableScrollReveal: true,
      enableParallax: !isLowPower,
      enableMagnetic: false,
      enableTilt3D: false,
      enableCursorAura: false,
      enableThemeRipple: true,
      tiltMaxDeg: 0,
      magneticStrength: 0,
      parallaxFactor: isLowPower ? 0 : 0.35,
      staggerStepMs: 36,
    };
  }

  if (isLowPower) {
    return {
      tier: 'balanced',
      enableEntrance: true,
      enableScrollReveal: true,
      enableParallax: true,
      enableMagnetic: true,
      enableTilt3D: true,
      enableCursorAura: true,
      enableThemeRipple: true,
      tiltMaxDeg: 6.5,
      magneticStrength: 0.26,
      parallaxFactor: 0.65,
      staggerStepMs: 42,
    };
  }

  return {
    tier: 'full',
    enableEntrance: true,
    enableScrollReveal: true,
    enableParallax: true,
    enableMagnetic: true,
    enableTilt3D: true,
    enableCursorAura: true,
    enableThemeRipple: true,
    tiltMaxDeg: 9.5,
    magneticStrength: 0.34,
    parallaxFactor: 1.0,
    staggerStepMs: 52,
  };
}

/**
 * Computes 3D perspective tilt angles and glare hotspot percentages from normalized
 * pointer coordinates inside a card (relX, relY in [0, 1]).
 */
export function computeCardTilt(relX, relY, maxDeg = 9.5, liftScale = 1.02) {
  const nx = clamp(relX, 0, 1);
  const ny = clamp(relY, 0, 1);
  const centeredX = (nx - 0.5) * 2; // [-1, 1]
  const centeredY = (ny - 0.5) * 2; // [-1, 1]

  const rotateY = Number((centeredX * maxDeg).toFixed(3));
  const rotateX = Number((-centeredY * maxDeg).toFixed(3));
  const glareX = Number((nx * 100).toFixed(2));
  const glareY = Number((ny * 100).toFixed(2));
  const edgeDistance = Math.min(1, Math.hypot(centeredX, centeredY));

  return {
    rotateX,
    rotateY,
    glareX,
    glareY,
    scale: liftScale,
    depthShadowY: Number((10 + centeredY * 6).toFixed(2)),
    glareOpacity: Number((0.18 + edgeDistance * 0.22).toFixed(3)),
  };
}

/**
 * Computes internal multi-layer parallax offsets (icon float, shadow shift, subtle icon tilt)
 * for hover cards based on normalized cursor position inside the card (relX, relY in [0, 1]).
 */
export function computeCardParallaxLayers(relX, relY, intensity = 1) {
  const nx = clamp(relX, 0, 1);
  const ny = clamp(relY, 0, 1);
  const cx = (nx - 0.5) * 2; // [-1, 1]
  const cy = (ny - 0.5) * 2; // [-1, 1]
  const scale = clamp(intensity, 0, 1.5);

  return {
    iconX: Number((cx * 7 * scale).toFixed(2)),
    iconY: Number((cy * 5 * scale - 3 * scale).toFixed(2)),
    iconRotate: Number((cx * 8 * scale).toFixed(2)),
    shadowX: Number((-cx * 14 * scale).toFixed(2)),
    shadowY: Number((18 - cy * 8 * scale).toFixed(2)),
  };
}

/**
 * Computes magnetic pull translation (dx, dy) for a button relative to cursor position.
 */
export function computeMagneticOffset(cursorX, cursorY, rect, strength = 0.34, maxOffsetPx = 12, deadzonePx = 1.5) {
  if (!rect || rect.width <= 0 || rect.height <= 0 || strength <= 0) {
    return { dx: 0, dy: 0, active: false };
  }
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const rawDx = cursorX - cx;
  const rawDy = cursorY - cy;
  const deadzone = Number.isFinite(deadzonePx) ? Math.max(0, deadzonePx) : 0;
  if (Math.abs(rawDx) <= deadzone && Math.abs(rawDy) <= deadzone) {
    return { dx: 0, dy: 0, active: false };
  }
  const radius = Math.max(rect.width, rect.height) * 0.9 + 28;
  const dist = Math.hypot(rawDx, rawDy);

  if (dist > radius) {
    return { dx: 0, dy: 0, active: false };
  }

  const falloff = 1 - clamp(dist / radius, 0, 1) * 0.35;
  const dx = clamp(rawDx * strength * falloff, -maxOffsetPx, maxOffsetPx);
  const dy = clamp(rawDy * strength * falloff, -maxOffsetPx, maxOffsetPx);

  return {
    dx: Number(dx.toFixed(2)),
    dy: Number(dy.toFixed(2)),
    active: true,
  };
}

/**
 * Computes scroll progress, sticky header state, background gradient shift,
 * and multi-depth parallax offsets.
 */
export function computeScrollMetrics(scrollY, maxScroll, parallaxFactor = 1.0, depths = [0.12, 0.24, -0.16]) {
  const safeScroll = Math.max(0, Number.isFinite(scrollY) ? scrollY : 0);
  const safeMax = Math.max(1, Number.isFinite(maxScroll) ? maxScroll : 1);
  const progress = clamp(safeScroll / safeMax, 0, 1);
  const scrolledHeader = safeScroll > 22;
  const bgShiftPct = Number((progress * 100).toFixed(2));
  const bgHueDeg = Number(((progress - 0.5) * 14 * parallaxFactor).toFixed(2));

  const layerOffsets = depths.map((depth) => {
    const raw = safeScroll * depth * parallaxFactor;
    return Number(clamp(raw, -140, 140).toFixed(2));
  });

  return {
    progress,
    scrolledHeader,
    bgShiftPct,
    bgHueDeg,
    layerOffsets,
  };
}

/**
 * Splits a string into word or character reveal tokens with controlled stagger delays.
 */
export function tokenizeRevealText(text, { mode = 'word', baseDelayMs = 60, stepMs = 36, maxDelayMs = 540 } = {}) {
  const clean = String(text || '').trim();
  if (!clean) return [];

  const units = mode === 'char'
    ? Array.from(clean)
    : clean.split(/\s+/);

  return units.map((token, idx) => ({
    token,
    index: idx,
    delayMs: Math.min(maxDelayMs, Math.round(baseDelayMs + idx * stepMs)),
    isSpace: token === ' ',
  }));
}

/**
 * Computes staggered entrance delays for a sequence of elements.
 */
export function buildStaggerDelays(count, baseDelayMs = 40, stepMs = 52, maxDelayMs = 680) {
  const total = Math.max(0, Math.floor(count));
  const result = [];
  for (let i = 0; i < total; i++) {
    result.push(Math.min(maxDelayMs, Math.round(baseDelayMs + i * stepMs)));
  }
  return result;
}

/**
 * Smoothly interpolates a numeric counter value using easeOutExpo.
 */
export function interpolateCounterValue(from, to, progress, decimals = 0) {
  const start = Number.isFinite(from) ? from : 0;
  const end = Number.isFinite(to) ? to : 0;
  const eased = easeOutExpo(clamp(progress, 0, 1));
  const raw = start + (end - start) * eased;
  const factor = Math.pow(10, Math.max(0, decimals));
  return Math.round(raw * factor) / factor;
}

/**
 * Calculates circular clip-path reveal radius to cover the entire viewport from an origin point.
 */
export function computeCircularRevealRadius(originX, originY, viewportW, viewportH) {
  const x = clamp(originX, 0, Math.max(1, viewportW));
  const y = clamp(originY, 0, Math.max(1, viewportH));
  const dx = Math.max(x, viewportW - x);
  const dy = Math.max(y, viewportH - y);
  return Math.ceil(Math.hypot(dx, dy));
}
