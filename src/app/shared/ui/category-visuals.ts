import { IconName } from './icon/icon.component';

/** Icon per menu category (UI only). */
export const CATEGORY_ICONS: Readonly<Record<string, IconName>> = {
  'cat-salads': 'flower1',
  'cat-potato-baskets': 'basket',
  'cat-egg-boxes': 'box-seam',
  'cat-sweets': 'heart',
  'cat-drinks': 'cup-straw',
  'cat-grill': 'fire',
  'cat-pasta': 'egg',
  'cat-potato-sandwich': 'basket',
  'cat-egg-sandwich': 'egg-fried',
  'cat-falafel-discs': 'stars',
  'cat-falafel-sandwich': 'award',
  'cat-meat-sandwich': 'fire',
  'cat-foul-sandwich': 'cup-hot',
  'cat-adam-meals': 'gift',
};

export function categoryIcon(categoryId: string): IconName {
  return CATEGORY_ICONS[categoryId] ?? 'grid';
}
