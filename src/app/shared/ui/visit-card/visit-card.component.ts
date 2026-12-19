import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** Address / phone / hours card with a click-to-call button and a map placeholder. */
@Component({
  selector: 'app-visit-card',
  imports: [IconComponent],
  template: `
    <div class="visit">
      <div class="visit__info">
        <span class="eyebrow">{{ ui.brand }}</span>
        <h2>{{ title() ?? ui.home.locationTitle }}</h2>
        <ul class="visit__list">
          <li>
            <app-icon name="geo-alt-fill" [size]="18" />
            <span><small>{{ ui.contact.address }}</small>{{ ui.address }}</span>
          </li>
          <li>
            <app-icon name="telephone-fill" [size]="18" />
            <span>
              <small>{{ ui.contact.phone }}</small>
              <a [href]="'tel:' + settings.phone" dir="ltr">{{ settings.phone }}</a>
            </span>
          </li>
          @if (settings.workingHours) {
            <li>
              <app-icon name="clock" [size]="18" />
              <span><small>{{ ui.contact.hours }}</small>{{ settings.workingHours }}</span>
            </li>
          }
        </ul>
        <div class="visit__actions">
          <a class="ui-link-btn ui-link-btn--gold ui-link-btn--lg" [href]="'tel:' + settings.phone">
            <app-icon name="telephone-fill" [size]="20" />
            {{ ui.contact.call }}
          </a>
          <a
            class="ui-link-btn ui-link-btn--outline ui-link-btn--lg"
            [href]="mapsUrl"
            target="_blank"
            rel="noopener"
          >
            <app-icon name="geo-alt" [size]="20" />
            {{ ui.contact.openMaps }}
          </a>
        </div>
      </div>
      <div class="visit__map" role="img" [attr.aria-label]="ui.contact.mapPlaceholder">
        <span class="visit__grid pattern-mashrabiya" aria-hidden="true"></span>
        <span class="visit__pin"><app-icon name="geo-alt-fill" [size]="34" /></span>
        <span class="visit__map-label">{{ ui.contact.mapPlaceholder }}</span>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .visit {
      display: grid;
      overflow: hidden;
      border-radius: 24px;
      border: 1px solid var(--color-border);
      background: var(--color-surface);
    }
    .visit__info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-3);
      padding: var(--space-6);
    }
    .visit__list {
      display: grid;
      gap: var(--space-3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .visit__list li {
      display: flex;
      align-items: flex-start;
      gap: var(--space-2);
    }
    .visit__list span {
      display: flex;
      flex-direction: column;
    }
    .visit__list small {
      color: var(--color-text-muted);
      font-size: var(--font-size-xs);
    }
    .visit__list a {
      color: var(--color-text);
      font-weight: var(--font-weight-bold);
      text-decoration: none;
    }
    .visit__list app-icon {
      flex: none;
      margin-block-start: 4px;
      color: var(--color-gold-400);
    }
    .visit__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin-block-start: var(--space-2);
    }
    .visit__map {
      position: relative;
      display: grid;
      place-items: center;
      min-height: 240px;
      background:
        radial-gradient(circle at 50% 50%, rgba(240, 167, 27, 0.14), transparent 60%),
        var(--color-black-900);
    }
    .visit__grid {
      position: absolute;
      inset: 0;
      color: var(--color-gold-700);
      opacity: 0.18;
    }
    .visit__pin {
      position: relative;
      color: var(--color-gold-400);
      animation: float-y 2.4s var(--ease-standard) infinite;
      filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.6));
    }
    .visit__map-label {
      position: absolute;
      bottom: var(--space-4);
      color: var(--color-text-muted);
      font-size: var(--font-size-sm);
    }
    @media (min-width: 768px) {
      .visit {
        grid-template-columns: 1fr 1fr;
      }
      .visit__info {
        padding: var(--space-8);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .visit__pin {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitCardComponent {
  title = input<string | null>(null);

  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.settings.address)}`;
}
