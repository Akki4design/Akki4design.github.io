import React, { useRef } from 'react';
import { Upload, Sparkles, Download, Layers, Compass } from 'lucide-react';
import type { AppMode } from '../types';

interface TopNavProps {
  mode: AppMode;
  onModeChange: (m: AppMode) => void;
  onUploadFile: (file: File) => void;
  onOpenAIModal: () => void;
  onQuickExport: () => void;
  activePatternName: string;
}

export const TopNav: React.FC<TopNavProps> = ({
  mode,
  onModeChange,
  onUploadFile,
  onOpenAIModal,
  onQuickExport,
  activePatternName,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <header className="h-14 shrink-0 bg-[#13161F] border-b border-[#252A3D] px-4 flex items-center justify-between gap-3 z-20">
      {/* Left: Brand Wordmark + Mode Switcher */}
      <div className="flex items-center gap-5 min-w-0">
        <div className="flex items-center gap-2.5 select-none">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6A14] flex items-center justify-center shadow-[0_0_16px_rgba(212,175,55,0.25)]">
            <span className="font-serif font-bold text-[#0A0B0F] text-lg leading-none">A</span>
          </div>
          <div className="leading-tight">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl font-bold tracking-[0.14em] text-[#F4F5F7]">AKKI</span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-[#1C2030] text-[#D4AF37] border border-[#D4AF37]/30">
                Studio v1
              </span>
            </div>
            <p className="hidden md:block text-[10px] text-[#94A3B8] tracking-wide">
              AI Textile &amp; Fashion Design Engine
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <nav className="flex items-center bg-[#0A0B0F] p-1 rounded-lg border border-[#252A3D]">
          <button
            onClick={() => onModeChange('studio')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              mode === 'studio'
                ? 'bg-[#1C2030] text-[#F4F5F7] shadow-sm border border-[#D4AF37]/40'
                : 'text-[#94A3B8] hover:text-[#F4F5F7]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
            Studio
          </button>
          <button
            onClick={() => onModeChange('blueprint')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              mode === 'blueprint'
                ? 'bg-[#1C2030] text-[#F4F5F7] shadow-sm border border-[#22D3EE]/40'
                : 'text-[#94A3B8] hover:text-[#F4F5F7]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#22D3EE]" />
            Blueprint
          </button>
        </nav>

        <div className="hidden xl:flex items-center gap-2 text-xs text-[#94A3B8] truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
          <span className="truncate font-mono text-[11px]">ACTIVE: {activePatternName}</span>
        </div>
      </div>

      {/* Right: Studio Actions */}
      <div className="flex items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onUploadFile(f);
            e.target.value = '';
          }}
        />
        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1C2030] hover:bg-[#252B40] text-[#F4F5F7] border border-[#252A3D] transition-colors cursor-pointer"
          title="Upload any PNG, JPG, or WebP fabric/motif"
        >
          <Upload className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="hidden sm:inline">Upload Fabric</span>
        </button>

        <button
          onClick={onOpenAIModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1C2030] hover:bg-[#252B40] text-[#22D3EE] border border-[#22D3EE]/35 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Generate</span>
        </button>

        <button
          onClick={onQuickExport}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D4AF37] hover:bg-[#E2BF4E] text-[#0A0B0F] transition-colors shadow-[0_0_16px_rgba(212,175,55,0.2)] cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Pack</span>
        </button>
      </div>
    </header>
  );
};
