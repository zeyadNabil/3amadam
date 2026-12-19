import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

import { FlyerViewerService } from '../flyer-viewer.service';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, DecorSceneComponent, IconComponent],
  template: `
    <section class="hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <app-decor-scene variant="hero" strength="full" [parallax]="true" />

      <div class="hero__content container">
        <div class="hero__logo hero-in" style="--d: 0">
          <img
            class="hero__logo-img"
            src="/assets/brand/3amadamLogoMark-nobg-full.webp"
            srcset="
              /assets/brand/3amadamLogoMark-nobg-256.webp 256w,
              /assets/brand/3amadamLogoMark-nobg-384.webp 384w,
              /assets/brand/3amadamLogoMark-nobg-full.webp 482w
            "
            sizes="min(40vw, 185px)"
            width="482"
            height="513"
            fetchpriority="high"
            decoding="async"
            [alt]="ui.brand"
          />
          <span class="hero__shimmer" aria-hidden="true"></span>
          <span class="hero__smoke" aria-hidden="true">
            <span class="hero__puff hero__puff--1"></span>
            <span class="hero__puff hero__puff--2"></span>
            <span class="hero__puff hero__puff--3"></span>
            <span class="hero__puff hero__puff--4"></span>
          </span>
        </div>
        <h1 class="hero__title shimmer-gold hero-in" style="--d: 1">{{ ui.home.heroTitle }}</h1>
        <p class="hero__line hero-in" style="--d: 2">{{ ui.home.heroLine }}</p>
        <div class="hero__actions hero-in" style="--d: 3">
          <a routerLink="/menu" class="ui-link-btn ui-link-btn--gold ui-link-btn--lg">
            <app-icon name="bag" [size]="20" />
            {{ ui.home.cta }}
          </a>
          <button
            type="button"
            class="ui-link-btn ui-link-btn--outline ui-link-btn--lg"
            (click)="flyer.open(0)"
          >
            <app-icon name="journal-text" [size]="20" />
            {{ ui.home.viewMenu }}
          </button>
        </div>
        <div class="hero-in" style="--d: 4">
          <a
            class="hero__call"
            [href]="'tel:' + settings.phone"
            [attr.aria-label]="ui.home.callUs + ' ' + settings.phone"
          >
            <app-icon name="whatsapp" [size]="28" />
          </a>
        </div>
      </div>
      <a href="#trust" class="hero__scroll" [attr.aria-label]="ui.a11y.scrollDown">
        <app-icon name="chevron-down" [size]="22" />
      </a>
    </section>
  `,
  styleUrl: './home-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHeroComponent {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly flyer = inject(FlyerViewerService);
}
