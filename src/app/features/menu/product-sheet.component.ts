import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';

import { NgTemplateOutlet } from '@angular/common';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { resolveProductImage } from '@core/data/product-images';
import { Product } from '@core/models/product.model';
import { Variant } from '@core/models/variant.model';
import { CartService } from '@core/services/cart.service';
import { ToastService } from '@shared/ui/toast/toast.service';
import { BottomSheetComponent } from '@shared/ui/bottom-sheet/bottom-sheet.component';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { ModalComponent } from '@shared/ui/modal/modal.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { QuantityStepperComponent } from '@shared/ui/quantity-stepper/quantity-stepper.component';
import { RadioGroupComponent } from '@shared/ui/radio-group/radio-group.component';
import { TextareaComponent } from '@shared/ui/textarea/textarea.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { ProductSheetService } from './product-sheet.service';

@Component({
  selector: 'app-product-sheet',
  imports: [
    BottomSheetComponent,
    ModalComponent,
    ButtonComponent,
    RadioGroupComponent,
    QuantityStepperComponent,
    PriceComponent,
    TextareaComponent,
    ReactiveFormsModule,
    NgTemplateOutlet,
  ],
  templateUrl: './product-sheet.component.html',
  styleUrl: './product-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductSheetComponent {
  readonly ui = UI_TEXT;
  readonly cartEnabled = inject(APP_SETTINGS_TOKEN).cartEnabled;
  readonly sheet = inject(ProductSheetService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  readonly noteControl = new FormControl('');
  readonly quantity = signal(1);
  readonly selectedVariantId = signal<string | null>(null);

  readonly product = computed(() => this.sheet.product());
  readonly image = computed(() => {
    const p = this.product();
    return p ? resolveProductImage(p) : null;
  });
  readonly lineTotal = computed(() => {
    const p = this.product();
    if (!p) {
      return 0;
    }
    const variant = this.selectedVariant();
    const unit = variant?.price ?? p.price ?? 0;
    return unit * this.quantity();
  });

  constructor() {
    // Reset the form only when a different product opens, not when the language changes.
    const openedId = computed(() => this.sheet.product()?.id ?? null);
    effect(() => {
      if (openedId()) {
        untracked(() => this.onOpen(this.sheet.product()!));
      }
    });
  }

  readonly variantOptions = computed(() => {
    const p = this.product();
    if (!p?.variants) {
      return [];
    }
    return p.variants.map((v) => ({
      id: v.id,
      label: v.label,
      hint: `${v.price} ${this.ui.common.currency}`,
    }));
  });

  onOpen(product: Product): void {
    this.noteControl.reset('');
    this.quantity.set(1);
    if (product.variants?.length) {
      this.selectedVariantId.set(product.variants[0].id);
    } else {
      this.selectedVariantId.set(null);
    }
  }

  selectedVariant(): Variant | undefined {
    const p = this.product();
    const id = this.selectedVariantId();
    return p?.variants?.find((v) => v.id === id);
  }

  add(): void {
    const p = this.product();
    if (!p) {
      return;
    }
    if (p.variants?.length && !this.selectedVariantId()) {
      return;
    }
    this.cart.add({
      product: p,
      variant: this.selectedVariant(),
      quantity: this.quantity(),
      note: this.noteControl.value ?? '',
    });
    this.toast.show(this.ui.menu.added);
    this.sheet.close();
  }
}