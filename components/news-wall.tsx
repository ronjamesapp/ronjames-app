"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
          sizes="(min-width: 1280px) 290px, (min-width: 768px) 45vw, 100vw"
          className="w-full rounded-xl"
        />
      );
    case "people":
      return (
        <div
          role="img"
          aria-label={`${v.came} of ${v.of} places taken`}
          className="flex flex-wrap gap-2"
        >
          {Array.from({ length: v.of }, (_, i) => (
            <span
              key={i}
              className={`h-7 w-7 rounded-full border-2 ${
                i < v.came ? "border-accent bg-accent" : "border-ink/50"
              }`}
            />
          ))}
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
    case "bars": {
      const max = Math.max(...v.rows.map((r) => r[1]));
      return (
        <ul className="space-y-2 text-sm">
          {v.rows.map(([label, n]) => (
            <li key={label} className="grid grid-cols-[92px_1fr_16px] items-center gap-3">
              <span>{label}</span>
              <span
                aria-hidden="true"
                className="h-5 rounded bg-accent"
                style={{ width: `${(n / max) * 100}%` }}
              />
              <b>{n}</b>
            </li>
          ))}
        </ul>
      );
    }
    case "quote":
      return null;
  }
}

export default function NewsWall() {
  const [role, setRole] = useState<Role>("owner");
  const [openId, setOpenId] = useState("friends");
  const [asked, setAsked] = useState<Record<string, string[]>>({});

  const panel = useRef<HTMLDivElement>(null);

  // The thread sits beside the posts on a wide screen and below them on a small one.
  function openThread(id: string) {
    setOpenId(id);
    if (window.matchMedia("(min-width: 1280px)").matches) return;
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "center" });
    });
  }

  function ask(q: string) {
    setAsked({ ...asked, [open.id]: [...thread, q] });
    panel.current?.focus({ preventScroll: true });
  }

  const posts = NEWS_POSTS.filter((p) => p.roles.includes(role)).slice(0, 3);
  const open = posts.find((p) => p.id === openId) ?? posts[0];
  const thread = asked[open.id] ?? [];
  const left = open.questions.filter((x) => !thread.includes(x.q));

  return (
    <div>
      <div role="group" aria-label="See the wall as" className="flex flex-wrap gap-2">
        {ROLES_IN_NEWS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => setRole(r.id)}
            className={`min-h-[44px] rounded-full px-5 font-semibold transition ${
              role === r.id ? "bg-ink text-paper" : "bg-white hover:bg-ink/10"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
        {posts.map((p) => (
          <article
            key={p.id}
            className={`space-y-3 rounded-2xl bg-white p-5 transition motion-safe:hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] ${
              p.id === open.id ? "ring-[3px] ring-ink" : ""
            }`}
          >
            <p className="text-sm text-ink/70">
              <b className="block text-base text-ink">{p.from}</b>
              {p.when}
            </p>
            <Visual v={p.visual} />
            <h3
              className={`font-bold leading-tight tracking-tight ${
                p.visual.kind === "quote" ? "text-2xl" : "text-xl"
              }`}
            >
              {p.visual.kind === "quote" ? `“${p.title}”` : p.title}
            </h3>
            {p.visual.kind === "quote" && <p className="text-sm">{p.visual.by}</p>}
            {p.stats && (
              <p className="flex flex-wrap gap-x-5">
                {p.stats.map(([n, label]) => (
                  <span key={label}>
                    <b className="text-2xl">{n}</b> {label}
                  </span>
                ))}
              </p>
            )}
            <p className="text-sm text-ink/70">{p.why}</p>
            <button
              type="button"
              aria-pressed={p.id === open.id}
              aria-label={`Ask Z about: ${p.title}`}
              onClick={() => openThread(p.id)}
              className="-ml-2 flex min-h-[44px] items-center gap-2 rounded-xl px-2 font-semibold hover:bg-ink/5"
            >
              <Z className="h-7 w-7" />
              Ask Z
            </button>
          </article>
        ))}

        <div
          ref={panel}
          tabIndex={-1}
          role="group"
          aria-label={`Thread with Z about: ${open.title}`}
          className="space-y-4 rounded-2xl bg-ink p-5 text-paper outline-none"
        >
          <p className="text-lg font-bold leading-tight">{open.title}</p>
          <div aria-live="polite" className="space-y-4">
            {thread.length === 0 && (
              <p className="text-paper/80">
                Pick a question. Z answers under the post and says where the
                answer came from.
              </p>
            )}
            {thread.map((q) => {
              const item = open.questions.find((x) => x.q === q)!;
              return (
                <div key={q} className="space-y-3">
                  <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-white/15 px-4 py-2">
                    {q}
                  </p>
                  <div className="flex gap-2">
                    <Z className="h-9 w-9 shrink-0 rounded-lg bg-white p-1" />
                    <div className="rounded-2xl rounded-tl-sm bg-white p-4 text-ink">
                      <p>{item.a}</p>
                      <p className="mt-2 text-sm text-ink/70">From {item.source}</p>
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
              className="block min-h-[44px] rounded-3xl bg-white px-5 py-2 text-left font-semibold text-ink hover:bg-[#dadde2]"
            >
              {x.q}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm text-ink/70">
        Example posts from a made-up studio.
      </p>
    </div>
  );
}
