import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, DecorSceneComponent, IconComponent, LogoComponent],
  template: `
    <section class="hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <app-decor-scene variant="hero" strength="full" [parallax]="true" />

      <div class="hero__content container">
        <div class="hero__logo hero-in" style="--d: 0">
          <app-logo variant="full" [size]="140" [eager]="true" [fluid]="true" />
          <span class="hero__shimmer" aria-hidden="true"></span>
          @for (s of sparks; track $index) {
            <span
              class="hero__spark"
              aria-hidden="true"
              [style.--x]="s[0] + '%'"
              [style.--y]="s[1] + '%'"
              [style.--s]="s[2] + 'px'"
              [style.--t]="s[3] + 's'"
            ></span>
          }
        </div>
        <h1 class="hero__title shimmer-gold hero-in" style="--d: 1">{{ ui.home.heroTitle }}</h1>
        <p class="hero__line hero-in" style="--d: 2">{{ ui.home.heroLine }}</p>
        <div class="hero__actions hero-in" style="--d: 3">
          <a routerLink="/menu" class="ui-link-btn ui-link-btn--gold ui-link-btn--lg">
            <app-icon name="bag" [size]="20" />
            {{ ui.home.cta }}
          </a>
          <a routerLink="/menu" class="ui-link-btn ui-link-btn--outline ui-link-btn--lg">
            <app-icon name="journal-text" [size]="20" />
            {{ ui.home.viewMenu }}
          </a>
        </div>
      </div>
      <a href="#trust" class="hero__scroll" aria-label="انزل لتحت">
        <app-icon name="chevron-down" [size]="22" />
      </a>
    </section>
  `,
  styleUrl: './home-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHeroComponent {
  readonly ui = UI_TEXT;

  /** Gold twinkles around the logo: [x %, y %, size px, delay s]. */
  readonly sparks = [
    [-6, 8, 14, 0],
    [14, -10, 10, 0.7],
    [48, -16, 16, 1.4],
    [84, -8, 11, 0.3],
    [106, 14, 15, 1.1],
    [-10, 46, 10, 1.8],
    [108, 52, 11, 0.5],
    [4, 88, 15, 1.5],
    [96, 92, 12, 0.9],
    [50, 104, 10, 2.1],
  ] as const;
}
