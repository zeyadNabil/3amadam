import { AppSettings } from '@core/config/app-settings';
import { Order } from '@core/models/order.model';

const CURRENCY = 'ج.م';

/** Arabic order message that is pre-filled in WhatsApp (the user still has to press send). */
export function buildOrderMessage(order: Order, settings: AppSettings): string {
  const { customer } = order;
  const lines: string[] = [];

  lines.push(`طلب جديد من موقع ${settings.branchName}`);
  lines.push(`نوع الطلب: ${order.type === 'delivery' ? 'توصيل' : 'استلام من الفرع'}`);
  lines.push('');
  lines.push(`الاسم: ${customer.name}`);
  lines.push(`الموبايل: ${customer.phone}`);
  if (order.type === 'delivery') {
    if (customer.address) {
      lines.push(`العنوان: ${customer.address}`);
    }
    if (customer.area) {
      lines.push(`المنطقة: ${customer.area}`);
    }
    if (customer.landmark) {
      lines.push(`علامة مميزة: ${customer.landmark}`);
    }
  }
  lines.push('');
  lines.push('الطلب:');
  for (const item of order.items) {
    const label = item.variantLabel ? ` (${item.variantLabel})` : '';
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(`• ${item.quantity} × ${item.productName}${label} = ${lineTotal} ${CURRENCY}`);
    if (item.note) {
      lines.push(`   ملاحظة: ${item.note}`);
    }
  }
  lines.push('');
  lines.push(`المجموع: ${order.subtotalEgp} ${CURRENCY}`);
  if (order.type === 'delivery') {
    lines.push(`التوصيل: ${order.deliveryFeeEgp} ${CURRENCY}`);
  }
  lines.push(`الإجمالي: ${order.totalEgp} ${CURRENCY}`);
  lines.push('الدفع: كاش عند الاستلام');
  if (customer.notes) {
    lines.push('');
    lines.push(`ملاحظات: ${customer.notes}`);
  }

  return lines.join('\n');
}

/**
 * wa.me link: opens the WhatsApp app when installed (mobile/desktop),
 * otherwise falls back to WhatsApp Web. The message is pre-filled, not sent.
 */
export function buildWhatsAppUrl(order: Order, settings: AppSettings): string {
  const text = encodeURIComponent(buildOrderMessage(order, settings));
  return `https://wa.me/${settings.whatsAppNumber}?text=${text}`;
}
