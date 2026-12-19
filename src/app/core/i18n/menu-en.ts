import { Product } from '@core/models/product.model';
import { Category } from '@core/models/category.model';

import { Lang } from './language';

/** English product names by product id (Arabic originals live in `menu.data.ts`). */
const NAME_EN: Record<string, string> = {
  // Salads and appetizers
  musakka: 'Moussaka',
  'shakshuka-salad': 'Shakshuka',
  'baba-ghanoush': 'Baba ghanoush',
  'cheese-tomato': 'Cheese with tomato',
  'fried-eggplant': 'Fried eggplant',
  'old-cheese': 'Aged cheese (Gebna Qadima)',
  'mashed-potato-salad': 'Mashed potatoes',
  'pickled-eggplant': 'Pickled eggplant',
  'salad-baladi': 'Baladi salad',
  pickle: 'Pickles',
  tahina: 'Tahini',
  'arugula-pack': 'Arugula pack',
  'seasoned-tomato': 'Seasoned tomatoes',

  // Potato and cheese packets
  'pot-fingers': 'French fries packet',
  'pot-chips': 'Potato chips packet',
  'fried-cheese-pack': 'Fried cheese packet',

  // Egg and omelette boxes
  'box-boiled-egg': 'Boiled egg box',
  'box-omelette-plain': 'Plain omelette box',
  'box-omelette-basterma': 'Basterma omelette box',
  'box-omelette-pizza': 'Pizza omelette box',
  'box-omelette-alex-basterma': 'Alexandrian omelette with basterma box',
  'box-omelette-adam': '3am Adam omelette box',
  'box-omelette-kiri': 'Kiri cheese omelette box',
  'box-omelette-cheddar': 'Cheddar omelette box',
  'box-omelette-rumi': 'Rumi cheese omelette box',
  'box-omelette-sausage': 'Sausage omelette box',
  'box-omelette-mixed-cheese': 'Mixed cheese omelette box',

  // Sweets
  'sweet-halawa': 'Plain halawa',
  'sweet-jam': 'Plain jam',
  'sweet-jam-cream': 'Jam with cream (eishta)',
  'sweet-halawa-cream': 'Halawa with cream (eishta)',
  'sweet-dynamite': 'Dynamite sandwich',

  // Drinks
  'drink-water': 'Mineral water',
  'drink-soft': 'Pepsi - 7Up - Mirinda',
  'drink-redbull': 'Red Bull',
  'drink-sting': 'Sting',
  'drink-tea': 'Tea',
  'drink-coffee': 'Coffee',

  // Grill and rolls
  'roll-falafel': 'Falafel roll',
  'roll-falafel-potato': 'Falafel and fries roll',
  'roll-falafel-fried-egg': 'Falafel roll with fried egg',
  'roll-falafel-boiled-egg': 'Falafel roll with boiled egg',
  'roll-falafel-kiri': 'Falafel roll with Kiri cheese',
  'roll-falafel-basterma': 'Falafel roll with basterma',
  'roll-falafel-basterma-kiri': 'Falafel roll with basterma and Kiri',
  'roll-omelette-plain': 'Plain omelette roll',
  'roll-omelette-basterma': 'Omelette roll with basterma',
  'roll-potato-syrian': 'Syrian-style potato roll',
  'roll-potato-egg': 'Potato roll with egg',
  'roll-potato-mixed-cheese': 'Potato roll with mixed cheese',
  'roll-potato-cheddar': 'Potato roll with cheddar sauce',

  // Pasta
  'pasta-liver': 'Pasta with liver',
  'pasta-sausage': 'Pasta with sausage',
  'pasta-kofta': 'Pasta with kofta',
  'pasta-strips': 'Pasta with chicken strips',

  // Potato sandwiches
  'pot-sw-fingers': 'Fries',
  'pot-sw-mash': 'Mashed potatoes',
  'pot-sw-chips': 'Potato chips',
  'pot-sw-ketchup-mayo': 'Fries with ketchup and mayo',
  'pot-sw-cheddar': 'Fries with cheddar sauce',
  'pot-sw-rumi': 'Fries with Rumi cheese',
  'pot-sw-fried-cheese': 'Fries with fried cheese',
  'pot-sw-kiri': 'Fries with Kiri cheese',
  'pot-sw-boiled-egg': 'Fries with boiled egg',
  'pot-sw-fried-egg': 'Fries with fried egg',
  'pot-sw-mozzarella': 'Fries with mozzarella',
  'pot-sw-eggplant': 'Fries with eggplant',
  'pot-sw-baba': 'Fries with baba ghanoush',
  'pot-sw-mash-boiled': 'Mashed potatoes with boiled egg',
  'pot-sw-mash-fried': 'Mashed potatoes with fried egg',
  'pot-sw-mash-rumi': 'Mashed potatoes with Rumi cheese',

  // Egg and omelette sandwiches
  'egg-sw-boiled': 'Boiled egg',
  'egg-sw-omelette-plain': 'Plain omelette',
  'egg-sw-omelette-basterma': 'Basterma omelette',
  'egg-sw-omelette-sausage': 'Sausage omelette',
  'egg-sw-omelette-rumi': 'Rumi cheese omelette',
  'egg-sw-omelette-kiri': 'Kiri cheese omelette',
  'egg-sw-omelette-pizza': 'Pizza omelette',
  'egg-sw-omelette-alex': 'Alexandrian omelette with basterma',
  'egg-sw-shakshuka': 'Shakshuka',
  'egg-sw-omelette-adam': '3am Adam omelette',

  // Mix sandwiches
  'mix-sw-baba': 'Baba ghanoush',
  'mix-sw-cottage-tomato': 'Cottage cheese with tomato',
  'mix-sw-old-cheese-tomato': 'Aged cheese with tomato',
  'mix-sw-musakka': 'Moussaka',
  'mix-sw-eggplant': 'Eggplant',
  'mix-sw-fried-cheese': 'Fried cheese',

  // Falafel discs and ajja
  'disc-falafel': 'Plain falafel disc',
  'disc-falafel-lg': 'Large falafel disc',
  'disc-falafel-stuffed': 'Stuffed falafel disc',
  'disc-falafel-basterma': 'Falafel disc with basterma',
  'disc-falafel-kiri': 'Falafel disc with Kiri cheese',
  'disc-falafel-basterma-kiri': 'Falafel disc with Kiri and basterma',
  'disc-falafel-rumi': 'Falafel disc with Rumi cheese',
  'disc-falafel-lemon': 'Falafel disc with squeezed lemon',
  'disc-falafel-alex': 'Alexandrian falafel disc',
  'disc-eggah-1': 'Ajja disc — 1 egg',
  'disc-eggah-2': 'Ajja disc — 2 eggs',

  // Falafel sandwiches
  'fal-sw-plain': 'Plain falafel',
  'fal-sw-stuffed': 'Stuffed falafel',
  'fal-sw-alex': 'Alexandrian falafel',
  'fal-sw-lemon': 'Falafel with squeezed lemon',
  'fal-sw-kiri': 'Falafel with Kiri cheese',
  'fal-sw-basterma': 'Falafel with basterma',
  'fal-sw-basterma-kiri': 'Falafel with basterma and Kiri',
  'fal-sw-mixed-cheese': 'Falafel with mixed cheese',
  'fal-sw-baba': 'Falafel with baba ghanoush',
  'fal-sw-eggplant': 'Falafel with eggplant',
  'fal-sw-tahabish': 'Falafel Tahabish (mixed)',
  'fal-sw-boiled-egg': 'Falafel with boiled egg',
  'fal-sw-fried-egg': 'Falafel with fried egg',
  'fal-sw-potato': 'Falafel with fries',
  'fal-sw-rumi': 'Falafel with Rumi cheese',
  'fal-sw-eggah-baladi': 'Baladi ajja',
  'fal-sw-kashkawan': 'Falafel with kashkaval cheese',

  // Meat and chicken sandwiches
  'meat-liver-alex': 'Alexandrian liver',
  'meat-sausage': 'Sausage',
  'meat-kofta': 'Kofta',
  'meat-strips': 'Chicken strips',
  'meat-hawawshi': 'Hawawshi in baladi bread',

  // Foul sandwiches
  'foul-plain': 'Plain foul',
  'foul-hot-oil': 'Foul with hot oil',
  'foul-olive-oil': 'Foul with olive oil',
  'foul-butter': 'Foul with butter',
  'foul-ghee': 'Foul with baladi ghee',
  'foul-alex': 'Alexandrian foul',
  'foul-special': 'Special foul',
  'foul-lemon': 'Foul with squeezed lemon',
  'foul-meat': 'Foul with meat',
  'foul-basterma': 'Foul with basterma',
  'foul-boiled-egg': 'Foul with boiled egg',
  'foul-fried-egg': 'Foul with fried egg',
  'foul-baba': 'Foul with baba ghanoush',
  'foul-on-falafel': 'Foul on falafel',
  'foul-dynamite': 'Dynamite foul',
  'foul-sauce': 'Foul with tomato sauce',

  // 3am Adam meals
  'meal-adam-1': '3am Adam meal',
  'meal-adam-2': '3am Adam meal 2',
  'meal-adam-3': '3am Adam meal 3',
};

const DESCRIPTION_EN: Record<string, string> = {
  'drink-tea': 'Free with dine-in meals',
  'sweet-dynamite': 'Cream + halawa + jam + honey',
  'meal-adam-1': 'Foul + Falafel + Eggplant + Salad + Bread',
  'meal-adam-2': 'Foul + Falafel + Eggplant + Fries + Salad + Bread',
  'meal-adam-3': 'Foul + Falafel + Eggplant + Fries + Egg + Salad + Bread',
};

const TAGS_EN: Record<string, string> = {
  مجاني: 'Free',
};

const VARIANT_LABEL_EN: Record<string, string> = {
  'size-s': 'Small',
  'size-m': 'Medium',
  'size-l': 'Large',
  'bread-shami': 'Shami (pita)',
  'bread-baladi': 'Baladi',
  'bread-faransawy': 'French (Faransawy)',
  'style-saj': 'Saj',
  'style-faransawy': 'French (Faransawy)',
};

const VARIANT_GROUP_EN: Record<string, string> = {
  size: 'Size',
  'bread-shami-baladi': 'Bread type',
  'bread-shami-faransawy': 'Type',
  'style-saj-faransawy': 'Type',
};

/** Returns the product as shown in the given language (Arabic = the data as written). */
export function localizeProduct(product: Product, lang: Lang): Product {
  if (lang === 'ar') {
    return product;
  }
  return {
    ...product,
    baseName: product.name,
    name: NAME_EN[product.id] ?? product.name,
    description: DESCRIPTION_EN[product.id] ?? product.description,
    tags: product.tags?.map((t) => TAGS_EN[t] ?? t),
    variantGroup: product.variantGroup
      ? {
          ...product.variantGroup,
          label: VARIANT_GROUP_EN[product.variantGroup.id] ?? product.variantGroup.label,
        }
      : undefined,
    variants: product.variants?.map((v) => ({
      ...v,
      label: VARIANT_LABEL_EN[v.id] ?? v.label,
    })),
  };
}

/** Returns the category with its name in the given language (`nameEn` comes from categories.json). */
export function localizeCategory(category: Category, lang: Lang): Category {
  return lang === 'ar' || !category.nameEn ? category : { ...category, name: category.nameEn };
}
