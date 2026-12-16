import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

import { MotionService } from './motion.service';

/**
 * Fade + rise when the element scrolls into view. `appReveal` takes an optional
 * index used to stagger siblings (index * --stagger).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[style.--reveal-index]': 'index()',
  },
})
export class RevealDirective {
  readonly index = input(0, {
    alias: 'appReveal',
    transform: (v: number | string | '') => (v === '' ? 0 : Number(v) % 12),
  });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const node = this.el.nativeElement;
      if (!this.motion.enabled || !('IntersectionObserver' in window)) {
        node.classList.add('is-revealed');
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('is-revealed');
              io.disconnect();
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      io.observe(node);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
