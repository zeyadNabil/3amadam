import { UI_TEXT } from '@core/constants/ui-text';

/** Native share sheet when available, otherwise WhatsApp with the site link. Browser only. */
export async function shareSite(title: string): Promise<void> {
  if (typeof window === 'undefined') {
    return;
  }
  const url = window.location.origin;
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text: UI_TEXT.seo.shareText, url });
      return;
    } catch (error) {
      if ((error as DOMException)?.name === 'AbortError') {
        return;
      }
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, '_blank', 'noopener');
}
