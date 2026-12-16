import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { CartService } from '@core/services/cart.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { QuantityStepperComponent } from '@shared/ui/quantity-stepper/quantity-stepper.component';

import { CartDrawerService } from '../cart-drawer.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [
    ButtonComponent,
    EmptyStateComponent,
    IconComponent,
    PriceComponent,
    QuantityStepperComponent,
  ],
  template: `
    @if (drawer.open()) {
      <div
        class="drawer-backdrop"
        role="button"
        tabindex="0"
        (click)="drawer.close()"
        (keydown.enter)="drawer.close()"
        (keydown.escape)="drawer.close()"
      >
        <aside
          class="drawer"
          role="dialog"
          [attr.aria-label]="ui.cart.title"
          tabindex="-1"
          (click)="$event.stopPropagation()"
          (keydown)="$event.stopPropagation()"
        >
          <header class="drawer__head">
            <h2>{{ ui.cart.title }}</h2>
            @if (cart.items().length > 0) {
              <button
                type="button"
                class="drawer__clear"
                [attr.aria-label]="ui.cart.clearAll"
                (click)="cart.clear()"
              >
                <app-icon name="trash" [size]="18" />
                <span>{{ ui.cart.clearAll }}</span>
              </button>
            }
          </header>
          @if (cart.items().length === 0) {
            <app-empty-state [title]="ui.cart.empty" [hint]="ui.cart.emptyHint">
              <app-button (pressed)="goMenu()">{{ ui.nav.menu }}</app-button>
            </app-empty-state>
          } @else {
            <ul class="drawer__list">
              @for (item of cart.items(); track item.key) {
                <li class="drawer__item">
                  <div class="drawer__meta">
                    <span>{{ item.productName }}</span>
                    @if (item.variantLabel) {
                      <small>{{ item.variantLabel }}</small>
                    }
                  </div>
                  <div class="drawer__actions">
                    <app-quantity-stepper
                      [value]="item.quantity"
                      [allowRemove]="true"
                      (valueChange)="cart.updateQuantity(item.key, $event)"
                    />
                    <button
                      type="button"
                      class="drawer__remove"
                      [attr.aria-label]="ui.cart.remove"
                      (click)="cart.remove(item.key)"
                    >
                      <app-icon name="trash" [size]="16" />
                    </button>
                  </div>
                  <app-price [amount]="item.unitPrice * item.quantity" />
                </li>
              }
            </ul>
            <footer class="drawer__footer">
              <div class="drawer__row">
                <span>{{ ui.cart.total }}</span>
                <app-price [amount]="cart.total()" />
              </div>
              <app-button (pressed)="goCheckout()">{{ ui.cart.checkout }}</app-button>
            </footer>
          }
        </aside>
      </div>
    }
  `,
  styles: `
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--color-black-900) 65%, transparent);
      z-index: var(--z-drawer);
    }
    .drawer {
      position: absolute;
      inset-block: 0;
      inset-inline-end: 0;
      width: min(420px, 100%);
      background: var(--color-surface);
      padding: var(--space-5);
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      border-inline-start: 1px solid var(--color-border);
    }
    .drawer__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
    }
    .drawer__head h2 {
      margin: 0;
    }
    .drawer__clear {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding-inline: var(--space-3);
      border: 1px solid color-mix(in srgb, var(--color-danger) 45%, transparent);
      border-radius: var(--radius-pill);
      background: color-mix(in srgb, var(--color-danger) 12%, transparent);
      color: var(--color-danger);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
    }
    .drawer__list {
      flex: 1;
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .drawer__item {
      display: grid;
      gap: var(--space-2);
      padding-block-end: var(--space-3);
      border-block-end: 1px solid var(--color-border);
    }
    .drawer__meta small {
      display: block;
      color: var(--color-text-muted);
    }
    .drawer__actions {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    .drawer__remove {
      display: inline-grid;
      place-items: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: color-mix(in srgb, var(--color-danger) 12%, transparent);
      color: var(--color-danger);
      cursor: pointer;
    }
    .drawer__footer {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
    .drawer__row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartDrawerComponent {
  readonly ui = UI_TEXT;
  readonly cart = inject(CartService);
  readonly drawer = inject(CartDrawerService);
  private readonly router = inject(Router);

  goMenu(): void {
    this.drawer.close();
    void this.router.navigate(['/menu']);
  }

  goCheckout(): void {
    this.drawer.close();
    void this.router.navigate(['/checkout']);
  }
}
