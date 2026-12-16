import { Category } from '@core/models/category.model';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-salads',
    name: 'علب السلطات والمقبلات',
    slug: 'salads-appetizers',
    order: 1,
  },
  {
    id: 'cat-potato-baskets',
    name: 'باكيت البطاطس والجبنة',
    slug: 'potato-cheese-baskets',
    order: 2,
  },
  {
    id: 'cat-egg-boxes',
    name: 'علب البيض والأوملت',
    slug: 'egg-omelette-boxes',
    order: 3,
  },
  { id: 'cat-sweets', name: 'ركن الحلو', slug: 'sweets', order: 4 },
  { id: 'cat-drinks', name: 'المشروبات', slug: 'drinks', order: 5 },
  {
    id: 'cat-grill',
    name: 'ركن الجريل والرول',
    slug: 'grill-rolls',
    order: 6,
  },
  { id: 'cat-pasta', name: 'ركن المكرونة', slug: 'pasta', order: 7 },
  {
    id: 'cat-potato-sandwich',
    name: 'سندوتشات البطاطس',
    slug: 'potato-sandwiches',
    order: 8,
  },
  {
    id: 'cat-egg-sandwich',
    name: 'سندوتشات البيض والأومليت',
    slug: 'egg-omelette-sandwiches',
    order: 9,
  },
  {
    id: 'cat-falafel-discs',
    name: 'أقراص الطعمية والعجة',
    slug: 'falafel-discs',
    order: 10,
  },
  {
    id: 'cat-falafel-sandwich',
    name: 'سندوتشات الفلافل',
    slug: 'falafel-sandwiches',
    order: 11,
  },
  {
    id: 'cat-meat-sandwich',
    name: 'سندوتشات اللحوم والدجاج',
    slug: 'meat-chicken-sandwiches',
    order: 12,
  },
  {
    id: 'cat-foul-sandwich',
    name: 'سندوتشات الفول',
    slug: 'foul-sandwiches',
    order: 13,
  },
  {
    id: 'cat-adam-meals',
    name: 'وجبات عم آدم',
    slug: 'adam-meals',
    order: 14,
  },
];