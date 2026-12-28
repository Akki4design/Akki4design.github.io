import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  caption: string;
  aspectClass?: string;
  afterFilter?: string;
  initialPct?: number;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  title,
  caption,
  aspectClass = 'aspect-[4/3]',
  afterFilter,
  initialPct = 50,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(initialPct);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(4, Math.min(96, next)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <article className="group flex flex-col">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(pct)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPct((v) => Math.max(4, v - 4));
          if (e.key === 'ArrowRight') setPct((v) => Math.min(96, v + 4));
        }}
        className={`relative ${aspectClass} w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D0F14] touch-none focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/60`}
      >
        {/* After layer (right / full base) */}
        <img
          src={afterSrc}
          alt={afterLabel}
          draggable={false}
          style={afterFilter ? { filter: afterFilter } : undefined}
          className="h-full w-full object-cover"
        />

        {/* Before layer (left / clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeLabel}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Hairline vertical divider */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/80 shadow-[0_0_16px_rgba(0,0,0,0.9)]"
          style={{ left: `${pct}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#08090C]/85 text-[#F5F3EE] shadow-2xl backdrop-blur-md transition-transform group-hover:scale-105">
            <MoveHorizontal className="h-4 w-4 text-[#D4AF37]" />
          </div>
        </div>

        {/* Top-left & Top-right frosted glass pills */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#08090C]/70 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F5F3EE] uppercase backdrop-blur-md">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full border border-white/15 bg-[#08090C]/70 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F5F3EE] uppercase backdrop-blur-md">
          {afterLabel}
        </span>

        {/* Subtle drag hint */}
        <span className="pointer-events-none absolute right-3.5 bottom-3.5 rounded-full border border-white/10 bg-[#08090C]/60 px-2.5 py-0.5 font-mono text-[10px] text-[#B7BAC4] backdrop-blur-md opacity-80 transition-opacity group-hover:opacity-100">
          ↔ Drag to compare
        </span>
      </div>

      {/* Editorial caption */}
      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <div>
          <h3 className="font-serif text-xl font-medium tracking-wide text-[#F5F3EE]">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#8E93A0]">
            {caption}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#D4AF37]/80 uppercase">
          {Math.round(pct)}%
        </span>
      </div>
    </article>
  );
};
