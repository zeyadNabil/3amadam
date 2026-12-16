import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-icon-button',
  template: `
    <button
      type="button"
      class="icon-btn"
      [class.icon-btn--ghost]="variant() === 'ghost'"
      [class.icon-btn--sm]="size() === 'sm'"
      [attr.aria-label]="label()"
      [attr.aria-expanded]="expanded()"
      [disabled]="disabled()"
      (click)="pressed.emit($event)"
    >
      <ng-content />
    </button>
  `,
  styles: `
    .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background: var(--color-surface);
      color: var(--color-primary);
      cursor: pointer;
      transition:
        transform var(--duration-xs) var(--ease-standard),
        opacity var(--duration-xs) var(--ease-standard);
    }
    .icon-btn:hover:not(:disabled) {
      transform: translateY(-1px);
    }
    .icon-btn:active:not(:disabled) {
      transform: scale(0.94);
    }
    .icon-btn--ghost {
      background: transparent;
      border-color: transparent;
    }
    .icon-btn--sm {
      width: 36px;
      height: 36px;
    }
    .icon-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconButtonComponent {
  label = input.required<string>();
  disabled = input(false);
  variant = input<'solid' | 'ghost'>('solid');
  size = input<'md' | 'sm'>('md');
  expanded = input<boolean | null>(null);
  pressed = output<Event>();
}
