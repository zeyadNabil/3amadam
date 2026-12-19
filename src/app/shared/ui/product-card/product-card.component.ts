import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { resolveCategoryImage, resolveProductImage } from '@core/data/product-images';
import { Product, hasSinglePrice } from '@core/models/product.model';
import { CartService } from '@core/services/cart.service';
import { ProductSheetService } from '@features/menu/product-sheet.service';
import { CartAnchorService } from '@shared/motion/cart-anchor.service';
import { MotionService } from '@shared/motion/motion.service';
import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';
import { BadgeComponent } from '@shared/ui/badge/badge.component';
import { categoryIcon } from '@shared/ui/category-visuals';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { QuantityStepperComponent } from '@shared/ui/quantity-stepper/quantity-stepper.component';
import { ToastService } from '@shared/ui/toast/toast.service';

@Component({
  selector: 'app-product-card',
  imports: [BadgeComponent, IconComponent, QuantityStepperComponent, EgpCurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  host: {
    '[class.is-unavailable]': '!product().isAvailable',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input.required<Product>();
  /** Shows the «الأكثر طلباً» badge (only for products flagged by the owner). */
  featured = input(false);
  /** Eager-load the image for above-the-fold cards. */
  eager = input(false);

  readonly ui = UI_TEXT;
  readonly cartEnabled = inject(APP_SETTINGS_TOKEN).cartEnabled;
  private readonly cart = inject(CartService);
  private readonly sheet = inject(ProductSheetService);
  private readonly motion = inject(MotionService);
  private readonly anchors = inject(CartAnchorService);
  private readonly toast = inject(ToastService);

  private readonly media = viewChild<ElementRef<HTMLElement>>('media');

  readonly imageLoaded = signal(false);
  readonly imageFailed = signal(false);

  private readonly useCategoryImage = signal(false);

  readonly image = computed(() =>
    this.useCategoryImage()
      ? resolveCategoryImage(this.product().categoryId)
      : resolveProductImage(this.product()),
  );
  readonly icon = computed(() => categoryIcon(this.product().categoryId));
  readonly single = computed(() => hasSinglePrice(this.product()));
  readonly price = computed(() => {
    const p = this.product();
    return hasSinglePrice(p) ? p.price : Math.min(...(p.variants?.map((v) => v.price) ?? [0]));
  });
  readonly hasVariants = computed(() => (this.product().variants?.length ?? 0) > 1);

  /** The note-less, variant-less line for single-price products (driven by the stepper). */
  readonly simpleLine = computed(() =>
    this.cart.items().find((i) => i.productId === this.product().id && !i.variantId && !i.note),
  );
  readonly inCartCount = computed(() =>
    this.cart
      .items()
      .filter((i) => i.productId === this.product().id)
      .reduce((n, i) => n + i.quantity, 0),
  );

  add(event: Event): void {
    const p = this.product();
    if (!p.isAvailable) {
      return;
    }
    if (!this.single() && this.hasVariants()) {
      this.sheet.open(p);
      return;
    }
    this.cart.add({ product: p, quantity: 1 });
    const from = this.media()?.nativeElement ?? (event.currentTarget as HTMLElement);
    this.motion.flyToCart(
      from,
      this.anchors.current(),
      this.imageLoaded() && !this.imageFailed() ? (this.image()?.src ?? null) : null,
    );
    this.toast.show(`${UI_TEXT.menu.added}: ${p.name}`);
  }

  setQuantity(quantity: number): void {
    const line = this.simpleLine();
    if (line) {
      this.cart.updateQuantity(line.key, quantity);
    }
  }

  onImageError(): void {
    if (this.image()?.isFallback) {
      this.imageFailed.set(true);
      this.imageLoaded.set(true);
      return;
    }
    this.useCategoryImage.set(true);
  }

  openDetails(): void {
    if (this.product().isAvailable) {
      this.sheet.open(this.product());
    }
  }
}
