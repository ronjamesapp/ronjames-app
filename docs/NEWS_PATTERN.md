# News: a pattern for every platform on Brand Moat AIOS

Company news that looks and feels like a social feed, made from the company's own records, with Z answering in the thread. Decided January 1, 2027.

**The main copy** is `docs/patterns/news-wall.md` in the fitness studio app's private repository, where it was built first. Follow that file. This repository is public, so the access rules and database design stay there and are not copied here.

**Layout**, decided the same day: one vertical feed, with a row that scrolls sideways when there are several posts of a kind, such as live numbers. Ask Z opens in a drawer from the right. Z is always the drawn character, never a plain letter.

## State on ronjames.app

| Part | State |
| --- | --- |
| Section on the home page | Built: `lib/news.ts` (example posts) and `components/news-wall.tsx` |
| The real wall | Not built. It needs sign-in, a database and records first |

## What the website may say

- It looks like a social feed and is made from the company's own records.
- Each person sees only their own work, and every post says why it is there.
- Z opens under a post, answers with sources and suggests what to add.

## What it may not say yet

- Social media numbers in real time. They are typed in until an account is connected.
- That AI finds the industry news. A person picks the links.
- That News is live, until it is live in at least one app.
