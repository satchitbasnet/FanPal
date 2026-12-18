"use client";

import { useMemo, useState } from "react";
import { CreatorCard } from "@/components/creators/CreatorCard";
import { categories, creators } from "@/data/mock";

export function DiscoverClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creators.filter((creator) => {
      const matchesCategory = category === "All" || creator.category === category;
      const haystack = [
        creator.displayName,
        creator.handle,
        creator.city,
        creator.tagline,
        creator.category,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <label htmlFor="creator-search" className="text-xs tracking-wide text-mist/55 uppercase">
            Search creators
          </label>
          <input
            id="creator-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, city, or vibe…"
            className="mt-2 w-full rounded-full border border-line bg-ink/50 px-5 py-3 text-sm text-parchment outline-none ring-brass/40 placeholder:text-mist/35 focus:ring-2"
          />
        </div>
        <p className="text-sm text-mist/55">
          Showing <span className="text-parchment">{filtered.length}</span> of {creators.length}
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                active
                  ? "bg-brass text-ink"
                  : "border border-line text-mist/70 hover:border-mist/30 hover:text-parchment"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-3xl border border-line/60 bg-ink-soft/50 px-6 py-12 text-center text-mist/65">
          No creators match that search. Try another city or category.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  );
}
