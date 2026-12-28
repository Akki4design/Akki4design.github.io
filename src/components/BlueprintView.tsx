import React, { useState } from 'react';
import { Compass, Layers, Sparkles, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BLUEPRINT_CAPABILITIES, COMPETITIVE_MATRIX, type BlueprintCapability } from '../data/blueprintData';

interface BlueprintViewProps {
  onLaunchStudio: () => void;
}

type TierFilter = 'all' | BlueprintCapability['tier'];

export const BlueprintView: React.FC<BlueprintViewProps> = ({ onLaunchStudio }) => {
  const [filter, setFilter] = useState<TierFilter>('all');

  const filtered =
    filter === 'all' ? BLUEPRINT_CAPABILITIES : BLUEPRINT_CAPABILITIES.filter((c) => c.tier === filter);

  const tierBadge = (tier: BlueprintCapability['tier']) => {
    switch (tier) {
      case 'common':
        return { label: 'Common · Table Stakes', cls: 'bg-[#1C2030] text-[#94A3B8] border-[#252A3D]' };
      case 'uncommon-td':
        return { label: 'Uncommon · Mill Edge', cls: 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40' };
      case 'uncommon-myth':
        return { label: 'Uncommon · Brand Edge', cls: 'bg-violet-500/15 text-violet-300 border-violet-500/40' };
      case 'futuristic':
        return { label: 'Futuristic · AKKI Leap', cls: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40' };
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0B0F] p-6 lg:p-10">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Hero Header */}
        <section className="rounded-2xl bg-gradient-to-br from-[#13161F] via-[#13161F] to-[#1A1F30] border border-[#252A3D] p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#1C2030] border border-[#D4AF37]/35 text-[11px] font-mono text-[#D4AF37]">
              <Compass className="w-3.5 h-3.5" />
              AKKI COMPETITIVE ARCHITECTURE · BENCHMARKED DEC 2026
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#F4F5F7] tracking-tight">
              Bridging the Mill Press Floor &amp; the Fashion Brand Studio
            </h1>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Textile Designer AI owns industrial screen separation and Indian layout grammars; MYTH AI owns collection
              planning, CAD flats, and campaign shoots. <strong className="text-[#F4F5F7]">AKKI</strong> unifies both
              in one local-first dark React studio with real-time mill economics and zero-training IP privacy.
            </p>
          </div>
          <button
            onClick={onLaunchStudio}
            className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0A0B0F] text-sm font-semibold shadow-[0_0_24px_rgba(212,175,55,0.25)] cursor-pointer"
          >
            Open Live Studio
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* Competitive Matrix Table */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
            <Layers className="w-4 h-4" />
            Verified Competitive Matrix
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#252A3D] bg-[#13161F]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#252A3D] bg-[#1C2030]/60 text-[11px] font-mono uppercase text-[#94A3B8]">
                  <th className="p-3.5">Dimension</th>
                  <th className="p-3.5">Textile Designer AI</th>
                  <th className="p-3.5">MYTH AI (5.0)</th>
                  <th className="p-3.5 text-[#D4AF37]">AKKI Studio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#252A3D]">
                {COMPETITIVE_MATRIX.map((row) => (
                  <tr key={row.dimension} className="hover:bg-[#1C2030]/35">
                    <td className="p-3.5 font-semibold text-[#F4F5F7] whitespace-nowrap">{row.dimension}</td>
                    <td className="p-3.5 text-[#94A3B8]">{row.td}</td>
                    <td className="p-3.5 text-[#94A3B8]">{row.myth}</td>
                    <td className="p-3.5 text-[#F4F5F7] font-medium">{row.akki}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Common / Uncommon / Futuristic Capability Explorer */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">
              <Sparkles className="w-4 h-4" />
              Common · Uncommon · Futuristic Capability Matrix
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'All (17)'],
                  ['common', 'Common'],
                  ['uncommon-td', 'Uncommon · Mill'],
                  ['uncommon-myth', 'Uncommon · Brand'],
                  ['futuristic', 'Futuristic · AKKI'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setFilter(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    filter === id
                      ? 'bg-[#1C2030] border-[#D4AF37] text-[#F4F5F7]'
                      : 'bg-[#13161F] border-[#252A3D] text-[#94A3B8] hover:text-[#F4F5F7]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => {
              const badge = tierBadge(item.tier);
              const isLive = item.phase === 'Phase 1 (Live)';
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#13161F] border border-[#252A3D] p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${badge.cls}`}>
                        {badge.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono flex items-center gap-1 ${
                          isLive ? 'text-emerald-400' : 'text-[#94A3B8]'
                        }`}
                      >
                        {isLive && <CheckCircle2 className="w-3 h-3" />}
                        {item.phase}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#F4F5F7]">{item.title}</h3>
                    <p className="text-xs text-[#94A3B8]">
                      <span className="text-[#64748B] font-mono uppercase text-[10px] mr-1">Benchmark:</span>
                      {item.benchmark}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-[#252A3D] text-xs text-[#F4F5F7]">
                    <span className="text-[#D4AF37] font-mono uppercase text-[10px] mr-1.5">AKKI Edge:</span>
                    {item.akkiEdge}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer IP & Architecture Note */}
        <footer className="rounded-2xl bg-[#13161F] border border-[#252A3D] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#22D3EE] shrink-0" />
            <span>
              Full research blueprint archived in <code className="font-mono text-[#F4F5F7]">docs/AKKI_BLUEPRINT.md</code>{' '}
              · Deployed on GitHub Pages at <span className="font-mono text-[#D4AF37]">akki4design.github.io</span>.
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#64748B]">AI VERSE STUDIOS · 2026</span>
        </footer>
      </div>
    </div>
  );
};
