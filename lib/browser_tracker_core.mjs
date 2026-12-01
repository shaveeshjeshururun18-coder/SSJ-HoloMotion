/**
 * Pure, framework-free browser hand-tracking & cursor pipeline math
 * matching SSJ HoloMotion's AirCommander/filter.py & gesture_detector.py:
 *  - Resolution-independent isotropic 2D One Euro Filter in normalized [0, 1] space
 *  - Smooth C1 VelocityCurve (micro-precision -> fast sweep)
 *  - 4-state constant-velocity KalmanPredictor2D with <=18ms lead & 140ms holdover
 *  - Exact 1:1 HUD-to-cursor ergonomic zone mapping
 *  - Palm-normalized gesture classifier with pre-pinch anchor stabilization,
 *    click-vs-drag state separation, zero-jump fist drag offset, and temporal debounce
 */

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function dist2D(a, b) {
  return Math.hypot((a.x ?? 0) - (b.x ?? 0), (a.y ?? 0) - (b.y ?? 0));
}

export class OneEuroFilter1D {
  constructor({ minCutoff = 1.4, beta = 18.0, dCutoff = 1.5 } = {}) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.dCutoff = dCutoff;
    this.xPrev = null;
    this.dxPrev = 0.0;
    this.tPrev = null;
  }

  static alpha(dt, cutoff) {
    const tau = 1.0 / (2.0 * Math.PI * Math.max(1e-4, cutoff));
    return 1.0 / (1.0 + tau / Math.max(1e-5, dt));
  }

  reset() {
    this.xPrev = null;
    this.dxPrev = 0.0;
    this.tPrev = null;
  }

  filter(x, tSec) {
    if (this.xPrev === null || this.tPrev === null) {
      this.xPrev = x;
      this.dxPrev = 0.0;
      this.tPrev = tSec;
      return x;
    }

    const dt = clamp(tSec - this.tPrev, 1e-4, 0.25);
    this.tPrev = tSec;

    const dx = (x - this.xPrev) / dt;
    const aD = OneEuroFilter1D.alpha(dt, this.dCutoff);
    const edx = aD * dx + (1.0 - aD) * this.dxPrev;
    this.dxPrev = edx;

    const cutoff = this.minCutoff + this.beta * Math.abs(edx);
    const a = OneEuroFilter1D.alpha(dt, cutoff);
    const xHat = a * x + (1.0 - a) * this.xPrev;
    this.xPrev = xHat;
    return xHat;
  }
}

export class PointFilter2D {
  constructor({ minCutoff = 1.4, beta = 18.0, dCutoff = 1.5, deadzone = 0.0009, aspectRatio = 16 / 9 } = {}) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.dCutoff = dCutoff;
    this.deadzone = deadzone;
    this.aspectRatio = aspectRatio;
    this.xPrev = null;
    this.yPrev = null;
    this.dxPrev = 0.0;
    this.dyPrev = 0.0;
    this.tPrev = null;
  }

  reset() {
    this.xPrev = null;
    this.yPrev = null;
    this.dxPrev = 0.0;
    this.dyPrev = 0.0;
    this.tPrev = null;
  }

  setParams({ minCutoff, beta, dCutoff, deadzone } = {}) {
    if (Number.isFinite(minCutoff)) this.minCutoff = clamp(minCutoff, 0.1, 5.0);
    if (Number.isFinite(beta)) this.beta = clamp(beta, 0.0, 50.0);
    if (Number.isFinite(dCutoff)) this.dCutoff = clamp(dCutoff, 0.5, 5.0);
    if (Number.isFinite(deadzone)) this.deadzone = clamp(deadzone, 0.0, 0.005);
  }

  filter(x, y, tSec) {
    if (this.xPrev === null || this.tPrev === null) {
      this.xPrev = x;
      this.yPrev = y;
      this.dxPrev = 0.0;
      this.dyPrev = 0.0;
      this.tPrev = tSec;
      return { x, y, vx: 0, vy: 0 };
    }

    const dt = clamp(tSec - this.tPrev, 1e-4, 0.25);
    this.tPrev = tSec;

    // Micro deadzone suppresses biological tremor while stationary
    const rawDist = Math.hypot((x - this.xPrev) * this.aspectRatio, y - this.yPrev);
    if (rawDist < this.deadzone) {
      this.dxPrev *= 0.6;
      this.dyPrev *= 0.6;
      return { x: this.xPrev, y: this.yPrev, vx: this.dxPrev, vy: this.dyPrev };
    }

    const dx = (x - this.xPrev) / dt;
    const dy = (y - this.yPrev) / dt;
    const aD = OneEuroFilter1D.alpha(dt, this.dCutoff);
    const edx = aD * dx + (1.0 - aD) * this.dxPrev;
    const edy = aD * dy + (1.0 - aD) * this.dyPrev;
    this.dxPrev = edx;
    this.dyPrev = edy;

    // Isotropic 2D speed magnitude prevents diagonal wobble
    const speed = Math.hypot(edx * this.aspectRatio, edy);
    const cutoff = this.minCutoff + this.beta * speed;
    const a = OneEuroFilter1D.alpha(dt, cutoff);

    const xHat = a * x + (1.0 - a) * this.xPrev;
    const yHat = a * y + (1.0 - a) * this.yPrev;
    this.xPrev = xHat;
    this.yPrev = yHat;
    return { x: xHat, y: yHat, vx: edx, vy: edy };
  }
}

export class VelocityCurve {
  constructor({ lowSpeed = 0.06, highSpeed = 0.85, minGain = 0.72, maxGain = 1.35 } = {}) {
    this.lowSpeed = lowSpeed;
    this.highSpeed = highSpeed;
    this.minGain = minGain;
    this.maxGain = maxGain;
  }

  gain(speed) {
    const t = clamp((speed - this.lowSpeed) / Math.max(1e-5, this.highSpeed - this.lowSpeed), 0, 1);
    const smooth = t * t * (3 - 2 * t); // C1 smoothstep
    return this.minGain + (this.maxGain - this.minGain) * smooth;
  }
}

export class KalmanPredictor2D {
  constructor({ maxLeadSec = 0.018, holdoverSec = 0.14 } = {}) {
    this.maxLeadSec = maxLeadSec;
    this.holdoverSec = holdoverSec;
    this.reset();
  }

  reset() {
    this.initialized = false;
    this.x = 0.5;
    this.y = 0.5;
    this.prevMeasX = 0.5;
    this.prevMeasY = 0.5;
    this.vx = 0.0;
    this.vy = 0.0;
    this.lastUpdateSec = 0.0;
  }

  update(measX, measY, tSec) {
    if (!this.initialized) {
      this.x = measX;
      this.y = measY;
      this.prevMeasX = measX;
      this.prevMeasY = measY;
      this.vx = 0.0;
      this.vy = 0.0;
      this.lastUpdateSec = tSec;
      this.initialized = true;
      return { x: this.x, y: this.y };
    }

    const dt = clamp(tSec - this.lastUpdateSec, 1e-4, 0.25);
    this.lastUpdateSec = tSec;

    const measVx = (measX - this.prevMeasX) / dt;
    const measVy = (measY - this.prevMeasY) / dt;
    this.prevMeasX = measX;
    this.prevMeasY = measY;

    const updateAxis = (pos, vel, meas, measVel) => {
      if (Math.abs(vel) > 0.12 && (measVel * vel < 0 || Math.abs(measVel) < 0.25 * Math.abs(vel))) {
        return { pos: meas, vel: clamp(measVel * 0.45, -3.5, 3.5) };
      }
      const pred = pos + vel * dt;
      const err = meas - pred;
      return {
        pos: pred + 0.85 * err,
        vel: clamp(vel + (0.40 / dt) * err, -3.5, 3.5),
      };
    };

    const ux = updateAxis(this.x, this.vx, measX, measVx);
    const uy = updateAxis(this.y, this.vy, measY, measVy);
    this.x = ux.pos;
    this.vx = ux.vel;
    this.y = uy.pos;
    this.vy = uy.vel;

    return { x: this.x, y: this.y };
  }

  predict(tSec) {
    if (!this.initialized) {
      return { x: 0.5, y: 0.5, valid: false };
    }
    const elapsed = tSec - this.lastUpdateSec;
    if (elapsed > this.holdoverSec) {
      return { x: this.x, y: this.y, valid: false };
    }
    // Bounded lead eliminates 30->120 Hz stair-stepping without overshoot
    const lead = clamp(elapsed, 0.0, this.maxLeadSec);
    // Exponential velocity decay during dropped frames so cursor coasts gently to rest
    const decay = elapsed > this.maxLeadSec ? Math.exp(-(elapsed - this.maxLeadSec) * 18.0) : 1.0;
    return {
      x: clamp(this.x + this.vx * lead * decay, 0.0, 1.0),
      y: clamp(this.y + this.vy * lead * decay, 0.0, 1.0),
      valid: true,
    };
  }
}

/**
 * Computes the exact active ergonomic zone box in frame pixels,
 * matching cursor mapping 1:1.
 */
export function computeZoneBox(width, height, marginX = 0.14, marginY = 0.16, sensitivity = 1.15) {
  const safeSens = clamp(Number.isFinite(sensitivity) ? sensitivity : 1.15, 0.4, 3.0);
  const baseSpanX = Math.max(0.12, 1.0 - 2.0 * marginX);
  const baseSpanY = Math.max(0.12, 1.0 - 2.0 * marginY);
  const spanX = clamp(baseSpanX / safeSens, 0.18, 0.92);
  const spanY = clamp(baseSpanY / safeSens, 0.18, 0.92);

  const x1Norm = (1.0 - spanX) * 0.5;
  const y1Norm = (1.0 - spanY) * 0.5;
  const x2Norm = x1Norm + spanX;
  const y2Norm = y1Norm + spanY;

  return {
    x1Norm,
    y1Norm,
    x2Norm,
    y2Norm,
    x1: Math.round(x1Norm * width),
    y1: Math.round(y1Norm * height),
    x2: Math.round(x2Norm * width),
    y2: Math.round(y2Norm * height),
  };
}

export class BrowserCursorPipeline {
  constructor(options = {}) {
    this.filter = new PointFilter2D(options);
    this.kalman = new KalmanPredictor2D(options);
    this.curve = new VelocityCurve(options);
    this.anchorUntilSec = 0.0;
    this.anchorNorm = null;
    this.lastRawNorm = null;
  }

  reset() {
    this.filter.reset();
    this.kalman.reset();
    this.anchorUntilSec = 0.0;
    this.anchorNorm = null;
    this.lastRawNorm = null;
  }

  setFilterParams(params = {}) {
    this.filter.setParams(params);
  }

  lockAnchor(durationSec, tSec) {
    this.anchorUntilSec = Math.max(this.anchorUntilSec, tSec + durationSec);
    if (this.kalman.initialized) {
      this.anchorNorm = { x: this.kalman.x, y: this.kalman.y };
    }
  }

  ingestNormPoint(normX, normY, zoneBox, tSec, { stabilizeFactor = 0.0 } = {}) {
    // Map normalized frame coordinate through the exact ergonomic zone box into [0, 1]
    const zx = clamp((normX - zoneBox.x1Norm) / Math.max(1e-5, zoneBox.x2Norm - zoneBox.x1Norm), 0.0, 1.0);
    const zy = clamp((normY - zoneBox.y1Norm) / Math.max(1e-5, zoneBox.y2Norm - zoneBox.y1Norm), 0.0, 1.0);

    // Apply pre-pinch damping if hand is closing into pinch approach zone
    let targetX = zx;
    let targetY = zy;
    if (this.lastRawNorm && stabilizeFactor > 0) {
      const keep = clamp(stabilizeFactor, 0, 0.92);
      targetX = this.lastRawNorm.x * keep + zx * (1 - keep);
      targetY = this.lastRawNorm.y * keep + zy * (1 - keep);
    }
    this.lastRawNorm = { x: targetX, y: targetY };

    if (this.anchorNorm && tSec < this.anchorUntilSec) {
      return this.kalman.update(this.anchorNorm.x, this.anchorNorm.y, tSec);
    }
    this.anchorNorm = null;

    const filtered = this.filter.filter(targetX, targetY, tSec);
    return this.kalman.update(filtered.x, filtered.y, tSec);
  }

  sampleCursor(viewportW, viewportH, tSec) {
    if (this.anchorNorm && tSec < this.anchorUntilSec) {
      return {
        x: Math.round(clamp(this.anchorNorm.x, 0, 1) * (viewportW - 1)),
        y: Math.round(clamp(this.anchorNorm.y, 0, 1) * (viewportH - 1)),
        normX: this.anchorNorm.x,
        normY: this.anchorNorm.y,
        valid: true,
        anchored: true,
      };
    }

    const pred = this.kalman.predict(tSec);
    if (!pred.valid) {
      return { x: null, y: null, normX: 0.5, normY: 0.5, valid: false, anchored: false };
    }
    return {
      x: Math.round(pred.x * (viewportW - 1)),
      y: Math.round(pred.y * (viewportH - 1)),
      normX: pred.x,
      normY: pred.y,
      valid: true,
      anchored: false,
    };
  }
}

export function createHandGestureState() {
  return {
    pinchActive: false,
    pinchStartSec: 0,
    pinchStartPos: null,
    pinchDragging: false,
    middlePinchActive: false,
    fistActive: false,
    fistFrames: 0,
    dragOffset: { x: 0, y: 0 },
    lastTrackerPoint: null,
    candidateGesture: 'IDLE',
    candidateFrames: 0,
    confirmedGesture: 'IDLE',
    hotkeyLatched: null,
  };
}

/**
 * Classifies 21 normalized MediaPipe hand landmarks into stable HCI gestures
 * with pre-pinch stabilization, click-vs-drag separation, zero-jump drag offset,
 * fist-vs-pinch disambiguation, and temporal debouncing.
 */
export function classifyHandGesture(landmarks, state, tSec) {
  if (!landmarks || landmarks.length < 21) {
    return {
      gesture: 'IDLE',
      action: null,
      trackerPoint: null,
      stabilizeFactor: 0.0,
      isSteering: false,
    };
  }

  const wrist = landmarks[0];
  const thumbMcp = landmarks[2];
  const thumbTip = landmarks[4];
  const idxMcp = landmarks[5];
  const idxPip = landmarks[6];
  const idxDip = landmarks[7];
  const idxTip = landmarks[8];
  const midMcp = landmarks[9];
  const midPip = landmarks[10];
  const midTip = landmarks[12];
  const ringMcp = landmarks[13];
  const ringPip = landmarks[14];
  const ringTip = landmarks[16];
  const pinkyMcp = landmarks[17];
  const pinkyPip = landmarks[18];
  const pinkyTip = landmarks[20];

  const palmScale = Math.max(0.05, dist2D(wrist, midMcp));

  const dIdxTipWrist = dist2D(idxTip, wrist);
  const dIdxPipWrist = dist2D(idxPip, wrist);
  const dIdxMcpWrist = dist2D(idxMcp, wrist);

  const idxExt = dIdxTipWrist > dIdxPipWrist * 1.12;
  const midExt = dist2D(midTip, wrist) > dist2D(midPip, wrist) * 1.12;
  const ringExt = dist2D(ringTip, wrist) > dist2D(ringPip, wrist) * 1.12;
  const pinkyExt = dist2D(pinkyTip, wrist) > dist2D(pinkyPip, wrist) * 1.12;
  const thumbExt = dist2D(thumbTip, pinkyMcp) > dist2D(thumbMcp, pinkyMcp) * 1.15;

  const dThumbIndex = dist2D(thumbTip, idxTip) / palmScale;
  const dThumbMiddle = dist2D(thumbTip, midTip) / palmScale;

  // Anatomical disambiguation: closed fist tucks index tip close to wrist/MCP
  const fistCurled =
    !idxExt &&
    !midExt &&
    !ringExt &&
    !pinkyExt &&
    dIdxTipWrist < dIdxMcpWrist * 1.12;

  // Base steering point: 85% index tip + 15% DIP
  const indexPoint = {
    x: idxTip.x * 0.85 + idxDip.x * 0.15,
    y: idxTip.y * 0.85 + idxDip.y * 0.15,
  };
  const knucklePoint = { x: midMcp.x, y: midMcp.y };

  // Pre-pinch stabilizer (approach zone: 0.27 <= d <= 0.44)
  const PINCH_START = 0.27;
  const PINCH_RELEASE = 0.36;
  const APPROACH_ZONE = 0.44;
  let stabilizeFactor = 0.0;
  let action = null;

  if (!fistCurled && !state.pinchActive && !state.fistActive && dThumbIndex < APPROACH_ZONE && dThumbIndex >= PINCH_START) {
    // Damp cursor smoothly as thumb and index approach to cancel downward pinch dip
    stabilizeFactor = clamp((APPROACH_ZONE - dThumbIndex) / (APPROACH_ZONE - PINCH_START), 0, 1) * 0.85;
  }

  // 1. Index Pinch FSM (quick release -> LEFT_CLICK, hold >= 260ms or pull -> START_DRAG)
  if (state.pinchActive) {
    if (dThumbIndex > PINCH_RELEASE) {
      state.pinchActive = false;
      if (state.pinchDragging) {
        state.pinchDragging = false;
        action = 'END_DRAG';
      } else {
        action = 'LEFT_CLICK';
      }
      state.pinchStartPos = null;
      return {
        gesture: 'POINT',
        action,
        trackerPoint: state.lastTrackerPoint || indexPoint,
        stabilizeFactor: 0.6,
        isSteering: true,
      };
    }

    const holdSec = tSec - state.pinchStartSec;
    const pullDist = state.pinchStartPos ? dist2D(knucklePoint, state.pinchStartPos) / palmScale : 0;
    if (!state.pinchDragging && (holdSec >= 0.26 || pullDist > 0.16)) {
      state.pinchDragging = true;
      action = 'START_DRAG';
      // Zero-jump offset between last cursor anchor and stable knuckle
      const base = state.lastTrackerPoint || indexPoint;
      state.dragOffset = { x: base.x - knucklePoint.x, y: base.y - knucklePoint.y };
    }

    if (state.pinchDragging) {
      const compensated = {
        x: clamp(knucklePoint.x + state.dragOffset.x, 0, 1),
        y: clamp(knucklePoint.y + state.dragOffset.y, 0, 1),
      };
      state.lastTrackerPoint = compensated;
      return {
        gesture: 'DRAG',
        action,
        trackerPoint: compensated,
        stabilizeFactor: 0.0,
        isSteering: true,
      };
    }

    // Pinch pending (frozen at anchor to prevent click drift)
    return {
      gesture: 'PINCH_INDEX',
      action: 'ANCHOR_LOCK',
      trackerPoint: state.lastTrackerPoint || indexPoint,
      stabilizeFactor: 0.92,
      isSteering: true,
    };
  }

  if (!fistCurled && !state.fistActive && dThumbIndex < PINCH_START && !midExt) {
    state.pinchActive = true;
    state.pinchStartSec = tSec;
    state.pinchStartPos = { ...knucklePoint };
    state.pinchDragging = false;
    return {
      gesture: 'PINCH_INDEX',
      action: 'ANCHOR_LOCK',
      trackerPoint: state.lastTrackerPoint || indexPoint,
      stabilizeFactor: 0.92,
      isSteering: true,
    };
  }

  // 2. Closed Fist Drag (debounced 2 frames + zero-jump offset compensation)
  if (fistCurled) {
    state.fistFrames += 1;
    if (!state.fistActive && state.fistFrames >= 2) {
      state.fistActive = true;
      const base = state.lastTrackerPoint || indexPoint;
      state.dragOffset = { x: base.x - knucklePoint.x, y: base.y - knucklePoint.y };
      action = 'START_DRAG';
    }
    if (state.fistActive) {
      const compensated = {
        x: clamp(knucklePoint.x + state.dragOffset.x, 0, 1),
        y: clamp(knucklePoint.y + state.dragOffset.y, 0, 1),
      };
      state.lastTrackerPoint = compensated;
      return {
        gesture: 'FIST_DRAG',
        action,
        trackerPoint: compensated,
        stabilizeFactor: 0.0,
        isSteering: true,
      };
    }
    // Hold last steady point during 1-frame fist confirmation debounce (zero closure dip!)
    return {
      gesture: state.confirmedGesture,
      action: null,
      trackerPoint: state.lastTrackerPoint || indexPoint,
      stabilizeFactor: 0.9,
      isSteering: true,
    };
  } else {
    state.fistFrames = 0;
    if (state.fistActive) {
      state.fistActive = false;
      action = 'END_DRAG';
    }
  }

  // 3. Middle Pinch -> Right Click (guard against thumb resting across tightly curled middle finger during POINT)
  const dMidTipMcp = dist2D(midTip, midMcp) / palmScale;
  const middleTuckedInPoint = idxExt && !midExt && !ringExt && !pinkyExt && dMidTipMcp < 0.28;
  if (!middleTuckedInPoint && dThumbMiddle < 0.27 && idxExt && !state.middlePinchActive) {
    state.middlePinchActive = true;
    return {
      gesture: 'PINCH_MIDDLE',
      action: 'RIGHT_CLICK',
      trackerPoint: state.lastTrackerPoint || indexPoint,
      stabilizeFactor: 0.85,
      isSteering: true,
    };
  } else if (middleTuckedInPoint || dThumbMiddle > 0.36) {
    state.middlePinchActive = false;
  }

  // 4. Static multi-finger gestures with temporal confirmation debounce
  let rawGesture = 'POINT';
  if (thumbExt && idxExt && midExt && ringExt && pinkyExt) {
    rawGesture = 'OPEN_PALM'; // Resting air clutch
  } else if (thumbExt && idxExt && !midExt && !ringExt && pinkyExt) {
    rawGesture = 'SPIDERMAN'; // Requires thumbExt!
  } else if (idxExt && midExt && ringExt && !pinkyExt) {
    rawGesture = 'THREE_FINGERS';
  } else if (idxExt && midExt && !ringExt && !pinkyExt) {
    rawGesture = 'PEACE_SCROLL';
  } else if (thumbExt && !idxExt && !midExt && !ringExt && pinkyExt) {
    rawGesture = 'SHAKA_VOLUME';
  } else if (thumbExt && !idxExt && !midExt && !ringExt && !pinkyExt && thumbTip.y < wrist.y - 0.08 * palmScale) {
    rawGesture = 'THUMBS_UP';
  } else if (idxExt) {
    rawGesture = 'POINT';
  } else {
    rawGesture = 'IDLE';
  }

  const requiredFrames =
    rawGesture === 'SPIDERMAN' || rawGesture === 'THREE_FINGERS' || rawGesture === 'THUMBS_UP' ? 3 : 2;

  if (rawGesture === state.candidateGesture) {
    state.candidateFrames += 1;
  } else {
    state.candidateGesture = rawGesture;
    state.candidateFrames = 1;
  }

  if (rawGesture === 'POINT' || state.candidateFrames >= requiredFrames) {
    state.confirmedGesture = rawGesture;
  }

  const g = state.confirmedGesture;
  if (g === 'SPIDERMAN' || g === 'THREE_FINGERS' || g === 'THUMBS_UP') {
    if (state.hotkeyLatched !== g) {
      state.hotkeyLatched = g;
      if (g === 'SPIDERMAN') action = 'SHOW_DESKTOP';
      if (g === 'THREE_FINGERS') action = 'ALT_TAB';
      if (g === 'THUMBS_UP') action = 'PLAY_PAUSE';
    }
  } else {
    state.hotkeyLatched = null;
  }

  const isSteering = g === 'POINT';
  if (isSteering) {
    state.lastTrackerPoint = indexPoint;
  }

  return {
    gesture: g,
    action,
    trackerPoint: isSteering ? indexPoint : state.lastTrackerPoint,
    stabilizeFactor,
    isSteering,
  };
}
