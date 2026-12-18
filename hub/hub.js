// 1. The six strings: click one (or drag across them) to hear the open note.
(() => {
  const NS = 'http://www.w3.org/2000/svg', calm = matchMedia('(prefers-reduced-motion: reduce)');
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

  document.querySelectorAll('.strings button').forEach(b => {
    const midi = +b.dataset.midi, gauge = +b.dataset.gauge;
    const svg = document.createElementNS(NS, 'svg'), line = document.createElementNS(NS, 'path');
    svg.setAttribute('viewBox', '0 0 1000 60'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    line.style.strokeWidth = gauge; if (gauge > 4) line.setAttribute('class', 'wound');
    svg.append(line); b.prepend(svg);
    const draw = y => line.setAttribute('d', `M0 30Q500 ${30 + y} 1000 30`);
    draw(0);
    let t0 = 0, amp = 0, on = false, downAt = -1e9;
    const tick = t => { const s = Math.max(0, t - t0) / 1000, e = amp * Math.exp(-s * 2.6); if (e < 0.3) { draw(0); on = false; return; } draw(e * Math.cos(s * (60 + midi))); requestAnimationFrame(tick); };
    const pluck = () => { note(midi); if (calm.matches) return; amp = 26; t0 = performance.now(); if (!on) { on = true; requestAnimationFrame(tick); } };
    b.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { downAt = performance.now(); pluck(); } });
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && e.buttons & 1) pluck(); });
    b.addEventListener('click', () => { if (performance.now() - downAt > 1500) pluck(); downAt = -1e9; });   // touch and keyboard
  });
})();

// 2. Windows downloads: fetch the parts, check each one, join them and save the zip.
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
    const app = b.dataset.app, parts = window.WINDOWS_APPS[app], label = b.textContent, total = parts.reduce((s, p) => s + p.b, 0), name = b.closest('li').querySelector('h3').textContent;
    let ctl = null;
    b.addEventListener('click', async () => {
      if (ctl) { ctl.abort(); return; }
      ctl = new AbortController(); b.classList.add('busy'); msg.textContent = '';
      const show = n => { const pc = Math.floor(n / total * 100); b.style.setProperty('--p', pc + '%'); b.textContent = `${pc}% (click to cancel)`; };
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

// 3. Dark by default; the button switches to light and remembers the choice.
(() => {
  const root = document.documentElement, b = document.getElementById('theme'), bar = document.querySelector('meta[name=theme-color]');
  const show = () => { const light = root.dataset.theme === 'light'; b.textContent = light ? 'Dark mode' : 'Light mode'; bar.content = light ? '#fbfdfb' : '#0a1614'; };
  b.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('hub-theme', root.dataset.theme); } catch (e) { } show(); });
  show();
})();
