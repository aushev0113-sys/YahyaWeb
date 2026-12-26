-- Яхья · Сообщество — база для Supabase
-- Как применить: Supabase Dashboard → SQL Editor → New query → вставить весь файл → Run.
-- Файл можно запускать повторно: таблицы сохраняются, политики и функции обновляются.

create extension if not exists pgcrypto;

-- ─── Таблицы ────────────────────────────────────────────────────────────────

create table if not exists public.social_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nick text not null check (char_length(nick) between 1 and 24 and nick = btrim(nick) and nick !~ '\s'),
  name text not null default '' check (char_length(name) <= 60),
  gender text not null check (gender in ('m', 'f')),
  bio text not null default '' check (char_length(bio) <= 400),
  city text not null default '' check (char_length(city) <= 60),
  avatar_url text,
  visibility text not null default 'all' check (visibility in ('all', 'men', 'women', 'followers')),
  dm_policy text not null default 'all' check (dm_policy in ('all', 'same', 'followers', 'none')),
  is_admin boolean not null default false,
  is_moderator boolean not null default false,
  is_private boolean not null default false,
  created_at timestamptz not null default now()
);

-- Обновление уже созданной таблицы: ник от 1 символа, роли и закрытый профиль.
alter table public.social_profiles add column if not exists is_admin boolean not null default false;
alter table public.social_profiles add column if not exists is_moderator boolean not null default false;
alter table public.social_profiles add column if not exists is_private boolean not null default false;
alter table public.social_profiles drop constraint if exists social_profiles_nick_check;
alter table public.social_profiles add constraint social_profiles_nick_check
  check (char_length(nick) between 1 and 24 and nick = btrim(nick) and nick !~ '\s');

create unique index if not exists social_profiles_nick_key on public.social_profiles (lower(nick));

create table if not exists public.social_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.social_profiles(id) on delete cascade,
  text text not null default '' check (char_length(text) <= 4000),
  image_url text,
  video_url text,
  repost_of uuid references public.social_posts(id) on delete cascade,
  repost_author_id uuid references public.social_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint social_posts_content_check check (char_length(text) > 0 or image_url is not null or video_url is not null or repost_of is not null)
);

-- Обновление уже созданной таблицы: репосты чужих записей и видео.
alter table public.social_posts add column if not exists repost_of uuid references public.social_posts(id) on delete cascade;
alter table public.social_posts add column if not exists repost_author_id uuid references public.social_profiles(id) on delete set null;
alter table public.social_posts add column if not exists video_url text;
alter table public.social_posts drop constraint if exists social_posts_check;
alter table public.social_posts drop constraint if exists social_posts_content_check;
alter table public.social_posts add constraint social_posts_content_check
  check (char_length(text) > 0 or image_url is not null or video_url is not null or repost_of is not null);

create index if not exists social_posts_created_idx on public.social_posts (created_at desc);
create index if not exists social_posts_author_idx on public.social_posts (author_id, created_at desc);
create index if not exists social_posts_repost_idx on public.social_posts (repost_of) where repost_of is not null;
create unique index if not exists social_posts_repost_unique on public.social_posts (author_id, repost_of) where repost_of is not null;

create table if not exists public.social_likes (
  post_id uuid not null references public.social_posts(id) on delete cascade,
  user_id uuid not null references public.social_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.social_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.social_posts(id) on delete cascade,
  author_id uuid not null references public.social_profiles(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists social_comments_post_idx on public.social_comments (post_id, created_at);

create table if not exists public.social_follows (
  follower_id uuid not null references public.social_profiles(id) on delete cascade,
  following_id uuid not null references public.social_profiles(id) on delete cascade,
  status text not null default 'accepted' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

-- Обновление уже созданной таблицы: заявки на подписку для закрытых профилей.
alter table public.social_follows add column if not exists status text not null default 'accepted';
alter table public.social_follows drop constraint if exists social_follows_status_check;
alter table public.social_follows add constraint social_follows_status_check check (status in ('pending', 'accepted'));

create table if not exists public.social_blocks (
  blocker_id uuid not null references public.social_profiles(id) on delete cascade,
  blocked_id uuid not null references public.social_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

create table if not exists public.social_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.social_profiles(id) on delete cascade,
  target_kind text not null check (target_kind in ('post', 'comment', 'profile', 'message')),
  target_id uuid not null,
  reason text not null default '' check (char_length(reason) <= 1000),
  created_at timestamptz not null default now()
);
create index if not exists social_reports_created_idx on public.social_reports (created_at desc);

create table if not exists public.social_conversations (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references public.social_profiles(id) on delete cascade,
  user_b uuid not null references public.social_profiles(id) on delete cascade,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_a, user_b),
  check (user_a < user_b)
);
create index if not exists social_conversations_a_idx on public.social_conversations (user_a, last_message_at desc);
create index if not exists social_conversations_b_idx on public.social_conversations (user_b, last_message_at desc);

create table if not exists public.social_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.social_conversations(id) on delete cascade,
  sender_id uuid not null references public.social_profiles(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 4000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index if not exists social_messages_conv_idx on public.social_messages (conversation_id, created_at);

-- ─── Функции проверки доступа ───────────────────────────────────────────────

create or replace function public.social_blocked(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_blocks
    where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)
  );
$$;

create or replace function public.social_blocked_by(blocker uuid, blocked uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_blocks
    where blocker_id = blocker and blocked_id = blocked
  );
$$;

create or replace function public.social_follows(follower uuid, following uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_follows
    where follower_id = follower and following_id = following and status = 'accepted'
  );
$$;

create or replace function public.social_is_private(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_private from public.social_profiles where id = uid), false);
$$;

create or replace function public.social_follow_counts(user_id uuid)
returns table(followers_count bigint, following_count bigint)
language sql stable security definer set search_path = public as $$
  select
    (select count(*) from public.social_follows f where f.following_id = user_id and f.status = 'accepted'),
    (select count(*) from public.social_follows f where f.follower_id = user_id and f.status = 'accepted');
$$;

create or replace function public.social_gender(uid uuid) returns text
language sql stable security definer set search_path = public as $$
  select gender from public.social_profiles where id = uid;
$$;

create or replace function public.social_is_admin(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.social_profiles where id = uid), false);
$$;

create or replace function public.social_is_moderator(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_moderator from public.social_profiles where id = uid), false);
$$;

create or replace function public.social_is_staff(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select (is_admin or is_moderator) from public.social_profiles where id = uid), false);
$$;

-- Видит ли viewer записи автора author (с учётом настроек видимости и блокировок).
create or replace function public.social_can_view_author(viewer uuid, author uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_profiles p
    where p.id = author
      and (
        p.id = viewer
        or public.social_is_staff(viewer)
        or (
          viewer is not null
          and not public.social_blocked(viewer, author)
          and (not p.is_private or public.social_follows(viewer, author))
          and (
            p.visibility = 'all'
            or (p.visibility = 'men' and public.social_gender(viewer) = 'm')
            or (p.visibility = 'women' and public.social_gender(viewer) = 'f')
            or (p.visibility = 'followers' and public.social_follows(viewer, author))
          )
        )
      )
  );
$$;

create or replace function public.social_can_view_post(post uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_posts p
    where p.id = post
      and public.social_can_view_author(auth.uid(), p.author_id)
  );
$$;

create or replace function public.social_post_author_id(post uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select author_id from public.social_posts where id = post;
$$;

-- Может ли sender написать recipient первым (или продолжить переписку).
create or replace function public.social_can_dm(sender uuid, recipient uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_profiles p
    where p.id = recipient
      and sender is not null
      and sender <> recipient
      and not public.social_blocked(sender, recipient)
      and (
        p.dm_policy = 'all'
        or (p.dm_policy = 'same' and p.gender = public.social_gender(sender))
        or (p.dm_policy = 'followers' and public.social_follows(sender, recipient))
      )
  );
$$;

create or replace function public.social_in_conversation(conv uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_conversations c
    where c.id = conv and (c.user_a = auth.uid() or c.user_b = auth.uid())
  );
$$;

create or replace function public.social_can_message(conv uuid, sender uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_conversations c
    where c.id = conv
      and (c.user_a = sender or c.user_b = sender)
      and public.social_can_dm(sender, case when c.user_a = sender then c.user_b else c.user_a end)
  );
$$;

create or replace function public.social_nick_taken(nick_to_check text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.social_profiles
    where lower(nick) = lower(btrim(coalesce(nick_to_check, '')))
  );
$$;

create or replace function public.social_delete_me() returns void
language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;

-- ─── Триггеры ───────────────────────────────────────────────────────────────

-- Профиль создаётся сразу при регистрации из данных анкеты (метаданных пользователя).
-- Первый зарегистрированный аккаунт становится администратором.
create or replace function public.social_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_nick text;
  v_gender text;
  v_admin boolean;
begin
  v_nick := btrim(coalesce(new.raw_user_meta_data ->> 'nick', ''));
  if v_nick = '' then
    v_nick := 'user_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  v_gender := coalesce(new.raw_user_meta_data ->> 'gender', '');
  if v_gender not in ('m', 'f') then
    v_gender := 'm';
  end if;
  v_admin := not exists (select 1 from public.social_profiles);
  insert into public.social_profiles (id, nick, name, gender, is_admin)
  values (
    new.id,
    v_nick,
    left(coalesce(new.raw_user_meta_data ->> 'name', ''), 60),
    v_gender,
    v_admin
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists social_on_auth_user on auth.users;
create trigger social_on_auth_user
after insert on auth.users
for each row execute function public.social_handle_new_user();

-- Пол после регистрации не меняется.
create or replace function public.social_profiles_guard() returns trigger
language plpgsql as $$
begin
  if new.gender is distinct from old.gender then
    raise exception 'Пол нельзя изменить после регистрации';
  end if;
  if new.id is distinct from old.id then
    raise exception 'Нельзя изменить id профиля';
  end if;
  return new;
end;
$$;
drop trigger if exists social_profiles_guard on public.social_profiles;
create trigger social_profiles_guard
before update on public.social_profiles
for each row execute function public.social_profiles_guard();

-- В сообщении меняется только отметка о прочтении.
create or replace function public.social_messages_guard() returns trigger
language plpgsql as $$
begin
  if new.sender_id is distinct from old.sender_id
     or new.conversation_id is distinct from old.conversation_id
     or new.text is distinct from old.text
     or new.created_at is distinct from old.created_at then
    raise exception 'Можно изменить только отметку о прочтении';
  end if;
  return new;
end;
$$;
drop trigger if exists social_messages_guard on public.social_messages;
create trigger social_messages_guard
before update on public.social_messages
for each row execute function public.social_messages_guard();

create or replace function public.social_touch_conversation() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.social_conversations
     set last_message_at = new.created_at
   where id = new.conversation_id;
  return new;
end;
$$;
drop trigger if exists social_touch_conversation on public.social_messages;
create trigger social_touch_conversation
after insert on public.social_messages
for each row execute function public.social_touch_conversation();

-- ─── Доступ к строкам (RLS) ─────────────────────────────────────────────────

alter table public.social_profiles enable row level security;
alter table public.social_posts enable row level security;
alter table public.social_likes enable row level security;
alter table public.social_comments enable row level security;
alter table public.social_follows enable row level security;
alter table public.social_blocks enable row level security;
alter table public.social_reports enable row level security;
alter table public.social_conversations enable row level security;
alter table public.social_messages enable row level security;

-- Профили: видны всем вошедшим; тот, кого вы заблокировали, вас уже не видит.
drop policy if exists social_profiles_select on public.social_profiles;
create policy social_profiles_select on public.social_profiles
  for select to authenticated
  using (auth.uid() = id or public.social_is_staff(auth.uid()) or not public.social_blocked_by(id, auth.uid()));

drop policy if exists social_profiles_insert on public.social_profiles;
create policy social_profiles_insert on public.social_profiles
  for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists social_profiles_update on public.social_profiles;
create policy social_profiles_update on public.social_profiles
  for update to authenticated
  using (auth.uid() = id or public.social_is_admin(auth.uid()))
  with check (auth.uid() = id or public.social_is_admin(auth.uid()));

-- Записи: видны по настройке видимости автора.
drop policy if exists social_posts_select on public.social_posts;
create policy social_posts_select on public.social_posts
  for select to authenticated
  using (public.social_can_view_author(auth.uid(), author_id));

drop policy if exists social_posts_insert on public.social_posts;
create policy social_posts_insert on public.social_posts
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and (repost_of is null or public.social_can_view_post(repost_of))
  );

drop policy if exists social_posts_update on public.social_posts;
create policy social_posts_update on public.social_posts
  for update to authenticated
  using (author_id = auth.uid())
  with check (
    author_id = auth.uid()
    and (repost_of is null or public.social_can_view_post(repost_of))
  );

drop policy if exists social_posts_delete on public.social_posts;
create policy social_posts_delete on public.social_posts
  for delete to authenticated
  using (author_id = auth.uid() or public.social_is_staff(auth.uid()));

-- Лайки
drop policy if exists social_likes_select on public.social_likes;
create policy social_likes_select on public.social_likes
  for select to authenticated
  using (public.social_can_view_post(post_id));

drop policy if exists social_likes_insert on public.social_likes;
create policy social_likes_insert on public.social_likes
  for insert to authenticated
  with check (user_id = auth.uid() and public.social_can_view_post(post_id));

drop policy if exists social_likes_delete on public.social_likes;
create policy social_likes_delete on public.social_likes
  for delete to authenticated
  using (user_id = auth.uid() or public.social_is_staff(auth.uid()));

-- Комментарии
drop policy if exists social_comments_select on public.social_comments;
create policy social_comments_select on public.social_comments
  for select to authenticated
  using (public.social_can_view_post(post_id));

drop policy if exists social_comments_insert on public.social_comments;
create policy social_comments_insert on public.social_comments
  for insert to authenticated
  with check (author_id = auth.uid() and public.social_can_view_post(post_id));

drop policy if exists social_comments_delete on public.social_comments;
create policy social_comments_delete on public.social_comments
  for delete to authenticated
  using (author_id = auth.uid() or public.social_post_author_id(post_id) = auth.uid() or public.social_is_staff(auth.uid()));

-- Подписки
drop policy if exists social_follows_select on public.social_follows;
create policy social_follows_select on public.social_follows
  for select to authenticated
  using (follower_id = auth.uid() or following_id = auth.uid());

drop policy if exists social_follows_insert on public.social_follows;
create policy social_follows_insert on public.social_follows
  for insert to authenticated
  with check (
    follower_id = auth.uid()
    and not public.social_blocked(follower_id, following_id)
    and status = case when public.social_is_private(following_id) then 'pending' else 'accepted' end
  );

drop policy if exists social_follows_update on public.social_follows;
create policy social_follows_update on public.social_follows
  for update to authenticated
  using (following_id = auth.uid())
  with check (following_id = auth.uid() and status = 'accepted');

drop policy if exists social_follows_delete on public.social_follows;
create policy social_follows_delete on public.social_follows
  for delete to authenticated
  using (follower_id = auth.uid() or following_id = auth.uid());

-- Блокировки
drop policy if exists social_blocks_select on public.social_blocks;
create policy social_blocks_select on public.social_blocks
  for select to authenticated
  using (blocker_id = auth.uid() or blocked_id = auth.uid());

drop policy if exists social_blocks_insert on public.social_blocks;
create policy social_blocks_insert on public.social_blocks
  for insert to authenticated
  with check (blocker_id = auth.uid() and blocker_id <> blocked_id);

drop policy if exists social_blocks_delete on public.social_blocks;
create policy social_blocks_delete on public.social_blocks
  for delete to authenticated
  using (blocker_id = auth.uid());

-- Жалобы
drop policy if exists social_reports_insert on public.social_reports;
create policy social_reports_insert on public.social_reports
  for insert to authenticated
  with check (reporter_id = auth.uid());

drop policy if exists social_reports_select on public.social_reports;
create policy social_reports_select on public.social_reports
  for select to authenticated
  using (reporter_id = auth.uid() or public.social_is_staff(auth.uid()));

drop policy if exists social_reports_delete on public.social_reports;
create policy social_reports_delete on public.social_reports
  for delete to authenticated
  using (reporter_id = auth.uid() or public.social_is_staff(auth.uid()));

-- Переписки
drop policy if exists social_conversations_select on public.social_conversations;
create policy social_conversations_select on public.social_conversations
  for select to authenticated
  using (user_a = auth.uid() or user_b = auth.uid());

drop policy if exists social_conversations_insert on public.social_conversations;
create policy social_conversations_insert on public.social_conversations
  for insert to authenticated
  with check (
    (user_a = auth.uid() or user_b = auth.uid())
    and public.social_can_dm(auth.uid(), case when user_a = auth.uid() then user_b else user_a end)
  );

drop policy if exists social_conversations_update on public.social_conversations;
create policy social_conversations_update on public.social_conversations
  for update to authenticated
  using (user_a = auth.uid() or user_b = auth.uid())
  with check (user_a = auth.uid() or user_b = auth.uid());

-- Сообщения
drop policy if exists social_messages_select on public.social_messages;
create policy social_messages_select on public.social_messages
  for select to authenticated
  using (public.social_in_conversation(conversation_id));

drop policy if exists social_messages_insert on public.social_messages;
create policy social_messages_insert on public.social_messages
  for insert to authenticated
  with check (sender_id = auth.uid() and public.social_can_message(conversation_id, auth.uid()));

drop policy if exists social_messages_update on public.social_messages;
create policy social_messages_update on public.social_messages
  for update to authenticated
  using (public.social_in_conversation(conversation_id))
  with check (public.social_in_conversation(conversation_id));

drop policy if exists social_messages_delete on public.social_messages;
create policy social_messages_delete on public.social_messages
  for delete to authenticated
  using (sender_id = auth.uid());

-- ─── Права на функции ───────────────────────────────────────────────────────

revoke all on function public.social_blocked(uuid, uuid) from public;
revoke all on function public.social_blocked_by(uuid, uuid) from public;
revoke all on function public.social_follows(uuid, uuid) from public;
revoke all on function public.social_is_private(uuid) from public;
revoke all on function public.social_follow_counts(uuid) from public;
revoke all on function public.social_gender(uuid) from public;
revoke all on function public.social_is_admin(uuid) from public;
revoke all on function public.social_is_moderator(uuid) from public;
revoke all on function public.social_is_staff(uuid) from public;
revoke all on function public.social_can_view_author(uuid, uuid) from public;
revoke all on function public.social_can_view_post(uuid) from public;
revoke all on function public.social_post_author_id(uuid) from public;
revoke all on function public.social_can_dm(uuid, uuid) from public;
revoke all on function public.social_in_conversation(uuid) from public;
revoke all on function public.social_can_message(uuid, uuid) from public;
revoke all on function public.social_delete_me() from public;

grant execute on function public.social_blocked(uuid, uuid) to authenticated;
grant execute on function public.social_blocked_by(uuid, uuid) to authenticated;
grant execute on function public.social_follows(uuid, uuid) to authenticated;
grant execute on function public.social_is_private(uuid) to authenticated;
grant execute on function public.social_follow_counts(uuid) to authenticated;
grant execute on function public.social_gender(uuid) to authenticated;
grant execute on function public.social_is_admin(uuid) to authenticated;
grant execute on function public.social_is_moderator(uuid) to authenticated;
grant execute on function public.social_is_staff(uuid) to authenticated;
grant execute on function public.social_can_view_author(uuid, uuid) to authenticated;
grant execute on function public.social_can_view_post(uuid) to authenticated;
grant execute on function public.social_post_author_id(uuid) to authenticated;
grant execute on function public.social_can_dm(uuid, uuid) to authenticated;
grant execute on function public.social_in_conversation(uuid) to authenticated;
grant execute on function public.social_can_message(uuid, uuid) to authenticated;
grant execute on function public.social_delete_me() to authenticated;
grant execute on function public.social_nick_taken(text) to anon, authenticated;

-- ─── Хранилище фотографий ───────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('social', 'social', true)
on conflict (id) do update set public = true;

drop policy if exists social_media_read on storage.objects;
create policy social_media_read on storage.objects
  for select using (bucket_id = 'social');

drop policy if exists social_media_insert on storage.objects;
create policy social_media_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'social' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists social_media_delete on storage.objects;
create policy social_media_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'social' and (storage.foldername(name))[1] = auth.uid()::text);

-- Обновить кэш схемы PostgREST, чтобы новые таблицы сразу стали доступны через API.
notify pgrst, 'reload schema';
