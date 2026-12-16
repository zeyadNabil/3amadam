import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  template: `
    <div class="field">
      <label class="field__label" [for]="controlId()">{{ label() }}</label>
      <input
        class="field__control"
        [class.field__control--error]="error()"
        [id]="controlId()"
        [type]="type()"
        [placeholder]="placeholder()"
        [formControl]="$any(control())"
        [attr.autocomplete]="autocomplete()"
      />
      @if (error()) {
        <p class="field__error" role="alert">{{ error() }}</p>
      }
    </div>
  `,
  styles: `
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    .field__label {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
    }
    .field__control {
      min-height: 44px;
      padding-inline: var(--space-3);
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background: var(--color-surface-raised);
    }
    .field__control--error {
      border-color: var(--color-danger);
    }
    .field__error {
      font-size: var(--font-size-sm);
      color: var(--color-danger);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent {
  controlId = input.required<string>();
  label = input.required<string>();
  control = input.required<unknown>();
  type = input('text');
  placeholder = input('');
  error = input<string | null>(null);
  autocomplete = input<string | null>(null);
}