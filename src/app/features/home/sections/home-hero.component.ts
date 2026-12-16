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
          <app-logo variant="full" [size]="280" [eager]="true" [fluid]="true" />
          <span class="hero__shimmer" aria-hidden="true"></span>
          <svg class="hero__steam" viewBox="0 0 120 50" aria-hidden="true" focusable="false">
            <path d="M30 48c-6-6 6-10 0-16s6-10 0-16" />
            <path d="M60 48c-6-6 6-10 0-17s6-10 0-17" />
            <path d="M90 48c-6-6 6-10 0-16s6-10 0-16" />
          </svg>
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
}
