import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import ComparisonCard from "@/components/comparison/ComparisonCard";
import { comparisons } from "@/data";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export async function generateMetadata(): Promise<Metadata> {
  const canonicalUrl = new URL("/compare", metadataBase).toString();

  return {
    title: "Compare",
    description:
      "Plain-language product and platform comparisons from Inquisatile — trade-offs, specs, pros and cons explained without the jargon.",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: "Compare | Inquisatile",
      description:
        "Plain-language product and platform comparisons from Inquisatile — trade-offs, specs, pros and cons explained without the jargon.",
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
      title: "Compare | Inquisatile",
      description:
        "Plain-language product and platform comparisons from Inquisatile — trade-offs, specs, pros and cons explained without the jargon.",
      images: ["/opengraph-image.png"],
    },
    robots: { index: true, follow: true },
  };
}

export default function ComparePage() {
  const canonicalUrl = new URL("/compare", metadataBase).toString();

  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          <section aria-labelledby="compare-heading" className="bg-ivory">
            <Container className="py-16 sm:py-20">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Decisions, made simpler
              </p>
              <h1
                id="compare-heading"
                className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl"
              >
                Compare
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                Honest side-by-sides that explain the trade-offs in plain
                language — what matters, what doesn&apos;t, and who each option
                is really for.
              </p>
            </Container>
          </section>

          <section aria-label="All comparisons" className="bg-white">
            <Container className="py-12 sm:py-16">
              <div className="grid gap-6 lg:grid-cols-2">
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
        </main>
        <Footer />
      </div>
    </>
  );
}