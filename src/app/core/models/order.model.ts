import { CartItem } from './cart-item.model';
import { Customer } from './customer.model';

export type OrderType = 'delivery' | 'pickup';

export interface Order {
  id: string;
  createdAt: string;
  type: OrderType;
  customer: Customer;
  items: CartItem[];
  subtotalEgp: number;
  deliveryFeeEgp: number;
  totalEgp: number;
}