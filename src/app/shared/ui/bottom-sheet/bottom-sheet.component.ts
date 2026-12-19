import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-bottom-sheet',
  imports: [CdkTrapFocus, IconButtonComponent, IconComponent],
  template: `
    <div
      class="sheet-backdrop"
      role="presentation"
      tabindex="-1"
      animate.enter="sheet-enter"
      animate.leave="sheet-leave"
      (click)="dismissed.emit()"
      (keydown.escape)="dismissed.emit()"
    >
      <div
        class="sheet"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        [attr.aria-label]="title()"
        cdkTrapFocus
        [cdkTrapFocusAutoCapture]="true"
        (click)="$event.stopPropagation()"
        (keydown)="$event.stopPropagation()"
        (keydown.escape)="dismissed.emit()"
      >
        <div class="sheet__handle" aria-hidden="true"></div>
        <header class="sheet__header">
          <h2 class="sheet__title">{{ title() }}</h2>
          <app-icon-button [label]="ui.common.close" variant="ghost" (pressed)="dismissed.emit()">
            <app-icon name="x-lg" />
          </app-icon-button>
        </header>
        <div class="sheet__body"><ng-content /></div>
      </div>
    </div>
  `,
  styles: `
    .sheet-backdrop {
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--color-black-900) 72%, transparent);
      backdrop-filter: blur(3px);
      z-index: var(--z-modal);
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .sheet {
      width: min(560px, 100%);
      max-height: 90dvh;
      overflow: auto;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-block-end: 0;
      border-start-start-radius: var(--radius-lg);
      border-start-end-radius: var(--radius-lg);
      padding: var(--space-4);
      padding-block-end: calc(var(--space-4) + env(safe-area-inset-bottom));
      box-shadow: 0 -12px 40px rgba(0, 0, 0, 0.5);
    }
    .sheet-enter {
      animation: fade-in var(--duration-sm) var(--ease-out);
    }
    .sheet-enter .sheet {
      animation: sheet-up var(--duration-lg) var(--ease-spring);
    }
    .sheet-leave {
      animation: fade-out var(--duration-sm) var(--ease-in) forwards;
    }
    .sheet-leave .sheet {
      animation: sheet-down var(--duration-sm) var(--ease-in) forwards;
    }
    .sheet__handle {
      width: 40px;
      height: 4px;
      margin: 0 auto var(--space-3);
      border-radius: var(--radius-pill);
      background: var(--color-gold-700);
    }
    .sheet__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      margin-block-end: var(--space-4);
    }
    .sheet__title {
      font-size: var(--font-size-xl);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomSheetComponent {
  readonly ui = UI_TEXT;
  title = input.required<string>();
  dismissed = output<void>();
}
