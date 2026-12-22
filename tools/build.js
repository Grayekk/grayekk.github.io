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
        <div><h3>${p.slug || p.site ? `<a href="${esc(p.slug ? pageUrl(p) : p.site)}">${name}</a>` : name}</h3><p class="kind">${t(p.kind)}</p></div>
      </div>
      ${meta(p, i)}
      <p class="summary">${t(p.summary)}</p>
      ${p.features?.length ? `<ul class="features">${p.features.map(f => `<li>${icons.check}<span>${t(f)}</span></li>`).join('')}</ul>` : ''}
      ${p.tags?.length ? `<ul class="tags">${p.tags.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <div class="actions">
        ${p.open ? btn('btn-primary', p.open, icons.ext, 'Otwórz', 'Open') : ''}
        ${p.download ? btn('btn-primary', p.download, icons.dl, 'Pobierz', 'Download') : ''}
        ${p.slug || p.site ? btn('btn-ghost', p.slug ? pageUrl(p) : p.site, icons.more, 'Więcej', 'Details', `: ${name}`) : ''}
        ${p.repo ? `<a class="btn btn-ghost btn-icon" href="${esc(p.repo)}" title="GitHub">${icons.gh}<span class="sr">${both('Kod na GitHubie', 'Code on GitHub')}: ${name}</span></a>` : ''}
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

// ---------- Podstrona projektu: projekt/<slug>/index.html (układ jak strona WattWatch) ----------
// Ikony kart funkcji (24×24, obrys)
const FEAT = {
  speed: '<path d="M12 14l4-4"/><path d="M3.3 17a9 9 0 1 1 17.4 0"/><circle cx="12" cy="14" r="1.6"/>',
  pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
  theater: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 9h20"/>',
  mini: '<rect x="2" y="4" width="20" height="16" rx="2"/><rect x="12" y="12" width="7" height="5" rx="1"/>',
  live: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>',
  thumb: '<path d="M7 14V3M17 14.8 15.8 20a2 2 0 0 1-2 1.6 1.6 1.6 0 0 1-1.6-1.8L13 15H5.6a2 2 0 0 1-2-2.3l1.3-8A2 2 0 0 1 6.9 3H17a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  eyeoff: '<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a17 17 0 0 1-2.2 3.4M6.6 6.6A17 17 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 3-4 3h-2a2 2 0 0 0-1 3.7c.6.5.5 3.3-3 3.3Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11"/><circle cx="5" cy="18" r="1"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  map: '<path d="m9 4-6 3v13l6-3 6 3 6-3V4l-6 3z"/><path d="M9 4v13M15 7v13"/>',
  save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  widget: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h6M7 13h10M7 16h4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  cursor: '<path d="m4 4 7 17 2.5-7.5L21 11z"/>',
  bar: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h.01M9 6.5h.01"/>',
  unwrap: '<path d="M15 3h6v6M21 3l-9 9"/><path d="M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>',
  tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.8-2.5L14 9V3"/><path d="M7 15h10"/>'
};
const ficon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FEAT[name] || FEAT.check}</svg>`;
const hl = v => (v && typeof v === 'object')
  ? both(md(v.pl ?? v.en).replace(/\*(.+?)\*/g, '<em>$1</em>'), md(v.en ?? v.pl).replace(/\*(.+?)\*/g, '<em>$1</em>'))
  : md(v).replace(/\*(.+?)\*/g, '<em>$1</em>');

// Krótki skrót zawartości pliku – zmienia się razem z plikiem
const ver = file => require('crypto').createHash('md5').update(fs.readFileSync(path.join(root, file))).digest('hex').slice(0, 8);

function page(p, i, all, ghSymbol) {
  const P = p.page || {};
  const B = '../../';
  const name = esc(p.name);
  const slug = repoSlug(p.repo);
  const url = SITE + pageUrl(p);
  const title = lang => `${p.name} · ${plain(p.kind, lang).toLowerCase()} · Grayekk`;
  const desc = esc(plain(p.lead || p.summary, 'pl'));
  const ogImg = p.shot && /\.png$/i.test(p.shot.pl) ? SITE + p.shot.pl : SITE + 'og.png';
  const gh = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><use href="#gh"/></svg>';
  const appsIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
  const primary = p.open
    ? `<a class="btn btn-primary" href="${esc(p.open)}">${icons.ext}<span data-l="pl">Otwórz ${name}</span><span data-l="en">Open ${name}</span></a>`
    : p.download ? `<a class="btn btn-primary" href="${esc(p.download)}">${icons.dl}<span data-l="pl">Pobierz ${name}</span><span data-l="en">Download ${name}</span></a>` : '';
  const source = p.repo ? `<a class="btn btn-ghost" href="${esc(p.repo)}">${gh}<span data-l="pl">Kod źródłowy</span><span data-l="en">Source code</span></a>` : '';
  const head = (h, sub) => `<h2>${hl(h)}</h2>${sub ? `\n      <p class="sub">${tm(sub)}</p>` : ''}`;
  const hero = P.hero || (p.shot && { src: { pl: p.shot.pl, en: p.shot.en }, alt: p.shot.alt });
  const heroWide = hero && size(typeof hero.src === 'object' ? hero.src.pl : hero.src)[0] > 700;

  // Wersja i data (odświeża je page.js), potem stały dopisek
  const when = i.date ? both(esc(month(i.date, 'pl')), esc(month(i.date, 'en'))) : '';
  const metaLine = `<div class="meta"${slug ? ` data-repo="${esc(slug)}"` : ''}>${i.version ? `<span class="ver">${esc(i.version)}</span>` : both('Aktualizacja', 'Updated')}<span class="dot" aria-hidden="true">·</span><time datetime="${esc((i.date || '').slice(0, 10))}">${when}</time>${P.meta ? `<span><span aria-hidden="true">· </span>${tm(P.meta)}</span>` : ''}${p.formerly ? `<span><span aria-hidden="true">· </span>${both('Wcześniej: ' + esc(p.formerly), 'Formerly: ' + esc(p.formerly))}</span>` : ''}</div>`;

  let out = '';
  let alt = true; // sekcje na zmianę: ciemniejsze / jaśniejsze tło
  const section = (id, body, cls = '') => { const c = [alt ? 'alt' : '', cls].filter(Boolean).join(' '); alt = !alt; return `\n  <section${id ? ` id="${id}"` : ''}${c ? ` class="${c}"` : ''}>\n    <div class="wrap">\n      ${body}\n    </div>\n  </section>\n`; };

  if (P.look) out += section('look', `${head(P.look.title, P.look.sub)}
      <div class="gallery">${P.look.items.map(x => `
        <figure>
          <button type="button" class="media" aria-label="${esc(plain(x.alt, 'pl'))}">${pics(x.src, x.alt, B)}</button>
          <figcaption><b>${tm(x.t)}</b>${x.d ? tm(x.d) : ''}</figcaption>
        </figure>`).join('')}
      </div>${P.look.wide ? `
      <button type="button" class="spot-wide" aria-label="${esc(plain(P.look.wide.alt, 'pl'))}">${pics(P.look.wide.src, P.look.wide.alt, B)}</button>` : ''}`);
  if (P.features) out += section('features', `${head(P.features.title, P.features.sub)}
      <div class="grid">${P.features.items.map(x => `
        <div class="feat"><div class="ic">${ficon(x.icon)}</div>
          <h3>${tm(x.t)}</h3>
          <p>${tm(x.d)}</p></div>`).join('')}
      </div>`);
  if (P.cards) {
    const C = P.cards;
    out += section('devices', `${head(C.title, C.sub)}
      <div class="brands">${C.items.map(x => `
        <div class="brand-card"><h3>${tm(x.t)}${x.ok ? ` <span class="tag">✓ ${both('sprawdzone', 'tested')}</span>` : ''}</h3>
          <p>${tm(x.d)}</p></div>`).join('')}
      </div>${C.note ? `
      <p class="note">${tm(C.note)}</p>` : ''}`);
  }
  if (P.spotlight) {
    const S = P.spotlight;
    out += section('more', `<div class="spot${S.img ? '' : ' no-img'}">
        ${S.img ? `<div class="pic">${pics(S.img.src, S.img.alt, B)}</div>` : ''}
        <div>
          ${head(S.title, S.sub)}
          ${S.points?.length ? `<ul>${S.points.map(x => `<li><span>${tm(x)}</span></li>`).join('')}</ul>` : ''}
        </div>
      </div>${S.wide ? `
      <button type="button" class="spot-wide" aria-label="${esc(plain(S.wide.alt, 'pl'))}">${pics(S.wide.src, S.wide.alt, B)}</button>` : ''}`);
  }
  if (P.install) {
    const I = P.install;
    out += section('install', `${head(I.title || { pl: 'Instalacja', en: 'Installation' }, I.sub)}
      <div class="install">
        ${I.code ? `<div class="code"><code>${esc(I.code)}</code><button type="button"><span data-l="pl">Kopiuj</span><span data-l="en">Copy</span></button></div>` : ''}
        ${I.steps?.length ? `<ol class="steps">${I.steps.map(s => `<li><span>${tm(s)}</span></li>`).join('')}</ol>` : ''}
        ${[].concat(I.note || []).map(n => `<p class="callout">${tm(n)}</p>`).join('')}
      </div>`);
  }
  if (P.final) out += section('', `${head(P.final.title, P.final.sub)}
      <div class="cta">
        ${primary}
        ${(P.final.links || []).map(l => `<a class="btn btn-ghost" href="${esc(l.href)}">${tm(l.t)}</a>`).join('\n        ')}
        ${slug ? `<a class="btn btn-ghost" href="https://github.com/${esc(slug)}/issues/new/choose">${icons.bulb}<span data-l="pl">Zgłoś pomysł lub błąd</span><span data-l="en">Suggest an idea or report a bug</span></a>` : ''}
      </div>`, 'final');

  // Inne aplikacje: podstrona, własna strona albo link do aplikacji
  const others = all.filter(o => o !== p);
  const link = o => o.slug ? B + pageUrl(o) : o.site || o.open || o.repo;
  if (others.length) out += section('apps', `<div class="apps-head">
        <h2><span data-l="pl">Inne moje aplikacje</span><span data-l="en">More of my apps</span></h2>
        <a href="${B}#projekty"><span data-l="pl">Wszystkie projekty →</span><span data-l="en">All projects →</span></a>
      </div>
      <p class="sub"><span data-l="pl">Też za darmo i z otwartym kodem.</span><span data-l="en">Also free and open source.</span></p>
      <ul class="others">${others.map(o => `
        <li><a href="${esc(link(o))}">${o.icon ? `<img src="${esc(o.icon)}" alt="" width="52" height="52" loading="lazy">` : ''}<span><b>${esc(o.name)}</b><small>${t(o.kind)}</small></span><svg class="go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg></a></li>`).join('')}
      </ul>`);

  return `<!doctype html>
<html lang="pl" data-title-pl="${esc(title('pl'))}" data-title-en="${esc(title('en'))}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<!-- Ten plik generuje: node tools/build.js (z projects.js). Nie edytuj go ręcznie. -->
<title>${esc(title('pl'))}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="${esc(p.theme?.['--bg'] || '#0f1114')}">
<link rel="canonical" href="${url}">
<link rel="icon" href="${esc(p.icon || B + 'favicon.svg')}">
<link rel="apple-touch-icon" href="${esc(p.icon || B + 'apple-touch-icon.png')}">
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
<link rel="stylesheet" href="../style.css?v=${ver('projekt/style.css')}">${theme(p.theme)}
<script src="../page.js?v=${ver('projekt/page.js')}" defer></script>
</head>
<body>
${ghSymbol}

<header>
  <div class="wrap">
    <a class="brand" href="#">${p.icon ? `<img src="${esc(p.icon)}" alt="" width="28" height="28">` : ''}${name}</a>
    <nav aria-label="Menu">
      ${P.features ? `<a class="hide-s" href="#features"><span data-l="pl">Funkcje</span><span data-l="en">Features</span></a>` : ''}
      ${P.cards ? `<a class="hide-s" href="#devices">${tm(P.cards.nav || P.cards.title)}</a>` : ''}
      ${P.install ? `<a class="hide-s" href="#install">${both(esc(plain(P.install.title || { pl: 'Instalacja', en: 'Installation' }, 'pl')), esc(plain(P.install.title || { pl: 'Instalacja', en: 'Installation' }, 'en')))}</a>` : ''}
      ${p.repo ? `<a class="hide-s" href="${esc(p.repo)}">GitHub</a>` : ''}
      <a class="apps" href="${B}#projekty">${appsIcon}<span><span data-l="pl">Inne aplikacje</span><span data-l="en">Other apps</span></span></a>
      <span class="lang" role="group" aria-label="Język / Language">
        <button type="button" data-lang="pl" lang="pl" aria-label="Polski">PL</button>
        <button type="button" data-lang="en" lang="en" aria-label="English">EN</button>
      </span>
    </nav>
  </div>
</header>

<main>
  <div class="hero">
    <div class="wrap">
      <div>
        ${p.icon ? `<img class="logo" src="${esc(p.icon)}" alt="${name}" width="84" height="84">` : ''}
        ${P.eyebrow ? `<span class="eyebrow"><b>●</b> ${tm(P.eyebrow)}</span>` : ''}
        <h1>${P.headline ? hl(P.headline) : name}</h1>
        <p class="lead">${tm(P.lead || p.summary)}</p>
        <div class="cta">
          ${primary}
          ${source}
        </div>
        ${metaLine}${P.cmd ? `
        <div class="cmd">
          <p>${tm(P.cmd.intro)}</p>
          <div class="code"><code>${esc(P.cmd.code)}</code><button type="button"><span data-l="pl">Kopiuj</span><span data-l="en">Copy</span></button></div>
        </div>` : ''}
      </div>
      ${hero ? `<div class="shot${heroWide ? ' wide' : ''}">${pics(hero.src, hero.alt, B, false)}</div>` : ''}
    </div>
  </div>
${out}</main>

<dialog class="zoom" aria-label="Zrzut ekranu / Screenshot"><form method="dialog"><button aria-label="Zamknij / Close">×</button></form><img alt=""></dialog>

<footer>
  <div class="wrap">
    <span>© <span id="year">2026</span> <a href="https://github.com/Grayekk">Grayekk</a> · <a href="${B}"><span data-l="pl">Wszystkie aplikacje</span><span data-l="en">All apps</span></a></span>
    ${P.note ? `<span>${tm(P.note)}</span>` : ''}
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
    `\n      <a class="btn btn-ghost" href="https://github.com/${esc(repoSlug(p.repo))}/issues/new/choose">${icons.bulb}${esc(p.name)}</a>`).join(''));
  const names = list.map(p => p.name);
  const joined = (and) => names.length > 1 ? names.slice(0, -1).join(', ') + ' ' + and + ' ' + names.at(-1) : names[0];
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1Darmowe i otwarte projekty Grayekk: ${esc(joined('i'))}.$2`)
             .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1Darmowe i otwarte projekty: ${esc(joined('i'))}.$2`);
  fs.writeFileSync(file, html);
  list.forEach((p, k) => console.log(`${p.name}: ${infos[k].version || '-'} ${infos[k].date || '(brak daty)'}`));
  console.log('index.html zaktualizowany, podstrony: ' + pages.map(p => 'projekt/' + p.slug + '/').join(', '));
})();
