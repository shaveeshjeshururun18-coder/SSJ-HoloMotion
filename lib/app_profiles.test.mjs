import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_PROFILES,
  getAppProfileById,
  detectProfileForApp,
  buildProfileUpdatePayloads,
} from './app_profiles.mjs';

test('APP_PROFILES defines 5 distinct profiles with complete RIGHT and LEFT mappings', () => {
  assert.equal(APP_PROFILES.length, 5);
  const ids = new Set(APP_PROFILES.map((p) => p.id));
  assert.equal(ids.size, 5);

  for (const profile of APP_PROFILES) {
    assert.ok(profile.gestures.RIGHT.POINT, `${profile.id} missing RIGHT.POINT`);
    assert.ok(profile.gestures.LEFT.POINT, `${profile.id} missing LEFT.POINT`);
    assert.equal(Object.keys(profile.gestures.RIGHT).length, 10);
    assert.equal(Object.keys(profile.gestures.LEFT).length, 10);
  }
});

test('detectProfileForApp matches browser tabs by title and native apps by process', () => {
  assert.equal(detectProfileForApp('chrome.exe', 'Lo-Fi Beats - YouTube').id, 'youtube');
  assert.equal(detectProfileForApp('msedge.exe', 'shaveesh/SSJ-HoloMotion · GitHub').id, 'github');
  assert.equal(detectProfileForApp('Code.exe', 'server_app.py - Visual Studio Code').id, 'github');
  assert.equal(detectProfileForApp('POWERPNT.EXE', 'Q4 Pitch Deck').id, 'docs');
  assert.equal(detectProfileForApp('Spotify.exe', 'Discover Weekly').id, 'spotify');
  assert.equal(detectProfileForApp('notepad.exe', 'Untitled').id, 'default');
});

test('getAppProfileById falls back safely to default profile', () => {
  assert.equal(getAppProfileById('youtube').id, 'youtube');
  assert.equal(getAppProfileById('unknown-app').id, 'default');
});

test('buildProfileUpdatePayloads produces 20 valid hand/gesture/action entries', () => {
  const payloads = buildProfileUpdatePayloads('github');
  assert.equal(payloads.length, 20);
  const middleRight = payloads.find((p) => p.hand === 'RIGHT' && p.gesture === 'PINCH_MIDDLE');
  assert.equal(middleRight.action, 'MIDDLE_CLICK');
});
