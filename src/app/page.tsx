import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/layout/HeroSection";
import NewsletterSection from "@/components/content/NewsletterSection";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import CategoryCard from "@/components/categories/CategoryCard";
import DiscoveryCard from "@/components/discovery/DiscoveryCard";
import ComparisonCard from "@/components/comparison/ComparisonCard";
import GuideCard from "@/components/content/GuideCard";
import { getGuides } from "@/lib/guides";
import {
  getCategoriesSorted,
  getDiscoveryItemById,
  getComparisonBySlug,
  curatedDiscoveryIds,
  editorPickIds,
  recentDiscoveryIds,
  popularComparisonSlugs,
} from "@/data";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    template: "%s | " + siteConfig.siteName,
  },
  description:
    "Discover hobbies, gear and ideas you didn't know you wanted. Curated guides, honest comparisons and fresh perspectives across creative, reading and gaming interests.",
  alternates: {
    canonical: metadataBase.toString(),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.siteName,
    title: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    description:
      "Discover hobbies, gear and ideas you didn't know you wanted. Curated guides, honest comparisons and fresh perspectives across creative, reading and gaming interests.",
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
    title: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    description:
      "Discover hobbies, gear and ideas you didn't know you wanted. Curated guides, honest comparisons and fresh perspectives across creative, reading and gaming interests.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const contentTypeLabels: Record<string, string> = {
  guide: "Guide",
  list: "List",
  story: "Story",
  tip: "Tip",
  article: "Article",
};

function optionLabelsFor(): [string, string] {
  return ["Option A", "Option B"];
}

function CuratedSection({
  eyebrow,
  title,
  description,
  itemIds,
}: {
  eyebrow: string;
  title: string;
  description: string;
  itemIds: string[];
}) {
  const items = itemIds
    .map((id) => getDiscoveryItemById(id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined);

  return (
    <section aria-labelledby={title.toLowerCase().replace(/\s+/g, "-")}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <DiscoveryCard
              key={item.id}
              title={item.title}
              href={`/discover/${item.slug}`}
              description={item.description}
              imageUrl={item.image}
              contentType={contentTypeLabels[item.contentType] ?? item.contentType}
              tag={item.tags[0]}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  const categories = getCategoriesSorted();
  const popularComparisons = popularComparisonSlugs
    .map((slug) => getComparisonBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => c !== undefined);
  const recentItems = recentDiscoveryIds
    .map((id) => getDiscoveryItemById(id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined);
  const featuredGuides = getGuides()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <div className="flex min-h-screen flex-col">
        {/* 1. Navigation bar */}
        <Navbar />
        <main id="main-content" className="flex-1">
          {/* 2. Hero */}
          <HeroSection />

          {/* 3. Category cards */}
          <section aria-labelledby="categories-heading" className="bg-white">
            <Container className="py-20 sm:py-24">
              <SectionHeading
                eyebrow="Start somewhere"
                title="Three worlds to wander"
                description="Each category is a starting point — follow a curiosity and see where it leads."
              />
              <h2 id="categories-heading" className="sr-only">
                Categories
              </h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <CategoryCard
                    key={category.id}
                    name={category.name}
                    href={`/categories/${category.slug}`}
                    description={category.description}
                    imageUrl={category.image}
                  />
                ))}
              </div>
            </Container>
          </section>

          {/* 4. Curated discoveries */}
          <div className="space-y-20 py-20 sm:space-y-24 sm:py-24">
            <CuratedSection
              eyebrow="Curated for you"
              title="Discoveries worth your weekend"
              description="Hand-picked starting points, chosen for being genuinely useful rather than merely popular."
              itemIds={curatedDiscoveryIds}
            />

            {/* 5. Popular comparisons */}
            <section aria-labelledby="comparisons-heading">
              <Container>
                <SectionHeading
                  eyebrow="Decisions, made simpler"
                  title="Popular comparisons"
                  description="Plain-language side-by-sides that explain the trade-offs without the jargon."
                />
                <h2 id="comparisons-heading" className="sr-only">
                  Popular comparisons
                </h2>
                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                  {popularComparisons.map((comparison) => (
                    <ComparisonCard
                      key={comparison.id}
                      title={comparison.title}
                      href={`/compare/${comparison.slug}`}
                      summary={comparison.summary}
                      optionLabels={optionLabelsFor()}
                    />
                  ))}
                </div>
              </Container>
            </section>

            {/* 6. Editor's picks */}
            <CuratedSection
              eyebrow="From the editor"
              title="Editor's picks"
              description="The pieces we keep coming back to — the ones that taught us something."
              itemIds={editorPickIds}
            />

            {/* 7. Recently added */}
            <section aria-labelledby="recent-heading">
              <Container>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <SectionHeading
                    eyebrow="Fresh off the desk"
                    title="Recently added"
                  />
                  <Button as="link" href="/discover" variant="secondary">
                    View all discoveries
                  </Button>
                </div>
                <h2 id="recent-heading" className="sr-only">
                  Recently added content
                </h2>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {recentItems.map((item) => (
                    <DiscoveryCard
                      key={item.id}
                      title={item.title}
                      href={`/discover/${item.slug}`}
                      description={item.description}
                      imageUrl={item.image}
                      contentType={contentTypeLabels[item.contentType] ?? item.contentType}
                      tag={item.tags[0]}
                    />
                  ))}
                </div>
              </Container>
            </section>
          </div>

          {/* 8. Guides to get you started */}
          <section aria-labelledby="home-guides-heading" className="bg-white">
            <Container className="py-20 sm:py-24">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SectionHeading
                  eyebrow="Learn something new"
                  title="Guides to get you started"
                  description="Step-by-step starting points, written to be useful on day one."
                />
                <Button as="link" href="/guides" variant="secondary">
                  View all guides
                </Button>
              </div>
              <h2 id="home-guides-heading" className="sr-only">
                Guides
              </h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredGuides.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} />
                ))}
              </div>
            </Container>
          </section>

          {/* 9. Newsletter */}
          <NewsletterSection />
        </main>
        {/* 10. Footer */}
        <Footer />
      </div>
    </>
  );
}
