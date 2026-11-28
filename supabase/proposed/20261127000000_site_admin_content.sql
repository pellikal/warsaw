-- =============================================================================
-- PROPOSED — NOT APPLIED. For review before any Supabase project is configured.
--
-- Website administration content model (brief §10): secure admin login, editable
-- business information, page copy, service descriptions, approved photography and
-- basic SEO fields. This file lives in supabase/proposed/ (not supabase/migrations/)
-- so `supabase db push` and the deploy workflow cannot apply it by accident.
-- To adopt it: review, move it into supabase/migrations/, then push to a NON-production
-- project first.
--
-- Design:
-- - The public website stays a static export. Content is read at BUILD time with the
--   anon key (published rows only) and falls back to the values bundled in the repo
--   when Supabase is not configured, so the site never depends on Supabase being up.
-- - Admins sign in with Supabase Auth. Membership is a row in site_admins, added by
--   the project owner in the SQL editor; there is no self-registration path.
-- - Every table has RLS. anon may read only published content; only admins may write.
--   The service-role key is never needed by the browser.
-- - Nothing here stores customer inquiries (those go to Formspree, brief §9).
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Admin membership
-- ---------------------------------------------------------------------------
create table public.site_admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      text not null unique check (email = lower(email)),
  created_at timestamptz not null default now()
);
comment on table public.site_admins is 'Users allowed to edit website content. Insert rows manually (owner only).';

create or replace function public.is_site_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.site_admins where user_id = auth.uid());
$$;
revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Shared trigger: updated_at + who changed it
-- ---------------------------------------------------------------------------
create or replace function public.touch_content_row() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Business information (one row per key: phone, hours, email, service_areas, …)
-- ---------------------------------------------------------------------------
create table public.site_settings (
  key         text primary key check (key ~ '^[a-z][a-z0-9_]{1,63}$'),
  value       jsonb not null,
  published   boolean not null default false,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users(id)
);
comment on table public.site_settings is 'Business information shown site-wide. Mirrors src/content/site.ts business{}.';

-- ---------------------------------------------------------------------------
-- Page copy and service descriptions, addressed by page path + section key
-- ---------------------------------------------------------------------------
create table public.page_content (
  id          bigint generated always as identity primary key,
  page_path   text not null check (page_path ~ '^/([a-z0-9-]+/)*$'),
  section_key text not null check (section_key ~ '^[a-z][a-z0-9_.-]{1,63}$'),
  content     jsonb not null,
  published   boolean not null default false,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users(id),
  unique (page_path, section_key)
);

-- ---------------------------------------------------------------------------
-- Approved photography. Files live in the public "site-media" bucket below.
-- provenance mirrors src/content/images.ts; only approved rows are published.
-- ---------------------------------------------------------------------------
create table public.media_assets (
  id            uuid primary key default gen_random_uuid(),
  slot          text not null check (slot ~ '^[a-z0-9-]{2,64}$'),   -- e.g. home-hero-historic
  storage_path  text not null unique,
  alt_text      text not null check (char_length(alt_text) between 10 and 300),
  provenance    text not null check (provenance in ('project', 'manufacturer', 'illustrative')),
  credit        text,
  permission_note text,            -- who granted permission and when (manufacturer/project photos)
  width         integer check (width > 0),
  height        integer check (height > 0),
  approved      boolean not null default false,
  published     boolean not null default false check (not published or approved),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index media_assets_slot_idx on public.media_assets (slot) where published;

-- ---------------------------------------------------------------------------
-- Basic SEO overrides per page
-- ---------------------------------------------------------------------------
create table public.seo_entries (
  page_path    text primary key check (page_path ~ '^/([a-z0-9-]+/)*$'),
  title        text check (char_length(title) between 10 and 70),
  description  text check (char_length(description) between 50 and 170),
  og_image_path text,
  published    boolean not null default false,
  updated_at   timestamptz not null default now(),
  updated_by   uuid references auth.users(id)
);

create trigger site_settings_touch before insert or update on public.site_settings for each row execute function public.touch_content_row();
create trigger page_content_touch  before insert or update on public.page_content  for each row execute function public.touch_content_row();
create trigger media_assets_touch  before insert or update on public.media_assets  for each row execute function public.touch_content_row();
create trigger seo_entries_touch   before insert or update on public.seo_entries   for each row execute function public.touch_content_row();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.site_admins   enable row level security;
alter table public.site_settings enable row level security;
alter table public.page_content  enable row level security;
alter table public.media_assets  enable row level security;
alter table public.seo_entries   enable row level security;

-- Public (build-time) reads: published rows only.
create policy "published settings are public"  on public.site_settings for select to anon, authenticated using (published);
create policy "published content is public"    on public.page_content  for select to anon, authenticated using (published);
create policy "published media is public"      on public.media_assets  for select to anon, authenticated using (published);
create policy "published seo is public"        on public.seo_entries   for select to anon, authenticated using (published);

-- Admins: read everything (including drafts) and write.
create policy "admins read all settings" on public.site_settings for select to authenticated using (public.is_site_admin());
create policy "admins read all content"  on public.page_content  for select to authenticated using (public.is_site_admin());
create policy "admins read all media"    on public.media_assets  for select to authenticated using (public.is_site_admin());
create policy "admins read all seo"      on public.seo_entries   for select to authenticated using (public.is_site_admin());

create policy "admins write settings" on public.site_settings for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "admins write content"  on public.page_content  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "admins write media"    on public.media_assets  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "admins write seo"      on public.seo_entries   for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- Admin list: an admin may see only their own membership row; nobody writes it through the API.
create policy "admins see own membership" on public.site_admins for select to authenticated using (user_id = auth.uid());
revoke insert, update, delete on public.site_admins from anon, authenticated;

-- anon never writes anything.
revoke insert, update, delete on public.site_settings, public.page_content, public.media_assets, public.seo_entries from anon;

-- ---------------------------------------------------------------------------
-- Storage: approved website photography (public read, admin write)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 15728640, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "admins upload site media" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-media' and public.is_site_admin());
create policy "admins update site media" on storage.objects for update to authenticated
  using (bucket_id = 'site-media' and public.is_site_admin()) with check (bucket_id = 'site-media' and public.is_site_admin());
create policy "admins delete site media" on storage.objects for delete to authenticated
  using (bucket_id = 'site-media' and public.is_site_admin());
-- Public read comes from the bucket being public; no select policy is needed for anon.
