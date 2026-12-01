/**
 * SSJ HoloMotion — Live Browser Webcam Engine
 *
 * Implements the proven low-latency browser tracking stack:
 *  - @mediapipe/tasks-vision HandLandmarker (RunningMode.VIDEO)
 *  - WebGL GPU delegate with automatic WASM/CPU fallback
 *  - HTMLVideoElement.requestVideoFrameCallback() for 1:1 frame-exact sync
 *  - Normalized 2D One Euro Filter + 4-state Kalman Predictor at 60-144 Hz RAF
 *  - Real capture-to-render end-to-end latency telemetry & interactive virtual cursor
 */

import {
  BrowserCursorPipeline,
  classifyHandGesture,
  computeZoneBox,
  createHandGestureState,
} from './browser_tracker_core.mjs';
import {
  VfxParticleSystem,
  getThemeConfig,
  renderStageBackdrop,
  renderThemeFocalVfx,
} from './vfx_themes.mjs';

const MEDIAPIPE_ESM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm';
const MEDIAPIPE_WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
const LOCAL_MODEL_URL = '/models/hand_landmarker.task';
const CDN_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

export class BrowserWebcamTracker {
  constructor({
    videoEl,
    canvasEl,
    cursorEl,
    onTelemetry,
    onCursorFrame,
    onStatusChange,
    getSettings,
  }) {
    this.videoEl = videoEl;
    this.canvasEl = canvasEl;
    this.ctx = canvasEl ? canvasEl.getContext('2d') : null;
    this.cursorEl = cursorEl;
    this.onTelemetry = onTelemetry || (() => {});
    this.onCursorFrame = onCursorFrame || null;
    this.onStatusChange = onStatusChange || (() => {});
    this.getSettings = getSettings || (() => ({
      sensitivity: 1.15,
      brightness: 1.0,
      mirror: true,
      paused: false,
      trackingActive: true,
      mouseEnabled: true,
      theme: 'DOCTOR_STRANGE',
      oneEuroFilter: { minCutoff: 1.4, beta: 18.0, dCutoff: 1.5, deadzone: 0.0009 },
    }));

    this.running = false;
    this.stream = null;
    this.landmarker = null;
    this.activeDelegate = 'GPU';
    this.modelSource = LOCAL_MODEL_URL;

    this.rafId = null;
    this.vfcId = null;
    this.lastVideoTime = -1;
    this.lastTimestampMs = 0;

    this.pipeline = new BrowserCursorPipeline({
      minCutoff: 1.4,
      beta: 18.0,
      dCutoff: 1.5,
      deadzone: 0.0009,
      maxLeadSec: 0.018,
      holdoverSec: 0.14,
      aspectRatio: window.innerWidth / Math.max(1, window.innerHeight),
    });

    this.handStates = {
      RIGHT: createHandGestureState(),
      LEFT: createHandGestureState(),
    };

    this.latestLandmarks = [];
    this.latestHandedness = [];
    this.latestRight = { gesture: 'IDLE', action: '' };
    this.latestLeft = { gesture: 'IDLE', action: '' };
    this.latestActionDesc = 'Browser Webcam Ready';
    this.latestActiveGesture = 'IDLE';

    this.visionFps = 30.0;
    this.prevVisionTimeMs = 0;
    this.frameSeq = 0;
    this.lastFrameCaptureEpochMs = null;
    this.lastInferenceMs = 0;
    this.clickRipples = [];
    this.isDragging = false;
    this.vfxParticles = new VfxParticleSystem(84, 10);
    this.lastRenderTimeSec = 0;
  }

  updateFilterConfig(params = {}) {
    this.pipeline.setFilterParams(params);
  }

  async _ensureLandmarker() {
    if (this.landmarker) return this.landmarker;

    this.onStatusChange({
      state: 'loading',
      title: 'Loading MediaPipe HandLandmarker…',
      detail: 'Initializing WebGL GPU delegate & bundled hand_landmarker.task model',
    });

    const mp = await import(MEDIAPIPE_ESM_URL);
    const vision = await mp.FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_URL);

    // Prefer bundled local model asset for instant startup; fallback to official CDN
    let modelUrl = LOCAL_MODEL_URL;
    try {
      const head = await fetch(LOCAL_MODEL_URL, { method: 'HEAD' });
      if (!head.ok) modelUrl = CDN_MODEL_URL;
    } catch {
      modelUrl = CDN_MODEL_URL;
    }
    this.modelSource = modelUrl;

    const createWithDelegate = async (delegate) =>
      mp.HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: modelUrl,
          delegate,
        },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.45,
        minHandPresenceConfidence: 0.45,
        minTrackingConfidence: 0.45,
      });

    try {
      this.landmarker = await createWithDelegate('GPU');
      this.activeDelegate = 'GPU';
    } catch {
      this.landmarker = await createWithDelegate('CPU');
      this.activeDelegate = 'CPU';
    }

    return this.landmarker;
  }

  async _resolvePreferredDeviceId(preferredLabel) {
    if (!preferredLabel || !navigator.mediaDevices || typeof navigator.mediaDevices.enumerateDevices !== 'function') {
      return null;
    }
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const target = String(preferredLabel).trim().toLowerCase();
      const videoInputs = devices.filter((d) => d.kind === 'videoinput' && d.label);
      const exact = videoInputs.find((d) => d.label.trim().toLowerCase() === target);
      if (exact) return exact.deviceId;
      const partial = videoInputs.find((d) => d.label.trim().toLowerCase().includes(target) || target.includes(d.label.trim().toLowerCase()));
      return partial ? partial.deviceId : null;
    } catch {
      return null;
    }
  }

  async start() {
    if (this.running) return { ok: true };

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      const msg = 'Browser camera API (getUserMedia) is unavailable in this environment.';
      this.onStatusChange({ state: 'error', title: 'Webcam Unavailable', detail: msg });
      return { ok: false, error: msg };
    }

    this.onStatusChange({
      state: 'loading',
      title: 'Requesting Webcam Permission…',
      detail: 'Targeting 640×480 @ 30–60 FPS low-latency capture',
    });

    const settings = this.getSettings();
    const preferredName = settings?.preferredCameraName || '';
    let preferredDeviceId = settings?.preferredDeviceId || null;
    if (!preferredDeviceId) {
      preferredDeviceId = await this._resolvePreferredDeviceId(preferredName);
    }

    const buildConstraints = (deviceId) => ({
      video: deviceId
        ? {
            deviceId: { exact: deviceId },
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30, max: 60 },
          }
        : {
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30, max: 60 },
            facingMode: 'user',
          },
      audio: false,
    });

    try {
      this.stream = await navigator.mediaDevices.getUserMedia(buildConstraints(preferredDeviceId));
      // Before permission is granted, enumerateDevices() hides device labels.
      // Now that permission is granted, re-check if the user asked for a specific camera (e.g. DroidCam Video).
      if (preferredName && !preferredDeviceId) {
        preferredDeviceId = await this._resolvePreferredDeviceId(preferredName);
        const currentDeviceId = this.stream.getVideoTracks()[0]?.getSettings?.().deviceId;
        if (preferredDeviceId && preferredDeviceId !== currentDeviceId) {
          this.stream.getTracks().forEach((t) => t.stop());
          this.stream = await navigator.mediaDevices.getUserMedia(buildConstraints(preferredDeviceId));
        }
      }
    } catch (err) {
      const reason =
        err && err.name === 'NotAllowedError'
          ? 'Camera permission was denied. Allow webcam access in your browser address bar to track hands live.'
          : err && err.name === 'NotFoundError'
            ? 'No physical webcam detected on this device. Connect a camera or switch back to Windows Backend mode.'
            : `Could not open webcam (${err?.message || 'unknown error'}).`;
      this.onStatusChange({ state: 'error', title: 'Webcam Access Required', detail: reason });
      return { ok: false, error: reason };
    }

    try {
      this.videoEl.srcObject = this.stream;
      await this.videoEl.play();
      await this._ensureLandmarker();
    } catch (err) {
      this.stop();
      const msg = `MediaPipe initialization failed: ${err?.message || err}`;
      this.onStatusChange({ state: 'error', title: 'Model Init Error', detail: msg });
      return { ok: false, error: msg };
    }

    this.running = true;
    this.lastVideoTime = -1;
    this.lastTimestampMs = 0;
    this.frameSeq = 0;
    this.pipeline.reset();
    this.handStates = {
      RIGHT: createHandGestureState(),
      LEFT: createHandGestureState(),
    };

    this.onStatusChange({
      state: 'active',
      title: `LIVE BROWSER (${this.activeDelegate})`,
      detail: 'Synchronous requestVideoFrameCallback + 1€ + Kalman pipeline active',
    });

    this._scheduleVideoFrame();
    this._renderLoop();
    return { ok: true, delegate: this.activeDelegate };
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.vfcId !== null && this.videoEl && typeof this.videoEl.cancelVideoFrameCallback === 'function') {
      try {
        this.videoEl.cancelVideoFrameCallback(this.vfcId);
      } catch {
        // ignore
      }
      this.vfcId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.videoEl) {
      this.videoEl.srcObject = null;
    }
    if (this.cursorEl) {
      this.cursorEl.classList.add('hidden');
    }
    this.latestLandmarks = [];
    this.latestHandedness = [];
    this.pipeline.reset();
  }

  _scheduleVideoFrame() {
    if (!this.running || !this.videoEl) return;
    if (typeof this.videoEl.requestVideoFrameCallback === 'function') {
      this.vfcId = this.videoEl.requestVideoFrameCallback((now, metadata) => {
        this._processVideoFrame(now, metadata);
        this._scheduleVideoFrame();
      });
    } else {
      // Fallback for browsers without rVFC: gate strictly on video.currentTime changes
      setTimeout(() => {
        if (!this.running) return;
        if (this.videoEl.readyState >= 2 && this.videoEl.currentTime !== this.lastVideoTime) {
          this._processVideoFrame(performance.now(), null);
        }
        this._scheduleVideoFrame();
      }, 8);
    }
  }

  _processVideoFrame(nowPerfMs, metadata) {
    if (!this.running || !this.landmarker || !this.videoEl || this.videoEl.readyState < 2) return;

    const settings = this.getSettings();
    if (settings.oneEuroFilter) {
      this.pipeline.setFilterParams(settings.oneEuroFilter);
    }
    if (!settings.trackingActive) {
      this.latestLandmarks = [];
      this.lastFrameCaptureEpochMs = null;
      this._emitTelemetry(null, settings);
      return;
    }

    const vidTime = this.videoEl.currentTime;
    if (vidTime === this.lastVideoTime) return;
    this.lastVideoTime = vidTime;

    // Derive frame capture epoch timestamp for real end-to-end latency badge
    const capturePerfMs =
      metadata && Number.isFinite(metadata.captureTime) && metadata.captureTime > 0
        ? metadata.captureTime
        : nowPerfMs;
    const frameCaptureEpochMs = performance.timeOrigin + capturePerfMs;
    this.lastFrameCaptureEpochMs = frameCaptureEpochMs;
    this.frameSeq += 1;

    // Strictly monotonic timestamp required by MediaPipe VIDEO mode
    let tsMs = Math.floor(nowPerfMs);
    if (tsMs <= this.lastTimestampMs) {
      tsMs = this.lastTimestampMs + 1;
    }
    this.lastTimestampMs = tsMs;

    const tInferStart = performance.now();
    let result = null;
    try {
      result = this.landmarker.detectForVideo(this.videoEl, tsMs);
    } catch {
      return;
    }
    const tInferEnd = performance.now();
    this.lastInferenceMs = this.lastInferenceMs * 0.8 + (tInferEnd - tInferStart) * 0.2;

    if (this.prevVisionTimeMs > 0) {
      const dtMs = tInferEnd - this.prevVisionTimeMs;
      if (dtMs > 1) {
        this.visionFps = this.visionFps * 0.85 + (1000 / dtMs) * 0.15;
      }
    }
    this.prevVisionTimeMs = tInferEnd;

    const rawHands = result?.landmarks || [];
    const rawHandedness = result?.handednesses || [];
    const mirror = settings.mirror !== false;

    // Mirror normalized x if mirrored so landmarks match visual camera & cursor direction
    const normalizedHands = rawHands.map((lm) =>
      mirror ? lm.map((p) => ({ x: 1 - p.x, y: p.y, z: p.z })) : lm
    );

    this.latestLandmarks = normalizedHands;
    this.latestHandedness = rawHandedness;

    const nowSec = tInferEnd / 1000;
    const w = this.videoEl.videoWidth || 640;
    const h = this.videoEl.videoHeight || 480;
    const zoneBox = computeZoneBox(w, h, 0.14, 0.16, settings.sensitivity);

    let rightInfo = { gesture: 'IDLE', action: '' };
    let leftInfo = { gesture: 'IDLE', action: '' };
    let primarySteering = null;
    let actionDesc = '';
    let activeGesture = 'IDLE';

    normalizedHands.forEach((lm, idx) => {
      const cat = rawHandedness[idx]?.[0]?.categoryName || (idx === 0 ? 'Right' : 'Left');
      // On mirrored selfie webcams, MediaPipe's reported Left/Right corresponds to visual hand
      const role = mirror
        ? (cat.toLowerCase() === 'left' ? 'RIGHT' : 'LEFT')
        : (cat.toLowerCase() === 'right' ? 'RIGHT' : 'LEFT');

      const cls = classifyHandGesture(lm, this.handStates[role], nowSec);
      const handSummary = { gesture: cls.gesture, action: cls.action || '' };
      if (role === 'RIGHT') {
        rightInfo = handSummary;
      } else {
        leftInfo = handSummary;
      }

      if (cls.action) {
        actionDesc = `${role}: ${cls.action.replace('_', ' ')}`;
      }
      if (role === 'RIGHT' || !primarySteering) {
        activeGesture = cls.gesture;
      }

      if (!settings.paused && cls.isSteering && cls.trackerPoint) {
        if (role === 'RIGHT' || !primarySteering) {
          primarySteering = { point: cls.trackerPoint, stabilizeFactor: cls.stabilizeFactor, action: cls.action };
        }
      }
    });

    if (primarySteering) {
      if (primarySteering.action === 'ANCHOR_LOCK') {
        this.pipeline.lockAnchor(0.08, nowSec);
      }
      this.pipeline.ingestNormPoint(
        primarySteering.point.x,
        primarySteering.point.y,
        zoneBox,
        nowSec,
        { stabilizeFactor: primarySteering.stabilizeFactor }
      );

      if (primarySteering.action === 'LEFT_CLICK' && settings.mouseEnabled && !settings.paused) {
        this._triggerVirtualClick(nowSec);
      } else if (primarySteering.action === 'START_DRAG') {
        this.isDragging = true;
      } else if (primarySteering.action === 'END_DRAG') {
        this.isDragging = false;
      }
    }

    this.latestRight = rightInfo;
    this.latestLeft = leftInfo;
    this.latestActiveGesture = activeGesture;
    this.latestActionDesc =
      actionDesc ||
      (normalizedHands.length > 0
        ? `Browser Live (${this.activeDelegate}) · ${this.lastInferenceMs.toFixed(1)} ms infer`
        : `Browser Live (${this.activeDelegate}) · Show hand to steer`);

    this._emitTelemetry(frameCaptureEpochMs, settings);
  }

  _triggerVirtualClick(nowSec) {
    const sample = this.pipeline.sampleCursor(window.innerWidth, window.innerHeight, nowSec);
    if (!sample.valid) return;

    this.clickRipples.push({ normX: sample.normX, normY: sample.normY, bornMs: performance.now() });
    if (this.canvasEl) {
      const w = this.canvasEl.width || 640;
      const h = this.canvasEl.height || 480;
      const settings = this.getSettings();
      const zone = computeZoneBox(w, h, 0.14, 0.16, settings.sensitivity);
      const bx = zone.x1 + sample.normX * (zone.x2 - zone.x1);
      const by = zone.y1 + sample.normY * (zone.y2 - zone.y1);
      this.vfxParticles.triggerBurst(bx, by, settings.theme, performance.now() / 1000);
    }

    // Dispatch a real click to any interactive Studio button under the virtual cursor
    if (this.cursorEl) this.cursorEl.style.pointerEvents = 'none';
    const target = document.elementFromPoint(sample.x, sample.y);
    if (target) {
      const clickable = target.closest('button, a, input, select, label');
      if (clickable && clickable.id !== 'btn-browser-cam-mode') {
        clickable.click();
      }
    }
  }

  _emitTelemetry(frameCaptureEpochMs, settings) {
    const nowSec = performance.now() / 1000;
    const sample = this.pipeline.sampleCursor(window.innerWidth, window.innerHeight, nowSec);
    const cursorPos = sample.valid ? [sample.x, sample.y] : [Math.round(window.innerWidth / 2), Math.round(window.innerHeight / 2)];

    this.onTelemetry({
      source: 'browser',
      delegate: this.activeDelegate,
      fps: Number(this.visionFps.toFixed(1)),
      inference_ms: Number(this.lastInferenceMs.toFixed(1)),
      hand_count: this.latestLandmarks.length,
      cursor_pos: cursorPos,
      active_gesture: this.latestActiveGesture,
      action_desc: this.latestActionDesc,
      primary_hand: this.latestRight,
      secondary_hand: this.latestLeft,
      tracking_active: settings.trackingActive,
      is_paused: settings.paused,
      frame_timestamp_ms: frameCaptureEpochMs,
      frame_metadata: {
        timestamp_ms: frameCaptureEpochMs,
        seq: this.frameSeq,
        width: this.videoEl?.videoWidth || 640,
        height: this.videoEl?.videoHeight || 480,
        camera_format: `Browser WebRTC (${this.activeDelegate})`,
      },
    });
  }

  _renderLoop() {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(() => this._renderLoop());

    const ctx = this.ctx;
    const canvas = this.canvasEl;
    const video = this.videoEl;
    if (!ctx || !canvas || !video || video.readyState < 2) return;

    const settings = this.getSettings();
    const w = video.videoWidth || 640;
    const h = video.videoHeight || 480;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    // 1. Draw camera frame (mirrored + optional brightness boost)
    ctx.save();
    if (settings.brightness > 1.0) {
      ctx.filter = `brightness(${settings.brightness})`;
    }
    if (settings.mirror !== false) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, w, h);
    ctx.restore();

    // 2. Draw exact 1:1 Active Ergonomic Zone rectangle styled to active theme
    const nowSec = performance.now() / 1000;
    const dtSec = this.lastRenderTimeSec > 0 ? nowSec - this.lastRenderTimeSec : 0.016;
    this.lastRenderTimeSec = nowSec;
    const zone = computeZoneBox(w, h, 0.14, 0.16, settings.sensitivity);
    const themeCfg = getThemeConfig(settings.theme);
    const accent = themeCfg.accent;
    const accentGlow = themeCfg.glow;

    renderStageBackdrop(ctx, w, h, themeCfg.id, nowSec, { drawBackground: false, zone });

    // 3. Draw 21 hand landmarks & skeleton styled to active VFX theme
    for (const lm of this.latestLandmarks) {
      ctx.save();
      ctx.strokeStyle = themeCfg.id === 'SPIDER_MAN' ? '#F8FAFC' : accent;
      ctx.shadowColor = accentGlow;
      ctx.shadowBlur = 10;
      ctx.lineWidth = themeCfg.id === 'SPIDER_MAN' ? 2.0 : 2.6;
      for (const [a, b] of HAND_CONNECTIONS) {
        const pa = lm[a];
        const pb = lm[b];
        if (!pa || !pb) continue;
        ctx.beginPath();
        ctx.moveTo(pa.x * w, pa.y * h);
        ctx.lineTo(pb.x * w, pb.y * h);
        ctx.stroke();
      }
      for (let i = 0; i < lm.length; i++) {
        const p = lm[i];
        const isTip = i === 4 || i === 8 || i === 12 || i === 16 || i === 20;
        ctx.beginPath();
        ctx.fillStyle = i === 8 ? themeCfg.core : isTip ? themeCfg.secondary : accent;
        ctx.arc(p.x * w, p.y * h, isTip ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Anchor theme focal VFX directly on palm center
      const palmX = ((lm[0].x + lm[5].x + lm[9].x + lm[13].x + lm[17].x) / 5) * w;
      const palmY = ((lm[0].y + lm[5].y + lm[9].y + lm[13].y + lm[17].y) / 5) * h;
      const spanPx = Math.hypot((lm[0].x - lm[9].x) * w, (lm[0].y - lm[9].y) * h);
      if (Math.random() < 0.45) {
        this.vfxParticles.emit(palmX, palmY, themeCfg.id, { count: 1, speed: 60 });
      }
      renderThemeFocalVfx(ctx, {
        themeId: themeCfg.id,
        cx: palmX,
        cy: palmY,
        radius: Math.max(34, spanPx * 0.78),
        t: nowSec,
        width: w,
        height: h,
        gesture: this.latestActiveGesture,
        pressed: this.isDragging,
        handDetected: true,
        cursorCoords: [Math.round(palmX), Math.round(palmY)],
      });
    }

    this.vfxParticles.step(dtSec, nowSec);

    // 4. 60-144 Hz Kalman-interpolated cursor reticle on HUD + floating page cursor
    const sample = this.pipeline.sampleCursor(window.innerWidth, window.innerHeight, nowSec);
    if (sample.valid && settings.trackingActive && !settings.paused) {
      const hudX = zone.x1 + sample.normX * (zone.x2 - zone.x1);
      const hudY = zone.y1 + sample.normY * (zone.y2 - zone.y1);
      renderThemeFocalVfx(ctx, {
        themeId: themeCfg.id,
        cx: hudX,
        cy: hudY,
        radius: this.latestLandmarks.length > 0 ? 22 : 42,
        t: nowSec,
        width: w,
        height: h,
        gesture: this.latestActiveGesture,
        pressed: this.isDragging,
        handDetected: this.latestLandmarks.length > 0,
        cursorCoords: [sample.x, sample.y],
        particleSystem: this.vfxParticles,
      });

      if (this.cursorEl && settings.mouseEnabled) {
        this.cursorEl.classList.remove('hidden');
        this.cursorEl.style.transform = `translate3d(${sample.x - 14}px, ${sample.y - 14}px, 0)`;
        this.cursorEl.dataset.state = this.isDragging ? 'drag' : sample.anchored ? 'anchor' : 'steer';
        this.cursorEl.style.pointerEvents = 'none';
        const hovered = document.elementFromPoint(sample.x, sample.y);
        if (hovered) {
          hovered.dispatchEvent(new PointerEvent('pointermove', {
            clientX: sample.x,
            clientY: sample.y,
            pointerType: 'mouse',
            bubbles: true,
          }));
        }
      }
      if (typeof this.onCursorFrame === 'function') {
        this.onCursorFrame(sample);
      }
    } else if (this.cursorEl) {
      this.cursorEl.classList.add('hidden');
    }
  }
}
