import test from 'node:test';
import assert from 'node:assert/strict';
import {
  scoreCommand,
  filterCommands,
  groupCommandsByCategory,
  moveSelectionIndex,
  buildDefaultStudioCommands,
} from './command_palette.mjs';

test('scoreCommand prioritizes exact and prefix matches over fuzzy subsequence', () => {
  const exact = { id: '1', title: 'Mini-HUD', category: 'Quick Actions' };
  const prefix = { id: '2', title: 'Mini-HUD Overlay', category: 'Quick Actions' };
  const subseq = { id: '3', title: 'M_i_n_i_H_U_D', category: 'Quick Actions' };
  const miss = { id: '4', title: 'Audio Settings', category: 'Quick Actions' };

  const sExact = scoreCommand(exact, 'mini-hud');
  const sPrefix = scoreCommand(prefix, 'mini-hud');
  const sSubseq = scoreCommand(subseq, 'minihud');
  const sMiss = scoreCommand(miss, 'mini-hud');

  assert.ok(sExact > sPrefix, 'exact should beat prefix');
  assert.ok(sPrefix > sSubseq, 'prefix should beat subsequence');
  assert.equal(sMiss, -1, 'non-match should return -1');
});

test('filterCommands supports multi-word keyword queries and respects limit', () => {
  const cmds = buildDefaultStudioCommands({
    appProfiles: [
      { id: 'youtube', label: 'YouTube', description: 'Media playback & scrub', keywords: ['video', 'media'] },
      { id: 'github', label: 'GitHub', description: 'Code review & tabs', keywords: ['code', 'pr', 'git'] },
    ],
    vfxThemes: [
      { id: 'IRON_MAN', name: 'Iron Man', subtitle: 'Mark-85 Arc Reactor HUD' },
      { id: 'HARRY_POTTER', name: 'Harry Potter', subtitle: 'Lumos Wand Sparks' },
    ],
  });

  const ytResults = filterCommands(cmds, 'youtube media');
  assert.ok(ytResults.length >= 1);
  assert.equal(ytResults[0].id, 'profile:youtube');

  const vfxResults = filterCommands(cmds, 'lumos');
  assert.equal(vfxResults[0].id, 'vfx:HARRY_POTTER');

  const nearbyResults = filterCommands(cmds, 'nearby phone');
  assert.equal(nearbyResults[0].id, 'tools:nearby-devices');

  const capped = filterCommands(cmds, '', 5);
  assert.equal(capped.length, 5);
});

test('groupCommandsByCategory preserves canonical category ordering and skips empty buckets', () => {
  const grouped = groupCommandsByCategory([
    { id: 'a', category: 'Appearance', title: 'Dark' },
    { id: 'b', category: 'Quick Actions', title: 'Pause' },
    { id: 'c', category: 'App Profiles', title: 'YouTube' },
  ]);
  assert.deepEqual(
    grouped.map((g) => g.category),
    ['Quick Actions', 'App Profiles', 'Appearance']
  );
});

test('moveSelectionIndex wraps cleanly in both directions and handles empty lists', () => {
  assert.equal(moveSelectionIndex(0, -1, 5), 4);
  assert.equal(moveSelectionIndex(4, 1, 5), 0);
  assert.equal(moveSelectionIndex(2, 1, 5), 3);
  assert.equal(moveSelectionIndex(0, 1, 0), -1);
});
