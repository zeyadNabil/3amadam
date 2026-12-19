export interface FlyerImage {
  fileBase: string;
  width: number;
  height: number;
  titleAr: string;
}

export type FlyerSize = 640 | 960 | 1330 | 1992 | 'full';

const FLYER_DIR = 'assets/flyer';
const GRID_SIZES = [640, 960, 1330, 1992] as const;

/** The full-menu flyer: the whole menu on one A4 page, its photo cover and the PDF. */
export const FLYER = {
  menu: { fileBase: 'menu-flyer', width: 2066, height: 2924, titleAr: 'المنيو كامل في صفحة واحدة' },
  cover: { fileBase: 'flyer-cover', width: 2479, height: 3508, titleAr: 'عم آدم - فول وطعمية' },
  pdf: 'assets/flyer/3amadam-menu.pdf',
  ogImage: 'assets/flyer/og-image.jpg',
} as const satisfies { menu: FlyerImage; cover: FlyerImage; pdf: string; ogImage: string };

export function flyerSrc(image: FlyerImage, size: FlyerSize = 960): string {
  return `${FLYER_DIR}/${image.fileBase}-${size}.webp`;
}

export function flyerSrcset(image: FlyerImage, sizes: readonly number[] = GRID_SIZES): string {
  return sizes.map((w) => `${flyerSrc(image, w as FlyerSize)} ${w}w`).join(', ');
}
