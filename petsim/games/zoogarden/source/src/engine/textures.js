'use strict';
/* ===== Procedural textures (canvas based) ===== */
const TX = (() => {
  const P = new Uint8Array(512); { const r = mulberry(1337); const a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
  const h2 = (x, y) => P[(P[x & 255] + y) & 255] / 255;
  const mod = (a, n) => ((a % n) + n) % n;
  // value noise periodic in x with period px (integer)
  function vn(x, y, px = 0) {
    const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const x0 = px ? mod(xi, px) : xi, x1 = px ? mod(xi + 1, px) : xi + 1;
    const a = h2(x0, yi), b = h2(x1, yi), c = h2(x0, yi + 1), d = h2(x1, yi + 1);
    return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
  }
  function fbm(x, y, px = 0, oct = 4) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < oct; i++) { s += a * vn(x * f, y * f, px ? px * f : 0); f *= 2; a *= 0.5; } return s / (1 - Math.pow(0.5, oct)); }
  // periodic cellular noise: returns [dist to nearest, cell hash]
  function cell(x, y, px = 0) {
    const xi = Math.floor(x), yi = Math.floor(y); let best = 9, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = xi + i, cy = yi + j; const kx = px ? mod(cx, px) : cx;
      const ox = h2(kx, cy * 7 + 3), oy = h2(kx * 13 + 5, cy);
      const d = Math.hypot(cx + ox - x, cy + oy - y); if (d < best) { best = d; id = h2(kx * 3 + 1, cy * 5 + 2); }
    }
    return [best, id];
  }
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function fill(w, h, fn) { // fn(u,v,x,y) -> [r,g,b] 0..1 or [r,g,b,a]
    const c = canvas(w, h), ctx = c.getContext('2d'); const img = ctx.createImageData(w, h); const d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const col = fn((x + 0.5) / w, (y + 0.5) / h, x, y); const k = (y * w + x) * 4;
      d[k] = clamp(col[0], 0, 1) * 255; d[k + 1] = clamp(col[1], 0, 1) * 255; d[k + 2] = clamp(col[2], 0, 1) * 255; d[k + 3] = col[3] === undefined ? 255 : clamp(col[3], 0, 1) * 255;
    }
    ctx.putImageData(img, 0, 0); return c;
  }
  const C = hexRgb;
  const mx = mixc;
  const sc = (c, f) => [c[0] * f, c[1] * f, c[2] * f];

  /* ---------- coat patterns ----------
   roles: torso (v: 0 front..1 rear, u around; up=cos(u*2pi)), head (u: .5 front; v 0 top..1 chin), leg (v 0 paw .. 1 hip), tail, snout
  */
  function coat(role, look, size, seed = 1) {
    const c1 = C(look.c1 || '#888888'), c2 = C(look.c2 || look.c1 || '#444444'), c3 = C(look.c3 || '#eeeeee');
    const pat = look.pattern || 'solid'; const s = seed % 97;
    const W = size, H = size;
    return fill(W, H, (u, v) => {
      let up, front = 0, along = v;
      if (role === 'torso') { up = Math.cos(u * TAU); along = v; }
      else if (role === 'head') { up = Math.cos(v * PI); front = -Math.cos(u * TAU); }
      else if (role === 'leg') { up = 1 - v * 0; along = 1 - v; }
      else { up = Math.cos(u * TAU); }
      const n1 = fbm(u * 8 + s, v * 8, 8), n2 = fbm(u * 24 + s, v * 24, 24, 3), nf = vn(u * 140, v * 140, 140);
      let col = sc(c1, 0.92 + n1 * 0.16);
      // natural countershading
      if (role === 'torso') col = mx(col, sc(col, 1.18), smoothstep(0.1, -0.9, up) * 0.5);
      const belly = role === 'torso' ? smoothstep(-0.35, -0.75, up + (n1 - 0.5) * 0.25) : 0;
      const legLow = role === 'leg' ? smoothstep(0.32, 0.18, v * -1 + 1 + (n1 - 0.5) * 0.1) : 0; // paw area (v near 1 = bottom)
      const paw = role === 'leg' ? smoothstep(0.7, 0.85, v + (n1 - 0.5) * 0.12) : 0;
      const face = role === 'head' ? smoothstep(0.35, 0.85, front) : 0;
      const muzzle = role === 'head' ? smoothstep(0.55, 0.9, front) * smoothstep(0.35, 0.65, v) : 0;
      const chest = role === 'torso' ? smoothstep(0.35, 0.1, v + (n1 - 0.5) * 0.15) * smoothstep(0.5, -0.4, up) : 0;
      const tabby = (freq, w) => { const t = Math.sin((along * freq + (n1 - 0.5) * 2.2) * TAU); return smoothstep(w, w + 0.25, t); };
      switch (pat) {
        case 'solid': break;
        case 'smoke': col = mx(col, sc(c2, 1), 0.25 * n2); break;
        case 'ticked': case 'agouti': col = mx(col, c2, smoothstep(0.55, 0.75, nf) * 0.55 * (role === 'torso' ? smoothstep(-0.6, 0.2, up) : 1)); col = mx(col, c3, belly * 0.9); break;
        case 'tabby': case 'mackerel': {
          const f = role === 'torso' ? 7 : role === 'leg' ? 6 : role === 'tail' ? 6 : 5;
          let t = role === 'head' ? smoothstep(0.2, 0.5, Math.sin((u * 10 + n1) * TAU)) * smoothstep(0.1, 0.6, up) * smoothstep(0.85, 0.4, front) : tabby(f, 0.25);
          if (role === 'torso') t *= smoothstep(-0.7, -0.2, up); if (role === 'torso') t = Math.max(t, smoothstep(0.85, 0.95, up + (n1 - .5) * .1));
          col = mx(col, c2, t * 0.85); col = mx(col, c3, belly * 0.7 + muzzle * 0.5); break; }
        case 'classic': { const sw = Math.sin((fbm(u * 3 + s, v * 3, 3) * 7 + along * 2) * TAU); col = mx(col, c2, smoothstep(0.1, 0.5, sw) * 0.85 * (1 - belly)); col = mx(col, c3, belly * 0.6); break; }
        case 'spotted': case 'rosette': case 'leopard': {
          const sc2 = role === 'torso' ? 10 : role === 'head' ? 9 : 8; const [d, id] = cell(u * sc2, v * sc2 * (role === 'torso' ? 1 : 1), sc2);
          let t = pat === 'rosette' ? smoothstep(0.42, 0.35, d) * smoothstep(0.18, 0.26, d) : smoothstep(0.34, 0.26, d);
          if (id < 0.25) t = 0; if (pat === 'rosette') col = mx(col, sc(c1, 0.8), smoothstep(0.3, 0.2, d) * 0.5);
          col = mx(col, c2, t * 0.9 * (1 - belly * 0.7)); col = mx(col, c3, belly * 0.75 + muzzle * 0.4); break; }
        case 'bicolor': case 'tuxedo': case 'van': case 'mitted': {
          let w = 0;
          if (role === 'torso') w = pat === 'van' ? 1 - smoothstep(0.95, 0.99, v) : Math.max(belly, chest * (pat === 'tuxedo' ? 1 : 0.8));
          if (role === 'leg') w = pat === 'van' ? 1 : pat === 'bicolor' ? smoothstep(0.35, 0.55, v + (n1 - .5) * .2) : paw;
          if (role === 'head') w = pat === 'van' ? (up > 0.55 && Math.abs(Math.cos(u * TAU)) > 0.25 && n1 > 0.45 ? 0 : 1) : Math.max(muzzle * 0.9, pat === 'bicolor' ? face * smoothstep(0.2, 0.6, v) : 0);
          if (role === 'snout') w = pat === 'van' || pat === 'tuxedo' || pat === 'bicolor' ? 0.85 : 0;
          if (role === 'tail' && pat === 'van') w = 0;
          col = mx(col, c3, clamp(w, 0, 1)); break; }
        case 'calico': case 'tortie': {
          const m = fbm(u * 5 + s * 3, v * 5, 5); const k = fbm(u * 6 + 40, v * 6 + s, 6);
          let cc = m > 0.52 ? c2 : c1; if (pat === 'tortie') cc = mx(c1, c2, smoothstep(0.42, 0.58, m));
          col = sc(cc, 0.92 + n1 * .16);
          if (pat === 'calico') { const w = Math.max(belly, k > 0.58 ? 1 : 0, role === 'leg' ? paw : 0, muzzle * 0.8); col = mx(col, c3, clamp(w, 0, 1)); }
          break; }
        case 'colorpoint': case 'mink': {
          let pt = 0; if (role === 'head') pt = smoothstep(0.25, 0.8, front) * 0.9; if (role === 'leg') pt = smoothstep(0.15, 0.6, v);
          if (role === 'tail') pt = 0.9; if (role === 'snout') pt = 1; if (role === 'torso') pt = smoothstep(0.6, 1.0, up) * 0.25;
          col = mx(sc(c3, 0.95 + n1 * 0.1), c2, pt * (pat === 'mink' ? 0.8 : 1)); break; }
        case 'merle': { const m = fbm(u * 7 + s, v * 7, 7); col = mx(col, c2, smoothstep(0.55, 0.62, m)); col = mx(col, c3, Math.max(belly * 0.7, chest, paw * 0.8, muzzle * 0.6)); break; }
        case 'brindle': { const t = Math.sin((along * 22 + n2 * 4 + Math.sin(u * TAU * 3)) * TAU); col = mx(col, c2, smoothstep(0.2, 0.7, t) * 0.7); col = mx(col, c3, chest * 0.6); break; }
        case 'tricolor': case 'saddle': case 'blackback': {
          let sd = 0; if (role === 'torso') sd = smoothstep(0.15, 0.45, up + (n1 - .5) * .3) * smoothstep(0.02, 0.18, v) * smoothstep(1, 0.85, v);
          if (role === 'head' && pat !== 'tricolor') sd = smoothstep(0.4, 0.8, up) * 0.6 + muzzle * 0.7; if (role === 'tail') sd = pat === 'tricolor' ? 0.6 : 0.8;
          if (role === 'head' && pat === 'tricolor') sd = smoothstep(0.7, 0.95, up) * 0.4;
          col = mx(col, c2, sd);
          if (pat === 'tricolor') { const w = Math.max(belly, chest, role === 'leg' ? smoothstep(0.3, 0.6, v) : 0, muzzle * 0.9, role === 'head' ? smoothstep(0.05, 0.02, Math.abs(Math.cos(u * TAU) + 1) * (up > 0.3 ? 1 : 0)) : 0); col = mx(col, c3, clamp(w, 0, 1)); }
          break; }
        case 'husky': { let t = 0; if (role === 'torso') t = smoothstep(-0.25, -0.55, up); if (role === 'head') t = Math.max(smoothstep(0.35, 0.6, v) * face, smoothstep(0.55, 0.9, front) * 0.8); if (role === 'leg') t = 0.85; if (role === 'snout') t = 0.9;
          col = mx(col, c3, clamp(t, 0, 1)); if (role === 'head') col = mx(col, c2, smoothstep(0.7, 0.95, up) * 0.4); break; }
        case 'piebald': case 'pinto': { const m = fbm(u * 4 + s * 2, v * 4, 4); col = mx(col, c3, smoothstep(0.48, 0.55, m)); break; }
        case 'roan': col = mx(col, c3, smoothstep(0.6, 0.8, nf) * 0.6); break;
        case 'mask': { // raccoon
          col = mx(col, c2, smoothstep(0.55, 0.8, nf) * 0.5); col = mx(col, c3, smoothstep(0.62, 0.75, nf) * 0.35);
          if (role === 'head') { const eyeBand = smoothstep(0.12, 0.05, Math.abs(v - 0.47)) * smoothstep(0.1, 0.5, front); const brow = smoothstep(0.08, 0.02, Math.abs(v - 0.36)) * smoothstep(0.3, 0.7, front); const muz = muzzle; col = mx(col, c3, Math.max(brow, muz * 0.9)); col = mx(col, [0.05, 0.05, 0.05], eyeBand); }
          if (role === 'snout') col = mx(col, c3, 0.8); if (role === 'leg') col = mx(col, sc(c2, .8), smoothstep(0.4, 0.8, v)); break; }
        case 'possum': { col = mx(col, c3, smoothstep(0.6, 0.9, nf) * 0.55); if (role === 'head' || role === 'snout') col = mx(sc(c3, 0.95), col, role === 'head' ? smoothstep(0.75, 0.95, up) * 0.4 : 0); if (role === 'leg') col = mx(col, c2, smoothstep(0.2, 0.6, v)); break; }
        case 'skunk': { if (role === 'torso') { const lat = Math.sin(u * TAU); const st = smoothstep(0.25, 0.12, Math.abs(Math.abs(lat) - lerp(0.05, 0.35, v))) * smoothstep(-0.2, 0.4, up); col = mx(col, c3, st); }
          if (role === 'head') col = mx(col, c3, smoothstep(0.08, 0.03, Math.abs(Math.sin(u * TAU) * Math.sin(v * PI))) * smoothstep(0.1, 0.8, up)); if (role === 'tail') col = mx(col, c3, 0.45 * n1); break; }
        case 'chipmunk': case 'lined': {
          if (role === 'torso') { const lat = Math.sin(u * TAU); const lines = pat === 'lined' ? 6.5 : 2.5; const t = Math.cos(lat * lines * PI); const on = smoothstep(0.0, 0.5, up);
            col = mx(col, c2, smoothstep(0.75, 0.9, t) * on * smoothstep(0.1, 0.25, v)); col = mx(col, c3, smoothstep(-0.95, -0.75, t) * on * smoothstep(0.1, 0.25, v) * (pat === 'lined' ? 1 : 0.8)); }
          if (role === 'head') col = mx(col, c3, smoothstep(0.06, 0.02, Math.abs(v - 0.42)) * smoothstep(0.3, 0.7, front) * 0.8);
          col = mx(col, c3, belly * 0.8); break; }
        case 'hooded': case 'capped': case 'berkshire': case 'dutch': case 'irish': {
          if (pat === 'berkshire' || pat === 'irish') { col = mx(col, c3, pat === 'irish' ? smoothstep(0.02, 0.0, Math.abs(up + 1) - 0.25) * smoothstep(0.1, 0.3, v) : belly); if (role === 'leg') col = mx(col, c3, paw); }
          else { let hood = 0; if (role === 'head') hood = pat === 'capped' ? smoothstep(0.2, 0.5, up) : 1; if (role === 'torso') hood = pat === 'hooded' ? Math.max(smoothstep(0.22, 0.12, v), smoothstep(0.88, 0.95, up + (n1 - .5) * .05)) : pat === 'dutch' ? smoothstep(0.45, 0.55, v) : 0;
            if (role === 'tail') hood = pat === 'dutch' ? 1 : 0.15; if (role === 'snout') hood = pat === 'capped' ? 0 : 1; if (role === 'leg') hood = 0;
            col = mx(c3, col, clamp(hood, 0, 1)); }
          break; }
        case 'fawnspots': { col = mx(col, c3, belly * 0.85); if (role === 'torso') { const [d] = cell(u * 18, v * 9, 18); col = mx(col, c3, smoothstep(0.22, 0.12, d) * smoothstep(-0.3, 0.3, up) * 0.9); } break; }
        case 'deer': { col = mx(col, c3, belly * 0.9); if (role === 'head') col = mx(col, c3, smoothstep(0.62, 0.72, v) * 0.8 + smoothstep(0.06, 0.02, Math.abs(v - 0.44)) * smoothstep(0.4, 0.7, front) * 0.5); if (role === 'tail') col = mx(col, c3, 0.4); if (role === 'snout') col = mx(col, c2, 0.35); break; }
        case 'ringtail': { // red panda
          if (role === 'torso') col = mx(col, c2, smoothstep(-0.2, -0.6, up)); if (role === 'leg') col = mx(col, c2, 0.92);
          if (role === 'head') { col = mx(col, c3, Math.max(muzzle, smoothstep(0.1, 0.03, Math.abs(v - 0.38)) * smoothstep(0.4, 0.8, front) * 0.9)); col = mx(col, sc(c1, 0.7), smoothstep(0.05, 0.02, Math.abs(v - 0.55)) * smoothstep(0.3, 0.6, front) * 0.8); }
          if (role === 'snout') col = mx(col, c3, 0.92); break; }
        case 'stoat': case 'ermine': case 'weasel': { if (pat === 'ermine') col = sc(c3, 0.96 + n1 * 0.05); else { const line = role === 'torso' ? smoothstep(-0.05, -0.3, up + (n1 - .5) * 0.1) : role === 'head' ? smoothstep(0.55, 0.7, v) * face : role === 'leg' ? (pat === 'weasel' ? 0 : 0.2) : 0; col = mx(col, c3, line); } break; }
        case 'panda': { if (role === 'head' || role === 'snout') col = sc(c3, 0.95 + n1 * .05); if (role === 'torso') col = mx(col, c3, smoothstep(0.15, 0.05, v)); if (role === 'leg') col = mx(col, c2, 0.5); break; }
        case 'mosaic': { const m = fbm(u * 6 + s, v * 6, 6); col = mx(col, c3, smoothstep(0.4, 0.6, m)); break; }
        case 'quills': col = mx(col, c3, smoothstep(0.55, 0.8, nf) * 0.4); break;
        case 'dorsal': { if (role === 'torso') col = mx(col, c2, smoothstep(0.92, 0.98, up + (n1 - .5) * 0.04)); col = mx(col, c3, belly * 0.8); break; }
        case 'fox': { col = mx(col, c3, Math.max(belly, chest, muzzle * 0.95, role === 'head' ? smoothstep(0.55, 0.75, v) * face : 0)); if (role === 'leg') col = mx(col, c2, smoothstep(0.3, 0.7, v)); break; }
        case 'capy': col = mx(col, sc(c1, 0.8), smoothstep(0.6, 0.9, nf) * 0.4); break;
        case 'beardie': case 'reptile': { const [d] = cell(u * 9, v * 6, 9); col = mx(col, c2, smoothstep(0.35, 0.15, d) * 0.35); col = mx(col, c3, belly * 0.7); if (role === 'torso') col = mx(col, sc(c2, 0.9), smoothstep(0.6, 0.95, Math.sin(along * 8 + n1 * 4)) * smoothstep(0.2, 0.8, up) * 0.35); break; }
        case 'axolotl': col = mx(col, c2, smoothstep(0.6, 0.85, fbm(u * 12 + s, v * 12, 12)) * 0.6); break;
        case 'primate': case 'silverback': case 'squirrelmonkey': case 'lemur': {
          if (role === 'torso') { col = mx(col, sc(c2, 1), belly * 0.35); if (pat === 'silverback') col = mx(col, c2, smoothstep(0.2, 0.6, up) * smoothstep(0.25, 0.45, v) * smoothstep(0.95, 0.7, v)); }
          if (role === 'head') { const fc = smoothstep(0.25, 0.6, front) * smoothstep(0.18, 0.4, v); col = mx(col, c3, fc * (pat === 'silverback' ? 0.0 : 1)); if (pat === 'silverback') col = mx(col, sc(c1, 0.6), fc);
            if (pat === 'squirrelmonkey') { col = mx(col, [0.95, 0.94, 0.9], smoothstep(0.1, 0.03, Math.abs(v - 0.45)) * smoothstep(0.3, 0.7, front)); col = mx(col, c2, smoothstep(0.75, 0.95, up)); }
            if (pat === 'lemur') { col = mx(col, [0.95, 0.95, 0.93], fc); col = mx(col, c2, smoothstep(0.08, 0.02, Math.abs(v - 0.46)) * smoothstep(0.4, 0.75, front)); } }
          if (role === 'snout') col = pat === 'squirrelmonkey' ? c2 : pat === 'lemur' ? c2 : mx(c3, sc(c3, 0.8), 0.3);
          if (role === 'leg' && pat === 'squirrelmonkey') col = mx(col, C('#e8b030'), smoothstep(0.3, 0.8, v));
          break; }
        case 'dart': { const m = fbm(u * 5 + s, v * 5, 5); col = mx(c1, c2, smoothstep(0.5, 0.56, m)); break; }
        case 'gecko': { const [d] = cell(u * 12, v * 12, 12); col = mx(col, c2, smoothstep(0.28, 0.18, d) * 0.9); col = mx(col, c3, belly * 0.9); break; }
        case 'harlequin': { const blk = Math.floor(along * 6 + (Math.cos(u * TAU) > 0 ? 0.5 : 0)); col = blk % 2 ? c2 : c1; col = mx(col, c3, belly * 0.4); break; }
        case 'meerkat': { col = mx(col, c2, smoothstep(0.6, 0.85, Math.sin(along * 40 + n1 * 3)) * smoothstep(0.2, 0.7, up) * 0.4); if (role === 'head') col = mx(col, c2, smoothstep(0.1, 0.03, Math.abs(v - 0.47)) * smoothstep(0.35, 0.7, front)); col = mx(col, c3, belly * 0.6); break; }
        case 'treefrog': { col = mx(col, c3, belly); if (role === 'torso') col = mx(col, c2, smoothstep(0.1, 0.0, Math.abs(Math.cos(u * TAU)) - 0.05) * 0.85); if (role === 'leg') col = mx(col, c2, smoothstep(0.4, 0.8, v) * 0.6); break; }
        default: break;
      }
      if (look.grizzle) col = mx(col, [0.95, 0.95, 0.92], smoothstep(0.62, 0.8, nf) * look.grizzle);
      if (look.dark && role === 'leg') col = mx(col, C(look.dark), smoothstep(0.2, 0.7, v));
      return col;
    });
  }
  /* tortoise carapace: scutes with growth rings */
  function shell(look, size = 256) {
    const c1 = C(look.c1), c2 = C(look.c2 || look.c1), c3 = C(look.c3 || '#e8d8a0'); const pat = look.shellPat || 'rings';
    return fill(size, size, (u, v) => {
      const up = Math.cos(u * TAU); if (up < -0.05) return sc(c3, 0.85 + vn(u * 40, v * 40) * 0.2);
      const [d, id] = cell(u * 6, v * 5, 6); const ring = Math.sin(d * 34) * 0.5 + 0.5;
      let col = mx(c1, c2, smoothstep(0.15, 0.5, d)); if (pat === 'star') col = mx(col, c3, smoothstep(0.08, 0.02, Math.abs(Math.sin(Math.atan2(v * 5 % 1 - 0.5, u * 6 % 1 - 0.5) * 3)) * d));
      col = sc(col, 0.8 + ring * 0.25); col = mx(col, [0.08, 0.06, 0.04], smoothstep(0.42, 0.5, d) * 0.6);
      return sc(col, 0.85 + vn(u * 80, v * 80, 80) * 0.25);
    });
  }
  /* eye: planar uv; centre is pupil */
  function eye(look, size = 128) {
    const iris = C(look.eyeColor || '#c8902a'), scl = C(look.sclera || '#1c120c'); const pupil = look.pupil || 'round'; const ir = look.irisR || 0.78;
    return fill(size, size, (u, v) => {
      const x = (u - 0.5) * 2, y = (v - 0.5) * 2; const r = Math.hypot(x, y); const a = Math.atan2(y, x);
      if (r > ir) return mx(scl, [0, 0, 0], smoothstep(ir, ir + 0.1, r) * 0.5);
      let pr;
      if (pupil === 'slit') pr = Math.hypot(x * 4.2, y * 0.95);
      else if (pupil === 'horiz') pr = Math.hypot(x * 0.8, y * 2.6);
      else if (pupil === 'dark') pr = r * 0.6;
      else pr = r * 2.0;
      const fibers = 0.75 + 0.35 * vn(a * 18 + 50, r * 6) + 0.15 * Math.sin(a * 40);
      let c = sc(iris, fibers * (0.7 + 0.5 * r));
      c = mx(c, sc(iris, 0.45), smoothstep(ir - 0.12, ir, r));
      return mx(c, [0.01, 0.01, 0.01], smoothstep(0.42, 0.36, pr));
    });
  }
  /* fins: colour gradient + rays, alpha fade */
  function fin(look, size = 256) {
    const a = C(look.f1 || look.c1 || '#ff8833'), b = C(look.f2 || look.c2 || look.c1 || '#ffcc66'); const sheer = look.sheer || 0.75;
    return fill(size, size, (u, v) => {
      const ray = 0.5 + 0.5 * Math.cos(u * 60 + v * 4);
      let c = mx(a, b, v); c = sc(c, 0.75 + ray * 0.35);
      if (look.finPattern === 'spots') c = mx(c, C(look.c2 || '#222'), smoothstep(0.3, 0.2, cell(u * 10, v * 10)[0]) * 0.7);
      if (look.finPattern === 'band') c = mx(c, C(look.c3 || '#111'), smoothstep(0.08, 0.03, Math.abs(v - 0.8)));
      const al = sheer * (0.55 + 0.45 * ray) * smoothstep(1.0, 0.85, v + vn(u * 20, v * 3) * 0.12);
      return [c[0], c[1], c[2], al];
    });
  }
  /* fish body: v 0 head .. 1 tail; u around (belly u=.5) */
  function fishBody(look, size = 256) {
    const c1 = C(look.c1), c2 = C(look.c2 || look.c1), c3 = C(look.c3 || '#ffffff'); const pat = look.pattern || 'solid';
    return fill(size, size, (u, v) => {
      const up = Math.cos(u * TAU); const n1 = fbm(u * 10, v * 10, 10), nf = vn(u * 90, v * 90, 90);
      let col = mx(sc(c1, 0.75), sc(c1, 1.15), smoothstep(1, -0.6, up)); col = mx(col, c3, smoothstep(-0.4, -0.85, up) * 0.6);
      switch (pat) {
        case 'stripes': { const t = Math.sin((v * (look.bands || 3) + 0.15) * TAU); col = mx(col, c2, smoothstep(0.55, 0.7, t)); if (look.edge) col = mx(col, C(look.edge), smoothstep(0.05, 0.0, Math.abs(t - 0.55)) * 0.9); break; }
        case 'clown': { const bands = [0.18, 0.5, 0.86]; for (const bpos of bands) { const d = Math.abs(v - bpos) - (bpos === 0.5 ? 0.06 : 0.045); if (d < 0) col = c2; else if (d < 0.02) col = [0.02, 0.02, 0.02]; } break; }
        case 'koi': { const m = fbm(u * 4 + 7, v * 4, 4); const k = fbm(u * 5 + 31, v * 5, 5); col = sc(c3, 0.95); if (m > 0.5) col = c1; if (look.c2 && k > 0.62) col = c2; break; }
        case 'calico': { const m = fbm(u * 5, v * 5, 5); col = mx(c3, c1, smoothstep(0.45, 0.55, m)); col = mx(col, c2, smoothstep(0.62, 0.66, fbm(u * 8 + 3, v * 8, 8)) * 0.9); break; }
        case 'neon': { const lat = Math.sin(u * TAU); col = mx(col, c2, smoothstep(0.12, 0.05, Math.abs(up - 0.1)) * smoothstep(0.1, 0.2, v)); col = mx(col, C(look.c3 || '#ff2030'), smoothstep(-0.05, -0.25, up) * smoothstep(0.45, 0.6, v) * smoothstep(-0.95, -0.6, up) * 0.9); break; }
        case 'spots': col = mx(col, c2, smoothstep(0.3, 0.2, cell(u * 16, v * 16, 16)[0]) * 0.85); break;
        case 'gradient': col = mx(col, c2, smoothstep(0.2, 0.9, v)); break;
        case 'discus': col = mx(col, c2, smoothstep(0.3, 0.6, Math.sin((v * 9 + Math.sin(u * TAU * 3 + v * 5) * 0.3) * TAU)) * 0.8); break;
        case 'scribble': col = mx(col, c2, smoothstep(0.42, 0.5, Math.abs(Math.sin((fbm(u * 6, v * 6, 6) * 12) * TAU)) * 0.6 + 0.2)); break;
        case 'tang': col = mx(col, c2, smoothstep(0.04, 0.0, Math.abs(up - 0.35 + Math.sin(v * 5) * 0.1) - 0.12) * smoothstep(0.1, 0.3, v) * smoothstep(0.9, 0.7, v)); break;
        case 'lion': col = mx(col, c2, smoothstep(0.3, 0.7, Math.sin((v * 12 + up * 0.5) * TAU))); break;
        case 'puffer': col = mx(col, c2, smoothstep(0.28, 0.2, cell(u * 14, v * 14, 14)[0]) * smoothstep(-0.2, 0.3, up)); break;
        case 'metallic': col = mx(col, c2, nf * 0.3); break;
      }
      col = mx(col, sc(col, 1.25), smoothstep(0.55, 0.85, nf) * 0.25); // scale sparkle
      return col;
    });
  }
  /* snake: v along (repeats), u around (belly at .5) */
  function snake(look, size = 256) {
    const c1 = C(look.c1), c2 = C(look.c2 || look.c1), c3 = C(look.c3 || '#e8e0c8'); const pat = look.pattern || 'solid';
    return fill(size, size * 2, (u, v) => {
      const up = Math.cos(u * TAU); const n1 = fbm(u * 6, v * 12, 6), nf = vn(u * 64, v * 128, 64);
      let col = sc(c1, 0.9 + n1 * 0.2);
      switch (pat) {
        case 'banded': { const t = (v * 8) % 1; col = t < 0.22 ? c2 : t < 0.3 || t > 0.94 ? [0.03, 0.03, 0.03] : col; break; }
        case 'milk': { const t = (v * 7) % 1; col = t < 0.4 ? c1 : t < 0.52 || t > 0.88 ? [0.03, 0.03, 0.03] : c3; break; }
        case 'blotched': { const m = fbm(u * 3 + 5, v * 9, 3); col = mx(c2, c1, smoothstep(0.45, 0.6, m + up * 0.15)); col = mx(col, c3, smoothstep(0.1, 0.05, Math.abs(m - 0.47)) * 0.8); break; }
        case 'saddle': { const t = Math.sin(v * 9 * TAU + n1 * 2); const s = smoothstep(0.2, 0.4, t) * smoothstep(-0.3, 0.3, up); col = mx(col, c2, s); col = mx(col, [0.05, 0.03, 0.03], smoothstep(0.1, 0.0, Math.abs(t - 0.25)) * s * 0.8); break; }
        case 'striped': { const lat = Math.sin(u * TAU); col = mx(col, c2, smoothstep(0.1, 0.03, Math.abs(up - 1) - 0.06)); col = mx(col, c2, smoothstep(0.08, 0.02, Math.abs(Math.abs(lat) - 0.75)) * 0.9); break; }
        case 'pied': { const m = fbm(u * 3 + 3, v * 4, 3); col = mx(col, c3, smoothstep(0.45, 0.5, m)); break; }
        case 'speckled': col = mx(col, c3, smoothstep(0.75, 0.85, nf) * 0.8); break;
        case 'boa': { const t = Math.sin(v * 10 * TAU + n1 * 3); col = mx(col, c2, smoothstep(0.3, 0.6, t) * smoothstep(-0.4, 0.4, up)); break; }
      }
      col = mx(col, c3, smoothstep(-0.55, -0.85, up));
      return col;
    });
  }
  /* bird: per region textures */
  function bird(role, look, size = 256) {
    const body = C(look.body), belly = C(look.belly || look.body), head = C(look.head || look.body), wing = C(look.wing || look.body), tip = C(look.tip || look.wing || look.body), cheek = look.cheek ? C(look.cheek) : null, face = look.face ? C(look.face) : null;
    return fill(size, size, (u, v) => {
      const n1 = fbm(u * 8, v * 8, 8); const nf = vn(u * 60, v * 60, 60);
      if (role === 'body') { const up = Math.cos(u * TAU); let c = mx(belly, body, smoothstep(-0.5, 0.2, up)); if (look.chest) c = mx(c, C(look.chest), smoothstep(0.35, 0.05, v) * smoothstep(0.3, -0.6, up)); if (look.bars) c = mx(c, C(look.bars), smoothstep(0.6, 0.8, Math.sin(v * 40 + n1 * 3)) * smoothstep(-0.2, 0.4, up) * 0.8); return sc(c, 0.9 + n1 * 0.2); }
      if (role === 'head') { const up = Math.cos(v * PI), front = -Math.cos(u * TAU); let c = head; if (face) c = mx(c, face, smoothstep(0.2, 0.7, front) * smoothstep(0.75, 0.3, up)); if (cheek) { const side = Math.abs(Math.sin(u * TAU)); c = mx(c, cheek, smoothstep(0.75, 0.9, side) * smoothstep(0.25, 0.12, Math.abs(v - 0.6))); } if (look.crown) c = mx(c, C(look.crown), smoothstep(0.6, 0.85, up)); if (look.bars) c = mx(c, C(look.bars), smoothstep(0.6, 0.85, Math.sin(v * 50)) * smoothstep(0.1, 0.6, up) * 0.7); return sc(c, 0.92 + n1 * 0.16); }
      if (role === 'wing') { let c = mx(wing, tip, smoothstep(0.45, 0.75, v)); const rows = Math.sin(v * 26 + Math.sin(u * 30) * 0.3); if (look.bars) c = mx(c, C(look.bars), smoothstep(0.75, 0.95, rows) * smoothstep(0.7, 0.4, v)); if (look.wingBar) c = mx(c, C(look.wingBar), smoothstep(0.05, 0.0, Math.abs(v - 0.4) - 0.04)); c = sc(c, 0.82 + 0.25 * smoothstep(-0.5, 1, rows)); return c; }
      if (role === 'tail') { let c = mx(look.tailBase ? C(look.tailBase) : tip, tip, v); if (look.tailTip) c = mx(c, C(look.tailTip), smoothstep(0.8, 0.9, v)); return sc(c, 0.85 + 0.2 * Math.cos(u * 50)); }
      return body;
    });
  }
  /* ---------- environment textures ---------- */
  function planks(size, c = '#8a5a35') {
    const base = C(c);
    return fill(size, size, (u, v) => {
      const row = Math.floor(v * 6); const off = h2(row, 3) * 0.7; const pu = (u + off) * 1.5; const plank = Math.floor(pu);
      const tone = 0.8 + h2(row * 7 + plank, 11) * 0.35; const grain = 0.9 + 0.1 * Math.sin((v * 6 - row) * 30 + fbm(u * 6 + row, v * 30, 0, 3) * 6);
      const gap = Math.min(Math.abs((v * 6 - row) - 0.0), Math.abs((v * 6 - row) - 1.0)) < 0.025 || (pu - plank) < 0.008 ? 0.45 : 1;
      return sc(base, tone * grain * gap);
    });
  }
  function plaster(size, c = '#e8e0d0') { const b = C(c); return fill(size, size, (u, v) => sc(b, 0.94 + fbm(u * 6, v * 6, 6) * 0.1)); }
  function tiles(size, c = '#e9eef0', g = '#b8c2c6') { const a = C(c), b = C(g); return fill(size, size, (u, v) => { const fu = (u * 4) % 1, fv = (v * 4) % 1; const e = Math.min(fu, fv, 1 - fu, 1 - fv); return e < 0.03 ? b : sc(a, 0.95 + vn(u * 40, v * 40) * 0.08); }); }
  function rug(size, c1 = '#8b2e2e', c2 = '#d9b77a', c3 = '#2e3f5b') {
    const A = C(c1), B = C(c2), D = C(c3);
    return fill(size, size, (u, v) => { const x = Math.abs(u - 0.5) * 2, y = Math.abs(v - 0.5) * 2; const m = Math.max(x, y); let c = A;
      if (m > 0.86) c = D; else if (m > 0.8) c = B; else { const d = Math.abs(Math.sin(x * 9) * Math.cos(y * 9)); if (d > 0.7) c = B; else if (Math.abs(x - y) < 0.05 || x + y < 0.18) c = D; }
      return sc(c, 0.85 + vn(u * 200, v * 200) * 0.25); });
  }
  function fabric(size, c = '#5a6e7f') { const b = C(c); return fill(size, size, (u, v) => sc(b, 0.85 + 0.1 * Math.sin(u * 400) * Math.sin(v * 400) + fbm(u * 5, v * 5, 5) * 0.12)); }
  function gravel(size, a = '#9a8f80', b = '#5b544c') { const A = C(a), B = C(b); return fill(size, size, (u, v) => { const [d, id] = cell(u * 30, v * 30, 30); return sc(mx(A, B, id), smoothstep(0.75, 0.2, d) * 0.7 + 0.35); }); }
  function soil(size, a = '#7a5a3a', b = '#4a3420') { const A = C(a), B = C(b); return fill(size, size, (u, v) => mx(A, B, fbm(u * 10, v * 10, 10) * 0.8 + vn(u * 120, v * 120, 120) * 0.3)); }
  function grassGround(size) { const A = C('#4c7a2c'), B = C('#6b8f35'), D = C('#6b5233'); return fill(size, size, (u, v) => { const n = fbm(u * 8, v * 8, 8); let c = mx(A, B, n); c = mx(c, D, smoothstep(0.62, 0.75, fbm(u * 4 + 9, v * 4, 4)) * 0.6); return sc(c, 0.8 + vn(u * 160, v * 160, 160) * 0.35); }); }
  function bark(size) { const A = C('#5e4632'), B = C('#3a2a1d'); return fill(size, size, (u, v) => { const t = Math.sin(u * 40 + fbm(u * 4, v * 2, 4) * 9); return mx(A, B, smoothstep(0.2, 0.9, t) * 0.8 + vn(u * 90, v * 30, 90) * 0.2); }); }
  function bedding(size, c = '#e2cc9a') { const A = C(c); return fill(size, size, (u, v) => { const n = vn(u * 70 + Math.sin(v * 30) * 2, v * 25, 70); return sc(A, 0.7 + n * 0.5 + fbm(u * 6, v * 6, 6) * 0.1); }); }
  function leaves(size, c = '#3d6b2a') { const A = C(c); return fill(size, size, (u, v) => { const [d, id] = cell(u * 14, v * 14, 14); return sc(A, 0.55 + id * 0.6 - d * 0.3); }); }
  function backdrop(size, a = '#d9dde2', b = '#8b929b') { const A = C(a), B = C(b); return fill(size, size, (u, v) => mx(A, B, smoothstep(0.1, 1, v) * 0.6 + vn(u * 200, v * 200) * 0.02)); }
  function wallpaper(size, a = '#c9d3c0', b = '#b5c0aa') { const A = C(a), B = C(b); return fill(size, size, (u, v) => { const s = Math.sin(u * TAU * 8) > 0.6 ? 1 : 0; return sc(mx(A, B, s), 0.96 + vn(u * 50, v * 50) * 0.06); }); }
  function metal(size, c = '#b8bcc0') { const A = C(c); return fill(size, size, (u, v) => sc(A, 0.88 + vn(u * 3, v * 300) * 0.18)); }
  function water(size) { return fill(size, size, () => [1, 1, 1]); }
  return { coat, shell, eye, fin, fishBody, snake, bird, planks, plaster, tiles, rug, fabric, gravel, soil, grassGround, bark, bedding, leaves, backdrop, wallpaper, metal, water, fbm, vn, fill };
})();
