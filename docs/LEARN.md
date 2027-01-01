# It’s Not What You Think (the learning page)

A card a day for people who run a business, at `/learn-something`. Each card also has its own address, so it can be shared.

| Where | What |
| --- | --- |
| `lib/learn/cards.json` | The cards |
| `lib/learn/rules.ts` | Which card shows on which day, and the topics. Set `on: false` to take a topic off the site |
| `components/learn/` | The page parts, the confetti and the styles |
| `test/learn.test.mjs` | `npm test` |
| `scripts/qa-learn.mjs` | Walks the page on phone and desktop |

Put today's card on any page with `import { LearnToday } from "@/components/learn/card"` and `<LearnToday />`.

## The look

`STYLE` in `lib/learn/rules.ts` picks it:

- `bold` (now on): the OSAI.video layout. Near-black page, wide italic title, one big red card, cream tiles to guess and dark tiles to read. Styles in `components/learn/bold.css`.
- `plain`: white, in this site's own colors.

`<LearnToday />` on another page always has the plain look.

## Writing a card

- Every fact, market size, growth area and trend needs a public source with a date, read at the source itself.
- Give a number that gets old a `checkBy` day. The card goes off the site after that day until someone checks it and sets a new one.
- Say so when a number is a forecast, a survey or an example.
- No client names, no income or job promises, no private stories. This repository is public.
- Dated industry links belong in News, not here.

What a visitor learned and saved stays in their own browser. Nothing is sent anywhere.
