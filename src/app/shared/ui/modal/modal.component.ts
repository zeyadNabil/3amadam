import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';

@Component({
  selector: 'app-modal',
  imports: [CdkTrapFocus, IconButtonComponent],
  template: `
    <div
      class="modal-backdrop"
      role="presentation"
      tabindex="-1"
      (click)="dismissed.emit()"
      (keydown.escape)="dismissed.emit()"
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        cdkTrapFocus
        (click)="$event.stopPropagation()"
        (keydown)="$event.stopPropagation()"
      >
        <header class="modal__header">
          <h2 class="modal__title">{{ title() }}</h2>
          <app-icon-button label="إغلاق" (pressed)="dismissed.emit()">✕</app-icon-button>
        </header>
        <div class="modal__body"><ng-content /></div>
      </div>
    </div>
  `,
  styles: `
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--color-black-900) 70%, transparent);
      display: grid;
      place-items: center;
      padding: var(--space-4);
      z-index: var(--z-modal);
    }
    .modal {
      width: min(480px, 100%);
      max-height: min(90dvh, 720px);
      overflow: auto;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-4);
    }
    .modal__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      margin-block-end: var(--space-4);
    }
    .modal__title {
      font-size: var(--font-size-xl);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  title = input.required<string>();
  dismissed = output<void>();
}