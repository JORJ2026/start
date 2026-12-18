// Night Keeper — procedural canvas textures (coats, eyes, house surfaces)
(function (NK) {
  'use strict';
  const U = NK.U;
  const T = { cache: {} };

  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function toTex(c, srgb, repeat) {
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    else { t.wrapS = THREE.RepeatWrapping; }
    return t;
  }
  T.clear = function () { Object.values(T.cache).forEach(v => { if (v && v.dispose) v.dispose(); else if (v) Object.values(v).forEach(x => x && x.dispose && x.dispose()); }); T.cache = {}; };

  // soft blob helper
  function blob(ctx, x, y, rx, ry, color, alpha, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    const [r, gg, b] = U.hexToRgb(color);
    g.addColorStop(0, U.rgbStr(r, gg, b, alpha)); g.addColorStop(0.7, U.rgbStr(r, gg, b, alpha * 0.85)); g.addColorStop(1, U.rgbStr(r, gg, b, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // irregular patch (multiple blobs) for tortie/merle/calico/harlequin
  function patch(ctx, x, y, r, color, alpha, rnd) {
    const n = 4 + Math.floor(rnd() * 5);
    for (let i = 0; i < n; i++) blob(ctx, x + (rnd() - 0.5) * r * 1.4, y + (rnd() - 0.5) * r * 0.9, r * (0.35 + rnd() * 0.5), r * (0.3 + rnd() * 0.45), color, alpha, rnd() * 3);
  }
  function wrapDraw(W, fn) { fn(0); fn(-W); fn(W); } // draw with horizontal wrap for seamless u

  // ---------------------------------------------------------------- COATS
  // spec: {coat, pattern, base, sec, seed}, part: 'body' | 'base' | 'sec' | 'belly'
  T.coat = function (spec, part, size) {
    size = size || 512;
    const key = ['coat', spec.coat, spec.pattern, spec.base, spec.sec, spec.seed, part, size].join('|');
    if (T.cache[key]) return T.cache[key];
    const W = size, H = Math.max(64, size >> 1);
    const c = canvas(W, H), ctx = c.getContext('2d');
    const bump = canvas(W, H), bctx = bump.getContext('2d');
    const rnd = U.rng(spec.seed || 'x');
    const base = U.col(spec.base), sec = U.col(spec.sec);
    const hairless = spec.coat === 'hairless';
    let main = part === 'sec' ? sec : base;
    if (part === 'belly') main = U.mix(base, '#efe6d6', 0.7);

    // base with countershading (darker spine at v=0, lighter belly at v=1)
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, U.shade(main, 0.78)); grad.addColorStop(0.45, main); grad.addColorStop(1, U.shade(main, 1.18));
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    // subtle large-scale mottling
    for (let i = 0; i < 40; i++) blob(ctx, rnd() * W, rnd() * H, W * (0.03 + rnd() * 0.08), H * (0.04 + rnd() * 0.1), rnd() < 0.5 ? U.shade(main, 0.85) : U.shade(main, 1.1), 0.25, rnd() * 3);

    if (part === 'body' && !hairless) drawPattern(ctx, W, H, spec, rnd, base, sec);
    if (part === 'body' && hairless) {
      // hairless: skin mottling (pigment spots) + wrinkles
      if (spec.sec && spec.sec !== spec.base) for (let i = 0; i < 18; i++) patch(ctx, rnd() * W, rnd() * H, W * 0.05, sec, 0.35, rnd);
    }

    // fur strands (pixel-level for speed): each strand is a short streak blended into colour + bump maps
    if (!hairless) {
      const id = ctx.getImageData(0, 0, W, H); const src = new Uint8ClampedArray(id.data); const d = id.data;
      const bid = bctx.createImageData(W, H); const bd = bid.data;
      for (let i = 0; i < bd.length; i += 4) { bd[i] = bd[i + 1] = bd[i + 2] = 110; bd[i + 3] = 255; }
      const n = Math.min(60000, Math.floor(W * H / (spec.coat === 'long' ? 8 : 11)));
      const len = Math.max(3, spec.coat === 'long' ? H * 0.05 : spec.coat === 'rex' || spec.coat === 'curly' ? H * 0.018 : H * 0.026);
      for (let i = 0; i < n; i++) {
        const x0 = rnd() * W, y0 = rnd() * H;
        const si = ((y0 | 0) * W + (x0 | 0)) * 4;
        const k = 0.72 + rnd() * 0.56;
        const r = src[si] * k, g = src[si + 1] * k, b = src[si + 2] * k;
        let ang = Math.PI / 2 + (rnd() - 0.5) * 0.6;
        if (spec.coat === 'curly' || spec.coat === 'rex') ang += (rnd() - 0.5) * 3;
        if (spec.coat === 'wire') ang += (rnd() - 0.5) * 1.6;
        const l = len * (0.5 + rnd()); const dx = Math.cos(ang), dy = Math.sin(ang); const bv = 140 + rnd() * 115;
        for (let t = 0; t < l; t++) {
          let px = (x0 + dx * t) | 0, py = (y0 + dy * t) | 0; if (py < 0 || py >= H) break; px = ((px % W) + W) % W;
          const o = (py * W + px) * 4; const a = 0.55 * (1 - t / l * 0.5);
          d[o] += (r - d[o]) * a; d[o + 1] += (g - d[o + 1]) * a; d[o + 2] += (b - d[o + 2]) * a;
          const bb = bv * (1 - t / l * 0.4); bd[o] += (bb - bd[o]) * 0.6; bd[o + 1] = bd[o + 2] = bd[o];
        }
      }
      ctx.putImageData(id, 0, 0); bctx.putImageData(bid, 0, 0);
    } else {
      bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, W, H);
      bctx.strokeStyle = 'rgba(40,40,40,0.5)';
      for (let i = 0; i < 70; i++) { bctx.lineWidth = 1 + rnd() * 2; const x = rnd() * W, y = rnd() * H; bctx.beginPath(); bctx.moveTo(x, y); bctx.bezierCurveTo(x + 20, y + rnd() * 10, x + 40, y - rnd() * 10, x + 60 + rnd() * 40, y); bctx.stroke(); }
      const id = ctx.getImageData(0, 0, W, H); const d = id.data;
      for (let i = 0; i < d.length; i += 4) { const nn = (rnd() - 0.5) * 14; d[i] += nn; d[i + 1] += nn; d[i + 2] += nn; }
      ctx.putImageData(id, 0, 0);
    }
    const res = { map: toTex(c, true), bump: toTex(bump, false) };
    T.cache[key] = res;
    return res;
  };

  function drawPattern(ctx, W, H, s, rnd, base, sec) {
    const p = s.pattern;
    const white = U.col('white');
    if (p === 'tabby' || p === 'brindle' || p === 'stripes') {
      const n = p === 'brindle' ? 46 : p === 'stripes' ? 7 : 16;
      ctx.strokeStyle = sec;
      wrapDraw(W, (ox) => {
        for (let i = 0; i < n; i++) {
          const x0 = ox + (i / n) * W + (rnd() - 0.5) * W / n * 0.5;
          ctx.globalAlpha = p === 'brindle' ? 0.35 + rnd() * 0.3 : 0.75;
          ctx.lineWidth = (p === 'brindle' ? W * 0.004 : W * 0.012) * (0.6 + rnd() * 0.8) * (p === 'stripes' ? 3 : 1);
          ctx.beginPath(); ctx.moveTo(x0, 0);
          const end = p === 'stripes' ? H : H * (0.55 + rnd() * 0.2);
          for (let y = 0; y <= end; y += H / 14) ctx.lineTo(x0 + Math.sin(y * 0.05 + i) * W * 0.008 + (rnd() - 0.5) * W * 0.006, y);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 0.8; ctx.fillStyle = sec; ctx.fillRect(0, 0, W, H * 0.05); ctx.globalAlpha = 1; // spine line
    } else if (p === 'spotted') {
      for (let i = 0; i < 160; i++) {
        const x = rnd() * W, y = rnd() * H * 0.85, r = W * (0.006 + rnd() * 0.012);
        if (s.flags && s.flags.includes('rosette')) {
          ctx.globalAlpha = 0.85; ctx.strokeStyle = sec; ctx.lineWidth = r * 0.55;
          ctx.beginPath(); ctx.ellipse(x, y, r * 1.6, r * 1.2, rnd(), 0.3, Math.PI * 1.7); ctx.stroke();
          blob(ctx, x, y, r * 1.2, r * 0.9, U.shade(base, 0.8), 0.6, 0);
        } else blob(ctx, x, y, r * 1.2, r, sec, 0.9, rnd() * 3);
      }
      ctx.globalAlpha = 1;
    } else if (p === 'ticked' || p === 'roan' || p === 'fawn') {
      if (p === 'fawn') { // fawn spots along the back
        for (let i = 0; i < 90; i++) blob(ctx, rnd() * W, H * (0.08 + rnd() * 0.35), W * 0.006, W * 0.005, '#f4efe4', 0.95, 0);
        bellyBand(ctx, W, H, '#efe6d6', 0.7, rnd);
      } else {
        const n = p === 'roan' ? 9000 : 14000;
        for (let i = 0; i < n; i++) { ctx.fillStyle = rnd() < 0.5 ? sec : U.shade(base, 1.2); ctx.globalAlpha = 0.5; ctx.fillRect(rnd() * W, rnd() * H, 1.5, 3); }
        ctx.globalAlpha = 1;
      }
    } else if (p === 'bicolor' || p === 'pied' || p === 'calico' || p === 'van' || p === 'belly' || p === 'opossum') {
      const bellyCol = (p === 'belly' || p === 'opossum') ? sec : white;
      if (p === 'van') { ctx.fillStyle = white; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) patch(ctx, rnd() * W, rnd() * H * 0.4, W * 0.04, sec, 0.8, rnd); return; }
      const bc = (p === 'bicolor' || p === 'calico') ? sec : bellyCol;
      bellyBand(ctx, W, H, p === 'bicolor' ? sec : bc, 1, rnd, p === 'bicolor' ? 0.5 : 0.62);
      if (p === 'calico') { bellyBand(ctx, W, H, white, 1, rnd, 0.5); for (let i = 0; i < 10; i++) patch(ctx, rnd() * W, rnd() * H * 0.5, W * 0.07, i % 2 ? U.col('orange') : U.col('black'), 0.95, rnd); }
      if (p === 'pied' || p === 'bicolor') for (let i = 0; i < 5; i++) patch(ctx, rnd() * W, rnd() * H * 0.45, W * 0.05, p === 'pied' ? sec : white, p === 'pied' ? 0.95 : 0.6, rnd);
      if (p === 'opossum') { for (let i = 0; i < 5000; i++) { ctx.fillStyle = rnd() < 0.5 ? '#202020' : '#e8e8e8'; ctx.globalAlpha = 0.35; ctx.fillRect(rnd() * W, rnd() * H * 0.7, 1, 5); } ctx.globalAlpha = 1; }
    } else if (p === 'tricolor') {
      bellyBand(ctx, W, H, white, 1, rnd, 0.62);
      ctx.fillStyle = sec === white ? U.col('black') : U.col('black');
      ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(0, 0);
      for (let x = 0; x <= W; x += W / 30) ctx.lineTo(x, H * (0.28 + Math.sin(x * 0.04) * 0.04 + rnd() * 0.03));
      ctx.lineTo(W, 0); ctx.fill(); ctx.globalAlpha = 1;
    } else if (p === 'saddle' || p === 'hooded') {
      ctx.fillStyle = sec; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(0, 0);
      const d = p === 'hooded' ? 0.12 : 0.36;
      for (let x = 0; x <= W; x += W / 30) ctx.lineTo(x, H * (d + Math.sin(x * 0.03) * 0.05 + rnd() * 0.03));
      ctx.lineTo(W, 0); ctx.fill(); ctx.globalAlpha = 1;
    } else if (p === 'tortie' || p === 'merle' || p === 'harlequin' || p === 'blotch' || p === 'koi') {
      const cnt = p === 'harlequin' ? 22 : p === 'koi' ? 6 : 26;
      const col = p === 'merle' ? U.col('black') : sec;
      for (let i = 0; i < cnt; i++) patch(ctx, rnd() * W, rnd() * H * (p === 'koi' ? 0.55 : 1), W * (p === 'koi' ? 0.09 : 0.035 + rnd() * 0.03), col, 0.95, rnd);
      if (p === 'merle') for (let i = 0; i < 20; i++) patch(ctx, rnd() * W, rnd() * H, W * 0.02, U.col('gray'), 0.6, rnd);
      if (p === 'tortie') for (let i = 0; i < 15; i++) patch(ctx, rnd() * W, rnd() * H, W * 0.02, U.col('cream'), 0.5, rnd);
    } else if (p === 'marbled') {
      ctx.strokeStyle = sec; ctx.globalAlpha = 0.85;
      for (let i = 0; i < 9; i++) { ctx.lineWidth = W * 0.012; ctx.beginPath(); const y0 = rnd() * H * 0.7; for (let x = -10; x <= W + 10; x += 8) ctx.lineTo(x, y0 + Math.sin(x * 0.02 + i) * H * 0.08 + Math.sin(x * 0.07) * H * 0.02); ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else if (p === 'raccoon') {
      for (let i = 0; i < 8000; i++) { ctx.fillStyle = rnd() < 0.5 ? '#2a2a2a' : '#d8d8d8'; ctx.globalAlpha = 0.25; ctx.fillRect(rnd() * W, rnd() * H, 1, 5); }
      ctx.globalAlpha = 1; bellyBand(ctx, W, H, U.shade(base, 1.2), 0.8, rnd, 0.7);
    } else if (p === 'clown' || p === 'neon' || p === 'triband' || p === 'bands') {
      // vertical bands in u (around body) for fish (u around = top-bottom) — handled with x stripes
      const n = p === 'clown' ? 3 : p === 'bands' ? 4 : 1;
      for (let i = 0; i < n; i++) { ctx.fillStyle = sec; ctx.globalAlpha = 1; ctx.fillRect(0, H * (0.2 + i * (p === 'bands' ? 0.18 : 0.25)), W, H * (p === 'bands' ? 0.05 : 0.06)); }
    } else if (p === 'mask' || p === 'tanpoint' || p === 'point') {
      if (p === 'point') { ctx.globalAlpha = 0.25; ctx.fillStyle = sec; ctx.fillRect(0, 0, W, H * 0.12); ctx.globalAlpha = 1; }
    }
  }
  function bellyBand(ctx, W, H, color, alpha, rnd, start) {
    start = start || 0.62; ctx.fillStyle = color; ctx.globalAlpha = alpha; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += W / 40) ctx.lineTo(x, H * (start + Math.sin(x * 0.05) * 0.03 + (rnd() - 0.5) * 0.03));
    ctx.lineTo(W, H); ctx.fill(); ctx.globalAlpha = 1;
  }

  // strand alpha for fur shells (nearest filtered noise)
  T.strands = function (size) {
    const key = 'strands|' + size; if (T.cache[key]) return T.cache[key];
    const W = size, H = size >> 1; const c = canvas(W, H), ctx = c.getContext('2d');
    const id = ctx.createImageData(W, H); const d = id.data; const rnd = U.rng(size);
    for (let i = 0; i < d.length; i += 4) { const v = Math.pow(rnd(), 0.8) * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    ctx.putImageData(id, 0, 0);
    const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.wrapS = THREE.RepeatWrapping;
    T.cache[key] = t; return t;
  };

  // ---------------------------------------------------------------- SCALES / FEATHERS / SNAKE
  T.scales = function (spec, size, kind) {
    size = size || 512;
    const key = ['scales', kind, spec.pattern, spec.base, spec.sec, spec.seed, size].join('|'); if (T.cache[key]) return T.cache[key];
    const W = size, H = size >> 1; const c = canvas(W, H), ctx = c.getContext('2d');
    const bump = canvas(W, H), b = bump.getContext('2d'); const rnd = U.rng(spec.seed || 'f');
    const base = U.col(spec.base), sec = U.col(spec.sec);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, U.shade(base, 0.7)); g.addColorStop(0.5, base); g.addColorStop(1, U.shade(base, 1.35));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    drawPattern(ctx, W, H, spec, rnd, base, sec);
    if (spec.pattern === 'neon') { ctx.fillStyle = U.col('sky'); ctx.fillRect(0, H * 0.3, W, H * 0.08); ctx.fillStyle = sec; ctx.fillRect(W * 0.0, H * 0.42, W * 0.35, H * 0.2); }
    b.fillStyle = '#777'; b.fillRect(0, 0, W, H);
    const s = kind === 'feather' ? W / 40 : W / 90;
    for (let y = 0; y < H + s; y += s * 0.55) for (let x = 0; x < W + s; x += s) {
      const ox = (Math.round(y / (s * 0.55)) % 2) * s * 0.5;
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x + ox, y, s * 0.55, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,' + (kind === 'feather' ? 0.06 : 0.1) + ')'; ctx.beginPath(); ctx.arc(x + ox, y - 1, s * 0.45, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
      const gr = b.createRadialGradient(x + ox, y - s * 0.2, 0, x + ox, y, s * 0.6); gr.addColorStop(0, '#bbb'); gr.addColorStop(1, '#444');
      b.fillStyle = gr; b.beginPath(); b.arc(x + ox, y, s * 0.55, 0, Math.PI); b.fill();
    }
    if (kind === 'feather') { // feather barbs
      for (let i = 0; i < 9000; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.beginPath(); const x = rnd() * W, y = rnd() * H; ctx.moveTo(x, y); ctx.lineTo(x + 2, y + 4); ctx.stroke(); }
    }
    const res = { map: toTex(c, true), bump: toTex(bump, false) }; T.cache[key] = res; return res;
  };

  T.snake = function (spec, size) {
    size = size || 512;
    const key = ['snake', spec.pattern, spec.base, spec.sec, spec.seed, size].join('|'); if (T.cache[key]) return T.cache[key];
    const W = size * 2, H = size >> 2; // u along length (repeated), v around
    const c = canvas(W, H), ctx = c.getContext('2d'); const bump = canvas(W, H), b = bump.getContext('2d');
    const rnd = U.rng(spec.seed || 's'); const base = U.col(spec.base), sec = U.col(spec.sec);
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
    // belly stripe (v around: belly at ~0.5–0.75 when spine at 0 / 1)
    const belly = ctx.createLinearGradient(0, 0, 0, H);
    belly.addColorStop(0, 'rgba(0,0,0,0.15)'); belly.addColorStop(0.35, 'rgba(255,255,255,0)'); belly.addColorStop(0.5, 'rgba(255,240,220,0.55)'); belly.addColorStop(0.65, 'rgba(255,255,255,0)'); belly.addColorStop(1, 'rgba(0,0,0,0.15)');
    const n = 26;
    for (let i = 0; i < n; i++) {
      const x = (i / n) * W + rnd() * 6;
      if (spec.pattern === 'saddles' || spec.pattern === 'ballpython') {
        for (const yc of [0, H]) blob(ctx, x, yc, W / n * 0.42, H * 0.32, sec, 0.95, 0);
        if (spec.pattern === 'ballpython') blob(ctx, x + W / n / 2, H * 0.25, W / n * 0.2, H * 0.12, '#2a1d12', 0.8, 0);
        ctx.strokeStyle = U.shade(sec, 0.5); ctx.lineWidth = 2; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.ellipse(x, 0, W / n * 0.4, H * 0.3, 0, 0, Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
      } else if (spec.pattern === 'bands') { ctx.fillStyle = sec; ctx.fillRect(x, 0, W / n * 0.28, H); }
      else if (spec.pattern === 'triband') { ctx.fillStyle = '#111'; ctx.fillRect(x, 0, W / n * 0.18, H); ctx.fillStyle = '#e8d070'; ctx.fillRect(x + W / n * 0.18, 0, W / n * 0.12, H); ctx.fillStyle = '#111'; ctx.fillRect(x + W / n * 0.3, 0, W / n * 0.18, H); }
    }
    ctx.fillStyle = belly; ctx.fillRect(0, 0, W, H);
    b.fillStyle = '#666'; b.fillRect(0, 0, W, H);
    const s = H / 9;
    for (let y = 0; y < H + s; y += s * 0.6) for (let x = 0; x < W + s; x += s) {
      const ox = (Math.round(y / (s * 0.6)) % 2) * s * 0.5;
      b.fillStyle = '#bbb'; b.beginPath(); b.moveTo(x + ox, y - s * 0.4); b.lineTo(x + ox + s * 0.45, y); b.lineTo(x + ox, y + s * 0.4); b.lineTo(x + ox - s * 0.45, y); b.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.moveTo(x + ox, y - s * 0.4); ctx.lineTo(x + ox + s * 0.45, y); ctx.lineTo(x + ox, y + s * 0.4); ctx.lineTo(x + ox - s * 0.45, y); ctx.closePath(); ctx.stroke();
    }
    const res = { map: toTex(c, true), bump: toTex(bump, false) }; T.cache[key] = res; return res;
  };

  // ---------------------------------------------------------------- EYES
  T.eye = function (iris, pupil, size) {
    size = size || 256;
    const key = ['eye', iris, pupil, size].join('|'); if (T.cache[key]) return T.cache[key];
    const W = size, H = size >> 1; const c = canvas(W, H), ctx = c.getContext('2d');
    ctx.fillStyle = pupil === 'dark' ? '#0b0806' : '#f0e8dc'; ctx.fillRect(0, 0, W, H);
    const cx = W * 0.25, cy = H * 0.5, R = H * 0.42;
    const ir = U.hexToRgb(iris);
    const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    g.addColorStop(0, U.rgbStr(ir[0] * 1.3, ir[1] * 1.3, ir[2] * 1.3)); g.addColorStop(0.7, U.rgbStr(ir[0], ir[1], ir[2])); g.addColorStop(1, U.rgbStr(ir[0] * 0.35, ir[1] * 0.35, ir[2] * 0.35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.5, R, 0, 0, Math.PI * 2); ctx.fill(); // u is 2x stretched
    for (let i = 0; i < 80; i++) { const a = Math.random() * Math.PI * 2; ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * 0.15, cy + Math.sin(a) * R * 0.3); ctx.lineTo(cx + Math.cos(a) * R * 0.48, cy + Math.sin(a) * R * 0.95); ctx.stroke(); }
    ctx.fillStyle = '#050404';
    if (pupil === 'slit') { ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.07, R * 0.85, 0, 0, Math.PI * 2); ctx.fill(); }
    else if (pupil === 'horiz') { ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.32, R * 0.22, 0, 0, Math.PI * 2); ctx.fill(); }
    else if (pupil !== 'dark') { ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.22, R * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }
    const t = toTex(c, true); T.cache[key] = t; return t;
  };

  // ---------------------------------------------------------------- HOUSE SURFACES
  T.surface = function (kind, size) {
    size = size || 512; const key = 'surf|' + kind + '|' + size; if (T.cache[key]) return T.cache[key];
    const W = size, H = size; const c = canvas(W, H), ctx = c.getContext('2d'); const bump = canvas(W, H), b = bump.getContext('2d');
    const rnd = U.rng(kind);
    b.fillStyle = '#808080'; b.fillRect(0, 0, W, H);
    if (kind === 'wood') {
      const planks = 6;
      for (let i = 0; i < planks; i++) {
        const y = i * H / planks; const tone = U.mix('#4a3020', '#6b4a32', rnd());
        ctx.fillStyle = tone; ctx.fillRect(0, y, W, H / planks);
        for (let k = 0; k < 40; k++) { ctx.strokeStyle = 'rgba(20,10,5,' + (0.08 + rnd() * 0.15) + ')'; ctx.lineWidth = 1 + rnd() * 2; ctx.beginPath(); const yy = y + rnd() * H / planks; ctx.moveTo(0, yy); for (let x = 0; x < W; x += 20) ctx.lineTo(x, yy + Math.sin(x * 0.01 + k) * 3); ctx.stroke(); }
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, y, W, 2); b.fillStyle = '#202020'; b.fillRect(0, y, W, 3);
        const off = rnd() * W; ctx.fillRect(off, y, 2, H / planks); b.fillRect(off, y, 3, H / planks);
      }
      for (let i = 0; i < 12; i++) blob(ctx, rnd() * W, rnd() * H, 30 + rnd() * 60, 20 + rnd() * 40, '#1a0f08', 0.25, rnd() * 3);
    } else if (kind === 'wallpaper' || kind === 'wallpaper2' || kind === 'wallpaper3') {
      const bg = kind === 'wallpaper' ? '#4b4a3a' : kind === 'wallpaper2' ? '#3d2f33' : '#2f3a3a';
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(200,190,150,0.13)'; ctx.lineWidth = 2;
      for (let y = 0; y < H; y += H / 4) for (let x = 0; x < W; x += W / 4) {
        const ox = (y / (H / 4)) % 2 ? W / 8 : 0; ctx.beginPath();
        ctx.ellipse(x + ox, y, W / 22, H / 12, 0, 0, Math.PI * 2); ctx.moveTo(x + ox, y - H / 12); ctx.bezierCurveTo(x + ox + W / 14, y - H / 20, x + ox + W / 14, y + H / 20, x + ox, y + H / 12); ctx.moveTo(x + ox, y - H / 12); ctx.bezierCurveTo(x + ox - W / 14, y - H / 20, x + ox - W / 14, y + H / 20, x + ox, y + H / 12); ctx.stroke();
      }
      for (let i = 0; i < 14; i++) { const x = rnd() * W; const g = ctx.createLinearGradient(x, 0, x, H); g.addColorStop(0, 'rgba(30,25,10,0.0)'); g.addColorStop(rnd() * 0.6 + 0.2, 'rgba(30,25,10,0.35)'); g.addColorStop(1, 'rgba(30,25,10,0)'); ctx.fillStyle = g; ctx.fillRect(x, 0, 6 + rnd() * 26, H); }
      for (let i = 0; i < 6; i++) blob(ctx, rnd() * W, rnd() * H, 40 + rnd() * 80, 30 + rnd() * 60, '#1a160c', 0.3, 0);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, H * 0.97, W, H * 0.03);
    } else if (kind === 'tile') {
      const n = 8; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { ctx.fillStyle = (x + y) % 2 ? '#b8b2a4' : '#2a2826'; ctx.fillRect(x * W / n, y * H / n, W / n, H / n); }
      ctx.strokeStyle = '#555'; ctx.lineWidth = 2; for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(i * W / n, 0); ctx.lineTo(i * W / n, H); ctx.moveTo(0, i * H / n); ctx.lineTo(W, i * H / n); ctx.stroke(); b.fillStyle = '#333'; b.fillRect(i * W / n - 1, 0, 3, H); b.fillRect(0, i * H / n - 1, W, 3); }
      for (let i = 0; i < 20; i++) blob(ctx, rnd() * W, rnd() * H, 20 + rnd() * 60, 20 + rnd() * 50, '#3a3020', 0.25, 0);
    } else if (kind === 'carpet') {
      ctx.fillStyle = '#4a1e1e'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(200,160,90,0.35)'; ctx.lineWidth = 6; ctx.strokeRect(20, 20, W - 40, H - 40); ctx.lineWidth = 2; ctx.strokeRect(40, 40, W - 80, H - 80);
      ctx.beginPath(); ctx.ellipse(W / 2, H / 2, W / 4, H / 5, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 20000; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.15)' : 'rgba(255,200,160,0.06)'; ctx.fillRect(rnd() * W, rnd() * H, 2, 2); }
      for (let i = 0; i < 20000; i++) { const v = (rnd() * 255) | 0; b.fillStyle = U.rgbStr(v, v, v, 0.5); b.fillRect(rnd() * W, rnd() * H, 2, 2); }
    } else if (kind === 'ceiling' || kind === 'plaster') {
      ctx.fillStyle = kind === 'ceiling' ? '#5d5a52' : '#77736a'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 30; i++) blob(ctx, rnd() * W, rnd() * H, 30 + rnd() * 90, 30 + rnd() * 90, '#2a261c', 0.18, 0);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 6; i++) { let x = rnd() * W, y = rnd() * H; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 10; k++) { x += (rnd() - 0.5) * 40; y += rnd() * 30; ctx.lineTo(x, y); } ctx.stroke(); }
      for (let i = 0; i < 6000; i++) { const v = (100 + rnd() * 80) | 0; b.fillStyle = U.rgbStr(v, v, v, 0.6); b.fillRect(rnd() * W, rnd() * H, 3, 3); }
    } else if (kind === 'fabric') {
      ctx.fillStyle = '#3a3f2e'; ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 3) { ctx.fillStyle = 'rgba(0,0,0,' + (y % 6 ? 0.12 : 0.04) + ')'; ctx.fillRect(0, y, W, 1); }
      for (let x = 0; x < W; x += 3) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(x, 0, 1, H); }
      for (let i = 0; i < 8; i++) blob(ctx, rnd() * W, rnd() * H, 40, 30, '#1c1a10', 0.3, 0);
    } else if (kind === 'metal') {
      ctx.fillStyle = '#8a8c8e'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 400; i++) { ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(0, rnd() * H, W, 1); }
      for (let i = 0; i < 12; i++) blob(ctx, rnd() * W, rnd() * H, 30, 20, '#5a3a1a', 0.3, 0);
    } else if (kind === 'darkwood') {
      ctx.fillStyle = '#2b1c12'; ctx.fillRect(0, 0, W, H);
      for (let k = 0; k < 90; k++) { ctx.strokeStyle = 'rgba(0,0,0,' + (0.1 + rnd() * 0.2) + ')'; ctx.lineWidth = 1 + rnd() * 2; ctx.beginPath(); const yy = rnd() * H; ctx.moveTo(0, yy); for (let x = 0; x < W; x += 16) ctx.lineTo(x, yy + Math.sin(x * 0.02 + k) * 5); ctx.stroke(); }
    } else if (kind === 'grass') {
      ctx.fillStyle = '#18200f'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 30000; i++) { ctx.fillStyle = U.rgbStr(20 + rnd() * 30, 30 + rnd() * 40, 10 + rnd() * 15); ctx.fillRect(rnd() * W, rnd() * H, 1, 3); }
    }
    const res = { map: toTex(c, true, [1, 1]), bump: toTex(bump, false, [1, 1]) };
    T.cache[key] = res; return res;
  };

  T.staticTex = function () {
    const c = canvas(128, 96); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    t.userData = { update() { const ctx = c.getContext('2d'); const id = ctx.createImageData(128, 96); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } ctx.putImageData(id, 0, 0); t.needsUpdate = true; } };
    return t;
  };
  T.glow = function () {
    if (T.cache.glow) return T.cache.glow; const c = canvas(64, 64), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,230,180,0.5)'); g.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64); T.cache.glow = new THREE.CanvasTexture(c); return T.cache.glow;
  };
  T.paper = function (text) {
    const c = canvas(256, 320), ctx = c.getContext('2d'); ctx.fillStyle = '#d8cfb4'; ctx.fillRect(0, 0, 256, 320);
    for (let i = 0; i < 8; i++) blob(ctx, Math.random() * 256, Math.random() * 320, 40, 30, '#8a6a3a', 0.2, 0);
    ctx.fillStyle = '#2a2018'; ctx.font = 'italic 16px Georgia'; for (let i = 0; i < 12; i++) ctx.fillRect(20, 30 + i * 22, 160 + Math.random() * 60, 2);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  };

  NK.Tex = T;
})(window.NK);
