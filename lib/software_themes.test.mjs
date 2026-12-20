import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SOFTWARE_THEME_ID,
  SOFTWARE_THEME_ORDER,
  normalizeSoftwareThemeId,
  getSoftwareTheme,
  getSoftwareThemeForVfx,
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

test('normalizeSoftwareThemeId handles all 11 theme aliases and unknown fallbacks cleanly', () => {
  assert.equal(normalizeSoftwareThemeId('vibranium'), 'panther');
  assert.equal(normalizeSoftwareThemeId('BLACK_PANTHER'), 'panther');
  assert.equal(normalizeSoftwareThemeId('HARRY_POTTER'), 'hogwarts');
  assert.equal(normalizeSoftwareThemeId('wizarding'), 'hogwarts');
  assert.equal(normalizeSoftwareThemeId('SPIDER_MAN'), 'spidey');
  assert.equal(normalizeSoftwareThemeId('spiderman'), 'spidey');
  assert.equal(normalizeSoftwareThemeId('JARVIS'), 'stark');
  assert.equal(normalizeSoftwareThemeId('sanctum'), 'strange');
  assert.equal(normalizeSoftwareThemeId('SPEED_FORCE'), 'flash');
  assert.equal(normalizeSoftwareThemeId('gotham'), 'batman');
  assert.equal(normalizeSoftwareThemeId('asgard'), 'thor');
  assert.equal(normalizeSoftwareThemeId('krypton'), 'superman');
  assert.equal(normalizeSoftwareThemeId('cyberpunk'), 'dark');
  assert.equal(normalizeSoftwareThemeId('light'), 'light');
  assert.equal(normalizeSoftwareThemeId('invalid-theme'), 'panther');
});

test('getNextSoftwareThemeId cycles cleanly through all 11 software themes and wraps around', () => {
  const seen = [];
  let curr = SOFTWARE_THEME_ORDER[0];
  for (let i = 0; i < SOFTWARE_THEME_ORDER.length; i += 1) {
    seen.push(curr);
    curr = getNextSoftwareThemeId(curr);
  }
  assert.deepEqual(seen, [
    'panther',
    'hogwarts',
    'spidey',
    'stark',
    'strange',
    'flash',
    'batman',
    'thor',
    'superman',
    'dark',
    'light',
  ]);
  assert.equal(curr, 'panther');
});

test('listSoftwareThemes returns complete 11-theme configs with swatches, contrast foregrounds, and VFX sync', () => {
  const themes = listSoftwareThemes();
  assert.equal(themes.length, 11);
  for (const theme of themes) {
    assert.ok(theme.baseMode === 'dark' || theme.baseMode === 'light');
    assert.ok(theme.accentFg, `${theme.id} missing accentFg`);
    assert.equal(theme.previewColors.length, 4, `${theme.id} should expose 4 preview palette stops`);
    assert.ok(theme.cssVars['--bg-color']);
    assert.ok(theme.cssVars['--text-color']);
    assert.ok(theme.cssVars['--sw-accent']);
    assert.ok(theme.category === 'hero' || theme.category === 'core');
  }
  assert.equal(getSoftwareTheme('light').baseMode, 'light');
  assert.equal(getSoftwareTheme('spidey').vfxSyncTheme, 'SPIDER_MAN');
  assert.equal(getSoftwareTheme('hogwarts').vfxSyncTheme, 'HARRY_POTTER');
  assert.equal(getSoftwareTheme('flash').vfxSyncTheme, 'FLASH');
  assert.equal(getSoftwareTheme('batman').vfxSyncTheme, 'BATMAN');
  assert.equal(getSoftwareTheme('thor').vfxSyncTheme, 'THOR');
  assert.equal(getSoftwareTheme('superman').vfxSyncTheme, 'SUPERMAN');
});

test('getSoftwareThemeForVfx maps every VFX universe to its matching Studio UI skin', () => {
  assert.equal(getSoftwareThemeForVfx('BLACK_PANTHER')?.id, 'panther');
  assert.equal(getSoftwareThemeForVfx('HARRY_POTTER')?.id, 'hogwarts');
  assert.equal(getSoftwareThemeForVfx('SPIDER_MAN')?.id, 'spidey');
  assert.equal(getSoftwareThemeForVfx('IRON_MAN')?.id, 'stark');
  assert.equal(getSoftwareThemeForVfx('DOCTOR_STRANGE')?.id, 'strange');
  assert.equal(getSoftwareThemeForVfx('FLASH')?.id, 'flash');
  assert.equal(getSoftwareThemeForVfx('BATMAN')?.id, 'batman');
  assert.equal(getSoftwareThemeForVfx('THOR')?.id, 'thor');
  assert.equal(getSoftwareThemeForVfx('SUPERMAN')?.id, 'superman');
  assert.equal(getSoftwareThemeForVfx('CYBERPUNK')?.id, 'dark');
  assert.equal(getSoftwareThemeForVfx('UNKNOWN'), null);
});
