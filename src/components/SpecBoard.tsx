import React, { useEffect, useRef } from 'react';
import { FileCode2, FileImage, FileJson, Grid, ClipboardCheck, Download } from 'lucide-react';
import type { ColorScreen, FabricFinish, MillCostEstimate, QuantizationResult, RepeatMode } from '../types';
import {
  downloadCanvasPng,
  exportSeamlessTilePng,
  exportSpecJson,
  exportTiledSheetPng,
  exportVectorSvg,
  renderMillSpecBoardCanvas,
} from '../engine/exportEngine';

interface SpecBoardProps {
  sourceTile: HTMLCanvasElement;
  quant: QuantizationResult;
  screens: ColorScreen[];
  patternName: string;
  repeatMode: RepeatMode;
  scalePct: number;
  rotationDeg: number;
  seamlessBlend: boolean;
  finish: FabricFinish;
  cost: MillCostEstimate;
}

export const SpecBoard: React.FC<SpecBoardProps> = ({
  sourceTile,
  quant,
  screens,
  patternName,
  repeatMode,
  scalePct,
  rotationDeg,
  seamlessBlend,
  finish,
  cost,
}) => {
  const boardRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = boardRef.current;
    if (!c) return;
    const rendered = renderMillSpecBoardCanvas({
      sourceTile,
      patternName,
      repeatMode,
      scalePct,
      rotationDeg,
      seamlessBlend,
      finish,
      screens,
      cost,
    });
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(rendered, 0, 0, c.width, c.height);
  }, [sourceTile, patternName, repeatMode, scalePct, rotationDeg, seamlessBlend, finish, screens, cost]);

  const handleDownloadBoard = () => {
    const rendered = renderMillSpecBoardCanvas({
      sourceTile,
      patternName,
      repeatMode,
      scalePct,
      rotationDeg,
      seamlessBlend,
      finish,
      screens,
      cost,
    });
    downloadCanvasPng(
      rendered,
      `${patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-mill-spec-board-1600x1100.png`
    );
  };

  const handleDownloadJson = () => {
    exportSpecJson(
      {
        studio: 'AKKI — AI Textile & Fashion Design Studio',
        generatedAt: new Date().toISOString(),
        patternName,
        repeat: {
          mode: repeatMode,
          scalePct,
          rotationDeg,
          seamlessMirrorBlend: seamlessBlend,
        },
        fabricFinish: finish,
        millEconomics: cost,
        screens: screens.map((s, idx) => ({
          printOrder: idx + 1,
          role: s.role,
          textileReferenceName: s.textileName,
          hex: s.currentHex,
          originalHex: s.originalHex,
          coveragePct: s.coveragePct,
          visible: s.visible,
        })),
      },
      patternName
    );
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Live Mill Spec Board Preview */}
      <div className="flex-1 bg-[#0A0B0F] p-5 overflow-y-auto flex flex-col items-center gap-4">
        <div className="w-full max-w-[980px] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37]">
            <ClipboardCheck className="w-4 h-4" />
            <span>MILL-READY PRODUCTION SPEC BOARD · 1600×1100 PX</span>
          </div>
          <button
            onClick={handleDownloadBoard}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#0A0B0F] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download Spec Board PNG
          </button>
        </div>

        <div className="w-full max-w-[980px] rounded-2xl overflow-hidden border border-[#252A3D] shadow-2xl bg-[#13161F]">
          <canvas ref={boardRef} width={1600} height={1100} className="w-full h-auto block" />
        </div>
      </div>

      {/* Right Export Pack Panel */}
      <aside className="w-full lg:w-84 shrink-0 bg-[#13161F] border-t lg:border-t-0 lg:border-l border-[#252A3D] p-4 overflow-y-auto space-y-4">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Spec Board &amp; Export</h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Every file below is generated live in your browser from your active repeat, colorway, and press screens.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => exportSeamlessTilePng(sourceTile, seamlessBlend, patternName)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0A0B0F] hover:bg-[#1C2030] border border-[#252A3D] hover:border-[#D4AF37]/60 transition-all text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1C2030] flex items-center justify-center text-[#D4AF37] shrink-0">
              <FileImage className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F5F7]">Seamless Tile PNG</div>
              <div className="text-[10px] font-mono text-[#94A3B8]">1024×1024 px · 1:1 Repeat Unit</div>
            </div>
            <Download className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            onClick={() =>
              exportTiledSheetPng(sourceTile, repeatMode, scalePct, rotationDeg, seamlessBlend, patternName)
            }
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0A0B0F] hover:bg-[#1C2030] border border-[#252A3D] hover:border-[#D4AF37]/60 transition-all text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1C2030] flex items-center justify-center text-[#22D3EE] shrink-0">
              <Grid className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F5F7]">Tiled Fabric Sheet PNG</div>
              <div className="text-[10px] font-mono text-[#94A3B8]">1920×1080 px · {repeatMode}</div>
            </div>
            <Download className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            onClick={() => exportVectorSvg(quant, screens, patternName)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0A0B0F] hover:bg-[#1C2030] border border-[#252A3D] hover:border-[#D4AF37]/60 transition-all text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1C2030] flex items-center justify-center text-emerald-400 shrink-0">
              <FileCode2 className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F5F7]">SVG Vector Trace</div>
              <div className="text-[10px] font-mono text-[#94A3B8]">
                Quantized {screens.filter((s) => s.visible).length} grouped screen layers
              </div>
            </div>
            <Download className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            onClick={handleDownloadBoard}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0A0B0F] hover:bg-[#1C2030] border border-[#252A3D] hover:border-[#D4AF37]/60 transition-all text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1C2030] flex items-center justify-center text-[#D4AF37] shrink-0">
              <ClipboardCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F5F7]">Mill Spec Board PNG</div>
              <div className="text-[10px] font-mono text-[#94A3B8]">1600×1100 px · Factory Handoff</div>
            </div>
            <Download className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            onClick={handleDownloadJson}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0A0B0F] hover:bg-[#1C2030] border border-[#252A3D] hover:border-[#D4AF37]/60 transition-all text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1C2030] flex items-center justify-center text-violet-400 shrink-0">
              <FileJson className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F5F7]">Spec JSON</div>
              <div className="text-[10px] font-mono text-[#94A3B8]">Machine-readable PLM / Mill payload</div>
            </div>
            <Download className="w-4 h-4 text-[#94A3B8]" />
          </button>
        </div>

        <div className="rounded-xl bg-[#0A0B0F] border border-[#252A3D] p-3.5 text-[11px] text-[#94A3B8] space-y-1.5">
          <div className="font-mono text-[#F4F5F7] text-[10px] uppercase tracking-wider">
            Zero-Training IP Guarantee
          </div>
          <p>
            All quantization, vector tracing, and spec generation runs 100% locally in your browser. Zero uploads to
            third-party training servers.
          </p>
        </div>
      </aside>
    </div>
  );
};
