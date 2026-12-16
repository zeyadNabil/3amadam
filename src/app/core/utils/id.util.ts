export function createCartLineKey(
  productId: string,
  variantId?: string,
  note?: string,
): string {
  return [productId, variantId ?? '', (note ?? '').trim()].join('|');
}

export function createOrderId(): string {
  const part = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${Date.now()}-${part}`;
}