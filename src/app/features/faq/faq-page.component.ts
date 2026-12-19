import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';
import { SeoService } from '@core/services/seo.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-faq-page',
  imports: [RevealDirective, DecorSceneComponent, IconComponent],
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly openId = signal<number | null>(null);

  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage(() => ({
      title: this.ui.faq.title,
      description: this.ui.faq.subtitle,
      path: '/faq',
    }));
  }

  toggle(index: number): void {
    this.openId.update((id) => (id === index ? null : index));
  }

  isOpen(index: number): boolean {
    return this.openId() === index;
  }
}