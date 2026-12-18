import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { SeoService } from '@core/services/seo.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';

export type LegalKind = 'terms' | 'privacy';

@Component({
  selector: 'app-legal-page',
  imports: [RevealDirective, DecorSceneComponent],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPageComponent {
  readonly ui = UI_TEXT;

  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  readonly kind = toSignal(
    this.route.data.pipe(map((d) => (d['kind'] as LegalKind | undefined) ?? 'terms')),
    { initialValue: 'terms' as LegalKind },
  );

  readonly title = computed(() =>
    this.kind() === 'privacy' ? this.ui.legal.privacyTitle : this.ui.legal.termsTitle,
  );

  readonly paragraphs = computed(() =>
    this.kind() === 'privacy' ? this.ui.legal.privacyBody : this.ui.legal.termsBody,
  );

  constructor() {
    effect(() => {
      const kind = this.kind();
      const title = kind === 'privacy' ? this.ui.legal.privacyTitle : this.ui.legal.termsTitle;
      const path = kind === 'privacy' ? '/privacy' : '/terms';
      this.seo.setPage({ title, description: `${title} — ${this.ui.brand}`, path });
    });
  }
}