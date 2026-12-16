import { CartItem } from '@core/models/cart-item.model';

import { computeSubtotalEgp, computeTotalEgp } from './price.util';

describe('price utils', () => {
  const items: CartItem[] = [
    {
      key: 'a',
      productId: 'p1',
      quantity: 2,
      unitPrice: 10,
      productName: 'test',
    },
    {
      key: 'b',
      productId: 'p2',
      quantity: 1,
      unitPrice: 25,
      productName: 'test2',
    },
  ];

  it('computes subtotal', () => {
    expect(computeSubtotalEgp(items)).toBe(45);
  });

  it('computes total with delivery fee', () => {
    expect(computeTotalEgp(45, 15, true)).toBe(60);
    expect(computeTotalEgp(45, 15, false)).toBe(45);
  });
});