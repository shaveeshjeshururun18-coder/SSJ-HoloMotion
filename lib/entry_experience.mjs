/**
 * SSJ HoloMotion — Smart Entry, Adaptive Greeting, First-Run Checklist,
 * Hardware OSD, Permission Priming & Quiet What's New Engine (Pure Logic)
 */

export const APP_RELEASE_VERSION = '2026.05.2';

export const WHATS_NEW_ITEMS = Object.freeze([
  {
    id: 'ergonomics-modes',
    title: 'Smart Context Modes',
    detail: '1-click Desktop, Slides, Couch Media & Hands-Free presets with auto-tuned 1€ precision.',
  },
  {
    id: 'pinch-freeze-dwell',
    title: 'Pinch-Freeze & Dwell Click',
    detail: '130ms anti-drift click lock plus zero-pinch radial Dwell-to-Click accessibility ring.',
  },
  {
    id: 'desk-rest-safety',
    title: 'Desk-Rest Relative & Safety Guard',
    detail: 'Rest your arm like an air trackpad and auto-pause air clicks while typing.',
  },
  {
    id: 'oled-wake-lock',
    title: 'Mobile OLED Saver & Wake Lock',
    detail: '480p @ 24fps cooler streaming, pure #000000 dim shield, and live battery tracking.',
  },
]);

/**
 * Returns a calm, time-appropriate greeting label.
 */
export function getTimeGreeting(hour = new Date().getHours()) {
  const h = Number(hour);
  if (!Number.isFinite(h)) return 'Welcome back';
  const norm = ((Math.floor(h) % 24) + 24) % 24;
  if (norm >= 5 && norm < 12) return 'Good morning';
  if (norm >= 12 && norm < 17) return 'Good afternoon';
  if (norm >= 17 && norm < 22) return 'Good evening';
  return 'Welcome back';
}

/**
 * Builds the non-blocking Entry Greeting & Hardware Readiness Toast payload.
 * Follows Microsoft Fluent 2 + Logitech Options+ + Linear principles:
 * - First visit: concise value prompt + 1 optional action (30s Tour).
 * - Returning visit: status-first hardware readiness summary, zero modal spam.
 */
export function buildEntryGreetingToast({
  isFirstVisit = false,
  hour = 12,
  contextModeLabel = 'Desktop',
  cameraLabel = 'Camera 0',
  cameraReady = true,
  phoneConnected = false,
  pinchFreeze = true,
  lightingLabel = 'Lighting Optimal',
} = {}) {
  if (isFirstVisit) {
    return {
      variant: 'first_visit',
      title: 'Welcome to SSJ HoloMotion',
      message: 'Raise your hand to steer, or try the 30-second interactive gesture tour.',
      summaryChips: [
        cameraReady ? `${cameraLabel} ready` : 'Browser Cam ready',
        pinchFreeze ? 'Pinch-Freeze ON' : `${contextModeLabel} Mode`,
      ],
      actionLabel: 'Start 30s Tour',
      actionId: 'start_tour',
      durationMs: 5600,
    };
  }

  const greeting = getTimeGreeting(hour);
  const readinessParts = [];
  if (phoneConnected) {
    readinessParts.push('Phone Cam linked');
  } else if (cameraReady) {
    readinessParts.push(`${cameraLabel} live`);
  } else {
    readinessParts.push('Ready for camera');
  }
  readinessParts.push(`${contextModeLabel} Mode`);
  if (pinchFreeze) readinessParts.push('Pinch-Freeze ON');

  const chips = [
    cameraReady ? (phoneConnected ? 'Phone Stream' : cameraLabel) : 'No Camera Active',
    lightingLabel || 'Lighting Optimal',
    `${contextModeLabel} Mode`,
  ];

  return {
    variant: 'returning',
    title: `${greeting} · HoloMotion Ready`,
    message: readinessParts.join(' · '),
    summaryChips: chips,
    actionLabel: cameraReady ? 'Switch Mode' : 'Browser Cam',
    actionId: cameraReady ? 'cycle_mode' : 'browser_cam',
    durationMs: 4200,
  };
}

/**
 * Computes the VS Code / Fluent InfoBar style 3-step auto-checking First-Run Checklist.
 */
export function computeFirstRunChecklistState(progress = {}) {
  const src = progress && typeof progress === 'object' ? progress : {};
  const dismissed = Boolean(src.dismissed);
  const items = [
    {
      id: 'cameraReady',
      label: 'Camera Ready',
      done: Boolean(src.cameraReady),
      actionId: 'browser_cam',
    },
    {
      id: 'triedGesture',
      label: 'Try a Gesture',
      done: Boolean(src.triedGesture),
      actionId: 'start_tour',
    },
    {
      id: 'pickedMode',
      label: 'Pick Context Mode',
      done: Boolean(src.pickedMode),
      actionId: 'focus_modes',
    },
  ];
  const completedCount = items.filter((item) => item.done).length;
  const totalCount = items.length;
  const allDone = completedCount === totalCount;

  return {
    items,
    completedCount,
    totalCount,
    allDone,
    dismissed,
    shouldShow: !dismissed && !allDone,
  };
}

/**
 * Determines whether the quiet Linear-style "What's New" indicator dot should be shown.
 */
export function shouldShowWhatsNewDot(lastSeenVersion, currentVersion = APP_RELEASE_VERSION) {
  const cur = String(currentVersion || '').trim();
  const seen = String(lastSeenVersion || '').trim();
  if (!cur) return false;
  return seen !== cur;
}

/**
 * Formats a concise Logitech Options+ / Linear style Hardware OSD pill toast.
 */
export function buildHardwareOsdMessage({
  eventType = 'info',
  title = '',
  detail = '',
  actionLabel = '',
  actionId = '',
  tone = 'neutral',
  durationMs = 2400,
} = {}) {
  const allowedTones = ['neutral', 'success', 'warn', 'accent'];
  const safeTone = allowedTones.includes(tone) ? tone : 'neutral';
  const clampedDuration = Math.max(1400, Math.min(6000, Math.round(Number(durationMs) || 2400)));

  return {
    eventType: String(eventType || 'info'),
    title: String(title || '').trim() || 'Status updated',
    detail: String(detail || '').trim(),
    actionLabel: String(actionLabel || '').trim(),
    actionId: String(actionId || '').trim(),
    tone: safeTone,
    durationMs: clampedDuration,
  };
}

/**
 * Determines whether to show the privacy-first Camera Permission Priming card
 * before calling getUserMedia() so users are never hit with cold OS permission spam.
 */
export function needsCameraPermissionPrimer({
  alreadyPrimed = false,
  permissionState = 'prompt',
} = {}) {
  if (permissionState === 'granted') return false;
  if (alreadyPrimed) return false;
  return true;
}

/**
 * Builds the concise Mobile Controller entry greeting toast.
 */
export function buildMobileEntryGreeting({
  isFirstVisit = false,
  hour = 12,
  powerSaver = false,
  batteryPct = null,
} = {}) {
  if (isFirstVisit) {
    return {
      variant: 'first_visit',
      text: 'Welcome to HoloMotion · Tap Start Air Tracking or Desktop Cam',
      durationMs: 4200,
    };
  }
  const greeting = getTimeGreeting(hour);
  const parts = [greeting];
  if (powerSaver) parts.push('OLED Saver ON');
  else parts.push('Air Touch ready');
  if (typeof batteryPct === 'number' && Number.isFinite(batteryPct)) {
    parts.push(`${Math.round(batteryPct)}% battery`);
  }
  return {
    variant: 'returning',
    text: parts.join(' · '),
    durationMs: 3200,
  };
}
