-- Accounts for viewers: favourites and votes. Sign-in is Supabase Auth (email link, Discord); every sign-up already
-- gets a profiles row as a viewer (see the lineup migration). Each person sees and changes only their own rows.

-- Favourite videos and channels. Artist and title are kept with the favourite, so the list still reads right after a
-- video leaves the lineup (viewers can't read the videos table).
create table public.favourites (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind        text not null check (kind in ('video', 'channel')),
  youtube_id  text check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  channel_id  text references public.channels (id) on delete set null,
  artist      text,
  title       text,
  saved_at    timestamptz not null default now(),
  check ((kind = 'video' and youtube_id is not null) or (kind = 'channel' and channel_id is not null and youtube_id is null))
);
create unique index favourites_one_video   on public.favourites (user_id, youtube_id) where kind = 'video';
create unique index favourites_one_channel on public.favourites (user_id, channel_id) where kind = 'channel';
create index favourites_user on public.favourites (user_id, saved_at desc);

-- One vote per person per video: +1 (up) or -1 (down). Changing your mind updates it; un-voting deletes it.
create table public.votes (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  youtube_id  text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  value       smallint not null check (value in (-1, 1)),
  voted_at    timestamptz not null default now(),
  primary key (user_id, youtube_id)
);
create index votes_video on public.votes (youtube_id);

alter table public.favourites enable row level security;
alter table public.votes      enable row level security;

create policy "own favourites: read"   on public.favourites for select to authenticated using (user_id = (select auth.uid()));
create policy "own favourites: add"    on public.favourites for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own favourites: remove" on public.favourites for delete to authenticated using (user_id = (select auth.uid()));
create policy "own votes: read"   on public.votes for select to authenticated using (user_id = (select auth.uid()));
create policy "own votes: cast"   on public.votes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own votes: change" on public.votes for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own votes: remove" on public.votes for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.favourites, public.votes from anon;

-- Vote totals for one video, for anyone (no names, just counts).
create or replace function public.vote_totals(p_youtube_id text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('up', count(*) filter (where value = 1), 'down', count(*) filter (where value = -1))
  from public.votes where youtube_id = p_youtube_id
$$;
grant execute on function public.vote_totals(text) to anon, authenticated;

-- Delete my account: the sign-in, the profile, favourites and votes all go.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'TBA: not signed in'; end if;
  delete from public.profiles where id = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Discord sign-ups: take the Discord display name for the profile.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name) values (new.id, coalesce(
    new.raw_user_meta_data -> 'custom_claims' ->> 'global_name', new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- The access rules call is_editor() as the signed-in person; say so explicitly rather than rely on defaults.
grant execute on function public.is_editor() to authenticated;
