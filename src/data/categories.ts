import type { Category } from "@/types";

/**
 * PLACEHOLDER CONTENT — all names, descriptions and slugs below are temporary
 * sample copy for development and design review. Replace with real content.
 */

export const categories: Category[] = [
  {
    id: "cat-create-capture",
    name: "Create & Capture", // PLACEHOLDER
    slug: "create-capture", // PLACEHOLDER
    description:
      "Photography, digital art, drawing and graphic design — hobbies for making things worth keeping.", // PLACEHOLDER
    displayOrder: 1,
  },
  {
    id: "cat-read-discover",
    name: "Read & Discover", // PLACEHOLDER
    slug: "read-discover", // PLACEHOLDER
    description:
      "Fiction, non-fiction, e-readers and reading apps — hobbies for curious minds and quiet evenings.", // PLACEHOLDER
    displayOrder: 2,
  },
  {
    id: "cat-play-explore",
    name: "Play & Explore", // PLACEHOLDER
    slug: "play-explore", // PLACEHOLDER
    description:
      "PC, console, mobile and board games, plus the accessories that make them better.", // PLACEHOLDER
    displayOrder: 3,
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoriesSorted(): Category[] {
  return [...categories].sort((a, b) => a.displayOrder - b.displayOrder);
}
