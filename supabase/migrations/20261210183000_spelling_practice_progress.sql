-- Private spelling-game progress. Every read/write goes through authenticated server API checks.
create table if not exists public.spelling_practice_sessions (
 id uuid primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check (level in ('beginner','easy','medium','advanced')),
 word_ids text[] not null check (cardinality(word_ids)=15),
 score integer check (score is null or score between 0 and 15),
 total integer check (total is null or total=15),
 started_at timestamptz not null default now(),
 completed_at timestamptz,
 constraint spelling_session_completion_check check (
  (completed_at is null and score is null and total is null) or
  (completed_at is not null and score is not null and total=15)
 ),
 constraint spelling_session_id_user_uq unique (id,user_id)
);
create index if not exists spelling_practice_sessions_user_level_idx
 on public.spelling_practice_sessions(user_id,level,started_at desc);
create table if not exists public.spelling_practice_attempts (
 id uuid primary key,
 session_id uuid not null,
 user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check (level in ('beginner','easy','medium','advanced')),
 word_id text not null check (word_id ~ '^[a-záéíóúüñ]{1,48}$'),
 swedish text,
 is_correct boolean not null,
 answered_at timestamptz not null default now(),
 constraint spelling_attempt_session_owner_fk foreign key(session_id,user_id)
  references public.spelling_practice_sessions(id,user_id) on delete cascade,
 constraint spelling_attempt_unique_word_per_session unique(session_id,word_id)
);
create index if not exists spelling_practice_attempts_user_level_idx
 on public.spelling_practice_attempts(user_id,level,answered_at desc);
create index if not exists spelling_practice_attempts_session_idx
 on public.spelling_practice_attempts(session_id,word_id);
alter table public.spelling_practice_sessions enable row level security;
alter table public.spelling_practice_attempts enable row level security;
revoke all on public.spelling_practice_sessions,public.spelling_practice_attempts from anon,authenticated;
grant all on public.spelling_practice_sessions,public.spelling_practice_attempts to service_role;
