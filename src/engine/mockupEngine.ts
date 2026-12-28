import type { FabricFinish, MockupProduct, RepeatMode } from '../types';
import { renderRepeatToCanvas } from './repeatEngine';

/**
 * Generates a procedural fabric micro-texture overlay (Silk Sheen, Matte Cotton, Linen Slub, Heavy Jacquard)
 */
function applyFabricFinish(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  finish: FabricFinish
) {
  ctx.save();
  if (finish === 'silk') {
    // Anisotropic directional satin luster
    const g = ctx.createLinearGradient(0, 0, w, h * 0.8);
    g.addColorStop(0, 'rgba(255,255,255,0.02)');
    g.addColorStop(0.28, 'rgba(255,250,235,0.22)');
    g.addColorStop(0.45, 'rgba(0,0,0,0.08)');
    g.addColorStop(0.68, 'rgba(255,248,225,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0.15)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (finish === 'cotton') {
    // Fine plain-weave cross-hatch + matte softening
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    for (let x = 0; x < w; x += 3) ctx.fillRect(x, 0, 1, h);
  } else if (finish === 'linen') {
    // Organic irregular slub threads
    ctx.fillStyle = 'rgba(245,235,215,0.08)';
    for (let y = 0; y < h; y += 5) {
      const offset = (y * 37) % 90;
      ctx.fillRect(offset, y, w * 0.35, 1.4);
      ctx.fillRect((offset + 210) % w, y + 2, w * 0.25, 1.2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.09)';
    for (let x = 0; x < w; x += 7) {
      ctx.fillRect(x, (x * 19) % 60, 1.2, h * 0.6);
    }
  } else if (finish === 'jacquard') {
    // Heavy embossed diagonal twill micro-relief
    ctx.strokeStyle = 'rgba(255,240,200,0.11)';
    ctx.lineWidth = 1.2;
    for (let d = -h; d < w + h; d += 6) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d - h * 0.5, h);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    for (let d = -h + 3; d < w + h; d += 6) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d - h * 0.5, h);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Renders one of 5 studio-lit product mockups draped with the live tiled + recolored fabric.
 */
export function renderMockupToCanvas(
  target: HTMLCanvasElement,
  sourceTile: HTMLCanvasElement,
  product: MockupProduct,
  finish: FabricFinish,
  repeatMode: RepeatMode,
  scalePct: number,
  rotationDeg: number,
  seamlessBlend: boolean
) {
  const ctx = target.getContext('2d')!;
  const W = target.width;
  const H = target.height;

  // Dark luxury studio backdrop with subtle radial spotlight
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  bg.addColorStop(0, '#1D2233');
  bg.addColorStop(0.55, '#10131C');
  bg.addColorStop(1, '#08090D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Prepare tiled fabric texture buffer
  const fabCanvas = document.createElement('canvas');
  fabCanvas.width = W;
  fabCanvas.height = H;
  renderRepeatToCanvas(fabCanvas, sourceTile, {
    mode: repeatMode,
    scalePct: Math.max(25, scalePct * 0.65),
    rotationDeg,
    seamlessBlend,
    showGrid: false,
    panX: 0,
    panY: 0,
    zoom: 1,
    splitPct: null,
  });

  // Also prepare a tighter scaled border fabric for Saree border/pallu
  const borderCanvas = document.createElement('canvas');
  borderCanvas.width = W;
  borderCanvas.height = H;
  renderRepeatToCanvas(borderCanvas, sourceTile, {
    mode: 'mirror',
    scalePct: Math.max(18, scalePct * 0.34),
    rotationDeg: 0,
    seamlessBlend: true,
    showGrid: false,
    panX: 0,
    panY: 0,
    zoom: 1,
    splitPct: null,
  });

  const cx = W / 2;
  const cy = H / 2;

  if (product === 'saree') {
    const sw = Math.min(W * 0.72, 620);
    const sh = Math.min(H * 0.78, 490);
    const left = cx - sw / 2;
    const top = cy - sh / 2;

    // Ground shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 45;
    ctx.shadowOffsetY = 22;
    ctx.fillStyle = '#0D0F16';
    ctx.beginPath();
    ctx.roundRect(left, top, sw, sh, 12);
    ctx.fill();
    ctx.restore();

    // 1. Main Saree Body
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(left, top, sw, sh, 12);
    ctx.clip();
    ctx.drawImage(fabCanvas, 0, 0);

    // Top & Bottom Zari Borders
    const borderH = sh * 0.14;
    ctx.drawImage(borderCanvas, left, top, sw, borderH, left, top, sw, borderH);
    ctx.drawImage(borderCanvas, left, top + sh - borderH, sw, borderH, left, top + sh - borderH, sw, borderH);

    // Gold zari piping lines separating borders
    ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.fillRect(left, top + borderH - 3, sw, 4);
    ctx.fillRect(left, top + sh - borderH - 1, sw, 4);

    // 2. Diagonal Draped Pallu Panel on right 38%
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left + sw * 0.56, top);
    ctx.lineTo(left + sw, top);
    ctx.lineTo(left + sw, top + sh);
    ctx.lineTo(left + sw * 0.68, top + sh);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(borderCanvas, 0, 0);
    // Slightly richer gold tint on pallu
    ctx.fillStyle = 'rgba(212, 175, 55, 0.14)';
    ctx.fillRect(left, top, sw, sh);
    ctx.restore();

    // Pallu fold edge shadow
    const palluEdge = ctx.createLinearGradient(left + sw * 0.52, top, left + sw * 0.64, top);
    palluEdge.addColorStop(0, 'rgba(0,0,0,0)');
    palluEdge.addColorStop(0.5, 'rgba(0,0,0,0.52)');
    palluEdge.addColorStop(1, 'rgba(255,255,255,0.12)');
    ctx.fillStyle = palluEdge;
    ctx.beginPath();
    ctx.moveTo(left + sw * 0.50, top);
    ctx.lineTo(left + sw * 0.62, top);
    ctx.lineTo(left + sw * 0.74, top + sh);
    ctx.lineTo(left + sw * 0.62, top + sh);
    ctx.closePath();
    ctx.fill();

    // Soft vertical drape pleats across saree body
    for (let i = 0; i < 6; i++) {
      const px = left + sw * (0.08 + i * 0.085);
      const pg = ctx.createLinearGradient(px - 18, 0, px + 18, 0);
      pg.addColorStop(0, 'rgba(0,0,0,0)');
      pg.addColorStop(0.45, 'rgba(0,0,0,0.34)');
      pg.addColorStop(0.75, 'rgba(255,255,255,0.16)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.fillRect(px - 18, top, 36, sh);
    }

    applyFabricFinish(ctx, W, H, finish);
    ctx.restore();

    // Subtle rim border
    ctx.strokeStyle = 'rgba(212,175,55,0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(left, top, sw, sh, 12);
    ctx.stroke();

    // Labels for Pallu / Border / Body
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(244,245,247,0.75)';
    ctx.fillText('BODY DRAPE', left + 16, top + sh * 0.5);
    ctx.fillText('ZARI BORDER', left + 16, top + sh - 12);
    ctx.fillText('PLEATED PALLU', left + sw - 116, top + sh * 0.5);
  } else if (product === 'kurta') {
    const s = Math.min(W, H) * 0.00175;
    ctx.save();
    ctx.translate(cx, cy + 10);
    ctx.scale(s, s);

    const traceKurta = () => {
      ctx.beginPath();
      // Neckline
      ctx.moveTo(-48, -225);
      ctx.quadraticCurveTo(0, -198, 48, -225);
      // Right shoulder & long sleeve
      ctx.lineTo(118, -195);
      ctx.lineTo(205, 18);
      ctx.lineTo(154, 38);
      ctx.lineTo(106, -96);
      // Right torso & flare with side slit
      ctx.lineTo(112, 225);
      ctx.lineTo(-112, 225);
      // Left torso & sleeve
      ctx.lineTo(-106, -96);
      ctx.lineTo(-154, 38);
      ctx.lineTo(-205, 18);
      ctx.lineTo(-118, -195);
      ctx.closePath();
    };

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 20;
    ctx.fillStyle = '#0B0D14';
    traceKurta();
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceKurta();
    ctx.clip();
    ctx.drawImage(fabCanvas, -cx / s, -(cy + 10) / s, W / s, H / s);

    // Natural vertical torso lighting & shadows
    const bodyShade = ctx.createLinearGradient(-150, 0, 150, 0);
    bodyShade.addColorStop(0, 'rgba(0,0,0,0.42)');
    bodyShade.addColorStop(0.25, 'rgba(255,255,255,0.12)');
    bodyShade.addColorStop(0.5, 'rgba(255,255,255,0.06)');
    bodyShade.addColorStop(0.75, 'rgba(0,0,0,0.14)');
    bodyShade.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = bodyShade;
    ctx.fillRect(-230, -250, 460, 500);

    // Mandarin collar & front placket detail
    ctx.fillStyle = 'rgba(10, 12, 18, 0.55)';
    ctx.fillRect(-13, -210, 26, 128);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-13, -210, 26, 128);
    // Gold buttons
    ctx.fillStyle = '#D4AF37';
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.arc(0, -185 + b * 28, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sleeve crease shadows
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-106, -96);
    ctx.lineTo(-118, -195);
    ctx.moveTo(106, -96);
    ctx.lineTo(118, -195);
    ctx.stroke();

    applyFabricFinish(ctx, 460, 500, finish);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.5;
    traceKurta();
    ctx.stroke();
    ctx.restore();
  } else if (product === 'shirt') {
    const s = Math.min(W, H) * 0.0018;
    ctx.save();
    ctx.translate(cx, cy + 12);
    ctx.scale(s, s);

    const traceShirt = () => {
      ctx.beginPath();
      ctx.moveTo(-52, -210);
      ctx.quadraticCurveTo(0, -185, 52, -210);
      ctx.lineTo(126, -180);
      ctx.lineTo(220, -40);
      ctx.lineTo(168, 4);
      ctx.lineTo(114, -76);
      ctx.lineTo(114, 196);
      ctx.quadraticCurveTo(0, 218, -114, 196);
      ctx.lineTo(-114, -76);
      ctx.lineTo(-168, 4);
      ctx.lineTo(-220, -40);
      ctx.lineTo(-126, -180);
      ctx.closePath();
    };

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = '#0B0D14';
    traceShirt();
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceShirt();
    ctx.clip();
    ctx.drawImage(fabCanvas, -cx / s, -(cy + 12) / s, W / s, H / s);

    const shade = ctx.createLinearGradient(-150, 0, 150, 0);
    shade.addColorStop(0, 'rgba(0,0,0,0.4)');
    shade.addColorStop(0.3, 'rgba(255,255,255,0.14)');
    shade.addColorStop(0.65, 'rgba(0,0,0,0.1)');
    shade.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = shade;
    ctx.fillRect(-240, -240, 480, 480);

    // Collar flaps
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.moveTo(-52, -210);
    ctx.lineTo(-8, -162);
    ctx.lineTo(-64, -148);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(52, -210);
    ctx.lineTo(8, -162);
    ctx.lineTo(64, -148);
    ctx.closePath();
    ctx.fill();

    // Center placket & buttons
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(-11, -165, 22, 370);
    ctx.fillStyle = 'rgba(245,245,248,0.85)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(0, -140 + i * 56, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chest pocket
    ctx.strokeStyle = 'rgba(0,0,0,0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, -98, 52, 58);

    applyFabricFinish(ctx, 480, 480, finish);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.5;
    traceShirt();
    ctx.stroke();
    ctx.restore();
  } else if (product === 'cushion') {
    const size = Math.min(W, H) * 0.64;
    const half = size / 2;

    const traceCushion = () => {
      ctx.beginPath();
      ctx.moveTo(cx - half + 18, cy - half + 10);
      ctx.quadraticCurveTo(cx, cy - half - 14, cx + half - 18, cy - half + 10);
      ctx.quadraticCurveTo(cx + half + 14, cy, cx + half - 18, cy + half - 10);
      ctx.quadraticCurveTo(cx, cy + half + 14, cx - half + 18, cy + half - 10);
      ctx.quadraticCurveTo(cx - half - 14, cy, cx - half + 18, cy - half + 10);
      ctx.closePath();
    };

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 50;
    ctx.shadowOffsetY = 26;
    ctx.fillStyle = '#0B0D14';
    traceCushion();
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceCushion();
    ctx.clip();
    ctx.drawImage(fabCanvas, 0, 0);

    // 3D plump pillow radial volume lighting
    const plump = ctx.createRadialGradient(cx - half * 0.25, cy - half * 0.25, 20, cx, cy, half * 1.18);
    plump.addColorStop(0, 'rgba(255,255,255,0.22)');
    plump.addColorStop(0.55, 'rgba(255,255,255,0.0)');
    plump.addColorStop(0.84, 'rgba(0,0,0,0.34)');
    plump.addColorStop(1, 'rgba(0,0,0,0.68)');
    ctx.fillStyle = plump;
    ctx.fillRect(cx - half - 25, cy - half - 25, size + 50, size + 50);

    applyFabricFinish(ctx, W, H, finish);
    ctx.restore();

    // Gold cord piping around cushion edge
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = 3.5;
    traceCushion();
    ctx.stroke();
  } else if (product === 'rug') {
    const rw = Math.min(W * 0.78, 660);
    const rh = Math.min(H * 0.56, 360);
    const left = cx - rw / 2;
    const top = cy - rh / 2;

    // Floor ambient shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 24;
    ctx.fillStyle = '#0A0B0F';
    ctx.fillRect(left, top, rw, rh);
    ctx.restore();

    // Woven fringe tassels on left & right ends
    ctx.strokeStyle = '#CFC5B4';
    ctx.lineWidth = 1.6;
    for (let y = top + 6; y < top + rh - 4; y += 6) {
      ctx.beginPath();
      ctx.moveTo(left - 18, y);
      ctx.lineTo(left, y);
      ctx.moveTo(left + rw, y);
      ctx.lineTo(left + rw + 18, y);
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, rw, rh);
    ctx.clip();
    ctx.drawImage(fabCanvas, 0, 0);

    // Outer woven rug frame border
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
    ctx.lineWidth = 10;
    ctx.strokeRect(left + 12, top + 12, rw - 24, rh - 24);
    ctx.strokeStyle = 'rgba(10, 12, 18, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(left + 20, top + 20, rw - 40, rh - 40);

    // Soft room spotlight across floor rug
    const room = ctx.createLinearGradient(left, top, left + rw, top + rh);
    room.addColorStop(0, 'rgba(255,255,255,0.14)');
    room.addColorStop(0.5, 'rgba(0,0,0,0)');
    room.addColorStop(1, 'rgba(0,0,0,0.36)');
    ctx.fillStyle = room;
    ctx.fillRect(left, top, rw, rh);

    applyFabricFinish(ctx, W, H, finish);
    ctx.restore();
  }
}
