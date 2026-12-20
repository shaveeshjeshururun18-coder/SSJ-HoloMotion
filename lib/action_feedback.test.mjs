import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEEDBACK_TONES,
  CHECKMARK_TIMING,
  normalizeFeedbackTone,
  resolveFeedbackAnimationConfig,
  buildAnimatedCheckmarkSvg,
  buildActionPulseGlyph,
  buildButtonFeedbackMarkup,
  resolveButtonFeedbackDuration,
  detectNewlyCompletedSteps,
  resolveTaskCompletionHideDelayMs,
} from './action_feedback.mjs';

test('normalizeFeedbackTone maps aliases and defaults safely', () => {
  assert.equal(normalizeFeedbackTone('success'), FEEDBACK_TONES.SUCCESS);
  assert.equal(normalizeFeedbackTone('completed'), FEEDBACK_TONES.SUCCESS);
  assert.equal(normalizeFeedbackTone('warning'), FEEDBACK_TONES.WARN);
  assert.equal(normalizeFeedbackTone('info'), FEEDBACK_TONES.NEUTRAL);
  assert.equal(normalizeFeedbackTone('unknown'), FEEDBACK_TONES.NEUTRAL);
});

test('resolveFeedbackAnimationConfig selects checkmark for success and respects reduced motion', () => {
  const normal = resolveFeedbackAnimationConfig({ tone: 'success', reducedMotion: false, size: 20 });
  assert.equal(normal.iconKind, 'checkmark');
  assert.equal(normal.animate, true);
  assert.equal(normal.size, 20);
  assert.ok(normal.wrapperClass.includes('is-animate'));
  assert.ok(normal.totalDurationMs >= CHECKMARK_TIMING.circleDurationMs);

  const reduced = resolveFeedbackAnimationConfig({ tone: 'success', reducedMotion: true, size: 20 });
  assert.equal(reduced.animate, false);
  assert.equal(reduced.totalDurationMs, 0);
  assert.ok(reduced.wrapperClass.includes('is-static'));

  const accent = resolveFeedbackAnimationConfig({ tone: 'accent', reducedMotion: false });
  assert.equal(accent.iconKind, 'pulse');
  assert.equal(accent.tone, 'accent');
});

test('buildAnimatedCheckmarkSvg emits exact viewBox="0 0 24 24" geometry, fill bloom disc, halo, and 6-ray spark burst', () => {
  const animated = buildAnimatedCheckmarkSvg({
    size: 22,
    tone: 'success',
    animate: true,
    showSparks: true,
    ariaLabel: 'Completed',
  });
  assert.ok(animated.includes('viewBox="0 0 24 24"'));
  assert.ok(animated.includes('r="9.5"'));
  assert.ok(!animated.includes('pathLength='));
  assert.ok(animated.includes('ssj-check-bg'));
  assert.ok(animated.includes('ssj-check-circle'));
  assert.ok(animated.includes('ssj-check-mark'));
  assert.ok(animated.includes('ssj-check-halo'));
  assert.ok(animated.includes('ssj-check-sparks'));
  assert.equal((animated.match(/--sp-deg:/g) || []).length, 6);
  assert.ok(animated.includes('width="22"'));
  assert.ok(animated.includes('aria-label="Completed"'));

  const staticSvg = buildAnimatedCheckmarkSvg({ size: 16, animate: false, showSparks: true });
  assert.ok(staticSvg.includes('is-static'));
  assert.ok(!staticSvg.includes('ssj-check-halo'));
  assert.ok(!staticSvg.includes('ssj-check-sparks'));
});

test('buildButtonFeedbackMarkup and resolveButtonFeedbackDuration produce safe inline confirmation states', () => {
  const html = buildButtonFeedbackMarkup({ label: 'Copied', tone: 'success', size: 15, animate: true });
  assert.ok(html.includes('ssj-btn-feedback-content'));
  assert.ok(html.includes('ssj-check-svg'));
  assert.ok(html.includes('Copied'));
  assert.equal(resolveButtonFeedbackDuration(1250, false), 1250);
  assert.equal(resolveButtonFeedbackDuration(100, false), 600);
  assert.equal(resolveButtonFeedbackDuration(9999, false), 3000);
  assert.equal(resolveButtonFeedbackDuration(2000, true), 1000);
});

test('buildActionPulseGlyph outputs accessible pulse indicator markup', () => {
  const html = buildActionPulseGlyph({ tone: 'accent', animate: true });
  assert.ok(html.includes('ssj-action-pulse-wrap'));
  assert.ok(html.includes('ssj-feedback-tone-accent'));
  assert.ok(html.includes('is-animate'));
});

test('detectNewlyCompletedSteps identifies only steps transitioning from false to true', () => {
  const newlyDone = detectNewlyCompletedSteps(
    { cameraReady: true, triedGesture: false, pickedMode: false },
    { cameraReady: true, triedGesture: true, pickedMode: false }
  );
  assert.deepEqual(newlyDone, ['triedGesture']);

  const noneDone = detectNewlyCompletedSteps(
    { cameraReady: true, triedGesture: true },
    { cameraReady: true, triedGesture: true }
  );
  assert.deepEqual(noneDone, []);
});

test('resolveTaskCompletionHideDelayMs preserves celebration hold only on fresh final-task completion', () => {
  assert.equal(
    resolveTaskCompletionHideDelayMs({ allDone: true, newlyCompletedCount: 1, reducedMotion: false }),
    CHECKMARK_TIMING.bannerCompleteHoldMs
  );
  assert.equal(
    resolveTaskCompletionHideDelayMs({ allDone: true, newlyCompletedCount: 1, reducedMotion: true }),
    450
  );
  assert.equal(
    resolveTaskCompletionHideDelayMs({ allDone: true, newlyCompletedCount: 0, reducedMotion: false }),
    0
  );
  assert.equal(
    resolveTaskCompletionHideDelayMs({ allDone: false, newlyCompletedCount: 1, reducedMotion: false }),
    0
  );
});
