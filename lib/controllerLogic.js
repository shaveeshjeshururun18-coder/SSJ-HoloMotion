/**
 * Pure controller logic for SSJ HoloMotion Mobile.
 * Signature Cobalt-Cyan Liquid Glass theme with Light Mode as default + Dark Mode toggle.
 */

export const APPEARANCE_MODES = {
  light: {
    id: 'light',
    backendTheme: 'holomotion_light',
    label: 'Light',
    bg: '#F2F5FB',
    surface: '#FFFFFF',
    accent: '#4F46E5',
    accent2: '#0EA5E9',
    statusBar: '#F2F5FB',
    isLightBar: true,
  },
  dark: {
    id: 'dark',
    backendTheme: 'holomotion_dark',
    label: 'Dark',
    bg: '#000000',
    surface: '#09090D',
    accent: '#6366F1',
    accent2: '#22D3EE',
    statusBar: '#000000',
    isLightBar: false,
  },
};

export function resolveAppearanceMode(raw) {
  if (raw === 'dark' || raw === 'oled') return APPEARANCE_MODES.dark;
  return APPEARANCE_MODES.light;
}

export function canControlDevice(connState) {
  return connState === 'connected';
}

export function normalizeBaseUrl(raw) {
  let val = String(raw || '').trim();
  if (!val) return '';
  if (val.startsWith('ssj://')) {
    val = 'http://' + val.slice(6);
  }
  if (!/^https?:\/\//i.test(val)) {
    val = 'http://' + val;
  }
  val = val.replace(/\/+$/, '');
  try {
    const parsed = new URL(val);
    if (!parsed.port && parsed.protocol === 'http:') {
      parsed.port = '8766';
    }
    return parsed.origin;
  } catch {
    if (!/:\d+$/.test(val)) {
      val += ':8766';
    }
    return val;
  }
}

export function parsePairingLink(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  try {
    const normalized = trimmed.startsWith('ssj://')
      ? 'http://' + trimmed.slice(6)
      : /^https?:\/\//i.test(trimmed)
        ? trimmed
        : 'http://' + trimmed;
    const url = new URL(normalized);
    const hostParam = url.searchParams.get('host');
    const modeParam = url.searchParams.get('mode');
    const baseUrl = normalizeBaseUrl(hostParam || url.host);
    return {
      baseUrl,
      mode: modeParam === 'light' || modeParam === 'dark' ? modeParam : null,
    };
  } catch {
    return null;
  }
}

export function scaleTrackpadDelta(dx, dy, sensitivity = 1.8) {
  const clampedSens = Math.max(0.5, Math.min(4.0, Number(sensitivity) || 1.8));
  const speed = Math.hypot(dx, dy);
  const accel = speed > 14 ? 1.35 : speed > 6 ? 1.12 : 1.0;
  return {
    dx: Number((dx * clampedSens * accel).toFixed(2)),
    dy: Number((dy * clampedSens * accel).toFixed(2)),
  };
}

export function computePinchZoom(prevDistance, nextDistance) {
  if (!Number.isFinite(prevDistance) || !Number.isFinite(nextDistance) || prevDistance <= 0) {
    return { delta: 0, scale: 1 };
  }
  const diff = nextDistance - prevDistance;
  if (Math.abs(diff) < 3) return { delta: 0, scale: 1 };
  const scale = Number((nextDistance / prevDistance).toFixed(3));
  const delta = Number((diff / 30).toFixed(2));
  return { delta, scale };
}

export function computeGyroDelta(deltaGamma, deltaBeta, sensitivity = 1.8, deadzone = 0.35) {
  const gx = Math.abs(deltaGamma) < deadzone ? 0 : deltaGamma;
  const gy = Math.abs(deltaBeta) < deadzone ? 0 : deltaBeta;
  const factor = Math.max(0.5, Math.min(4.0, Number(sensitivity) || 1.8)) * 4.2;
  const clamp = (v) => Math.max(-48, Math.min(48, Number(v.toFixed(2))));
  return {
    dx: clamp(gx * factor),
    dy: clamp(gy * factor),
  };
}

export function createTelemetryBuffer(capacity = 24) {
  const samples = [];
  return {
    push(fps, latencyMs) {
      samples.push({
        fps: Math.max(0, Math.min(120, Number(fps) || 0)),
        latencyMs: Math.max(0, Math.min(999, Number(latencyMs) || 0)),
      });
      if (samples.length > capacity) samples.shift();
      return samples;
    },
    getSamples() {
      return samples.slice();
    },
    getSummary() {
      if (samples.length === 0) {
        return { avgFps: 0, avgLatencyMs: 0, health: 'idle' };
      }
      const sumFps = samples.reduce((acc, s) => acc + s.fps, 0);
      const sumLat = samples.reduce((acc, s) => acc + s.latencyMs, 0);
      const avgFps = Number((sumFps / samples.length).toFixed(1));
      const avgLatencyMs = Math.round(sumLat / samples.length);
      const health = avgLatencyMs <= 20 ? 'optimal' : avgLatencyMs <= 60 ? 'fair' : 'degraded';
      return { avgFps, avgLatencyMs, health };
    },
  };
}

export function getReconnectDelayMs(attempt, baseMs = 1500, maxMs = 15000) {
  const safeAttempt = Math.max(0, Math.floor(attempt));
  return Math.min(maxMs, baseMs * Math.pow(1.6, safeAttempt));
}

/**
 * 1€ Adaptive Filter ported from SSJ-HoloMotion AirCommander/filter.py
 * Zero jitter when hand is still, instant responsiveness on fast air flicks.
 */
export class OneEuroFilter {
  constructor({ minCutoff = 1.4, beta = 18.0, dCutoff = 1.5, x0 = 0.5, t0 = 0 } = {}) {
    this.minCutoff = Number(minCutoff);
    this.beta = Number(beta);
    this.dCutoff = Number(dCutoff);
    this.xPrev = Number(x0);
    this.dxPrev = 0;
    this.tPrev = Number(t0);
    this.initialized = t0 > 0;
  }

  static alpha(dt, cutoff) {
    const r = 2 * Math.PI * cutoff * dt;
    return r / (r + 1);
  }

  filter(x, tSeconds) {
    if (!this.initialized) {
      this.xPrev = x;
      this.dxPrev = 0;
      this.tPrev = tSeconds;
      this.initialized = true;
      return x;
    }
    const dt = Math.max(1e-4, tSeconds - this.tPrev);
    const aD = OneEuroFilter.alpha(dt, this.dCutoff);
    const dx = (x - this.xPrev) / dt;
    const dxHat = aD * dx + (1 - aD) * this.dxPrev;
    const cutoff = this.minCutoff + this.beta * Math.abs(dxHat);
    const a = OneEuroFilter.alpha(dt, cutoff);
    const xHat = a * x + (1 - a) * this.xPrev;
    this.xPrev = xHat;
    this.dxPrev = dxHat;
    this.tPrev = tSeconds;
    return xHat;
  }
}

/**
 * Classifies mobile in-air hand gestures (Move, Select/Pinch, Scroll Up, Scroll Down).
 */
export function classifyMobileAirGesture({
  dx = 0,
  dy = 0,
  pinchActive = false,
  twoFingerActive = false,
  yNorm = 0.5,
  dwellProgress = 0,
} = {}) {
  if (pinchActive || dwellProgress >= 1) {
    return { gesture: 'SELECT', label: 'Pinch · Select', scrollDelta: 0 };
  }
  if (twoFingerActive && Math.abs(dy) >= 0.008) {
    if (dy < 0) return { gesture: 'SCROLL_UP', label: 'Scroll Up', scrollDelta: -Math.round(Math.abs(dy) * 520) };
    return { gesture: 'SCROLL_DOWN', label: 'Scroll Down', scrollDelta: Math.round(Math.abs(dy) * 520) };
  }
  if (yNorm <= 0.14 && dy < -0.004) {
    return { gesture: 'SCROLL_UP', label: 'Air Scroll Up', scrollDelta: -42 };
  }
  if (yNorm >= 0.86 && dy > 0.004) {
    return { gesture: 'SCROLL_DOWN', label: 'Air Scroll Down', scrollDelta: 42 };
  }
  if (Math.hypot(dx, dy) >= 0.002) {
    return { gesture: 'POINT', label: 'Index Point · Move', scrollDelta: 0 };
  }
  return { gesture: 'IDLE', label: 'Hover Ready', scrollDelta: 0 };
}

/**
 * Clamps floating draggable minimized camera inside safe viewport bounds with optional edge snapping.
 */
export function clampFloatingPosition({
  x,
  y,
  width = 164,
  height = 120,
  viewportW = 390,
  viewportH = 844,
  margin = 12,
  bottomSafe = 86,
  topSafe = 64,
  snapToEdge = false,
}) {
  const maxX = Math.max(margin, viewportW - width - margin);
  const maxY = Math.max(topSafe, viewportH - height - bottomSafe);
  let clampedX = Math.max(margin, Math.min(maxX, Number(x) || margin));
  const clampedY = Math.max(topSafe, Math.min(maxY, Number(y) || topSafe));
  if (snapToEdge) {
    const mid = (margin + maxX) / 2;
    clampedX = clampedX < mid ? margin : maxX;
  }
  return { x: Math.round(clampedX), y: Math.round(clampedY) };
}

/**
 * Resolves camera display mode ensuring Stealth (Hide Camera) keeps tracking running silently.
 */
export function resolveCameraDisplayMode({
  active = false,
  hidden = false,
  minimized = false,
  fullscreen = false,
} = {}) {
  if (!active) {
    return { mode: 'idle', trackingActive: false, previewVisible: false, miniVisible: false };
  }
  if (hidden) {
    return {
      mode: 'stealth',
      trackingActive: true,
      previewVisible: false,
      miniVisible: minimized,
    };
  }
  if (fullscreen) {
    return { mode: 'fullscreen', trackingActive: true, previewVisible: true, miniVisible: false };
  }
  if (minimized) {
    return { mode: 'minimized', trackingActive: true, previewVisible: true, miniVisible: true };
  }
  return { mode: 'standard', trackingActive: true, previewVisible: true, miniVisible: false };
}

export function shouldShowOnboarding(storedFlag) {
  return storedFlag !== '1' && storedFlag !== 'true';
}

export function getSplashDurationMs(prefersReducedMotion = false) {
  return prefersReducedMotion ? 450 : 1650;
}

/**
 * Resolves the dual control mode:
 * - 'mobile': control Android phone's real touch apps via Overlay + Accessibility Service
 * - 'desktop': use mobile phone as camera sensor for SSJ HoloMotion Desktop PC
 */
export function resolveControlTargetState({
  targetMode = 'mobile',
  connState = 'idle',
  overlayGranted = false,
  accessibilityGranted = false,
} = {}) {
  const mode = targetMode === 'desktop' ? 'desktop' : 'mobile';
  if (mode === 'desktop') {
    const ready = connState === 'connected';
    return {
      mode: 'desktop',
      ready,
      statusLabel: ready ? 'Desktop Cam Active' : 'Connect PC First',
    };
  }
  const ready = Boolean(overlayGranted && accessibilityGranted);
  return {
    mode: 'mobile',
    ready,
    statusLabel: ready ? 'Phone Air Touch Ready' : 'Enable Overlay & Touch',
  };
}

/**
 * Material You dynamic accent palettes + hex-to-RGBA tonal token derivation.
 */
export const MATERIAL_YOU_PALETTES = {
  cobalt:  { id: 'cobalt',  label: 'Cobalt',  accent: '#4F46E5', accent2: '#0EA5E9' },
  ocean:   { id: 'ocean',   label: 'Ocean',   accent: '#0284C7', accent2: '#06B6D4' },
  emerald: { id: 'emerald', label: 'Emerald', accent: '#059669', accent2: '#14B8A6' },
  iris:    { id: 'iris',    label: 'Iris',    accent: '#7C3AED', accent2: '#EC4899' },
  coral:   { id: 'coral',   label: 'Coral',   accent: '#EA580C', accent2: '#F59E0B' },
};

export function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 79, g: 70, b: 229 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function buildDynamicColorTokens(hexAccent, hexAccent2, mode = 'light') {
  const c1 = hexToRgb(hexAccent);
  const c2 = hexToRgb(hexAccent2 || hexAccent);
  const isDark = mode === 'dark' || mode === 'oled';
  const softAlpha = isDark ? 0.20 : 0.12;
  const glowAlpha = isDark ? 0.44 : 0.30;
  return {
    accent: hexAccent,
    accent2: hexAccent2 || hexAccent,
    accentSoft: `rgba(${c1.r}, ${c1.g}, ${c1.b}, ${softAlpha})`,
    accentGlow: `rgba(${c1.r}, ${c1.g}, ${c1.b}, ${glowAlpha})`,
    mesh1: `rgba(${c1.r}, ${c1.g}, ${c1.b}, ${isDark ? (mode === 'oled' ? 0.14 : 0.22) : 0.14})`,
    mesh2: `rgba(${c2.r}, ${c2.g}, ${c2.b}, ${isDark ? (mode === 'oled' ? 0.09 : 0.15) : 0.13})`,
  };
}

/**
 * Ramotion-style Fluid Slider normalized progress (0..1).
 */
export function computeFluidSliderRatio(value, min = 0.5, max = 4.0) {
  const span = Math.max(1e-6, Number(max) - Number(min));
  const raw = (Number(value) - Number(min)) / span;
  return Number(Math.max(0, Math.min(1, raw)).toFixed(4));
}

/**
 * Ramotion-style Circle Radial Menu coordinates along an ergonomic thumb arc.
 */
export function computeRadialMenuCoords(count = 5, radius = 94, startDeg = 185, endDeg = 275) {
  const safeCount = Math.max(1, Math.floor(count));
  const step = safeCount === 1 ? 0 : (endDeg - startDeg) / (safeCount - 1);
  return Array.from({ length: safeCount }, (_, i) => {
    const rad = ((startDeg + step * i) * Math.PI) / 180;
    return {
      x: Math.round(Math.cos(rad) * radius) || 0,
      y: Math.round(Math.sin(rad) * radius) || 0,
    };
  });
}





