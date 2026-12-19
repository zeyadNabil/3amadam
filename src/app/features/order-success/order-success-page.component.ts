import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { Order } from '@core/models/order.model';
import { OrderService } from '@core/services/order.service';
import { SeoService } from '@core/services/seo.service';
import { buildWhatsAppUrl } from '@core/utils/whatsapp.util';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { PriceComponent } from '@shared/ui/price/price.component';

@Component({
  selector: 'app-order-success-page',
  imports: [ButtonComponent, PriceComponent, DecorSceneComponent],
  templateUrl: './order-success-page.component.html',
  styleUrl: './order-success-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSuccessPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly order = signal<Order | null>(null);
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly whatsAppUrl = computed(() => {
    const o = this.order();
    return o && this.settings.whatsAppOrderEnabled ? buildWhatsAppUrl(o, this.settings) : null;
  });
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.orderSuccess.title,
      description: this.ui.seo.orderSuccess,
    }));
    this.orders.getLastOrder().subscribe((o) => this.order.set(o));
  }

  back(): void {
    void this.router.navigate(['/menu']);
  }
}