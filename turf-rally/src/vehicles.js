// Procedural vehicle + crew models. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PAINTS } from './data.js';
import { buildClassicVehicle } from './classic.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const M = (o) => new THREE.MeshStandardMaterial(o);
function numTex(num, fg = '#111', bg = '#fff') {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128); g.fillStyle = fg; g.font = 'bold 92px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function liveryTex(liv, body, acc) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), B = '#' + body.toString(16).padStart(6, '0'), A = '#' + acc.toString(16).padStart(6, '0');
  g.fillStyle = B; g.fillRect(0, 0, 128, 128); g.fillStyle = A;
  if (liv === 1) { g.fillRect(50, 0, 28, 128); g.fillStyle = B; g.fillRect(62, 0, 4, 128); }
  else if (liv === 2) g.fillRect(0, 74, 128, 54);
  else if (liv === 3) { g.beginPath(); g.moveTo(0, 96); g.lineTo(128, 30); g.lineTo(128, 62); g.lineTo(0, 128); g.fill(); }
  else if (liv === 4) for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) g.fillRect(i * 8, 52 + j * 8, 8, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function textTex(txt, bg, fg) { const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, 64); g.fillStyle = fg; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 34); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
let shadowTex = null, glowTexV = null;
function blobTex(white) { if (white) { if (glowTexV) return glowTexV; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return glowTexV = new THREE.CanvasTexture(c); } if (shadowTex) return shadowTex; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,0.75)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return shadowTex = new THREE.CanvasTexture(c); }

// Articulated human figure used for crews, marshals, mechanics and showroom poses.
// o: { suit, accent, helmet, skin, hair, open, noHelmet, pose: 'sit'|'stand', role, build, height, design, name, cap, vest }
export function buildCrewFigure(suit, helmet, standing, o = {}) {
  const g = new THREE.Group(), U = g.userData = {}; const bd = o.build || 1, acc = o.accent ?? helmet, skinC = o.skin ?? 0xe0b090;
  const ms = M({ color: suit, roughness: 0.8 }), ma = M({ color: acc, roughness: 0.7 }), mh = new THREE.MeshPhysicalMaterial({ color: helmet, roughness: 0.25, clearcoat: 1 }), mv = new THREE.MeshPhysicalMaterial({ color: 0x0c1014, roughness: 0.08, metalness: 0.7, clearcoat: 1 }), mg = M({ color: 0x1a1a1a, roughness: 0.9 }), mk = M({ color: skinC, roughness: 0.75 }), mb = M({ color: 0x15151a, roughness: 0.6 }), mhair = M({ color: o.hair ?? 0x3a2a1c, roughness: 0.9 });
  const add = (par, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; par.add(m); return m; };
  const grp = (par, x, y, z) => { const q = new THREE.Group(); q.position.set(x, y, z); par.add(q); return q; };
  // torso: hips, waist, chest, shoulders
  const torso = U.torso = grp(g, 0, 0.12, 0);
  add(torso, new RoundedBoxGeometry(0.3 * bd, 0.16, 0.2, 2, 0.06), ms, 0, 0.04, 0); add(torso, new RoundedBoxGeometry(0.27 * bd, 0.16, 0.18, 2, 0.06), ms, 0, 0.17, 0);
  U.chest = add(torso, new RoundedBoxGeometry(0.36 * bd, 0.24, 0.22, 2, 0.08), ms, 0, 0.35, 0);
  add(torso, new THREE.BoxGeometry(0.31 * bd, 0.035, 0.205), mb, 0, 0.1, 0); add(torso, new THREE.BoxGeometry(0.05, 0.03, 0.02), M({ color: 0xc8ccd0, metalness: 0.9, roughness: 0.3 }), 0, 0.1, 0.105);
  for (const sx of [-1, 1]) { add(torso, new THREE.BoxGeometry(0.02, 0.36, 0.17), ma, sx * 0.175 * bd, 0.27, 0); if (!o.vest) add(torso, new THREE.BoxGeometry(0.045, 0.3, 0.012), mb, sx * 0.075, 0.36, 0.112, -0.05); add(torso, new THREE.SphereGeometry(0.075, 10, 8), ms, sx * 0.2 * bd, 0.43, 0); }
  if (!o.vest) add(torso, new THREE.CylinderGeometry(0.03, 0.03, 0.012, 10), M({ color: 0xd62828, metalness: 0.5, roughness: 0.4 }), 0, 0.26, 0.115, Math.PI / 2);
  add(torso, new THREE.BoxGeometry(0.1, 0.06, 0.012), ma, -0.09 * bd, 0.4, 0.112);
  if (o.vest) { const vm = M({ color: 0xff8a00, roughness: 0.6 }); add(torso, new RoundedBoxGeometry(0.38 * bd, 0.3, 0.235, 2, 0.06), vm, 0, 0.32, 0); for (const y of [0.24, 0.36]) add(torso, new THREE.BoxGeometry(0.385 * bd, 0.03, 0.24), M({ color: 0xe8e8e8, roughness: 0.3, metalness: 0.4 }), 0, y, 0); }
  if (o.name) { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#' + new THREE.Color(acc).getHexString(); x.fillRect(0, 0, 128, 32); x.fillStyle = (new THREE.Color(acc).getHSL({}).l > 0.55) ? '#111' : '#fff'; x.font = 'bold 22px Arial'; x.textAlign = 'center'; x.fillText(o.name.toUpperCase(), 64, 24, 120); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; add(torso, new THREE.PlaneGeometry(0.24, 0.06), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), 0, 0.42, -0.113, 0, Math.PI, 0); }
  // neck, head, helmet
  add(torso, new THREE.CylinderGeometry(0.045, 0.05, 0.08, 8), mk, 0, 0.5, 0); add(torso, new THREE.TorusGeometry(0.075, 0.022, 6, 14), mb, 0, 0.485, -0.01, Math.PI / 2);
  const head = U.head = grp(torso, 0, 0.6, 0.01); add(head, new THREE.SphereGeometry(0.095, 12, 10), mk, 0, 0, 0);
  const face = () => { for (const sx of [-1, 1]) add(head, new THREE.SphereGeometry(0.012, 6, 5), mb, sx * 0.034, 0.012, 0.087); add(head, new THREE.BoxGeometry(0.014, 0.03, 0.02), mk, 0, -0.01, 0.096); add(head, new THREE.BoxGeometry(0.04, 0.007, 0.01), M({ color: 0x8a3a30 }), 0, -0.04, 0.088); };
  if (o.noHelmet) { face(); add(head, new THREE.SphereGeometry(0.1, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mhair, 0, 0.012, -0.008); if (o.cap) { add(head, new THREE.SphereGeometry(0.103, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.42), ma, 0, 0.02, 0); add(head, new THREE.BoxGeometry(0.13, 0.012, 0.09), ma, 0, 0.045, 0.11, 0.15); } if (o.ponytail) add(head, new THREE.CylinderGeometry(0.02, 0.03, 0.16, 6), mhair, 0, -0.05, -0.1, 0.5); }
  else { const hs = add(head, new THREE.SphereGeometry(0.135, 16, 12), mh, 0, 0.015, 0); hs.scale.set(1, 1.04, 1.1);
    const d = o.design || 0; if (d === 0) add(head, new THREE.TorusGeometry(0.139, 0.014, 5, 18), ma, 0, 0.015, 0, 0, Math.PI / 2); else if (d === 1) { const h2 = add(head, new THREE.SphereGeometry(0.137, 16, 8, 0, Math.PI), ma, 0, 0.015, 0, 0, Math.PI / 2); h2.scale.set(1, 1.04, 1.1); } else for (const y of [-0.03, 0.06]) add(head, new THREE.TorusGeometry(Math.sqrt(0.139 * 0.139 - y * y), 0.01, 5, 18), ma, 0, 0.015 + y, 0, Math.PI / 2);
    if (o.open) { face(); add(head, new THREE.BoxGeometry(0.2, 0.012, 0.11), mh, 0, 0.075, 0.14, 0.2); add(head, new THREE.BoxGeometry(0.17, 0.05, 0.03), mv, 0, 0.02, 0.105); add(head, new THREE.BoxGeometry(0.19, 0.02, 0.012), ma, 0, 0.02, 0.1); }
    else { add(head, new THREE.SphereGeometry(0.138, 14, 6, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.36, Math.PI * 0.22), mv, 0, 0.015, 0.012, 0, -Math.PI / 2, 0).scale.set(1, 1.04, 1.1); add(head, new THREE.BoxGeometry(0.16, 0.014, 0.01), ma, 0, 0.07, 0.127, -0.35); add(head, new THREE.BoxGeometry(0.15, 0.045, 0.05), mh, 0, -0.07, 0.115); }
    add(head, new THREE.CylinderGeometry(0.005, 0.005, 0.09, 4), mb, -0.1, -0.06, 0.07, 0, 0, 1.0); add(head, new THREE.SphereGeometry(0.014, 6, 5), mb, -0.06, -0.085, 0.11);
    if (o.ponytail) add(head, new THREE.CylinderGeometry(0.02, 0.03, 0.18, 6), mhair, 0, -0.12, -0.11, 0.4); }
  // arms: shoulder pivot -> upper arm -> elbow pivot -> forearm -> glove
  const arm = (sx) => { const sh = grp(torso, sx * 0.21 * bd, 0.43, 0), up = add(sh, new THREE.CylinderGeometry(0.045, 0.04, 0.26, 8), ms, 0, -0.13, 0); add(sh, new THREE.BoxGeometry(0.094, 0.03, 0.094), ma, 0, -0.07, 0); const el = grp(sh, 0, -0.26, 0); add(el, new THREE.SphereGeometry(0.042, 8, 6), ms, 0, 0, 0); add(el, new THREE.CylinderGeometry(0.038, 0.032, 0.22, 8), ms, 0, -0.11, 0); add(el, new THREE.CylinderGeometry(0.036, 0.036, 0.04, 8), ma, 0, -0.2, 0); add(el, new THREE.SphereGeometry(0.045, 8, 6), mg, 0, -0.25, 0).scale.set(0.9, 1.1, 0.75); return { sh, el, up }; };
  const aL = U.armL = arm(1), aR = U.armR = arm(-1);
  // legs: hip pivot -> thigh -> knee pivot -> shin -> boot
  const leg = (sx) => { const hip = grp(g, sx * 0.085 * bd, 0.14, 0); add(hip, new THREE.CylinderGeometry(0.065, 0.055, 0.36, 8), ms, 0, -0.18, 0); const kn = grp(hip, 0, -0.36, 0); add(kn, new THREE.SphereGeometry(0.055, 8, 6), ms, 0, 0, 0); add(kn, new THREE.CylinderGeometry(0.05, 0.042, 0.34, 8), ms, 0, -0.17, 0); add(kn, new THREE.BoxGeometry(0.09, 0.09, 0.19), mb, 0, -0.37, 0.035); add(kn, new THREE.BoxGeometry(0.094, 0.02, 0.2), M({ color: 0x55555a, roughness: 0.9 }), 0, -0.42, 0.035); return { hip, kn }; };
  const lL = U.legL = leg(1), lR = U.legR = leg(-1);
  U.pose = (kind) => { if (kind === 'sit') { for (const l of [lL, lR]) { l.hip.rotation.x = -1.42; l.kn.rotation.x = 1.3; } for (const a of [aL, aR]) { a.sh.rotation.set(-1.0, 0, 0); a.el.rotation.x = -0.55; } aL.sh.rotation.z = -0.12; aR.sh.rotation.z = 0.12; }
    else { for (const l of [lL, lR]) { l.hip.rotation.x = -0.06; l.kn.rotation.x = 0.1; } lL.hip.rotation.z = 0.06; lR.hip.rotation.z = -0.06; for (const a of [aL, aR]) { a.sh.rotation.set(0.05, 0, 0); a.el.rotation.x = -0.15; } aL.sh.rotation.z = 0.12; aR.sh.rotation.z = -0.12; g.position.y += 0; } };
  U.standing = !!standing; U.pose(standing ? 'stand' : 'sit'); if (standing && !o.free) { aL.sh.rotation.x = aR.sh.rotation.x = -0.9; aL.el.rotation.x = aR.el.rotation.x = -0.7; }
  const sc = o.height || 1; g.scale.setScalar(sc); if (standing) torso.position.y = 0.12; U.baseArm = [aL.sh.rotation.x, aR.sh.rotation.x, aL.el.rotation.x, aR.el.rotation.x];
  return g;
}

export function buildVehicle(veh, setup, crew, opt = {}) {
  if (veh.classic) return buildClassicVehicle(veh, setup, crew, opt, blobTex);
  const vsc = veh.sc || 1, vwk = veh.wk || 1; if (veh.base) veh = Object.assign({}, veh, { id: veh.base, L: veh.L / vsc, W: veh.W / vsc, wr: veh.wr / vsc / vwk });
  setup = setup || {}; const cos = setup.cos || [];
  const cBody = PAINTS[setup.paint ?? 0] ?? (crew ? crew.c1 : 0xd62828), cAcc = PAINTS[setup.accent ?? 7] ?? 0xffffff, cWheel = PAINTS[setup.wheel ?? 8] ?? 0x222222;
  const fin = setup.finish || 0, liv = opt.ghost ? 0 : (setup.livery || 0);
  const paint = new THREE.MeshPhysicalMaterial({ color: opt.ghost ? 0x88ccff : liv ? 0xffffff : cBody, map: liv ? liveryTex(liv, cBody, cAcc) : null, metalness: fin === 2 ? 0.75 : 0.1, roughness: fin === 1 ? 0.85 : fin === 2 ? 0.3 : 0.42, clearcoat: fin === 1 ? 0 : 0.55, clearcoatRoughness: 0.2, envMapIntensity: fin === 2 ? 1 : 0.55, iridescence: fin === 3 ? 1 : 0, iridescenceIOR: 1.7 });
  paint.userData.base = paint.color.clone(); const sw = [], figs = [];
  const accent = new THREE.MeshPhysicalMaterial({ color: cAcc, metalness: 0.2, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.2 }); accent.userData.base = accent.color.clone();
  const black = M({ color: 0x18191b, roughness: 0.75 }), metal = M({ color: 0xb8bcc2, metalness: 0.95, roughness: 0.28 }), vinyl = M({ color: 0x2a2620, roughness: 0.6 }), tan = M({ color: 0xc9b48a, roughness: 0.7 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fc4d8, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, envMapIntensity: 0.35 });
  const rubber = M({ color: 0x141414, roughness: 0.95 }), rim = M({ color: cWheel, metalness: 0.8, roughness: 0.35 });
  const lamp = M({ color: 0xffffff, emissive: 0xfff2cc, emissiveIntensity: opt.lights ? 4 : 0.4, roughness: 0.2 }), tail = M({ color: 0x8a0d0d, emissive: 0xff1a1a, emissiveIntensity: opt.lights ? 2.5 : 0.4 });
  const amber = M({ color: 0xff9900, emissive: 0xff8800, emissiveIntensity: 1.5 });
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const box = (w, h, d, x, y, z, mat, r = 0.04, rx = 0, rz = 0) => { const m = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); m.castShadow = true; m.receiveShadow = true; body.add(m); return m; };
  const cyl = (r, len, x, y, z, mat, axis = 'y', r2) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, len, 14), mat); m.position.set(x, y, z); if (axis === 'x') m.rotation.z = Math.PI / 2; if (axis === 'z') m.rotation.x = Math.PI / 2; m.castShadow = true; body.add(m); return m; };
  const steerWheel = (x, y, z, r = 0.16) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 6, 18), black); m.position.set(x, y, z); m.rotation.x = -0.9; body.add(m); sw.push(m); swPos = [x, y, z, r]; cyl(0.018, 0.4, x, y - 0.14, z + 0.13, black, 'y').rotation.x = 0.65; };
  const lampPos = [], tailPos = []; let swPos = null;
  const lamps = (y, z, dx, r = 0.07) => { for (const s of [-1, 1]) { cyl(r, 0.04, s * dx, y, z, lamp, 'z'); lampPos.push([s * dx, y, z + 0.06]); } };
  const tails = (y, z, dx) => { for (const s of [-1, 1]) { box(0.1, 0.07, 0.03, s * dx, y, z, tail, 0.01); tailPos.push([s * dx, y, z - 0.05]); } };
  const wheelsDef = []; // [x,y(=r),z,r,width,front]
  const W2 = veh.W / 2, L2 = veh.L / 2, wr = veh.wr;
  let seats = [], mount = { roofY: 1.3, roofZ: 0, frontZ: L2 + 0.4, frontY: 0.5, rearZ: -L2 - 0.4, rearY: 0.8, w: veh.W + 0.1, roofed: false };
  const stdWheels = (rf, rr, wf, wre) => { wheelsDef.push([W2, rf, L2, rf, wf, 1], [-W2, rf, L2, rf, wf, 1], [W2, rr, -L2, rr, wre, 0], [-W2, rr, -L2, rr, wre, 0]); };
  const k = veh.id, kitL = veh.kit || [];
  if (k === 'golfcart') {
    stdWheels(wr, wr, 0.18, 0.18);
    box(1.12, 0.14, 2.3, 0, 0.36, 0, black, 0.05); box(1.14, 0.42, 0.6, 0, 0.62, 0.92, paint, 0.14); box(1.14, 0.5, 0.75, 0, 0.66, -0.82, paint, 0.12);
    box(1.05, 0.14, 0.52, 0, 0.74, -0.2, tan, 0.05); box(1.05, 0.46, 0.12, 0, 1.03, -0.47, tan, 0.05, -0.12);
    box(1.22, 0.06, 1.75, 0, 1.86, -0.1, accent, 0.03);
    for (const s of [-1, 1]) { box(0.05, 1.12, 0.05, s * 0.55, 1.3, 0.7, black, 0, -0.12); box(0.05, 1.0, 0.05, s * 0.55, 1.36, -0.9, black, 0); box(0.2, 0.09, 0.5, s * W2, wr * 2 + 0.06, L2, paint, 0.04); }
    box(1.05, 0.75, 0.02, 0, 1.36, 0.76, glass, 0, -0.12); steerWheel(0.27, 1.02, 0.45); lamps(0.66, 1.23, 0.36); tails(0.72, -1.2, 0.45);
    box(1.18, 0.1, 0.1, 0, 0.36, 1.2, black, 0.04); box(1.18, 0.1, 0.1, 0, 0.36, -1.2, black, 0.04);
    cyl(0.13, 0.75, 0.25, 1.1, -1.0, M({ color: 0x224488, roughness: 0.6 })).rotation.x = -0.2; cyl(0.13, 0.75, -0.25, 1.1, -1.0, M({ color: 0x883322, roughness: 0.6 })).rotation.x = -0.2;
    seats = [[0.27, 0.8, -0.22], [-0.27, 0.8, -0.22]]; mount = { roofY: 1.9, roofZ: 0.55, frontZ: 1.26, frontY: 0.5, rearZ: -1.22, rearY: 0.95, w: 1.15, roofed: true };
  } else if (k === 'mower') {
    wheelsDef.push([W2 - 0.05, 0.19, L2, 0.19, 0.16, 1], [-W2 + 0.05, 0.19, L2, 0.19, 0.16, 1], [W2, 0.27, -L2, 0.27, 0.26, 0], [-W2, 0.27, -L2, 0.27, 0.26, 0]);
    box(0.5, 0.1, 1.6, 0, 0.42, 0, black, 0.03); box(0.62, 0.42, 0.8, 0, 0.74, 0.48, paint, 0.1); box(0.56, 0.3, 0.04, 0, 0.72, 0.89, black, 0.01);
    box(1.0, 0.26, 0.75, 0, 0.6, -0.5, paint, 0.1); box(0.46, 0.1, 0.44, 0, 0.82, -0.45, accent, 0.05); box(0.46, 0.42, 0.1, 0, 1.03, -0.68, accent, 0.05, -0.15);
    box(1.15, 0.12, 0.85, 0, 0.2, 0.02, accent, 0.05); box(0.3, 0.1, 0.3, -0.68, 0.2, 0.05, black, 0.03);
    steerWheel(0, 1.12, 0.12, 0.15); lamps(0.8, 0.9, 0.2, 0.05); cyl(0.03, 0.3, 0.2, 1.05, 0.6, metal); tails(0.66, -0.88, 0.4);
    seats = [[0, 0.9, -0.45], [0, 1.05, -1.02, 1]]; box(0.6, 0.05, 0.3, 0, 0.42, -1.0, black, 0.02);
    mount = { roofY: 0.98, roofZ: 0.55, frontZ: 0.92, frontY: 0.5, rearZ: -1.15, rearY: 0.7, w: 0.9, roofed: false };
  } else if (k === 'scooter') {
    wheelsDef.push([W2, wr, L2, wr, 0.09, 1], [-W2, wr, L2, wr, 0.09, 1], [W2, wr, -L2, wr, 0.1, 0], [-W2, wr, -L2, wr, 0.1, 0]);
    box(0.5, 0.08, 1.15, 0, 0.22, 0, black, 0.03); box(0.56, 0.3, 0.4, 0, 0.36, 0.5, paint, 0.1); box(0.62, 0.3, 0.5, 0, 0.36, -0.42, paint, 0.1);
    cyl(0.03, 0.75, 0, 0.72, 0.42, black).rotation.x = -0.3; cyl(0.02, 0.5, 0, 1.06, 0.3, black, 'x'); box(0.3, 0.2, 0.22, 0, 0.82, 0.58, metal, 0.02);
    cyl(0.03, 0.3, 0, 0.55, -0.3, metal); box(0.44, 0.1, 0.42, 0, 0.72, -0.3, vinyl, 0.05); box(0.44, 0.42, 0.08, 0, 0.95, -0.52, vinyl, 0.05, -0.1);
    lamps(0.45, 0.71, 0.14, 0.04); tails(0.42, -0.68, 0.22); box(0.4, 0.22, 0.26, 0, 0.6, -0.72, metal, 0.02);
    seats = [[0, 0.78, -0.3], [0, 0.95, -0.74, 2]]; mount = { roofY: 0.95, roofZ: 0.6, frontZ: 0.74, frontY: 0.36, rearZ: -0.9, rearY: 0.6, w: 0.6, roofed: false };
  } else if (k === 'zeroturn') {
    wheelsDef.push([W2 - 0.1, 0.13, L2 + 0.25, 0.13, 0.1, 1], [-W2 + 0.1, 0.13, L2 + 0.25, 0.13, 0.1, 1], [W2, wr, -L2 + 0.15, wr, 0.26, 0], [-W2, wr, -L2 + 0.15, wr, 0.26, 0]);
    box(1.36, 0.12, 0.95, 0, 0.2, 0.3, accent, 0.05); box(0.75, 0.1, 1.5, 0, 0.4, -0.05, black, 0.03); box(0.7, 0.4, 0.5, 0, 0.72, -0.82, paint, 0.08); box(0.5, 0.2, 0.4, 0, 1.0, -0.82, black, 0.05);
    box(0.5, 0.1, 0.46, 0, 0.72, -0.2, vinyl, 0.05); box(0.5, 0.5, 0.1, 0, 0.98, -0.44, vinyl, 0.05, -0.12);
    for (const s of [-1, 1]) { box(0.04, 0.5, 0.04, s * 0.32, 0.9, 0.1, black, 0, 0.3); box(0.3, 0.04, 0.04, s * 0.18, 1.14, 0.18, black, 0); box(0.3, 0.12, 0.6, s * W2, wr * 2 + 0.05, -L2 + 0.15, paint, 0.05); box(0.05, 1.0, 0.05, s * 0.42, 1.1, -0.55, black, 0); }
    box(0.89, 0.05, 0.05, 0, 1.6, -0.55, black, 0); lamps(0.5, 0.36, 0.25, 0.04); tails(0.7, -1.08, 0.3);
    seats = [[0, 0.8, -0.2], [0, 1.15, -0.85, 2]]; mount = { roofY: 1.64, roofZ: -0.55, frontZ: 0.8, frontY: 0.3, rearZ: -1.1, rearY: 0.9, w: 0.9, roofed: false };
  } else if (k === 'tractor') {
    wheelsDef.push([W2 - 0.08, 0.26, L2, 0.26, 0.18, 1], [-W2 + 0.08, 0.26, L2, 0.26, 0.18, 1], [W2, 0.44, -L2 + 0.1, 0.44, 0.32, 0], [-W2, 0.44, -L2 + 0.1, 0.44, 0.32, 0]);
    box(0.5, 0.25, 2.0, 0, 0.58, 0.05, black, 0.05); box(0.58, 0.46, 1.0, 0, 0.98, 0.6, paint, 0.1); box(0.5, 0.4, 0.04, 0, 0.96, 1.11, black, 0.01);
    for (const s of [-1, 1]) { box(0.36, 0.06, 0.8, s * W2, 0.93, -L2 + 0.1, paint, 0.03); box(0.36, 0.3, 0.06, s * W2, 0.78, -L2 + 0.5, paint, 0.03); box(0.05, 1.3, 0.05, s * 0.4, 1.45, -1.0, black, 0); }
    box(0.85, 0.05, 0.05, 0, 2.1, -1.0, black, 0); box(0.46, 0.1, 0.44, 0, 1.0, -0.55, vinyl, 0.05); box(0.46, 0.44, 0.1, 0, 1.25, -0.78, vinyl, 0.05, -0.1);
    steerWheel(0, 1.4, 0.0, 0.17); cyl(0.035, 0.6, 0.18, 1.5, 0.75, metal); lamps(1.02, 1.12, 0.2, 0.055); tails(0.95, -1.2, 0.45); box(0.5, 0.2, 0.15, 0, 0.5, 1.15, metal, 0.03);
    seats = [[0, 1.08, -0.55], [0.48, 1.05, -0.62, 2]]; mount = { roofY: 2.14, roofZ: -1.0, frontZ: 1.24, frontY: 0.7, rearZ: -1.3, rearY: 1.0, w: 1.0, roofed: false };
  } else if (k === 'tug') {
    stdWheels(wr, wr, 0.22, 0.22);
    box(1.3, 0.5, 2.1, 0, 0.5, 0, paint, 0.1); box(1.3, 0.28, 0.6, 0, 0.86, 0.72, paint, 0.1); box(1.3, 0.2, 0.55, 0, 0.82, -0.76, paint, 0.08);
    box(1.1, 0.12, 0.5, 0, 0.82, -0.2, vinyl, 0.05); box(1.1, 0.4, 0.1, 0, 1.06, -0.45, vinyl, 0.05);
    for (const s of [-1, 1]) { box(0.06, 0.95, 0.06, s * 0.6, 1.45, 0.45, black, 0, -0.1); box(0.06, 0.95, 0.06, s * 0.6, 1.4, -0.5, black, 0); }
    box(1.32, 0.06, 1.15, 0, 1.92, -0.05, accent, 0.03); box(1.15, 0.7, 0.02, 0, 1.5, 0.5, glass, 0, -0.1); cyl(0.07, 0.1, 0, 2.0, -0.1, amber);
    box(1.36, 0.22, 0.14, 0, 0.36, 1.08, black, 0.05); box(1.36, 0.22, 0.14, 0, 0.36, -1.08, black, 0.05); box(0.1, 0.08, 0.3, 0, 0.36, -1.25, metal, 0.02);
    steerWheel(0.3, 1.1, 0.3); lamps(0.6, 1.06, 0.45); tails(0.62, -1.06, 0.5);
    seats = [[0.3, 0.88, -0.2], [-0.3, 0.88, -0.2]]; mount = { roofY: 1.96, roofZ: 0.4, frontZ: 1.16, frontY: 0.5, rearZ: -1.1, rearY: 0.95, w: 1.3, roofed: true };
  } else if (k === 'kart') {
    wheelsDef.push([W2, 0.13, L2, 0.13, 0.14, 1], [-W2, 0.13, L2, 0.13, 0.14, 1], [W2 + 0.03, 0.15, -L2, 0.15, 0.2, 0], [-W2 - 0.03, 0.15, -L2, 0.15, 0.2, 0]);
    box(0.72, 0.04, 1.5, 0, 0.1, 0, black, 0.01); box(0.55, 0.14, 0.45, 0, 0.18, 0.72, paint, 0.06); box(0.9, 0.06, 0.1, 0, 0.14, 0.98, accent, 0.03);
    for (const s of [-1, 1]) box(0.24, 0.14, 0.75, s * 0.5, 0.17, 0, paint, 0.06);
    box(0.4, 0.06, 0.4, 0, 0.16, -0.18, black, 0.03); box(0.42, 0.4, 0.08, 0, 0.36, -0.4, black, 0.04, -0.25);
    box(0.3, 0.28, 0.32, -0.4, 0.28, -0.55, metal, 0.03); cyl(0.02, 1.25, 0, 0.16, -0.78, metal, 'x'); box(0.32, 0.22, 0.03, 0, 0.42, 0.52, paint, 0.01, -0.5);
    steerWheel(0, 0.5, 0.25, 0.13); tails(0.2, -0.8, 0.4);
    seats = [[0, 0.22, -0.2], [0.05, 0.5, -0.66, 2]]; mount = { roofY: 0.42, roofZ: 0.7, frontZ: 1.02, frontY: 0.16, rearZ: -0.82, rearY: 0.3, w: 0.9, roofed: false };
  } else { // utv
    stdWheels(wr, wr, 0.26, 0.28);
    box(1.2, 0.2, 2.7, 0, 0.5, 0, black, 0.05); box(1.3, 0.32, 0.85, 0, 0.84, 1.02, paint, 0.12, 0.12); box(1.34, 0.36, 0.85, 0, 0.84, -1.02, paint, 0.08);
    for (const s of [-1, 1]) { box(0.08, 0.46, 1.05, s * 0.64, 0.82, 0, paint, 0.04); box(0.34, 0.1, 0.7, s * W2, wr * 2 + 0.1, L2, paint, 0.05); box(0.34, 0.1, 0.7, s * W2, wr * 2 + 0.1, -L2, paint, 0.05);
      cyl(0.03, 1.15, s * 0.62, 1.5, 0.52, black).rotation.x = -0.22; cyl(0.03, 1.05, s * 0.62, 1.52, -0.55, black); cyl(0.03, 1.1, s * 0.62, 2.04, -0.02, black, 'z');
      box(0.44, 0.12, 0.46, s * 0.3, 0.78, -0.12, vinyl, 0.05); box(0.44, 0.55, 0.12, s * 0.3, 1.08, -0.36, vinyl, 0.05, -0.1); }
    cyl(0.03, 1.24, 0, 2.04, 0.5, black, 'x'); cyl(0.03, 1.24, 0, 2.04, -0.55, black, 'x'); box(1.2, 0.04, 1.0, 0, 2.08, -0.02, accent, 0.02);
    steerWheel(0.3, 1.12, 0.38); lamps(0.86, 1.44, 0.45, 0.08); tails(0.9, -1.45, 0.52); box(1.25, 0.14, 0.12, 0, 0.5, 1.42, metal, 0.04); box(1.0, 0.03, 0.9, 0, 0.44, 1.0, metal, 0.01);
    seats = [[0.3, 0.84, -0.12], [-0.3, 0.84, -0.12]]; mount = { roofY: 2.12, roofZ: 0.45, frontZ: 1.5, frontY: 0.7, rearZ: -1.46, rearY: 1.05, w: 1.3, roofed: true };
  }
  // cosmetics
  // equipment kits for the 50 extra vehicles
  if (kitL.length) { const w = mount.w, rz = mount.rearZ, ry = mount.rearY, fz = mount.frontZ, sy0 = seats[0] ? seats[0][1] : 0.8, sz0 = seats[0] ? seats[0][2] : 0, top = Math.max(mount.roofY, sy0 + 1.08), yel = M({ color: 0xf2b400, roughness: 0.55, metalness: 0.2 }), wht = M({ color: 0xf2f2ee, roughness: 0.5 }), hay = M({ color: 0xc9a544, roughness: 1 }), grn = M({ color: 0x2f5a34, roughness: 0.9 }), has = (n) => kitL.includes(n); let ry2 = ry;
    if (has('seat2')) { box(w * 0.86, 0.12, 0.42, 0, ry + 0.02, rz + 0.2, M({ color: 0xe8dcc0, roughness: 0.8 })); box(w * 0.86, 0.4, 0.1, 0, ry + 0.26, rz + 0.44, M({ color: 0xe8dcc0, roughness: 0.8 })); box(w * 0.9, 0.04, 0.3, 0, ry - 0.3, rz - 0.05, black); }
    if (has('bed')) { box(w * 0.94, 0.05, 0.66, 0, ry + 0.04, rz + 0.36, black); for (const sx of [-1, 1]) box(0.04, 0.22, 0.66, sx * w * 0.46, ry + 0.16, rz + 0.36, accent); box(w * 0.94, 0.22, 0.04, 0, ry + 0.16, rz + 0.04, accent); box(w * 0.94, 0.26, 0.04, 0, ry + 0.18, rz + 0.68, accent); ry2 = ry + 0.08; }
    if (has('box')) { box(w * 0.9, 0.62, 0.66, 0, ry2 + 0.36, rz + 0.36, wht); box(w * 0.92, 0.05, 0.68, 0, ry2 + 0.68, rz + 0.36, accent); box(0.3, 0.3, 0.012, 0, ry2 + 0.36, rz + 0.025, accent, 0.01); }
    if (has('tank')) { cyl(0.27, w * 0.86, 0, ry2 + 0.34, rz + 0.36, metal, 'x'); for (const sx of [-1, 1]) cyl(0.275, 0.03, sx * w * 0.3, ry2 + 0.34, rz + 0.36, accent, 'x'); cyl(0.05, 0.08, 0, ry2 + 0.64, rz + 0.36, black); }
    if (has('catcher')) { box(w * 0.85, 0.5, 0.42, 0, ry + 0.2, rz - 0.18, grn, 0.1); box(w * 0.7, 0.05, 0.3, 0, ry + 0.47, rz - 0.1, black); }
    if (has('bags')) for (const sx of [-1, 1]) { cyl(0.13, 0.5, sx * w * 0.28, ry + 0.2, rz - 0.42, grn); }
    if (has('hay')) { cyl(0.4, 0.62, 0, ry + 0.25, rz - 0.3, hay, 'x'); cyl(0.02, 0.6, 0, ry + 0.25, rz - 0.02, metal, 'z'); }
    if (has('roller')) { cyl(0.16, w * 0.95, 0, 0.16, rz - 0.3, metal, 'x'); for (const sx of [-1, 1]) box(0.03, 0.04, 0.4, sx * w * 0.42, 0.2, rz - 0.12, black, 0.01); }
    if (has('plow')) { box(w * 1.3, 0.36, 0.05, 0, 0.24, fz + 0.36, yel, 0.02, 0.25); box(w * 1.3, 0.04, 0.06, 0, 0.07, fz + 0.4, metal, 0.01); for (const sx of [-1, 1]) box(0.04, 0.04, 0.4, sx * w * 0.25, 0.26, fz + 0.16, black, 0.01); }
    if (has('bucket')) { box(w * 1.08, 0.05, 0.36, 0, 0.2, fz + 0.5, yel, 0.02); box(w * 1.08, 0.3, 0.05, 0, 0.34, fz + 0.32, yel, 0.02); for (const sx of [-1, 1]) { box(0.04, 0.3, 0.36, sx * w * 0.54, 0.33, fz + 0.5, yel, 0.01); box(0.05, 0.05, 1.0, sx * w * 0.5, 0.62, fz - 0.12, yel, 0.01, 0.42); } }
    if (has('forks')) { for (const sx of [-1, 1]) { box(0.06, 1.5, 0.06, sx * w * 0.3, 0.9, fz + 0.14, black, 0.01); box(0.09, 0.04, 0.8, sx * w * 0.22, 0.14, fz + 0.56, metal, 0.01); } box(w * 0.7, 0.3, 0.04, 0, 0.36, fz + 0.18, black, 0.01); box(w * 0.66, 0.05, 0.05, 0, 1.62, fz + 0.14, black, 0.01); }
    if (has('ramp')) { box(0.46, 0.07, veh.L + 1.5, 0.05, top + 0.28, 0.25, black, 0.02, -0.2); for (const sx of [-1, 1]) box(0.03, 0.1, veh.L + 1.5, 0.05 + sx * 0.24, top + 0.33, 0.25, yel, 0.01, -0.2); box(0.06, 0.5, 0.06, 0.05, top + 0.02, fz - 0.3, black, 0.01); }
    if (has('brushes')) { for (const sx of [-1, 1]) cyl(0.2, 0.08, sx * w * 0.42, 0.07, fz + 0.12, M({ color: 0x2255aa, roughness: 1 })); cyl(0.12, w * 0.8, 0, 0.13, -0.1, M({ color: 0x2255aa, roughness: 1 }), 'x'); }
    if (has('cooler2')) for (const sx of [-1, 1]) { box(0.2, 0.3, 0.5, sx * (w * 0.5 + 0.08), ry + 0.02, rz + 0.5, wht); box(0.21, 0.04, 0.51, sx * (w * 0.5 + 0.08), ry + 0.19, rz + 0.5, M({ color: 0x1f6fd6, roughness: 0.5 })); }
    if (has('canopy') && !mount.roofed) { for (const sx of [-1, 1]) for (const dz of [-0.42, 0.5]) cyl(0.022, top - ry + 0.3, sx * w * 0.46, (top + ry - 0.3) / 2, sz0 + dz, black); box(w * 1.05, 0.05, 1.2, 0, top, sz0 + 0.04, accent, 0.03); box(w * 0.92, 0.5, 0.015, 0, top - 0.32, sz0 + 0.52, glass, 0, -0.1); mount.roofY = top; mount.roofZ = sz0; }
    if (has('cage')) { const z0 = sz0 - 0.5, z1 = sz0 + 0.55, h0 = Math.min(ry, sy0) - 0.1, tp = mount.roofed ? mount.roofY + 0.06 : top; for (const sx of [-1, 1]) { cyl(0.026, tp - h0, sx * w * 0.5, (tp + h0) / 2, z0, black); cyl(0.026, tp - h0, sx * w * 0.5, (tp + h0) / 2, z1, black); cyl(0.026, z1 - z0, sx * w * 0.5, tp, (z0 + z1) / 2, black, 'z'); } cyl(0.026, w, 0, tp, z0, black, 'x'); cyl(0.026, w, 0, tp, z1, black, 'x'); cyl(0.02, Math.hypot(w, tp - h0), 0, (tp + h0) / 2, z0, black, 'x').rotation.z = Math.PI / 2 - Math.atan2(tp - h0, w); if (!mount.roofed) { mount.roofY = tp; mount.roofZ = sz0; } }
    if (has('rack')) { const ty = mount.roofY + 0.06, tz = mount.roofZ || sz0; for (const sx of [-1, 1]) cyl(0.015, 0.9, sx * w * 0.4, ty + 0.03, tz - 0.1, metal, 'z'); for (const dz of [-0.5, -0.1, 0.3]) cyl(0.015, w * 0.8, 0, ty + 0.03, tz + dz, metal, 'x'); box(0.4, 0.16, 0.3, -0.1, ty + 0.13, tz - 0.2, M({ color: 0x6b4226, roughness: 0.9 })); cyl(0.09, 0.42, 0.22, ty + 0.12, tz + 0.05, grn, 'z'); }
    if (has('beacon')) { const ty = mount.roofed || has('canopy') || has('cage') ? mount.roofY + 0.09 : ry2 + (has('box') ? 0.78 : has('tank') ? 0.72 : 0.5), tz = mount.roofed || has('canopy') || has('cage') ? (mount.roofZ || sz0) : rz + 0.36; cyl(0.06, 0.09, 0, ty, tz, amber); cyl(0.07, 0.02, 0, ty - 0.05, tz, black); }
    if (has('sign')) { cyl(0.0, 0.34, 0, mount.roofY + 0.2, mount.roofZ - 0.4, M({ color: 0xd9a05b, roughness: 0.9 }), 'y', 0.13); const sc2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), M({ color: 0xffc0d8, roughness: 0.6 })); sc2.position.set(0, mount.roofY + 0.42, mount.roofZ - 0.4); body.add(sc2); }
    if (has('fins')) for (const sx of [-1, 1]) { box(0.04, 0.2, 0.5, sx * w * 0.46, ry + 0.06, rz + 0.22, paint, 0.02, 0.25); cyl(0.035, 0.04, sx * w * 0.46, ry + 0.02, rz - 0.02, tail, 'z'); }
    if (has('wing')) { const wy = Math.max(ry + 0.42, mount.roofed ? 0 : sy0 + 0.5); for (const sx of [-1, 1]) { box(0.03, wy - ry + 0.05, 0.14, sx * w * 0.3, (wy + ry) / 2, rz + 0.1, black, 0.01); box(0.02, 0.2, 0.36, sx * w * 0.56, wy + 0.02, rz + 0.1, accent, 0.01); } box(w * 1.12, 0.03, 0.3, 0, wy, rz + 0.1, accent, 0.01, -0.14); }
    if (has('bumper')) { const by = 0.16; for (const sx of [-1, 1]) box(0.09, 0.12, veh.L + 0.7, sx * (veh.W / 2 + 0.2), by, 0.05, black, 0.04); box(veh.W + 0.5, 0.12, 0.09, 0, by, fz + 0.12, black, 0.04); box(veh.W + 0.5, 0.12, 0.09, 0, by, rz - 0.1, black, 0.04); }
  }
  if (cos.includes('lightbar')) { const y = mount.roofY + 0.07, z = mount.roofZ; box(mount.w * 0.8, 0.04, 0.05, 0, y - 0.04, z, black, 0); for (let i = 0; i < 4; i++) cyl(0.07, 0.06, (i - 1.5) * mount.w * 0.22, y + 0.05, z + 0.02, lamp, 'z'); }
  if (cos.includes('bullbar')) { const z = mount.frontZ + 0.08, y = mount.frontY; for (const s of [-1, 1]) cyl(0.03, 0.5, s * mount.w * 0.3, y + 0.15, z, metal); cyl(0.03, mount.w * 0.8, 0, y + 0.4, z, metal, 'x'); cyl(0.03, mount.w * 0.8, 0, y + 0.1, z, metal, 'x'); }
  if (cos.includes('spoiler')) { const z = mount.rearZ + 0.12, y = mount.rearY + 0.35; for (const s of [-1, 1]) box(0.04, 0.35, 0.1, s * mount.w * 0.3, y - 0.17, z, black, 0); box(mount.w * 1.05, 0.04, 0.32, 0, y, z, accent, 0.015, 0.15); for (const s of [-1, 1]) box(0.03, 0.16, 0.34, s * mount.w * 0.52, y + 0.03, z, paint, 0.01); }
  if (cos.includes('flag')) { const x = -mount.w * 0.42, z = mount.rearZ + 0.2; cyl(0.012, 2.0, x, mount.rearY + 1.0, z, metal); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.26), new THREE.MeshStandardMaterial({ color: 0xff6a00, side: THREE.DoubleSide, roughness: 0.8 })); f.position.set(x, mount.rearY + 1.85, z - 0.22); f.rotation.y = Math.PI / 2; body.add(f); root.userData.flag = f; }
  if (cos.includes('stacks')) for (const s of [-1, 1]) { cyl(0.045, 0.8, s * mount.w * 0.44, mount.rearY + 0.3, mount.rearZ + 0.35, metal); }
  if (cos.includes('cooler')) { const y = mount.roofed ? mount.roofY + 0.14 : mount.rearY + 0.14, z = mount.roofed ? -0.3 : mount.rearZ + 0.3; box(0.5, 0.26, 0.34, 0, y, z, M({ color: 0x2277cc, roughness: 0.5 }), 0.04); box(0.52, 0.06, 0.36, 0, y + 0.15, z, M({ color: 0xffffff, roughness: 0.5 }), 0.02); }
  if (cos.includes('mudflaps')) for (const [x, , z, r, , front] of wheelsDef) if (!front) box(0.24, 0.28, 0.02, x, r * 0.9, z - r - 0.06, black, 0);
  if (cos.includes('spare')) { if (mount.roofed) cyl(0.24, 0.15, 0, mount.roofY + 0.12, -0.45, rubber); else cyl(0.22, 0.14, 0, mount.rearY + 0.2, mount.rearZ - 0.06, rubber, 'z'); }
  let glow = null; if (cos.includes('underglow')) { glow = new THREE.MeshBasicMaterial({ color: cAcc, toneMapped: false }); const m = new THREE.Mesh(new THREE.BoxGeometry(mount.w * 0.75, 0.03, veh.L * 0.95), glow); m.position.y = 0.13; body.add(m); if (opt.lights) { const pl = new THREE.PointLight(cAcc, 5, 4.5, 1.5); pl.position.y = 0.1; body.add(pl); } }
  if (cos.includes('snorkel')) { cyl(0.04, 0.95, mount.w * 0.5, mount.frontY + 0.55, mount.frontZ - 0.4, black); box(0.11, 0.1, 0.14, mount.w * 0.5, mount.frontY + 1.05, mount.frontZ - 0.38, black, 0.02); }
  if (cos.includes('jerry')) box(0.2, 0.3, 0.12, mount.w * 0.28, mount.rearY + 0.16, mount.rearZ + 0.08, M({ color: 0xb01818, roughness: 0.6 }), 0.02);
  if (cos.includes('banner') && crew && !opt.ghost) { const b = new THREE.Mesh(new THREE.PlaneGeometry(mount.w * 0.85, 0.11), new THREE.MeshStandardMaterial({ map: textTex(crew.team.toUpperCase(), '#111', '#fff'), roughness: 0.6 })); b.position.set(0, mount.frontY + 0.32, mount.frontZ + 0.015); body.add(b); }
  const exh = [-mount.w * 0.3, 0.3, mount.rearZ - 0.08];
  if (!veh.electric) for (let i = 0; i <= Math.min(2, setup.engine || 0); i++) cyl(0.035 + 0.006 * (setup.engine || 0), 0.26, exh[0] + i * 0.11, exh[1], exh[2] + 0.06, metal, 'z');
  if (mount.roofed && !opt.ghost) { const rn = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshStandardMaterial({ map: numTex(setup.num ?? 7), roughness: 0.6 })); rn.rotation.x = -Math.PI / 2; rn.position.set(0, mount.roofY + 0.005, mount.roofZ - 0.7); body.add(rn); }
  // side graphics, bezels, mud, antenna, flame, visible parts
  const splats = [], sideX = mount.w * 0.5 + 0.032; let ant = null, flame = null;
  if (!opt.ghost) {
    if (crew) for (const sx of [-1, 1]) { const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.085), new THREE.MeshStandardMaterial({ map: textTex(crew.team.toUpperCase(), '#111', '#fff'), roughness: 0.6 })); nm.position.set(sx * sideX, mount.frontY + 0.2, 0.25); nm.rotation.y = sx * Math.PI / 2; body.add(nm); }
    for (const sx of [-1, 1]) { const sn = new THREE.Mesh(new THREE.CircleGeometry(0.15, 18), new THREE.MeshStandardMaterial({ map: numTex(setup.num ?? 7), roughness: 0.6 })); sn.position.set(sx * sideX, mount.frontY + 0.12, -0.5); sn.rotation.y = sx * Math.PI / 2; body.add(sn); }
    for (const q of lampPos) { const bz = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 5, 16), black); bz.position.set(q[0], q[1], q[2] - 0.035); body.add(bz); }
    for (let i = 0; i < 12; i++) { const sx = i % 2 ? 1 : -1, sm = new THREE.MeshBasicMaterial({ color: 0x4a3a2a, transparent: true, opacity: 0, depthWrite: false }), m = new THREE.Mesh(new THREE.CircleGeometry(0.07 + (i % 4) * 0.035, 7), sm); m.position.set(sx * (sideX + 0.004), 0.3 + ((i * 37) % 10) * 0.035, -veh.L * 0.5 + ((i * 53) % 10) * veh.L * 0.1); m.rotation.y = sx * Math.PI / 2; m.scale.y = 0.6 + (i % 3) * 0.3; body.add(m); splats.push([sm, 0.12 + i * 0.07]); }
    if (!cos.includes('flag')) { ant = new THREE.Group(); ant.position.set(mount.w * 0.42, mount.rearY, mount.rearZ + 0.25); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 1.1, 5), black); rod.position.y = 0.55; const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), M({ color: 0xff6a00, roughness: 0.5 })); tip.position.y = 1.1; ant.add(rod, tip); body.add(ant); }
    flame = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.8, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); flame.rotation.x = -Math.PI / 2; flame.position.set(0, 0.42, mount.rearZ - 0.5); flame.visible = false; body.add(flame);
    box(0.3, 0.045, 0.03, 0, mount.rearY + 0.24, mount.rearZ + 0.01, tail, 0.01);
    if ((setup.armor || 0) >= 1) box(mount.w * 0.72, 0.03, 0.7, 0, 0.17, veh.L * 0.3, metal, 0.01);
    if ((setup.cooling || 0) >= 1) { box(0.34, 0.18, 0.03, 0, mount.frontY - 0.02, mount.frontZ + 0.025, black, 0.01); box(0.38, 0.02, 0.035, 0, mount.frontY + 0.08, mount.frontZ + 0.03, metal, 0); if (setup.cooling >= 2) for (const sx of [-1, 1]) cyl(0.07, 0.02, sx * 0.09, mount.frontY - 0.02, mount.frontZ + 0.045, metal, 'z'); }
  }
  // number plates
  if (!opt.ghost) { const nt = numTex(setup.num ?? 7); const pm = new THREE.MeshStandardMaterial({ map: nt, roughness: 0.6 });
    for (const [z, ry] of [[mount.frontZ + 0.01, 0], [mount.rearZ - 0.01, Math.PI]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), pm); p.position.set(0, mount.frontY + (ry ? 0.1 : 0.12), z); p.rotation.y = ry; body.add(p); } }
  // nobody on board: every vehicle in this game drives itself
  // ---- detail kit: cockpit, front end, frame. Static parts are merged per material to keep draw calls low.
  const dyn = { needles: [], warn: [], leds: [], springs: [], axles: [], treads: [] }, full = !opt.ghost && !opt.lite;
  if (full) {
    const bkt = new Map(), E = (rx, ry, rz) => new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), one = new THREE.Vector3(1, 1, 1);
    const sd = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), E(rx, ry, rz), one)); let a = bkt.get(mat); if (!a) bkt.set(mat, a = []); a.push(geo); };
    const B = (w, h, d) => new THREE.BoxGeometry(w, h, d), C = (r, h, n = 8) => new THREE.CylinderGeometry(r, r, h, n), Sp = (r) => new THREE.SphereGeometry(r, 8, 6);
    const dm = (geo, mat, par, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); par.add(m); return m; };
    const red = M({ color: 0xc81e1e, roughness: 0.5 }), matte = M({ color: 0x1c1d20, roughness: 1 }), crewM = M({ color: crew ? crew.c1 : cAcc, roughness: 0.45, metalness: 0.3 }), white = M({ color: 0xf0f0ee, roughness: 0.6 }), yel = M({ color: 0xf2c200, roughness: 0.6 });
    const frameM = M({ color: [0x16171a, crew ? crew.c1 : cBody, 0x9aa0a6][setup.frame || 0], roughness: (setup.frame || 0) === 2 ? 0.35 : 0.7, metalness: (setup.frame || 0) === 2 ? 0.8 : 0.3 }); frameM.userData.base = frameM.color.clone(); dyn.frameM = frameM;
    const ind = M({ color: 0xff9900, emissive: 0xff8800, emissiveIntensity: 0.3 }); dyn.ind = ind;
    const A = { golfcart: { dash: [0, 0.93, 0.66, 1.0], ped: [0.27, 0.46, 0.78], hood: [0.84, 0.72, 1.16, 1.0], ws: [1.0, 1.72, 0.74, 1.05], co: -0.27 }, mower: { dash: [0, 1.0, 0.22, 0.5], ped: [0.24, 0.5, 0.2], hood: [0.96, 0.15, 0.85, 0.56], co: 0 }, scooter: { dash: [0, 1.0, 0.34, 0.3], hood: [0.52, 0.34, 0.68, 0.5], co: 0, tiller: [0, 1.06, 0.3] }, zeroturn: { dash: [0.4, 0.86, -0.25, 0.18], hood: [0.27, 0.0, 0.75, 1.3], co: 0, bars: 1 }, tractor: { dash: [0, 1.3, 0.12, 0.5], ped: [0.2, 0.72, 0.0], hood: [1.22, 0.15, 1.08, 0.55], co: 0 }, tug: { dash: [0, 1.02, 0.47, 1.15], ped: [0.3, 0.78, 0.55], hood: [1.01, 0.47, 1.0, 1.25], ws: [1.15, 1.85, 0.5, 1.15], co: -0.3 }, kart: { dash: [0, 0.47, 0.42, 0.3], ped: [0.18, 0.14, 0.62], hood: [0.26, 0.52, 0.92, 0.5], co: 0 }, utv: { dash: [0, 1.04, 0.57, 1.2], ped: [0.3, 0.63, 0.72], hood: [1.02, 0.65, 1.4, 1.25], co: -0.3 } }[k];
    const D = A.dash, swx = swPos ? swPos[0] : 0, fz = mount.frontZ, fy = mount.frontY, fw = mount.w;
    for (const w of sw) { const r = w.geometry.parameters.radius; w.geometry = new THREE.TorusGeometry(r, 0.024, 8, 24); const ns = k === 'golfcart' ? 2 : k === 'tug' ? 4 : 3;
      for (let q = 0; q < ns; q++) { const a = k === 'golfcart' ? (q ? 1.571 : -1.571) : q / ns * 6.283 + Math.PI; dm(B(0.03, r, 0.016), black, w, Math.sin(a) * r / 2, Math.cos(a) * r / 2, 0, 0, 0, -a); }
      dm(C(0.045, 0.03, 12), black, w, 0, 0, 0, Math.PI / 2); dm(C(0.027, 0.012, 12), crewM, w, 0, 0, 0.02, Math.PI / 2); dm(B(0.014, 0.03, 0.05), white, w, 0, r, 0);
      if (k === 'kart' || k === 'utv') dm(C(0.03, 0.05, 10), metal, w, 0, 0, -0.04, Math.PI / 2); if (k === 'tractor') dm(Sp(0.028), black, w, r * 0.7, r * 0.7, 0.03); if (k === 'utv') for (const sx of [-1, 1]) dm(B(0.06, 0.03, 0.008), metal, w, sx * r * 0.75, 0.01, -0.03);
      sd(B(0.09, 0.09, 0.22), matte, w.position.x, w.position.y - 0.1, w.position.z + 0.1, 0.65); for (const sx of [-1, 1]) sd(C(0.008, 0.12, 5), black, w.position.x + sx * 0.09, w.position.y - 0.07, w.position.z + 0.06, 0, 0, 1.4); sd(C(0.012, 0.03, 6), metal, w.position.x + 0.05, w.position.y - 0.13, w.position.z + 0.03, 1.2); sd(B(0.02, 0.035, 0.006), red, w.position.x + 0.05, w.position.y - 0.17, w.position.z + 0.02); }
    if (A.tiller) { for (const sx of [-1, 1]) { sd(C(0.022, 0.11, 8), black, sx * 0.21, 1.06, 0.3, 0, 0, 1.571); sd(B(0.1, 0.012, 0.02), metal, sx * 0.19, 1.04, 0.35); } sd(B(0.16, 0.08, 0.1), matte, 0, 1.08, 0.31, 0.5); }
    if (A.bars) for (const sx of [-1, 1]) sd(C(0.026, 0.16, 8), black, sx * 0.18, 1.14, 0.2, 0, 0, 1.571);
    sd(B(D[3], 0.16, 0.08), matte, D[0], D[1], D[2], -0.3); sd(B(D[3] * 0.98, 0.02, 0.12), matte, D[0], D[1] + 0.085, D[2] + 0.02); sd(B(0.3, 0.13, 0.1), matte, swx, D[1] + 0.04, D[2] - 0.03, -0.3);
    const cl = new THREE.Group(); cl.position.set(swx, D[1] + 0.05, D[2] - 0.085); cl.rotation.set(0.3, Math.PI, 0); body.add(cl); dyn.cl = cl;
    const dialT = (lab) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#0b0c0e'; g.beginPath(); g.arc(64, 64, 62, 0, 6.3); g.fill(); g.strokeStyle = '#e8e8e8'; g.lineWidth = 3; for (let q = 0; q <= 10; q++) { const a = Math.PI * 0.75 + q / 10 * Math.PI * 1.5; g.beginPath(); g.moveTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); g.lineTo(64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58); g.stroke(); } g.strokeStyle = '#ff3b30'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 56, Math.PI * 1.95, Math.PI * 2.25); g.stroke(); g.fillStyle = '#e8e8e8'; g.font = 'bold 18px Arial'; g.textAlign = 'center'; g.fillText(lab, 64, 100); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    dyn.faces = [];
    for (const [x, y, r, lab] of [[-0.075, 0, 0.06, 'MPH'], [0.075, 0, 0.06, 'RPM'], [-0.03, -0.06, 0.026, 'T'], [0.03, -0.06, 0.026, 'B']]) { const tx = dialT(lab), fm = new THREE.MeshStandardMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0, roughness: 0.4 }); dyn.faces.push(fm); dm(new THREE.CircleGeometry(r, 20), fm, cl, x, y, 0.001); const ng = new THREE.Group(); ng.position.set(x, y, 0.004); cl.add(ng); dm(B(0.006, r * 0.85, 0.002), new THREE.MeshBasicMaterial({ color: 0xff5a1a }), ng, 0, r * 0.4, 0); dyn.needles.push(ng); }
    [0xff2a1a, 0xffa000, 0xffa000, 0xff2a1a, 0xff2a1a, 0x3a7aff, 0xff2a1a, 0x35ff5a].forEach((c, q) => { const m = new THREE.MeshBasicMaterial({ color: 0x1a1a1a }); m.userData.on = c; dm(new THREE.CircleGeometry(0.009, 8), m, cl, -0.07 + q * 0.02, -0.098, 0.001); dyn.warn.push(m); });
    [0x35ff5a, 0x35ff5a, 0xffc21a, 0xffc21a, 0xff2a1a].forEach((c, q) => { const m = new THREE.MeshBasicMaterial({ color: 0x1a1a1a }); m.userData.on = c; dm(B(0.016, 0.008, 0.002), m, cl, -0.04 + q * 0.02, 0.075, 0.001); dyn.leds.push(m); });
    { const c = document.createElement('canvas'); c.width = c.height = 64; dyn.gearC = c; dyn.gearT = new THREE.CanvasTexture(c); dm(new THREE.PlaneGeometry(0.034, 0.034), new THREE.MeshBasicMaterial({ map: dyn.gearT }), cl, 0, 0.005, 0.002); }
    { const cx = A.co || -0.16, tm = new THREE.Group(); tm.position.set(cx, D[1] + 0.07, D[2] - 0.075); tm.rotation.set(0.3, Math.PI, 0); body.add(tm); dm(B(0.2, 0.09, 0.05), matte, tm, 0, 0, -0.026); const c = document.createElement('canvas'); c.width = 160; c.height = 64; dyn.tripC = c; dyn.tripT = new THREE.CanvasTexture(c); dm(new THREE.PlaneGeometry(0.18, 0.072), new THREE.MeshBasicMaterial({ map: dyn.tripT }), tm, 0, 0, 0.001);
      const px = D[0] + (cx < 0 ? 0.05 : -0.2); sd(B(0.16, 0.06, 0.03), matte, px, D[1] - 0.02, D[2] - 0.05, -0.3); for (let q = 0; q < 4; q++) sd(C(0.006, 0.03, 5), metal, px - 0.05 + q * 0.033, D[1] - 0.0, D[2] - 0.075, -0.9); sd(C(0.018, 0.02, 10), red, px + 0.1, D[1] - 0.02, D[2] - 0.07, 1.27);
      const fy2 = (A.ped ? A.ped[1] : D[1] - 0.5) + 0.02; sd(C(0.05, 0.3, 10), red, cx, fy2, D[2] - 0.2, 0, 0, 1.571); sd(C(0.02, 0.06, 6), black, cx - 0.17, fy2, D[2] - 0.2, 0, 0, 1.571);
      sd(C(0.006, 0.2, 5), black, cx - 0.1, D[1] + 0.2, D[2] - 0.04, 0.4, 0, 0.2); dyn.mapL = M({ color: 0xfff0c8, emissive: 0xffe0a0, emissiveIntensity: 0 }); dm(Sp(0.02), dyn.mapL, body, cx - 0.12, D[1] + 0.3, D[2] - 0.09);
      sd(B(0.08, 0.04, 0.05), black, D[0], D[1] + 0.12, D[2] - 0.01); dm(Sp(0.006), new THREE.MeshBasicMaterial({ color: 0x35ff5a }), body, D[0] + 0.02, D[1] + 0.13, D[2] - 0.04);
      dm(B(0.075, 0.13, 0.012), new THREE.MeshBasicMaterial({ color: 0x1f5a86 }), body, D[0] + (cx < 0 ? 0.0 : 0.16), D[1] + 0.16, D[2] - 0.05, 0.3);
      for (const vx of [-0.42, 0.42]) if (Math.abs(vx) < D[3] / 2) for (let q = 0; q < 3; q++) sd(B(0.09, 0.008, 0.012), black, D[0] + vx, D[1] + 0.02 + q * 0.018, D[2] - 0.05, -0.3);
      if (D[3] > 0.6) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.03), new THREE.MeshStandardMaterial({ map: textTex('StreetIllegalRally', '#ffd400', '#111'), roughness: 0.6 })); st.position.set(cx, D[1] - 0.02, D[2] - 0.062); st.rotation.set(0.3, Math.PI, 0); body.add(st); sd(B(0.2, 0.004, 0.004), black, cx, D[1] - 0.05, D[2] - 0.05); sd(new THREE.TorusGeometry(0.05, 0.01, 5, 10, Math.PI), black, cx - 0.2, D[1] + 0.1, D[2] - 0.04, 0, 1.571, 0); }
      if (k === 'golfcart') { for (const sx of [-0.06, 0.06]) sd(new THREE.TorusGeometry(0.04, 0.008, 5, 12), black, sx, D[1] + 0.1, D[2] + 0.03, 1.571); sd(C(0.033, 0.1, 10), white, 0.06, D[1] + 0.1, D[2] + 0.03); sd(B(0.09, 0.004, 0.13), white, -0.3, D[1] + 0.1, D[2] + 0.02); sd(C(0.005, 0.1, 5), yel, -0.26, D[1] + 0.106, D[2] + 0.02, 1.571); sd(Sp(0.03), white, 0.35, A.hood[0] + 0.03, A.hood[2] - 0.1); }
      if (k === 'mower' || k === 'tractor' || k === 'zeroturn') { sd(C(0.008, 0.05, 5), metal, D[0] + 0.14, D[1] + 0.02, D[2] - 0.05, 1.2); sd(Sp(0.016), black, D[0] + 0.14, D[1] + 0.03, D[2] - 0.075); sd(B(0.012, 0.14, 0.012), black, D[0] - 0.16, D[1] + 0.05, D[2] - 0.04, -0.4); sd(Sp(0.022), yel, D[0] - 0.16, D[1] + 0.12, D[2] - 0.07); sd(B(0.06, 0.03, 0.006), white, D[0] - 0.1, D[1] - 0.04, D[2] - 0.062, -0.3); } }
    if (A.ped) { const P2 = A.ped; dyn.gas = dm(B(0.05, 0.13, 0.012), metal, body, P2[0] - 0.08, P2[1], P2[2], -0.6); dyn.brk = dm(B(0.09, 0.09, 0.012), metal, body, P2[0] + 0.06, P2[1], P2[2], -0.6); sd(B(0.3, 0.012, 0.2), black, A.co || -0.2, P2[1] - 0.05, P2[2] - 0.05, -0.5); sd(B(0.34, 0.008, 0.4), matte, P2[0], P2[1] - 0.1, P2[2] - 0.2); for (let q = 0; q < 4; q++) sd(B(0.3, 0.004, 0.012), black, P2[0], P2[1] - 0.094, P2[2] - 0.34 + q * 0.09);
      const lv = new THREE.Group(); lv.position.set(P2[0] - (A.co ? P2[0] : 0.22), P2[1] + 0.02, P2[2] - 0.42); body.add(lv); dm(C(0.01, 0.24, 6), metal, lv, 0, 0.12, 0); dm(Sp(0.028), black, lv, 0, 0.25, 0); dyn.lever = lv; sd(B(0.07, 0.03, 0.09), matte, lv.position.x, lv.position.y, lv.position.z);
      const hb = new THREE.Group(); hb.position.set(lv.position.x + 0.07, P2[1] + 0.03, P2[2] - 0.5); body.add(hb); dm(B(0.02, 0.022, 0.24), black, hb, 0, 0, 0.12); dm(C(0.014, 0.07, 6), red, hb, 0, 0, 0.26, 1.571); dyn.hbrake = hb; }
    for (let q = 0; q < 5; q++) sd(B(fw * 0.5, 0.012, 0.02), black, 0, fy - 0.07 + q * 0.03, fz + 0.012); dm(new THREE.CircleGeometry(0.035, 12), crewM, body, 0, fy + 0.26, fz + 0.016);
    for (const sx of [-1, 1]) { sd(B(0.05, 0.16, 0.06), black, sx * fw * 0.33, fy - 0.16, fz + 0.05); sd(Sp(0.045), black, sx * fw * 0.5, fy - 0.16, fz + 0.03); sd(B(0.03, 0.02, 0.012), white, sx * fw * 0.46, fy - 0.05, fz + 0.012); sd(B(0.22, 0.24, 0.012), black, sx * (veh.W / 2), veh.wr * 0.9, veh.L / 2 - veh.wr - 0.08); }
    dyn.bumper = dm(C(0.028, fw * 0.95, 8), metal, body, 0, fy - 0.2, fz + 0.09, 0, 0, 1.571); sd(new THREE.TorusGeometry(0.03, 0.009, 5, 10), red, fw * 0.24, fy - 0.24, fz + 0.1, 0, 1.571, 0); sd(B(0.3, 0.3, 0.01), black, 0, fy + 0.12, fz + 0.004); sd(B(fw * 0.8, 0.02, 0.08), black, 0, fy - 0.3, fz + 0.04);
    lampPos.forEach((q, n) => { sd(C(0.09, 0.07, 12), black, q[0], q[1], q[2] - 0.09, 1.571); dm(B(0.05, 0.035, 0.02), ind, body, q[0] + Math.sign(q[0]) * 0.13, q[1], q[2] - 0.05); for (const a of [0, 1.571]) sd(B(0.16, 0.008, 0.008), metal, q[0], q[1], q[2] + 0.012, 0, 0, a); });
    dyn.fog = M({ color: 0xfff4b0, emissive: 0xffe060, emissiveIntensity: 0.2 }); for (const sx of [-1, 1]) { sd(C(0.05, 0.05, 10), black, sx * fw * 0.2, fy - 0.2, fz + 0.12, 1.571); dm(new THREE.CircleGeometry(0.043, 10), dyn.fog, body, sx * fw * 0.2, fy - 0.2, fz + 0.147); }
    { const H = A.hood; for (const sx of [-1, 1]) sd(C(0.012, 0.03, 6), metal, sx * H[3] * 0.38, H[0] + 0.01, H[2] - 0.08); for (let q = 0; q < 4; q++) sd(B(H[3] * 0.3, 0.006, 0.02), black, 0, H[0] + 0.004, H[1] + (H[2] - H[1]) * (0.35 + q * 0.1)); dm(B(0.03, 0.012, (H[2] - H[1]) * 0.9), paint, body, 0, H[0] + 0.004, (H[1] + H[2]) / 2); }
    const rp = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.05), new THREE.MeshStandardMaterial({ map: textTex('StreetIllegalRally', '#111', '#ffd400'), roughness: 0.6 })); rp.position.set(0, fy + 0.02, fz + 0.012); body.add(rp);
    if (k === 'tractor') for (let q = 0; q < 5; q++) sd(B(0.07, 0.22, 0.1), frameM, -0.16 + q * 0.08, 0.5, fz + 0.12); if (k === 'mower' || k === 'zeroturn') for (const sx of [-1, 1]) sd(C(0.04, 0.06, 8), black, sx * 0.4, 0.06, k === 'mower' ? 0.5 : 0.82, 0, 0, 1.571);
    if (k === 'kart') for (const [x, z] of [[-0.2, 0.6], [0.2, 0.6], [-0.2, 0.86], [0.2, 0.86]]) sd(C(0.01, 0.01, 6), metal, x, 0.255, z); if (k === 'scooter') { sd(B(0.22, 0.2, 0.16), M({ color: 0xc8a878, roughness: 0.9 }), 0, 0.9, 0.58); sd(Sp(0.05), M({ color: 0x4a9a3a }), 0.04, 1.02, 0.58); }
    if (k === 'utv') { sd(C(0.05, 0.22, 10), metal, 0, fy - 0.08, fz + 0.1, 0, 0, 1.571); sd(new THREE.TorusGeometry(0.025, 0.008, 5, 8), red, 0, fy - 0.16, fz + 0.16); for (const sx of [-1, 1]) sd(C(0.012, 0.12, 6), metal, sx * 0.13, fy - 0.08, fz + 0.16); } if (k === 'tug') { sd(B(fw * 0.7, 0.18, 0.06), black, 0, fy + 0.02, fz + 0.1); for (let q = 0; q < 5; q++) sd(B(0.02, 0.18, 0.02), matte, -0.3 + q * 0.15, fy + 0.02, fz + 0.14); } if (k === 'zeroturn') for (let q = 0; q < 4; q++) sd(B(0.5, 0.004, 0.05), matte, 0, 0.265, 0.3 + q * 0.09);
    if (A.ws) { const [y0, y1, z, w] = A.ws, ym = (y0 + y1) / 2; for (const sx of [-1, 1]) sd(B(0.03, y1 - y0, 0.03), black, sx * w / 2, ym, z + 0.02, -0.12); sd(B(w, 0.03, 0.03), black, 0, y1, z - 0.02); sd(B(w, 0.03, 0.03), black, 0, y0, z + 0.07); sd(B(w * 0.98, 0.1, 0.006), matte, 0, y1 - 0.07, z - 0.005, -0.12);
      const wp = new THREE.Group(); wp.position.set(0, y0 + 0.03, z + 0.085); wp.rotation.x = -0.12; body.add(wp); dm(B(0.012, (y1 - y0) * 0.8, 0.012), black, wp, 0, (y1 - y0) * 0.4, 0); dyn.wiper = wp;
      dyn.film = new THREE.MeshBasicMaterial({ color: 0x7a6a50, transparent: true, opacity: 0, depthWrite: false }); dm(new THREE.PlaneGeometry(w * 0.96, (y1 - y0) * 0.9), dyn.film, body, 0, ym, z + 0.04, -0.12);
      const cc = document.createElement('canvas'); cc.width = cc.height = 128; const g = cc.getContext('2d'); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.5; for (let q = 0; q < 9; q++) { g.beginPath(); g.moveTo(50, 70); let x = 50, y = 70; for (let j = 0; j < 5; j++) { x += Math.cos(q * 0.7 + j * 0.3) * 14; y += Math.sin(q * 0.7 + j * 0.2) * 14; g.lineTo(x, y); } g.stroke(); } dyn.crack = dm(new THREE.PlaneGeometry(w * 0.6, (y1 - y0) * 0.7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cc), transparent: true, depthWrite: false }), body, w * 0.12, ym, z + 0.045, -0.12); dyn.crack.visible = false; }
    { const wr2 = veh.wr, L = veh.L, W = veh.W, ry = wr2 + 0.07; for (const sx of [-1, 1]) { sd(B(0.05, 0.07, L + 0.5), frameM, sx * W * 0.27, ry, 0); sd(C(0.025, L * 0.62, 8), frameM, sx * (W / 2 + 0.02), wr2 * 1.1, 0, 1.571); for (let q = 0; q < 4; q++) sd(C(0.012, 0.012, 6), metal, sx * (W * 0.27 + 0.028), ry, -L * 0.4 + q * L * 0.27, 0, 0, 1.571); for (const z of [-L * 0.3, L * 0.3]) sd(C(0.035, 0.04, 8), black, sx * W * 0.27, ry + 0.055, z); sd(B(0.05, 0.03, 0.012), red, sx * mount.w * 0.36, mount.rearY - 0.12, mount.rearZ - 0.012); sd(B(0.025, 0.025, 0.4), metal, sx * 0.12, ry + 0.12, -0.2); sd(B(0.09, 0.012, 0.14), metal, sx * W * 0.27, ry - 0.045, sx * L * 0.2); }
      for (const z of [-L * 0.42, 0, L * 0.42]) sd(B(W * 0.54, 0.05, 0.05), frameM, 0, ry, z); sd(C(0.02, L * 0.5, 6), metal, 0, wr2, -L * 0.22, 1.571); sd(C(0.012, W * 0.8, 6), metal, 0, ry - 0.02, L * 0.5 - 0.12, 0, 0, 1.571); sd(C(0.016, W * 0.86, 6), black, 0, wr2 + 0.02, L * 0.5 + 0.06, 0, 0, 1.571);
      if (!veh.electric) { sd(C(0.022, L * 0.8, 6), metal, -W * 0.16, ry - 0.05, -L * 0.15, 1.571); sd(C(0.06, 0.26, 10), metal, -W * 0.16, ry - 0.05, -L * 0.3, 1.571); sd(B(0.15, 0.012, 0.3), M({ color: 0xc8c8c0, metalness: 0.9, roughness: 0.5 }), -W * 0.16, ry + 0.02, -L * 0.3); sd(B(0.28, 0.14, 0.3), black, W * 0.1, ry + 0.02, -L * 0.05); dm(new THREE.CircleGeometry(0.035, 10), red, body, mount.w * 0.5 + 0.033, mount.rearY - 0.05, mount.rearZ + 0.45, 0, Math.PI / 2, 0); }
      else { sd(B(W * 0.44, 0.14, L * 0.4), M({ color: 0x2a2e33, roughness: 0.6 }), 0, ry + 0.02, -0.05); sd(B(W * 0.44, 0.02, 0.06), yel, 0, ry + 0.095, -0.05); dyn.charge = new THREE.MeshBasicMaterial({ color: 0x35ff5a }); dm(new THREE.RingGeometry(0.022, 0.034, 12), dyn.charge, body, mount.w * 0.5 + 0.033, mount.rearY - 0.05, mount.rearZ + 0.45, 0, Math.PI / 2, 0); }
      sd(B(0.06, 0.05, 0.16), frameM, 0, ry, mount.rearZ - 0.06); sd(Sp(0.03), metal, 0, ry + 0.05, mount.rearZ - 0.13); sd(C(0.024, mount.w * 0.9, 8), metal, 0, ry + 0.02, mount.rearZ - 0.07, 0, 0, 1.571); sd(new THREE.TorusGeometry(0.035, 0.01, 5, 10), red, -mount.w * 0.3, ry, mount.rearZ - 0.1, 0, 1.571, 0);
      dm(Sp(0.012), new THREE.MeshBasicMaterial({ color: 0xfff0d0 }), body, 0, mount.frontY + 0.27, mount.rearZ - 0.02); sd(B(0.08, 0.04, 0.004), metal, W * 0.27 + 0.027, ry, 0.1, 0, 1.571, 0);
      for (const fr of [1, 0]) { const wdq = wheelsDef[fr ? 0 : 2], ax = new THREE.Group(); ax.position.set(0, wdq[1], wdq[2]); root.add(ax); dm(C(0.03, W - 0.1, 8), frameM, ax, 0, 0, 0, 0, 0, 1.571); if (!fr || veh.drive === '4wd') dm(Sp(0.085), metal, ax, 0, 0, 0).scale.set(1, 0.9, 1.1); if (fr) { dm(C(0.014, W * 0.78, 6), metal, ax, 0, 0.03, -0.1, 0, 0, 1.571); for (const sx of [-1, 1]) dm(C(0.022, 0.08, 6), black, ax, sx * W * 0.3, 0.03, -0.1, 0, 0, 1.571); } ax.userData.y = wdq[1]; dyn.axles.push(ax); } }
    { const wr2 = veh.wr, L = veh.L, W = veh.W, ry = wr2 + 0.07;
      for (const sx of [-1, 1]) for (const z of [-L * 0.3, L * 0.3]) { const jp = new THREE.ConeGeometry(0.035, 0.05, 3); jp.rotateX(Math.PI); sd(jp, yel, sx * W * 0.27, ry - 0.06, z); sd(new THREE.TorusGeometry(0.022, 0.006, 4, 8), metal, sx * (W * 0.27 + 0.04), ry + 0.02, z * 1.25, 0, 1.571, 0); }
      for (const z of [-L * 0.42, L * 0.42]) for (const sx of [-1, 1]) sd(B(0.09, 0.012, 0.09), frameM, sx * (W * 0.27 - 0.05), ry, z + (z > 0 ? -0.05 : 0.05), 0, sx * 0.785, 0);
      sd(B(W * 0.5, 0.012, L * 0.5), metal, 0, ry - 0.05, L * 0.12); for (const sx of [-1, 1]) sd(B(0.14, 0.02, L * 0.42), matte, sx * (W / 2 + 0.03), ry + 0.03, 0);
      if (!veh.electric) { sd(B(0.3, 0.2, 0.3), M({ color: 0x55585c, metalness: 0.7, roughness: 0.5 }), 0, ry + 0.13, L * 0.28); sd(B(0.24, 0.05, 0.24), black, 0, ry + 0.0, L * 0.28); sd(B(0.18, 0.14, 0.24), metal, 0, ry + 0.06, L * 0.05); dyn.pulley = dm(C(0.06, 0.03, 10), metal, body, 0.1, ry + 0.12, L * 0.28 + 0.17, 1.571); dm(B(0.1, 0.012, 0.012), black, dyn.pulley, 0, 0.016, 0); for (const z of [-L * 0.05, -L * 0.3]) sd(C(0.006, 0.07, 4), black, -W * 0.16, ry - 0.01, z); dyn.tip = dm(C(0.03, 0.1, 8), M({ color: 0xd0d0d0, metalness: 1, roughness: 0.2 }), body, -W * 0.16, ry - 0.05, -L * 0.57, 1.571); }
      else { sd(C(0.1, 0.22, 12), M({ color: 0x8a9099, metalness: 0.8, roughness: 0.4 }), 0, wr2 + 0.02, -L * 0.36, 0, 0, 1.571); const hv = M({ color: 0xff7a00, roughness: 0.6 }); for (const sx of [-1, 1]) sd(C(0.012, L * 0.3, 5), hv, sx * 0.08, ry - 0.03, -L * 0.22, 1.571); }
      if (mount.roofed) for (const sx of [-1, 1]) sd(C(0.016, 0.36, 5), black, sx * mount.w * 0.44, mount.roofY - 0.16, mount.rearZ + 0.5, -0.7);
      if (setup.glow) { dyn.glowM = new THREE.MeshBasicMaterial({ map: blobTex(1), color: [0, crew ? crew.c1 : cAcc, 0x8fd8ff, 0xff4fd8][setup.glow], transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }); const gp = new THREE.Mesh(new THREE.PlaneGeometry(W * 2.3, L * 1.9), dyn.glowM); gp.rotation.x = -Math.PI / 2; gp.position.y = 0.04; root.add(gp); } }
    for (const [mat, list] of bkt) { const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = true; body.add(m); }
  }
  // wheels
  const wheels = [], disc = M({ color: 0x555555, metalness: 0.8, roughness: 0.4, emissive: 0xff5a10, emissiveIntensity: 0 }), spring = M({ color: 0xf2c200, roughness: 0.5 });
  const ws = setup.wsize ? 1.12 : 1, wd = setup.wide ? 1.25 : 1, rimFin = setup.rimFin || 0; if (rimFin === 1) { rim.metalness = 1; rim.roughness = 0.12; } else if (rimFin === 2) { rim.metalness = 0.1; rim.roughness = 0.9; }
  const tyreM = rubber.clone(); tyreM.userData.base = tyreM.color.clone(); const lip = M({ color: 0xd8dce0, metalness: 1, roughness: 0.18 }), capM = M({ color: crew ? crew.c1 : cAcc, roughness: 0.4, metalness: 0.4 }), calM = M({ color: 0xd62828, roughness: 0.5 }), bandM = new THREE.MeshBasicMaterial({ color: { turf: 0x4cd964, at: 0xf0f0f0, mud: 0xff8a1a, stud: 0x3aa8ff, slick: 0xff2a2a, paddle: 0xffd400 }[setup.tire || 'turf'] });
  const barrelM = M({ color: 0x0e0f11, roughness: 0.9, side: THREE.DoubleSide }), bumpM = M({ color: 0xe8b800, roughness: 0.8 }); rim.userData.base = rim.color.clone(); dyn.arms = []; dyn.flaps = [];
  const blurM = new THREE.MeshBasicMaterial({ color: rim.color.clone().multiplyScalar(0.7), transparent: true, opacity: 0, depthWrite: false });
  const letT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128, 128); g.fillStyle = 'rgba(235,235,235,.85)'; g.font = 'bold 22px Arial'; g.textAlign = 'center'; const tx = ('STREET ILLEGAL · ' + (setup.tire || 'turf').toUpperCase() + ' · ').split(''); tx.concat(tx).forEach((ch, q, a) => { g.save(); g.rotate(q / a.length * 6.283); g.fillText(ch, 0, -100); g.restore(); }); return new THREE.CanvasTexture(c); })();
  const letM = new THREE.MeshBasicMaterial({ map: letT, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  for (const [x, y0, z, r0, w0, front] of wheelsDef) { const r = r0 * ws * vwk, y = y0 * ws * vwk, w = w0 * wd, sx = Math.sign(x) || 1;
    const pivot = new THREE.Group(); pivot.position.set(x, y, z); const spin = new THREE.Group(); pivot.add(spin);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 22), tyreM); t.rotation.z = Math.PI / 2; t.castShadow = true; spin.add(t);
    const tt = new THREE.Mesh(new THREE.TorusGeometry(r - w * 0.18, w * 0.2, 6, 22), tyreM); tt.rotation.y = Math.PI / 2; tt.scale.z = 2.3; spin.add(tt);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w * 1.04, 16), rim); h.rotation.z = Math.PI / 2; spin.add(h);
    if (full) { const gs = [], rs = setup.rim || 0, sp = (n, tw, len) => { for (let q = 0; q < n; q++) { const g = new THREE.BoxGeometry(w * 1.1, r * tw, r * len); g.rotateX(q * Math.PI / n); gs.push(g); } };
      if (rs === 0) { sp(2, 0.5, 1.1); } else if (rs === 1) sp(5, 0.2, 1.15); else if (rs === 2) sp(12, 0.07, 1.18); else if (rs === 3) { const g = new THREE.CylinderGeometry(r * 0.6, r * 0.6, w * 1.1, 16); g.rotateZ(Math.PI / 2); gs.push(g); } else sp(3, 0.26, 1.15);
      spin.add(new THREE.Mesh(mergeGeometries(gs), rs === 3 ? rim : black));
      for (const o of [-1, 1]) { const lp = new THREE.Mesh(new THREE.TorusGeometry(r * 0.62, r * 0.035, 5, 20), lip); lp.rotation.y = Math.PI / 2; lp.position.x = o * w * 0.52; spin.add(lp); const lt = new THREE.Mesh(new THREE.RingGeometry(r * 0.66, r * 0.97, 24), letM); lt.rotation.y = Math.PI / 2; lt.position.x = o * (w * 0.5 + r * 0.045); spin.add(lt); }
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, w * 1.14, 10), capM); cap.rotation.z = Math.PI / 2; spin.add(cap);
      const lg = []; for (let q = 0; q < 5; q++) { const g = new THREE.CylinderGeometry(r * 0.035, r * 0.035, w * 1.16, 6); g.rotateZ(Math.PI / 2); g.translate(0, Math.cos(q * 1.257) * r * 0.3, Math.sin(q * 1.257) * r * 0.3); lg.push(g); } if (rs === 4) for (let q = 0; q < 12; q++) { const g = new THREE.CylinderGeometry(r * 0.025, r * 0.025, w * 1.12, 5); g.rotateZ(Math.PI / 2); g.translate(0, Math.cos(q * 0.5236) * r * 0.57, Math.sin(q * 0.5236) * r * 0.57); lg.push(g); }
      { const g = new THREE.CylinderGeometry(r * 0.02, r * 0.02, r * 0.14, 5); g.translate(sx * w * 0.4, r * 0.6, 0); lg.push(g); const g2 = new THREE.BoxGeometry(w * 0.2, r * 0.04, r * 0.16); g2.translate(-sx * w * 0.4, -r * 0.58, 0); lg.push(g2); } spin.add(new THREE.Mesh(mergeGeometries(lg), metal));
      const bd = new THREE.Mesh(new THREE.TorusGeometry(r * 0.985, r * 0.02, 4, 22), bandM); bd.rotation.y = Math.PI / 2; bd.position.x = sx * w * 0.51; spin.add(bd);
      const bl = new THREE.Mesh(new THREE.CircleGeometry(r * 0.6, 18), blurM); bl.rotation.y = sx * Math.PI / 2; bl.position.x = sx * (w * 0.56); pivot.add(bl);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, r * 0.22, r * 0.36), calM); cal.position.set(-sx * w * 0.42, r * 0.36, 0); pivot.add(cal);
      if (k === 'tug' && !front) { const t2 = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), tyreM); t2.rotation.z = Math.PI / 2; t2.position.x = -sx * w * 1.1; spin.add(t2); }
      const T = { turf: [18, 0.05, 0.1, 1.0], at: [11, 0.1, 0.2, 1.02], mud: [8, 0.14, 0.24, 1.04], stud: [14, 0.05, 0.05, 0.5], paddle: [8, 0.2, 0.08, 1.05] }[setup.tire || 'turf']; if (T) { const g2 = []; for (let q = 0; q < T[0]; q++) { const a = q / T[0] * 6.2832, bg = new THREE.BoxGeometry(w * T[3], r * T[1], r * T[2]); bg.translate(0, r, 0); bg.rotateX(a); g2.push(bg); } const tm = new THREE.Mesh(mergeGeometries(g2), setup.tire === 'stud' ? metal : tyreM); spin.add(tm); dyn.treads.push(tm); }
      const dc = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, 0.02, 14), disc); dc.rotation.z = Math.PI / 2; dc.position.x = -sx * (w * 0.5 + 0.02); pivot.add(dc);
      const sg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8), spring); sg.position.set(x - sx * (w * 0.5 + 0.1), y + 0.17, z); root.add(sg); dyn.springs.push(sg); const dp2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 6), black); dp2.position.set(x - sx * (w * 0.5 + 0.1), y + 0.19, z + 0.06); root.add(dp2); }
    if (full) { const lv2 = 0.03 * (setup.suspension || 0) + 0.045 * (setup.ride || 0) + veh.wr * (vwk - 1), mk = (g, m, par, px, py, pz) => { const q = new THREE.Mesh(g, m); q.position.set(px, py, pz); par.add(q); return q; };
      if (setup.wall) { const wl = new THREE.Mesh(setup.wall === 1 ? new THREE.RingGeometry(r * 0.72, r * 0.82, 24) : new THREE.RingGeometry(r * 0.88, r * 0.91, 24), new THREE.MeshBasicMaterial({ color: setup.wall === 1 ? 0xe6e6e0 : 0xd61f1f, side: THREE.DoubleSide })); wl.rotation.y = Math.PI / 2; wl.position.x = sx * (w * 0.5 + r * 0.05); spin.add(wl); }
      const brl = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.56, r * 0.56, w * 0.9, 12, 1, true), barrelM); brl.rotation.z = Math.PI / 2; spin.add(brl);
      mk(new THREE.CylinderGeometry(r * 0.03, r * 0.03, r * 0.05, 5), capM, spin, sx * w * 0.4, r * 0.69, 0); const spc = mk(new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.05, 10), metal, pivot, -sx * (w * 0.5 + 0.05), 0, 0); spc.rotation.z = Math.PI / 2;
      if (setup.lug) { const lg2 = []; for (let q = 0; q < 5; q++) { const g = new THREE.CylinderGeometry(r * 0.045, r * 0.045, 0.02, 6); g.rotateZ(Math.PI / 2); g.translate(sx * w * 0.6, Math.cos(q * 1.257) * r * 0.3, Math.sin(q * 1.257) * r * 0.3); lg2.push(g); } spin.add(new THREE.Mesh(mergeGeometries(lg2), capM)); }
      if (front) mk(new THREE.BoxGeometry(0.03, 0.03, r * 0.7), metal, pivot, -sx * (w * 0.5 + 0.06), -r * 0.2, -r * 0.35);
      // wishbones from the frame rail to the hub; they pivot with wheel travel
      const len = Math.max(0.08, Math.abs(x) - veh.W * 0.27 - w * 0.5), ag = new THREE.Group(); ag.position.set(sx * veh.W * 0.27, y, z); const g1 = new THREE.BoxGeometry(len, 0.025, 0.05); g1.translate(sx * len / 2, 0.07, 0.07); const g2 = new THREE.BoxGeometry(len, 0.025, 0.05); g2.translate(sx * len / 2, -0.05, -0.07); const g3 = new THREE.BoxGeometry(len, 0.03, 0.03); g3.translate(sx * len / 2, -0.05, 0.07); ag.add(new THREE.Mesh(mergeGeometries([g1, g2, g3]), dyn.frameM)); root.add(ag); dyn.arms.push({ g: ag, len, sx });
      mk(new THREE.BoxGeometry(0.07, 0.03, 0.07), metal, root, x - sx * (w * 0.5 + 0.1), y + 0.31, z); mk(new THREE.CylinderGeometry(0.03, 0.022, 0.05, 6), bumpM, root, x - sx * (w * 0.5 + 0.16), y + 0.14, z - 0.06);
      const bl2 = mk(new THREE.CylinderGeometry(0.006, 0.006, len + 0.1, 4), black, root, x - sx * (w * 0.5 + len / 2), y + 0.1, z - 0.04); bl2.rotation.z = Math.PI / 2;
      mk(new THREE.BoxGeometry(w + 0.08, 0.025, r * 1.7), black, body, x, y + r + 0.05 - lv2, z); if (setup.flare) { mk(new THREE.BoxGeometry(w + 0.2, 0.05, r * 2.0), paint, body, x + sx * 0.03, y + r + 0.085 - lv2, z); mk(new THREE.BoxGeometry(0.03, 0.12, r * 2.0), paint, body, x + sx * (w * 0.5 + 0.11), y + r + 0.03 - lv2, z); }
      if (!front) { const fl = new THREE.Group(); fl.position.set(x, y + r * 0.75 - lv2, z - r - 0.07); body.add(fl); mk(new THREE.BoxGeometry(w + 0.06, r * 0.9, 0.012), black, fl, 0, -r * 0.45, 0); mk(new THREE.BoxGeometry(w + 0.06, 0.03, 0.014), capM, fl, 0, -r * 0.75, 0); dyn.flaps.push(fl); } }
    root.add(pivot); wheels.push({ pivot, spin, front: !!front, y, r, sx });
  }
  if (opt.ghost) root.traverse(o => { if (o.material) { o.material = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.28, depthWrite: false }); o.castShadow = false; } });
  const mkGlow = (pos, col) => pos.map(q => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: blobTex(1), color: col, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0 })); sp.position.set(q[0], q[1], q[2]); sp.scale.setScalar(0.6); if (!opt.ghost) body.add(sp); return sp; });
  const glowF = mkGlow(lampPos, 0xfff2d8), glowR = mkGlow(tailPos, 0xff2010);
  const lift = 0.03 * (setup.suspension || 0) + 0.045 * (setup.ride || 0) + veh.wr * (vwk - 1); body.position.y = lift; root.scale.setScalar(vsc);
  let shadow = null; if (!opt.ghost) { shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -60 })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.07; shadow.scale.set(veh.W * 2.1, veh.L * 1.9, 1); shadow.renderOrder = 2; root.add(shadow); }
  // performance: fold every static part that shares a material into one mesh, so a vehicle is a few dozen draw calls instead of several hundred
  if (!opt.ghost) { const keep = new Set([dyn.gas, dyn.brk, dyn.bumper, dyn.tip, dyn.crack, flame, shadow, ...dyn.springs].filter(Boolean));
    const fold = (group) => { const by = new Map(); for (const c of group.children) { if (!c.isMesh || c.isInstancedMesh || c.children.length || keep.has(c) || !c.visible || c.renderOrder || Array.isArray(c.material)) continue; const g = c.geometry; if (!g.attributes.uv || !g.attributes.normal) continue; let a = by.get(c.material); if (!a) by.set(c.material, a = []); a.push(c); }
      for (const [mat, list] of by) { if (list.length < 2) continue; const gs = list.map(c => { c.updateMatrix(); const g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); for (const k2 of Object.keys(g.attributes)) if (k2 !== 'position' && k2 !== 'normal' && k2 !== 'uv') g.deleteAttribute(k2); g.applyMatrix4(c.matrix); return g; }); const mg = mergeGeometries(gs); if (!mg) continue;
        const m = new THREE.Mesh(mg, mat); m.castShadow = list.some(c => c.castShadow) && list.length > 2; m.receiveShadow = list.some(c => c.receiveShadow); for (const c of list) { group.remove(c); c.geometry.dispose(); } group.add(m); } };
    const ud = (v) => { if (v && v.isObject3D) keep.add(v); else if (v && typeof v === 'object' && !v.isMaterial) for (const q of Object.values(v)) if (q && q.isObject3D) keep.add(q); };
    root.traverse(o => { for (const v of Object.values(o.userData)) ud(v); }); for (const n of dyn.needles) keep.add(n);
    const groups = []; root.traverse(o => { if (!o.isMesh && !o.isSprite && o.children.length) groups.push(o); }); for (const g of groups) fold(g); for (const w of sw) fold(w); }

  return { root, body, wheels, mount, lamp, tail, paint, accent, sw, figs, glow, exh, lift, shadow, glowF, glowR, amber: k === 'tug' ? amber : null, lampPos, splats, ant, flame, disc, rimM: rim, dyn, tyreM, blurM, wsz: ws };
}
