import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text';
import { activeFlyer, flyerSrc, flyerSrcset } from '@core/data/flyer.data';
import { shareSite } from '@core/utils/share.util';
import { RevealDirective } from '@shared/motion/reveal.directive';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { ViewerPage, ZoomViewerComponent } from '@shared/ui/zoom-viewer/zoom-viewer.component';

import { FLYER_SECTION_ID, FlyerViewerService } from '../flyer-viewer.service';

/**
 * «المنيو كامل»: the flyer cover, open-in-viewer, PDF download, and link to menu sections.
 * The viewer has two pages: the cover and the full menu on one page.
 */
@Component({
  selector: 'app-home-flyer',
  imports: [RouterLink, RevealDirective, IconComponent, ZoomViewerComponent],
  templateUrl: './home-flyer.component.html',
  styleUrl: './home-flyer.component.scss',
  host: { '[attr.id]': 'sectionId' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeFlyerComponent {
  readonly ui = UI_TEXT;
  readonly flyer = computed(() => activeFlyer());
  readonly sectionId = FLYER_SECTION_ID;
  readonly viewer = inject(FlyerViewerService);

  readonly coverSrc = computed(() => flyerSrc(this.flyer().cover, 960));
  readonly coverSrcset = computed(() => flyerSrcset(this.flyer().cover, [640, 960, 1330]));

  /** Page 1: cover, page 2: the full menu. */
  readonly pages = computed<ViewerPage[]>(() => {
    const { cover, menu } = this.flyer();
    return [
      {
        src: flyerSrc(cover, 1992),
        hiResSrc: flyerSrc(cover, 'full'),
        width: cover.width,
        height: cover.height,
        label: UI_TEXT.flyer.coverTitle,
        tab: UI_TEXT.flyer.coverTab,
      },
      {
        src: flyerSrc(menu, 1992),
        hiResSrc: flyerSrc(menu, 'full'),
        width: menu.width,
        height: menu.height,
        label: UI_TEXT.flyerTitles.menu,
        tab: UI_TEXT.flyer.menuTab,
      },
    ];
  });

  share(): void {
    void shareSite(UI_TEXT.flyerTitles.menu);
  }
}
