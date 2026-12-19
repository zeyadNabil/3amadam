import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';
import { SeoService } from '@core/services/seo.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { VisitCardComponent } from '@shared/ui/visit-card/visit-card.component';

@Component({
  selector: 'app-contact-page',
  imports: [VisitCardComponent, DecorSceneComponent, RevealDirective],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.contact.title,
      description: this.ui.contact.subtitle,
      path: '/contact',
    }));
    this.seo.setRestaurantJsonLd();
  }
}