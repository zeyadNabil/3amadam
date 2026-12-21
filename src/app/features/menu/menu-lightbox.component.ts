import { A11yModule } from '@angular/cdk/a11y';
import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';
import { MenuPage, menuPageSrc } from '@core/data/menu-pages.data';
import { currentLang } from '@core/i18n/language';
import { IconComponent } from '@shared/ui/icon/icon.component';

const MAX_SCALE = 4;
const SWIPE_PX = 60;

/** Full-screen viewer for the original printed menu: swipe, pinch / wheel zoom, pan and keys. */
@Component({
  selector: 'app-menu-lightbox',
  imports: [A11yModule, IconComponent],
  templateUrl: './menu-lightbox.component.html',
  styleUrl: './menu-lightbox.component.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuLightboxComponent implements OnInit, OnDestroy {
  pages = input.required<readonly MenuPage[]>();
  index = model.required<number>();
  closed = output<void>();
  orderFromCards = output<void>();

  readonly ui = UI_TEXT;
  private readonly doc = inject(DOCUMENT);

  readonly scale = signal(1);
  readonly x = signal(0);
  readonly y = signal(0);
  readonly dragging = signal(false);
  /** Direction of the last page change, used for the slide-in animation. */
  readonly dir = signal<'next' | 'prev'>('next');

  readonly page = computed(() => this.pages()[this.index()]);
  /** Zoom view only ever uses the large files: 1992 by default, -full on large screens. */
  readonly src = computed(() => menuPageSrc(this.page(), 1992));
  readonly srcset = computed(
    () => `${menuPageSrc(this.page(), 1992)} 1992w, ${menuPageSrc(this.page(), 'full')} 2657w`,
  );
  readonly transform = computed(
    () => `translate3d(${this.x()}px, ${this.y()}px, 0) scale(${this.scale()})`,
  );

  private readonly pointers = new Map<number, { x: number; y: number }>();
  private start = { x: 0, y: 0, tx: 0, ty: 0, dist: 0, scale: 1 };
  private lastTap = 0;
  private prevOverflow = '';

  ngOnInit(): void {
    this.prevOverflow = this.doc.body.style.overflow;
    this.doc.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    this.doc.body.style.overflow = this.prevOverflow;
  }

  next(): void {
    const count = this.pages().length;
    this.dir.set('next');
    this.index.update((i) => (i + 1) % count);
    this.resetZoom();
  }

  prev(): void {
    const count = this.pages().length;
    this.dir.set('prev');
    this.index.update((i) => (i - 1 + count) % count);
    this.resetZoom();
  }

  zoomBy(factor: number): void {
    this.setScale(this.scale() * factor);
  }

  resetZoom(): void {
    this.scale.set(1);
    this.x.set(0);
    this.y.set(0);
  }

  onKey(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        this.closed.emit();
        break;
      // The following page sits on the inline-end side: left in RTL, right in LTR.
      case 'ArrowLeft':
        if (currentLang() === 'en') {
          this.prev();
        } else {
          this.next();
        }
        break;
      case 'ArrowRight':
        if (currentLang() === 'en') {
          this.next();
        } else {
          this.prev();
        }
        break;
      case '+':
      case '=':
        this.zoomBy(1.5);
        break;
      case '-':
        this.zoomBy(1 / 1.5);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  onWheel(event: WheelEvent): void {
    event.preventDefault();
    this.setScale(this.scale() * (event.deltaY < 0 ? 1.15 : 1 / 1.15));
  }

  onPointerDown(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.dragging.set(true);
    this.start = {
      x: event.clientX,
      y: event.clientY,
      tx: this.x(),
      ty: this.y(),
      dist: this.pinchDistance(),
      scale: this.scale(),
    };
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.pointers.has(event.pointerId)) {
      return;
    }
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size >= 2) {
      const dist = this.pinchDistance();
      if (this.start.dist > 0) {
        this.setScale((this.start.scale * dist) / this.start.dist);
      } else {
        this.start.dist = dist;
        this.start.scale = this.scale();
      }
      return;
    }
    const dx = event.clientX - this.start.x;
    const dy = event.clientY - this.start.y;
    if (this.scale() > 1) {
      this.x.set(this.start.tx + dx);
      this.y.set(this.start.ty + dy);
    } else {
      this.x.set(dx);
    }
  }

  onPointerUp(event: PointerEvent): void {
    this.pointers.delete(event.pointerId);
    if (this.pointers.size > 0) {
      this.start.dist = 0;
      return;
    }
    this.dragging.set(false);
    const dx = event.clientX - this.start.x;
    const dy = event.clientY - this.start.y;
    const isTap = Math.abs(dx) < 6 && Math.abs(dy) < 6;

    if (isTap) {
      const now = Date.now();
      if (now - this.lastTap < 300) {
        if (this.scale() > 1) {
          this.resetZoom();
        } else {
          this.setScale(2.2);
        }
        this.lastTap = 0;
      } else {
        this.lastTap = now;
      }
    }

    if (this.scale() <= 1) {
      // RTL: dragging the page to the right reveals the next one; LTR: to the left.
      const towardNext = currentLang() === 'en' ? -dx : dx;
      if (towardNext > SWIPE_PX) {
        this.next();
      } else if (towardNext < -SWIPE_PX) {
        this.prev();
      }
      this.x.set(0);
      this.y.set(0);
    }
  }

  private setScale(value: number): void {
    const s = Math.min(MAX_SCALE, Math.max(1, value));
    this.scale.set(s);
    if (s === 1) {
      this.x.set(0);
      this.y.set(0);
    }
  }

  private pinchDistance(): number {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) {
      return 0;
    }
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
}
