"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { findCard } from "@/lib/learn/cards";
import { front, inARow, lastWeek, mixed, TOPICS, topicName, type Topic } from "@/lib/learn/rules";
import { LearnCard, LearnToday, Tick } from "./card";
import { useLearn } from "./store";

const weekday = (d: string, style: "narrow" | "long") => new Date(d + "T12:00:00Z").toLocaleDateString("en", { weekday: style, timeZone: "UTC" });

function Progress() {
  const l = useLearn();
  const row = l.day ? inARow(l.day, l.days) : 0;
  return (
    <section className="ln-progress" aria-label="Your progress">
      <p><strong className="h-section">{l.learned.length} of {l.cards.length}</strong>learned so far</p>
      {l.day && <ol className="ln-week" aria-label="The last seven days">{lastWeek(l.day, l.days).map((d) => (
        <li key={d.day} className={`${d.done ? "on" : ""} ${d.day === l.day ? "now" : ""}`}>
          <span aria-hidden="true">{weekday(d.day, "narrow")}</span><span className="sr-only">{weekday(d.day, "long")}: {d.done ? "learned something" : "nothing"}</span><i aria-hidden="true">{d.done && <Tick />}</i>
        </li>))}</ol>}
      {row > 1 && <p><b>{row} days in a row</b></p>}
      <p className="ln-from">A new card every day. Your progress stays in this browser.</p>
    </section>
  );
}

export function LearnBoard() {
  const l = useLearn();
  const [kind, setKind] = useState<Topic | "all" | "saved">("all");
  // The order is set when the page opens, so a tile doesn't jump away after it was learned.
  const [order, setOrder] = useState<string[]>([]);
  useEffect(() => { if (l.day) setOrder(mixed(l.cards, l.learned).map((c) => c.key)); }, [l.day]); // eslint-disable-line react-hooks/exhaustive-deps
  const cards = order.length ? [...l.cards].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)) : mixed(l.cards, []);
  const list = kind === "all" ? cards.filter((c) => c.key !== l.today?.key) : kind === "saved" ? cards.filter((c) => l.marks[c.key]?.saved) : cards.filter((c) => c.topic === kind);
  const topics = TOPICS.filter((t) => cards.some((c) => c.topic === t.key));
  return (
    <>
      <div className="ln-top"><section aria-labelledby="ln-today"><h2 id="ln-today">Today’s card</h2><LearnToday /></section><Progress /></div>
      <section className="ln-more" aria-labelledby="ln-more">
        <h2 id="ln-more">More to learn</h2>
        <div className="ln-chips" role="group" aria-label="Topics">{(["all", ...topics.map((t) => t.key), "saved"] as const).map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k === "all" ? "All" : k === "saved" ? "Saved" : topicName(k)}</button>)}</div>
        {list.length ? <ul className="ln-grid">{list.map((c) => {
          const ok = l.learned.includes(c.key), ask = !!c.ask && !ok;
          return <li key={c.key}><Link href={`/learn-something/${c.key}`} className="ln-tile"><span>{topicName(c.topic)}{ok && <i><Tick /><span className="sr-only">Learned</span></i>}</span><span><b>{front(c, ok)}</b><small>{ask ? "Guess first" : c.sub}</small></span></Link></li>;
        })}</ul> : <p>{kind === "saved" ? "Nothing saved yet. Open a card and press Save." : "That’s all for now."}</p>}
      </section>
    </>
  );
}

/** One card on its own page, with the way to the next one. */
export function LearnSingle({ id }: { id: string }) {
  const l = useLearn();
  const c = findCard(id)!;
  const order = mixed(l.cards, []);
  const after = order[(order.findIndex((x) => x.key === id) + 1) % order.length];
  if (l.day && !l.cards.includes(c)) return <p>The number on this card is being checked again. Please come back later.</p>;
  return <LearnCard c={c} l={l} next={after && after.key !== id ? <Link href={`/learn-something/${after.key}`} className="btn-ghost">Next one</Link> : undefined} />;
}
