import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  LATENCY_WINDOW_MS,
  appendLatencySample,
  buildLatencyChartSeries,
  computeLatencyWindowStats,
  formatRelativeSecondTick,
} from '../../lib/latency_history.mjs';

const SEVERITY_COLORS = {
  optimal: { stroke: '#10B981', fill: '#10B981', textDark: '#34D399', textLight: '#059669' },
  elevated: { stroke: '#F59E0B', fill: '#F59E0B', textDark: '#FBBF24', textLight: '#D97706' },
  high: { stroke: '#F43F5E', fill: '#F43F5E', textDark: '#FB7185', textLight: '#E11D48' },
  idle: { stroke: '#8B5CF6', fill: '#8B5CF6', textDark: '#C4B5FD', textLight: '#7C3AED' },
};

function detectDarkTheme() {
  if (typeof document === 'undefined') return true;
  const root = document.documentElement;
  const dataTheme = root.getAttribute('data-theme');
  if (dataTheme === 'dark') return true;
  if (dataTheme === 'light') return false;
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

function LatencyTooltip({ active, payload, isDark }) {
  if (!active || !payload || !payload.length) return null;
  const pt = payload[0]?.payload;
  if (!pt) return null;

  return (
    <div
      className={`rounded-lg border px-3 py-2 text-[11px] font-mono shadow-lg ${
        isDark
          ? 'bg-[#120b26] border-white/15 text-slate-100'
          : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="opacity-65 mb-1">
        {pt.timeLabel} · {formatRelativeSecondTick(pt.offsetSec)}
      </div>
      <div className="flex items-center justify-between gap-4 font-bold">
        <span>Smoothed</span>
        <span>{pt.latencyMs} ms</span>
      </div>
      <div className="flex items-center justify-between gap-4 opacity-75">
        <span>Instant</span>
        <span>{pt.rawLatencyMs} ms</span>
      </div>
    </div>
  );
}

export function LatencyMonitorChart() {
  const isDark = useIsDarkTheme();
  const [samples, setSamples] = useState([]);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [paused, setPaused] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);
  const [trackingActive, setTrackingActive] = useState(true);
  const [transportMode, setTransportMode] = useState('polling');
  const [studioVisible, setStudioVisible] = useState(() => {
    if (typeof document === 'undefined') return true;
    const ws = document.getElementById('studio-main-workspace');
    return ws ? !ws.classList.contains('hidden') : true;
  });
  const pausedRef = useRef(false);
  const transportModeRef = useRef('polling');
  const studioVisibleRef = useRef(true);
  const resetConfirmTimerRef = useRef(null);

  useEffect(() => {
    transportModeRef.current = transportMode;
  }, [transportMode]);

  useEffect(() => () => clearTimeout(resetConfirmTimerRef.current), []);

  useEffect(() => {
    studioVisibleRef.current = studioVisible;
  }, [studioVisible]);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return undefined;
    const ws = document.getElementById('studio-main-workspace');
    if (!ws) return undefined;
    const sync = () => setStudioVisible(!ws.classList.contains('hidden'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(ws, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const pushSample = ({ latencyMs, rawLatencyMs = null, timestampMs = Date.now(), isTrackingActive = true } = {}) => {
      setTrackingActive(Boolean(isTrackingActive));
      if (pausedRef.current) return;
      const ts = Number.isFinite(timestampMs) ? timestampMs : Date.now();
      setNowMs(ts);
      if (!isTrackingActive || !Number.isFinite(latencyMs)) return;
      setSamples((prev) =>
        appendLatencySample(
          prev,
          { timestampMs: ts, latencyMs, rawLatencyMs },
          { windowMs: LATENCY_WINDOW_MS, maxPoints: 180, minIntervalMs: 450, filterWarmupOutliers: true }
        )
      );
    };

    const onCustomEvent = (e) => {
      if (e && e.detail) pushSample(e.detail);
    };

    const onTransportEvent = (e) => {
      const mode = e?.detail?.transport;
      if (mode === 'ws' || mode === 'polling' || mode === 'reconnecting') {
        setTransportMode(mode);
      }
    };

    window.addEventListener('ssj:latency-sample', onCustomEvent);
    window.addEventListener('ssj:telemetry-transport', onTransportEvent);
    window.SSJLatencyChart = {
      pushSample,
      setTransport: (mode) => {
        if (mode === 'ws' || mode === 'polling' || mode === 'reconnecting') {
          setTransportMode(mode);
        }
      },
      reset: () => {
        setSamples([]);
        setNowMs(Date.now());
      },
      setPaused: (next) => setPaused(Boolean(next)),
      getState: () => ({
        paused: pausedRef.current,
        transport: transportModeRef.current,
      }),
    };

    if (window.__ssjTelemetryTransport) {
      setTransportMode(window.__ssjTelemetryTransport);
    }

    // Hydrate any early samples buffered before module mount
    if (Array.isArray(window.__ssjPendingLatencySamples) && window.__ssjPendingLatencySamples.length > 0) {
      const backlog = window.__ssjPendingLatencySamples.splice(0);
      for (const item of backlog) pushSample(item);
    }

    // Keep the 60s sliding axis ticking smoothly every second when live and visible
    const clock = setInterval(() => {
      if (!pausedRef.current && !document.hidden && studioVisibleRef.current) {
        setNowMs(Date.now());
      }
    }, 1000);

    return () => {
      clearInterval(clock);
      window.removeEventListener('ssj:latency-sample', onCustomEvent);
      window.removeEventListener('ssj:telemetry-transport', onTransportEvent);
    };
  }, []);

  const chartSeries = useMemo(
    () => buildLatencyChartSeries(samples, nowMs, LATENCY_WINDOW_MS),
    [samples, nowMs]
  );

  const stats = useMemo(() => computeLatencyWindowStats(chartSeries), [chartSeries]);
  const palette = SEVERITY_COLORS[stats.status] || SEVERITY_COLORS.idle;
  const accentTextColor = isDark ? palette.textDark : palette.textLight;

  const yDomainMax = useMemo(() => {
    const peak = Math.max(stats.maxMs || 0, 60);
    return Math.ceil((peak + 15) / 20) * 20;
  }, [stats.maxMs]);

  const gridStroke = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.10)';
  const axisTickColor = isDark ? 'rgba(226,232,240,0.85)' : 'rgba(30,41,59,0.80)';
  const refLineColor = isDark ? 'rgba(52,211,153,0.58)' : 'rgba(5,150,105,0.52)';
  const refLabelColor = isDark ? '#6EE7B7' : '#047857';

  return (
    <div
      data-testid="latency-monitor-card"
      data-sample-count={chartSeries.length}
      data-status={stats.status}
      className="studio-card rounded-xl px-4 py-3.5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: trackingActive && !paused ? palette.stroke : '#94A3B8' }}
              aria-hidden="true"
            />
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink dark:text-white">
              Live Latency Monitor
            </h2>
            <span className="text-[11px] font-mono opacity-60">
              · Last 60s ({chartSeries.length} pts)
            </span>
            <span
              data-testid="latency-transport-label"
              className={`text-[10.5px] font-mono font-semibold ${
                transportMode === 'ws'
                  ? isDark
                    ? 'text-emerald-300'
                    : 'text-emerald-700'
                  : 'opacity-55'
              }`}
            >
              · {transportMode === 'ws' ? 'Live WS' : transportMode === 'reconnecting' ? 'Reconnecting' : 'Polling'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1 text-[11.5px] font-mono tabular-nums">
            <span style={{ color: accentTextColor }} className="font-bold" data-testid="latency-stat-current">
              {stats.currentMs !== null ? `${stats.currentMs} ms` : '-- ms'}
            </span>
            <span className="opacity-45" aria-hidden="true">·</span>
            <span className="opacity-75">
              Avg <strong className="text-ink dark:text-white">{stats.avgMs !== null ? `${stats.avgMs}ms` : '--'}</strong>
            </span>
            <span className="opacity-45" aria-hidden="true">·</span>
            <span className="opacity-75">
              P95 <strong className="text-ink dark:text-white">{stats.p95Ms !== null ? `${stats.p95Ms}ms` : '--'}</strong>
            </span>
            <span className="opacity-45" aria-hidden="true">·</span>
            <span className="opacity-75">
              Peak <strong className="text-ink dark:text-white">{stats.maxMs !== null ? `${stats.maxMs}ms` : '--'}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid="latency-chart-pause-btn"
            aria-pressed={paused}
            onClick={(e) => {
              const nextPaused = !paused;
              setPaused(nextPaused);
              window.SSJMotionEngine?.pulseActionConfirm?.(e.currentTarget, nextPaused ? 'warn' : 'success');
              window.showStudioToast?.(
                nextPaused ? 'Latency Chart Paused' : 'Latency Chart Live',
                nextPaused ? 'warn' : 'success'
              );
            }}
            className={`studio-ctrl-btn !py-1 !px-2.5 !text-[11px] ${paused ? 'is-active' : ''}`}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button
            type="button"
            data-testid="latency-chart-reset-btn"
            data-feedback-state={resetConfirmed ? 'confirmed' : 'idle'}
            onClick={(e) => {
              setSamples([]);
              setNowMs(Date.now());
              setResetConfirmed(true);
              window.SSJMotionEngine?.pulseActionConfirm?.(e.currentTarget, 'success');
              window.showStudioToast?.('Latency Window Reset', 'success', '60s rolling buffer cleared');
              clearTimeout(resetConfirmTimerRef.current);
              resetConfirmTimerRef.current = setTimeout(() => setResetConfirmed(false), 1250);
            }}
            className={`studio-ctrl-btn !py-1 !px-2.5 !text-[11px] min-w-[66px] ${resetConfirmed ? 'ssj-btn-confirmed' : ''}`}
          >
            {resetConfirmed ? (
              <span className="ssj-btn-feedback-content inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                <span
                  className="ssj-check-wrap ssj-feedback-tone-success is-animate"
                  style={{ width: '14px', height: '14px' }}
                  data-checkmark-state="animating"
                >
                  <span className="ssj-check-halo" aria-hidden="true" />
                  <span className="ssj-check-sparks" aria-hidden="true">
                    <i style={{ '--sp-deg': '0deg' }} />
                    <i style={{ '--sp-deg': '60deg' }} />
                    <i style={{ '--sp-deg': '120deg' }} />
                    <i style={{ '--sp-deg': '180deg' }} />
                    <i style={{ '--sp-deg': '240deg' }} />
                    <i style={{ '--sp-deg': '300deg' }} />
                  </span>
                  <svg className="ssj-check-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
                    <circle className="ssj-check-disc" cx="12" cy="12" r="10.2" />
                    <circle className="ssj-check-circle" cx="12" cy="12" r="9.5" />
                    <path className="ssj-check-mark" d="M7.6 12.4l2.9 3.0 6.1-6.5" />
                  </svg>
                </span>
                <span>Reset</span>
              </span>
            ) : (
              'Reset'
            )}
          </button>
        </div>
      </div>

      <div className="w-full h-[180px] min-w-0 relative" data-testid="latency-recharts-container">
        {!studioVisible ? null : chartSeries.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center rounded-lg border border-dashed border-black/15 dark:border-white/15 text-xs opacity-70">
            <span className="font-semibold">
              {trackingActive ? 'Collecting live latencyMs telemetry…' : 'Tracking paused — resume tracking to monitor latency'}
            </span>
            <span className="text-[11px] font-mono opacity-75 mt-0.5">60-second rolling window</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartSeries} margin={{ top: 8, right: 12, left: 0, bottom: 2 }}>
              <defs>
                <linearGradient id="ssjLatencyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={palette.fill} stopOpacity={isDark ? 0.34 : 0.24} />
                  <stop offset="95%" stopColor={palette.fill} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 4" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="offsetSec"
                type="number"
                domain={[-60, 0]}
                ticks={[-60, -45, -30, -15, 0]}
                tickFormatter={formatRelativeSecondTick}
                tick={{ fill: axisTickColor, fontSize: 10.5, fontFamily: 'ui-monospace, monospace' }}
                axisLine={{ stroke: gridStroke }}
                tickLine={false}
                allowDataOverflow
              />
              <YAxis
                domain={[0, yDomainMax]}
                tickFormatter={(v) => `${v}ms`}
                tick={{ fill: axisTickColor, fontSize: 10.5, fontFamily: 'ui-monospace, monospace' }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip content={<LatencyTooltip isDark={isDark} />} isAnimationActive={false} />
              <ReferenceLine
                y={50}
                stroke={refLineColor}
                strokeDasharray="4 4"
                label={{
                  value: '50ms target',
                  position: 'insideBottomLeft',
                  dy: -4,
                  dx: 4,
                  fill: refLabelColor,
                  fontSize: 10.5,
                  fontWeight: 600,
                  fontFamily: 'ui-monospace, monospace',
                }}
              />
              <Area
                type="monotone"
                dataKey="latencyMs"
                name="latencyMs"
                stroke={palette.stroke}
                strokeWidth={2}
                fill="url(#ssjLatencyAreaGrad)"
                isAnimationActive={false}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: isDark ? '#0B061D' : '#FFFFFF', fill: palette.stroke }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export function mountLatencyMonitorChart(containerId = 'studio-latency-monitor-root') {
  const el = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
  if (!el || el.dataset.rechartsMounted === '1') return;
  el.dataset.rechartsMounted = '1';
  const root = createRoot(el);
  root.render(React.createElement(LatencyMonitorChart));
}

if (typeof document !== 'undefined') {
  const boot = () => mountLatencyMonitorChart('studio-latency-monitor-root');
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}
