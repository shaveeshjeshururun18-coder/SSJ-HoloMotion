/**
 * Pure fuzzy search, ranking, and keyboard-navigation logic
 * for the SSJ HoloMotion Studio Command Palette (Ctrl+K / Cmd+K).
 */

export const COMMAND_CATEGORIES = [
  'Quick Actions',
  'App Profiles',
  'VFX HUD Themes',
  'Tools & Devices',
  'Appearance',
];

/**
 * Compute a deterministic fuzzy match score for a query against a command.
 * Returns -1 when there is no match; higher scores rank first.
 */
export function scoreCommand(command, rawQuery) {
  if (!command || typeof command.title !== 'string') return -1;
  const query = String(rawQuery || '').trim().toLowerCase();
  if (!query) return 100;

  const title = command.title.toLowerCase();
  const subtitle = String(command.subtitle || '').toLowerCase();
  const category = String(command.category || '').toLowerCase();
  const keywords = Array.isArray(command.keywords)
    ? command.keywords.join(' ').toLowerCase()
    : String(command.keywords || '').toLowerCase();

  if (title === query) return 1000;
  if (title.startsWith(query)) return 850 - Math.min(title.length, 60);
  const wordIdx = title.indexOf(` ${query}`);
  if (wordIdx >= 0) return 720 - Math.min(wordIdx, 60);
  const subIdx = title.indexOf(query);
  if (subIdx >= 0) return 620 - Math.min(subIdx, 60);

  // Multi-token match across title + subtitle + keywords + category
  const haystack = `${title} ${subtitle} ${keywords} ${category}`;
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length > 1 && tokens.every((t) => haystack.includes(t))) {
    return 520 + tokens.length * 10;
  }

  if (keywords.includes(query)) return 460;
  if (subtitle.includes(query)) return 410;
  if (category.includes(query)) return 360;

  // Ordered subsequence match on title
  let qi = 0;
  let consecutive = 0;
  let maxConsecutive = 0;
  for (let i = 0; i < title.length && qi < query.length; i++) {
    if (title[i] === query[qi]) {
      qi++;
      consecutive++;
      if (consecutive > maxConsecutive) maxConsecutive = consecutive;
    } else {
      consecutive = 0;
    }
  }
  if (qi === query.length) {
    return 200 + maxConsecutive * 20 - Math.min(title.length, 50);
  }

  return -1;
}

/**
 * Filter and sort commands by relevance score, preserving original order on ties.
 */
export function filterCommands(commands, rawQuery, limit = 24) {
  if (!Array.isArray(commands)) return [];
  const query = String(rawQuery || '').trim();
  const scored = [];
  for (let i = 0; i < commands.length; i++) {
    const cmd = commands[i];
    if (!cmd || cmd.hidden) continue;
    const score = scoreCommand(cmd, query);
    if (score >= 0) {
      scored.push({ cmd, score, index: i });
    }
  }
  if (query) {
    scored.sort((a, b) => (b.score - a.score) || (a.index - b.index));
  }
  return scored.slice(0, Math.max(1, limit)).map((entry) => entry.cmd);
}

/**
 * Group commands by category in canonical order for crisp list rendering.
 */
export function groupCommandsByCategory(commands) {
  const buckets = new Map();
  for (const cat of COMMAND_CATEGORIES) {
    buckets.set(cat, []);
  }
  for (const cmd of commands || []) {
    const cat = cmd.category || 'Quick Actions';
    if (!buckets.has(cat)) buckets.set(cat, []);
    buckets.get(cat).push(cmd);
  }
  const result = [];
  for (const [category, items] of buckets.entries()) {
    if (items.length > 0) {
      result.push({ category, items });
    }
  }
  return result;
}

/**
 * Wrap keyboard selection index cleanly around list bounds.
 */
export function moveSelectionIndex(currentIndex, delta, totalItems) {
  const count = Number(totalItems) || 0;
  if (count <= 0) return -1;
  const start = Number.isInteger(currentIndex) && currentIndex >= 0 ? currentIndex : 0;
  return ((start + delta) % count + count) % count;
}

/**
 * Build the default Studio command catalog (VFX themes, App profiles, tools, appearance).
 */
export function buildDefaultStudioCommands({ vfxThemes = [], appProfiles = [] } = {}) {
  const base = [
    {
      id: 'action:toggle-tracking',
      category: 'Quick Actions',
      title: 'Toggle Hand Tracking',
      subtitle: 'Start or stop the live vision tracking loop',
      shortcut: 'Esc',
      keywords: ['start', 'stop', 'pause', 'camera', 'vision', 'power'],
    },
    {
      id: 'action:air-clutch',
      category: 'Quick Actions',
      title: 'Toggle Air Clutch (Pause Gestures)',
      subtitle: 'Freeze cursor & clicks while keeping camera preview live',
      shortcut: 'Space',
      keywords: ['clutch', 'freeze', 'pause', 'resume', 'hold'],
    },
    {
      id: 'action:toggle-minihud',
      category: 'Quick Actions',
      title: 'Toggle Floating Mini-HUD',
      subtitle: 'Compact picture-in-picture overlay while using other apps',
      shortcut: 'Alt+M',
      keywords: ['pip', 'mini', 'floating', 'hud', 'widget', 'compact', 'overlay'],
    },
    {
      id: 'action:flip-mirror',
      category: 'Quick Actions',
      title: 'Flip Camera Mirror',
      subtitle: 'Invert horizontal camera preview',
      keywords: ['mirror', 'flip', 'invert', 'camera'],
    },
    {
      id: 'action:browser-cam',
      category: 'Quick Actions',
      title: 'Toggle Live Browser Webcam',
      subtitle: 'Run WebGL MediaPipe hand tracking directly in browser',
      keywords: ['webcam', 'browser', 'mediapipe', 'camera'],
    },
    {
      id: 'action:toggle-sound',
      category: 'Quick Actions',
      title: 'Toggle Audio Feedback',
      subtitle: 'Enable or mute gesture click chimes',
      keywords: ['audio', 'sound', 'mute', 'beep', 'volume'],
    },
    {
      id: 'tools:nearby-devices',
      category: 'Tools & Devices',
      title: 'Connect Nearby Phone / Mobile Setup',
      subtitle: 'Discover nearby phones, scan QR, or enter 6-digit pair code',
      keywords: ['mobile', 'phone', 'nearby', 'pair', 'qr', 'usb', 'adb', 'lan', 'device'],
    },
    {
      id: 'tools:devices-tab',
      category: 'Tools & Devices',
      title: 'Open Connected Devices & Cameras',
      subtitle: 'Switch between webcams, phone streams, and USB ADB devices',
      keywords: ['camera', 'device', 'usb', 'source', 'webcam'],
    },
    {
      id: 'tools:calibrate',
      category: 'Tools & Devices',
      title: 'Start 5-Second 4-Corner Calibration',
      subtitle: 'Auto-fit your reach box for effortless edge-to-edge cursor reach',
      keywords: ['calibrate', 'corner', 'reach', 'wizard', 'setup'],
    },
    {
      id: 'tools:pro-lab',
      category: 'Tools & Devices',
      title: 'Open Pro Lab (Holo-Draw, Air Pad & Macros)',
      subtitle: 'In-air canvas drawing, 10-finger synth pad, and macro recorder',
      keywords: ['pro', 'lab', 'draw', 'synth', 'macro', 'voice', 'holo'],
    },
    {
      id: 'tools:customize-gestures',
      category: 'Tools & Devices',
      title: 'Customize Hand Gestures',
      subtitle: 'Rebind right and left hand gestures to any action or macro',
      keywords: ['gesture', 'remap', 'keybind', 'pinch', 'fist', 'peace', 'shaka'],
    },
    {
      id: 'tools:finger-mesh',
      category: 'Tools & Devices',
      title: 'Open 10-Finger Constellation Mesh',
      subtitle: 'Full-screen dual-hand 10-finger live tracking mesh scene',
      keywords: ['finger', 'mesh', '10', 'constellation', 'scene'],
    },
    {
      id: 'tools:settings',
      category: 'Tools & Devices',
      title: 'Open Hardware & 1€ Filter Settings',
      subtitle: 'Tune smoothing beta, min-cutoff, and camera pipeline',
      keywords: ['settings', 'euro', 'filter', 'jitter', 'smoothing', 'hardware'],
    },
    {
      id: 'tools:ai-help',
      category: 'Tools & Devices',
      title: 'Open Live Voice Help Guide',
      subtitle: 'Step-by-step spoken setup and troubleshooting guide',
      keywords: ['help', 'voice', 'guide', 'assistant', 'support'],
    },
    {
      id: 'tools:gesture-tour',
      category: 'Tools & Devices',
      title: 'Start Interactive Gesture Walkthrough',
      subtitle: 'Practice Point, Pinch, and Fist with live detection',
      keywords: ['tour', 'tutorial', 'walkthrough', 'onboarding', 'learn'],
    },
    {
      id: 'appearance:panther',
      category: 'Appearance',
      title: 'UI Theme: Black Panther Vibranium',
      subtitle: 'Deep obsidian mica with violet and gold accents',
      keywords: ['theme', 'software', 'dark', 'vibranium', 'purple'],
    },
    {
      id: 'appearance:hogwarts',
      category: 'Appearance',
      title: 'UI Theme: Harry Potter Hogwarts',
      subtitle: 'Starry midnight navy with enchanted gold and Patronus accents',
      keywords: ['theme', 'software', 'harry', 'potter', 'hogwarts', 'gold', 'magic'],
    },
    {
      id: 'appearance:spidey',
      category: 'Appearance',
      title: 'UI Theme: Spider-Man Noir',
      subtitle: 'Spider-Verse crimson and electric cobalt studio',
      keywords: ['theme', 'software', 'spider', 'spidey', 'crimson', 'red'],
    },
    {
      id: 'appearance:stark',
      category: 'Appearance',
      title: 'UI Theme: Iron Man Stark HUD',
      subtitle: 'Arc reactor navy with sky-cyan instrumentation',
      keywords: ['theme', 'software', 'stark', 'iron', 'blue', 'jarvis'],
    },
    {
      id: 'appearance:strange',
      category: 'Appearance',
      title: 'UI Theme: Doctor Strange Sanctum',
      subtitle: 'Warm obsidian with eldritch amber accents',
      keywords: ['theme', 'software', 'strange', 'amber', 'gold', 'sanctum'],
    },
    {
      id: 'appearance:flash',
      category: 'Appearance',
      title: 'UI Theme: The Flash Speed Force',
      subtitle: 'Scarlet velocity noir with lightning gold accents',
      keywords: ['theme', 'software', 'flash', 'speed', 'scarlet', 'lightning'],
    },
    {
      id: 'appearance:batman',
      category: 'Appearance',
      title: 'UI Theme: Batman Gotham Noir',
      subtitle: 'Tactical carbon slate with Bat-Signal amber accents',
      keywords: ['theme', 'software', 'batman', 'gotham', 'noir', 'slate'],
    },
    {
      id: 'appearance:thor',
      category: 'Appearance',
      title: 'UI Theme: Thor Asgardian Storm',
      subtitle: 'Storm-slate fjord with Mjölnir ice-blue and Uru gold',
      keywords: ['theme', 'software', 'thor', 'asgard', 'mjolnir', 'storm'],
    },
    {
      id: 'appearance:superman',
      category: 'Appearance',
      title: 'UI Theme: Superman Fortress Cobalt',
      subtitle: 'Kryptonian cobalt glass with solar gold and crimson',
      keywords: ['theme', 'software', 'superman', 'krypton', 'fortress', 'cobalt'],
    },
    {
      id: 'appearance:dark',
      category: 'Appearance',
      title: 'UI Theme: Cyber Dark',
      subtitle: 'Midnight indigo with electric lime accents',
      keywords: ['theme', 'software', 'dark', 'cyber', 'lime'],
    },
    {
      id: 'appearance:light',
      category: 'Appearance',
      title: 'UI Theme: Studio Light',
      subtitle: 'Warm cream and lilac neo-brutalist studio',
      keywords: ['theme', 'software', 'light', 'day', 'bright', 'cream', 'lilac'],
    },
    {
      id: 'action:toggle-sidebar',
      category: 'Quick Actions',
      title: 'Toggle Sidebar Navigation',
      subtitle: 'Expand or collapse the left navigation drawer',
      shortcut: '[',
      keywords: ['sidebar', 'rail', 'drawer', 'navigation', 'collapse', 'expand', 'menu'],
    },
    {
      id: 'appearance:replay-splash',
      category: 'Appearance',
      title: 'Replay Active Theme Splash',
      subtitle: 'Play the full-screen emblem animation for the active theme',
      keywords: ['splash', 'intro', 'animation', 'emblem', 'replay'],
    },
  ];

  const profileCommands = (appProfiles || []).map((p) => ({
    id: `profile:${p.id}`,
    category: 'App Profiles',
    title: `Profile: ${p.label}`,
    subtitle: p.description || 'Apply tailored gesture preset',
    keywords: ['profile', 'preset', p.id, ...(p.keywords || [])],
    meta: p.id,
  }));

  const vfxCommands = (vfxThemes || []).map((t) => ({
    id: `vfx:${t.id}`,
    category: 'VFX HUD Themes',
    title: `VFX Theme: ${t.name}`,
    subtitle: t.subtitle || 'Live camera hand HUD overlay',
    keywords: ['vfx', 'hud', 'hero', 'theme', t.id.toLowerCase(), (t.name || '').toLowerCase()],
    meta: t.id,
  }));

  return [...base, ...profileCommands, ...vfxCommands];
}
