import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  template: `
    <img
      class="logo"
      [class.logo--hero]="variant() === 'hero'"
      src="/assets/brand/3amadamLogo-960.webp"
      srcset="/assets/brand/3amadamLogo-640.webp 640w, /assets/brand/3amadamLogo-960.webp 960w, /assets/brand/3amadamLogo-1330.webp 1330w, /assets/brand/3amadamLogo-1992.webp 1992w"
      sizes="(max-width: 480px) 160px, 220px"
      width="220"
      height="220"
      alt="عم آدم"
      loading="eager"
    />
  `,
  styles: `
    .logo {
      width: 120px;
      height: auto;
    }
    .logo--hero {
      width: min(220px, 55vw);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  variant = input<'header' | 'hero'>('header');
}