/**
 * SSJ HoloMotion Studio - Web Preview & Configuration Server (Port 3000).
 * Serves SSJ_HoloMotion_Studio.html, static assets, and real persistent
 * gesture/camera configuration endpoints backed by AirCommander/*.json.
 */

import crypto from 'node:crypto';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Modality } from '@google/genai';
import { WebSocketServer } from 'ws';
import { buildFrameMetadata } from './lib/telemetry_latency.mjs';
import { getNextVisualTheme, normalizeVisualTheme } from './lib/vfx_themes.mjs';
import {
  LIVE_HELP_MODEL,
  LIVE_HELP_VOICE,
  SSJ_HELP_SYSTEM_INSTRUCTION,
  formatLiveErrorMessage,
} from './lib/live_help_audio.mjs';
import {
  DEFAULT_CALIBRATION,
  clampCalibrationParam,
  normalizeCalibrationConfig,
} from './lib/one_euro_calibration.mjs';
import {
  DEFAULT_NEARBY_TTL_MS,
  mergeNearbyDevices,
} from './lib/nearby_discovery.mjs';
import { resolveDeviceProduct } from './lib/device_product_images.mjs';
import {
  buildUpstreamPhotoSearchUrls,
  isAllowedImageUrl,
  isAllowedRasterMime,
  isSpecificProductModel,
  normalizeProductQuery,
  parseOpenverseCandidates,
  parseWikimediaCommonsCandidates,
  parseWikipediaCandidates,
  selectBestProductPhoto,
} from './lib/exact_model_photo.mjs';
import {
  CONTEXT_MODES,
  DEFAULT_ERGONOMICS_CONFIG,
  applyContextModePreset,
  normalizeErgonomicsConfig,
} from './lib/ergonomics_suite.mjs';
import {
  DEFAULT_ACTIONS_RING_SLICES,
  normalizeCustomGestureRecord,
  exportStudioProfileBundle,
  parseStudioProfileBundle,
} from './lib/power_features.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';

const STUDIO_HTML_PATH = fs.existsSync(path.join(__dirname, 'AirCommander', 'SSJ_HoloMotion_Studio.html'))
  ? path.join(__dirname, 'AirCommander', 'SSJ_HoloMotion_Studio.html')
  : path.join(__dirname, 'SSJ_HoloMotion_Studio.html');
const FINGER_MESH_HTML_PATH = path.join(__dirname, 'finger_mesh_scene.html');
const MOBILE_HTML_PATH = fs.existsSync(path.join(__dirname, 'mobile_build', 'mobile_controller.html'))
  ? path.join(__dirname, 'mobile_build', 'mobile_controller.html')
  : path.join(__dirname, 'SSJ_HoloMotion_Mobile.html');
const GESTURE_CONFIG_PATH = path.join(__dirname, 'AirCommander', 'gesture_config.json');
const CAMERA_CONFIG_PATH = path.join(__dirname, 'AirCommander', 'camera_config.json');
const AIR_PAD_CONFIG_PATH = path.join(__dirname, 'AirCommander', 'air_pad_config.json');
const CUSTOM_GESTURES_PATH = path.join(__dirname, 'AirCommander', 'custom_gestures.json');
const PWA_MANIFEST_PATH = path.join(__dirname, 'public', 'manifest.json');
const PWA_SW_PATH = path.join(__dirname, 'public', 'sw.js');

const AVAILABLE_ACTIONS = [
  { id: 'MOVE_CURSOR', name: 'Move Cursor 👆', desc: 'Steer mouse cursor in real time with index finger' },
  { id: 'LEFT_CLICK', name: 'Left Click', desc: 'Standard single click with anchor lock' },
  { id: 'RIGHT_CLICK', name: 'Right Click', desc: 'Context menu click' },
  { id: 'DOUBLE_CLICK', name: 'Double Click', desc: 'Quick double click to open files/apps' },
  { id: 'MIDDLE_CLICK', name: 'Middle Click', desc: 'Open links in new background tab' },
  { id: 'START_DRAG', name: 'Drag & Drop', desc: 'Click and hold to drag windows/files' },
  { id: 'SCROLL', name: 'Smooth Scroll', desc: 'Inertial vertical wheel scrolling' },
  { id: 'VOLUME', name: 'Master Volume', desc: 'Fluid master volume up / down' },
  { id: 'SHOW_DESKTOP', name: 'Show Desktop (Win+D)', desc: 'Instantly minimize or restore all windows' },
  { id: 'ALT_TAB', name: 'Switch Apps (Alt+Tab)', desc: 'Switch to next running application' },
  { id: 'BROWSER_BACK', name: 'Browser Back', desc: 'Navigate backwards in web browser' },
  { id: 'BROWSER_FORWARD', name: 'Browser Forward', desc: 'Navigate forward in web browser' },
  { id: 'PLAY_PAUSE', name: 'Play / Pause Media', desc: 'Toggle media playback' },
  { id: 'MUTE', name: 'Mute / Unmute', desc: 'Instant master mute toggle' },
  { id: 'NONE', name: 'Disabled (None)', desc: 'Gesture recognized but does not trigger action' },
];

const AVAILABLE_GESTURES = [
  { id: 'POINT', name: 'Pointing Finger 👆', desc: 'Index finger extended (Steers mouse cursor)', icon: '👆' },
  { id: 'PINCH_INDEX', name: 'Index Pinch 🤏', desc: 'Thumb + Index finger tips touching', icon: '🤏' },
  { id: 'PINCH_MIDDLE', name: 'Middle Pinch ✌️', desc: 'Thumb + Middle finger tips touching', icon: '✌️' },
  { id: 'FIST_DRAG', name: 'Closed Fist ✊', desc: 'All fingers tightly curled', icon: '✊' },
  { id: 'PEACE_SCROLL', name: 'Peace Sign ✌️', desc: 'Index + Middle fingers extended', icon: '✌️' },
  { id: 'SHAKA_VOLUME', name: 'Shaka Sign 🤙', desc: 'Thumb + Pinky extended, middle curled', icon: '🤙' },
  { id: 'SPIDERMAN', name: 'Spider-Man 🤟', desc: 'Thumb, Index & Pinky extended', icon: '🤟' },
  { id: 'THREE_FINGERS', name: 'Three Fingers 🖖', desc: 'Index, Middle, Ring extended', icon: '🖖' },
  { id: 'OPEN_PALM', name: 'Open Palm 🖐️', desc: 'All 5 fingers extended spread (Resting Air Clutch - freezes cursor)', icon: '🖐️' },
  { id: 'THUMBS_UP', name: 'Thumbs Up 👍', desc: 'Thumb pointing straight up', icon: '👍' },
];

const DEFAULT_GESTURE_CONFIG = {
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
};

function readJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8').replace(/\0/g, '').trim();
      if (raw) return JSON.parse(raw);
    }
  } catch {
    // fallback below
  }
  return structuredClone(fallback);
}

function writeJsonSafe(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
    return true;
  } catch {
    return false;
  }
}

const DEFAULT_AIR_PAD_BINDINGS = {
  '1': 'PLAY_PAUSE',
  '2': 'PREV_TRACK',
  '3': 'NEXT_TRACK',
  '4': 'VOL_DOWN',
  '5': 'VOL_UP',
  '6': 'CTRL+C',
  '7': 'CTRL+V',
  '8': 'CTRL+Z',
  '9': 'WIN+SHIFT+S',
  '10': 'WIN+D',
};

let gestureMappings = readJsonSafe(GESTURE_CONFIG_PATH, DEFAULT_GESTURE_CONFIG);
let cameraConfig = readJsonSafe(CAMERA_CONFIG_PATH, {
  camera_idx: 0,
  camera_url: '',
  source_type: 'webcam',
  auto_detect: true,
});
let airPadBindings = readJsonSafe(AIR_PAD_CONFIG_PATH, DEFAULT_AIR_PAD_BINDINGS);

function getLocalLanIps() {
  const ips = [];
  const ifaces = os.networkInterfaces();
  for (const entries of Object.values(ifaces)) {
    for (const item of entries || []) {
      if (item && item.family === 'IPv4' && !item.internal && item.address && !ips.includes(item.address)) {
        ips.push(item.address);
      }
    }
  }
  return ips;
}

function generatePairCode() {
  return String(crypto.randomInt(100000, 1000000));
}

function classifyTransport(ip) {
  const clean = String(ip || '').replace(/^::ffff:/, '').trim();
  if (!clean || clean === '127.0.0.1' || clean === '::1' || clean === 'localhost') {
    return 'USB ADB';
  }
  return 'Wi-Fi LAN';
}

const pairState = {
  code: generatePairCode(),
  devices: [],
  attempts: new Map(),
};
const PAIR_MAX_FAILED_ATTEMPTS = 6;
const PAIR_RATE_WINDOW_MS = 60_000;

function getPairPayload(reqHost, regenerate = false) {
  if (regenerate) pairState.code = generatePairCode();
  const ips = getLocalLanIps();
  const host = reqHost || `${ips[0] || '127.0.0.1'}:${PORT}`;
  return {
    success: true,
    code: pairState.code,
    host,
    ips,
    port: PORT,
    pair_url: `http://${host}/pair?code=${pairState.code}`,
    mobile_url: `http://${host}/mobile?code=${pairState.code}`,
    paired_devices: pairState.devices,
  };
}

function verifyPairCode(reqCode, clientIp = '', deviceName = 'Mobile Device') {
  const ipKey = String(clientIp || 'unknown').replace(/^::ffff:/, '');
  const now = Date.now();
  const recent = (pairState.attempts.get(ipKey) || []).filter((ts) => now - ts < PAIR_RATE_WINDOW_MS);
  if (recent.length >= PAIR_MAX_FAILED_ATTEMPTS) {
    pairState.attempts.set(ipKey, recent);
    return { ok: false, reason: 'RATE_LIMITED', device: null };
  }
  const a = Buffer.from(String(reqCode || '').trim(), 'utf8');
  const b = Buffer.from(pairState.code, 'utf8');
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!match) {
    recent.push(now);
    pairState.attempts.set(ipKey, recent);
    return { ok: false, reason: 'INVALID_CODE', device: null };
  }
  pairState.attempts.delete(ipKey);
  const entry = {
    ip: ipKey,
    name: String(deviceName || 'Mobile Device').slice(0, 40),
    transport: classifyTransport(ipKey),
    paired_at: new Date().toTimeString().slice(0, 8),
  };
  pairState.devices = pairState.devices.filter((d) => d.ip !== entry.ip).slice(-9).concat(entry);
  upsertNearbyDevice({
    id: `paired-${ipKey}`,
    name: entry.name,
    role: 'mobile',
    platform: 'Mobile Controller',
    ip: ipKey,
    host: ipKey,
    transport: entry.transport,
    connected: true,
    approved: true,
    capabilities: ['air_camera', 'trackpad', 'desktop_view'],
  });
  return { ok: true, reason: 'OK', device: entry };
}

let nearbyDevicesRegistry = [];

function upsertNearbyDevice(payload, clientIp = '') {
  const ipKey = String(payload.ip || clientIp || '127.0.0.1').replace(/^::ffff:/, '').trim();
  const id = String(payload.device_id || payload.id || `${payload.role || 'mobile'}-${ipKey}`).slice(0, 64);
  const now = Date.now();
  const incoming = {
    id,
    name: String(payload.name || payload.device_name || 'Nearby Mobile').slice(0, 64),
    role: payload.role === 'desktop' ? 'desktop' : 'mobile',
    platform: String(payload.platform || payload.os || 'Mobile').slice(0, 48),
    ip: ipKey,
    host: String(payload.host || ipKey).slice(0, 96),
    transport: payload.transport || classifyTransport(ipKey),
    rtt_ms: typeof payload.rtt_ms === 'number' ? payload.rtt_ms : null,
    resolution: String(payload.resolution || '').slice(0, 32),
    capabilities: Array.isArray(payload.capabilities) ? payload.capabilities.slice(0, 6) : ['air_camera', 'trackpad'],
    connected: payload.connected !== undefined ? Boolean(payload.connected) : undefined,
    approved: payload.approved !== undefined ? Boolean(payload.approved) : undefined,
    last_seen_ms: now,
  };
  nearbyDevicesRegistry = mergeNearbyDevices(nearbyDevicesRegistry, [incoming], now, DEFAULT_NEARBY_TTL_MS * 2);
  return nearbyDevicesRegistry.find((d) => d.id === id) || incoming;
}

function getNearbyPayload(reqHost) {
  const now = Date.now();
  nearbyDevicesRegistry = mergeNearbyDevices(nearbyDevicesRegistry, [], now, DEFAULT_NEARBY_TTL_MS * 2);
  const pairInfo = getPairPayload(reqHost, false);
  const rawHostName = (os.hostname() || '').trim();
  const friendlyName = (!rawHostName || rawHostName.toLowerCase() === 'localhost')
    ? 'SSJ HoloMotion Studio'
    : rawHostName;
  return {
    success: true,
    self_host: {
      name: friendlyName,
      os: process.platform === 'win32' ? 'Windows PC' : process.platform === 'darwin' ? 'macOS' : 'Linux Studio',
      host: pairInfo.host,
      ips: pairInfo.ips,
      port: PORT,
      resolution: '1920 x 1080',
      pair_code: pairInfo.code,
      pair_url: pairInfo.pair_url,
      mobile_url: pairInfo.mobile_url,
    },
    devices: nearbyDevicesRegistry,
    count: nearbyDevicesRegistry.length,
    pair_code: pairInfo.code,
    pair_url: pairInfo.pair_url,
    paired_devices: pairInfo.paired_devices,
  };
}

let lastMobilePushMs = 0;

const state = {
  active_gesture: 'IDLE',
  action_desc: 'Ready · AirCommander for live webcam',
  fps: 30.0,
  render_fps: 30.0,
  cursor_hz: 120.0,
  inference_ms: 11.4,
  e2e_latency_ms: 21.8,
  camera_format: '640x480@30fps (MJPG)',
  cursor_pos: [960, 540],
  tracking_active: true,
  is_paused: false,
  mouse_control_enabled: true,
  sensitivity: DEFAULT_CALIBRATION.sensitivity,
  margin_x: 0.14,
  margin_y: 0.16,
  one_euro_filter: {
    minCutoff: DEFAULT_CALIBRATION.minCutoff,
    beta: DEFAULT_CALIBRATION.beta,
    dCutoff: DEFAULT_CALIBRATION.dCutoff,
    deadzone: DEFAULT_CALIBRATION.deadzone,
  },
  brightness_boost: 1.0,
  camera_idx: cameraConfig.camera_idx ?? 0,
  is_dragging: false,
  mirror_feed: true,
  sound_enabled: true,
  hand_count: 0,
  raw_hand_pos: null,
  hand_scale: 0.0,
  finger_count_total: 0,
  ten_finger_mode: true,
  holo_draw_enabled: false,
  air_pad_enabled: false,
  air_pad_synth: false,
  air_pad_last_hit: '',
  primary_hand: { gesture: 'IDLE', action: '', fingers: {} },
  secondary_hand: { gesture: 'IDLE', action: '', fingers: {} },
  visual_theme: 'DOCTOR_STRANGE',
  theme_mode: 'dark',
  theme_accent: '',
  ergonomics_config: { ...DEFAULT_ERGONOMICS_CONFIG },
  custom_gestures: (() => {
    try {
      if (fs.existsSync(CUSTOM_GESTURES_PATH)) {
        const raw = JSON.parse(fs.readFileSync(CUSTOM_GESTURES_PATH, 'utf8'));
        if (Array.isArray(raw)) return raw.map((g) => normalizeCustomGestureRecord(g)).filter(Boolean);
      }
    } catch {
      // ignore invalid custom_gestures.json
    }
    return [];
  })(),
  actions_ring_slices: DEFAULT_ACTIONS_RING_SLICES.map((s) => ({ ...s })),
  power_features_config: {
    twoHandZoom: true,
    windowSnap: true,
    wellnessEnabled: true,
    wellnessIntervalMin: 20,
  },
  last_macro_event: null,
  lighting_quality: {
    status: 'optimal',
    severity: 'ok',
    label: 'Lighting Optimal',
    tip: 'Clean illumination and hand distance for 60fps tracking.',
    recommendedGamma: 1.0,
  },
};

const PREVIEW_SVG = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="70%">
      <stop offset="0%" stop-color="#22134A"/>
      <stop offset="100%" stop-color="#0E0824"/>
    </radialGradient>
  </defs>
  <rect width="960" height="540" fill="url(#bg)"/>
  <rect x="134" y="86" width="692" height="368" fill="none" stroke="#C8FF00" stroke-width="2" stroke-dasharray="10 8" opacity="0.65"/>
  <text x="150" y="112" fill="#C8FF00" font-family="monospace" font-size="13" font-weight="bold">ACTIVE ERGONOMIC ZONE (1:1 HUD-TO-CURSOR MATCH)</text>
  <text x="480" y="248" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="28" font-weight="900">SSJ HOLOMOTION — VIDEO MODE + 120 Hz PIPELINE</text>
  <text x="480" y="286" text-anchor="middle" fill="#DEC5F8" font-family="monospace" font-size="15">MediaPipe RunningMode.VIDEO · Normalized 1€ + 2D Kalman · Pre-Pinch Anchor Lock</text>
  <text x="480" y="330" text-anchor="middle" fill="#C8FF00" font-family="monospace" font-size="14">Live webcam tracking requires Windows host: run AirCommander/server_app.py</text>
</svg>`,
  'utf8'
);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.task': 'application/octet-stream',
};

function sendJson(res, payload, status = 200) {
  const buf = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
    'Content-Length': buf.length,
  });
  res.end(buf);
}

function sendFile(res, filePath, headOnly = false) {
  const ext = path.extname(filePath).toLowerCase();
  const ctype = MIME_TYPES[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);
  res.writeHead(200, {
    'Content-Type': ctype,
    'Access-Control-Allow-Origin': '*',
    'Content-Length': stat.size,
  });
  if (headOnly) {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function resolveAssetPath(urlPathname) {
  const rel = urlPathname.replace(/^\/+/, '');
  const normalized = path.normalize(rel);
  if (normalized.includes('..')) return null;

  const baseName = path.basename(normalized);
  const candidates = [
    path.join(__dirname, normalized),
    path.join(__dirname, 'AirCommander', normalized),
    path.join(__dirname, 'assets', 'icons', baseName),
    path.join(__dirname, 'AirCommander', 'assets', 'icons', baseName),
  ];

  for (const p of candidates) {
    if (fs.existsSync(p) && fs.statSync(p).isFile()) {
      return p;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Exact-Model Product Photo Lookup + Disk/Memory Cache (Safe Allowlisted Proxy)
// ---------------------------------------------------------------------------
const DEVICE_PHOTO_CACHE_DIR = path.resolve(os.tmpdir(), 'ssj_holomotion_device_photos');
const DEVICE_PHOTO_MAX_BYTES = 3 * 1024 * 1024;
const DEVICE_PHOTO_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const devicePhotoMemCache = new Map();
const devicePhotoInFlight = new Map();

function ensureDevicePhotoCacheDir() {
  try {
    fs.mkdirSync(DEVICE_PHOTO_CACHE_DIR, { recursive: true });
  } catch {
    // non-fatal; memory cache still works
  }
}

function getSafePhotoCachePaths(normalizedQuery) {
  const hash = crypto.createHash('sha256').update(normalizedQuery.toLowerCase()).digest('hex').slice(0, 24);
  const binPath = path.resolve(DEVICE_PHOTO_CACHE_DIR, `${hash}.bin`);
  const metaPath = path.resolve(DEVICE_PHOTO_CACHE_DIR, `${hash}.json`);
  const prefix = DEVICE_PHOTO_CACHE_DIR + path.sep;
  if (!binPath.startsWith(prefix) || !metaPath.startsWith(prefix)) {
    return null;
  }
  return { hash, binPath, metaPath };
}

async function fetchAllowlistedImageBytes(initialUrl, maxRedirects = 2) {
  let currentUrl = initialUrl;
  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    if (!isAllowedImageUrl(currentUrl)) return null;
    const resp = await fetch(currentUrl, {
      redirect: 'manual',
      headers: {
        'User-Agent': 'SSJ-HoloMotion/1.0 (hardware-device-catalog)',
        Accept: 'image/jpeg,image/png,image/webp;q=0.9,*/*;q=0.1',
      },
      signal: AbortSignal.timeout(6000),
    });
    if (resp.status >= 300 && resp.status < 400) {
      const loc = resp.headers.get('location');
      if (!loc) return null;
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    if (!resp.ok) return null;
    const contentType = (resp.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!isAllowedRasterMime(contentType)) return null;
    const lenHeader = Number(resp.headers.get('content-length') || 0);
    if (lenHeader > DEVICE_PHOTO_MAX_BYTES) return null;
    const ab = await resp.arrayBuffer();
    if (!ab || ab.byteLength < 1024 || ab.byteLength > DEVICE_PHOTO_MAX_BYTES) return null;
    return {
      bytes: Buffer.from(ab),
      contentType: contentType === 'image/jpg' ? 'image/jpeg' : contentType,
    };
  }
  return null;
}

async function fetchJsonSafe(url) {
  try {
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'SSJ-HoloMotion/1.0 (hardware-device-catalog)',
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(4500),
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch {
    return null;
  }
}

async function lookupExactModelPhoto(rawModel) {
  const query = normalizeProductQuery(rawModel);
  if (!isSpecificProductModel(query)) {
    return { found: false, query, source: 'generic-studio' };
  }

  const cacheKey = query.toLowerCase();
  const memHit = devicePhotoMemCache.get(cacheKey);
  if (memHit && Date.now() - memHit.cachedAt < DEVICE_PHOTO_TTL_MS) {
    return memHit;
  }

  ensureDevicePhotoCacheDir();
  const paths = getSafePhotoCachePaths(query);
  if (paths && fs.existsSync(paths.metaPath) && fs.existsSync(paths.binPath)) {
    try {
      const meta = JSON.parse(fs.readFileSync(paths.metaPath, 'utf8'));
      if (meta && Date.now() - Number(meta.cachedAt || 0) < DEVICE_PHOTO_TTL_MS) {
        const bytes = fs.readFileSync(paths.binPath);
        if (bytes.length >= 1024 && bytes.length <= DEVICE_PHOTO_MAX_BYTES) {
          const entry = { ...meta, bytes };
          devicePhotoMemCache.set(cacheKey, entry);
          return entry;
        }
      }
    } catch {
      // ignore corrupted cache entry
    }
  }

  if (devicePhotoInFlight.has(cacheKey)) {
    return devicePhotoInFlight.get(cacheKey);
  }

  const promise = (async () => {
    const urls = buildUpstreamPhotoSearchUrls(query);
    const [commonsJson, wikiJson, ovJson] = await Promise.all([
      fetchJsonSafe(urls.wikimediaCommons),
      fetchJsonSafe(urls.wikipedia),
      fetchJsonSafe(urls.openverse),
    ]);
    const candidates = [
      ...parseWikimediaCommonsCandidates(commonsJson),
      ...parseWikipediaCandidates(wikiJson),
      ...parseOpenverseCandidates(ovJson),
    ];

    const best = selectBestProductPhoto(query, candidates);

    if (best) {
      const downloaded = await fetchAllowlistedImageBytes(best.url);
      if (downloaded) {
        const entry = {
          found: true,
          query,
          title: best.title,
          provider: best.provider,
          source: `exact-model:${best.provider}`,
          contentType: downloaded.contentType,
          bytes: downloaded.bytes,
          cachedAt: Date.now(),
        };
        devicePhotoMemCache.set(cacheKey, entry);
        if (paths) {
          try {
            fs.writeFileSync(paths.binPath, downloaded.bytes);
            fs.writeFileSync(
              paths.metaPath,
              JSON.stringify({
                found: true,
                query: entry.query,
                title: entry.title,
                provider: entry.provider,
                source: entry.source,
                contentType: entry.contentType,
                cachedAt: entry.cachedAt,
              })
            );
          } catch {
            // disk cache is best-effort
          }
        }
        return entry;
      }
    }

    const miss = {
      found: false,
      query,
      source: 'studio-fallback',
      cachedAt: Date.now() - (DEVICE_PHOTO_TTL_MS - 10 * 60 * 1000),
    };
    devicePhotoMemCache.set(cacheKey, miss);
    return miss;
  })().finally(() => {
    devicePhotoInFlight.delete(cacheKey);
  });

  devicePhotoInFlight.set(cacheKey, promise);
  return promise;
}

function readBodyBuffer(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolve) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total <= maxBytes) chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', () => resolve(Buffer.alloc(0)));
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const q = url.searchParams;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': req.headers.origin || '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-SSJ-Pair-Token',
    });
    return res.end();
  }

  if (pathname === '/' || pathname === '/index.html') {
    if (fs.existsSync(STUDIO_HTML_PATH)) {
      return sendFile(res, STUDIO_HTML_PATH);
    }
    res.writeHead(404);
    return res.end('SSJ_HoloMotion_Studio.html not found');
  }

  if (pathname === '/finger-mesh' || pathname === '/finger_mesh_scene.html') {
    if (fs.existsSync(FINGER_MESH_HTML_PATH)) {
      return sendFile(res, FINGER_MESH_HTML_PATH);
    }
    res.writeHead(404);
    return res.end('finger_mesh_scene.html not found');
  }

  if (pathname === '/mobile' || pathname === '/mobile/' || pathname === '/mobile_build/assets/index.html') {
    if (fs.existsSync(MOBILE_HTML_PATH)) {
      return sendFile(res, MOBILE_HTML_PATH);
    }
    res.writeHead(404);
    return res.end('mobile_controller.html not found');
  }

  if (pathname === '/SSJ_HoloMotion_Mobile.html') {
    if (fs.existsSync(MOBILE_HTML_PATH)) {
      return sendFile(res, MOBILE_HTML_PATH);
    }
    res.writeHead(404);
    return res.end('SSJ_HoloMotion_Mobile.html not found');
  }

  if (pathname === '/SSJ_HoloMotion.apk') {
    const apkPath = path.join(__dirname, 'SSJ_HoloMotion.apk');
    if (fs.existsSync(apkPath)) {
      return sendFile(res, apkPath, req.method === 'HEAD');
    }
    res.writeHead(404);
    return res.end('APK Not Found');
  }

  if (pathname === '/video_feed' || pathname === '/desktop_feed' || pathname === '/api/device_snapshot') {
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Access-Control-Allow-Origin': '*',
      'Content-Length': PREVIEW_SVG.length,
    });
    return res.end(PREVIEW_SVG);
  }

  if (pathname === '/api/desktop_info') {
    const pairInfo = getPairPayload(req.headers.host, false);
    const nearby = getNearbyPayload(req.headers.host);
    return sendJson(res, {
      name: nearby.self_host.name,
      os: nearby.self_host.os,
      width: 1920,
      height: 1080,
      primary_width: 1920,
      primary_height: 1080,
      virtual_bounds: { x: 0, y: 0, width: 1920, height: 1080 },
      port: PORT,
      ips: pairInfo.ips,
      pair_code: pairInfo.code,
      pair_url: pairInfo.pair_url,
      paired_devices: pairInfo.paired_devices,
      nearby_count: nearby.count,
      active_app: { process: 'SSJ_HoloMotion_Studio', title: 'SSJ HoloMotion Studio', pid: process.pid, category: 'studio' },
      mobile_camera_active: Date.now() - lastMobilePushMs < 1500,
    });
  }

  if (pathname === '/api/nearby_devices') {
    return sendJson(res, getNearbyPayload(req.headers.host));
  }

  if (pathname === '/api/nearby_announce' && req.method === 'POST') {
    const buf = await readBodyBuffer(req);
    let body = {};
    try {
      body = JSON.parse(buf.toString('utf8') || '{}');
    } catch {
      return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
    }
    const clientIp = req.socket?.remoteAddress || '127.0.0.1';
    const existing = nearbyDevicesRegistry.find((d) => d.id === String(body.device_id || body.id || ''));
    const device = upsertNearbyDevice({
      ...body,
      connected: body.connected !== undefined ? Boolean(body.connected) : Boolean(existing?.connected),
      approved: existing?.approved || Boolean(body.connected),
    }, clientIp);
    const pairInfo = getPairPayload(req.headers.host, false);
    return sendJson(res, {
      success: true,
      device,
      approved: Boolean(device.approved),
      connected: Boolean(device.connected),
      pair_code: device.approved ? pairInfo.code : undefined,
      host: pairInfo.host,
    });
  }

  if (pathname === '/api/nearby_invite') {
    const deviceId = (q.get('device_id') || '').trim();
    const pairInfo = getPairPayload(req.headers.host, false);
    const found = nearbyDevicesRegistry.find((d) => d.id === deviceId);
    if (found && (found.approved || found.connected)) {
      return sendJson(res, {
        success: true,
        approved: true,
        connected: Boolean(found.connected),
        code: pairInfo.code,
        host: pairInfo.host,
        pair_url: pairInfo.pair_url,
        device: found,
      });
    }
    return sendJson(res, { success: true, approved: false, connected: false });
  }

  if (pathname === '/api/nearby_connect' && req.method === 'POST') {
    const buf = await readBodyBuffer(req);
    let body = {};
    try {
      body = JSON.parse(buf.toString('utf8') || '{}');
    } catch {
      return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
    }
    const deviceId = String(body.device_id || body.id || '').trim();
    if (!deviceId) {
      return sendJson(res, { success: false, error: 'device_id is required' }, 400);
    }
    const existing = nearbyDevicesRegistry.find((d) => d.id === deviceId);
    const device = upsertNearbyDevice({
      ...(existing || {}),
      id: deviceId,
      name: body.name || existing?.name || 'Nearby Mobile',
      platform: body.platform || existing?.platform || 'Mobile',
      ip: existing?.ip || body.ip || '127.0.0.1',
      transport: body.transport || existing?.transport,
      connected: true,
      approved: true,
    });
    const pairEntry = {
      ip: device.ip || '127.0.0.1',
      name: device.name,
      transport: device.transport,
      paired_at: new Date().toTimeString().slice(0, 8),
    };
    pairState.devices = pairState.devices.filter((d) => d.name !== pairEntry.name || d.ip !== pairEntry.ip).slice(-9).concat(pairEntry);
    return sendJson(res, {
      success: true,
      device,
      ...getNearbyPayload(req.headers.host),
    });
  }

  if (pathname === '/api/nearby_disconnect' && req.method === 'POST') {
    const buf = await readBodyBuffer(req);
    let body = {};
    try {
      body = JSON.parse(buf.toString('utf8') || '{}');
    } catch {
      return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
    }
    const deviceId = String(body.device_id || body.id || '').trim();
    const target = nearbyDevicesRegistry.find((d) => d.id === deviceId);
    nearbyDevicesRegistry = nearbyDevicesRegistry.map((d) =>
      d.id === deviceId ? { ...d, connected: false, approved: false } : d
    );
    if (target) {
      pairState.devices = pairState.devices.filter((p) => p.ip !== target.ip || p.name !== target.name);
    }
    return sendJson(res, {
      success: true,
      ...getNearbyPayload(req.headers.host),
    });
  }

  if (pathname === '/api/pair_code') {
    const regen = ['1', 'true', 'yes'].includes((q.get('new') || '0').toLowerCase());
    return sendJson(res, getPairPayload(req.headers.host, regen));
  }

  if (pathname === '/api/verify_pair') {
    let reqCode = q.get('code') || '';
    let devName = q.get('name') || 'Mobile Device';
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      try {
        const body = JSON.parse(buf.toString('utf8') || '{}');
        reqCode = body.code || reqCode;
        devName = body.name || devName;
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
    }
    const clientIp = req.socket?.remoteAddress || '127.0.0.1';
    const check = verifyPairCode(reqCode, clientIp, devName);
    if (check.ok) {
      return sendJson(res, { success: true, device: check.device, ...getPairPayload(req.headers.host, false) });
    }
    if (check.reason === 'RATE_LIMITED') {
      return sendJson(res, { success: false, error: 'Too many attempts. Try again in 60 seconds.' }, 429);
    }
    return sendJson(res, { success: false, error: 'Invalid pair code' }, 401);
  }

  if (pathname === '/pair') {
    const reqCode = q.get('code') || '';
    const clientIp = req.socket?.remoteAddress || '127.0.0.1';
    const check = verifyPairCode(reqCode, clientIp, 'Mobile Browser');
    if (check.ok) {
      res.writeHead(302, { Location: `/mobile?code=${pairState.code}&paired=1` });
      return res.end();
    }
    const html = Buffer.from(
      "<!doctype html><html><body style='font-family:sans-serif;background:#111;color:#fff;padding:32px;text-align:center'>" +
      "<h2>SSJ HoloMotion Pair</h2><p>Enter the 6-digit code shown on your desktop:</p>" +
      "<form action='/pair' method='get'><input name='code' maxlength='6' placeholder='6-digit code' style='font-size:20px;padding:10px;border-radius:8px;text-align:center'/>" +
      "<br><br><button type='submit' style='font-size:16px;padding:10px 24px;border-radius:8px;background:#c8ff00;font-weight:bold'>Connect</button></form></body></html>",
      'utf8'
    );
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': html.length });
    return res.end(html);
  }

  if (pathname === '/api/status') {
    return sendJson(res, buildStatusPayload());
  }

  if (pathname === '/api/toggle_tracking') {
    state.tracking_active = !state.tracking_active;
    state.active_gesture = state.tracking_active ? 'IDLE' : 'STOPPED';
    broadcastTelemetryNow();
    return sendJson(res, { success: true, tracking_active: state.tracking_active });
  }

  if (pathname === '/api/toggle_pause') {
    state.is_paused = !state.is_paused;
    broadcastTelemetryNow();
    return sendJson(res, { success: true, is_paused: state.is_paused });
  }

  if (pathname === '/api/toggle_mouse') {
    state.mouse_control_enabled = !state.mouse_control_enabled;
    broadcastTelemetryNow();
    return sendJson(res, { success: true, mouse_control_enabled: state.mouse_control_enabled });
  }

  if (pathname === '/api/toggle_sound') {
    state.sound_enabled = !state.sound_enabled;
    broadcastTelemetryNow();
    return sendJson(res, { success: true, sound_enabled: state.sound_enabled });
  }

  if (pathname === '/api/toggle_mirror') {
    state.mirror_feed = !state.mirror_feed;
    broadcastTelemetryNow();
    return sendJson(res, { success: true, mirror_feed: state.mirror_feed });
  }

  if (pathname === '/api/toggle_visual_theme') {
    state.visual_theme = getNextVisualTheme(state.visual_theme);
    broadcastTelemetryNow();
    return sendJson(res, { success: true, visual_theme: state.visual_theme });
  }

  if (pathname === '/api/set_visual_theme') {
    let requested = q.get('theme') || '';
    let reqMode = q.get('mode') || '';
    let reqAccent = q.get('accent') || '';
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      try {
        const body = JSON.parse(buf.toString('utf8') || '{}');
        requested = body.theme || body.visual_theme || requested;
        reqMode = body.mode || reqMode;
        reqAccent = body.accent || reqAccent;
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
    }
    state.visual_theme = normalizeVisualTheme(requested || state.visual_theme);
    if (['dark', 'light', 'oled', 'auto'].includes(String(reqMode).toLowerCase())) {
      state.theme_mode = String(reqMode).toLowerCase();
    }
    if (reqAccent) state.theme_accent = String(reqAccent).slice(0, 24);
    return sendJson(res, {
      success: true,
      visual_theme: state.visual_theme,
      theme_mode: state.theme_mode,
      theme_accent: state.theme_accent,
    });
  }

  if (pathname === '/api/set_sensitivity') {
    const raw = q.get('val');
    if (raw !== null) {
      state.sensitivity = clampCalibrationParam('sensitivity', raw);
    }
    broadcastTelemetryNow();
    return sendJson(res, { success: true, sensitivity: state.sensitivity });
  }

  if (pathname === '/api/set_filter_config') {
    const next = normalizeCalibrationConfig({
      sensitivity: q.has('sensitivity') ? q.get('sensitivity') : state.sensitivity,
      minCutoff: q.has('minCutoff') ? q.get('minCutoff') : state.one_euro_filter.minCutoff,
      beta: q.has('beta') ? q.get('beta') : state.one_euro_filter.beta,
      dCutoff: q.has('dCutoff') ? q.get('dCutoff') : state.one_euro_filter.dCutoff,
      deadzone: q.has('deadzone') ? q.get('deadzone') : state.one_euro_filter.deadzone,
    });
    state.sensitivity = next.sensitivity;
    state.one_euro_filter = {
      minCutoff: next.minCutoff,
      beta: next.beta,
      dCutoff: next.dCutoff,
      deadzone: next.deadzone,
    };
    broadcastTelemetryNow();
    return sendJson(res, {
      success: true,
      sensitivity: state.sensitivity,
      one_euro_filter: state.one_euro_filter,
    });
  }

  if (pathname === '/api/set_brightness') {
    const val = Number.parseFloat(q.get('val') ?? '1.0');
    if (Number.isFinite(val)) {
      state.brightness_boost = Math.max(1.0, Math.min(3.0, val));
    }
    broadcastTelemetryNow();
    return sendJson(res, { success: true, brightness_boost: state.brightness_boost });
  }

  if (pathname === '/api/ergonomics_config') {
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      let body = {};
      try {
        body = JSON.parse(buf.toString('utf8') || '{}');
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
      if (body.applyContextMode && CONTEXT_MODES[body.applyContextMode]) {
        const applied = applyContextModePreset(body.applyContextMode, state.ergonomics_config);
        state.ergonomics_config = normalizeErgonomicsConfig({ ...applied.config, ...body }, applied.config);
        const defs = applied.preset.defaults;
        if (defs.sensitivity !== undefined) state.sensitivity = defs.sensitivity;
        if (defs.minCutoff !== undefined) state.one_euro_filter.minCutoff = defs.minCutoff;
        if (defs.beta !== undefined) state.one_euro_filter.beta = defs.beta;
        if (defs.deadzone !== undefined) state.one_euro_filter.deadzone = defs.deadzone;
        if (applied.preset.gestures) {
          gestureMappings.RIGHT = { ...gestureMappings.RIGHT, ...applied.preset.gestures };
          gestureMappings.LEFT = { ...gestureMappings.LEFT, ...applied.preset.gestures };
          writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
        }
      } else {
        state.ergonomics_config = normalizeErgonomicsConfig(body, state.ergonomics_config);
      }
    }
    return sendJson(res, {
      success: true,
      ergonomics_config: state.ergonomics_config,
      sensitivity: state.sensitivity,
      one_euro_filter: state.one_euro_filter,
      gesture_mappings: gestureMappings,
      lighting_quality: state.lighting_quality,
    });
  }

  if (pathname === '/api/custom_gestures') {
    if (req.method === 'DELETE') {
      const targetId = String(q.get('id') || '').trim();
      state.custom_gestures = state.custom_gestures.filter((g) => g.id !== targetId);
      writeJsonSafe(CUSTOM_GESTURES_PATH, state.custom_gestures);
      return sendJson(res, { success: true, custom_gestures: state.custom_gestures });
    }
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      let body = {};
      try {
        body = JSON.parse(buf.toString('utf8') || '{}');
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
      if (body.deleteId) {
        state.custom_gestures = state.custom_gestures.filter((g) => g.id !== String(body.deleteId));
        writeJsonSafe(CUSTOM_GESTURES_PATH, state.custom_gestures);
        return sendJson(res, { success: true, custom_gestures: state.custom_gestures });
      }
      const record = normalizeCustomGestureRecord(body);
      if (!record) {
        return sendJson(res, { success: false, error: 'Valid gesture signature (10 numbers) is required' }, 400);
      }
      const idx = state.custom_gestures.findIndex((g) => g.id === record.id);
      if (idx >= 0) {
        state.custom_gestures[idx] = record;
      } else {
        state.custom_gestures = [...state.custom_gestures.slice(-23), record];
      }
      writeJsonSafe(CUSTOM_GESTURES_PATH, state.custom_gestures);
      return sendJson(res, { success: true, gesture: record, custom_gestures: state.custom_gestures });
    }
    return sendJson(res, { success: true, custom_gestures: state.custom_gestures });
  }

  if (pathname === '/api/macro_action') {
    let body = {};
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      try {
        body = JSON.parse(buf.toString('utf8') || '{}');
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
    } else {
      body = {
        action: q.get('action') || '',
        label: q.get('label') || '',
        source: q.get('source') || 'studio',
        text: q.get('text') || '',
      };
    }
    const action = String(body.action || '').trim().slice(0, 48);
    if (!action) {
      return sendJson(res, { success: false, error: 'Missing action' }, 400);
    }
    const event = {
      id: Date.now(),
      action,
      label: String(body.label || action).trim().slice(0, 48),
      source: String(body.source || 'studio').trim().slice(0, 24),
      text: body.text ? String(body.text).slice(0, 240) : '',
      timestampMs: Date.now(),
    };
    state.last_macro_event = event;
    return sendJson(res, { success: true, event });
  }

  if (pathname === '/api/power_features_config') {
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      let body = {};
      try {
        body = JSON.parse(buf.toString('utf8') || '{}');
      } catch {
        return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
      }
      if (typeof body.twoHandZoom === 'boolean') state.power_features_config.twoHandZoom = body.twoHandZoom;
      if (typeof body.windowSnap === 'boolean') state.power_features_config.windowSnap = body.windowSnap;
      if (typeof body.wellnessEnabled === 'boolean') state.power_features_config.wellnessEnabled = body.wellnessEnabled;
      if (body.wellnessIntervalMin !== undefined) {
        const mins = Number(body.wellnessIntervalMin);
        if (Number.isFinite(mins)) {
          state.power_features_config.wellnessIntervalMin = Math.max(5, Math.min(60, Math.round(mins)));
        }
      }
      if (Array.isArray(body.actionsRingSlices) && body.actionsRingSlices.length === 8) {
        state.actions_ring_slices = body.actionsRingSlices.map((s, i) => ({
          id: String(s?.id || DEFAULT_ACTIONS_RING_SLICES[i].id).slice(0, 32),
          label: String(s?.label || DEFAULT_ACTIONS_RING_SLICES[i].label).slice(0, 24),
          action: String(s?.action || DEFAULT_ACTIONS_RING_SLICES[i].action).slice(0, 36),
          shortcut: String(s?.shortcut || s?.hotkey || DEFAULT_ACTIONS_RING_SLICES[i].shortcut).slice(0, 20),
          color: String(s?.color || DEFAULT_ACTIONS_RING_SLICES[i].color).slice(0, 20),
        }));
      }
    }
    return sendJson(res, {
      success: true,
      power_features_config: state.power_features_config,
      actions_ring_slices: state.actions_ring_slices,
    });
  }

  if (pathname === '/api/profile_bundle') {
    if (req.method === 'POST') {
      const buf = await readBodyBuffer(req);
      const rawText = buf.toString('utf8') || '{}';
      const parsed = parseStudioProfileBundle(rawText);
      if (!parsed.ok) {
        return sendJson(res, { success: false, error: parsed.error }, 400);
      }
      const p = parsed.bundle;
      if (p.ergonomicsConfig && Object.keys(p.ergonomicsConfig).length > 0) {
        state.ergonomics_config = normalizeErgonomicsConfig(p.ergonomicsConfig, state.ergonomics_config);
      }
      if (p.gestureMappings && (p.gestureMappings.RIGHT || p.gestureMappings.LEFT)) {
        if (p.gestureMappings.RIGHT) gestureMappings.RIGHT = { ...gestureMappings.RIGHT, ...p.gestureMappings.RIGHT };
        if (p.gestureMappings.LEFT) gestureMappings.LEFT = { ...gestureMappings.LEFT, ...p.gestureMappings.LEFT };
        writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
      }
      if (Array.isArray(p.customGestures)) {
        state.custom_gestures = p.customGestures;
        writeJsonSafe(CUSTOM_GESTURES_PATH, state.custom_gestures);
      }
      if (Array.isArray(p.actionsRingSlices) && p.actionsRingSlices.length === 8) {
        state.actions_ring_slices = p.actionsRingSlices;
      }
      if (p.oneEuroFilter) {
        const nextCal = normalizeCalibrationConfig({
          sensitivity: p.oneEuroFilter.sensitivity ?? state.sensitivity,
          minCutoff: p.oneEuroFilter.minCutoff ?? state.one_euro_filter.minCutoff,
          beta: p.oneEuroFilter.beta ?? state.one_euro_filter.beta,
          dCutoff: p.oneEuroFilter.dCutoff ?? state.one_euro_filter.dCutoff,
          deadzone: p.oneEuroFilter.deadzone ?? state.one_euro_filter.deadzone,
        });
        state.sensitivity = nextCal.sensitivity;
        state.one_euro_filter = {
          minCutoff: nextCal.minCutoff,
          beta: nextCal.beta,
          dCutoff: nextCal.dCutoff,
          deadzone: nextCal.deadzone,
        };
      }
      if (p.wellnessIntervalMin) {
        state.power_features_config.wellnessIntervalMin = p.wellnessIntervalMin;
      }
      return sendJson(res, {
        success: true,
        profileName: p.profileName,
        ergonomics_config: state.ergonomics_config,
        custom_gestures: state.custom_gestures,
        actions_ring_slices: state.actions_ring_slices,
        power_features_config: state.power_features_config,
      });
    }
    const bundle = exportStudioProfileBundle({
      profileName: q.get('name') || 'SSJ HoloMotion Profile',
      ergonomicsConfig: state.ergonomics_config,
      gestureMappings,
      customGestures: state.custom_gestures,
      actionsRingSlices: state.actions_ring_slices,
      oneEuroFilter: { sensitivity: state.sensitivity, ...state.one_euro_filter },
      wellnessIntervalMin: state.power_features_config.wellnessIntervalMin,
    });
    return sendJson(res, { success: true, bundle });
  }

  if (pathname === '/api/get_camera_config') {
    return sendJson(res, cameraConfig);
  }

  if (pathname === '/api/cameras') {
    return sendJson(res, {
      cameras: [{ idx: 0, name: '📷 Camera 0 (Host Webcam via Windows Python Backend)', raw_name: 'Default Webcam' }],
      active: state.camera_idx,
      config: cameraConfig,
    });
  }

  if (pathname === '/api/set_camera') {
    const target = q.get('url') || q.get('target') || q.get('idx') || '0';
    if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('rtsp://')) {
      cameraConfig.camera_url = target;
      cameraConfig.source_type = 'mobile';
      cameraConfig.camera_idx = target;
      state.camera_idx = target;
    } else {
      const idx = Number.parseInt(target, 10);
      cameraConfig.camera_idx = Number.isFinite(idx) ? idx : 0;
      cameraConfig.source_type = 'webcam';
      state.camera_idx = cameraConfig.camera_idx;
    }
    writeJsonSafe(CAMERA_CONFIG_PATH, cameraConfig);
    return sendJson(res, { success: true, camera_source: String(state.camera_idx) });
  }

  if (pathname === '/api/get_gesture_mappings') {
    return sendJson(res, {
      current: gestureMappings,
      available_gestures: AVAILABLE_GESTURES,
      available_actions: AVAILABLE_ACTIONS,
    });
  }

  if (pathname === '/api/set_gesture_mapping') {
    const hand = (q.get('hand') || 'RIGHT').toUpperCase() === 'LEFT' ? 'LEFT' : 'RIGHT';
    const gesture = q.get('gesture') || '';
    const action = q.get('action') || 'NONE';
    const both = ['1', 'true', 'yes'].includes((q.get('both') || '1').toLowerCase());
    if (!gesture) {
      return sendJson(res, { success: false, error: 'Missing gesture parameter' }, 400);
    }
    if (both) {
      gestureMappings.RIGHT[gesture] = action;
      gestureMappings.LEFT[gesture] = action;
    } else {
      gestureMappings[hand][gesture] = action;
    }
    writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
    broadcastTelemetryNow();
    return sendJson(res, { success: true, hand, gesture, action, both, mappings: gestureMappings });
  }

  if (pathname === '/api/sync_gesture_mappings') {
    const source = (q.get('source') || 'RIGHT').toUpperCase() === 'LEFT' ? 'LEFT' : 'RIGHT';
    const target = source === 'RIGHT' ? 'LEFT' : 'RIGHT';
    gestureMappings[target] = { ...gestureMappings[source] };
    writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
    broadcastTelemetryNow();
    return sendJson(res, { success: true, mappings: gestureMappings });
  }

  if (pathname === '/api/reset_gesture_mappings') {
    gestureMappings = structuredClone(DEFAULT_GESTURE_CONFIG);
    writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
    broadcastTelemetryNow();
    return sendJson(res, { success: true, mappings: gestureMappings });
  }

  if (pathname === '/api/hotkey') {
    const action = q.get('action') || '';
    return sendJson(res, { success: true, action });
  }

  if (pathname === '/api/help/health') {
    const configured = Boolean((process.env.GEMINI_API_KEY || '').trim());
    return sendJson(res, {
      ok: true,
      model: LIVE_HELP_MODEL,
      voice: LIVE_HELP_VOICE,
      configured,
    });
  }

  if (pathname === '/api/active_app') {
    return sendJson(res, {
      success: true,
      process: '',
      title: 'SSJ HoloMotion Studio (Preview)',
      pid: 0,
      category: 'browser',
    });
  }

  if (pathname === '/api/devices') {
    const mobileActive = Date.now() - lastMobilePushMs < 5000;
    const rawDevices = [
      {
        id: 'cam_0',
        idx: 0,
        name: 'Camera 0 (Browser / Host Webcam)',
        type: 'webcam',
        active: !mobileActive,
        status: !mobileActive ? 'LIVE' : 'READY',
        fps: state.fps,
        image_url: '/video_feed',
        snapshot_url: '/api/device_snapshot?idx=0',
      },
    ];
    if (mobileActive) {
      rawDevices.push({
        id: 'mobile_stream',
        idx: 'mobile_stream',
        name: 'Mobile / IP Camera Stream',
        type: 'mobile',
        active: true,
        status: 'LIVE',
        fps: state.fps,
        image_url: '/video_feed',
        snapshot_url: '/api/device_snapshot?idx=mobile_stream',
      });
    }
    const devices = rawDevices.map((d) => {
      const prod = resolveDeviceProduct(d);
      return {
        ...d,
        brand: prod.brand,
        category: prod.category,
        spec_hint: prod.specHint,
        product_image: prod.productImage,
      };
    });
    const enrichedPaired = (pairState.devices || []).map((p) => {
      const prod = resolveDeviceProduct({ ...p, type: 'mobile' });
      return {
        ...p,
        brand: prod.brand,
        category: prod.category,
        product_image: prod.productImage,
      };
    });
    return sendJson(res, {
      success: true,
      active: state.camera_idx,
      devices,
      usb_phones: [],
      adb_available: false,
      mobile_camera_active: mobileActive,
      paired_devices: enrichedPaired,
      config: cameraConfig,
    });
  }

  if (pathname === '/api/device_product_photo') {
    const rawModel = String(q.get('model') || '').slice(0, 140);
    const devType = String(q.get('type') || '').slice(0, 32);
    const metaOnly = q.get('meta') === '1';
    const fallbackProd = resolveDeviceProduct({ name: rawModel, type: devType });
    const result = await lookupExactModelPhoto(rawModel);

    if (metaOnly) {
      return sendJson(res, {
        success: true,
        found: Boolean(result.found),
        query: result.query || normalizeProductQuery(rawModel),
        brand: fallbackProd.brand,
        category: fallbackProd.category,
        spec_hint: fallbackProd.specHint,
        source: result.source || 'studio-fallback',
        title: result.title || fallbackProd.displayName,
        photo_url: result.found
          ? `/api/device_product_photo?model=${encodeURIComponent(rawModel)}&type=${encodeURIComponent(devType)}`
          : fallbackProd.productImage,
        fallback_url: fallbackProd.productImage,
      });
    }

    if (result.found && result.bytes) {
      res.writeHead(200, {
        'Content-Type': result.contentType || 'image/jpeg',
        'Content-Length': result.bytes.length,
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
        'X-Product-Photo-Source': result.source,
      });
      res.end(req.method === 'HEAD' ? undefined : result.bytes);
      return;
    }

    const fallbackAssetPath = resolveAssetPath(fallbackProd.productImage);
    if (fallbackAssetPath) {
      const buf = fs.readFileSync(fallbackAssetPath);
      res.writeHead(200, {
        'Content-Type': 'image/jpeg',
        'Content-Length': buf.length,
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
        'X-Product-Photo-Source': 'studio-fallback',
      });
      res.end(req.method === 'HEAD' ? undefined : buf);
      return;
    }
    return sendJson(res, { success: false, error: 'Product image unavailable' }, 404);
  }

  if (pathname === '/api/toggle_ten_finger') {
    state.ten_finger_mode = !state.ten_finger_mode;
    return sendJson(res, { success: true, ten_finger_mode: state.ten_finger_mode });
  }

  if (pathname === '/api/toggle_holo_draw') {
    state.holo_draw_enabled = !state.holo_draw_enabled;
    return sendJson(res, { success: true, holo_draw_enabled: state.holo_draw_enabled });
  }

  if (pathname === '/api/clear_holo_draw') {
    return sendJson(res, { success: true });
  }

  if (pathname === '/api/toggle_air_pad') {
    if (q.has('synth')) {
      state.air_pad_synth = ['1', 'true', 'yes'].includes((q.get('synth') || '').toLowerCase());
    } else {
      state.air_pad_enabled = !state.air_pad_enabled;
    }
    return sendJson(res, {
      success: true,
      air_pad_enabled: state.air_pad_enabled,
      air_pad_synth: state.air_pad_synth,
    });
  }

  if (pathname === '/api/set_air_pad_binding') {
    const finger = String(q.get('finger') || '1').trim();
    const combo = String(q.get('combo') || '').trim().toUpperCase().slice(0, 40);
    if (Object.prototype.hasOwnProperty.call(airPadBindings, finger) && combo) {
      airPadBindings[finger] = combo;
      writeJsonSafe(AIR_PAD_CONFIG_PATH, airPadBindings);
      return sendJson(res, { success: true, finger, combo });
    }
    return sendJson(res, { success: false }, 400);
  }

  if (pathname === '/api/save_macro') {
    const hand = (q.get('hand') || 'RIGHT').toUpperCase() === 'LEFT' ? 'LEFT' : 'RIGHT';
    const gesture = (q.get('gesture') || 'THUMBS_UP').toUpperCase().trim();
    const combo = (q.get('combo') || '').toUpperCase().trim();
    if (gesture && combo) {
      gestureMappings[hand][gesture] = `MACRO:${combo}`;
      writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
      return sendJson(res, { success: true, hand, gesture, action: `MACRO:${combo}` });
    }
    return sendJson(res, { success: false }, 400);
  }

  if (pathname === '/api/test_macro') {
    const combo = (q.get('combo') || '').toUpperCase().trim();
    return sendJson(res, { success: Boolean(combo), combo });
  }

  if (pathname === '/api/apply_calibration') {
    if (q.has('sensitivity')) {
      const v = Number.parseFloat(q.get('sensitivity'));
      if (Number.isFinite(v)) state.sensitivity = Math.max(0.4, Math.min(3.0, v));
    }
    if (q.has('margin_x')) {
      const v = Number.parseFloat(q.get('margin_x'));
      if (Number.isFinite(v)) state.margin_x = Math.max(0.05, Math.min(0.32, v));
    }
    if (q.has('margin_y')) {
      const v = Number.parseFloat(q.get('margin_y'));
      if (Number.isFinite(v)) state.margin_y = Math.max(0.05, Math.min(0.32, v));
    }
    if (q.has('min_cutoff')) {
      const v = Number.parseFloat(q.get('min_cutoff'));
      if (Number.isFinite(v)) state.one_euro_filter.minCutoff = Math.max(0.2, Math.min(4.0, v));
    }
    if (q.has('beta')) {
      const v = Number.parseFloat(q.get('beta'));
      if (Number.isFinite(v)) state.one_euro_filter.beta = Math.max(0.0, Math.min(15.0, v));
    }
    if (q.has('deadzone')) {
      const v = Number.parseFloat(q.get('deadzone'));
      if (Number.isFinite(v)) state.one_euro_filter.deadzone = Math.max(0.0, Math.min(0.02, v));
    }
    return sendJson(res, {
      success: true,
      sensitivity: Number(state.sensitivity.toFixed(2)),
      margin_x: Number(state.margin_x.toFixed(3)),
      margin_y: Number(state.margin_y.toFixed(3)),
      min_cutoff: state.one_euro_filter.minCutoff,
      beta: state.one_euro_filter.beta,
      deadzone: state.one_euro_filter.deadzone,
    });
  }

  if (pathname === '/api/mobile_camera_frame' && req.method === 'POST') {
    await readBodyBuffer(req);
    lastMobilePushMs = Date.now();
    return sendJson(res, { success: true });
  }

  if (pathname === '/api/remote_input' && req.method === 'POST') {
    const buf = await readBodyBuffer(req);
    try {
      const data = JSON.parse(buf.toString('utf8') || '{}');
      if (data.type === 'move_rel') {
        state.cursor_pos = [
          Math.max(0, Math.min(1919, Math.round(state.cursor_pos[0] + Number(data.dx || 0)))),
          Math.max(0, Math.min(1079, Math.round(state.cursor_pos[1] + Number(data.dy || 0)))),
        ];
      } else if (data.type === 'move_abs') {
        state.cursor_pos = [
          Math.max(0, Math.min(1919, Math.round(Number(data.nx ?? 0.5) * 1919))),
          Math.max(0, Math.min(1079, Math.round(Number(data.ny ?? 0.5) * 1079))),
        ];
      }
      return sendJson(res, { success: true, cursor_pos: state.cursor_pos });
    } catch {
      return sendJson(res, { success: false, error: 'Invalid JSON' }, 400);
    }
  }

  if (pathname === '/api/usb_phones') {
    return sendJson(res, {
      success: true,
      adb_available: false,
      devices: [],
      ready_count: 0,
      reversed: false,
      error: 'Preview server (run AirCommander/server_app.py for live USB/ADB detection)',
    });
  }

  if (pathname === '/manifest.json') {
    try {
      const content = fs.readFileSync(PWA_MANIFEST_PATH);
      res.writeHead(200, {
        'Content-Type': 'application/manifest+json; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Content-Length': content.length,
      });
      return res.end(req.method === 'HEAD' ? undefined : content);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Manifest Not Found');
    }
  }

  if (pathname === '/sw.js') {
    try {
      const content = fs.readFileSync(PWA_SW_PATH);
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Service-Worker-Allowed': '/',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Content-Length': content.length,
      });
      return res.end(req.method === 'HEAD' ? undefined : content);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Service Worker Not Found');
    }
  }

  if (pathname.startsWith('/assets/') || pathname.startsWith('/lib/') || pathname.startsWith('/models/')) {
    const assetPath = resolveAssetPath(pathname);
    if (assetPath) return sendFile(res, assetPath, req.method === 'HEAD');
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

// ---------------------------------------------------------------------------
// Authoritative Status Payload & Real-time Telemetry WebSocket (/ws/telemetry)
// ---------------------------------------------------------------------------
function buildStatusPayload() {
  const nowMs = Date.now();
  const frameMetadata = buildFrameMetadata(nowMs, {
    trackingActive: state.tracking_active,
    fps: state.fps,
    cameraFormat: state.camera_format,
    pipelineDelayMs: Math.round(state.inference_ms),
  });
  return {
    ...state,
    air_pad_bindings: airPadBindings,
    server_time_ms: nowMs,
    frame_timestamp_ms: frameMetadata.timestamp_ms,
    frame_metadata: frameMetadata,
    gesture_mappings: gestureMappings,
  };
}

const telemetryWss = new WebSocketServer({ noServer: true });
let telemetryBroadcastTimer = null;

function ensureTelemetryBroadcastLoop() {
  if (telemetryWss.clients.size > 0 && telemetryBroadcastTimer === null) {
    telemetryBroadcastTimer = setInterval(() => {
      if (telemetryWss.clients.size === 0) {
        clearInterval(telemetryBroadcastTimer);
        telemetryBroadcastTimer = null;
        return;
      }
      broadcastTelemetryNow();
    }, 120);
  } else if (telemetryWss.clients.size === 0 && telemetryBroadcastTimer !== null) {
    clearInterval(telemetryBroadcastTimer);
    telemetryBroadcastTimer = null;
  }
}

function broadcastTelemetryNow() {
  if (telemetryWss.clients.size === 0) return;
  const serialized = JSON.stringify({ type: 'telemetry', data: buildStatusPayload() });
  for (const client of telemetryWss.clients) {
    if (client.readyState === client.OPEN) {
      try {
        client.send(serialized);
      } catch {
        // client closed mid-send
      }
    }
  }
}

telemetryWss.on('connection', (ws) => {
  sendWsJson(ws, { type: 'telemetry', data: buildStatusPayload() });
  ensureTelemetryBroadcastLoop();

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(String(raw || '{}'));
      if (msg.type === 'ping') {
        sendWsJson(ws, { type: 'telemetry', data: buildStatusPayload() });
      }
    } catch {
      // ignore malformed client frame
    }
  });

  ws.on('close', () => {
    ensureTelemetryBroadcastLoop();
  });
  ws.on('error', () => {
    ensureTelemetryBroadcastLoop();
  });
});

// ---------------------------------------------------------------------------
// Real-time AI Voice Help Guide WebSocket Bridge (Gemini Live API: gemini-3.8-live)
// ---------------------------------------------------------------------------
const liveHelpWss = new WebSocketServer({ noServer: true });

function sendWsJson(ws, payload) {
  if (ws && ws.readyState === ws.OPEN) {
    try {
      ws.send(JSON.stringify(payload));
    } catch {
      // socket closed mid-write
    }
  }
}

liveHelpWss.on('connection', (ws) => {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    sendWsJson(ws, {
      type: 'error',
      message: formatLiveErrorMessage('Missing GEMINI_API_KEY'),
    });
    ws.close(1008, 'Missing GEMINI_API_KEY');
    return;
  }

  let closed = false;
  let liveSession = null;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const sessionPromise = ai.live
    .connect({
      model: LIVE_HELP_MODEL,
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: LIVE_HELP_VOICE },
          },
        },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: SSJ_HELP_SYSTEM_INSTRUCTION,
      },
      callbacks: {
        onopen: () => {
          if (closed) return;
          sendWsJson(ws, {
            type: 'ready',
            model: LIVE_HELP_MODEL,
            voice: LIVE_HELP_VOICE,
          });
        },
        onmessage: (message) => {
          if (closed) return;
          const serverContent = message?.serverContent;
          if (!serverContent) return;

          const parts = serverContent.modelTurn?.parts || [];
          for (const part of parts) {
            if (part?.inlineData?.data && typeof part.inlineData.mimeType === 'string' && part.inlineData.mimeType.startsWith('audio/')) {
              sendWsJson(ws, {
                type: 'audio',
                data: part.inlineData.data,
                mimeType: part.inlineData.mimeType,
              });
            }
          }

          if (serverContent.inputTranscription?.text) {
            sendWsJson(ws, {
              type: 'input_transcript',
              text: serverContent.inputTranscription.text,
            });
          }

          if (serverContent.outputTranscription?.text) {
            sendWsJson(ws, {
              type: 'output_transcript',
              text: serverContent.outputTranscription.text,
            });
          }

          if (serverContent.interrupted) {
            sendWsJson(ws, { type: 'interrupted' });
          }

          if (serverContent.turnComplete) {
            sendWsJson(ws, { type: 'turn_complete' });
          }
        },
        onerror: (err) => {
          if (closed) return;
          sendWsJson(ws, {
            type: 'error',
            message: formatLiveErrorMessage(err),
          });
        },
        onclose: (ev) => {
          if (closed) return;
          const reason = ev?.reason || 'Live session closed';
          const code = ev?.code || 1000;
          if (code !== 1000 && code !== 1001) {
            sendWsJson(ws, {
              type: 'error',
              message: formatLiveErrorMessage(`${code}: ${reason}`),
            });
          } else {
            sendWsJson(ws, { type: 'session_closed', code, reason });
          }
        },
      },
    })
    .then((session) => {
      if (closed) {
        try {
          session.close();
        } catch {}
        return null;
      }
      liveSession = session;
      return session;
    })
    .catch((err) => {
      if (!closed) {
        sendWsJson(ws, {
          type: 'error',
          message: formatLiveErrorMessage(err),
        });
        try {
          ws.close(1011, 'Gemini Live connection failed');
        } catch {}
      }
      return null;
    });

  ws.on('message', (rawData) => {
    if (closed) return;
    let msg;
    try {
      msg = JSON.parse(typeof rawData === 'string' ? rawData : rawData.toString('utf8'));
    } catch {
      return;
    }

    if (msg.type === 'audio' && typeof msg.data === 'string' && msg.data.length > 0) {
      sessionPromise
        .then((session) => {
          if (!session || closed) return;
          session.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        })
        .catch((err) => {
          sendWsJson(ws, { type: 'error', message: formatLiveErrorMessage(err) });
        });
      return;
    }

    if (msg.type === 'text' && typeof msg.text === 'string' && msg.text.trim()) {
      const text = msg.text.trim().slice(0, 1200);
      sessionPromise
        .then((session) => {
          if (!session || closed) return;
          session.sendClientContent({
            turns: [{ role: 'user', parts: [{ text }] }],
            turnComplete: true,
          });
        })
        .catch((err) => {
          sendWsJson(ws, { type: 'error', message: formatLiveErrorMessage(err) });
        });
    }
  });

  ws.on('close', () => {
    closed = true;
    if (liveSession) {
      try {
        liveSession.close();
      } catch {}
      liveSession = null;
    }
  });

  ws.on('error', () => {
    closed = true;
    if (liveSession) {
      try {
        liveSession.close();
      } catch {}
      liveSession = null;
    }
  });
});

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/ws/telemetry') {
    telemetryWss.handleUpgrade(req, socket, head, (ws) => {
      telemetryWss.emit('connection', ws, req);
    });
    return;
  }
  if (url.pathname === '/api/help/live') {
    liveHelpWss.handleUpgrade(req, socket, head, (ws) => {
      liveHelpWss.emit('connection', ws, req);
    });
    return;
  }
  socket.destroy();
});

server.listen(PORT, HOST, () => {
  console.log(`[SSJ HoloMotion Studio] Web preview server listening at http://${HOST}:${PORT}`);
});
