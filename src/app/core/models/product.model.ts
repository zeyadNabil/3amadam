import { Variant } from './variant.model';

export interface VariantGroupRef {
  id: string;
  label: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  /** The original Arabic name; only set on English-localized copies (used for photo matching). */
  baseName?: string;
  description?: string;
  image?: string;
  tags?: string[];
  isAvailable: boolean;
  isFeatured?: boolean;
  isHallOnly?: boolean;
  price?: number;
  variantGroup?: VariantGroupRef;
  variants?: Variant[];
}

export function hasSinglePrice(
  product: Product,
): product is Product & { price: number } {
  return typeof product.price === 'number' && !product.variants?.length;
}

export function hasVariants(
  product: Product,
): product is Product & { variants: Variant[]; variantGroup: VariantGroupRef } {
  return !!product.variants?.length && !!product.variantGroup;
}

export function isValidProductPricing(product: Product): boolean {
  const hasPrice = typeof product.price === 'number';
  const hasVar = !!product.variants?.length;
  return (hasPrice && !hasVar) || (!hasPrice && hasVar && !!product.variantGroup);
}