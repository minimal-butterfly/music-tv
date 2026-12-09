-- Loads supabase/seed.json into an empty lineup database (the same rows as seed.sql), fetched from GitHub by the
-- database itself. Replace :url with the raw URL of seed.json at a fixed commit.
create temp table seed_src as select (content)::json as j from extensions.http_get(:'url');
begin;
alter table public.videos disable trigger videos_guard;
insert into public.channels (id, position, name, tagline, curator, theme)
  select c->>'id', (c->>'position')::int, c->>'name', c->>'tagline', c->>'curator', (c->'theme')::jsonb
  from seed_src, json_array_elements(j) c;
insert into public.videos (channel_id, position, youtube_id, artist, title, year, director, type, dur, views, pop, hold, starts_at, ends_at)
  select c->>'id', v.n - 1, v.x->>'id', v.x->>'artist', v.x->>'title', (v.x->>'year')::int, v.x->>'director', v.x->>'type',
         (v.x->>'dur')::int, (v.x->>'views')::bigint, v.x->>'pop', coalesce((v.x->>'hold')::boolean, false),
         (v.x->>'from')::timestamptz, (v.x->>'until')::timestamptz
  from seed_src, json_array_elements(j) c, json_array_elements(c->'videos') with ordinality v(x, n);
alter table public.videos enable trigger videos_guard;
commit;
