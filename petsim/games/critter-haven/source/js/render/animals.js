/* Procedural animal builder: turns a spec into a rigged node hierarchy with fur-shell materials. */
(function (PS) {
  'use strict';
  const G = PS.G, V = PS.V3, Node = PS.Node;

  function furDensity(len, mul) { return (1 / (len * 0.32 + 0.0011)) * (mul || 1); }

  function makeAnimMat(spec, Q) {
    const a = Object.assign({}, spec.anim);
    const f = spec.fur || { len: 0 };
    a.len = spec.L; a.furLen = (f.len || 0) * (Q.furScale || 1); a.furDensity = furDensity(Math.max(f.len || 0.004, 0.002), f.dens || 1);
    a.furThick = f.thick || 1.15; a.sheen = f.sheen ?? 0.35; a.wrap = 0.45; a.curl = f.curl || 0;
    a.skin = PS.col(spec.skin || '#d89a8a'); a.wet = spec.wet || 0; a.hoof = PS.col(spec.hoofCol || '#2a2420');
    a.bodyY = 0; a.bodyR = 0.2; a.head = [0, 0, 0, 0]; a.wiggle = [0, 0, 0, 0];
    return { type: 'animal', anim: a };
  }

  class Rig {
    constructor(spec, R, Q) {
      this.spec = spec; this.R = R; this.Q = Q; this.meshes = []; this.root = new Node('animal');
      this.legs = []; this.tail = []; this.ears = []; this.eyes = []; this.wings = []; this.fins = [];
      this.shells = spec.fur && spec.fur.shells && spec.fur.len > 0 ? Q.shells : 0;
      this.mat = makeAnimMat(spec, Q);
    }
    node(name, parent, pivotWorld, parentPivot) {
      const n = new Node(name); n.pos = parentPivot ? V.sub(pivotWorld, parentPivot) : pivotWorld.slice(); parent.add(n); return n;
    }
    meshNode(parent, geo, mat, furred) {
      const m = this.R.createMesh(geo); this.meshes.push(m);
      const n = new Node('mesh', m, mat || this.mat); n.instances = furred && this.shells > 0 ? this.shells + 1 : 1; parent.add(n); return n;
    }
    std(color, rough, extra) { return Object.assign({ type: 'std', color: PS.col(color), rough: rough ?? 0.5 }, extra || {}); }
    dispose() { for (const m of this.meshes) this.R.freeMesh(m); this.meshes.length = 0; }
  }

  // ---------- eye ----------
  function addEyes(rig, parent, pivot, center, headR, headW, eyeR, side, iris, pupil, oddIris, furLen) {
    const seg = Math.max(10, rig.Q.seg);
    const sph = G.sphere(1, seg);
    const mesh = rig.R.createMesh(sph); rig.meshes.push(mesh);
    for (const sgn of [-1, 1]) {
      const th = 0.3 + side * 1.0;
      const d = V.norm([sgn * Math.sin(th), 0.12, Math.cos(th)]);
      const rr = headR * 0.9;
      const p = [center[0] + d[0] * rr * headW, center[1] + headR * 0.14 + d[1] * rr * 0.5, center[2] + d[2] * rr];
      const eyeNode = new Node('eye', mesh, { type: 'eye', iris: PS.col(sgn > 0 && oddIris ? oddIris : iris), pupil: pupil === 1 ? 0.6 : pupil === 2 ? 0.8 : 0.5, pupilType: pupil });
      const push = eyeR * 0.25 + (furLen || 0) * 0.15;
      eyeNode.pos = V.sub(V.add(p, V.scale(d, push)), pivot);
      eyeNode.rot = [-0.12, sgn * th, 0]; eyeNode.scl = [eyeR, eyeR, eyeR * 0.85];
      eyeNode.castShadow = false;
      eyeNode.userData.baseScale = eyeR;
      parent.add(eyeNode); rig.eyes.push(eyeNode);
      eyeNode.userData.world = p;
    }
  }

  // ---------- ears ----------
  function earGeo(E, sgn, base, seg) {
    const t = E.type; const w = E.w, h = E.h, th = Math.max(w * 0.09, 0.0008);
    const out = { outer: null, inner: null };
    const tilt = E.tilt || 0.35;
    if (t === 'prick' || t === 'bat' || t === 'semi' || t === 'curl' || t === 'fold' || t === 'rose' || t === 'button') {
      const up = V.norm([sgn * tilt, 1, -0.12]);
      let pts = [];
      const n = 6;
      for (let i = 0; i <= n; i++) {
        const u = i / n; let p = V.add(base, V.scale(up, h * u));
        if (t === 'semi' && u > 0.6) p = V.add(p, [0, -(u - 0.6) * h * 0.6, (u - 0.6) * h * 0.9]);
        if (t === 'fold' || t === 'button') { if (u > 0.3) p = V.add(base, V.add(V.scale(up, h * 0.3), [0, -(u - 0.3) * h * 0.5, (u - 0.3) * h * 1.1])); }
        if (t === 'rose' && u > 0.4) p = V.add(p, [sgn * (u - 0.4) * h * 0.4, -(u - 0.4) * h * 0.5, -(u - 0.4) * h * 0.9]);
        if (t === 'curl' && u > 0.45) p = V.add(p, [sgn * (u - 0.45) * h * 0.2, -(u - 0.45) * h * 0.3, -(u - 0.45) * h * 1.3]);
        pts.push(p);
      }
      const rings = pts.map((p, i) => { const u = i / n; const shape = t === 'bat' ? Math.sqrt(Math.max(0, 1 - u * u)) : t === 'fold' || t === 'button' ? 1 - u * 0.55 : Math.pow(1 - u, 0.9);
        return { c: p, rx: w * 0.5 * Math.max(shape, 0.02), ry: th * (1.4 - u) }; });
      out.outer = G.loft(rings, Math.max(8, seg >> 1), { up: [0, 0, 1] });
      const inner = rings.map(r => ({ c: V.add(r.c, [0, -th * 0.2, th * 0.9]), rx: r.rx * 0.72, ry: r.ry * 0.4 }));
      inner[inner.length - 1].rx *= 0.5;
      out.inner = G.loft(inner.slice(0, n), Math.max(8, seg >> 1), { up: [0, 0, 1] });
    } else if (t === 'drop' || t === 'long') {
      const pts = [base, V.add(base, [sgn * w * 0.35, h * 0.12, 0]), V.add(base, [sgn * w * 0.55, -h * 0.35, w * 0.12]), V.add(base, [sgn * w * 0.6, -h * 0.85, w * 0.05])];
      const radii = [[w * 0.32, th * 1.6], [w * 0.5, th * 1.4], [w * 0.52, th * 1.3], [w * 0.36, th * 1.2]];
      out.outer = G.capsule(pts, radii, Math.max(8, seg >> 1), 3, { sub: 3, up: [0, 1, 0] });
    } else { // round
      const up = V.norm([sgn * 0.55, 1, -0.25]);
      const p0 = base, p1 = V.add(base, V.scale(up, h * 0.5)), p2 = V.add(base, V.scale(up, h));
      const fr = [sgn * 0.15, 0, 1];
      if (E.dumbo) { const sd = V.norm([sgn, 0.25, 0.1]); const q1 = V.add(base, V.scale(sd, h * 0.5)), q2 = V.add(base, V.scale(sd, h));
        out.outer = G.capsule([p0, q1, q2], [[w * 0.25, th * 1.5], [w * 0.55, th * 1.3], [w * 0.35, th]], Math.max(8, seg >> 1), 4, { sub: 3, up: [0, 1, 0] });
      } else out.outer = G.capsule([p0, p1, p2], [[w * 0.25, th * 1.5], [w * 0.55, th * 1.3], [w * 0.4, th]], Math.max(8, seg >> 1), 4, { sub: 3, up: fr });
      out.round = true;
    }
    return out;
  }

  // ---------- quadruped ----------
  function buildQuad(spec, R, Q) {
    const rig = new Rig(spec, R, Q); const s = spec; const seg = Q.seg;
    const H = s.H + s.ry * 0.65, L = s.L, rx = s.rx, ry = s.ry;
    rig.mat.anim.bodyY = H / L; rig.mat.anim.bodyR = ry / L;
    const bodyPivot = [0, H, 0];
    const body = rig.node('body', rig.root, bodyPivot); rig.body = body;
    // torso
    const tuck = s.tuck || 0, deep = s.deep || 0;
    const pts = [[0, H + ry * 0.05, -L * 0.5], [0, H + ry * 0.12 * tuck, -L * 0.18], [0, H - ry * 0.06 * deep, L * 0.22], [0, H + ry * 0.12, L * 0.5]];
    const radii = [[rx * 0.86, ry * 0.88], [rx * (0.86 - tuck * 0.12), ry * (0.92 - tuck * 0.3)], [rx, ry * (1.04 + deep * 0.12)], [rx * 0.82, ry * 0.84]];
    const tg = G.capsule(pts, radii, seg, Math.max(3, seg >> 2), { sub: Math.max(2, seg >> 3) });
    G.animalPart(tg, 0, 1, bodyPivot);
    rig.meshNode(body, tg, null, true);
    if (s.shell) { const cy = H + ry * 0.1; const shg = G.ellipsoid([0, cy, -L * 0.02], rx * 1.3, ry * s.shell, L * 0.62, seg + 4, Math.max(8, seg >> 1));
      for (let i = 1; i < shg.pos.length; i += 3) if (shg.pos[i] < cy - ry * 0.55) shg.pos[i] = cy - ry * 0.55;
      G.computeNormals(shg); G.animalPart(shg, 12, 0, bodyPivot); rig.meshNode(body, shg, null, false); }
    if (s.spikes) { const spg = { pos: [], normal: [], uv: [], index: [] }; const n = 14; for (let i = 0; i < n; i++) { const z = PS.lerp(L * 0.55, -L * 0.45, i / (n - 1)); const b = [0, H + ry * 0.88, z]; const hgt = ry * s.spikes * (1 - Math.abs(i / (n - 1) - 0.3)); G.mergeInto(spg, G.capsule([b, V.add(b, [0, hgt, -hgt * 0.3])], [[ry * 0.06, ry * 0.12], [0.0005, 0.0005]], 5, 1, { sub: 1 })); }
      G.animalPart(spg, 0, 0, bodyPivot); rig.meshNode(body, spg, null, false); }
    // neck
    const nb = [0, H + ry * 0.3, L * 0.5 - ry * 0.15];
    const na = s.neckAng; const nl = s.neckLen + ry * 0.4;
    const nt = V.add(nb, [0, Math.sin(na) * nl, Math.cos(na) * nl]);
    const neck = rig.node('neck', body, nb, bodyPivot); rig.neck = neck;
    const ng = G.capsule([V.add(nb, [0, -ry * 0.25, -ry * 0.3]), nb, nt], [[rx * 0.75, ry * 0.7], [rx * 0.62 * s.neckR, ry * 0.62 * s.neckR], [s.headR * 0.7 * s.neckR, s.headR * 0.72 * s.neckR]], seg, 3, { sub: 2 });
    G.animalPart(ng, 7, 1, nb); rig.meshNode(neck, ng, null, true);
    if (s.mane) { const mr = ry * 0.6 * s.neckR; const mg = G.capsule([V.add(nb, [0, mr * 0.9, -ry * 0.25]), V.add(V.lerp(nb, nt, 0.5), [0, mr * 0.85, 0]), V.add(nt, [0, s.headR * 0.75, -s.headR * 0.1])], [[mr * 0.25, mr * 0.35], [mr * 0.22, mr * 0.32], [mr * 0.18, mr * 0.25]], Math.max(8, seg >> 1), 2, { sub: 3 });
      G.animalPart(mg, 13, s.mane, nb); rig.meshNode(neck, mg, null, true); }
    if (s.frill) { const fr = G.annulus(s.headR * 0.6, s.headR * 2.1, 28); G.transform(fr, V.add(nt, [0, 0, -s.headR * 0.2]), [Math.PI / 2 - 0.3, 0, 0]); G.translate(fr, -nb[0], -nb[1], -nb[2]); rig.frill = rig.meshNode(neck, fr, rig.std(s.frillCol || '#d8803a', 0.6, { doubleSided: true, sheen: 0.3 }), false); }
    // head
    const hr = s.headR, hw = s.headW;
    const hc = V.add(nt, [0, hr * 0.3, hr * 0.25]);
    const head = rig.node('head', neck, nt, nb); rig.head = head;
    rig.mat.anim.head = [(hc[1] + hr * 0.14) / L, (hc[2] + hr * 0.5) / L, 0, 0];
    { const nd = V.sub(nt, nb); const nlen = Math.hypot(nd[0], nd[1], nd[2]) || 0.01; const th = 0.3 + s.eyeSide;
      rig.dims = { kind: 'quad', unit: Math.min(hr, L * 0.3),
        head: { node: head, c: [0, hr * 0.3, hr * 0.25], rx: hr * hw, ry: hr * 0.9, rz: hr, ex: Math.sin(th) * hr * 0.9 * hw, ey: hr * 0.44, ez: hr * 0.3 + Math.cos(th) * hr * 0.9, er: s.eyeR, snout: Math.max(s.snoutLen || 0, hr * 0.2), ear: hr },
        neck: { node: neck, c: [nd[0] * 0.72, nd[1] * 0.72, nd[2] * 0.72], r: hr * 0.78 * s.neckR + ry * 0.12, dir: [nd[0] / nlen, nd[1] / nlen, nd[2] / nlen], len: nlen },
        body: { node: body, rx, ry, L, zc: 0, yc: ry * 0.05, top: ry } }; }
    const eyeDirs = [-1, 1].map(sgn => { const th = 0.3 + s.eyeSide; return V.add(hc, [sgn * Math.sin(th) * hr * 0.9 * hw, hr * 0.14, Math.cos(th) * hr * 0.9]); });
    const headFur = (x, y, z) => {
      let f = 1; for (const e of eyeDirs) { const d = V.dist([x, y, z], e); f = Math.min(f, PS.clamp((d - s.eyeR * 1.1) / (s.eyeR * 2.2), 0.12, 1)); }
      if (z > hc[2] + hr * 0.6) f *= 0.5; return f;
    };
    const cg = G.ellipsoid(hc, hr * hw, hr * 0.9, hr, seg, Math.max(6, seg >> 1));
    // cheeks for round heads
    if (hw > 1.05) G.mergeInto(cg, G.ellipsoid(V.add(hc, [0, -hr * 0.3, hr * 0.25]), hr * hw * 0.95, hr * 0.55, hr * 0.7, seg, Math.max(6, seg >> 1)));
    G.animalPart(cg, 1, 1, nt, headFur); rig.meshNode(head, cg, null, true);
    // snout & jaw
    const sc = V.add(hc, [0, -hr * 0.28, hr * 0.55]);
    const se = V.add(sc, [0, -s.snoutDrop, Math.max(s.snoutLen, hr * 0.12)]);
    const sr = s.snoutR;
    const sg = G.capsule([V.add(sc, [0, 0, -hr * 0.2]), sc, se], [[sr * 1.25, sr * 1.0], [sr * 1.05, sr * 0.9], [sr * 0.72, sr * 0.62]], seg, 3, { sub: 2 });
    G.animalPart(sg, s.faceSkin ? 8 : 2, s.faceSkin ? 0.05 : 0.45, nt); rig.meshNode(head, sg, null, true);
    if (s.faceSkin) { // bare primate face
      const fg = G.ellipsoid(V.add(hc, [0, -hr * 0.04, hr * 0.5]), hr * hw * 0.66, hr * 0.68, hr * 0.52, seg, Math.max(6, seg >> 1));
      G.animalPart(fg, 8, 0.0, nt); rig.meshNode(head, fg, null, false);
      if (s.brow) { const bg = G.ellipsoid(V.add(hc, [0, hr * 0.28, hr * 0.62]), hr * hw * 0.62, hr * 0.16, hr * 0.28, seg, 6); G.animalPart(bg, 8, 0, nt); rig.meshNode(head, bg, null, false); }
    }
    if (s.bigNose) { const bn = G.capsule([V.add(se, [0, sr * 0.3, 0]), V.add(se, [0, -sr * 1.4, sr * 1.0])], [[sr * 0.5, sr * 0.45], [sr * 0.75, sr * 0.7]], Math.max(8, seg >> 1), 3, { sub: 2 }); G.animalPart(bn, 8, 0, nt); rig.meshNode(head, bn, null, false); }
    if (s.pigSnout) { const ps = G.cylinder(sr * 0.85, sr * 0.85, sr * 0.3, Math.max(10, seg >> 1)); G.transform(ps, V.add(se, [0, 0, sr * 0.2]), [Math.PI / 2, 0, 0]); G.animalPart(ps, 8, 0, nt); rig.meshNode(head, ps, null, false);
      const nos = G.merge([-1, 1].map(sg2 => G.ellipsoid(V.add(se, [sg2 * sr * 0.3, 0, sr * 0.52]), sr * 0.14, sr * 0.2, sr * 0.04, 8, 4))); G.translate(nos, -nt[0], -nt[1], -nt[2]); rig.meshNode(head, nos, rig.std('#3a2020', 0.5), false); }
    if (s.casque) { const cq = G.ellipsoid(V.add(hc, [0, hr * 0.75, -hr * 0.35]), hr * 0.35, hr * 0.7, hr * 0.8, seg, 6); G.animalPart(cq, 1, 0, nt); rig.meshNode(head, cq, null, false); }
    if (s.horns) buildHorns(rig, head, hc, hr, nt, s.horns);
    if (s.mustache) { const mg = { pos: [], normal: [], uv: [], index: [] }; for (const sg2 of [-1, 1]) { const a = V.add(se, [sg2 * sr * 0.3, -sr * 0.1, sr * 0.2]); G.mergeInto(mg, G.capsule([a, V.add(a, [sg2 * hr * 0.5, -hr * 0.2, 0]), V.add(a, [sg2 * hr * 0.75, -hr * 0.9, -hr * 0.1])], [[sr * 0.18, sr * 0.12], [sr * 0.14, sr * 0.08], [sr * 0.03, sr * 0.02]], 6, 2, { sub: 3 })); }
      G.translate(mg, -nt[0], -nt[1], -nt[2]); rig.meshNode(head, mg, rig.std('#f2efe8', 0.7, { sheen: 0.5 }), false); }
    // nose
    const noseP = V.add(se, [0, sr * 0.3, sr * 0.55]);
    const nsg = G.ellipsoid(noseP, sr * 0.42, sr * 0.3, sr * 0.28, Math.max(8, seg >> 1), 5);
    G.translate(nsg, -nt[0], -nt[1], -nt[2]);
    rig.meshNode(head, nsg, rig.std(s.nose, 0.16, { sheen: 0.25 }), false);
    // jaw (node so mouth can open)
    const jp = V.add(sc, [0, -sr * 0.55, -hr * 0.15]);
    const jaw = rig.node('jaw', head, jp, nt); rig.jaw = jaw;
    const jg = G.capsule([jp, V.add(se, [0, -sr * 0.62, -sr * 0.2])], [[sr * 0.85, sr * 0.45], [sr * 0.55, sr * 0.32]], Math.max(8, seg >> 1), 3, { sub: 2 });
    G.animalPart(jg, s.faceSkin ? 8 : 2, s.faceSkin ? 0.05 : 0.4, jp); rig.meshNode(jaw, jg, null, true);
    if (s.beard) { const bd = G.capsule([V.add(jp, [0, -sr * 0.3, sr * 0.3]), V.add(jp, [0, -sr * 0.3 - hr * 0.6, sr * 0.1])], [[sr * 0.35, sr * 0.3], [sr * 0.1, sr * 0.1]], 8, 2, { sub: 2 }); G.animalPart(bd, 13, 3, jp); rig.meshNode(jaw, bd, null, true); }
    const tng = G.capsule([V.add(jp, [0, sr * 0.2, sr * 0.2]), V.add(se, [0, -sr * 0.3, sr * 0.1])], [[sr * 0.45, sr * 0.1], [sr * 0.4, sr * 0.08]], 8, 2, { sub: 1 });
    G.translate(tng, -jp[0], -jp[1], -jp[2]);
    rig.tongue = rig.meshNode(jaw, tng, rig.std('#d8646a', 0.35), false);
    rig.tongue.visible = false;
    // eyes
    addEyes(rig, head, nt, hc, hr, hw, s.eyeR, s.eyeSide, s.iris, s.pupil, s.oddEye, rig.shells ? s.fur.len : 0);
    // ears
    const E = s.ear;
    if (E.type !== 'none') for (const sgn of [-1, 1]) {
      const isRound = E.type === 'round' || E.type === 'drop' || E.type === 'long';
      const base = V.add(hc, [sgn * hr * hw * (isRound ? 0.6 : 0.5) * (E.spread || 1), hr * (E.type === 'drop' || E.type === 'long' ? 0.55 : 0.68), -hr * 0.12 + (E.fwd || 0)]);
      if (E.dumbo) base[1] -= hr * 0.35;
      if (E.low) { base[1] -= hr * E.low; base[2] -= hr * 0.15; }
      const ear = rig.node('ear', head, base, nt); ear.userData.sgn = sgn;
      const eg = earGeo(E, sgn, base, seg);
      const tuftFn = E.tuft ? (x, y) => 1 + Math.max(0, (y - base[1]) / E.h - 0.6) * 9 : null;
      G.animalPart(eg.outer, eg.round ? 8 : 3, eg.round ? 0.25 : (E.type === 'drop' || E.type === 'long' ? 1.6 : 0.5), base, tuftFn);
      rig.meshNode(ear, eg.outer, null, true);
      if (eg.inner) { G.animalPart(eg.inner, 8, 0.35, base); rig.meshNode(ear, eg.inner, null, true); }
      rig.ears.push(ear);
    }
    // antlers
    if (s.antlers) buildAntlers(rig, head, hc, hr, nt, s.antlers);
    // whiskers
    if (s.whiskers && Q.whiskers) {
      const wg = { pos: [], normal: [], uv: [], index: [] };
      for (const sgn of [-1, 1]) for (let i = 0; i < 4; i++) {
        const st = V.add(se, [sgn * sr * 0.5, -sr * 0.1 - i * sr * 0.12, -sr * 0.2]);
        const len = hr * (1.3 + i * 0.1);
        const en = V.add(st, [sgn * len * 0.85, -len * (0.05 + i * 0.12), -len * 0.25]);
        const mid = V.add(V.lerp(st, en, 0.5), [0, len * 0.06, 0]);
        G.mergeInto(wg, G.capsule([st, mid, en], [[sr * 0.035, sr * 0.035], [sr * 0.025, sr * 0.025], [sr * 0.01, sr * 0.01]], 3, 1, { sub: 2 }));
      }
      G.translate(wg, -nt[0], -nt[1], -nt[2]);
      const wn = rig.meshNode(head, wg, rig.std('#eeeae4', 0.4), false); wn.castShadow = false;
    }
    // legs
    const legX = rx * (s.sprawl ? 0.85 : 0.58);
    const pitch = s.pitch || 0;
    for (const front of [true, false]) for (const sgn of [-1, 1]) {
      const z = front ? L * 0.36 : -L * 0.36;
      const hip = [sgn * legX, H - ry * 0.1, z];
      const ext = s.armsFree && front ? -s.H * 0.15 : (front ? 1 : -1) * L * 0.36 * Math.sin(pitch) * (s.armsFree ? 0 : 1);
      const yOff = -ext; // extend (front) or shorten (back) to reach the ground once the body is pitched up
      const kneeF = front ? [sgn * legX * 1.02, s.H * 0.5 + yOff * 0.5, z + 0.004] : [sgn * legX, s.H * 0.58 + yOff * 0.5, z + s.H * 0.1];
      const knee = s.sprawl ? [sgn * (legX + s.H * 1.1), H - ry * 0.25, z] : kneeF;
      const upper = rig.node('upperLeg', body, hip, bodyPivot);
      const ug = G.capsule([V.add(hip, [0, ry * 0.25, 0]), hip, knee], [[s.legR * (front ? 2.0 : 2.8), s.legR * (front ? 2.4 : 3.2)], [s.legR * (front ? 1.5 : 2.0), s.legR * (front ? 1.7 : 2.3)], [s.legR * 1.0, s.legR * 1.05]], seg, 3, { sub: 2, up: [0, 0, 1] });
      G.animalPart(ug, 4, 1, hip); rig.meshNode(upper, ug, null, true);
      const lower = rig.node('lowerLeg', upper, knee, hip);
      let paw = front ? [sgn * legX * 1.02, s.pawR * 0.5 + yOff, z + s.pawR * 0.5] : [sgn * legX, s.pawR * 0.5 + yOff, z - s.H * 0.05 + s.pawR * 0.4];
      if (s.sprawl) paw = [sgn * (legX + s.H * 1.3), s.pawR * 0.5, z + (front ? s.H * 0.4 : -s.H * 0.2)];
      const lpts = front || s.sprawl ? [knee, V.lerp(knee, paw, 0.55), paw] : [knee, [sgn * legX, s.H * 0.26 + yOff * 0.6, z - s.H * 0.1], paw];
      const lg = G.capsule(lpts, [[s.legR * 1.0, s.legR * 1.05], [s.legR * 0.82, s.legR * 0.85], [s.legR * 0.8, s.legR * 0.8]], seg, 2, { sub: 2, up: [0, 0, 1] });
      G.animalPart(lg, 5, 0.8, knee); rig.meshNode(lower, lg, null, true);
      if (s.hoof) {
        const hg = G.capsule([V.add(paw, [0, s.pawR * 0.5, -s.pawR * 0.1]), V.add(paw, [0, -s.pawR * 0.4, s.pawR * 0.15])], [[s.pawR * 0.85, s.pawR * 0.9], [s.pawR * 0.75, s.pawR * 1.05]], Math.max(8, seg >> 1), 2, { sub: 1 });
        G.animalPart(hg, 11, 0, knee); rig.meshNode(lower, hg, null, false);
      } else {
        const hf = !front && s.hindFeet ? s.hindFeet : 1; const hand = s.hands && front ? 1.35 : 1;
        const pg = G.ellipsoid(V.add(paw, [0, 0, s.pawR * 0.25 * hf]), s.pawR * (s.hands ? 0.85 : 1.0), s.pawR * 0.62, s.pawR * 1.2 * hf * hand, Math.max(8, seg >> 1), Math.max(5, seg >> 2));
        G.animalPart(pg, s.hands ? 11 : 5, s.hands ? 0.1 : 0.6, knee); rig.meshNode(lower, pg, null, true);
      }
      rig.legs.push({ upper, lower, front, sgn, phase: 0 });
    }
    // tail
    const T = s.tail;
    if (T.len > 0.012) {
      const segs = Math.min(T.segs || 5, Q.tailSegs || 6);
      let prev = body, prevPivot = bodyPivot;
      const base = [0, H + ry * 0.45, -L * 0.5 - ry * 0.3];
      const sl = T.len / segs;
      for (let i = 0; i < segs; i++) {
        const p0 = V.add(base, [0, 0, -sl * i]), p1 = V.add(base, [0, 0, -sl * (i + 1)]);
        const r0 = T.r * PS.lerp(1, T.tip, i / segs), r1 = T.r * PS.lerp(1, T.tip, (i + 1) / segs);
        const n = rig.node('tail', prev, p0, prevPivot);
        const g = G.capsule([V.add(p0, [0, 0, sl * 0.15]), p1], [[r0, r0], [r1, r1]], Math.max(8, seg - 4), 3, { sub: 2 });
        const tipF = i === segs - 1 && !T.naked ? (x, y, z) => 1 + Math.max(0, (p0[2] - z) / sl - 0.5) * 0.6 : null;
        G.animalPart(g, T.naked ? 8 : 6, T.naked ? 0.05 : T.bushy, p0, tipF);
        rig.meshNode(n, g, null, true);
        rig.tail.push(n); prev = n; prevPivot = p0;
      }
    }
    rig.height = H + s.neckLen + hr * 2 + L * 0.4 * Math.sin(pitch); rig.length = L * Math.cos(pitch) + s.snoutLen + hr * 2 + (T.len || 0) * 0.4; rig.radius = Math.max(rig.length * 0.6, rig.height * 0.6);
    rig.eyeHeight = H + nl * Math.sin(na) + hr * 0.4;
    return rig;
  }

  function buildAntlers(rig, head, hc, hr, nt, type) {
    const mat = rig.std('#d8c8a8', 0.6); const g = { pos: [], normal: [], uv: [], index: [] };
    const sc = hr * 3.2;
    for (const sgn of [-1, 1]) {
      const b = V.add(hc, [sgn * hr * 0.35, hr * 0.75, -hr * 0.05]);
      const main = [b, V.add(b, [sgn * sc * 0.25, sc * 0.35, -sc * 0.2]), V.add(b, [sgn * sc * 0.45, sc * 0.6, 0]), V.add(b, [sgn * sc * 0.4, sc * 0.75, sc * 0.35]), V.add(b, [sgn * sc * 0.2, sc * 0.85, sc * 0.5])];
      G.mergeInto(g, G.capsule(main, [[hr * 0.12, hr * 0.12], [hr * 0.1, hr * 0.1], [hr * 0.08, hr * 0.08], [hr * 0.06, hr * 0.06], [hr * 0.03, hr * 0.03]], 8, 2, { sub: 2 }));
      for (let i = 1; i < 4; i++) {
        const p = main[i]; const tip = V.add(p, [sgn * sc * 0.03, sc * 0.3, sc * 0.08 * (i - 1)]);
        G.mergeInto(g, G.capsule([p, tip], [[hr * 0.07, hr * 0.07], [hr * 0.02, hr * 0.02]], 6, 2, { sub: 1 }));
      }
      if (type === 2) G.mergeInto(g, G.ellipsoid(V.add(main[3], [0, sc * 0.05, 0]), sc * 0.12, sc * 0.2, sc * 0.03, 10, 6));
    }
    G.translate(g, -nt[0], -nt[1], -nt[2]);
    rig.meshNode(head, g, mat, false);
  }

  function buildHorns(rig, head, hc, hr, nt, type) {
    const g = { pos: [], normal: [], uv: [], index: [] };
    for (const sgn of [-1, 1]) {
      const b = V.add(hc, [sgn * hr * 0.32, hr * 0.78, hr * 0.05]);
      const pts = type === 'ram' ? [b, V.add(b, [sgn * hr * 0.5, hr * 0.4, -hr * 0.4]), V.add(b, [sgn * hr * 0.9, -hr * 0.1, -hr * 0.5]), V.add(b, [sgn * hr * 0.8, -hr * 0.5, hr * 0.1]), V.add(b, [sgn * hr * 0.6, -hr * 0.3, hr * 0.4])]
        : type === 'cow' ? [b, V.add(b, [sgn * hr * 0.5, hr * 0.15, 0]), V.add(b, [sgn * hr * 0.8, hr * 0.5, hr * 0.15])]
          : [b, V.add(b, [sgn * hr * 0.08, hr * 0.5, -hr * 0.3]), V.add(b, [sgn * hr * 0.16, hr * 0.75, -hr * 0.8])];
      G.mergeInto(g, G.capsule(pts, pts.map((_, i) => { const r = hr * (type === 'ram' ? 0.2 : 0.13) * (1 - i / pts.length * 0.85); return [r, r]; }), 10, 2, { sub: 3 }));
    }
    G.translate(g, -nt[0], -nt[1], -nt[2]); rig.meshNode(head, g, rig.std(type === 'ram' ? '#c8b898' : '#7a6a5a', 0.55), false);
  }
  // ---------- bird ----------
  function buildBird(spec, R, Q) {
    const rig = new Rig(spec, R, Q); const s = spec; const seg = Q.seg;
    const L = s.L, r = s.r, H = s.legH + r * 0.85;
    rig.mat.anim.bodyY = H / L; rig.mat.anim.bodyR = r / L; rig.mat.anim.len = L;
    const bodyPivot = [0, H, 0];
    const body = rig.node('body', rig.root, bodyPivot); rig.body = body;
    const bg = G.capsule([[0, H - r * 0.05, -L * 0.45], [0, H, -L * 0.1], [0, H + r * 0.25, L * 0.28]], [[r * 0.5, r * 0.45], [r * 0.95, r * 1.0], [r * 0.78, r * 0.82]], seg, 4, { sub: 3 });
    G.animalPart(bg, 0, 1, bodyPivot); rig.meshNode(body, bg, null, true);
    const nb = [0, H + r * 0.55, L * 0.25];
    const neck = rig.node('neck', body, nb, bodyPivot); rig.neck = neck;
    const hr = s.headR; const hc = V.add(nb, [0, hr * 0.8, hr * 0.3]);
    const head = rig.node('head', neck, nb, nb); rig.head = head;
    const hg = G.capsule([V.add(nb, [0, -r * 0.2, -r * 0.2]), V.add(hc, [0, 0, -hr * 0.1])], [[r * 0.55, r * 0.55], [hr, hr * 0.95]], seg, 4, { sub: 2 });
    G.animalPart(hg, 1, 0.7, nb); rig.meshNode(head, hg, null, true);
    rig.mat.anim.head = [(hc[1]) / L, hc[2] / L, 0, 0];
    rig.dims = { kind: 'bird', unit: hr,
      head: { node: head, c: [0, hr * 0.8, hr * 0.3], rx: hr, ry: hr * 0.95, rz: hr, ex: hr * 0.62, ey: hr * 0.95, ez: hr * 0.9, er: s.eyeR, snout: hr * 0.6, ear: hr },
      neck: { node: neck, c: [0, r * 0.3, r * 0.08], r: r * 0.62, dir: [0, 0.8, 0.3], len: r },
      body: { node: body, rx: r, ry: r, L, zc: -L * 0.08, yc: r * 0.05, top: r } };
    // beak
    const bk = s.beak; const bmat = rig.std(s.beakCol, 0.35);
    const bs = V.add(hc, [0, -hr * 0.1, hr * 0.8]); let beak;
    if (bk === 'hook') beak = G.capsule([V.add(bs, [0, hr * 0.15, -hr * 0.1]), V.add(bs, [0, hr * 0.1, hr * 0.45]), V.add(bs, [0, -hr * 0.35, hr * 0.55])], [[hr * 0.42, hr * 0.45], [hr * 0.28, hr * 0.3], [hr * 0.04, hr * 0.04]], 10, 2, { sub: 3 });
    else if (bk === 'duck') beak = G.capsule([bs, V.add(bs, [0, -hr * 0.15, hr * 1.1])], [[hr * 0.45, hr * 0.25], [hr * 0.42, hr * 0.1]], 10, 3, { sub: 2 });
    else if (bk === 'toucan') beak = G.capsule([V.add(bs, [0, hr * 0.1, -hr * 0.1]), V.add(bs, [0, hr * 0.05, hr * 1.2]), V.add(bs, [0, -hr * 0.3, hr * 2.3])], [[hr * 0.5, hr * 0.62], [hr * 0.36, hr * 0.48], [hr * 0.05, hr * 0.08]], 12, 2, { sub: 3 });
    else beak = G.capsule([bs, V.add(bs, [0, -hr * 0.08, hr * (bk === 'short' ? 0.55 : 0.5)])], [[hr * 0.32, hr * 0.3], [hr * 0.02, hr * 0.02]], 10, 2, { sub: 2 });
    if (s.owl) { const fd = G.ellipsoid(V.add(hc, [0, -hr * 0.05, hr * 0.45]), hr * 0.95, hr * 0.9, hr * 0.4, seg, 6); G.animalPart(fd, 9, 0.3, nb); rig.meshNode(head, fd, rig.std('#f4efe4', 0.8, { sheen: 0.4 }), false); }
    G.translate(beak, -nb[0], -nb[1], -nb[2]); rig.meshNode(head, beak, bmat, false);
    addEyes(rig, head, nb, s.owl ? V.add(hc, [0, 0, hr * 0.25]) : hc, hr, 1, s.eyeR, s.eyeSide ?? 0.95, s.iris, 0, null, 0);
    if (s.crest) {
      const cg = { pos: [], normal: [], uv: [], index: [] };
      const n = s.crest === 2 ? 6 : 4;
      for (let i = 0; i < n; i++) { const b = V.add(hc, [0, hr * 0.8, hr * (0.2 - i * 0.12)]); const tip = V.add(b, [0, hr * (1.2 - i * 0.1) * (s.crest === 2 ? 1.4 : 1), -hr * (0.5 + i * 0.2)]);
        G.mergeInto(cg, G.capsule([b, V.lerp(b, tip, 0.5), tip], [[hr * 0.1, hr * 0.06], [hr * 0.09, hr * 0.04], [hr * 0.02, hr * 0.01]], 6, 1, { sub: 2 })); }
      G.translate(cg, -nb[0], -nb[1], -nb[2]);
      const cm = rig.std(s.crest === 2 ? '#f2d43a' : '#f2d84a', 0.6, { sheen: 0.4 });
      rig.meshNode(head, cg, cm, false);
    }
    if (s.comb) {
      const cg = G.capsule([V.add(hc, [0, hr * 0.8, hr * 0.5]), V.add(hc, [0, hr * 1.15, hr * 0.1]), V.add(hc, [0, hr * 0.9, -hr * 0.4])], [[hr * 0.1, hr * 0.25], [hr * 0.1, hr * 0.35], [hr * 0.08, hr * 0.2]], 8, 2, { sub: 2 });
      G.mergeInto(cg, G.ellipsoid(V.add(bs, [0, -hr * 0.45, hr * 0.05]), hr * 0.12, hr * 0.25, hr * 0.1, 8, 5));
      G.translate(cg, -nb[0], -nb[1], -nb[2]); rig.meshNode(head, cg, rig.std('#c81e1e', 0.5), false);
    }
    // wings (spread geometry along x, folded by rotation)
    for (const sgn of [-1, 1]) {
      const sh = [sgn * r * 0.8, H + r * 0.35, L * 0.12];
      const span = s.wingSpan * 0.5; const ch = L * 0.4;
      const pts = [sh, V.add(sh, [sgn * span * 0.35, r * 0.05, -ch * 0.1]), V.add(sh, [sgn * span * 0.7, 0, -ch * 0.2]), V.add(sh, [sgn * span, -r * 0.05, -ch * 0.45])];
      const wg = G.capsule(pts, [[ch * 0.45, r * 0.18], [ch * 0.5, r * 0.12], [ch * 0.38, r * 0.08], [ch * 0.12, r * 0.04]], seg, 2, { sub: 2, up: [0, 1, 0] });
      G.animalPart(wg, 9, 0.8, sh);
      const w = rig.node('wing', body, sh, bodyPivot); w.userData.sgn = sgn;
      rig.meshNode(w, wg, null, true); rig.wings.push(w);
    }
    // tail
    const tb = [0, H + r * 0.1, -L * 0.42];
    const tn = rig.node('tail', body, tb, bodyPivot);
    const tg = G.capsule([tb, V.add(tb, [0, -s.tailLen * 0.25, -s.tailLen])], [[r * 0.35, r * 0.1], [r * 0.45, r * 0.05]], Math.max(8, seg >> 1), 2, { sub: 2, up: [0, 1, 0] });
    G.animalPart(tg, 6, 0.7, tb); rig.meshNode(tn, tg, null, true); rig.tail.push(tn);
    // legs
    const lmat = rig.std(s.legCol, 0.6);
    for (const sgn of [-1, 1]) {
      const hip = [sgn * r * 0.35, H - r * 0.6, L * 0.02];
      const leg = rig.node('leg', body, hip, bodyPivot);
      const foot = [sgn * r * 0.4, 0.002, L * 0.06];
      const lg = G.capsule([V.add(hip, [0, r * 0.2, 0]), foot], [[r * 0.07, r * 0.07], [r * 0.05, r * 0.05]], 6, 1, { sub: 1 });
      for (const a of [-0.5, 0, 0.5, Math.PI]) { const toe = V.add(foot, [Math.sin(a) * r * 0.35, 0, Math.cos(a) * r * 0.35]); G.mergeInto(lg, G.capsule([foot, toe], [[r * 0.04, r * 0.03], [r * 0.025, r * 0.02]], 5, 1, { sub: 1 })); }
      G.translate(lg, -hip[0], -hip[1], -hip[2]); rig.meshNode(leg, lg, lmat, false);
      rig.legs.push({ upper: leg, lower: null, front: sgn > 0, sgn, bird: true });
    }
    rig.height = H + r + hr * 2; rig.length = L * 1.4; rig.radius = Math.max(L, s.wingSpan * 0.5); rig.eyeHeight = hc[1];
    return rig;
  }

  // ---------- fish ----------
  function buildFish(spec, R, Q) {
    const rig = new Rig(spec, R, Q); const s = spec; const seg = Q.seg; const L = s.L;
    const prof = { normal: [0.26, 0.17], deep: [0.5, 0.13], disc: [0.75, 0.12], slim: [0.2, 0.12], flat: [0.2, 0.28], long: [0.2, 0.1], round: [0.42, 0.32] }[s.body] || [0.26, 0.17];
    const hgt = L * prof[0], wid = L * prof[1];
    rig.mat.anim.bodyY = 0; rig.mat.anim.bodyR = hgt * 0.5 / L; rig.mat.anim.len = L; rig.mat.anim.wet = 1; rig.mat.anim.sheen = 0.8;
    rig.mat.anim.wiggle = [L * 0.07, 6.2 / L, 7, 1];
    const body = rig.node('body', rig.root, [0, 0, 0]); rig.body = body;
    rig.dims = { kind: 'fish', unit: hgt * 0.5,
      head: { node: body, c: [0, hgt * 0.1, L * 0.36], rx: wid * 0.4, ry: hgt * 0.38, rz: L * 0.12, ex: wid * 0.42, ey: hgt * 0.12, ez: L * 0.4, er: hgt * 0.07, snout: L * 0.1, ear: hgt * 0.3 },
      neck: { node: body, c: [0, 0, L * 0.25], r: hgt * 0.46, dir: [0, 0, 1], len: L * 0.1 },
      body: { node: body, rx: wid * 0.5, ry: hgt * 0.5, L: L * 0.8, zc: 0, yc: 0, top: hgt * 0.5 } };
    const zs = [0.5, 0.42, 0.25, 0.05, -0.15, -0.32, -0.42];
    const hs = [0.05, 0.6, 0.92, 1.0, 0.78, 0.38, 0.2];
    const ws = [0.05, 0.75, 0.95, 1.0, 0.75, 0.4, 0.22];
    const rings = []; const steps = Math.max(10, seg);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; const k = t * (zs.length - 1); const a = Math.floor(Math.min(k, zs.length - 2)); const f = k - a;
      const z = PS.lerp(zs[a], zs[a + 1], f), h = PS.lerp(hs[a], hs[a + 1], PS.smooth(f)), w = PS.lerp(ws[a], ws[a + 1], PS.smooth(f));
      rings.push({ c: [0, (s.body === 'flat' ? -0.02 : 0) * L, z * L], rx: Math.max(w * wid * 0.5, 0.0003), ry: Math.max(h * hgt * 0.5, 0.0003) });
    }
    rings.reverse();
    const bgeo = G.loft(rings, seg, {});
    G.animalPart(bgeo, 0, 0, [0, 0, 0]); rig.meshNode(body, bgeo, null, false);
    // eyes
    addEyes(rig, body, [0, 0, 0], [0, hgt * 0.05, L * 0.36], Math.max(wid * 0.45, s.eyeR * 1.2), 1, s.eyeR, 1.15, s.iris, 0, null, 0);
    // fins
    const look = spec.anim; const finCol = [Math.min(1, look.colA[0] * 1.1 + 0.02), Math.min(1, look.colA[1] * 1.1 + 0.02), Math.min(1, look.colA[2] * 1.1 + 0.02)];
    const finMat = { type: 'std', color: s.fins === 'betta' || s.fins === 'guppy' ? look.colBelly.map((c, i) => Math.max(c, look.colA[i])) : finCol, rough: 0.4, alpha: 0.78, doubleSided: true, sheen: 0.4 };
    const fin = (name, pts, pos, rotY, parent) => { const g = G.shape(pts); G.transform(g, [0, 0, 0], [0, rotY, 0]); const n = new Node(name); n.pos = pos; (parent || body).add(n); const m = rig.R.createMesh(g); rig.meshes.push(m); const mn = new Node('m', m, finMat); mn.castShadow = false; n.add(mn); return n; };
    const fs = s.fins; const big = fs === 'betta' ? 2.2 : fs === 'fancy' ? 1.9 : fs === 'guppy' ? 1.7 : 1;
    // caudal: drawn in XY plane then rotated so it lies in YZ plane (rotY = PI/2 makes x->-z)
    const tl = L * 0.32 * big, th = hgt * 0.65 * big;
    const caudal = fs === 'betta' || fs === 'guppy' ? [[0, 0], [tl * 0.5, th * 0.6], [tl, th * 0.75], [tl * 1.05, 0], [tl, -th * 0.75], [tl * 0.5, -th * 0.6]]
      : fs === 'fancy' ? [[0, 0], [tl * 0.6, th * 0.7], [tl, th * 0.55], [tl * 0.7, 0], [tl, -th * 0.55], [tl * 0.6, -th * 0.7]]
        : [[0, 0], [tl * 0.6, th * 0.55], [tl, th * 0.62], [tl * 0.62, 0], [tl, -th * 0.62], [tl * 0.6, -th * 0.55]];
    const tf = fin('tailfin', caudal, [0, 0, -L * 0.4], Math.PI / 2); rig.fins.push(tf); tf.userData.z = -L * 0.4; tf.userData.tail = true;
    const dh = hgt * (fs === 'angel' ? 1.3 : fs === 'betta' ? 1.0 : 0.45);
    fin('dorsal', [[0, 0], [L * 0.05, dh], [L * (fs === 'betta' ? 0.35 : 0.22), dh * 0.6], [L * (fs === 'betta' ? 0.4 : 0.28), 0]], [0, hgt * 0.42, L * 0.05], Math.PI / 2);
    fin('anal', [[0, 0], [L * 0.08, -dh * 0.85], [L * (fs === 'betta' ? 0.4 : 0.22), -dh * 0.6], [L * 0.25, 0]], [0, -hgt * 0.38, -L * 0.05], Math.PI / 2);
    for (const sgn of [-1, 1]) { const pf = fin('pec', [[0, 0], [L * 0.1, L * 0.03], [L * 0.12, -L * 0.03]], [sgn * wid * 0.45, -hgt * 0.1, L * 0.2], sgn * 2.4); pf.userData.pec = sgn; rig.fins.push(pf); }
    rig.height = hgt; rig.length = L * 1.2; rig.radius = L * 0.7; rig.eyeHeight = 0;
    return rig;
  }

  // ---------- snake ----------
  function buildSnake(spec, R, Q) {
    const rig = new Rig(spec, R, Q); const s = spec; const seg = Q.seg; const L = s.L, r = s.r;
    rig.mat.anim.bodyY = r * 0.9 / L; rig.mat.anim.bodyR = r / L; rig.mat.anim.len = L; rig.mat.anim.wet = 0.55; rig.mat.anim.sheen = 0.6;
    const A = L * 0.035, k = 2 * Math.PI / (L * 0.42);
    rig.mat.anim.wiggle = [A, k, 0, 2]; rig.wave = { A, k };
    const H = r * 0.9;
    const body = rig.node('body', rig.root, [0, H, 0]); rig.body = body;
    const rings = []; const n = Math.max(24, seg * 3);
    const headLen = s.headR * 2.4; const z0 = -L / 2, z1 = L / 2 - headLen * 0.6;
    for (let i = 0; i <= n; i++) {
      const t = i / n; const z = PS.lerp(z0, z1, t);
      let rr = r * (t < 0.25 ? Math.pow(t / 0.25, 0.7) * 0.92 + 0.08 : t > 0.93 ? 1 - (t - 0.93) * 3.5 : 1);
      rr = Math.max(rr, r * 0.05);
      rings.push({ c: [0, H + (rr - r) * 0.85, z], rx: rr * 1.05, ry: rr * 0.88, flatBottom: true });
    }
    const bg = G.loft(rings, seg, {});
    G.animalPart(bg, 0, 0, [0, H, 0]); rig.meshNode(body, bg, null, false);
    const hp = [0, H, z1];
    const head = rig.node('head', rig.root, hp); rig.head = head; head.userData.z = z1;
    const hr = s.headR;
    rig.headMat = { type: 'animal', anim: Object.assign({}, rig.mat.anim, { wiggle: [0, 0, 0, 0] }) };
    const hg = G.capsule([V.add(hp, [0, 0, -headLen * 0.35]), V.add(hp, [0, hr * 0.05, headLen * 0.3]), V.add(hp, [0, s.hog ? hr * 0.3 : -hr * 0.05, headLen * 0.75])], [[r * 0.95, r * 0.8], [hr * 1.15, hr * 0.7], [hr * 0.55, hr * 0.42]], seg, 3, { sub: 3 });
    G.animalPart(hg, 1, 0, hp); rig.meshNode(head, hg, rig.headMat, false);
    rig.mat.anim.head = [(H + hr * 0.3) / L, (z1 + headLen * 0.3) / L, 0, 0];
    rig.dims = { kind: 'snake', unit: hr,
      head: { node: head, c: [0, hr * 0.1, headLen * 0.3], rx: hr * 1.1, ry: hr * 0.8, rz: headLen * 0.6, ex: hr * 0.85, ey: hr * 0.35, ez: headLen * 0.5, er: s.eyeR, snout: headLen * 0.3, ear: hr },
      neck: { node: body, c: [0, 0, L * 0.5 - headLen * 1.4], r: r * 0.98, dir: [0, 0, 1], len: r },
      body: { node: body, rx: r, ry: r * 0.9, L: L * 0.6, zc: L * 0.12, yc: 0, top: r * 0.9 } };
    addEyes(rig, head, hp, V.add(hp, [0, hr * 0.15, headLen * 0.38]), hr * 0.85, 1.25, s.eyeR, 0.95, s.iris, 1, null, 0);
    const tg = G.capsule([V.add(hp, [0, -hr * 0.2, headLen * 0.7]), V.add(hp, [0, -hr * 0.2, headLen * 1.25])], [[hr * 0.08, hr * 0.04], [hr * 0.06, hr * 0.03]], 5, 1, { sub: 1 });
    for (const sg of [-1, 1]) G.mergeInto(tg, G.capsule([V.add(hp, [0, -hr * 0.2, headLen * 1.25]), V.add(hp, [sg * hr * 0.18, -hr * 0.22, headLen * 1.45])], [[hr * 0.05, hr * 0.03], [hr * 0.02, hr * 0.015]], 5, 1, { sub: 1 }));
    G.translate(tg, -hp[0], -hp[1], -hp[2]);
    rig.tongue = rig.meshNode(head, tg, rig.std('#b8202a', 0.4), false); rig.tongue.visible = false;
    rig.height = H * 2; rig.length = L; rig.radius = L * 0.5; rig.eyeHeight = H;
    return rig;
  }

  let blobMesh = null;
  function buildAnimal(spec, R, Q) {
    let rig;
    if (spec.kind === 'bird') rig = buildBird(spec, R, Q);
    else if (spec.kind === 'fish') rig = buildFish(spec, R, Q);
    else if (spec.kind === 'snake') rig = buildSnake(spec, R, Q);
    else rig = buildQuad(spec, R, Q);
    // fur nodes for distance LOD
    rig.furNodes = []; rig.root.traverse(n => { if (n.mesh && n.instances > 1) { n.userData.maxInst = n.instances; rig.furNodes.push(n); } });
    // soft blob shadow (used when shadow maps are off)
    if (spec.kind !== 'fish') {
      if (!blobMesh || blobMesh._R !== R) { const g = G.disc(1, 24, 0, 1); for (let i = 3; i < g.normal.length; i += 3) {} blobMesh = R.createMesh(g); blobMesh._R = R; }
      const b = new Node('blob', blobMesh, { type: 'std', color: [0, 0, 0], rough: 1, alpha: 0.32 }); b.castShadow = false;
      const r = Math.max(spec.L || 0.2, 0.05) * (spec.kind === 'snake' ? 0.25 : 0.55); b.scl = [r * (spec.kind === 'snake' ? 1 : 0.75), 1, r * (spec.kind === 'snake' ? 4 : 1)]; b.pos = [0, 0.004, 0];
      rig.root.add(b); rig.blob = b;
    }
    return rig;
  }
  // Clone a rig sharing meshes & material (used for crowds in Pet Parade).
  function cloneRig(rig) {
    const map = new Map();
    const cl = (n) => { const c = new Node(n.name, n.mesh, n.mat); c.pos = n.pos.slice(); c.rot = n.rot.slice(); c.scl = n.scl.slice(); c.instances = n.instances; c.castShadow = n.castShadow; c.visible = n.visible; c.userData = Object.assign({}, n.userData); map.set(n, c); for (const ch of n.children) c.add(cl(ch)); return c; };
    const r = Object.create(Rig.prototype);
    Object.assign(r, rig); r.root = cl(rig.root); r.meshes = []; r.isClone = true;
    const m = (n) => n ? map.get(n) : n;
    for (const k of ['body', 'neck', 'head', 'jaw', 'tongue']) r[k] = m(rig[k]);
    r.legs = rig.legs.map(l => Object.assign({}, l, { upper: m(l.upper), lower: m(l.lower) }));
    for (const k of ['tail', 'ears', 'eyes', 'wings', 'fins']) r[k] = rig[k].map(m);
    r.furNodes = (rig.furNodes || []).map(m); r.blob = m(rig.blob);
    return r;
  }
  PS.buildAnimal = buildAnimal; PS.cloneRig = cloneRig;
})(window.PS);
