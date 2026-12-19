import { Category } from '@core/models/category.model';

import categoriesJson from './categories.json';

/** The menu sections, built from categories.json (the only list of categories). */
export const CATEGORIES: readonly Category[] = categoriesJson
  .map((c) => ({
    id: c.slug,
    slug: c.slug,
    name: c.nameAr,
    nameEn: c.nameEn,
    order: c.order,
    image: c.image,
  }))
  .sort((a, b) => a.order - b.order);
