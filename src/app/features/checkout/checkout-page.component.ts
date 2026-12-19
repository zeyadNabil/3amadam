import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { CartService } from '@core/services/cart.service';
import { OrderService } from '@core/services/order.service';
import { SeoService } from '@core/services/seo.service';
import { egyptianMobileValidator } from '@core/utils/validators.util';
import { buildWhatsAppUrl } from '@core/utils/whatsapp.util';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { InputComponent } from '@shared/ui/input/input.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { TextareaComponent } from '@shared/ui/textarea/textarea.component';
@Component({
  selector: 'app-checkout-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    InputComponent,
    TextareaComponent,
    ButtonComponent,
    PriceComponent,
    DecorSceneComponent,
  ],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly cart = inject(CartService);
  readonly settings = inject(APP_SETTINGS_TOKEN);
  private readonly fb = inject(FormBuilder);
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly submitting = signal(false);
  readonly orderType = signal<'delivery' | 'pickup'>('delivery');

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, egyptianMobileValidator()]],
    address: [''],
    area: [''],
    landmark: [''],
    notes: [''],
  });

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.checkout.title,
      description: this.ui.seo.checkout,
    }));
    // Delivery is the default, so the address must be required from the start.
    this.setType('delivery');
  }

  setType(type: 'delivery' | 'pickup'): void {
    this.orderType.set(type);
    this.cart.setDeliveryMode(type === 'delivery');
    const address = this.form.controls.address;
    if (type === 'delivery') {
      address.setValidators([Validators.required]);
    } else {
      address.clearValidators();
    }
    address.updateValueAndValidity();
  }

  fieldError(controlName: 'name' | 'phone' | 'address'): string | null {
    const c = this.form.controls[controlName];
    if (!c.touched || c.valid) {
      return null;
    }
    if (c.hasError('required')) {
      return this.ui.validation.required;
    }
    if (c.hasError('egyptianMobile')) {
      return this.ui.validation.phone;
    }
    if (c.hasError('minlength')) {
      return this.ui.validation.minLength;
    }
    return this.ui.common.error;
  }

  async submit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cart.items().length === 0) {
      return;
    }
    this.submitting.set(true);
    try {
      const v = this.form.getRawValue();
      const order = await this.orders.submit(this.orderType(), {
        name: v.name ?? '',
        phone: v.phone ?? '',
        address: v.address ?? undefined,
        area: v.area ?? undefined,
        landmark: v.landmark ?? undefined,
        notes: v.notes ?? undefined,
      }, this.cart.items());
      this.cart.clear();
      if (this.settings.whatsAppOrderEnabled) {
        // Opens the WhatsApp app if installed, otherwise WhatsApp Web, with the order message pre-filled.
        // If the browser blocks the new tab, the success page has a button to send it.
        window.open(buildWhatsAppUrl(order, this.settings), '_blank', 'noopener');
      }
      void this.router.navigate(['/order-success']);
    } finally {
      this.submitting.set(false);
    }
  }
}