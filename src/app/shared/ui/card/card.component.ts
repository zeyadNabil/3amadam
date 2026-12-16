import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `<article class="ui-card" [class.ui-card--interactive]="interactive()">
    <ng-content />
  </article>`,
  styles: `
    .ui-card {
      height: 100%;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-4);
      box-shadow: var(--shadow-sm);
    }
    .ui-card--interactive {
      transition:
        transform var(--duration-md) var(--ease-out),
        border-color var(--duration-md) var(--ease-standard),
        box-shadow var(--duration-md) var(--ease-standard);
    }
    .ui-card--interactive:hover {
      transform: translateY(-4px);
      border-color: var(--color-gold-700);
      box-shadow: var(--shadow-gold-glow);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  interactive = input(false);
}
