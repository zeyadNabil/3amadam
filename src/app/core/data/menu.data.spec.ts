import { isValidProductPricing } from '@core/models/product.model';

import { MENU_PRODUCTS } from './menu.data';

describe('MENU_PRODUCTS', () => {
  it('every product has valid pricing', () => {
    for (const product of MENU_PRODUCTS) {
      expect(isValidProductPricing(product)).withContext(product.id).toBe(true);
    }
  });
});