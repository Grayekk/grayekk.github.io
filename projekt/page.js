// Podstrony projektów: przełącznik języka, aktualna wersja z GitHuba, kopiowanie komendy, powiększanie zrzutów i podświetlanie menu sekcji.
(() => {
  const root = document.documentElement;
  const TITLE = { pl: root.dataset.titlePl, en: root.dataset.titleEn };

  function setLang(lang) {
    root.lang = lang;
    if (TITLE[lang]) document.title = TITLE[lang];
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
    setLang(b.dataset.lang);
  }));
  setLang(root.lang === 'en' ? 'en' : 'pl');
  document.getElementById('year').textContent = new Date().getFullYear();

  const span = (l, text) => { const s = document.createElement('span'); s.dataset.l = l; s.textContent = text; return s; };
  const month = (iso, l) => new Intl.DateTimeFormat(l, { month: 'long', year: 'numeric' }).format(new Date(iso));

  // Wersja i data – ta sama pamięć (gh:<repo>, 10 minut) co na stronie głównej
  const el = document.querySelector('.meta[data-repo]');
  if (el) {
    const slug = el.dataset.repo, TTL = 10 * 60 * 1000;
    const show = d => {
      if (d && d.date) {
        const ver = el.querySelector('.ver');
        if (ver && d.version) ver.textContent = d.version;
        const time = el.querySelector('time');
        if (time.dateTime !== d.date.slice(0, 10) || !time.textContent) {
          time.dateTime = d.date.slice(0, 10);
          time.replaceChildren(span('pl', month(d.date, 'pl')), span('en', month(d.date, 'en')));
        }
      }
      const iso = el.querySelector('time')?.dateTime;
      const fresh = el.querySelector('.ver') && iso && Date.now() - new Date(iso) < 14 * 864e5;
      let badge = el.querySelector('.new');
      if (fresh && !badge) { badge = document.createElement('span'); badge.className = 'new'; badge.append(span('pl', 'Nowa wersja'), span('en', 'New release')); el.append(badge); }
      if (!fresh && badge) badge.remove();
    };
    let c = null;
    try { c = JSON.parse(localStorage.getItem('gh:' + slug)); } catch (e) {}
    show(c && c.d);
    if (!c || Date.now() - c.t > TTL) (async () => {
      try {
        const get = u => fetch('https://api.github.com/repos/' + slug + u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null);
        const rel = await get('/releases/latest');
        const repo = rel ? null : await get('');
        const d = rel ? { version: rel.tag_name, date: rel.published_at } : repo ? { date: repo.pushed_at } : null;
        if (d) { try { localStorage.setItem('gh:' + slug, JSON.stringify({ t: Date.now(), d })); } catch (e) {} show(d); }
      } catch (e) {}
    })();
  }

  // Kopiowanie komendy instalacji
  document.querySelectorAll('.code button').forEach(b => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent);
      b.classList.add('done');
      setTimeout(() => b.classList.remove('done'), 2000);
    } catch (e) {}
  }));

  // Powiększanie zrzutów ekranu
  const dlg = document.querySelector('dialog.zoom');
  if (dlg) {
    const big = dlg.querySelector('img');
    document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
      const img = [...b.querySelectorAll('img')].find(i => i.offsetParent !== null) || b.querySelector('img');
      big.src = img.currentSrc || img.src; big.alt = img.alt;
      dlg.showModal();
    }));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }

  // Podświetlenie aktualnej sekcji w menu
  const links = [...document.querySelectorAll('.subnav a')];
  if (links.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(a => { const s = document.querySelector(a.hash); if (s) io.observe(s); });
  }
})();
