import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import DiscoverExplorer from "@/components/discovery/DiscoverExplorer";
import { discoveryItems, comparisons, getCategoriesSorted } from "@/data";
import { getGuides } from "@/lib/guides";
import { buildSearchRecords, getAllTags } from "@/lib/discover";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

type PageProps = {
  searchParams: Promise<{ q?: string; category?: string; type?: string; tag?: string }>;
};

/**
 * /discover page metadata.
 * Canonical is always the plain /discover URL.
 * Filtered/search variants (any query params) get noindex, follow.
 */
export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasFilters = Object.keys(params).length > 0;

  const canonicalUrl = new URL("/discover", metadataBase).toString();

  return {
    title: "Discover",
    description:
      "Browse and search every discovery on Inquisatile — guides, lists and comparisons across creating, reading and playing. Filter by category, type and tag.",
    alternates: {
      canonical: canonicalUrl,
    },
    robots: hasFilters
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: "Discover | Inquisatile",
      description:
        "Browse and search every discovery on Inquisatile — guides, lists and comparisons across creating, reading and playing.",
      url: canonicalUrl,
      siteName: siteConfig.siteName,
      type: "website",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: siteConfig.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Discover | Inquisatile",
      description:
        "Browse and search every discovery on Inquisatile — guides, lists and comparisons across creating, reading and playing.",
      images: ["/opengraph-image.png"],
    },
  };
}

export default function DiscoverPage({ searchParams }: PageProps) {
  const categories = getCategoriesSorted();
  const records = buildSearchRecords(discoveryItems, comparisons, getGuides());
  const allTags = getAllTags(discoveryItems);

  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <section aria-labelledby="discover-heading" className="bg-ivory">
            <Container className="py-16 sm:py-20">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Explore everything
              </p>
              <h1
                id="discover-heading"
                className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl"
              >
                Discover
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                Every guide, list and comparison in one place. Search, filter,
                and follow a curiosity.
              </p>
            </Container>
          </section>

          <section aria-label="Search and filter discoveries" className="bg-white">
            <Container className="py-12 sm:py-16">
              <Suspense
                fallback={
                  <p role="status" className="text-sm text-charcoal/70">
                    Loading discoveries…
                  </p>
                }
              >
                <DiscoverExplorer
                  records={records}
                  categories={categories}
                  allTags={allTags}
                />
              </Suspense>
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}