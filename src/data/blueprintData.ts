export interface BlueprintCapability {
  id: string;
  tier: 'common' | 'uncommon-td' | 'uncommon-myth' | 'futuristic';
  title: string;
  benchmark: string;
  akkiEdge: string;
  phase: 'Phase 1 (Live)' | 'Phase 2 (BYOK AI)' | 'Phase 3 (3D & CAD)';
}

export const COMPETITIVE_MATRIX = [
  {
    dimension: 'Core Gravity',
    td: 'Mill & Press Floor (repeats, rotary/screen channeling, Pantone TCX)',
    myth: 'Brand & Shelf (Collection Lab, CAD flats, tech-pack audit, AI shoots)',
    akki: 'Unified Dark Studio — Brief to Mill Plates + Brand Mockups in one browser',
  },
  {
    dimension: 'Repeat Geometries',
    td: 'Standard rotary repeats (50–5 cm), Daaman, Border, Buti, Jaal',
    myth: 'Make Seamless + Pattern Extractor from garment photos',
    akki: 'Live Block, Half-Drop, Half-Brick, Mirror & Step-1/3 + Split Slider + Edge Blend',
  },
  {
    dimension: 'Color Separation',
    td: '2–16 screen Channeling (traps, spot channels, engraver positives)',
    myth: '2–22 layer Colorway & Vectorizer up to 24 colors',
    akki: 'Instant client-side K-Means (2–10 screens), Solo Engraver Positives & SVG Trace',
  },
  {
    dimension: 'Production Economics',
    td: 'Not advertised live in workspace',
    myth: 'Tech-pack measurement tolerance audit to Excel',
    akki: 'Live Mill Cost & Yield Estimator (₹/$ per meter, setup cost, repeat waste %)',
  },
  {
    dimension: 'Data & IP Stance',
    td: 'Terms permit model training on uploads unless opted out',
    myth: 'Enterprise private workspaces & PLM/ERP connectors',
    akki: 'Zero-Training Local-First Engine — images & API keys never leave your browser',
  },
];

export const BLUEPRINT_CAPABILITIES: BlueprintCapability[] = [
  // Common (Table Stakes)
  {
    id: 'c1',
    tier: 'common',
    title: 'Prompt & Reference to Seamless Repeat',
    benchmark: 'Both Textile Designer AI & MYTH AI offer prompt/reference seamless generation.',
    akkiEdge: 'Zero-latency HTML5 repeat canvas with 5 repeat geometries, zoom/pan, and Before/After split inspection.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'c2',
    tier: 'common',
    title: 'Instant Colorway Recoloring',
    benchmark: 'Core workflow in both tools for buyer presentations.',
    akkiEdge: 'Real-time K-Means cluster remapping + 7 curated seasonal palettes + 6-Way Buyer Sheet PNG export.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'c3',
    tier: 'common',
    title: 'Color Separation & Vector Trace',
    benchmark: 'Screen/layer splits and SVG/EPS vectorization.',
    akkiEdge: 'Client-side K-Means++ separation with print-ordered screens, Solo Engraver Positives, and grouped SVG paths.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'c4',
    tier: 'common',
    title: 'Product Mockup Draping',
    benchmark: 'Apparel and home textile draping for quick visualization.',
    akkiEdge: 'Real-time Saree (Pallu+Border+Body), Kurta, Shirt, Cushion & Rug draping with procedural fabric finishes.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'c5',
    tier: 'common',
    title: 'Print-Ready High-Res Export',
    benchmark: '300 DPI PNG/TIFF and color spec handoff.',
    akkiEdge: 'One-click 1024px Seamless Tile, 1920×1080 Yardage Sheet, 1600×1100 Mill Spec Board, SVG & Spec JSON.',
    phase: 'Phase 1 (Live)',
  },

  // Uncommon — Textile Designer AI
  {
    id: 'ut1',
    tier: 'uncommon-td',
    title: 'Press-Floor Screen Channeling & Engraver Positives',
    benchmark: 'Textile Designer AI splits 2–16 spot screens with print order, base, and positives.',
    akkiEdge: 'Live print-ordered screens table with exact ink coverage %, visibility soloing, and B&W engraver positive PNGs.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'ut2',
    tier: 'uncommon-td',
    title: 'Indian Ethnic Layout Grammars (Pallu / Border / Jaal)',
    benchmark: 'Daaman, Border, Buti, Jaal presets and Saree/Kurti/Lehenga Spec Boards.',
    akkiEdge: 'Built-in Banarasi Zari, Indigo Ajrakh, Kalamkari & Ikat motifs + Saree Pallu/Border/Body mockup & Mill Spec Board.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'ut3',
    tier: 'uncommon-td',
    title: '6/12/24-Way Colorway Buyer Sheets',
    benchmark: 'Multi-option buyer sheets with pinned colors.',
    akkiEdge: 'Live 6-Way Buyer Sheet rendered side-by-side with hex strips and instant 1800×1200 PNG export.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'ut4',
    tier: 'uncommon-td',
    title: 'Foil Plates & Embroidery Stitch Shaders',
    benchmark: '11 Indian & global stitch styles + foil plate EPS/PNG separation.',
    akkiEdge: 'Procedural Silk, Cotton, Linen Slub & Jacquard finishes live now; stitch & foil plate passes queued for Phase 3.',
    phase: 'Phase 3 (3D & CAD)',
  },

  // Uncommon — MYTH AI
  {
    id: 'um1',
    tier: 'uncommon-myth',
    title: 'Collection Lab (Moodboard / PDF Brief → Looks)',
    benchmark: 'MYTH AI turns a brand brief or PDF moodboard into cohesive multi-piece collections.',
    akkiEdge: 'BYOK AI Generate modal with prompt presets + instant deterministic procedural synthesis with zero backend lock-in.',
    phase: 'Phase 2 (BYOK AI)',
  },
  {
    id: 'um2',
    tier: 'uncommon-myth',
    title: 'Real-to-Sketch CAD DXF/SVG Technical Flats',
    benchmark: 'Extracts technical garment flats directly into DXF/SVG.',
    akkiEdge: 'SVG vector screen tracing live in Phase 1; parametric CAD DXF flat generator planned in Phase 3.',
    phase: 'Phase 3 (3D & CAD)',
  },
  {
    id: 'um3',
    tier: 'uncommon-myth',
    title: 'Tech-Pack Tolerance Auditing & PLM Sync',
    benchmark: 'Automated measurement checks exported to Excel/PLM.',
    akkiEdge: 'Machine-readable Mill Spec JSON live in Phase 1; automated tolerance verification in Phase 3.',
    phase: 'Phase 3 (3D & CAD)',
  },

  // Futuristic — Where AKKI Leaps Ahead
  {
    id: 'f1',
    tier: 'futuristic',
    title: 'Live Mill Cost, Dye Coverage & Repeat Waste Telemetry',
    benchmark: 'Neither benchmark shows real-time per-meter print economics as you tweak screens.',
    akkiEdge: 'Live ₹ and $ per-meter print cost, engraving setup cost, and repeat waste % recalculated on every edit.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'f2',
    tier: 'futuristic',
    title: 'Zero-Training Local-First IP Provenance',
    benchmark: 'Cloud SaaS platforms retain uploads or train on designer archives unless opted out.',
    akkiEdge: '100% client-side pixel math; BYOK keys stay strictly in browser localStorage; full Digital Textile Passport lineage.',
    phase: 'Phase 1 (Live)',
  },
  {
    id: 'f3',
    tier: 'futuristic',
    title: 'Structural Heritage Craft Grammars',
    benchmark: 'Style transfer filters paint texture without respecting pallu/border/zari proportions.',
    akkiEdge: 'Rule-aware layout grammars enforcing authentic symmetry, border ratios, and warp-ikat feathering.',
    phase: 'Phase 2 (BYOK AI)',
  },
  {
    id: 'f4',
    tier: 'futuristic',
    title: '3D WebGL Weave & GSM Drape Physics',
    benchmark: 'Static 2D mockups cannot show how 60 GSM chiffon vs 280 GSM jacquard catches light.',
    akkiEdge: 'Procedural finish physics live in 2D today; Three.js real-time GSM drape & anisotropic yarn shaders in Phase 3.',
    phase: 'Phase 3 (3D & CAD)',
  },
  {
    id: 'f5',
    tier: 'futuristic',
    title: 'Autonomous Brief → Mill + Campaign Pipeline',
    benchmark: 'Designers manually bounce between repeat, separation, costing, and campaign shoot tools.',
    akkiEdge: 'Single-project state flowing seamlessly from motif → repeat → press screens → colorway → mockup → mill spec.',
    phase: 'Phase 2 (BYOK AI)',
  },
];
