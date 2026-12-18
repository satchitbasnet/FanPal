import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/50 bg-ink-soft/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="display text-2xl text-parchment">Fanclub Nepal</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-mist/65">
            Premium, non-explicit memberships for Nepali fashion, lifestyle, and coaching
            creators. Payments and live calls are demo-only in this prototype.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-mist/70">
          <Link href="/discover" className="hover:text-brass">
            Discover
          </Link>
          <Link href="/dashboard" className="hover:text-brass">
            Creator dashboard
          </Link>
          <Link href="/messages" className="hover:text-brass">
            Messages
          </Link>
          <Link href="/booking" className="hover:text-brass">
            Book a call
          </Link>
        </div>
      </div>
      <div className="border-t border-line/40 px-4 py-4 text-center text-xs text-mist/45 sm:px-6">
        Fictional creators · Mock data · 18+ non-explicit pilot concept
      </div>
    </footer>
  );
}
