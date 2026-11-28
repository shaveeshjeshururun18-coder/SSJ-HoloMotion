import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_EMBLEM_SPECS,
  normalizeThemeEmblemId,
  getThemeEmblemSpec,
  computeArcReactorCoils,
  computeSpiderEmblemLegs,
  computeCyberGlitchSlices,
  computeEmblemTimeline,
} from './theme_emblem_splash.mjs';

test('normalizeThemeEmblemId resolves all 5 hero themes and software theme aliases', () => {
  assert.equal(normalizeThemeEmblemId('IRON_MAN'), 'IRON_MAN');
  assert.equal(normalizeThemeEmblemId('stark'), 'IRON_MAN');
  assert.equal(normalizeThemeEmblemId('jarvis'), 'IRON_MAN');
  assert.equal(normalizeThemeEmblemId('SPIDER_MAN'), 'SPIDER_MAN');
  assert.equal(normalizeThemeEmblemId('spiderman'), 'SPIDER_MAN');
  assert.equal(normalizeThemeEmblemId('CYBERPUNK'), 'CYBERPUNK');
  assert.equal(normalizeThemeEmblemId('dark'), 'CYBERPUNK');
  assert.equal(normalizeThemeEmblemId('DOCTOR_STRANGE'), 'DOCTOR_STRANGE');
  assert.equal(normalizeThemeEmblemId('strange'), 'DOCTOR_STRANGE');
  assert.equal(normalizeThemeEmblemId('BLACK_PANTHER'), 'BLACK_PANTHER');
  assert.equal(normalizeThemeEmblemId('panther'), 'BLACK_PANTHER');
  assert.equal(normalizeThemeEmblemId('unknown'), 'BLACK_PANTHER');
});

test('all 5 hero themes define distinct emblems, palettes, and exit styles', () => {
  const keys = Object.keys(THEME_EMBLEM_SPECS);
  assert.deepEqual(keys.sort(), ['BLACK_PANTHER', 'CYBERPUNK', 'DOCTOR_STRANGE', 'IRON_MAN', 'SPIDER_MAN']);

  const accents = new Set();
  const exitStyles = new Set();
  for (const id of keys) {
    const spec = getThemeEmblemSpec(id);
    assert.ok(spec.title.length > 0);
    assert.ok(spec.subtitle.length > 0);
    assert.ok(spec.sparkColors.length >= 4);
    const totalMs = spec.holdMs + spec.exitMs;
    assert.ok(totalMs >= 1000 && totalMs <= 2000, `${id} totalMs (${totalMs}) must be within 1–2s`);
    accents.add(spec.accent);
    exitStyles.add(spec.exitStyle);
  }
  assert.equal(accents.size, 5);
  assert.equal(exitStyles.size, 5);
});

test('computeArcReactorCoils generates symmetrical radial Mark-85 plasma coils', () => {
  const coils = computeArcReactorCoils(400, 300, 120, 10);
  assert.equal(coils.length, 10);
  for (const c of coils) {
    const d1 = Math.hypot(c.x1 - 400, c.y1 - 300);
    const d2 = Math.hypot(c.x2 - 400, c.y2 - 300);
    assert.ok(d2 > d1, 'outer coil point should extend beyond inner coil point');
  }
});

test('computeSpiderEmblemLegs generates 8 symmetrical articulated arachnid legs', () => {
  const legs = computeSpiderEmblemLegs(500, 400, 100);
  assert.equal(legs.length, 8);
  const leftLegs = legs.filter((l) => l.side === -1);
  const rightLegs = legs.filter((l) => l.side === 1);
  assert.equal(leftLegs.length, 4);
  assert.equal(rightLegs.length, 4);

  // Verify mirror symmetry across cx = 500
  for (let i = 0; i < 4; i++) {
    assert.equal(leftLegs[i].points.length, 4);
    assert.equal(rightLegs[i].points.length, 4);
    for (let j = 0; j < 4; j++) {
      const lx = leftLegs[i].points[j].x;
      const rx = rightLegs[i].points[j].x;
      const ly = leftLegs[i].points[j].y;
      const ry = rightLegs[i].points[j].y;
      assert.ok(Math.abs((lx + rx) / 2 - 500) < 1e-6);
      assert.ok(Math.abs(ly - ry) < 1e-6);
    }
  }
});

test('computeCyberGlitchSlices produces bounded deterministic RGB slices', () => {
  const slices = computeCyberGlitchSlices(1280, 720, 0.75, 8);
  assert.equal(slices.length, 8);
  for (const s of slices) {
    assert.ok(s.y >= 0 && s.y <= 720);
    assert.ok(s.height >= 3);
    assert.ok(s.alpha > 0 && s.alpha <= 1);
  }
});

test('computeEmblemTimeline transitions cleanly across enter, showcase, exit, and done phases', () => {
  const enter = computeEmblemTimeline(100, 1280, 620);
  assert.equal(enter.phase, 'enter');
  assert.equal(enter.irisRadiusPct, 0);
  assert.ok(enter.alpha > 0 && enter.alpha <= 1);

  const mid = computeEmblemTimeline(700, 1280, 620);
  assert.equal(mid.phase, 'showcase');
  assert.equal(mid.alpha, 1);
  assert.equal(mid.irisRadiusPct, 0);

  const exit = computeEmblemTimeline(1500, 1280, 620);
  assert.equal(exit.phase, 'exit');
  assert.ok(exit.irisRadiusPct > 50 && exit.irisRadiusPct < 140);
  assert.ok(exit.alpha > 0 && exit.alpha < 1);

  const done = computeEmblemTimeline(2000, 1280, 620);
  assert.equal(done.phase, 'done');
  assert.equal(done.alpha, 0);
  assert.equal(done.irisRadiusPct, 140);
});
