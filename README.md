# James Petry — Portfolio

Next.js 16 (App Router), React 19, TypeScript. Static: every page is prerendered at build time.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Where things live

| What | File |
| --- | --- |
| All copy, projects, links, the Record table | `lib/content.ts` |
| Styles (one design system, no framework) | `app/globals.css` |
| Home page | `app/page.tsx` |
| Project pages (`/work/<slug>`) | `app/work/[slug]/page.tsx` |
| Header + work index menu | `components/SiteHeader.tsx` |
| Images, logos, video | `public/` |

## Common edits

- **"Now" text (About):** in `lib/content.ts`, set `ABOUT.now` to your text and `nowIsPlaceholder` to `false`. Set `now: ''` to hide the row.
- **Email / GitHub / LinkedIn:** `LINKS` in `lib/content.ts`.
- **Domain:** `SITE.url` in `lib/content.ts` (used for social-share metadata). It is a placeholder until you have a domain.
- **Add images to a project:** drop files in `public/images/<slug>/`, then add them to that project's `page.gallery` (or `page.hero`) with their pixel width and height.
- **Shifting Horizons images:** once found, add `panel`, `page.hero` and `page.gallery` entries and change its `variant` from `'statement'` to `'image'`. The "Images to come" note disappears automatically.

## Deploy

Push to GitHub and import the repo on Vercel; no settings needed. Any static host also works.

## Motion

Scroll animations use CSS scroll-driven animations (`animation-timeline`). Browsers without support, and anyone with reduced motion on, get the static layout.
