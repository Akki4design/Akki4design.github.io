import React, { useMemo, useState } from 'react';
import { Grid3X3, Layers, Palette, Shirt, ClipboardCheck } from 'lucide-react';
import type {
  AppMode,
  ColorScreen,
  FabricFinish,
  MockupProduct,
  PatternItem,
  RepeatMode,
  StudioTool,
} from './types';
import { generateBuiltInPatterns } from './engine/motifs';
import {
  applyPresetToScreens,
  COLORWAY_PRESETS,
  computeMillCost,
  hexToRgb,
  nearestTextileName,
  quantizePattern,
  renderRecoloredCanvas,
} from './engine/colorEngine';
import { TopNav } from './components/TopNav';
import { PatternStrip } from './components/PatternStrip';
import { RepeatLab } from './components/RepeatLab';
import { PressScreens } from './components/PressScreens';
import { ColorwayLab } from './components/ColorwayLab';
import { MockupStudio } from './components/MockupStudio';
import { SpecBoard } from './components/SpecBoard';
import { BlueprintView } from './components/BlueprintView';
import { AIGenerateModal } from './components/AIGenerateModal';

const RAIL_TOOLS: Array<{ id: StudioTool; label: string; short: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'repeat', label: 'Repeat Lab', short: 'Repeat', icon: Grid3X3 },
  { id: 'screens', label: 'Press Screens', short: 'Screens', icon: Layers },
  { id: 'colorway', label: 'Colorway Lab', short: 'Colorway', icon: Palette },
  { id: 'mockup', label: 'Mockup Studio', short: 'Mockup', icon: Shirt },
  { id: 'spec', label: 'Spec & Export', short: 'Spec', icon: ClipboardCheck },
];

export function App() {
  const [mode, setMode] = useState<AppMode>('studio');
  const [activeTool, setActiveTool] = useState<StudioTool>('repeat');
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // Built-in 5 high-res procedural textile motifs
  const [patterns, setPatterns] = useState<PatternItem[]>(() => generateBuiltInPatterns());
  const [activePatternId, setActivePatternId] = useState<string>(() => 'banarasi-zari');

  // Repeat parameters
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('half-drop');
  const [scalePct, setScalePct] = useState(85);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [seamlessBlend, setSeamlessBlend] = useState(false);

  // K-Means screen separation & colorway state
  const [screenCount, setScreenCount] = useState(6);
  const [activePresetId, setActivePresetId] = useState('original');
  const [screenOverrides, setScreenOverrides] = useState<Record<number, { hex?: string; visible?: boolean }>>({});

  // Mockup state
  const [mockupProduct, setMockupProduct] = useState<MockupProduct>('saree');
  const [fabricFinish, setFabricFinish] = useState<FabricFinish>('silk');

  const activePattern = useMemo(
    () => patterns.find((p) => p.id === activePatternId) ?? patterns[0],
    [patterns, activePatternId]
  );

  // Run fast client-side K-Means++ whenever active pattern or screen count changes
  const quant = useMemo(
    () => quantizePattern(activePattern.canvas, screenCount),
    [activePattern, screenCount]
  );

  // Derive active screens by applying seasonal preset + user overrides
  const screens: ColorScreen[] = useMemo(() => {
    const preset = COLORWAY_PRESETS.find((p) => p.id === activePresetId) ?? COLORWAY_PRESETS[0];
    const presetApplied = applyPresetToScreens(quant.screens, preset);
    return presetApplied.map((sc, idx) => {
      const ov = screenOverrides[idx];
      if (!ov) return sc;
      const nextHex = ov.hex ?? sc.currentHex;
      const rgb = hexToRgb(nextHex);
      return {
        ...sc,
        currentHex: nextHex,
        rgb,
        textileName: nearestTextileName(rgb),
        visible: ov.visible ?? sc.visible,
      };
    });
  }, [quant, activePresetId, screenOverrides]);

  // Active live tile: use raw high-res pattern when in original unmodified palette, else use recolored quantized canvas
  const isModifiedPalette =
    activePresetId !== 'original' || Object.keys(screenOverrides).length > 0;

  const activeWorkingTile = useMemo(() => {
    if (!isModifiedPalette) return activePattern.canvas;
    return renderRecoloredCanvas(quant, screens, 512);
  }, [isModifiedPalette, activePattern, quant, screens]);

  const millCost = useMemo(
    () => computeMillCost(screens, repeatMode, scalePct),
    [screens, repeatMode, scalePct]
  );

  const handleSelectPattern = (id: string) => {
    setActivePatternId(id);
    setActivePresetId('original');
    setScreenOverrides({});
  };

  const handleScreenCountChange = (k: number) => {
    setScreenCount(k);
    setScreenOverrides({});
  };

  const handleApplyPreset = (presetId: string) => {
    setActivePresetId(presetId);
    setScreenOverrides({});
  };

  const handleRemapColor = (index: number, hex: string) => {
    setScreenOverrides((prev) => ({
      ...prev,
      [index]: { ...prev[index], hex },
    }));
  };

  const handleToggleScreen = (index: number) => {
    const currentVisible = screens[index]?.visible ?? true;
    setScreenOverrides((prev) => ({
      ...prev,
      [index]: { ...prev[index], visible: !currentVisible },
    }));
  };

  const handleUploadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d')!;
      // Center-crop square
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      ctx.drawImage(img, sx, sy, side, side, 0, 0, 512, 512);
      URL.revokeObjectURL(url);

      const cleanName = file.name.replace(/.[^.]+$/, '');
      const item: PatternItem = {
        id: 'upload-' + Date.now(),
        name: cleanName.slice(0, 26),
        subtitle: `Uploaded · ${img.width}×${img.height}px`,
        origin: 'uploaded',
        canvas: c,
        thumbnailUrl: c.toDataURL('image/png'),
      };
      setPatterns((prev) => [item, ...prev]);
      handleSelectPattern(item.id);
      setMode('studio');
    };
    img.src = url;
  };

  const handlePatternCreated = (item: PatternItem) => {
    setPatterns((prev) => [item, ...prev]);
    handleSelectPattern(item.id);
    setMode('studio');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#0A0B0F] text-[#F4F5F7] overflow-hidden">
      <TopNav
        mode={mode}
        onModeChange={setMode}
        onUploadFile={handleUploadFile}
        onOpenAIModal={() => setAiModalOpen(true)}
        onQuickExport={() => {
          setMode('studio');
          setActiveTool('spec');
        }}
        activePatternName={activePattern.name}
      />

      {mode === 'blueprint' ? (
        <BlueprintView onLaunchStudio={() => setMode('studio')} />
      ) : (
        <>
          <PatternStrip
            patterns={patterns}
            activeId={activePattern.id}
            onSelect={handleSelectPattern}
            onUploadFile={handleUploadFile}
          />

          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            {/* Left Tool Rail */}
            <nav className="md:w-20 shrink-0 bg-[#13161F] border-b md:border-b-0 md:border-r border-[#252A3D] flex md:flex-col items-center justify-around md:justify-start py-1.5 md:py-3 px-2 gap-1.5 overflow-x-auto">
              {RAIL_TOOLS.map((t) => {
                const Icon = t.icon;
                const active = activeTool === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTool(t.id)}
                    className={`flex flex-col items-center justify-center gap-1 px-3 md:px-1.5 py-2 md:w-16 rounded-xl border transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-[#1C2030] border-[#D4AF37]/70 text-[#D4AF37] shadow-[0_0_14px_rgba(212,175,55,0.14)]'
                        : 'bg-transparent border-transparent text-[#94A3B8] hover:text-[#F4F5F7] hover:bg-[#1C2030]/50'
                    }`}
                    title={t.label}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[10px] font-medium tracking-tight">{t.short}</span>
                  </button>
                );
              })}
            </nav>

            {/* Active Tool Workspace */}
            <main className="flex-1 flex min-h-0 overflow-hidden">
              {activeTool === 'repeat' && (
                <RepeatLab
                  sourceTile={activeWorkingTile}
                  mode={repeatMode}
                  onModeChange={setRepeatMode}
                  scalePct={scalePct}
                  onScaleChange={setScalePct}
                  rotationDeg={rotationDeg}
                  onRotationChange={setRotationDeg}
                  seamlessBlend={seamlessBlend}
                  onSeamlessBlendChange={setSeamlessBlend}
                />
              )}

              {activeTool === 'screens' && (
                <PressScreens
                  quant={quant}
                  screens={screens}
                  screenCount={screenCount}
                  onScreenCountChange={handleScreenCountChange}
                  onToggleScreen={handleToggleScreen}
                  cost={millCost}
                  patternName={activePattern.name}
                />
              )}

              {activeTool === 'colorway' && (
                <ColorwayLab
                  quant={quant}
                  screens={screens}
                  activePresetId={activePresetId}
                  onApplyPreset={handleApplyPreset}
                  onRemapColor={handleRemapColor}
                  repeatMode={repeatMode}
                  scalePct={scalePct}
                  patternName={activePattern.name}
                />
              )}

              {activeTool === 'mockup' && (
                <MockupStudio
                  sourceTile={activeWorkingTile}
                  product={mockupProduct}
                  onProductChange={setMockupProduct}
                  finish={fabricFinish}
                  onFinishChange={setFabricFinish}
                  repeatMode={repeatMode}
                  scalePct={scalePct}
                  rotationDeg={rotationDeg}
                  seamlessBlend={seamlessBlend}
                  patternName={activePattern.name}
                />
              )}

              {activeTool === 'spec' && (
                <SpecBoard
                  sourceTile={activeWorkingTile}
                  quant={quant}
                  screens={screens}
                  patternName={activePattern.name}
                  repeatMode={repeatMode}
                  scalePct={scalePct}
                  rotationDeg={rotationDeg}
                  seamlessBlend={seamlessBlend}
                  finish={fabricFinish}
                  cost={millCost}
                />
              )}
            </main>
          </div>
        </>
      )}

      <AIGenerateModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onPatternCreated={handlePatternCreated}
      />
    </div>
  );
}

export default App;
