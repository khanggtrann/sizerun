import type { Style } from './types';

export const everydayTee: Style = {
  id: 'acme-everyday-tee',
  name: 'Everyday Tee',
  brand: 'Acme Basics',
  colors: ['Black', 'White', 'Navy', 'Heather Grey'],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  priceTiers: [
    { min: 1, max: 11, price: 10.0 },
    { min: 12, max: 47, price: 8.5 },
    { min: 48, max: null, price: 7.0 },
  ],
  moq: 12,
  casePacks: [{ size: 'XS', multiple: 6 }],
  variants: [
    // Black
    { color: 'Black', size: 'XS', stock: 24 },
    { color: 'Black', size: 'S', stock: 48 },
    { color: 'Black', size: 'M', stock: 72 },
    { color: 'Black', size: 'L', stock: 60 },
    { color: 'Black', size: 'XL', stock: 36 },
    // White
    { color: 'White', size: 'XS', stock: 12 },
    { color: 'White', size: 'S', stock: 48 },
    { color: 'White', size: 'M', stock: 60 },
    { color: 'White', size: 'L', stock: 36 },
    { color: 'White', size: 'XL', stock: 18 },
    // Navy
    { color: 'Navy', size: 'XS', stock: 6 },
    { color: 'Navy', size: 'S', stock: 24 },
    { color: 'Navy', size: 'M', stock: 36 },
    { color: 'Navy', size: 'L', stock: 24 },
    { color: 'Navy', size: 'XL', stock: 0 }, // out of stock
    // Heather Grey
    { color: 'Heather Grey', size: 'XS', stock: 0 }, // out of stock
    { color: 'Heather Grey', size: 'S', stock: 12 },
    { color: 'Heather Grey', size: 'M', stock: 24 },
    { color: 'Heather Grey', size: 'L', stock: 3 }, // low stock
    { color: 'Heather Grey', size: 'XL', stock: 2 }, // low stock
  ],
};
