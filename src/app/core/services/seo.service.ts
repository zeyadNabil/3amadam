import { Injectable, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { APP_SETTINGS } from '@core/config/app-settings';
import { UI_TEXT } from '@core/constants/ui-text';
import { activeFlyer } from '@core/data/flyer.data';
import { currentLang } from '@core/i18n/language';

export interface PageSeo {
  title: string;
  description: string;
  path?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  /** The current page's SEO, as a function so it re-runs when the language changes. */
  private readonly page = signal<(() => PageSeo) | null>(null);

  constructor() {
    effect(() => {
      const build = this.page();
      if (build) {
        this.apply(build());
      }
    });
  }

  /** Pass a function that reads UI text so the title and description follow the language. */
  setPage(options: PageSeo | (() => PageSeo)): void {
    this.page.set(typeof options === 'function' ? options : () => options);
  }

  private apply(options: PageSeo): void {
    const brand = UI_TEXT.brand;
    const siteName = `${brand} | ${APP_SETTINGS.searchName}`;
    const fullTitle =
      !options.title || options.title === brand
        ? siteName
        : `${options.title} | ${siteName}`;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: options.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({
      property: 'og:description',
      content: options.description,
    });
    this.meta.updateTag({
      property: 'og:locale',
      content: currentLang() === 'en' ? 'en_US' : 'ar_EG',
    });
    this.setCanonical(options.path);
    const image = `${APP_SETTINGS.siteUrl}/${activeFlyer().og}`;
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  /** Tells Google which address is the official one. Pages without a path get none. */
  private setCanonical(path?: string): void {
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!path) {
      link?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    const url = `${APP_SETTINGS.siteUrl}${path}`;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
    this.meta.updateTag({ property: 'og:url', content: url });
  }

  setRestaurantJsonLd(): void {
    const scriptId = 'restaurant-jsonld';
    if (document.getElementById(scriptId)) {
      return;
    }
    const url = `${APP_SETTINGS.siteUrl}/`;
    const alternateName = [APP_SETTINGS.searchName, '3am Adam', 'عم آدم'];
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: APP_SETTINGS.branchName,
          alternateName,
          url,
        },
        {
          '@type': 'Restaurant',
          name: APP_SETTINGS.branchName,
          alternateName,
          url,
          logo: `${url}assets/brand/3amadamLogoMark-512.png`,
          image: `${url}assets/flyer/og-image.jpg`,
          menu: `${url}menu`,
          telephone: `+20${APP_SETTINGS.phone.replace(/^0/, '')}`,
          address: APP_SETTINGS.address,
          servesCuisine: 'Egyptian',
        },
      ],
    };
    const el = document.createElement('script');
    el.id = scriptId;
    el.type = 'application/ld+json';
    el.text = JSON.stringify(data);
    document.head.appendChild(el);
  }
}
