import { Injectable, computed, effect, signal } from '@angular/core';

export type Lang = 'ar' | 'en';

export const LANG_STORAGE_KEY = '3amadam.lang.v1';
export const DEFAULT_LANG: Lang = 'ar';

function readStoredLang(): Lang {
  try {
    const v = typeof localStorage === 'undefined' ? null : localStorage.getItem(LANG_STORAGE_KEY);
    return v === 'en' || v === 'ar' ? v : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/**
 * The one source of truth for the site language. It is a module-level signal (not tied to DI)
 * so plain data helpers and the `UI_TEXT` getters can read it; every template or `computed`
 * that reads a translated value is therefore re-evaluated when it changes.
 */
export const currentLang = signal<Lang>(readStoredLang());

/** Picks the Arabic or English variant of a value, tracking the language signal. */
export function pick<T>(ar: T, en: T): T {
  return currentLang() === 'en' ? en : ar;
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = currentLang.asReadonly();
  readonly isRtl = computed(() => currentLang() === 'ar');
  readonly dir = computed<'rtl' | 'ltr'>(() => (this.isRtl() ? 'rtl' : 'ltr'));

  constructor() {
    effect(() => {
      const lang = currentLang();
      const root = document.documentElement;
      root.lang = lang;
      root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    });
  }

  set(lang: Lang): void {
    if (lang === currentLang()) {
      return;
    }
    currentLang.set(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore quota / privacy mode
    }
  }

  toggle(): void {
    this.set(currentLang() === 'ar' ? 'en' : 'ar');
  }
}
