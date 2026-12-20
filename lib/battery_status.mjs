/**
 * SSJ HoloMotion Mobile — Battery Status & Streaming Consumption Helpers (Pure Logic)
 * Classifies battery level/charging state, computes SVG bar fill widths, and formats
 * human-readable time remaining and streaming drain summaries.
 */

export function clampBatteryPercent(level) {
  const n = Number(level);
  if (!Number.isFinite(n)) return null;
  // Support both 0..1 Web Battery API ratios and 0..100 integer percentages
  const pct = n >= 0 && n <= 1 ? Math.round(n * 100) : Math.round(n);
  return Math.max(0, Math.min(100, pct));
}

export function classifyBatteryState(levelPct, charging = false, supported = true) {
  if (!supported || levelPct === null || levelPct === undefined || !Number.isFinite(Number(levelPct))) {
    return 'unknown';
  }
  if (charging) return 'charging';
  if (levelPct <= 15) return 'critical';
  if (levelPct <= 30) return 'warn';
  return 'ok';
}

export function computeBatteryFillWidth(levelPct, maxBarWidth = 12) {
  if (levelPct === null || levelPct === undefined || !Number.isFinite(Number(levelPct))) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(100, Number(levelPct)));
  if (clamped === 0) return 0;
  return Number(Math.max(1.2, (clamped / 100) * maxBarWidth).toFixed(2));
}

export function formatBatteryTimeRemaining(seconds) {
  const s = Number(seconds);
  if (!Number.isFinite(s) || s <= 0 || s > 7 * 86400) return null;
  const totalMin = Math.max(1, Math.round(s / 60));
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

export function formatBatterySummary({
  levelPct = null,
  charging = false,
  dischargingTime = Infinity,
  chargingTime = Infinity,
  supported = true,
  streaming = false,
  drainDelta = 0,
} = {}) {
  if (!supported || levelPct === null) {
    return {
      shortText: '--%',
      ariaLabel: 'Battery status unavailable in this browser',
      toastText: 'Battery telemetry is not exposed by this browser — monitor device power bar during streaming',
    };
  }

  const pct = Math.max(0, Math.min(100, Math.round(Number(levelPct))));
  const shortText = `${pct}%`;
  const parts = [`Battery ${pct}%`];

  if (charging) {
    const tCharge = formatBatteryTimeRemaining(chargingTime);
    parts.push(tCharge ? `Charging (${tCharge} to full)` : 'Charging');
  } else {
    const tLeft = formatBatteryTimeRemaining(dischargingTime);
    if (tLeft) parts.push(`~${tLeft} left`);
    else if (streaming) parts.push('Streaming on battery');
    else parts.push('On battery');
  }

  if (streaming && drainDelta > 0) {
    parts.push(`-${drainDelta}% this stream`);
  } else if (!charging && pct <= 20) {
    parts.push('Plug in charger soon');
  }

  return {
    shortText,
    ariaLabel: `Battery ${pct}%${charging ? ', charging' : ''}${streaming ? ', streaming active' : ''}`,
    toastText: parts.join(' · '),
  };
}
