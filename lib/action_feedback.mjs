/**
 * Pure state, timing, and SVG markup helpers for smooth CSS keyframe
 * completion checkmarks and tactile action feedback across SSJ HoloMotion Studio.
 */

export const FEEDBACK_TONES = Object.freeze({
  SUCCESS: 'success',
  ACCENT: 'accent',
  WARN: 'warn',
  NEUTRAL: 'neutral',
});

export const CHECKMARK_TIMING = Object.freeze({
  circleDurationMs: 320,
  fillDurationMs: 260,
  checkDelayMs: 130,
  checkDurationMs: 260,
  popDurationMs: 420,
  haloDurationMs: 560,
  sparkDelayMs: 170,
  sparkDurationMs: 480,
  taskSweepDurationMs: 620,
  bannerCompleteHoldMs: 1250,
  stageBannerDurationMs: 1550,
});

const VALID_TONES = new Set(Object.values(FEEDBACK_TONES));

/**
 * Normalizes any feedback tone string to a supported FEEDBACK_TONES value.
 * @param {string} tone
 * @returns {'success'|'accent'|'warn'|'neutral'}
 */
export function normalizeFeedbackTone(tone) {
  const key = String(tone || '').trim().toLowerCase();
  if (key === 'ok' || key === 'done' || key === 'complete' || key === 'completed') {
    return FEEDBACK_TONES.SUCCESS;
  }
  if (key === 'warning' || key === 'error' || key === 'danger') {
    return FEEDBACK_TONES.WARN;
  }
  if (key === 'info') {
    return FEEDBACK_TONES.NEUTRAL;
  }
  return VALID_TONES.has(key) ? key : FEEDBACK_TONES.NEUTRAL;
}

/**
 * Computes animation classes, icon kind, and timing parameters for a feedback cue,
 * automatically disabling keyframe playback when prefers-reduced-motion is active.
 *
 * @param {object} [opts]
 * @param {string} [opts.tone='success']
 * @param {boolean} [opts.reducedMotion=false]
 * @param {boolean} [opts.forceCheckmark=false]
 * @param {number} [opts.size=18]
 */
export function resolveFeedbackAnimationConfig({
  tone = FEEDBACK_TONES.SUCCESS,
  reducedMotion = false,
  forceCheckmark = false,
  size = 18,
} = {}) {
  const normalizedTone = normalizeFeedbackTone(tone);
  const useCheckmark = forceCheckmark || normalizedTone === FEEDBACK_TONES.SUCCESS;
  const clampedSize = Math.max(12, Math.min(72, Math.round(Number(size) || 18)));
  const animate = !reducedMotion;

  return {
    tone: normalizedTone,
    iconKind: useCheckmark ? 'checkmark' : 'pulse',
    size: clampedSize,
    animate,
    wrapperClass: animate
      ? `ssj-feedback-icon ssj-feedback-tone-${normalizedTone} is-animate`
      : `ssj-feedback-icon ssj-feedback-tone-${normalizedTone} is-static`,
    containerEnterClass: animate ? 'ssj-action-feedback-enter' : 'ssj-action-feedback-static',
    totalDurationMs: animate
      ? Math.max(
          CHECKMARK_TIMING.circleDurationMs,
          CHECKMARK_TIMING.checkDelayMs + CHECKMARK_TIMING.checkDurationMs,
          CHECKMARK_TIMING.popDurationMs
        )
      : 0,
  };
}

/**
 * Escapes HTML attribute text safely.
 * @param {string} str
 */
function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Generates an inline SVG completion checkmark in a normalized `viewBox="0 0 24 24"`
 * coordinate space (exact circle circumference ~59.7 -> dasharray 60, tick length ~13.5 ->
 * dasharray 16) so CSS keyframe `stroke-dashoffset` animations draw smoothly and reliably
 * across all browsers at any icon size, paired with an inner fill bloom disc, concentric
 * halo ring, and optional 6-ray radial micro-sparks.
 *
 * @param {object} [opts]
 * @param {number} [opts.size=18]
 * @param {string} [opts.tone='success']
 * @param {boolean} [opts.animate=true]
 * @param {boolean} [opts.showHalo=true]
 * @param {boolean} [opts.showSparks=false]
 * @param {string} [opts.ariaLabel='']
 * @returns {string}
 */
export function buildAnimatedCheckmarkSvg({
  size = 18,
  tone = FEEDBACK_TONES.SUCCESS,
  animate = true,
  showHalo = true,
  showSparks = false,
  ariaLabel = '',
} = {}) {
  const normalizedTone = normalizeFeedbackTone(tone);
  const px = Math.max(12, Math.min(72, Math.round(Number(size) || 18)));
  const stateClass = animate ? 'is-animate' : 'is-static';
  const a11yAttrs = ariaLabel
    ? `role="img" aria-label="${escapeAttr(ariaLabel)}"`
    : 'aria-hidden="true"';

  const haloMarkup = showHalo && animate
    ? `<span class="ssj-check-halo" aria-hidden="true"></span>`
    : '';

  const sparkMarkup = showSparks && animate
    ? `<span class="ssj-check-sparks" aria-hidden="true"><i style="--sp-deg:0deg"></i><i style="--sp-deg:60deg"></i><i style="--sp-deg:120deg"></i><i style="--sp-deg:180deg"></i><i style="--sp-deg:240deg"></i><i style="--sp-deg:300deg"></i></span>`
    : '';

  return `<span class="ssj-check-wrap ssj-feedback-tone-${normalizedTone} ${stateClass}" style="width:${px}px;height:${px}px" data-checkmark-state="${animate ? 'animating' : 'settled'}">${haloMarkup}${sparkMarkup}<svg class="ssj-check-svg" viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" ${a11yAttrs}><circle class="ssj-check-bg" cx="12" cy="12" r="9.5" /><circle class="ssj-check-circle" cx="12" cy="12" r="9.5" /><path class="ssj-check-mark" d="M7.4 12.3l3.1 3.1 6.3-6.6" /></svg></span>`;
}

/**
 * Generates an animated action-feedback glyph (pulse dot + subtle ring) for
 * non-success tones (accent, warn, neutral).
 *
 * @param {object} [opts]
 * @param {string} [opts.tone='accent']
 * @param {boolean} [opts.animate=true]
 * @returns {string}
 */
export function buildActionPulseGlyph({
  tone = FEEDBACK_TONES.ACCENT,
  animate = true,
} = {}) {
  const normalizedTone = normalizeFeedbackTone(tone);
  const stateClass = animate ? 'is-animate' : 'is-static';
  return `<span class="ssj-action-pulse-wrap ssj-feedback-tone-${normalizedTone} ${stateClass}" aria-hidden="true"><span class="ssj-action-pulse-ring"></span><span class="ssj-action-pulse-core"></span></span>`;
}

/**
 * Resolves a safe clamped restore duration (ms) for inline button confirmation feedback.
 *
 * @param {number} [durationMs=1250]
 * @param {boolean} [reducedMotion=false]
 * @returns {number}
 */
export function resolveButtonFeedbackDuration(durationMs = 1250, reducedMotion = false) {
  const base = Number.isFinite(Number(durationMs)) ? Number(durationMs) : 1250;
  const clamped = Math.max(600, Math.min(3000, Math.round(base)));
  return reducedMotion ? Math.min(clamped, 1000) : clamped;
}

/**
 * Builds inline button confirmation markup combining the animated completion checkmark
 * with a concise human-readable label (e.g. "Copied", "Applied", "Sent", "Reset").
 *
 * @param {object} [opts]
 * @param {string} [opts.label='Done']
 * @param {string} [opts.tone='success']
 * @param {number} [opts.size=15]
 * @param {boolean} [opts.animate=true]
 * @returns {string}
 */
export function buildButtonFeedbackMarkup({
  label = 'Done',
  tone = FEEDBACK_TONES.SUCCESS,
  size = 15,
  animate = true,
} = {}) {
  const safeLabel = escapeAttr(String(label || 'Done').trim() || 'Done');
  const icon = buildAnimatedCheckmarkSvg({
    size,
    tone,
    animate,
    showHalo: animate,
    showSparks: animate,
  });
  return `<span class="ssj-btn-feedback-content inline-flex items-center justify-center gap-1.5 whitespace-nowrap">${icon}<span>${safeLabel}</span></span>`;
}

/**
 * Detects which step IDs transitioned from incomplete (falsey) to complete (true)
 * between two checklist snapshots so animations fire only on genuine completions.
 *
 * @param {Record<string, boolean>} prevSteps
 * @param {Record<string, boolean>} nextSteps
 * @returns {string[]}
 */
export function detectNewlyCompletedSteps(prevSteps = {}, nextSteps = {}) {
  const prev = prevSteps && typeof prevSteps === 'object' ? prevSteps : {};
  const next = nextSteps && typeof nextSteps === 'object' ? nextSteps : {};
  const newlyCompleted = [];

  for (const key of Object.keys(next)) {
    if (Boolean(next[key]) && !Boolean(prev[key])) {
      newlyCompleted.push(key);
    }
  }
  return newlyCompleted;
}

/**
 * Computes how long a completing checklist banner should stay visible after the final
 * task is checked off so the user sees the full checkmark draw + celebration animation
 * before the banner glides away.
 *
 * @param {object} [opts]
 * @param {boolean} [opts.allDone=false]
 * @param {number} [opts.newlyCompletedCount=0]
 * @param {boolean} [opts.reducedMotion=false]
 * @returns {number} Delay in milliseconds (0 = hide immediately)
 */
export function resolveTaskCompletionHideDelayMs({
  allDone = false,
  newlyCompletedCount = 0,
  reducedMotion = false,
} = {}) {
  if (!allDone || Number(newlyCompletedCount) <= 0) {
    return 0;
  }
  return reducedMotion ? 450 : CHECKMARK_TIMING.bannerCompleteHoldMs;
}
