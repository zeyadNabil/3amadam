import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type DecorStrength = 'low' | 'mid' | 'high' | 'full';

/** Positions decor behind content and applies the decor opacity tokens. */
@Component({
  selector: 'app-decor-layer',
  host: { 'aria-hidden': 'true' },
  template: `
    <div
      class="decor-layer"
      [class.decor-layer--fade]="fade()"
      [class]="'decor-layer--' + strength()"
    >
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: block;
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: var(--z-decor);
    }
    .decor-layer {
      position: absolute;
      inset: 0;
      color: var(--decor-color);
    }
    .decor-layer--fade {
      mask-image: linear-gradient(to bottom, transparent 0, black 12%, black 100%);
    }
    .decor-layer--low {
      opacity: var(--decor-opacity-low);
    }
    .decor-layer--mid {
      opacity: var(--decor-opacity-mid);
    }
    .decor-layer--high {
      opacity: var(--decor-opacity-high);
    }
    .decor-layer--full {
      opacity: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorLayerComponent {
  strength = input<DecorStrength>('low');
  fade = input(true);
}
