// Pocket Paws Island — core namespace, utilities and event bus
window.PS = window.PS || {};
(function () {
  const PS = window.PS;

  PS.util = {
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    lerp: (a, b, t) => a + (b - a) * t,
    hash(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return h >>> 0;
    },
    rng(a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    pick(arr, r = Math.random) { return arr[Math.floor(r() * arr.length)]; },
    shade(hex, amt) {
      const c = new THREE.Color(hex); const hsl = {}; c.getHSL(hsl);
      c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + amt)));
      return '#' + c.getHexString();
    },
    uid() { return Math.random().toString(36).slice(2, 10); },
    stars(n) { n = Math.round(n); return '★'.repeat(n) + '☆'.repeat(5 - n); },
    esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    store: {
      get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
      set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
      del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
    }
  };

  const listeners = {};
  PS.bus = {
    on(e, f) { (listeners[e] = listeners[e] || []).push(f); },
    emit(e, d) { (listeners[e] || []).slice().forEach(f => { try { f(d); } catch (err) { console.error(err); } }); }
  };
})();
