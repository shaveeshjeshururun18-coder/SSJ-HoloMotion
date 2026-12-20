/**
 * SSJ HoloMotion — Exact-Model Product Photo Lookup Engine (Pure Logic)
 * Normalizes OS camera/USB/ADB identifiers into clean searchable product model names,
 * scores Wikimedia Commons / Wikipedia / Openverse candidates, and enforces strict
 * HTTPS host allowlists and raster-only MIME validation for safe server-side fetching.
 */

export const ALLOWED_IMAGE_HOSTS = Object.freeze([
  'upload.wikimedia.org',
  'thumb.wikimedia.org',
  'live.staticflickr.com',
  'farm66.staticflickr.com',
  'images.pexels.com',
  'cdn.stocksnap.io',
]);

export const ALLOWED_RASTER_MIMES = Object.freeze([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

// Common USB VID:PID & ADB model code aliases reported by Windows DirectShow / Android ADB
const HARDWARE_MODEL_ALIASES = [
  { re: /\b046d:082d\b/i, model: 'Logitech HD Pro Webcam C920' },
  { re: /\b046d:085c\b/i, model: 'Logitech C922 Pro Stream Webcam' },
  { re: /\b046d:085e\b/i, model: 'Logitech Brio 4K' },
  { re: /\b046d:0893\b/i, model: 'Logitech StreamCam' },
  { re: /\b046d:0825\b/i, model: 'Logitech C270 Webcam' },
  { re: /\bsm-s938[a-z0-9]*\b/i, model: 'Samsung Galaxy S25 Ultra' },
  { re: /\bsm-s928[a-z0-9]*\b/i, model: 'Samsung Galaxy S24 Ultra' },
  { re: /\bsm-s921[a-z0-9]*\b/i, model: 'Samsung Galaxy S24' },
  { re: /\bsm-s918[a-z0-9]*\b/i, model: 'Samsung Galaxy S23 Ultra' },
  { re: /\bsm-s908[a-z0-9]*\b/i, model: 'Samsung Galaxy S22 Ultra' },
  { re: /\bsm-f956[a-z0-9]*\b/i, model: 'Samsung Galaxy Z Fold 6' },
  { re: /\bsm-a556[a-z0-9]*\b/i, model: 'Samsung Galaxy A55' },
  { re: /\bcph258[0-9]\b/i, model: 'OnePlus 12' },
  { re: /\bcph265[0-9]\b/i, model: 'OnePlus 13' },
];

const GENERIC_DEVICE_PATTERNS = [
  /^camera\s*\d*$/i,
  /^camera\s*\d*\s*\((browser|host|primary|external|default)[^)]*\)$/i,
  /^(integrated|built[\s-]?in|internal|usb|hd|fhd|pc|laptop|host|browser)\s*(web)?cam(era)?(\s*\d*)?$/i,
  /^(usb\s*video(\s*device)?|hd\s*user\s*facing|user\s*facing|integrated\s*webcam)$/i,
  /^(mobile\s*\/?\s*ip\s*camera\s*stream|mobile\s*stream|android\s*usb\s*device|paired\s*mobile\s*device|connected\s*device|connected\s*camera)$/i,
  /^(virtual\s*camera|obs\s*virtual\s*camera|droidcam\s*source\s*\d*|iriun\s*webcam)$/i,
];

const REJECT_TITLE_PATTERNS = [
  /\.(svg|pdf|ogg|ogv|webm|mp4|tif|tiff|djvu|gif)$/i,
  /^(list|comparison|history|timeline)\s+of\b/i,
  /\b(logo|wordmark|icon|flag|map|diagram|schematic|chart|screenshot|wallpaper|portrait|selfie|headquarters|building|store|box\s*art|packaging|patent|teardown|motherboard|pcb)\b/i,
];

/**
 * Normalize a raw OS / ADB / user-entered device string into a clean searchable model name.
 */
export function normalizeProductQuery(rawName) {
  let s = String(rawName || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
    .replace(/[\x00-\x1F\x7F]/g, ' ')
    .trim();

  if (!s) return '';

  // Check explicit USB VID:PID or Android model code aliases first
  for (const alias of HARDWARE_MODEL_ALIASES) {
    if (alias.re.test(s)) {
      return alias.model;
    }
  }

  // Strip Windows DirectShow USB VID:PID suffixes like "(046d:082d)" and noisy prefixes
  s = s
    .replace(/\([0-9a-f]{4}:[0-9a-f]{4}\)/gi, ' ')
    .replace(/^camera\s*\d+\s*[-:]\s*/i, '')
    .replace(/\b(webcam\s*utility|virtual\s*cam(era)?|continuity\s*camera)\b/gi, ' ')
    .replace(/[<>"{}|\\^`[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return s.slice(0, 120);
}

/**
 * Determine whether a device name identifies a specific real product model worth
 * looking up online, versus a generic system stub that should use the bundled studio photo.
 */
export function isSpecificProductModel(rawName) {
  const clean = normalizeProductQuery(rawName);
  if (!clean || clean.length < 3) return false;
  if (GENERIC_DEVICE_PATTERNS.some((re) => re.test(clean))) return false;
  // Must have at least 2 words OR a model token containing digits (e.g. "C920", "S24", "A7IV")
  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);
  const hasModelNumber = /[a-z]+\d+|\d+[a-z]+/i.test(clean);
  return tokens.length >= 2 || hasModelNumber;
}

/**
 * Strictly validate an external image URL returned by an upstream catalog API.
 * Only HTTPS URLs on allowlisted public image CDN hosts are permitted.
 */
export function isAllowedImageUrl(urlStr) {
  if (!urlStr || typeof urlStr !== 'string') return false;
  let parsed;
  try {
    parsed = new URL(urlStr.trim());
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ||
    host.includes(':')
  ) {
    return false;
  }
  return ALLOWED_IMAGE_HOSTS.includes(host);
}

export function isAllowedRasterMime(contentType) {
  const mime = String(contentType || '').split(';')[0].trim().toLowerCase();
  return ALLOWED_RASTER_MIMES.includes(mime);
}

/**
 * Score an image candidate (title + URL + dimensions) against the target model query.
 * Returns -1 for rejected candidates (SVGs, logos, maps, disallowed hosts, tiny icons).
 */
export function scoreProductPhotoCandidate(query, candidate = {}) {
  const url = String(candidate.url || '').trim();
  const title = String(candidate.title || '').trim();
  if (!isAllowedImageUrl(url)) return -1;
  if (candidate.mime && !isAllowedRasterMime(candidate.mime)) return -1;
  if (REJECT_TITLE_PATTERNS.some((re) => re.test(title) || re.test(url))) return -1;

  const width = Number(candidate.width || 0);
  const height = Number(candidate.height || 0);
  if ((width > 0 && width < 180) || (height > 0 && height < 140)) return -1;

  const qTokens = normalizeProductQuery(query)
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length >= 2 || /^\d+$/.test(t));
  if (qTokens.length === 0) return -1;

  const hay = `${title} ${decodeSafe(url)}`.toLowerCase();
  let matched = 0;
  let modelNumberBoost = 0;
  let numericTokens = 0;
  let numericMatches = 0;
  for (const tok of qTokens) {
    const isNumTok = /\d/.test(tok);
    if (isNumTok) numericTokens += 1;
    if (hay.includes(tok)) {
      matched += 1;
      if (isNumTok) {
        numericMatches += 1;
        modelNumberBoost += 18;
      }
    }
  }
  if (matched === 0) return -1;
  // If the query specifies a model number (e.g., C920, S24, 15), require at least one numeric model token to match
  if (numericTokens > 0 && numericMatches === 0) return -1;

  const coverage = matched / qTokens.length;
  // Require at least half of query tokens to match for multi-word queries
  if (qTokens.length >= 2 && coverage < 0.5) return -1;

  let score = Math.round(coverage * 60) + modelNumberBoost;
  if (candidate.provider === 'wikipedia') score += 14;
  if (candidate.provider === 'wikimedia_commons') score += 10;
  if (/\.(jpe?g|webp|png)(\?|$)/i.test(url)) score += 6;
  if (width >= 400 && height >= 300) score += 8;
  // Prefer clean front/primary product shots over numbered detail close-ups like "(5).jpg" or side/slot macro views
  if (/\(\s*[2-9]\d*\s*\)/.test(title) || /\(\s*[2-9]\d*\s*\)/.test(decodeSafe(url))) score -= 22;
  if (/\b(exposed\s+sensor|memory\s+card\s+slots|rear\s+view|tripod\s+mount|unboxing|and\s+iphone)\b/i.test(hay)) score -= 12;
  if (/\b(front|phone|model|webcam|mark\s+iv)\b/i.test(hay)) score += 10;
  if (/\.svg\//i.test(url)) score -= 10;
  // Prefer landscape / 4:3 / near-square product shots over extreme banners
  if (width > 0 && height > 0) {
    const ratio = width / height;
    if (ratio >= 0.7 && ratio <= 2.0) score += 6;
    else score -= 8;
  }
  return score;
}

function decodeSafe(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

/**
 * Pick the highest-scoring valid image candidate from combined upstream results.
 */
export function selectBestProductPhoto(query, candidates = []) {
  let best = null;
  let bestScore = -1;
  for (const c of candidates) {
    const score = scoreProductPhotoCandidate(query, c);
    if (score > bestScore) {
      bestScore = score;
      best = { ...c, score };
    }
  }
  return best;
}

/**
 * Build upstream search URLs (fixed allowlisted API hosts only).
 */
export function buildUpstreamPhotoSearchUrls(modelQuery) {
  const q = normalizeProductQuery(modelQuery);
  const enc = encodeURIComponent(q);
  return {
    query: q,
    wikimediaCommons:
      `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
      `&gsrsearch=${enc}&gsrlimit=6&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=720&format=json`,
    wikipedia:
      `https://en.wikipedia.org/w/api.php?action=query&generator=search` +
      `&gsrsearch=${enc}&gsrlimit=4&prop=pageimages&pithumbsize=720&format=json`,
    openverse:
      `https://api.openverse.org/v1/images/?q=${enc}&page_size=6&mature=false`,
  };
}

/**
 * Extract normalized candidate objects from Wikimedia Commons JSON payload.
 */
export function parseWikimediaCommonsCandidates(json) {
  const pages = json?.query?.pages;
  if (!pages || typeof pages !== 'object') return [];
  const out = [];
  for (const page of Object.values(pages)) {
    const info = Array.isArray(page?.imageinfo) ? page.imageinfo[0] : null;
    if (!info) continue;
    const url = info.thumburl || info.url;
    if (!url) continue;
    out.push({
      provider: 'wikimedia_commons',
      title: String(page.title || ''),
      url,
      mime: String(info.mime || ''),
      width: Number(info.thumbwidth || info.width || 0),
      height: Number(info.thumbheight || info.height || 0),
    });
  }
  return out;
}

/**
 * Extract normalized candidate objects from Wikipedia PageImages JSON payload.
 */
export function parseWikipediaCandidates(json) {
  const pages = json?.query?.pages;
  if (!pages || typeof pages !== 'object') return [];
  const out = [];
  for (const page of Object.values(pages)) {
    const thumb = page?.thumbnail;
    if (!thumb?.source) continue;
    out.push({
      provider: 'wikipedia',
      title: String(page.title || ''),
      url: String(thumb.source),
      mime: '',
      width: Number(thumb.width || 0),
      height: Number(thumb.height || 0),
    });
  }
  return out;
}

/**
 * Extract normalized candidate objects from Openverse JSON payload.
 */
export function parseOpenverseCandidates(json) {
  const results = Array.isArray(json?.results) ? json.results : [];
  return results
    .filter((r) => r && (r.url || r.thumbnail))
    .map((r) => ({
      provider: 'openverse',
      title: String(r.title || ''),
      url: String(r.url || r.thumbnail),
      mime: '',
      width: Number(r.width || 0),
      height: Number(r.height || 0),
    }));
}
