/**
 * SSJ HoloMotion Studio — Procedural Web Audio Air Synth & Sci-Fi Gesture SFX Engine
 * Zero external audio files (zero 404s); unlocks cleanly on first user interaction.
 */

export class AirSynthAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.panner = null;
    this.oscA = null;
    this.oscB = null;
    this.droneGain = null;
    this.isSynthActive = false;
    this.sfxEnabled = true;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
  }

  startSynth(initialParams = { frequencyHz: 261.63, filterCutoffHz: 1600, resonanceQ: 3.2, stereoPan: 0, detuneCents: 6 }) {
    const ctx = this._ensureContext();
    if (!ctx) return false;
    if (this.isSynthActive) {
      this.updateSynth(initialParams);
      return true;
    }

    const now = ctx.currentTime;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(initialParams.filterCutoffHz || 1600, now);
    this.filter.Q.setValueAtTime(initialParams.resonanceQ || 3.2, now);

    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.001, now);
    this.droneGain.gain.exponentialRampToValueAtTime(0.28, now + 0.14);

    if (typeof ctx.createStereoPanner === 'function') {
      this.panner = ctx.createStereoPanner();
      this.panner.pan.setValueAtTime(initialParams.stereoPan || 0, now);
      this.filter.connect(this.droneGain);
      this.droneGain.connect(this.panner);
      this.panner.connect(this.masterGain);
    } else {
      this.filter.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);
    }

    this.oscA = ctx.createOscillator();
    this.oscB = ctx.createOscillator();
    this.oscA.type = 'sawtooth';
    this.oscB.type = 'triangle';
    this.oscA.frequency.setValueAtTime(initialParams.frequencyHz || 261.63, now);
    this.oscB.frequency.setValueAtTime((initialParams.frequencyHz || 261.63) * 0.5, now);
    this.oscA.detune.setValueAtTime(initialParams.detuneCents || 6, now);
    this.oscB.detune.setValueAtTime(-(initialParams.detuneCents || 6), now);

    this.oscA.connect(this.filter);
    this.oscB.connect(this.filter);
    this.oscA.start(now);
    this.oscB.start(now);
    this.isSynthActive = true;
    return true;
  }

  updateSynth(params) {
    if (!this.isSynthActive || !this.ctx || !this.oscA || !this.oscB || !this.filter) return;
    const now = this.ctx.currentTime;
    const freq = Math.max(55, Math.min(2200, Number(params.frequencyHz) || 261.63));
    const cutoff = Math.max(180, Math.min(9000, Number(params.filterCutoffHz) || 1600));
    const q = Math.max(0.5, Math.min(12, Number(params.resonanceQ) || 3));
    const detune = Math.max(0, Math.min(35, Number(params.detuneCents) || 6));

    this.oscA.frequency.setTargetAtTime(freq, now, 0.04);
    this.oscB.frequency.setTargetAtTime(freq * 0.5, now, 0.04);
    this.oscA.detune.setTargetAtTime(detune, now, 0.05);
    this.oscB.detune.setTargetAtTime(-detune, now, 0.05);
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.04);
    this.filter.Q.setTargetAtTime(q, now, 0.05);

    if (this.panner) {
      this.panner.pan.setTargetAtTime(Math.max(-1, Math.min(1, Number(params.stereoPan) || 0)), now, 0.04);
    }
  }

  stopSynth() {
    if (!this.isSynthActive || !this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      if (this.droneGain) {
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.setTargetAtTime(0.0001, now, 0.04);
      }
      const oldA = this.oscA;
      const oldB = this.oscB;
      setTimeout(() => {
        try { oldA?.stop(); oldA?.disconnect(); } catch {}
        try { oldB?.stop(); oldB?.disconnect(); } catch {}
      }, 140);
    } catch {}
    this.oscA = null;
    this.oscB = null;
    this.filter = null;
    this.panner = null;
    this.droneGain = null;
    this.isSynthActive = false;
  }

  /**
   * Procedural Sci-Fi Gesture Sound FX (pinch_click, palm_whoosh, morph_chime, record_blip, custom_unlock)
   */
  playGestureSfx(type = 'morph_chime') {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(this.masterGain);

    if (type === 'pinch_click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1480, now + 0.065);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'palm_whoosh') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.24);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.26, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'record_blip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(990, now + 0.07);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'custom_unlock') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.07);
      osc.frequency.setValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    } else {
      // morph_chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  }

  dispose() {
    this.stopSynth();
    if (this.ctx) {
      try { this.ctx.close(); } catch {}
      this.ctx = null;
    }
  }
}
