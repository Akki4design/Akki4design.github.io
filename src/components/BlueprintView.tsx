import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BLUEPRINT_CAPABILITIES,
  COMPETITIVE_MATRIX,
  type BlueprintCapability,
} from '../data/blueprintData';

interface BlueprintViewProps {
  onLaunchStudio: () => void;
}

type TierFilter = 'all' | 'common' | 'uncommon' | 'futuristic';

export const BlueprintView: React.FC<BlueprintViewProps> = ({ onLaunchStudio }) => {
  const [filter, setFilter] = useState<TierFilter>('all');

  const filtered =
    filter === 'all'
      ? BLUEPRINT_CAPABILITIES
      : filter === 'uncommon'
      ? BLUEPRINT_CAPABILITIES.filter(
          (c) => c.tier === 'uncommon-td' || c.tier === 'uncommon-myth'
        )
      : BLUEPRINT_CAPABILITIES.filter((c) => c.tier === filter);

  const tierLabel = (tier: BlueprintCapability['tier']) => {
    if (tier === 'common') return 'Common';
    if (tier === 'uncommon-td') return 'Uncommon · Mill';
    if (tier === 'uncommon-myth') return 'Uncommon · Brand';
    return 'Futuristic';
  };

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F5F3EE]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-10 lg:py-28">
        {/* Editorial Header */}
        <div className="border-b border-white/[0.08] pb-12">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
            Architectural Blueprint · Competitive Audit
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.08] font-medium text-[#F5F3EE] sm:text-6xl">
            Bridging industrial mill precision with luxury fashion editorial.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#9EA3B0] sm:text-base">
            A structured analysis of Common table stakes, Uncommon differentiators, and
            Futuristic leaps across Textile Designer AI and MYTH AI—guiding AKKI’s
            dark-studio roadmap.
          </p>
        </div>

        {/* Competitive Matrix (Spacious Editorial Table) */}
        <section className="mt-16">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-3xl font-medium text-[#F5F3EE]">
              Competitive Matrix
            </h2>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#7D8290] uppercase">
              Verified Feature Audit
            </span>
          </div>

          <div className="mt-8 overflow-x-auto border-y border-white/[0.08]">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] font-mono text-[10px] tracking-[0.18em] text-[#7D8290] uppercase">
                  <th className="py-4 pr-6 font-medium">Dimension</th>
                  <th className="py-4 pr-6 font-medium">Textile Designer AI</th>
                  <th className="py-4 pr-6 font-medium">MYTH AI</th>
                  <th className="py-4 font-medium text-[#D4AF37]">AKKI Studio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COMPETITIVE_MATRIX.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-5 pr-6 font-medium text-[#F5F3EE]">
                      {row.dimension}
                    </td>
                    <td className="py-5 pr-6 leading-relaxed text-[#8E93A0]">
                      {row.td}
                    </td>
                    <td className="py-5 pr-6 leading-relaxed text-[#8E93A0]">
                      {row.myth}
                    </td>
                    <td className="py-5 leading-relaxed text-[#E8CF82]">
                      {row.akki}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Common / Uncommon / Futuristic Capability Index */}
        <section className="mt-20">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#F5F3EE]">
                Capability Index
              </h2>
              <p className="mt-2 text-xs text-[#8E93A0]">
                Filter by strategic tier to inspect what ships live today vs. Phase 2–3.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.02] p-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'common', label: 'Common' },
                  { id: 'uncommon', label: 'Uncommon' },
                  { id: 'futuristic', label: 'Futuristic' },
                ] as Array<{ id: TierFilter; label: string }>
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilter(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    filter === t.id
                      ? 'bg-[#F5F3EE] text-[#08090C]'
                      : 'text-[#8E93A0] hover:text-[#F5F3EE]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-white/[0.07]">
            {filtered.map((cap, idx) => (
              <div
                key={cap.id}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-[10px] text-[#6F7482]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#F5F3EE]">
                    {cap.title}
                  </h3>
                </div>
                <div className="space-y-1.5 md:col-span-6">
                  <p className="text-xs leading-relaxed text-[#D8D5CE]">
                    {cap.akkiEdge}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#7D8290]">
                    Benchmark: {cap.benchmark}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-1 md:col-span-2 md:items-end">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#D4AF37] uppercase">
                    {tierLabel(cap.tier)}
                  </span>
                  <span className="font-mono text-[10px] text-[#8E93A0]">
                    {cap.phase}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Launch Bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
          <div>
            <div className="font-serif text-2xl text-[#F5F3EE]">
              Experience Phase 1 live in your browser.
            </div>
            <p className="mt-1 text-xs text-[#8E93A0]">
              Real textile prints, K-means screen separation, colorways, and editorial staging.
            </p>
          </div>
          <button
            type="button"
            onClick={onLaunchStudio}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:bg-[#E4C257]"
          >
            Open Live Studio
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
