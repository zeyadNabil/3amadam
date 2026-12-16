import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  template: `
    <header class="section-title">
      <h2>{{ title() }}</h2>
      @if (subtitle()) {
        <p class="section-title__sub">{{ subtitle() }}</p>
      }
      <div class="section-title__divider" aria-hidden="true"></div>
    </header>
  `,
  styles: `
    .section-title {
      margin-block-end: var(--space-5);
    }
    .section-title__sub {
      margin-block-start: var(--space-2);
      color: var(--color-text-muted);
    }
    .section-title__divider {
      margin-block-start: var(--space-3);
      height: 3px;
      border-radius: var(--radius-pill);
      background: var(--gradient-gold);
      max-width: 120px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitleComponent {
  title = input.required<string>();
  subtitle = input<string | null>(null);
}