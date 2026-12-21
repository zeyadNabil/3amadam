import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { FULL_LOGO, brandLogo } from '@core/config/brand-logo';
import { UI_TEXT } from '@core/constants/ui-text';
import { currentLang } from '@core/i18n/language';

/**
 * Static brand image.
 * - `mark`: the emblem for the active language (header, loader, footer, small spots).
 *   `size` is the Arabic emblem's width; other languages keep its height.
 * - `full`: the pot logo, only for large placements (hero, about). Ratio 640:771.
 */
@Component({
  selector: 'app-logo',
  template: `
    @if (variant() === 'mark') {
      <img
        class="logo logo--mark"
        [src]="mark().src"
        [attr.srcset]="mark().srcset"
        [attr.sizes]="markWidth() + 'px'"
        [width]="mark().width"
        [height]="mark().height"
        [style.width.px]="markWidth()"
        [alt]="ui.brand"
        decoding="async"
        [attr.loading]="eager() ? 'eager' : 'lazy'"
      />
    } @else {
      <img
        class="logo logo--full"
        [src]="full.src"
        [attr.srcset]="full.srcset"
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
  readonly full = FULL_LOGO;
  variant = input<'mark' | 'full'>('mark');
  size = input(48);
  eager = input(false);
  /** Fill the parent's width instead of using `size` (the parent sets the width). */
  fluid = input(false);

  readonly mark = computed(() => brandLogo(currentLang(), 'bar'));
  readonly markWidth = computed(() => {
    const ar = brandLogo('ar', 'bar');
    const img = this.mark();
    return Math.round(((this.size() * ar.height) / ar.width) * (img.width / img.height));
  });
  readonly fullHeight = computed(() => Math.round((this.size() * FULL_LOGO.height) / FULL_LOGO.width));
}
