import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty">
      <ng-content select="[emptyDecor]" />
      <h3>{{ title() }}</h3>
      @if (hint()) {
        <p class="empty__hint">{{ hint() }}</p>
      }
      <ng-content />
    </div>
  `,
  styles: `
    .empty {
      text-align: center;
      padding: var(--space-7) var(--space-4);
      color: var(--color-text-muted);
    }
    .empty h3 {
      color: var(--color-text);
      margin-block: var(--space-4) var(--space-2);
    }
    .empty__hint {
      margin-block-end: var(--space-4);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  title = input.required<string>();
  hint = input<string | null>(null);
}