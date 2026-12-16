import { Injectable, signal } from '@angular/core';

import { Product } from '@core/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductSheetService {
  private readonly productSignal = signal<Product | null>(null);
  private readonly mobileSignal = signal(
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  );

  readonly product = this.productSignal.asReadonly();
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