import React from 'react';
import { Plus } from 'lucide-react';
import type { PatternItem } from '../types';

interface PatternStripProps {
  patterns: PatternItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onUploadFile: (file: File) => void;
}

export const PatternStrip: React.FC<PatternStripProps> = ({
  patterns,
  activeId,
  onSelect,
  onUploadFile,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="border-t border-white/[0.08] bg-[#08090C]/95 px-4 py-2.5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 overflow-x-auto">
        <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.2em] text-[#6F7482] uppercase sm:inline">
          Textile Library
        </span>

        <div className="flex items-center gap-2">
          {patterns.map((p) => {
            const active = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelect(p.id)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-all ${
                  active
                    ? 'border-[#D4AF37]/70 bg-white/[0.06]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <img
                  src={p.thumbnailUrl}
                  alt={p.name}
                  className="h-9 w-9 rounded-lg border border-white/10 object-cover"
                />
                <div className="pr-1.5">
                  <div
                    className={`text-xs font-medium ${
                      active ? 'text-[#F5F3EE]' : 'text-[#A5AAB6] group-hover:text-[#F5F3EE]'
                    }`}
                  >
                    {p.name}
                  </div>
                  <div className="font-mono text-[9px] text-[#757A88]">
                    {p.subtitle}
                  </div>
                </div>
              </button>
            );
          })}

          <input
            ref={inputRef}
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

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-[50px] shrink-0 items-center gap-2 rounded-xl border border-dashed border-white/[0.16] bg-white/[0.02] px-4 text-xs font-medium text-[#A5AAB6] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F5F3EE]"
          >
            <Plus className="h-3.5 w-3.5 text-[#D4AF37]" />
            Upload Print
          </button>
        </div>
      </div>
    </div>
  );
};
