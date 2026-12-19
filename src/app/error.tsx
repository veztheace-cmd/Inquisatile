"use client";

import Link from "next/link";
import { useEffect } from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import { siteConfig } from "@/lib/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to console for debugging
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center">
        <Container className="py-20 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-amber-dark">
            Something went wrong
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            We hit a snag.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-charcoal/70">
            This isn&apos;t supposed to happen. Our team has been notified.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => reset()}
              className="focus-ring inline-flex items-center rounded-full bg-charcoal px-6 py-3 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
            >
              Try again
            </button>
            <Link
              href="/"
              className="focus-ring inline-flex items-center rounded-full border border-charcoal/20 bg-transparent px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
            >
              Back to the homepage
            </Link>
            <Link
              href="/discover"
              className="focus-ring inline-flex items-center rounded-full border border-charcoal/20 bg-transparent px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:border-sage hover:text-sage-dark"
            >
              Browse discoveries
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
