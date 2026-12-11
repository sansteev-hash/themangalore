# Tideveda on TheMangalore.in

**Heal by the sea. Restore in the hills.** The website for Tideveda, a medical and wellness travel company in Mangaluru, India, served at themangalore.in.

## How the site is built

- The whole site is one static page: `public/index.html`. `next.config.ts` serves it at `/`, and its sections are reached by `#links` (for example `/#packages`).
- Old TheMangalore.in addresses (`/services`, `/contact`, …) redirect to the matching section.
- The free-quote form posts to `/api/enquiry` (`src/app/api/enquiry/route.ts`), which validates the request, saves it in Supabase (`leads` table; the `company` column holds the visitor's country) and emails an alert through Resend.
- Language pages (`/de`, `/fr`, `/it`, `/es`, `/nl`) are built from `public/index.html` by `scripts/build-language-pages.mjs` before every `dev` and `build`. Don't edit the generated `public/<lang>/` folders.
- SEO: page titles, descriptions, canonical and `hreflang` links, Open Graph images, JSON-LD (TravelAgency, WebSite, FAQPage), `sitemap.xml` with language alternates and `robots.txt`.
- Security: strict headers (CSP, HSTS, X-Frame-Options and more) in `next.config.ts`, and `public/.well-known/security.txt` (update its `Expires` date before December 2027).
- Blog: articles live in `src/content/blog/posts.ts` as plain data and are built as static pages at `/blog/<slug>`, with metadata, JSON-LD (BlogPosting, BreadcrumbList, FAQPage), an RSS feed at `/blog/rss.xml` and sitemap entries. To add an article, add an object to the top of `posts`; `npm run test` checks titles, descriptions and that every link works.
- The main web address comes from `NEXT_PUBLIC_SITE_URL` (`https://themangalore.in`); `public/index.html` uses the same address in its canonical, hreflang and structured data.
- To edit text, prices or packages, edit `public/index.html`.

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Vercel

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then edit values if needed
npm run dev                  # http://localhost:3000
```

## Scripts

| Command             | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Start the local development server                        |
| `npm run build`     | Create a production build                                 |
| `npm run start`     | Serve the production build locally                        |
| `npm run lint`      | Check code for problems (ESLint)                          |
| `npm run typecheck` | Check TypeScript types                                    |
| `npm run format`    | Auto-format all files (Prettier)                          |
| `npm test`          | Run unit tests (Vitest)                                   |
| `npm run check`     | Lint + typecheck + format + tests (run before committing) |

## Project structure

```
src/
  actions/        Server Actions (form submissions)
  app/            Pages, layouts and SEO files (App Router)
  components/     ui/ (shadcn), forms/, sections/, layout/, shared/
  content/        Site text and settings (site-config.ts, services.ts, …)
  lib/            Helpers: forms engine, Supabase, email, SEO, validation
supabase/
  migrations/     Database setup SQL
```

## Forms & backend setup

The contact form and product waitlist store submissions in **Supabase** and
send new-enquiry alerts by email through **Resend**.

1. Create a Supabase project (region: Mumbai / `ap-south-1` recommended).
2. In Supabase → **SQL Editor**, run each file in `supabase/migrations/` in order
   (`0001_…`, then `0002_…`).
3. Copy the project URL and **secret** key into `.env.local`
   (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`).
4. Optional: create a Resend API key and set `RESEND_API_KEY` and `LEAD_ALERT_TO`.
5. Set `FORMS_ENABLED=true`, restart `npm run dev`, and send a test enquiry.
6. Add the same variables in Vercel → Settings → Environment Variables and redeploy.

View enquiries in Supabase → **Table Editor** → `leads` (update `status` as you follow up).
Tables use Row Level Security with no public access; only the server writes.

## Brand

Colours live in one place: `src/app/globals.css` (`--brand-navy`, `--brand-blue`, `--brand-light`).
Use them in components as `bg-brand-navy`, `text-primary`, `border-brand-light`, etc.
Add `className="dark"` to any section to switch it to the midnight-navy theme.

## Environment variables

See `.env.example`. Real values go in `.env.local` (never committed) and in Vercel → Project Settings → Environment Variables.
