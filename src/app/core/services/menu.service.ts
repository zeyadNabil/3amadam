import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { currentLang } from '@core/i18n/language';
import { localizeCategory, localizeProduct } from '@core/i18n/menu-en';
import { Category } from '@core/models/category.model';
import { Product } from '@core/models/product.model';
import { MENU_REPOSITORY } from '@core/repositories/menu.repository';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly menuRepo = inject(MENU_REPOSITORY);

  private readonly categoriesSignal = signal<Category[]>([]);
  private readonly productsSignal = signal<Product[]>([]);
  private readonly loadedSignal = signal(false);

  /** Names, descriptions and variant labels follow the active site language. */
  readonly categories = computed(() => {
    const lang = currentLang();
    return this.categoriesSignal().map((c) => localizeCategory(c, lang));
  });
  readonly products = computed(() => {
    const lang = currentLang();
    return this.productsSignal().map((p) => localizeProduct(p, lang));
  });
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
    return this.products().filter((p) => p.categoryId === categoryId);
  }

  getProductById(id: string): Product | undefined {
    return this.products().find((p) => p.id === id);
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return this.categories().find((c) => c.slug === slug);
  }
}
