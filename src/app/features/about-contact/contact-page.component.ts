import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { SeoService } from '@core/services/seo.service';
import { SectionTitleComponent } from '@shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-contact-page',
  imports: [SectionTitleComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage({
      title: this.ui.contact.title,
      description: 'عنوان وهاتف عم آدم',
      path: '/contact',
    });
    this.seo.setRestaurantJsonLd();
  }
}