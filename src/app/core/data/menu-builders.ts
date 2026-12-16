import { Product } from '@core/models/product.model';
import {
  VARIANT_GROUP_BREAD_SHAMI_BALADI,
  VARIANT_GROUP_BREAD_SHAMI_FARANSAWY,
  VARIANT_GROUP_SIZE,
  VARIANT_GROUP_STYLE_SAJ_FARANSAWY,
  Variant,
} from '@core/models/variant.model';

interface SizePrices {
  s?: number;
  m?: number;
  l?: number;
}
interface PairPrices {
  shami?: number;
  baladi?: number;
}
interface StylePrices {
  saj?: number;
  faransawy?: number;
}

export function productSingle(
  id: string,
  categoryId: string,
  name: string,
  price: number,
  extra?: Partial<Product>,
): Product {
  return {
    id,
    categoryId,
    name,
    price,
    isAvailable: true,
    ...extra,
  };
}

export function productSize(
  id: string,
  categoryId: string,
  name: string,
  prices: SizePrices,
): Product {
  const variants: Variant[] = [];
  if (prices.s != null) {
    variants.push({ id: 'size-s', label: 'صغير', price: prices.s });
  }
  if (prices.m != null) {
    variants.push({ id: 'size-m', label: 'وسط', price: prices.m });
  }
  if (prices.l != null) {
    variants.push({ id: 'size-l', label: 'كبير', price: prices.l });
  }
  return {
    id,
    categoryId,
    name,
    isAvailable: true,
    variantGroup: { ...VARIANT_GROUP_SIZE },
    variants,
  };
}

export function productBreadShamiBaladi(
  id: string,
  categoryId: string,
  name: string,
  prices: PairPrices,
): Product {
  const variants: Variant[] = [];
  if (prices.shami != null) {
    variants.push({ id: 'bread-shami', label: 'شامي', price: prices.shami });
  }
  if (prices.baladi != null) {
    variants.push({ id: 'bread-baladi', label: 'بلدي', price: prices.baladi });
  }
  return {
    id,
    categoryId,
    name,
    isAvailable: true,
    variantGroup: { ...VARIANT_GROUP_BREAD_SHAMI_BALADI },
    variants,
  };
}

export function productBreadShamiFaransawy(
  id: string,
  categoryId: string,
  name: string,
  prices: { shami?: number; faransawy?: number },
): Product {
  const variants: Variant[] = [];
  if (prices.shami != null) {
    variants.push({ id: 'bread-shami', label: 'شامي', price: prices.shami });
  }
  if (prices.faransawy != null) {
    variants.push({
      id: 'bread-faransawy',
      label: 'فرنساوي',
      price: prices.faransawy,
    });
  }
  return {
    id,
    categoryId,
    name,
    isAvailable: true,
    variantGroup: { ...VARIANT_GROUP_BREAD_SHAMI_FARANSAWY },
    variants,
  };
}

export function productStyleSajFaransawy(
  id: string,
  categoryId: string,
  name: string,
  prices: StylePrices,
): Product {
  const variants: Variant[] = [];
  if (prices.saj != null) {
    variants.push({ id: 'style-saj', label: 'صاج', price: prices.saj });
  }
  if (prices.faransawy != null) {
    variants.push({
      id: 'style-faransawy',
      label: 'فرنساوي',
      price: prices.faransawy,
    });
  }
  return {
    id,
    categoryId,
    name,
    isAvailable: true,
    variantGroup: { ...VARIANT_GROUP_STYLE_SAJ_FARANSAWY },
    variants,
  };
}