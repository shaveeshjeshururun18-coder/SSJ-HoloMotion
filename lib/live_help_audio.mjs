/**
 * Pure audio DSP, PCM encoding/decoding, error formatting, and prompt configuration
 * for the SSJ HoloMotion AI Voice Help Guide (Gemini Live API: gemini-3.8-live).
 *
 * Shared safely between Node.js server/unit tests and browser clients.
 */

export const LIVE_HELP_MODEL = 'gemini-3.8-live';
export const LIVE_HELP_VOICE = 'Zephyr';
export const INPUT_SAMPLE_RATE = 16000;
export const OUTPUT_SAMPLE_RATE = 24000;

export const LIVE_HELP_TOPICS = Object.freeze([
  Object.freeze({
    id: 'core-gestures',
    label: 'Point, Pinch & Fist',
    icon: '👆',
    prompt: 'Walk me step by step through the three core gestures: Point, Pinch, and Closed Fist in SSJ HoloMotion Studio.',
  }),
  Object.freeze({
    id: 'air-clutch',
    label: 'Air Clutch & Freeze',
    icon: '⏸️',
    prompt: 'What is Air Clutch and how do I freeze or pause cursor tracking when I want to rest my hand?',
  }),
  Object.freeze({
    id: 'camera-setup',
    label: 'Browser & Phone Cam',
    icon: '📱',
    prompt: 'How do I start Live Browser Cam or connect my Android or iPhone as a camera for SSJ HoloMotion?',
  }),
  Object.freeze({
    id: 'customize-gestures',
    label: 'Customize Gestures',
    icon: '⚙️',
    prompt: 'How do I remap gestures for my Left and Right hands and save my own shortcuts?',
  }),
  Object.freeze({
    id: 'themes-mesh',
    label: 'Themes & 10-Finger Mesh',
    icon: '✨',
    prompt: 'How do I switch between Software Themes, VFX HUD Themes, and open the 3D 10-Finger Mesh view?',
  }),
]);

export const SSJ_HELP_SYSTEM_INSTRUCTION = [
  'You are the friendly, concise real-time Voice Help Guide built directly into SSJ HoloMotion Studio (an in-air dual-hand gesture desktop controller).',
  'Your job is to guide the user clearly in natural, spoken sentences on how to use the app.',
  'Keep answers crisp (2 to 4 short sentences per turn unless the user asks for a deep walkthrough) so voice replies feel fast and conversational.',
  'Always ground your instructions in the real SSJ HoloMotion Studio controls:',
  '- Core 3 Gestures: (1) Point with your index finger to steer the cursor inside the ergonomic active zone; (2) Index Pinch (touch thumb and index tip) to Left Click (with Pre-Pinch Anchor Lock to prevent cursor drift) or Middle Pinch to Right Click; (3) Closed Fist to click-and-hold Drag & Drop windows or files.',
  '- Extra Gestures: Peace Sign for Smooth Scroll, Shaka Sign for Master Volume, Spider-Man for Show Desktop (Win+D), Three Fingers for Switch Apps (Alt+Tab), Thumbs Up for Play/Pause, and Open Palm (all 5 fingers spread) as a resting hand clutch that freezes the cursor.',
  '- Header Controls: Tracking ACTIVE/PAUSED pill toggles tracking; Air Clutch button (or spreading an Open Palm) pauses cursor movement safely; Customize Gestures opens the Left/Right hand remapping studio where you can assign any action per hand or sync both hands; VFX HUD Theme button cycles Doctor Strange / Iron Man / Black Panther hologram overlays; 10-Finger Mesh launches the interactive 3D skeletal hand scene; Software Theme switcher changes the entire studio UI theme (Black Panther, Stark HUD, Classic Neon, Doctor Strange); Tour button opens the visual step-by-step animated SVG Gesture Walkthrough; Settings gear opens Hardware Calibration.',
  '- Camera Workspace: Click "Live Browser Cam" to track directly in your browser webcam with zero desktop install, click "Mobile Cam" to pair Android or iPhone via Virtual Webcam Driver (DroidCam/Iriun/Camo) or Direct Wi-Fi Stream, and use the Mirror Feed toggle if left/right movement feels inverted.',
  '- Calibration & Sliders: Adjust Cursor Sensitivity (0.2x to 3.5x), Low-Light Brightness Boost (1.0x to 3.0x) for dim rooms, and Mouse Pointer Control toggle to inject or disable OS mouse control.',
  'If the user sounds stuck or new, proactively suggest trying one gesture at a time or tapping "Open Gesture Tour" to see the animated hand guide.',
].join('\n');

/**
 * Downsample (or resample) a mono Float32Array PCM buffer using linear interpolation.
 * Guarantees 16 kHz PCM output even when a browser AudioContext ignores sampleRate: 16000.
 */
export function downsampleFloat32Buffer(samples, inputSampleRate, targetSampleRate = INPUT_SAMPLE_RATE) {
  if (!(samples instanceof Float32Array)) {
    throw new TypeError('samples must be a Float32Array');
  }
  if (!Number.isFinite(inputSampleRate) || inputSampleRate <= 0) {
    throw new RangeError('inputSampleRate must be a positive number');
  }
  if (!Number.isFinite(targetSampleRate) || targetSampleRate <= 0) {
    throw new RangeError('targetSampleRate must be a positive number');
  }
  if (samples.length === 0) return new Float32Array(0);
  if (Math.round(inputSampleRate) === Math.round(targetSampleRate)) {
    return new Float32Array(samples);
  }

  const ratio = inputSampleRate / targetSampleRate;
  const outLength = Math.max(1, Math.floor(samples.length / ratio));
  const out = new Float32Array(outLength);

  for (let i = 0; i < outLength; i++) {
    const srcPos = i * ratio;
    const low = Math.floor(srcPos);
    const high = Math.min(low + 1, samples.length - 1);
    const frac = srcPos - low;
    out[i] = samples[low] * (1 - frac) + samples[high] * frac;
  }
  return out;
}

/**
 * Convert normalized Float32 PCM [-1, 1] into 16-bit signed little-endian Int16Array.
 */
export function float32ToInt16Pcm(float32Samples) {
  if (!(float32Samples instanceof Float32Array)) {
    throw new TypeError('float32Samples must be a Float32Array');
  }
  const pcm = new Int16Array(float32Samples.length);
  for (let i = 0; i < float32Samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, float32Samples[i]));
    pcm[i] = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
  }
  return pcm;
}

/**
 * Convert raw 16-bit little-endian PCM bytes (Uint8Array) into Float32Array [-1, 1]
 * for manual Web Audio API AudioBuffer playback (never use AudioContext.decodeAudioData on raw PCM).
 */
export function pcm16BytesToFloat32(bytes) {
  if (!(bytes instanceof Uint8Array)) {
    throw new TypeError('bytes must be a Uint8Array');
  }
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(sampleCount);
  const view = new DataView(bytes.buffer, bytes.byteOffset, sampleCount * 2);
  for (let i = 0; i < sampleCount; i++) {
    const int16 = view.getInt16(i * 2, true);
    float32[i] = int16 / 32768;
  }
  return float32;
}

/**
 * Encode Uint8Array to base64 in both Node.js and browser environments.
 */
export function bytesToBase64(bytes) {
  if (!(bytes instanceof Uint8Array)) {
    throw new TypeError('bytes must be a Uint8Array');
  }
  if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
    return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

/**
 * Decode base64 string to Uint8Array in both Node.js and browser environments.
 */
export function base64ToBytes(base64) {
  if (typeof base64 !== 'string') {
    throw new TypeError('base64 must be a string');
  }
  if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
    const buf = Buffer.from(base64, 'base64');
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Compute clamped normalized RMS audio energy level [0..1] for UI waveform visualization.
 */
export function computeRmsLevel(samples, gain = 4.2) {
  if (!(samples instanceof Float32Array) || samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i++) {
    const v = samples[i];
    sumSq += v * v;
  }
  const rms = Math.sqrt(sumSq / samples.length);
  return Math.max(0, Math.min(1, rms * gain));
}

/**
 * Convert Float32 microphone audio frame at arbitrary sampleRate into a base64 16kHz PCM16 payload.
 */
export function encodeMicChunkToBase64Pcm16k(float32Samples, inputSampleRate) {
  const resampled = downsampleFloat32Buffer(float32Samples, inputSampleRate, INPUT_SAMPLE_RATE);
  const pcm16 = float32ToInt16Pcm(resampled);
  const bytes = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
  return {
    base64: bytesToBase64(bytes),
    sampleCount: pcm16.length,
    rms: computeRmsLevel(resampled),
  };
}

/**
 * Format Gemini Live API or server errors into actionable, user-friendly guidance
 * without hiding or faking real API failures.
 */
export function formatLiveErrorMessage(err) {
  const raw = typeof err === 'string'
    ? err
    : (err && (err.message || err.reason || String(err))) || 'Unknown Gemini Live API error';
  const lower = raw.toLowerCase();

  if (lower.includes('missing') && lower.includes('gemini_api_key')) {
    return 'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets and restart to enable the AI Voice Help Guide.';
  }
  if (lower.includes('401') || lower.includes('403') || lower.includes('api_key') || lower.includes('api key') || lower.includes('permission_denied') || lower.includes('unauthenticated')) {
    return `Authentication failed for Gemini Live API (${raw}). Verify your GEMINI_API_KEY in Settings > Secrets.`;
  }
  if (lower.includes('429') || lower.includes('quota') || lower.includes('resource_exhausted')) {
    return `Gemini Live API rate limit or quota exceeded (${raw}). Please wait a moment and try again.`;
  }
  if (lower.includes('404') || lower.includes('not found')) {
    return `Gemini Live model "${LIVE_HELP_MODEL}" was unavailable (${raw}).`;
  }
  return raw;
}
