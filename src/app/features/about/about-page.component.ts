import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { SeoService } from '@core/services/seo.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

const VALUE_ICONS: IconName[] = ['egg-fried', 'cash-coin', 'lightning-charge'];

@Component({
  selector: 'app-about-page',
  imports: [RevealDirective, DecorSceneComponent, IconComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly valueIcons = VALUE_ICONS;
  readonly gallerySlots = [1, 2, 3, 4, 5, 6];

  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage({
      title: this.ui.about.title,
      description: this.ui.about.subtitle,
      path: '/about',
    });
    this.seo.setRestaurantJsonLd();
  }

  valueIcon(index: number): IconName {
    return this.valueIcons[index] ?? 'star-fill';
  }
}