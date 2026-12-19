import { APP_SETTINGS } from '@core/config/app-settings';
import { Product } from '@core/models/product.model';

import { CATEGORIES } from './categories.data';
import productImagesJson from './product-images.json';

/**
 * Food photos: /assets/food/<slug>-{240,480,800}.webp (square, transparent).
 * Each entry of product-images.json lists, in "coversMenuItems", the Arabic menu items
 * it represents; products are matched to it by Arabic name within the same category.
 * A product without a match shows its category image — never a broken or invented photo.
 *
 * TODO(images): no photo yet — these fall back to the category image:
 *   - فول بابا غنوج (foul-baba)
 *   - بابا غنوج مكس (mix-baba-ghanoush)
 *   - أومليت عم آدم سندوتش (omelette-3amadam)
 *   - فول باللحمة، طعمية جبن قشقوان، جبنة قديمة (not in the photo set either)
 * TODO(images): soda, sting and energy-drink are generic stand-ins; replace them with
 *   real product photos.
 */

export interface ResolvedImage {
  src: string;
  srcset: string;
  /** The photo is the category image, not the product's own. */
  isFallback: boolean;
}

const FOOD_BASE = '/assets/food/';

function build(base: string, isFallback: boolean): ResolvedImage {
  return {
    src: `${FOOD_BASE}${base}-480.webp`,
    srcset: [240, 480, 800].map((w) => `${FOOD_BASE}${base}-${w}.webp ${w}w`).join(', '),
    isFallback,
  };
}

/** Spelling-insensitive key: the menu and the photo list don't always agree. */
function normalize(name: string): string {
  return name
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/طعميه/g, 'فلافل')
    .replace(/ساندوتش/g, 'سندوتش')
    .replace(/دينميت/g, 'ديناميت')
    .replace(/مايونيز/g, 'ماينيز')
    .replace(/اوملت/g, 'اومليت')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * "فول بالبيض المسلوق، المقلي" → the first item is a full name; later items are endings
 * that reuse its leading words ("فول بالبيض المقلي"), so every prefix is a candidate.
 */
function expandCovers(covers: string): string[] {
  const items = covers
    .split('،')
    .map((s) => normalize(s.replace(/\(.*?\)/g, '')))
    .filter(Boolean);
  const [first, ...rest] = items;
  const words = first.split(' ');
  const names = [first];
  for (const item of rest) {
    names.push(item);
    for (let k = 1; k <= words.length; k++) {
      names.push(`${words.slice(0, k).join(' ')} ${item}`);
    }
  }
  return names;
}

/** category slug → normalized menu name → image slug (first entry wins). */
const NAME_INDEX = new Map<string, Map<string, string>>();
for (const entry of productImagesJson) {
  const byName = NAME_INDEX.get(entry.category) ?? new Map<string, string>();
  for (const name of expandCovers(entry.coversMenuItems)) {
    if (!byName.has(name)) {
      byName.set(name, entry.slug);
    }
  }
  NAME_INDEX.set(entry.category, byName);
}

/** "بيبسي - سفن أب - ميرندا" can match any of its parts. */
function matchImageSlug(product: Product): string | null {
  const byName = NAME_INDEX.get(product.categoryId);
  if (!byName) {
    return null;
  }
  const arabicName = product.baseName ?? product.name;
  const names = [arabicName, ...arabicName.split(' - ')].map(normalize);
  for (const name of names) {
    const slug = byName.get(name);
    if (slug) {
      return slug;
    }
  }
  // "بطاطس مهروسة بالبيض" also covers "… بالبيض المسلوق": longest 3+ word prefix.
  let best: { length: number; slug: string } | null = null;
  for (const [candidate, slug] of byName) {
    const words = candidate.split(' ').length;
    if (words >= 3 && names[0].startsWith(`${candidate} `) && (!best || words > best.length)) {
      best = { length: words, slug };
    }
  }
  return best?.slug ?? null;
}

const CATEGORY_IMAGE = new Map(CATEGORIES.map((c) => [c.id, c.image ?? `category-${c.slug}`]));
const resolved = new Map<string, ResolvedImage>();

/** Both resolvers return null while APP_SETTINGS.foodImagesEnabled is off (icons are shown instead). */
export function resolveCategoryImage(categoryId: string): ResolvedImage | null {
  if (!APP_SETTINGS.foodImagesEnabled) {
    return null;
  }
  return build(CATEGORY_IMAGE.get(categoryId) ?? `category-${categoryId}`, true);
}

export function resolveProductImage(product: Product): ResolvedImage | null {
  if (!APP_SETTINGS.foodImagesEnabled) {
    return null;
  }
  const cached = resolved.get(product.id);
  if (cached) {
    return cached;
  }
  const slug = product.image ?? matchImageSlug(product);
  const image = slug ? build(slug, false) : resolveCategoryImage(product.categoryId);
  if (image) {
    resolved.set(product.id, image);
  }
  return image;
}
