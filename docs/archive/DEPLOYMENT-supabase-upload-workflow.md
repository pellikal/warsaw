> **Archived 27 Nov 2026.** This guide is for the Supabase upload workflow, which is parked (`src/future/`). The current guide is `docs/DEPLOYMENT.md`.

# Deployment Guide and Launch Checklist

Pilot/development implementation of the approved architecture (`ARCHITECTURE_PROPOSAL.md`). Follow the sections in order; each builds on the previous. Items marked **gate** must be true before the step after them is allowed.

> Standing conditions from the approval of 3 November 2026:
> - Email delivery stays **off** (`EMAIL_DELIVERY_ENABLED=false`) until `warsawwindows.com` is verified in Resend.
> - Staff notification address is **not set** until confirmed with the client; nothing is invented.
> - Supabase free tier for the pilot only. **A keepalive ping is not a production reliability plan**: before real customer submissions, move the project to Supabase Pro (no pausing, daily backups) or accept in writing that the pilot may pause after ~7 idle days.
> - Drawing retention: 365 days after closure, configurable, pending client confirmation.
> - Upload safety: private storage, validation and careful handling only; production malware scanning is an open decision.
> - No production forms, real customer submissions or custom-domain attachment until credentials, delivery, upload security and client approvals are complete.

## 1. Environment variables

### 1a. Frontend (public, baked into the static bundle at build time)

Set in Cloudflare Pages → Settings → Environment variables (Production and Preview), or in `.env.local` for local builds. All are safe to expose.

| Variable | Purpose | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, OG and email logo | `https://www.warsawwindows.com` (preview: the `*.pages.dev` URL) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://abcdefgh.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key; inert under RLS | `eyJ…` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile widget site key | `0x4AAAAAAA…` (test: `1x00000000000000000000AA`) |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Formspree form id for the contact form | `mabcdefg` |
| `NEXT_PUBLIC_INDEXING` | `true` **only** on the production build; anything else emits `noindex` and a disallow-all robots.txt | `true` |
| `NODE_VERSION` | Cloudflare Pages build Node version | `22` |

Behaviour when unset: quote forms render in a visible "not yet connected" state; the contact form likewise. Nothing fails silently.

### 1b. Edge Functions (secret; Supabase only)

Set with `supabase secrets set --env-file supabase/.env.production` (file kept outside git; template in `supabase/functions/.env.example`). Never placed in GitHub, Cloudflare or the frontend.

| Variable | Required | Purpose |
|---|---|---|
| `INQUIRY_TOKEN_SECRET` | yes | 32+ random chars; signs finalize tokens |
| `IP_HASH_SALT` | yes | 32+ random chars; salts hashed IPs/emails for rate limits |
| `TURNSTILE_SECRET_KEY` | yes | Turnstile secret; functions fail closed without it |
| `MAINTENANCE_SECRET` | yes | shared secret the cron job presents to `inquiry-maintenance` |
| `ALLOWED_ORIGINS` | yes in prod | comma-separated site origins allowed to call the functions |
| `SITE_URL` | yes | public site origin used in emails |
| `COMPANY_NAME` | no | defaults to Warsaw Windows & Preservation |
| `EMAIL_DELIVERY_ENABLED` | yes | `false` until the domain is verified; `true` enables sending |
| `RESEND_API_KEY` | when enabled | Resend API key |
| `EMAIL_FROM` | when enabled | e.g. `Warsaw Windows & Preservation <inquiries@warsawwindows.com>` |
| `EMAIL_REPLY_TO` | no | staff inbox customers reply to (confirm with client) |
| `STAFF_NOTIFY_EMAILS` | no | comma-separated; **empty = no staff notifications queued** (confirm with client) |
| `ATTACHMENT_RETENTION_DAYS` | no | default `365`; days after closure before drawings are purged |

Platform-provided automatically: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`.

Generate secrets with `openssl rand -base64 48`.

### 1c. GitHub Actions secrets (repository → Settings → Secrets)

| Secret | Used by |
|---|---|
| `SUPABASE_ACCESS_TOKEN` | deploy-supabase, backup-export (personal access token from supabase.com/dashboard/account/tokens) |
| `SUPABASE_PROJECT_ID` | project ref |
| `SUPABASE_DB_PASSWORD` | migrations and dumps |
| `RESEND_API_KEY` (optional) | integration workflow only; sends to Resend's test inbox |

Create a GitHub **environment** named `production` with required reviewers; the deploy and export workflows run inside it, so nothing reaches the hosted project without a human approval.

### 1d. Supabase Vault (for the cron job)

Run once in the SQL editor after the first migration (values never enter the repo):

```sql
select vault.create_secret('https://<project-ref>.supabase.co/functions/v1/inquiry-maintenance', 'maintenance_function_url');
select vault.create_secret('<same value as MAINTENANCE_SECRET>', 'maintenance_cron_secret');
```

Until both exist the cron job logs "not configured" and does nothing.

## 2. Services to create (all free tier for the pilot)

1. **GitHub** repository; push this project. Enable branch protection on `main` (require CI).
2. **Supabase** project (region: `us-east-1`, closest to NYC). Note the project ref, anon key, service-role key, DB password.
3. **Cloudflare Turnstile** widget: hostnames = the Pages domain (`<project>.pages.dev`) and, later, `warsawwindows.com`; mode Managed. Note site key and secret key.
4. **Formspree** form; note the form id; add the two notification addresses the client confirms.
5. **Resend** account; add domain `warsawwindows.com`; publish the DKIM/SPF/Return-Path DNS records; wait for "Verified". Create an API key with send-only permission.
6. **Cloudflare Pages** project connected to the GitHub repo: framework preset "Next.js (Static HTML Export)", build command `npm run build`, output directory `out`, environment variables from §1a (`NODE_VERSION=22` is also pinned by the repository's `.node-version` file). Production branch `main` → `<project>.pages.dev`. **Do not add the custom domain yet.**

## 3. Deploy the backend

```bash
npm ci
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push                       # applies supabase/migrations
npx supabase secrets set --env-file supabase/.env.production
npx supabase functions deploy              # inquiry-create, inquiry-finalize, inquiry-maintenance, health
curl https://<ref>.supabase.co/functions/v1/health   # expect {"ok":true,"db":true,...}
```

Then run the Vault statements in §1d and confirm in the dashboard: Database → Cron → `inquiry-maintenance` scheduled `*/5 * * * *`; Storage → `inquiry-files` is private with the MIME allow-list and 15 MB limit.

**Gate A** — backend verified: `health` returns ok; a test submission from a preview deployment creates rows in `inquiries`, `contacts`, `inquiry_attachments` (status `uploaded`) and `email_outbox` (status `pending`, `last_error` = "delivery disabled…"); the anon key cannot read those tables (Table editor → RLS enabled, no policies for anon).

## 4. Deploy the frontend (preview)

Push to `main`; Cloudflare Pages builds and serves `https://<project>.pages.dev`. Each PR gets its own preview URL. Add the preview hostname to Turnstile and to `ALLOWED_ORIGINS`.

Alternative for a quick look without GitHub: **Direct Upload**. `npm run build && npm run package:pages` produces `warsaw-windows-cloudflare-pages.zip`; in Pages → Create project → Upload assets, drop the zip. A direct-upload build only has the public variables that were set when it was built.

**Gate B** — frontend verified on the preview URL: all pages render; Lighthouse ≥ 90 on mobile; CSP from `_headers` present (check Response headers); the three quote forms and the contact form submit successfully to the pilot backend; `/sitemap.xml` and `/robots.txt` resolve.

## 5. Enable email (after domain verification)

1. Resend shows `warsawwindows.com` **Verified**.
2. Client confirms `STAFF_NOTIFY_EMAILS` and `EMAIL_REPLY_TO`.
3. `supabase secrets set EMAIL_DELIVERY_ENABLED=true RESEND_API_KEY=… EMAIL_FROM=… STAFF_NOTIFY_EMAILS=… EMAIL_REPLY_TO=…`
4. Submit a test inquiry with a staff address as the customer; within 5 minutes both emails arrive; `email_outbox` rows show `sent` with a `provider_message_id`.
5. Check rendering in Gmail, Outlook and Apple Mail (logo, tables, plain-text part).

**Gate C** — both templates delivered and reviewed by the client.

## 6. Production readiness

- **Database plan.** Decide: Supabase Pro ($25/mo, no pausing, daily backups, 100 GB storage) before launch, or an explicit written acceptance of free-tier pausing and the 1 GB storage ceiling for the pilot. Do not rely on a keepalive.
- **Malware scanning.** Open decision: accept the pilot mitigations (private bucket, type/size/magic-byte checks, staff caution note) or add a scanning step before staff open files.
- **Retention.** Client confirms 365 days after closure; set `ATTACHMENT_RETENTION_DAYS` accordingly.
- **Privacy notice** reviewed by counsel (mentions Supabase, Resend, Formspree, Turnstile, retention).
- **Turnstile** hostnames include `warsawwindows.com` and `www.warsawwindows.com`; `ALLOWED_ORIGINS` updated.
- **Formspree** notification addresses confirmed; free-tier 50/month cap acknowledged.
- **Monitoring.** Point an external uptime check (e.g. Cloudflare Health Checks or UptimeRobot, both free) at `/functions/v1/health` and the site; alert on non-200. This detects pausing; it does not prevent it.
- **Backups.** Pro's daily backups, or the weekly `backup-export` workflow as a stop-gap (artifact retention 90 days).
- **Analytics / Search Console.** Add GA4 and verify Search Console once the domain is attached; submit `/sitemap.xml`.

**Gate D** — written client approval of: credentials in place, email delivery reviewed, upload-safety decision, retention, privacy notice.

## 7. Launch (custom domain)

1. Confirm domain control and DNS access for `warsawwindows.com` (currently serving an unrelated site — see `CLIENT_QUESTIONS.md` A.1).
2. Cloudflare Pages → Custom domains → add `www.warsawwindows.com` and `warsawwindows.com` (apex redirect to www).
3. Set `NEXT_PUBLIC_SITE_URL=https://www.warsawwindows.com` and `NEXT_PUBLIC_INDEXING=true` in Pages **production** variables only (leave Preview without it); redeploy.
4. Update `ALLOWED_ORIGINS` and `SITE_URL` secrets; redeploy functions (`supabase functions deploy`).
5. Smoke test every form on the live domain with a staff email as the customer.
6. Submit the sitemap in Search Console.

## 8. Day-two operations

- **Staff access to inquiries:** Supabase dashboard → Table editor → `inquiries` (service role, dashboard login only). Attachments: Storage → `inquiry-files`, or the 7-day links in staff emails. Set `status` to `in_review`, `quoted`, `closed` or `spam`; `closed_at` is recorded automatically and starts the retention clock.
- **Failed emails:** `email_outbox` rows with `status = failed` after 8 attempts, or `pending` with a `last_error`. Fix the cause (quota, unverified domain, bad address) and set `status = 'pending', attempts = 0` to retry.
- **Abandoned uploads:** finalized automatically after 2 hours; staff emails list missing files.
- **Rate-limit false positives:** a 429 is shown to the user with a suggestion to email; raise limits in `supabase/functions/inquiry-create/index.ts` (`LIMITS`) if needed.
- **Rotating secrets:** `supabase secrets set …` then `supabase functions deploy`; rotating `INQUIRY_TOKEN_SECRET` invalidates in-flight upload sessions (2-hour windows), nothing else.

## 9. Free-tier limits that affect operations (verified 3 Nov 2026)

| Service | Limit | Effect |
|---|---|---|
| Supabase free | 1 GB storage; 500 MB DB; 5 GB egress; pauses after ~7 idle days; no backups; 1-day logs | ≈40 inquiries with full 25 MB drawing sets fill storage; pausing breaks forms until restored from the dashboard |
| Supabase Edge Functions | 2 s CPU per request, 150 s wall clock | ample; files never pass through functions |
| Resend free | 3,000/month, 100/day, 1 domain, 30-day logs | 50 inquiries/day ceiling; domain verification required |
| Formspree free | 50 submissions/month, 2 notification emails, 30-day history, no uploads | contact form only; move to Supabase if exceeded |
| Cloudflare Pages free | 500 builds/month, 1 concurrent, 20,000 files, 25 MiB/file | ample |
| Turnstile free | 20 widgets, 10 hostnames/widget | ample |
| Antivirus scanning | none on any free tier | open decision (§6) |
