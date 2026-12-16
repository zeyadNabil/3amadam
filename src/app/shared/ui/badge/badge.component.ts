import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: `<span class="ui-badge" [class]="'ui-badge--' + tone()"><ng-content /></span>`,
  styles: `
    .ui-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-1);
      padding-inline: var(--space-2);
      padding-block: 2px;
      border-radius: var(--radius-pill);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      line-height: 1.6;
      white-space: nowrap;
    }
    .ui-badge--gold {
      background: color-mix(in srgb, var(--color-primary) 22%, var(--color-black-900));
      color: var(--color-gold-200);
      border: 1px solid color-mix(in srgb, var(--color-primary) 45%, transparent);
    }
    .ui-badge--solid {
      background: var(--gradient-gold);
      color: var(--color-on-primary);
    }
    .ui-badge--wood {
      background: color-mix(in srgb, var(--color-wood-500) 30%, var(--color-black-900));
      color: #ffb38a;
    }
    .ui-badge--muted {
      background: var(--color-surface-raised);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  tone = input<'gold' | 'solid' | 'wood' | 'muted'>('gold');
}
