import { Lang, currentLang } from '@core/i18n/language';

export interface MenuPage {
  id: string;
  order: number;
  fileBase: string;
  title: string;
  width: number;
  height: number;
}

const MENU_PAGE_WIDTH = 2657;
const MENU_PAGE_HEIGHT = 3198;

function toPages(list: readonly { fileBase: string; title: string }[]): readonly MenuPage[] {
  return list.map((p, order) => ({
    id: p.fileBase,
    order,
    fileBase: p.fileBase,
    title: p.title,
    width: MENU_PAGE_WIDTH,
    height: MENU_PAGE_HEIGHT,
  }));
}

/** The printed menu pages per language, in display order. Single source of truth for every menu-page view. */
export const MENU_PAGES: Readonly<Record<Lang, readonly MenuPage[]>> = {
  ar: toPages([
    { fileBase: 'menu-cover', title: 'غلاف المنيو' },
    { fileBase: 'menu-1-foul-meals', title: 'سندوتشات الفول ووجبات عم آدم' },
    { fileBase: 'menu-2-falafel-meat', title: 'سندوتشات الفلافل واللحوم والدجاج' },
    { fileBase: 'menu-3-potato', title: 'سندوتشات البطاطس' },
    {
      fileBase: 'menu-4-eggs-mix-discs',
      title: 'سندوتشات البيض والأوميليت، المكس، أقراص الفلافل والعجة',
    },
    { fileBase: 'menu-5-rolls-pasta', title: 'ركن الجريل والرول وركن المكرونة' },
    { fileBase: 'menu-6-salads-baskets', title: 'علب السلطات والمقبلات وباكيت البطاطس والجبنة' },
    { fileBase: 'menu-7-boxes-sweets-drinks', title: 'علب البيض والأوميليت وركن الحلو والمشروبات' },
  ]),
  en: toPages([
    { fileBase: 'en-menu-cover', title: 'Menu cover' },
    { fileBase: 'en-menu-1-foul-meals', title: 'Foul Sandwiches & 3am Adam Meals' },
    { fileBase: 'en-menu-2-falafel-meat', title: 'Falafel Sandwiches & Meat and Chicken' },
    { fileBase: 'en-menu-3-potato', title: 'Potato Sandwiches' },
    {
      fileBase: 'en-menu-4-eggs-mix-patties',
      title: 'Egg & Omelette, Mixed Sandwiches, Falafel & Egga Patties',
    },
    { fileBase: 'en-menu-5-rolls-pasta', title: 'Grill & Roll Corner & Pasta Corner' },
    { fileBase: 'en-menu-6-salads-packs', title: 'Salad & Appetizer Boxes & Fries & Cheese Packs' },
    { fileBase: 'en-menu-7-boxes-drinks-sweets', title: 'Egg & Omelette Boxes, Drinks & Sweets Corner' },
  ]),
};

const MENU_DIR: Readonly<Record<Lang, string>> = { ar: 'assets/menu', en: 'assets/menu-en' };
const EN_PAGES = new Set(MENU_PAGES.en);
const GRID_SIZES = [640, 960, 1330, 1992] as const;

export const MENU_PAGE_SIZES = '(min-width:1100px) 33vw, (min-width:700px) 50vw, 100vw';

/** The pages for the active language. Reactive: call it inside a template, `computed` or `effect`. */
export function activeMenuPages(): readonly MenuPage[] {
  return MENU_PAGES[currentLang()];
}

export function menuPageSrc(page: MenuPage, size: 640 | 960 | 1330 | 1992 | 'full' = 960): string {
  const dir = MENU_DIR[EN_PAGES.has(page) ? 'en' : 'ar'];
  return `${dir}/${page.fileBase}-${size}.webp`;
}

export function menuPageSrcset(page: MenuPage): string {
  return GRID_SIZES.map((w) => `${menuPageSrc(page, w)} ${w}w`).join(', ');
}
