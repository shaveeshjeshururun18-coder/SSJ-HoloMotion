import React, { useEffect, useState } from 'react';
import {
  SHORTS_RADIAL_SLICES,
  resolveRadialSelection,
} from '../../lib/shorts_lab_engine.mjs';

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSlicePath(cx, cy, innerR, outerR, startDeg, endDeg) {
  const p1 = polarToCartesian(cx, cy, outerR, startDeg);
  const p2 = polarToCartesian(cx, cy, outerR, endDeg);
  const p3 = polarToCartesian(cx, cy, innerR, endDeg);
  const p4 = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
    'Z',
  ].join(' ');
}

export function ShortsRadialWheel({ open = false, onClose, onSelectAction }) {
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    if (!open) {
      setActiveIdx(-1);
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      } else if (/^[1-8]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const slice = SHORTS_RADIAL_SLICES[idx];
        if (slice) {
          onSelectAction?.(slice.id);
          onClose?.();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, onSelectAction]);

  if (!open) return null;

  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const step = 360 / SHORTS_RADIAL_SLICES.length;
  const activeSlice = activeIdx >= 0 ? SHORTS_RADIAL_SLICES[activeIdx] : null;

  const handleWheelMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sel = resolveRadialSelection({
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      pointerX: e.clientX,
      pointerY: e.clientY,
      deadzonePx: 38,
      sliceCount: SHORTS_RADIAL_SLICES.length,
    });
    setActiveIdx(sel.activeIndex);
  };

  return (
    <div
      role="dialog"
      aria-label="VisionOS Spatial Radial Wheel"
      data-testid="shorts-radial-wheel"
      className="absolute inset-0 z-30 flex items-center justify-center pb-16 bg-[#060312]/65"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="relative w-[320px] h-[320px] select-none"
        onPointerMove={handleWheelMove}
        onPointerLeave={() => setActiveIdx(-1)}
      >
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
          <circle cx={cx} cy={cy} r="154" fill="rgba(12, 8, 28, 0.88)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          {SHORTS_RADIAL_SLICES.map((slice, idx) => {
            const start = idx * step - step / 2;
            const end = start + step;
            const mid = idx * step;
            const isHover = activeIdx === idx;
            const path = buildSlicePath(cx, cy, 56, isHover ? 150 : 144, start + 1.2, end - 1.2);
            const labelPos = polarToCartesian(cx, cy, 104, mid);

            return (
              <g
                key={slice.id}
                role="button"
                tabIndex={0}
                aria-label={`${slice.label} (${slice.shortcut})`}
                data-testid={`radial-slice-${slice.id}`}
                className="cursor-pointer"
                onClick={() => {
                  onSelectAction?.(slice.id);
                  onClose?.();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectAction?.(slice.id);
                    onClose?.();
                  }
                }}
              >
                <path
                  d={path}
                  fill={isHover ? slice.color : 'rgba(28, 18, 56, 0.92)'}
                  fillOpacity={isHover ? 0.32 : 0.9}
                  stroke={isHover ? slice.color : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isHover ? 2.2 : 1.1}
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y - 3}
                  textAnchor="middle"
                  fill={isHover ? '#FFFFFF' : '#E2E8F0'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  pointerEvents="none"
                >
                  {slice.label}
                </text>
                <text
                  x={labelPos.x}
                  y={labelPos.y + 11}
                  textAnchor="middle"
                  fill={slice.color}
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, monospace"
                  pointerEvents="none"
                >
                  {idx + 1} · {slice.shortcut}
                </text>
              </g>
            );
          })}
        </svg>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close radial wheel"
          data-testid="radial-wheel-close"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[98px] h-[98px] rounded-full bg-[#110926] border-2 border-cyan-400/50 text-center flex flex-col items-center justify-center px-2 cursor-pointer hover:border-cyan-300 transition-colors"
        >
          <span className="text-[11px] font-bold text-white leading-tight">
            {activeSlice ? activeSlice.label : 'Radial HUD'}
          </span>
          <span className="text-[9.5px] font-mono text-cyan-300 mt-0.5">
            {activeSlice ? 'Click to Run' : 'Keys 1–8 · Esc'}
          </span>
        </button>
      </div>
    </div>
  );
}
