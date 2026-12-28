import type { RepeatMode } from '../types';

export interface RepeatRenderOptions {
  mode: RepeatMode;
  scalePct: number; // 20..160
  rotationDeg: number; // 0..360
  seamlessBlend: boolean;
  showGrid: boolean;
  panX: number;
  panY: number;
  zoom: number;
  splitPct?: number | null; // 0..100 when Before/After split slider is active
}

/**
 * Creates a seamless mirrored/blended tile from any source image (great for uploaded photos).
 * Uses a 2x2 kaleidoscopic mirror-seam tile when seamlessBlend is enabled so edges always match perfectly.
 */
export function buildSeamlessTile(source: HTMLCanvasElement, size = 512, seamlessBlend = false): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  if (!seamlessBlend) {
    ctx.drawImage(source, 0, 0, size, size);
    return c;
  }

  const half = size / 2;
  // Top-left (normal)
  ctx.drawImage(source, 0, 0, half, half);
  // Top-right (flipped X)
  ctx.save();
  ctx.translate(size, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(source, 0, 0, half, half);
  ctx.restore();
  // Bottom-left (flipped Y)
  ctx.save();
  ctx.translate(0, size);
  ctx.scale(1, -1);
  ctx.drawImage(source, 0, 0, half, half);
  ctx.restore();
  // Bottom-right (flipped XY)
  ctx.save();
  ctx.translate(size, size);
  ctx.scale(-1, -1);
  ctx.drawImage(source, 0, 0, half, half);
  ctx.restore();

  return c;
}

/**
 * Renders the tiled fabric pattern onto a target canvas using the chosen repeat geometry.
 */
export function renderRepeatToCanvas(
  target: HTMLCanvasElement,
  sourceTile: HTMLCanvasElement,
  opts: RepeatRenderOptions
) {
  const ctx = target.getContext('2d')!;
  const W = target.width;
  const H = target.height;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0A0B0F';
  ctx.fillRect(0, 0, W, H);

  const preparedTile = buildSeamlessTile(sourceTile, 512, opts.seamlessBlend);
  const tileSize = Math.max(36, (220 * opts.scalePct) / 100);

  const drawTiledLayer = () => {
    ctx.save();
    ctx.translate(W / 2 + opts.panX, H / 2 + opts.panY);
    ctx.scale(opts.zoom, opts.zoom);
    ctx.rotate((opts.rotationDeg * Math.PI) / 180);

    // Compute bounding radius so rotated viewport is always completely covered
    const diag = Math.hypot(W, H) / Math.max(0.25, opts.zoom) + tileSize * 3;
    const cols = Math.ceil(diag / tileSize) + 2;
    const rows = Math.ceil(diag / tileSize) + 2;

    for (let col = -cols; col <= cols; col++) {
      for (let row = -rows; row <= rows; row++) {
        let x = col * tileSize;
        let y = row * tileSize;

        if (opts.mode === 'half-drop') {
          if (Math.abs(col) % 2 === 1) y += tileSize * 0.5;
        } else if (opts.mode === 'half-brick') {
          if (Math.abs(row) % 2 === 1) x += tileSize * 0.5;
        } else if (opts.mode === 'step-third') {
          const mod = ((col % 3) + 3) % 3;
          y += (tileSize * mod) / 3;
        }

        if (opts.mode === 'mirror') {
          const flipX = Math.abs(col) % 2 === 1;
          const flipY = Math.abs(row) % 2 === 1;
          ctx.save();
          ctx.translate(x + (flipX ? tileSize : 0), y + (flipY ? tileSize : 0));
          ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
          ctx.drawImage(preparedTile, 0, 0, tileSize + 0.6, tileSize + 0.6);
          ctx.restore();
        } else {
          ctx.drawImage(preparedTile, x, y, tileSize + 0.6, tileSize + 0.6);
        }

        if (opts.showGrid) {
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.42)';
          ctx.lineWidth = 1 / Math.max(0.5, opts.zoom);
          ctx.strokeRect(x, y, tileSize, tileSize);
        }
      }
    }
    ctx.restore();
  };

  if (opts.splitPct == null) {
    drawTiledLayer();
    return;
  }

  const splitX = Math.round((W * opts.splitPct) / 100);

  // Right side: Seamless repeat
  ctx.save();
  ctx.beginPath();
  ctx.rect(splitX, 0, W - splitX, H);
  ctx.clip();
  drawTiledLayer();
  ctx.restore();

  // Left side: Single original source motif centered on dark matte board
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, splitX, H);
  ctx.clip();
  ctx.fillStyle = '#0D1018';
  ctx.fillRect(0, 0, splitX, H);
  // Subtle blueprint dots
  ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
  for (let gx = 24; gx < splitX; gx += 28) {
    for (let gy = 24; gy < H; gy += 28) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }
  const singleSize = Math.min(W, H) * 0.56;
  const sx = W / 2 - singleSize / 2;
  const sy = H / 2 - singleSize / 2;
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 28;
  ctx.drawImage(sourceTile, sx, sy, singleSize, singleSize);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(sx, sy, singleSize, singleSize);
  ctx.restore();

  // Split divider line
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(splitX, 0);
  ctx.lineTo(splitX, H);
  ctx.stroke();
}

export function renderTiledSheetCanvas(
  sourceTile: HTMLCanvasElement,
  mode: RepeatMode,
  scalePct: number,
  rotationDeg: number,
  seamlessBlend: boolean,
  width = 1920,
  height = 1080
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  renderRepeatToCanvas(c, sourceTile, {
    mode,
    scalePct: scalePct * 1.15,
    rotationDeg,
    seamlessBlend,
    showGrid: false,
    panX: 0,
    panY: 0,
    zoom: 1,
    splitPct: null,
  });
  return c;
}
