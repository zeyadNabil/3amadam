import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { DecorCamelComponent } from './decor-camel.component';
import { DecorLayerComponent } from './decor-layer.component';
import { DecorMosqueComponent } from './decor-mosque.component';
import { DecorPalmComponent } from './decor-palm.component';
import { DecorSkylineComponent } from './decor-skyline.component';

export type DecorSceneVariant =
  | 'skyline'
  | 'oasis'
  | 'caravan'
  | 'pattern'
  | 'ornament';

@Component({
  selector: 'app-decor-scene',
  imports: [
    DecorLayerComponent,
    DecorPalmComponent,
    DecorMosqueComponent,
    DecorSkylineComponent,
    DecorCamelComponent,
  ],
  template: `
    <app-decor-layer [strength]="strength()">
      @switch (variant()) {
        @case ('skyline') {
          <div class="scene scene--skyline">
            <app-decor-palm class="scene__palm-start" />
            <app-decor-mosque />
            <app-decor-skyline class="scene__skyline" />
          </div>
        }
        @case ('oasis') {
          <div class="scene scene--oasis">
            <app-decor-palm variant="short" />
            <app-decor-mosque />
          </div>
        }
        @case ('caravan') {
          <div class="scene scene--caravan flip-rtl">
            <app-decor-camel />
            <app-decor-palm variant="short" />
          </div>
        }
        @case ('pattern') {
          <svg class="pattern" aria-hidden="true">
            <defs>
              <pattern id="arabesque" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M0 12h24M12 0v24M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  stroke-width="0.75"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arabesque)" />
          </svg>
        }
        @case ('ornament') {
          <div class="scene scene--ornament">
            <app-decor-palm variant="short" />
            <app-decor-mosque />
          </div>
        }
      }
    </app-decor-layer>
  `,
  styles: `
    .scene {
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: var(--space-4);
      padding-inline: var(--space-4);
    }
    .scene__skyline {
      position: absolute;
      inset-inline: 0;
      bottom: 0;
    }
    .scene--caravan {
      justify-content: space-between;
    }
    .pattern {
      width: 100%;
      height: 100%;
      color: var(--decor-color);
    }
    .scene__palm-start {
      align-self: flex-end;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorSceneComponent {
  variant = input<DecorSceneVariant>('skyline');
  strength = input<'low' | 'mid' | 'high'>('low');
}