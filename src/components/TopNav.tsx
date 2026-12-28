import React from 'react';
import { ArrowRight, Sparkles, Upload } from 'lucide-react';
import type { AppMode } from '../types';

interface TopNavProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onOpenAI: () => void;
  onUploadFile: (file: File) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  mode,
  onModeChange,
  onOpenAI,
  onUploadFile,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#08090C]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-10">
        {/* Left: Editorial Wordmark */}
        <button
          type="button"
          onClick={() => onModeChange('showcase')}
          className="group flex items-baseline gap-3 text-left focus:outline-none"
        >
          <span className="font-serif text-[26px] font-semibold tracking-[0.22em] text-[#F5F3EE] transition-colors group-hover:text-[#D4AF37]">
            AKKI
          </span>
          <span className="hidden text-[10px] font-medium tracking-[0.24em] text-[#8E93A0] uppercase sm:inline">
            TEXTILE AI STUDIO
          </span>
        </button>

        {/* Center: Minimal Pill Navigation */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-1 rounded-full border border-white/[0.09] bg-white/[0.03] p-1"
        >
          {(
            [
              { id: 'showcase', label: 'Showcase' },
              { id: 'studio', label: 'Live Studio' },
              { id: 'blueprint', label: 'Blueprint' },
            ] as Array<{ id: AppMode; label: string }>
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onModeChange(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  active
                    ? 'bg-[#F5F3EE] text-[#08090C] shadow-sm'
                    : 'text-[#A0A5B1] hover:text-[#F5F3EE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Context-aware Action */}
        <div className="flex items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                onUploadFile(f);
                e.target.value = '';
              }
            }}
          />

          {mode === 'studio' ? (
            <>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="hidden items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#E5E2DC] transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:flex"
              >
                <Upload className="h-3.5 w-3.5 text-[#D4AF37]" />
                Upload Print
              </button>
              <button
                type="button"
                onClick={onOpenAI}
                className="flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-semibold text-[#08090C] transition-all hover:bg-[#E1BE4E]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI Generate
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onModeChange('studio')}
              className="flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#08090C] transition-all hover:bg-[#E1BE4E]"
            >
              Open Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
