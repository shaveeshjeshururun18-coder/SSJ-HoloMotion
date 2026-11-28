import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SOFTWARE_THEME_ID,
  SOFTWARE_THEME_ORDER,
  normalizeSoftwareThemeId,
  getSoftwareTheme,
  getNextSoftwareThemeId,
  listSoftwareThemes,
} from './software_themes.mjs';

test('Black Panther Vibranium is the default software theme with dark base mode and splash enabled', () => {
  assert.equal(DEFAULT_SOFTWARE_THEME_ID, 'panther');
  const def = getSoftwareTheme(undefined);
  assert.equal(def.id, 'panther');
  assert.equal(def.baseMode, 'dark');
  assert.equal(def.hasSplash, true);
  assert.equal(def.vfxSyncTheme, 'BLACK_PANTHER');
  assert.equal(def.cssVars['--bg-color'], '#070214');
});

test('normalizeSoftwareThemeId handles aliases and unknown fallbacks cleanly', () => {
  assert.equal(normalizeSoftwareThemeId('vibranium'), 'panther');
  assert.equal(normalizeSoftwareThemeId('BLACK_PANTHER'), 'panther');
  assert.equal(normalizeSoftwareThemeId('SPIDER_MAN'), 'spidey');
  assert.equal(normalizeSoftwareThemeId('spiderman'), 'spidey');
  assert.equal(normalizeSoftwareThemeId('JARVIS'), 'stark');
  assert.equal(normalizeSoftwareThemeId('sanctum'), 'strange');
  assert.equal(normalizeSoftwareThemeId('light'), 'light');
  assert.equal(normalizeSoftwareThemeId('invalid-theme'), 'panther');
});

test('getNextSoftwareThemeId cycles cleanly through all 6 software themes and wraps around', () => {
  const seen = [];
  let curr = SOFTWARE_THEME_ORDER[0];
  for (let i = 0; i < SOFTWARE_THEME_ORDER.length; i += 1) {
    seen.push(curr);
    curr = getNextSoftwareThemeId(curr);
  }
  assert.deepEqual(seen, ['panther', 'spidey', 'stark', 'strange', 'dark', 'light']);
  assert.equal(curr, 'panther');
});

test('listSoftwareThemes returns complete theme configs with baseMode and CSS custom properties', () => {
  const themes = listSoftwareThemes();
  assert.equal(themes.length, 6);
  for (const theme of themes) {
    assert.ok(theme.baseMode === 'dark' || theme.baseMode === 'light');
    assert.ok(theme.cssVars['--bg-color']);
    assert.ok(theme.cssVars['--text-color']);
    assert.ok(theme.cssVars['--sw-accent']);
  }
  assert.equal(getSoftwareTheme('light').baseMode, 'light');
  assert.equal(getSoftwareTheme('spidey').vfxSyncTheme, 'SPIDER_MAN');
});
