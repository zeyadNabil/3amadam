import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { FLYER, flyerSrc, flyerSrcset } from '@core/data/flyer.data';
import { shareSite } from '@core/utils/share.util';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { ZoomViewerComponent } from '@shared/ui/zoom-viewer/zoom-viewer.component';

/** «المنيو كامل في صفحة واحدة»: the flyer cover, open-in-viewer, PDF download, and link to menu sections. */
@Component({
  selector: 'app-home-flyer',
  imports: [RouterLink, RevealDirective, IconComponent, ZoomViewerComponent],
  templateUrl: './home-flyer.component.html',
  styleUrl: './home-flyer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeFlyerComponent {
  readonly ui = UI_TEXT;
  readonly flyer = FLYER;
  readonly coverSrc = flyerSrc(FLYER.cover, 960);
  readonly coverSrcset = flyerSrcset(FLYER.cover, [640, 960, 1330]);
  readonly menuSrc = flyerSrc(FLYER.menu, 1992);
  readonly menuHiResSrc = flyerSrc(FLYER.menu, 'full');

  readonly viewerOpen = signal(false);

  share(): void {
    void shareSite(FLYER.menu.titleAr);
  }
}
