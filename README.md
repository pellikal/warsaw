# Warsaw Windows & Preservation — website

Architectural window distribution and historic window preservation, New York City. A static Next.js site for Cloudflare Pages in the approved "Contemporary Heritage + Editorial Portfolio" direction (Playfair Display + Inter; ivory, limestone, deep olive, charcoal, bronze), with quote workflows on Supabase (Postgres, private Storage, Edge Functions), transactional email through Resend, a Formspree contact form and Cloudflare Turnstile bot protection. Pilot/development implementation; see the conditions in `docs/DEPLOYMENT.md`.

## Start here

| Document | What it is |
|---|---|
| `docs/REDESIGN_REPORT.md` | **Phase 6 report for the premium redesign: changed files, open questions, image provenance, test results, readiness** |
| `docs/PHOTO_PLAN.md` | **Photography: what was supplied, where it's used, what's held back, what's still needed, prompts** |
| `docs/REQUIREMENTS_MATRIX.md` | Redesign brief audit: complete / incomplete / missing / awaiting client |
| `docs/DEPLOYMENT.md` | **Environment variables, service setup, gated launch checklist, operations** |
| `docs/ARCHITECTURE_PROPOSAL.md` | The approved architecture, data flow, schema, security model and free-tier limits |
| `docs/QA_REPORT.md` | What was actually tested, what was found, what has not run yet |
| `docs/CLIENT_REQUIREMENTS.md` | Everything the brief asks for, restated as checkable requirements |
| `docs/COMPETITOR_RESEARCH.md` | Synthesis plus full per-site notes on the existing site, manufacturers, references and competitors |
| `docs/research-notes/03-lpc-ll97-seo.md` | Verified LPC permit rules, Local Law 97 / NYCECC facts, and the search landscape |
| `docs/DESIGN_SYSTEM.md` | Creative directions, tokens, type scale, logo system |
| `docs/SITEMAP_AND_FLOWS.md` | Site hierarchy, user journeys, conversion flows |
| `docs/SEO_STRATEGY.md` | Keyword targets, editorial plan, technical SEO status |
| `docs/CLIENT_QUESTIONS.md` | Blocking questions, approvals needed, unverified claims |
| `docs/IMPLEMENTATION_PLAN.md` | Stage status and Stage 5–7 scope |
| `screenshots/` | Desktop and mobile captures |

## Run it

```bash
npm install
cp .env.example .env.local        # public values only; forms show "not connected" until set
npm run dev                       # http://localhost:3000
```

Checks (all run locally in CI):

```bash
npm run typecheck                 # frontend + shared schema modules
npm run check:functions           # Deno type-check of the four Edge Functions
npm run lint
npm run test:unit                 # Vitest: schemas, file rules, tokens, templates
npm run build:test                # static export with placeholder public config → out/
npm run test:e2e                  # Playwright, Supabase/Turnstile/Formspree mocked
BASE_URL=http://localhost:4173 npm run screenshots
```

Against a real local Supabase stack (needs Docker): see `.github/workflows/integration.yml` and `npm run test:integration`.

`npm run build` with real `NEXT_PUBLIC_*` values produces the deployable `out/`; `npm run package:pages` zips it for Cloudflare Pages direct upload.

## Project layout

```
src/app/                   routes (App Router, static export), metadata, sitemap, robots
src/components/site/       Logo, Header, ExpertiseMenu, NavLink, MobileNav, Footer, Container
src/components/art/        ArchImage (photo slot with drawn fallback), ConceptPlate, drawings
src/components/editorial/  Hero, HomeSections, ProjectShowcase, PageIntro
src/components/forms/      InquiryForm (3 workflows), ContactForm (Formspree), Turnstile, fields, QuotePage
src/lib/                   public config, inquiry client (3-step protocol, retries), structured data
src/content/site.ts        editable content: navigation, services, partners, territories, showroom
src/content/projects.ts    portfolio content model (empty until verified projects exist)
public/images/             responsive WebP photographs (generated; see its README)
assets/client-supplied/    the client's original files, untouched
src/fonts/                 self-hosted typefaces (OFL)
public/brand/              the approved logo, OG image, favicon candidates
public/_headers            Cloudflare Pages security headers and CSP
supabase/migrations/       schema, RLS, bucket, rate limiting, cron hook
supabase/functions/        inquiry-create, inquiry-finalize, inquiry-maintenance, health
supabase/functions/_shared schemas and rules shared with the browser; server helpers; email templates
tests/unit, tests/e2e, tests/integration
.github/workflows/         ci, integration, deploy-supabase (gated), backup-export
scripts/                   static server, env build, Deno check, screenshots, packaging
docs/                      deliverables and research
```

## Security model in brief

The browser holds only public values (Supabase anon key, Turnstile site key, Formspree id). Every table has RLS enabled with no policies for the public role, so the anon key can read and write nothing; the bucket is private. Only the Edge Functions, running server-side with the service role, write data, issue short-lived signed upload URLs for server-chosen paths, and send email. Secrets live in Supabase function secrets, set with the CLI, never in the repository.

## Photography and indexing

Photographs are listed in `src/content/images.ts` with their provenance; the client-supplied ones are tagged "Illustrative image" on the site. A real photograph saved in `public/images/` under a slot's planned name replaces the illustrative one automatically. See `docs/PHOTO_PLAN.md` for the inventory and the photographs still needed. Previews are never indexed: set `NEXT_PUBLIC_INDEXING=true` only on the production build.

## Brand asset note

The logo in `public/brand/` is the client-approved mark, used exactly as supplied (noise removed, transparent background, white rendition for dark grounds). Two favicon candidates await approval; candidate A (clock tower) is the working default.

## Status

Stage 4 prototype plus the approved platform are built and tested as far as this environment allows (`docs/QA_REPORT.md`). Stage 5 content waits on `docs/CLIENT_QUESTIONS.md` section A. Do not attach the production domain or enable email delivery until the gates in `docs/DEPLOYMENT.md` are passed.
