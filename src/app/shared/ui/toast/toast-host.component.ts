import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { IconComponent } from '@shared/ui/icon/icon.component';

import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast-host',
  imports: [IconComponent],
  template: `
    <div class="toast-host" aria-live="polite">
      @for (msg of toast.messages(); track msg.id) {
        <p class="ui-toast" animate.enter="anim-toast-in" animate.leave="anim-toast-out">
          <app-icon name="check-circle-fill" [size]="18" />
          <span>{{ msg.text }}</span>
        </p>
      }
    </div>
  `,
  styles: `
    .toast-host {
      position: fixed;
      inset-inline: var(--space-4);
      bottom: calc(var(--bottom-nav-height) + var(--space-5) + env(safe-area-inset-bottom));
      z-index: var(--z-toast);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-2);
      pointer-events: none;
    }
    .ui-toast {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      margin: 0;
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-pill);
      background: color-mix(in srgb, var(--color-black-700) 92%, transparent);
      backdrop-filter: blur(8px);
      border: 1px solid var(--color-gold-700);
      box-shadow: var(--shadow-md);
      color: var(--color-text);
    }
    .ui-toast app-icon {
      color: var(--color-primary);
    }
    @media (min-width: 768px) {
      .toast-host {
        inset-inline: auto var(--space-5);
        bottom: var(--space-5);
        align-items: flex-start;
        max-width: 360px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastHostComponent {
  readonly toast = inject(ToastService);
}
