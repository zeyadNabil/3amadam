import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { ToastHostComponent } from '@shared/ui/toast/toast-host.component';

import { CartDrawerComponent } from '../cart-drawer/cart-drawer.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { MobileBottomNavComponent } from '../mobile-bottom-nav/mobile-bottom-nav.component';
import { StorageService } from '@core/services/storage.service';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    MobileBottomNavComponent,
    CartDrawerComponent,
    ToastHostComponent,
  ],
  template: `
    <div class="shell">
      @if (offline()) {
        <p class="offline" role="status">{{ ui.common.offline }}</p>
      }
      <app-header />
      <main class="shell__main">
        <router-outlet />
      </main>
      <app-footer />
      <app-mobile-bottom-nav />
      <app-cart-drawer />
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
      padding-block-end: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom));
    }
    @media (min-width: 768px) {
      .shell__main {
        padding-block-end: var(--space-5);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {
  readonly ui = UI_TEXT;
  readonly offline = signal(false);
  private readonly storage = inject(StorageService);

  constructor() {
    if (this.storage.isBrowser) {
      this.offline.set(!navigator.onLine);
      window.addEventListener('online', () => this.offline.set(false));
      window.addEventListener('offline', () => this.offline.set(true));
    }
  }
}