# Redesign Report — Contemporary Heritage + Editorial Portfolio

> **Superseded for the 27 Nov 2026 stage** by `WARSAW_PROGRESS.md` (checklist) and `docs/REPOSITORY_AUDIT.md`. Kept as the record of the earlier stage.

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

Phase 6 report for the premium redesign brief, 3 November 2026. Companion documents: `REQUIREMENTS_MATRIX.md` (Phase 1 audit), `DESIGN_SYSTEM.md` (Phase 2), `QA_REPORT.md` round 3 (Phase 5), `DEPLOYMENT.md` (operations).

## 1. Changed files

**Design system and shell** — `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` (Playfair Display + Inter, preview-safe robots metadata), `src/fonts/*` (Caslon/Archivo removed; Playfair 400 and Inter variable added — Playfair italic and 500 were removed in the photography pass as unused; `LICENSE.md`), `src/components/site/Logo.tsx`, `Header.tsx` (slim sticky bar, compacts on desktop scroll), `ExpertiseMenu.tsx` (new), `NavLink.tsx`, `MobileNav.tsx` (ivory panel), `Footer.tsx`, `src/content/site.ts` (navigation model, footer groups).

**Imagery** — `src/components/art/ArchImage.tsx` (new: photo slot with build-time detection and captioned drawing fallback), `src/components/art/drawings.tsx` (new: seven line drawings), `public/images/README.md` (new: the ten planned photograph slots). Removed: `PlaceholderImage.tsx`, `Band.tsx`, `ServiceIndex.tsx`.

**Homepage** — `src/app/page.tsx`, `src/components/editorial/Hero.tsx`, `HomeSections.tsx` (Pathways, Introduction, BidBand, CraftDetails, ShowroomNotice, ContactClose), `ProjectShowcase.tsx` (new; renders only with verified content).

**Internal pages** — `modern-windows`, `historic-replicas` (decision matrix added), `window-restoration` (eight-step process), `for-professionals` (stage timing added), `our-approach` (process + philosophy), `showroom`, `contact`, `request-a-quote/*`, `privacy`, `not-found`; new `resources/page.tsx` and `projects/page.tsx`; `src/content/projects.ts` (new content model); `src/app/sitemap.ts`, `robots.ts`; `src/components/editorial/PageIntro.tsx` (+ `SectionHead`); form components restyled (`InquiryForm`, `ContactForm`, `QuotePage`, `fields`) with no logic changes.

**Tests and docs** — `tests/e2e/smoke.spec.ts` (navigation, hidden projects, noindex previews, concept plates), `docs/REQUIREMENTS_MATRIX.md`, `docs/DESIGN_SYSTEM.md`, `docs/QA_REPORT.md`, this report, `screenshots/`.

Unchanged: the Supabase migration and Edge Functions, the inquiry client and shared schemas, Formspree/Turnstile integration points, CI workflows, `DEPLOYMENT.md`.

## 2. Completed requirements

See `REQUIREMENTS_MATRIX.md` for the line-by-line status. In summary: the approved direction, palette and typefaces are implemented exactly; the slim navigation with the Expertise menu, restrained bid action and accessible mobile panel is built; the homepage follows the brief's nine-part structure (the project showcase is withheld, see §3); all internal pages are restructured for their audiences (Oknoplast/Aurora separated with commercial-vs-domestic fit and manufacturer-published categories; a restoration-vs-replica decision matrix; LPC language verified against the Commission's own documents; an eight-step restoration process; stage-based timing for professionals; a Resources library structure; a hidden Projects portfolio; Showroom and Contact/Quote). Static export, Cloudflare Pages compatibility, `npm run build` → `out/`, SEO metadata, sitemap, robots and canonicals are preserved, and previews are never indexable.

## 3. Outstanding client questions

1. **Photography** — authentic photographs to replace the illustrative ones, clean showroom originals, and manufacturer permissions; the prioritised list is `PHOTO_PLAN.md` §4.
2. **A verified project** (photographs, facts, owner permission, photographer credit) to open the Projects section and the homepage showcase. Nothing is published until then.
3. **Company history, people and credentials** for Our Approach — nothing is invented; the page carries a visible "awaiting client material" note.
4. **Manufacturer-authorised documents and NFRC data** for Resources and Modern Windows — no figures are shown anywhere.
5. **Confirmation of the Oknoplast, Aurora and Cypress relationships** (unchanged from `CLIENT_QUESTIONS.md` A.3–A.5).
6. **The creative-brief PDF** referenced in the redesign brief, if one exists — none was attached.
7. **The story behind the name**, if the client wants it told. The homepage introduction states only the historical fact about Warsaw's Old Town and the standard Warsaw sets itself; it does not claim why the company was named.
8. Favicon candidate (clock tower vs "W") and the earlier open items in `CLIENT_QUESTIONS.md` (domain control, staff email, Supabase plan).

## 4. Images used and their provenance

| Image | Provenance |
|---|---|
| Approved logo (`public/brand/*`) | Client-supplied file, processed for web only; unchanged this round |
| Hero composition, sash elevation, tilt-and-turn elevation, brownstone bay, meeting-rail section, glazing section, Dutchman detail | Original line drawings authored in this repository (`src/components/art/drawings.tsx`); generic, depict no real building, product or project; always captioned "Concept drawing" |
| Photographs | Updated 3 Nov (evening): 13 client-supplied illustrative photographs now placed across the site, each tagged "Illustrative image". Inventory, placements and held-back images in `PHOTO_PLAN.md`. |

## 5. Missing authentic photographs

The slot names are in `PHOTO_PLAN.md` §3; each switches over automatically when a real photograph is placed in `public/images/` under that name and the site is rebuilt. What to ask the client and manufacturers for is in `PHOTO_PLAN.md` §4.

## 6. Test results

Executed in this environment (details in `QA_REPORT.md` round 3): static export build; production-flagged build; TypeScript; ESLint; Deno check of the four Edge Functions; 18 unit tests; 79 Playwright tests on desktop and mobile with the external services mocked (5 skipped by design); 84 screenshots at 375/390/768/1024/1440/1920 with zero horizontal overflow; Lighthouse — preview build `/` desktop 100/100/100 (P/A/BP), mobile 97/100/100, LCP 2.5 s, CLS 0; production-flagged build accessibility 100 and SEO 100.

Not executed here: the Docker-based integration suite (runs in GitHub Actions on the first pull request); real Turnstile, Formspree, Supabase or Resend calls (by instruction); a screen-reader pass; Safari and Firefox.

## 7. Backend integrations still required

Nothing was configured, by instruction. The code paths exist and are tested with mocks: Supabase (schema, RLS, bucket, four Edge Functions), Turnstile (site key in the bundle, secret verified server-side), Formspree (contact form), Resend (queued, delivery switched off). The forms display "not yet connected on this preview" until the public keys are set at build time; the full setup is `DEPLOYMENT.md` §1–§5 and the launch gates are unchanged.

## 8. Deployment readiness

- **Preview on Cloudflare Pages: ready.** Build `npm run build`, output `out/`, no new dependencies, no server features. Previews emit `noindex` and a disallow-all `robots.txt` by default.
- **Production domain: not ready, and not to be attached** until the gates in `DEPLOYMENT.md` pass — in particular the photography and client-material items above, the backend configuration, and `NEXT_PUBLIC_INDEXING=true` on the production build only.
- No DNS, Supabase, Formspree or Resend changes were made.
