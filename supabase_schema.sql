-- BirthdayMagic Supabase Database & Storage Setup
-- Run this in your Supabase SQL Editor (https://app.supabase.com)

-- 1. Create Projects Table
create table if not exists public.projects (
  id text primary key,
  person_name text not null,
  milestone text,
  message text,
  sender_name text,
  template text default 'cinematic',
  duration int default 30,
  track text default 'celebration',
  photos jsonb default '[]'::jsonb,
  cloud_video_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table public.projects enable row level security;

-- 3. Allow anonymous reads (so surprise links can be viewed by anyone with the link)
create policy "Allow public read access to birthday projects"
  on public.projects for select
  using (true);

-- 4. Allow service role insert/update
create policy "Allow service role full access"
  on public.projects for all
  using (auth.role() = 'service_role');

-- 5. Storage Bucket for Birthday Photos
insert into storage.buckets (id, name, public)
values ('birthday-photos', 'birthday-photos', true)
on conflict (id) do nothing;

-- 6. Storage Bucket Policy (Public read access for photo URLs)
create policy "Public Access to Birthday Photos"
  on storage.objects for select
  using (bucket_id = 'birthday-photos');
