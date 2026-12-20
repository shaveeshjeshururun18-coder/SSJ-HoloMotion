import {
  stepSpring,
  resolveMotionProfile,
  computeCardTilt,
  computeCardParallaxLayers,
  computeMagneticOffset,
  computeScrollMetrics,
  tokenizeRevealText,
  buildStaggerDelays,
  interpolateCounterValue,
  computeCircularRevealRadius,
} from './motion_engine.mjs';
import {
  buildAnimatedCheckmarkSvg,
  buildActionPulseGlyph,
  buildButtonFeedbackMarkup,
  resolveButtonFeedbackDuration,
  resolveFeedbackAnimationConfig,
} from './action_feedback.mjs';

const SPRING_FAST = { stiffness: 260, damping: 24, mass: 1, precision: 0.02 };
const SPRING_SOFT = { stiffness: 150, damping: 22, mass: 1, precision: 0.02 };
const SPRING_TILT = { stiffness: 210, damping: 20, mass: 1, precision: 0.015 };

function createMotionRuntime() {
  const prefersReducedMq = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const coarsePointerMq = window.matchMedia
    ? window.matchMedia('(pointer: coarse)')
    : null;

  let profile = computeCurrentProfile();
  let entrancePlayed = false;
  let rafId = null;
  let lastFrameMs = 0;
  let scrollObserver = null;
  let headerPinned = false;

  // Spring-tracked scroll progress & parallax
  const scrollState = {
    y: { value: window.scrollY || 0, velocity: 0, settled: true },
    targetY: window.scrollY || 0,
  };

  // Active magnetic buttons and 3D tilt cards (Map<HTMLElement, springRecord>)
  const magneticMap = new Map();
  const tiltMap = new Map();
  const activeSprings = new Set();

  // Dynamic numeric counters cache
  const counterAnimations = new Map();

  function computeCurrentProfile() {
    return resolveMotionProfile({
      reducedMotion: Boolean(prefersReducedMq && prefersReducedMq.matches),
      viewportWidth: window.innerWidth || 1440,
      isCoarsePointer: Boolean(coarsePointerMq && coarsePointerMq.matches),
      hardwareConcurrency: navigator.hardwareConcurrency || 8,
    });
  }

  function applyProfileAttributes() {
    document.documentElement.setAttribute('data-motion-tier', profile.tier);
  }

  function wakePhysicsLoop() {
    if (rafId !== null || document.hidden) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(tickPhysics);
  }

  function tickPhysics(nowMs) {
    rafId = null;
    if (document.hidden) return;

    const dtSec = Math.min(0.05, Math.max(0.004, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    let needsNextFrame = false;

    // 1. Smooth scroll parallax spring
    if (!scrollState.y.settled) {
      scrollState.y = stepSpring(scrollState.y, scrollState.targetY, SPRING_SOFT, dtSec);
      applyScrollVisuals(scrollState.y.value);
      if (!scrollState.y.settled) needsNextFrame = true;
    }

    // 3. Magnetic button springs
    magneticMap.forEach((rec, el) => {
      if (!el.isConnected) {
        magneticMap.delete(el);
        return;
      }
      if (rec.dx.settled && rec.dy.settled && rec.targetDx === 0 && rec.targetDy === 0) {
        return;
      }
      rec.dx = stepSpring(rec.dx, rec.targetDx, SPRING_FAST, dtSec);
      rec.dy = stepSpring(rec.dy, rec.targetDy, SPRING_FAST, dtSec);
      el.style.setProperty('--mag-x', `${rec.dx.value.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${rec.dy.value.toFixed(2)}px`);
      if (!rec.dx.settled || !rec.dy.settled) {
        needsNextFrame = true;
      } else if (rec.targetDx === 0 && rec.targetDy === 0) {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      }
    });

    // 4. 3D tilt card springs
    tiltMap.forEach((rec, el) => {
      if (!el.isConnected) {
        tiltMap.delete(el);
        return;
      }
      if (
        rec.rx.settled &&
        rec.ry.settled &&
        rec.scale.settled &&
        rec.targetRx === 0 &&
        rec.targetRy === 0 &&
        rec.targetScale === 1
      ) {
        return;
      }
      rec.rx = stepSpring(rec.rx, rec.targetRx, SPRING_TILT, dtSec);
      rec.ry = stepSpring(rec.ry, rec.targetRy, SPRING_TILT, dtSec);
      rec.scale = stepSpring(rec.scale, rec.targetScale, SPRING_TILT, dtSec);

      el.style.setProperty('--tilt-rx', `${rec.rx.value.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${rec.ry.value.toFixed(2)}deg`);
      el.style.setProperty('--tilt-scale', rec.scale.value.toFixed(4));

      if (!rec.rx.settled || !rec.ry.settled || !rec.scale.settled) {
        needsNextFrame = true;
      } else if (rec.targetRx === 0 && rec.targetRy === 0) {
        el.style.setProperty('--tilt-rx', '0deg');
        el.style.setProperty('--tilt-ry', '0deg');
        el.style.setProperty('--tilt-scale', '1');
      }
    });

    // 5. Dynamic number counters
    counterAnimations.forEach((anim, el) => {
      const elapsed = nowMs - anim.startMs;
      const progress = Math.min(1, elapsed / anim.durationMs);
      const val = interpolateCounterValue(anim.from, anim.to, progress, anim.decimals);
      el.textContent = anim.format(val);
      if (progress < 1) {
        needsNextFrame = true;
      } else {
        el.textContent = anim.format(anim.to);
        counterAnimations.delete(el);
      }
    });

    if (needsNextFrame || activeSprings.size > 0) {
      rafId = requestAnimationFrame(tickPhysics);
    }
  }

  // ==================== 1 & 4. TEXT CLIP REVEAL & ENTRANCE ====================
  function prepareTextReveal(el) {
    if (!el || el.dataset.textSplitDone === '1') return;
    const raw = el.textContent.trim();
    if (!raw) return;
    const mode = el.getAttribute('data-text-reveal') === 'char' ? 'char' : 'word';
    const baseDelay = Number(el.getAttribute('data-text-delay') || 60);
    const stepMs = profile.tier === 'reduced' ? 0 : (mode === 'char' ? 22 : 44);
    const tokens = tokenizeRevealText(raw, { mode, baseDelayMs: baseDelay, stepMs, maxDelayMs: 560 });

    el.setAttribute('aria-label', raw);
    el.dataset.textSplitDone = '1';
    el.textContent = '';

    tokens.forEach((item, idx) => {
      if (mode === 'char' && item.isSpace) {
        el.appendChild(document.createTextNode(' '));
        return;
      }
      const mask = document.createElement('span');
      mask.className = 'motion-clip-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'motion-clip-token';
      inner.style.setProperty('--token-delay', `${item.delayMs}ms`);
      inner.textContent = item.token;
      mask.appendChild(inner);
      el.appendChild(mask);

      if (mode === 'word' && idx < tokens.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
    });
  }

  function triggerEntrance() {
    if (entrancePlayed) return;
    entrancePlayed = true;
    document.documentElement.classList.remove('motion-awaiting-entrance');
    document.documentElement.classList.add('motion-entered');
    document.documentElement.setAttribute('data-motion-ready', 'true');

    // Reveal split text elements immediately in viewport
    document.querySelectorAll('[data-text-reveal]').forEach((el) => {
      prepareTextReveal(el);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15 || !profile.enableScrollReveal) {
        el.classList.add('is-revealed');
      }
    });

    // Stagger entrance elements
    const enterNodes = Array.from(document.querySelectorAll('[data-motion-enter]'));
    const delays = buildStaggerDelays(enterNodes.length, 30, profile.staggerStepMs || 45, 580);
    enterNodes.forEach((el, idx) => {
      const explicitDelay = el.getAttribute('data-enter-delay');
      const delay = explicitDelay !== null ? Number(explicitDelay) : delays[idx];
      el.style.setProperty('--enter-delay', `${profile.enableEntrance ? delay : 0}ms`);
      el.classList.add('is-entered');
    });

    // Kick off intro dynamic counters
    animateInitialCounters();
    applyScrollVisuals(window.scrollY || 0);
  }

  function animateInitialCounters() {
    if (!profile.enableEntrance) return;
    const fpsEl = document.getElementById('telemetry-fps');
    if (fpsEl && /FPS:\s*([\d.]+)/.test(fpsEl.textContent || '')) {
      const target = Number.parseFloat(RegExp.$1) || 60.0;
      animateCounter(fpsEl, 0, target, {
        durationMs: 780,
        decimals: 1,
        format: (v) => `FPS: ${v.toFixed(1)}`,
      });
    }
  }

  function animateCounter(el, from, to, { durationMs = 520, decimals = 0, format = (v) => String(v) } = {}) {
    if (!el) return;
    if (!profile.enableEntrance || durationMs <= 0) {
      el.textContent = format(to);
      return;
    }
    counterAnimations.set(el, {
      from,
      to,
      decimals,
      durationMs,
      format,
      startMs: performance.now(),
    });
    wakePhysicsLoop();
  }

  // ==================== 2. SCROLL PARALLAX, PROGRESS & REVEALS ====================
  function applyScrollVisuals(currentScrollY) {
    const docEl = document.documentElement;
    const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
    const metrics = computeScrollMetrics(
      currentScrollY,
      maxScroll,
      profile.enableParallax ? profile.parallaxFactor : 0,
      [0.10, -0.18, 0.24]
    );

    const progressBar = document.getElementById('motion-scroll-progress');
    if (progressBar) {
      progressBar.style.transform = `scaleX(${metrics.progress.toFixed(4)})`;
    }

    const header = document.querySelector('header');
    if (header) {
      if (!headerPinned && currentScrollY > 56) headerPinned = true;
      else if (headerPinned && currentScrollY < 16) headerPinned = false;
      header.classList.toggle('is-scrolled', headerPinned);
    }

    docEl.style.setProperty('--scroll-progress', metrics.progress.toFixed(4));
    docEl.style.setProperty('--scroll-hue', `${metrics.bgHueDeg}deg`);

    // Multi-layer depth parallax orbs/grids
    const parallaxLayers = document.querySelectorAll('[data-parallax-layer]');
    parallaxLayers.forEach((layer, idx) => {
      const offset = metrics.layerOffsets[idx % metrics.layerOffsets.length] || 0;
      const rot = (metrics.progress * (idx % 2 === 0 ? 12 : -10) * profile.parallaxFactor).toFixed(2);
      layer.style.transform = `translate3d(0, ${offset}px, 0) rotate(${rot}deg)`;
    });

    // Subtle scroll-linked scale/reposition on hero camera viewport frame
    if (profile.enableParallax) {
      const stage = document.getElementById('camera-display-box');
      if (stage) {
        const settledScroll = currentScrollY > 48 ? currentScrollY - 48 : 0;
        const lift = Math.min(14, settledScroll * 0.025 * profile.parallaxFactor);
        const subtleScale = 1 - Math.min(0.018, metrics.progress * 0.022 * profile.parallaxFactor);
        stage.style.setProperty('--scroll-stage-y', `${lift.toFixed(2)}px`);
        stage.style.setProperty('--scroll-stage-scale', subtleScale.toFixed(4));
      }
    }
  }

  function setupScrollObserver() {
    if (scrollObserver) scrollObserver.disconnect();
    if (!profile.enableScrollReveal || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('[data-scroll-reveal], [data-text-reveal]').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    observeRevealTargets();
  }

  function observeRevealTargets() {
    const targets = document.querySelectorAll('[data-scroll-reveal]:not(.is-revealed), [data-text-reveal]:not(.is-revealed)');
    targets.forEach((el) => {
      if (el.hasAttribute('data-text-reveal')) {
        prepareTextReveal(el);
      }
      if (!profile.enableScrollReveal || !scrollObserver) {
        el.classList.add('is-revealed');
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add('is-revealed');
      } else {
        scrollObserver.observe(el);
      }
    });
  }

  // ==================== 3 & 5. MAGNETIC BUTTONS & 3D TILT CARDS ====================
  function magneticRestRect(el) {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const magX = Number.parseFloat(style.getPropertyValue('--mag-x')) || 0;
    const magY = Number.parseFloat(style.getPropertyValue('--mag-y')) || 0;
    const scale = Number.parseFloat(style.getPropertyValue('--mag-scale')) || 1;
    const safeScale = scale > 0.2 ? scale : 1;
    const width = rect.width / safeScale;
    const height = rect.height / safeScale;
    const cx = rect.left + rect.width * 0.5 - magX;
    const cy = rect.top + rect.height * 0.5 - magY;
    return {
      left: cx - width * 0.5,
      top: cy - height * 0.5,
      width,
      height,
    };
  }

  function bindMagneticElement(el) {
    if (!el || el.dataset.magneticBound === '1') return;
    if (el.closest('header')) {
      el.dataset.magneticBound = 'header-locked';
      return;
    }
    el.dataset.magneticBound = '1';
    el.classList.add('motion-magnetic');

    const rec = {
      dx: { value: 0, velocity: 0, settled: true },
      dy: { value: 0, velocity: 0, settled: true },
      targetDx: 0,
      targetDy: 0,
    };
    magneticMap.set(el, rec);

    el.addEventListener('pointermove', (e) => {
      if (!profile.enableMagnetic || e.pointerType === 'touch') return;
      const rect = magneticRestRect(el);
      const offset = computeMagneticOffset(e.clientX, e.clientY, rect, profile.magneticStrength, 8, 2.5);
      rec.targetDx = offset.dx;
      rec.targetDy = offset.dy;
      rec.dx.settled = false;
      rec.dy.settled = false;
      const relX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const relY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      el.style.setProperty('--mx', `${relX.toFixed(1)}%`);
      el.style.setProperty('--my', `${relY.toFixed(1)}%`);
      wakePhysicsLoop();
    });

    el.addEventListener('pointerleave', () => {
      rec.targetDx = 0;
      rec.targetDy = 0;
      rec.dx.settled = false;
      rec.dy.settled = false;
      wakePhysicsLoop();
    });
  }

  function bindTiltCard(el) {
    if (!el || el.dataset.tiltBound === '1') return;
    el.dataset.tiltBound = '1';
    el.classList.add('motion-tilt-card');

    const rec = {
      rx: { value: 0, velocity: 0, settled: true },
      ry: { value: 0, velocity: 0, settled: true },
      scale: { value: 1, velocity: 0, settled: true },
      targetRx: 0,
      targetRy: 0,
      targetScale: 1,
    };
    tiltMap.set(el, rec);

    el.addEventListener('pointermove', (e) => {
      if (!profile.enableTilt3D || e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
      const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
      const maxDeg = Number(el.getAttribute('data-tilt-max') || profile.tiltMaxDeg);
      const tilt = computeCardTilt(relX, relY, Math.min(maxDeg, profile.tiltMaxDeg), 1.024);
      const layers = computeCardParallaxLayers(relX, relY, profile.tier === 'full' ? 1 : 0.78);

      rec.targetRx = tilt.rotateX;
      rec.targetRy = tilt.rotateY;
      rec.targetScale = tilt.scale;
      rec.rx.settled = false;
      rec.ry.settled = false;
      rec.scale.settled = false;

      el.style.setProperty('--gx', `${tilt.glareX}%`);
      el.style.setProperty('--gy', `${tilt.glareY}%`);
      el.style.setProperty('--glare-op', String(tilt.glareOpacity));
      el.style.setProperty('--icon-px', `${layers.iconX}px`);
      el.style.setProperty('--icon-py', `${layers.iconY}px`);
      el.style.setProperty('--icon-rot', `${layers.iconRotate}deg`);
      el.style.setProperty('--shadow-x', `${layers.shadowX}px`);
      el.style.setProperty('--shadow-y', `${layers.shadowY}px`);
      wakePhysicsLoop();
    });

    el.addEventListener('pointerenter', () => {
      if (!profile.enableTilt3D) return;
      el.classList.add('is-tilting');
      el.classList.remove('is-sheen-active');
      void el.offsetWidth;
      el.classList.add('is-sheen-active');
    });

    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-tilting', 'is-sheen-active');
      rec.targetRx = 0;
      rec.targetRy = 0;
      rec.targetScale = 1;
      rec.rx.settled = false;
      rec.ry.settled = false;
      rec.scale.settled = false;
      el.style.setProperty('--glare-op', '0');
      el.style.setProperty('--icon-px', '0px');
      el.style.setProperty('--icon-py', '0px');
      el.style.setProperty('--icon-rot', '0deg');
      el.style.setProperty('--shadow-x', '0px');
      el.style.setProperty('--shadow-y', '16px');
      wakePhysicsLoop();
    });
  }

  // ==================== 6. CIRCULAR THEME MORPH & PAGE TRANSITIONS ====================
  function triggerThemeTransition(originEl, accentColor = '#a855f7') {
    const ripple = document.getElementById('motion-theme-ripple');
    if (!ripple || !profile.enableThemeRipple) return;

    let ox = window.innerWidth - 140;
    let oy = 32;
    if (originEl && typeof originEl.getBoundingClientRect === 'function') {
      const r = originEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        ox = r.left + r.width * 0.5;
        oy = r.top + r.height * 0.5;
      }
    }
    const radius = computeCircularRevealRadius(ox, oy, window.innerWidth, window.innerHeight);

    ripple.style.setProperty('--ripple-x', `${ox.toFixed(1)}px`);
    ripple.style.setProperty('--ripple-y', `${oy.toFixed(1)}px`);
    ripple.style.setProperty('--ripple-r', `${radius}px`);
    ripple.style.setProperty('--ripple-color', accentColor);

    ripple.classList.remove('is-animating');
    // Force reflow cleanly for re-triggering
    void ripple.offsetWidth;
    ripple.classList.add('is-animating');
    document.documentElement.setAttribute('data-theme-transition', 'active');

    clearTimeout(ripple._clearTimer);
    ripple._clearTimer = setTimeout(() => {
      ripple.classList.remove('is-animating');
      document.documentElement.removeAttribute('data-theme-transition');
    }, 680);
  }

  function animatePanelSwap(panelEl) {
    if (!panelEl || !profile.enableEntrance) return;
    panelEl.classList.remove('motion-panel-swap');
    void panelEl.offsetWidth;
    panelEl.classList.add('motion-panel-swap');
  }

  function buildCheckmarkMarkup(opts = {}) {
    const reduced = profile.tier === 'reduced' || Boolean(opts.reducedMotion);
    return buildAnimatedCheckmarkSvg({
      ...opts,
      animate: opts.animate !== undefined ? Boolean(opts.animate) && !reduced : !reduced,
    });
  }

  function renderFeedbackIcon(containerEl, opts = {}) {
    if (!containerEl) return null;
    const reduced = profile.tier === 'reduced' || Boolean(opts.reducedMotion);
    const cfg = resolveFeedbackAnimationConfig({
      tone: opts.tone || 'success',
      reducedMotion: reduced,
      forceCheckmark: Boolean(opts.forceCheckmark),
      size: opts.size || 18,
    });
    containerEl.innerHTML =
      cfg.iconKind === 'checkmark'
        ? buildAnimatedCheckmarkSvg({
            size: cfg.size,
            tone: cfg.tone,
            animate: cfg.animate,
            showHalo: opts.showHalo !== false,
            ariaLabel: opts.ariaLabel || '',
          })
        : buildActionPulseGlyph({
            tone: cfg.tone,
            animate: cfg.animate,
          });
    containerEl.setAttribute('data-feedback-kind', cfg.iconKind);
    containerEl.setAttribute('data-feedback-animated', cfg.animate ? 'true' : 'false');
    return cfg;
  }

  function pulseActionConfirm(targetEl, tone = 'success') {
    if (!targetEl || profile.tier === 'reduced') return;
    targetEl.classList.remove('ssj-action-confirm-pulse');
    targetEl.setAttribute('data-action-confirm-tone', tone);
    void targetEl.offsetWidth;
    targetEl.classList.add('ssj-action-confirm-pulse');
    clearTimeout(targetEl._ssjConfirmTimer);
    targetEl._ssjConfirmTimer = setTimeout(() => {
      targetEl.classList.remove('ssj-action-confirm-pulse');
    }, 420);
  }

  function flashButtonFeedback(btnEl, { label = 'Done', tone = 'success', durationMs = 1250, size = 15 } = {}) {
    if (!btnEl) return;
    const reduced = profile.tier === 'reduced';
    const restoreMs = resolveButtonFeedbackDuration(durationMs, reduced);

    // Preserve original HTML and measured width once so rapid clicks restore cleanly with zero width jump
    if (btnEl._ssjOrigHtml === undefined) {
      btnEl._ssjOrigHtml = btnEl.innerHTML;
      btnEl._ssjOrigMinWidth = btnEl.style.minWidth || '';
      const rect = btnEl.getBoundingClientRect();
      if (rect.width > 0) {
        btnEl.style.minWidth = `${Math.ceil(rect.width)}px`;
      }
    }

    btnEl.innerHTML = buildButtonFeedbackMarkup({
      label,
      tone,
      size,
      animate: !reduced,
    });
    btnEl.setAttribute('data-feedback-state', 'confirmed');
    btnEl.classList.add('ssj-btn-confirmed');
    pulseActionConfirm(btnEl, tone);

    clearTimeout(btnEl._ssjFeedbackRestoreTimer);
    btnEl._ssjFeedbackRestoreTimer = setTimeout(() => {
      if (btnEl._ssjOrigHtml !== undefined) {
        btnEl.innerHTML = btnEl._ssjOrigHtml;
        btnEl.style.minWidth = btnEl._ssjOrigMinWidth || '';
        delete btnEl._ssjOrigHtml;
        delete btnEl._ssjOrigMinWidth;
      }
      btnEl.removeAttribute('data-feedback-state');
      btnEl.classList.remove('ssj-btn-confirmed');
    }, restoreMs);
  }

  function setupPageTransitionLinks() {
    const meshLink = document.getElementById('btn-finger-mesh-scene');
    const veil = document.getElementById('motion-route-veil');
    if (!meshLink || !veil || meshLink.dataset.transitionBound === '1') return;
    meshLink.dataset.transitionBound = '1';

    meshLink.addEventListener('click', (e) => {
      if (!profile.enableThemeRipple || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
      const href = meshLink.getAttribute('href');
      const r = meshLink.getBoundingClientRect();
      const ox = r.left + r.width * 0.5;
      const oy = r.top + r.height * 0.5;
      const rad = computeCircularRevealRadius(ox, oy, window.innerWidth, window.innerHeight);
      veil.style.setProperty('--veil-x', `${ox.toFixed(1)}px`);
      veil.style.setProperty('--veil-y', `${oy.toFixed(1)}px`);
      veil.style.setProperty('--veil-r', `${rad}px`);
      veil.classList.add('is-active');
      setTimeout(() => {
        window.location.href = href;
      }, 280);
    });
  }

  // ==================== 7. CLICK RIPPLE MICRO-INTERACTION ====================
  function spawnClickRipple(e) {
    if (!profile.enableEntrance) return;
    const btn = e.target && e.target.closest ? e.target.closest('button, a[data-magnetic]') : null;
    if (!btn || btn.disabled) return;
    const style = window.getComputedStyle(btn);
    if (style.position === 'static') return;

    const rect = btn.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const wave = document.createElement('span');
    wave.className = 'motion-click-ripple';
    const size = Math.max(rect.width, rect.height) * 1.45;
    const x = (e.clientX ? e.clientX - rect.left : rect.width * 0.5) - size * 0.5;
    const y = (e.clientY ? e.clientY - rect.top : rect.height * 0.5) - size * 0.5;

    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 560);
  }

  function refreshDynamicTargets() {
    document.querySelectorAll('[data-magnetic]').forEach(bindMagneticElement);
    document.querySelectorAll('[data-tilt-card]').forEach(bindTiltCard);
    observeRevealTargets();
  }

  function init() {
    applyProfileAttributes();

    // Prepare split text right away so there's zero layout jump when revealing
    document.querySelectorAll('[data-text-reveal]').forEach(prepareTextReveal);

    refreshDynamicTargets();
    setupScrollObserver();
    setupPageTransitionLinks();

    // Scroll listener feeding smooth spring parallax
    window.addEventListener(
      'scroll',
      () => {
        scrollState.targetY = window.scrollY || 0;
        if (!profile.enableParallax) {
          scrollState.y.value = scrollState.targetY;
          scrollState.y.settled = true;
          applyScrollVisuals(scrollState.targetY);
          return;
        }
        scrollState.y.settled = false;
        wakePhysicsLoop();
      },
      { passive: true }
    );

    // Click ripple micro-interaction
    document.addEventListener('pointerdown', spawnClickRipple, { passive: true });

    // Responsive profile recalculation
    const handleEnvChange = () => {
      profile = computeCurrentProfile();
      applyProfileAttributes();
      setupScrollObserver();
      applyScrollVisuals(window.scrollY || 0);
    };
    window.addEventListener('resize', handleEnvChange, { passive: true });
    if (prefersReducedMq && prefersReducedMq.addEventListener) {
      prefersReducedMq.addEventListener('change', handleEnvChange);
    }

    // Coordinate initial entrance with Black Panther splash screen
    const splashEl = document.getElementById('launch-splash');
    const splashActive = splashEl && !splashEl.hidden && !splashEl.classList.contains('is-hidden');
    if (!splashActive || profile.tier === 'reduced') {
      requestAnimationFrame(() => triggerEntrance());
    } else {
      // Safety fallback in case splash auto-dismiss is delayed
      setTimeout(() => {
        if (!entrancePlayed) triggerEntrance();
      }, 4200);
    }
  }

  const api = {
    getProfile: () => ({ ...profile }),
    isEntered: () => entrancePlayed,
    triggerEntrance,
    refreshDynamicTargets,
    triggerThemeTransition,
    animatePanelSwap,
    animateCounter,
    buildCheckmarkMarkup,
    renderFeedbackIcon,
    pulseActionConfirm,
    flashButtonFeedback,
    getDebugSnapshot: () => ({
      tier: profile.tier,
      entered: entrancePlayed,
      magneticCount: magneticMap.size,
      tiltCardCount: tiltMap.size,
      scrollProgress: Number(document.documentElement.style.getPropertyValue('--scroll-progress') || 0),
    }),
  };

  window.SSJMotionEngine = api;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}

createMotionRuntime();
