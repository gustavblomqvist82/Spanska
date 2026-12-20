create table if not exists public.completa_frase_sessions (
 id uuid primary key,user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check(level in ('beginner','easy','medium','advanced','conversation')),
 question_ids text[] not null check(cardinality(question_ids)>0 and cardinality(question_ids)<=10),
 score integer check(score is null or score>=0),total integer check(total is null or total>0),
 started_at timestamptz not null default now(),completed_at timestamptz,
 constraint completa_frase_completion_check check((completed_at is null and score is null and total is null) or (completed_at is not null and score is not null and total is not null and score<=total and total=cardinality(question_ids))),
 constraint completa_frase_session_id_user_uq unique(id,user_id)
);
create index if not exists completa_frase_sessions_user_level_idx on public.completa_frase_sessions(user_id,level,started_at desc);
create table if not exists public.completa_frase_attempts (
 id uuid primary key,session_id uuid not null,user_id uuid not null references public.profiles(id) on delete cascade,
 level text not null check(level in ('beginner','easy','medium','advanced','conversation')),
 question_id text not null,spanish text not null check(char_length(spanish)<=600),
 swedish text check(swedish is null or char_length(swedish)<=400),
 answers jsonb not null check(jsonb_typeof(answers)='array'),is_correct boolean not null,answered_at timestamptz not null default now(),
 constraint completa_frase_attempt_session_owner_fk foreign key(session_id,user_id) references public.completa_frase_sessions(id,user_id) on delete cascade,
 constraint completa_frase_attempt_unique_question unique(session_id,question_id)
);
create index if not exists completa_frase_attempts_user_level_idx on public.completa_frase_attempts(user_id,level,answered_at desc);
create index if not exists completa_frase_attempts_session_idx on public.completa_frase_attempts(session_id,question_id);
alter table public.completa_frase_sessions enable row level security;
alter table public.completa_frase_attempts enable row level security;
revoke all on public.completa_frase_sessions,public.completa_frase_attempts from anon,authenticated;
grant all on public.completa_frase_sessions,public.completa_frase_attempts to service_role;
