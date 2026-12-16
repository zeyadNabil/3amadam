import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';

@Component({
  selector: 'app-bottom-sheet',
  imports: [CdkTrapFocus, IconButtonComponent],
  template: `
    <div
      class="sheet-backdrop"
      role="button"
      tabindex="0"
      (click)="dismissed.emit()"
      (keydown.enter)="dismissed.emit()"
      (keydown.escape)="dismissed.emit()"
    >
      <div
        class="sheet"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        cdkTrapFocus
        (click)="$event.stopPropagation()"
        (keydown)="$event.stopPropagation()"
      >
        <div class="sheet__handle" aria-hidden="true"></div>
        <header class="sheet__header">
          <h2 class="sheet__title">{{ title() }}</h2>
          <app-icon-button label="إغلاق" (pressed)="dismissed.emit()">✕</app-icon-button>
        </header>
        <div class="sheet__body"><ng-content /></div>
      </div>
    </div>
  `,
  styles: `
    .sheet-backdrop {
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--color-black-900) 70%, transparent);
      z-index: var(--z-modal);
      display: flex;
      align-items: flex-end;
    }
    .sheet {
      width: 100%;
      max-height: 90dvh;
      overflow: auto;
      background: var(--color-surface);
      border-start-start-radius: var(--radius-lg);
      border-start-end-radius: var(--radius-lg);
      padding: var(--space-4);
      padding-block-end: calc(var(--space-4) + env(safe-area-inset-bottom));
    }
    .sheet__handle {
      width: 40px;
      height: 4px;
      margin: 0 auto var(--space-3);
      border-radius: var(--radius-pill);
      background: var(--color-border);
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
  title = input.required<string>();
  dismissed = output<void>();
}