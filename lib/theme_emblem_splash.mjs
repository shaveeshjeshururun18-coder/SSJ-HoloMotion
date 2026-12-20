/**
 * SSJ HoloMotion — Multi-Theme Iconic Logo Symbol Showcase & Animation Engine
 *
 * Renders bespoke, full-screen cinematic emblem animations whenever the user
 * selects ANY of the 10 Hero, Wizarding & Sci-Fi themes:
 *  - IRON_MAN       : Mark-85 Triangular Arc Reactor + Stark HUD Rings + Repulsor Blast
 *  - SPIDER_MAN     : Razor-Sharp 8-Legged Geometric Spider Emblem + Silk Web + Spider-Sense
 *  - CYBERPUNK      : Chromatic Hex-Visor Cyber-Core + PCB Traces + RGB Data-Glitch Slices
 *  - DOCTOR_STRANGE : Eldritch Tao Mandala + Orbiting Runes + Eye of Agamotto Sling-Ring
 *  - BLACK_PANTHER  : Wakandan Geometric Panther Cowl + 9-Tooth Necklace + Triple Claw Slash
 *  - HARRY_POTTER   : Deathly Hallows + Fluttering Golden Snitch + Expecto Patronum & Candles
 *  - FLASH          : Speed Force Crimson-Gold Crest + Kinetic Lightning Bolts + Mach Streaks
 *  - BATMAN         : Gotham Bat-Signal Searchlight + Tactical Bat-Emblem + Ultrasonic Sonar
 *  - THOR           : Asgardian Mjolnir / Stormbreaker + 9-Realm Bifrost Spectrum + Thunderbolts
 *  - SUPERMAN       : House of El Kryptonian Crest + Fortress Ice Crystals + Yellow Sun Corona
 */

export const THEME_EMBLEM_SPECS = Object.freeze({
  IRON_MAN: Object.freeze({
    id: 'IRON_MAN',
    title: 'IRON MAN',
    subtitle: 'MARK-85 ARC REACTOR · J.A.R.V.I.S. ONLINE',
    tag: 'STARK INDUSTRIES // MK-85',
    accent: '#00F0FF',
    secondary: '#F59E0B',
    tertiary: '#EF4444',
    core: '#E0F7FF',
    bgRadial: 'radial-gradient(circle at 50% 44%, #0c3b66 0%, #071b36 42%, #020814 100%)',
    ringBorder: '#00F0FF',
    ringGlow: '0 0 38px 10px rgba(0, 240, 255, 0.88), 0 0 84px 20px rgba(245, 158, 11, 0.55), inset 0 0 40px 8px rgba(224, 247, 255, 0.72)',
    sparkColors: Object.freeze(['#FFFFFF', '#E0F7FF', '#00F0FF', '#38BDF8', '#F59E0B', '#EF4444']),
    sparkStyle: 'plasma',
    exitStyle: 'repulsor-iris',
    chordHz: Object.freeze([329.63, 493.88, 659.25]),
    holdMs: 1360,
    exitMs: 420,
  }),
  SPIDER_MAN: Object.freeze({
    id: 'SPIDER_MAN',
    title: 'SPIDER-MAN',
    subtitle: 'WEB-SLINGER EMBLEM · SPIDER-SENSE ACTIVE',
    tag: 'WEB-SHOOTER v4 // ARACHNID HUD',
    accent: '#FF2A42',
    secondary: '#2563EB',
    tertiary: '#FACC15',
    core: '#F8FAFC',
    bgRadial: 'radial-gradient(circle at 50% 40%, #6b0f24 0%, #1c103b 44%, #070914 100%)',
    ringBorder: '#FF2A42',
    ringGlow: '0 0 38px 10px rgba(255, 42, 66, 0.88), 0 0 84px 20px rgba(37, 99, 235, 0.6), inset 0 0 38px 8px rgba(248, 250, 252, 0.72)',
    sparkColors: Object.freeze(['#FFFFFF', '#F8FAFC', '#FF2A42', '#FB7185', '#3B82F6', '#FACC15']),
    sparkStyle: 'web',
    exitStyle: 'web-iris',
    chordHz: Object.freeze([293.66, 440.0, 587.33]),
    holdMs: 1360,
    exitMs: 420,
  }),
  CYBERPUNK: Object.freeze({
    id: 'CYBERPUNK',
    title: 'CYBERPUNK',
    subtitle: 'NEON CYBER-CORE · NEURAL OVERDRIVE',
    tag: 'NETRUNNER // SYS.LINK 2077',
    accent: '#00FFC8',
    secondary: '#C8FF00',
    tertiary: '#F72585',
    core: '#FFFFFF',
    bgRadial: 'radial-gradient(circle at 50% 40%, #2c1059 0%, #12082e 44%, #05030d 100%)',
    ringBorder: '#00FFC8',
    ringGlow: '0 0 38px 10px rgba(0, 255, 200, 0.88), 0 0 84px 20px rgba(247, 37, 133, 0.62), inset 0 0 38px 8px rgba(200, 255, 0, 0.72)',
    sparkColors: Object.freeze(['#FFFFFF', '#00FFC8', '#C8FF00', '#F72585', '#38BDF8', '#A855F7']),
    sparkStyle: 'glitch',
    exitStyle: 'cyber-glitch',
    chordHz: Object.freeze([261.63, 392.0, 523.25]),
    holdMs: 1360,
    exitMs: 420,
  }),
  DOCTOR_STRANGE: Object.freeze({
    id: 'DOCTOR_STRANGE',
    title: 'DOCTOR STRANGE',
    subtitle: 'ELDRITCH TAO MANDALA · EYE OF AGAMOTTO',
    tag: 'SANCTUM SANCTORUM // SLING RING',
    accent: '#FFB703',
    secondary: '#FB5607',
    tertiary: '#10B981',
    core: '#FFF7D6',
    bgRadial: 'radial-gradient(circle at 50% 40%, #6b2407 0%, #2b0d06 44%, #090306 100%)',
    ringBorder: '#FFB703',
    ringGlow: '0 0 38px 10px rgba(255, 183, 3, 0.9), 0 0 84px 20px rgba(251, 86, 7, 0.65), inset 0 0 40px 8px rgba(255, 247, 214, 0.72)',
    sparkColors: Object.freeze(['#FFF7D6', '#FDE047', '#FFB703', '#FB5607', '#F97316', '#10B981']),
    sparkStyle: 'ember',
    exitStyle: 'sling-portal',
    chordHz: Object.freeze([246.94, 369.99, 554.37]),
    holdMs: 1360,
    exitMs: 420,
  }),
  BLACK_PANTHER: Object.freeze({
    id: 'BLACK_PANTHER',
    title: 'BLACK PANTHER',
    subtitle: 'VIBRANIUM CORE SHINE · KINETIC CLAWS',
    tag: 'WAKANDA // VIBRANIUM SUIT',
    accent: '#A855F7',
    secondary: '#60A5FA',
    tertiary: '#FACC15',
    core: '#F5D0FE',
    bgRadial: 'radial-gradient(circle at 50% 40%, #4c1d95 0%, #24074d 38%, #070214 100%)',
    ringBorder: '#F0ABFC',
    ringGlow: '0 0 38px 10px rgba(168, 85, 247, 0.92), 0 0 84px 20px rgba(96, 165, 250, 0.65), inset 0 0 42px 8px rgba(250, 204, 21, 0.72)',
    sparkColors: Object.freeze(['#FFFFFF', '#F5D0FE', '#E879F9', '#A855F7', '#60A5FA', '#FACC15']),
    sparkStyle: 'vibranium',
    exitStyle: 'claw-iris',
    chordHz: Object.freeze([220.0, 329.63, 440.0]),
    holdMs: 1360,
    exitMs: 420,
  }),
  HARRY_POTTER: Object.freeze({
    id: 'HARRY_POTTER',
    title: 'HARRY POTTER',
    subtitle: 'DEATHLY HALLOWS · LUMOS MAXIMA · EXPECTO PATRONUM',
    tag: 'HOGWARTS // ELDER WAND & GOLDEN SNITCH',
    accent: '#FBBF24',
    secondary: '#7DD3FC',
    tertiary: '#B91C1C',
    core: '#FEF3C7',
    bgRadial: 'radial-gradient(circle at 50% 39%, #1d2b53 0%, #0e1633 44%, #040712 100%)',
    ringBorder: '#FBBF24',
    ringGlow: '0 0 42px 12px rgba(251, 191, 36, 0.92), 0 0 92px 24px rgba(125, 211, 252, 0.62), inset 0 0 44px 10px rgba(254, 243, 199, 0.8)',
    sparkColors: Object.freeze(['#FFFFFF', '#FEF3C7', '#FBBF24', '#F59E0B', '#7DD3FC', '#E0F2FE']),
    sparkStyle: 'stardust',
    exitStyle: 'lumos-starburst',
    chordHz: Object.freeze([329.63, 392.0, 493.88, 659.25]),
    holdMs: 1440,
    exitMs: 440,
  }),
  FLASH: Object.freeze({
    id: 'FLASH',
    title: 'THE FLASH',
    subtitle: 'SPEED FORCE CONDUIT · KINETIC LIGHTNING',
    tag: 'STAR LABS // MACH-10 SPEED FORCE',
    accent: '#FF3B30',
    secondary: '#FDE047',
    tertiary: '#F97316',
    core: '#FEFCE8',
    bgRadial: 'radial-gradient(circle at 50% 39%, #7f0d0d 0%, #380709 44%, #0b0203 100%)',
    ringBorder: '#FDE047',
    ringGlow: '0 0 40px 12px rgba(253, 224, 71, 0.94), 0 0 90px 22px rgba(255, 59, 48, 0.72), inset 0 0 40px 8px rgba(255, 255, 255, 0.78)',
    sparkColors: Object.freeze(['#FFFFFF', '#FEF08A', '#FDE047', '#F59E0B', '#FF3B30', '#FB923C']),
    sparkStyle: 'lightning',
    exitStyle: 'speedforce-streak',
    chordHz: Object.freeze([392.0, 523.25, 783.99]),
    holdMs: 1360,
    exitMs: 420,
  }),
  BATMAN: Object.freeze({
    id: 'BATMAN',
    title: 'BATMAN',
    subtitle: 'GOTHAM BAT-SIGNAL · TACTICAL SONAR ARRAY',
    tag: 'WAYNE ENTERPRISES // BATCOMPUTER v9',
    accent: '#EAB308',
    secondary: '#94A3B8',
    tertiary: '#38BDF8',
    core: '#FEF9C3',
    bgRadial: 'radial-gradient(circle at 50% 39%, #27272a 0%, #11131a 46%, #030407 100%)',
    ringBorder: '#EAB308',
    ringGlow: '0 0 38px 10px rgba(234, 179, 8, 0.85), 0 0 84px 20px rgba(148, 163, 184, 0.45), inset 0 0 36px 8px rgba(254, 249, 195, 0.6)',
    sparkColors: Object.freeze(['#FEF9C3', '#EAB308', '#FACC15', '#CBD5E1', '#94A3B8', '#38BDF8']),
    sparkStyle: 'sonar',
    exitStyle: 'sonar-echo',
    chordHz: Object.freeze([146.83, 220.0, 293.66]),
    holdMs: 1380,
    exitMs: 420,
  }),
  THOR: Object.freeze({
    id: 'THOR',
    title: 'THOR',
    subtitle: 'STORMBREAKER · BIFROST 9-REALM THUNDER',
    tag: 'ASGARD // ODINFORCE LIGHTNING',
    accent: '#38BDF8',
    secondary: '#E0F2FE',
    tertiary: '#A78BFA',
    core: '#F0F9FF',
    bgRadial: 'radial-gradient(circle at 50% 39%, #0c4a6e 0%, #0f172a 46%, #020617 100%)',
    ringBorder: '#38BDF8',
    ringGlow: '0 0 42px 12px rgba(56, 189, 248, 0.94), 0 0 92px 24px rgba(167, 139, 250, 0.6), inset 0 0 42px 8px rgba(240, 249, 255, 0.82)',
    sparkColors: Object.freeze(['#FFFFFF', '#E0F2FE', '#38BDF8', '#0EA5E9', '#A78BFA', '#FDE047']),
    sparkStyle: 'bifrost',
    exitStyle: 'bifrost-beam',
    chordHz: Object.freeze([196.0, 293.66, 392.0, 587.33]),
    holdMs: 1380,
    exitMs: 420,
  }),
  SUPERMAN: Object.freeze({
    id: 'SUPERMAN',
    title: 'SUPERMAN',
    subtitle: 'HOUSE OF EL · FORTRESS SOLAR CORONA',
    tag: 'KRYPTON // FORTRESS OF SOLITUDE',
    accent: '#2563EB',
    secondary: '#EF4444',
    tertiary: '#FACC15',
    core: '#EFF6FF',
    bgRadial: 'radial-gradient(circle at 50% 39%, #1e3a8a 0%, #172554 44%, #050a1f 100%)',
    ringBorder: '#FACC15',
    ringGlow: '0 0 42px 12px rgba(250, 204, 21, 0.92), 0 0 88px 22px rgba(37, 99, 235, 0.72), inset 0 0 40px 8px rgba(239, 68, 68, 0.58)',
    sparkColors: Object.freeze(['#FFFFFF', '#FACC15', '#FDE047', '#EF4444', '#3B82F6', '#93C5FD']),
    sparkStyle: 'crystal',
    exitStyle: 'solar-nova',
    chordHz: Object.freeze([261.63, 392.0, 523.25, 659.25]),
    holdMs: 1380,
    exitMs: 420,
  }),
});

export function normalizeThemeEmblemId(themeId) {
  const raw = String(themeId || '').trim().toUpperCase().replace(/[\s-]+/g, '_');
  if (raw === 'STARK' || raw === 'JARVIS' || raw === 'IRON_MAN' || raw === 'IRONMAN') return 'IRON_MAN';
  if (raw === 'SPIDER_MAN' || raw === 'SPIDERMAN' || raw === 'SPIDEY') return 'SPIDER_MAN';
  if (raw === 'CYBERPUNK' || raw === 'DARK' || raw === 'CYBER_DARK' || raw === 'NEON') return 'CYBERPUNK';
  if (raw === 'DOCTOR_STRANGE' || raw === 'STRANGE' || raw === 'SANCTUM') return 'DOCTOR_STRANGE';
  if (raw === 'BLACK_PANTHER' || raw === 'PANTHER' || raw === 'VIBRANIUM') return 'BLACK_PANTHER';
  if (raw === 'HARRY_POTTER' || raw === 'HOGWARTS' || raw === 'POTTER' || raw === 'WIZARDING' || raw === 'LUMOS') return 'HARRY_POTTER';
  if (raw === 'FLASH' || raw === 'THE_FLASH' || raw === 'SPEED_FORCE' || raw === 'SPEEDFORCE') return 'FLASH';
  if (raw === 'BATMAN' || raw === 'GOTHAM' || raw === 'DARK_KNIGHT' || raw === 'BATCOMPUTER') return 'BATMAN';
  if (raw === 'THOR' || raw === 'ASGARD' || raw === 'STORMBREAKER' || raw === 'MJOLNIR' || raw === 'BIFROST') return 'THOR';
  if (raw === 'SUPERMAN' || raw === 'KRYPTON' || raw === 'HOUSE_OF_EL' || raw === 'FORTRESS') return 'SUPERMAN';
  return 'BLACK_PANTHER';
}

export function getThemeEmblemSpec(themeId) {
  return THEME_EMBLEM_SPECS[normalizeThemeEmblemId(themeId)];
}

/**
 * Pure geometry: Mark-85 Arc Reactor radial copper/plasma coil segments.
 */
export function computeArcReactorCoils(cx, cy, radius, coilCount = 10) {
  const count = Math.max(6, Math.min(24, Math.floor(coilCount)));
  const coils = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const innerR = radius * 0.56;
    const outerR = radius * 0.86;
    coils.push({
      angle,
      x1: cx + Math.cos(angle) * innerR,
      y1: cy + Math.sin(angle) * innerR,
      x2: cx + Math.cos(angle) * outerR,
      y2: cy + Math.sin(angle) * outerR,
      isPrimary: i % 2 === 0,
    });
  }
  return coils;
}

/**
 * Pure geometry: Symmetrical 8-legged geometric Spider-Man emblem polylines.
 * Returns 8 leg paths (4 left, 4 right), each with 4 articulated points.
 */
export function computeSpiderEmblemLegs(cx, cy, scale = 100) {
  const s = Math.max(20, scale);
  // 4 leg templates for the right side (+1), mirrored to left (-1)
  const templates = [
    // Upper foreleg (sweeps high and sharp)
    [
      [0.14, -0.18],
      [0.44, -0.52],
      [0.36, -0.92],
      [0.22, -1.12],
    ],
    // Upper-mid leg (wide angular flare)
    [
      [0.18, -0.06],
      [0.64, -0.34],
      [0.82, -0.66],
      [0.72, -0.92],
    ],
    // Lower-mid leg (sweeps out & down)
    [
      [0.18, 0.08],
      [0.68, 0.16],
      [0.86, 0.56],
      [0.68, 0.90],
    ],
    // Hind leg (sweeps sharp down-back)
    [
      [0.14, 0.22],
      [0.46, 0.54],
      [0.44, 0.98],
      [0.24, 1.18],
    ],
  ];

  const legs = [];
  for (const side of [-1, 1]) {
    for (let idx = 0; idx < templates.length; idx++) {
      const pts = templates[idx].map(([nx, ny]) => ({
        x: cx + side * nx * s,
        y: cy + ny * s,
      }));
      legs.push({ side, index: idx, points: pts });
    }
  }
  return legs;
}

/**
 * Pure geometry: Deterministic Cyberpunk RGB horizontal data-glitch slices.
 */
export function computeCyberGlitchSlices(width, height, animT, count = 7) {
  const n = Math.max(3, Math.min(16, Math.floor(count)));
  const slices = [];
  for (let i = 0; i < n; i++) {
    const phase = Math.sin(animT * (3.1 + i * 0.65) + i * 1.9);
    const y = ((i + 0.5) / n) * height + phase * 18;
    const h = 3 + ((i * 7) % 6);
    const shiftX = Math.cos(animT * (4.2 + i * 0.5) + i) * 38;
    const active = Math.abs(phase) > 0.35;
    slices.push({
      y: Math.max(0, Math.min(height, y)),
      height: h,
      shiftX,
      color: i % 3 === 0 ? '#00FFC8' : i % 3 === 1 ? '#F72585' : '#C8FF00',
      alpha: active ? 0.28 + Math.abs(phase) * 0.42 : 0.08,
    });
  }
  return slices;
}

/**
 * Pure animation phase timeline for the emblem showcase.
 */
export function computeEmblemTimeline(elapsedMs, holdMs = 1100, exitMs = 420) {
  const t = Math.max(0, elapsedMs);
  const enterMs = 210;
  const totalMs = holdMs + exitMs;

  if (t >= totalMs) {
    return { phase: 'done', progress: 1, emblemScale: 1.14, irisRadiusPct: 140, alpha: 0 };
  }
  if (t < enterMs) {
    const p = t / enterMs;
    const easeOutBack = 1 + 2.1 * Math.pow(p - 1, 3) + 1.1 * Math.pow(p - 1, 2);
    return {
      phase: 'enter',
      progress: p,
      emblemScale: Math.max(0.55, 0.58 + 0.42 * easeOutBack),
      irisRadiusPct: 0,
      alpha: Math.min(1, p * 1.35),
    };
  }
  if (t < holdMs) {
    const p = (t - enterMs) / Math.max(1, holdMs - enterMs);
    return {
      phase: 'showcase',
      progress: p,
      emblemScale: 1 + Math.sin(p * Math.PI) * 0.04,
      irisRadiusPct: 0,
      alpha: 1,
    };
  }
  const exitP = (t - holdMs) / Math.max(1, exitMs);
  const easeOutExpo = exitP === 1 ? 1 : 1 - Math.pow(2, -10 * exitP);
  return {
    phase: 'exit',
    progress: exitP,
    emblemScale: 1 + easeOutExpo * 0.14,
    irisRadiusPct: Math.round(easeOutExpo * 140),
    alpha: Math.max(0, 1 - Math.pow(exitP, 1.5)),
  };
}

/**
 * Pure geometry: Deathly Hallows sacred equilateral triangle (Invisibility Cloak),
 * exact inscribed circle (Resurrection Stone), and vertical Elder Wand axis.
 */
export function computeDeathlyHallowsGeometry(cx, cy, radius = 100) {
  const r = Math.max(24, radius);
  const side = r * Math.sqrt(3);
  const height = (side * Math.sqrt(3)) / 2;
  const topY = cy - height * 0.62;
  const baseY = topY + height;
  const halfBase = side * 0.5;
  const inRadius = height / 3;
  const stoneCy = baseY - inRadius;

  return {
    triangle: [
      { x: cx, y: topY },
      { x: cx + halfBase, y: baseY },
      { x: cx - halfBase, y: baseY },
    ],
    stone: {
      cx,
      cy: stoneCy,
      radius: inRadius,
    },
    wand: {
      x1: cx,
      y1: topY - r * 0.08,
      x2: cx,
      y2: baseY + r * 0.06,
    },
    snitchOrigin: {
      x: cx,
      y: topY - r * 0.22,
    },
  };
}

/**
 * Pure geometry: Iconic Speed Force lightning bolt polygon (7 vertices).
 */
export function computeLightningBoltPath(cx, cy, radius = 100) {
  const r = Math.max(20, radius);
  return [
    { x: cx + r * 0.26, y: cy - r * 1.18 },
    { x: cx - r * 0.44, y: cy - r * 0.04 },
    { x: cx + r * 0.02, y: cy - r * 0.04 },
    { x: cx - r * 0.34, y: cy + r * 1.18 },
    { x: cx + r * 0.46, y: cy - r * 0.14 },
    { x: cx - r * 0.02, y: cy - r * 0.14 },
    { x: cx + r * 0.26, y: cy - r * 1.18 },
  ];
}

/**
 * Pure geometry: Mirror-symmetric Gotham Bat-Emblem silhouette polygon.
 */
export function computeBatEmblemSilhouette(cx, cy, radius = 100) {
  const r = Math.max(24, radius);
  const rightHalf = [
    [0.0, -0.22],
    [0.10, -0.26],
    [0.15, -0.46],
    [0.21, -0.24],
    [0.36, -0.20],
    [0.64, -0.34],
    [1.16, -0.46],
    [1.04, -0.02],
    [0.84, 0.24],
    [0.58, 0.12],
    [0.38, 0.32],
    [0.18, 0.18],
    [0.0, 0.46],
  ];
  const pts = [];
  for (const [nx, ny] of rightHalf) {
    pts.push({ x: cx + nx * r, y: cy + ny * r });
  }
  for (let i = rightHalf.length - 2; i >= 1; i--) {
    const [nx, ny] = rightHalf[i];
    pts.push({ x: cx - nx * r, y: cy + ny * r });
  }
  return pts;
}

/**
 * Pure geometry: 9-Realm Asgardian Bifrost spectrum beams & rune anchor positions.
 */
export function computeBifrostBeams(cx, cy, radius = 100, count = 9) {
  const n = Math.max(5, Math.min(12, Math.floor(count)));
  const palette = ['#38BDF8', '#818CF8', '#C084FC', '#F472B6', '#FB7185', '#FBBF24', '#34D399', '#22D3EE', '#60A5FA'];
  const beams = [];
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    beams.push({
      index: i,
      angle,
      color: palette[i % palette.length],
      innerX: cx + Math.cos(angle) * radius * 0.48,
      innerY: cy + Math.sin(angle) * radius * 0.48,
      outerX: cx + Math.cos(angle) * radius * 1.28,
      outerY: cy + Math.sin(angle) * radius * 1.28,
    });
  }
  return beams;
}

/**
 * Pure geometry: House of El pentagonal Kryptonian diamond crest vertices.
 */
export function computeHouseOfElCrest(cx, cy, radius = 100) {
  const r = Math.max(24, radius);
  const outer = [
    { x: cx - r * 0.62, y: cy - r * 0.66 },
    { x: cx + r * 0.62, y: cy - r * 0.66 },
    { x: cx + r * 0.96, y: cy - r * 0.24 },
    { x: cx, y: cy + r * 0.92 },
    { x: cx - r * 0.96, y: cy - r * 0.24 },
  ];
  const inner = outer.map((p) => ({
    x: cx + (p.x - cx) * 0.84,
    y: cy + (p.y - cy) * 0.84,
  }));
  return { outer, inner };
}

// ============================================================================
// HIGH-CRAFT CANVAS EMBLEM RENDERERS (60 FPS)
// ============================================================================

function drawRadialRays(ctx, cx, cy, maxRay, animT, colorA, colorB, rayCount = 16, speed = 0.25) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(animT * speed);
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    const grad = ctx.createLinearGradient(0, 0, Math.cos(a) * maxRay, Math.sin(a) * maxRay);
    grad.addColorStop(0, i % 2 === 0 ? colorA : colorB);
    grad.addColorStop(0.5, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, maxRay, a - 0.055, a + 0.055);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawIronManEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.44;
  const r = Math.min(width, height) * 0.22 * scale;
  const t = reducedMotion ? 0.35 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Stark Blueprint Grid + Sweeping Hologram Scanline + Cyan-Gold Sunburst Rays
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.07)';
  ctx.lineWidth = 1;
  const grid = 48;
  for (let x = grid; x < width; x += grid) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = grid; y < height; y += grid) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const scanY = ((t * 210) % (height + 120)) - 60;
  const scanGrad = ctx.createLinearGradient(0, scanY - 36, 0, scanY + 36);
  scanGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
  scanGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.22)');
  scanGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
  ctx.fillStyle = scanGrad;
  ctx.fillRect(0, scanY - 36, width, 72);

  drawRadialRays(ctx, cx, cy, Math.hypot(width, height) * 0.65, t, 'rgba(0, 240, 255, 0.34)', 'rgba(245, 158, 11, 0.22)', 18, 0.32);

  ctx.translate(cx, cy);

  // 2. Plasma Halo
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 6.5) * 0.06;
  const halo = ctx.createRadialGradient(0, 0, r * 0.06, 0, 0, r * 2.4 * pulse);
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  halo.addColorStop(0.22, 'rgba(0, 240, 255, 0.65)');
  halo.addColorStop(0.52, 'rgba(56, 189, 248, 0.26)');
  halo.addColorStop(0.8, 'rgba(245, 158, 11, 0.10)');
  halo.addColorStop(1, 'rgba(2, 8, 20, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.4 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // 3. Outer J.A.R.V.I.S. Segmented Telemetry Rings (CW)
  ctx.save();
  ctx.rotate(t * 1.15);
  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 22;
  const arcs = [
    [0.12, 1.38, '#00F0FF', 4],
    [1.72, 2.94, '#F59E0B', 3],
    [3.28, 4.52, '#00F0FF', 4],
    [4.88, 6.08, '#EF4444', 3],
  ];
  for (const [a0, a1, col, lw] of arcs) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.18, a0, a1);
    ctx.stroke();
  }

  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 4 === 0;
    ctx.strokeStyle = major ? '#E0F7FF' : 'rgba(0, 240, 255, 0.55)';
    ctx.lineWidth = major ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r * (major ? 1.02 : 1.08)), Math.sin(a) * (r * (major ? 1.02 : 1.08)));
    ctx.lineTo(Math.cos(a) * (r * 1.14), Math.sin(a) * (r * 1.14));
    ctx.stroke();
  }
  ctx.restore();

  // 4. Counter-Rotating Crimson Armor Ring + Radar Sweep
  ctx.save();
  ctx.rotate(-t * 1.85);
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.92)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.93, 0.25, 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.93, Math.PI + 0.25, Math.PI + 1.9);
  ctx.stroke();

  ctx.fillStyle = 'rgba(0, 240, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r * 1.12, 0, 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 5. Mark-85 Radial Copper & Plasma Coils (batched into 2 passes for 60 FPS)
  const coils = computeArcReactorCoils(0, 0, r, 10);
  ctx.save();
  ctx.rotate(t * 0.35);
  ctx.lineCap = 'round';
  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 10;
  ctx.strokeStyle = '#E0F7FF';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  for (const c of coils) {
    if (!c.isPrimary) continue;
    ctx.moveTo(c.x1, c.y1);
    ctx.lineTo(c.x2, c.y2);
  }
  ctx.stroke();

  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 8;
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  for (const c of coils) {
    if (c.isPrimary) continue;
    ctx.moveTo(c.x1, c.y1);
    ctx.lineTo(c.x2, c.y2);
  }
  ctx.stroke();
  ctx.restore();

  // 6. Iconic Inverted Triangular Mark-85 Arc Reactor Housing & White-Hot Core
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 32;

  const drawShieldTriangle = (rad, fillStyle, strokeStyle, lw) => {
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = Math.PI / 2 + (k * Math.PI * 2) / 3;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lw;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  };

  drawShieldTriangle(r * 0.72, 'rgba(3, 18, 38, 0.88)', '#00F0FF', 4.2);
  drawShieldTriangle(r * 0.56, 'rgba(0, 240, 255, 0.25)', '#E0F7FF', 2.6);
  drawShieldTriangle(r * 0.34, 'rgba(255, 255, 255, 0.92)', '#FFFFFF', 2.0);

  // Subtle Stark Helmet Glowing Eyes Silhouette inside upper reactor shield
  ctx.shadowColor = '#E0F7FF';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * r * 0.10, -r * 0.14);
    ctx.lineTo(side * r * 0.36, -r * 0.22);
    ctx.lineTo(side * r * 0.30, -r * 0.08);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 7. Converging Aerospace Target-Lock Brackets
  const lockR = r * (1.36 - Math.min(0.14, t * 0.25));
  const bLen = 22;
  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 12;
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 3.2;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const bx = sx * lockR;
    const by = sy * lockR;
    ctx.beginPath();
    ctx.moveTo(bx, by - sy * bLen);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx - sx * bLen, by);
    ctx.stroke();
  }

  ctx.restore();
}

function drawSpiderManEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.44;
  const r = Math.min(width, height) * 0.22 * scale;
  const t = reducedMotion ? 0.35 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Crimson & Cobalt Comic Burst Rays
  drawRadialRays(ctx, cx, cy, Math.hypot(width, height) * 0.68, t, 'rgba(255, 42, 66, 0.32)', 'rgba(37, 99, 235, 0.26)', 16, 0.18);

  ctx.translate(cx, cy);

  // 2. Full-Stage Spinning Woven Silk Web Lattice
  const spokes = 12;
  const maxWebR = Math.hypot(width, height) * 0.56;
  ctx.save();
  ctx.rotate(t * 0.12);
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.28)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * maxWebR, Math.sin(a) * maxWebR);
    ctx.stroke();
  }

  for (let ring = 1; ring <= 5; ring++) {
    const rr = r * 0.48 * ring;
    ctx.beginPath();
    ctx.strokeStyle = ring === 3 ? 'rgba(255, 42, 66, 0.72)' : 'rgba(248, 250, 252, 0.34)';
    ctx.lineWidth = ring === 3 ? 2.4 : 1.35;
    for (let i = 0; i < spokes; i++) {
      const a1 = (i / spokes) * Math.PI * 2;
      const a2 = ((i + 1) / spokes) * Math.PI * 2;
      const midA = (a1 + a2) * 0.5;
      const sag = rr * 0.85;
      const x1 = Math.cos(a1) * rr;
      const y1 = Math.sin(a1) * rr;
      if (i === 0) ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(Math.cos(midA) * sag, Math.sin(midA) * sag, Math.cos(a2) * rr, Math.sin(a2) * rr);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // 3. Crimson-Blue Radial Aura behind Spider Crest
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 5.2) * 0.06;
  const aura = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 2.2 * pulse);
  aura.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
  aura.addColorStop(0.26, 'rgba(255, 42, 66, 0.55)');
  aura.addColorStop(0.58, 'rgba(37, 99, 235, 0.30)');
  aura.addColorStop(1, 'rgba(7, 9, 20, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.2 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // 4. Outer Crimson Medallion Ring + Cobalt Arcs
  ctx.shadowColor = '#FF2A42';
  ctx.shadowBlur = 24;
  ctx.strokeStyle = '#FF2A42';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(-t * 0.9);
  ctx.shadowColor = '#3B82F6';
  ctx.strokeStyle = '#3B82F6';
  ctx.lineWidth = 3.2;
  for (let i = 0; i < 4; i++) {
    const a0 = i * (Math.PI / 2) + 0.2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.24, a0, a0 + 0.92);
    ctx.stroke();
  }
  ctx.restore();

  // 5. Iconic Comic Spider-Sense Zig-Zag Tingle Waves (Top Arcs)
  for (let w = 0; w < 3; w++) {
    const phase = (t * 2.6 + w * 0.33) % 1;
    const baseR = r * (1.28 + phase * 0.42);
    const waveAlpha = (1 - phase) * 0.92;
    ctx.strokeStyle = w % 2 === 0 ? `rgba(250, 204, 21, ${waveAlpha.toFixed(2)})` : `rgba(255, 42, 66, ${waveAlpha.toFixed(2)})`;
    ctx.lineWidth = 3.0;
    for (const arcCenter of [-Math.PI * 0.74, -Math.PI * 0.26]) {
      ctx.beginPath();
      for (let s = 0; s <= 6; s++) {
        const a = arcCenter - 0.34 + (s / 6) * 0.68;
        const zig = s % 2 === 0 ? -8 : 8;
        const px = Math.cos(a) * (baseR + zig);
        const py = Math.sin(a) * (baseR + zig);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }

  // 6. Razor-Sharp 8-Legged Geometric Spider-Man Logo Emblem (batched 3-pass render for 60 FPS)
  const legs = computeSpiderEmblemLegs(0, 0, r * 0.88);
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'round';
  const traceAllLegs = () => {
    ctx.beginPath();
    for (const leg of legs) {
      leg.points.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    }
  };
  // Pass 1: Glowing crimson rim
  ctx.shadowColor = '#FF2A42';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#FF2A42';
  ctx.lineWidth = 9.5;
  traceAllLegs();
  ctx.stroke();

  // Pass 2: Metallic obsidian core
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#090D1E';
  ctx.lineWidth = 5.2;
  traceAllLegs();
  ctx.stroke();

  // Pass 3: Specular white highlight
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.85)';
  ctx.lineWidth = 1.4;
  traceAllLegs();
  ctx.stroke();

  // Spider Cephalothorax (Upper Diamond)
  ctx.shadowColor = '#FF2A42';
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#0B0F23';
  ctx.strokeStyle = '#FF2A42';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.44);
  ctx.lineTo(r * 0.19, -r * 0.18);
  ctx.lineTo(r * 0.13, 0);
  ctx.lineTo(0, r * 0.08);
  ctx.lineTo(-r * 0.13, 0);
  ctx.lineTo(-r * 0.19, -r * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Spider Abdomen (Lower Sharp Shield)
  ctx.beginPath();
  ctx.moveTo(0, r * 0.06);
  ctx.lineTo(r * 0.25, r * 0.30);
  ctx.lineTo(r * 0.17, r * 0.62);
  ctx.lineTo(0, r * 0.88);
  ctx.lineTo(-r * 0.17, r * 0.62);
  ctx.lineTo(-r * 0.25, r * 0.30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing Metallic Specular White Spidey-Eye Accent on Thorax
  ctx.shadowColor = '#FFFFFF';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#F8FAFC';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * r * 0.04, -r * 0.20);
    ctx.lineTo(side * r * 0.13, -r * 0.28);
    ctx.lineTo(side * r * 0.10, -r * 0.15);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

function drawCyberpunkEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.44;
  const r = Math.min(width, height) * 0.22 * scale;
  const t = reducedMotion ? 0.35 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Synthwave Perspective Grid (Lower Half)
  ctx.save();
  ctx.strokeStyle = 'rgba(0, 255, 200, 0.12)';
  ctx.lineWidth = 1;
  const horizonY = height * 0.54;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 38, horizonY);
    ctx.lineTo(cx + i * 210, height);
    ctx.stroke();
  }
  for (let row = 0; row < 8; row++) {
    const p = ((row / 8) + ((t * 0.6) % (1 / 8)));
    const y = horizonY + Math.pow(p, 1.8) * (height - horizonY);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Deterministic RGB Chromatic Glitch Laser Slices
  const slices = computeCyberGlitchSlices(width, height, t, 8);
  for (const s of slices) {
    ctx.fillStyle = s.color;
    ctx.globalAlpha = alpha * s.alpha;
    ctx.fillRect(0, s.y, width, s.height);
  }
  ctx.globalAlpha = alpha;

  drawRadialRays(ctx, cx, cy, Math.hypot(width, height) * 0.62, t, 'rgba(0, 255, 200, 0.26)', 'rgba(247, 37, 133, 0.22)', 14, -0.34);

  ctx.translate(cx, cy);

  // 3. Electric Cyan-Magenta Aura
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 7.5) * 0.05;
  const aura = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 2.3 * pulse);
  aura.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  aura.addColorStop(0.24, 'rgba(0, 255, 200, 0.55)');
  aura.addColorStop(0.55, 'rgba(247, 37, 133, 0.28)');
  aura.addColorStop(1, 'rgba(5, 3, 13, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.3 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // 4. Radiating Neon PCB Circuit Traces with Terminal Nodes
  ctx.save();
  ctx.strokeStyle = 'rgba(0, 255, 200, 0.72)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x1 = Math.cos(a) * r * 0.92;
    const y1 = Math.sin(a) * r * 0.92;
    const x2 = Math.cos(a) * r * 1.32;
    const y2 = Math.sin(a) * r * 1.32;
    const x3 = x2 + (Math.cos(a) >= 0 ? 22 : -22);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y2);
    ctx.stroke();

    ctx.fillStyle = i % 2 === 0 ? '#C8FF00' : '#F72585';
    ctx.beginPath();
    ctx.arc(x3, y2, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 5. Counter-Rotating Segmented Cyber-Data Rings
  ctx.save();
  ctx.rotate(t * 1.4);
  ctx.shadowColor = '#00FFC8';
  ctx.shadowBlur = 18;
  ctx.strokeStyle = '#00FFC8';
  ctx.lineWidth = 3.6;
  for (let i = 0; i < 3; i++) {
    const a0 = i * ((Math.PI * 2) / 3) + 0.15;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.08, a0, a0 + 1.25);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.rotate(-t * 1.9);
  ctx.shadowColor = '#F72585';
  ctx.shadowBlur = 16;
  ctx.strokeStyle = '#F72585';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 6. Centerpiece Octagonal Cyber-Core Crest with Chromatic Glitch Ghosts
  const glitchJitter = reducedMotion ? 0 : (Math.sin(t * 28) > 0.72 ? Math.cos(t * 51) * 7 : 0);

  const drawOctCrest = (ox, oy, strokeCol, fillCol, lw) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const rad = r * 0.78;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fillCol) {
      ctx.fillStyle = fillCol;
      ctx.fill();
    }
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = lw;
    ctx.stroke();
    ctx.restore();
  };

  // RGB Chromatic Offset Ghosts
  drawOctCrest(-5 + glitchJitter, -2, 'rgba(247, 37, 133, 0.75)', null, 3);
  drawOctCrest(5 - glitchJitter, 2, 'rgba(0, 255, 200, 0.75)', null, 3);
  // Primary Cyber Hex-Shield
  ctx.shadowColor = '#00FFC8';
  ctx.shadowBlur = 24;
  drawOctCrest(0, 0, '#00FFC8', 'rgba(10, 6, 26, 0.92)', 3.8);

  // Twin Cyber-Visor Neon Slits + Lightning Neural Bolt Core
  ctx.shadowColor = '#C8FF00';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#C8FF00';
  ctx.beginPath();
  ctx.moveTo(-r * 0.48, -r * 0.14);
  ctx.lineTo(-r * 0.08, -r * 0.06);
  ctx.lineTo(-r * 0.12, r * 0.08);
  ctx.lineTo(-r * 0.42, r * 0.02);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(r * 0.48, -r * 0.14);
  ctx.lineTo(r * 0.08, -r * 0.06);
  ctx.lineTo(r * 0.12, r * 0.08);
  ctx.lineTo(r * 0.42, r * 0.02);
  ctx.closePath();
  ctx.fill();

  // Sharp Neural Core Diamond
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#F72585';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.34);
  ctx.lineTo(r * 0.16, 0);
  ctx.lineTo(0, r * 0.36);
  ctx.lineTo(-r * 0.16, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

const ELDRITCH_RUNES = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ'];

function drawDoctorStrangeEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.44;
  const r = Math.min(width, height) * 0.24 * scale;
  const t = reducedMotion ? 0.35 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  drawRadialRays(ctx, cx, cy, Math.hypot(width, height) * 0.65, t, 'rgba(255, 183, 3, 0.35)', 'rgba(251, 86, 7, 0.24)', 16, 0.24);

  ctx.translate(cx, cy);

  // 1. Molten Eldritch Aura
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 5.8) * 0.06;
  const aura = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 2.2 * pulse);
  aura.addColorStop(0, 'rgba(255, 247, 214, 0.90)');
  aura.addColorStop(0.26, 'rgba(255, 183, 3, 0.62)');
  aura.addColorStop(0.56, 'rgba(251, 86, 7, 0.30)');
  aura.addColorStop(1, 'rgba(9, 3, 6, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.2 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = '#FB5607';
  ctx.shadowBlur = 26;

  // 2. Outer Mandala Double Ring + Orbiting Arcane Runes (CW)
  ctx.strokeStyle = '#FB5607';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#FFF7D6';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.91, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.shadowBlur = 0;
  ctx.rotate(t * 0.95);
  ctx.font = `bold ${Math.max(14, Math.round(r * 0.14))}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFF7D6';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(Math.cos(a) * r * 0.80, Math.sin(a) * r * 0.80);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ELDRITCH_RUNES[i % ELDRITCH_RUNES.length], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // 3. Interlocking Sacred Octagram Squares (CCW)
  ctx.save();
  ctx.rotate(-t * 1.3);
  const sq = r * 0.94;
  for (let s = 0; s < 2; s++) {
    ctx.save();
    ctx.rotate((s * Math.PI) / 4);
    ctx.strokeStyle = '#FB5607';
    ctx.lineWidth = 4.0;
    ctx.strokeRect(-sq * 0.5, -sq * 0.5, sq, sq);
    ctx.strokeStyle = '#FFF7D6';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-sq * 0.5, -sq * 0.5, sq, sq);
    ctx.restore();
  }
  ctx.restore();

  // 4. Centerpiece Eye of Agamotto (Golden Almond + Luminous Time-Stone Emerald Core)
  ctx.save();
  ctx.scale(pulse, pulse);
  ctx.shadowColor = '#FFB703';
  ctx.shadowBlur = 22;
  ctx.fillStyle = 'rgba(28, 12, 4, 0.94)';
  ctx.strokeStyle = '#FFB703';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-r * 0.44, 0);
  ctx.quadraticCurveTo(0, -r * 0.34, r * 0.44, 0);
  ctx.quadraticCurveTo(0, r * 0.34, -r * 0.44, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Emerald Time Stone Core
  ctx.shadowColor = '#10B981';
  ctx.shadowBlur = 24;
  const gemGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.18);
  gemGrad.addColorStop(0, '#FFFFFF');
  gemGrad.addColorStop(0.35, '#6EE7B7');
  gemGrad.addColorStop(1, '#059669');
  ctx.fillStyle = gemGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawBlackPantherEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.44;
  const r = Math.min(width, height) * 0.22 * scale;
  const t = reducedMotion ? 0.35 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  drawRadialRays(ctx, cx, cy, Math.hypot(width, height) * 0.66, t, 'rgba(245, 208, 254, 0.36)', 'rgba(96, 165, 250, 0.26)', 16, 0.28);

  ctx.translate(cx, cy);

  // Vibranium Kinetic Aura
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 4.8) * 0.07;
  const aura = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 2.4 * pulse);
  aura.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
  aura.addColorStop(0.24, 'rgba(240, 171, 252, 0.68)');
  aura.addColorStop(0.52, 'rgba(168, 85, 247, 0.38)');
  aura.addColorStop(0.78, 'rgba(59, 130, 246, 0.18)');
  aura.addColorStop(1, 'rgba(5, 2, 13, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.4 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Outer Vibranium Ring + Cobalt Arcs
  ctx.shadowColor = '#E879F9';
  ctx.shadowBlur = 24;
  ctx.strokeStyle = '#F0ABFC';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(t * 1.0);
  ctx.shadowColor = '#60A5FA';
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 3.2;
  for (let i = 0; i < 3; i++) {
    const a0 = i * ((Math.PI * 2) / 3) + 0.18;
    ctx.beginPath();
    ctx.arc(0, 0, r + 14, a0, a0 + 1.18);
    ctx.stroke();
  }
  ctx.restore();

  // 9-Tooth Wakandan Claw Necklace
  for (let k = 0; k < 9; k++) {
    const frac = k / 8;
    const ta = Math.PI * 0.18 + frac * Math.PI * 0.64;
    const dist = Math.abs(frac - 0.5) * 2;
    const toothLen = r * (0.34 - dist * 0.11);
    const halfW = 6.2 - dist * 1.4;
    const bx = Math.cos(ta) * (r - 1);
    const by = Math.sin(ta) * (r - 1);
    const tx = Math.cos(ta) * (r - 1 + toothLen);
    const ty = Math.sin(ta) * (r - 1 + toothLen);
    const px = -Math.sin(ta) * halfW;
    const py = Math.cos(ta) * halfW;

    ctx.fillStyle = k === 4 ? '#FACC15' : k % 2 === 0 ? '#FAF5FF' : '#93C5FD';
    ctx.strokeStyle = '#3B0764';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx - px, by - py);
    ctx.lineTo(tx, ty);
    ctx.lineTo(bx + px, by + py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Geometric Panther Mask + Glowing Predator Eyes
  const m = r * 0.72;
  ctx.shadowColor = '#A855F7';
  ctx.shadowBlur = 18;
  ctx.fillStyle = 'rgba(10, 5, 26, 0.94)';
  ctx.strokeStyle = '#E879F9';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-m * 0.62, -m * 0.96);
  ctx.lineTo(-m * 0.26, -m * 0.56);
  ctx.lineTo(0, -m * 0.62);
  ctx.lineTo(m * 0.26, -m * 0.56);
  ctx.lineTo(m * 0.62, -m * 0.96);
  ctx.lineTo(m * 0.78, -m * 0.14);
  ctx.lineTo(m * 0.66, m * 0.28);
  ctx.lineTo(m * 0.34, m * 0.66);
  ctx.lineTo(0, m * 0.84);
  ctx.lineTo(-m * 0.34, m * 0.66);
  ctx.lineTo(-m * 0.66, m * 0.28);
  ctx.lineTo(-m * 0.78, -m * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Vibranium Cheek Seams
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, -m * 0.60);
  ctx.lineTo(0, m * 0.80);
  ctx.moveTo(-m * 0.64, 0);
  ctx.lineTo(-m * 0.16, m * 0.24);
  ctx.moveTo(m * 0.64, 0);
  ctx.lineTo(m * 0.16, m * 0.24);
  ctx.stroke();

  // Glowing Golden-White Predator Eyes
  ctx.shadowColor = '#FACC15';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#FEF08A';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * m * 0.14, -m * 0.02);
    ctx.lineTo(side * m * 0.56, -m * 0.24);
    ctx.lineTo(side * m * 0.46, m * 0.06);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 6. HARRY POTTER — DEATHLY HALLOWS + GOLDEN SNITCH + PATRONUS + GREAT HALL CANDLES
// ----------------------------------------------------------------------------
function drawHarryPotterEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const baseR = Math.min(width, height) * 0.245 * scale;
  const t = reducedMotion ? 0.5 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Enchanted Great Hall starry ceiling + twinkling constellations
  for (let i = 0; i < 42; i++) {
    const sx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const sy = ((Math.sin(i * 78.233) * 19341.213) % 1 + 1) % 1;
    const px = sx * width;
    const py = sy * height * 0.88;
    const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(t * (2.2 + (i % 5) * 0.7) + i * 1.4));
    const starR = 1.0 + (i % 3) * 0.9;
    ctx.fillStyle = i % 4 === 0 ? `rgba(125, 211, 252, ${twinkle * 0.85})` : `rgba(254, 243, 199, ${twinkle * 0.8})`;
    ctx.beginPath();
    ctx.arc(px, py, starR, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Floating Hogwarts Great Hall Candles (drifting warmly in background)
  for (let i = 0; i < 12; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const band = Math.floor(i / 2);
    const candleX = cx + side * (baseR * (1.28 + band * 0.34) + Math.sin(t * 0.9 + i) * 12);
    const candleY = cy - baseR * 0.72 + (band % 3) * baseR * 0.52 + Math.sin(t * 1.6 + i * 1.3) * 14;
    if (candleX < 18 || candleX > width - 18) continue;

    // Warm candlelight aura
    const flameGrad = ctx.createRadialGradient(candleX, candleY - 12, 1, candleX, candleY - 12, 26);
    flameGrad.addColorStop(0, 'rgba(254, 243, 199, 0.85)');
    flameGrad.addColorStop(0.35, 'rgba(251, 191, 36, 0.38)');
    flameGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.arc(candleX, candleY - 12, 26, 0, Math.PI * 2);
    ctx.fill();

    // Wax taper body
    ctx.fillStyle = 'rgba(254, 249, 231, 0.76)';
    ctx.fillRect(candleX - 3, candleY - 4, 6, 22);
    // Flickering teardrop flame
    const flicker = Math.sin(t * 14 + i * 2.1) * 1.8;
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(candleX, candleY - 18 + flicker * 0.4);
    ctx.quadraticCurveTo(candleX + 4.5, candleY - 9, candleX, candleY - 5);
    ctx.quadraticCurveTo(candleX - 4.5, candleY - 9, candleX, candleY - 18 + flicker * 0.4);
    ctx.fill();
  }

  // 3. Swirling Expecto Patronum ethereal silver-blue mist ribbons
  ctx.save();
  ctx.translate(cx, cy);
  for (let ribbon = 0; ribbon < 3; ribbon++) {
    ctx.beginPath();
    const phase = t * (1.5 + ribbon * 0.35) + ribbon * 2.1;
    for (let s = 0; s <= 48; s++) {
      const u = s / 48;
      const a = u * Math.PI * 2 + phase;
      const rx = baseR * (1.25 + ribbon * 0.16) * Math.cos(a);
      const ry = baseR * (0.64 + ribbon * 0.12) * Math.sin(a * 1.5 + ribbon);
      if (s === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.strokeStyle = ribbon === 0 ? 'rgba(186, 230, 253, 0.58)' : 'rgba(125, 211, 252, 0.32)';
    ctx.lineWidth = ribbon === 0 ? 3.2 : 1.8;
    ctx.shadowColor = '#7DD3FC';
    ctx.shadowBlur = 18;
    ctx.stroke();
  }
  ctx.restore();

  // 4. Outer Celestial Zodiac & Hogwarts Rune Circle
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.28);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([14, 8, 3, 8]);
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // 12 zodiac star points around ring
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rx = Math.cos(a) * baseR * 1.18;
    const ry = Math.sin(a) * baseR * 1.18;
    ctx.fillStyle = i % 3 === 0 ? '#FEF3C7' : '#FBBF24';
    ctx.beginPath();
    ctx.arc(rx, ry, i % 3 === 0 ? 3.4 : 2.0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 5. Core Deathly Hallows Sacred Geometry (with progressive spell-casting glow)
  const hallows = computeDeathlyHallowsGeometry(cx, cy + baseR * 0.08, baseR * 0.92);
  const drawProg = reducedMotion ? 1 : Math.min(1, t * 2.2);

  // Soft Lumos ambient halo behind emblem
  const lumosGrad = ctx.createRadialGradient(
    hallows.stone.cx,
    hallows.stone.cy,
    baseR * 0.08,
    hallows.stone.cx,
    hallows.stone.cy,
    baseR * 1.15
  );
  lumosGrad.addColorStop(0, 'rgba(254, 243, 199, 0.46)');
  lumosGrad.addColorStop(0.45, 'rgba(251, 191, 36, 0.22)');
  lumosGrad.addColorStop(0.75, 'rgba(125, 211, 252, 0.12)');
  lumosGrad.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = lumosGrad;
  ctx.beginPath();
  ctx.arc(hallows.stone.cx, hallows.stone.cy, baseR * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Outer Cloak Triangle
  ctx.save();
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'round';
  ctx.shadowColor = '#FBBF24';
  ctx.shadowBlur = 24;
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = Math.max(4, baseR * 0.068);
  ctx.beginPath();
  ctx.moveTo(hallows.triangle[0].x, hallows.triangle[0].y);
  ctx.lineTo(hallows.triangle[1].x, hallows.triangle[1].y);
  ctx.lineTo(hallows.triangle[2].x, hallows.triangle[2].y);
  ctx.closePath();
  ctx.stroke();

  // Inner bright gold filament on triangle
  ctx.shadowBlur = 8;
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = Math.max(1.8, baseR * 0.022);
  ctx.stroke();

  // Resurrection Stone inscribed circle
  ctx.shadowColor = '#7DD3FC';
  ctx.shadowBlur = 20;
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = Math.max(3.6, baseR * 0.06);
  ctx.beginPath();
  ctx.arc(hallows.stone.cx, hallows.stone.cy, hallows.stone.radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * drawProg);
  ctx.stroke();

  // Elder Wand central luminous beam
  ctx.shadowColor = '#FFFFFF';
  ctx.shadowBlur = 26;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(4.2, baseR * 0.065);
  ctx.beginPath();
  ctx.moveTo(hallows.wand.x1, hallows.wand.y1);
  ctx.lineTo(hallows.wand.x2, hallows.wand.y1 + (hallows.wand.y2 - hallows.wand.y1) * drawProg);
  ctx.stroke();

  // Elder Wand decorative nodes
  for (let n = 0; n < 3; n++) {
    const ny = hallows.wand.y1 + (hallows.wand.y2 - hallows.wand.y1) * (0.28 + n * 0.24);
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.arc(cx, ny, Math.max(3, baseR * 0.042), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 6. Fluttering Golden Snitch hovering at the apex!
  const snitchX = hallows.snitchOrigin.x + Math.sin(t * 3.8) * baseR * 0.14;
  const snitchY = hallows.snitchOrigin.y + Math.cos(t * 5.2) * baseR * 0.06;
  const flap = Math.sin(t * 28) * 0.42;

  ctx.save();
  ctx.translate(snitchX, snitchY);
  // Left & Right filigree silver-gold wings
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-0.24 + flap);
    ctx.strokeStyle = '#FEF3C7';
    ctx.fillStyle = 'rgba(254, 243, 199, 0.28)';
    ctx.shadowColor = '#FBBF24';
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseR * 0.09, 0);
    ctx.quadraticCurveTo(baseR * 0.42, -baseR * 0.28, baseR * 0.72, -baseR * 0.12);
    ctx.quadraticCurveTo(baseR * 0.48, baseR * 0.04, baseR * 0.56, baseR * 0.08);
    ctx.quadraticCurveTo(baseR * 0.30, baseR * 0.08, baseR * 0.09, baseR * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  // Golden Snitch sphere
  const orbGrad = ctx.createRadialGradient(-3, -3, 1, 0, 0, baseR * 0.13);
  orbGrad.addColorStop(0, '#FFFFFF');
  orbGrad.addColorStop(0.35, '#FDE047');
  orbGrad.addColorStop(0.85, '#D97706');
  orbGrad.addColorStop(1, '#78350F');
  ctx.shadowColor = '#FBBF24';
  ctx.shadowBlur = 22;
  ctx.fillStyle = orbGrad;
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7. Lumos Maxima 4-point star flare at Elder Wand tip
  const flarePulse = 0.75 + 0.35 * Math.sin(t * 10);
  const flareR = baseR * 0.28 * flarePulse;
  ctx.save();
  ctx.translate(hallows.wand.x1, hallows.wand.y1);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = '#7DD3FC';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rad = i % 2 === 0 ? flareR : flareR * 0.16;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 7. THE FLASH — SPEED FORCE CREST + KINETIC LIGHTNING BOLTS + MACH STREAKS
// ----------------------------------------------------------------------------
function drawFlashEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const baseR = Math.min(width, height) * 0.23 * scale;
  const t = reducedMotion ? 0.4 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Diagonal hyper-velocity Speed Force streaks across viewport
  ctx.save();
  for (let i = 0; i < 20; i++) {
    const lane = ((i * 0.137 + t * (1.8 + (i % 4) * 0.45)) % 1.4) - 0.2;
    const sx = lane * width;
    const sy = ((i * 61.3) % height);
    const len = 90 + (i % 5) * 48;
    const streakGrad = ctx.createLinearGradient(sx - len, sy + len * 0.18, sx, sy);
    streakGrad.addColorStop(0, 'rgba(255, 59, 48, 0)');
    streakGrad.addColorStop(0.65, i % 2 === 0 ? 'rgba(253, 224, 71, 0.55)' : 'rgba(255, 59, 48, 0.48)');
    streakGrad.addColorStop(1, 'rgba(255, 255, 255, 0.82)');
    ctx.strokeStyle = streakGrad;
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(sx - len, sy + len * 0.18);
    ctx.lineTo(sx, sy);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Crimson Speed Force aura + afterimage echo rings
  for (let echo = 2; echo >= 0; echo--) {
    const echoOff = echo * 14 * Math.sin(t * 9 + echo);
    const r = baseR * (1.16 + echo * 0.14);
    ctx.strokeStyle = echo === 0 ? 'rgba(253, 224, 71, 0.85)' : 'rgba(255, 59, 48, 0.36)';
    ctx.lineWidth = echo === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.arc(cx - echoOff, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 3. Iconic White-Gold Flash Crest Medallion
  const discGrad = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR);
  discGrad.addColorStop(0, '#FFFFFF');
  discGrad.addColorStop(0.76, '#FEFCE8');
  discGrad.addColorStop(0.92, '#FDE047');
  discGrad.addColorStop(1, '#DC2626');
  ctx.save();
  ctx.shadowColor = '#FDE047';
  ctx.shadowBlur = 32;
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 0.92, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = Math.max(6, baseR * 0.09);
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  ctx.restore();

  // 4. Crackling Speed Force Electric Arcs jumping around the crest
  ctx.save();
  ctx.shadowColor = '#FDE047';
  ctx.shadowBlur = 18;
  for (let b = 0; b < 6; b++) {
    const startA = (b / 6) * Math.PI * 2 + t * 4.5;
    ctx.beginPath();
    for (let seg = 0; seg <= 6; seg++) {
      const a = startA + seg * 0.22;
      const jitter = (Math.sin(t * 42 + b * 7 + seg * 11) * 14);
      const rad = baseR * (1.02 + (seg % 2) * 0.18) + jitter;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (seg === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = b % 2 === 0 ? '#FEF08A' : '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  ctx.restore();

  // 5. Bold Iconic Speed Force Lightning Bolt cutting through the medallion
  const bolt = computeLightningBoltPath(cx, cy, baseR * 1.06);
  ctx.save();
  ctx.shadowColor = '#FF3B30';
  ctx.shadowBlur = 28;
  const boltGrad = ctx.createLinearGradient(cx, cy - baseR * 1.1, cx, cy + baseR * 1.1);
  boltGrad.addColorStop(0, '#FFFFFF');
  boltGrad.addColorStop(0.28, '#FEF08A');
  boltGrad.addColorStop(0.72, '#F59E0B');
  boltGrad.addColorStop(1, '#DC2626');
  ctx.fillStyle = boltGrad;
  ctx.strokeStyle = '#991B1B';
  ctx.lineWidth = Math.max(3, baseR * 0.045);
  ctx.beginPath();
  bolt.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 8. BATMAN — GOTHAM BAT-SIGNAL SEARCHLIGHT + BAT-EMBLEM + TACTICAL SONAR
// ----------------------------------------------------------------------------
function drawBatmanEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const baseR = Math.min(width, height) * 0.25 * scale;
  const t = reducedMotion ? 0.4 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Diagonal Gotham Bat-Signal Searchlight Beam cutting through night mist
  const sway = Math.sin(t * 2.1) * width * 0.04;
  ctx.save();
  const beamGrad = ctx.createLinearGradient(cx - width * 0.34, height, cx + sway, cy - baseR * 0.5);
  beamGrad.addColorStop(0, 'rgba(234, 179, 8, 0.36)');
  beamGrad.addColorStop(0.55, 'rgba(250, 204, 21, 0.16)');
  beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0.03)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(cx - width * 0.38, height);
  ctx.lineTo(cx - width * 0.22, height);
  ctx.lineTo(cx + baseR * 1.15 + sway, cy - baseR * 0.45);
  ctx.lineTo(cx - baseR * 1.15 + sway, cy - baseR * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. Gotham Rain Streaks
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 28; i++) {
    const rx = ((i * 53.7 + t * 90) % width);
    const ry = ((i * 89.3 + t * 480) % height);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 26);
    ctx.stroke();
  }

  // 3. Expanding Ultrasonic Bat-Sonar Concentric Radar Rings
  for (let i = 0; i < 3; i++) {
    const p = ((t * 0.9 + i * 0.33) % 1);
    const sonarR = baseR * (0.8 + p * 1.35);
    ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - p) * 0.48})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, sonarR, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 4. Illuminated Bat-Signal Amber Searchlight Oval Disc
  ctx.save();
  ctx.shadowColor = '#EAB308';
  ctx.shadowBlur = 38;
  const sigGrad = ctx.createRadialGradient(cx, cy, baseR * 0.1, cx, cy, baseR * 1.12);
  sigGrad.addColorStop(0, '#FEF9C3');
  sigGrad.addColorStop(0.55, '#FACC15');
  sigGrad.addColorStop(0.88, '#CA8A04');
  sigGrad.addColorStop(1, 'rgba(161, 98, 7, 0.2)');
  ctx.fillStyle = sigGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, baseR * 1.16, baseR * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // 5. Razor-Sharp Geometric Bat-Emblem Silhouette
  const batPts = computeBatEmblemSilhouette(cx, cy, baseR * 0.96);
  ctx.save();
  ctx.fillStyle = '#09090B';
  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 2.2;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  batPts.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tactical cyan sonar crosshair sweep across the emblem
  const scanX = cx + Math.sin(t * 3.4) * baseR * 0.9;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(scanX, cy - baseR * 0.68);
  ctx.lineTo(scanX, cy + baseR * 0.68);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 9. THOR — STORMBREAKER / MJOLNIR + 9-REALM BIFROST SPECTRUM + THUNDERBOLTS
// ----------------------------------------------------------------------------
function drawThorEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const baseR = Math.min(width, height) * 0.24 * scale;
  const t = reducedMotion ? 0.4 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Spinning 9-Realm Bifrost Prismatic Rays
  const beams = computeBifrostBeams(cx, cy, baseR * 1.15, 9);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.55);
  ctx.translate(-cx, -cy);
  for (const beam of beams) {
    const bg = ctx.createLinearGradient(beam.innerX, beam.innerY, beam.outerX, beam.outerY);
    bg.addColorStop(0, beam.color);
    bg.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.strokeStyle = bg;
    ctx.lineWidth = Math.max(5, baseR * 0.085);
    ctx.globalAlpha = alpha * 0.46;
    ctx.beginPath();
    ctx.moveTo(beam.innerX, beam.innerY);
    ctx.lineTo(beam.outerX, beam.outerY);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Asgardian Rune Compass Ring
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-t * 0.38);
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.62)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.06, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 3. Forked Asgardian Thunderbolts radiating outward
  ctx.save();
  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 20;
  for (let b = 0; b < 8; b++) {
    const baseAngle = (b / 8) * Math.PI * 2 + Math.floor(t * 8) * 0.17;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    let px = cx;
    let py = cy;
    for (let s = 1; s <= 5; s++) {
      const dist = baseR * (0.28 * s);
      const jitter = Math.sin(t * 38 + b * 9 + s * 5) * 18;
      const perp = baseAngle + Math.PI / 2;
      px = cx + Math.cos(baseAngle) * dist + Math.cos(perp) * jitter;
      py = cy + Math.sin(baseAngle) * dist + Math.sin(perp) * jitter;
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = b % 2 === 0 ? '#FFFFFF' : '#7DD3FC';
    ctx.lineWidth = b % 2 === 0 ? 2.6 : 1.6;
    ctx.stroke();
  }
  ctx.restore();

  // 4. Forged Uru Metal Mjolnir / Stormbreaker Hammer Silhouette
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.14 + Math.sin(t * 3) * 0.04);

  // Handle wrapped in Asgardian leather
  ctx.fillStyle = '#78350F';
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 2;
  ctx.fillRect(-baseR * 0.085, baseR * 0.06, baseR * 0.17, baseR * 0.82);
  ctx.strokeRect(-baseR * 0.085, baseR * 0.06, baseR * 0.17, baseR * 0.82);
  // Pommel ring
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(0, baseR * 0.92, baseR * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Beveled Uru Hammer Head
  const headW = baseR * 0.98;
  const headH = baseR * 0.54;
  const headY = -baseR * 0.46;
  const headGrad = ctx.createLinearGradient(-headW * 0.5, headY, headW * 0.5, headY + headH);
  headGrad.addColorStop(0, '#E2E8F0');
  headGrad.addColorStop(0.45, '#64748B');
  headGrad.addColorStop(1, '#1E293B');

  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 30;
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = '#BAE6FD';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-headW * 0.42, headY);
  ctx.lineTo(headW * 0.42, headY);
  ctx.lineTo(headW * 0.52, headY + headH * 0.22);
  ctx.lineTo(headW * 0.52, headY + headH * 0.78);
  ctx.lineTo(headW * 0.42, headY + headH);
  ctx.lineTo(-headW * 0.42, headY + headH);
  ctx.lineTo(-headW * 0.52, headY + headH * 0.78);
  ctx.lineTo(-headW * 0.52, headY + headH * 0.22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing Odinforce Nordic Triquetra Rune engraved on hammer face
  ctx.strokeStyle = '#E0F2FE';
  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 18;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, headY + headH * 0.18);
  ctx.lineTo(headW * 0.16, headY + headH * 0.72);
  ctx.lineTo(-headW * 0.16, headY + headH * 0.72);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 10. SUPERMAN — HOUSE OF EL CREST + FORTRESS CRYSTALS + YELLOW SUN CORONA
// ----------------------------------------------------------------------------
function drawSupermanEmblem(ctx, width, height, animT, scale, alpha, reducedMotion) {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const baseR = Math.min(width, height) * 0.25 * scale;
  const t = reducedMotion ? 0.4 : animT;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Yellow Sun Radiant Solar Corona Rays
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.24);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rayLen = baseR * (i % 2 === 0 ? 1.85 : 1.38);
    const rg = ctx.createLinearGradient(0, 0, Math.cos(a) * rayLen, Math.sin(a) * rayLen);
    rg.addColorStop(0, 'rgba(250, 204, 21, 0.44)');
    rg.addColorStop(0.55, 'rgba(250, 204, 21, 0.14)');
    rg.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = i % 2 === 0 ? 12 : 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * rayLen, Math.sin(a) * rayLen);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Fortress of Solitude Translucent Ice Crystal Spires rising from below
  ctx.save();
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const xBase = cx + i * baseR * 0.52;
    const spireH = baseR * (1.15 - Math.abs(i) * 0.16);
    const tilt = i * 0.14;
    ctx.save();
    ctx.translate(xBase, cy + baseR * 0.95);
    ctx.rotate(tilt);
    const cGrad = ctx.createLinearGradient(0, -spireH, 0, 0);
    cGrad.addColorStop(0, 'rgba(224, 242, 254, 0.42)');
    cGrad.addColorStop(0.5, 'rgba(96, 165, 250, 0.22)');
    cGrad.addColorStop(1, 'rgba(30, 58, 138, 0.04)');
    ctx.fillStyle = cGrad;
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -spireH);
    ctx.lineTo(baseR * 0.14, -spireH * 0.25);
    ctx.lineTo(baseR * 0.08, 0);
    ctx.lineTo(-baseR * 0.08, 0);
    ctx.lineTo(-baseR * 0.14, -spireH * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 3. House of El Pentagonal Kryptonian Diamond Crest
  const crest = computeHouseOfElCrest(cx, cy, baseR);

  // Outer crimson bevel shield
  ctx.save();
  ctx.shadowColor = '#FACC15';
  ctx.shadowBlur = 32;
  const shieldGrad = ctx.createLinearGradient(cx, cy - baseR * 0.7, cx, cy + baseR * 0.9);
  shieldGrad.addColorStop(0, '#EF4444');
  shieldGrad.addColorStop(0.55, '#DC2626');
  shieldGrad.addColorStop(1, '#991B1B');
  ctx.fillStyle = shieldGrad;
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 4;
  ctx.beginPath();
  crest.outer.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner yellow-sun golden plate
  const goldGrad = ctx.createRadialGradient(cx, cy - baseR * 0.12, baseR * 0.06, cx, cy, baseR * 0.82);
  goldGrad.addColorStop(0, '#FEF9C3');
  goldGrad.addColorStop(0.55, '#FACC15');
  goldGrad.addColorStop(1, '#CA8A04');
  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  crest.inner.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fill();

  // Sculpted Crimson S-Ribbon Emblem inside the golden plate
  ctx.shadowColor = '#DC2626';
  ctx.shadowBlur = 10;
  ctx.strokeStyle = '#DC2626';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(12, baseR * 0.21);
  ctx.beginPath();
  ctx.moveTo(cx + baseR * 0.42, cy - baseR * 0.36);
  ctx.bezierCurveTo(
    cx - baseR * 0.48, cy - baseR * 0.44,
    cx - baseR * 0.46, cy - baseR * 0.04,
    cx + baseR * 0.02, cy + baseR * 0.04
  );
  ctx.bezierCurveTo(
    cx + baseR * 0.50, cy + baseR * 0.12,
    cx + baseR * 0.44, cy + baseR * 0.46,
    cx - baseR * 0.16, cy + baseR * 0.56
  );
  ctx.stroke();

  // Metallic highlight specular sweep across crest
  const sweepX = cx + Math.sin(t * 2.8) * baseR * 0.7;
  ctx.globalCompositeOperation = 'source-atop';
  const specGrad = ctx.createLinearGradient(sweepX - 36, cy - baseR, sweepX + 36, cy + baseR);
  specGrad.addColorStop(0, 'rgba(255,255,255,0)');
  specGrad.addColorStop(0.5, 'rgba(255,255,255,0.45)');
  specGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = specGrad;
  ctx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 2);
  ctx.restore();

  ctx.restore();
}

export function renderThemeEmblemFrame(ctx, themeId, width, height, animT, scale = 1, alpha = 1, reducedMotion = false) {
  const id = normalizeThemeEmblemId(themeId);
  if (id === 'IRON_MAN') {
    drawIronManEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'SPIDER_MAN') {
    drawSpiderManEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'CYBERPUNK') {
    drawCyberpunkEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'DOCTOR_STRANGE') {
    drawDoctorStrangeEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'HARRY_POTTER') {
    drawHarryPotterEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'FLASH') {
    drawFlashEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'BATMAN') {
    drawBatmanEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'THOR') {
    drawThorEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else if (id === 'SUPERMAN') {
    drawSupermanEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  } else {
    drawBlackPantherEmblem(ctx, width, height, animT, scale, alpha, reducedMotion);
  }
}

// ============================================================================
// BROWSER OVERLAY CONTROLLER
// ============================================================================

export function mountThemeEmblemOverlay(options = {}) {
  const overlay = document.getElementById(options.overlayId || 'theme-emblem-overlay');
  const canvas = document.getElementById(options.canvasId || 'theme-emblem-canvas');
  const ring = document.getElementById(options.ringId || 'theme-emblem-iris-ring');
  const titleEl = document.getElementById('theme-emblem-title');
  const subtitleEl = document.getElementById('theme-emblem-subtitle');
  const tagEl = document.getElementById('theme-emblem-tag');

  if (!overlay || !canvas) return null;

  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  let rafId = 0;
  let dismissTimer = 0;
  let activeSpec = null;
  let startMs = 0;
  let exitTriggered = false;
  let sparks = [];
  let shockwaves = [];

  function spawnSparks(cx, cy, colors, count = 44, style = 'plasma') {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = style === 'lightning'
        ? 5.2 + Math.random() * 11.5
        : style === 'stardust'
          ? 1.4 + Math.random() * 5.2
          : 2.4 + Math.random() * 8.4;
      sparks.push({
        x: cx + (Math.random() - 0.5) * 44,
        y: cy + (Math.random() - 0.5) * 44,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd + (style === 'stardust' ? -1.4 : 0),
        size: style === 'stardust' ? 2.4 + Math.random() * 3.8 : 1.8 + Math.random() * 3.0,
        alpha: 0.95,
        decay: style === 'stardust' ? 0.011 + Math.random() * 0.011 : 0.016 + Math.random() * 0.016,
        color: colors[i % colors.length],
        style,
        rot: Math.random() * Math.PI * 2,
      });
    }
  }

  function spawnShockwave(cx, cy, color) {
    if (reducedMotion) return;
    shockwaves.push({ x: cx, y: cy, color, bornMs: performance.now(), durationMs: 620 });
  }

  function playThemeChord(spec) {
    if (!spec || !spec.chordHz) return;
    if (typeof window.playBeep !== 'function') return;
    // Respect app's soundEnabled flag if exposed
    if (window.soundEnabled === false) return;
    try {
      spec.chordHz.forEach((hz, idx) => {
        setTimeout(() => {
          try {
            window.playBeep(hz, 0.09);
          } catch {}
        }, idx * 55);
      });
    } catch {}
  }

  function dismiss() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = 0;
    }
    activeSpec = null;
    exitTriggered = false;
    sparks = [];
    shockwaves = [];
    overlay.classList.remove('is-active', 'is-exiting');
    overlay.style.setProperty('--emblem-iris-r', '0%');
    overlay.hidden = true;
    if (ring) {
      ring.classList.remove('is-active');
    }
  }

  function stepFrame(nowArg) {
    if (!activeSpec) {
      rafId = 0;
      return;
    }
    const nowMs = typeof nowArg === 'number' ? Math.max(nowArg, performance.now()) : performance.now();
    const elapsed = Math.max(0, nowMs - startMs);
    const holdMs = reducedMotion ? 460 : activeSpec.holdMs;
    const exitMs = reducedMotion ? 220 : activeSpec.exitMs;
    const tl = computeEmblemTimeline(elapsed, holdMs, exitMs);

    if (tl.phase === 'done') {
      dismiss();
      return;
    }

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const tw = Math.round(w * dpr);
    const th = Math.round(h * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const animT = elapsed * 0.001;
      renderThemeEmblemFrame(ctx, activeSpec.id, w, h, animT, tl.emblemScale, tl.alpha, reducedMotion);

      // Shockwaves
      ctx.save();
      ctx.shadowBlur = 0;
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        const p = Math.max(0, (nowMs - sw.bornMs) / sw.durationMs);
        if (p >= 1) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = (1 - p) * 0.85 * tl.alpha;
        ctx.lineWidth = 4 * (1 - p) + 1;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, Math.max(1, 40 + p * Math.min(w, h) * 0.56), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Theme-specific Sparks (60 FPS without per-particle shadowBlur)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        if (sp.style === 'stardust') {
          sp.vy -= 0.04;
          sp.vx *= 0.982;
          sp.rot += 0.08;
        } else {
          sp.vx *= 0.962;
          sp.vy *= 0.962;
        }
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        const a = sp.alpha * tl.alpha;
        ctx.fillStyle = sp.color;
        ctx.strokeStyle = sp.color;
        if (sp.style === 'stardust') {
          // 4-point Hogwarts twinkling star sparkle
          const r = sp.size * 2.1;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.moveTo(sp.x, sp.y - r);
          ctx.lineTo(sp.x + r * 0.28, sp.y - r * 0.28);
          ctx.lineTo(sp.x + r, sp.y);
          ctx.lineTo(sp.x + r * 0.28, sp.y + r * 0.28);
          ctx.lineTo(sp.x, sp.y + r);
          ctx.lineTo(sp.x - r * 0.28, sp.y + r * 0.28);
          ctx.lineTo(sp.x - r, sp.y);
          ctx.lineTo(sp.x - r * 0.28, sp.y - r * 0.28);
          ctx.closePath();
          ctx.fill();
        } else if (sp.style === 'lightning' || sp.style === 'bifrost') {
          // Kinetic lightning streak
          ctx.globalAlpha = a;
          ctx.lineWidth = Math.max(1.4, sp.size * 0.65);
          ctx.beginPath();
          ctx.moveTo(sp.x, sp.y);
          ctx.lineTo(sp.x - sp.vx * 2.4, sp.y - sp.vy * 2.4);
          ctx.stroke();
        } else if (sp.style === 'crystal' || sp.style === 'sonar') {
          // Crisp Kryptonian diamond shard / tactical sonar pip
          const r = sp.size * 1.4;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.moveTo(sp.x, sp.y - r);
          ctx.lineTo(sp.x + r * 0.72, sp.y);
          ctx.lineTo(sp.x, sp.y + r);
          ctx.lineTo(sp.x - r * 0.72, sp.y);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.globalAlpha = a * 0.28;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (tl.phase === 'exit') {
      if (!exitTriggered) {
        exitTriggered = true;
        overlay.classList.add('is-exiting');
        spawnShockwave(w * 0.5, h * 0.44, activeSpec.accent);
        spawnSparks(w * 0.5, h * 0.44, activeSpec.sparkColors, 34, activeSpec.sparkStyle);
        if (ring && !reducedMotion) {
          ring.style.borderColor = activeSpec.ringBorder;
          ring.style.boxShadow = activeSpec.ringGlow;
          ring.classList.remove('is-active');
          void ring.offsetWidth;
          ring.classList.add('is-active');
        }
      }
      if (!reducedMotion) {
        overlay.style.setProperty('--emblem-iris-r', `${tl.irisRadiusPct}%`);
      }
    }

    rafId = requestAnimationFrame(stepFrame);
  }

  function play(themeId) {
    const spec = getThemeEmblemSpec(themeId);
    // Cancel any active showcase cleanly so rapid clicking feels instant
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = 0;
    }
    activeSpec = spec;
    startMs = performance.now();
    exitTriggered = false;
    sparks = [];
    shockwaves = [];

    overlay.dataset.themeId = spec.id;
    overlay.dataset.exitStyle = spec.exitStyle;
    overlay.style.background = spec.bgRadial;
    overlay.style.setProperty('--emblem-iris-r', '0%');
    overlay.style.setProperty('--emblem-accent', spec.accent);
    overlay.style.setProperty('--emblem-secondary', spec.secondary);
    overlay.hidden = false;
    overlay.classList.remove('is-exiting');
    void overlay.offsetWidth;
    overlay.classList.add('is-active');

    if (titleEl) {
      titleEl.textContent = spec.title;
      titleEl.style.textShadow = `0 0 28px ${spec.accent}`;
    }
    if (subtitleEl) {
      subtitleEl.textContent = spec.subtitle;
      subtitleEl.style.color = spec.core;
    }
    if (tagEl) {
      tagEl.textContent = spec.tag;
      tagEl.style.borderColor = spec.accent;
      tagEl.style.color = spec.accent;
    }
    if (ring) {
      ring.classList.remove('is-active');
    }

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    spawnShockwave(w * 0.5, h * 0.44, spec.accent);
    spawnSparks(w * 0.5, h * 0.44, spec.sparkColors, 48, spec.sparkStyle);
    playThemeChord(spec);

    // Wall-clock failsafe guarantees auto-dismiss strictly within 1-2 seconds even under CPU throttling
    const totalMs = (reducedMotion ? 680 : spec.holdMs + spec.exitMs);
    dismissTimer = setTimeout(() => {
      if (activeSpec === spec) dismiss();
    }, totalMs + 140);

    // Paint initial frame synchronously so the emblem is immediately visible with zero blank frame
    stepFrame(startMs + 60);
    return spec;
  }

  overlay.addEventListener('click', dismiss);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeSpec) {
      dismiss();
    }
  });

  return {
    play,
    dismiss,
    getActiveThemeId: () => (activeSpec ? activeSpec.id : null),
  };
}
