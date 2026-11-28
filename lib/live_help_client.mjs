/**
 * Browser client & modal controller for the SSJ HoloMotion AI Voice Help Guide.
 * Connects over WebSocket to `/api/help/live` (backed by server-side Gemini Live API `gemini-3.8-live`),
 * streams 16 kHz mono PCM16 microphone input, plays 24 kHz PCM16 audio output gaplessly,
 * handles instant barge-in interruption, and renders live voice/text transcripts.
 */

import {
  INPUT_SAMPLE_RATE,
  OUTPUT_SAMPLE_RATE,
  LIVE_HELP_TOPICS,
  base64ToBytes,
  pcm16BytesToFloat32,
  computeRmsLevel,
  encodeMicChunkToBase64Pcm16k,
} from './live_help_audio.mjs';

export function buildLiveHelpWsUrl(loc = window.location) {
  const proto = loc.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${loc.host}/api/help/live`;
}

export function mountAiHelpModal(options = {}) {
  const modal = document.getElementById(options.modalId || 'ai-help-modal');
  if (!modal) return null;

  const statusBadge = document.getElementById('ai-help-status');
  const orbRing = document.getElementById('ai-help-orb');
  const eqBarsWrap = document.getElementById('ai-help-eq-bars');
  const voiceCaption = document.getElementById('ai-help-voice-caption');
  const btnToggleVoice = document.getElementById('ai-help-toggle-btn');
  const btnToggleMute = document.getElementById('ai-help-mute-btn');
  const topicsWrap = document.getElementById('ai-help-topics');
  const transcriptWrap = document.getElementById('ai-help-transcript');
  const errorBox = document.getElementById('ai-help-error');
  const errorText = document.getElementById('ai-help-error-text');
  const noticeBox = document.getElementById('ai-help-notice');
  const form = document.getElementById('ai-help-form');
  const textInput = document.getElementById('ai-help-input');

  let isOpen = false;
  let sessionState = 'idle'; // idle | connecting | listening | speaking | error
  let ws = null;
  let wsReady = false;
  let pendingTexts = [];
  let micStream = null;
  let inputCtx = null;
  let inputSource = null;
  let inputProcessor = null;
  let inputZeroGain = null;
  let isMuted = false;
  let micActive = false;

  let outputCtx = null;
  let nextStartTime = 0;
  const activeOutputSources = new Set();

  let currentInputTurnEl = null;
  let currentOutputTurnEl = null;
  let currentInputText = '';
  let currentOutputText = '';
  let vizLevel = 0;
  let vizRaf = 0;

  // Render Quick-Ask Topic Chips
  if (topicsWrap) {
    topicsWrap.innerHTML = '';
    for (const topic of LIVE_HELP_TOPICS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.helpTopic = topic.id;
      btn.className =
        'px-2.5 py-1.5 rounded-lg border-2 border-ink bg-white dark:bg-ink hover:bg-neon hover:text-ink dark:hover:bg-neon dark:hover:text-ink text-ink dark:text-white font-bold text-[11px] transition-colors cursor-pointer flex items-center gap-1.5 shadow-brutal-sm';
      btn.innerHTML = `<span aria-hidden="true">${topic.icon}</span><span>${topic.label}</span>`;
      btn.addEventListener('click', () => {
        sendUserTextQuestion(topic.prompt, `${topic.icon} ${topic.label}`);
      });
      topicsWrap.appendChild(btn);
    }
  }

  function setError(message) {
    if (!errorBox || !errorText) return;
    if (!message) {
      errorBox.classList.add('hidden');
      errorText.textContent = '';
      return;
    }
    errorText.textContent = message;
    errorBox.classList.remove('hidden');
  }

  function setNotice(message) {
    if (!noticeBox) return;
    if (!message) {
      noticeBox.classList.add('hidden');
      noticeBox.textContent = '';
      return;
    }
    noticeBox.textContent = message;
    noticeBox.classList.remove('hidden');
  }

  function setStatus(nextState, captionText) {
    sessionState = nextState;
    if (statusBadge) {
      const labels = {
        idle: 'READY · GEMINI VOICE',
        connecting: 'CONNECTING...',
        listening: micActive && !isMuted ? 'LIVE · LISTENING' : 'LIVE · READY',
        speaking: 'AI GUIDE SPEAKING',
        error: 'CONNECTION ERROR',
      };
      statusBadge.textContent = labels[nextState] || 'READY';
      statusBadge.dataset.state = nextState;
    }
    if (voiceCaption && captionText) {
      voiceCaption.textContent = captionText;
    }
    if (orbRing) {
      orbRing.dataset.state = nextState;
    }
    if (btnToggleVoice) {
      const live = nextState === 'connecting' || nextState === 'listening' || nextState === 'speaking';
      btnToggleVoice.dataset.live = live ? '1' : '0';
      btnToggleVoice.innerHTML = live
        ? '<span aria-hidden="true">⏹</span><span>End Voice Guide</span>'
        : '<span aria-hidden="true">🎙️</span><span>Start Voice Guide</span>';
      btnToggleVoice.className = live
        ? 'flex-1 sm:flex-none px-4 py-2.5 rounded-xl border-2 border-ink bg-red-500 hover:bg-red-600 text-white font-black text-xs shadow-brutal transition-all cursor-pointer flex items-center justify-center gap-2'
        : 'flex-1 sm:flex-none px-4 py-2.5 rounded-xl border-2 border-ink bg-neon hover:bg-neonHover text-ink font-black text-xs shadow-brutal transition-all cursor-pointer flex items-center justify-center gap-2';
    }
    if (btnToggleMute) {
      const showMute = (nextState === 'listening' || nextState === 'speaking') && micActive;
      btnToggleMute.disabled = !showMute;
      btnToggleMute.classList.toggle('opacity-45', !showMute);
      btnToggleMute.classList.toggle('cursor-not-allowed', !showMute);
      btnToggleMute.innerHTML = isMuted
        ? '<span aria-hidden="true">🔇</span><span>Unmute</span>'
        : '<span aria-hidden="true">🎤</span><span>Mute</span>';
    }
    const isActiveAnim = nextState === 'connecting' || nextState === 'listening' || nextState === 'speaking';
    if (isActiveAnim && isOpen) {
      startVisualizerLoop();
    } else {
      stopVisualizerLoop();
      applyRestingEqBars();
    }
  }

  function removeEmptyWelcome() {
    if (!transcriptWrap) return;
    const emptyEl = transcriptWrap.querySelector('[data-help-empty]');
    if (emptyEl) emptyEl.remove();
  }

  function appendMessageBubble(role, text) {
    if (!transcriptWrap) return null;
    removeEmptyWelcome();
    const row = document.createElement('div');
    row.className = role === 'user' ? 'flex justify-end' : 'flex justify-start';

    const bubble = document.createElement('div');
    bubble.className =
      role === 'user'
        ? 'max-w-[85%] rounded-2xl rounded-br-sm border-2 border-ink bg-lilac dark:bg-purple-800/90 text-ink dark:text-white px-3.5 py-2 text-xs leading-relaxed shadow-brutal-sm'
        : 'max-w-[88%] rounded-2xl rounded-bl-sm border-2 border-ink bg-white dark:bg-ink text-ink dark:text-gray-100 px-3.5 py-2 text-xs leading-relaxed shadow-brutal-sm';

    const tag = document.createElement('div');
    tag.className =
      role === 'user'
        ? 'font-mono text-[9px] font-black uppercase tracking-wider opacity-70 mb-0.5'
        : 'font-mono text-[9px] font-black uppercase tracking-wider text-purple-700 dark:text-neon mb-0.5';
    tag.textContent = role === 'user' ? 'YOU' : 'SSJ AI GUIDE';

    const body = document.createElement('p');
    body.className = 'whitespace-pre-wrap break-words';
    body.textContent = text;

    bubble.appendChild(tag);
    bubble.appendChild(body);
    row.appendChild(bubble);
    transcriptWrap.appendChild(row);
    transcriptWrap.scrollTop = transcriptWrap.scrollHeight;
    return body;
  }

  function mergeTranscriptChunk(existing, incoming) {
    if (!incoming) return existing;
    if (!existing) return incoming.trimStart();
    // Avoid double spaces when Gemini sends space-prefixed fragments
    if (incoming.startsWith(' ') || existing.endsWith(' ') || /^[,.;!?']/.test(incoming)) {
      return existing + incoming;
    }
    return existing + incoming;
  }

  function updateInputTranscript(chunk) {
    currentOutputTurnEl = null;
    currentOutputText = '';
    currentInputText = mergeTranscriptChunk(currentInputText, chunk);
    if (!currentInputTurnEl) {
      currentInputTurnEl = appendMessageBubble('user', currentInputText);
    } else {
      currentInputTurnEl.textContent = currentInputText;
      if (transcriptWrap) transcriptWrap.scrollTop = transcriptWrap.scrollHeight;
    }
  }

  function updateOutputTranscript(chunk) {
    currentInputTurnEl = null;
    currentInputText = '';
    currentOutputText = mergeTranscriptChunk(currentOutputText, chunk);
    if (!currentOutputTurnEl) {
      currentOutputTurnEl = appendMessageBubble('assistant', currentOutputText);
    } else {
      currentOutputTurnEl.textContent = currentOutputText;
      if (transcriptWrap) transcriptWrap.scrollTop = transcriptWrap.scrollHeight;
    }
  }

  function ensureOutputAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!outputCtx || outputCtx.state === 'closed') {
      outputCtx = new AudioCtx({ sampleRate: OUTPUT_SAMPLE_RATE });
      nextStartTime = 0;
    }
    if (outputCtx.state === 'suspended') {
      outputCtx.resume().catch(() => {});
    }
    return outputCtx;
  }

  function stopQueuedOutputAudio() {
    for (const src of activeOutputSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
      try {
        src.disconnect();
      } catch {
        // ignore
      }
    }
    activeOutputSources.clear();
    nextStartTime = 0;
    if (sessionState === 'speaking') {
      setStatus(
        'listening',
        micActive && !isMuted
          ? 'Listening... ask anything about gestures, cameras, or settings.'
          : 'Voice Guide connected. Tap Start Mic or ask a question below.'
      );
    }
  }

  function playPcm24kChunk(base64Data) {
    const ctx = ensureOutputAudioContext();
    if (!ctx) return;

    const bytes = base64ToBytes(base64Data);
    const float32 = pcm16BytesToFloat32(bytes);
    if (float32.length === 0) return;

    const rms = computeRmsLevel(float32, 3.6);
    vizLevel = Math.max(vizLevel, rms);

    const audioBuffer = ctx.createBuffer(1, float32.length, OUTPUT_SAMPLE_RATE);
    audioBuffer.copyToChannel(float32, 0);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const startAt = Math.max(ctx.currentTime + 0.01, nextStartTime);
    source.start(startAt);
    nextStartTime = startAt + audioBuffer.duration;
    activeOutputSources.add(source);

    if (sessionState !== 'speaking') {
      setStatus('speaking', 'AI Voice Guide is explaining... speak anytime to interrupt.');
    }

    source.onended = () => {
      activeOutputSources.delete(source);
      if (activeOutputSources.size === 0 && ws && ws.readyState === WebSocket.OPEN) {
        setStatus(
          'listening',
          micActive && !isMuted
            ? 'Listening... speak naturally or tap a quick topic below.'
            : 'Ready for your next question — speak or type below.'
        );
      }
    };
  }

  const RESTING_EQ_HEIGHTS = [26, 44, 66, 82, 66, 44, 26];

  function applyRestingEqBars() {
    if (!eqBarsWrap) return;
    const bars = eqBarsWrap.children;
    for (let i = 0; i < bars.length; i++) {
      bars[i].style.height = `${RESTING_EQ_HEIGHTS[i % RESTING_EQ_HEIGHTS.length]}%`;
    }
  }

  function stopVisualizerLoop() {
    if (vizRaf) {
      cancelAnimationFrame(vizRaf);
      vizRaf = 0;
    }
  }

  function startVisualizerLoop() {
    if (!isOpen || vizRaf) return;
    vizRaf = requestAnimationFrame(updateVisualizerFrame);
  }

  function updateVisualizerFrame() {
    const isActive =
      isOpen && (sessionState === 'connecting' || sessionState === 'listening' || sessionState === 'speaking');
    if (!isActive) {
      vizRaf = 0;
      applyRestingEqBars();
      return;
    }
    vizLevel *= 0.86;
    if (eqBarsWrap) {
      const bars = eqBarsWrap.children;
      const now = performance.now() * 0.008;
      for (let i = 0; i < bars.length; i++) {
        const bar = bars[i];
        const centerWeight = 1 - Math.abs(i - (bars.length - 1) / 2) / ((bars.length + 1) / 2);
        const wave = 0.22 + 0.28 * Math.abs(Math.sin(now + i * 0.72));
        const heightPct = Math.round(
          Math.min(100, Math.max(18, (wave + vizLevel * 0.95) * (0.58 + 0.52 * centerWeight) * 100))
        );
        bar.style.height = `${heightPct}%`;
      }
    }
    vizRaf = requestAnimationFrame(updateVisualizerFrame);
  }

  function stopMicCapture() {
    micActive = false;
    if (inputProcessor) {
      try {
        inputProcessor.disconnect();
      } catch {}
      inputProcessor.onaudioprocess = null;
      inputProcessor = null;
    }
    if (inputSource) {
      try {
        inputSource.disconnect();
      } catch {}
      inputSource = null;
    }
    if (inputZeroGain) {
      try {
        inputZeroGain.disconnect();
      } catch {}
      inputZeroGain = null;
    }
    if (inputCtx) {
      inputCtx.close().catch(() => {});
      inputCtx = null;
    }
    if (micStream) {
      for (const track of micStream.getTracks()) {
        try {
          track.stop();
        } catch {}
      }
      micStream = null;
    }
  }

  async function startMicCapture() {
    if (micActive) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setNotice('Microphone API unavailable in this browser. You can still tap topics or type questions to hear the AI Voice Guide.');
      return false;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (err) {
      const reason = err && err.name === 'NotAllowedError'
        ? 'Microphone permission was denied. You can still type or tap a topic below to talk with the AI Guide.'
        : 'No microphone detected. You can still type or tap a topic below to hear the AI Guide.';
      setNotice(reason);
      return false;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      stopMicCapture();
      return false;
    }

    inputCtx = new AudioCtx({ sampleRate: INPUT_SAMPLE_RATE });
    if (inputCtx.state === 'suspended') {
      await inputCtx.resume().catch(() => {});
    }

    inputSource = inputCtx.createMediaStreamSource(micStream);
    inputProcessor = inputCtx.createScriptProcessor(2048, 1, 1);
    inputZeroGain = inputCtx.createGain();
    inputZeroGain.gain.value = 0;

    inputProcessor.onaudioprocess = (event) => {
      if (!ws || ws.readyState !== WebSocket.OPEN || !wsReady || isMuted) return;
      const samples = event.inputBuffer.getChannelData(0);
      const { base64, rms } = encodeMicChunkToBase64Pcm16k(samples, inputCtx.sampleRate);
      if (activeOutputSources.size === 0) {
        vizLevel = Math.max(vizLevel, rms);
      }
      ws.send(JSON.stringify({ type: 'audio', data: base64 }));
    };

    inputSource.connect(inputProcessor);
    inputProcessor.connect(inputZeroGain);
    inputZeroGain.connect(inputCtx.destination);
    micActive = true;
    isMuted = false;
    setNotice('');
    return true;
  }

  function flushPendingTexts() {
    if (!ws || ws.readyState !== WebSocket.OPEN || !wsReady) return;
    while (pendingTexts.length > 0) {
      const text = pendingTexts.shift();
      ws.send(JSON.stringify({ type: 'text', text }));
    }
  }

  function stopVoiceSession(keepError = false) {
    pendingTexts = [];
    wsReady = false;
    stopMicCapture();
    stopQueuedOutputAudio();

    if (ws) {
      const oldWs = ws;
      ws = null;
      oldWs.onopen = null;
      oldWs.onmessage = null;
      oldWs.onerror = null;
      oldWs.onclose = null;
      try {
        if (oldWs.readyState === WebSocket.OPEN || oldWs.readyState === WebSocket.CONNECTING) {
          oldWs.close(1000, 'User ended voice help session');
        }
      } catch {}
    }

    currentInputTurnEl = null;
    currentOutputTurnEl = null;
    currentInputText = '';
    currentOutputText = '';
    if (!keepError) {
      setError('');
      setStatus('idle', 'Press Start Voice Guide to speak live, or tap any topic below.');
    }
  }

  async function startVoiceSession({ enableMic = true } = {}) {
    setError('');
    ensureOutputAudioContext();

    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
      if (enableMic && !micActive) {
        await startMicCapture();
        if (wsReady) {
          setStatus(
            activeOutputSources.size > 0 ? 'speaking' : 'listening',
            micActive
              ? 'Listening... ask anything about SSJ HoloMotion.'
              : 'Voice Guide connected. Tap a topic or type below.'
          );
        }
      }
      return;
    }

    setStatus('connecting', 'Connecting to Gemini Live Voice Guide...');

    if (enableMic) {
      await startMicCapture();
    }

    const socket = new WebSocket(buildLiveHelpWsUrl());
    ws = socket;
    wsReady = false;

    socket.onmessage = (event) => {
      if (ws !== socket) return;
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      if (msg.type === 'ready') {
        wsReady = true;
        setError('');
        setStatus(
          'listening',
          micActive && !isMuted
            ? 'Listening... ask how to use Point, Pinch, Fist, Air Clutch, or cameras.'
            : 'Voice Guide ready — type or tap any topic below to hear the guide.'
        );
        flushPendingTexts();
        return;
      }

      if (msg.type === 'audio' && msg.data) {
        playPcm24kChunk(msg.data);
        return;
      }

      if (msg.type === 'input_transcript' && msg.text) {
        updateInputTranscript(msg.text);
        return;
      }

      if (msg.type === 'output_transcript' && msg.text) {
        updateOutputTranscript(msg.text);
        return;
      }

      if (msg.type === 'interrupted') {
        stopQueuedOutputAudio();
        currentOutputTurnEl = null;
        currentOutputText = '';
        return;
      }

      if (msg.type === 'turn_complete') {
        currentInputTurnEl = null;
        currentOutputTurnEl = null;
        currentInputText = '';
        currentOutputText = '';
        return;
      }

      if (msg.type === 'error') {
        setError(msg.message || 'Gemini Live API returned an error.');
        setStatus('error', 'Unable to connect to the AI Voice Guide.');
        stopVoiceSession(true);
        return;
      }

      if (msg.type === 'session_closed') {
        if (sessionState !== 'error' && sessionState !== 'idle') {
          setStatus('idle', 'Voice session ended. Press Start Voice Guide to reconnect.');
          stopVoiceSession(false);
        }
      }
    };

    socket.onerror = () => {
      if (ws !== socket) return;
      setError('WebSocket connection to /api/help/live failed. Make sure the server is running.');
      setStatus('error', 'Voice Guide connection failed.');
    };

    socket.onclose = (ev) => {
      if (ws !== socket) return;
      const hadError = sessionState === 'error';
      if (!hadError && ev.code !== 1000 && ev.code !== 1005) {
        setError(ev.reason || 'Voice connection closed unexpectedly.');
        setStatus('error', 'Voice Guide disconnected.');
        stopVoiceSession(true);
      } else if (!hadError && sessionState !== 'idle') {
        stopVoiceSession(false);
      }
    };
  }

  async function sendUserTextQuestion(promptText, displayLabel = null) {
    const clean = String(promptText || '').trim();
    if (!clean) return;
    setError('');
    currentInputTurnEl = null;
    currentInputText = '';
    currentOutputTurnEl = null;
    currentOutputText = '';
    appendMessageBubble('user', displayLabel || clean);
    pendingTexts.push(clean);

    if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
      await startVoiceSession({ enableMic: false });
    } else if (wsReady) {
      flushPendingTexts();
    }
  }

  function openModal() {
    isOpen = true;
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('is-open');
    if (sessionState === 'connecting' || sessionState === 'listening' || sessionState === 'speaking') {
      startVisualizerLoop();
    } else {
      applyRestingEqBars();
    }
    if (typeof options.onOpen === 'function') options.onOpen();
  }

  function closeModal() {
    isOpen = false;
    stopVoiceSession(false);
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('is-open');
    stopVisualizerLoop();
    if (typeof options.onClose === 'function') options.onClose();
  }

  if (btnToggleVoice) {
    btnToggleVoice.addEventListener('click', () => {
      if (sessionState === 'connecting' || sessionState === 'listening' || sessionState === 'speaking') {
        stopVoiceSession(false);
      } else {
        startVoiceSession({ enableMic: true });
      }
    });
  }

  if (btnToggleMute) {
    btnToggleMute.addEventListener('click', () => {
      if (!micActive) return;
      isMuted = !isMuted;
      setStatus(
        sessionState === 'speaking' ? 'speaking' : 'listening',
        isMuted
          ? 'Microphone muted. Tap Unmute to speak again.'
          : 'Listening... ask anything about SSJ HoloMotion.'
      );
    });
  }

  if (form && textInput) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = textInput.value.trim();
      if (!val) return;
      textInput.value = '';
      sendUserTextQuestion(val);
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (isOpen && e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    }
  });

  setStatus('idle', 'Press Start Voice Guide to speak live, or tap any topic below.');

  return {
    open: openModal,
    close: closeModal,
    startVoice: () => startVoiceSession({ enableMic: true }),
    stopVoice: () => stopVoiceSession(false),
    askText: sendUserTextQuestion,
    isOpen: () => isOpen,
  };
}
