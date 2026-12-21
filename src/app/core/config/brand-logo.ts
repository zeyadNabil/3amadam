import { Lang } from '@core/i18n/language';

export type EnLogoVariant = 'A-no-ladle' | 'B-no-ladle-no-ear';

/** The English logo shown everywhere in English mode. 'A-no-ladle' keeps the pot ear. */
export const EN_LOGO_VARIANT: EnLogoVariant = 'B-no-ladle-no-ear';

/**
 * Where the logo is shown:
 * - `bar`: small emblem (navbar, drawer).
 * - `large`: bigger emblem (footer, about).
 * - `hero`: Home hero (Arabic uses the emblem with its black background removed).
 */
export type LogoPlacement = 'bar' | 'large' | 'hero';

export interface LogoImage {
  src: string;
  srcset: string;
  /** Intrinsic size (sets the aspect ratio). */
  width: number;
  height: number;
}

interface LogoFiles {
  dir: string;
  base: string;
  /** srcset width descriptor per file suffix. */
  files: readonly (readonly [suffix: string, width: number])[];
  src: string;
  width: number;
  height: number;
}

const AR_MARK: LogoFiles = {
  dir: '/assets/brand',
  base: '3amadamLogoMark-',
  files: [
    ['128', 128],
    ['256', 256],
    ['512', 512],
  ],
  src: '128',
  width: 128,
  height: 132,
};

const AR_HERO: LogoFiles = {
  dir: '/assets/brand',
  base: '3amadamLogoMark-nobg-',
  files: [
    ['256', 256],
    ['384', 384],
    ['full', 482],
  ],
  src: 'full',
  width: 482,
  height: 513,
};

const EN_LOGO_SIZE: Readonly<Record<EnLogoVariant, { width: number; height: number }>> = {
  'A-no-ladle': { width: 512, height: 594 },
  'B-no-ladle-no-ear': { width: 512, height: 639 },
};

function enLogo(files: readonly number[], src: number): LogoFiles {
  return {
    dir: '/assets/brand/en',
    base: `3amadamLogoEn-${EN_LOGO_VARIANT}-`,
    files: files.map((w) => [String(w), w] as const),
    src: String(src),
    ...EN_LOGO_SIZE[EN_LOGO_VARIANT],
  };
}

const LOGOS: Readonly<Record<Lang, Readonly<Record<LogoPlacement, LogoFiles>>>> = {
  ar: { bar: AR_MARK, large: AR_MARK, hero: AR_HERO },
  en: {
    bar: enLogo([128, 256], 128),
    large: enLogo([256, 512, 768], 512),
    hero: enLogo([256, 512, 768], 512),
  },
};

function toImage(f: LogoFiles): LogoImage {
  const url = (suffix: string) => `${f.dir}/${f.base}${suffix}.webp`;
  return {
    src: url(f.src),
    srcset: f.files.map(([suffix, w]) => `${url(suffix)} ${w}w`).join(', '),
    width: f.width,
    height: f.height,
  };
}

export function brandLogo(lang: Lang, placement: LogoPlacement): LogoImage {
  return toImage(LOGOS[lang][placement]);
}

/** The full Arabic pot logo (style guide only; it has no English version). */
export const FULL_LOGO: LogoImage = toImage({
  dir: '/assets/brand',
  base: '3amadamLogo-',
  files: [
    ['640', 640],
    ['960', 960],
    ['1330', 1330],
    ['1992', 1992],
  ],
  src: '640',
  width: 640,
  height: 771,
});

/** Read by the pre-boot splash script in index.html to show the English logo before Angular starts. */
export const SPLASH_LOGO_STORAGE_KEY = '3amadam.splash-logo.v1';

export function rememberSplashLogo(): void {
  try {
    localStorage.setItem(SPLASH_LOGO_STORAGE_KEY, JSON.stringify(brandLogo('en', 'large')));
  } catch {
    // Storage unavailable: the splash keeps the Arabic emblem.
  }
}
