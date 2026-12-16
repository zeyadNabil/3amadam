import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-chip',
  template: `
    <button
      type="button"
      class="chip"
      [class.chip--selected]="selected()"
      [disabled]="disabled()"
      (click)="selectedChange.emit(!selected())"
    >
      <ng-content />
    </button>
  `,
  styles: `
    .chip {
      min-height: 36px;
      padding-inline: var(--space-3);
      border-radius: var(--radius-pill);
      border: 1px solid var(--color-border);
      background: var(--color-surface-raised);
      color: var(--color-text);
      cursor: pointer;
    }
    .chip--selected {
      border-color: var(--color-primary);
      background: color-mix(in srgb, var(--color-primary) 15%, transparent);
      color: var(--color-primary);
    }
    .chip:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipComponent {
  selected = input(false);
  disabled = input(false);
  selectedChange = output<boolean>();
}