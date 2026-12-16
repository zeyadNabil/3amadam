import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { hasSinglePrice, Product } from '@core/models/product.model';
import { CartService } from '@core/services/cart.service';
import { MenuService } from '@core/services/menu.service';
import { SeoService } from '@core/services/seo.service';
import { ToastService } from '@shared/ui/toast/toast.service';
import { BadgeComponent } from '@shared/ui/badge/badge.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { TabsScrollerComponent } from '@shared/ui/tabs-scroller/tabs-scroller.component';

import { ProductSheetComponent } from './product-sheet.component';
import { ProductSheetService } from './product-sheet.service';

@Component({
  selector: 'app-menu-page',
  imports: [
    TabsScrollerComponent,
    CardComponent,
    PriceComponent,
    BadgeComponent,
    EmptyStateComponent,
    SkeletonComponent,
    DecorSceneComponent,
    ProductSheetComponent,
  ],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuPageComponent implements OnInit {
  readonly ui = UI_TEXT;
  readonly menu = inject(MenuService);
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly sheet = inject(ProductSheetService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  readonly search = signal('');
  readonly activeCategoryId = signal('');

  readonly tabs = computed(() =>
    this.menu.categories().map((c) => ({ id: c.id, label: c.name })),
  );

  readonly filteredProducts = computed(() => {
    const q = this.search().trim();
    const cat = this.activeCategoryId();
    return this.menu.products().filter((p) => {
      const inCat = !cat || p.categoryId === cat;
      const inSearch = !q || p.name.includes(q);
      return inCat && inSearch;
    });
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
      .map((c) => ({ category: c, products: map.get(c.id) ?? [] }));
  });

  ngOnInit(): void {
    this.seo.setPage({
      title: this.ui.nav.menu,
      description: 'منيو عم آدم الكامل',
      path: '/menu',
    });
    void this.menu.load().then(() => {
      const slug = this.route.snapshot.paramMap.get('category');
      if (slug) {
        const cat = this.menu.getCategoryBySlug(slug);
        if (cat) {
          this.activeCategoryId.set(cat.id);
        }
      } else if (this.menu.categories()[0]) {
        this.activeCategoryId.set(this.menu.categories()[0].id);
      }
    });
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  minPrice(product: Product): number {
    if (hasSinglePrice(product)) {
      return product.price;
    }
    return Math.min(...(product.variants?.map((v) => v.price) ?? [0]));
  }

  openProduct(product: Product): void {
    if (!product.isAvailable) {
      return;
    }
    if (hasSinglePrice(product) && !product.variants?.length) {
      this.cart.add({ product, quantity: 1 });
      this.toast.show('اتضاف للسلة');
      return;
    }
    this.sheet.open(product);
  }

  scrollToCategory(id: string): void {
    this.activeCategoryId.set(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}