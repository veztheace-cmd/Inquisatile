"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import type { SearchRecord } from "@/lib/discover";
import type { Category } from "@/types";
import type FuseDefault from "fuse.js";

type FuseType = InstanceType<typeof FuseDefault<SearchRecord>>;

type DiscoverExplorerProps = {
  records: SearchRecord[];
  categories: Category[];
  allTags: string[];
};

type Filters = {
  q: string;
  category: string; // category slug or ""
  type: string; // typeLabel or ""
  tag: string;
};

const EMPTY_FILTERS: Filters = { q: "", category: "", type: "", tag: "" };

function filtersFromParams(searchParams: URLSearchParams): Filters {
  return {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    type: searchParams.get("type") ?? "",
    tag: searchParams.get("tag") ?? "",
  };
}

export default function DiscoverExplorer({ records, categories, allTags }: DiscoverExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<Filters>(() => filtersFromParams(searchParams));
  const [query, setQuery] = useState(filters.q);
  const [fuse, setFuse] = useState<FuseType | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load Fuse.js lazily on the client.
  useEffect(() => {
    let cancelled = false;
    import("fuse.js").then(({ default: Fuse }) => {
      if (!cancelled) {
        setFuse(
          new Fuse(records, {
            keys: [
              { name: "title", weight: 2 },
              { name: "description", weight: 1 },
              { name: "tags", weight: 1.5 },
              { name: "keywords", weight: 0.5 },
            ],
            threshold: 0.4,
            ignoreLocation: true,
          }),
        );
      }
    });
    return () => {
      cancelled = true;
    };
  }, [records]);

  // Keep state in sync when the URL changes (back/forward, shared links).
  useEffect(() => {
    const fromUrl = filtersFromParams(searchParams);
    setFilters(fromUrl);
    setQuery(fromUrl.q);
  }, [searchParams]);

  // Persist filter changes to the URL so results are shareable.
  const applyFilters = (next: Filters) => {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.category) params.set("category", next.category);
    if (next.type) params.set("type", next.type);
    if (next.tag) params.set("tag", next.tag);
    const qs = params.toString();
    router.replace(qs ? `/discover?${qs}` : "/discover", { scroll: false });
  };

  const setFilter = (patch: Partial<Filters>) => applyFilters({ ...filters, ...patch });

  // Debounce free-text search into the URL/filter state.
  useEffect(() => {
    if (query === filters.q) return;
    const timer = setTimeout(() => setFilter({ q: query }), 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const results = useMemo(() => {
    let list: SearchRecord[];
    const query = filters.q.trim();
    if (query && fuse) {
      list = fuse.search(query).map((r) => r.item);
    } else {
      list = records;
    }
    if (filters.category) {
      list = list.filter((r) => r.categoryId === categories.find((c) => c.slug === filters.category)?.id);
    }
    if (filters.type) {
      list = list.filter((r) => r.typeLabel === filters.type);
    }
    if (filters.tag) {
      list = list.filter((r) => r.tags.includes(filters.tag));
    }
    return list;
  }, [records, filters, categories, fuse]);

  const hasActiveFilters =
    filters.q !== "" || filters.category !== "" || filters.type !== "" || filters.tag !== "";

  const chipBase =
    "focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-colors";
  const chipOff = "border-charcoal/15 bg-white text-charcoal/70 hover:border-sage hover:text-sage-dark";
  const chipOn = "border-charcoal bg-charcoal text-ivory";

  return (
    <div>
      {/* Search box */}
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
        <label htmlFor="discover-search" className="sr-only">
          Search discoveries and comparisons
        </label>
        <input
          id="discover-search"
          ref={searchInputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search discoveries, guides and comparisons…"
          className="focus-ring min-w-0 flex-1 rounded bg-transparent py-2 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none"
        />
      </div>

      {/* Filters */}
      <div className="mt-6 space-y-4">
        <fieldset>
          <legend className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
            Category
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = filters.category === category.slug;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  className={`${chipBase} ${active ? chipOn : chipOff}`}
                  onClick={() => setFilter({ category: active ? "" : category.slug })}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
            Content type
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[...new Set(records.map((r) => r.typeLabel))].map((typeLabel) => {
              const active = filters.type === typeLabel;
              return (
                <button
                  key={typeLabel}
                  type="button"
                  aria-pressed={active}
                  className={`${chipBase} ${active ? chipOn : chipOff}`}
                  onClick={() => setFilter({ type: active ? "" : typeLabel })}
                >
                  {typeLabel}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
            Tags
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {allTags.map((tag) => {
              const active = filters.tag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  className={`${chipBase} ${active ? chipOn : chipOff}`}
                  onClick={() => setFilter({ tag: active ? "" : tag })}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Results meta */}
      <div className="mt-10 flex items-center justify-between gap-4">
        <p className="text-sm text-charcoal/70" role="status">
          {results.length} {results.length === 1 ? "result" : "results"}
          {hasActiveFilters ? " for your filters" : ""}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            className="focus-ring rounded text-sm font-semibold text-sage-dark underline-offset-2 hover:underline"
            onClick={() => {
              setQuery("");
              applyFilters(EMPTY_FILTERS);
            }}
          >
            Clear all filters
          </button>
        ) : null}
      </div>

      {/* Results grid */}
      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((record) => (
            <li key={`${record.kind}-${record.id}`}>
              <article className="focus-ring group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow duration-200 hover:shadow-lg">
                <Link href={record.href} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage/15">
                    {record.image ? (
                      <Image
                        src={record.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ImagePlaceholder label={record.title} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
                      {record.typeLabel}
                    </p>
                    <h2 className="mt-2 font-heading text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-sage-dark">
                      {record.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                      {record.description}
                    </p>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-charcoal/10 bg-white px-8 py-16 text-center">
          <p className="font-heading text-lg font-bold text-charcoal">
            Nothing matches — yet.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal/70">
            Try a different word, or clear a filter or two. New discoveries
            are added all the time.
          </p>
          <button
            type="button"
            className="focus-ring mt-6 inline-flex items-center rounded-full bg-charcoal px-6 py-3 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
            onClick={() => {
              setQuery("");
              applyFilters(EMPTY_FILTERS);
            }}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
