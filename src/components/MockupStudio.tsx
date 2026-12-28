import React, { useEffect, useRef } from 'react';
import { Shirt, Download, Sparkles } from 'lucide-react';
import type { FabricFinish, MockupProduct, RepeatMode } from '../types';
import { renderMockupToCanvas } from '../engine/mockupEngine';
import { downloadCanvasPng } from '../engine/exportEngine';

interface MockupStudioProps {
  sourceTile: HTMLCanvasElement;
  product: MockupProduct;
  onProductChange: (p: MockupProduct) => void;
  finish: FabricFinish;
  onFinishChange: (f: FabricFinish) => void;
  repeatMode: RepeatMode;
  scalePct: number;
  rotationDeg: number;
  seamlessBlend: boolean;
  patternName: string;
}

const PRODUCTS: Array<{ id: MockupProduct; label: string; desc: string }> = [
  { id: 'saree', label: 'Saree (Pallu + Border + Body)', desc: 'Tri-zone ethnic drape with zari borders' },
  { id: 'kurta', label: 'Kurta / Tunic', desc: 'Mandarin collar & placket silhouette' },
  { id: 'shirt', label: 'Tailored Shirt', desc: 'Structured collared button-down drape' },
  { id: 'cushion', label: 'Home Cushion', desc: 'Plump throw pillow with gold piping' },
  { id: 'rug', label: 'Luxury Area Rug', desc: 'Woven floor rug with tasseled fringes' },
];

const FINISHES: Array<{ id: FabricFinish; label: string; gsm: string }> = [
  { id: 'silk', label: 'Silk Sheen', gsm: '95 GSM Satin Luster' },
  { id: 'cotton', label: 'Matte Cotton', gsm: '140 GSM Plain Weave' },
  { id: 'linen', label: 'Linen Slub', gsm: '185 GSM Organic Slub' },
  { id: 'jacquard', label: 'Heavy Jacquard', gsm: '280 GSM Embossed Twill' },
];

export const MockupStudio: React.FC<MockupStudioProps> = ({
  sourceTile,
  product,
  onProductChange,
  finish,
  onFinishChange,
  repeatMode,
  scalePct,
  rotationDeg,
  seamlessBlend,
  patternName,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    renderMockupToCanvas(c, sourceTile, product, finish, repeatMode, scalePct, rotationDeg, seamlessBlend);
  }, [sourceTile, product, finish, repeatMode, scalePct, rotationDeg, seamlessBlend]);

  const handleExportMockup = () => {
    const hi = document.createElement('canvas');
    hi.width = 1400;
    hi.height = 980;
    renderMockupToCanvas(hi, sourceTile, product, finish, repeatMode, scalePct, rotationDeg, seamlessBlend);
    downloadCanvasPng(hi, `${patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${product}-${finish}-mockup.png`);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Studio Lit Mockup Canvas */}
      <div className="flex-1 bg-[#0A0B0F] p-5 flex flex-col items-center justify-center overflow-y-auto gap-4">
        <div className="w-full max-w-[820px] flex items-center justify-between">
          <div className="text-xs font-mono text-[#94A3B8]">
            DRAPE: <span className="text-[#D4AF37] uppercase">{product}</span> · FINISH:{' '}
            <span className="text-[#22D3EE] uppercase">{finish}</span>
          </div>
          <button
            onClick={handleExportMockup}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#0A0B0F] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Mockup PNG
          </button>
        </div>

        <div className="w-full max-w-[820px] rounded-2xl overflow-hidden border border-[#252A3D] shadow-2xl">
          <canvas ref={canvasRef} width={920} height={620} className="w-full h-auto block" />
        </div>
      </div>

      {/* Right Inspector */}
      <aside className="w-full lg:w-80 shrink-0 bg-[#13161F] border-t lg:border-t-0 lg:border-l border-[#252A3D] p-4 overflow-y-auto space-y-5">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
            <Shirt className="w-3.5 h-3.5" /> Mockup Studio
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Live product draping synced with your active repeat geometry and colorway.
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
            Product Silhouette
          </div>
          <div className="space-y-1.5">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                onClick={() => onProductChange(p.id)}
                className={`w-full px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  product === p.id
                    ? 'bg-[#1C2030] border-[#D4AF37] text-[#F4F5F7]'
                    : 'bg-[#0A0B0F] border-[#252A3D] text-[#94A3B8] hover:border-[#3A4260]'
                }`}
              >
                <div className="text-xs font-semibold">{p.label}</div>
                <div className="text-[10px] text-[#94A3B8] mt-0.5">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[#252A3D]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#22D3EE]" /> Procedural Fabric Finish
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                onClick={() => onFinishChange(f.id)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  finish === f.id
                    ? 'bg-[#1C2030] border-[#22D3EE] text-[#F4F5F7]'
                    : 'bg-[#0A0B0F] border-[#252A3D] text-[#94A3B8] hover:border-[#3A4260]'
                }`}
              >
                <div className="text-xs font-semibold">{f.label}</div>
                <div className="text-[10px] font-mono text-[#94A3B8] mt-0.5">{f.gsm}</div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
