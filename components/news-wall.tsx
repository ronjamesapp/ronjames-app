"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { NEWS_POSTS, ROLES_IN_NEWS, type NewsPost, type Role } from "@/lib/news";

function Z({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-14 -78 98 98"
      aria-hidden="true"
      className={className}
      fill="#0c0c0d"
      stroke="#0c0c0d"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16-2V15M44-2V15M14-22Q-4-14-8-28M46-26Q58-13 69-22" fill="none" />
      <path d="M61.9-57.1L33.6-15H59.7V0H.6L28.8-42.1H5.2V-57.1Z" fill="#ff3131" />
      <g fill="#fff" strokeWidth="4">
        <ellipse cx="25" cy="-60" rx="8" ry="10" />
        <ellipse cx="42" cy="-60" rx="8" ry="10" />
      </g>
      <g stroke="none">
        <circle cx="28" cy="-59" r="3.8" />
        <circle cx="45" cy="-59" r="3.8" />
      </g>
    </svg>
  );
}

function Visual({ v }: { v: NewsPost["visual"] }) {
  switch (v.kind) {
    case "picture":
      return (
        <Image
          src={v.src}
          alt={v.alt}
          width={1600}
          height={1000}
          sizes="(min-width: 680px) 640px, 100vw"
          className="w-full rounded-xl"
        />
      );
    case "live":
      return (
        <div className="flex-1 rounded-xl bg-ink p-4 text-paper">
          <p className="flex items-center justify-end gap-2 text-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-paper" />
            Live
          </p>
          <p className="mt-2 text-4xl font-black tracking-tight">{v.big}</p>
          <p className="mt-1 font-bold leading-tight">{v.label}</p>
        </div>
      );
    case "podcast":
      return (
        <div className="rounded-xl bg-ink p-4 text-paper">
          <p className="font-bold">{v.start}</p>
          <p className="text-sm text-paper/75">{v.length}</p>
          <div aria-hidden="true" className="mt-3 flex h-8 items-center gap-1">
            {[9, 16, 26, 14, 30, 19, 32, 22, 12, 28, 17, 31, 10, 20, 27, 13].map(
              (h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded ${i < 5 ? "bg-paper" : "bg-paper/35"}`}
                  style={{ height: h }}
                />
              ),
            )}
          </div>
        </div>
      );
    case "line": {
      const max = Math.max(...v.points);
      const step = 280 / (v.points.length - 1);
      const pts = v.points.map((y, i) => `${10 + i * step},${92 - (y / max) * 78}`);
      return (
        <svg
          viewBox="0 0 300 100"
          role="img"
          aria-label="Views rising each day this week"
          className="w-full rounded-xl bg-ink p-3"
        >
          <polyline
            points={pts.join(" ")}
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    case "quote":
      return null;
  }
}

function Post({
  p,
  small = false,
  onAsk,
}: {
  p: NewsPost;
  small?: boolean;
  onAsk: () => void;
}) {
  const quote = p.visual.kind === "quote";
  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl bg-white p-5 ${
        small ? "w-[264px] shrink-0 snap-start" : ""
      }`}
    >
      <p className="text-sm text-ink/70">
        <b className="block text-base text-ink">{p.from}</b>
        {p.when}
      </p>
      <Visual v={p.visual} />
      <h3
        className={
          p.visual.kind === "live"
            ? "sr-only"
            : `font-bold leading-tight tracking-tight ${quote ? "text-2xl" : "text-xl"}`
        }
      >
        {quote ? `“${p.title}”` : p.title}
      </h3>
      {p.visual.kind === "quote" && <p className="text-sm">{p.visual.by}</p>}
      <Stats p={p} />
      {!small && <p className="text-sm text-ink/70">{p.why}</p>}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ask Z about: ${p.title}`}
        onClick={onAsk}
        className="-ml-2 flex min-h-[44px] w-fit items-center gap-2 rounded-xl px-2 font-semibold hover:bg-ink/5"
      >
        <Z className="h-7 w-7" />
        Ask Z
      </button>
    </article>
  );
}

function Stats({ p }: { p: NewsPost }) {
  if (!p.stats) return null;
  return (
    <p className="flex flex-wrap gap-x-5">
      {p.stats.map(([n, label]) => (
        <span key={label}>
          <b className="text-2xl">{n}</b> {label}
        </span>
      ))}
    </p>
  );
}

const ARROW =
  "grid h-11 w-11 place-items-center rounded-full border border-ink/50 bg-white text-xl hover:bg-ink hover:text-paper";

// One vertical feed. Live numbers sit in a row that scrolls sideways, and a
// question opens in a drawer from the right.
export default function NewsWall() {
  const [role, setRole] = useState<Role>("owner");
  const [openId, setOpenId] = useState<string | null>(null);
  const [asked, setAsked] = useState<Record<string, string[]>>({});

  const row = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);

  const mine = NEWS_POSTS.filter((p) => p.roles.includes(role));
  const live = mine.filter((p) => p.visual.kind === "live");
  const feed = mine.filter((p) => p.visual.kind !== "live").slice(0, 2);

  const open = NEWS_POSTS.find((p) => p.id === openId);
  const thread = (open && asked[open.id]) ?? [];
  const left = open?.questions.filter((x) => !thread.includes(x.q)) ?? [];

  // The browser keeps focus inside the dialog and gives it back on close.
  useEffect(() => {
    if (openId) drawer.current?.showModal();
  }, [openId]);

  function slide(by: number) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current?.scrollBy({ left: by * 280, behavior: calm ? "auto" : "smooth" });
  }

  function ask(q: string) {
    if (!open) return;
    setAsked({ ...asked, [open.id]: [...thread, q] });
    drawer.current?.focus({ preventScroll: true });
  }

  return (
    <div className="mx-auto max-w-[680px]">
      <div role="group" aria-label="See the feed as" className="flex flex-wrap gap-2">
        {ROLES_IN_NEWS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => {
              setRole(r.id);
              row.current?.scrollTo({ left: 0 });
            }}
            className={`min-h-[44px] rounded-full px-5 font-semibold transition ${
              role === r.id ? "bg-ink text-paper" : "bg-white hover:bg-ink/10"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h3 className="text-xl font-bold tracking-tight">Right now</h3>
        <div className="flex gap-2">
          <button type="button" aria-label="Right now: back" onClick={() => slide(-1)} className={ARROW}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Right now: next" onClick={() => slide(1)} className={ARROW}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div
        ref={row}
        className="relative -mx-1 mt-3 flex snap-x gap-3 overflow-x-auto px-1 pb-3 pt-1"
      >
        {live.map((p) => (
          <Post key={p.id} p={p} small onAsk={() => setOpenId(p.id)} />
        ))}
      </div>

      <div className="mt-3 grid gap-4">
        {feed.map((p) => (
          <Post key={p.id} p={p} onAsk={() => setOpenId(p.id)} />
        ))}
      </div>
      <p className="mt-5 text-sm text-ink/70">
        Example posts from a made-up studio.
      </p>

      <dialog
        ref={drawer}
        tabIndex={-1}
        aria-label={open ? `Ask Z about: ${open.title}` : undefined}
        onClose={() => setOpenId(null)}
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-[1000px] overflow-y-auto bg-white p-0 text-ink outline-none backdrop:bg-black/60 xl:w-[80vw]"
      >
        {open && (
          <div className="min-h-full p-5 sm:p-8">
            <div className="flex items-center justify-between text-sm text-ink/70">
              <p>
                {open.from}, {open.when.toLowerCase()}
              </p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => drawer.current?.close()}
                className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 text-2xl text-ink hover:bg-ink/10"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <div className="space-y-4">
                <Visual v={open.visual} />
                <p className="text-2xl font-bold leading-tight tracking-tight">
                  {open.visual.kind === "quote" ? `“${open.title}”` : open.title}
                </p>
                <Stats p={open} />
                <p className="text-sm text-ink/70">{open.why}</p>
              </div>
              <div className="space-y-4">
                <div aria-live="polite" className="space-y-4">
                  {thread.length === 0 && (
                    <div className="flex gap-2">
                      <Z className="h-9 w-9 shrink-0" />
                      <p className="rounded-2xl rounded-tl-sm bg-ink/5 p-4">
                        Pick a question. I’ll say where the answer came from.
                      </p>
                    </div>
                  )}
                  {thread.map((q) => {
                    const item = open.questions.find((x) => x.q === q)!;
                    return (
                      <div key={q} className="space-y-3">
                        <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-ink px-4 py-2 text-paper">
                          {q}
                        </p>
                        <div className="flex gap-2">
                          <Z className="h-9 w-9 shrink-0" />
                          <div className="rounded-2xl rounded-tl-sm bg-ink/5 p-4">
                            <p>{item.a}</p>
                            <p className="mt-2 text-sm text-ink/75">
                              From {item.source}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {left.map((x) => (
                  <button
                    key={x.q}
                    type="button"
                    onClick={() => ask(x.q)}
                    className="block min-h-[44px] rounded-3xl border border-ink/50 px-5 py-2 text-left font-semibold hover:bg-ink/5"
                  >
                    {x.q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
