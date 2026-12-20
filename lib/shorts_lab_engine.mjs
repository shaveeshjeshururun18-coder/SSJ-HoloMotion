/**
 * SSJ HoloMotion Studio — Creator Shorts Lab Pure Core Engine
 * Covers deterministic pure logic for all 6 viral creator features:
 *  1. 3D Hologram Particle Morphing (Galaxy, Saturn, DNA, Arc Reactor, Cyber Heart)
 *  2. Mid-Air Neon Drawing Canvas ("Air Canvas") stroke & palm-wipe engine
 *  3. Iron Man / VisionOS Radial Wheel Menu angle & slice math
 *  4. Air Synth & Sci-Fi Gesture SFX musical scale & modulation mapper
 *  5. Custom Gesture 2-Second Hold Trainer & 5-finger signature synthesizer
 *  6. 9:16 Vertical YouTube Shorts Frame Composer & duration formatter
 */

export const HOLOGRAM_SHAPES = Object.freeze([
  {
    id: 'galaxy',
    label: 'Spiral Galaxy',
    shortLabel: 'Galaxy',
    accent: '#38BDF8',
    secondary: '#A855F7',
    description: 'Four-arm logarithmic spiral with luminous galactic core',
  },
  {
    id: 'saturn',
    label: 'Saturn Rings',
    shortLabel: 'Saturn',
    accent: '#F59E0B',
    secondary: '#38BDF8',
    description: 'Planetary sphere encircled by tilted Cassini particle rings',
  },
  {
    id: 'dna',
    label: 'DNA Helix',
    shortLabel: 'DNA',
    accent: '#10B981',
    secondary: '#06B6D4',
    description: 'Intertwined double helix strands linked by quantized base rungs',
  },
  {
    id: 'arc_reactor',
    label: 'Arc Reactor',
    shortLabel: 'Reactor',
    accent: '#22D3EE',
    secondary: '#60A5FA',
    description: 'Concentric palladium containment rings and 10 radial coils',
  },
  {
    id: 'heart',
    label: 'Cyber Heart',
    shortLabel: 'Heart',
    accent: '#F43F5E',
    secondary: '#C084FC',
    description: 'Volumetric 3D parametric heart shell with pulsing core',
  },
]);

export const AIR_CANVAS_PALETTES = Object.freeze([
  { id: 'cyan', label: 'Cyan Pulse', color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.75)' },
  { id: 'violet', label: 'Plasma Violet', color: '#A855F7', glow: 'rgba(168, 85, 247, 0.75)' },
  { id: 'gold', label: 'Solar Gold', color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.75)' },
  { id: 'emerald', label: 'Emerald Laser', color: '#34D399', glow: 'rgba(52, 211, 153, 0.75)' },
  { id: 'crimson', label: 'Crimson Spark', color: '#FB7185', glow: 'rgba(251, 113, 133, 0.75)' },
]);

export const SHORTS_RADIAL_SLICES = Object.freeze([
  { id: 'next_shape', label: 'Next Shape', shortcut: 'Morph', color: '#22D3EE' },
  { id: 'explode', label: 'Burst', shortcut: 'Explode', color: '#F59E0B' },
  { id: 'toggle_draw', label: 'Air Canvas', shortcut: 'Draw', color: '#A855F7' },
  { id: 'clear_ink', label: 'Clear Ink', shortcut: 'Wipe', color: '#FB7185' },
  { id: 'toggle_synth', label: 'Air Synth', shortcut: 'Audio', color: '#34D399' },
  { id: 'record_short', label: '9:16 Rec', shortcut: 'Shorts', color: '#F43F5E' },
  { id: 'open_trainer', label: 'Train Pose', shortcut: 'Custom', color: '#60A5FA' },
  { id: 'cycle_theme', label: 'VFX Theme', shortcut: 'Style', color: '#C084FC' },
]);

export const SYNTH_SCALES = Object.freeze({
  pentatonic: {
    id: 'pentatonic',
    label: 'Cyber Pentatonic',
    semitones: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24],
    rootMidi: 48, // C3
  },
  cyberpunk: {
    id: 'cyberpunk',
    label: 'Dark Phrygian',
    semitones: [0, 1, 3, 5, 7, 8, 10, 12, 13, 15, 19],
    rootMidi: 45, // A2
  },
  dorian: {
    id: 'dorian',
    label: 'Dorian Space',
    semitones: [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 19],
    rootMidi: 50, // D3
  },
  ambient: {
    id: 'ambient',
    label: 'Lydian Dream',
    semitones: [0, 2, 4, 6, 7, 9, 11, 12, 14, 16, 19],
    rootMidi: 53, // F3
  },
});

const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

function clamp(value, min, max, fallback = min) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/** Deterministic fast PRNG (Mulberry32) so particle geometry is stable & unit-testable. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb01(hex) {
  const clean = String(hex || '#22D3EE').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const intVal = Number.parseInt(full, 16);
  if (!Number.isFinite(intVal)) return [0.13, 0.83, 0.93];
  return [
    ((intVal >> 16) & 255) / 255,
    ((intVal >> 8) & 255) / 255,
    (intVal & 255) / 255,
  ];
}

function mixRgb(a, b, t) {
  const k = clamp(t, 0, 1, 0.5);
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

/**
 * 1. Generates deterministic 3D target positions & RGB colors for a hologram shape.
 */
export function generateHologramTargets(shapeId = 'galaxy', count = 2400) {
  const safeCount = Math.max(64, Math.min(12000, Math.round(Number(count) || 2400)));
  const shape = HOLOGRAM_SHAPES.find((s) => s.id === shapeId) || HOLOGRAM_SHAPES[0];
  const positions = new Float32Array(safeCount * 3);
  const colors = new Float32Array(safeCount * 3);

  const seedMap = { galaxy: 101, saturn: 202, dna: 303, arc_reactor: 404, heart: 505 };
  const rand = mulberry32(seedMap[shape.id] || 101);
  const primaryRgb = hexToRgb01(shape.accent);
  const secondaryRgb = hexToRgb01(shape.secondary);
  const whiteRgb = [0.96, 0.98, 1.0];

  for (let i = 0; i < safeCount; i++) {
    const idx = i * 3;
    let x = 0;
    let y = 0;
    let z = 0;
    let colorMix = 0.5;
    let boostWhite = 0;

    if (shape.id === 'galaxy') {
      const arms = 4;
      const arm = i % arms;
      const radius = Math.pow(rand(), 0.62) * 3.1;
      const spinAngle = radius * 1.85;
      const branchAngle = (arm / arms) * Math.PI * 2;
      const spread = (0.14 + radius * 0.14) * (rand() - 0.5);
      const angle = branchAngle + spinAngle + spread;
      x = Math.cos(angle) * radius;
      z = Math.sin(angle) * radius;
      y = (rand() - 0.5) * (0.65 / (0.45 + radius));
      colorMix = clamp(radius / 3.1, 0, 1);
      boostWhite = radius < 0.55 ? 0.55 : 0;
    } else if (shape.id === 'saturn') {
      if (i < safeCount * 0.42) {
        // Planet sphere (Fibonacci-ish jittered shell)
        const u = rand();
        const v = rand();
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const r = 1.12 + (rand() - 0.5) * 0.06;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi) * 0.92;
        z = r * Math.sin(phi) * Math.sin(theta);
        colorMix = 0.18 + Math.abs(Math.cos(phi)) * 0.25;
      } else {
        // Tilted concentric rings with Cassini division gap
        const angle = rand() * Math.PI * 2;
        const innerRing = rand() < 0.55;
        const r = innerRing
          ? 1.55 + rand() * 0.72
          : 2.45 + rand() * 0.85;
        const rx = Math.cos(angle) * r;
        const rz = Math.sin(angle) * r;
        const ry = (rand() - 0.5) * 0.05;
        const tilt = 0.42;
        x = rx;
        y = ry * Math.cos(tilt) - rz * Math.sin(tilt);
        z = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        colorMix = clamp((r - 1.55) / 1.75, 0, 1);
        boostWhite = innerRing ? 0.12 : 0.28;
      }
    } else if (shape.id === 'dna') {
      const rungShare = safeCount * 0.22;
      if (i < safeCount - rungShare) {
        const strand = i % 2;
        const t = (i / (safeCount - rungShare)) * 2 - 1; // -1..1
        const turns = 2.6;
        const angle = t * Math.PI * 2 * turns + strand * Math.PI;
        const radius = 1.15 + (rand() - 0.5) * 0.12;
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        y = t * 2.55 + (rand() - 0.5) * 0.08;
        colorMix = strand === 0 ? 0.15 : 0.85;
      } else {
        const rungIdx = i % 16;
        const t = (rungIdx / 15) * 2 - 1;
        const angle = t * Math.PI * 2 * 2.6;
        const span = (rand() * 2 - 1) * 1.12;
        x = Math.cos(angle) * span;
        z = Math.sin(angle) * span;
        y = t * 2.55 + (rand() - 0.5) * 0.04;
        colorMix = 0.5;
        boostWhite = 0.35;
      }
    } else if (shape.id === 'arc_reactor') {
      const bucket = i % 10;
      const angle = rand() * Math.PI * 2;
      if (bucket < 2) {
        // Luminous central core
        const r = Math.sqrt(rand()) * 0.72;
        x = Math.cos(angle) * r;
        y = Math.sin(angle) * r;
        z = (rand() - 0.5) * 0.35;
        colorMix = 0.08;
        boostWhite = 0.6;
      } else if (bucket < 6) {
        // 10 radial electromagnetic copper/plasma coils
        const coil = Math.floor(rand() * 10);
        const baseA = (coil / 10) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const r = 1.05 + rand() * 1.15;
        x = Math.cos(baseA) * r;
        y = Math.sin(baseA) * r;
        z = Math.sin((r - 1.05) * 6) * 0.22 + (rand() - 0.5) * 0.14;
        colorMix = 0.35 + (r - 1.05) * 0.45;
      } else {
        // Outer containment torus ring
        const majorR = 2.42;
        const minorR = 0.26;
        const tubeA = rand() * Math.PI * 2;
        const rr = majorR + Math.cos(tubeA) * minorR;
        x = Math.cos(angle) * rr;
        y = Math.sin(angle) * rr;
        z = Math.sin(tubeA) * minorR * 1.25;
        colorMix = 0.78;
      }
    } else {
      // Volumetric 3D Cyber Heart
      const t = rand() * Math.PI * 2;
      const shell = 0.72 + Math.pow(rand(), 0.45) * 0.36;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const depthThickness = (1 - Math.abs(Math.sin(t)) * 0.35) * 4.8;
      const hz = (rand() * 2 - 1) * depthThickness * (1.15 - shell * 0.5);
      x = (hx / 8.2) * shell;
      y = ((hy + 1.8) / 8.2) * shell;
      z = (hz / 8.2) * shell;
      colorMix = clamp((t / (Math.PI * 2)), 0, 1);
      boostWhite = shell < 0.8 ? 0.32 : 0.05;
    }

    positions[idx] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;

    const baseRgb = mixRgb(primaryRgb, secondaryRgb, colorMix);
    const finalRgb = boostWhite > 0 ? mixRgb(baseRgb, whiteRgb, boostWhite) : baseRgb;
    colors[idx] = finalRgb[0];
    colors[idx + 1] = finalRgb[1];
    colors[idx + 2] = finalRgb[2];
  }

  return {
    shapeId: shape.id,
    count: safeCount,
    positions,
    colors,
  };
}

/**
 * Computes frame-independent 3D hologram control targets from live hand telemetry or pointer state.
 */
export function computeParticleControlState({
  pinchSpan = 0.5,
  isOpenPalm = false,
  handX = 0.5,
  handY = 0.5,
  burstEnergy = 0,
  dtSec = 0.016,
} = {}) {
  const safeSpan = clamp(pinchSpan, 0, 1, 0.5);
  const safeX = clamp(handX, 0, 1, 0.5);
  const safeY = clamp(handY, 0, 1, 0.5);
  const safeDt = clamp(dtSec, 0.001, 0.25, 0.016);

  // Pinching closer condenses scale; spreading fingers expands hologram
  const targetScale = Math.round((0.55 + safeSpan * 1.15) * 1000) / 1000;
  const decayedBurst = Math.max(0, clamp(burstEnergy, 0, 2.5, 0) - safeDt * 1.85);
  const dispersion = Math.round(Math.min(2.2, (isOpenPalm ? 1.15 : 0) + decayedBurst) * 1000) / 1000;

  return {
    targetScale,
    dispersion,
    nextBurstEnergy: Math.round(decayedBurst * 1000) / 1000,
    targetRotY: Math.round((safeX - 0.5) * Math.PI * 1.35 * 1000) / 1000,
    targetRotX: Math.round((safeY - 0.5) * Math.PI * 0.75 * 1000) / 1000,
    attractor: {
      x: Math.round((safeX - 0.5) * 5.2 * 1000) / 1000,
      y: Math.round((0.5 - safeY) * 3.6 * 1000) / 1000,
      z: 0,
    },
  };
}

/**
 * 2. Mid-Air Neon Drawing Canvas ("Air Canvas") Pure Stroke Reducers
 */
export function appendAirStrokePoint(strokes = [], point, {
  strokeId = null,
  color = '#22D3EE',
  glow = 'rgba(34, 211, 238, 0.75)',
  width = 5,
  minDistance = 0.004,
  maxStrokes = 48,
} = {}) {
  if (!point || !Number.isFinite(Number(point.x)) || !Number.isFinite(Number(point.y))) {
    return Array.isArray(strokes) ? strokes : [];
  }
  const nx = clamp(point.x, 0, 1, 0.5);
  const ny = clamp(point.y, 0, 1, 0.5);
  const list = Array.isArray(strokes) ? strokes.slice(-maxStrokes) : [];
  const activeId = strokeId || `stroke_${Date.now()}`;
  const last = list[list.length - 1];

  if (last && last.id === activeId) {
    const prevPt = last.points[last.points.length - 1];
    if (prevPt && Math.hypot(nx - prevPt.x, ny - prevPt.y) < minDistance) {
      return list;
    }
    const updated = {
      ...last,
      points: [...last.points.slice(-399), { x: nx, y: ny }],
    };
    return [...list.slice(0, -1), updated];
  }

  return [
    ...list,
    {
      id: activeId,
      color: String(color || '#22D3EE'),
      glow: String(glow || 'rgba(34, 211, 238, 0.75)'),
      width: clamp(width, 2, 18, 5),
      points: [{ x: nx, y: ny }],
    },
  ];
}

export function undoAirStroke(strokes = []) {
  if (!Array.isArray(strokes) || strokes.length === 0) return [];
  return strokes.slice(0, -1);
}

export function shouldWipeCanvasOnPalm({ gesture = '', holdMs = 0, thresholdMs = 900 } = {}) {
  const token = String(gesture || '').trim().toUpperCase();
  return token === 'OPEN_PALM' && Number(holdMs) >= Math.max(300, Number(thresholdMs) || 900);
}

/**
 * 3. Iron Man / VisionOS Radial Wheel Selection
 */
export function resolveRadialSelection({
  centerX = 0,
  centerY = 0,
  pointerX = 0,
  pointerY = 0,
  deadzonePx = 34,
  sliceCount = SHORTS_RADIAL_SLICES.length,
} = {}) {
  const count = Math.max(3, Math.min(12, Math.round(Number(sliceCount) || 8)));
  const dx = Number(pointerX) - Number(centerX);
  const dy = Number(pointerY) - Number(centerY);
  const dist = Math.hypot(dx, dy);

  if (!Number.isFinite(dist) || dist < Math.max(10, Number(deadzonePx) || 34)) {
    return { activeIndex: -1, inDeadzone: true, angleDeg: 0, distancePx: Number.isFinite(dist) ? Math.round(dist) : 0 };
  }

  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const angleDeg = ((rawDeg % 360) + 360) % 360;
  const step = 360 / count;
  const activeIndex = Math.floor(((angleDeg + step / 2) % 360) / step) % count;

  return {
    activeIndex,
    inDeadzone: false,
    angleDeg: Math.round(angleDeg * 10) / 10,
    distancePx: Math.round(dist),
  };
}

/**
 * 4. Air Synth & Sci-Fi SFX Musical Parameter Mapper
 */
export function midiToFrequency(midi) {
  return Math.round(440 * Math.pow(2, (Number(midi) - 69) / 12) * 100) / 100;
}

export function midiToNoteName(midi) {
  const m = Math.round(Number(midi) || 60);
  const name = NOTE_NAMES[((m % 12) + 12) % 12];
  const octave = Math.floor(m / 12) - 1;
  return `${name}${octave}`;
}

export function mapHandToSynthParams({
  normX = 0.5,
  normY = 0.5,
  pinchSpan = 0.5,
  scaleId = 'pentatonic',
} = {}) {
  const scale = SYNTH_SCALES[scaleId] || SYNTH_SCALES.pentatonic;
  const x = clamp(normX, 0, 1, 0.5);
  const y = clamp(normY, 0, 1, 0.5);
  const span = clamp(pinchSpan, 0, 1, 0.5);

  const noteIdx = Math.min(
    scale.semitones.length - 1,
    Math.floor(x * scale.semitones.length)
  );
  const midi = scale.rootMidi + scale.semitones[noteIdx];
  const frequencyHz = midiToFrequency(midi);
  const noteName = midiToNoteName(midi);

  // Higher hand (lower normY) opens up the resonant lowpass filter
  const openRatio = 1 - y;
  const filterCutoffHz = Math.round(280 + Math.pow(openRatio, 1.8) * 5400);
  const resonanceQ = Math.round((1.4 + (1 - span) * 6.5) * 100) / 100;
  const stereoPan = Math.round((x * 2 - 1) * 0.75 * 100) / 100;
  const detuneCents = Math.round((1 - span) * 18);

  return {
    scaleId: scale.id,
    midi,
    noteName,
    frequencyHz,
    filterCutoffHz,
    resonanceQ,
    stereoPan,
    detuneCents,
  };
}

/**
 * 5. Custom Gesture 2-Second Hold Trainer & 5-Finger Pose Synthesizer
 */
export function buildSignatureFromFingerStates(fingers = {}) {
  const thumb = clamp(fingers.thumb ?? 1, 0, 1, 1);
  const index = clamp(fingers.index ?? 1, 0, 1, 1);
  const middle = clamp(fingers.middle ?? 0, 0, 1, 0);
  const ring = clamp(fingers.ring ?? 0, 0, 1, 0);
  const pinky = clamp(fingers.pinky ?? 1, 0, 1, 1);

  const f = [
    0.85 + thumb * 0.72,
    0.82 + index * 1.32,
    0.80 + middle * 1.36,
    0.78 + ring * 1.28,
    0.76 + pinky * 1.18,
    0.22 + Math.abs(thumb - index) * 0.65 + (thumb * index) * 0.68,
    0.35 + (thumb + middle) * 0.45,
    0.24 + Math.abs(index - middle) * 0.96,
    0.22 + Math.abs(middle - ring) * 0.78,
    0.22 + Math.abs(ring - pinky) * 0.92,
  ];
  return f.map((v) => Math.round(v * 1000) / 1000);
}

export function computeHoldCaptureProgress({ samples = [], elapsedMs = 0, targetHoldMs = 2000 } = {}) {
  const goal = Math.max(400, Number(targetHoldMs) || 2000);
  const valid = (Array.isArray(samples) ? samples : []).filter(
    (s) => Array.isArray(s) && s.length === 10
  );
  const progress = Math.round(clamp(Number(elapsedMs) / goal, 0, 1, 0) * 1000) / 1000;
  const complete = progress >= 1 && valid.length > 0;

  let averagedSignature = null;
  if (valid.length > 0) {
    averagedSignature = new Array(10).fill(0);
    for (const sig of valid) {
      for (let i = 0; i < 10; i++) {
        averagedSignature[i] += Number(sig[i]) || 0;
      }
    }
    averagedSignature = averagedSignature.map((sum) => Math.round((sum / valid.length) * 1000) / 1000);
  }

  return {
    progress,
    percent: Math.round(progress * 100),
    sampleCount: valid.length,
    complete,
    averagedSignature,
  };
}

/**
 * 6. 9:16 Vertical YouTube Shorts Clip Composer Geometry & Timer
 */
export function computeShortsFrameLayout({
  srcWidth = 1280,
  srcHeight = 720,
  outWidth = 540,
  outHeight = 960,
} = {}) {
  const sw = Math.max(1, Number(srcWidth) || 1280);
  const sh = Math.max(1, Number(srcHeight) || 720);
  const ow = Math.max(90, Number(outWidth) || 540);
  const oh = Math.max(160, Number(outHeight) || 960);

  const srcAspect = sw / sh;
  const outAspect = ow / oh;

  let sx = 0;
  let sy = 0;
  let cropW = sw;
  let cropH = sh;

  if (srcAspect > outAspect) {
    cropW = sh * outAspect;
    sx = (sw - cropW) / 2;
  } else if (srcAspect < outAspect) {
    cropH = sw / outAspect;
    sy = (sh - cropH) / 2;
  }

  return {
    sx: Math.round(sx),
    sy: Math.round(sy),
    sw: Math.round(cropW),
    sh: Math.round(cropH),
    dx: 0,
    dy: 0,
    dw: Math.round(ow),
    dh: Math.round(oh),
    aspectLabel: '9:16',
  };
}

export function formatClipDuration(elapsedMs = 0) {
  const totalSec = Math.max(0, Math.floor((Number(elapsedMs) || 0) / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
