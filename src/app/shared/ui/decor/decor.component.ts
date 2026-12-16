import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { DECOR_MOTIFS, DecorMotif } from './decor-motifs.generated';

export type DecorAnim = 'none' | 'sway' | 'drift' | 'twinkle' | 'float';

/**
 * One kit motif rendered as inline SVG (<use> of a cached symbol file).
 * Color comes from `currentColor`, stroke from the decor tokens.
 */
@Component({
  selector: 'app-decor',
  host: {
    'aria-hidden': 'true',
    '[class]': "'decor decor--' + info().kind + ' anim-' + anim()",
    '[class.decor--mirror]': 'mirror()',
    '[style.aspect-ratio]': 'info().ratio',
    '[style.--motif-stroke]': 'info().stroke ?? 0',
  },
  template: `
    <svg class="decor__svg" focusable="false" [attr.preserveAspectRatio]="align()">
      <use [attr.href]="href()" width="100%" height="100%" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      color: var(--decor-color);
      line-height: 0;
      pointer-events: none;
    }
    .decor__svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    :host(.decor--line) .decor__svg {
      stroke-width: calc(var(--motif-stroke) * var(--decor-stroke-scale, 1));
    }
    :host(.decor--mirror) .decor__svg {
      transform: scaleX(-1);
    }
    :host(.anim-sway) {
      transform-origin: 50% 0;
      animation: sway 5s ease-in-out infinite;
    }
    :host(.anim-drift) {
      animation: drift 18s ease-in-out infinite;
    }
    :host(.anim-twinkle) {
      animation: twinkle 3.2s ease-in-out infinite;
    }
    :host(.anim-float) {
      animation: float-y 6s ease-in-out infinite;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorComponent {
  motif = input.required<DecorMotif>();
  mirror = input(false);
  anim = input<DecorAnim>('none');
  /** SVG preserveAspectRatio for the symbol inside the box. */
  align = input('xMidYMax meet');

  readonly info = computed(() => DECOR_MOTIFS[this.motif()]);
  readonly href = computed(() => `/assets/decor/motifs/${this.motif()}.svg#m`);
}
