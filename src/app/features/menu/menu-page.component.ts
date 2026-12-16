import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { STORAGE_KEYS } from '@core/constants/storage-keys';
import { Product } from '@core/models/product.model';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { StorageService } from '@core/services/storage.service';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { categoryIcon } from '@shared/ui/category-visuals';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { IconComponent, IconName } from '@shared/ui/icon/icon.component';
import { ProductCardComponent } from '@shared/ui/product-card/product-card.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { TabsScrollerComponent } from '@shared/ui/tabs-scroller/tabs-scroller.component';

import { MenuLightboxComponent, MenuPageImage } from './menu-lightbox.component';

export type MenuView = 'cards' | 'original';

const MENU_PAGES: MenuPageImage[] = Array.from({ length: 7 }, (_, i) => {
  const n = i + 1;
  return {
    n,
    src: `/assets/images/3amadamMenu${n}-960.webp`,
    srcset: [
      `/assets/images/3amadamMenu${n}-640.webp 640w`,
      `/assets/images/3amadamMenu${n}-960.webp 960w`,
      `/assets/images/3amadamMenu${n}-1330.webp 1330w`,
      `/assets/images/3amadamMenu${n}-1992.webp 1992w`,
    ].join(', '),
  };
});

@Component({
  selector: 'app-menu-page',
  imports: [
    TabsScrollerComponent,
    ProductCardComponent,
    EmptyStateComponent,
    SkeletonComponent,
    DecorSceneComponent,
    IconComponent,
    RevealDirective,
    MenuLightboxComponent,
  ],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly menu = inject(MenuService);
  readonly pages = MENU_PAGES;

  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);
  private readonly destroyRef = inject(DestroyRef);

  readonly search = signal('');
  readonly activeCategoryId = signal('');
  readonly view = signal<MenuView>(this.readInitialView());
  readonly lightboxOpen = signal(false);
  readonly lightboxIndex = signal(0);

  readonly tabs = computed(() =>
    this.menu.categories().map((c) => ({
      id: c.id,
      label: c.name,
      icon: categoryIcon(c.id) as IconName,
    })),
  );

  readonly filteredProducts = computed(() => {
    const q = this.search().trim();
    return this.menu.products().filter((p) => !q || p.name.includes(q));
  });

  readonly grouped = computed(() => {
    const map = new Map<string, Product[]>();
    for (const p of this.filteredProducts()) {
      const list = map.get(p.categoryId) ?? [];
      list.push(p);
      map.set(p.categoryId, list);
    }
    return this.menu
      .categories()
      .filter((c) => map.has(c.id))
      .map((c) => ({ category: c, products: map.get(c.id) ?? [], icon: categoryIcon(c.id) }));
  });

  ngOnInit(): void {
    this.seo.setPage({
      title: this.ui.nav.menu,
      description: 'منيو عم آدم الكامل',
      path: '/menu',
    });

    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const v = params.get('view');
      if (v === 'original' || v === 'cards') {
        this.setView(v, false);
      }
    });

    void this.menu.load().then(() => {
      const slug = this.route.snapshot.paramMap.get('category');
      if (slug) {
        const cat = this.menu.getCategoryBySlug(slug);
        if (cat) {
          this.activeCategoryId.set(cat.id);
          requestAnimationFrame(() => this.scrollToCategory(cat.id, false));
          return;
        }
      }
      if (this.menu.categories()[0]) {
        this.activeCategoryId.set(this.menu.categories()[0].id);
      }
    });
  }

  constructor() {
    afterNextRender(() => {
      if (!this.storage.isBrowser || !('IntersectionObserver' in window)) {
        return;
      }
      const ratios = new Map<string, number>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            ratios.set(e.target.id.replace(/^cat-/, ''), e.intersectionRatio);
          }
          let bestId = this.activeCategoryId();
          let best = 0;
          for (const [id, ratio] of ratios) {
            if (ratio > best) {
              best = ratio;
              bestId = id;
            }
          }
          if (best > 0.05 && bestId !== this.activeCategoryId()) {
            this.activeCategoryId.set(bestId);
          }
        },
        { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
      );
      const observe = () => {
        document.querySelectorAll<HTMLElement>('.cat-section').forEach((el) => io.observe(el));
      };
      observe();
      const mo = new MutationObserver(observe);
      mo.observe(document.querySelector('.menu-page__inner') ?? document.body, {
        childList: true,
        subtree: true,
      });
      this.destroyRef.onDestroy(() => {
        io.disconnect();
        mo.disconnect();
      });
    });
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  setView(view: MenuView, syncUrl = true): void {
    this.view.set(view);
    this.storage.setItem(STORAGE_KEYS.menuView, view);
    if (syncUrl) {
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: view === 'cards' ? {} : { view },
        queryParamsHandling: view === 'cards' ? '' : 'merge',
        replaceUrl: true,
      });
    }
  }

  scrollToCategory(id: string, smooth = true): void {
    this.activeCategoryId.set(id);
    document
      .getElementById(`cat-${id}`)
      ?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    this.lightboxOpen.set(true);
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
  }

  orderFromCards(): void {
    this.closeLightbox();
    this.setView('cards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private readInitialView(): MenuView {
    const fromUrl = this.route.snapshot.queryParamMap.get('view');
    if (fromUrl === 'original' || fromUrl === 'cards') {
      return fromUrl;
    }
    const stored = this.storage.getItem(STORAGE_KEYS.menuView);
    return stored === 'original' ? 'original' : 'cards';
  }
}
