import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { APP_ROUTES } from '@core/constants/routes';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { CartService } from '@core/services/cart.service';
import { BadgeComponent } from '@shared/ui/badge/badge.component';
import { IconButtonComponent } from '@shared/ui/icon-button/icon-button.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';

import { CartDrawerService } from '../cart-drawer.service';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    LogoComponent,
    IconButtonComponent,
    BadgeComponent,
  ],
  template: `
    <header class="header">
      <div class="header__inner container">
        <a routerLink="/" class="header__brand" [attr.aria-label]="ui.brand">
          <app-logo />
        </a>
        <nav class="header__nav" aria-label="التنقل الرئيسي">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">{{
            ui.nav.home
          }}</a>
          <a routerLink="/menu" routerLinkActive="is-active">{{ ui.nav.menu }}</a>
          <a routerLink="/contact" routerLinkActive="is-active">{{ ui.nav.contact }}</a>
        </nav>
        <div class="header__cart">
          <app-icon-button [label]="ui.nav.cart" (pressed)="drawer.toggle()">
            🛒
          </app-icon-button>
          @if (cart.count() > 0) {
            <span class="header__count"><app-badge tone="wood">{{ cart.count() }}</app-badge></span>
          }
        </div>
      </div>
    </header>
  `,
  styles: `
    .header {
      position: sticky;
      top: 0;
      z-index: var(--z-header);
      background: color-mix(in srgb, var(--color-bg) 92%, transparent);
      backdrop-filter: blur(8px);
      border-block-end: 1px solid var(--color-border);
    }
    .header__inner {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      min-height: var(--header-height);
    }
    .header__brand {
      display: flex;
      align-items: center;
    }
    .header__nav {
      display: none;
      gap: var(--space-4);
      margin-inline-start: auto;
    }
    .header__nav a {
      color: var(--color-text-muted);
      font-weight: var(--font-weight-medium);
    }
    .header__nav a.is-active {
      color: var(--color-primary);
    }
    .header__cart {
      position: relative;
      margin-inline-start: auto;
    }
    .header__count {
      position: absolute;
      inset-inline-end: -4px;
      top: -4px;
    }
    @media (min-width: 768px) {
      .header__nav {
        display: flex;
      }
      .header__cart {
        margin-inline-start: 0;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly ui = UI_TEXT;
  readonly routes = APP_ROUTES;
  readonly cart = inject(CartService);
  readonly drawer = inject(CartDrawerService);
}