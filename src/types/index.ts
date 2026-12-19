/**
 * Core content types for Inquisatile.
 *
 * These types mirror the future database schema: components read content
 * shaped like this from src/data only, so swapping in a database later
 * means replacing the data layer, not the components.
 */

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Optional for now — missing images render a placeholder. */
  image?: string;
  displayOrder: number;
};

export type DiscoveryContentType =
  | "guide"
  | "list"
  | "story"
  | "tip"
  | "article";

export type DiscoveryItem = {
  id: string;
  title: string;
  slug: string;
  description: string;
  /** Optional for now — missing images render a placeholder. */
  image?: string;
  categoryId: string;
  contentType: DiscoveryContentType;
  tags: string[];
  /** ISO 8601 date string, e.g. "2026-12-05". */
  publishedAt: string;
  /** IDs of other DiscoveryItems related to this one. */
  relatedItems: string[];
};

export type Specification = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  description: string;
  /** Optional for now — missing images render a placeholder. */
  image?: string;
  categoryId: string;
  specifications: Specification[];
  /** Numeric price without currency symbol. */
  price: number;
  /** ISO 4217 currency code, e.g. "USD". */
  currency: string;
  /** ISO 8601 date string for when the price was last checked. */
  priceVerifiedAt: string;
  /** Empty until an affiliate program is joined. */
  affiliateUrl?: string;
};

export type ComparisonCriterion = {
  label: string;
  description: string;
};

export type ProsAndCons = {
  productId: string;
  pros: string[];
  cons: string[];
};

/** A contender in a concept comparison (no product entity). */
export type ConceptContender = {
  /** Internal id used to match prosAndCons.productId. */
  id: string;
  /** Display label, e.g. "Fiction". */
  label: string;
  /** Short description shown on the contender card. */
  description: string;
  /** Label for the placeholder image. */
  placeholderLabel: string;
};

export type Comparison = {
  id: string;
  title: string;
  slug: string;
  productIds: string[];
  /** For concept comparisons (no products): the two contenders. */
  conceptContenders?: ConceptContender[];
  comparisonCriteria: ComparisonCriterion[];
  summary: string;
  prosAndCons: ProsAndCons[];
  /** PLACEHOLDER — short names of possible alternatives. */
  alternatives: string[];
  /** ISO 8601 date string for the last content review. */
  lastUpdated: string;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  /** Article body as structured blocks so rich text stays database-friendly. */
  body: string;
  /** Optional for now — missing images render a placeholder. */
  featuredImage?: string;
  categoryId: string;
  tags: string[];
  /** ISO 8601 date string. */
  publishedAt: string;
  /** ISO 8601 date string. */
  updatedAt: string;
};
