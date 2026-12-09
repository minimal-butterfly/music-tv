// TBA lineup bot. GitHub runs it nightly and whenever inbox.txt or channels.js changes
// (.github/workflows/lineup.yml). It needs the YouTube API key as the repo secret YT_API_KEY.
//
// What it does, in this order:
//   1. New month: drops videos whose "until" is before this month and "from" dates before it (the schedule restarts
//      every month, so they no longer matter). Nothing that airs changes.
//   2. inbox.txt: files each line as a new video, with its length, views and year from YouTube.
//   3. "hold": true videos: looks them up and puts them on air.
//   4. Every video on air: if YouTube says it's gone, private or not allowed on other sites, it comes off air.
//   5. New and held videos are also tried in a real (headless) YouTube player first, because some videos are blocked
//      from other sites without the API saying so (error 150). Ones that fail are left out.
// Changes start 10 minutes after the run ("from"/"until"), so nothing that already aired is reshuffled.
//
// With the lineup database (secrets SUPABASE_URL + SUPABASE_SERVICE_KEY) it reads and changes the lineup there, and
// then rewrites channels.js as the saved copy the site starts from. Without them it works on channels.js directly.
//
// Local dry run without YouTube: MOCK_YT=path/to/mock.json node tools/lineup-bot.mjs --dry
import fs from 'node:fs';
import http from 'node:http';

const FILE = 'channels.js', INBOX = 'inbox.txt';
const DRY = process.argv.includes('--dry');
const NOW = Number(process.env.BOT_NOW) || Date.now();
const T = new Date(Math.ceil((NOW + 10 * 60e3) / 60e3) * 60e3).toISOString().replace('.000Z', 'Z');
const DAY_START = 5 * 36e5;                       // keep in step with DAY_START_UTC in index.html
const LIVE_SET = 20 * 60;                         // anything this long is filed as a "Live set"
const log = [], warn = [];

/* ── lineup: the database, or channels.js ── */
const SB_URL = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, ''), SB_KEY = (process.env.SUPABASE_SERVICE_KEY || '').trim();
const SB = SB_URL && SB_KEY ? { url: SB_URL + '/rest/v1/', key: SB_KEY } : null;
// What kind of key was given (never the key itself), to tell a wrong copy-paste apart from a real problem.
function keyKind(k) {
  if (k.startsWith('sb_secret_')) {
    const odd = k.replace(/[A-Za-z0-9_-]/g, '');
    return `a secret key (sb_secret_…), ${k.length} characters` + (odd ? `, with ${odd.length} characters that can't be in a key (copied while hidden as dots?)` : '')
      + (k.length < 36 ? ': looks cut short' : ': check it is the key of this project and not another one');
  }
  if (k.startsWith('sb_publishable_')) return 'the publishable key (sb_publishable_…): use the secret key instead';
  if (k.startsWith('eyJ')) try {
    const p = JSON.parse(Buffer.from(k.split('.')[1], 'base64url').toString());
    return `a legacy JWT key, role "${p.role}", project "${p.ref}"` + (p.role !== 'service_role' ? ': use the secret or service_role key instead' : '');
  } catch { return 'a JWT-style key that could not be read'; }
  return `an unrecognised key (${k.length} characters, starting "${k.slice(0, 3)}…")`;
}
async function sb(path, opt = {}) {
  const h = { apikey: SB.key, 'content-type': 'application/json', ...(opt.headers || {}) };
  if (SB.key.startsWith('eyJ')) h.authorization = 'Bearer ' + SB.key;          // older JWT-style keys
  const r = await fetch(SB.url + path, { ...opt, headers: h });
  const t = await r.text();
  if (!r.ok) throw new Error(`Database: ${opt.method || 'GET'} ${path.split('?')[0]} → ${r.status} ${t.slice(0, 300)}`
    + (r.status === 401 ? `\nSUPABASE_SERVICE_KEY is ${keyKind(SB.key)}; SUPABASE_URL is ${SB_URL.replace(/^https:\/\/([a-z]{4})[a-z]*/, 'https://$1…')}` : ''));
  return t ? JSON.parse(t) : null;
}
const iso = t => t ? new Date(t).toISOString().replace('.000Z', 'Z') : undefined;
const src = fs.readFileSync(FILE, 'utf8');
if (!SB && /window\.SUPABASE_URL = '[^']+'/.test(src)) {          // the site reads the database: editing the saved copy would be lost
  const msg = 'Lineup bot: the lineup lives in the database, but the SUPABASE_URL / SUPABASE_SERVICE_KEY secrets are not set, so nothing was checked or changed.';
  console.log(msg); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, msg + '\n');
  process.exit(0);
}
const MARK = 'window.CHANNELS = ', at = src.indexOf(MARK), end = src.lastIndexOf(']');
if (at < 0) throw new Error("channels.js: can't find window.CHANNELS");
const head = src.slice(0, at + MARK.length), tail = src.slice(end + 1);
const CH = JSON.parse(src.slice(at + MARK.length, end + 1));
const save = () => head + JSON.stringify(CH, null, 1) + tail;
if (save() !== src) throw new Error('channels.js is not in the expected format; refusing to rewrite it');
const MONTH = (() => { const d = new Date(NOW - DAY_START); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) + DAY_START; })();
const before = new Map();      // database rows as loaded: row id → the fields the bot may change
const FIELDS = v => JSON.stringify([v.hold || false, v.dur ?? null, v.views ?? null, v.from ?? null, v.until ?? null]);
if (SB) {                      // replace the file's lineup with the database's (everything that can still matter)
  const chans = await sb('channels?select=id,name,position&order=position');
  const rows = [];
  for (let off = 0; ; off += 1000) {
    const page = await sb(`videos?select=*&or=(ends_at.is.null,ends_at.gt.${new Date(MONTH).toISOString()})&order=channel_id,position&limit=1000&offset=${off}`);
    rows.push(...page); if (page.length < 1000) break;
  }
  CH.length = 0;
  for (const c of chans) CH.push({ id: c.id, name: c.name, videos: [] });
  for (const r of rows) {
    const v = { id: r.youtube_id, artist: r.artist, title: r.title };
    for (const [k, f] of [['year', 'year'], ['director', 'director'], ['type', 'type'], ['dur', 'dur'], ['views', 'views'], ['pop', 'pop']]) if (r[f] != null) v[k] = r[f];
    if (r.hold) v.hold = true;
    if (r.starts_at) v.from = iso(r.starts_at);
    if (r.ends_at) v.until = iso(r.ends_at);
    Object.defineProperty(v, 'row', { value: r.id }); Object.defineProperty(v, 'pos', { value: r.position });
    before.set(r.id, FIELDS(v));
    CH.find(c => c.id === r.channel_id).videos.push(v);
  }
}
const chan = name => CH.find(c => c.id.toLowerCase() === name.toLowerCase() || (c.name || '').toLowerCase() === name.toLowerCase());
const t0 = v => v.hold ? Infinity : v.from ? Date.parse(v.from) : -Infinity;
const t1 = v => v.until ? Date.parse(v.until) : Infinity;
const onAirAt = (v, t) => t0(v) <= t && t < t1(v);
const label = v => `${v.artist} – ${v.title}`;

/* ── 1. new month: tidy what can no longer matter (the database leaves ended videos out of the lineup itself) ── */
if (!SB) {
  const month = MONTH;
  let gone = 0, undated = 0;
  for (const c of CH) {
    c.videos = c.videos.filter(v => { if (v.until && Date.parse(v.until) <= month) { gone++; return false; } return true; });
    for (const v of c.videos) if (v.from && Date.parse(v.from) <= month) { delete v.from; undated++; }
  }
  if (gone || undated) log.push(`New month tidy-up: removed ${gone} videos that ended last month, cleared ${undated} old start dates.`);
}

/* ── 2. inbox ── */
const idOf = s => {
  const m = /(?:v=|youtu\.be\/|\/live\/|\/embed\/|\/shorts\/)([\w-]{11})/.exec(s) || /^([\w-]{11})$/.exec(s.trim());
  return m && m[1];
};
const inboxText = fs.existsSync(INBOX) ? fs.readFileSync(INBOX, 'utf8') : '';
const inbox = [];             // { line, n, c, id, artist, title, type, year }
const inboxOut = [];          // lines to write back
for (const line of inboxText.split('\n')) {
  const s = line.trim();
  if (!s || s.startsWith('#')) { inboxOut.push(line); continue; }
  const [main, ...over] = s.split('|').map(x => x.trim());
  const [cname, link] = main.split(/\s+/);
  const c = cname && chan(cname), id = link && idOf(link);
  if (!c || !id) { inboxOut.push(`# skipped (${!c ? "unknown channel '" + cname + "'" : "can't find a YouTube link"}): ${s}`); continue; }
  inbox.push({ line: s, c, id, artist: over[0] || '', title: over[1] || '', type: over[2] || '', year: over[3] ? +over[3] : null });
  inboxOut.push(null);        // placeholder, filled after processing
}

/* ── YouTube Data API ── */
async function lookup(ids) {
  const out = new Map();
  if (process.env.MOCK_YT) { const m = JSON.parse(fs.readFileSync(process.env.MOCK_YT, 'utf8')); for (const id of ids) if (m[id]) out.set(id, m[id]); return out; }
  const key = process.env.YT_API_KEY;
  if (!key) { warn.push('YouTube not checked: the YT_API_KEY secret is not set yet (repo Settings → Secrets and variables → Actions). Held videos and inbox lines wait.'); return null; }
  for (let i = 0; i < ids.length; i += 50) {
    const r = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status,statistics&maxResults=50&id='
      + ids.slice(i, i + 50).join(',') + '&key=' + encodeURIComponent(key));
    const j = await r.json();
    if (j.error) throw new Error('YouTube refused the request: ' + j.error.message);
    for (const it of j.items || []) out.set(it.id, it);
  }
  return out;
}
const isoSec = s => { const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(s || ''); return m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0; };
// Why a video can't air on the site, from the API alone ('' = fine, 'wait' = not ready yet, try again next run)
function apiProblem(it) {
  if (!it) return 'deleted or private';
  const st = it.status || {};
  if (st.privacyStatus === 'private') return 'private';
  if (st.uploadStatus && !['processed', 'uploaded'].includes(st.uploadStatus)) return st.uploadStatus === 'uploaded' ? 'wait' : 'upload ' + st.uploadStatus;
  if (st.embeddable === false) return 'embedding turned off';
  if ((it.snippet || {}).liveBroadcastContent && it.snippet.liveBroadcastContent !== 'none') return 'wait';   // upcoming / live now
  if (!isoSec((it.contentDetails || {}).duration)) return 'wait';
  return '';
}

/* ── headless player check (error 150 etc.) ── */
async function embedCheck(ids) {
  const res = new Map();
  if (!ids.length || process.env.MOCK_YT || process.env.SKIP_EMBED_CHECK) return res;
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { warn.push('Player check skipped: Playwright is not installed.'); return res; }
  const page = `<!doctype html><div id="p"></div><script>
    window.result = null;
    function onYouTubeIframeAPIReady() {
      const id = location.hash.slice(1);
      new YT.Player('p', { videoId: id, width: 320, height: 180, playerVars: { autoplay: 1, mute: 1, playsinline: 1 },
        events: { onError: e => { window.result = 'error ' + e.data; },
                  onStateChange: e => { if (e.data === 1) window.result = window.result || 'ok'; } } });
    }</script><script src="${process.env.YT_IFRAME_API_FAKE ? '/api.js' : 'https://www.youtube.com/iframe_api'}"></script>`;
  const fake = process.env.YT_IFRAME_API_FAKE ? fs.readFileSync(process.env.YT_IFRAME_API_FAKE, 'utf8') : '';   // tests only
  const srv = http.createServer((q, r) => {
    if (q.url.startsWith('/api.js')) { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(fake); return; }
    r.writeHead(200, { 'content-type': 'text/html' }); r.end(page);
  });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const base = `http://localhost:${srv.address().port}/`;
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  let unknownRun = 0;
  // Control: videos that are on air and play on the site. If YouTube refuses even these here (it can block or
  // challenge GitHub's servers), the check says nothing about the new videos, so it is skipped for this run.
  const control = (process.env.EMBED_CONTROL || 'wp43OdtAAkM,9bZkp7q19f0').split(',');
  ids = [...control, ...ids];
  try {
    for (const id of ids) {
      const p = await ctx.newPage();
      let r = 'unknown';
      try {
        await p.goto(base + '#' + id, { timeout: 15000 });
        const t = Date.now();
        while (Date.now() - t < 15000) { const v = await p.evaluate(() => window.result); if (v) { r = v; break; } await p.waitForTimeout(250); }
      } catch { r = 'unknown'; }
      await p.close();
      res.set(id, r);
      if (control.includes(id)) {
        if (r !== 'ok') { warn.push(`Player check skipped: YouTube's player refused a known good video here (${r}), so it went by the API alone.`); res.clear(); break; }
        res.delete(id); continue;
      }
      unknownRun = r === 'unknown' ? unknownRun + 1 : 0;
      if (unknownRun >= 3) { warn.push("Player check stopped: YouTube's player didn't respond on this run, so the rest went by the API alone."); break; }
    }
  } finally { await browser.close(); srv.close(); }
  const errs = [...res.values()].filter(r => r.startsWith('error'));
  if (res.size >= 5 && errs.length / res.size > 0.5) {
    warn.push(`Player check ignored: ${errs.length} of ${res.size} videos failed, which points to the check rather than the videos. Went by the API alone.`);
    res.clear();
  }
  return res;
}

/* ── guess artist / title / type from YouTube for inbox lines ── */
const JUNK = /\s*[\(\[][^\)\]]*\b(official|music video|video|audio|lyrics?|visuali[sz]er|hd|4k|remaster(ed)?)\b[^\)\]]*[\)\]]/gi;
function guess(it, e) {
  const sn = it.snippet || {}, dur = isoSec(it.contentDetails.duration);
  let raw = (sn.title || '').replace(JUNK, '').trim(), artist = '', title = raw;
  const m = /^(.+?)\s+[-–—|]\s+(.+)$/.exec(raw);
  if (m) { artist = m[1].trim(); title = m[2].trim(); }
  else artist = (sn.channelTitle || '').replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '').replace(/\s*Official$/i, '').trim();
  const type = e.type || (dur >= LIVE_SET ? 'Live set'
    : /\b(live|session|kexp|tiny desk|audiotree|cercle)\b/i.test(sn.title) ? 'Live performance'
    : /visuali[sz]er|official audio|lyric/i.test(sn.title) ? 'Visualizer' : 'Music video');
  return { artist: e.artist || artist, title: e.title || title, type, year: e.year || (sn.publishedAt ? +sn.publishedAt.slice(0, 4) : null), guessed: !e.artist || !e.title };
}

/* ── main ── */
const held = [], live = [];
for (const c of CH) for (const v of c.videos) {
  if (v.hold) held.push({ c, v });
  else if (onAirAt(v, NOW) || t0(v) > NOW) live.push({ c, v });     // on air now or starting soon
}
const ids = [...new Set([...inbox.map(e => e.id), ...held.map(h => h.v.id), ...live.map(l => l.v.id)])];
const looked = ids.length ? await lookup(ids) : new Map(), noYT = looked === null, api = looked || new Map();
if (noYT) { held.length = 0; live.length = 0; }                      // nothing to go on: change nothing, inbox lines wait

// player check only for videos that would go on air now and passed the API
const toTry = noYT ? [] : [...new Set([...inbox.map(e => e.id), ...held.map(h => h.v.id)])].filter(id => !apiProblem(api.get(id)));
const player = await embedCheck(toTry);
const playerProblem = id => { const r = player.get(id); return r && r.startsWith('error') ? `won't play on other sites, YouTube ${r}` : ''; };
const views = it => it && it.statistics && it.statistics.viewCount != null ? +it.statistics.viewCount : undefined;

// 3. held videos
for (const { c, v } of held) {
  const it = api.get(v.id), why = apiProblem(it) || playerProblem(v.id);
  if (why === 'wait') continue;
  if (why) { c.videos.splice(c.videos.indexOf(v), 1); log.push(`Dropped from ${c.name}: ${label(v)} (${why}).`); continue; }
  delete v.hold; v.dur = isoSec(it.contentDetails.duration); if (v.views == null && views(it) != null) v.views = views(it); v.from = T;
  log.push(`On air on ${c.name}: ${label(v)}.`);
}

// 4. on-air videos that YouTube says can't play any more
const offed = new Set();
for (const { c, v } of live) {
  const why = apiProblem(api.get(v.id));
  if (!why || why === 'wait' || offed.has(v)) continue;
  if (t0(v) > NOW) c.videos.splice(c.videos.indexOf(v), 1);        // hadn't started yet: just drop it
  else v.until = T;
  offed.add(v);
  log.push(`Off air on ${c.name}: ${label(v)} (${why}).`);
}

if (offed.size > 25) {
  console.error(`Stopped: ${offed.size} videos on air would come off at once, which looks like a YouTube glitch rather than real removals. Nothing was changed.`);
  process.exit(1);
}

// 2. inbox lines
let k = 0;
for (let i = 0; i < inboxOut.length; i++) {
  if (inboxOut[i] !== null) continue;
  const e = inbox[k++], it = api.get(e.id), why = noYT ? 'wait' : apiProblem(it) || playerProblem(e.id);
  if (why === 'wait') { inboxOut[i] = e.line; continue; }                       // try again next run
  if (why) { inboxOut[i] = `# skipped (${why}): ${e.line}`; continue; }
  if (e.c.videos.some(v => v.id === e.id && (onAirAt(v, NOW) || t0(v) > NOW || v.hold))) { inboxOut[i] = `# skipped (already on ${e.c.name}): ${e.line}`; continue; }
  const g = guess(it, e), v = { id: e.id, artist: g.artist, title: g.title };
  if (g.year) v.year = g.year;
  Object.assign(v, { type: g.type, dur: isoSec(it.contentDetails.duration) });
  if (views(it) != null) v.views = views(it);
  v.from = T;
  e.c.videos.push(v);
  inboxOut[i] = undefined;
  log.push(`Added to ${e.c.name}: ${label(v)}${g.guessed ? ' (name read from the YouTube title; edit channels.js if it is off)' : ''}.`);
}

/* ── write ── */
if (SB) {
  // 1. send the changes: rows that went, rows that changed, new rows at the end of their channel
  const kept = new Set(), ops = [];
  for (const c of CH) {
    let next = Math.max(-1, ...c.videos.filter(v => v.row).map(v => v.pos)) + 1;
    for (const v of c.videos) {
      if (!v.row) {
        ops.push(['POST', 'videos', { channel_id: c.id, position: next++, youtube_id: v.id, artist: v.artist, title: v.title, year: v.year ?? null,
          type: v.type ?? null, dur: v.dur ?? null, views: v.views ?? null, hold: !!v.hold, starts_at: v.from ?? null, notes: 'added by the lineup bot from inbox.txt' }]);
        continue;
      }
      kept.add(v.row);
      if (FIELDS(v) !== before.get(v.row))
        ops.push(['PATCH', 'videos?id=eq.' + v.row, { hold: !!v.hold, dur: v.dur ?? null, views: v.views ?? null, starts_at: v.from ?? null, ends_at: v.until ?? null }]);
    }
  }
  for (const id of before.keys()) if (!kept.has(id)) ops.unshift(['DELETE', 'videos?id=eq.' + id]);
  if (!DRY) for (const [method, path, body] of ops) await sb(path, { method, body: body && JSON.stringify(body) });
  // 2. the saved copy: what the site starts from (and falls back to), straight from the database
  const L = DRY ? null : await sb('rpc/lineup', { method: 'POST', body: '{}' });
  if (L) {
    let h = head.replace(/\nwindow\.LINEUP_VERSION = .*\n/, '\n');
    CH.length = 0; CH.push(...L.channels);
    const out = h + JSON.stringify(CH, null, 1) + ';\nwindow.LINEUP_VERSION = ' + JSON.stringify(L.version) + ';\n';
    if (out !== src) fs.writeFileSync(FILE, out);
    const durs = '// Lengths now live in the lineup database (and in channels.js, its saved copy). Kept empty so old pages still load.\nwindow.DURATIONS = {};\n';
    if (!fs.existsSync('durations.js') || fs.readFileSync('durations.js', 'utf8') !== durs) fs.writeFileSync('durations.js', durs);
  }
}
const out = SB ? (fs.readFileSync(FILE, 'utf8')) : save(), inboxNew = inboxOut.filter(l => l !== undefined).join('\n');
const changed = out !== src || inboxNew !== inboxText;
if (!DRY) {
  if (out !== src && !SB) fs.writeFileSync(FILE, out);
  if (inboxNew !== inboxText) fs.writeFileSync(INBOX, inboxNew);
}
const summary = [`Lineup bot, ${new Date(NOW).toISOString().slice(0, 16).replace('T', ' ')} UTC. Changes start ${T.slice(11, 16)} UTC.`,
  `Checked ${noYT ? 0 : ids.length} videos with YouTube, ${player.size} in the player.`, '', ...(log.length ? log : ['Nothing to change.']),
  ...(warn.length ? ['', ...warn] : [])].join('\n');
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.split('\n').map(l => l + '  ').join('\n') + '\n');
if (process.env.RUNNER_TEMP && changed) {
  const n = log.length, title = n === 1 ? log[0].replace(/\.$/, '') : n ? `Lineup bot: ${n} changes` : 'Lineup bot: saved copy updated from the database';
  fs.writeFileSync(process.env.RUNNER_TEMP + '/commit-msg.txt', (title.length > 72 ? title.slice(0, 69) + '...' : title) + '\n\n' + log.join('\n') + '\n');
}
