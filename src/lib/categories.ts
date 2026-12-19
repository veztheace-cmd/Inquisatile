import {
  getProductById,
  getDiscoveryItemById,
  comparisons,
} from "@/data";
import { getGuidesByCategory, getGuides } from "@/lib/guides";
import {
  getSubcategoriesByCategory,
  featuredItemByCategory,
  recommendedIdsByCategory,
} from "@/data/categoryContent";
import type { CategoryPageData } from "@/components/categories/CategoryPageTemplate";
import type { Category } from "@/types";

/**
 * Resolves everything a category page needs (PRD 9.2) from the data layer.
 * Returns undefined when the category, its featured item or curation data
 * is missing so the page can 404 cleanly.
 */
export function getCategoryPageData(category: Category): CategoryPageData | undefined {
  const featuredId = featuredItemByCategory[category.id];
  if (!featuredId) return undefined;
  const featuredItem = getDiscoveryItemById(featuredId);
  if (!featuredItem) return undefined;

  const recommendedItems = (recommendedIdsByCategory[category.id] ?? [])
    .map((id) => getDiscoveryItemById(id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined);

  // Real guides from src/content/guides, falling back to the newest guides
  // from other categories when this category has none yet.
  const categoryGuides = getGuidesByCategory(category.id);
  const relatedGuides =
    categoryGuides.length > 0
      ? categoryGuides.slice(0, 3)
      : getGuides().slice(0, 3);

  // Comparisons are relevant when any compared product belongs to this category.
  const relevantComparisons = comparisons.filter((comparison) =>
    comparison.productIds.some((productId) => {
      const product = getProductById(productId);
      return product?.categoryId === category.id;
    }),
  );

  return {
    category,
    featuredItem,
    subcategories: getSubcategoriesByCategory(category.id),
    recommendedItems,
    relatedGuides,
    comparisons: relevantComparisons,
  };
}
