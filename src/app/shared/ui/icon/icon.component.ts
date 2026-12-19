import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { currentLang } from '@core/i18n/language';

export type IconName =
  | 'arrow-counterclockwise'
  | 'arrow-left'
  | 'arrow-right'
  | 'award'
  | 'bag'
  | 'bag-check'
  | 'basket'
  | 'box-seam'
  | 'card-image'
  | 'cart3'
  | 'cash-coin'
  | 'check-circle'
  | 'check-circle-fill'
  | 'check-lg'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'clock'
  | 'clock-history'
  | 'cup-hot'
  | 'cup-straw'
  | 'dash-lg'
  | 'download'
  | 'egg'
  | 'egg-fried'
  | 'envelope'
  | 'file-earmark-pdf'
  | 'file-text'
  | 'fire'
  | 'flower1'
  | 'geo-alt'
  | 'geo-alt-fill'
  | 'globe'
  | 'gift'
  | 'grid'
  | 'grid-3x3-gap'
  | 'hand-index-thumb'
  | 'heart'
  | 'hourglass-split'
  | 'house'
  | 'house-fill'
  | 'image'
  | 'info-circle'
  | 'journal-text'
  | 'lightning-charge'
  | 'list'
  | 'map'
  | 'patch-check'
  | 'people'
  | 'plus-lg'
  | 'question-circle'
  | 'quote'
  | 'receipt'
  | 'search'
  | 'share'
  | 'shield-check'
  | 'shop'
  | 'star-fill'
  | 'stars'
  | 'tag'
  | 'tag-fill'
  | 'telephone'
  | 'telephone-fill'
  | 'trash'
  | 'utensils'
  | 'truck'
  | 'whatsapp'
  | 'x-lg'
  | 'zoom-in'
  | 'zoom-out';

const SPRITE_URL = '/assets/icons/sprite.svg';

const MIRRORED: Partial<Record<IconName, IconName>> = {
  'arrow-left': 'arrow-right',
  'arrow-right': 'arrow-left',
  'chevron-left': 'chevron-right',
  'chevron-right': 'chevron-left',
};

@Component({
  selector: 'app-icon',
  template: `
    <svg
      class="icon"
      [attr.width]="size()"
      [attr.height]="size()"
      [attr.aria-hidden]="label() ? null : 'true'"
      [attr.aria-label]="label()"
      [attr.role]="label() ? 'img' : null"
      focusable="false"
    >
      <use [attr.href]="href()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
    }
    .icon {
      fill: currentColor;
      flex-shrink: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  name = input.required<IconName>();
  size = input<number | string>(20);
  label = input<string | null>(null);

  /**
   * Directional icons are authored for the Arabic (RTL) layout, e.g. "next" is `chevron-left`.
   * In English (LTR) they are mirrored here, so no template needs to know the language.
   */
  readonly href = computed(() => {
    const name = this.name();
    const final = currentLang() === 'en' ? (MIRRORED[name] ?? name) : name;
    return `${SPRITE_URL}#${final}`;
  });
}
