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

## Put it online for friends (on Netlify)

Netlify's free plan allows about 20 production deploys a month (15 of its 300 credits each),
so batch lineup changes before pushing if you host it there.

Netlify hosts the site and collects video suggestions. No server or database needed.

1. **Put the folder on GitHub.** Create a new repository (e.g. `music-tv`) on github.com and upload
   `index.html`, `channels.js`, `README.md` (and `durations.js` once you have it).
2. **Connect it to Netlify.** Sign up at netlify.com with your GitHub account → Add new project →
   Import an existing project → GitHub → pick the repository → Deploy. No build settings needed.
3. **Turn on form handling.** In your Netlify project: Forms → Enable form detection.
   Then Deploys → Trigger deploy → Deploy project, so Netlify finds the suggestion form.
4. **Get an email for each suggestion (optional).** Forms → Form notifications → Add notification → Email.
5. **Send friends the link** Netlify gives you (you can rename it under Domain management),
   or a channel link like `…netlify.app/#leather`.

From then on, every change you push to GitHub (new videos, new durations) goes live by itself in about a minute.

Suggestions only work on the Netlify site. Run locally, the form says it couldn't send.

### Reviewing suggestions

Suggestions land in Netlify under Forms → suggest-video, with channel, link, artist, title,
name and note. Approve one by adding it to the programming Sheet and to `channels.js`.
Anyone with the link can watch and suggest. Real invites come with the backend later.

### Your tools

The measuring tools are hidden from friends. Open the site once with `#admin` at the end
of the address (e.g. `…netlify.app/#admin`) and they appear in the menu on that device.

## First thing to do: measure the lengths

The lineup came from your programming Sheet, but most videos don't have an exact length yet,
so they use a 4-minute placeholder. Until they're measured, some videos get cut off and others
end early and hold on the channel ident.

1. Run the site (see above) and press "Turn on".
2. Open it with `#admin` at the end of the address, then Menu → Measure all channels. It takes a few minutes.
3. Copy the result into a new file called `durations.js` next to `index.html`, then reload.

It also lists any video that won't play here (blocked in Germany, removed, or age-restricted).
Run it again whenever you add videos.

## Program it

Everything lives in `channels.js`:

- `NETWORK_NAME`: the working title.
- Each channel has `name`, `tagline`, `curator`, `theme` (bg / ink / accent + logo style: `stencil`, `bubble`, `wide`) and `videos`.

Channels with no videos yet stay hidden. To add videos:

1. Make a YouTube playlist for the channel.
2. In the site, open the menu → Measure a playlist → paste the link.
3. Copy the result into that channel's `videos` in `channels.js`. Check the artist and title split, then add year and director.

Measuring also drops videos that won't embed, or are blocked where you are.

## Controls

- Swipe up or down on the video, use the arrow buttons, or press ↑ / ↓ / 1–9 to change channel.
- Tap the video, or press `i`, to show credits.
- `m` mutes.
- Turn your phone sideways for full-screen TV mode.

## Not built yet

- Voting. Shared votes need a small backend (e.g. Supabase).
- Submissions.
- Scheduled live sets.

## Lineup bot (adds videos, keeps the lineup healthy)

A GitHub Action (`.github/workflows/lineup.yml` runs `tools/lineup-bot.mjs`) runs every night, whenever
`inbox.txt` or `channels.js` is pushed, and on demand from the Actions tab ("Lineup bot" → "Run workflow").

- **Add a video:** put `channel link` on a new line in `inbox.txt` and commit it (the GitHub app works).
  The bot looks up the length, views and year, tries the video in a real YouTube player, and puts it on air.
- **Held videos** (`"hold": true`) go on air once YouTube confirms they play.
- **Videos on air** that get deleted, made private or blocked from other sites come off air.
- **Each new month** it drops entries that ended last month, which changes nothing on screen.

Every change starts 10 minutes after the run with a `from`/`until` date, so what already aired never reshuffles.
It needs the YouTube API key as the repo secret `YT_API_KEY` (Settings → Secrets and variables → Actions).
The run summary on the Actions tab lists what changed.
