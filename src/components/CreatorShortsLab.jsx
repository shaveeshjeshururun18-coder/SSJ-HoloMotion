import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AIR_CANVAS_PALETTES,
  HOLOGRAM_SHAPES,
  SYNTH_SCALES,
  appendAirStrokePoint,
  buildSignatureFromFingerStates,
  computeHoldCaptureProgress,
  computeShortsFrameLayout,
  formatClipDuration,
  mapHandToSynthParams,
  shouldWipeCanvasOnPalm,
  undoAirStroke,
} from '../../lib/shorts_lab_engine.mjs';
import {
  extractNormalizedHandSignature,
  matchCustomGesture,
  normalizeCustomGestureRecord,
} from '../../lib/power_features.mjs';
import { AirSynthAudioEngine } from '../../lib/air_synth_audio.mjs';
import { HologramParticleViewport } from './HologramParticleViewport.jsx';
import { AirCanvasStage } from './AirCanvasStage.jsx';
import { ShortsRadialWheel } from './ShortsRadialWheel.jsx';

const CUSTOM_GESTURES_STORAGE_KEY = 'ssj_shorts_custom_gestures_v1';

const TRAINER_ACTIONS = [
  { id: 'next_shape', label: 'Morph Next 3D Shape' },
  { id: 'explode', label: 'Trigger Particle Explosion' },
  { id: 'toggle_draw', label: 'Toggle Air Canvas Ink' },
  { id: 'toggle_synth', label: 'Toggle Air Synth Drone' },
  { id: 'record_short', label: 'Start / Stop 9:16 Recorder' },
  { id: 'screenshot', label: 'Save Snapshot PNG' },
];

const POSE_PRESETS = [
  { id: 'victory', label: 'Peace Boost', fingers: { thumb: 0, index: 1, middle: 1, ring: 0, pinky: 0 } },
  { id: 'rock', label: 'Rock Sign', fingers: { thumb: 1, index: 1, middle: 0, ring: 0, pinky: 1 } },
  { id: 'shaka', label: 'Shaka Wave', fingers: { thumb: 1, index: 0, middle: 0, ring: 0, pinky: 1 } },
  { id: 'vulcan', label: 'Vulcan Split', fingers: { thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1 } },
];

const SEED_CUSTOM_GESTURES = [
  normalizeCustomGestureRecord({
    id: 'cg_seed_rock_morph',
    name: 'Rock Morph',
    action: 'next_shape',
    hotkey: 'Alt+1',
    signature: buildSignatureFromFingerStates({ thumb: 1, index: 1, middle: 0, ring: 0, pinky: 1 }),
  }),
];

function detectDarkTheme() {
  if (typeof document === 'undefined') return true;
  const root = document.documentElement;
  const swTheme = root.getAttribute('data-software-theme');
  if (swTheme === 'light') return false;
  const dataTheme = root.getAttribute('data-theme');
  if (dataTheme === 'light') return false;
  if (dataTheme === 'dark') return true;
  return root.classList.contains('dark');
}

function useIsDarkTheme() {
  const [isDark, setIsDark] = useState(detectDarkTheme);
  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return undefined;
    const root = document.documentElement;
    const sync = () => setIsDark(detectDarkTheme());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-software-theme'] });
    return () => obs.disconnect();
  }, []);
  return isDark;
}

function loadSavedCustomGestures() {
  try {
    const raw = localStorage.getItem(CUSTOM_GESTURES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((g) => normalizeCustomGestureRecord(g));
      }
    }
  } catch {
    // fallback below
  }
  return SEED_CUSTOM_GESTURES;
}

export function CreatorShortsLab() {
  const isDark = useIsDarkTheme();

  // Workspace visibility flag (only render active 3D loop when Shorts Lab tab is open)
  const [tabActive, setTabActive] = useState(() => {
    if (typeof document === 'undefined') return true;
    const panel = document.getElementById('shorts-lab-panel');
    return panel ? !panel.classList.contains('hidden') : true;
  });

  // 1. 3D Hologram Particle Playground state
  const [shapeId, setShapeId] = useState('galaxy');
  const [pinchSpan, setPinchSpan] = useState(0.54);
  const [isOpenPalm, setIsOpenPalm] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [handPos, setHandPos] = useState({ x: 0.5, y: 0.5 });
  const [liveGesture, setLiveGesture] = useState('IDLE');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // 2. Mid-Air Neon Drawing ("Air Canvas") state
  const [airDrawEnabled, setAirDrawEnabled] = useState(false);
  const [paletteId, setPaletteId] = useState('cyan');
  const [brushWidth, setBrushWidth] = useState(5);
  const [strokes, setStrokes] = useState([]);

  // 3. Radial Wheel Menu state
  const [radialOpen, setRadialOpen] = useState(false);

  // 4. Air Synth & Sci-Fi SFX state
  const audioRef = useRef(null);
  const [synthEnabled, setSynthEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [scaleId, setScaleId] = useState('pentatonic');
  const [synthPadPos, setSynthPadPos] = useState({ x: 0.45, y: 0.42 });

  // 5. Custom Gesture Recorder & Trainer state
  const [inspectorTab, setInspectorTab] = useState('synth'); // 'synth' | 'trainer' | 'recorder'
  const [customGestures, setCustomGestures] = useState(loadSavedCustomGestures);
  const [poseName, setPoseName] = useState('');
  const [poseAction, setPoseAction] = useState('explode');
  const [fingerStates, setFingerStates] = useState({ thumb: 1, index: 1, middle: 1, ring: 0, pinky: 0 });
  const [trainerError, setTrainerError] = useState('');
  const [captureState, setCaptureState] = useState({ active: false, progress: 0, percent: 0 });
  const [lastMatchedPose, setLastMatchedPose] = useState(null);
  const latestLandmarksRef = useRef(null);
  const captureTimerRef = useRef(null);
  const captureSamplesRef = useRef([]);

  // 6. 9:16 YouTube Shorts Clip Recorder state
  const [verticalGuide, setVerticalGuide] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordElapsedMs, setRecordElapsedMs] = useState(0);
  const [recordedClipUrl, setRecordedClipUrl] = useState('');
  const [recordedClipSizeKb, setRecordedClipSizeKb] = useState(0);
  const [recorderNote, setRecorderNote] = useState('');

  // Canvas refs for compositing & PNG/WebM export
  const hologramCanvasRef = useRef(null);
  const airCanvasRef = useRef(null);
  const recorderLoopRef = useRef(0);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const recordStartMsRef = useRef(0);
  const palmHoldStartRef = useRef(0);
  const handStrokeIdRef = useRef(null);
  const lastGestureSfxRef = useRef({ token: '', ts: 0 });

  const activeShape = useMemo(
    () => HOLOGRAM_SHAPES.find((s) => s.id === shapeId) || HOLOGRAM_SHAPES[0],
    [shapeId]
  );
  const activePalette = useMemo(
    () => AIR_CANVAS_PALETTES.find((p) => p.id === paletteId) || AIR_CANVAS_PALETTES[0],
    [paletteId]
  );
  const synthReadout = useMemo(
    () => mapHandToSynthParams({ normX: synthPadPos.x, normY: synthPadPos.y, pinchSpan, scaleId }),
    [synthPadPos.x, synthPadPos.y, pinchSpan, scaleId]
  );

  // Initialize procedural audio engine once
  useEffect(() => {
    audioRef.current = new AirSynthAudioEngine();
    return () => {
      clearInterval(captureTimerRef.current);
      clearInterval(recorderLoopRef.current);
      audioRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    audioRef.current?.setSfxEnabled(sfxEnabled);
  }, [sfxEnabled]);

  useEffect(() => {
    if (synthEnabled) {
      audioRef.current?.updateSynth(synthReadout);
    }
  }, [synthEnabled, synthReadout]);

  // Persist custom gestures locally and sync with backend if available
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_GESTURES_STORAGE_KEY, JSON.stringify(customGestures));
    } catch {
      // ignore storage quota
    }
  }, [customGestures]);

  // Observe whether #shorts-lab-panel is visible so Three.js pauses cleanly when user is on Studio/Devices tab
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const panel = document.getElementById('shorts-lab-panel');
    if (!panel) return undefined;
    const syncVis = () => setTabActive(!panel.classList.contains('hidden'));
    syncVis();
    const obs = new MutationObserver(syncVis);
    obs.observe(panel, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  // Cleanup blob URL when replaced or unmounted
  useEffect(() => {
    return () => {
      if (recordedClipUrl) URL.revokeObjectURL(recordedClipUrl);
    };
  }, [recordedClipUrl]);

  const notifyStudio = useCallback((title, tone = 'success', detail = '') => {
    if (typeof window !== 'undefined' && typeof window.showStudioToast === 'function') {
      window.showStudioToast(title, tone, detail);
    }
  }, []);

  const cycleNextShape = useCallback(() => {
    setShapeId((prev) => {
      const idx = HOLOGRAM_SHAPES.findIndex((s) => s.id === prev);
      const next = HOLOGRAM_SHAPES[(idx + 1) % HOLOGRAM_SHAPES.length];
      notifyStudio(`Hologram: ${next.label}`, 'success', next.description);
      return next.id;
    });
    audioRef.current?.playGestureSfx('morph_chime');
  }, [notifyStudio]);

  const triggerExplodeBurst = useCallback(() => {
    setBurstTrigger((v) => v + 1);
    audioRef.current?.playGestureSfx('palm_whoosh');
    notifyStudio('Particle Burst Fired', 'success', 'Radial dispersion wave active');
  }, [notifyStudio]);

  const handleToggleSynth = useCallback(() => {
    setSynthEnabled((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.startSynth(synthReadout);
        notifyStudio('Air Synth Live', 'success', `${SYNTH_SCALES[scaleId]?.label || 'Scale'} armed`);
      } else {
        audioRef.current?.stopSynth();
        notifyStudio('Air Synth Muted', 'warn');
      }
      return next;
    });
  }, [notifyStudio, scaleId, synthReadout]);

  const handleExportPng = useCallback(() => {
    const holo = hologramCanvasRef.current;
    const ink = airCanvasRef.current;
    const w = holo?.width || ink?.width || 960;
    const h = holo?.height || ink?.height || 540;
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#090517';
    ctx.fillRect(0, 0, w, h);
    if (holo) ctx.drawImage(holo, 0, 0, w, h);
    if (ink) ctx.drawImage(ink, 0, 0, w, h);

    const url = out.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `ssj-holomotion-${shapeId}-${Date.now()}.png`;
    a.click();
    audioRef.current?.playGestureSfx('pinch_click');
    notifyStudio('Snapshot Saved', 'success', 'PNG exported with 3D Hologram + Air Canvas');
  }, [notifyStudio, shapeId]);

  const stopShortsRecording = useCallback(() => {
    clearInterval(recorderLoopRef.current);
    recorderLoopRef.current = 0;
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        if (typeof rec.requestData === 'function') rec.requestData();
        rec.stop();
      } catch {
        // ignore stop errors
      }
    }
    mediaRecorderRef.current = null;
    setIsRecording(false);
    audioRef.current?.playGestureSfx('record_blip');
  }, []);

  const startShortsRecording = useCallback(() => {
    setVerticalGuide(true);
    setInspectorTab('recorder');
    setRecorderNote('');

    const compCanvas = document.createElement('canvas');
    compCanvas.width = 540;
    compCanvas.height = 960;
    compCanvas.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:2px;height:2px;opacity:0.01;pointer-events:none;';
    document.body.appendChild(compCanvas);
    const compCtx = compCanvas.getContext('2d');
    if (!compCtx) {
      compCanvas.remove();
      setRecorderNote('Canvas 2D context unavailable.');
      return;
    }

    const drawCompositeFrame = () => {
      const holo = hologramCanvasRef.current;
      const ink = airCanvasRef.current;
      compCtx.fillStyle = '#090517';
      compCtx.fillRect(0, 0, 540, 960);

      if (holo && holo.width > 0 && holo.height > 0) {
        const crop = computeShortsFrameLayout({
          srcWidth: holo.width,
          srcHeight: holo.height,
          outWidth: 540,
          outHeight: 960,
        });
        compCtx.drawImage(holo, crop.sx, crop.sy, crop.sw, crop.sh, crop.dx, crop.dy, crop.dw, crop.dh);
      }
      if (ink && ink.width > 0 && ink.height > 0) {
        const crop = computeShortsFrameLayout({
          srcWidth: ink.width,
          srcHeight: ink.height,
          outWidth: 540,
          outHeight: 960,
        });
        compCtx.drawImage(ink, crop.sx, crop.sy, crop.sw, crop.sh, crop.dx, crop.dy, crop.dw, crop.dh);
      }

      // Clean 9:16 Shorts HUD frame overlay
      compCtx.strokeStyle = 'rgba(34, 211, 238, 0.58)';
      compCtx.lineWidth = 3;
      compCtx.strokeRect(18, 18, 504, 924);

      compCtx.fillStyle = 'rgba(9, 5, 23, 0.78)';
      compCtx.fillRect(28, 32, 244, 42);
      compCtx.fillStyle = '#E2E8F0';
      compCtx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
      compCtx.fillText('SSJ HOLOMOTION · SHORTS', 42, 58);

      const elapsed = Date.now() - recordStartMsRef.current;
      compCtx.fillStyle = 'rgba(9, 5, 23, 0.82)';
      compCtx.fillRect(28, 882, 484, 46);
      compCtx.fillStyle = '#22D3EE';
      compCtx.font = 'bold 13px monospace';
      compCtx.fillText(`SHAPE: ${shapeId.toUpperCase()}  ·  GESTURE: ${liveGesture}  ·  ${formatClipDuration(elapsed)}`, 42, 910);
    };

    recordStartMsRef.current = Date.now();
    setRecordElapsedMs(0);
    drawCompositeFrame();

    clearInterval(recorderLoopRef.current);
    recorderLoopRef.current = window.setInterval(() => {
      drawCompositeFrame();
      setRecordElapsedMs(Date.now() - recordStartMsRef.current);
    }, 50);

    if (typeof compCanvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      setIsRecording(true);
      setRecorderNote('Live 9:16 preview active; browser MediaRecorder unavailable for WebM export.');
      return;
    }

    const stream = compCanvas.captureStream(24);
    const mimeCandidates = ['video/webm;codecs=vp8', 'video/webm', 'video/webm;codecs=vp9'];
    const supportedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported?.(m)) || '';
    recordedChunksRef.current = [];

    try {
      const rec = supportedMime ? new MediaRecorder(stream, { mimeType: supportedMime }) : new MediaRecorder(stream);
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: supportedMime || 'video/webm' });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setRecordedClipUrl((old) => {
            if (old) URL.revokeObjectURL(old);
            return url;
          });
          setRecordedClipSizeKb(Math.max(1, Math.round(blob.size / 1024)));
          notifyStudio('9:16 Shorts Clip Ready', 'success', `${Math.max(1, Math.round(blob.size / 1024))} KB WebM ready to download`);
        }
        stream.getTracks().forEach((t) => t.stop());
        compCanvas.remove();
      };
      rec.start(150);
      mediaRecorderRef.current = rec;
      setIsRecording(true);
      audioRef.current?.playGestureSfx('record_blip');
      notifyStudio('Recording 9:16 Short', 'success', 'Compositing 3D Hologram + Air Canvas + HUD');
    } catch {
      setIsRecording(false);
      clearInterval(recorderLoopRef.current);
      compCanvas.remove();
      setRecorderNote('Could not initialize MediaRecorder on this browser.');
    }
  }, [liveGesture, notifyStudio, shapeId]);

  const toggleShortsRecording = useCallback(() => {
    if (isRecording) stopShortsRecording();
    else startShortsRecording();
  }, [isRecording, startShortsRecording, stopShortsRecording]);

  const executeLabAction = useCallback((actionId) => {
    if (actionId === 'next_shape') {
      cycleNextShape();
    } else if (actionId === 'explode') {
      triggerExplodeBurst();
    } else if (actionId === 'toggle_draw') {
      setAirDrawEnabled((prev) => {
        const next = !prev;
        notifyStudio(next ? 'Air Canvas Armed' : 'Air Canvas Standby', next ? 'success' : 'warn');
        return next;
      });
      audioRef.current?.playGestureSfx('pinch_click');
    } else if (actionId === 'clear_ink') {
      setStrokes([]);
      audioRef.current?.playGestureSfx('palm_whoosh');
      notifyStudio('Air Canvas Cleared', 'success');
    } else if (actionId === 'toggle_synth') {
      handleToggleSynth();
    } else if (actionId === 'record_short') {
      toggleShortsRecording();
    } else if (actionId === 'open_trainer') {
      setInspectorTab('trainer');
      notifyStudio('Gesture Trainer Ready', 'success', 'Hold any pose for 2 seconds to save');
    } else if (actionId === 'cycle_theme') {
      if (typeof window !== 'undefined' && typeof window.cycleVisualTheme === 'function') {
        window.cycleVisualTheme();
      } else {
        notifyStudio('VFX Theme Cycled', 'success');
      }
      audioRef.current?.playGestureSfx('morph_chime');
    } else if (actionId === 'screenshot') {
      handleExportPng();
    }
  }, [cycleNextShape, handleExportPng, handleToggleSynth, notifyStudio, toggleShortsRecording, triggerExplodeBurst]);

  // Global Alt+R shortcut for the VisionOS Radial Wheel when Shorts Lab is active
  useEffect(() => {
    const onKey = (e) => {
      if (!tabActive) return;
      if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        setRadialOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tabActive]);

  // Listen to live webcam/backend telemetry events dispatched by SSJ_HoloMotion_Studio.html
  useEffect(() => {
    const onTelemetry = (e) => {
      const d = e?.detail;
      if (!d) return;
      const g = String(d.gesture || 'IDLE').toUpperCase();
      setLiveGesture(g);

      if (Number.isFinite(d.handX) && Number.isFinite(d.handY)) {
        setHandPos({ x: d.handX, y: d.handY });
        if (synthEnabled) {
          setSynthPadPos({ x: d.handX, y: d.handY });
        }
      }
      if (Number.isFinite(d.pinchSpan)) {
        setPinchSpan(d.pinchSpan);
      }
      setIsOpenPalm(g === 'OPEN_PALM');

      if (Array.isArray(d.landmarks) && d.landmarks.length >= 21) {
        latestLandmarksRef.current = d.landmarks;
      }

      // Sci-Fi Gesture SFX on real gesture transitions (throttled)
      const now = Date.now();
      if (g !== 'IDLE' && g !== 'STOPPED' && (g !== lastGestureSfxRef.current.token || now - lastGestureSfxRef.current.ts > 650)) {
        lastGestureSfxRef.current = { token: g, ts: now };
        if (g === 'PINCH_INDEX' || g === 'PINCH_MIDDLE') audioRef.current?.playGestureSfx('pinch_click');
        else if (g === 'OPEN_PALM') audioRef.current?.playGestureSfx('palm_whoosh');
      }

      // Air Canvas live pinch drawing & open-palm 0.9s wipe
      if (airDrawEnabled && Number.isFinite(d.handX) && Number.isFinite(d.handY)) {
        if (g === 'PINCH_INDEX' || g === 'POINT') {
          if (!handStrokeIdRef.current) handStrokeIdRef.current = `hand_${now}`;
          setStrokes((prev) =>
            appendAirStrokePoint(prev, { x: d.handX, y: d.handY }, {
              strokeId: handStrokeIdRef.current,
              color: activePalette.color,
              glow: activePalette.glow,
              width: brushWidth,
            })
          );
        } else {
          handStrokeIdRef.current = null;
        }

        if (g === 'OPEN_PALM') {
          if (!palmHoldStartRef.current) palmHoldStartRef.current = now;
          if (shouldWipeCanvasOnPalm({ gesture: g, holdMs: now - palmHoldStartRef.current })) {
            setStrokes([]);
            palmHoldStartRef.current = 0;
            audioRef.current?.playGestureSfx('palm_whoosh');
            notifyStudio('Open-Palm Wipe', 'success', 'Air Canvas cleared');
          }
        } else {
          palmHoldStartRef.current = 0;
        }
      }
    };

    window.addEventListener('ssj:shorts-telemetry', onTelemetry);
    window.SSJShortsLab = {
      setShape: (id) => setShapeId(id),
      openRadial: (v = true) => setRadialOpen(Boolean(v)),
      setAirDraw: (v = true) => setAirDrawEnabled(Boolean(v)),
      setInspectorTab: (t) => setInspectorTab(t),
      triggerBurst: triggerExplodeBurst,
      getState: () => ({
        shapeId,
        airDrawEnabled,
        strokeCount: strokes.length,
        radialOpen,
        synthEnabled,
        customGestureCount: customGestures.length,
        isRecording,
        verticalGuide,
      }),
    };
    return () => window.removeEventListener('ssj:shorts-telemetry', onTelemetry);
  }, [
    activePalette.color,
    activePalette.glow,
    airDrawEnabled,
    brushWidth,
    customGestures.length,
    isRecording,
    notifyStudio,
    radialOpen,
    shapeId,
    strokes.length,
    synthEnabled,
    triggerExplodeBurst,
    verticalGuide,
  ]);

  // 2-Second Hold Custom Gesture Capture
  const startHoldCapture = () => {
    const cleanName = poseName.trim();
    if (!cleanName) {
      setTrainerError('Enter a name for your custom gesture before capturing.');
      return;
    }
    setTrainerError('');
    if (captureState.active) return;

    captureSamplesRef.current = [];
    const startedAt = Date.now();
    const targetHoldMs = 2000;
    setCaptureState({ active: true, progress: 0, percent: 0 });
    audioRef.current?.playGestureSfx('pinch_click');

    captureTimerRef.current = setInterval(() => {
      const liveSig = latestLandmarksRef.current
        ? extractNormalizedHandSignature(latestLandmarksRef.current)
        : null;
      const sampleSig = liveSig || buildSignatureFromFingerStates(fingerStates);
      captureSamplesRef.current.push(sampleSig);

      const status = computeHoldCaptureProgress({
        samples: captureSamplesRef.current,
        elapsedMs: Date.now() - startedAt,
        targetHoldMs,
      });
      setCaptureState({ active: !status.complete, progress: status.progress, percent: status.percent });

      if (status.complete && status.averagedSignature) {
        clearInterval(captureTimerRef.current);
        captureTimerRef.current = null;
        const record = normalizeCustomGestureRecord({
          id: `cg_${Date.now()}`,
          name: cleanName,
          action: poseAction,
          hotkey: 'Custom Hold',
          signature: status.averagedSignature,
        });
        setCustomGestures((prev) => [record, ...prev.slice(0, 15)]);
        setPoseName('');
        setLastMatchedPose({ name: record.name, confidence: 1, action: record.action });
        audioRef.current?.playGestureSfx('custom_unlock');
        notifyStudio(`Gesture "${record.name}" Saved`, 'success', '21-point signature locked');

        // Best-effort sync to studio server
        fetch('/api/custom_gestures', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        }).catch(() => {});
      }
    }, 100);
  };

  const testPoseMatch = (targetRecord) => {
    const probeSig = targetRecord ? targetRecord.signature : buildSignatureFromFingerStates(fingerStates);
    const res = matchCustomGesture(probeSig, customGestures, 0.34);
    if (res.matched && res.gesture) {
      setLastMatchedPose({
        name: res.gesture.name,
        confidence: res.confidence,
        action: res.gesture.action,
      });
      executeLabAction(res.gesture.action);
    } else {
      setLastMatchedPose({ name: 'No Saved Match', confidence: 0, action: '' });
      notifyStudio('No Matching Custom Pose', 'warn', 'Adjust fingers or capture this pose first');
    }
  };

  const deleteCustomGesture = (id) => {
    setCustomGestures((prev) => prev.filter((g) => g.id !== id));
    fetch(`/api/custom_gestures?id=${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
  };

  const handleDrawPoint = useCallback((pt, strokeId) => {
    setHandPos(pt);
    setStrokes((prev) =>
      appendAirStrokePoint(prev, pt, {
        strokeId,
        color: activePalette.color,
        glow: activePalette.glow,
        width: brushWidth,
      })
    );
  }, [activePalette.color, activePalette.glow, brushWidth]);

  const panelSurface = isDark
    ? 'studio-card text-slate-100'
    : 'studio-card text-slate-900';
  const subtleSurface = isDark
    ? 'bg-[#1a1133] border-white/15 text-slate-100'
    : 'bg-slate-100 border-slate-300 text-slate-900';
  const mutedText = isDark ? 'text-slate-300' : 'text-slate-600';

  return (
    <div data-testid="creator-shorts-lab" className="w-full space-y-4">
      {/* Compact Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-lg sm:text-xl tracking-tight text-ink dark:text-white">
            Creator Shorts Lab
          </h1>
          <p className={`text-xs mt-0.5 ${mutedText}`}>
            3D Hologram Particles · Air Canvas · VisionOS Radial Wheel · Air Synth · Custom Pose Trainer · 9:16 Recorder
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="shorts-btn-radial"
            onClick={() => setRadialOpen(true)}
            className="studio-ctrl-btn !py-1.5 !px-3 !text-xs whitespace-nowrap"
          >
            Radial Wheel (Alt+R)
          </button>
          <button
            type="button"
            data-testid="shorts-btn-vertical-frame"
            aria-pressed={verticalGuide}
            onClick={() => setVerticalGuide((v) => !v)}
            className={`studio-ctrl-btn !py-1.5 !px-3 !text-xs whitespace-nowrap ${verticalGuide ? 'is-active' : ''}`}
          >
            {verticalGuide ? '9:16 Frame: ON' : '9:16 Preview'}
          </button>
          <button
            type="button"
            data-testid="shorts-btn-record-top"
            onClick={toggleShortsRecording}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isRecording
                ? 'bg-rose-600 text-white hover:bg-rose-500'
                : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
            }`}
          >
            {isRecording ? `Stop Rec · ${formatClipDuration(recordElapsedMs)}` : 'Record 9:16 Short'}
          </button>
        </div>
      </div>

      {/* Main Split Workspace: Unobstructed 3D Hologram + Air Canvas Stage (Left) & Tabbed Creator Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* PRIMARY 3D STAGE */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
          <div
            data-testid="shorts-stage-container"
            onContextMenu={(e) => {
              e.preventDefault();
              setRadialOpen(true);
            }}
            className="relative w-full h-[500px] sm:h-[560px] rounded-2xl overflow-hidden border border-white/15 bg-[#090517]"
          >
            {/* Three.js 3D Hologram Particle Engine */}
            <HologramParticleViewport
              shapeId={shapeId}
              pinchSpan={pinchSpan}
              isOpenPalm={isOpenPalm}
              burstTrigger={burstTrigger}
              handX={handPos.x}
              handY={handPos.y}
              isDark={isDark}
              active={tabActive}
              canvasExportRef={hologramCanvasRef}
              onPointerInteract={({ nx, ny, down }) => {
                if (down) {
                  setHandPos({ x: nx, y: ny });
                  if (synthEnabled) setSynthPadPos({ x: nx, y: ny });
                }
              }}
            />

            {/* Mid-Air Neon Drawing Layer */}
            <AirCanvasStage
              strokes={strokes}
              enabled={airDrawEnabled}
              paletteId={paletteId}
              brushWidth={brushWidth}
              pointerPos={handPos}
              canvasRefExternal={airCanvasRef}
              onDrawPoint={handleDrawPoint}
            />

            {/* Optional 9:16 Vertical YouTube Shorts Framing Guide */}
            {verticalGuide && (
              <div
                data-testid="shorts-vertical-frame-overlay"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 flex items-center justify-center"
              >
                <div className="h-[92%] aspect-[9/16] rounded-xl border-2 border-cyan-400/80 shadow-[0_0_0_9999px_rgba(4,2,12,0.52)] relative">
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-cyan-200">
                    <span>9:16 SHORTS CROP</span>
                    <span>{isRecording ? `REC ${formatClipDuration(recordElapsedMs)}` : 'READY'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Minimal Top-Left Stage Readout (solid rgba backing — zero backdrop-filter over WebGL) */}
            <div className="pointer-events-none absolute top-3 left-3 z-20 rounded-lg bg-[#0d0720]/90 border border-white/15 px-3 py-1.5 text-[11px] font-mono text-slate-200 flex items-center gap-2">
              <span className="font-semibold text-cyan-300">{activeShape.label}</span>
              <span className="opacity-45" aria-hidden="true">·</span>
              <span>{airDrawEnabled ? `Air Ink (${strokes.length})` : 'Drag to Orbit'}</span>
              <span className="opacity-45" aria-hidden="true">·</span>
              <span className="tabular-nums">Scale {Math.round((0.55 + pinchSpan * 1.15) * 100)}%</span>
            </div>

            {/* Collapsible Bottom Control Dock (Zero viewport occlusion per 3D guidelines) */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(94%,780px)] flex flex-col items-center">
              <button
                type="button"
                data-testid="shorts-dock-toggle"
                onClick={() => setDockCollapsed((v) => !v)}
                className="mb-1.5 px-3 py-0.5 rounded-t-md rounded-b-sm bg-[#0f0824]/95 border border-white/15 text-[10.5px] font-medium text-slate-200 hover:text-white cursor-pointer"
              >
                {dockCollapsed ? 'Show Stage Controls' : 'Hide Controls'}
              </button>

              {!dockCollapsed && (
                <div className="w-full rounded-xl bg-[#0e0822]/95 border border-white/15 px-3 py-2.5 space-y-2 shadow-2xl">
                  {/* Row 1: 3D Hologram Shape Selector + Explode */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Hologram Shapes">
                      {HOLOGRAM_SHAPES.map((shape) => {
                        const isSelected = shape.id === shapeId;
                        return (
                          <button
                            key={shape.id}
                            type="button"
                            data-testid={`shape-btn-${shape.id}`}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setShapeId(shape.id);
                              audioRef.current?.playGestureSfx('morph_chime');
                            }}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'bg-cyan-400 text-slate-950'
                                : 'bg-white/8 text-slate-200 hover:bg-white/15'
                            }`}
                          >
                            {shape.shortLabel}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                        <span>Pinch</span>
                        <input
                          type="range"
                          aria-label="Pinch scale"
                          min="0"
                          max="1"
                          step="0.02"
                          value={pinchSpan}
                          onChange={(e) => setPinchSpan(Number(e.target.value))}
                          className="w-20 accent-cyan-400 cursor-pointer"
                        />
                      </label>
                      <button
                        type="button"
                        data-testid="shorts-btn-explode"
                        onClick={triggerExplodeBurst}
                        className="px-2.5 py-1 rounded-md bg-amber-400/20 border border-amber-400/50 text-amber-200 hover:bg-amber-400/30 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Explode Burst
                      </button>
                    </div>
                  </div>

                  {/* Row 2: Air Canvas Drawing Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        data-testid="shorts-btn-air-draw"
                        aria-pressed={airDrawEnabled}
                        onClick={() => executeLabAction('toggle_draw')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                          airDrawEnabled
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/8 text-slate-200 hover:bg-white/15'
                        }`}
                      >
                        {airDrawEnabled ? 'Air Canvas: Drawing' : 'Enable Air Canvas'}
                      </button>

                      <div className="flex items-center gap-1 ml-1" role="group" aria-label="Neon Ink Palette">
                        {AIR_CANVAS_PALETTES.map((pal) => (
                          <button
                            key={pal.id}
                            type="button"
                            aria-label={`Ink color ${pal.label}`}
                            data-testid={`ink-color-${pal.id}`}
                            onClick={() => {
                              setPaletteId(pal.id);
                              setAirDrawEnabled(true);
                            }}
                            className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                              paletteId === pal.id ? 'ring-2 ring-white scale-110' : 'opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: pal.color }}
                          />
                        ))}
                      </div>

                      <input
                        type="range"
                        aria-label="Ink brush thickness"
                        min="2"
                        max="14"
                        step="1"
                        value={brushWidth}
                        onChange={(e) => setBrushWidth(Number(e.target.value))}
                        className="w-16 accent-purple-400 cursor-pointer ml-1"
                      />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        data-testid="shorts-btn-undo-ink"
                        onClick={() => setStrokes((prev) => undoAirStroke(prev))}
                        disabled={strokes.length === 0}
                        className="px-2 py-1 rounded-md bg-white/8 text-slate-200 hover:bg-white/15 disabled:opacity-40 text-[11px] font-medium cursor-pointer"
                      >
                        Undo
                      </button>
                      <button
                        type="button"
                        data-testid="shorts-btn-clear-ink"
                        onClick={() => executeLabAction('clear_ink')}
                        disabled={strokes.length === 0}
                        className="px-2 py-1 rounded-md bg-white/8 text-slate-200 hover:bg-white/15 disabled:opacity-40 text-[11px] font-medium cursor-pointer"
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        data-testid="shorts-btn-save-png"
                        onClick={handleExportPng}
                        className="px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Save PNG
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Iron Man / VisionOS Radial Wheel Overlay */}
            <ShortsRadialWheel
              open={radialOpen}
              onClose={() => setRadialOpen(false)}
              onSelectAction={executeLabAction}
            />
          </div>
        </div>

        {/* RIGHT INSPECTOR: Air Synth · Custom Pose Trainer · 9:16 Recorder */}
        <aside className={`lg:col-span-4 xl:col-span-3 rounded-2xl border p-4 flex flex-col gap-3.5 ${panelSurface}`}>
          {/* Segmented Tab Switcher */}
          <div className={`grid grid-cols-3 gap-1 p-1 rounded-xl border ${subtleSurface}`} role="tablist" aria-label="Creator Lab Tools">
            {[
              { id: 'synth', label: 'Air Synth' },
              { id: 'trainer', label: 'Trainer' },
              { id: 'recorder', label: '9:16 Rec' },
            ].map((tab) => {
              const active = inspectorTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`inspector-tab-${tab.id}`}
                  onClick={() => setInspectorTab(tab.id)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'bg-cyan-400 text-slate-950 shadow-sm'
                        : 'bg-slate-900 text-white shadow-sm'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-white/10'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-black/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: AIR SYNTH & SCI-FI GESTURE SFX */}
          {inspectorTab === 'synth' && (
            <div data-testid="panel-air-synth" className="space-y-3.5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-bold text-sm">Air Synth & SFX</h2>
                  <p className={`text-[11px] ${mutedText}`}>Hand X controls pitch · Y sweeps filter</p>
                </div>
                <button
                  type="button"
                  data-testid="synth-toggle-btn"
                  aria-pressed={synthEnabled}
                  onClick={handleToggleSynth}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    synthEnabled
                      ? 'bg-emerald-500 text-slate-950'
                      : isDark
                        ? 'bg-white/10 text-white hover:bg-white/15'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {synthEnabled ? 'Synth: ON' : 'Start Synth'}
                </button>
              </div>

              {/* Interactive X/Y Theremin Pad */}
              <div
                data-testid="synth-xy-pad"
                role="slider"
                tabIndex={0}
                aria-label="Air Synth Pitch and Filter Pad"
                aria-valuetext={`${synthReadout.noteName} at ${synthReadout.filterCutoffHz} Hz`}
                className="relative h-36 rounded-xl border border-cyan-400/30 bg-[#0b061d] overflow-hidden cursor-crosshair select-none"
                onPointerDown={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
                  setSynthPadPos({ x: nx, y: ny });
                  const params = mapHandToSynthParams({ normX: nx, normY: ny, pinchSpan, scaleId });
                  setSynthEnabled(true);
                  audioRef.current?.startSynth(params);
                }}
                onPointerMove={(e) => {
                  if (e.buttons !== 1) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
                  setSynthPadPos({ x: nx, y: ny });
                }}
              >
                <div className="absolute inset-0 opacity-25" style={{
                  backgroundImage: 'linear-gradient(to right, rgba(34,211,238,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.28) 1px, transparent 1px)',
                  backgroundSize: '20% 25%',
                }} />
                <div
                  className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-cyan-300 bg-cyan-400/40 pointer-events-none"
                  style={{ left: `${synthPadPos.x * 100}%`, top: `${synthPadPos.y * 100}%` }}
                />
                <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono text-cyan-200 pointer-events-none tabular-nums">
                  <span data-testid="synth-note-readout">{synthReadout.noteName} · {Math.round(synthReadout.frequencyHz)} Hz</span>
                  <span>LPF {synthReadout.filterCutoffHz} Hz</span>
                </div>
              </div>

              {/* Scale Selector */}
              <div className="space-y-1.5">
                <label htmlFor="shorts-synth-scale" className="text-xs font-semibold block">
                  Musical Scale
                </label>
                <select
                  id="shorts-synth-scale"
                  data-testid="synth-scale-select"
                  value={scaleId}
                  onChange={(e) => setScaleId(e.target.value)}
                  className={`w-full rounded-lg border px-2.5 py-1.5 text-xs font-medium ${subtleSurface}`}
                >
                  {Object.values(SYNTH_SCALES).map((sc) => (
                    <option key={sc.id} value={sc.id}>{sc.label}</option>
                  ))}
                </select>
              </div>

              {/* Sci-Fi Gesture Sound FX Triggers */}
              <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Sci-Fi Gesture SFX</span>
                  <button
                    type="button"
                    onClick={() => setSfxEnabled((v) => !v)}
                    className={`text-[11px] font-mono font-semibold cursor-pointer ${sfxEnabled ? 'text-emerald-500' : mutedText}`}
                  >
                    {sfxEnabled ? 'Auto SFX: ON' : 'Auto SFX: OFF'}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'pinch_click', label: 'Pinch Snap' },
                    { id: 'palm_whoosh', label: 'Palm Burst' },
                    { id: 'morph_chime', label: 'Holo Morph' },
                    { id: 'custom_unlock', label: 'Pose Unlock' },
                  ].map((fx) => (
                    <button
                      key={fx.id}
                      type="button"
                      onClick={() => audioRef.current?.playGestureSfx(fx.id)}
                      className={`py-1.5 px-2.5 rounded-lg border text-[11px] font-medium cursor-pointer transition-colors ${subtleSurface} hover:border-cyan-400/60`}
                    >
                      {fx.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CUSTOM GESTURE RECORDER & TRAINER */}
          {inspectorTab === 'trainer' && (
            <div data-testid="panel-gesture-trainer" className="space-y-3 flex-1 flex flex-col">
              <div>
                <h2 className="font-display font-bold text-sm">Custom Gesture Trainer</h2>
                <p className={`text-[11px] ${mutedText}`}>Hold a pose for 2 seconds to lock its 21-point signature.</p>
              </div>

              <div className="space-y-2">
                <div>
                  <label htmlFor="custom-pose-name" className="text-[11px] font-semibold block mb-1">
                    Gesture Name
                  </label>
                  <input
                    id="custom-pose-name"
                    data-testid="trainer-name-input"
                    type="text"
                    maxLength={28}
                    placeholder="e.g. Victory Burst"
                    value={poseName}
                    onChange={(e) => {
                      setPoseName(e.target.value);
                      if (trainerError) setTrainerError('');
                    }}
                    className={`w-full rounded-lg border px-2.5 py-1.5 text-xs ${subtleSurface}`}
                  />
                  {trainerError && (
                    <p role="alert" className="text-[11px] text-rose-400 mt-1">{trainerError}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-pose-action" className="text-[11px] font-semibold block mb-1">
                    Bound Studio Action
                  </label>
                  <select
                    id="custom-pose-action"
                    data-testid="trainer-action-select"
                    value={poseAction}
                    onChange={(e) => setPoseAction(e.target.value)}
                    className={`w-full rounded-lg border px-2.5 py-1.5 text-xs ${subtleSurface}`}
                  >
                    {TRAINER_ACTIONS.map((a) => (
                      <option key={a.id} value={a.id}>{a.label}</option>
                    ))}
                  </select>
                </div>

                {/* Quick Finger Pose Builder (works with or without physical webcam) */}
                <div className={`rounded-xl border p-2.5 space-y-2 ${subtleSurface}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold">Pose Signature (Live or Manual)</span>
                    <div className="flex items-center gap-1">
                      {POSE_PRESETS.slice(0, 2).map((pr) => (
                        <button
                          key={pr.id}
                          type="button"
                          onClick={() => {
                            setFingerStates(pr.fingers);
                            if (!poseName) setPoseName(pr.label);
                          }}
                          className="text-[10px] font-mono underline opacity-80 hover:opacity-100 cursor-pointer"
                        >
                          {pr.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {(['thumb', 'index', 'middle', 'ring', 'pinky']).map((finger) => {
                      const extended = fingerStates[finger] >= 0.5;
                      return (
                        <button
                          key={finger}
                          type="button"
                          aria-pressed={extended}
                          onClick={() =>
                            setFingerStates((prev) => ({ ...prev, [finger]: prev[finger] >= 0.5 ? 0 : 1 }))
                          }
                          className={`py-1 rounded text-[10px] font-semibold capitalize cursor-pointer border ${
                            extended
                              ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400'
                              : 'border-black/15 dark:border-white/15 opacity-60'
                          }`}
                        >
                          {finger.slice(0, 3)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="trainer-capture-btn"
                    onClick={startHoldCapture}
                    disabled={captureState.active}
                    className="flex-1 py-2 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 text-slate-950 font-semibold text-xs cursor-pointer transition-colors"
                  >
                    {captureState.active ? `Holding… ${captureState.percent}%` : 'Hold 2s & Save Pose'}
                  </button>
                  <button
                    type="button"
                    data-testid="trainer-test-btn"
                    onClick={() => testPoseMatch(null)}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${subtleSurface}`}
                  >
                    Test
                  </button>
                </div>

                {captureState.active && (
                  <div className="w-full h-1.5 rounded-full bg-black/20 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all duration-100"
                      style={{ width: `${captureState.percent}%` }}
                    />
                  </div>
                )}

                {lastMatchedPose && (
                  <div className="text-[11px] font-mono text-emerald-500">
                    Matched: <strong>{lastMatchedPose.name}</strong> ({Math.round(lastMatchedPose.confidence * 100)}%)
                  </div>
                )}
              </div>

              {/* Saved Custom Gestures List */}
              <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1.5 overflow-y-auto max-h-44">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold">Saved Poses</span>
                  <span className={`font-mono ${mutedText}`} data-testid="trainer-saved-count">{customGestures.length} saved</span>
                </div>
                {customGestures.length === 0 ? (
                  <p className={`text-xs py-2 ${mutedText}`}>No custom poses saved yet.</p>
                ) : (
                  customGestures.map((g) => (
                    <div
                      key={g.id}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${subtleSurface}`}
                    >
                      <div className="min-w-0">
                        <div className="font-semibold truncate">{g.name}</div>
                        <div className={`text-[10.5px] font-mono truncate ${mutedText}`}>{g.action}</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => testPoseMatch(g)}
                          className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10.5px] font-semibold cursor-pointer"
                        >
                          Run
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${g.name}`}
                          onClick={() => deleteCustomGesture(g.id)}
                          className="px-1.5 py-0.5 rounded text-rose-400 hover:bg-rose-500/15 text-[10.5px] font-semibold cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ONE-CLICK 9:16 SHORTS CLIP RECORDER */}
          {inspectorTab === 'recorder' && (
            <div data-testid="panel-shorts-recorder" className="space-y-3.5 flex-1 flex flex-col">
              <div>
                <h2 className="font-display font-bold text-sm">9:16 Shorts Clip Recorder</h2>
                <p className={`text-[11px] ${mutedText}`}>
                  Exports a vertical 540×960 WebM combining the 3D Hologram, Air Canvas ink, and live HUD badge.
                </p>
              </div>

              <div className={`rounded-xl border p-3 space-y-2.5 ${subtleSurface}`}>
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span>Status</span>
                  <span data-testid="recorder-status-text" className={isRecording ? 'text-rose-400 font-bold' : 'text-emerald-500 font-semibold'}>
                    {isRecording ? `RECORDING ${formatClipDuration(recordElapsedMs)}` : recordedClipUrl ? 'CLIP READY' : 'STANDBY'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span>Aspect Ratio</span>
                  <span>9:16 Vertical (540×960)</span>
                </div>
                <button
                  type="button"
                  data-testid="recorder-main-btn"
                  onClick={toggleShortsRecording}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    isRecording
                      ? 'bg-rose-600 text-white hover:bg-rose-500'
                      : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  }`}
                >
                  {isRecording ? 'Stop & Build WebM Clip' : 'Start 9:16 Capture'}
                </button>
                {recorderNote && <p className={`text-[11px] ${mutedText}`}>{recorderNote}</p>}
              </div>

              {recordedClipUrl ? (
                <div data-testid="recorder-clip-ready" className="space-y-2">
                  <video
                    src={recordedClipUrl}
                    controls
                    playsInline
                    muted
                    className="w-full max-h-52 rounded-xl border border-white/15 bg-black object-contain"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-mono ${mutedText}`}>{recordedClipSizeKb} KB · WebM</span>
                    <a
                      href={recordedClipUrl}
                      download={`ssj-holomotion-short-${Date.now()}.webm`}
                      data-testid="recorder-download-link"
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400"
                    >
                      Download Short
                    </a>
                  </div>
                </div>
              ) : (
                <div className={`flex-1 rounded-xl border border-dashed p-4 flex flex-col items-center justify-center text-center text-xs ${mutedText} border-black/15 dark:border-white/15`}>
                  <p className="font-semibold">No clip recorded yet</p>
                  <p className="text-[11px] mt-1">Hit Start 9:16 Capture, morph shapes or draw in mid-air, then stop to download.</p>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export function mountCreatorShortsLab(containerId = 'creator-shorts-lab-root') {
  const el = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
  if (!el || el.dataset.shortsLabMounted === '1') return;
  el.dataset.shortsLabMounted = '1';
  const root = createRoot(el);
  root.render(React.createElement(CreatorShortsLab));
}

if (typeof document !== 'undefined') {
  const boot = () => mountCreatorShortsLab('creator-shorts-lab-root');
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}
