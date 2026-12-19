/**
 * Per-category editorial curation (PRD sections 6 and 9.2).
 *
 * PLACEHOLDER — which items are featured/recommended per category.
 * Later these become editorial fields in the database; for now they are
 * id lists in the data layer, read only through these exports.
 */

/** Subcategories from PRD section 6, in display order per category. */
export type Subcategory = {
  id: string;
  label: string;
  categoryId: string;
};

export const subcategories: Subcategory[] = [
  // Create & Capture (PRD 6.1)
  { id: "sub-photography", label: "Photography", categoryId: "cat-create-capture" }, // PLACEHOLDER
  { id: "sub-digital-art", label: "Digital art", categoryId: "cat-create-capture" }, // PLACEHOLDER
  { id: "sub-drawing-illustration", label: "Drawing and illustration", categoryId: "cat-create-capture" }, // PLACEHOLDER
  { id: "sub-graphic-design", label: "Graphic design", categoryId: "cat-create-capture" }, // PLACEHOLDER
  { id: "sub-creative-software", label: "Creative software and equipment", categoryId: "cat-create-capture" }, // PLACEHOLDER

  // Read & Discover (PRD 6.2)
  { id: "sub-fiction", label: "Fiction", categoryId: "cat-read-discover" }, // PLACEHOLDER
  { id: "sub-non-fiction", label: "Non-fiction", categoryId: "cat-read-discover" }, // PLACEHOLDER
  { id: "sub-genres-authors", label: "Genres and authors", categoryId: "cat-read-discover" }, // PLACEHOLDER
  { id: "sub-e-readers", label: "E-readers", categoryId: "cat-read-discover" }, // PLACEHOLDER
  { id: "sub-reading-apps", label: "Reading apps and resources", categoryId: "cat-read-discover" }, // PLACEHOLDER

  // Play & Explore (PRD 6.3)
  { id: "sub-pc-gaming", label: "PC gaming", categoryId: "cat-play-explore" }, // PLACEHOLDER
  { id: "sub-console-gaming", label: "Console gaming", categoryId: "cat-play-explore" }, // PLACEHOLDER
  { id: "sub-mobile-gaming", label: "Mobile gaming", categoryId: "cat-play-explore" }, // PLACEHOLDER
  { id: "sub-board-games", label: "Board games", categoryId: "cat-play-explore" }, // PLACEHOLDER
  { id: "sub-gaming-accessories", label: "Gaming accessories", categoryId: "cat-play-explore" }, // PLACEHOLDER
  { id: "sub-gaming-platforms", label: "Gaming platforms", categoryId: "cat-play-explore" }, // PLACEHOLDER
];

/** Featured discovery per category (shown large at the top of the page). */
export const featuredItemByCategory: Record<string, string> = {
  "cat-create-capture": "disc-film-photography", // PLACEHOLDER
  "cat-read-discover": "disc-fiction-starter", // PLACEHOLDER
  "cat-play-explore": "disc-board-games-two-players", // PLACEHOLDER
};

/**
 * "Recommended content" per category. Explicitly listed and disjoint from
 * each category's featured item.
 */
export const recommendedIdsByCategory: Record<string, string[]> = {
  "cat-create-capture": ["disc-digital-art-budget", "disc-graphic-design-basics", "disc-smartphone-photography"], // PLACEHOLDER
  "cat-read-discover": ["disc-ereader-comparison", "disc-reading-apps", "disc-reading-habit"], // PLACEHOLDER
  "cat-play-explore": ["disc-pc-gaming-starter", "disc-mobile-gems", "disc-keyboards-mechanical"], // PLACEHOLDER
};

/** "Related guides" per category — a subset of the category's guides. */
export const relatedGuideIdsByCategory: Record<string, string[]> = {
  "cat-create-capture": ["disc-smartphone-photography", "disc-graphic-design-basics"], // PLACEHOLDER
  "cat-read-discover": ["disc-reading-habit", "disc-ereader-comparison"], // PLACEHOLDER
  "cat-play-explore": ["disc-pc-gaming-starter", "disc-keyboards-mechanical"], // PLACEHOLDER
};

export function getSubcategoriesByCategory(categoryId: string): Subcategory[] {
  return subcategories.filter((sub) => sub.categoryId === categoryId);
}
