/* KEPT — procedural textures: coats, eyes, scales, feathers, house surfaces. All canvas-generated. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const T = (K.tex = {});

  T.canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(2, w | 0); c.height = Math.max(2, h | 0); return c; };
  T.tex = function (c, o) {
    o = o || {};
    const t = new THREE.CanvasTexture(c);
    if (o.srgb !== false) t.encoding = THREE.sRGBEncoding;
    if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
    else if (o.wrapU) { t.wrapS = THREE.RepeatWrapping; }
    t.anisotropy = K.gfx.aniso();
    return t;
  };

  /* ---------- periodic value noise ---------- */
  function vnoise(seed, period) {
    const r = U.rng(seed);
    const G = new Float32Array(4096);
    for (let i = 0; i < 4096; i++) G[i] = r();
    const px = period || 100000;
    const g = (a, b) => { a = ((a % px) + px) % px; return G[((a * 73856093) ^ (b * 19349663)) & 4095]; };
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return U.lerp(U.lerp(g(xi, yi), g(xi + 1, yi), u), U.lerp(g(xi, yi + 1), g(xi + 1, yi + 1), u), v);
    };
  }
  T.vnoise = vnoise;
  function fbm(seed, period, oct) {
    const ns = []; for (let i = 0; i < oct; i++) ns.push(vnoise(seed + i * 101, period * (1 << i)));
    return (x, y) => { let s = 0, a = 0.5, f = 1, t = 0; for (let i = 0; i < oct; i++) { s += ns[i](x * f, y * f) * a; t += a; a *= 0.5; f *= 2; } return s / t; };
  }
  T.fbm = fbm;

  /* low-res noise mask drawn up-scaled = soft organic blobs. Horizontally tileable. */
  function blobLayer(ctx, W, H, color, thr, cells, seed, yMask, soft) {
    const sw = 96, sh = 48;
    const c = T.canvas(sw, sh), x = c.getContext('2d');
    const id = x.createImageData(sw, sh);
    const n = fbm(seed, cells, 3);
    const rgb = U.hex2rgb(color);
    soft = soft || 0.06;
    for (let j = 0; j < sh; j++) {
      for (let i = 0; i < sw; i++) {
        let v = n(i / sw * cells, j / sh * cells * 0.5);
        let a = U.smooth(thr - soft, thr + soft, v);
        if (yMask) a *= yMask(j / sh, i / sw);
        const k = (j * sw + i) * 4;
        id.data[k] = rgb[0]; id.data[k + 1] = rgb[1]; id.data[k + 2] = rgb[2]; id.data[k + 3] = a * 255;
      }
    }
    x.putImageData(id, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(c, 0, 0, W, H); ctx.restore();
  }
  T.blobLayer = blobLayer;

  function vgrad(ctx, W, H, stops) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function rgba(hex, a) { const c = U.hex2rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  T.rgba = rgba;

  /* directional fur strokes give texture detail even without shell fur */
  function furStrokes(ctx, W, H, r, base, count, len, alpha) {
    const lw = Math.max(1, W / 380);
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const x = r() * W, y = r() * H;
      const light = r() > 0.5;
      ctx.strokeStyle = light ? rgba(U.shade(base, 0.35), alpha) : rgba(U.shade(base, -0.45), alpha);
      ctx.lineWidth = lw * (0.6 + r());
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (r() - 0.5) * len * 0.4, y + len * 0.5, x + (r() - 0.5) * len * 0.5, y + len * (0.6 + r() * 0.6));
      ctx.stroke();
    }
  }
  T.furStrokes = furStrokes;

  function ellipse(ctx, x, y, rx, ry, rot, fill) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot || 0, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
  /* draws at x and x±W so u-seam wraps */
  function wrapDraw(W, x, fn) { fn(x); if (x < W * 0.2) fn(x + W); if (x > W * 0.8) fn(x - W); }

  function stripesV(ctx, W, H, r, color, n, width, yTo, wob, skipFront) {
    for (let i = 0; i < n; i++) {
      const x0 = (i + 0.5) / n * W + (r() - 0.5) * W / n * 0.4;
      const u = x0 / W;
      if (skipFront && Math.abs(u - 0.25) < 0.06) continue;
      const w = width * W * (0.7 + r() * 0.6);
      wrapDraw(W, x0, x => {
        ctx.beginPath();
        const steps = 14, yEnd = H * yTo * (0.75 + r() * 0.3);
        for (let s = 0; s <= steps; s++) {
          const y = s / steps * yEnd;
          const xx = x + Math.sin(y / H * 9 + i) * wob * W;
          const ww = w * (1 - s / steps * 0.7);
          if (s === 0) ctx.moveTo(xx - ww / 2, y); else ctx.lineTo(xx - ww / 2, y);
        }
        for (let s = steps; s >= 0; s--) {
          const y = s / steps * yEnd;
          const xx = x + Math.sin(y / H * 9 + i) * wob * W;
          const ww = w * (1 - s / steps * 0.7);
          ctx.lineTo(xx + ww / 2, y);
        }
        ctx.closePath(); ctx.fillStyle = color; ctx.fill();
      });
    }
  }
  function bandsH(ctx, W, H, color, n, width, from, to) {
    for (let i = 0; i < n; i++) {
      const y = H * (from + (to - from) * (i + 0.5) / n);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let x = 0; x <= W; x += W / 16) ctx.lineTo(x, y + Math.sin(x / W * 12.6 + i) * H * 0.02);
      for (let x = W; x >= 0; x -= W / 16) ctx.lineTo(x, y + width * H + Math.sin(x / W * 12.6 + i) * H * 0.02);
      ctx.fill();
    }
  }
  function spots(ctx, W, H, r, color, n, rmin, rmax, y0, y1, ring, inner) {
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = H * (y0 + r() * (y1 - y0));
      const rr = (rmin + r() * (rmax - rmin)) * W;
      wrapDraw(W, x, xx => {
        if (ring) {
          ellipse(ctx, xx, y, rr * 1.25, rr * 0.95 * 2, r() * 3, color);
          ellipse(ctx, xx, y, rr * 0.7, rr * 0.55 * 2, 0, inner);
        } else ellipse(ctx, xx, y, rr, rr * (1.4 + r() * 0.8), r() * 3, color);
      });
    }
  }
  function bullseye(ctx, W, H, color, cx, cy, rx, ry, lw) {
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(cx, cy, rx * (1 - k * 0.32), ry * (1 - k * 0.32), 0, 0, Math.PI * 2); ctx.stroke(); }
    ellipse(ctx, cx, cy, rx * 0.12, ry * 0.12, 0, color);
  }
  function softShape(ctx, blur, fn) {
    ctx.save();
    if ('filter' in ctx) ctx.filter = 'blur(' + Math.max(0, blur | 0) + 'px)';
    fn(); ctx.restore();
  }

  const WHITE = '#f1eee7', PINK = '#d99a92', DARKPINK = '#a8605a';
  T.WHITE = WHITE; T.PINK = PINK;

  /* ---------- coat painting ----------
     look: {pattern, c0, c1, c2, seed}
     part: body | head | snout | legU | legL | ear | tail (solid colour passed) */
  T.coat = function (part, look, res, colorOverride) {
    const W = part === 'body' || part === 'head' || part === 'snout' ? res : res / 2;
    const H = part === 'body' || part === 'head' || part === 'snout' ? res / 2 : res / 2;
    const c = T.canvas(W, H), ctx = c.getContext('2d');
    const r = U.rng(look.seed + U.hash(part));
    const p = look.pattern, c0 = look.c0, c1 = look.c1 || look.c0, c2 = look.c2 || WHITE;
    const blur = Math.max(1, W / 160);
    const base = colorOverride || (T.partBase(part, look));
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);

    if (part === 'body') paintBody(ctx, W, H, r, p, c0, c1, c2, look, blur);
    else if (part === 'head') paintHead(ctx, W, H, r, p, c0, c1, c2, look, blur);
    else if (part === 'snout') paintSnout(ctx, W, H, r, p, c0, c1, c2, look, blur);
    else if (part === 'legU' || part === 'legL') paintLeg(ctx, W, H, r, p, c0, c1, c2, look, part === 'legL', blur);

    if (!look.hairless) furStrokes(ctx, W, H, r, base, Math.floor(W * H / 90), H * (look.longCoat ? 0.12 : 0.05), 0.22);
    else skinDetail(ctx, W, H, r, base);
    return c;
  };

  T.partBase = function (part, look) {
    const p = look.pattern, c0 = look.c0, c1 = look.c1 || c0;
    const dark = { point: 1, pointMitts: 1 };
    if (dark[p]) return part === 'body' || part === 'head' ? c0 : c1;
    if (p === 'van') return part === 'head' ? c0 : WHITE;
    if (p === 'dalmatian' || p === 'harlequin' || p === 'piebald') return part === 'ear' ? c1 : c0;
    if (p === 'saddle') return part === 'body' ? c1 : c1;
    if (p === 'blacktan') return part === 'legL' ? c1 : c0;
    if (p === 'possum') return part === 'head' || part === 'snout' ? WHITE : part === 'legL' || part === 'ear' ? '#1c1a19' : c0;
    if (p === 'raccoon') return part === 'legL' ? U.shade(c1, 0.15) : part === 'snout' ? U.mix(c0, WHITE, 0.6) : c0;
    if (p === 'hooded') return part === 'head' ? c0 : WHITE;
    if (p === 'ferret') return part === 'legL' || part === 'legU' ? c1 : c0;
    if (p === 'mask') return part === 'snout' || part === 'ear' ? c1 : c0;
    const fl = look.flags || {};
    if (p === 'primate') { const face = fl.face ? '#' + fl.face : '#2a2220', hand = fl.hand ? '#' + fl.hand : null; return part === 'snout' || part === 'ear' ? face : part === 'legL' && hand ? hand : part === 'legL' ? U.mix(c0, '#1c1816', 0.35) : c0; }
    if (p === 'fox') return part === 'legL' || part === 'ear' ? '#1c1816' : c0;
    if (p === 'panda') return part === 'legL' || part === 'legU' ? c1 : part === 'ear' ? c1 : c0;
    return c0;
  };

  function skinDetail(ctx, W, H, r, base) {
    for (let i = 0; i < W * H / 200; i++) {
      ctx.fillStyle = rgba(U.shade(base, r() > 0.5 ? 0.12 : -0.12), 0.25);
      ctx.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2);
    }
    ctx.strokeStyle = rgba(U.shade(base, -0.25), 0.35); ctx.lineWidth = Math.max(1, W / 300);
    for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * H; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 10, y + 4, x + 20, y - 4, x + 30 + r() * 30, y + r() * 6); ctx.stroke(); }
  }

  function bellyWhite(ctx, W, H, r, y, blur, color) {
    softShape(ctx, blur * 3, () => {
      ctx.fillStyle = color || WHITE; ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += W / 24) {
        const front = Math.exp(-Math.pow((x / W - 0.25) / 0.08, 2)) * 0.32;
        ctx.lineTo(x, H * (y - front) + Math.sin(x * 0.05 + r() * 2) * H * 0.03);
      }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    });
  }

  function paintBody(ctx, W, H, r, p, c0, c1, c2, look, blur) {
    // general shading: darker spine, lighter belly
    vgrad(ctx, W, H, [[0, rgba(U.shade(c0, -0.25), 0.55)], [0.35, rgba(c0, 0)], [0.8, rgba(U.shade(c0, 0.18), 0.35)], [1, rgba(U.shade(c0, 0.25), 0.5)]]);
    const ds = rgba(c1, 0.9);
    switch (p) {
      case 'tabby': case 'tabbyWhite':
        softShape(ctx, blur, () => {
          bullseye(ctx, W, H, ds, W * 0.0, H * 0.42, W * 0.09, H * 0.28, W * 0.018);
          bullseye(ctx, W, H, ds, W * 1.0, H * 0.42, W * 0.09, H * 0.28, W * 0.018);
          bullseye(ctx, W, H, ds, W * 0.5, H * 0.42, W * 0.09, H * 0.28, W * 0.018);
          stripesV(ctx, W, H, r, ds, 14, 0.012, 0.6, 0.01, true);
          ctx.fillStyle = ds; ctx.fillRect(0, 0, W, H * 0.1);
        });
        if (p === 'tabbyWhite') bellyWhite(ctx, W, H, r, 0.55, blur, c1 === WHITE ? WHITE : WHITE);
        break;
      case 'mackerel': softShape(ctx, blur, () => { stripesV(ctx, W, H, r, ds, 26, 0.012, 0.72, 0.008, true); ctx.fillStyle = ds; ctx.fillRect(0, 0, W, H * 0.09); }); break;
      case 'spotted': softShape(ctx, blur, () => spots(ctx, W, H, r, ds, 70, 0.006, 0.014, 0.08, 0.72)); break;
      case 'rosette': softShape(ctx, blur * 0.8, () => spots(ctx, W, H, r, ds, 55, 0.01, 0.018, 0.08, 0.75, true, rgba(U.shade(c0, -0.12), 1))); break;
      case 'ticked': case 'agouti':
        for (let i = 0; i < W * H / 25; i++) { ctx.fillStyle = rgba(r() > 0.5 ? c1 : U.shade(c0, 0.25), 0.25); ctx.fillRect(r() * W, r() * H * 0.8, 1, 2); }
        vgrad(ctx, W, H, [[0, rgba(c1, 0.5)], [0.3, rgba(c1, 0)]]);
        if (p === 'agouti') bellyWhite(ctx, W, H, r, 0.72, blur, c1);
        break;
      case 'point': case 'pointMitts':
        vgrad(ctx, W, H, [[0, rgba(U.mix(c0, c1, 0.35), 0.6)], [0.4, rgba(c0, 0)]]);
        softShape(ctx, blur * 6, () => ellipse(ctx, W * 0.75, H * 0.35, W * 0.07, H * 0.3, 0, rgba(c1, 0.35)));
        break;
      case 'bicolor': bellyWhite(ctx, W, H, r, 0.5, blur, c1 === c0 ? WHITE : c1); break;
      case 'van':
        softShape(ctx, blur * 2, () => { ellipse(ctx, W * 0.75, H * 0.12, W * 0.06, H * 0.1, 0.3, c1); });
        break;
      case 'tortie': blobLayer(ctx, W, H, c1, 0.5, 10, look.seed, null, 0.04); blobLayer(ctx, W, H, U.shade(c1, 0.25), 0.62, 14, look.seed + 7, null, 0.03); break;
      case 'calico':
        blobLayer(ctx, W, H, c0 === WHITE ? '#2a2523' : '#2a2523', 0.55, 6, look.seed, (y) => 1 - U.smooth(0.45, 0.6, y), 0.03);
        blobLayer(ctx, W, H, c1, 0.5, 7, look.seed + 13, (y) => 1 - U.smooth(0.45, 0.6, y), 0.03);
        break;
      case 'smoke': case 'sable': vgrad(ctx, W, H, [[0, rgba(c1, 0.95)], [0.45, rgba(c1, 0.35)], [0.75, rgba(c1, 0)]]); break;
      case 'saddle':
        softShape(ctx, blur * 3, () => {
          ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0);
          for (let x = W; x >= 0; x -= W / 24) { const front = Math.exp(-Math.pow((x / W - 0.25) / 0.1, 2)); ctx.lineTo(x, H * (0.45 - front * 0.3)); }
          ctx.closePath(); ctx.fill();
        });
        break;
      case 'blacktan':
        softShape(ctx, blur * 2, () => { ellipse(ctx, W * 0.25, H * 0.78, W * 0.07, H * 0.22, 0, c1); ctx.fillStyle = rgba(c1, 0.6); ctx.fillRect(0, H * 0.9, W, H * 0.1); });
        if (look.c2 && look.c2 !== c1) softShape(ctx, blur * 2, () => ellipse(ctx, W * 0.25, H * 0.82, W * 0.045, H * 0.2, 0, c2));
        break;
      case 'merle': blobLayer(ctx, W, H, c1, 0.58, 12, look.seed, null, 0.02); blobLayer(ctx, W, H, U.shade(c0, -0.2), 0.5, 20, look.seed + 3, null, 0.08);
        if (look.c2 && look.c2 !== c1) bellyWhite(ctx, W, H, r, 0.82, blur, c2); break;
      case 'brindle':
        ctx.globalAlpha = 0.55; stripesV(ctx, W, H, r, c1, 60, 0.004, 0.95, 0.02, false); ctx.globalAlpha = 1; break;
      case 'dalmatian': spots(ctx, W, H, r, c1, 90, 0.005, 0.011, 0.02, 0.95); break;
      case 'harlequin': blobLayer(ctx, W, H, c1, 0.6, 9, look.seed, null, 0.015); break;
      case 'piebald': blobLayer(ctx, W, H, c1, 0.56, 6, look.seed, null, 0.02); break;
      case 'mask': break;
      case 'primate': { const fl = look.flags || {};
        bellyWhite(ctx, W, H, r, 0.68, blur, rgba(U.mix(c0, c1, 0.6), 0.9));
        if (fl.pied) blobLayer(ctx, W, H, c1, 0.5, 6, look.seed, null, 0.03);
        if (fl.silver) softShape(ctx, blur * 3, () => { ctx.fillStyle = rgba('#a8a8a4', 0.8); ctx.fillRect(W * 0.3, 0, W * 0.5, H * 0.45); });
        if (fl.cape) softShape(ctx, blur * 3, () => { ctx.fillStyle = rgba('#' + fl.cape, 0.9); ctx.fillRect(W * 0.1, H * 0.3, W * 0.6, H * 0.4); });
        if (fl.whitefront) bellyWhite(ctx, W, H, r, 0.3, blur, '#f2eee4');
        break; }
      case 'fox': bellyWhite(ctx, W, H, r, 0.6, blur, c1); break;
      case 'panda': vgrad(ctx, W, H, [[0, rgba(c0, 0)], [0.5, rgba(c1, 0.15)], [1, rgba(c1, 0.95)]]); break;
      case 'raccoon': vgrad(ctx, W, H, [[0, rgba(c1, 0.55)], [0.4, rgba(c1, 0.1)], [1, rgba(U.shade(c0, 0.2), 0.4)]]); break;
      case 'possum': vgrad(ctx, W, H, [[0, rgba('#2a2826', 0.5)], [0.5, rgba(c0, 0)], [1, rgba('#3a3634', 0.5)]]); break;
      case 'deer': case 'fawn':
        bellyWhite(ctx, W, H, r, 0.78, blur, c1);
        softShape(ctx, blur * 3, () => ellipse(ctx, W * 0.75, H * 0.35, W * 0.05, H * 0.25, 0, c1));
        if (p === 'fawn' || look.flags.fawn) softShape(ctx, blur * 0.5, () => spots(ctx, W, H, r, rgba(WHITE, 0.9), 70, 0.004, 0.007, 0.08, 0.55));
        break;
      case 'squirrel': case 'chinchilla': case 'berkshire': case 'weasel': case 'stoat':
        bellyWhite(ctx, W, H, r, p === 'weasel' || p === 'stoat' ? 0.6 : 0.7, blur * (p === 'weasel' ? 0.3 : 1), c1);
        if (p === 'chinchilla') vgrad(ctx, W, H, [[0, rgba(U.shade(c0, -0.3), 0.6)], [0.4, rgba(c0, 0)]]);
        if (look.flags.stripe) softShape(ctx, blur, () => { ctx.fillStyle = rgba('#2a2420', 0.85); ctx.fillRect(0, 0, W, H * 0.06); });
        break;
      case 'chipmunk':
        bellyWhite(ctx, W, H, r, 0.72, blur, '#f2e6d0');
        softShape(ctx, blur, () => { stripesV(ctx, W, H, r, c1, 2, 0.01, 0.1, 0, false); ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H * 0.04); ctx.fillStyle = WHITE; ctx.fillRect(0, H * 0.13, W, H * 0.025); ctx.fillStyle = c1; ctx.fillRect(0, H * 0.18, W, H * 0.03); });
        break;
      case 'ferret': vgrad(ctx, W, H, [[0, rgba(c1, 0.75)], [0.5, rgba(c1, 0.25)], [1, rgba(c1, 0.1)]]); break;
      case 'hooded':
        softShape(ctx, blur, () => { ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H * 0.12); ellipse(ctx, W * 0.25, H * 0.15, W * 0.12, H * 0.25, 0, c0); });
        break;
      case 'roan': vgrad(ctx, W, H, [[0, rgba(c0, 1)], [0.6, rgba(c0, 0.2)]]); for (let i = 0; i < W * H / 30; i++) { ctx.fillStyle = rgba(c1, 0.5); ctx.fillRect(r() * W, r() * H, 2, 2); } break;
      case 'banded': softShape(ctx, blur * 2, () => { ctx.fillStyle = c1; ctx.fillRect(W * -0.04, 0, W * 0.1, H); ctx.fillRect(W * 0.46, 0, W * 0.08, H); ctx.fillRect(W * 0.96, 0, W * 0.1, H); }); bellyWhite(ctx, W, H, r, 0.7, blur, c1); break;
      case 'euro': bellyWhite(ctx, W, H, r, 0.6, blur, '#141312'); softShape(ctx, blur, () => spots(ctx, W, H, r, WHITE, 6, 0.012, 0.02, 0.4, 0.55)); break;
      case 'brushtail': case 'glider':
        bellyWhite(ctx, W, H, r, 0.7, blur, '#e8e2d8');
        if (p === 'glider') softShape(ctx, blur, () => { ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H * 0.05); });
        break;
      default: break;
    }
  }

  function paintHead(ctx, W, H, r, p, c0, c1, c2, look, blur) {
    const fx = W * 0.25, eyeY = H * 0.46;
    vgrad(ctx, W, H, [[0, rgba(U.shade(c0, -0.2), 0.45)], [0.5, rgba(c0, 0)], [1, rgba(U.shade(c0, 0.2), 0.45)]]);
    const ds = rgba(c1, 0.9);
    switch (p) {
      case 'tabby': case 'mackerel': case 'spotted': case 'rosette': case 'tabbyWhite': case 'ticked':
        softShape(ctx, blur * 0.7, () => {
          ctx.strokeStyle = ds; ctx.lineWidth = W * 0.008;
          // forehead "M"
          ctx.beginPath(); ctx.moveTo(fx - W * 0.05, H * 0.36); ctx.lineTo(fx - W * 0.025, H * 0.24); ctx.lineTo(fx, H * 0.33); ctx.lineTo(fx + W * 0.025, H * 0.24); ctx.lineTo(fx + W * 0.05, H * 0.36); ctx.stroke();
          for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(fx + (i - 1.5) * W * 0.02, H * 0.22); ctx.lineTo(fx + (i - 1.5) * W * 0.03, H * 0.02); ctx.stroke(); }
          // cheek lines
          ctx.beginPath(); ctx.moveTo(fx - W * 0.09, eyeY); ctx.quadraticCurveTo(fx - W * 0.13, H * 0.5, fx - W * 0.17, H * 0.56); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(fx + W * 0.09, eyeY); ctx.quadraticCurveTo(fx + W * 0.13, H * 0.5, fx + W * 0.17, H * 0.56); ctx.stroke();
        });
        if (p === 'tabbyWhite') softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.75, W * 0.08, H * 0.2, 0, WHITE));
        break;
      case 'point': case 'pointMitts':
        softShape(ctx, blur * 5, () => ellipse(ctx, fx, H * 0.55, W * 0.11, H * 0.22, 0, rgba(c1, 0.95)));
        break;
      case 'bicolor': case 'tabbyWhite2':
        softShape(ctx, blur * 2, () => {
          ctx.fillStyle = c1 === c0 ? WHITE : c1;
          ctx.beginPath(); ctx.moveTo(fx, H * 0.3); ctx.lineTo(fx - W * 0.1, H * 0.85); ctx.lineTo(fx + W * 0.1, H * 0.85); ctx.closePath(); ctx.fill();
          ellipse(ctx, fx, H * 0.82, W * 0.14, H * 0.18, 0, c1 === c0 ? WHITE : c1);
        });
        break;
      case 'van': softShape(ctx, blur * 2, () => { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(fx, H * 0.22); ctx.lineTo(fx - W * 0.07, H); ctx.lineTo(fx + W * 0.07, H); ctx.fill(); ctx.fillRect(W * 0.4, 0, W * 0.7, H); ctx.fillRect(0, H * 0.6, W, H * 0.4); }); break;
      case 'tortie': blobLayer(ctx, W, H, c1, 0.5, 8, look.seed + 2, null, 0.04); break;
      case 'calico': blobLayer(ctx, W, H, c1, 0.5, 6, look.seed + 21, y => 1 - U.smooth(0.5, 0.6, y), 0.03); blobLayer(ctx, W, H, '#2a2523', 0.58, 5, look.seed + 22, y => 1 - U.smooth(0.5, 0.6, y), 0.03); softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.75, W * 0.1, H * 0.25, 0, WHITE)); break;
      case 'smoke': case 'sable': vgrad(ctx, W, H, [[0, rgba(c1, 0.9)], [0.5, rgba(c1, 0.2)], [0.8, rgba(c1, 0)]]); break;
      case 'saddle': softShape(ctx, blur * 3, () => ellipse(ctx, fx, H * 0.4, W * 0.06, H * 0.12, 0, rgba(c0, 0.6))); break;
      case 'blacktan':
        softShape(ctx, blur * 1.5, () => {
          ellipse(ctx, fx - W * 0.055, H * 0.38, W * 0.014, H * 0.025, 0, c1); ellipse(ctx, fx + W * 0.055, H * 0.38, W * 0.014, H * 0.025, 0, c1);
          ellipse(ctx, fx, H * 0.7, W * 0.12, H * 0.16, 0, c1);
          if (look.c2 && look.c2 !== c1) { ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(fx, H * 0.18); ctx.lineTo(fx - W * 0.018, H * 0.6); ctx.lineTo(fx + W * 0.018, H * 0.6); ctx.fill(); }
        });
        break;
      case 'merle': blobLayer(ctx, W, H, c1, 0.55, 8, look.seed + 4, null, 0.02); break;
      case 'brindle': ctx.globalAlpha = 0.5; stripesV(ctx, W, H, r, c1, 40, 0.004, 0.9, 0.02, false); ctx.globalAlpha = 1; break;
      case 'dalmatian': spots(ctx, W, H, r, c1, 40, 0.004, 0.008, 0.05, 0.95); break;
      case 'harlequin': blobLayer(ctx, W, H, c1, 0.55, 6, look.seed + 9, null, 0.015); break;
      case 'piebald': softShape(ctx, blur * 2, () => { ellipse(ctx, fx - W * 0.08, eyeY, W * 0.07, H * 0.2, 0, c1); ellipse(ctx, fx + W * 0.08, eyeY, W * 0.07, H * 0.2, 0, c1); ctx.fillStyle = c1; ctx.fillRect(W * 0.4, 0, W * 0.7, H * 0.7); }); break;
      case 'mask': softShape(ctx, blur * 4, () => ellipse(ctx, fx, H * 0.58, W * 0.09, H * 0.18, 0, rgba(c1, 0.8))); break;
      case 'raccoon':
        softShape(ctx, blur * 1.2, () => {
          ellipse(ctx, fx, H * 0.32, W * 0.08, H * 0.1, 0, rgba(WHITE, 0.85));
          ellipse(ctx, fx - W * 0.075, eyeY, W * 0.065, H * 0.08, 0.25, c1);
          ellipse(ctx, fx + W * 0.075, eyeY, W * 0.065, H * 0.08, -0.25, c1);
          ctx.fillStyle = c1; ctx.fillRect(fx - W * 0.012, H * 0.3, W * 0.024, H * 0.22);
          ellipse(ctx, fx, H * 0.66, W * 0.07, H * 0.12, 0, rgba(WHITE, 0.85));
        });
        break;
      case 'possum': softShape(ctx, blur * 3, () => { ellipse(ctx, fx - W * 0.06, eyeY, W * 0.03, H * 0.07, 0, rgba('#3a3634', 0.7)); ellipse(ctx, fx + W * 0.06, eyeY, W * 0.03, H * 0.07, 0, rgba('#3a3634', 0.7)); ctx.fillStyle = rgba('#5a5654', 0.6); ctx.fillRect(fx - W * 0.012, H * 0.05, W * 0.024, H * 0.4); ctx.fillStyle = rgba(c0, 0.8); ctx.fillRect(W * 0.45, 0, W * 0.6, H); }); break;
      case 'deer': case 'fawn': softShape(ctx, blur * 1.5, () => { ellipse(ctx, fx - W * 0.07, eyeY, W * 0.03, H * 0.06, 0, rgba(c1, 0.9)); ellipse(ctx, fx + W * 0.07, eyeY, W * 0.03, H * 0.06, 0, rgba(c1, 0.9)); ellipse(ctx, fx, H * 0.85, W * 0.09, H * 0.12, 0, c1); }); break;
      case 'ferret': softShape(ctx, blur * 2, () => { ctx.fillStyle = rgba(c1, 0.85); ctx.fillRect(fx - W * 0.13, eyeY - H * 0.07, W * 0.26, H * 0.12); ctx.fillStyle = rgba(c0, 1); ctx.fillRect(fx - W * 0.012, eyeY - H * 0.1, W * 0.024, H * 0.2); ellipse(ctx, fx, H * 0.72, W * 0.08, H * 0.12, 0, c0); }); break;
      case 'weasel': case 'stoat': case 'squirrel': case 'chinchilla': case 'berkshire': case 'chipmunk': case 'brushtail': case 'glider':
        softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.82, W * 0.12, H * 0.2, 0, c1 === c0 ? U.shade(c0, 0.3) : c1));
        if (p === 'chipmunk' || p === 'glider') softShape(ctx, blur, () => { ctx.fillStyle = rgba(p === 'glider' ? c1 : '#1c1a19', 0.8); ctx.fillRect(fx - W * 0.008, H * 0.05, W * 0.016, H * 0.4); });
        break;
      case 'primate': { const fl = look.flags || {}, face = fl.face ? '#' + fl.face : '#2a2220';
        softShape(ctx, blur * 1.5, () => { ellipse(ctx, fx, H * 0.6, W * 0.095, H * 0.3, 0, face); if (fl.cap) ellipse(ctx, fx, H * 0.12, W * 0.1, H * 0.16, 0, rgba(U.shade(look.c0, -0.4), 0.95)); if (fl.eyering) { ellipse(ctx, fx - W * 0.06, eyeY, W * 0.04, H * 0.13, 0, '#141210'); ellipse(ctx, fx + W * 0.06, eyeY, W * 0.04, H * 0.13, 0, '#141210'); } if (fl.bluecheeks) { ellipse(ctx, fx - W * 0.07, H * 0.72, W * 0.025, H * 0.2, 0, '#3a8ac8'); ellipse(ctx, fx + W * 0.07, H * 0.72, W * 0.025, H * 0.2, 0, '#3a8ac8'); ctx.fillStyle = '#c82a2a'; ctx.fillRect(fx - W * 0.008, H * 0.4, W * 0.016, H * 0.45); } });
        break; }
      case 'fox': softShape(ctx, blur * 2, () => { ellipse(ctx, fx - W * 0.07, H * 0.72, W * 0.06, H * 0.2, 0, c1); ellipse(ctx, fx + W * 0.07, H * 0.72, W * 0.06, H * 0.2, 0, c1); ellipse(ctx, fx, H * 0.85, W * 0.06, H * 0.14, 0, c1); }); break;
      case 'panda': softShape(ctx, blur * 2, () => { ellipse(ctx, fx, H * 0.6, W * 0.11, H * 0.3, 0, '#f4eee4'); ellipse(ctx, fx - W * 0.06, eyeY, W * 0.025, H * 0.09, 0.2, c1); ellipse(ctx, fx + W * 0.06, eyeY, W * 0.025, H * 0.09, -0.2, c1); }); break;
      case 'hooded': break;
      default: break;
    }
  }

  function paintSnout(ctx, W, H, r, p, c0, c1, c2, look, blur) {
    const fx = W * 0.25;
    const lighter = U.shade(ctx.fillStyle, 0.12);
    vgrad(ctx, W, H, [[0, rgba(U.shade(c0, -0.15), 0.25)], [1, rgba(lighter, 0.4)]]);
    if (p === 'bicolor' || p === 'tabbyWhite' || p === 'calico') softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.6, W * 0.25, H * 0.5, 0, WHITE));
    if (p === 'blacktan' || p === 'saddle') softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.7, W * 0.3, H * 0.4, 0, c1));
    if (p === 'saddle') softShape(ctx, blur * 2, () => ellipse(ctx, fx, H * 0.2, W * 0.12, H * 0.25, 0, rgba(c0, 0.8)));
    if (p === 'raccoon') softShape(ctx, blur, () => { ctx.fillStyle = rgba(look.c1, 0.9); ctx.fillRect(fx - W * 0.03, 0, W * 0.06, H * 0.4); });
    if (p === 'deer' || p === 'fawn') softShape(ctx, blur * 2, () => { ellipse(ctx, fx, H * 0.75, W * 0.25, H * 0.3, 0, c1); ellipse(ctx, fx, H * 0.15, W * 0.1, H * 0.2, 0, U.shade(c0, -0.2)); });
    // whisker pads
    if (look.whiskers) for (let i = 0; i < 24; i++) ellipse(ctx, fx + (r() - 0.5) * W * 0.3, H * (0.5 + r() * 0.2), W * 0.003, W * 0.003, 0, rgba(U.shade(c0, -0.5), 0.6));
  }

  function paintLeg(ctx, W, H, r, p, c0, c1, c2, look, lower, blur) {
    const ds = rgba(c1, 0.85);
    switch (p) {
      case 'tabby': case 'mackerel': case 'spotted': case 'rosette': case 'tabbyWhite': softShape(ctx, blur, () => bandsH(ctx, W, H, ds, lower ? 4 : 3, 0.06, 0.1, 0.95)); break;
      case 'brindle': ctx.globalAlpha = 0.5; stripesV(ctx, W, H, r, c1, 20, 0.008, 1, 0.03, false); ctx.globalAlpha = 1; break;
      case 'dalmatian': spots(ctx, W, H, r, c1, 14, 0.02, 0.04, 0, 1); break;
      case 'merle': case 'harlequin': case 'piebald': case 'tortie': blobLayer(ctx, W, H, c1, 0.6, 5, look.seed + (lower ? 31 : 37), null, 0.03); break;
      case 'calico': if (!lower) blobLayer(ctx, W, H, c1, 0.6, 5, look.seed + 41, null, 0.03); break;
      case 'sable': case 'smoke': vgrad(ctx, W, H, [[0, rgba(c1, lower ? 0.2 : 0.6)], [1, rgba(c1, 0)]]); break;
      case 'point': case 'pointMitts': if (!lower) vgrad(ctx, W, H, [[0, rgba(c0, 0.9)], [1, rgba(c0, 0)]]); break;
      case 'blacktan': if (!lower) vgrad(ctx, W, H, [[0.6, rgba(c1, 0)], [1, rgba(c1, 0.95)]]); break;
      default: break;
    }
    const sock = T.sockColor(look);
    if (sock && lower) softShape(ctx, blur * 2, () => { ctx.fillStyle = sock; ctx.fillRect(0, H * (look.pattern === 'tabbyWhite' || look.pattern === 'bicolor' ? 0.35 : 0.65), W, H); });
  }

  /* paw/sock colour or null */
  T.sockColor = function (look) {
    const p = look.pattern;
    if (p === 'bicolor' || p === 'tabbyWhite' || p === 'pointMitts' || p === 'calico' || (p === 'blacktan' && look.c2 && look.c2 !== look.c1)) return WHITE;
    if (p === 'van' || p === 'dalmatian' || p === 'harlequin') return null;
    return null;
  };

  /* ---------- fur shell noise: random strand heights ---------- */
  let furNoiseTex = null;
  T.furNoise = function () {
    if (furNoiseTex) return furNoiseTex;
    const n = 128, data = new Uint8Array(n * n * 4), r = U.rng(1337);
    for (let i = 0; i < n * n; i++) { const v = Math.pow(r(), 0.7) * 255; data[i * 4] = v; data[i * 4 + 1] = v; data[i * 4 + 2] = v; data[i * 4 + 3] = 255; }
    const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
    furNoiseTex = t; return t;
  };

  /* ---------- normal maps ---------- */
  T.normalFromCanvas = function (src, strength) {
    const w = src.width, h = src.height;
    const sx = src.getContext('2d').getImageData(0, 0, w, h).data;
    const c = T.canvas(w, h), ctx = c.getContext('2d'), out = ctx.createImageData(w, h);
    const hgt = (x, y) => sx[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (hgt(x - 1, y) - hgt(x + 1, y)) * strength, dy = (hgt(x, y - 1) - hgt(x, y + 1)) * strength;
      const l = Math.sqrt(dx * dx + dy * dy + 1), k = (y * w + x) * 4;
      out.data[k] = (dx / l * 0.5 + 0.5) * 255; out.data[k + 1] = (dy / l * 0.5 + 0.5) * 255; out.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; out.data[k + 3] = 255;
    }
    ctx.putImageData(out, 0, 0); return c;
  };
  const normCache = {};
  T.furNormal = function (res) {
    const key = 'fur' + res;
    if (normCache[key]) return normCache[key];
    const w = Math.min(512, res), h = w / 2, c = T.canvas(w, h), ctx = c.getContext('2d'), r = U.rng(99);
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 6; i++) { const x = r() * w, y = r() * h; ctx.strokeStyle = r() > 0.5 ? '#c8c8c8' : '#404040'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 2, y + 3 + r() * 4); ctx.stroke(); }
    const t = T.tex(T.normalFromCanvas(c, 2.2), { srgb: false });
    normCache[key] = t; return t;
  };
  T.skinNormal = function (res) {
    const key = 'skin' + res;
    if (normCache[key]) return normCache[key];
    const w = Math.min(512, res), h = w / 2, c = T.canvas(w, h), ctx = c.getContext('2d'), n = fbm(5, 16, 4);
    const id = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.abs(n(x / w * 16, y / h * 8) - 0.5) * 2; const k = (y * w + x) * 4; id.data[k] = id.data[k + 1] = id.data[k + 2] = (1 - Math.pow(v, 0.4)) * 255; id.data[k + 3] = 255; }
    ctx.putImageData(id, 0, 0);
    const t = T.tex(T.normalFromCanvas(c, 3), { srgb: false });
    normCache[key] = t; return t;
  };

  /* ---------- eyes ---------- */
  T.iris = function (color, pupil, res, seed) {
    const W = Math.max(64, Math.min(512, res / 2)), H = W / 2;
    const c = T.canvas(W, H), ctx = c.getContext('2d'), r = U.rng(seed || 3);
    const cx = W * 0.25, cy = H * 0.5, R = H * 0.3;
    ctx.fillStyle = '#2a1a14'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    g.addColorStop(0, U.shade(color, 0.35)); g.addColorStop(0.55, color); g.addColorStop(0.9, U.shade(color, -0.45)); g.addColorStop(1, '#0c0806');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 160; i++) {
      const a = r() * Math.PI * 2, l0 = R * (0.25 + r() * 0.2), l1 = R * (0.7 + r() * 0.3);
      ctx.strokeStyle = rgba(r() > 0.5 ? U.shade(color, 0.5) : U.shade(color, -0.5), 0.35); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * l0, cy + Math.sin(a) * l0); ctx.lineTo(cx + Math.cos(a) * l1, cy + Math.sin(a) * l1); ctx.stroke();
    }
    ctx.fillStyle = '#030303';
    ctx.beginPath();
    if (pupil === 'slit') ctx.ellipse(cx, cy, R * 0.14, R * 0.85, 0, 0, Math.PI * 2);
    else if (pupil === 'horiz') ctx.ellipse(cx, cy, R * 0.65, R * 0.28, 0, 0, Math.PI * 2);
    else if (pupil === 'black') ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
    else ctx.arc(cx, cy, R * 0.38, 0, Math.PI * 2);
    ctx.fill();
    return c;
  };
  /* emissive mask = pupil area (tapetum lucidum eyeshine) */
  T.eyeshineMask = function (pupil, res) {
    const W = Math.max(64, Math.min(256, res / 4)), H = W / 2;
    const c = T.canvas(W, H), ctx = c.getContext('2d');
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const cx = W * 0.25, cy = H * 0.5, R = H * 0.3;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, '#fff'); g.addColorStop(0.6, '#888'); g.addColorStop(1, '#000');
    ctx.fillStyle = g; ctx.beginPath();
    if (pupil === 'slit') ctx.ellipse(cx, cy, R * 0.5, R, 0, 0, Math.PI * 2); else ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    return c;
  };

  /* ---------- reptile & fish & feathers ---------- */
  T.snakeSkin = function (look, res) {
    const W = res, H = res / 4, c = T.canvas(W, H), ctx = c.getContext('2d'), r = U.rng(look.seed);
    const c0 = look.c0, c1 = look.c1 || c0, c2 = look.c2 || '#141414', p = look.pattern;
    // in tube uv: x along body length, y around girth (0 = back, 0.5 = belly)
    ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H);
    const belly = (y0, y1, col) => { ctx.fillStyle = col; ctx.fillRect(0, H * y0, W, H * (y1 - y0)); };
    switch (p) {
      case 'blotch': case 'retic':
        for (let i = 0; i < 46; i++) {
          const x = (i + r() * 0.5) / 46 * W;
          softShape(ctx, 2, () => { ellipse(ctx, x, H * 0.0, W * 0.012, H * 0.28, 0, c1); ellipse(ctx, x, H * 1.0, W * 0.012, H * 0.28, 0, c1); ellipse(ctx, x + W * 0.01, H * 0.32, W * 0.006, H * 0.08, 0, c1); ellipse(ctx, x + W * 0.01, H * 0.68, W * 0.006, H * 0.08, 0, c1); });
          if (p === 'retic') { ctx.strokeStyle = '#141210'; ctx.lineWidth = 2; ctx.strokeRect(x - W * 0.01, H * 0.05, W * 0.02, H * 0.35); }
        }
        belly(0.42, 0.58, U.mix(c0, '#f0e8d8', 0.6));
        break;
      case 'saddle': for (let i = 0; i < 52; i++) { const x = (i + 0.5) / 52 * W; softShape(ctx, 1, () => { ctx.fillStyle = '#141414'; ctx.fillRect(x - W * 0.008, 0, W * 0.016, H * 0.3); ctx.fillRect(x - W * 0.008, H * 0.7, W * 0.016, H * 0.3); ctx.fillStyle = c1; ctx.fillRect(x - W * 0.006, 0, W * 0.012, H * 0.27); ctx.fillRect(x - W * 0.006, H * 0.73, W * 0.012, H * 0.27); }); } belly(0.42, 0.58, '#f0ece4'); break;
      case 'band': for (let i = 0; i < 40; i++) { const x = (i + 0.5) / 40 * W; ctx.fillStyle = c1; ctx.fillRect(x, 0, W * 0.006, H); } break;
      case 'tri': for (let i = 0; i < 30; i++) { const x = (i + 0.5) / 30 * W; ctx.fillStyle = c1; ctx.fillRect(x, 0, W * 0.012, H); ctx.fillStyle = c2; ctx.fillRect(x + W * 0.003, 0, W * 0.006, H); } break;
      case 'stripe': ctx.fillStyle = c1; ctx.fillRect(0, H * 0.0, W, H * 0.05); ctx.fillRect(0, H * 0.95, W, H * 0.05); ctx.fillRect(0, H * 0.3, W, H * 0.04); ctx.fillRect(0, H * 0.66, W, H * 0.04); belly(0.42, 0.58, U.shade(c1, 0.3)); break;
      case 'pied': blobLayer(ctx, W, H, c1, 0.55, 30, look.seed, null, 0.02); break;
      default: belly(0.42, 0.58, U.mix(c0, c1, 0.5)); break;
    }
    // scale grid
    const sw = Math.max(4, W / 260), sh = sw * 0.9;
    ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 1;
    for (let y = 0, row = 0; y < H; y += sh, row++) for (let x = (row % 2) * sw / 2; x < W; x += sw) { ctx.beginPath(); ctx.moveTo(x, y + sh / 2); ctx.lineTo(x + sw / 2, y); ctx.lineTo(x + sw, y + sh / 2); ctx.lineTo(x + sw / 2, y + sh); ctx.closePath(); ctx.stroke(); }
    return c;
  };

  T.fishSkin = function (look, res) {
    const W = res, H = res / 2, c = T.canvas(W, H), ctx = c.getContext('2d'), r = U.rng(look.seed);
    const c0 = look.c0, c1 = look.c1 || c0, p = look.pattern;
    // lathe uv: x around body (0.5 = one flank), y along length (0 = nose .. 1 = tail)
    ctx.fillStyle = c0; ctx.fillRect(0, 0, W, H);
    switch (p) {
      case 'gradient': { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); break; }
      case 'koi': blobLayer(ctx, W, H, c1, 0.55, 6, look.seed, null, 0.02); if (look.flags.tri) blobLayer(ctx, W, H, '#f2efe8', 0.62, 7, look.seed + 4, null, 0.02); break;
      case 'stripes': for (let i = 0; i < 4; i++) { ctx.fillStyle = c1; ctx.fillRect(0, H * (0.2 + i * 0.18), W, H * 0.04); } break;
      case 'stripesH': for (let i = 0; i < 5; i++) { ctx.fillStyle = c1; ctx.fillRect(W * (0.1 + i * 0.2), 0, W * 0.035, H); } break;
      case 'neon': ctx.fillStyle = c1; ctx.fillRect(0, H * 0.55, W, H * 0.45); ctx.fillStyle = '#c8e8ff'; for (const x of [0.25, 0.75]) { ctx.fillStyle = c0; ctx.fillRect(W * (x - 0.05), 0, W * 0.1, H * 0.8); } break;
      case 'discus': for (let i = 0; i < 40; i++) { ctx.strokeStyle = c1; ctx.lineWidth = W * 0.006; ctx.beginPath(); const x = r() * W; ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 20, H * 0.3, x - 20, H * 0.6, x + 10, H); ctx.stroke(); } break;
      case 'oscar': blobLayer(ctx, W, H, c1, 0.6, 8, look.seed, null, 0.03); break;
      case 'clown': for (const y of [0.22, 0.5, 0.82]) { ctx.fillStyle = '#141414'; ctx.fillRect(0, H * (y - 0.06), W, H * 0.12); ctx.fillStyle = c1; ctx.fillRect(0, H * (y - 0.045), W, H * 0.09); } break;
      case 'tang': ctx.fillStyle = c1; softShape(ctx, 3, () => { for (const x of [0.25, 0.75]) { ctx.beginPath(); ctx.ellipse(W * x, H * 0.55, W * 0.06, H * 0.3, 0, 0, Math.PI * 2); ctx.fill(); } }); ctx.fillStyle = '#f2d82a'; ctx.fillRect(0, H * 0.9, W, H * 0.1); break;
      case 'spots': spots(ctx, W, H, r, c1, 80, 0.004, 0.009, 0, 1); break;
      default: break;
    }
    // scales
    const s = Math.max(4, W / 90);
    for (let y = 0, row = 0; y < H; y += s * 0.6, row++) for (let x = (row % 2) * s / 2; x < W; x += s) {
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, s * 0.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
    // belly lighter
    const g2 = ctx.createLinearGradient(0, 0, W, 0);
    g2.addColorStop(0, 'rgba(255,255,255,0.25)'); g2.addColorStop(0.25, 'rgba(255,255,255,0)'); g2.addColorStop(0.75, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,255,255,0.25)');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    return c;
  };
  T.finTex = function (color, edge, res) {
    const W = Math.max(64, res / 4), H = W, c = T.canvas(W, H), ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, rgba(color, 0.95)); g.addColorStop(1, rgba(edge || color, 0.55));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = rgba(U.shade(color, -0.4), 0.7); ctx.lineWidth = Math.max(1, W / 90);
    for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, H * i / 18); ctx.lineTo(W, H * (i / 18) * 1.1 - H * 0.05); ctx.stroke(); }
    return c;
  };
  T.feathers = function (base, accent, res, kind, seed) {
    const W = res, H = res / 2, c = T.canvas(W, H), ctx = c.getContext('2d'), r = U.rng(seed || 7);
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
    const s = kind === 'wing' ? W / 28 : W / 60;
    for (let y = -s, row = 0; y < H + s; y += s * 0.55, row++) for (let x = (row % 2) * s / 2 - s; x < W + s; x += s * 0.9) {
      const col = kind === 'wing' && y > H * 0.55 ? accent : U.jitter(base, r, 0.08);
      ctx.fillStyle = col; ctx.strokeStyle = rgba(U.shade(base, -0.45), 0.5); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(x, y, s * 0.5, s * (kind === 'wing' ? 1.4 : 0.8), 0, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = rgba(U.shade(col, 0.4), 0.35); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 0.7); ctx.stroke();
    }
    return c;
  };

  /* ---------- house surfaces ---------- */
  const surf = {};
  T.surface = function (kind, res) {
    const key = kind + res;
    if (surf[key]) return surf[key];
    const W = res, H = res, c = T.canvas(W, H), ctx = c.getContext('2d'), r = U.rng(U.hash(kind));
    let normal = null, rep = [1, 1];
    if (kind === 'wood') {
      const planks = 6; rep = [3, 3];
      for (let i = 0; i < planks; i++) {
        const y0 = i / planks * H, ph = H / planks, col = U.jitter('#4a3426', r, 0.12);
        ctx.fillStyle = col; ctx.fillRect(0, y0, W, ph);
        for (let k = 0; k < 26; k++) { ctx.strokeStyle = rgba(U.shade(col, r() > 0.5 ? -0.35 : 0.2), 0.35); ctx.lineWidth = 1 + r() * 2; ctx.beginPath(); const yy = y0 + r() * ph; ctx.moveTo(0, yy); for (let x = 0; x <= W; x += W / 20) ctx.lineTo(x, yy + Math.sin(x / W * 6 + k) * ph * 0.06); ctx.stroke(); }
        ctx.fillStyle = '#120c08'; ctx.fillRect(0, y0, W, Math.max(2, H / 300));
        const cut = r() * W; ctx.fillRect(cut, y0, Math.max(2, W / 400), ph);
      }
      blobLayer(ctx, W, H, '#0c0806', 0.7, 6, 41, null, 0.2);
      for (let i = 0; i < 60; i++) { ctx.strokeStyle = 'rgba(200,180,150,0.08)'; ctx.beginPath(); const x = r() * W, y = r() * H; ctx.moveTo(x, y); ctx.lineTo(x + r() * 80 - 40, y + r() * 10); ctx.stroke(); }
    } else if (kind === 'tile' || kind === 'clinicfloor') {
      const n = kind === 'tile' ? 8 : 6; rep = [2, 2];
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const col = kind === 'tile' ? U.jitter('#b8b4a8', r, 0.06) : ((i + j) % 2 ? U.jitter('#6a7a62', r, 0.05) : U.jitter('#c8c2a8', r, 0.05));
        ctx.fillStyle = col; ctx.fillRect(i * W / n, j * H / n, W / n, H / n);
      }
      ctx.strokeStyle = '#3a3630'; ctx.lineWidth = Math.max(2, W / 200);
      for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(i * W / n, 0); ctx.lineTo(i * W / n, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * H / n); ctx.lineTo(W, i * H / n); ctx.stroke(); }
      blobLayer(ctx, W, H, '#2a2014', 0.68, 5, 77, null, 0.2);
      ctx.strokeStyle = 'rgba(20,16,12,0.6)'; ctx.lineWidth = 1; for (let i = 0; i < 6; i++) { ctx.beginPath(); let x = r() * W, y = r() * H; ctx.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; ctx.lineTo(x, y); } ctx.stroke(); }
    } else if (kind.indexOf('wall') === 0) {
      const tint = { wall_living: '#5a4a3e', wall_kitchen: '#6a6450', wall_hall: '#4a4440', wall_pet: '#4e5a52', wall_bedroom: '#58485a', wall_bath: '#7a8282', wall_clinic: '#8a9488' }[kind] || '#5a4a3e';
      rep = [2, 1];
      ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H);
      const sw = W / 8;
      for (let i = 0; i < 8; i++) { ctx.fillStyle = rgba(U.shade(tint, i % 2 ? 0.08 : -0.06), 1); ctx.fillRect(i * sw, 0, sw, H); }
      if (kind !== 'wall_bath' && kind !== 'wall_clinic') {
        ctx.strokeStyle = rgba(U.shade(tint, 0.25), 0.45); ctx.lineWidth = Math.max(1, W / 300);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) {
          const cx = (i + 0.5) * sw, cy = (j + 0.5) * H / 6 + (i % 2) * H / 12;
          ctx.beginPath(); ctx.ellipse(cx, cy, sw * 0.22, H * 0.06, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy - H * 0.07); ctx.quadraticCurveTo(cx + sw * 0.3, cy, cx, cy + H * 0.07); ctx.quadraticCurveTo(cx - sw * 0.3, cy, cx, cy - H * 0.07); ctx.stroke();
        }
      } else { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, i * H / 12); ctx.lineTo(W, i * H / 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * W / 12, 0); ctx.lineTo(i * W / 12, H); ctx.stroke(); } }
      blobLayer(ctx, W, H, '#1a120a', 0.62, 4, U.hash(kind), (y) => 0.6 + y * 0.4, 0.18);
      vgrad(ctx, W, H, [[0, 'rgba(0,0,0,0.35)'], [0.15, 'rgba(0,0,0,0)'], [0.85, 'rgba(0,0,0,0)'], [1, 'rgba(10,6,2,0.55)']]);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(30,20,10,0.25)'; const x = r() * W; ctx.fillRect(x, 0, 2 + r() * 4, H * (0.2 + r() * 0.5)); }
    } else if (kind === 'ceiling') {
      ctx.fillStyle = '#6a6660'; ctx.fillRect(0, 0, W, H); rep = [2, 2];
      blobLayer(ctx, W, H, '#7a7468', 0.5, 20, 8, null, 0.2);
      blobLayer(ctx, W, H, '#4a3a22', 0.7, 3, 9, null, 0.05);
    } else if (kind === 'rug') {
      ctx.fillStyle = '#4a1414'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#a8843a'; ctx.lineWidth = W / 60; ctx.strokeRect(W * 0.06, H * 0.06, W * 0.88, H * 0.88);
      ctx.strokeStyle = '#1a2a4a'; ctx.lineWidth = W / 40; ctx.strokeRect(W * 0.12, H * 0.12, W * 0.76, H * 0.76);
      ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.moveTo(W / 2, H * 0.25); ctx.lineTo(W * 0.75, H / 2); ctx.lineTo(W / 2, H * 0.75); ctx.lineTo(W * 0.25, H / 2); ctx.fill();
      ctx.fillStyle = '#2a0a0a'; ctx.beginPath(); ctx.arc(W / 2, H / 2, W * 0.1, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < W * H / 40; i++) { ctx.fillStyle = rgba(r() > 0.5 ? '#000000' : '#c8a878', 0.08); ctx.fillRect(r() * W, r() * H, 2, 2); }
      blobLayer(ctx, W, H, '#100806', 0.66, 5, 12, null, 0.12);
    } else if (kind === 'fabric') {
      ctx.fillStyle = '#3a3a2c'; ctx.fillRect(0, 0, W, H); rep = [2, 2];
      for (let y = 0; y < H; y += 3) { ctx.fillStyle = y % 6 ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.05)'; ctx.fillRect(0, y, W, 1); }
      for (let x = 0; x < W; x += 3) { ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(x, 0, 1, H); }
      blobLayer(ctx, W, H, '#1a1610', 0.62, 5, 31, null, 0.2);
    } else if (kind === 'darkwood') {
      ctx.fillStyle = '#2a1c14'; ctx.fillRect(0, 0, W, H);
      for (let k = 0; k < 60; k++) { ctx.strokeStyle = rgba(r() > 0.5 ? '#120a06' : '#4a3424', 0.4); ctx.lineWidth = 1 + r() * 2; ctx.beginPath(); const yy = r() * H; ctx.moveTo(0, yy); for (let x = 0; x <= W; x += W / 20) ctx.lineTo(x, yy + Math.sin(x / W * 5 + k) * 8); ctx.stroke(); }
    } else if (kind === 'metal') {
      ctx.fillStyle = '#8a8c8e'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < H; i += 2) { ctx.fillStyle = rgba(r() > 0.5 ? '#ffffff' : '#000000', 0.05); ctx.fillRect(0, i, W, 1); }
      blobLayer(ctx, W, H, '#5a3a1a', 0.68, 6, 17, null, 0.1);
    } else if (kind === 'night') {
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05070e'); g.addColorStop(0.6, '#1a2236'); g.addColorStop(1, '#0a0c10');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(220,230,255,0.9)'; ctx.beginPath(); ctx.arc(W * 0.72, H * 0.22, W * 0.05, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 80; i++) { ctx.fillStyle = 'rgba(255,255,255,' + r() * 0.6 + ')'; ctx.fillRect(r() * W, r() * H * 0.5, 1, 1); }
      ctx.fillStyle = '#020203';
      for (let i = 0; i < 14; i++) { const x = r() * W, h = H * (0.25 + r() * 0.4); ctx.beginPath(); ctx.moveTo(x - W * 0.06, H); ctx.lineTo(x, H - h); ctx.lineTo(x + W * 0.06, H); ctx.fill(); }
      ctx.fillRect(0, H * 0.82, W, H * 0.2);
    }
    const t = T.tex(c, { repeat: rep });
    if (kind === 'wood' || kind === 'tile' || kind.indexOf('wall') === 0 || kind === 'clinicfloor') {
      const small = T.canvas(Math.min(256, W), Math.min(256, H)); small.getContext('2d').drawImage(c, 0, 0, small.width, small.height);
      normal = T.tex(T.normalFromCanvas(small, 1.5), { srgb: false, repeat: rep });
    }
    surf[key] = { map: t, normal };
    return surf[key];
  };
  T.clearSurfaceCache = () => { Object.keys(surf).forEach(k => { surf[k].map.dispose(); if (surf[k].normal) surf[k].normal.dispose(); delete surf[k]; }); Object.keys(normCache).forEach(k => { normCache[k].dispose(); delete normCache[k]; }); };

  /* animated TV static */
  T.staticCanvas = function () {
    const c = T.canvas(96, 72);
    const tex = T.tex(c);
    const ctx = c.getContext('2d'), id = ctx.createImageData(96, 72);
    tex.tick = function (on, t) {
      for (let i = 0; i < id.data.length; i += 4) { const v = on ? Math.random() * 200 : 4; id.data[i] = v * 0.9; id.data[i + 1] = v * 0.95; id.data[i + 2] = v; id.data[i + 3] = 255; }
      if (on && Math.sin(t * 0.7) > 0.96) { for (let y = 20; y < 52; y++) for (let x = 40; x < 56; x++) { const k = (y * 96 + x) * 4; const d = Math.hypot(x - 48, (y - 30) * 0.8); if (d < 7 || (y > 36 && Math.abs(x - 48) < 9 - (y - 36) * 0.1)) { id.data[k] = id.data[k + 1] = id.data[k + 2] = 0; } } }
      ctx.putImageData(id, 0, 0); tex.needsUpdate = true;
    };
    return tex;
  };
})(window.K);
