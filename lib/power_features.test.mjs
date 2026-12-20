import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ACTIONS_RING_SLICES,
  DEFAULT_STREAM_DECK_TILES,
  SAMPLE_CUSTOM_POSE_SIGNATURES,
  computeRadialSliceSelection,
  extractNormalizedHandSignature,
  normalizeCustomGestureRecord,
  matchCustomGesture,
  computeTwoHandSpatialZoom,
  computeWindowSnapEdge,
  applyAirKeyboardKey,
  computeWellnessBreakState,
  exportStudioProfileBundle,
  parseStudioProfileBundle,
  formatPresentationTimer,
} from './power_features.mjs';

test('computeRadialSliceSelection respects deadzone and maps clockwise angles from 12 o-clock', () => {
  const dead = computeRadialSliceSelection({ centerX: 100, centerY: 100, pointerX: 110, pointerY: 105, deadzonePx: 30, sliceCount: 8 });
  assert.equal(dead.inDeadzone, true);
  assert.equal(dead.activeIndex, -1);

  // Straight up -> slice 0
  const top = computeRadialSliceSelection({ centerX: 100, centerY: 100, pointerX: 100, pointerY: 30, deadzonePx: 25, sliceCount: 8 });
  assert.equal(top.inDeadzone, false);
  assert.equal(top.activeIndex, 0);

  // Straight right -> slice 2 (90 deg / 45 deg per slice)
  const right = computeRadialSliceSelection({ centerX: 100, centerY: 100, pointerX: 180, pointerY: 100, deadzonePx: 25, sliceCount: 8 });
  assert.equal(right.activeIndex, 2);

  // Straight down -> slice 4
  const bottom = computeRadialSliceSelection({ centerX: 100, centerY: 100, pointerX: 100, pointerY: 180, deadzonePx: 25, sliceCount: 8 });
  assert.equal(bottom.activeIndex, 4);
  assert.equal(DEFAULT_ACTIONS_RING_SLICES.length, 8);
});

test('extractNormalizedHandSignature is translation and scale invariant and matches custom gestures', () => {
  const baseHand = Array.from({ length: 21 }, (_, i) => ({ x: 0.5 + (i % 5) * 0.02, y: 0.5 - Math.floor(i / 5) * 0.04 }));
  const shiftedScaledHand = baseHand.map((p) => ({ x: p.x * 1.8 + 12.5, y: p.y * 1.8 - 4.2 }));

  const sig1 = extractNormalizedHandSignature(baseHand);
  const sig2 = extractNormalizedHandSignature(shiftedScaledHand);
  assert.equal(sig1.length, 10);
  assert.deepEqual(sig1, sig2);

  const custom = [
    normalizeCustomGestureRecord({ id: 'rock', name: 'Rock On', action: 'play_pause', signature: SAMPLE_CUSTOM_POSE_SIGNATURES.rock_on }),
    normalizeCustomGestureRecord({ id: 'ok', name: 'OK Sign', action: 'screenshot', signature: SAMPLE_CUSTOM_POSE_SIGNATURES.ok_sign }),
  ];

  const hit = matchCustomGesture(SAMPLE_CUSTOM_POSE_SIGNATURES.ok_sign.map((v) => v + 0.03), custom, 0.25);
  assert.equal(hit.matched, true);
  assert.equal(hit.gesture.id, 'ok');
  assert.ok(hit.confidence > 0.7);

  const miss = matchCustomGesture([0, 0, 0, 0, 0, 0, 0, 0, 0, 0], custom, 0.2);
  assert.equal(miss.matched, false);
});

test('computeTwoHandSpatialZoom outputs zoom-in and zoom-out deltas when both hands pinch', () => {
  const inactive = computeTwoHandSpatialZoom({ leftPinch: true, rightPinch: false, leftPos: { x: 0.3, y: 0.5 }, rightPos: { x: 0.7, y: 0.5 } });
  assert.equal(inactive.active, false);

  const spread = computeTwoHandSpatialZoom({
    leftPinch: true,
    rightPinch: true,
    leftPos: { x: 0.2, y: 0.5 },
    rightPos: { x: 0.8, y: 0.5 },
    prevSpan: 0.4,
    sensitivity: 1.0,
  });
  assert.equal(spread.active, true);
  assert.equal(spread.direction, 'in');
  assert.ok(spread.zoomDelta > 0);

  const compress = computeTwoHandSpatialZoom({
    leftPinch: true,
    rightPinch: true,
    leftPos: { x: 0.4, y: 0.5 },
    rightPos: { x: 0.6, y: 0.5 },
    prevSpan: 0.4,
  });
  assert.equal(compress.direction, 'out');
  assert.ok(compress.zoomDelta < 0);
});

test('computeWindowSnapEdge triggers left, right, and maximize snap layouts on edge flings', () => {
  const left = computeWindowSnapEdge({ dragging: true, normX: 0.04, normY: 0.5, velocityX: -0.6, velocityY: 0 });
  assert.equal(left.snap, 'left');
  assert.equal(left.hotkey, 'win_left');

  const right = computeWindowSnapEdge({ dragging: true, normX: 0.96, normY: 0.5, velocityX: 0.5, velocityY: 0 });
  assert.equal(right.snap, 'right');
  assert.equal(right.hotkey, 'win_right');

  const top = computeWindowSnapEdge({ dragging: true, normX: 0.5, normY: 0.03, velocityX: 0, velocityY: -0.5 });
  assert.equal(top.snap, 'maximize');
  assert.equal(top.hotkey, 'win_up');

  const gentle = computeWindowSnapEdge({ dragging: true, normX: 0.04, normY: 0.5, velocityX: -0.05, velocityY: 0 });
  assert.equal(gentle.snap, null);
});

test('applyAirKeyboardKey handles shift, letters, space, backspace, clear, and enter', () => {
  let st = applyAirKeyboardKey('', 'SHIFT', { shift: false });
  assert.equal(st.shift, true);
  st = applyAirKeyboardKey(st.text, 'h', { shift: st.shift });
  assert.equal(st.text, 'H');
  assert.equal(st.shift, false);
  st = applyAirKeyboardKey(st.text, 'i', { shift: false });
  st = applyAirKeyboardKey(st.text, 'SPACE', { shift: false });
  assert.equal(st.text, 'Hi ');
  st = applyAirKeyboardKey(st.text, 'BACKSPACE', { shift: false });
  assert.equal(st.text, 'Hi');
  st = applyAirKeyboardKey(st.text, 'ENTER', { shift: false });
  assert.equal(st.submitted, true);
  st = applyAirKeyboardKey(st.text, 'CLEAR', { shift: false });
  assert.equal(st.text, '');
});

test('computeWellnessBreakState tracks active time, triggers break suggestion, and runs rest countdown', () => {
  const ok = computeWellnessBreakState({ activeSteeringMs: 5 * 60_000, breakIntervalMin: 20, nowMs: 1000 });
  assert.equal(ok.status, 'ok');
  assert.equal(ok.activeMinutes, 5);

  const due = computeWellnessBreakState({ activeSteeringMs: 21 * 60_000, breakIntervalMin: 20, nowMs: 2000 });
  assert.equal(due.status, 'suggest_break');

  const resting = computeWellnessBreakState({ restingSinceMs: 5000, restDurationSec: 20, nowMs: 12000 });
  assert.equal(resting.status, 'resting');
  assert.equal(resting.restRemainingSec, 13);

  const done = computeWellnessBreakState({ restingSinceMs: 5000, restDurationSec: 20, nowMs: 26000 });
  assert.equal(done.status, 'rest_complete');
});

test('exportStudioProfileBundle and parseStudioProfileBundle round-trip cleanly and reject invalid JSON', () => {
  const bundle = exportStudioProfileBundle({
    profileName: 'Creator Rig',
    ergonomicsConfig: { contextMode: 'presentation', pinchFreeze: true },
    customGestures: [{ id: 'ok', name: 'OK Sign', action: 'screenshot', signature: SAMPLE_CUSTOM_POSE_SIGNATURES.ok_sign }],
    wellnessIntervalMin: 15,
  });
  const parsed = parseStudioProfileBundle(JSON.stringify(bundle));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.bundle.profileName, 'Creator Rig');
  assert.equal(parsed.bundle.customGestures.length, 1);
  assert.equal(parsed.bundle.wellnessIntervalMin, 15);

  const bad = parseStudioProfileBundle('{"wrong":true}');
  assert.equal(bad.ok, false);
  assert.ok(bad.error);
});

test('DEFAULT_STREAM_DECK_TILES and formatPresentationTimer produce valid mobile macro deck outputs', () => {
  assert.equal(DEFAULT_STREAM_DECK_TILES.length, 9);
  assert.equal(formatPresentationTimer(0), '00:00');
  assert.equal(formatPresentationTimer(125), '02:05');
  assert.equal(formatPresentationTimer(3661), '61:01');
});
