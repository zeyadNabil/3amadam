import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-decor-skyline',
  template: `
    <svg viewBox="0 0 400 80" class="skyline" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 70h40V45h20v25h30V35l15-15 15 15v35h25V50h35v20h40V40h20v30h40V55h25v15h40V48h18v22H0"
        stroke="currentColor"
        stroke-width="var(--decor-stroke)"
        stroke-linejoin="round"
      />
    </svg>
  `,
  styles: `
    .skyline {
      width: 100%;
      max-height: 80px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorSkylineComponent {}