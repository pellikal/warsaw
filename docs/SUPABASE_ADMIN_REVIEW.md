# Supabase and website administration — review

Brief §10. Status on 27 November 2026. **No Supabase project has been created or changed**, and nothing below has been applied anywhere.

## 1. What exists today

| Item | State |
|---|---|
| Admin dashboard, login page, auth code, CMS tables | **None.** There was no administrative functionality to preserve. |
| `supabase/migrations/20261103000000_init_inquiries.sql` | Inquiry storage from the earlier stage: tables `contacts`, `inquiries`, `inquiry_attachments`, `email_outbox`, `rate_limits` and `staff_users`; RLS on all of them, with anon revoked; a private `inquiry-files` bucket; pg_cron maintenance. **Dormant.** The public site no longer uses it (brief §9: no Supabase for inquiries or documents at this stage). It has never been applied to a project. |
| `supabase/functions/` (`inquiry-create`, `inquiry-finalize`, `inquiry-maintenance`, `health`) | **Dormant.** They serve the parked upload workflow (`src/future/`). Kept, not deleted, and still type-checked in CI. |
| GitHub workflows `deploy-supabase`, `backup-export`, `integration` | Changed to **manual-only**. `deploy-supabase` used to push the schema and functions to production on any push to `main` that touched `supabase/**`. |
| Public website | Has **no runtime dependency on Supabase**. It builds and works with no Supabase variables set. |

Recommendation: do **not** apply the inquiry migration while Formspree handles inquiries. If the upload workflow is revived later, review that migration again together with the admin model below. Both use `auth.users`, and `staff_users` could be merged into `site_admins`.

## 2. Proposed administration model (for review)

The proposed migration is `supabase/proposed/20261127000000_site_admin_content.sql`. It sits outside `supabase/migrations/`, so no CLI command or workflow can apply it by accident.

**What an admin could manage** (from brief §10):

| Need | Table |
|---|---|
| Business information (phone, hours, email, service areas) | `site_settings` (mirrors `business` in `src/content/site.ts`) |
| Page copy and service descriptions | `page_content` (page path + section key) |
| Approved project photography | `media_assets` + public `site-media` bucket (provenance, permission note, alt text; can't be published unless approved) |
| Basic SEO | `seo_entries` (title and description per page, with length checks) |
| Admin membership | `site_admins` (rows added by the project owner only) |

**How content would reach the static site.** The site stays a static export, which is good for speed, security and cost.
1. During `next build`, the site reads **published** rows with the anon key and merges them over the defaults bundled in the repository. If Supabase is unset or unreachable, the bundled content is used, so the public site never depends on Supabase.
2. An admin's **Publish** action calls a small Edge Function. The function holds the Cloudflare Pages **deploy hook** URL as a secret and triggers a rebuild, which takes about a minute.
3. The admin UI is a small, separate client app (for example `admin.warsawwp.com` on its own Cloudflare Pages project) using Supabase Auth. Optionally put Cloudflare Access in front of it as a second gate.

Supabase Studio can serve as a stopgap admin for the owner before any custom UI exists.

## 3. Authentication and Row Level Security

| Requirement | How |
|---|---|
| Secure admin login | Supabase Auth with email + password, or magic link. Turn **public sign-ups off** in Auth settings, require email confirmation, and turn on MFA (TOTP) for admins. |
| Only admins can write | RLS `for all … using (is_site_admin()) with check (is_site_admin())` on every content table. `is_site_admin()` is `security definer` and checks `site_admins` against `auth.uid()`. |
| Public sees only published content | RLS `for select to anon, authenticated using (published)` |
| Nobody can make themselves an admin | No insert, update or delete on `site_admins` for `anon` or `authenticated`. The owner adds rows in the SQL editor. |
| Unapproved photos never go live | Check constraint: `published` requires `approved` |
| Storage | `site-media` bucket is public-read; insert, update and delete only for admins (policies on `storage.objects`) |
| Audit trail | `updated_at` and `updated_by` set by trigger on every content row |
| "Admin pages protected" | A static admin app cannot hide pages on the server, so **protection lives in RLS**: an unauthenticated or non-admin visitor can load the admin app but can read only published rows and can write nothing. Cloudflare Access adds a network-level gate if wanted. |

**Tested** (27 Nov 2026), in an in-memory Postgres (PGlite 0.2.17) with stand-ins for Supabase's `auth` and `storage` schemas. The migration applies cleanly, and:
- `anon` reads published rows only, and its insert is denied;
- a signed-in non-admin's update changes zero rows;
- an admin reads drafts and updates, with `updated_by` recorded;
- a user adding themselves to `site_admins` is denied;
- publishing an unapproved photo is rejected.

Not yet tested against a real Supabase project; that needs a project (see below).

## 4. Environment variables and secrets

| Name | Where | Public? | Purpose |
|---|---|---|---|
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Cloudflare Pages build environment | Anon key is designed to be public; RLS limits it to published rows | Build-time content read (future) |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Admin app only | Yes | Admin sign-in and editing under RLS |
| `CLOUDFLARE_DEPLOY_HOOK_URL` | Supabase Edge Function secret | **Secret** | "Publish" triggers a rebuild |
| `SUPABASE_SERVICE_ROLE_KEY` | Never in the browser, never in the repository | **Secret** | Not needed for the admin model above; only the dormant inquiry functions used it |
| `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_ID`, `SUPABASE_DB_PASSWORD` | GitHub `production` environment secrets | **Secret** | Manual `deploy-supabase` workflow |

## 5. Before anything is applied

1. Client decision: is a custom admin wanted at this stage, and what exactly should be editable?
2. Create a **non-production** Supabase project; apply the proposed migration there; create the first admin user; test with the real `auth` and `storage` schemas.
3. Build the build-time content read with bundled fallback, and the Publish function, behind a feature flag.
4. Only then apply to production, with approval (brief §10).

Out of scope (brief §10, §17): CRM, inquiry dashboards, customer accounts, portals.
