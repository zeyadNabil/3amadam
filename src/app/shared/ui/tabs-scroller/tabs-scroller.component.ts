import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

import { IconComponent } from '@shared/ui/icon/icon.component';

export interface TabItem {
  id: string;
  label: string;
  /** Transparent picture shown above the label (turns the pills into small cards). */
  image?: { src: string; srcset: string };
}

/** Horizontally sliding pill tabs with swipe scroll + arrow controls. */
@Component({
  selector: 'app-tabs-scroller',
  imports: [IconComponent],
  template: `
    <div class="tabs-shell">
      <button
        type="button"
        class="tabs-shell__nav tabs-shell__nav--prev"
        [attr.aria-label]="ui.common.previous"
        [disabled]="!canPrev()"
        (click)="slide(-1)"
      >
        <app-icon name="chevron-right" [size]="18" />
      </button>

      <div class="tabs" [class.tabs--media]="hasImages()" role="tablist" #list (scroll)="onScroll()">
        <span
          class="tabs__indicator"
          aria-hidden="true"
          [style.transform]="'translateX(' + indicator().x + 'px)'"
          [style.width.px]="indicator().w"
          [style.height.px]="indicator().h || null"
          [class.is-ready]="indicator().w > 0"
        ></span>
        @for (tab of tabs(); track tab.id; let i = $index) {
          <button
            type="button"
            role="tab"
            class="tabs__tab"
            [attr.data-tab]="tab.id"
            [class.tabs__tab--active]="activeId() === tab.id"
            [attr.aria-selected]="activeId() === tab.id"
            [style.--i]="i"
            (click)="tabChange.emit(tab.id)"
          >
            @if (tab.image) {
              <img
                class="tabs__img"
                [src]="tab.image.src"
                [attr.srcset]="tab.image.srcset"
                sizes="56px"
                width="56"
                height="56"
                [attr.loading]="i < 6 ? 'eager' : 'lazy'"
                decoding="async"
                alt=""
              />
            }
            <span class="tabs__label">{{ tab.label }}</span>
          </button>
        }
      </div>

      <button
        type="button"
        class="tabs-shell__nav tabs-shell__nav--next"
        [attr.aria-label]="ui.common.next"
        [disabled]="!canNext()"
        (click)="slide(1)"
      >
        <app-icon name="chevron-left" [size]="18" />
      </button>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .tabs-shell {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--space-1);
    }
    .tabs-shell__nav {
      display: inline-grid;
      place-items: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      background: var(--color-surface);
      color: var(--color-gold-300);
      cursor: pointer;
      flex-shrink: 0;
    }
    .tabs-shell__nav:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .tabs {
      position: relative;
      display: flex;
      gap: var(--space-2);
      overflow-x: auto;
      overflow-y: hidden;
      padding-block: var(--space-2);
      scroll-snap-type: x proximity;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-x;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
    }
    .tabs::-webkit-scrollbar {
      display: none;
    }
    .tabs__indicator {
      position: absolute;
      top: var(--space-2);
      left: 0;
      height: 40px;
      border-radius: var(--radius-pill);
      background: var(--gradient-gold);
      box-shadow: 0 4px 16px rgba(240, 167, 27, 0.3);
      opacity: 0;
      pointer-events: none;
      z-index: 0;
    }
    .tabs__indicator.is-ready {
      opacity: 1;
      transition:
        transform var(--duration-md) var(--ease-out),
        width var(--duration-md) var(--ease-out);
    }
    .tabs__tab {
      position: relative;
      z-index: 1;
      flex: 0 0 auto;
      min-height: 40px;
      padding-inline: var(--space-4);
      border-radius: var(--radius-pill);
      border: 1px solid var(--color-border);
      background: var(--color-surface);
      color: var(--color-text-muted);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      white-space: nowrap;
      scroll-snap-align: start;
      pointer-events: auto;
      transition:
        color var(--duration-sm) var(--ease-standard),
        background-color var(--duration-sm) var(--ease-standard),
        border-color var(--duration-sm) var(--ease-standard);
    }
    .tabs__tab:hover {
      border-color: var(--color-gold-700);
      color: var(--color-text);
    }
    .tabs__tab--active,
    .tabs__tab--active:hover {
      border-color: transparent;
      background: transparent;
      color: var(--color-on-primary);
    }
    .tabs--media .tabs__tab {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      width: 96px;
      padding: var(--space-1) var(--space-1) 6px;
      border-radius: var(--radius-md);
      white-space: normal;
      animation: tab-in var(--duration-md) var(--ease-out) both;
      animation-delay: calc(var(--i, 0) * 40ms);
      transition:
        color var(--duration-sm) var(--ease-standard),
        border-color var(--duration-sm) var(--ease-standard),
        transform var(--duration-sm) var(--ease-out);
    }
    .tabs--media .tabs__tab:hover {
      transform: translateY(-2px);
    }
    .tabs--media .tabs__tab--active,
    .tabs--media .tabs__tab--active:hover {
      color: var(--color-gold-200);
    }
    .tabs--media .tabs__indicator {
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gold-500);
      background: color-mix(in srgb, var(--color-gold-500) 14%, var(--color-surface));
      box-shadow: var(--shadow-gold-glow);
    }
    .tabs__img {
      width: 56px;
      height: 56px;
      object-fit: contain;
      filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.45));
      pointer-events: none;
    }
    .tabs--media .tabs__label {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: 12px;
      line-height: 1.35;
      text-align: center;
    }
    @keyframes tab-in {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .tabs,
      .tabs__indicator.is-ready {
        scroll-behavior: auto;
        transition: none;
      }
      .tabs--media .tabs__tab {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsScrollerComponent {
  readonly ui = UI_TEXT;
  tabs = input.required<TabItem[]>();
  activeId = input.required<string>();
  tabChange = output<string>();

  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  readonly hasImages = computed(() => this.tabs().some((t) => !!t.image));
  readonly indicator = signal({ x: 0, w: 0, h: 0 });
  readonly canPrev = signal(false);
  readonly canNext = signal(false);

  constructor() {
    afterRenderEffect(() => {
      const id = this.activeId();
      this.tabs();
      const list = this.list().nativeElement;
      const tab = list.querySelector<HTMLElement>(`[data-tab="${id}"]`);
      if (!tab) {
        this.indicator.set({ x: 0, w: 0, h: 0 });
        this.updateNav();
        return;
      }
      this.indicator.set({ x: tab.offsetLeft, w: tab.offsetWidth, h: tab.offsetHeight });
      const listRect = list.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      const delta = tabRect.left + tabRect.width / 2 - (listRect.left + listRect.width / 2);
      if (Math.abs(delta) > 4) {
        list.scrollBy({ left: delta, behavior: 'smooth' });
      }
      this.updateNav();
    });
  }

  onScroll(): void {
    this.updateNav();
  }

  slide(direction: number): void {
    const list = this.list().nativeElement;
    const step = Math.max(160, Math.floor(list.clientWidth * 0.7));
    const delta = this.isRtl(list) ? -direction * step : direction * step;
    list.scrollBy({ left: delta, behavior: 'smooth' });
  }

  private updateNav(): void {
    const list = this.list().nativeElement;
    const tabs = list.querySelectorAll<HTMLElement>('.tabs__tab');
    if (tabs.length === 0 || list.scrollWidth <= list.clientWidth + 1) {
      this.canPrev.set(false);
      this.canNext.set(false);
      return;
    }

    const listRect = list.getBoundingClientRect();
    const first = tabs[0].getBoundingClientRect();
    const last = tabs[tabs.length - 1].getBoundingClientRect();
    const rtl = this.isRtl(list);

    if (rtl) {
      this.canPrev.set(first.right > listRect.right + 2);
      this.canNext.set(last.left < listRect.left - 2);
    } else {
      this.canPrev.set(first.left < listRect.left - 2);
      this.canNext.set(last.right > listRect.right + 2);
    }
  }

  private isRtl(el: HTMLElement): boolean {
    return getComputedStyle(el).direction === 'rtl';
  }
}
