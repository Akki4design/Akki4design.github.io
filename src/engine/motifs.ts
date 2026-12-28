import type { PatternItem } from '../types';

export interface ShowcasePrintMeta {
  id: string;
  name: string;
  subtitle: string;
  imageUrl: string;
}

export const SHOWCASE_PRINTS: ShowcasePrintMeta[] = [
  {
    id: 'banarasi-zari',
    name: 'Banarasi Zari Brocade',
    subtitle: 'Crimson Silk · Antique Gold Paisley',
    imageUrl: '/showcase/print-banarasi.webp',
  },
  {
    id: 'cobalt-damask',
    name: 'Cobalt Linen Damask',
    subtitle: 'Royal Cobalt · Matte Ivory Botanical',
    imageUrl: '/showcase/print-cobalt.webp',
  },
  {
    id: 'indigo-ajrakh',
    name: 'Indigo Ajrakh Star',
    subtitle: 'Natural Indigo · Madder Handloom',
    imageUrl: '/showcase/print-ajrakh.webp',
  },
  {
    id: 'kalamkari-lotus',
    name: 'Kalamkari Lotus Vine',
    subtitle: 'Forest Green · Ochre · Organic Cotton',
    imageUrl: '/showcase/print-kalamkari.webp',
  },
];

function createCanvasFromImage(img: HTMLImageElement, targetSize = 768): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = targetSize;
  canvas.height = targetSize;
  const ctx = canvas.getContext('2d')!;
  const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const sx = ((img.naturalWidth || img.width) - side) / 2;
  const sy = ((img.naturalHeight || img.height) - side) / 2;
  ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);
  return canvas;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = url;
  });
}

/**
 * Loads all 4 photorealistic WebP textile prints directly into high-res studio canvases.
 */
export async function loadPhotorealisticPatterns(): Promise<PatternItem[]> {
  const loaded = await Promise.all(
    SHOWCASE_PRINTS.map(async (meta) => {
      const img = await loadImage(meta.imageUrl);
      const canvas = createCanvasFromImage(img, 768);
      return {
        id: meta.id,
        name: meta.name,
        subtitle: meta.subtitle,
        origin: 'built-in' as const,
        canvas,
        thumbnailUrl: meta.imageUrl,
        imageUrl: meta.imageUrl,
      };
    })
  );
  return loaded;
}

/**
 * Creates a PatternItem from any user-uploaded image file or data URL.
 */
export async function createPatternFromUrl(
  url: string,
  name: string,
  subtitle: string,
  origin: PatternItem['origin'],
  prompt?: string
): Promise<PatternItem> {
  const img = await loadImage(url);
  const canvas = createCanvasFromImage(img, 768);
  return {
    id: `pattern-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    subtitle,
    origin,
    canvas,
    thumbnailUrl: canvas.toDataURL('image/webp', 0.85),
    prompt,
  };
}

/**
 * Fallback deterministic variant generator when BYOK AI key is not supplied:
 * applies an editorial color-graded blend over one of the real photographic textile scans
 * so zero cartoon shapes ever appear in the studio.
 */
export async function synthesizeMotifFromPrompt(prompt: string): Promise<PatternItem> {
  const hash = Array.from(prompt).reduce((acc, ch) => ((acc * 31 + ch.charCodeAt(0)) >>> 0), 7);
  const base = SHOWCASE_PRINTS[hash % SHOWCASE_PRINTS.length];
  const img = await loadImage(base.imageUrl);
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const hue = (hash * 47) % 360;
  ctx.filter = `hue-rotate(${hue}deg) saturate(1.12) contrast(1.04)`;
  ctx.drawImage(img, 0, 0, 768, 768);
  ctx.filter = 'none';

  const shortName = prompt.trim().split(/\s+/).slice(0, 3).join(' ') || 'Studio Variant';
  return {
    id: `variant-${Date.now()}`,
    name: shortName.charAt(0).toUpperCase() + shortName.slice(1),
    subtitle: 'Editorial Color-Graded Variant',
    origin: 'synthesized',
    canvas,
    thumbnailUrl: canvas.toDataURL('image/webp', 0.85),
    prompt,
  };
}
