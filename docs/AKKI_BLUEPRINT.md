# AKKI — Competitive Blueprint & Product Architecture

**AI textile & fashion design workspace · dark theme · React**
Live target: [https://akki4design.github.io/](https://akki4design.github.io/) · GitHub account: `Akki4design` · Repo: `Akki4design.github.io`

> Prepared for **Hari · AI Verse Studios** · Research date: 28 December 2026 (IST)
> Benchmarks analysed: [Textile Designer AI](https://www.textile-designer.ai/) and [MYTH AI](https://myth-ai.com/)

---

## Contents

1. [Executive Vision & Positioning](#1-executive-vision--positioning-akki)
2. [Verified Competitive Matrix](#2-verified-competitive-matrix)
3. [Common Features — Table Stakes](#3-common-features-table-stakes--must-have-parity)
4. [Uncommon Features — Differentiators](#4-uncommon-features-high-value-differentiators)
5. [Futuristic Features — Where AKKI Leaps Ahead](#5-futuristic-features-where-akki-leaps-ahead--world-class-2027-edge)
6. [AKKI Dark-Theme React App Blueprint](#6-akki-dark-theme-react-app-blueprint-akki4designgithubio)
7. [Appendix — Sources, Tool Inventories & Research Notes](#7-appendix--sources-tool-inventories--research-notes)

---

## 1. Executive Vision & Positioning (AKKI)

### 1.1 The brief

AKKI is a proof-of-capability product: a world-class, dark-theme React workspace that shows how far AI can take textile and fashion design, from a single motif to a mill-ready print file and a campaign-ready visual. It is hosted free on GitHub Pages at `https://akki4design.github.io/`.

### 1.2 What the two benchmarks actually are

| | **Textile Designer AI** | **MYTH AI** |
|---|---|---|
| Company | Scientia AI (contact `query@scientiaai.com`) | Built in Türkiye |
| Self-description | "AI-powered textile platform with 21 professional tools for textile production… Built for textile manufacturers, fashion brands, and production teams" | "AI-powered moodboard to collection, pattern design, product design, shooting and e-commerce solutions" (MYTH AI 5.0) |
| Centre of gravity | **The print file and the press**: repeats, colourways, screen/rotary separations, Pantone TCX, print-ready upscaling | **The brand and the shelf**: collections from briefs, technical flats and tech packs, product mockups, AI photoshoots and e-commerce automation |
| Public traction (self-reported) | 698.0K+ designs created · 3,530+ designers onboard | Trusted by 250+ design teams · 4,000+ users worldwide in its first year (Series A announcement, 21 Dec 2026) |

### 1.3 The gap AKKI fills

Each benchmark is excellent on one side of the value chain and thinner on the other:

- **Textile Designer AI is mill-deep but studio-light.** It has press-grade separation (Channeling: spot channels, traps, base, positives), CIEDE2000 Pantone TCX matching, foil plates, embroidery effects and Indian garment layout grammars (Daaman, Buti, Jaal). Its presentation side is catalogue photoshoots and rampwalk videos. It has no technical-flat/CAD export, no tech-pack auditing, and no brief-to-collection planner comparable to MYTH's Collection Lab.
- **MYTH AI is brand-deep but press-light.** It has Collection Lab, Real to Sketch (CAD DXF technical flats), Tech Pack Reading, a layered editor, brand digital models, 6–8 s product videos and PLM/ERP-connected e-commerce shoots. Its colour separation is layer-based (Colorway 2–22 colours, Vectorizer up to 24 colours, layered TIFF) and does not advertise trapping, print order, spot channels or engraver positives.

**AKKI's position:** *one dark studio that takes a brief from moodboard to mill-ready plates and campaign-ready visuals, with the production math running instantly in the browser.*

```mermaid
flowchart LR
  A[Brief / Moodboard / Photo / Sketch] --> B[AKKI Studio]
  B --> C[Mill-ready<br/>seamless repeat · separated plates · Pantone/Lab spec · SVG/TIFF]
  B --> D[Campaign-ready<br/>draped mockup · 3D fabric preview · colourway board · reel]
  C --> E[Spec Board + Digital Textile Passport]
  D --> E
```

### 1.4 Positioning principles

1. **Instant by default.** Tiling, colour separation, colourway swaps, seam checks and SVG tracing are deterministic image math. AKKI runs them client-side (Canvas / Web Workers / WebGPU) so they are free, private and real-time. Generative AI is added only where generation is actually needed.
2. **Production truth, not just pretty output.** Every design carries its repeat type, tile size in cm, DPI, colour count, per-colour coverage and nearest colour-book reference.
3. **Craft-aware.** Layout grammars used by Indian mills (Daaman, border, buti, jaal) and heritage weaves are treated as structure, not only as a surface filter.
4. **Private by architecture.** In the GitHub Pages build, uploaded images never leave the browser unless the user explicitly connects an AI provider.
5. **Show, don't claim.** The public site is the working tool, plus a capability matrix that marks each feature as **Live**, **Demo** or **Roadmap**.

---

## 2. Verified Competitive Matrix

All cells below come from the live public pages listed in the [Appendix](#7-appendix--sources-tool-inventories--research-notes). "Not advertised" means the public pages reviewed do not describe the capability; it does not prove the product lacks it.

| Dimension | **Textile Designer AI** | **MYTH AI** |
|---|---|---|
| **Target audience** | Textile manufacturers, designers, print and dye houses, export houses; industries listed: fashion design, home textiles, screen printing, digital textile printing, apparel manufacturing | Fashion brands, retailers and textile manufacturers; industries: ready-to-wear, home textiles, rugs/carpets/mats, ceramics & porcelain, footwear & bags, pattern design |
| **Tool count (as stated)** | Homepage: "21 professional tools" and "20+ AI tools"; Features page: "22 AI-Powered Tools"; Photoshop plugin page: "All 24 tools are in the panel". The `llms.txt` catalogue lists ~30 named tools plus 14 free utilities | "20 tools" (All in MYTH, MYTH AI 5.0), grouped Create / Refine / Produce / Show |
| **Core tools** | Repeat Set, Design Generation, Design Creation, Design From Motifs, Style Transfer, Dress to Design, Spec Board, Colour Layering (Color Separation), Channeling (beta), Color Matching, Colourways, Super Scaler, Ready to Print, Anti-Blur, Vectorizer, 3D Effect, Embroidery Effect, Background Removal, Object Layering, Color Transfer, Sketch to Design, Motif Arrangement, Design Extension, Border Outline, Scanned Fabric Texture Removal, Foil Separation, Tech Pack, Trend Forecast, Workflows | Create Pattern, Create Product, Abstract Creation, Generate Similar, Sketch to Reality, Collection Lab, Create with Chat, Make Seamless, Pattern Extractor, Text Edit, Colorway, Background Remover, Make With Elements (Mirror Mode), Upscale Pro, Vectorizer, Real to Sketch, Tech Pack Reading, MYTH Edit, Mockup Generator, Photoshooting AI |
| **Repeat types** | Repeat Set: Block, Half Brick, Half Drop, Mirror (H / V / both), Step (1/3 or 1/4) | Five: Block, Half Drop, Brick, Horizontal, Vertical; plus Placement Design for single prints |
| **Signature workflows** | Agentic Workflows: templates such as *Design to Print-Ready*, *Photo to Design Inspiration*, *Symmetrical Tool*; custom chains with auto steps and review checkpoints. Garment photo → Spec Board (Saree, Kurti, Suit, Lehenga, Frock, Gown) | Brief (trend links, PDF reports, moodboards, brand identity) → Collection Lab → up to 30 product requests → AI trend report PDF. Product photo → Real to Sketch → tech sheet. Sample → Photoshooting AI → e-commerce content |
| **Integrations / surfaces** | Web app; Adobe Photoshop plugin (PS 2023+); ChatGPT; Claude / Codex / Cursor via MCP (`@textile-designer-ai/mcp`); WhatsApp; Android and iPhone apps; Canva ("coming soon"); AI Design Indexer desktop app (Windows/macOS) | Web app (`design.myth-ai.com`); Create with Chat inside the app; MYTH Digi Archive; e-commerce studio with PLM and ERP integration (API reference and PLM guide published); share designs to WhatsApp or Telegram from Digi Archive |
| **Colour systems** | Pantone Textile Cotton (TCX), "CIEDE2000 accuracy"; Pantone Color Finder utility; team palettes | Nearest Pantone per colour; 2,310 Pantone and 3,500 Coloro colours in every picker; 11 trend palettes; custom palettes |
| **Outputs** | PNG, JPG, TIFF; layered PSD (colour layers, object layers, motif arrangement); Multichannel PSD with spot channels + PNG positives (Channeling); SVG, EPS, PDF; foil EPS; tech pack ZIP; trend report PDF | TIFF (incl. layered), PNG, JPEG, WEBP, BMP, GIF, PDF; SVG; CAD DXF (single-line, layered by line type); tech sheet PDF; Excel/CSV/JSON from Tech Pack Reading; certificate of authenticity per download |
| **Max resolution (stated)** | Super Scaler up to 8x; Motif Arrangement canvas up to 80×80 in at 300 DPI (24,000 px); export DPI 1–1400 | Generation up to 4096 px (1K/2K/4K); MYTH Edit export up to 8192 px at 72–1400 DPI |
| **Pricing model (public)** | Credit plans, INR shown: Basic ₹999/month (275 credits), Standard ₹4,999/month (1,500 credits), Unlimited Solo ₹18,000 one-time for 1 month; team plans | USD: Starter $19/month (40 credits), Creator $39, Studio $99, Pro $299 (3 users), Growth $499, Business $799, Student $9; Enterprise custom |
| **Data / IP stance** | Designs belong to the customer; uploads may be used to train models unless the organisation opts out before uploading | Customer owns creations under its terms; each download gets a certificate of authenticity; Digi Archive is "private to your company, never used to generate designs" |
| **Blind spots (from public pages)** | No technical-flat / CAD DXF export advertised; no tech-pack *auditing*; no brief-to-collection planner; catalogue video limited to 5 or 10 s rampwalks; in-browser colour separation not advertised (tools run on cloud credits) | No press-grade separation advertised (no trapping, print order, spot channels or engraver positives); no CIEDE2000 claim; no heritage craft style library advertised; no Photoshop / MCP plugin advertised; no foil or embroidery effects advertised |

---

## 3. Common Features (Table Stakes — Must-Have Parity)

Capabilities both platforms offer. AKKI must match them before it can claim to be ahead. The "AKKI implementation" column says how each one is built cleanly, and in which phase.

| # | Shared capability | Textile Designer AI (verified) | MYTH AI (verified) | AKKI implementation |
|---|---|---|---|---|
| 1 | **AI pattern generation** (text / reference) | Design Generation (prompt, mood-board blend of 1–5 images, auto prompt, audio prompt); Design Creation (1–5 variations, style and palette control) | Create Pattern (text, image or both; Pro up to 4K; 1–4 per run); Generate Similar (similarity 10–90%) | **Phase 2.** Prompt + reference panel with a provider adapter (BYOK). Results land as canvas frames with prompt lineage stored. |
| 2 | **Seamless repeat** | Repeat Set: Block, Half Brick, Half Drop, Mirror, Step; 2×2–8×8 preview; tiled download 2×2–6×6 | Make Seamless: Block, Half Drop, Brick, Horizontal, Vertical; original kept | **Phase 1.** Client-side Repeat Engine: offset-and-blend for already-seamless-ish tiles, straight / half-drop / brick / mirror layouts, live N×N preview, seam heatmap. AI edge inpainting (Phase 2) for artwork that cannot tile by blending. |
| 3 | **Photo → flat pattern extraction** | Dress to Design (Advanced Extraction or Fine Detail Extractor; 1–4 outputs; "Remove work" option) | Pattern Extractor (detects up to 10 patterns per photo, detection free; Faithful / Clean print / Variation modes) | **Phase 1 (lite):** perspective/flatten + de-shadow normalisation for swatch photos. **Phase 2:** generative extraction via BYOK image model. |
| 4 | **Sketch → design** | Sketch to Design (line art → full-colour design with prompt and DPI) | Sketch to Reality (sketch → realistic product visual; 24 categories; material by area) | **Phase 2.** Sketch upload + prompt; optional colour-fill preview in Phase 1 using palette mapping. |
| 5 | **Colourways / recolouring** | Colourways: 6/12/24/48 options per run, mood and colour story, pin up to 8 colours, buyer sheet. Color Matching with Pantone | Colorway (free, in browser): 2–22 colours, Texture or Flat mode, colour rules (monochrome, analogous, complementary, triadic), saved palettes | **Phase 1.** Palette-indexed recolouring on the separated layers: swap any layer colour live, lock colours, generate rule-based variants, export a buyer sheet grid. |
| 6 | **Upscaling / print-ready** | Ready to Print; Super Scaler 2x/4x/8x; Anti-Blur | Upscale Pro 2× or 4×, up to 4096 px | **Phase 1.** High-quality browser resampling (Lanczos via canvas / WASM) with DPI metadata written into PNG (`pHYs`). **Phase 2.** Optional AI upscaler via provider. |
| 7 | **Vectorization** | Vectorizer: SVG, EPS, PDF, TIFF; seamless-edges option; retrace low-res preset | Vectorizer: SVG, one layer per colour, automatic or up to 24 chosen colours | **Phase 1.** Client-side tracing (e.g. ImageTracer-style or VTracer compiled to WASM) per colour layer → layered SVG. |
| 8 | **Background removal** | Background Removal (Precision / Ultra / Unlimited models) | Background Remover (Pro model, or Free model that runs on the device) | **Phase 1.** Colour-key / flood-fill for flat grounds; optional in-browser segmentation model (Phase 2) for photos. |
| 9 | **Mockups / product presentation** | Product Photoshoot; Cataloguing with model, drape and rampwalk options; mockup mode in Motif Arrangement | Mockup Generator: 49 ready products, mesh warp, per-area repeat, blend modes, displacement | **Phase 1.** Interactive drape mockup: pattern mapped onto garment / cushion / curtain templates with multiply + displacement shading, scale and rotation controls. |
| 10 | **Colour separation into layers** | Colour Layering: 2–30 layers or automatic; layered PSD | Colorway "Separate into Colors" (2–22, free, in browser); MYTH Edit "Separate into Colors"; Vectorizer one layer per colour | **Phase 1.** K-means / median-cut quantisation in a Web Worker, 2–24 colours, per-layer preview, coverage %, merge/split. |
| 11 | **Motif composition into repeats** | Motif Arrangement (Block / Brick / Cross; repeat sizes 50–5 cm; PSD export); Design From Motifs | Make With Elements / Mirror Mode (wrap-around edges make the frame a seamless tile) | **Phase 1.** Motif canvas with drag, scale, rotate, flip and wrap-around placement; Block / half-drop / brick preview. |
| 12 | **Design archive search** | Smart Indexing / AI Design Indexer (text, image, colour; 200+ file types; runs on the user's PC) | MYTH Digi Archive (text, code, image, colour search; collections) | **Phase 3 (lite).** Local library in IndexedDB with tags, colour signature and "similar" ranking computed in the browser. |
| 13 | **Conversational tool routing** | Built-in chat assistant that suggests tools; ChatGPT and Claude integrations | Create with Chat (picks tool and settings, shows credits first) | **Phase 2.** Command bar ("make this a half-drop in indigo") parsed by a BYOK LLM into AKKI tool calls, always shown for confirmation before running. |
| 14 | **Tech pack output** | Tech Pack (25 credits; 7-page default template or match a reference PDF) | Real to Sketch tech sheet; Tech Pack Reading checks | **Phase 3.** AKKI Spec Board exported as a print spec PDF (repeat, colours, coverage, colour-book refs). Full garment tech packs are out of v1 scope. |

---

## 4. Uncommon Features (High-Value Differentiators)

### 4.1 Unique to Textile Designer AI — industrial mill & print-house edge

| Feature | What the live pages say | Why it matters | AKKI response |
|---|---|---|---|
| **Channeling (beta)** | Splits a design into one ink per screen, 2–16 screens, ordered light to dark with roles (ground, base, light, dark, black, effect); trapping auto (~0.35 pt), off, or 1–6 px; base under every motif (%); solid ground; Photoshop Multichannel file with a spot channel per screen + ZIP of PNG positives, preview, ink list and manifest; screens table allows rename, split, merge, regroup and "Separate again" | This is the closest thing to engraver-ready output in either product | **Phase 1:** screens table with print order, coverage and merge/split. **Phase 3:** trap spread (morphological dilation of lighter inks under darker), base/underbase and solid-ground layers, per-screen positives as PNG, layered TIFF/PSD-like export where feasible in browser |
| **Colour Layering** | 2–30 colour layers or AI-decided; layered PSD, one colour per layer; Advanced or Simple mode; typically 40–60 s | Standard hand-off to separation artists | Match with client-side separation up to 30 colours and layered export |
| **CIEDE2000 Pantone TCX matching** | "Pantone TCX matching with CIEDE2000 accuracy"; library: Pantone Textile Cotton (TCX) + custom picks; FAQ notes the match is a digital nearest reference and must be confirmed on a physical swatch and strike-off | Buyer specs often demand TCX references | **Phase 3:** CIEDE2000 in Lab space against a colour library. Note: Pantone names/values are licensed; AKKI should ship an open reference palette or let users import their own licensed library, and label matches as "nearest reference" |
| **Colourways with buyer sheet** | 6/12/24/48 options, mood, colour story, pin up to 8 colours, flat 6 credits per run, buyer sheet PNG | Buyer-facing colour ranges | Phase 1 buyer-sheet export with pinned colours |
| **Style Transfer** | Batik, Ikat, Shibori, Block Print, Watercolor, Embroidery "and more"; "repeat-compatible" | Fast regional restyling | Phase 2 heritage style transfer, extended with structural rules (Section 5.2) |
| **Embroidery Effect** | 11 stitch styles: 6 Indian crafts (Bandhani, Kantha, Chikankari, Zardozi, Phulkari, Aari) + Satin, Chain, Cross, Running, French Knot; thread thickness and depth | Craft simulation for surface design | Phase 2/3 procedural stitch shaders for preview |
| **Foil Separation** | Foil plates: Outline, Foiling (distressed), Dot, Patch; EPS + 300 DPI PNG | Specialty printing | Phase 3 optional foil plate generator (edge/threshold based) |
| **Spec Board** | Garment photo → print panels, colour palette and motif close-ups; garment types Saree, Kurti, Suit, Lehenga, Frock, Gown | Indian ethnic-wear production | Phase 1 AKKI Spec Board generated from the current design (panels, palette, close-ups, repeat data) |
| **Design From Motifs layouts** | Bouquets, All-over, Daaman (heavy at hem), Border, Buti, Stripes, Jaal (net) | Garment-aware Indian layout grammar | Phase 1 layout presets: all-over, buti, border, jaal, daaman |
| **Motif Arrangement production sizing** | Units cm/mm/px/inch; standard repeats 50, 25, 12.5, 10, 6.25, 5 cm; min spacing warnings; up to 80×80 in at 300 DPI; layered PSD | Real print repeat sizes | Phase 1 tile size in cm + DPI, standard rotary repeat presets |
| **Smart Indexing** | Desktop AI Design Indexer; searches by description, image or up to 3 colours; 200+ file types incl. PSD, AI, embroidery (DST, PES…) and jacquard formats; PDF catalogues; runs locally | Archive reuse | Phase 3 local browser library (lite) |
| **Surfaces** | Photoshop plugin, ChatGPT, Claude/Codex/Cursor MCP, WhatsApp, Android, iPhone, Canva coming soon | Meets teams where they work | Not needed for a Pages demo; document as future integrations |
| **Agentic Workflows** | Chain tools end-to-end; templates; auto and review steps; on every plan | Throughput | Phase 2 visual pipeline builder with review checkpoints |
| **Trend Forecast** | Region, season, market segment, categories → multi-section PDF report with confidence scores | Seasonal planning | Phase 3 optional, via BYOK LLM |
| **Free utilities** | Batch Rename, Cataloguing, Color Palette Generator, Image Comparison, Image Composer, Image Compressor, Format Converter, Resizer, Metadata Viewer, Pantone Color Finder, PDF to JPEG, Product Photoshoot, Production yield planner, Seamless Image Checker | Small daily jobs | Phase 1 includes seam checker, palette extractor, before/after compare |
| **Catalogue video** | Rampwalk videos of 5 or 10 seconds | Motion catalogue | Phase 3 campaign reel |

### 4.2 Unique to MYTH AI — fashion brand & e-commerce edge

| Feature | What the live pages say | Why it matters | AKKI response |
|---|---|---|---|
| **Collection Lab** | Brief from up to 10 trend URLs, 20 PDF reports, 20 moodboard images, 100 brand identity images + logo; up to 30 product requests; pattern collections (seamless, border panel, placement), ready-to-wear, shoes and bags; planner prices the run; AI trend report PDF (3 credits). Homepage example: one Spring '27 brief → locked colour story (mineral blue, champagne, olive) → six looks | Turns research into a coherent range | **Phase 2:** AKKI Collection mode — brief + palette lock → coordinated set of prints/colourways (generative via BYOK) |
| **Real to Sketch** | Product photo, sketch or PDF (≤30 pages) → technical flat; single-line CAD DXF with layers (Outline, Seam, Topstitch, Hardware, Detail, Fold, Texture, Regions, Region outlines), layered SVG, PNG; A4 tech sheet in English or Turkish; up to 5 instruction edits per view | Bridges design and pattern room | **Phase 3:** flat-sketch assist + SVG export; DXF writer for line layers |
| **Tech Pack Reading** | Reads PDF/scan; checks value count vs sizes, values that drop as size increases, irregular grading, missing tolerances; compares with a reference sheet (cm/inch); Excel (3 sheets), CSV, JSON; feeds Real to Sketch | Catches grading errors before sampling | **Phase 3 (lite):** rule-based grading checker on an uploaded measurement table (CSV) — deterministic, runs in browser |
| **AI Edit** | "Only the marked area changes"; homepage shows it on a product ("Add a ruffle to the hem") and on a pattern; pattern-design page: repair a broken line or extend a missing panel edge | Local corrections without regenerating | **Phase 2:** mask + instruction region edit via BYOK image model; Phase 1 manual clone/heal brush |
| **MYTH Edit** | Layered editor: frames, groups, masks, 16 blend modes, selections, vector paths, text (22 fonts); opens layered TIFF; Preview as Tile in five repeats; A3 Print Preview at real size with cm ruler; snapshots (8 per frame); export up to 8192 px, 72–1400 DPI | Finishing without leaving the app | **Phase 1:** AKKI canvas with layers panel, blend modes for mockups, tile preview and real-size preview |
| **In-browser free colour tools** | Colorway and Separate into Colors run in the browser and cost no credits; Background Remover Free model runs on the device GPU | Proof that client-side colour math is viable | Core of AKKI Phase 1 |
| **Photoshooting AI** | 4 model types (AI model, own model, mannequin, ghost mannequin); 6-shot set; up to 20 products, 500 frames per batch; 1K/2K/4K; logo stamping | E-commerce content at scale | Phase 3 optional via BYOK image model |
| **Brand digital models & video** | "The brand's own digital models, poses and shoot standards"; product videos 6–8 s, product films, kidswear films, campaign films | Brand consistency in motion | Phase 3 campaign reel generator (BYOK video model) |
| **E-commerce automation** | PLM and ERP integration; autonomous overnight shoots; sales-driven shoot priority from CSV/Excel/ERP; automatic QC of pose, light, framing, brand identity; performance reporting. Claims 100,000+ product shoots a year and $400K+ cost advantage in a client project | Operational scale | Out of scope for a static demo; note as enterprise direction |
| **Certificate of authenticity** | Every downloaded design gets a certificate, viewable or saved as PDF | Provenance | Phase 3 Digital Textile Passport (Section 5.7) |
| **Colour books** | 2,310 Pantone + 3,500 Coloro in every picker | Colour communication | Same licensing caveat as above |
| **Text Edit** | Replace words on a design, keeping font, colour and perspective | Slogan graphics | Phase 2 optional |
| **Mockup depth** | 49 ready products; per-area repeat incl. Mirror and Placement; 11 blend modes; displacement; Photoshop-style mesh warp | Convincing presentation | Phase 1 displacement mockups; Phase 3 mesh warp |

---

## 5. Futuristic Features (Where AKKI Leaps Ahead — World-Class 2027+ Edge)

Each item states what exists today on the benchmarks, what AKKI adds, and how it can be built. "Neither fully nails today" is judged only from public pages.

### 5.1 Physically-Based 3D Fabric & Weave Physics Preview

- **Today:** Textile Designer AI offers a 2D "3D Effect" (depth, shadows, emboss) and catalogue draping; MYTH offers mockups with displacement and mesh warp, and digital samples "in each fabric" with fabric weight in design details. Neither advertises an interactive, real-time 3D fabric simulation in the browser.
- **AKKI:** a live 3D viewer where the current repeat is draped on a garment, curtain or cushion, with controls for **GSM**, **drape stiffness**, **sheen/roughness**, and **weave** (plain, twill, satin, linen slub, silk, jacquard relief).
- **How:** Three.js + React Three Fiber. Cloth as a Verlet/position-based-dynamics mesh in a Web Worker (or a pre-baked drape per template for low-end devices). Material via `MeshPhysicalMaterial` with sheen and anisotropy; weave normal/roughness maps generated procedurally; jacquard as a height map derived from the separated colour layers. Fabric presets map GSM ranges to stiffness and bend coefficients (labelled as visual approximations, not engineering simulation).

### 5.2 Craft-Native Heritage Intelligence

- **Today:** Textile Designer AI offers surface style transfer (Batik, Ikat, Shibori, Block Print), embroidery effects for Indian crafts, and garment layout presets (Daaman, Border, Buti, Jaal). MYTH does not advertise a heritage craft library. Neither advertises structural rules for woven heritage textiles.
- **AKKI:** a **Heritage Grammar** library for Banarasi brocade, Kanjeevaram, Kalamkari, Patola, Ajrakh, Chikankari, Ikat, Bandhani and more. Each craft is a rule set, not just a look:
  - **Zones:** body (jaal/buti field), border, pallu, blouse piece, for saree layouts.
  - **Motif vocabulary:** e.g. paisley/ambi, floral jaal, temple border, checks for Patola.
  - **Constraints:** symmetry (double-ikat alignment), border continuity, repeat compatibility with loom/print width, zari/metallic accent as a separate "effect" layer.
  - **Palette traditions:** natural-dye families (indigo, madder, turmeric, iron black) as named palette presets.
- **How:** JSON craft schemas drive procedural layout (Phase 1–2) and condition generative prompts (Phase 2). Output keeps a separate metallic/zari layer for foil or zari separation. Craft descriptions should be reviewed with domain experts and credited to the communities; avoid claiming authenticity certification.

### 5.3 Autonomous Multi-Agent "Brief → Mill-Ready + Campaign-Ready" Pipeline

- **Today:** Textile Designer AI chains tools in Agentic Workflows; MYTH's Create with Chat picks a tool and settings, and Collection Lab builds collections from a brief. Neither publicly shows one brief producing both press files and campaign assets in a single run.
- **AKKI:** one prompt or moodboard → **Planner agent** → **Design agent** (pattern) → **Repeat engine** → **Colour agent** (separation + colourways) → **Spec agent** (palette, coverage, colour-book refs) → **Presentation agent** (mockup / 3D drape) → **Reel agent** (short video, Phase 3). Review checkpoints let the designer approve or redirect between stages.
- **How:** a typed pipeline graph (nodes = tools, edges = artefacts) executed in the browser; deterministic nodes run locally, generative nodes call the BYOK provider. Every step writes to a run log with inputs, parameters and outputs for reproducibility.

### 5.4 Real-Time Cost, Dye & Yield Estimator

- **Today:** Textile Designer AI's Colour Layering page notes that colour count helps estimate screen costs, Channeling reports per-screen coverage, and a free "Production yield planner" utility exists. MYTH's Colorway can reduce layers to a target count. Neither advertises a live estimator that updates cost as colours change.
- **AKKI:** a live panel showing **screen count**, **ink/dye coverage % per colour**, **repeat waste %** (fabric width vs repeat size and layout), **estimated screens/engraving cost**, and **estimated print cost per metre**, recalculated as the designer merges colours or changes tile size.
- **How:** coverage from separated layers (pixel counts ÷ total, optionally weighted by tone for tonal separations); repeat waste from geometry: for a fabric width *W* and repeat width *r*, usable repeats = floor(*W* / *r*) with layout offsets; cost model = user-editable rates (cost per screen, ink cost per m² × coverage, fabric cost). All client-side and instant. Figures are labelled as estimates.

### 5.5 Browser-First Hybrid Engine

- **Today:** MYTH already runs Colorway / Separate into Colors in the browser for free, and its free background model runs on the device. Textile Designer AI runs tools in the cloud on credits.
- **AKKI:** make the browser the primary engine for **all** deterministic work: tiling, seam scoring, quantisation/separation, colourway swaps, palette extraction, CIEDE2000 matching, SVG tracing, mockup displacement and 3D drape. Cloud AI is a pluggable option.
- **How:** Web Workers for pixel loops; OffscreenCanvas; WebGPU compute where available with WASM/JS fallback; IndexedDB for projects. **BYOK adapter** for Gemini, OpenAI, Replicate and Fal-style image APIs; keys stored only in the browser (never committed, never sent anywhere except the chosen provider). Note: some providers restrict direct browser calls (CORS) — the adapter should detect this and offer a user-hosted proxy option rather than silently failing.

### 5.6 Live Collaborative Review & Client Approval Room

- **Today:** Textile Designer AI's indexer supports collections, roles and PDF catalogues; MYTH Digi Archive has collections that can be public and sharing to WhatsApp/Telegram. Neither advertises annotated spec boards with colourway voting and version diffing.
- **AKKI:** a shareable review board with pinned annotations on the design, side-by-side colourway voting, approve/reject per colourway, and visual version diff (changed pixels highlighted, palette changes listed).
- **How (static-hosting friendly):** Phase 1–2 "review pack" exported as a single self-contained HTML file or encoded share link (design thumbnails + spec JSON compressed into the URL fragment), with votes exported as JSON. Real-time multi-user sync needs a backend (e.g. a hosted realtime database) and belongs to a later hosted edition.

### 5.7 Digital Textile Passport & IP Provenance

- **Today:** MYTH issues a certificate of authenticity per download; Textile Designer AI states customers own their designs. Neither advertises embedded prompt lineage, mill ownership metadata and dye/sustainability compliance in one passport.
- **AKKI:** every export carries a **passport**: design ID, creator/studio, timestamps, source inputs (hashed), tool chain and parameters, AI provider/model if used, palette and colour-book references, and optional sustainability fields (dye class, certifications) entered by the user. Optional visible or invisible watermark.
- **How:** embed JSON in PNG `iTXt` chunks / SVG `<metadata>` / PDF metadata; SHA-256 hashes via Web Crypto; QR code on the Spec Board linking to a passport viewer page; invisible watermark via robust DCT-domain embedding (deterrent, not tamper-proof). Sustainability and regulatory claims (e.g. EU Digital Product Passport alignment) must be framed as "fields to support", not compliance guarantees.

### 5.8 Additional leap ideas

| Idea | Description | Feasibility |
|---|---|---|
| **Seam Doctor** | Automatic seam heatmap + one-click local repair suggestions on tile edges | High — client-side edge differencing |
| **Repeat-aware generative fill** | Outpaint tile edges with wrap-around context so AI fills respect the repeat | Medium — BYOK image model with tiled context |
| **Colour-blind & print-gamut preview** | Simulate colour-vision deficiencies and a soft-proof of print gamut | High — colour transforms in browser |
| **Voice brief in Hindi/Telugu/English** | Speak a brief; transcribe and route to tools | Medium — Web Speech API or BYOK transcription |
| **Design similarity guard** | Warn when a generated design is very close to an uploaded archive design | Medium — perceptual hash / embeddings in browser |

---

## 6. AKKI Dark-Theme React App Blueprint (`akki4design.github.io`)

### 6.1 Visual design system

**Surfaces & colour**

| Token | Value | Use |
|---|---|---|
| `--bg-obsidian` | `#0A0B0F` | App background |
| `--surface-graphite` | `#13161F` | Panels, rails, cards |
| `--surface-raised` | `#1A1E2A` | Popovers, active tiles |
| `--border-subtle` | `rgba(255,255,255,0.08)` | 1px hairlines |
| `--accent-gold` | `#D4AF37` | Primary actions, brand, active tool |
| `--accent-cyan` | `#22D3EE` | Live/processing states, selection, seam guides |
| `--text-primary` | `#F2F3F5` | Headings, labels |
| `--text-muted` | `#9AA3B2` | Secondary text |
| `--success` / `--warn` / `--danger` | `#34D399` / `#FBBF24` / `#F87171` | Status |

**Typography:** Inter or Geist for UI; a refined serif (e.g. Cormorant Garamond or Cinzel) only for the AKKI wordmark; JetBrains Mono for numeric specs (DPI, cm, ΔE, coverage %).

**Principles:** zero clutter; one primary action per panel; canvas first; 8-pt spacing grid; 6–10 px radii; soft shadows only on floating elements; motion 120–200 ms, respect `prefers-reduced-motion`; WCAG AA contrast on dark surfaces (gold on obsidian ≈ 9.4:1, cyan ≈ 10.9:1, muted text on graphite ≈ 7.1:1).

### 6.2 Workspace layout

```
┌──────────────────────────────────────────────────────────────────────────┐
│ TOP COMMAND BAR  AKKI · Project ▾ · ⌘K "Ask AKKI…" · Undo Redo · Export ▾ │
├──────┬───────────────────────────────────────────────────┬───────────────┤
│ TOOL │                                                   │  INSPECTOR    │
│ RAIL │            CENTRAL CANVAS                         │  Parameters   │
│      │   zoom / pan · tile preview (1×1 … 8×8)           │  Palette      │
│ ◫ Rpt│   before/after split slider · seam guides         │  Layers       │
│ ◐ Sep│   repeat layout: straight · half-drop · brick     │  Colourways   │
│ ◑ Col│                                                   │  Spec / Cost  │
│ ▣ Mck│                                                   │  Export       │
│ ▤ Spc│                                                   │               │
│ ✦ AI │                                                   │               │
├──────┴───────────────────────────────────────────────────┴───────────────┤
│ STATUS  tile 64×64 cm · 300 DPI · 8 colours · coverage … · zoom 100%      │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Top command bar:** project menu, command palette (⌘/Ctrl+K), undo/redo, compare toggle, export menu, provider/BYOK status.
- **Left tool rail:** Repeat · Separation · Colourways · Mockup · Spec Board · Heritage Layouts · AI (Phase 2) · 3D (Phase 3).
- **Central canvas:** GPU-friendly tiled rendering, zoom/pan, N×N repeat preview, seam guides, before/after split slider.
- **Right inspector:** contextual parameters, palette with nearest colour-book reference, layers with coverage %, colourway grid, spec and cost, export.
- **Showcase route (`/#/showcase`):** capability matrix (Live / Demo / Roadmap), before/after gallery, architecture overview for stakeholders.

### 6.3 Tech stack for GitHub Pages

| Layer | Choice | Notes |
|---|---|---|
| Framework | **React 19 + TypeScript + Vite** | `base: '/'` for the user-site repo `Akki4design.github.io` |
| Styling | **Tailwind CSS** + CSS variables for tokens | Dark theme only in v1 |
| State | **Zustand** (+ `zundo` for undo/redo) | Document model: source image, layers, palette, repeat settings |
| 2D engine | **HTML5 Canvas / OffscreenCanvas + Web Workers**, WebGPU where available | Tiling, quantisation, recolour, seam scoring |
| Vector | WASM tracer (e.g. VTracer) or JS tracer | Layered SVG export |
| Colour | `culori` (Lab, CIEDE2000) | Colour-book matching with licensing caveat |
| 3D | **Three.js + React Three Fiber + drei** | Phase 3 drape and weave shaders |
| Storage | IndexedDB (`idb`) | Projects and local library; nothing uploaded |
| AI | Provider adapter interface `generate / edit / upscale` | BYOK: Gemini, OpenAI, Replicate, Fal-style APIs (Phase 2) |
| Routing | Hash routing or single page with tabs | Avoids GitHub Pages 404 issues on deep links |
| Deploy | **GitHub Actions** → Pages | Build on push to `main`, deploy `dist` |

**GitHub Actions workflow (`.github/workflows/deploy.yml`)**

```yaml
name: Deploy AKKI to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

**Suggested source layout**

```
src/
  app/            shell, command bar, routes
  canvas/         viewport, tiling renderer, split slider, seam overlay
  engine/
    repeat/       straight, half-drop, brick, mirror; seam score
    color/        quantisation, separation, recolour, palette, CIEDE2000
    vector/       tracing → layered SVG
    mockup/       displacement mapping onto templates
    layout/       buti, border, jaal, daaman presets
    spec/         spec board, coverage, cost model, passport metadata
    workers/      worker entry points
  ai/             provider adapters (Phase 2)
  three/          drape + weave shaders (Phase 3)
  store/          zustand stores
  ui/             design-system components
  samples/        bundled sample prints (original or openly licensed)
```

### 6.4 Core engine notes (Phase 1)

- **Repeat engine:** for tiles that are close to seamless, use offset-by-half + gradient blend across the seam band; for mirror repeats, reflect tiles. Half-drop shifts alternate columns by 50% of tile height; brick shifts alternate rows by 50% of tile width. **Seam score** = mean absolute edge difference between opposite borders, shown as a heatmap.
- **Separation:** k-means in Lab space on a downsampled copy for speed, then assign full-resolution pixels; optional edge-preserving smoothing before clustering; output index map + palette.
- **Colourways:** recolour by index map, preserving luminance texture (Texture mode) or flat fill; lock selected indices; rule-based palette generation (analogous, complementary, triadic, mono).
- **Mockup:** template image + shading map (luminance) + displacement map; pattern scaled in cm using template calibration.
- **Export:** PNG with DPI chunk, tiled PNG (2×2–6×6), layered SVG, buyer sheet PNG, spec board PNG/PDF, passport JSON.

### 6.5 Three-phase build roadmap

| Phase | Goal | Scope | Exit criteria |
|---|---|---|---|
| **Phase 1 — Live PoC on GitHub Pages (zero backend)** | Prove instant, private, production-minded tooling | Dark-theme studio; sample prints + user upload; real-time **Seamless Repeat Engine** (straight / half-drop / brick, plus mirror); **K-means Colour Separation** with screens table and coverage; **Colourway Swapper** with locks and buyer sheet; **Interactive Mockup Drape**; **Spec Board**; PNG / SVG export; seam checker; heritage layout presets (buti, border, jaal, daaman); polished **Showcase / Capability Matrix** | Live at `https://akki4design.github.io/`; all Phase 1 tools work offline after load; Lighthouse performance ≥ 90 on desktop; no network calls with user images |
| **Phase 2 — Live AI generation (BYOK / lightweight API)** | Add generative intelligence without hosting a backend | **Prompt-to-Pattern**; **Photo-to-Flat-Pattern ("Dress to Design")**; **Region AI Edit**; **Heritage Craft Style Transfer**; **Agentic Workflow Builder** with review checkpoints; command-bar natural-language routing; optional AI upscaler | User connects a key and generates; keys never leave the browser except to the chosen provider; every AI result records lineage |
| **Phase 3 — World-class 3D & mill production** | Match and exceed mill-grade output and brand presentation | **Three.js 3D garment drape** with weave/GSM shaders; **CAD/DXF flat export**; **Pantone/CIEDE2000** reference matching (licensing-safe library); trap/base/positives for separations; **Dye/Cost/Yield Estimator**; **Video Campaign** generator; review packs; **Digital Textile Passport** | End-to-end demo: brief → repeat → plates → spec + cost → 3D drape → reel, all from one project |

### 6.6 Quality bar

- Deterministic tools respond in < 100 ms for typical 2K images (workers, progressive preview).
- Keyboard accessible; visible focus rings in cyan; screen-reader labels on tools.
- Clear labels: "estimate", "nearest reference", "visual approximation" wherever numbers could be mistaken for production guarantees.
- Sample assets must be original or openly licensed.
- Branding: **AKKI** · **AI Verse Studios**.

---

## 7. Appendix — Sources, Tool Inventories & Research Notes

### 7.1 Textile Designer AI — pages reviewed

- Home: https://www.textile-designer.ai/
- Tool catalogue for AI assistants: https://www.textile-designer.ai/llms.txt
- Features index: https://www.textile-designer.ai/features
- Repeat Set: https://www.textile-designer.ai/features/repeat-set
- Style Transfer: https://www.textile-designer.ai/features/style-transfer
- Color Matching: https://www.textile-designer.ai/features/color-matching
- Color Separation: https://www.textile-designer.ai/features/color-separation
- Channeling: https://www.textile-designer.ai/features/channeling
- Colourways: https://www.textile-designer.ai/features/colourways
- Object Layering: https://www.textile-designer.ai/features/object-layering
- Motif Arrangement: https://www.textile-designer.ai/features/motif-arrangement
- Design Indexer: https://www.textile-designer.ai/image-search-intro
- Cataloguing: https://www.textile-designer.ai/cataloguing
- Photoshop plugin: https://www.textile-designer.ai/photoshop-plugin
- Pricing: https://www.textile-designer.ai/pricing
- Why choose: https://www.textile-designer.ai/why-choose-textile-designer-ai
- Industries: https://www.textile-designer.ai/industries

**Named tools in `llms.txt` (base credits):** Trend Forecast (15), Workflows (free), Ready to Print (7), Anti-Blur (10), Super Scaler (15), Repeat Set (4), Dress to Design (13), Spec Board (13), Design Creation (9), Design Generation (6), Design From Motifs (7), Color Matching free variant (free), Sketch to Design (5), Design Extension (6), Motif Arrangement (free), Color Matching (8), Colourways (6), Tech Pack (25), Color Layering (10), Channeling (free during beta), Object Layering (7), Background Removal (6), Foil Separation (15), Vectorizer (11), Scanned Fabric Texture Removal (6), 3D Effect (6), Embroidery Effect (6), Border Outline (9), Color Transfer (4), Style Transfer (6). Free utilities: Batch Rename, Cataloguing, Color Palette Generator, Image Comparison, Image Composer, Image Compressor, Image Format Converter, Image Resizer, Metadata Viewer, Pantone Color Finder, PDF to JPEG Converter, Product Photoshoot, Production yield planner, Seamless Image Checker.

### 7.2 MYTH AI — pages reviewed

- Home: https://myth-ai.com/
- All tools: https://myth-ai.com/all-in-myth
- Pricing: https://myth-ai.com/pricing
- E-commerce studio: https://myth-ai.com/e-commerce
- Digi Archive: https://myth-ai.com/digi
- Projects: https://myth-ai.com/projects
- Series A news: https://myth-ai.com/blog/hong-kong-series-a
- Pattern design landing: https://myth-ai.com/landing/pattern-design
- Tool pages: collection-lab, real-to-sketch, tech-pack-reading, myth-edit, photoshooting-ai, make-seamless, pattern-extractor, colorway, create-pattern, mockup-generator, sketch-to-reality, vectorizer, generate-similar, create-with-chat, make-with-elements, text-edit, create-product, upscale-pro, abstract-creation, background-remover (all under https://myth-ai.com/tools/)

**Tools listed on "All in MYTH" (20):** Create Pattern, Create Product, Abstract Creation, Generate Similar, Sketch to Reality, Collection Lab, Create with Chat · Make Seamless, Pattern Extractor, Text Edit, Colorway, Background Remover, Make With Elements · Upscale Pro, Vectorizer, Real to Sketch, Tech Pack Reading, MYTH Edit · Mockup Generator, Photoshooting AI. "AI Edit" is shown on the homepage and landing pages as a feature but is not a separate entry in that list of 20.

### 7.3 Research notes & caveats

- Tool counts on Textile Designer AI differ by page (21, "20+", 22, 24). The blueprint quotes each page's own figure rather than picking one.
- All traction, savings and speed figures are the companies' own marketing claims.
- "Not advertised" statements are based on the public pages reviewed on 28 December 2026.
- Pantone and Coloro names and values are proprietary; AKKI should avoid redistributing licensed colour libraries without permission.
- Competitor pricing is included only as market context.
