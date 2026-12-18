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

/** The printed menu pages, in display order. Single source of truth for every menu-page view. */
export const MENU_PAGES: readonly MenuPage[] = [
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
].map((p, order) => ({
  id: p.fileBase,
  order,
  fileBase: p.fileBase,
  title: p.title,
  width: MENU_PAGE_WIDTH,
  height: MENU_PAGE_HEIGHT,
}));

const MENU_DIR = 'assets/menu';
const GRID_SIZES = [640, 960, 1330, 1992] as const;

export const MENU_PAGE_SIZES = '(min-width:1100px) 33vw, (min-width:700px) 50vw, 100vw';

export function menuPageSrc(page: MenuPage, size: 640 | 960 | 1330 | 1992 | 'full' = 960): string {
  return `${MENU_DIR}/${page.fileBase}-${size}.webp`;
}

export function menuPageSrcset(page: MenuPage): string {
  return GRID_SIZES.map((w) => `${menuPageSrc(page, w)} ${w}w`).join(', ');
}
