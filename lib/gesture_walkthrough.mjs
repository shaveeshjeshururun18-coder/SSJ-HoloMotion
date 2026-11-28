/**
 * SSJ HoloMotion — Interactive Gesture Walkthrough Step Machine & Animated SVG Library
 * Walks new users through the 3 primary gestures: POINT, PINCH, and FIST.
 */

export const WALKTHROUGH_STEPS = [
  {
    id: 'POINT',
    stepNumber: 1,
    badge: 'STEP 1 OF 3 · CURSOR STEERING',
    title: 'Point to Steer the Cursor',
    subtitle: 'Raise your index finger inside the active ergonomic zone.',
    tip: 'Your cursor uses normalized 1€ + 120 Hz Kalman smoothing — move slowly for pixel precision or flick quickly to cross the screen.',
    matchGestures: ['POINT'],
    actionLabel: 'Move Cursor',
    svgMarkup: `
      <svg viewBox="0 0 280 180" class="w-full h-full" role="img" aria-label="Animated Point Gesture Icon">
        <defs>
          <radialGradient id="hm-point-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C8FF00" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#C8FF00" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Ergonomic zone guide -->
        <rect x="24" y="18" width="232" height="144" rx="14" fill="none" stroke="#C8FF00" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="6 6"/>
        <!-- Motion path -->
        <path d="M 68 96 Q 140 36 212 88" fill="none" stroke="#C8FF00" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="5 5"/>
        <!-- Gliding target + pointing hand -->
        <g class="hm-point-glide">
          <circle cx="140" cy="64" r="24" fill="url(#hm-point-glow)"/>
          <circle cx="140" cy="64" r="11" fill="none" stroke="#C8FF00" stroke-width="2.2"/>
          <line x1="124" y1="64" x2="156" y2="64" stroke="#C8FF00" stroke-width="1.5"/>
          <line x1="140" y1="48" x2="140" y2="80" stroke="#C8FF00" stroke-width="1.5"/>
          <!-- Stylized hand with extended index finger -->
          <g transform="translate(140, 68)">
            <!-- Palm -->
            <rect x="-18" y="28" width="42" height="44" rx="14" fill="#F6F4EF" stroke="#170B3B" stroke-width="3"/>
            <!-- Extended Index Finger -->
            <rect x="-8" y="-4" width="16" height="42" rx="8" fill="#C8FF00" stroke="#170B3B" stroke-width="3"/>
            <circle cx="0" cy="4" r="4" fill="#170B3B"/>
            <!-- Curled Middle, Ring, Pinky -->
            <rect x="9" y="22" width="12" height="20" rx="6" fill="#DEC5F8" stroke="#170B3B" stroke-width="2.5"/>
            <rect x="20" y="26" width="11" height="18" rx="5.5" fill="#DEC5F8" stroke="#170B3B" stroke-width="2.5"/>
            <!-- Thumb tucked -->
            <rect x="-24" y="34" width="14" height="22" rx="7" transform="rotate(-18 -17 45)" fill="#F6F4EF" stroke="#170B3B" stroke-width="2.5"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'PINCH',
    stepNumber: 2,
    badge: 'STEP 2 OF 3 · PRECISION CLICK',
    title: 'Pinch Thumb & Index to Click',
    subtitle: 'Tap your thumb and index fingertips together for a clean left click.',
    tip: 'Pre-pinch anchor lock freezes cursor dip as your fingers approach, so you never miss small buttons. Hold 0.3s to drag.',
    matchGestures: ['PINCH_INDEX', 'LEFT_CLICK'],
    actionLabel: 'Left Click',
    svgMarkup: `
      <svg viewBox="0 0 280 180" class="w-full h-full" role="img" aria-label="Animated Pinch Gesture Icon">
        <!-- Expanding click shockwaves -->
        <circle cx="140" cy="74" r="10" fill="none" stroke="#C8FF00" stroke-width="3" class="hm-pinch-ripple"/>
        <circle cx="140" cy="74" r="10" fill="none" stroke="#DEC5F8" stroke-width="2" class="hm-pinch-ripple hm-pinch-ripple-2"/>
        <!-- Target dot -->
        <circle cx="140" cy="74" r="5" fill="#C8FF00"/>
        <!-- Palm base -->
        <rect x="114" y="106" width="54" height="46" rx="16" fill="#F6F4EF" stroke="#170B3B" stroke-width="3"/>
        <!-- Animated Index Finger coming down from upper-right -->
        <g class="hm-pinch-index">
          <path d="M 156 112 Q 168 62 142 66" fill="none" stroke="#170B3B" stroke-width="18" stroke-linecap="round"/>
          <path d="M 156 112 Q 168 62 142 66" fill="none" stroke="#C8FF00" stroke-width="12" stroke-linecap="round"/>
          <circle cx="142" cy="66" r="5.5" fill="#FFFFFF" stroke="#170B3B" stroke-width="2"/>
        </g>
        <!-- Animated Thumb coming up from lower-left -->
        <g class="hm-pinch-thumb">
          <path d="M 120 120 Q 108 86 138 82" fill="none" stroke="#170B3B" stroke-width="18" stroke-linecap="round"/>
          <path d="M 120 120 Q 108 86 138 82" fill="none" stroke="#DEC5F8" stroke-width="12" stroke-linecap="round"/>
          <circle cx="138" cy="82" r="5.5" fill="#FFFFFF" stroke="#170B3B" stroke-width="2"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'FIST',
    stepNumber: 3,
    badge: 'STEP 3 OF 3 · DRAG & DROP',
    title: 'Close Fist to Drag & Drop',
    subtitle: 'Curl all fingers into a closed fist to grab windows, sliders, or files.',
    tip: 'Zero-jump offset compensation locks your grab point smoothly when transitioning from pointing to a fist. Open your hand to release.',
    matchGestures: ['FIST_DRAG', 'START_DRAG', 'DRAG'],
    actionLabel: 'Drag & Drop',
    svgMarkup: `
      <svg viewBox="0 0 280 180" class="w-full h-full" role="img" aria-label="Animated Fist Drag Gesture Icon">
        <!-- Drag rail and drop target -->
        <line x1="60" y1="90" x2="220" y2="90" stroke="#DEC5F8" stroke-opacity="0.35" stroke-width="3" stroke-dasharray="6 6"/>
        <rect x="190" y="64" width="52" height="52" rx="12" fill="none" stroke="#C8FF00" stroke-opacity="0.6" stroke-width="2.5" stroke-dasharray="5 4"/>
        <text x="216" y="132" text-anchor="middle" fill="#C8FF00" font-family="monospace" font-size="10" font-weight="bold">DROP</text>
        <!-- Dragged card + closed fist -->
        <g class="hm-fist-drag">
          <rect x="52" y="64" width="52" height="52" rx="12" fill="#DEC5F8" fill-opacity="0.28" stroke="#DEC5F8" stroke-width="2.5"/>
          <!-- Closed Fist Icon -->
          <g transform="translate(78, 92)" class="hm-fist-pulse">
            <rect x="-24" y="-12" width="48" height="40" rx="14" fill="#F6F4EF" stroke="#170B3B" stroke-width="3"/>
            <!-- 4 Curled Knuckles -->
            <rect x="-22" y="-22" width="11" height="19" rx="5.5" fill="#C8FF00" stroke="#170B3B" stroke-width="2.5"/>
            <rect x="-11" y="-24" width="11" height="21" rx="5.5" fill="#C8FF00" stroke="#170B3B" stroke-width="2.5"/>
            <rect x="0" y="-24" width="11" height="21" rx="5.5" fill="#C8FF00" stroke="#170B3B" stroke-width="2.5"/>
            <rect x="11" y="-21" width="11" height="18" rx="5.5" fill="#C8FF00" stroke="#170B3B" stroke-width="2.5"/>
            <!-- Locking Thumb bar -->
            <rect x="-18" y="-6" width="28" height="12" rx="6" fill="#DEC5F8" stroke="#170B3B" stroke-width="2.5"/>
          </g>
        </g>
      </svg>
    `,
  },
];

export function createWalkthroughController(steps = WALKTHROUGH_STEPS) {
  let index = 0;
  const completedIds = new Set();

  return {
    getIndex: () => index,
    getStep: () => steps[index],
    getTotal: () => steps.length,
    getProgressPercent: () => Math.round(((index + 1) / Math.max(1, steps.length)) * 100),
    isCompleted: (stepId) => completedIds.has(stepId),
    getCompletedCount: () => completedIds.size,

    goTo(targetIdx) {
      index = Math.max(0, Math.min(steps.length - 1, targetIdx));
      return steps[index];
    },

    next() {
      if (index < steps.length - 1) {
        index += 1;
        return { done: false, step: steps[index] };
      }
      return { done: true, step: steps[index] };
    },

    prev() {
      if (index > 0) index -= 1;
      return steps[index];
    },

    checkLiveGesture(activeGesture) {
      const step = steps[index];
      if (!step || !activeGesture) return false;
      const norm = String(activeGesture).toUpperCase().trim();
      if (step.matchGestures.includes(norm)) {
        completedIds.add(step.id);
        return true;
      }
      return false;
    },

    reset() {
      index = 0;
      completedIds.clear();
      return steps[0];
    },
  };
}

export const WALKTHROUGH_STORAGE_KEY = 'ssj_holomotion_walkthrough_seen';

/**
 * Determines whether the interactive gesture walkthrough should auto-open.
 * - `?tour=1` always opens (great for demos and re-entry links)
 * - `?notour=1` suppresses auto-open
 * - Otherwise opens automatically for new users who have not yet seen/completed it
 */
export function shouldAutoOpenWalkthrough({ seenFlag = null, queryString = '' } = {}) {
  const qs = typeof queryString === 'string' ? queryString : '';
  const params = new URLSearchParams(qs.startsWith('?') ? qs : `?${qs}`);
  if (params.get('tour') === '1') return true;
  if (params.get('notour') === '1') return false;
  return seenFlag !== '1' && seenFlag !== true;
}

