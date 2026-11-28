# Warsaw Windows & Preservation — website

Architectural window distribution and historic window preservation, New York. A static Next.js site for Cloudflare Pages (deployed from GitHub) in the approved "Contemporary Heritage + Editorial Portfolio" design (Playfair Display + Inter; ivory, limestone, deep olive, charcoal, bronze).

Revised on 27 November 2026 to the client's requirements: one Formspree inquiry form, central business information, consented Google Analytics 4, and the showroom, resources and document uploads taken off the public site. Status and launch blockers: **`WARSAW_PROGRESS.md`**.

## Start here

| Document | What it is |
|---|---|
| `WARSAW_PROGRESS.md` | **Checklist for this stage: done, tested, blocked, and what is needed from the client** |
| `docs/STAGE_REPORT_2026-11-27.md` | **Development report for this stage (brief §19)** |
| `docs/DEPLOYMENT.md` | **Cloudflare Pages settings, environment variables, Formspree, GA4/Search Console, launch checklist** |
| `SEO_AUDIT.md` | SEO before and after, remaining issues, items needing Google access, growth ideas |
| `IMAGE_REQUIREMENTS.md` | Every image slot: issue, recommended replacement, size, source, alt text; outstanding photographs with generation briefs; how to replace |
| `docs/CLIENT_QUESTIONS.md` | Open questions, approvals and unverified statements |
| `docs/SUPABASE_ADMIN_REVIEW.md` | Existing Supabase code, proposed admin model, auth/RLS, env vars (nothing applied) |
| `docs/REPOSITORY_AUDIT.md` | Findings of the 27 Nov audit that drove this stage |
| `docs/QA_REPORT.md` | What was tested, when, and the results |
| `docs/DESIGN_SYSTEM.md` | Tokens, typography, components, logo rules |
| `docs/PHOTO_PLAN.md` | Provenance of the client-supplied images (3 Nov) and a prompt pack; the current image list is `IMAGE_REQUIREMENTS.md` |
| `src/future/README.md` | Parked features (showroom, resources, upload workflow, projects) and how to restore them |

## Run it

```bash
npm install
cp .env.example .env.local        # public values only; empty values switch features off
npm run dev                       # http://localhost:3000
```

Checks (all run in CI on every pull request):

```bash
npm run typecheck
npm run lint
npm run test:unit                 # Vitest: inquiry validation, config, analytics, image slots, dormant Supabase helpers
npm run build:test                # static export with placeholder public config → out/
npm run test:e2e                  # Playwright desktop + mobile; Formspree and Google mocked
BASE_URL=http://localhost:4173 npm run screenshots
```

`npm run build` with real `NEXT_PUBLIC_*` values produces the deployable `out/`.

Adding a photograph to an image slot (generated, licensed, project or manufacturer photography):

```bash
python3 scripts/add-slot-photo.py <slot> <image file> [--grade]   # writes public/images/<slot>.webp + responsive copies
# then set the slot's alt text and provenance in src/content/image-slots.ts and rebuild
```

Every slot's size, source and the generation briefs are in `IMAGE_REQUIREMENTS.md`; the client's generated originals are in `warsaw-photo-assets/`.

## Project layout

```
src/app/                   the nine public routes, metadata, sitemap, robots, 404
src/content/site.ts        BUSINESS INFORMATION (phone, hours, email, service areas), navigation, manufacturers
src/content/image-slots.ts image slot register (replacement photos and their alt text)
src/content/images.ts      illustrative photo manifest (provenance, alt, focal point)
src/components/site/       Logo, Header, ExpertiseMenu, NavLink, MobileNav, Footer, ConsentManager
src/components/forms/      GeneralInquiryForm (Formspree), fields
src/components/editorial/  Hero, HomeSections, PageIntro
src/components/art/        ArchImage (slot file → manifest photo → nothing), Diptych, HeroPair
src/lib/                   config (public env), seo (metadata + JSON-LD), routes, analytics, inquiry helpers
src/future/                parked features: not routed, still type-checked
public/_headers            security headers, CSP, noindex for *.pages.dev
public/_redirects          301s for removed pages
supabase/migrations/       dormant inquiry schema (not applied)
supabase/proposed/         proposed admin-content migration (for review; not applied)
supabase/functions/        dormant Edge Functions for the parked upload workflow
tests/unit, tests/e2e      active suites; tests/future holds the parked workflow's tests
assets/client-supplied/    the client's original files, untouched
```

## Security model in brief

The browser receives only public values (the Formspree endpoint and the GA4 id); there are no secrets in the repository or the bundle. The CSP allows only the site itself, Formspree and Google Analytics, and Google is contacted only after a visitor accepts analytics. `*.pages.dev` hostnames are never indexed. The dormant Supabase code keeps its RLS-everywhere design. Its GitHub deploy workflow is manual-only, and nothing is applied to any project without approval.

## Brand asset note

The logo in `public/brand/` is the client-approved mark, used exactly as supplied. Favicon candidate A (clock tower) is the working default, pending approval; candidate B is in `assets/brand-candidates/`.
