/* Procedural 3D gear: toys, pet beds and costume pieces, built from the catalogue descriptions. */
(function (PS) {
  'use strict';
  const G = PS.G, Node = PS.Node, V = PS.V3;
  const PI = Math.PI;
  const fab = () => ({ tex: PS.Tex ? PS.Tex.get('fabric') : null, uvScale: [6, 6], sheen: 0.4 });
  const mk = (B, c, rough, extra) => B.mat(c, rough ?? 0.7, extra || {});
  const glowOf = (c, k) => { const v = PS.col(c); return [v[0] * k, v[1] * k, v[2] * k]; };
  const P = (B, parent, key, fn, mat, pos, rot, scl) => { const n = B.node(parent, key, fn, mat, pos, rot, scl); return n; };
  const sph = (B, parent, mat, pos, sx, sy, sz) => P(B, parent, 'g_sph', () => G.sphere(1, 12), mat, pos, null, [sx, sy ?? sx, sz ?? sx]);
  const ell = (B, parent, mat, pos, sx, sy, sz, rot) => P(B, parent, 'g_sph', () => G.sphere(1, 14), mat, pos, rot, [sx, sy, sz]);
  const box = (B, parent, mat, pos, w, h, d, rot) => P(B, parent, 'g_box', () => G.box(1, 1, 1), mat, pos, rot, [w, h, d]);
  const cyl = (B, parent, mat, pos, r1, r2, h, rot, seg) => P(B, parent, `g_cyl${Math.round(r2 / r1 * 100)}_${seg || 16}`, () => G.cylinder(1, r2 / r1, 1, seg || 16), mat, pos, rot, [r1, h, r1]);
  const tubeZ = (B, parent, mat, pos, rx, ry, len, taper) => P(B, parent, 'g_tube' + (taper ? Math.round(taper * 100) : ''), () => G.transform(G.lathe([[1, -0.5], [taper || 1, 0.5]], 28), null, [PI / 2, 0, 0]), mat, pos, null, [rx, ry, len]);
  const ring = (B, parent, mat, pos, r, h, rot) => P(B, parent, 'g_ring', () => G.lathe([[1, -0.5], [1.07, -0.35], [1.07, 0.35], [1, 0.5]], 28), mat, pos, rot, [r, h, r]);
  const flat = (B, parent, key, pts, mat, pos, rot, scl) => P(B, parent, key, () => G.shape(pts), mat, pos, rot, scl);
  const around = (n, r, fn) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; fn(Math.sin(a) * r, Math.cos(a) * r, a, i); } };
  const DS = { doubleSided: true };

  // ============================================================ TOYS
  function buildToy(B, item, scale) {
    const t = item.toy; const root = new Node('toy_' + item.id); const s = scale || 1;
    const c1 = mk(B, t.c1, 0.55, Object.assign({ sheen: 0.3 }, t.glow ? { emissive: glowOf(t.c1, 0.5) } : {})), c2 = mk(B, t.c2, 0.5, t.glow ? { emissive: glowOf(t.c2, 0.9) } : {});
    const dark = mk(B, '#1a1a1a', 0.4);
    const body = new Node('b'); root.add(body); body.scl = [s, s, s];
    switch (t.shape) {
      case 'ball': sph(B, body, c1, [0, 0.035, 0], 0.035); ell(B, body, c2, [0, 0.035, 0], 0.0365, 0.008, 0.0365); ell(B, body, c2, [0, 0.035, 0], 0.008, 0.0365, 0.0365); break;
      case 'mouse': ell(B, body, c1, [0, 0.026, 0], 0.03, 0.026, 0.05); for (const x of [-1, 1]) { ell(B, body, c2, [x * 0.02, 0.048, 0.026], 0.014, 0.014, 0.004); sph(B, body, dark, [x * 0.012, 0.032, 0.049], 0.004); }
        P(B, body, 'g_mtail', () => G.capsule([[0, 0, 0], [0, 0.01, -0.04], [0.01, 0.02, -0.08]], [[0.004, 0.004], [0.003, 0.003], [0.002, 0.002]], 6, 2, { sub: 2 }), c2, [0, 0.02, -0.045]); sph(B, body, c2, [0, 0.026, 0.055], 0.006); break;
      case 'plush': ell(B, body, c1, [0, 0.04, 0], 0.04, 0.045, 0.034); sph(B, body, c1, [0, 0.09, 0.012], 0.032); for (const x of [-1, 1]) { sph(B, body, c2, [x * 0.026, 0.118, 0.004], 0.014); ell(B, body, c1, [x * 0.045, 0.045, 0.01], 0.014, 0.03, 0.014); ell(B, body, c1, [x * 0.022, 0.008, 0.018], 0.016, 0.014, 0.024); sph(B, body, dark, [x * 0.012, 0.096, 0.04], 0.004); } sph(B, body, c2, [0, 0.086, 0.043], 0.007); break;
      case 'ring': around(14, 0.04, (x, z) => sph(B, body, c1, [x, 0.012, z], 0.0125)); around(7, 0.04, (x, z) => sph(B, body, c2, [x, 0.012, z], 0.014)); break;
      case 'bone': P(B, body, 'g_bonebar', () => G.capsule([[-0.05, 0, 0], [0.05, 0, 0]], [[0.012, 0.012], [0.012, 0.012]], 8, 2, { sub: 1 }), c1, [0, 0.02, 0]); for (const x of [-1, 1]) for (const z of [-1, 1]) sph(B, body, c1, [x * 0.055, 0.02, z * 0.012], 0.0165); ell(B, body, c2, [0, 0.02, 0], 0.014, 0.0135, 0.0135); break;
      case 'cube': box(B, body, c1, [0, 0.03, 0], 0.06, 0.06, 0.06); for (const sgn of [-1, 1]) { box(B, body, c2, [sgn * 0.0305, 0.03, 0], 0.003, 0.04, 0.04); box(B, body, c2, [0, 0.03, sgn * 0.0305], 0.04, 0.04, 0.003); } box(B, body, c2, [0, 0.0605, 0], 0.03, 0.003, 0.03); break;
      case 'stick': P(B, body, 'g_stick', () => G.capsule([[0, 0, -0.07], [0, 0, 0.07]], [[0.011, 0.011], [0.011, 0.011]], 8, 3, { sub: 1 }), c1, [0, 0.014, 0]); for (const z of [-0.035, 0, 0.035]) ring(B, body, c2, [0, 0.014, z], 0.0125, 0.01, [PI / 2, 0, 0]); break;
      case 'fish': ell(B, body, c1, [0, 0.028, 0], 0.022, 0.03, 0.06); flat(B, body, 'g_ftail', [[0, 0], [0.04, 0.03], [0.04, -0.03]], c2, [0, 0.03, -0.055], [0, PI / 2, 0]); sph(B, body, dark, [0.018, 0.034, 0.04], 0.004); sph(B, body, dark, [-0.018, 0.034, 0.04], 0.004); break;
      case 'feather': P(B, body, 'g_fstick', () => G.capsule([[0, 0, 0], [0, 0.06, 0]], [[0.004, 0.004], [0.003, 0.003]], 6, 2, { sub: 1 }), c2, [0, 0, 0]); for (let i = 0; i < 4; i++) ell(B, body, i % 2 ? c1 : c2, [Math.sin(i * 1.7) * 0.012, 0.075 + i * 0.01, Math.cos(i * 1.7) * 0.01], 0.008, 0.045, 0.004, [0.3 * (i - 1.5), i, 0.2 * i]); break;
      case 'disc': cyl(B, body, c1, [0, 0.003, 0], 0.07, 0.07, 0.012); cyl(B, body, c2, [0, 0.015, 0], 0.05, 0.05, 0.003); break;
      case 'bell': sph(B, body, mk(B, '#e8c83a', 0.2, { metal: 0.9 }), [0, 0.03, 0], 0.03); ring(B, body, c1, [0, 0.03, 0], 0.031, 0.008, [0, 0, 0]); ring(B, body, c2, [0, 0.03, 0], 0.031, 0.008, [PI / 2, 0, 0]); break;
      case 'tube': tubeZ(B, body, Object.assign(mk(B, t.c1, 0.8, fab()), DS), [0, 0.04, 0], 0.04, 0.04, 0.16); ring(B, body, c2, [0, 0.04, 0.08], 0.043, 0.012, [PI / 2, 0, 0]); ring(B, body, c2, [0, 0.04, -0.08], 0.043, 0.012, [PI / 2, 0, 0]); break;
      case 'star': for (let i = 0; i < 3; i++) P(B, body, 'g_sarm', () => G.capsule([[0, -0.045, 0], [0, 0.045, 0]], [[0.008, 0.008], [0.008, 0.008]], 6, 2, { sub: 1 }), c1, [0, 0.045, 0], [0, 0, i * PI / 3]); sph(B, body, c2, [0, 0.045, 0], 0.016); break;
      case 'carrot': cyl(B, body, c1, [0, 0.015, 0], 0.025, 0.004, 0.1, [PI / 2, 0, 0], 12); for (let i = 0; i < 3; i++) ell(B, body, c2, [(i - 1) * 0.008, 0.016, -0.03 - i * 0.004], 0.005, 0.005, 0.03); break;
      case 'kicker': P(B, body, 'g_kick', () => G.capsule([[0, 0, -0.09], [0, 0, 0.09]], [[0.026, 0.026], [0.026, 0.026]], 10, 3, { sub: 1 }), c1, [0, 0.026, 0]); ring(B, body, c2, [0, 0.026, 0.035], 0.028, 0.012, [PI / 2, 0, 0]); ring(B, body, c2, [0, 0.026, -0.035], 0.028, 0.012, [PI / 2, 0, 0]); break;
      default: sph(B, body, c1, [0, 0.035, 0], 0.035);
    }
    root.userData.size = 0.07 * s;
    return root;
  }

  // ============================================================ LASER
  function buildLaser(B, kind) {
    const root = new Node('tool_' + kind);
    if (kind === 'laser') {
      P(B, root, 'laserBody', () => G.cylinder(0.011, 0.011, 0.11, 12), mk(B, '#222a36', 0.3, { metal: 0.7 }), [0, 0, -0.05], [PI / 2, 0, 0]);
      P(B, root, 'laserCap', () => G.cylinder(0.012, 0.012, 0.012, 12), mk(B, '#d03030', 0.3, { metal: 0.4 }), [0, 0, -0.062], [PI / 2, 0, 0]);
      sph(B, root, mk(B, '#ff2020', 0.2, { emissive: [4, 0.2, 0.2] }), [0, 0, 0.062], 0.006);
      B.node(root, 'laserHand', () => G.ellipsoid([0, 0, 0], 0.045, 0.025, 0.06, 12, 8), mk(B, '#e8b896', 0.6, { sheen: 0.3 }), [0, -0.03, -0.07]);
    } else if (kind === 'laserdot') {
      const hot = mk(B, '#ff1010', 0.1, { emissive: [3.2, 0.02, 0.02] }); sph(B, root, hot, [0, 0, 0], 0.02);
      const glow = mk(B, '#ff2828', 0.2, { emissive: [1.4, 0.0, 0.0], alpha: 0.3 }); glow.depthWrite = false; const gn = sph(B, root, glow, [0, 0, 0], 0.05); gn.castShadow = false; root.userData.glow = gn;
      root.castShadow = false;
    } else if (kind === 'laserbeam') {
      const m = mk(B, '#ff2020', 0.2, { emissive: [2.5, 0.1, 0.1], alpha: 0.28 }); m.depthWrite = false;
      const n = P(B, root, 'laserBeam', () => G.capsule([[0, 0, 0], [0, 0, 1]], [[0.0012, 0.0012], [0.0012, 0.0012]], 6, 1, { sub: 1 }), m); n.castShadow = false;
      root.userData.beam = n;
    }
    root.traverse(n => { n.castShadow = n.castShadow && kind === 'laser'; });
    return root;
  }

  // ============================================================ BEDS
  function buildBed(B, bed, k) {
    const root = new Node('bedroot'); const o = new Node('bed'); root.add(o); const fp = bed.fp, h = bed.h, sh = bed.shape;
    const c1 = mk(B, bed.c1, 0.9, Object.assign(fab(), { sheen: 0.45 })), c2 = mk(B, bed.c2, 0.9, Object.assign(fab(), { sheen: 0.5 }));
    const wood = mk(B, '#8a6240', 0.7), dark = mk(B, '#201814', 0.9), metal = mk(B, '#c8ccd0', 0.25, { metal: 0.85 });
    const glow = bed.tier >= 4 ? { emissive: glowOf(bed.c2, 0.5) } : {};
    const dome = (r, hh, mat) => P(B, o, 'bd_dome', () => G.lathe([[1, 0], [0.98, 0.35], [0.82, 0.74], [0.45, 0.95], [0.001, 1]], 28), Object.assign({}, mat, DS), [0, 0, 0], null, [r, hh, r]);
    switch (sh) {
      case 'cushion': P(B, o, 'bd_cush', () => G.lathe([[0.001, 0], [1, 0], [1.02, 0.5], [0.9, 1], [0.001, 0.92]], 32), Object.assign({}, c1, DS), [0, 0, 0], null, [fp, h, fp]); ell(B, o, c2, [0, h * 0.92, 0], fp * 0.78, h * 0.34, fp * 0.78); break;
      case 'oval': P(B, o, 'bd_cush', () => G.lathe([[0.001, 0], [1, 0], [1.02, 0.5], [0.9, 1], [0.001, 0.92]], 32), Object.assign({}, c1, DS), [0, 0, 0], null, [fp * 1.2, h, fp * 0.82]); ell(B, o, c2, [0, h * 0.92, 0], fp * 0.95, h * 0.34, fp * 0.62); break;
      case 'bolster': cyl(B, o, c2, [0, 0, 0], fp * 0.95, fp * 0.95, h * 0.45, null, 28); around(12, fp * 0.82, (x, z) => ell(B, o, c1, [x, h * 0.6, z], fp * 0.2, h * 0.55, fp * 0.2)); around(12, fp * 0.82, (x, z, a) => ell(B, o, c1, [x, h * 0.6, z], fp * 0.2, h * 0.55, fp * 0.2)); break;
      case 'donut': around(14, fp * 0.66, (x, z) => sph(B, o, c1, [x, fp * 0.28, z], fp * 0.3)); cyl(B, o, c2, [0, 0, 0], fp * 0.66, fp * 0.66, fp * 0.12, null, 24); break;
      case 'cave': dome(fp, h * 1.0, c1); cyl(B, o, c2, [0, 0, 0], fp * 0.95, fp * 0.95, h * 0.12, null, 28); ell(B, o, dark, [0, h * 0.33, fp * 0.93], fp * 0.42, h * 0.42, fp * 0.08); break;
      case 'hammock': for (const x of [-1, 1]) { cyl(B, o, wood, [x * fp, 0, 0], fp * 0.05, fp * 0.05, h * 1.1); sph(B, o, wood, [x * fp, h * 1.1, 0], fp * 0.07); }
        cyl(B, o, wood, [0, h * 1.05, 0], fp * 0.03, fp * 0.03, fp * 2, [0, 0, PI / 2]); P(B, o, 'bd_sling', () => G.lathe([[0.001, 0], [1, 0.1]], 8), mk(B, '#000', 1), [0, -10, 0]).visible = false;
        ell(B, o, Object.assign({}, c1, DS), [0, h * 0.62, 0], fp * 0.98, h * 0.06, fp * 0.58, [0, 0, 0]); ell(B, o, c2, [0, h * 0.68, 0], fp * 0.7, h * 0.06, fp * 0.38); break;
      case 'basket': P(B, o, 'bd_bask', () => G.lathe([[0.001, 0], [1, 0], [1.03, 0.45], [1, 1], [0.92, 1], [0.9, 0.08], [0.001, 0.08]], 28), Object.assign({}, mk(B, '#b88a54', 0.8), DS), [0, 0, 0], null, [fp, h, fp]); ell(B, o, c2, [0, h * 0.16, 0], fp * 0.82, h * 0.18, fp * 0.82); break;
      case 'sofa': box(B, o, c1, [0, h * 0.25, 0], fp * 1.7, h * 0.5, fp * 1.05); box(B, o, c1, [0, h * 0.6, -fp * 0.45], fp * 1.7, h * 1.0, fp * 0.3); for (const x of [-1, 1]) box(B, o, c1, [x * fp * 0.78, h * 0.5, 0], fp * 0.2, h * 0.7, fp * 1.05); ell(B, o, c2, [0, h * 0.58, fp * 0.05], fp * 0.62, h * 0.14, fp * 0.38); for (const x of [-1, 1]) cyl(B, o, wood, [x * fp * 0.8, -h * 0.0, fp * 0.45], fp * 0.05, fp * 0.04, h * 0.1); break;
      case 'tent': cyl(B, o, c1, [0, 0, 0], fp * 0.9, 0.02, h, null, 5); cyl(B, o, c2, [0, 0, 0], fp * 0.91, fp * 0.88, h * 0.1, null, 5); box(B, o, dark, [0, h * 0.25, fp * 0.5], fp * 0.45, h * 0.5, fp * 0.04, [-0.35, 0, 0]); for (let i = 0; i < 3; i++) cyl(B, o, wood, [Math.sin(i * 2.1) * fp * 0.35, h * 0.9, Math.cos(i * 2.1) * fp * 0.35], 0.006, 0.004, h * 0.2, [0.2 * Math.cos(i * 2.1), 0, -0.2 * Math.sin(i * 2.1)]); break;
      case 'igloo': dome(fp, h, c2); ring(B, o, c1, [0, h * 0.02, 0], fp, h * 0.06); around(5, fp * 0.82, (x, z, a) => { if (a < 1) return; ring(B, o, c1, [0, h * (0.15 + a * 0.14), 0], fp * (0.98 - a * 0.1), h * 0.02); }); ell(B, o, dark, [0, h * 0.28, fp * 0.95], fp * 0.38, h * 0.3, fp * 0.08); break;
      case 'box': for (const [x, z, w, d] of [[0, -fp * 0.9, fp * 1.8, 0.012], [-fp * 0.9, 0, 0.012, fp * 1.8], [fp * 0.9, 0, 0.012, fp * 1.8]]) box(B, o, mk(B, '#b08a5a', 0.9), [x, h * 0.5, z], w, h, d); box(B, o, mk(B, '#b08a5a', 0.9), [0, h * 0.2, fp * 0.9], fp * 1.8, h * 0.4, 0.012); box(B, o, c1, [0, h * 0.3, -fp * 0.88], fp * 1.8, h * 0.06, 0.016); ell(B, o, c2, [0, h * 0.1, 0], fp * 0.8, h * 0.1, fp * 0.8); break;
      case 'mat': box(B, o, c1, [0, h * 0.5, 0], fp * 1.6, h, fp * 1.2); for (const [x, z, w, d] of [[0, fp * 0.6, fp * 1.6, 0.02], [0, -fp * 0.6, fp * 1.6, 0.02], [fp * 0.8, 0, 0.02, fp * 1.2], [-fp * 0.8, 0, 0.02, fp * 1.2]]) box(B, o, c2, [x, h * 0.55, z], w, h * 1.1, d); break;
      case 'heatpad': box(B, o, c1, [0, h * 0.5, 0], fp * 1.3, h, fp * 1.0); box(B, o, mk(B, bed.c2, 0.4, { emissive: glowOf(bed.c2, 0.8) }), [0, h * 1.02, 0], fp * 1.0, 0.004, fp * 0.7); break;
      case 'pillow': ell(B, o, c1, [0, h * 0.5, 0], fp * 1.15, h * 0.55, fp * 0.88); ell(B, o, c2, [0, h * 1.02, 0], fp * 0.12, h * 0.1, fp * 0.12); break;
      case 'nest': P(B, o, 'bd_nest', () => G.lathe([[0.001, 0], [0.8, 0], [1, 0.4], [1.04, 0.9], [0.9, 1], [0.86, 0.5], [0.001, 0.3]], 20), Object.assign({}, mk(B, bed.c1, 0.95, { tex: PS.Tex ? PS.Tex.get('fabric') : null, uvScale: [14, 4] }), DS), [0, 0, 0], null, [fp, h, fp]); around(8, fp * 0.98, (x, z, a) => cyl(B, o, wood, [x, h * 0.85, z], 0.004, 0.004, h * 0.5, [Math.sin(a) * 1.0, 0, Math.cos(a) * 1.0 * 0 + 0.4])); ell(B, o, c2, [0, h * 0.34, 0], fp * 0.6, h * 0.12, fp * 0.6); break;
      case 'hide': dome(fp, h, mk(B, bed.c1, 0.85)); ell(B, o, dark, [0, h * 0.28, fp * 0.93], fp * 0.38, h * 0.33, fp * 0.08); ell(B, o, c2, [0, h * 0.06, 0], fp * 0.8, h * 0.06, fp * 0.8); break;
      case 'treehut': cyl(B, o, wood, [0, 0, 0], fp * 0.18, fp * 0.14, h * 0.9, null, 10); box(B, o, c1, [0, h * 1.1, 0], fp * 1.1, h * 0.4, fp * 1.1); cyl(B, o, c2, [0, h * 1.3, 0], fp * 0.95, 0.01, h * 0.4, [0, PI / 4, 0], 4); ell(B, o, dark, [0, h * 1.05, fp * 0.56], fp * 0.2, h * 0.14, 0.01); for (let i = 0; i < 4; i++) cyl(B, o, wood, [fp * 0.2, h * (0.1 + i * 0.2), 0], 0.012, 0.012, fp * 0.5, [0, 0, PI / 2]); break;
      case 'canopy': for (const x of [-1, 1]) for (const z of [-1, 1]) { cyl(B, o, wood, [x * fp * 0.7, 0, z * fp * 0.7], fp * 0.035, fp * 0.035, h); } box(B, o, c1, [0, h * 0.25, 0], fp * 1.5, h * 0.06, fp * 1.5); ell(B, o, c2, [0, h * 0.32, 0], fp * 0.62, h * 0.07, fp * 0.62); box(B, o, c2, [0, h * 1.02, 0], fp * 1.6, h * 0.03, fp * 1.6); for (const x of [-1, 1]) box(B, o, c1, [x * fp * 0.8, h * 0.78, 0], 0.006, h * 0.45, fp * 1.5); break;
      case 'straw': for (let i = 0; i < 9; i++) ell(B, o, mk(B, i % 3 ? '#d8b860' : '#c8a850', 0.95), [Math.sin(i * 2.4) * fp * 0.45, h * 0.35, Math.cos(i * 2.4) * fp * 0.45], fp * 0.5, h * 0.4, fp * 0.45, [0, i, 0]); ring(B, o, c1, [0, h * 0.2, 0], fp * 0.98, h * 0.4); break;
      case 'leaf': ell(B, o, mk(B, bed.c1, 0.5, { doubleSided: true }), [0, h * 0.5, 0], fp * 1.0, h * 0.3, fp * 0.5, [0, 0.4, 0.1]); ell(B, o, c2, [0, h * 0.8, 0], fp * 0.9, h * 0.04, fp * 0.04, [0, 0.4, 0.1]); break;
      default: P(B, o, 'bd_cush', () => G.lathe([[0.001, 0], [1, 0], [1.02, 0.5], [0.9, 1], [0.001, 0.92]], 32), c1, [0, 0, 0], null, [fp, h, fp]);
    }
    if (bed.tier >= 4) { sph(B, o, mk(B, bed.c2, 0.2, { emissive: glowOf(bed.c2, 2) }), [fp * 0.7, h + 0.03, fp * 0.5], 0.012); }
    o.scl = [k, k, k]; root.userData.h = h * k; root.userData.k = k; root.userData.fp = fp * k;
    return root;
  }

  // ============================================================ COSTUME PIECES
  // dims: pet.rig.dims; every piece returns a list of Nodes to add to the given parent
  function wearNodes(B, w, dims, spec) {
    // w: {kind, c1, c2, pat, tier, glow}; returns [{parent, node}]
    const out = []; const hd = dims.head, nk = dims.neck, bd = dims.body;
    const c1 = mk(B, w.c1, 0.8, Object.assign(fab(), w.glow ? { emissive: glowOf(w.c1, 0.25) } : {})), c2 = mk(B, w.c2, 0.6, Object.assign({ sheen: 0.3 }, w.glow ? { emissive: glowOf(w.c2, 1.0) } : {}));
    const gold = mk(B, '#e8c040', 0.25, { metal: 0.9 }), steel = mk(B, '#b8c0c8', 0.25, { metal: 0.9 }), dark = mk(B, '#1a1a1e', 0.5), white = mk(B, '#f4f4f0', 0.8, fab()), brown = mk(B, '#6b4430', 0.8), green = mk(B, '#3a8a40', 0.8);
    const hr = (hd.rx + hd.ry + hd.rz) / 3;
    const head = (fn) => { const n = new Node('wear_head'); n.pos = [hd.c[0], hd.c[1] + hd.ry * 0.78, hd.c[2] - hd.rz * 0.12]; n.scl = [hr, hr, hr]; fn(n); out.push({ parent: hd.node, node: n }); };
    const faceF = (fn) => { const n = new Node('wear_face'); n.pos = [0, 0, 0]; fn(n); out.push({ parent: hd.node, node: n }); };
    const neckF = (fn) => { const n = new Node('wear_neck'); n.pos = nk.c.slice(); const d = nk.dir; n.rot = [Math.atan2(Math.hypot(d[0], d[2]), d[1]), Math.atan2(d[0], d[2]), 0]; const r = nk.r; n.userData.r = r; fn(n, r); out.push({ parent: nk.node, node: n }); };
    const bodyF = (fn) => { const n = new Node('wear_body'); n.pos = [0, bd.yc, bd.zc]; fn(n); out.push({ parent: bd.node, node: n }); };
    const k = w.kind;
    switch (k) {
      // ------------------------------------------------ head
      case 'tophat': head(n => { cyl(B, n, c1, [0, 0, 0], 0.55, 0.55, 0.9); cyl(B, n, c1, [0, -0.02, 0], 0.88, 0.88, 0.07); cyl(B, n, c2, [0, 0.04, 0], 0.57, 0.57, 0.16); }); break;
      case 'partyhat': head(n => { cyl(B, n, c1, [0, -0.05, 0], 0.55, 0.02, 1.15, [-0.15, 0, 0], 20); sph(B, n, c2, [0, 1.07, 0.1], 0.1); around(3, 0.38, (x, z) => sph(B, n, c2, [x * 0.8, 0.3, z * 0.8 - 0.05], 0.05)); }); break;
      case 'crown': head(n => { cyl(B, n, gold, [0, 0, 0], 0.62, 0.62, 0.22, null, 20); around(6, 0.55, (x, z) => { cyl(B, n, gold, [x, 0.22, z], 0.1, 0.01, 0.3, null, 6); sph(B, n, c1, [x, 0.5, z], 0.045); }); sph(B, n, c2, [0, 0.12, 0.62], 0.07); }); break;
      case 'beanie': head(n => { ell(B, n, c1, [0, 0.05, 0], 0.84, 0.62, 0.86); ring(B, n, c2, [0, -0.1, 0], 0.86, 0.22); sph(B, n, c2, [0, 0.7, 0], 0.16); }); break;
      case 'cap': head(n => { ell(B, n, c1, [0, 0.05, 0], 0.78, 0.55, 0.8); box(B, n, c2, [0, -0.05, 0.85], 0.7, 0.05, 0.5, [0.1, 0, 0]); sph(B, n, c2, [0, 0.6, 0], 0.07); }); break;
      case 'santa': head(n => { cyl(B, n, c1, [0, -0.05, -0.05], 0.7, 0.05, 1.0, [-0.5, 0, 0]); ring(B, n, white, [0, -0.08, 0], 0.76, 0.2); sph(B, n, white, [0, 0.62, -0.5], 0.14); }); break;
      case 'wizard': head(n => { cyl(B, n, c1, [0, 0, 0], 0.62, 0.02, 1.7, [-0.15, 0, 0], 18); cyl(B, n, c1, [0, -0.04, 0], 1.0, 1.0, 0.05); sph(B, n, c2, [0, 0.55, 0.45], 0.08); sph(B, n, c2, [0.15, 1.0, 0.25], 0.06); ring(B, n, c2, [0, 0.0, 0], 0.64, 0.16); }); break;
      case 'witch': head(n => { cyl(B, n, dark, [0, 0, 0], 0.6, 0.03, 1.5, [-0.25, 0, 0.2], 18); cyl(B, n, dark, [0, -0.04, 0], 1.05, 1.05, 0.05); ring(B, n, c1, [0, 0.05, 0], 0.62, 0.2); box(B, n, c2, [0, 0.05, 0.62], 0.2, 0.2, 0.04); }); break;
      case 'cowboy': head(n => { ell(B, n, c1, [0, -0.02, 0], 1.15, 0.07, 0.95, [0, 0, 0]); cyl(B, n, c1, [0, 0, 0], 0.5, 0.58, 0.5, null, 18); ring(B, n, c2, [0, 0.08, 0], 0.55, 0.12); }); break;
      case 'beret': head(n => { ell(B, n, c1, [0.1, 0.05, 0], 0.95, 0.22, 0.95, [0, 0, 0.12]); sph(B, n, c1, [0.15, 0.3, 0], 0.07); }); break;
      case 'chef': head(n => { cyl(B, n, white, [0, 0, 0], 0.6, 0.55, 0.45); ell(B, n, white, [0, 0.55, 0], 0.78, 0.5, 0.78); ring(B, n, c2, [0, 0.05, 0], 0.62, 0.08); }); break;
      case 'tricorn': head(n => { ell(B, n, c1, [0, 0.02, 0], 1.1, 0.2, 0.9); ell(B, n, c1, [0, 0.2, 0.0], 0.62, 0.3, 0.62); sph(B, n, c2, [0, 0.12, 0.88], 0.1); box(B, n, c2, [0, 0.0, 0.9], 0.25, 0.04, 0.04); }); break;
      case 'bunny': head(n => { ring(B, n, c2, [0, 0, 0], 0.8, 0.1); for (const x of [-1, 1]) { ell(B, n, c1, [x * 0.38, 0.8, -0.1], 0.2, 0.75, 0.09, [0, 0, -x * 0.12]); ell(B, n, c2, [x * 0.38, 0.8, -0.05], 0.1, 0.55, 0.05, [0, 0, -x * 0.12]); } }); break;
      case 'antlers': head(n => { for (const x of [-1, 1]) { cyl(B, n, brown, [x * 0.4, 0, -0.1], 0.07, 0.05, 0.8, [0, 0, -x * 0.3], 8); cyl(B, n, brown, [x * 0.6, 0.55, -0.1], 0.05, 0.03, 0.5, [0, 0, x * 0.5], 8); cyl(B, n, brown, [x * 0.52, 0.8, -0.1], 0.04, 0.02, 0.4, [0, 0, -x * 0.4], 8); cyl(B, n, brown, [x * 0.5, 0.3, -0.1], 0.04, 0.02, 0.35, [0.6, 0, -x * 0.2], 8); } }); break;
      case 'halo': head(n => { P(B, n, 'g_halo', () => G.lathe([[1, -0.5], [1.12, -0.3], [1.12, 0.3], [1, 0.5]], 28), mk(B, '#ffe890', 0.2, { emissive: [2.4, 2.0, 0.6], doubleSided: true }), [0, 0.8, -0.1], null, [0.6, 0.08, 0.6]); }); break;
      case 'flowers': head(n => { around(11, 0.84, (x, z, a, i) => { sph(B, n, i % 2 ? c1 : c2, [x, 0.08 + Math.sin(i) * 0.04, z * 0.9 - 0.02], 0.13); sph(B, n, gold, [x * 1.02, 0.12, z * 0.92], 0.04); }); around(11, 0.84, (x, z, a, i) => { sph(B, n, green, [x * 0.98, -0.04, z * 0.88], 0.07); }); }); break;
      case 'horns': head(n => { for (const x of [-1, 1]) { cyl(B, n, c1, [x * 0.5, 0.1, 0.05], 0.14, 0.01, 0.6, [0.1, 0, -x * 0.5], 10); } }); break;
      case 'helmet': head(n => { ell(B, n, steel, [0, 0.0, 0], 1.04, 0.84, 1.06); box(B, n, c1, [0, 0.45, 0.0], 0.1, 0.1, 1.5); box(B, n, c2, [0, 0.0, 0.94], 0.9, 0.12, 0.2); }); break;
      case 'headbow': head(n => { for (const x of [-1, 1]) ell(B, n, c1, [0.45 + x * 0.22, 0.1, 0.25], 0.22, 0.17, 0.08, [0, 0, x * 0.4]); sph(B, n, c2, [0.45, 0.1, 0.27], 0.09); }); break;
      case 'propeller': head(n => { ell(B, n, c1, [0, 0.05, 0], 0.78, 0.5, 0.8); ring(B, n, c2, [0, -0.05, 0], 0.8, 0.12); cyl(B, n, c2, [0, 0.45, 0], 0.03, 0.03, 0.22, null, 6); box(B, n, c1, [0, 0.7, 0], 0.9, 0.025, 0.14, [0, 0.6, 0]); box(B, n, c2, [0, 0.7, 0], 0.14, 0.025, 0.9, [0, 0.6, 0]); }); break;
      case 'tiara': head(n => { ring(B, n, c2, [0, -0.02, 0], 0.7, 0.08, [0.2, 0, 0]); around(5, 0.6, (x, z, a) => { if (z < 0) return; cyl(B, n, c2, [x, 0.0, z * 0.9 + 0.18], 0.09, 0.01, 0.3 - Math.abs(x) * 0.3, null, 6); }); sph(B, n, c1, [0, 0.14, 0.72], 0.1); }); break;
      case 'headband': head(n => { ring(B, n, c1, [0, -0.15, 0], 0.88, 0.16, [0.12, 0, 0]); sph(B, n, c2, [0.5, -0.1, 0.55], 0.1); sph(B, n, c2, [-0.5, -0.1, 0.55], 0.1); }); break;
      case 'sailor': head(n => { cyl(B, n, c1, [0, 0, 0], 0.78, 0.7, 0.28); ring(B, n, c2, [0, 0.0, 0], 0.8, 0.08); ring(B, n, c2, [0, 0.12, 0], 0.76, 0.05); sph(B, n, c2, [0, 0.3, 0], 0.08); }); break;
      case 'bowler': head(n => { ell(B, n, c1, [0, 0.12, 0], 0.66, 0.6, 0.68); ell(B, n, c1, [0, -0.02, 0], 0.95, 0.04, 0.95); ring(B, n, c2, [0, 0.05, 0], 0.66, 0.12); }); break;
      case 'fez': head(n => { cyl(B, n, c1, [0, 0, 0], 0.62, 0.45, 0.5, null, 18); cyl(B, n, c2, [0.0, 0.5, 0], 0.46, 0.46, 0.03); cyl(B, n, gold, [0.2, 0.5, 0.2], 0.01, 0.01, -0.45, [0, 0, 0.4], 5); sph(B, n, gold, [0.38, 0.1, 0.3], 0.07); }); break;
      case 'hardhat': head(n => { ell(B, n, c1, [0, 0.12, 0], 0.9, 0.62, 0.92); ell(B, n, c1, [0, -0.02, 0.2], 0.96, 0.05, 1.05); box(B, n, c2, [0, 0.62, 0], 0.12, 0.08, 1.1); }); break;
      case 'viking': head(n => { ell(B, n, steel, [0, 0.05, 0], 0.9, 0.6, 0.92); ring(B, n, gold, [0, -0.02, 0], 0.92, 0.12); for (const x of [-1, 1]) { cyl(B, n, white, [x * 0.92, 0.1, 0], 0.13, 0.02, 0.8, [0, 0, -x * 0.8], 8); } box(B, n, c1, [0, 0.55, 0], 0.08, 0.06, 1.2); }); break;
      case 'unicorn': head(n => { cyl(B, n, c2, [0, 0.25, 0.55], 0.14, 0.01, 0.9, [0.55, 0, 0], 10); around(5, 0.1, (x, z, a, i) => ring(B, n, c1, [0, 0.35 + i * 0.1, 0.62 + i * 0.07], 0.12 - i * 0.015, 0.025, [0.55, 0, 0])); for (const x of [-1, 1]) ell(B, n, c1, [x * 0.45, 0.1, 0.05], 0.1, 0.22, 0.05); }); break;
      // ------------------------------------------------ face
      case 'sunglasses': case 'glasses': case 'heartglasses': case 'goggles': case 'monocle': faceF(n => {
        const lensR = hd.er * (k === 'goggles' ? 3.2 : 2.5); const tint = k === 'sunglasses' ? mk(B, '#101018', 0.1, { alpha: 0.92 }) : k === 'heartglasses' ? mk(B, w.c1, 0.1, { alpha: 0.55 }) : mk(B, '#d8f0ff', 0.05, { alpha: 0.18 });
        const frame = k === 'goggles' ? mk(B, w.c1, 0.4, { metal: 0.3 }) : k === 'sunglasses' || k === 'glasses' ? mk(B, w.c2, 0.3, { metal: 0.5 }) : mk(B, w.c1, 0.4);
        const eyes = k === 'monocle' ? [1] : [-1, 1];
        for (const x of eyes) { const p = [x * hd.ex, hd.c[1] + hd.ey - hd.c[1] * 0 - hd.ry * 0.3 + 0.0, hd.c[2] + hd.ez - hd.c[2] + 0.0]; p[1] = hd.ey; p[2] = hd.ez + hd.er * 0.2;
          ring(B, n, frame, p, lensR, hd.er * 0.7, [PI / 2, 0, 0]); const L = cyl(B, n, tint, [p[0], p[1], p[2] - hd.er * 0.2], lensR * 0.96, lensR * 0.96, hd.er * 0.2, [PI / 2, 0, 0], 18); L.castShadow = false; }
        if (k !== 'monocle') { box(B, n, frame, [0, hd.ey, hd.ez + hd.er * 0.2], hd.ex * 2 - lensR * 2 + 0.002, hd.er * 0.5, hd.er * 0.5); for (const x of [-1, 1]) box(B, n, frame, [x * (hd.ex + lensR * 0.9), hd.ey, hd.ez - hd.rz * 0.35], hd.er * 0.4, hd.er * 0.4, hd.rz * 0.7); }
        if (k === 'goggles') ring(B, n, c2, [0, hd.ey * 0.3, 0], hd.rx * 1.02, hd.er * 1.2, [0.05, 0, 0]);
        if (k === 'heartglasses') for (const x of [-1, 1]) sph(B, n, c2, [x * (hd.ex + lensR * 0.7), hd.ey + lensR * 0.85, hd.ez], lensR * 0.22);
        if (k === 'monocle') cyl(B, n, gold, [hd.ex, hd.ey - lensR, hd.ez], 0.003, 0.003, lensR * 4, [0, 0, 0.15], 4); }); break;
      case 'mustache': faceF(n => { const y = hd.c[1] - hd.ry * 0.62, z = hd.c[2] + hd.rz * 0.55 + hd.snout; for (const x of [-1, 1]) P(B, n, 'g_must', () => G.capsule([[0, 0, 0], [0.5, -0.12, -0.05], [1, 0.12, -0.12]], [[0.12, 0.08], [0.1, 0.07], [0.02, 0.02]], 8, 3, { sub: 2 }), mk(B, w.c1, 0.9), [x * 0.02 * hr, y, z], [0, x > 0 ? 0 : PI, 0], [hr * 0.5, hr * 0.5, hr * 0.5]); }); break;
      case 'eyepatch': faceF(n => { const x = hd.ex; cyl(B, n, dark, [x, hd.ey, hd.ez + hd.er * 0.3], hd.er * 2.6, hd.er * 2.6, hd.er * 0.5, [PI / 2, 0, 0], 12); ring(B, n, dark, [0, hd.ey * 0.8, hd.c[2] * 0.2], hd.rx * 1.02, hd.er * 0.8, [0.12, 0, -0.2]); }); break;
      case 'mask': faceF(n => { const m = mk(B, w.c1, 0.5, DS); for (const x of [-1, 1]) { P(B, n, 'g_maskann', () => G.annulus(1.25, 2.9, 20), Object.assign({}, m), [x * hd.ex, hd.ey, hd.ez + hd.er * 0.3], [PI / 2, 0, 0], [hd.er, hd.er, hd.er]); } box(B, n, m, [0, hd.ey, hd.ez + hd.er * 0.2], hd.ex * 1.1, hd.er * 1.2, hd.er * 0.5); ring(B, n, m, [0, hd.ey * 0.8, hd.c[2] * 0.2], hd.rx * 1.02, hd.er * 1.6, [0.1, 0, 0]); }); break;
      case 'clownnose': faceF(n => { sph(B, n, mk(B, '#e22', 0.3, { sheen: 0.4 }), [0, hd.c[1] - hd.ry * 0.5, hd.c[2] + hd.rz * 0.6 + hd.snout * 1.3], hd.er * 2.2); }); break;
      // ------------------------------------------------ neck
      case 'collar': case 'bellcollar': case 'studs': case 'cowbell': neckF((n, r) => { ring(B, n, c1, [0, 0, 0], r * 1.12, r * 0.34); if (k === 'studs') around(10, r * 1.16, (x, z) => sph(B, n, steel, [x, 0, z], r * 0.07)); if (k === 'bellcollar') sph(B, n, gold, [0, -r * 0.1, r * 1.2], r * 0.17); if (k === 'cowbell') { cyl(B, n, gold, [0, -r * 0.55, r * 1.3], r * 0.2, r * 0.3, r * 0.4); ring(B, n, c2, [0, 0, 0], r * 1.13, r * 0.1); } else { sph(B, n, c2, [0, 0, r * 1.15], r * 0.1); } }); break;
      case 'bowtie': neckF((n, r) => { ring(B, n, c1, [0, 0, 0], r * 1.1, r * 0.18); for (const x of [-1, 1]) ell(B, n, c1, [x * r * 0.5, 0, r * 1.15], r * 0.5, r * 0.34, r * 0.1, [0, 0, x * 0.3]); sph(B, n, c2, [0, 0, r * 1.2], r * 0.17); }); break;
      case 'bandana': neckF((n, r) => { ring(B, n, c1, [0, 0, 0], r * 1.12, r * 0.3); flat(B, n, 'g_bandana', [[-1, 0.15], [1, 0.15], [0, -1.15]], Object.assign({}, c1, DS), [0, 0.05 * r, r * 1.14], [0.15, 0, 0], [r * 0.95, r * 1.0, r]); around(5, 0.6, (x, z, a, i) => { if (i > 3) return; sph(B, n, c2, [(i - 1.5) * r * 0.25, -r * (0.05 + (i % 2) * 0.25), r * 1.17], r * 0.06); }); }); break;
      case 'scarf': neckF((n, r) => { ring(B, n, c1, [0, 0, 0], r * 1.2, r * 0.55); ring(B, n, c2, [0, r * 0.1, 0], r * 1.22, r * 0.12); box(B, n, c1, [r * 0.55, -r * 0.7, r * 1.12], r * 0.45, r * 1.3, r * 0.1, [0.1, 0, 0.1]); box(B, n, c2, [r * 0.55, -r * 1.3, r * 1.14], r * 0.46, r * 0.14, r * 0.11, [0.1, 0, 0.1]); }); break;
      case 'ruffle': neckF((n, r) => { around(14, r * 1.12, (x, z, a, i) => ell(B, n, i % 2 ? c1 : c2, [x, 0, z], r * 0.26, r * 0.3, r * 0.26)); }); break;
      case 'lei': neckF((n, r) => { around(14, r * 1.18, (x, z, a, i) => { sph(B, n, i % 3 === 0 ? c2 : c1, [x, -r * 0.08 + (z > 0 ? -r * 0.15 : 0), z], r * 0.2); }); }); break;
      case 'pearls': neckF((n, r) => { around(18, r * 1.13, (x, z) => sph(B, n, mk(B, '#f6f2ea', 0.2, { metal: 0.3, sheen: 0.8 }), [x, z > 0 ? -r * 0.18 * z / r : 0, z], r * 0.1)); sph(B, n, c2, [0, -r * 0.3, r * 1.15], r * 0.16); }); break;
      case 'medal': neckF((n, r) => { ring(B, n, c1, [0, 0, 0], r * 1.1, r * 0.1); box(B, n, c1, [0, -r * 0.6, r * 1.1], r * 0.18, r * 1.2, r * 0.03, [0.15, 0, 0]); cyl(B, n, gold, [0, -r * 1.3, r * 1.15], r * 0.42, r * 0.42, r * 0.07, [PI / 2, 0, 0], 20); sph(B, n, c2, [0, -r * 1.3, r * 1.2], r * 0.14); }); break;
      case 'tie': neckF((n, r) => { ring(B, n, white, [0, 0, 0], r * 1.1, r * 0.2); flat(B, n, 'g_tie', [[-0.2, 0], [0.2, 0], [0.32, -1.5], [0, -1.8], [-0.32, -1.5]], c1, [0, -r * 0.1, r * 1.14], [0.2, 0, 0], [r, r, r]); sph(B, n, c1, [0, -r * 0.1, r * 1.14], r * 0.17); }); break;
      // ------------------------------------------------ body
      case 'sweater': case 'tee': case 'hoodie': case 'raincoat': case 'vest': case 'tux': case 'lifejacket': case 'armor': bodyF(n => {
        const f = { sweater: 0.62, tee: 0.45, hoodie: 0.66, raincoat: 0.7, vest: 0.42, tux: 0.55, lifejacket: 0.42, armor: 0.52 }[k]; const zo = bd.L * (k === 'vest' || k === 'lifejacket' ? 0.14 : 0.08);
        const base = (k === 'armor' ? mk(B, w.c1, 0.3, Object.assign({ metal: 0.8 }, DS)) : Object.assign({}, c1, DS));
        tubeZ(B, n, base, [0, 0, zo], bd.rx * 1.1, bd.ry * 1.12, bd.L * f);
        tubeZ(B, n, Object.assign({}, c2, DS), [0, 0, zo + bd.L * f * 0.5], bd.rx * 1.12, bd.ry * 1.14, bd.L * 0.035); tubeZ(B, n, Object.assign({}, c2, DS), [0, 0, zo - bd.L * f * 0.5], bd.rx * 1.12, bd.ry * 1.14, bd.L * 0.035);
        if (w.pat === 'striped' || w.pat === 'checked') for (let i = 0; i < 4; i++) tubeZ(B, n, Object.assign({}, c2, DS), [0, 0, zo + (i - 1.5) * bd.L * f * 0.2], bd.rx * 1.115, bd.ry * 1.135, bd.L * f * 0.07);
        if (w.pat === 'dotted' || w.pat === 'starred') for (let i = 0; i < 8; i++) sph(B, n, c2, [Math.sin(i * 2.4) * bd.rx * 0.9, bd.ry * (0.55 + (i % 2) * 0.35), zo + (i / 7 - 0.5) * bd.L * f * 0.8], bd.ry * 0.1);
        if (k === 'vest' || k === 'tux') for (let i = 0; i < 3; i++) sph(B, n, k === 'tux' ? white : gold, [0, bd.ry * 1.14, zo + (i - 1) * bd.L * 0.1], bd.ry * 0.07);
        if (k === 'tux') ell(B, n, white, [0, bd.ry * 0.2, zo + bd.L * f * 0.28], bd.rx * 0.8, bd.ry * 0.95, bd.L * 0.18);
        if (k === 'hoodie') { ell(B, n, c1, [0, bd.ry * 0.95, zo + bd.L * f * 0.46], bd.rx * 0.8, bd.ry * 0.4, bd.L * 0.1); box(B, n, c2, [0, -bd.ry * 0.5, zo - bd.L * 0.02], bd.rx * 1.2, bd.ry * 0.3, bd.L * 0.18); }
        if (k === 'lifejacket') { ell(B, n, c1, [0, bd.ry * 0.95, zo + bd.L * f * 0.45], bd.rx * 0.9, bd.ry * 0.28, bd.L * 0.1); box(B, n, c2, [0, bd.ry * 1.15, zo], bd.rx * 0.4, bd.ry * 0.04, bd.L * f); }
        if (k === 'armor') { for (const x of [-1, 1]) ell(B, n, steel, [x * bd.rx * 0.95, bd.ry * 0.85, zo + bd.L * f * 0.4], bd.rx * 0.45, bd.ry * 0.3, bd.L * 0.12); ring(B, n, gold, [0, 0, zo], bd.rx * 1.14, bd.L * 0.04, [PI / 2, 0, 0]); } }); break;
      case 'cape': bodyF(n => { const wd = bd.rx * 2.4, len = bd.L * 1.0; box(B, n, Object.assign({}, c1, DS), [0, bd.ry * 0.75, -len * 0.05], wd, 0.012, len, [-0.28, 0, 0]); box(B, n, c2, [0, bd.ry * 0.95, bd.L * 0.42], wd * 0.5, bd.ry * 0.3, bd.L * 0.08); box(B, n, c2, [0, bd.ry * 0.28 - bd.ry * 0.0, -len * 0.5 - 0.02], wd, 0.016, 0.03, [-0.28, 0, 0]); }); break;
      case 'poncho': bodyF(n => { tubeZ(B, n, Object.assign({}, c1, DS), [0, 0, bd.L * 0.12], bd.rx * 1.15, bd.ry * 1.2, bd.L * 0.55, 1.35); tubeZ(B, n, Object.assign({}, c2, DS), [0, 0, bd.L * 0.12 - bd.L * 0.27], bd.rx * 1.55, bd.ry * 1.62, bd.L * 0.03); }); break;
      case 'tutu': bodyF(n => { const m = Object.assign({}, c1, DS); for (let i = 0; i < 3; i++) P(B, n, 'g_tutu', () => G.annulus(0.5, 1, 32), m, [0, -bd.ry * (0.2 + i * 0.12), bd.L * 0.06], [0.05 * i, i, 0.0], [bd.rx * (2.4 + i * 0.5), 1, bd.rx * (2.4 + i * 0.5)]); tubeZ(B, n, Object.assign({}, c2, DS), [0, 0, bd.L * 0.06], bd.rx * 1.12, bd.ry * 1.14, bd.L * 0.08); }); break;
      case 'dress': bodyF(n => { tubeZ(B, n, Object.assign({}, c1, DS), [0, 0, bd.L * 0.1], bd.rx * 1.1, bd.ry * 1.12, bd.L * 0.45); tubeZ(B, n, Object.assign({}, c1, DS), [0, -bd.ry * 0.35, bd.L * 0.0], bd.rx * 1.3, bd.ry * 1.0, bd.L * 0.3, 1.6); ring(B, n, c2, [0, bd.ry * 0.1, bd.L * 0.3], bd.rx * 1.14, bd.L * 0.03, [PI / 2, 0, 0]); sph(B, n, c2, [0, bd.ry * 1.1, bd.L * 0.2], bd.ry * 0.12); }); break;
      case 'harness': bodyF(n => { for (const z of [0.1, 0.26]) tubeZ(B, n, Object.assign({}, c1, DS), [0, 0, bd.L * z], bd.rx * 1.08, bd.ry * 1.1, bd.L * 0.06); box(B, n, c1, [0, bd.ry * 1.1, bd.L * 0.18], bd.rx * 0.1, bd.ry * 0.04, bd.L * 0.16); ring(B, n, steel, [0, bd.ry * 1.16, bd.L * 0.18], bd.ry * 0.14, bd.ry * 0.05, [PI / 2, 0, 0]); sph(B, n, c2, [0, bd.ry * 1.1, bd.L * 0.1], bd.ry * 0.07); }); break;
      case 'saddle': bodyF(n => { box(B, n, c1, [0, bd.ry * 1.06, bd.L * 0.02], bd.rx * 2.1, bd.ry * 0.07, bd.L * 0.42); for (const x of [-1, 1]) box(B, n, c1, [x * bd.rx * 1.05, bd.ry * 0.55, bd.L * 0.02], bd.ry * 0.07, bd.ry * 1.2, bd.L * 0.42, [0, 0, x * 0.2]); box(B, n, c2, [0, bd.ry * 1.1, bd.L * 0.02], bd.rx * 1.0, bd.ry * 0.05, bd.L * 0.26); }); break;
      case 'skirt': bodyF(n => { ring(B, n, c2, [0, -bd.ry * 0.1, bd.L * 0.1], bd.rx * 1.15, bd.ry * 0.12, [PI / 2, 0, 0]); around(22, bd.rx * 1.2, (x, z, a, i) => cyl(B, n, i % 2 ? c1 : green, [x, -bd.ry * 0.1, bd.L * 0.1 + z * bd.ry / bd.rx * 0.2], bd.rx * 0.06, bd.rx * 0.015, bd.ry * 1.1, [0, 0, 0])); }); break;
      // ------------------------------------------------ back
      case 'wings': case 'batwings': case 'butterfly': case 'dragonwings': bodyF(n => {
        const S = Math.max(bd.L * 0.5, bd.ry * 3); const mat = Object.assign({}, k === 'wings' ? white : k === 'butterfly' ? c1 : k === 'dragonwings' ? c1 : dark, DS);
        const shape = k === 'wings' ? [[0, 0], [0.5, 0.5], [0.9, 0.75], [1.2, 0.6], [1.05, 0.3], [1.15, 0.05], [0.9, -0.15], [0.55, -0.25], [0.2, -0.15]]
          : k === 'butterfly' ? [[0, 0], [0.4, 0.55], [1.0, 0.9], [1.25, 0.6], [1.0, 0.15], [1.1, -0.3], [0.7, -0.6], [0.3, -0.35]]
            : [[0, 0], [0.4, 0.5], [0.9, 0.9], [1.2, 0.55], [1.0, 0.35], [1.1, 0.0], [0.8, 0.12], [0.8, -0.2], [0.45, -0.1], [0.3, -0.3]];
        for (const x of [-1, 1]) { const pivot = new Node('wing'); pivot.pos = [x * bd.rx * 0.45, bd.ry * 0.85, bd.L * 0.06]; pivot.userData.sg = x; n.add(pivot); pivot.rot = [0, 0, 0];
          const sp = new Node('wingS'); pivot.add(sp); sp.rot = [-PI / 2 + 0.0, x > 0 ? -PI / 2 : PI / 2, 0]; sp.scl = [S * 0.4, S * 0.4, 1];
          const wn = flat(B, sp, 'g_wing_' + k, shape, mat, [0, 0, 0], [0, 0, 0], [x > 0 ? -1 : 1, 1, 1]); wn.userData.wing = 1;
          if (k === 'dragonwings') { for (const [a, b] of [[0.9, 0.9], [1.1, 0.5], [1.1, 0]]) cyl(B, sp, c2, [0, 0, 0], 0.012, 0.01, Math.hypot(a, b), [0, 0, -Math.atan2(a, b)], 5).rot = [0, 0, 0]; }
          if (k === 'butterfly') { sph(B, sp, c2, [0.8, 0.45, 0.01], 0.12); sph(B, sp, c2, [0.6, -0.25, 0.01], 0.09); }
          n.userData.hasWings = true; }
      }); break;
      case 'backpack': bodyF(n => { box(B, n, c1, [0, bd.ry * 1.05, -bd.L * 0.02], bd.rx * 1.5, bd.ry * 1.3, bd.L * 0.2); box(B, n, c2, [0, bd.ry * 1.45, -bd.L * 0.02], bd.rx * 1.42, bd.ry * 0.12, bd.L * 0.22); sph(B, n, gold, [0, bd.ry * 1.25, bd.L * 0.09], bd.ry * 0.07); for (const x of [-1, 1]) box(B, n, c2, [x * bd.rx * 0.5, bd.ry * 0.5, bd.L * 0.1], bd.rx * 0.12, bd.ry * 1.6, bd.L * 0.05); }); break;
      case 'jetpack': bodyF(n => { for (const x of [-1, 1]) { cyl(B, n, steel, [x * bd.rx * 0.45, bd.ry * 0.95, -bd.L * 0.08], bd.ry * 0.28, bd.ry * 0.28, bd.L * 0.3, [PI / 2, 0, 0]); cyl(B, n, mk(B, '#ff8a20', 0.2, { emissive: [3, 1.1, 0.2] }), [x * bd.rx * 0.45, bd.ry * 0.95, -bd.L * 0.1], bd.ry * 0.2, 0.001, bd.L * 0.3, [-PI / 2, 0, 0], 10); } box(B, n, c1, [0, bd.ry * 1.0, bd.L * 0.06], bd.rx * 1.3, bd.ry * 0.5, bd.L * 0.1); }); break;
      case 'umbrella': bodyF(n => { cyl(B, n, steel, [0, bd.ry * 0.9, 0], 0.006, 0.006, bd.ry * 5.5, null, 6); P(B, n, 'g_umb', () => G.lathe([[1, 0], [0.92, 0.28], [0.65, 0.6], [0.3, 0.82], [0.001, 0.9]], 16), Object.assign({}, c1, DS), [0, bd.ry * 5.0, 0], null, [bd.rx * 3.2, bd.ry * 1.3, bd.rx * 3.2]); cyl(B, n, c2, [0, bd.ry * 5.0 + bd.ry * 1.17, 0], 0.012, 0.004, bd.ry * 0.5, null, 6); }); break;
      case 'fins': bodyF(n => { flat(B, n, 'g_sfin', [[-0.5, 0], [0.5, 0], [-0.1, 1.4]], Object.assign({}, mk(B, w.c1, 0.4, { metal: 0.2 }), DS), [0, bd.ry * 1.0, 0], [0, PI / 2, 0], [bd.L * 0.3, bd.ry * 1.4, 1]); }); break;
      default: break;
    }
    return out;
  }

  PS.Gear = { buildToy, buildLaser, buildBed, wearNodes };
})(window.PS);
