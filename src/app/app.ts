import { ChangeDetectionStrategy, Component, afterNextRender } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const SPLASH_MIN_MS = 600;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  constructor() {
    afterNextRender(() => {
      const splash = document.getElementById('splash');
      if (!splash) {
        return;
      }
      const elapsed = performance.now();
      setTimeout(
        () => {
          splash.classList.add('is-done');
          splash.addEventListener('transitionend', () => splash.remove(), { once: true });
          setTimeout(() => splash.remove(), 800);
        },
        Math.max(0, SPLASH_MIN_MS - elapsed),
      );
    });
  }
}
