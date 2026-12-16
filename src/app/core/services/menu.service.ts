import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Category } from '@core/models/category.model';
import { Product } from '@core/models/product.model';
import { MENU_REPOSITORY } from '@core/repositories/menu.repository';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly menuRepo = inject(MENU_REPOSITORY);

  private readonly categoriesSignal = signal<Category[]>([]);
  private readonly productsSignal = signal<Product[]>([]);
  private readonly loadedSignal = signal(false);

  readonly categories = this.categoriesSignal.asReadonly();
  readonly products = this.productsSignal.asReadonly();
  readonly loaded = this.loadedSignal.asReadonly();

  async load(): Promise<void> {
    if (this.loadedSignal()) {
      return;
    }
    const [categories, products] = await Promise.all([
      firstValueFrom(this.menuRepo.getCategories()),
      firstValueFrom(this.menuRepo.getProducts()),
    ]);
    this.categoriesSignal.set(categories);
    this.productsSignal.set(products);
    this.loadedSignal.set(true);
  }

  getProductsByCategory(categoryId: string): Product[] {
    return this.productsSignal().filter((p) => p.categoryId === categoryId);
  }

  getProductById(id: string): Product | undefined {
    return this.productsSignal().find((p) => p.id === id);
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return this.categoriesSignal().find((c) => c.slug === slug);
  }
}