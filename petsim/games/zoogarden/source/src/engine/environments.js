'use strict';
/* ===== Habitats / scenes ===== */
class EnvBuilder extends Builder {
  constructor(R, Q) { super(R, Q); this.root = new Node('env'); this.anim = []; }
  box(parent, w, h, d, m, pos, rot, r = 0.01) { const n = this.add(parent, gRoundBox(w, h, d, r, 2, 1), m); n.pos = pos; if (rot) n.rot = rot; return n; }
  bowl(parent, r, color, pos, foodColor = '#8a5a2a') {
    const n = new Node('bowl'); n.pos = pos; parent.add(n);
    const h = r * 0.45, t = r * 0.08;
    this.add(n, gLathe([[0, 0], [r * 0.8, 0], [r * 0.8, 0], [r, h], [r, h], [r - t, h], [r - t, h], [r * 0.75 - t, t], [r * 0.75 - t, t], [0, t]], 32), mat({ color: lin(color), rough: 0.25, clear: 0.6, metal: color === '#c0c4c8' ? 0.9 : 0 }));
    const fill = this.add(n, gCylinder(r * 0.82, r * 0.92, h * 0.75, 24), mat({ color: lin(foodColor), rough: 0.8, bump: 3, bumpScale: [60, 60], bumpStr: 0.6 }));
    fill.pos = [0, t * 0.5, 0]; n.fill = fill; n.fillMax = 1; n.setFill = a => { fill.visible = a > 0.02; fill.scl = [1, Math.max(0.02, a), 1]; };
    return n;
  }
  waterBowl(parent, r, pos) {
    const n = this.bowl(parent, r, '#c0c4c8', pos);
    n.fill.mat.color = lin('#6aa6c8'); n.fill.mat.rough = 0.05; n.fill.mat.clear = 1; n.fill.mat.bump = 0; n.fill.mat.opacity = 0.8; n.fill.mat.transparent = true; n.fill.mat.order = 1;
    return n;
  }
  plant(parent, pos, s = 1) {
    const n = new Node('plant'); n.pos = pos; parent.add(n); n.occR = 0.42 * s; n.occH = 0.75 * s;
    this.add(n, gLathe([[0, 0], [0.12 * s, 0], [0.12 * s, 0], [0.16 * s, 0.28 * s], [0.16 * s, 0.28 * s], [0, 0.28 * s]], 24), mat({ color: lin('#b4583a'), rough: 0.7, bump: 3, bumpScale: [30, 30], bumpStr: 0.3 }));
    const lv = []; const rnd = mulberry(Math.floor(pos[0] * 100 + pos[2] * 7));
    for (let k = 0; k < 14; k++) { const a = rnd() * TAU, tilt = 0.4 + rnd() * 0.7, len = (0.35 + rnd() * 0.3) * s;
      const g = geoDeform(gEllipsoid(1, 1, 1, 10, 8), p => [p[0] * 0.05 * s, (p[1] + 1) * len * 0.5, p[2] * 0.012 * s]);
      lv.push(geoXform(g, m4.trs([0, 0.26 * s, 0], [0, a, tilt]))); }
    this.add(n, geoMerge(lv), mat({ color: lin('#3f7a35'), rough: 0.55, sss: 0.4, doubleSided: true }));
    return n;
  }
  tree(parent, pos, s = 1, seed = 1) {
    const n = new Node('tree'); n.pos = pos; parent.add(n); const rnd = mulberry(seed);
    const pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push([Math.sin(t * 3 + seed) * 0.15 * s, t * 3.2 * s, Math.cos(t * 2 + seed) * 0.12 * s]); }
    const bt = this.tex(TX.bark(Math.min(512, this.Q.tex)));
    this.add(n, gTube(pts, t => 0.22 * s * (1 - t * 0.6) + (t < 0.08 ? 0.12 * s * (0.08 - t) * 10 : 0), 14, true, 1.5), mat({ map: bt, mapRep: [2, 1], rough: 0.9, bump: 4, bumpStr: 1.2 }));
    const lt = this.tex(TX.leaves(Math.min(256, this.Q.tex)));
    const fol = [];
    for (let k = 0; k < 7; k++) { const a = rnd() * TAU, r = rnd() * 1.1 * s; const c = [Math.cos(a) * r, (2.8 + rnd() * 1.4) * s, Math.sin(a) * r]; const rr = (0.9 + rnd() * 0.6) * s; fol.push(geoXform(gRock(rr, seed * 10 + k, 14), m4.trs(c, [0, rnd() * 3, 0], [1, 1.1, 1]))); }
    const fg = geoMerge(fol);
    const P = { furLen: 0.25 * s, furThick: 0.5, furDroop: 0.3, furRoot: 0.35, furDens: 0.15, furCurl: 0.3 };
    const fn = this.furPart(n, fg, lt, P, [1.2 * s, 1.2 * s, 1.2 * s], 1, { name: 'foliage' });
    fn.mat.color = [0.6, 0.75, 0.55]; fn.mat.sss = 0.4;
    for (const c of fn.children) { c.mat.fur.density = [26, 13]; c.mat.fur.shells = Math.min(12, c.mat.fur.shells); c.mat.sss = 0.5; }
    return n;
  }
  grass(parent, area, count, h = 0.18, exclude = null, color = '#5c8c32') {
    count = Math.floor(count); if (count <= 0) return null;
    const data = new Float32Array(count * 4); const rnd = mulberry(42); let k = 0;
    for (let i = 0; i < count; i++) {
      let x, z, tries = 0; do { x = (rnd() - 0.5) * area[0]; z = (rnd() - 0.5) * area[1]; tries++; } while (exclude && exclude(x, z) && tries < 6);
      if (exclude && exclude(x, z)) continue;
      data[k * 4] = x; data[k * 4 + 1] = z; data[k * 4 + 2] = rnd() * TAU; data[k * 4 + 3] = h * (0.5 + rnd() * 0.9); k++;
    }
    const m = this.mesh(gBlade(0.035 * h / 0.18, 4));
    this.R.setInstances(m, data, k);
    const n = new Node('grass', m, mat({ color: lin(color), rough: 0.7, sss: 0.35, grass: true, doubleSided: true, castShadow: false }));
    parent.add(n); this.mats.push(n.mat); return n;
  }
  sky(parent) { const n = this.add(parent, gSphere(24, 12), mat({ sky: true, castShadow: false })); n.scl = [500, 500, 500]; return n; }
  ball(parent, r, color, pos) { const n = this.add(parent, gSphere(20, 14), mat({ color: lin(color), rough: 0.35, clear: 0.5 })); n.scl = [r, r, r]; n.pos = pos; n.radius = r; return n; }
}

function sunFromTime(hour, outdoor) {
  const t = (hour - 6) / 12; // 0 sunrise .. 1 sunset
  const el = Math.sin(clamp(t, -0.15, 1.15) * PI) * 1.15; const az = lerp(-1.3, 1.3, t);
  const dir = v3.norm([Math.sin(az) * 0.8, Math.max(0.08, el), -0.55]);
  const day = smoothstep(-0.05, 0.12, Math.sin(t * PI));
  const warm = 1 - smoothstep(0.15, 0.45, Math.sin(t * PI));
  const sunCol = v3.scale(mixc([1.0, 0.92, 0.82], [1.0, 0.55, 0.3], warm), (outdoor ? 3.4 : 2.6) * day);
  const skyTop = mixc([0.03, 0.05, 0.12], mixc([0.22, 0.42, 0.85], [0.35, 0.3, 0.55], warm * 0.6), day);
  const skyHor = mixc([0.05, 0.06, 0.12], mixc([0.75, 0.85, 0.95], [1.0, 0.6, 0.4], warm * 0.8), day);
  return { dir, sunCol, skyTop, skyHor, day };
}

function buildEnv(R, Q, type, petInfo) {
  const E = new EnvBuilder(R, Q); const root = E.root; const size = petInfo.size || 0.5;
  const env = { type, root, builder: E, spots: {}, obstacles: [], perches: [], lightsBase: [], outdoor: false, hourDriven: true };
  const S = env.S = { root, sunDir: v3.norm([0.4, 0.8, -0.3]), sunCol: [2.8, 2.6, 2.4], sky: [0.5, 0.55, 0.6], ground: [0.25, 0.2, 0.17], envInt: 0.6, fogCol: [0.1, 0.1, 0.12], fogDen: 0, exposure: 1.0, skyTop: [0.3, 0.5, 0.9], skyHor: [0.8, 0.85, 0.9], cloud: 0, lights: [], shadowCenter: [0, 0, 0], shadowRadius: 4, bg: [0.06, 0.06, 0.07], aoRadius: 0.25, bloom: 0.1, bloomThresh: 1.2, time: 0 };
  const Tx = Q.tex;
  const roomShell = (sz, floorTex, wallTex, floorRep, opts = {}) => {
    const fl = E.add(root, gPlane(sz, sz, 1, 1, 1 / sz), mat({ map: E.tex(floorTex), mapRep: [floorRep, floorRep], rough: opts.floorRough || 0.45, clear: opts.floorClear || 0.25, bump: 4, bumpStr: 0.3 }));
    const wm = mat({ map: E.tex(wallTex), mapRep: [3, 1.3], rough: 0.9, castShadow: false });
    const wb = E.add(root, gQuad(sz, sz * 0.45, 1 / sz), wm); wb.pos = [0, 0, -sz / 2];
    const wl = E.add(root, gQuad(sz, sz * 0.45, 1 / sz), wm); wl.pos = [-sz / 2, 0, 0]; wl.rot = [0, PI / 2, 0];
    const bm = mat({ color: lin('#f2ede4'), rough: 0.6, castShadow: false });
    E.box(root, sz, 0.12, 0.03, bm, [0, 0.06, -sz / 2 + 0.015]); E.box(root, 0.03, 0.12, sz, bm, [-sz / 2 + 0.015, 0.06, 0]);
    return fl;
  };
  const windowOn = (x, y, z, w, h, rotY = 0) => {
    const n = new Node('window'); n.pos = [x, y, z]; n.rot = [0, rotY, 0]; root.add(n);
    const fm = mat({ color: lin('#f4f1ea'), rough: 0.5, castShadow: false });
    E.box(n, w + 0.1, 0.07, 0.08, fm, [0, 0, 0.02]); E.box(n, w + 0.1, 0.07, 0.08, fm, [0, h, 0.02]); E.box(n, 0.07, h, 0.08, fm, [-w / 2, h / 2, 0.02]); E.box(n, 0.07, h, 0.08, fm, [w / 2, h / 2, 0.02]); E.box(n, 0.04, h, 0.05, fm, [0, h / 2, 0.02]);
    const pane = E.add(n, gQuad(w, h), mat({ unlit: true, color: [1, 1, 1], emissive: [0, 0, 0], castShadow: false })); pane.pos = [0, 0, 0.005];
    env.windowPane = pane; return n;
  };
  const sofa = (pos, rotY = 0, col = '#5a6e7f') => {
    const n = new Node('sofa'); n.pos = pos; n.rot = [0, rotY, 0]; root.add(n); const fm = mat({ map: E.tex(TX.fabric(Math.min(512, Tx), col)), mapRep: [2, 2], rough: 0.95, sss: 0.1 });
    E.box(n, 2.1, 0.42, 0.9, fm, [0, 0.25, 0], null, 0.08); E.box(n, 2.1, 0.55, 0.22, fm, [0, 0.7, -0.34], null, 0.1);
    E.box(n, 0.24, 0.35, 0.9, fm, [-1.0, 0.6, 0], null, 0.1); E.box(n, 0.24, 0.35, 0.9, fm, [1.0, 0.6, 0], null, 0.1);
    E.box(n, 0.95, 0.14, 0.72, fm, [-0.48, 0.52, 0.06], null, 0.06); E.box(n, 0.95, 0.14, 0.72, fm, [0.48, 0.52, 0.06], null, 0.06);
    const lm = mat({ color: lin('#2a1d14'), rough: 0.4 }); for (const x of [-0.95, 0.95]) for (const z of [-0.35, 0.35]) E.add(n, geoXform(gCylinder(0.03, 0.025, 0.06, 8), m4.trs([x, 0, z])), lm);
    return n;
  };
  const lamp = (pos, h = 1.5) => {
    const n = new Node('lamp'); n.pos = pos; root.add(n); const mm = mat({ color: lin('#2b2b2b'), metal: 0.8, rough: 0.3 });
    E.add(n, gCylinder(0.16, 0.16, 0.025, 20), mm); E.add(n, gCylinder(0.015, 0.015, h, 8, false), mm);
    const sh = E.add(n, gLathe([[0.12, h - 0.02], [0.2, h - 0.25]], 24), mat({ color: lin('#f3e5c8'), emissive: [0, 0, 0], doubleSided: true, sss: 0.8, rough: 0.8 }));
    env.lampShade = sh; env.lampPos = v3.add(pos, [0, h - 0.15, 0]); return n;
  };
  const shelf = (pos, rotY) => {
    const n = new Node('shelf'); n.pos = pos; n.rot = [0, rotY, 0]; root.add(n);
    const wm = mat({ map: E.tex(TX.planks(Math.min(512, Tx), '#6e4a2e')), rough: 0.6 });
    E.box(n, 1.2, 1.8, 0.35, wm, [0, 0.9, 0], null, 0.02);
    const cols = ['#8b2e2e', '#2e4f8b', '#d9b77a', '#2e6b4a', '#6b2e6b', '#cc8833']; const rnd = mulberry(5);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) if (rnd() > 0.2) E.box(n, 0.08, 0.26 + rnd() * 0.1, 0.24, mat({ color: lin(pick(cols)), rough: 0.7 }), [-0.5 + k * 0.12, 0.25 + r * 0.42, 0.2], null, 0.005);
  };
  const setupIndoorLight = (sun = 2.6) => { env.indoor = true; S.sky = [0.55, 0.55, 0.6]; S.ground = [0.3, 0.22, 0.16]; S.envInt = 0.55; };

  if (type === 'room' || type === 'aviary') {
    const dc = petInfo.decor || {}; const WP = { sage: ['#c9d3c0', '#b5c0aa'], cream: ['#ece2cc', '#ddd0b4'], blue: ['#b8c8d8', '#a4b6c8'], rose: ['#e4c4c4', '#d4b0b0'], charcoal: ['#5a5e64', '#4c5056'] }[dc.wall || 'sage']; const FL = { oak: '#8a5a35', walnut: '#5a3a24', ash: '#c8a878', ebony: '#3a2a20' }[dc.floor || 'oak'];
    const sz = 7; roomShell(sz, TX.planks(Tx, FL), TX.wallpaper(Math.min(512, Tx), WP[0], WP[1]), 7);
    windowOn(-0.6, 1.0, -sz / 2 + 0.01, 1.6, 1.4); windowOn(-sz / 2 + 0.01, 1.0, 0.8, 1.4, 1.4, PI / 2);
    sofa([0.9, 0, -sz / 2 + 0.6]); env.obstacles.push([-0.3, 2.1, -3.5, -2.6]);
    const rug = E.add(root, gRoundBox(2.8, 0.012, 2.0, 0.006, 1), mat({ map: E.tex(TX.rug(Math.min(512, Tx), ...({ persian: ['#8b2e2e', '#d9b77a', '#2e3f5b'], ocean: ['#2e5b7a', '#d8e4ea', '#1a2e44'], forest: ['#3a5a3a', '#d8c890', '#2a3a2a'], sunset: ['#c8642a', '#f0d090', '#6a2a3a'] }[dc.rug || 'persian']))), rough: 0.95, bump: 4, bumpStr: 0.6 })); rug.pos = [0.4, 0.006, -0.2];
    lamp([2.3, 0, -3.1]); shelf([-3.3, 0, -1.6], PI / 2); env.obstacles.push([-3.5, -3.0, -2.3, -0.9]);
    E.plant(root, [-3.0, 0, -3.0], 1.4); E.plant(root, [2.95, 0, 2.6], 1.1); env.obstacles.push([-3.5, -2.6, -3.5, -2.6]);
    setupIndoorLight(); S.lights = [];
    env.lights = [{ pos: [2.3, 1.35, -3.1], col: [1, 0.78, 0.5], int: 0, range: 6 }];
    if (type === 'room') {
      const bed = new Node('bed'); bed.pos = [-2.2, 0, 1.8]; root.add(bed); const bs = clamp(size * 1.6, 0.45, 1.6);
      E.add(bed, geoXform(gTorus(bs * 0.42, bs * 0.12, 32, 12), m4.trs([0, bs * 0.1, 0], [0, 0, 0], [1, 1.2, 1])), mat({ map: E.tex(TX.fabric(256, '#8a6a9a')), rough: 0.95 }));
      E.add(bed, gCylinder(bs * 0.42, bs * 0.42, bs * 0.06, 32), mat({ map: E.tex(TX.fabric(256, '#c9b6d6')), rough: 0.95 }));
      env.spots.bed = [bed.pos[0], bs * 0.06, bed.pos[2]];
      const br = clamp(size * 0.22, 0.07, 0.2);
      env.spots.foodBowl = E.bowl(root, br, '#d8574a', [1.6, 0, 1.4]); env.spots.waterBowl = E.waterBowl(root, br, [1.6 + br * 2.6, 0, 1.4]);
      env.spots.toy = E.ball(root, clamp(size * 0.09, 0.03, 0.11), '#e8c020', [0.5, clamp(size * 0.09, 0.03, 0.11), 0.8]);
      env.bounds = [-3.1, 3.1, -2.4, 3.1];
    } else {
      // aviary perches
      const ps = clamp(size / 0.3, 0.35, 1.2); const wood = mat({ map: E.tex(TX.bark(256)), rough: 0.85 });
      const stand = (x, z, h) => { const n = new Node('perch'); n.pos = [x, 0, z]; root.add(n); E.add(n, gCylinder(0.25 * ps, 0.25 * ps, 0.04 * ps, 20), wood); E.add(n, gCylinder(0.025 * ps, 0.025 * ps, h, 10, false), wood); const bar = E.add(n, geoXform(gCylinder(0.018 * ps, 0.018 * ps, 0.7 * ps, 10), m4.trs([0, 0, -0.35 * ps], [PI / 2, 0, 0])), wood); bar.pos = [0, h, 0]; env.perches.push([x, h + 0.018 * ps, z - 0.2 * ps], [x, h + 0.018 * ps, z + 0.2 * ps]); };
      stand(-0.8, 0.4, 1.5 * ps); stand(1.2, -0.6, 1.2 * ps); stand(0.3, 1.6, 1.8 * ps); stand(-1.8, -1.2, 1.0 * ps);
      const br = 0.08 * ps; env.spots.foodBowl = E.bowl(root, br, '#3a7ad8', [0.0, 0, 0.0]); env.spots.waterBowl = E.waterBowl(root, br, [br * 2.8, 0, 0]);
      env.spots.toy = E.ball(root, 0.03 * ps, '#e04060', [-0.4, 0.03 * ps, 1.0]);
      env.spots.bed = env.perches[4];
      env.bounds = [-2.8, 2.8, -2.6, 2.8]; env.flyHeight = 2.2 * ps;
    }
    S.shadowRadius = 5; S.aoRadius = 0.25; env.cam = { dist: Math.max(1.0, size * 4), min: size * 0.8, max: 9 };
  }
  else if (type === 'jungle') { // primate habitat: trees, climbing frame, ropes, tropical plants
    env.outdoor = true; const k = clamp(size / 0.5, 0.6, 2.5); const sz = 18 * k;
    E.add(root, gPlane(sz, sz, 1, 1, 1 / sz), mat({ map: E.tex(TX.grassGround(Math.min(1024, Tx * 2))), mapRep: [5, 5], color: [0.8, 0.9, 0.75], rough: 0.95, bump: 4, bumpStr: 0.5 }));
    E.sky(root); E.grass(root, [12 * k, 12 * k], 22000 * Q.grass, 0.12 * k, null, '#4a8a2a');
    E.tree(root, [-2.2 * k, 0, -2.4 * k], 1.0 * k, 11); E.tree(root, [2.6 * k, 0, -2.0 * k], 0.85 * k, 12); E.tree(root, [-3.4 * k, 0, 1.8 * k], 0.9 * k, 13);
    const wood = mat({ map: E.tex(TX.planks(256, '#7a5432')), rough: 0.8 }); const rope = mat({ color: lin('#c8a870'), rough: 0.9, bump: 5, bumpScale: [4, 60], bumpStr: 0.8 });
    const posts = [[-0.8, -1.2], [0.8, -1.2], [-0.8, 0.2], [0.8, 0.2]].map(([x, z]) => [x * k, z * k]);
    for (const [x, z] of posts) E.add(root, gCylinder(0.06 * k, 0.06 * k, 2.2 * k, 10), wood).pos = [x, 0, z];
    E.box(root, 1.9 * k, 0.06 * k, 1.6 * k, wood, [0, 1.3 * k, -0.5 * k], null, 0.02 * k); E.box(root, 1.9 * k, 0.06 * k, 1.6 * k, wood, [0, 2.2 * k, -0.5 * k], null, 0.02 * k);
    const cat = (a, b, sag) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; const p = v3.lerp(a, b, t); p[1] -= Math.sin(t * PI) * sag; pts.push(p); } return gTube(pts, 0.018 * k, 6, true, 10); };
    E.add(root, cat([0.8 * k, 2.1 * k, -1.2 * k], [2.6 * k, 2.6 * k, -2.0 * k], 0.5 * k), rope); E.add(root, cat([-0.8 * k, 2.1 * k, 0.2 * k], [-3.4 * k, 2.8 * k, 1.8 * k], 0.6 * k), rope); E.add(root, cat([-0.8 * k, 1.3 * k, -1.2 * k], [-2.2 * k, 2.4 * k, -2.4 * k], 0.4 * k), rope);
    const hm = mat({ map: E.tex(TX.fabric(256, '#c86a3a')), rough: 0.95, doubleSided: true }); const hg = geoDeform(gPlane(1.2 * k, 0.6 * k, 12, 4), p => [p[0], -Math.cos(p[0] / (0.6 * k) * PI / 2) * 0.25 * k, p[2]]); E.add(root, hg, hm).pos = [1.6 * k, 1.6 * k, 0.9 * k];
    E.add(root, gTorus(0.25 * k, 0.03 * k, 24, 8), rope).pos = [0, 1.7 * k, 0.4 * k];
    for (let i = 0; i < 6; i++) E.plant(root, [rand(-4, 4) * k, 0, rand(1, 4) * k], (1.3 + rand(0, 0.6)) * k);
    const br = clamp(size * 0.25, 0.07, 0.22); env.spots.foodBowl = E.bowl(root, br, '#3a8a5a', [1.2 * k, 0, 1.4 * k], '#c08040'); env.spots.waterBowl = E.waterBowl(root, br, [1.2 * k + br * 2.6, 0, 1.4 * k]);
    env.spots.bed = [-1.6 * k, 0, 0.6 * k]; env.spots.toy = E.ball(root, clamp(size * 0.1, 0.03, 0.12), '#e84040', [-0.6 * k, clamp(size * 0.1, 0.03, 0.12), 1.2 * k]);
    env.bounds = [-3.8 * k, 3.8 * k, -3.2 * k, 3.8 * k]; env.obstacles.push([-0.9 * k, 0.9 * k, -1.3 * k, 0.3 * k]);
    S.shadowRadius = 6 * k; S.cloud = 0.6; S.envInt = 0.7; S.fogDen = 0.008 / k; S.aoRadius = 0.3 * k; env.cam = { dist: Math.max(1.2, size * 5), min: size * 0.8, max: 14 * k };
  }
  else if (type === 'pasture' || type === 'garden') {
    env.outdoor = true; const big = type === 'pasture'; const sz = big ? 70 : 16;
    const gt = E.tex(TX.grassGround(Math.min(1024, Tx * 2)));
    E.add(root, gPlane(sz, sz, 1, 1, 1 / sz), mat({ map: gt, mapRep: [big ? 14 : 5, big ? 14 : 5], rough: 0.95, bump: 4, bumpStr: 0.5 }));
    E.sky(root);
    const gr = big ? 26 : 6; const pond = big ? [7, -6, 3.5] : null;
    if (pond) { const w = E.add(root, gCylinder(pond[2], pond[2], 0.02, 40), mat({ water: true, color: lin('#2f5d6a'), rough: 0.05, opacity: 0.7, bumpScale: [2, 2], transparent: true })); w.pos = [pond[0], 0.01, pond[1]]; E.add(root, geoXform(gCylinder(pond[2] * 1.02, pond[2] * 0.6, 0.3, 40), m4.trs([pond[0], -0.3, pond[1]])), mat({ map: E.tex(TX.soil(256)), rough: 0.9 })); }
    const excl = (x, z) => (pond && Math.hypot(x - pond[0], z - pond[1]) < pond[2] + 0.2);
    E.grass(root, [gr * 2, gr * 2], (big ? 60000 : 30000) * Q.grass, big ? 0.22 : 0.07, excl);
    const rnd = mulberry(3);
    if (big) {
      for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + rnd() * 0.4, r = 16 + rnd() * 9; E.tree(root, [Math.cos(a) * r, 0, Math.sin(a) * r], 1.2 + rnd() * 0.8, k + 1); }
      const wood = mat({ map: E.tex(TX.planks(256, '#7a5a3a')), rough: 0.9 });
      for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, r = 13.5; const p = [Math.cos(a) * r, 0, Math.sin(a) * r]; E.add(root, geoXform(gCylinder(0.07, 0.06, 1.2, 8), m4.trs(p)), wood);
        const a2 = (k + 1) / 28 * TAU; const q = [Math.cos(a2) * r, 0, Math.sin(a2) * r]; const mid = v3.lerp(p, q, 0.5); const dl = v3.dist(p, q);
        for (const hh of [0.5, 0.95]) { const rail = E.add(root, gRoundBox(dl, 0.09, 0.04, 0.01, 1), wood); rail.pos = [mid[0], hh, mid[2]]; rail.rot = [0, -Math.atan2(q[2] - p[2], q[0] - p[0]), 0]; } }
      const hills = mat({ color: lin('#4f7a3a'), rough: 1 }); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.3; const h = E.add(root, gSphere(24, 12), hills); h.pos = [Math.cos(a) * 60, -14, Math.sin(a) * 60]; h.scl = [40, 24, 30]; h.mat.castShadow = false; }
      const hay = E.add(root, geoXform(gCylinder(0.6, 0.6, 1.0, 24), m4.trs([0, 0, -0.5], [PI / 2, 0, 0])), mat({ map: E.tex(TX.bedding(256, '#d6b45a')), mapRep: [3, 3], rough: 1, bump: 4, bumpStr: 1 })); hay.pos = [-4, 0.6, -3];
      env.obstacles.push([-4.7, -3.3, -3.7, -2.3]);
      const tr = E.add(root, gRoundBox(1.6, 0.35, 0.5, 0.03, 2), mat({ map: E.tex(TX.planks(256, '#6a4a2a')), rough: 0.8 })); tr.pos = [2.5, 0.18, 3.0];
      env.spots.foodBowl = E.bowl(root, 0.35, '#7a6a5a', [2.0, 0.3, 3.0], '#a08040'); env.spots.waterBowl = E.waterBowl(root, 0.35, [3.0, 0.3, 3.0]);
      env.spots.bed = [-6, 0, 2]; env.spots.toy = E.ball(root, 0.25, '#d03030', [1, 0.25, -2]);
      env.bounds = [-11, 11, -11, 11]; S.shadowRadius = 16; env.cam = { dist: Math.max(3, size * 5), min: size, max: 30 }; S.aoRadius = 0.6;
    } else {
      E.tree(root, [-1.6, 0, -1.8], 0.85, 4);
      env.trunk = [-1.6, -1.8, 0.2];
      const post = mat({ map: E.tex(TX.planks(256, '#6a4a2a')), rough: 0.8 });
      E.add(root, gCylinder(0.04, 0.04, 1.1, 10), post).pos = [1.4, 0, -1.0];
      const tray = E.add(root, gRoundBox(0.5, 0.04, 0.5, 0.01, 2), post); tray.pos = [1.4, 1.1, -1.0];
      for (let k = 0; k < 3; k++) { const lg = E.add(root, geoXform(gCylinder(0.12, 0.12, 1.2, 14), m4.trs([0, 0, -0.6], [PI / 2, 0, 0])), mat({ map: E.tex(TX.bark(256)), rough: 0.9 })); lg.pos = [0.8 - k * 0.3, 0.12 + k * 0.0, 1.6 + k * 0.28]; lg.rot = [0, 0.4 + k * 0.5, 0]; }
      for (let k = 0; k < 5; k++) E.add(root, gRock(0.15 + rnd() * 0.2, k + 7), mat({ color: lin('#8a8478'), rough: 0.85, bump: 5, bumpScale: [8, 8], bumpStr: 0.5 })).pos = [rnd() * 6 - 3, 0.04, rnd() * 6 - 3];
      const wood = mat({ map: E.tex(TX.planks(256, '#8a6a4a')), rough: 0.8 });
      for (let k = -6; k <= 6; k++) { E.add(root, gRoundBox(0.1, 1.0, 0.03, 0.01, 1), wood).pos = [k * 0.5, 0.5, -4.5]; }
      E.box(root, 6.6, 0.08, 0.03, wood, [0, 0.75, -4.47]); E.box(root, 6.6, 0.08, 0.03, wood, [0, 0.3, -4.47]);
      E.plant(root, [-3, 0, 1], 1.2); E.plant(root, [3.2, 0, 2.5], 1.0);
      const br = clamp(size * 0.3, 0.06, 0.15);
      env.spots.foodBowl = E.bowl(root, br, '#c86a3a', [0.6, 0, 0.4], '#9a7040'); env.spots.waterBowl = E.waterBowl(root, br, [0.6 + br * 2.6, 0, 0.4]);
      env.spots.bed = [-1.4, 0, -1.4]; env.spots.toy = E.ball(root, 0.03, '#a06030', [0, 0.03, 1]);
      env.bounds = [-3.5, 3.5, -3.5, 3.5]; S.shadowRadius = 5; env.cam = { dist: Math.max(0.9, size * 5), min: size * 0.8, max: 10 }; S.aoRadius = 0.2;
    }
    S.cloud = 0.8; S.envInt = 0.7; S.fogDen = big ? 0.004 : 0.01;
  }
  else if (type === 'enclosure') {
    const k = clamp(size / 0.14, 0.7, 3); const W = 1.0 * k, D = 0.55 * k, H = 0.42 * k;
    env.encl = { W, D, H, k };
    // desk/room context
    E.add(root, gPlane(8 * k, 8 * k, 1, 1), mat({ map: E.tex(TX.planks(Tx, '#6b4a2f')), mapRep: [4, 4], rough: 0.4, clear: 0.4, bump: 4, bumpStr: 0.3 })).pos = [0, -0.002, 0];
    const wl = E.add(root, gQuad(8 * k, 3 * k), mat({ map: E.tex(TX.wallpaper(256, '#d8d2c4', '#cbc4b4')), mapRep: [4, 1.5], rough: 0.9, castShadow: false })); wl.pos = [0, 0, -1.2 * k];
    const bed = E.add(root, gRoundBox(W - 0.01, 0.03 * k, D - 0.01, 0.005, 2), mat({ map: E.tex(TX.bedding(Math.min(512, Tx), petInfo.bedding || '#e2cc9a')), mapRep: [3 * k, 1.6 * k], rough: 1, bump: 4, bumpStr: 1.4 })); bed.pos = [0, 0.035 * k, 0];
    const base = mat({ color: lin('#e8e4dc'), rough: 0.4 }); E.box(root, W + 0.02, 0.022 * k, D + 0.02, base, [0, 0.011 * k, 0], null, 0.005 * k);
    const glass = mat({ color: lin('#dfeef2'), rough: 0.05, opacity: 0.16, transparent: true, castShadow: false, clear: 1, doubleSided: true, order: 2 });
    for (const [pw, pos, ry] of [[W, [0, 0, D / 2], 0], [W, [0, 0, -D / 2], 0], [D, [W / 2, 0, 0], PI / 2], [D, [-W / 2, 0, 0], PI / 2]]) { const q = E.add(root, gQuad(pw, H), glass); q.pos = pos; q.rot = [0, ry, 0]; }
    const rim = mat({ color: lin('#3a3a3a'), rough: 0.4, metal: 0.4 });
    E.box(root, W + 0.02, 0.012 * k, 0.012 * k, rim, [0, H, D / 2]); E.box(root, W + 0.02, 0.012 * k, 0.012 * k, rim, [0, H, -D / 2]); E.box(root, 0.012 * k, 0.012 * k, D, rim, [W / 2, H, 0]); E.box(root, 0.012 * k, 0.012 * k, D, rim, [-W / 2, H, 0]);
    const fy = 0.05 * k; env.floorY = fy;
    if (petInfo.wheel !== false) { // exercise wheel
      const wr = clamp(size * 0.9, 0.07, 0.25) * (petInfo.wheelScale || 1); const wh = new Node('wheelStand'); wh.pos = [W * 0.3, fy, -D * 0.15]; root.add(wh);
      const pm = mat({ color: lin('#4aa0d8'), rough: 0.3, clear: 0.5 });
      E.add(wh, geoXform(gCylinder(0.012 * k, 0.012 * k, wr + 0.02, 8), m4.trs([0, 0, -wr * 0.35])), pm);
      const wheel = new Node('wheel'); wheel.pos = [0, wr + 0.015, 0]; wh.add(wheel);
      E.add(wheel, geoXform(gCylinder(wr, wr, 0.012, 36), m4.trs([0, 0, -wr * 0.32], [PI / 2, 0, 0])), pm);
      const tread = E.add(wheel, geoXform(gCylinder(wr, wr, wr * 0.6, 36, false), m4.trs([0, 0, -wr * 0.3], [PI / 2, 0, 0])), mat({ color: lin('#5ab0e8'), rough: 0.4, doubleSided: true, bump: 1, bumpScale: [40, 4], bumpStr: 0.6 }));
      env.wheel = { node: wheel, r: wr, pos: [wh.pos[0], fy, wh.pos[2]] };
    }
    const hide = E.add(root, gRoundBox(0.18 * k, 0.12 * k, 0.15 * k, 0.03 * k, 3), mat({ map: E.tex(TX.planks(256, '#b88a5a')), rough: 0.7 })); hide.pos = [-W * 0.33, fy + 0.06 * k, -D * 0.2];
    const door = E.add(root, gCylinder(0.04 * k, 0.04 * k, 0.005, 18), mat({ color: [0.02, 0.015, 0.01], rough: 1 })); door.pos = [-W * 0.33, fy + 0.04 * k, -D * 0.2 + 0.076 * k]; door.rot = [PI / 2, 0, 0];
    env.spots.bed = [-W * 0.33, fy, -D * 0.05];
    const br = clamp(size * 0.35, 0.03, 0.09);
    env.spots.foodBowl = E.bowl(root, br, '#e07a5a', [-W * 0.05, fy, D * 0.22], '#b09050');
    if (petInfo.bottle) { const bt = new Node('bottle'); bt.pos = [W * 0.1, fy + 0.1 * k, -D / 2 + 0.03]; root.add(bt); E.add(bt, gCylinder(0.025 * k, 0.025 * k, 0.16 * k, 16), mat({ color: lin('#a8d0e8'), opacity: 0.5, transparent: true, rough: 0.05, clear: 1 })); E.add(bt, geoXform(gCylinder(0.004 * k, 0.003 * k, 0.05 * k, 8), m4.trs([0, 0, 0], [0, 0, PI])), mat({ color: lin('#c0c4c8'), metal: 1, rough: 0.2 })); env.spots.waterBowl = { pos: [bt.pos[0], fy, bt.pos[2] + 0.03], setFill: () => { } }; env.bottle = bt; }
    else env.spots.waterBowl = E.waterBowl(root, br, [-W * 0.05 + br * 2.7, fy, D * 0.22]);
    if (petInfo.ledges) { const wm = mat({ map: E.tex(TX.planks(256, '#c29a6a')), rough: 0.7 }); E.box(root, 0.3 * k, 0.02 * k, 0.15 * k, wm, [-W * 0.1, fy + H * 0.45, -D * 0.38]); E.box(root, 0.25 * k, 0.02 * k, 0.15 * k, wm, [W * 0.25, fy + H * 0.7, -D * 0.38]); }
    if (petInfo.dustBath) { const db = E.add(root, gLathe([[0, 0], [0.12 * k, 0], [0.12 * k, 0], [0.13 * k, 0.1 * k], [0.13 * k, 0.1 * k], [0.11 * k, 0.1 * k], [0.11 * k, 0.1 * k], [0, 0.03 * k]], 30), mat({ color: lin('#d0c8b8'), rough: 0.3, clear: 0.3 })); db.pos = [W * 0.36, fy, D * 0.2]; env.spots.dust = [W * 0.36, fy, D * 0.2]; }
    if (petInfo.branches) { const bm = mat({ map: E.tex(TX.bark(256)), rough: 0.9 }); E.add(root, gTube([[-W * 0.45, fy + H * 0.2, -D * 0.3], [-W * 0.1, fy + H * 0.7, -D * 0.1], [W * 0.3, fy + H * 0.9, -D * 0.25]], 0.012 * k, 8, true, 6), bm); }
    E.add(root, geoXform(gTorus(0.05 * k, 0.018 * k, 20, 8), m4.trs([W * 0.05, fy + 0.018 * k, -D * 0.35], [PI / 2, 0, 0.3])), mat({ color: lin('#d8a040'), rough: 0.8 }));
    env.spots.toy = E.ball(root, clamp(size * 0.12, 0.012, 0.04), '#e8a020', [W * 0.1, fy + clamp(size * 0.12, 0.012, 0.04), D * 0.05]);
    env.bounds = [-W / 2 + 0.05 * k, W / 2 - 0.05 * k, -D / 2 + 0.04 * k, D / 2 - 0.04 * k];
    env.obstacles.push([-W * 0.33 - 0.1 * k, -W * 0.33 + 0.1 * k, -D * 0.2 - 0.08 * k, -D * 0.2 + 0.08 * k]);
    S.shadowRadius = W * 0.9; S.shadowCenter = [0, 0, 0]; S.aoRadius = 0.04 * k; setupIndoorLight(); env.cam = { dist: Math.max(0.35, size * 5), min: size * 0.8, max: 3 * k };
    env.lights = [{ pos: [0, 1.2 * k, 0.6 * k], col: [1, 0.85, 0.65], int: 0, range: 3 * k }];
  }
  else if (type === 'aquarium' || type === 'terrarium') {
    const aq = type === 'aquarium';
    const W = aq ? clamp(size * 11, 0.8, 2.4) : clamp(size * 0.75, 0.9, 3.0); const D = W * (aq ? 0.42 : 0.5), H = W * (aq ? 0.5 : 0.45);
    env.tank = { W, D, H };
    E.add(root, gPlane(W * 8, W * 8, 1, 1), mat({ map: E.tex(TX.planks(Tx, '#3a2c22')), mapRep: [4, 4], rough: 0.5, clear: 0.3 })).pos = [0, -0.62, 0];
    const wl = E.add(root, gQuad(W * 8, W * 3), mat({ map: E.tex(TX.wallpaper(256, aq ? '#2a3a48' : '#3a332b', aq ? '#24323e' : '#332c25')), mapRep: [6, 2], rough: 0.9, castShadow: false })); wl.pos = [0, -0.62, -D * 1.4];
    E.box(root, W + 0.08, 0.6, D + 0.08, mat({ map: E.tex(TX.planks(256, '#1e1a18')), rough: 0.5, clear: 0.4 }), [0, -0.31, 0], null, 0.02);
    const dc = petInfo.decor || {}; const GR = { gravel: ['#9a8f80', '#5b544c'], sand: ['#e0cfa0', '#c8b080'], black: ['#3a3a3c', '#1a1a1c'], pebble: ['#b8a890', '#6a7a8a'] }[dc.gravel || 'gravel']; const SB = { soil: ['#7a5a3a', '#4a3420'], sand: ['#d8b880', '#b89860'], moss: ['#4a6a30', '#2a3a1a'] }[dc.substrate || 'soil'];
    const fl = E.add(root, gRoundBox(W, 0.05, D, 0.01, 2), mat({ map: E.tex(aq ? TX.gravel(Math.min(512, Tx), GR[0], GR[1]) : TX.soil(Math.min(512, Tx), SB[0], SB[1])), mapRep: [W * 3, D * 3], rough: 0.85, bump: 4, bumpStr: aq ? 1.4 : 1, caustic: aq ? 7 / W : 0 })); fl.pos = [0, 0.025, 0];
    const fy = 0.05; env.floorY = fy;
    const glass = mat({ color: lin('#d8eef0'), rough: 0.03, opacity: 0.12, transparent: true, castShadow: false, clear: 1, doubleSided: true, order: 3 });
    for (const [pw, pos, ry] of [[W, [0, 0, D / 2], 0], [D, [W / 2, 0, 0], PI / 2], [D, [-W / 2, 0, 0], PI / 2]]) { const q = E.add(root, gQuad(pw, H), glass); q.pos = pos; q.rot = [0, ry, 0]; }
    const backM = aq ? mat({ color: lin('#0d2430'), rough: 0.9, castShadow: false }) : mat({ map: E.tex(TX.bark(256)), mapRep: [W * 2, H * 2], rough: 0.9, bump: 4, bumpStr: 1, castShadow: false });
    const bk = E.add(root, gQuad(W, H), backM); bk.pos = [0, 0, -D / 2 + 0.002];
    const rim = mat({ color: lin('#111111'), rough: 0.3 });
    for (const y of [0, H]) { E.box(root, W + 0.02, 0.02, 0.02, rim, [0, y, D / 2]); E.box(root, W + 0.02, 0.02, 0.02, rim, [0, y, -D / 2]); E.box(root, 0.02, 0.02, D, rim, [W / 2, y, 0]); E.box(root, 0.02, 0.02, D, rim, [-W / 2, y, 0]); }
    for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) E.box(root, 0.02, H, 0.02, rim, [x, H / 2, z]);
    const rnd = mulberry(9);
    const rockM = mat({ color: lin(aq ? '#6a6458' : '#8a7a68'), rough: 0.85, bump: 5, bumpScale: [6, 6], bumpStr: 0.8, caustic: aq ? 7 / W : 0 });
    for (let k = 0; k < 4; k++) E.add(root, gRock(W * (0.05 + rnd() * 0.05), 20 + k), rockM).pos = [(rnd() - 0.5) * W * 0.7, fy, -D * 0.25 + rnd() * D * 0.1];
    E.add(root, gTube([[-W * 0.4, fy + 0.02, D * 0.1], [-W * 0.1, fy + H * 0.12, -D * 0.05], [W * 0.15, fy + H * 0.25, -D * 0.25]], W * 0.022, 10, true, 4), mat({ map: E.tex(TX.bark(256)), rough: 0.9, caustic: aq ? 7 / W : 0 }));
    if (aq) {
      const water = E.add(root, gPlane(W - 0.01, D - 0.01, 1, 1), mat({ water: true, color: lin('#3a8aa0'), rough: 0.04, opacity: 0.35, transparent: true, bumpScale: [6 / W, 6 / W], castShadow: false })); water.pos = [0, H * 0.92, 0];
      env.waterNode = water; const vol = E.add(root, gRoundBox(W - 0.012, H * 0.92 - fy, D - 0.012, 0.002, 1), mat({ color: lin('#4aa0b8'), opacity: 0.07, transparent: true, rough: 0.2, castShadow: false, unlit: true, order: 4 })); vol.pos = [0, fy + (H * 0.92 - fy) / 2, 0]; env.volNode = vol;
      E.grass(root, [W * 0.9, D * 0.4], 700 * Math.max(0.4, Q.grass), H * 0.55, null, '#3e8a3a').pos = [0, fy, -D * 0.22];
      E.grass(root, [W * 0.35, D * 0.2], 200 * Math.max(0.4, Q.grass), H * 0.3, null, '#6aa040').pos = [W * 0.3, fy, D * 0.1];
      env.grassNodes = root.children.filter(c => c.name === 'grass');
      for (const gN of env.grassNodes) gN.mat.wind = 0.4;
      // bubbles
      const bm = E.mesh(gSphere(10, 7)); const nb = 60; env.bubbles = { mesh: bm, n: nb, data: new Float32Array(nb * 4), seeds: Array.from({ length: nb }, () => Math.random()), src: [W * 0.4, fy, -D * 0.3], H: H * 0.9 };
      E.R.setInstances(bm, env.bubbles.data, nb);
      const bn = new Node('bubbles', bm, mat({ inst: true, color: [0.8, 0.95, 1], rough: 0.05, clear: 1, opacity: 0.35, transparent: true, castShadow: false })); root.add(bn); E.mats.push(bn.mat);
      env.swim = { x: [-W / 2 + 0.06, W / 2 - 0.06], y: [fy + H * 0.08, H * 0.82], z: [-D / 2 + 0.05, D / 2 - 0.05] };
      env.spots.foodBowl = { pos: [0, H * 0.9, 0], setFill: () => { } }; env.spots.waterBowl = null;
      S.fogCol = [0.04, 0.12, 0.16]; S.fogDen = 0.15 / W;
      const LC = { daylight: [0.85, 0.95, 1.0], blue: [0.4, 0.6, 1.0], sunset: [1.0, 0.6, 0.35], plant: [0.9, 0.5, 1.0] }[dc.light || 'daylight']; env.lights = [{ pos: [0, H * 1.3, 0], col: LC, int: 3.0, range: W * 2 }];
      const hood = E.box(root, W + 0.04, 0.05, D + 0.04, mat({ color: lin('#151515'), rough: 0.4 }), [0, H + 0.03, 0]);
      const strip = E.add(root, gRoundBox(W * 0.9, 0.004, 0.04, 0.001, 1), mat({ unlit: true, color: [1, 1, 1], emissive: [4, 4.4, 4.8], castShadow: false })); strip.pos = [0, H + 0.002, 0];
    } else {
      // terrarium: heat lamp, hide, water dish, plants
      const lampN = new Node('heatlamp'); lampN.pos = [W * 0.3, H + 0.02, 0]; root.add(lampN);
      E.add(lampN, gLathe([[0.0, 0.1], [0.06, 0.1], [0.06, 0.1], [0.1, 0.0]], 20), mat({ color: lin('#202020'), metal: 0.7, rough: 0.3, doubleSided: true }));
      E.add(lampN, gSphere(12, 8), mat({ unlit: true, color: [1, 1, 1], emissive: [8, 4, 1.5] })).scl = [0.04, 0.04, 0.04];
      env.lights = [{ pos: [W * 0.3, H * 0.95, 0], col: [1, 0.6, 0.3], int: 3.5, range: W * 1.2 }];
      const hide = E.add(root, geoXform(gCylinder(W * 0.08, W * 0.08, W * 0.2, 20, false), m4.trs([0, 0, -W * 0.1], [PI / 2, 0, 0], [1, 0.8, 1])), mat({ map: E.tex(TX.bark(256)), rough: 0.9, doubleSided: true })); hide.pos = [-W * 0.32, fy, -D * 0.1];
      env.spots.bed = [-W * 0.32, fy, -D * 0.1];
      env.spots.waterBowl = E.waterBowl(root, W * 0.06, [W * 0.25, fy, D * 0.2]);
      env.spots.foodBowl = { pos: [0, fy, D * 0.15], setFill: () => { } };
      E.plant(root, [-W * 0.42, fy, -D * 0.38], W * 0.4); E.plant(root, [W * 0.42, fy, -D * 0.35], W * 0.3);
      S.fogDen = 0;
    }
    env.bounds = [-W / 2 + 0.05, W / 2 - 0.05, -D / 2 + 0.05, D / 2 - 0.05];
    S.shadowRadius = W * 0.85; setupIndoorLight(); S.sky = aq ? [0.25, 0.45, 0.55] : [0.5, 0.45, 0.4]; S.ground = [0.12, 0.1, 0.08]; S.aoRadius = W * 0.03;
    env.cam = { dist: W * 0.9, min: size * 0.6, max: W * 3 }; env.hourDriven = false;
    S.sunDir = v3.norm([0.15, 1, 0.25]); S.sunCol = aq ? [1.4, 1.6, 1.7] : [1.6, 1.4, 1.1];
  }
  else if (type === 'studio' || type === 'clinic') {
    const k = clamp(size / 0.5, 0.25, 3.5);
    if (type === 'studio') {
      const bt = E.tex(TX.backdrop(256, '#e3e6ea', '#9aa1aa'));
      const prof = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * PI / 2; prof.push([0, 0]); }
      const sw = []; const R0 = 1.2 * k; for (let i = 0; i <= 16; i++) { const a = i / 16 * PI / 2; sw.push([Math.sin(a) * R0, R0 - Math.cos(a) * R0]); }
      const g = new Geo(); const Wd = 14 * k; const n = sw.length;
      const ext = [[0, 0]].concat([]);
      for (let j = 0; j < n + 6; j++) { const p = j < n ? sw[j] : [R0, R0 + (j - n + 1) * 1.2 * k]; for (const x of [-Wd / 2, Wd / 2]) g.vert([x, p[1], -p[0] - 0.0], [0, 1, 0], [x / Wd + 0.5, j / (n + 6)]); }
      const front = []; for (let j = 0; j < 6; j++) { for (const x of [-Wd / 2, Wd / 2]) g.vert([x, 0, (j + 1) * 1.5 * k], [0, 1, 0], [x / Wd + 0.5, 0]); }
      const rows = n + 6 + 6; // order rows: front rows reversed then sweep
      const g2 = new Geo(); const allRows = [];
      for (let j = 5; j >= 0; j--) allRows.push([0, 0, (j + 1) * 1.5 * k]);
      for (let j = 0; j < n + 6; j++) { const p = j < n ? sw[j] : [R0, R0 + (j - n + 1) * 1.2 * k]; allRows.push([0, p[1], -(p[0])]); }
      for (let j = 0; j < allRows.length; j++) for (const x of [-Wd / 2, Wd / 2]) g2.vert([x, allRows[j][1], allRows[j][2] - 1.0 * k], [0, 1, 0], [x / Wd + 0.5, j / allRows.length]);
      for (let j = 0; j < allRows.length - 1; j++) { const a = j * 2; g2.i.push(a, a + 1, a + 3, a, a + 3, a + 2); }
      computeNormals(g2); if (g2.n[1] < 0) { for (let t = 0; t < g2.i.length; t += 3) { const tmp = g2.i[t + 1]; g2.i[t + 1] = g2.i[t + 2]; g2.i[t + 2] = tmp; } computeNormals(g2); }
      E.add(root, g2, mat({ map: bt, rough: 0.9, castShadow: false }));
      S.sky = [0.75, 0.78, 0.82]; S.ground = [0.35, 0.34, 0.33]; S.envInt = 0.8; S.sunCol = [2.6, 2.5, 2.35]; S.sunDir = v3.norm([0.5, 0.9, 0.6]);
      env.lights = [{ pos: [-1.5 * k, 1.2 * k, 1.5 * k], col: [0.8, 0.9, 1.0], int: 1.6, range: 6 * k }, { pos: [1.2 * k, 0.6 * k, -1.2 * k], col: [1, 0.9, 0.8], int: 1.4, range: 5 * k }];
      env.bounds = [-0.6 * k, 0.6 * k, -0.4 * k, 0.4 * k];
      S.bg = [0.6, 0.62, 0.65];
    } else {
      const sz = 7; const ft = TX.tiles(Math.min(512, Tx), '#dfe6e8', '#a9b4b8');
      roomShell(sz, ft, TX.tiles(256, '#eef3f4', '#c6d0d3'), 4, { floorRough: 0.25, floorClear: 0.6 });
      const big = size > 0.85; const tH = big ? 0 : 0.9; env.tableTop = tH;
      if (!big) {
        const tw = clamp(size * 2.2, 0.6, 1.8), td = clamp(size * 1.2, 0.45, 0.9);
        const steel = mat({ map: E.tex(TX.metal(256)), metal: 0.9, rough: 0.28 });
        E.box(root, tw, 0.05, td, steel, [0, tH - 0.025, 0], null, 0.015);
        E.add(root, gCylinder(0.08, 0.1, tH - 0.05, 16), steel); E.add(root, gCylinder(0.3, 0.3, 0.03, 24), steel);
        const mt = E.box(root, tw * 0.9, 0.012, td * 0.9, mat({ color: lin('#3a8a9a'), rough: 0.6 }), [0, tH + 0.006, 0], null, 0.004);
        env.tableTop = tH + 0.012;
      }
      const cab = mat({ color: lin('#f4f6f7'), rough: 0.35 });
      E.box(root, 2.4, 0.9, 0.6, cab, [0.6, 0.45, -3.15], null, 0.02); E.box(root, 2.42, 0.04, 0.62, mat({ color: lin('#4a5a64'), rough: 0.2, clear: 0.6 }), [0.6, 0.92, -3.15]);
      E.box(root, 2.4, 0.7, 0.35, cab, [0.6, 1.8, -3.3], null, 0.02);
      const screen = E.box(root, 0.6, 0.4, 0.03, mat({ unlit: true, color: [1, 1, 1], emissive: [0.15, 0.8, 0.6] }), [-0.4, 1.25, -3.3]); env.monitor = screen;
      const xr = E.box(root, 0.8, 0.6, 0.03, mat({ unlit: true, color: [1, 1, 1], emissive: [1.2, 1.4, 1.6] }), [-3.47, 1.5, -1.0], [0, PI / 2, 0]); env.xrayBox = xr;
      E.plant(root, [2.9, 0, -3.0], 1.0);
      S.sky = [0.75, 0.8, 0.85]; S.ground = [0.4, 0.42, 0.44]; S.envInt = 0.7;
      S.sunDir = v3.norm([0.3, 1, 0.45]); S.sunCol = [2.2, 2.25, 2.3];
      env.lights = [{ pos: [0, 2.3, 0.3], col: [1, 1, 0.97], int: 2.5, range: 5 }];
      env.bounds = [-0.25, 0.25, -0.15, 0.15];
      env.spots.foodBowl = null;
    }
    env.hourDriven = false; S.shadowRadius = 3 * Math.max(0.6, k); S.aoRadius = 0.15 * k;
    env.cam = { dist: Math.max(0.5, size * 3.2), min: size * 0.7, max: 8 };
    S.bg = S.bg || [0.08, 0.08, 0.09];
  }
  env.floorY = env.floorY || 0;
  if (type === 'clinic') env.floorY = env.tableTop;
  /* ---- v1.1 ambient particle FX (#18-#22) ---- */
  env.fx = [];
  const fxSys = (name, n, geo, m, init, step) => {
    if (Q.seg <= 10) return null; const mesh = E.mesh(geo); const data = new Float32Array(n * 4); const st = []; for (let i = 0; i < n; i++) st.push(init(i, data));
    E.R.setInstances(mesh, data, n); const node = new Node(name, mesh, mat(Object.assign({ inst: true, castShadow: false }, m))); root.add(node); E.mats.push(node.mat);
    const sys = { node, mesh, data, st, n, on: 1, step }; env.fx.push(sys); return sys;
  };
  if (type === 'room' || type === 'aviary') { // dust motes in the sunbeams
    env.fxDust = fxSys('dust', 90, gSphere(6, 4), { unlit: true, color: [1, 0.95, 0.85], emissive: [0.6, 0.55, 0.45], transparent: true, opacity: 0.35, additive: true },
      (i, d) => ({ x: rand(-3, 1.5), y: rand(0.2, 2.4), z: rand(-3, 1), s: rand(0.002, 0.005), ph: rand(0, TAU) }),
      (o, t, dt) => { o.y += Math.sin(t * 0.3 + o.ph) * dt * 0.02; o.x += Math.cos(t * 0.2 + o.ph) * dt * 0.02; return [o.x, o.y, o.z, o.s * (env.S.night > 0.5 ? 0 : 1)]; });
  }
  if (env.outdoor) {
    const ext = type === 'pasture' ? 12 : 4;
    env.fxFire = fxSys('fireflies', 50, gSphere(6, 4), { unlit: true, color: [1, 1, 1], emissive: [2.5, 3.2, 0.8], transparent: true, opacity: 0.9, additive: true },
      () => ({ x: rand(-ext, ext), y: rand(0.2, 1.6), z: rand(-ext, ext), ph: rand(0, TAU), s: ext * 0.0025 }),
      (o, t, dt) => { o.x += Math.sin(t * 0.7 + o.ph) * dt * 0.2; o.z += Math.cos(t * 0.6 + o.ph) * dt * 0.2; o.y += Math.sin(t * 1.1 + o.ph * 2) * dt * 0.1; const blink = Math.max(0, Math.sin(t * 2 + o.ph * 5)); return [o.x, o.y, o.z, o.s * blink * env.S.night]; });
    env.fxRain = fxSys('rain', 600, geoXform(gCylinder(0.004, 0.004, 0.25, 4, false), m4.trs([0, 0, 0])), { unlit: true, color: [0.7, 0.75, 0.85], transparent: true, opacity: 0.35 },
      () => ({ x: rand(-ext, ext), y: rand(0, 8), z: rand(-ext, ext) }),
      (o, t, dt) => { o.y -= dt * 9; if (o.y < 0) { o.y += 8; o.x = rand(-ext, ext); o.z = rand(-ext, ext); } return [o.x, o.y, o.z, env.raining ? 1 : 0]; });
    env.fxSnow = fxSys('snow', 500, gSphere(5, 3), { unlit: true, color: [1, 1, 1], emissive: [0.4, 0.4, 0.45], transparent: true, opacity: 0.9 },
      () => ({ x: rand(-ext, ext), y: rand(0, 6), z: rand(-ext, ext), ph: rand(0, TAU) }),
      (o, t, dt) => { o.y -= dt * 0.8; o.x += Math.sin(t + o.ph) * dt * 0.3; if (o.y < 0) { o.y += 6; o.x = rand(-ext, ext); o.z = rand(-ext, ext); } return [o.x, o.y, o.z, env.snowing ? 0.012 * Math.max(1, ext / 4) : 0]; });
    if (type === 'garden' || type === 'jungle') env.fxLeaves = fxSys('leaves', 40, gEllipsoid(1, 0.15, 0.6, 8, 4), { color: lin('#c8702a'), rough: 0.7, sss: 0.4, doubleSided: true },
      () => ({ x: rand(-3.5, 1), y: rand(0, 4), z: rand(-3.5, 1), ph: rand(0, TAU), s: rand(0.02, 0.035) }),
      (o, t, dt) => { o.y -= dt * 0.25; o.x += Math.sin(t * 1.5 + o.ph) * dt * 0.3; if (o.y < 0.01) { o.y = 4; o.x = rand(-3.5, 1); o.z = rand(-3.5, 1); } return [o.x, o.y, o.z, o.s]; });
  }
  if (type === 'room' || type === 'aviary') { const rm = mat({ unlit: true, color: [1.0, 0.92, 0.75], transparent: true, opacity: 0.05, additive: true, doubleSided: true, castShadow: false, order: 5 }); env.shafts = []; for (let i = 0; i < 3; i++) { const q = E.add(root, gQuad(0.5, 3.2), mat(Object.assign({}, rm))); q.pos = [-1.1 + i * 0.5, 0, -3.3]; q.rot = [-0.75, 0.15, 0]; env.shafts.push(q); } }
  if (type === 'aquarium') { // god rays
    const T = env.tank; const rm = mat({ unlit: true, color: [0.6, 0.85, 1.0], emissive: [0, 0, 0], transparent: true, opacity: 0.06, additive: true, doubleSided: true, castShadow: false, order: 5 });
    env.rays = [];
    for (let i = 0; i < 6; i++) { const q = E.add(root, gQuad(T.W * 0.07, T.H * 0.9), mat(Object.assign({}, rm))); q.pos = [(-0.4 + i * 0.16) * T.W, 0.05, (rand(-0.3, 0.2)) * T.D]; q.rot = [0, rand(-0.4, 0.4), 0.12]; env.rays.push(q); }
  }
  env.setWeather = rain => { env.raining = !!rain; };
  env.setHour = (hour) => {
    if (!env.hourDriven) { S.lights = (env.lights || []).map(l => Object.assign({}, l, { int: env.lightsOff ? l.int * 0.15 : l.int })); S.night = 0; return; }
    const sun = sunFromTime(hour, env.outdoor);
    S.sunDir = sun.dir; S.sunCol = sun.sunCol; S.skyTop = sun.skyTop; S.skyHor = sun.skyHor;
    const d = sun.day; S.night = 1 - d;
    const mh = ((hour + 12) % 24 - 6) / 12; S.moonDir = v3.norm([Math.sin(lerp(-1.2, 1.2, mh)) * 0.7, Math.max(0.15, Math.sin(clamp(mh, 0, 1) * PI)), -0.6]);
    if (d < 0.25) { const mf = (0.25 - d) / 0.25; S.sunDir = S.moonDir; S.sunCol = v3.add(S.sunCol, v3.scale([0.16, 0.2, 0.34], mf * (env.outdoor ? 1 : 0.7))); }
    if (env.raining) { S.sunCol = v3.scale(S.sunCol, 0.35); S.skyTop = mixc(S.skyTop, [0.25, 0.27, 0.3], 0.7); S.skyHor = mixc(S.skyHor, [0.4, 0.42, 0.45], 0.7); S.cloud = 1; } else if (env.outdoor) S.cloud = 0.8;
    if (env.outdoor) { S.sky = mixc([0.03, 0.04, 0.09], mixc(sun.skyTop, sun.skyHor, 0.4), 1); S.ground = mixc([0.02, 0.02, 0.02], [0.18, 0.2, 0.1], d); S.fogCol = mixc(sun.skyHor, [0.02, 0.02, 0.04], 1 - d); S.bg = S.fogCol; S.exposure = lerp(1.6, 1.0, d); }
    else {
      S.sky = mixc([0.06, 0.07, 0.12], [0.55, 0.55, 0.6], d); S.ground = mixc([0.05, 0.04, 0.04], [0.32, 0.24, 0.17], d); S.exposure = lerp(1.4, 1.0, d);
      S.sunCol = v3.scale(S.sunCol, 0.85);
      if (env.windowPane) env.windowPane.mat.color = v3.scale(mixc([0.04, 0.05, 0.12], mixc(sun.skyHor, [1.4, 1.5, 1.6], 0.5), d), 1.8);
    }
    const night = 1 - d; const L = (env.lights || []).map(l => Object.assign({}, l));
    if (L[0] && !env.outdoor) { L[0].int = env.lightsOff ? 0.05 : lerp(0.4, 4.0, night); }
    if (env.lampShade) env.lampShade.mat.emissive = v3.scale([1, 0.75, 0.45], env.lightsOff ? 0.05 : night * 2.5 + 0.2);
    if (env.lightsOff && !env.outdoor) { S.exposure *= 0.55; S.sunCol = v3.scale(S.sunCol, 0.6); }
    S.lights = L;
  };
  env.update = (dt, t) => {
    for (const f of env.fx) { if (!f) continue; for (let i = 0; i < f.n; i++) { const r = f.step(f.st[i], t, dt); f.data.set(r, i * 4); } E.R.setInstances(f.mesh, f.data, f.n); }
    if (env.shafts) env.shafts.forEach((q, i) => { q.mat.opacity = (1 - (env.S.night || 0)) * (env.lightsOff ? 0.3 : 1) * (0.035 + 0.015 * Math.sin(t * 0.3 + i)); });
    if (env.rays) env.rays.forEach((q, i) => { q.mat.opacity = (0.04 + 0.03 * Math.sin(t * 0.5 + i * 1.7)) * (env.lightsOff ? 0.2 : 1); q.pos[0] += Math.sin(t * 0.2 + i) * dt * 0.01; });
    if (env.bubbles) { const b = env.bubbles; for (let i = 0; i < b.n; i++) { const s = b.seeds[i]; const ph = (t * (0.15 + s * 0.1) + s) % 1; const k = i * 4; b.data[k] = b.src[0] + Math.sin(t * 3 + i) * 0.01 + (s - 0.5) * 0.03; b.data[k + 1] = b.src[1] + ph * b.H; b.data[k + 2] = b.src[2] + Math.cos(t * 2.3 + i) * 0.01; b.data[k + 3] = 0.003 + s * 0.006; } E.R.setInstances(b.mesh, b.data, b.n); }
  };
  env.dispose = () => E.dispose();
  return env;
}
