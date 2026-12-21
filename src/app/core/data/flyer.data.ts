import { Lang, currentLang } from '@core/i18n/language';

export interface FlyerImage {
  fileBase: string;
  width: number;
  height: number;
  folder: string;
}

export interface FlyerSet {
  menu: FlyerImage;
  cover: FlyerImage;
  pdf: string;
  /** Social preview image (1200x630). */
  og: string;
}

export type FlyerSize = 640 | 960 | 1330 | 1992 | 'full';

const GRID_SIZES = [640, 960, 1330, 1992] as const;

/** The full-menu flyer per language: the whole menu on one A4 page, its photo cover, the PDF and the OG image. */
export const FLYERS: Readonly<Record<Lang, FlyerSet>> = {
  ar: {
    menu: { fileBase: 'menu-flyer', width: 2066, height: 2924, folder: 'assets/flyer' },
    cover: { fileBase: 'flyer-cover', width: 2479, height: 3508, folder: 'assets/flyer' },
    pdf: 'assets/flyer/3amadam-menu.pdf',
    og: 'assets/flyer/og-image.jpg',
  },
  en: {
    menu: { fileBase: 'en-menu-flyer', width: 2066, height: 2924, folder: 'assets/flyer-en' },
    cover: { fileBase: 'en-flyer-cover', width: 2479, height: 3508, folder: 'assets/flyer-en' },
    pdf: 'assets/flyer-en/3am-adam-menu-en.pdf',
    og: 'assets/flyer-en/og-image-en.jpg',
  },
};

/** The flyer for the active language. Reactive: call it inside a template, `computed` or `effect`. */
export function activeFlyer(): FlyerSet {
  return FLYERS[currentLang()];
}

export function flyerSrc(image: FlyerImage, size: FlyerSize = 960): string {
  return `${image.folder}/${image.fileBase}-${size}.webp`;
}

export function flyerSrcset(image: FlyerImage, sizes: readonly number[] = GRID_SIZES): string {
  return sizes.map((w) => `${flyerSrc(image, w as FlyerSize)} ${w}w`).join(', ');
}
