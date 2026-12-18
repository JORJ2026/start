// Night Keeper — shared utilities
window.NK = window.NK || {};
(function (NK) {
  'use strict';
  const U = {};

  U.hash = function (str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.rng = function (seed) {
    let a = (typeof seed === 'string' ? U.hash(seed) : seed) >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  U.pick = (arr, r) => arr[Math.floor((r ? r() : Math.random()) * arr.length)];
  U.angleDiff = function (a, b) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
  U.uid = () => Math.random().toString(36).slice(2, 10);
  U.fmtMoney = (n) => '$' + Math.floor(n).toLocaleString();
  U.esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Colour palette for coats / scales / feathers
  U.PALETTE = {
    black: '#1c1916', white: '#efebe3', cream: '#e3cfa8', gray: '#7a7774', blue: '#6c7682', silver: '#b5b8bb',
    brown: '#6b4a2f', ruddy: '#a6673a', golden: '#cf9a50', orange: '#d27a30', red: '#a24e2a', chocolate: '#4a2c1d',
    cinnamon: '#8a5233', lilac: '#b5a6a2', fawn: '#c7a079', tan: '#b07a45', sable: '#3b2a1f', seal: '#3a2a22',
    pink: '#dcab9d', sepia: '#8b6a4b', copper: '#9a5a2e', mink: '#8c6d52', wheat: '#dcbc88', brindle: '#5b3f2a',
    dark: '#26211d', yellow: '#e8c53a', green: '#3f8a3c', lime: '#8fc23d', teal: '#2a8a8a', sky: '#5aa6d8',
    scarlet: '#c4261d', violet: '#6d5a8a', beige: '#d8c3a0', rust: '#9c4a1f', olive: '#6b6a3a', coral: '#e07a5f',
    gold: '#e0a526', navy: '#253a6b', albino: '#f4efe6', charcoal: '#3a3836', cobalt: '#2c56b8', ivory: '#f3ead6'
  };
  U.col = function (name) { return U.PALETTE[name] || name || '#888'; };
  U.hexToRgb = function (hex) {
    hex = U.col(hex).replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  U.rgbStr = (r, g, b, a) => a === undefined ? `rgb(${r | 0},${g | 0},${b | 0})` : `rgba(${r | 0},${g | 0},${b | 0},${a})`;
  U.mix = function (c1, c2, t) {
    const a = U.hexToRgb(c1), b = U.hexToRgb(c2);
    const r = a.map((v, i) => Math.round(v + (b[i] - v) * t));
    return '#' + r.map(v => v.toString(16).padStart(2, '0')).join('');
  };
  U.shade = function (c, f) { // f<1 darker, >1 lighter
    const a = U.hexToRgb(c).map(v => U.clamp(Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f), 0, 255));
    return '#' + a.map(v => v.toString(16).padStart(2, '0')).join('');
  };

  U.storage = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };

  NK.U = U;
})(window.NK);
