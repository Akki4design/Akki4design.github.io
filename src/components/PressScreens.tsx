import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Download, Layers, Printer, CheckCircle2 } from 'lucide-react';
import type { ColorScreen, MillCostEstimate, QuantizationResult } from '../types';
import { renderRecoloredCanvas, renderScreenPositiveCanvas } from '../engine/colorEngine';
import { downloadCanvasPng } from '../engine/exportEngine';

interface PressScreensProps {
  quant: QuantizationResult;
  screens: ColorScreen[];
  screenCount: number;
  onScreenCountChange: (k: number) => void;
  onToggleScreen: (index: number) => void;
  cost: MillCostEstimate;
  patternName: string;
}

export const PressScreens: React.FC<PressScreensProps> = ({
  quant,
  screens,
  screenCount,
  onScreenCountChange,
  onToggleScreen,
  cost,
  patternName,
}) => {
  const previewRef = useRef<HTMLCanvasElement>(null);
  const [soloIndex, setSoloIndex] = useState<number | null>(null);
  const [positiveMode, setPositiveMode] = useState<'engraver' | 'tinted'>('engraver');

  useEffect(() => {
    if (soloIndex !== null && soloIndex >= screens.length) {
      setSoloIndex(null);
    }
  }, [screens.length, soloIndex]);

  useEffect(() => {
    const canvas = previewRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const out =
      soloIndex !== null
        ? renderScreenPositiveCanvas(
            quant,
            soloIndex,
            positiveMode,
            screens[soloIndex]?.currentHex ?? '#000000',
            512
          )
        : renderRecoloredCanvas(quant, screens, 512);
    ctx.clearRect(0, 0, 512, 512);
    ctx.drawImage(out, 0, 0, 512, 512);
  }, [quant, screens, soloIndex, positiveMode]);

  const handleDownloadQuantized = () => {
    const c = renderRecoloredCanvas(quant, screens, 1024);
    downloadCanvasPng(c, `${patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-separated-${screens.length}screens.png`);
  };

  const handleDownloadPositive = (idx: number) => {
    const sc = screens[idx];
    const c = renderScreenPositiveCanvas(quant, idx, positiveMode, sc.currentHex, 1024);
    downloadCanvasPng(c, `${patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-screen-${idx + 1}-${positiveMode}.png`);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Left: Separated Print / Solo Engraver Positive Canvas */}
      <div className="flex-1 bg-[#0A0B0F] p-6 flex flex-col items-center justify-center overflow-y-auto gap-4">
        <div className="flex flex-wrap items-center justify-between w-full max-w-[540px] gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
              {soloIndex !== null
                ? `SOLO SCREEN 0${soloIndex + 1} · ${screens[soloIndex]?.textileName}`
                : `COMPOSITE PRESS PROOF · ${screens.filter((s) => s.visible).length}/${screens.length} SCREENS`}
            </span>
          </div>

          {soloIndex !== null ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPositiveMode('engraver')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                  positiveMode === 'engraver'
                    ? 'bg-[#F4F5F7] text-[#0A0B0F]'
                    : 'bg-[#1C2030] text-[#94A3B8]'
                }`}
              >
                B&amp;W Engraver Positive
              </button>
              <button
                onClick={() => setPositiveMode('tinted')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                  positiveMode === 'tinted'
                    ? 'bg-[#D4AF37] text-[#0A0B0F]'
                    : 'bg-[#1C2030] text-[#94A3B8]'
                }`}
              >
                Tinted Layer
              </button>
              <button
                onClick={() => setSoloIndex(null)}
                className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#1C2030] text-[#22D3EE] border border-[#22D3EE]/30 cursor-pointer"
              >
                Exit Solo
              </button>
            </div>
          ) : (
            <button
              onClick={handleDownloadQuantized}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1C2030] hover:bg-[#252B40] text-[#F4F5F7] border border-[#252A3D] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
              Download Quantized PNG
            </button>
          )}
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-[#252A3D] shadow-2xl bg-[#13161F] p-2">
          <canvas ref={previewRef} width={512} height={512} className="w-full max-w-[480px] aspect-square rounded-xl block" />
        </div>

        {/* Live Mill Cost & Yield Estimator Bar */}
        <div className="w-full max-w-[540px] grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-[#13161F] border border-[#252A3D] rounded-xl p-3">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">Screen Setup</div>
            <div className="text-base font-mono font-semibold text-[#F4F5F7] mt-0.5">
              {cost.screenCount} <span className="text-xs text-[#94A3B8]">plates</span>
            </div>
            <div className="text-[10px] font-mono text-[#D4AF37]">
              ₹{cost.screenSetupInr.toLocaleString('en-IN')} (${cost.screenSetupUsd})
            </div>
          </div>

          <div className="bg-[#13161F] border border-[#252A3D] rounded-xl p-3">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">Ink Coverage</div>
            <div className="text-base font-mono font-semibold text-[#F4F5F7] mt-0.5">
              {cost.totalCoveragePct}%
            </div>
            <div className="text-[10px] font-mono text-[#94A3B8]">Active channels</div>
          </div>

          <div className="bg-[#13161F] border border-[#252A3D] rounded-xl p-3">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">Est. Cost / Meter</div>
            <div className="text-base font-mono font-semibold text-[#22D3EE] mt-0.5">
              ₹{cost.costPerMeterInr}
            </div>
            <div className="text-[10px] font-mono text-[#94A3B8]">${cost.costPerMeterUsd} USD / m</div>
          </div>

          <div className="bg-[#13161F] border border-[#252A3D] rounded-xl p-3">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase">Repeat Waste</div>
            <div className="text-base font-mono font-semibold text-[#F4F5F7] mt-0.5">
              {cost.repeatWastePct}%
            </div>
            <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Rotary-safe
            </div>
          </div>
        </div>
      </div>

      {/* Right: K-Means Screen Separation Table */}
      <aside className="w-full lg:w-96 shrink-0 bg-[#13161F] border-t lg:border-t-0 lg:border-l border-[#252A3D] p-4 overflow-y-auto space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Press Screens (K-Means++)
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Client-side ink separation in mill print order. Solo any screen for engraver positives.
            </p>
          </div>
        </div>

        {/* Screen Count Slider (2..10) */}
        <div className="bg-[#0A0B0F] border border-[#252A3D] rounded-xl p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[#94A3B8]">Target Print Screens</span>
            <span className="font-mono font-semibold text-[#D4AF37]">{screenCount} Screens</span>
          </div>
          <input
            type="range"
            min={2}
            max={10}
            value={screenCount}
            onChange={(e) => onScreenCountChange(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] font-mono text-[#64748B] mt-1">
            <span>2 (Block)</span>
            <span>6 (Standard)</span>
            <span>10 (Fine Rotary)</span>
          </div>
        </div>

        {/* Extracted Screens List */}
        <div className="space-y-2">
          {screens.map((sc, idx) => {
            const isSolo = soloIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border p-2.5 transition-all ${
                  isSolo
                    ? 'bg-[#1C2030] border-[#22D3EE]'
                    : 'bg-[#0A0B0F] border-[#252A3D] hover:border-[#363E59]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-lg border border-white/15 shrink-0 shadow-inner"
                    style={{ backgroundColor: sc.currentHex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-[#D4AF37]">0{idx + 1}</span>
                      <span className="text-xs font-semibold text-[#F4F5F7] truncate">{sc.textileName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#94A3B8] mt-0.5">
                      <span>{sc.currentHex}</span>
                      <span>·</span>
                      <span className="text-[#22D3EE]">{sc.coveragePct}%</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#1C2030] text-[#94A3B8]">
                        {sc.role}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleScreen(idx)}
                      className="p-1.5 rounded-lg hover:bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7] cursor-pointer"
                      title={sc.visible ? 'Hide Screen' : 'Show Screen'}
                    >
                      {sc.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-red-400" />}
                    </button>
                    <button
                      onClick={() => setSoloIndex(isSolo ? null : idx)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-mono font-semibold cursor-pointer ${
                        isSolo
                          ? 'bg-[#22D3EE] text-[#0A0B0F]'
                          : 'bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7]'
                      }`}
                      title="Solo Engraver Positive"
                    >
                      SOLO
                    </button>
                    <button
                      onClick={() => handleDownloadPositive(idx)}
                      className="p-1.5 rounded-lg hover:bg-[#1C2030] text-[#94A3B8] hover:text-[#D4AF37] cursor-pointer"
                      title="Download Screen Positive PNG"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Coverage Bar */}
                <div className="mt-2 h-1 w-full bg-[#1C2030] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.min(100, sc.coveragePct)}%`, backgroundColor: sc.currentHex }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
};
