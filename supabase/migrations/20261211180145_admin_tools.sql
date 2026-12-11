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
