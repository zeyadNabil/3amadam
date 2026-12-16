import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { ChipComponent } from '@shared/ui/chip/chip.component';

export interface RadioOption {
  id: string;
  label: string;
  hint?: string;
}

@Component({
  selector: 'app-radio-group',
  imports: [ChipComponent],
  template: `
    <fieldset class="radio">
      <legend class="radio__legend">{{ legend() }}</legend>
      <div class="radio__options" role="radiogroup">
        @for (opt of options(); track opt.id) {
          <app-chip
            [selected]="value() === opt.id"
            (selectedChange)="onSelect(opt.id)"
          >
            {{ opt.label }}
            @if (opt.hint) {
              <span class="radio__hint"> — {{ opt.hint }}</span>
            }
          </app-chip>
        }
      </div>
    </fieldset>
  `,
  styles: `
    .radio {
      border: 0;
      margin: 0;
      padding: 0;
    }
    .radio__legend {
      margin-block-end: var(--space-2);
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
    }
    .radio__options {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
    }
    .radio__hint {
      color: var(--color-primary);
      font-size: var(--font-size-xs);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioGroupComponent {
  legend = input.required<string>();
  options = input.required<RadioOption[]>();
  value = input<string | null>(null);
  valueChange = output<string>();

  onSelect(id: string): void {
    this.valueChange.emit(id);
  }
}