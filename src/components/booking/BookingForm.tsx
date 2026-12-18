"use client";

import { useState } from "react";
import type { BookingSlot } from "@/lib/types";
import { formatDateTime, formatNpr } from "@/lib/format";

export function BookingForm({
  slots,
  creatorName,
}: {
  slots: BookingSlot[];
  creatorName: string;
}) {
  const [selected, setSelected] = useState<string | null>(
    slots.find((s) => s.status === "open")?.id ?? null,
  );
  const [requested, setRequested] = useState(false);

  const selectedSlot = slots.find((s) => s.id === selected);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-3xl border border-line/70 bg-ink-soft/60 p-6">
        <h2 className="display text-3xl text-parchment">Available slots</h2>
        <p className="mt-2 text-sm text-mist/65">
          Private 1:1 video calls with {creatorName}. Rooms and tokens are not live yet —
          this screen only demonstrates booking UX.
        </p>
        <ul className="mt-6 space-y-3" role="list">
          {slots.map((slot) => {
            const disabled = slot.status !== "open";
            const active = selected === slot.id;
            return (
              <li key={slot.id}>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setSelected(slot.id);
                    setRequested(false);
                  }}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left transition ${
                    disabled
                      ? "cursor-not-allowed border-line/40 bg-ink/20 text-mist/35"
                      : active
                        ? "border-brass/60 bg-brass/10"
                        : "border-line/70 bg-ink/30 hover:border-mist/30"
                  }`}
                >
                  <div>
                    <p className="font-medium text-parchment">{formatDateTime(slot.startsAt)}</p>
                    <p className="mt-1 text-xs text-mist/55">
                      {slot.durationMinutes} min · {formatNpr(slot.pricePaisa)}
                    </p>
                  </div>
                  <span className="rounded-full border border-line/60 px-2.5 py-1 text-[11px] tracking-wide uppercase">
                    {slot.status}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-3xl border border-line/70 bg-ink-soft/70 p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-brass uppercase">
          Prototype booking
        </p>
        <h2 className="display mt-2 text-3xl text-parchment">Request a call</h2>
        <p className="mt-2 text-sm text-mist/65">
          No payment is charged and no video room is created.
        </p>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-line/40 py-3">
            <dt className="text-mist/55">Creator</dt>
            <dd className="text-parchment">{creatorName}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line/40 py-3">
            <dt className="text-mist/55">Selected slot</dt>
            <dd className="text-right text-parchment">
              {selectedSlot ? formatDateTime(selectedSlot.startsAt) : "Choose an open slot"}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line/40 py-3">
            <dt className="text-mist/55">Price (demo)</dt>
            <dd className="text-parchment">
              {selectedSlot ? formatNpr(selectedSlot.pricePaisa) : "—"}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          disabled={!selectedSlot}
          onClick={() => setRequested(true)}
          className="mt-6 w-full rounded-full bg-brass px-4 py-3 text-sm font-semibold text-ink transition enabled:hover:bg-parchment disabled:cursor-not-allowed disabled:bg-mist/15 disabled:text-mist/40"
        >
          Request booking (demo)
        </button>

        {requested ? (
          <p
            role="status"
            className="mt-4 rounded-2xl border border-teal/40 bg-teal/15 px-4 py-3 text-sm text-mist/90"
          >
            Demo request recorded locally in the UI only. A real call was not scheduled and
            no payment was taken.
          </p>
        ) : (
          <p className="mt-4 text-xs text-mist/45">
            Creators control availability and tier entitlements. Unlimited access is never
            promised.
          </p>
        )}
      </section>
    </div>
  );
}
