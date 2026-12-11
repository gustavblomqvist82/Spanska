-- Add small supporting indexes for foreign keys reported by Supabase.
create index if not exists profiles_parent_id_idx on public.profiles(parent_id);
create index if not exists game_highscores_user_id_idx on public.game_highscores(user_id);
create index if not exists quiz_results_user_id_idx on public.quiz_results(user_id);
create index if not exists quiz_sessions_user_id_idx on public.quiz_sessions(user_id);
create index if not exists sentence_practice_attempts_session_user_id_idx on public.sentence_practice_attempts(session_id,user_id);
create index if not exists spelling_practice_attempts_session_user_id_idx on public.spelling_practice_attempts(session_id,user_id);
