import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { CartService } from '@core/services/cart.service';
import { CartAnchorService } from '@shared/motion/cart-anchor.service';
import { EgpCurrencyPipe } from '@shared/pipes/egp-currency.pipe';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';

interface BottomLink {
  path: string;
  label: string;
  icon: IconName;
  activeIcon: IconName;
  exact?: boolean;
}

@Component({
  selector: 'app-mobile-bottom-nav',
  imports: [RouterLink, RouterLinkActive, EgpCurrencyPipe, IconComponent],
  template: `
    <nav
      class="bnav"
      [class.bnav--no-cart]="!settings.cartEnabled"
      [attr.aria-label]="ui.nav.quickNav"
    >
      @for (link of start(); track link.path) {
        <a
          class="bnav__item"
          [routerLink]="link.path"
          routerLinkActive="is-active"
          ariaCurrentWhenActive="page"
          [routerLinkActiveOptions]="{ exact: !!link.exact }"
          #rla="routerLinkActive"
        >
          <span class="bnav__pill" aria-hidden="true"></span>
          <app-icon [name]="rla.isActive ? link.activeIcon : link.icon" [size]="20" />
          <span class="bnav__label">{{ link.label }}</span>
        </a>
      }

      @if (settings.cartEnabled) {
        <a
          #cartLink
          class="bnav__cart"
          routerLink="/cart"
          routerLinkActive="is-active"
          ariaCurrentWhenActive="page"
          [attr.aria-label]="ui.nav.cart"
        >
          <span class="bnav__cart-btn">
            <app-icon name="bag" [size]="24" />
            @if (cart.count() > 0) {
              <span class="bnav__count">{{ cart.count() }}</span>
            }
          </span>
          <span class="bnav__label bnav__total">
            @if (cart.count() > 0) {
              {{ cart.total() | egpCurrency }}
            } @else {
              {{ ui.nav.cart }}
            }
          </span>
        </a>
      }

      @for (link of end(); track link.path) {
        <a
          class="bnav__item"
          [routerLink]="link.path"
          routerLinkActive="is-active"
          ariaCurrentWhenActive="page"
          [routerLinkActiveOptions]="{ exact: !!link.exact }"
          #rla="routerLinkActive"
        >
          <span class="bnav__pill" aria-hidden="true"></span>
          <app-icon [name]="rla.isActive ? link.activeIcon : link.icon" [size]="20" />
          <span class="bnav__label">{{ link.label }}</span>
        </a>
      }
    </nav>
  `,
  styles: `
    .bnav {
      position: fixed;
      inset-inline: 0;
      bottom: 0;
      z-index: calc(var(--z-header) - 1);
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      align-items: end;
      height: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom));
      padding-block-end: env(safe-area-inset-bottom);
      background: color-mix(in srgb, var(--color-black-800) 92%, transparent);
      backdrop-filter: blur(14px);
      border-block-start: 1px solid transparent;
      border-image: linear-gradient(90deg, transparent, var(--color-gold-700), transparent) 1;
    }
    .bnav--no-cart {
      grid-template-columns: repeat(4, 1fr);
    }
    .bnav__item,
    .bnav__cart {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      height: var(--bottom-nav-height);
      color: var(--color-text-muted);
      font-size: 11px;
      font-weight: var(--font-weight-semibold);
      transition: color var(--duration-sm) var(--ease-standard);
    }
    .bnav__item app-icon {
      position: relative;
      transition: transform var(--duration-md) var(--ease-spring);
    }
    .bnav__pill {
      position: absolute;
      top: 9px;
      width: 52px;
      height: 28px;
      border-radius: var(--radius-pill);
      background: color-mix(in srgb, var(--color-primary) 18%, transparent);
      border: 1px solid color-mix(in srgb, var(--color-primary) 35%, transparent);
      opacity: 0;
      transform: scaleX(0.4);
      transition:
        opacity var(--duration-sm) var(--ease-standard),
        transform var(--duration-md) var(--ease-spring);
    }
    .bnav__item.is-active {
      color: var(--color-gold-200);
    }
    .bnav__item.is-active .bnav__pill {
      opacity: 1;
      transform: none;
    }
    .bnav__item.is-active app-icon {
      transform: translateY(-1px);
    }
    .bnav__label {
      position: relative;
      line-height: 1.4;
      white-space: nowrap;
    }
    .bnav__cart {
      justify-content: flex-end;
      padding-block-end: 6px;
      color: var(--color-gold-200);
    }
    .bnav__cart-btn {
      position: relative;
      display: grid;
      place-items: center;
      width: 58px;
      height: 58px;
      margin-block-end: 2px;
      border-radius: 50%;
      background: var(--gradient-gold);
      color: var(--color-on-primary);
      box-shadow:
        0 0 0 5px var(--color-black-900),
        0 8px 24px rgba(240, 167, 27, 0.35);
      transform: translateY(-18px);
      transition: transform var(--duration-md) var(--ease-spring);
    }
    .bnav__cart:active .bnav__cart-btn {
      transform: translateY(-16px) scale(0.94);
    }
    .bnav__cart-btn.is-bumping {
      animation: cart-bump var(--duration-lg) var(--ease-spring);
    }
    @keyframes cart-bump {
      0%,
      100% {
        transform: translateY(-18px) scale(1);
      }
      40% {
        transform: translateY(-22px) scale(1.15);
      }
      70% {
        transform: translateY(-17px) scale(0.95);
      }
    }
    .bnav__count {
      position: absolute;
      top: 2px;
      inset-inline-end: 0;
      min-width: 20px;
      height: 20px;
      padding-inline: 5px;
      display: grid;
      place-items: center;
      border-radius: var(--radius-pill);
      background: var(--color-black-900);
      color: var(--color-gold-200);
      border: 1px solid var(--color-gold-400);
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
    }
    .bnav__total {
      margin-block-start: -18px;
      font-variant-numeric: tabular-nums;
    }
    @media (min-width: 768px) {
      .bnav {
        display: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileBottomNavComponent {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly cart = inject(CartService);
  private readonly anchors = inject(CartAnchorService);
  private readonly cartLink = viewChild<ElementRef<HTMLElement>>('cartLink');

  readonly start = computed<BottomLink[]>(() => [
    { path: '/', label: UI_TEXT.nav.home, icon: 'house', activeIcon: 'house-fill', exact: true },
    { path: '/menu', label: UI_TEXT.nav.menu, icon: 'journal-text', activeIcon: 'journal-text' },
  ]);

  readonly end = computed<BottomLink[]>(() => [
    { path: '/offers', label: UI_TEXT.nav.offers, icon: 'tag', activeIcon: 'tag-fill' },
    {
      path: '/contact',
      label: UI_TEXT.nav.contactShort,
      icon: 'telephone',
      activeIcon: 'telephone-fill',
    },
  ]);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.cartLink()?.nativeElement.querySelector<HTMLElement>('.bnav__cart-btn');
      if (el) {
        destroyRef.onDestroy(this.anchors.register(el));
      }
    });

    effect(() => {
      const tick = this.anchors.bumpTick();
      const el = this.cartLink()?.nativeElement.querySelector<HTMLElement>('.bnav__cart-btn');
      if (!tick || !el) {
        return;
      }
      el.classList.remove('is-bumping');
      void el.offsetWidth;
      el.classList.add('is-bumping');
    });
  }
}
