/* KEPT — core utilities. No THREE usage at load time. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = (K.util = {});

  U.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smooth = (a, b, t) => { t = U.clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  U.damp = (a, b, k, dt) => U.lerp(a, b, 1 - Math.exp(-k * dt));
  U.angDamp = (a, b, k, dt) => {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return a + d * (1 - Math.exp(-k * dt));
  };

  U.hash = function (str) {
    let h = 2166136261 >>> 0;
    str = String(str);
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  U.pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
  U.shuffle = (r, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  U.uid = () => 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
  U.slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

  U.$ = (s, root) => (root || document).querySelector(s);
  U.$$ = (s, root) => Array.prototype.slice.call((root || document).querySelectorAll(s));
  U.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  U.store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* storage unavailable */ } }
  };

  /* colour helpers working on '#rrggbb' strings */
  U.hex2rgb = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  U.rgb2hex = (r, g, b) => '#' + [r, g, b].map(v => U.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  U.shade = (h, f) => { const c = U.hex2rgb(h); return f >= 0 ? U.rgb2hex(c[0] + (255 - c[0]) * f, c[1] + (255 - c[1]) * f, c[2] + (255 - c[2]) * f) : U.rgb2hex(c[0] * (1 + f), c[1] * (1 + f), c[2] * (1 + f)); };
  U.mix = (a, b, t) => { const x = U.hex2rgb(a), y = U.hex2rgb(b); return U.rgb2hex(U.lerp(x[0], y[0], t), U.lerp(x[1], y[1], t), U.lerp(x[2], y[2], t)); };
  U.jitter = (h, r, amt) => { const c = U.hex2rgb(h); const k = (r() - 0.5) * amt * 255; return U.rgb2hex(c[0] + k, c[1] + k, c[2] + k); };
  U.hexFix = h => (h && h[0] !== '#' ? '#' + h : h);

  U.fmtClock = mins => {
    const m = ((Math.floor(mins) % 1440) + 1440) % 1440;
    let h = Math.floor(m / 60); const mm = m % 60; const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + String(mm).padStart(2, '0') + ' ' + ap;
  };
  U.money = n => (n === Infinity ? '∞' : '$' + Math.round(n).toLocaleString());
  U.stars = n => '■'.repeat(n) + '□'.repeat(5 - n);

  /* tiny event bus */
  const bus = {};
  K.on = (ev, fn) => { (bus[ev] = bus[ev] || []).push(fn); };
  K.off = (ev, fn) => { if (bus[ev]) bus[ev] = bus[ev].filter(f => f !== fn); };
  K.emit = (ev, data) => { (bus[ev] || []).slice().forEach(fn => { try { fn(data); } catch (e) { console.error('[KEPT] handler error', ev, e); } }); };
})(window.K);
