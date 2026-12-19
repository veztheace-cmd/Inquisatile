/**
 * Editorial curation flags.
 *
 * PLACEHOLDER — which items appear in the "Curated discoveries" and
 * "Editor's picks" homepage sections. Later this becomes editorial fields
 * in the database; for now it is id lists in the data layer.
 */

/**
 * Ordered ids for the "Recently added" homepage section. Kept as an explicit
 * list (rather than computed) so curated sections and recent items never
 * repeat the same discovery on one page.
 */
export const recentDiscoveryIds: string[] = [
  "disc-keyboards-mechanical",
  "disc-reading-habit",
  "disc-smartphone-photography",
];

/** Ordered ids for the "Curated discoveries" section. */
export const curatedDiscoveryIds: string[] = [
  "disc-film-photography",
  "disc-board-games-two-players",
  "disc-fiction-starter",
];

/** Ordered ids for the "Editor's picks" section. */
export const editorPickIds: string[] = [
  "disc-digital-art-budget",
  "disc-ereader-comparison",
  "disc-pc-gaming-starter",
];

/** Ordered slugs for the "Popular comparisons" section. */
export const popularComparisonSlugs: string[] = [
  "dslr-vs-mirrorless",
  "pc-vs-console-gaming",
];
