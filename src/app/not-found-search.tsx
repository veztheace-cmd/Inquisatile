"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

export default function NotFoundSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim()) {
      router.push(`/discover?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="mt-10 max-w-xl mx-auto">
      <div className="flex w-full items-center gap-2 rounded-full border border-charcoal/15 bg-white p-1.5 pl-5 shadow-sm transition-colors focus-within:border-sage">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 text-charcoal/40"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <label htmlFor="notfound-search" className="sr-only">
          Search
        </label>
        <input
          id="notfound-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search discoveries, guides and comparisons…"
          className="focus-ring min-w-0 flex-1 rounded bg-transparent py-2 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none"
        />
        <button
          type="submit"
          className="focus-ring shrink-0 rounded-full bg-charcoal px-5 py-2.5 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
        >
          Search
        </button>
      </div>
    </form>
  );
}