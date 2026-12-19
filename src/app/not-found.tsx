import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import NotFoundSearch from "./not-found-search";
import { siteConfig, metadataBase } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center">
        <Container className="py-20 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-sage-dark">
            404
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            This page went exploring.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-charcoal/70">
            We couldn&apos;t find what you were looking for — but there&apos;s
            plenty worth discovering.
          </p>

          {/* Search box - client component */}
          <NotFoundSearch />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="focus-ring inline-flex items-center rounded-full bg-charcoal px-6 py-3 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
            >
              Back to the homepage
            </Link>
            <Link
              href="/discover"
              className="focus-ring inline-flex items-center rounded-full border border-charcoal/20 bg-transparent px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
            >
              Browse discoveries
            </Link>
            <Link
              href="/compare"
              className="focus-ring inline-flex items-center rounded-full border border-charcoal/20 bg-transparent px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
            >
              View comparisons
            </Link>
            <Link
              href="/guides"
              className="focus-ring inline-flex items-center rounded-full border border-charcoal/20 bg-transparent px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
            >
              Read guides
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}