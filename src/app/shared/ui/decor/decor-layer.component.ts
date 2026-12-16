import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-decor-layer',
  template: `
    <div
      class="decor"
      [class.decor--mid]="strength() === 'mid'"
      [class.decor--high]="strength() === 'high'"
      aria-hidden="true"
    >
      <ng-content />
    </div>
  `,
  styles: `
    .decor {
      pointer-events: none;
      position: absolute;
      inset: 0;
      z-index: var(--z-decor);
      color: var(--decor-color);
      opacity: var(--decor-opacity-low);
      mask-image: linear-gradient(to top, transparent, black 20%, black 80%, transparent);
    }
    .decor--mid {
      opacity: var(--decor-opacity-mid);
    }
    .decor--high {
      opacity: var(--decor-opacity-high);
    }
    :host {
      display: block;
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorLayerComponent {
  strength = input<'low' | 'mid' | 'high'>('low');
}