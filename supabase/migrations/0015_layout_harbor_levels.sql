-- Layout Harbor (the former Flex Quest) grows from 24 to up to 80 levels: Flexbox part + Grid part. Additive only.
insert into public.game_levels (game, level, base)
select 'flex', n, 12 from generate_series(25, 80) as n
on conflict do nothing;
