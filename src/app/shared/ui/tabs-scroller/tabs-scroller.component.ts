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

export interface TabItem {
  id: string;
  label: string;
}

/** Horizontally scrolling pill tabs; keeps the active tab centred and slides a gold indicator to it. */
@Component({
  selector: 'app-tabs-scroller',
  template: `
    <div class="tabs" role="tablist" #list>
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
  `,
  styles: `
    :host {
      display: block;
    }
    .tabs {
      position: relative;
      display: flex;
      gap: var(--space-2);
      overflow-x: auto;
      padding-block: var(--space-2);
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
    }
    .tabs__indicator.is-ready {
      opacity: 1;
      transition:
        transform var(--duration-md) var(--ease-out),
        width var(--duration-md) var(--ease-out);
    }
    .tabs__tab {
      position: relative;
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
      .tabs__indicator.is-ready {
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

  constructor() {
    afterRenderEffect(() => {
      const id = this.activeId();
      this.tabs();
      const list = this.list().nativeElement;
      const tab = list.querySelector<HTMLElement>(`[data-tab="${id}"]`);
      if (!tab) {
        this.indicator.set({ x: 0, w: 0 });
        return;
      }
      // offsetLeft is relative to the list's padding box regardless of direction.
      this.indicator.set({ x: tab.offsetLeft, w: tab.offsetWidth });
      const listRect = list.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      const delta = tabRect.left + tabRect.width / 2 - (listRect.left + listRect.width / 2);
      if (Math.abs(delta) > 4) {
        list.scrollBy({ left: delta, behavior: 'smooth' });
      }
    });
  }
}
