import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `<article class="card" [class.card--interactive]="interactive()">
    <ng-content />
  </article>`,
  styles: `
    .card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-4);
      box-shadow: var(--shadow-sm);
    }
    .card--interactive {
      transition: border-color var(--duration-normal) var(--ease-standard),
        box-shadow var(--duration-normal) var(--ease-standard);
    }
    .card--interactive:hover {
      border-color: var(--color-gold-700);
      box-shadow: var(--shadow-gold-glow);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  interactive = input(false);
}