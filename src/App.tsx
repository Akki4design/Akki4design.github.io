import React, { useEffect, useMemo, useState } from 'react';
import { Grid3X3, Layers, Palette, Camera, ClipboardCheck, Loader2 } from 'lucide-react';
import type {
  AppMode,
  ColorScreen,
  FabricFinish,
  MockupProduct,
  PatternItem,
  RepeatMode,
  StudioTool,
} from './types';
import { createPatternFromUrl, loadPhotorealisticPatterns } from './engine/motifs';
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
import { ShowcaseView } from './components/ShowcaseView';
import { PatternStrip } from './components/PatternStrip';
import { RepeatLab } from './components/RepeatLab';
import { PressScreens } from './components/PressScreens';
import { ColorwayLab } from './components/ColorwayLab';
import { MockupStudio } from './components/MockupStudio';
import { SpecBoard } from './components/SpecBoard';
import { BlueprintView } from './components/BlueprintView';
import { AIGenerateModal } from './components/AIGenerateModal';

const RAIL_TOOLS: Array<{
  id: StudioTool;
  label: string;
  short: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'repeat', label: 'Repeat Lab', short: 'Repeat', icon: Grid3X3 },
  { id: 'screens', label: 'Press Screens', short: 'Screens', icon: Layers },
  { id: 'colorway', label: 'Colorway Lab', short: 'Colorway', icon: Palette },
  { id: 'mockup', label: 'Product Preview', short: 'Preview', icon: Camera },
  { id: 'spec', label: 'Spec Board', short: 'Spec', icon: ClipboardCheck },
];

export const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('showcase');
  const [tool, setTool] = useState<StudioTool>('repeat');

  const [patterns, setPatterns] = useState<PatternItem[]>([]);
  const [loadingPatterns, setLoadingPatterns] = useState(true);
  const [activePatternId, setActivePatternId] = useState<string>('banarasi-zari');

  // Repeat Lab state
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('half-drop');
  const [scalePct, setScalePct] = useState<number>(75);
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [seamlessBlend, setSeamlessBlend] = useState<boolean>(false);

  // Press Screens & Colorway state
  const [screenCount, setScreenCount] = useState<number>(6);
  const [activePresetId, setActivePresetId] = useState<string>('original');
  const [screenOverrides, setScreenOverrides] = useState<
    Record<number, { hex?: string; visible?: boolean }>
  >({});

  // Mockup state
  const [mockupProduct, setMockupProduct] = useState<MockupProduct>('saree');
  const [fabricFinish, setFabricFinish] = useState<FabricFinish>('silk');

  // AI modal
  const [aiOpen, setAiOpen] = useState(false);

  // Load real photorealistic WebP textile prints once on mount
  useEffect(() => {
    let mounted = true;
    loadPhotorealisticPatterns()
      .then((loaded) => {
        if (!mounted) return;
        setPatterns(loaded);
        if (loaded[0]) setActivePatternId(loaded[0].id);
      })
      .finally(() => {
        if (mounted) setLoadingPatterns(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const activePattern = useMemo(
    () => patterns.find((p) => p.id === activePatternId) ?? patterns[0] ?? null,
    [patterns, activePatternId]
  );

  // K-Means screen quantization
  const quant = useMemo(() => {
    if (!activePattern) return null;
    return quantizePattern(activePattern.canvas, screenCount);
  }, [activePattern, screenCount]);

  // Apply preset + manual overrides
  const screens: ColorScreen[] = useMemo(() => {
    if (!quant) return [];
    const preset = COLORWAY_PRESETS.find((p) => p.id === activePresetId);
    const baseScreens =
      preset && preset.id !== 'original'
        ? applyPresetToScreens(quant.screens, preset)
        : quant.screens;

    return baseScreens.map((s) => {
      const ov = screenOverrides[s.index];
      if (!ov) return s;
      const nextHex = ov.hex ?? s.currentHex;
      const rgb = hexToRgb(nextHex);
      return {
        ...s,
        currentHex: nextHex,
        rgb,
        textileName: ov.hex ? nearestTextileName(rgb) : s.textileName,
        visible: ov.visible !== undefined ? ov.visible : s.visible,
      };
    });
  }, [quant, activePresetId, screenOverrides]);

  // Live working tile (recolored when a colorway/override is active; otherwise full-fidelity photo scan)
  const workingTile = useMemo(() => {
    if (!activePattern) return null;
    const isModified =
      activePresetId !== 'original' || Object.keys(screenOverrides).length > 0;
    if (!isModified || !quant) return activePattern.canvas;
    return renderRecoloredCanvas(quant, screens, 768);
  }, [activePattern, activePresetId, screenOverrides, quant, screens]);

  const cost = useMemo(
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
    const current = screens.find((s) => s.index === index);
    if (!current) return;
    setScreenOverrides((prev) => ({
      ...prev,
      [index]: { ...prev[index], visible: !current.visible },
    }));
  };

  const handleUploadFile = async (file: File) => {
    const url = URL.createObjectURL(file);
    try {
      const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 28) || 'Uploaded Textile';
      const item = await createPatternFromUrl(
        url,
        cleanName,
        'Uploaded Print · Local',
        'uploaded'
      );
      setPatterns((prev) => [item, ...prev]);
      handleSelectPattern(item.id);
      setMode('studio');
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const handlePatternCreated = (pat: PatternItem) => {
    setPatterns((prev) => [pat, ...prev]);
    handleSelectPattern(pat.id);
    setMode('studio');
  };

  const handleLaunchStudio = (targetTool?: StudioTool) => {
    if (targetTool) setTool(targetTool);
    setMode('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#08090C] text-[#F5F3EE]">
      <TopNav
        mode={mode}
        onModeChange={(next) => {
          setMode(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAI={() => setAiOpen(true)}
        onUploadFile={handleUploadFile}
      />

      {mode === 'showcase' && (
        <ShowcaseView
          onLaunchStudio={handleLaunchStudio}
          onOpenBlueprint={() => {
            setMode('blueprint');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {mode === 'blueprint' && (
        <BlueprintView onLaunchStudio={() => handleLaunchStudio('repeat')} />
      )}

      {mode === 'studio' && (
        <div className="flex h-[calc(100vh-4rem)] min-h-[620px] flex-col overflow-hidden">
          {loadingPatterns || !activePattern || !workingTile || !quant ? (
            <div className="studio-dot-grid flex flex-1 items-center justify-center">
              <div className="flex items-center gap-3 rounded-full border border-white/[0.1] bg-[#0C0E13] px-5 py-2.5 text-xs text-[#B7BAC4]">
                <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                Loading photorealistic textile library…
              </div>
            </div>
          ) : (
            <>
              <div className="flex min-h-0 flex-1 overflow-hidden">
                {/* Slim Lightroom-style Left Icon Rail */}
                <aside className="flex w-16 shrink-0 flex-col items-center gap-1.5 border-r border-white/[0.08] bg-[#08090C] py-4 sm:w-[74px]">
                  {RAIL_TOOLS.map((t) => {
                    const Icon = t.icon;
                    const active = tool === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTool(t.id)}
                        title={t.label}
                        className={`group flex w-12 flex-col items-center gap-1 rounded-xl py-2.5 transition-all sm:w-14 ${
                          active
                            ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#E8CF82]'
                            : 'border border-transparent text-[#7D8290] hover:bg-white/[0.04] hover:text-[#F5F3EE]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="font-mono text-[9px] tracking-wider uppercase">
                          {t.short}
                        </span>
                      </button>
                    );
                  })}
                </aside>

                {/* Active Workspace View */}
                <main className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-[#06070A]">
                  {tool === 'repeat' && (
                    <RepeatLab
                      sourceTile={workingTile}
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
                  {tool === 'screens' && (
                    <PressScreens
                      quant={quant}
                      screens={screens}
                      screenCount={screenCount}
                      onScreenCountChange={handleScreenCountChange}
                      onToggleScreen={handleToggleScreen}
                      cost={cost}
                      patternName={activePattern.name}
                    />
                  )}
                  {tool === 'colorway' && (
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
                  {tool === 'mockup' && (
                    <MockupStudio
                      sourceTile={workingTile}
                      product={mockupProduct}
                      onProductChange={setMockupProduct}
                      finish={fabricFinish}
                      onFinishChange={setFabricFinish}
                      scalePct={scalePct}
                      patternName={activePattern.name}
                    />
                  )}
                  {tool === 'spec' && (
                    <SpecBoard
                      sourceTile={workingTile}
                      quant={quant}
                      screens={screens}
                      patternName={activePattern.name}
                      repeatMode={repeatMode}
                      scalePct={scalePct}
                      rotationDeg={rotationDeg}
                      seamlessBlend={seamlessBlend}
                      finish={fabricFinish}
                      cost={cost}
                    />
                  )}
                </main>
              </div>

              {/* Bottom Real Textile Filmstrip */}
              <PatternStrip
                patterns={patterns}
                activeId={activePattern.id}
                onSelect={handleSelectPattern}
                onUploadFile={handleUploadFile}
              />
            </>
          )}
        </div>
      )}

      <AIGenerateModal
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onPatternCreated={handlePatternCreated}
      />
    </div>
  );
};
