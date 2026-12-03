// Wpisuje karty projektów z projects.js na stałe do index.html.
// Uruchom z folderu strony:  node tools/build.js
// (pobiera z API GitHuba wersję i datę aktualizacji każdego projektu; bez internetu zostawia puste)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'projects.js'), 'utf8'), ctx);
const list = ctx.window.PROJECTS;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const both = (pl, en) => pl === en ? pl : `<span data-l="pl">${pl}</span><span data-l="en">${en}</span>`;
const t = v => (v && typeof v === 'object') ? both(esc(v.pl ?? v.en), esc(v.en ?? v.pl)) : esc(v);
const repoSlug = url => (String(url || '').match(/github\.com\/([^/]+\/[^/#?]+)/) || [])[1];
// Teksty podstron: **pogrubienie** i `kod`
const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const tm = v => (v && typeof v === 'object') ? both(md(v.pl ?? v.en), md(v.en ?? v.pl)) : md(v);
const plain = (v, lang) => (v && typeof v === 'object') ? (v[lang] ?? v.pl ?? v.en) : String(v ?? '');
const SITE = 'https://grayekk.github.io/';
const pageUrl = p => `projekt/${p.slug}/`;

const icons = {
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  gh: '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><use href="#gh"/></svg>',
  ext: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  dl: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/></svg>',
  web: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  more: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m0 0 6 6m-6-6 6-6"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  bulb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3"/></svg>'
};

// Wymiary obrazka (PNG/GIF) – żeby strona nie skakała przy ładowaniu.
function size(file) {
  const b = fs.readFileSync(path.join(root, file));
  if (b.toString('ascii', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('ascii', 0, 3) === 'GIF') return [b.readUInt16LE(6), b.readUInt16LE(8)];
  return [0, 0];
}

const month = (iso, lang) => new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(iso));

async function gh(url) {
  const headers = { 'User-Agent': 'grayekk-site-build', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN; // w GitHub Actions: wyższy limit zapytań
  const r = await fetch('https://api.github.com/' + url, { headers });
  return r.ok ? r.json() : null;
}

async function info(p) {
  const slug = repoSlug(p.repo);
  if (!slug) return {};
  try {
    const rel = await gh(`repos/${slug}/releases/latest`);
    if (rel) return { version: rel.tag_name, date: rel.published_at };
    const repo = await gh(`repos/${slug}`);
    return repo ? { date: repo.pushed_at } : {};
  } catch (e) {
    console.warn('  (bez danych z GitHuba dla ' + slug + ': ' + e.message + ')');
    return {};
  }
}

function meta(p, i) {
  const slug = repoSlug(p.repo);
  if (!slug) return '';
  const when = i.date ? both(esc(month(i.date, 'pl')), esc(month(i.date, 'en'))) : '';
  const label = i.version ? `<span class="ver">${esc(i.version)}</span>` : both('Aktualizacja', 'Updated');
  return `<p class="meta" data-repo="${esc(slug)}">${label}<span class="dot" aria-hidden="true">·</span><time datetime="${esc((i.date || '').slice(0, 10))}">${when}</time></p>`;
}

// Obrazek w dwóch wersjach językowych (albo jeden wspólny). base – ścieżka do katalogu głównego strony.
function pics(src, alt, base = '', lazy = true) {
  const s = typeof src === 'object' ? src : { pl: src, en: src };
  const img = lang => {
    const [w, h] = size(s[lang]);
    return `<img data-l="${lang}" src="${esc(base + s[lang])}" alt="${esc(plain(alt, lang))}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  };
  return s.pl === s.en ? img('pl').replace(' data-l="pl"', '') : img('pl') + img('en');
}

function shot(p, base = '', lazy = true) {
  const s = p.shot;
  if (!s) return '';
  return `<div class="shot shot-${esc(s.fit || 'cover')}">${pics({ pl: s.pl, en: s.en }, s.alt, base, lazy)}</div>`;
}

function card(p, i) {
  const name = esc(p.name);
  const initial = esc(String(p.name).charAt(0));
  const btn = (cls, href, icon, pl, en, sr = ` ${name}`) =>
    `<a class="btn ${cls}" href="${esc(href)}">${icon}${both(pl, en)}<span class="sr">${sr}</span></a>`;
  return `
    <li class="card">
      ${shot(p)}
      <div class="body">
      <div class="head">
        <div class="icon">${p.icon
          ? `<img src="${esc(p.icon)}" alt="" width="40" height="40" loading="lazy" data-f="${initial}" onerror="this.parentNode.textContent=this.dataset.f">`
          : initial}</div>
        <div><h3>${p.slug ? `<a href="${esc(pageUrl(p))}">${name}</a>` : name}</h3><p class="kind">${t(p.kind)}</p></div>
      </div>
      ${meta(p, i)}
      <p class="summary">${t(p.summary)}</p>
      ${p.features?.length ? `<ul class="features">${p.features.map(f => `<li>${icons.check}<span>${t(f)}</span></li>`).join('')}</ul>` : ''}
      ${p.tags?.length ? `<ul class="tags">${p.tags.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <div class="actions">
        ${p.open ? btn('btn-primary', p.open, icons.ext, 'Otwórz', 'Open') : ''}
        ${p.download ? btn('btn-primary', p.download, icons.dl, 'Pobierz', 'Download') : ''}
        ${p.slug || p.site ? btn('btn-ghost', p.slug ? pageUrl(p) : p.site, icons.web, 'Strona projektu', 'Website', ` – ${name}`) : ''}
        ${p.repo ? btn('btn-ghost', p.repo, icons.gh, 'Kod na GitHubie', 'Code on GitHub', ` – ${name}`) : ''}
      </div>
      </div>
    </li>`;
}

// Motyw podstrony: zmienne CSS (klucze zaczynające się od --), czcionki z Google Fonts i dodatkowy CSS
function theme(th) {
  if (!th) return '';
  const vars = Object.entries(th).filter(([k]) => k.startsWith('--')).map(([k, v]) => `${k}:${v}`).join(';');
  return (th.fonts ? `
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(th.fonts)}">` : '')
    + `
<style>:root{${vars}}${th.css || ''}</style>`;
}

// ---------- Podstrona projektu: projekt/<slug>/index.html ----------
function page(p, i, all, ghSymbol) {
  const P = p.page || {};
  const B = '../../';
  const name = esc(p.name);
  const initial = esc(String(p.name).charAt(0));
  const slug = repoSlug(p.repo);
  const url = SITE + pageUrl(p);
  const title = lang => `${p.name} – ${plain(p.kind, lang).toLowerCase()} | Grayekk`;
  const desc = esc(plain(p.summary, 'pl'));
  const ogImg = p.shot && /\.png$/i.test(p.shot.pl) ? SITE + p.shot.pl : SITE + 'og.png';
  const btn = (cls, href, icon, pl, en) => `<a class="btn ${cls}" href="${esc(href)}">${icon}${both(pl, en)}</a>`;
  const head = (id, pl, en) => `<div class="section-title"><h2 id="${id}-h">${both(pl, en)}</h2></div>`;

  // Sekcje i menu
  const nav = [];
  const sec = (id, pl, en, body) => { nav.push([id, pl, en]); return `\n  <section id="${id}" aria-labelledby="${id}-h">\n    ${head(id, pl, en)}\n    ${body}\n  </section>`; };
  let out = '';
  if (P.intro?.length) out += sec('opis', 'Opis', 'About', `<div class="intro">${P.intro.map(x => `<p>${tm(x)}</p>`).join('')}</div>`);
  if (P.groups?.length) out += sec('funkcje', 'Funkcje', 'Features', `<div class="groups">${P.groups.map((g, k) => `
      <article class="group">
        <h3><span class="n" aria-hidden="true">${String(k + 1).padStart(2, '0')}</span>${tm(g.title)}</h3>
        <ul>${g.items.map(x => `<li>${icons.check}<div><b>${tm(x.t)}</b>${x.d ? `<p>${tm(x.d)}</p>` : ''}</div></li>`).join('')}</ul>
      </article>`).join('')}
    </div>`);
  if (P.gallery?.length) out += sec('zrzuty', 'Zrzuty ekranu', 'Screenshots', `<div class="gallery">${P.gallery.map(g => `
      <figure${g.wide ? ' class="wide"' : ''}><button type="button" aria-label="${esc(plain(g.alt, 'pl'))}">${pics(g.src, g.alt, B)}</button>${g.cap ? `<figcaption>${tm(g.cap)}</figcaption>` : ''}</figure>`).join('')}
    </div>`);
  if (P.table) {
    const T = P.table;
    const cell = c => { const s = plain(c, 'pl'); return `<td${/^✓/.test(s) ? ' class="ok"' : ''}>${tm(c)}</td>`; };
    out += sec('urzadzenia', plain(T.title, 'pl'), plain(T.title, 'en'), `${T.lead ? `<p class="lead-s">${tm(T.lead)}</p>` : ''}
    <div class="table"><table>
      <thead><tr>${T.head.map(h => `<th scope="col">${tm(h)}</th>`).join('')}</tr></thead>
      <tbody>${T.rows.map(r => `\n        <tr>${r.map(cell).join('')}</tr>`).join('')}
      </tbody>
    </table></div>${T.note ? `\n    <p class="table-note">${tm(T.note)}</p>` : ''}`);
  }
  if (P.install) {
    const I = P.install;
    const it = I.title || { pl: 'Instalacja', en: 'Installation' };
    out += sec('instalacja', plain(it, 'pl'), plain(it, 'en'), `<div class="install">
      ${I.code ? `<div class="code"><pre>${esc(I.code)}</pre><button type="button">${icons.copy}<span data-l="pl">Kopiuj</span><span data-l="en">Copy</span></button></div>` : ''}
      ${I.steps?.length ? `<ol class="steps">${I.steps.map(s => `<li><span>${tm(s)}</span></li>`).join('')}</ol>` : ''}
      ${I.note ? `<p class="callout">${tm(I.note)}</p>` : ''}
    </div>`);
  }
  if (P.privacy?.length) out += sec('prywatnosc', 'Prywatność', 'Privacy', `<ul class="privacy">${P.privacy.map(x => `<li>${icons.shield}<span>${tm(x)}</span></li>`).join('')}</ul>`);

  const others = all.filter(o => o !== p && o.slug);
  const primary = p.open ? btn('btn-primary', p.open, icons.ext, 'Otwórz', 'Open') : p.download ? btn('btn-primary', p.download, icons.dl, 'Pobierz', 'Download') : '';

  return `<!doctype html>
<html lang="pl" class="t-${esc(p.slug)}" data-title-pl="${esc(title('pl'))}" data-title-en="${esc(title('en'))}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<!-- Ten plik generuje: node tools/build.js (z projects.js). Nie edytuj go ręcznie. -->
<title>${esc(title('pl'))}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0b0b0c">
<link rel="canonical" href="${url}">
<link rel="icon" href="${B}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${B}apple-touch-icon.png" type="image/png" sizes="180x180">
<link rel="apple-touch-icon" href="${B}apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Grayekk">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title('pl'))}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:locale" content="pl_PL">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<script>
  (function () {
    var s = null;
    try { s = localStorage.getItem('lang'); } catch (e) {}
    if (s !== 'pl' && s !== 'en') s = (navigator.languages || [navigator.language || '']).some(function (l) { return /^pl\\b/i.test(l); }) ? 'pl' : 'en';
    document.documentElement.lang = s;
  })();
</script>
<link rel="stylesheet" href="../style.css">${theme(p.theme)}
<script src="../page.js" defer></script>
</head>
<body>
${ghSymbol}

<header class="wrap">
  <div class="top">
    <a class="back" href="${B}#projekty">${icons.back}<i aria-hidden="true"></i><b>Grayekk</b><span class="sr"> – </span><span data-l="pl">wszystkie projekty</span><span data-l="en">all projects</span></a>
    <div class="lang" role="group" aria-label="Język / Language">
      <button type="button" data-lang="pl" lang="pl" aria-label="Polski">PL</button>
      <button type="button" data-lang="en" lang="en" aria-label="English">EN</button>
    </div>
  </div>
  <div class="hero">
    <div>
      <div class="hero-head">
        <div class="icon">${p.icon ? `<img src="${esc(p.icon)}" alt="" width="52" height="52" data-f="${initial}" onerror="this.parentNode.textContent=this.dataset.f">` : initial}</div>
        <div><p class="kind">${t(p.kind)}</p><h1>${name}</h1></div>
      </div>
      ${meta(p, i)}
      <p class="lead">${t(p.summary)}</p>
      <div class="actions">
        ${primary}
        ${p.repo ? btn('btn-ghost', p.repo, icons.gh, 'Kod na GitHubie', 'Code on GitHub') : ''}
        ${p.site ? btn('btn-ghost', p.site, icons.ext, 'Strona aplikacji', 'App website') : ''}
      </div>
      ${p.tags?.length ? `<ul class="tags">${p.tags.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
    </div>
    ${shot(p, B, false)}
  </div>
</header>
${P.stats?.length ? `
<div class="wrap"><ul class="stats">${P.stats.map(s => `<li><b>${t(s.v)}</b><span>${t(s.l)}</span></li>`).join('')}</ul></div>` : ''}
${nav.length > 1 ? `
<nav class="subnav" aria-label="Sekcje / Sections"><div class="wrap"><ul>${nav.map(([id, pl, en]) => `<li><a href="#${id}">${both(esc(pl), esc(en))}</a></li>`).join('')}</ul></div></nav>` : ''}

<main class="wrap">${out}

  <section class="ideas" aria-labelledby="ideas-h">
    <h2 id="ideas-h"><span data-l="pl">Masz pomysł albo coś nie działa?</span><span data-l="en">Got an idea or found a bug?</span></h2>
    <p><span data-l="pl">Napisz na GitHubie, czego brakuje albo co się psuje. Czytam każde zgłoszenie.</span><span data-l="en">Tell me on GitHub what’s missing or what breaks. I read every report.</span></p>
    <div class="actions">
      ${primary}
      ${slug ? `<a class="btn btn-ghost" href="https://github.com/${esc(slug)}/issues/new">${icons.bulb}<span data-l="pl">Zgłoś pomysł lub błąd</span><span data-l="en">Suggest an idea or report a bug</span></a>` : ''}
    </div>
  </section>
${others.length ? `
  <section aria-labelledby="inne-h">
    ${head('inne', 'Inne projekty', 'Other projects')}
    <ul class="others">${others.map(o => `
      <li><a href="${B}${esc(pageUrl(o))}"><span class="icon">${o.icon ? `<img src="${esc(o.icon)}" alt="" width="34" height="34" loading="lazy">` : esc(o.name.charAt(0))}</span><span><b>${esc(o.name)}</b><small>${t(o.kind)}</small></span>${icons.more}</a></li>`).join('')}
    </ul>
  </section>` : ''}
${P.note ? `
  <p class="disclaimer">${tm(P.note)}</p>` : ''}
</main>

<dialog class="zoom" aria-label="Zrzut ekranu / Screenshot"><form method="dialog"><button aria-label="Zamknij / Close">×</button></form><img alt=""></dialog>

<footer>
  <div class="wrap">
    <span>© <span id="year">2026</span> <a href="${B}">Grayekk</a></span>
    <a href="https://github.com/Grayekk">
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><use href="#gh"/></svg>
      github.com/Grayekk
    </a>
  </div>
</footer>
</body>
</html>
`;
}

const plCount = n => n + ' ' + (n === 1 ? 'projekt' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 'projekty' : 'projektów');

function replaceBlock(html, name, content) {
  const re = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!re.test(html)) throw new Error('Brak znaczników ' + name + ' w index.html');
  return html.replace(re, `$1${content}\n    $2`);
}

(async () => {
  const infos = await Promise.all(list.map(info));
  const file = path.join(root, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  // Podstrony projektów
  const ghSymbol = (html.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/) || [''])[0];
  const pages = list.filter(p => p.slug);
  for (const p of pages) {
    const dir = path.join(root, 'projekt', p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(p, infos[list.indexOf(p)], list, ghSymbol));
  }
  // Mapa strony dla wyszukiwarek
  fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + [SITE, ...pages.map(p => SITE + pageUrl(p))].map(u => '  <url><loc>' + u + '</loc></url>\n').join('') + '</urlset>\n');
  html = replaceBlock(html, 'PROJECTS', list.map((p, k) => card(p, infos[k])).join(''));
  html = replaceBlock(html, 'COUNT', both(plCount(list.length), list.length + (list.length === 1 ? ' project' : ' projects')));
  html = replaceBlock(html, 'IDEAS', list.filter(p => repoSlug(p.repo)).map(p =>
    `\n      <a class="btn btn-ghost" href="https://github.com/${esc(repoSlug(p.repo))}/issues/new">${icons.bulb}${esc(p.name)}</a>`).join(''));
  const names = list.map(p => p.name);
  const joined = (and) => names.length > 1 ? names.slice(0, -1).join(', ') + ' ' + and + ' ' + names.at(-1) : names[0];
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1Darmowe i otwarte projekty Grayekk: ${esc(joined('i'))}.$2`)
             .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1Darmowe i otwarte projekty: ${esc(joined('i'))}.$2`);
  fs.writeFileSync(file, html);
  list.forEach((p, k) => console.log(`${p.name}: ${infos[k].version || '-'} ${infos[k].date || '(brak daty)'}`));
  console.log('index.html zaktualizowany, podstrony: ' + pages.map(p => 'projekt/' + p.slug + '/').join(', '));
})();
