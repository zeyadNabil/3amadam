import { TestBed } from '@angular/core/testing';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { APP_SETTINGS } from '@core/config/app-settings';
import { Product } from '@core/models/product.model';
import { StorageService } from '@core/services/storage.service';

import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const product: Product = {
    id: 'p1',
    categoryId: 'c1',
    name: 'فول عادي',
    isAvailable: true,
    price: 10,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CartService,
        StorageService,
        { provide: APP_SETTINGS_TOKEN, useValue: APP_SETTINGS },
      ],
    });
    service = TestBed.inject(CartService);
    service.clear();
  });

  it('adds and counts items', () => {
    service.add({ product, quantity: 2 });
    expect(service.count()).toBe(2);
    expect(service.subtotal()).toBe(20);
  });

  it('merges same line key', () => {
    service.add({ product, quantity: 1 });
    service.add({ product, quantity: 2 });
    expect(service.count()).toBe(3);
  });

  it('removes by key on zero quantity', () => {
    service.add({ product, quantity: 1 });
    const key = service.items()[0].key;
    service.updateQuantity(key, 0);
    expect(service.count()).toBe(0);
  });
});