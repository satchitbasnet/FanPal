import Link from "next/link";
import { CreatorCard } from "@/components/creators/CreatorCard";
import { creators, featuredCreator } from "@/data/mock";
import { formatCount, formatNpr } from "@/lib/format";

export default function HomePage() {
  const spotlight = creators.slice(0, 3);
  const fromPrice = Math.min(...featuredCreator.tiers.map((t) => t.pricePaisa));

  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: `radial-gradient(ellipse at 70% 40%, ${featuredCreator.accentTo}33, transparent 55%), linear-gradient(120deg, #06110e, #0f2a24 55%, #1a3d34)`,
          }}
          aria-hidden
        />
        <div className="hero-sheen absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="fade-up max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.28em] text-brass uppercase">
              Fanclub Nepal
            </p>
            <h1 className="display mt-4 text-5xl leading-[1.05] text-parchment sm:text-6xl lg:text-7xl">
              Membership homes for Nepal’s creators
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-mist/75 sm:text-lg">
              Premium, non-explicit clubs for fashion, beauty, fitness, and culture. Fans
              unlock exclusive drops in NPR — this build is a visual prototype with mock data.
            </p>
            <div className="fade-up-delay mt-8 flex flex-wrap gap-3">
              <Link
                href="/discover"
                className="rounded-full bg-brass px-6 py-3 text-sm font-semibold text-ink transition hover:bg-parchment"
              >
                Discover creators
              </Link>
              <Link
                href={`/creators/${featuredCreator.slug}`}
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-parchment transition hover:border-mist/40"
              >
                View sample profile
              </Link>
            </div>
          </div>

          <aside className="fade-up-delay-2 rounded-[2rem] border border-line/70 bg-ink/45 p-6 backdrop-blur-md sm:p-8">
            <p className="text-xs tracking-wide text-mist/55 uppercase">Featured club</p>
            <p className="display mt-3 text-3xl text-parchment">{featuredCreator.displayName}</p>
            <p className="mt-2 text-sm text-mist/65">{featuredCreator.tagline}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-mist/45">Members</dt>
                <dd className="mt-1 text-xl font-semibold text-parchment">
                  {formatCount(featuredCreator.memberCount)}
                </dd>
              </div>
              <div>
                <dt className="text-mist/45">From</dt>
                <dd className="mt-1 text-xl font-semibold text-brass">{formatNpr(fromPrice)}</dd>
              </div>
            </dl>
            <Link
              href={`/creators/${featuredCreator.slug}`}
              className="mt-6 inline-flex text-sm font-medium text-teal-bright hover:text-brass"
            >
              Open profile →
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-3xl text-parchment sm:text-4xl">Creators in the pilot</h2>
            <p className="mt-2 max-w-xl text-sm text-mist/65">
              Fictional profiles across fashion, fitness, beauty, travel, dance, and food —
              all non-explicit.
            </p>
          </div>
          <Link href="/discover" className="text-sm font-medium text-brass hover:text-parchment">
            Browse all
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spotlight.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      <section className="border-y border-line/40 bg-ink-soft/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Tiered clubs in NPR",
              body: "Creators publish Fan, Insider, and VIP memberships with clear perks. Join buttons stay demo-disabled.",
            },
            {
              title: "Exclusive previews",
              body: "Locked photo, video, and note teasers show what members unlock — private media is not delivered here.",
            },
            {
              title: "DMs & scheduled calls",
              body: "Prototype inbox and booking screens sketch future Daily rooms. No live calls or payments yet.",
            },
          ].map((item) => (
            <article key={item.title}>
              <h3 className="display text-2xl text-parchment">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist/65">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
