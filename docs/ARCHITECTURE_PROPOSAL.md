# Architecture and Database Schema Proposal

Status: **approved 3 November 2026 for a development/pilot implementation**, with these conditions:

1. Resend sending domain `warsawwindows.com`; production email stays disabled until the domain is verified.
2. Staff notification address to be confirmed with the client; kept configurable, never invented.
3. Supabase free tier for development/pilot only; a keepalive is **not** the production reliability plan.
4. Formspree for the basic contact form; Supabase for the three quote workflows.
5. Drawing retention 365 days after closure, configurable, pending client confirmation.
6. Restricted pilot only for uploads (private storage, validation, careful handling); production malware scanning is an open decision.

Implementation notes that differ from the text below: the maintenance function is named `inquiry-maintenance` (outbox retries, abandoned-upload sweep, retention purge, rate-limit cleanup); no keepalive workflow exists; upload URLs use Supabase's 2-hour validity. See `DEPLOYMENT.md` for operations and `QA_REPORT.md` for what was tested.

## 1. Stack as selected

| Layer | Service | Role |
|---|---|---|
| Frontend | Next.js 15 + React + TypeScript + Tailwind | Static HTML export (`output: "export"`) |
| Hosting | Cloudflare Pages (free) | Serves `out/`; preview deployment per branch; production branch → `*.pages.dev` until the domain is approved |
| Source and CI | GitHub + GitHub Actions | Type-check, lint, build, unit and e2e tests on every PR; Supabase migrations and Edge Functions deployed on merge to `main` |
| Data and files | Supabase Postgres + Storage + Edge Functions | Quote requests, contacts, private drawings bucket, validation, spam checks, email dispatch |
| Email | Resend | Customer confirmations and staff notifications, sent only from Edge Functions |
| Basic contact form | Formspree | Name / email / message only; no files |
| Bot protection | Cloudflare Turnstile (free) | Token verified server-side in the Edge Function |

### What changes in the existing code
- `next.config.ts`: `output: "export"`, `images.unoptimized: true`; the `headers()` block moves to `public/_headers` (Cloudflare's format); `experimental.serverActions` is removed.
- `src/app/actions/inquiry.ts` (server action) is deleted — server actions cannot run on a static export. Its validation logic moves to a shared schema module used by both the browser and the Edge Functions.
- `InquiryForm` becomes the **Modern windows** workflow; two new forms are added for **Historic replicas** and **Restoration**, plus a small **Contact** form. `/request-a-quote` becomes a chooser that routes to the right workflow.
- Everything else (layout, pages, design system, tests) stays.

## 2. Data flow

```
Browser (static site on Cloudflare Pages)
  │
  │ 1. POST /functions/v1/inquiry-create      {fields, files manifest, turnstileToken, idempotencyKey}
  ▼
Edge Function inquiry-create
  ├─ verify Turnstile token (secret key)            ─┐
  ├─ honeypot + minimum fill time                    │ reject early, no DB write
  ├─ rate limit: per IP hash and per email (Postgres)┘
  ├─ validate with shared zod schema (per workflow)
  ├─ upsert contacts, insert inquiries (status pending_files | received), insert inquiry_attachments (expected)
  ├─ create signed upload URLs for each expected file (service role; 1 hour; path fixed by server)
  └─ return {reference, inquiryId, finalizeToken, uploads[]}
  │
  │ 2. Browser PUTs each file straight to Supabase Storage with its signed URL (3 attempts, backoff)
  │
  │ 3. POST /functions/v1/inquiry-finalize    {inquiryId, finalizeToken, uploaded: [...]}
  ▼
Edge Function inquiry-finalize
  ├─ verify finalizeToken (HMAC, bound to inquiryId, expires 2 h)
  ├─ check each expected object exists in Storage (name + size); mark uploaded / missing
  ├─ set inquiries.status = received, received_at = now()
  ├─ insert email_outbox rows (customer_confirmation, staff_notification) — unique per inquiry+kind
  ├─ try to send both via Resend now; on failure leave pending with next_attempt_at
  └─ return {status, missingFiles[]}
  │
  ▼
Browser shows success with the reference number. Success is shown only after step 3 confirms the row
is saved. Missing files are listed with a retry button; the inquiry itself is never lost.

pg_cron (every 5 min) ──► Edge Function email-outbox-process: retries pending emails (max 8 attempts,
exponential backoff), and sweeps inquiries stuck in pending_files for > 2 h (user closed the tab):
marks them received with whatever uploaded, notifies staff.

GitHub Actions (every 6 h) ──► Edge Function health: touches the database so the free project is not
paused for inactivity.
```

Contact form: browser POSTs JSON to Formspree (`Accept: application/json`), honeypot field `_gotcha`, Formspree's own spam filter. No Supabase involvement, no files.

## 3. Database schema (Supabase Postgres)

```sql
create extension if not exists citext;

create type inquiry_type      as enum ('modern_windows', 'historic_replica', 'restoration');
create type inquiry_status    as enum ('pending_files', 'received', 'in_review', 'quoted', 'closed', 'spam');
create type attachment_status as enum ('expected', 'uploaded', 'missing', 'rejected');
create type email_kind        as enum ('customer_confirmation', 'staff_notification');
create type email_status      as enum ('pending', 'sent', 'failed');

-- Customer details, one row per email address, so repeat developers accumulate history.
create table contacts (
  id          uuid primary key default gen_random_uuid(),
  email       citext not null unique,
  name        text not null,
  company     text,
  phone       text,
  role        text,                 -- developer | architect | contractor | owner | consultant | other
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- One row per quote request, all three workflows. Common fields are columns; workflow-specific
-- fields live in `details` and are validated by the Edge Function against the workflow's schema.
create table inquiries (
  id                    uuid primary key default gen_random_uuid(),
  reference             text not null unique,            -- WW-20261103-7K2Q
  idempotency_key       uuid not null unique,            -- generated by the browser; makes retries safe
  type                  inquiry_type not null,
  status                inquiry_status not null default 'pending_files',
  contact_id            uuid not null references contacts(id),
  project_address       text not null,
  project_type          text,
  window_quantity       integer check (window_quantity > 0),
  project_stage         text,
  timeframe             text,
  preferred_manufacturer text,
  landmark_designation  text,        -- historic workflows: individual_landmark | historic_district | unknown | none
  architect_contact     text,        -- historic replica
  existing_condition    text,        -- historic replica / restoration
  property_type         text,        -- restoration
  historic_status       text,        -- restoration
  notes                 text,
  details               jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object'),
  source_url            text,
  user_agent            text,
  ip_hash               text,        -- sha256(ip + daily salt); never the raw address
  turnstile_verified    boolean not null default false,
  created_at            timestamptz not null default now(),
  received_at           timestamptz,
  updated_at            timestamptz not null default now()
);
create index on inquiries (status, created_at desc);
create index on inquiries (contact_id);

-- Drawings, schedules and photographs. The object path is chosen by the server, never the browser.
create table inquiry_attachments (
  id                uuid primary key default gen_random_uuid(),
  inquiry_id        uuid not null references inquiries(id) on delete cascade,
  kind              text not null,    -- window_schedule | drawing | photo | other
  storage_path      text not null unique,   -- inquiry-files/2026/11/<inquiry_id>/<attachment_id>-<safe-name>
  original_filename text not null,
  mime_type         text not null,
  size_bytes        bigint not null check (size_bytes > 0 and size_bytes <= 15 * 1024 * 1024),
  status            attachment_status not null default 'expected',
  created_at        timestamptz not null default now(),
  uploaded_at       timestamptz
);

-- Transactional email queue: the inquiry is saved first; email is sent from here and retried.
create table email_outbox (
  id                  uuid primary key default gen_random_uuid(),
  inquiry_id          uuid not null references inquiries(id) on delete cascade,
  kind                email_kind not null,
  to_email            text not null,
  payload             jsonb not null,  -- rendered at send time from the current template
  status              email_status not null default 'pending',
  attempts            integer not null default 0,
  next_attempt_at     timestamptz not null default now(),
  last_error          text,
  provider_message_id text,
  created_at          timestamptz not null default now(),
  sent_at             timestamptz,
  unique (inquiry_id, kind)
);

-- Fixed-window counters used by the Edge Functions (atomic upsert via consume_rate_limit()).
create table rate_limits (
  key          text not null,          -- ip:<hash> | email:<hash>
  window_start timestamptz not null,
  count        integer not null default 0,
  primary key (key, window_start)
);

-- Staff who may read inquiries from a future dashboard. Until then staff use the Supabase dashboard.
create table staff_users (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      citext not null unique,
  created_at timestamptz not null default now()
);
```

Storage: one **private** bucket `inquiry-files` with `file_size_limit = 15 MB` and an `allowed_mime_types` list (PDF, DWG, DXF, XLSX, XLS, CSV, PNG, JPEG) enforced by Supabase itself; per-inquiry cap of 5 files / 25 MB enforced by the Edge Function.

### Row Level Security
- RLS **enabled on every table**. No policies for `anon` or `authenticated` on `inquiries`, `contacts`, `inquiry_attachments`, `email_outbox`, `rate_limits` → the public anon key can read or write nothing. Only Edge Functions (service role, server-side) touch these tables.
- `storage.objects`: no public policies for the bucket; uploads happen only through server-issued signed upload URLs; downloads only through 7-day signed URLs placed in staff emails.
- One `select` policy on `inquiries`, `inquiry_attachments` and the bucket for members of `staff_users` (`auth.uid() in (select user_id from staff_users)`), so a staff dashboard can be added later without schema changes.
- `email_outbox.payload` holds no file contents; attachments are referenced by signed links, never emailed.

## 4. Security and abuse prevention

| Measure | Where |
|---|---|
| Turnstile (managed/invisible widget) verified with the secret key | Edge Function |
| Honeypot field + minimum fill time + idempotency key | Browser → Edge Function |
| Rate limits: 5 submissions / hour and 20 / day per IP hash; 3 / day per email | Postgres `consume_rate_limit()` |
| Payload validation with the same zod schemas the browser uses; unknown fields rejected; lengths capped | Edge Function |
| File rules: allow-list of extensions and MIME types, 15 MB per file, 5 files and 25 MB per inquiry, bucket-level MIME and size limits, server-chosen object paths, 1-hour upload URLs | Browser (early feedback), Edge Function, Storage |
| Magic-byte check of PDF/PNG/JPEG/XLSX headers before upload | Browser (defence against mislabelled files; not a substitute for scanning) |
| Secrets: Resend key, Turnstile secret, service-role key, finalize-token secret exist only as Supabase function secrets. The frontend bundle holds the anon key, Turnstile site key and Formspree form ID, all designed to be public | Supabase secrets / Cloudflare build env |
| CORS on functions restricted to the site origins | Edge Function |
| Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, CSP allowing Turnstile and Supabase only) | `public/_headers` |
| Staff emails state that attachments are from the public and should be opened with care | Email template |

Known gap: **no antivirus scanning** is available on any of the free tiers. Mitigations above reduce but do not remove the risk of a malicious upload. Options later: a scanning step via a paid API, or routing files through Cloudflare R2 with a scanning Worker.

## 5. Reliability

- The inquiry row and attachment rows are committed **before** any email is attempted; success is shown only after `inquiry-finalize` returns.
- Retries: file uploads retry 3× in the browser; `inquiry-create` and `inquiry-finalize` calls retry on network errors with the same idempotency key, so duplicates cannot occur.
- Partial failure: files that fail to upload are reported in the success screen with a retry button and are listed as missing in the staff email. The inquiry stands regardless.
- Email failure never blocks the user; `email_outbox` is retried by cron with backoff; after 8 failed attempts it is marked `failed` and surfaces in the staff weekly digest (Stage 7) and the dashboard.
- Abandoned uploads: inquiries stuck in `pending_files` for 2 hours are finalized by the sweeper with whatever arrived and staff are notified.
- If Supabase is unreachable (project paused, outage), the forms show a clear message with the contact email and keep the typed content; nothing silently fails.
- Backups: the Supabase free tier has no backups; a weekly GitHub Action exports `inquiries`, `contacts` and `inquiry_attachments` as CSV to a private GitHub artifact (90-day retention). Pro adds daily backups.

## 6. Email

Two branded templates (table layout, inline CSS, the black logo PNG hosted on the site, Caslon with Georgia fallback, plain-text alternative):
- **Customer confirmation**: reference number, what was submitted (fields and file names, not contents), what happens next, Warsaw contact details; `Reply-To` set to the staff inbox.
- **Staff notification**: every field, contact details, signed download links (7 days), missing-file list, a link to the Supabase dashboard row; `Reply-To` set to the customer.

Sender: `inquiries@<verified domain>`. **Resend only delivers to arbitrary recipients from a verified domain**; until DNS for a Warsaw domain is available, real-recipient email tests can only target the Resend account owner's address and Resend's `delivered@resend.dev` test inbox.

## 7. Environment variables and deployment (to be documented in full in `docs/DEPLOYMENT.md`)

Frontend (Cloudflare Pages build env, all public): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_FORMSPREE_FORM_ID`, `NODE_VERSION=22`.

Edge Functions (Supabase secrets, never in the repo): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `INQUIRY_TOKEN_SECRET`, `STAFF_NOTIFY_EMAILS`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `OUTBOX_CRON_SECRET`, `IP_HASH_SALT` (plus the platform-provided `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`).

GitHub Actions secrets: `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_ID`, `SUPABASE_DB_PASSWORD`; optional `RESEND_API_KEY` for the real-delivery test.

Deployment: Cloudflare Pages connected to the GitHub repo (build `npm run build`, output `out`, framework preset "Next.js (Static HTML Export)"); production branch deploys to `<project>.pages.dev` — **the custom domain is attached manually only after approval**. Supabase migrations and functions deploy from `main` via the Supabase CLI in Actions; preview branches do not touch Supabase.

## 8. Tests

| Suite | Runs where | Covers |
|---|---|---|
| Unit (Vitest, Node) | locally and CI | shared schemas for all three workflows, file rules, reference generator, email templates, rate-limit keys |
| E2E mocked (Playwright) | locally and CI | all four forms: validation, Turnstile (test keys), upload progress, upload retry, partial failure, success, Formspree errors; responsive at the six widths |
| Integration (Playwright + local Supabase in Docker) | CI only | real `inquiry-create` → Storage → `inquiry-finalize` → outbox rows; RLS denial tests with the anon key; signed-URL expiry |
| Email delivery | CI, only when `RESEND_API_KEY` is set | sends to `delivered@resend.dev`; otherwise reported as **skipped**, never as passed |

The sandbox used for this project has no Docker, so the integration suite is written here and executed by GitHub Actions on the first push; `QA_REPORT.md` will state exactly which suites ran where.

## 9. Free-tier limits and paid dependencies (verified 3 Nov 2026)

| Service | Free tier | Impact on this project | Paid step |
|---|---|---|---|
| Cloudflare Pages | 500 builds/month, 1 concurrent build, 20,000 files, 25 MiB per file, 100 custom domains; no stated bandwidth cap | Ample. Note Cloudflare now steers new projects to Workers Static Assets; Pages remains supported | None needed |
| Supabase | 2 projects, 500 MB database, **1 GB file storage**, 5 GB egress, 50 MB max upload, 500k function invocations, **projects pause after ~7 days of inactivity**, no backups, 1-day logs | **Storage is the first ceiling: ~40 inquiries with full 25 MB drawing sets fills 1 GB.** Pausing would make forms fail silently — mitigated by the health ping, and detected by the frontend | Pro $25/month: 100 GB storage, 8 GB DB, daily backups, no pausing. Recommend budgeting for Pro at launch |
| Resend | 3,000 emails/month, 100/day, 1 verified domain, 30-day logs | Two emails per inquiry → 50 inquiries/day ceiling; needs a verified domain | Pro $20/month if volume or domains grow |
| Formspree | 50 submissions/month, unlimited forms, 2 notification addresses, 30-day history; file uploads are a paid feature | Fine for a basic contact form; if volume exceeds 50/month, contact can move to the same Supabase function at no cost | Paid plans add volume and uploads |
| Cloudflare Turnstile | Free: 20 widgets, 10 hostnames per widget, 7-day analytics | Ample | None |
| GitHub Actions | 2,000 minutes/month on private repos | Integration job ≈ 8 min per run; fine | None |
| Antivirus scanning | Not available on any free tier | Known gap (§4) | Paid scanning API or R2 + Worker later |

Sources: [Supabase free plan](https://costbench.com/software/database-as-service/supabase/free-plan/), [Supabase Edge Function limits](https://supabase.com/docs/guides/functions/limits), [Resend free tier](https://automationatlas.io/answers/resend-free-tier-explained-2026/), [Formspree account limits](https://help.formspree.io/articles/account-management/account-limits), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits), [Turnstile plans](https://developers.cloudflare.com/turnstile/plans/).

## 10. Decisions needed before implementation

1. **Sending domain for Resend.** Which domain, and who can add DNS records? (Without it, confirmation emails cannot reach customers.)
2. **Staff notification recipients** (one or more addresses).
3. **Supabase plan**: accept the free tier with the keepalive ping and the 1 GB storage ceiling for the pilot, or start on Pro ($25/month)?
4. **Contact form**: keep Formspree as specified (50/month cap), with the Supabase route as the documented fallback?
5. **Retention**: how long should drawings be kept after an inquiry closes? Proposed default: 24 months, then deleted by cron.
6. **Accept the no-antivirus gap** for the pilot with the mitigations in §4?
