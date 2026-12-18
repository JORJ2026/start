/* App shell: view registry, hash router, storage, header controls */
(function () {
  // ---- Storage (localStorage with in-memory fallback) ----
  const mem = {};
  const Store = {
    get(key, dflt) {
      try {
        const v = localStorage.getItem('fretly.' + key);
        if (v != null) return JSON.parse(v);
      } catch (e) { /* ignore */ }
      return key in mem ? mem[key] : dflt;
    },
    set(key, val) {
      mem[key] = val;
      try { localStorage.setItem('fretly.' + key, JSON.stringify(val)); } catch (e) { /* ignore */ }
    },
    clear() { Object.keys(mem).forEach((k) => delete mem[k]); },
    dump() {
      const out = Object.assign({}, mem);
      try { Object.keys(localStorage).filter((k) => k.startsWith('fretly.')).forEach((k) => { out[k.slice(7)] = JSON.parse(localStorage.getItem(k)); }); } catch (e) { /* ignore */ }
      return out;
    },
    load(obj) { Object.keys(obj).forEach((k) => Store.set(k, obj[k])); },
  };
  window.Store = Store;

  // ---- Views ----
  const views = [];
  const App = {
    register(v) { views.push(v); views.sort((a, b) => (a.order ?? 99) - (b.order ?? 99)); },
    views,
    current: null,
    go(id) { location.hash = '#' + id; },
  };
  window.App = App;

  const nav = () => document.getElementById('nav');
  const main = () => document.getElementById('view');

  function buildNav() {
    nav().innerHTML = '';
    views.forEach((v) => {
      const a = document.createElement('a');
      a.href = '#' + v.id;
      a.textContent = v.icon + ' ' + v.title;
      a.dataset.id = v.id;
      nav().appendChild(a);
    });
  }

  function show(id) {
    const v = views.find((x) => x.id === id) || views[0];
    if (!v) return;
    if (App.current && App.current.unmount) { try { App.current.unmount(); } catch (e) { console.error(e); } }
    App.current = v;
    // log today's practice day (local date)
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const days = Store.get('days', []);
    if (!days.includes(today)) { days.push(today); Store.set('days', days.slice(-400)); }
    nav().querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.id === v.id));
    const host = main();
    host.innerHTML = '';
    try { v.mount(host); } catch (e) { host.innerHTML = '<div class="card">Something went wrong loading this section.</div>'; console.error(e); }
    document.title = v.title + ' · Fretly';
    window.scrollTo(0, 0);
    const a = nav().querySelector('a.active');
    if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function route() { show((location.hash || '').replace('#', '') || 'home'); }

  App.start = function () {
    document.body.classList.toggle('lefty', !!Store.get('lefty', false));
    const skip = document.getElementById('skipLink');
    if (skip) skip.addEventListener('click', () => main().focus());
    buildNav();
    window.addEventListener('hashchange', route);
    // volume
    const vol = document.getElementById('vol');
    vol.value = Store.get('volume', 0.8);
    Audio2.setVolume = ((orig) => (v) => orig(v))(Audio2.setVolume);
    vol.addEventListener('input', () => { Audio2.setVolume(+vol.value); Store.set('volume', +vol.value); });
    Audio2.setVolume(+vol.value);
    route();
  };

  // tiny helpers shared by views
  App.h = function (html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  App.seg = function (host, options, value, onChange) {
    host.classList.add('seg');
    host.innerHTML = '';
    options.forEach((o) => {
      const b = document.createElement('button');
      b.textContent = o.label; b.dataset.v = o.value;
      if (o.value === value) b.classList.add('active');
      b.addEventListener('click', () => {
        host.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
        onChange(o.value);
      });
      host.appendChild(b);
    });
  };

  window.addEventListener('DOMContentLoaded', () => {
    // views register themselves from their own scripts, loaded before this one
    App.start();
  });
})();
