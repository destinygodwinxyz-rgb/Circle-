-- Run this once in Supabase → SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.files (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  category text not null default 'Other',
  original_name text not null,
  storage_path text not null unique,
  mime_type text not null default 'application/octet-stream',
  size bigint not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.files enable row level security;

-- No anon policies are created. The app uses the service-role key only on the server.
-- Keep SUPABASE_SERVICE_ROLE_KEY private; never add it to a NEXT_PUBLIC_ variable.

insert into storage.buckets (id, name, public, file_size_limit)
values ('circle-files', 'circle-files', 4194304)
on conflict (id) do update set public = false, file_size_limit = 4194304;
