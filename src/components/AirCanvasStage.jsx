import React, { useEffect, useRef } from 'react';
import { AIR_CANVAS_PALETTES } from '../../lib/shorts_lab_engine.mjs';

export function AirCanvasStage({
  strokes = [],
  enabled = false,
  paletteId = 'cyan',
  brushWidth = 5,
  pointerPos = null,
  canvasRefExternal = null,
  onDrawPoint,
  onStrokeEnd,
}) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const activeStrokeIdRef = useRef(null);

  const palette = AIR_CANVAS_PALETTES.find((p) => p.id === paletteId) || AIR_CANVAS_PALETTES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (canvasRefExternal) canvasRefExternal.current = canvas;

    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.max(240, parent.clientWidth);
      const h = Math.max(200, parent.clientHeight);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    syncSize();
    const obs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncSize) : null;
    if (obs && canvas.parentElement) obs.observe(canvas.parentElement);

    return () => {
      if (obs) obs.disconnect();
      if (canvasRefExternal && canvasRefExternal.current === canvas) {
        canvasRefExternal.current = null;
      }
    };
  }, [canvasRefExternal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    for (const stroke of strokes) {
      if (!stroke || !Array.isArray(stroke.points) || stroke.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = stroke.color || '#22D3EE';
      ctx.shadowColor = stroke.glow || stroke.color || '#22D3EE';
      ctx.shadowBlur = 14;
      ctx.lineWidth = stroke.width || 5;

      const pts = stroke.points;
      ctx.beginPath();
      if (pts.length === 1) {
        const px = pts[0].x * w;
        const py = pts[0].y * h;
        ctx.arc(px, py, (stroke.width || 5) * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = stroke.color || '#22D3EE';
        ctx.fill();
      } else {
        ctx.moveTo(pts[0].x * w, pts[0].y * h);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].x + pts[i + 1].x) * 0.5) * w;
          const yc = ((pts[i].y + pts[i + 1].y) * 0.5) * h;
          ctx.quadraticCurveTo(pts[i].x * w, pts[i].y * h, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * w, last.y * h);
        ctx.stroke();

        // Crisp white neon core highlight inside stroke
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255,255,255,0.62)';
        ctx.lineWidth = Math.max(1.2, (stroke.width || 5) * 0.34);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Live mid-air cursor reticle when Air Canvas is armed
    if (enabled && pointerPos && Number.isFinite(pointerPos.x) && Number.isFinite(pointerPos.y)) {
      const rx = pointerPos.x * w;
      const ry = pointerPos.y * h;
      ctx.save();
      ctx.beginPath();
      ctx.arc(rx, ry, brushWidth + 5, 0, Math.PI * 2);
      ctx.strokeStyle = palette.color;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur = 10;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    }
  }, [strokes, enabled, pointerPos, brushWidth, palette]);

  const emitPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || !onDrawPoint) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    onDrawPoint({ x, y }, activeStrokeIdRef.current);
  };

  return (
    <canvas
      ref={canvasRef}
      data-testid="air-canvas-overlay"
      data-air-draw-active={enabled ? '1' : '0'}
      data-stroke-count={strokes.length}
      className={`absolute inset-0 w-full h-full z-10 ${enabled ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'}`}
      onPointerDown={(e) => {
        if (!enabled || e.button !== 0) return;
        e.stopPropagation();
        drawingRef.current = true;
        activeStrokeIdRef.current = `stroke_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        emitPoint(e);
      }}
      onPointerMove={(e) => {
        if (!enabled || !drawingRef.current) return;
        e.stopPropagation();
        emitPoint(e);
      }}
      onPointerUp={(e) => {
        if (!drawingRef.current) return;
        drawingRef.current = false;
        activeStrokeIdRef.current = null;
        e.currentTarget.releasePointerCapture?.(e.pointerId);
        onStrokeEnd?.();
      }}
      onPointerCancel={() => {
        drawingRef.current = false;
        activeStrokeIdRef.current = null;
      }}
    />
  );
}
