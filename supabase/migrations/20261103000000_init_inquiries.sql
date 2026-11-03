-- Warsaw Windows & Preservation — inquiry system
-- Schema, Row Level Security, private storage bucket, rate limiting and the
-- maintenance cron hook. See docs/ARCHITECTURE_PROPOSAL.md.
--
-- Security model in one line: the public (anon) key has NO policies on any of these
-- tables or on the bucket, so it can read and write nothing; only Edge Functions,
-- running server-side with the service role, touch this data.

create extension if not exists citext with schema extensions;
create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------
create type public.inquiry_type as enum ('modern_windows', 'historic_replica', 'restoration');
create type public.inquiry_status as enum ('pending_files', 'received', 'in_review', 'quoted', 'closed', 'spam');
create type public.attachment_status as enum ('expected', 'uploaded', 'missing', 'rejected', 'purged');
create type public.email_kind as enum ('customer_confirmation', 'staff_notification', 'staff_update');
create type public.email_status as enum ('pending', 'sent', 'failed');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table public.contacts (
  id          uuid primary key default gen_random_uuid(),
  email       citext not null unique,
  name        text not null,
  company     text,
  phone       text,
  role        text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.contacts is 'Customer details, one row per email address.';

create table public.inquiries (
  id                     uuid primary key default gen_random_uuid(),
  reference              text not null unique,
  idempotency_key        uuid not null unique,
  type                   public.inquiry_type not null,
  status                 public.inquiry_status not null default 'pending_files',
  contact_id             uuid not null references public.contacts(id),
  project_address        text not null,
  project_type           text,
  window_quantity        integer check (window_quantity > 0),
  project_stage          text,
  timeframe              text,
  preferred_manufacturer text,
  landmark_designation   text,
  architect_contact      text,
  existing_condition     text,
  property_type          text,
  historic_status        text,
  notes                  text,
  details                jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object'),
  source_url             text,
  user_agent             text,
  ip_hash                text,
  turnstile_verified     boolean not null default false,
  created_at             timestamptz not null default now(),
  received_at            timestamptz,
  closed_at              timestamptz,
  updated_at             timestamptz not null default now()
);
comment on table public.inquiries is 'Quote requests for all three workflows.';
create index inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index inquiries_contact_idx on public.inquiries (contact_id);
create index inquiries_closed_idx on public.inquiries (closed_at) where closed_at is not null;

create table public.inquiry_attachments (
  id                uuid primary key default gen_random_uuid(),
  inquiry_id        uuid not null references public.inquiries(id) on delete cascade,
  kind              text not null default 'other',
  storage_path      text not null unique,
  original_filename text not null,
  mime_type         text not null,
  size_bytes        bigint not null check (size_bytes > 0 and size_bytes <= 15 * 1024 * 1024),
  status            public.attachment_status not null default 'expected',
  created_at        timestamptz not null default now(),
  uploaded_at       timestamptz
);
comment on table public.inquiry_attachments is 'Drawings, schedules and photographs; object paths are chosen by the server.';
create index inquiry_attachments_inquiry_idx on public.inquiry_attachments (inquiry_id);

create table public.email_outbox (
  id                  uuid primary key default gen_random_uuid(),
  inquiry_id          uuid not null references public.inquiries(id) on delete cascade,
  kind                public.email_kind not null,
  to_email            text not null,
  payload             jsonb not null,
  status              public.email_status not null default 'pending',
  attempts            integer not null default 0,
  next_attempt_at     timestamptz not null default now(),
  last_error          text,
  provider_message_id text,
  created_at          timestamptz not null default now(),
  sent_at             timestamptz
);
comment on table public.email_outbox is 'Transactional email queue; rows are rendered and sent by the maintenance function with retries.';
create index email_outbox_pending_idx on public.email_outbox (next_attempt_at) where status = 'pending';
-- Exactly one confirmation and one notification per inquiry; updates may repeat.
create unique index email_outbox_once_idx on public.email_outbox (inquiry_id, kind)
  where kind in ('customer_confirmation', 'staff_notification');

create table public.rate_limits (
  key          text not null,
  window_start timestamptz not null,
  count        integer not null default 0,
  primary key (key, window_start)
);

create table public.staff_users (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      citext not null unique,
  created_at timestamptz not null default now()
);
comment on table public.staff_users is 'Staff allowed to read inquiries from a future dashboard.';

-- updated_at maintenance
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger contacts_set_updated_at before update on public.contacts
  for each row execute function public.set_updated_at();
create trigger inquiries_set_updated_at before update on public.inquiries
  for each row execute function public.set_updated_at();

-- Record when an inquiry is closed, so retention can be measured from that moment.
create or replace function public.set_closed_at() returns trigger
language plpgsql as $$
begin
  if new.status = 'closed' and (old.status is distinct from 'closed') then
    new.closed_at := now();
  elsif new.status <> 'closed' then
    new.closed_at := null;
  end if;
  return new;
end $$;

create trigger inquiries_set_closed_at before update of status on public.inquiries
  for each row execute function public.set_closed_at();

-- ---------------------------------------------------------------------------
-- Row Level Security: enabled everywhere; the only policies are staff read access.
-- ---------------------------------------------------------------------------
alter table public.contacts            enable row level security;
alter table public.inquiries           enable row level security;
alter table public.inquiry_attachments enable row level security;
alter table public.email_outbox        enable row level security;
alter table public.rate_limits         enable row level security;
alter table public.staff_users         enable row level security;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff_users where user_id = auth.uid());
$$;
revoke all on function public.is_staff() from public;
grant execute on function public.is_staff() to authenticated;

create policy "staff can read contacts" on public.contacts
  for select to authenticated using (public.is_staff());
create policy "staff can read inquiries" on public.inquiries
  for select to authenticated using (public.is_staff());
create policy "staff can read attachments" on public.inquiry_attachments
  for select to authenticated using (public.is_staff());
create policy "staff can read their own staff row" on public.staff_users
  for select to authenticated using (user_id = auth.uid());
-- email_outbox and rate_limits: no policies at all (service role only).

-- Belt and braces: remove table privileges from anon entirely, even though RLS
-- with no policies already denies everything.
revoke all on public.contacts, public.inquiries, public.inquiry_attachments,
           public.email_outbox, public.rate_limits, public.staff_users from anon;
revoke all on public.email_outbox, public.rate_limits from authenticated;

-- ---------------------------------------------------------------------------
-- Rate limiting: fixed windows, atomic increment. Called by Edge Functions (service role).
-- Returns true when the call is within the limit.
-- ---------------------------------------------------------------------------
create or replace function public.consume_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v_window_start timestamptz;
  v_count integer;
begin
  v_window_start := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  insert into public.rate_limits as r (key, window_start, count)
  values (p_key, v_window_start, 1)
  on conflict (key, window_start) do update set count = r.count + 1
  returning count into v_count;
  return v_count <= p_limit;
end $$;
revoke all on function public.consume_rate_limit(text, integer, integer) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Storage: one private bucket with server-enforced size and MIME limits.
-- Keep ALLOWED_MIME_TYPES in sync with supabase/functions/_shared/files.ts.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'inquiry-files', 'inquiry-files', false, 15728640,
  array[
    'application/pdf',
    'image/vnd.dwg',
    'image/vnd.dxf',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
    'image/png',
    'image/jpeg'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- No anon policies on storage.objects for this bucket: uploads only via server-issued
-- signed upload URLs; downloads only via server-issued signed URLs. Staff may list/read.
create policy "staff can read inquiry files" on storage.objects
  for select to authenticated using (bucket_id = 'inquiry-files' and public.is_staff());

-- ---------------------------------------------------------------------------
-- Maintenance cron: every 5 minutes call the inquiry-maintenance Edge Function
-- (email outbox retries, abandoned-upload sweep, retention purge).
-- The function URL and shared secret are read from Supabase Vault at run time, so
-- nothing secret lives in this migration. Setup is in docs/DEPLOYMENT.md:
--   select vault.create_secret('https://<ref>.supabase.co/functions/v1/inquiry-maintenance', 'maintenance_function_url');
--   select vault.create_secret('<random 32+ chars>', 'maintenance_cron_secret');
-- If either secret is missing the job logs a notice and does nothing.
-- ---------------------------------------------------------------------------
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create or replace function public.invoke_inquiry_maintenance() returns void
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_url text;
  v_secret text;
begin
  select decrypted_secret into v_url from vault.decrypted_secrets where name = 'maintenance_function_url' limit 1;
  select decrypted_secret into v_secret from vault.decrypted_secrets where name = 'maintenance_cron_secret' limit 1;
  if v_url is null or v_secret is null then
    raise notice 'inquiry maintenance not configured (vault secrets missing)';
    return;
  end if;
  perform net.http_post(
    url := v_url,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-maintenance-secret', v_secret),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
end $$;
revoke all on function public.invoke_inquiry_maintenance() from public, anon, authenticated;

select cron.schedule('inquiry-maintenance', '*/5 * * * *', $$select public.invoke_inquiry_maintenance()$$);
