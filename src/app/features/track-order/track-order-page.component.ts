import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { Order } from '@core/models/order.model';
import { OrderService } from '@core/services/order.service';
import { SeoService } from '@core/services/seo.service';
import { egyptianMobileValidator } from '@core/utils/validators.util';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { InputComponent } from '@shared/ui/input/input.component';

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

@Component({
  selector: 'app-track-order-page',
  imports: [
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
    DecorSceneComponent,
    IconComponent,
    RevealDirective,
  ],
  templateUrl: './track-order-page.component.html',
  styleUrl: './track-order-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackOrderPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly matchedOrder = signal<Order | null>(null);
  readonly notFound = signal(false);
  readonly searching = signal(false);
  /** Active step index (0..steps.length-1) for the mock tracker UI. */
  readonly activeStep = signal(1);

  private readonly fb = inject(FormBuilder);
  private readonly orders = inject(OrderService);
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);

  readonly form = this.fb.group({
    orderId: ['', [Validators.required, Validators.minLength(4)]],
    phone: ['', [Validators.required, egyptianMobileValidator()]],
  });

  readonly steps = computed(() => this.ui.track.steps);

  ngOnInit(): void {
    this.seo.setPage({
      title: this.ui.track.title,
      description: this.ui.track.subtitle,
      path: '/track-order',
    });

    const orderId = this.route.snapshot.queryParamMap.get('orderId');
    if (orderId) {
      this.form.patchValue({ orderId });
    }
    this.orders.getLastOrder().subscribe((last) => {
      if (last && !this.form.controls.phone.value) {
        this.form.patchValue({ phone: last.customer.phone });
      }
    });
  }

  fieldError(controlName: 'orderId' | 'phone'): string | null {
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

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    this.searching.set(true);
    this.notFound.set(false);
    this.matchedOrder.set(null);

    const orderId = (this.form.value.orderId ?? '').trim();
    const phoneDigits = digitsOnly(this.form.value.phone ?? '');

    this.orders.getLastOrder().subscribe({
      next: (last) => {
        const found =
          last != null &&
          last.id.trim().toLowerCase() === orderId.toLowerCase() &&
          digitsOnly(last.customer.phone) === phoneDigits;

        if (found) {
          this.matchedOrder.set(last);
          this.activeStep.set(1);
        } else {
          this.notFound.set(true);
        }
        this.searching.set(false);
      },
      error: () => {
        this.notFound.set(true);
        this.searching.set(false);
      },
    });
  }

  stepState(index: number): 'done' | 'active' | 'pending' {
    const active = this.activeStep();
    if (index < active) {
      return 'done';
    }
    if (index === active) {
      return 'active';
    }
    return 'pending';
  }
}