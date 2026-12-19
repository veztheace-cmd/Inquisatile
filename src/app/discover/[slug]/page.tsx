import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import SectionHeading from "@/components/common/SectionHeading";
import DiscoveryCard from "@/components/discovery/DiscoveryCard";
import ComparisonCard from "@/components/comparison/ComparisonCard";
import {
  discoveryItems,
  getDiscoveryItemBySlug,
  getDiscoveryItemById,
  getCategoryById,
  getProductById,
  comparisons as allComparisons,
} from "@/data";
import { contentTypeLabel } from "@/lib/discover";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Pre-render every discovery detail page at build time. */
export function generateStaticParams() {
  return discoveryItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getDiscoveryItemBySlug(slug);

  if (!item) {
    return { title: "Not found" };
  }

  return {
    title: item.title,
    description: item.description,
  };
}

export default async function DiscoveryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getDiscoveryItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const category = getCategoryById(item.categoryId);
  const relatedItems = item.relatedItems
    .map((id) => getDiscoveryItemById(id))
    .filter((related): related is NonNullable<typeof related> => related !== undefined);

  // Related guides: other guide-type items in the same category.
  const relatedGuides = discoveryItems
    .filter(
      (other) =>
        other.id !== item.id &&
        other.categoryId === item.categoryId &&
        other.contentType === "guide" &&
        !relatedItems.some((related) => related.id === other.id),
    )
    .slice(0, 3);

  // Relevant comparisons: same rule as category pages.
  const relevantComparisons = allComparisons.filter((comparison) =>
    comparison.productIds.some((productId) => {
      const product = getProductById(productId);
      return product?.categoryId === item.categoryId;
    }),
  );

  const publishedLabel = new Date(`${item.publishedAt}T00:00:00`).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Title, meta and featured image */}
        <article>
          <header className="bg-ivory">
            <Container className="py-16 sm:py-20">
              <nav aria-label="Breadcrumb" className="text-sm text-charcoal/60">
                <Link href="/" className="focus-ring rounded hover:text-sage-dark">
                  Home
                </Link>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
                {category ? (
                  <>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="focus-ring rounded hover:text-sage-dark"
                    >
                      {category.name}
                    </Link>
                    <span aria-hidden="true" className="mx-2">
                      /
                    </span>
                  </>
                ) : null}
                <span className="text-charcoal/80">{item.title}</span>
              </nav>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                  {contentTypeLabel(item.contentType)}
                </p>
                {category ? (
                  <Link
                    href={`/categories/${category.slug}`}
                    className="focus-ring rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-medium text-charcoal/70 hover:border-sage hover:text-sage-dark"
                  >
                    {category.name}
                  </Link>
                ) : null}
                <time dateTime={item.publishedAt} className="text-xs text-charcoal/60">
                  {publishedLabel}
                </time>
              </div>

              <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
                {item.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                {item.description}
              </p>
            </Container>
          </header>

          {/* Featured image */}
          <Container className="py-10 sm:py-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sage/15">
              {item.image ? (
                <Image
                  src={item.image}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover"
                />
              ) : (
                <ImagePlaceholder label={item.title} />
              )}
            </div>
          </Container>

          {/* Main content — PLACEHOLDER body until real content exists */}
          <Container>
            <div className="mx-auto max-w-2xl pb-16">
              <div className="space-y-6 text-base leading-relaxed text-charcoal/80">
                <p>
                  {item.description} This is where the full piece will live —
                  the introduction above, followed by practical detail,
                  examples and honest advice.
                </p>
                <h2 className="pt-6 font-heading text-2xl font-bold text-charcoal">
                  What you&apos;ll find here
                </h2>
                <p>
                  {/* PLACEHOLDER: structured body sections until real content is written. */}
                  A clear walkthrough for beginners, the mistakes worth avoiding,
                  and a short list of next steps. The layout mirrors the final
                  article template so real writing can drop straight in.
                </p>
                <h2 className="pt-6 font-heading text-2xl font-bold text-charcoal">
                  Key takeaways
                </h2>
                <ul className="list-disc space-y-2 pl-5 marker:text-sage-dark">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      Covers: {tag.replace(/^\w/, (c) => c.toUpperCase())}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <p className="mt-10 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-ivory px-3 py-1 text-xs font-medium text-charcoal/70"
                  >
                    #{tag}
                  </span>
                ))}
              </p>
            </div>
          </Container>
        </article>

        {/* Related discoveries */}
        {relatedItems.length > 0 ? (
          <section aria-labelledby="related-heading" className="bg-ivory">
            <Container className="py-16">
              <SectionHeading
                eyebrow="Keep exploring"
                title="Related discoveries"
              />
              <h2 id="related-heading" className="sr-only">
                Related discoveries
              </h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedItems.map((related) => (
                  <DiscoveryCard
                    key={related.id}
                    title={related.title}
                    href={`/discover/${related.slug}`}
                    description={related.description}
                    imageUrl={related.image}
                    contentType={contentTypeLabel(related.contentType)}
                    tag={related.tags[0]}
                  />
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Related guides */}
        {relatedGuides.length > 0 ? (
          <section aria-labelledby="guides-heading" className="bg-white">
            <Container className="py-16">
              <SectionHeading
                eyebrow="Learn more"
                title="Related guides"
              />
              <h2 id="guides-heading" className="sr-only">
                Related guides
              </h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedGuides.map((guide) => (
                  <DiscoveryCard
                    key={guide.id}
                    title={guide.title}
                    href={`/discover/${guide.slug}`}
                    description={guide.description}
                    imageUrl={guide.image}
                    contentType={contentTypeLabel(guide.contentType)}
                    tag={guide.tags[0]}
                  />
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Related comparisons */}
        {relevantComparisons.length > 0 ? (
          <section aria-labelledby="comparisons-heading" className="bg-ivory">
            <Container className="py-16">
              <SectionHeading
                eyebrow="Decisions, made simpler"
                title="Relevant comparisons"
              />
              <h2 id="comparisons-heading" className="sr-only">
                Relevant comparisons
              </h2>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {relevantComparisons.map((comparison) => (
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
      <Footer />
    </div>
  );
}
