-- Guides: practical articles for newcomers, written and published by staff in /precious.
-- Run after schema.sql, admin.sql and platform.sql. Safe to run again.

create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  lang text not null default 'en' check (lang in ('en', 'lt')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title text not null check (char_length(title) between 5 and 120),
  summary text not null check (char_length(summary) between 20 and 300),
  body text not null check (char_length(body) between 50 and 50000),
  -- The Mallick page the guide points readers to at the end.
  cta text not null check (cta in (
    'short-term-accommodation', 'long-term-accommodation', 'currency-exchange',
    'hall-rentals', 'buying-selling', 'import-export', 'marketplace', 'services', 'contact'
  )),
  cover_path text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  last_checked date not null default current_date,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lang, slug)
);

create index if not exists guides_published_idx on public.guides (lang, status, published_at desc);

create or replace function public.guides_touch()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end $$;

drop trigger if exists guides_touch_trg on public.guides;
create trigger guides_touch_trg
  before insert or update on public.guides
  for each row execute function public.guides_touch();

alter table public.guides enable row level security;

drop policy if exists "guides read published" on public.guides;
create policy "guides read published" on public.guides
  for select to anon, authenticated using (status = 'published');

drop policy if exists "guides staff all" on public.guides;
create policy "guides staff all" on public.guides
  for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Cover photos: public to read, only staff can upload or remove.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('guide-media', 'guide-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "guide media staff upload" on storage.objects;
create policy "guide media staff upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'guide-media' and public.is_staff());

drop policy if exists "guide media staff delete" on storage.objects;
create policy "guide media staff delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'guide-media' and public.is_staff());
