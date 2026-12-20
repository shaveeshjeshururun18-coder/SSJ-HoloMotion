import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeGestureToken,
  isActiveGestureToken,
  resolveHudPulseState,
} from './hud_pulse_state.mjs';

test('normalizeGestureToken and isActiveGestureToken distinguish idle vs engaged gestures', () => {
  assert.equal(normalizeGestureToken('  pinch_index '), 'PINCH_INDEX');
  assert.equal(normalizeGestureToken(null), 'IDLE');
  assert.equal(isActiveGestureToken('IDLE'), false);
  assert.equal(isActiveGestureToken('none'), false);
  assert.equal(isActiveGestureToken(''), false);
  assert.equal(isActiveGestureToken('POINT'), true);
  assert.equal(isActiveGestureToken('PINCH_INDEX'), true);
});

test('resolveHudPulseState maps stopped, paused, live, and active gesture modes cleanly', () => {
  assert.deepEqual(
    resolveHudPulseState({ isTrackingActive: false, isPaused: false, activeGesture: 'POINT', handCount: 1 }),
    { hudMode: 'stopped', gestureState: 'stopped', isGestureActive: false, gestureToken: 'IDLE' }
  );

  assert.deepEqual(
    resolveHudPulseState({ isTrackingActive: true, isPaused: true, activeGesture: 'POINT', handCount: 1 }),
    { hudMode: 'paused', gestureState: 'paused', isGestureActive: false, gestureToken: 'POINT' }
  );

  assert.deepEqual(
    resolveHudPulseState({ isTrackingActive: true, isPaused: false, activeGesture: 'IDLE', handCount: 0 }),
    { hudMode: 'live', gestureState: 'idle', isGestureActive: false, gestureToken: 'IDLE' }
  );

  assert.deepEqual(
    resolveHudPulseState({ isTrackingActive: true, isPaused: false, activeGesture: 'PINCH_INDEX', handCount: 1 }),
    { hudMode: 'active', gestureState: 'active', isGestureActive: true, gestureToken: 'PINCH_INDEX' }
  );

  assert.deepEqual(
    resolveHudPulseState({ isTrackingActive: true, isPaused: false, activeGesture: 'IDLE', handCount: 1 }),
    { hudMode: 'active', gestureState: 'active', isGestureActive: true, gestureToken: 'IDLE' }
  );
});
