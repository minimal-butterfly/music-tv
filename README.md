# TBA (prototype)

Taste before algorithm.

Music television on a shared clock. Every channel runs on a fixed schedule, so everyone tuned in sees the same video at the same moment.

## Run it

YouTube won't play from a file opened directly, so serve the folder:

```
cd music-tv
npx serve .          # or: python3 -m http.server 8000
```

Then open the address it prints. To try it on your phone, open the same address using your computer's local network IP.

## Where it's live now: GitHub Pages

The site is served free from GitHub Pages at https://minimal-butterfly.github.io/music-tv/
(Settings → Pages → Deploy from a branch → `main` / root). Every push to `main` goes live in
a minute or two, with no deploy limit. The suggestion form is hidden there, because GitHub
Pages can't receive form posts; it shows up again automatically on a `*.netlify.app` address.

## Where it runs

GitHub Pages: https://minimal-butterfly.github.io/music-tv/ (published by `.github/workflows/lineup.yml`, see below).
Files: `index.html` (the player), `settings.js` (network name, schedule rules, database address), `bg/` and icons.

## Program it

Ask Claude: it adds, removes and moves videos in the lineup database, and changes channel names, taglines and
looks there too (table `channels`). Each channel has `name`, `tagline`, `curator` and `theme` (bg / ink / accent +
logo style: `stencil`, `bubble`, `wide`). Channels with no videos stay hidden.

### Your tools

The admin tools are hidden from friends. Open the site once with `#admin` at the end of the address and they
appear in the menu on that device (measuring lengths, counting views, the programming blocks).

## Controls

- Swipe up or down on the video, use the arrow buttons, or press ↑ / ↓ / 1–9 to change channel.
- Tap the video, or press `i`, to show credits.
- `m` mutes.
- Turn your phone sideways for full-screen TV mode.

## Not built yet

- Voting. Shared votes can go in the lineup database, with accounts.
- Submissions.
- Scheduled live sets.

## The lineup database

The lineup lives only in a Supabase (Postgres) database, project **tba**; it is kept out of this public repo.
`supabase/migrations/` has the tables and rules (not the lineup).

- **The site** loads the lineup from the database's public, read-only `lineup()` and checks `lineup_version()` every
  minute. The URL and public key are in `settings.js`, with the other settings.
- **If the database can't be reached** the page plays the backup published with the site (`lineup-backup.json`), or the
  last lineup that browser got, whichever is newer. The backup is made by the workflow from the database on every
  publish and is never committed. `?db` in the address turns the backups off, to test the database on its own.
- **Changing it.** `add_video(channel, youtube_id, artist, title, year, type)` adds a video on hold; the lineup bot then
  measures it and puts it on air. `remove_video(youtube_id[, channel])` and `move_video(youtube_id, from, to)` take a
  video off or move it, 10 minutes ahead. A guard on the table refuses anything that would rewrite what already aired
  this month (deleting it, changing its length, back-dating), so a mistake can't reshuffle the schedule.
- **Accounts** are planned in, not switched on: every sign-up gets a `profiles` row as a viewer; `editor` and `admin`
  can change the lineup with their own sign-in. The public key can only read the lineup.

Not secret from viewers: a browser has to receive the lineup to play it, so anyone who looks at the page's network
traffic can see it. What stays out of view is the repo: no lineup file, no history of additions and removals.

## Lineup bot and publishing

`.github/workflows/lineup.yml` runs every hour, on every push, and on demand ("Run workflow" on the Actions tab, or
change `.github/run-lineup-bot`). First the bot (`tools/lineup-bot.mjs`):

- **Held videos** (added with `add_video`) go on air once YouTube confirms their length and that they're public.
- **inbox.txt** still works (`channel link` per line), but it's public: asking Claude keeps additions private.
- **Videos on air** that get deleted, made private or blocked from other sites come off air.

Every change starts 10 minutes after the run, so what already aired never reshuffles. The public run log only gives
counts; the full report goes to the database (table `bot_runs`).

Then it publishes the site with a fresh `lineup-backup.json` (on the hourly run only when the lineup changed).
Needs Settings → Pages → Source: **GitHub Actions**, and the secrets `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `YT_API_KEY`.
