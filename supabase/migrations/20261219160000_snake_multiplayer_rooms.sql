-- Snake Español: private rooms and lobby membership (stage 1).
create table if not exists public.snake_rooms (
  id uuid primary key default gen_random_uuid(),
  code varchar(6) not null unique,
  host_user_id uuid not null references public.profiles(id) on delete cascade,
  level text not null default 'beginner' check (level in ('beginner','easy','medium','advanced')),
  status text not null default 'waiting' check (status in ('waiting','playing','finished')),
  max_players integer not null default 4 check (max_players between 2 and 4),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '45 minutes')
);
create index if not exists snake_rooms_status_expiry_idx on public.snake_rooms(status, expires_at);

create table if not exists public.snake_room_players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.snake_rooms(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  nickname varchar(30) not null,
  joined_at timestamptz not null default now(),
  unique(room_id, user_id)
);
create index if not exists snake_room_players_user_idx on public.snake_room_players(user_id);

alter table public.snake_rooms enable row level security;
alter table public.snake_room_players enable row level security;
revoke all on public.snake_rooms, public.snake_room_players from anon, authenticated;
grant all on public.snake_rooms, public.snake_room_players to service_role;

create or replace function public.join_snake_room(p_code text, p_user_id uuid, p_nickname text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_room public.snake_rooms%rowtype;
  v_count integer;
begin
  select * into v_room
  from public.snake_rooms
  where code = upper(trim(p_code))
  for update;

  if not found then raise exception 'Rummet hittades inte. Kontrollera koden.'; end if;
  if v_room.status <> 'waiting' or v_room.expires_at <= now() then
    raise exception 'Rummet är inte längre öppet.';
  end if;

  if exists (
    select 1 from public.snake_room_players
    where room_id = v_room.id and user_id = p_user_id
  ) then
    return v_room.id;
  end if;

  select count(*) into v_count
  from public.snake_room_players where room_id = v_room.id;
  if v_count >= v_room.max_players then raise exception 'Rummet är fullt.'; end if;

  insert into public.snake_room_players(room_id, user_id, nickname)
  values (v_room.id, p_user_id, left(trim(p_nickname), 30));
  return v_room.id;
end;
$$;

revoke all on function public.join_snake_room(text, uuid, text) from public, anon, authenticated;
grant execute on function public.join_snake_room(text, uuid, text) to service_role;
