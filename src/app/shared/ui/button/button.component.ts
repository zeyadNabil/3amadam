import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button
      class="ui-btn"
      [class.ui-btn--primary]="variant() === 'primary'"
      [class.ui-btn--secondary]="variant() === 'secondary'"
      [class.ui-btn--ghost]="variant() === 'ghost'"
      [class.ui-btn--sm]="size() === 'sm'"
      [class.ui-btn--lg]="size() === 'lg'"
      [class.ui-btn--block]="block()"
      [disabled]="disabled() || loading()"
      [type]="type()"
      (click)="pressed.emit($event)"
    >
      @if (loading()) {
        <span class="ui-btn__spinner" aria-hidden="true"></span>
      }
      <span class="ui-btn__label" [class.sr-only]="loading()"><ng-content /></span>
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    :host:has(.ui-btn--block) {
      display: flex;
    }
    .ui-btn {
      position: relative;
      overflow: hidden;
      isolation: isolate;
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
      transition:
        transform var(--duration-xs) var(--ease-standard),
        opacity var(--duration-xs) var(--ease-standard);
    }
    .ui-btn__label {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
    }
    .ui-btn:hover:not(:disabled) {
      transform: translateY(-2px);
    }
    .ui-btn:active:not(:disabled) {
      transform: translateY(0) scale(0.97);
    }
    .ui-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .ui-btn--primary {
      background: var(--gradient-gold);
      color: var(--color-on-primary);
      box-shadow: var(--shadow-gold-glow);
    }
    .ui-btn--primary::after {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      width: 40%;
      z-index: -1;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
      transform: translateX(120%) skewX(-20deg);
      pointer-events: none;
    }
    .ui-btn--primary:hover:not(:disabled)::after {
      animation: shine-sweep 700ms var(--ease-out);
    }
    .ui-btn--secondary {
      background: transparent;
      color: var(--color-primary);
      border-color: var(--color-primary);
    }
    .ui-btn--secondary:hover:not(:disabled) {
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    }
    .ui-btn--ghost {
      background: transparent;
      color: var(--color-text);
    }
    .ui-btn--sm {
      min-height: 36px;
      padding-inline: var(--space-4);
      font-size: var(--font-size-sm);
    }
    .ui-btn--lg {
      min-height: 52px;
      padding-inline: var(--space-6);
      font-size: var(--font-size-lg);
    }
    .ui-btn--block {
      width: 100%;
    }
    .ui-btn__spinner {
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
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary' | 'ghost'>('primary');
  size = input<'md' | 'sm' | 'lg'>('md');
  type = input<'button' | 'submit'>('button');
  block = input(false);
  disabled = input(false);
  loading = input(false);
  pressed = output<Event>();
}
