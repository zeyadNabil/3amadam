import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';

@Component({
  selector: 'app-price',
  imports: [EgpCurrencyPipe],
  template: `<span class="price">{{ amount() | egpCurrency }}</span>`,
  styles: `
    .price {
      color: var(--color-primary);
      font-weight: var(--font-weight-bold);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceComponent {
  amount = input(0);
}