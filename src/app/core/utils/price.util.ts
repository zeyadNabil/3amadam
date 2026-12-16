import { CartItem } from '@core/models/cart-item.model';

export function computeSubtotalEgp(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function computeTotalEgp(
  subtotalEgp: number,
  deliveryFeeEgp: number,
  isDelivery: boolean,
): number {
  return subtotalEgp + (isDelivery ? deliveryFeeEgp : 0);
}

export function formatWesternDigits(value: number | string): string {
  return String(value);
}