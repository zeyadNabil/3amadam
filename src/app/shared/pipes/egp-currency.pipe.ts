import { Pipe, PipeTransform } from '@angular/core';

import { formatWesternDigits } from '@core/utils/price.util';

@Pipe({ name: 'egpCurrency', standalone: true })
export class EgpCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || Number.isNaN(value)) {
      return `0 ج.م`;
    }
    return `${formatWesternDigits(value)} ج.م`;
  }
}