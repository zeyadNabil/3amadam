import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { Order } from '@core/models/order.model';
import { OrderService } from '@core/services/order.service';
import { SeoService } from '@core/services/seo.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { PriceComponent } from '@shared/ui/price/price.component';

@Component({
  selector: 'app-order-success-page',
  imports: [ButtonComponent, PriceComponent, DecorSceneComponent, RouterLink],
  templateUrl: './order-success-page.component.html',
  styleUrl: './order-success-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSuccessPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly order = signal<Order | null>(null);
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage({ title: this.ui.orderSuccess.title, description: 'تم تأكيد الطلب' });
    this.orders.getLastOrder().subscribe((o) => this.order.set(o));
  }

  back(): void {
    void this.router.navigate(['/menu']);
  }
}