import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const astroBin = join(root, 'node_modules/astro/astro.js');

function build(outDir, fixtures) {
  const env = { ...process.env, CB_OUT_DIR: outDir };
  if (fixtures) env.CB_CONTENT_DIR = './tests/fixtures/devlog';
  else delete env.CB_CONTENT_DIR;
  // the content layer caches its data store; a stale one would mix fixture and real posts
  rmSync(join(root, '.astro'), { recursive: true, force: true });
  rmSync(join(root, 'node_modules/.astro'), { recursive: true, force: true });
  execFileSync(process.execPath, [astroBin, 'build'], { cwd: root, env, stdio: 'pipe' });
}
const read = (d, p) => readFileSync(join(root, d, p), 'utf8');
const exists = (d, p) => existsSync(join(root, d, p));

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    statSync(f).isDirectory() ? walk(f, out) : out.push(f);
  }
  return out;
}
const htmlFiles = (d) => walk(join(root, d)).filter((f) => f.endsWith('.html'));
const text = (html) =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

before(() => {
  build('dist-fixture', true);
  build('dist', false); // last, so the cached data store matches the real (empty) content
});

// ---------- WIP scaffold (controller ruling R4) ----------
test('home pages: approved core sentence, title "Circuit Breaker – Overload", visible WIP label', () => {
  const en = read('dist', 'index.html');
  const de = read('dist', 'de/index.html');
  assert.ok(text(en).includes('Top-down roguelite shooter. One energy pool for weapons, shield and drive – spend it wisely.'));
  assert.ok(text(de).includes('Top-down-Roguelite-Shooter. Ein Energievorrat für Waffen, Schild und Antrieb – teil ihn klug ein.'));
  assert.ok(!/early prototype|früher Prototyp/.test(text(en) + text(de)), 'placeholder must not show once the sentence is set');
  assert.match(en, /<meta name="description" content="Top-down roguelite shooter\./);
  assert.match(de, /<meta name="description" content="Top-down-Roguelite-Shooter\./);
  assert.match(en, /<title>Circuit Breaker – Overload<\/title>/);
  assert.match(de, /<title>Circuit Breaker – Overload<\/title>/);
  assert.match(text(en), /Work in progress/);
  assert.match(text(de), /In Arbeit/);
});

test('every page carries a visible WIP label', () => {
  for (const d of ['dist', 'dist-fixture']) {
    for (const h of htmlFiles(d)) {
      const html = readFileSync(h, 'utf8');
      const t = text(html);
      const de = /<html lang="de"/.test(html) || /lang="de"[^>]*>\s*<head/.test(html);
      if (/404\.html$/.test(h)) assert.ok(/Work in progress/.test(t) && /In Arbeit/.test(t), h);
      else assert.ok(de ? /In Arbeit/.test(t) : /Work in progress/.test(t), `${relative(root, h)} lacks WIP label`);
      assert.ok(/class="wip"/.test(html), `${relative(root, h)} lacks .wip element`);
    }
  }
});

test('game data: single fill-in place with approved tagline and three real captures', () => {
  const src = readFileSync(join(root, 'src/data/game.ts'), 'utf8');
  assert.match(src, /tagline[^=]*=\s*\{\s*en:\s*'Top-down roguelite shooter\./);
  assert.equal((src.match(/file: 'intranet-[a-z]+\.webp'/g) || []).length, 3);
  assert.match(src, /newsletterAction[^=]*=\s*null/);
});

test('home: tagline once, about, build list, three captures with alt text and size', () => {
  for (const f of ['index.html', 'de/index.html']) {
    const html = read('dist', f);
    assert.equal((html.match(/class="lede"/g) || []).length, 1, `${f} must render the tagline once`);
    const imgs = html.match(/<img\b[^>]*>/g) || [];
    assert.equal(imgs.length, 3, `${f} images`);
    for (const img of imgs) {
      assert.match(img, /alt="[^"]{20,}"/, `${f} alt text`);
      assert.match(img, /width="1600"/);
      assert.match(img, /height="900"/);
      const src = img.match(/src="[^"]*\/media\/([^"]+)"/)[1];
      assert.ok(exists('public/media', src) || existsSync(join(root, 'public/media', src)), `${src} missing`);
    }
    assert.equal((html.match(/<li>/g) || []).length >= 6, true, `${f} build list`);
  }
  const en = text(read('dist', 'index.html'));
  const de = text(read('dist', 'de/index.html'));
  assert.ok(en.includes('What is in the build') && en.includes('Skill trees for reactor, weapons, defence and drive'));
  assert.ok(de.includes('Das steckt im Build') && de.includes('Fähigkeitsbäume für Reaktor, Waffen, Verteidigung und Antrieb'));
  assert.ok(en.includes('All captures are from the current build.') && de.includes('Alle Aufnahmen stammen aus dem aktuellen Build.'));
});

// ---------- content rules ----------
test('home: no mission or boss counts, no story spoiler names', () => {
  for (const f of ['index.html', 'de/index.html']) {
    const t = text(read('dist', f));
    assert.ok(!/\d+\s*(missions?|Missionen|bosses|Bosse|boss)/i.test(t), `${f} counts`);
    assert.ok(!/LEECH|Subnet|Kernel/i.test(t), `${f} spoiler names`);
  }
});

test('visible text has no platform, price or release statement', () => {
  for (const d of ['dist', 'dist-fixture']) {
    for (const h of htmlFiles(d)) {
      const t = text(readFileSync(h, 'utf8'));
      for (const re of [/Steam/, /PlayStation/, /Xbox/, /Switch/, /€/, /\$/, /release/i, /2027/]) {
        assert.ok(!re.test(t), `${relative(root, h)} contains ${re}`);
      }
    }
  }
});

test('no wishlist link, no store or platform link', () => {
  for (const h of htmlFiles('dist')) {
    const html = readFileSync(h, 'utf8');
    assert.ok(!/wishlist|wunschliste/i.test(html), h);
    assert.ok(!/steampowered|store\.|playstation|xbox|nintendo/i.test(html), h);
  }
});

test('no tracking, no external scripts or fonts', () => {
  for (const h of htmlFiles('dist')) {
    const html = readFileSync(h, 'utf8');
    assert.ok(!/<script[^>]+src=/i.test(html), h);
    assert.ok(!/fonts\.(googleapis|gstatic)|cdn\./i.test(html), h);
    assert.ok(!/@import|url\(http/i.test(html), h);
  }
});

// ---------- production build with zero posts ----------
test('production build with zero posts: empty-state text, no post pages, feeds exist', () => {
  assert.match(text(read('dist', 'devlog/index.html')), /No posts yet/);
  assert.match(text(read('dist', 'de/devlog/index.html')), /Noch keine Beiträge/);
  assert.ok(exists('dist', 'devlog/rss.xml'));
  assert.ok(exists('dist', 'de/devlog/rss.xml'));
  assert.ok(!/<item>/.test(read('dist', 'devlog/rss.xml')));
});

test('404 page exists, is noindex and has no canonical', () => {
  assert.ok(exists('dist', '404.html'));
  const h = read('dist', '404.html');
  assert.ok(!/rel="canonical"/.test(h));
  assert.match(h, /<meta name="robots" content="noindex"/);
});

test('deploy workflow: pages/id-token write only on the deploy job', () => {
  const y = readFileSync(join(root, '.github/workflows/deploy.yml'), 'utf8');
  const [head, deployJob] = y.split(/^  deploy:/m);
  assert.ok(deployJob, 'deploy job missing');
  assert.ok(!/pages: write|id-token: write/.test(head), 'write permissions outside the deploy job');
  assert.match(deployJob, /pages: write/);
  assert.match(deployJob, /id-token: write/);
  assert.match(head, /^permissions:\n  contents: read/m);
});
test('devlog cover: file name resolves to exactly one /circuit-breaker/media/devlog/<slug>/ prefix', () => {
  const page = read('dist-fixture', 'devlog/2026-12-01-first-post/index.html');
  assert.match(page, /<img class="cover" src="\/circuit-breaker\/media\/devlog\/2026-12-01-first-post\/cover\.webp" alt="Fixture cover alt text"/);
  assert.ok(!page.includes('/circuit-breaker/circuit-breaker/'));
});

// ---------- fixtures: drafts, fallback, links ----------
test('draft: no page, not in list, not in RSS (EN and DE)', () => {
  const d = 'dist-fixture';
  assert.ok(!exists(d, 'devlog/2026-12-03-secret-draft/index.html'));
  assert.ok(!exists(d, 'de/devlog/2026-12-03-secret-draft/index.html'));
  for (const f of ['devlog/index.html', 'de/devlog/index.html', 'devlog/rss.xml', 'de/devlog/rss.xml']) {
    assert.ok(!/secret-draft|Secret draft/.test(read(d, f)), f);
  }
  for (const h of htmlFiles(d)) assert.ok(!/Secret draft|secret-draft/.test(readFileSync(h, 'utf8')), h);
});

test('published posts get pages; list is newest first', () => {
  const d = 'dist-fixture';
  assert.ok(exists(d, 'devlog/2026-12-01-first-post/index.html'));
  assert.ok(exists(d, 'devlog/2026-12-02-only-english/index.html'));
  const list = read(d, 'devlog/index.html');
  assert.ok(list.indexOf('Only in English') < list.indexOf('First fixture post'));
  assert.ok(!/No posts yet/.test(list));
});

test('English-only post appears under /de/devlog/ marked "(English)"', () => {
  const d = 'dist-fixture';
  const list = read(d, 'de/devlog/index.html');
  assert.match(text(list), /Only in English\s*\(English\)/);
  assert.ok(list.includes('/circuit-breaker/de/devlog/2026-12-02-only-english/'));
  const page = read(d, 'de/devlog/2026-12-02-only-english/index.html');
  assert.match(page, /\(English\)/);
  assert.match(page, /English only body/);
  assert.match(text(list), /Erster Testbeitrag mit Umlauten: Größe/);
  assert.ok(!/Erster Testbeitrag[^<]*<\/a>\s*<span[^>]*>\(English\)/.test(list));
});

test('RSS: base in links, DE feed is German, drafts absent, fallback marked', () => {
  const en = read('dist-fixture', 'devlog/rss.xml');
  const de = read('dist-fixture', 'de/devlog/rss.xml');
  assert.match(en, /<link>https:\/\/games\.luport\.de\/circuit-breaker\/devlog\/2026-12-01-first-post\/<\/link>/);
  assert.match(de, /<language>de<\/language>/);
  assert.match(en, /<language>en<\/language>/);
  assert.match(de, /https:\/\/games\.luport\.de\/circuit-breaker\/de\/devlog\/2026-12-02-only-english\//);
  assert.match(de, /Only in English \(English\)/);
  assert.match(de, /Größe/);
  for (const f of ['devlog/rss.xml', 'de/devlog/rss.xml']) {
    // item links/guids (the channel-level <link> is set by the kit)
    const items = [...read('dist-fixture', f).matchAll(/<item>[\s\S]*?<\/item>/g)].map((m) => m[0]);
    assert.ok(items.length > 0, f);
    const links = items.flatMap((i) => [...i.matchAll(/<(?:link|guid)[^>]*>([^<]+)</g)].map((m) => m[1]));
    for (const l of links) assert.ok(l.includes('/circuit-breaker/'), `${f}: ${l}`);
  }
});

test('all internal links and assets start with /circuit-breaker/', () => {
  for (const d of ['dist', 'dist-fixture']) {
    for (const h of htmlFiles(d)) {
      const html = readFileSync(h, 'utf8');
      const urls = [...html.matchAll(/\b(?:href|src|action)="([^"]*)"/g)].map((m) => m[1]);
      for (const u of urls) {
        if (u.startsWith('/')) assert.ok(u.startsWith('/circuit-breaker/'), `${relative(root, h)}: ${u}`);
      }
    }
  }
});

test('language switch is a plain link to the counterpart page', () => {
  const en = read('dist-fixture', 'devlog/index.html');
  const de = read('dist-fixture', 'de/devlog/index.html');
  assert.ok(en.includes('href="/circuit-breaker/de/devlog/"'));
  assert.ok(de.includes('href="/circuit-breaker/devlog/"'));
  assert.ok(read('dist', 'index.html').includes('href="/circuit-breaker/de/"'));
});

test('devlog page points to the feed; footer links the central legal pages', () => {
  assert.ok(read('dist', 'devlog/index.html').includes('/circuit-breaker/devlog/rss.xml'));
  assert.ok(read('dist', 'index.html').includes('https://games.luport.de/impressum/'));
  assert.ok(read('dist', 'de/index.html').includes('https://games.luport.de/de/datenschutz/'));
});

test('no legal pages on this site; newsletter renders nothing while action is null', () => {
  assert.ok(!exists('dist', 'impressum/index.html'));
  assert.ok(!exists('dist', 'privacy/index.html'));
  assert.ok(!/<form/.test(read('dist', 'index.html')));
});
