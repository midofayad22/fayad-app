-- Migration 0014 (applied to the project as game_levels_js_quest_21_220): additive registration of JavaScript Career Quest levels 21..220.
-- Levels 1..20 are untouched. Levels 21..57 are the code challenges added earlier, 58+ are the quiz/bug/order/review levels.
insert into public.game_levels (game, level, base)
select 'js', n, case when n <= 57 then 30 else 25 end from generate_series(21, 220) as n
on conflict (game, level) do nothing;
