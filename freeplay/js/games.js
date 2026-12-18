/* FreePlay - ArcadeSim: the original demo games that run on every TV.
   Produced by Jack Orville Rose Jr
   Each game draws to a small canvas (or a small 3D scene) at a resolution and
   palette that suits the hardware generation. None of them copy a real game. */
'use strict';
const LOOKS = {
  //        w    h    bg        bg2       fg        a         b         c         d
  mono:  [128,  96, '#0b0b0b','#2a2a2a','#f2f2f2','#f2f2f2','#bdbdbd','#8a8a8a','#dcdcdc'],
  early: [128,  96, '#20603c','#17472c','#f5f3e2','#f0a53a','#e2603c','#4f8fe0','#f5f3e2'],
  2:     [160, 120, '#050505','#23306e','#eeeeee','#e0b030','#d0503a','#5a82ea','#57b04f'],
  3:     [256, 192, '#5b9bea','#8cc4f5','#ffffff','#f2b632','#cf4b32','#3557b8','#3d9a48'],
  4:     [320, 224, '#4670c8','#f0b48c','#ffffff','#ffcb3d','#e2503f','#5a3f9c','#3fa067'],
  5:     [320, 240, '#22345c','#d9855f','#ffffff','#ffc23a','#dd4b3c','#3f79c9','#4f9160'],
  6:     [400, 300, '#2b5f9e','#bcdcf2','#ffffff','#ffbe30','#e5513d','#2f8fd0','#4ca35b'],
  7:     [480, 270, '#3a74b4','#dcebf2','#ffffff','#ffb52b','#ea5440','#2b9ad6','#58ab55'],
  8:     [560, 315, '#2f6fb7','#ffd9b0','#ffffff','#ffb01f','#f0523d','#22a3dc','#5cb85a'],
  9:     [640, 360, '#24508f','#ffb98a','#ffffff','#ffb01f','#f24f3b','#19a9e0','#55bf63'],
  pea:   [160, 144, '#b3c062','#8ea04a','#1d2a15','#1d2a15','#4c6331','#4c6331','#1d2a15'],
  lcd:   [160, 104, '#bfc6ad','#b2b99f','#22261f','#22261f','#22261f','#22261f','#22261f'],
  bw:    [200, 120, '#bdb9ac','#a9a596','#1b1a18','#1b1a18','#1b1a18','#57544c','#1b1a18'],
  red:   [192, 112, '#080000','#3a0303','#ff3a2a','#ff3a2a','#c01a12','#7d0f0a','#ff3a2a'],
};
const rnd = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

class CanvasGame {
  constructor(look, seed, shape) {
    const L = LOOKS[look] || LOOKS[4];
    this.look = look; [this.W, this.H] = L;
    if (shape === 'wide' && this.W / this.H < 1.5) this.W = Math.round(this.H * 16 / 9);
    if (shape === 'tall') { this.W = Math.round(this.H * 1.12); this.H = Math.round(this.W * 4 / 3); }
    [, , this.bg, this.bg2, this.fg, this.a, this.b, this.c, this.d] = L;
    this.cv = document.createElement('canvas'); this.cv.width = this.W; this.cv.height = this.H;
    this.g = this.cv.getContext('2d'); this.g.imageSmoothingEnabled = false;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.minFilter = THREE.LinearFilter; this.tex.generateMipmaps = false;
    this.tex.magFilter = this.W < 300 ? THREE.NearestFilter : THREE.LinearFilter;
    this.r = rnd(seed * 7919 + 13); this.seed = seed; this.t = 0; this.score = 0; this.best = 0; this.snd = null;
    this.u = this.H / 96; this.rich = this.W >= 300;
    this.reset();
  }
  reset() {}
  R(x, y, w, h, c) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); }
  O(x, y, r, c) { const g = this.g; g.fillStyle = c; if (this.W < 200) { this.R(x - r * .7, y - r, r * 1.4, r * 2, c); this.R(x - r, y - r * .7, r * 2, r * 1.4, c); } else { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  T(s, x, y, size, c, al) { const g = this.g; g.fillStyle = c; g.font = '700 ' + Math.round(size) + 'px Archivo, Arial, sans-serif'; g.textAlign = al || 'left'; g.textBaseline = 'top'; g.fillText(s, Math.round(x), Math.round(y)); }
  sky() {
    if (this.rich) { const q = this.g.createLinearGradient(0, 0, 0, this.H); q.addColorStop(0, this.bg); q.addColorStop(1, this.bg2); this.g.fillStyle = q; this.g.fillRect(0, 0, this.W, this.H); }
    else this.R(0, 0, this.W, this.H, this.bg);
  }
  hud(s) { this.T(s == null ? String(this.score) : s, this.W - 4 * this.u, 3 * this.u, Math.max(9, 8 * this.u), this.fg, 'right'); }
  add(n) { this.score += n; if (this.score > this.best) this.best = this.score; this.ping(n > 0 ? 1 : 0); }
  ping(k) { if (this.snd) this.snd(k); }
  tick(dt, inp) { this.t += dt; this.step(dt, inp || this.auto(dt)); }
  auto() { return { l: 0, r: 0, u: 0, d: 0, a: 0, p: 0 }; }
  paint() { this.draw(); this.tex.needsUpdate = true; }
  dispose() { this.tex.dispose(); }
}
const none = () => ({ l: 0, r: 0, u: 0, d: 0, a: 0, p: 0 });

class Tennis extends CanvasGame {
  reset() { this.py = this.ey = this.H / 2; this.sa = this.sb = 0; this.serve(1); }
  serve(d) { this.x = this.W / 2; this.y = this.H * (.3 + this.r() * .4); this.vx = d * this.W * .55; this.vy = (this.r() - .5) * this.H; }
  auto() { const i = none(), e = this.y + Math.sin(this.t * 1.7) * this.H * .07 - this.py; if (this.vx < 0) { i.u = e < -3 ? 1 : 0; i.d = e > 3 ? 1 : 0; } return i; }
  step(dt, i) {
    const H = this.H, W = this.W, ph = H * .17;
    this.py = clamp(this.py + (i.d - i.u) * H * 1.15 * dt, ph / 2, H - ph / 2);
    this.ey = clamp(this.ey + clamp((this.y - this.ey) * 5, -H * .72, H * .72) * dt, ph / 2, H - ph / 2);
    this.x += this.vx * dt; this.y += this.vy * dt;
    if (this.y < 3 || this.y > H - 3) { this.vy *= -1; this.y = clamp(this.y, 3, H - 3); this.ping(2); }
    const hit = (px, py, d) => { if (Math.abs(this.x - px) < W * .018 && Math.abs(this.y - py) < ph / 2 + 2 && this.vx * d < 0) { this.vx = d * Math.min(Math.abs(this.vx) * 1.05, W * 1.2); this.vy = (this.y - py) / ph * H * 1.7; if (d > 0) this.score++; this.ping(1); } };
    hit(W * .07, this.py, 1); hit(W * .93, this.ey, -1);
    if (this.x < -4) { this.sb++; this.ping(0); this.serve(1); } if (this.x > W + 4) { this.sa++; this.add(5); this.serve(-1); }
    if (this.sa > 14 || this.sb > 14) this.sa = this.sb = 0;
  }
  draw() {
    const { W, H } = this, s = W * .022;
    this.R(0, 0, W, H, this.bg); for (let y = 2; y < H; y += H / 12) this.R(W / 2 - 1, y, 2, H / 24, this.fg);
    this.R(0, 0, W, 2, this.fg); this.R(0, H - 2, W, 2, this.fg);
    this.R(W * .07 - s / 2, this.py - H * .085, s, H * .17, this.a); this.R(W * .93 - s / 2, this.ey - H * .085, s, H * .17, this.b);
    this.R(this.x - s / 2, this.y - s / 2, s, s, this.fg);
    this.T(this.sa, W * .38, 6, H * .17, this.fg, 'center'); this.T(this.sb, W * .62, 6, H * .17, this.fg, 'center');
  }
}
Tennis.help = 'Up and down move your bat';

class Bricks extends CanvasGame {
  reset() { this.px = this.W / 2; this.wall(); this.ball(); this.lives = 3; }
  wall() { this.bk = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 10; x++) this.bk.push({ x, y, on: 1 }); }
  ball() { this.x = this.px; this.y = this.H * .7; this.vx = this.W * (this.r() > .5 ? .33 : -.33); this.vy = -this.H * .62; }
  auto() { const i = none(), e = this.x + Math.sin(this.t * 2) * this.W * .05 - this.px; i.l = e < -3 ? 1 : 0; i.r = e > 3 ? 1 : 0; return i; }
  step(dt, i) {
    const { W, H } = this, pw = W * .17;
    this.px = clamp(this.px + (i.r - i.l) * W * 1.05 * dt, pw / 2, W - pw / 2); this.x += this.vx * dt; this.y += this.vy * dt;
    if (this.x < 2 || this.x > W - 2) { this.vx *= -1; this.x = clamp(this.x, 2, W - 2); } if (this.y < H * .1) { this.vy = Math.abs(this.vy); }
    if (this.y > H * .9 && this.y < H * .95 && this.vy > 0 && Math.abs(this.x - this.px) < pw / 2 + 2) { this.vy = -Math.abs(this.vy); this.vx = (this.x - this.px) / pw * W * 1.3; this.ping(2); }
    const bx = Math.floor(this.x / (W / 10)), by = Math.floor((this.y - H * .18) / (H * .055)), k = this.bk.find(b => b.on && b.x === bx && b.y === by);
    if (k) { k.on = 0; this.vy *= -1; this.add(5 - k.y); } if (!this.bk.some(b => b.on)) { this.wall(); this.ball(); }
    if (this.y > H + 5) { this.ping(0); if (--this.lives < 1) { this.lives = 3; this.score = 0; this.wall(); } this.ball(); }
  }
  draw() {
    const { W, H } = this, q = [this.b, this.a, this.d, this.c, this.fg]; this.R(0, 0, W, H, this.bg); this.R(0, H * .085, W, 2, this.fg);
    for (const b of this.bk) if (b.on) this.R(b.x * W / 10 + 1, H * .18 + b.y * H * .055 + 1, W / 10 - 2, H * .055 - 2, q[b.y]);
    this.R(this.px - W * .085, H * .92, W * .17, H * .03, this.fg); this.R(this.x - 2, this.y - 2, W * .022, W * .022, this.fg); this.hud();
    for (let l = 0; l < this.lives; l++) this.R(4 + l * W * .06, H * .03, W * .045, H * .025, this.a);
  }
}
Bricks.help = 'Left and right move the bat';

class Shooter extends CanvasGame { // falling rocks
  reset() { this.x = this.W / 2; this.f = []; this.s = []; this.cd = 0; this.n = 0; this.hp = 3; }
  auto() { const i = none(), q = this.f.filter(o => o.y > 0).sort((a, b) => b.y - a.y)[0]; if (q) { const e = q.x - this.x; i.l = e < -2 ? 1 : 0; i.r = e > 2 ? 1 : 0; i.a = Math.abs(e) < 8 ? 1 : 0; } return i; }
  step(dt, i) {
    const { W, H, u } = this; this.x = clamp(this.x + (i.r - i.l) * W * .75 * dt, 6 * u, W - 6 * u); this.cd -= dt; this.n -= dt;
    if (i.a && this.cd < 0) { this.s.push({ x: this.x, y: H * .84 }); this.cd = .26; this.ping(2); }
    if (this.n < 0) { this.f.push({ x: (.08 + this.r() * .84) * W, y: -6 * u, s: (2.5 + this.r() * 4) * u, v: H * (.22 + this.r() * .25), c: this.r() }); this.n = .45 + this.r() * .6; }
    for (const s of this.s) s.y -= H * 1.4 * dt; for (const o of this.f) { o.y += o.v * dt; for (const s of this.s) if (Math.abs(s.x - o.x) < o.s + 1 && Math.abs(s.y - o.y) < o.s + 2) { o.dead = s.y = -99; this.add(10); } if (o.y > H * .84 && !o.dead && Math.abs(o.x - this.x) < o.s + 5 * u) { o.dead = 1; this.ping(0); if (--this.hp < 1) { this.hp = 3; this.score = 0; } } }
    this.f = this.f.filter(o => !o.dead && o.y < H + 9); this.s = this.s.filter(s => s.y > -9);
  }
  draw() {
    const { W, H, u } = this; this.R(0, 0, W, H, this.look === 'pea' ? this.bg : this.look === 2 || this.look === '2' ? '#040410' : '#0b1030');
    const q = rnd(5); for (let k = 0; k < 24; k++) this.R(q() * W, (q() * H + this.t * 6 * (1 + k % 3)) % H, u, u, this.c);
    for (const o of this.f) { const c = o.c < .4 ? this.b : o.c < .7 ? this.a : this.d; this.R(o.x - o.s, o.y - o.s * .6, o.s * 2, o.s * 1.2, c); this.R(o.x - o.s * .6, o.y - o.s, o.s * 1.2, o.s * 2, c); }
    for (const s of this.s) this.R(s.x - u / 2, s.y, u, 4 * u, this.fg);
    this.R(0, H * .95, W, H * .05, this.d); this.R(this.x - 6 * u, H * .9, 12 * u, 4 * u, this.fg); this.R(this.x - 3 * u, H * .87, 6 * u, 3 * u, this.fg); this.R(this.x - u, H * .84, 2 * u, 3 * u, this.fg);
    this.hud(); this.T('♥'.repeat(this.hp), 4 * u, 3 * u, 8 * u, this.b);
  }
}
Shooter.help = 'Left and right move, Space fires';

class Tanks extends CanvasGame {
  reset() { const q = rnd(9); this.m = []; for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) this.m.push(x % 11 === 0 || y % 8 === 0 || (q() < .17 && !(x < 3 && y < 3) && !(x > 8 && y > 5)) ? 1 : 0); this.p = { x: 1.6, y: 1.6, a: .5, s: null }; this.e = { x: 10.2, y: 7, a: 3.5, s: null, t: 0 }; }
  w(x, y) { return this.m[Math.floor(y) * 12 + Math.floor(x)] !== 0; }
  auto(dt) { const i = none(); this.brain(this.p, this.e, i); return i; }
  brain(p, e, i) { let d = Math.atan2(e.y - p.y, e.x - p.x) - p.a; d = Math.atan2(Math.sin(d), Math.cos(d)); if (this.w(p.x + Math.cos(p.a) * .8, p.y + Math.sin(p.a) * .8)) { i.r = 1; return; } i.l = d < -.15 ? 1 : 0; i.r = d > .15 ? 1 : 0; i.u = Math.abs(d) < 1 ? 1 : 0; i.a = Math.abs(d) < .2 ? 1 : 0; }
  move(p, i, dt, o) {
    p.a += (i.r - i.l) * 2.6 * dt; const v = (i.u - i.d) * 2.2 * dt, nx = p.x + Math.cos(p.a) * v, ny = p.y + Math.sin(p.a) * v; if (!this.w(nx, p.y)) p.x = nx; if (!this.w(p.x, ny)) p.y = ny;
    if (i.a && !p.s) { p.s = { x: p.x, y: p.y, a: p.a, n: 0 }; this.ping(2); }
    if (p.s) { p.s.x += Math.cos(p.s.a) * 7 * dt; p.s.y += Math.sin(p.s.a) * 7 * dt; if (Math.hypot(p.s.x - o.x, p.s.y - o.y) < .5) { p.s = null; const c = this.r() > .5; o.x = c ? 1.6 : 10.2; o.y = this.r() > .5 ? 1.6 : 7; return 1; } if (this.w(p.s.x, p.s.y)) p.s = null; } return 0;
  }
  step(dt, i) { if (this.move(this.p, i, dt, this.e)) this.add(1); const j = none(); this.brain(this.e, this.p, j); j.a = j.a && this.r() < .03 ? 1 : 0; j.u *= .6; if (this.move(this.e, j, dt, this.p)) { this.ping(0); this.eS = (this.eS | 0) + 1; } }
  draw() {
    const { W, H } = this, s = W / 12, o = (H - 9 * s) / 2, g = this.g; this.R(0, 0, W, H, this.look === 'early' || this.look === 'mono' ? this.bg : '#6a7b34');
    this.m.forEach((v, k) => v && this.R(k % 12 * s, o + Math.floor(k / 12) * s, s + 1, s + 1, this.look === 'mono' ? '#777' : '#d9b36a'));
    for (const [p, c] of [[this.p, this.fg], [this.e, this.b]]) { g.save(); g.translate(p.x * s, o + p.y * s); g.rotate(p.a); g.fillStyle = c; g.fillRect(-s * .4, -s * .38, s * .75, s * .22); g.fillRect(-s * .4, s * .16, s * .75, s * .22); g.fillRect(-s * .28, -s * .2, s * .5, s * .4); g.fillRect(0, -s * .06, s * .55, s * .12); g.restore(); if (p.s) this.R(p.s.x * s - 1, o + p.s.y * s - 1, 3, 3, c); }
    this.T(this.score, W * .25, 1, H * .11, this.fg, 'center'); this.T(this.eS | 0, W * .75, 1, H * .11, this.b, 'center');
  }
}
Tanks.help = 'Up drives, left and right turn, Space fires';

class Cards extends CanvasGame { // higher or lower
  reset() { this.row = [this.card()]; this.w = 1.6; this.msg = ''; }
  card() { return { v: 1 + Math.floor(this.r() * 13), s: Math.floor(this.r() * 4) }; }
  auto(dt) { const i = none(); this.w -= dt; if (this.w < 0) { this.w = 1.7; i.p = 1; this.row.at(-1).v < 7 ? i.u = 1 : i.d = 1; } return i; }
  step(dt, i) { const k = i.u ? 1 : i.d ? -1 : 0; if (k && k !== this.k) { const a = this.row.at(-1), b = this.card(); this.row.push(b); if (this.row.length > 5) this.row.shift(); if ((b.v - a.v) * k >= 0) { this.msg = 'Right'; this.add(1); } else { this.msg = 'Wrong'; this.score = 0; this.ping(0); } } this.k = k; }
  draw() {
    const { W, H } = this, w = W * .165, h = H * .42; this.R(0, 0, W, H, this.look === 'mono' ? this.bg : '#1d6a41');
    this.row.forEach((c, n) => { const x = W * .04 + n * W * .19, y = H * .28, q = this.look === 'mono' ? '#111' : c.s % 2 ? '#c4302b' : '#151515'; this.R(x, y, w, h, '#f4f4ee'); this.T(['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'][c.v - 1], x + w / 2, y + h * .08, h * .4, q, 'center'); this.T('♠♥♣♦'[c.s], x + w / 2, y + h * .5, h * .4, q, 'center'); });
    this.T('Higher or lower?', W / 2, H * .08, H * .1, this.fg, 'center'); this.T(this.msg, W / 2, H * .8, H * .1, '#ffd65a', 'center'); this.hud();
  }
}
Cards.help = 'Up for higher, down for lower';

class Vector extends CanvasGame {
  reset() { this.p = { x: .5, y: .5, vx: 0, vy: 0, a: -1.5 }; this.s = []; this.cd = 0; this.k = []; for (let n = 0; n < 4; n++) this.rock(this.r(), this.r() * .3, .1); }
  rock(x, y, z) { const a = this.r() * 7; this.k.push({ x, y, z, vx: Math.cos(a) * .09, vy: Math.sin(a) * .09, q: Array.from({ length: 9 }, () => .7 + this.r() * .45), a: 0, w: this.r() - .5 }); }
  auto() { const i = none(), p = this.p, k = this.k.slice().sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0]; let d = Math.atan2(k.y - p.y, k.x - p.x) - p.a; d = Math.atan2(Math.sin(d), Math.cos(d)); i.l = d < -.06 ? 1 : 0; i.r = d > .06 ? 1 : 0; i.a = Math.abs(d) < .15 ? 1 : 0; i.u = Math.sin(this.t) > .93 ? 1 : 0; return i; }
  step(dt, i) {
    const p = this.p, wr = o => { o.x = (o.x + 1) % 1; o.y = (o.y + 1) % 1; }; p.a += (i.r - i.l) * 3.4 * dt; if (i.u) { p.vx += Math.cos(p.a) * .5 * dt; p.vy += Math.sin(p.a) * .5 * dt; } p.vx *= .995; p.vy *= .995; p.x += p.vx * dt; p.y += p.vy * dt; wr(p); this.cd -= dt;
    if (i.a && this.cd < 0) { this.s.push({ x: p.x, y: p.y, a: p.a, t: .9 }); this.cd = .22; this.ping(2); } for (const s of this.s) { s.x += Math.cos(s.a) * .8 * dt; s.y += Math.sin(s.a) * .8 * dt; s.t -= dt; wr(s); } this.s = this.s.filter(s => s.t > 0);
    for (const k of this.k.slice()) { k.x += k.vx * dt; k.y += k.vy * dt; k.a += k.w * dt; wr(k); for (const s of this.s) if (Math.hypot(s.x - k.x, s.y - k.y) < k.z) { s.t = 0; k.dead = 1; this.add(Math.round(1 / k.z)); if (k.z > .05) { this.rock(k.x, k.y, k.z * .55); this.rock(k.x, k.y, k.z * .55); } break; } if (!k.dead && Math.hypot(p.x - k.x, p.y - k.y) < k.z) { p.x = p.y = .5; p.vx = p.vy = 0; k.x = (k.x + .5) % 1; this.ping(0); } }
    this.k = this.k.filter(k => !k.dead); if (!this.k.length) for (let n = 0; n < 5; n++) this.rock(this.r(), 0, .1);
  }
  draw() {
    const { W, H, g } = this, S = H; g.fillStyle = 'rgba(0,4,10,.55)'; g.fillRect(0, 0, W, H); g.strokeStyle = '#cfe8ff'; g.lineWidth = 1.2; g.shadowColor = '#7fc0ff'; g.shadowBlur = 3;
    for (const k of this.k) { g.beginPath(); k.q.forEach((r, n) => { const a = k.a + n / 9 * 6.283; g.lineTo(k.x * W + Math.cos(a) * r * k.z * S, k.y * H + Math.sin(a) * r * k.z * S); }); g.closePath(); g.stroke(); }
    const p = this.p, P = (a, r) => [p.x * W + Math.cos(p.a + a) * r * S, p.y * H + Math.sin(p.a + a) * r * S]; g.beginPath(); g.moveTo(...P(0, .045)); g.lineTo(...P(2.5, .035)); g.lineTo(...P(3.14, .015)); g.lineTo(...P(-2.5, .035)); g.closePath(); g.stroke();
    for (const s of this.s) { g.strokeRect(s.x * W, s.y * H, 1, 1); } g.shadowBlur = 0; this.T(this.score, W - 6, 4, H * .07, '#cfe8ff', 'right');
  }
}
Vector.help = 'Left and right turn, up thrusts, Space fires';

class Lcd extends CanvasGame { // fixed-segment catcher
  reset() { this.c = 1; this.e = []; this.q = 0; this.n = 0; this.miss = 0; this.sp = .55; this.k = 0; }
  auto() { const i = none(), f = this.e.slice().sort((a, b) => b.y - a.y)[0]; this.w = (this.w || 0) - .016; if (f && f.x !== this.c && this.w < 0) { f.x < this.c ? i.l = 1 : i.r = 1; this.w = .25; } return i; }
  step(dt, i) { const k = i.r - i.l; if (k && k !== this.k) { this.c = clamp(this.c + k, 0, 3); this.ping(2); } this.k = k; this.q += dt; if (this.q > this.sp) { this.q = 0; for (const f of this.e) f.y++; for (const f of this.e) if (f.y === 4) { if (f.x === this.c) this.add(1); else { this.miss = (this.miss + 1) % 4; if (!this.miss) this.score = 0; this.ping(0); } } this.e = this.e.filter(f => f.y < 4); if (++this.n % 3 === 0) this.e.push({ x: Math.floor(this.r() * 4), y: 0 }); this.sp = Math.max(.3, .55 - this.score * .006); } }
  draw() {
    const { W, H } = this, on = this.fg, of = this.bg2; this.R(0, 0, W, H, this.bg); const X = n => W * (.17 + n * .22);
    this.R(W * .05, H * .9, W * .9, 2, on); this.R(W * .05, H * .2, W * .9, 2, on); for (let n = 0; n < 4; n++) { this.R(X(n) - 9, H * .11, 18, H * .09, on); }
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { const o = this.e.some(f => f.x === x && f.y === y); this.O(X(x), H * (.28 + y * .115), 5, o ? on : of); }
    for (let n = 0; n < 4; n++) { const c = n === this.c ? on : of, x = X(n); this.O(x, H * .76, 4, c); this.R(x - 2.5, H * .79, 5, H * .07, c); this.R(x - 11, H * .7, 22, 3, c); this.R(x - 11, H * .66, 2, 6, c); this.R(x + 9, H * .66, 2, 6, c); this.R(x - 5, H * .85, 3, 5, c); this.R(x + 2, H * .85, 3, 5, c); }
    this.T(String(this.score).padStart(3, '0'), W * .95, 1, H * .12, on, 'right'); this.T('MISS ' + 'x'.repeat(this.miss), W * .05, 1, H * .1, on);
  }
}
Lcd.help = 'Left and right move under the falling drops';

class Snake extends CanvasGame {
  reset() { this.gw = 20; this.gh = Math.round(20 * this.H / this.W) - 1; this.b2 = [[6, 5], [5, 5], [4, 5]]; this.dx = 1; this.dy = 0; this.q = 0; this.food(); }
  food() { do this.f = [Math.floor(this.r() * this.gw), Math.floor(this.r() * this.gh)]; while (this.b2.some(b => b[0] === this.f[0] && b[1] === this.f[1])); }
  hitS(x, y) { return x < 0 || y < 0 || x >= this.gw || y >= this.gh || this.b2.some(b => b[0] === x && b[1] === y); }
  auto() { const i = none(), h = this.b2[0], o = [[1, 0, 'r'], [-1, 0, 'l'], [0, 1, 'd'], [0, -1, 'u']].filter(d => !this.hitS(h[0] + d[0], h[1] + d[1]) && !(d[0] === -this.dx && d[1] === -this.dy)).sort((a, b) => Math.abs(h[0] + a[0] - this.f[0]) + Math.abs(h[1] + a[1] - this.f[1]) - Math.abs(h[0] + b[0] - this.f[0]) - Math.abs(h[1] + b[1] - this.f[1]))[0]; if (o) i[o[2]] = 1; return i; }
  step(dt, i) { if (i.l && this.mx !== 1) this.nd = [-1, 0]; if (i.r && this.mx !== -1) this.nd = [1, 0]; if (i.u && this.my !== 1) this.nd = [0, -1]; if (i.d && this.my !== -1) this.nd = [0, 1]; this.q += dt; if (this.q < .13) return; this.q = 0; if (this.nd) [this.dx, this.dy] = this.nd; this.mx = this.dx; this.my = this.dy; const x = this.b2[0][0] + this.dx, y = this.b2[0][1] + this.dy; if (this.hitS(x, y)) { this.ping(0); this.score = 0; this.nd = null; this.reset(); return; } this.b2.unshift([x, y]); if (x === this.f[0] && y === this.f[1]) { this.add(1); this.food(); } else this.b2.pop(); }
  draw() { const { W, H } = this, s = Math.floor(W / this.gw), o = (W - s * this.gw) / 2, t = H - s * this.gh - 2; this.R(0, 0, W, H, this.bg); this.R(o - 1, t - 2, s * this.gw + 2, 1, this.fg); this.b2.forEach((b, n) => this.R(o + b[0] * s, t + b[1] * s, s - 1, s - 1, n ? this.fg : this.b)); this.O(o + (this.f[0] + .5) * s, t + (this.f[1] + .5) * s, s * .4, this.a); this.T(this.score, W - 3, 0, Math.max(8, t - 3), this.fg, 'right'); }
}
Snake.help = 'Arrow keys steer';

class Runner extends CanvasGame {
  reset() { this.x = 1.5; this.y = 2; this.vy = 0; this.lv = []; this.gx = 0; this.coins = []; this.foe = []; for (let n = 0; n < 60; n++) this.more(); }
  more() { const n = this.lv.length; let h = n < 8 ? 2 : this.lv[n - 1]; if (n > 8) { const q = this.r(); if (q < .16 && h > 0 && this.lv[n - 2] > 0) h = 0; else if (h === 0) h = 2 + Math.floor(this.r() * 2); else if (q < .4) h = clamp(h + (this.r() > .5 ? 1 : -1), 1, 4); } this.lv.push(h); if (n > 8 && h && this.r() < .4) this.coins.push({ x: n + .5, y: h + 1 + Math.floor(this.r() * 2) }); if (n > 12 && h && this.lv[n - 1] === h && this.r() < .1) this.foe.push({ x: n, y: h, d: -1 }); }
  gnd(x) { return this.lv[Math.floor(x)] || 0; }
  auto() { const i = none(); i.r = 1; const a = this.gnd(this.x + 1.1), b = this.gnd(this.x); i.a = a === 0 || a > b || this.gnd(this.x + 1.7) === 0 && a || this.foe.some(f => f.x > this.x && f.x - this.x < 1.6) ? 1 : 0; return i; }
  step(dt, i) {
    while (this.lv.length < this.x + 50) this.more(); const nx = this.x + (i.r - i.l) * 5 * dt, w = .32, g = x => Math.max(this.gnd(x - w), this.gnd(x + w)); if (nx > .6 && (g(nx) <= this.y + .25 )) this.x = nx; this.face = i.l ? -1 : 1; this.run = i.l || i.r;
    const f = g(this.x), on = this.y <= f + .02 && f > 0; if (on && (i.a || i.u)) { this.vy = 9.6; this.ping(2); } else if (on && this.vy <= 0) { this.vy = 0; this.y = f; } else this.vy -= (i.a || i.u ? 24 : 38) * dt; this.y += this.vy * dt; if (f > 0 && this.y < f && this.vy <= 0 && this.y > f - .6) { this.y = f; this.vy = 0; }
    for (const c of this.coins) if (!c.g && Math.abs(c.x - this.x) < .6 && Math.abs(c.y - this.y - .6) < .9) { c.g = 1; this.add(10); }
    for (const e of this.foe) { if (e.dead) continue; const n = e.x + e.d * 1.2 * dt; if (this.gnd(n) !== e.y) e.d *= -1; else e.x = n; if (Math.abs(e.x - this.x) < .7 && Math.abs(e.y - this.y) < .7) { if (this.vy < -1) { e.dead = 1; this.vy = 7; this.add(25); } else this.die(); } }
    if (this.y < -4) this.die(); this.coins = this.coins.filter(c => c.x > this.x - 12); this.foe = this.foe.filter(c => c.x > this.x - 12);
  }
  die() { this.ping(0); this.score = Math.max(0, this.score - 50); let x = Math.floor(this.x) + 1; while (!this.lv[x] || !this.lv[x + 1]) x++; this.x = x + .5; this.y = this.lv[x] + 3; this.vy = 0; this.foe = this.foe.filter(f => Math.abs(f.x - x) > 4); }
  draw() {
    const { W, H } = this, s = H / 9, cx = this.x * s - W * .36, Y = y => H - y * s; this.sky(); const pea = this.look === 'pea' || this.look === 'bw' || this.look === 'red';
    const ly = this.rich ? 3 : 1; for (let l = 0; l < ly; l++) { const q = rnd(40 + l + this.seed), c = this.rich ? ['rgba(255,255,255,.28)', 'rgba(60,70,140,.35)', 'rgba(30,60,80,.45)'][l] : pea ? this.bg2 : '#7fc08a', sp = .12 + l * .16; this.g.fillStyle = c; this.g.beginPath(); for (let n = 0; n < 12; n++) { const w = (1.6 + q() * 2.4) * s, h = (1.8 + q() * 2.2 - l * .4) * s, x = ((n * W / 5 - cx * sp) % (W * 2.4) + W * 2.4) % (W * 2.4) - W * .5; this.g.moveTo(x - w, H); this.g.ellipse(x, Y(1), w, h, 0, 3.1416, 6.2832); this.g.lineTo(x + w, H); } this.g.fill(); }
    if (!pea) for (let n = 0; n < 5; n++) { const x = ((n * W * .31 - cx * .08) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, y = H * (.12 + n % 3 * .07); this.R(x, y, s * 1.6, s * .35, '#fff'); this.R(x + s * .35, y - s * .25, s * .8, s * .3, '#fff'); }
    const a = Math.floor(cx / s); for (let n = a; n < a + W / s + 2; n++) { const h = this.lv[n]; if (!h) continue; const x = n * s - cx; this.R(x, Y(h), s + 1, h * s, pea ? this.b : this.rich ? '#8a5638' : '#b5683a'); this.R(x, Y(h), s + 1, s * .28, pea ? this.fg : this.d); if (!pea) { this.R(x + s * .2, Y(h) + s * .5, s * .25, s * .14, 'rgba(0,0,0,.22)'); this.R(x + s * .6, Y(h) + s * .8, s * .25, s * .14, 'rgba(0,0,0,.22)'); } }
    for (const c of this.coins) if (!c.g) { const q = Math.abs(Math.cos(this.t * 4 + c.x)); this.R(c.x * s - cx - s * .2 * q, Y(c.y) - s * .25, s * .4 * q, s * .5, this.a); }
    for (const e of this.foe) if (!e.dead) { const x = e.x * s - cx; this.O(x, Y(e.y) - s * .32, s * .34, this.b); this.R(x - s * .2, Y(e.y) - s * .45, s * .12, s * .14, '#fff'); this.R(x + s * .08, Y(e.y) - s * .45, s * .12, s * .14, '#fff'); }
    const x = this.x * s - cx, y = Y(this.y), f = this.face || 1, st = this.run ? Math.sin(this.t * 16) * s * .14 : 0, body = pea ? this.fg : this.c; // a little robot in a scarf
    this.R(x - s * .22 + st, y - s * .22, s * .16, s * .22, '#222'); this.R(x + s * .06 - st, y - s * .22, s * .16, s * .22, '#222'); this.R(x - s * .28, y - s * .62, s * .56, s * .42, body); this.R(x - s * .33, y - s * 1.08, s * .66, s * .46, pea ? this.fg : '#f3ead2'); this.R(x - s * .2 + f * s * .08, y - s * .95, s * .4, s * .2, pea ? this.bg : '#1c2b3a'); this.R(x - f * s * .5 - s * .12, y - s * .66 + st * .4, s * .4, s * .13, pea ? this.b : this.b);
    this.hud();
  }
}
Runner.help = 'Left and right run, Space jumps';

class Space extends CanvasGame { // sideways flyer
  reset() { this.x = this.W * .2; this.y = this.H / 2; this.s = []; this.e = []; this.fx = []; this.cd = this.n = 0; this.hp = 3; }
  auto() { const i = none(), q = this.e.slice().sort((a, b) => a.x - b.x)[0]; if (q) { const d = q.y - this.y; i.u = d < -4 ? 1 : 0; i.d = d > 4 ? 1 : 0; } i.a = 1; return i; }
  step(dt, i) {
    const { W, H, u } = this; this.y = clamp(this.y + (i.d - i.u) * H * .8 * dt, H * .12, H * .88); this.x = clamp(this.x + (i.r - i.l) * W * .5 * dt, W * .06, W * .7); this.cd -= dt; this.n -= dt;
    if (i.a && this.cd < 0) { this.s.push({ x: this.x + 8 * u, y: this.y }); this.cd = .17; if (this.snd) this.ping(2); } if (this.n < 0) { const k = this.r(), y = H * (.18 + this.r() * .64); for (let m = 0; m < (k < .5 ? 3 : 1); m++) this.e.push({ x: W + 12 * u + m * 14 * u, y, y0: y, t: m * .4, big: k > .8, hp: k > .8 ? 5 : 1 }); this.n = .9 + this.r() * .6; }
    for (const s of this.s) s.x += W * 1.5 * dt; for (const e of this.e) { e.t += dt; e.x -= W * (e.big ? .16 : .34) * dt; e.y = e.y0 + Math.sin(e.t * 3) * H * .1; const z = (e.big ? 9 : 5) * u; for (const s of this.s) if (Math.abs(s.x - e.x) < z && Math.abs(s.y - e.y) < z) { s.x = 1e5; if (--e.hp < 1) { e.x = -999; this.fx.push({ x: s.x > W ? this.lastx = W * .6 : s.x, y: e.y, t: 0, X: e.X }); this.add(e.big ? 50 : 10); } } if (Math.abs(e.x - this.x) < z + 3 * u && Math.abs(e.y - this.y) < z) { e.x = -999; this.ping(0); if (--this.hp < 1) { this.hp = 3; this.score = 0; } } if (e.x > 0) e.X = e.x; }
    for (const f of this.fx) f.t += dt; this.fx = this.fx.filter(f => f.t < .35); this.e = this.e.filter(e => e.x > -30 * u); this.s = this.s.filter(s => s.x < W + 9);
  }
  draw() {
    const { W, H, u } = this, pea = this.look === 'pea' || this.look === 'bw', g = this.g; if (this.rich) { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0a0c24'); q.addColorStop(1, ['#4b2a63', '#1c5468', '#6a3040'][this.seed % 3]); g.fillStyle = q; g.fillRect(0, 0, W, H); } else this.R(0, 0, W, H, pea ? this.bg : this.look === 'red' ? this.bg : '#080a20');
    const q = rnd(3); for (let n = 0; n < 50; n++) { const sp = 1 + n % 3; this.R(((q() * W - this.t * 22 * sp * u) % W + W) % W, q() * H, sp * .5 * u, Math.max(1, .5 * u), pea ? this.bg2 : '#b9c4ff'); }
    if (this.rich) { this.O(W * .78 - this.t * 2 % W, H * .3, H * .13, '#d68a5c'); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(W * .78 - this.t * 2 % W + H * .04, H * .33, H * .12, 0, 7); g.fill(); }
    for (let k = 0; k < 2; k++) { g.fillStyle = pea ? this.b : k ? '#2b2143' : '#433463'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += W / 24) { const v = x + this.t * (40 + k * 50) * u; g.lineTo(x, H - (H * .06 + (Math.sin(v * .021 / u) + Math.sin(v * .047 / u)) * H * .03 + (1 - k) * H * .05)); } g.lineTo(W, H); g.fill(); }
    for (const s of this.s) this.R(s.x, s.y - u * .5, 7 * u, u, pea ? this.fg : this.a);
    for (const e of this.e) { const z = (e.big ? 9 : 5) * u; this.O(e.x, e.y, z, this.b); this.R(e.x - z * 1.2, e.y - z * .18, z * 2.4, z * .36, pea ? this.fg : '#f3d6c2'); this.O(e.x - z * .3, e.y, z * .35, pea ? this.bg : '#2a1020'); }
    const x = this.x, y = this.y; g.fillStyle = pea ? this.fg : '#e9eef5'; g.beginPath(); g.moveTo(x + 10 * u, y); g.lineTo(x - 6 * u, y - 3 * u); g.lineTo(x - 8 * u, y - 7 * u); g.lineTo(x - 9 * u, y + 3 * u); g.lineTo(x - 4 * u, y + 3 * u); g.fill(); this.R(x - 1 * u, y - 2 * u, 4 * u, 1.6 * u, pea ? this.bg : this.c); this.R(x - (12 + this.r() * 4) * u, y - u, 4 * u, 2 * u, this.a);
    for (const f of this.fx) this.O(f.X || W * .6, f.y, (3 + f.t * 26) * u, this.a); this.hud(); for (let n = 0; n < this.hp; n++) this.R((4 + n * 8) * u, 4 * u, 6 * u, 3 * u, this.fg);
  }
}
Space.help = 'Arrows fly, Space fires';

class Road extends CanvasGame {
  reset() { this.z = 0; this.x = 0; this.v = 0; this.cars = []; for (let n = 0; n < 9; n++) this.cars.push({ z: 30 + n * 24, x: (n % 3 - 1) * .6, v: 22 + n % 4 * 4, c: n }); }
  cv2(z) { return Math.sin(z * .011 + this.seed) * 2.1 + Math.sin(z * .027) * 1.4; }
  auto() { const i = none(); i.u = 1; let t = 0; for (const c of this.cars) { const d = c.z - this.z; if (d > 0 && d < 26 && Math.abs(c.x - this.x) < .45) t = c.x > 0 ? c.x - .75 : c.x + .75; } i.l = this.x > t + .06 ? 1 : 0; i.r = this.x < t - .06 ? 1 : 0; return i; }
  step(dt, i) { const top = Math.abs(this.x) > 1.05 ? 18 : 62; this.v += ((i.u || i.a ? top : i.d ? 0 : 22) - this.v) * dt * (i.d ? 2.5 : .9); this.x = clamp(this.x + (i.r - i.l) * 1.5 * dt * Math.min(1, this.v / 25) - this.cv2(this.z) * this.v * dt * .0042, -1.7, 1.7); this.z += this.v * dt; this.score = Math.floor(this.z / 10); for (const c of this.cars) { c.z += c.v * dt; if (c.z < this.z - 4) { c.z += 210; c.x = (Math.floor(this.r() * 3) - 1) * .6; if (this.snd) this.ping(1); } if (c.z > this.z + 240) c.z -= 200; const d = c.z - this.z; if (d > 0 && d < 3.5 && Math.abs(c.x - this.x) < .38) { this.v *= .3; c.z += 6; this.ping(0); } } }
  car(x, y, s, c) { this.R(x - s * .5, y - s * .1, s * .2, s * .14, '#111'); this.R(x + s * .3, y - s * .1, s * .2, s * .14, '#111'); this.R(x - s * .5, y - s * .32, s, s * .24, c); this.R(x - s * .34, y - s * .5, s * .68, s * .2, '#26364a'); this.R(x - s * .46, y - s * .27, s * .16, s * .08, '#ff6a50'); this.R(x + s * .3, y - s * .27, s * .16, s * .08, '#ff6a50'); }
  draw() {
    const { W, H, g } = this, pea = this.look === 'pea' || this.look === 'mono' || this.look === 'early', hz = H * .42; this.sky(); if (pea) this.R(0, 0, W, hz, this.bg);
    const off = this.cv2(this.z) * W * .08; g.fillStyle = pea ? this.bg2 : this.rich ? '#6b5f8f' : this.c; g.beginPath(); g.moveTo(0, hz); for (let n = 0; n <= 16; n++) g.lineTo(n * W / 16, hz - H * (.04 + .09 * Math.abs(Math.sin(n * 1.7 + Math.floor(off / W) + this.seed)))); g.lineTo(W, hz); g.fill();
    const st = this.W < 200 ? 2 : 1, P = []; let dx = 0, cx = 0; for (let y = H; y > hz; y -= st) { const p = (y - hz) / (H - hz), z = 3.2 / p, wz = this.z + z; dx += this.cv2(wz) * .02 * st; cx = dx * (1 - p) * 8; const k = Math.floor(wz / 14) % 2, w = W * .62 * p, mx = W / 2 + cx * this.u * 1.4 - this.x * w * .75; P.push([y, mx, w, z]); this.R(0, y - st, W, st, pea ? this.bg : k ? this.d : '#' + new THREE.Color(this.d).multiplyScalar(.95).getHexString()); this.R(mx - w * 1.1, y - st, w * 2.2, st, pea ? this.fg : k ? '#e8e8e8' : '#d9a39a'); this.R(mx - w, y - st, w * 2, st, pea ? (this.look === 'pea' ? this.b : '#333') : k ? '#5c5e66' : '#565860'); if (k) { this.R(mx - w * .33, y - st, w * .04, st, '#fff'); this.R(mx + w * .33, y - st, w * .04, st, '#fff'); } }
    const at = z => P.reduce((a, b) => Math.abs(b[3] - z) < Math.abs(a[3] - z) ? b : a); if (!pea) for (let n = 12; n > 0; n--) { const wz = Math.ceil(this.z / 12) * 12 + n * 12 - 12, z = wz - this.z; if (z < 3.4 || z > 110) continue; const p = at(z), sd = wz / 12 % 2 ? 1 : -1, h = p[2] * .9, x = p[1] + sd * p[2] * 1.6; this.R(x - h * .05, p[0] - h, h * .1, h, '#5b3c28'); this.O(x, p[0] - h, h * .32, this.rich ? '#2f7a4c' : this.d); }
    for (const c of this.cars.slice().sort((a, b) => b.z - a.z)) { const z = c.z - this.z; if (z < 3.3 || z > 120) continue; const p = at(z); this.car(p[1] + c.x * p[2] * .75, p[0], p[2] * .42, pea ? this.fg : [this.a, this.c, '#eee', this.d][c.c % 4]); }
    this.car(W / 2, H * .97, W * .24, pea ? this.fg : this.b); this.hud(); this.T(Math.round(this.v * 3.4) + ' km/h', 4 * this.u, 3 * this.u, Math.max(9, 8 * this.u), this.fg);
  }
}
Road.help = 'Up drives, left and right steer';

class Shapes extends CanvasGame { // learning game
  reset() { this.k = 1; this.w = 1.4; this.ok = 0; this.deal(); }
  deal() { const q = [0, 1, 2, 3, 4].sort(() => this.r() - .5); this.o = q.slice(0, 3); this.q = this.o[Math.floor(this.r() * 3)]; }
  auto(dt) { const i = none(); this.w -= dt; const t = this.o.indexOf(this.q); if (this.w < 0) { this.w = .8; if (this.k === t) i.a = 1; else this.k < t ? i.r = 1 : i.l = 1; } return i; }
  step(dt, i) { this.ok -= dt; const k = i.r - i.l; if (k && k !== this.pk) { this.k = (this.k + k + 3) % 3; this.ping(2); } this.pk = k; if (i.a && !this.pa) { if (this.o[this.k] === this.q) { this.add(1); this.ok = .5; this.deal(); } else this.ping(0); } this.pa = i.a; }
  sh(n, x, y, r, c) { const g = this.g; g.fillStyle = c; g.beginPath(); if (n === 0) g.arc(x, y, r, 0, 7); else { const N = [0, 3, 4, 10, 6][n]; for (let k = 0; k < N; k++) { const a = k / N * 6.283 - 1.571 + (n === 2 ? .785 : 0), q = n === 3 && k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } } g.fill(); }
  draw() { const { W, H } = this, C = [this.b, this.a, '#3d7fd9', '#45a860', '#b45cc0'], pea = this.look === 'pea', c = n => pea ? this.fg : C[n]; this.R(0, 0, W, H, pea ? this.bg : '#fdf6e4'); this.T(['Circle', 'Triangle', 'Square', 'Star', 'Hexagon'][this.q], W / 2, H * .1, H * .17, pea ? this.fg : '#2b2b33', 'center'); for (let n = 0; n < 3; n++) { const x = W * (.2 + n * .3), y = H * .6; if (n === this.k) { this.R(x - W * .13, y - H * .23, W * .26, H * .46, pea ? this.bg2 : '#ffd86b'); } this.sh(this.o[n], x, y, H * .15, c(this.o[n])); } this.T(this.score, W - 5, H * .88, H * .1, pea ? this.fg : '#2b2b33', 'right'); }
}
Shapes.help = 'Left and right choose, Space picks the named shape';

class Targets extends CanvasGame { // live-action style shooting gallery
  reset() { this.W = 240; this.H = 180; this.cv.width = 240; this.cv.height = 180; this.x = 120; this.y = 90; this.q = []; this.n = 0; this.cd = 0; this.fl = 0; }
  auto() { const i = none(), t = this.q[0]; if (t) { const a = t.x - this.x, b = t.y - this.y; i.l = a < -4 ? 1 : 0; i.r = a > 4 ? 1 : 0; i.u = b < -4 ? 1 : 0; i.d = b > 4 ? 1 : 0; i.a = Math.hypot(a, b) < 9 ? 1 : 0; } return i; }
  step(dt, i) { this.x = clamp(this.x + (i.r - i.l) * 130 * dt, 5, 235); this.y = clamp(this.y + (i.d - i.u) * 130 * dt, 5, 175); this.n -= dt; this.cd -= dt; this.fl -= dt; if (this.n < 0) { const d = this.r() > .5 ? 1 : -1; this.q.push({ x: d > 0 ? -8 : 248, y: 45 + this.r() * 60, v: d * (35 + this.r() * 30) }); this.n = 1.3 + this.r(); } for (const t of this.q) { t.x += t.v * dt; t.y += Math.sin(this.t * 4 + t.v) * 12 * dt; } if (i.a && this.cd < 0) { this.cd = .4; this.fl = .05; this.ping(2); const h = this.q.find(t => Math.hypot(t.x - this.x, t.y - this.y) < 12); if (h) { h.x = 999; this.add(10); } } this.q = this.q.filter(t => t.x > -20 && t.x < 260); }
  draw() { const g = this.g, s = g.createLinearGradient(0, 0, 0, 120); s.addColorStop(0, '#6f93b5'); s.addColorStop(1, '#e8c9a0'); g.fillStyle = s; g.fillRect(0, 0, 240, 180); const p = this.t * 14; for (let k = 0; k < 3; k++) { g.fillStyle = ['#7c8794', '#56684f', '#39452f'][k]; g.beginPath(); g.moveTo(0, 180); for (let x = 0; x <= 240; x += 8) g.lineTo(x, 112 + k * 18 - Math.abs(Math.sin((x + p * (k + 1)) * .02 + k * 2)) * (26 - k * 6)); g.lineTo(240, 180); g.fill(); } for (const t of this.q) { this.O(t.x, t.y, 8, '#f4f0e6'); this.O(t.x, t.y, 5.5, '#c8392e'); this.O(t.x, t.y, 2.5, '#f4f0e6'); } if (this.fl > 0) this.O(this.x, this.y, 5, '#ffe9a0'); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(this.x, this.y, 8, 0, 7); g.moveTo(this.x - 12, this.y); g.lineTo(this.x + 12, this.y); g.moveTo(this.x, this.y - 12); g.lineTo(this.x, this.y + 12); g.stroke(); for (let n = 0; n < 3; n++) this.R(0, (this.t * 37 + n * 71) % 190 - 5, 240, 1.5, 'rgba(255,255,255,.22)'); this.T('PLAY ' + this.score, 6, 160, 13, '#fff'); }
}
Targets.help = 'Arrows aim, Space fires';

class Maze extends CanvasGame { // first-person corridors
  reset() { const n = this.n = 15, q = rnd(this.seed + 4), m = this.m = new Array(n * n).fill(1), st = [[1, 1]]; m[n + 1] = 0; while (st.length) { const [x, y] = st.at(-1), o = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => m[(y + b) * n + x + a] === 1 && x + a > 0 && y + b > 0 && x + a < n - 1 && y + b < n - 1); if (!o.length) { st.pop(); continue; } const [a, b] = o[Math.floor(q() * o.length)]; m[(y + b / 2) * n + x + a / 2] = 0; m[(y + b) * n + x + a] = 0; st.push([x + a, y + b]); } for (let k = 0; k < 22; k++) { const x = 1 + Math.floor(q() * 13), y = 1 + Math.floor(q() * 13); m[y * n + x] = 0; } this.p = { x: 1.5, y: 1.5, a: .5 }; this.orb(); }
  orb() { do this.o = [1 + Math.floor(this.r() * 13), 1 + Math.floor(this.r() * 13)]; while (this.m[this.o[1] * this.n + this.o[0]] || Math.hypot(this.o[0] - this.p.x, this.o[1] - this.p.y) < 4); const d = this.f = new Array(this.n * this.n).fill(99), q = [this.o]; d[this.o[1] * this.n + this.o[0]] = 0; while (q.length) { const [x, y] = q.shift(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (y + b) * this.n + x + a; if (!this.m[k] && d[k] === 99) { d[k] = d[y * this.n + x] + 1; q.push([x + a, y + b]); } } } }
  auto() { const i = none(), p = this.p, X = Math.floor(p.x), Y = Math.floor(p.y); let b = [X, Y], v = this.f[Y * this.n + X]; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const f = this.f[(Y + c) * this.n + X + a]; if (f < v) { v = f; b = [X + a, Y + c]; } } let d = Math.atan2(b[1] + .5 - p.y, b[0] + .5 - p.x) - p.a; d = Math.atan2(Math.sin(d), Math.cos(d)); i.l = d < -.08 ? 1 : 0; i.r = d > .08 ? 1 : 0; i.u = Math.abs(d) < .6 ? 1 : 0; return i; }
  step(dt, i) { const p = this.p, v = (i.u - i.d) * 2.1 * dt, w = (x, y) => this.m[Math.floor(y) * this.n + Math.floor(x)], s = .22; p.a += (i.r - i.l) * 2.3 * dt; const dx = Math.cos(p.a) * v, dy = Math.sin(p.a) * v; if (!w(p.x + dx + Math.sign(dx) * s, p.y)) p.x += dx; if (!w(p.x, p.y + dy + Math.sign(dy) * s)) p.y += dy; if (Math.hypot(p.x - this.o[0] - .5, p.y - this.o[1] - .5) < .5) { this.add(100); this.orb(); } }
  draw() {
    const { W, H, g } = this, p = this.p, T = [['#5a3325', [178, 92, 60]], ['#20324a', [92, 128, 170]], ['#2c3a24', [132, 142, 84]]][this.seed % 3]; let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, T[0]); q.addColorStop(.5, '#07070a'); q.addColorStop(1, '#6b6258'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const N = W < 400 ? W / 2 : W / 2, cw = W / N, zb = []; for (let c = 0; c < N; c++) { const cam = (c / N * 2 - 1) * .72 * W / H / 1.4, a = p.a + Math.atan(cam), dx = Math.cos(a), dy = Math.sin(a); let X = Math.floor(p.x), Y = Math.floor(p.y), ex = Math.abs(1 / dx), ey = Math.abs(1 / dy), sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1, tx = (dx < 0 ? p.x - X : X + 1 - p.x) * ex, ty = (dy < 0 ? p.y - Y : Y + 1 - p.y) * ey, sd = 0, d = 0; for (let k = 0; k < 30; k++) { if (tx < ty) { d = tx; tx += ex; X += sx; sd = 0; } else { d = ty; ty += ey; Y += sy; sd = 1; } if (this.m[Y * this.n + X]) break; } const z = d * Math.cos(a - p.a), h = H * .9 / z, u = ((sd ? p.x + dx * d : p.y + dy * d) % 1 + 1) % 1, l = clamp(1.25 - z * .13, .12, 1) * (sd ? .78 : 1); zb[c] = z; const C = (k) => `rgb(${T[1].map(v => Math.round(v * l * k)).join()})`, y = H / 2 - h / 2; this.R(c * cw, y, cw + .5, h, C(1)); for (let r = 0; r < 4; r++) { this.R(c * cw, y + h * r / 4, cw + .5, h * .02, C(.55)); if (Math.abs(((u * 2 + r % 2 * .5) % 1) - .5) < .03) this.R(c * cw, y + h * r / 4, cw + .5, h / 4, C(.55)); } if (h > H * .2) this.R(c * cw, y + h * .46, cw + .5, h * .06, C(1.35)); }
    const ox = this.o[0] + .5 - p.x, oy = this.o[1] + .5 - p.y, z = ox * Math.cos(p.a) + oy * Math.sin(p.a), s = -ox * Math.sin(p.a) + oy * Math.cos(p.a); if (z > .2) { const x = W / 2 + s / z / (.72 * W / H / 1.4) * W / 2, c = Math.floor(x / cw); if (zb[c] > z) { const r = H * .13 / z; q = g.createRadialGradient(x, H / 2, 0, x, H / 2, r * 2.4); q.addColorStop(0, '#fffbe0'); q.addColorStop(.4, '#ffd34d'); q.addColorStop(1, 'rgba(255,190,40,0)'); g.fillStyle = q; g.fillRect(x - r * 2.4, H / 2 - r * 2.4, r * 4.8, r * 4.8); } }
    const k = H * .02; for (let y = 0; y < this.n; y++) for (let x = 0; x < this.n; x++) if (this.m[y * this.n + x]) this.R(5 + x * k, 5 + y * k, k, k, 'rgba(255,255,255,.28)'); this.R(5 + p.x * k - 1, 5 + p.y * k - 1, k, k, '#fff'); this.R(5 + this.o[0] * k, 5 + this.o[1] * k, k, k, this.a); this.hud();
  }
}
Maze.help = 'Up walks, left and right turn. Find the glowing orb';

/* A real little 3D scene, drawn to its own texture. Detail grows with the generation. */
class Glide {
  constructor(look, seed, shape, fine) {
    const q = this.q = { 5: 0, 6: 1, 7: 2, 8: 3, 9: 3 }[look] ?? 1; this.seed = seed; this.t = 0; this.score = 0; this.three = true; this.snd = null;
    const [w, h] = [[240, 180], [400, 300], [512, 288], [640, 360]][q]; this.W = w; this.H = h;
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, magFilter: q ? THREE.LinearFilter : THREE.NearestFilter, samples: fine && q > 1 ? 4 : 0 }); this.tex = this.rt.texture;
    const P = this.P = [['#8fc7ee', '#e9dcc0', '#5f9a55', '#b98a5a', '#2c7fa8'], ['#f2a679', '#f6cf9f', '#c06a3e', '#7c3b33', '#7a4c6d'], ['#b9d6ea', '#eef5fa', '#e8f0f5', '#8ea3b8', '#4f8fb5'], ['#2a3570', '#6a5aa0', '#3c5a7c', '#2a2f55', '#24478a'], ['#86d0c8', '#f3ecc6', '#3f8f5f', '#8c7a4a', '#1f8f96']][seed % 5].map(c => new THREE.Color(c));
    const S = this.S = new THREE.Scene(); S.background = P[0].clone().lerp(P[1], .45); S.fog = new THREE.Fog(S.background, 14, q ? 70 : 42); this.cam = new THREE.PerspectiveCamera(62, w / h, .1, 120);
    S.add(new THREE.HemisphereLight(P[1], P[3], 1.6)); const L = new THREE.DirectionalLight('#fff3dc', 2.4); L.position.set(5, 8, 3); S.add(L);
    const nx = this.nx = [14, 24, 40, 56][q], nz = this.nz = [20, 34, 54, 72][q]; this.sx = 44 / nx; this.sz = [46, 64, 72, 78][q] / nz; const g = this.g = new THREE.PlaneGeometry(44, 1, nx, nz); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((nx + 1) * (nz + 1) * 3), 3));
    this.gm = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: q < 2 })); this.gm.frustumCulled = false; S.add(this.gm);
    this.wm = new THREE.Mesh(new THREE.PlaneGeometry(60, 120), q > 1 ? new THREE.MeshPhongMaterial({ color: P[4], shininess: 90, transparent: true, opacity: .86, specular: '#ffffff' }) : new THREE.MeshLambertMaterial({ color: P[4] })); this.wm.rotation.x = -Math.PI / 2; this.wm.position.y = .12; S.add(this.wm);
    const s = this.ship = new THREE.Group(), M = c => new THREE.MeshPhongMaterial({ color: c, flatShading: q < 2, shininess: 60 }), A = (geo, c, x, y, z, rx, ry, rz, k) => { const m = new THREE.Mesh(geo, M(c)); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0); if (k) m.scale.set(...k); s.add(m); return m; }, n = [5, 8, 14, 20][q];
    A(new THREE.ConeGeometry(.28, 1.7, n), '#f2f2ee', 0, 0, -.3, -Math.PI / 2); A(new THREE.BoxGeometry(2.5, .05, .55), '#e4513d', 0, 0, .25, 0, 0, 0); A(new THREE.BoxGeometry(.06, .55, .4), '#e4513d', 0, .28, .45); A(new THREE.SphereGeometry(.2, n, n), '#24405c', 0, .16, -.15, 0, 0, 0, [1, .8, 1.7]); this.jet = new THREE.Mesh(new THREE.ConeGeometry(.14, .8, n), new THREE.MeshBasicMaterial({ color: '#ffd27a' })); this.jet.rotation.x = Math.PI / 2; this.jet.position.z = .95; s.add(this.jet); S.add(s);
    this.ring = []; const rg = new THREE.TorusGeometry(1.25, .13, q ? 8 : 4, [8, 16, 28, 36][q]); for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(rg, new THREE.MeshPhongMaterial({ color: '#ffc53d', emissive: '#7a4a00' })); S.add(m); this.ring.push({ m, z: 18 + k * 13, g: 0 }); }
    if (q) { const c = q > 1 ? 90 : 40; this.tr = new THREE.InstancedMesh(new THREE.ConeGeometry(.5, 1.8, q > 1 ? 8 : 4), new THREE.MeshLambertMaterial({ color: P[2].clone().multiplyScalar(.55), flatShading: true }), c); this.tr.frustumCulled = false; S.add(this.tr); }
    this.x = 0; this.y = 3; this.vx = this.vy = 0; this.z = seed * 37; for (const r of this.ring) r.z += this.z; this.M = new THREE.Matrix4();
  }
  mid(z) { return Math.sin(z * .045 + this.seed) * 5 + Math.sin(z * .019) * 4; }
  hgt(x, z) { const d = Math.abs(x - this.mid(z)), v = Math.max(0, d - 3.2); return Math.min(7, v * v * .16) + (Math.sin(x * .6 + z * .3) + Math.sin(z * .71 - x * .4)) * .45 * Math.min(1, d * .25) - .5; }
  ping(k) { if (this.snd) this.snd(k); }
  tick(dt, i) {
    this.t += dt; if (!i) { const t = this.ring.filter(r => r.z > this.z + 2).sort((a, b) => a.z - b.z)[0], ex = t.m.position.x - this.x, ey = t.m.position.y - this.y; i = { l: ex < -.15 ? 1 : 0, r: ex > .15 ? 1 : 0, u: ey > .15 ? 1 : 0, d: ey < -.15 ? 1 : 0, a: 0 }; if (!t.p) i = none(); }
    const v = i.a ? 17 : 10.5; this.z += v * dt; this.vx += ((i.r - i.l) * 6.5 - this.vx) * dt * 4; this.vy += ((i.u - i.d) * 4.5 - this.vy) * dt * 4; this.x = clamp(this.x + this.vx * dt, this.mid(this.z) - 7, this.mid(this.z) + 7); this.y = clamp(this.y + this.vy * dt, Math.max(.6, this.hgt(this.x, this.z) + .6), 8);
    for (const r of this.ring) { if (!r.p || r.z < this.z - 5) { if (r.p) r.z = this.z + 60; r.p = 1; r.g = 0; r.m.visible = true; r.m.position.set(this.mid(r.z) + Math.sin(r.z) * 2, 2.6 + Math.sin(r.z * 1.7) * 1.2, -r.z); } r.m.rotation.y = Math.sin(this.t * 2 + r.z) * .3; if (!r.g && Math.abs(r.z - this.z) < .8 && Math.hypot(r.m.position.x - this.x, r.m.position.y - this.y) < 1.5) { r.g = 1; r.m.visible = false; this.score += 10; this.ping(1); } }
  }
  paint(rr) {
    const p = this.g.attributes.position, c = this.g.attributes.color, P = this.P, z0 = Math.floor((this.z - 6) / this.sz) * this.sz, x0 = Math.round(this.x / this.sx) * this.sx; let k = 0; const C = new THREE.Color();
    for (let j = 0; j <= this.nz; j++) for (let i = 0; i <= this.nx; i++, k++) { const x = x0 - 22 + i * this.sx, z = z0 + (this.nz - j) * this.sz, h = this.hgt(x, z); p.setXYZ(k, x, h, -z); C.copy(h < .25 ? P[1] : P[2]).lerp(P[3], clamp((h - 1.8) / 3.5, 0, 1)); c.setXYZ(k, C.r, C.g, C.b); } p.needsUpdate = c.needsUpdate = true; if (this.q > 1) this.g.computeVertexNormals(); else this.g.computeVertexNormals();
    if (this.tr) { const n = this.tr.count, b = Math.floor(this.z / 4); for (let k = 0; k < n; k++) { const row = b + Math.floor(k / 5), r = rnd(row * 31 + k % 5), z = row * 4 + r() * 4, x = this.mid(z) + (k % 2 ? 1 : -1) * (4.4 + r() * 8), s = .7 + r() * .9; this.M.makeScale(s, s, s).setPosition(x, this.hgt(x, z) + .8 * s, -z); this.tr.setMatrixAt(k, this.M); } this.tr.instanceMatrix.needsUpdate = true; }
    const s = this.ship; s.position.set(this.x, this.y, -this.z); s.rotation.set(this.vy * .06, -this.vx * .04, -this.vx * .11); this.jet.scale.y = .8 + Math.sin(this.t * 50) * .25; this.wm.position.x = this.x; this.wm.position.z = -this.z - 30; this.cam.position.set(this.x * .9 + this.mid(this.z) * .1, this.y + 1.15, -this.z + 4.1); this.cam.lookAt(this.x, this.y + .25, -this.z - 6);
    const o = rr.getRenderTarget(), sh = rr.shadowMap.autoUpdate, tm = rr.toneMapping; rr.shadowMap.autoUpdate = false; rr.toneMapping = THREE.NoToneMapping; rr.setRenderTarget(this.rt); rr.clear(); rr.render(this.S, this.cam); rr.setRenderTarget(o); rr.shadowMap.autoUpdate = sh; rr.toneMapping = tm;
  }
  dispose() { this.rt.dispose(); this.S.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
}
Glide.help = 'Arrows fly through the rings, Space boosts';

/* ---------- pinball: a table laid out from the machine's own numbers (flippers, bumpers, ramps, targets) ---------- */
function pinPlan(p) { // everything in table units: x 0..100, y 0 (far) .. 220 (near)
  const B = { 0: [], 1: [[50, 62]], 2: [[36, 58], [64, 58]], 3: [[34, 52], [64, 50], [50, 74]], 4: [[32, 48], [66, 48], [38, 76], [62, 76]], 5: [[30, 46], [68, 46], [50, 62], [32, 82], [66, 82]] }[Math.min(5, p.bumpers)], F = [];
  if (p.flippers) F.push([29, 194, 1, 17.2], [67, 194, -1, 17.2]); if (p.flippers === 3) F.push([80, 116, -1, 15]); if (p.flippers >= 4) F.push([17, 126, 1, 15], [79, 126, -1, 15]); if (p.flippers >= 6) F.push([17, 96, 1, 13], [79, 96, -1, 13]); if (p.flippers >= 8) F.push([30, 150, 1, 12], [66, 150, -1, 12]);
  const D = []; for (let i = 0; i < Math.min(12, p.drops); i++) D.push(i % 2 ? [88.5, 62 + (i >> 1) * 8, 1.6, 6] : [7.5, 62 + (i >> 1) * 8, 1.6, 6]);
  return { B, F, D, R: p.ramps, L: [[26, 24], [42, 20], [58, 20], [74, 24]] };
}
class Pinball {
  constructor(look, seed, shape) { const p = this.p = JSON.parse(look); this.k = 4; this.W = 400; this.H = 880; this.cv = document.createElement('canvas'); this.cv.width = this.W; this.cv.height = this.H; this.g = this.cv.getContext('2d'); this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4; this.r = rnd(seed * 91 + 5); this.seed = seed; this.t = 0; this.snd = null; this.plan = pinPlan(p); this.art(); this.reset(); }
  reset() { this.score = 0; this.ball_ = 1; this.fl = this.plan.F.map(f => ({ x: f[0], y: f[1], s: f[2], l: f[3], a: 0, v: 0 })); this.bl = this.plan.B.map(b => ({ x: b[0], y: b[1], h: 0 })); this.dt = this.plan.D.map(d => ({ x: d[0], y: d[1], w: d[2], h: d[3], on: 1 })); this.ln = this.plan.L.map(l => ({ x: l[0], y: l[1], on: 0 })); this.serve(); }
  serve() { this.x = 95; this.y = 190; this.vx = this.vy = 0; this.wait = .9; this.stuck = 0; }
  art() { const { W, H, k, p } = this, c = this.base = document.createElement('canvas'), q = c.getContext('2d'), [a, b] = p.cols, r = rnd(this.seed * 17 + 3); c.width = W; c.height = H; const gr = q.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, '#' + new THREE.Color(a).multiplyScalar(.35).getHexString()); q.fillStyle = gr; q.fillRect(0, 0, W, H); q.globalAlpha = .5; q.fillStyle = q.strokeStyle = b; pinMotif(q, p.motif, W * .46, H * .5, W * .4, r); q.globalAlpha = 1;
    q.fillStyle = 'rgba(0,0,0,.25)'; q.fillRect(91 * k, 40 * k, 9 * k, H); for (let i = 0; i < 5; i++) { q.fillStyle = i % 2 ? b : '#fff'; q.globalAlpha = .8; q.beginPath(); q.moveTo((28 + i * 10) * k, 112 * k); q.lineTo((31 + i * 10) * k, 120 * k); q.lineTo((25 + i * 10) * k, 120 * k); q.fill(); } q.globalAlpha = 1;
    for (let i = 0; i < this.plan.R; i++) { const x = i ? 70 : 22; q.strokeStyle = 'rgba(255,255,255,.75)'; q.lineWidth = 3; q.fillStyle = 'rgba(255,255,255,.16)'; q.beginPath(); q.moveTo((x - 5) * k, 104 * k); q.lineTo((x + 5) * k, 104 * k); q.quadraticCurveTo((x + (i ? 12 : -2)) * k, 60 * k, (x + (i ? -2 : 8)) * k, 30 * k); q.lineTo((x + (i ? -10 : 0)) * k, 30 * k); q.quadraticCurveTo((x + (i ? 2 : -14)) * k, 60 * k, (x - 5) * k, 104 * k); q.fill(); q.stroke(); }
    q.fillStyle = '#e8e4d8'; q.strokeStyle = '#e8e4d8'; q.lineWidth = 10; q.lineCap = 'round'; for (const [x0, y0, x1, y1] of this.walls(1)) { q.beginPath(); q.moveTo(x0 * k, y0 * k); q.lineTo(x1 * k, y1 * k); q.stroke(); } q.fillStyle = '#fff'; q.font = '900 40px Archivo, Arial, sans-serif'; q.textAlign = 'center'; let z = 44; do q.font = `900 ${z--}px Archivo, Arial, sans-serif`; while (q.measureText(p.name).width > W * .62 && z > 14); q.strokeStyle = 'rgba(0,0,0,.7)'; q.lineWidth = 8; q.strokeText(p.name, W * .46, 142 * k); q.fillText(p.name, W * .46, 142 * k); }
  walls() { if (this.ws) return this.ws; const a = [], top = 14; for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI, u = (i + 1) / 16 * Math.PI; a.push([50 - Math.cos(t) * 47, 50 - Math.sin(t) * 44, 50 - Math.cos(u) * 47, 50 - Math.sin(u) * 44]); } a.push([3, 50, 3, 168], [97, 50, 97, 214], [91, 64, 91, 214], [3, 168, 3, 178], [3, 178, 27, 192.5], [91, 178, 69, 192.5], [12, 158, 12, 170], [12, 170, 25, 178], [84, 158, 84, 170], [84, 170, 71, 178]); return this.ws = a; }
  auto() { const i = { l: 0, r: 0, u: 0, d: 0, a: 1, p: 0 }; if (this.y < 120) this.miss = -1; else if (this.miss === -1) this.miss = this.r() < .2 ? 1 : 0; if (this.miss === 1) return i; for (const f of this.fl) { const dx = (this.x - f.x) * f.s; if (dx > 2 && dx < f.l + 3 && this.y > f.y - 10 && this.y < f.y + 10 && this.vy > -5) i[f.s > 0 ? 'l' : 'r'] = 1; } return i; }
  ping(k) { if (this.snd) this.snd(k); } add(n) { this.score += n; this.ping(1); }
  tick(dt, inp) { this.t += dt; const i = inp || this.auto(); if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0 || (i.p && i.a && this.wait < .6)) { this.wait = 0; this.vy = -(200 + this.r() * 60); this.gate = 24 + this.r() * 50; this.ping(2); } } const n = Math.max(1, Math.ceil(dt * 300)), h = dt / n; for (let s = 0; s < n; s++) this.sub(h, i); for (const b of this.bl) b.h = Math.max(0, b.h - dt * 5); if (!this.fl.length && i.l - i.r) this.vx += (i.r - i.l) * 30 * dt; }
  sub(h, i) {
    for (const f of this.fl) { const up = f.s > 0 ? i.l : i.r, o = f.a; f.a = clamp(f.a + (up ? 11 : -7) * h, 0, 1); f.v = (f.a - o) / h; if (up && o === 0) this.ping(2); } if (this.wait > 0) return; const R = 2.1; this.vy += 92 * h; const sp = Math.hypot(this.vx, this.vy); if (sp > 300) { this.vx *= 300 / sp; this.vy *= 300 / sp; } this.x += this.vx * h; this.y += this.vy * h;
    const seg = (x0, y0, x1, y1, r, e, sv) => { const dx = x1 - x0, dy = y1 - y0, u = clamp(((this.x - x0) * dx + (this.y - y0) * dy) / (dx * dx + dy * dy), 0, 1), px = x0 + dx * u, py = y0 + dy * u, nx = this.x - px, ny = this.y - py, d = Math.hypot(nx, ny); if (d < r && d > 1e-6) { const X = nx / d, Y = ny / d; this.x = px + X * r; this.y = py + Y * r; const w = sv ? sv(px, py) : [0, 0], vn = (this.vx - w[0]) * X + (this.vy - w[1]) * Y; if (vn < 0) { this.vx -= (1 + e) * vn * X; this.vy -= (1 + e) * vn * Y; } return 1; } return 0; };
    for (const w of this.walls()) { const sl = (w[0] === 12 && w[3] === 178) || (w[0] === 84 && w[3] === 178); if (w[0] === 91 && w[2] === 91 && this.y < 66) { /* open top of the launch lane */ } if (seg(w[0], w[1], w[2], w[3], R, sl ? 1.25 : .45) && sl && Math.hypot(this.vx, this.vy) > 30) this.score += 10; }
    if (this.x > 91 && this.y < 70 && this.vy < 0 && this.y < 46) this.vx -= 420 * h;
    if (this.gate && this.x < this.gate && this.y < 40) { this.vx *= .12; this.vy = Math.abs(this.vy) * .3 + 8; this.gate = 0; } // the gate at the top drops the ball among the bumpers
    for (const f of this.fl) { const A = f.s > 0 ? .5 - f.a * 1.02 : Math.PI - .5 + f.a * 1.02, ex = f.x + Math.cos(A) * f.l, ey = f.y + Math.sin(A) * f.l, w = -f.s * f.v * 1.02; seg(f.x, f.y, ex, ey, R + 1.7, .3, (px, py) => [-(py - f.y) * w, (px - f.x) * w]); }
    for (const b of this.bl) { const dx = this.x - b.x, dy = this.y - b.y, d = Math.hypot(dx, dy); if (d < 8.6 && d > 1e-6) { this.x = b.x + dx / d * 8.6; this.y = b.y + dy / d * 8.6; const v = 105 + this.r() * 25; this.vx = dx / d * v; this.vy = dy / d * v; if (b.h <= 0) this.add(100); b.h = 1; } }
    for (const d of this.dt) if (d.on && Math.abs(this.x - d.x) < R + d.w && Math.abs(this.y - d.y) < d.h / 2 + 1) { d.on = 0; this.vx = (this.x > d.x ? 1 : -1) * Math.max(30, Math.abs(this.vx) * .8); this.add(500); } if (this.dt.length && !this.dt.some(d => d.on)) { if (!this.back) { this.back = 1.6; if (this.dt.length > 2) this.add(5000); } else if ((this.back -= h) <= 0) { this.back = 0; for (const d of this.dt) d.on = 1; } }
    for (const l of this.ln) if (Math.hypot(this.x - l.x, this.y - l.y) < 4) { if (!l.on) { l.on = 1; this.add(250); } } if (this.ln.every(l => l.on)) { for (const l of this.ln) l.on = 0; this.add(2500); }
    if (this.plan.R && this.y > 100 && this.y < 104 && this.vy < -95) for (let k = 0; k < this.plan.R; k++) { const x = k ? 70 : 22; if (Math.abs(this.x - x) < 5) { this.x = k ? 20 : 78; this.y = 34; this.vy = 20; this.vx = k ? 20 : -20; this.add(1000); } }
    this.stuck = Math.hypot(this.vx, this.vy) < 4 ? this.stuck + h : 0; if (this.stuck > 1.2) { this.vx = (this.r() - .5) * 60; this.vy = -70; this.stuck = 0; } if (this.x > 91.5 && this.y > 190 && this.wait <= 0 && this.vy >= 0) { this.serve(); this.wait = .5; }
    if (this.y > 216) { this.ping(0); this.ball_++; if (this.ball_ > 3) { this.ball_ = 1; this.last = this.score; this.score = 0; } this.serve(); }
  }
  paint() { const { g, k, W, H } = this, [a, b] = this.p.cols; g.drawImage(this.base, 0, 0); const ci = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x * k, y * k, r * k, 0, 7); g.fill(); };
    for (const l of this.ln) ci(l.x, l.y, 2.6, l.on ? '#fff6b0' : 'rgba(0,0,0,.45)'); for (const d of this.dt) { g.fillStyle = d.on ? '#fff' : 'rgba(0,0,0,.4)'; g.fillRect((d.x - d.w) * k, (d.y - d.h / 2 + .5) * k, d.w * 2 * k, (d.h - 1) * k); if (d.on) { g.fillStyle = '#d8281e'; g.fillRect((d.x - d.w * .4) * k, (d.y - 1) * k, d.w * .8 * k, 2 * k); } }
    for (const q of this.bl) { ci(q.x, q.y, 7.6, 'rgba(0,0,0,.35)'); ci(q.x, q.y, 6.8, q.h > 0 ? '#fffbe0' : '#f4efe2'); ci(q.x, q.y, 5.2, b); ci(q.x, q.y, 2.4, q.h > 0 ? '#fff' : a); }
    g.lineCap = 'round'; for (const f of this.fl) { const A = f.s > 0 ? .5 - f.a * 1.02 : Math.PI - .5 + f.a * 1.02; for (const [w, c] of [[17, '#c8281e'], [10, '#fff8ee']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(f.x * k, f.y * k); g.lineTo((f.x + Math.cos(A) * f.l) * k, (f.y + Math.sin(A) * f.l) * k); g.stroke(); } }
    ci(this.x + .5, this.y + .7, 2.3, 'rgba(0,0,0,.4)'); ci(this.x, this.y, 2.2, '#c9ced6'); ci(this.x - .6, this.y - .7, .8, '#fff'); g.fillStyle = 'rgba(0,0,0,.82)'; g.fillRect(8 * k, 203 * k, 82 * k, 14 * k); g.fillStyle = '#ffa53a'; g.font = '800 38px Archivo, Arial, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(String(this.score).padStart(6, '0'), 12 * k, 210.4 * k); g.textAlign = 'right'; g.fillText('Ball ' + this.ball_, 87 * k, 210.4 * k); this.tex.needsUpdate = true; }
  dispose() { this.tex.dispose(); }
}
Pinball.help = 'Left and right arrows work the flippers, Space launches the ball';
/* loose shapes for a theme. never a copy of a real machine's art */
function pinMotif(q, m, x, y, s, r) { const star = (X, Y, R, n = 5, k = .42) => { q.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI - Math.PI / 2, l = i % 2 ? R * k : R; q.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l); } q.fill(); };
  if (m === 'carnival') { for (let i = 0; i < 12; i++) { q.beginPath(); q.moveTo(x, y); q.arc(x, y, s * 1.5, i / 6 * Math.PI, (i + .5) / 6 * Math.PI); q.fill(); } } else if (m === 'space') { for (let i = 0; i < 70; i++) { q.beginPath(); q.arc(x + (r() - .5) * s * 2.4, y + (r() - .5) * s * 3.6, 1 + r() * 3, 0, 7); q.fill(); } q.beginPath(); q.arc(x, y, s * .6, 0, 7); q.fill(); q.lineWidth = s * .08; q.beginPath(); q.ellipse(x, y, s * 1.05, s * .3, -.4, 0, 7); q.stroke(); } else if (m === 'star') { star(x, y, s * 1.1); star(x - s * .7, y - s * 1.2, s * .3); star(x + s * .7, y + s * 1.1, s * .3); } else if (m === 'fire') { for (let i = 0; i < 9; i++) { const X = x + (i - 4) * s * .26, h = s * (1 + r() * .9); q.beginPath(); q.moveTo(X - s * .2, y + s); q.quadraticCurveTo(X - s * .22, y, X + (r() - .5) * s * .2, y + s - h * 1.2); q.quadraticCurveTo(X + s * .24, y, X + s * .2, y + s); q.fill(); } } else if (m === 'race') { for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) if ((i + j) % 2) q.fillRect(x - s + i * s / 3, y - s * 1.3 + j * s / 3, s / 3, s / 3); } else if (m === 'castle') { for (const [X, h] of [[-.8, 1.2], [0, 1.8], [.8, 1.2]]) { q.fillRect(x + (X - .25) * s, y + s - h * s, s * .5, h * s); for (let i = 0; i < 3; i++) q.fillRect(x + (X - .25 + i * .2) * s, y + s - h * s - s * .13, s * .1, s * .14); } } else if (m === 'horror') { q.beginPath(); q.arc(x + s * .3, y - s * .5, s * .55, 0, 7); q.fill(); for (let i = 0; i < 4; i++) { const X = x + (r() - .5) * s * 1.6, Y = y + (r() - .3) * s * 1.6, w = s * .34; q.beginPath(); q.moveTo(X, Y); q.quadraticCurveTo(X - w * .5, Y - w * .7, X - w, Y); q.quadraticCurveTo(X - w * .6, Y - w * .1, X, Y + w * .4); q.quadraticCurveTo(X + w * .6, Y - w * .1, X + w, Y); q.quadraticCurveTo(X + w * .5, Y - w * .7, X, Y); q.fill(); } } else { for (let i = 0; i < 5; i++) { q.save(); q.translate(x + (i - 2) * s * .42, y + Math.abs(i - 2) * s * .14); q.rotate((i - 2) * .24); q.beginPath(); q.roundRect(-s * .25, -s * .4, s * .5, s * .8, s * .06); q.fill(); q.restore(); } } }

const GAMES = { tennis: Tennis, bricks: Bricks, shooter: Shooter, tanks: Tanks, cards: Cards, vector: Vector, lcd: Lcd, snake: Snake, runner: Runner, space: Space, road: Road, shapes: Shapes, targets: Targets, maze: Maze, glide: Glide, pinball: Pinball };
const makeGame = (kind, look, seed, shape, fine) => new GAMES[kind](look, seed, shape, fine);
