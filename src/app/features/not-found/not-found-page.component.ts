import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-not-found-page',
  template: `<p class="page-stub">الصفحة غير موجودة</p>`,
  styles: `
    .page-stub {
      padding: var(--space-5);
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent {}