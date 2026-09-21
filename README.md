# ronjames.app

Next.js 14 (App Router) + Tailwind. Deployed on Vercel. Replaces the prior Wix Studio site.

## Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS, custom utility classes
- **Booking**: Routes to Ron's existing Google Calendar appointment scheduling (env-configurable; can swap to Cal.com later by changing `NEXT_PUBLIC_BOOKING_URL`)
- **Contact form**: Edge route at `/api/contact`. Optional Resend integration.
- **Analytics**: `@vercel/analytics`
- **SEO/AEO**: `Person` + `ProfessionalService` JSON-LD, OG/Twitter metadata, sitemap, robots.

## Local development

```bash
pnpm install   # or npm install / yarn
pnpm dev
# open http://localhost:3000
```

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BOOKING_URL` | Booking destination URL. Defaults to Ron's existing Google Calendar shortlink. Swap to `https://cal.com/<handle>` when you migrate. |
| `RESEND_API_KEY` | Optional. If set, contact form sends mail via Resend. |
| `CONTACT_TO_EMAIL` | Where contact submissions go. Defaults to `rj@ronjames.app`. |
| `CONTACT_FROM_EMAIL` | The verified sender domain in Resend. |

## First-time deploy (one-time, ~10 minutes)

1. **Create the GitHub repo**

   ```bash
   cd ronjames-app
   git init
   git add .
   git commit -m "chore: initial Next.js port from Wix"
   gh repo create ronjames-app --public --source=. --remote=origin --push
   # If you don't have gh: create the repo at github.com/new, then:
   # git remote add origin https://github.com/<you>/ronjames-app.git
   # git branch -M main && git push -u origin main
   ```

2. **Connect Vercel**
   - Go to https://vercel.com/new
   - Import the `ronjames-app` GitHub repo.
   - Framework preset: **Next.js** (auto-detected).
   - Click **Deploy**.
   - You get a `*.vercel.app` preview URL.

3. **Add environment variables** in Vercel → Project → Settings → Environment Variables.

4. **Add custom domain** in Vercel → Project → Settings → Domains:
   - Add `ronjames.app` and `www.ronjames.app`.
   - Vercel will show DNS records to set at your registrar (Squarespace).

## DNS cutover (Squarespace registrar → Vercel hosting)

In Squarespace → Domains → ronjames.app → DNS Settings, set:

| Type | Host | Value | Notes |
| --- | --- | --- | --- |
| A | `@` (apex) | `76.76.21.21` | Vercel anycast |
| CNAME | `www` | `cname.vercel-dns.com` | Vercel www target |

Remove existing A/CNAME records pointing at Wix (`wixdns.net`, `184.x.x.x`, etc.).
Keep all MX, TXT, SPF, DKIM records (those are for email — don't touch).

Allow 5–60 min for propagation. Verify at https://dnschecker.org/.
Vercel will provision SSL automatically once DNS resolves.

## After cutover

- Submit `https://ronjames.app/sitemap.xml` to Google Search Console.
- Validate schema at https://search.google.com/test/rich-results.
- Lighthouse: Performance / Accessibility / Best Practices / SEO ≥ 95.
- **Don't unpublish Wix yet** — leave it published until the new site is verified live for at least 24 hours.

## Updating content

All copy lives in `lib/content.ts`. Edit there and push — Vercel auto-deploys on each commit to `main`.

## Notes / TODO post-launch

- [ ] Drop a hi-res headshot at `/public/ron-headshot.png` and update `HEADSHOT_URL` in `lib/content.ts` to `/ron-headshot.png` (currently loads from Wix CDN as a fallback).
- [ ] Add a real CV PDF at `/public/ron-james-cv.pdf` (the hero CTA links there).
- [ ] Add an OG image at `/public/og.png` (1200×630).
- [ ] Add favicons (`/public/favicon.ico`, `/public/icon.png`).
- [ ] Set up Google Business Profile for the local-SEO play.
- [ ] When ready, build out individual case-study pages under `/systems/[slug]` and Lab posts under `/lab/[slug]`.
