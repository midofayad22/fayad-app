-- Additive: register the TypeScript track (28 lessons) in the course catalog.
insert into public.course_catalog (track, total) values ('ts', 28) on conflict (track) do nothing;
