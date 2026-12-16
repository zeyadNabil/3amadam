import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { DECOR_MOTIFS, DecorMotif } from './decor-motifs.generated';

interface SkylinePiece {
  motif: DecorMotif;
  x: number;
  w: number;
  mirror?: boolean;
  /** Lift above the ground line (e.g. palms behind houses). */
  lift?: number;
}

const W = 1600;
const H = 360;
const GROUND = 352;
/** Target stroke in panorama units so every piece reads with the same line weight. */
const STROKE = 1.7;

const PIECES: SkylinePiece[] = [
  { motif: 'palm-date-tall', x: -20, w: 190 },
  { motif: 'cairo-houses', x: 120, w: 330 },
  { motif: 'palm-short', x: 400, w: 120, lift: 4 },
  { motif: 'mosque-cairene', x: 470, w: 330 },
  { motif: 'palm-date-curved', x: 770, w: 160, mirror: true },
  { motif: 'cairo-houses', x: 880, w: 300, mirror: true },
  { motif: 'mosque-ottoman', x: 1150, w: 300 },
  { motif: 'palm-coconut-bent', x: 1420, w: 190, mirror: true },
];

/** Cairo panorama (1600x360) composed from kit mosques, palms and the Cairo houses motif. */
@Component({
  selector: 'app-decor-skyline',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg
      class="skyline"
      [attr.viewBox]="'0 0 ' + W + ' ' + H"
      [attr.preserveAspectRatio]="fit()"
      focusable="false"
    >
      @for (p of pieces; track $index) {
        <svg
          [attr.x]="p.x"
          [attr.y]="p.y"
          [attr.width]="p.w"
          [attr.height]="p.h"
          [attr.viewBox]="p.viewBox"
          [style.stroke-width]="p.stroke"
          [attr.class]="p.kind"
          overflow="visible"
        >
          <g [attr.transform]="p.mirror ? p.flip : null">
            <use [attr.href]="p.href" [attr.x]="p.vbX" [attr.y]="p.vbY" [attr.width]="p.vbW" [attr.height]="p.vbH" />
          </g>
        </svg>
      }
      <path class="ground" [attr.d]="'M0 ' + GROUND + 'H' + W" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      color: var(--decor-color);
      line-height: 0;
      pointer-events: none;
    }
    .skyline {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .ground {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecorSkylineComponent {
  /** 'xMidYMax slice' fills wide strips; 'xMidYMax meet' shows the whole panorama. */
  fit = input('xMidYMax slice');

  readonly W = W;
  readonly H = H;
  readonly GROUND = GROUND;

  readonly pieces = PIECES.map((piece) => {
    const info = DECOR_MOTIFS[piece.motif];
    const [vbX, vbY, vbW, vbH] = info.viewBox.split(/\s+/).map(Number);
    const h = piece.w / info.ratio;
    const scale = piece.w / vbW;
    return {
      ...piece,
      y: GROUND - h - (piece.lift ?? 0),
      h,
      viewBox: info.viewBox,
      vbX,
      vbY,
      vbW,
      vbH,
      kind: info.kind,
      stroke: info.kind === 'line' ? +(STROKE / scale).toFixed(2) : null,
      flip: `translate(${2 * vbX + vbW} 0) scale(-1 1)`,
      href: `/assets/decor/motifs/${piece.motif}.svg#m`,
    };
  });
}
