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
  'HARRY_POTTER',
  'FLASH',
  'BATMAN',
  'THOR',
  'SUPERMAN',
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
  HARRY_POTTER: {
    id: 'HARRY_POTTER',
    name: 'Harry Potter',
    shortName: 'Harry Potter',
    subtitle: 'Hogwarts Lumos · Patronus Charm',
    zoneLabel: 'WIZARDING SPELL ZONE · 1:1 ACTIVE ZONE',
    accent: '#FCD34D',
    secondary: '#BAE6FD',
    core: '#F0F9FF',
    glow: 'rgba(186, 230, 253, 0.45)',
    bgInner: '#1E1B3A',
    bgOuter: '#090714',
    buttonBg: 'bg-amber-300 hover:bg-amber-200 text-ink',
  },
  FLASH: {
    id: 'FLASH',
    name: 'The Flash',
    shortName: 'Flash',
    subtitle: 'Speed Force · Kinetic Lightning',
    zoneLabel: 'SPEED FORCE ZONE · 1:1 ACTIVE ZONE',
    accent: '#FF3B30',
    secondary: '#FACC15',
    core: '#FEF9C3',
    glow: 'rgba(250, 204, 21, 0.48)',
    bgInner: '#2B090C',
    bgOuter: '#0E0407',
    buttonBg: 'bg-red-600 hover:bg-red-500 text-white',
  },
  BATMAN: {
    id: 'BATMAN',
    name: 'Batman',
    shortName: 'Batman',
    subtitle: 'Batcomputer · Gotham Tactical Sonar',
    zoneLabel: 'GOTHAM SONAR ZONE · 1:1 ACTIVE ZONE',
    accent: '#38BDF8',
    secondary: '#F59E0B',
    core: '#E2E8F0',
    glow: 'rgba(56, 189, 248, 0.40)',
    bgInner: '#0F172A',
    bgOuter: '#020617',
    buttonBg: 'bg-slate-700 hover:bg-slate-600 text-white',
  },
  THOR: {
    id: 'THOR',
    name: 'Thor',
    shortName: 'Thor',
    subtitle: 'Stormbreaker · Asgard Bifrost Arc',
    zoneLabel: 'ASGARD STORM ZONE · 1:1 ACTIVE ZONE',
    accent: '#67E8F9',
    secondary: '#E0F2FE',
    core: '#FFFFFF',
    glow: 'rgba(103, 232, 249, 0.50)',
    bgInner: '#0B253A',
    bgOuter: '#030C18',
    buttonBg: 'bg-cyan-500 hover:bg-cyan-400 text-ink',
  },
  SUPERMAN: {
    id: 'SUPERMAN',
    name: 'Superman',
    shortName: 'Superman',
    subtitle: 'Fortress Solar HUD · House of El',
    zoneLabel: 'KRYPTONIAN ZONE · 1:1 ACTIVE ZONE',
    accent: '#2563EB',
    secondary: '#EF4444',
    core: '#FEF08A',
    glow: 'rgba(37, 99, 235, 0.48)',
    bgInner: '#0A1D4D',
    bgOuter: '#04091B',
    buttonBg: 'bg-blue-600 hover:bg-blue-500 text-white',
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
      const isPotter = theme === 'HARRY_POTTER';
      const isFlash = theme === 'FLASH';
      const isThor = theme === 'THOR';
      const isSuperman = theme === 'SUPERMAN';

      const life = isStrange || isPotter
        ? 0.38 + Math.random() * 0.48
        : isPanther || isThor || isSuperman
          ? 0.32 + Math.random() * 0.38
          : isIron || isFlash
            ? 0.24 + Math.random() * 0.28
            : 0.3 + Math.random() * 0.35;

      const gravity = isStrange
        ? -75
        : isPotter
          ? -42
          : isSuperman
            ? -30
            : isPanther || isThor
              ? -22
              : isSpider
                ? 90
                : 0;

      this.particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(ang) * spd * (isFlash ? 1.45 : 1),
        vy: Math.sin(ang) * spd * (isFlash ? 1.45 : 1) - (isStrange ? 35 + Math.random() * 40 : isPotter ? 28 + Math.random() * 32 : isPanther ? 15 : 0),
        gravity,
        drag: isIron || isFlash ? 0.91 : isPanther || isThor ? 0.94 : 0.96,
        life,
        maxLife: life,
        size: isStrange || isPotter ? 2.0 + Math.random() * 2.4 : isPanther || isThor ? 1.8 + Math.random() * 2.2 : isSpider ? 1.5 + Math.random() * 2.0 : 1.6 + Math.random() * 1.8,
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
      durationSec: theme === 'HARRY_POTTER'
        ? 0.58
        : theme === 'DOCTOR_STRANGE'
          ? 0.55
          : theme === 'THOR'
            ? 0.54
            : theme === 'BLACK_PANTHER' || theme === 'SUPERMAN'
              ? 0.52
              : theme === 'IRON_MAN' || theme === 'BATMAN'
                ? 0.48
                : 0.45,
    });
    this.emit(x, y, theme, {
      count: theme === 'DOCTOR_STRANGE' || theme === 'BLACK_PANTHER' || theme === 'HARRY_POTTER' || theme === 'THOR' ? 18 : 14,
      speed: theme === 'FLASH' ? 225 : theme === 'IRON_MAN' || theme === 'BLACK_PANTHER' || theme === 'THOR' ? 190 : 150,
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
    } else if (cfg.id === 'HARRY_POTTER') {
      // Enchanted Great Hall starry ceiling + floating candles + Patronus mist
      ctx.save();
      for (let i = 0; i < 34; i++) {
        const sx = ((Math.sin(i * 19.31) * 43758.54) % 1 + 1) % 1;
        const sy = ((Math.sin(i * 73.17) * 19341.21) % 1 + 1) % 1;
        const tw = 0.25 + 0.75 * Math.abs(Math.sin(animT * (1.8 + (i % 4) * 0.6) + i));
        ctx.fillStyle = i % 3 === 0 ? `rgba(125, 211, 252, ${tw * 0.55})` : `rgba(254, 243, 199, ${tw * 0.62})`;
        ctx.beginPath();
        ctx.arc(sx * width, sy * height * 0.85, 1 + (i % 2) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      // Drifting floating candles near upper corners
      for (let i = 0; i < 8; i++) {
        const cx = ((i + 0.5) / 8) * width + Math.sin(animT * 0.8 + i) * 10;
        const cy = height * (0.14 + (i % 3) * 0.08) + Math.sin(animT * 1.5 + i * 1.4) * 8;
        const glow = ctx.createRadialGradient(cx, cy - 8, 1, cx, cy - 8, 20);
        glow.addColorStop(0, 'rgba(254, 243, 199, 0.55)');
        glow.addColorStop(0.5, 'rgba(251, 191, 36, 0.22)');
        glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy - 8, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(254, 249, 231, 0.45)';
        ctx.fillRect(cx - 2, cy - 2, 4, 14);
        ctx.fillStyle = '#FEF3C7';
        ctx.beginPath();
        ctx.arc(cx, cy - 6, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (cfg.id === 'FLASH') {
      // Speed Force diagonal kinetic light streaks
      ctx.save();
      for (let i = 0; i < 14; i++) {
        const phase = ((i * 0.17 + animT * (1.2 + (i % 3) * 0.35)) % 1.35) - 0.15;
        const sx = phase * width;
        const sy = ((i * 47.3) % height);
        const len = 75 + (i % 4) * 32;
        const sg = ctx.createLinearGradient(sx - len, sy + len * 0.16, sx, sy);
        sg.addColorStop(0, 'rgba(239, 68, 68, 0)');
        sg.addColorStop(0.7, i % 2 === 0 ? 'rgba(250, 204, 21, 0.28)' : 'rgba(239, 68, 68, 0.24)');
        sg.addColorStop(1, 'rgba(255, 255, 255, 0.42)');
        ctx.strokeStyle = sg;
        ctx.lineWidth = i % 3 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(sx - len, sy + len * 0.16);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
      ctx.restore();
    } else if (cfg.id === 'BATMAN') {
      // Gotham Bat-Signal diagonal spotlight cone + subtle tactical radar rings
      ctx.save();
      const sway = Math.sin(animT * 1.4) * width * 0.03;
      const beam = ctx.createLinearGradient(width * 0.15, height, width * 0.55 + sway, height * 0.15);
      beam.addColorStop(0, 'rgba(234, 179, 8, 0.18)');
      beam.addColorStop(0.6, 'rgba(250, 204, 21, 0.07)');
      beam.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, height);
      ctx.lineTo(width * 0.22, height);
      ctx.lineTo(width * 0.68 + sway, 0);
      ctx.lineTo(width * 0.36 + sway, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      for (let r = 80; r <= 240; r += 80) {
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (cfg.id === 'THOR') {
      // 9-Realm Bifrost spectrum horizon arc + subtle storm shimmer
      ctx.save();
      const colors = ['#38BDF8', '#818CF8', '#C084FC', '#F472B6', '#FBBF24', '#34D399'];
      for (let i = 0; i < colors.length; i++) {
        ctx.strokeStyle = colors[i];
        ctx.globalAlpha = 0.09 + 0.04 * Math.sin(animT * 2.2 + i);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 1.05, Math.min(width, height) * (0.72 + i * 0.045), Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.restore();
    } else if (cfg.id === 'SUPERMAN') {
      // Fortress of Solitude translucent crystal facets + warm yellow-sun rays
      ctx.save();
      for (let i = -3; i <= 3; i++) {
        const bx = width * 0.5 + i * (width * 0.13);
        const h = height * (0.24 - Math.abs(i) * 0.025);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.09)';
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx, height - h);
        ctx.lineTo(bx + 24, height);
        ctx.lineTo(bx - 24, height);
        ctx.closePath();
        ctx.fill();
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

function drawHarryPotterHud(ctx, cx, cy, radius, t, { pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // Warm Lumos + Patronus dual radial aura
  const aura = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 1.55);
  aura.addColorStop(0, 'rgba(254, 243, 199, 0.45)');
  aura.addColorStop(0.45, 'rgba(251, 191, 36, 0.20)');
  aura.addColorStop(0.75, 'rgba(125, 211, 252, 0.14)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.55, 0, Math.PI * 2);
  ctx.fill();

  // Swirling silver-blue Patronus ribbon ring
  ctx.save();
  ctx.rotate(animT * 1.3);
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.68)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.08, r * 0.56, 0.4, 0, Math.PI * 1.55);
  ctx.stroke();
  ctx.restore();

  // Sacred Deathly Hallows equilateral triangle + inscribed Resurrection Stone + Elder Wand
  const side = r * 1.32;
  const h = (side * Math.sqrt(3)) / 2;
  const topY = -h * 0.6;
  const baseY = topY + h;
  const inR = h / 3;
  ctx.shadowColor = '#FBBF24';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, topY);
  ctx.lineTo(side * 0.5, baseY);
  ctx.lineTo(-side * 0.5, baseY);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.arc(0, baseY - inR, inR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, topY - 4);
  ctx.lineTo(0, baseY + 3);
  ctx.stroke();

  // Orbiting mini Golden Snitch with fluttering wings
  const sx = Math.cos(animT * 2.6) * r * 0.82;
  const sy = topY - 6 + Math.sin(animT * 5.2) * 5;
  const flap = Math.sin(animT * 26) * 0.4;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = 1.4;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s, 1);
    ctx.rotate(-0.2 + flap);
    ctx.beginPath();
    ctx.moveTo(3, 0);
    ctx.quadraticCurveTo(10, -7, 15, -2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawFlashHud(ctx, cx, cy, radius, t, { pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // Speed Force crimson-gold medallion aura
  const aura = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.45);
  aura.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
  aura.addColorStop(0.5, 'rgba(239, 68, 68, 0.28)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Outer golden crest ring + crackling lightning arcs
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 1.6;
  for (let b = 0; b < 4; b++) {
    const a0 = (b / 4) * Math.PI * 2 + animT * 5.2;
    ctx.beginPath();
    for (let s = 0; s <= 4; s++) {
      const a = a0 + s * 0.25;
      const rad = r * (0.9 + (s % 2) * 0.18) + Math.sin(animT * 36 + b * 5 + s) * 4;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Iconic Speed Force lightning bolt polygon
  ctx.fillStyle = '#FACC15';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(r * 0.22, -r * 0.92);
  ctx.lineTo(-r * 0.36, -r * 0.04);
  ctx.lineTo(r * 0.02, -r * 0.04);
  ctx.lineTo(-r * 0.28, r * 0.92);
  ctx.lineTo(r * 0.38, -r * 0.12);
  ctx.lineTo(-r * 0.02, -r * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawBatmanHud(ctx, cx, cy, radius, t, { pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // Expanding cyan ultrasonic sonar ping ring
  const p = (animT * 0.9) % 1;
  ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - p) * 0.55})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, r * (0.75 + p * 0.85), 0, Math.PI * 2);
  ctx.stroke();

  // Bat-Signal amber oval spotlight
  ctx.fillStyle = 'rgba(234, 179, 8, 0.24)';
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.98, r * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Geometric Bat-Emblem silhouette
  const rightHalf = [
    [0.0, -0.18], [0.09, -0.22], [0.13, -0.38], [0.18, -0.20],
    [0.32, -0.16], [0.56, -0.28], [0.92, -0.36], [0.82, -0.02],
    [0.66, 0.20], [0.46, 0.10], [0.30, 0.26], [0.14, 0.14], [0.0, 0.38],
  ];
  ctx.fillStyle = '#09090B';
  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  rightHalf.forEach(([nx, ny], i) => {
    if (i === 0) ctx.moveTo(nx * r, ny * r);
    else ctx.lineTo(nx * r, ny * r);
  });
  for (let i = rightHalf.length - 2; i >= 1; i--) {
    ctx.lineTo(-rightHalf[i][0] * r, rightHalf[i][1] * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawThorHud(ctx, cx, cy, radius, t, { pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // Bifrost spectrum orbital arcs
  const spectrum = ['#38BDF8', '#A78BFA', '#F472B6', '#FBBF24', '#34D399'];
  ctx.save();
  ctx.rotate(animT * 1.1);
  for (let i = 0; i < spectrum.length; i++) {
    const a = (i / spectrum.length) * Math.PI * 2;
    ctx.strokeStyle = spectrum[i];
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.96, a, a + Math.PI * 0.26);
    ctx.stroke();
  }
  ctx.restore();

  // Live branching Stormbreaker lightning arcs
  ctx.strokeStyle = '#E0F2FE';
  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 12;
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.floor(animT * 9) * 0.25;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const midX = Math.cos(a) * r * 0.48 + Math.sin(animT * 30 + i) * 7;
    const midY = Math.sin(a) * r * 0.48 + Math.cos(animT * 30 + i) * 7;
    ctx.lineTo(midX, midY);
    ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
    ctx.stroke();
  }

  // Forged Uru Metal Mjolnir with beveled facets & engraved Odinforce rune
  ctx.save();
  ctx.rotate(-0.14);
  ctx.fillStyle = '#78350F';
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 1.4;
  ctx.fillRect(-r * 0.08, r * 0.08, r * 0.16, r * 0.48);
  ctx.strokeRect(-r * 0.08, r * 0.08, r * 0.16, r * 0.48);
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(0, r * 0.60, r * 0.09, 0, Math.PI * 2);
  ctx.fill();

  const hw = r * 0.44;
  const hh = r * 0.42;
  const hy = -r * 0.34;
  const headGrad = ctx.createLinearGradient(-hw, hy, hw, hy + hh);
  headGrad.addColorStop(0, '#E2E8F0');
  headGrad.addColorStop(0.5, '#64748B');
  headGrad.addColorStop(1, '#1E293B');
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = '#BAE6FD';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-hw * 0.82, hy);
  ctx.lineTo(hw * 0.82, hy);
  ctx.lineTo(hw, hy + hh * 0.24);
  ctx.lineTo(hw, hy + hh * 0.76);
  ctx.lineTo(hw * 0.82, hy + hh);
  ctx.lineTo(-hw * 0.82, hy + hh);
  ctx.lineTo(-hw, hy + hh * 0.76);
  ctx.lineTo(-hw, hy + hh * 0.24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#E0F2FE';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, hy + hh * 0.2);
  ctx.lineTo(hw * 0.34, hy + hh * 0.74);
  ctx.lineTo(-hw * 0.34, hy + hh * 0.74);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawSupermanHud(ctx, cx, cy, radius, t, { pressed = false, reducedMotion = false } = {}) {
  const animT = reducedMotion ? 0.35 : t;
  const r = Math.max(24, radius * (pressed ? 0.88 : 1.0));

  ctx.save();
  ctx.translate(cx, cy);

  // Rotating Yellow Sun solar flare rays
  ctx.save();
  ctx.rotate(animT * 0.6);
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.42)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
    ctx.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
    ctx.stroke();
  }
  ctx.restore();

  // House of El pentagonal Kryptonian diamond crest
  ctx.fillStyle = 'rgba(250, 204, 21, 0.88)';
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-r * 0.48, -r * 0.52);
  ctx.lineTo(r * 0.48, -r * 0.52);
  ctx.lineTo(r * 0.76, -r * 0.16);
  ctx.lineTo(0, r * 0.74);
  ctx.lineTo(-r * 0.76, -r * 0.16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crimson S-ribbon inside shield
  ctx.strokeStyle = '#DC2626';
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(5, r * 0.16);
  ctx.beginPath();
  ctx.moveTo(r * 0.32, -r * 0.28);
  ctx.bezierCurveTo(-r * 0.36, -r * 0.34, -r * 0.34, -r * 0.02, 0, r * 0.04);
  ctx.bezierCurveTo(r * 0.38, r * 0.10, r * 0.32, r * 0.36, -r * 0.12, r * 0.44);
  ctx.stroke();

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
  } else if (id === 'HARRY_POTTER') {
    drawHarryPotterHud(ctx, cx, cy, radius, t, { pressed, reducedMotion });
  } else if (id === 'FLASH') {
    drawFlashHud(ctx, cx, cy, radius, t, { pressed, reducedMotion });
  } else if (id === 'BATMAN') {
    drawBatmanHud(ctx, cx, cy, radius, t, { pressed, reducedMotion });
  } else if (id === 'THOR') {
    drawThorHud(ctx, cx, cy, radius, t, { pressed, reducedMotion });
  } else if (id === 'SUPERMAN') {
    drawSupermanHud(ctx, cx, cy, radius, t, { pressed, reducedMotion });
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
      ctx.strokeStyle = ratio > 0.62 ? `rgba(250, 204, 21, ${ratio})` : ratio > 0.30 ? `rgba(168, 85, 247, ${ratio})` : `rgba(59, 130, 246, ${ratio})`;
      ctx.lineWidth = Math.max(1.2, p.size * ratio);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.theme === 'HARRY_POTTER') {
      // Twinkling golden Lumos star & Patronus silver dust
      const r = Math.max(1.6, p.size * ratio * 1.4);
      ctx.fillStyle = ratio > 0.55 ? `rgba(254, 243, 199, ${ratio})` : ratio > 0.28 ? `rgba(251, 191, 36, ${ratio})` : `rgba(125, 211, 252, ${ratio})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - r);
      ctx.lineTo(p.x + r * 0.35, p.y - r * 0.35);
      ctx.lineTo(p.x + r, p.y);
      ctx.lineTo(p.x + r * 0.35, p.y + r * 0.35);
      ctx.lineTo(p.x, p.y + r);
      ctx.lineTo(p.x - r * 0.35, p.y + r * 0.35);
      ctx.lineTo(p.x - r, p.y);
      ctx.lineTo(p.x - r * 0.35, p.y - r * 0.35);
      ctx.closePath();
      ctx.fill();
    } else if (p.theme === 'FLASH') {
      ctx.strokeStyle = ratio > 0.5 ? `rgba(253, 224, 71, ${ratio})` : `rgba(239, 68, 68, ${ratio})`;
      ctx.lineWidth = Math.max(1.4, p.size * ratio);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.theme === 'THOR') {
      ctx.strokeStyle = ratio > 0.55 ? `rgba(224, 242, 254, ${ratio})` : ratio > 0.25 ? `rgba(56, 189, 248, ${ratio})` : `rgba(167, 139, 250, ${ratio})`;
      ctx.lineWidth = Math.max(1.3, p.size * ratio);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else if (p.theme === 'BATMAN' || p.theme === 'SUPERMAN') {
      const r = Math.max(1.4, p.size * ratio * 1.15);
      ctx.fillStyle = p.theme === 'BATMAN'
        ? (ratio > 0.5 ? `rgba(250, 204, 21, ${ratio})` : `rgba(56, 189, 248, ${ratio})`)
        : (ratio > 0.5 ? `rgba(250, 204, 21, ${ratio})` : `rgba(37, 99, 235, ${ratio})`);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - r);
      ctx.lineTo(p.x + r * 0.75, p.y);
      ctx.lineTo(p.x, p.y + r);
      ctx.lineTo(p.x - r * 0.75, p.y);
      ctx.closePath();
      ctx.fill();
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
    } else if (b.theme === 'HARRY_POTTER') {
      // Lumos Maxima golden starburst + Patronus silver-blue shockwave
      const r = 14 + prog * 84;
      ctx.strokeStyle = `rgba(251, 191, 36, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3.2 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(125, 211, 252, ${(inv * 0.9).toFixed(2)})`;
      ctx.lineWidth = 2 * inv + 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      // 8-ray Lumos star flare
      ctx.strokeStyle = `rgba(254, 243, 199, ${inv.toFixed(2)})`;
      ctx.lineWidth = 2.4 * inv + 0.6;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + prog * 0.6;
        const ray = i % 2 === 0 ? r * 1.1 : r * 0.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * ray, Math.sin(a) * ray);
        ctx.stroke();
      }
    } else if (b.theme === 'FLASH') {
      // Supersonic Speed Force lightning burst
      const r = 16 + prog * 88;
      ctx.strokeStyle = `rgba(253, 224, 71, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3.2 * inv + 1;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + prog * 0.9;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a + 0.14) * r * 0.5, Math.sin(a + 0.14) * r * 0.5);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(239, 68, 68, ${inv.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
      ctx.stroke();
    } else if (b.theme === 'BATMAN') {
      // Triple Ultrasonic Bat-Sonar Echo Pulse
      for (let k = 0; k < 3; k++) {
        const r = 10 + prog * (44 + k * 24);
        ctx.strokeStyle = k === 0 ? `rgba(234, 179, 8, ${inv.toFixed(2)})` : `rgba(56, 189, 248, ${(inv * 0.72).toFixed(2)})`;
        ctx.lineWidth = (3 - k * 0.7) * inv + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (b.theme === 'THOR') {
      // Bifrost Thunderclap + Forked Asgardian Lightning
      const r = 14 + prog * 90;
      ctx.strokeStyle = `rgba(56, 189, 248, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3.6 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(240, 249, 255, ${inv.toFixed(2)})`;
      ctx.lineWidth = 2.2 * inv + 0.6;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a - 0.12) * r * 0.55, Math.sin(a - 0.12) * r * 0.55);
        ctx.lineTo(Math.cos(a + 0.08) * r, Math.sin(a + 0.08) * r);
        ctx.stroke();
      }
    } else if (b.theme === 'SUPERMAN') {
      // Solar Nova golden-crimson burst + Kryptonian diamond wave
      const r = 14 + prog * 82;
      ctx.strokeStyle = `rgba(250, 204, 21, ${inv.toFixed(2)})`;
      ctx.lineWidth = 3.8 * inv + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(239, 68, 68, ${(inv * 0.9).toFixed(2)})`;
      ctx.lineWidth = 2.4 * inv + 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.lineTo(r * 0.85, 0);
      ctx.lineTo(0, r * 0.85);
      ctx.lineTo(-r * 0.85, 0);
      ctx.closePath();
      ctx.stroke();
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
