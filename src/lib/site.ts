/**
 * Site-wide configuration (Step 8).
 *
 * Edit these values in one place; all pages read from this module.
 * Replace placeholder values when the domain, email and legal dates are finalised.
 */

export const siteConfig = {
  /** Display name used in <title>, meta, footer, etc. */
  siteName: "Inquisatile",
  /** Tagline used in hero, meta, footer, etc. */
  tagline: "Find something worth exploring.",
  /** Full URL (production) — placeholder until domain is connected. */
  siteUrl: "https://inquisatile.example.com",
  /** Contact email shown on /contact and used in mailto links. */
  contactEmail: "hello@example.com",
  /** Date shown on legal pages; update when policies change. */
  policyLastUpdated: "2026-12-05",
} as const;

export type SiteConfig = typeof siteConfig;

/** Base URL for metadata, canonical URLs, sitemap, robots, OG images, etc. */
export const metadataBase = new URL(siteConfig.siteUrl);