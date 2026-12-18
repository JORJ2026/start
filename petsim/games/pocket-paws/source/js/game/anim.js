// Pet poses (roll over, play dead, wave, shake-off, dig, pounce…), 3D particle bits and simple props
// used by the interactive activities, walk mode and tricks.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const A = PS.anim = {};

  // ---------- poses ----------
  // p.pose = { name, t, dur, leg, onTick, done }
  A.pose = function (p, name, dur, opt) { p.pose = Object.assign({ name, t: 0, dur: dur || 1.5 }, opt || {}); return p.pose; };
  A.clear = function (p) { if (p.pose) reset(p); p.pose = null; };
  function reset(p) {
    const m = p.model; if (!m) return;
    m.root.rotation.z = 0; m.body.rotation.z = 0; m.body.position.z = 0;
    if (m.kind !== 'quad' && m.kind !== 'weasel' && m.kind !== 'primate') m.body.rotation.x = 0;
  }
  // envelope: ease in over `a` seconds, out over `b` seconds
  const env = (P, a = 0.25, b = 0.3) => U.clamp(Math.min(P.t / a, (P.dur - P.t) / b), 0, 1);

  A.apply = function (p, dt, t) {
    const P = p.pose, m = p.model; if (!P || !m) return;
    P.t += dt; const k = U.clamp(P.t / P.dur, 0, 1), e = env(P), root = m.root, g = root.scale.x;
    switch (P.name) {
      case 'roll': root.rotation.z = k * Math.PI * 2; root.position.y += Math.sin(k * Math.PI) * 0.35 * g; break;
      case 'playdead': {
        const ee = env(P, 0.35, 0.35); root.rotation.z = ee * Math.PI * 0.48; root.position.y += ee * 0.22 * g;
        m.legs.forEach(l => { l.rotation.x = ee * 0.15; }); m.eyes.forEach(eye => { eye.scale.y = eye.userData.sy0 * (1 - ee * 0.9); });
        break;
      }
      case 'shake': {
        const w = Math.sin(k * Math.PI);
        m.body.rotation.z = Math.sin(t * 46) * 0.38 * w; m.head.rotation.z = Math.sin(t * 46 + 1) * 0.45 * w;
        if (P.onTick && Math.random() < dt * 30) P.onTick(p);
        break;
      }
      case 'paw': {
        const L = m.legs[P.leg || 0]; if (L) L.rotation.x = -(1.25 + Math.sin(t * (P.wave ? 9 : 3)) * (P.wave ? 0.35 : 0.08)) * e;
        if (m.kind === 'quad' || m.kind === 'weasel' || m.kind === 'primate') m.body.rotation.x -= 0.18 * e;
        break;
      }
      case 'stand': m.body.rotation.x = U.lerp(m.body.rotation.x, -0.95 * e, 0.3); if (m.legs[0]) { m.legs[0].rotation.x = -0.9 * e; m.legs[1].rotation.x = -0.9 * e + Math.sin(t * 6) * 0.15 * e; } root.position.y += 0.12 * e * g; break;
      case 'bow': m.body.rotation.x = U.lerp(m.body.rotation.x, 0.32 * e, 0.3); if (m.legs[0]) { m.legs[0].scale.y *= 1 - 0.45 * e; m.legs[1].scale.y *= 1 - 0.45 * e; } break;
      case 'dig':
        m.head.rotation.x = 0.55 * e;
        if (m.legs[0]) { m.legs[0].rotation.x = Math.sin(t * 22) * 0.9 * e - 0.3 * e; m.legs[1].rotation.x = -Math.sin(t * 22) * 0.9 * e - 0.3 * e; }
        if (Math.random() < dt * 8 * e) A.bits(root.position.clone().add(new THREE.Vector3(Math.sin(p.heading) * 0.3 * g, 0.05, Math.cos(p.heading) * 0.3 * g)), P.color || '#8a6a44', 2, { up: 2.2, spread: 1.3, size: 0.035, back: p.heading });
        break;
      case 'pounce':
        if (k < 0.35) { m.body.position.y -= 0.08 * (k / 0.35); m.body.rotation.x = U.lerp(m.body.rotation.x, 0.18, 0.3); m.joints.forEach(j => { j.rotation.y = Math.sin(t * 30) * 0.4; }); }
        else if (!P.jumped) { P.jumped = true; p.jumpV = P.power || 4.2; }
        break;
      case 'strike': m.body.position.z = Math.sin(Math.min(1, k * 2) * Math.PI) * 0.45; m.head.rotation.x = -0.2 * Math.sin(k * Math.PI); break;
      case 'nod': m.head.rotation.x = Math.sin(t * 9) * 0.28 * e; break;
      case 'lean': m.head.rotation.z = 0.38 * e; m.body.rotation.z = 0.07 * e; m.eyes.forEach(eye => { eye.scale.y = eye.userData.sy0 * (1 - 0.6 * e); }); break;
      case 'tug': m.body.position.z = -0.08 * e - Math.abs(Math.sin(t * 7)) * 0.05 * e; m.head.rotation.y = Math.sin(t * 11) * 0.35 * e; m.body.rotation.x = U.lerp(m.body.rotation.x, -0.12 * e, 0.3); break;
      case 'bask': m.legs.forEach(l => { l.scale.y *= 1 - 0.5 * e; }); m.body.position.y -= 0.05 * e; m.eyes.forEach(eye => { eye.scale.y = eye.userData.sy0 * (1 - 0.7 * e); }); break;
      case 'dance': root.position.y += Math.abs(Math.sin(t * 9)) * 0.18 * g * e; m.body.rotation.z = Math.sin(t * 9) * 0.2 * e; break;
      case 'run': break; // legs driven via walk param by caller
    }
    if (P.t >= P.dur) { reset(p); const d = P.done; p.pose = null; if (d) d(p); }
  };

  // ---------- 3D bits: kibble, droplets, fur, dust, sparkles ----------
  const bits = [], mats = {};
  const mat = (c, o) => { const k = c + (o || ''); return mats[k] || (mats[k] = new THREE.MeshToonMaterial({ color: new THREE.Color(c), gradientMap: PS.models.gradient(), transparent: !!o, opacity: o || 1 })); };
  A.mat = mat;
  // opt: { up, spread, size, life, gravity, floor, onLand, vel:Vector3, back, keep }
  A.bits = function (pos, color, n, opt = {}) {
    const max = Math.max(30, PS.gfx.particles || 0) * 2, out = [];
    for (let i = 0; i < n && bits.length < max; i++) {
      const mesh = new THREE.Mesh(PS.models.sphereGeo(), mat(color, opt.alpha));
      const s = (opt.size || 0.04) * (0.7 + Math.random() * 0.6); mesh.scale.set(s, s * (opt.flat ? 0.5 : 1), s);
      mesh.position.copy(pos);
      const sp = opt.spread === undefined ? 1 : opt.spread;
      const v = opt.vel ? opt.vel.clone().add(new THREE.Vector3((Math.random() - 0.5) * sp * 0.4, (Math.random() - 0.5) * sp * 0.4, (Math.random() - 0.5) * sp * 0.4))
        : new THREE.Vector3((Math.random() - 0.5) * sp, (opt.up || 1.5) * (0.6 + Math.random() * 0.6), (Math.random() - 0.5) * sp);
      if (opt.back !== undefined) { v.x -= Math.sin(opt.back) * 1.2; v.z -= Math.cos(opt.back) * 1.2; }
      PS.world.scene.add(mesh);
      const b = { mesh, v, life: opt.life || 1.4, g: opt.gravity === undefined ? 9 : opt.gravity, floor: opt.floor === undefined ? 0.02 : opt.floor, onLand: opt.onLand, keep: opt.keep, drag: opt.drag || 0 };
      bits.push(b); out.push(b);
    }
    return out;
  };
  A.updateBits = function (dt) {
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i], m = b.mesh;
      b.v.y -= b.g * dt; if (b.drag) b.v.multiplyScalar(Math.max(0, 1 - b.drag * dt));
      m.position.addScaledVector(b.v, dt); b.life -= dt;
      if (m.position.y <= b.floor && b.v.y < 0) {
        m.position.y = b.floor;
        if (b.onLand) { const f = b.onLand; b.onLand = null; if (f(b) === 'remove') { b.life = 0; } }
        b.v.set(b.v.x * 0.3, Math.abs(b.v.y) * 0.25, b.v.z * 0.3); if (Math.abs(b.v.y) < 0.3) { b.v.set(0, 0, 0); b.g = 0; }
      }
      if (b.life < 0.3 && !b.keep) m.scale.multiplyScalar(0.85);
      if (b.life <= 0) { m.parent && m.parent.remove(m); bits.splice(i, 1); }
    }
  };
  A.clearBits = function () { bits.forEach(b => b.mesh.parent && b.mesh.parent.remove(b.mesh)); bits.length = 0; };

  // ---------- props ----------
  const P = A.props = {};
  function m(geo, color, sx, sy, sz, x, y, z, parent) { const o = new THREE.Mesh(geo, mat(color)); o.scale.set(sx, sy, sz); o.position.set(x || 0, y || 0, z || 0); o.castShadow = !!PS.gfx.shadows; if (parent) parent.add(o); return o; }
  A.mesh = m;
  const S = () => PS.models.sphereGeo();
  const C = () => new THREE.CylinderGeometry(1, 1, 1, 14);
  P.ball = (color = '#c8e84a') => { const g = new THREE.Group(); m(S(), color, 0.12, 0.12, 0.12, 0, 0, 0, g); m(new THREE.TorusGeometry(1, 0.08, 6, 20), '#ffffff', 0.12, 0.12, 0.12, 0, 0, 0, g).rotation.x = 1.2; return g; };
  P.lure = () => { const g = new THREE.Group(); const f = m(new THREE.ConeGeometry(1, 1, 8), '#ff6fa8', 0.08, 0.3, 0.08, 0, 0.15, 0, g); f.rotation.z = 0.5; m(S(), '#ffd23a', 0.06, 0.06, 0.06, 0, 0.04, 0, g); m(new THREE.ConeGeometry(1, 1, 8), '#6fd3ff', 0.06, 0.25, 0.06, 0.05, 0.15, 0, g).rotation.z = -0.6;
    const str = m(C(), '#ffffff', 0.006, 1.6, 0.006, 0, 0.95, 0, g); str.castShadow = false; return g; };
  P.rope = () => { const g = new THREE.Group(); const r = m(C(), '#e8a04a', 0.04, 0.7, 0.04, 0, 0, 0, g); r.rotation.z = Math.PI / 2; m(S(), '#3a8ae8', 0.07, 0.07, 0.07, -0.37, 0, 0, g); m(S(), '#e8403a', 0.07, 0.07, 0.07, 0.37, 0, 0, g); return g; };
  P.bag = (color) => { const g = new THREE.Group(); m(new THREE.BoxGeometry(1, 1, 1), '#d8b07a', 0.26, 0.34, 0.14, 0, 0, 0, g); m(new THREE.BoxGeometry(1, 1, 1), color, 0.27, 0.12, 0.15, 0, 0.02, 0, g); return g; };
  P.can = () => { const g = new THREE.Group(); m(C(), '#6fc3ff', 0.14, 0.24, 0.14, 0, 0, 0, g); const sp = m(C(), '#4fa3e8', 0.025, 0.3, 0.025, -0.2, 0.06, 0, g); sp.rotation.z = 0.9; g.userData.spout = new THREE.Vector3(-0.32, 0.16, 0); const h = m(new THREE.TorusGeometry(1, 0.15, 6, 12, Math.PI), '#4fa3e8', 0.1, 0.1, 0.1, 0.1, 0.12, 0, g); h.rotation.z = -Math.PI / 2; return g; };
  P.mister = () => { const g = new THREE.Group(); m(C(), '#ffffff', 0.07, 0.22, 0.07, 0, 0, 0, g); m(new THREE.BoxGeometry(1, 1, 1), '#36c2a8', 0.06, 0.07, 0.12, 0, 0.15, 0.03, g); g.userData.spout = new THREE.Vector3(0, 0.16, 0.12); return g; };
  P.brush = () => { const g = new THREE.Group(); m(new THREE.BoxGeometry(1, 1, 1), '#c87a4a', 0.07, 0.04, 0.32, 0, 0.08, 0, g); m(new THREE.BoxGeometry(1, 1, 1), '#ffffff', 0.12, 0.04, 0.12, 0, 0.03, 0.15, g); return g; };
  P.hoop = () => { const g = new THREE.Group(); m(new THREE.TorusGeometry(1, 0.06, 8, 28), '#ff6fa8', 0.42, 0.42, 0.42, 0, 0.62, 0, g); m(C(), '#ffd23a', 0.025, 0.3, 0.025, 0, 0.12, 0, g); return g; };
  P.lamp = () => { const g = new THREE.Group(); m(C(), '#8a8a98', 0.02, 1.4, 0.02, 0, 0.7, 0, g); const sh = m(new THREE.ConeGeometry(1, 1, 14, 1, true), '#3a3a48', 0.25, 0.22, 0.25, 0, 1.45, 0, g); sh.material = mat('#3a3a48'); const bulb = m(S(), '#ffffff', 0.09, 0.09, 0.09, 0, 1.36, 0, g); g.userData.bulb = bulb; return g; };
  P.tongs = (color) => { const g = new THREE.Group(); const a = m(C(), '#b8bcc8', 0.012, 0.55, 0.012, 0.02, 0.28, 0, g); a.rotation.z = 0.08; const b = m(C(), '#b8bcc8', 0.012, 0.55, 0.012, -0.02, 0.28, 0, g); b.rotation.z = -0.08; m(S(), color, 0.07, 0.05, 0.09, 0, 0, 0, g); return g; };
  P.tub = (color = '#8fdcff') => { const g = new THREE.Group(); const t = m(new THREE.CylinderGeometry(1, 0.85, 1, 22, 1, true), '#ffffff', 0.75, 0.3, 0.55, 0, 0.15, 0, g); t.material = new THREE.MeshToonMaterial({ color: 0xffffff, side: THREE.DoubleSide, gradientMap: PS.models.gradient() }); const w = new THREE.Mesh(new THREE.CircleGeometry(1, 22), mat(color, 0.8)); w.rotation.x = -Math.PI / 2; w.scale.set(0.72, 0.53, 1); w.position.y = 0.2; g.add(w); g.userData.water = w; return g; };
  P.pot = () => { const g = new THREE.Group(); m(new THREE.CylinderGeometry(1, 0.9, 1, 20), '#e8d2a0', 0.6, 0.12, 0.42, 0, 0.06, 0, g); const d = new THREE.Mesh(new THREE.CircleGeometry(1, 20), mat('#e8c890')); d.rotation.x = -Math.PI / 2; d.position.y = 0.125; d.scale.set(0.55, 0.38, 1); g.add(d); return g; };
  P.sprite = (emoji, size = 0.6) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PS.world.emojiTex(emoji), transparent: true, depthWrite: false })); s.scale.setScalar(size); s.position.y = size * 0.5; const g = new THREE.Group(); g.add(s); g.userData.sprite = s; return g; };
  P.mound = (color) => { const o = new THREE.Mesh(S(), mat(color)); o.scale.set(0.22, 0.001, 0.22); return o; };
  P.marker = (color = '#ffd23a') => { const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.12, 6, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.9, depthTest: false })); o.renderOrder = 10; o.rotation.x = -Math.PI / 2; o.scale.setScalar(0.1); return o; };

  // food colour guess from an item
  A.foodColor = function (it) {
    const s = (it.id + ' ' + it.name).toLowerCase();
    if (/hay|grass|timothy/.test(s)) return '#d8c070';
    if (/green|salad|leaf|veg|browse|collard|kale|lettuce|cilantro|pea\b|peas/.test(s)) return '#6cc04a';
    if (/carrot|pumpkin|papaya|mango|sweet/.test(s)) return '#ff9f43';
    if (/apple|berry|fruit|tomato|melon|strawberry/.test(s)) return '#e8504a';
    if (/banana|corn|egg|seed|millet|nectar|gum/.test(s)) return '#ffd84a';
    if (/fish|shrimp|salmon|tuna|crayfish|krill|seafood/.test(s)) return '#f0a07a';
    if (/bug|cricket|worm|meal|insect|roach|larva/.test(s)) return '#7a5030';
    if (/mouse|rat|pinky|frozen/.test(s)) return '#e8b8b0';
    if (/flake|pellet|pond/.test(s)) return '#d08a4a';
    if (it.homemade) return '#d98c4a';
    return '#b07a45';
  };
})();
