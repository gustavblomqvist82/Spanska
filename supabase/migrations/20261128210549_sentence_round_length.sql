-- Allow Meningsuppbyggnad rounds to contain any positive number of unique sentences in the selected level.
-- Preserve existing sessions and derive each completed round's total from its stored sentence list.
alter table public.sentence_practice_sessions
 drop constraint if exists sentence_practice_sessions_sentence_ids_check,
 drop constraint if exists sentence_practice_sessions_score_check,
 drop constraint if exists sentence_practice_sessions_total_check,
 drop constraint if exists sentence_session_completion_check;

alter table public.sentence_practice_sessions
 add constraint sentence_practice_sessions_sentence_ids_check
  check (cardinality(sentence_ids)>0),
 add constraint sentence_practice_sessions_score_check
  check (score is null or score>=0),
 add constraint sentence_practice_sessions_total_check
  check (total is null or total>0),
 add constraint sentence_session_completion_check
  check (
   (completed_at is null and score is null and total is null) or
   (completed_at is not null and score is not null and total is not null and score<=total and total=cardinality(sentence_ids))
  );
