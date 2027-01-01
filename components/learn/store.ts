"use client";

import { useEffect, useState } from "react";
import { CARDS } from "@/lib/learn/cards";
import { deck, pick, today, type Card } from "@/lib/learn/rules";

/** What a visitor learned and saved. It stays in their own browser and is never sent anywhere. */
type Mark = { on?: string; pick?: number; saved?: boolean };
type Marks = Record<string, Mark>;
const KEY = "learn-something-v1";
const subs = new Set<() => void>();
let kept: Marks | null = null;

function read(): Marks {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
const now = () => (kept ??= read());
function mark(key: string, m: Mark) {
  kept = { ...now(), [key]: { ...now()[key], ...m } };
  try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* private window: it lasts until the page closes */ }
  subs.forEach((f) => f());
}

export function useLearn() {
  // `day` is empty on the server and on the first paint, so the page is the same for everyone until it knows the date.
  const [day, setDay] = useState("");
  const [, tick] = useState(0);
  useEffect(() => {
    setDay(today());
    const f = () => tick((x) => x + 1);
    const other = (e: StorageEvent) => { if (e.key === KEY) { kept = null; f(); } };
    subs.add(f);
    window.addEventListener("storage", other);
    return () => { subs.delete(f); window.removeEventListener("storage", other); };
  }, []);
  const marks = day ? now() : {};
  const cards = deck(day, CARDS);
  return {
    day, marks, cards,
    today: day ? pick(cards, day) : undefined,
    learned: cards.filter((c) => marks[c.key]?.on).map((c) => c.key),
    days: [...new Set(Object.values(marks).map((m) => m.on).filter((d): d is string => !!d))],
    /** A guess, or a press of the button where there is nothing to guess. The first one stays. */
    done: (c: Card, n?: number) => { if (!now()[c.key]?.on) mark(c.key, { on: today(), pick: n }); },
    save: (c: Card, saved: boolean) => mark(c.key, { saved }),
  };
}
export type Learn = ReturnType<typeof useLearn>;
