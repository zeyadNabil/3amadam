import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { CartService } from '@core/services/cart.service';
import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';

@Component({
  selector: 'app-mobile-bottom-nav',
  imports: [RouterLink, RouterLinkActive, EgpCurrencyPipe],
  template: `
    <nav class="bottom-nav" aria-label="التنقل السريع">
      <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">{{
        ui.nav.home
      }}</a>
      <a routerLink="/menu" routerLinkActive="is-active">{{ ui.nav.menu }}</a>
      <a routerLink="/cart" class="bottom-nav__cart" routerLinkActive="is-active">
        {{ ui.nav.cart }}
        @if (cart.count() > 0) {
          <span class="bottom-nav__meta">{{ cart.count() }} · {{ cart.total() | egpCurrency }}</span>
        }
      </a>
      <a routerLink="/contact" routerLinkActive="is-active">{{ ui.nav.contact }}</a>
    </nav>
  `,
  styles: `
    .bottom-nav {
      position: fixed;
      inset-inline: 0;
      bottom: 0;
      z-index: var(--z-header);
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      min-height: var(--bottom-nav-height);
      padding-block-end: env(safe-area-inset-bottom);
      background: var(--color-surface);
      border-block-start: 1px solid var(--color-border);
    }
    .bottom-nav a {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--space-1);
      padding: var(--space-2);
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
      min-height: 44px;
    }
    .bottom-nav a.is-active {
      color: var(--color-primary);
    }
    .bottom-nav__cart {
      font-weight: var(--font-weight-semibold);
    }
    .bottom-nav__meta {
      font-size: 0.65rem;
      color: var(--color-primary);
    }
    @media (min-width: 768px) {
      .bottom-nav {
        display: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileBottomNavComponent {
  readonly ui = UI_TEXT;
  readonly cart = inject(CartService);
}