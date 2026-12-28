import type { PatternItem } from '../types';

const SIZE = 512;

function createCanvas(size = SIZE): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

/** Deterministic PRNG (Mulberry32) */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Draw wrapped across 3x3 offsets so motif is 100% seamlessly tileable */
function drawWrapped(
  ctx: CanvasRenderingContext2D,
  size: number,
  drawFn: (ox: number, oy: number) => void
) {
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      ctx.save();
      ctx.translate(dx * size, dy * size);
      drawFn(dx * size, dy * size);
      ctx.restore();
    }
  }
}

/** 1. Banarasi Zari Brocade — crimson silk ground with intricate gold floral jaal & paisley symmetry */
function renderBanarasiBrocade(): HTMLCanvasElement {
  const [c, ctx] = createCanvas();
  // Rich crimson-maroon silk ground
  ctx.fillStyle = '#5B0E1D';
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle woven silk horizontal grain
  ctx.strokeStyle = 'rgba(130, 22, 42, 0.35)';
  ctx.lineWidth = 1;
  for (let y = 0; y < SIZE; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SIZE, y);
    ctx.stroke();
  }

  // Ogee diamond jaal lattice in antique gold
  drawWrapped(ctx, SIZE, () => {
    ctx.strokeStyle = '#C99B3B';
    ctx.lineWidth = 3.5;
    // Double ogee curves
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const cx = col * 256 + 128;
        const cy = row * 256 + 128;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 128);
        ctx.bezierCurveTo(cx + 68, cy - 72, cx + 68, cy + 72, cx, cy + 128);
        ctx.bezierCurveTo(cx - 68, cy + 72, cx - 68, cy - 72, cx, cy - 128);
        ctx.stroke();

        // Inner fine gold thread
        ctx.strokeStyle = '#F2D479';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 114);
        ctx.bezierCurveTo(cx + 56, cy - 64, cx + 56, cy + 64, cx, cy + 114);
        ctx.bezierCurveTo(cx - 56, cy + 64, cx - 56, cy - 64, cx, cy - 114);
        ctx.stroke();
        ctx.strokeStyle = '#C99B3B';
        ctx.lineWidth = 3.5;
      }
    }

    // Intricate lotus-rosette centerpiece inside each ogee
    const centers = [
      [128, 128],
      [384, 128],
      [128, 384],
      [384, 384],
      [0, 0],
      [256, 0],
      [0, 256],
      [256, 256],
    ];

    centers.forEach(([cx, cy], idx) => {
      const isPrimary = idx < 4;
      const r = isPrimary ? 46 : 30;

      // Outer scalloped gold halo
      ctx.fillStyle = isPrimary ? '#D4AF37' : '#B8892B';
      for (let p = 0; p < 12; p++) {
        const a = (p * Math.PI * 2) / 12;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * (r * 0.58), cy + Math.sin(a) * (r * 0.58));
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.42, r * 0.19, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Inner ruby petals
      ctx.fillStyle = '#8C182D';
      for (let p = 0; p < 8; p++) {
        const a = (p * Math.PI * 2) / 8 + Math.PI / 8;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * (r * 0.34), cy + Math.sin(a) * (r * 0.34));
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.25, r * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Bright zari core
      ctx.fillStyle = '#F7E19C';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5B0E1D';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2);
      ctx.fill();

      // Paisley (kairi) leaves flanking primary rosettes
      if (isPrimary) {
        const dirs = [-1, 1];
        for (const d of dirs) {
          ctx.save();
          ctx.translate(cx, cy + d * 68);
          ctx.scale(1, d);
          ctx.fillStyle = '#E5C158';
          ctx.beginPath();
          ctx.moveTo(0, -14);
          ctx.bezierCurveTo(18, -10, 14, 16, 0, 22);
          ctx.bezierCurveTo(-14, 16, -18, -10, 0, -14);
          ctx.fill();
          ctx.fillStyle = '#7A1426';
          ctx.beginPath();
          ctx.arc(0, 2, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    });

    // Small zari buti dots along intersections
    ctx.fillStyle = '#F2D479';
    for (let x = 64; x < SIZE; x += 128) {
      for (let y = 64; y < SIZE; y += 128) {
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * 10, y + Math.sin(a) * 10, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  });

  return c;
}

/** 2. Indigo Ajrakh Geometric — deep indigo, madder red, ivory star-medallion block-print lattice */
function renderIndigoAjrakh(): HTMLCanvasElement {
  const [c, ctx] = createCanvas();
  ctx.fillStyle = '#122240';
  ctx.fillRect(0, 0, SIZE, SIZE);

  const step = 128;
  drawWrapped(ctx, SIZE, () => {
    for (let gx = 0; gx < SIZE; gx += step) {
      for (let gy = 0; gy < SIZE; gy += step) {
        const cx = gx + step / 2;
        const cy = gy + step / 2;

        // Outer ivory dotted frame
        ctx.strokeStyle = '#EFE6D5';
        ctx.lineWidth = 2;
        ctx.strokeRect(gx + 6, gy + 6, step - 12, step - 12);

        // Madder red rotated square (diamond)
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#9E2A2B';
        ctx.fillRect(-38, -38, 76, 76);
        ctx.strokeStyle = '#EFE6D5';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-38, -38, 76, 76);
        ctx.restore();

        // 8-point Ajrakh star in deep indigo & turquoise accent
        ctx.fillStyle = '#1D3557';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const r = i % 2 === 0 ? 34 : 16;
          const a = (i * Math.PI) / 8;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EFE6D5';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner teal floral cross
        ctx.fillStyle = '#3D7A80';
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.save();
          ctx.translate(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
          ctx.rotate(a);
          ctx.beginPath();
          ctx.ellipse(0, 0, 10, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Ivory block-print dot center
        ctx.fillStyle = '#EFE6D5';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();

        // Corner stipple dots
        const corners = [
          [gx + 16, gy + 16],
          [gx + step - 16, gy + 16],
          [gx + 16, gy + step - 16],
          [gx + step - 16, gy + step - 16],
        ];
        ctx.fillStyle = '#D99B52';
        for (const [qx, qy] of corners) {
          ctx.beginPath();
          ctx.arc(qx, qy, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  });

  return c;
}

/** 3. Kalamkari Botanical — earthy ochre, forest green, terracotta stylized lotus vines & birds */
function renderKalamkariBotanical(): HTMLCanvasElement {
  const [c, ctx] = createCanvas();
  // Warm aged cotton parchment / ochre-cream ground
  ctx.fillStyle = '#E8D5B5';
  ctx.fillRect(0, 0, SIZE, SIZE);

  drawWrapped(ctx, SIZE, () => {
    // Flowing botanical vines in dark espresso ink
    ctx.strokeStyle = '#3A2318';
    ctx.lineWidth = 3;
    for (let i = 0; i < 2; i++) {
      const ox = i * 256;
      ctx.beginPath();
      ctx.moveTo(ox + 64, 0);
      ctx.bezierCurveTo(ox + 180, 128, ox - 40, 384, ox + 64, 512);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(ox + 192, 0);
      ctx.bezierCurveTo(ox + 80, 160, ox + 300, 352, ox + 192, 512);
      ctx.stroke();
    }

    // Serrated forest-green leaves along vines
    const leafPositions = [
      [108, 72, 0.5],
      [28, 196, -0.7],
      [96, 332, 0.6],
      [42, 448, -0.5],
      [220, 96, -0.6],
      [348, 224, 0.7],
      [268, 368, -0.5],
      [420, 140, 0.4],
      [452, 412, -0.6],
      [168, 248, 0.4],
    ];
    for (const [lx, ly, rot] of leafPositions) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = '#2E5339';
      ctx.strokeStyle = '#3A2318';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.quadraticCurveTo(0, -18, 28, 0);
      ctx.quadraticCurveTo(0, 18, -26, 0);
      ctx.fill();
      ctx.stroke();
      // Leaf vein
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(22, 0);
      ctx.stroke();
      ctx.restore();
    }

    // Stylized Kalamkari lotus blossoms in terracotta & mustard ochre
    const lotuses = [
      [128, 136, 44],
      [384, 376, 44],
      [384, 120, 34],
      [128, 388, 34],
    ];
    for (const [fx, fy, r] of lotuses) {
      // Back petals (terracotta)
      ctx.fillStyle = '#B8442A';
      ctx.strokeStyle = '#3A2318';
      ctx.lineWidth = 2;
      for (let p = 0; p < 7; p++) {
        const a = -Math.PI + (p * Math.PI) / 6;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.45, -r * 0.35, r, 0);
        ctx.quadraticCurveTo(r * 0.45, r * 0.35, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Inner ochre petals
      ctx.fillStyle = '#D49A3A';
      for (let p = 0; p < 5; p++) {
        const a = -Math.PI * 0.85 + (p * Math.PI * 0.7) / 4;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.3, -r * 0.22, r * 0.65, 0);
        ctx.quadraticCurveTo(r * 0.3, r * 0.22, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Calyx base
      ctx.fillStyle = '#2E5339';
      ctx.beginPath();
      ctx.ellipse(fx, fy + 6, r * 0.36, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Small terracotta berry clusters
    const berries = [
      [256, 256],
      [64, 256],
      [448, 256],
      [256, 48],
      [256, 464],
    ];
    for (const [bx, by] of berries) {
      ctx.fillStyle = '#9E3223';
      ctx.strokeStyle = '#3A2318';
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(bx + Math.cos(a) * 11, by + Math.sin(a) * 11, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#D49A3A';
      ctx.beginPath();
      ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  });

  return c;
}

/** 4. Cobalt Damask Heritage — royal cobalt & champagne symmetrical ornamental medallion */
function renderCobaltDamask(): HTMLCanvasElement {
  const [c, ctx] = createCanvas();
  ctx.fillStyle = '#0F2557';
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle vertical satin stripe sheen
  ctx.fillStyle = 'rgba(30, 64, 140, 0.25)';
  for (let x = 0; x < SIZE; x += 16) {
    ctx.fillRect(x, 0, 6, SIZE);
  }

  function drawMedallion(cx: number, cy: number, scale: number) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // 4-way symmetrical damask filigree
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        ctx.save();
        ctx.scale(sx, sy);

        // Outer champagne scroll
        ctx.fillStyle = '#D9C293';
        ctx.beginPath();
        ctx.moveTo(0, -108);
        ctx.bezierCurveTo(38, -96, 76, -54, 86, 0);
        ctx.bezierCurveTo(64, -22, 42, -52, 0, -68);
        ctx.closePath();
        ctx.fill();

        // Secondary steel-blue inner scroll
        ctx.fillStyle = '#4B72B0';
        ctx.beginPath();
        ctx.moveTo(0, -82);
        ctx.bezierCurveTo(28, -72, 54, -40, 62, 0);
        ctx.bezierCurveTo(40, -16, 28, -36, 0, -48);
        ctx.closePath();
        ctx.fill();

        // Acanthus leaf curl
        ctx.strokeStyle = '#F2E5C6';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(14, -14);
        ctx.bezierCurveTo(54, -12, 62, -56, 36, -68);
        ctx.stroke();

        // Delicate flourish dot
        ctx.fillStyle = '#F2E5C6';
        ctx.beginPath();
        ctx.arc(34, -68, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    // Center diamond crest
    ctx.fillStyle = '#F2E5C6';
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(22, 0);
    ctx.lineTo(0, 28);
    ctx.lineTo(-22, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0F2557';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawWrapped(ctx, SIZE, () => {
    drawMedallion(256, 256, 1.1);
    drawMedallion(0, 0, 1.1);
    drawMedallion(512, 0, 1.1);
    drawMedallion(0, 512, 1.1);
    drawMedallion(512, 512, 1.1);
  });

  return c;
}

/** 5. Terracotta Ikat Weave — feathered warp-ikat diamonds in rust, cream, teal, and charcoal */
function renderTerracottaIkat(): HTMLCanvasElement {
  const [c, ctx] = createCanvas();
  ctx.fillStyle = '#262426';
  ctx.fillRect(0, 0, SIZE, SIZE);

  const rand = mulberry32(4219);
  const stripW = 4; // vertical warp thread columns
  const cols = SIZE / stripW;

  for (let i = 0; i < cols; i++) {
    const x = i * stripW;
    // Periodically repeating diamond wave across x
    const nx = ((x % 128) / 128) * 2 - 1; // -1..1
    const dist = Math.abs(nx); // 0 at center of diamond, 1 at edge
    // Authentic ikat warp jitter
    const jitter = (rand() - 0.5) * 22;

    for (let row = -1; row <= 4; row++) {
      const cy = row * 128 + (Math.floor(x / 128) % 2 === 0 ? 64 : 0) + jitter;

      // Outer terracotta band
      const hOuter = (1 - dist) * 58;
      if (hOuter > 2) {
        ctx.fillStyle = '#B84A2E';
        ctx.fillRect(x, cy - hOuter, stripW, hOuter * 2);
      }

      // Warm cream feathered inner diamond
      const hMid = (1 - dist * 1.28) * 40;
      if (hMid > 2) {
        ctx.fillStyle = '#EDE0CC';
        ctx.fillRect(x, cy - hMid, stripW, hMid * 2);
      }

      // Deep teal core
      const hCore = (1 - dist * 1.75) * 22;
      if (hCore > 2) {
        ctx.fillStyle = '#1E6F73';
        ctx.fillRect(x, cy - hCore, stripW, hCore * 2);
      }

      // Gold center spark
      const hDot = (1 - dist * 2.5) * 9;
      if (hDot > 1.5) {
        ctx.fillStyle = '#D9A043';
        ctx.fillRect(x, cy - hDot, stripW, hDot * 2);
      }
    }
  }

  // Subtle horizontal weft thread texture
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  for (let y = 0; y < SIZE; y += 3) {
    ctx.fillRect(0, y, SIZE, 1);
  }

  return c;
}

export function generateBuiltInPatterns(): PatternItem[] {
  const defs: Array<{ id: string; name: string; subtitle: string; render: () => HTMLCanvasElement }> = [
    {
      id: 'banarasi-zari',
      name: 'Banarasi Zari Brocade',
      subtitle: 'Crimson Silk · Gold Floral Jaal',
      render: renderBanarasiBrocade,
    },
    {
      id: 'indigo-ajrakh',
      name: 'Indigo Ajrakh Geometric',
      subtitle: 'Indigo · Madder Star Block-Print',
      render: renderIndigoAjrakh,
    },
    {
      id: 'kalamkari-botanical',
      name: 'Kalamkari Botanical',
      subtitle: 'Ochre · Forest Lotus & Vines',
      render: renderKalamkariBotanical,
    },
    {
      id: 'cobalt-damask',
      name: 'Cobalt Damask Heritage',
      subtitle: 'Royal Cobalt · Champagne Medallion',
      render: renderCobaltDamask,
    },
    {
      id: 'terracotta-ikat',
      name: 'Terracotta Ikat Weave',
      subtitle: 'Rust · Teal Feathered Warp Ikat',
      render: renderTerracottaIkat,
    },
  ];

  return defs.map((d) => {
    const canvas = d.render();
    return {
      id: d.id,
      name: d.name,
      subtitle: d.subtitle,
      origin: 'built-in',
      canvas,
      thumbnailUrl: canvas.toDataURL('image/png'),
    };
  });
}

/**
 * Deterministic prompt-to-pattern synthesizer for zero-API-key creative exploration.
 * Parses mood, style, and color keywords from the user prompt and renders a bespoke 512x512 seamless motif.
 */
export function synthesizeMotifFromPrompt(prompt: string): PatternItem {
  const cleanPrompt = prompt.trim() || 'Modern gold geometric silk brocade';
  const lower = cleanPrompt.toLowerCase();
  const seed = hashString(lower + Date.now().toString().slice(-4));
  const rand = mulberry32(seed);

  // Pick palette from prompt keywords
  let bg = '#16213E';
  let c1 = '#D4AF37';
  let c2 = '#E94560';
  let c3 = '#F4EBD0';

  if (lower.includes('emerald') || lower.includes('green') || lower.includes('forest') || lower.includes('botanical')) {
    bg = '#0D2B22'; c1 = '#D4AF37'; c2 = '#2E8B57'; c3 = '#E8F3EC';
  } else if (lower.includes('terracotta') || lower.includes('rust') || lower.includes('desert') || lower.includes('scandinavian')) {
    bg = '#2B1D19'; c1 = '#C85A32'; c2 = '#E2A76F'; c3 = '#F5E9DA';
  } else if (lower.includes('bridal') || lower.includes('crimson') || lower.includes('red') || lower.includes('banarasi')) {
    bg = '#4F0B1A'; c1 = '#E5BE52'; c2 = '#A31B36'; c3 = '#FBF0D9';
  } else if (lower.includes('indigo') || lower.includes('blue') || lower.includes('peacock') || lower.includes('cobalt')) {
    bg = '#0E1F40'; c1 = '#22B8CF'; c2 = '#D4AF37'; c3 = '#EDF2F7';
  } else if (lower.includes('pastel') || lower.includes('spring') || lower.includes('rose') || lower.includes('blush')) {
    bg = '#2A1F2D'; c1 = '#E6A4B4'; c2 = '#9EC5AB'; c3 = '#F9F3EE';
  } else if (lower.includes('black') || lower.includes('monochrome') || lower.includes('minimal')) {
    bg = '#111318'; c1 = '#E2E8F0'; c2 = '#64748B'; c3 = '#D4AF37';
  }

  const [canvas, ctx] = createCanvas();
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  const isGeo = lower.includes('geo') || lower.includes('scandinavian') || lower.includes('modern') || lower.includes('grid') || lower.includes('minimal');
  const isFloral = lower.includes('floral') || lower.includes('peacock') || lower.includes('lotus') || lower.includes('botanical') || lower.includes('vine');

  drawWrapped(ctx, SIZE, () => {
    if (isGeo && !isFloral) {
      const cells = 4;
      const step = SIZE / cells;
      for (let gx = 0; gx < cells; gx++) {
        for (let gy = 0; gy < cells; gy++) {
          const x = gx * step;
          const y = gy * step;
          const cx = x + step / 2;
          const cy = y + step / 2;
          ctx.strokeStyle = c1;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, step * 0.42, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = (gx + gy) % 2 === 0 ? c2 : c1;
          ctx.beginPath();
          ctx.moveTo(cx, y + 12);
          ctx.lineTo(x + step - 12, cy);
          ctx.lineTo(cx, y + step - 12);
          ctx.lineTo(x + 12, cy);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = c3;
          ctx.beginPath();
          ctx.arc(cx, cy, 10 + rand() * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // Ornate floral / paisley / peacock medallion synthesis
      const centers = [
        [128, 128], [384, 128], [128, 384], [384, 384], [256, 256], [0, 0], [256, 0], [0, 256],
      ];
      const petals = 8 + Math.floor(rand() * 5) * 2;
      centers.forEach(([cx, cy], idx) => {
        const r = idx < 4 ? 52 : 34;
        ctx.fillStyle = idx % 2 === 0 ? c1 : c2;
        for (let p = 0; p < petals; p++) {
          const a = (p * Math.PI * 2) / petals;
          ctx.save();
          ctx.translate(cx + Math.cos(a) * (r * 0.55), cy + Math.sin(a) * (r * 0.55));
          ctx.rotate(a);
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.44, r * 0.18, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.strokeStyle = c3;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = c3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  });

  const title = cleanPrompt.length > 28 ? cleanPrompt.slice(0, 28) + '…' : cleanPrompt;
  return {
    id: 'synth-' + Date.now(),
    name: title,
    subtitle: 'Procedural Synthesis · Seamless 512px',
    origin: 'synthesized',
    canvas,
    thumbnailUrl: canvas.toDataURL('image/png'),
    prompt: cleanPrompt,
  };
}
