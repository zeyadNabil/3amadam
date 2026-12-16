# 3am Adam – Egyptian decor SVG kit

All files are **vector SVG**, single color via `currentColor` (set `color: var(--decor-color)` on the parent).
Nothing here is a raster image.

## logo-traced/  (vectorized from the gold line art inside the real logo, filled shapes)
palm-date-a, palm-tall, palm-small, mosque-domed, clouds-birds, clouds-small

## line-art/  (hand-built stroke art, engraved look; stroke-width is set on the root <svg>)
- Palms: palm-date-tall, palm-date-curved, palm-short, palm-coconut-bent
- Mosques: mosque-ottoman, mosque-cairene, mosque-simple, mosque-twin-minaret
- Camel: camel-silhouette (filled), camel-engraved (outline + saddle blanket), camel-caravan (3 camels on dunes)
- Others: crescent-star, lantern-fanous, pyramids, dunes, birds, ornament-divider,
  pattern-mashrabiya-tile (tileable 120x120), pattern-mashrabiya

Camels face right; mirror with `transform: scaleX(-1)` where the layout needs it (RTL).
