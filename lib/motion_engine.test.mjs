import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutExpo,
  easeOutQuint,
  easeInOutQuart,
  easeOutBack,
  stepSpring,
  resolveMotionProfile,
  computeCardTilt,
  computeCardParallaxLayers,
  computeMagneticOffset,
  computeScrollMetrics,
  tokenizeRevealText,
  buildStaggerDelays,
  interpolateCounterValue,
  computeCircularRevealRadius,
} from './motion_engine.mjs';

test('easing functions respect [0, 1] boundary conditions and overshoot behavior', () => {
  assert.equal(easeOutExpo(0), 0);
  assert.equal(easeOutExpo(1), 1);
  assert.ok(easeOutExpo(0.5) > 0.9);

  assert.equal(easeOutQuint(0), 0);
  assert.equal(easeOutQuint(1), 1);
  assert.equal(easeInOutQuart(0), 0);
  assert.equal(easeInOutQuart(0.5), 0.5);
  assert.equal(easeInOutQuart(1), 1);

  assert.equal(easeOutBack(0), 0);
  assert.equal(easeOutBack(1), 1);
  assert.ok(easeOutBack(0.75) > 1, 'easeOutBack should briefly overshoot 1 before settling');
});

test('stepSpring converges smoothly toward target without oscillating out of bounds', () => {
  let state = { value: 0, velocity: 0, settled: false };
  for (let i = 0; i < 180; i++) {
    state = stepSpring(state, 100, { stiffness: 220, damping: 26, mass: 1 }, 1 / 60);
    if (state.settled) break;
  }
  assert.equal(state.settled, true);
  assert.equal(state.value, 100);
  assert.equal(state.velocity, 0);
});

test('resolveMotionProfile adapts across full desktop, low-power, mobile touch, and reduced motion', () => {
  const full = resolveMotionProfile({ reducedMotion: false, viewportWidth: 1440, isCoarsePointer: false, hardwareConcurrency: 8 });
  assert.equal(full.tier, 'full');
  assert.equal(full.enableTilt3D, true);
  assert.equal(full.enableMagnetic, true);
  assert.equal(full.enableCursorAura, true);

  const touch = resolveMotionProfile({ reducedMotion: false, viewportWidth: 390, isCoarsePointer: true, hardwareConcurrency: 8 });
  assert.equal(touch.tier, 'touch');
  assert.equal(touch.enableMagnetic, false);
  assert.equal(touch.enableTilt3D, false);
  assert.equal(touch.enableCursorAura, false);
  assert.ok(touch.parallaxFactor < full.parallaxFactor);

  const lowPower = resolveMotionProfile({ reducedMotion: false, viewportWidth: 1280, isCoarsePointer: false, hardwareConcurrency: 4 });
  assert.equal(lowPower.tier, 'balanced');
  assert.equal(lowPower.enableCursorAura, true);
  assert.ok(lowPower.tiltMaxDeg < full.tiltMaxDeg);

  const reduced = resolveMotionProfile({ reducedMotion: true, viewportWidth: 1440, isCoarsePointer: false, hardwareConcurrency: 16 });
  assert.equal(reduced.tier, 'reduced');
  assert.equal(reduced.enableEntrance, false);
  assert.equal(reduced.enableParallax, false);
  assert.equal(reduced.enableThemeRipple, false);
});

test('computeCardTilt maps corners to opposing 3D pitch/yaw and valid glare percentages', () => {
  const center = computeCardTilt(0.5, 0.5, 10);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glareX, 50);
  assert.equal(center.glareY, 50);

  const topRight = computeCardTilt(1, 0, 10);
  assert.equal(topRight.rotateY, 10);
  assert.equal(topRight.rotateX, 10);
  assert.equal(topRight.glareX, 100);
  assert.equal(topRight.glareY, 0);

  const bottomLeft = computeCardTilt(0, 1, 10);
  assert.equal(bottomLeft.rotateY, -10);
  assert.equal(bottomLeft.rotateX, -10);
});

test('computeMagneticOffset pulls gently inside radius and resets outside radius', () => {
  const rect = { left: 100, top: 100, width: 120, height: 40 }; // center (160, 120)
  const near = computeMagneticOffset(180, 130, rect, 0.35, 12);
  assert.equal(near.active, true);
  assert.ok(near.dx > 0 && near.dx <= 12);
  assert.ok(near.dy > 0 && near.dy <= 12);

  const far = computeMagneticOffset(600, 600, rect, 0.35, 12);
  assert.equal(far.active, false);
  assert.equal(far.dx, 0);
  assert.equal(far.dy, 0);
});

test('computeScrollMetrics calculates progress, sticky threshold, and clamped multi-layer parallax', () => {
  const top = computeScrollMetrics(0, 1000, 1);
  assert.equal(top.progress, 0);
  assert.equal(top.scrolledHeader, false);
  assert.deepEqual(top.layerOffsets, [0, 0, 0]);

  const mid = computeScrollMetrics(500, 1000, 1, [0.1, 0.2, -0.15]);
  assert.equal(mid.progress, 0.5);
  assert.equal(mid.scrolledHeader, true);
  assert.deepEqual(mid.layerOffsets, [50, 100, -75]);
});

test('tokenizeRevealText, buildStaggerDelays, counter interpolation, and circular reveal radius work deterministically', () => {
  const words = tokenizeRevealText('In-Air Dual-Hand Controller', { mode: 'word', baseDelayMs: 50, stepMs: 40 });
  assert.equal(words.length, 3);
  assert.equal(words[0].delayMs, 50);
  assert.equal(words[2].delayMs, 130);

  const chars = tokenizeRevealText('SSJ', { mode: 'char', baseDelayMs: 20, stepMs: 15 });
  assert.equal(chars.length, 3);
  assert.equal(chars[1].token, 'S');

  const delays = buildStaggerDelays(4, 30, 50, 150);
  assert.deepEqual(delays, [30, 80, 130, 150]);

  assert.equal(interpolateCounterValue(0, 60, 0, 1), 0);
  assert.equal(interpolateCounterValue(0, 60, 1, 1), 60);
  assert.ok(interpolateCounterValue(0, 60, 0.5, 1) > 50);

  const radius = computeCircularRevealRadius(1400, 30, 1440, 900);
  assert.ok(radius >= Math.hypot(1400, 870));
});

test('computeCardParallaxLayers produces opposing directional shadow and floating icon parallax', () => {
  const center = computeCardParallaxLayers(0.5, 0.5, 1);
  assert.equal(center.iconX, 0);
  assert.equal(center.iconY, -3);
  assert.equal(center.iconRotate, 0);
  assert.equal(center.shadowX, 0);
  assert.equal(center.shadowY, 18);

  const rightCorner = computeCardParallaxLayers(1, 0, 1);
  assert.ok(rightCorner.iconX > 0);
  assert.ok(rightCorner.iconRotate > 0);
  assert.ok(rightCorner.shadowX < 0, 'shadow should shift opposite to light/cursor');

  const reduced = computeCardParallaxLayers(1, 1, 0);
  assert.equal(reduced.iconX, 0);
  assert.equal(reduced.shadowX, 0);
});

test('gesture reference cards stagger sequentially on load and clamp subtle mobile 3D tilt within bounds', () => {
  const mobileStagger = buildStaggerDelays(8, 0, 75, 600);
  assert.deepEqual(mobileStagger, [0, 75, 150, 225, 300, 375, 450, 525]);

  const subtleTilt = computeCardTilt(0.85, 0.2, 7.5, 1.022);
  assert.ok(Math.abs(subtleTilt.rotateX) <= 7.5);
  assert.ok(Math.abs(subtleTilt.rotateY) <= 7.5);
  assert.ok(subtleTilt.rotateY > 0 && subtleTilt.rotateX > 0);
  assert.equal(subtleTilt.scale, 1.022);
});

