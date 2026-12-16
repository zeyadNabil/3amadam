import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cart-page',
  template: `<p class="page-stub">السلة — قريباً</p>`,
  styles: `
    .page-stub {
      padding: var(--space-5);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent {}