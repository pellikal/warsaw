# Warsaw Windows & Preservation — website

Architectural window distribution and historic window preservation, New York City. This repository holds the Stage 1–4 deliverables of the redesign: research, creative direction, a Next.js homepage prototype with page shells, a working developer inquiry form, tests and screenshots.

## Start here

| Document | What it is |
|---|---|
| `docs/CLIENT_REQUIREMENTS.md` | Everything the brief asks for, restated as checkable requirements |
| `docs/COMPETITOR_RESEARCH.md` | Synthesis plus full per-site notes on the existing site, 3 manufacturers, 5 design references, 7 restoration competitors |
| `docs/research-notes/03-lpc-ll97-seo.md` | Verified LPC permit rules, Local Law 97 / NYCECC facts, and the search landscape, with sources |
| `docs/DESIGN_SYSTEM.md` | Three creative directions, the recommendation, tokens, type scale, logo system |
| `docs/SITEMAP_AND_FLOWS.md` | Site hierarchy, homepage wireframe, user journeys, conversion flows |
| `docs/SEO_STRATEGY.md` | Validated keyword targets, editorial plan, technical SEO status |
| `docs/CLIENT_QUESTIONS.md` | Blocking questions, approvals needed, every unverified claim |
| `docs/IMPLEMENTATION_PLAN.md` | Stage status, technical approach, Stage 5–7 scope |
| `docs/QA_REPORT.md` | What was actually tested and what was found |
| `screenshots/` | Desktop and mobile captures of the prototype |

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build && npm run start
BASE_URL=http://localhost:3000 npm run test:e2e     # Playwright, uses installed Chrome
BASE_URL=http://localhost:3000 npm run screenshots  # 8 routes × 6 widths → screenshots/
```

`npm run test:e2e` and `npm run screenshots` use the system Chrome via Playwright's `chrome` channel. To use Playwright's bundled browser instead: `npx playwright install chromium` then `PW_CHANNEL=chromium`.

Copy `.env.example` to `.env.local` to set the public site URL. No other configuration is required to run the prototype.

## Project layout

```
src/app/                 routes (App Router), metadata, sitemap, robots, server action
src/components/site/     Logo, Header, NavLink, MobileNav, Footer, Container
src/components/editorial/ Hero, ServiceIndex, Band, PlaceholderImage, PageIntro, HomeSections
src/components/forms/    InquiryForm (developer / contractor)
src/content/site.ts      editable content: navigation, services, partners, territories, showroom
src/lib/                 inquiry schema and upload rules (zod), structured data helpers
src/fonts/               self-hosted typefaces (OFL)
public/brand/            the approved logo (black/white, PNG/WebP), OG image, favicon candidates
scripts/screenshots.mjs  viewport capture with overflow check
tests/e2e/               Playwright smoke tests
docs/                    deliverables and research
```

## Brand asset note

The logo in `public/brand/` is the client-approved mark, used exactly as supplied. Processing was limited to removing JPEG noise from the white background, converting to a transparent PNG, trimming margins and producing a white rendition for dark grounds. Two favicon candidates derived from the mark await client approval; candidate A (clock tower) is the working default in `src/app/layout.tsx`.

## Editing content

Navigation, partners, service descriptions, territories and the showroom notice live in `src/content/site.ts`. Page copy lives in each route file under `src/app/`. Every image position is a `PlaceholderImage` naming the photograph that belongs there; replace with `next/image` once licensed assets arrive.

## Status

Stage 4 (homepage prototype) is complete and tested; Stage 5 (full website) waits on the answers in `docs/CLIENT_QUESTIONS.md` section A. Do not deploy to the live domain: see question A.1 about `warsawwindows.com`.
