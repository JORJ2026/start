/* Hollow Paws — core utilities */
'use strict';
window.HP = window.HP || {};
(function (HP) {
  HP.VERSION = '1.0.0'; HP.RELEASE = 'Release 1'; HP.AUTHOR = 'Jack Orville Rose Jr';
  HP.hash = function (s) {
    let h = 2166136261 >>> 0;
    s = String(s);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  HP.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  HP.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  HP.lerp = (a, b, t) => a + (b - a) * t;
  HP.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  HP.pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
  HP.uid = () => Math.random().toString(36).slice(2, 10);
  HP.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  HP.money = (n) => '$' + Math.round(n).toLocaleString();

  // colour helpers (hex strings)
  HP.hexToRgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  HP.rgbToHex = (r, g, b) => '#' + [r, g, b].map((v) => HP.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  HP.mixHex = (a, b, t) => { const A = HP.hexToRgb(a), B = HP.hexToRgb(b); return HP.rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t); };
  HP.shade = (a, f) => { const A = HP.hexToRgb(a); return HP.rgbToHex(A[0] * f, A[1] * f, A[2] * f); };
  HP.desat = (a, t) => { const A = HP.hexToRgb(a); const g = A[0] * 0.3 + A[1] * 0.59 + A[2] * 0.11; return HP.rgbToHex(A[0] + (g - A[0]) * t, A[1] + (g - A[1]) * t, A[2] + (g - A[2]) * t); };

  HP.events = {
    _h: {},
    on(e, f) { (this._h[e] = this._h[e] || []).push(f); },
    emit(e, d) { (this._h[e] || []).slice().forEach((f) => { try { f(d); } catch (err) { console.error(err); } }); }
  };

  HP.store = {
    get(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };

  HP.$ = (s, r) => (r || document).querySelector(s);
  HP.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  HP.disposeObj = function (obj) {
    if (!obj) return;
    obj.traverse((o) => {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      const m = o.material;
      if (m) {
        (Array.isArray(m) ? m : [m]).forEach((mm) => {
          if (!mm || !mm.dispose) return;
          if (mm.userData && mm.userData.ownTextures) mm.userData.ownTextures.forEach((t) => t && t.dispose && t.dispose());
          mm.dispose();
        });
      }
    });
  };
})(window.HP);
