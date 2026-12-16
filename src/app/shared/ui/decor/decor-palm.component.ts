import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-decor-palm',
  template: `
    <svg
      class="palm"
      [class.palm--short]="variant() === 'short'"
      viewBox="0 0 120 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 220V90M60 120c-18-28-42-38-42-38s18 20 22 40M60 110c18-28 42-38 42-38s-18 20-22 40M60 95c-8-22-20-34-20-34s8 14 10 28M60 90c8-22 20-34 20-34s-8 14-10 28"
        stroke="currentColor"
        stroke-width="var(--decor-stroke)"
        stroke-linecap="round"
      />
    </svg>
  `,
  styles: `
    .palm {
      width: clamp(60px, 12vw, 120px);
      height: auto;
    }
    .palm--short {
      transform: scale(0.75);
      transform-origin: bottom center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorPalmComponent {
  variant = input<'tall' | 'short'>('tall');
}