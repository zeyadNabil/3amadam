import { A11yModule } from '@angular/cdk/a11y';
import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  OnInit,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';
import { currentLang } from '@core/i18n/language';
import { shareSite } from '@core/utils/share.util';
import { IconComponent } from '@shared/ui/icon/icon.component';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2.5;
const HI_RES_FROM = 1.5;
const BUTTON_STEP = 1.4;
const DOUBLE_TAP_MS = 300;
const TAP_SLOP_PX = 8;
/** Widest the picture is laid out at 1x (fit-to-width on phones, readable column on desktop). */
const MAX_FIT_WIDTH = 1000;

interface Point {
  x: number;
  y: number;
}

/** One page of a multi-page viewer (e.g. the flyer cover and the full menu). */
export interface ViewerPage {
  src: string;
  hiResSrc?: string | null;
  width: number;
  height: number;
  /** Title shown in the bar and used as alt text. */
  label: string;
  /** Short name on the page switcher. */
  tab: string;
}

/** Horizontal swipe (px) that turns the page while the picture is not zoomed. */
const SWIPE_PX = 70;

/**
 * Full-screen zoomable image: pinch / drag on touch, wheel / buttons / drag with a mouse,
 * double-tap toggles 1x ↔ 2.5x. Starts fit-to-width; swaps to `hiResSrc` once zoomed past 1.5x.
 */
@Component({
  selector: 'app-zoom-viewer',
  imports: [A11yModule, IconComponent],
  templateUrl: './zoom-viewer.component.html',
  styleUrl: './zoom-viewer.component.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ZoomViewerComponent implements OnInit, OnDestroy {
  src = input.required<string>();
  hiResSrc = input<string | null>(null);
  width = input.required<number>();
  height = input.required<number>();
  /** Title, dialog label and alt text. */
  label = input.required<string>();
  downloadHref = input<string | null>(null);
  shareable = input(false);
  /** Optional extra pages. When two or more are given they replace `src` and a page switcher shows. */
  pages = input<ViewerPage[]>([]);
  startPage = input(0);
  /**
   * With pages: after this many ms on the first page, turn to the next one by itself.
   * Cancelled as soon as the visitor touches, zooms, uses the keys or switches page.
   */
  autoAdvanceMs = input(0);
  closed = output<void>();

  readonly ui = UI_TEXT;
  readonly minScale = MIN_SCALE;
  readonly maxScale = MAX_SCALE;

  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');

  readonly scale = signal(1);
  readonly x = signal(0);
  readonly y = signal(0);
  readonly dragging = signal(false);
  private readonly stageSize = signal({ w: 0, h: 0 });
  /** Sticky: once the large file is requested, keep it to avoid swapping back and forth. */
  private readonly hiRes = signal(false);

  /** Laid-out size of the picture at 1x. */
  readonly page = signal(0);
  /** 1 = turning forward, -1 = back; drives the direction of the page transition. */
  readonly dir = signal(1);
  /** False until the first page turn, so the first page does not animate in by itself. */
  readonly turned = signal(false);
  readonly multi = computed(() => this.pages().length > 1);
  /** The page on screen: from `pages` when given, otherwise the single image inputs. */
  readonly current = computed<ViewerPage>(
    () =>
      (this.multi() ? this.pages()[this.page()] : undefined) ?? {
        src: this.src(),
        hiResSrc: this.hiResSrc(),
        width: this.width(),
        height: this.height(),
        label: this.label(),
        tab: this.label(),
      },
  );
  readonly fit = computed(() => {
    const { w } = this.stageSize();
    const fitW = Math.max(0, Math.min(w, MAX_FIT_WIDTH));
    const { width, height } = this.current();
    return { w: fitW, h: (fitW * height) / width };
  });
  readonly currentSrc = computed(() => {
    const { src, hiResSrc } = this.current();
    return (this.hiRes() && hiResSrc) || src;
  });
  readonly percent = computed(() => Math.round(this.scale() * 100));
  readonly transform = computed(
    () => `translate(-50%, -50%) translate3d(${this.x()}px, ${this.y()}px, 0) scale(${this.scale()})`,
  );

  private readonly pointers = new Map<number, Point>();
  private gesture = { scale: 1, x: 0, y: 0, dist: 0, mid: { x: 0, y: 0 }, start: { x: 0, y: 0 } };
  private moved = false;
  private lastTap = { t: 0, x: 0, y: 0 };
  private prevOverflow = '';
  private autoTimer: ReturnType<typeof setTimeout> | null = null;
  private autoArmed = false;

  constructor() {
    afterNextRender(() => {
      const el = this.stage().nativeElement;
      const measure = () => {
        this.stageSize.set({ w: el.clientWidth, h: el.clientHeight });
        this.applyClamp();
      };
      measure();
      this.reset();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      this.destroyRef.onDestroy(() => ro.disconnect());
    });
  }

  ngOnInit(): void {
    if (this.multi()) {
      this.page.set(Math.min(Math.max(0, this.startPage()), this.pages().length - 1));
    }
    this.prevOverflow = this.doc.body.style.overflow;
    this.doc.body.style.overflow = 'hidden';

    // The wait starts once the first picture is on screen (see onImageLoaded).
    this.autoArmed = this.multi() && this.page() === 0 && this.autoAdvanceMs() > 0;
  }

  /** First page painted: now wait `autoAdvanceMs`, then turn to the next page by itself. */
  onImageLoaded(): void {
    if (!this.autoArmed) {
      return;
    }
    this.autoArmed = false;
    this.autoTimer = setTimeout(() => {
      this.autoTimer = null;
      this.setPage(1);
    }, this.autoAdvanceMs());
  }

  ngOnDestroy(): void {
    this.doc.body.style.overflow = this.prevOverflow;
    this.cancelAuto();
  }

  private cancelAuto(): void {
    this.autoArmed = false;
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
  }

  zoomIn(): void {
    this.cancelAuto();
    this.zoomAt(this.scale() * BUTTON_STEP, { x: 0, y: 0 });
  }

  zoomOut(): void {
    this.zoomAt(this.scale() / BUTTON_STEP, { x: 0, y: 0 });
  }

  reset(): void {
    this.scale.set(1);
    this.x.set(0);
    this.y.set(this.topY());
  }

  share(): void {
    void shareSite(this.label());
  }

  /** Manual page change (buttons, swipe, keys): also stops the automatic turn. */
  goTo(index: number): void {
    this.cancelAuto();
    this.setPage(index);
  }

  private setPage(index: number): void {
    const last = this.pages().length - 1;
    const next = Math.min(Math.max(0, index), last);
    if (!this.multi() || next === this.page()) {
      return;
    }
    // Right to left reading: forward pages arrive from the left (dir 1), going back from the right.
    // (In English / LTR the whole motion is mirrored.)
    const forward = next > this.page() ? 1 : -1;
    this.dir.set(currentLang() === 'ar' ? forward : -forward);
    this.turned.set(true);
    this.page.set(next);
    this.hiRes.set(false);
    this.reset();
  }

  /** «التالية» follows the reading direction (right to left). */
  nextPage(): void {
    this.goTo(this.page() + 1);
  }

  /** Arrow keys: side +1 = the left arrow, -1 = the right arrow; which one is 
ext depends on the reading direction. */
  private step(side: 1 | -1): void {
    const forward = currentLang() === 'ar' ? side === 1 : side === -1;
    if (forward) {
      this.nextPage();
    } else {
      this.prevPage();
    }
  }

  prevPage(): void {
    this.goTo(this.page() - 1);
  }

  onKey(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
      this.cancelAuto();
    }
    switch (event.key) {
      case 'Escape':
        this.closed.emit();
        break;
      case '+':
      case '=':
        this.zoomIn();
        break;
      case '-':
        this.zoomOut();
        break;
      case '0':
        this.reset();
        break;
      case 'ArrowLeft':
        this.step(1);
        break;
      case 'ArrowRight':
        this.step(-1);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  onWheel(event: WheelEvent): void {
    event.preventDefault();
    this.cancelAuto();
    const factor = Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0015));
    this.zoomAt(this.scale() * factor, this.toStage(event.clientX, event.clientY));
  }

  onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    this.cancelAuto();
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.pointers.set(event.pointerId, this.toStage(event.clientX, event.clientY));
    if (this.pointers.size === 1) {
      this.moved = false;
    }
    this.dragging.set(true);
    this.beginGesture();
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.pointers.has(event.pointerId)) {
      return;
    }
    this.pointers.set(event.pointerId, this.toStage(event.clientX, event.clientY));
    const pts = [...this.pointers.values()];
    const g = this.gesture;

    if (pts.length >= 2) {
      this.moved = true;
      const mid = midpoint(pts[0], pts[1]);
      const dist = distance(pts[0], pts[1]);
      const s = clampScale((g.scale * dist) / (g.dist || dist));
      // Keep the content under the starting midpoint under the fingers.
      const k = s / g.scale;
      this.scale.set(s);
      this.x.set(mid.x - (g.mid.x - g.x) * k);
      this.y.set(mid.y - (g.mid.y - g.y) * k);
      this.afterScale();
      return;
    }

    const dx = pts[0].x - g.start.x;
    const dy = pts[0].y - g.start.y;
    if (Math.abs(dx) > TAP_SLOP_PX || Math.abs(dy) > TAP_SLOP_PX) {
      this.moved = true;
    }
    this.x.set(g.x + dx);
    this.y.set(g.y + dy);
    this.applyClamp();
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.pointers.has(event.pointerId)) {
      return;
    }
    const point = this.pointers.get(event.pointerId)!;
    this.pointers.delete(event.pointerId);
    if (this.pointers.size > 0) {
      // One finger lifted from a pinch: continue as a pan from here.
      this.beginGesture();
      return;
    }
    this.dragging.set(false);
    if (!this.moved && event.type === 'pointerup') {
      this.onTap(point);
    } else if (this.moved && event.type === 'pointerup' && this.multi() && this.scale() <= 1.01) {
      this.onSwipe(point);
    }
  }

  /** Swipe right = next page (RTL: pages turn from the left edge towards the right). */
  private onSwipe(point: Point): void {
    const dx = point.x - this.gesture.start.x;
    const dy = point.y - this.gesture.start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.8) {
      return;
    }
    // RTL: swipe right = next. LTR: swipe left = next.
    if (dx > 0 === (currentLang() === 'ar')) {
      this.nextPage();
    } else {
      this.prevPage();
    }
  }

  private onTap(point: Point): void {
    const now = Date.now();
    const near =
      Math.abs(point.x - this.lastTap.x) < 30 && Math.abs(point.y - this.lastTap.y) < 30;
    if (now - this.lastTap.t < DOUBLE_TAP_MS && near) {
      this.lastTap.t = 0;
      if (this.scale() > 1.01) {
        this.reset();
      } else {
        this.zoomAt(DOUBLE_TAP_SCALE, point);
      }
      return;
    }
    this.lastTap = { t: now, x: point.x, y: point.y };
  }

  private beginGesture(): void {
    const pts = [...this.pointers.values()];
    this.gesture = {
      scale: this.scale(),
      x: this.x(),
      y: this.y(),
      dist: pts.length >= 2 ? distance(pts[0], pts[1]) : 0,
      mid: pts.length >= 2 ? midpoint(pts[0], pts[1]) : pts[0],
      start: pts[0],
    };
  }

  /** Zoom to `target`, keeping `focus` (stage coords, origin at centre) fixed on screen. */
  private zoomAt(target: number, focus: Point): void {
    const s0 = this.scale();
    const s = clampScale(target);
    const k = s / s0;
    this.scale.set(s);
    this.x.set(focus.x - (focus.x - this.x()) * k);
    this.y.set(focus.y - (focus.y - this.y()) * k);
    this.afterScale();
  }

  private afterScale(): void {
    if (this.scale() > HI_RES_FROM) {
      this.hiRes.set(true);
    }
    this.applyClamp();
  }

  /** Never let the picture leave a gap on a side it overflows; centre it on a side it fits. */
  private applyClamp(): void {
    const { w, h } = this.stageSize();
    const fit = this.fit();
    const s = this.scale();
    const maxX = Math.max(0, (fit.w * s - w) / 2);
    const maxY = Math.max(0, (fit.h * s - h) / 2);
    this.x.set(Math.min(maxX, Math.max(-maxX, this.x())));
    this.y.set(Math.min(maxY, Math.max(-maxY, this.y())));
  }

  /** At 1x a picture taller than the stage (desktop fit-to-width) starts at its top edge. */
  private topY(): number {
    return Math.max(0, (this.fit().h - this.stageSize().h) / 2);
  }

  private toStage(clientX: number, clientY: number): Point {
    const r = this.stage().nativeElement.getBoundingClientRect();
    return { x: clientX - r.left - r.width / 2, y: clientY - r.top - r.height / 2 };
  }
}

function clampScale(s: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
