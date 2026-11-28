import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LIVE_HELP_MODEL,
  INPUT_SAMPLE_RATE,
  OUTPUT_SAMPLE_RATE,
  LIVE_HELP_TOPICS,
  SSJ_HELP_SYSTEM_INSTRUCTION,
  downsampleFloat32Buffer,
  float32ToInt16Pcm,
  pcm16BytesToFloat32,
  bytesToBase64,
  base64ToBytes,
  computeRmsLevel,
  encodeMicChunkToBase64Pcm16k,
  formatLiveErrorMessage,
} from './live_help_audio.mjs';

test('model constants match Gemini Live API specification', () => {
  assert.equal(LIVE_HELP_MODEL, 'gemini-3.8-live');
  assert.equal(INPUT_SAMPLE_RATE, 16000);
  assert.equal(OUTPUT_SAMPLE_RATE, 24000);
  assert.ok(LIVE_HELP_TOPICS.length >= 4);
  assert.match(SSJ_HELP_SYSTEM_INSTRUCTION, /Point/i);
  assert.match(SSJ_HELP_SYSTEM_INSTRUCTION, /Pinch/i);
  assert.match(SSJ_HELP_SYSTEM_INSTRUCTION, /Air Clutch/i);
});

test('downsampleFloat32Buffer accurately converts 48kHz to 16kHz (3:1 ratio)', () => {
  const input = new Float32Array(480);
  for (let i = 0; i < input.length; i++) {
    input[i] = Math.sin((2 * Math.PI * 440 * i) / 48000);
  }
  const out = downsampleFloat32Buffer(input, 48000, 16000);
  assert.equal(out.length, 160);
  // Check samples stay closely aligned with expected 440Hz sine at 16kHz
  for (let i = 0; i < out.length; i++) {
    const expected = Math.sin((2 * Math.PI * 440 * i) / 16000);
    assert.ok(Math.abs(out[i] - expected) < 0.02, `sample ${i} mismatch: ${out[i]} vs ${expected}`);
  }
});

test('downsampleFloat32Buffer preserves length when rates already match', () => {
  const input = new Float32Array([0.1, -0.25, 0.5, -0.75]);
  const out = downsampleFloat32Buffer(input, 16000, 16000);
  assert.equal(out.length, input.length);
  assert.notEqual(out, input);
  for (let i = 0; i < input.length; i++) {
    assert.ok(Math.abs(out[i] - input[i]) < 1e-6);
  }
});

test('PCM16 encode -> base64 -> decode round-trip preserves signal and clamps peaks', () => {
  const source = new Float32Array([-1.5, -1.0, -0.5, 0, 0.5, 1.0, 1.8]);
  const pcm16 = float32ToInt16Pcm(source);
  assert.equal(pcm16[0], -32768);
  assert.equal(pcm16[1], -32768);
  assert.equal(pcm16[3], 0);
  assert.equal(pcm16[5], 32767);
  assert.equal(pcm16[6], 32767);

  const bytes = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
  const b64 = bytesToBase64(bytes);
  const decodedBytes = base64ToBytes(b64);
  assert.equal(decodedBytes.byteLength, bytes.byteLength);

  const recovered = pcm16BytesToFloat32(decodedBytes);
  assert.equal(recovered.length, source.length);
  assert.ok(Math.abs(recovered[2] - -0.5) < 0.001);
  assert.ok(Math.abs(recovered[4] - 0.5) < 0.001);
  assert.ok(Math.abs(recovered[5] - 1.0) < 0.001);
});

test('encodeMicChunkToBase64Pcm16k produces valid 16kHz PCM payload and bounded RMS', () => {
  const mic48k = new Float32Array(2400);
  for (let i = 0; i < mic48k.length; i++) {
    mic48k[i] = 0.25 * Math.sin((2 * Math.PI * 300 * i) / 48000);
  }
  const encoded = encodeMicChunkToBase64Pcm16k(mic48k, 48000);
  assert.equal(encoded.sampleCount, 800);
  assert.ok(encoded.rms > 0.1 && encoded.rms <= 1);
  const decoded = base64ToBytes(encoded.base64);
  assert.equal(decoded.byteLength, 1600);
});

test('computeRmsLevel handles silence and loud inputs cleanly', () => {
  assert.equal(computeRmsLevel(new Float32Array(0)), 0);
  assert.equal(computeRmsLevel(new Float32Array([0, 0, 0, 0])), 0);
  assert.equal(computeRmsLevel(new Float32Array([1, -1, 1, -1])), 1);
});

test('formatLiveErrorMessage gives actionable Settings > Secrets guidance on key/auth errors', () => {
  const missingMsg = formatLiveErrorMessage('Missing GEMINI_API_KEY');
  assert.match(missingMsg, /Settings > Secrets/);

  const authMsg = formatLiveErrorMessage(new Error('403 PERMISSION_DENIED: invalid API key'));
  assert.match(authMsg, /Settings > Secrets/);

  const quotaMsg = formatLiveErrorMessage('429 RESOURCE_EXHAUSTED');
  assert.match(quotaMsg, /quota|rate limit/i);
});
