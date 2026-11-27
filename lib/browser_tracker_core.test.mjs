import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BrowserCursorPipeline,
  KalmanPredictor2D,
  PointFilter2D,
  classifyHandGesture,
  computeZoneBox,
  createHandGestureState,
} from './browser_tracker_core.mjs';

function makeHandLandmarks({
  wrist = { x: 0.5, y: 0.72 },
  palmScale = 0.2,
  thumbExt = false,
  idxExt = true,
  midExt = false,
  ringExt = false,
  pinkyExt = false,
  pinchIndexDist = null,
  fist = false,
} = {}) {
  const lm = Array.from({ length: 21 }, () => ({ x: wrist.x, y: wrist.y, z: 0 }));
  lm[0] = { x: wrist.x, y: wrist.y, z: 0 };

  // MCP knuckles
  lm[2] = { x: wrist.x - 0.35 * palmScale, y: wrist.y - 0.45 * palmScale, z: 0 };
  lm[5] = { x: wrist.x - 0.25 * palmScale, y: wrist.y - 0.95 * palmScale, z: 0 };
  lm[9] = { x: wrist.x, y: wrist.y - 1.0 * palmScale, z: 0 };
  lm[13] = { x: wrist.x + 0.22 * palmScale, y: wrist.y - 0.92 * palmScale, z: 0 };
  lm[17] = { x: wrist.x + 0.4 * palmScale, y: wrist.y - 0.78 * palmScale, z: 0 };

  const setFinger = (mcpIdx, pipIdx, dipIdx, tipIdx, extended, xOff) => {
    const mcp = lm[mcpIdx];
    lm[pipIdx] = { x: mcp.x + xOff * 0.03, y: mcp.y - 0.38 * palmScale, z: 0 };
    if (fist) {
      lm[dipIdx] = { x: mcp.x, y: mcp.y - 0.08 * palmScale, z: 0 };
      lm[tipIdx] = { x: mcp.x, y: mcp.y + 0.08 * palmScale, z: 0 };
    } else if (extended) {
      lm[dipIdx] = { x: mcp.x + xOff * 0.04, y: mcp.y - 0.68 * palmScale, z: 0 };
      lm[tipIdx] = { x: mcp.x + xOff * 0.05, y: mcp.y - 0.95 * palmScale, z: 0 };
    } else {
      lm[dipIdx] = { x: mcp.x, y: mcp.y - 0.12 * palmScale, z: 0 };
      lm[tipIdx] = { x: mcp.x, y: mcp.y - 0.05 * palmScale, z: 0 };
    }
  };

  setFinger(5, 6, 7, 8, idxExt, -1);
  setFinger(9, 10, 11, 12, midExt, 0);
  setFinger(13, 14, 15, 16, ringExt, 1);
  setFinger(17, 18, 19, 20, pinkyExt, 2);

  if (thumbExt) {
    lm[4] = { x: wrist.x - 0.9 * palmScale, y: wrist.y - 0.95 * palmScale, z: 0 };
  } else {
    lm[4] = { x: wrist.x - 0.1 * palmScale, y: wrist.y - 0.65 * palmScale, z: 0 };
  }

  if (pinchIndexDist !== null) {
    lm[4] = { x: lm[8].x - pinchIndexDist * palmScale, y: lm[8].y, z: 0 };
  }

  return lm;
}

test('PointFilter2D suppresses stationary tremor while tracking fast sweeps with low lag', () => {
  const f = new PointFilter2D({ minCutoff: 1.2, beta: 18.0, deadzone: 0.001 });
  let t = 0.0;
  f.filter(0.5, 0.5, t);
  let maxDrift = 0;
  for (let i = 1; i <= 20; i++) {
    t += 1 / 30;
    const jitter = (i % 2 === 0 ? 1 : -1) * 0.0004;
    const out = f.filter(0.5 + jitter, 0.5 - jitter, t);
    maxDrift = Math.max(maxDrift, Math.hypot(out.x - 0.5, out.y - 0.5));
  }
  assert.ok(maxDrift < 1e-6, `Expected deadzone to freeze tiny jitter, got ${maxDrift}`);

  // Fast sweep should catch up rapidly
  let last = null;
  for (let i = 1; i <= 8; i++) {
    t += 1 / 30;
    const target = 0.5 + i * 0.05;
    last = f.filter(target, 0.5, t);
  }
  assert.ok(Math.abs(last.x - 0.9) < 0.04, `Expected low lag on fast sweep, got ${last.x}`);
});

test('KalmanPredictor2D bridges 30 FPS updates to 120 Hz and drops cleanly after 140 ms holdover', () => {
  const kf = new KalmanPredictor2D({ maxLeadSec: 0.018, holdoverSec: 0.14 });
  for (let i = 0; i < 6; i++) {
    kf.update(0.2 + i * 0.04, 0.5, i * (1 / 30));
  }
  const tLast = 5 / 30;
  const pMid = kf.predict(tLast + 0.008);
  assert.equal(pMid.valid, true);
  assert.ok(pMid.x > kf.x, 'Expected forward interpolation along velocity vector');

  const pExpired = kf.predict(tLast + 0.2);
  assert.equal(pExpired.valid, false);
});

test('computeZoneBox aligns HUD box 1:1 with BrowserCursorPipeline edges', () => {
  const zone = computeZoneBox(640, 480, 0.14, 0.16, 1.2);
  const pipe = new BrowserCursorPipeline();
  pipe.ingestNormPoint(zone.x1Norm, zone.y1Norm, zone, 0.0);
  const topLeft = pipe.sampleCursor(1920, 1080, 0.0);
  assert.equal(topLeft.x, 0);
  assert.equal(topLeft.y, 0);

  pipe.reset();
  pipe.ingestNormPoint(zone.x2Norm, zone.y2Norm, zone, 0.0);
  const botRight = pipe.sampleCursor(1920, 1080, 0.0);
  assert.equal(botRight.x, 1919);
  assert.equal(botRight.y, 1079);
});

test('classifyHandGesture separates quick pinch click from held pinch drag with zero double-click', () => {
  const state = createHandGestureState();
  // Pointing baseline
  const pt = classifyHandGesture(makeHandLandmarks({ idxExt: true }), state, 0.0);
  assert.equal(pt.gesture, 'POINT');

  // Pinch start -> ANCHOR_LOCK, not immediate click
  const p0 = classifyHandGesture(makeHandLandmarks({ idxExt: true, pinchIndexDist: 0.15 }), state, 0.05);
  assert.equal(p0.gesture, 'PINCH_INDEX');
  assert.equal(p0.action, 'ANCHOR_LOCK');

  // Quick release -> single LEFT_CLICK
  const pRel = classifyHandGesture(makeHandLandmarks({ idxExt: true, pinchIndexDist: 0.6 }), state, 0.14);
  assert.equal(pRel.action, 'LEFT_CLICK');

  // Hold >= 260ms -> promotes cleanly to START_DRAG without emitting LEFT_CLICK
  const d0 = classifyHandGesture(makeHandLandmarks({ idxExt: true, pinchIndexDist: 0.15 }), state, 1.0);
  assert.equal(d0.action, 'ANCHOR_LOCK');
  const dHold = classifyHandGesture(makeHandLandmarks({ idxExt: true, pinchIndexDist: 0.15 }), state, 1.30);
  assert.equal(dHold.gesture, 'DRAG');
  assert.equal(dHold.action, 'START_DRAG');
  const dEnd = classifyHandGesture(makeHandLandmarks({ idxExt: true, pinchIndexDist: 0.6 }), state, 1.50);
  assert.equal(dEnd.action, 'END_DRAG');
});

test('classifyHandGesture enforces zero cursor jump on FIST_DRAG and temporal debounce on SPIDERMAN', () => {
  const state = createHandGestureState();
  const base = classifyHandGesture(makeHandLandmarks({ idxExt: true }), state, 0.0);
  const startPt = base.trackerPoint;

  // Frame 1 of fist (debouncing)
  classifyHandGesture(makeHandLandmarks({ idxExt: false, fist: true }), state, 0.033);
  // Frame 2 confirms FIST_DRAG with compensated trackerPoint equal to startPt (zero jump!)
  const fist2 = classifyHandGesture(makeHandLandmarks({ idxExt: false, fist: true }), state, 0.066);
  assert.equal(fist2.gesture, 'FIST_DRAG');
  assert.equal(fist2.action, 'START_DRAG');
  assert.ok(Math.hypot(fist2.trackerPoint.x - startPt.x, fist2.trackerPoint.y - startPt.y) < 1e-6);

  // SPIDERMAN requires thumbExt + 3 consecutive frames
  const spState = createHandGestureState();
  const noThumb = classifyHandGesture(makeHandLandmarks({ thumbExt: false, idxExt: true, pinkyExt: true }), spState, 0.0);
  assert.notEqual(noThumb.gesture, 'SPIDERMAN');

  const sp1 = classifyHandGesture(makeHandLandmarks({ thumbExt: true, idxExt: true, pinkyExt: true }), spState, 0.033);
  assert.equal(sp1.action, null);
  const sp2 = classifyHandGesture(makeHandLandmarks({ thumbExt: true, idxExt: true, pinkyExt: true }), spState, 0.066);
  assert.equal(sp2.action, null);
  const sp3 = classifyHandGesture(makeHandLandmarks({ thumbExt: true, idxExt: true, pinkyExt: true }), spState, 0.100);
  assert.equal(sp3.gesture, 'SPIDERMAN');
  assert.equal(sp3.action, 'SHOW_DESKTOP');

  // OPEN_PALM acts as resting air clutch (isSteering === false)
  const palmState = createHandGestureState();
  classifyHandGesture(makeHandLandmarks({ thumbExt: true, idxExt: true, midExt: true, ringExt: true, pinkyExt: true }), palmState, 0.0);
  const palm = classifyHandGesture(makeHandLandmarks({ thumbExt: true, idxExt: true, midExt: true, ringExt: true, pinkyExt: true }), palmState, 0.033);
  assert.equal(palm.gesture, 'OPEN_PALM');
  assert.equal(palm.isSteering, false);
});
