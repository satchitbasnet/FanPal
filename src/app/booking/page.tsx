import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { bookingSlots, featuredCreator } from "@/data/mock";

export const metadata: Metadata = {
  title: "Book a private call",
  description: "Prototype private video-call booking screen. No live rooms or payments.",
};

export default function BookingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase">
          Private video calls
        </p>
        <h1 className="display mt-3 text-4xl text-parchment sm:text-5xl">
          Schedule with {featuredCreator.displayName}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mist/65 sm:text-base">
          Scheduled 1:1 sessions with creator-controlled availability. This prototype does
          not start Daily rooms, charge NPR, or issue access tokens.
        </p>
      </header>
      <div className="mt-10">
        <BookingForm slots={bookingSlots} creatorName={featuredCreator.displayName} />
      </div>
    </div>
  );
}
