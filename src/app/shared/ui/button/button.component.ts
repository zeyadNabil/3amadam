import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button
      class="btn"
      [class.btn--primary]="variant() === 'primary'"
      [class.btn--secondary]="variant() === 'secondary'"
      [class.btn--ghost]="variant() === 'ghost'"
      [class.btn--sm]="size() === 'sm'"
      [class.btn--lg]="size() === 'lg'"
      [disabled]="disabled() || loading()"
      [type]="type()"
      (click)="pressed.emit($event)"
    >
      @if (loading()) {
        <span class="btn__spinner" aria-hidden="true"></span>
      }
      <span [class.sr-only]="loading()"><ng-content /></span>
    </button>
  `,
  styles: `
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      min-height: 44px;
      padding-inline: var(--space-5);
      border-radius: var(--radius-pill);
      border: 1px solid transparent;
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: transform var(--duration-fast) var(--ease-standard),
        opacity var(--duration-fast) var(--ease-standard);
    }
    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .btn--primary {
      background: var(--gradient-gold);
      color: var(--color-on-primary);
      box-shadow: var(--shadow-gold-glow);
    }
    .btn--secondary {
      background: transparent;
      color: var(--color-primary);
      border-color: var(--color-primary);
    }
    .btn--ghost {
      background: transparent;
      color: var(--color-text);
    }
    .btn--sm {
      min-height: 36px;
      padding-inline: var(--space-4);
      font-size: var(--font-size-sm);
    }
    .btn--lg {
      min-height: 52px;
      padding-inline: var(--space-6);
    }
    .btn__spinner {
      width: var(--space-4);
      height: var(--space-4);
      border-radius: 50%;
      border: 2px solid currentColor;
      border-inline-end-color: transparent;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .btn__spinner {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary' | 'ghost'>('primary');
  size = input<'md' | 'sm' | 'lg'>('md');
  type = input<'button' | 'submit'>('button');
  disabled = input(false);
  loading = input(false);
  pressed = output<Event>();
}