"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type SearchBarProps = {
  /** Unique id for the input, so links/buttons can focus it. */
  id?: string;
  placeholder?: string;
  onSubmit?: (query: string) => void;
  className?: string;
};

export default function SearchBar({
  id = "search-query",
  placeholder = "What would you like to explore?",
  onSubmit,
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSubmit?.(trimmed);
    }
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex w-full items-center gap-2 rounded-full border border-charcoal/15 bg-white p-1.5 pl-5 shadow-sm transition-colors focus-within:border-sage ${className}`}
    >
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
      <label htmlFor={id} className="sr-only">
        Search
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="focus-ring min-w-0 flex-1 rounded bg-transparent py-2 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none"
      />
      <button
        type="submit"
        className="focus-ring shrink-0 rounded-full bg-charcoal px-5 py-2.5 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
      >
        Search
      </button>
    </form>
  );
}
