'use strict';
/* ===== Procedural animal models =====
   Model space: metres, pet faces +X, ground at y=0.
*/
const QUAD_DEFAULTS = {
  L: 0.45, girth: 0.09, width: 0.85, legH: 0.2, legR: 0.022, neckL: 0.07, neckR: 0.045, neckAng: 0.75,
  headR: 0.055, headLen: 1.05, headW: 0.95, snoutL: 0.035, snoutR: 0.028, snoutDrop: 0.35,
  ear: 'point', earSize: 0.045, earW: 0.6, earSpread: 0.5, earTilt: 0.15, earPos: 0.55,
  eyeR: 0.26, eyeSide: 0.3, pupil: 'slit', eyeColor: '#c9a13a', sclera: '#2a1a10', eyeRim: '#1a1210',
  tail: 'long', tailLen: 0.28, tailR: 0.016, tailN: 7, tailFur: 1.2,
  furLen: 0.012, furThick: 0.42, furDroop: 0.5, furCurl: 0, furRoot: 0.45, furTip: null, furTipMix: 0, furDens: 1,
  hairless: false, scales: false, wet: false, quills: false,
  chest: 0.12, haunch: 0.06, waist: 0.08, tuck: 0.18, slope: 0,
  whiskers: true, nose: '#d18a8e', skin: '#e2a3a0', paw: 'paw', pawColor: null, hoof: '#2a2420',
  antlers: false, gills: false, spikes: false, patagium: false, mane: false, earInner: null,
  legFx: 1, frontLeg: 1, rearLeg: 1, ringTail: 0, tailTip: null, headDome: 0, jowl: 0, cheeks: 0,
};
const QUALITY_SEG = q => Math.max(8, q.seg | 0);

class Builder {
  constructor(R, Q) { this.R = R; this.Q = Q; this.meshes = []; this.texs = []; this.mats = []; this.shellNodes = []; }
  tex(canvas, opt) { const t = this.R.texture(canvas, opt); this.texs.push(t); return t; }
  mesh(g, dyn) { const m = this.R.createMesh(g, dyn); this.meshes.push(m); return m; }
  add(parent, g, m, name = '') { const n = new Node(name, this.mesh(g), m); this.mats.push(m); parent.add(n); return n; }
  /* furred part: base mesh + instanced fur shells */
  furPart(parent, g, map, P, dims, mul = 1, opts = {}) {
    const Q = this.Q, shells = Q.fur | 0;
    const mesh = this.mesh(g);
    const hair = P.hairless || P.scales || mul <= 0;
    const base = mat({ map, color: hair ? [1, 1, 1] : shells > 0 ? [0.78, 0.78, 0.78] : [0.95, 0.95, 0.95], rough: hair ? (P.scales ? 0.45 : 0.55) : 0.85, sss: hair ? 0.25 : 0.06,
      bump: P.scales ? 1 : hair ? 3 : (shells === 0 ? 3 : 0), bumpScale: P.scales ? [opts.su || 40, opts.sv || 24] : hair ? [14, 14] : [80, 80], bumpStr: P.scales ? 0.3 : hair ? 0.25 : 0.12, clear: P.wet ? 0.8 : P.scales ? 0.25 : 0 });
    const n = new Node(opts.name || 'part', mesh, base); parent.add(n); this.mats.push(base);
    const quill = P.quills && opts.name === 'torso';
    if (P.quills && !quill) mul *= 0.28;
    if (!hair && shells > 0) {
      const len = P.furLen * mul; const spacing = clamp(len * 0.22, 0.0007, 0.009) / ((quill ? P.furDens : Math.max(1, P.furDens)) || 1);
      const circ = TAU * Math.sqrt((dims[1] * dims[1] + dims[2] * dims[2]) / 2), arc = PI * dims[0];
      const fm = mat({ map, color: [1, 1, 1], rough: 0.8, castShadow: false,
        fur: { len, shells: Math.max(2, Math.round(shells * clamp(0.6 + mul * 0.4, 0.5, 1.6))), density: [Math.max(4, circ / spacing), Math.max(4, arc / spacing)], thick: quill ? 0.3 : P.furThick, droop: quill ? -0.05 : opts.droop !== undefined ? opts.droop : P.furDroop, curl: P.furCurl, root: P.furRoot, tip: P.furTip && (quill || !P.quills) ? lin(P.furTip) : null, tipMix: quill || !P.quills ? P.furTipMix : 0 } });
      const s = new Node('fur', mesh, fm); n.add(s); this.mats.push(fm); this.shellNodes.push(s);
    }
    return n;
  }
  dispose() { for (const m of this.meshes) this.R.deleteMesh(m); for (const t of this.texs) this.R.deleteTex(t); this.meshes = []; this.texs = []; }
}
function flipV(g) { for (let k = 1; k < g.uv.length; k += 2) g.uv[k] = 1 - g.uv[k]; return g; }
function remapV(g, a, b) { for (let k = 1; k < g.uv.length; k += 2) g.uv[k] = lerp(a, b, g.uv[k]); return g; }
function setUV(g, fn) { for (let v = 0; v < g.count; v++) { const uv = fn([g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]]); g.uv[v * 2] = uv[0]; g.uv[v * 2 + 1] = uv[1]; } return g; }

function makeEye(B, parent, pos, dir, r, look, rimCol) {
  const seg = Math.max(10, QUALITY_SEG(B.Q) * 0.6 | 0);
  const g = gEllipsoidX(r, r, r, seg, seg * 0.75 | 0);
  setUV(g, p => [p[2] / r * 0.5 + 0.5, -p[1] / r * 0.5 + 0.5]);
  const eyeTex = B.tex(TX.eye(look, Math.min(256, B.Q.tex)), { repeat: false });
  const node = new Node('eye'); node.pos = pos; node.rot = eulerFromDir(dir); parent.add(node);
  B.add(node, g, mat({ map: eyeTex, rough: 0.05, clear: 1, color: [1, 1, 1], sss: 0.1 }), 'eyeball');
  if (B.Q.seg > 10) { const cl = B.add(node, gSphere(8, 6), mat({ unlit: true, color: [1, 1, 1], emissive: [1.6, 1.6, 1.6], castShadow: false })); cl.pos = [r * 0.93, r * 0.32, -r * 0.22]; cl.scl = [r * 0.09, r * 0.09, r * 0.09]; }
  if (rimCol) { const t = geoXform(gTorus(r * 0.62, r * 0.13, 20, 6), m4.trs([r * 0.68, 0, 0], [0, 0, -PI / 2])); B.add(node, t, mat({ color: lin(rimCol), rough: 0.5 }), 'lid'); }
  return node;
}
function coatTex(B, role, look, seed) { return B.tex(TX.coat(role, look, B.Q.tex, seed)); }

/* ---------------- QUADRUPED ---------------- */
function buildQuad(R, Q, spec, look) {
  const B = new Builder(R, Q);
  const P = Object.assign({}, QUAD_DEFAULTS, spec.base || {}, look.params || {});
  const S = look.scale || 1; const fs = Math.sqrt(S);
  for (const k of ['L', 'girth', 'legH', 'legR', 'neckL', 'neckR', 'headR', 'snoutL', 'snoutR', 'earSize', 'tailLen', 'tailR']) P[k] *= S;
  P.furLen *= fs;
  const seg = QUALITY_SEG(Q); const seed = hashStr(look.name || 'x');
  const L = P.L, g = P.girth, W = P.width;
  const root = new Node('pet'); const rig = { kind: 'quad', root, legs: [], tail: [], eyes: [], ears: [], P };
  const texT = coatTex(B, 'torso', look, seed), texH = coatTex(B, 'head', look, seed + 1), texL = coatTex(B, 'leg', look, seed + 2), texTail = coatTex(B, 'tail', look, seed + 3), texS = coatTex(B, 'snout', look, seed + 4);
  const legLen = P.legH; const hipY = -0.25 * g; const armLen = P.armLen || 1;
  const pitch = Math.asin(clamp((armLen - 1) * legLen / (0.62 * L), -0.9, 0.9));
  const bodyY = legLen - hipY * Math.cos(pitch) + 0.32 * L * Math.sin(pitch);
  const body = new Node('body'); body.pos = [0, bodyY, 0]; body.rot = [0, 0, pitch]; root.add(body); rig.body = body; rig.bodyY = bodyY; rig.basePitch = pitch; rig.hopper = !!P.hopper; rig.upright = P.upright || false;
  /* torso */
  const tg = geoDeform(gEllipsoidX(1, 1, 1, seg * 1.5 | 0, seg), p => {
    const t = p[0];
    const prof = 1 + P.chest * gauss((t - 0.45) / 0.35) + P.haunch * gauss((t + 0.5) / 0.35) - P.waist * gauss(t / 0.35);
    const yb = p[1] < 0 ? 1 - P.tuck * gauss((t + 0.15) / 0.45) : 1;
    return [p[0] * L / 2, p[1] * g * prof * yb + P.slope * t * g, p[2] * g * W * prof];
  });
  rig.torso = B.furPart(body, tg, texT, P, [L / 2, g, g * W], 1, { name: 'torso', su: 60, sv: 30 });
  /* patagium (glider membrane) */
  if (P.patagium) for (const s of [1, -1]) {
    const pg = geoDeform(gEllipsoidX(L * 0.4, g * 0.035, g * 0.6, seg, seg * 0.6 | 0), p => { const e = Math.abs(p[2]) / (g * 0.6); return [p[0] * (1 - 0.35 * e), p[1] - g * 0.18 - e * e * g * 0.12, p[2] + s * g * W * 0.62]; });
    B.furPart(body, pg, texT, P, [L * 0.4, g * 0.035, g * 0.6], 0.5, { name: 'patagium' });
  }
  /* tortoise shell */
  if (P.shell) {
    const st = B.tex(TX.shell(look, Math.min(512, Q.tex)));
    const sg = geoDeform(gEllipsoidX(1, 1, 1, seg * 1.4 | 0, seg), p => { const t = p[0]; const y = p[1] > 0 ? p[1] * g * (P.shellH || 1.45) * (1 - 0.15 * t * t) : p[1] * g * 0.35; return [p[0] * L * 0.6, y + g * 0.15 + Math.max(0, p[1]) * 0.08 * g * Math.sin(p[2] * 9) * 0, p[2] * g * W * 1.18]; });
    rig.shell = B.add(body, sg, mat({ map: st, rough: 0.55, clear: 0.25, bump: 4, bumpStr: 1.2 }), 'shell');
  }
  /* dorsal crest (iguanas) */
  if (P.crest) { const cs = []; for (let k = 0; k < 16; k++) { const t = k / 15; const x = lerp(L * 0.45, -L * 0.45, t); const h = g * 0.45 * P.crest * (1 - t * 0.6); cs.push(geoXform(gCylinder(g * 0.05, 0.0004, h, 5, false), m4.trs([x, g * 0.95, 0], [0, 0, 0.35]))); } B.add(body, geoMerge(cs), mat({ color: lin(look.c2 || '#4a6a30'), rough: 0.6 }), 'crest'); }
  /* neck */
  const nStart = [L * 0.34, g * 0.32 + P.slope * g * 0.6, 0], ang = P.neckAng;
  const nEnd = [nStart[0] + Math.cos(ang) * P.neckL, nStart[1] + Math.sin(ang) * P.neckL, 0];
  const npts = []; for (let k = 0; k <= 6; k++) { const t = k / 6; npts.push([lerp(nStart[0] - P.neckR * 0.5, nEnd[0], t), lerp(nStart[1] - P.neckR * 0.2, nEnd[1], t) + Math.sin(t * PI) * P.neckL * 0.08, 0]); }
  const ng = gTube(npts, t => P.neckR * lerp(1.15, 0.85, t), Math.max(8, seg * 0.6 | 0), true, 1 / (P.neckL + 1e-3));
  geoXform(ng, m4.trs([0, 0, 0], [0, 0, 0], [1, 1, W * 1.05]));
  B.furPart(body, ng, texT, P, [P.neckL * 0.6, P.neckR, P.neckR], 1.1, { name: 'neck' });
  rig.neckMid = v3.lerp(nStart, nEnd, 0.45); rig.neckDir = v3.norm(v3.sub(nEnd, nStart));
  /* head */
  const headPivot = new Node('headPivot'); headPivot.pos = nEnd; body.add(headPivot); rig.headPivot = headPivot;
  const head = new Node('head'); head.pos = [P.headR * 0.35, P.headR * 0.18, 0]; headPivot.add(head); rig.head = head;
  const hx = P.headR * P.headLen, hy = P.headR, hz = P.headR * P.headW;
  const hg = geoDeform(gEllipsoid(1, 1, 1, seg, seg * 0.8 | 0), p => {
    let y = p[1] * hy; const x = p[0] * hx; let z = p[2] * hz;
    if (p[1] < 0) y *= 0.85; y += P.headDome * hy * gauss((p[0] + 0.1) / 0.6) * Math.max(0, p[1]);
    z *= 1 + P.cheeks * gauss((p[1] + 0.2) / 0.4) * gauss((p[0] - 0.1) / 0.5);
    return [x, y, z];
  });
  B.furPart(head, hg, texH, P, [hy, hx, hz], 0.75, { name: 'headball', su: 30, sv: 20 });
  /* snout */
  const sl = Math.max(P.snoutL, P.snoutR * 0.3), sr = P.snoutR;
  const sx = hx * 0.72 + sl * 0.42, sy = -hy * 0.22 * (0.4 + P.snoutDrop);
  const sg = geoDeform(gEllipsoidX(sl * 0.55 + sr * 0.35, sr * 0.82, sr, seg * 0.8 | 0, seg * 0.6 | 0), p => [p[0], p[1] + (p[0] > 0 ? 0 : 0) - P.jowl * sr * gauss((p[1] + sr) / sr) * 0.3, p[2] * (1 + P.jowl * 0.25 * Math.max(0, -p[1] / sr))]);
  B.furPart(head, geoXform(sg, m4.trs([sx, sy, 0])), texS, P, [sl * 0.5, sr, sr], 0.45, { name: 'snout' });
  const snoutTip = [sx + sl * 0.55 + sr * 0.3, sy + sr * 0.25, 0];
  /* jaw */
  const jaw = new Node('jaw'); jaw.pos = [sx - sl * 0.3, sy - sr * 0.45, 0]; head.add(jaw); rig.jaw = jaw;
  B.furPart(jaw, geoXform(gEllipsoidX(sl * 0.5 + sr * 0.3, sr * 0.42, sr * 0.78, seg * 0.6 | 0, seg * 0.4 | 0), m4.trs([sl * 0.35, -sr * 0.05, 0])), texS, P, [sl * 0.5, sr * 0.4, sr * 0.7], 0.4, { name: 'jaw' });
  B.add(jaw, geoXform(gEllipsoidX(sl * 0.4 + sr * 0.2, sr * 0.2, sr * 0.6, 10, 8), m4.trs([sl * 0.3, sr * 0.2, 0])), mat({ color: lin('#7a2c33'), rough: 0.35, clear: 0.6 }), 'mouth');
  /* nose */
  const nr = sr * (P.noseR || 0.38);
  const noseG = geoDeform(gEllipsoid(1, 1, 1, 12, 9), p => [p[0] * nr * 0.65, p[1] * nr * 0.7 * (p[1] < 0 ? 0.8 : 1), p[2] * nr * (1 - 0.25 * gauss(p[2] * 4) * Math.max(0, -p[1]))]);
  B.add(head, geoXform(noseG, m4.trs(snoutTip)), mat({ color: lin(P.nose), rough: 0.32, clear: 0.7, bump: 3, bumpScale: [60, 60], bumpStr: 0.35 }), 'nose');
  /* eyes */
  const er = P.headR * P.eyeR; const ea = lerp(0.35, 1.25, P.eyeSide);
  for (const s of [1, -1]) {
    const d = v3.norm([Math.cos(ea), 0.18, s * Math.sin(ea)]);
    const pos = [d[0] * hx * 0.8 + hx * 0.1, P.headR * 0.22, d[2] * hz * 0.8];
    rig.eyes.push(makeEye(B, head, pos, d, er, { eyeColor: P.eyeColor, pupil: P.pupil, sclera: P.sclera, irisR: P.irisR }, P.eyeRim));
  }
  /* ears */
  const earCol = lin(P.earColor || (look.pattern === 'colorpoint' || look.pattern === 'mink' ? look.c2 : look.earC || look.c1));
  const inner = lin(P.earInner || P.skin);
  const es = P.earSize;
  for (const s of [1, -1]) {
    let eg, rot, pos;
    const type = P.ear;
    if (type === 'none') break;
    if (type === 'floppy' || type === 'long') {
      const len = es * (type === 'long' ? 1.6 : 1), wd = es * P.earW;
      eg = geoDeform(gEllipsoid(1, 1, 1, seg * 0.7 | 0, seg * 0.6 | 0), p => [p[0] * wd * 0.5 * (1 - 0.3 * Math.max(0, p[1])), (p[1] - 1) * len * 0.5, p[2] * wd * 0.12 + Math.abs(p[0]) * wd * 0.1]);
      pos = [hx * 0.05, hy * 0.62, s * hz * 0.78]; rot = [s * -0.25, 0, 0.12];
      const en = new Node('ear'); en.pos = pos; en.rot = rot; head.add(en); rig.ears.push({ node: en, rest: rot.slice(), side: s, floppy: true });
      geoColor(eg, [1, 1, 1, 1]);
      B.furPart(en, eg, texH, P, [len * 0.5, wd * 0.5, wd * 0.12], 1.3, { name: 'earF' });
      continue;
    }
    const h = es * (type === 'huge' ? 1.0 : type === 'round' || type === 'fold' || type === 'tiny' ? 0.7 : 1), w = es * P.earW * (type === 'round' || type === 'fold' ? 1.3 : type === 'tiny' ? 1.0 : 1);
    const sharp = type === 'round' || type === 'fold' || type === 'tiny' ? 0.0 : 1.0;
    eg = geoDeform(gEllipsoid(1, 1, 1, seg * 0.7 | 0, seg * 0.6 | 0), p => {
      const t = (p[1] + 1) / 2; const rr = Math.sqrt(Math.max(1e-4, 1 - p[1] * p[1])); const nx = p[0] / rr, nz = p[2] / rr;
      let wt = sharp ? Math.pow(Math.max(0, 1 - t), 0.85) : Math.sqrt(Math.max(0, 1 - Math.pow(t * 1.25 - 0.45, 2)));
      if (t > 0.985) wt *= (1 - t) / 0.015;
      const cup = nx > 0 ? 0.35 : 1; const dish = nx > 0 ? -w * 0.09 * (1 - nz * nz) * wt : 0;
      return [nx * w * 0.1 * cup * Math.max(0.15, wt) + dish, t * h, nz * w * 0.5 * wt];
    });
    geoColor(eg, (p, n) => { const f = smoothstep(-0.1, 0.5, n[0]) * smoothstep(h * 0.95, h * 0.2, p[1]); const c = mixc(earCol, inner, f * 0.85); return [c[0], c[1], c[2], 1]; });
    const theta = P.earPos; // around head top
    pos = [hx * (0.1 - (type === 'fold' ? -0.1 : 0)), hy * (0.55 + 0.35 * Math.cos(theta)), s * hz * Math.sin(theta) * 0.85];
    let tilt = P.earTilt, spread = P.earSpread;
    if (type === 'fold') { tilt = -1.3; spread = 0.3; }
    if (type === 'curl') tilt = 1.0;
    if (type === 'rose') { tilt = 0.9; spread = 0.9; }
    rot = [s * spread, s * -0.2, -tilt];
    const en = new Node('ear'); en.pos = pos; en.rot = rot; head.add(en); rig.ears.push({ node: en, rest: rot.slice(), side: s });
    B.add(en, eg, mat({ color: [0.92, 0.92, 0.92], rough: 0.7, sss: 0.3, doubleSided: true, bump: 3, bumpScale: [30, 30], bumpStr: 0.2 }), 'ear');
    if (type === 'tuft' || P.earTuft) { const tg2 = geoXform(gCylinder(w * 0.08, 0.0005, h * 0.45, 6, false), m4.trs([0, h * 0.92, 0], [0, 0, -0.2])); B.add(en, tg2, mat({ color: lin(look.c2 || '#222'), rough: 0.8 }), 'tuft'); }
  }
  /* cheek pouches (hamsters) */
  if (P.cheeks >= 0.45) { rig.cheekPouches = []; for (const s of [1, -1]) { const cn = new Node('cheek'); cn.pos = [hx * 0.35, -hy * 0.25, s * hz * 0.75]; cn.scl = [0.05, 0.05, 0.05]; head.add(cn); B.furPart(cn, gEllipsoid(hz * 0.55, hy * 0.5, hz * 0.5, 14, 10), texH, P, [hy * 0.5, hz * 0.5, hz * 0.5], 0.8, { name: 'pouch' }); rig.cheekPouches.push(cn); } }
  /* whiskers */
  if (P.whiskers && Q.seg > 10) {
    const segs = []; const wl = P.whiskerL || P.headR * 1.6;
    for (const s of [1, -1]) for (let k = 0; k < 5; k++) {
      const a = [snoutTip[0] - sr * 0.45, snoutTip[1] - sr * (0.35 + k * 0.08), s * sr * 0.6];
      const b = [a[0] + wl * (0.1 + k * 0.05), a[1] - wl * (0.05 + k * 0.06) + wl * 0.12, s * (sr * 0.6 + wl * 0.9)];
      segs.push([a, b]);
    }
    B.add(head, gLines(segs), mat({ color: [0.85, 0.85, 0.8], unlit: true, transparent: true, opacity: 0.55, castShadow: false }), 'whiskers');
  }
  /* antlers */
  if (P.antlers) {
    const ag = []; const AL = P.headR * 3.2 * (P.antlerSize || 1);
    for (const s of [1, -1]) {
      const pts = []; for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push([hx * 0.05 - t * AL * 0.35 + Math.sin(t * 2.6) * AL * 0.25, hy * 0.75 + t * AL * 0.85, s * (hz * 0.4 + t * AL * 0.45 - t * t * AL * 0.2)]); }
      ag.push(gTube(pts, t => P.headR * 0.13 * (1 - t * 0.65), 7, true, 10));
      const tines = P.antlerTines || 3;
      for (let i = 1; i <= tines; i++) { const t = 0.22 + i * 0.6 / tines; const b = pts[Math.round(t * 10)]; const tp = [b, [b[0] + AL * 0.18, b[1] + AL * 0.28, b[2] + s * AL * 0.02]]; ag.push(gTube([tp[0], v3.lerp(tp[0], tp[1], 0.5), tp[1]], tt => P.headR * 0.08 * (1 - tt * 0.8), 6, true, 10)); }
    }
    B.add(head, geoMerge(ag), mat({ color: lin('#cdb894'), rough: 0.75, bump: 5, bumpScale: [6, 30], bumpStr: 0.5 }), 'antlers');
  }
  /* axolotl gills */
  if (P.gills) {
    const gc = lin(P.gillColor || '#e0607a');
    for (const s of [1, -1]) for (let k = 0; k < 3; k++) {
      const base = [-hx * 0.55, hy * (0.4 - k * 0.35), s * hz * 0.8];
      const dir = v3.norm([-0.7, 0.55 - k * 0.45, s * 0.5]); const GL = P.headR * 1.0;
      const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([base[0] + dir[0] * GL * t, base[1] + dir[1] * GL * t + Math.sin(t * 3) * GL * 0.08, base[2] + dir[2] * GL * t]); }
      const gg = geoColor(gTube(pts, t => P.headR * 0.09 * (1 - t * 0.6), 6, true, 1 / GL), [gc[0], gc[1], gc[2], 1]);
      const gn = B.furPart(head, gg, null, Object.assign({}, P, { hairless: false, scales: false, furLen: P.headR * 0.35, furDroop: 0.1, furThick: 0.3, furDens: 0.6 }), [GL * 0.5, P.headR * 0.09, P.headR * 0.09], 1, { name: 'gill' });
      gn.mat.color = gc; gn.mat.rough = 0.4; gn.mat.clear = 0.5; if (gn.children[0]) gn.children[0].mat.color = gc;
    }
  }
  /* beard spikes (bearded dragon) */
  if (P.spikes) {
    const sp = []; const sc = lin(look.c2 || '#7a5a30');
    for (let k = 0; k < 14; k++) { const a = -PI * 0.15 + k / 13 * PI * 1.3; const base = [hx * 0.2 + Math.cos(a) * 0 - hx * 0.1, -hy * 0.55 * Math.sin(a * 0.5 + 0.6), Math.cos(a) * hz * 0.85]; sp.push(geoXform(gCylinder(P.headR * 0.07, 0.0004, P.headR * 0.35, 5, false), m4.trs(base, [Math.cos(a) * 0.8, 0, PI * 0.6]))); }
    for (const s of [1, -1]) for (let k = 0; k < 10; k++) { const x = -L * 0.35 + k / 9 * L * 0.7; sp.push(geoXform(gCylinder(g * 0.06, 0.0004, g * 0.28, 5, false), m4.trs([x, -g * 0.05, s * g * W * 0.95], [s * -1.3, 0, 0]))); }
    const sm = mat({ color: sc, rough: 0.6 });
    B.add(head, geoMerge(sp.slice(0, 14)), sm, 'beard'); B.add(body, geoMerge(sp.slice(14)), sm, 'sideSpikes');
  }
  /* legs */
  const legDefs = [
    { front: true, x: L * 0.3 * P.legFx, s: 1 }, { front: true, x: L * 0.3 * P.legFx, s: -1 },
    { front: false, x: -L * 0.32, s: 1 }, { front: false, x: -L * 0.32, s: -1 }];
  const sprawl = P.sprawl || 0; // reptiles/axolotl
  for (const d of legDefs) {
    const hip = new Node('hip'); hip.pos = [d.x, hipY, d.s * g * W * (d.front ? 0.55 : 0.62) * (1 + sprawl * 0.6)]; body.add(hip);
    const a1 = (d.front ? -0.08 : 0.38) - pitch, a2 = d.front ? 0.12 : -0.7;
    const r = P.legR * (d.front ? P.frontLeg : P.rearLeg);
    const pawH = P.paw === 'hoof' ? r * 1.2 : r * 0.55;
    const tot = legLen * (d.front ? armLen : 1) - pawH * (P.paw === 'hoof' ? 0.6 : 0.9);
    let up = tot * 0.5, lo = tot * 0.5;
    const hgt = up * Math.cos(a1 + pitch) + lo * Math.cos(a1 + a2 + pitch); const k = tot / hgt; up *= k; lo *= k;
    const thigh = d.front ? r * 1.35 : r * 1.75;
    const ug = remapV(flipV(geoXform(gCapsule(r, thigh, up + thigh * 0.5, Math.max(8, seg * 0.6 | 0), 4), m4.trs([0, -up, 0]))), 0, 0.5);
    hip.rot = [d.s * -sprawl, 0, a1];
    B.furPart(hip, ug, texL, P, [up * 0.5, thigh, thigh], 1, { name: 'upperLeg' });
    const knee = new Node('knee'); knee.pos = [0, -up, 0]; knee.rot = [0, 0, a2]; hip.add(knee);
    const lr = r * 0.78;
    const lg = remapV(flipV(geoXform(gCapsule(lr * 0.85, r * 0.96, lo + lr * 0.5, Math.max(8, seg * 0.6 | 0), 4), m4.trs([0, -lo, 0]))), 0.5, 0.97);
    B.furPart(knee, lg, texL, P, [lo * 0.5, lr, lr], d.front ? 0.9 : 0.9, { name: 'lowerLeg' });
    const foot = new Node('foot'); foot.pos = [0, -lo, 0]; foot.rot = [0, 0, -(a1 + a2 + pitch)]; knee.add(foot);
    if (P.paw === 'hoof') {
      B.add(foot, gCylinder(lr * 0.95, lr * 0.8, pawH * 1.1, 10), mat({ color: lin(P.hoof), rough: 0.45 }), 'hoof');
      foot.children[foot.children.length - 1].pos = [0, -pawH * 0.6, 0];
    } else {
      const pw = geoXform(gEllipsoid(r * 1.15 * (P.pawScale || 1), pawH, r * 0.95 * (P.pawScale || 1), 12, 8), m4.trs([r * 0.35, -pawH * 0.15, 0]));
      if (P.pawColor) B.add(foot, pw, mat({ color: lin(P.pawColor), rough: 0.6, sss: 0.3, bump: 3, bumpScale: [40, 40], bumpStr: 0.2 }), 'paw');
      else { remapV(pw, 0.9, 1.0); B.furPart(foot, pw, texL, P, [pawH * 10, r, r], 0.5, { name: 'paw' }); }
      if (P.paw === 'claw' || P.paw === 'webbed') {
        const toes = []; for (let t = 0; t < 4; t++) { const a = -0.6 + t * 0.4; toes.push(geoXform(gCapsule(r * 0.18, r * 0.12, r * 1.3, 6, 2), m4.trs([r * 0.6, -pawH * 0.6, 0], [a, 0, -PI / 2 + 0.15]))); }
        B.add(foot, geoMerge(toes), mat({ color: lin(P.pawColor || look.c1), rough: 0.55, clear: P.wet ? 0.6 : 0 }), 'toes');
      }
    }
    rig.legs.push({ hip, knee, foot, front: d.front, side: d.s, a1, a2, up, lo });
  }
  /* tail */
  const tt = P.tail;
  if (tt !== 'none') {
    let n = P.tailN; let len = P.tailLen; if (tt === 'stub') { n = 2; len = Math.min(len, P.L * 0.12); }
    const segL = len / n; let parent = body; const base = [-L * 0.47, g * 0.25 + -P.slope * g * 0.7, 0];
    const restFor = i => {
      switch (tt) {
        case 'long': return [0, 0, i === 0 ? 0.95 : -0.2];
        case 'bushy': return [0, 0, i === 0 ? -0.6 : -0.33];
        case 'curl': return [0, 0, i === 0 ? -0.9 : -0.55];
        case 'stub': return [0, 0, -0.3];
        case 'bare': return [0, 0, i === 0 ? 0.35 : -0.03];
        case 'prehensile': return [0, 0, i === 0 ? 0.5 : i > n - 3 ? 0.4 : -0.02];
        case 'whip': return [0, 0, i === 0 ? 1.15 : -0.12];
        case 'feather': return [0, 0, i === 0 ? 0.65 : -0.1];
        case 'otter': return [0, 0, i === 0 ? 0.55 : -0.06];
        case 'fluffy': return [0, 0, i === 0 ? 0.55 : -0.05];
        case 'thick': case 'fin': return [0, 0, i === 0 ? 0.12 : 0.0];
        case 'flat': return [0, 0, i === 0 ? 0.2 : 0];
        default: return [0, 0, 0.3];
      }
    };
    const furMul = tt === 'bushy' ? 3.5 : tt === 'fluffy' ? 2.6 : tt === 'feather' ? 2.2 : tt === 'bare' || tt === 'prehensile' || tt === 'thick' || tt === 'fin' ? 0 : P.tailFur;
    const bareP = Object.assign({}, P, { hairless: furMul === 0, scales: P.scales });
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const taper = tt === 'thick' || tt === 'fin' || tt === 'bare' || tt === 'prehensile' || tt === 'whip' ? 0.92 : tt === 'otter' ? 0.75 : 0.45;
      const r0 = P.tailR * (1 - t0 * taper), r1 = P.tailR * (1 - t1 * taper);
      const pv = new Node('tail' + i); pv.pos = i === 0 ? base : [-segL, 0, 0]; pv.rot = restFor(i); parent.add(pv);
      const smooth = furMul === 0;
      let sgm = smooth ? geoXform(i === n - 1 ? gCapsule(r0, r1, segL * 1.06, Math.max(8, seg * 0.5 | 0), 3) : gCylinder(r0, r1, segL * 1.12, Math.max(8, seg * 0.5 | 0), false), m4.trs([0, 0, 0], [0, 0, PI / 2]))
        : geoXform(gCapsule(r0, r1, segL + r0, Math.max(8, seg * 0.5 | 0), 3), m4.trs([0, 0, 0], [0, 0, PI / 2]));
      if (smooth) sgm.c = sgm.c.map(() => 1);
      if (tt === 'fin') sgm = geoXform(sgm, m4.trs([0, 0, 0], [0, 0, 0], [1, 2.4, 0.35]));
      if (tt === 'flat') sgm = geoXform(sgm, m4.trs([0, 0, 0], [0, 0, 0], [1, 0.45, 1.6]));
      let tint = [1, 1, 1];
      if (P.ringTail && i % 2 === 1) tint = [0.25, 0.22, 0.2];
      if (P.tailTip && i >= n - (P.tailTipN || 1)) tint = hexRgb(P.tailTip).map(c => c / Math.max(0.1, Math.max(...hexRgb(look.c1))));
      geoColor(sgm, [tint[0], tint[1], tint[2], 1]);
      let node;
      if (furMul === 0) node = B.furPart(pv, sgm, P.tailSkin ? null : texTail, bareP, [segL, r0, r0], 0, { name: 'tailseg', su: 16, sv: 8 });
      else node = B.furPart(pv, sgm, texTail, P, [segL * 0.5, r0, r0], furMul * (1 + t0 * 0.3), { name: 'tailseg', droop: furMul > 2 ? 0.12 : P.furDroop * 0.6 });
      if (P.tailSkin && furMul === 0) { node.mat.color = lin(P.tailSkin); node.mat.bump = 1; node.mat.bumpScale = [14, 6]; node.mat.bumpStr = 0.5; }
      rig.tail.push({ node: pv, rest: pv.rot.slice() });
      parent = pv;
    }
  }
  rig.dims = { length: L + P.headR * 2 + P.snoutL, height: bodyY + g + P.neckL * 0.8 + P.headR, radius: Math.max(L * 0.7, bodyY) };
  rig.center = [0, bodyY * 0.8 + g * 0.3, 0];
  return finish(B, rig);
}
function finish(B, rig) {
  rig.builder = B; rig.mats = B.mats; rig.shells = B.shellNodes;
  rig.dispose = () => B.dispose();
  return rig;
}

/* ---------------- BIRD ---------------- */
function buildBird(R, Q, spec, look) {
  const B = new Builder(R, Q); const P = Object.assign({ bl: 0.12, bg: 0.035, hr: 0.024, beak: 'hook', beakL: 0.02, wingL: 0.11, tailL: 0.09, tailW: 0.025, legH: 0.022, crest: 0, eye: '#111111', beakColor: '#2a2a2a', legColor: '#8a8a8a', ring: null, cere: null, furLen: 0.004, owl: false }, spec.base || {}, look.params || {});
  const S = look.scale || 1; for (const k of ['bl', 'bg', 'hr', 'beakL', 'wingL', 'tailL', 'tailW', 'legH']) P[k] *= S; P.furLen *= Math.sqrt(S);
  const seg = QUALITY_SEG(Q); const root = new Node('pet'); const rig = { kind: 'bird', root, eyes: [], wings: [], P };
  const tb = B.tex(TX.bird('body', look, Q.tex)), th = B.tex(TX.bird('head', look, Q.tex)), tw = B.tex(TX.bird('wing', look, Q.tex)), tt = B.tex(TX.bird('tail', look, Q.tex));
  const FP = { furLen: P.furLen, furThick: 0.5, furDroop: 0.2, furCurl: 0, furRoot: 0.6, furDens: 0.7 };
  const legRoot = new Node('legs'); root.add(legRoot);
  const body = new Node('body'); body.pos = [0, P.legH + P.bg * 0.75, 0]; root.add(body); rig.body = body; rig.bodyY = body.pos[1];
  const bg = geoDeform(gEllipsoidX(1, 1, 1, seg * 1.3 | 0, seg), p => { const t = p[0]; const prof = 1 + 0.12 * gauss((t - 0.3) / 0.4) - 0.25 * smoothstep(-0.2, -1, t); return [p[0] * P.bl / 2, p[1] * P.bg * prof + (p[1] < 0 ? 0.1 * P.bg * gauss(t / 0.5) : 0), p[2] * P.bg * 0.92 * prof]; });
  B.furPart(body, bg, tb, Object.assign({}, P, FP), [P.bl / 2, P.bg, P.bg], 1, { name: 'bbody' });
  /* head */
  const hp = new Node('headPivot'); hp.pos = [P.bl * 0.42, P.bg * 0.55, 0]; body.add(hp); rig.headPivot = hp;
  const head = new Node('head'); head.pos = [P.hr * 0.45, P.hr * 0.55, 0]; hp.add(head); rig.head = head;
  const hg = geoDeform(gEllipsoid(1, 1, 1, seg, seg * 0.8 | 0), p => [p[0] * P.hr * (P.owl ? 0.85 : 1.08), p[1] * P.hr * (p[1] < 0 ? 0.9 : 1), p[2] * P.hr * (P.owl ? 1.05 : 0.95)]);
  B.furPart(head, hg, th, Object.assign({}, P, FP), [P.hr, P.hr, P.hr], 0.8, { name: 'bhead' });
  if (P.owl) { const fd = geoXform(gEllipsoidX(P.hr * 0.25, P.hr * 0.95, P.hr * 1.0, seg, seg * 0.7 | 0), m4.trs([P.hr * 0.7, 0, 0])); B.add(head, fd, mat({ color: lin(look.face || '#f3e6d0'), rough: 0.9, bump: 2, bumpScale: [30, 12], bumpStr: 0.4 }), 'facedisk'); }
  /* beak */
  const bc = lin(P.beakColor); const bL = P.beakL; const bm = mat({ color: bc, rough: 0.35, clear: 0.4 });
  const bx = P.hr * (P.owl ? 0.85 : 0.92), by = -P.hr * 0.05;
  if (P.beak === 'hook') {
    const pts = []; for (let k = 0; k <= 10; k++) { const t = k / 10; const a = t * 2.2; pts.push([bx + Math.sin(a) * bL * 0.55, by + bL * 0.25 + Math.cos(a) * bL * 0.55 - bL * 0.55, 0]); }
    B.add(head, geoXform(gTube(pts, t => bL * 0.42 * Math.pow(1 - t, 0.8) + 0.0008, 10, true), m4.trs([0, 0, 0], [0, 0, 0], [1, 1, 0.85])), bm, 'beak');
    B.add(head, geoXform(gEllipsoidX(bL * 0.35, bL * 0.22, bL * 0.3, 10, 8), m4.trs([bx + bL * 0.15, by - bL * 0.32, 0])), bm, 'lowerBeak');
  } else {
    const len = P.beak === 'thin' ? bL * 1.3 : P.beak === 'crow' ? bL * 1.4 : bL; const rad = P.beak === 'thin' ? bL * 0.16 : bL * 0.38;
    B.add(head, geoXform(gCylinder(rad, 0.0005, len, 12, true), m4.trs([bx - rad * 0.3, by, 0], [0, 0, -PI / 2 + (P.beak === 'crow' ? 0.12 : 0.05)])), bm, 'beak');
  }
  if (P.cere) B.add(head, geoXform(gEllipsoid(P.hr * 0.2, P.hr * 0.12, P.hr * 0.25, 10, 8), m4.trs([bx - P.hr * 0.05, by + bL * 0.32, 0])), mat({ color: lin(P.cere), rough: 0.5 }), 'cere');
  /* eyes */
  for (const s of [1, -1]) {
    const ea = P.owl ? 0.35 : 1.15; const d = v3.norm([Math.cos(ea), 0.2, s * Math.sin(ea)]);
    const er = P.hr * (P.owl ? 0.32 : 0.2);
    rig.eyes.push(makeEye(B, head, [d[0] * P.hr * 0.82, P.hr * 0.18, d[2] * P.hr * 0.8], d, er, { eyeColor: P.eye, pupil: 'round', sclera: '#0a0a0a', irisR: P.owl ? 0.8 : 0.9 }, P.ring || '#111111'));
  }
  if (P.facePatch) for (const s of [1, -1]) B.add(head, geoXform(gEllipsoid(P.hr * 0.12, P.hr * 0.45, P.hr * 0.45, 12, 8), m4.trs([P.hr * 0.55, -P.hr * 0.05, s * P.hr * 0.72], [0, s * 0.9, 0])), mat({ color: lin(P.facePatch), rough: 0.7 }), 'face');
  /* crest */
  if (P.crest > 0) {
    const cg = []; const cl = P.hr * 2.2 * P.crest;
    for (let k = 0; k < 7; k++) { const z = (k - 3) / 3 * P.hr * 0.3; const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([P.hr * 0.3 - t * cl * 0.55 - k % 2 * 0.002, P.hr * 0.85 + t * cl * 0.8 - t * t * cl * 0.25, z * (1 + t)]); } cg.push(gTube(pts, t => P.hr * 0.09 * (1 - t * 0.8) * (k === 3 ? 1.2 : 1), 6, true)); }
    B.add(head, geoMerge(cg), mat({ color: lin(look.crest || look.head || look.body), rough: 0.7, sss: 0.3 }), 'crest');
  }
  /* wings */
  for (const s of [1, -1]) {
    const wp = new Node('wing'); wp.pos = [P.bl * 0.3, P.bg * 0.4, s * P.bg * 0.72]; body.add(wp);
    const wl = P.wingL; const wgg = geoDeform(gEllipsoidX(1, 1, 1, seg, seg * 0.6 | 0), p => { const t = (1 - p[0]) / 2; const taper = 1 - t * 0.75; return [-t * wl, p[1] * P.bg * 0.7 * taper + (t > 0.6 ? 0 : 0), p[2] * P.bg * 0.16 * taper]; });
    const wn = B.furPart(wp, wgg, tw, Object.assign({}, P, FP, { furLen: P.furLen * 0.5 }), [wl * 0.5, P.bg * 0.6, P.bg * 0.15], 0.6, { name: 'wingmesh' });
    wn.mat.bump = 2; wn.mat.bumpScale = [6, 22]; wn.mat.bumpStr = 0.6;
    const rest = [s * -0.05, s * -0.08, -0.12]; wp.rot = rest.slice();
    rig.wings.push({ node: wp, side: s, rest });
  }
  /* tail */
  const tp = new Node('tail'); tp.pos = [-P.bl * 0.45, P.bg * 0.05, 0]; tp.rot = [0, 0, 0.12]; body.add(tp); rig.tailNode = tp; rig.tailRest = tp.rot.slice();
  const tg = geoDeform(gEllipsoidX(1, 1, 1, seg, seg * 0.6 | 0), p => { const t = (1 - p[0]) / 2; const wdt = lerp(0.35, 1, Math.pow(t, P.tailFan || 0.5)); return [-t * P.tailL, p[1] * P.bg * 0.2 * (1 - t * 0.6), p[2] * P.tailW * wdt]; });
  const tn = B.add(tp, tg, mat({ map: tt, rough: 0.75, bump: 2, bumpScale: [8, 14], bumpStr: 0.5, doubleSided: true }), 'tailmesh');
  /* legs */
  rig.legs = [];
  for (const s of [1, -1]) {
    const lp = new Node('leg'); lp.pos = [0.0, P.legH, s * P.bg * 0.38]; legRoot.add(lp);
    const lc = mat({ color: lin(P.legColor), rough: 0.55, bump: 1, bumpScale: [6, 20], bumpStr: 0.4 });
    B.add(lp, geoXform(gCylinder(P.bg * 0.07, P.bg * 0.08, P.legH, 8, false), m4.trs([0, -P.legH, 0])), lc, 'tarsus');
    const toes = []; const zyg = P.beak === 'hook' || P.owl;
    const dirs = zyg ? [0.35, -0.35, PI - 0.35, PI + 0.35] : [0.5, 0, -0.5, PI];
    for (const a of dirs) toes.push(geoXform(gCapsule(P.bg * 0.045, P.bg * 0.035, P.bg * 0.55, 6, 2), m4.trs([0, -P.legH + P.bg * 0.03, 0], [0, -a, -PI / 2 + 0.2])));
    B.add(lp, geoMerge(toes), lc, 'toes');
    rig.legs.push(lp);
  }
  rig.dims = { length: P.bl + P.tailL + P.hr, height: P.legH + P.bg * 2 + P.hr * 2, radius: (P.bl + P.tailL) * 0.6 };
  rig.center = [0, rig.bodyY, 0];
  return finish(B, rig);
}

/* ---------------- FISH ---------------- */
function buildFish(R, Q, spec, look) {
  const B = new Builder(R, Q);
  const P = Object.assign({ fl: 0.06, fh: 0.4, fw: 0.3, shape: 'fusiform', caudal: 'fork', dorsal: 'normal', finScale: 1, eye: '#d8b040', mouth: 0.6 }, spec.base || {}, look.params || {});
  const S = look.scale || 1; P.fl *= S;
  const seg = QUALITY_SEG(Q); const root = new Node('pet'); const rig = { kind: 'fish', root, eyes: [], P };
  const body = new Node('body'); root.add(body); rig.body = body;
  const L = P.fl, H = P.fl * P.fh, Wd = P.fl * P.fw;
  const hp = t => { // t: -1 tail .. 1 head
    let h; switch (P.shape) {
      case 'deep': h = Math.pow(Math.max(0, 1 - Math.pow(t * 0.95, 2)), 0.45) * lerp(0.25, 1, smoothstep(-1, -0.3, t)); break;
      case 'round': h = Math.pow(Math.max(0, 1 - t * t), 0.55) * lerp(0.35, 1, smoothstep(-1, -0.4, t)); break;
      case 'long': h = Math.pow(Math.max(0, 1 - t * t), 0.3) * lerp(0.4, 1, smoothstep(-1, 0, t)); break;
      default: h = Math.pow(Math.max(0, 1 - t * t), 0.5) * lerp(0.22, 1, smoothstep(-1, -0.15, t));
    }
    return h;
  };
  const bg = geoDeform(gEllipsoidX(1, 1, 1, seg * 1.5 | 0, seg), p => { const t = p[0]; const h = hp(t) / Math.max(1e-3, Math.sqrt(Math.max(1e-4, 1 - t * t))); return [p[0] * L / 2, p[1] * H / 2 * h * (p[1] < 0 ? 0.92 : 1), p[2] * Wd / 2 * h * (1 - 0.1 * Math.max(0, -t))]; });
  const ftex = B.tex(TX.fishBody(look, Q.tex));
  const wave = [L * 0.07 * (P.shape === 'long' ? 1.3 : 1), TAU / L * 0.8, 0, L / 2];
  const bm = mat({ map: ftex, rough: 0.28, clear: 0.7, metal: look.pattern === 'metallic' || P.metallic ? 0.35 : 0.08, bump: 1, bumpScale: [46, 26], bumpStr: 0.12, wave, sss: 0.15 });
  B.add(body, bg, bm, 'fishbody'); rig.bodyMat = bm;
  /* eyes */
  for (const s of [1, -1]) { const d = v3.norm([0.45, 0.12, s * 0.9]); const er = H * (P.eyeR || 0.17); rig.eyes.push(makeEye(B, body, [L * 0.33, H * 0.1, s * Wd * 0.33 * hp(0.66) * 1.0], d, er, { eyeColor: P.eye, pupil: 'round', sclera: '#c9b890', irisR: 0.85 }, null)); }
  B.add(body, geoXform(gEllipsoidX(L * 0.03, H * 0.07, Wd * 0.18, 10, 8), m4.trs([L * 0.49, -H * 0.05, 0])), mat({ color: lin('#4a2a2a'), rough: 0.4, wave }), 'mouth');
  /* fins */
  const fins = []; const fsc = P.finScale;
  const fanUV = (g, base, maxR) => setUV(g, p => [clamp(Math.atan2(p[1] - base[1], p[0] - base[0]) / PI * 0.5 + 0.5, 0, 1), clamp(Math.hypot(p[0] - base[0], p[1] - base[1], p[2] - (base[2] || 0)) / maxR, 0, 1)]);
  { // caudal
    const x0 = -L * 0.46; const a = L * 0.32 * fsc; let pts;
    if (P.caudal === 'fork') pts = [[x0, H * 0.06], [x0 - a, H * 0.5 * fsc], [x0 - a * 0.85, H * 0.32], [x0 - a * 0.55, 0], [x0 - a * 0.85, -H * 0.32], [x0 - a, -H * 0.5 * fsc], [x0, -H * 0.06]];
    else if (P.caudal === 'veil' || P.caudal === 'betta') { pts = []; for (let k = 0; k <= 14; k++) { const t = k / 14; const ang = lerp(1.25, -1.35, t); const rr = a * (P.caudal === 'betta' ? 1.9 : 1.6) * (0.85 + 0.15 * Math.sin(t * 9)); pts.push([x0 - Math.cos(ang) * rr, Math.sin(ang) * rr * 0.9 - (P.caudal === 'veil' ? a * 0.35 * t : 0)]); } pts.unshift([x0, H * 0.08]); pts.push([x0, -H * 0.08]); }
    else if (P.caudal === 'lyre') pts = [[x0, H * 0.06], [x0 - a * 1.4, H * 0.75], [x0 - a * 0.6, H * 0.2], [x0 - a * 0.5, 0], [x0 - a * 0.6, -H * 0.2], [x0 - a * 1.4, -H * 0.75], [x0, -H * 0.06]];
    else { pts = []; for (let k = 0; k <= 10; k++) { const ang = lerp(1.1, -1.1, k / 10); pts.push([x0 - Math.cos(ang) * a, Math.sin(ang) * a * 0.9]); } pts.unshift([x0, H * 0.06]); pts.push([x0, -H * 0.06]); }
    const g = gFan(pts, [x0 + L * 0.02, 0]); fanUV(g, [x0, 0], a * 1.9); fins.push(g);
    if (P.twin) { const g2 = geoXform(gFan(pts, [x0 + L * 0.02, 0]), m4.trs([0, 0, 0], [0.5, 0, 0])); fanUV(g2, [x0, 0], a * 1.9); const g3 = geoXform(gFan(pts, [x0 + L * 0.02, 0]), m4.trs([0, 0, 0], [-0.5, 0, 0])); fanUV(g3, [x0, 0], a * 1.9); fins.push(g2, g3); }
  }
  { // dorsal
    let pts; const top = H * 0.46;
    if (P.dorsal === 'tall') pts = [[L * 0.12, top * 0.9], [-L * 0.25, top + H * 1.1 * fsc], [-L * 0.3, top * 0.6]];
    else if (P.dorsal === 'long') pts = [[L * 0.15, top], [L * 0.05, top + H * 0.5 * fsc], [-L * 0.35, top + H * 0.75 * fsc], [-L * 0.45, top * 0.3]];
    else if (P.dorsal === 'sail') pts = [[L * 0.3, top * 0.9], [L * 0.1, top + H * 0.45], [-L * 0.3, top + H * 0.4], [-L * 0.4, top * 0.3]];
    else if (P.dorsal === 'none') pts = null;
    else pts = [[L * 0.08, top * 0.95], [-L * 0.05, top + H * 0.4 * fsc], [-L * 0.22, top + H * 0.25 * fsc], [-L * 0.25, top * 0.7]];
    if (pts) { const base = [pts[0][0] * 0.5 + pts[pts.length - 1][0] * 0.5, top * 0.7]; const all = [[pts[0][0], top * 0.6], ...pts, [pts[pts.length - 1][0], top * 0.2]]; const g = gFan(all, base); fanUV(g, base, H * 1.3 * fsc); fins.push(g); }
  }
  { // anal fin
    const bot = -H * 0.42; const pts = P.dorsal === 'tall' ? [[-L * 0.05, bot], [-L * 0.25, bot - H * 1.0 * fsc], [-L * 0.32, bot * 0.6]] : [[-L * 0.05, bot], [-L * 0.2, bot - H * 0.32 * fsc * (P.caudal === 'betta' ? 2.2 : 1)], [-L * 0.36, bot - H * 0.2 * fsc * (P.caudal === 'betta' ? 2.2 : 1)], [-L * 0.38, bot * 0.5]];
    const base = [-L * 0.2, bot * 0.7]; const g = gFan([[-L * 0.05, bot * 0.6], ...pts], base); fanUV(g, base, H * 0.9 * fsc); fins.push(g);
  }
  for (const s of [1, -1]) { // pectoral + pelvic
    const pl = L * 0.13 * (P.pecScale || 1); const pts = []; for (let k = 0; k <= 8; k++) { const ang = lerp(0.5, -0.9, k / 8); pts.push([-Math.cos(ang) * pl, Math.sin(ang) * pl * 0.6]); } pts.unshift([0, 0.002]);
    const g = gFan(pts, [0, 0]); fanUV(g, [0, 0], pl); geoXform(g, m4.trs([L * 0.22, -H * 0.12, s * Wd * 0.36], [s * 1.0, s * 0.5, 0])); fins.push(g);
    const g2 = gFan(pts.map(p => [p[0] * 0.8, p[1] * 0.8]), [0, 0]); fanUV(g2, [0, 0], pl); geoXform(g2, m4.trs([L * 0.05, -H * 0.38, s * Wd * 0.12], [s * 0.4, 0, -0.5])); fins.push(g2);
  }
  const fm = mat({ map: B.tex(TX.fin(look, Math.min(256, Q.tex))), rough: 0.35, sss: 0.5, transparent: true, doubleSided: true, castShadow: false, wave, opacity: 1, clear: 0.3 });
  B.add(body, geoMerge(fins), fm, 'fins'); rig.finMat = fm;
  rig.dims = { length: L * 1.4, height: H * 1.6, radius: L * 0.8 }; rig.center = [0, 0, 0];
  return finish(B, rig);
}

/* ---------------- SNAKE (dynamic tube) ---------------- */
function buildSnake(R, Q, spec, look) {
  const B = new Builder(R, Q);
  const P = Object.assign({ len: 1.2, r: 0.025, headL: 0.05, eye: '#c08a30', pupil: 'round' }, spec.base || {}, look.params || {});
  const S = look.scale || 1; P.len *= S; P.r *= S; P.headL *= S;
  const root = new Node('pet'); const rig = { kind: 'snake', root, eyes: [], P };
  rig.N = Math.max(36, Math.min(140, Q.seg * 2.6 | 0)); rig.radial = Math.max(8, Q.seg * 0.45 | 0);
  const tex = B.tex(TX.snake(look, Q.tex));
  const vScale = 1 / (P.r * 14);
  rig.bodyMat = mat({ map: tex, rough: 0.32, clear: 0.55, bump: 1, bumpScale: [18, 30], bumpStr: 0.65, sss: 0.08, metal: P.iridescent ? 0.2 : 0 });
  rig.vScale = vScale;
  rig.radiusFn = (t, bulge = -1) => { let r = P.r * (0.6 + 0.4 * smoothstep(0, 0.12, t)) * (1 - smoothstep(0.55, 1.0, t) * 0.93); if (bulge >= 0) r *= 1 + 0.6 * gauss((t - bulge) / 0.04); return r; };
  // initial coiled path
  rig.path = [];
  const step = P.len / (rig.N - 1);
  let ang = 0, rad = P.r * 3.5, y = P.r;
  for (let k = 0; k < rig.N; k++) { rig.path.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]); ang -= step / rad; rad += P.r * 0.25 * step / (rad); }
  rig.geo = gTube(rig.path, (t) => rig.radiusFn(t), rig.radial, true, vScale);
  rig.coilR = Math.max(...rig.path.map(p => Math.hypot(p[0], p[2]))) + P.r;
  rig.mesh = B.mesh(rig.geo, true);
  const bodyNode = new Node('snakebody', rig.mesh, rig.bodyMat); root.add(bodyNode); B.mats.push(rig.bodyMat); rig.bodyNode = bodyNode;
  /* head */
  const head = new Node('head'); root.add(head); rig.head = head;
  const hl = P.headL, hw = P.r * 1.05;
  const hg = geoDeform(gEllipsoidX(1, 1, 1, Q.seg, Q.seg * 0.7 | 0), p => { const t = p[0]; const w = lerp(1.05, 0.55, smoothstep(-0.6, 1, t)); return [p[0] * hl / 2, p[1] * hw * 0.62 * (p[1] > 0 ? 0.85 : 0.7) * lerp(1, 0.75, smoothstep(0, 1, t)), p[2] * hw * w]; });
  setUV(hg, p => [Math.atan2(p[2], p[1]) / TAU + 0.5, (hl / 2 - p[0]) * vScale]);
  B.add(head, geoXform(hg, m4.trs([hl * 0.45, 0, 0])), rig.bodyMat, 'snakehead');
  for (const s of [1, -1]) { const d = v3.norm([0.55, 0.35, s * 0.8]); rig.eyes.push(makeEye(B, head, [hl * 0.62, hw * 0.25, s * hw * 0.62], d, hw * 0.24, { eyeColor: P.eye, pupil: P.pupil, sclera: '#101010', irisR: 0.9 }, null)); }
  const tongue = new Node('tongue'); tongue.pos = [hl * 0.92, -hw * 0.1, 0]; head.add(tongue); rig.tongue = tongue;
  const tgs = [gTube([[0, 0, 0], [hl * 0.5, 0, 0], [hl * 0.8, 0, 0]], hw * 0.04, 5, true)];
  for (const s of [1, -1]) tgs.push(gTube([[hl * 0.78, 0, 0], [hl * 1.05, -hw * 0.05, s * hw * 0.12]], hw * 0.03, 4, true));
  B.add(tongue, geoMerge(tgs), mat({ color: lin('#c0203a'), rough: 0.3, clear: 0.6 }), 'tongueMesh'); tongue.scl = [0.01, 1, 1];
  rig.dims = { length: rig.coilR * 2, height: P.r * 3, radius: rig.coilR }; rig.center = [0, P.r, 0];
  rig.rebuild = (bulge = -1) => {
    const g = gTube(rig.path, t => rig.radiusFn(t, bulge), rig.radial, true, vScale);
    R.updateMesh(rig.mesh, g); rig.geo = g;
  };
  return finish(B, rig);
}

function buildAnimal(R, Q, spec, look) {
  switch (spec.kind) {
    case 'bird': return buildBird(R, Q, spec, look);
    case 'fish': return buildFish(R, Q, spec, look);
    case 'snake': return buildSnake(R, Q, spec, look);
    default: return buildQuad(R, Q, spec, look);
  }
}
/* accessories */
function addCollar(R, rig, color, B) {
  if (rig.kind !== 'quad') return null;
  const P = rig.P; const g = gTorus(P.neckR * 1.18 * (P.width || 1), P.neckR * 0.16, 28, 8);
  const d = rig.neckDir; const rot = eulerFromDir(d);
  const n = new Node('collar', rig.builder.mesh(geoXform(g, m4.trs([0, 0, 0], [0, 0, PI / 2]))), mat({ color: lin(color), rough: 0.4, clear: 0.3 }));
  n.pos = rig.neckMid; n.rot = rot; n.scl = [1, 1, P.width * 1.05]; rig.body.add(n); rig.mats.push(n.mat);
  const tag = new Node('tag', rig.builder.mesh(gCylinder(P.neckR * 0.25, P.neckR * 0.25, P.neckR * 0.05, 14)), mat({ color: lin('#e0c060'), metal: 1, rough: 0.25 }));
  tag.pos = [P.neckR * 1.2, -P.neckR * 0.4, 0]; tag.rot = [PI / 2, 0, PI / 2]; n.add(tag); rig.mats.push(tag.mat);
  return n;
}
