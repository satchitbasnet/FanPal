import type { DemoEarnings } from "@/lib/types";
import { formatCount, formatNpr } from "@/lib/format";

export function EarningsPanel({ earnings }: { earnings: DemoEarnings }) {
  return (
    <section
      aria-labelledby="demo-earnings-heading"
      className="rounded-3xl border border-brass/35 bg-gradient-to-br from-brass/12 via-ink-soft to-ink-soft p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
            Demo earnings
          </p>
          <h2 id="demo-earnings-heading" className="display mt-2 text-3xl text-parchment sm:text-4xl">
            {earnings.monthLabel}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-mist/65">{earnings.note}</p>
        </div>
        <span className="rounded-full border border-brass/40 bg-ink/40 px-3 py-1 text-[11px] font-medium tracking-wide text-brass uppercase">
          Not real money
        </span>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line/60 bg-ink/35 p-4">
          <dt className="text-xs tracking-wide text-mist/55 uppercase">Gross (demo)</dt>
          <dd className="display mt-2 text-3xl text-parchment">{formatNpr(earnings.grossPaisa)}</dd>
        </div>
        <div className="rounded-2xl border border-line/60 bg-ink/35 p-4">
          <dt className="text-xs tracking-wide text-mist/55 uppercase">Platform fee (demo)</dt>
          <dd className="display mt-2 text-3xl text-parchment">
            {formatNpr(earnings.platformFeePaisa)}
          </dd>
        </div>
        <div className="rounded-2xl border border-line/60 bg-ink/35 p-4">
          <dt className="text-xs tracking-wide text-mist/55 uppercase">Net to creator (demo)</dt>
          <dd className="display mt-2 text-3xl text-brass">{formatNpr(earnings.netPaisa)}</dd>
        </div>
      </dl>

      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line/50 p-4">
          <dt className="text-xs text-mist/55 uppercase tracking-wide">Active members</dt>
          <dd className="mt-1 text-2xl font-semibold text-parchment">
            {formatCount(earnings.activeMembers)}
          </dd>
        </div>
        <div className="rounded-2xl border border-line/50 p-4">
          <dt className="text-xs text-mist/55 uppercase tracking-wide">New this month</dt>
          <dd className="mt-1 text-2xl font-semibold text-parchment">
            {formatCount(earnings.newMembers)}
          </dd>
        </div>
        <div className="rounded-2xl border border-line/50 p-4">
          <dt className="text-xs text-mist/55 uppercase tracking-wide">Booked calls</dt>
          <dd className="mt-1 text-2xl font-semibold text-parchment">
            {formatCount(earnings.bookedCalls)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
