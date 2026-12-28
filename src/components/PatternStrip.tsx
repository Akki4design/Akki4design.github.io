import React from 'react';
import { Upload, Sparkles } from 'lucide-react';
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
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f && f.type.startsWith('image/')) {
      onUploadFile(f);
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="h-16 shrink-0 bg-[#0E1017] border-b border-[#252A3D] px-4 flex items-center gap-3 overflow-x-auto"
    >
      <div className="shrink-0 pr-2 border-r border-[#252A3D]">
        <div className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">Motif Library</div>
        <div className="text-[11px] text-[#D4AF37] font-medium">{patterns.length} Active</div>
      </div>

      <div className="flex items-center gap-2.5">
        {patterns.map((p) => {
          const active = p.id === activeId;
          return (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className={`group flex items-center gap-2.5 pr-3 pl-1.5 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#1C2030] border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.18)]'
                  : 'bg-[#13161F] border-[#252A3D] hover:border-[#3A4260]'
              }`}
            >
              <img
                src={p.thumbnailUrl}
                alt={p.name}
                className="w-9 h-9 rounded object-cover border border-white/10"
              />
              <div className="text-left max-w-[140px]">
                <div className="text-xs font-medium text-[#F4F5F7] truncate flex items-center gap-1">
                  {p.origin === 'ai-generated' || p.origin === 'synthesized' ? (
                    <Sparkles className="w-3 h-3 text-[#22D3EE] shrink-0" />
                  ) : null}
                  <span className="truncate">{p.name}</span>
                </div>
                <div className="text-[10px] text-[#94A3B8] truncate">{p.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="ml-auto hidden lg:flex items-center gap-1.5 text-[11px] text-[#94A3B8] shrink-0 pl-3 border-l border-[#252A3D]">
        <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>Drop any fabric PNG/JPG here</span>
      </div>
    </div>
  );
};
