/** Small formatting helpers shared by components. Data-layer safe (no React). */

import { getCategoryById } from "@/data/categories";

/** Formats an ISO 8601 date string (e.g. "2026-12-05") for display. */
export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Resolves a category id to its display name, with a safe fallback. */
export function categoryName(categoryId: string): string {
  return getCategoryById(categoryId)?.name ?? "Uncategorised";
}
