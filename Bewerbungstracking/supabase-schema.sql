-- Bewerbungstracking – Supabase-Datenbank
-- Dieses Skript einmal vollständig im Supabase SQL Editor ausführen.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default 'Nutzer',
  avatar_data text not null default '',
  accent text not null default '#f97316',
  is_admin boolean not null default false,
  is_banned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);

create or replace function public.current_user_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.is_admin from public.profiles p where p.id = auth.uid()),
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'jeremyleungfotos@gmail.com'
  );
$$;

create or replace function public.current_account_active()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select not p.is_banned from public.profiles p where p.id = auth.uid()),
    false
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, is_admin)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'name', ''), split_part(coalesce(new.email, 'Nutzer'), '@', 1)),
    lower(coalesce(new.email, '')) = 'jeremyleungfotos@gmail.com'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.admin_update_user(
  target_user_id uuid,
  new_name text default null,
  new_banned boolean default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.current_user_is_admin() then
    raise exception 'Nur Administratoren dürfen Nutzer bearbeiten.';
  end if;
  if target_user_id = auth.uid() and new_banned is true then
    raise exception 'Das eigene Administratorkonto kann nicht gesperrt werden.';
  end if;
  update public.profiles
  set
    name = coalesce(nullif(trim(new_name), ''), name),
    is_banned = coalesce(new_banned, is_banned),
    updated_at = now()
  where id = target_user_id;
end;
$$;

alter table public.profiles enable row level security;
alter table public.user_state enable row level security;
alter table public.messages enable row level security;

drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
for select to authenticated
using (id = auth.uid() or public.current_user_is_admin());

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles
for insert to authenticated
with check (id = auth.uid());

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles
for update to authenticated
using (id = auth.uid() and public.current_account_active())
with check (id = auth.uid());

drop policy if exists "state_select_own" on public.user_state;
create policy "state_select_own" on public.user_state
for select to authenticated
using (user_id = auth.uid() and public.current_account_active());

drop policy if exists "state_insert_own" on public.user_state;
create policy "state_insert_own" on public.user_state
for insert to authenticated
with check (user_id = auth.uid() and public.current_account_active());

drop policy if exists "state_update_own" on public.user_state;
create policy "state_update_own" on public.user_state
for update to authenticated
using (user_id = auth.uid() and public.current_account_active())
with check (user_id = auth.uid() and public.current_account_active());

drop policy if exists "messages_read_own_or_broadcast" on public.messages;
create policy "messages_read_own_or_broadcast" on public.messages
for select to authenticated
using ((recipient_id is null or recipient_id = auth.uid()) and public.current_account_active());

drop policy if exists "messages_admin_insert" on public.messages;
create policy "messages_admin_insert" on public.messages
for insert to authenticated
with check (sender_id = auth.uid() and public.current_user_is_admin());

grant usage on schema public to authenticated;
grant select, insert on public.profiles to authenticated;
revoke update on public.profiles from authenticated;
grant update (name, avatar_data, accent, updated_at) on public.profiles to authenticated;
grant select, insert, update on public.user_state to authenticated;
grant select, insert on public.messages to authenticated;
grant execute on function public.admin_update_user(uuid, text, boolean) to authenticated;
grant execute on function public.current_user_is_admin() to authenticated;
grant execute on function public.current_account_active() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'bewerbung-files',
  'bewerbung-files',
  false,
  15728640,
  array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','image/jpeg','image/png']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "files_read_own" on storage.objects;
create policy "files_read_own" on storage.objects
for select to authenticated
using (bucket_id = 'bewerbung-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "files_insert_own" on storage.objects;
create policy "files_insert_own" on storage.objects
for insert to authenticated
with check (bucket_id = 'bewerbung-files' and (storage.foldername(name))[1] = auth.uid()::text and public.current_account_active());

drop policy if exists "files_update_own" on storage.objects;
create policy "files_update_own" on storage.objects
for update to authenticated
using (bucket_id = 'bewerbung-files' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'bewerbung-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "files_delete_own" on storage.objects;
create policy "files_delete_own" on storage.objects
for delete to authenticated
using (bucket_id = 'bewerbung-files' and (storage.foldername(name))[1] = auth.uid()::text);

-- Falls Jeremys Konto bereits vor diesem Skript erstellt wurde:
update public.profiles
set is_admin = true
where lower(email) = 'jeremyleungfotos@gmail.com';
