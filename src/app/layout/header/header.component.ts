import { CdkTrapFocus } from '@angular/cdk/a11y';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { LanguageService } from '@core/i18n/language';
import { CartService } from '@core/services/cart.service';
import { CartAnchorService } from '@shared/motion/cart-anchor.service';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { LogoMarkComponent } from '@shared/ui/logo-mark/logo-mark.component';

import { CartDrawerService } from '../cart-drawer.service';

interface NavLink {
  path: string;
  label: string;
  icon: IconName;
  exact?: boolean;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CdkTrapFocus, IconComponent, LogoMarkComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-overlay]': 'overlay()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  /** Transparent over a hero until the page scrolls. */
  overlay = input(false);

  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly cart = inject(CartService);
  readonly drawer = inject(CartDrawerService);
  private readonly anchors = inject(CartAnchorService);
  private readonly router = inject(Router);

  readonly language = inject(LanguageService);

  readonly links = computed<NavLink[]>(() => [
    { path: '/', label: UI_TEXT.nav.home, icon: 'house', exact: true },
    { path: '/menu', label: UI_TEXT.nav.menu, icon: 'journal-text' },
    { path: '/offers', label: UI_TEXT.nav.offers, icon: 'tag' },
    { path: '/about', label: UI_TEXT.nav.about, icon: 'info-circle' },
    { path: '/contact', label: UI_TEXT.nav.contact, icon: 'telephone' },
  ]);

  readonly extraLinks = computed<NavLink[]>(() => [
    { path: '/faq', label: UI_TEXT.nav.faq, icon: 'question-circle' },
  ]);

  readonly allLinks = computed(() => [...this.links(), ...this.extraLinks()]);

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly underline = signal<{ x: number; w: number } | null>(null);

  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly cartBtn = viewChild<ElementRef<HTMLElement>>('cartBtn');
  private readonly badge = viewChild<ElementRef<HTMLElement>>('badge');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let ticking = false;
      const onScroll = () => {
        if (ticking) {
          return;
        }
        ticking = true;
        requestAnimationFrame(() => {
          this.scrolled.set(window.scrollY > 40);
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      const onResize = () => this.moveUnderlineToActive();
      window.addEventListener('resize', onResize, { passive: true });
      void document.fonts?.ready.then(() => this.moveUnderlineToActive());
      this.moveUnderlineToActive();

      const cartEl = this.cartBtn()?.nativeElement;
      const unregister = cartEl ? this.anchors.register(cartEl) : () => undefined;

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        unregister();
        document.body.style.overflow = '';
      });
    });

    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.closeMenu();
        requestAnimationFrame(() => this.moveUnderlineToActive());
      });
    destroyRef.onDestroy(() => sub.unsubscribe());

    // Link widths change with the language, so re-measure the active underline.
    effect(() => {
      this.language.lang();
      untracked(() => requestAnimationFrame(() => this.moveUnderlineToActive()));
    });

    let previousCount = this.cart.count();
    effect(() => {
      const count = this.cart.count();
      untracked(() => {
        if (count > previousCount) {
          this.anchors.bump();
        }
        previousCount = count;
      });
    });

    effect(() => {
      const tick = this.anchors.bumpTick();
      const el = this.badge()?.nativeElement ?? this.cartBtn()?.nativeElement;
      if (!tick || !el) {
        return;
      }
      el.classList.remove('is-bumping');
      void el.offsetWidth;
      el.classList.add('is-bumping');
    });
  }

  toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu(): void {
    this.menuOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeMenu(): void {
    if (!this.menuOpen()) {
      return;
    }
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  previewUnderline(event: Event): void {
    this.measure(event.currentTarget as HTMLElement);
  }

  moveUnderlineToActive(): void {
    const navEl = this.nav()?.nativeElement;
    const active = navEl?.querySelector<HTMLElement>('a.is-active');
    if (!active) {
      this.underline.set(null);
      return;
    }
    this.measure(active);
  }

  private measure(link: HTMLElement): void {
    if (!link.offsetWidth) {
      return;
    }
    const inset = 12;
    this.underline.set({ x: link.offsetLeft + inset, w: link.offsetWidth - inset * 2 });
  }
}
