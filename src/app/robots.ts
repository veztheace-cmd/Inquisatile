import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Robots.txt generation (Step 9.4).
 *
 * Allow all crawlers, point to sitemap.
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}