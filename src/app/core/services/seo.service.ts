import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { APP_SETTINGS } from '@core/config/app-settings';
import { FLYER } from '@core/data/flyer.data';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  setPage(options: {
    title: string;
    description: string;
    path?: string;
  }): void {
    const brand = APP_SETTINGS.branchName;
    const fullTitle =
      !options.title || options.title === brand
        ? brand
        : `${options.title} | ${brand}`;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: options.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({
      property: 'og:description',
      content: options.description,
    });
    if (options.path) {
      this.meta.updateTag({ property: 'og:url', content: options.path });
    }
    const image = `${APP_SETTINGS.siteUrl}/${FLYER.ogImage}`;
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  setRestaurantJsonLd(): void {
    const scriptId = 'restaurant-jsonld';
    if (document.getElementById(scriptId)) {
      return;
    }
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: APP_SETTINGS.branchName,
      telephone: `+20${APP_SETTINGS.phone.replace(/^0/, '')}`,
      address: APP_SETTINGS.address,
      servesCuisine: 'Egyptian',
    };
    const el = document.createElement('script');
    el.id = scriptId;
    el.type = 'application/ld+json';
    el.text = JSON.stringify(data);
    document.head.appendChild(el);
  }
}