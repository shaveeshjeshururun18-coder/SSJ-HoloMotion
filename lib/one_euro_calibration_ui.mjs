/**
 * SSJ HoloMotion — Precision Sensitivity & 1€ Jitter Filter Settings UI Controller
 *
 * Mounts into #settings-one-euro-calibration in both Desktop and Mobile builds.
 * Provides paired precision range sliders, fine numerical <input type="number">
 * fields, -/+ single-step nudge buttons, 1€ preset chips, a live SVG cutoff
 * response curve, localStorage persistence, and bidirectional sync with the
 * main panel sensitivity slider, live browser tracker, and backend API.
 */

import {
  CALIBRATION_STORAGE_KEY,
  DEFAULT_CALIBRATION,
  ONE_EURO_LIMITS,
  ONE_EURO_PARAM_KEYS,
  ONE_EURO_PRESETS,
  clampCalibrationParam,
  computeFilterResponseSummary,
  detectActivePreset,
  formatCalibrationParam,
  normalizeCalibrationConfig,
  nudgeCalibrationParam,
} from './one_euro_calibration.mjs';

function loadStoredCalibration(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return normalizeCalibrationConfig(parsed);
  } catch {
    return null;
  }
}

function saveStoredCalibration(storageKey, config) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(config));
  } catch {
    // ignore storage quota / private mode
  }
}

function renderControlRowMarkup(key) {
  const spec = ONE_EURO_LIMITS[key];
  const unitBadge = spec.unit
    ? `<span class="text-[10px] font-mono font-bold text-ink/65 dark:text-gray-400 select-none shrink-0">${spec.unit}</span>`
    : '';
  return `
    <div class="rounded-xl border border-ink/20 dark:border-white/15 bg-white/85 dark:bg-ink/75 p-2.5 sm:p-3 space-y-2" data-cal-row="${key}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="min-w-0">
          <label for="cal-num-${key}" class="font-bold text-xs text-ink dark:text-white block leading-tight">${spec.label}</label>
          <span class="text-[10px] text-ink/60 dark:text-gray-400 block leading-snug mt-0.5">${spec.hint}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button
            type="button"
            data-cal-nudge="${key}"
            data-delta="-1"
            aria-label="Decrease ${spec.shortLabel} by ${spec.step}"
            class="w-7 h-7 rounded-lg border border-ink/50 dark:border-white/25 bg-cream dark:bg-darkCard hover:bg-neon dark:hover:bg-neon hover:text-ink dark:hover:text-ink text-ink dark:text-white font-mono font-black text-sm flex items-center justify-center cursor-pointer transition-colors"
          >−</button>
          <div class="flex items-center gap-1 bg-cream dark:bg-darkCard border border-ink/60 dark:border-white/25 rounded-lg px-2 py-0.5 focus-within:ring-2 focus-within:ring-neon">
            <input
              id="cal-num-${key}"
              data-cal-number="${key}"
              type="number"
              inputmode="decimal"
              min="${spec.min}"
              max="${spec.max}"
              step="${spec.step}"
              value="${formatCalibrationParam(key, spec.default)}"
              aria-label="${spec.label} numerical value"
              class="w-16 bg-transparent font-mono font-black text-xs text-right text-purple-800 dark:text-neon focus:outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            ${unitBadge}
          </div>
          <button
            type="button"
            data-cal-nudge="${key}"
            data-delta="1"
            aria-label="Increase ${spec.shortLabel} by ${spec.step}"
            class="w-7 h-7 rounded-lg border border-ink/50 dark:border-white/25 bg-cream dark:bg-darkCard hover:bg-neon dark:hover:bg-neon hover:text-ink dark:hover:text-ink text-ink dark:text-white font-mono font-black text-sm flex items-center justify-center cursor-pointer transition-colors"
          >+</button>
        </div>
      </div>
      <div class="space-y-1">
        <input
          id="cal-range-${key}"
          data-cal-range="${key}"
          type="range"
          min="${spec.min}"
          max="${spec.max}"
          step="${spec.step}"
          value="${formatCalibrationParam(key, spec.default)}"
          aria-label="${spec.label} precision slider"
          class="w-full h-2 accent-neon cursor-pointer"
        />
        <div class="flex justify-between text-[10px] font-mono text-ink/50 dark:text-gray-400">
          <span>${formatCalibrationParam(key, spec.min, { includeUnit: true })}</span>
          <span>Default: ${formatCalibrationParam(key, spec.default, { includeUnit: true })}</span>
          <span>${formatCalibrationParam(key, spec.max, { includeUnit: true })}</span>
        </div>
      </div>
    </div>
  `;
}

function buildCurveSvg(summary) {
  const w = 260;
  const h = 68;
  const padL = 8;
  const padR = 8;
  const padT = 8;
  const padB = 10;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const coords = summary.curvePoints.map((pt) => {
    const x = padL + pt.normX * plotW;
    const y = padT + (1 - pt.normY) * plotH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePoints = coords.join(' ');
  const areaPoints = `${padL},${padT + plotH} ${linePoints} ${padL + plotW},${padT + plotH}`;
  const startPt = coords[0] ? coords[0].split(',') : [padL, padT + plotH];
  const endPt = coords[coords.length - 1] ? coords[coords.length - 1].split(',') : [padL + plotW, padT];

  return `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-16 overflow-visible" role="img" aria-label="1-Euro cutoff frequency response curve">
      <defs>
        <linearGradient id="one-euro-curve-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C8FF00" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#C8FF00" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="rgba(255,255,255,0.18)" stroke-width="1" />
      <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${padL + plotW}" y2="${padT + plotH * 0.5}" stroke="rgba(255,255,255,0.10)" stroke-dasharray="3 3" stroke-width="1" />
      <polygon points="${areaPoints}" fill="url(#one-euro-curve-fill)" />
      <polyline points="${linePoints}" fill="none" stroke="#C8FF00" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${startPt[0]}" cy="${startPt[1]}" r="3.2" fill="#00FFC8" stroke="#110926" stroke-width="1.2" />
      <circle cx="${endPt[0]}" cy="${endPt[1]}" r="3.2" fill="#C8FF00" stroke="#110926" stroke-width="1.2" />
    </svg>
  `;
}

export function mountPrecisionCalibrationUI({
  containerId = 'settings-one-euro-calibration',
  storageKey = CALIBRATION_STORAGE_KEY,
  initialConfig = null,
  onChange = null,
} = {}) {
  const container = document.getElementById(containerId);
  if (!container) return null;

  let config = normalizeCalibrationConfig(
    loadStoredCalibration(storageKey) || initialConfig || DEFAULT_CALIBRATION
  );

  const presetsHtml = Object.values(ONE_EURO_PRESETS)
    .map(
      (p) => `
        <button
          type="button"
          data-cal-preset="${p.id}"
          title="${p.desc}"
          class="px-2.5 py-1.5 rounded-lg border border-ink font-bold text-[11px] cursor-pointer transition-all bg-white dark:bg-ink text-ink dark:text-white hover:bg-neon dark:hover:bg-neon hover:text-ink dark:hover:text-ink"
        >${p.label}</button>
      `
    )
    .join('');

  container.innerHTML = `
    <div class="space-y-3" data-testid="one-euro-calibration-panel">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="font-display font-black text-xs uppercase tracking-wider text-ink dark:text-white block">
            Gesture Sensitivity &amp; 1€ Jitter Filter
          </span>
          <span class="text-[11px] text-ink/65 dark:text-gray-400">
            Fine-grained numerical control for rest stability &amp; fast-sweep lag
          </span>
        </div>
        <span
          id="cal-profile-badge"
          data-testid="cal-profile-badge"
          class="font-mono font-black text-[10px] uppercase px-2.5 py-1 rounded-md border border-ink bg-neon text-ink"
        >Balanced 1€</span>
      </div>

      <!-- Preset Selector Strip -->
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="1-Euro filter presets">
        ${presetsHtml}
        <button
          type="button"
          id="cal-reset-btn"
          data-cal-reset
          class="ml-auto px-2.5 py-1.5 rounded-lg border border-ink/50 dark:border-white/25 bg-cream dark:bg-darkCard hover:bg-rose-500 hover:text-white text-ink dark:text-gray-200 font-bold text-[11px] cursor-pointer transition-colors"
        >↺ Reset</button>
      </div>

      <!-- Live 1€ Adaptive Cutoff Curve Telemetry Card -->
      <div class="rounded-xl border-2 border-ink bg-[#120928] text-white p-3 space-y-1.5">
        <div class="flex items-center justify-between text-[10px] font-mono">
          <span class="text-lilac font-bold uppercase tracking-wider">1€ Adaptive Cutoff Response</span>
          <span id="cal-curve-metrics" class="text-neon font-bold tabular-nums">Rest 1.40 Hz → Sweep 16.7 Hz</span>
        </div>
        <div id="cal-curve-svg-host" class="w-full"></div>
        <div class="grid grid-cols-3 gap-2 pt-1 border-t border-white/10 text-[10px] font-mono">
          <div>
            <span class="text-gray-400 block">JITTER DAMPING</span>
            <span id="cal-metric-damping" class="text-emerald-300 font-black tabular-nums">70%</span>
          </div>
          <div>
            <span class="text-gray-400 block">SWEEP RESPONSE</span>
            <span id="cal-metric-response" class="text-neon font-black tabular-nums">35%</span>
          </div>
          <div>
            <span class="text-gray-400 block">DEADZONE @1080p</span>
            <span id="cal-metric-deadzone" class="text-lilac font-black tabular-nums">0.97 px</span>
          </div>
        </div>
      </div>

      <!-- Precision Numerical Input Sliders -->
      <div class="space-y-2.5">
        ${ONE_EURO_PARAM_KEYS.map(renderControlRowMarkup).join('')}
      </div>
    </div>
  `;

  function renderUI({ skipFocusedNumber = false } = {}) {
    const activePreset = detectActivePreset(config);
    const summary = computeFilterResponseSummary(config);

    const profileBadge = container.querySelector('#cal-profile-badge');
    if (profileBadge) {
      profileBadge.textContent =
        activePreset !== 'custom' && ONE_EURO_PRESETS[activePreset]
          ? ONE_EURO_PRESETS[activePreset].label
          : `${summary.profileLabel} · Custom`;
    }

    container.querySelectorAll('[data-cal-preset]').forEach((btn) => {
      const id = btn.getAttribute('data-cal-preset');
      const isSelected = id === activePreset;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.className = isSelected
        ? 'px-2.5 py-1.5 rounded-lg border-2 border-ink font-black text-[11px] cursor-pointer transition-all bg-neon text-ink shadow-sm'
        : 'px-2.5 py-1.5 rounded-lg border border-ink font-bold text-[11px] cursor-pointer transition-all bg-white dark:bg-ink text-ink dark:text-white hover:bg-neon dark:hover:bg-neon hover:text-ink dark:hover:text-ink';
    });

    const curveHost = container.querySelector('#cal-curve-svg-host');
    if (curveHost) curveHost.innerHTML = buildCurveSvg(summary);

    const metricsEl = container.querySelector('#cal-curve-metrics');
    if (metricsEl) {
      metricsEl.textContent = `Rest ${summary.restCutoffHz.toFixed(2)} Hz → Sweep ${summary.fastSweepCutoffHz.toFixed(1)} Hz`;
    }
    const dampEl = container.querySelector('#cal-metric-damping');
    if (dampEl) dampEl.textContent = `${summary.jitterDampingPct}%`;
    const respEl = container.querySelector('#cal-metric-response');
    if (respEl) respEl.textContent = `${summary.responsivenessPct}%`;
    const dzEl = container.querySelector('#cal-metric-deadzone');
    if (dzEl) dzEl.textContent = `${summary.deadzonePx1080.toFixed(2)} px`;

    for (const key of ONE_EURO_PARAM_KEYS) {
      const formatted = formatCalibrationParam(key, config[key]);
      const rangeEl = container.querySelector(`[data-cal-range="${key}"]`);
      const numEl = container.querySelector(`[data-cal-number="${key}"]`);
      if (rangeEl && rangeEl.value !== formatted) {
        rangeEl.value = formatted;
      }
      if (numEl && !(skipFocusedNumber && document.activeElement === numEl)) {
        numEl.value = formatted;
      }
    }
  }

  function commit(nextConfig, { emit = true, persist = true, skipFocusedNumber = false } = {}) {
    config = normalizeCalibrationConfig(nextConfig);
    if (persist) saveStoredCalibration(storageKey, config);
    renderUI({ skipFocusedNumber });
    if (emit && typeof onChange === 'function') {
      onChange({ ...config }, computeFilterResponseSummary(config));
    }
  }

  // Range sliders -> live precision update
  container.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    const rangeKey = target.getAttribute('data-cal-range');
    if (rangeKey && ONE_EURO_LIMITS[rangeKey]) {
      commit({ ...config, [rangeKey]: clampCalibrationParam(rangeKey, target.value) });
      return;
    }

    const numKey = target.getAttribute('data-cal-number');
    if (numKey && ONE_EURO_LIMITS[numKey]) {
      const parsed = Number.parseFloat(target.value);
      if (Number.isFinite(parsed)) {
        const spec = ONE_EURO_LIMITS[numKey];
        if (parsed >= spec.min && parsed <= spec.max) {
          commit(
            { ...config, [numKey]: clampCalibrationParam(numKey, parsed) },
            { skipFocusedNumber: true }
          );
        }
      }
    }
  });

  // Number input commit / blur clamping (restores formatted value if out of range or blank)
  container.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const numKey = target.getAttribute('data-cal-number');
    if (numKey && ONE_EURO_LIMITS[numKey]) {
      commit({ ...config, [numKey]: clampCalibrationParam(numKey, target.value) });
    }
  });

  // Preset buttons, Reset button, and -/+ fine-step nudge buttons
  container.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button') : null;
    if (!btn) return;

    const presetId = btn.getAttribute('data-cal-preset');
    if (presetId && ONE_EURO_PRESETS[presetId]) {
      commit(ONE_EURO_PRESETS[presetId]);
      return;
    }

    if (btn.hasAttribute('data-cal-reset')) {
      commit(DEFAULT_CALIBRATION);
      return;
    }

    const nudgeKey = btn.getAttribute('data-cal-nudge');
    if (nudgeKey && ONE_EURO_LIMITS[nudgeKey]) {
      const delta = Number.parseInt(btn.getAttribute('data-delta') || '0', 10);
      const nextVal = nudgeCalibrationParam(nudgeKey, config[nudgeKey], delta);
      commit({ ...config, [nudgeKey]: nextVal });
    }
  });

  // Initial render & initial sync out to host page
  renderUI();
  if (typeof onChange === 'function') {
    onChange({ ...config }, computeFilterResponseSummary(config));
  }

  return {
    getConfig: () => ({ ...config }),
    setParam(key, value, { emit = false, persist = true } = {}) {
      if (!ONE_EURO_LIMITS[key]) return;
      commit(
        { ...config, [key]: clampCalibrationParam(key, value) },
        { emit, persist }
      );
    },
    setConfig(partial, { emit = false, persist = true } = {}) {
      commit({ ...config, ...(partial || {}) }, { emit, persist });
    },
    applyPreset(presetId) {
      if (ONE_EURO_PRESETS[presetId]) {
        commit(ONE_EURO_PRESETS[presetId]);
      }
    },
    reset() {
      commit(DEFAULT_CALIBRATION);
    },
  };
}
