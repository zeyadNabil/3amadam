import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { IconComponent } from '@shared/ui/icon/icon.component';

export interface TabItem {
  id: string;
  label: string;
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
        aria-label="السابق"
        [disabled]="!canPrev()"
        (click)="slide(-1)"
      >
        <app-icon name="chevron-right" [size]="18" />
      </button>

      <div class="tabs" role="tablist" #list (scroll)="onScroll()">
        <span
          class="tabs__indicator"
          aria-hidden="true"
          [style.transform]="'translateX(' + indicator().x + 'px)'"
          [style.width.px]="indicator().w"
          [class.is-ready]="indicator().w > 0"
        ></span>
        @for (tab of tabs(); track tab.id) {
          <button
            type="button"
            role="tab"
            class="tabs__tab"
            [attr.data-tab]="tab.id"
            [class.tabs__tab--active]="activeId() === tab.id"
            [attr.aria-selected]="activeId() === tab.id"
            (click)="tabChange.emit(tab.id)"
          >
            {{ tab.label }}
          </button>
        }
      </div>

      <button
        type="button"
        class="tabs-shell__nav tabs-shell__nav--next"
        aria-label="التالي"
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
    @media (prefers-reduced-motion: reduce) {
      .tabs,
      .tabs__indicator.is-ready {
        scroll-behavior: auto;
        transition: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsScrollerComponent {
  tabs = input.required<TabItem[]>();
  activeId = input.required<string>();
  tabChange = output<string>();

  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  readonly indicator = signal({ x: 0, w: 0 });
  readonly canPrev = signal(false);
  readonly canNext = signal(false);

  constructor() {
    afterRenderEffect(() => {
      const id = this.activeId();
      this.tabs();
      const list = this.list().nativeElement;
      const tab = list.querySelector<HTMLElement>(`[data-tab="${id}"]`);
      if (!tab) {
        this.indicator.set({ x: 0, w: 0 });
        this.updateNav();
        return;
      }
      this.indicator.set({ x: tab.offsetLeft, w: tab.offsetWidth });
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
