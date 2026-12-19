import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-modal',
  imports: [CdkTrapFocus, IconButtonComponent, IconComponent],
  template: `
    <div
      class="ui-modal-backdrop"
      role="presentation"
      tabindex="-1"
      animate.enter="anim-fade-in"
      animate.leave="anim-fade-out"
      (click)="dismissed.emit()"
      (keydown.escape)="dismissed.emit()"
    >
      <div
        class="ui-modal"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        cdkTrapFocus
        [cdkTrapFocusAutoCapture]="true"
        (click)="$event.stopPropagation()"
        (keydown)="$event.stopPropagation()"
        (keydown.escape)="dismissed.emit()"
      >
        <header class="ui-modal__header">
          <h2 class="ui-modal__title">{{ title() }}</h2>
          <app-icon-button [label]="ui.common.close" variant="ghost" (pressed)="dismissed.emit()">
            <app-icon name="x-lg" />
          </app-icon-button>
        </header>
        <div class="ui-modal__body"><ng-content /></div>
      </div>
    </div>
  `,
  styles: `
    .ui-modal-backdrop {
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--color-black-900) 75%, transparent);
      backdrop-filter: blur(4px);
      display: grid;
      place-items: center;
      padding: var(--space-4);
      z-index: var(--z-modal);
    }
    .ui-modal {
      width: min(480px, 100%);
      max-height: min(90dvh, 720px);
      overflow: auto;
      background: var(--color-surface);
      border: 1px solid var(--color-gold-700);
      border-radius: var(--radius-lg);
      padding: var(--space-4);
      box-shadow: var(--shadow-lg);
      animation: pop-in var(--duration-md) var(--ease-spring);
    }
    .ui-modal__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      margin-block-end: var(--space-4);
    }
    .ui-modal__title {
      font-size: var(--font-size-xl);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  readonly ui = UI_TEXT;
  title = input.required<string>();
  dismissed = output<void>();
}
