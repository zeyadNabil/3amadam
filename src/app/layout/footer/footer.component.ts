import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APP_SETTINGS_TOKEN } from '@core/config/injection-tokens';
import { UI_TEXT } from '@core/constants/ui-text';
import { activeFlyer } from '@core/data/flyer.data';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LogoMarkComponent } from '@shared/ui/logo-mark/logo-mark.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, DecorSceneComponent, IconComponent, LogoMarkComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly ui = UI_TEXT;
  readonly settings = inject(APP_SETTINGS_TOKEN);
  readonly year = new Date().getFullYear();
  readonly menuPdf = computed(() => activeFlyer().pdf);

  readonly pages = computed(() => [
    { path: '/', label: UI_TEXT.nav.home },
    { path: '/menu', label: UI_TEXT.nav.menu },
    { path: '/offers', label: UI_TEXT.nav.offers },
    { path: '/about', label: UI_TEXT.nav.about },
    { path: '/contact', label: UI_TEXT.nav.contact },
  ]);

  readonly info = computed(() => [
    { path: '/faq', label: UI_TEXT.nav.faq },
    { path: '/terms', label: UI_TEXT.nav.terms },
    { path: '/privacy', label: UI_TEXT.nav.privacy },
  ]);
}
