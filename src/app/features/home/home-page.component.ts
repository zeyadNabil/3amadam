import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APP_SETTINGS } from '@core/config/app-settings';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { resolveCategoryImage } from '@core/data/product-images';
import { hasSinglePrice } from '@core/models/product.model';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { CountUpDirective } from '@shared/motion/count-up.directive';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { CarouselComponent } from '@shared/ui/carousel/carousel.component';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { ProductCardComponent } from '@shared/ui/product-card/product-card.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { VisitCardComponent } from '@shared/ui/visit-card/visit-card.component';

import { HomeFlyerComponent } from './sections/home-flyer.component';
import { HomeHeroComponent } from './sections/home-hero.component';
import { HomeMealsComponent } from './sections/home-meals.component';

const MEALS_CATEGORY = 'adam-meals';

interface TrustItem {
  icon: IconName;
  label: string;
  value?: number;
  prefix?: string;
  suffix: string;
  href?: string;
}

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    HomeHeroComponent,
    HomeFlyerComponent,
    HomeMealsComponent,
    VisitCardComponent,
    IconComponent,
    ProductCardComponent,
    CarouselComponent,
    SkeletonComponent,
    RevealDirective,
    CountUpDirective,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly menu = inject(MenuService);
  private readonly seo = inject(SeoService);

  readonly categories = computed(() =>
    this.menu.categories().map((c) => ({
      ...c,
      picture: resolveCategoryImage(c.id),
      count: this.menu.products().filter((p) => p.categoryId === c.id).length,
    })),
  );

  /** Owner-flagged products first, then the first priced item of each category. */
  readonly picks = computed(() => {
    const products = this.menu.products().filter((p) => p.isAvailable);
    const featured = products.filter((p) => p.isFeatured && p.categoryId !== MEALS_CATEGORY);
    const firstPerCategory = this.menu
      .categories()
      .filter((c) => c.id !== MEALS_CATEGORY)
      .map((c) => products.find((p) => p.categoryId === c.id && p.price !== 0))
      .filter((p): p is NonNullable<typeof p> => !!p);
    const seen = new Set<string>();
    return [...featured, ...firstPerCategory].filter((p) => {
      if (seen.has(p.id)) {
        return false;
      }
      seen.add(p.id);
      return true;
    });
  });

  readonly trust = computed<TrustItem[]>(() => {
    const products = this.menu.products();
    const prices = products
      .map((p) => (hasSinglePrice(p) ? p.price : Math.min(...(p.variants?.map((v) => v.price) ?? []))))
      .filter((n) => Number.isFinite(n) && n > 0);
    return [
      {
        icon: 'truck',
        label: UI_TEXT.trust.delivery,
        suffix: UI_TEXT.trust.deliveryLine,
        href: APP_SETTINGS.talabatUrl,
      },
      { icon: 'fire', label: UI_TEXT.trust.fresh, value: products.length, suffix: UI_TEXT.trust.itemsSuffix },
      {
        icon: 'cash-coin',
        label: UI_TEXT.trust.prices,
        value: prices.length ? Math.min(...prices) : 0,
        prefix: UI_TEXT.trust.pricePrefix,
        suffix: UI_TEXT.common.currency,
      },
      { icon: 'hand-index-thumb', label: UI_TEXT.trust.easy, value: 3, suffix: UI_TEXT.trust.stepsSuffix },
    ];
  });

  readonly howIcons: IconName[] = ['journal-text', 'check-circle', 'bag-check'];
  ngOnInit(): void {
    this.seo.setPage({
      title: UI_TEXT.brand,
      description: 'اطلب فول وطعمية وسندوتشات من عم آدم — توصيل واستلام',
      path: '/',
    });
    this.seo.setRestaurantJsonLd();
    void this.menu.load();
  }
}
