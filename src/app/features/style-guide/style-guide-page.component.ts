import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ButtonComponent } from '@shared/ui/button/button.component';
import { BadgeComponent } from '@shared/ui/badge/badge.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';
import { PriceComponent } from '@shared/ui/price/price.component';
import { SectionTitleComponent } from '@shared/ui/section-title/section-title.component';

@Component({
  selector: 'app-style-guide-page',
  imports: [
    SectionTitleComponent,
    ButtonComponent,
    BadgeComponent,
    PriceComponent,
    DecorSceneComponent,
  ],
  templateUrl: './style-guide-page.component.html',
  styleUrl: './style-guide-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleGuidePageComponent {}