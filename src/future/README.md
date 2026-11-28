# Parked features — not part of the public website

Code in `src/future/` is kept for possible later stages but is **not routed and not linked**:
Next.js only builds routes under `src/app/`, so nothing here is reachable on the site.
It is still type-checked and linted, so it does not silently rot.

| Folder | What it is | Why it is parked |
|---|---|---|
| `app/showroom/` | Ridgewood, Queens showroom page | Client has not confirmed the showroom (brief §2, §4) |
| `app/resources/` | Manufacturer technical library (spec sheets, CAD/BIM) | Removed from the public site (brief §4, §8) |
| `app/request-a-quote/` | Quote chooser and three upload workflows | Document uploads are out of scope (brief §8, §17); replaced by the single inquiry form |
| `app/projects/` | Project portfolio index | No approved projects yet (brief §5) |
| `components/InquiryForm.tsx`, `QuotePage.tsx`, `Turnstile.tsx`, `FileInput.tsx`, `lib/inquiry-client.ts`, `lib/inquiry.ts`, `lib/config.ts` | Supabase Edge Function + private Storage upload workflow with Turnstile | Brief §9: do not use Supabase for inquiries or documents at this stage |

Old URLs for these pages redirect (301) via `public/_redirects`.

To restore a page: move its folder back under `src/app/`, remove its redirect, add it to
`src/lib/routes.ts` (sitemap) and the navigation in `src/content/site.ts`. The upload workflow
also needs its environment variables (`src/future/lib/config.ts`), the Supabase/Turnstile CSP
allowances in `public/_headers`, and the tests in `tests/future/`.
