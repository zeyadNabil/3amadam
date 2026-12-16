import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: `<span class="badge" [class]="'badge--' + tone()"><ng-content /></span>`,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      padding-inline: var(--space-2);
      padding-block: var(--space-1);
      border-radius: var(--radius-pill);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
    }
    .badge--gold {
      background: color-mix(in srgb, var(--color-primary) 25%, transparent);
      color: var(--color-primary);
    }
    .badge--wood {
      background: color-mix(in srgb, var(--color-wood-500) 25%, transparent);
      color: var(--color-wood-500);
    }
    .badge--muted {
      background: var(--color-surface-raised);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  tone = input<'gold' | 'wood' | 'muted'>('gold');
}