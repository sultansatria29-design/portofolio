-- Jalankan SQL ini sekali saja di Supabase -> SQL Editor -> New query -> Run

-- 1. Tabel konten landing page
create table if not exists public.site_settings (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

grant usage on schema public to anon, authenticated;
grant select on table public.site_settings to anon, authenticated;
grant insert, update on table public.site_settings to authenticated;

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings"
  on public.site_settings
  for select
  using (true);

drop policy if exists "Authenticated insert site_settings" on public.site_settings;
create policy "Authenticated insert site_settings"
  on public.site_settings
  for insert
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated update site_settings" on public.site_settings;
create policy "Authenticated update site_settings"
  on public.site_settings
  for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 2. Bucket Storage untuk upload foto (Hero, About, Portofolio, Partner, Testimoni, Artikel)
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read portfolio-media" on storage.objects;
create policy "Public read portfolio-media"
  on storage.objects
  for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated upload portfolio-media" on storage.objects;
create policy "Authenticated upload portfolio-media"
  on storage.objects
  for insert
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

drop policy if exists "Authenticated update portfolio-media" on storage.objects;
create policy "Authenticated update portfolio-media"
  on storage.objects
  for update
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated')
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

drop policy if exists "Authenticated delete portfolio-media" on storage.objects;
create policy "Authenticated delete portfolio-media"
  on storage.objects
  for delete
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');
