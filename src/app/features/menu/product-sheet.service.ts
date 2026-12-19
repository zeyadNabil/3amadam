import { Injectable, computed, inject, signal } from '@angular/core';

import { Product } from '@core/models/product.model';
import { MenuService } from '@core/services/menu.service';

@Injectable({ providedIn: 'root' })
export class ProductSheetService {
  private readonly menu = inject(MenuService);
  private readonly productSignal = signal<Product | null>(null);
  private readonly mobileSignal = signal(
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  );

  /** Always the current-language version of the opened product. */
  readonly product = computed(() => {
    const opened = this.productSignal();
    return opened ? (this.menu.getProductById(opened.id) ?? opened) : null;
  });
  readonly isMobile = this.mobileSignal.asReadonly();

  open(product: Product): void {
    this.productSignal.set(product);
    if (typeof window !== 'undefined') {
      this.mobileSignal.set(window.matchMedia('(max-width: 767px)').matches);
    }
  }

  close(): void {
    this.productSignal.set(null);
  }
}
