import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import SectionHeading from "@/components/common/SectionHeading";
import AffiliateDisclosure from "@/components/comparison/AffiliateDisclosure";
import GuideCard from "@/components/content/GuideCard";
import {
  comparisons,
  getComparisonBySlug,
  getProductById,
  getCategoryById,
} from "@/data";
import { getGuidesByCategory } from "@/lib/guides";
import type { Product } from "@/types";
import type { ConceptContender } from "@/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Pre-render every comparison detail page at build time. */
export function generateStaticParams() {
  return comparisons.map((comparison) => ({ slug: comparison.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);

  if (!comparison) {
    return { title: "Not found" };
  }

  return {
    title: comparison.title,
    description: comparison.summary,
  };
}

function formatPrice(product: Product): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(product.price);
}

function ContenderCard({ product }: { product: Product }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
      <div className="relative aspect-[16/10] w-full bg-sage/15">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <ImagePlaceholder label={product.name} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
          {product.brand}
        </p>
        <h3 className="mt-2 font-heading text-lg font-bold text-charcoal">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          {product.description}
        </p>

        {/* Facts: price with currency and verification date (PRD 9.4) */}
        <div className="mt-4 rounded-xl bg-ivory p-4">
          <p className="font-heading text-sm font-bold text-charcoal">
            {formatPrice(product)}{" "}
            <span className="font-body text-xs font-normal text-charcoal/60">
              approx.
            </span>
          </p>
          <p className="mt-1 text-xs text-charcoal/60">
            Price verified on {product.priceVerifiedAt} · placeholder sample
            price
          </p>
        </div>

        {/* Facts: specifications */}
        <dl className="mt-4 space-y-2 text-sm">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-4 border-b border-charcoal/5 pb-2">
              <dt className="text-charcoal/60">{spec.label}</dt>
              <dd className="text-right font-medium text-charcoal">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function ConceptContenderCard({ contender }: { contender: ConceptContender }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
      <div className="relative aspect-[16/10] w-full bg-sage/15">
        <ImagePlaceholder label={contender.placeholderLabel} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
          Concept
        </p>
        <h3 className="mt-2 font-heading text-lg font-bold text-charcoal">
          {contender.label}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          {contender.description}
        </p>
      </div>
    </div>
  );
}

export default async function ComparisonDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);

  if (!comparison) {
    notFound();
  }

  const isConceptComparison = comparison.productIds.length === 0;
  const products = comparison.productIds
    .map((id) => getProductById(id))
    .filter((product): product is Product => product !== undefined);

  const [productA, productB] = products;
  const prosConsA = comparison.prosAndCons.find((p) => p.productId === comparison.productIds[0]);
  const prosConsB = comparison.prosAndCons.find((p) => p.productId === comparison.productIds[1]);
  const category = getCategoryById(products[0]?.categoryId ?? "");

  // For concept comparisons, get contenders and pros/cons from data
  const conceptContenders = isConceptComparison ? comparison.conceptContenders : undefined;
  const contenderA = conceptContenders?.[0];
  const contenderB = conceptContenders?.[1];
  const conceptProsConsA = isConceptComparison
    ? comparison.prosAndCons.find((p) => p.productId === contenderA?.id)
    : undefined;
  const conceptProsConsB = isConceptComparison
    ? comparison.prosAndCons.find((p) => p.productId === contenderB?.id)
    : undefined;

  const lastUpdatedLabel = new Date(
    `${comparison.lastUpdated}T00:00:00`,
  ).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Title and introduction */}
        <header className="bg-ivory">
          <Container className="py-16 sm:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-charcoal/60">
              <Link href="/" className="focus-ring rounded hover:text-sage-dark">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link href="/compare" className="focus-ring rounded hover:text-sage-dark">
                Compare
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-charcoal/80">{comparison.title}</span>
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                Comparison
              </p>
              {category ? (
                <Link
                  href={`/categories/${category.slug}`}
                  className="focus-ring rounded-full border border-charcoal/15 bg-white px-3 py-1 text-xs font-medium text-charcoal/70 hover:border-sage hover:text-sage-dark"
                >
                  {category.name}
                </Link>
              ) : null}
              <time dateTime={comparison.lastUpdated} className="text-xs text-charcoal/60">
                Updated {lastUpdatedLabel}
              </time>
            </div>

            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              {comparison.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
              {comparison.summary}
            </p>
          </Container>
        </header>

        {/* The two items being compared */}
        <section aria-labelledby="contenders-heading" className="bg-white">
          <Container className="py-16">
            <SectionHeading
              eyebrow="The contenders"
              title="What we're comparing"
            />
            <h2 id="contenders-heading" className="sr-only">
              Items being compared
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {isConceptComparison && contenderA && contenderB ? (
                <>
                  <ConceptContenderCard contender={contenderA} />
                  <ConceptContenderCard contender={contenderB} />
                </>
              ) : (
                <>
                  {productA ? <ContenderCard product={productA} /> : null}
                  {productB ? <ContenderCard product={productB} /> : null}
                </>
              )}
            </div>
          </Container>
        </section>

        {/* Evaluation criteria */}
        <section aria-labelledby="criteria-heading" className="bg-ivory">
          <Container className="py-16">
            <SectionHeading
              eyebrow="How we evaluated"
              title="The criteria, explained"
              description="Each comparison is judged on the factors below — no hidden weightings, no sponsored preferences."
            />
            <h2 id="criteria-heading" className="sr-only">
              Evaluation criteria
            </h2>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {comparison.comparisonCriteria.map((criterion, index) => (
                <div
                  key={criterion.label}
                  className="rounded-2xl border border-charcoal/10 bg-white p-6"
                >
                  <dt className="font-heading text-sm font-bold text-charcoal">
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sage/20 text-xs font-bold text-sage-dark"
                    >
                      {index + 1}
                    </span>
                    {criterion.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {criterion.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Comparison table — horizontally scrollable on mobile (PRD 9.4) */}
        <section aria-labelledby="table-heading" className="bg-white">
          <Container className="py-16">
            <SectionHeading
              eyebrow="Side by side"
              title="Comparison table"
              description="Swipe horizontally on small screens to see all columns."
            />
            <h2 id="table-heading" className="sr-only">
              Comparison table
            </h2>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-charcoal/10">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <caption className="sr-only">
                  Comparison between{" "}
                  {isConceptComparison && contenderA && contenderB
                    ? `${contenderA.label} and ${contenderB.label}`
                    : productA && productB
                    ? `${productA.name} and ${productB.name}`
                    : "the two items"}
                </caption>
                <thead>
                  <tr className="bg-ivory text-left">
                    <th scope="col" className="px-5 py-4 font-heading font-semibold text-charcoal">
                      Criterion
                    </th>
                    <th scope="col" className="px-5 py-4 font-heading font-semibold text-charcoal">
                      {isConceptComparison ? contenderA?.label : productA?.name}
                    </th>
                    <th scope="col" className="px-5 py-4 font-heading font-semibold text-charcoal">
                      {isConceptComparison ? contenderB?.label : productB?.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.comparisonCriteria.map((criterion) => (
                    <tr key={criterion.label} className="border-t border-charcoal/10">
                      <th scope="row" className="px-5 py-4 text-left font-medium text-charcoal/70">
                        {criterion.label}
                      </th>
                      <td className="px-5 py-4 text-charcoal/80">
                        {criterion.description.split(" vs. ")[0] ?? criterion.description}
                      </td>
                      <td className="px-5 py-4 text-charcoal/80">
                        {criterion.description.split(" vs. ")[1] ?? ""}
                      </td>
                    </tr>
                  ))}
                  {!isConceptComparison && productA && productB ? (
                    <tr className="border-t border-charcoal/10">
                      <th scope="row" className="px-5 py-4 text-left font-medium text-charcoal/70">
                        Approx. price
                      </th>
                      <td className="px-5 py-4 font-medium text-charcoal">
                        {formatPrice(productA)}
                      </td>
                      <td className="px-5 py-4 font-medium text-charcoal">
                        {formatPrice(productB)}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {!isConceptComparison ? (
              <p className="mt-3 text-xs text-charcoal/50">
                All specifications and prices are placeholder sample data for
                design review — not real product information.
              </p>
            ) : (
              <p className="mt-3 text-xs text-charcoal/50">
                This is a concept comparison — no product prices or purchase
                links.
              </p>
            )}
          </Container>
        </section>

        {/* Pros and cons */}
        <section aria-labelledby="proscons-heading" className="bg-ivory">
          <Container className="py-16">
            <SectionHeading eyebrow="Trade-offs" title="Pros and cons" />
            <h2 id="proscons-heading" className="sr-only">
              Pros and cons
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {isConceptComparison ? (
                <>
                  {contenderA && conceptProsConsA ? (
                    <div className="rounded-2xl border border-charcoal/10 bg-white p-6">
                      <h3 className="font-heading text-lg font-bold text-charcoal">
                        {contenderA.label}
                      </h3>
                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                            Pros
                          </p>
                          <ul className="mt-2 space-y-2">
                            {conceptProsConsA.pros.map((pro) => (
                              <li key={pro} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-sage-dark">+</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                            Cons
                          </p>
                          <ul className="mt-2 space-y-2">
                            {conceptProsConsA.cons.map((con) => (
                              <li key={con} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-amber-dark">−</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {contenderB && conceptProsConsB ? (
                    <div className="rounded-2xl border border-charcoal/10 bg-white p-6">
                      <h3 className="font-heading text-lg font-bold text-charcoal">
                        {contenderB.label}
                      </h3>
                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                            Pros
                          </p>
                          <ul className="mt-2 space-y-2">
                            {conceptProsConsB.pros.map((pro) => (
                              <li key={pro} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-sage-dark">+</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                            Cons
                          </p>
                          <ul className="mt-2 space-y-2">
                            {conceptProsConsB.cons.map((con) => (
                              <li key={con} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-amber-dark">−</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </>
              ) : (
                [
                  { product: productA, prosCons: prosConsA },
                  { product: productB, prosCons: prosConsB },
                ].map(({ product, prosCons }) =>
                  product && prosCons ? (
                    <div
                      key={product.id}
                      className="rounded-2xl border border-charcoal/10 bg-white p-6"
                    >
                      <h3 className="font-heading text-lg font-bold text-charcoal">
                        {product.name}
                      </h3>
                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                            Pros
                          </p>
                          <ul className="mt-2 space-y-2">
                            {prosCons.pros.map((pro) => (
                              <li key={pro} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-sage-dark">+</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                            Cons
                          </p>
                          <ul className="mt-2 space-y-2">
                            {prosCons.cons.map((con) => (
                              <li key={con} className="flex gap-2 text-sm text-charcoal/80">
                                <span aria-hidden="true" className="text-amber-dark">−</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : null,
                )
              )}
            </div>
          </Container>
        </section>

        {/* Summary and recommendation — editorial, visually separate (PRD 9.4) */}
        <section aria-labelledby="take-heading" className="bg-white">
          <Container className="py-16">
            <div className="rounded-2xl border-l-4 border-amber bg-ivory p-8 sm:p-10">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-amber-dark">
                Our take — editorial opinion
              </p>
              <h2
                id="take-heading"
                className="mt-3 font-heading text-2xl font-bold text-charcoal sm:text-3xl"
              >
                What we recommend
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/80">
                {comparison.summary} For most readers, the deciding factors are
                the ones in the criteria above — match them to your situation
                rather than chasing the &ldquo;best&rdquo; on paper.
              </p>
            </div>

            {/* Alternatives */}
            <div className="mx-auto mt-12 max-w-2xl">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                Also worth considering
              </h3>
              <ul className="mt-4 space-y-2">
                {comparison.alternatives.map((alternative) => (
                  <li key={alternative} className="flex gap-2 text-sm text-charcoal/80">
                    <span aria-hidden="true" className="text-sage-dark">→</span>
                    {alternative}
                  </li>
                ))}
              </ul>
            </div>

            {/* Purchase links + affiliate disclosure (PRD 9.4) — only for product comparisons */}
            {!isConceptComparison ? (
              <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-charcoal/10 bg-white p-6">
                <h3 className="font-heading text-base font-bold text-charcoal">
                  Where to buy
                </h3>
                <p className="mt-2 text-sm text-charcoal/70">
                  Placeholder links — no affiliate relationships exist yet.
                </p>
                <ul className="mt-4 space-y-2">
                  {products.map((product) => (
                    <li key={product.id}>
                      <a
                        href="#"
                        rel="sponsored noopener noreferrer"
                        target="_blank"
                        className="focus-ring inline-flex items-center gap-2 rounded font-heading text-sm font-semibold text-sage-dark underline-offset-2 hover:underline"
                      >
                        Check price: {product.name}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <AffiliateDisclosure className="mt-5 border-t border-charcoal/10 pt-4" />
              </div>
            ) : (
              <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-charcoal/60">
                No purchase links for this concept comparison.
              </p>
            )}
          </Container>
        </section>

        {/* Related content from the comparison files */}
        <section aria-labelledby="related-heading" className="bg-ivory">
          <Container className="py-16">
            <SectionHeading eyebrow="Keep exploring" title="Related content" />
            <h2 id="related-heading" className="sr-only">Related content</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {comparison.slug === "fiction-vs-non-fiction" ? (
                <>
                  <GuideCard
                    key="guide-10-books"
                    guide={{
                      slug: "ten-books-worth-reading",
                      title: "10 Books Worth Reading",
                      excerpt: "A short, opinionated shelf of books that repay the time they ask for.",
                      featuredImage: undefined,
                      categoryId: "cat-read-discover",
                      tags: ["books", "curated", "recommendations"],
                      publishedAt: "2026-12-05",
                      updatedAt: "2026-12-05",
                      readingTimeMinutes: 5,
                    }}
                  />
                  <GuideCard
                    key="guide-best-books"
                    guide={{
                      slug: "best-books-for-beginners",
                      title: "Best Books for Beginners",
                      excerpt: "For returning readers: short, gripping books that make finishing feel easy.",
                      featuredImage: undefined,
                      categoryId: "cat-read-discover",
                      tags: ["books", "beginner", "recommendations"],
                      publishedAt: "2026-12-05",
                      updatedAt: "2026-12-05",
                      readingTimeMinutes: 5,
                    }}
                  />
                  <GuideCard
                    key="guide-reading-habit"
                    guide={{
                      slug: "how-to-build-a-reading-habit",
                      title: "How to Build a Reading Habit",
                      excerpt: "Small, boring, effective changes that turn reading into something you just do.",
                      featuredImage: undefined,
                      categoryId: "cat-read-discover",
                      tags: ["reading", "habits", "fundamentals"],
                      publishedAt: "2026-12-05",
                      updatedAt: "2026-12-05",
                      readingTimeMinutes: 5,
                    }}
                  />
                </>
              ) : (
                <>
                  <GuideCard
                    key="guide-accessories"
                    guide={{
                      slug: "gaming-accessories-worth-buying",
                      title: "Gaming Accessories Worth Buying",
                      excerpt: "The upgrades that genuinely improve play — and the RGB tax you can skip.",
                      featuredImage: undefined,
                      categoryId: "cat-play-explore",
                      tags: ["accessories", "buying advice", "gaming"],
                      publishedAt: "2026-12-05",
                      updatedAt: "206-12-05",
                      readingTimeMinutes: 5,
                    }}
                  />
                  <GuideCard
                    key="guide-setup"
                    guide={{
                      slug: "how-to-build-your-first-gaming-setup",
                      title: "How to Build Your First Gaming Setup",
                      excerpt: "A calm, budget-aware path from empty desk to first session.",
                      featuredImage: undefined,
                      categoryId: "cat-play-explore",
                      tags: ["setup", "beginner", "pc gaming"],
                      publishedAt: "2026-12-05",
                      updatedAt: "2026-12-05",
                      readingTimeMinutes: 5,
                    }}
                  />
                </>
              )}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
