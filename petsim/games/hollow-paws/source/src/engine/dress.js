/* Hollow Paws Release 1 — procedural costumes (500) and beds (500). */
(function (HP) {
  const PI = Math.PI;
  const mat = (c, o) => { o = o || {}; const m = { color: c, roughness: o.r == null ? 0.7 : o.r, metalness: o.m || 0 }; if (o.g) { m.emissive = new THREE.Color(o.g); m.emissiveIntensity = o.gi || 0.7; } if (o.side) m.side = o.side; if (o.t) { m.transparent = true; m.opacity = o.t; } return new THREE.MeshStandardMaterial(m); };
  const G = {
    box: (w, h, d) => new THREE.BoxGeometry(w, h, d), sph: (r, sx, sy, sz) => { const g = new THREE.SphereGeometry(r, 12, 9); if (sx) g.scale(sx, sy, sz); return g; },
    cyl: (rt, rb, h, s, open) => new THREE.CylinderGeometry(rt, rb, h, s || 14, 1, !!open), cone: (r, h, s) => new THREE.ConeGeometry(r, h, s || 8), tor: (R, r, s) => new THREE.TorusGeometry(R, r, 6, s || 18)
  };
  const put = (parent, geo, m, x, y, z, rx, ry, rz) => { const me = new THREE.Mesh(geo, m); me.position.set(x || 0, y || 0, z || 0); me.rotation.set(rx || 0, ry || 0, rz || 0); parent.add(me); return me; };
  const grp = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); parent.add(g); return g; };

  function ctxFor(res, plan, c) {
    const rig = res.rig, A = rig.attach, len = res.length || 0.5;
    const glow = c.glow ? { g: c.c2, gi: 0.65 } : {};
    const k = { plan, hh: A ? A.headH : plan === 'snake' ? 0.03 : plan === 'fish' ? 0.14 : 0.1 * Math.max(0.5, len), hl: A ? A.headL : 0.1 * Math.max(0.5, len), nr: A ? A.neckR : 0.06, nl: A ? A.neckLen : 0.1,
      head: A ? A.head : rig.head || rig.body || res.root, neck: A ? A.neck : rig.head || rig.body || res.root, body: rig.body, M: rig.M || { L: len, W: 0.12 * len, H: 0.12 * len } };
    k.m1 = mat(c.c1, Object.assign({ r: 0.7 }, glow)); k.m2 = mat(c.c2, Object.assign({ r: 0.5 }, c.rarity >= 3 ? { m: 0.6, r: 0.35 } : {}, glow));
    k.gold = mat('#d8b040', { m: 0.9, r: 0.3 }); k.dark = mat('#0a0810', { r: 0.8 }); k.white = mat('#f2efe6', { r: 0.6 }); k.glassM = mat('#10121a', { r: 0.1, m: 0.4 });
    return k;
  }
  function tube(par, len, rx, ry, m, z) { const g = G.cyl(1, 1, len, 18, true); g.rotateX(PI / 2); const me = put(par, g, m, 0, 0, z || 0); me.scale.set(rx, ry, 1); me.material.side = THREE.DoubleSide; return me; }
  function bow(par, s, m1, m2, x, y, z) { const g = grp(par, x, y, z); [-1, 1].forEach((sd) => put(g, G.cone(s * 0.6, s * 1.1, 6), m1, sd * s * 0.7, 0, 0, 0, 0, -sd * PI / 2)); put(g, G.sph(s * 0.32), m2, 0, 0, 0); return g; }
  function limb(par, a, b, r, m) { const d = b.clone().sub(a), L = d.length(), g = G.cyl(r * 0.7, r, L, 6), me = new THREE.Mesh(g, m); me.position.copy(a).add(b).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); par.add(me); return me; }
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const SH = {
    /* ---- head ---- */
    tophat(k, p) { const g = grp(p, 0, k.hh * 0.85, k.hl * 0.1); put(g, G.cyl(k.hh * 0.85, k.hh * 0.85, k.hh * 0.06, 20), k.m1, 0, 0, 0); put(g, G.cyl(k.hh * 0.52, k.hh * 0.52, k.hh * 1.1, 18), k.m1, 0, k.hh * 0.55, 0); put(g, G.cyl(k.hh * 0.54, k.hh * 0.54, k.hh * 0.2, 18), k.m2, 0, k.hh * 0.15, 0); },
    witchhat(k, p) { const g = grp(p, 0, k.hh * 0.85, k.hl * 0.1); put(g, G.cyl(k.hh * 1.2, k.hh * 1.2, k.hh * 0.05, 22), k.m1, 0, 0, 0); put(g, G.cone(k.hh * 0.6, k.hh * 1.9, 14), k.m1, 0, k.hh * 0.95, 0, 0.0, 0, 0.25); put(g, G.tor(k.hh * 0.56, k.hh * 0.07), k.m2, 0, k.hh * 0.12, 0, PI / 2); },
    partyhat(k, p) { const g = grp(p, 0, k.hh * 0.85, k.hl * 0.1); put(g, G.cone(k.hh * 0.5, k.hh * 1.4, 12), k.m1, 0, k.hh * 0.7, 0); put(g, G.tor(k.hh * 0.32, k.hh * 0.05), k.m2, 0, k.hh * 0.4, 0, PI / 2); put(g, G.tor(k.hh * 0.2, k.hh * 0.05), k.m2, 0, k.hh * 0.8, 0, PI / 2); put(g, G.sph(k.hh * 0.14), k.m2, 0, k.hh * 1.4, 0); },
    beanie(k, p) { const g = grp(p, 0, k.hh * 0.7, k.hl * 0.1); put(g, G.sph(k.hh * 0.62, 1, 0.8, 1.05), k.m1, 0, k.hh * 0.1, 0); put(g, G.tor(k.hh * 0.6, k.hh * 0.1), k.m2, 0, -k.hh * 0.1, 0, PI / 2); put(g, G.sph(k.hh * 0.15), k.m2, 0, k.hh * 0.62, 0); },
    crown(k, p) { const g = grp(p, 0, k.hh * 0.85, k.hl * 0.15); put(g, G.cyl(k.hh * 0.5, k.hh * 0.5, k.hh * 0.14, 16, true), k.m2, 0, 0, 0).material.side = THREE.DoubleSide; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; put(g, G.cone(k.hh * 0.07, k.hh * 0.38, 4), k.m2, Math.cos(a) * k.hh * 0.5, k.hh * 0.25, Math.sin(a) * k.hh * 0.5); put(g, G.sph(k.hh * 0.05), k.m1, Math.cos(a) * k.hh * 0.5, k.hh * 0.48, Math.sin(a) * k.hh * 0.5); } },
    tiara(k, p) { const g = grp(p, 0, k.hh * 0.8, k.hl * 0.35); for (let i = -2; i <= 2; i++) { const h = 0.3 - Math.abs(i) * 0.06; put(g, G.cone(k.hh * 0.06, k.hh * h * 1.6, 4), k.m2, i * k.hh * 0.16, k.hh * h * 0.5, -Math.abs(i) * k.hh * 0.04); } put(g, G.sph(k.hh * 0.08), k.m1, 0, k.hh * 0.38, 0); put(g, G.tor(k.hh * 0.5, k.hh * 0.03), k.m2, 0, 0, -k.hh * 0.3, PI / 2); },
    horns(k, p) { [-1, 1].forEach((s) => { let a = V(s * k.hh * 0.38, k.hh * 0.78, k.hl * 0.05); [[0.35, 1], [0.5, 0.7], [0.3, 0.3]].forEach(([dx, dy], i) => { const b = a.clone().add(V(s * dx * k.hh * 0.5, dy * k.hh * 0.45, -i * k.hh * 0.05)); limb(p, a, b, k.hh * (0.13 - i * 0.03), k.m1); a = b; }); put(p, G.sph(k.hh * 0.05), k.m2, a.x, a.y, a.z); }); },
    bunnyears(k, p) { [-1, 1].forEach((s) => { put(p, G.sph(k.hh * 0.2, 1, 3.2, 0.5), k.m1, s * k.hh * 0.3, k.hh * 1.4, k.hl * 0.05, 0, 0, -s * 0.18); put(p, G.sph(k.hh * 0.12, 1, 2.8, 0.4), k.m2, s * k.hh * 0.3, k.hh * 1.4, k.hl * 0.09, 0, 0, -s * 0.18); }); },
    catears(k, p) { [-1, 1].forEach((s) => { put(p, G.cone(k.hh * 0.28, k.hh * 0.6, 4), k.m1, s * k.hh * 0.42, k.hh * 0.95, 0, 0, 0, -s * 0.2); put(p, G.cone(k.hh * 0.15, k.hh * 0.38, 4), k.m2, s * k.hh * 0.42, k.hh * 0.92, k.hh * 0.06, 0, 0, -s * 0.2); }); },
    antlers(k, p) { [-1, 1].forEach((s) => { const a = V(s * k.hh * 0.3, k.hh * 0.8, 0), b = V(s * k.hh * 0.7, k.hh * 1.5, -k.hh * 0.1); limb(p, a, b, k.hh * 0.07, k.m1); [[0.4, 0.8], [0.7, 1.2]].forEach(([t, h]) => { const q = a.clone().lerp(b, t); limb(p, q, V(q.x + s * k.hh * 0.3, q.y + k.hh * 0.4, q.z + k.hh * 0.1), k.hh * 0.045, k.m1); }); }); },
    helmet(k, p) { const g = grp(p, 0, k.hh * 0.6, k.hl * 0.05); put(g, G.sph(k.hh * 0.68, 1, 0.85, 1.12), k.m1, 0, 0, 0); put(g, G.box(k.hh * 0.1, k.hh * 0.14, k.hh * 1.3), k.m2, 0, k.hh * 0.5, 0); put(g, G.tor(k.hh * 0.66, k.hh * 0.05), k.m2, 0, -k.hh * 0.14, 0, PI / 2); },
    sombrero(k, p) { const g = grp(p, 0, k.hh * 0.85, k.hl * 0.1); put(g, G.cyl(k.hh * 1.8, k.hh * 1.8, k.hh * 0.05, 24), k.m1, 0, 0, 0); put(g, G.cyl(k.hh * 0.35, k.hh * 0.5, k.hh * 0.7, 14), k.m1, 0, k.hh * 0.35, 0); put(g, G.tor(k.hh * 0.5, k.hh * 0.06), k.m2, 0, k.hh * 0.1, 0, PI / 2); put(g, G.tor(k.hh * 1.7, k.hh * 0.03), k.m2, 0, 0, 0, PI / 2); },
    /* ---- hair ---- */
    headbow(k, p) { bow(p, k.hh * 0.28, k.m1, k.m2, k.hh * 0.32, k.hh * 0.95, k.hl * 0.1); },
    flowercrown(k, p) { for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; put(p, G.sph(k.hh * 0.11), i % 2 ? k.m1 : k.m2, Math.cos(a) * k.hh * 0.5, k.hh * 0.78, k.hl * 0.1 + Math.sin(a) * k.hh * 0.55); put(p, G.sph(k.hh * 0.05), k.gold, Math.cos(a) * k.hh * 0.5, k.hh * 0.8, k.hl * 0.1 + Math.sin(a) * k.hh * 0.55); } },
    ribbon(k, p) { put(p, G.box(k.hh * 0.9, k.hh * 0.06, k.hh * 0.28), k.m1, 0, k.hh * 0.95, k.hl * 0.05, 0.1, 0, 0.12); put(p, G.box(k.hh * 0.3, k.hh * 0.5, k.hh * 0.05), k.m2, k.hh * 0.45, k.hh * 0.7, k.hl * 0.05, 0, 0, 0.3); put(p, G.box(k.hh * 0.3, k.hh * 0.5, k.hh * 0.05), k.m2, k.hh * 0.55, k.hh * 0.62, k.hl * 0.05, 0, 0, -0.1); },
    headband(k, p) { put(p, G.tor(k.hh * 0.58, k.hh * 0.07), k.m1, 0, k.hh * 0.62, k.hl * 0.05, PI / 2.3); put(p, G.sph(k.hh * 0.09), k.m2, 0, k.hh * 0.92, k.hl * 0.2); },
    mohawk(k, p) { for (let i = 0; i < 7; i++) put(p, G.cone(k.hh * 0.1, k.hh * (0.5 - Math.abs(i - 3) * 0.05), 4), i % 2 ? k.m1 : k.m2, 0, k.hh * 0.95, k.hl * (0.45 - i * 0.14)); },
    halo(k, p) { put(p, G.tor(k.hh * 0.6, k.hh * 0.06, 24), mat('#fff2b0', { r: 0.3, g: '#ffe080', gi: 2 }), 0, k.hh * 1.5, k.hl * 0.05, PI / 2); put(p, G.tor(k.hh * 0.6, k.hh * 0.035, 24), k.m1, 0, k.hh * 1.5, k.hl * 0.05, PI / 2).scale.setScalar(1.12); },
    /* ---- face ---- */
    sunglasses(k, p) { [-1, 1].forEach((s) => put(p, G.cyl(k.hh * 0.24, k.hh * 0.24, k.hh * 0.05, 14), k.glassM, s * k.hh * 0.3, k.hh * 0.22, k.hl * 0.45, PI / 2)); put(p, G.box(k.hh * 0.2, k.hh * 0.05, k.hh * 0.05), k.m1, 0, k.hh * 0.26, k.hl * 0.47); [-1, 1].forEach((s) => put(p, G.box(k.hh * 0.04, k.hh * 0.04, k.hh * 0.7), k.m1, s * k.hh * 0.55, k.hh * 0.26, k.hl * 0.2)); },
    monocle(k, p) { put(p, G.tor(k.hh * 0.22, k.hh * 0.03), k.gold, k.hh * 0.3, k.hh * 0.22, k.hl * 0.47); limb(p, V(k.hh * 0.3, k.hh * 0.0, k.hl * 0.47), V(k.hh * 0.5, -k.hh * 0.5, k.hl * 0.3), k.hh * 0.015, k.gold); },
    eyepatch(k, p) { put(p, G.cyl(k.hh * 0.22, k.hh * 0.22, k.hh * 0.04, 14), k.dark, k.hh * 0.3, k.hh * 0.22, k.hl * 0.46, PI / 2); put(p, G.tor(k.hh * 0.58, k.hh * 0.02), k.dark, 0, k.hh * 0.3, k.hl * 0.05, PI / 2.6); },
    mask(k, p) { put(p, G.sph(k.hh * 0.72, 1, 0.3, 0.7), k.m1, 0, k.hh * 0.25, k.hl * 0.35); [-1, 1].forEach((s) => put(p, G.sph(k.hh * 0.14, 1.4, 0.8, 0.4), k.dark, s * k.hh * 0.3, k.hh * 0.27, k.hl * 0.55)); put(p, G.cone(k.hh * 0.09, k.hh * 0.5, 4), k.m2, k.hh * 0.62, k.hh * 0.62, k.hl * 0.3, 0, 0, -0.7); },
    mustache(k, p) { [-1, 1].forEach((s) => put(p, G.sph(k.hh * 0.26, 1.6, 0.5, 0.6), k.m1, s * k.hh * 0.22, -k.hh * 0.03, k.hl * 0.85, 0, 0, -s * 0.35)); },
    fangs(k, p) { [-1, 1].forEach((s) => put(p, G.cone(k.hh * 0.05, k.hh * 0.28, 5), k.white, s * k.hh * 0.14, -k.hh * 0.22, k.hl * 0.78, PI, 0, 0)); },
    /* ---- neck (neck group: axis z) ---- */
    bowtie(k, p) { bow(p, k.nr * 0.55, k.m1, k.m2, 0, -k.nr * 1.1, k.nl * 0.35); },
    scarf(k, p) { put(p, G.tor(k.nr * 1.12, k.nr * 0.3), k.m1, 0, 0, k.nl * 0.3); put(p, G.tor(k.nr * 1.12, k.nr * 0.12), k.m2, 0, 0, k.nl * 0.3).scale.setScalar(1.08); put(p, G.box(k.nr * 0.5, k.nr * 2, k.nr * 0.1), k.m1, k.nr * 0.5, -k.nr * 1.7, k.nl * 0.3, 0, 0, 0.1); put(p, G.box(k.nr * 0.5, k.nr * 0.3, k.nr * 0.12), k.m2, k.nr * 0.5, -k.nr * 2.2, k.nl * 0.3); },
    bandana(k, p) { put(p, G.tor(k.nr * 1.1, k.nr * 0.2), k.m1, 0, 0, k.nl * 0.3); put(p, G.cone(k.nr * 1.0, k.nr * 1.5, 3), k.m1, 0, -k.nr * 1.5, k.nl * 0.3, 0, 0, PI).scale.set(1, 1, 0.1); for (let i = 0; i < 3; i++) put(p, G.sph(k.nr * 0.1), k.m2, (i - 1) * k.nr * 0.4, -k.nr * (1.3 + (i % 2) * 0.3), k.nl * 0.3 + k.nr * 0.08); },
    bellcollar(k, p) { put(p, G.tor(k.nr * 1.12, k.nr * 0.12), k.m1, 0, 0, k.nl * 0.3); put(p, G.sph(k.nr * 0.3), k.gold, 0, -k.nr * 1.3, k.nl * 0.3); put(p, G.box(k.nr * 0.5, k.nr * 0.04, k.nr * 0.04), k.dark, 0, -k.nr * 1.35, k.nl * 0.3 + k.nr * 0.25); },
    pearls(k, p) { for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; put(p, G.sph(k.nr * 0.2), i % 4 === 0 ? k.m2 : k.white, Math.cos(a) * k.nr * 1.18, Math.sin(a) * k.nr * 1.18, k.nl * 0.3); } },
    ruff(k, p) { for (let i = 0; i < 3; i++) put(p, G.tor(k.nr * (1.3 + i * 0.2), k.nr * 0.14), i % 2 ? k.m2 : k.m1, 0, 0, k.nl * (0.15 + i * 0.12)); },
    spikecollar(k, p) { put(p, G.tor(k.nr * 1.12, k.nr * 0.13), k.m1, 0, 0, k.nl * 0.3); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; put(p, G.cone(k.nr * 0.1, k.nr * 0.4, 5), k.m2, Math.cos(a) * k.nr * 1.25, Math.sin(a) * k.nr * 1.25, k.nl * 0.3, 0, 0, a - PI / 2); } },
    medal(k, p) { put(p, G.tor(k.nr * 1.12, k.nr * 0.1), k.m1, 0, 0, k.nl * 0.3); put(p, G.box(k.nr * 0.35, k.nr * 1.1, k.nr * 0.05), k.m2, 0, -k.nr * 1.5, k.nl * 0.3); put(p, G.cyl(k.nr * 0.45, k.nr * 0.45, k.nr * 0.08, 16), k.gold, 0, -k.nr * 2.2, k.nl * 0.3, PI / 2); put(p, G.sph(k.nr * 0.15), k.m2, 0, -k.nr * 2.2, k.nl * 0.3 + k.nr * 0.08); },
    /* ---- body (group on body: z = length) ---- */
    vest(k, p) { const M = k.M; tube(p, M.L * 0.42, M.W * 1.1, M.H * 1.1, k.m1, M.L * 0.12); for (let i = 0; i < 3; i++) put(p, G.sph(M.W * 0.1), k.m2, 0, -M.H * 1.05, M.L * (0.02 + i * 0.1)); },
    sweater(k, p) { const M = k.M; tube(p, M.L * 0.6, M.W * 1.12, M.H * 1.12, k.m1, M.L * 0.1); [0, 1, 2].forEach((i) => tube(p, M.L * 0.06, M.W * 1.14, M.H * 1.14, k.m2, M.L * (0.0 + i * 0.16))); put(p, G.tor(M.W * 0.85, M.W * 0.12), k.m2, 0, 0, M.L * 0.42); },
    armor(k, p) { const M = k.M, mm = mat('#7a7a86', { m: 0.9, r: 0.3 }); tube(p, M.L * 0.5, M.W * 1.1, M.H * 1.1, mm, M.L * 0.1); [0, 1, 2, 3].forEach((i) => tube(p, M.L * 0.04, M.W * 1.15, M.H * 1.15, k.m2, M.L * (-0.08 + i * 0.12))); put(p, G.sph(M.W * 0.22), k.m1, 0, M.H * 0.9, M.L * 0.34); },
    tutu(k, p) { const M = k.M, g = G.cyl(1, 1.9, M.L * 0.18, 20, true); g.rotateX(PI / 2); const me = put(p, g, k.m1, 0, -M.H * 0.1, M.L * 0.0); me.scale.set(M.W * 1.1, M.H * 1.1, 1); me.material.side = THREE.DoubleSide; const me2 = put(p, g, k.m2, 0, -M.H * 0.18, M.L * 0.0); me2.scale.set(M.W * 1.0, M.H * 0.95, 1); me2.material.side = THREE.DoubleSide; },
    harness(k, p) { const M = k.M; [0.28, 0.05].forEach((z) => tube(p, M.L * 0.05, M.W * 1.1, M.H * 1.1, k.m1, M.L * z)); put(p, G.box(M.W * 0.08, M.H * 0.06, M.L * 0.4), k.m1, 0, M.H * 1.1, M.L * 0.16); put(p, G.tor(M.W * 0.18, M.W * 0.04), k.gold, 0, M.H * 1.15, M.L * 0.1, PI / 2); },
    bandolier(k, p) { const M = k.M; put(p, G.tor(M.W * 1.1, M.W * 0.1), k.m1, 0, 0, M.L * 0.12, 0, 0.55, 0).scale.set(1, M.H / M.W, 1); for (let i = 0; i < 5; i++) put(p, G.box(M.W * 0.18, M.W * 0.18, M.W * 0.1), k.m2, 0, M.H * 1.05 - i * M.H * 0.01, M.L * (0.02 + i * 0.05)); },
    blanket(k, p) { const M = k.M; put(p, G.box(M.W * 2.2, M.H * 0.06, M.L * 0.5), k.m1, 0, M.H * 1.02, M.L * 0.08); [-1, 1].forEach((s) => { put(p, G.box(M.W * 0.06, M.H * 1.1, M.L * 0.5), k.m1, s * M.W * 1.1, M.H * 0.5, M.L * 0.08, 0, 0, s * 0.1); put(p, G.box(M.W * 0.07, M.H * 0.1, M.L * 0.5), k.m2, s * M.W * 1.1, -M.H * 0.0, M.L * 0.08); }); },
    tuxedo(k, p) { const M = k.M; tube(p, M.L * 0.5, M.W * 1.1, M.H * 1.1, k.m1, M.L * 0.1); put(p, G.box(M.W * 0.6, M.H * 0.04, M.L * 0.34), k.white, 0, -M.H * 1.08, M.L * 0.14); bow(p, M.W * 0.2, k.m2, k.m2, 0, -M.H * 1.0, M.L * 0.34); [0, 1, 2].forEach((i) => put(p, G.sph(M.W * 0.06), k.gold, 0, -M.H * 1.1, M.L * (0.05 + i * 0.08))); },
    /* ---- back ---- */
    cape(k, p) { const M = k.M, g = G.cyl(1, 1.3, M.L * 0.8, 16, true); g.rotateX(PI / 2); const me = put(p, g, k.m1, 0, M.H * 0.25, -M.L * 0.12); me.scale.set(M.W * 1.3, M.H * 1.2, 1); me.material.side = THREE.DoubleSide; put(p, G.tor(k.nr * 1.1, k.nr * 0.16), k.m2, 0, 0, 0).visible = false; const col = put(p, G.tor(M.W * 0.9, M.W * 0.13), k.m2, 0, M.H * 0.1, M.L * 0.35); col.scale.set(1, M.H / M.W, 1); },
    angelwings(k, p) { const M = k.M; [-1, 1].forEach((s) => { for (let i = 0; i < 4; i++) put(p, G.sph(M.W * 0.18, 0.4, 1.0 + i * 0.5, 2.0), i % 2 ? k.m1 : k.m2, s * (M.W * (0.9 + i * 0.5)), M.H * (1.6 + i * 0.4), -M.L * 0.02 - i * M.L * 0.03, 0, 0, -s * (0.5 + i * 0.12)); }); },
    batwings(k, p) { const M = k.M; [-1, 1].forEach((s) => { const a = V(s * M.W * 0.5, M.H * 1.0, 0), b = V(s * M.W * 2.6, M.H * 2.4, -M.L * 0.1), c = V(s * M.W * 3.2, M.H * 1.1, -M.L * 0.28); limb(p, a, b, M.W * 0.08, k.m1); limb(p, a, c, M.W * 0.06, k.m1); put(p, G.cone(M.W * 1.6, M.W * 2.4, 3), k.m2, s * M.W * 2.2, M.H * 1.5, -M.L * 0.12, 0, 0, -s * 0.9).scale.z = 0.08; }); },
    backpack(k, p) { const M = k.M; put(p, G.box(M.W * 1.2, M.H * 1.1, M.L * 0.2), k.m1, 0, M.H * 1.4, -M.L * 0.02); put(p, G.box(M.W * 1.3, M.H * 0.25, M.L * 0.22), k.m2, 0, M.H * 1.9, -M.L * 0.02); [-1, 1].forEach((s) => tube(p, M.L * 0.03, M.W * 1.08, M.H * 1.08, k.m2, M.L * 0.1 * (s + 1.5)).visible = true); },
    jetpack(k, p) { const M = k.M; [-1, 1].forEach((s) => { put(p, G.cyl(M.W * 0.38, M.W * 0.38, M.H * 1.8, 12), k.m1, s * M.W * 0.5, M.H * 1.5, -M.L * 0.04); put(p, G.cone(M.W * 0.3, M.H * 1.1, 10), mat('#ff7a1a', { g: '#ff5a00', gi: 1.8 }), s * M.W * 0.5, M.H * 0.4, -M.L * 0.04, PI); put(p, G.sph(M.W * 0.4, 1, 0.4, 1), k.m2, s * M.W * 0.5, M.H * 2.4, -M.L * 0.04); }); },
    shell(k, p) { const M = k.M, g = new THREE.SphereGeometry(1, 18, 10, 0, PI * 2, 0, PI / 2), me = put(p, g, k.m1, 0, M.H * 0.7, 0); me.scale.set(M.W * 1.4, M.H * 1.6, M.L * 0.34); [0.45, 0.8].forEach((t) => put(p, G.tor(M.W * 1.3 * (1 - t * 0.5), M.W * 0.06), k.m2, 0, M.H * (0.7 + t * 0.6), 0, PI / 2)); put(p, G.box(M.W * 0.1, M.H * 0.1, M.L * 0.6), k.m2, 0, M.H * 2.28, 0); },
    butterfly(k, p) { const M = k.M; [-1, 1].forEach((s) => { const g1 = G.cyl(1, 1, 0.02, 14); g1.rotateX(PI / 2); const w1 = put(p, g1, k.m1, s * M.W * 1.5, M.H * 2.0, -M.L * 0.02, 0, 0, -s * 0.4); w1.scale.set(M.W * 1.4, M.H * 2.0, 1); const w2 = put(p, g1, k.m2, s * M.W * 1.2, M.H * 1.3, -M.L * 0.06, 0, 0, -s * 0.2); w2.scale.set(M.W * 0.9, M.H * 1.1, 1); [w1, w2].forEach((w) => { w.material.side = THREE.DoubleSide; }); }); },
    /* ---- rear ---- */
    tailbow(k, p) { bow(p, k.M.W * 0.3, k.m1, k.m2, 0, k.M.H * 0.4, -k.M.L * 0.5); },
    tailbell(k, p) { put(p, G.tor(k.M.W * 0.18, k.M.W * 0.04), k.m1, 0, k.M.H * 0.3, -k.M.L * 0.52, 0, PI / 2, 0); put(p, G.sph(k.M.W * 0.22), k.gold, 0, k.M.H * 0.1, -k.M.L * 0.52); },
    tailflame(k, p) { put(p, G.cone(k.M.W * 0.35, k.M.H * 2.6, 8), mat('#ff7a1a', { g: '#ff5a00', gi: 2 }), 0, k.M.H * 1.4, -k.M.L * 0.56); put(p, G.cone(k.M.W * 0.2, k.M.H * 1.6, 8), mat('#ffe080', { g: '#ffd040', gi: 2.5 }), 0, k.M.H * 1.0, -k.M.L * 0.56); }
  };
  const SLOT_HOST = { head: 'head', hair: 'head', face: 'head', neck: 'neck', body: 'body', back: 'body', rear: 'body' };

  HP.dress = function (res, pet, plan) {
    const o = pet && pet.outfit; if (!o) return;
    const full = plan === 'quad' || plan === 'bird' || plan === 'bat', part = plan === 'snake' || plan === 'fish';
    if (!full && !part) return;
    Object.keys(o).forEach((slot) => {
      const c = HP.COSTUME[o[slot]]; if (!c || !SH[c.shape]) return;
      if (part && !['head', 'hair', 'face'].includes(slot)) return;
      try {
        const k = ctxFor(res, plan, c), host = k[SLOT_HOST[slot]]; if (!host) return;
        const root = new THREE.Group(); host.add(root); SH[c.shape](k, root);
        root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
      } catch (e) { if (window.console) console.warn('costume failed', c.id, e.message); }
    });
  };
  HP.DRESS_SHAPES = Object.keys(SH);

  /* ================= BEDS ================= */
  const BLD = {
    cushion(m1, m2) { const g = new THREE.Group(); put(g, G.sph(0.5, 1, 0.22, 1), m1, 0, 0.1, 0); put(g, G.tor(0.46, 0.06, 24), m2, 0, 0.12, 0, PI / 2); return g; },
    basket(m1, m2) { const g = new THREE.Group(); const w = put(g, G.cyl(0.5, 0.42, 0.3, 20, true), m2, 0, 0.15, 0); w.material.side = THREE.DoubleSide; put(g, G.cyl(0.42, 0.42, 0.04, 18), m1, 0, 0.07, 0); put(g, G.sph(0.36, 1, 0.2, 1), m1, 0, 0.12, 0); put(g, G.tor(0.5, 0.035, 24), m2, 0, 0.3, 0, PI / 2); return g; },
    hammock(m1, m2) { const g = new THREE.Group(); [-1, 1].forEach((s) => { put(g, G.cyl(0.03, 0.04, 0.7, 8), m2, s * 0.55, 0.35, 0); }); put(g, G.sph(0.52, 1, 0.12, 0.5), m1, 0, 0.3, 0, 0, 0, 0); [-1, 1].forEach((s) => put(g, G.cyl(0.01, 0.01, 0.25, 4), m2, s * 0.5, 0.5, 0, 0, 0, s * 0.9)); return g; },
    cave(m1, m2) { const g = new THREE.Group(); put(g, new THREE.SphereGeometry(0.5, 18, 10, 0, PI * 2, 0, PI / 2), m1, 0, 0, 0); put(g, G.cyl(0.5, 0.5, 0.03, 20), m2, 0, 0.02, 0); const d = put(g, G.cyl(0.2, 0.2, 0.05, 14), mat('#050408'), 0, 0.15, 0.46, PI / 2); return g; },
    tent(m1, m2) { const g = new THREE.Group(); put(g, G.cyl(0.03, 0.55, 0.9, 8, true), m1, 0, 0.45, 0).material.side = THREE.DoubleSide; const d = put(g, G.cone(0.2, 0.5, 3), mat('#050408'), 0, 0.22, 0.4, 0, 0, 0); d.scale.z = 0.05; for (let i = 0; i < 3; i++) put(g, G.cyl(0.015, 0.015, 1.0, 4), m2, Math.cos(i * 2.1) * 0.22, 0.5, Math.sin(i * 2.1) * 0.22, Math.sin(i * 2.1) * -0.4, 0, Math.cos(i * 2.1) * 0.4); return g; },
    coffin(m1, m2) { const g = new THREE.Group(); put(g, G.box(0.55, 0.26, 1.0), m2, 0, 0.13, 0); put(g, G.box(0.46, 0.04, 0.9), m1, 0, 0.27, 0); const lid = put(g, G.box(0.56, 0.05, 0.4), m2, 0, 0.4, -0.5, -0.9, 0, 0); return g; },
    nest(m1, m2) { const g = new THREE.Group(); put(g, G.tor(0.4, 0.14, 20), m2, 0, 0.12, 0, PI / 2).scale.z = 1.4; put(g, G.sph(0.4, 1, 0.12, 1), m1, 0, 0.1, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; put(g, G.cyl(0.015, 0.015, 0.3, 4), m2, Math.cos(a) * 0.48, 0.2, Math.sin(a) * 0.48, Math.sin(a), 0, -Math.cos(a)); } return g; },
    box(m1, m2) { const g = new THREE.Group(); put(g, G.box(0.9, 0.04, 0.9), m2, 0, 0.02, 0); [[0, 0.45, 0.9, 0.3, 0.04], [0, -0.45, 0.9, 0.3, 0.04]].forEach(([x, z, w, h, d]) => put(g, G.box(w, h, d), m2, x, 0.17, z)); [-1, 1].forEach((s) => put(g, G.box(0.04, 0.3, 0.9), m2, s * 0.45, 0.17, 0)); put(g, G.box(0.76, 0.08, 0.76), m1, 0, 0.08, 0); return g; },
    pod(m1, m2) { const g = new THREE.Group(); put(g, new THREE.SphereGeometry(0.5, 18, 10, 0, PI * 2, PI / 2, PI / 2), m2, 0, 0.35, 0).scale.set(1, 0.7, 1.3); put(g, G.sph(0.4, 1, 0.18, 1.2), m1, 0, 0.2, 0); const gl = put(g, new THREE.SphereGeometry(0.5, 18, 10, 0, PI * 2, 0, PI / 2), mat('#9ad8ff', { r: 0.1, t: 0.3 }), 0, 0.35, 0); gl.scale.set(1, 0.7, 1.3); return g; },
    throne(m1, m2) { const g = new THREE.Group(); put(g, G.box(0.8, 0.3, 0.7), m2, 0, 0.15, 0); put(g, G.box(0.7, 0.12, 0.6), m1, 0, 0.36, 0.02); put(g, G.box(0.8, 1.1, 0.12), m2, 0, 0.7, -0.34); put(g, G.cone(0.1, 0.3, 6), m2, 0, 1.4, -0.34); [-1, 1].forEach((s) => { put(g, G.box(0.1, 0.34, 0.6), m2, s * 0.42, 0.42, 0); put(g, G.sph(0.07), m1, s * 0.42, 0.62, 0.25); }); return g; },
    crib(m1, m2) { const g = new THREE.Group(); put(g, G.box(0.9, 0.06, 1.1), m2, 0, 0.12, 0); put(g, G.box(0.8, 0.1, 1.0), m1, 0, 0.2, 0); for (let i = -4; i <= 4; i++) [-1, 1].forEach((s) => put(g, G.cyl(0.015, 0.015, 0.5, 4), m2, s * 0.45, 0.4, i * 0.12)); put(g, G.box(0.9, 0.6, 0.05), m2, 0, 0.4, -0.55); return g; },
    canopy(m1, m2) { const g = new THREE.Group(); put(g, G.box(0.9, 0.16, 1.1), m2, 0, 0.08, 0); put(g, G.box(0.8, 0.12, 1.0), m1, 0, 0.2, 0); [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([x, z]) => put(g, G.cyl(0.025, 0.025, 1.3, 6), m2, x * 0.43, 0.65, z * 0.53)); put(g, G.cone(0.75, 0.35, 4), m1, 0, 1.45, 0, 0, PI / 4, 0); return g; },
    log(m1, m2) { const g = new THREE.Group(); const t = put(g, G.cyl(0.4, 0.4, 1.0, 16, true), m2, 0, 0.4, 0, 0, 0, PI / 2); t.material.side = THREE.DoubleSide; put(g, G.cyl(0.32, 0.32, 0.04, 16), m1, 0, 0.1, 0); [-1, 1].forEach((s) => put(g, G.tor(0.4, 0.03, 16), m1, s * 0.5, 0.4, 0, 0, PI / 2, 0)); return g; },
    boat(m1, m2) { const g = new THREE.Group(); put(g, new THREE.CylinderGeometry(0.4, 0.4, 1.1, 14, 1, true, 0, PI), m2, 0, 0.4, 0, 0, 0, PI / 2).rotation.x = PI / 2; put(g, G.cyl(0.02, 0.02, 1.2, 6), m2, 0, 0.9, 0); put(g, G.box(0.02, 0.6, 0.5), m1, 0, 1.0, 0.0); put(g, G.sph(0.36, 1, 0.2, 1.4), m1, 0, 0.2, 0); return g; },
    tower(m1, m2) { const g = new THREE.Group(); [[0.55, 0.15], [0.45, 0.65], [0.35, 1.15]].forEach(([r, y]) => { put(g, G.cyl(r, r, 0.06, 18), m2, 0, y, 0); put(g, G.sph(r * 0.8, 1, 0.25, 1), m1, 0, y + 0.07, 0); }); put(g, G.cyl(0.07, 0.07, 1.2, 8), m2, 0, 0.6, 0); return g; }
  };
  HP.bedMesh = function (b) {
    const m1 = mat(b.c1, { r: 0.85, g: b.glow ? b.c2 : null, gi: 0.4 }), m2 = mat(b.c2, { r: 0.6, g: b.glow ? b.c2 : null, gi: 0.5 });
    const f = BLD[b.builder] || BLD.cushion, g = f(m1, m2);
    if (b.type === 'tub') g.scale.set(1.1, 1.3, 1.1);
    return g;
  };
})(window.HP);
