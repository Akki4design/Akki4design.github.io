import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Palette, Grid2X2, Download, RotateCcw } from 'lucide-react';
import type { ColorScreen, QuantizationResult, RepeatMode } from '../types';
import { applyPresetToScreens, COLORWAY_PRESETS, renderRecoloredCanvas } from '../engine/colorEngine';
import { renderRepeatToCanvas } from '../engine/repeatEngine';
import { downloadCanvasPng, renderBuyerSheetCanvas } from '../engine/exportEngine';

interface ColorwayLabProps {
  quant: QuantizationResult;
  screens: ColorScreen[];
  activePresetId: string;
  onApplyPreset: (presetId: string) => void;
  onRemapColor: (index: number, hex: string) => void;
  repeatMode: RepeatMode;
  scalePct: number;
  patternName: string;
}

export const ColorwayLab: React.FC<ColorwayLabProps> = ({
  quant,
  screens,
  activePresetId,
  onApplyPreset,
  onRemapColor,
  repeatMode,
  scalePct,
  patternName,
}) => {
  const [buyerSheetView, setBuyerSheetView] = useState(false);
  const liveCanvasRef = useRef<HTMLCanvasElement>(null);

  const recoloredTile = useMemo(() => renderRecoloredCanvas(quant, screens, 512), [quant, screens]);

  useEffect(() => {
    if (buyerSheetView) return;
    const c = liveCanvasRef.current;
    if (!c) return;
    renderRepeatToCanvas(c, recoloredTile, {
      mode: repeatMode,
      scalePct: Math.min(110, scalePct),
      rotationDeg: 0,
      seamlessBlend: false,
      showGrid: false,
      panX: 0,
      panY: 0,
      zoom: 1,
      splitPct: null,
    });
  }, [recoloredTile, repeatMode, scalePct, buyerSheetView]);

  const sixWayCards = useMemo(() => {
    if (!buyerSheetView) return [];
    return COLORWAY_PRESETS.slice(0, 6).map((preset) => {
      const mapped = applyPresetToScreens(screens, preset);
      const tile = renderRecoloredCanvas(quant, mapped, 256);
      const prev = document.createElement('canvas');
      prev.width = 360;
      prev.height = 240;
      renderRepeatToCanvas(prev, tile, {
        mode: repeatMode,
        scalePct: 60,
        rotationDeg: 0,
        seamlessBlend: false,
        showGrid: false,
        panX: 0,
        panY: 0,
        zoom: 1,
        splitPct: null,
      });
      return {
        preset,
        screens: mapped,
        dataUrl: prev.toDataURL('image/png'),
      };
    });
  }, [buyerSheetView, quant, screens, repeatMode]);

  const handleExportBuyerSheet = () => {
    const sheet = renderBuyerSheetCanvas(quant, screens, repeatMode, patternName);
    downloadCanvasPng(sheet, `${patternName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-6way-buyer-sheet.png`);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
      {/* Main Viewport: Live Recolored Canvas OR 6-Way Buyer Sheet Grid */}
      <div className="flex-1 bg-[#0A0B0F] p-5 overflow-y-auto flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBuyerSheetView(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                !buyerSheetView
                  ? 'bg-[#1C2030] text-[#F4F5F7] border border-[#D4AF37]/50'
                  : 'bg-[#13161F] text-[#94A3B8] border border-[#252A3D]'
              }`}
            >
              Live Recolor Canvas
            </button>
            <button
              onClick={() => setBuyerSheetView(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                buyerSheetView
                  ? 'bg-[#1C2030] text-[#22D3EE] border border-[#22D3EE]/50'
                  : 'bg-[#13161F] text-[#94A3B8] border border-[#252A3D]'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              6-Way Buyer Sheet View
            </button>
          </div>

          <button
            onClick={handleExportBuyerSheet}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#0A0B0F] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export 6-Way Buyer Sheet PNG
          </button>
        </div>

        {!buyerSheetView ? (
          <div className="flex-1 rounded-2xl overflow-hidden border border-[#252A3D] bg-[#13161F] min-h-[360px] flex items-center justify-center">
            <canvas ref={liveCanvasRef} width={960} height={600} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {sixWayCards.map((card, idx) => (
              <div
                key={card.preset.id}
                onClick={() => {
                  onApplyPreset(card.preset.id);
                  setBuyerSheetView(false);
                }}
                className="group bg-[#13161F] border border-[#252A3D] hover:border-[#D4AF37] rounded-xl overflow-hidden cursor-pointer transition-all"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#0A0B0F]">
                  <img
                    src={card.dataUrl}
                    alt={card.preset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F4F5F7]">
                      0{idx + 1} · {card.preset.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity">
                      APPLY →
                    </span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5">{card.preset.description}</p>
                  <div className="flex items-center gap-1 mt-2.5">
                    {card.screens.map((sc, si) => (
                      <div
                        key={si}
                        className="h-3.5 flex-1 rounded-sm border border-white/15"
                        style={{ backgroundColor: sc.currentHex }}
                        title={`${sc.textileName} (${sc.currentHex})`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Inspector: Seasonal Palettes + Per-Channel Remapper */}
      <aside className="w-full lg:w-84 shrink-0 bg-[#13161F] border-t lg:border-t-0 lg:border-l border-[#252A3D] p-4 overflow-y-auto space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" /> Colorway Lab
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Click any extracted screen swatch to remap live, or apply a seasonal colorway.
            </p>
          </div>
          <button
            onClick={() => onApplyPreset('original')}
            className="p-1.5 rounded-lg bg-[#1C2030] text-[#94A3B8] hover:text-[#F4F5F7] cursor-pointer"
            title="Reset to Original Palette"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Curated Seasonal Palettes */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
            Curated Seasonal Palettes
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {COLORWAY_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onApplyPreset(preset.id)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activePresetId === preset.id
                    ? 'bg-[#1C2030] border-[#D4AF37]'
                    : 'bg-[#0A0B0F] border-[#252A3D] hover:border-[#3A4260]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F4F5F7]">{preset.name}</span>
                  {preset.palette.length > 0 && (
                    <div className="flex items-center gap-0.5">
                      {preset.palette.slice(0, 5).map((hex, i) => (
                        <span
                          key={i}
                          className="w-3.5 h-3.5 rounded-sm border border-white/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-[#94A3B8] mt-0.5">{preset.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Channel Color Remapping */}
        <div className="space-y-2 pt-2 border-t border-[#252A3D]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
            Custom Channel Remap
          </div>
          <div className="space-y-1.5">
            {screens.map((sc, idx) => (
              <label
                key={idx}
                className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-[#0A0B0F] border border-[#252A3D] hover:border-[#3A4260] cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="color"
                    value={sc.currentHex}
                    onChange={(e) => onRemapColor(idx, e.target.value.toUpperCase())}
                    className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#F4F5F7] truncate">{sc.textileName}</div>
                    <div className="text-[10px] font-mono text-[#94A3B8]">
                      SCR 0{idx + 1} · {sc.coveragePct}%
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#22D3EE]">{sc.currentHex}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
