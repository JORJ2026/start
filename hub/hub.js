// 1. Tune up: each button plays its open string.
(() => {
  const cache = {};
  let ctx = null;

  function note(midi) {                       // plucked string (Karplus-Strong)
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); }
    ctx.resume();
    if (!cache[midi]) {
      const sr = ctx.sampleRate, f = 440 * 2 ** ((midi - 69) / 12), len = Math.floor(sr * 3.2), period = sr / f - 0.5, n = Math.floor(period), frac = period - n;
      const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
      for (let i = 0; i <= n + 1; i++) d[i] = Math.random() * 2 - 1;
      for (let k = 0; k < 3; k++) for (let i = n + 1; i > 0; i--) d[i] = (d[i] + d[i - 1]) / 2;
      const a = i => d[i - n] * (1 - frac) + d[i - n - 1] * frac;      // fractional delay keeps it in tune
      for (let i = n + 2; i < len; i++) d[i] = 0.4985 * (a(i) + (i > n + 2 ? a(i - 1) : a(i)));
      let pk = 0; for (let i = 0; i < len; i++) pk = Math.max(pk, Math.abs(d[i]));
      for (let i = 0; i < len; i++) d[i] *= 0.4 / pk * Math.min(1, (len - i) / (sr * 0.3));
      cache[midi] = buf;
    }
    const s = ctx.createBufferSource(); s.buffer = cache[midi]; s.connect(ctx.destination); s.start();
  }

  document.querySelectorAll('.tune button').forEach(b => b.addEventListener('click', () => note(+b.dataset.midi)));
})();

// 2. The library: a list of everything, shelves of covers, and a page for each app.
(() => {
  const $ = (s, r = document) => r.querySelector(s), APPS = window.APPS, CATS = window.CATEGORIES, byId = Object.fromEntries(APPS.map(a => [a.id, a]));
  const el = (tag, o = {}, ...kids) => { const e = document.createElement(tag); for (const k in o) if (k === 'class') e.className = o[k]; else if (k in e) e[k] = o[k]; else e.setAttribute(k, o[k]); e.append(...kids.filter(Boolean)); return e; };
  const img = (n, lazy = true) => { const i = new Image(800, 450); i.alt = ''; if (lazy) i.loading = 'lazy'; i.src = `hub/shots/${n}.webp`; return i; };
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const RK = 'hub-recent', CK = 'hub-closed';
  const recent = () => (store.get(RK) || []).map(i => byId[i]).filter(Boolean).slice(0, 4);
  const verb = a => ['games', 'pets', 'sims'].includes(a.cat) ? 'Play' : 'Open';
  const view = $('#view'), side = $('#side'), q = $('#q'), cmp = $('#compare'), main = $('#main');
  const closed = new Set(store.get(CK) || []);

  for (const [id, name] of CATS) {
    const list = APPS.filter(a => a.cat === id), ul = el('ul', {}, ...list.map(a => el('li', {}, el('a', { href: '#' + a.id, 'data-id': a.id }, img(a.shots[0]), a.title))));
    const b = el('button', { type: 'button' }, name, el('span', {}, String(list.length))), s = el('section', { 'data-cat': id }, b, ul);
    const set = () => { ul.hidden = closed.has(id); b.setAttribute('aria-expanded', !ul.hidden); }; set();
    b.addEventListener('click', () => { closed.has(id) ? closed.delete(id) : closed.add(id); store.set(CK, [...closed]); set(); }); side.append(s);
  }

  const tile = (a, big) => el('a', { class: 'tile' + (big ? ' big' : ''), href: '#' + a.id }, img(a.shots[0], !big), el('span', {}, a.title));
  const shelf = (id, name, list, big) => el('section', { class: 'shelf' + (big ? ' first' : ''), id: 'shelf-' + id }, el('h2', {}, name), el('div', { class: 'tiles' }, ...list.map(a => tile(a, big))));
  const home = () => { const r = recent(); view.replaceChildren(...[r.length && shelf('recent', 'Recent', r, true), ...CATS.map(([id, n]) => shelf(id, n, APPS.filter(a => a.cat === id)))].filter(Boolean)); };
  const links = a => (a.links || []).map(([t, h]) => el('a', { href: h }, t));

  const page = a => {
    const hero = el('div', { class: 'hero' }, img(a.shots[0], false)), big = hero.firstChild;
    const act = el('div', { class: 'act' });
    if (a.href) { const p = el('a', { class: 'play', href: a.href }, verb(a)); p.addEventListener('click', () => store.set(RK, [a.id, ...(store.get(RK) || []).filter(x => x !== a.id)].slice(0, 8))); act.append(p); }
    for (const [label, k] of a.dl || []) { const mb = window.PACKAGES[k].reduce((s, p) => s + p.b, 0) / 1e6; act.append(el('button', { class: 'play dl', type: 'button', 'data-app': k }, `${label}, ${mb >= 1 ? Math.round(mb) + ' MB' : Math.round(mb * 1000) + ' KB'}`)); }
    const info = a.href ? el('dl', {}, el('dt', {}, 'Controller'), el('dd', {}, a.pad ? 'Built in' : 'Works through menus, pointer or keys')) : null; if (info) act.append(info);
    const shots = a.shots.length > 1 ? el('div', { class: 'shots' }, ...a.shots.map(s => { const b = el('button', { type: 'button', 'aria-label': 'Show this picture' }, img(s)); const on = () => { big.src = `hub/shots/${s}.webp`; }; b.addEventListener('click', on); b.addEventListener('focus', on); return b; })) : null;
    const more = links(a).length ? el('p', { class: 'more' }, ...links(a)) : null;
    const same = APPS.filter(x => x.cat === a.cat && x !== a), i = APPS.indexOf(a), near = same.filter(x => APPS.indexOf(x) > i).concat(same).slice(0, 4);
    view.replaceChildren(el('article', {}, hero, el('div', { class: 'body' }, el('h2', { class: 'name' }, a.title), act, el('p', { class: 'desc' }, a.desc), el('p', { class: 'tags' }, ...a.tags.map(t => el('span', {}, t))), a.note && el('p', { class: 'note' }, a.note), more, shots)), shelf('near', 'More in ' + CATS.find(c => c[0] === a.cat)[1], near));
    wireDownloads(view);
  };

  let first = true, from = null;
  const show = () => {
    const h = decodeURIComponent(location.hash.slice(1)), old = { apps: 'guitar', sims: 'sims' }, cat = old[h] || h, a = byId[h] || APPS.find(x => x.href && x.href.replace(/\/$/, '') === h); document.querySelectorAll('#side a').forEach(x => x.toggleAttribute('aria-current', !!a && x.dataset.id === a.id));
    if (q.value) { q.value = ''; filter(); }
    cmp.hidden = h !== 'compare';
    if (h === 'compare') { view.replaceChildren(); main.scrollTop = 0; scrollTo(0, 0); return; }
    if (a) { page(a); from = a.id; scrollTo(0, 0); main.scrollTop = 0; const c = $(`#side a[data-id="${a.id}"]`); if (c && c.offsetParent) { const s = $('aside'), r = c.getBoundingClientRect(), t = s.getBoundingClientRect(); if (r.top < t.top + 120 || r.bottom > t.bottom) side.scrollTop += r.top - t.top - t.height / 2; } if (!first) $('.play').focus({ preventScroll: true }); }
    else { home(); const s = $('#shelf-' + cat); if (s) s.scrollIntoView(); else { scrollTo(0, 0); main.scrollTop = 0; if (from) { const t = $(`.tile[href="#${from}"]`); if (t) { t.scrollIntoView({ block: 'center' }); t.focus({ preventScroll: true }); } } } }
    first = false;
  };
  const filter = () => {
    const w = q.value.toLowerCase().split(/\s+/).filter(Boolean), hits = new Set(APPS.filter(a => { const t = [a.title, a.desc, ...a.tags, CATS.find(c => c[0] === a.cat)[1]].join(' ').toLowerCase(); return w.every(x => t.includes(x)); }).map(a => a.id));
    side.querySelectorAll('section').forEach(s => { let n = 0; s.querySelectorAll('li').forEach(li => { li.hidden = !hits.has(li.firstChild.dataset.id); n += !li.hidden; }); s.hidden = !n; $('ul', s).hidden = !w.length && closed.has(s.dataset.cat); $('button span', s).textContent = n; });
    if (w.length) { cmp.hidden = true; const L = APPS.filter(a => hits.has(a.id)); view.replaceChildren(L.length ? shelf('found', `${L.length} found`, L) : el('p', { class: 'none' }, 'Nothing matches that search. Try a word like racing, drums or kids.')); }
  };
  q.addEventListener('input', () => { filter(); if (!q.value) { cmp.hidden = true; show(); } });
  addEventListener('hashchange', show); show();

  // controller: shoulder buttons jump between shelves, B goes back, Y searches, Menu is full screen
  const jump = d => { if (byId[location.hash.slice(1)]) { const a = byId[location.hash.slice(1)], i = (APPS.indexOf(a) + d + APPS.length) % APPS.length; location.hash = APPS[i].id; return; } const S = [...view.querySelectorAll('.shelf')], f = document.activeElement.closest && document.activeElement.closest('.shelf'), n = S[Math.max(0, Math.min(S.length - 1, (f ? S.indexOf(f) : -1) + d))]; if (n) { n.scrollIntoView(); $('.tile', n).focus({ preventScroll: true }); } };
  window.PAD_START = '#view .play, #view .tile';
  window.PAD_HOOKS = { 1: () => { if (location.hash && location.hash !== '#home') location.hash = 'home'; else if (q.value) { q.value = ''; show(); } }, 3: () => { q.focus(); q.select(); }, 4: () => jump(-1), 5: () => jump(1), 9: () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); } };
  const legend = () => { document.documentElement.classList.toggle('pad', [...navigator.getGamepads()].some(Boolean)); }; addEventListener('gamepadconnected', legend); addEventListener('gamepaddisconnected', legend); legend();
})();

// 3. Downloads: fetch the parts, check each one, join them and save the zip.
function wireDownloads(root) {
  const BASE = 'https://raw.githubusercontent.com/jackrose2029/bk/windows-downloads/';
  const msg = document.getElementById('dlmsg');
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

  async function part(app, p, signal, progress) {
    for (let attempt = 1; ; attempt++) {
      try {
        const r = await fetch(BASE + app + '/' + p.n, { signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const rd = r.body.getReader(), buf = new Uint8Array(p.b); let at = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; if (at + value.length > p.b) throw new Error('size'); buf.set(value, at); at += value.length; progress(at); }
        if (at !== p.b || hex(await crypto.subtle.digest('SHA-256', buf)) !== p.h) throw new Error('check');
        return new Blob([buf]);
      } catch (e) { if (signal.aborted || attempt === 3) throw e; await new Promise(f => setTimeout(f, 1500 * attempt)); }
    }
  }

  root.querySelectorAll('button[data-app]').forEach(b => {
    const app = b.dataset.app, parts = window.PACKAGES[app], label = b.textContent, total = parts.reduce((s, p) => s + p.b, 0), name = b.closest('article').querySelector('.name').textContent + (/Android/.test(app) ? ' for Android' : /iPhone/.test(app) ? ' for iPhone' : '');
    let ctl = null;
    b.addEventListener('click', async () => {
      if (ctl) { ctl.abort(); return; }
      ctl = new AbortController(); b.classList.add('busy'); msg.textContent = '';
      const show = n => { const pc = Math.floor(n / total * 100); b.style.setProperty('--p', pc + '%'); b.textContent = `${pc}%, cancel`; };
      show(0);
      try {
        const blobs = []; let done = 0;
        for (const p of parts) { blobs.push(await part(app, p, ctl.signal, n => show(done + n))); done += p.b; }
        const a = document.createElement('a'), url = URL.createObjectURL(new Blob(blobs, { type: 'application/zip' }));
        a.href = url; a.download = app + '.zip'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
        msg.textContent = `${name} downloaded. Look for ${app}.zip in your Downloads folder.`;
      } catch (e) {
        msg.textContent = ctl.signal.aborted ? `${name} download canceled.` : `${name} didn’t finish downloading. Check your connection and click Download again.`;
      }
      ctl = null; b.classList.remove('busy'); b.textContent = label;
    });
  });
}
