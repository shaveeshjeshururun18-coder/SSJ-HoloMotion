import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VFX_THEME_ORDER,
  VfxParticleSystem,
  computePantherClawSlashes,
  computeSpiderWebStrands,
  getBlackPantherEyeStyle,
  getNextVisualTheme,
  getThemeConfig,
  normalizeVisualTheme,
} from './vfx_themes.mjs';

test('normalizeVisualTheme and getNextVisualTheme cycle through all 5 distinct themes', () => {
  assert.deepEqual(VFX_THEME_ORDER, ['DOCTOR_STRANGE', 'SPIDER_MAN', 'IRON_MAN', 'BLACK_PANTHER', 'CYBERPUNK']);
  assert.equal(normalizeVisualTheme('spider_man'), 'SPIDER_MAN');
  assert.equal(normalizeVisualTheme('iron_man'), 'IRON_MAN');
  assert.equal(normalizeVisualTheme('black_panther'), 'BLACK_PANTHER');
  assert.equal(normalizeVisualTheme('unknown_theme'), 'DOCTOR_STRANGE');

  assert.equal(getNextVisualTheme('DOCTOR_STRANGE'), 'SPIDER_MAN');
  assert.equal(getNextVisualTheme('SPIDER_MAN'), 'IRON_MAN');
  assert.equal(getNextVisualTheme('IRON_MAN'), 'BLACK_PANTHER');
  assert.equal(getNextVisualTheme('BLACK_PANTHER'), 'CYBERPUNK');
  assert.equal(getNextVisualTheme('CYBERPUNK'), 'DOCTOR_STRANGE');
});

test('getThemeConfig returns unique color palettes and zone labels per theme', () => {
  const configs = VFX_THEME_ORDER.map((id) => getThemeConfig(id));
  const accents = new Set(configs.map((c) => c.accent));
  const zoneLabels = new Set(configs.map((c) => c.zoneLabel));
  assert.equal(accents.size, 5);
  assert.equal(zoneLabels.size, 5);
});

test('computeSpiderWebStrands generates elastic radial anchor strands with catenary sag', () => {
  const strands = computeSpiderWebStrands(480, 270, 960, 540, 8);
  assert.equal(strands.length, 8);
  for (const s of strands) {
    assert.equal(s.x1, 480);
    assert.equal(s.y1, 270);
    assert.ok(s.ctrlY > (s.y1 + s.y2) * 0.5, 'Expected downward catenary sag on silk strand');
  }
});

test('computePantherClawSlashes generates 3 parallel diagonal vibranium claw arcs', () => {
  const slashes = computePantherClawSlashes(480, 270, 80);
  assert.equal(slashes.length, 3);
  const centerSpan = Math.hypot(slashes[1].x2 - slashes[1].x1, slashes[1].y2 - slashes[1].y1);
  const sideSpan = Math.hypot(slashes[0].x2 - slashes[0].x1, slashes[0].y2 - slashes[0].y1);
  assert.ok(centerSpan > sideSpan, 'Center claw slash should be longer than outer claws');
});

test('VfxParticleSystem bounds particle count, applies theme physics, and expires bursts cleanly', () => {
  const sys = new VfxParticleSystem(24, 4);
  sys.emit(200, 200, 'DOCTOR_STRANGE', { count: 40, speed: 90 });
  assert.equal(sys.particles.length, 24);
  const beforeY = sys.particles[0].y;
  sys.step(0.016, 1.0);
  assert.ok(sys.particles[0].gravity < 0);
  assert.notEqual(sys.particles[0].y, beforeY);

  sys.triggerBurst(300, 250, 'BLACK_PANTHER', 1.0);
  assert.equal(sys.bursts.length, 1);
  sys.step(0.016, 2.0);
  assert.equal(sys.bursts.length, 0);
});

test('getBlackPantherEyeStyle switches from stealth violet to glowing yellow when hand is detected', () => {
  const idle = getBlackPantherEyeStyle({ handDetected: false, gesture: 'IDLE', pressed: false });
  assert.equal(idle.detected, false);
  assert.equal(idle.shadowColor, '#A855F7');
  assert.equal(idle.auraColor, null);

  const detectedHand = getBlackPantherEyeStyle({ handDetected: true, gesture: 'IDLE', pressed: false });
  assert.equal(detectedHand.detected, true);
  assert.equal(detectedHand.fillColor, '#FFD60A');
  assert.equal(detectedHand.shadowColor, '#FACC15');
  assert.equal(detectedHand.coreColor, '#FFFBEB');
  assert.ok(detectedHand.auraColor);

  const activePoint = getBlackPantherEyeStyle({ handDetected: false, gesture: 'POINT', pressed: false });
  assert.equal(activePoint.detected, true);
  assert.equal(activePoint.fillColor, '#FFD60A');
});
