import React, { useEffect, useRef, useState } from 'react';
import { Download, Layers, Sparkles } from 'lucide-react';
import type { FabricFinish, MockupProduct } from '../types';
import { downloadCanvasPng } from '../engine/exportEngine';

interface MockupStudioProps {
  sourceTile: HTMLCanvasElement;
  product: MockupProduct;
  onProductChange: (p: MockupProduct) => void;
  finish: FabricFinish;
  onFinishChange: (f: FabricFinish) => void;
  scalePct: number;
  patternName: string;
}

const PRODUCTS: Array<{
  id: MockupProduct;
  label: string;
  subtitle: string;
  photo: string;
  defaultBlend: GlobalCompositeOperation;
  defaultOpacity: number;
}> = [
  {
    id: 'saree',
    label: 'Editorial Saree',
    subtitle: 'Sandstone Gallery · 180 GSM Silk',
    photo: '/showcase/shoot-saree.webp',
    defaultBlend: 'soft-light',
    defaultOpacity: 0.42,
  },
  {
    id: 'trench',
    label: 'Tailored Trench',
    subtitle: 'Dark Studio · Structured Gabardine',
    photo: '/showcase/garment-photo.webp',
    defaultBlend: 'multiply',
    defaultOpacity: 0.55,
  },
  {
    id: 'homeware',
    label: 'Luxury Homeware',
    subtitle: 'Travertine Table · Linen & Ceramic',
    photo: '/showcase/shoot-homeware.webp',
    defaultBlend: 'soft-light',
    defaultOpacity: 0.38,
  },
  {
    id: 'drape',
    label: 'Couture Plinth',
    subtitle: 'Architectural Stone · Dramatic Rim',
    photo: '/showcase/hero-editorial.webp',
    defaultBlend: 'overlay',
    defaultOpacity: 0.45,
  },
];

const FINISHES: Array<{ id: FabricFinish; label: string; sheen: number; contrast: number }> = [
  { id: 'silk', label: 'Mulberry Silk', sheen: 0.16, contrast: 1.06 },
  { id: 'cotton', label: 'Handloom Cotton', sheen: 0.04, contrast: 1.0 },
  { id: 'linen', label: 'Matte Linen', sheen: 0.02, contrast: 0.97 },
  { id: 'jacquard', label: 'Woven Jacquard', sheen: 0.12, contrast: 1.1 },
];

export const MockupStudio: React.FC<MockupStudioProps> = ({
  sourceTile,
  product,
  onProductChange,
  finish,
  onFinishChange,
  scalePct,
  patternName,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [overlayStrength, setOverlayStrength] = useState(48);
  const [tileDensity, setTileDensity] = useState(Math.max(40, Math.min(130, scalePct)));
  const [blendMode, setBlendMode] = useState<'soft-light' | 'multiply' | 'overlay'>('soft-light');
  const [baseImg, setBaseImg] = useState<HTMLImageElement | null>(null);

  const activeProd = PRODUCTS.find((p) => p.id === product) ?? PRODUCTS[0];
  const activeFinish = FINISHES.find((f) => f.id === finish) ?? FINISHES[0];

  useEffect(() => {
    setBlendMode(
      activeProd.defaultBlend === 'multiply' || activeProd.defaultBlend === 'overlay'
        ? activeProd.defaultBlend
        : 'soft-light'
    );
    setOverlayStrength(Math.round(activeProd.defaultOpacity * 100));
  }, [activeProd.id, activeProd.defaultBlend, activeProd.defaultOpacity]);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!cancelled) setBaseImg(img);
    };
    img.src = activeProd.photo;
    return () => {
      cancelled = true;
    };
  }, [activeProd.photo]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !baseImg) return;
    const w = 1080;
    const h = 860;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#06070A';
    ctx.fillRect(0, 0, w, h);

    // Draw base editorial photograph cleanly fitted (cover)
    const imgRatio = baseImg.naturalWidth / baseImg.naturalHeight;
    const boxRatio = w / h;
    let drawW = w;
    let drawH = h;
    let dx = 0;
    let dy = 0;
    if (imgRatio > boxRatio) {
      drawW = h * imgRatio;
      dx = (w - drawW) / 2;
    } else {
      drawH = w / imgRatio;
      dy = (h - drawH) / 2;
    }

    ctx.save();
    ctx.filter = `contrast(${activeFinish.contrast})`;
    ctx.drawImage(baseImg, dx, dy, drawW, drawH);
    ctx.restore();

    // Build tiled pattern canvas from the active real textile motif
    const tilePx = Math.max(96, Math.round((tileDensity / 100) * 260));
    const patCanvas = document.createElement('canvas');
    patCanvas.width = tilePx;
    patCanvas.height = tilePx;
    patCanvas.getContext('2d')!.drawImage(sourceTile, 0, 0, tilePx, tilePx);
    const pat = ctx.createPattern(patCanvas, 'repeat');

    if (pat && overlayStrength > 0) {
      ctx.save();
      ctx.globalCompositeOperation = blendMode;
      ctx.globalAlpha = overlayStrength / 100;
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Subtle fabric specular sheen gradient
    if (activeFinish.sheen > 0) {
      ctx.save();
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, `rgba(255,248,230,${activeFinish.sheen})`);
      grad.addColorStop(0.5, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(8,9,12,0.35)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Subtle vignette framing
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.25, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(6,7,10,0.48)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }, [baseImg, sourceTile, overlayStrength, tileDensity, blendMode, activeFinish]);

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col lg:flex-row">
      {/* Main Photorealistic Editorial Stage */}
      <div className="studio-dot-grid relative flex min-h-[420px] flex-1 items-center justify-center overflow-hidden p-6">
        <div className="relative max-h-full max-w-4xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#08090C] shadow-2xl">
          <canvas
            ref={canvasRef}
            className="block max-h-[calc(100vh-230px)] w-auto max-w-full object-contain"
          />

          {/* Subtle floating studio badge */}
          <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#08090C]/75 px-3 py-1 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#F5F3EE] uppercase">
              {activeProd.label} · {activeFinish.label}
            </span>
          </div>

          {/* Active motif swatch pill */}
          <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#08090C]/80 px-3 py-2 backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 text-[#D4AF37]" />
            <div>
              <div className="text-[11px] font-medium text-[#F5F3EE]">{patternName}</div>
              <div className="font-mono text-[9px] text-[#9EA3B0] uppercase">
                Blend: {blendMode} · {overlayStrength}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right 280px Inspector */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-t border-white/[0.08] bg-[#0A0C10] p-5 lg:w-[280px] lg:border-t-0 lg:border-l">
        <div className="space-y-6 overflow-y-auto">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4AF37] uppercase">
              Editorial Staging
            </p>
            <h3 className="mt-1 font-serif text-xl font-medium text-[#F5F3EE]">
              Product Preview
            </h3>
          </div>

          {/* Scene selector */}
          <div className="space-y-2">
            <label className="font-mono text-[10px] tracking-[0.16em] text-[#8E93A0] uppercase">
              Campaign Scene
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PRODUCTS.map((p) => {
                const active = p.id === product;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onProductChange(p.id)}
                    className={`group overflow-hidden rounded-xl border text-left transition-all ${
                      active
                        ? 'border-[#D4AF37] bg-white/[0.06]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={p.photo}
                        alt={p.label}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2.5 py-2 text-[11px] font-medium text-[#E5E2DC]">
                      {p.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fabric Finish */}
          <div className="space-y-2">
            <label className="font-mono text-[10px] tracking-[0.16em] text-[#8E93A0] uppercase">
              Fabric Finish
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onFinishChange(f.id)}
                  className={`rounded-lg border px-2.5 py-2 text-[11px] font-medium transition-colors ${
                    finish === f.id
                      ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F5F3EE]'
                      : 'border-white/[0.08] bg-white/[0.02] text-[#9EA3B0] hover:text-[#F5F3EE]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Blend mode */}
          <div className="space-y-2">
            <label className="font-mono text-[10px] tracking-[0.16em] text-[#8E93A0] uppercase">
              Surface Integration
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['soft-light', 'multiply', 'overlay'] as const).map((bm) => (
                <button
                  key={bm}
                  type="button"
                  onClick={() => setBlendMode(bm)}
                  className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] uppercase transition-colors ${
                    blendMode === bm
                      ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#E8CF82]'
                      : 'border-white/[0.08] text-[#8E93A0] hover:text-[#F5F3EE]'
                  }`}
                >
                  {bm === 'soft-light' ? 'Soft' : bm}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4 border-t border-white/[0.08] pt-4">
            <div>
              <div className="mb-2 flex justify-between text-[11px]">
                <span className="text-[#9EA3B0]">Motif Blend</span>
                <span className="font-mono text-[#E5E2DC]">{overlayStrength}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                value={overlayStrength}
                onChange={(e) => setOverlayStrength(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-[11px]">
                <span className="text-[#9EA3B0]">Print Scale</span>
                <span className="font-mono text-[#E5E2DC]">{tileDensity}%</span>
              </div>
              <input
                type="range"
                min={35}
                max={150}
                value={tileDensity}
                onChange={(e) => setTileDensity(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (canvasRef.current) {
              downloadCanvasPng(
                canvasRef.current,
                `akki-${patternName.toLowerCase().replace(/\s+/g, '-')}-${product}-preview.png`
              );
            }
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#08090C] transition-colors hover:bg-[#E4C257]"
        >
          <Download className="h-3.5 w-3.5" />
          Export Campaign PNG
        </button>
      </aside>
    </div>
  );
};
