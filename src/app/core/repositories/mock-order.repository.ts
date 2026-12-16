import { Injectable } from '@angular/core';
import { delay, of } from 'rxjs';

import { Order } from '@core/models/order.model';

import { OrderRepository } from './order.repository';

@Injectable()
export class MockOrderRepository extends OrderRepository {
  private lastOrder: Order | null = null;

  submitOrder(order: Order) {
    this.lastOrder = order;
    return of(order).pipe(delay(400));
  }

  getLastOrder() {
    return of(this.lastOrder).pipe(delay(100));
  }
}