import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

/**
 * The brand emblem "boiling": short shake bursts and rising steam wisps.
 * Pure CSS/SVG (no GIF). Pauses when the tab is hidden or the mark is off-screen.
 */
@Component({
  selector: 'app-logo-mark',
  host: {
    '[class.is-animated]': 'animated()',
    '[class.is-paused]': 'paused()',
    '[style.--mark-size.px]': 'size()',
  },
  template: `
    <span class="mark-wrap">
      @if (steam()) {
        <svg class="steam" viewBox="0 0 48 22" aria-hidden="true" focusable="false">
          <path class="wisp wisp--1" d="M14 21c-3-3 3-5 0-8s3-5 0-8" />
          <path class="wisp wisp--2" d="M24 21c-3-3 3-5 0-9s3-5 0-9" />
          <path class="wisp wisp--3" d="M34 21c-3-3 3-5 0-8s3-5 0-8" />
        </svg>
      }
      <img
        class="lm-mark"
        src="/assets/brand/3amadamLogoMark-128.webp"
        srcset="
          /assets/brand/3amadamLogoMark-128.webp 128w,
          /assets/brand/3amadamLogoMark-256.webp 256w,
          /assets/brand/3amadamLogoMark-512.webp 512w
        "
        [attr.sizes]="size() + 'px'"
        [width]="size()"
        [height]="height()"
        [attr.alt]="alt() ?? ui.brand"
        decoding="async"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="eager() ? 'high' : null"
      />
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      --steam-color: #fff3c4;
    }
    .mark-wrap {
      position: relative;
      display: inline-block;
      width: var(--mark-size);
      transition: width var(--duration-md) var(--ease-standard);
    }
    .lm-mark {
      display: block;
      width: 100%;
      height: auto;
      transform-origin: 50% 90%;
      transition: filter var(--duration-md) var(--ease-standard);
    }
    .steam {
      position: absolute;
      inset-inline: 10%;
      bottom: 88%;
      width: 80%;
      height: auto;
      max-height: 18px;
      overflow: visible;
      color: var(--steam-color);
      pointer-events: none;
    }
    .wisp {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
      stroke-linecap: round;
      opacity: 0.25;
      transform-box: fill-box;
      transform-origin: 50% 100%;
    }

    :host(.is-animated) .lm-mark {
      animation: pot-shake 6s ease-in-out infinite;
    }
    :host(.is-animated) .wisp {
      opacity: 0;
      animation: steam-rise 2.4s ease-out infinite;
    }
    :host(.is-animated) .wisp--2 {
      animation-delay: 0.8s;
    }
    :host(.is-animated) .wisp--3 {
      animation-delay: 1.6s;
    }

    :host(.is-animated:hover) .lm-mark,
    :host-context(.logo-hover-scope:hover) .lm-mark,
    :host-context(.logo-hover-scope:focus-visible) .lm-mark {
      animation: pot-shake-strong 0.6s ease-in-out infinite;
      filter: drop-shadow(0 0 10px rgba(240, 167, 27, 0.65));
    }
    :host(.is-animated:hover) .wisp,
    :host-context(.logo-hover-scope:hover) .wisp,
    :host-context(.logo-hover-scope:focus-visible) .wisp {
      animation-duration: 1.2s;
    }

    :host(.is-paused) .lm-mark,
    :host(.is-paused) .wisp {
      animation-play-state: paused;
    }

    @media (prefers-reduced-motion: reduce) {
      :host(.is-animated) .lm-mark,
      :host(.is-animated) .wisp {
        animation: none !important;
      }
      :host .wisp {
        opacity: 0.3 !important;
        transform: none !important;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoMarkComponent {
  readonly ui = UI_TEXT;
  size = input(48);
  animated = input(false);
  steam = input(true);
  eager = input(false);
  alt = input<string | null>(null);

  readonly height = computed(() => Math.round((this.size() * 132) / 128));
  readonly paused = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let hidden = document.hidden;
      let offscreen = false;
      const sync = () => this.paused.set(hidden || offscreen);

      const onVisibility = () => {
        hidden = document.hidden;
        sync();
      };
      document.addEventListener('visibilitychange', onVisibility);

      let io: IntersectionObserver | null = null;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(([entry]) => {
          offscreen = !entry.isIntersecting;
          sync();
        });
        io.observe(this.host.nativeElement);
      }
      sync();

      destroyRef.onDestroy(() => {
        document.removeEventListener('visibilitychange', onVisibility);
        io?.disconnect();
      });
    });
  }
}
