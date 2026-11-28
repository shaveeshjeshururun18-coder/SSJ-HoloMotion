/**
 * SSJ HoloMotion — Software UI Theme Registry & Controller Helpers
 * Defaults to Black Panther Vibranium Obsidian theme and supports switching
 * across 5 distinct studio UI skins without losing dark/light contrast pairs.
 */

export const DEFAULT_SOFTWARE_THEME_ID = 'panther';
export const SOFTWARE_THEME_STORAGE_KEY = 'ssj_holomotion_software_theme';

export const SOFTWARE_THEMES = Object.freeze({
  panther: Object.freeze({
    id: 'panther',
    name: 'Black Panther',
    shortName: 'Vibranium',
    tagline: 'Vibranium Obsidian · Violet & Gold',
    baseMode: 'dark',
    swatch: '#A855F7',
    accent: '#F0ABFC',
    secondaryAccent: '#60A5FA',
    goldAccent: '#FACC15',
    vfxSyncTheme: 'BLACK_PANTHER',
    hasSplash: true,
    cssVars: Object.freeze({
      '--bg-color': '#070214',
      '--text-color': '#F3E8FF',
      '--lilac-color': '#24074D',
      '--card-bg': 'rgba(20, 9, 46, 0.88)',
      '--sw-border': 'rgba(216, 180, 254, 0.30)',
      '--sw-border-strong': 'rgba(192, 132, 252, 0.55)',
      '--sw-shadow': '0 10px 30px rgba(7, 2, 20, 0.65), 0 0 0 1px rgba(168, 85, 247, 0.22)',
      '--sw-accent': '#A855F7',
      '--sw-accent-glow': 'rgba(168, 85, 247, 0.55)',
      '--sw-gold': '#FACC15',
      '--sw-cobalt': '#60A5FA',
      '--sw-ruler': '#C084FC',
    }),
  }),
  dark: Object.freeze({
    id: 'dark',
    name: 'Cyber Dark',
    shortName: 'Cyber Dark',
    tagline: 'Midnight Indigo · Electric Lime',
    baseMode: 'dark',
    swatch: '#C8FF00',
    accent: '#C8FF00',
    secondaryAccent: '#A855F7',
    goldAccent: '#FACC15',
    vfxSyncTheme: 'CYBERPUNK',
    hasSplash: false,
    cssVars: Object.freeze({
      '--bg-color': '#0e0824',
      '--text-color': '#f3f4f6',
      '--lilac-color': '#241452',
      '--card-bg': '#1a103d',
      '--sw-border': '#170B3B',
      '--sw-border-strong': '#31206b',
      '--sw-shadow': '0 3px 0 0 #170B3B',
      '--sw-accent': '#C8FF00',
      '--sw-accent-glow': 'rgba(200, 255, 0, 0.35)',
      '--sw-gold': '#C8FF00',
      '--sw-cobalt': '#38BDF8',
      '--sw-ruler': '#C8FF00',
    }),
  }),
  light: Object.freeze({
    id: 'light',
    name: 'Studio Light',
    shortName: 'Light',
    tagline: 'Warm Cream · Lilac Neo-Brutalist',
    baseMode: 'light',
    swatch: '#DEC5F8',
    accent: '#C8FF00',
    secondaryAccent: '#7E22CE',
    goldAccent: '#EA580C',
    vfxSyncTheme: null,
    hasSplash: false,
    cssVars: Object.freeze({
      '--bg-color': '#EDEAE4',
      '--text-color': '#170B3B',
      '--lilac-color': '#DEC5F8',
      '--card-bg': '#FFFFFF',
      '--sw-border': '#170B3B',
      '--sw-border-strong': '#170B3B',
      '--sw-shadow': '0 3px 0 0 #170B3B',
      '--sw-accent': '#C8FF00',
      '--sw-accent-glow': 'rgba(126, 34, 206, 0.25)',
      '--sw-gold': '#EA580C',
      '--sw-cobalt': '#2563EB',
      '--sw-ruler': '#6B21A8',
    }),
  }),
  stark: Object.freeze({
    id: 'stark',
    name: 'Iron Man',
    shortName: 'JARVIS',
    tagline: 'Arc Reactor Navy · Sky & Gold',
    baseMode: 'dark',
    swatch: '#38BDF8',
    accent: '#38BDF8',
    secondaryAccent: '#FACC15',
    goldAccent: '#EF4444',
    vfxSyncTheme: 'IRON_MAN',
    hasSplash: false,
    cssVars: Object.freeze({
      '--bg-color': '#050C1A',
      '--text-color': '#E0F2FE',
      '--lilac-color': '#0C1E3A',
      '--card-bg': 'rgba(10, 25, 47, 0.90)',
      '--sw-border': 'rgba(56, 189, 248, 0.30)',
      '--sw-border-strong': 'rgba(56, 189, 248, 0.55)',
      '--sw-shadow': '0 10px 28px rgba(2, 8, 23, 0.65), 0 0 0 1px rgba(56, 189, 248, 0.20)',
      '--sw-accent': '#38BDF8',
      '--sw-accent-glow': 'rgba(56, 189, 248, 0.48)',
      '--sw-gold': '#FACC15',
      '--sw-cobalt': '#38BDF8',
      '--sw-ruler': '#38BDF8',
    }),
  }),
  spidey: Object.freeze({
    id: 'spidey',
    name: 'Spider-Man',
    shortName: 'Spidey',
    tagline: 'Spider-Verse Crimson · Cobalt Web',
    baseMode: 'dark',
    swatch: '#FF2A42',
    accent: '#FF2A42',
    secondaryAccent: '#3B82F6',
    goldAccent: '#FACC15',
    vfxSyncTheme: 'SPIDER_MAN',
    hasSplash: false,
    cssVars: Object.freeze({
      '--bg-color': '#100614',
      '--text-color': '#FFE4E6',
      '--lilac-color': '#2B0A1F',
      '--card-bg': 'rgba(26, 9, 32, 0.90)',
      '--sw-border': 'rgba(255, 42, 66, 0.34)',
      '--sw-border-strong': 'rgba(255, 42, 66, 0.62)',
      '--sw-shadow': '0 12px 28px rgba(10, 4, 18, 0.68), 0 0 0 1px rgba(255, 42, 66, 0.24)',
      '--sw-accent': '#FF2A42',
      '--sw-accent-glow': 'rgba(255, 42, 66, 0.50)',
      '--sw-gold': '#FACC15',
      '--sw-cobalt': '#3B82F6',
      '--sw-ruler': '#FF2A42',
    }),
  }),
  strange: Object.freeze({
    id: 'strange',
    name: 'Doctor Strange',
    shortName: 'Sanctum',
    tagline: 'Sanctum Obsidian · Eldritch Amber',
    baseMode: 'dark',
    swatch: '#F59E0B',
    accent: '#F59E0B',
    secondaryAccent: '#FB923C',
    goldAccent: '#FDE047',
    vfxSyncTheme: 'DOCTOR_STRANGE',
    hasSplash: false,
    cssVars: Object.freeze({
      '--bg-color': '#120804',
      '--text-color': '#FEF3C7',
      '--lilac-color': '#2B1408',
      '--card-bg': 'rgba(30, 14, 7, 0.90)',
      '--sw-border': 'rgba(245, 158, 11, 0.30)',
      '--sw-border-strong': 'rgba(251, 146, 60, 0.55)',
      '--sw-shadow': '0 10px 28px rgba(12, 4, 2, 0.70), 0 0 0 1px rgba(245, 158, 11, 0.22)',
      '--sw-accent': '#F59E0B',
      '--sw-accent-glow': 'rgba(245, 158, 11, 0.48)',
      '--sw-gold': '#FDE047',
      '--sw-cobalt': '#FB923C',
      '--sw-ruler': '#F59E0B',
    }),
  }),
});

export const SOFTWARE_THEME_ORDER = Object.freeze(['panther', 'spidey', 'stark', 'strange', 'dark', 'light']);

export function normalizeSoftwareThemeId(themeId) {
  if (!themeId || typeof themeId !== 'string') return DEFAULT_SOFTWARE_THEME_ID;
  const key = themeId.trim().toLowerCase();
  if (key === 'black_panther' || key === 'vibranium') return 'panther';
  if (key === 'spider_man' || key === 'spiderman' || key === 'spider' || key === 'spidey') return 'spidey';
  if (key === 'iron_man' || key === 'jarvis') return 'stark';
  if (key === 'doctor_strange' || key === 'sanctum') return 'strange';
  return SOFTWARE_THEMES[key] ? key : DEFAULT_SOFTWARE_THEME_ID;
}

export function getSoftwareTheme(themeId) {
  return SOFTWARE_THEMES[normalizeSoftwareThemeId(themeId)];
}

export function getNextSoftwareThemeId(currentId) {
  const norm = normalizeSoftwareThemeId(currentId);
  const idx = SOFTWARE_THEME_ORDER.indexOf(norm);
  return SOFTWARE_THEME_ORDER[(idx + 1) % SOFTWARE_THEME_ORDER.length];
}

export function listSoftwareThemes() {
  return SOFTWARE_THEME_ORDER.map((id) => SOFTWARE_THEMES[id]);
}
