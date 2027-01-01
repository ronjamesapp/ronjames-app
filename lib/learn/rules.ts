/** It’s Not What You Think, the learning page: which card shows on which day. Plain functions, so they can be tested. */
/** The look of the page. "bold" is the OSAI.video layout: near-black page, one big red card, cream and dark tiles. "plain" is white, in this site's own colors. */
export const STYLE: "bold" | "plain" = "bold";

export type Topic = "myth" | "term" | "fact" | "market" | "think" | "growth" | "trend" | "words" | "money" | "tactic";
export type Card = {
  key: string; topic: Topic; line: string; sub: string; number: boolean;
  storyTitle: string; story: string; lessonTitle: string; lesson: string; tryTitle: string; tryText: string;
  source: string; url?: string;
  /** The number stops showing after this day, until someone checks it again. */
  checkBy?: string;
  more?: { label: string; url: string };
  ask?: string; choices?: string[]; answer?: number;
};

/** Every topic, in the order they take turns. Set `on` to false to take one off the site. */
export const TOPICS: { key: Topic; name: string; on: boolean }[] = [
  { key: "myth", name: "Myth, checked", on: true },
  { key: "term", name: "Term", on: true },
  { key: "fact", name: "Fact", on: true },
  { key: "market", name: "Market size", on: true },
  { key: "think", name: "Think about it", on: true },
  { key: "growth", name: "Growth area", on: true },
  { key: "trend", name: "Trend", on: true },
  { key: "words", name: "Words", on: true },
  { key: "money", name: "Money", on: true },
  { key: "tactic", name: "Marketing idea", on: true },
];

export const topicName = (k: Topic) => TOPICS.find((t) => t.key === k)!.name;

const DAY = 864e5;
const at = (d: string) => Date.parse(d + "T00:00:00Z");
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** The day where the visitor is. */
export const today = (d = new Date()) => iso(+d - d.getTimezoneOffset() * 60000);
export const plus = (day: string, n: number) => iso(at(day) + n * DAY);

/** Cards whose topic is on and whose number isn't too old. */
export const deck = (day: string, cards: Card[], topics = TOPICS) =>
  cards.filter((c) => topics.some((t) => t.key === c.topic && t.on) && (!c.checkBy || c.checkBy >= day));

/** The card of a day: topics take turns, then the cards inside a topic. */
export function pick(cards: Card[], day: string): Card | undefined {
  const turns = TOPICS.map((t) => cards.filter((c) => c.topic === t.key)).filter((l) => l.length);
  if (!turns.length) return undefined;
  const n = Math.max(0, Math.round((at(day) - at("2027-01-01")) / DAY));
  const turn = turns[n % turns.length];
  return turn[Math.floor(n / turns.length) % turn.length];
}

export const lastWeek = (day: string, days: string[]) =>
  Array.from({ length: 7 }, (_, i) => plus(day, i - 6)).map((d) => ({ day: d, done: days.includes(d) }));

/** Days in a row. A day that isn't over yet doesn't break it. */
export function inARow(day: string, days: string[]) {
  let d = days.includes(day) ? day : plus(day, -1);
  let n = 0;
  while (days.includes(d)) { n++; d = plus(d, -1); }
  return n;
}

/** Topics take turns, and cards that were learned go last. */
export function mixed(cards: Card[], learned: string[]): Card[] {
  const turn = new Map<string, number>();
  const rank = new Map<string, number>();
  for (const c of cards) {
    const old = learned.includes(c.key), k = `${old}${c.topic}`, n = turn.get(k) ?? 0;
    turn.set(k, n + 1);
    rank.set(c.key, (old ? 1e6 : 0) + n);
  }
  return [...cards].sort((a, b) => rank.get(a.key)! - rank.get(b.key)!);
}

/** What may show before a guess: the question, never the answer. */
export const front = (c: Card, learned: boolean) => (c.ask && !learned ? c.ask : c.line);

export function counted(line: string) {
  const m = line.match(/^(\D*)(\d+(?:\.(\d+))?)(.*)$/);
  return m ? { before: m[1], to: +m[2], after: m[4], digits: m[3]?.length ?? 0 } : null;
}
