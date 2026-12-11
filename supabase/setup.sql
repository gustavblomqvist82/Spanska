-- Hola! Step 1. Kör hela filen i Supabase SQL Editor.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 username text not null,
 nickname text not null,
 role text not null check (role in ('parent','child')),
 parent_id uuid references public.profiles(id) on delete cascade,
 consent_at timestamptz,
 consent_version text,
 created_at timestamptz not null default now(),
 constraint child_parent_check check ((role='parent' and parent_id is null) or (role='child' and parent_id is not null))
);
create unique index if not exists profiles_username_lower_uq on public.profiles (lower(username));
create table if not exists public.quiz_results (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 score integer not null check(score>=0),
 total integer not null check(total>0 and score<=total),
 created_at timestamptz not null default now()
);
-- Highscore-raderna hanteras av servern och visas i topplistor för alla inloggade spelare.
create table if not exists public.game_highscores (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 game text not null check (game in ('quiz','worm','sentence','spelling')),
 score integer not null check (score>=0 and score<=10000),
 total integer,
 created_at timestamptz not null default now(),
 constraint game_highscores_total_check check (
   (game='worm' and total is null) or
   (game='quiz' and total=15 and score<=total) or
   (game='sentence' and total>0 and score<=total) or
   (game='spelling' and total=15 and score<=total)
 )
);
create index if not exists game_highscores_game_user_score_idx
 on public.game_highscores (game,user_id,score desc,created_at asc);
alter table public.game_highscores enable row level security;
revoke all on public.game_highscores from anon,authenticated;
grant all on public.game_highscores to service_role;

create table if not exists public.quiz_sessions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 questions jsonb not null,
 question_index integer not null default 0,
 score integer not null default 0,
 created_at timestamptz not null default now(),
 completed_at timestamptz
);
alter table public.profiles enable row level security;
alter table public.quiz_results enable row level security;
alter table public.game_highscores enable row level security;
alter table public.quiz_sessions enable row level security;
drop policy if exists "profile self or parent reads family" on public.profiles;
create policy "profile self or parent reads family" on public.profiles for select to authenticated using (id=(select auth.uid()) or parent_id=(select auth.uid()));
drop policy if exists "child reads own results parent reads family" on public.quiz_results;
create policy "child reads own results parent reads family" on public.quiz_results for select to authenticated using (user_id=(select auth.uid()) or exists(select 1 from public.profiles c where c.id=public.quiz_results.user_id and c.parent_id=(select auth.uid())));
grant select on public.profiles,public.quiz_results to authenticated;
-- Quiz-session rows are private server data and have no client policies.
revoke all on public.quiz_sessions from anon,authenticated;
revoke insert,update,delete on public.profiles,public.quiz_results from anon,authenticated;
revoke all on public.game_highscores from anon,authenticated;
grant all on public.profiles,public.quiz_results,public.quiz_sessions,public.game_highscores to service_role;

-- Privat övningshistorik. Läsning och skrivning sker endast via API-servern.
create table if not exists public.sentence_practice_sessions (
 id uuid primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check (level in ('beginner','easy','medium','advanced')),
 sentence_ids text[] not null check (cardinality(sentence_ids)>0),
 score integer check (score is null or score>=0),
 total integer check (total is null or total>0),
 started_at timestamptz not null default now(),
 completed_at timestamptz,
 constraint sentence_session_completion_check check (
  (completed_at is null and score is null and total is null) or
  (completed_at is not null and score is not null and total is not null and score<=total and total=cardinality(sentence_ids))
 ),
 constraint sentence_session_id_user_uq unique (id,user_id)
);
create index if not exists sentence_practice_sessions_user_level_idx on public.sentence_practice_sessions(user_id,level,started_at desc);
create table if not exists public.sentence_practice_attempts (
 id uuid primary key,
 session_id uuid not null,
 user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check (level in ('beginner','easy','medium','advanced')),
 sentence_id text not null,
 is_correct boolean not null,
 answered_at timestamptz not null default now(),
 constraint sentence_attempt_session_owner_fk foreign key(session_id,user_id) references public.sentence_practice_sessions(id,user_id) on delete cascade
);
create index if not exists sentence_practice_attempts_user_level_idx on public.sentence_practice_attempts(user_id,level,answered_at desc);
create index if not exists sentence_practice_attempts_session_idx on public.sentence_practice_attempts(session_id,sentence_id);
alter table public.sentence_practice_sessions enable row level security;
alter table public.sentence_practice_attempts enable row level security;
revoke all on public.sentence_practice_sessions,public.sentence_practice_attempts from anon,authenticated;
grant all on public.sentence_practice_sessions,public.sentence_practice_attempts to service_role;


-- Privat stavningshistorik. Hanteras enbart via autentiserade Vercel-API:er.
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
create index if not exists spelling_practice_sessions_user_level_idx on public.spelling_practice_sessions(user_id,level,started_at desc);
create table if not exists public.spelling_practice_attempts (
 id uuid primary key,
 session_id uuid not null,
 user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check (level in ('beginner','easy','medium','advanced')),
 word_id text not null check (word_id ~ '^[a-záéíóúüñ]{1,48}$'),
 swedish text,
 is_correct boolean not null,
 answered_at timestamptz not null default now(),
 constraint spelling_attempt_session_owner_fk foreign key(session_id,user_id) references public.spelling_practice_sessions(id,user_id) on delete cascade,
 constraint spelling_attempt_unique_word_per_session unique(session_id,word_id)
);
create index if not exists spelling_practice_attempts_user_level_idx on public.spelling_practice_attempts(user_id,level,answered_at desc);
create index if not exists spelling_practice_attempts_session_idx on public.spelling_practice_attempts(session_id,word_id);
alter table public.spelling_practice_sessions enable row level security;
alter table public.spelling_practice_attempts enable row level security;
revoke all on public.spelling_practice_sessions,public.spelling_practice_attempts from anon,authenticated;
grant all on public.spelling_practice_sessions,public.spelling_practice_attempts to service_role;

-- Restrict direct execution of the managed RLS event-trigger helper when present.
DO $$
BEGIN
 IF to_regprocedure('public.rls_auto_enable()') IS NOT NULL THEN
  EXECUTE 'REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated';
 END IF;
END
$$;


-- Index foreign-key columns flagged by Supabase to keep family/result deletes and joins efficient.
create index if not exists profiles_parent_id_idx on public.profiles(parent_id);
create index if not exists game_highscores_user_id_idx on public.game_highscores(user_id);
create index if not exists quiz_results_user_id_idx on public.quiz_results(user_id);
create index if not exists quiz_sessions_user_id_idx on public.quiz_sessions(user_id);
create index if not exists sentence_practice_attempts_session_user_id_idx on public.sentence_practice_attempts(session_id,user_id);
create index if not exists spelling_practice_attempts_session_user_id_idx on public.spelling_practice_attempts(session_id,user_id);


-- Admin-only controls. All new data stays server-side behind service-role APIs.
alter table public.profiles
 add column if not exists admin_suspended_at timestamptz;

alter table public.quiz_results
 add column if not exists admin_hidden_at timestamptz,
 add column if not exists admin_hidden_reason text;

alter table public.game_highscores
 add column if not exists admin_hidden_at timestamptz,
 add column if not exists admin_hidden_reason text;

create table if not exists public.admin_audit_log (
 id bigint generated always as identity primary key,
 actor_id uuid not null references auth.users(id) on delete restrict,
 action text not null check (action in ('sign_in','sign_out','user_suspended','user_restored','score_hidden','score_restored','privacy_request_created','privacy_request_updated')),
 target_type text,
 target_label text,
 reason text,
 created_at timestamptz not null default now()
);
create index if not exists admin_audit_log_created_at_idx on public.admin_audit_log(created_at desc);

create table if not exists public.admin_privacy_requests (
 id uuid primary key default gen_random_uuid(),
 request_type text not null check (request_type in ('access','deletion','correction','other')),
 account_username text check (account_username is null or account_username ~ '^[a-zA-Z0-9_-]{3,30}$'),
 status text not null default 'new' check (status in ('new','in_progress','completed')),
 received_on date not null default current_date,
 created_by uuid not null references auth.users(id) on delete restrict,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 completed_at timestamptz
);
create index if not exists admin_privacy_requests_status_received_idx
 on public.admin_privacy_requests(status,received_on desc);

alter table public.admin_audit_log enable row level security;
alter table public.admin_privacy_requests enable row level security;
revoke all on public.admin_audit_log,public.admin_privacy_requests from anon,authenticated;
grant all on public.admin_audit_log,public.admin_privacy_requests to service_role;
