import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { deck, front, inARow, lastWeek, mixed, pick, plus, TOPICS } from "../lib/learn/rules.ts";

const cards = JSON.parse(readFileSync(new URL("../lib/learn/cards.json", import.meta.url), "utf8"));

test("every card is complete, and every number has a public source and date", () => {
  assert.equal(new Set(cards.map((c) => c.key)).size, cards.length);
  for (const c of cards) {
    for (const k of ["line", "sub", "storyTitle", "story", "lessonTitle", "lesson", "tryTitle", "tryText", "source"]) assert.ok(c[k]?.trim(), `${c.key}: ${k}`);
    assert.match(c.key, /^[a-z0-9-]+$/);
    assert.ok(TOPICS.some((t) => t.key === c.topic), c.key);
    if (["fact", "market", "growth", "trend"].includes(c.topic)) assert.ok(c.url, `${c.key} needs a source`);
    for (const u of [c.url, c.more?.url]) if (u) assert.match(u, /^https:\/\//);
    if (c.ask) assert.ok(c.choices.length > 1 && c.choices[c.answer - 1], `${c.key}: answer`);
    assert.doesNotMatch(JSON.stringify(c), /—|skulpt|54\.8|82%|guarantee/i, c.key);
  }
});
test("the first day is the approved card, and ten days bring ten topics", () => {
  assert.equal(pick(cards, "2027-01-01").key, "first-year");
  assert.equal(new Set(Array.from({ length: 10 }, (_, i) => pick(cards, plus("2027-01-01", i)).topic)).size, 10);
});
test("an old number and a topic that is off both go away", () => {
  const old = cards.find((c) => c.checkBy);
  assert.ok(deck(old.checkBy, cards).includes(old));
  assert.ok(!deck(plus(old.checkBy, 1), cards).includes(old));
  assert.ok(!deck("2027-01-01", cards, TOPICS.map((t) => ({ ...t, on: t.key !== "myth" }))).some((c) => c.topic === "myth"));
  assert.equal(pick([], "2027-01-01"), undefined);
});
test("days in a row count over a year end, and today may still be open", () => {
  assert.equal(inARow("2027-01-02", ["2026-12-31", "2027-01-01"]), 2);
  assert.equal(inARow("2027-01-03", ["2027-01-01"]), 0);
  assert.equal(lastWeek("2027-01-03", ["2027-01-01"]).filter((d) => d.done).length, 1);
});
test("learned cards go last, and a question never shows its answer first", () => {
  assert.equal(mixed(cards, [cards[0].key]).at(-1).key, cards[0].key);
  for (const c of cards.filter((c) => c.ask)) assert.equal(front(c, false), c.ask);
});
