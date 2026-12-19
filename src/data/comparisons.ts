import type { Comparison } from "@/types";

/**
 * PLACEHOLDER CONTENT — all criteria, summaries, pros/cons, alternatives and
 * dates below are temporary sample copy for development and design review.
 * Replace with real, researched comparisons before launch.
 */

export const comparisons: Comparison[] = [
  {
    id: "comp-dslr-vs-mirrorless",
    title: "DSLR vs Mirrorless: which camera should you start with?", // PLACEHOLDER
    slug: "dslr-vs-mirrorless", // PLACEHOLDER
    productIds: ["prod-entry-dslr", "prod-entry-mirrorless"],
    comparisonCriteria: [
      {
        label: "Image quality", // PLACEHOLDER
        description:
          "Both use similar APS-C sensors, so photo quality is close — the differences are mostly in how you shoot, not the shots themselves.", // PLACEHOLDER
      },
      {
        label: "Size and weight", // PLACEHOLDER
        description:
          "Mirrorless bodies are smaller and lighter, which matters more than it sounds on a day-long walk with a camera bag.", // PLACEHOLDER
      },
      {
        label: "Lenses and future", // PLACEHOLDER
        description:
          "DSLR lens mounts are winding down; mirrorless mounts are where new lenses and features are landing.", // PLACEHOLDER
      },
      {
        label: "Battery life", // PLACEHOLDER
        description:
          "Optical viewfinders sip power — DSLRs typically last noticeably longer per charge.", // PLACEHOLDER
      },
      {
        label: "Viewfinder experience", // PLACEHOLDER
        description:
          "Optical (DSLR) shows the scene as your eye does; electronic (mirrorless) previews exposure and settings before you shoot.", // PLACEHOLDER
      },
      {
        label: "Autofocus for video", // PLACEHOLDER
        description:
          "Mirrorless cameras generally focus faster and more smoothly while recording video.", // PLACEHOLDER
      },
      {
        label: "Price", // PLACEHOLDER
        description:
          "Used DSLRs are the cheapest serious camera you can buy; new mirrorless kits cost more but hold value better.", // PLACEHOLDER
      },
    ],
    summary:
      "A plain-language look at image quality, size, lens choice and price for first-time buyers.", // PLACEHOLDER
    prosAndCons: [
      {
        productId: "prod-entry-dslr",
        pros: [
          "Cheapest way into a serious camera", // PLACEHOLDER
          "Long battery life", // PLACEHOLDER
          "Huge second-hand lens market", // PLACEHOLDER
          "Optical viewfinder with zero lag", // PLACEHOLDER
        ],
        cons: [
          "Bulkier to carry all day", // PLACEHOLDER
          "Few new lenses being released", // PLACEHOLDER
          "Slower autofocus for video", // PLACEHOLDER
        ],
      },
      {
        productId: "prod-entry-mirrorless",
        pros: [
          "Compact and light", // PLACEHOLDER
          "Where new lenses and features arrive first", // PLACEHOLDER
          "Great video autofocus", // PLACEHOLDER
          "See exposure before you shoot", // PLACEHOLDER
        ],
        cons: [
          "Higher starting price", // PLACEHOLDER
          "Shorter battery life", // PLACEHOLDER
          "Smaller second-hand market", // PLACEHOLDER
        ],
      },
    ],
    alternatives: ["Used DSLR from a reputable seller", "Bridge camera as a low-commitment option"], // PLACEHOLDER
    lastUpdated: "2026-12-01", // PLACEHOLDER
  },
  {
    id: "comp-pc-vs-console-gaming",
    title: "PC Gaming vs Console Gaming", // PLACEHOLDER
    slug: "pc-vs-console-gaming", // PLACEHOLDER
    productIds: ["prod-midrange-pc", "prod-home-console"],
    comparisonCriteria: [
      {
        label: "Upfront cost", // PLACEHOLDER
        description:
          "Consoles win on sticker price; a comparable PC costs more but doubles as a general-purpose computer.", // PLACEHOLDER
      },
      {
        label: "Game prices", // PLACEHOLDER
        description:
          "PC storefronts discount aggressively and subscription libraries are strong; console game prices drop more slowly.", // PLACEHOLDER
      },
      {
        label: "Convenience", // PLACEHOLDER
        description:
          "Consoles just work: no drivers, no settings menus, couch-friendly. PCs need occasional tinkering.", // PLACEHOLDER
      },
      {
        label: "Performance ceiling", // PLACEHOLDER
        description:
          "High-end PCs render at higher resolutions and frame rates; consoles target a fixed, well-optimised experience.", // PLACEHOLDER
      },
      {
        label: "Longevity and upgrades", // PLACEHOLDER
        description:
          "A PC grows with your budget — swap a GPU and it's current again. A console is fixed until the next generation.", // PLACEHOLDER
      },
      {
        label: "Game library breadth", // PLACEHOLDER
        description:
          "PCs run decades of games including strategy, sims and mods; consoles focus on curated, controller-first libraries and exclusives.", // PLACEHOLDER
      },
    ],
    summary:
      "Upfront cost, game prices, comfort and upgrade paths compared for new players.", // PLACEHOLDER
    prosAndCons: [
      {
        productId: "prod-midrange-pc",
        pros: [
          "Cheapest games over time", // PLACEHOLDER
          "Upgradeable part by part", // PLACEHOLDER
          "Doubles as a work computer", // PLACEHOLDER
          "Huge back catalogue and mod support", // PLACEHOLDER
        ],
        cons: [
          "Higher upfront cost", // PLACEHOLDER
          "Occasional technical fiddling", // PLACEHOLDER
          "Less couch-friendly by default", // PLACEHOLDER
        ],
      },
      {
        productId: "prod-home-console",
        pros: [
          "Lower upfront cost", // PLACEHOLDER
          "Zero-setup convenience", // PLACEHOLDER
          "Strong exclusive titles", // PLACEHOLDER
          "Consistent, optimised performance", // PLACEHOLDER
        ],
        cons: [
          "Games stay pricier for longer", // PLACEHOLDER
          "No meaningful upgrades mid-generation", // PLACEHOLDER
          "Paid online multiplayer", // PLACEHOLDER
        ],
      },
    ],
    alternatives: ["Cloud gaming on an existing laptop", "Handheld consoles for play anywhere"], // PLACEHOLDER
    lastUpdated: "2026-12-01", // PLACEHOLDER
  },
  {
    id: "comp-books-vs-ebooks",
    title: "Physical Books vs E-books", // PLACEHOLDER
    slug: "physical-books-vs-ebooks", // PLACEHOLDER
    productIds: ["prod-paperback-book", "prod-ereader-device"],
    comparisonCriteria: [
      {
        label: "Reading comfort", // PLACEHOLDER
        description:
          "Paper is easy on the eyes and tangibly satisfying; e-ink screens come close, especially with adjustable font size and built-in light.", // PLACEHOLDER
      },
      {
        label: "Cost over time", // PLACEHOLDER
        description:
          "An e-reader pays for itself if you buy several books a month; library cards and used books keep paper competitive.", // PLACEHOLDER
      },
      {
        label: "Portability", // PLACEHOLDER
        description:
          "One device carries thousands of titles — a decisive win for travel and commutes.", // PLACEHOLDER
      },
      {
        label: "Retention and focus", // PLACEHOLDER
        description:
          "Many readers report better focus and recall with paper; e-readers beat phones and tablets on distraction either way.", // PLACEHOLDER
      },
      {
        label: "Ownership and access", // PLACEHOLDER
        description:
          "Physical books can be lent, resold and shelved; e-books are licensed and can be revoked — worth knowing before you build a library.", // PLACEHOLDER
      },
      {
        label: "Notes and highlights", // PLACEHOLDER
        description:
          "Margin notes are easier on paper; e-readers make highlights searchable and exportable.", // PLACEHOLDER
      },
    ],
    summary:
      "Comfort, cost, portability and what 'owning' a book means, compared for readers deciding how to read more.", // PLACEHOLDER
    prosAndCons: [
      {
        productId: "prod-paperback-book",
        pros: [
          "No screen, no battery, no distractions", // PLACEHOLDER
          "Can be lent, resold and collected", // PLACEHOLDER
          "Feels great to read and display", // PLACEHOLDER
        ],
        cons: [
          "Heavy in bulk when travelling", // PLACEHOLDER
          "Costs add up if you buy new", // PLACEHOLDER
          "Needs good lighting", // PLACEHOLDER
        ],
      },
      {
        productId: "prod-ereader-device",
        pros: [
          "Thousands of books in one light device", // PLACEHOLDER
          "Adjustable font size and built-in light", // PLACEHOLDER
          "Cheaper e-books and library apps", // PLACEHOLDER
          "Instant dictionary and highlights", // PLACEHOLDER
        ],
        cons: [
          "Upfront device cost", // PLACEHOLDER
          "You license e-books, you don't own them", // PLACEHOLDER
          "Another gadget to charge", // PLACEHOLDER
        ],
      },
    ],
    alternatives: ["Library apps for free e-books and audiobooks", "Used bookshops for cheap paperbacks"], // PLACEHOLDER
    lastUpdated: "2026-12-05", // PLACEHOLDER
  },
  {
    id: "comp-fiction-vs-non-fiction",
    title: "Fiction vs Non-fiction: Which Should You Read?",
    slug: "fiction-vs-non-fiction",
    productIds: [],
    conceptContenders: [
      {
        id: "fiction",
        label: "Fiction",
        description: "Invented stories: novels, short stories, fantasy, mystery, science fiction, literary fiction and more. The aim is to tell a story and create an experience.",
        placeholderLabel: "Fiction",
      },
      {
        id: "non-fiction",
        label: "Non-fiction",
        description: "Writing about real subjects: history, science, biography, memoir, essays, self-help, business and more. The aim is to inform, explain or argue.",
        placeholderLabel: "Non-fiction",
      },
    ],
    comparisonCriteria: [
      {
        label: "Main purpose",
        description: "Tell a story and create an experience vs. Explain, inform or argue about the real world",
      },
      {
        label: "Reading experience",
        description: "Immersive; you follow a plot and characters vs. Focused; you follow ideas and evidence",
      },
      {
        label: "How to read it",
        description: "Usually front to back, since the story builds vs. Front to back or selectively, since chapters are often self-contained",
      },
      {
        label: "Pace",
        description: "Often pulls you forward with momentum vs. Often needs pauses to think and take notes",
      },
      {
        label: "What you gain",
        description: "Enjoyment, perspective, language and imagination vs. Knowledge, practical skills and new frames for thinking",
      },
      {
        label: "Retention",
        description: "Plot and characters stick; facts are not the point vs. Facts stick better when you take notes and apply them",
      },
      {
        label: "Good for new readers",
        description: "Page-turners with short chapters are easy to start vs. Short, conversational books are easy to start; dense ones are not",
      },
      {
        label: "Fits into short sessions",
        description: "Possible, but you may want longer stretches to stay immersed vs. Easy to dip in and out of",
      },
    ],
    summary:
      "Two ways of reading that do different jobs. Here is how they differ, what each is good for, and why you rarely have to choose.",
    prosAndCons: [
      {
        productId: "fiction",
        pros: [
          "Easy to get lost in, which makes reading feel like relaxation instead of work",
          "Lets you see the world through other people's eyes",
          "Builds vocabulary and an ear for language without feeling like study",
          "Wide range of genres means there is almost always something for you",
        ],
        cons: [
          "You may feel you gain nothing 'useful' (though that is a matter of view)",
          "Long novels need sustained time, and breaks can make you lose the thread",
          "Quality varies widely, and it can take a few tries to find authors you like",
        ],
      },
      {
        productId: "non-fiction",
        pros: [
          "Gives you knowledge and ideas you can apply",
          "Easy to read selectively: skim chapters, read what you need",
          "Good for exploring a hobby or career interest",
          "Many books are written to be read in short bursts",
        ],
        cons: [
          "Can be dense and demanding, especially on unfamiliar topics",
          "Some books stretch one idea across many pages",
          "Quality and accuracy vary, so it is worth checking an author's sources",
          "It is easy to finish a book and remember little unless you take notes",
        ],
      },
    ],
    alternatives: [
      "Narrative non-fiction and memoir, which read like stories but are true",
      "Short stories, a lighter way into fiction",
      "Graphic novels and comics, in both fiction and non-fiction",
      "Essays and poetry for shorter, more reflective reading",
      "Audiobooks, which work well for both",
    ],
    lastUpdated: "2026-12-05",
  },
  {
    id: "comp-mechanical-vs-membrane-keyboards",
    title: "Mechanical vs Membrane Keyboards: Which Is Right for You?",
    slug: "mechanical-vs-membrane-keyboards",
    productIds: [],
    conceptContenders: [
      {
        id: "mechanical",
        label: "Mechanical keyboards",
        description: "Each key has its own individual switch underneath. Switches come in different types, commonly described as linear (smooth), tactile (with a bump) and clicky (with a bump and a click sound).",
        placeholderLabel: "Mechanical",
      },
      {
        id: "membrane",
        label: "Membrane keyboards",
        description: "Pressing a key pushes a rubber dome down onto a flexible membrane layer, which registers the keystroke. This is the design used in most inexpensive keyboards, and the thin laptop-style keyboards are a close relative.",
        placeholderLabel: "Membrane",
      },
    ],
    comparisonCriteria: [
      {
        label: "How it works",
        description: "One physical switch per key vs. Rubber dome and membrane layer",
      },
      {
        label: "Typing feel",
        description: "Distinct and consistent; depends on switch type vs. Softer and often described as mushy",
      },
      {
        label: "Sound",
        description: "Can be loud, especially clicky switches; quieter options exist vs. Generally quiet",
      },
      {
        label: "Durability",
        description: "Switches are usually rated for tens of millions of keystrokes vs. Generally shorter lifespan; domes can wear",
      },
      {
        label: "Customisation",
        description: "Keycaps are often swappable; some boards let you change switches too vs. Little to none",
      },
      {
        label: "Repairability",
        description: "Individual switches can often be replaced vs. Usually replace the whole keyboard",
      },
      {
        label: "Typical price",
        description: "Generally higher, though entry-level options exist vs. Generally lower",
      },
      {
        label: "Size and weight",
        description: "Often thicker and heavier vs. Often slimmer and lighter",
      },
      {
        label: "Gaming",
        description: "Consistent keypress; many models support full key rollover vs. Fine for casual play; check the number of simultaneous keys supported",
      },
    ],
    summary:
      "How the two main keyboard types differ in feel, sound, durability and price, and which suits gaming, typing and your budget.",
    prosAndCons: [
      {
        productId: "mechanical",
        pros: [
          "Satisfying, consistent feel that many people prefer for long typing sessions",
          "Long lifespan and repairable",
          "Wide choice of switch types and layouts to suit your taste",
          "Easy to personalise with different keycaps",
        ],
        cons: [
          "Usually more expensive",
          "Can be loud, which matters in shared rooms and offices",
          "Heavier and bulkier",
          "The range of options can feel overwhelming at first",
        ],
      },
      {
        productId: "membrane",
        pros: [
          "Affordable, and easy to find",
          "Quiet, which suits shared spaces",
          "Slim and light",
          "Often comes in simple, spill-resistant designs",
        ],
        cons: [
          "Keys can feel soft or mushy",
          "Typically wears out sooner",
          "Hard to repair or customise",
          "Some budget models limit how many keys register at once, which can matter in games",
        ],
      },
    ],
    alternatives: [
      "Scissor-switch keyboards, the slim, low-travel type common in laptops, with a crisper feel than basic membrane",
      "Low-profile mechanical keyboards, which combine a slimmer design with mechanical switches",
      "Compact layouts (60% and 75%), which save desk space in either type",
      "Wireless options, available in both types",
    ],
    lastUpdated: "2026-12-05",
  },
];

export function getComparisonById(id: string): Comparison | undefined {
  return comparisons.find((comparison) => comparison.id === id);
}

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((comparison) => comparison.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((comparison) => comparison.slug);
}
