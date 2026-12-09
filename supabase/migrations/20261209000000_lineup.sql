-- TBA lineup database (Supabase / Postgres).
--
-- The lineup is dated, never rewritten: a video goes on air with starts_at and comes off with ends_at, both set about
-- 10 minutes ahead. The site replays each month's schedule from the 1st, so a change that reached back in time would
-- reshuffle what already aired. The guard trigger below refuses those changes; the functions in "Editing" make the
-- usual edits the safe way, and are what Claude (and later editors) call.
--
-- Public: lineup() and lineup_version(), read by the site with the publishable (anon) key.
-- Writes: the service key (the lineup bot, Claude through the Supabase connector) or a signed-in editor/admin.


-- ───────────── tables ─────────────

create table public.channels (
  id          text primary key,                      -- 'divas', 'feedback', … (used in the site's URLs)
  position    int  not null unique,                  -- channel order on the site: CH 1, CH 2, …
  name        text not null,
  tagline     text not null default '',
  curator     text,
  theme       jsonb not null default '{}',           -- bg, ink, accent, logo style, background GIF …
  updated_at  timestamptz not null default now()
);

create table public.videos (
  id          uuid primary key default gen_random_uuid(),
  channel_id  text not null references public.channels(id),
  position    int  not null,                         -- order within the channel: the schedule's shuffle depends on it
  youtube_id  text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  artist      text not null,
  title       text not null,
  year        int,
  director    text,
  type        text check (type in ('Music video', 'Live performance', 'Live set', 'Visualizer')),
  dur         int  check (dur > 0),                  -- seconds; null only while held
  views       bigint,
  pop         text,                                  -- Mainstream / Indie / Underground / Dungeon
  hold        boolean not null default false,        -- added, waiting for the lineup bot to measure it; never airs
  starts_at   timestamptz,                           -- null = on air since before this lineup was dated
  ends_at     timestamptz,                           -- null = still on air
  notes       text,                                  -- private: not part of the public lineup
  added_by    uuid,                                  -- profiles.id of the editor, when added by a signed-in person
  added_at    timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (channel_id, position),
  check (hold = false or dur is null or dur > 0),
  check (ends_at is null or starts_at is null or ends_at >= starts_at)
);
create index videos_channel_idx on public.videos (channel_id, position);
create index videos_youtube_idx on public.videos (youtube_id);

-- Accounts, ready for later: one profile per Supabase Auth user. Everyone signs up as a viewer; Anna promotes editors.
create table public.profiles (
  id            uuid primary key,                    -- = auth.users.id
  display_name  text,
  role          text not null default 'viewer' check (role in ('viewer', 'editor', 'admin')),
  created_at    timestamptz not null default now()
);

-- Every new sign-up gets a viewer profile (accounts are designed in, not switched on yet).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name) values (new.id, coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ───────────── helpers ─────────────

-- Start of the month the site is replaying (the schedule restarts at 05:00 UTC on the 1st, like DAY_START_UTC in index.html).
create or replace function public.month_start(t timestamptz default now()) returns timestamptz
language sql stable set search_path = '' as $$
  select date_trunc('month', (t - interval '5 hours') at time zone 'UTC') at time zone 'UTC' + interval '5 hours'
$$;

-- A safe moment for a change: 10 minutes from now, on the minute (gives open pages time to pick it up first).
create or replace function public.change_time() returns timestamptz
language sql volatile set search_path = '' as $$ select date_trunc('minute', now()) + interval '11 minutes' $$;

create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('editor', 'admin'))
$$;

-- Who may change the lineup: a signed-in editor/admin, the service key (the lineup bot), or a direct database session
-- (Claude through the Supabase connector, the SQL editor). The public (anon) key never can.
create or replace function public.can_edit() returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_editor()
      or coalesce(nullif(current_setting('request.jwt.claims', true), '')::json ->> 'role', 'direct') in ('service_role', 'direct')
$$;

create or replace function public.touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
create trigger channels_touch before update on public.channels for each row execute function public.touch();
create trigger videos_touch   before update on public.videos   for each row execute function public.touch();

-- ───────────── the guard: nothing that already aired gets rewritten ─────────────

create or replace function public.guard_videos() returns trigger language plpgsql set search_path = '' as $$
declare
  aired boolean;
begin
  if tg_op = 'DELETE' then
    aired := not old.hold and (old.starts_at is null or old.starts_at <= now());
    if aired and (old.ends_at is null or old.ends_at > public.month_start()) then
      raise exception 'TBA: % (%) has aired this month; end it with ends_at instead of deleting it', old.title, old.youtube_id
        using hint = 'select remove_video(''' || old.youtube_id || ''', ''' || old.channel_id || ''')';
    end if;
    return old;
  end if;

  if tg_op = 'INSERT' then
    if not new.hold and new.starts_at is not null and new.starts_at < now() then
      raise exception 'TBA: a new video cannot start in the past (%); use change_time()', new.starts_at;
    end if;
    if not new.hold and new.dur is null then
      raise exception 'TBA: % needs a length (dur) or hold = true', new.youtube_id;
    end if;
    return new;
  end if;

  -- UPDATE
  aired := not old.hold and (old.starts_at is null or old.starts_at <= now());
  if aired then
    if new.channel_id is distinct from old.channel_id or new.position is distinct from old.position
       or new.dur is distinct from old.dur or new.views is distinct from old.views or new.pop is distinct from old.pop
       or new.starts_at is distinct from old.starts_at or new.hold is distinct from old.hold
       or new.artist is distinct from old.artist then
      raise exception 'TBA: % (%) has aired; only its title, year, director, type, notes and end time can change',
        old.title, old.youtube_id
        using hint = 'To move it, use move_video(); to change its length, end it and add it again';
    end if;
    if new.ends_at is distinct from old.ends_at and new.ends_at is not null and new.ends_at < now() then
      raise exception 'TBA: ends_at cannot be in the past (%); use change_time()', new.ends_at;
    end if;
  elsif not new.hold and old.hold and new.starts_at is not null and new.starts_at < now() then
    raise exception 'TBA: a held video goes on air in the future, not at % (use change_time())', new.starts_at;
  end if;
  return new;
end $$;
create trigger videos_guard before insert or update or delete on public.videos
  for each row execute function public.guard_videos();

-- ───────────── reading: what the site loads ─────────────

-- A short stamp that changes whenever the lineup does: open pages poll this every minute and fetch lineup() only on change.
create or replace function public.lineup_version() returns text
language sql stable security definer set search_path = public as $$
  select to_char(greatest(
    (select max(updated_at) from public.videos), (select max(updated_at) from public.channels),
    (select max(added_at) from public.videos)) at time zone 'UTC', 'YYYYMMDDHH24MISSUS') ||
    '-' || (select count(*) from public.videos)
$$;

-- Everything the site needs, in the shape channels.js has always had (window.CHANNELS): channels in order, each with
-- its videos in order. Leaves out held videos and videos that ended before this month (neither can affect the schedule).
create or replace function public.lineup() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'version', public.lineup_version(),
    'channels', coalesce(json_agg(ch order by ch_pos), '[]'::json))
  from (
    select c.position as ch_pos, json_build_object(
      'id', c.id, 'name', c.name, 'tagline', c.tagline, 'curator', c.curator, 'theme', c.theme,
      'videos', coalesce((
        select json_agg(json_strip_nulls(json_build_object(
          'id', v.youtube_id, 'artist', v.artist, 'title', v.title, 'year', v.year, 'director', v.director,
          'type', v.type, 'dur', v.dur, 'views', v.views, 'pop', v.pop,
          'from', to_char(v.starts_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
          'until', to_char(v.ends_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))) order by v.position)
        from public.videos v
        where v.channel_id = c.id and not v.hold and (v.ends_at is null or v.ends_at > public.month_start())), '[]'::json)
    ) as ch
    from public.channels c
  ) s
$$;

-- ───────────── editing: the safe way to change the lineup ─────────────

-- Add a video. It is held until the lineup bot has looked up its length and checked it plays, then goes on air.
-- Pass dur (seconds) to put it on air straight away, at change_time().
create or replace function public.add_video(
  p_channel text, p_youtube_id text, p_artist text, p_title text,
  p_year int default null, p_type text default null, p_director text default null, p_dur int default null,
  p_notes text default null
) returns public.videos
language plpgsql security definer set search_path = public as $$
declare v public.videos;
begin
  if not public.can_edit() then raise exception 'TBA: editors only'; end if;
  if exists (select 1 from public.videos where channel_id = p_channel and youtube_id = p_youtube_id
             and (ends_at is null or ends_at > now())) then
    raise exception 'TBA: % is already on %', p_youtube_id, p_channel;
  end if;
  insert into public.videos (channel_id, position, youtube_id, artist, title, year, type, director, dur, hold, starts_at, notes, added_by)
  values (p_channel, (select coalesce(max(position), -1) + 1 from public.videos where channel_id = p_channel),
          p_youtube_id, p_artist, p_title, p_year, p_type, p_director, p_dur, p_dur is null,
          case when p_dur is null then null else public.change_time() end, p_notes, auth.uid())
  returning * into v;
  return v;
end $$;

-- Take a video off a channel (all channels if p_channel is null) at change_time(). Held copies are simply deleted.
create or replace function public.remove_video(p_youtube_id text, p_channel text default null)
returns setof public.videos
language plpgsql security definer set search_path = public as $$
begin
  if not public.can_edit() then raise exception 'TBA: editors only'; end if;
  delete from public.videos where youtube_id = p_youtube_id and hold and (p_channel is null or channel_id = p_channel);
  return query
    update public.videos set ends_at = public.change_time()
    where youtube_id = p_youtube_id and (p_channel is null or channel_id = p_channel)
      and not hold and (ends_at is null or ends_at > public.change_time())
    returning *;
end $$;

-- Move a video to another channel: it ends on the old channel and starts on the new one at the same moment.
create or replace function public.move_video(p_youtube_id text, p_from text, p_to text)
returns public.videos
language plpgsql security definer set search_path = public as $$
declare old public.videos; v public.videos; t timestamptz := public.change_time();
begin
  if not public.can_edit() then raise exception 'TBA: editors only'; end if;
  select * into old from public.videos where youtube_id = p_youtube_id and channel_id = p_from
    and (ends_at is null or ends_at > now()) order by position desc limit 1;
  if not found then raise exception 'TBA: % is not on %', p_youtube_id, p_from; end if;
  if old.hold then
    update public.videos set channel_id = p_to,
      position = (select coalesce(max(position), -1) + 1 from public.videos where channel_id = p_to) where id = old.id
      returning * into v;
    return v;
  end if;
  update public.videos set ends_at = t where id = old.id;
  insert into public.videos (channel_id, position, youtube_id, artist, title, year, type, director, dur, views, hold, starts_at, notes, added_by)
  values (p_to, (select coalesce(max(position), -1) + 1 from public.videos where channel_id = p_to),
          old.youtube_id, old.artist, old.title, old.year, old.type, old.director, old.dur, old.views, false, t, old.notes, auth.uid())
  returning * into v;
  return v;
end $$;

-- ───────────── access ─────────────

alter table public.channels enable row level security;
alter table public.videos   enable row level security;
alter table public.profiles enable row level security;

-- The public reads the lineup only through lineup() / lineup_version(); the tables themselves stay closed to it.
create policy "editors read channels"  on public.channels for select to authenticated using (public.is_editor());
create policy "editors write channels" on public.channels for all    to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "editors read videos"    on public.videos   for select to authenticated using (public.is_editor());
create policy "editors write videos"   on public.videos   for all    to authenticated using (public.is_editor()) with check (public.is_editor());
create policy "own profile"            on public.profiles for select to authenticated using (id = auth.uid() or public.is_editor());
create policy "rename self"            on public.profiles for update to authenticated using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles p where p.id = auth.uid()));   -- can't promote yourself

revoke all on function public.add_video(text, text, text, text, int, text, text, int, text), public.remove_video(text, text),
  public.move_video(text, text, text) from public, anon;
grant execute on function public.add_video(text, text, text, text, int, text, text, int, text), public.remove_video(text, text),
  public.move_video(text, text, text) to authenticated, service_role;
grant execute on function public.lineup(), public.lineup_version(), public.month_start(timestamptz) to anon, authenticated;

-- Helpers are used inside the database only (triggers, the editing functions, the access rules), not over the API.
revoke execute on function public.can_edit(), public.change_time(), public.handle_new_user(), public.touch(), public.guard_videos()
  from public, anon, authenticated;
revoke execute on function public.is_editor() from public, anon;   -- signed-in users keep it: the access rules call it
