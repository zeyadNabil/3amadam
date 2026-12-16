import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { Order } from '@core/models/order.model';

export abstract class OrderRepository {
  abstract submitOrder(order: Order): Observable<Order>;
  abstract getLastOrder(): Observable<Order | null>;
}

export const ORDER_REPOSITORY = new InjectionToken<OrderRepository>('OrderRepository');