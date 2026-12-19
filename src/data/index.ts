/**
 * Barrel export for the data layer.
 *
 * Components import content only from here (or the specific files), never
 * hardcode it, so a database can replace this layer later.
 */

export {
  categories,
  getCategoryById,
  getCategoryBySlug,
  getCategoriesSorted,
} from "./categories";

export {
  discoveryItems,
  getDiscoveryItemById,
  getDiscoveryItemBySlug,
  getDiscoveryItemsByCategory,
  getRecentDiscoveryItems,
  getAllDiscoveryItemSlugs,
} from "./discoveryItems";

export { products, getProductById, getProductsByIds } from "./products";

export {
  comparisons,
  getComparisonById,
  getComparisonBySlug,
  getAllComparisonSlugs,
} from "./comparisons";

export { articles, getArticleById, getArticleBySlug } from "./articles";

export {
  curatedDiscoveryIds,
  editorPickIds,
  recentDiscoveryIds,
  popularComparisonSlugs,
} from "./editorial";

export {
  subcategories,
  getSubcategoriesByCategory,
  featuredItemByCategory,
  recommendedIdsByCategory,
  relatedGuideIdsByCategory,
} from "./categoryContent";
export type { Subcategory } from "./categoryContent";
