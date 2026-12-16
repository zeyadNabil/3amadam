import { Injectable, computed, inject, signal } from '@angular/core';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { STORAGE_KEYS } from '@core/constants/storage-keys';
import { CartItem } from '@core/models/cart-item.model';
import { Product } from '@core/models/product.model';
import { Variant } from '@core/models/variant.model';
import { createCartLineKey } from '@core/utils/id.util';
import { computeSubtotalEgp, computeTotalEgp } from '@core/utils/price.util';

import { StorageService } from './storage.service';

export interface AddToCartInput {
  product: Product;
  variant?: Variant;
  quantity: number;
  note?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storage = inject(StorageService);
  private readonly settings = inject(APP_SETTINGS_TOKEN);

  private readonly itemsSignal = signal<CartItem[]>(this.loadFromStorage());
  private readonly deliveryModeSignal = signal(true);

  readonly items = this.itemsSignal.asReadonly();
  readonly count = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0),
  );
  readonly subtotal = computed(() => computeSubtotalEgp(this.itemsSignal()));
  readonly deliveryFee = computed(() =>
    this.deliveryModeSignal() ? this.settings.deliveryFeeEgp : 0,
  );
  readonly total = computed(() =>
    computeTotalEgp(
      this.subtotal(),
      this.settings.deliveryFeeEgp,
      this.deliveryModeSignal(),
    ),
  );
  readonly meetsMinimum = computed(
    () => this.subtotal() >= this.settings.minimumOrderEgp,
  );

  setDeliveryMode(isDelivery: boolean): void {
    this.deliveryModeSignal.set(isDelivery);
  }

  add(input: AddToCartInput): void {
    const unitPrice = this.resolveUnitPrice(input.product, input.variant);
    if (unitPrice == null) {
      return;
    }
    const key = createCartLineKey(
      input.product.id,
      input.variant?.id,
      input.note,
    );
    const existing = this.itemsSignal().find((i) => i.key === key);
    if (existing) {
      this.updateQuantity(key, existing.quantity + input.quantity);
      return;
    }
    const item: CartItem = {
      key,
      productId: input.product.id,
      variantId: input.variant?.id,
      quantity: input.quantity,
      note: input.note?.trim() || undefined,
      unitPrice,
      productName: input.product.name,
      variantLabel: input.variant?.label,
    };
    this.persist([...this.itemsSignal(), item]);
  }

  updateQuantity(key: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(key);
      return;
    }
    this.persist(
      this.itemsSignal().map((item) =>
        item.key === key ? { ...item, quantity } : item,
      ),
    );
  }

  remove(key: string): void {
    this.persist(this.itemsSignal().filter((item) => item.key !== key));
  }

  clear(): void {
    this.persist([]);
  }

  private resolveUnitPrice(product: Product, variant?: Variant): number | null {
    if (variant) {
      return variant.price;
    }
    if (typeof product.price === 'number') {
      return product.price;
    }
    if (product.variants?.length === 1) {
      return product.variants[0].price;
    }
    return null;
  }

  private persist(items: CartItem[]): void {
    this.itemsSignal.set(items);
    this.storage.setItem(STORAGE_KEYS.cart, JSON.stringify(items));
  }

  private loadFromStorage(): CartItem[] {
    const raw = this.storage.getItem(STORAGE_KEYS.cart);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}