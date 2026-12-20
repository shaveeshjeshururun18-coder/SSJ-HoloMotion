import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOLOGRAM_SHAPES,
  SHORTS_RADIAL_SLICES,
  generateHologramTargets,
  computeParticleControlState,
  appendAirStrokePoint,
  undoAirStroke,
  shouldWipeCanvasOnPalm,
  resolveRadialSelection,
  mapHandToSynthParams,
  buildSignatureFromFingerStates,
  computeHoldCaptureProgress,
  computeShortsFrameLayout,
  formatClipDuration,
} from './shorts_lab_engine.mjs';

test('generateHologramTargets produces finite 3D coordinates and RGB colors for all 5 shapes', () => {
  for (const shape of HOLOGRAM_SHAPES) {
    const out = generateHologramTargets(shape.id, 300);
    assert.equal(out.shapeId, shape.id);
    assert.equal(out.count, 300);
    assert.equal(out.positions.length, 900);
    assert.equal(out.colors.length, 900);
    for (let i = 0; i < out.positions.length; i++) {
      assert.equal(Number.isFinite(out.positions[i]), true);
      assert.ok(out.colors[i] >= 0 && out.colors[i] <= 1);
    }
  }
  // Determinism check
  const a = generateHologramTargets('saturn', 120);
  const b = generateHologramTargets('saturn', 120);
  assert.deepEqual(Array.from(a.positions), Array.from(b.positions));
});

test('computeParticleControlState scales with pinch span and disperses on open palm or burst', () => {
  const pinched = computeParticleControlState({ pinchSpan: 0.05, isOpenPalm: false, handX: 0.2, handY: 0.8 });
  const spread = computeParticleControlState({ pinchSpan: 0.95, isOpenPalm: true, handX: 0.8, handY: 0.2, burstEnergy: 1.0, dtSec: 0.1 });

  assert.ok(spread.targetScale > pinched.targetScale);
  assert.equal(pinched.dispersion, 0);
  assert.ok(spread.dispersion > 1.5);
  assert.ok(spread.nextBurstEnergy < 1.0);
  assert.ok(spread.targetRotY > 0 && pinched.targetRotY < 0);
});

test('Air Canvas stroke reducer deduplicates jitter, appends strokes, undoes, and detects palm wipe', () => {
  let strokes = [];
  strokes = appendAirStrokePoint(strokes, { x: 0.2, y: 0.2 }, { strokeId: 's1', color: '#22D3EE' });
  // Micro-jitter under minDistance is ignored
  strokes = appendAirStrokePoint(strokes, { x: 0.201, y: 0.201 }, { strokeId: 's1', color: '#22D3EE' });
  assert.equal(strokes.length, 1);
  assert.equal(strokes[0].points.length, 1);

  strokes = appendAirStrokePoint(strokes, { x: 0.4, y: 0.35 }, { strokeId: 's1', color: '#22D3EE' });
  assert.equal(strokes[0].points.length, 2);

  strokes = appendAirStrokePoint(strokes, { x: 0.6, y: 0.6 }, { strokeId: 's2', color: '#A855F7' });
  assert.equal(strokes.length, 2);

  strokes = undoAirStroke(strokes);
  assert.equal(strokes.length, 1);

  assert.equal(shouldWipeCanvasOnPalm({ gesture: 'OPEN_PALM', holdMs: 950 }), true);
  assert.equal(shouldWipeCanvasOnPalm({ gesture: 'OPEN_PALM', holdMs: 400 }), false);
  assert.equal(shouldWipeCanvasOnPalm({ gesture: 'PINCH_INDEX', holdMs: 1200 }), false);
});

test('resolveRadialSelection maps deadzone and clockwise slices starting at 12 o clock', () => {
  const dead = resolveRadialSelection({ centerX: 100, centerY: 100, pointerX: 110, pointerY: 105, deadzonePx: 30 });
  assert.equal(dead.inDeadzone, true);
  assert.equal(dead.activeIndex, -1);

  const top = resolveRadialSelection({ centerX: 100, centerY: 100, pointerX: 100, pointerY: 20, sliceCount: SHORTS_RADIAL_SLICES.length });
  assert.equal(top.inDeadzone, false);
  assert.equal(top.activeIndex, 0);

  const right = resolveRadialSelection({ centerX: 100, centerY: 100, pointerX: 180, pointerY: 100, sliceCount: 8 });
  assert.equal(right.activeIndex, 2);

  const bottom = resolveRadialSelection({ centerX: 100, centerY: 100, pointerX: 100, pointerY: 180, sliceCount: 8 });
  assert.equal(bottom.activeIndex, 4);
});

test('mapHandToSynthParams quantizes X to musical scale notes and Y to filter brightness', () => {
  const lowDark = mapHandToSynthParams({ normX: 0.02, normY: 0.95, pinchSpan: 0.2, scaleId: 'pentatonic' });
  const highBright = mapHandToSynthParams({ normX: 0.98, normY: 0.05, pinchSpan: 0.9, scaleId: 'pentatonic' });

  assert.equal(lowDark.noteName, 'C3');
  assert.equal(highBright.noteName, 'C5');
  assert.ok(highBright.frequencyHz > lowDark.frequencyHz * 3.5);
  assert.ok(highBright.filterCutoffHz > lowDark.filterCutoffHz * 5);
  assert.ok(lowDark.resonanceQ > highBright.resonanceQ);
});

test('Custom Gesture Trainer synthesizes 10-feature poses and averages 2-second hold captures', () => {
  const rockSig = buildSignatureFromFingerStates({ thumb: 1, index: 1, middle: 0, ring: 0, pinky: 1 });
  const fistSig = buildSignatureFromFingerStates({ thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0 });
  assert.equal(rockSig.length, 10);
  assert.ok(rockSig[1] > fistSig[1]); // extended index > curled index

  const mid = computeHoldCaptureProgress({ samples: [rockSig], elapsedMs: 1000, targetHoldMs: 2000 });
  assert.equal(mid.complete, false);
  assert.equal(mid.percent, 50);

  const done = computeHoldCaptureProgress({ samples: [rockSig, rockSig], elapsedMs: 2050, targetHoldMs: 2000 });
  assert.equal(done.complete, true);
  assert.equal(done.percent, 100);
  assert.deepEqual(done.averagedSignature, rockSig);
});

test('computeShortsFrameLayout center-crops 16:9 sources cleanly into 9:16 vertical Shorts and formats duration', () => {
  const layout = computeShortsFrameLayout({ srcWidth: 1280, srcHeight: 720, outWidth: 540, outHeight: 960 });
  assert.equal(layout.aspectLabel, '9:16');
  assert.equal(layout.sh, 720);
  assert.equal(layout.sw, 405);
  assert.equal(layout.sx, 438);
  assert.equal(layout.dw, 540);
  assert.equal(layout.dh, 960);

  assert.equal(formatClipDuration(0), '00:00');
  assert.equal(formatClipDuration(65_400), '01:05');
});
