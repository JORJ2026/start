'use strict';
/* ===== Procedural geometry ===== */
class Geo {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  get count() { return this.p.length / 3; }
  vert(p, n, uv, c) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.uv.push(uv[0], uv[1]); const cc = c || [1, 1, 1, 1]; this.c.push(cc[0], cc[1], cc[2], cc[3] === undefined ? 1 : cc[3]); }
}

function gSphere(ws = 24, hs = 16) {
  const g = new Geo();
  for (let y = 0; y <= hs; y++) {
    const v = y / hs, th = v * PI;
    for (let x = 0; x <= ws; x++) {
      const u = x / ws, ph = u * TAU;
      const px = -Math.cos(ph) * Math.sin(th), py = Math.cos(th), pz = Math.sin(ph) * Math.sin(th);
      g.vert([px, py, pz], [px, py, pz], [u, v]);
    }
  }
  for (let y = 0; y < hs; y++) for (let x = 0; x < ws; x++) {
    const a = y * (ws + 1) + x + 1, b = y * (ws + 1) + x, c = (y + 1) * (ws + 1) + x, d = (y + 1) * (ws + 1) + x + 1;
    if (y !== 0) g.i.push(a, b, d);
    if (y !== hs - 1) g.i.push(b, c, d);
  }
  return g;
}
/* ellipsoid with poles along X (front pole = +X, v=0 at front) */
function gEllipsoidX(rx, ry, rz, ws, hs) {
  const g = gSphere(ws, hs);
  geoXform(g, m4.trs([0, 0, 0], [0, 0, -PI / 2]));
  return geoXform(g, m4.trs([0, 0, 0], [0, 0, 0], [rx, ry, rz]));
}
function gEllipsoid(rx, ry, rz, ws, hs) { return geoXform(gSphere(ws, hs), m4.trs([0, 0, 0], [0, 0, 0], [rx, ry, rz])); }

function geoXform(g, m) {
  const nm = m4.normal(new Float32Array(9), m);
  for (let k = 0; k < g.p.length; k += 3) {
    const x = g.p[k], y = g.p[k + 1], z = g.p[k + 2];
    g.p[k] = m[0] * x + m[4] * y + m[8] * z + m[12];
    g.p[k + 1] = m[1] * x + m[5] * y + m[9] * z + m[13];
    g.p[k + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
    const a = g.n[k], b = g.n[k + 1], c = g.n[k + 2];
    let nx = nm[0] * a + nm[3] * b + nm[6] * c, ny = nm[1] * a + nm[4] * b + nm[7] * c, nz = nm[2] * a + nm[5] * b + nm[8] * c;
    const l = Math.hypot(nx, ny, nz) || 1; g.n[k] = nx / l; g.n[k + 1] = ny / l; g.n[k + 2] = nz / l;
  }
  // if determinant negative, flip winding
  const det = m[0] * (m[5] * m[10] - m[9] * m[6]) - m[4] * (m[1] * m[10] - m[9] * m[2]) + m[8] * (m[1] * m[6] - m[5] * m[2]);
  if (det < 0) for (let k = 0; k < g.i.length; k += 3) { const t = g.i[k + 1]; g.i[k + 1] = g.i[k + 2]; g.i[k + 2] = t; }
  return g;
}
function geoMerge(list) {
  const g = new Geo();
  for (const s of list) {
    const off = g.count;
    for (let k = 0; k < s.p.length; k++) g.p.push(s.p[k]);
    for (let k = 0; k < s.n.length; k++) g.n.push(s.n[k]);
    for (let k = 0; k < s.uv.length; k++) g.uv.push(s.uv[k]);
    for (let k = 0; k < s.c.length; k++) g.c.push(s.c[k]);
    for (let k = 0; k < s.i.length; k++) g.i.push(s.i[k] + off);
  }
  return g;
}
function geoColor(g, fn) { // fn(p,n,uv) -> [r,g,b,a]
  for (let v = 0; v < g.count; v++) {
    const c = typeof fn === 'function' ? fn([g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]], [g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]], [g.uv[v * 2], g.uv[v * 2 + 1]]) : fn;
    g.c[v * 4] = c[0]; g.c[v * 4 + 1] = c[1]; g.c[v * 4 + 2] = c[2]; g.c[v * 4 + 3] = c[3] === undefined ? 1 : c[3];
  }
  return g;
}
function geoDeform(g, fn, recompute = true) { // fn(p,uv) -> new p
  for (let v = 0; v < g.count; v++) {
    const r = fn([g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]], [g.uv[v * 2], g.uv[v * 2 + 1]], [g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]]);
    g.p[v * 3] = r[0]; g.p[v * 3 + 1] = r[1]; g.p[v * 3 + 2] = r[2];
  }
  if (recompute) computeNormals(g);
  return g;
}
function computeNormals(g) {
  const key = v => Math.round(g.p[v * 3] * 1e5) + ',' + Math.round(g.p[v * 3 + 1] * 1e5) + ',' + Math.round(g.p[v * 3 + 2] * 1e5);
  const map = new Map(), ids = new Int32Array(g.count);
  for (let v = 0; v < g.count; v++) { const k = key(v); let id = map.get(k); if (id === undefined) { id = map.size; map.set(k, id); } ids[v] = id; }
  const acc = new Float32Array(map.size * 3);
  for (let t = 0; t < g.i.length; t += 3) {
    const a = g.i[t], b = g.i[t + 1], c = g.i[t + 2];
    const ax = g.p[a * 3], ay = g.p[a * 3 + 1], az = g.p[a * 3 + 2];
    const ux = g.p[b * 3] - ax, uy = g.p[b * 3 + 1] - ay, uz = g.p[b * 3 + 2] - az;
    const wx = g.p[c * 3] - ax, wy = g.p[c * 3 + 1] - ay, wz = g.p[c * 3 + 2] - az;
    const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    for (const v of [a, b, c]) { const id = ids[v] * 3; acc[id] += nx; acc[id + 1] += ny; acc[id + 2] += nz; }
  }
  for (let v = 0; v < g.count; v++) {
    const id = ids[v] * 3; const l = Math.hypot(acc[id], acc[id + 1], acc[id + 2]) || 1;
    g.n[v * 3] = acc[id] / l; g.n[v * 3 + 1] = acc[id + 1] / l; g.n[v * 3 + 2] = acc[id + 2] / l;
  }
  return g;
}
/* make triangle winding agree with vertex normals */
function orientByNormals(g) {
  for (let t = 0; t < g.i.length; t += 3) {
    const a = g.i[t], b = g.i[t + 1], c = g.i[t + 2];
    const ux = g.p[b * 3] - g.p[a * 3], uy = g.p[b * 3 + 1] - g.p[a * 3 + 1], uz = g.p[b * 3 + 2] - g.p[a * 3 + 2];
    const wx = g.p[c * 3] - g.p[a * 3], wy = g.p[c * 3 + 1] - g.p[a * 3 + 1], wz = g.p[c * 3 + 2] - g.p[a * 3 + 2];
    const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const sx = g.n[a * 3] + g.n[b * 3] + g.n[c * 3], sy = g.n[a * 3 + 1] + g.n[b * 3 + 1] + g.n[c * 3 + 1], sz = g.n[a * 3 + 2] + g.n[b * 3 + 2] + g.n[c * 3 + 2];
    if (nx * sx + ny * sy + nz * sz < 0) { g.i[t + 1] = c; g.i[t + 2] = b; }
  }
  return g;
}
/* lathe around Y. profile: [[r,y],...] from bottom axis to top axis. duplicate a point for a sharp corner */
function gLathe(prof, seg = 24) {
  const g = new Geo(), n = prof.length;
  let total = 0; const acc = [0];
  for (let j = 1; j < n; j++) { total += Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]); acc.push(total); }
  const nrm2 = [];
  for (let j = 0; j < n; j++) {
    let a = prof[Math.max(0, j - 1)], b = prof[Math.min(n - 1, j + 1)];
    const same = (p, q) => p && q && Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
    if (j < n - 1 && same(prof[j], prof[j + 1])) { a = prof[Math.max(0, j - 1)]; b = prof[j]; }
    else if (j > 0 && same(prof[j], prof[j - 1])) { a = prof[j]; b = prof[Math.min(n - 1, j + 1)]; }
    let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    nrm2.push([ty, -tx]);
  }
  for (let i = 0; i <= seg; i++) {
    const ph = i / seg * TAU, s = Math.sin(ph), c = Math.cos(ph);
    for (let j = 0; j < n; j++) {
      const [r, y] = prof[j], [nr, ny] = nrm2[j];
      g.vert([r * s, y, r * c], [nr * s, ny, nr * c], [i / seg, total ? acc[j] / total : 0]);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < n - 1; j++) {
    const a = i * n + j, b = a + n, c = a + n + 1, d = a + 1;
    g.i.push(a, b, d, b, c, d);
  }
  return orientByNormals(g);
}
/* capsule along +Y, from y=0 to y=h, bottom radius r1, top radius r2 */
function gCapsule(r1, r2, h, seg = 16, rings = 6) {
  const prof = [];
  for (let k = 0; k <= rings; k++) { const a = -PI / 2 + k / rings * PI / 2; prof.push([Math.cos(a) * r1, r1 + Math.sin(a) * r1]); }
  for (let k = 0; k <= rings; k++) { const a = k / rings * PI / 2; prof.push([Math.cos(a) * r2, h - r2 + Math.sin(a) * r2]); }
  prof[0][0] = 0; prof[prof.length - 1][0] = 0;
  return gLathe(prof, seg);
}
function gCylinder(r1, r2, h, seg = 20, caps = true) {
  const prof = caps ? [[0, 0], [r1, 0], [r1, 0], [r2, h], [r2, h], [0, h]] : [[r1, 0], [r2, h]];
  return gLathe(prof, seg);
}
function gTorus(R, r, seg = 32, rs = 10) {
  const g = new Geo();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg * TAU;
    for (let j = 0; j <= rs; j++) {
      const v = j / rs * TAU;
      const x = (R + r * Math.cos(v)) * Math.cos(u), y = r * Math.sin(v), z = (R + r * Math.cos(v)) * Math.sin(u);
      g.vert([x, y, z], [Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)], [i / seg, j / rs]);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rs; j++) {
    const a = i * (rs + 1) + j, b = a + rs + 1;
    g.i.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return orientByNormals(g);
}
/* rounded box centred at origin */
function gRoundBox(w, h, d, r = 0.02, n = 4, uvScale = 1) {
  const g = new Geo(); const hx = w / 2, hy = h / 2, hz = d / 2; r = Math.min(r, hx, hy, hz);
  const faces = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
  [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]];
  const N = Math.max(2, n * 2);
  for (const [fn, fu, fv] of faces) {
    const off = g.count;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      // distribute more vertices near edges
      const ta = i / N * 2 - 1, tb = j / N * 2 - 1;
      const sa = Math.sign(ta) * Math.pow(Math.abs(ta), 0.5), sb = Math.sign(tb) * Math.pow(Math.abs(tb), 0.5);
      const q = [fn[0] + fu[0] * sa + fv[0] * sb, fn[1] + fu[1] * sa + fv[1] * sb, fn[2] + fu[2] * sa + fv[2] * sb];
      const p = [q[0] * hx, q[1] * hy, q[2] * hz];
      const inner = [clamp(p[0], -hx + r, hx - r), clamp(p[1], -hy + r, hy - r), clamp(p[2], -hz + r, hz - r)];
      let nv = v3.sub(p, inner); if (v3.len(nv) < 1e-9) nv = fn; nv = v3.norm(nv);
      const pos = v3.add(inner, v3.scale(nv, r));
      const uu = v3.dot(pos, fu), vv = v3.dot(pos, fv);
      g.vert(pos, nv, [uu * uvScale, vv * uvScale]);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = off + j * (N + 1) + i; g.i.push(a, a + 1, a + N + 2, a, a + N + 2, a + N + 1);
    }
  }
  return orientByNormals(g);
}
function gPlane(w, d, sx = 1, sz = 1, uvScale = 1) {
  const g = new Geo();
  for (let j = 0; j <= sz; j++) for (let i = 0; i <= sx; i++) {
    const x = (i / sx - 0.5) * w, z = (j / sz - 0.5) * d;
    g.vert([x, 0, z], [0, 1, 0], [x * uvScale, z * uvScale]);
  }
  for (let j = 0; j < sz; j++) for (let i = 0; i < sx; i++) { const a = j * (sx + 1) + i; g.i.push(a, a + sx + 1, a + 1, a + 1, a + sx + 1, a + sx + 2); }
  return orientByNormals(g);
}
/* vertical quad in XY plane facing +Z */
function gQuad(w, h, uvScale = 1) {
  const g = new Geo();
  g.vert([-w / 2, 0, 0], [0, 0, 1], [0, 0]); g.vert([w / 2, 0, 0], [0, 0, 1], [w * uvScale, 0]);
  g.vert([w / 2, h, 0], [0, 0, 1], [w * uvScale, h * uvScale]); g.vert([-w / 2, h, 0], [0, 0, 1], [0, h * uvScale]);
  g.i.push(0, 1, 2, 0, 2, 3); return g;
}
/* tube along path, radius(t) function or number; uv: u around, v along (metres * vScale) */
function gTube(pts, radius, radial = 12, caps = true, vScale = 1, upHint = [0, 1, 0]) {
  const g = new Geo(); const n = pts.length; const rf = typeof radius === 'function' ? radius : () => radius;
  const T = [];
  for (let k = 0; k < n; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n - 1, k + 1)]; T.push(v3.norm(v3.sub(b, a))); }
  let N0 = v3.cross(T[0], upHint); if (v3.len(N0) < 1e-4) N0 = v3.cross(T[0], [1, 0, 0]); N0 = v3.norm(N0);
  const Ns = [N0];
  for (let k = 1; k < n; k++) { let nn = Ns[k - 1]; const b = v3.cross(T[k - 1], T[k]); if (v3.len(b) > 1e-6) { const ax = v3.norm(b); const ang = Math.acos(clamp(v3.dot(T[k - 1], T[k]), -1, 1)); nn = rotAxis(nn, ax, ang); } Ns.push(nn); }
  let len = 0;
  for (let k = 0; k < n; k++) {
    if (k > 0) len += v3.dist(pts[k], pts[k - 1]);
    const t = k / (n - 1), r = rf(t, k); const B = v3.cross(T[k], Ns[k]);
    for (let j = 0; j <= radial; j++) {
      const a = j / radial * TAU; const dir = v3.add(v3.scale(Ns[k], Math.cos(a)), v3.scale(B, Math.sin(a)));
      g.vert(v3.add(pts[k], v3.scale(dir, r)), dir, [j / radial, len * vScale]);
    }
  }
  for (let k = 0; k < n - 1; k++) for (let j = 0; j < radial; j++) { const a = k * (radial + 1) + j, b = a + radial + 1; g.i.push(a, b, a + 1, b, b + 1, a + 1); }
  if (caps) {
    for (const [k, s] of [[0, -1], [n - 1, 1]]) {
      const c = g.count; g.vert(pts[k], v3.scale(T[k], s), [0.5, 0]);
      const base = k * (radial + 1);
      for (let j = 0; j < radial; j++) g.i.push(c, base + j, base + j + 1);
    }
  }
  return orientByNormals(g);
}
function rotAxis(v, ax, ang) {
  const c = Math.cos(ang), s = Math.sin(ang); const d = v3.dot(ax, v); const cr = v3.cross(ax, v);
  return [v[0] * c + cr[0] * s + ax[0] * d * (1 - c), v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s + ax[2] * d * (1 - c)];
}
/* flat polygon (fins etc) in XY plane, triangulated from a centre point */
function gFan(pts2, center) {
  const g = new Geo(); let cx = 0, cy = 0;
  if (center) { cx = center[0]; cy = center[1]; } else { for (const p of pts2) { cx += p[0]; cy += p[1]; } cx /= pts2.length; cy /= pts2.length; }
  let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
  for (const p of pts2) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }
  const uvf = (x, y) => [(x - minx) / (maxx - minx || 1), (y - miny) / (maxy - miny || 1)];
  g.vert([cx, cy, 0], [0, 0, 1], uvf(cx, cy));
  for (const p of pts2) g.vert([p[0], p[1], p[2] || 0], [0, 0, 1], uvf(p[0], p[1]));
  for (let k = 1; k < pts2.length; k++) g.i.push(0, k, k + 1);
  return g;
}
/* grass blade: 4 segments, width w at base, tapering, height 1 */
function gBlade(w = 0.03, segs = 4) {
  const g = new Geo();
  for (let k = 0; k <= segs; k++) {
    const t = k / segs, ww = w * (1 - t * 0.9) * 0.5;
    const col = [lerp(0.35, 1.0, t), lerp(0.45, 1.0, t), lerp(0.3, 1.0, t), 1];
    g.vert([-ww, t, 0], [0, 0.3, 1], [0, t], col); g.vert([ww, t, 0], [0, 0.3, 1], [1, t], col);
  }
  for (let k = 0; k < segs; k++) { const a = k * 2; g.i.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  return g;
}
function gLines(segments) { // [[p,q],...]
  const g = new Geo(); g.lines = true;
  for (const [a, b] of segments) { const o = g.count; g.vert(a, [0, 1, 0], [0, 0]); g.vert(b, [0, 1, 0], [1, 1]); g.i.push(o, o + 1); }
  return g;
}
/* noisy rock */
function gRock(r, seed = 1, seg = 14) {
  const rnd = mulberry(seed); const k = [rnd() * 9, rnd() * 9, rnd() * 9];
  const g = gSphere(seg, Math.max(6, seg * 0.7 | 0));
  return geoDeform(g, p => {
    const f = 1 + 0.18 * Math.sin(p[0] * 3.1 + k[0]) * Math.cos(p[2] * 2.7 + k[1]) + 0.1 * Math.sin(p[1] * 5.3 + k[2]) + 0.05 * Math.sin((p[0] + p[2]) * 9);
    return [p[0] * r * f * 1.2, Math.max(p[1], -0.35) * r * f * 0.75, p[2] * r * f];
  });
}
