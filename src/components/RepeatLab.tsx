import React, { useEffect, useRef, useState } from 'react';
import { Grid3X3, RotateCcw, ZoomIn, ZoomOut, SplitSquareHorizontal, Sparkles } from 'lucide-react';
import type { RepeatMode } from '../types';
import { renderRepeatToCanvas } from '../engine/repeatEngine';

interface RepeatLabProps {
  sourceTile: HTMLCanvasElement;
  mode: RepeatMode;
  onModeChange: (m: RepeatMode) => void;
  scalePct: number;
  onScaleChange: (v: number) => void;
  rotationDeg: number;
  onRotationChange: (v: number) => void;
  seamlessBlend: boolean;
  onSeamlessBlendChange: (v: boolean) => void;
}

const MODES: Array<{ id: RepeatMode; label: string; desc: string }> = [
  { id: 'block', label: 'Block', desc: 'Straight grid repeat' },
  { id: 'half-drop', label: 'Half-Drop', desc: 'Vertical 50% column offset' },
  { id: 'half-brick', label: 'Half-Brick', desc: 'Horizontal 50% row offset' },
  { id: 'mirror', label: 'Mirror', desc: '2×2 reflective symmetry' },
  { id: 'step-third', label: 'Step (1/3)', desc: 'Rotary 1/3 diagonal drop' },
];

export const RepeatLab: React.FC<RepeatLabProps> = ({
  sourceTile,
  mode,
  onModeChange,
  scalePct,
  onScaleChange,
  rotationDeg,
  onRotationChange,
  seamlessBlend,
  onSeamlessBlendChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [showGrid, setShowGrid] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, px: 0, py: 0 });

  const [splitActive, setSplitActive] = useState(false);
  const [splitPct, setSplitPct] = useState(44);
  const [canvasSize, setCanvasSize] = useState({ w: 900, h: 600 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.floor(entry.contentRect.width));
        const h = Math.max(320, Math.floor(entry.contentRect.height));
        setCanvasSize({ w, h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvasSize.w;
    canvas.height = canvasSize.h;
    renderRepeatToCanvas(canvas, sourceTile, {
      mode,
      scalePct,
      rotationDeg,
      seamlessBlend,
      showGrid,
      panX: pan.x,
      panY: pan.y,
      zoom,
      splitPct: splitActive ? splitPct : null,
    });
  }, [sourceTile, mode, scalePct, rotationDeg, seamlessBlend, showGrid, pan, zoom, splitActive, splitPct, canvasSize]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setPan({
      x: dragStart.current.px + (e.clientX - dragStart.current.x),
      y: dragStart.current.py + (e.clientY - dragStart.current.y),
    });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom((z) => Math.max(0.4, Math.min(2.8, Number((z + delta).toFixed(2)))));
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Main Interactive Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative flex-1 bg-[#0A0B0F] overflow-hidden select-none min-h-[340px]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        onWheel={handleWheel}
      >
        <canvas
          ref={canvasRef}
          className={`block w-full h-full ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        />

        {/* Top-left Telemetry Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#13161F]/90 backdrop-blur border border-[#252A3D] rounded-lg px-3 py-1.5 text-[11px] font-mono text-[#94A3B8]">
          <span className="text-[#D4AF37] uppercase">{mode}</span>
          <span>·</span>
          <span>SCALE {scalePct}%</span>
          <span>·</span>
          <span>ROT {rotationDeg}°</span>
          <span>·</span>
          <span>ZOOM {Math.round(zoom * 100)}%</span>
        </div>

        {/* Floating Viewport Quick Controls */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#13161F]/90 backdrop-blur border border-[#252A3D] rounded-lg p-1">
          <button
            onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.15).toFixed(2))))}
            className="p-1.5 rounded hover:bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7] cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.min(2.8, Number((z + 0.15).toFixed(2))))}
            className="p-1.5 rounded hover:bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7] cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="p-1.5 rounded hover:bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7] cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-[#252A3D] mx-0.5" />
          <button
            onClick={() => setShowGrid((g) => !g)}
            className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
              showGrid ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'text-[#94A3B8] hover:text-[#F4F5F7]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            Grid
          </button>
          <button
            onClick={() => setSplitActive((s) => !s)}
            className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
              splitActive ? 'bg-[#22D3EE]/20 text-[#22D3EE]' : 'text-[#94A3B8] hover:text-[#F4F5F7]'
            }`}
          >
            <SplitSquareHorizontal className="w-3.5 h-3.5" />
            Before / After
          </button>
        </div>

        {/* Interactive Split Slider Bar */}
        {splitActive && (
          <>
            <div className="absolute top-14 left-4 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-[#F4F5F7] border border-white/10">
              BEFORE · SINGLE MOTIF
            </div>
            <div className="absolute top-14 right-4 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-[#D4AF37] border border-[#D4AF37]/40">
              AFTER · SEAMLESS REPEAT
            </div>
            <div
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute bottom-3 right-3 bg-[#13161F]/95 border border-[#D4AF37]/40 rounded-lg px-3 py-1.5 flex items-center gap-2.5"
            >
              <span className="text-[10px] font-mono text-[#D4AF37]">SPLIT</span>
              <input
                type="range"
                min={10}
                max={90}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                className="w-28"
              />
              <span className="text-[10px] font-mono text-[#F4F5F7] w-7">{splitPct}%</span>
            </div>
          </>
        )}
      </div>

      {/* Right Inspector Panel */}
      <aside className="w-full lg:w-80 shrink-0 bg-[#13161F] border-t lg:border-t-0 lg:border-l border-[#252A3D] p-4 overflow-y-auto space-y-5">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Repeat Lab</h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Real-time seamless tiling &amp; rotary repeat geometry. Drag canvas to pan, scroll to zoom.
          </p>
        </div>

        {/* 5 Repeat Geometries */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
            Repeat Geometry
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => onModeChange(m.id)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                  mode === m.id
                    ? 'bg-[#1C2030] border-[#D4AF37] text-[#F4F5F7]'
                    : 'bg-[#0A0B0F] border-[#252A3D] text-[#94A3B8] hover:border-[#3A4260]'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold">{m.label}</div>
                  <div className="text-[10px] text-[#94A3B8]">{m.desc}</div>
                </div>
                {mode === m.id && <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />}
              </button>
            ))}
          </div>
        </div>

        {/* Scale & Rotation */}
        <div className="space-y-4 pt-2 border-t border-[#252A3D]">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[#94A3B8]">Tile Scale</span>
              <span className="font-mono text-[#F4F5F7]">{scalePct}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={160}
              value={scalePct}
              onChange={(e) => onScaleChange(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[#94A3B8]">Rotation Angle</span>
              <span className="font-mono text-[#F4F5F7]">{rotationDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={rotationDeg}
              onChange={(e) => onRotationChange(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Seamless Mirror Blend Toggle */}
        <div className="pt-2 border-t border-[#252A3D] space-y-2.5">
          <button
            onClick={() => onSeamlessBlendChange(!seamlessBlend)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
              seamlessBlend
                ? 'bg-[#22D3EE]/12 border-[#22D3EE]/50 text-[#F4F5F7]'
                : 'bg-[#0A0B0F] border-[#252A3D] text-[#94A3B8]'
            }`}
          >
            <div className="flex items-center gap-2 text-left">
              <Sparkles className={`w-4 h-4 ${seamlessBlend ? 'text-[#22D3EE]' : 'text-[#94A3B8]'}`} />
              <div>
                <div className="text-xs font-medium">Seamless Edge Mirror</div>
                <div className="text-[10px] text-[#94A3B8]">Auto-heals seams on uploaded photos</div>
              </div>
            </div>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                seamlessBlend ? 'bg-[#22D3EE] text-[#0A0B0F] font-semibold' : 'bg-[#1C2030] text-[#94A3B8]'
              }`}
            >
              {seamlessBlend ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
};
