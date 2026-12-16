import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { SectionTitleComponent } from '@shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-home-page',
  imports: [
    ButtonComponent,
    CardComponent,
    DecorSceneComponent,
    LogoComponent,
    PriceComponent,
    SectionTitleComponent,
    RouterLink,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  private readonly menu = inject(MenuService);
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);

  readonly featured = computed(() =>
    this.menu.products().filter((p) => p.isFeatured).slice(0, 4),
  );

  readonly categories = computed(() => this.menu.categories().slice(0, 8));

  ngOnInit(): void {
    this.seo.setPage({
      title: UI_TEXT.brand,
      description: 'اطلب فول وطعمية وسندوتشات من عم آدم — توصيل واستلام',
      path: '/',
    });
    this.seo.setRestaurantJsonLd();
    void this.menu.load();
  }

  goMenu(): void {
    void this.router.navigate(['/menu']);
  }
}