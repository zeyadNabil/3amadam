import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-quantity-stepper',
  imports: [IconComponent],
  template: `
    <div class="stepper" [class.stepper--compact]="compact()" role="group" [attr.aria-label]="label() ?? ui.menu.quantity">
      <button
        type="button"
        class="stepper__btn"
        [attr.aria-label]="ui.a11y.increase"
        [disabled]="value() >= max()"
        (click)="change(1)"
      >
        <app-icon name="plus-lg" [size]="compact() ? 14 : 16" />
      </button>
      <span class="stepper__value" aria-live="polite">{{ value() }}</span>
      <button
        type="button"
        class="stepper__btn"
        [attr.aria-label]="value() <= min() && allowRemove() ? ui.a11y.remove : ui.a11y.decrease"
        [disabled]="value() <= min() && !allowRemove()"
        (click)="change(-1)"
      >
        <app-icon [name]="value() <= min() && allowRemove() ? 'trash' : 'dash-lg'" [size]="compact() ? 14 : 16" />
      </button>
    </div>
  `,
  styles: `
    .stepper {
      display: inline-flex;
      align-items: center;
      gap: var(--space-1);
      padding: 3px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--color-gold-700);
      background: var(--color-black-800);
    }
    .stepper__btn {
      display: inline-grid;
      place-items: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--color-surface-raised);
      color: var(--color-primary);
      cursor: pointer;
      transition: transform var(--duration-xs) var(--ease-spring);
    }
    .stepper__btn:active:not(:disabled) {
      transform: scale(0.88);
    }
    .stepper__btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .stepper__value {
      min-width: var(--space-6);
      text-align: center;
      font-weight: var(--font-weight-bold);
      font-variant-numeric: tabular-nums;
    }
    .stepper--compact .stepper__btn {
      width: 30px;
      height: 30px;
    }
    .stepper--compact .stepper__value {
      min-width: var(--space-5);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuantityStepperComponent {
  readonly ui = UI_TEXT;
  value = input(1);
  min = input(1);
  max = input(99);
  label = input<string | null>(null);
  compact = input(false);
  allowRemove = input(false);
  valueChange = output<number>();

  change(delta: number): void {
    const next = this.value() + delta;
    if (next < this.min() && !(this.allowRemove() && next <= 0)) {
      return;
    }
    // Cart lines: stepping below min with allowRemove emits 0 so the parent can delete.
    if (this.allowRemove() && next < this.min()) {
      this.valueChange.emit(0);
      return;
    }
    this.valueChange.emit(Math.min(next, this.max()));
  }
}
