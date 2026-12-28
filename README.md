# AKKI — AI Textile & Fashion Design Studio

**Live Studio:** [https://akki4design.github.io/](https://akki4design.github.io/)

AKKI is a dark-theme React + TypeScript + Vite + Tailwind CSS workspace built for **AI Verse Studios** that bridges industrial mill production and fashion brand presentation — running 100% client-side with zero backend lock-in and zero-training IP privacy.

## Included Studio Tools
1. **Repeat Lab** — Live zoom/pan seamless repeat engine with **Block**, **Half-Drop**, **Half-Brick**, **Mirror**, and **Step (1/3)** geometries, scale/rotation controls, Seamless Edge Mirror, Grid Overlay, and Before/After Split Slider.
2. **Press Screens** — Client-side **K-Means++ color separation** (2–10 screens) in print order with exact ink coverage %, Solo B&W/tinted engraver positive view, PNG positive downloads, and a live **Mill Cost & Yield Estimator** (₹ & $ per meter, setup cost, repeat waste %).
3. **Colorway Lab** — Instant per-screen color remapping, 7 curated seasonal palettes, and a **6-Way Buyer Sheet View** with 1800×1200 PNG export.
4. **Mockup Studio** — Real-time product draping across **Saree (Pallu + Border + Body)**, **Kurta / Tunic**, **Tailored Shirt**, **Home Cushion**, and **Luxury Area Rug**, with procedural **Silk Sheen**, **Matte Cotton**, **Linen Slub**, and **Heavy Jacquard** finishes.
5. **Spec Board & Export** — Auto-generated 1600×1100 **Mill Spec Board PNG**, 1024×1024 **Seamless Tile PNG**, 1920×1080 **Tiled Fabric Sheet PNG**, quantized **SVG Vector Trace**, and **Spec JSON**.
6. **BYOK AI Prompt-to-Pattern** — Optional OpenAI / Gemini Imagen generation (keys stored strictly in browser `localStorage`) plus free local deterministic procedural motif synthesis.
7. **Executive Blueprint** — Interactive Common / Uncommon / Futuristic competitive analysis (full research doc in `docs/AKKI_BLUEPRINT.md`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npx tsc --noEmit && npm run build
```
