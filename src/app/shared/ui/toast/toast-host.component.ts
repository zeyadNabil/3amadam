import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast-host',
  template: `
    <div class="toast-host" aria-live="polite">
      @for (msg of toast.messages(); track msg.id) {
        <p class="toast">{{ msg.text }}</p>
      }
    </div>
  `,
  styles: `
    .toast-host {
      position: fixed;
      inset-inline: var(--space-4);
      bottom: calc(var(--bottom-nav-height) + var(--space-4) + env(safe-area-inset-bottom));
      z-index: var(--z-toast);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      pointer-events: none;
    }
    .toast {
      margin: 0;
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      background: var(--color-surface-raised);
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-md);
    }
    @media (min-width: 768px) {
      .toast-host {
        inset-inline: auto var(--space-5);
        max-width: 360px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastHostComponent {
  readonly toast = inject(ToastService);
}