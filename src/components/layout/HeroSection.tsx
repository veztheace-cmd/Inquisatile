"use client";

import { useRouter } from "next/navigation";
import SearchBar from "@/components/common/SearchBar";

/**
 * Homepage hero: headline, short intro and the prominent search bar.
 * The navbar's Search item focuses this input via #hero-search-input.
 * Submitting navigates to /discover?q=… (PRD 9.5).
 */
export default function HeroSection() {
  const router = useRouter();

  const handleSearch = (query: string) => {
    router.push(`/discover?q=${encodeURIComponent(query)}`);
  };

  return (
    <section aria-labelledby="hero-heading" className="bg-ivory">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
        <h1
          id="hero-heading"
          className="font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
        >
          Find something worth exploring.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/70">
          Inquisatile helps you discover hobbies, gear and ideas you
          didn&apos;t know you wanted — with clear guides and honest
          comparisons.
        </p>
        {/* Keep the wrapper id for the navbar's focus behaviour. */}
        <div id="hero-search" className="mt-10 w-full max-w-xl scroll-mt-24">
          <SearchBar id="hero-search-input" onSubmit={handleSearch} />
        </div>
        <p className="mt-4 text-sm text-charcoal/50">
          Try &ldquo;film photography&rdquo;, &ldquo;board games&rdquo; or &ldquo;e-readers&rdquo;
        </p>
      </div>
    </section>
  );
}
