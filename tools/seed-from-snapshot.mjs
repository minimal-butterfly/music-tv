// One-time move of the lineup into the database: reads channels.js + durations.js and writes supabase/seed.sql.
// Each video's length becomes the one the site actually plays (durations.js first, then the inline dur), so the
// schedule from the database is the same as from the files. Run: node tools/seed-from-snapshot.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const win = {};
vm.runInNewContext(fs.readFileSync('channels.js', 'utf8') + '\n' + fs.readFileSync('durations.js', 'utf8'), { window: win });
const DUR = win.DURATIONS || {}, DEF = win.DEFAULT_DUR || 240;
const q = v => v == null ? 'null' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`;

const out = [
  '-- TBA lineup, moved from channels.js + durations.js on ' + new Date().toISOString().slice(0, 10) + '.',
  '-- Loads the lineup exactly as it is, past start and end dates included, so the guard is off while it runs.',
  'begin;',
  'alter table public.videos disable trigger videos_guard;',
];
let n = 0;
win.CHANNELS.forEach((c, ci) => {
  out.push(`insert into public.channels (id, position, name, tagline, curator, theme) values (${[c.id, ci, c.name, c.tagline || '', c.curator ?? null].map(q).join(', ')}, ${q(JSON.stringify(c.theme || {}))}::jsonb);`);
  const rows = c.videos.map((v, i) => {
    const dur = v.hold ? (DUR[v.id] || v.dur || null) : (DUR[v.id] || v.dur || DEF);
    n++;
    return '(' + [c.id, i, v.id, v.artist, v.title, v.year, v.director, v.type, dur, v.views, v.pop, !!v.hold, v.from, v.until].map(q).join(', ') + ')';
  });
  for (let i = 0; i < rows.length; i += 200)
    out.push('insert into public.videos (channel_id, position, youtube_id, artist, title, year, director, type, dur, views, pop, hold, starts_at, ends_at) values\n'
      + rows.slice(i, i + 200).join(',\n') + ';');
});
out.push('alter table public.videos enable trigger videos_guard;', 'commit;', '');
fs.mkdirSync('supabase', { recursive: true });
fs.writeFileSync('supabase/seed.sql', out.join('\n'));
// The same as JSON, for loading from inside the database (supabase/load-seed.sql fetches it from GitHub).
fs.writeFileSync('supabase/seed.json', JSON.stringify(win.CHANNELS.map((c, ci) => ({
  id: c.id, position: ci, name: c.name, tagline: c.tagline || '', curator: c.curator ?? null, theme: c.theme || {},
  videos: c.videos.map(v => ({ ...v, dur: v.hold ? (DUR[v.id] || v.dur || null) : (DUR[v.id] || v.dur || DEF) })) }))));
console.log(`supabase/seed.sql: ${win.CHANNELS.length} channels, ${n} videos`);
