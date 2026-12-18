/* PopFold pop-up book engine: draws a perspective book and animates every paper mechanism when tapped. */
"use strict";
(function () {
  const PF = window.PF = window.PF || {};
  const W = 1280, H = 720, S = 2250, SIN = 0.62, COS = 0.785, SINF = 0.80, CX = 640, CY = 598, FOLD = 1.12;
  const E_ANG = Math.asin(SIN);
  const TABLES = {oak: ["#9a6a3c", "#6e4624"], walnut: ["#6a4630", "#3e281c"], linen: ["#d8ccb4", "#a99c82"], rug: ["#8a3f3f", "#5a2328"]};
  const PAPER = "#f4ecd8";
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = p => p * p * (3 - 2 * p);
  const back = p => { const c = 1.35; const t = p - 1; return 1 + (c + 1) * t * t * t + c * t * t; };
  const persp = y => 1 / (1 + 0.8 * y);
  function proj(x, y, z) {
    const p = persp(y), k = S * p;
    return {x: CX + x * k, y: CY - (y * SIN + (z || 0) * COS) * k, k};
  }
  // ---- images -----------------------------------------------------------------------------
  const cache = {};
  PF.loadImage = function (file) {
    if (!cache[file]) {
      cache[file] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "assets/" + file; });
    }
    return cache[file];
  };
  PF.imgs = {};
  async function loadArt(book, indices) {
    const files = new Set();
    const add = a => { if (a && a.f) files.add(a.f); };
    add(book.cover);
    indices.forEach(i => {
      const p = book.pages[i]; if (!p) return;
      add(p.left); add(p.right);
      p.elements.forEach(e => {
        add(e.art_ref);
        const pr = e.params || {};
        add(pr.under_art); add(pr.art_b); add(pr.top_art);
        (pr.layers || []).forEach(l => add(l.art_ref));
      });
    });
    await Promise.all([...files].map(async f => { PF.imgs[f] = await PF.loadImage(f); }));
  }
  const IM = a => (a && a.f ? PF.imgs[a.f] : null);

  // ---- engine -----------------------------------------------------------------------------
  PF.Engine = function (canvas) {
    const ctx = canvas.getContext("2d");
    const self = this;
    let book = null, mode = "cover", idx = 0, openT = 0, turn = null, time = 0;
    let rts = [], order = [], spreadCache = {}, onChange = null;
    canvas.width = W; canvas.height = H;

    this.onChange = fn => { onChange = fn; };
    this.get = () => ({mode, idx, n: book ? book.pages.length : 0, allDone: this.allDone(), next: this.nextTarget()});

    this.load = async function (b) {
      book = b; mode = "cover"; idx = 0; openT = 0; turn = null; spreadCache = {}; rts = []; order = [];
      await loadArt(book, [0, 1]);
      loadArt(book, book.pages.map((_, i) => i));        // the rest streams in
      fire();
    };
    function fire() { if (onChange) onChange(self.get()); }

    this.open = function () {
      if (mode !== "cover") return;
      mode = "opening"; openT = 0; PF.audio.sfx("whoosh");
    };
    this.go = async function (i) {
      if (!book || i < 0 || i >= book.pages.length || turn) return;
      await loadArt(book, [i]);
      if (mode === "open") {
        turn = {from: idx, to: i, t: 0, dir: i > idx ? 1 : -1};
        PF.audio.sfx("whoosh");
      } else { idx = i; build(); fire(); }
    };
    function build() {
      const p = book.pages[idx];
      rts = p.elements.map(e => ({e, p: 0, target: 0, trig: false, t: Math.random() * 6, hit: null, plane: null}));
      const byId = {}; rts.forEach(r => { byId[r.e.id] = r; });
      rts.forEach(r => { const s = r.e.surface; r.parent = s && s.includes(".") ? byId[s.split(".")[0]] : null; });
      const rank = r => {
        const m = r.e.mechanic;
        if (["vfold", "box", "tunnel", "tower", "honeycomb"].includes(m)) return 0;
        if (r.parent) return 3;
        if (["stand", "floating"].includes(m)) return 1;
        return 2;
      };
      order = rts.filter(r => r.e.mechanic !== "print").sort((a, b) => rank(a) - rank(b) || rts.indexOf(a) - rts.indexOf(b));
    }
    this.nextTarget = () => order.find(r => !r.trig) || null;
    this.allDone = () => order.every(r => r.trig);
    this.targetInfo = () => { const r = this.nextTarget(); return r && r.hit ? r : null; };

    this.trigger = function (r) {
      r.trig = true; r.target = r.target ? 0 : 1;
      PF.audio.sfx(["vfold", "box", "tunnel", "tower", "stand", "floating"].includes(r.e.mechanic) ? "pop" : "tap");
      fire();
    };
    this.autoTrigger = function () { const r = this.nextTarget(); if (r) this.trigger(r); return !!r; };

    this.click = function (x, y) {
      if (mode === "cover") { this.open(); return true; }
      if (mode !== "open" || turn) return false;
      for (let i = order.length - 1; i >= 0; i--) {                         // front-most first
        const r = order[i], h = r.hit;
        if (h && x >= h[0] && x <= h[0] + h[2] && y >= h[1] && y <= h[1] + h[3]) { this.trigger(r); return true; }
      }
      const t = this.nextTarget();                                          // a near miss still helps the child
      if (t && t.hit) {
        const cx = t.hit[0] + t.hit[2] / 2, cy = t.hit[1] + t.hit[3] / 2;
        if (Math.hypot(x - cx, y - cy) < Math.max(t.hit[2], t.hit[3]) * 0.9 + 40) { this.trigger(t); return true; }
      }
      return false;
    };

    // ---- spread background (cached) -----------------------------------------------------
    function table(c) {
      const [a, b] = TABLES[book.table] || TABLES.oak;
      const g = c.createRadialGradient(CX, 330, 80, CX, 330, 760);
      g.addColorStop(0, a); g.addColorStop(1, b);
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.globalAlpha = 0.07; c.strokeStyle = "#000";
      for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(0, i * 19 + (i % 3)); c.bezierCurveTo(300, i * 19 + 6, 900, i * 19 - 6, W, i * 19); c.stroke(); }
      c.globalAlpha = 1;
    }
    function poly(c, pts, fill, stroke) {
      c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.closePath();
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = 3; c.stroke(); }
    }
    function drawPage(c, img, x0, x1) {
      if (!img) { const a = proj(x0, 0, 0), b = proj(x1, 0.28, 0); c.fillStyle = PAPER; c.fillRect(Math.min(a.x, b.x), b.y, Math.abs(b.x - a.x), a.y - b.y); return; }
      const N = 72, ih = img.height / N;
      for (let j = 0; j < N; j++) {
        const y = 0.28 * (1 - j / N), y2 = 0.28 * (1 - (j + 1) / N);
        const a = proj(x0, y, 0), b = proj(x1, y, 0), a2 = proj(x0, y2, 0);
        c.drawImage(img, 0, j * ih, img.width, ih + 0.5, a.x, a.y, b.x - a.x, a2.y - a.y + 1.2);
      }
    }
    function bookBase(c, color) {
      const m = 0.014, P = (x, y, z) => proj(x, y, z);
      const top = [P(-0.22 - m, -m, 0), P(0.22 + m, -m, 0), P(0.22 + m, 0.28 + m, 0), P(-0.22 - m, 0.28 + m, 0)];
      const lo = top.map(p => ({x: p.x, y: p.y + 16}));
      poly(c, [top[0], top[1], lo[1], lo[0]], shade(color, -0.35)); poly(c, [top[3], top[0], lo[0], lo[3]], shade(color, -0.25));
      poly(c, top, color, "#0005");
      // page block edges
      const pb = [P(-0.22, 0, 0), P(0.22, 0, 0), P(0.22, 0.28, 0), P(-0.22, 0.28, 0)];
      poly(c, [pb[0], pb[1], {x: pb[1].x, y: pb[1].y + 7}, {x: pb[0].x, y: pb[0].y + 7}], "#e6dcc4");
    }
    function shade(hex, amt) {
      const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
      const f = v => clamp(Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt), 0, 255);
      return `rgb(${f(r)},${f(g)},${f(b)})`;
    }
    function spreadBitmap(i) {
      if (spreadCache[i]) return spreadCache[i];
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
      table(c); bookBase(c, book.color);
      const p = book.pages[i];
      drawPage(c, IM(p.left), -0.22, 0); drawPage(c, IM(p.right), 0, 0.22);
      const a = proj(0, 0, 0), b = proj(0, 0.28, 0);                         // gutter shading
      const g = c.createLinearGradient(a.x - 46, 0, a.x + 46, 0);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(40,25,10,.42)"); g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g; c.fillRect(a.x - 46, b.y, 92, a.y - b.y);
      spreadCache[i] = cv; return cv;
    }

    // ---- element drawing ----------------------------------------------------------------
    function planeAt(x, y) { const P = proj(x, y, 0); return {Bx: P.x, By: P.y, k: P.k, kv: SINF * P.k}; }
    function img(c, plane, im, u, v, w, h, rot, ax, ay, alpha) {
      if (!im) return;
      const th = (rot || 0) * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
      c.save(); if (alpha !== undefined) c.globalAlpha = alpha;
      c.transform(plane.k * cs, -plane.kv * sn, plane.k * sn, plane.kv * cs, plane.Bx + plane.k * u, plane.By - plane.kv * v);
      c.drawImage(im, -ax * w, -(1 - ay) * h, w, h); c.restore();
    }
    function rectHit(plane, u, v, w, h, ax, ay) {
      const x0 = plane.Bx + plane.k * (u - ax * w), x1 = x0 + plane.k * w;
      const y1 = plane.By - plane.kv * (v - ay * h), y0 = y1 - plane.kv * h;
      return [Math.min(x0, x1) - 14, Math.min(y0, y1) - 14, Math.abs(x1 - x0) + 28, Math.abs(y1 - y0) + 28];
    }
    function shadow(c, P, w, a) {
      c.save(); c.globalAlpha = a; c.fillStyle = "#000"; c.beginPath();
      c.ellipse(P.x, P.y, w * P.k * 0.5, w * P.k * 0.12, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
    // a card standing upright out of the page: base centre at (x, y), z lift
    function standing(c, im, x, y, w, h, q, z, extra) {
      const P = proj(x, y, z || 0), wpx = w * P.k, hfull = h * COS * FOLD * P.k;
      const hpx = hfull * clamp(q, 0, 1.12);
      if (!im) return [P.x - wpx / 2, P.y - hfull, wpx, hfull];
      shadow(c, P, w, 0.22 * clamp(q, 0, 1));
      if (q < 0.97) {                                                           // lying flat while folded
        const flat = planeAt(x, y);
        img(c, flat, im, 0, 0, w, h * 0.55, 0, 0.5, 0, (1 - clamp(q * 1.6, 0, 1)) * 0.5);
      }
      if (q > 0.02) {
        c.save();
        if (extra && extra.tilt) { c.translate(P.x, P.y); c.rotate(extra.tilt); c.translate(-P.x, -P.y); }
        c.drawImage(im, P.x - wpx / 2, P.y - hpx, wpx, hpx);
        c.restore();
      }
      return [P.x - wpx / 2 - 12, P.y - hfull - 12, wpx + 24, hfull + 24];
    }
    function stdPlane(rt, q) { return {Bx: rt.sx, By: rt.sy, k: rt.sk, kv: rt.sk * COS * FOLD * clamp(q, 0.001, 1.1)}; }

    const D = {};
    D.vfold = D.honeycomb = D.tower = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform;
      if (!IM(e.art_ref)) { return fallbackBlob(c, r, q); }
      r.hit = standing(c, IM(e.art_ref), t.x, t.y, w, h, q, 0);
      const P = proj(t.x, t.y, 0); r.sx = P.x; r.sy = P.y; r.sk = P.k; r.q = q;
      r.plane = stdPlane(r, q); r.planeW = w; r.planeH = h;
    };
    function fallbackBlob(c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, P = proj(t.x, t.y, 0), hp = h * COS * FOLD * P.k * clamp(q, 0, 1);
      c.fillStyle = (e.params && e.params.color) || "#f4efe4"; c.beginPath();
      c.ellipse(P.x, P.y - hp / 2, w * P.k / 2, Math.max(2, hp / 2), 0, 0, 7); c.fill();
      r.hit = [P.x - w * P.k / 2, P.y - h * COS * FOLD * P.k, w * P.k, h * COS * FOLD * P.k];
      r.sx = P.x; r.sy = P.y; r.sk = P.k; r.plane = stdPlane(r, q);
    }
    D.box = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, d = (e.params.depth || 0.03), im = IM(e.art_ref);
      const P = proj(t.x, t.y, 0), P2 = proj(t.x, t.y + d, 0);
      const hz = h * COS * FOLD, hp = hz * P.k * clamp(q, 0, 1.1), hp2 = hz * P2.k * clamp(q, 0, 1.1);
      const wp = w * P.k, wp2 = w * P2.k, col = e.params.side_color || "#a8805a";
      if (q > 0.03) {
        poly(c, [{x: P.x - wp / 2, y: P.y - hp}, {x: P2.x - wp2 / 2, y: P2.y - hp2}, {x: P2.x - wp2 / 2, y: P2.y}, {x: P.x - wp / 2, y: P.y}], shade(col, -0.18));
        poly(c, [{x: P.x + wp / 2, y: P.y - hp}, {x: P2.x + wp2 / 2, y: P2.y - hp2}, {x: P2.x + wp2 / 2, y: P2.y}, {x: P.x + wp / 2, y: P.y}], shade(col, -0.32));
        poly(c, [{x: P.x - wp / 2, y: P.y - hp}, {x: P.x + wp / 2, y: P.y - hp}, {x: P2.x + wp2 / 2, y: P2.y - hp2}, {x: P2.x - wp2 / 2, y: P2.y - hp2}], shade(col, 0.2));
      }
      r.hit = standing(c, im, t.x, t.y, w, h, q, 0);
      r.sx = P.x; r.sy = P.y; r.sk = P.k; r.plane = stdPlane(r, q);
    };
    D.tunnel = function (c, r, q) {
      const e = r.e, t = e.transform, L = e.params.layers, sp = e.params.spacing || 0.03;
      let hb = null;
      for (let i = L.length - 1; i >= 0; i--) {                                   // back to front
        const l = L[i], rr = standing(c, IM(l.art_ref), t.x, t.y + i * sp, l.size[0], l.size[1], q, 0);
        if (i === 0) hb = rr;
      }
      r.hit = hb; const P = proj(t.x, t.y, 0); r.sx = P.x; r.sy = P.y; r.sk = P.k; r.plane = stdPlane(r, q);
    };
    D.stand = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform;
      if (r.parent) return inPlane(c, r, q, true);
      r.hit = standing(c, IM(e.art_ref), t.x, t.y, w, h, q, 0);
    };
    D.floating = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, lift = (e.params.lift || 0.02) * 3.2 * q;
      const bob = Math.sin(r.t * 2.4) * 0.006 * clamp(q, 0, 1);
      r.hit = standing(c, IM(e.art_ref), t.x, t.y, w, h, q, lift + bob, {tilt: Math.sin(r.t * 1.7) * 0.05 * q});
    };
    D.slider = function (c, r, q) {
      const e = r.e, [w, h] = e.size, path = e.params.path, a = path[0], b = path[path.length - 1];
      const s = ease(clamp(q, 0, 1)), x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s;
      const hop = (e.params.hop || 0) * 3 * Math.abs(Math.sin(Math.PI * (e.params.hops || 0) * s)) * (s > 0 && s < 1 ? 1 : 0);
      if (e.params.stand) { r.hit = standing(c, IM(e.art_ref), x, y, w, h, 1, hop); }
      else { const pl = planeAt(x, y); img(c, pl, IM(e.art_ref), 0, 0, w, h, 0, 0.5, 0.5); r.hit = rectHit(pl, 0, 0, w, h, 0.5, 0.5); }
      // the little paper tab at the page edge
    };
    D.pivot = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, an = e.params.anchor || [0.5, 0.1], ang = e.params.angles || [0, -30];
      const rot = ang[0] + (ang[1] - ang[0]) * ease(clamp(q, 0, 1));
      if (r.parent) {
        const pl = r.parent.plane; if (!pl) return;
        img(c, pl, IM(e.art_ref), t.x + (an[0] - 0.5) * 0, t.y, w, h, rot, an[0], 1 - (1 - an[1]) * 0 - 1 + (1 - an[1]) * 0 + 0, 1); // placeholder replaced below
      }
      const pl = r.parent ? r.parent.plane : planeAt(t.x, t.y);
      if (!pl) return;
      const u = r.parent ? t.x : 0, v = r.parent ? t.y : 0, ax = an[0], ay = an[1];
      // anchor point is the pivot; the picture hangs relative to it
      const ox = r.parent ? 0 : (ax - 0.5) * w, oy = r.parent ? 0 : (ay - 0.5) * h;
      img(c, pl, IM(e.art_ref), u + ox, v + oy, w, h, rot, ax, ay, 1);
      r.hit = rectHit(pl, u, v, w, h, r.parent ? 0.5 : 0.5, r.parent ? 0 : 0.5);
    };
    D.volvelle = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, turns = e.params.turns || 1, pl = r.parent ? r.parent.plane : planeAt(t.x, t.y);
      if (!pl) return;
      const u = r.parent ? t.x : 0, v = r.parent ? t.y : 0, ay = r.parent ? 0.5 : 0.5;
      img(c, pl, IM(e.art_ref), u, v, w, h, -turns * 360 * ease(clamp(q, 0, 1)), 0.5, ay, 1);
      r.hit = rectHit(pl, u, v, w, h, 0.5, 0.5);
    };
    D.flap = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, pr = e.params, pl = r.parent ? r.parent.plane : planeAt(t.x, t.y);
      if (!pl) return;
      const u = r.parent ? t.x : 0, v = r.parent ? t.y : 0, th = (pr.open_angle || 160) * Math.PI / 180 * ease(clamp(q, 0, 1));
      img(c, pl, IM(pr.under_art), u, v, w, h, 0, 0.5, 0.5, 1);
      const hinge = pr.hinge || "top", m = clamp(Math.sin(E_ANG - th) / SIN, -1.15, 1);
      const cs = Math.cos(th);
      c.save();
      c.transform(pl.k, 0, 0, pl.kv, pl.Bx + pl.k * u, pl.By - pl.kv * v);
      c.scale(1, -1);                                                               // local y up == world v
      let sx = 1, sy = 1, tx = 0, ty = 0;
      if (hinge === "top") { ty = h / 2; sy = m; } else if (hinge === "bottom") { ty = -h / 2; sy = m; }
      else if (hinge === "left") { tx = -w / 2; sx = cs; } else { tx = w / 2; sx = cs; }
      c.translate(tx, ty); c.scale(sx, sy); c.translate(-tx, -ty);
      c.scale(1, -1);
      const im = IM(e.art_ref);
      if (im) c.drawImage(im, -w / 2, -h / 2, w, h);
      if ((hinge === "top" || hinge === "bottom") ? m < 0 : cs < 0) { c.fillStyle = "rgba(235,224,200,.88)"; c.fillRect(-w / 2, -h / 2, w, h); }
      c.restore();
      r.hit = rectHit(pl, u, v, w, h, 0.5, 0.5);
    };
    D.slats = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, n = e.params.slats || 7, pl = r.parent ? r.parent.plane : planeAt(t.x, t.y);
      if (!pl) return;
      const A = IM(e.art_ref), B = IM(e.params.art_b) || A, u = r.parent ? t.x : 0, v = r.parent ? t.y : 0;
      for (let i = 0; i < n; i++) {
        const s = clamp(q * 1.5 - i * 0.5 / n, 0, 1), cs = Math.cos(Math.PI * s), im = s < 0.5 ? A : B;
        if (!im) continue;
        const sw = w / n, cx = u - w / 2 + sw * (i + 0.5);
        c.save(); c.transform(pl.k, 0, 0, pl.kv, pl.Bx + pl.k * cx, pl.By - pl.kv * v); c.scale(Math.abs(cs) || 0.02, 1);
        c.drawImage(im, (s < 0.5 ? i : i) * im.width / n, 0, im.width / n, im.height, -sw / 2, -h / 2, sw + 0.0008, h);
        c.restore();
      }
      r.hit = rectHit(pl, u, v, w, h, 0.5, 0.5);
    };
    D.accordion = function (c, r, q) {
      const e = r.e, t = e.transform, [w] = e.size, pr = e.params, n = pr.panels || 6, ph = pr.panel_h || 0.012;
      const cols = pr.panel_colors || ["#6aa04a", "#5a8a3a"], s = ease(clamp(q, 0, 1));
      const P = proj(t.x, t.y, 0), total = n * ph * (0.12 + 0.9 * s) * COS * 3.2;
      const wp = w * P.k;
      for (let i = 0; i < n; i++) {
        const y1 = P.y - total * (i / n), y0 = P.y - total * ((i + 1) / n);
        c.fillStyle = cols[i % cols.length]; c.fillRect(P.x - wp / 2, y0, wp, y1 - y0 + 1);
      }
      const ts = pr.top_size || [w, w], tim = IM(pr.top_art);
      if (tim) { const tw = ts[0] * P.k, th = ts[1] * COS * FOLD * P.k; c.drawImage(tim, P.x - tw / 2, P.y - total - th, tw, th); }
      r.hit = [P.x - wp / 2 - 12, P.y - (n * ph * 3.2 * COS) * P.k - 60, wp + 24, (n * ph * 3.2 * COS) * P.k + 80];
    };
    D.thread = function (c, r, q) {
      const e = r.e, [w, h] = e.size, t = e.transform, pl = r.parent ? r.parent.plane : null, len = (e.params.length || [0.01, 0.05]);
      if (!pl) { D.floating(c, r, q); return; }
      const drop = len[0] + (len[1] - len[0]) * ease(clamp(q, 0, 1)), sway = Math.sin(r.t * 2.2) * 4 * clamp(q, 0, 1);
      c.save(); c.strokeStyle = "rgba(60,40,20,.8)"; c.lineWidth = 2; c.beginPath();
      c.moveTo(pl.Bx + pl.k * t.x, pl.By - pl.kv * (t.y + drop + 0.03)); c.lineTo(pl.Bx + pl.k * t.x, pl.By - pl.kv * (t.y + drop)); c.stroke(); c.restore();
      img(c, pl, IM(e.art_ref), t.x, t.y - drop + 0.03, w, h, sway, 0.5, 1, 1);
      r.hit = rectHit(pl, t.x, t.y - drop + 0.03, w, h, 0.5, 1);
    };
    D.print = function (c, r) {
      const e = r.e, [w, h] = e.size, t = e.transform;
      const pl = r.parent ? r.parent.plane : planeAt(t.x, t.y);
      if (pl) img(c, pl, IM(e.art_ref), r.parent ? t.x : 0, r.parent ? t.y : 0, w, h, t.rot || 0, 0.5, r.parent ? 0 : 0.5, 1);
    };
    function inPlane(c, r, q, standUp) {
      const e = r.e, [w, h] = e.size, t = e.transform, pl = r.parent.plane; if (!pl) return;
      const s = clamp(q, 0, 1);
      img(c, pl, IM(e.art_ref), t.x, t.y, w, h * (0.35 + 0.65 * s), 0, 0.5, 0, 1);
      r.hit = rectHit(pl, t.x, t.y, w, h, 0.5, 0);
    }

    // ---- frame ----------------------------------------------------------------------------
    this.update = function (dt) {
      time += dt;
      if (mode === "opening") { openT += dt / 0.9; if (openT >= 1) { mode = "open"; idx = 0; build(); fire(); } }
      if (turn) {
        turn.t += dt / 0.95;
        if (turn.t >= 1) { idx = turn.to; turn = null; build(); fire(); }
      }
      for (const r of rts) {
        r.t += dt;
        const speed = ["vfold", "box", "tunnel", "tower"].includes(r.e.mechanic) ? 1 / 1.1 : 1 / 1.5;
        if (r.p < r.target) r.p = Math.min(r.target, r.p + dt * speed); else if (r.p > r.target) r.p = Math.max(r.target, r.p - dt * speed);
      }
    };
    function pointer(c, r) {
      if (!PF.prefs.hints || !r || !r.hit) return;
      const h = r.hit, cx = h[0] + h[2] / 2, cy = h[1] + h[3] / 2, pu = 0.5 + 0.5 * Math.sin(time * 5);
      c.save();
      c.lineWidth = 6; c.strokeStyle = `rgba(255,215,94,${0.55 + 0.4 * pu})`; c.fillStyle = "rgba(255,215,94,.18)";
      const rr = Math.max(h[2], h[3]) * 0.5 + 10 + pu * 10;
      c.beginPath(); c.arc(cx, cy, Math.min(rr, 150), 0, 7); c.fill(); c.stroke();
      const bob = Math.sin(time * 6) * 9, ax = cx, ay = Math.min(cy + Math.min(rr, 150) + 14 + bob, H - 150);
      c.translate(ax, ay); c.fillStyle = "#ffd75e"; c.strokeStyle = "#7a5a10"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-26, 40); c.lineTo(-10, 40); c.lineTo(-10, 80); c.lineTo(10, 80); c.lineTo(10, 40); c.lineTo(26, 40); c.closePath(); c.fill(); c.stroke();
      c.restore();
      const label = hintText(r), tw = c.measureText(label).width;
      c.save(); c.font = "bold 28px 'Trebuchet MS',sans-serif"; const w2 = c.measureText(label).width + 36;
      let bx = clamp(cx - w2 / 2, 90, W - 90 - w2), by = ay + 86; if (by > H - 60) by = clamp(cy - 150, 20, H - 70);
      c.fillStyle = "#fff"; c.strokeStyle = "#7a5a10"; c.lineWidth = 4;
      c.beginPath(); c.roundRect ? c.roundRect(bx, by, w2, 46, 23) : c.rect(bx, by, w2, 46); c.fill(); c.stroke();
      c.fillStyle = "#3a2a10"; c.textBaseline = "middle"; c.fillText(label, bx + 18, by + 24); c.restore();
    }
    function hintText(r) {
      const nm = (r.e.id || "it").replace(/_/g, " ").replace(/^c$/, "picture").replace(/^l$/, "left piece").replace(/^r$/, "right piece");
      const verbs = {vfold: "Tap to pop up", box: "Tap to pop up", tunnel: "Tap to open", tower: "Tap to make it grow", stand: "Tap to stand up",
        floating: "Tap to float", slider: "Tap to slide", flap: "Tap to open the flap", pivot: "Tap to swing", volvelle: "Tap to spin",
        slats: "Tap to change", accordion: "Tap to stretch", thread: "Tap to wiggle", honeycomb: "Tap to unfold"};
      const sp = {c: "Tap the big picture to pop it up!", l: "Tap the left side!", r: "Tap the right side!"};
      return sp[r.e.id] || `${verbs[r.e.mechanic] || "Tap"} ${nm !== "picture" ? "" : ""}`.trim() + "!";
    }
    this.draw = function () {
      const c = ctx; c.clearRect(0, 0, W, H);
      if (!book) return;
      if (mode === "cover" || mode === "opening") {
        const sb = spreadBitmap(0);
        if (mode === "opening") c.drawImage(sb, 0, 0); else { table(c); }
        drawCover(c, mode === "opening" ? openT : 0);
        if (mode === "cover" && PF.prefs.hints) coverPointer(c);
        return;
      }
      if (turn) { drawTurn(c); return; }
      c.drawImage(spreadBitmap(idx), 0, 0);
      const flat = [], up = [];
      for (const r of rts) (["vfold", "box", "tunnel", "tower", "stand", "floating", "honeycomb"].includes(r.e.mechanic) || (r.e.mechanic === "slider" && r.e.params.stand) || r.e.mechanic === "accordion" ? up : flat).push(r);
      const depth = r => (r.e.transform.y || 0) + (r.parent ? 0.001 : 0);
      for (const r of flat.filter(x => !x.parent)) drawEl(c, r);
      up.sort((a, b) => depth(b) - depth(a));
      for (const r of up.filter(x => !x.parent)) { drawEl(c, r); for (const k of rts.filter(z => z.parent === r)) drawEl(c, k); }
      for (const r of flat.filter(x => x.parent)) if (!up.includes(r.parent)) drawEl(c, r);
      for (const r of up.filter(x => x.parent && !up.includes(x.parent))) drawEl(c, r);
      for (const r of rts) if (r.e.mechanic === "print") { /* drawn with its parent */ }
      pointer(c, this.nextTarget());
    };
    function drawEl(c, r) {
      const m = r.e.mechanic, fn = D[m] || D.vfold, q = ["vfold", "box", "tunnel", "tower", "stand", "floating", "honeycomb"].includes(m) ? back(clamp(r.p, 0, 1)) * (r.p > 0 ? 1 : 0) : r.p;
      fn(c, r, q);
      for (const k of rts) if (k.parent === r && k.e.mechanic === "print") D.print(c, k);
    }
    function drawCover(c, t) {
      const w = 0.25, h = 0.31, pl = planeAt(0, 0.145);
      const sx = Math.cos(Math.PI * 0.5 * clamp(t, 0, 1)), a = Math.max(0, 1 - t * 1.3);
      c.save(); c.globalAlpha = a;
      c.transform(pl.k * sx, 0, 0, pl.kv, pl.Bx - (1 - sx) * pl.k * w / 2, pl.By);
      const col = book.color;
      c.fillStyle = "#0006"; c.fillRect(-w / 2 + 0.008, 0.012 - h / 2 + 0, w, h);
      c.scale(1, -1);
      c.fillStyle = shade(col, -0.3); c.fillRect(-w / 2 - 0.006, -h / 2 - 0.006, w + 0.012, h + 0.012);
      c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h);
      c.strokeStyle = book.foil; c.lineWidth = 0.004; c.strokeRect(-w / 2 + 0.012, -h / 2 + 0.012, w - 0.024, h - 0.024);
      const im = IM(book.cover);
      if (im) { const iw = w * 0.84, ih = iw / (book.cover.a || 0.75); c.save(); c.scale(1, -1); c.drawImage(im, -iw / 2, -ih / 2, iw, ih); c.restore(); }
      c.fillStyle = "#9a2e2e"; c.fillRect(w / 2 - 0.05, -h / 2 - 0.006, 0.014, 0.05);
      c.restore();
    }
    function coverPointer(c) {
      const P = proj(0.07, 0.1, 0), pu = 0.5 + 0.5 * Math.sin(time * 5), bob = Math.sin(time * 6) * 9;
      c.save(); c.strokeStyle = `rgba(255,215,94,${0.5 + 0.4 * pu})`; c.lineWidth = 7; c.fillStyle = "rgba(255,215,94,.2)";
      c.beginPath(); c.arc(P.x, P.y - 60, 80 + pu * 12, 0, 7); c.fill(); c.stroke();
      c.translate(P.x, P.y + 40 + bob); c.fillStyle = "#ffd75e"; c.strokeStyle = "#7a5a10"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-26, 40); c.lineTo(-10, 40); c.lineTo(-10, 80); c.lineTo(10, 80); c.lineTo(10, 40); c.lineTo(26, 40); c.closePath(); c.fill(); c.stroke();
      c.restore();
      c.save(); c.font = "bold 30px 'Trebuchet MS',sans-serif"; const s = "Tap the book to open it!", w = c.measureText(s).width + 40;
      c.fillStyle = "#fff"; c.strokeStyle = "#7a5a10"; c.lineWidth = 4; c.beginPath(); c.roundRect ? c.roundRect(CX - w / 2, 30, w, 54, 27) : c.rect(CX - w / 2, 30, w, 54); c.fill(); c.stroke();
      c.fillStyle = "#3a2a10"; c.textBaseline = "middle"; c.fillText(s, CX - w / 2 + 20, 58); c.restore();
    }
    function drawTurn(c) {
      const t = ease(turn.t), fwd = turn.dir > 0;
      const A = spreadBitmap(turn.from), B = spreadBitmap(turn.to), g = proj(0, 0, 0).x, top = proj(0, 0.28, 0).y, bot = proj(0, 0, 0).y;
      const hw = proj(0.22, 0, 0).x - g;
      c.drawImage(A, 0, 0);
      c.save();
      if (fwd) { c.beginPath(); c.rect(g, 0, W - g, H); c.clip(); c.drawImage(B, 0, 0); c.restore(); }
      else { c.beginPath(); c.rect(0, 0, g, H); c.clip(); c.drawImage(B, 0, 0); c.restore(); }
      // the turning leaf: a strip of the old page folding over the spine
      const s = Math.cos(Math.PI * t), half = (fwd ? t < 0.5 : t < 0.5);
      c.save();
      const src = (t < 0.5) ? A : B, side = (t < 0.5) === fwd ? 1 : -1;
      const x0 = fwd ? g : g - hw, wLeaf = hw;
      c.beginPath(); const lx = g + (fwd ? 1 : -1) * (t < 0.5 ? s : -s) * hw * (fwd ? 1 : 1);
      const left = Math.min(g, lx), right = Math.max(g, lx);
      c.rect(left, top - 20, right - left, bot - top + 60); c.clip();
      // draw the full page picture squeezed into the leaf area
      const srcX = (t < 0.5) ? (fwd ? g : g - hw) : (fwd ? g - hw : g);
      c.drawImage(src, srcX, 0, hw, H, left, 0, Math.max(1, right - left), H);
      c.fillStyle = `rgba(0,0,0,${0.25 * Math.sin(Math.PI * t)})`; c.fillRect(left, 0, right - left, H);
      c.restore();
    }
  };
  PF.shadeColor = function (c, a) { return a; };
})();
