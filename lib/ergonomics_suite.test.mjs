import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTEXT_MODES,
  DEFAULT_ERGONOMICS_CONFIG,
  normalizeErgonomicsConfig,
  applyContextModePreset,
  computePinchFreezeState,
  computeRelativeTrackpadStep,
  computeDwellClickState,
  computeSafetyGuardState,
  evaluateFrameQuality,
  computeMobilePowerProfile,
} from './ergonomics_suite.mjs';

test('normalizeErgonomicsConfig validates mode allowlists and clamps numeric limits', () => {
  const cfg = normalizeErgonomicsConfig({
    contextMode: 'invalid_mode',
    trackingMode: 'relative',
    monitorTarget: 'display_2',
    pinchFreezeMs: 999,
    dwellMs: 100,
    inputPauseMs: 99999,
    wakeHoldMs: -50,
  });
  assert.equal(cfg.contextMode, 'standard');
  assert.equal(cfg.trackingMode, 'relative');
  assert.equal(cfg.monitorTarget, 'display_2');
  assert.equal(cfg.pinchFreezeMs, 320);
  assert.equal(cfg.dwellMs, 450);
  assert.equal(cfg.inputPauseMs, 4000);
  assert.equal(cfg.wakeHoldMs, 0);
});

test('applyContextModePreset configures Presentation, Couch Media, and Accessibility cleanly', () => {
  const acc = applyContextModePreset('accessibility', DEFAULT_ERGONOMICS_CONFIG);
  assert.equal(acc.config.contextMode, 'accessibility');
  assert.equal(acc.config.dwellClick, true);
  assert.equal(acc.config.trackingMode, 'relative');
  assert.equal(acc.preset.label, CONTEXT_MODES.accessibility.label);

  const pres = applyContextModePreset('presentation', acc.config);
  assert.equal(pres.config.contextMode, 'presentation');
  assert.equal(pres.config.dwellClick, false);
  assert.equal(pres.preset.gestures.PINCH_INDEX, 'BROWSER_FORWARD');
  assert.equal(pres.preset.gestures.PINCH_MIDDLE, 'BROWSER_BACK');
});

test('computePinchFreezeState locks cursor on pre-pinch and releases after window or finger open', () => {
  const s1 = computePinchFreezeState({
    enabled: true,
    pinchRatio: 0.08,
    cursorX: 0.42,
    cursorY: 0.61,
    nowMs: 1000,
    freezeMs: 130,
  });
  assert.equal(s1.locked, true);
  assert.equal(s1.x, 0.42);
  assert.equal(s1.y, 0.61);

  // Hand drifts slightly while finishing the pinch -> cursor stays locked at 0.42, 0.61
  const s2 = computePinchFreezeState({
    enabled: true,
    pinchRatio: 0.04,
    cursorX: 0.45,
    cursorY: 0.64,
    nowMs: 1060,
    freezeMs: 130,
    prevState: s1,
  });
  assert.equal(s2.locked, true);
  assert.equal(s2.x, 0.42);
  assert.equal(s2.y, 0.61);

  // After pinch release or timeout -> resumes live tracking
  const s3 = computePinchFreezeState({
    enabled: true,
    pinchRatio: 0.14,
    cursorX: 0.50,
    cursorY: 0.66,
    nowMs: 1120,
    freezeMs: 130,
    prevState: s2,
  });
  assert.equal(s3.locked, false);
  assert.equal(s3.x, 0.50);
});

test('computeRelativeTrackpadStep applies deadzone, acceleration, and clutch recentering', () => {
  // Micro-tremor ignored
  const idle = computeRelativeTrackpadStep({
    handX: 0.501,
    handY: 0.501,
    prevHandX: 0.5,
    prevHandY: 0.5,
    cursorX: 0.5,
    cursorY: 0.5,
  });
  assert.equal(idle.moved, false);
  assert.equal(idle.cursorX, 0.5);

  // Deliberate wrist move advances cursor with acceleration
  const moved = computeRelativeTrackpadStep({
    handX: 0.54,
    handY: 0.50,
    prevHandX: 0.50,
    prevHandY: 0.50,
    cursorX: 0.5,
    cursorY: 0.5,
    sensitivity: 1.2,
  });
  assert.equal(moved.moved, true);
  assert.ok(moved.cursorX > 0.55);

  // Clutched hand reposition leaves cursor frozen while updating prevHand
  const clutched = computeRelativeTrackpadStep({
    handX: 0.30,
    handY: 0.50,
    prevHandX: 0.54,
    prevHandY: 0.50,
    cursorX: moved.cursorX,
    cursorY: moved.cursorY,
    clutched: true,
  });
  assert.equal(clutched.moved, false);
  assert.equal(clutched.cursorX, moved.cursorX);
  assert.equal(clutched.prevHandX, 0.30);
});

test('computeDwellClickState tracks progress, fires once, and enters cooldown', () => {
  const t0 = computeDwellClickState({ enabled: true, cursorX: 0.5, cursorY: 0.5, nowMs: 1000, dwellMs: 800 });
  assert.equal(t0.triggered, false);
  assert.equal(t0.progress, 0);

  const tMid = computeDwellClickState({ enabled: true, cursorX: 0.505, cursorY: 0.502, nowMs: 1400, dwellMs: 800, prevState: t0 });
  assert.equal(tMid.triggered, false);
  assert.ok(tMid.progress >= 0.49 && tMid.progress <= 0.51);

  const tFire = computeDwellClickState({ enabled: true, cursorX: 0.504, cursorY: 0.503, nowMs: 1850, dwellMs: 800, prevState: tMid });
  assert.equal(tFire.triggered, true);

  const tCool = computeDwellClickState({ enabled: true, cursorX: 0.504, cursorY: 0.503, nowMs: 2100, dwellMs: 800, prevState: tFire });
  assert.equal(tCool.triggered, false);
  assert.equal(tCool.progress, 0);
});

test('computeSafetyGuardState pauses on recent physical input and wake-hand entry', () => {
  const typing = computeSafetyGuardState({
    enabled: true,
    nowMs: 5000,
    lastPhysicalInputMs: 4500,
    inputPauseMs: 1500,
    handVisible: true,
    handEnteredAtMs: 2000,
  });
  assert.equal(typing.paused, true);
  assert.equal(typing.reason, 'physical_input');
  assert.equal(typing.remainingMs, 1000);

  const waking = computeSafetyGuardState({
    enabled: true,
    nowMs: 5150,
    lastPhysicalInputMs: 1000,
    inputPauseMs: 1500,
    handVisible: true,
    handEnteredAtMs: 5000,
    wakeHoldMs: 300,
  });
  assert.equal(waking.paused, true);
  assert.equal(waking.reason, 'wake_hold');
  assert.equal(waking.wakeProgress, 0.5);

  const ready = computeSafetyGuardState({
    enabled: true,
    nowMs: 5500,
    lastPhysicalInputMs: 1000,
    handVisible: true,
    handEnteredAtMs: 5000,
    wakeHoldMs: 300,
  });
  assert.equal(ready.paused, false);
  assert.equal(ready.reason, 'ready');
});

test('evaluateFrameQuality detects low light, backlighting, distance issues, and optimal frames', () => {
  const dark = evaluateFrameQuality({ avgLuma: 30, contrastStd: 22, clippedHighRatio: 0.01 });
  assert.equal(dark.status, 'too_dark');
  assert.ok(dark.recommendedGamma > 1.4);

  const backlit = evaluateFrameQuality({ avgLuma: 190, contrastStd: 38, clippedHighRatio: 0.45 });
  assert.equal(backlit.status, 'backlit');

  const far = evaluateFrameQuality({ avgLuma: 120, contrastStd: 48, clippedHighRatio: 0.04, handSpanNorm: 0.07 });
  assert.equal(far.status, 'too_far');

  const ok = evaluateFrameQuality({ avgLuma: 125, contrastStd: 48, clippedHighRatio: 0.05, handSpanNorm: 0.24 });
  assert.equal(ok.status, 'optimal');
});

test('computeMobilePowerProfile recommends OLED Power Saver at low battery and cuts capture load when active', () => {
  const suggest = computeMobilePowerProfile({ powerSaver: false, batteryPct: 22, charging: false });
  assert.equal(suggest.shouldSuggestPowerSaver, true);
  assert.equal(suggest.targetFps, 30);

  const saver = computeMobilePowerProfile({ powerSaver: true, batteryPct: 22, charging: false });
  assert.equal(saver.mode, 'oled_power_saver');
  assert.equal(saver.targetFps, 24);
  assert.equal(saver.captureWidth, 480);
  assert.equal(saver.oledDimEnabled, true);
});
