import type { DiscoveryItem } from "@/types";

/**
 * PLACEHOLDER CONTENT — all titles, descriptions, tags and dates below are
 * temporary sample copy for development and design review. Replace with
 * real content.
 */

export const discoveryItems: DiscoveryItem[] = [
  // ── Create & Capture ────────────────────────────────────────────────
  {
    id: "disc-film-photography",
    title: "Getting started with film photography", // PLACEHOLDER
    slug: "getting-started-with-film-photography", // PLACEHOLDER
    description:
      "Everything you need to shoot your first roll — choosing a cheap starter camera, metering without a light meter, and getting film developed without overpaying.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    contentType: "guide",
    tags: ["photography", "film", "beginner"], // PLACEHOLDER
    publishedAt: "2026-11-10", // PLACEHOLDER
    relatedItems: ["disc-digital-art-budget", "disc-drawing-daily"],
  },
  {
    id: "disc-digital-art-budget",
    title: "Digital art on a budget", // PLACEHOLDER
    slug: "digital-art-on-a-budget", // PLACEHOLDER
    description:
      "Free and low-cost apps, budget tablets and second-hand pens that let you start drawing digitally for less than the price of a sketchbook set.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    contentType: "guide",
    tags: ["digital art", "drawing", "budget"], // PLACEHOLDER
    publishedAt: "2026-11-18", // PLACEHOLDER
    relatedItems: ["disc-drawing-daily", "disc-graphic-design-basics"],
  },
  {
    id: "disc-graphic-design-basics",
    title: "Graphic design basics for hobbyists", // PLACEHOLDER
    slug: "graphic-design-basics-for-hobbyists", // PLACEHOLDER
    description:
      "Type, colour and layout explained without the jargon — enough theory to make your birthday invitations and side projects look intentional.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    contentType: "article",
    tags: ["graphic design", "fundamentals"], // PLACEHOLDER
    publishedAt: "2026-11-25", // PLACEHOLDER
    relatedItems: ["disc-digital-art-budget"],
  },

  // ── Read & Discover ─────────────────────────────────────────────────
  {
    id: "disc-ereader-comparison",
    title: "Do you actually need an e-reader?", // PLACEHOLDER
    slug: "do-you-actually-need-an-e-reader", // PLACEHOLDER
    description:
      "When an e-reader beats a phone or a paper book — eye comfort, battery life, library apps — and when it's an expensive bookmark.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    contentType: "guide",
    tags: ["e-readers", "reading", "buying advice"], // PLACEHOLDER
    publishedAt: "2026-11-12", // PLACEHOLDER
    relatedItems: ["disc-reading-apps"],
  },
  {
    id: "disc-reading-apps",
    title: "Five reading apps worth keeping on your phone", // PLACEHOLDER
    slug: "five-reading-apps-worth-keeping", // PLACEHOLDER
    description:
      "Library borrowing, track-your-reading and read-later apps that respect your attention — ranked by how quickly you'd miss them.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    contentType: "list",
    tags: ["apps", "reading", "curated"], // PLACEHOLDER
    publishedAt: "2026-11-20", // PLACEHOLDER
    relatedItems: ["disc-ereader-comparison", "disc-fiction-starter"],
  },
  {
    id: "disc-fiction-starter",
    title: "Getting back into reading fiction", // PLACEHOLDER
    slug: "getting-back-into-reading-fiction", // PLACEHOLDER
    description:
      "A gentle restart plan for lapsed readers: short books, permission to quit, and how to find what you actually feel like reading.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    contentType: "story",
    tags: ["fiction", "habits"], // PLACEHOLDER
    publishedAt: "2026-11-28", // PLACEHOLDER
    relatedItems: ["disc-reading-apps"],
  },

  // ── Play & Explore ──────────────────────────────────────────────────
  {
    id: "disc-board-games-two-players",
    title: "Five board games made for two players", // PLACEHOLDER
    slug: "five-board-games-made-for-two-players", // PLACEHOLDER
    description:
      "Tight, replayable games that shine at a table of two — no forced three-player variants, no forty-minute rule debates.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    contentType: "list",
    tags: ["board games", "two-player", "curated"], // PLACEHOLDER
    publishedAt: "2026-11-14", // PLACEHOLDER
    relatedItems: ["disc-pc-gaming-starter", "disc-mobile-gems"],
  },
  {
    id: "disc-pc-gaming-starter",
    title: "PC gaming without a gaming PC", // PLACEHOLDER
    slug: "pc-gaming-without-a-gaming-pc", // PLACEHOLDER
    description:
      "What a modest laptop can actually run in 2026, which storefronts give games away free, and when cloud gaming is worth the latency.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    contentType: "guide",
    tags: ["pc gaming", "budget"], // PLACEHOLDER
    publishedAt: "2026-11-22", // PLACEHOLDER
    relatedItems: ["disc-board-games-two-players"],
  },
  {
    id: "disc-mobile-gems",
    title: "Mobile games that respect your time", // PLACEHOLDER
    slug: "mobile-games-that-respect-your-time", // PLACEHOLDER
    description:
      "Premium and fair-free-to-play mobile games with no energy timers, no ads mid-puzzle and no guilt — just good design in short sessions.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    contentType: "list",
    tags: ["mobile", "curated"], // PLACEHOLDER
    publishedAt: "2026-11-30", // PLACEHOLDER
    relatedItems: ["disc-pc-gaming-starter"],
  },

  // ── December additions (used by "Recently added" on the homepage) ──
  {
    id: "disc-smartphone-photography",
    title: "Smartphone photography, taken seriously", // PLACEHOLDER
    slug: "smartphone-photography-taken-seriously", // PLACEHOLDER
    description:
      "Composition, light and editing habits that make phone photos look intentional — no new camera required.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    contentType: "tip",
    tags: ["photography", "smartphone", "fundamentals"], // PLACEHOLDER
    publishedAt: "2026-12-02", // PLACEHOLDER
    relatedItems: ["disc-film-photography", "disc-graphic-design-basics"],
  },
  {
    id: "disc-reading-habit",
    title: "How to build a reading habit that sticks", // PLACEHOLDER
    slug: "how-to-build-a-reading-habit-that-sticks", // PLACEHOLDER
    description:
      "Small, boring, effective changes — where books live in your home, when to read, and why goals quietly ruin it.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    contentType: "guide",
    tags: ["reading", "habits"], // PLACEHOLDER
    publishedAt: "2026-12-03", // PLACEHOLDER
    relatedItems: ["disc-fiction-starter", "disc-reading-apps"],
  },
  {
    id: "disc-keyboards-mechanical",
    title: "Mechanical keyboards, explained without the rabbit hole", // PLACEHOLDER
    slug: "mechanical-keyboards-explained", // PLACEHOLDER
    description:
      "Switches, sizes and sound, minus the forum lore — what actually changes feel, and what's just hobbyist folklore.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    contentType: "guide",
    tags: ["accessories", "pc gaming", "beginner"], // PLACEHOLDER
    publishedAt: "2026-12-04", // PLACEHOLDER
    relatedItems: ["disc-pc-gaming-starter", "disc-mobile-gems"],
  },
];

export function getDiscoveryItemById(id: string): DiscoveryItem | undefined {
  return discoveryItems.find((item) => item.id === id);
}

export function getDiscoveryItemBySlug(slug: string): DiscoveryItem | undefined {
  return discoveryItems.find((item) => item.slug === slug);
}

export function getAllDiscoveryItemSlugs(): string[] {
  return discoveryItems.map((item) => item.slug);
}

export function getDiscoveryItemsByCategory(categoryId: string): DiscoveryItem[] {
  return discoveryItems
    .filter((item) => item.categoryId === categoryId)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getRecentDiscoveryItems(count: number): DiscoveryItem[] {
  return [...discoveryItems]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, count);
}
