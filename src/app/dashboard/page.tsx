import type { Metadata } from "next";
import Link from "next/link";
import { EarningsPanel } from "@/components/dashboard/EarningsPanel";
import { demoEarnings, featuredCreator } from "@/data/mock";
import { formatCount, formatNpr } from "@/lib/format";

export const metadata: Metadata = {
  title: "Creator dashboard",
  description: "Demo creator dashboard with clearly labeled mock earnings.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase">
            Creator dashboard
          </p>
          <h1 className="display mt-3 text-4xl text-parchment sm:text-5xl">
            {featuredCreator.displayName}
          </h1>
          <p className="mt-2 text-sm text-mist/65">
            Prototype studio overview · fictional account · {featuredCreator.handle}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/messages"
            className="rounded-full border border-line px-4 py-2 text-sm text-parchment hover:border-mist/40"
          >
            Messages
          </Link>
          <Link
            href="/booking"
            className="rounded-full bg-brass px-4 py-2 text-sm font-semibold text-ink hover:bg-parchment"
          >
            Call availability
          </Link>
        </div>
      </header>

      <EarningsPanel earnings={demoEarnings} />

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl border border-line/70 bg-ink-soft/60 p-6">
          <h2 className="display text-2xl text-parchment">Tier mix (demo)</h2>
          <ul className="mt-5 space-y-4">
            {featuredCreator.tiers.map((tier) => (
              <li
                key={tier.id}
                className="flex items-center justify-between gap-4 border-b border-line/40 pb-3 text-sm"
              >
                <div>
                  <p className="font-medium text-parchment">{tier.name}</p>
                  <p className="text-mist/50">{formatNpr(tier.pricePaisa)} / month</p>
                </div>
                <p className="text-mist/70">
                  {tier.id === "fan" ? "58%" : tier.id === "insider" ? "31%" : "11%"}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-mist/45">
            Percentages are illustrative mock data for layout review.
          </p>
        </article>

        <article className="rounded-3xl border border-line/70 bg-ink-soft/60 p-6">
          <h2 className="display text-2xl text-parchment">Studio checklist</h2>
          <ul className="mt-5 space-y-3 text-sm text-mist/75">
            <li className="rounded-2xl border border-line/50 px-4 py-3">
              Profile live with {formatCount(featuredCreator.content.length)} exclusive previews
            </li>
            <li className="rounded-2xl border border-line/50 px-4 py-3">
              Memberships priced in NPR (paisa stored as integers)
            </li>
            <li className="rounded-2xl border border-line/50 px-4 py-3">
              Payouts, KYC, and age checks — not in this prototype
            </li>
            <li className="rounded-2xl border border-line/50 px-4 py-3">
              Safety: non-explicit policy enforced in product copy
            </li>
          </ul>
          <button
            type="button"
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-full border border-line bg-mist/5 px-4 py-3 text-sm font-semibold text-mist/40"
          >
            Request payout — demo disabled
          </button>
        </article>
      </section>
    </div>
  );
}
