import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { Category } from '@core/models/category.model';
import { Product } from '@core/models/product.model';

export abstract class MenuRepository {
  abstract getCategories(): Observable<Category[]>;
  abstract getProducts(): Observable<Product[]>;
  abstract getProductById(id: string): Observable<Product | undefined>;
}

export const MENU_REPOSITORY = new InjectionToken<MenuRepository>('MenuRepository');