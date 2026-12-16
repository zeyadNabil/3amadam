import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  template: `<p class="page-stub">الرئيسية — قريباً</p>`,
  styles: `
    .page-stub {
      padding: var(--space-5);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}