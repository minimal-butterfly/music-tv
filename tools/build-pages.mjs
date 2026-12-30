// Makes the pages search engines and link previews need, in the folder being published:
//   /divas/ … one page per channel (the same player, with that channel's title, description, picture and start text)
//   sitemap.xml, robots.txt
// Usage: node tools/build-pages.mjs _site https://tbatv.live
// Channels and descriptions come from the "Info for bots" list in index.html, so there is one place to edit them.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [dir, site] = process.argv.slice(2);
if (!dir || !/^https:\/\/[a-z0-9.-]+$/.test(site || '')) throw new Error('Usage: build-pages.mjs FOLDER https://domain');

const put = (s, re, to) => { if (!re.test(s)) throw new Error('Not found in index.html: ' + re); return s.replace(re, to); };
const attr = s => s.replace(/"/g, '&quot;');

let home = readFileSync(join(dir, 'index.html'), 'utf8');
const channels = [...home.matchAll(/<li><a href="#(\w+)" data-ch="\1">([^<]+)<\/a> <span>([^<]+)<\/span>/g)]
  .map(([, id, name, about]) => ({ id, name, about: about.replace(/\.$/, '') }));
if (!channels.length) throw new Error('No channels found in the "Info for bots" list');

// Files are fetched from the top of the site, and channel links are real addresses
home = put(home, /<html lang="en">/, '<html lang="en" data-root="/">');
home = home.replace(/href="(favicon[^"]*|apple-touch-icon\.png)"/g, 'href="/$1"');
home = put(home, /<script src="settings\.js">/, '<script src="/settings.js">');
home = home.replace(/<a href="#(\w+)" data-ch=/g, '<a href="/$1/" data-ch=');
writeFileSync(join(dir, 'index.html'), home);

for (const { id, name, about } of channels) {
  const url = `${site}/${id}/`, title = `${name} - ${about} | TBA music TV`;
  const desc = `${about}. Watch ${name} on TBA, free music television from Berlin, picked by people instead of an algorithm.`;
  const img = `${site}/og/${existsSync(join(dir, 'og', id + '.png')) ? id : 'tba'}.png`;
  let p = home;
  p = put(p, /<title>[^<]*<\/title>/, () => `<title>${title}</title>`);
  p = put(p, /(<meta name="description" content=")[^"]*/, (_, a) => a + attr(desc));
  p = put(p, /(<link rel="canonical" href=")[^"]*/, (_, a) => a + url);
  p = put(p, /(<meta property="og:title" content=")[^"]*/, (_, a) => a + attr(`${name} on TBA`));
  p = put(p, /(<meta property="og:description" content=")[^"]*/, (_, a) => a + attr(`${about}. Music television, programmed by people.`));
  p = put(p, /(<meta property="og:url" content=")[^"]*/, (_, a) => a + url);
  p = put(p, /(<meta property="og:image" content=")[^"]*/, (_, a) => a + img);
  p = put(p, /(<meta property="og:image:alt" content=")[^"]*/, (_, a) => a + attr(`${name} on TBA`));
  p = put(p, /<p class="s-line">[^<]*<\/p>/, () => `<p class="s-line">${name}. ${about}. Music television, programmed by people.</p>`);
  mkdirSync(join(dir, id), { recursive: true });
  writeFileSync(join(dir, id, 'index.html'), p);
}

writeFileSync(join(dir, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + ['/', ...channels.map(c => `/${c.id}/`)].map(u => `  <url><loc>${site}${u}</loc></url>\n`).join('') + '</urlset>\n');
writeFileSync(join(dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Pages: ${channels.map(c => '/' + c.id + '/').join(' ')}`);
