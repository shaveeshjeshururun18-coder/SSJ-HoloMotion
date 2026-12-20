/**
 * SSJ HoloMotion — Next-Gen Power Features Core Engine (Pure Logic)
 * 1. Spatial Actions Ring (8-slice touchless radial command wheel)
 * 2. Teach-Your-Own Custom Gesture Recorder (translation/scale-invariant landmark signature + matching)
 * 3. Two-Hand Spatial Zoom & Gesture Window Snap Fling
 * 4. Touchless Virtual Air Keyboard state reducer
 * 5. Wrist-Rest Wellness Coach + Shareable Profile Export/Import (.json)
 * 6. Mobile Stream Deck Macro Pad tiles & Presentation Timer
 */

export const PROFILE_BUNDLE_SCHEMA_VERSION = 1;

export const DEFAULT_ACTIONS_RING_SLICES = Object.freeze([
  { id: 'copy', label: 'Copy', shortcut: 'Ctrl+C', action: 'copy', color: '#38BDF8' },
  { id: 'paste', label: 'Paste', shortcut: 'Ctrl+V', action: 'paste', color: '#818CF8' },
  { id: 'screenshot', label: 'Capture', shortcut: 'Win+Shift+S', action: 'screenshot', color: '#F472B6' },
  { id: 'mute', label: 'Mute', shortcut: 'Vol Mute', action: 'mute_mic', color: '#FB7185' },
  { id: 'desktop', label: 'Desktop', shortcut: 'Win+D', action: 'desktop', color: '#34D399' },
  { id: 'alttab', label: 'Switch', shortcut: 'Alt+Tab', action: 'alttab', color: '#A78BFA' },
  { id: 'next_slide', label: 'Next Slide', shortcut: 'Right', action: 'next_slide', color: '#FBBF24' },
  { id: 'undo', label: 'Undo', shortcut: 'Ctrl+Z', action: 'undo', color: '#2DD4BF' },
]);

export const DEFAULT_STREAM_DECK_TILES = Object.freeze([
  { id: 'mute_mic', label: 'Mute Mic', sub: 'Audio', action: 'mute_mic', accent: '#F43F5E', icon: 'mic' },
  { id: 'prev_slide', label: 'Prev Slide', sub: 'Slides', action: 'prev_slide', accent: '#F59E0B', icon: 'prev' },
  { id: 'next_slide', label: 'Next Slide', sub: 'Slides', action: 'next_slide', accent: '#10B981', icon: 'next' },
  { id: 'play_pause', label: 'Play / Pause', sub: 'Media', action: 'play_pause', accent: '#6366F1', icon: 'play' },
  { id: 'screenshot', label: 'Screenshot', sub: 'Capture', action: 'screenshot', accent: '#EC4899', icon: 'cam' },
  { id: 'desktop', label: 'Show Desk', sub: 'Win+D', action: 'desktop', accent: '#0EA5E9', icon: 'desk' },
  { id: 'vol_down', label: 'Vol -', sub: 'Audio', action: 'vol_down', accent: '#8B5CF6', icon: 'voldown' },
  { id: 'vol_up', label: 'Vol +', sub: 'Audio', action: 'vol_up', accent: '#14B8A6', icon: 'volup' },
  { id: 'timer', label: 'Slide Timer', sub: 'Tap Start', action: 'toggle_timer', accent: '#3B82F6', icon: 'timer' },
]);

export const AIR_KEYBOARD_ROWS = Object.freeze([
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', '.'],
  ['SHIFT', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'BACKSPACE'],
  ['CLEAR', 'SPACE', 'ENTER'],
]);

function clamp(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/**
 * 1. Spatial Actions Ring — maps cursor offset from ring center into a slice index [0..sliceCount-1].
 * Slice 0 sits centered at 12 o'clock (-90 deg) and proceeds clockwise.
 */
export function computeRadialSliceSelection({
  centerX = 0,
  centerY = 0,
  pointerX = 0,
  pointerY = 0,
  deadzonePx = 30,
  sliceCount = 8,
} = {}) {
  const count = Math.max(2, Math.min(12, Math.round(Number(sliceCount) || 8)));
  const dx = Number(pointerX) - Number(centerX);
  const dy = Number(pointerY) - Number(centerY);
  const distancePx = Math.hypot(dx, dy);

  if (!Number.isFinite(distancePx) || distancePx < Math.max(8, Number(deadzonePx) || 30)) {
    return { activeIndex: -1, distancePx: Number.isFinite(distancePx) ? distancePx : 0, angleDeg: 0, inDeadzone: true };
  }

  // Angle clockwise from 12 o'clock (0..360)
  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const angleDeg = ((rawDeg % 360) + 360) % 360;
  const step = 360 / count;
  const shifted = (angleDeg + step / 2) % 360;
  const activeIndex = Math.floor(shifted / step) % count;

  return {
    activeIndex,
    distancePx: Math.round(distancePx * 10) / 10,
    angleDeg: Math.round(angleDeg * 10) / 10,
    inDeadzone: false,
  };
}

/**
 * 2. Teach-Your-Own Custom Gesture Recorder
 * Extracts a 10-element translation- and scale-invariant signature from 21 hand landmarks:
 * - 5 normalized fingertip-to-wrist distances (thumb, index, middle, ring, pinky)
 * - 5 normalized inter-finger & thumb-pinch distances
 */
export function extractNormalizedHandSignature(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) return null;
  const pts = landmarks.map((pt) => {
    if (Array.isArray(pt)) return { x: Number(pt[0]) || 0, y: Number(pt[1]) || 0 };
    return { x: Number(pt?.x) || 0, y: Number(pt?.y) || 0 };
  });

  const wrist = pts[0];
  const midMcp = pts[9];
  const palmScale = Math.max(0.02, Math.hypot(midMcp.x - wrist.x, midMcp.y - wrist.y));
  const distNorm = (a, b) => Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y) / palmScale;

  const features = [
    distNorm(4, 0),  // thumb tip to wrist
    distNorm(8, 0),  // index tip to wrist
    distNorm(12, 0), // middle tip to wrist
    distNorm(16, 0), // ring tip to wrist
    distNorm(20, 0), // pinky tip to wrist
    distNorm(4, 8),  // thumb-index pinch span
    distNorm(4, 12), // thumb-middle span
    distNorm(8, 12), // index-middle spread
    distNorm(12, 16),// middle-ring spread
    distNorm(16, 20),// ring-pinky spread
  ];

  return features.map((v) => Math.round(v * 1000) / 1000);
}

/**
 * Builds deterministic preset hand signatures for quick studio testing or fallback recording
 * when a physical webcam isn't attached.
 */
export const SAMPLE_CUSTOM_POSE_SIGNATURES = Object.freeze({
  rock_on: [1.12, 2.08, 0.86, 0.84, 1.94, 1.48, 0.72, 1.25, 0.24, 1.18],
  ok_sign: [1.24, 1.26, 2.12, 2.02, 1.88, 0.14, 1.05, 0.96, 0.34, 0.38],
  finger_gun: [1.58, 2.14, 0.88, 0.82, 0.78, 1.32, 0.92, 1.34, 0.24, 0.22],
  vulcan: [1.45, 2.05, 2.14, 2.04, 1.92, 1.28, 1.44, 0.22, 0.84, 0.24],
});

export function normalizeCustomGestureRecord(input = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const id = String(src.id || `cg_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || `cg_${Date.now()}`;
  const name = String(src.name || 'Custom Pose').trim().slice(0, 32) || 'Custom Pose';
  const action = String(src.action || 'screenshot').trim().slice(0, 40) || 'screenshot';
  const hotkey = String(src.hotkey || '').trim().slice(0, 32);
  const rawSig = Array.isArray(src.signature) ? src.signature : [];
  const signature = rawSig.length === 10
    ? rawSig.map((v) => Math.round(clamp(v, 0, 5, 1) * 1000) / 1000)
    : [...SAMPLE_CUSTOM_POSE_SIGNATURES.ok_sign];

  return {
    id,
    name,
    action,
    hotkey,
    signature,
    createdAt: Number(src.createdAt) || Date.now(),
  };
}

/**
 * Matches a live 10-feature signature against saved custom gestures using RMS Euclidean distance.
 */
export function matchCustomGesture(liveSignature, customGestures = [], threshold = 0.28) {
  if (!Array.isArray(liveSignature) || liveSignature.length !== 10 || !Array.isArray(customGestures) || customGestures.length === 0) {
    return { matched: false, gesture: null, distance: Infinity, confidence: 0 };
  }

  let best = null;
  let bestDist = Infinity;

  for (const g of customGestures) {
    if (!g || !Array.isArray(g.signature) || g.signature.length !== 10) continue;
    let sumSq = 0;
    for (let i = 0; i < 10; i++) {
      const d = (Number(liveSignature[i]) || 0) - (Number(g.signature[i]) || 0);
      sumSq += d * d;
    }
    const rms = Math.sqrt(sumSq / 10);
    if (rms < bestDist) {
      bestDist = rms;
      best = g;
    }
  }

  const maxDist = Math.max(0.08, Math.min(0.8, Number(threshold) || 0.28));
  if (best && bestDist <= maxDist) {
    const confidence = Math.max(0, Math.min(1, 1 - bestDist / maxDist));
    return {
      matched: true,
      gesture: best,
      distance: Math.round(bestDist * 1000) / 1000,
      confidence: Math.round(confidence * 100) / 100,
    };
  }

  return { matched: false, gesture: null, distance: Math.round(bestDist * 1000) / 1000, confidence: 0 };
}

/**
 * 3A. Two-Hand Spatial Zoom
 * When both hands are pinching, measures change in Euclidean span between hands to produce smooth zoom steps.
 */
export function computeTwoHandSpatialZoom({
  enabled = true,
  leftPinch = false,
  rightPinch = false,
  leftPos = null,
  rightPos = null,
  prevSpan = null,
  sensitivity = 1.0,
  deadzone = 0.012,
} = {}) {
  if (!enabled || !leftPinch || !rightPinch || !leftPos || !rightPos) {
    return { active: false, zoomDelta: 0, span: null, direction: 'none' };
  }

  const span = Math.hypot((rightPos.x ?? 0) - (leftPos.x ?? 0), (rightPos.y ?? 0) - (leftPos.y ?? 0));
  if (prevSpan === null || prevSpan === undefined || !Number.isFinite(Number(prevSpan))) {
    return { active: true, zoomDelta: 0, span: Math.round(span * 1000) / 1000, direction: 'hold' };
  }

  const delta = span - Number(prevSpan);
  if (Math.abs(delta) < deadzone) {
    return { active: true, zoomDelta: 0, span: Math.round(span * 1000) / 1000, direction: 'hold' };
  }

  const gain = clamp(sensitivity, 0.4, 3.0, 1.0);
  const zoomDelta = Math.round(clamp(delta * 18 * gain, -12, 12, 0) * 10) / 10;
  return {
    active: true,
    zoomDelta,
    span: Math.round(span * 1000) / 1000,
    direction: zoomDelta > 0 ? 'in' : 'out',
  };
}

/**
 * 3B. Gesture Window Snap Fling
 * Detects fast directional edge flings during drag to trigger Win+Left, Win+Right, or Win+Up snap layouts.
 */
export function computeWindowSnapEdge({
  enabled = true,
  dragging = false,
  normX = 0.5,
  normY = 0.5,
  velocityX = 0,
  velocityY = 0,
} = {}) {
  if (!enabled || !dragging) {
    return { snap: null, hotkey: null, label: '' };
  }

  const x = clamp(normX, 0, 1, 0.5);
  const y = clamp(normY, 0, 1, 0.5);
  const vx = Number(velocityX) || 0;
  const vy = Number(velocityY) || 0;

  if (y <= 0.08 && vy <= -0.35) {
    return { snap: 'maximize', hotkey: 'win_up', label: 'Maximize Window (Win+↑)' };
  }
  if (x <= 0.08 && vx <= -0.35) {
    return { snap: 'left', hotkey: 'win_left', label: 'Snap Left Half (Win+←)' };
  }
  if (x >= 0.92 && vx >= 0.35) {
    return { snap: 'right', hotkey: 'win_right', label: 'Snap Right Half (Win+→)' };
  }

  return { snap: null, hotkey: null, label: '' };
}

/**
 * 4. Touchless Virtual Air Keyboard Reducer
 */
export function applyAirKeyboardKey(currentText = '', keyId = '', { shift = false } = {}) {
  const text = String(currentText ?? '');
  const key = String(keyId || '');

  if (key === 'BACKSPACE') {
    return { text: text.slice(0, -1), submitted: false, shift };
  }
  if (key === 'CLEAR') {
    return { text: '', submitted: false, shift: false };
  }
  if (key === 'SPACE') {
    return { text: `${text} `, submitted: false, shift };
  }
  if (key === 'SHIFT') {
    return { text, submitted: false, shift: !shift };
  }
  if (key === 'ENTER') {
    return { text, submitted: true, shift: false };
  }

  if (key.length === 1) {
    const ch = shift ? key.toUpperCase() : key;
    return { text: `${text}${ch}`, submitted: false, shift: false };
  }

  return { text, submitted: false, shift };
}

/**
 * 5A. Wrist-Rest Ergonomic Wellness Coach
 */
export function computeWellnessBreakState({
  enabled = true,
  activeSteeringMs = 0,
  breakIntervalMin = 20,
  restDurationSec = 20,
  restingSinceMs = 0,
  snoozedUntilMs = 0,
  nowMs = 0,
} = {}) {
  const intervalMs = Math.max(5, Math.min(60, Number(breakIntervalMin) || 20)) * 60_000;
  const restMs = Math.max(10, Math.min(60, Number(restDurationSec) || 20)) * 1000;
  const activeMs = Math.max(0, Number(activeSteeringMs) || 0);
  const activeMinutes = Math.round((activeMs / 60_000) * 10) / 10;
  const progress = Math.min(1, activeMs / intervalMs);

  if (restingSinceMs > 0 && nowMs >= restingSinceMs) {
    const elapsed = nowMs - restingSinceMs;
    if (elapsed < restMs) {
      return {
        status: 'resting',
        activeMinutes,
        progress: 1,
        restRemainingSec: Math.ceil((restMs - elapsed) / 1000),
      };
    }
    return { status: 'rest_complete', activeMinutes: 0, progress: 0, restRemainingSec: 0 };
  }

  if (!enabled) {
    return { status: 'ok', activeMinutes, progress, restRemainingSec: 0 };
  }

  if (activeMs >= intervalMs && nowMs >= (Number(snoozedUntilMs) || 0)) {
    return {
      status: 'suggest_break',
      activeMinutes,
      progress: 1,
      restRemainingSec: Math.round(restMs / 1000),
    };
  }

  return { status: 'ok', activeMinutes, progress, restRemainingSec: 0 };
}

/**
 * 5B. Shareable Profile Export / Import Bundle (.json)
 */
export function exportStudioProfileBundle({
  profileName = 'SSJ HoloMotion Profile',
  ergonomicsConfig = {},
  gestureMappings = {},
  customGestures = [],
  actionsRingSlices = DEFAULT_ACTIONS_RING_SLICES,
  oneEuroFilter = {},
  wellnessIntervalMin = 20,
} = {}) {
  return {
    app: 'SSJ_HoloMotion',
    schemaVersion: PROFILE_BUNDLE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    profileName: String(profileName || 'SSJ HoloMotion Profile').trim().slice(0, 60),
    ergonomicsConfig: ergonomicsConfig && typeof ergonomicsConfig === 'object' ? { ...ergonomicsConfig } : {},
    gestureMappings: gestureMappings && typeof gestureMappings === 'object' ? { ...gestureMappings } : {},
    customGestures: Array.isArray(customGestures)
      ? customGestures.slice(0, 24).map((g) => normalizeCustomGestureRecord(g))
      : [],
    actionsRingSlices: Array.isArray(actionsRingSlices) && actionsRingSlices.length >= 4
      ? actionsRingSlices.slice(0, 8)
      : [...DEFAULT_ACTIONS_RING_SLICES],
    oneEuroFilter: oneEuroFilter && typeof oneEuroFilter === 'object' ? { ...oneEuroFilter } : {},
    wellnessIntervalMin: Math.round(clamp(wellnessIntervalMin, 5, 60, 20)),
  };
}

export function parseStudioProfileBundle(raw) {
  let obj = raw;
  if (typeof raw === 'string') {
    try {
      obj = JSON.parse(raw);
    } catch {
      return { ok: false, bundle: null, error: 'Invalid JSON profile file.' };
    }
  }
  if (!obj || typeof obj !== 'object' || obj.app !== 'SSJ_HoloMotion') {
    return { ok: false, bundle: null, error: 'Unrecognized profile format (missing SSJ_HoloMotion header).' };
  }
  if (Number(obj.schemaVersion) !== PROFILE_BUNDLE_SCHEMA_VERSION) {
    return { ok: false, bundle: null, error: `Unsupported profile schema version: ${obj.schemaVersion}` };
  }

  return {
    ok: true,
    error: null,
    bundle: exportStudioProfileBundle(obj),
  };
}

/**
 * 6. Mobile Presentation Timer Formatter
 */
export function formatPresentationTimer(totalSeconds = 0) {
  const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
