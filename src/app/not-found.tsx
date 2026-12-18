import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-xs tracking-[0.2em] text-brass uppercase">404</p>
      <h1 className="display mt-3 text-4xl text-parchment">Page not found</h1>
      <p className="mt-3 text-sm text-mist/65">
        That route is not part of the Fanclub Nepal prototype.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink hover:bg-parchment"
      >
        Back home
      </Link>
    </div>
  );
}
