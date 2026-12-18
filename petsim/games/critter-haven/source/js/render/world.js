/* Procedural textures, props, environments (garden, clinic, parade stage) and time of day lighting. */
(function (PS) {
  'use strict';
  const G = PS.G, Node = PS.Node, V = PS.V3;

  // ---------------- textures ----------------
  const Tex = {};
  function canvas(n) { const c = document.createElement('canvas'); c.width = c.height = n; return c; }
  function noiseFill(ctx, n, fn) {
    const img = ctx.createImageData(n, n); const d = img.data;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = fn(x, y); const i = (y * n + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
    ctx.putImageData(img, 0, 0);
  }
  // tileable value noise
  function tileNoise(n, cells, seed) {
    const r = PS.rng(seed); const g = []; for (let i = 0; i < cells * cells; i++) g.push(r());
    return (x, y) => { const fx = x / n * cells, fy = y / n * cells; const ix = Math.floor(fx), iy = Math.floor(fy); const tx = PS.smooth(fx - ix), ty = PS.smooth(fy - iy);
      const v = (a, b) => g[((b % cells + cells) % cells) * cells + ((a % cells + cells) % cells)];
      return PS.lerp(PS.lerp(v(ix, iy), v(ix + 1, iy), tx), PS.lerp(v(ix, iy + 1), v(ix + 1, iy + 1), tx), ty); };
  }
  Tex.get = function (name) {
    if (Tex[name + '_c']) return Tex[name + '_c'];
    const n = 256; const c = canvas(n); const ctx = c.getContext('2d');
    if (name === 'grass') {
      const a = tileNoise(n, 8, 1), b = tileNoise(n, 32, 2), d = tileNoise(n, 64, 3);
      noiseFill(ctx, n, (x, y) => { const v = a(x, y) * 0.5 + b(x, y) * 0.3 + d(x, y) * 0.2; return [50 + v * 50, 85 + v * 70, 25 + v * 25]; });
    } else if (name === 'dirt') {
      const a = tileNoise(n, 8, 4), b = tileNoise(n, 48, 5);
      noiseFill(ctx, n, (x, y) => { const v = a(x, y) * 0.6 + b(x, y) * 0.4; return [95 + v * 60, 70 + v * 45, 45 + v * 30]; });
    } else if (name === 'wood') {
      const a = tileNoise(n, 4, 6), b = tileNoise(n, 64, 7);
      noiseFill(ctx, n, (x, y) => { const pl = Math.floor(y / 32); const g = Math.sin((x * 0.05 + a(x, y) * 6 + pl * 3)) * 0.5 + 0.5; const edge = (y % 32) < 2 ? 0.55 : 1; const v = (0.65 + g * 0.25 + b(x, y) * 0.15) * edge; return [150 * v, 100 * v, 62 * v]; });
    } else if (name === 'brick') {
      const b = tileNoise(n, 64, 8), a = tileNoise(n, 16, 9);
      noiseFill(ctx, n, (x, y) => { const row = Math.floor(y / 21.33); const off = (row % 2) * 32; const mx = (x + off) % 64, my = y % 21.33; const mortar = mx < 3 || my < 2.5; const v = 0.8 + b(x, y) * 0.25 + a(x, y) * 0.15;
        return mortar ? [175 * v, 170 * v, 160 * v] : [150 * v, 70 * v, 50 * v]; });
    } else if (name === 'tile') {
      const b = tileNoise(n, 32, 10);
      noiseFill(ctx, n, (x, y) => { const g = (x % 64) < 2 || (y % 64) < 2; const v = 0.92 + b(x, y) * 0.08; return g ? [150, 150, 150] : [228 * v, 230 * v, 232 * v]; });
    } else if (name === 'stone') {
      const a = tileNoise(n, 8, 11), b = tileNoise(n, 64, 12);
      noiseFill(ctx, n, (x, y) => { const g = (x % 128) < 3 || (y % 128) < 3; const v = 0.75 + a(x, y) * 0.2 + b(x, y) * 0.15; return g ? [90, 90, 85] : [170 * v, 165 * v, 155 * v]; });
    } else if (name === 'fabric') {
      const b = tileNoise(n, 64, 13);
      noiseFill(ctx, n, (x, y) => { const w = ((x % 4) < 2) !== ((y % 4) < 2) ? 0.92 : 1; const v = w * (0.9 + b(x, y) * 0.1); return [255 * v, 255 * v, 255 * v]; });
    } else if (name === 'sand') {
      const b = tileNoise(n, 64, 14), a = tileNoise(n, 8, 15);
      noiseFill(ctx, n, (x, y) => { const v = 0.85 + b(x, y) * 0.1 + a(x, y) * 0.08; return [225 * v, 205 * v, 165 * v]; });
    } else if (name === 'bark') {
      const a = tileNoise(n, 16, 16), b = tileNoise(n, 64, 17);
      noiseFill(ctx, n, (x, y) => { const s = Math.abs(Math.sin(x * 0.15 + a(x, y) * 5)); const v = 0.5 + s * 0.3 + b(x, y) * 0.2; return [95 * v, 72 * v, 52 * v]; });
    }
    Tex[name + '_c'] = c; return c;
  };

  // ---------------- helpers ----------------
  class Builder {
    constructor(R) { this.R = R; this.cache = {}; }
    mesh(key, fn) { if (!this.cache[key]) this.cache[key] = this.R.createMesh(fn()); return this.cache[key]; }
    node(parent, meshKey, fn, mat, pos, rot, scl) { const n = new Node(meshKey, this.mesh(meshKey, fn), mat); if (pos) n.pos = pos; if (rot) n.rot = rot; if (scl) n.scl = scl; if (parent) parent.add(n); return n; }
    mat(color, rough, extra) { return Object.assign({ type: 'std', color: PS.col(color), rough: rough ?? 0.6 }, extra || {}); }
  }

  // ---------------- props ----------------
  function bowl(B, parent, pos, color, content) {
    const g = B.node(parent, 'bowl', () => G.lathe([[0.07, 0], [0.085, 0.005], [0.1, 0.045], [0.092, 0.048], [0.078, 0.012], [0.0001, 0.012]], 28), B.mat(color, 0.25, { metal: 0.0, doubleSided: true }), pos);
    const fill = B.node(g, 'bowlFill', () => G.cylinder(0.08, 0.085, 0.02, 24), content === 'water' ? B.mat('#5a9ad0', 0.05, { alpha: 0.6 }) : B.mat('#8a5a32', 0.8), [0, 0.012, 0]);
    g.userData.fill = fill; fill.castShadow = false; return g;
  }
  function bed(B, parent, pos, color) {
    const n = B.node(parent, 'bedBase', () => { const g = G.loft(Array.from({ length: 9 }, (_, i) => { const t = i / 8; const a = t * Math.PI; return { c: [0, 0.06 + Math.sin(a) * 0.05, 0], rx: 0.42 + Math.cos(a) * 0.08, ry: 0.32 + Math.cos(a) * 0.08 }; }), 36, { up: [0, 0, 1] }); return g; }, B.mat(color, 0.9, { tex: Tex.get('fabric'), uvScale: [8, 8], sheen: 0.4 }), pos);
    B.node(n, 'bedCushion', () => G.ellipsoid([0, 0, 0], 0.36, 0.26, 0.05, 28, 8), B.mat('#f2e8d8', 0.9, { tex: Tex.get('fabric'), uvScale: [10, 10], sheen: 0.5 }), [0, 0.05, 0], [Math.PI / 2, 0, 0]);
    return n;
  }
  function ball(B, parent, pos, color, r) { return B.node(parent, 'ball', () => G.sphere(1, 20), B.mat(color, 0.4), pos, null, [r || 0.035, r || 0.035, r || 0.035]); }
  function tree(B, parent, pos, s, seed) {
    const root = new Node('tree'); root.pos = pos; root.scl = [s, s, s]; root.rot = [0, seed, 0]; parent.add(root);
    B.node(root, 'trunk', () => G.capsule([[0, -0.2, 0], [0.05, 1.2, 0.02], [-0.05, 2.4, 0.05], [0.02, 3.2, 0]], [[0.28, 0.28], [0.2, 0.2], [0.16, 0.16], [0.1, 0.1]], 14, 2, { sub: 3, up: [0, 0, 1] }), B.mat('#6a5038', 0.9, { tex: Tex.get('bark'), uvScale: [2, 1] }));
    const foliage = B.mat('#3e6a2a', 0.8, { sheen: 0.3, wrap: 0.5 });
    const r = PS.rng(seed * 100 | 0);
    for (let i = 0; i < 7; i++) {
      const a = r() * Math.PI * 2, d = r() * 0.9;
      B.node(root, 'leaf' + (i % 3), () => G.icosphere(1, 2, 0.25, i + 3), Object.assign({}, foliage, { color: PS.col(['#3e6a2a', '#4a7a30', '#355e24'][i % 3]) }), [Math.cos(a) * d, 2.6 + r() * 1.4, Math.sin(a) * d], [r(), r(), 0], [1 + r() * 0.6, 0.8 + r() * 0.4, 1 + r() * 0.6]);
    }
    return root;
  }
  function bush(B, parent, pos, s) {
    const n = B.node(parent, 'bush', () => G.icosphere(1, 2, 0.3, 21), B.mat('#3f6e2c', 0.85, { sheen: 0.3, wrap: 0.5 }), pos, [0, s * 3, 0], [s * 1.2, s * 0.8, s]);
    const r = PS.rng(s * 1000 | 0);
    for (let i = 0; i < 6; i++) B.node(n, 'flower', () => G.sphere(1, 8), B.mat(['#e8506a', '#f2d23a', '#f2f2f2', '#b05ad8'][i % 4], 0.6), [(r() - 0.5) * 1.6, 0.6 + r() * 0.3, (r() - 0.5) * 1.6], null, [0.06, 0.06, 0.06]);
    return n;
  }
  function fence(B, parent, a, b) {
    const d = V.sub(b, a); const len = V.len(d); const yaw = Math.atan2(d[0], d[2]); const n = Math.floor(len / 2);
    const wood = B.mat('#a88a68', 0.85, { tex: Tex.get('wood'), uvScale: [2, 2] });
    for (let i = 0; i <= n; i++) { const p = V.lerp(a, b, i / n); B.node(parent, 'post', () => G.box(0.12, 1.2, 0.12), wood, [p[0], 0.6, p[2]]); }
    for (const y of [0.4, 0.95]) { const mid = V.lerp(a, b, 0.5); B.node(parent, 'rail' + Math.round(len), () => G.box(0.06, 0.12, len), wood, [mid[0], y, mid[2]], [0, yaw, 0]); }
  }
  function house(B, parent) {
    const root = new Node('house'); root.pos = [0, 0, -9]; parent.add(root);
    B.node(root, 'hwall', () => G.box(16, 5, 0.4), B.mat('#c8a890', 0.85, { tex: Tex.get('brick'), uvScale: [0.5, 0.5] }), [0, 2.5, 0]);
    B.node(root, 'hroof', () => G.box(17, 0.3, 4), B.mat('#5a4038', 0.7), [0, 5.2, -1.5], [0.25, 0, 0]);
    const glass = B.mat('#8ab0c8', 0.05, { metal: 0.2, emissive: [0, 0, 0] });
    root.userData.windows = [];
    for (const x of [-5, 5]) { const w = B.node(root, 'win', () => G.box(2.2, 1.6, 0.1), glass, [x, 2.8, 0.22]); root.userData.windows.push(w);
      B.node(root, 'winframe', () => G.merge([G.transform(G.box(2.4, 0.1, 0.12), [0, 0.85, 0]), G.transform(G.box(2.4, 0.1, 0.12), [0, -0.85, 0]), G.transform(G.box(0.1, 1.8, 0.12), [1.15, 0, 0]), G.transform(G.box(0.1, 1.8, 0.12), [-1.15, 0, 0]), G.box(0.06, 1.7, 0.12)]), B.mat('#f2f0ea', 0.5), [x, 2.8, 0.26]); }
    B.node(root, 'door', () => G.box(1.4, 2.5, 0.1), B.mat('#7a4a2a', 0.6, { tex: Tex.get('wood'), uvScale: [1, 1] }), [0, 1.25, 0.24]);
    B.node(root, 'patio', () => G.box(16, 0.06, 4), B.mat('#c8c0b0', 0.8, { tex: Tex.get('stone'), uvScale: [0.6, 0.6] }), [0, 0.03, 2.2]);
    return root;
  }
  function aquarium(B, parent, pos) {
    const root = new Node('aquarium'); root.pos = pos; parent.add(root);
    const W = 2.0, D = 0.8, Hh = 0.8, base = 0.75;
    B.node(root, 'aqStand', () => G.box(W + 0.1, base, D + 0.1), B.mat('#3a2a22', 0.5, { tex: Tex.get('wood'), uvScale: [1, 1] }), [0, base / 2, 0]);
    B.node(root, 'aqSand', () => G.box(W - 0.02, 0.06, D - 0.02), B.mat('#d8c8a0', 0.9, { tex: Tex.get('sand'), uvScale: [2, 2] }), [0, base + 0.03, 0]);
    const plantM = B.mat('#2f8a3a', 0.6, { sheen: 0.4 });
    const r = PS.rng(99);
    for (let i = 0; i < 9; i++) { const x = (r() - 0.5) * (W - 0.3), z = -D * 0.25 + (r() - 0.5) * 0.3; const h = 0.25 + r() * 0.4;
      B.node(root, 'plant' + (i % 3), () => G.capsule([[0, 0, 0], [0.03, 0.2, 0], [-0.03, 0.4, 0.02], [0, 0.55, 0]], [[0.03, 0.008], [0.04, 0.008], [0.035, 0.006], [0.01, 0.004]], 6, 1, { sub: 3, up: [0, 0, 1] }), plantM, [x, base + 0.05, z], [0, r() * 6, 0], [1, h / 0.55, 1]); }
    for (let i = 0; i < 3; i++) B.node(root, 'aqRock', () => G.icosphere(1, 1, 0.3, 5), B.mat('#7a7468', 0.8), [(r() - 0.5) * W * 0.7, base + 0.07, (r() - 0.3) * D * 0.4], [r(), r(), r()], [0.12, 0.07, 0.1]);
    const water = B.node(root, 'aqWater', () => G.box(W - 0.03, Hh - 0.08, D - 0.03), B.mat('#3a8ac0', 0.05, { alpha: 0.18 }), [0, base + (Hh - 0.08) / 2 + 0.01, 0]); water.castShadow = false;
    const glass = B.node(root, 'aqGlass', () => G.box(W, Hh, D), B.mat('#cfe8f0', 0.02, { alpha: 0.08, metal: 0.1 }), [0, base + Hh / 2, 0]); glass.castShadow = false;
    B.node(root, 'aqLid', () => G.box(W + 0.02, 0.04, D + 0.02), B.mat('#222', 0.4), [0, base + Hh + 0.02, 0]);
    root.userData.tank = { min: [pos[0] - W / 2 + 0.1, base + 0.15, pos[2] - D / 2 + 0.1], max: [pos[0] + W / 2 - 0.1, base + Hh - 0.12, pos[2] + D / 2 - 0.1] };
    root.userData.water = water;
    return root;
  }
  // special-need stations
  function station(B, parent, id, pos) {
    const root = new Node('station_' + id); root.pos = pos; parent.add(root);
    const wood = B.mat('#a07a52', 0.7, { tex: Tex.get('wood'), uvScale: [1, 1] });
    const rope = B.mat('#c8b080', 0.95, { tex: Tex.get('fabric'), uvScale: [4, 12] });
    const carpet = B.mat('#7a8aa8', 0.95, { tex: Tex.get('fabric'), uvScale: [6, 6], sheen: 0.4 });
    switch (id) {
      case 'scratch':
        B.node(root, 'stBase', () => G.box(0.5, 0.05, 0.5), carpet, [0, 0.025, 0]);
        B.node(root, 'stPost', () => G.cylinder(0.06, 0.06, 0.8, 16), rope, [0, 0.05, 0]);
        B.node(root, 'stTop', () => G.box(0.42, 0.05, 0.42), carpet, [0, 0.87, 0]);
        ball(B, root, [0.2, 0.7, 0], '#e84a4a', 0.03); break;
      case 'exercise':
        for (const x of [-0.6, 0.6]) B.node(root, 'hpole', () => G.cylinder(0.025, 0.025, 0.7, 10), B.mat('#f2f2f2', 0.4), [x, 0, 0]);
        B.node(root, 'hbar', () => G.cylinder(0.02, 0.02, 1.2, 10), B.mat('#e84a2a', 0.4), [-0.6, 0.45, 0], [0, 0, -Math.PI / 2]); break;
      case 'forage': case 'explore':
        B.node(root, 'pbox', () => G.box(0.4, 0.25, 0.4), wood, [0, 0.125, 0]);
        for (let i = 0; i < 4; i++) B.node(root, 'phole', () => G.cylinder(0.05, 0.05, 0.01, 12), B.mat('#2a1a12', 0.9), [(i % 2 - 0.5) * 0.2, 0.25, (Math.floor(i / 2) - 0.5) * 0.2]);
        if (id === 'explore') { B.node(root, 'pbox2', () => G.box(0.3, 0.2, 0.5), B.mat('#c8a070', 0.9), [0.45, 0.1, 0.1]); } break;
      case 'tunnel':
        B.node(root, 'tunnel', () => { const g = G.loft(Array.from({ length: 12 }, (_, i) => ({ c: [Math.sin(i / 11 * Math.PI) * 0.3, 0.09, -0.6 + i / 11 * 1.2], rx: 0.09, ry: 0.09 })), 16); return g; }, B.mat('#3a8ad8', 0.5, { doubleSided: true })); break;
      case 'climb':
        B.node(root, 'cbranch', () => G.capsule([[0, 0, 0], [0.1, 0.6, 0.05], [-0.1, 1.2, 0], [0.4, 1.5, 0.1]], [[0.08, 0.08], [0.06, 0.06], [0.05, 0.05], [0.03, 0.03]], 10, 2, { sub: 3, up: [0, 0, 1] }), B.mat('#6a5038', 0.9, { tex: Tex.get('bark'), uvScale: [1, 1] }));
        B.node(root, 'cbranch2', () => G.capsule([[0, 0.8, 0], [-0.5, 1.0, 0.2]], [[0.04, 0.04], [0.025, 0.025]], 8, 2, { sub: 2 }), B.mat('#6a5038', 0.9)); break;
      case 'roam':
        B.node(root, 'hay', () => G.box(0.9, 0.45, 0.5), B.mat('#d8b860', 0.95, { tex: Tex.get('fabric'), uvScale: [6, 3] }), [0, 0.225, 0]);
        B.node(root, 'lick', () => G.cylinder(0.1, 0.1, 0.12, 14), B.mat('#e8dcd0', 0.8), [0.7, 0, 0]); break;
      case 'flight':
        B.node(root, 'pstand', () => G.cylinder(0.025, 0.025, 1.3, 10), wood, [0, 0, 0]);
        B.node(root, 'pbar', () => G.cylinder(0.018, 0.018, 0.7, 10), wood, [-0.35, 1.3, 0], [0, 0, -Math.PI / 2]);
        B.node(root, 'pbase', () => G.cylinder(0.25, 0.28, 0.05, 20), wood, [0, 0, 0]);
        root.userData.perch = [0, 1.32, 0]; break;
      case 'cache':
        B.node(root, 'log', () => G.cylinder(0.18, 0.18, 0.7, 16), B.mat('#6a5038', 0.9, { tex: Tex.get('bark'), uvScale: [2, 1] }), [-0.35, 0.18, 0], [0, 0, -Math.PI / 2]);
        for (let i = 0; i < 6; i++) B.node(root, 'nut', () => G.ellipsoid([0, 0, 0], 0.025, 0.02, 0.03, 10, 6), B.mat('#8a5a2a', 0.5), [0.45 + (i % 3) * 0.05, 0.02 + Math.floor(i / 3) * 0.03, (i % 2) * 0.05]); break;
      case 'wheel':
        B.node(root, 'wheel', () => { const g = G.loft(Array.from({ length: 2 }, (_, i) => ({ c: [0, 0, -0.04 + i * 0.08], rx: 0.11, ry: 0.11 })), 28); return g; }, B.mat('#e86ab0', 0.35, { doubleSided: true }), [0, 0.13, 0]);
        B.node(root, 'wstand', () => G.box(0.02, 0.15, 0.015), B.mat('#888', 0.4), [0, 0.075, -0.055]); break;
      case 'warmth':
        B.node(root, 'hrock', () => G.icosphere(1, 2, 0.25, 9), B.mat('#9a8a78', 0.8, { emissive: [0.12, 0.04, 0.0] }), [0, 0.05, 0], null, [0.3, 0.1, 0.22]);
        B.node(root, 'lpole', () => G.cylinder(0.015, 0.015, 0.9, 8), B.mat('#333', 0.4, { metal: 0.6 }), [0.35, 0, 0]);
        B.node(root, 'lamp', () => G.lathe([[0.001, 0], [0.09, 0.01], [0.07, 0.1], [0.02, 0.12]], 16), B.mat('#222', 0.3, { metal: 0.7, doubleSided: true }), [0.2, 0.78, 0], [Math.PI, 0, 0.4]);
        B.node(root, 'bulb', () => G.sphere(1, 10), B.mat('#ff9a40', 0.3, { emissive: [2.4, 0.8, 0.2] }), [0.18, 0.7, 0], null, [0.035, 0.035, 0.035]); break;
      case 'dust':
        B.node(root, 'dbath', () => G.lathe([[0.15, 0], [0.18, 0.01], [0.2, 0.14], [0.18, 0.14], [0.15, 0.02], [0.001, 0.02]], 24), B.mat('#c8d0d8', 0.2, { alpha: 0.7, doubleSided: true }));
        B.node(root, 'dsand', () => G.cylinder(0.16, 0.17, 0.04, 20), B.mat('#e8e2d8', 0.95, { tex: Tex.get('sand'), uvScale: [2, 2] }), [0, 0.02, 0]); break;
      case 'water': break;
      case 'jungle': {
        const pole = B.mat('#7a5a3a', 0.8, { tex: Tex.get('bark'), uvScale: [1, 2] });
        for (const [x, z] of [[-0.8, -0.5], [0.8, -0.5], [-0.8, 0.5], [0.8, 0.5]]) B.node(root, 'jpole', () => G.cylinder(0.06, 0.06, 2.2, 10), pole, [x, 0, z]);
        B.node(root, 'jdeck', () => G.box(1.8, 0.06, 1.2), wood, [0, 1.5, 0]);
        B.node(root, 'jbar', () => G.cylinder(0.035, 0.035, 1.7, 10), pole, [-0.85, 2.15, 0], [0, 0, -Math.PI / 2]);
        for (let i = 0; i < 3; i++) B.node(root, 'jrope', () => G.capsule([[0, 0, 0], [0.02, -0.5, 0.01], [0, -1.0, 0]], [[0.018, 0.018], [0.018, 0.018], [0.018, 0.018]], 6, 1, { sub: 3 }), rope, [-0.5 + i * 0.5, 2.15, 0]);
        B.node(root, 'jtire', () => { const g = G.loft(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return { c: [Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0], rx: 0.07, ry: 0.07 }; }), 10); return g; }, B.mat('#1a1a1a', 0.7), [0.6, 0.9, 0.3]);
        root.userData.perch = [0, 1.55, 0]; break; }
      case 'digbox':
        B.node(root, 'dbox', () => G.merge([G.transform(G.box(0.9, 0.2, 0.05), [0, 0.1, 0.32]), G.transform(G.box(0.9, 0.2, 0.05), [0, 0.1, -0.32]), G.transform(G.box(0.05, 0.2, 0.7), [0.43, 0.1, 0]), G.transform(G.box(0.05, 0.2, 0.7), [-0.43, 0.1, 0])]), wood);
        B.node(root, 'dsoil', () => G.box(0.82, 0.12, 0.62), B.mat('#7a5a3a', 0.95, { tex: Tex.get('dirt'), uvScale: [2, 2] }), [0, 0.07, 0]); break;
      case 'hidey':
        B.node(root, 'hbody', () => G.box(0.32, 0.2, 0.26), wood, [0, 0.1, 0]);
        B.node(root, 'hroof', () => G.merge([G.transform(G.box(0.24, 0.02, 0.32), [-0.09, 0.25, 0], [0, 0, 0.6]), G.transform(G.box(0.24, 0.02, 0.32), [0.09, 0.25, 0], [0, 0, -0.6])]), B.mat('#5a3a2a', 0.7));
        B.node(root, 'hdoor', () => G.box(0.12, 0.12, 0.01), B.mat('#1a120e', 0.9), [0, 0.07, 0.131]); break;
      case 'pond': {
        B.node(root, 'ptub', () => G.lathe([[0.75, 0], [0.8, 0.02], [0.85, 0.22], [0.8, 0.24], [0.74, 0.04], [0.001, 0.04]], 32), B.mat('#7a8a8a', 0.6, { doubleSided: true }));
        const w = B.node(root, 'pwater', () => G.cylinder(0.76, 0.76, 0.01, 32), B.mat('#3a8ac0', 0.04, { alpha: 0.42 }), [0, 0.18, 0]); w.castShadow = false;
        B.node(root, 'prock', () => G.icosphere(1, 1, 0.3, 4), B.mat('#8a8478', 0.85), [0.75, 0.1, 0.4], null, [0.2, 0.15, 0.18]); break; }
    }
    return root;
  }

  // ---------------- time of day ----------------
  function envAt(hour, indoor) {
    const t = ((hour % 24) + 24) % 24;
    const sunAng = (t - 6) / 12 * Math.PI; // 0 at 6am, PI at 6pm
    const elev = Math.sin(sunAng);
    const day = PS.clamp(elev * 3 + 0.2, 0, 1);
    let sunDir = V.norm([Math.cos(sunAng) * 0.8, Math.max(elev, 0.08), 0.45]);
    const dusk = PS.clamp(1 - Math.abs(elev) * 4, 0, 1) * (elev > -0.2 ? 1 : 0);
    const sunCol = V.add(V.scale([3.2, 2.95, 2.6], day * (1 - dusk * 0.45)), V.scale([3.0, 1.35, 0.5], dusk * day));
    const night = 1 - day;
    const moon = [0.35, 0.42, 0.6];
    const env = {
      sunDir: elev > 0.02 ? sunDir : V.norm([-0.4, 0.7, 0.3]),
      sunCol: elev > 0.02 ? sunCol : moon,
      skyCol: V.add(V.scale([0.32, 0.42, 0.6], day), V.scale([0.03, 0.04, 0.08], night)),
      groundCol: V.add(V.scale([0.16, 0.14, 0.1], day), V.scale([0.02, 0.02, 0.03], night)),
      skyTop: V.add(V.scale([0.18, 0.38, 0.85], day), V.scale([0.005, 0.01, 0.03], night)),
      horizon: V.add(V.add(V.scale([0.65, 0.75, 0.9], day * (1 - dusk)), V.scale([1.2, 0.55, 0.3], dusk * Math.max(day, 0.3))), V.scale([0.02, 0.03, 0.06], night)),
      exposure: 1.0 + night * 0.6, night: night, time: 0, hour: t, day
    };
    env.fogCol = env.horizon.slice(); env.fogDensity = 0.0075;
    if (indoor) { env.sunDir = V.norm([0.25, 1, 0.45]); env.sunCol = [1.35, 1.3, 1.22]; env.skyCol = [0.26, 0.27, 0.29]; env.groundCol = [0.12, 0.11, 0.1]; env.fogDensity = 0; env.exposure = 0.95; env.night = 0; env.skyTop = [0.4, 0.5, 0.6]; env.horizon = [0.6, 0.62, 0.65]; }
    return env;
  }

  // ---------------- garden world ----------------
  class Garden {
    constructor(R) {
      this.R = R; this.B = new Builder(R); const B = this.B;
      this.root = new Node('world');
      const ground = B.node(this.root, 'ground', () => G.plane(140, 140, 1, 1), B.mat('#ffffff', 0.95, { tex: Tex.get('grass'), uvScale: [0.35, 0.35] }));
      ground.castShadow = false; ground.mesh.noCull = true;
      house(B, this.root); this.house = this.root.children[this.root.children.length - 1];
      fence(B, this.root, [-14, 0, -7], [-14, 0, 14]); fence(B, this.root, [14, 0, -7], [14, 0, 14]); fence(B, this.root, [-14, 0, 14], [14, 0, 14]);
      tree(B, this.root, [-9, 0, 8], 1.3, 1.3); tree(B, this.root, [10, 0, 6], 1.1, 2.1); tree(B, this.root, [-18, 0, -2], 1.6, 0.7); tree(B, this.root, [20, 0, 12], 1.5, 3.3); tree(B, this.root, [-4, 0, 22], 1.7, 5.1); tree(B, this.root, [12, 0, -14], 1.8, 4.2);
      bush(B, this.root, [-12, 0.3, -5.5], 0.7); bush(B, this.root, [12, 0.3, -5.5], 0.8); bush(B, this.root, [-12.5, 0.3, 12], 0.9); bush(B, this.root, [6, 0.3, 12.8], 0.7);
      for (let i = 0; i < 8; i++) { const r = PS.rng(500 + i); B.node(this.root, 'rock', () => G.icosphere(1, 1, 0.35, 3), B.mat('#8a8478', 0.85), [(r() - 0.5) * 26, 0.05, (r() - 0.2) * 20], [r() * 3, r() * 3, 0], [0.25 + r() * 0.3, 0.15 + r() * 0.15, 0.25 + r() * 0.3]); }
      this.aquarium = aquarium(B, this.root, [-5, 0, -7.4]);
      this.care = new Node('care'); this.root.add(this.care);
      this.foodBowl = bowl(B, this.care, [1.0, 0.06, -6.2], '#d84a4a', 'food');
      this.waterBowl = bowl(B, this.care, [1.4, 0.06, -6.2], '#3a7ad8', 'water');
      this.bed = bed(B, this.care, [-1.4, 0.06, -6.0], '#5a6ab8');
      this.toy = ball(B, this.care, [2.5, 0.035, -3], '#e8c83a');
      this.stations = {};
      this.grassNode = new Node('grass', this.R.createMesh(G.blade()), { type: 'grass' }); this.grassNode.mesh.noCull = true;
      this.bounds = { min: [-13.5, -6.5], max: [13.5, 13.5] };
      // porch lamp
      B.node(this.root, 'lampPost', () => G.cylinder(0.04, 0.05, 2.2, 10), B.mat('#2a2a2a', 0.4, { metal: 0.6 }), [3.2, 0, -6.6]);
      this.lampBulb = B.node(this.root, 'lampBulb', () => G.sphere(1, 12), B.mat('#fff2c8', 0.3, { emissive: [0, 0, 0] }), [3.2, 2.3, -6.6], null, [0.12, 0.16, 0.12]);
      // ambient life
      this.fireflies = []; this.butterflies = []; this.bubbles = [];
      const ffMat = B.mat('#000000', 1, { emissive: [2.2, 2.6, 0.6] });
      for (let i = 0; i < 18; i++) { const n = B.node(this.root, 'firefly', () => G.sphere(1, 6), ffMat, [0, 0, 0], null, [0.025, 0.025, 0.025]); n.castShadow = false; n.userData.seed = i * 1.7; this.fireflies.push(n); }
      const bcols = ['#f2a03a', '#6fb6ff', '#f2f2f2', '#e86ab0', '#f2d23a'];
      for (let i = 0; i < 7; i++) { const b = new Node('butterfly'); this.root.add(b); b.userData.seed = i * 2.3;
        const m = B.mat(bcols[i % bcols.length], 0.6, { doubleSided: true });
        for (const sg of [-1, 1]) { const w = B.node(b, 'bwing', () => G.transform(G.shape([[0, 0], [0.05, 0.035], [0.065, 0], [0.045, -0.03]]), [0, 0, 0], [-Math.PI / 2, 0, 0]), m); w.userData.sg = sg; w.scl = [sg, 1, 1]; w.castShadow = false; }
        this.butterflies.push(b); }
      const bubMat = B.mat('#e8f6ff', 0.05, { alpha: 0.45 });
      const t = this.aquarium.userData.tank;
      for (let i = 0; i < 16; i++) { const n = B.node(this.root, 'bubble', () => G.sphere(1, 8), bubMat, [PS.lerp(t.min[0], t.max[0], 0.15 + (i % 3) * 0.02), t.min[1] + Math.random() * 0.6, t.min[2] + 0.12 + (i % 2) * 0.03], null, [0.008, 0.008, 0.008]); n.castShadow = false; n.userData.speed = 0.12 + Math.random() * 0.12; this.bubbles.push(n); }
    }
    animate(dt, env, time) {
      const night = env.night > 0.5;
      this.lampBulb.mat.emissive = night ? [3.2, 2.6, 1.6] : [0, 0, 0];
      for (const f of this.fireflies) { f.visible = night; if (!night) continue; const s = f.userData.seed; f.pos = [Math.sin(time * 0.3 + s) * 6 + Math.sin(s * 3) * 4, 0.4 + Math.sin(time * 0.7 + s * 2) * 0.3 + (s % 1), Math.cos(time * 0.25 + s * 1.3) * 5 + 2]; const blink = Math.max(0, Math.sin(time * 2 + s * 5)); f.scl = [0.025 * blink + 0.002, 0.025 * blink + 0.002, 0.025 * blink + 0.002]; }
      for (const b of this.butterflies) { b.visible = !night && env.day > 0.6; if (!b.visible) continue; const s = b.userData.seed;
        b.pos = [Math.sin(time * 0.17 + s) * 9, 0.6 + Math.sin(time * 1.3 + s) * 0.35 + Math.sin(time * 0.4 + s) * 0.3, Math.cos(time * 0.13 + s * 1.7) * 7 + 3];
        b.rot[1] = time * 0.17 + s + Math.PI / 2; for (const w of b.children) w.rot[2] = w.userData.sg * (0.2 + Math.abs(Math.sin(time * 14 + s)) * 1.1); }
      const t = this.aquarium.userData.tank;
      for (const bb of this.bubbles) { bb.pos[1] += bb.userData.speed * dt; bb.pos[0] += Math.sin(time * 3 + bb.userData.speed * 50) * 0.002; if (bb.pos[1] > t.max[1] + 0.08) bb.pos[1] = t.min[1] - 0.05; }
    }
    station(id) {
      if (this.stations[id]) return this.stations[id];
      const spots = { jungle: [-6.5, 0, 1], digbox: [3.4, 0.06, -4.6], hidey: [-2.6, 0.06, -4.6], pond: [5.5, 0, -2.5], scratch: [3.2, 0, -5.8], exercise: [5, 0, 2], forage: [-3, 0, -5], explore: [-3, 0, -5], tunnel: [3, 0, 0], climb: [-7, 0, 4], roam: [6, 0, 7], flight: [4.2, 0, -5.4], cache: [-6, 0, 6], wheel: [2.4, 0.06, -5.8], warmth: [-2.8, 0.06, -5.6], dust: [2.6, 0.06, -6.4], water: [-5, 0, -7.4] };
      const n = station(this.B, this.care, id, spots[id] || [3, 0, 3]); this.stations[id] = n; return n;
    }
    update(env, hour) {
      for (const w of this.house.userData.windows) w.mat.emissive = env.night > 0.4 ? [1.6, 1.2, 0.6] : [0, 0, 0];
    }
  }

  // ---------------- vet clinic ----------------
  class Clinic {
    constructor(R) {
      this.R = R; this.B = new Builder(R); const B = this.B; this.root = new Node('clinic');
      B.node(this.root, 'cfloor', () => G.box(12, 0.1, 10), B.mat('#b8bcc0', 0.45, { tex: Tex.get('tile'), uvScale: [1, 1] }), [0, -0.05, 0]).mesh.noCull = true;
      const wall = B.mat('#a9bcc4', 0.9);
      B.node(this.root, 'cwallB', () => G.box(12, 4, 0.2), wall, [0, 2, -5]);
      B.node(this.root, 'cwallL', () => G.box(0.2, 4, 10), wall, [-6, 2, 0]);
      B.node(this.root, 'cwallR', () => G.box(0.2, 4, 10), wall, [6, 2, 0]);
      B.node(this.root, 'cceil', () => G.box(12, 0.2, 10), B.mat('#c8ccce', 0.9), [0, 4, 0]).castShadow = false;
      B.node(this.root, 'cstripe', () => G.box(12, 0.15, 0.05), B.mat('#3aa89a', 0.5), [0, 1.1, -4.88]);
      const steel = B.mat('#c8ccd0', 0.25, { metal: 0.85 });
      B.node(this.root, 'table', () => G.box(1.6, 0.06, 0.8), steel, [0, 0.85, 0]);
      for (const x of [-0.7, 0.7]) for (const z of [-0.3, 0.3]) B.node(this.root, 'tleg', () => G.cylinder(0.03, 0.03, 0.85, 10), steel, [x, 0, z]);
      B.node(this.root, 'cabinet', () => G.box(2.5, 1.0, 0.6), B.mat('#e8ecee', 0.5), [-3.5, 0.5, -4.6]);
      B.node(this.root, 'counter', () => G.box(2.6, 0.06, 0.66), B.mat('#3a4a52', 0.3), [-3.5, 1.03, -4.6]);
      for (let i = 0; i < 5; i++) B.node(this.root, 'bottle', () => G.lathe([[0.03, 0], [0.035, 0.01], [0.035, 0.12], [0.015, 0.15], [0.012, 0.18], [0.001, 0.18]], 12), B.mat(['#c84a3a', '#3a8ad8', '#e8c83a', '#4ab86a', '#f2f2f2'][i], 0.2), [-4.4 + i * 0.35, 1.06, -4.6]);
      B.node(this.root, 'monitor', () => G.box(0.8, 0.5, 0.05), B.mat('#111', 0.2, { emissive: [0.05, 0.25, 0.3] }), [3.5, 2.0, -4.85]);
      B.node(this.root, 'xray', () => G.box(1.0, 0.7, 0.04), B.mat('#d8e8f0', 0.2, { emissive: [0.6, 0.7, 0.8] }), [1.6, 2.2, -4.87]);
      B.node(this.root, 'lamp', () => G.lathe([[0.001, 0], [0.25, 0.02], [0.22, 0.12], [0.05, 0.16]], 20), B.mat('#ececec', 0.3, { doubleSided: true, emissive: [0.4, 0.4, 0.4] }), [0, 2.7, 0], [Math.PI, 0, 0]);
      B.node(this.root, 'scale', () => G.box(1.0, 0.06, 0.7), steel, [3, 0.03, 1.2]);
      B.node(this.root, 'stool', () => G.cylinder(0.2, 0.2, 0.5, 16), B.mat('#3a4a52', 0.4), [1.4, 0, 0.9]);
      bush(B, this.root, [5.2, 0.3, -4.2], 0.35);
    }
  }

  PS.Tex = Tex; PS.Builder = Builder; PS.envAt = envAt; PS.Garden = Garden; PS.Clinic = Clinic; PS.Props = { bowl, bed, ball, tree, bush, station };
})(window.PS);
