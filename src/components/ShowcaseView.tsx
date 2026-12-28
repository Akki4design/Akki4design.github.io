import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Sparkles, Sliders } from 'lucide-react';
import type { StudioTool } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ShowcaseViewProps {
  onLaunchStudio: (tool?: StudioTool) => void;
  onOpenBlueprint: () => void;
}

interface StackToolItem {
  num: string;
  title: string;
  tagline: string;
  description: string;
  studioTool: StudioTool;
  image: string;
  secondaryImage?: string;
  badge: string;
  metrics: Array<{ label: string; value: string }>;
  swatches?: string[];
  tiled?: boolean;
}

const TOOL_STACK: StackToolItem[] = [
  {
    num: '01',
    title: 'Real to Sketch',
    tagline: 'Editorial photograph → Architectural CAD flat',
    description:
      'Convert studio garment photography into crisp black-and-white technical flats with stitch callouts and lapel proportions ready for mill tech packs.',
    studioTool: 'spec',
    image: '/showcase/garment-flat.webp',
    secondaryImage: '/showcase/garment-photo.webp',
    badge: 'VECTOR CAD FLAT · TECH PACK READY',
    metrics: [
      { label: 'Line Fidelity', value: '0.25mm' },
      { label: 'Export', value: 'SVG / PNG' },
    ],
  },
  {
    num: '02',
    title: 'Pattern Extractor',
    tagline: 'Draped couture → Flat edge-to-edge surface motif',
    description:
      'Isolate woven brocades, block prints, and botanical motifs directly from draped garments—removing folds, shadows, and perspective distortion.',
    studioTool: 'repeat',
    image: '/showcase/print-banarasi.webp',
    secondaryImage: '/showcase/shoot-saree.webp',
    badge: 'BANARASI ZARI · FLAT MACRO SCAN',
    metrics: [
      { label: 'Resolution', value: '300 DPI' },
      { label: 'Weave', value: 'Silk Zari' },
    ],
    swatches: ['#6B121C', '#9E1B28', '#C89B3C', '#E8C97A'],
  },
  {
    num: '03',
    title: 'Make Seamless',
    tagline: 'Block, Half-Drop, Half-Brick & Mirror repeats',
    description:
      'Verify optical repeat flow across large yardage in real time with precision edge blending, rotation, and live before/after seam inspection.',
    studioTool: 'repeat',
    image: '/showcase/print-cobalt.webp',
    badge: 'HALF-DROP REPEAT · ZERO SEAM',
    metrics: [
      { label: 'Repeat Mode', value: 'Half-Drop' },
      { label: 'Tile Size', value: '32 × 32 cm' },
    ],
    swatches: ['#1E4B94', '#3A6FC4', '#DCE3EE', '#F4F1E8'],
    tiled: true,
  },
  {
    num: '04',
    title: 'Press Screens',
    tagline: '2–10 rotary & flatbed screen color separations',
    description:
      'Client-side K-Means channel separation with ink coverage percentages, solo engraver-positive film views, and live screen/dye cost estimation.',
    studioTool: 'screens',
    image: '/showcase/print-ajrakh.webp',
    badge: '6 SCREENS · ENGRAVER POSITIVES',
    metrics: [
      { label: 'Screens', value: '6 Plates' },
      { label: 'Ink Coverage', value: '84.2%' },
    ],
    swatches: ['#0F2440', '#23426B', '#8C332B', '#C65B43', '#D9C8AE', '#F2EDE2'],
  },
  {
    num: '05',
    title: 'Collection Lab',
    tagline: 'One creative brief → Cohesive seasonal capsule',
    description:
      'Lock a seasonal color story and silhouette grammar to generate harmonized runway looks, colorways, and buyer sheets without visual drift.',
    studioTool: 'colorway',
    image: '/showcase/shoot-collection.webp',
    badge: 'SPRING ’27 CAPSULE · LOCKED PALETTE',
    metrics: [
      { label: 'Colorways', value: '6 Buyer Sheets' },
      { label: 'Harmony', value: 'CIELAB Locked' },
    ],
    swatches: ['#88A6AA', '#D4AF37', '#55583E', '#14161B'],
  },
  {
    num: '06',
    title: 'Mockup & Shoot',
    tagline: 'Print tile → Editorial campaign & homeware staging',
    description:
      'Preview surface patterns across couture sarees, tailored outerwear, and bespoke ceramic & linen interiors under gallery-grade lighting.',
    studioTool: 'mockup',
    image: '/showcase/shoot-homeware.webp',
    badge: 'EDITORIAL STAGING · LINEN & CERAMIC',
    metrics: [
      { label: 'Surface', value: 'Matte Linen' },
      { label: 'Lighting', value: 'Gallery Rim' },
    ],
  },
];

const COLLECTION_SWATCHES = [
  {
    hex: '#88A6AA',
    name: 'Mineral Blue',
    code: 'TCX 16-4712',
    note: 'Tailored silk suiting & cool architectural drape',
    lookIndex: 0,
  },
  {
    hex: '#D4AF37',
    name: 'Antique Gold',
    code: 'TCX 16-0948',
    note: 'Liquid champagne silk & woven Banarasi zari highlights',
    lookIndex: 1,
  },
  {
    hex: '#55583E',
    name: 'Deep Olive',
    code: 'TCX 18-0422',
    note: 'Structured double-breasted gabardine outerwear',
    lookIndex: 0,
  },
  {
    hex: '#7F1D1D',
    name: 'Crimson Silk',
    code: 'TCX 19-1652',
    note: 'Heritage bridal weave & rich ceremonial ground',
    lookIndex: 2,
  },
];

const LOOKBOOK_FRAMES = [
  {
    src: '/showcase/shoot-collection.webp',
    label: 'Look 01–03 · Runway Composite',
    meta: 'Mineral Blue · Champagne Gold · Deep Olive',
  },
  {
    src: '/showcase/hero-editorial.webp',
    label: 'Look 04 · Architectural Silk Plinth',
    meta: 'Crimson Zari Brocade · 180 GSM Mulberry Silk',
  },
  {
    src: '/showcase/shoot-saree.webp',
    label: 'Look 05 · Sandstone Gallery Campaign',
    meta: 'Banarasi Heritage Drape · 6-Screen Separation',
  },
];

export const ShowcaseView: React.FC<ShowcaseViewProps> = ({
  onLaunchStudio,
  onOpenBlueprint,
}) => {
  const [activeStackIdx, setActiveStackIdx] = useState(0);
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(1);
  const [activeLookIdx, setActiveLookIdx] = useState(0);

  const activeTool = TOOL_STACK[activeStackIdx];
  const activeSwatch = COLLECTION_SWATCHES[activeSwatchIdx];
  const activeLook = LOOKBOOK_FRAMES[activeLookIdx];

  return (
    <div className="bg-[#08090C] text-[#F5F3EE]">
      {/* =====================================================================
          1. HERO SECTION — Full-bleed dark editorial luxury
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        {/* Full-bleed ambient editorial photography */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/showcase/hero-editorial.webp"
            alt=""
            className="h-full w-full object-cover object-center opacity-45 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/85 to-[#08090C]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/60" />
        </div>

        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-12 px-6 pt-20 pb-24 lg:grid-cols-12 lg:px-10 lg:pt-28 lg:pb-32">
          {/* Left editorial headline */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#08090C]/70 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span className="font-mono text-[10px] font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
                AI Textile &amp; Fashion Production Studio
              </span>
            </div>

            <h1 className="mt-7 font-serif text-5xl leading-[1.02] font-medium tracking-[-0.01em] text-[#F5F3EE] sm:text-6xl lg:text-[74px]">
              From single motif to{' '}
              <span className="italic text-[#E8CF82]">mill-ready print</span>{' '}
              &amp; campaign.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed font-light text-[#B7BAC4] sm:text-lg">
              One dark workspace uniting industrial press separation with editorial
              fashion shoots—built for textile mills, print houses, and modern ateliers.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onLaunchStudio('repeat')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-all hover:bg-[#E4C257]"
              >
                Launch Live Studio
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#design-room"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.03] px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[#F5F3EE] uppercase backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                Explore The Design Room
              </a>
            </div>

            {/* Quiet editorial metadata strip */}
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 text-[11px] tracking-[0.16em] text-[#8E93A0] uppercase">
              <span>2–10 Screen Separation</span>
              <span className="text-white/20">·</span>
              <span>Zero-Training Client Math</span>
              <span className="text-white/20">·</span>
              <span>Seamless Repeat &amp; Buyer Sheets</span>
            </div>
          </div>

          {/* Right floating editorial preview card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D0F14]/80 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src="/showcase/hero-editorial.webp"
                  alt="Draped Banarasi silk couture on dark stone plinth"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090C]/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#08090C]/75 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#F5F3EE] uppercase backdrop-blur-md">
                  Atelier Capture · 180 GSM Silk
                </div>
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08090C]/75 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/showcase/print-banarasi.webp"
                      alt="Extracted Banarasi motif"
                      className="h-9 w-9 rounded-lg border border-white/15 object-cover"
                    />
                    <div>
                      <div className="text-xs font-medium text-[#F5F3EE]">
                        Banarasi Zari Brocade
                      </div>
                      <div className="font-mono text-[10px] text-[#9EA3B0]">
                        6 Press Screens · Half-Drop Ready
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchStudio('screens')}
                    className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-medium tracking-wider text-[#E8CF82] uppercase transition-colors hover:bg-[#D4AF37] hover:text-[#08090C]"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE 01–06 TOOL STACK (MYTH AI Signature Layout)
         ===================================================================== */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
              01 — 06 · Production Pipeline
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#F5F3EE] sm:text-5xl">
              Six instruments. One coherent workflow.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E93A0]">
            Select any stage to inspect real studio output—from technical CAD flats
            and rotary screen separations to full lookbook campaigns.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: 01–06 Clickable Editorial Rows */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-5">
            {TOOL_STACK.map((item, idx) => {
              const active = idx === activeStackIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveStackIdx(idx)}
                  className={`group flex w-full flex-col px-4 py-5 text-left transition-all ${
                    active ? 'bg-white/[0.035]' : 'hover:bg-white/[0.018]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                          active ? 'text-[#D4AF37]' : 'text-[#666B78] group-hover:text-[#9EA3B0]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-serif text-2xl font-medium transition-colors ${
                          active ? 'text-[#F5F3EE]' : 'text-[#9EA3B0] group-hover:text-[#E5E2DC]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-all ${
                        active
                          ? 'translate-x-0 text-[#D4AF37] opacity-100'
                          : '-translate-x-1 text-[#666B78] opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                      }`}
                    />
                  </div>

                  {active && (
                    <div className="mt-3 pl-9">
                      <p className="text-xs leading-relaxed text-[#A5AAB6]">
                        {item.description}
                      </p>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchStudio(item.studioTool);
                        }}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#D4AF37] uppercase hover:text-[#F0D680]"
                      >
                        Try in Live Studio
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Realistic Studio Viewport Frame */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0E13] shadow-2xl">
              {/* Top studio window chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="ml-3 font-mono text-[10px] tracking-[0.16em] text-[#8E93A0] uppercase">
                    AKKI STUDIO · {activeTool.num} {activeTool.title}
                  </span>
                </div>
                <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#D4AF37]">
                  {activeTool.badge}
                </span>
              </div>

              {/* Main visual stage */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#06070A]">
                {activeTool.tiled ? (
                  <div
                    className="h-full w-full transition-all duration-500"
                    style={{
                      backgroundImage: `url(${activeTool.image})`,
                      backgroundSize: '260px 260px',
                      backgroundRepeat: 'repeat',
                    }}
                  />
                ) : (
                  <img
                    key={activeTool.image}
                    src={activeTool.image}
                    alt={activeTool.title}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                )}

                {/* Subtle bottom gradient for legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/45 to-transparent" />

                {/* Optional source inset thumbnail (e.g. Real to Sketch / Pattern Extractor) */}
                {activeTool.secondaryImage && (
                  <div className="absolute top-4 left-4 overflow-hidden rounded-xl border border-white/20 bg-[#08090C]/80 p-1.5 shadow-2xl backdrop-blur-md">
                    <img
                      src={activeTool.secondaryImage}
                      alt="Source reference"
                      className="h-24 w-20 rounded-lg object-cover sm:h-28 sm:w-22"
                    />
                    <div className="mt-1 text-center font-mono text-[9px] tracking-[0.14em] text-[#B7BAC4] uppercase">
                      Source
                    </div>
                  </div>
                )}

                {/* Floating glass telemetry + swatches */}
                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeTool.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/[0.12] bg-[#08090C]/75 px-3.5 py-2 backdrop-blur-md"
                      >
                        <div className="font-mono text-[9px] tracking-[0.14em] text-[#8E93A0] uppercase">
                          {m.label}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-[#F5F3EE]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {activeTool.swatches && (
                    <div className="flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#08090C]/80 px-3 py-2 backdrop-blur-md">
                      {activeTool.swatches.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="h-4 w-4 rounded-full border border-white/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom bar */}
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0A0C10] px-5 py-3.5">
                <span className="text-xs text-[#9EA3B0]">{activeTool.tagline}</span>
                <button
                  type="button"
                  onClick={() => onLaunchStudio(activeTool.studioTool)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-[11px] font-medium text-[#F5F3EE] transition-colors hover:bg-[#D4AF37] hover:text-[#08090C]"
                >
                  Open in Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. THE DESIGN ROOM — Interactive Draggable Before / After Sliders
         ===================================================================== */}
      <section
        id="design-room"
        className="border-t border-white/[0.07] bg-[#06070A] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
                The Design Room · Interactive Inspection
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#F5F3EE] sm:text-5xl">
                Drag to witness the craft.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#8E93A0]">
              Every comparison below uses real studio photography and flat-lay textile
              scans. Slide across each frame to inspect extraction, CAD conversion,
              colorways, and staging.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            <BeforeAfterSlider
              beforeSrc="/showcase/garment-photo.webp"
              afterSrc="/showcase/garment-flat.webp"
              beforeLabel="Product Photo"
              afterLabel="Technical Flat"
              title="Product Photo ↔ Technical Flat"
              caption="Single-line architectural CAD flat with seam & dart fidelity, ready for factory tech sheets."
              aspectClass="aspect-[4/4]"
              initialPct={52}
            />

            <BeforeAfterSlider
              beforeSrc="/showcase/shoot-saree.webp"
              afterSrc="/showcase/print-banarasi.webp"
              beforeLabel="Editorial Garment"
              afterLabel="Flat Seamless Print"
              title="Editorial Garment ↔ Flat Seamless Print"
              caption="Isolate heritage surface motifs directly from draped silk, removing folds and directional shadows."
              aspectClass="aspect-[4/4]"
              initialPct={48}
            />

            <BeforeAfterSlider
              beforeSrc="/showcase/print-cobalt.webp"
              afterSrc="/showcase/print-cobalt.webp"
              afterFilter="hue-rotate(-78deg) saturate(1.18) brightness(0.95) contrast(1.06)"
              beforeLabel="Royal Cobalt Original"
              afterLabel="Emerald & Ochre Colorway"
              title="Original Print ↔ Seasonal Colorway"
              caption="Instant buyer colorways with locked tonal harmony—preserving weave texture across every shift."
              aspectClass="aspect-[4/3]"
              initialPct={50}
            />

            <BeforeAfterSlider
              beforeSrc="/showcase/print-cobalt.webp"
              afterSrc="/showcase/shoot-homeware.webp"
              beforeLabel="Flat Motif Tile"
              afterLabel="Luxury Product Shoot"
              title="Flat Motif ↔ Luxury Product Shoot"
              caption="Move straight from a seamless linen damask tile to campaign-ready ceramic & tabletop staging."
              aspectClass="aspect-[4/3]"
              initialPct={44}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. COLLECTION LAB STORYBOARD — "From one brief to a whole collection"
         ===================================================================== */}
      <section className="border-t border-white/[0.07] bg-[#08090C] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
              Collection Lab · End-to-End Coherence
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#F5F3EE] sm:text-5xl">
              From one brief to a whole collection.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#8E93A0]">
              Define craft rules and lock a seasonal color story once—every print tile,
              press screen, and runway look stays in strict visual discipline.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 01 The Brief */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0C0E13] p-7 lg:col-span-3">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                  01 · The Brief
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#F5F3EE]">
                  Spring ’27 Architectural Silk
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#9EA3B0]">
                  Unite Indian handloom weave grammar with brutalist European tailoring.
                  Strict 6-screen rotary print ceiling with zero dye waste.
                </p>

                <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#787D8A]">Fabric Weight</dt>
                    <dd className="font-mono text-[#E5E2DC]">160–220 GSM</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#787D8A]">Max Screens</dt>
                    <dd className="font-mono text-[#E5E2DC]">6 Rotary Plates</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#787D8A]">Repeat System</dt>
                    <dd className="font-mono text-[#E5E2DC]">Half-Drop / Pallu</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#787D8A]">IP Provenance</dt>
                    <dd className="font-mono text-[#D4AF37]">Zero-Training</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onLaunchStudio('spec')}
                className="mt-8 inline-flex items-center justify-between rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E8CF82]"
              >
                Generate Mill Spec Board
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 02 Locked Color Story */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0C0E13] p-7 lg:col-span-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                  02 · Locked Color Story
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#F5F3EE]">
                  Interactive Swatch Discipline
                </h3>
                <p className="mt-2 text-xs text-[#8E93A0]">
                  Click any swatch to inspect its textile code and collection role.
                </p>

                <div className="mt-6 space-y-2.5">
                  {COLLECTION_SWATCHES.map((sw, idx) => {
                    const active = idx === activeSwatchIdx;
                    return (
                      <button
                        key={sw.hex}
                        type="button"
                        onClick={() => {
                          setActiveSwatchIdx(idx);
                          setActiveLookIdx(sw.lookIndex);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                          active
                            ? 'border-[#D4AF37]/50 bg-white/[0.05]'
                            : 'border-white/[0.07] bg-white/[0.015] hover:border-white/[0.16]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className="h-8 w-8 shrink-0 rounded-lg border border-white/20 shadow-inner"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <div>
                            <div className="text-xs font-medium text-[#F5F3EE]">
                              {sw.name}
                            </div>
                            <div className="font-mono text-[10px] text-[#8E93A0]">
                              {sw.code} · {sw.hex}
                            </div>
                          </div>
                        </div>
                        {active && (
                          <span className="font-mono text-[9px] tracking-[0.16em] text-[#D4AF37] uppercase">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#08090C] p-3.5">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#D4AF37] uppercase">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeSwatch.hex }}
                  />
                  {activeSwatch.name}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5AAB6]">
                  {activeSwatch.note}
                </p>
              </div>
            </div>

            {/* 03 Editorial Lookbook */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0C0E13] p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between px-2 pb-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                    03 · Editorial Lookbook
                  </span>
                  <span className="font-mono text-[10px] text-[#8E93A0]">
                    {activeLookIdx + 1} / {LOOKBOOK_FRAMES.length}
                  </span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#06070A]">
                  <img
                    key={activeLook.src}
                    src={activeLook.src}
                    alt={activeLook.label}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/40 to-transparent p-4">
                    <div className="font-serif text-lg font-medium text-[#F5F3EE]">
                      {activeLook.label}
                    </div>
                    <div className="font-mono text-[10px] text-[#B7BAC4]">
                      {activeLook.meta}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lookbook filmstrip thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {LOOKBOOK_FRAMES.map((frame, idx) => (
                  <button
                    key={frame.src}
                    type="button"
                    onClick={() => setActiveLookIdx(idx)}
                    className={`group relative aspect-[16/10] overflow-hidden rounded-lg border transition-all ${
                      idx === activeLookIdx
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40'
                        : 'border-white/[0.1] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={frame.src}
                      alt={frame.label}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. MILL + BRAND EDGE STRIP & FOOTER
         ===================================================================== */}
      <section className="border-t border-white/[0.07] bg-[#06070A] py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: 'Press-Floor Precision',
                body: 'K-Means 2–10 screen channel separation, solo engraver positives, and live ink coverage math.',
              },
              {
                icon: Sparkles,
                title: 'Editorial Campaign Ready',
                body: 'From flat textile scan to luxury lookbooks, buyer colorway sheets, and CAD technical flats.',
              },
              {
                icon: ShieldCheck,
                title: 'Zero-Training IP Lock',
                body: 'All repeat, separation, and colorway engines run 100% client-side—your motifs never leave your browser.',
              },
              {
                icon: Sliders,
                title: 'Instant Mill Exports',
                body: 'Download seamless tile PNGs, SVG vector traces, 6-way buyer sheets, and printable Mill Spec Boards.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="border-t border-white/[0.1] pt-6"
                >
                  <Icon className="h-4 w-4 text-[#D4AF37]" />
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#F5F3EE]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8E93A0]">
                    {feat.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Closing CTA Banner */}
          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.09] bg-gradient-to-r from-[#0E1017] via-[#0B0D12] to-[#12100B] p-8 sm:p-12 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#D4AF37] uppercase">
                Ready in your browser · No login required
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#F5F3EE] sm:text-4xl">
                Step inside the Live Studio.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBlueprint}
                className="rounded-full border border-white/[0.15] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#E5E2DC] uppercase transition-colors hover:border-white/30 hover:bg-white/[0.05]"
              >
                Read Blueprint
              </button>
              <button
                type="button"
                onClick={() => onLaunchStudio('repeat')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold tracking-[0.12em] text-[#08090C] uppercase transition-colors hover:bg-[#E4C257]"
              >
                Open Studio
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Minimal Footer */}
          <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-[#6F7482] sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="font-serif text-base font-semibold tracking-[0.22em] text-[#F5F3EE]">
                AKKI
              </span>
              <span>·</span>
              <span>AI Textile &amp; Fashion Design Studio</span>
            </div>
            <div className="font-mono text-[11px] tracking-wide text-[#7D8290]">
              akki4design.github.io
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
};
