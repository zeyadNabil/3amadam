import { MENU_PRODUCTS } from '@core/data/menu.data';

import { localizeProduct } from './menu-en';

describe('English menu', () => {
  it('translates every product name and variant label', () => {
    for (const product of MENU_PRODUCTS) {
      const en = localizeProduct(product, 'en');
      expect(en.name).withContext(product.id).not.toBe(product.name);
      expect(en.name).withContext(product.id).not.toMatch(/[\u0600-\u06FF]/);
      for (const v of en.variants ?? []) {
        expect(v.label).withContext(`${product.id}/${v.id}`).not.toMatch(/[\u0600-\u06FF]/);
      }
      expect(en.variantGroup?.label ?? '').withContext(product.id).not.toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('keeps the data as written for Arabic', () => {
    const product = MENU_PRODUCTS[0];
    expect(localizeProduct(product, 'ar')).toBe(product);
  });
});
