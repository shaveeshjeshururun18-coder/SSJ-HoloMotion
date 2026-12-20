/**
 * SSJ HoloMotion — Ergonomics, Precision & Smart-Assist Engine (Pure Logic)
 * Implements all 6 user-validated upgrades:
 *  1. Pinch-Freeze (Anti-Drift / Heisenberg Click Lock)
 *  2. Desk-Rest Relative Air Trackpad & Multi-Monitor Targeting
 *  3. Smart Context Modes (Standard, Presentation, Couch Media, Accessibility)
 *  4. Dwell-to-Click Progress Tracker (Hands-Free Accessibility)
 *  5. Auto-Pause Safety Guard (Physical Input + Wake-Hand Hold)
 *  6. Live Lighting & Distance Coach + Mobile OLED Power-Saver Profile
 */

export const CONTEXT_MODE_IDS = Object.freeze([
  'standard',
  'presentation',
  'media',
  'accessibility',
]);

export const TRACKING_MODES = Object.freeze(['absolute', 'relative']);
export const MONITOR_TARGETS = Object.freeze(['primary', 'all', 'display_2']);

export const CONTEXT_MODES = Object.freeze({
  standard: {
    id: 'standard',
    label: 'Desktop',
    shortLabel: 'Desktop',
    description: 'Balanced 1€ precision cursor, clicks, drag & scroll for everyday desktop use.',
    defaults: {
      pinchFreeze: true,
      dwellClick: false,
      trackingMode: 'absolute',
      safetyGuard: true,
      sensitivity: 1.15,
      minCutoff: 1.4,
      beta: 18.0,
      deadzone: 0.0009,
    },
    gestures: {
      POINT: 'MOVE_CURSOR',
      PINCH_INDEX: 'LEFT_CLICK',
      PINCH_MIDDLE: 'RIGHT_CLICK',
      FIST: 'DRAG_DROP',
      PEACE: 'SCROLL',
      SHAKA: 'VOLUME',
      SPIDERMAN: 'SHOW_DESKTOP',
      THREE_FINGERS: 'SWITCH_APPS',
      OPEN_PALM: 'NONE',
      THUMBS_UP: 'MEDIA_PLAY_PAUSE',
    },
  },
  presentation: {
    id: 'presentation',
    label: 'Presentation',
    shortLabel: 'Slides',
    description: 'Laser pointer, Next/Back slide gestures, and distraction-free clicks from across the room.',
    defaults: {
      pinchFreeze: true,
      dwellClick: false,
      trackingMode: 'absolute',
      safetyGuard: true,
      sensitivity: 1.35,
      minCutoff: 1.0,
      beta: 14.0,
      deadzone: 0.0014,
    },
    gestures: {
      POINT: 'MOVE_CURSOR',
      PINCH_INDEX: 'BROWSER_FORWARD',
      PINCH_MIDDLE: 'BROWSER_BACK',
      FIST: 'NONE',
      PEACE: 'BROWSER_FORWARD',
      SHAKA: 'VOLUME',
      SPIDERMAN: 'SHOW_DESKTOP',
      THREE_FINGERS: 'SWITCH_APPS',
      OPEN_PALM: 'NONE',
      THUMBS_UP: 'MEDIA_PLAY_PAUSE',
    },
  },
  media: {
    id: 'media',
    label: 'Couch Media',
    shortLabel: 'Media',
    description: 'Forgiving long-range gestures for YouTube, Netflix, and kitchen/couch playback control.',
    defaults: {
      pinchFreeze: true,
      dwellClick: false,
      trackingMode: 'relative',
      safetyGuard: true,
      sensitivity: 1.45,
      minCutoff: 0.9,
      beta: 12.0,
      deadzone: 0.0018,
    },
    gestures: {
      POINT: 'MOVE_CURSOR',
      PINCH_INDEX: 'MEDIA_PLAY_PAUSE',
      PINCH_MIDDLE: 'MEDIA_MUTE',
      FIST: 'MEDIA_PLAY_PAUSE',
      PEACE: 'SCROLL',
      SHAKA: 'VOLUME',
      SPIDERMAN: 'MEDIA_MUTE',
      THREE_FINGERS: 'BROWSER_FORWARD',
      OPEN_PALM: 'NONE',
      THUMBS_UP: 'MEDIA_PLAY_PAUSE',
    },
  },
  accessibility: {
    id: 'accessibility',
    label: 'Accessibility',
    shortLabel: 'Hands-Free',
    description: 'Zero-pinch Dwell-to-Click ring, Ultra-Steady 1€ tremor lock, and Desk-Rest relative mode.',
    defaults: {
      pinchFreeze: true,
      dwellClick: true,
      dwellMs: 850,
      trackingMode: 'relative',
      safetyGuard: true,
      sensitivity: 0.95,
      minCutoff: 0.75,
      beta: 10.0,
      deadzone: 0.0020,
    },
    gestures: {
      POINT: 'MOVE_CURSOR',
      PINCH_INDEX: 'LEFT_CLICK',
      PINCH_MIDDLE: 'RIGHT_CLICK',
      FIST: 'LEFT_CLICK',
      PEACE: 'SCROLL',
      SHAKA: 'VOLUME',
      SPIDERMAN: 'SHOW_DESKTOP',
      THREE_FINGERS: 'SWITCH_APPS',
      OPEN_PALM: 'NONE',
      THUMBS_UP: 'MEDIA_PLAY_PAUSE',
    },
  },
});

export const DEFAULT_ERGONOMICS_CONFIG = Object.freeze({
  contextMode: 'standard',
  pinchFreeze: true,
  pinchFreezeMs: 130,
  trackingMode: 'absolute', // 'absolute' | 'relative'
  monitorTarget: 'primary', // 'primary' | 'all' | 'display_2'
  dwellClick: false,
  dwellMs: 850,
  safetyGuard: true,
  inputPauseMs: 1500,
  wakeHoldMs: 320,
  lightingCoach: true,
  autoLowLightBoost: true,
});

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/**
 * Strictly validate and normalize an ergonomics configuration payload.
 */
export function normalizeErgonomicsConfig(input = {}, base = DEFAULT_ERGONOMICS_CONFIG) {
  const src = input && typeof input === 'object' ? input : {};
  const fallback = base && typeof base === 'object' ? base : DEFAULT_ERGONOMICS_CONFIG;

  const contextMode = CONTEXT_MODE_IDS.includes(src.contextMode)
    ? src.contextMode
    : (CONTEXT_MODE_IDS.includes(fallback.contextMode) ? fallback.contextMode : 'standard');

  const trackingMode = TRACKING_MODES.includes(src.trackingMode)
    ? src.trackingMode
    : (TRACKING_MODES.includes(fallback.trackingMode) ? fallback.trackingMode : 'absolute');

  const monitorTarget = MONITOR_TARGETS.includes(src.monitorTarget)
    ? src.monitorTarget
    : (MONITOR_TARGETS.includes(fallback.monitorTarget) ? fallback.monitorTarget : 'primary');

  return {
    contextMode,
    pinchFreeze: typeof src.pinchFreeze === 'boolean' ? src.pinchFreeze : Boolean(fallback.pinchFreeze),
    pinchFreezeMs: Math.round(clampNum(src.pinchFreezeMs, 60, 320, fallback.pinchFreezeMs ?? 130)),
    trackingMode,
    monitorTarget,
    dwellClick: typeof src.dwellClick === 'boolean' ? src.dwellClick : Boolean(fallback.dwellClick),
    dwellMs: Math.round(clampNum(src.dwellMs, 450, 2000, fallback.dwellMs ?? 850)),
    safetyGuard: typeof src.safetyGuard === 'boolean' ? src.safetyGuard : Boolean(fallback.safetyGuard),
    inputPauseMs: Math.round(clampNum(src.inputPauseMs, 400, 4000, fallback.inputPauseMs ?? 1500)),
    wakeHoldMs: Math.round(clampNum(src.wakeHoldMs, 0, 1200, fallback.wakeHoldMs ?? 320)),
    lightingCoach: typeof src.lightingCoach === 'boolean' ? src.lightingCoach : Boolean(fallback.lightingCoach),
    autoLowLightBoost: typeof src.autoLowLightBoost === 'boolean' ? src.autoLowLightBoost : Boolean(fallback.autoLowLightBoost),
  };
}

/**
 * Apply a Smart Context Mode preset onto an existing ergonomics config.
 */
export function applyContextModePreset(modeId, current = DEFAULT_ERGONOMICS_CONFIG) {
  const preset = CONTEXT_MODES[modeId] || CONTEXT_MODES.standard;
  return {
    config: normalizeErgonomicsConfig(
      {
        ...current,
        ...preset.defaults,
        contextMode: preset.id,
      },
      current
    ),
    preset,
  };
}

/**
 * 1. Pinch-Freeze (Anti-Drift Click Lock)
 * When thumb and index finger enter the pre-pinch closing zone (between clickThreshold
 * and prePinchThreshold), lock cursor coordinates for `freezeMs` so the physical act of
 * completing a pinch does not pull the pointer off small targets.
 */
export function computePinchFreezeState({
  enabled = true,
  pinchRatio = 1.0,
  cursorX = 0.5,
  cursorY = 0.5,
  nowMs = 0,
  freezeMs = 130,
  prePinchThreshold = 0.088,
  releaseThreshold = 0.115,
  prevState = null,
} = {}) {
  const prev = prevState || { locked: false, lockX: cursorX, lockY: cursorY, lockedUntilMs: 0 };
  if (!enabled) {
    return { locked: false, x: cursorX, y: cursorY, lockX: cursorX, lockY: cursorY, lockedUntilMs: 0 };
  }

  const ratio = Number(pinchRatio);
  if (!Number.isFinite(ratio)) {
    return { locked: false, x: cursorX, y: cursorY, lockX: cursorX, lockY: cursorY, lockedUntilMs: 0 };
  }

  if (!prev.locked && ratio <= prePinchThreshold) {
    return {
      locked: true,
      x: cursorX,
      y: cursorY,
      lockX: cursorX,
      lockY: cursorY,
      lockedUntilMs: nowMs + Math.max(60, Math.min(320, freezeMs)),
    };
  }

  if (prev.locked) {
    if (ratio >= releaseThreshold || nowMs >= prev.lockedUntilMs) {
      return {
        locked: false,
        x: cursorX,
        y: cursorY,
        lockX: cursorX,
        lockY: cursorY,
        lockedUntilMs: 0,
      };
    }
    return {
      locked: true,
      x: prev.lockX,
      y: prev.lockY,
      lockX: prev.lockX,
      lockY: prev.lockY,
      lockedUntilMs: prev.lockedUntilMs,
    };
  }

  return { locked: false, x: cursorX, y: cursorY, lockX: cursorX, lockY: cursorY, lockedUntilMs: 0 };
}

/**
 * 2. Desk-Rest Relative Air Trackpad Delta
 * Converts hand motion deltas into smooth, velocity-accelerated cursor movement so users
 * can keep their elbow rested on a desk/lap and clutch with Open Palm to recenter.
 */
export function computeRelativeTrackpadStep({
  handX = 0.5,
  handY = 0.5,
  prevHandX = null,
  prevHandY = null,
  cursorX = 0.5,
  cursorY = 0.5,
  clutched = false,
  sensitivity = 1.15,
  deadzone = 0.0022,
} = {}) {
  if (clutched || prevHandX === null || prevHandY === null) {
    return {
      cursorX: clampNum(cursorX, 0, 1, 0.5),
      cursorY: clampNum(cursorY, 0, 1, 0.5),
      prevHandX: handX,
      prevHandY: handY,
      moved: false,
    };
  }

  const dx = handX - prevHandX;
  const dy = handY - prevHandY;
  const dist = Math.hypot(dx, dy);

  // Reject tracking jump outliers (> 22% of frame in one tick) and micro-tremor below deadzone
  if (dist < deadzone || dist > 0.22) {
    return {
      cursorX: clampNum(cursorX, 0, 1, 0.5),
      cursorY: clampNum(cursorY, 0, 1, 0.5),
      prevHandX: handX,
      prevHandY: handY,
      moved: false,
    };
  }

  // Gentle acceleration curve: precise at low speed, reaches across wide monitors on flicks
  const accel = 1.35 + Math.min(1.65, dist * 16.0);
  const gain = clampNum(sensitivity, 0.4, 3.0, 1.15) * accel;

  return {
    cursorX: clampNum(cursorX + dx * gain, 0, 1, 0.5),
    cursorY: clampNum(cursorY + dy * gain, 0, 1, 0.5),
    prevHandX: handX,
    prevHandY: handY,
    moved: true,
  };
}

/**
 * 3. Dwell-to-Click Accessibility Tracker
 * Tracks how long the pointer stays steady inside `radiusNorm` and fires a click once
 * progress reaches 1.0, followed by a clean cooldown to avoid accidental repeat clicks.
 */
export function computeDwellClickState({
  enabled = false,
  cursorX = 0.5,
  cursorY = 0.5,
  nowMs = 0,
  dwellMs = 850,
  radiusNorm = 0.024,
  cooldownMs = 750,
  active = true,
  prevState = null,
} = {}) {
  const prev = prevState || {
    anchorX: cursorX,
    anchorY: cursorY,
    startedAtMs: nowMs,
    cooldownUntilMs: 0,
  };

  if (!enabled || !active) {
    return {
      triggered: false,
      progress: 0,
      anchorX: cursorX,
      anchorY: cursorY,
      startedAtMs: nowMs,
      cooldownUntilMs: prev.cooldownUntilMs || 0,
    };
  }

  if (nowMs < (prev.cooldownUntilMs || 0)) {
    return {
      triggered: false,
      progress: 0,
      anchorX: cursorX,
      anchorY: cursorY,
      startedAtMs: nowMs,
      cooldownUntilMs: prev.cooldownUntilMs,
    };
  }

  const dist = Math.hypot(cursorX - prev.anchorX, cursorY - prev.anchorY);
  if (dist > radiusNorm) {
    return {
      triggered: false,
      progress: 0,
      anchorX: cursorX,
      anchorY: cursorY,
      startedAtMs: nowMs,
      cooldownUntilMs: 0,
    };
  }

  const elapsed = Math.max(0, nowMs - prev.startedAtMs);
  const targetMs = Math.max(450, Math.min(2000, dwellMs));
  const progress = Math.min(1, elapsed / targetMs);

  if (progress >= 1) {
    return {
      triggered: true,
      progress: 1,
      anchorX: cursorX,
      anchorY: cursorY,
      startedAtMs: nowMs,
      cooldownUntilMs: nowMs + cooldownMs,
    };
  }

  return {
    triggered: false,
    progress,
    anchorX: prev.anchorX,
    anchorY: prev.anchorY,
    startedAtMs: prev.startedAtMs,
    cooldownUntilMs: 0,
  };
}

/**
 * 4. Auto-Pause Safety Guard (Physical Input + Wake-Hand Hold)
 * Prevents accidental air clicks when the user is typing/using a physical mouse, or
 * immediately after raising a hand to scratch their face / adjust glasses.
 */
export function computeSafetyGuardState({
  enabled = true,
  nowMs = 0,
  lastPhysicalInputMs = 0,
  inputPauseMs = 1500,
  handVisible = false,
  handEnteredAtMs = 0,
  wakeHoldMs = 320,
} = {}) {
  if (!enabled) {
    return { paused: false, reason: 'ready', remainingMs: 0, wakeProgress: 1 };
  }

  if (lastPhysicalInputMs > 0) {
    const sinceInput = nowMs - lastPhysicalInputMs;
    if (sinceInput >= 0 && sinceInput < inputPauseMs) {
      return {
        paused: true,
        reason: 'physical_input',
        remainingMs: Math.round(inputPauseMs - sinceInput),
        wakeProgress: 0,
      };
    }
  }

  if (handVisible && wakeHoldMs > 0 && handEnteredAtMs > 0) {
    const heldMs = Math.max(0, nowMs - handEnteredAtMs);
    if (heldMs < wakeHoldMs) {
      return {
        paused: true,
        reason: 'wake_hold',
        remainingMs: Math.round(wakeHoldMs - heldMs),
        wakeProgress: Math.min(1, heldMs / wakeHoldMs),
      };
    }
  }

  return { paused: false, reason: 'ready', remainingMs: 0, wakeProgress: 1 };
}

/**
 * 5. Live Lighting & Distance Coach
 * Evaluates frame luma/contrast/backlighting and normalized hand span to return
 * crisp, actionable guidance and recommended low-light gamma boost.
 */
export function evaluateFrameQuality({
  avgLuma = 128,
  contrastStd = 42,
  clippedHighRatio = 0.05,
  handSpanNorm = null,
} = {}) {
  const luma = clampNum(avgLuma, 0, 255, 128);
  const contrast = clampNum(contrastStd, 0, 128, 42);
  const clipped = clampNum(clippedHighRatio, 0, 1, 0);

  if (luma < 56) {
    const recommendedGamma = luma < 34 ? 1.8 : 1.45;
    return {
      status: 'too_dark',
      severity: 'warn',
      label: 'Low Light',
      tip: 'Room is dim — Low-Light Boost recommended for steady hand lock.',
      recommendedGamma,
    };
  }

  if (clipped > 0.34 && luma > 165 && contrast < 52) {
    return {
      status: 'backlit',
      severity: 'warn',
      label: 'Backlit',
      tip: 'Strong light behind you — face your light source or tilt the webcam slightly.',
      recommendedGamma: 1.0,
    };
  }

  if (handSpanNorm !== null && Number.isFinite(Number(handSpanNorm))) {
    const span = Number(handSpanNorm);
    if (span > 0 && span < 0.10) {
      return {
        status: 'too_far',
        severity: 'info',
        label: 'Move Closer',
        tip: 'Hand is far from camera — move closer (35–60 cm) for sharpest pinch detection.',
        recommendedGamma: 1.0,
      };
    }
    if (span > 0.56) {
      return {
        status: 'too_close',
        severity: 'info',
        label: 'Step Back',
        tip: 'Hand is very close — pull back slightly so all 5 fingertips stay inside the frame.',
        recommendedGamma: 1.0,
      };
    }
  }

  return {
    status: 'optimal',
    severity: 'ok',
    label: 'Lighting Optimal',
    tip: 'Clean illumination and hand distance for 60fps tracking.',
    recommendedGamma: 1.0,
  };
}

/**
 * 6. Mobile OLED Power-Saver Stream Profile
 * Computes efficient capture width/height, FPS cap, JPEG quality, and low-battery hint.
 */
export function computeMobilePowerProfile({
  powerSaver = false,
  batteryPct = null,
  charging = false,
} = {}) {
  const pct = batteryPct === null || batteryPct === undefined ? null : clampNum(batteryPct, 0, 100, 100);
  const shouldSuggestPowerSaver = !powerSaver && !charging && pct !== null && pct <= 25;

  if (powerSaver) {
    return {
      mode: 'oled_power_saver',
      targetFps: 24,
      captureWidth: 480,
      captureHeight: 270,
      jpegQuality: 0.62,
      oledDimEnabled: true,
      wakeLockPreferred: true,
      shouldSuggestPowerSaver: false,
      label: 'OLED Power Saver (24 FPS · 480p)',
    };
  }

  return {
    mode: 'balanced',
    targetFps: 30,
    captureWidth: 640,
    captureHeight: 360,
    jpegQuality: 0.76,
    oledDimEnabled: false,
    wakeLockPreferred: true,
    shouldSuggestPowerSaver,
    label: 'Balanced HD (30 FPS)',
  };
}
