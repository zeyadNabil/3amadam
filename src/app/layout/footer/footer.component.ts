import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';

@Component({
  selector: 'app-footer',
  imports: [DecorSceneComponent],
  template: `
    <footer class="footer">
      <app-decor-scene variant="skyline" strength="low" />
      <div class="footer__content container">
        <p class="footer__brand">{{ ui.brand }}</p>
        <p>{{ settings.address }}</p>
        <a class="footer__phone" [href]="'tel:' + settings.phone">{{ settings.phone }}</a>
        <p class="footer__hours">{{ settings.workingHours }}</p>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      position: relative;
      margin-block-start: var(--space-8);
      padding-block: var(--space-7) var(--space-5);
      border-block-start: 1px solid var(--color-border);
      overflow: hidden;
    }
    .footer__content {
      position: relative;
      z-index: var(--z-content);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      color: var(--color-text-muted);
      font-size: var(--font-size-sm);
    }
    .footer__brand {
      color: var(--color-primary);
      font-weight: var(--font-weight-bold);
      font-size: var(--font-size-lg);
    }
    .footer__phone {
      color: var(--color-text);
      font-weight: var(--font-weight-semibold);
    }
    .footer__hours {
      font-size: var(--font-size-xs);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
}