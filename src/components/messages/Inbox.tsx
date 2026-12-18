"use client";

import { useState } from "react";
import type { Thread } from "@/lib/types";
import { formatDateTime, formatShortDate } from "@/lib/format";

export function Inbox({ threads }: { threads: Thread[] }) {
  const [activeId, setActiveId] = useState(threads[0]?.id ?? "");
  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  if (!active) {
    return (
      <p className="rounded-3xl border border-line/60 bg-ink-soft/60 p-8 text-mist/70">
        No prototype conversations yet.
      </p>
    );
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line/70 bg-ink-soft/50 lg:grid-cols-[320px_1fr]">
      <aside className="border-b border-line/60 lg:border-r lg:border-b-0">
        <div className="border-b border-line/50 px-4 py-4">
          <h2 className="text-sm font-semibold tracking-wide text-parchment uppercase">
            Inbox
          </h2>
          <p className="mt-1 text-xs text-mist/50">Prototype DMs · no live delivery</p>
        </div>
        <ul className="max-h-[40vh] overflow-y-auto lg:max-h-[28rem]" role="list">
          {threads.map((thread) => {
            const selected = thread.id === active.id;
            return (
              <li key={thread.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(thread.id)}
                  className={`flex w-full flex-col gap-1 border-b border-line/40 px-4 py-4 text-left transition-colors ${
                    selected ? "bg-mist/10" : "hover:bg-mist/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-parchment">{thread.fanName}</span>
                    <time className="text-[11px] text-mist/45" dateTime={thread.updatedAt}>
                      {formatShortDate(thread.updatedAt)}
                    </time>
                  </div>
                  <p className="line-clamp-2 text-sm text-mist/65">{thread.preview}</p>
                  {thread.unread ? (
                    <span className="mt-1 w-fit rounded-full bg-teal/30 px-2 py-0.5 text-[10px] tracking-wide text-teal-bright uppercase">
                      Unread
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <section className="flex min-h-[28rem] flex-col" aria-label={`Thread with ${active.fanName}`}>
        <div className="border-b border-line/50 px-5 py-4">
          <h3 className="display text-2xl text-parchment">{active.fanName}</h3>
          <p className="text-xs text-mist/50">Creator view · Anisha Rai studio</p>
        </div>
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-5">
          {active.messages.map((message) => {
            const mine = message.sender === "creator";
            return (
              <div
                key={message.id}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  mine
                    ? "ml-auto bg-teal/25 text-parchment"
                    : "mr-auto bg-mist/10 text-mist/90"
                }`}
              >
                <p>{message.body}</p>
                <time
                  className="mt-2 block text-[11px] text-mist/45"
                  dateTime={message.sentAt}
                >
                  {formatDateTime(message.sentAt)}
                </time>
              </div>
            );
          })}
        </div>
        <form
          className="border-t border-line/50 p-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="demo-reply" className="sr-only">
            Reply
          </label>
          <div className="flex gap-2">
            <input
              id="demo-reply"
              type="text"
              placeholder="Write a reply…"
              disabled
              className="flex-1 cursor-not-allowed rounded-full border border-line bg-ink/40 px-4 py-3 text-sm text-mist/40"
            />
            <button
              type="submit"
              disabled
              className="cursor-not-allowed rounded-full bg-mist/10 px-4 py-3 text-sm font-semibold text-mist/40"
            >
              Send (demo)
            </button>
          </div>
          <p className="mt-2 text-xs text-mist/45">
            Messaging is a visual prototype — replies are disabled.
          </p>
        </form>
      </section>
    </div>
  );
}
