import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Guide content loader (PRD 9.1, 11).
 *
 * Guides are Markdown files with frontmatter in src/content/guides.
 * Fields follow the Article type from src/types. The loader is server-only
 * (uses node:fs) and results are passed to components as plain data, so a
 * database can replace this layer later.
 */

export type GuideMeta = {
  slug: string;
  title: string;
  excerpt: string;
  featuredImage?: string;
  categoryId: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  /** Estimated reading time in whole minutes (~200 wpm). */
  readingTimeMinutes: number;
};

export type Guide = GuideMeta & {
  /** Raw Markdown body, rendered with react-markdown on the detail page. */
  body: string;
};

const GUIDES_DIR = path.join(process.cwd(), "src", "content", "guides");

function estimateReadingTime(body: string): number {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function parseGuideFile(fileName: string): Guide | null {
  const fullPath = path.join(GUIDES_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const slug = data.slug ?? fileName.replace(/\.md$/, "");
  if (!data.title || !data.excerpt || !data.categoryId) {
    // Skip malformed files rather than crashing the build.
    return null;
  }

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    featuredImage: data.featuredImage,
    categoryId: data.categoryId,
    tags: Array.isArray(data.tags) ? data.tags : [],
    publishedAt: data.publishedAt ?? "",
    updatedAt: data.updatedAt ?? data.publishedAt ?? "",
    readingTimeMinutes: estimateReadingTime(content),
    body: content,
  };
}

function readGuides(): Guide[] {
  if (!fs.existsSync(GUIDES_DIR)) return [];
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(parseGuideFile)
    .filter((guide): guide is Guide => guide !== null)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** All guides, newest first. */
export function getGuides(): Guide[] {
  return readGuides();
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return readGuides().find((guide) => guide.slug === slug);
}

export function getAllGuideSlugs(): string[] {
  return readGuides().map((guide) => guide.slug);
}

export function getGuidesByCategory(categoryId: string): Guide[] {
  return readGuides().filter((guide) => guide.categoryId === categoryId);
}
