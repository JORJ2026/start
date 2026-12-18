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

const SHOT = n => `hub/shots/${n}.webp`;
const items = [...document.querySelectorAll('.item')];
const tagsOf = it => [...it.querySelectorAll('.tags span')].map(t => { const s = document.createElement('span'); s.textContent = t.textContent; return s; });
const picture = n => { const i = new Image(800, 450); i.src = SHOT(n); i.alt = ''; return i; };

// 2. Featured: built from the list items marked data-feature.
(() => {
  const box = document.getElementById('featured'), list = items.filter(i => i.hasAttribute('data-feature')), slide = box.querySelector('.slide');
  const big = slide.querySelector('.big'), thumbs = slide.querySelector('.thumbs'), dots = box.querySelector('.dots');
  let at = 0;
  const show = n => {
    at = (n + list.length) % list.length;
    const it = list[at], link = it.querySelector('h3 a'), shots = it.dataset.shots.split(' ');
    slide.href = link.getAttribute('href');
    slide.querySelector('strong').textContent = link.textContent;
    slide.querySelector('.txt').textContent = it.querySelector('.desc').textContent;
    slide.querySelector('.tags').replaceChildren(...tagsOf(it).slice(0, 2));
    big.src = SHOT(shots[0]);
    thumbs.replaceChildren(...shots.slice(0, 4).map((s, i) => {
      const t = picture(s); if (!i) t.className = 'on';
      t.addEventListener('pointerenter', () => { big.src = SHOT(s); thumbs.querySelectorAll('img').forEach(x => x.classList.toggle('on', x === t)); });
      return t;
    }));
    [...dots.children].forEach((d, i) => d.toggleAttribute('aria-current', i === at));
  };
  list.forEach((it, i) => { const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Show ' + it.querySelector('h3').textContent); d.addEventListener('click', () => show(i)); dots.append(d); });
  box.querySelector('.prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.next').addEventListener('click', () => show(at + 1));
  show(0); box.hidden = false;
})();

// 3. The list: category tabs, search, and a preview of the item you point at.
(() => {
  const q = document.getElementById('q'), none = document.getElementById('none'), pane = document.querySelector('.pane'), cmp = document.querySelector('.compare');
  const tabs = [...document.querySelectorAll('nav a')], secs = [...document.querySelectorAll('.list section')];
  let cat = 'all';
  const preview = it => {
    items.forEach(i => i.classList.toggle('on', i === it));
    if (!it) { pane.replaceChildren(); return; }
    const t = document.createElement('strong'), g = document.createElement('div'), p = document.createElement('p');
    t.textContent = it.querySelector('h3').textContent; g.className = 'tags'; g.append(...tagsOf(it)); p.textContent = it.querySelector('.desc').textContent;
    pane.replaceChildren(t, g, p, ...it.dataset.shots.split(' ').slice(0, 3).map(picture));
  };
  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let first = null;
    secs.forEach(s => {
      const inCat = words.length || cat === 'all' || s.dataset.cat === cat;      // a search looks through every category
      let any = false;
      s.querySelectorAll('.item').forEach(it => {
        const text = (it.textContent + ' ' + s.querySelector('h2').textContent).toLowerCase(), ok = inCat && words.every(w => text.includes(w));
        it.hidden = !ok; if (ok) { any = true; first = first || it; }
      });
      s.hidden = !any;
    });
    tabs.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + (words.length ? 'all' : cat)));
    const cur = tabs.find(a => a.hasAttribute('aria-current')), nav = cur.parentElement; nav.scrollLeft = cur.offsetLeft - nav.offsetLeft - 40;
    none.hidden = !!first; cmp.hidden = !!words.length || !(cat === 'all' || cat === 'videos');
    preview(first);
  };
  const route = () => { const h = location.hash.slice(1); cat = secs.some(s => s.dataset.cat === h) ? h : 'all'; if (h) q.value = ''; apply(); };
  tabs.forEach(a => a.addEventListener('click', () => { q.value = ''; if (a.hash === location.hash) apply(); }));
  addEventListener('hashchange', route);
  q.addEventListener('input', apply);
  items.forEach(it => { it.addEventListener('pointerenter', () => preview(it)); it.addEventListener('focusin', () => preview(it)); });
  route();
})();

// 4. Downloads: fetch the parts, check each one, join them and save the zip.
(() => {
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

  document.querySelectorAll('button[data-app]').forEach(b => {
    const app = b.dataset.app, parts = window.PACKAGES[app], label = b.textContent, total = parts.reduce((s, p) => s + p.b, 0), name = b.closest('li').querySelector('h3').textContent + (/Android/.test(app) ? ' for Android' : /iPhone/.test(app) ? ' for iPhone' : '');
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
})();
