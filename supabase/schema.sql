-- EcoTeam — схема базы данных Supabase
-- Выполните этот файл целиком в Supabase → SQL Editor → New query → Run.
-- Скрипт можно запускать повторно.

-- ============================================================
-- Команды (школа, класс, вуз, компания, махалля...)
-- ============================================================
create table if not exists public.teams (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 80),
  kind        text not null default 'other' check (kind in ('school','university','company','mahalla','other')),
  city        text check (char_length(city) <= 60),
  created_by  uuid references auth.users(id) on delete set null,
  created_at  timestamptz not null default now()
);
create unique index if not exists teams_name_unique on public.teams (lower(name));

-- ============================================================
-- Профили участников
-- ============================================================
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default 'Участник' check (char_length(name) between 1 and 60),
  avatar_url  text,
  team_id     uuid references public.teams(id) on delete set null,
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Email-ы модераторов: при входе через Google профиль с таким email получает is_admin = true.
-- Чтобы добавить ещё одного модератора, допишите его email в список ниже и запустите скрипт снова.
create or replace function public.admin_emails()
returns text[] language sql immutable as $$
  select array['anasxoninoyatov3@gmail.com'];
$$;

-- Профиль создаётся автоматически при регистрации
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, avatar_url, is_admin)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), 'Участник'), 60),
    new.raw_user_meta_data->>'avatar_url',
    lower(coalesce(new.email, '')) = any (public.admin_emails())
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- ============================================================
-- Отправки челленджей (фото-доказательства)
-- ============================================================
create table if not exists public.submissions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  challenge_id  text not null check (char_length(challenge_id) <= 40),
  photo_path    text not null,
  comment       text check (char_length(comment) <= 500),
  status        text not null default 'pending' check (status in ('pending','approved','rejected')),
  points        integer not null default 0 check (points between 0 and 1000),
  reviewed_by   uuid references public.profiles(id) on delete set null,
  reviewed_at   timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists submissions_user_idx on public.submissions (user_id);
create index if not exists submissions_status_idx on public.submissions (status);

-- ============================================================
-- Сообщения с формы «Связаться / Стать партнёром»
-- ============================================================
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 100),
  contact     text not null check (char_length(contact) between 3 and 150),
  message     text check (char_length(message) <= 2000),
  topic       text not null default 'general' check (topic in ('general','sponsor')),
  created_at  timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.teams       enable row level security;
alter table public.profiles    enable row level security;
alter table public.submissions enable row level security;
alter table public.messages    enable row level security;

-- teams: читать могут все, создавать — вошедшие пользователи
drop policy if exists teams_read   on public.teams;
drop policy if exists teams_insert on public.teams;
drop policy if exists teams_admin  on public.teams;
create policy teams_read   on public.teams for select using (true);
create policy teams_insert on public.teams for insert to authenticated with check (created_by = auth.uid());
create policy teams_admin  on public.teams for delete to authenticated using (public.is_admin());

-- profiles: читать могут все; менять можно только своё имя и команду
drop policy if exists profiles_read   on public.profiles;
drop policy if exists profiles_update on public.profiles;
create policy profiles_read   on public.profiles for select using (true);
create policy profiles_update on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated, anon;
grant  update (name, team_id) on public.profiles to authenticated;

-- submissions: свои видит автор, все — модератор; одобренные видны всем
drop policy if exists submissions_read   on public.submissions;
drop policy if exists submissions_insert on public.submissions;
drop policy if exists submissions_review on public.submissions;
create policy submissions_read on public.submissions for select
  using (status = 'approved' or user_id = auth.uid() or public.is_admin());
create policy submissions_insert on public.submissions for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and points = 0 and reviewed_by is null);
create policy submissions_review on public.submissions for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- messages: отправить может кто угодно, читать — только модератор
drop policy if exists messages_insert on public.messages;
drop policy if exists messages_read   on public.messages;
create policy messages_insert on public.messages for insert with check (true);
create policy messages_read   on public.messages for select to authenticated using (public.is_admin());

-- ============================================================
-- Рейтинги и статистика
-- ============================================================
create or replace function public.leaderboard_users(max_rows int default 50)
returns table (id uuid, name text, avatar_url text, team_name text, points bigint, completed bigint)
language sql stable security definer set search_path = public as $$
  select p.id, p.name, p.avatar_url, t.name,
         coalesce(sum(s.points), 0) as points,
         count(s.id) as completed
  from public.profiles p
  join public.submissions s on s.user_id = p.id and s.status = 'approved'
  left join public.teams t on t.id = p.team_id
  group by p.id, t.name
  order by points desc, completed desc
  limit least(max_rows, 200);
$$;

create or replace function public.leaderboard_teams(max_rows int default 50)
returns table (id uuid, name text, kind text, city text, members bigint, points bigint)
language sql stable security definer set search_path = public as $$
  select t.id, t.name, t.kind, t.city,
         count(distinct p.id) as members,
         coalesce(sum(s.points), 0) as points
  from public.teams t
  join public.profiles p on p.team_id = t.id
  left join public.submissions s on s.user_id = p.id and s.status = 'approved'
  group by t.id
  order by points desc, members desc
  limit least(max_rows, 200);
$$;

create or replace function public.platform_stats()
returns table (participants bigint, completed bigint, teams bigint)
language sql stable security definer set search_path = public as $$
  select (select count(distinct user_id) from public.submissions where status = 'approved'),
         (select count(*) from public.submissions where status = 'approved'),
         (select count(*) from public.teams);
$$;

grant execute on function public.leaderboard_users(int), public.leaderboard_teams(int), public.platform_stats() to anon, authenticated;

-- ============================================================
-- Хранилище фото (приватное: видят автор и модератор)
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('proofs', 'proofs', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists proofs_upload on storage.objects;
drop policy if exists proofs_read   on storage.objects;
create policy proofs_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'proofs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy proofs_read on storage.objects for select to authenticated
  using (bucket_id = 'proofs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ============================================================
-- Модераторы из списка admin_emails(), которые уже входили на сайт, получают права сразу
-- ============================================================
update public.profiles set is_admin = true
where id in (select id from auth.users where lower(email) = any (public.admin_emails()));
