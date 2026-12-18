import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPreview } from "@/components/creators/ContentPreview";
import { TierCard } from "@/components/creators/TierCard";
import { creators, getCreator } from "@/data/mock";
import { formatCount } from "@/lib/format";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return creators.map((creator) => ({ slug: creator.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = getCreator(slug);
  if (!creator) return { title: "Creator" };
  return {
    title: creator.displayName,
    description: creator.tagline,
  };
}

export default async function CreatorProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const creator = getCreator(slug);
  if (!creator) notFound();

  return (
    <div>
      <section
        className="relative overflow-hidden border-b border-line/40"
        style={{
          background: `linear-gradient(135deg, ${creator.accentFrom}, ${creator.accentTo}55 45%, #071512)`,
        }}
      >
        <div className="hero-sheen absolute inset-0 opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <Link href="/discover" className="text-sm text-mist/70 hover:text-brass">
            ← Back to discover
          </Link>
          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-parchment/80 uppercase">
              {creator.category} · {creator.city}
            </p>
            <h1 className="display mt-3 text-5xl text-parchment sm:text-6xl">
              {creator.displayName}
            </h1>
            <p className="mt-2 text-sm text-mist/70">{creator.handle}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-parchment/90">
              {creator.bio}
            </p>
            <p className="mt-6 text-sm text-mist/75">
              <span className="font-semibold text-parchment">
                {formatCount(creator.memberCount)}
              </span>{" "}
              members · non-explicit club
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink hover:bg-parchment"
              >
                Book private call (demo)
              </Link>
              <Link
                href="/messages"
                className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-parchment hover:border-mist/40"
              >
                Open inbox prototype
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        <section aria-labelledby="tiers-heading">
          <div className="max-w-2xl">
            <h2 id="tiers-heading" className="display text-3xl text-parchment sm:text-4xl">
              Membership tiers
            </h2>
            <p className="mt-2 text-sm text-mist/65">
              Prices shown in NPR. Join actions are disabled — no payments in this milestone.
            </p>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {creator.tiers.map((tier) => (
              <TierCard key={tier.id} tier={tier} />
            ))}
          </div>
        </section>

        <section aria-labelledby="content-heading">
          <div className="max-w-2xl">
            <h2 id="content-heading" className="display text-3xl text-parchment sm:text-4xl">
              Exclusive content previews
            </h2>
            <p className="mt-2 text-sm text-mist/65">
              Locked teasers only. Private media delivery comes in a later milestone.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {creator.content.map((item) => (
              <ContentPreview key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
