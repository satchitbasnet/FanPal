import type { Metadata } from "next";
import { DiscoverClient } from "@/components/discover/DiscoverClient";

export const metadata: Metadata = {
  title: "Discover creators",
  description: "Search and filter fictional Nepali creators on Fanclub Nepal.",
};

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase">Discover</p>
        <h1 className="display mt-3 text-4xl text-parchment sm:text-5xl">
          Find a club that fits
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mist/65 sm:text-base">
          Browse mock creators by category or search. Profiles, tiers, and content are
          fictional for this prototype.
        </p>
      </header>
      <div className="mt-10">
        <DiscoverClient />
      </div>
    </div>
  );
}
