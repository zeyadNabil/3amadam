import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { MENU_PAGES, menuPageSrc, menuPageSrcset } from '@core/data/menu-pages.data';
import { MenuService } from '@core/services/menu.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';
import { DecorComponent } from '@shared/ui/decor/decor.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

const MEALS_CATEGORY = 'cat-adam-meals';

/** «وجبات عم آدم» banner followed by the original-menu teaser. */
@Component({
  selector: 'app-home-meals',
  imports: [RouterLink, RevealDirective, EgpCurrencyPipe, DecorComponent, IconComponent],
  templateUrl: './home-meals.component.html',
  styleUrl: './home-meals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeMealsComponent {
  readonly ui = UI_TEXT;
  private readonly menu = inject(MenuService);

  /** First three menu pages, painted back-to-front so the cover ends up on top. */
  readonly previewPages = MENU_PAGES.slice(0, 3).reverse();
  readonly pageSrc = menuPageSrc;
  readonly pageSrcset = menuPageSrcset;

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
}
