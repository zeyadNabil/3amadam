import { Injectable, signal } from '@angular/core';

/** Tracks the visible cart button so add-to-cart animations know where to fly. */
@Injectable({ providedIn: 'root' })
export class CartAnchorService {
  private readonly anchors = new Set<HTMLElement>();
  readonly bumpTick = signal(0);

  register(el: HTMLElement): () => void {
    this.anchors.add(el);
    return () => this.anchors.delete(el);
  }

  /** The most recently registered anchor that is rendered (bottom nav wins on mobile). */
  current(): HTMLElement | null {
    let found: HTMLElement | null = null;
    for (const el of this.anchors) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        found = el;
      }
    }
    return found;
  }

  bump(): void {
    this.bumpTick.update((v) => v + 1);
  }
}
