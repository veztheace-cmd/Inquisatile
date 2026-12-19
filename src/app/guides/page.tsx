import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import GuideCard from "@/components/content/GuideCard";
import { getGuides } from "@/lib/guides";
import { getCategoriesSorted } from "@/data";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

type PageProps = {
  searchParams: Promise<{ category?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { category } = await searchParams;
  const canonicalUrl = new URL(category ? `/guides?category=${category}` : "/guides", metadataBase).toString();

  return {
    title: "Guides",
    description:
      "Beginner-friendly guides from Inquisatile — photography, reading and gaming, explained step by step with honest advice.",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: "Guides | Inquisatile",
      description:
        "Beginner-friendly guides from Inquisatile — photography, reading and gaming, explained step by step with honest advice.",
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
      title: "Guides | Inquisatile",
      description:
        "Beginner-friendly guides from Inquisatile — photography, reading and gaming, explained step by step with honest advice.",
      images: ["/opengraph-image.png"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function GuidesPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  const categories = getCategoriesSorted();
  const activeCategory = categories.find((c) => c.slug === category);
  const allGuides = getGuides();
  const guides = activeCategory
    ? allGuides.filter((guide) => guide.categoryId === activeCategory.id)
    : allGuides;

  const chipBase =
    "focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-colors";
  const chipOff = "border-charcoal/15 bg-white text-charcoal/70 hover:border-sage hover:text-sage-dark";
  const chipOn = "border-charcoal bg-charcoal text-ivory";

  const canonicalUrl = new URL(category ? `/guides?category=${category}` : "/guides", metadataBase).toString();

  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <section aria-labelledby="guides-heading" className="bg-ivory">
            <Container className="py-16 sm:py-20">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Learn something new
              </p>
              <h1
                id="guides-heading"
                className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl"
              >
                Guides
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                Step-by-step starting points for photography, reading and
                gaming — written to be useful on day one, not someday.
              </p>
            </Container>
          </section>

          <section aria-label="Guide library" className="bg-white">
            <Container className="py-12 sm:py-16">
              {/* Category filter — server-side via URL param, shareable */}
              <nav aria-label="Filter guides by category">
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <Link
                      href="/guides"
                      aria-current={!activeCategory ? "true" : undefined}
                      className={`${chipBase} ${!activeCategory ? chipOn : chipOff}`}
                    >
                      All
                    </Link>
                  </li>
                  {categories.map((c) => {
                    const active = activeCategory?.id === c.id;
                    return (
                      <li key={c.id}>
                        <Link
                          href={`/guides?category=${c.slug}`}
                          aria-current={active ? "true" : undefined}
                          className={`${chipBase} ${active ? chipOn : chipOff}`}
                        >
                          {c.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {guides.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} />
                ))}
              </div>

              {guides.length === 0 ? (
                <p className="mt-10 rounded-2xl border border-charcoal/10 bg-ivory px-8 py-16 text-center text-charcoal/70">
                  No guides in this category yet — check back soon.
                </p>
              ) : null}
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}