import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { activeFlyer } from '@core/data/flyer.data';
import { resolveCategoryImage } from '@core/data/product-images';
import { hasSinglePrice } from '@core/models/product.model';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { CountUpDirective } from '@shared/motion/count-up.directive';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { LogoMarkComponent } from '@shared/ui/logo-mark/logo-mark.component';
import { VisitCardComponent } from '@shared/ui/visit-card/visit-card.component';

const VALUE_ICONS: IconName[] = ['egg-fried', 'cash-coin', 'lightning-charge', 'heart', 'shield-check', 'stars'];
const ORDER_ICONS: IconName[] = ['truck', 'shop', 'whatsapp'];
/** Categories shown in «من مطبخ عم آدم», in display order. */
const KITCHEN_CATEGORIES = [
  'foul-sandwiches',
  'falafel-sandwiches',
  'meat-chicken-sandwiches',
  'potato-sandwiches',
  'adam-meals',
  'sweets',
];

@Component({
  selector: 'app-about-page',
  imports: [
    RouterLink,
    RevealDirective,
    CountUpDirective,
    DecorSceneComponent,
    IconComponent,
    LogoMarkComponent,
    VisitCardComponent,
  ],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly menu = inject(MenuService);
  readonly menuPdf = computed(() => activeFlyer().pdf);
  readonly valueIcons = VALUE_ICONS;
  readonly orderIcons = ORDER_ICONS;

  private readonly seo = inject(SeoService);

  readonly kitchen = computed(() =>
    KITCHEN_CATEGORIES.map((id) => this.menu.categories().find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => !!c)
      .map((c) => ({
        slug: c.slug,
        name: c.name,
        picture: resolveCategoryImage(c.id),
        count: this.menu.products().filter((p) => p.categoryId === c.id).length,
      }))
      // No photos (APP_SETTINGS.foodImagesEnabled off): the section is hidden.
      .flatMap(({ picture, ...rest }) => (picture ? [{ ...rest, picture }] : [])),
  );

  readonly stats = computed(() => {
    const products = this.menu.products();
    const prices = products
      .map((p) => (hasSinglePrice(p) ? p.price : Math.min(...(p.variants?.map((v) => v.price) ?? []))))
      .filter((n) => Number.isFinite(n) && n > 0);
    return [
      { label: UI_TEXT.about.stats.products, value: products.length },
      { label: UI_TEXT.about.stats.categories, value: this.menu.categories().length },
      { label: UI_TEXT.about.stats.fromPrice, value: prices.length ? Math.min(...prices) : 0, currency: true },
      { label: UI_TEXT.about.stats.delivery, value: this.settings.deliveryFeeEgp, currency: true },
    ];
  });

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.about.title,
      description: this.ui.about.subtitle,
      path: '/about',
    }));
    this.seo.setRestaurantJsonLd();
    void this.menu.load();
  }
}
