import type { DiscoveryItem, Comparison } from "@/types";
import type { Guide } from "@/lib/guides";

/** A searchable record on the /discover page: discovery item, comparison or guide. */
export type SearchRecord = {
  kind: "discovery" | "comparison" | "guide";
  id: string;
  title: string;
  slug: string;
  href: string;
  description: string;
  image?: string;
  /** Human label, e.g. "Guide", "List", "Comparison". */
  typeLabel: string;
  categoryId?: string;
  tags: string[];
  /** Extra text considered by search but not shown. */
  keywords: string;
};

const contentTypeLabels: Record<string, string> = {
  guide: "Guide",
  list: "List",
  story: "Story",
  tip: "Tip",
  article: "Article",
};

export function contentTypeLabel(type: string): string {
  return contentTypeLabels[type] ?? type;
}

/**
 * Flattens discoveries and comparisons into one searchable list.
 * Built once per request on the server, passed to the client explorer.
 */
export function buildSearchRecords(
  items: DiscoveryItem[],
  comparisons: Comparison[],
  guides: Guide[] = [],
): SearchRecord[] {
  const itemRecords: SearchRecord[] = items.map((item) => ({
    kind: "discovery",
    id: item.id,
    title: item.title,
    slug: item.slug,
    href: `/discover/${item.slug}`,
    description: item.description,
    image: item.image,
    typeLabel: contentTypeLabel(item.contentType),
    categoryId: item.categoryId,
    tags: item.tags,
    keywords: item.tags.join(" "),
  }));

  const comparisonRecords: SearchRecord[] = comparisons.map((comparison) => ({
    kind: "comparison",
    id: comparison.id,
    title: comparison.title,
    slug: comparison.slug,
    href: `/compare/${comparison.slug}`,
    description: comparison.summary,
    typeLabel: "Comparison",
    tags: [],
    keywords: "vs versus compare comparison",
  }));

  const guideRecords: SearchRecord[] = guides.map((guide) => ({
    kind: "guide",
    id: `guide-${guide.slug}`,
    title: guide.title,
    slug: guide.slug,
    href: `/guides/${guide.slug}`,
    description: guide.excerpt,
    image: guide.featuredImage,
    typeLabel: "Guide",
    categoryId: guide.categoryId,
    tags: guide.tags,
    keywords: guide.tags.join(" "),
  }));

  return [...itemRecords, ...comparisonRecords, ...guideRecords];
}

/** Distinct tags across discovery items, alphabetised for the filter UI. */
export function getAllTags(items: DiscoveryItem[]): string[] {
  return [...new Set(items.flatMap((item) => item.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
}
