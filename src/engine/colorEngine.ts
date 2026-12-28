import type { ColorScreen, ColorwayPreset, MillCostEstimate, QuantizationResult, RepeatMode } from '../types';

/** Curated textile & dye color dictionary (open reference — no proprietary Pantone trademark data) */
const TEXTILE_COLORS: Array<{ name: string; rgb: [number, number, number] }> = [
  { name: 'Obsidian Ink', rgb: [16, 18, 26] },
  { name: 'Charcoal Weft', rgb: [42, 42, 48] },
  { name: 'Slate Graphite', rgb: [78, 86, 102] },
  { name: 'Silver Zari', rgb: [192, 198, 208] },
  { name: 'Raw Silk Ivory', rgb: [242, 233, 216] },
  { name: 'Chalk Cotton', rgb: [248, 248, 245] },
  { name: 'Banarasi Crimson', rgb: [98, 16, 32] },
  { name: 'Madder Red', rgb: [158, 42, 43] },
  { name: 'Vermilion Sindoor', rgb: [196, 52, 44] },
  { name: 'Terracotta Clay', rgb: [184, 74, 46] },
  { name: 'Burnt Sienna', rgb: [148, 58, 34] },
  { name: 'Blush Rose', rgb: [226, 158, 174] },
  { name: 'Antique Zari Gold', rgb: [208, 168, 58] },
  { name: 'Champagne Silk', rgb: [232, 210, 148] },
  { name: 'Kalamkari Ochre', rgb: [212, 154, 58] },
  { name: 'Turmeric Haldi', rgb: [230, 178, 42] },
  { name: 'Warm Sand', rgb: [218, 196, 160] },
  { name: 'Espresso Bark', rgb: [62, 38, 26] },
  { name: 'Deep Indigo', rgb: [18, 34, 68] },
  { name: 'Royal Cobalt', rgb: [22, 54, 128] },
  { name: 'Denim Slate', rgb: [72, 110, 168] },
  { name: 'Peacock Teal', rgb: [30, 112, 116] },
  { name: 'Turquoise Glaze', rgb: [56, 164, 176] },
  { name: 'Forest Neem', rgb: [44, 84, 56] },
  { name: 'Emerald Brocade', rgb: [24, 112, 78] },
  { name: 'Sage Linen', rgb: [134, 162, 132] },
  { name: 'Plum Mulberry', rgb: [92, 32, 76] },
  { name: 'Amethyst Silk', rgb: [126, 68, 138] },
];

export const COLORWAY_PRESETS: ColorwayPreset[] = [
  {
    id: 'original',
    name: 'Original',
    description: 'Source motif palette',
    palette: [],
  },
  {
    id: 'royal-zari',
    name: 'Royal Zari',
    description: 'Bridal maroon, ruby & 24k gold',
    palette: ['#3B0814', '#6E1226', '#A8243B', '#C99B3B', '#E8C96D', '#FBF1D4'],
  },
  {
    id: 'monsoon-indigo',
    name: 'Monsoon Indigo',
    description: 'Deep indigo, slate blue & pearl',
    palette: ['#0B1730', '#162F5E', '#2B578F', '#4E8CA8', '#98C4D4', '#EEF4F8'],
  },
  {
    id: 'desert-terracotta',
    name: 'Desert Terracotta',
    description: 'Clay, rust, ochre & raw linen',
    palette: ['#2B1914', '#6E2D1E', '#B54B2E', '#D98245', '#E8C089', '#F6EBDC'],
  },
  {
    id: 'emerald-silk',
    name: 'Emerald Silk',
    description: 'Jewel forest, jade & antique brass',
    palette: ['#092119', '#144535', '#236E52', '#4D9E7B', '#D4AF37', '#F2EBD9'],
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    description: 'Obsidian, graphite & champagne',
    palette: ['#0C0E14', '#1D2230', '#384159', '#94762B', '#D4AF37', '#F7E7B4'],
  },
  {
    id: 'spring-pastel',
    name: 'Spring Pastel',
    description: 'Soft mauve, sage, peach & ivory',
    palette: ['#3B2E3E', '#7E5A78', '#C98296', '#98C1A9', '#F2C6B4', '#FAF5EE'],
  },
];

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function luminance(rgb: [number, number, number]): number {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function nearestTextileName(rgb: [number, number, number]): string {
  let best = TEXTILE_COLORS[0].name;
  let bestDist = Infinity;
  for (const c of TEXTILE_COLORS) {
    // Perceptually weighted RGB distance
    const dr = rgb[0] - c.rgb[0];
    const dg = rgb[1] - c.rgb[1];
    const db = rgb[2] - c.rgb[2];
    const d = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
    if (d < bestDist) {
      bestDist = d;
      best = c.name;
    }
  }
  return best;
}

/**
 * Fast client-side K-Means++ color separation on the source canvas.
 * Runs quantization on a 256x256 working grid (65k pixels) for instant responsiveness,
 * then produces exact cluster labels, coverage %, and print-ordered screens.
 */
export function quantizePattern(source: HTMLCanvasElement, k: number): QuantizationResult {
  const count = Math.max(2, Math.min(10, Math.round(k)));
  const W = 256;
  const H = 256;

  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const ctx = off.getContext('2d')!;
  ctx.drawImage(source, 0, 0, W, H);
  const { data } = ctx.getImageData(0, 0, W, H);
  const totalPixels = W * H;

  // Sample every 8th pixel (~8192 samples) for fast K-Means++ convergence
  const stride = 8;
  const samples: Array<[number, number, number]> = [];
  for (let i = 0; i < totalPixels; i += stride) {
    const o = i * 4;
    samples.push([data[o], data[o + 1], data[o + 2]]);
  }

  // Deterministic K-Means++ initialization
  const centroids: Array<[number, number, number]> = [];
  centroids.push([...samples[Math.floor(samples.length * 0.37)]]);

  while (centroids.length < count) {
    let bestIdx = 0;
    let bestMinDist = -1;
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      let minDist = Infinity;
      for (const c of centroids) {
        const d = (s[0] - c[0]) ** 2 + (s[1] - c[1]) ** 2 + (s[2] - c[2]) ** 2;
        if (d < minDist) minDist = d;
      }
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestIdx = i;
      }
    }
    centroids.push([...samples[bestIdx]]);
  }

  // 10 iterations of Lloyd's K-Means
  const sampleLabels = new Uint8Array(samples.length);
  for (let iter = 0; iter < 10; iter++) {
    const sumR = new Float64Array(count);
    const sumG = new Float64Array(count);
    const sumB = new Float64Array(count);
    const cnt = new Uint32Array(count);

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      let best = 0;
      let bestD = Infinity;
      for (let j = 0; j < count; j++) {
        const c = centroids[j];
        const d = (s[0] - c[0]) ** 2 + (s[1] - c[1]) ** 2 + (s[2] - c[2]) ** 2;
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      sampleLabels[i] = best;
      sumR[best] += s[0];
      sumG[best] += s[1];
      sumB[best] += s[2];
      cnt[best]++;
    }

    for (let j = 0; j < count; j++) {
      if (cnt[j] > 0) {
        centroids[j] = [sumR[j] / cnt[j], sumG[j] / cnt[j], sumB[j] / cnt[j]];
      }
    }
  }

  // Assign every pixel in WxH to nearest centroid
  const rawLabels = new Uint8Array(totalPixels);
  const counts = new Uint32Array(count);

  for (let i = 0; i < totalPixels; i++) {
    const o = i * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    let best = 0;
    let bestD = Infinity;
    for (let j = 0; j < count; j++) {
      const c = centroids[j];
      const d = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2;
      if (d < bestD) {
        bestD = d;
        best = j;
      }
    }
    rawLabels[i] = best;
    counts[best]++;
  }

  // Order screens in mill print order: largest coverage is Ground (screen 0), then lightest -> darkest
  const order = Array.from({ length: count }, (_, i) => i);
  const maxIdx = order.reduce((a, b) => (counts[a] >= counts[b] ? a : b), 0);
  order.sort((a, b) => {
    if (a === maxIdx) return -1;
    if (b === maxIdx) return 1;
    return luminance(centroids[b]) - luminance(centroids[a]);
  });

  const remap = new Uint8Array(count);
  order.forEach((oldIdx, newIdx) => {
    remap[oldIdx] = newIdx;
  });

  const labels = new Uint8Array(totalPixels);
  for (let i = 0; i < totalPixels; i++) {
    labels[i] = remap[rawLabels[i]];
  }

  const screens: ColorScreen[] = order.map((oldIdx, newIdx) => {
    const rgb: [number, number, number] = [
      Math.round(centroids[oldIdx][0]),
      Math.round(centroids[oldIdx][1]),
      Math.round(centroids[oldIdx][2]),
    ];
    const hex = rgbToHex(rgb[0], rgb[1], rgb[2]);
    const coveragePct = Number(((counts[oldIdx] / totalPixels) * 100).toFixed(1));
    const lum = luminance(rgb);
    let role: ColorScreen['role'] = 'Midtone';
    if (newIdx === 0) role = 'Ground';
    else if (lum > 190) role = 'Highlight';
    else if (lum < 70) role = 'Base';
    else if (coveragePct < 10) role = 'Accent';

    return {
      index: newIdx,
      originalHex: hex,
      currentHex: hex,
      rgb,
      textileName: nearestTextileName(rgb),
      coveragePct,
      visible: true,
      role,
    };
  });

  return { width: W, height: H, labels, screens };
}

/** Apply a seasonal colorway preset by matching sorted luminance of active screens */
export function applyPresetToScreens(screens: ColorScreen[], preset: ColorwayPreset): ColorScreen[] {
  if (preset.id === 'original' || preset.palette.length === 0) {
    return screens.map((s) => ({
      ...s,
      currentHex: s.originalHex,
      rgb: hexToRgb(s.originalHex),
      textileName: nearestTextileName(hexToRgb(s.originalHex)),
    }));
  }

  // Sort screen indices by original luminance (darkest -> lightest)
  const sortedIndices = screens
    .map((s, idx) => ({ idx, lum: luminance(hexToRgb(s.originalHex)) }))
    .sort((a, b) => a.lum - b.lum)
    .map((x) => x.idx);

  const pal = preset.palette;
  const next = screens.map((s) => ({ ...s }));
  sortedIndices.forEach((screenIdx, rank) => {
    const palPos =
      sortedIndices.length === 1
        ? 0
        : Math.round((rank / (sortedIndices.length - 1)) * (pal.length - 1));
    const newHex = pal[palPos];
    const rgb = hexToRgb(newHex);
    next[screenIdx] = {
      ...next[screenIdx],
      currentHex: newHex,
      rgb,
      textileName: nearestTextileName(rgb),
    };
  });

  return next;
}

/** Render a recolored canvas from the quantized labels and current screen colors */
export function renderRecoloredCanvas(
  quant: QuantizationResult,
  screens: ColorScreen[],
  outSize = 512
): HTMLCanvasElement {
  const { width, height, labels } = quant;
  const small = document.createElement('canvas');
  small.width = width;
  small.height = height;
  const sctx = small.getContext('2d')!;
  const img = sctx.createImageData(width, height);
  const d = img.data;

  const rgbs = screens.map((s) => hexToRgb(s.currentHex));
  const vis = screens.map((s) => s.visible);

  for (let i = 0; i < labels.length; i++) {
    const k = labels[i];
    const o = i * 4;
    if (vis[k]) {
      const rgb = rgbs[k];
      d[o] = rgb[0];
      d[o + 1] = rgb[1];
      d[o + 2] = rgb[2];
      d[o + 3] = 255;
    } else {
      // Hidden screen shows dark checkerboard-neutral void
      d[o] = 18;
      d[o + 1] = 22;
      d[o + 2] = 32;
      d[o + 3] = 255;
    }
  }
  sctx.putImageData(img, 0, 0);

  if (outSize === width) return small;

  const out = document.createElement('canvas');
  out.width = outSize;
  out.height = outSize;
  const octx = out.getContext('2d')!;
  octx.imageSmoothingEnabled = true;
  octx.drawImage(small, 0, 0, outSize, outSize);
  return out;
}

/** Render a single screen as a crisp engraver positive (black ink on pure white) or tinted positive */
export function renderScreenPositiveCanvas(
  quant: QuantizationResult,
  screenIndex: number,
  mode: 'engraver' | 'tinted' = 'engraver',
  tintHex = '#000000',
  outSize = 512
): HTMLCanvasElement {
  const { width, height, labels } = quant;
  const small = document.createElement('canvas');
  small.width = width;
  small.height = height;
  const sctx = small.getContext('2d')!;
  const img = sctx.createImageData(width, height);
  const d = img.data;

  const [tr, tg, tb] = mode === 'engraver' ? [12, 14, 18] : hexToRgb(tintHex);

  for (let i = 0; i < labels.length; i++) {
    const o = i * 4;
    if (labels[i] === screenIndex) {
      d[o] = tr;
      d[o + 1] = tg;
      d[o + 2] = tb;
      d[o + 3] = 255;
    } else {
      d[o] = 250;
      d[o + 1] = 250;
      d[o + 2] = 252;
      d[o + 3] = 255;
    }
  }
  sctx.putImageData(img, 0, 0);

  const out = document.createElement('canvas');
  out.width = outSize;
  out.height = outSize;
  const octx = out.getContext('2d')!;
  octx.imageSmoothingEnabled = false;
  octx.drawImage(small, 0, 0, outSize, outSize);
  return out;
}

/** Compute live mill cost & yield estimates from active screens and repeat geometry */
export function computeMillCost(
  screens: ColorScreen[],
  repeatMode: RepeatMode,
  tileScale: number
): MillCostEstimate {
  const activeScreens = screens.filter((s) => s.visible);
  const screenCount = activeScreens.length;
  // Non-ground ink coverage drives dye consumption
  const totalCoveragePct = Number(
    activeScreens
      .reduce((acc, s) => acc + s.coveragePct, 0)
      .toFixed(1)
  );
  const nonGroundCoverage = activeScreens
    .slice(1)
    .reduce((acc, s) => acc + s.coveragePct, 0);

  // Typical rotary/flatbed textile print economics (Surat / Tiruppur / global mill benchmarks)
  const baseMeterInr = 42;
  const perScreenInr = 14.5;
  const dyeFactorInr = (nonGroundCoverage / 100) * 28;
  const costPerMeterInr = Math.round(baseMeterInr + screenCount * perScreenInr + dyeFactorInr);
  const costPerMeterUsd = Number((costPerMeterInr / 84.5).toFixed(2));

  const screenSetupInr = screenCount * 3800; // ₹3,800 per rotary/flat screen engraving
  const screenSetupUsd = Math.round(screenSetupInr / 84.5);

  const modeWasteBase: Record<RepeatMode, number> = {
    block: 2.8,
    'half-drop': 4.1,
    'half-brick': 4.4,
    mirror: 2.4,
    'step-third': 5.2,
  };
  const scalePenalty = Math.max(0, (tileScale - 100) * 0.04);
  const repeatWastePct = Number((modeWasteBase[repeatMode] + scalePenalty).toFixed(1));

  return {
    screenCount,
    totalCoveragePct,
    costPerMeterInr,
    costPerMeterUsd,
    screenSetupInr,
    screenSetupUsd,
    repeatWastePct,
  };
}
