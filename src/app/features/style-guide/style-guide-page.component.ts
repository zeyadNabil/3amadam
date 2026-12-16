import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { RevealDirective } from '@shared/motion/reveal.directive';
import { BadgeComponent } from '@shared/ui/badge/badge.component';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DECOR_MOTIFS, DecorMotif } from '@shared/ui/decor/decor-motifs.generated';
import { DecorSceneComponent, DecorSceneVariant } from '@shared/ui/decor/decor-scene.component';
import { DecorSkylineComponent } from '@shared/ui/decor/decor-skyline.component';
import { DecorComponent } from '@shared/ui/decor/decor.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LogoMarkComponent } from '@shared/ui/logo-mark/logo-mark.component';
import { LogoComponent } from '@shared/ui/logo/logo.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { QuantityStepperComponent } from '@shared/ui/quantity-stepper/quantity-stepper.component';
import { SectionTitleComponent } from '@shared/ui/section-title/section-title.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-style-guide-page',
  imports: [
    SectionTitleComponent,
    ButtonComponent,
    BadgeComponent,
    PriceComponent,
    DecorSceneComponent,
    DecorComponent,
    DecorSkylineComponent,
    IconComponent,
    LogoComponent,
    LogoMarkComponent,
    QuantityStepperComponent,
    SkeletonComponent,
    RevealDirective,
  ],
  templateUrl: './style-guide-page.component.html',
  styleUrl: './style-guide-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleGuidePageComponent {
  readonly motifs = (Object.keys(DECOR_MOTIFS) as DecorMotif[]).map((name) => ({
    name,
    ...DECOR_MOTIFS[name],
  }));

  readonly scenes: { variant: DecorSceneVariant; label: string; strength: 'mid' | 'full' }[] = [
    { variant: 'hero', label: 'hero — dunes + caravan + palms + mosques + birds + clouds + lanterns', strength: 'full' },
    { variant: 'menu-sides', label: 'menu-sides — palms + cairene mosque', strength: 'full' },
    { variant: 'page', label: 'page — inner pages', strength: 'full' },
    { variant: 'success', label: 'success — twin-minaret + crescent-star', strength: 'full' },
    { variant: 'lost', label: 'lost — 404', strength: 'full' },
    { variant: 'footer', label: 'footer — skyline strip', strength: 'full' },
    { variant: 'pattern', label: 'pattern — mashrabiya tile', strength: 'mid' },
  ];

  readonly qty = signal(1);
}
