/**
 * SSJ HoloMotion — Simultaneous 10-Finger Constellation Mesh Engine
 *
 * Extracts up to 10 simultaneous fingertips (5 Left + 5 Right) from MediaPipe
 * HandLandmarker, multi-touch Pointer Events, or organic 10-finger demo kinematics,
 * computes the complete inter-finger K_n constellation graph (up to 45 links),
 * and renders the high-contrast midnight-cobalt glowing orb & vector web.
 */

export const FINGER_TIP_INDICES = [4, 8, 12, 16, 20];
export const FINGER_NAMES = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];

export const FINGER_COLORS = [
  '#38BDF8', // L-Thumb  — Sky Cyan
  '#F472B6', // L-Index  — Neon Coral Pink
  '#FBBF24', // L-Middle — Warm Amber Gold
  '#A78BFA', // L-Ring   — Electric Violet
  '#34D399', // L-Pinky  — Mint Emerald
  '#FB7185', // R-Thumb  — Hot Rose
  '#60A5FA', // R-Index  — Cobalt Ice
  '#FACC15', // R-Middle — Solar Gold
  '#C084FC', // R-Ring   — Orchid Purple
  '#2DD4BF', // R-Pinky  — Aqua Teal
];

/**
 * Extracts up to 10 simultaneous fingertip nodes from MediaPipe dual-hand landmarks.
 *
 * @param {Array<{ landmarks: Array<{x:number,y:number,z?:number}>, handType?: string }>} hands
 * @param {number} width
 * @param {number} height
 * @param {{ mirrored?: boolean }} [opts]
 */
export function extractFingertipNodes(hands, width, height, { mirrored = true } = {}) {
  if (!Array.isArray(hands) || hands.length === 0) return [];
  const nodes = [];

  for (let hIdx = 0; hIdx < Math.min(2, hands.length); hIdx++) {
    const entry = hands[hIdx];
    const lms = entry?.landmarks || entry;
    if (!Array.isArray(lms) || lms.length < 21) continue;

    const handLabel = entry?.handType || (hIdx === 0 ? 'LEFT' : 'RIGHT');
    const colorOffset = handLabel === 'RIGHT' ? 5 : 0;

    for (let fIdx = 0; fIdx < FINGER_TIP_INDICES.length; fIdx++) {
      const lm = lms[FINGER_TIP_INDICES[fIdx]];
      if (!lm) continue;
      const nx = mirrored ? 1 - lm.x : lm.x;
      const ny = lm.y;
      nodes.push({
        id: `${handLabel}-${fIdx}`,
        hand: handLabel,
        fingerIdx: fIdx,
        label: `${handLabel[0]}·${FINGER_NAMES[fIdx]}`,
        color: FINGER_COLORS[(colorOffset + fIdx) % FINGER_COLORS.length],
        x: Math.max(0, Math.min(width, nx * width)),
        y: Math.max(0, Math.min(height, ny * height)),
        z: typeof lm.z === 'number' ? lm.z : 0,
      });
    }
  }
  return nodes;
}

/**
 * Applies low-latency exponential smoothing to fingertip coordinates per node ID.
 */
export function smoothFingerNodes(prevMap, rawNodes, alpha = 0.45) {
  const nextMap = new Map();
  const smoothed = [];
  const a = Math.max(0.05, Math.min(1, alpha));

  for (const node of rawNodes) {
    const prev = prevMap ? prevMap.get(node.id) : null;
    const sx = prev ? prev.x + (node.x - prev.x) * a : node.x;
    const sy = prev ? prev.y + (node.y - prev.y) * a : node.y;
    const out = { ...node, x: sx, y: sy };
    nextMap.set(node.id, out);
    smoothed.push(out);
  }
  return { nodes: smoothed, stateMap: nextMap };
}

/**
 * Computes the inter-finger constellation edges.
 * - 'complete': K_n complete graph (n*(n-1)/2 edges — 5 fingers = 10, 10 fingers = 45)
 * - 'cross'   : intra-hand perimeter + all cross-hand connections
 * - 'nearest' : connects each node to its 3 closest neighbors
 */
export function computeConstellationEdges(nodes, mode = 'complete') {
  const count = Array.isArray(nodes) ? nodes.length : 0;
  if (count < 2) return [];

  const edges = [];
  if (mode === 'nearest') {
    const seen = new Set();
    for (let i = 0; i < count; i++) {
      const dists = [];
      for (let j = 0; j < count; j++) {
        if (i === j) continue;
        const dist = Math.hypot(nodes[j].x - nodes[i].x, nodes[j].y - nodes[i].y);
        dists.push({ j, dist });
      }
      dists.sort((a, b) => a.dist - b.dist);
      for (let k = 0; k < Math.min(3, dists.length); k++) {
        const a = Math.min(i, dists[k].j);
        const b = Math.max(i, dists[k].j);
        const key = `${a}-${b}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges.push({
          a,
          b,
          from: nodes[a],
          to: nodes[b],
          dist: dists[k].dist,
          sameHand: nodes[a].hand === nodes[b].hand,
        });
      }
    }
    return edges;
  }

  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const sameHand = nodes[i].hand === nodes[j].hand;
      if (mode === 'cross' && sameHand) {
        const diff = Math.abs((nodes[i].fingerIdx ?? i) - (nodes[j].fingerIdx ?? j));
        if (diff !== 1 && diff !== 4) continue;
      }
      const dist = Math.hypot(nodes[j].x - nodes[i].x, nodes[j].y - nodes[i].y);
      edges.push({
        a: i,
        b: j,
        from: nodes[i],
        to: nodes[j],
        dist,
        sameHand,
      });
    }
  }
  return edges;
}

/**
 * Generates an organic dual-hand 10-finger spread (5 Left + 5 Right) that
 * breathes naturally and subtly follows a live pointer for instant preview delight.
 */
export function generateDemoTenFingers(t, width, height, pointerPos = null) {
  const minDim = Math.min(width, height);
  const spread = minDim * 0.21;
  const pullX = pointerPos ? (pointerPos.x / Math.max(1, width) - 0.5) * minDim * 0.14 : 0;
  const pullY = pointerPos ? (pointerPos.y / Math.max(1, height) - 0.5) * minDim * 0.12 : 0;

  // Two open-hand fingertip arcs mirroring a real 10-finger dual-hand spread
  const leftCenter = {
    x: width * 0.34 + Math.sin(t * 0.85) * minDim * 0.045 + pullX * 0.7,
    y: height * 0.52 + Math.cos(t * 0.72) * minDim * 0.04 + pullY * 0.7,
  };
  const rightCenter = {
    x: width * 0.66 - Math.sin(t * 0.82 + 0.6) * minDim * 0.045 + pullX,
    y: height * 0.50 + Math.sin(t * 0.68 + 1.1) * minDim * 0.04 + pullY,
  };

  // Relative fingertip offsets for a realistic splayed hand
  const leftOffsets = [
    { dx: 0.72, dy: 0.62 },  // Thumb
    { dx: 0.56, dy: -0.68 }, // Index
    { dx: 0.06, dy: -0.92 }, // Middle
    { dx: -0.44, dy: -0.76 }, // Ring
    { dx: -0.86, dy: -0.34 }, // Pinky
  ];
  const rightOffsets = [
    { dx: -0.72, dy: 0.62 }, // Thumb
    { dx: -0.56, dy: -0.68 }, // Index
    { dx: -0.06, dy: -0.92 }, // Middle
    { dx: 0.44, dy: -0.76 }, // Ring
    { dx: 0.86, dy: -0.34 }, // Pinky
  ];

  const nodes = [];
  const handsSpec = [
    { hand: 'LEFT', center: leftCenter, offsets: leftOffsets, colorOffset: 0 },
    { hand: 'RIGHT', center: rightCenter, offsets: rightOffsets, colorOffset: 5 },
  ];

  for (const spec of handsSpec) {
    for (let f = 0; f < 5; f++) {
      const off = spec.offsets[f];
      const wobbleX = Math.sin(t * (1.4 + f * 0.23) + spec.colorOffset) * spread * 0.11;
      const wobbleY = Math.cos(t * (1.25 + f * 0.19) + spec.colorOffset) * spread * 0.11;
      nodes.push({
        id: `${spec.hand}-${f}`,
        hand: spec.hand,
        fingerIdx: f,
        label: `${spec.hand[0]}·${FINGER_NAMES[f]}`,
        color: FINGER_COLORS[spec.colorOffset + f],
        x: Math.max(36, Math.min(width - 36, spec.center.x + off.dx * spread + wobbleX)),
        y: Math.max(36, Math.min(height - 36, spec.center.y + off.dy * spread + wobbleY)),
        z: 0,
      });
    }
  }
  return nodes;
}

/**
 * Renders the full Kinetrion-style midnight-cobalt 10-finger constellation canvas.
 */
export function renderFingerMeshScene(
  ctx,
  width,
  height,
  nodes,
  edges,
  {
    t = 0,
    showDistances = false,
    showLabels = true,
    ghostVideo = null,
    mirrored = true,
    reducedMotion = false,
  } = {}
) {
  // 1. Deep Midnight-Cobalt Studio Backdrop (matching Kinetrion reference frames)
  const bg = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    Math.min(width, height) * 0.06,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  bg.addColorStop(0, '#182C5C');
  bg.addColorStop(0.55, '#0F1D3F');
  bg.addColorStop(1, '#081024');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Optional subtle ghost webcam underlay when live webcam tracking is active
  if (ghostVideo && ghostVideo.readyState >= 2) {
    ctx.save();
    ctx.globalAlpha = 0.24;
    if (mirrored) {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }
    const vw = ghostVideo.videoWidth || 640;
    const vh = ghostVideo.videoHeight || 480;
    const scale = Math.max(width / vw, height / vh);
    const dw = vw * scale;
    const dh = vh * scale;
    ctx.drawImage(ghostVideo, (width - dw) * 0.5, (height - dh) * 0.5, dw, dh);
    ctx.restore();
  }

  // Subtle calibration dot grid so space has tactile precision without visual noise
  ctx.save();
  ctx.fillStyle = 'rgba(148, 185, 255, 0.08)';
  const gridStep = 48;
  for (let gx = gridStep; gx < width; gx += gridStep) {
    for (let gy = gridStep; gy < height; gy += gridStep) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }
  ctx.restore();

  // 2. Luminous Inter-Finger Constellation Mesh Lines
  const maxRefDist = Math.hypot(width, height) * 0.72;
  ctx.save();
  ctx.lineCap = 'round';
  for (const e of edges) {
    const closeness = Math.max(0.18, 1 - e.dist / Math.max(1, maxRefDist));
    const alpha = Math.min(0.92, 0.28 + closeness * 0.62);

    // Subtle soft glow pass
    ctx.strokeStyle = e.sameHand
      ? `rgba(186, 224, 255, ${(alpha * 0.35).toFixed(2)})`
      : `rgba(147, 197, 253, ${(alpha * 0.28).toFixed(2)})`;
    ctx.lineWidth = e.sameHand ? 4.2 : 3.2;
    ctx.beginPath();
    ctx.moveTo(e.from.x, e.from.y);
    ctx.lineTo(e.to.x, e.to.y);
    ctx.stroke();

    // Crisp razor-sharp white-ice constellation vector
    ctx.strokeStyle = `rgba(235, 245, 255, ${alpha.toFixed(2)})`;
    ctx.lineWidth = e.sameHand ? 1.65 : 1.25;
    ctx.beginPath();
    ctx.moveTo(e.from.x, e.from.y);
    ctx.lineTo(e.to.x, e.to.y);
    ctx.stroke();

    if (showDistances && e.dist > 48) {
      const mx = (e.from.x + e.to.x) * 0.5;
      const my = (e.from.y + e.to.y) * 0.5;
      ctx.fillStyle = 'rgba(203, 226, 255, 0.75)';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(e.dist)}`, mx, my - 6);
    }
  }
  ctx.restore();

  // 3. Vibrant Color-Coded Glowing Fingertip Orbs
  const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 4.5) * 0.08;
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    ctx.save();
    ctx.translate(n.x, n.y);

    // Outer ambient bloom
    const outerR = 30 * pulse;
    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, outerR);
    halo.addColorStop(0, n.color);
    halo.addColorStop(0.42, `${n.color}66`);
    halo.addColorStop(1, `${n.color}00`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.fill();

    // Outer translucent precision ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.stroke();

    // Colored core sphere
    ctx.shadowColor = n.color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = n.color;
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    ctx.fill();

    // Crisp white specular core
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
    ctx.fill();

    if (showLabels && n.label) {
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(226, 240, 255, 0.88)';
      ctx.fillText(n.label, 0, 19);
    }

    ctx.restore();
  }
}
