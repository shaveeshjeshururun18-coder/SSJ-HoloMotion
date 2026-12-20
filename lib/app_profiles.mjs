/**
 * App-Aware Gesture Profiles for SSJ HoloMotion Studio.
 * Inspired by Logitech Options+ and Stream Deck auto-switching profiles:
 * each profile tunes dual-hand gesture mappings to the active app
 * (Default Desktop, YouTube, GitHub, Docs / Slides, Spotify).
 */

export const APP_PROFILES = [
  {
    id: 'default',
    label: 'Default Desktop',
    shortLabel: 'Default',
    description: 'Balanced cursor steering, clicks, drag, scroll & media controls',
    accent: '#a855f7',
    keywords: ['windows', 'explorer', 'desktop', 'general', 'default'],
    processPatterns: [],
    titlePatterns: [],
    highlights: ['Pinch -> Click', 'Peace -> Scroll', 'Shaka -> Volume', '3 Fingers -> Alt+Tab'],
    gestures: {
      RIGHT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'RIGHT_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'SHOW_DESKTOP',
        THREE_FINGERS: 'ALT_TAB',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
      LEFT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'RIGHT_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'SHOW_DESKTOP',
        THREE_FINGERS: 'ALT_TAB',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
    },
  },
  {
    id: 'youtube',
    label: 'YouTube & Media',
    shortLabel: 'YouTube',
    description: 'Instant play/pause, mute, volume & browser skip for videos',
    accent: '#ef4444',
    keywords: ['youtube', 'video', 'netflix', 'twitch', 'vlc', 'media', 'player'],
    processPatterns: ['vlc', 'mpv', 'potplayer'],
    titlePatterns: ['youtube', 'netflix', 'twitch', 'prime video', 'disney+', 'vimeo'],
    highlights: ['Thumbs Up -> Play/Pause', 'Shaka -> Volume', 'Fist -> Mute', '3 Fingers -> Next/Back'],
    gestures: {
      RIGHT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'PLAY_PAUSE',
        FIST_DRAG: 'MUTE',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
      LEFT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'PLAY_PAUSE',
        PINCH_MIDDLE: 'MUTE',
        FIST_DRAG: 'MUTE',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
    },
  },
  {
    id: 'github',
    label: 'GitHub & Code',
    shortLabel: 'GitHub',
    description: 'Fast background tabs, history back/forward & smooth diff scrolling',
    accent: '#38bdf8',
    keywords: ['github', 'code', 'vscode', 'dev', 'git', 'pull request', 'docs'],
    processPatterns: ['code', 'cursor', 'webstorm', 'pycharm', 'idea64', 'windowsterminal'],
    titlePatterns: ['github', 'gitlab', 'pull request', 'visual studio code', 'stack overflow'],
    highlights: ['Middle Pinch -> New Tab', 'Peace -> Diff Scroll', 'Spider -> Back', '3 Fingers -> Forward'],
    gestures: {
      RIGHT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'MIDDLE_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'ALT_TAB',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'DOUBLE_CLICK',
      },
      LEFT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'MIDDLE_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'ALT_TAB',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'SHOW_DESKTOP',
      },
    },
  },
  {
    id: 'docs',
    label: 'Docs & Slides',
    shortLabel: 'Docs / Slides',
    description: 'Hands-free presentation stepping, reading scroll & quick click',
    accent: '#f59e0b',
    keywords: ['docs', 'slides', 'powerpoint', 'word', 'notion', 'pdf', 'presentation'],
    processPatterns: ['powerpnt', 'winword', 'acrobat', 'notion', 'obsidian'],
    titlePatterns: ['google docs', 'google slides', 'powerpoint', 'notion', 'figma', 'pdf'],
    highlights: ['Peace -> Page Scroll', '3 Fingers -> Next Slide', 'Spider -> Prev Slide', 'Pinch -> Select'],
    gestures: {
      RIGHT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'RIGHT_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'ALT_TAB',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'DOUBLE_CLICK',
      },
      LEFT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'RIGHT_CLICK',
        FIST_DRAG: 'START_DRAG',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'BROWSER_BACK',
        THREE_FINGERS: 'BROWSER_FORWARD',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'SHOW_DESKTOP',
      },
    },
  },
  {
    id: 'spotify',
    label: 'Spotify & Audio',
    shortLabel: 'Spotify',
    description: 'Effortless air volume, quick mute & play/pause from across the room',
    accent: '#22c55e',
    keywords: ['spotify', 'music', 'audio', 'apple music', 'soundcloud'],
    processPatterns: ['spotify', 'itunes', 'foobar2000'],
    titlePatterns: ['spotify', 'apple music', 'youtube music', 'soundcloud'],
    highlights: ['Pinch -> Play/Pause', 'Shaka -> Volume', 'Fist -> Mute', 'Peace -> Playlist Scroll'],
    gestures: {
      RIGHT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'LEFT_CLICK',
        PINCH_MIDDLE: 'PLAY_PAUSE',
        FIST_DRAG: 'MUTE',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'SHOW_DESKTOP',
        THREE_FINGERS: 'ALT_TAB',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
      LEFT: {
        POINT: 'MOVE_CURSOR',
        PINCH_INDEX: 'PLAY_PAUSE',
        PINCH_MIDDLE: 'MUTE',
        FIST_DRAG: 'MUTE',
        PEACE_SCROLL: 'SCROLL',
        SHAKA_VOLUME: 'VOLUME',
        SPIDERMAN: 'SHOW_DESKTOP',
        THREE_FINGERS: 'ALT_TAB',
        OPEN_PALM: 'NONE',
        THUMBS_UP: 'PLAY_PAUSE',
      },
    },
  },
];

export const ACTION_CATEGORIES = [
  {
    id: 'cursor',
    label: 'Cursor & Clicks',
    actions: ['MOVE_CURSOR', 'LEFT_CLICK', 'RIGHT_CLICK', 'DOUBLE_CLICK', 'MIDDLE_CLICK', 'START_DRAG'],
  },
  {
    id: 'media',
    label: 'Scroll & Media',
    actions: ['SCROLL', 'VOLUME', 'PLAY_PAUSE', 'MUTE'],
  },
  {
    id: 'navigation',
    label: 'Browser & Windows',
    actions: ['BROWSER_BACK', 'BROWSER_FORWARD', 'ALT_TAB', 'SHOW_DESKTOP', 'NONE'],
  },
];

export function getAppProfileById(profileId) {
  const target = String(profileId || '').trim().toLowerCase();
  return APP_PROFILES.find((p) => p.id === target) || APP_PROFILES[0];
}

/**
 * Match a foreground Windows/browser process & window title to the best App Profile.
 */
export function detectProfileForApp(processName = '', windowTitle = '') {
  const proc = String(processName || '').trim().toLowerCase().replace(/\.exe$/, '');
  const title = String(windowTitle || '').trim().toLowerCase();
  if (!proc && !title) return APP_PROFILES[0];

  // Prioritize explicit title matches (e.g., Chrome tab showing YouTube or GitHub)
  for (const profile of APP_PROFILES) {
    if (profile.id === 'default') continue;
    if (profile.titlePatterns.some((pat) => title.includes(pat))) {
      return profile;
    }
  }

  for (const profile of APP_PROFILES) {
    if (profile.id === 'default') continue;
    if (profile.processPatterns.some((pat) => proc === pat || proc.includes(pat))) {
      return profile;
    }
  }

  return APP_PROFILES[0];
}

/**
 * Convert a profile into deterministic `/api/update_gestures` batch items.
 */
export function buildProfileUpdatePayloads(profileId) {
  const profile = getAppProfileById(profileId);
  const payloads = [];
  for (const hand of ['RIGHT', 'LEFT']) {
    const map = profile.gestures[hand] || {};
    for (const [gesture, action] of Object.entries(map)) {
      payloads.push({ hand, gesture, action, apply_both: false });
    }
  }
  return payloads;
}
