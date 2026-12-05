import { describe, it, expect } from 'vitest';
import { calculatePrice, validateMOQ, validateCasePacks, validateStock } from './engine';
import { everydayTee } from './sample-data';

describe('engine stubs (pre-sprint 2)', () => {
  it('calculatePrice returns a PriceResult shape', () => {
    const result = calculatePrice(everydayTee, {});
    expect(result).toHaveProperty('totalQty');
    expect(result).toHaveProperty('unitPrice');
    expect(result).toHaveProperty('totalPrice');
    expect(result).toHaveProperty('tierApplied');
  });

  it('validateMOQ returns an MOQResult shape', () => {
    const result = validateMOQ(everydayTee, {});
    expect(result).toHaveProperty('passes');
    expect(result).toHaveProperty('totalQty');
    expect(result).toHaveProperty('required');
    expect(result).toHaveProperty('shortfall');
  });

  it('validateCasePacks returns a CasePackResult shape', () => {
    const result = validateCasePacks(everydayTee, {});
    expect(result).toHaveProperty('passes');
    expect(result).toHaveProperty('violations');
  });

  it('validateStock returns a StockResult shape', () => {
    const result = validateStock(everydayTee, {});
    expect(result).toHaveProperty('passes');
    expect(result).toHaveProperty('overstock');
  });
});
