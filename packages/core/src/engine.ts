import type {
  Style,
  VariantQuantities,
  PriceResult,
  MOQResult,
  CasePackResult,
  StockResult,
} from './types';

/**
 * Calculate the pooled price for all entered quantities.
 * Pools total qty across all variants to find the right tier.
 * TODO: implement in sprint 2
 */
export function calculatePrice(
  style: Style,
  quantities: VariantQuantities
): PriceResult {
  // TODO: sum all quantities, find the matching tier, return unit + total price
  void style;
  void quantities;
  return { totalQty: 0, unitPrice: 0, totalPrice: 0, tierApplied: null };
}

/**
 * Check whether the total quantity meets the style's MOQ.
 * Mix-and-match: any combination of colors/sizes counts.
 * TODO: implement in sprint 2
 */
export function validateMOQ(
  style: Style,
  quantities: VariantQuantities
): MOQResult {
  // TODO: sum quantities, compare to style.moq
  void style;
  void quantities;
  return { passes: false, totalQty: 0, required: 0, shortfall: 0 };
}

/**
 * Check that every variant's quantity respects its case-pack multiple.
 * Only sizes listed in style.casePacks are constrained.
 * TODO: implement in sprint 2
 */
export function validateCasePacks(
  style: Style,
  quantities: VariantQuantities
): CasePackResult {
  // TODO: for each casePack rule, check every color at that size
  void style;
  void quantities;
  return { passes: true, violations: [] };
}

/**
 * Check that no variant quantity exceeds available stock.
 * TODO: implement in sprint 2
 */
export function validateStock(
  style: Style,
  quantities: VariantQuantities
): StockResult {
  // TODO: compare each qty to its variant's stock
  void style;
  void quantities;
  return { passes: true, overstock: [] };
}
