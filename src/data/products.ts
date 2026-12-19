import type { Product } from "@/types";

/**
 * PLACEHOLDER CONTENT — all product names, prices, specs and descriptions
 * below are invented sample data for development and design review only.
 * They do not represent real products or prices. Replace with real content
 * (and real price verification) before launch.
 */

export const products: Product[] = [
  // Products referenced by the "DSLR vs Mirrorless" comparison
  {
    id: "prod-entry-dslr",
    name: "Entry DSLR (placeholder)", // PLACEHOLDER
    brand: "BrandA", // PLACEHOLDER
    description:
      "A placeholder stand-in for a classic entry-level DSLR: optical viewfinder, long battery life and cheap second-hand lenses.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    specifications: [
      { label: "Sensor", value: "APS-C, 24 MP" }, // PLACEHOLDER
      { label: "Viewfinder", value: "Optical" }, // PLACEHOLDER
      { label: "Weight (body)", value: "approx. 500 g" }, // PLACEHOLDER
    ],
    price: 449, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-01", // PLACEHOLDER
  },
  {
    id: "prod-entry-mirrorless",
    name: "Entry Mirrorless (placeholder)", // PLACEHOLDER
    brand: "BrandB", // PLACEHOLDER
    description:
      "A placeholder stand-in for a modern entry-level mirrorless camera: compact body, electronic viewfinder and fast autofocus for video.", // PLACEHOLDER
    categoryId: "cat-create-capture",
    specifications: [
      { label: "Sensor", value: "APS-C, 24 MP" }, // PLACEHOLDER
      { label: "Viewfinder", value: "Electronic" }, // PLACEHOLDER
      { label: "Weight (body)", value: "approx. 380 g" }, // PLACEHOLDER
    ],
    price: 599, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-01", // PLACEHOLDER
  },

  // Products referenced by the "PC Gaming vs Console Gaming" comparison
  {
    id: "prod-midrange-pc",
    name: "Mid-range Gaming PC (placeholder)", // PLACEHOLDER
    brand: "Various", // PLACEHOLDER
    description:
      "A placeholder stand-in for a self-built or prebuilt mid-range gaming desktop, upgradeable over time.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    specifications: [
      { label: "Form factor", value: "Desktop tower" }, // PLACEHOLDER
      { label: "Upgradeable", value: "GPU, RAM, storage" }, // PLACEHOLDER
      { label: "Game prices", value: "Frequent deep sales" }, // PLACEHOLDER
    ],
    price: 899, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-01", // PLACEHOLDER
  },
  {
    id: "prod-home-console",
    name: "Home Console (placeholder)", // PLACEHOLDER
    brand: "BrandC", // PLACEHOLDER
    description:
      "A placeholder stand-in for a current-generation home games console: simple setup, controller included, exclusive titles.", // PLACEHOLDER
    categoryId: "cat-play-explore",
    specifications: [
      { label: "Form factor", value: "Living-room console" }, // PLACEHOLDER
      { label: "Upgradeable", value: "Storage only" }, // PLACEHOLDER
      { label: "Extras", value: "Controller included" }, // PLACEHOLDER
    ],
    price: 499, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-01", // PLACEHOLDER
  },

  // Products referenced by the "Physical Books vs E-books" comparison
  {
    id: "prod-paperback-book",
    name: "Paperback Book (placeholder)", // PLACEHOLDER
    brand: "Various publishers", // PLACEHOLDER
    description:
      "A placeholder stand-in for a standard new-release paperback: portable, collectible and battery-free.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    specifications: [
      { label: "Format", value: "Paperback, ~350 pages" }, // PLACEHOLDER
      { label: "Battery", value: "None" }, // PLACEHOLDER
      { label: "Resale", value: "Yes — lend or sell" }, // PLACEHOLDER
    ],
    price: 18, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-05", // PLACEHOLDER
  },
  {
    id: "prod-ereader-device",
    name: "Entry E-reader (placeholder)", // PLACEHOLDER
    brand: "BrandD", // PLACEHOLDER
    description:
      "A placeholder stand-in for a basic e-ink e-reader: weeks of battery, adjustable light, library app support.", // PLACEHOLDER
    categoryId: "cat-read-discover",
    specifications: [
      { label: "Screen", value: "6-inch e-ink, front-lit" }, // PLACEHOLDER
      { label: "Battery", value: "Weeks per charge" }, // PLACEHOLDER
      { label: "Storage", value: "Thousands of titles" }, // PLACEHOLDER
    ],
    price: 109, // PLACEHOLDER
    currency: "USD", // PLACEHOLDER
    priceVerifiedAt: "2026-12-05", // PLACEHOLDER
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => getProductById(id))
    .filter((product): product is Product => product !== undefined);
}
