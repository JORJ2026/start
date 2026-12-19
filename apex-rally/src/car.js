// Procedural rally car: extruded body profile, livery canvas, flares, wings, detailed wheels.
import * as THREE from 'three/webgpu';
import { makeCanvas } from './util.js';

// profiles: x rear->front (0..1), y bottom->top (0..1 of H)
export const STYLES = {
  hatch: { L: 4.15, W: 1.9, H: 1.38, r: 0.345, tw: 0.25, fu: 0.815, ru: 0.19, wing: 'big', scoop: true, doors: [0.38, 0.65],
    body: [[0, 0.2], [0, 0.52], [0.04, 0.6], [0.3, 0.62], [0.64, 0.62], [0.82, 0.55], [0.97, 0.47], [1, 0.36], [1, 0.2], [0.96, 0.11], [0.04, 0.11]],
    cabin: [[0.06, 0.58], [0.13, 0.93], [0.2, 0.975], [0.5, 0.975], [0.68, 0.6]], roof: [0.17, 0.53] },
  smallhatch: { L: 3.95, W: 1.82, H: 1.42, r: 0.33, tw: 0.23, fu: 0.83, ru: 0.17, wing: 'small', scoop: true, doors: [0.36, 0.63],
    body: [[0, 0.22], [0, 0.55], [0.03, 0.62], [0.62, 0.63], [0.8, 0.57], [0.96, 0.5], [1, 0.38], [1, 0.2], [0.96, 0.11], [0.04, 0.11]],
    cabin: [[0.04, 0.6], [0.08, 0.94], [0.14, 0.98], [0.5, 0.98], [0.66, 0.61]], roof: [0.11, 0.52] },
  sedan: { L: 4.45, W: 1.84, H: 1.4, r: 0.335, tw: 0.24, fu: 0.8, ru: 0.2, wing: 'boot', scoop: true, doors: [0.27, 0.47, 0.7],
    body: [[0, 0.24], [0, 0.56], [0.02, 0.63], [0.24, 0.65], [0.7, 0.64], [0.86, 0.6], [0.98, 0.54], [1, 0.4], [1, 0.22], [0.96, 0.12], [0.04, 0.12]],
    cabin: [[0.22, 0.62], [0.32, 0.95], [0.38, 0.98], [0.58, 0.98], [0.72, 0.63]], roof: [0.35, 0.6] },
  wedge: { L: 3.8, W: 1.84, H: 1.14, r: 0.335, tw: 0.25, fu: 0.79, ru: 0.2, wing: 'lip', scoop: false, doors: [0.38, 0.66],
    body: [[0, 0.22], [0, 0.62], [0.03, 0.7], [0.36, 0.72], [0.55, 0.66], [0.8, 0.5], [0.98, 0.38], [1, 0.3], [0.98, 0.16], [0.04, 0.13]],
    cabin: [[0.3, 0.68], [0.4, 0.98], [0.5, 1.0], [0.58, 0.98], [0.74, 0.56], [0.56, 0.62]], roof: [0.42, 0.56] },
  motorhome: { L: 7.4, W: 2.36, H: 3.05, r: 0.42, tw: 0.28, fu: 0.8, ru: 0.3, wing: 'none', scoop: false, rv: true, cogH: 1.0, bevel: 0.05,
    body: [[0, 0.13], [0, 0.95], [0.015, 0.99], [0.79, 0.99], [0.86, 0.9], [0.95, 0.62], [1, 0.5], [1, 0.17], [0.975, 0.11], [0.03, 0.11]],
    cabin: [[0.862, 0.87], [0.872, 0.885], [0.952, 0.645], [0.94, 0.635]], roof: [0.05, 0.75] },
  boxy: { L: 4.1, W: 1.8, H: 1.36, r: 0.32, tw: 0.23, fu: 0.8, ru: 0.19, wing: 'none', scoop: false, bevel: 0.035, doors: [0.38, 0.66],
    body: [[0, 0.22], [0, 0.58], [0.02, 0.62], [0.25, 0.63], [0.66, 0.63], [0.7, 0.62], [0.98, 0.58], [1, 0.5], [1, 0.2], [0.97, 0.12], [0.03, 0.12]],
    cabin: [[0.12, 0.6], [0.22, 0.96], [0.26, 0.98], [0.56, 0.98], [0.68, 0.62]], roof: [0.24, 0.58] },
};

function drawLivery(def) {
  const S = 1024, cv = makeCanvas(S, S), ctx = cv.getContext('2d');
  const [c1, c2, c3] = def.colors;
  ctx.fillStyle = c1; ctx.fillRect(0, 0, S, S);
  const side = (y0, h, mir) => {
    const X = u => (mir ? 1 - u : u) * S, Y = v => y0 + (1 - v) * h;
    const poly = (pts, fill) => { ctx.beginPath(); pts.forEach(([u, v], i) => i ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
    switch (def.pattern) {
      case 'swoosh': poly([[0, 0.12], [0, 0.46], [0.45, 0.36], [1, 0.62], [1, 0.4], [0.5, 0.16]], c2); poly([[0, 0.46], [0, 0.5], [0.45, 0.4], [1, 0.66], [1, 0.62], [0.45, 0.36]], c3); break;
      case 'stripes': poly([[0, 0.4], [1, 0.4], [1, 0.5], [0, 0.5]], c2); poly([[0, 0.52], [1, 0.52], [1, 0.56], [0, 0.56]], c3); poly([[0, 0.11], [1, 0.11], [1, 0.2], [0, 0.2]], c2); break;
      case 'split': poly([[0, 0], [0, 0.42], [0.35, 0.42], [0.55, 0.3], [1, 0.3], [1, 0]], c2); poly([[0.35, 0.42], [0.39, 0.45], [0.58, 0.33], [1, 0.33], [1, 0.3], [0.55, 0.3]], c3); break;
      case 'rv':
        poly([[0, 0], [1, 0], [1, 0.12], [0, 0.12]], c2);
        poly([[0, 0.36], [0.62, 0.36], [0.7, 0.46], [1, 0.46], [1, 0.5], [0.68, 0.5], [0.6, 0.4], [0, 0.4]], c2);
        poly([[0, 0.42], [0.58, 0.42], [0.66, 0.52], [1, 0.52], [1, 0.545], [0.645, 0.545], [0.565, 0.445], [0, 0.445]], c3);
        poly([[0, 0.93], [1, 0.93], [1, 1], [0, 1]], '#d9dadd');
        break;
      case 'chevron': for (let k = 0; k < 3; k++) { const o = 0.18 + k * 0.17; poly([[o, 0.12], [o + 0.12, 0.38], [o, 0.64], [o + 0.07, 0.64], [o + 0.19, 0.38], [o + 0.07, 0.12]], k === 1 ? c3 : c2); } poly([[0.7, 0.1], [1, 0.1], [1, 0.3], [0.7, 0.3]], c2); break;
      default: poly([[0, 0.47], [1, 0.47], [1, 0.6], [0, 0.6]], c2); poly([[0, 0.6], [1, 0.6], [1, 0.63], [0, 0.63]], c3);
    }
    if (def.pattern === 'rv') {
      ctx.fillStyle = c2; ctx.font = `italic 800 ${h * 0.085}px "Barlow Condensed", Arial Narrow, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('ROAMHAUS', X(0.3), Y(0.27));
      return;
    }
    // panel detail: door shut lines, handles, darker sill
    const g = ctx.createLinearGradient(0, Y(0), 0, Y(0.16)); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, Y(0.16), S, Y(0) - Y(0.16));
    ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 3;
    const doors = def._doors || [];
    for (const u of doors) { ctx.beginPath(); ctx.moveTo(X(u), Y(0.12)); ctx.lineTo(X(u), Y(0.98)); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(X(doors[0] ?? 0.4), Y(0.12)); ctx.lineTo(X(doors[doors.length - 1] ?? 0.6), Y(0.12)); ctx.stroke();
    for (let k = 0; k < doors.length - 1; k++) {
      const hx = X(doors[k] + 0.035), hy = Y(0.78);
      ctx.fillStyle = 'rgba(20,20,22,.85)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(Math.min(hx, X(doors[k] + 0.085)), hy - 5, Math.abs(X(doors[k] + 0.085) - hx), 10, 5) : ctx.rect(hx, hy - 5, 50, 10); ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(X(0.12), Y(0.7), h * 0.035, 0, Math.PI * 2); ctx.fill();
    // number roundel on the door
    const nx = X(0.5), ny = Y(0.34), rr = h * 0.13;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(nx, ny, rr, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = c3; ctx.stroke();
    ctx.fillStyle = '#111'; ctx.font = `italic 800 ${rr * 1.25}px "Barlow Condensed", Arial Narrow, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(def.num), nx, ny + rr * 0.06);
    ctx.font = `italic 800 ${h * 0.09}px "Barlow Condensed", Arial Narrow, sans-serif`;
    ctx.fillStyle = def.pattern === 'split' ? c1 : c3; ctx.fillText('APEX', X(0.22), Y(0.25));
    ctx.fillStyle = c3; ctx.fillText(def.name.split(' ')[0].toUpperCase(), X(0.8), Y(0.5));
  };
  side(0, 384, false); side(384, 384, true);
  // top view: bonnet & roof stripes
  if (def.pattern === 'rv') { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
  ctx.fillStyle = c2; ctx.fillRect(0, 768 + 256 * 0.36, S, 256 * 0.1); ctx.fillRect(0, 768 + 256 * 0.54, S, 256 * 0.1);
  ctx.fillStyle = c3; ctx.fillRect(0, 768 + 256 * 0.47, S, 256 * 0.06);
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(S * 0.79, 768 + 256 * 0.12, 3, 256 * 0.76);
  for (let k = 0; k < 5; k++) ctx.fillRect(S * (0.84 + k * 0.022), 768 + 256 * 0.3, 8, 256 * 0.4);
  ctx.fillStyle = '#fff'; ctx.fillRect(S * 0.27, 768 + 256 * 0.25, S * 0.14, 256 * 0.5);
  ctx.save(); ctx.translate(S * 0.34, 768 + 128); ctx.rotate(Math.PI / 2); ctx.fillStyle = '#111';
  ctx.font = 'italic 800 100px "Barlow Condensed", Arial Narrow, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(def.num), 0, 6); ctx.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// corner cutting: round every edge of a profile a little, like pressed steel
export function chaikin(pts, n) {
  let p = pts;
  for (let k = 0; k < n; k++) {
    const q = [];
    for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; q.push([a[0] * 0.78 + b[0] * 0.22, a[1] * 0.78 + b[1] * 0.22], [a[0] * 0.22 + b[0] * 0.78, a[1] * 0.22 + b[1] * 0.78]); }
    p = q;
  }
  return p;
}

let TIRE_TEX = null, GRILLE_TEX = null;
function tireTexture() {
  if (TIRE_TEX) return TIRE_TEX;
  const cv = makeCanvas(1024, 128), c = cv.getContext('2d');
  c.fillStyle = '#1c1c1d'; c.fillRect(0, 0, 1024, 128);
  c.fillStyle = '#111112';
  for (let x = 0; x < 1024; x += 16) { c.fillRect(x, 44, 7, 18); c.fillRect(x + 8, 66, 7, 18); }
  c.fillStyle = '#3a3a3c'; c.font = 'bold 15px Arial Narrow, sans-serif'; c.textBaseline = 'middle';
  for (let x = 20; x < 1024; x += 256) { c.fillText('APEX  GRAVEL  205/65 R15', x, 12); c.fillText('APEX  GRAVEL  205/65 R15', x + 120, 116); }
  TIRE_TEX = new THREE.CanvasTexture(cv); TIRE_TEX.colorSpace = THREE.SRGBColorSpace; TIRE_TEX.anisotropy = 4;
  return TIRE_TEX;
}
function grilleTexture() {
  if (GRILLE_TEX) return GRILLE_TEX;
  const cv = makeCanvas(256, 64), c = cv.getContext('2d');
  c.fillStyle = '#1d1e21'; c.fillRect(0, 0, 256, 64);
  c.fillStyle = '#060607';
  for (let y = 4, row = 0; y < 64; y += 9, row++) for (let x = (row % 2) * 6; x < 256; x += 12) { c.beginPath(); c.ellipse(x, y, 4.2, 3.4, 0, 0, Math.PI * 2); c.fill(); }
  GRILLE_TEX = new THREE.CanvasTexture(cv); GRILLE_TEX.colorSpace = THREE.SRGBColorSpace; GRILLE_TEX.wrapS = GRILLE_TEX.wrapT = THREE.RepeatWrapping;
  return GRILLE_TEX;
}
function plateTexture(text) {
  const cv = makeCanvas(256, 56), c = cv.getContext('2d');
  c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, 256, 56); c.strokeStyle = '#1b1b1b'; c.lineWidth = 4; c.strokeRect(3, 3, 250, 50);
  c.fillStyle = '#1b1b1b'; c.font = 'bold 36px Arial Narrow, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 128, 30);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function extrude(pts, L, H, width, bevel, livery, taper = null) {
  const shape = new THREE.Shape();
  pts.forEach(([u, v], k) => { const x = (u - 0.5) * L, y = v * H; k ? shape.lineTo(x, y) : shape.moveTo(x, y); });
  shape.closePath();
  const depth = Math.max(0.05, width - 2 * bevel);
  let g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3, curveSegments: 4, steps: 1 });
  g.translate(0, 0, -depth / 2);
  if (g.index) g = g.toNonIndexed();
  if (livery) {
    g.computeBoundingBox();
    const bb = g.boundingBox, p = g.attributes.position, uv = g.attributes.uv;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nrm = new THREE.Vector3();
    const Ls = bb.max.x - bb.min.x, Hs = bb.max.y - bb.min.y, Ws = bb.max.z - bb.min.z;
    for (let k = 0; k < p.count; k += 3) {
      a.fromBufferAttribute(p, k); b.fromBufferAttribute(p, k + 1); c.fromBufferAttribute(p, k + 2);
      nrm.subVectors(c, b).cross(a.clone().sub(b)).normalize();
      for (let m = 0; m < 3; m++) {
        const x = p.getX(k + m), y = p.getY(k + m), z = p.getZ(k + m);
        const u = (x - bb.min.x) / Ls, ys = (y - bb.min.y) / Hs;
        if (nrm.z > 0.6) uv.setXY(k + m, u, 0.625 + 0.375 * ys);
        else if (nrm.z < -0.6) uv.setXY(k + m, 1 - u, 0.25 + 0.375 * ys);
        else if (Math.abs(nrm.y) < 0.45) uv.setXY(k + m, u, 0.248); // nose and tail: plain body colour
        else uv.setXY(k + m, u, 0.25 * (z - bb.min.z) / Ws);
      }
    }
  }
  g.rotateY(-Math.PI / 2);
  if (taper) { // tumblehome: pull the upper body inwards
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k), t = Math.min(1, Math.max(0, (y - taper.y0) / (taper.y1 - taper.y0)));
      p.setX(k, p.getX(k) * (1 - taper.k * t * t * (3 - 2 * t)));
    }
  }
  g.computeVertexNormals();
  return g;
}

const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; return o; };

function wheel(st, def, side, mats) {
  const r = st.r, tw = st.tw;
  const spin = new THREE.Group();
  const prof = [[r * 0.66, -tw / 2], [r * 0.9, -tw / 2], [r * 0.975, -tw / 2 + 0.015], [r, -tw / 2 + 0.045], [r, tw / 2 - 0.045], [r * 0.975, tw / 2 - 0.015], [r * 0.9, tw / 2], [r * 0.66, tw / 2]].map(([a, b]) => new THREE.Vector2(a, b));
  const tg = new THREE.LatheGeometry(prof, 36); tg.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tg, mats.tire); tire.castShadow = true; spin.add(tire);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, tw * 0.78, 20, 1, true), mats.rim); rim.rotation.z = Math.PI / 2; spin.add(rim);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.64, r * 0.64, 0.02, 20), mats.rimDark); face.rotation.z = Math.PI / 2; face.position.x = side * tw * 0.12; spin.add(face);
  for (let k = 0; k < 6; k++) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.035, r * 1.22, 0.055), mats.rim);
    sp.rotation.x = k * Math.PI / 3; sp.position.x = side * tw * 0.3; spin.add(sp);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10), mats.rim); hub.rotation.z = Math.PI / 2; hub.position.x = side * tw * 0.34; spin.add(hub);
  const pivot = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, 0.025, 20), mats.disc); disc.rotation.z = Math.PI / 2; disc.position.x = -side * 0.02;
  const cal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.2), mats.caliper); cal.position.set(side * 0.02, r * 0.38, -r * 0.18);
  pivot.add(disc, cal, spin);
  return { pivot, spin };
}

// an original 1980s motorhome: cab-over windshield, side windows, entry door, roof units, ladder, awning
function buildCamper(model, st, bw, glass, trim, plainPaint) {
  const { L, H } = st, z = u => (u - 0.5) * L, side = bw / 2;
  const ws = new THREE.Mesh(extrude(st.cabin, L, H, bw * 0.9, 0.03, false), glass); model.add(ws);
  const frame = new THREE.MeshStandardMaterial({ color: '#3b3f46', roughness: 0.6, metalness: 0.3 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#c9ccd1', roughness: 0.25, metalness: 0.9 });
  const win = (u, len, v0, v1, s) => {
    model.add(box(0.03, (v1 - v0) * H + 0.08, len + 0.08, frame, s * (side + 0.005), (v0 + v1) / 2 * H, z(u)));
    model.add(box(0.035, (v1 - v0) * H, len, glass, s * (side + 0.012), (v0 + v1) / 2 * H, z(u)));
  };
  for (const s of [1, -1]) { win(0.83, 0.62, 0.62, 0.84, s); win(0.13, 0.95, 0.62, 0.84, s); win(0.66, 0.85, 0.62, 0.84, s); }
  win(0.38, 0.55, 0.66, 0.82, 1); win(0.4, 0.5, 0.66, 0.82, -1);
  // entry door on the right (kerb) side
  model.add(box(0.03, 0.66 * H + 0.06, 0.78, frame, -(side + 0.005), 0.52 * H, z(0.53)));
  model.add(box(0.035, 0.66 * H, 0.72, plainPaint, -(side + 0.012), 0.52 * H, z(0.53)));
  model.add(box(0.04, 0.24 * H, 0.42, glass, -(side + 0.02), 0.72 * H, z(0.53)));
  // roof air-conditioners and a vent
  for (const u of [0.3, 0.62]) model.add(box(0.8, 0.24, 0.66, plainPaint, 0, H + 0.13, z(u)));
  model.add(box(0.45, 0.1, 0.45, trim, 0.4, H + 0.06, z(0.45)));
  // rear ladder
  for (const x of [-0.42, -0.08]) model.add(box(0.04, 0.85 * H, 0.04, chrome, x, 0.55 * H, -L / 2 - 0.08));
  for (let k = 0; k < 7; k++) model.add(box(0.36, 0.03, 0.03, chrome, -0.25, 0.25 * H + k * 0.33, -L / 2 - 0.08));
  // awning roll along the kerb side
  const aw = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, L * 0.62, 12), new THREE.MeshStandardMaterial({ color: '#ecebe6', roughness: 0.6 }));
  aw.rotation.x = Math.PI / 2; aw.position.set(-(side + 0.08), 0.95 * H, z(0.42)); aw.castShadow = true; model.add(aw);
  // front end: grille, bumper; rear bumper
  model.add(box(1.2, 0.42, 0.05, trim, 0, 0.27 * H, L / 2 + 0.01));
  model.add(box(st.W * 0.96, 0.2, 0.22, chrome, 0, 0.13 * H, L / 2 + 0.06));
  model.add(box(st.W * 0.9, 0.18, 0.16, chrome, 0, 0.13 * H, -L / 2 - 0.02));
}

export function buildCar(def, opts = {}) {
  const st = { ...STYLES[def.style] };
  if (def.wing) st.wing = def.wing;
  def._doors = st.doors;
  const { L, W, H, r, tw } = st;
  const root = new THREE.Group();
  const model = new THREE.Group(); root.add(model);
  const livery = opts.ghost ? null : drawLivery(def);
  const paint = new THREE.MeshPhysicalMaterial({ map: livery, color: '#e6e6e6', roughness: 0.4, metalness: 0.08, clearcoat: 0.7, clearcoatRoughness: 0.1, envMapIntensity: 0.8 });
  const plainPaint = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(def.colors[0]).multiplyScalar(0.9), roughness: 0.42, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.14, envMapIntensity: 0.75, side: THREE.DoubleSide });
  const accent = new THREE.MeshPhysicalMaterial({ color: def.colors[1], roughness: 0.42, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.14, envMapIntensity: 0.75 });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0b0f14', roughness: 0.08, metalness: 0.1, envMapIntensity: 1.0, clearcoat: 0.6 });
  const trim = new THREE.MeshStandardMaterial({ color: '#16171a', roughness: 0.55, metalness: 0.2 });
  const wellMat = new THREE.MeshStandardMaterial({ color: '#070708', roughness: 1 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d4d7db', roughness: 0.18, metalness: 1 });
  const mats = {
    tire: new THREE.MeshStandardMaterial({ map: tireTexture(), roughness: 0.9 }),
    rim: new THREE.MeshStandardMaterial({ color: def.rim, roughness: 0.32, metalness: 0.75 }),
    rimDark: new THREE.MeshStandardMaterial({ color: '#2a2a2c', roughness: 0.5, metalness: 0.5 }),
    disc: new THREE.MeshStandardMaterial({ color: '#5a5a5e', roughness: 0.35, metalness: 0.9 }),
    caliper: new THREE.MeshStandardMaterial({ color: '#d61d1d', roughness: 0.4, metalness: 0.3 }),
  };
  const bevel = st.bevel || 0.1, bw = W * 0.88;
  const belt = Math.min(...st.cabin.map(p => p[1])) * H;
  const body = new THREE.Mesh(extrude(chaikin(st.body, st.rv ? 1 : 2), L, H, bw, bevel, true, st.rv ? null : { y0: belt - 0.25, y1: belt + 0.05, k: 0.05 }), paint); body.castShadow = true; model.add(body);
  if (st.rv) buildCamper(model, st, bw, glass, trim, plainPaint);
  else {
  const cabTaper = { y0: belt, y1: H, k: 0.2 };
  const cab = new THREE.Mesh(extrude(chaikin(st.cabin, 1), L, H, bw * 0.88, 0.07, false, cabTaper), glass); cab.castShadow = true; model.add(cab);
  const [r0, r1] = st.roof;
  const roofPts = [[r0, 0.955], [r0 + 0.012, 1.008], [r1 - 0.012, 1.008], [r1, 0.955]];
  const roof = new THREE.Mesh(extrude(roofPts, L, H, bw * 0.86, 0.06, true, cabTaper), paint); roof.castShadow = true; model.add(roof);
  // pillars in body colour so the glasshouse reads as a car, leaning in with the tumblehome
  const lean = Math.atan2(bw * 0.44 * 0.2, H - belt);
  const pill = (u, w) => { const pz = (u - 0.5) * L; for (const s of [-1, 1]) { const b = box(0.035, (H - belt) * 0.9, w, plainPaint, s * bw * 0.44 * 0.9, belt + (H - belt) * 0.47, pz); b.rotation.z = s * lean; model.add(b); } };
  pill((r1 + st.cabin[st.cabin.length - 1][0]) / 2, 0.09); pill((r0 + r1) / 2 + 0.02, 0.07);
  }
  if (!st.rv) model.add(box(bw * 0.95, 0.16, L * 0.86, trim, 0, 0.16, 0));
  // splitter & diffuser
  model.add(box(W * 0.92, 0.04, 0.3, trim, 0, 0.13, L / 2 - 0.12));
  model.add(box(W * 0.8, 0.12, 0.18, trim, 0, 0.2, -L / 2 + 0.06));
  // wheel positions
  const fz = (st.fu - 0.5) * L, rz = (st.ru - 0.5) * L, track = W - tw * 0.95;
  const wheels = [];
  for (const [z, front] of [[fz, true], [rz, false]]) for (const side of [1, -1]) {
    const wv = wheel(st, def, side, mats);
    wv.pivot.position.set(side * track / 2, r, z); model.add(wv.pivot);
    wheels.push({ ...wv, front, left: side > 0, baseY: r });
    // flare
    const fg = new THREE.CylinderGeometry(r * 1.2, r * 1.2, tw + 0.08, 18, 1, true, 0, Math.PI); fg.rotateZ(Math.PI / 2);
    const fl = new THREE.Mesh(fg, plainPaint); fl.position.set(side * (track / 2 - 0.01), r + 0.02, z); fl.castShadow = true; model.add(fl);
    // dark wheel well behind the tyre, so the arch reads as an opening
    const wg = new THREE.CylinderGeometry(r * 1.14, r * 1.14, 0.03, 22, 1, false, 0, Math.PI); wg.rotateZ(Math.PI / 2);
    const well = new THREE.Mesh(wg, wellMat); well.position.set(side * (bw / 2 + 0.006), r + 0.03, z); model.add(well);
    // mudflap
    model.add(box(tw * 0.9, 0.3, 0.02, accent, side * track / 2, 0.2, z - r - 0.08));
  }
  // wing
  const wingY = H;
  if (st.wing === 'big') {
    const wz = (st.roof[0] - 0.5) * L - 0.12;
    model.add(box(W * 0.98, 0.04, 0.42, trim, 0, wingY + 0.06, wz - 0.12));
    model.add(box(W * 0.98, 0.03, 0.2, accent, 0, wingY + 0.16, wz - 0.22));
    for (const s of [-1, 1]) model.add(box(0.025, 0.2, 0.44, trim, s * W * 0.49, wingY + 0.08, wz - 0.16));
    for (const s of [-1, 1]) model.add(box(0.05, 0.14, 0.12, trim, s * W * 0.22, wingY - 0.02, wz - 0.02));
  } else if (st.wing === 'small') {
    const wz = (st.roof[0] - 0.5) * L - 0.08;
    model.add(box(W * 0.82, 0.04, 0.3, trim, 0, H * 0.99, wz - 0.1));
  } else if (st.wing === 'boot') {
    model.add(box(W * 0.9, 0.04, 0.3, plainPaint, 0, H * 0.82, -L / 2 + 0.22));
    for (const s of [-1, 1]) model.add(box(0.04, 0.16, 0.08, trim, s * W * 0.32, H * 0.73, -L / 2 + 0.22));
  } else if (st.wing === 'lip') {
    model.add(box(W * 0.86, 0.05, 0.16, trim, 0, H * 0.74, -L / 2 + 0.08));
  }
  if (st.scoop) model.add(box(0.36, 0.08, 0.5, trim, 0, H * 1.0, (st.roof[0] + st.roof[1]) / 2 * L - L / 2 + 0.1));
  // lights
  const headMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff6e0', emissiveIntensity: 0.8, roughness: 0.1 });
  const tailMat = new THREE.MeshStandardMaterial({ color: '#3a0505', emissive: '#ff1a10', emissiveIntensity: 0.6, roughness: 0.2 });
  const frontY = H * 0.42, frontZ = L / 2 - 0.02;
  for (const s of [-1, 1]) {
    // headlight unit: dark housing, two lit reflectors, a daytime-running strip
    model.add(box(0.4, 0.16, 0.1, trim, s * W * 0.31, frontY, frontZ - 0.05));
    for (const o of [-0.09, 0.09]) { const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 18), headMat); rf.rotation.x = Math.PI / 2; rf.position.set(s * W * 0.31 + o, frontY + 0.01, frontZ + 0.005); model.add(rf); }
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.022, 0.02), headMat); drl.position.set(s * W * 0.31, frontY - 0.062, frontZ + 0.005); model.add(drl);
    // tail light: housing and lens
    model.add(box(0.34, 0.13, 0.05, trim, s * W * 0.34, H * 0.52, -L / 2 + 0.01));
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.03), tailMat); tl.position.set(s * W * 0.34, H * 0.52, -L / 2 - 0.02); model.add(tl);
    // door mirror on its stalk
    if (!st.rv) {
      const mu = st.cabin[st.cabin.length - 1][0] - 0.03, mz = (mu - 0.5) * L, mx = s * (bw / 2 * 0.95 + 0.1);
      model.add(box(0.1, 0.025, 0.04, trim, s * (bw / 2 * 0.95 + 0.03), belt + 0.06, mz));
      model.add(box(0.16, 0.1, 0.085, plainPaint, mx, belt + 0.09, mz));
      model.add(box(0.13, 0.075, 0.01, glass, mx, belt + 0.09, mz - 0.045));
    }
  }
  if (st.rv) for (const s of [-1, 1]) { // big camper mirrors on arms
    model.add(box(0.35, 0.03, 0.03, chromeMat, s * (bw / 2 + 0.17), H * 0.72, L / 2 - 0.35));
    model.add(box(0.06, 0.28, 0.16, trim, s * (bw / 2 + 0.34), H * 0.72, L / 2 - 0.35));
  }
  // grille, number plates, exhaust, tow hooks, aerial, trim strip under the windows
  if (!st.rv) {
    const gm = new THREE.MeshStandardMaterial({ map: grilleTexture(), roughness: 0.7 });
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.4, H * 0.08), gm); gr.position.set(0, H * 0.315, L / 2 + 0.008); model.add(gr);
    model.add(box(0.06, 0.05, 0.06, accent, W * 0.3, H * 0.17, L / 2 + 0.02));
    const ub = Math.min(...st.cabin.map(p => p[0])), ue = Math.max(...st.cabin.map(p => p[0]));
    for (const s of [-1, 1]) model.add(box(0.02, 0.03, (ue - ub) * L * 0.92, chromeMat, s * (bw / 2 * 0.955 + 0.004), belt + 0.005, ((ub + ue) / 2 - 0.5) * L));
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.45, 5), trim); ant.position.set(bw * 0.2, H + 0.2, (st.roof[0] - 0.5) * L + 0.25); model.add(ant);
  }
  const pm = new THREE.MeshStandardMaterial({ map: plateTexture(st.rv ? 'RMH 84' : 'APEX ' + def.num), roughness: 0.5 });
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.115), pm); fp.position.set(0, H * (st.rv ? 0.36 : 0.245), L / 2 + (st.rv ? 0.18 : 0.014)); model.add(fp);
  const rp = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.115), pm); rp.rotation.y = Math.PI; rp.position.set(0, H * (st.rv ? 0.3 : 0.4), -L / 2 - 0.026); model.add(rp);
  const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.22, 14, 1, true), chromeMat); ex.rotation.x = Math.PI / 2; ex.position.set(-W * 0.28, 0.2, -L / 2 - 0.04); model.add(ex);
  model.add(box(0.06, 0.05, 0.06, accent, -W * 0.3, H * 0.17, -L / 2 - 0.02));
  // roof light pod (night stages)
  const pod = new THREE.Group();
  const podBar = box(W * 0.7, 0.08, 0.1, trim, 0, 0, 0); pod.add(podBar);
  for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 14), headMat); l.rotation.x = Math.PI / 2; l.position.set((k - 1.5) * W * 0.17, 0.02, 0.06); pod.add(l); }
  pod.position.set(0, H * 0.6, L / 2 - 0.15); pod.visible = false; model.add(pod);

  // shift model so the centre of gravity sits between the axles at the origin
  const cogH = st.cogH || 0.47;
  // gravel-spec ride height: the body sits higher on its wheels; wheel centres stay where the physics puts them
  const lift = 0.07;
  model.position.set(0, -cogH + lift, -(fz + rz) / 2);
  for (const w of wheels) { w.pivot.position.y -= lift; w.baseY -= lift; }

  if (opts.ghost) {
    const gm = new THREE.MeshBasicMaterial({ color: '#8fdcff', transparent: true, opacity: 0.26, depthWrite: false });
    root.traverse(o => { if (o.isMesh) { o.material = gm; o.castShadow = false; } });
  }
  return {
    root, model, wheels, pod, headMat, tailMat,
    dims: { L, W, H, r, tw, track, wb: fz - rz, cogH, frontZ: frontZ - (fz + rz) / 2, frontY: frontY - cogH },
  };
}
