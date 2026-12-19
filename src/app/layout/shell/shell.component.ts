import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text.ar';
import { StorageService } from '@core/services/storage.service';
import { ProductSheetComponent } from '@features/menu/product-sheet.component';
import { ToastHostComponent } from '@shared/ui/toast/toast-host.component';

import { CartDrawerComponent } from '../cart-drawer/cart-drawer.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { MobileBottomNavComponent } from '../mobile-bottom-nav/mobile-bottom-nav.component';

/** Routes whose first section is a full hero that the header floats over. */
const OVERLAY_ROUTES = new Set(['/']);

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    MobileBottomNavComponent,
    CartDrawerComponent,
    ToastHostComponent,
    ProductSheetComponent,
  ],
  template: `
    <div class="shell" [class.shell--overlay]="overlay()">
      @if (offline()) {
        <p class="offline" role="status">{{ ui.common.offline }}</p>
      }
      <app-header [overlay]="overlay()" />
      <main id="main" class="shell__main">
        <router-outlet />
      </main>
      <app-footer />
      <app-mobile-bottom-nav />
      @if (settings.cartEnabled) {
        <app-cart-drawer />
      }
      <app-product-sheet />
      <app-toast-host />
    </div>
  `,
  styles: `
    .shell {
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
    }
    .offline {
      position: fixed;
      inset-inline: 0;
      top: 0;
      z-index: var(--z-toast);
      margin: 0;
      padding: var(--space-2) var(--space-4);
      text-align: center;
      background: var(--color-warning);
      color: var(--color-on-primary);
      font-size: var(--font-size-sm);
    }
    .shell__main {
      flex: 1;
      position: relative;
      overflow-x: clip;
      padding-block-start: var(--header-height);
      padding-block-end: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom));
    }
    .shell--overlay .shell__main {
      padding-block-start: 0;
    }
    @media (min-width: 768px) {
      .shell__main {
        padding-block-end: 0;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly offline = signal(false);
  private readonly storage = inject(StorageService);
  private readonly router = inject(Router);

  readonly overlay = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => OVERLAY_ROUTES.has(e.urlAfterRedirects.split(/[?#]/)[0])),
    ),
    { initialValue: OVERLAY_ROUTES.has(this.router.url.split(/[?#]/)[0]) },
  );

  constructor() {
    if (this.storage.isBrowser) {
      this.offline.set(!navigator.onLine);
      window.addEventListener('online', () => this.offline.set(false));
      window.addEventListener('offline', () => this.offline.set(true));
    }
  }
}
