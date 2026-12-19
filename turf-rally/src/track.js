// Procedural stage generation (pure JS, no rendering). Produced by Jack Orville Rose Jr
import { SURF, WX, HAZ, ANIMALS, LANDMARK, WALLS } from './data.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hash2(ix, iz, seed) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
export function vnoise(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
  const a = hash2(ix, iz, seed), b = hash2(ix + 1, iz, seed), c = hash2(ix, iz + 1, seed), d = hash2(ix + 1, iz + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, z, seed, oct) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * (vnoise(x * f, z * f, seed + i * 17) * 2 - 1); a *= 0.5; f *= 2.03; }
  return s;
}
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export const DS = 2;
const SEV_NAMES = ['', 'hairpin', 'two', 'three', 'four', 'five', 'six'];

export function buildTrack(stage, world) {
  const R = rng(stage.seed), seed = stage.seed;
  const T = world.terrain, amp = T.amp * (stage.amp || 1), sc = T.scale;
  const hw = stage.hw || world.hw || 3.4;
  const base = (x, z) => {
    let h = fbm(x / sc, z / sc, seed, 5);
    if (T.ridge) { const r = 1 - Math.abs(fbm(x / sc * 0.7 + 31, z / sc * 0.7 - 17, seed + 5, 4)); h = h * (1 - T.ridge) + (r * r * 1.6 - 0.8) * T.ridge; }
    return h * amp + fbm(x / 16, z / 16, seed + 9, 2) * T.micro;
  };

  // ---- control points: z-monotonic random walk (never self-intersects)
  const pts = [[0, -60], [0, 0], [0, 70]];
  let x = 0, z = 70, hd = 0, tot = 70;
  const L = stage.len + 110, tw = stage.twist;
  while (tot < L + 80) {
    const r = R(); let seg, dh;
    if (r < 0.16) { dh = (R() - 0.5) * 0.12; seg = 70 + R() * 80; }
    else if (r < 0.50) { dh = (R() - 0.5) * 1.1 * tw; seg = 48 + R() * 40; }
    else if (r < 0.84) { dh = (R() < 0.5 ? -1 : 1) * (0.5 + R() * 0.7) * tw; seg = 38 + R() * 30; }
    else { dh = (hd > 0 ? -1 : 1) * (1.5 + R() * 1.0) * tw; seg = 34 + R() * 16; }
    hd = clamp(hd * 0.9 + dh, -1.32, 1.32);
    x += Math.sin(hd) * seg; z += Math.cos(hd) * seg; tot += seg;
    pts.push([x, z]);
  }
  pts.push([x + Math.sin(hd) * 60, z + Math.cos(hd) * 60]);
  // ---- Catmull-Rom fine polyline
  const fine = [];
  for (let i = 1; i < pts.length - 2; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2];
    const steps = Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.8);
    for (let j = 0; j < steps; j++) {
      const t = j / steps, t2 = t * t, t3 = t2 * t;
      const f = k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      fine.push([f(0), f(1)]);
    }
  }
  // ---- resample to DS
  const n = Math.floor(L / DS);
  const px = new Float32Array(n), pz = new Float32Array(n), tx = new Float32Array(n), tz = new Float32Array(n), kk = new Float32Array(n), hh = new Float32Array(n);
  { let fi = 0, acc = 0, cnt = 0; px[0] = fine[0][0]; pz[0] = fine[0][1]; cnt = 1; let want = DS;
    while (cnt < n && fi < fine.length - 1) {
      const a = fine[fi], b = fine[fi + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (acc + d >= want) { const t = (want - acc) / d; px[cnt] = a[0] + (b[0] - a[0]) * t; pz[cnt] = a[1] + (b[1] - a[1]) * t; cnt++; want += DS; }
      else { acc += d; fi++; }
    }
    for (; cnt < n; cnt++) { px[cnt] = px[cnt - 1]; pz[cnt] = pz[cnt - 1] + DS; }
  }
  if (stage.rev) { px.reverse(); pz.reverse(); }
  const th = new Float32Array(n), bank = new Float32Array(n), FL = hw + 2.6;
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); let dx = px[b] - px[a], dz = pz[b] - pz[a]; const l = Math.hypot(dx, dz) || 1;
    tx[i] = dx / l; tz[i] = dz / l; th[i] = Math.atan2(dx, dz);
  }
  for (let i = 1; i < n - 1; i++) kk[i] = wrapA(th[i + 1] - th[i - 1]) / (2 * DS);
  for (let p = 0; p < 2; p++) { let prev = kk[0]; for (let i = 1; i < n - 1; i++) { const c = kk[i]; kk[i] = (prev + 2 * c + kk[i + 1]) / 4; prev = c; } }

  for (let i = 0; i < n; i++) bank[i] = clamp(kk[i] * 2.4, -0.085, 0.085);
  // ---- surfaces per sample
  const surfNames = []; const ss = new Uint8Array(n); const sid = (nm) => { let id = surfNames.indexOf(nm); if (id < 0) { id = surfNames.length; surfNames.push(nm); } return id; };
  for (let i = 0; i < n; i++) { const f = i * DS / stage.len; let nm = stage.surf[0][1]; const f2 = stage.rev ? 1 - Math.min(1, f) : f; for (const sg of stage.surf) if (f2 >= sg[0]) nm = sg[1]; ss[i] = sid(nm); }
  const wxT = stage.wx === 'dynamic' ? (world.ground.snowAll ? 'snow' : 'rain') : stage.wx, WXD = WX[wxT] || WX.clear, wid = world.id;
  // ---- road character: width, crown, off-camber, feature list
  const wv = new Float32Array(n).fill(1), crown = new Float32Array(n), capF = new Float32Array(n).fill(1), dz = new Int8Array(n), isBridge = new Uint8Array(n), feats = [], kerbs = [];
  const str8 = (i0, len) => { for (let j = i0; j < i0 + len; j++) if (j >= n - 2 || Math.abs(kk[j]) > 0.006) return false; return true; }, sfN = (i) => surfNames[ss[i]], forest = world.flora.some(f => f[0] === 'pine' || f[0] === 'spruce' || f[0] === 'oak' || f[0] === 'birch' || f[0] === 'maple');
  { const R2 = rng(seed + 501), fI = Math.floor(stage.len / DS);
    for (let i = 60; i < fI - 40; i += 18) if (R2() < 0.16 && str8(i, 16)) { for (let j = i; j < i + 16; j++) { wv[j] = 1 - 0.24 * Math.sin((j - i) / 15 * Math.PI); capF[j] = 0.88; } feats.push({ s: i * DS, e: (i + 16) * DS, kind: 'narrow' }); i += 40; }
    for (let i = 0; i < n; i++) { const a = Math.abs(kk[i]); if (a > 0.055) wv[i] = 1 + Math.min(0.18, (a - 0.055) * 4); crown[i] = sfN(i) === 'tarmac' ? 0.05 : sfN(i) === 'gravel' || sfN(i) === 'dirt' ? 0.07 : 0; }
    for (let p = 0; p < 2; p++) { let prev = wv[0]; for (let i = 1; i < n - 1; i++) { const c = wv[i]; wv[i] = (prev + 2 * c + wv[i + 1]) / 4; prev = c; } }
    for (let i = 20; i < fI; i++) if (Math.abs(kk[i]) > 0.02 && Math.abs(kk[i - 1]) <= 0.02 && R2() < 0.14) { let j = i; while (j < n - 2 && Math.abs(kk[j]) > 0.008) { bank[j] = -bank[j] * 0.7; j++; } feats.push({ s: i * DS, e: j * DS, kind: 'offc' }); i = j; }
    for (let i = 40; i < fI - 40; i += 36) if (R2() < 0.3) { const sd = R2() < 0.4 ? 2 : R2() < 0.5 ? 1 : -1, L2 = 20 + Math.floor(R2() * 30); for (let j = i; j < Math.min(n, i + L2); j++) dz[j] = sd; feats.push({ s: i * DS, e: (i + L2) * DS, kind: 'ditch', sd }); }
  }
  // ---- road heights
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < n; i++) { hh[i] = base(px[i], pz[i]); lo = Math.min(lo, hh[i]); hi = Math.max(hi, hh[i]); }
  const wfrac = stage.water !== undefined ? stage.water : world.water;
  const waterLevel = wfrac ? lo + (hi - lo) * wfrac : -1e6;
  for (let i = 0; i < n; i++) hh[i] = Math.max(hh[i], waterLevel + 0.7);
  for (let p = 0; p < 2; p++) {
    const tmp = Float32Array.from(hh), W = 10; let sum = 0, c = 0;
    for (let i = 0; i < n; i++) { sum = 0; c = 0; for (let j = Math.max(0, i - W); j <= Math.min(n - 1, i + W); j++) { sum += tmp[j]; c++; } hh[i] = sum / c; }
  }
  const SL = (stage.off ? 0.27 : 0.2) * DS;
  for (let i = 1; i < n; i++) hh[i] = clamp(hh[i], hh[i - 1] - SL, hh[i - 1] + SL);
  // jumps
  const jumps = [];
  { const want = Math.round(stage.len / 600 * (stage.jumps || world.jumps || 0.7)); let tries = 0;
    while (jumps.length < want && tries++ < 400) {
      const i0 = Math.floor((120 + R() * (stage.len - 260)) / DS); let ok = true;
      for (let j = i0 - 14; j <= i0 + 22; j++) if (Math.abs(kk[j]) > 0.007) { ok = false; break; }
      for (const s of jumps) if (Math.abs(s - i0 * DS) < 140) ok = false;
      if (!ok) continue;
      const A = 0.8 + R() * 0.7;
      for (let j = i0 - 14; j <= i0 + 5; j++) { if (j < 0 || j >= n) continue; const d = (j - i0) * DS; hh[j] += A * Math.exp(-(d * d) / (d < 0 ? 110 : 9)); }
      jumps.push(i0 * DS);
    }
    jumps.sort((a, b) => a - b);
  }
  const ROUGH = { tarmac: 0.02, fairway: 0.04, gravel: 0.07, dirt: 0.09, sand: 0.08, snow: 0.06, mud: 0.1 };
  for (let i = 0; i < n; i++) hh[i] += fbm(i * DS / 11, 3.3, seed + 40, 2) * (ROUGH[surfNames[ss[i]]] || 0.05) * (stage.rough || 1);
  { const R2 = rng(seed + 502), fI = Math.floor(stage.len / DS), spot = (len, pred) => { for (let t = 0; t < 40; t++) { const i = Math.floor(50 + R2() * (fI - 110)); if (str8(i - 3, len + 6) && (!pred || pred(i)) && !feats.some(f => f.kind !== 'ditch' && Math.abs(f.s - i * DS) < 90)) return i; } return -1; };
    for (let q = 0; q < stage.len / (stage.off ? 260 : 700); q++) { const i = spot(20, j => SURF[sfN(j)].dust[1] > 0.8); if (i < 0) continue; const L2 = 12 + Math.floor(R2() * 10); for (let j = i; j < i + L2; j++) { hh[j] += j % 2 ? 0.045 : -0.045; capF[j] = 0.92; } feats.push({ s: i * DS, e: (i + L2) * DS, kind: 'bumps' }); }
    for (let q = 0; q < stage.len / 280; q++) { const i = Math.floor(40 + R2() * (fI - 80)); if (sfN(i) === 'tarmac') { hh[i] -= 0.07; feats.push({ s: i * DS, e: i * DS, kind: 'hole', lat: (R2() - 0.5) * hw }); } }
    if (['usa', 'mex', 'jpn', 'fra', 'ita', 'irl', 'tha', 'bra', 'mar'].includes(wid)) for (let q = 0; q < 2; q++) { const i = spot(6, j => sfN(j) === 'tarmac'); if (i < 0) continue; hh[i] += 0.13; for (let j = i - 4; j <= i + 2; j++) capF[j] = 0.55; feats.push({ s: i * DS, e: i * DS, kind: 'bump' }); }
    if (['nzl', 'sco', 'aus', 'ken', 'irl', 'arg', 'isl', 'bra'].includes(wid)) for (let q = 0; q < 2; q++) { const i = spot(6); if (i < 0) continue; hh[i] += 0.03; capF[i] = capF[i - 1] = 0.85; feats.push({ s: i * DS, e: i * DS + 2, kind: 'grid' }); }
    if (['usa', 'aus', 'jpn', 'fin', 'mex', 'can', 'ita', 'arg', 'tha'].includes(wid)) { const i = spot(8); if (i >= 0) { hh[i] += 0.07; hh[i + 1] += 0.04; capF[i] = capF[i - 1] = 0.85; feats.push({ s: i * DS, e: i * DS + 2, kind: 'rail' }); } }
  }
  const dips = []; { const want = Math.round(stage.len / 900); let tries = 0;
    while (dips.length < want && tries++ < 200) { const i0 = Math.floor((150 + R() * (stage.len - 300)) / DS); let ok = true; for (const q of jumps) if (Math.abs(q - i0 * DS) < 80) ok = false; for (const q of dips) if (Math.abs(q - i0 * DS) < 150) ok = false; if (!ok) continue;
      const A = 0.5 + R() * 0.4; for (let j = i0 - 10; j <= i0 + 10; j++) { const d = (j - i0) * DS; hh[j] -= A * Math.exp(-d * d / 55); } dips.push(i0 * DS); } }
  const fords = [], isFord = new Uint8Array(n);
  if (waterLevel > -1e5) { let i = 60; while (i < n - 80 && fords.length < 2) { if (hh[i] < waterLevel + 0.78 && Math.abs(kk[i]) < 0.01 && i * DS < stage.len - 120 && R() < 0.05) { if (R() < 0.5) { for (let j = i - 9; j <= i + 9; j++) { const b = sstep(9, 6, Math.abs(j - i)); hh[j] += (waterLevel + 0.5 - hh[j]) * b; if (Math.abs(j - i) <= 6) { isBridge[j] = 1; isFord[j] = 1; ss[j] = sid('wood'); wv[j] = Math.min(wv[j], 0.9); crown[j] = 0; } } feats.push({ s: (i - 6) * DS, e: (i + 6) * DS, kind: 'bridge' }); } else { for (let j = i - 9; j <= i + 9; j++) { const b = sstep(9, 4, Math.abs(j - i)); hh[j] += (waterLevel - 0.32 - hh[j]) * b; if (b > 0.5) { isFord[j] = 1; ss[j] = sid('puddle'); } } fords.push(i * DS); } i += 200; } else i++; } }
  const hazards = []; { const hz0 = WXD.wet === 1 ? 'puddle' : WXD.wet === 2 ? 'ice' : HAZ[wid] || 'mud', want = Math.round(stage.len / 380); let tries = 0;
    while (hazards.length < want && tries++ < 200) { const i0 = Math.floor(50 + R() * (stage.len / DS - 95)), Ln = 3 + Math.floor(R() * 4), b0 = ss[i0], pool = [hz0, hz0].concat(surfNames[b0] === 'tarmac' ? ['looseg', 'oil'] : [], forest && !world.ground.snowAll ? ['leaves'] : []), hz = pool[Math.floor(R() * pool.length)]; let ok = surfNames[b0] !== hz && !(hz === 'ice' && surfNames[b0] === 'snow' && R() < 0.5);
      for (let j = i0 - 3; j <= i0 + Ln + 3; j++) if (ss[j] !== b0 || isFord[j]) ok = false; for (const q of hazards) if (Math.abs(q.s - i0 * DS) < 120) ok = false; if (!ok) continue;
      for (let j = i0; j < i0 + Ln; j++) ss[j] = sid(hz); hazards.push({ s: i0 * DS, e: (i0 + Ln) * DS, surf: hz }); } }
  // ---- spatial hash of samples
  const HC = 32, hash = new Map();
  const hkey = (cx, cz) => (cx + 2048) * 4096 + (cz + 2048);
  for (let i = 0; i < n; i++) { const k = hkey(Math.floor(px[i] / HC), Math.floor(pz[i] / HC)); let a = hash.get(k); if (!a) hash.set(k, a = []); a.push(i); }

  function nearest(x, z, hint, out) {
    let bi = -1, bd = 1e18;
    if (hint >= 0) {
      const a = Math.max(0, hint - 14), b = Math.min(n - 1, hint + 14);
      for (let i = a; i <= b; i++) { const dx = x - px[i], dz = z - pz[i], d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }
    }
    if (bi < 0 || bd > 900) {
      const cx = Math.floor(x / HC), cz = Math.floor(z / HC);
      for (let ix = cx - 1; ix <= cx + 1; ix++) for (let iz = cz - 1; iz <= cz + 1; iz++) {
        const a = hash.get(hkey(ix, iz)); if (!a) continue;
        for (let q = 0; q < a.length; q++) { const i = a[q], dx = x - px[i], dz = z - pz[i], d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }
      }
    }
    if (bi < 0 || bd > 2500) return null;
    let i0 = bi; const al = (x - px[bi]) * tx[bi] + (z - pz[bi]) * tz[bi];
    if (al < 0 && bi > 0) i0 = bi - 1; if (i0 >= n - 1) i0 = n - 2;
    const ax = px[i0], az = pz[i0], bx = px[i0 + 1], bz = pz[i0 + 1];
    const t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / (DS * DS), 0, 1);
    const cx = ax + (bx - ax) * t, cz = az + (bz - az) * t;
    const ttx = tx[i0] + (tx[i0 + 1] - tx[i0]) * t, ttz = tz[i0] + (tz[i0 + 1] - tz[i0]) * t;
    out.i = i0; out.t = t; out.s = (i0 + t) * DS; out.d = Math.hypot(x - cx, z - cz);
    out.lat = (x - cx) * (-ttz) + (z - cz) * ttx; out.hw = hw * (wv[i0] + (wv[i0 + 1] - wv[i0]) * t); out.h = crown[bi] * Math.max(0, 1 - Math.abs(out.lat) / out.hw) + hh[i0] + (hh[i0 + 1] - hh[i0]) * t + clamp(out.lat, -FL, FL) * (bank[i0] + (bank[i0 + 1] - bank[i0]) * t); out.k = kk[bi]; out.surf = ss[bi];
    return out;
  }

  // ---- terrain grid
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < n; i++) { x0 = Math.min(x0, px[i]); x1 = Math.max(x1, px[i]); z0 = Math.min(z0, pz[i]); z1 = Math.max(z1, pz[i]); }
  const M = 380, G = 5; x0 -= M; x1 += M; z0 -= M; z1 += M;
  const nx = Math.ceil((x1 - x0) / G) + 1, nz = Math.ceil((z1 - z0) / G) + 1;
  // coarse distance field
  const CG = 20, cnx = Math.ceil((x1 - x0) / CG) + 2, cnz = Math.ceil((z1 - z0) / CG) + 2, cd = new Float32Array(cnx * cnz).fill(1e6);
  for (let i = 0; i < n; i += 4) {
    const ci = Math.floor((px[i] - x0) / CG), cj = Math.floor((pz[i] - z0) / CG), RR = 20;
    for (let a = Math.max(0, ci - RR); a <= Math.min(cnx - 1, ci + RR); a++) for (let b = Math.max(0, cj - RR); b <= Math.min(cnz - 1, cj + RR); b++) {
      const d = Math.hypot(x0 + a * CG - px[i], z0 + b * CG - pz[i]); const q = b * cnx + a; if (d < cd[q]) cd[q] = d;
    }
  }
  const coarse = (x, z) => {
    const fx = clamp((x - x0) / CG, 0, cnx - 1.001), fz = clamp((z - z0) / CG, 0, cnz - 1.001), ix = Math.floor(fx), iz = Math.floor(fz), u = fx - ix, v = fz - iz, q = iz * cnx + ix;
    return Math.min(420, (cd[q] * (1 - u) + cd[q + 1] * u) * (1 - v) + (cd[q + cnx] * (1 - u) + cd[q + cnx + 1] * u) * v);
  };
  const flatR = hw + 2.6, blend = 15;
  const gh = new Float32Array(nx * nz), gd = new Float32Array(nx * nz); const tmpN = {};
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + i * G, z = z0 + j * G; let H = base(x, z);
    const nr = nearest(x, z, -1, tmpN); const dist = nr ? nr.d : coarse(x, z);
    H += T.rim * sstep(110, 380, dist) * (0.5 + 0.9 * vnoise(x / 170, z / 170, seed + 3));
    if (nr) { const w = sstep(flatR, flatR + blend, nr.d), rh = nr.h - 0.15; H = rh + (H - rh) * w;
      const dd = dz[nr.i]; if (dd && (dd === 2 || Math.sign(nr.lat) === dd) && nr.d > hw + 2.8 && nr.d < hw + 9) H -= 0.75 * Math.sin((nr.d - hw - 2.8) / 6.2 * Math.PI);
      if (isBridge[nr.i] && nr.d < 13) H = Math.min(H, waterLevel - 0.6 + sstep(8, 13, nr.d) * 0.5); }
    gh[j * nx + i] = H; gd[j * nx + i] = dist;
  }
  const gridH = (x, z) => {
    const fx = clamp((x - x0) / G, 0, nx - 1.001), fz = clamp((z - z0) / G, 0, nz - 1.001), ix = Math.floor(fx), iz = Math.floor(fz), u = fx - ix, v = fz - iz, q = iz * nx + ix;
    return (gh[q] * (1 - u) + gh[q + 1] * u) * (1 - v) + (gh[q + nx] * (1 - u) + gh[q + nx + 1] * u) * v;
  };
  // ground height + info for physics; nr = result of nearest (or null)
  const ground = (x, z, nr) => {
    const g = gridH(x, z); if (!nr || nr.d > hw + 1.6) return g;
    const e = sstep(hw + 0.6, hw + 1.6, nr.d); return nr.h * (1 - e) + g * e;
  };

  // ---- pace notes
  const notes = [], corners = [];
  { let i = 8;
    while (i < n - 8) {
      if (Math.abs(kk[i]) > 0.009) {
        const sg = Math.sign(kk[i]); let j = i, pk = 0, pi = i, ang = 0;
        while (j < n - 2 && kk[j] * sg > 0.006) { const a = Math.abs(kk[j]); if (a > pk) { pk = a; pi = j; } ang += a * DS; j++; }
        if (ang > 0.2) {
          const rad = 1 / pk; const sev = rad < 13 ? 1 : rad < 20 ? 2 : rad < 32 ? 3 : rad < 50 ? 4 : rad < 78 ? 5 : 6;
          let text = (sg > 0 ? 'left ' : 'right ') + SEV_NAMES[sev];
          if (sev === 1) text = 'hairpin ' + (sg > 0 ? 'left' : 'right');
          if (ang > 1.7 && sev > 1) text += ' long';
          if ((pi - i) / Math.max(1, j - i) > 0.68 && sev < 5 && j - i > 12) text += ' tightens';
          const c = { s: i * DS, e: j * DS, apex: pi, dir: sg, sev, ang, text, kind: 'turn' };
          notes.push(c); corners.push(c);
        }
        i = j + 1;
      } else i++;
    }
    for (const s of jumps) notes.push({ s: s - 22, e: s, dir: 0, sev: 7, text: 'jump', kind: 'jump' });
    for (const s of dips) notes.push({ s: s - 22, e: s, dir: 0, sev: 7, text: 'dip', kind: 'dip' });
    for (const s of fords) notes.push({ s: s - 26, e: s, dir: 0, sev: 7, text: 'water', kind: 'water' });
    for (const q of hazards) notes.push({ s: q.s - 20, e: q.e, dir: 0, sev: 2, text: q.surf === 'puddle' ? 'standing water' : q.surf, kind: 'slip' });
    notes.push({ s: stage.len - 6, e: stage.len, dir: 0, sev: 7, text: 'finish', kind: 'finish' });
    const FN = { narrow: 'narrows', bumps: 'bumps', bridge: 'bridge', rail: 'over rails', grid: 'cattle grid', bump: 'speed bump' };
    for (const f of feats) if (FN[f.kind]) notes.push({ s: f.s - 24, e: f.e, dir: 0, sev: 7, text: FN[f.kind], kind: 'feat' });
    for (let i = 20, last = -99; i < n - 20; i++) if (hh[i - 5] + hh[i + 5] - 2 * hh[i] < -0.42 && i - last > 60 && !jumps.some(q => Math.abs(q - i * DS) < 40)) { last = i; notes.push({ s: i * DS - 26, e: i * DS, dir: 0, sev: 7, text: 'crest', kind: 'feat' }); for (const c of corners) if (c.s > i * DS && c.s < i * DS + 34) c.text = 'blind ' + c.text; }
    for (const c of corners) { if (feats.some(f => f.kind === 'offc' && c.apex * DS >= f.s && c.apex * DS <= f.e)) c.text += ' bad camber'; const wc = c.text.split(' ').length; if (c.sev <= 2 && wc < 4) c.text += " don't cut"; else if (wc < 4 && (c.apex * DS - c.s) / Math.max(4, c.e - c.s) < 0.3 && c.e - c.s > 30) c.text += ' opens'; if (c.sev <= 2 && surfNames[ss[c.apex]] === 'tarmac') kerbs.push([c.s, c.e, c.dir]); }
    notes.sort((a, b) => a.s - b.s);
    for (let q = 0; q < notes.length - 1; q++) {
      const a = notes[q], b = notes[q + 1];
      if (a.kind === 'turn' && b.kind === 'turn' && b.s - a.e < 14) a.into = true;
      if (b.kind === 'turn' && b.sev <= 2 && b.s - a.e > 110) b.caution = true;
    }
  }

  // ---- props
  const props = []; const tmp2 = {};
  const startI = 6, finishI = Math.floor(stage.len / DS);
  const side = (i, lat) => [px[i] - tz[i] * lat, pz[i] + tx[i] * lat];
  const tmp3 = {};
  const add = (t, x, z, s, r, soft, v, rot, near) => { if (r > 0 && t !== 'arch' && !(t === 'rail' && isBridge[near | 0])) { const q = nearest(x, z, -1, tmp3); if (q && q.d < hw + 0.75 + (soft ? 0 : r * 0.8)) return { }; } const p = { t, v, x, z, y: 0, s, rot: rot === undefined ? R() * 6.283 : rot, r, soft: !!soft, hit: false, si: near | 0 }; props.push(p); return p; };
  // flora
  { const C = 7, fl = world.flora;
    for (let zc = z0 + 20; zc < z1 - 20; zc += C) for (let xc = x0 + 20; xc < x1 - 20; xc += C) {
      const dq = coarse(xc, zc); if (dq > 270) continue;
      const x = xc + R() * C, z = zc + R() * C; const nr = nearest(x, z, -1, tmp2); const dist = nr ? nr.d : dq;
      if (dist < hw + 3.6) continue;
      const patch = sstep(0.32, 0.62, vnoise(x / 95, z / 95, seed + 21)); const far = dist > 130 ? 0.3 : 1; let rr = R();
      for (const f of fl) {
        const p = f[1] * 0.14 * far * (f[0] === 'rock' || f[0] === 'cactus' || f[0] === 'bush' || f[0] === 'acacia' || f[0] === 'crystal' ? 0.5 + patch * 0.5 : patch + 0.04);
        if (rr < p) {
          const y = gridH(x, z); if (y < waterLevel + 0.25) break;
          const t = f[0], s = 0.75 + R() * 0.6; const low = t === 'heather' || t === 'fern';
          const cr = dist > 75 || low ? 0 : t === 'rock' ? 0.75 * s : t === 'bush' ? 0.7 * s : t === 'cactus' ? 0.32 * s : t === 'crystal' ? 0.7 * s : t === 'toadstool' ? 0.55 * s : 0.3 * s;
          add(t, x, z, s, cr, t === 'bush', f[2], undefined, nr ? nr.i : Math.floor(clamp((z - pz[0]) / (pz[n - 1] - pz[0]), 0, 1) * (n - 1)));
          break;
        }
        rr -= p;
      }
    }
  }
  // corners: bales, signs, posts, spectators
  for (const c of corners) {
    const out = c.dir, a = c.apex, i0 = Math.floor(c.s / DS), i1 = Math.floor(c.e / DS);
    if (a * DS > stage.len + 20) continue;
    const railed = surfNames[ss[a]] === 'tarmac' && c.sev <= 3 && !stage.off;
    if (railed) for (let i = i0; i <= i1; i++) { const [x, z] = side(i, out * (hw + 2.15)); add('rail', x, z, 1, 0.45, false, 0, th[i], i).tall = 1; }
    if (c.sev <= 3) {
      if (!railed) for (let q = -2; q <= 2; q++) { const i = clamp(a + q * 1, 2, n - 3); const [x, z] = side(i, out * (hw + 2.4)); add('bale', x, z, 1, 0.62, false, 0, th[i], i); }
      const si = Math.max(2, i0 - 9); const [sx, sz] = side(si, out * (hw + 1.5)); add('sign', sx, sz, 1, 0.3, true, c.dir > 0 ? 'L' : 'R', th[si], si);
    }
    if (c.sev <= 4) for (let i = i0; i <= i1; i += 4) { const [x, z] = side(i, out * (hw + 0.9)); add('post', x, z, 1, 0.12, true, 0, th[i], i); }
    if (c.sev <= 3 && R() < 0.75) {
      const cnt = 5 + Math.floor(R() * 9);
      for (let q = 0; q < cnt; q++) { const i = clamp(a + Math.floor((R() - 0.5) * 10), 2, n - 3); const [x, z] = side(i, out * (hw + 4 + R() * 4)); add('fan', x, z, 0.9 + R() * 0.25, 0.3, false, Math.floor(R() * 8), th[i] + (out > 0 ? -1.57 : 1.57), i); }
    }
  }
  // arches & split boards
  const splits = [Math.floor(finishI / 3), Math.floor(finishI * 2 / 3)];
  for (const [i, v] of [[startI + 4, 'start'], [finishI, 'finish'], [splits[0], 'split'], [splits[1], 'split']]) {
    const p = add('arch', px[i], pz[i], 1, 0, false, v, th[i], i); p.hw = hw;
    if (v !== 'split') for (const sd of [-1, 1]) { const [x, z] = side(i, sd * (hw + 1.3)); add('pole', x, z, 1, 0.3, false, 0, 0, i); }
  }
  for (let q = 0; q < 14; q++) { const i = finishI + 4 + Math.floor(R() * 14), sd = R() < 0.5 ? -1 : 1; const [x, z] = side(i, sd * (hw + 3.5 + R() * 4)); add('fan', x, z, 1, 0.3, false, Math.floor(R() * 8), th[i] + (sd > 0 ? -1.57 : 1.57), i); }
  // extras
  const ex = world.extras || [];
  if (ex.includes('sheep')) for (let f = 0; f < stage.len / 260; f++) {
    const i = Math.floor(30 + R() * (finishI - 60)), sd = R() < 0.5 ? -1 : 1, d0 = hw + 5 + R() * 30;
    for (let q = 0; q < 4 + R() * 6; q++) { const [x, z] = side(clamp(i + Math.floor(R() * 8), 2, n - 3), sd * (d0 + R() * 10)); add('sheep', x, z, 0.9 + R() * 0.3, 0.42, false, 0, undefined, i); }
  }
  if (ex.includes('golfflag')) for (let f = 0; f < stage.len / 300; f++) {
    const i = Math.floor(30 + R() * (finishI - 60)), sd = R() < 0.5 ? -1 : 1; const [x, z] = side(i, sd * (hw + 4 + R() * 8)); add('golfflag', x, z, 1, 0.08, true, 0, undefined, i);
  }
  if (ex.includes('lantern')) for (let i = 30; i < finishI; i += 22) { const sd = (i / 22 | 0) % 2 ? -1 : 1; const [x, z] = side(i, sd * (hw + 1.5)); add('lantern', x, z, 1, 0.3, false, 0, th[i], i); }
  // grass tufts (visual only)
  if (world.tuft !== null && world.tuft !== undefined) for (let i = 4; i < n - 4; i += 1) for (let q = 0; q < 5; q++) {
    const sd = R() < 0.5 ? -1 : 1, lat = hw + 1.4 + R() * R() * 26; const [x, z] = side(i, sd * lat); const nr = nearest(x, z, i, tmp2);
    if (nr && nr.d > hw + 1.2) add('tuft', x + R(), z + R(), 0.7 + R() * 0.9, 0, false, 0, undefined, i);
  }
  // ---- extra scenery
  { const straight = (i0, len) => { for (let j = i0; j < i0 + len; j++) if (j >= n - 2 || Math.abs(kk[j]) > 0.006) return false; return true; }, sdr = () => R() < 0.5 ? -1 : 1, ri = () => Math.floor(30 + R() * (finishI - 60));
    for (let i = 40; i < finishI - 30; i += 24) { if (R() < 0.45 || stage.off || !straight(i, 12)) continue; const sd = sdr(), wall = WALLS[wid] && R() < 0.6, cnt = 7 + Math.floor(R() * 6);
      for (let q = 0; q < cnt; q++) { const j = i + q, [x, z] = side(j, sd * (hw + 2.3)); add(wall ? 'wall' : 'fence', x, z, 1, 0.55, !wall, 0, th[j], j).tall = 1; } }
    for (const c of corners) { const i0 = Math.floor(c.s / DS), a = c.apex; if (a * DS > stage.len) continue;
      if (c.sev <= 2) { const [x, z] = side(a, -c.dir * (hw + 0.95)); add('tyres', x, z, 1, 0.5, true, 0, 0, a); }
      if (c.sev <= 3) for (const q of [2, 5, 8]) { const j = Math.max(2, i0 - q), [x, z] = side(j, -c.dir * (hw + 0.85)); add('cone', x, z, 1, 0.2, true, 0, 0, j); }
      if (c.sev === 4 || c.sev === 5) { const [x, z] = side(a, c.dir * (hw + 2.7)); add('board', x, z, 1, 0.9, false, Math.floor(R() * 4), th[a], a); }
      if (c.caution) { const j = Math.max(2, i0 - 14), [x, z] = side(j, -c.dir * (hw + 1.4)); add('csign', x, z, 1, 0.25, true, 0, th[j], j); } }
    for (let i = 120; i < finishI - 40; i += 200) { const sd = sdr(), [x, z] = side(i, sd * (hw + 3.2)); add('fan', x, z, 1, 0.3, false, 5, th[i] + (sd > 0 ? -1.57 : 1.57), i); if (R() < 0.5) { const [x2, z2] = side(i + 2, sd * (hw + 6)); add('tent', x2, z2, 1, 1.7, false, Math.floor(R() * 4), th[i], i).tall = 3; } }
    for (const i of [startI + 2, finishI + 6]) for (const sd of [-1, 1]) { const [x, z] = side(i, sd * (hw + 5.5)); add('tent', x, z, 1, 1.7, false, sd > 0 ? 1 : 2, th[i], i).tall = 3; }
    for (let q = 0; q < 3; q++) { const i = startI + 9 + q * 4, [x, z] = side(i, -(hw + 6.5 + (q % 2) * 2)); add('van', x, z, 1, 1.7, false, q, th[i] + 0.3, i).tall = 3; }
    if (world.flora.some(f => f[0] === 'pine' || f[0] === 'spruce' || f[0] === 'oak')) for (let q = 0; q < stage.len / 250; q++) { const i = ri(), [x, z] = side(i, sdr() * (hw + 3 + R() * 6)); add('log', x, z, 0.8 + R() * 0.5, 0.7, false, 0, undefined, i); }
    for (let q = 0; q < 5; q++) { const i = ri(), [x, z] = side(i, sdr() * (hw + 24 + R() * 55)); add('house', x, z, 1, 4.2, false, world.id, undefined, i).tall = 8; }
    for (let q = 0; q < 2; q++) { const i = ri(), [x, z] = side(i, sdr() * (hw + 30 + R() * 45)); add('landmark', x, z, 1, 2.4, false, LANDMARK[wid], th[i], i).tall = 25; }
    for (let q = 0; q < 3; q++) { const i0 = ri(), sd = sdr(); for (let j = i0; j < Math.min(finishI, i0 + 90); j += 18) { const [x, z] = side(j, sd * (hw + 4.6)); add('upole', x, z, 1, 0.22, false, 0, th[j], j).tall = 9; } }
    for (let f = 0; f < stage.len / 350; f++) { const i = ri(), sd = sdr(), d0 = hw + 8 + R() * 28; for (let q = 0; q < 3 + R() * 4; q++) { const [x, z] = side(clamp(i + Math.floor(R() * 8), 2, n - 3), sd * (d0 + R() * 9)); add('animal', x, z, 0.9 + R() * 0.25, 0.5, false, ANIMALS[wid], undefined, i); } }
    if (world.tuft !== null && world.tuft !== undefined) for (let f = 0; f < stage.len / 45; f++) { const i = ri(), sd = sdr(), d0 = hw + 3 + R() * 26, v = Math.floor(R() * 4); for (let q = 0; q < 9; q++) { const [x, z] = side(clamp(i + Math.floor(R() * 3), 2, n - 3), sd * (d0 + R() * 3)); add('flower', x + R(), z + R(), 0.7 + R() * 0.6, 0, false, v, undefined, i); } }
    if (waterLevel > -1e5) for (let q = 0; q < 1500; q++) { const i = Math.floor(R() * (n - 4)) + 2, [x, z] = side(i, sdr() * (hw + 3 + R() * 55)), g = gridH(x, z); if (g < waterLevel + 0.3 && g > waterLevel - 0.3) add('reed', x, z, 0.8 + R() * 0.7, 0, false, 0, undefined, i); }
    for (let i = 10; i < finishI; i += 14) if (surfNames[ss[i]] === 'snow') for (const sd of [-1, 1]) { const [x, z] = side(i, sd * (hw + 0.95)); add('spole', x, z, 1, 0.1, true, 0, 0, i); }
    for (let i = 6; i < n - 6; i += 2) { const sd = sdr(), [x, z] = side(i, sd * (hw + 0.9 + R() * 2.2)); add('pebble', x + R(), z + R(), 0.5 + R() * 1.2, 0, false, 0, undefined, i); }
    if (world.flora.some(f => f[0] === 'pine' || f[0] === 'spruce' || f[0] === 'oak' || f[0] === 'birch')) for (let q = 0; q < stage.len / 60; q++) { const i = ri(), [x, z] = side(i, sdr() * (hw + 3.5 + R() * 14)); add('stump', x, z, 0.7 + R() * 0.7, 0, false, 0, undefined, i); }
    // road furniture
    for (const c of corners) { const i0 = Math.floor(c.s / DS), i1 = Math.floor(c.e / DS), a = c.apex; if (a * DS > stage.len) continue;
      if (c.sev <= 3) for (let i = i0 + 1; i <= i1; i += 3) { const [x, z] = side(i, c.dir * (hw * wv[i] + 3.1)); add('chev', x, z, 1, 0.3, true, 0, th[i], i); }
      if (c.sev <= 1 && (wid === 'jpn' || wid === 'fra' || wid === 'sco')) { const [x, z] = side(a, c.dir * (hw * wv[a] + 1.7)); add('mirror', x, z, 1, 0.15, true, 0, th[a] + (c.dir > 0 ? 1.57 : -1.57), a); }
      if (c.sev <= 3 && props.some(p => p.t === 'fan' && Math.abs(p.si - a) < 8)) for (let i = a - 5; i <= a + 5; i++) { const j = clamp(i, 2, n - 3), [x, z] = side(j, c.dir * (hw * wv[j] + 3.5)); add('tape', x, z, 1, 0, false, 0, th[j], j); } }
    for (let i = 250; i < finishI; i += 250) { const [x, z] = side(i, hw + 1.7); add('kmstone', x, z, 1, 0.25, false, i / 250, th[i], i); }
    for (let i = 30; i < finishI; i += 16) if (Math.abs(kk[i]) < 0.006 && (surfNames[ss[i]] === 'tarmac')) for (const sd of [-1, 1]) { const [x, z] = side(i, sd * (hw * wv[i] + 0.95)); add('post', x, z, 1, 0.12, true, 0, th[i], i); }
    for (const f of feats) { const i = clamp(Math.floor(f.s / DS), 3, n - 4), j = clamp(Math.floor(f.e / DS), 3, n - 4);
      if (f.kind === 'narrow') for (const q of [i, j]) for (const sd of [-1, 1]) { const [x, z] = side(q, sd * (hw + 0.6)); add('spole', x, z, 1, 0.1, true, 0, 0, q); }
      else if (f.kind === 'bridge') for (let q = i; q <= j; q++) for (const sd of [-1, 1]) { const [x, z] = side(q, sd * (hw * wv[q] + 1.2)); const p = add('rail', x, z, 1, 0.3, false, 0, th[q], q); p.tall = 1.2; p.deck = 1; }
      else if (f.kind === 'rail') for (const sd of [-1, 1]) { const [x, z] = side(i - 2, sd * (hw + 1.6)); add('xsign', x, z, 1, 0.2, false, 0, th[i], i); }
      else if (f.kind === 'grid') for (const sd of [-1, 1]) { const [x, z] = side(i, sd * (hw + 1.3)); add('gpost', x, z, 1, 0.2, false, 0, th[i], i); }
      else if (f.kind === 'bump') { const [x, z] = side(i - 15, hw + 1.5); add('jsign', x, z, 1, 0.25, true, 0, th[i], i); }
      else if (f.kind === 'ditch') { const sd = f.sd === 2 ? 1 : f.sd, [x, z] = side(i, sd * (hw + 4.2)); add('culvert', x, z, 1, 0, false, 0, th[i], i); } }
    for (let q = 0; q < stage.len / 500; q++) { const i = ri(); if (!str8(i - 6, 12) || isBridge[i]) continue; const sd = sdr(); feats.push({ s: i * DS, e: i * DS, kind: 'bay', sd }); const [x, z] = side(i + 4, sd * (hw + 3.3)); add('ppsign', x, z, 1, 0.2, true, 0, th[i], i); if (R() < 0.6) { const [x2, z2] = side(i, sd * (hw + 4.6)); add('pcar', x2, z2, 1, 1.3, false, Math.floor(R() * 5), th[i] + (R() - 0.5) * 0.3, i).tall = 2; } }
    for (let q = 0; q < stage.len / 600; q++) { const i = ri(); if (!isBridge[i]) feats.push({ s: i * DS, e: i * DS, kind: 'stub', sd: sdr() }); }
    if (wid === 'usa') for (let i = 20; i < finishI; i += 12) if (surfNames[ss[i]] === 'tarmac') { const [x, z] = side(i, ((i / 12) % 2 ? 1 : -1) * (hw * wv[i] + 1.3)); add('lampb', x, z, 1, 0.15, true, 0, 0, i); }
    for (const d of [300, 200, 100]) { const i = finishI - d / DS; if (i > 20) { const [x, z] = side(i, hw + 1.5); add('dboard', x, z, 1, 0.25, true, d / 100, th[i], i); } }
    for (const q of jumps) { const i = Math.max(2, Math.floor((q - 44) / DS)), [x, z] = side(i, -(hw + 1.5)); add('jsign', x, z, 1, 0.25, true, 0, th[i], i); }
  }
  for (const p of props) { if (!p.t) continue; const nr = nearest(p.x, p.z, p.si, tmp2); p.y = p.deck ? hh[p.si] : ground(p.x, p.z, nr); }
  // collider hash
  const PC = 12, phash = new Map();
  for (const p of props) if (p.r > 0) { const k = hkey(Math.floor(p.x / PC), Math.floor(p.z / PC)); let a = phash.get(k); if (!a) phash.set(k, a = []); a.push(p); }
  const addCollider = (x, z, r, soft, t = 'tree') => { const k = hkey(Math.floor(x / PC), Math.floor(z / PC)); let a = phash.get(k); if (!a) phash.set(k, a = []); a.push({ t, x, z, y: ground(x, z, nearest(x, z, -1, tmp2)), s: 1, rot: 0, r, soft: !!soft, hit: false, si: 0 }); };
  const nearProps = (x, z, cb) => { const cx = Math.floor(x / PC), cz = Math.floor(z / PC); for (let ix = cx - 1; ix <= cx + 1; ix++) for (let iz = cz - 1; iz <= cz + 1; iz++) { const a = phash.get(hkey(ix, iz)); if (a) for (let q = 0; q < a.length; q++) cb(a[q]); } };

  const wet = WXD.wet || 0, dynamic = stage.wx === 'dynamic';
  return { stage, world, n, px, pz, tx, tz, th, k: kk, h: hh, ss, surfNames, hw, DS, len: stage.len, startI, finishI, splits, jumps, notes, corners, props, nearProps, addCollider,
    nearest, ground, gridH, coarse, gh, gd, nx, nz, x0, z0, G, waterLevel, wet, wv, crown, capF, dz, isBridge, feats, kerbs, frost: surfNames.includes('tarmac') && (stage.tod === 'dawn' || stage.tod === 'night') && ['fra', 'swe', 'sco', 'fin', 'jpn', 'nor', 'can', 'isl', 'irl'].includes(wid) && !WXD.wet || (!!WXD.frost && surfNames.includes('tarmac')), wetK: dynamic ? 0.5 : (WXD.wk || 1) * (WXD.burst ? 0.7 : WXD.build ? 0.75 : 1), wxT, dynamic, bank, hazards, fords, dips, offSurf: world.off,
    surfOf: (nr) => (nr && nr.d < nr.hw + 0.7) ? surfNames[nr.surf] : world.off };
}

// Ideal speed profile for a parameter set. Returns {v, time}
export function speedProfile(tr, P, pace = 1) {
  const n = tr.n, v = new Float32Array(n), g = 9.81;
  const mus = tr.surfNames.map(nm => SURF[nm].mu * P.grip * P.tireMul(nm, tr.wet, tr.wetK));
  for (let i = 0; i < n; i++) { const mu = mus[tr.ss[i]]; v[i] = Math.min(P.vtop, Math.sqrt(mu * g * 0.86 / Math.max(Math.abs(tr.k[i]), 1e-4))) * pace * tr.capF[i]; }
  for (let i = n - 2; i >= 0; i--) { const b = Math.min(P.brake, mus[tr.ss[i]] * g) * 0.7; v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * b * DS)); }
  v[0] = Math.min(v[0], 2);
  for (let i = 1; i < n; i++) { const a = Math.max(0.4, Math.min(P.accel, mus[tr.ss[i]] * g * 0.9) * (1 - Math.pow(v[i - 1] / (P.vtop * 1.02), 2)) - 0.6); v[i] = Math.min(v[i], Math.sqrt(v[i - 1] * v[i - 1] + 2 * a * DS)); }
  let time = 0; const cum = new Float32Array(n);
  for (let i = tr.startI; i < tr.finishI; i++) { time += DS / Math.max(v[i], 1.5); cum[i + 1] = time; }
  return { v, time, cum };
}
