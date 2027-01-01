# UNIFYX — Corporate Website

**BUILD. CONNECT. TRANSFORM.** · *Technology designed around the way your business works.*

Premium, fully responsive corporate website for UNIFYX (Zimbabwean software development & digital solutions company): custom business management systems, inventory/sales/workforce systems, web applications and business automation.

## Stack
- **Next.js 15** (App Router) · **React 19** · **TypeScript** · **Tailwind CSS 3**
- Backend: server-side data layer (`src/lib/db.ts`) over **SQLite** (Node built-in `node:sqlite`, Node ≥ 22.5) for local development or a single self-hosted server; **Supabase/PostgreSQL** for Vercel/serverless production.
- Deploy: Vercel (`vercel.json` included) or any Node host (`npm run build && npm start`).

## Pages
Home · Services · Industries · Our Work (portfolio) + per-project case studies
(`MUTUTSVA FSMS`, `RUZAWI FARM`, `UNIFYX SERVICE DESK` — labelled demonstration) ·
About Us · Contact Us · Privacy Policy · Terms of Service · custom 404 · Admin (`/admin/login`)

## Run locally
```bash
cp .env.example .env.local   # fill ADMIN_SESSION_SECRET, ADMIN_PASSWORD_HASH etc.
npm install
npm run dev                  # http://localhost:3000  (admin: /admin/login)
npm run build && npm start   # production
npm run typecheck
```
For local admin access, set a private `ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET` in `.env.local`. Production never accepts the development password fallback; leave the admin unavailable until both values are configured.

## Configuration that matters
| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Real company WhatsApp number, digits only (e.g. `26377…`). **Empty = WhatsApp buttons hidden — no number is ever invented.** |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email in footer/contact. Empty = hidden. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO metadata/sitemap/robots. |
| `DATABASE_BACKEND=supabase`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Vercel production database. Keep the service-role key server-only. Run `supabase/schema.sql` and `supabase/seed.sql` in Supabase first. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`/`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | Server-side admin auth (scrypt-verified, HMAC session cookie). |
| `DATABASE_PATH` | Local SQLite file (default `./data/unifyx.db`); production demo reads use `/tmp`, and production writes require Supabase. |
| `NOTIFY_WEBHOOK_URL` | Optional POST of new-enquiry alerts (Slack/Discord/email bridge). |

## Security
Server-only DB access · scrypt password hashing · httpOnly signed session cookies ·
rate limiting (login, enquiries) · honeypot + server validation on the enquiry form ·
security headers in `next.config.ts` · no secrets in frontend code · RLS-ready Postgres schema.

## Admin capabilities (`/admin`)
View/manage enquiries (status pipeline New → Won/Closed, reply-by-email, delete) ·
portfolio CRUD (publish/hide, modules/stack/outcomes, preview style, accent) ·
first-party analytics (page views, top pages, enquiries by service/status).

## Deploy on Vercel

The temporary public address is `https://unifyx-xi.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` to that address while using it; Vercel manages its DNS and HTTPS. Production enquiries and admin changes remain unavailable until a persistent Supabase database and private credentials are configured.

1. Create a Supabase project, then run `supabase/schema.sql` and `supabase/seed.sql` in its SQL editor.
2. Set `DATABASE_BACKEND=supabase`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and a random `ADMIN_SESSION_SECRET` in Vercel's Production environment. Keep the service-role key server-only.
3. When `unifyx.co.zw` is ready, set `NEXT_PUBLIC_SITE_URL=https://unifyx.co.zw`, then add `unifyx.co.zw` and `www.unifyx.co.zw` in Vercel project Domains. Copy Vercel's exact DNS records into the domain registrar’s DNS zone and preserve existing MX/TXT records used for email.
4. Wait for Vercel to verify DNS and issue HTTPS, then check the homepage, `/work`, `/sitemap.xml`, contact form, and `/admin/login` on the production domain.

## SEO
Per-page titles/descriptions targeting Zimbabwe searches (software development company
Zimbabwe, business management systems Zimbabwe, fuel station management software, …),
Open Graph, JSON-LD `ProfessionalService` + `SoftwareApplication`, dynamic
`sitemap.xml` + `robots.ts` (admin/API disallowed), descriptive alt/ARIA labels.

## Honesty notes
No invented clients, testimonials, awards or metrics. `UNIFYX SERVICE DESK` is explicitly a
**demonstration system**. Dashboard figures in previews are labelled demonstration data.
Replace preview visuals with genuine screenshots under `public/work/` when available.

## Content editing
Services, industries and process copy live in `src/lib/data.ts`. Portfolio entries are
seeded into the DB on first run and managed via `/admin` thereafter.
