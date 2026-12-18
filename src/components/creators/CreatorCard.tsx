import Link from "next/link";
import type { Creator } from "@/lib/types";
import { formatCount } from "@/lib/format";

export function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <Link
      href={`/creators/${creator.slug}`}
      className="lift group block overflow-hidden rounded-3xl border border-line/70 bg-ink-soft/70"
    >
      <div
        className="relative h-40 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${creator.accentFrom}, ${creator.accentTo})`,
        }}
      >
        <div className="absolute inset-0 opacity-30 hero-sheen" />
        <div className="absolute inset-0 flex items-end justify-between p-4">
          <span className="rounded-full bg-ink/45 px-3 py-1 text-[11px] font-medium tracking-wide text-parchment uppercase backdrop-blur">
            {creator.category}
          </span>
          <span className="text-xs text-parchment/85">
            {formatCount(creator.memberCount)} members
          </span>
        </div>
      </div>
      <div className="space-y-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display text-2xl text-parchment transition-colors group-hover:text-brass">
            {creator.displayName}
          </h3>
          <span className="shrink-0 text-xs text-mist/55">{creator.city}</span>
        </div>
        <p className="text-sm text-mist/55">{creator.handle}</p>
        <p className="text-sm leading-relaxed text-mist/75">{creator.tagline}</p>
      </div>
    </Link>
  );
}
