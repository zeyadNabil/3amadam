import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { UI_TEXT } from '@core/constants/ui-text';

/**
 * Static brand image.
 * - `mark`: round emblem only (header, loader, footer, small spots). Ratio 128:132.
 * - `full`: the pot logo, only for large placements (hero, about). Ratio 640:771.
 */
@Component({
  selector: 'app-logo',
  template: `
    @if (variant() === 'mark') {
      <img
        class="logo logo--mark"
        src="/assets/brand/3amadamLogoMark-128.webp"
        srcset="
          /assets/brand/3amadamLogoMark-128.webp 128w,
          /assets/brand/3amadamLogoMark-256.webp 256w,
          /assets/brand/3amadamLogoMark-512.webp 512w
        "
        [attr.sizes]="size() + 'px'"
        [width]="size()"
        [height]="markHeight()"
        [style.width.px]="size()"
        [alt]="ui.brand"
        decoding="async"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
      />
    } @else {
      <img
        class="logo logo--full"
        src="/assets/brand/3amadamLogo-640.webp"
        srcset="
          /assets/brand/3amadamLogo-640.webp 640w,
          /assets/brand/3amadamLogo-960.webp 960w,
          /assets/brand/3amadamLogo-1330.webp 1330w,
          /assets/brand/3amadamLogo-1992.webp 1992w
        "
        [attr.sizes]="'(max-width: 480px) 70vw, ' + size() + 'px'"
        [width]="size()"
        [height]="fullHeight()"
        [style.width]="fluid() ? '100%' : 'min(' + size() + 'px, 70vw)'"
        [alt]="ui.brand"
        decoding="async"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="eager() ? 'high' : null"
      />
    }
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .logo {
      height: auto;
      max-width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  readonly ui = UI_TEXT;
  variant = input<'mark' | 'full'>('mark');
  size = input(48);
  eager = input(false);
  /** Fill the parent's width instead of using `size` (the parent sets the width). */
  fluid = input(false);

  readonly markHeight = computed(() => Math.round((this.size() * 132) / 128));
  readonly fullHeight = computed(() => Math.round((this.size() * 771) / 640));
}
