import { Product } from '@core/models/product.model';

/**
 * Food photo mapping. Files live in /assets/food/<key>-{480,800}.webp.
 * Only add photos of the restaurant's own food, free-license photos recorded in
 * /assets/food/CREDITS.md, or an owner-approved generated set. Never hotlink or invent.
 *
 * Fallback chain: product image -> category image -> placeholder (null).
 */
export const PRODUCT_IMAGES: Readonly<Record<string, string>> = {
  // 'meal-adam-1': 'meal-adam-1',
};

export const CATEGORY_IMAGES: Readonly<Record<string, string>> = {
  // 'cat-foul-sandwich': 'foul',
};

export interface ResolvedImage {
  src: string;
  srcset: string;
}

const FOOD_BASE = '/assets/food/';

function build(key: string): ResolvedImage {
  return {
    src: `${FOOD_BASE}${key}-480.webp`,
    srcset: `${FOOD_BASE}${key}-480.webp 480w, ${FOOD_BASE}${key}-800.webp 800w`,
  };
}

export function resolveProductImage(product: Product): ResolvedImage | null {
  const key = product.image ?? PRODUCT_IMAGES[product.id] ?? CATEGORY_IMAGES[product.categoryId];
  return key ? build(key) : null;
}

export function resolveCategoryImage(categoryId: string): ResolvedImage | null {
  const key = CATEGORY_IMAGES[categoryId];
  return key ? build(key) : null;
}
