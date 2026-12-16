import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-order-success-page',
  template: `<p class="page-stub">تم الطلب — قريباً</p>`,
  styles: `
    .page-stub {
      padding: var(--space-5);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSuccessPageComponent {}