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

const icons = {
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  gh: '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><use href="#gh"/></svg>',
  ext: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  dl: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/></svg>',
  web: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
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

function shot(p) {
  const s = p.shot;
  if (!s) return '';
  const img = lang => {
    const [w, h] = size(s[lang]);
    return `<img data-l="${lang}" src="${esc(s[lang])}" alt="${esc(s.alt?.[lang] ?? '')}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
  };
  return `<div class="shot shot-${esc(s.fit || 'cover')}">${s.pl === s.en ? img('pl').replace(' data-l="pl"', '') : img('pl') + img('en')}</div>`;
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
        <div><h3>${name}</h3><p class="kind">${t(p.kind)}</p></div>
      </div>
      ${meta(p, i)}
      <p class="summary">${t(p.summary)}</p>
      ${p.features?.length ? `<ul class="features">${p.features.map(f => `<li>${icons.check}<span>${t(f)}</span></li>`).join('')}</ul>` : ''}
      ${p.tags?.length ? `<ul class="tags">${p.tags.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <div class="actions">
        ${p.open ? btn('btn-primary', p.open, icons.ext, 'Otwórz', 'Open') : ''}
        ${p.download ? btn('btn-primary', p.download, icons.dl, 'Pobierz', 'Download') : ''}
        ${p.repo ? btn('btn-ghost', p.repo, icons.gh, 'Kod na GitHubie', 'Code on GitHub', ` – ${name}`) : ''}
        ${p.site ? btn('btn-ghost', p.site, icons.web, 'Strona projektu', 'Website', ` – ${name}`) : ''}
      </div>
      </div>
    </li>`;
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
  console.log('index.html zaktualizowany.');
})();
