import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: `<div
    class="skeleton"
    [style.height]="height()"
    [style.border-radius]="radius()"
    aria-hidden="true"
  ></div>`,
  styles: `
    .skeleton {
      display: block;
      width: 100%;
      border-radius: var(--radius-md);
      background: linear-gradient(
        100deg,
        var(--color-surface) 20%,
        color-mix(in srgb, var(--color-gold-700) 18%, var(--color-surface-raised)) 50%,
        var(--color-surface) 80%
      );
      background-size: 200% 100%;
      animation: shimmer-pan 1.4s linear infinite;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonComponent {
  height = input('48px');
  radius = input<string | null>(null);
}
