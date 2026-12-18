import type { Metadata } from "next";
import { Inbox } from "@/components/messages/Inbox";
import { threads } from "@/data/mock";

export const metadata: Metadata = {
  title: "Messages",
  description: "Prototype direct-message inbox with mock conversations.",
};

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-brass uppercase">
          Direct messages
        </p>
        <h1 className="display mt-3 text-4xl text-parchment sm:text-5xl">Inbox prototype</h1>
        <p className="mt-3 text-sm leading-relaxed text-mist/65 sm:text-base">
          Sample member threads for a creator studio. Sending is disabled — reporting,
          blocking, and access policy arrive in a later milestone.
        </p>
      </header>
      <div className="mt-10">
        <Inbox threads={threads} />
      </div>
    </div>
  );
}
