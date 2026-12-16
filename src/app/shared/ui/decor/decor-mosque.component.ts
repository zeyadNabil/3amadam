import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-decor-mosque',
  template: `
    <svg viewBox="0 0 200 140" class="mosque" fill="none" aria-hidden="true">
      <path
        d="M100 20v18M92 38h16M100 38v62M70 100h60M78 100V72a22 22 0 0 1 44 0v28M55 100h90M40 100v28h120v-28"
        stroke="currentColor"
        stroke-width="var(--decor-stroke)"
        stroke-linecap="round"
      />
      <path d="M100 8l6 10h-12l6-10z" stroke="currentColor" stroke-width="var(--decor-stroke)" />
      <path d="M172 48v52M168 100h8" stroke="currentColor" stroke-width="var(--decor-stroke)" />
      <path d="M28 52v48M24 100h8" stroke="currentColor" stroke-width="var(--decor-stroke)" />
    </svg>
  `,
  styles: `
    .mosque {
      width: clamp(100px, 20vw, 200px);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorMosqueComponent {}