import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WALKTHROUGH_STEPS,
  WALKTHROUGH_STORAGE_KEY,
  createWalkthroughController,
  shouldAutoOpenWalkthrough,
} from './gesture_walkthrough.mjs';

test('WALKTHROUGH_STEPS defines Point, Pinch, and Fist with animated SVG markup', () => {
  assert.deepEqual(WALKTHROUGH_STEPS.map((s) => s.id), ['POINT', 'PINCH', 'FIST']);
  for (const step of WALKTHROUGH_STEPS) {
    assert.ok(step.svgMarkup.includes('<svg'), `Expected SVG markup for ${step.id}`);
    assert.ok(step.matchGestures.length > 0);
  }
});

test('createWalkthroughController navigates bounds cleanly and verifies live gestures', () => {
  const ctrl = createWalkthroughController();
  assert.equal(ctrl.getIndex(), 0);
  assert.equal(ctrl.getProgressPercent(), 33);

  // Prev at start stays clamped to 0
  ctrl.prev();
  assert.equal(ctrl.getIndex(), 0);

  // Live POINT gesture verifies step 1
  assert.equal(ctrl.checkLiveGesture('FIST_DRAG'), false);
  assert.equal(ctrl.checkLiveGesture('POINT'), true);
  assert.equal(ctrl.isCompleted('POINT'), true);

  // Step 2: PINCH
  const r2 = ctrl.next();
  assert.equal(r2.done, false);
  assert.equal(r2.step.id, 'PINCH');
  assert.equal(ctrl.checkLiveGesture('PINCH_INDEX'), true);

  // Step 3: FIST
  const r3 = ctrl.next();
  assert.equal(r3.done, false);
  assert.equal(r3.step.id, 'FIST');
  assert.equal(ctrl.checkLiveGesture('FIST_DRAG'), true);
  assert.equal(ctrl.getCompletedCount(), 3);
  assert.equal(ctrl.getProgressPercent(), 100);

  // Next at end signals completion
  const fin = ctrl.next();
  assert.equal(fin.done, true);
});

test('shouldAutoOpenWalkthrough opens automatically for new users and respects seen/query flags', () => {
  assert.equal(WALKTHROUGH_STORAGE_KEY, 'ssj_holomotion_walkthrough_seen');
  assert.equal(shouldAutoOpenWalkthrough({ seenFlag: null, queryString: '' }), true);
  assert.equal(shouldAutoOpenWalkthrough({ seenFlag: '1', queryString: '' }), false);
  assert.equal(shouldAutoOpenWalkthrough({ seenFlag: '1', queryString: '?tour=1' }), true);
  assert.equal(shouldAutoOpenWalkthrough({ seenFlag: null, queryString: '?notour=1' }), false);
  assert.equal(shouldAutoOpenWalkthrough({ seenFlag: null, queryString: '?nosplash=1' }), true);
});

