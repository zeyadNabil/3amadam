// One-off generator for the only motif missing from the decor kit: flat-roof Cairo houses
// with mashrabiya windows, in the kit's line-art style. Output is committed as a normal kit SVG.
// Run: node scripts/draw-cairo-houses.mjs
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'src/assets/decor/line-art/cairo-houses.svg',
);

const GROUND = 250;
const p = [];
const r = (n) => Math.round(n * 10) / 10;

/** Mashrabiya: framed box with a fine lattice and a corbel underneath. */
function mashrabiya(x, y, w, h) {
  p.push(`M${x} ${y}h${w}v${h}h${-w}Z`);
  p.push(`M${x - 3} ${y}h${w + 6}M${x - 3} ${y + h}h${w + 6}`);
  const cols = Math.max(3, Math.round(w / 7));
  const rows = Math.max(3, Math.round(h / 7));
  for (let i = 1; i < cols; i++) p.push(`M${r(x + (w * i) / cols)} ${y}v${h}`);
  for (let j = 1; j < rows; j++) p.push(`M${x} ${r(y + (h * j) / rows)}h${w}`);
  p.push(`M${x + 4} ${y + h}l${w / 2 - 4} 8l${w / 2 - 4} -8`);
}

function archWindow(x, y, w, h) {
  const rr = w / 2;
  p.push(`M${x} ${y + h}V${y + rr}a${rr} ${rr} 0 0 1 ${w} 0V${y + h}Z`);
  p.push(`M${x + rr} ${y + rr - 2}V${y + h}`);
}

function rectWindow(x, y, w, h) {
  p.push(`M${x} ${y}h${w}v${h}h${-w}Z`);
  p.push(`M${x + w / 2} ${y}v${h}`);
}

function door(x, w, h) {
  const rr = w / 2;
  p.push(`M${x} ${GROUND}V${GROUND - h + rr}a${rr} ${rr} 0 0 1 ${w} 0V${GROUND}`);
}

/** House block with a parapet; returns nothing, pushes paths. */
function house(x, w, top, opts = {}) {
  p.push(`M${x} ${GROUND}V${top}H${x + w}V${GROUND}`);
  p.push(`M${x - 4} ${top}H${x + w + 4}M${x - 4} ${top - 5}H${x + w + 4}V${top}M${x - 4} ${top - 5}V${top}`);
  if (opts.crenels) {
    for (let cx = x; cx < x + w - 6; cx += 12) p.push(`M${cx} ${top - 5}v-6h6v6`);
  }
  if (opts.tank) {
    const tx = x + w - 34;
    p.push(`M${tx} ${top - 5}v-10M${tx + 18} ${top - 5}v-10M${tx - 4} ${top - 15}h26v-12h-26Z`);
  }
  if (opts.stair) {
    p.push(`M${x + 8} ${top - 5}v-16h22v16M${x + 12} ${top - 21}v-0`);
  }
}

// A: low house, mashrabiya + door
house(10, 130, 120, { tank: true });
mashrabiya(26, 142, 44, 46);
door(96, 26, 52);
rectWindow(92, 146, 30, 26);

// B: tall house with two floors of mashrabiya
house(150, 112, 58, { stair: true });
mashrabiya(166, 82, 80, 34);
mashrabiya(176, 140, 60, 40);
door(192, 28, 50);

// C: medium house, arched windows, crenellated roof
house(272, 118, 112, { crenels: true });
archWindow(286, 132, 22, 38);
archWindow(318, 132, 22, 38);
archWindow(350, 132, 22, 38);
mashrabiya(290, 190, 30, 26);
door(340, 26, 46);

// D: tall narrow house with a corner mashrabiya
house(400, 96, 78, { tank: true });
mashrabiya(414, 100, 46, 54);
rectWindow(470, 104, 18, 30);
rectWindow(414, 176, 22, 26);
door(450, 26, 48);

// E: low wide house
house(506, 124, 128, { crenels: true });
mashrabiya(520, 148, 52, 40);
archWindow(588, 150, 26, 40);
door(586, 28, 40);

// Ground and pavement
p.push(`M0 ${GROUND}H640`, `M0 ${GROUND + 6}H640`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 262" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p.join('')}"/></svg>\n`;
writeFileSync(out, svg);
console.log('wrote', out, svg.length, 'bytes');
