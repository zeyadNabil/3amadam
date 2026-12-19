import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

import { MotionService } from '@shared/motion/motion.service';
import { IconComponent } from '@shared/ui/icon/icon.component';

type SwiperInstance = import('swiper').Swiper;

/**
 * Touch carousel (Swiper, lazy loaded, RTL aware). Project children with class "swiper-slide".
 */
@Component({
  selector: 'app-carousel',
  imports: [IconComponent],
  template: `
    <div class="carousel">
      <div #root class="swiper" [attr.aria-label]="label()" role="region" aria-roledescription="carousel">
        <div class="swiper-wrapper">
          <ng-content />
        </div>
      </div>
      @if (controls()) {
        <div class="carousel__nav">
          <button
            type="button"
            class="carousel__btn"
            [attr.aria-label]="ui.common.previous"
            [disabled]="atStart()"
            (click)="swiper?.slidePrev()"
          >
            <app-icon name="chevron-right" [size]="18" />
          </button>
          <button
            type="button"
            class="carousel__btn"
            [attr.aria-label]="ui.common.next"
            [disabled]="atEnd()"
            (click)="swiper?.slideNext()"
          >
            <app-icon name="chevron-left" [size]="18" />
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .carousel {
      position: relative;
    }
    .swiper {
      padding-block: var(--space-2) var(--space-4);
      margin-block: calc(-1 * var(--space-2));
    }
    .carousel__nav {
      display: none;
      justify-content: flex-end;
      gap: var(--space-2);
      margin-block-start: var(--space-3);
    }
    .carousel__btn {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      padding: 0;
      border-radius: 50%;
      border: 1px solid var(--color-gold-700);
      background: var(--color-black-800);
      color: var(--color-gold-300);
      cursor: pointer;
      transition: transform var(--duration-xs) var(--ease-spring), opacity var(--duration-sm);
    }
    .carousel__btn:hover:not(:disabled) {
      transform: scale(1.08);
    }
    .carousel__btn:disabled {
      opacity: 0.35;
      cursor: default;
    }
    @media (min-width: 768px) {
      .carousel__nav {
        display: flex;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselComponent {
  readonly ui = UI_TEXT;
  label = input('');
  controls = input(true);
  /** Space between slides in px. */
  gap = input(16);
  loop = input(false);
  autoplayMs = input(0);

  readonly atStart = signal(true);
  readonly atEnd = signal(false);

  swiper: SwiperInstance | null = null;
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly motion = inject(MotionService);

  constructor() {
    const destroyRef = inject(DestroyRef);
    let destroyed = false;
    afterNextRender(() => {
      void Promise.all([import('swiper'), import('swiper/modules')]).then(([core, mods]) => {
        if (destroyed) {
          return;
        }
        const modules = [mods.Keyboard, mods.A11y, mods.FreeMode];
        const autoplay = this.autoplayMs() > 0 && this.motion.enabled;
        if (autoplay) {
          modules.push(mods.Autoplay);
        }
        this.swiper = new core.Swiper(this.root().nativeElement, {
          modules,
          slidesPerView: 'auto',
          spaceBetween: this.gap(),
          loop: this.loop(),
          speed: this.motion.enabled ? 450 : 0,
          freeMode: { enabled: true, sticky: true, momentumRatio: 0.6 },
          keyboard: { enabled: true, onlyInViewport: true },
          a11y: { enabled: true, prevSlideMessage: UI_TEXT.common.previous, nextSlideMessage: UI_TEXT.common.next },
          grabCursor: true,
          observer: true,
          observeSlideChildren: true,
          watchSlidesProgress: true,
          ...(autoplay
            ? { autoplay: { delay: this.autoplayMs(), pauseOnMouseEnter: true, disableOnInteraction: true } }
            : {}),
          on: {
            init: (s) => this.sync(s),
            slideChange: (s) => this.sync(s),
            reachEnd: (s) => this.sync(s),
            reachBeginning: (s) => this.sync(s),
            fromEdge: (s) => this.sync(s),
            resize: (s) => this.sync(s),
          },
        });
      });
    });
    destroyRef.onDestroy(() => {
      destroyed = true;
      this.swiper?.destroy(true, false);
      this.swiper = null;
    });
  }

  private sync(s: SwiperInstance): void {
    this.atStart.set(s.isBeginning);
    this.atEnd.set(s.isEnd);
  }
}
