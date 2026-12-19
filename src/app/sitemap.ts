import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import {
  discoveryItems,
  getAllDiscoveryItemSlugs,
  comparisons,
  getAllComparisonSlugs,
  categories,
} from "@/data";
import { getAllGuideSlugs, getGuides } from "@/lib/guides";

/**
 * Sitemap generation (Step 9.3).
 *
 * Includes:
 * - Homepage
 * - Main sections: /discover, /compare, /guides
 * - All category pages: /categories/[slug]
 * - All discovery detail pages: /discover/[slug]
 * - All comparison detail pages: /compare/[slug]
 * - All guide pages: /guides/[slug]
 * - Site pages: /about, /contact, /privacy, /affiliate-disclosure
 *
 * Uses each item's updatedAt/lastUpdated/publishedAt as lastModified.
 * Built from the same data the pages use so new content appears automatically.
 */

function toDateSafe(dateString: string): Date {
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? new Date() : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const urls: MetadataRoute.Sitemap = [];

  // 1. Homepage
  urls.push({
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  });

  // 2. Main sections
  urls.push(
    {
      url: `${baseUrl}/discover`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    }
  );

  // 3. Category pages
  categories.forEach((category) => {
    urls.push({
      url: `${baseUrl}/categories/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  // 4. Discovery detail pages
  getAllDiscoveryItemSlugs().forEach((slug) => {
    const item = discoveryItems.find((d) => d.slug === slug);
    if (item) {
      urls.push({
        url: `${baseUrl}/discover/${slug}`,
        lastModified: toDateSafe(item.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  });

  // 5. Comparison detail pages
  getAllComparisonSlugs().forEach((slug) => {
    const comparison = comparisons.find((c) => c.slug === slug);
    if (comparison) {
      urls.push({
        url: `${baseUrl}/compare/${slug}`,
        lastModified: toDateSafe(comparison.lastUpdated),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  });

  // 6. Guide pages
  getAllGuideSlugs().forEach((slug) => {
    const guide = getGuides().find((g) => g.slug === slug);
    if (guide) {
      // Use updatedAt if different from publishedAt, otherwise publishedAt
      const lastModified = guide.updatedAt && guide.updatedAt !== guide.publishedAt
        ? toDateSafe(guide.updatedAt)
        : toDateSafe(guide.publishedAt);
      urls.push({
        url: `${baseUrl}/guides/${slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  });

  // 7. Site pages
  const sitePages = [
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/affiliate-disclosure", priority: 0.3 },
  ];

  sitePages.forEach(({ path, priority }) => {
    urls.push({
      url: `${baseUrl}${path}`,
      lastModified: toDateSafe(siteConfig.policyLastUpdated),
      changeFrequency: "yearly",
      priority,
    });
  });

  return urls;
}