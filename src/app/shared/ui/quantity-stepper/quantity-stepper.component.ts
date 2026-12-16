import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';

@Component({
  selector: 'app-quantity-stepper',
  imports: [IconButtonComponent],
  template: `
    <div class="stepper" role="group" [attr.aria-label]="label()">
      <app-icon-button label="إنقاص" [disabled]="value() <= min()" (pressed)="change(-1)">
        −
      </app-icon-button>
      <span class="stepper__value">{{ value() }}</span>
      <app-icon-button label="زيادة" [disabled]="value() >= max()" (pressed)="change(1)">
        +
      </app-icon-button>
    </div>
  `,
  styles: `
    .stepper {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
    }
    .stepper__value {
      min-width: var(--space-6);
      text-align: center;
      font-weight: var(--font-weight-semibold);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuantityStepperComponent {
  value = input(1);
  min = input(1);
  max = input(99);
  label = input('الكمية');
  valueChange = output<number>();

  change(delta: number): void {
    this.valueChange.emit(this.value() + delta);
  }
}