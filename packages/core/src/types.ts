/** A single price tier: applies when total style quantity is in [min, max] (max = null means no upper limit) */
export interface PriceTier {
  min: number;
  max: number | null;
  price: number; // unit price in dollars
}

/** Case-pack rule: quantity must be a multiple of `multiple` */
export interface CasePack {
  size: string;
  multiple: number;
}

/** A single color+size variant with its stock level */
export interface Variant {
  color: string;
  size: string;
  stock: number; // 0 = out of stock
}

/** A style (e.g. "Everyday Tee") with all its variants and pricing rules */
export interface Style {
  id: string;
  name: string;
  brand: string;
  colors: string[];
  sizes: string[];
  variants: Variant[];
  priceTiers: PriceTier[]; // pooled: apply to total qty across all variants
  moq: number; // minimum order quantity for the whole style (mix & match)
  casePacks: CasePack[]; // per-size case-pack multiples (empty = no restriction)
}

/** The quantity a buyer has entered per variant (keyed by "color:size") */
export type VariantQuantities = Record<string, number>;

/** Result of a price calculation */
export interface PriceResult {
  totalQty: number;
  unitPrice: number;
  totalPrice: number;
  tierApplied: PriceTier | null;
}

/** Result of an MOQ validation */
export interface MOQResult {
  passes: boolean;
  totalQty: number;
  required: number;
  shortfall: number;
}

/** Result of a case-pack validation */
export interface CasePackResult {
  passes: boolean;
  violations: Array<{ color: string; size: string; qty: number; multiple: number }>;
}

/** Result of a stock validation */
export interface StockResult {
  passes: boolean;
  overstock: Array<{ color: string; size: string; qty: number; stock: number }>;
}
