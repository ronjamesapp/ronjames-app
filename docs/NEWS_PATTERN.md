# News: one pattern for every platform

Applies to every platform built on Brand Moat AIOS. Each brand keeps its own look. The rules below stay the same.
Decided January 1, 2027. The fitness studio app leads the shared design; when its document changes, update this one.

## What it is

A wall of posts, like social media, that shows each person what moved in their part of the business and their industry.

| Post | Shows | Opens |
| --- | --- | --- |
| Picture | A photo or screen of the work | The page it came from |
| Numbers | Attendance, sales, campaign results, followers | The report or list behind the number |
| Quote | What a customer said, in their own words | The conversation |
| Needs you | One thing waiting for an answer | The place to answer it |
| Industry | An article, podcast or short video picked by the research agent | The original source, always named |

## Rules

1. **Posts fit the job.** Sales sees campaign results. Coaches see attendance. Owners and senior leaders see across teams. The database decides who may read a post, not only the screen.
2. **Each post says why it is there,** in one line.
3. **Numbers come from real records.** No source, no post. Samples are labelled as samples.
4. **The wall learns.** Useful brings more of that kind. Hide brings less, and can be undone.
5. **New posts wait.** A button says how many arrived, so the page never jumps while someone reads.
6. **Z opens a thread under a post.** Suggested questions come first and narrow as the person types. Every answer names its source. When the sources don't hold the answer, Z says so.
7. **Z suggests where a post goes next:** a task, a draft, the Notebook. Anything that leaves the business waits for a person's yes.
8. **Accessible by default.** One column on a phone, 44 pixel targets, keyboard paths, visible focus, and no movement when the person asks for less.

## In this repository

- `lib/news.ts` holds the example posts.
- `components/news-wall.tsx` is the section on the home page.
- There is no signed-in area here yet, so there is no real feed. The feed itself needs accounts, a database and agents first.
