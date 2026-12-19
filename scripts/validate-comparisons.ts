#!/usr/bin/env node
/**
 * Build-time validation for comparison data.
 *
 * Ensures:
 * 1. Every comparison has exactly two items (products OR concept contenders)
 * 2. Concept comparisons have conceptContenders with exactly 2 entries
 * 3. Product comparisons have productIds with exactly 2 entries that resolve to real products
 * 3. prosAndCons entries match the item IDs (product IDs or concept contender IDs)
 * 4. Slug matches the comparison title (basic sanity)
 */

import { comparisons } from "../src/data/comparisons";
import { getProductById } from "../src/data/products";

function validate() {
  let hasErrors = false;

  for (const comparison of comparisons) {
    const errors: string[] = [];

    // Check 1: Exactly two items
    const isConcept = comparison.productIds.length === 0;
    const itemCount = isConcept
      ? comparison.conceptContenders?.length ?? 0
      : comparison.productIds.length;

    if (itemCount !== 2) {
      errors.push(
        `must have exactly 2 items (found ${itemCount}: ${isConcept ? "concept contenders" : "productIds"})`
      );
    }

    // Check 2: Concept comparisons have conceptContenders
    if (isConcept && (!comparison.conceptContenders || comparison.conceptContenders.length !== 2)) {
      errors.push("concept comparison must have conceptContenders array with exactly 2 entries");
    }

    // Check 3: Product comparisons - productIds must resolve
    if (!isConcept) {
      const resolvedProducts = comparison.productIds
        .map((id) => getProductById(id))
        .filter(Boolean);
      if (resolvedProducts.length !== 2) {
        errors.push(
          `productIds must resolve to exactly 2 products (resolved ${resolvedProducts.length})`
        );
      }
    }

    // Check 4: prosAndCons must match item IDs
    const expectedIds = isConcept
      ? comparison.conceptContenders?.map((c) => c.id) ?? []
      : comparison.productIds;

    const prosConsIds = comparison.prosAndCons.map((p) => p.productId);
    const missingIds = expectedIds.filter((id) => !prosConsIds.includes(id));
    const extraIds = prosConsIds.filter((id) => !expectedIds.includes(id));

    if (missingIds.length > 0) {
      errors.push(`prosAndCons missing entries for: ${missingIds.join(", ")}`);
    }
    if (extraIds.length > 0) {
      errors.push(`prosAndCons has unexpected entries: ${extraIds.join(", ")}`);
    }

    // Check 5: Basic slug/title sanity (title should contain slug words)
    const slugWords = comparison.slug.split("-").filter(Boolean);
    const titleLower = comparison.title.toLowerCase();
    const missingWords = slugWords.filter((w) => !titleLower.includes(w));
    if (missingWords.length > slugWords.length / 2) {
      errors.push(`title "${comparison.title}" doesn't seem to match slug "${comparison.slug}"`);
    }

    if (errors.length > 0) {
      hasErrors = true;
      console.error(`❌ Comparison "${comparison.slug}" (${comparison.id}):`);
      for (const err of errors) {
        console.error(`  - ${err}`);
      }
    } else {
      console.log(`✅ ${comparison.slug}`);
    }
  }

  if (hasErrors) {
    console.error("\n💥 Validation failed — fix the errors above before deploying.");
    process.exit(1);
  } else {
    console.log("\n🎉 All comparisons valid.");
  }
}

validate();