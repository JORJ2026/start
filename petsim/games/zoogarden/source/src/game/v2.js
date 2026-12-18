'use strict';
/* ===== Release 1: wearables, beds, new toys, laser pointer, attributes ===== */
const gm = hex => lin(hex);
const XF = (g, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => geoXform(g, m4.trs(p, r, s));
const SPH = (p, s, r) => XF(gSphere(16, 10), p, r || [0, 0, 0], typeof s === 'number' ? [s, s, s] : s);
const CYL = (r1, r2, h, p, rot, seg = 22, caps = true, s) => XF(gCylinder(r1, r2, h, seg, caps), p, rot, s);
const BOXG = (w, h, d, p, rot, r = 0.01) => XF(gRoundBox(w, h, d, Math.min(r, w * 0.4, h * 0.4, d * 0.4), 2), p, rot);
const TORG = (R, r, p, rot, s) => XF(gTorus(R, r, 28, 8), p, rot, s);
/* ---------- wearable support ---------- */
function wearSlots(rig) { return rig.kind === 'quad' || rig.kind === 'bird' ? ['head', 'face', 'neck', 'body', 'back'] : rig.kind === 'snake' ? ['head', 'face', 'neck'] : []; }
function headMetrics(rig) {
  const P = rig.P; if (rig.kind === 'quad') return { H: P.headR, hx: P.headR * (P.headLen || 1), hz: P.headR * (P.headW || 1), top: P.headR, eyeY: P.headR * 0.22, nose: P.headR * (P.headLen || 1) + P.snoutL * 0.9, noseY: -P.headR * 0.12 };
  if (rig.kind === 'bird') return { H: P.hr, hx: P.hr * 1.08, hz: P.hr * 0.95, top: P.hr, eyeY: P.hr * 0.12, nose: P.hr * 1.1, noseY: -P.hr * 0.1 };
  const H = P.r * 1.25; return { H, hx: P.headL * 0.45, hz: H * 0.8, top: P.r * 0.7, eyeY: P.r * 0.35, nose: P.headL * 0.5, noseY: 0 };
}
function bodyMetrics(rig) { const P = rig.P; return rig.kind === 'quad' ? { L: P.L, g: P.girth, W: P.width || 1 } : { L: P.bl, g: P.bg, W: 1 }; }
function buildWear(R, Q, rig, it) {
  if (!wearSlots(rig).includes(it.slot)) return null;
  const B = rig._wb || (rig._wb = new Builder(R, Q)); if (!rig._wbD) { rig._wbD = true; const d0 = rig.dispose; rig.dispose = () => { d0 && d0(); B.dispose(); }; }
  const c1 = gm(it.c1), c2 = gm(it.c2); const M = (c, o) => mat(Object.assign({ color: c, rough: 0.7 }, o || {}));
  const hm = headMetrics(rig); const H = hm.H; const root = new Node('wear_' + it.wtype); const add = (par, g, m) => B.add(par, g, m);
  const gold = M(gm('#e0b030'), { metal: 0.9, rough: 0.3 }); const dark = M(gm('#15171c'), { rough: 0.25, clear: 0.6 });
  const snake = rig.kind === 'snake'; const ty = snake ? -hm.top * 0.4 : 0; const T = hm.top + ty;
  const head = rig.head;
  switch (it.wtype) {
    case 'partyhat': { head.add(root); add(root, CYL(H * 0.6, H * 0.03, H * 1.5, [0, T, 0], [0, 0, -0.18]), M(c1)); add(root, TORG(H * 0.5, H * 0.05, [0, T + H * 0.05, 0], [0, 0, -0.18]), M(c2)); add(root, SPH([-H * 0.2, T + H * 1.45, 0], H * 0.12), M(c2)); break; }
    case 'tophat': { head.add(root); add(root, CYL(H * 0.95, H * 0.95, H * 0.07, [0, T - H * 0.05, 0]), M(c1)); add(root, CYL(H * 0.6, H * 0.6, H * 1.0, [0, T, 0]), M(c1)); add(root, CYL(H * 0.62, H * 0.62, H * 0.2, [0, T + H * 0.05, 0]), M(c2)); break; }
    case 'crown': { head.add(root); add(root, CYL(H * 0.72, H * 0.72, H * 0.3, [0, T - H * 0.05, 0], [0, 0, 0], 24, false), Object.assign(M(c1, { metal: 0.85, rough: 0.28 }), { doubleSided: true })); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(root, CYL(H * 0.1, 0.0001, H * 0.35, [Math.cos(a) * H * 0.72, T + H * 0.25, Math.sin(a) * H * 0.72]), M(c1, { metal: 0.85, rough: 0.28 })); add(root, SPH([Math.cos(a) * H * 0.72, T + H * 0.62, Math.sin(a) * H * 0.72], H * 0.07), M(c2, { rough: 0.2, clear: 1 })); } break; }
    case 'beanie': { head.add(root); add(root, SPH([-H * 0.05, T - H * 0.3, 0], [H * 1.05, H * 0.62, H * 1.0]), M(c1, { rough: 0.95 })); add(root, TORG(H * 0.9, H * 0.12, [-H * 0.05, T - H * 0.3, 0], [0, 0, 0], [1, 1, 1]), M(c2, { rough: 0.95 })); add(root, SPH([-H * 0.05, T + H * 0.32, 0], H * 0.2), M(c2, { rough: 0.95 })); break; }
    case 'headbow': { head.add(root); const z = H * 0.52; add(root, SPH([-H * 0.05, T * 0.98, z], [H * 0.34, H * 0.2, H * 0.32], [0, 0, 0]), M(c1)); add(root, SPH([-H * 0.05, T * 0.98, z + H * 0.55], [H * 0.34, H * 0.2, H * 0.32]), M(c1)); add(root, SPH([-H * 0.05, T * 0.98, z + H * 0.27], H * 0.14), M(c2)); break; }
    case 'flowers': { head.add(root); add(root, TORG(H * 0.82, H * 0.06, [-H * 0.08, T * 0.8, 0], [-0.1, 0, 0]), M(gm('#3f8f4a'))); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const p = [-H * 0.08 + Math.cos(a) * H * 0.82, T * 0.8 + Math.sin(a) * 0, Math.sin(a) * H * 0.82]; add(root, SPH(p, H * 0.15), M(i % 2 ? c1 : c2)); add(root, SPH([p[0], p[1] + H * 0.04, p[2]], H * 0.06), M(gm('#ffd23f'))); } break; }
    case 'cowboy': { head.add(root); add(root, CYL(H * 1.5, H * 1.5, H * 0.05, [0, T - H * 0.08, 0], [0, 0, 0], 28, true, [1, 1, 0.9]), M(c1, { rough: 0.85 })); add(root, CYL(H * 0.62, H * 0.55, H * 0.7, [0, T - H * 0.05, 0]), M(c1, { rough: 0.85 })); add(root, CYL(H * 0.64, H * 0.64, H * 0.12, [0, T, 0]), M(c2)); break; }
    case 'wizard': { head.add(root); add(root, CYL(H * 1.0, H * 1.0, H * 0.05, [0, T - H * 0.05, 0], [0, 0, 0], 26), M(c1)); add(root, CYL(H * 0.72, 0.0001, H * 2.1, [0, T, 0], [0, 0, -0.12]), M(c1)); for (let i = 0; i < 4; i++) { const a = i * 1.7; add(root, SPH([Math.cos(a) * H * 0.4 - H * 0.1, T + H * (0.4 + i * 0.35), Math.sin(a) * H * 0.4], H * 0.08), M(c2, { emissive: [0.6, 0.55, 0.2] })); } break; }
    case 'santa': { head.add(root); add(root, CYL(H * 0.8, H * 0.1, H * 1.3, [-H * 0.05, T - H * 0.1, 0], [0, 0, 0.25]), M(c1, { rough: 0.9 })); add(root, TORG(H * 0.8, H * 0.14, [-H * 0.05, T - H * 0.08, 0], [0, 0, 0]), M(c2, { rough: 1 })); add(root, SPH([H * 0.28, T + H * 1.15, 0], H * 0.16), M(c2, { rough: 1 })); break; }
    case 'pirate': { head.add(root); add(root, SPH([0, T - H * 0.05, 0], [H * 1.25, H * 0.5, H * 1.05]), M(c1)); add(root, TORG(H * 0.9, H * 0.07, [0, T - H * 0.2, 0]), M(c2)); add(root, SPH([H * 0.5, T + H * 0.1, 0], [H * 0.04, H * 0.16, H * 0.16]), M(gm('#f3efe6'))); break; }
    case 'chef': { head.add(root); add(root, CYL(H * 0.62, H * 0.62, H * 0.9, [0, T - H * 0.02, 0]), M(gm('#f6f4ee'), { rough: 0.95 })); add(root, SPH([0, T + H * 1.0, 0], [H * 0.85, H * 0.5, H * 0.85]), M(gm('#f6f4ee'), { rough: 0.95 })); add(root, CYL(H * 0.64, H * 0.64, H * 0.12, [0, T, 0]), M(c1)); break; }
    case 'halo': { head.add(root); add(root, TORG(H * 0.7, H * 0.06, [-H * 0.1, T + H * 0.9, 0], [0, 0, 0.1]), M(c1, { metal: 0.9, rough: 0.2, emissive: [0.9, 0.7, 0.2] })); break; }
    case 'shades': case 'glasses': { head.add(root); const ex = hm.hx * 0.78, ez = hm.hz * 0.46, ey = hm.eyeY + ty * 0 + H * 0.04; for (const s of [1, -1]) { if (it.wtype === 'shades') add(root, CYL(H * 0.34, H * 0.34, H * 0.05, [ex, ey, s * ez], [0, 0, PI / 2], 20, true, [1, 1, 0.9]), M(c1, { rough: 0.1, clear: 1 })); else add(root, TORG(H * 0.3, H * 0.04, [ex, ey, s * ez], [0, 0, PI / 2]), M(c1, { metal: 0.6, rough: 0.3 })); add(root, CYL(H * 0.02, H * 0.02, hm.hx * 0.7, [ex - hm.hx * 0.7, ey, s * ez * 1.8], [0, 0, -PI / 2]), M(c2)); } add(root, CYL(H * 0.025, H * 0.025, ez * 2, [ex, ey + H * 0.05, -ez], [PI / 2, 0, 0]), M(c2, { metal: 0.6 })); break; }
    case 'monocle': { head.add(root); const ex = hm.hx * 0.78, ez = hm.hz * 0.46, ey = hm.eyeY; add(root, TORG(H * 0.3, H * 0.035, [ex, ey, ez], [0, 0, PI / 2]), M(c1, { metal: 0.9, rough: 0.25 })); add(root, CYL(H * 0.28, H * 0.28, H * 0.01, [ex, ey, ez], [0, 0, PI / 2]), M(gm('#cfe9ff'), { opacity: 0.35, transparent: true, rough: 0.05 })); add(root, CYL(H * 0.012, H * 0.012, H * 1.2, [ex - H * 0.05, ey - H * 0.3, ez], [0, 0, 0.2]), M(c2, { metal: 0.8 })); break; }
    case 'stache': { head.add(root); const nx = hm.nose, ny = hm.noseY - H * 0.15; for (const s of [1, -1]) add(root, SPH([nx - H * 0.2, ny, s * H * 0.25], [H * 0.12, H * 0.07, H * 0.3], [0, s * 0.2, 0]), M(c1, { rough: 0.95 })); break; }
    case 'bowtie': case 'bandana': case 'scarf': case 'medal': {
      const par = rig.kind === 'quad' ? rig.body : head; root.pos = [0, 0, 0]; par.add(root); let ax = [0, 0, 0], r0 = H * 0.8, dn = [0, 0, 0];
      if (rig.kind === 'quad') { const P = rig.P, d = rig.neckDir; r0 = P.neckR * 1.2 * (P.width || 1); const dv = v3.sub([0, -1, 0], v3.scale(d, v3.dot([0, -1, 0], d))); dn = v3.scale(v3.norm(dv), r0 * 0.95); root.pos = v3.add(rig.neckMid, dn); ax = rig.neckMid; }
      else { root.pos = [-H * 0.25, -H * 0.85, 0]; r0 = H * 0.8; }
      if (it.wtype === 'bowtie') { for (const s of [1, -1]) add(root, SPH([0, 0, s * r0 * 0.55], [r0 * 0.38, r0 * 0.3, r0 * 0.5], [0, 0, 0]), M(c1)); add(root, SPH([0, 0, 0], r0 * 0.2), M(c2)); }
      else if (it.wtype === 'bandana') { add(root, CYL(r0 * 1.1, 0.0001, r0 * 1.2, [0, 0, 0], [PI, 0, 0], 3, true, [0.45, 1, 1.4]), Object.assign(M(c1, { rough: 0.95 }), { doubleSided: true })); add(root, SPH([0, r0 * 0.3 - r0 * 0.9, 0], r0 * 0.06), M(c2)); }
      else if (it.wtype === 'scarf') { if (rig.kind === 'quad') { const n = new Node('scarfring', rig.builder.mesh(XF(gTorus(rig.P.neckR * 1.22 * (rig.P.width || 1), rig.P.neckR * 0.3, 28, 10), [0, 0, 0], [0, 0, PI / 2])), M(c1, { rough: 0.95 })); n.pos = rig.neckMid; n.rot = eulerFromDir(rig.neckDir); n.scl = [1, 1, rig.P.width * 1.05]; rig.body.add(n); rig.mats.push(n.mat); } else add(root, TORG(H * 0.7, H * 0.2, [0, H * 0.2, 0], [0, 0, 0]), M(c1, { rough: 0.95 })); add(root, SPH([0, -r0 * 0.7, r0 * 0.1], [r0 * 0.28, r0 * 0.8, r0 * 0.22]), M(c2, { rough: 0.95 })); }
      else { add(root, SPH([0, -r0 * 0.25, 0], [r0 * 0.1, r0 * 0.4, r0 * 0.4]), M(gm('#d9a520'), { metal: 0.95, rough: 0.25 })); add(root, SPH([0, r0 * 0.12, 0], [r0 * 0.12, r0 * 0.25, r0 * 0.25]), M(c1, { rough: 0.5 })); add(root, SPH([0, -r0 * 0.25, 0], [r0 * 0.12, r0 * 0.18, r0 * 0.18]), M(c2, { metal: 0.9, rough: 0.2 })); }
      break; }
    case 'sweater': case 'cape': case 'tutu': case 'wings': case 'backpack': {
      const b = bodyMetrics(rig); const { L, g, W } = b; rig.body.add(root);
      if (it.wtype === 'sweater') { const x0 = -L * 0.1, len = L * 0.55; const dbl = o => Object.assign(M(o, { rough: 1 }), { doubleSided: true }); add(root, CYL(g * 1.22, g * 1.22, len, [x0, 0, 0], [0, 0, -PI / 2], 28, false, [1, 1, W]), dbl(c1)); add(root, CYL(g * 1.23, g * 1.23, L * 0.05, [x0 + len, 0, 0], [0, 0, -PI / 2], 28, false, [1, 1, W]), dbl(c2)); add(root, CYL(g * 1.23, g * 1.23, L * 0.04, [x0 - L * 0.04, 0, 0], [0, 0, -PI / 2], 28, false, [1, 1, W]), dbl(c2)); }
      else if (it.wtype === 'cape') { { const cm = Object.assign(M(c1, { rough: 0.8 }), { doubleSided: true }); add(root, SPH([-L * 0.02, g * 0.8, 0], [L * 0.34, g * 0.2, g * W * 1.12]), cm); for (const q of [1, -1]) add(root, SPH([-L * 0.05, g * 0.3, q * g * W * 1.05], [L * 0.32, g * 0.55, g * 0.06], [q * 0.12, 0, 0]), cm); } add(root, SPH([L * 0.3, g * 0.98, 0], [g * 0.1, g * 0.1, g * 0.1]), M(c2, { metal: 0.9, rough: 0.25 })); add(root, SPH([-L * 0.4, g * 0.3, 0], [L * 0.12, g * 0.5, g * W * 0.9]), M(c1, { rough: 0.8 })); }
      else if (it.wtype === 'tutu') { for (let k = 0; k < 3; k++) add(root, TORG(g * (1.05 + k * 0.09), g * 0.1, [-L * 0.2, -g * 0.1 - k * g * 0.07, 0], [0, 0, PI / 2], [1, 1, W]), M(k % 2 ? c1 : c2, { rough: 0.95 })); }
      else if (it.wtype === 'wings') { for (const s of [1, -1]) { add(root, SPH([L * 0.05, g * 1.3, s * g * W * 1.15], [g * 0.15, g * 1.15, g * 0.5], [s * 0.5, 0, 0]), M(c1, { rough: 0.75, emissive: [0.05, 0.05, 0.08] })); add(root, SPH([-L * 0.04, g * 1.1, s * g * W * 1.0], [g * 0.1, g * 0.8, g * 0.4], [s * 0.45, 0, 0]), M(c2, { rough: 0.75 })); } }
      else { add(root, BOXG(L * 0.22, g * 0.9, g * W * 0.9, [L * 0.02, g * 1.2, 0], [0, 0, 0], g * 0.12), M(c1, { rough: 0.8 })); add(root, BOXG(L * 0.24, g * 0.3, g * W * 0.95, [L * 0.02, g * 1.55, 0], [0, 0, 0], g * 0.1), M(c2, { rough: 0.8 })); for (const s of [1, -1]) add(root, CYL(g * 0.05, g * 0.05, g * 1.9, [L * 0.12, -g * 0.9, s * g * W * 0.55], [0, 0, -0.1], 8), M(c2)); }
      break; }
    default: return null;
  }
  rig.wearNodes = rig.wearNodes || []; rig.wearNodes.push(root); return root;
}
function applyWear(g, scene) {
  const pet = scene.pet; if (!pet || scene.kind !== 'pet' || !pet.wear) return;
  for (const slot of Object.keys(pet.wear)) { const it = ITEM_BY_ID[pet.wear[slot]]; if (!it || it.cat !== 'wear') continue; try { buildWear(g.R, g.Q, scene.rig, it); } catch (e) { console.error('wear', it.id, e); } }
}
/* ---------- beds ---------- */
function buildBed(E, env, it, size, rigKind) {
  const root = env.root; const D = clamp(size * 1.45, 0.06, 2.2); const bed = new Node('petbed'); const pos = env.spots.bed || [0, 0, 0]; bed.pos = [pos[0], env.floorY || 0, pos[2]]; bed.rot = [0, 0.6, 0]; root.add(bed);
  const c1 = gm(it.c1), c2 = gm(it.c2); const f = { rough: 1, bump: 3, bumpScale: [60, 60], bumpStr: 0.4 }; const M1 = mat(Object.assign({ color: c1 }, f)), M2 = mat(Object.assign({ color: c2 }, f));
  const add = (g, m) => E.add(bed, g, m);
  switch (it.kind) {
    case 'round': { add(CYL(D * 0.46, D * 0.46, D * 0.06, [0, 0, 0], [0, 0, 0], 32), M2); add(TORG(D * 0.37, D * 0.12, [0, D * 0.11, 0], [0, 0, 0]), M1); break; }
    case 'bowl': { add(gLathe([[0, 0.002], [D * 0.3, 0.002], [D * 0.46, D * 0.1], [D * 0.52, D * 0.2], [D * 0.46, D * 0.2], [D * 0.4, D * 0.1], [D * 0.28, D * 0.05], [0, D * 0.05]], 32), Object.assign(mat(Object.assign({ color: c1 }, f)), { doubleSided: true })); add(CYL(D * 0.34, D * 0.34, D * 0.05, [0, 0, 0], [0, 0, 0], 28), M2); break; }
    case 'rect': { add(BOXG(D * 1.0, D * 0.1, D * 0.75, [0, D * 0.05, 0], [0, 0, 0], D * 0.04), M1); add(BOXG(D * 0.4, D * 0.07, D * 0.3, [-D * 0.25, D * 0.12, 0], [0, 0, 0.05], D * 0.03), M2); break; }
    case 'flat': { add(BOXG(D * 1.0, D * 0.025, D * 0.72, [0, D * 0.0125, 0], [0, 0, 0], D * 0.01), M1); add(BOXG(D * 1.0, D * 0.03, D * 0.06, [0, D * 0.0125, D * 0.36], [0, 0, 0], D * 0.01), M2); break; }
    case 'bolster': { add(BOXG(D * 1.0, D * 0.07, D * 0.75, [0, D * 0.035, 0], [0, 0, 0], D * 0.03), M2); add(CYL(D * 0.11, D * 0.11, D * 0.9, [-D * 0.5, D * 0.11, -D * 0.45], [PI / 2, 0, 0]), M1); add(CYL(D * 0.11, D * 0.11, D * 0.9, [-D * 0.45, D * 0.11, D * 0.38], [0, 0, -PI / 2]), M1); add(CYL(D * 0.11, D * 0.11, D * 0.9, [-D * 0.45, D * 0.11, -D * 0.38], [0, 0, -PI / 2]), M1); break; }
    case 'basket': { add(gLathe([[D * 0.5, 0], [D * 0.5, D * 0.22], [D * 0.46, D * 0.22], [D * 0.46, 0.002]], 28), Object.assign(mat({ color: lin('#a8793f'), rough: 0.95, bump: 4, bumpScale: [40, 10], bumpStr: 1 }), { doubleSided: true })); add(CYL(D * 0.46, D * 0.46, D * 0.07, [0, 0, 0], [0, 0, 0], 28), M1); add(TORG(D * 0.48, D * 0.02, [0, D * 0.22, 0], [0, 0, 0]), M2); break; }
    case 'cave': { add(BOXG(D * 0.9, D * 0.06, D * 0.8, [0, D * 0.03, 0], [0, 0, 0], D * 0.03), M2); add(SPH([-D * 0.4, D * 0.28, 0], [D * 0.07, D * 0.28, D * 0.42]), M1); add(SPH([-D * 0.02, D * 0.27, D * 0.4], [D * 0.42, D * 0.25, D * 0.05]), M1); add(SPH([-D * 0.02, D * 0.27, -D * 0.4], [D * 0.42, D * 0.25, D * 0.05]), M1); add(SPH([-D * 0.02, D * 0.54, 0], [D * 0.46, D * 0.04, D * 0.46]), M1); add(TORG(D * 0.4, D * 0.02, [-D * 0.02, D * 0.54, 0], [0, 0, 0]), M2); break; }
    case 'tent': { const dm = Object.assign(M1, { doubleSided: true }); for (const q of [1, -1]) add(BOXG(D * 1.0, D * 0.025, D * 0.62, [0, D * 0.3, q * D * 0.26], [-q * 0.8, 0, 0], D * 0.01), dm); add(BOXG(D * 0.9, D * 0.03, D * 0.7, [0, D * 0.015, 0], [0, 0, 0], D * 0.01), M2); break; }
    case 'hammock': { for (const sx of [1, -1]) for (const sz of [1, -1]) add(CYL(D * 0.025, D * 0.025, D * 0.4, [sx * D * 0.42, 0, sz * D * 0.3], [0, 0, 0], 8), mat({ color: lin('#6a4a2a'), rough: 0.9 })); add(SPH([0, D * 0.2, 0], [D * 0.45, D * 0.025, D * 0.32]), Object.assign(M1, { doubleSided: true })); break; }
  }
  return bed;
}
function applyBed(g, scene) {
  const pet = scene.pet; if (!pet || scene.kind !== 'pet' || !pet.bed) return; const it = ITEM_BY_ID[pet.bed]; if (!it || it.cat !== 'bed') return; const env = scene.env;
  if (!env.spots.bed || scene.rig.kind === 'fish' || scene.rig.kind === 'bird') return;
  const old = env.root.children.find(c => c.name === 'bed'); if (old) old.visible = false; env.root.traverse(n => { if (old && n.parent === old) n.visible = false; });
  scene.bedNode = buildBed(env.builder, env, it, scene.rig.dims.length * ((scene.rig.root.scl && scene.rig.root.scl[0]) || 1), scene.rig.kind);
}
/* ---------- scene hooks ---------- */
const _loadScene2 = Game.prototype.loadScene;
Game.prototype.loadScene = function (spec, keepCam) {
  if (this.state) for (const p of this.state.pets) { if (!p.attr) p.attr = genAttrs(p); if (!p.wear) p.wear = {}; if (p.bed === undefined) p.bed = null; }
  _loadScene2.call(this, spec, keepCam); const sc = this.scene; if (!sc || sc.kind !== 'pet') return;
  try { applyBed(this, sc); applyWear(this, sc); const a = sc.pet.attr; if (a) sc.actor.walkSpeed *= lerp(0.88, 1.22, (a.agile + a.energy) / 200); } catch (e) { console.error('v2 scene', e); }
};
Game.prototype.ownsV2 = function (it) { const S = this.state; if (this.mode === 'sandbox') return true; if (it.cat === 'bed') return !!(S.beds && S.beds[it.id]); if (it.cat === 'wear') return !!(S.wardrobe && S.wardrobe[it.id]); return !!S.owned[it.id]; };
const _buy2 = Game.prototype.buy;
Game.prototype.buy = function (id, n = 1) {
  const it = ITEM_BY_ID[id]; if (!it || (it.cat !== 'bed' && it.cat !== 'wear')) return _buy2.call(this, id, n);
  const S = this.state; const key = it.cat === 'bed' ? 'beds' : 'wardrobe'; S[key] = S[key] || {}; if (S[key][id]) { this.toast('You already own this.', 'warn'); return false; }
  if (this.mode !== 'sandbox' && S.coins < it.price) { this.toast('Not enough coins 🪙', 'warn'); return false; }
  if (this.mode !== 'sandbox') S.coins -= it.price; S[key][id] = 1; this.event('buy'); this.sfx('coin'); this.toast(`Bought ${it.name}`, 'good'); this.save(); return true;
};
Game.prototype.setBed = function (id) { const p = this.activePet(); if (!p) return; const it = ITEM_BY_ID[id]; if (id && (!it || it.cat !== 'bed' || !this.ownsV2(it))) return; p.bed = id || null; this.loadScene({ kind: 'pet' }, true); this.save(); if (it) this.toast(`${p.name} now sleeps in the ${it.name} (comfort ${it.comfort}/10)`); };
Game.prototype.wear = function (id) {
  const p = this.activePet(); if (!p) return; const it = ITEM_BY_ID[id]; if (!it || it.cat !== 'wear' || !this.ownsV2(it)) return; const rig = this.scene && this.scene.rig;
  if (rig && !wearSlots(rig).includes(it.slot)) { this.toast(`${SPECIES_BY_ID[p.sp].name} can't wear ${it.slot} items.`, 'warn'); return; }
  p.wear = p.wear || {}; if (p.wear[it.slot] === id) delete p.wear[it.slot]; else p.wear[it.slot] = id; this.loadScene({ kind: 'pet' }, true); this.save(); this.event('dress');
};
Game.prototype.undress = function () { const p = this.activePet(); if (!p) return; p.wear = {}; this.loadScene({ kind: 'pet' }, true); this.save(); };
/* ---------- needs simulation: attributes and beds ---------- */
const _sim2 = simulatePet;
simulatePet = function (p, h, ctx) {
  const N = p.needs; const before = Object.assign({}, N); const bond0 = p.bond; const ill0 = p.illness; const a = p.attr;
  const r = _sim2(p, h, ctx); if (!a || h <= 0) return r; const g = window.MENAGERIE && MENAGERIE.game; const multi = g && g.state && g.state.pets.length > 1;
  const calm = lerp(1.12, 0.88, a.calm / 100); const mul = {
    hunger: lerp(0.7, 1.35, a.appetite / 100), energy: lerp(0.75, 1.3, a.energy / 100), fun: lerp(0.8, 1.25, a.playful / 100) * lerp(1.12, 0.88, a.curious / 100),
    social: lerp(0.7, 1.35, a.social / 100) * lerp(1.2, 0.8, a.independent / 100) * (multi ? lerp(1, 1.25, a.jealous / 100) : 1), hygiene: lerp(1.25, 0.78, a.tidy / 100), thirst: 1, health: lerp(1.3, 0.7, a.hardy / 100),
  };
  const sleeping = !!p.asleep; const storm = (g && g.state && g.state.raining) && a.noise > 60;
  for (const k of Object.keys(N)) { const d = N[k] - before[k]; if (d < 0 && !(k === 'hygiene' && SPECIES_BY_ID[p.sp].aquatic)) { let m = (mul[k] || 1) * (k === 'health' ? 1 : calm); N[k] = clamp(before[k] + d * m, 0, 100); } }
  if (sleeping) { const bd = ITEM_BY_ID[p.bed]; const bonus = bd && bd.comfort ? 1 + bd.comfort * 0.06 : 1; const dE = N.energy - before.energy; if (dE > 0) N.energy = clamp(before.energy + dE * bonus, 0, 100); }
  if (storm) { N.fun = clamp(N.fun - 1.2 * h * ((a.noise - 55) / 45), 0, 100); }
  if (p.bond < bond0) p.bond = clamp(bond0 + (p.bond - bond0) * lerp(1.3, 0.6, a.loyal / 100), 0, 100);
  if (p.illness && !ill0 && a.hardy > 65 && Math.random() < (a.hardy - 60) / 90) p.illness = null;
  if (g && g.activePet() === p && a.mischief > 65 && p.bowl && p.bowl.water > 0.3 && Math.random() < 0.015 * h * ((a.mischief - 60) / 40)) { p.bowl.water = 0; g.syncBowls && g.syncBowls(); g.toast(`${p.name} knocked over the water bowl 😼`, 'warn'); }
  return r;
};
const _act2 = Game.prototype.doAction;
Game.prototype.doAction = function (name, arg) {
  const p = this.activePet(); if (!p || !p.attr) return _act2.call(this, name, arg); const a = p.attr; const N = p.needs; const b0 = p.bond, f0 = N.fun, s0 = N.social, e0 = N.energy;
  const r = _act2.call(this, name, arg); const sc = (k, d, m) => { if (d > 0) return d * m; return d; };
  if (['pet', 'handle', 'groom'].includes(name)) p.bond = clamp(b0 + sc('b', p.bond - b0, lerp(0.7, 1.5, a.affection / 100)), 0, 100);
  if (name === 'play') { N.fun = clamp(f0 + sc('f', N.fun - f0, lerp(0.8, 1.3, a.playful / 100)), 0, 100); const de = N.energy - e0; if (de < 0) N.energy = clamp(e0 + de * lerp(0.8, 1.3, a.energy / 100), 0, 100); }
  if (name === 'train') { const k = lerp(0.7, 1.5, a.smart / 100); p.bond = clamp(b0 + sc('b', p.bond - b0, k), 0, 100); N.fun = clamp(f0 + sc('f', N.fun - f0, k), 0, 100); if (a.stubborn > 65 && Math.random() < (a.stubborn - 60) / 220) { p.bond = b0; this.toast(`${p.name} is feeling stubborn and ignores the lesson 🪨`, 'warn'); } }
  const nudge = (k, d) => { a[k] = clamp(a[k] + d, 0, 100); };
  if (name === 'play') { nudge('playful', 0.5); nudge('energy', 0.2); nudge('agile', 0.2); } else if (name === 'train') { nudge('smart', 0.6); nudge('stubborn', -0.2); } else if (name === 'pet') nudge('affection', 0.5); else if (name === 'handle') nudge('bold', 0.4); else if (name === 'feed') nudge('appetite', 0.12); else if (name === 'clean') nudge('tidy', 0.2);
  return r;
};
/* ---------- toys: shapes ---------- */
function toyShape(E, n, it, sz) {
  const c1 = gm(it.c1 || '#e05050'), c2 = gm(it.c2 || '#ffffff'); const M1 = mat({ color: c1, rough: 0.55, clear: 0.3 }), M2 = mat({ color: c2, rough: 0.55, clear: 0.2 }); const s = sz * 0.3; const add = (g, m) => E.add(n, g, m);
  switch (it.shape) {
    case 'sphere': add(SPH([0, s * 0.5, 0], s * 0.5), M1); add(TORG(s * 0.5, s * 0.04, [0, s * 0.5, 0], [0, 0, 0]), M2); break;
    case 'bell': add(SPH([0, s * 0.4, 0], s * 0.4), mat({ color: gm('#e0c040'), metal: 0.9, rough: 0.25 })); add(SPH([0, s * 0.4, 0], [s * 0.4, s * 0.03, s * 0.41]), M2); break;
    case 'bone': add(CYL(s * 0.13, s * 0.13, s * 1.1, [-s * 0.55, s * 0.2, 0], [0, 0, -PI / 2], 14), M1); for (const x of [-1, 1]) for (const z of [-1, 1]) add(SPH([x * s * 0.55, s * 0.2, z * s * 0.14], s * 0.19), M1); break;
    case 'plush': add(SPH([0, s * 0.4, 0], [s * 0.45, s * 0.38, s * 0.35]), M1); add(SPH([s * 0.4, s * 0.62, 0], s * 0.26), M1); for (const z of [-1, 1]) { add(SPH([s * 0.38, s * 0.88, z * s * 0.14], s * 0.09), M2); add(SPH([s * 0.62, s * 0.68, z * s * 0.1], s * 0.03), dark3()); } break;
    case 'mouse': add(SPH([0, s * 0.18, 0], [s * 0.4, s * 0.2, s * 0.22]), M1); add(SPH([s * 0.38, s * 0.16, 0], s * 0.07), mat({ color: gm('#e08a9a'), rough: 0.5 })); for (const z of [-1, 1]) add(SPH([s * 0.2, s * 0.34, z * s * 0.14], s * 0.1), M2); add(CYL(s * 0.015, s * 0.015, s * 0.7, [-s * 0.38, s * 0.12, 0], [0, 0, PI / 2], 6), M2); break;
    case 'feather': add(CYL(s * 0.03, s * 0.03, s * 1.4, [0, 0, 0], [0, 0, 0.3], 8), mat({ color: lin('#7a5a3a'), rough: 0.8 })); for (let i = 0; i < 5; i++) add(SPH([s * 0.4 + i * s * 0.03, s * 1.35, (i - 2) * s * 0.1], [s * 0.05, s * 0.4, s * 0.04], [0, 0, (i - 2) * 0.12]), i % 2 ? M1 : M2); break;
    case 'rope': add(TORG(s * 0.4, s * 0.1, [0, s * 0.1, 0], [PI / 2, 0, 0], [1.4, 1, 1]), M1); add(SPH([0, s * 0.1, 0], [s * 0.2, s * 0.14, s * 0.14]), M2); for (const x of [-1, 1]) add(SPH([x * s * 0.62, s * 0.1, 0], s * 0.15), M2); break;
    case 'disc': add(CYL(s * 0.7, s * 0.6, s * 0.1, [0, s * 0.1, 0], [0.12, 0, 0], 28), M1); add(TORG(s * 0.62, s * 0.04, [0, s * 0.16, 0], [0.12, 0, 0]), M2); break;
    case 'cube': add(BOXG(s * 0.9, s * 0.9, s * 0.9, [0, s * 0.45, 0], [0, 0.4, 0], s * 0.12), M1); for (const x of [-1, 1]) add(SPH([x * s * 0.46, s * 0.45, 0], [s * 0.03, s * 0.2, s * 0.2]), M2); add(SPH([0, s * 0.95, 0], s * 0.14), M2); break;
    case 'block': add(BOXG(s * 0.9, s * 0.5, s * 0.5, [0, s * 0.25, 0], [0, 0.3, 0], s * 0.06), mat({ color: lin('#c89a5a'), rough: 0.9, bump: 3, bumpScale: [30, 30], bumpStr: 0.8 })); add(CYL(s * 0.04, s * 0.04, s * 0.6, [-s * 0.2, s * 0.5, 0], [0, 0, -PI / 2]), M1); break;
    case 'tunnel': add(CYL(s * 0.5, s * 0.5, s * 1.6, [0, s * 0.5, -s * 0.8], [PI / 2, 0, 0], 20, false), Object.assign(mat({ color: c1, rough: 0.85 }), { doubleSided: true })); for (let i = 0; i < 4; i++) add(TORG(s * 0.5, s * 0.04, [0, s * 0.5, -s * (0.2 + i * 0.4)], [PI / 2, 0, 0]), M2); break;
    case 'mirror': add(CYL(s * 0.45, s * 0.45, s * 0.05, [0, s * 0.6, 0], [PI / 2, 0, 0], 24), mat({ color: [0.85, 0.9, 0.95], metal: 1, rough: 0.05 })); add(TORG(s * 0.45, s * 0.05, [0, s * 0.6, 0], [PI / 2, 0, 0]), M1); add(CYL(s * 0.05, s * 0.05, s * 0.6, [0, 0, 0]), M2); break;
    case 'swing': add(CYL(s * 0.02, s * 0.02, s * 1.4, [-s * 0.5, s * 0.1, 0]), M2); add(CYL(s * 0.02, s * 0.02, s * 1.4, [s * 0.5, s * 0.1, 0]), M2); add(CYL(s * 0.07, s * 0.07, s * 1.1, [-s * 0.55, s * 0.55, 0], [0, 0, -PI / 2]), M1); break;
    case 'ladder': for (let i = 0; i < 5; i++) add(CYL(s * 0.04, s * 0.04, s * 0.5, [-s * 0.25, s * (0.15 + i * 0.28), 0], [0, 0, -PI / 2], 8), i % 2 ? M1 : M2); for (const x of [-1, 1]) add(CYL(s * 0.03, s * 0.03, s * 1.3, [x * s * 0.25, 0, 0], [0, 0, 0], 8), M2); break;
    case 'dome': add(SPH([0, 0, 0], [s * 0.7, s * 0.55, s * 0.6]), M1); add(SPH([s * 0.58, s * 0.14, 0], [s * 0.12, s * 0.22, s * 0.25]), mat({ color: gm('#1b1d22'), rough: 0.9 })); add(TORG(s * 0.3, s * 0.03, [0, s * 0.5, 0], [0, 0, 0]), M2); break;
    case 'fish': add(SPH([0, s * 0.18, 0], [s * 0.5, s * 0.17, s * 0.15]), M1); add(SPH([-s * 0.55, s * 0.18, 0], [s * 0.2, s * 0.22, s * 0.04]), M2); add(SPH([s * 0.35, s * 0.24, s * 0.1], s * 0.04), dark3()); break;
    case 'box': add(BOXG(s * 1.3, s * 0.35, s * 1.0, [0, s * 0.175, 0], [0, 0, 0], s * 0.04), M1); add(BOXG(s * 1.1, s * 0.05, s * 0.8, [0, s * 0.34, 0], [0, 0, 0], s * 0.02), mat({ color: lin('#c9a870'), rough: 1, bump: 3, bumpScale: [40, 40], bumpStr: 1 })); break;
    case 'ring': add(TORG(s * 0.55, s * 0.22, [0, s * 0.2, 0], [0, 0, 0]), mat({ color: c1, rough: 0.3, clear: 0.8 })); add(TORG(s * 0.55, s * 0.05, [0, s * 0.3, 0], [0, 0, 0]), M2); break;
    case 'bubble': for (let i = 0; i < 6; i++) add(SPH([Math.cos(i * 1.4) * s * 0.4, s * (0.3 + i * 0.25), Math.sin(i * 1.4) * s * 0.4], s * (0.12 + (i % 3) * 0.04)), mat({ color: [0.85, 0.95, 1], opacity: 0.35, transparent: true, rough: 0.05 })); add(CYL(s * 0.22, s * 0.18, s * 0.2, [0, 0, 0]), M1); break;
    case 'net': for (let i = 0; i < 4; i++) { add(CYL(s * 0.02, s * 0.02, s * 1.5, [-s * 0.6 + i * s * 0.4, 0, 0], [0, 0, 0], 6), i % 2 ? M1 : M2); } for (let i = 0; i < 5; i++) add(CYL(s * 0.02, s * 0.02, s * 1.3, [-s * 0.6, s * (0.2 + i * 0.3), 0], [0, 0, -PI / 2], 6), i % 2 ? M2 : M1); break;
    case 'mat': add(BOXG(s * 1.2, s * 0.08, s * 0.9, [0, s * 0.04, 0], [0, 0.2, 0], s * 0.03), M1); for (let i = 0; i < 12; i++) add(SPH([(Math.sin(i * 12.9) * 0.5) * s * 1.0, s * 0.12, (Math.cos(i * 7.3) * 0.5) * s * 0.75], s * 0.09), i % 2 ? M2 : mat({ color: gm(['#e05050', '#50b060', '#e8b030'][i % 3]), rough: 1 })); break;
    default: add(BOXG(s * 0.8, s * 0.5, s * 0.6, [0, s * 0.25, 0], [0, 0, 0], s * 0.08), M1);
  }
}
function dark3() { return mat({ color: [0.04, 0.04, 0.05], rough: 0.3 }); }
const _toyInt = INTERACTIONS._toy;
INTERACTIONS._toy = function (g, arg) {
  const I = _toyInt.call(this, g, arg); const it = ITEM_BY_ID[arg]; if (!I || !it || !it.shape) return I;
  const n = I.root.children.find(c => c.name === 'toy'); if (n) { n.children.slice().forEach(c => n.remove(c)); const sz = Math.max(0.05, I.rig.dims.length * I.petScale); toyShape(I.E, n, it, sz); }
  return I;
};
const _playInt = INTERACTIONS.play;
INTERACTIONS.play = function (g, arg) {
  const sc = g.scene, it = ITEM_BY_ID[arg]; const k = sc.rig.kind;
  if (it && it.laser && k === 'quad') return INTERACTIONS._laser(g, arg);
  if (it && it.v2 && k === 'quad') {
    if (it.play === 'fetch' && sc.env.spots.toy) { const tm = sc.env.spots.toy; if (tm.children && tm.children[0] && tm.children[0].mat) tm.children[0].mat.color = lin(it.c1); return INTERACTIONS._fetch(g, arg); }
    if (it.play === 'lure' && ['feather', 'mouse', 'fish'].includes(it.shape)) return INTERACTIONS._lure(g, it.shape === 'feather' ? 'wand' : 'catnip', it);
  }
  return _playInt.call(this, g, arg);
};
/* lure variant that carries the item's colours */
const _lureInt = INTERACTIONS._lure;
INTERACTIONS._lure = function (g, arg, item) { const I = _lureInt.call(this, g, arg); if (item && I) { const nm = item.name; I.hint = `${item.emoji} ${nm}: ` + I.hint; I.root.traverse(n => { if (n.mat && n.mat.color && n.name !== 'laser') { if (arg === 'wand' && n.mat.color !== undefined && n.parent && n.parent.name === 'feather') n.mat.color = lin(item.c1); } }); if (arg === 'catnip' && I.toyM) I.toyM.mat.color = lin(item.c1); } return I; };
/* ---------- laser pointer play ---------- */
INTERACTIONS._laser = function (g, arg) {
  const I = new Inter(g, 'play', arg); const sc = g.scene; const a = I.actor; const E = I.E; const it = ITEM_BY_ID[arg] || {}; const col = gm(it.laser || '#ff2020'); const fy = sc.env.floorY; const sz = Math.max(0.03, I.rig.dims.length * I.petScale);
  const dotG = new Node('dot'); I.add(dotG); const dm = mat({ unlit: true, color: [1, 1, 1], emissive: [col[0] * 7 + 0.5, col[1] * 7 + 0.5, col[2] * 7 + 0.5], castShadow: false }); const glowM = mat({ unlit: true, color: col, opacity: 0.28, transparent: true, additive: true, castShadow: false });
  const dr = Math.max(0.004, sz * 0.03); E.add(dotG, SPH([0, 0.002, 0], [dr, dr * 0.25, dr]), dm); E.add(dotG, SPH([0, 0.0015, 0], [dr * 3.2, dr * 0.2, dr * 3.2]), glowM);
  const beam = []; const bm = mat({ unlit: true, color: col, opacity: 0.16, transparent: true, additive: true, castShadow: false }); const NB = 22; for (let i = 0; i < NB; i++) { const n = new Node('b'); I.add(n); E.add(n, SPH([0, 0, 0], 1), bm); beam.push(n); }
  const pen = new Node('pointer'); I.add(pen); const penM = mat({ color: gm('#2a2d34'), metal: 0.8, rough: 0.3 }); const penBits = []; for (let i = 0; i < 5; i++) { const n = new Node('p'); pen.add(n); E.add(n, SPH([0, 0, 0], 1), i === 4 ? mat({ unlit: true, color: col, emissive: [col[0] * 4, col[1] * 4, col[2] * 4], castShadow: false }) : penM); penBits.push(n); }
  let tp = v3.add(a.pos, [sz * 1.2, 0, 0]); let lastMove = -9, pounces = 0, frus = 0, ending = false, endT = 0; const pat = { mode: it.id === 'laser_auto' ? 1 : 0, t: 0 }; const need = 6; let treat = null;
  const patience = (a2 => a2 ? a2.patient : 50)({ patient: I.pet.attr ? I.pet.attr.patience : 50 }); const spd = it.laserSpeed || 1; const bounds = sc.env.bounds; const cl = p => [clamp(p[0], bounds[0], bounds[1]), fy, clamp(p[2], bounds[2], bounds[3])];
  const modes = ['free', 'circle', 'zigzag', 'figure-8']; I.hint = `🔴 Move the dot with your mouse or finger — your pet will chase it. Press T or double-tap: patterns (${modes.join(' · ')}). End with a treat!`; I.eatClicks = false;
  a.state = 'lure'; a.timer = 999; a.onPounce = () => { if (ending || I.t - (I.lastP ?? -9) < 1.2) return; I.lastP = I.t; pounces++; I.prog = Math.min(0.95, pounces / need); g.ui.emote(a, '❗'); frus += 0.5 * (1.1 - (I.pet.attr ? I.pet.attr.patience / 100 : 0.5)); tp = cl([tp[0] + rand(-1, 1) * sz * 1.2, 0, tp[2] + rand(-1, 1) * sz * 1.2]); if (pounces >= need) { ending = true; } };
  const cycle = () => { pat.mode = (pat.mode + 1) % modes.length; pat.t = 0; g.ui.toast('Pattern: ' + modes[pat.mode]); };
  I.keyHandler = e => { if (e.key === 't' || e.key === 'T') cycle(); };
  window.addEventListener('keydown', I.keyHandler); const _cl = I.cleanup.bind(I); I.cleanup = function () { window.removeEventListener('keydown', I.keyHandler); _cl(); };
  I.onMove = e => { const p = I.ground(e); if (p) { tp = cl(p); lastMove = I.t; if (pat.mode && it.id !== 'laser_auto') pat.mode = 0; } return false; }; let lastTap = 0; I.onDown = e => { if (performance.now() - lastTap < 320) cycle(); lastTap = performance.now(); return true; };
  const origin = () => { const c = g.cam; const dir = v3.norm(v3.sub(tp, c.pos)); const right = v3.norm(v3.cross(dir, [0, 1, 0])); const d = Math.max(0.1, v3.dist(c.pos, tp)); return v3.add(v3.add(v3.add(c.pos, v3.scale(dir, d * 0.3)), v3.scale(right, d * 0.1)), [0, -d * 0.07, 0]); };
  I.step = dt => {
    pat.t += dt * spd; const ctr = a.pos;
    if (!ending && pat.mode) { const R = sz * 1.6; const t = pat.t; tp = cl(pat.mode === 1 ? [ctr[0] + Math.cos(t * 1.3) * R, 0, ctr[2] + Math.sin(t * 1.3) * R] : pat.mode === 2 ? [ctr[0] + Math.sin(t * 2.4) * R * 0.5, 0, ctr[2] + ((t * 0.9) % 2 - 1) * R] : [ctr[0] + Math.sin(t * 1.2) * R, 0, ctr[2] + Math.sin(t * 2.4) * R * 0.6]); }
    else if (!ending && I.t - lastMove > 2.5) { tp = cl([tp[0] + Math.cos(I.t * 1.7) * dt * sz, 0, tp[2] + Math.sin(I.t * 1.3) * dt * sz]); }
    const wig = [Math.sin(I.t * 13) * sz * 0.03, 0, Math.cos(I.t * 11) * sz * 0.03]; const lp = v3.add(tp, wig); dotG.pos = [lp[0], fy + 0.001, lp[2]]; dotG.visible = !ending || endT < 0.6;
    const o = origin(); const dtp = dotG.pos; beam.forEach((n, i) => { const t = (i + 1) / (NB + 1); n.pos = v3.lerp(o, dtp, t); const r = Math.max(0.0005, dr * 0.18) * (0.5 + t * 0.6); n.scl = [r, r, r]; n.visible = dotG.visible; });
    const pd = v3.norm(v3.sub(dtp, o)); penBits.forEach((n, i) => { n.pos = v3.add(o, v3.scale(pd, -i * dr * 1.2)); const r = dr * (i === 4 ? 0.5 : 0.9); n.scl = [r, r, r]; }); pen.pos = [0, 0, 0]; penBits[4].pos = v3.add(o, v3.scale(pd, dr * 0.9));
    if (frus > 3 && !ending) { frus = 0; g.ui.toast(`${I.pet.name} is getting frustrated, wrap up with a treat soon 😾`, 'warn'); a.excite = 0; }
    a.lureTarget = ending ? a.pos : dotG.pos; if (!ending && a.state !== 'lure' && a.state !== 'trick') { a.state = 'lure'; a.timer = 999; }
    if (ending) { endT += dt; if (!treat && endT > 0.8) { treat = new Node('treat'); I.add(treat); const tc = gm('#c88a4a'); E.add(treat, SPH([0, sz * 0.05, 0], [sz * 0.09, sz * 0.06, sz * 0.09]), mat({ color: tc, rough: 0.7 })); treat.pos = [tp[0], fy, tp[2]]; I.hint = '🍖 Treat time! Your pet catches the real prize.'; a.toyTarget = treat.pos; a.state = 'goToy'; a.timer = 8; a.onToyDone = () => { I.rewarded = true; I.prog = 1; g.ui.hearts(a); }; } if (endT > 9) I.prog = 1; }
  };
  I.onDone = () => { const p = I.pet; if (p && !I.rewarded) { p.needs.fun = clamp(p.needs.fun - 3, 0, 100); g.toast(`${p.name} never caught anything real. Finish laser play with a treat next time.`, 'warn'); } else if (p) { p.needs.fun = clamp(p.needs.fun + 6, 0, 100); } };
  return I;
};
