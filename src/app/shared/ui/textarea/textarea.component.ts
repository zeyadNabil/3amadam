import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  imports: [ReactiveFormsModule],
  template: `
    <div class="field">
      <label class="field__label" [for]="controlId()">{{ label() }}</label>
      <textarea
        class="field__control"
        [id]="controlId()"
        [rows]="rows()"
        [placeholder]="placeholder()"
        [formControl]="$any(control())"
      ></textarea>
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
      padding: var(--space-3);
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background: var(--color-surface-raised);
      resize: vertical;
      min-height: 96px;
    }
    .field__error {
      font-size: var(--font-size-sm);
      color: var(--color-danger);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaComponent {
  controlId = input.required<string>();
  label = input.required<string>();
  control = input.required<unknown>();
  rows = input(3);
  placeholder = input('');
  error = input<string | null>(null);
}