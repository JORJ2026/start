/* Procedural geometry builders. Geometry = {pos, normal, uv, index, [rest, part, fur, color]} plain arrays. */
(function (PS) {
  'use strict';
  const V = PS.V3;
  const G = {};

  // Loft a series of elliptical rings along a centerline. ring: {c:[x,y,z], rx, ry}
  G.loft = function (rings, radial, opts) {
    opts = opts || {};
    const R = Math.max(3, radial | 0); const n = rings.length;
    const pos = [], normal = [], uv = [], index = [];
    const T = [];
    for (let i = 0; i < n; i++) {
      const a = rings[Math.max(0, i - 1)].c, b = rings[Math.min(n - 1, i + 1)].c;
      let t = V.sub(b, a); if (V.len(t) < 1e-8) t = opts.dir || [0, 0, 1]; T.push(V.norm(t));
    }
    let refUp = opts.up || [0, 1, 0];
    if (Math.abs(V.dot(refUp, T[0])) > 0.95) refUp = Math.abs(T[0][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let side = V.norm(V.cross(refUp, T[0])); let up = V.cross(T[0], side);
    let s = 0; const twist = opts.twist || 0;
    const sArr = [0];
    for (let i = 1; i < n; i++) { s += V.dist(rings[i].c, rings[i - 1].c); sArr.push(s); }
    for (let i = 0; i < n; i++) {
      const r = rings[i];
      if (i > 0) { up = V.norm(V.sub(up, V.scale(T[i], V.dot(up, T[i])))); side = V.cross(up, T[i]); }
      const ip = Math.max(0, i - 1), inx = Math.min(n - 1, i + 1);
      const ds = (sArr[inx] - sArr[ip]) || 1e-6;
      const drx = (rings[inx].rx - rings[ip].rx) / ds, dry = (rings[inx].ry - rings[ip].ry) / ds;
      const perim = Math.PI * (3 * (r.rx + r.ry) - Math.sqrt((3 * r.rx + r.ry) * (r.rx + 3 * r.ry)));
      const ox = r.ox || 0;
      for (let j = 0; j <= R; j++) {
        const ang = (j / R) * Math.PI * 2 + twist;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const p = [r.c[0] + side[0] * ca * r.rx + up[0] * sa * r.ry, r.c[1] + side[1] * ca * r.rx + up[1] * sa * r.ry, r.c[2] + side[2] * ca * r.rx + up[2] * sa * r.ry];
        // flatten bottom if requested (for feet)
        if (r.flatBottom && sa < -0.2) { p[1] = r.c[1] - r.ry * 0.2 + (sa + 0.2) * r.ry * 0.25; }
        pos.push(p[0], p[1], p[2]);
        const rxv = Math.max(r.rx, 1e-5), ryv = Math.max(r.ry, 1e-5);
        let nx = side[0] * ca * ryv + up[0] * sa * rxv, ny = side[1] * ca * ryv + up[1] * sa * rxv, nz = side[2] * ca * ryv + up[2] * sa * rxv;
        const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        const slope = (drx * Math.abs(ca) + dry * Math.abs(sa));
        nx -= T[i][0] * slope; ny -= T[i][1] * slope; nz -= T[i][2] * slope;
        const nl2 = Math.hypot(nx, ny, nz) || 1;
        normal.push(nx / nl2, ny / nl2, nz / nl2);
        uv.push((j / R) * perim + ox, sArr[i]);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < R; j++) {
      const a = i * (R + 1) + j, b = a + 1, c = a + R + 1, d = c + 1;
      index.push(a, b, c, b, d, c);
    }
    return { pos, normal, uv, index };
  };

  // Rounded capsule along a polyline of points with radii [rx, ry]; caps are hemispherical.
  G.capsule = function (pts, radii, radial, steps, opts) {
    opts = opts || {}; steps = steps || 6;
    const rings = [];
    const n = pts.length;
    const r0 = radii[0], rN = radii[n - 1];
    const t0 = V.norm(V.sub(pts[1], pts[0])), tN = V.norm(V.sub(pts[n - 1], pts[n - 2]));
    const capS = opts.capStart ?? 1, capE = opts.capEnd ?? 1;
    for (let k = steps; k >= 1; k--) {
      const th = (k / steps) * Math.PI / 2; const f = Math.cos(th); const back = Math.sin(th) * Math.max(r0[0], r0[1]) * capS;
      rings.push({ c: V.sub(pts[0], V.scale(t0, back)), rx: r0[0] * f, ry: r0[1] * f, flatBottom: opts.flatBottom });
    }
    // interpolate along path with smoothing (Catmull-Rom)
    const sub = opts.sub || 3;
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
      for (let k = 0; k < sub; k++) {
        const t = k / sub;
        const c = catmull(p0, p1, p2, p3, t);
        const rx = PS.lerp(radii[i][0], radii[i + 1][0], PS.smooth(t)), ry = PS.lerp(radii[i][1], radii[i + 1][1], PS.smooth(t));
        rings.push({ c, rx, ry, flatBottom: opts.flatBottom });
      }
    }
    rings.push({ c: pts[n - 1], rx: rN[0], ry: rN[1], flatBottom: opts.flatBottom });
    for (let k = 1; k <= steps; k++) {
      const th = (k / steps) * Math.PI / 2; const f = Math.cos(th); const fw = Math.sin(th) * Math.max(rN[0], rN[1]) * capE;
      rings.push({ c: V.add(pts[n - 1], V.scale(tN, fw)), rx: rN[0] * Math.max(f, 0.0001), ry: rN[1] * Math.max(f, 0.0001), flatBottom: opts.flatBottom });
    }
    return G.loft(rings, radial, opts);
  };
  function catmull(p0, p1, p2, p3, t) {
    const t2 = t * t, t3 = t2 * t;
    const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
    return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]), f(p0[2], p1[2], p2[2], p3[2])];
  }
  G.catmull = catmull;

  G.ellipsoid = function (c, rx, ry, rz, radial, steps) {
    const rings = []; steps = steps || 10;
    for (let i = 0; i <= steps; i++) {
      const th = -Math.PI / 2 + (i / steps) * Math.PI; const f = Math.max(Math.cos(th), 0.0001);
      rings.push({ c: [c[0], c[1], c[2] + Math.sin(th) * rz], rx: rx * f, ry: ry * f });
    }
    return G.loft(rings, radial);
  };
  G.sphere = (r, seg) => G.ellipsoid([0, 0, 0], r, r, r, seg || 16, Math.max(6, (seg || 16) >> 1));

  G.box = function (w, h, d) {
    const pos = [], normal = [], uv = [], index = [];
    const faces = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]];
    const hs = [w / 2, h / 2, d / 2];
    for (const [n, u, v] of faces) {
      const b = pos.length / 3;
      for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = [0, 1, 2].map(k => (n[k] + u[k] * su + v[k] * sv) * hs[k]);
        pos.push(...p); normal.push(...n);
        const uu = Math.abs(u[0]) * w + Math.abs(u[1]) * h + Math.abs(u[2]) * d, vv = Math.abs(v[0]) * w + Math.abs(v[1]) * h + Math.abs(v[2]) * d;
        uv.push((su * 0.5 + 0.5) * uu, (sv * 0.5 + 0.5) * vv);
      }
      index.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    return { pos, normal, uv, index };
  };
  G.plane = function (w, d, sx, sz) {
    sx = sx || 1; sz = sz || 1; const pos = [], normal = [], uv = [], index = [];
    for (let i = 0; i <= sz; i++) for (let j = 0; j <= sx; j++) {
      pos.push((j / sx - 0.5) * w, 0, (i / sz - 0.5) * d); normal.push(0, 1, 0); uv.push(j / sx * w, i / sz * d);
    }
    for (let i = 0; i < sz; i++) for (let j = 0; j < sx; j++) { const a = i * (sx + 1) + j, b = a + 1, c = a + sx + 1, e = c + 1; index.push(a, c, b, b, c, e); }
    return { pos, normal, uv, index };
  };
  G.cylinder = function (r1, r2, h, seg, caps) {
    const rings = [{ c: [0, 0, 0], rx: r1, ry: r1 }, { c: [0, h, 0], rx: r2, ry: r2 }];
    const g = G.loft(rings, seg || 16, { up: [0, 0, 1] });
    if (caps !== false) { G.mergeInto(g, G.disc(r2, seg, h, 1)); G.mergeInto(g, G.disc(r1, seg, 0, -1)); }
    return g;
  };
  G.disc = function (r, seg, y, dir) {
    seg = seg || 16; const pos = [0, y, 0], normal = [0, dir, 0], uv = [0.5, 0.5], index = [];
    for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2; pos.push(Math.cos(a) * r, y, Math.sin(a) * r); normal.push(0, dir, 0); uv.push(Math.cos(a) * r, Math.sin(a) * r); }
    for (let j = 1; j <= seg; j++) dir > 0 ? index.push(0, j + 1, j) : index.push(0, j, j + 1);
    return { pos, normal, uv, index };
  };
  G.annulus = function (r0, r1, seg) {
    seg = seg || 48; const pos = [], normal = [], uv = [], index = [];
    for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(c * r0, 0, s * r0, c * r1, 0, s * r1); normal.push(0, 1, 0, 0, 1, 0); uv.push(j / seg, 0, j / seg, 1); }
    for (let j = 0; j < seg; j++) { const a = j * 2; index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    return { pos, normal, uv, index };
  };
  G.lathe = function (profile, seg) { // profile [[r,y],...] bottom to top
    const rings = profile.map(([r, y]) => ({ c: [0, y, 0], rx: r, ry: r }));
    return G.loft(rings, seg || 24, { up: [0, 0, 1] });
  };
  // Flat double-sided polygon (x,y) in XY plane, triangulated as fan from centroid.
  G.shape = function (pts2) {
    let cx = 0, cy = 0; for (const p of pts2) { cx += p[0]; cy += p[1]; } cx /= pts2.length; cy /= pts2.length;
    const pos = [cx, cy, 0], normal = [0, 0, 1], uv = [cx, cy], index = [];
    for (const p of pts2) { pos.push(p[0], p[1], 0); normal.push(0, 0, 1); uv.push(p[0], p[1]); }
    for (let i = 1; i <= pts2.length; i++) index.push(0, i, (i % pts2.length) + 1);
    return { pos, normal, uv, index };
  };
  G.icosphere = function (r, detail, noiseAmt, seed) { // lumpy blob (foliage, rocks)
    const t = (1 + Math.sqrt(5)) / 2;
    let verts = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(V.norm);
    let faces = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    for (let d = 0; d < detail; d++) {
      const cache = {}; const nf = [];
      const mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (cache[k] !== undefined) return cache[k]; verts.push(V.norm(V.scale(V.add(verts[a], verts[b]), 0.5))); return (cache[k] = verts.length - 1); };
      for (const [a, b, c] of faces) { const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
      faces = nf;
    }
    const rnd = PS.rng(seed || 7);
    const offs = verts.map(() => 0);
    if (noiseAmt) { // smooth lumps via random dir dot sum
      const dirs = []; for (let i = 0; i < 6; i++) dirs.push([V.norm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]), rnd() * 3 + 2]);
      verts.forEach((v, i) => { let o = 0; for (const [d, f] of dirs) o += Math.sin(V.dot(v, d) * f + f); offs[i] = o / dirs.length * noiseAmt; });
    }
    const pos = [], normal = [], uv = [], index = [];
    verts.forEach((v, i) => { const rr = r * (1 + offs[i]); pos.push(v[0] * rr, v[1] * rr, v[2] * rr); normal.push(...v); uv.push(Math.atan2(v[2], v[0]) * r, v[1] * r); });
    for (const f of faces) index.push(f[0], f[1], f[2]);
    G.computeNormals({ pos, normal, index });
    return { pos, normal, uv, index };
  };
  G.computeNormals = function (g) {
    const n = new Array(g.pos.length).fill(0); const p = g.pos;
    for (let i = 0; i < g.index.length; i += 3) {
      const a = g.index[i] * 3, b = g.index[i + 1] * 3, c = g.index[i + 2] * 3;
      const e1 = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]], e2 = [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]];
      const f = V.cross(e1, e2);
      for (const k of [a, b, c]) { n[k] += f[0]; n[k + 1] += f[1]; n[k + 2] += f[2]; }
    }
    for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
    g.normal = n; return g;
  };
  // apply translation/rotation/scale (euler YXZ like nodes)
  G.transform = function (g, pos, rot, scl) {
    const m = PS.M4.compose(PS.M4.create(), pos || [0, 0, 0], rot || [0, 0, 0], scl || [1, 1, 1]);
    const nm = new Float32Array(9); PS.M4.normalMat3(nm, m);
    for (let i = 0; i < g.pos.length; i += 3) {
      const x = g.pos[i], y = g.pos[i + 1], z = g.pos[i + 2];
      g.pos[i] = m[0] * x + m[4] * y + m[8] * z + m[12]; g.pos[i + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]; g.pos[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
      const a = g.normal[i], b = g.normal[i + 1], c = g.normal[i + 2];
      let nx = nm[0] * a + nm[3] * b + nm[6] * c, ny = nm[1] * a + nm[4] * b + nm[7] * c, nz = nm[2] * a + nm[5] * b + nm[8] * c;
      const l = Math.hypot(nx, ny, nz) || 1; g.normal[i] = nx / l; g.normal[i + 1] = ny / l; g.normal[i + 2] = nz / l;
    }
    return g;
  };
  G.translate = (g, x, y, z) => { for (let i = 0; i < g.pos.length; i += 3) { g.pos[i] += x; g.pos[i + 1] += y; g.pos[i + 2] += z; } return g; };
  G.mergeInto = function (a, b) {
    const off = a.pos.length / 3;
    for (const k of ['pos', 'normal', 'uv', 'rest', 'part', 'fur', 'color']) if (b[k]) { if (!a[k]) a[k] = []; for (let i = 0; i < b[k].length; i++) a[k].push(b[k][i]); }
    for (let i = 0; i < b.index.length; i++) a.index.push(b.index[i] + off);
    return a;
  };
  G.merge = function (list) { const out = { pos: [], normal: [], uv: [], index: [] }; for (const g of list) G.mergeInto(out, g); return out; };
  G.fill = function (g, name, vals) { const n = g.pos.length / 3; const arr = []; for (let i = 0; i < n; i++) for (const v of vals) arr.push(v); g[name] = arr; return g; };
  G.color = (g, c) => G.fill(g, 'color', c);
  // Prepare an animal part: store rest (animal-space) positions, part id, fur multiplier, then shift into pivot-local space.
  G.animalPart = function (g, partId, furMul, pivot, furFn) {
    g.rest = g.pos.slice(); const n = g.pos.length / 3;
    g.part = new Array(n).fill(partId);
    g.fur = []; for (let i = 0; i < n; i++) g.fur.push(furFn ? furFn(g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]) * furMul : furMul);
    if (pivot) G.translate(g, -pivot[0], -pivot[1], -pivot[2]);
    return g;
  };
  // Blade geometry for grass (3 segments)
  G.blade = function () {
    const pos = [], normal = [], uv = [], index = [];
    const seg = 4; for (let i = 0; i <= seg; i++) { const t = i / seg; const w = 0.012 * (1 - t * 0.92); pos.push(-w, t, 0, w, t, 0); normal.push(0, 0, 1, 0, 0, 1); uv.push(0, t, 1, t); }
    for (let i = 0; i < seg; i++) { const a = i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    return { pos, normal, uv, index };
  };
  PS.G = G;
})(window.PS);
