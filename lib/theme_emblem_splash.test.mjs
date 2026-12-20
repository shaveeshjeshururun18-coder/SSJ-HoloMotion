import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_EMBLEM_SPECS,
  normalizeThemeEmblemId,
  getThemeEmblemSpec,
  computeArcReactorCoils,
  computeSpiderEmblemLegs,
  computeCyberGlitchSlices,
  computeDeathlyHallowsGeometry,
  computeLightningBoltPath,
  computeBatEmblemSilhouette,
  computeBifrostBeams,
  computeHouseOfElCrest,
  computeEmblemTimeline,
} from './theme_emblem_splash.mjs';

test('normalizeThemeEmblemId resolves all 10 hero/wizarding themes and aliases', () => {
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
  assert.equal(normalizeThemeEmblemId('HARRY_POTTER'), 'HARRY_POTTER');
  assert.equal(normalizeThemeEmblemId('hogwarts'), 'HARRY_POTTER');
  assert.equal(normalizeThemeEmblemId('lumos'), 'HARRY_POTTER');
  assert.equal(normalizeThemeEmblemId('FLASH'), 'FLASH');
  assert.equal(normalizeThemeEmblemId('speedforce'), 'FLASH');
  assert.equal(normalizeThemeEmblemId('BATMAN'), 'BATMAN');
  assert.equal(normalizeThemeEmblemId('gotham'), 'BATMAN');
  assert.equal(normalizeThemeEmblemId('THOR'), 'THOR');
  assert.equal(normalizeThemeEmblemId('stormbreaker'), 'THOR');
  assert.equal(normalizeThemeEmblemId('SUPERMAN'), 'SUPERMAN');
  assert.equal(normalizeThemeEmblemId('krypton'), 'SUPERMAN');
  assert.equal(normalizeThemeEmblemId('unknown'), 'BLACK_PANTHER');
});

test('all 10 themes define distinct emblems, palettes, spark styles, and exit styles', () => {
  const keys = Object.keys(THEME_EMBLEM_SPECS);
  assert.deepEqual(keys.sort(), [
    'BATMAN',
    'BLACK_PANTHER',
    'CYBERPUNK',
    'DOCTOR_STRANGE',
    'FLASH',
    'HARRY_POTTER',
    'IRON_MAN',
    'SPIDER_MAN',
    'SUPERMAN',
    'THOR',
  ]);

  const accents = new Set();
  const exitStyles = new Set();
  const sparkStyles = new Set();
  for (const id of keys) {
    const spec = getThemeEmblemSpec(id);
    assert.ok(spec.title.length > 0);
    assert.ok(spec.subtitle.length > 0);
    assert.ok(spec.sparkColors.length >= 4);
    assert.ok(spec.sparkStyle.length > 0);
    const totalMs = spec.holdMs + spec.exitMs;
    assert.ok(totalMs >= 1000 && totalMs <= 2000, `${id} totalMs (${totalMs}) must be within 1–2s`);
    accents.add(spec.accent);
    exitStyles.add(spec.exitStyle);
    sparkStyles.add(spec.sparkStyle);
  }
  assert.equal(accents.size, 10);
  assert.equal(exitStyles.size, 10);
  assert.equal(sparkStyles.size, 10);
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

test('computeDeathlyHallowsGeometry computes equilateral cloak triangle, inscribed stone, and Elder Wand', () => {
  const g = computeDeathlyHallowsGeometry(600, 320, 120);
  assert.equal(g.triangle.length, 3);
  const [top, right, left] = g.triangle;
  const sideA = Math.hypot(right.x - top.x, right.y - top.y);
  const sideB = Math.hypot(left.x - top.x, left.y - top.y);
  const sideC = Math.hypot(right.x - left.x, right.y - left.y);
  assert.ok(Math.abs(sideA - sideB) < 1e-6);
  assert.ok(Math.abs(sideA - sideC) < 1e-6);
  assert.equal(g.stone.cx, 600);
  assert.ok(g.stone.radius > 0 && g.stone.cy + g.stone.radius <= right.y + 1e-6);
  assert.equal(g.wand.x1, 600);
  assert.equal(g.wand.x2, 600);
  assert.ok(g.wand.y1 < top.y && g.wand.y2 > right.y);
});

test('computeLightningBoltPath, computeBatEmblemSilhouette, computeBifrostBeams, and computeHouseOfElCrest return valid geometry', () => {
  const bolt = computeLightningBoltPath(400, 300, 100);
  assert.equal(bolt.length, 7);
  assert.deepEqual(bolt[0], bolt[6]);

  const bat = computeBatEmblemSilhouette(500, 300, 100);
  assert.ok(bat.length >= 20);
  // Top-center and bottom-center sit on mirror axis cx = 500
  assert.equal(bat[0].x, 500);

  const beams = computeBifrostBeams(500, 300, 100, 9);
  assert.equal(beams.length, 9);
  for (const b of beams) {
    const dIn = Math.hypot(b.innerX - 500, b.innerY - 300);
    const dOut = Math.hypot(b.outerX - 500, b.outerY - 300);
    assert.ok(dOut > dIn);
  }

  const crest = computeHouseOfElCrest(500, 300, 100);
  assert.equal(crest.outer.length, 5);
  assert.equal(crest.inner.length, 5);
  assert.equal(crest.outer[3].x, 500);
  assert.ok(crest.outer[3].y > 300);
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
