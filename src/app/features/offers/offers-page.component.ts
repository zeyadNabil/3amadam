import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text';
import { Product } from '@core/models/product.model';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { ProductSheetService } from '@features/menu/product-sheet.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { DecorComponent } from '@shared/ui/decor/decor.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

const MEALS_CATEGORY = 'adam-meals';

@Component({
  selector: 'app-offers-page',
  imports: [
    RouterLink,
    RevealDirective,
    EgpCurrencyPipe,
    DecorSceneComponent,
    DecorComponent,
    IconComponent,
  ],
  templateUrl: './offers-page.component.html',
  styleUrl: './offers-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OffersPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  private readonly menu = inject(MenuService);
  private readonly sheet = inject(ProductSheetService);
  private readonly seo = inject(SeoService);

  readonly meals = computed(() =>
    this.menu
      .products()
      .filter((p) => p.categoryId === MEALS_CATEGORY)
      .map((p) => ({
        product: p,
        parts: (p.description ?? '')
          .split('+')
          .map((s) => s.trim())
          .filter(Boolean),
      })),
  );

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.offers.title,
      description: this.ui.offers.subtitle,
      path: '/offers',
    }));
    this.seo.setRestaurantJsonLd();
  }

  openMeal(product: Product): void {
    if (product.isAvailable) {
      this.sheet.open(product);
    }
  }
}