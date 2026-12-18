'use strict';
/* ===== Hands-on 3D interactions: every care action is performed in the scene ===== */
const SKIN = '#e9b996';
/* ---------- props (real-world metres) ---------- */
const Props = {
  hand(E, open = true) {
    const n = new Node('hand'); const sk = mat({ color: lin(SKIN), rough: 0.6, sss: 0.45 });
    E.add(n, gEllipsoid(0.045, 0.014, 0.04, 16, 10), sk);
    for (let i = 0; i < 4; i++) { const z = -0.027 + i * 0.018; const L = [0.07, 0.078, 0.074, 0.058][i]; const f = E.add(n, geoXform(gCapsule(0.0075, 0.0085, L, 8, 3), m4.trs([0, 0, 0], [0, 0, -PI / 2])), sk); f.pos = [0.035, 0, z]; f.rot = [0, (i - 1.5) * 0.06, open ? -0.08 : -1.2]; }
    const th = E.add(n, geoXform(gCapsule(0.009, 0.01, 0.055, 8, 3), m4.trs([0, 0, 0], [0, 0, -PI / 2])), sk); th.pos = [0.0, -0.004, 0.04]; th.rot = [0, -0.9, -0.2];
    return n;
  },
  cup(E, color) { const n = new Node('scoop'); E.add(n, gLathe([[0, 0], [0.035, 0], [0.035, 0], [0.04, 0.07], [0.04, 0.07], [0.036, 0.07], [0.036, 0.07], [0.032, 0.006], [0.032, 0.006], [0, 0.006]], 24), mat({ color: lin('#d8dde2'), metal: 0.85, rough: 0.25 })); const f = E.add(n, gCylinder(0.031, 0.034, 0.05, 20), mat({ color: lin(color), rough: 0.85, bump: 3, bumpScale: [80, 80], bumpStr: 0.6 })); f.pos = [0, 0.008, 0]; n.fill = f; return n; },
  jug(E) { const n = new Node('jug'); E.add(n, gLathe([[0, 0], [0.05, 0], [0.05, 0], [0.055, 0.12], [0.04, 0.17], [0.04, 0.17], [0.036, 0.17], [0.036, 0.17], [0, 0.17]], 24), mat({ color: lin('#bfe0f0'), opacity: 0.45, transparent: true, rough: 0.05, clear: 1, castShadow: false })); E.add(n, gCylinder(0.046, 0.05, 0.1, 20), mat({ color: lin('#4aa8d8'), opacity: 0.6, transparent: true, rough: 0.05, clear: 1, castShadow: false })).pos = [0, 0.01, 0]; const sp = E.add(n, geoXform(gCylinder(0.012, 0.006, 0.05, 10, false), m4.trs([0, 0, 0], [0, 0, -1.1])), mat({ color: lin('#bfe0f0'), opacity: 0.5, transparent: true })); sp.pos = [0.04, 0.16, 0]; return n; },
  brush(E) { const n = new Node('brush'); E.add(n, gRoundBox(0.12, 0.018, 0.04, 0.008, 2), mat({ color: lin('#9a5a2a'), rough: 0.4, clear: 0.5 })).pos = [-0.05, 0.02, 0]; const br = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) br.push(geoXform(gCylinder(0.003, 0.002, 0.018, 4, false), m4.trs([-0.02 + i * 0.012, -0.004, -0.012 + j * 0.012], [PI, 0, 0]))); E.add(n, geoMerge(br), mat({ color: lin('#3a2a20'), rough: 0.9 })); E.add(n, gRoundBox(0.08, 0.012, 0.04, 0.005, 2), mat({ color: lin('#c87a3a'), rough: 0.5 })).pos = [0, 0.006, 0]; return n; },
  sponge(E, color = '#e8d040') { const n = new Node('sponge'); E.add(n, gRoundBox(0.1, 0.04, 0.065, 0.015, 3), mat({ color: lin(color), rough: 1, bump: 3, bumpScale: [60, 60], bumpStr: 1.2 })).pos = [0, 0.02, 0]; E.add(n, gRoundBox(0.1, 0.012, 0.065, 0.004, 2), mat({ color: lin('#3a9a4a'), rough: 0.9 })).pos = [0, 0.045, 0]; return n; },
  broom(E) { const n = new Node('broom'); E.add(n, gCylinder(0.012, 0.012, 1.1, 8), mat({ color: lin('#b8864a'), rough: 0.6 })).pos = [0, 0.12, 0]; E.add(n, gLathe([[0, 0], [0.12, 0], [0.12, 0], [0.04, 0.14], [0.04, 0.14], [0, 0.14]], 16), mat({ color: lin('#d8b860'), rough: 1, bump: 5, bumpScale: [4, 40], bumpStr: 1 })); return n; },
  tongs(E) { const n = new Node('tongs'); const m = mat({ color: lin('#c0c4c8'), metal: 0.9, rough: 0.3 }); for (const s of [1, -1]) { const b = E.add(n, gRoundBox(0.3, 0.006, 0.012, 0.002, 1), m); b.pos = [-0.15, 0.004 * s, 0.01 * s]; b.rot = [0, s * 0.04, 0]; } return n; },
  wand(E) { const n = new Node('wand'); E.add(n, geoXform(gCylinder(0.005, 0.004, 0.6, 6), m4.trs([0, 0, 0])), mat({ color: lin('#7a5a3a'), rough: 0.6 })).pos = [0, 0.25, 0]; const f = new Node('feather'); n.add(f); for (let i = 0; i < 3; i++) E.add(f, geoXform(gEllipsoid(0.05, 0.004, 0.012, 10, 6), m4.trs([0.03, 0, 0], [0, i * 1.1, 0.3])), mat({ color: lin(['#e04080', '#40a0e0', '#f0c020'][i]), rough: 0.8, doubleSided: true })); n.feather = f; return n; },
  laser(E, r) { const n = new Node('laser'); E.add(n, gCylinder(r, r, 0.001, 20), mat({ unlit: true, color: [1, 1, 1], emissive: [6, 0.2, 0.2], castShadow: false })); const g = E.add(n, gCylinder(r * 3, r * 3, 0.0005, 20), mat({ unlit: true, color: [1, 0.1, 0.1], opacity: 0.25, transparent: true, additive: true, castShadow: false })); return n; },
  spray(E) { const n = new Node('spray'); E.add(n, gLathe([[0, 0], [0.035, 0], [0.035, 0], [0.035, 0.12], [0.02, 0.15], [0.02, 0.15], [0, 0.15]], 20), mat({ color: lin('#6ac0e8'), opacity: 0.7, transparent: true, rough: 0.1, clear: 1, castShadow: false })); const h = E.add(n, gRoundBox(0.05, 0.04, 0.03, 0.008, 2), mat({ color: lin('#e8e8e8'), rough: 0.4 })); h.pos = [0.01, 0.17, 0]; E.add(n, gRoundBox(0.012, 0.05, 0.02, 0.004, 1), mat({ color: lin('#e85a2a'), rough: 0.5 })).pos = [-0.012, 0.13, 0]; return n; },
  tub(E, R, H) { const n = new Node('tub'); E.add(n, gLathe([[0, 0], [R * 0.9, 0], [R * 0.9, 0], [R, H], [R, H], [R * 0.93, H], [R * 0.93, H], [R * 0.84, H * 0.08], [R * 0.84, H * 0.08], [0, H * 0.08]], 32), mat({ color: lin('#f4f4f4'), rough: 0.2, clear: 0.8 })); const w = E.add(n, gCylinder(R * 0.92, R * 0.92, 0.002, 32), mat({ water: true, color: lin('#6ab8d8'), opacity: 0.5, transparent: true, rough: 0.05, bumpScale: [20, 20], castShadow: false })); w.pos = [0, H * 0.6, 0]; return n; },
  bucket(E) { const n = new Node('bucket'); E.add(n, gLathe([[0, 0], [0.11, 0], [0.11, 0], [0.13, 0.25], [0.13, 0.25], [0.12, 0.25], [0.12, 0.25], [0.1, 0.01], [0.1, 0.01], [0, 0.01]], 24), mat({ color: lin('#3a7ad8'), rough: 0.4 })); return n; },
  treat(E) { return E.add(new Node('t'), gRoundBox(0.014, 0.01, 0.014, 0.003, 2), mat({ color: lin('#b0703a'), rough: 0.8 })); },
  tool(E, kind) {
    const n = new Node('tool'); const steel = mat({ color: lin('#c8ccd0'), metal: 0.9, rough: 0.25 }), blk = mat({ color: lin('#1a1a1a'), rough: 0.5 });
    if (kind === 'stethoscope') { E.add(n, gCylinder(0.02, 0.02, 0.008, 20), steel); E.add(n, gTube([[0, 0.01, 0], [0, 0.12, 0.02], [0.05, 0.25, 0.1], [0.1, 0.4, 0.15]], 0.004, 6), blk); }
    else if (kind === 'thermometer') { E.add(n, geoXform(gCylinder(0.004, 0.005, 0.12, 8), m4.trs([0, 0, 0], [0, 0, -PI / 2])), mat({ color: lin('#f0f0f0'), rough: 0.3 })); E.add(n, gRoundBox(0.03, 0.012, 0.02, 0.004, 1), mat({ unlit: true, color: [1, 1, 1], emissive: [0.2, 0.8, 0.4] })).pos = [-0.11, 0, 0]; }
    else if (kind === 'otoscope') { E.add(n, gCylinder(0.012, 0.014, 0.1, 10), blk).pos = [0, -0.1, 0]; E.add(n, geoXform(gCylinder(0.01, 0.003, 0.04, 10), m4.trs([0, 0, 0], [0, 0, -PI / 2])), steel); }
    else if (kind === 'blood') { E.add(n, geoXform(gCylinder(0.007, 0.007, 0.07, 10), m4.trs([0, 0, 0], [0, 0, -PI / 2])), mat({ color: lin('#e8eef0'), opacity: 0.6, transparent: true })); E.add(n, geoXform(gCylinder(0.006, 0.006, 0.03, 8), m4.trs([-0.04, 0, 0], [0, 0, -PI / 2])), mat({ color: lin('#a01020'), rough: 0.3 })); E.add(n, geoXform(gCylinder(0.0008, 0.0008, 0.03, 4), m4.trs([0.03, 0, 0], [0, 0, -PI / 2])), steel); }
    else if (kind === 'xray') { E.add(n, gRoundBox(0.35, 0.02, 0.25, 0.01, 2), mat({ color: lin('#2a3a4a'), rough: 0.4, metal: 0.4 })); E.add(n, gRoundBox(0.3, 0.004, 0.2, 0.002, 1), mat({ unlit: true, color: [1, 1, 1], emissive: [0.3, 1.2, 0.6], opacity: 0.6, transparent: true })).pos = [0, -0.012, 0]; }
    else if (kind === 'ultrasound') { E.add(n, gRoundBox(0.03, 0.08, 0.02, 0.008, 2), mat({ color: lin('#e8e8e8'), rough: 0.4 })); E.add(n, gTube([[0, 0.04, 0], [0.02, 0.15, 0.05], [0.1, 0.3, 0.1]], 0.004, 6), blk); }
    else if (kind === 'skin') { E.add(n, gRoundBox(0.09, 0.008, 0.012, 0.003, 1), mat({ color: lin('#3a6ad8'), rough: 0.4 })); E.add(n, gRoundBox(0.03, 0.002, 0.01, 0.001, 1), steel).pos = [0.055, 0, 0]; }
    else if (kind === 'fecal' || kind === 'water') { E.add(n, gLathe([[0, 0], [0.012, 0], [0.012, 0], [0.012, 0.08], [0.012, 0.08], [0, 0.08]], 12), mat({ color: lin(kind === 'water' ? '#8ad0f0' : '#e0e0e0'), opacity: 0.6, transparent: true, rough: 0.05 })); }
    else if (kind === 'visual') { E.add(n, gTorus(0.04, 0.005, 24, 6), mat({ color: lin('#2a2a2a'), rough: 0.4 })); E.add(n, gCylinder(0.04, 0.04, 0.002, 24), mat({ color: lin('#dff0ff'), opacity: 0.25, transparent: true, clear: 1, rough: 0.02 })); E.add(n, geoXform(gCylinder(0.006, 0.006, 0.1, 8), m4.trs([0.04, 0, 0], [0, 0, -PI / 2])), mat({ color: lin('#2a2a2a') })); }
    else return Props.hand(E);
    return n;
  },
};
/* ---------- base interaction ---------- */
class Inter {
  constructor(g, name, arg, opts = {}) {
    this.g = g; this.name = name; this.arg = arg; this.opts = opts; this.sc = g.scene; this.E = this.sc.env.builder; this.actor = this.sc.actor; this.pet = this.sc.pet; this.rig = this.sc.rig;
    this.root = new Node('inter'); this.sc.env.root.add(this.root); this.prog = 0; this.parts = []; this.held = false; this.t = 0; this.hint = ''; this.eatClicks = true; this.noCmd = true; this.extra = [];
    this.petScale = (this.rig.root.scl && this.rig.root.scl[0]) || 1;
  }
  ray(e) { return this.g.R.ray(e.clientX, e.clientY); }
  ground(e, y) { const r = this.ray(e); const fy = y ?? this.sc.env.floorY; if (Math.abs(r.d[1]) < 1e-5) return null; const t = (fy - r.o[1]) / r.d[1]; if (t <= 0) return null; const b = this.sc.env.bounds; const k = 0.15 * (b[1] - b[0]); return [clamp(r.o[0] + r.d[0] * t, b[0] - k, b[1] + k), fy, clamp(r.o[2] + r.d[2] * t, b[2] - k, b[3] + k)]; }
  center() { return this.rig.kind === 'snake' ? this.rig.head.worldPos() : v3.add(this.actor.pos, v3.scale(this.rig.center, this.petScale)); }
  radius() { return (this.rig.dims.radius * 0.85 + 0.01) * this.petScale; }
  radii() { const d = this.rig.dims, k = this.petScale; if (this.rig.kind === 'snake') { const r = this.rig.P.r * 3; return [r, r, r]; } return [Math.max(0.02, d.length * k * 0.36), Math.max(0.015, d.height * k * 0.4), Math.max(0.015, Math.min(d.length * 0.3, d.height * 0.42) * k)]; }
  petHit(e) { const r = this.ray(e); const c = this.center(); const R = this.radii(); const yaw = this.rig.kind === 'snake' ? 0 : this.actor.yaw; const cs = Math.cos(yaw), sn = Math.sin(yaw);
    const toL = v => [(v[0] * cs - v[2] * sn) / R[0], v[1] / R[1], (v[0] * sn + v[2] * cs) / R[2]]; const o = toL(v3.sub(r.o, c)), d = toL(r.d);
    const a = v3.dot(d, d), b = v3.dot(o, d), cc = v3.dot(o, o) - 1; const disc = b * b - a * cc; if (disc < 0) return null; const t = (-b - Math.sqrt(disc)) / a; if (t < 0) return null;
    const p = v3.add(r.o, v3.scale(r.d, t)); const lp = v3.add(o, v3.scale(d, t)); const ln = [lp[0] / R[0], lp[1] / R[1], lp[2] / R[2]]; const n = v3.norm([ln[0] * cs + ln[2] * sn, ln[1], -ln[0] * sn + ln[2] * cs]); return { p, n }; }
  down(e) { this.held = true; this.lastE = e; if (this.onDown) return this.onDown(e) !== false; return true; }
  move(e, drag) { this.lastE = e; return this.onMove ? this.onMove(e, drag && this.held) === true : false; }
  up(e) { this.held = false; this.onUp && this.onUp(e); }
  add(node) { this.root.add(node); return node; }
  particle(pos, vel, color, size, life, grav = 9.8, opts = {}) {
    if (this.parts.length > 220) return null; if (!this._pm) this._pm = this.E.mesh(gSphere(6, 4));
    const n = new Node('pt', this._pm, mat(Object.assign({ color: lin(color), rough: 0.6, castShadow: false }, opts))); n.pos = pos.slice(); n.scl = [size, size * (opts.flat || 1), size]; this.root.add(n);
    const pt = { n, vel: vel.slice(), life, grav, floor: opts.floor ?? this.sc.env.floorY, stick: opts.stick, follow: opts.follow }; this.parts.push(pt); return pt;
  }
  updateParts(dt) {
    for (const p of this.parts) { p.life -= dt; if (p.follow) { p.n.pos = v3.add(this.center(), p.follow); } else { p.vel[1] -= p.grav * dt; p.n.pos = v3.add(p.n.pos, v3.scale(p.vel, dt)); if (p.n.pos[1] < p.floor) { p.n.pos[1] = p.floor; p.vel = [0, 0, 0]; p.grav = 0; } } if (p.n.mat.transparent) p.n.mat.opacity = Math.max(0, Math.min(p.n.mat.opacity, p.life)); if (p.life <= 0) this.root.remove(p.n); }
    this.parts = this.parts.filter(p => p.life > 0);
  }
  update(dt) { this.t += dt; if (this.skip) this.prog = 1; else this.step && this.step(dt); this.updateParts(dt); if (this.prog >= 1 && !this.finishing) { this.finishing = true; if (this.outro) this.outroT = this.outro(); else this.done(); } if (this.outroT !== undefined) { this.outroT -= dt; if (this.outroT <= 0) { this.outroT = undefined; this.done(); } } }
  done() { const g = this.g; if (g.inter === this) g.inter = null; this.cleanup(); this.onDone && this.onDone(); g._noCmd = this.noCmd; try { g.doAction(this.name, this.arg); } finally { g._noCmd = false; } this.after && this.after(); g.ui && g.ui.renderHUD(); }
  cancel() { if (this.g.inter === this) this.g.inter = null; this.cleanup(); this.onCancel && this.onCancel(); }
  cleanup() { this.sc.env.root.remove(this.root); for (const n of this.extra) this.sc.env.root.remove(n); const a = this.actor; if (['petted', 'lure', 'fetch', 'held', 'tub', 'roll', 'leash', 'lookTreat', 'goToy', 'playToy'].includes(a.state)) { a.state = 'idle'; a.timer = 1; } a.onPounce = a.onFetch = a.onLeashArrive = a.onToyDone = null; a.eyesHalf = false; if (!this.keepLift) a.liftTarget = 0; }
}
const foodColor = id => FOOD_COLOR[id] || (id && id.startsWith('meal_') ? '#c8783a' : '#8a5a2a');
function bowlPos(b) { if (!b) return null; return b.worldPos && b.world ? b.worldPos() : b.pos; }
/* ---------- interaction factories ---------- */
const INTERACTIONS = {
  feed(g, arg) {
    const sc = g.scene, sp = sc.sp; const it = ITEM_BY_ID[arg]; if (!it) return null;
    if (dietMatch(sp, sc.v, it) === 'no') return null; // refusal handled instantly
    if (sp.kind === 'fish' || (sp.aquatic && sc.env.swim)) return INTERACTIONS._sprinkle(g, arg);
    if (sp.kind === 'snake') return INTERACTIONS._tongs(g, arg);
    if (!(sc.env.spots.foodBowl instanceof Node)) return INTERACTIONS._sprinkle(g, arg);
    return INTERACTIONS._pour(g, 'feed', arg, sc.env.spots.foodBowl, foodColor(arg), `Hold down to pour ${it.name} into the bowl`);
  },
  water(g) { const sc = g.scene; if (!sc.env.spots.waterBowl) return null; return INTERACTIONS._pour(g, 'water', null, sc.env.spots.waterBowl, '#5ab0e0', 'Hold down to pour fresh water'); },
  _pour(g, name, arg, bowl, color, hint) {
    const I = new Inter(g, name, arg); const E = I.E; const bp = bowlPos(bowl) || I.actor.pos; const water = name === 'water';
    const br = bowl && bowl.children && bowl.children[0] && bowl.children[0].mesh ? bowl.children[0].mesh.radius * 0.9 : 0.08; const s = clamp(br / 0.1, 0.35, 2.2);
    const holder = I.add(new Node('holder')); holder.scl = [s, s, s]; const prop = water ? Props.jug(E) : Props.cup(E, color); holder.add(prop); const hand = Props.hand(E, false); hand.pos = [-0.05, 0.08, -0.03]; hand.rot = [PI / 2, 0, 0.3]; holder.add(hand);
    const top = bp[1] + br * 0.5 + 0.17 * s; I.focus = () => bp; holder.pos = [bp[0] - 0.06 * s, top, bp[2]]; I.hint = '🫳 ' + hint; I.noCmd = false;
    const p = I.pet; p.bowl = p.bowl || { item: null, food: 0, water: 0.5 }; const key = water ? 'water' : 'food'; const start = water ? p.bowl.water : 0; let fill = start; I.tilt = 0;
    if (!water) { p.bowl.item = arg; p.bowl.food = 0; g.syncBowls(); }
    I.step = dt => {
      const want = I.held ? -1.7 : 0; I.tilt = lerp(I.tilt, want, Math.min(1, dt * 6)); prop.rot = [0, 0, I.tilt]; holder.pos[1] = top + Math.sin(I.t * 2) * 0.005;
      if (I.held && I.tilt < -1.1) { fill = Math.min(1, fill + dt * 0.45); p.bowl[key] = fill; g.syncBowls(); if (prop.fill) prop.fill.scl = [1, Math.max(0.05, 1 - fill), 1];
        const lip = m4.point(prop.world, water ? [0.06, 0.17, 0] : [0.04, 0.07, 0]);
        for (let i = 0; i < (water ? 3 : 2); i++) I.particle(lip, [rand(0.05, 0.25) * s, rand(-0.1, 0.1), rand(-0.1, 0.1) * s], water ? '#6ac0f0' : color, (water ? 0.004 : 0.006) * s, water ? 0.45 : 1.2, 9.8, water ? { opacity: 0.7, transparent: true, clear: 1, rough: 0.05, floor: bp[1] + br * 0.25 } : { floor: bp[1] + br * 0.3, flat: 0.6 });
        if (Math.random() < 0.15 && g.data.settings.sound) { AudioFX.init(g); water ? AudioFX.noise(0.15, 1200, 0.8, 0.03) : AudioFX.crunch(); } }
      I.prog = (fill - start) / Math.max(0.05, 1 - start);
    };
    return I;
  },
  _sprinkle(g, arg) {
    const I = new Inter(g, 'feed', arg); const E = I.E; const sc = g.scene; const sw = sc.env.swim; const fish = sc.rig.kind === 'fish'; const wy = sw ? sw.y[1] + 0.05 : sc.env.floorY + 0.3; const hand = I.add(Props.hand(E, false)); hand.rot = [PI, 0, 0]; I.hint = sw || fish ? '🤏 Click above the water to sprinkle food (3 pinches)' : `🤏 Click the ground to drop ${ITEM_BY_ID[arg] ? ITEM_BY_ID[arg].name : 'food'} near your pet (3 portions)`; let n = 0;
    const pickP = e => { let p = I.ground(e, wy); if (!p && sw) { const r = I.ray(e); const b = sc.env.bounds; if (Math.abs(r.d[2]) > 1e-4) { const t = -r.o[2] / r.d[2]; if (t > 0) p = [clamp(r.o[0] + r.d[0] * t, b[0], b[1]), wy, 0]; } } return p; };
    I.onMove = e => { const p = pickP(e); if (p) hand.pos = [p[0], wy + 0.06, p[2]]; return false; };
    I.onDown = e => { const p = pickP(e); if (!p) return true; hand.pos = [p[0], wy + 0.06, p[2]]; n++; I.prog = n / 3; if (fish) I.actor.spawnFlakes(p); else for (let i = 0; i < 4; i++) I.particle([p[0] + rand(-0.01, 0.01), wy, p[2] + rand(-0.01, 0.01)], [rand(-0.03, 0.03), -0.05, rand(-0.03, 0.03)], foodColor(arg), sw ? 0.006 : 0.008, sw ? 6 : 5, sw ? 0.05 : 6, { floor: sc.env.floorY + 0.004 }); if (!fish) { I.actor.target = [p[0], p[2]]; I.actor.state = 'call'; I.actor.timer = 5; } return true; };
    I.noCmd = fish; I.step = dt => { hand.rot = [PI, 0, Math.sin(I.t * 8) * 0.1]; };
    return I;
  },
  _tongs(g, arg) {
    const I = new Inter(g, 'feed', arg); const E = I.E; const sc = g.scene; const a = I.actor; const r = sc.rig.P.r;
    const tg = I.add(Props.tongs(E)); const prey = new Node('prey', E.mesh(gEllipsoidX(r * 1.6, r * 0.8, r * 0.85, 12, 8)), mat({ color: lin(arg === 'rat_ft' ? '#8a7a70' : '#c8b8b0'), rough: 0.9, bump: 3, bumpScale: [30, 30], bumpStr: 0.3 })); sc.env.root.add(prey); I.extra.push(prey);
    const b = sc.env.bounds; prey.pos = [lerp(b[0], b[1], 0.7), sc.env.floorY + r * 2, lerp(b[2], b[3], 0.7)]; I.focus = () => prey.pos; I.hint = '🥢 Move the tongs to offer the prey near your snake\'s head (never by hand!)'; I.eatClicks = false;
    I.onMove = e => { const p = I.ground(e, sc.env.floorY + r * 2); if (p) prey.pos = p; return false; };
    I.step = dt => { tg.pos = v3.add(prey.pos, [0, r * 0.5, 0]); tg.rot = [0, Math.atan2(-(g.cam.pos[2] - prey.pos[2]), g.cam.pos[0] - prey.pos[0]) + PI, -0.3];
      prey.pos[1] = sc.env.floorY + r * 2 + Math.sin(I.t * 3) * r * 0.3; const head = sc.rig.head.worldPos(); const d = v3.dist(head, prey.pos);
      if (d < sc.rig.P.headL * 6 && a.state !== 'hunt' && !I.struck) { a.prey = prey; a.state = 'hunt'; }
      if (a.state !== 'hunt' && !a.prey && a.bulge >= 0 && !I.struck) { I.struck = true; I.prog = 1; } };
    I.onDone = I.onCancel = () => { a.prey = null; if (a.state === 'hunt') { a.state = 'idle'; a.timer = 1; } }; I.after = () => { I.pet.bowl.food = 0; g.syncBowls(); };
    return I;
  },
  pet(g, arg, opts = {}) { return INTERACTIONS._stroke(g, 'pet', Props.hand(g.scene.env.builder, true), opts.auto ? null : '🤚 Drag across your pet to stroke it', opts.auto, (I, hit) => { I.actor.state = I.rig.kind === 'quad' || I.rig.kind === 'bird' ? 'petted' : I.actor.state; I.actor.timer = 0.6; }, 3); },
  groom(g) { const sc = g.scene; const col = (sc.v && sc.v.c1) || '#8a6a4a'; return INTERACTIONS._stroke(g, 'groom', Props.brush(sc.env.builder), '🪮 Drag the brush along your pet\'s coat', false, (I, hit) => { I.actor.state = 'petted'; I.actor.timer = 0.6; if (Math.random() < 0.35) I.particle(hit.p, [rand(-0.1, 0.1), 0.05, rand(-0.1, 0.1)], col, 0.0035, 1.5, 1.5, { flat: 0.3 }); }, 4); },
  _stroke(g, name, prop, hint, auto, onStroke, distMul) {
    const I = new Inter(g, name, null); I.add(prop); I.hint = hint || `🤚 Petting ${I.pet.name}… (drag across them to keep stroking)`; let last = null, dist = 0; const L = I.rig.dims.length * I.petScale; const need = L * distMul;
    const off = I.radii()[1] * 0.2 + 0.008; const place = (hit) => { prop.pos = v3.add(hit.p, v3.scale(hit.n, off)); const yaw = Math.atan2(-hit.n[2], hit.n[0]); prop.rot = [0, yaw + PI, Math.asin(clamp(hit.n[1], -1, 1)) - PI / 2]; };
    if (auto) { I.eatClicks = false; I.step = dt => { const a = I.actor; const t = (I.t * 0.8) % 1; const f = [Math.cos(a.yaw), 0, -Math.sin(a.yaw)]; const c = I.center(); const top = v3.add(c, [0, I.radii()[1] * 0.95, 0]); const p = v3.add(top, v3.scale(f, (0.5 - t) * L * 0.5)); place({ p, n: [0, 1, 0] }); prop.rot = [0, a.yaw + PI, 0]; if (I.rig.kind !== 'fish' && I.rig.kind !== 'snake') { a.state = 'petted'; a.timer = 0.5; } I.prog = I.t / 1.8; if (Math.random() < 0.04) g.ui.emote(a, '💕'); }; return I; }
    I.onMove = (e, drag) => { const hit = I.petHit(e); if (hit) { place(hit); if (drag) { if (last) dist += v3.dist(last, hit.p); last = hit.p; I.prog = dist / need; onStroke(I, hit); if (Math.random() < 0.03) g.ui.emote(I.actor, name === 'pet' ? '💕' : '✨'); } return drag; } last = null; const gp = I.ground(e); if (gp) { prop.pos = [gp[0], gp[1] + I.radius() * 0.6, gp[2]]; prop.rot = [0, 0, 0]; } return false; };
    I.onDown = e => !!I.petHit(e); I.onUp = () => { last = null; };
    return I;
  },
  clean(g) {
    const sc = g.scene; const E = sc.env.builder; const I = new Inter(g, 'clean', null); const aq = sc.env.type === 'aquarium'; const big = ['room', 'aviary', 'pasture', 'garden', 'jungle', 'clinic'].includes(sc.env.type);
    let prop; if (aq) { prop = new Node('siphon'); E.add(prop, gCylinder(0.025, 0.025, 0.18, 14, false), mat({ color: lin('#e0f0f4'), opacity: 0.4, transparent: true, clear: 1, castShadow: false })); E.add(prop, gTube([[0, 0.18, 0], [0, 0.4, 0], [0.2, 0.55, 0.1]], 0.006, 6), mat({ color: lin('#2a5a3a'), rough: 0.5 })); } else prop = big ? Props.broom(E) : Props.sponge(E, '#e8d040');
    I.add(prop); const b = sc.env.bounds; const span = Math.hypot(b[1] - b[0], b[3] - b[2]); let dist = 0, last = null; const R = big ? 0.25 : Math.max(0.03, span * 0.07);
    I.hint = aq ? '🫧 Drag the gravel vacuum across the bottom' : big ? '🧹 Drag the broom over the mess to sweep up' : '🧽 Drag the sponge over the mess to scrub the enclosure';
    const sweep = p => { const mess = (sc.mess || []); for (const m of mess.slice()) if (Math.hypot(m.pos[0] - p[0], m.pos[2] - p[2]) < R) { sc.env.root.remove(m); mess.splice(mess.indexOf(m), 1); for (let i = 0; i < 6; i++) I.particle(m.pos, [rand(-0.3, 0.3), rand(0.3, 0.8), rand(-0.3, 0.3)], '#b8a888', 0.008, 0.8, 3, { opacity: 0.5, transparent: true }); } };
    I.onMove = (e, drag) => { const p = I.ground(e); if (!p) return drag; prop.pos = [p[0], p[1] + (aq ? 0.005 : 0), p[2]]; if (drag) { prop.rot = [Math.sin(I.t * 14) * 0.15, 0, 0]; if (last) dist += v3.dist(last, p); last = p; sweep(p); if (Math.random() < 0.4) I.particle([p[0], p[1] + 0.01, p[2]], [rand(-0.2, 0.2), aq ? 0.3 : 0.4, rand(-0.2, 0.2)], aq ? '#e8f4ff' : '#c8c0b0', aq ? 0.004 : 0.006, aq ? 1.5 : 0.6, aq ? -0.2 : 2, { opacity: 0.6, transparent: true }); I.prog = Math.min(dist / (span * 1.2), (sc.mess || []).length ? 0.95 : 1); } return drag; };
    I.onUp = () => { last = null; }; I.onDown = () => true;
    return I;
  },
  play(g, arg) {
    const sc = g.scene; const k = sc.rig.kind;
    if (arg === 'wheel') return null;
    if (k === 'fish') return INTERACTIONS._tap(g, arg);
    if (k === 'quad' && (arg === 'ball' || arg === 'rope') && sc.env.spots.toy) return INTERACTIONS._fetch(g, arg);
    if (k === 'quad' && (!arg || ['wand', 'laser', 'catnip'].includes(arg))) return INTERACTIONS._lure(g, arg);
    return INTERACTIONS._toy(g, arg);
  },
  _tap(g, arg) { const I = new Inter(g, 'play', arg); const hand = I.add(Props.hand(I.E, false)); hand.rot = [0, PI / 2, PI / 2]; const T = I.sc.env.tank; let n = 0; I.hint = '👆 Click the front glass to tap — your fish will follow your finger (×4)';
    I.onMove = e => { const r = I.ray(e); if (!T || Math.abs(r.d[2]) < 1e-4) return false; const t = (T.D / 2 + 0.02 - r.o[2]) / r.d[2]; if (t > 0) hand.pos = v3.add(r.o, v3.scale(r.d, t)); return false; };
    I.onDown = e => { n++; I.prog = n / 4; I.actor.command('call', hand.pos); I.actor.excite = 1; for (let i = 0; i < 5; i++) I.particle(hand.pos, [rand(-0.05, 0.05), rand(0.02, 0.1), -0.05], '#e8f4ff', 0.004, 1, -0.1, { opacity: 0.6, transparent: true }); if (g.data.settings.sound) { AudioFX.init(g); AudioFX.tone(900, 700, 0.05, 'square', 0.03); } return true; };
    return I; },
  _fetch(g, arg) {
    const I = new Inter(g, 'play', arg); const sc = g.scene; const a = I.actor; const ball = sc.env.spots.toy; const hand = I.add(Props.hand(I.E, false)); let throws = 0; let flight = null; let carrying = false; I.hint = '🎾 Click the floor to throw — your pet will fetch it back (×3)';
    const home = () => { const c = g.cam; const b = sc.env.bounds; return [clamp(lerp(c.target[0], c.pos[0], 0.35), b[0], b[1]), sc.env.floorY, clamp(lerp(c.target[2], c.pos[2], 0.35), b[2], b[3])]; };
    I.onDown = e => { if (flight || carrying) return true; const p = I.ground(e); if (!p) return true; const b = sc.env.bounds; p[0] = clamp(p[0], b[0], b[1]); p[2] = clamp(p[2], b[2], b[3]); const h = home(); flight = { a: [h[0], h[1] + 0.6, h[2]], b: [p[0], sc.env.floorY + (ball.radius || 0.05), p[2]], t: 0, dur: 0.7 }; ball._vel = [0, 0, 0]; ball._vy = 0; a.state = 'lookTreat'; a.lookAt3 = p; if (g.data.settings.sound) { AudioFX.init(g); AudioFX.noise(0.12, 900, 1, 0.05); } return true; };
    I.step = dt => { const h = home(); hand.pos = [h[0], h[1] + 0.55, h[2]];
      if (flight) { flight.t += dt / flight.dur; const t = Math.min(1, flight.t); ball.pos = [lerp(flight.a[0], flight.b[0], t), lerp(flight.a[1], flight.b[1], t) + Math.sin(t * PI) * 0.6, lerp(flight.a[2], flight.b[2], t)]; if (t >= 1) { flight = null; ball._vel = [(flight ? 0 : rand(-0.3, 0.3)), 0, rand(-0.3, 0.3)]; ball._vy = 1.2; a.state = 'fetch'; a.fetchTarget = ball.pos; a.onFetch = () => { if (!carrying) { carrying = true; a.fetchTarget = home(); a.onFetch = () => { carrying = false; throws++; I.prog = throws / 3; ball.pos = [a.pos[0], sc.env.floorY + (ball.radius || 0.05), a.pos[2]]; ball._vel = [0, 0, 0]; a.state = 'react'; a.timer = 1; a.excite = 1; g.ui.emote(a, '🐾'); }; } }; } }
      if (a.state === 'fetch' && !carrying) a.fetchTarget = ball.pos;
      if (carrying) { sc.rig.root.updateWorld(null); const sn = sc.rig.jaw ? sc.rig.jaw.worldPos() : sc.rig.head.worldPos(); ball.pos = [sn[0], sn[1], sn[2]]; ball._vel = [0, 0, 0]; ball._vy = 0; } };
    return I;
  },
  _lure(g, arg) {
    const I = new Inter(g, 'play', arg); const sc = g.scene; const a = I.actor; const E = I.E; let lure; const fy = sc.env.floorY; const sz = I.rig.dims.length * I.petScale;
    if (arg === 'laser') lure = I.add(Props.laser(E, Math.max(0.004, sz * 0.02))); else if (arg === 'wand') lure = I.add(Props.wand(E)); else { lure = I.add(Props.hand(E, true)); }
    if (arg === 'catnip') { lure.visible = false; const m = new Node('mouse', E.mesh(gEllipsoidX(0.035, 0.018, 0.02, 14, 8)), mat({ color: lin('#9a9a9a'), rough: 0.9 })); I.add(m); I.toyM = m; }
    let tp = v3.add(a.pos, [sz, 0, 0]); let lastMove = 0; let pounces = 0; I.hint = arg === 'laser' ? '🔴 Move the laser dot around — let your pet catch it (×5)' : arg === 'wand' ? '🪶 Wiggle the feather wand — let your pet pounce (×5)' : '🖐️ Wiggle your hand on the floor — your pet will pounce (×5)'; I.eatClicks = false;
    a.state = 'lure'; a.timer = 999; a.onPounce = () => { if (I.t - (I.lastP ?? -9) < 1.3) return; I.lastP = I.t; pounces++; I.prog = pounces / 5; g.ui.emote(a, '❗'); const b = sc.env.bounds; tp = [clamp(tp[0] + rand(-1, 1) * sz, b[0], b[1]), fy, clamp(tp[2] + rand(-1, 1) * sz, b[2], b[3])]; };
    I.onMove = e => { const p = I.ground(e); if (p) { tp = p; lastMove = I.t; } return false; };
    I.step = dt => { if (I.t - lastMove > 2.5) { tp = v3.add(tp, [Math.cos(I.t * 1.7) * dt * sz, 0, Math.sin(I.t * 1.3) * dt * sz]); const b = sc.env.bounds; tp[0] = clamp(tp[0], b[0], b[1]); tp[2] = clamp(tp[2], b[2], b[3]); }
      const wig = [Math.sin(I.t * 11) * sz * 0.05, 0, Math.cos(I.t * 9) * sz * 0.05]; const lp = v3.add(tp, wig);
      if (arg === 'laser') lure.pos = [lp[0], fy + 0.001, lp[2]]; else if (arg === 'wand') { lure.pos = [lp[0] - 0.3, fy + 0.35, lp[2]]; lure.rot = [0, 0, -0.9]; lure.feather.pos = [0.55, -0.2 + Math.abs(Math.sin(I.t * 6)) * 0.08, 0]; } else if (I.toyM) { I.toyM.pos = [lp[0], fy + 0.018, lp[2]]; } else { lure.pos = [lp[0], fy + 0.015 + Math.abs(Math.sin(I.t * 10)) * 0.02, lp[2]]; lure.rot = [0, I.t, 0]; }
      a.lureTarget = arg === 'wand' ? [lp[0] + 0.25, fy, lp[2]] : lp; if (a.state !== 'lure' && a.state !== 'trick') { a.state = 'lure'; a.timer = 999; } };
    return I;
  },
  _toy(g, arg) {
    const I = new Inter(g, 'play', arg); const sc = g.scene; const a = I.actor; const E = I.E; const sz = Math.max(0.05, I.rig.dims.length * I.petScale); const it = ITEM_BY_ID[arg];
    const n = I.add(new Node('toy')); const col = lin(pick(['#e05050', '#4a90e0', '#50b060', '#e8b030', '#a060d0'])); const m = mat({ color: col, rough: 0.5, clear: 0.3 });
    if (['tunnel', 'bunny_tunnel'].includes(arg)) E.add(n, geoXform(gCylinder(sz * 0.4, sz * 0.4, sz * 1.6, 20, false), m4.trs([0, sz * 0.4, -sz * 0.8], [PI / 2, 0, 0])), Object.assign(mat({ color: col, rough: 0.8, doubleSided: true })));
    else if (['kiddiepool', 'dig_pit', 'digbox'].includes(arg)) { E.add(n, gLathe([[0, 0], [sz * 0.8, 0], [sz * 0.8, 0], [sz * 0.85, sz * 0.2], [sz * 0.85, sz * 0.2], [sz * 0.78, sz * 0.2], [sz * 0.78, sz * 0.2], [0, sz * 0.03]], 28), m); const f = E.add(n, gCylinder(sz * 0.78, sz * 0.78, sz * 0.1, 28), arg === 'kiddiepool' ? mat({ water: true, color: lin('#5ab0d8'), opacity: 0.6, transparent: true, bumpScale: [20, 20] }) : mat({ color: lin('#d8c088'), rough: 1, bump: 3, bumpScale: [40, 40], bumpStr: 1 })); f.pos = [0, sz * 0.04, 0]; }
    else if (['branch', 'rope_swing', 'hammock'].includes(arg)) E.add(n, gTube([[-sz, sz * 0.2, 0], [0, sz * 0.5, 0.1 * sz], [sz, sz * 0.25, 0]], sz * 0.06, 8), mat({ color: lin('#8a6a3a'), rough: 0.9 }));
    else if (['bell', 'shred'].includes(arg)) { E.add(n, gSphere(16, 10), mat({ color: lin('#e0c040'), metal: 0.9, rough: 0.25 })).scl = [sz * 0.15, sz * 0.15, sz * 0.15]; }
    else E.add(n, gRoundBox(sz * 0.6, sz * 0.25, sz * 0.4, sz * 0.05, 2), m).pos = [0, sz * 0.125, 0];
    const b = sc.env.bounds; const f = [Math.cos(a.yaw), 0, -Math.sin(a.yaw)]; const fy = sc.env.floorY; n.pos = [clamp(a.pos[0] + f[0] * sz * 1.6, b[0], b[1]), fy, clamp(a.pos[2] + f[2] * sz * 1.6, b[2], b[3])];
    if (I.rig.kind === 'bird') n.pos[1] = fy;
    I.hint = `${it ? it.emoji : '🧸'} Watch ${I.pet.name} explore the ${it ? it.name : 'toy'}… click the toy to jiggle it`; I.eatClicks = true;
    a.toyTarget = n.pos; a.state = 'goToy'; a.timer = 12; a.onToyDone = () => { I.prog = 1; };
    I.onDown = e => { n.rot = [0, 0, 0.3]; a.excite = 1; g.ui.emote(a, '✨'); return true; };
    I.step = dt => { n.rot = [lerp(n.rot[0], 0, dt * 5), n.rot[1], lerp(n.rot[2], 0, dt * 5)]; if (a.state === 'playToy') n.rot[1] += Math.sin(I.t * 12) * 0.01; if (I.rig.kind !== 'quad' && I.t > 4) I.prog = 1; if (I.t > 14) I.prog = 1; };
    return I;
  },
  train(g) {
    const I = new Inter(g, 'train', null); const sc = g.scene; const a = I.actor; const hand = I.add(Props.hand(I.E, false)); hand.rot = [0, 0, -0.4]; const tr = Props.treat(I.E); tr.pos = [0.1, 0.02, 0]; hand.add(tr);
    let acc = 0, lastA = null; let tp = null; const c0 = () => I.center(); I.hint = '🍬 Hold the treat near your pet and circle it around them to lure a trick'; I.eatClicks = false;
    a.state = 'lookTreat'; a.timer = 999; const R0 = I.radius();
    I.onMove = e => { const p = I.ground(e, c0()[1] + R0 * 0.6); if (p) tp = p; return false; };
    I.step = dt => { const c = c0(); if (!tp) tp = v3.add(c, [R0 * 1.8, R0 * 0.6, 0]); const d = v3.sub(tp, c); const dl = Math.hypot(d[0], d[2]); const lim = R0 * 3; const p = dl > lim ? v3.add(c, [d[0] / dl * lim, d[1], d[2] / dl * lim]) : tp; hand.pos = [p[0] - 0.1, p[1], p[2]];
      a.lookAt3 = p; if (a.state === 'lookTreat') { const ang = Math.atan2(p[2] - c[2], p[0] - c[0]); if (lastA !== null) acc += angDiff(lastA, ang); lastA = ang; I.prog = Math.min(0.95, Math.abs(acc) / (1.7 * PI)); if (Math.abs(acc) >= 1.7 * PI && !I.didTrick) { I.didTrick = true; const types = ['spin', 'beg', 'rollover', 'jump', 'playdead']; const t = I.pet.tricks ? pick(types.slice(0, Math.min(5, 1 + I.pet.tricks))) : 'spin'; a.doTrick(t, 1.6); g.ui.emote(a, '🌟'); I.trickT = 1.7; } }
      if (I.trickT !== undefined) { I.trickT -= dt; if (I.trickT <= 0) { tr.visible = false; g.ui.emote(a, '😋'); I.prog = 1; } } };
    return I;
  },
  walk(g) {
    const I = new Inter(g, 'walk', null); const sc = g.scene; const a = I.actor; const E = I.E; const hand = I.add(Props.hand(E, false)); hand.rot = [PI / 2, 0, -0.4];
    const leashM = E.mesh(gTube(Array.from({ length: 11 }, (_, i) => [0, i * 0.1, 0]), 0.005, 5), true); leashM.center = [0, 0, 0]; leashM.radius = 1e4; const leash = new Node('leash', leashM, mat({ color: lin('#c83a2a'), rough: 0.5 })); I.add(leash); let stops = 0; let lastClick = 0; I.hint = '🦮 Click on the ground to lead your pet on its walk (3 stops)';
    const go = p => { const b = sc.env.bounds; a.leashTarget = [clamp(p[0], b[0], b[1]), sc.env.floorY, clamp(p[2], b[2], b[3])]; a.state = 'leash'; a.timer = 999; lastClick = I.t; };
    a.onLeashArrive = () => { stops++; I.prog = stops / 3; a.state = 'idle'; a.timer = 999; g.ui.emote(a, '🐾'); };
    I.onDown = e => { const p = I.ground(e); if (p) go(p); return true; };
    I.step = dt => { if (a.state !== 'leash' && I.t - lastClick > 3.5) { const b = sc.env.bounds; go([rand(b[0], b[1]), 0, rand(b[2], b[3])]); }
      sc.rig.root.updateWorld(null); const neck = sc.rig.headPivot ? sc.rig.headPivot.worldPos() : I.center(); const tgt = a.leashTarget || a.pos; const dir = v3.norm(v3.sub([tgt[0], 0, tgt[2]], [a.pos[0], 0, a.pos[2]])); const H = Math.max(0.5, Math.min(0.9, sc.rig.dims.height * 2.5));
      const hp = [a.pos[0] + (isNaN(dir[0]) ? 0 : dir[0]) * H * 0.7, sc.env.floorY + H, a.pos[2] + (isNaN(dir[2]) ? 0 : dir[2]) * H * 0.7]; hand.pos = v3.lerp(hand.pos[1] ? hand.pos : hp, hp, Math.min(1, dt * 5));
      const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; const p = v3.lerp(neck, hand.pos, t); p[1] -= Math.sin(t * PI) * H * 0.15; pts.push(p); } g.R.updateMesh(leashM, gTube(pts, 0.005, 5)); };
    return I;
  },
  bath(g) {
    const I = new Inter(g, 'bath', null); const sc = g.scene; const a = I.actor; const L = I.rig.dims.length * I.petScale; const H = Math.max(I.rig.bodyY || 0.1, I.rig.dims.height * 0.5) * I.petScale;
    const tub = I.add(Props.tub(I.E, L * 0.75, H * 0.9)); tub.pos = [a.pos[0], sc.env.floorY, a.pos[2]]; a.state = 'tub'; a.timer = 999; a.liftTarget = H * 0.08;
    const sponge = I.add(Props.sponge(I.E, '#f080a0')); let dist = 0, last = null; I.hint = '🧽 Scrub your pet with the sponge — drag over them to lather up';
    I.onMove = (e, drag) => { const hit = I.petHit(e); if (hit) { sponge.pos = v3.add(hit.p, v3.scale(hit.n, I.radii()[1] * 0.15 + 0.012)); if (drag) { if (last) dist += v3.dist(last, hit.p); last = hit.p; I.prog = Math.min(0.99, dist / (L * 3)); if (Math.random() < 0.6) I.particle(hit.p, [0, 0, 0], '#ffffff', rand(0.006, 0.014) * Math.max(1, L * 2), rand(2, 5), 0, { follow: v3.sub(hit.p, I.center()), opacity: 0.85, transparent: true, clear: 1, rough: 0.05 }); if (dist >= L * 3) I.prog = 1; } return drag; } last = null; return false; };
    I.onDown = e => !!I.petHit(e); I.onUp = () => { last = null; };
    I.outro = () => { a.state = 'shake'; a.timer = 1.3; for (const p of I.parts) { p.follow = null; p.vel = [rand(-1, 1), rand(0.5, 1.5), rand(-1, 1)]; p.grav = 4; p.life = 1; } for (let i = 0; i < 25; i++) I.particle(I.center(), [rand(-1.5, 1.5), rand(0.5, 2), rand(-1.5, 1.5)], '#8ad0f0', 0.004 * Math.max(1, L * 2), 1, 6, { opacity: 0.7, transparent: true }); return 1.4; };
    return I;
  },
  dustbath(g) {
    const I = new Inter(g, 'dustbath', null); const sc = g.scene; const a = I.actor; const spot = sc.env.spots.dust; if (spot) { a.pos[0] = spot[0]; a.pos[2] = spot[2]; } a.state = 'roll'; a.timer = 999; let n = 0; I.hint = '🌫️ Click to sprinkle volcanic dust — watch them roll (×3)';
    I.onDown = () => { n++; I.prog = n / 3; const c = I.center(); for (let i = 0; i < 30; i++) I.particle(v3.add(c, [rand(-0.05, 0.05), 0.08, rand(-0.05, 0.05)]), [rand(-0.25, 0.25), rand(0, 0.4), rand(-0.25, 0.25)], '#d8ccb4', rand(0.004, 0.01), rand(1, 2), 0.3, { opacity: 0.55, transparent: true }); return true; };
    I.step = dt => { if (Math.random() < 0.2) I.particle(I.center(), [rand(-0.1, 0.1), 0.1, rand(-0.1, 0.1)], '#e0d4bc', 0.006, 1, 0.1, { opacity: 0.4, transparent: true }); };
    return I;
  },
  mist(g) {
    const I = new Inter(g, 'mist', null); const sc = g.scene; const bottle = I.add(Props.spray(I.E)); let n = 0; const y = sc.env.floorY + (sc.env.tank ? sc.env.tank.H * 0.7 : 0.4); I.hint = '💦 Click to spray mist into the enclosure (×4)';
    I.onMove = e => { const p = I.ground(e, y); if (p) bottle.pos = v3.add(p, [-0.05, 0, 0.12]); return false; };
    I.onDown = () => { n++; I.prog = n / 4; const nz = m4.point(bottle.world, [0.03, 0.17, 0]); for (let i = 0; i < 40; i++) I.particle(nz, [rand(-0.3, 0.3), rand(-0.6, 0.1), rand(-0.9, -0.3)], '#d8f0ff', rand(0.002, 0.004), rand(1, 2.5), 0.6, { opacity: 0.6, transparent: true, clear: 1 }); bottle.rot = [0, 0, -0.2]; if (g.data.settings.sound) { AudioFX.init(g); AudioFX.noise(0.25, 4000, 0.5, 0.05, 0, 'highpass'); } return true; };
    I.step = dt => { bottle.rot[2] = lerp(bottle.rot[2], 0, dt * 6); };
    return I;
  },
  waterchange(g) {
    const I = new Inter(g, 'waterchange', null); const sc = g.scene; const env = sc.env; const T = env.tank; const wn = env.waterNode, vn = env.volNode; if (!T || !wn) return null;
    const bucket = I.add(Props.bucket(I.E)); bucket.pos = [T.W / 2 + 0.2, -0.62, T.D / 2 + 0.15]; const hose = I.add(new Node('hose')); I.E.add(hose, gTube([[T.W * 0.3, T.H * 0.3, 0], [T.W * 0.3, T.H * 1.15, 0], [T.W / 2 + 0.1, T.H * 1.2, T.D * 0.3], [T.W / 2 + 0.2, -0.3, T.D / 2 + 0.15]], 0.008, 6), mat({ color: lin('#2a6a3a'), rough: 0.5 }));
    const jug = Props.jug(I.E); jug.visible = false; I.add(jug); const y0 = wn.pos[1], vy0 = vn ? vn.pos[1] : 0, vs0 = vn ? vn.scl[1] : 1; let level = 1; let phase = 0; I.hint = '🪣 Hold to siphon out 25% of the old water';
    const setLevel = l => { wn.pos[1] = env.floorY + (y0 - env.floorY) * l; if (vn) { vn.scl[1] = vs0 * l; vn.pos[1] = env.floorY + (vy0 - env.floorY) * l; } };
    I.step = dt => { if (phase === 0) { if (I.held) { level = Math.max(0.75, level - dt * 0.08); setLevel(level); if (Math.random() < 0.5) I.particle([T.W * 0.3, env.floorY + 0.05, 0], [0, 0.4, 0], '#8a7a50', 0.004, 1, -0.2, { opacity: 0.6, transparent: true }); } I.prog = (1 - level) / 0.5; if (level <= 0.75) { phase = 1; hose.visible = false; jug.visible = true; I.hint = '🚰 Now hold to pour fresh, dechlorinated water back in'; I.g.ui.renderInter(); } }
      else { jug.pos = [T.W * 0.15, T.H + 0.12, 0]; jug.rot = [0, 0, I.held ? -1.6 : -0.2]; if (I.held) { level = Math.min(1, level + dt * 0.08); setLevel(level); const lip = m4.point(jug.world, [0.06, 0.17, 0]); for (let i = 0; i < 2; i++) I.particle(lip, [rand(0.05, 0.2), 0, rand(-0.05, 0.05)], '#8ad0f0', 0.004, 0.5, 9.8, { opacity: 0.7, transparent: true, floor: wn.pos[1] }); } I.prog = 0.5 + (level - 0.75) / 0.5; } };
    I.onCancel = () => setLevel(1); I.onDone = () => setLevel(1);
    return I;
  },
  handle(g) {
    const I = new Inter(g, 'handle', null); const sc = g.scene; const a = I.actor; const hand = I.add(Props.hand(I.E, true)); let hold = 0; const H = Math.min(0.25, Math.max(0.06, I.rig.dims.height * 0.8)); I.hint = sc.rig.kind === 'snake' ? '🫳 Hold your hand still near the snake\'s head — let it climb on' : '🫳 Hold down to gently scoop up your pet (keep holding)';
    const snake = sc.rig.kind === 'snake';
    I.step = dt => { if (snake) { const c = I.center(); hand.pos = v3.add(c, [0.15, 0.02, 0]); hand.rot = [PI, 0, 0]; if (I.held) { a.state = 'slither'; a.target = [hand.pos[0], hand.pos[2]]; a.timer = 5; hold += dt; } }
      else { hand.pos = [a.pos[0], sc.env.floorY + (a.liftY || 0) - 0.005, a.pos[2]]; hand.rot = [PI, a.yaw, 0]; if (I.held) { hold += dt; a.state = 'held'; a.liftTarget = H; } else { a.liftTarget = 0; if (a.state === 'held') { a.state = 'idle'; a.timer = 2; } } }
      a.liftY = lerp(a.liftY || 0, a.liftTarget || 0, Math.min(1, dt * 3)); I.prog = hold / 2.5; if (I.held && Math.random() < 0.03) g.ui.emote(a, '💕'); };
    I.outro = () => { a.liftTarget = 0; return 0.6; }; I.step2 = null;
    return I;
  },
};
/* ---------- game integration ---------- */
(() => {
  const P = Game.prototype;
  P.interact = function (name, arg, opts = {}) {
    if (this.inter) this.inter.cancel();
    const sc = this.scene; const ok = this.data.settings.interactive !== false && sc && sc.kind === 'pet' && INTERACTIONS[name];
    if (!ok) { this.doAction(name, arg); return; }
    if (name === 'handle' || name === 'pet' || name === 'train' || name === 'play') { const p = this.activePet(); if (p.asleep && name !== 'pet') { this.doAction(name, arg); return; } }
    const p = this.activePet(); const N = p.needs; const sp = SPECIES_BY_ID[p.sp];
    if (name === 'walk' && N.energy < 25 || name === 'play' && N.energy < 12) { this.doAction(name, arg); return; }
    if (name === 'handle' && sp.kind === 'snake' && this.state.day * 24 + this.state.hour - p.lastMeal < 48) { this.doAction(name, arg); return; }
    if (name === 'dustbath' && !this.state.owned.dustbath && this.mode !== 'sandbox') { this.doAction(name, arg); return; }
    if (name === 'feed' && this.mode !== 'sandbox' && !(this.state.inv[arg] > 0)) { this.doAction(name, arg); return; }
    let I = null; try { I = INTERACTIONS[name](this, arg, opts); } catch (e) { console.error(e); I = null; }
    if (!I) { this.doAction(name, arg); return; }
    this.inter = I; this.ui && this.ui.renderInter();
  };
  const _pre = P.preRender; P.preRender = function (sc, S2, dt) { _pre.call(this, sc, S2, dt); if (this.inter) { if (this.inter.sc !== sc) { this.inter = null; } else { try { this.inter.update(dt); } catch (e) { console.error(e); this.inter.cancel(); } } } const a = sc.actor; if (this.inter) { if (this.inter.name !== 'handle') a.liftY = lerp(a.liftY || 0, a.liftTarget || 0, Math.min(1, dt * 3)); } else if (a.liftY) a.liftY = Math.max(0, a.liftY - dt * 0.5); this.updateVetTools(sc, dt); this.fadeOccluders(sc); };
  P.fadeOccluders = function (sc) { const c = this.cam; const A = c.pos, B = c.target; const d = v3.sub(B, A); const L2 = v3.dot(d, d) || 1; for (const n of sc.env.root.children) { if (!n.occR) continue; const q = [n.pos[0], n.pos[1] + n.occH * 0.6, n.pos[2]]; const t = clamp(v3.dot(v3.sub(q, A), d) / L2, 0, 1); const cl = v3.add(A, v3.scale(d, t)); const hz = Math.hypot(q[0] - cl[0], q[2] - cl[2]); n.visible = !(t < 0.93 && hz < n.occR && cl[1] < n.pos[1] + n.occH * 1.3); } };
  const _load = P.loadScene; P.loadScene = function (spec, keep) { if (this.inter) { this.inter.cancel(); this.inter = null; } this.vetTools = []; const r = _load.call(this, spec, keep); this.ui && this.ui.renderInter && this.ui.renderInter(); return r; };
  const _click = P.click; P.click = function (x, y) {
    const sc = this.scene; if (sc && sc.kind === 'pet' && this.state && this.data.settings.interactive !== false && !this.inter) { const r = this.R.ray(x, y); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center); const rad = sc.rig.dims.radius * 0.9 + 0.01; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad; if (b * b - c >= 0 && -b > 0 && SPECIES_BY_ID[sc.pet.sp].actions.includes('pet')) { this.interact('pet', null, { auto: true }); return; } }
    return _click.call(this, x, y);
  };
  /* vet exam tool animations */
  P.updateVetTools = function (sc, dt) { if (!this.vetTools) return; for (const v of this.vetTools) { v.t += dt; const k = v.t < 0.45 ? smoothstep(0, 0.45, v.t) : v.t > 1.9 ? 1 - smoothstep(1.9, 2.35, v.t) : 1; v.n.pos = v3.lerp(v.from, v.to, k); v.n.pos = v3.add(v.n.pos, [Math.sin(v.t * 9) * v.wig, Math.cos(v.t * 7) * v.wig * 0.5, 0]); if (v.t > 2.4) { sc.env.root.remove(v.n); v.dead = true; } } this.vetTools = this.vetTools.filter(v => !v.dead); };
  const _run = P.runExam; P.runExam = function (id) {
    const S = this.state; const Pt = S && S.vet && S.vet.patient; const already = Pt && Pt.done.includes(id); _run.call(this, id); const sc = this.scene; if (already || !sc || sc.kind !== 'clinic') return;
    try { const E = sc.env.builder; const n = id === 'palpation' ? Props.hand(E, true) : Props.tool(E, id); sc.env.root.add(n); const a = sc.actor; const rig = sc.rig; rig.root.updateWorld(null); const c = rig.kind === 'snake' ? rig.head.worldPos() : v3.add(a.pos, rig.center); const R = rig.dims.radius * 0.8; const f = [Math.cos(a.yaw), 0, -Math.sin(a.yaw)];
      const head = rig.head ? rig.head.worldPos() : c; const off = { stethoscope: v3.add(c, v3.add(v3.scale(f, R * 0.4), [0, -R * 0.1, R * 0.5])), thermometer: v3.add(c, v3.scale(f, -R * 1.1)), otoscope: v3.add(head, [0, R * 0.3, 0.05]), blood: v3.add(c, [R * 0.2, -R * 0.4, R * 0.6]), xray: v3.add(c, [0, R * 1.4, 0]), ultrasound: v3.add(c, [0, -R * 0.2, R * 0.6]), skin: v3.add(c, [-R * 0.2, R * 0.2, R * 0.6]), fecal: v3.add(c, v3.add(v3.scale(f, -R * 1.2), [0, -R * 0.4, 0.1])), water: v3.add(c, [0.1, 0.05, 0.05]), visual: v3.add(c, [0, R * 0.2, R * 0.9]), palpation: v3.add(c, [0, R * 0.85, 0]) }[id] || c;
      const from = v3.add(this.cam.pos, v3.scale(v3.norm(v3.sub(off, this.cam.pos)), -0.05)); n.pos = from.slice(); if (id === 'palpation') n.rot = [0, a.yaw, 0];
      this.vetTools.push({ n, from, to: off, t: 0, wig: id === 'visual' ? R * 0.3 : id === 'ultrasound' || id === 'palpation' ? R * 0.1 : 0.003 }); a.excite = 1; if (id === 'blood' || id === 'skin') setTimeout(() => this.ui.emote(a, '😣'), 600); } catch (e) { console.error(e); }
  };
})();
