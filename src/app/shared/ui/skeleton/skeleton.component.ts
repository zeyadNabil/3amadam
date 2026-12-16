import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: `<div class="skeleton" [style.height]="height()" aria-hidden="true"></div>`,
  styles: `
    .skeleton {
      display: block;
      width: 100%;
      border-radius: var(--radius-md);
      background: linear-gradient(
        90deg,
        var(--color-surface) 0%,
        var(--color-surface-raised) 50%,
        var(--color-surface) 100%
      );
      background-size: 200% 100%;
      animation: shimmer 1.2s ease-in-out infinite;
    }
    @keyframes shimmer {
      0% {
        background-position: 100% 0;
      }
      100% {
        background-position: -100% 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .skeleton {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonComponent {
  height = input('48px');
}