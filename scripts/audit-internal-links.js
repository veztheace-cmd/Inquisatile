#!/usr/bin/env node
/**
 * Internal Linking Audit Script (Step 9.8)
 *
 * Reports:
 * 1. Guide, comparison, and discovery pages with NO inbound links
 * 2. Broken internal links
 *
 * Run with: node scripts/audit-internal-links.js
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(PROJECT_ROOT, "src");

// --- Data collection ---

/** Get all page routes from the app router */
function getAllRoutes() {
  const routes = new Set();
  const appDir = path.join(SRC_DIR, "app");

  function walk(dir, basePath = "") {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith("(") && entry.name.endsWith(")")) {
          // Route group - don't add to path
          walk(fullPath, basePath);
        } else if (entry.name.startsWith("[")) {
          // Dynamic route - add param placeholder
          const param = entry.name.slice(1, -1);
          walk(fullPath, path.join(basePath, `[${param}]`));
        } else {
          walk(fullPath, path.join(basePath, entry.name));
        }
      } else if (entry.name === "page.tsx" || entry.name === "page.ts") {
        const route = basePath || "/";
        routes.add(route);
      }
    }
  }

  walk(appDir);
  return Array.from(routes).sort();
}

/** Get all internal links from TSX/TS files */
function getAllInternalLinks() {
  const links = new Set();
  const linkPattern = /href=["'](\/[^"']*)["']/g;

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.startsWith("node_modules") && !entry.name.startsWith(".")) {
          walk(fullPath);
        }
      } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
        const content = fs.readFileSync(fullPath, "utf-8");
        let match;
        while ((match = linkPattern.exec(content)) !== null) {
          const href = match[1];
          // Only count internal links (starting with /)
          if (href.startsWith("/") && !href.startsWith("//")) {
            // Normalize: remove query strings and hashes
            const cleanHref = href.split("?")[0].split("#")[0];
            links.add(cleanHref);
          }
        }
      }
    }
  }

  walk(SRC_DIR);
  return Array.from(links).sort();
}

/** Check if a route matches a dynamic pattern */
function routeMatches(pattern, route) {
  // First replace dynamic segments with placeholders, then escape, then restore placeholders
  const placeholder = "__DYNAMIC__";
  const withPlaceholders = pattern.replace(/\[([^\]]+)\]/g, placeholder);
  // Now escape all regex special chars
  const escaped = withPlaceholders.replace(/[.+*?^${}()|[\]\\]/g, "\\$&");
  // Restore placeholders as capture groups
  const regexPattern = escaped.replace(new RegExp(placeholder, "g"), "([^/]+)");
  return new RegExp(`^${regexPattern}$`).test(route);
}

/** Get all concrete URLs for dynamic routes */
function getConcreteUrls() {
  const urls = new Set();

  // Static routes from app router
  const routes = getAllRoutes();

  // Discovery items
  try {
    const discoveryItemsContent = fs.readFileSync(
      path.join(SRC_DIR, "data", "discoveryItems.ts"),
      "utf-8"
    );
    const slugMatches = discoveryItemsContent.matchAll(/slug:\s*["']([^"']+)["']/g);
    for (const match of slugMatches) {
      urls.add(`/discover/${match[1]}`);
    }
  } catch (e) {
    console.warn("Could not read discoveryItems.ts");
  }

  // Comparisons
  try {
    const comparisonsContent = fs.readFileSync(
      path.join(SRC_DIR, "data", "comparisons.ts"),
      "utf-8"
    );
    const slugMatches = comparisonsContent.matchAll(/slug:\s*["']([^"']+)["']/g);
    for (const match of slugMatches) {
      urls.add(`/compare/${match[1]}`);
    }
  } catch (e) {
    console.warn("Could not read comparisons.ts");
  }

  // Guides - read from content directory
  try {
    const guidesDir = path.join(SRC_DIR, "content", "guides");
    if (fs.existsSync(guidesDir)) {
      const files = fs.readdirSync(guidesDir);
      for (const file of files) {
        if (file.endsWith(".md")) {
          const slug = file.replace(/\.md$/, "");
          urls.add(`/guides/${slug}`);
        }
      }
    }
  } catch (e) {
    console.warn("Could not read guides directory");
  }

  // Categories
  try {
    const categoriesContent = fs.readFileSync(
      path.join(SRC_DIR, "data", "categories.ts"),
      "utf-8"
    );
    const slugMatches = categoriesContent.matchAll(/slug:\s*["']([^"']+)["']/g);
    for (const match of slugMatches) {
      urls.add(`/categories/${match[1]}`);
    }
  } catch (e) {
    console.warn("Could not read categories.ts");
  }

  // Add static routes
  for (const route of routes) {
    if (!route.includes("[")) {
      urls.add(route);
    }
  }

  return Array.from(urls).sort();
}

// --- Main audit ---

function main() {
  console.log("🔍 Inquisatile Internal Linking Audit\n");

  const allRoutes = getAllRoutes();
  const allInternalLinks = getAllInternalLinks();
  const concreteUrls = getConcreteUrls();

  console.log(`📄 Total routes (including dynamic): ${allRoutes.length}`);
  console.log(`🔗 Total internal links found: ${allInternalLinks.length}`);
  console.log(`🌐 Concrete URLs (resolved): ${concreteUrls.length}\n`);

  // 1. Find orphaned pages (guide, comparison, discovery pages with no inbound links)
  console.log("📋 1. ORPHANED CONTENT PAGES");
  console.log("   (Guide, comparison, discovery pages with NO inbound internal links)\n");

  const contentPagePatterns = [
    /^\/guides\/[^/]+$/,
    /^\/compare\/[^/]+$/,
    /^\/discover\/[^/]+$/,
  ];

  const contentPages = concreteUrls.filter((url) =>
    contentPagePatterns.some((pattern) => pattern.test(url))
  );

  const orphanedPages = [];
  for (const page of contentPages) {
    // Check if any internal link points to this page
    const hasInboundLink = allInternalLinks.some((link) => link === page);
    if (!hasInboundLink) {
      orphanedPages.push(page);
    }
  }

  if (orphanedPages.length > 0) {
    console.log(`   ⚠️  Found ${orphanedPages.length} orphaned content pages:\n`);
    for (const page of orphanedPages) {
      console.log(`      - ${page}`);
    }
    console.log();
  } else {
    console.log("   ✅ No orphaned content pages found.\n");
  }

  // 2. Find broken internal links
  console.log("🔧 2. BROKEN INTERNAL LINKS");
  console.log("   (Internal links that don't match any known route)\n");

  const brokenLinks = [];
  for (const link of allInternalLinks) {
    // Check if link matches any concrete URL or dynamic route pattern
    const matchesConcrete = concreteUrls.includes(link);
    const matchesDynamic = allRoutes.some((route) => routeMatches(route, link));

    if (!matchesConcrete && !matchesDynamic) {
      brokenLinks.push(link);
    }
  }

  if (brokenLinks.length > 0) {
    console.log(`   ⚠️  Found ${brokenLinks.length} potentially broken internal links:\n`);
    for (const link of brokenLinks) {
      console.log(`      - ${link}`);
    }
    console.log();
  } else {
    console.log("   ✅ No broken internal links found.\n");
  }

  // 3. Summary
  console.log("📊 SUMMARY");
  console.log(`   Content pages checked: ${contentPages.length}`);
  console.log(`   Orphaned pages: ${orphanedPages.length}`);
  console.log(`   Broken links: ${brokenLinks.length}`);

  // Exit with error code if issues found
  if (orphanedPages.length > 0 || brokenLinks.length > 0) {
    process.exit(1);
  }
}

main().catch(console.error);