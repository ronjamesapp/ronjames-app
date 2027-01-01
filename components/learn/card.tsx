"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { counted, topicName, type Card } from "@/lib/learn/rules";
import { confetti } from "./confetti";
import { useLearn, type Learn } from "./store";
import "./learn.css";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const Tick = () => <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>;

/** A number that counts up to itself, once. Screen readers get the final text only. */
function CountUp({ line, run }: { line: string; run: boolean }) {
  const c = counted(line);
  const [v, setV] = useState(run && c && !still() ? 0 : c?.to ?? 0);
  useEffect(() => {
    if (!c || !run || still()) return;
    let f = 0;
    const from = performance.now();
    const go = (now: number) => {
      const t = Math.min(1, (now - from) / 1100);
      setV(c.to * (1 - (1 - t) ** 3));
      if (t < 1) f = requestAnimationFrame(go);
    };
    f = requestAnimationFrame(go);
    return () => cancelAnimationFrame(f);
  }, [line, run]); // eslint-disable-line react-hooks/exhaustive-deps
  return <p className="ln-big"><span className="sr-only">{line}</span><span aria-hidden="true">{c ? c.before + v.toFixed(c.digits) + c.after : line}</span></p>;
}

const Out = ({ href, children }: { href: string; children: ReactNode }) => <a className="ln-out" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens a new tab)</span></a>;

/** The answer: four short cards, then where it comes from. */
export function Four({ c, fresh }: { c: Card; fresh?: boolean }) {
  return (
    <div className={fresh ? "ln-open" : undefined}>
      <ol className="ln-four" tabIndex={0} aria-label="Four short cards">
        <li className="ln-ink"><span>{topicName(c.topic)}</span><div>{c.number ? <CountUp line={c.line} run={!!fresh} /> : <p className="ln-line">{c.line}</p>}<p>{c.sub}</p></div></li>
        <li className="ln-mute"><span>The story</span><div><h3>{c.storyTitle}</h3><p>{c.story}</p></div></li>
        <li className="ln-blue"><span>What to take from it</span><div><h3>{c.lessonTitle}</h3><p>{c.lesson}</p></div></li>
        <li className="ln-white"><span>Try it</span><div><h3>{c.tryTitle}</h3><p>{c.tryText}</p></div></li>
      </ol>
      <p className="ln-from">{c.url ? <>Source: <Out href={c.url}>{c.source}</Out></> : c.source}</p>
      {c.more && <p className="ln-from">Go further: <Out href={c.more.url}>{c.more.label}</Out></p>}
    </div>
  );
}

/** Sends the card's own address, so the other person gets to guess too. */
function Share({ c }: { c: Card }) {
  const [said, setSaid] = useState("");
  const go = async () => {
    const url = `${location.origin}/learn-something/${c.key}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ title: c.ask ?? c.line, url });
      else { await navigator.clipboard.writeText(url); setSaid("Link copied"); }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setSaid(url);
    }
  };
  return <><button type="button" className="btn-ghost" onClick={go}>Send to a friend</button><span role="status" className="ln-said">{said}</span></>;
}

/** One card the way a person learns it: a guess first where there is something to guess, then the answer. */
export function LearnCard({ c, l, next }: { c: Card; l: Learn; next?: ReactNode }) {
  const m = l.marks[c.key] ?? {};
  const [fresh, setFresh] = useState(false);
  const result = useRef<HTMLParagraphElement>(null);
  const right = m.pick === c.answer;
  // The buttons are gone after a guess, so the focus goes to the result.
  useEffect(() => {
    if (!fresh || !c.ask) return;
    result.current?.focus();
    if (right) confetti(result.current!);
  }, [fresh]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (n?: number) => { l.done(c, n); setFresh(true); };

  if (c.ask && !m.on) return (
    <>
      <div className="ln-ask">
        <p>{topicName(c.topic)}. Guess first.</p>
        <div>
          <p className="ln-q h-section" id={`q-${c.key}`}>{c.ask}</p>
          <div className="ln-picks" role="group" aria-labelledby={`q-${c.key}`}>{c.choices!.map((x, i) => <button key={x} type="button" disabled={!l.day} onClick={() => go(i + 1)}>{x}</button>)}</div>
        </div>
      </div>
      <noscript><Four c={c} /></noscript>
    </>
  );
  return (
    <div className="ln-one">
      {c.ask && <p ref={result} tabIndex={-1} className="ln-result"><i aria-hidden="true">{right ? <Tick /> : "!"}</i><span>{right ? "You got it" : "Good to know"}: {c.choices![c.answer! - 1]}</span></p>}
      <Four c={c} fresh={fresh && !!c.ask} />
      <div className="ln-acts">
        {!c.ask && (m.on ? <span className="ln-learned" role="status"><Tick />Learned</span> : <button type="button" className="btn-primary" onClick={() => go()}>I learned something</button>)}
        <button type="button" className="btn-ghost" aria-pressed={!!m.saved} onClick={() => l.save(c, !m.saved)}>{m.saved ? "Saved" : "Save"}</button>
        <Share c={c} />
        {next}
      </div>
    </div>
  );
}

/** Today's card on its own. It needs no props, so any page can show it: <LearnToday /> */
export function LearnToday() {
  const l = useLearn();
  return l.today ? <LearnCard key={l.today.key} c={l.today} l={l} /> : <div className="ln-ask" aria-hidden="true" />;
}
