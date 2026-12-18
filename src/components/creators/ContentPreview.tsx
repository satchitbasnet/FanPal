import type { ContentItem } from "@/lib/types";
import { formatShortDate } from "@/lib/format";

const kindLabel = {
  photo: "Photo",
  video: "Video",
  note: "Note",
} as const;

export function ContentPreview({ item }: { item: ContentItem }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-line/70 bg-ink-soft/70">
      <div className="flex h-36 items-end bg-gradient-to-br from-teal/40 via-ink to-ink-soft p-4">
        <span className="rounded-full border border-mist/20 bg-ink/50 px-2.5 py-1 text-[11px] uppercase tracking-wide text-mist/80">
          {kindLabel[item.kind]}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium text-parchment">{item.title}</h3>
          <time className="shrink-0 text-xs text-mist/45" dateTime={item.publishedAt}>
            {formatShortDate(item.publishedAt)}
          </time>
        </div>
        <p className="text-sm text-mist/65">{item.teaser}</p>
        <p className="text-xs tracking-wide text-brass/90 uppercase">
          Members · {item.requiredTier}
        </p>
      </div>
      {item.locked ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/55 px-4 text-center backdrop-blur-[2px]">
          <span className="rounded-full border border-brass/50 bg-ink/70 px-3 py-1 text-xs font-medium tracking-wide text-brass uppercase">
            Exclusive preview
          </span>
          <p className="max-w-[16rem] text-sm text-parchment/90">
            Join a membership tier to unlock. Content stays locked in this prototype.
          </p>
        </div>
      ) : null}
    </article>
  );
}
