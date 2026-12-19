import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { CartService } from '@core/services/cart.service';
import { SeoService } from '@core/services/seo.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { QuantityStepperComponent } from '@shared/ui/quantity-stepper/quantity-stepper.component';

@Component({
  selector: 'app-cart-page',
  imports: [
    ButtonComponent,
    PriceComponent,
    QuantityStepperComponent,
    EmptyStateComponent,
    DecorSceneComponent,
    IconComponent,
  ],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly cart = inject(CartService);
  readonly settings = inject(APP_SETTINGS_TOKEN);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage(() => ({ title: this.ui.cart.title, description: this.ui.seo.cart }));
  }

  checkout(): void {
    void this.router.navigate(['/checkout']);
  }
}