import { Pipe, PipeTransform } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';
import { formatWesternDigits } from '@core/utils/price.util';

/** Impure on purpose: the currency label ("ج.م" / "EGP") follows the active language. */
@Pipe({ name: 'egpCurrency', standalone: true, pure: false })
export class EgpCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    const unit = UI_TEXT.common.currency;
    if (value == null || Number.isNaN(value)) {
      return `0 ${unit}`;
    }
    return `${formatWesternDigits(value)} ${unit}`;
  }
}
