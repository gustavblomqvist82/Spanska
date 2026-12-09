-- Match the highscore constraint to flexible Meningsuppbyggnad round lengths.
-- Quiz and Stavning remain fixed at 15; Ordorm stores no total.
alter table public.game_highscores
 drop constraint if exists game_highscores_total_check;

alter table public.game_highscores
 add constraint game_highscores_total_check check (
   (game='worm' and total is null) or
   (game='quiz' and total=15 and score<=total) or
   (game='sentence' and total>0 and score<=total) or
   (game='spelling' and total=15 and score<=total)
 );
