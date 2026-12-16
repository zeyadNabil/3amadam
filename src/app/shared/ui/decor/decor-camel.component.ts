import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-decor-camel',
  template: `
    <svg
      class="camel"
      [class.flip-rtl]="flip()"
      viewBox="0 0 160 90"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 70h100M35 70V55c0-8 8-14 16-14h8c10 0 18 8 18 18v11M95 70V58c0-6 6-12 14-12h6M55 42c6-8 14-12 22-12M115 46c4-6 10-10 18-10"
        stroke="currentColor"
        stroke-width="var(--decor-stroke)"
        stroke-linecap="round"
      />
    </svg>
  `,
  styles: `
    .camel {
      width: clamp(120px, 25vw, 160px);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorCamelComponent {
  flip = input(true);
}