/**
 * SSJ HoloMotion Studio - Web Preview & Configuration Server (Port 3000).
 * Serves SSJ_HoloMotion_Studio.html, static assets, and real persistent
 * gesture/camera configuration endpoints backed by AirCommander/*.json.
 */

import http from 'node:http';
import fs from 'node:fs';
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';

const STUDIO_HTML_PATH = path.join(__dirname, 'SSJ_HoloMotion_Studio.html');
const FINGER_MESH_HTML_PATH = path.join(__dirname, 'finger_mesh_scene.html');
const MOBILE_HTML_PATH = path.join(__dirname, 'SSJ_HoloMotion_Mobile.html');
const GESTURE_CONFIG_PATH = path.join(__dirname, 'AirCommander', 'gesture_config.json');
const CAMERA_CONFIG_PATH = path.join(__dirname, 'AirCommander', 'camera_config.json');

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

let gestureMappings = readJsonSafe(GESTURE_CONFIG_PATH, DEFAULT_GESTURE_CONFIG);
let cameraConfig = readJsonSafe(CAMERA_CONFIG_PATH, {
  camera_idx: 0,
  camera_url: '',
  source_type: 'webcam',
  auto_detect: true,
});

const state = {
  active_gesture: 'IDLE',
  action_desc: 'READY — RUN AirCommander/server_app.py ON WINDOWS FOR LIVE WEBCAM',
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
  primary_hand: { gesture: 'IDLE', action: '' },
  secondary_hand: { gesture: 'IDLE', action: '' },
  visual_theme: 'DOCTOR_STRANGE',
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

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const q = url.searchParams;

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
    const mobileHtmlPath = path.join(__dirname, 'mobile_build', 'assets', 'index.html');
    if (fs.existsSync(mobileHtmlPath)) {
      return sendFile(res, mobileHtmlPath);
    }
    res.writeHead(404);
    return res.end('mobile_build/assets/index.html not found');
  }

  if (pathname === '/SSJ_HoloMotion_Mobile.html') {
    if (fs.existsSync(MOBILE_HTML_PATH)) {
      return sendFile(res, MOBILE_HTML_PATH);
    }
    res.writeHead(404);
    return res.end('SSJ_HoloMotion_Mobile.html not found');
  }

  if (pathname === '/video_feed') {
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Access-Control-Allow-Origin': '*',
      'Content-Length': PREVIEW_SVG.length,
    });
    return res.end(PREVIEW_SVG);
  }

  if (pathname === '/api/status') {
    const nowMs = Date.now();
    const frameMetadata = buildFrameMetadata(nowMs, {
      trackingActive: state.tracking_active,
      fps: state.fps,
      cameraFormat: state.camera_format,
      pipelineDelayMs: Math.round(state.inference_ms),
    });
    return sendJson(res, {
      ...state,
      server_time_ms: nowMs,
      frame_timestamp_ms: frameMetadata.timestamp_ms,
      frame_metadata: frameMetadata,
      gesture_mappings: gestureMappings,
    });
  }

  if (pathname === '/api/toggle_tracking') {
    state.tracking_active = !state.tracking_active;
    state.active_gesture = state.tracking_active ? 'IDLE' : 'STOPPED';
    return sendJson(res, { success: true, tracking_active: state.tracking_active });
  }

  if (pathname === '/api/toggle_pause') {
    state.is_paused = !state.is_paused;
    return sendJson(res, { success: true, is_paused: state.is_paused });
  }

  if (pathname === '/api/toggle_mouse') {
    state.mouse_control_enabled = !state.mouse_control_enabled;
    return sendJson(res, { success: true, mouse_control_enabled: state.mouse_control_enabled });
  }

  if (pathname === '/api/toggle_sound') {
    state.sound_enabled = !state.sound_enabled;
    return sendJson(res, { success: true, sound_enabled: state.sound_enabled });
  }

  if (pathname === '/api/toggle_mirror') {
    state.mirror_feed = !state.mirror_feed;
    return sendJson(res, { success: true, mirror_feed: state.mirror_feed });
  }

  if (pathname === '/api/toggle_visual_theme') {
    state.visual_theme = getNextVisualTheme(state.visual_theme);
    return sendJson(res, { success: true, visual_theme: state.visual_theme });
  }

  if (pathname === '/api/set_visual_theme') {
    const requested = q.get('theme') || 'DOCTOR_STRANGE';
    state.visual_theme = normalizeVisualTheme(requested);
    return sendJson(res, { success: true, visual_theme: state.visual_theme });
  }

  if (pathname === '/api/set_sensitivity') {
    const raw = q.get('val');
    if (raw !== null) {
      state.sensitivity = clampCalibrationParam('sensitivity', raw);
    }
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
    return sendJson(res, { success: true, brightness_boost: state.brightness_boost });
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
    return sendJson(res, { success: true, hand, gesture, action, both, mappings: gestureMappings });
  }

  if (pathname === '/api/sync_gesture_mappings') {
    const source = (q.get('source') || 'RIGHT').toUpperCase() === 'LEFT' ? 'LEFT' : 'RIGHT';
    const target = source === 'RIGHT' ? 'LEFT' : 'RIGHT';
    gestureMappings[target] = { ...gestureMappings[source] };
    writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
    return sendJson(res, { success: true, mappings: gestureMappings });
  }

  if (pathname === '/api/reset_gesture_mappings') {
    gestureMappings = structuredClone(DEFAULT_GESTURE_CONFIG);
    writeJsonSafe(GESTURE_CONFIG_PATH, gestureMappings);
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

  if (pathname.startsWith('/assets/') || pathname.startsWith('/lib/') || pathname.startsWith('/models/')) {
    const assetPath = resolveAssetPath(pathname);
    if (assetPath) return sendFile(res, assetPath, req.method === 'HEAD');
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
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
