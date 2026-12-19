import Link from "next/link";
import Image from "next/image";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import DiscoveryCard from "@/components/discovery/DiscoveryCard";
import ComparisonCard from "@/components/comparison/ComparisonCard";
import GuideCard from "@/components/content/GuideCard";
import type { Category, DiscoveryItem, Comparison } from "@/types";
import type { GuideMeta } from "@/lib/guides";
import type { Subcategory } from "@/data/categoryContent";

export type CategoryPageData = {
  category: Category;
  featuredItem: DiscoveryItem;
  subcategories: Subcategory[];
  recommendedItems: DiscoveryItem[];
  relatedGuides: GuideMeta[];
  comparisons: Comparison[];
};

const contentTypeLabels: Record<string, string> = {
  guide: "Guide",
  list: "List",
  story: "Story",
  tip: "Tip",
  article: "Article",
};

/**
 * Shared template for all category pages (PRD 9.2): title and introduction,
 * featured discovery, subcategory navigation, recommended content, related
 * guides and relevant comparisons — all passed in as resolved data.
 */
export default function CategoryPageTemplate({ data }: { data: CategoryPageData }) {
  const { category, featuredItem, subcategories, recommendedItems, relatedGuides, comparisons } = data;

  return (
    <main className="flex-1">
      {/* Title and introduction */}
      <section aria-labelledby="category-heading" className="bg-ivory">
        <Container className="py-16 sm:py-20">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
            Category
          </p>
          <h1
            id="category-heading"
            className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl"
          >
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/70">
            {category.description}
          </p>

          {/* Subcategory navigation */}
          <nav aria-label={`${category.name} subcategories`} className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {subcategories.map((sub) => (
                <li key={sub.id}>
                  {/* PLACEHOLDER hrefs until subcategory pages exist */}
                  <span
                    className="inline-flex cursor-default items-center rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm font-medium text-charcoal/70"
                    title="Subcategory pages coming soon"
                  >
                    {sub.label}
                  </span>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Featured discovery */}
      <section aria-labelledby="featured-heading" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Featured"
            title="Start here"
            description="A hand-picked entry point for this category."
          />
          <h2 id="featured-heading" className="sr-only">
            Featured discovery
          </h2>
          <article className="focus-ring group mt-10 grid overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow duration-200 hover:shadow-lg lg:grid-cols-2">
            <Link
              href={`/discover/${featuredItem.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-sage/15 lg:aspect-auto lg:min-h-80"
            >
              {featuredItem.image ? (
                <Image
                  src={featuredItem.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <ImagePlaceholder label={featuredItem.title} />
              )}
            </Link>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                {contentTypeLabels[featuredItem.contentType] ?? featuredItem.contentType}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-charcoal sm:text-3xl">
                <Link
                  href={`/discover/${featuredItem.slug}`}
                  className="focus-ring rounded transition-colors hover:text-sage-dark"
                >
                  {featuredItem.title}
                </Link>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-charcoal/70">
                {featuredItem.description}
              </p>
              <Link
                href={`/discover/${featuredItem.slug}`}
                className="focus-ring mt-6 inline-flex items-center gap-2 self-start rounded font-heading text-sm font-semibold text-sage-dark transition-colors hover:text-charcoal"
              >
                Read the guide
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </Container>
      </section>

      {/* Recommended content */}
      <section aria-labelledby="recommended-heading" className="bg-ivory">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Recommended"
            title="Worth your time"
            description="More from this category, chosen to be genuinely useful."
          />
          <h2 id="recommended-heading" className="sr-only">
            Recommended content
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedItems.map((item) => (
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

      {/* Related guides */}
      {relatedGuides.length > 0 ? (
        <section aria-labelledby="guides-heading" className="bg-white">
          <Container className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="Guides"
              title="Learn the basics"
              description="Step-by-step starting points for this category."
            />
            <h2 id="guides-heading" className="sr-only">
              Related guides
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Relevant comparisons — rendered only when the category has some */}
      {comparisons.length > 0 ? (
        <section aria-labelledby="comparisons-heading" className="bg-ivory">
          <Container className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="Decisions, made simpler"
              title="Relevant comparisons"
              description="Side-by-side trade-offs for choices in this category."
            />
            <h2 id="comparisons-heading" className="sr-only">
              Relevant comparisons
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {comparisons.map((comparison) => (
                <ComparisonCard
                  key={comparison.id}
                  title={comparison.title}
                  href={`/compare/${comparison.slug}`}
                  summary={comparison.summary}
                  optionLabels={["Option A", "Option B"] as [string, string]}
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </main>
  );
}
