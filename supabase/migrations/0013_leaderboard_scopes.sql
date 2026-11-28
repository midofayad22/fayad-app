-- Migration 0013: leaderboard with a breakdown and three boards (overall / games / tracks). Additive: new function only.
-- game_points = xp_ledger source 'game'; learn_points = lessons + final assessments + finished tracks; points = their sum.
-- Honours profiles.show_on_leaderboard (the viewer always sees themself); never returns ids or emails.
create or replace function public.get_leaderboard_v4(p_scope text default 'all', max_rows integer default 10)
returns table (rank bigint, display_name text, points bigint, game_points bigint, learn_points bigint, solved bigint, avatar_url text, is_me boolean)
language sql stable security definer set search_path = '' as $$
  with t as (
    select l.user_id,
           coalesce(nullif(trim(p.display_name), ''), 'Learner') as name,
           coalesce(sum(l.xp) filter (where l.source = 'game'), 0)::bigint as g,
           coalesce(sum(l.xp) filter (where l.source <> 'game'), 0)::bigint as k,
           count(*)::bigint as n,
           case when p.avatar_public or l.user_id = (select auth.uid()) then p.avatar_url else null end as av
    from public.xp_ledger l
    join public.profiles p on p.id = l.user_id
    where p.show_on_leaderboard or l.user_id = (select auth.uid())
    group by l.user_id, p.display_name, p.avatar_url, p.avatar_public
  ), s as (
    select *, case when p_scope = 'games' then g when p_scope = 'learn' then k else g + k end as sc from t
  )
  select rank() over (order by sc desc, n desc), name, (g + k), g, k, n, av, coalesce(user_id = (select auth.uid()), false)
  from s where sc > 0
  order by sc desc, n desc, name, user_id
  limit greatest(1, least(coalesce(max_rows, 10), 100));
$$;
revoke all on function public.get_leaderboard_v4(text, integer) from public;
grant execute on function public.get_leaderboard_v4(text, integer) to anon, authenticated;
