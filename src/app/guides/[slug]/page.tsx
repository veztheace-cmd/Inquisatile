import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import SectionHeading from "@/components/common/SectionHeading";
import GuideCard from "@/components/content/GuideCard";
import ComparisonCard from "@/components/comparison/ComparisonCard";
import { getGuideBySlug, getGuidesByCategory, getGuides, type Guide } from "@/lib/guides";
import {
  getCategoryById,
  getProductById,
  comparisons as allComparisons,
} from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Pre-render every guide detail page at build time. */
export function generateStaticParams() {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return { title: "Not found" };
  }

  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Readable typography for long-form Markdown: comfortable line length,
 * styled headings, lists, tables, blockquotes and links.
 */
function GuideBody({ guide }: { guide: Guide }) {
  return (
    <div className="guide-prose max-w-[65ch] space-y-6 text-base leading-relaxed text-charcoal/80 [&_a]:font-medium [&_a]:text-sage-dark [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-charcoal [&_blockquote]:border-l-4 [&_blockquote]:border-sage [&_blockquote]:bg-ivory [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:text-charcoal/80 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-charcoal [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-charcoal [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:mt-0 [&_strong]:text-charcoal [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_td]:border [&_td]:border-charcoal/10 [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-charcoal/10 [&_th]:bg-ivory [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-heading [&_th]:font-semibold [&_th]:text-charcoal [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{guide.body}</ReactMarkdown>
    </div>
  );
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const category = getCategoryById(guide.categoryId);
  const relatedGuides = getGuidesByCategory(guide.categoryId)
    .filter((other) => other.slug !== guide.slug)
    .slice(0, 3);
  const otherCategoryGuides = relatedGuides.length > 0
    ? relatedGuides
    : getGuides()
        .filter((other) => other.slug !== guide.slug)
        .slice(0, 3);

  // Relevant comparisons: same category-matching rule as category pages.
  const relevantComparisons = allComparisons.filter((comparison) =>
    comparison.productIds.some((productId) => {
      const product = getProductById(productId);
      return product?.categoryId === guide.categoryId;
    }),
  );

  const updatedLabel =
    guide.updatedAt && guide.updatedAt !== guide.publishedAt
      ? formatDate(guide.updatedAt)
      : null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <article>
          {/* Article header */}
          <header className="bg-ivory">
            <Container className="py-16 sm:py-20">
              <nav aria-label="Breadcrumb" className="text-sm text-charcoal/60">
                <Link href="/" className="focus-ring rounded hover:text-sage-dark">
                  Home
                </Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <Link href="/guides" className="focus-ring rounded hover:text-sage-dark">
                  Guides
                </Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <span className="text-charcoal/80">{guide.title}</span>
              </nav>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                  Guide
                </p>
                {category ? (
                  <Link
                    href={`/categories/${category.slug}`}
                    className="focus-ring rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-medium text-charcoal/70 hover:border-sage hover:text-sage-dark"
                  >
                    {category.name}
                  </Link>
                ) : null}
                <span className="text-xs text-charcoal/60">
                  {guide.readingTimeMinutes} min read
                </span>
              </div>

              <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
                {guide.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                {guide.excerpt}
              </p>

              <p className="mt-6 text-sm text-charcoal/60">
                Published{" "}
                <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time>
                {updatedLabel ? (
                  <>
                    {" · Updated "}
                    <time dateTime={guide.updatedAt}>{updatedLabel}</time>
                  </>
                ) : null}
              </p>
            </Container>
          </header>

          {/* Featured image */}
          <Container className="py-10 sm:py-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sage/15">
              {guide.featuredImage ? (
                <Image
                  src={guide.featuredImage}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover"
                />
              ) : (
                <ImagePlaceholder label={guide.title} />
              )}
            </div>
          </Container>

          {/* Article body */}
          <Container>
            <div className="mx-auto pb-16">
              <GuideBody guide={guide} />

              {/* Tags */}
              <p className="mt-10 flex flex-wrap gap-2">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-ivory px-3 py-1 text-xs font-medium text-charcoal/70"
                  >
                    #{tag}
                  </span>
                ))}
              </p>

              {/* Link back to the category */}
              {category ? (
                <Link
                  href={`/categories/${category.slug}`}
                  className="focus-ring mt-10 inline-flex items-center gap-2 rounded font-heading text-sm font-semibold text-sage-dark transition-colors hover:text-charcoal"
                >
                  More from {category.name}
                  <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
          </Container>
        </article>

        {/* Related guides */}
        <section aria-labelledby="related-guides-heading" className="bg-ivory">
          <Container className="py-16">
            <SectionHeading
              eyebrow="Keep learning"
              title="Related guides"
            />
            <h2 id="related-guides-heading" className="sr-only">
              Related guides
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherCategoryGuides.map((other) => (
                <GuideCard key={other.slug} guide={other} />
              ))}
            </div>
          </Container>
        </section>

        {/* Related comparisons */}
        {relevantComparisons.length > 0 ? (
          <section aria-labelledby="related-comparisons-heading" className="bg-white">
            <Container className="py-16">
              <SectionHeading
                eyebrow="Decisions, made simpler"
                title="Relevant comparisons"
              />
              <h2 id="related-comparisons-heading" className="sr-only">
                Related comparisons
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
