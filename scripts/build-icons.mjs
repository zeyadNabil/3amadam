// Builds a small SVG sprite with only the Bootstrap Icons the app uses.
// Run: npm run icons
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', 'bootstrap-icons', 'icons');
const out = join(root, 'src', 'assets', 'icons', 'sprite.svg');

export const ICONS = [
  'arrow-left',
  'arrow-right',
  'award',
  'bag',
  'bag-check',
  'basket',
  'box-seam',
  'card-image',
  'cart3',
  'cash-coin',
  'check-circle',
  'check-circle-fill',
  'check-lg',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'clock',
  'clock-history',
  'cup-hot',
  'cup-straw',
  'dash-lg',
  'egg',
  'egg-fried',
  'envelope',
  'file-text',
  'fire',
  'flower1',
  'geo-alt',
  'geo-alt-fill',
  'gift',
  'grid',
  'grid-3x3-gap',
  'hand-index-thumb',
  'heart',
  'hourglass-split',
  'house',
  'house-fill',
  'image',
  'info-circle',
  'journal-text',
  'lightning-charge',
  'list',
  'map',
  'patch-check',
  'people',
  'plus-lg',
  'question-circle',
  'quote',
  'receipt',
  'search',
  'shield-check',
  'shop',
  'star-fill',
  'stars',
  'tag',
  'tag-fill',
  'telephone',
  'telephone-fill',
  'trash',
  'truck',
  'whatsapp',
  'x-lg',
  'zoom-in',
  'zoom-out',
];

const symbols = ICONS.map((name) => {
  const svg = readFileSync(join(src, `${name}.svg`), 'utf8');
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 16 16';
  const inner = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/\s*\n\s*/g, '')
    .trim();
  return `<symbol id="${name}" viewBox="${viewBox}">${inner}</symbol>`;
});

mkdirSync(dirname(out), { recursive: true });
writeFileSync(
  out,
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols.join('')}</svg>\n`,
);
console.log(`sprite: ${ICONS.length} icons -> ${out}`);
