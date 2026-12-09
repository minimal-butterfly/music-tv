-- The lineup bot's full report for each run. Private: the public repo and its logs only show counts.
create table public.bot_runs (
  id       bigint generated always as identity primary key,
  ran_at   timestamptz not null default now(),
  changes  int not null default 0,
  report   text not null
);
alter table public.bot_runs enable row level security;
create policy "editors read bot runs" on public.bot_runs for select to authenticated using (public.is_editor());
revoke all on public.bot_runs from anon;
