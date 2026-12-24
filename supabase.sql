-- Pohja oikeaa Supabase-toteutusta varten.
-- Tämä tiedosto ei yksinään ota kirjautumista käyttöön.
create table if not exists public.player_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  created_at timestamptz not null default now()
);
alter table public.player_profiles enable row level security;
create policy "Players can read own profile" on public.player_profiles
for select using (auth.uid() = id);
create policy "Players can update own profile" on public.player_profiles
for update using (auth.uid() = id);
