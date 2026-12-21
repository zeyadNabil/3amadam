import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { rememberSplashLogo } from '@core/config/brand-logo';
import { LanguageService } from '@core/i18n/language';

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
    // Instantiated here so <html lang dir> follows the language from the very start.
    inject(LanguageService);

    afterNextRender(() => {
      rememberSplashLogo();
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
