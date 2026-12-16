import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { CartItem } from '@core/models/cart-item.model';
import { Customer } from '@core/models/customer.model';
import { Order, OrderType } from '@core/models/order.model';
import { ORDER_REPOSITORY } from '@core/repositories/order.repository';
import { createOrderId } from '@core/utils/id.util';
import { computeSubtotalEgp, computeTotalEgp } from '@core/utils/price.util';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly orderRepo = inject(ORDER_REPOSITORY);
  private readonly settings = inject(APP_SETTINGS_TOKEN);

  async submit(
    type: OrderType,
    customer: Customer,
    items: CartItem[],
  ): Promise<Order> {
    const subtotalEgp = computeSubtotalEgp(items);
    const deliveryFeeEgp = type === 'delivery' ? this.settings.deliveryFeeEgp : 0;
    const order: Order = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      type,
      customer,
      items: items.map((item) => ({ ...item })),
      subtotalEgp,
      deliveryFeeEgp,
      totalEgp: computeTotalEgp(subtotalEgp, deliveryFeeEgp, type === 'delivery'),
    };
    return firstValueFrom(this.orderRepo.submitOrder(order));
  }

  getLastOrder() {
    return this.orderRepo.getLastOrder();
  }
}