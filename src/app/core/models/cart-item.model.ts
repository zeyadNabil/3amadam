export interface CartItem {
  key: string;
  productId: string;
  variantId?: string;
  quantity: number;
  note?: string;
  unitPrice: number;
  productName: string;
  variantLabel?: string;
}