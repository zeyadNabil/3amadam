import { currentLang } from '@core/i18n/language';

import { UI_TEXT_AR, type UiText } from './ui-text.ar';
import { UI_TEXT_EN } from './ui-text.en';

type Plain = Record<string, unknown>;

function isPlainObject(v: unknown): v is Plain {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/**
 * Builds an object shaped like the Arabic dictionary whose every leaf (string, array,
 * function) is a getter returning the active language's value. Reading it inside a template
 * or `computed` registers the language signal, so the UI re-renders when the language changes.
 */
function localized(ar: Plain, en: Plain): Plain {
  const out: Plain = {};
  for (const key of Object.keys(ar)) {
    const a = ar[key];
    const e = en[key];
    if (isPlainObject(a) && isPlainObject(e) && !isRecordOfStrings(key)) {
      out[key] = localized(a, e);
    } else {
      Object.defineProperty(out, key, {
        enumerable: true,
        get: () => (currentLang() === 'en' ? e : a),
      });
    }
  }
  return out;
}

/** Dictionaries keyed by ids (not fixed names) are treated as leaves. */
function isRecordOfStrings(key: string): boolean {
  return key === 'menuPageTitles';
}

/** The active-language UI text. Use it exactly like the old constant: `ui.home.cta`. */
export const UI_TEXT = localized(UI_TEXT_AR, UI_TEXT_EN) as unknown as UiText;
