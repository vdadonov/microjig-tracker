export const LURE_SHAPES = {
  slug: "Слаг",
  craw: "Рак",
  creature: "Креатура",
  shad: "Червь",
} as const;

export type LureShape = keyof typeof LURE_SHAPES;

export const COLOR_GROUPS = {
  dark: "Темные",
  natural: "Натуральные",
  bright: "Яркие",
} as const;

export type ColorGroup = keyof typeof COLOR_GROUPS;

export const HOOK_TYPES = {
  single: "Одинарный",
  offset: "Офсетный",
} as const;

export type HookType = keyof typeof HOOK_TYPES;

export interface HookSetup {
  type: HookType;
  size: number;
}

export interface Lure {
  id: string;
  brand: string;
  model: string;
  sizeInches: number;
  shape: LureShape;
  colorName: string;
  colorGroup: ColorGroup;
  packsCount: number;
  optimalWeightsGrams: number[];
  recommendedHook: HookSetup;
  notes?: string;
}

export type NewLureInput = Omit<Lure, "id">;

export interface LureFilters {
  search: string;
  shape: LureShape | "all";
  colorGroup: ColorGroup | "all";
  weight: number | null;
  onlyInStock: boolean;
}
