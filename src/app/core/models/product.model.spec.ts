import { isValidProductPricing } from './product.model';

describe('product pricing guard', () => {
  it('accepts single price without variants', () => {
    expect(
      isValidProductPricing({
        id: '1',
        categoryId: 'c',
        name: 'test',
        isAvailable: true,
        price: 10,
      }),
    ).toBe(true);
  });

  it('accepts variants without single price', () => {
    expect(
      isValidProductPricing({
        id: '1',
        categoryId: 'c',
        name: 'test',
        isAvailable: true,
        variantGroup: { id: 'size', label: 'الحجم' },
        variants: [{ id: 's', label: 'صغير', price: 10 }],
      }),
    ).toBe(true);
  });

  it('rejects both price and variants', () => {
    expect(
      isValidProductPricing({
        id: '1',
        categoryId: 'c',
        name: 'test',
        isAvailable: true,
        price: 10,
        variantGroup: { id: 'size', label: 'الحجم' },
        variants: [{ id: 's', label: 'صغير', price: 10 }],
      }),
    ).toBe(false);
  });
});