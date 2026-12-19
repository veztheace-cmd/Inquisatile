# Inquisatile — Build Progress

Working notes for continuing development. Keep this file updated as steps complete.

## Status (updated 2026-12-05)

- **Step 1 — Setup and design system: DONE, approved.**
  Next.js 15.1.9 / React 19.0.1 (patched for CVE-2025-66478), TypeScript, Tailwind 3.
  Palette + Manrope/Inter fonts configured. All base components built.
  Temporary /styleguide page exists — do not remove until homepage is approved.
- **Step 2 — Types and sample data: DONE, checks passed.**
  Types in src/types match PRD section 13. Sample data in src/data:
  3 categories, 9 discovery items, 4 placeholder products (needed because
  Comparison references productIds), 2 comparisons (DSLR vs Mirrorless,
  PC vs Console). All placeholder content marked with comments.
- **Step 3 — Homepage: DONE, approved 2026-12-05.**
  All 9 PRD section-8 sections in order. Nav shows 5 PRD items; Search
  focuses hero search on homepage, links to /discover elsewhere.
  Curation via src/data/editorial.ts (becomes DB fields later).
  /styleguide removed after approval. 12 discovery items total; sections
  disjoint. Contrast tokens sage-dark (#446146) / amber-dark (#8A5516) for
  small text; brand sage/amber kept for backgrounds.
- **Step 4 — Category pages: DONE, approved 2026-12-05.**
- **Step 5 — Discover + detail pages: DONE, approved 2026-12-05.**
  /discover: client DiscoverExplorer (fuse.js — only new dep) with search
  across discoveries + comparisons, category/type/tag filters, URL state
  (?q=&category=&type=&tag=), debounced input, friendly empty state.
  Hero SearchBar now pushes /discover?q=…; navbar Search focuses hero
  input (home), explorer input (/discover), or links to /discover.
  /discover/[slug]: generateStaticParams, unique metadata, breadcrumb,
  featured image, PLACEHOLDER body sections, related discoveries/guides/
  comparisons (category-matched). Friendly not-found.tsx (404) added.
- **Step 6 — Comparison pages: DONE, approved 2026-12-05.**
- **Step 7 — Guides: BUILT, awaiting user review.**
  Guides as Markdown+frontmatter in src/content/guides (10 placeholder
  guides, ~3 sections each). Loader src/lib/guides.ts (gray-matter,
  server-only, reading time at ~200wpm). New deps: gray-matter,
  react-markdown, remark-gfm. /guides index: intro + server-side category
  filter via ?category= + GuideCard grid. /guides/[slug]: article layout
  (breadcrumb, category chip, reading time, dates, featured image, 65ch
  prose with styled headings/lists/tables/blockquotes/links, tags, link
  back to category), related guides + category-matched comparisons,
  generateStaticParams + unique meta + 404. Wired: /discover search
  includes guides ("Guide" label); category pages' guides section uses
  real GuideCards; homepage gained "Guides to get you started" section
  (3 newest) before newsletter.

## Key decisions

- Category slugs use PRD routes: /categories/create-capture, read-discover, play-explore.
- Newsletter ("The Curious List") is UI-only per PRD 9.6 (P1 — no backend yet).
- Comparison cards show generic "Option A/B" labels until products have
  short display names and images.
- next.config.ts allowlists images.unsplash.com (temporary, for sample imagery).
- CLAUDE.md is the durable spec; docs/PRD.md is the full requirements doc.
  Only build P0 unless the user asks. Newsletter, search backend, accounts
  and collections are NOT part of the current build.

## Next steps (suggested order, per PRD roadmap)

1. User reviews guide pages (step 7).
2. Real content: replace placeholder guides + discovery bodies + comparison
   specs/prices + "Our take" recommendations (PRD section 11's 15 pieces).
3. SEO: sitemap, robots.txt, structured data, canonical URLs (PRD 14).
4. Legal pages: real Privacy Policy + Affiliate Disclosure content.
5. Newsletter backend (P1, when ready), analytics events (PRD 16).
