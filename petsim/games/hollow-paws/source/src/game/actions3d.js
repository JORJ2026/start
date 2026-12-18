/* Hollow Paws v1.3 — hands-on 3D actions.
   Every care action is something you DO: pour food into a bowl and watch the pet walk over and eat, pour water,
   stroke the pet with your hand, scrub with a brush, drag a toy for it to chase, lead it on a lantern walk,
   slip medicine into its mouth, tuck it in, cook by dragging ingredients into a cauldron and stirring,
   and use real instruments in Vet Mode. The game rules still run through HP.game.action / HP.vet.runTest. */
(function (HP) {
  const PI = Math.PI, TAU = PI * 2, clamp = HP.clamp;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const Act = HP.act = { cur: null, bulk: false, _pass: false, enabledOverride: null, parts: [], ptr: { x: 0, y: 0, has: false, down: false } };
  Object.defineProperty(Act, 'enabled', { get() { if (this.enabledOverride != null) return this.enabledOverride; return !(HP.X && HP.X.meta && HP.X.meta.instant); } });

  /* ---------------- small helpers ---------------- */
  const std = (c, r, m, x) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r == null ? 0.7 : r, metalness: m || 0 }, x || {}));
  const basic = (c, o) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
  const scene = () => HP.gfx.scene;
  const gAt = (x, z) => (HP.world && HP.world.groundAt ? HP.world.groundAt(x, z) : 0);
  const spriteCache = {};
  function emojiTex(ch) {
    if (spriteCache[ch]) return spriteCache[ch];
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.font = '96px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 64, 72);
    return (spriteCache[ch] = new THREE.CanvasTexture(c));
  }
  function emoji(ch, size, opaque) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex(ch), transparent: true, depthTest: !!opaque, depthWrite: false }));
    s.scale.set(size, size, 1); s.renderOrder = 20; return s;
  }
  function dirToCam(from) {
    const cp = HP.gfx.camera.position; let dx = cp.x - from.x, dz = cp.z - from.z; const d = Math.hypot(dx, dz) || 1; return { x: dx / d, z: dz / d };
  }
  function ray(x, y) {
    const cv = HP.gfx.canvas, rect = cv.getBoundingClientRect();
    const v = new THREE.Vector2(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
    HP.gfx.raycaster.setFromCamera(v, HP.gfx.camera); return HP.gfx.raycaster.ray;
  }
  function planeHit(x, y, h) {
    const r = ray(x, y); if (!r || !r.direction) return null; const dy = r.direction.y; if (Math.abs(dy) < 1e-4) return null;
    const t = (h - r.origin.y) / dy; if (t < 0 || t > 200) return null;
    return v3(r.origin.x + r.direction.x * t, h, r.origin.z + r.direction.z * t);
  }
  function toScreen(p) {
    const cv = HP.gfx.canvas, rect = cv.getBoundingClientRect(), q = p.clone().project(HP.gfx.camera);
    return { x: (q.x * 0.5 + 0.5) * rect.width + rect.left, y: (-q.y * 0.5 + 0.5) * rect.height + rect.top };
  }
  const yardClamp = (x, z) => { const Y = HP.world.YARD; return { x: clamp(x, Y.x0 + 1, Y.x1 - 1), z: clamp(z, Y.z0 + 1, Y.z1 - 1) }; };
  const headPos = (e) => {
    const v = v3(0, 0, 0);
    if (e.rig && e.rig.head && typeof e.rig.head.getWorldPosition === 'function') { try { e.rig.head.getWorldPosition(v); return v; } catch (x) { /* fall through */ } }
    return v.set(e.obj.position.x, e.obj.position.y + e.height * 0.7, e.obj.position.z);
  };
  const bodyPos = (e) => v3(e.obj.position.x, e.obj.position.y + Math.max(0.05, e.height * 0.5), e.obj.position.z);
  const reachOf = (e) => (e.plan === 'quad' ? (e.v.morph.L * 0.5 + e.v.morph.neckLen * 0.7 + e.v.morph.headL * 0.8) * e.v.sizeM : e.length * 0.6);
  const iconOf = (arg, dflt) => (arg && HP.ITEMS[arg] ? HP.ITEMS[arg].icon : arg && String(arg).startsWith('meal:') ? '🍲' : dflt);
  const say = (m, k) => HP.ui.toast(m, k);

  /* ---------------- particles ---------------- */
  let partGeo = null;
  function part(pos, vel, color, r, life, grav, o) {
    if (!partGeo) partGeo = new THREE.SphereGeometry(1, 6, 5);
    const m = new THREE.Mesh(partGeo, basic(color, { transparent: true, opacity: 0.95 }));
    m.scale.setScalar(r); m.position.copy(pos); scene().add(m);
    Act.parts.push(Object.assign({ m, vel: vel.clone(), life, max: life, grav: grav == null ? 9 : grav, r }, o || {}));
    while (Act.parts.length > 160) killPart(Act.parts.shift());
  }
  function icon(ch, pos, vel, life, size) {
    const s = emoji(ch, size || 0.22); s.position.copy(pos); scene().add(s);
    Act.parts.push({ m: s, vel: vel.clone(), life, max: life, grav: -0.2, sprite: true, r: size || 0.22 });
    while (Act.parts.length > 160) killPart(Act.parts.shift());
  }
  function killPart(p) { scene().remove(p.m); if (p.m.material && p.m.material.dispose) p.m.material.dispose(); }
  function burst(pos, color, n, sp) { for (let i = 0; i < n; i++) part(pos, v3((Math.random() - 0.5) * sp, Math.random() * sp, (Math.random() - 0.5) * sp), color, 0.015 + Math.random() * 0.02, 0.7, 5); }
  function stepParts(dt) {
    for (let i = Act.parts.length - 1; i >= 0; i--) {
      const p = Act.parts[i]; p.life -= dt;
      if (p.life <= 0) { killPart(p); Act.parts.splice(i, 1); continue; }
      p.vel.y -= p.grav * dt; p.m.position.addScaledVector(p.vel, dt);
      const gy = gAt(p.m.position.x, p.m.position.z) + 0.01;
      if (!p.sprite && p.m.position.y < gy && !p.pass) { p.m.position.y = gy; p.vel.set(0, 0, 0); }
      if (p.m.material) p.m.material.opacity = Math.min(1, p.life / p.max * 1.6);
    }
  }

  /* ---------------- HUD ---------------- */
  let hud = null;
  function mkHud() {
    if (hud) return hud;
    hud = document.createElement('div'); hud.id = 'acthud'; hud.hidden = true;
    hud.innerHTML = '<div class="at"></div><div class="ah"></div><div class="mini"><i></i></div><div class="ab"><button class="btn small" data-act="skip">⏩ Skip</button><button class="btn small ghost" data-act="cancel">✖ Cancel (Esc)</button></div>';
    document.body.appendChild(hud);
    hud.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.dataset.act === 'skip') Act.skip(); else Act.cancel(); });
    const css = document.createElement('style');
    css.textContent = '#acthud{position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:26;background:rgba(14,8,12,.88);border:1px solid var(--line);border-radius:14px;padding:10px 16px;min-width:260px;max-width:92vw;text-align:center;color:var(--bone);font-family:var(--sans)}#acthud .at{font-family:var(--serif);font-size:16px;color:var(--gold)}#acthud .ah{font-size:13px;color:var(--dim);margin:4px 0 8px}#acthud .mini{height:7px;background:rgba(255,255,255,.1);border-radius:6px;overflow:hidden}#acthud .mini i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8a1020,#ff4a5a)}#acthud .ab{margin-top:8px;display:flex;gap:8px;justify-content:center}#sleepshade{position:fixed;inset:0;background:#02030a;opacity:0;pointer-events:none;z-index:20;transition:opacity 1.2s}@media(max-width:820px){#acthud{bottom:176px}}';
    document.head.appendChild(css);
    const sh = document.createElement('div'); sh.id = 'sleepshade'; document.body.appendChild(sh);
    return hud;
  }
  function setHud(title, hint, prog) {
    mkHud(); hud.hidden = false;
    hud.querySelector('.at').textContent = title; hud.querySelector('.ah').textContent = hint;
    hud.querySelector('.mini i').style.width = Math.round(clamp(prog || 0, 0, 1) * 100) + '%';
  }

  /* ---------------- pointer input ---------------- */
  function bindPointer() {
    const cv = HP.gfx.canvas; if (!cv || cv._actBound) return; cv._actBound = true;
    const set = (e) => { const P = Act.ptr; P.x = e.clientX; P.y = e.clientY; P.has = true; };
    cv.addEventListener('pointerdown', (e) => { set(e); Act.ptr.down = true; if (Act.cur && Act.cur.onDown) Act.cur.onDown(); });
    cv.addEventListener('pointermove', (e) => { set(e); });
    const up = () => { Act.ptr.down = false; if (Act.cur && Act.cur.onUp) Act.cur.onUp(); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && Act.cur) { e.stopImmediatePropagation(); Act.cancel(); } }, true);

  /* ---------------- core lifecycle ---------------- */
  const orig = { action: null, runTest: null, cook: null };
  function setup(e, dist) {
    const cam = HP.gfx.cam; HP.gfx.lock = true; cam.dTarget.copy(e.focusPoint()); cam.dDist = clamp(dist, cam.minD, cam.maxD); cam.pitch = 0.85;
    Act.ptr.has = false; Act.ptr.down = false; bindPointer();
  }
  function begin(kind, arg, task, e) {
    Act.cur = Object.assign({ kind, arg, e, props: [], prog: 0, t: 0, done: false }, task);
    if (e) { e.ai.mode = 'idle'; e.ai.t = 3; if (e.plan === 'bird') e.pos.y = 0; }
    setHud(task.title, task.hint, 0);
    return true;
  }
  Act.addProp = function (o) { scene().add(o); Act.cur.props.push(o); return o; };
  function teardown() {
    const c = Act.cur; if (!c) return;
    if (c.cleanup) { try { c.cleanup(); } catch (x) { /* */ } }
    c.props.forEach((o) => { scene().remove(o); HP.disposeObj(o); });
    if (c.e) { c.e.script = null; c.e.ai.mode = 'idle'; c.e.ai.t = 2; }
    HP.gfx.lock = false; if (hud) hud.hidden = true;
    const sh = document.getElementById('sleepshade'); if (sh) sh.style.opacity = 0;
    if (c.freeCamWas != null) HP.ui.freeCam = c.freeCamWas;
    Act.cur = null;
  }
  Act.cancel = function () { if (!Act.cur) return; teardown(); say('Cancelled.'); };
  Act.skip = function () { if (Act.cur) Act.finish(true); };
  Act.finish = function (skipped) {
    const c = Act.cur; if (!c || c.done) return; c.done = true;
    const { kind, arg, e } = c, fin = c.finish;
    teardown();
    Act._pass = true;
    try {
      if (fin) fin(skipped); else if (kind === 'vettest') orig.runTest(arg); else orig.action(kind, arg);
    } finally { Act._pass = false; }
    if (e && (kind === 'feed' || kind === 'water') && e.act) { e.act = null; e.removeDish && e.removeDish(); }
  };

  /* entry from the game ---------------------------------------------------- */
  Act.start = function (kind, arg) {
    if (!Act.enabled || Act.bulk || Act.cur || !HP.gfx.canvas) return false;
    const S = HP.game.S, p = HP.game.selected(); if (!S || !p) return false;
    const e = HP.game.ents.get(p.id); if (!e || !e.obj || HP.vet.active) return false;
    if (p.sleeping && kind !== 'sleep') return false;
    if (kind === 'sleep' && p.sleeping) return false;
    if (e.plan === 'bat' || p.ghost && kind !== 'med') return false;
    if (e.plan === 'fish' && !['feed', 'water', 'play', 'groom'].includes(kind)) return false;
    if (['feed', 'play', 'groom', 'med'].includes(kind) && arg && !HP.game.count(arg)) return false;
    const mk = MAKERS[kind]; if (!mk) return false;
    HP.ui.closeModal && HP.ui.closeModal();
    const task = mk(p, e, arg, kind); if (!task) return false;
    return begin(kind, arg, task, e);
  };

  /* ================= makers ================= */
  const MAKERS = {};

  /* ---- bowl feeding / drinking ---- */
  function bowlMaker(p, e, arg, kind) {
    const water = kind === 'water', v = e.v, S = HP.game.S;
    const fish = e.plan === 'fish';
    const prey = ['snake', 'spider', 'scorpion'].includes(e.plan) && !water;
    const size = clamp(v.sizeM * 0.35, 0.12, 0.5), reach = reachOf(e);
    const dir = dirToCam(e.pos), tank = HP.world.tank;
    const col = water ? 0x3b7bd8 : (arg && String(arg).startsWith('meal:') ? 0x8a4a22 : 0x5a2a1a);
    const heldIcon = water ? '🫗' : iconOf(arg, '🍖');
    let bp = null, bowl = null, fill = null, ptrHit = null;
    const held = emoji(heldIcon, clamp(0.45 + e.length * 0.25, 0.45, 0.9));
    let pitcher = null;
    setup(e, fish ? 4.5 : clamp(e.length * 3 + 2.2, 2.2, 9));
    if (fish) { const T = tank; HP.gfx.cam.dTarget.copy(T.center); }
    const T = {
      kind, title: fish ? (water ? '💧 Pour conditioner into the tank' : '🍽️ Sprinkle food into the tank') : prey ? '🍽️ Drop the food near your pet' : water ? '💧 Fill the water bowl' : '🍽️ Fill the food bowl',
      hint: fish ? 'Move over the water, then press and hold to pour.' : prey ? 'Click on the ground near your pet to drop the food.' : 'Move the ' + (water ? 'pitcher' : 'food') + ' over the bowl, then press and hold to pour.',
      stage: 'pour', eatT: 0, dropped: false,
      update(dt, t) {
        const P = Act.ptr;
        if (fish) {
          const topY = tank.center.y + tank.half.y;
          const hit = P.has ? planeHit(P.x, P.y, topY + 0.35) : null;
          const hx = hit ? clamp(hit.x, tank.center.x - tank.half.x, tank.center.x + tank.half.x) : tank.center.x, hz = hit ? clamp(hit.z, tank.center.z - tank.half.z, tank.center.z + tank.half.z) : tank.center.z;
          held.position.lerp(v3(hx, topY + 0.35, hz), Math.min(1, dt * 10));
          if (this.stage === 'pour') {
            if (P.down && hit) {
              this.prog += dt / 1.8;
              if (Math.random() < dt * 40) part(v3(held.position.x + (Math.random() - 0.5) * 0.1, topY, held.position.z + (Math.random() - 0.5) * 0.1), v3(0, -0.3, 0), water ? 0x6fb0ff : 0xd0a050, 0.012, 1.2, 0.4, { pass: true });
              e.script = { t3: v3(held.position.x, topY - 0.1, held.position.z), w: { eat: 1 } };
            } else e.script = null;
            if (this.prog >= 1) { this.stage = 'eat'; this.eatT = 0; HP.audio && HP.audio.noise(0.3, 900, 0.5, 0.08); }
          } else { this.eatT += dt; e.script = { t3: v3(held.position.x, topY - 0.06, held.position.z), w: { eat: 1 } }; held.visible = false; if (this.eatT > 1.8) Act.finish(); }
          return;
        }
        if (!bp) {
          const q = yardClamp(e.pos.x + dir.x * (reach + 0.9 + size), e.pos.z + dir.z * (reach + 0.9 + size));
          bp = v3(q.x, gAt(q.x, q.z), q.z);
          if (!prey) {
            const g = new THREE.Group();
            const b = new THREE.Mesh(new THREE.CylinderGeometry(size, size * 0.75, size * 0.4, 22, 1, true), std(0x3a3438, 0.3, 0.7, { side: THREE.DoubleSide })); b.position.y = size * 0.2; g.add(b);
            const base = new THREE.Mesh(new THREE.CircleGeometry(size * 0.75, 20), std(0x201c20, 0.5, 0.4)); base.rotation.x = -PI / 2; base.position.y = 0.01; g.add(base);
            fill = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.92, size * 0.78, size * 0.34, 20), std(col, water ? 0.1 : 0.9, water ? 0.2 : 0, water ? { transparent: true, opacity: 0.85 } : {}));
            fill.position.y = size * 0.17; fill.scale.y = 0.001; g.add(fill);
            g.position.copy(bp); bowl = Act.addProp(g);
          }
          Act.addProp(held);
          if (water) { pitcher = new THREE.Group(); const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.3, 14), std(0x6a6a74, 0.3, 0.8)); pitcher.add(pb); const sp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 8), std(0x6a6a74, 0.3, 0.8)); sp.position.set(0.12, 0.1, 0); sp.rotation.z = -1.2; pitcher.add(sp); Act.addProp(pitcher); held.visible = false; }
        }
        const hh = 0.6 + e.height * 0.5;
        const hit = P.has ? planeHit(P.x, P.y, hh) : null;
        const tp = hit ? v3(hit.x, hh, hit.z) : v3(bp.x, hh + 0.3, bp.z);
        held.position.lerp(tp, Math.min(1, dt * 12));
        if (pitcher) { pitcher.position.copy(held.position); }
        if (this.stage === 'pour') {
          const near = hit && Math.hypot(hit.x - bp.x, hit.z - bp.z) < (prey ? 2.6 : size * 2.4 + 0.3);
          if (prey) {
            if (!this.dropped && near && P.down) { this.dropped = true; this.dp = v3(hit.x, 0, hit.z); this.dv = 0; this.prog = 0.5; HP.audio && HP.audio.noise(0.15, 700, 1, 0.1); }
            if (this.dropped) {
              this.dv += 9 * dt; held.position.y -= this.dv * dt; held.position.x = this.dp.x; held.position.z = this.dp.z;
              const gy = gAt(this.dp.x, this.dp.z) + 0.12; if (held.position.y <= gy) { held.position.y = gy; this.prog = 1; burst(v3(this.dp.x, gy, this.dp.z), 0x8a6a40, 6, 1.2); }
            }
          } else if (near && P.down) {
            this.prog += dt / 1.5;
            if (pitcher) pitcher.rotation.z = -0.9; else held.position.y += Math.sin(t * 20) * 0.01;
            if (Math.random() < dt * 45) part(v3(held.position.x, held.position.y - 0.05, held.position.z), v3((Math.random() - 0.5) * 0.2, -0.5, (Math.random() - 0.5) * 0.2), water ? 0x7fbaff : 0x8a4a22, water ? 0.014 : 0.02, 0.9, 6);
            if (fill) fill.scale.y = Math.max(0.001, this.prog);
            if (Math.random() < dt * 8) HP.audio && HP.audio.noise(0.08, water ? 1200 : 2400, 1, 0.04);
          } else if (pitcher) pitcher.rotation.z *= 0.9;
          if (this.prog >= 1) {
            this.stage = 'walk'; held.visible = false; if (pitcher) pitcher.visible = false;
            const ep = prey ? v3(held.position.x, 0, held.position.z) : bp;
            const dx = ep.x - e.pos.x, dz = ep.z - e.pos.z, d = Math.hypot(dx, dz) || 1;
            e.script = { target: v3(ep.x - dx / d * (prey ? e.length * 0.5 : reach), 0, ep.z - dz / d * (prey ? e.length * 0.5 : reach)), stop: 0.07, face: ep, speed: prey ? 1.6 : 1, w: { eat: 1 } };
            this.ep = ep; setHud(this.title, 'Watch ' + p.name + ' ' + (water ? 'drink…' : 'dig in…'), 0.5);
          } else setHud(this.title, this.hint, this.prog);
        } else if (this.stage === 'walk') {
          if (e.script && e.script.arrived) { this.stage = 'eat'; this.eatT = 0; if (prey) e.lunge = 0.25; }
          if (e.script) e.script.w = { eat: 0 };
        } else {
          this.eatT += dt; if (e.script) e.script.w = { eat: 1 };
          const k = this.eatT / (water ? 2.6 : 3.4);
          if (fill) fill.scale.y = Math.max(0.001, 1 - k);
          if (prey) { held.scale.setScalar(Math.max(0.05, 0.4 * (1 - k))); }
          if (Math.random() < dt * 5) { if (water) { HP.audio && HP.audio.noise(0.06, 1500, 2, 0.05); } else HP.audio && HP.audio.chew(); }
          if (Math.random() < dt * 6 && !water) part(v3(this.ep.x, 0.05, this.ep.z), v3((Math.random() - 0.5) * 0.4, 0.8, (Math.random() - 0.5) * 0.4), 0x7a4a2a, 0.012, 0.6, 7);
          setHud(this.title, p.name + (water ? ' is drinking…' : ' is eating…'), 0.5 + clamp(k, 0, 1) * 0.5);
          if (k >= 1) Act.finish();
        }
      }
    };
    if (fish) Act.addProp = Act.addProp;
    return T;
  }
  MAKERS.feed = bowlMaker; MAKERS.water = bowlMaker;

  /* ---- stroking, grooming, tools on the body ---- */
  function handMesh(scale, glove) {
    const g = new THREE.Group(), m = std(glove ? 0x1a1418 : 0xcdbba8, 0.8);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), m); palm.scale.set(1, 0.45, 1.2); g.add(palm);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.07, 6), m); f.rotation.x = PI / 2; f.position.set(-0.04 + i * 0.027, 0, 0.1); g.add(f); }
    const th = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.06, 6), m); th.rotation.set(PI / 2, 0, 0.9); th.position.set(0.07, 0, 0.04); g.add(th);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.16, 10), std(0x120a10, 0.9)); cuff.rotation.x = PI / 2; cuff.position.z = -0.12; g.add(cuff);
    g.scale.setScalar(scale); return g;
  }
  function scrubMaker(p, e, arg, kind) {
    const isPet = kind === 'pet', fish = e.plan === 'fish', v = e.v;
    const tank = HP.world.tank;
    const itemIcon = isPet ? null : iconOf(arg, '🪮');
    const toolScale = clamp(0.5 + e.length * 0.5, 0.5, 1.2);
    const tool = isPet ? handMesh(clamp(0.5 + e.length * 0.5, 0.45, 1.3), false) : emoji(itemIcon, toolScale);
    const aggressive = v.aggr > 0.35 && p.s.bond < 30 && isPet;
    const bubbles = arg === 'shampoo' || arg === 'cleaner' || arg === 'conditioner';
    setup(e, fish ? 4.5 : clamp(e.length * 3 + 1.8, 1.8, 9));
    if (fish) HP.gfx.cam.dTarget.copy(tank.center);
    let last = null, warned = false, hearts = 0, voiceT = 0;
    const T = {
      kind, title: isPet ? '🖐️ Stroke ' + p.name : kind === 'groom' ? '🧼 Groom ' + p.name : '🧽 Care for ' + p.name,
      hint: isPet ? 'Press and drag your hand slowly over the pet.' : 'Press and drag over the pet to scrub.',
      update(dt, t) {
        if (!this.added) { Act.addProp(tool); this.added = true; if (!fish) e.script = { target: null, face: HP.gfx.camera.position, w: { sit: isPet ? 0.3 : 0.5, happy: 0.4 } }; }
        const P = Act.ptr;
        let zone, plane;
        if (fish) { zone = tank.center.clone(); plane = tank.center.y; } else { const b = bodyPos(e); zone = b; plane = Math.max(0.1, e.obj.position.y + e.height * (isPet ? 0.95 : 1.0)) + 0.05; }
        const hit = P.has ? planeHit(P.x, P.y, plane) : null;
        const tp = hit ? hit : v3(zone.x, plane, zone.z);
        if (fish) { tp.x = clamp(tp.x, tank.center.x - tank.half.x, tank.center.x + tank.half.x); tp.z = clamp(tp.z, tank.center.z - tank.half.z, tank.center.z + tank.half.z); }
        const prev = tool.position.clone();
        tool.position.lerp(tp, Math.min(1, dt * 14));
        if (isPet) { tool.rotation.y = Math.atan2(zone.x - tool.position.x, zone.z - tool.position.z) * 0.6 + Math.sin(t * 9) * 0.12; tool.position.y = plane + 0.02; }
        else { tool.position.y = plane + 0.12 + Math.sin(t * 14) * 0.02; }
        const R = fish ? Math.max(tank.half.x, 0.4) * 0.95 : Math.max(0.18, e.length * 0.62);
        const dist = Math.hypot(tool.position.x - zone.x, tool.position.z - zone.z);
        const inZone = dist < R, moved = Math.hypot(tool.position.x - prev.x, tool.position.z - prev.z);
        if (inZone && P.down) {
          const gain = moved / Math.max(0.45, e.length * (isPet ? 3.2 : 4.2));
          this.prog = Math.min(1, this.prog + gain);
          if (e.script) { e.script.w = { sit: isPet ? 0.3 : 0.5, happy: 1, aggro: aggressive ? clamp(this.prog * 0.9, 0, 0.8) : 0 }; }
          hearts -= moved; voiceT -= dt;
          if (isPet && hearts < 0) { hearts = 0.35; icon('🖤', v3(tool.position.x, plane + 0.2, tool.position.z), v3((Math.random() - 0.5) * 0.2, 0.5, 0), 1.2, 0.2); }
          if (!isPet && Math.random() < moved * 60) {
            if (bubbles || kind === 'groom') part(v3(tool.position.x + (Math.random() - 0.5) * 0.2, plane + 0.05, tool.position.z + (Math.random() - 0.5) * 0.2), v3((Math.random() - 0.5) * 0.15, 0.4, (Math.random() - 0.5) * 0.15), bubbles ? 0xe8f4ff : 0xc9a96e, bubbles ? 0.03 : 0.012, 1.3, -0.6, { pass: true });
            if (this.prog > 0.3 && Math.random() < 0.4) part(v3(tool.position.x, plane - 0.05, tool.position.z), v3((Math.random() - 0.5) * 0.6, 0.5, (Math.random() - 0.5) * 0.6), 0x4a3a2a, 0.012, 0.8, 6);
          }
          if (voiceT < 0) { voiceT = isPet ? 1.4 : 2.2; if (HP.audio) { if (isPet) HP.audio.voice(p.sp === 'cat' ? 'purr' : HP.SPECIES[p.sp].voice, HP.X.pitch(p)); else HP.audio.noise(0.2, 2600, 1, 0.05); } }
          if (aggressive && this.prog > 0.45 && !warned) { warned = true; HP.audio && HP.audio.voice(['snake', 'possum', 'tarantula', 'cat'].includes(p.sp) ? 'hiss' : 'growl'); say(p.name + ' is warning you…', 'bad'); }
        } else if (e.script) e.script.w = { sit: isPet ? 0.3 : 0.5, happy: 0.3 };
        setHud(this.title, inZone ? (P.down ? 'Keep going…' : 'Press and drag.') : 'Move over ' + p.name + '.', this.prog);
        if (this.prog >= 1) Act.finish();
      }
    };
    return T;
  }
  MAKERS.pet = scrubMaker; MAKERS.groom = scrubMaker;

  /* ---- play: drag a toy and watch it chase ---- */
  function playMaker(p, e, arg, kind) {
    const fish = e.plan === 'fish', tank = HP.world.tank, walk = kind === 'walk';
    const ic = walk ? '🏮' : iconOf(arg, arg === 'laser' ? '🔴' : '🎾');
    const sz = clamp(0.35 + e.length * 0.3, 0.35, 0.8);
    const toy = emoji(ic, sz), shadow = new THREE.Mesh(new THREE.CircleGeometry(0.12, 14), basic(0x000000, { transparent: true, opacity: 0.35 }));
    shadow.rotation.x = -PI / 2;
    const leash = walk ? new THREE.Line(new THREE.BufferGeometry().setFromPoints([v3(0, 0, 0), v3(0, 0, 1)]), new THREE.LineBasicMaterial({ color: 0xcaa860 })) : null;
    const light = walk ? new THREE.PointLight(0xffa040, 1.4, 7) : null;
    setup(e, fish ? 4.5 : clamp(e.length * 3 + 3, 3, 11));
    if (fish) HP.gfx.cam.dTarget.copy(tank.center);
    const target = walk ? 14 : 4;
    let travel = 0, cd = 0, rearm = 99, pounceT = 0, lastP = null;
    const T = {
      kind, title: walk ? '🏮 Lead ' + p.name + ' on a night walk' : '🎾 Play with ' + p.name,
      hint: walk ? 'Move the lantern around the yard. ' + p.name + ' follows.' : 'Drag the toy around. Let ' + p.name + ' catch it ' + target + ' times.',
      catches: 0, tt: 0,
      update(dt, t) {
        if (!this.added) { Act.addProp(toy); if (!fish) Act.addProp(shadow); if (leash) Act.addProp(leash); if (light) Act.addProp(light); this.added = true; }
        this.tt += dt;
        const P = Act.ptr, hh = fish ? tank.center.y : 0.3 + (walk ? 0.8 : 0);
        const hit = P.has ? planeHit(P.x, P.y, hh) : null;
        let tp = hit || v3(e.pos.x + 1.2, hh, e.pos.z + 0.6);
        if (fish) tp = v3(clamp(tp.x, tank.center.x - tank.half.x, tank.center.x + tank.half.x), clamp(tp.y, tank.center.y - tank.half.y * 0.8, tank.center.y + tank.half.y * 0.8), clamp(tp.z, tank.center.z - tank.half.z, tank.center.z + tank.half.z));
        else { const q = yardClamp(tp.x, tp.z); tp.x = q.x; tp.z = q.z; }
        const prev = toy.position.clone(); toy.position.lerp(tp, Math.min(1, dt * 8));
        const mv = Math.hypot(toy.position.x - prev.x, toy.position.z - prev.z);
        if (!walk && !fish) toy.position.y = gAt(toy.position.x, toy.position.z) + 0.25 + Math.abs(Math.sin(t * 6)) * 0.05 * Math.min(1, mv * 40);
        shadow.position.set(toy.position.x, gAt(toy.position.x, toy.position.z) + 0.02, toy.position.z);
        if (walk) { travel += mv; toy.position.y = gAt(toy.position.x, toy.position.z) + 1.1 + Math.sin(t * 3) * 0.04; if (light) light.position.copy(toy.position); }
        if (fish) { e.script = { t3: toy.position.clone(), w: { play: 1 } }; rearm += mv; cd -= dt;
          const d = Math.hypot(e.obj.position.x - toy.position.x, e.obj.position.y - toy.position.y, e.obj.position.z - toy.position.z);
          if (d < 0.18 && cd <= 0 && rearm > 0.5) { cd = 1; rearm = 0; this.catches++; burst(toy.position, 0xffffff, 8, 0.6); HP.audio && HP.audio.voice('bubble'); }
          this.prog = this.catches / target;
        } else if (walk) {
          const sp = clamp(Math.hypot(e.pos.x - toy.position.x, e.pos.z - toy.position.z) / 2, 0.8, 2);
          e.script = { target: v3(toy.position.x, 0, toy.position.z), stop: 1.0, speed: sp, face: toy.position, w: { happy: 0.8 } };
          if (leash) { leash.geometry.setFromPoints([v3(toy.position.x, toy.position.y - 0.2, toy.position.z), headPos(e)]); }
          this.prog = clamp(travel / target, 0, 1);
          if (Math.random() < dt * 3) { const fp = HP.world.groundAt ? 0 : 0; part(v3(toy.position.x + (Math.random() - 0.5) * 0.3, 1.0, toy.position.z + (Math.random() - 0.5) * 0.3), v3(0, 0.2, 0), 0xffb060, 0.01, 1.2, -0.2, { pass: true }); }
        } else {
          rearm += mv; cd -= dt; pounceT -= dt;
          const d = Math.hypot(e.pos.x - toy.position.x, e.pos.z - toy.position.z), catchR = Math.max(0.18, e.length * 0.7);
          const pw = pounceT > 0 ? { play: 1, happy: 1 } : { happy: 0.6 };
          e.script = { target: v3(toy.position.x, 0, toy.position.z), stop: Math.max(0.12, e.length * 0.35), speed: clamp(d / 1.2 + 0.7, 0.8, 2.1), face: toy.position, w: pw, wMove: false };
          if (d < catchR && cd <= 0 && rearm > 1.0) { cd = 0.9; rearm = 0; pounceT = 0.7; this.catches++; burst(v3(toy.position.x, 0.3, toy.position.z), 0xffe080, 12, 1.4); HP.audio && HP.audio.voice(HP.SPECIES[p.sp].voice, HP.X.pitch(p)); icon('✨', v3(toy.position.x, 0.5, toy.position.z), v3(0, 0.8, 0), 0.9, 0.25); }
          this.prog = this.catches / target;
        }
        setHud(this.title, walk ? this.hint : this.hint, this.prog);
        if (this.prog >= 1 || this.tt > (walk ? 40 : 32)) Act.finish();
      }
    };
    return T;
  }
  
  /* ---- laser pointer: a dot of light the pet chases; always ends with a real treat ---- */
  function laserMaker(p, e, arg) {
    const L = HP.ITEMS[arg], col = new THREE.Color(L.color || '#ff2a2a'), pat = L.pattern || 'dot', twin = pat === 'twin';
    const mkDot = () => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: (HP.tex && HP.tex.glow ? HP.tex.glow() : emojiTex('🔴')), color: col, blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false })); sp.scale.setScalar(0.34); sp.renderOrder = 22; return sp; };
    const dots = [mkDot()]; if (twin) dots.push(mkDot());
    const beam = new THREE.Line(new THREE.BufferGeometry().setFromPoints([v3(0, 0, 0), v3(0, 0, 1)]), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.45 }));
    const treat = emoji('🍖', 0.35); treat.visible = false;
    setup(e, clamp(e.length * 3 + 3, 3.2, 11));
    let tm = 0, hop = 0, hopP = null, hide = 0, cd = 0, still = 0, pounceT = 0, last = null, c = v3(e.pos.x + 1.2, 0, e.pos.z + 0.8), pos = c.clone(), cats = 0;
    const need = 5;
    return {
      kind: 'play', arg, title: '🔴 ' + L.name, hint: 'Drag the light along the ground. Hold it still so ' + p.name + ' can pounce. Never aim at eyes in real life!', stage: 'chase', tt: 0,
      update(dt, t) {
        if (!this.added) { dots.forEach((d) => Act.addProp(d)); Act.addProp(beam); Act.addProp(treat); this.added = true; }
        this.tt += dt; tm += dt; const P = Act.ptr, gy = (q) => gAt(q.x, q.z) + 0.03;
        if (this.stage === 'chase') {
          const hit = P.has ? planeHit(P.x, P.y, 0.05) : null;
          if (hit) { const q = yardClamp(hit.x, hit.z); c.x += (q.x - c.x) * Math.min(1, dt * 9); c.z += (q.z - c.z) * Math.min(1, dt * 9); }
          let ox = 0, oz = 0;
          if (pat === 'spiral') { const r = 0.5 + 0.4 * Math.sin(tm * 0.8), a = tm * 3.2; ox = Math.cos(a) * r; oz = Math.sin(a) * r; }
          else if (pat === 'eight') { ox = Math.sin(tm * 2.2) * 0.9; oz = Math.sin(tm * 4.4) * 0.45; }
          else if (pat === 'wiggle') { ox = Math.sin(tm * 9) * 0.18; oz = Math.cos(tm * 7) * 0.18; }
          else if (pat === 'twin') { ox = Math.sin(tm * 2.5) * 0.7; oz = Math.cos(tm * 2.5) * 0.7; }
          else if (pat === 'star') { const k = (tm * 0.9) % 5, a = Math.floor(k) * 1.2566 * 2, f = k - Math.floor(k); const a1 = a, a2 = a + 2.513; ox = (Math.sin(a1) * (1 - f) + Math.sin(a2) * f) * 0.9; oz = (Math.cos(a1) * (1 - f) + Math.cos(a2) * f) * 0.9; }
          else if (pat === 'skitter') { hop -= dt; if (hop <= 0) { hop = 0.35 + Math.random() * 0.8; hopP = v3((Math.random() - 0.5) * 1.8, 0, (Math.random() - 0.5) * 1.8); } if (hopP) { ox = hopP.x; oz = hopP.z; } }
          pos.x += (c.x + ox - pos.x) * Math.min(1, dt * (pat === 'skitter' ? 18 : 12)); pos.z += (c.z + oz - pos.z) * Math.min(1, dt * (pat === 'skitter' ? 18 : 12));
          const q = yardClamp(pos.x, pos.z); pos.x = q.x; pos.z = q.z;
          const mv = last ? Math.hypot(pos.x - last.x, pos.z - last.z) / Math.max(dt, 1e-3) : 1; last = v3(pos.x, 0, pos.z); still = mv < 0.25 ? still + dt : 0;
          hide -= dt; cd -= dt; pounceT -= dt;
          dots[0].position.set(pos.x, gy(pos) + 0.02, pos.z); dots[0].visible = hide <= 0; dots[0].material.opacity = 0.75 + 0.25 * Math.sin(tm * 40);
          if (twin) { dots[1].position.set(2 * c.x - pos.x, gy(pos) + 0.02, 2 * c.z - pos.z); dots[1].visible = dots[0].visible; }
          const cp = HP.gfx.camera.position, pen = v3(cp.x + (pos.x - cp.x) * 0.12, cp.y - 0.45, cp.z + (pos.z - cp.z) * 0.12);
          beam.geometry.setFromPoints([pen, dots[0].position]); beam.visible = dots[0].visible;
          const d = Math.hypot(e.pos.x - pos.x, e.pos.z - pos.z), catchR = Math.max(0.2, e.length * 0.75);
          const fr = AT_playful(p);
          e.script = { target: v3(pos.x, 0, pos.z), stop: Math.max(0.1, e.length * 0.3), speed: clamp(d / 0.7 + 0.9, 1.0, 3.0) * fr, face: dots[0].position, w: pounceT > 0 ? { play: 1, happy: 1 } : { happy: 0.5 }, wMove: false };
          if (d < catchR && still > 0.35 && cd <= 0 && hide <= 0) {
            cd = 1.2; pounceT = 0.7; cats++; hide = 0.5; still = 0; burst(v3(pos.x, 0.2, pos.z), parseInt((L.color || '#ff2a2a').slice(1), 16), 10, 1.2); icon('💥', v3(pos.x, 0.45, pos.z), v3(0, 0.7, 0), 0.7, 0.22);
            HP.audio && HP.audio.voice(HP.SPECIES[p.sp].voice, HP.X.pitch ? HP.X.pitch(p) : 1); c.x += (Math.random() - 0.5) * 1.6; c.z += (Math.random() - 0.5) * 1.6;
          }
          this.prog = clamp(cats / need, 0, 1);
          setHud(this.title, cats >= need ? 'Great — time for a treat!' : this.hint, this.prog * 0.8);
          if (cats >= need || this.tt > 30) { this.stage = 'reward'; this.rt = 0; dots.forEach((d2) => { d2.visible = false; }); beam.visible = false; const f = v3(Math.sin(e.heading), 0, Math.cos(e.heading)); treat.position.set(e.pos.x + f.x * e.length * 0.7, gAt(e.pos.x, e.pos.z) + 0.2, e.pos.z + f.z * e.length * 0.7); treat.visible = true; e.script = { target: null, face: treat.position, w: { sit: 0.5 } }; setHud('🍖 A real treat', 'A laser dot can’t be caught, so cats need a prize at the end.', 0.9); }
        } else {
          this.rt += dt; e.script = { target: null, face: treat.position, w: { eat: this.rt > 0.5 ? 1 : 0, sit: 0.5 } }; if (this.rt > 0.6 && Math.random() < dt * 5) HP.audio && HP.audio.chew();
          treat.scale.setScalar(Math.max(0.05, 0.35 * (1 - (this.rt - 0.6) / 1.8))); if (this.rt > 2.4) Act.finish();
        }
      }
    };
  }
  const AT_playful = (p) => (HP.AT ? clamp(1 + 0.3 * HP.AT.d(p, 'playfulness') + 0.15 * HP.AT.d(p, 'energy'), 0.7, 1.5) : 1);
  MAKERS.play = (p, e, arg, kind) => (HP.ITEMS[arg] && HP.ITEMS[arg].laser && e.plan !== 'fish' && e.plan !== 'bird' ? laserMaker(p, e, arg) : playMaker(p, e, arg, kind));
  MAKERS.walk = playMaker;


  /* ---- medicine: hold it to the mouth ---- */
  MAKERS.med = function (p, e, arg) {
    const ic = iconOf(arg, '💊'), tool = emoji(ic, clamp(0.4 + e.length * 0.25, 0.4, 0.8));
    setup(e, clamp(e.length * 2.4 + 1.4, 1.4, 8));
    return {
      kind: 'med', title: '💊 Give ' + (HP.ITEMS[arg] ? HP.ITEMS[arg].name : 'medicine') + ' to ' + p.name, hint: 'Move it to the mouth and hold.', swallowed: 0,
      update(dt, t) {
        if (!this.added) { Act.addProp(tool); this.added = true; if (!p.ghost) e.script = { target: null, face: HP.gfx.camera.position, w: { sit: 0.5 } }; }
        const P = Act.ptr, hp = headPos(e), R = Math.max(0.12, e.length * 0.28);
        const hit = P.has ? planeHit(P.x, P.y, hp.y) : null;
        tool.position.lerp(hit ? v3(hit.x, hp.y + 0.05, hit.z) : v3(hp.x + 0.4, hp.y + 0.3, hp.z), Math.min(1, dt * 12));
        const near = Math.hypot(tool.position.x - hp.x, tool.position.z - hp.z) < R;
        if (near && P.down) {
          this.prog = Math.min(1, this.prog + dt / 1.2); e.anim.vocal = 0.8;
          if (this.prog > 0.75 && !this.swallowed) { this.swallowed = 1; tool.visible = false; burst(hp, p.ghost ? 0x7fe3ff : 0x7dff9a, 14, 1.2); HP.audio && HP.audio.noise(0.2, 400, 1, 0.1); icon('💚', v3(hp.x, hp.y + 0.2, hp.z), v3(0, 0.6, 0), 1, 0.25); }
        } else if (!this.swallowed) this.prog = Math.max(0, this.prog - dt * 0.3);
        if (this.swallowed) { this.tfin = (this.tfin || 0) + dt; if (this.tfin > 0.7) Act.finish(); }
        setHud(this.title, near ? 'Hold…' : 'Move it to the mouth, then press and hold.', this.prog);
      }
    };
  };

  /* ---- tuck in for the night ---- */
  MAKERS.sleep = function (p, e) {
    const S = HP.game.S, myBed = HP.v15 && HP.v15.bedTarget ? HP.v15.bedTarget(e) : null, bed = myBed || (S.inv && S.inv.coffinbed && e.plan === 'quad' && e.v.sizeM < 1.3 ? HP.world.bedPos : null);
    const sc = clamp(e.length * 1.3, 0.5, 2.2), blanket = new THREE.Mesh(new THREE.BoxGeometry(sc, 0.04, sc * 0.7), std(0x4a1018, 0.95));
    setup(e, clamp(e.length * 3 + 2, 2.2, 9)); if (bed) HP.gfx.cam.dTarget.set(bed.x, 0.4, bed.z);
    return {
      kind: 'sleep', title: '🌙 Tuck ' + p.name + ' in', hint: bed ? p.name + ' is walking to its bed…' : 'Drag the blanket over ' + p.name + ' and hold.', stage: 'go', zt: 0,
      update(dt, t) {
        if (!this.added) { Act.addProp(blanket); this.added = true; e.script = { target: bed ? bed.clone() : null, stop: 0.3, face: null, w: { lie: 1 } }; }
        const P = Act.ptr, tx = e.obj.position.x, tz = e.obj.position.z, hy = Math.max(0.15, e.height * 0.8);
        if (this.stage === 'go') {
          blanket.position.lerp(v3(tx + 0.7, hy + 0.4, tz), Math.min(1, dt * 6));
          if (e.script.arrived) { this.stage = 'tuck'; e.script.w = { lie: 1, sit: 0 }; setHud(this.title, 'Drag the blanket over ' + p.name + ' and hold.', 0); }
          return;
        }
        if (this.stage === 'tuck') {
          const hit = P.has ? planeHit(P.x, P.y, hy + 0.3) : null;
          blanket.position.lerp(hit ? hit : v3(tx + 0.7, hy + 0.4, tz), Math.min(1, dt * 10));
          const near = Math.hypot(blanket.position.x - tx, blanket.position.z - tz) < Math.max(0.3, e.length * 0.5);
          if (near && P.down) { this.prog = Math.min(1, this.prog + dt / 1.4); blanket.position.y = hy + 0.3 - this.prog * 0.25; }
          else this.prog = Math.max(0, this.prog - dt * 0.4);
          if (this.prog >= 1) { this.stage = 'zzz'; this.zt = 0; const sh = document.getElementById('sleepshade'); if (sh) sh.style.opacity = 0.55; }
          setHud(this.title, near ? 'Hold to tuck in…' : 'Drag the blanket over ' + p.name + '.', this.prog);
          return;
        }
        this.zt += dt; blanket.position.lerp(v3(tx, hy * 0.55, tz), Math.min(1, dt * 4)); e.script.w = { lie: 1, sleep: 1 };
        if (Math.random() < dt * 1.6) icon('💤', v3(tx + (Math.random() - 0.5) * 0.3, hy + 0.5, tz), v3(0.1, 0.35, 0), 2.2, 0.28);
        setHud(this.title, 'Sleep tight, ' + p.name + '…', 1);
        if (this.zt > 2.4) Act.finish();
      }
    };
  };

  /* ---- tricks: lure with a treat ---- */
  MAKERS.trick = function (p, e, arg) {
    const T0 = HP.TRICKS.find((t) => t.id === arg); if (!T0) return null;
    if (p.s.bond < T0.bond) return null; // let the normal path explain
    const treat = emoji('🍖', 0.4);
    setup(e, clamp(e.length * 3 + 1.6, 1.8, 9));
    return {
      kind: 'trick', title: '🎪 Teach ' + p.name + ' “' + T0.name + '”', hint: 'Hold the treat just above its head.',
      update(dt, t) {
        if (!this.added) { Act.addProp(treat); this.added = true; }
        const P = Act.ptr, hy = e.height * 1.05 + 0.15, hit = P.has ? planeHit(P.x, P.y, hy) : null;
        treat.position.lerp(hit ? hit : v3(e.obj.position.x + 0.5, hy, e.obj.position.z + 0.2), Math.min(1, dt * 10));
        e.script = { target: null, face: treat.position, w: { sit: 0.7 } };
        const near = Math.hypot(treat.position.x - e.obj.position.x, treat.position.z - e.obj.position.z) < Math.max(0.3, e.length * 0.6);
        if (near) this.prog = Math.min(1, this.prog + dt / 1.1); else this.prog = Math.max(0, this.prog - dt * 0.5);
        if (near && Math.random() < dt * 8) icon('⭐', v3(treat.position.x, treat.position.y, treat.position.z), v3((Math.random() - 0.5) * 0.4, 0.5, 0), 0.9, 0.15);
        setHud(this.title, near ? 'Good… hold it…' : this.hint, this.prog);
        if (this.prog >= 1) Act.finish();
      }
    };
  };

  /* ---- cauldron cooking ---- */
  Act.startCook = function (id) {
    const r = HP.RECIPES.find((x) => x.id === id); if (!r || Act.cur || !HP.gfx.canvas) return false;
    if (!Object.entries(r.ing).every(([k, n]) => HP.game.count(k) >= n)) return false;
    HP.ui.closeModal && HP.ui.closeModal();
    const cam = HP.gfx.cam, c0 = v3(cam.dTarget.x, 0, cam.dTarget.z); const q = yardClamp(c0.x, c0.z); c0.x = q.x; c0.z = q.z; c0.y = gAt(c0.x, c0.z);
    const cauldron = new THREE.Group(), pot = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), std(0x16141a, 0.4, 0.8)); pot.scale.y = 0.8; pot.position.y = 0.5; cauldron.add(pot);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 8, 24), std(0x2a2830, 0.4, 0.8)); rim.rotation.x = PI / 2; rim.position.y = 0.78; cauldron.add(rim);
    const liquid = new THREE.Mesh(new THREE.CircleGeometry(0.44, 24), std(0x2a5a2a, 0.2, 0, { emissive: new THREE.Color(0x103a10), emissiveIntensity: 0.8 })); liquid.rotation.x = -PI / 2; liquid.position.y = 0.74; cauldron.add(liquid);
    for (let i = 0; i < 3; i++) { const lg = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 6), std(0x16141a, 0.5, 0.6)); const a = i / 3 * TAU; lg.position.set(Math.cos(a) * 0.35, 0.12, Math.sin(a) * 0.35); lg.rotation.x = PI; cauldron.add(lg); }
    const fireM = std(0xff6a10, 0.5, 0, { emissive: new THREE.Color(0xff5000), emissiveIntensity: 1.6 }), flames = [];
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 6), fireM); const a = i / 4 * TAU + 0.4; f.position.set(Math.cos(a) * 0.18, 0.1, Math.sin(a) * 0.18); cauldron.add(f); flames.push(f); }
    const fl = new THREE.PointLight(0xff7a30, 1.5, 7); fl.position.y = 0.4; cauldron.add(fl);
    cauldron.position.copy(c0);
    const items = []; Object.entries(r.ing).forEach(([k, n]) => { for (let i = 0; i < n; i++) items.push({ k, spr: emoji(iconOf(k, '🥕'), 0.55), state: 'row', pos: null, vy: 0 }); });
    const dc = dirToCam(c0);
    items.forEach((it, i) => { const a = (i - (items.length - 1) / 2) * 0.5, cx = dc.x, cz = dc.z; const side = v3(-cz, 0, cx); const cx2 = c0.x + cx * 1.6 + side.x * (i - (items.length - 1) / 2) * 0.65, cz2 = c0.z + cz * 1.6 + side.z * (i - (items.length - 1) / 2) * 0.65; it.home = v3(cx2, c0.y + 1.2, cz2); it.spr.position.copy(it.home); });
    const spoon = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 6), std(0x6a4a2a, 0.9)); spoon.visible = false;
    const task = {
      kind: 'cook', arg: id, title: '🍲 Cook ' + r.name, hint: 'Drag each ingredient into the cauldron.', stage: 'add', drag: null, freeCamWas: HP.ui.freeCam,
      steam: 0, ang: null, turns: 0,
      onDown() { if (this.stage !== 'add') return; const P = Act.ptr; let best = null, bd = 70; items.forEach((it, i) => { if (it.state !== 'row') return; const s = toScreen(it.spr.position), d = Math.hypot(s.x - P.x, s.y - P.y); if (d < bd) { bd = d; best = i; } }); this.drag = best; },
      onUp() { if (this.drag == null) return; const it = items[this.drag]; this.drag = null; if (Math.hypot(it.spr.position.x - c0.x, it.spr.position.z - c0.z) < 0.75) { it.state = 'fall'; it.vy = 0; } },
      finish() {
        Object.entries(r.ing).forEach(([k, n]) => { for (let i = 0; i < n; i++) HP.game.useItem(k); });
        HP.game.addItem('meal:' + r.id, 1); HP.events.emit('cooked', { recipe: r.id }); HP.game.save();
        say(`🍲 ${r.name} is ready! Feed it from the Feed menu.`, 'good'); HP.audio && HP.audio.coin(); HP.ui.refresh && HP.ui.refresh();
      },
      update(dt, t) {
        if (!this.added) { Act.addProp(cauldron); items.forEach((it) => Act.addProp(it.spr)); Act.addProp(spoon); this.added = true; HP.ui.freeCam = true; HP.gfx.cam.dTarget.copy(c0).setY(c0.y + 0.6); HP.gfx.cam.dDist = 4.2; HP.gfx.lock = true; HP.gfx.cam.pitch = 0.8; bindPointer(); Act.ptr.has = false; }
        flames.forEach((f, i) => { f.scale.y = 0.8 + Math.sin(t * 9 + i) * 0.3; }); fl.intensity = 1.3 + Math.sin(t * 11) * 0.3;
        const P = Act.ptr;
        if (this.stage === 'add') {
          if (this.drag != null) { const it = items[this.drag], hit = P.has ? planeHit(P.x, P.y, c0.y + 1.2) : null; if (hit) it.spr.position.lerp(hit, Math.min(1, dt * 14)); }
          let left = 0;
          items.forEach((it) => {
            if (it.state === 'row') { left++; if (items[this.drag] !== it) it.spr.position.lerp(it.home, Math.min(1, dt * 6)); }
            else if (it.state === 'fall') { it.vy += 9 * dt; it.spr.position.x += (c0.x - it.spr.position.x) * dt * 6; it.spr.position.z += (c0.z - it.spr.position.z) * dt * 6; it.spr.position.y -= it.vy * dt; if (it.spr.position.y < c0.y + 0.78) { it.state = 'in'; it.spr.visible = false; burst(v3(c0.x, c0.y + 0.8, c0.z), 0x6aff6a, 14, 1.6); HP.audio && HP.audio.noise(0.2, 600, 1, 0.1); liquid.material.color.offsetHSL ? liquid.material.color.offsetHSL(0.07, 0, 0) : 0; } }
          });
          const added = items.filter((i) => i.state === 'in').length;
          this.prog = (added / items.length) * 0.5;
          setHud(this.title, left ? 'Drag each ingredient into the cauldron (' + added + '/' + items.length + ').' : 'Now stir!', this.prog);
          if (added === items.length) { this.stage = 'stir'; spoon.visible = true; this.ang = null; this.turns = 0; }
        } else {
          const hit = P.has ? planeHit(P.x, P.y, c0.y + 0.8) : null;
          let sx = c0.x + 0.2, sz = c0.z;
          if (hit) { const dx = hit.x - c0.x, dz = hit.z - c0.z, d = Math.hypot(dx, dz), m = Math.min(d, 0.38); sx = c0.x + dx / (d || 1) * m; sz = c0.z + dz / (d || 1) * m; if (P.down && d > 0.12) { const a = Math.atan2(dz, dx); if (this.ang != null) { let da = a - this.ang; while (da > PI) da -= TAU; while (da < -PI) da += TAU; this.turns += Math.abs(da) / TAU; } this.ang = a; } else this.ang = null; }
          spoon.position.set(sx, c0.y + 1.0, sz); spoon.rotation.z = (sx - c0.x) * 0.6; spoon.rotation.x = -(sz - c0.z) * 0.6;
          const k = clamp(this.turns / 3, 0, 1); this.prog = 0.5 + k * 0.5;
          if (Math.random() < dt * (4 + k * 14)) part(v3(c0.x + (Math.random() - 0.5) * 0.5, c0.y + 0.85, c0.z + (Math.random() - 0.5) * 0.5), v3(0, 0.6, 0), k > 0.6 ? 0xb8ffb8 : 0xcccccc, 0.03, 1.2, -0.4, { pass: true });
          if (Math.random() < dt * 4 * k) HP.audio && HP.audio.noise(0.15, 500, 2, 0.05);
          setHud(this.title, r.steps[Math.min(r.steps.length - 1, Math.floor(k * r.steps.length))] || 'Stir…', this.prog);
          if (k >= 1) Act.finish();
        }
      }
    };
    return begin('cook', id, task, null);
  };

  /* ---- vet: real instruments ---- */
  function zoneFor(e, id) {
    const b = bodyPos(e), f = { x: Math.sin(e.heading), z: Math.cos(e.heading) }, L = e.length;
    switch (id) {
      case 'temp': case 'fecal': return v3(b.x - f.x * L * 0.4, b.y, b.z - f.z * L * 0.4);
      case 'steth': return v3(b.x + f.x * L * 0.2, b.y, b.z + f.z * L * 0.2);
      case 'oral': case 'otoscope': return headPos(e);
      case 'blood': return v3(b.x + f.x * L * 0.3, b.y - e.height * 0.25, b.z + f.z * L * 0.3);
      default: return b;
    }
  }
  Act.startTest = function (id) {
    const V = HP.vet, c = V.c, e = V.ent; if (!c || !e || !e.obj || c.tests[id] || Act.cur || !Act.enabled || Act.bulk) return false;
    const T = HP.TESTS[id], tool = emoji(T.icon, clamp(0.5 + e.length * 0.4, 0.5, 1.1));
    const cam = HP.gfx.cam; HP.gfx.lock = true; cam.dTarget.copy(bodyPos(e)); cam.dDist = clamp(e.length * 3 + 1.4, 1.6, 6); cam.pitch = 0.75; bindPointer(); Act.ptr.has = false;
    const need = id === 'xray' ? 1.8 : id === 'emf' ? 2.2 : 1.2;
    const msg = { temp: 'Slide the thermometer under the tail.', steth: 'Press the stethoscope to the chest.', oral: 'Check the teeth and fangs.', otoscope: 'Look in the ears.', blood: 'Draw blood from the foreleg.', scrape: 'Scrape a skin sample.', fecal: 'Collect a sample.', exam: 'Examine the patient all over.', xray: 'Hold the X-ray plate over the patient.', ultra: 'Glide the probe over the belly.', emf: 'Sweep the spirit scanner around the patient.' }[id] || 'Use the instrument on the patient.';
    const t = {
      kind: 'vettest', arg: id, title: T.icon + ' ' + T.name, hint: msg,
      update(dt, tm) {
        if (!this.added) { Act.addProp(tool); this.added = true; }
        const P = Act.ptr, z = zoneFor(e, id), hit = P.has ? planeHit(P.x, P.y, z.y + 0.05) : null;
        const prev = tool.position.clone(); tool.position.lerp(hit ? v3(hit.x, z.y + 0.1, hit.z) : v3(z.x + 0.6, z.y + 0.3, z.z), Math.min(1, dt * 12));
        const near = Math.hypot(tool.position.x - z.x, tool.position.z - z.z) < Math.max(0.2, e.length * 0.35), mv = Math.hypot(tool.position.x - prev.x, tool.position.z - prev.z);
        const needMove = id === 'exam' || id === 'emf' || id === 'scrape' || id === 'ultra';
        if (near && P.down && (!needMove || mv > 0.002)) {
          this.prog = Math.min(1, this.prog + dt / need);
          if (id === 'steth' && Math.random() < dt * 1.5) HP.audio && HP.audio.heartbeat();
          if (id === 'xray' || id === 'ultra' || id === 'emf') { if (Math.random() < dt * 14) part(v3(z.x + (Math.random() - 0.5) * e.length, z.y + (Math.random() - 0.5) * 0.3, z.z + (Math.random() - 0.5) * 0.3), v3(0, 0.3, 0), id === 'emf' ? 0xb44dff : 0x7fd3ff, 0.015, 0.7, -0.2, { pass: true }); }
          if (id === 'blood' && this.prog > 0.5 && !this.bl) { this.bl = 1; icon('🩸', v3(z.x, z.y + 0.1, z.z), v3(0, 0.4, 0), 1, 0.2); }
        } else this.prog = Math.max(0, this.prog - dt * 0.25);
        setHud(this.title, near ? (needMove ? 'Keep moving over the patient…' : 'Hold steady…') : msg, this.prog);
        if (this.prog >= 1) Act.finish();
      }
    };
    return begin('vettest', id, t, null);
  };

  /* ---------------- per-frame + wiring ---------------- */
  Act.frame = function (dt, t) {
    stepParts(dt);
    const c = Act.cur; if (!c) return;
    // cancel if the pet vanished
    if (c.e && (!c.e.obj || !HP.game.ents.has(c.e.pet.id))) { teardown(); return; }
    c.t += dt;
    try { c.update(dt, t); } catch (err) { teardown(); if (window.console) console.error(err); }
  };
  const baseFrame = HP.X.frame.bind(HP.X);
  HP.X.frame = function (dt, t) { baseFrame(dt, t); Act.frame(dt, t); };
  orig.action = HP.game.action.bind(HP.game);
  HP.game.action = function (kind, arg) {
    if (Act._pass || Act.bulk) return orig.action(kind, arg);
    if (Act.cur) { say('Finish or cancel what you are doing first (Esc).', 'bad'); return; }
    if (Act.start(kind, arg)) return;
    return orig.action(kind, arg);
  };
  if (HP.X.walk) {
    const ow = HP.X.walk.bind(HP.X);
    HP.X.walk = function (p) {
      if (Act._pass || Act.bulk) return ow(p);
      if (Act.cur) { say('Finish or cancel what you are doing first (Esc).', 'bad'); return; }
      if (Act.start('walk')) return;
      return ow(p);
    };
  }
  orig.runTest = HP.vet.runTest.bind(HP.vet);
  HP.vet.runTest = function (id) {
    if (Act._pass || Act.bulk) return orig.runTest(id);
    if (Act.cur) { say('Finish or cancel what you are doing first (Esc).', 'bad'); return; }
    if (Act.startTest(id)) return;
    return orig.runTest(id);
  };
  orig.cook = HP.ui.cook.bind(HP.ui);
  HP.ui.cook = function (id, times) {
    if (times > 1 || !Act.enabled || Act.bulk || Act._pass) return orig.cook(id, times);
    if (Act.cur) { say('Finish or cancel what you are doing first (Esc).', 'bad'); return; }
    if (Act.startCook(id)) return;
    return orig.cook(id, times);
  };
})(window.HP);
