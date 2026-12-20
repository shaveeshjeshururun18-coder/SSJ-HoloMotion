import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_RELEASE_VERSION,
  WHATS_NEW_ITEMS,
  getTimeGreeting,
  buildEntryGreetingToast,
  computeFirstRunChecklistState,
  shouldShowWhatsNewDot,
  buildHardwareOsdMessage,
  needsCameraPermissionPrimer,
  buildMobileEntryGreeting,
} from './entry_experience.mjs';

test('getTimeGreeting maps hours across morning, afternoon, evening, and night', () => {
  assert.equal(getTimeGreeting(8), 'Good morning');
  assert.equal(getTimeGreeting(14), 'Good afternoon');
  assert.equal(getTimeGreeting(19), 'Good evening');
  assert.equal(getTimeGreeting(2), 'Welcome back');
  assert.equal(getTimeGreeting(NaN), 'Welcome back');
});

test('buildEntryGreetingToast distinguishes first visit from returning hardware readiness', () => {
  const first = buildEntryGreetingToast({ isFirstVisit: true, cameraReady: true, pinchFreeze: true });
  assert.equal(first.variant, 'first_visit');
  assert.equal(first.actionId, 'start_tour');
  assert.match(first.title, /Welcome/);

  const returning = buildEntryGreetingToast({
    isFirstVisit: false,
    hour: 19,
    contextModeLabel: 'Slides',
    cameraLabel: 'Camera 0',
    cameraReady: true,
    pinchFreeze: true,
  });
  assert.equal(returning.variant, 'returning');
  assert.match(returning.title, /Good evening/);
  assert.match(returning.message, /Camera 0 live/);
  assert.match(returning.message, /Slides Mode/);
  assert.equal(returning.actionId, 'cycle_mode');

  const noCam = buildEntryGreetingToast({ isFirstVisit: false, hour: 10, cameraReady: false });
  assert.equal(noCam.actionId, 'browser_cam');
});

test('computeFirstRunChecklistState tracks 3 steps and auto-hides when complete or dismissed', () => {
  const initial = computeFirstRunChecklistState({ cameraReady: true });
  assert.equal(initial.completedCount, 1);
  assert.equal(initial.totalCount, 3);
  assert.equal(initial.allDone, false);
  assert.equal(initial.shouldShow, true);

  const done = computeFirstRunChecklistState({
    cameraReady: true,
    triedGesture: true,
    pickedMode: true,
  });
  assert.equal(done.completedCount, 3);
  assert.equal(done.allDone, true);
  assert.equal(done.shouldShow, false);

  const dismissed = computeFirstRunChecklistState({ dismissed: true });
  assert.equal(dismissed.shouldShow, false);
});

test('shouldShowWhatsNewDot shows dot only for unseen release version and WHATS_NEW_ITEMS is populated', () => {
  assert.ok(WHATS_NEW_ITEMS.length >= 3);
  assert.equal(shouldShowWhatsNewDot('', APP_RELEASE_VERSION), true);
  assert.equal(shouldShowWhatsNewDot('2026.01.0', APP_RELEASE_VERSION), true);
  assert.equal(shouldShowWhatsNewDot(APP_RELEASE_VERSION, APP_RELEASE_VERSION), false);
});

test('buildHardwareOsdMessage validates tone and clamps duration', () => {
  const osd = buildHardwareOsdMessage({
    eventType: 'mode_switch',
    title: 'Slides Mode Active',
    detail: 'Laser pointer & slide gestures enabled',
    tone: 'accent',
    durationMs: 99999,
  });
  assert.equal(osd.tone, 'accent');
  assert.equal(osd.durationMs, 6000);

  const fallback = buildHardwareOsdMessage({ tone: 'invalid', durationMs: 200 });
  assert.equal(fallback.tone, 'neutral');
  assert.equal(fallback.durationMs, 1400);
});

test('needsCameraPermissionPrimer avoids prompting when already granted or primed', () => {
  assert.equal(needsCameraPermissionPrimer({ alreadyPrimed: false, permissionState: 'prompt' }), true);
  assert.equal(needsCameraPermissionPrimer({ alreadyPrimed: true, permissionState: 'prompt' }), false);
  assert.equal(needsCameraPermissionPrimer({ alreadyPrimed: false, permissionState: 'granted' }), false);
});

test('buildMobileEntryGreeting produces concise mobile entry messages', () => {
  const first = buildMobileEntryGreeting({ isFirstVisit: true });
  assert.equal(first.variant, 'first_visit');
  assert.match(first.text, /Welcome/);

  const ret = buildMobileEntryGreeting({ isFirstVisit: false, hour: 20, powerSaver: true, batteryPct: 84 });
  assert.equal(ret.variant, 'returning');
  assert.match(ret.text, /Good evening/);
  assert.match(ret.text, /OLED Saver ON/);
  assert.match(ret.text, /84% battery/);
});
