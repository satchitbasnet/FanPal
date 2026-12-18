import type { MembershipTier } from "@/lib/types";
import { formatNpr } from "@/lib/format";

export function TierCard({ tier }: { tier: MembershipTier }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl border p-6 ${
        tier.highlighted
          ? "border-brass/60 bg-gradient-to-b from-brass/15 to-ink-soft/80 shadow-[0_0_0_1px_color-mix(in_oklab,var(--brass)_25%,transparent)]"
          : "border-line/70 bg-ink-soft/60"
      }`}
    >
      {tier.highlighted ? (
        <span className="absolute -top-3 left-6 rounded-full bg-brass px-3 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
          Most chosen
        </span>
      ) : null}
      <p className="text-sm font-medium tracking-wide text-teal-bright uppercase">{tier.name}</p>
      <p className="display mt-3 text-4xl text-parchment">{formatNpr(tier.pricePaisa)}</p>
      <p className="mt-1 text-xs text-mist/50">per month · NPR · demo pricing</p>
      <p className="mt-4 text-sm leading-relaxed text-mist/75">{tier.description}</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm text-mist/80">
        {tier.perks.map((perk) => (
          <li key={perk} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
            <span>{perk}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        disabled
        title="Payments are not connected in this prototype"
        className="mt-6 w-full cursor-not-allowed rounded-full border border-line bg-mist/5 px-4 py-3 text-sm font-semibold text-mist/45"
      >
        Join tier — demo only
      </button>
    </article>
  );
}
