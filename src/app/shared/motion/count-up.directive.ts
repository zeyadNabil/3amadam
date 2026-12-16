import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

import { formatWesternDigits } from '@core/utils/price.util';

import { MotionService } from './motion.service';

/** Counts a number up from 0 when it scrolls into view. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective {
  readonly target = input.required<number>({ alias: 'appCountUp' });
  readonly duration = input(1200);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const node = this.el.nativeElement;
      const end = this.target();
      const write = (v: number) => (node.textContent = formatWesternDigits(Math.round(v)));
      if (!this.motion.enabled || !('IntersectionObserver' in window)) {
        write(end);
        return;
      }
      write(0);
      let raf = 0;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }
          io.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / this.duration());
            write(end * (1 - Math.pow(1 - t, 3)));
            if (t < 1) {
              raf = requestAnimationFrame(tick);
            }
          };
          raf = requestAnimationFrame(tick);
        },
        { threshold: 0.4 },
      );
      io.observe(node);
      destroyRef.onDestroy(() => {
        io.disconnect();
        cancelAnimationFrame(raf);
      });
    });
  }
}
