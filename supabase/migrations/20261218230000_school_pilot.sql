-- Skolläge pilot: lärarprofiler, klasser och sessioner. All åtkomst går via serverns service role.
create table if not exists public.school_teachers (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '',
 created_at timestamptz not null default now()
);
create table if not exists public.school_classes (
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null references public.school_teachers(user_id) on delete cascade,
 name text not null check (char_length(name) between 1 and 32),
 created_at timestamptz not null default now(),
 unique(teacher_id,name)
);
create index if not exists school_classes_teacher_idx on public.school_classes(teacher_id);
create table if not exists public.school_sessions (
 id uuid primary key default gen_random_uuid(),
 class_id uuid not null references public.school_classes(id) on delete cascade,
 invite_hash text not null unique,
 invite_expires_at timestamptz not null,
 started_at timestamptz,
 ends_at timestamptz,
 state text not null default 'setup' check (state in ('setup','waiting','active','paused','ended')),
 selected_games text[] not null default '{}',
 created_at timestamptz not null default now(),
 ended_at timestamptz
);
create index if not exists school_sessions_class_idx on public.school_sessions(class_id,created_at desc);
create table if not exists public.school_students (
 id uuid primary key default gen_random_uuid(),
 session_id uuid not null references public.school_sessions(id) on delete cascade,
 class_id uuid not null references public.school_classes(id) on delete cascade,
 nickname text not null check (char_length(nickname) between 1 and 20),
 pending_nickname text check (pending_nickname is null or char_length(pending_nickname) between 1 and 20),
 access_hash text not null unique,
 reentry_hash text unique,
 reentry_expires_at timestamptz,
 status text not null default 'pending' check (status in ('pending','approved','blocked')),
 current_game text check (current_game is null or current_game in ('worm','quiz','sentence','spelling')),
 assigned_game text check (assigned_game is null or assigned_game in ('worm','quiz','sentence','spelling')),
 game_locked boolean not null default false,
 forced_stop boolean not null default false,
 joined_at timestamptz not null default now(),
 unique(class_id,nickname)
);
create unique index if not exists school_students_class_nickname_ci_uq on public.school_students(class_id,lower(nickname));
create index if not exists school_students_session_idx on public.school_students(session_id,status,joined_at);
alter table public.school_teachers enable row level security;
alter table public.school_classes enable row level security;
alter table public.school_sessions enable row level security;
alter table public.school_students enable row level security;
revoke all on public.school_teachers,public.school_classes,public.school_sessions,public.school_students from anon,authenticated;
grant all on public.school_teachers,public.school_classes,public.school_sessions,public.school_students to service_role;
