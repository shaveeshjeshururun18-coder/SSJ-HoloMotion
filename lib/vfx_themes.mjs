/**
 * SSJ HoloMotion — Multi-Theme 60-144 Hz Holographic VFX Engine
 *
 * Distinct, high-craft procedural VFX themes rendered on HTML5 Canvas:
 *  - DOCTOR_STRANGE : Enhanced Eldritch Tao Mandala, Mirror Dimension dodecagram,
 *                     orbiting arcane runes, rising fiery ember trails & spell bursts
 *  - SPIDER_MAN     : Dynamic elastic silk web lattice, expressive mechanical spider-lens
 *                     aperture, comic Spider-Sense zig-zag tingle waves & web-shot bursts
 *  - IRON_MAN       : Mark-85 J.A.R.V.I.S. holographic combat HUD, rotating Arc Reactor,
 *                     converging target-lock brackets, azimuth compass & repulsor blasts
 *  - CYBERPUNK      : Clean precision neon reticle & minimal dual-hand telemetry
 */

export const VFX_THEME_ORDER = [
  'DOCTOR_STRANGE',
  'SPIDER_MAN',
  'IRON_MAN',
  'BLACK_PANTHER',
  'CYBERPUNK',
];

export const VFX_THEMES = {
  DOCTOR_STRANGE: {
    id: 'DOCTOR_STRANGE',
    name: 'Doctor Strange',
    shortName: 'Doctor Strange',
    subtitle: 'Eldritch Tao Mandala · Mirror Dimension',
    zoneLabel: 'SANCTUM SANCTORUM · 1:1 ACTIVE ZONE',
    accent: '#FFB703',
    secondary: '#FB5607',
    core: '#FFF7D6',
    glow: 'rgba(251, 86, 7, 0.45)',
    bgInner: '#240E08',
    bgOuter: '#0D050A',
    buttonBg: 'bg-amber-400 hover:bg-amber-300 text-ink',
  },
  SPIDER_MAN: {
    id: 'SPIDER_MAN',
    name: 'Spider-Man',
    shortName: 'Spider-Man',
    subtitle: 'Web-Slinger Lattice · Spider-Sense',
    zoneLabel: 'WEB-SLINGER ARENA · 1:1 ACTIVE ZONE',
    accent: '#FF2A42',
    secondary: '#2563EB',
    core: '#F8FAFC',
    glow: 'rgba(255, 42, 66, 0.45)',
    bgInner: '#1E0B18',
    bgOuter: '#090D1E',
    buttonBg: 'bg-rose-600 hover:bg-rose-500 text-white',
  },
  IRON_MAN: {
    id: 'IRON_MAN',
    name: 'Iron Man',
    shortName: 'Iron Man',
    subtitle: 'Mark-85 J.A.R.V.I.S. · Arc Reactor HUD',
    zoneLabel: 'STARK MARK-85 TARGETING · 1:1 ACTIVE ZONE',
    accent: '#00F0FF',
    secondary: '#F59E0B',
    core: '#E0F7FF',
    glow: 'rgba(0, 240, 255, 0.45)',
    bgInner: '#071E36',
    bgOuter: '#030B16',
    buttonBg: 'bg-sky-500 hover:bg-sky-400 text-ink',
  },
  BLACK_PANTHER: {
    id: 'BLACK_PANTHER',
    name: 'Black Panther',
    shortName: 'Black Panther',
    subtitle: 'Wakandan Vibranium · Kinetic Claws',
    zoneLabel: 'WAKANDA VIBRANIUM CORE · 1:1 ACTIVE ZONE',
    accent: '#A855F7',
    secondary: '#3B82F6',
    gold: '#FACC15',
    core: '#F3E8FF',
    glow: 'rgba(168, 85, 247, 0.50)',
    bgInner: '#1B0B33',
    bgOuter: '#05040A',
    buttonBg: 'bg-purple-600 hover:bg-purple-500 text-white',
  },
  CYBERPUNK: {
    id: 'CYBERPUNK',
    name: 'Cyberpunk Neon',
    shortName: 'Cyberpunk',
    subtitle: 'Precision Neon · Minimal Telemetry',
    zoneLabel: 'ACTIVE ERGONOMIC ZONE · 1:1 MATCH',
    accent: '#00FFC8',
    secondary: '#C8FF00',
    core: '#FFFFFF',
    glow: 'rgba(0, 255, 200, 0.35)',
    bgInner: '#1E1142',
    bgOuter: '#0C0720',
    buttonBg: 'bg-cyan-400 hover:bg-cyan-300 text-ink',
  },
};

export function normalizeVisualTheme(theme) {
  const key = String(theme || '').toUpperCase().trim();
  return VFX_THEMES[key] ? key : 'DOCTOR_STRANGE';
}

export function getThemeConfig(theme) {
  return VFX_THEMES[normalizeVisualTheme(theme)];
}

export function getNextVisualTheme(currentTheme) {
  const norm = normalizeVisualTheme(currentTheme);
  const idx = VFX_THEME_ORDER.indexOf(norm);
  return VFX_THEME_ORDER[(idx + 1) % VFX_THEME_ORDER.length];
}

/**
 * Pure geometry generator for Spider-Man elastic radial web anchor strands.
 */
export function computeSpiderWebStrands(cx, cy, width, height, numSpokes = 8) {
  const anchors = [
    { x: 0, y: 0 },
    { x: width * 0.5, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height * 0.5 },
    { x: width, y: height },
    { x: width * 0.5, y: height },
    { x: 0, y: height },
    { x: 0, y: height * 0.5 },
  ];
  const count = Math.max(4, Math.min(numSpokes, anchors.length));
  const strands = [];
  for (let i = 0; i < count; i++) {
    const a = anchors[i];
    const midX = (cx + a.x) * 0.5;
    const midY = (cy + a.y) * 0.5 + 14; // slight gravity catenary sag
    strands.push({
      x1: cx,
      y1: cy,
      ctrlX: midX,
      ctrlY: midY,
      x2: a.x,
      y2: a.y,
    });
  }
  return strands;
}

/**
 * Bounded, GC-friendly particle & burst engine shared across all VFX themes.
 */
export class VfxParticleSystem {
  constructor(maxParticles = 96, maxBursts = 12) {
    this.maxParticles = maxParticles;
    this.maxBursts = maxBursts;
    this.particles = [];
    this.bursts = [];
  }

  clear() {
    this.particles.length = 0;
    this.bursts.length = 0;
  }

  emit(x, y, themeId, { count = 2, speed = 70, spread = Math.PI * 2, baseAngle = 0 } = {}) {
    const theme = normalizeVisualTheme(themeId);
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) {
        this.particles.shift();
      }
      const ang = baseAngle + (Math.random() - 0.5) * spread;
      const spd = speed * (0.45 + Math.random() * 0.85);
      const isStrange = theme === 'DOCTOR_STRANGE';
      const isSpider = theme === 'SPIDER_MAN';
      const isIron = theme === 'IRON_MAN';
      const isPanther = theme === 'BLACK_PANTHER';

      const life = isStrange
        ? 0.35 + Math.random() * 0.45
        : isPanther
          ? 0.32 + Math.random() * 0.38
          : isIron
            ? 0.25 + Math.random() * 0.3
            : 0.3 + Math.random() * 0.35;

      this.particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (isStrange ? 35 + Math.random() * 40 : isPanther ? 15 : 0),
        gravity: isStrange ? -75 : isSpider ? 90 : isPanther ? -22 : 0,
        drag: isIron ? 0.92 : isPanther ? 0.94 : 0.96,
        life,
        maxLife: life,
        size: isStrange ? 1.8 + Math.random() * 2.4 : isPanther ? 1.8 + Math.random() * 2.2 : isSpider ? 1.5 + Math.random() * 2.0 : 1.6 + Math.random() * 1.8,
        theme,
      });
    }
  }

  triggerBurst(x, y, themeId, nowSec) {
    const theme = normalizeVisualTheme(themeId);
    if (this.bursts.length >= this.maxBursts) {
      this.bursts.shift();
    }
    this.bursts.push({
      x,
      y,
      theme,
      bornSec: nowSec,
      durationSec: theme === 'DOCTOR_STRANGE' ? 0.55 : theme === 'BLACK_PANTHER' ? 0.52 : theme === 'IRON_MAN' ? 0.48 : 0.45,
    });
    this.emit(x, y, theme, {
      count: theme === 'DOCTOR_STRANGE' || theme === 'BLACK_PANTHER' ? 18 : 14,
      speed: theme === 'IRON_MAN' || theme === 'BLACK_PANTHER' ? 185 : 145,
    });
  }

  step(dtSec, nowSec) {
    const dt = Math.max(0.001, Math.min(0.05, dtSec));
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.prevX = p.x;
      p.prevY = p.y;
      p.vy += p.gravity * dt;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      if (nowSec - this.bursts[i].bornSec >= this.bursts[i].durationSec) {
        this.bursts.splice(i, 1);
      }
    }
  }
}

const ARCANE_GLYPHS = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ'];

function drawDoctorStrangeMandala(ctx, cx, cy, radius, t, { gesture = 'IDLE', pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.4 : t;
  const scaleMod = gesture === 'OPEN_PALM' ? 1.38 : (gesture === 'FIST_DRAG' || pressed) ? 0.84 : 1.0;
  const r = Math.max(22, radius * scaleMod);

  ctx.save();
  ctx.translate(cx, cy);

  // 1. Warm Eldritch Radial Ambient Aura
  const aura = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.45);
  aura.addColorStop(0, 'rgba(255, 247, 214, 0.28)');
  aura.addColorStop(0.45, 'rgba(255, 183, 3, 0.18)');
  aura.addColorStop(0.78, 'rgba(251, 86, 7, 0.10)');
  aura.addColorStop(1, 'rgba(208, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = '#FB5607';
  ctx.shadowBlur = 14;

  // 2. Outer Eldritch Double Ring + 36 Rotating Arcane Notches (CW)
  const rotCw = animT * 1.15;
  ctx.strokeStyle = '#FB5607';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#FFF7D6';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, 0, r - 6, 0, Math.PI * 2);
  ctx.stroke();

  // Dashed outer energy corona
  ctx.save();
  ctx.rotate(-rotCw * 0.7);
  ctx.strokeStyle = 'rgba(255, 183, 3, 0.72)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 6, 3, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, r + 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 36 Runestone ticks
  ctx.save();
  ctx.rotate(rotCw);
  const ticks = 36;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const isMajor = i % 3 === 0;
    const inner = r - (isMajor ? 11 : 6);
    ctx.strokeStyle = isMajor ? '#FFF7D6' : '#FFB703';
    ctx.lineWidth = isMajor ? 1.8 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * (r - 1), Math.sin(a) * (r - 1));
    ctx.stroke();
  }

  // Orbiting Mystic Runes inside the outer band
  ctx.font = `bold ${Math.max(9, Math.round(r * 0.14))}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFF7D6';
  const runeR = r * 0.85;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(Math.cos(a) * runeR, Math.sin(a) * runeR);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ARCANE_GLYPHS[i % ARCANE_GLYPHS.length], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // 3. Interlocking Sacred Octagram + Mirror Dimension Triangle Web (CCW)
  const rotCcw = -animT * 1.45;
  ctx.save();
  ctx.rotate(rotCcw);
  const polyR = r * 0.73;
  for (let s = 0; s < 2; s++) {
    ctx.save();
    ctx.rotate((s * Math.PI) / 4);
    ctx.strokeStyle = '#FB5607';
    ctx.lineWidth = 3;
    ctx.strokeRect(-polyR * 0.707, -polyR * 0.707, polyR * 1.414, polyR * 1.414);
    ctx.strokeStyle = '#FFF7D6';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-polyR * 0.707, -polyR * 0.707, polyR * 1.414, polyR * 1.414);
    ctx.restore();
  }

  // 12-point Celestial Star
  const starOuter = r * 0.52;
  const starInner = r * 0.34;
  ctx.beginPath();
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    const rad = k % 2 === 0 ? starOuter : starInner;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (k === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = '#FFB703';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // 4. Breathing Inner Sanctum Ring & White-Hot Core
  const pulse = reducedMotion ? 0 : Math.sin(animT * 8) * 3.5;
  const coreR = Math.max(6, r * 0.2 + pulse);
  ctx.strokeStyle = '#FFB703';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#FFF7D6';
  ctx.beginPath();
  ctx.arc(0, 0, coreR * 0.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FB5607';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, coreR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawSpiderManHud(ctx, cx, cy, radius, t, width, height, { gesture = 'IDLE', pressed = false, speed = 0, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.3 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();

  // 1. Dynamic Elastic Silk Web Anchor Strands from Stage Perimeter to Cursor
  const strands = computeSpiderWebStrands(cx, cy, width, height, 8);
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.24)';
  ctx.lineWidth = 1.25;
  for (const s of strands) {
    ctx.beginPath();
    ctx.moveTo(s.x1, s.y1);
    ctx.quadraticCurveTo(s.ctrlX, s.ctrlY, s.x2, s.y2);
    ctx.stroke();
  }

  ctx.translate(cx, cy);

  // 2. Woven Concentric Spider-Web Rings around Tracking Point
  const spokeCount = 10;
  const ringCount = 3;
  const webRot = animT * 0.22;
  ctx.save();
  ctx.rotate(webRot);

  // Radial web spokes
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.55)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
    ctx.stroke();
  }

  // Scalloped catenary web rings
  for (let ring = 1; ring <= ringCount; ring++) {
    const rr = (r * 1.05 * ring) / ringCount;
    ctx.beginPath();
    ctx.strokeStyle = ring === ringCount ? 'rgba(255, 42, 66, 0.85)' : 'rgba(248, 250, 252, 0.62)';
    ctx.lineWidth = ring === ringCount ? 2.0 : 1.2;
    for (let i = 0; i < spokeCount; i++) {
      const a1 = (i / spokeCount) * Math.PI * 2;
      const a2 = ((i + 1) / spokeCount) * Math.PI * 2;
      const midA = (a1 + a2) * 0.5;
      const x1 = Math.cos(a1) * rr;
      const y1 = Math.sin(a1) * rr;
      const x2 = Math.cos(a2) * rr;
      const y2 = Math.sin(a2) * rr;
      const sagR = rr * 0.84;
      if (i === 0) ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(Math.cos(midA) * sagR, Math.sin(midA) * sagR, x2, y2);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // 3. Expressive Mechanical Spidey-Lens Aperture Brackets (squint on click or fast motion)
  const squint = pressed ? 0.68 : Math.max(0.75, 1.0 - Math.min(0.22, speed / 1800));
  ctx.save();
  ctx.shadowColor = '#FF2A42';
  ctx.shadowBlur = 12;

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.beginPath();
    ctx.moveTo(6, -2);
    ctx.quadraticCurveTo(r * 0.45, -r * 0.58 * squint, r * 0.72, -r * 0.22 * squint);
    ctx.quadraticCurveTo(r * 0.55, r * 0.34 * squint, 8, r * 0.14 * squint);
    ctx.closePath();
    ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#111827';
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#FF2A42';
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 4. Comic Spider-Sense Zig-Zag Tingle Waves (pulsing around top arcs)
  const tingleIntensity = pressed || gesture === 'PINCH_INDEX' || speed > 220 ? 1.0 : 0.55;
  const waveCount = 3;
  for (let w = 0; w < waveCount; w++) {
    const phase = (animT * 2.4 + w * 0.33) % 1;
    const baseR = r * (1.2 + phase * 0.45);
    const alpha = (1 - phase) * 0.85 * tingleIntensity;
    if (alpha <= 0.05) continue;

    ctx.strokeStyle = w % 2 === 0 ? `rgba(255, 42, 66, ${alpha.toFixed(2)})` : `rgba(250, 204, 21, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 2.0;

    for (const arcCenter of [-Math.PI * 0.75, -Math.PI * 0.25]) {
      ctx.beginPath();
      const segs = 6;
      for (let s = 0; s <= segs; s++) {
        const a = arcCenter - 0.34 + (s / segs) * 0.68;
        const zig = (s % 2 === 0 ? -5 : 5);
        const px = Math.cos(a) * (baseR + zig);
        const py = Math.sin(a) * (baseR + zig);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }

  // Central Spider Emblem Core
  ctx.fillStyle = '#FF2A42';
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2563EB';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

function drawIronManHud(ctx, cx, cy, radius, t, { gesture = 'IDLE', pressed = false, cursorCoords = [0, 0], speed = 0, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.5 : t;
  const r = Math.max(28, radius * (pressed ? 0.86 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // 1. Arc Reactor Plasma Halo
  const halo = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 1.45);
  halo.addColorStop(0, 'rgba(224, 247, 255, 0.35)');
  halo.addColorStop(0.35, 'rgba(0, 240, 255, 0.18)');
  halo.addColorStop(0.75, 'rgba(56, 189, 248, 0.06)');
  halo.addColorStop(1, 'rgba(0, 240, 255, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 12;

  // 2. Outer Segmented J.A.R.V.I.S. Telemetry Ring (CW)
  ctx.save();
  ctx.rotate(animT * 0.85);
  const segAngles = [
    [0.15, 1.35],
    [1.75, 2.95],
    [3.35, 4.55],
    [4.95, 6.05],
  ];
  for (let i = 0; i < segAngles.length; i++) {
    const [a0, a1] = segAngles[i];
    ctx.strokeStyle = i % 2 === 0 ? '#00F0FF' : '#F59E0B';
    ctx.lineWidth = i % 2 === 0 ? 3 : 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, a0, a1);
    ctx.stroke();
  }

  // Compass azimuth degree ticks
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 6 === 0;
    const inner = r - (major ? 10 : 5);
    ctx.strokeStyle = major ? '#E0F7FF' : 'rgba(0, 240, 255, 0.5)';
    ctx.lineWidth = major ? 1.6 : 0.9;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * (r - 1), Math.sin(a) * (r - 1));
    ctx.stroke();
  }
  ctx.restore();

  // 3. Counter-Rotating Radar Sweep Arc + Inner Stark Armor Crimson Ring
  ctx.save();
  ctx.rotate(-animT * 1.6);
  ctx.strokeStyle = 'rgba(220, 38, 38, 0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, 0.2, 1.8);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, Math.PI + 0.2, Math.PI + 1.8);
  ctx.stroke();

  // Sweep wedge
  ctx.fillStyle = 'rgba(0, 240, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r * 0.92, 0, 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 4. Iconic Mark-85 Inverted Triangular Arc Reactor Core
  const triR = r * 0.38;
  ctx.save();
  const pulse = reducedMotion ? 1 : 1 + Math.sin(animT * 10) * 0.06;
  ctx.scale(pulse, pulse);
  ctx.beginPath();
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + (k * Math.PI * 2) / 3;
    const px = Math.cos(a) * triR;
    const py = Math.sin(a) * triR;
    if (k === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(224, 247, 255, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#E0F7FF';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Inner reactor dot
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 5. Converging Target-Lock Aerospace Brackets
  const lockOffset = r * (pressed ? 1.02 : 1.18);
  const bLen = 12;
  ctx.strokeStyle = pressed ? '#DC2626' : '#F59E0B';
  ctx.lineWidth = 2.2;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const bx = sx * lockOffset;
    const by = sy * lockOffset;
    ctx.beginPath();
    ctx.moveTo(bx, by - sy * bLen);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx - sx * bLen, by);
    ctx.stroke();
  }

  // 6. Live J.A.R.V.I.S. Micro-Telemetry Callout Line
  const callX = r * 1.25;
  const callY = -r * 0.72;
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(r * 0.85, -r * 0.45);
  ctx.lineTo(callX, callY);
  ctx.lineTo(callX + 76, callY);
  ctx.stroke();

  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#E0F7FF';
  ctx.textAlign = 'left';
  ctx.fillText(`MK-85 · ${pressed ? 'REPULSOR' : gesture}`, callX + 4, callY - 5);
  ctx.fillStyle = '#F59E0B';
  ctx.fillText(`X:${cursorCoords[0]} Y:${cursorCoords[1]} · V:${Math.round(speed)}`, callX + 4, callY + 12);

  ctx.restore();
}

function drawCyberpunkReticle(ctx, cx, cy, radius, t, { pressed = false } = {}) {
  const r = Math.max(18, radius * 0.65);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = pressed ? '#F72585' : '#00FFC8';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.rotate(t * 0.8);
  ctx.strokeStyle = '#C8FF00';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 4), Math.sin(a) * (r + 4));
    ctx.lineTo(Math.cos(a) * (r + 12), Math.sin(a) * (r + 12));
    ctx.stroke();
  }
  ctx.fillStyle = '#C8FF00';
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Pure geometry helper for Black Panther triple vibranium claw slash marks.
 */
export function computePantherClawSlashes(cx, cy, length = 76, angleRad = -Math.PI * 0.24) {
  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);
  const perpX = -sinA;
  const perpY = cosA;
  const offsets = [-14, 0, 14];
  const scales = [0.84, 1.0, 0.86];
  return offsets.map((off, idx) => {
    const half = length * 0.5 * scales[idx];
    const ox = cx + perpX * off;
    const oy = cy + perpY * off;
    return {
      x1: ox - cosA * half,
      y1: oy - sinA * half,
      ctrlX: ox + perpX * 6,
      ctrlY: oy + perpY * 6,
      x2: ox + cosA * half,
      y2: oy + sinA * half,
    };
  });
}

/**
 * Pure helper determining Black Panther cowl eye appearance based on hand/gesture detection.
 * Shows blazing golden-yellow predator eyes whenever a hand is detected or active.
 */
export function getBlackPantherEyeStyle({ handDetected = false, gesture = 'IDLE', pressed = false } = {}) {
  const normGesture = String(gesture || 'IDLE').toUpperCase().trim();
  const hasActiveGesture = normGesture !== '' && normGesture !== 'IDLE' && normGesture !== 'STOPPED';
  const detected = Boolean(handDetected || pressed || hasActiveGesture);

  if (detected) {
    return {
      detected: true,
      fillColor: '#FFD60A',
      coreColor: '#FFFBEB',
      shadowColor: '#FACC15',
      shadowBlur: pressed ? 24 : 18,
      auraColor: pressed ? 'rgba(255, 214, 10, 0.52)' : 'rgba(250, 204, 21, 0.38)',
    };
  }

  return {
    detected: false,
    fillColor: '#D8B4FE',
    coreColor: null,
    shadowColor: '#A855F7',
    shadowBlur: 10,
    auraColor: null,
  };
}

function drawBlackPantherHud(ctx, cx, cy, radius, t, { gesture = 'IDLE', pressed = false, speed = 0, handDetected = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const eyeStyle = getBlackPantherEyeStyle({ handDetected, gesture, pressed });
  const kineticCharge = Math.min(1, (pressed ? 0.95 : eyeStyle.detected ? 0.55 : 0.25) + speed * 0.0018);
  const r = Math.max(26, radius * (pressed ? 0.93 : 1.05));

  ctx.save();
  ctx.translate(cx, cy);

  // 1. Vibranium Kinetic Absorption Aura (violet -> electric cobalt)
  const pulse = 1 + Math.sin(animT * 5.2) * 0.08 * (0.6 + kineticCharge);
  const aura = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, r * 1.55 * pulse);
  aura.addColorStop(0, `rgba(243, 232, 255, ${(0.22 + kineticCharge * 0.24).toFixed(2)})`);
  aura.addColorStop(0.42, `rgba(168, 85, 247, ${(0.28 + kineticCharge * 0.22).toFixed(2)})`);
  aura.addColorStop(0.75, 'rgba(59, 130, 246, 0.14)');
  aura.addColorStop(1, 'rgba(5, 4, 10, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.55 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // 2. Outer Obsidian Vibranium Suit Ring + Wakandan Chevron Seam Ticks
  ctx.shadowColor = '#A855F7';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.92)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Rotating electric cobalt suit-seam arcs
  ctx.save();
  ctx.rotate(animT * 0.95);
  ctx.shadowColor = '#3B82F6';
  ctx.strokeStyle = '#3B82F6';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    const a0 = i * ((Math.PI * 2) / 3) + 0.18;
    ctx.beginPath();
    ctx.arc(0, 0, r + 7, a0, a0 + 1.15);
    ctx.stroke();
  }
  ctx.restore();

  // Counter-rotating kinetic triangular Wakandan runes around inner track
  ctx.save();
  ctx.rotate(-animT * 0.72);
  const notches = 18;
  for (let i = 0; i < notches; i++) {
    const a = (i / notches) * Math.PI * 2;
    const isRoyal = i % 3 === 0;
    ctx.strokeStyle = isRoyal ? '#FACC15' : 'rgba(192, 132, 252, 0.8)';
    ctx.lineWidth = isRoyal ? 2.0 : 1.1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r - 9), Math.sin(a) * (r - 9));
    ctx.lineTo(Math.cos(a) * (r - 2), Math.sin(a) * (r - 2));
    ctx.stroke();
  }
  ctx.restore();

  // 3. Signature Wakandan Panther-Tooth / Vibranium Claw Necklace Arc (bottom hemisphere)
  const clawCount = 7;
  for (let i = 0; i < clawCount; i++) {
    const frac = i / (clawCount - 1); // 0..1
    const a = Math.PI * 0.22 + frac * Math.PI * 0.56;
    const distFromCenter = Math.abs(frac - 0.5) * 2; // 0 at center, 1 at ends
    const toothLen = r * (0.28 - distFromCenter * 0.08);
    const toothHalfW = 4.2 - distFromCenter * 1.1;
    const baseR = r - 1;
    const tipR = baseR + toothLen;

    const bx = Math.cos(a) * baseR;
    const by = Math.sin(a) * baseR;
    const tx = Math.cos(a) * tipR;
    const ty = Math.sin(a) * tipR;
    const px = -Math.sin(a) * toothHalfW;
    const py = Math.cos(a) * toothHalfW;

    ctx.fillStyle = i === 3 ? '#FACC15' : (i % 2 === 0 ? '#E9D5FF' : '#93C5FD');
    ctx.strokeStyle = '#1E1B4B';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(bx - px, by - py);
    ctx.lineTo(tx, ty);
    ctx.lineTo(bx + px, by + py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // 4. Stylized Geometric Black Panther Cowl Crest + Glowing Kinetic Slit Eyes
  const cowlR = r * 0.62;
  ctx.shadowColor = '#3B82F6';
  ctx.shadowBlur = 10;
  ctx.fillStyle = 'rgba(9, 7, 20, 0.92)';
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  // Left pointed ear -> crown -> right pointed ear -> cheekbones -> chin
  ctx.moveTo(-cowlR * 0.72, -cowlR * 0.88);
  ctx.lineTo(-cowlR * 0.28, -cowlR * 0.44);
  ctx.lineTo(0, -cowlR * 0.52);
  ctx.lineTo(cowlR * 0.28, -cowlR * 0.44);
  ctx.lineTo(cowlR * 0.72, -cowlR * 0.88);
  ctx.lineTo(cowlR * 0.82, -cowlR * 0.06);
  ctx.lineTo(cowlR * 0.46, cowlR * 0.56);
  ctx.lineTo(0, cowlR * 0.78);
  ctx.lineTo(-cowlR * 0.46, cowlR * 0.56);
  ctx.lineTo(-cowlR * 0.82, -cowlR * 0.06);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center bridge seam + vibranium cheek accent lines
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.75)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, -cowlR * 0.52);
  ctx.lineTo(0, cowlR * 0.74);
  ctx.moveTo(-cowlR * 0.66, 0);
  ctx.lineTo(-cowlR * 0.18, cowlR * 0.24);
  ctx.moveTo(cowlR * 0.66, 0);
  ctx.lineTo(cowlR * 0.18, cowlR * 0.24);
  ctx.stroke();

  // Glowing Predator Eyes (Blazing Golden-Yellow when hand detected; cool vibranium stealth violet when idle)
  for (const side of [-1, 1]) {
    if (eyeStyle.detected && eyeStyle.auraColor) {
      const eyeCx = side * cowlR * 0.38;
      const eyeCy = -cowlR * 0.08;
      const eyeAura = ctx.createRadialGradient(eyeCx, eyeCy, 1, eyeCx, eyeCy, cowlR * 0.42);
      eyeAura.addColorStop(0, eyeStyle.auraColor);
      eyeAura.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.fillStyle = eyeAura;
      ctx.beginPath();
      ctx.arc(eyeCx, eyeCy, cowlR * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.shadowColor = eyeStyle.shadowColor;
    ctx.shadowBlur = eyeStyle.shadowBlur;
    ctx.fillStyle = eyeStyle.fillColor;
    ctx.beginPath();
    ctx.moveTo(side * cowlR * 0.14, 0);
    ctx.lineTo(side * cowlR * 0.58, -cowlR * 0.24);
    ctx.lineTo(side * cowlR * 0.47, cowlR * 0.06);
    ctx.closePath();
    ctx.fill();

    if (eyeStyle.coreColor) {
      ctx.shadowBlur = 6;
      ctx.fillStyle = eyeStyle.coreColor;
      ctx.beginPath();
      ctx.moveTo(side * cowlR * 0.22, -cowlR * 0.02);
      ctx.lineTo(side * cowlR * 0.50, -cowlR * 0.16);
      ctx.lineTo(side * cowlR * 0.43, cowlR * 0.01);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // 5. Kinetic Charge Pulse Rings when pressing or moving fast
  if (kineticCharge > 0.45) {
    const waveProg = (animT * 2.2) % 1;
    ctx.strokeStyle = `rgba(168, 85, 247, ${((1 - waveProg) * 0.7).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r * (1.05 + waveProg * 0.48), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws the theme-specific stage backdrop (for preview mode) + 1:1 Active Ergonomic Zone frame.
 */
export function renderStageBackdrop(ctx, width, height, themeId, t, { drawBackground = true, zone = null, reducedMotion = false } = {}) {
  const cfg = getThemeConfig(themeId);
  const animT = reducedMotion ? 0 : t;

  if (drawBackground) {
    const grad = ctx.createRadialGradient(width * 0.5, height * 0.45, 20, width * 0.5, height * 0.45, width * 0.72);
    grad.addColorStop(0, cfg.bgInner);
    grad.addColorStop(1, cfg.bgOuter);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle theme-specific architectural backdrop motifs
    if (cfg.id === 'DOCTOR_STRANGE') {
      ctx.save();
      ctx.globalAlpha = 0.14;
      drawDoctorStrangeMandala(ctx, width * 0.5, height * 0.5, Math.min(width, height) * 0.34, animT * 0.35, { reducedMotion });
      ctx.restore();
    } else if (cfg.id === 'SPIDER_MAN') {
      // Corner silk webs anchored cleanly in all 4 corners
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.12)';
      ctx.lineWidth = 1;
      for (const [ox, oy, sx, sy] of [[0, 0, 1, 1], [width, 0, -1, 1], [0, height, 1, -1], [width, height, -1, -1]]) {
        for (let r = 36; r <= 144; r += 36) {
          ctx.beginPath();
          ctx.arc(ox, oy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let k = 0; k <= 4; k++) {
          const a = (k / 4) * (Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox + sx * Math.cos(a) * 155, oy + sy * Math.sin(a) * 155);
          ctx.stroke();
        }
      }
      ctx.restore();
    } else if (cfg.id === 'IRON_MAN') {
      // Subtle J.A.R.V.I.S. hex/grid + holographic sweep line
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
      ctx.lineWidth = 1;
      const step = 44;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      // Horizontal scan bar
      const scanY = ((animT * 65) % (height + 80)) - 40;
      const scanGrad = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 22);
      scanGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
      scanGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.14)');
      scanGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 22, width, 44);
      ctx.restore();
    } else if (cfg.id === 'BLACK_PANTHER') {
      // Wakandan Vibranium hexagonal weave + diagonal violet energy band + glowing cobalt claw scars
      ctx.save();
      // Diagonal royal purple slash band (inspired by reference image 1)
      const bandGrad = ctx.createLinearGradient(0, height * 0.72, width, height * 0.25);
      bandGrad.addColorStop(0, 'rgba(168, 85, 247, 0.02)');
      bandGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.14)');
      bandGrad.addColorStop(1, 'rgba(59, 130, 246, 0.04)');
      ctx.fillStyle = bandGrad;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.80);
      ctx.lineTo(width, height * 0.34);
      ctx.lineTo(width, height * 0.56);
      ctx.lineTo(0, height * 0.98);
      ctx.closePath();
      ctx.fill();

      // Subtle Vibranium diamond/hex weave grid
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.07)';
      ctx.lineWidth = 1;
      const spacing = 42;
      for (let x = -height; x < width + height; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.55, height);
        ctx.stroke();
      }

      // Signature glowing diagonal triple claw scars across background (inspired by reference image 2)
      const glowPulse = 0.22 + 0.10 * Math.sin(animT * 2.8);
      ctx.shadowColor = '#3B82F6';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = `rgba(96, 165, 250, ${glowPulse.toFixed(2)})`;
      ctx.lineWidth = 2.4;
      const bgClaws = computePantherClawSlashes(width * 0.52, height * 0.48, Math.min(width, height) * 0.95, Math.PI * 0.24);
      for (const s of bgClaws) {
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.quadraticCurveTo(s.ctrlX, s.ctrlY, s.x2, s.y2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 1:1 Active Ergonomic Zone Frame
  const zx1 = zone ? zone.x1 : Math.round(width * 0.14);
  const zy1 = zone ? zone.y1 : Math.round(height * 0.16);
  const zx2 = zone ? zone.x2 : Math.round(width * 0.86);
  const zy2 = zone ? zone.y2 : Math.round(height * 0.84);
  const bLen = 28;

  ctx.save();
  ctx.strokeStyle = cfg.accent;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(zx1, zy1, zx2 - zx1, zy2 - zy1);
  ctx.setLineDash([]);
  ctx.globalAlpha = 0.95;

  // Crisp corner brackets
  ctx.lineWidth = 3;
  for (const [bx, by, dx, dy] of [
    [zx1, zy1, 1, 1],
    [zx2, zy1, -1, 1],
    [zx1, zy2, 1, -1],
    [zx2, zy2, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(bx, by + dy * bLen);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + dx * bLen, by);
    ctx.stroke();
  }

  ctx.fillStyle = cfg.accent;
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.zoneLabel, (zx1 + zx2) * 0.5, zy1 + 20);
  ctx.restore();
}

/**
 * Renders the active theme's primary cursor/hand VFX centerpiece + particles + click bursts.
 */
export function renderThemeFocalVfx(
  ctx,
  {
    themeId,
    cx,
    cy,
    radius = 52,
    t = 0,
    width = 960,
    height = 540,
    gesture = 'IDLE',
    pressed = false,
    cursorCoords = [0, 0],
    speed = 0,
    handDetected = false,
    particleSystem = null,
    reducedMotion = false,
  }
) {
  const id = normalizeVisualTheme(themeId);

  if (id === 'DOCTOR_STRANGE') {
    drawDoctorStrangeMandala(ctx, cx, cy, radius, t, { gesture, pressed, reducedMotion });
  } else if (id === 'SPIDER_MAN') {
    drawSpiderManHud(ctx, cx, cy, radius, t, width, height, { gesture, pressed, speed, reducedMotion });
  } else if (id === 'IRON_MAN') {
    drawIronManHud(ctx, cx, cy, radius, t, { gesture, pressed, cursorCoords, speed, reducedMotion });
  } else if (id === 'BLACK_PANTHER') {
    drawBlackPantherHud(ctx, cx, cy, radius, t, { gesture, pressed, speed, handDetected, reducedMotion });
  } else {
    drawCyberpunkReticle(ctx, cx, cy, radius, t, { pressed });
  }

  if (particleSystem) {
    renderParticlesAndBursts(ctx, particleSystem, t);
  }
}

export function renderParticlesAndBursts(ctx, particleSystem, nowSec) {
  // Particles
  ctx.save();
  for (const p of particleSystem.particles) {
    const ratio = Math.max(0, Math.min(1, p.life / p.maxLife));
    if (p.theme === 'DOCTOR_STRANGE') {
      ctx.strokeStyle = ratio > 0.6 ? `rgba(255, 247, 214, ${ratio})` : ratio > 0.28 ? `rgba(255, 183, 3, ${ratio})` : `rgba(251, 86, 7, ${ratio})`;
      ctx.lineWidth = Math.max(1, p.size * ratio);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.theme === 'SPIDER_MAN') {
      ctx.fillStyle = ratio > 0.5 ? `rgba(248, 250, 252, ${ratio})` : `rgba(255, 42, 66, ${ratio})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size * ratio), 0, Math.PI * 2);
      ctx.fill();
    } else if (p.theme === 'IRON_MAN') {
      ctx.strokeStyle = ratio > 0.45 ? `rgba(224, 247, 255, ${ratio})` : `rgba(0, 240, 255, ${ratio})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.theme === 'BLACK_PANTHER') {
      // Alternating Wakandan kinetic gold & vibranium violet streaks
      ctx.strokeStyle = ratio > 0.62 ? `rgba(250, 204, 21, ${ratio})` : ratio > 0.30 ? `rgba(168, 85, 247, ${ratio})` : `rgba(59, 130, 246, ${ratio})`;
      ctx.lineWidth = Math.max(1.2, p.size * ratio);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(200, 255, 0, ${ratio})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size * ratio), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Click / Pinch Shockwave Bursts
  for (const b of particleSystem.bursts) {
    const prog = Math.max(0, Math.min(1, (nowSec - b.bornSec) / b.durationSec));
    const inv = 1 - prog;
    ctx.save();
    ctx.translate(b.x, b.y);
    if (b.theme === 'DOCTOR_STRANGE') {
      ctx.strokeStyle = `rgba(255, 183, 3, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3.5 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, 14 + prog * 78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 247, 214, ${(inv * 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 8 + prog * 54, 0, Math.PI * 2);
      ctx.stroke();
    } else if (b.theme === 'SPIDER_MAN') {
      // Web-shot splat burst
      const r = 16 + prog * 64;
      ctx.strokeStyle = `rgba(248, 250, 252, ${inv.toFixed(2)})`;
      ctx.lineWidth = 2.0;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(255, 42, 66, ${inv.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
    } else if (b.theme === 'IRON_MAN') {
      // Repulsor plasma shockwave
      const r = 12 + prog * 82;
      ctx.strokeStyle = `rgba(0, 240, 255, ${inv.toFixed(2)})`;
      ctx.lineWidth = 4 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(224, 247, 255, ${(inv * 0.35).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.theme === 'BLACK_PANTHER') {
      // Vibranium Kinetic Pulse Discharge + Triple Claw Slash
      const r = 16 + prog * 88;
      ctx.strokeStyle = `rgba(168, 85, 247, ${inv.toFixed(2)})`;
      ctx.lineWidth = 4.2 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(59, 130, 246, ${(inv * 0.8).toFixed(2)})`;
      ctx.lineWidth = 2 * inv + 0.6;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2);
      ctx.stroke();

      const slashes = computePantherClawSlashes(0, 0, 56 + prog * 74, -Math.PI * 0.24);
      ctx.shadowColor = '#A855F7';
      ctx.shadowBlur = 10;
      for (const s of slashes) {
        ctx.strokeStyle = `rgba(243, 232, 255, ${inv.toFixed(2)})`;
        ctx.lineWidth = 3.2 * inv + 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.quadraticCurveTo(s.ctrlX, s.ctrlY, s.x2, s.y2);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = `rgba(200, 255, 0, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 10 + prog * 52, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
