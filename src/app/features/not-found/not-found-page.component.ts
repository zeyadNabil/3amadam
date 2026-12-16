import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { UI_TEXT } from '@core/constants/ui-text.ar';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { DecorSceneComponent } from '@shared/ui/decor/decor-scene.component';

@Component({
  selector: 'app-not-found-page',
  imports: [ButtonComponent, DecorSceneComponent],
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent {
  readonly ui = UI_TEXT;
  private readonly router = inject(Router);

  home(): void {
    void this.router.navigate(['/']);
  }
}