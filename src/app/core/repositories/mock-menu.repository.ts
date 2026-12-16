import { Injectable } from '@angular/core';
import { delay, of } from 'rxjs';

import { CATEGORIES } from '@core/data/categories.data';
import { MENU_PRODUCTS } from '@core/data/menu.data';
import { Category } from '@core/models/category.model';
import { Product } from '@core/models/product.model';

import { MenuRepository } from './menu.repository';

@Injectable()
export class MockMenuRepository extends MenuRepository {
  private readonly categories = [...CATEGORIES].sort((a, b) => a.order - b.order);
  private readonly products = [...MENU_PRODUCTS];

  getCategories() {
    return of(this.categories as Category[]).pipe(delay(150));
  }

  getProducts() {
    return of(this.products as Product[]).pipe(delay(200));
  }

  getProductById(id: string) {
    const product = this.products.find((p) => p.id === id);
    return of(product).pipe(delay(100));
  }
}