import { IconName } from './icon/icon.component';

/** Shown while the food photos are switched off: one icon for drinks, one for all the food. */
const DRINKS_CATEGORY = 'drinks';
const DRINK_ICON: IconName = 'cup-straw';
const FOOD_ICON: IconName = 'utensils';

export function categoryIcon(categoryId: string): IconName {
  return categoryId === DRINKS_CATEGORY ? DRINK_ICON : FOOD_ICON;
}
