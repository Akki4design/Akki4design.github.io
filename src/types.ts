export type AppMode = 'showcase' | 'studio' | 'blueprint';

export type StudioTool = 'repeat' | 'screens' | 'colorway' | 'mockup' | 'spec';

export type RepeatMode = 'block' | 'half-drop' | 'half-brick' | 'mirror' | 'step-third';

export type MockupProduct = 'saree' | 'trench' | 'homeware' | 'drape';

export type FabricFinish = 'silk' | 'cotton' | 'linen' | 'jacquard';

export interface PatternItem {
  id: string;
  name: string;
  subtitle: string;
  origin: 'built-in' | 'uploaded' | 'ai-generated' | 'synthesized';
  canvas: HTMLCanvasElement;
  thumbnailUrl: string;
  imageUrl?: string;
  prompt?: string;
}

export interface ColorScreen {
  index: number;
  originalHex: string;
  currentHex: string;
  rgb: [number, number, number];
  textileName: string;
  coveragePct: number;
  visible: boolean;
  role: 'Ground' | 'Base' | 'Midtone' | 'Highlight' | 'Accent';
}

export interface QuantizationResult {
  width: number;
  height: number;
  /** Cluster index per pixel (length = width * height) */
  labels: Uint8Array;
  screens: ColorScreen[];
}

export interface ColorwayPreset {
  id: string;
  name: string;
  description: string;
  /** Ordered from darkest to lightest so any pattern maps naturally */
  palette: string[];
}

export interface MillCostEstimate {
  screenCount: number;
  totalCoveragePct: number;
  costPerMeterInr: number;
  costPerMeterUsd: number;
  screenSetupInr: number;
  screenSetupUsd: number;
  repeatWastePct: number;
}
