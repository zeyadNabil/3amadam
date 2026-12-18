import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

import { MotionService } from '@shared/motion/motion.service';

import { DecorLayerComponent, DecorStrength } from './decor-layer.component';
import { DecorSkylineComponent } from './decor-skyline.component';
import { DecorComponent } from './decor.component';

export type DecorSceneVariant =
  | 'hero'
  | 'menu-sides'
  | 'page'
  | 'empty'
  | 'footer'
  | 'success'
  | 'lost'
  | 'pattern';

const STARS = [
  [8, 12, 0],
  [18, 28, 1.2],
  [27, 8, 0.6],
  [38, 20, 2],
  [46, 6, 1.6],
  [58, 16, 0.3],
  [66, 30, 2.4],
  [74, 10, 1],
  [83, 24, 1.8],
  [92, 14, 0.9],
  [13, 40, 2.2],
  [88, 38, 0.4],
  [4, 24, 1.4],
  [33, 34, 2.6],
  [52, 26, 0.8],
  [62, 4, 1.9],
  [79, 36, 0.2],
  [96, 28, 2.1],
  [22, 16, 2.8],
  [42, 38, 1.1],
  [71, 22, 2.5],
  [3, 8, 1.7],
] as const;

@Component({
  selector: 'app-decor-scene',
  imports: [DecorLayerComponent, DecorComponent, DecorSkylineComponent],
  host: { '[class.is-inline]': "variant() === 'empty'" },
  templateUrl: './decor-scene.component.html',
  styleUrl: './decor-scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorSceneComponent {
  variant = input<DecorSceneVariant>('page');
  strength = input<DecorStrength>('mid');
  /** Light GSAP parallax on elements marked data-depth (hero only by default). */
  parallax = input(false);

  readonly stars = STARS;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.parallax() || !this.motion.enabled) {
        return;
      }
      let killed = false;
      let cleanup: (() => void) | null = null;
      void this.motion.loadGsap().then(({ gsap }) => {
        if (killed) {
          return;
        }
        const root = this.host.nativeElement;
        const ctx = gsap.context(() => {
          root.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
            const depth = Number(el.dataset['depth'] ?? 0);
            gsap.to(el, {
              yPercent: depth * 30,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
          });
        }, root);
        cleanup = () => ctx.revert();
      });
      destroyRef.onDestroy(() => {
        killed = true;
        cleanup?.();
      });
    });
  }
}
