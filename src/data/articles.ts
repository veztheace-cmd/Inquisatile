import type { Article } from "@/types";

/**
 * Sample articles were not requested for this step, so this file is
 * intentionally empty of data. The Article type is defined in src/types
 * and the getter below is ready for when content lands.
 */

export const articles: Article[] = [];

export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
