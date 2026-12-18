/* KEPT — hands-on care activities.
   Every care action is something you actually do in the 3D world and watch the animal respond to:
   pour food into a bowl and watch it eat, throw a toy for fetch, dangle a wand, stroke and brush, scrub in the bath,
   scoop messes, clicker-train, clip on a collar, stir the pot, use vet tools on a patient.
   The original stat effects (Pet.act, Game.cook, Vet.useTool ...) still run, when the activity ends. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const Act = (K.activity = { cur: null, mouse: false, edge: false, enabled: true, bypass: false, lastBegin: 0, done: 0 });
  const G = () => K.game, PL = () => K.player;
  const V3 = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0);
  const SKIP_KEY = 'KeyQ';

  /* ---------- tiny prop kit ---------- */
  const GEO = {}, MAT = {};
  const geo = (k, f) => GEO[k] || (GEO[k] = f());
  const KIND = { s: () => geo('s', () => new THREE.SphereGeometry(1, 10, 8)), b: () => geo('b', () => new THREE.BoxGeometry(1, 1, 1)), c: () => geo('c', () => new THREE.CylinderGeometry(1, 1, 1, 12)), t: () => geo('t', () => new THREE.TorusGeometry(1, 0.16, 8, 20)) };
  const mat = (col, o) => {
    o = o || {}; const k = col + '|' + (o.t || 0) + '|' + (o.e || 0) + '|' + (o.m || 0);
    return MAT[k] || (MAT[k] = new THREE.MeshStandardMaterial({ color: col, roughness: o.r != null ? o.r : 0.75, metalness: o.m || 0, transparent: !!o.t, opacity: o.t || 1, emissive: o.e ? col : '#000000', emissiveIntensity: o.e || 0 }));
  };
  const mk = (kind, col, sx, sy, sz, o) => { const m = new THREE.Mesh(KIND[kind](), mat(col, o)); m.scale.set(sx, sy == null ? sx : sy, sz == null ? sx : sz); return m; };
  const grp = () => new THREE.Group();

  /* ---------- aim & input ---------- */
  const eye = () => PL().camera.position;
  const dir = () => { const P = PL(), y = P.sYaw != null ? P.sYaw : P.yaw, p = P.sPitch != null ? P.sPitch : P.pitch; return V3(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)); };
  const rayTo = pt => { const e = eye(), d = dir(); const vx = pt.x - e.x, vy = pt.y - e.y, vz = pt.z - e.z; const t = vx * d.x + vy * d.y + vz * d.z; if (t < 0) return { dist: 99, t }; return { dist: Math.hypot(vx - d.x * t, vy - d.y * t, vz - d.z * t), t }; };
  const planePt = y => { const e = eye(), d = dir(); if (d.y > -0.03) return null; const t = (y - e.y) / d.y; if (t < 0 || t > 6) return null; return V3(e.x + d.x * t, y, e.z + d.z * t); };
  const held = () => !!(Act.mouse || (PL().keys && (PL().keys.Space || PL().keys.KeyE)));
  const keyOnly = () => !Act.mouse && !!(PL().keys && (PL().keys.Space || PL().keys.KeyE));
  const pc = p => { const h = p.size || 0.3; return V3(p.pos.x, (p.pos.y || 0) + Math.max(0.05, h * 0.5), p.pos.z); };
  const onPet = p => { const c = pc(p), r = rayTo(c); return r.t < 4 && r.dist < Math.max(0.24, (p.size || 0.3) * 0.9); };
  const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const headPos = p => { const m = p.model; if (m && m.headLocal) { const v = V3().copy(m.headLocal); m.root.localToWorld(v); return v; } return pc(p); };
  const faceTo = (p, x, z, dt, k) => { const dx = x - p.pos.x, dz = z - p.pos.z; if (Math.hypot(dx, dz) > 0.01) p.yaw = U.angDamp(p.yaw, Math.atan2(dx, dz), k || 8, dt); };
  const collide = v => { try { const W = G().world; if (W && W.collide) W.collide(v, 0.15); } catch (e) { /* ignore */ } return v; };

  window.addEventListener('mousedown', e => { if (e.button === 0 && Act.cur && !K.ui.isOpen()) { Act.mouse = true; Act.edge = true; } });
  window.addEventListener('mouseup', e => { if (e.button === 0) Act.mouse = false; });
  window.addEventListener('keydown', e => {
    if (!Act.cur || (e.target && e.target.tagName === 'INPUT') || K.ui.isOpen()) return;
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) Act.edge = true; }
    if (e.code === 'KeyE' && !e.repeat) Act.edge = true;
    if (e.code === SKIP_KEY) Act.skip();
  });
  const oi = PL().interact; PL().interact = function () { if (Act.cur) return; return oi.apply(this, arguments); };

  /* ---------- HUD ---------- */
  function el() {
    if (Act.el) return Act.el;
    const d = document.createElement('div'); d.id = 'act'; d.style.display = 'none';
    d.innerHTML = '<div class="at"></div><div class="ah"></div><div class="ab"><i></i></div><div class="as">Q — skip (apply instantly)</div>';
    document.body.appendChild(d); Act.el = d; return d;
  }
  Act.say = function (title, hint, prog) {
    const d = el(); d.style.display = 'block';
    d.querySelector('.at').textContent = title; d.querySelector('.ah').textContent = hint || '';
    d.querySelector('.ab').style.display = prog == null ? 'none' : 'block';
    if (prog != null) d.querySelector('.ab i').style.width = Math.round(U.clamp(prog, 0, 1) * 100) + '%';
  };

  /* ---------- particles ---------- */
  const parts = [];
  Act.emit = function (pos, vel, col, size, life, grav, o) {
    if (!Act.root || parts.length > 170) return;
    const m = mk('s', col, size, size, size, o); m.position.copy(pos); Act.root.add(m);
    parts.push({ m, v: vel, life, max: life, g: grav == null ? 9 : grav, size, floor: o && o.floor != null ? o.floor : 0.01, bounce: o && o.bounce != null ? o.bounce : 0.25 });
  };
  function stepParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt;
      if (p.life <= 0) { Act.root.remove(p.m); parts.splice(i, 1); continue; }
      p.v.y -= p.g * dt; p.m.position.x += p.v.x * dt; p.m.position.y += p.v.y * dt; p.m.position.z += p.v.z * dt;
      if (p.m.position.y < p.floor) { p.m.position.y = p.floor; p.v.y = Math.abs(p.v.y) * p.bounce; p.v.x *= 0.6; p.v.z *= 0.6; }
      const s = p.size * Math.min(1, p.life / p.max * 2.5); p.m.scale.set(s, s, s);
    }
  }
  const burst = (pos, n, col, spd, size, life, grav) => { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, u = Math.random(); Act.emit(pos.clone(), V3(Math.cos(a) * spd * u, spd * (0.4 + Math.random() * 0.8), Math.sin(a) * spd * u), col, size, life, grav); } };

  /* ---------- hand & props ---------- */
  function handMesh() {
    const h = grp(), skin = '#d9a77f';
    h.add(mk('s', skin, 0.045, 0.018, 0.055));
    [-0.03, -0.01, 0.01, 0.03].forEach((x, i) => { const f = mk('s', skin, 0.012, 0.012, 0.04 + (i === 1 || i === 2 ? 0.008 : 0)); f.position.set(x, 0, -0.06); h.add(f); });
    const th = mk('s', skin, 0.012, 0.012, 0.03); th.position.set(0.05, 0, -0.01); th.rotation.y = -0.6; h.add(th);
    return h;
  }
  const FOODCOL = [[/carrot|mango/, '#e8842a'], [/pea|bean|kale|spinach|cucumber|leaf|green|dandelion|hibiscus/, '#4aa83a'], [/rice|oat|seed|nut|corn/, '#e8e0c8'], [/egg/, '#f2ead0'], [/chicken|turkey/, '#e8c8a0'], [/beef|liver/, '#a8403a'], [/salmon|fish|crayfish|shrimp/, '#f08a6a'], [/pumpkin|squash|potato/, '#d8942a'], [/banana/, '#f2d84a'], [/apple|pepper/, '#c83a3a'], [/berry/, '#3a4a9a'], [/broth|stew|meal/, '#b8843a'], [/hay|timothy|pellet|kibble/, '#9a7a42'], [/mouse|rat/, '#c8b8a8']];
  const foodColor = id => { const s = String(id).toLowerCase(); for (const f of FOODCOL) if (f[0].test(s)) return f[1]; return '#8a6a3a'; };

  /* ---------- lifecycle ---------- */
  Act.handles = function (pet, id, itemId) {
    if (!Act.enabled || !G().running || !G().state || G().mode === 'vet') return false;
    const sp = pet.sp.id, s = pet.rec.stats, Gm = G();
    switch (id) {
      case 'feed': case 'treat': { const it = D().itemById[itemId]; if (!it || !Gm.has(itemId)) return false; if (sp === 'snake' && id === 'feed' && s.hunger > 70) return false; return true; }
      case 'water': return true;
      case 'groom': return Gm.has('brush');
      case 'pet': return !pet.sleeping;
      case 'play': return s.energy >= 12;
      case 'bathe': { const need = K.Pet.BATHE_ITEM[sp] || (pet.habitat === 'free' || sp === 'rat' ? 'shampoo' : null); if (sp === 'chinchilla' && !need) return false; return !need || Gm.has(need); }
      case 'clean': { const need = K.Pet.CLEAN_ITEM[sp]; return !need || Gm.has(need); }
      case 'train': return !!Gm.ownedFor('treat', sp)[0] && s.energy >= 15;
      case 'trick': return !!(pet.rec.tricks && pet.rec.tricks.length);
      case 'collar': return !!D().itemById[itemId];
      case 'medicate': return !!D().itemById[itemId] && Gm.has(itemId);
      default: return false;
    }
  };
  const Pet = K.Pet, origAct = Pet.prototype.act;
  Pet.prototype.act = function (id, itemId) {
    const now = performance.now();
    if (!Act.bypass && Act.handles(this, id, itemId)) {
      if (Act.cur || Act.pending || now - Act.lastBegin < 40) { if (!Act.cur && !Act.pending) return origAct.call(this, id, itemId); if (now - Act.lastBegin < 40) return origAct.call(this, id, itemId); K.ui.toast('Finish what you are doing first.'); return false; }
      Act.lastBegin = now;
      return Act.begin({ kind: id, pet: this, item: itemId, finish: () => Act.run(() => origAct.call(this, id, itemId)) });
    }
    return origAct.call(this, id, itemId);
  };
  Act.run = fn => { Act.bypass = true; try { return fn(); } finally { Act.bypass = false; } };

  Act.begin = function (a) {
    Act.pending = true;
    setTimeout(() => {
      Act.pending = false;
      try { K.ui.closeModal(true); } catch (e) { /* ignore */ }
      if (!G().running) { a.finish && a.finish(); return; }
      try { Act.launch(a); } catch (e) { console.error('[KEPT] activity start', e); Act.cur = null; a.finish && a.finish(); }
    }, 30);
    return true;
  };

  Act.launch = function (a) {
    const W = G().world; if (!W) { a.finish(); return; }
    if (!Act.root) Act.root = grp();
    if (Act.root.parent !== W.scene) { if (Act.root.parent) Act.root.parent.remove(Act.root); W.scene.add(Act.root); }
    if (!Act.hand) { Act.hand = grp(); }
    const P = PL(); if (Act.hand.parent !== P.camera) P.camera.add(Act.hand);
    Act.hand.position.set(0.24, -0.22, -0.5); Act.hand.rotation.set(0, 0, 0);
    a.t = 0; a.phase = 'init'; a.props = []; a.fx = { x: {} }; a.fill = 0; a.prog = 0; a.lastYaw = P.yaw; a.lastPitch = P.pitch; a.clock = 0; a.fxT = 0;
    a.handItems = [];
    const B = BUILD[a.kind]; if (!B) { a.finish(); return; }
    const pet = a.pet, hab = pet && pet.habitat !== 'free' ? W.habitat[pet.habitat] : null;
    a.hab = hab;
    if (pet) {
      if (hab) { const cx = (hab.x0 + hab.x1) / 2, cz = (hab.z0 + hab.z1) / 2; if (Math.hypot(P.pos.x - cx, P.pos.z - cz) > 4.6) { K.ui.toast('Walk over to the ' + (hab.name || 'habitat').toLowerCase() + ' first.'); Act.cur = null; return; } }
      if (!pet.model) { a.finish(); return; } hookModel(pet.model, a.fx);
      pet.sleeping = false; pet.state = 'act'; pet.timer = 5; pet.follow = 0;
    }
    Act.cur = a; Act.edge = false;
    B.init && B.init(a);
    Act.say('...', '');
  };

  function hookModel(model, fx) {
    if (!model._actHooked) { const o = model.update.bind(model); model._o = o; model.update = (dt, t, st) => { const f = model._fx; if (f) { st = Object.assign({}, st, f); st.x = Object.assign({}, f.x); } return o(dt, t, st); }; model._actHooked = true; }
    model._fx = fx;
  }

  Act.skip = function () { const a = Act.cur; if (!a) return; Act.end(a, true, true); };
  Act.end = function (a, ok, skipped) {
    if (Act.cur !== a) return;
    Act.cur = null; Act.mouse = false;
    try { const B = BUILD[a.kind]; B && B.end && B.end(a); } catch (e) { console.error('[KEPT] activity end', e); }
    a.props.forEach(m => { if (m.parent) m.parent.remove(m); });
    (a.handItems || []).forEach(m => { if (m.parent) m.parent.remove(m); });
    if (a.pet) { if (a.pet.model) a.pet.model._fx = null; if (a.pet.state === 'act') { a.pet.state = 'idle'; a.pet.timer = 1.5; } a.pet.target = null; a.pet.path = []; a.pet.perchY = a.pet.perchY; }
    Act.hand.position.set(0.24, -0.22, -0.5);
    if (Act.el) Act.el.style.display = 'none';
    Act.done++;
    if (ok) { try { a.finish && a.finish(a, skipped); } catch (e) { console.error('[KEPT] activity finish', e); } }
  };

  /* ---------- per-frame ---------- */
  const oldTick = K.extras.tick;
  K.extras.tick = function (dt) {
    oldTick.call(K.extras, dt);
    const a = Act.cur;
    if (!a) { if (parts.length) stepParts(dt); return; }
    const g = G(); if (!g.running || g.paused) return;
    if (a.pet && (a.pet.rec.dead || g.pets.indexOf(a.pet) < 0)) { Act.end(a, false); return; }
    a.t += dt;
    try {
      const B = BUILD[a.kind];
      const r = B.update(a, dt);
      if (r === 'done') { Act.end(a, true); }
      else if (a.t > 170) Act.end(a, true, true);
    } catch (e) { console.error('[KEPT] activity', a.kind, e); Act.end(a, true, true); }
    Act.edge = false;
    stepParts(dt);
  };

  /* ---------- shared stage helpers ---------- */
  function station(a, fwd) {
    const P = PL(), pet = a.pet;
    if (a.hab) { const h = a.hab; return V3((h.x0 + h.x1) / 2, h.y || h.y0 || 0, (h.z0 + h.z1) / 2 + (pet.habitat === 'tank' ? 0 : 0)); }
    const d = dir(), l = Math.hypot(d.x, d.z) || 1;
    return collide(V3(P.pos.x + d.x / l * fwd, 0, P.pos.z + d.z / l * fwd));
  }
  // free pets come to you first (phase 'come'); returns true when ready
  function come(a, dt) {
    const pet = a.pet, P = PL();
    if (a.hab) return true;
    const d = dist2(pet.pos, P.pos);
    if (d < 1.9) { pet.target = null; return true; }
    const dr = dir(), l = Math.hypot(dr.x, dr.z) || 1;
    const tx = P.pos.x + dr.x / l * 1.0, tz = P.pos.z + dr.z / l * 1.0;
    pet.state = 'act'; pet.timer = 5; pet.zoom = 0.4;
    if (d > 3.5 && pet.goto && a.t % 1 < dt) pet.goto(tx, tz); else { pet.target = [tx, tz]; pet.path = pet.path || []; }
    Act.say(pet.rec.name + ' is coming…', 'Stay where you are.');
    if (a.t > 9) { pet.pos.x = tx; pet.pos.z = tz; }
    return false;
  }
  function stay(a) { const p = a.pet; if (!p) return; p.state = 'act'; p.timer = 5; p.follow = 0; p.sleeping = false; }
  function setHand(a, tgt, k, dt) { const h = Act.hand; h.position.x = U.damp(h.position.x, tgt[0], k || 8, dt); h.position.y = U.damp(h.position.y, tgt[1], k || 8, dt); h.position.z = U.damp(h.position.z, tgt[2], k || 8, dt); }
  const heldItem = (a, m, x, y, z) => { m.position.set(x || 0, y || 0, z || 0); Act.hand.add(m); a.handItems.push(m); return m; };
  const prop = (a, m, x, y, z) => { m.position.set(x, y, z); Act.root.add(m); a.props.push(m); return m; };
  function bowlProp(a, S, col) {
    const bowl = grp(); bowl.add(mk('c', '#4a5260', 0.14, 0.06, 0.14, { r: 0.4 })); const inner = mk('c', '#2a2e36', 0.115, 0.012, 0.115); inner.position.y = 0.032; bowl.add(inner);
    const fill = mk('c', col, 0.105, 0.03, 0.105); fill.position.y = 0.03; fill.visible = false; bowl.add(fill);
    bowl.position.set(S.x, S.y + 0.03, S.z); Act.root.add(bowl); a.props.push(bowl); a.bowl = bowl; a.bowlFill = fill; return bowl;
  }
  function setFill(a, f, col) { const m = a.bowlFill; if (!m) return; m.visible = f > 0.03; m.scale.y = 0.004 + f * 0.04; m.position.y = 0.02 + f * 0.02; if (col) m.material = mat(col); }
  const wag = (a, v) => { a.pet.happyT = Math.max(a.pet.happyT || 0, v || 1); };

  /* =============== ACTIVITY BUILDERS =============== */
  const BUILD = {};

  // ---- feed / treat bowl-pour + eat -----------------------------------
  function pourInit(a, col, water) {
    a.S = station(a, 1.15); a.col = col; a.water = water;
    const pet = a.pet, tank = pet.habitat === 'tank';
    if (!tank) bowlProp(a, a.S, col);
    const cup = grp(); cup.add(mk('c', water ? '#6a8ab0' : '#c8b8a0', 0.05, 0.06, 0.05, { r: 0.4 })); const hnd = mk('b', '#8a7a68', 0.05, 0.012, 0.012); hnd.position.set(0.07, 0.02, 0); cup.add(hnd);
    a.cup = heldItem(a, cup, 0, 0, 0); heldItem(a, handMesh(), -0.02, -0.05, 0.02).scale.setScalar(0.9);
    a.phase = 'come'; a.pourT = 0;
  }
  function pourUpdate(a, dt) {
    const pet = a.pet, tank = pet.habitat === 'tank', S = a.S;
    if (a.phase === 'come') { if (come(a, dt)) { a.phase = 'pour'; a.S = a.hab ? a.S : station(a, 1.15); if (a.bowl) a.bowl.position.set(a.S.x, a.S.y + 0.03, a.S.z); } else return; }
    if (a.phase === 'pour') {
      stay(a);
      const S2 = a.S, pp = planePt(tank ? (a.hab.y1 || 1) : S2.y + 0.1);
      const aimed = !!pp && Math.hypot(pp.x - S2.x, pp.z - S2.z) < (a.hab ? 0.45 : 0.5);
      const pouring = held() && aimed;
      Act.say(a.water ? 'Fill the water bowl' : 'Pour the food', aimed ? 'Hold click / Space to pour' : 'Aim at the ' + (tank ? 'tank' : 'bowl'), a.fill);
      setHand(a, aimed ? [0.04, -0.12, -0.46] : [0.24, -0.22, -0.5], 8, dt);
      a.cup.rotation.z = U.damp(a.cup.rotation.z, pouring ? -1.15 : 0, 9, dt); a.cup.rotation.x = 0;
      faceTo(pet, PL().pos.x, PL().pos.z, dt, 5); a.fx.look = eye(); a.fx.wag = 0.6;
      if (pouring) {
        a.fill = Math.min(1, a.fill + dt * 0.55);
        a.pourT -= dt; if (a.pourT <= 0) { a.pourT = 0.07; const o = V3(S2.x + (Math.random() - 0.5) * 0.08, (tank ? a.hab.y1 : S2.y) + 0.34, S2.z + (Math.random() - 0.5) * 0.08); Act.emit(o, V3((Math.random() - 0.5) * 0.15, -0.4, (Math.random() - 0.5) * 0.15), a.water ? '#7ab8e8' : a.col, a.water ? 0.012 : 0.016, 0.7, 6, { floor: (tank ? a.hab.y1 - 0.05 : S2.y + 0.05) }); }
        a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.16; K.audio.pour(); }
        setFill(a, a.fill, a.water ? '#6aa8e0' : a.col);
        if (a.fill >= 1) { a.phase = 'eat'; a.eatT = 0; K.audio.pop(); }
      }
      return;
    }
    if (a.phase === 'eat') {
      const S2 = a.S, x = S2.x, z = S2.z;
      Act.say(pet.rec.name + (a.water ? ' is drinking' : ' is eating'), 'Watch.', 1 - (a.bowlFill ? Math.max(0, (a.bowlFill.scale.y - 0.004) / 0.04) : 0));
      setHand(a, [0.24, -0.22, -0.5], 6, dt);
      a.cup.rotation.z = U.damp(a.cup.rotation.z, 0, 6, dt);
      pet.state = 'act'; pet.timer = 5; pet.zoom = 0;
      if (pet.habitat === 'tank') { pet.swimY = (a.hab.y1 || 1) - 0.03; pet.target = [x, z]; }
      else if (pet.habitat === 'aviary') { pet.perchY = (a.hab.y || 0.45) + 0.02; pet.target = [x, z + 0.1]; }
      else pet.target = [x - Math.sin(pet.yaw) * 0.0 + 0.0, z];
      const d = dist2(pet.pos, S2);
      if (pet.habitat === 'free') faceTo(pet, x, z, dt, 6);
      if (d < Math.max(0.3, pet.radius * 2.2)) {
        a.eatT += dt; a.fx.eating = true; a.fx.x.headDown = U.damp(a.fx.x.headDown || 0, 1, 6, dt); a.fx.look = null;
        a.cT = (a.cT || 0) - dt; if (a.cT <= 0) { a.cT = a.water ? 0.18 : 0.26; a.water ? K.audio.lap() : K.audio.crunch(); }
        a.fill = Math.max(0, a.fill - dt / (a.water ? 2.4 : 3.2)); setFill(a, a.fill);
        if (pet.habitat === 'tank' && a.fxT <= 0) { a.fxT = 0.18; Act.emit(V3(S2.x + (Math.random() - 0.5) * 0.4, a.hab.y1 - 0.02, S2.z), V3(0, -0.1, 0), '#e8c27a', 0.01, 1.2, 0.4, { floor: a.hab.y0 }); }
        a.fxT -= dt;
        if (a.fill <= 0.02) { a.phase = 'happy'; a.hT = 0; wag(a, 2); pet.speak('happy'); }
      } else a.fx.x.headDown = U.damp(a.fx.x.headDown || 0, 0, 6, dt);
      if (a.eatT === 0 && a.t > 25) return 'done';
      return;
    }
    if (a.phase === 'happy') { a.hT += dt; a.fx.eating = false; a.fx.x.headDown = U.damp(a.fx.x.headDown || 0, 0, 6, dt); a.fx.x.jump = Math.max(0, Math.sin(a.hT * 9)) * 0.25 * (a.hT < 0.7 ? 1 : 0); Act.say('Finished!', ''); if (a.hT > 1.0) return 'done'; }
  }
  BUILD.feed = { init: a => { const it = D().itemById[a.item]; pourInit(a, foodColor((it && it.id) || 'kibble'), false); }, update: pourUpdate };
  BUILD.water = { init: a => { pourInit(a, '#6aa8e0', true); a.fill = 0; }, update: pourUpdate };
  // pre-fill messages: nothing extra

  // ---- treat: hand it over --------------------------------------------
  BUILD.treat = {
    init: a => {
      a.S = station(a, 0.85); const it = D().itemById[a.item];
      a.treat = heldItem(a, mk('s', foodColor((it && it.id) || 'treat'), 0.03, 0.022, 0.03), 0, 0, 0); a.treat.position.set(-0.03, -0.04, -0.05); heldItem(a, handMesh(), -0.02, -0.05, 0.02).scale.setScalar(0.9);
      a.phase = 'come';
    },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'beg'; else return; }
      if (a.phase === 'beg') {
        stay(a); const d = dir(), l = Math.hypot(d.x, d.z) || 1; const S = a.hab ? a.S : V3(PL().pos.x + d.x / l * 0.85, 0, PL().pos.z + d.z / l * 0.85); pet.target = [S.x, S.z];
        faceTo(pet, PL().pos.x, PL().pos.z, dt, 6); a.fx.pose = 'sit'; a.fx.look = eye(); a.fx.x.beg = U.damp(a.fx.x.beg || 0, pet.size < 0.5 ? 0.9 : 0, 5, dt); a.fx.wag = 0.8;
        setHand(a, [0.1, -0.13, -0.42], 8, dt);
        Act.say(pet.rec.name + ' is begging', 'Click / Space to give the treat');
        if (Act.edge) { a.phase = 'give'; a.gT = 0; a.from = a.treat.getWorldPosition ? V3().copy(eye()) : V3(); K.audio.whoosh(); }
        return;
      }
      if (a.phase === 'give') {
        a.gT += dt; const k = Math.min(1, a.gT / 0.35); const hp = headPos(pet);
        a.treat.parent.remove(a.treat); if (!a.flyT) { a.flyT = mk('s', a.treat.material === undefined ? '#d8a050' : '#d8a050', 0.03, 0.022, 0.03); Act.root.add(a.flyT); a.props.push(a.flyT); a.flyT.position.copy(eye()).add(dir().multiplyScalar(0.4)); a.flyP = V3().copy(a.flyT.position); }
        a.flyT.position.set(U.lerp(a.flyP.x, hp.x, k), U.lerp(a.flyP.y, hp.y, k) + Math.sin(k * Math.PI) * 0.12, U.lerp(a.flyP.z, hp.z, k));
        a.fx.x.headDown = 0.2;
        if (k >= 1) { a.flyT.visible = false; a.phase = 'chew'; a.cT2 = 0; K.audio.crunch(); }
        return;
      }
      if (a.phase === 'chew') {
        a.cT2 += dt; a.fx.eating = true; a.fx.x.headDown = 0.1; a.fx.pose = 'sit'; Act.say(pet.rec.name + ' munches the treat', '');
        if (Math.floor(a.cT2 * 4) !== a.lastC) { a.lastC = Math.floor(a.cT2 * 4); K.audio.crunch(); }
        if (a.cT2 > 1.3) { a.fx.eating = false; pet.speak('happy'); wag(a, 2); a.phase = 'wiggle'; a.cT2 = 0; }
        return;
      }
      if (a.phase === 'wiggle') { a.cT2 += dt; a.fx.x.jump = Math.max(0, Math.sin(a.cT2 * 9)) * 0.25; a.fx.pose = null; if (a.cT2 > 0.9) return 'done'; }
    }
  };

  // ---- play: fetch & tease --------------------------------------------
  const TEASERS = ['cat', 'weasel', 'skunk', 'rabbit', 'guineapig', 'hedgehog', 'sloth', 'bird', 'fish', 'snake', 'mouse', 'rat', 'hamster', 'chinchilla', 'squirrel'];
  BUILD.play = {
    init: a => {
      const sp = a.pet.sp.id; a.mode = TEASERS.indexOf(sp) >= 0 || a.hab ? 'tease' : 'fetch';
      if (a.mode === 'fetch') {
        a.toy = mk('s', '#d83a3a', 0.05, 0.05, 0.05); a.toy.position.set(0.0, 0.0, 0.0); heldItem(a, a.toy, 0, 0, 0); heldItem(a, handMesh(), -0.01, -0.04, 0.03).scale.setScalar(0.9);
        a.tv = V3(); a.state = 'held'; a.throws = 0; a.need = 3;
      } else {
        const w = grp(); w.add(mk('c', '#8a6a42', 0.008, 0.28, 0.008)); heldItem(a, w, 0, 0.1, 0); heldItem(a, handMesh(), -0.01, -0.04, 0.03).scale.setScalar(0.9);
        a.lure = grp(); a.lure.add(mk('s', '#e8d8b0', 0.035, 0.012, 0.05)); const f = mk('s', '#c83a5a', 0.02, 0.008, 0.07); f.position.z = -0.06; a.lure.add(f); Act.root.add(a.lure); a.props.push(a.lure);
        const S = station(a, 1.3); a.lp = V3(S.x, S.y + 0.08, S.z); a.lure.position.copy(a.lp); a.catches = 0; a.need = 5; a.pounce = 0; a.cool = 0; a.lastLp = V3().copy(a.lp);
        a.rope = mk('c', '#cfc3a8', 0.003, 0.5, 0.003); Act.root.add(a.rope); a.props.push(a.rope);
      }
      a.phase = a.hab ? 'play' : 'come';
    },
    update: (a, dt) => {
      const pet = a.pet, P = PL();
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'play'; else return; }
      stay(a);
      if (a.mode === 'tease') {
        const planeY = a.hab ? (a.hab.y || a.hab.y0 || 0) + 0.06 : 0.08; const pp = planePt(planeY);
        if (pp) { let tx = pp.x, tz = pp.z; if (a.hab) { tx = U.clamp(tx, a.hab.x0 + 0.05, a.hab.x1 - 0.05); tz = U.clamp(tz, a.hab.z0 + 0.05, a.hab.z1 - 0.05); } else { const d = dist2({ x: tx, z: tz }, P.pos); if (d > 3.2) { tx = P.pos.x + (tx - P.pos.x) * 3.2 / d; tz = P.pos.z + (tz - P.pos.z) * 3.2 / d; } const v = collide(V3(tx, 0, tz)); tx = v.x; tz = v.z; } a.lp.x = U.damp(a.lp.x, tx, 7, dt); a.lp.z = U.damp(a.lp.z, tz, 7, dt); }
        a.lp.y = planeY + (a.hab ? 0 : 0.02) + Math.abs(Math.sin(a.t * 6)) * 0.015;
        a.lure.position.copy(a.lp); a.lure.rotation.y = Math.atan2(a.lp.x - a.lastLp.x, a.lp.z - a.lastLp.z) || a.lure.rotation.y;
        const lv = Math.hypot(a.lp.x - a.lastLp.x, a.lp.z - a.lastLp.z) / Math.max(dt, 0.001); a.lastLp.copy(a.lp);
        const hp = V3(P.pos.x + 0.2, eye().y - 0.22, P.pos.z); const hw = Act.hand.localToWorld ? V3(0, 0, 0) : null;
        const mid = V3().copy(eye()).add(dir().multiplyScalar(0.45)); mid.y -= 0.2;
        a.rope.position.set((mid.x + a.lp.x) / 2, (mid.y + a.lp.y) / 2, (mid.z + a.lp.z) / 2); const dx = a.lp.x - mid.x, dy = a.lp.y - mid.y, dz = a.lp.z - mid.z; const len = Math.hypot(dx, dy, dz) || 1; a.rope.scale.set(0.003, len / 2, 0.003); a.rope.lookAt && a.rope.lookAt(a.lp.x, a.lp.y, a.lp.z); a.rope.rotateX && a.rope.rotateX(Math.PI / 2);
        const d = dist2(pet.pos, a.lp);
        pet.zoom = d > 0.6 ? 0.3 : 0; pet.target = d > 0.15 ? [a.lp.x, a.lp.z] : null; faceTo(pet, a.lp.x, a.lp.z, dt, 8); a.fx.look = a.lp;
        if (a.hab && pet.habitat === 'tank') pet.swimY = U.clamp(a.lp.y, a.hab.y0, a.hab.y1);
        a.cool -= dt;
        const stalk = d < 0.7 && d > 0.22;
        a.fx.x.bow = U.damp(a.fx.x.bow || 0, stalk ? 1 : 0, 6, dt);
        if (a.pounce > 0) { a.pounce -= dt; a.fx.x.jump = Math.max(0, Math.sin((1 - a.pounce / 0.4) * Math.PI)) * 0.8; } else a.fx.x.jump = 0;
        if (d < 0.26 && a.cool <= 0 && (lv > 0.25 || Math.random() < dt * 1.2)) { a.pounce = 0.4; a.cool = 1.5; a.catches++; K.audio.thud(); pet.speak('happy'); wag(a, 2); burst(V3(a.lp.x, a.lp.y, a.lp.z), 5, '#e8d8b0', 0.5, 0.01, 0.5, 5); }
        Act.say('Tease ' + pet.rec.name + ' with the wand', 'Move the crosshair; it chases the lure. Catches: ' + a.catches + '/' + a.need, a.catches / a.need);
        if (a.catches >= a.need || a.t > 45) return 'done';
        return;
      }
      // ----- fetch -----
      const toy = a.toy;
      if (a.state === 'held') {
        faceTo(pet, P.pos.x, P.pos.z, dt, 5); a.fx.look = eye(); a.fx.pose = 'stand'; a.fx.wag = 1; a.fx.x.bow = U.damp(a.fx.x.bow || 0, 0.8, 5, dt); pet.target = null;
        Act.say('Fetch with ' + pet.rec.name + ' (' + a.throws + '/' + a.need + ')', 'Aim and click / Space to throw'); setHand(a, [0.24, -0.22, -0.5], 8, dt);
        if (Act.edge) {
          const d = dir(), e = eye(); toy.parent.remove(toy); Act.root.add(toy); a.props.push(toy); toy.position.copy(e).add(d.clone().multiplyScalar(0.4)); toy.position.y -= 0.1;
          a.tv = V3(d.x * 5.2, Math.max(1.8, d.y * 5 + 2.2), d.z * 5.2); a.state = 'flying'; K.audio.whoosh(); a.throws++; Act.hand.position.z = -0.35;
        }
      } else if (a.state === 'flying') {
        a.tv.y -= 9.8 * dt; toy.position.x += a.tv.x * dt; toy.position.y += a.tv.y * dt; toy.position.z += a.tv.z * dt;
        const v = collide(V3(toy.position.x, 0, toy.position.z)); toy.position.x = v.x; toy.position.z = v.z;
        if (toy.position.y < 0.05) { toy.position.y = 0.05; if (Math.abs(a.tv.y) > 1.2) { a.tv.y = -a.tv.y * 0.45; a.tv.x *= 0.6; a.tv.z *= 0.6; K.audio.thud(); } else { a.state = 'chase'; a.tv.set(0, 0, 0); } }
        if (a.hab) { toy.position.x = U.clamp(toy.position.x, a.hab.x0 + 0.03, a.hab.x1 - 0.03); toy.position.z = U.clamp(toy.position.z, a.hab.z0 + 0.03, a.hab.z1 - 0.03); }
        a.fx.look = toy.position; faceTo(pet, toy.position.x, toy.position.z, dt, 8);
      } else if (a.state === 'chase') {
        pet.zoom = 0.4; pet.target = [toy.position.x, toy.position.z]; faceTo(pet, toy.position.x, toy.position.z, dt, 9); a.fx.look = toy.position;
        Act.say(pet.rec.name + ' runs for it!', '');
        if (dist2(pet.pos, toy.position) < Math.max(0.25, pet.radius * 1.5) || a.t > 60) { a.state = 'carry'; K.audio.pop(); pet.speak('happy'); wag(a, 2); a.cT = 0; }
      } else if (a.state === 'carry') {
        const hp = headPos(pet); toy.position.set(hp.x + Math.sin(pet.yaw) * pet.size * 0.25, Math.max(0.05, hp.y - pet.size * 0.1), hp.z + Math.cos(pet.yaw) * pet.size * 0.25);
        const dd = dist2(pet.pos, P.pos); pet.zoom = 0.3; const tx = P.pos.x - Math.sin(PL().yaw) * 0.0, tz = P.pos.z;
        pet.target = [tx + (pet.pos.x - tx) * 0.5 / Math.max(dd, 0.5), tz + (pet.pos.z - tz) * 0.5 / Math.max(dd, 0.5)]; faceTo(pet, P.pos.x, P.pos.z, dt, 8); a.fx.look = eye();
        Act.say(pet.rec.name + ' brings it back', '');
        if (dd < 1.0 || a.hab) { a.state = 'drop'; a.dT = 0; }
      } else if (a.state === 'drop') {
        a.dT += dt; pet.target = null; a.fx.x.headDown = a.dT < 0.4 ? 0.8 : 0; toy.position.y = 0.05; K.audio.thud();
        if (a.dT > 0.45) {
          toy.parent && toy.parent.remove(toy); heldItem(a, toy, 0, 0, 0); a.state = 'held'; wag(a, 2);
          if (a.throws >= a.need) return 'done';
        }
      }
    },
    end: a => { if (a.toy && a.toy.parent) a.toy.parent.remove(a.toy); }
  };

  // ---- pet (stroke) & groom (brush) -----------------------------------
  function strokeGain(a, dt, rate) {
    const P = PL(); let dy = Math.abs(U.angDiff ? U.angDiff(P.yaw, a.lastYaw) : P.yaw - a.lastYaw) + Math.abs(P.pitch - a.lastPitch);
    a.lastYaw = P.yaw; a.lastPitch = P.pitch;
    if (!held()) return 0;
    const onP = onPet(a.pet); if (!onP && !keyOnly()) return 0;
    return dy * 3.2 * rate + (keyOnly() || onP ? dt * 0.09 * rate : 0);
  }
  function handOnPet(a, dt, mesh, lift) {
    const c = pc(a.pet), r = rayTo(c); const e = eye(), d = dir();
    const t = U.clamp(r.t - (a.pet.size || 0.3) * 0.35, 0.35, 3.0);
    const tx = e.x + d.x * t, ty = e.y + d.y * t + (lift || 0), tz = e.z + d.z * t; const w = Math.sin(a.t * 8) * 0.03;
    mesh.position.set(U.damp(mesh.position.x, tx + w, 10, dt), U.damp(mesh.position.y, Math.max(0.03, ty), 10, dt), U.damp(mesh.position.z, tz, 10, dt));
  }
  BUILD.pet = {
    init: a => { a.world = handMesh(); a.world.scale.setScalar(1.15); Act.root.add(a.world); a.props.push(a.world); a.world.position.copy(eye()); a.phase = a.hab ? 'stroke' : 'come'; a.need = 1; a.side = 1; },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'stroke'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 4);
      const g = strokeGain(a, dt, 1); a.prog = Math.min(1, a.prog + g * 0.55);
      const active = g > 0.001;
      a.fx.look = active ? null : eye(); a.fx.pose = a.prog > 0.4 && !a.hab && pet.size > 0.12 ? 'lie' : 'sit'; a.fx.x.lean = U.damp(a.fx.x.lean || 0, active ? Math.sin(a.t * 2) * 0.8 + 0.8 : 0, 4, dt); a.fx.x.headDown = U.damp(a.fx.x.headDown || 0, active ? 0.5 : 0, 4, dt);
      a.fx.wag = active ? 1 : 0.2;
      if (active) { a.pT = (a.pT || 0) - dt; if (a.pT <= 0) { a.pT = 1.6; pet.speak('happy'); if (pet.sp.id === 'cat') K.audio.voice('purr', pet.size); } a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.35; K.audio.brushSfx && K.audio.brushSfx(); } }
      handOnPet(a, dt, a.world, 0.0); a.world.rotation.y = Math.sin(a.t * 7) * 0.5;
      Act.say('Stroke ' + pet.rec.name, 'Hold click / Space on ' + pet.rec.name + ' and sweep the mouse slowly', a.prog);
      if (a.prog >= 1) { wag(a, 2); return 'done'; }
    }
  };
  BUILD.groom = {
    init: a => {
      a.world = grp(); a.world.add(mk('b', '#b8864a', 0.03, 0.012, 0.075)); const br = mk('b', '#d8d0c0', 0.026, 0.012, 0.05); br.position.set(0, -0.012, 0.02); a.world.add(br); Act.root.add(a.world); a.props.push(a.world);
      a.phase = a.hab ? 'stroke' : 'come'; a.col = a.pet.model && a.pet.model.P.look ? a.pet.model.P.look.c0 : '#cfc3a8';
    },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'stroke'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 4);
      const g = strokeGain(a, dt, 1.2); a.prog = Math.min(1, a.prog + g * 0.5); const active = g > 0.002;
      a.fx.look = null; a.fx.pose = 'stand'; a.fx.x.lean = U.damp(a.fx.x.lean || 0, active ? 0.7 : 0, 4, dt); a.fx.wag = active ? 0.7 : 0.1;
      handOnPet(a, dt, a.world, 0.04); a.world.rotation.set(0.3, Math.sin(a.t * 9) * 0.5, 0);
      if (active) { a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.06; const c = pc(pet); Act.emit(V3(c.x + (Math.random() - 0.5) * 0.15, c.y + Math.random() * 0.1, c.z + (Math.random() - 0.5) * 0.15), V3((Math.random() - 0.5) * 0.4, 0.3 + Math.random() * 0.3, (Math.random() - 0.5) * 0.4), a.col, 0.008, 0.9, 1.5, { floor: 0.0 }); } a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.22; K.audio.brushSfx(); } }
      Act.say('Brush ' + pet.rec.name, 'Hold click / Space and sweep the mouse back and forth over ' + pet.rec.name, a.prog);
      if (a.prog >= 1) { pet.speak('happy'); wag(a, 2); return 'done'; }
    }
  };

  // ---- bathe -----------------------------------------------------------
  BUILD.bathe = {
    init: a => {
      const sp = a.pet.sp.id, dust = !!K.Pet.BATHE_ITEM[sp];
      a.dust = dust; a.stage = dust ? 'dust' : 'wet'; a.phase = a.hab ? 'go' : 'come'; a.bub = [];
      a.world = grp(); a.world.add(mk('c', dust ? '#b8a080' : '#e8d84a', 0.03, 0.02, 0.05)); Act.root.add(a.world); a.props.push(a.world);
      a.shower = mk('c', '#9aa8b8', 0.02, 0.08, 0.02); a.shower.position.set(0, 0, 0); Act.root.add(a.shower); a.props.push(a.shower);
      a.wet = 0; a.lather = 0; a.rinse = 0; a.shake = 0;
    },
    update: (a, dt) => {
      const pet = a.pet, c = pc(pet);
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'go'; else return; }
      stay(a); const sp = pet.sp.id;
      const act = held() && (onPet(pet) || keyOnly());
      a.world.visible = a.stage !== 'wet' && a.stage !== 'rinse' && a.stage !== 'shake'; a.shower.visible = a.stage === 'wet' || a.stage === 'rinse';
      handOnPet(a, dt, a.world, 0.02); handOnPet(a, dt, a.shower, 0.32); a.shower.rotation.z = 0.0;
      if (a.stage === 'dust') {
        a.fx.x.roll = U.damp(a.fx.x.roll || 0, act ? Math.sin(a.t * 4) * 1.4 : 0, 5, dt); a.fx.x.spin = 0; if (act) { a.prog = Math.min(1, a.prog + dt * 0.28); a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.05; Act.emit(V3(c.x, 0.04, c.z), V3((Math.random() - 0.5) * 0.5, 0.35, (Math.random() - 0.5) * 0.5), '#cdbca0', 0.025, 1.0, -0.4, { floor: 0 }); } }
        Act.say('Dust bath', 'Hold click / Space to scatter the dust; ' + pet.rec.name + ' rolls in it', a.prog); if (a.prog >= 1) { a.fx.x.roll = 0; a.stage = 'shake'; a.shake = 0; }
      } else if (a.stage === 'wet') {
        a.fx.look = eye(); if (act) { a.wet = Math.min(1, a.wet + dt * 0.4); a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.1; K.audio.pour(); } a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.03; Act.emit(V3(c.x + (Math.random() - 0.5) * 0.12, c.y + 0.3, c.z + (Math.random() - 0.5) * 0.12), V3(0, -1, 0), '#8ac8f0', 0.01, 0.5, 5, { floor: 0 }); } }
        a.prog = a.wet * 0.33; Act.say('Wet ' + pet.rec.name + ' down', 'Hold click / Space over ' + pet.rec.name, a.prog); if (a.wet >= 1) { a.stage = 'lather'; K.audio.pop(); }
      } else if (a.stage === 'lather') {
        const g = strokeGain(a, dt, 1.3); a.lather = Math.min(1, a.lather + g * 0.6); a.fx.look = null; a.fx.x.lean = U.damp(a.fx.x.lean || 0, g > 0.002 ? 0.6 : 0, 4, dt);
        if (g > 0.003) { a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.14; K.audio.scrub(); } a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.05; const b = mk('s', '#ffffff', 0.025 + Math.random() * 0.03, null, null, { t: 0.7 }); b.position.set(c.x + (Math.random() - 0.5) * 0.18, c.y + (Math.random() - 0.3) * 0.1, c.z + (Math.random() - 0.5) * 0.18); Act.root.add(b); a.props.push(b); a.bub.push(b); } }
        a.bub.forEach((b, i) => { b.position.y += dt * 0.02; });
        a.prog = 0.33 + a.lather * 0.34; Act.say('Lather up', 'Hold click / Space and scrub over ' + pet.rec.name + ' with the sponge', a.prog); if (a.lather >= 1) { a.stage = 'rinse'; K.audio.pop(); }
      } else if (a.stage === 'rinse') {
        a.fx.look = eye(); if (act) { a.rinse = Math.min(1, a.rinse + dt * 0.35); a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.1; K.audio.pour(); } a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.03; Act.emit(V3(c.x + (Math.random() - 0.5) * 0.12, c.y + 0.3, c.z + (Math.random() - 0.5) * 0.12), V3(0, -1, 0), '#8ac8f0', 0.01, 0.5, 5, { floor: 0 }); }
          const keep = Math.floor(a.bub.length * (1 - a.rinse)); while (a.bub.length > keep) { const b = a.bub.pop(); if (b.parent) b.parent.remove(b); K.audio.pop(); } }
        a.prog = 0.67 + a.rinse * 0.33; Act.say('Rinse', 'Hold click / Space over ' + pet.rec.name, a.prog); if (a.rinse >= 1) { a.stage = 'shake'; a.shake = 0; }
      } else if (a.stage === 'shake') {
        a.shake += dt; a.fx.x.shake = a.shake < 2.0 ? 1 : 0; a.fx.x.roll = 0;
        if (a.shake < 2.0) { a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.04; const ang = Math.random() * Math.PI * 2; Act.emit(V3(c.x, c.y + 0.05, c.z), V3(Math.cos(ang) * 1.6, 1.2 + Math.random(), Math.sin(ang) * 1.6), a.dust ? '#cdbca0' : '#8ac8f0', 0.012, 0.6, 7, { floor: 0 }); } if (!a.sk) { a.sk = true; K.audio.splash(); pet.speak('happy'); } }
        Act.say(pet.rec.name + ' shakes dry!', '', 1); if (a.shake > 2.3) return 'done';
      }
      if (a.stage === 'go') a.stage = a.dust ? 'dust' : 'wet';
    }
  };

  // ---- clean up messes -------------------------------------------------
  BUILD.clean = {
    init: a => {
      const pet = a.pet, tank = !!pet && pet.habitat === 'tank'; a.targets = [];
      const S = a.hab ? station(a, 1) : a.S || station(a, 1.3); a.S = S;
      const n = 5;
      for (let i = 0; i < n; i++) {
        let x, z, y;
        if (a.hab) { x = U.lerp(a.hab.x0 + 0.06, a.hab.x1 - 0.06, Math.random()); z = U.lerp(a.hab.z0 + 0.06, a.hab.z1 - 0.06, Math.random()); y = tank ? U.lerp(a.hab.y0 + 0.05, a.hab.y1 - 0.05, Math.random()) : (a.hab.y || 0) + 0.03; }
        else { const ang = Math.random() * Math.PI * 2, r = 0.25 + Math.random() * 0.6; x = S.x + Math.cos(ang) * r; z = S.z + Math.sin(ang) * r; y = 0.03; const v = collide(V3(x, 0, z)); x = v.x; z = v.z; }
        const m = mk('s', tank ? '#4a8a3a' : '#5a3e28', 0.045, 0.028, 0.045); m.position.set(x, y, z); Act.root.add(m); a.props.push(m); a.targets.push({ m, alive: true, fly: 0 });
      }
      const sc = grp(); sc.add(mk('b', '#9aa0a8', 0.045, 0.012, 0.07)); const hd = mk('c', '#6a5a48', 0.008, 0.12, 0.008); hd.position.set(0, 0.06, 0.04); hd.rotation.x = 0.7; sc.add(hd); heldItem(a, sc, 0, 0, 0); heldItem(a, handMesh(), -0.02, -0.05, 0.05).scale.setScalar(0.9);
      a.got = 0; a.phase = 'clean'; stay(a);
    },
    update: (a, dt) => {
      const pet = a.pet;
      if (pet) { stay(a); pet.target = null; a.fx.look = null; }
      Act.say('Clean up', 'Aim at each mess and click / Space (' + a.got + '/' + a.targets.length + ')', a.got / a.targets.length);
      let aimed = null, best = 0.2;
      a.targets.forEach(t => { if (!t.alive) return; const r = rayTo(t.m.position); if (r.t < 3.2 && r.dist < best) { best = r.dist; aimed = t; } });
      a.targets.forEach(t => { if (t.alive) { const s = aimed === t ? 1.3 : 1; t.m.scale.set(0.045 * s, 0.028 * s, 0.045 * s); } });
      if (aimed && (Act.edge || (keyOnly() && (a.autoT = (a.autoT || 0) + dt) > 0.7 && !(a.autoT = 0)))) { aimed.alive = false; aimed.fly = 0.001; K.audio.pop(); K.audio.scrub(); }
      a.targets.forEach(t => { if (t.fly > 0) { t.fly += dt * 3; const e = eye(), d = dir(); const tx = e.x + d.x * 0.5, ty = e.y - 0.25, tz = e.z + d.z * 0.5; const k = Math.min(1, t.fly); t.m.position.set(U.lerp(t.m.position.x, tx, k * 0.3), U.lerp(t.m.position.y, ty, k * 0.3), U.lerp(t.m.position.z, tz, k * 0.3)); const s = 0.045 * (1 - k); t.m.scale.set(s, s, s); if (k >= 1) { t.fly = 0; t.m.visible = false; a.got++; } } });
      if (a.got >= a.targets.length) {
        if (!a.fresh) { a.fresh = true; a.fT = 0; }
        a.fT += dt; if (a.fT < 1) { a.fxT -= dt; if (a.fxT <= 0) { a.fxT = 0.03; const S = a.S; Act.emit(V3(S.x + (Math.random() - 0.5) * 1.0, (a.hab ? (a.hab.y || 0) : 0) + 0.8, S.z + (Math.random() - 0.5) * 1.0), V3(0, -0.5, 0), a.hab ? '#e8dcc0' : '#e8dcc0', 0.012, 1.4, 1.5, { floor: a.hab ? (a.hab.y || 0) : 0 }); } }
        Act.say('Fresh and clean', '', 1); if (a.fT > 1.1) return 'done';
      }
    }
  };

  // ---- train (clicker) --------------------------------------------------
  const BEHAVE = [['Sit', 'sit'], ['Lie down', 'lie'], ['Spin', 'spin'], ['Paw', 'paw'], ['Play bow', 'bow'], ['Jump', 'jump']];
  BUILD.train = {
    init: a => {
      const ck = mk('b', '#3a6ab0', 0.03, 0.012, 0.05); heldItem(a, ck, 0, 0, 0); heldItem(a, handMesh(), -0.01, -0.04, 0.04).scale.setScalar(0.9);
      a.want = 0; a.step = 0; a.ok = 0; a.need = 3; a.bT = 0; a.bi = 0; a.window = false; a.phase = a.hab ? 'go' : 'come'; a.miss = 0; a.cool = 0;
      a.target = Math.floor(Math.random() * BEHAVE.length);
    },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'go'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 5); a.fx.look = eye(); pet.target = null;
      a.bT += dt; if (a.bT > 1.9) { a.bT = 0; a.bi = (a.bi + 1 + Math.floor(Math.random() * 3)) % BEHAVE.length; a.window = false; a.fired = false; }
      const b = BEHAVE[a.bi][1], ph = a.bT / 1.9; const k = Math.sin(U.clamp(ph / 0.9, 0, 1) * Math.PI);
      a.fx.pose = b === 'sit' ? 'sit' : b === 'lie' ? 'lie' : 'stand';
      a.fx.x.spin = b === 'spin' ? ph * Math.PI * 2 : 0; a.fx.x.paw = b === 'paw' ? k : 0; a.fx.x.bow = b === 'bow' ? k : 0; a.fx.x.jump = b === 'jump' ? k * 0.6 : 0;
      a.window = ph > 0.25 && ph < 0.85;
      a.cool -= dt;
      Act.say('Clicker training', 'Click / Space the moment ' + pet.rec.name + ' does: ' + BEHAVE[a.target][0].toUpperCase() + '   (' + a.ok + '/' + a.need + ')', a.ok / a.need);
      if (Act.edge && a.cool <= 0) {
        a.cool = 0.5; K.audio.beep();
        if (a.window && a.bi === a.target) { a.ok++; wag(a, 2); pet.speak('happy'); burst(headPos(pet), 6, '#ffd860', 0.8, 0.012, 0.7, 4); a.bT = 0; a.bi = (a.bi + 2) % BEHAVE.length; a.target = Math.floor(Math.random() * BEHAVE.length); K.audio.coin(); }
        else { a.miss++; K.ui.toast('Wrong moment. Wait for ' + BEHAVE[a.target][0] + '.'); }
      }
      if (a.ok >= a.need) return 'done';
    }
  };

  // ---- trick performance ------------------------------------------------
  const TRICKMAP = { 'Sit': { pose: 'sit' }, 'Spin': { spin: 1 }, 'Speak': { speak: 1 }, 'Paw': { paw: 1, pose: 'sit' }, 'Play dead': { roll: 1.4 }, 'Roll over': { roll: 6.283 }, 'Beg': { beg: 1, pose: 'sit' }, 'Fetch': { run: 1 }, 'High five': { paw: 1, pose: 'sit' }, 'Wave': { paw: 1, pose: 'sit' }, 'Hug': { beg: 1, pose: 'sit' }, 'Sign "more"': { beg: 1, pose: 'sit' }, 'Open jar': { bow: 1 }, 'Balance': { beg: 1, pose: 'sit' }, 'Use tool': { bow: 1 }, 'Groom you': { bow: 1 } };
  BUILD.trick = {
    init: a => {
      const t = a.pet.rec.tricks[Math.floor(Math.random() * a.pet.rec.tricks.length)]; a.trick = t; a.def = TRICKMAP[t] || { pose: 'sit' }; a.phase = a.hab ? 'cue' : 'come'; a.pT = 0;
      heldItem(a, handMesh(), 0.02, -0.04, 0.0).scale.setScalar(0.9);
    },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'cue'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 6); a.fx.look = eye(); pet.target = null;
      if (a.phase === 'cue') { Act.say('Trick: ' + a.trick, 'Click / Space to give the cue'); setHand(a, [0.12, -0.1, -0.42], 8, dt); a.fx.wag = 0.8; if (Act.edge) { a.phase = 'perform'; a.pT = 0; K.audio.whoosh(); } return; }
      if (a.phase === 'perform') {
        a.pT += dt; const d = a.def, T = 1.8, k = Math.sin(U.clamp(a.pT / T, 0, 1) * Math.PI); setHand(a, [0.24, -0.22, -0.5], 6, dt);
        if (d.pose) a.fx.pose = d.pose;
        if (d.spin) a.fx.x.spin = U.clamp(a.pT / 1.3, 0, 1) * Math.PI * 2;
        if (d.roll) { const r = d.roll > 5 ? U.clamp(a.pT / 1.6, 0, 1) * d.roll : k * d.roll; a.fx.x.roll = r; }
        if (d.paw) a.fx.x.paw = k; if (d.beg) a.fx.x.beg = k; if (d.bow) a.fx.x.bow = k;
        if (d.speak) { a.fx.vocal = 1; if (!a.sp) { a.sp = true; pet.speak('happy'); } if (a.pT > 0.7 && !a.sp2) { a.sp2 = true; pet.speak('happy'); } }
        if (d.run) { pet.zoom = 0.4; if (!a.rt) { a.rt = true; const dr = dir(); pet.target = [pet.pos.x + dr.x * 1.0, pet.pos.z + dr.z * 1.0]; } }
        Act.say(pet.rec.name + ': ' + a.trick + '!', '', a.pT / T);
        if (a.pT > T + 0.3) { wag(a, 2); burst(headPos(pet), 5, '#ffd860', 0.8, 0.012, 0.7, 4); K.audio.coin(); return 'done'; }
      }
    }
  };

  // ---- collar -----------------------------------------------------------
  BUILD.collar = {
    init: a => { a.ring = mk('t', (D().itemById[a.item] && /gold/.test(a.item)) ? '#e8c050' : /black/.test(a.item) ? '#202020' : /green/.test(a.item) ? '#3a9a4a' : /bone/.test(a.item) ? '#e8e0d0' : '#c83a3a', 0.07, 0.07, 0.07); a.ring.rotation.x = Math.PI / 2; heldItem(a, a.ring, 0, 0, 0); heldItem(a, handMesh(), -0.02, -0.05, 0.02).scale.setScalar(0.9); a.phase = a.hab ? 'wear' : 'come'; },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'wear'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 6); a.fx.pose = 'sit'; a.fx.look = eye(); pet.target = null;
      const act = held() && (onPet(pet) || keyOnly()); if (act) a.prog = Math.min(1, a.prog + dt * 0.8);
      const hp = headPos(pet);
      if (a.prog > 0.02) { a.ring.parent && a.ring.parent.remove(a.ring); if (!a.ring.parent) { Act.root.add(a.ring); a.props.push(a.ring); } const t = Math.min(1, a.prog); const e = V3().copy(eye()).add(dir().multiplyScalar(0.45)); a.ring.position.set(U.lerp(e.x, hp.x, t), U.lerp(e.y - 0.15, hp.y - pet.size * 0.15, t), U.lerp(e.z, hp.z, t)); a.ring.scale.setScalar(U.lerp(0.07, Math.max(0.03, pet.size * 0.22), t)); }
      Act.say('Fasten the collar', 'Hold click / Space on ' + pet.rec.name, a.prog);
      if (a.prog >= 1) { burst(headPos(pet), 10, '#ffe890', 1, 0.012, 0.8, 3); K.audio.coin(); wag(a, 2); return 'done'; }
    }
  };

  // ---- medicate ---------------------------------------------------------
  BUILD.medicate = {
    init: a => { const pill = grp(); pill.add(mk('c', '#f2f2f2', 0.012, 0.02, 0.012)); a.pill = heldItem(a, pill, 0, 0, 0); a.pill.rotation.z = 1.4; heldItem(a, handMesh(), -0.02, -0.05, 0.03).scale.setScalar(0.9); a.phase = a.hab ? 'hold' : 'come'; a.hold = 0; a.dose = 0; },
    update: (a, dt) => {
      const pet = a.pet;
      if (a.phase === 'come') { if (come(a, dt)) a.phase = 'hold'; else return; }
      stay(a); faceTo(pet, PL().pos.x, PL().pos.z, dt, 5); pet.target = null; a.fx.pose = 'sit';
      const act = held() && (onPet(pet) || keyOnly());
      if (a.phase === 'hold') { a.fx.look = eye(); a.fx.x.lean = U.damp(a.fx.x.lean || 0, act ? 0.5 : 0, 4, dt); if (act) a.hold += dt; a.prog = U.clamp(a.hold / 1.4, 0, 0.5); Act.say('Hold ' + pet.rec.name + ' steady', 'Hold click / Space on ' + pet.rec.name + ' until it relaxes', a.prog); if (a.hold > 1.4) { a.phase = 'dose'; a.dose = 0; K.audio.pop(); } return; }
      if (a.phase === 'dose') {
        const hp = headPos(pet); setHand(a, [0.1, -0.1, -0.38], 8, dt); a.fx.vocal = 1; a.fx.look = eye();
        if (act) a.dose += dt; a.prog = 0.5 + U.clamp(a.dose / 1.2, 0, 0.5) * 1;
        Act.say('Give the medicine', 'Keep holding click / Space', a.prog);
        if (a.dose > 1.2) { a.phase = 'gulp'; a.gT = 0; a.fx.vocal = 0; K.audio.pop(); }
        return;
      }
      if (a.phase === 'gulp') { a.gT += dt; a.fx.eating = a.gT < 0.9; a.fx.x.shake = a.gT > 1.0 ? 0.5 : 0; Act.say(pet.rec.name + ' swallows', '', 1); if (a.gT > 1.6) { a.fx.x.shake = 0; return 'done'; } }
    }
  };

  /* ---------- house tasks: bowls & litter ---------- */
  function houseActivity(kind, orig, args) {
    const G_ = G(); const W = G_.world; if (!W || Act.cur || Act.pending) return orig.apply(G_, args);
    Act.lastBegin = performance.now();
    return Act.begin({ kind, pet: null, finish: () => Act.run(() => orig.apply(G_, args)) });
  }
  const oFill = G().fillBowls, oLit = G().cleanLitter;
  G().fillBowls = function (kind) {
    if (!Act.enabled || Act.bypass || !G().world || !G().world.bowlPos) return oFill.apply(G(), arguments);
    const free = G().pets.filter(p => p.habitat === 'free' && !p.rec.dead); if (!free.length) return oFill.apply(G(), arguments);
    return houseActivity(kind === 'water' ? 'bowlWater' : 'bowlFood', oFill, arguments);
  };
  G().cleanLitter = function () {
    const ps = G().pets.filter(p => ['cat', 'weasel', 'raccoon', 'possum'].indexOf(p.sp.id) >= 0 && !p.rec.dead);
    if (Act.bypass || !Act.enabled || !ps.length || !G().has('litter') || !G().world) return oLit.apply(G(), arguments);
    return houseActivity('litter', oLit, arguments);
  };
  function bowlHouse(water) {
    return {
      init: a => {
        const W = G().world, B = W.bowlPos; a.S = V3(B.x + (water ? 0.2 : -0.2), 0, B.z); a.col = water ? '#6aa8e0' : '#9a7a42'; a.water = water; a.hab = null;
        a.walk = V3(B.x, 0, B.z - 1.0);
        const cup = grp(); cup.add(mk('c', water ? '#6a8ab0' : '#c8b8a0', 0.05, 0.06, 0.05)); a.cup = heldItem(a, cup, 0, 0, 0); heldItem(a, handMesh(), -0.02, -0.05, 0.02).scale.setScalar(0.9);
        a.fakePet = null; a.phase = 'walk';
      },
      update: (a, dt) => {
        const P = PL();
        if (a.phase === 'walk') { Act.say('Going to the pet bowls…', ''); const dx = a.walk.x - P.pos.x, dz = a.walk.z - P.pos.z, d = Math.hypot(dx, dz); if (d > 0.15) { P.pos.x += dx / d * Math.min(d, dt * 3.2); P.pos.z += dz / d * Math.min(d, dt * 3.2); } P.yaw = U.angDamp(P.yaw, Math.atan2(-(a.S.x - P.pos.x), -(a.S.z - P.pos.z)), 6, dt); P.pitch = U.damp(P.pitch, -0.7, 5, dt); if (d <= 0.2) a.phase = 'pour'; return; }
        const pp = planePt(0.1), aimed = !!pp && Math.hypot(pp.x - a.S.x, pp.z - a.S.z) < 0.55, pouring = held() && aimed;
        P.pitch = U.damp(P.pitch, Math.max(P.pitch, -0.7), 2, dt);
        Act.say(a.water ? 'Refill the water bowl' : 'Fill the food bowl', aimed ? 'Hold click / Space to pour' : 'Aim at the bowls', a.fill);
        setHand(a, aimed ? [0.04, -0.12, -0.46] : [0.24, -0.22, -0.5], 8, dt); a.cup.rotation.z = U.damp(a.cup.rotation.z, pouring ? -1.15 : 0, 9, dt);
        if (pouring) { a.fill = Math.min(1, a.fill + dt * 0.5); a.pT = (a.pT || 0) - dt; if (a.pT <= 0) { a.pT = 0.07; Act.emit(V3(a.S.x + (Math.random() - 0.5) * 0.08, 0.45, a.S.z + (Math.random() - 0.5) * 0.08), V3(0, -0.4, 0), a.col, 0.015, 0.6, 6, { floor: 0.06 }); } a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.16; K.audio.pour(); } if (G().world.bowls) G().world.bowls[water ? 'water' : 'food'] = Math.max(G().world.bowls[water ? 'water' : 'food'], a.fill * 0.9); }
        if (a.fill >= 1) { K.audio.pop(); return 'done'; }
      }
    };
  }
  BUILD.bowlFood = bowlHouse(false); BUILD.bowlWater = bowlHouse(true);
  BUILD.litter = {
    init: a => { const W = G().world; a.S = V3(6.4, 0, 9.55); a.hab = null; BUILD.clean.init(Object.assign(a, { pet: null, hab: null })); a.walk = V3(6.4, 0, 8.6); a.phase = 'walk'; },
    update: (a, dt) => {
      const P = PL();
      if (a.phase === 'walk') { Act.say('Going to the litter box…', ''); const dx = a.walk.x - P.pos.x, dz = a.walk.z - P.pos.z, d = Math.hypot(dx, dz); if (d > 0.15) { P.pos.x += dx / d * Math.min(d, dt * 3.2); P.pos.z += dz / d * Math.min(d, dt * 3.2); } P.yaw = U.angDamp(P.yaw, Math.atan2(-(a.S.x - P.pos.x), -(a.S.z - P.pos.z)), 6, dt); P.pitch = U.damp(P.pitch, -0.6, 5, dt); if (d <= 0.2) a.phase = 'clean'; return; }
      return BUILD.clean.update(a, dt);
    }
  };

  /* ---------- cooking ---------- */
  const oCook = G().cook;
  G().cook = function (rid) {
    const r = D().recipeById[rid];
    if (!Act.enabled || Act.bypass || !r || Act.cur || Act.pending || !G().world || G().mode === 'vet') return oCook.apply(G(), arguments);
    if (Object.keys(G().missing(r)).length) return oCook.apply(G(), arguments);
    Act.lastBegin = performance.now();
    return Act.begin({ kind: 'cook', pet: null, recipe: r, finish: () => Act.run(() => oCook.call(G(), rid)) });
  };
  BUILD.cook = {
    init: a => {
      a.spot = V3(16.0, 0, 1.15); a.items = []; a.added = 0; a.stir = 0; a.phase = 'walk'; const r = a.recipe;
      const ids = []; Object.keys(r.ing).forEach(k => { for (let i = 0; i < Math.min(2, r.ing[k]); i++) ids.push(k); });
      const list = ids.slice(0, 6);
      const pot = grp(); pot.add(mk('c', '#6a6e76', 0.13, 0.12, 0.13, { m: 0.6, r: 0.35 })); const inner = mk('c', '#1e1e22', 0.115, 0.01, 0.115); inner.position.y = 0.06; pot.add(inner);
      a.liq = mk('c', '#b89a5a', 0.11, 0.01, 0.11); a.liq.position.y = 0.02; a.liq.visible = false; pot.add(a.liq); pot.position.set(16.17, 0.99, 0.47); Act.root.add(pot); a.props.push(pot); a.pot = pot;
      const board = mk('b', '#9a7648', 0.46, 0.02, 0.22); board.position.set(15.35, 0.93, 0.45); Act.root.add(board); a.props.push(board);
      list.forEach((id, i) => { const nm = String(id).replace('ing_', ''); const col = foodColor(nm); const shape = /rice|oat|corn|seed/.test(nm) ? 'c' : /chicken|beef|turkey|salmon|fish|egg|liver/.test(nm) ? 'b' : 's'; const m = mk(shape, col, 0.035, 0.03, 0.035, { e: 0.12 }); m.position.set(15.2 + (i % 3) * 0.16 - 0.1, 0.99, 0.37 + Math.floor(i / 3) * 0.14); Act.root.add(m); a.props.push(m); a.items.push({ m, id, alive: true, fly: 0, from: null }); });
      a.need = a.items.length;
      const sp = grp(); sp.add(mk('c', '#8a6a42', 0.008, 0.18, 0.008)); const bl = mk('s', '#8a6a42', 0.035, 0.012, 0.045); bl.position.y = -0.17; sp.add(bl); a.spoon = sp; sp.visible = false; Act.root.add(sp); a.props.push(sp);
      a.col = '#b89a5a'; a.steam = 0;
    },
    update: (a, dt) => {
      const P = PL(), pot = a.pot;
      if (a.phase === 'walk') { Act.say('Heading to the stove…', ''); const dx = a.spot.x - P.pos.x, dz = a.spot.z - P.pos.z, d = Math.hypot(dx, dz); if (d > 0.1) { P.pos.x += dx / d * Math.min(d, dt * 3.5); P.pos.z += dz / d * Math.min(d, dt * 3.5); } P.yaw = U.angDamp(P.yaw, 0, 6, dt); P.pitch = U.damp(P.pitch, -0.62, 5, dt); if (d < 0.12 && Math.abs(P.yaw) < 0.08) a.phase = 'add'; return; }
      P.pos.x = U.damp(P.pos.x, a.spot.x, 8, dt); P.pos.z = U.damp(P.pos.z, a.spot.z, 8, dt);
      if (a.phase === 'add') {
        let aimed = null, best = 0.12; a.items.forEach(it => { if (!it.alive) return; const r = rayTo(it.m.position); if (r.t < 2 && r.dist < best) { best = r.dist; aimed = it; } });
        a.items.forEach(it => { if (it.alive) { const s = aimed === it ? 1.35 : 1; it.m.scale.set(0.035 * s, 0.03 * s, 0.035 * s); it.m.rotation.y += dt; } });
        Act.say('Cook: ' + a.recipe.name, 'Click / Space each glowing ingredient to drop it in the pot (' + a.added + '/' + a.need + ')', a.added / Math.max(1, a.need) * 0.5);
        if (aimed && Act.edge) { aimed.alive = false; aimed.fly = 0.001; aimed.from = V3().copy(aimed.m.position); K.audio.whoosh(); }
        else if (!aimed && keyOnly() && Act.edge) { const nx = a.items.find(i => i.alive); if (nx) { nx.alive = false; nx.fly = 0.001; nx.from = V3().copy(nx.m.position); K.audio.whoosh(); } }
        a.items.forEach(it => { if (it.fly > 0) { it.fly += dt * 2.2; const k = Math.min(1, it.fly); it.m.position.set(U.lerp(it.from.x, 16.17, k), U.lerp(it.from.y, 1.08, k) + Math.sin(k * Math.PI) * 0.18, U.lerp(it.from.z, 0.47, k)); it.m.rotation.x += dt * 8; if (k >= 1) { it.fly = 0; it.m.visible = false; a.added++; K.audio.splash(); a.liq.visible = true; a.liq.scale.y = 0.01 + a.added / a.need * 0.05; a.liq.position.y = 0.02 + a.added / a.need * 0.03; a.liq.material = mat(a.col = U.mix ? U.mix(a.col, foodColor(String(it.id).replace('ing_', '')), 0.25) : a.col); burst(V3(16.17, 1.06, 0.47), 6, '#e8e0d0', 0.6, 0.01, 0.6, 5); } } });
        if (a.added >= a.need) { a.phase = 'stir'; a.spoon.visible = true; K.audio.pop(); }
        return;
      }
      if (a.phase === 'stir') {
        const dy = Math.abs(U.angDiff ? U.angDiff(P.yaw, a.lastYaw) : P.yaw - a.lastYaw) + Math.abs(P.pitch - a.lastPitch); a.lastYaw = P.yaw; a.lastPitch = P.pitch;
        const hv = held(); const g = hv ? dy * 3 + (keyOnly() ? dt * 0.12 : 0) : 0; a.stir = Math.min(1, a.stir + g * 0.5);
        const ang = a.t * (hv ? 9 : 0); a.spoon.position.set(16.17 + Math.cos(ang) * 0.05, 1.12, 0.47 + Math.sin(ang) * 0.05); a.spoon.rotation.z = Math.cos(ang) * 0.3; a.spoon.rotation.x = Math.sin(ang) * 0.3;
        a.steam -= dt; if (a.steam <= 0) { a.steam = 0.12; Act.emit(V3(16.17 + (Math.random() - 0.5) * 0.1, 1.08, 0.47 + (Math.random() - 0.5) * 0.1), V3(0, 0.35, 0), '#e8e8e8', 0.03, 1.6, -0.3, { t: 0.4, floor: 1.0, bounce: 0 }); }
        if (hv) { a.sT = (a.sT || 0) - dt; if (a.sT <= 0) { a.sT = 0.2; K.audio.scrub(); } }
        Act.say('Stir the pot', 'Hold click / Space and sweep the mouse in circles', 0.5 + a.stir * 0.5);
        if (a.stir >= 1) { a.phase = 'serve'; a.sv = 0; K.audio.cook(); }
        return;
      }
      if (a.phase === 'serve') { a.sv += dt; a.steam -= dt; if (a.steam <= 0) { a.steam = 0.04; Act.emit(V3(16.17 + (Math.random() - 0.5) * 0.12, 1.08, 0.47 + (Math.random() - 0.5) * 0.1), V3(0, 0.5, 0), '#f0f0f0', 0.035, 1.6, -0.3, { t: 0.4, floor: 1.0, bounce: 0 }); } Act.say('Ready!', 'It smells wonderful.', 1); if (a.sv > 1.6) return 'done'; }
    },
    end: a => { /* props removed by Act.end */ }
  };

  /* ---------- vet tools ---------- */
  const TOOLPROP = {
    look: () => { const g = grp(); g.add(mk('c', '#303030', 0.012, 0.06, 0.012)); const l = mk('s', '#fff8d0', 0.012, 0.012, 0.012, { e: 1.2 }); l.position.y = 0.06; g.add(l); return g; },
    steth: () => { const g = grp(); g.add(mk('t', '#303030', 0.05, 0.05, 0.05)); const d = mk('c', '#b8bcc4', 0.022, 0.008, 0.022, { m: 0.7 }); d.position.set(0, -0.06, 0); g.add(d); return g; },
    temp: () => { const g = grp(); g.add(mk('c', '#d8d8dc', 0.006, 0.08, 0.006)); const t = mk('s', '#c83a3a', 0.008, 0.008, 0.008); t.position.y = -0.08; g.add(t); return g; },
    palp: () => null,
    skin: () => { const g = grp(); g.add(mk('c', '#d8c8a0', 0.004, 0.09, 0.004)); const t = mk('s', '#f2f2f2', 0.01, 0.014, 0.01); t.position.y = -0.09; g.add(t); return g; },
    blood: () => { const g = grp(); g.add(mk('c', '#e8e8f0', 0.012, 0.06, 0.012, { t: 0.7 })); const n = mk('c', '#b8bcc4', 0.002, 0.04, 0.002); n.position.y = -0.1; g.add(n); const b = mk('c', '#a01820', 0.009, 0.01, 0.009); b.position.y = -0.02; g.add(b); g.userData.blood = b; return g; },
    xray: () => { const g = grp(); g.add(mk('b', '#303840', 0.07, 0.05, 0.03)); const l = mk('s', '#80c0ff', 0.015, 0.015, 0.015, { e: 1 }); l.position.z = -0.03; g.add(l); return g; }
  };
  const TOOLTIME = { look: 1.3, steth: 2.4, temp: 1.6, palp: 2.2, skin: 1.8, blood: 2.4, xray: 1.8 };
  const TOOLTXT = { look: 'Examine the patient', steth: 'Listen to the heart and lungs', temp: 'Take its temperature', palp: 'Feel the abdomen', skin: 'Take a skin scrape', blood: 'Draw blood', xray: 'Take an X-ray' };
  const oVU = K.vet.useTool;
  K.vet.useTool = function (id) {
    const p = K.vet.patient;
    if (!Act.enabled || Act.bypass || !p || p.found[id] || Act.cur || Act.pending) return oVU.apply(K.vet, arguments);
    Act.lastBegin = performance.now();
    return void Act.begin({ kind: 'vettool', tool: id, pet: null, patient: p, finish: () => { Act.run(() => oVU.call(K.vet, id)); try { K.ui.openVet(); } catch (e) { /* ignore */ } } });
  };
  BUILD.vettool = {
    init: a => {
      const m = a.patient.model; a.model = m; a.fx = { x: {} }; hookModel(m, a.fx);
      const mk0 = TOOLPROP[a.tool](); if (mk0) { a.toolM = heldItem(a, mk0, 0, 0, 0); a.toolM.rotation.x = 0.4; }
      heldItem(a, handMesh(), -0.02, -0.05, 0.04).scale.setScalar(0.9);
      a.hold = 0; a.need = TOOLTIME[a.tool] || 1.6; a.phase = 'walk'; a.world = a.tool === 'palp' ? handMesh() : null; if (a.world) { a.world.scale.setScalar(1.15); Act.root.add(a.world); a.props.push(a.world); }
      a.center = () => V3(m.root.position.x, m.root.position.y + Math.max(0.05, m.P.height * 0.5), m.root.position.z);
    },
    update: (a, dt) => {
      const P = PL(), m = a.model, c = a.center();
      if (a.phase === 'walk') {
        Act.say('Stepping up to the patient…', ''); const dx = c.x - P.pos.x, dz = c.z - P.pos.z, d = Math.hypot(dx, dz), want = 1.05;
        if (d > want + 0.1) { P.pos.x += dx / d * Math.min(d - want, dt * 3.2); P.pos.z += dz / d * Math.min(d - want, dt * 3.2); }
        P.yaw = U.angDamp(P.yaw, Math.atan2(-dx, -dz), 6, dt); P.pitch = U.damp(P.pitch, -0.35, 5, dt);
        if (d <= want + 0.15) { a.phase = 'use'; a.lastYaw = P.yaw; a.lastPitch = P.pitch; } return;
      }
      const r = rayTo(c), aimed = r.t < 3 && r.dist < Math.max(0.28, m.P.height * 0.9);
      const act = held() && (aimed || keyOnly());
      a.fx.look = eye(); a.fx.x.lean = U.damp(a.fx.x.lean || 0, act ? 0.2 : 0, 4, dt);
      if (act) a.hold += dt * (a.tool === 'palp' ? 1 : 1);
      if (a.tool === 'palp') { const g = strokeGain({ pet: { size: m.P.height, pos: m.root.position }, lastYaw: a.lastYaw, lastPitch: a.lastPitch, set: 0 }, dt, 1); a.lastYaw = P.yaw; a.lastPitch = P.pitch; a.hold = Math.max(a.hold, 0); if (g > 0.003) a.hold += dt * 0.4; handOnPet({ pet: { size: m.P.height }, t: a.t }, dt, a.world, 0); }
      if (a.toolM) { if (act) { const t = U.clamp(r.t - 0.3, 0.3, 1.5); a.toolM.parent && a.toolM.parent.remove(a.toolM); if (!a.toolM.parent) { Act.root.add(a.toolM); a.props.push(a.toolM); } const e = eye(), d = dir(); a.toolM.position.set(U.damp(a.toolM.position.x, c.x + (e.x - c.x) * 0.1, 8, dt), U.damp(a.toolM.position.y, c.y + 0.02, 8, dt), U.damp(a.toolM.position.z, c.z + (e.z - c.z) * 0.1, 8, dt)); a.toolM.rotation.z = Math.sin(a.t * 6) * 0.1; } }
      if (a.tool === 'blood' && a.toolM && a.toolM.userData.blood) { a.toolM.userData.blood.scale.y = 0.01 + a.hold / a.need * 0.05; }
      if (a.tool === 'steth' && act) { a.hT = (a.hT || 0) - dt; if (a.hT <= 0) { a.hT = 0.75; K.audio.heartbeat(0.25); } }
      if (act && a.tool === 'xray') { a.fxT -= dt; }
      if (a.tool === 'look' && act) { a.fx.x.headDown = 0; }
      const hint = aimed ? 'Hold click / Space' + (a.tool === 'palp' ? ' and sweep slowly' : '') : 'Aim at the patient';
      Act.say(TOOLTXT[a.tool] || 'Examine', hint, U.clamp(a.hold / a.need, 0, 1));
      if (a.hold >= a.need) { if (a.tool === 'xray') { Act.flash(); K.audio.thud(); } else if (a.tool === 'temp') K.audio.beep(); else K.audio.pop(); return 'done'; }
    }
  };
  Act.flash = function () { let f = document.getElementById('xflash'); if (!f) { f = document.createElement('div'); f.id = 'xflash'; document.body.appendChild(f); } f.style.opacity = '0.95'; f.style.transition = 'none'; setTimeout(() => { f.style.transition = 'opacity 0.8s'; f.style.opacity = '0'; }, 60); };

  Act.BUILD = BUILD; Act.kit = { mk, mat, grp, V3, rayTo, planePt, dir, eye, held, keyOnly, onPet, pc, headPos, faceTo, stay, come, setHand, heldItem, prop, burst, wag, handMesh, collide, hookModel, foodColor };
  // vet patients also need the fx hook cleaned up
  const oEnd = Act.end;
  Act.end = function (a, ok, skipped) { if (a.model && a.model._fx) a.model._fx = null; return oEnd.call(Act, a, ok, skipped); };

  // options: allow turning the hands-on mode off (instant buttons) from Options+
  Act.setEnabled = v => { Act.enabled = !!v; try { K.util.store.set('kept_activity_v1', { enabled: Act.enabled }); } catch (e) { /* ignore */ } };
  Act.enabled = (K.util.store.get('kept_activity_v1', { enabled: true }) || {}).enabled !== false;
})(window.K);
