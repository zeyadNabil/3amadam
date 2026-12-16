import { DestroyRef, Injectable, inject, signal } from '@angular/core';

import { StorageService } from '@core/services/storage.service';

type Gsap = typeof import('gsap').gsap;
type ScrollTriggerPlugin = typeof import('gsap/ScrollTrigger').ScrollTrigger;

export interface GsapBundle {
  gsap: Gsap;
  ScrollTrigger: ScrollTriggerPlugin;
}

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly storage = inject(StorageService);
  private gsapPromise: Promise<GsapBundle> | null = null;

  readonly reducedMotion = signal(false);

  constructor() {
    if (!this.storage.isBrowser) {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion.set(mq.matches);
    const onChange = (e: MediaQueryListEvent) => this.reducedMotion.set(e.matches);
    mq.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => mq.removeEventListener('change', onChange));
  }

  get enabled(): boolean {
    return this.storage.isBrowser && !this.reducedMotion();
  }

  /** Lazily loads GSAP + ScrollTrigger once; only call where animation is actually used. */
  loadGsap(): Promise<GsapBundle> {
    this.gsapPromise ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([g, st]) => {
        g.gsap.registerPlugin(st.ScrollTrigger);
        return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
      },
    );
    return this.gsapPromise;
  }

  /** Animates a small gold token from `from` into the `to` element (the cart button). */
  flyToCart(from: Element, to: Element | null, imageSrc?: string | null): void {
    if (!this.enabled || !to) {
      return;
    }
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const size = 44;
    const token = document.createElement('div');
    token.className = 'fly-token';
    if (imageSrc) {
      token.style.backgroundImage = `url("${imageSrc}")`;
    }
    Object.assign(token.style, {
      left: `${a.left + a.width / 2 - size / 2}px`,
      top: `${a.top + a.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
    });
    document.body.appendChild(token);

    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);

    void this.loadGsap().then(({ gsap }) => {
      gsap
        .timeline({ onComplete: () => token.remove() })
        .fromTo(token, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15 })
        .to(token, { x: dx, duration: 0.55, ease: 'power1.inOut' }, '<0.05')
        .to(token, { y: dy, duration: 0.55, ease: 'back.in(1.6)' }, '<')
        .to(token, { scale: 0.3, opacity: 0, duration: 0.18 }, '>-0.12');
    });
  }
}
