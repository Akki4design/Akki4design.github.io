import type { ColorScreen, FabricFinish, MillCostEstimate, QuantizationResult, RepeatMode } from '../types';
import { applyPresetToScreens, COLORWAY_PRESETS, renderRecoloredCanvas } from './colorEngine';
import { buildSeamlessTile, renderRepeatToCanvas, renderTiledSheetCanvas } from './repeatEngine';

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCanvasPng(canvas: HTMLCanvasElement, filename: string) {
  canvas.toBlob((blob) => {
    if (blob) downloadBlob(blob, filename);
  }, 'image/png');
}

export function exportSeamlessTilePng(sourceTile: HTMLCanvasElement, seamlessBlend: boolean, name: string) {
  const tile = buildSeamlessTile(sourceTile, 1024, seamlessBlend);
  downloadCanvasPng(tile, `${slugify(name)}-seamless-1024px.png`);
}

export function exportTiledSheetPng(
  sourceTile: HTMLCanvasElement,
  mode: RepeatMode,
  scalePct: number,
  rotationDeg: number,
  seamlessBlend: boolean,
  name: string
) {
  const sheet = renderTiledSheetCanvas(sourceTile, mode, scalePct, rotationDeg, seamlessBlend, 1920, 1080);
  downloadCanvasPng(sheet, `${slugify(name)}-fabric-sheet-1920x1080.png`);
}

/**
 * Real client-side quantized SVG Vector Trace.
 * Samples the quantized screen labels onto a crisp 128x128 vector grid and merges horizontal runs
 * into grouped SVG <path> layers (one <g> per separated print screen).
 */
export function buildVectorSvg(quant: QuantizationResult, screens: ColorScreen[], title: string): string {
  const grid = 128;
  const stepX = quant.width / grid;
  const stepY = quant.height / grid;
  const scale = 4; // 512x512 viewBox

  const pathsByScreen: string[][] = screens.map(() => []);

  for (let y = 0; y < grid; y++) {
    const sy = Math.min(quant.height - 1, Math.floor(y * stepY));
    let x = 0;
    while (x < grid) {
      const sx = Math.min(quant.width - 1, Math.floor(x * stepX));
      const label = quant.labels[sy * quant.width + sx];
      let runEnd = x + 1;
      while (runEnd < grid) {
        const nsx = Math.min(quant.width - 1, Math.floor(runEnd * stepX));
        if (quant.labels[sy * quant.width + nsx] !== label) break;
        runEnd++;
      }
      if (screens[label]?.visible) {
        const rx = x * scale;
        const ry = y * scale;
        const rw = (runEnd - x) * scale;
        pathsByScreen[label].push(`M${rx} ${ry}h${rw}v${scale}h-${rw}z`);
      }
      x = runEnd;
    }
  }

  const groups = screens
    .map((s, idx) => {
      if (!s.visible || pathsByScreen[idx].length === 0) return '';
      return `  <g id="screen-${idx + 1}-${slugify(s.textileName)}" fill="${s.currentHex}" data-coverage="${s.coveragePct}%">\n    <path d="${pathsByScreen[idx].join('')}" />\n  </g>`;
    })
    .filter(Boolean)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${grid * scale} ${grid * scale}" width="1024" height="1024">
  <title>AKKI Vector Trace — ${escapeXml(title)}</title>
${groups}
</svg>`;
}

export function exportVectorSvg(quant: QuantizationResult, screens: ColorScreen[], name: string) {
  const svg = buildVectorSvg(quant, screens, name);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, `${slugify(name)}-vector-screens.svg`);
}

/**
 * Renders a high-resolution 1800x1200 6-Way Buyer Sheet PNG with 6 live colorways side-by-side.
 */
export function renderBuyerSheetCanvas(
  quant: QuantizationResult,
  baseScreens: ColorScreen[],
  repeatMode: RepeatMode,
  patternName: string
): HTMLCanvasElement {
  const W = 1800;
  const H = 1200;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0A0B0F';
  ctx.fillRect(0, 0, W, H);

  // Header bar
  ctx.fillStyle = '#13161F';
  ctx.fillRect(0, 0, W, 92);
  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText('AKKI', 48, 56);
  ctx.fillStyle = '#F4F5F7';
  ctx.font = '600 20px Inter, sans-serif';
  ctx.fillText(`6-WAY COLORWAY BUYER SHEET  ·  ${patternName.toUpperCase()}`, 156, 54);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(`REPEAT: ${repeatMode.toUpperCase()} · ${baseScreens.length} SCREENS`, W - 360, 54);

  const presets = COLORWAY_PRESETS.slice(0, 6);
  const cols = 3;
  const pad = 40;
  const cardW = (W - pad * (cols + 1)) / cols;
  const cardH = 496;

  presets.forEach((preset, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = pad + col * (cardW + pad);
    const y = 124 + row * (cardH + 34);

    // Card shell
    ctx.fillStyle = '#13161F';
    ctx.strokeStyle = '#252A3D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 14);
    ctx.fill();
    ctx.stroke();

    const mapped = applyPresetToScreens(baseScreens, preset);
    const tile = renderRecoloredCanvas(quant, mapped, 320);

    const preview = document.createElement('canvas');
    preview.width = Math.round(cardW - 32);
    preview.height = 350;
    renderRepeatToCanvas(preview, tile, {
      mode: repeatMode,
      scalePct: 68,
      rotationDeg: 0,
      seamlessBlend: false,
      showGrid: false,
      panX: 0,
      panY: 0,
      zoom: 1,
      splitPct: null,
    });

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 16, y + 16, cardW - 32, 350, 8);
    ctx.clip();
    ctx.drawImage(preview, x + 16, y + 16);
    ctx.restore();

    // Colorway title
    ctx.fillStyle = '#F4F5F7';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText(`0${idx + 1} · ${preset.name}`, x + 20, y + 398);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 13px Inter, sans-serif';
    ctx.fillText(preset.description, x + 20, y + 420);

    // Swatch strip
    const swW = Math.min(54, (cardW - 40 - (mapped.length - 1) * 6) / mapped.length);
    mapped.forEach((sc, si) => {
      const sx = x + 20 + si * (swW + 6);
      ctx.fillStyle = sc.currentHex;
      ctx.fillRect(sx, y + 438, swW, 24);
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, y + 438, swW, 24);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillText(sc.currentHex, sx, y + 478);
    });
  });

  return c;
}

/**
 * Renders a 1600x1100 studio Mill Spec Board PNG for factory handoff.
 */
export function renderMillSpecBoardCanvas(params: {
  sourceTile: HTMLCanvasElement;
  patternName: string;
  repeatMode: RepeatMode;
  scalePct: number;
  rotationDeg: number;
  seamlessBlend: boolean;
  finish: FabricFinish;
  screens: ColorScreen[];
  cost: MillCostEstimate;
}): HTMLCanvasElement {
  const { sourceTile, patternName, repeatMode, scalePct, rotationDeg, seamlessBlend, finish, screens, cost } = params;
  const W = 1600;
  const H = 1100;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0A0B0F';
  ctx.fillRect(0, 0, W, H);

  // Top Header
  ctx.fillStyle = '#13161F';
  ctx.fillRect(0, 0, W, 94);
  ctx.fillStyle = '#D4AF37';
  ctx.fillRect(0, 92, W, 2);

  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 32px Georgia, serif';
  ctx.fillText('AKKI', 44, 58);
  ctx.fillStyle = '#F4F5F7';
  ctx.font = '600 20px Inter, sans-serif';
  ctx.fillText(`MILL PRODUCTION SPEC BOARD  ·  ${patternName.toUpperCase()}`, 154, 56);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(`DATE: ${new Date().toISOString().slice(0, 10)} · AK-SPEC-V1`, W - 290, 56);

  // Left: Single Motif Swatch
  ctx.fillStyle = '#13161F';
  ctx.strokeStyle = '#252A3D';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(44, 128, 360, 420, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('01 · MASTER REPEAT TILE (1:1)', 64, 158);
  ctx.drawImage(buildSeamlessTile(sourceTile, 512, seamlessBlend), 64, 174, 320, 320);
  ctx.fillStyle = '#F4F5F7';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(`MODE: ${repeatMode.toUpperCase()}  |  SCALE: ${scalePct}%  |  ROT: ${rotationDeg}°`, 64, 524);

  // Center/Right: Tiled Fabric Repeat Swatch
  ctx.fillStyle = '#13161F';
  ctx.beginPath();
  ctx.roundRect(430, 128, 660, 420, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('02 · CONTINUOUS FABRIC YARDAGE PREVIEW', 450, 158);

  const tiled = document.createElement('canvas');
  tiled.width = 620;
  tiled.height = 350;
  renderRepeatToCanvas(tiled, sourceTile, {
    mode: repeatMode,
    scalePct: scalePct * 0.75,
    rotationDeg,
    seamlessBlend,
    showGrid: true,
    panX: 0,
    panY: 0,
    zoom: 1,
    splitPct: null,
  });
  ctx.drawImage(tiled, 450, 174);

  // Far Right: Mill Cost & Production Telemetry
  ctx.fillStyle = '#13161F';
  ctx.beginPath();
  ctx.roundRect(1116, 128, 440, 420, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#D4AF37';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('03 · MILL TELEMETRY & COST ESTIMATE', 1140, 158);

  const metrics = [
    ['PRINT SCREENS', `${cost.screenCount} ACTIVE SCREENS`],
    ['TOTAL INK COVERAGE', `${cost.totalCoveragePct}%`],
    ['EST. PRINT COST / M', `₹${cost.costPerMeterInr}  ($${cost.costPerMeterUsd})`],
    ['ENGRAVING SETUP', `₹${cost.screenSetupInr.toLocaleString('en-IN')}  ($${cost.screenSetupUsd})`],
    ['REPEAT WASTE EST.', `${cost.repeatWastePct}%`],
    ['FABRIC FINISH', finish.toUpperCase()],
  ];

  metrics.forEach(([label, val], i) => {
    const my = 205 + i * 54;
    ctx.fillStyle = '#1C2030';
    ctx.beginPath();
    ctx.roundRect(1140, my - 26, 392, 42, 6);
    ctx.fill();
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(label, 1154, my);
    ctx.fillStyle = i === 2 ? '#22D3EE' : '#F4F5F7';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(val, 1340, my);
  });

  // Bottom Panel: Separated Print Screens Palette
  ctx.fillStyle = '#13161F';
  ctx.beginPath();
  ctx.roundRect(44, 578, 1512, 476, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('04 · SEPARATED PRESS SCREENS (PRINT ORDER · HEX · TEXTILE REFERENCE · COVERAGE %)', 68, 612);

  const cols = Math.min(5, screens.length);
  const gap = 20;
  const swCardW = (1512 - 48 - gap * (cols - 1)) / cols;
  screens.forEach((sc, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const sx = 68 + col * (swCardW + gap);
    const sy = 636 + row * 198;

    ctx.fillStyle = '#1C2030';
    ctx.strokeStyle = '#252A3D';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(sx, sy, swCardW, 178, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = sc.currentHex;
    ctx.beginPath();
    ctx.roundRect(sx + 14, sy + 14, swCardW - 28, 72, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.stroke();

    ctx.fillStyle = '#D4AF37';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(`SCR 0${idx + 1} · ${sc.role.toUpperCase()}`, sx + 14, sy + 108);

    ctx.fillStyle = '#F4F5F7';
    ctx.font = '600 15px Inter, sans-serif';
    ctx.fillText(sc.textileName, sx + 14, sy + 132);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(`${sc.currentHex}   ·   ${sc.coveragePct}%`, sx + 14, sy + 158);
  });

  return c;
}

export function exportSpecJson(payload: Record<string, unknown>, name: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  downloadBlob(blob, `${slugify(name)}-mill-spec.json`);
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'akki-pattern';
}

function escapeXml(s: string): string {
  return s.replace(/[<>&'"]/g, (ch) => {
    switch (ch) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      default: return '&quot;';
    }
  });
}
