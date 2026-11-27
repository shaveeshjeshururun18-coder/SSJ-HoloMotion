import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VFX_THEME_ORDER,
  VfxParticleSystem,
  computeSpiderWebStrands,
  getNextVisualTheme,
  getThemeConfig,
  normalizeVisualTheme,
} from './vfx_themes.mjs';

test('normalizeVisualTheme and getNextVisualTheme cycle through all 4 distinct themes', () => {
  assert.deepEqual(VFX_THEME_ORDER, ['DOCTOR_STRANGE', 'SPIDER_MAN', 'IRON_MAN', 'CYBERPUNK']);
  assert.equal(normalizeVisualTheme('spider_man'), 'SPIDER_MAN');
  assert.equal(normalizeVisualTheme('iron_man'), 'IRON_MAN');
  assert.equal(normalizeVisualTheme('unknown_theme'), 'DOCTOR_STRANGE');

  assert.equal(getNextVisualTheme('DOCTOR_STRANGE'), 'SPIDER_MAN');
  assert.equal(getNextVisualTheme('SPIDER_MAN'), 'IRON_MAN');
  assert.equal(getNextVisualTheme('IRON_MAN'), 'CYBERPUNK');
  assert.equal(getNextVisualTheme('CYBERPUNK'), 'DOCTOR_STRANGE');
});

test('getThemeConfig returns unique color palettes and zone labels per theme', () => {
  const configs = VFX_THEME_ORDER.map((id) => getThemeConfig(id));
  const accents = new Set(configs.map((c) => c.accent));
  const zoneLabels = new Set(configs.map((c) => c.zoneLabel));
  assert.equal(accents.size, 4);
  assert.equal(zoneLabels.size, 4);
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

test('VfxParticleSystem bounds particle count, applies theme physics, and expires bursts cleanly', () => {
  const sys = new VfxParticleSystem(24, 4);
  sys.emit(200, 200, 'DOCTOR_STRANGE', { count: 40, speed: 90 });
  assert.equal(sys.particles.length, 24);
  const beforeY = sys.particles[0].y;
  sys.step(0.016, 1.0);
  // Doctor Strange embers float upward under negative thermal gravity
  assert.ok(sys.particles[0].gravity < 0);
  assert.notEqual(sys.particles[0].y, beforeY);

  sys.triggerBurst(300, 250, 'IRON_MAN', 1.0);
  assert.equal(sys.bursts.length, 1);
  sys.step(0.016, 2.0);
  assert.equal(sys.bursts.length, 0);
});
