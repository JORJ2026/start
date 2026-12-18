/* PetVerse 3D v2 — hands-on interactions.
 * Every care action is something you physically do in 3D with a tool that follows your pointer:
 * pour food, pour water, stroke with your hand, brush, scrub & rinse, scoop litter/bedding/droppings,
 * wipe algae, throw a ball (fetch), dangle a feather wand, offer treats & medicine by hand,
 * lure-train with a timing cue, walk on a leash, dust baths, mud baths, misting, tongs feeding,
 * animated vet check-ups and clinic instruments. */
PS.Interact = (function () {
  const I = {}; const V3 = THREE.Vector3; const W = PS.World, G = PS.Game;
  const col = h => new THREE.Color(h).convertSRGBToLinear();
  const M = (c, r, extra) => new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: r == null ? .6 : r }, extra || {}));
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  let S = null; // active session
  let ptr = { x: 0, y: 0, down: false, lastWorld: null, inside: false };
  I.active = () => !!S;

  /* ======================= tool meshes ======================= */
  function cap(r, len, m) { const g = PS.Models.capsule(r, r * .9, len, 10, 4); return new THREE.Mesh(g, m); }
  const TOOLS = {};
  function hand() {
    const g = new THREE.Group(), skin = M('#e8b896', .55);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), skin); palm.scale.set(1, .38, 1.15); g.add(palm);
    const fingers = [];
    for (let i = 0; i < 4; i++) { const f = cap(.011, .055, skin); f.rotation.x = -Math.PI / 2; f.position.set(-.027 + i * .018, 0, .045); g.add(f); fingers.push(f); }
    const th = cap(.012, .045, skin); th.rotation.set(-Math.PI / 2, 0, .9); th.position.set(.045, -.005, .01); g.add(th);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.045, .05, .14, 14), M('#4a7ac8', .8)); sleeve.rotation.x = Math.PI / 2; sleeve.position.z = -.1; g.add(sleeve);
    g.userData.fingers = fingers; return g;
  }
  function build() {
    TOOLS.hand = hand();
    // food bag / scoop
    const bag = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(.16, .22, .08), M('#d8a040', .7)); bag.add(b);
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(.12, .09), M('#f6f2ea', .8)); lab.position.set(0, .01, .041); bag.add(lab);
    const paw = new THREE.Mesh(new THREE.CircleGeometry(.025, 16), M('#c0502a', .8)); paw.position.set(0, .01, .042); bag.add(paw);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(.16, .02, .08), M('#8a5a2a', .7)); lip.position.y = .115; bag.add(lip);
    TOOLS.bag = bag;
    // water jug
    const jug = new THREE.Group(); const jb = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .17, 20), M('#cfe8f5', .1, { transparent: true, opacity: .55 })); jug.add(jb);
    const jw = new THREE.Mesh(new THREE.CylinderGeometry(.055, .065, .12, 20), M('#4aa8e0', .1, { transparent: true, opacity: .7 })); jw.position.y = -.02; jug.add(jw);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(.025, .06, 10), M('#cfe8f5', .1, { transparent: true, opacity: .6 })); sp.rotation.z = -1.1; sp.position.set(.07, .07, 0); jug.add(sp);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(.045, .01, 8, 16, Math.PI), M('#cfe8f5', .2)); hd.rotation.z = Math.PI / 2; hd.position.x = -.07; jug.add(hd);
    TOOLS.jug = jug;
    // brush
    const br = new THREE.Group(); const bh = new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .16), M('#8a5a3a', .6)); bh.position.z = -.09; br.add(bh);
    const bhead = new THREE.Mesh(new THREE.BoxGeometry(.07, .025, .09), M('#8a5a3a', .6)); br.add(bhead);
    const bristles = new THREE.Mesh(new THREE.BoxGeometry(.065, .025, .085), M('#2a2a2a', .9)); bristles.position.y = -.025; br.add(bristles);
    TOOLS.brush = br;
    // sponge
    const spg = new THREE.Group(); const s1 = new THREE.Mesh(new THREE.BoxGeometry(.09, .035, .06), M('#f2d040', .95)); spg.add(s1);
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(.09, .012, .06), M('#3a9a4a', .95)); s2.position.y = .023; spg.add(s2);
    TOOLS.sponge = spg;
    // shower / spray bottle
    const spr = new THREE.Group(); const sb = new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .14, 14), M('#4ac8e8', .3)); spr.add(sb);
    const nz = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .05), M('#f6f6f6', .4)); nz.position.set(0, .085, .02); spr.add(nz);
    TOOLS.spray = spr;
    // scooper
    const sc = new THREE.Group(); const sh = new THREE.Mesh(new THREE.BoxGeometry(.02, .02, .18), M('#4a8ad8', .5)); sh.position.z = -.12; sc.add(sh);
    const sd = new THREE.Mesh(new THREE.BoxGeometry(.09, .008, .08), M('#4a8ad8', .5)); sc.add(sd);
    const rimL = new THREE.Mesh(new THREE.BoxGeometry(.008, .025, .08), M('#4a8ad8', .5)); rimL.position.set(-.045, .012, 0); sc.add(rimL); const rimR = rimL.clone(); rimR.position.x = .045; sc.add(rimR);
    TOOLS.scoop = sc;
    // feather wand
    const wand = new THREE.Group(); const stick = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .4, 6), M('#d8c8a0', .6)); stick.position.y = .2; wand.add(stick);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute([0, .4, 0, 0, 0, 0], 3));
    const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0xffffff })); wand.add(line);
    const feather = new THREE.Group(); ['#e84a6a', '#4ac8e8', '#f2d040'].forEach((c, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), M(c, .9)); f.scale.set(.25, 1.6, .5); f.rotation.z = (i - 1) * .5; f.position.y = -.035; feather.add(f); });
    wand.add(feather); wand.userData = { line, feather }; TOOLS.wand = wand;
    // treat (biscuit bone)
    const tr = new THREE.Group(); const tm = M('#c8904a', .8);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .05, 8), tm); tb.rotation.z = Math.PI / 2; tr.add(tb);
    for (const x of [-.025, .025]) for (const z of [-.008, .008]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 6), tm); k.position.set(x, 0, z); tr.add(k); }
    TOOLS.treat = tr;
    // pill / dropper
    const pill = new THREE.Mesh(PS.Models.capsule(.007, .007, .015, 10, 4), M('#e84a4a', .3)); pill.rotation.z = Math.PI / 2; TOOLS.pill = pill;
    // tongs (prey)
    const tg = new THREE.Group(); for (const s of [-1, 1]) { const arm = new THREE.Mesh(new THREE.BoxGeometry(.008, .006, .3), M('#b8bcc2', .3, { metalness: .8 })); arm.position.set(s * .008, 0, -.15); arm.rotation.y = s * .03; tg.add(arm); }
    const prey = new THREE.Mesh(new THREE.SphereGeometry(.025, 10, 8), M('#c8b8b0', .7)); prey.scale.set(.8, .8, 1.6); prey.position.z = .02; tg.add(prey); tg.userData.prey = prey; TOOLS.tongs = tg;
    // flake shaker
    const sk = new THREE.Group(); sk.add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .1, 14), M('#f2f2f2', .4))); const capm = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .025, 14), M('#e84a2a', .4)); capm.position.y = .06; sk.add(capm); TOOLS.shaker = sk;
    // ball (in hand)
    TOOLS.ball = new THREE.Group(); const bm = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 12), M('#c8e83a', .7)); TOOLS.ball.add(bm);
    // clicker / lure for training: hand + treat
    // stethoscope
    const st = new THREE.Group(); const tube = new THREE.Mesh(new THREE.TorusGeometry(.08, .006, 6, 24, Math.PI * 1.3), M('#2a2a2a', .5)); tube.position.y = .08; st.add(tube);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .01, 16), M('#c8ccd2', .2, { metalness: .9 })); chest.rotation.x = Math.PI / 2; st.add(chest); TOOLS.stetho = st;
    const th = new THREE.Group(); const tt = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .14, 8), M('#f6f6f6', .2)); th.add(tt); const tbulb = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), M('#c81e1e', .3)); tbulb.position.y = -.07; th.add(tbulb); TOOLS.thermo = th;
    const sy = new THREE.Group(); const sbody = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .09, 10), M('#e8f2f8', .1, { transparent: true, opacity: .7 })); sy.add(sbody); const nd = new THREE.Mesh(new THREE.CylinderGeometry(.0015, .0015, .05, 4), M('#c8ccd2', .2, { metalness: 1 })); nd.position.y = -.07; sy.add(nd); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .01, 10), M('#2a8ad8', .4)); pl.position.y = .05; sy.add(pl); TOOLS.syringe = sy;
    const ot = new THREE.Group(); ot.add(new THREE.Mesh(new THREE.CylinderGeometry(.012, .014, .09, 10), M('#2a2a2a', .4))); const oc = new THREE.Mesh(new THREE.ConeGeometry(.012, .035, 10), M('#c8ccd2', .3)); oc.position.y = -.06; oc.rotation.x = Math.PI; ot.add(oc); const lt = new THREE.PointLight(0xfff2c0, .6, .5); lt.position.y = -.08; ot.add(lt); TOOLS.otoscope = ot;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(.004, .05, .02), M('#d8dce2', .2, { metalness: 1 })); TOOLS.blade = blade;
    const tube2 = new THREE.Group(); tube2.add(new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .09, 10), M('#e8f6ff', .05, { transparent: true, opacity: .5 }))); const liq = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .04, 10), M('#e8d040', .3)); liq.position.y = -.02; tube2.add(liq); TOOLS.testtube = tube2;
    const xr = new THREE.Mesh(new THREE.PlaneGeometry(.6, .45), new THREE.MeshBasicMaterial({ color: 0x3a8aff, transparent: true, opacity: .0, depthWrite: false, side: THREE.DoubleSide })); TOOLS.xray = xr;
    // leash line
    const lsg = new THREE.BufferGeometry(); lsg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 1, 0], 3));
    TOOLS.leash = new THREE.Line(lsg, new THREE.LineBasicMaterial({ color: 0xd8322a }));
    for (const k in TOOLS) { TOOLS[k].visible = false; TOOLS[k].traverse(o => { if (o.isMesh) { o.castShadow = true; o.raycast = () => { }; } }); W.scene.add(TOOLS[k]); }
    // particle pool for pours
    I.bits = [];
  }

  /* ======================= pointer & picking ======================= */
  function setRay(e) { const r = W.renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, W.camera); }
  function planeHit(y) { const p = new V3(); return ray.ray.intersectPlane(new THREE.Plane(new V3(0, 1, 0), -y), p) ? p : null; }
  function petHit(p) { if (!p || !p.pickables) return null; const h = ray.intersectObjects(p.pickables, false)[0]; return h ? { point: h.point, normal: h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new V3(0, 1, 0) } : null; }
  function floorY(p) { const h = p.hab; if (h.type === 'terra') return h.min.y; if (h.type === 'table') return h.c.y; if (h.type === 'aqua') return (h.min.y + h.max.y) / 2; if (h.type === 'pond') return h.y1; return p.pos.y > .2 && h.type === 'yard' ? 0 : 0; }
  function clampToHab(pt, p) {
    const h = p.hab;
    if (h.type === 'pen' || h.type === 'pond' || h.type === 'table') { const dx = pt.x - h.c.x, dz = pt.z - h.c.z, d = Math.hypot(dx, dz), R = h.r * .85; if (d > R) { pt.x = h.c.x + dx / d * R; pt.z = h.c.z + dz / d * R; } }
    else if (h.type === 'aqua' || h.type === 'terra' || h.type === 'perch' || h.type === 'yard') { pt.x = Math.max(h.min.x, Math.min(h.max.x, pt.x)); pt.z = Math.max(h.min.z, Math.min(h.max.z, pt.z)); }
    return pt;
  }
  // multi-touch aware: one finger uses the tool, two fingers pinch-zoom the camera even mid-interaction
  const touches = new Map(); let pinch = 0;
  function onDown(e) {
    if (!S) return;
    if (e.pointerType === 'touch') { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size >= 2) { ptr.down = false; const [a, b] = [...touches.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); e.stopPropagation(); return; } }
    if (e.button !== 0) return; e.stopPropagation(); e.preventDefault(); ptr.down = true; setRay(e); S.down && S.down(e);
  }
  function onMove(e) {
    if (!S) return;
    if (touches.has(e.pointerId)) { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size >= 2) { const [a, b] = [...touches.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) W.controls.zoomBy(pinch / Math.max(1, d)); pinch = d; e.stopPropagation(); return; } }
    ptr.x = e.clientX; ptr.y = e.clientY; setRay(e); S.move && S.move(e, ptr.down); if (ptr.down) e.stopPropagation();
  }
  function onUp(e) {
    touches.delete(e.pointerId); if (touches.size < 2) pinch = 0;
    if (!S || e.button !== 0) return; if (ptr.down) e.stopPropagation(); const was = ptr.down; ptr.down = false; setRay(e); if (was) S.up && S.up(e);
  }
  I.init = function () {
    build();
    const vp = document.getElementById('viewport');
    vp.addEventListener('pointerdown', onDown, true); vp.addEventListener('pointermove', onMove, true); window.addEventListener('pointerup', onUp, true); window.addEventListener('pointercancel', onUp, true);
  };

  /* ======================= helpers ======================= */
  const scaleFor = p => Math.max(.3, Math.min(1.6, (p.model ? p.model.size.height * p.scale : .3) * 2.2));
  function showTool(name, s) { for (const k in TOOLS) TOOLS[k].visible = false; if (!name) return null; const t = TOOLS[name]; t.visible = true; t.scale.setScalar(s || 1); t.rotation.set(0, 0, 0); return t; }
  function towardCam(obj) { const c = W.camera.position; obj.rotation.y = Math.atan2(c.x - obj.position.x, c.z - obj.position.z) + Math.PI; }
  function bit(pos, color, vel, life, size, onLand, landY) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(size || .008, 6, 4), new THREE.MeshStandardMaterial({ color: col(color), roughness: .7 }));
    m.position.copy(pos); W.scene.add(m); I.bits.push({ m, v: vel, life: life || 2, onLand, landY: landY == null ? -99 : landY });
  }
  function tickBits(dt) {
    for (let i = I.bits.length - 1; i >= 0; i--) {
      const b = I.bits[i]; b.life -= dt; b.v.y -= 9.8 * dt; b.m.position.addScaledVector(b.v, dt);
      if (b.m.position.y <= b.landY) { b.onLand && b.onLand(b); b.life = 0; }
      if (b.life <= 0) { W.scene.remove(b.m); b.m.geometry.dispose(); b.m.material.dispose(); I.bits.splice(i, 1); }
    }
  }
  function bowlFor(p, kind) {
    const t = p.hab.type, B = W.bowls;
    if (kind === 'water') return t === 'pen' ? B.penWater : t === 'terra' ? B.terraWater : t === 'perch' ? B.birdWater : t === 'yard' ? B.water : null;
    return t === 'pen' ? B.penFood : t === 'perch' ? B.birdFood : t === 'yard' ? B.food : t === 'terra' ? B.terraFood : null;
  }
  // pet becomes controlled by the session
  function hold(p, ctl) { if (p.state === 'sleep') p.wake(); p._prev = p.state; p.state = 'interact'; p.ictl = ctl; }
  function release(p) { if (!p) return; if (p.state === 'interact') { p.state = 'idle'; p.timer = 1; } p.ictl = null; p.bliss = 0; }
  // finish an action instantly (the interaction already played it out)
  function instant(p, kind, arg) { G.action(p, kind, arg); if (p.queue && !['eat', 'drink', 'sleep'].includes(p.queue.kind)) { if (p.state === 'goto') p.state = 'busy'; p.finishQueued(); } }

  /* ======================= session framework ======================= */
  function begin(sess) {
    if (S) end(false);
    S = sess; S.t = 0; S.prog = 0;
    const p = S.pet; G.selected = p ? p.id : G.selected;
    if (p && S.focus !== false) { W.controls.follow = () => p.model ? p.focusPoint() : null; W.controls.goalDist = Math.max(.6, p.viewDist() * (S.zoom || .85)); }
    S.start && S.start();
    PS.UI.interactBar(S);
  }
  function end(ok) {
    if (!S) return; const s = S; S = null;
    showTool(null); if (TOOLS.leash) TOOLS.leash.visible = false;
    if (s.cleanup) s.cleanup();
    release(s.pet);
    if (ok && s.done) s.done();
    PS.UI.interactBar(null); PS.UI.refreshPanel();
  }
  I.cancel = () => end(false);
  I.forceFinish = () => end(true);
  I.finish = () => { if (S && S.prog >= (S.minDone || 1)) end(true); else if (S && S.canEarly) end(true); };
  I.update = function (dt) {
    if (!TOOLS.hand) return; tickBits(dt);
    if (!S) return; if (S.pet && !S.pet.model) { end(false); return; } S.t += dt; S.update && S.update(dt); PS.UI.interactBar(S, true);
    if (S && S.prog >= 1 && !S.manual) end(true);
  };
  function busyCheck(p) { if (!p || !p.model) return true; if (p.queue) { G.toast(`${p.name} is busy right now.`); return true; } return false; }

  /* ======================= individual interactions ======================= */
  I.start = function (kind, p, arg) {
    if (busyCheck(p)) return;
    const S0 = p.S;
    switch (kind) {
      case 'feed': return feed(p, arg);
      case 'water': return water(p);
      case 'pet': return stroke(p, 'pet');
      case 'groom': if (!G.owns('brush')) { G.toast('Buy a 🪮 Grooming Brush first.'); return; } return stroke(p, 'groom');
      case 'clean': return clean(p);
      case 'bathe': return bath(p, true);
      case 'play': return play(p);
      case 'treat': return handOffer(p, 'treat');
      case 'use': return handOffer(p, 'use', arg);
      case 'train': return train(p);
      case 'walk': if (!G.canWalk(p)) { G.toast(`${S0.plural} don't go on walks.`); return; } return walk(p);
      case 'vet': return vetVisit(p);
      default: G.action(p, kind, arg);
    }
  };

  /* ---- FEED: pour food into the bowl (or sprinkle flakes / tongs prey) ---- */
  function feed(p, id) {
    const it = G.itemDef(id); const chk = G.canEat(p, id); if (!chk.ok) { G.toast(chk.reason || 'Not edible.', 'warn'); return; }
    const h = p.hab;
    if (h.type === 'aqua' || h.type === 'pond') {
      const tool = showTool('shaker', .9); let flakes = 0;
      return begin({ kind: 'feed', pet: p, title: `Feed ${p.name}`, hint: 'Hold the shaker over the water and click-hold to sprinkle flakes.', zoom: 1.6,
        start() { hold(p, (dt) => { if (this.food) { p.steer(dt, this.food, .25); return { moving: 1 }; } return null; }); },
        update(dt) { const y = (h.max ? h.max.y : h.y1) + .1; const pt = planeHit(y) || p.pos.clone(); clampToHab(pt, p); tool.position.lerp(pt.setY(y + .05), .3); tool.rotation.z = ptr.down ? Math.PI * .8 : 0;
          if (ptr.down && Math.random() < dt * 25) { flakes++; this.prog = Math.min(1, flakes / 30); const sp = tool.position.clone(); bit(sp, '#e8a040', new V3((Math.random() - .5) * .1, -.1, (Math.random() - .5) * .1), 3, .004, null, y - .12); this.food = sp.clone().setY(y - .12); W.fx.spawn('crumb', sp.clone().setY(y - .1), 1, { size: .015, up: -.03, life: 2 }); } },
        done() { G.action(p, 'feed', id); } });
    }
    if (p.species === 'snake') {
      const tool = showTool('tongs', 1.2); let near = 0;
      return begin({ kind: 'feed', pet: p, title: `Feed ${p.name}`, hint: 'Bring the thawed prey (with tongs) close to the snake\'s head and wiggle it…', zoom: 1.2,
        start() { hold(p, () => ({ moving: 0 })); },
        update(dt) { const y = h.min.y + .06; const pt = planeHit(y) || p.pos.clone(); clampToHab(pt, p); tool.position.lerp(pt.setY(y), .3); towardCam(tool);
          const head = p.pos; const d = tool.position.distanceTo(head); if (d < .18) { near += dt * (ptr.down ? 1.4 : .8); p.heading += Math.atan2(tool.position.x - p.pos.x, tool.position.z - p.pos.z) - p.heading > 0 ? dt : -dt; }
          this.prog = Math.min(1, near / 2); if (this.prog >= 1 && !this.struck) { this.struck = true; p.anim.happy = 1; TOOLS.tongs.userData.prey.visible = false; W.fx.spawn('star', tool.position, 3, { size: .06 }); } },
        cleanup() { TOOLS.tongs.userData.prey.visible = true; }, done() { G.action(p, 'feed', id); } });
    }
    const bowl = bowlFor(p, 'food');
    const tool = showTool('bag', Math.max(.45, Math.min(1.2, scaleFor(p))));
    const bp = new V3(); bowl.g.getWorldPosition(bp);
    bowl.level = Math.min(bowl.level, .15);
    return begin({ kind: 'feed', pet: p, focus: false, title: `Feed ${p.name}: ${it.icon} ${it.name}`, hint: 'Hold the bag over the bowl and click-hold to pour. Fill it up!',
      start() { W.controls.follow = null; W.controls.setTarget(bp.clone().add(new V3(0, .1, 0)), Math.max(.8, bowl.r * 9)); hold(p, (dt, ws) => { const tgt = bp.clone().add(new V3(0, 0, .35 * p.scale + bowl.r)); if (p.pos.distanceTo(tgt) > .3) { p.steer(dt, tgt, ws); return { moving: 1 }; } p.anim.happy = .8; p.heading = Math.atan2(bp.x - p.pos.x, bp.z - p.pos.z); return null; }); },
      update(dt) {
        const pt = planeHit(bp.y + bowl.r * 3) || bp.clone(); const tgt = pt.clone().setY(bp.y + bowl.r * 2.2 + .12 * tool.scale.x);
        tool.position.lerp(tgt, .35); towardCam(tool); tool.rotation.z += ((ptr.down ? 2.1 : 0) - tool.rotation.z) * .2;
        if (ptr.down && tool.rotation.z > 1.3 && Math.random() < dt * 40) {
          const mouth = new V3(.08 * tool.scale.x, .11 * tool.scale.x, 0).applyEuler(tool.rotation).add(tool.position);
          bit(mouth, it.cat === 'ingredient' ? '#8ac860' : '#8a5a32', new V3((Math.random() - .5) * .3, 0, (Math.random() - .5) * .3), 2, .006 + bowl.r * .03, (b) => { if (b.m.position.distanceTo(bp) < bowl.r * 1.4) { bowl.level = Math.min(1, bowl.level + .025); this.prog = Math.min(1, (bowl.level - .15) / .8); } }, bp.y + bowl.r * .25);
        }
      },
      done() { G.action(p, 'feed', id); } });
  }

  /* ---- WATER: pour from the jug ---- */
  function water(p) {
    if (p.S.noWater) { G.toast('Fish live in water 😉'); return; }
    const bowl = bowlFor(p, 'water');
    if (!bowl) { G.action(p, 'water'); return; }
    const bp = new V3(); bowl.g.getWorldPosition(bp); bowl.level = Math.min(bowl.level, .15);
    const tool = showTool('jug', Math.max(.45, Math.min(1.2, scaleFor(p))));
    return begin({ kind: 'water', pet: p, focus: false, title: `Water for ${p.name}`, hint: 'Tip the jug over the bowl (click-hold) to pour fresh water.',
      start() { W.controls.follow = null; W.controls.setTarget(bp.clone().add(new V3(0, .1, 0)), Math.max(.8, bowl.r * 9)); hold(p, (dt, ws) => { const tgt = bp.clone().add(new V3(0, 0, .35 * p.scale + bowl.r)); if (p.pos.distanceTo(tgt) > .3) { p.steer(dt, tgt, ws); return { moving: 1 }; } return null; }); },
      update(dt) { const pt = planeHit(bp.y + .2) || bp.clone(); tool.position.lerp(pt.setY(bp.y + bowl.r * 2 + .15 * tool.scale.x), .35); towardCam(tool); tool.rotation.z += ((ptr.down ? -1.3 : 0) - tool.rotation.z) * .2;
        if (ptr.down && tool.rotation.z < -.9 && Math.random() < dt * 50) { const sp = new V3(.07 * tool.scale.x, .07 * tool.scale.x, 0).applyEuler(tool.rotation).add(tool.position); bit(sp, '#5ab8f0', new V3((Math.random() - .5) * .05, -.2, (Math.random() - .5) * .05), 1.5, .005, (b) => { if (b.m.position.distanceTo(bp) < bowl.r * 1.5) { bowl.level = Math.min(1, bowl.level + .02); this.prog = Math.min(1, (bowl.level - .15) / .8); } }, bp.y + bowl.r * .25); } },
      done() { G.action(p, 'water'); } });
  }

  /* ---- PET / BRUSH: stroke the animal with your hand or brush ---- */
  function stroke(p, mode) {
    const tool = showTool(mode === 'groom' ? 'brush' : 'hand', scaleFor(p) * (mode === 'groom' ? .8 : 1));
    let dist = 0, last = null, chunk = 0;
    const need = Math.max(.3, (p.model.size.L || .3) * p.scale * 6);
    return begin({ kind: mode, pet: p, title: mode === 'groom' ? `Brush ${p.name}` : (p.species === 'fish' ? `Say hi to ${p.name}` : `Pet ${p.name}`),
      hint: mode === 'groom' ? 'Click-drag the brush along the coat, head to tail.' : p.species === 'fish' ? 'Trace your finger along the glass — the fish will follow it.' : 'Click-drag your hand over the fur to stroke. Gentle!',
      start() { hold(p, () => { if (p.species === 'fish') { if (tool.visible) p.steer(.016, tool.position.clone(), .25); return { moving: 1 }; } return { moving: 0 }; }); },
      update(dt) {
        let hit = p.species === 'fish' ? null : petHit(p);
        if (p.species === 'fish') { const h = p.hab; const pt = planeHit((h.max ? (h.min.y + h.max.y) / 2 : h.y1)) || p.pos.clone(); clampToHab(pt, p); hit = { point: pt, normal: new V3(0, 1, 0) }; }
        if (hit) { const tgt = hit.point.clone().addScaledVector(hit.normal, .02 * tool.scale.x); tool.position.lerp(tgt, .5); tool.lookAt(tool.position.clone().add(hit.normal)); tool.rotateX(Math.PI / 2); tool.rotateY(Math.atan2(W.camera.position.x - p.pos.x, W.camera.position.z - p.pos.z) - p.heading); }
        else { const pt = planeHit(p.pos.y + .2) || p.focusPoint(); tool.position.lerp(pt, .2); }
        if (TOOLS.hand.userData.fingers) TOOLS.hand.userData.fingers.forEach((f, i) => f.rotation.x = -Math.PI / 2 + (ptr.down ? Math.sin(S.t * 8 + i) * .15 + .2 : 0));
        if (ptr.down && hit) {
          if (last) { const d = last.distanceTo(hit.point); if (d < .3) { dist += d; chunk += d; } }
          last = hit.point.clone();
          p.bliss = 1; p.anim.happy = 1;
          if (chunk > need / 8) { chunk = 0; if (mode === 'groom') { W.fx.spawn('dust', hit.point, 3, { size: .04 * scaleFor(p), up: -.2, life: 1 }); p.needs.hygiene = Math.min(100, p.needs.hygiene + 2.5); } else { W.fx.spawn('heart', hit.point, 1, { size: .06 * scaleFor(p) }); PS.Audio && PS.Audio.voice(p, 'happy'); } }
        } else last = null;
        this.prog = Math.min(1, dist / need);
        // the pet leans into it
        const m = p.model; if (m && m.headG && ptr.down) m.headG.rotation.z = Math.sin(S.t * 2) * .2;
      },
      done() { instant(p, mode === 'groom' ? 'groom' : 'pet'); } });
  }

  /* ---- CLEAN: bath (scrub + rinse), scoop litter/bedding/droppings, wipe algae, dust/mud baths, mist ---- */
  function clean(p) {
    const S0 = p.S, h = p.hab;
    if (S0.clean.item === 'shampoo') return bath(p, false);
    if (p.species === 'chinchilla') return rollBath(p, 'dust');
    if (p.species === 'pig') return rollBath(p, 'mud');
    if (p.species === 'fish') return algae(p);
    if (p.species === 'horse') return stroke(p, 'groom');
    if (S0.clean.icon === '💦' || S0.clean.label === 'Mist bath') return mist(p);
    return scoop(p);
  }
  function bath(p, plainWater) {
    const sc = scaleFor(p); let phase = 0; const foam = []; let dist = 0, last = null;
    const tool = showTool('sponge', sc);
    const need = Math.max(.3, (p.model.size.L || .3) * p.scale * 5);
    const S0 = p.S;
    return begin({ kind: 'clean', pet: p, title: `Bath time for ${p.name}`, hint: 'Step 1: scrub all over with the soapy sponge (click-drag).', manual: true,
      start() { hold(p, () => ({ moving: 0 })); },
      update(dt) {
        const hit = petHit(p);
        if (hit) { tool.position.lerp(hit.point.clone().addScaledVector(hit.normal, .03 * sc), .5); tool.lookAt(tool.position.clone().add(hit.normal)); tool.rotateX(Math.PI / 2); }
        if (phase === 0) {
          if (ptr.down && hit) { if (last && last.distanceTo(hit.point) < .3) dist += last.distanceTo(hit.point); last = hit.point.clone();
            if (Math.random() < dt * 14 && foam.length < 40) { const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: PS.tex.particle('bubble'), transparent: true, depthWrite: false })); const local = p.model.root.worldToLocal(hit.point.clone()); f.position.copy(local); const s2 = (.05 + Math.random() * .05) / p.scale * sc; f.scale.set(s2, s2, s2); p.model.root.add(f); foam.push(f); } }
          else last = null;
          this.prog = Math.min(.5, dist / need * .5);
          if (dist >= need) { phase = 1; this.hint = 'Step 2: rinse the bubbles off — click-hold the shower over each soapy spot.'; showTool('spray', sc); }
        } else {
          const tool2 = TOOLS.spray; const pt = hit ? hit.point.clone().add(new V3(0, .15 * sc, 0)) : (planeHit(p.pos.y + .3) || p.focusPoint());
          tool2.position.lerp(pt, .4);
          if (ptr.down) { if (Math.random() < dt * 40) { const d = tool2.position.clone(); W.fx.spawn('bubble', d, 1, { size: .015 * sc, up: -1.2, life: .5, spread: .05 }); }
            if (hit) for (let i = foam.length - 1; i >= 0; i--) { const wp = p.model.root.localToWorld(foam[i].position.clone()); if (wp.distanceTo(hit.point) < .12 * sc) { p.model.root.remove(foam[i]); foam[i].material.dispose(); foam.splice(i, 1); } } }
          this.prog = .5 + .5 * (1 - foam.length / Math.max(1, this.foamMax || (this.foamMax = foam.length || 1)));
          if (!foam.length) { this.manual = false; this.prog = 1; }
        }
      },
      cleanup() { foam.forEach(f => p.model && p.model.root.remove(f)); },
      done() { // shake dry!
        p.shake = 1.4; W.fx.spawn('bubble', p.focusPoint(), 16, { size: .03 * sc, spread: .6 * sc, up: 1.2, g: 3 });
        if (plainWater) instant(p, 'bathe'); else instant(p, 'clean');
      } });
  }
  function rollBath(p, kind) {
    const sc = scaleFor(p); let poured = 0; let puddle = null;
    const tool = showTool(kind === 'dust' ? 'bag' : 'jug', sc * .8);
    return begin({ kind: 'clean', pet: p, title: kind === 'dust' ? `Dust bath for ${p.name}` : `Mud bath for ${p.name}`, hint: kind === 'dust' ? 'Pour the bathing dust onto the floor (click-hold) — then watch them roll!' : 'Pour water on the ground to make a mud wallow (click-hold).', manual: true,
      start() { hold(p, (dt, ws) => { if (this.roll > 0) { this.roll -= dt; p.anim.happy = 1; p.model.bodyPivot.rotation.z = Math.sin(this.roll * 9) * 1.4; if (Math.random() < dt * 20) W.fx.spawn(kind === 'dust' ? 'dust' : 'crumb', p.pos.clone().add(new V3(0, .05, 0)), 1, { size: .06 * sc, up: .5, spread: .3 * sc }); if (this.roll <= 0) { this.manual = false; this.prog = 1; } return { moving: 0 }; } if (puddle && p.pos.distanceTo(puddle.position) > .1) { p.steer(dt, puddle.position.clone().setY(p.pos.y), ws); return { moving: 1 }; } return null; }); },
      update(dt) { const pt = planeHit(p.pos.y) || p.pos.clone(); clampToHab(pt, p); tool.position.lerp(pt.clone().add(new V3(0, .2 * sc, 0)), .35); towardCam(tool); tool.rotation.z += ((ptr.down ? 2 : 0) - tool.rotation.z) * .2;
        if (ptr.down && tool.rotation.z > 1.2 && !this.roll) { poured += dt; if (Math.random() < dt * 30) bit(tool.position.clone(), kind === 'dust' ? '#e8dcc0' : '#6a4a2a', new V3((Math.random() - .5) * .2, 0, (Math.random() - .5) * .2), 1.5, .006 * sc, null, p.pos.y);
          if (!puddle) { puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 24), M(kind === 'dust' ? '#e0d4b8' : '#4a3220', kind === 'dust' ? 1 : .15)); puddle.rotation.x = -Math.PI / 2; puddle.position.copy(pt).setY(p.pos.y + .006); W.scene.add(puddle); }
          puddle.scale.setScalar(Math.min(1, poured / 2) * .35 * sc + .02); this.prog = Math.min(.6, poured / 2 * .6);
          if (poured >= 2 && !this.rollStarted) { this.rollStarted = true; this.hint = `${p.name} is rolling around happily!`; } }
        if (this.rollStarted && puddle && p.pos.distanceTo(puddle.position.clone().setY(p.pos.y)) < .15 && !this.rolled) { this.rolled = true; this.roll = 3; showTool(null); }
        if (this.roll > 0) this.prog = .6 + .4 * (1 - this.roll / 3);
      },
      cleanup() { if (puddle) setTimeout(() => { W.scene.remove(puddle); }, 4000); if (p.model) p.model.bodyPivot.rotation.z = 0; },
      done() { instant(p, 'clean'); } });
  }
  function scoop(p) {
    const h = p.hab; const sc = Math.max(.6, Math.min(1.2, scaleFor(p)));
    let center, radius, y = 0;
    if (p.species === 'cat') { center = new V3(); W.litterTray.getWorldPosition(center); radius = .2; y = .13; }
    else if (h.type === 'pen') { center = h.c.clone(); radius = h.r * .8; y = .04; }
    else if (h.type === 'terra') { center = h.c.clone(); radius = .6; y = h.min.y + .01; }
    else if (p.species === 'poultry') { center = new V3(11.5, 0, -1.2); radius = 1.3; y = .01; }
    else { center = p.pos.clone().setY(0); radius = 1.4; y = .01; }
    const clumps = [];
    const n = 5 + Math.floor(Math.random() * 3);
    const cm = M(p.species === 'cat' ? '#a8987a' : h.type === 'pen' ? '#9a8a6a' : '#4a3220', .9);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * radius; const c = new THREE.Mesh(new THREE.DodecahedronGeometry(.025 + Math.random() * .02, 0), cm); c.position.set(center.x + Math.cos(a) * r, y + .015, center.z + Math.sin(a) * r * (h.type === 'terra' ? .3 : 1)); W.scene.add(c); clumps.push(c); }
    const tool = showTool('scoop', sc); let lifting = null;
    return begin({ kind: 'clean', pet: p, focus: false, title: `${p.S.clean.icon} ${p.S.clean.label}`, hint: 'Scoop up every dirty clump — click on each one.',
      start() { W.controls.follow = null; W.controls.setTarget(center.clone().setY(y + .1), Math.max(1.2, radius * 3.2)); },
      down() { if (lifting) return; let best = null, bd = .12 * sc; const pt = planeHit(y); if (!pt) return; for (const c of clumps) { const d = c.position.distanceTo(pt.clone().setY(c.position.y)); if (d < bd) { bd = d; best = c; } } if (best) lifting = { c: best, t: 0 }; },
      update(dt) {
        const pt = planeHit(y) || center.clone();
        if (lifting) { lifting.t += dt; const c = lifting.c; tool.position.lerp(c.position.clone().add(new V3(0, lifting.t < .25 ? .01 : lifting.t * .4, 0)), .5); if (lifting.t > .25) c.position.copy(tool.position).add(new V3(0, .015, 0)); tool.rotation.x = lifting.t < .25 ? .4 : -.2;
          if (lifting.t > .7) { W.scene.remove(c); clumps.splice(clumps.indexOf(c), 1); W.fx.spawn('spark', c.position, 3, { size: .05 }); lifting = null; this.prog = 1 - clumps.length / n; PS.Audio && PS.Audio.click(); } }
        else { tool.position.lerp(pt.clone().add(new V3(0, .04, 0)), .4); tool.rotation.x = 0; }
        towardCam(tool);
      },
      cleanup() { clumps.forEach(c => W.scene.remove(c)); },
      done() { if (p.species === 'cat' || p.species === 'rabbit') { const L = G.s.inventory[p.S.clean.item]; } instant(p, 'clean'); } });
  }
  function algae(p) {
    const h = p.hab; if (h.type === 'pond') return scoop(p);
    const sc = 1; const spots = []; const tank = new V3((h.min.x + h.max.x) / 2, (h.min.y + h.max.y) / 2, h.max.z + .04);
    const am = new THREE.MeshBasicMaterial({ color: col('#5a8a3a'), transparent: true, opacity: .75, depthWrite: false });
    for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(.03 + Math.random() * .05, 12), am.clone()); s.position.set(h.min.x + .05 + Math.random() * (h.max.x - h.min.x - .1), h.min.y + Math.random() * (h.max.y - h.min.y), h.max.z + .055); W.scene.add(s); spots.push(s); }
    const tool = showTool('sponge', .9);
    const plane = new THREE.Plane(new V3(0, 0, 1), -(h.max.z + .07));
    return begin({ kind: 'clean', pet: p, focus: false, title: `Clean ${p.name}'s tank`, hint: 'Wipe the green algae off the glass (click-drag). Then fresh conditioned water goes in.',
      start() { W.controls.follow = null; W.controls.setTarget(tank, 1.9, 0, .15); },
      update(dt) { const pt = new V3(); if (ray.ray.intersectPlane(plane, pt)) { tool.position.lerp(pt, .5); tool.rotation.set(Math.PI / 2, 0, Math.sin(S.t * 10) * (ptr.down ? .4 : 0)); }
        if (ptr.down) for (const s of spots) { if (s.position.distanceTo(tool.position) < .09) { s.material.opacity -= dt * 2; if (Math.random() < dt * 10) W.fx.spawn('bubble', s.position, 1, { size: .02, up: .3 }); } }
        for (let i = spots.length - 1; i >= 0; i--) if (spots[i].material.opacity <= 0) { W.scene.remove(spots[i]); spots.splice(i, 1); }
        this.prog = 1 - spots.length / 10; },
      cleanup() { spots.forEach(s => W.scene.remove(s)); },
      done() { instant(p, 'clean'); } });
  }
  function mist(p) {
    const tool = showTool('spray', Math.max(.6, scaleFor(p))); let misted = 0;
    return begin({ kind: 'clean', pet: p, title: `${p.S.clean.label} — ${p.name}`, hint: 'Click-hold to mist / rinse. Keep the spray moving over the animal and its home.',
      start() { hold(p, () => ({ moving: 0 })); },
      update(dt) { const pt = planeHit(p.pos.y + .15) || p.focusPoint(); tool.position.lerp(pt.add(new V3(0, .12, 0)), .35); towardCam(tool);
        if (ptr.down) { misted += dt; if (Math.random() < dt * 30) W.fx.spawn('bubble', tool.position.clone(), 1, { size: .012, up: -.6, spread: .2, life: .8 }); if (tool.position.distanceTo(p.focusPoint()) < .4 * scaleFor(p)) { misted += dt; p.anim.happy = .6; } }
        this.prog = Math.min(1, misted / 3); },
      done() { instant(p, 'clean'); } });
  }

  /* ---- PLAY: throw the ball for fetch, or dangle a feather wand ---- */
  function play(p) {
    const fetcher = p.hab.type === 'yard' && ['dog', 'fox', 'horse', 'goat', 'pig', 'ape', 'monkey', 'raccoon'].includes(p.species);
    if (fetcher) return fetch(p);
    return wand(p);
  }
  function fetch(p) {
    const ball = W.ball, tool = showTool('hand', .9);
    let st = 'ready', vel = new V3(), drag = [], throws = 0;
    return begin({ kind: 'play', pet: p, title: `Play fetch with ${p.name}`, hint: 'Click-drag and release to THROW the ball. Flick harder to throw further!', zoom: 2.4,
      start() { ball.visible = true; hold(p, (dt, ws) => {
        const handPos = tool.position.clone().setY(0);
        if (st === 'flying' || st === 'landed') { const d = this.chase(dt, ball.position.clone().setY(0), ws * 2.6); if (d && st === 'landed') st = 'carry'; return { moving: 1, speedMul: 2.6 }; }
        if (st === 'carry') { const mouth = new V3(); (p.model.jawPivot || p.model.headG).getWorldPosition(mouth); ball.position.copy(mouth); if (this.chase(dt, handPos, ws * 2, .45)) { st = 'ready'; throws++; this.prog = Math.min(1, throws / 3); p.anim.happy = 1; W.fx.spawn('heart', p.focusPoint(), 2, { size: .1 }); PS.Audio && PS.Audio.voice(p, 'excited'); } return { moving: 1, speedMul: 2 }; }
        p.anim.happy = .7; p.heading += Math.max(-.1, Math.min(.1, Math.atan2(handPos.x - p.pos.x, handPos.z - p.pos.z) - p.heading)); return { moving: 0 };
      }); },
      chase(dt, tgt, sp, r) { return p.steer(dt, tgt, sp, r || .15 + (p.model.size.L || .3) * p.scale * .3); },
      down() { if (st === 'ready') { st = 'aim'; drag = []; } },
      move(e, down) { if (st === 'aim' && down) drag.push({ x: e.clientX, y: e.clientY, t: performance.now() }); },
      up() { if (st !== 'aim') return; const a = drag[Math.max(0, drag.length - 6)], b = drag[drag.length - 1]; let dx = 0, dy = -80; if (a && b && b !== a) { dx = b.x - a.x; dy = b.y - a.y; }
        const cam = W.camera; const fwd = new V3(); cam.getWorldDirection(fwd); fwd.y = 0; fwd.normalize(); const right = new V3().crossVectors(fwd, new V3(0, 1, 0));
        const power = Math.min(14, Math.max(3, Math.hypot(dx, dy) * .06));
        vel.copy(fwd).multiplyScalar(-dy / Math.max(1, Math.hypot(dx, dy)) * power).addScaledVector(right, dx / Math.max(1, Math.hypot(dx, dy)) * power); vel.y = power * .45;
        ball.position.copy(tool.position); st = 'flying'; },
      update(dt) {
        const pt = planeHit(.9) || p.pos.clone(); clampToHab(pt, p);
        if (st === 'ready' || st === 'aim') { tool.position.lerp(pt.setY(.9), .3); ball.position.copy(tool.position).add(new V3(0, .03, .03)); towardCam(tool); }
        else tool.position.lerp(pt.setY(.9), .1);
        if (st === 'flying') { vel.y -= 9.8 * dt; ball.position.addScaledVector(vel, dt); if (ball.position.y < .035) { ball.position.y = .035; vel.y *= -.45; vel.x *= .7; vel.z *= .7; if (Math.abs(vel.y) < .5) st = 'landed'; } const h = p.hab; ball.position.x = Math.max(h.min.x, Math.min(h.max.x, ball.position.x)); ball.position.z = Math.max(h.min.z, Math.min(h.max.z, ball.position.z)); }
        if (st === 'carry') this.hint = `${p.name} is bringing it back!`; else if (st === 'ready') this.hint = `Throw #${throws + 1}: click-drag and release to throw.`;
        W.controls.goalDist = 5.5;
      },
      cleanup() { ball.visible = false; },
      done() { instant(p, 'play'); } });
  }
  function wand(p) {
    const fish = p.species === 'fish';
    const tool = showTool(fish ? 'hand' : 'wand', Math.max(.5, scaleFor(p))); let chased = 0, lastPt = null, pounceT = 0;
    const y0 = floorY(p);
    return begin({ kind: 'play', pet: p, title: fish ? `Play with ${p.name}` : `Play with ${p.name}`, hint: fish ? 'Move your finger along the glass — the fish chases it.' : 'Wiggle the toy around — keep it moving so they chase and pounce!', zoom: 1.6,
      start() { hold(p, (dt, ws) => { if (!this.lure) return null; const d = p.steer(dt, this.lure.clone().setY(fish ? this.lure.y : p.pos.y), ws * 2.4, .05 + (p.model.size.L || .2) * p.scale * .35); if (d && this.speed > .3 && pounceT <= 0) { pounceT = .8; p.trickAnim = 'jump'; } return { moving: d ? 0 : 1, speedMul: 2.4 }; }); },
      update(dt) {
        const pt = planeHit(y0) || p.pos.clone(); clampToHab(pt, p);
        const top = fish ? pt.clone() : pt.clone().add(new V3(0, .4 * tool.scale.x, 0));
        tool.position.lerp(top, .3);
        this.lure = fish ? pt.clone() : tool.position.clone().add(new V3(0, -.38 * tool.scale.x, 0));
        if (!fish) { const f = TOOLS.wand.userData.feather; f.position.y = .02 + Math.sin(S.t * 12) * .02; f.rotation.z = Math.sin(S.t * 7) * .6; }
        this.speed = lastPt ? lastPt.distanceTo(pt) / dt : 0; lastPt = pt.clone();
        const near = p.pos.distanceTo(this.lure.clone().setY(p.pos.y)) < .6 * scaleFor(p) + .2;
        if (this.speed > .15) chased += dt * (near ? 1.5 : .5);
        if (pounceT > 0) { pounceT -= dt; p.anim.happy = 1; if (pounceT <= 0) { p.trickAnim = null; W.fx.spawn('star', p.focusPoint(), 2, { size: .06 * scaleFor(p) }); } }
        if (p.state === 'interact') { p.trickT = .8 - pounceT; if (pounceT > 0) p.state = 'interact'; }
        this.prog = Math.min(1, chased / 6);
      },
      done() { instant(p, 'play'); } });
  }

  /* ---- TREATS & MEDICINE: hold it out, the pet comes to your hand, click to give ---- */
  function handOffer(p, kind, itemId) {
    if (kind === 'treat') { const has = Object.keys(G.s.inventory).some(i => { const it = G.itemDef(i); return it && G.s.inventory[i] > 0 && (it.treat || (it.meal && D().RECIPES.find(r => 'meal_' + r.id === i && r.treat))) && it.species.includes(p.species); }); if (!has) { G.toast(`No treats for ${p.S.plural.toLowerCase()} — buy some in the store.`); return; } }
    const tool = showTool('hand', scaleFor(p)); const item = showToolExtra(kind === 'treat' ? 'treat' : 'pill', scaleFor(p));
    const y0 = floorY(p); let given = false, gT = 0;
    return begin({ kind, pet: p, title: kind === 'treat' ? `Give ${p.name} a treat` : `Give ${p.name} ${G.itemDef(itemId).name}`, hint: 'Hold your hand out low — when they come close, click to give it.', zoom: 1.5,
      start() { hold(p, (dt, ws) => { const tgt = tool.position.clone().setY(p.pos.y); const r = .08 + (p.model.size.L || .3) * p.scale * .55; if (given) return { moving: 0 }; const arr = p.steer(dt, tgt, ws * 1.2, r); p.anim.happy = .6; return { moving: arr ? 0 : 1 }; }); },
      down() { const mouth = new V3(); (p.model.jawPivot || p.model.headG || p.model.root).getWorldPosition(mouth); if (!given && mouth.distanceTo(tool.position) < .25 * scaleFor(p) + .1) { given = true; this.hint = 'Nom nom!'; } else if (!given) G.toast(`${p.name} needs to be closer — move your hand toward them.`); },
      update(dt) { const pt = planeHit(y0 + .12 * scaleFor(p)) || p.pos.clone(); clampToHab(pt, p); tool.position.lerp(pt, .3); towardCam(tool); tool.rotation.x = -.3;
        item.position.copy(tool.position).add(new V3(0, .03 * scaleFor(p), 0));
        if (given) { gT += dt; const mouth = new V3(); (p.model.jawPivot || p.model.headG || p.model.root).getWorldPosition(mouth); item.position.lerp(mouth, Math.min(1, gT * 3)); if (p.model.jawPivot) p.model.jawPivot.rotation.x = Math.max(0, Math.sin(gT * 12)) * .35; if (gT > .6) item.visible = false; this.prog = Math.min(1, gT / 1.2); } },
      cleanup() { item.visible = false; },
      done() { if (kind === 'treat') instant(p, 'treat'); else G.action(p, 'use', itemId); } });
  }
  function showToolExtra(name, s) { const t = TOOLS[name]; t.visible = true; t.scale.setScalar(s || 1); return t; }
  const D = () => PS.data;

  /* ---- TRAIN: lure with a treat and click the cue at the right moment ---- */
  function train(p) {
    const list = D().TRICKS[p.species] || []; const next = list.find(t => !p.tricks.includes(t));
    if (!list.length) { G.toast(`${p.S.plural} can't really learn tricks — try enrichment instead.`); return; }
    if (!next) { G.toast(`${p.name} already knows every trick! Use ⭐ Perform.`); return; }
    const tool = showTool('hand', scaleFor(p)); const tr = showToolExtra('treat', scaleFor(p));
    let tries = 0, cue = 0, dir = 1, waiting = false;
    return begin({ kind: 'train', pet: p, title: `Teach ${p.name}: "${next}"`, hint: 'Lure with the treat. Click when the marker is in the GREEN zone to cue the trick (3 tries).', manual: true, cue: true, zoom: 1.4,
      start() { hold(p, () => ({ moving: 0 })); },
      down() { if (waiting || tries >= 3) return; tries++; const hit = Math.abs(cue - .5) < .12; this.lastHit = hit; waiting = true; release(p);
        G.action(p, 'train', { hit }); this.hint = hit ? '✅ Perfect timing!' : '❌ A bit off — try again.'; },
      update(dt) { cue += dt * dir * .9; if (cue > 1) { cue = 1; dir = -1; } if (cue < 0) { cue = 0; dir = 1; } this.cuePos = cue;
        const fp = p.focusPoint().add(new V3(0, .25 * scaleFor(p), 0)); fp.x += Math.sin(S.t * 2) * .1 * scaleFor(p);
        tool.position.lerp(fp, .2); towardCam(tool); tr.position.copy(tool.position).add(new V3(0, .03 * scaleFor(p), 0));
        if (waiting && !p.queue) { waiting = false; if (tries >= 3 || p.tricks.includes(next)) { this.manual = false; this.prog = 1; } else { hold(p, () => ({ moving: 0 })); } }
        this.prog = Math.max(this.prog, tries / 3 * .99); },
      cleanup() { tr.visible = false; }, canEarly: true,
      done() { } });
  }

  /* ---- WALK: lead your pet on a leash ---- */
  function walk(p) {
    const tool = showTool('hand', .9); const leash = TOOLS.leash; leash.visible = true; let walked = 0; const goal = 30;
    return begin({ kind: 'walk', pet: p, title: `Walk ${p.name}`, hint: `Lead ${p.name} around the yard — move your hand and they follow on the leash. (${goal} m)`, zoom: 3,
      start() { hold(p, (dt, ws) => { const tgt = tool.position.clone().setY(0); const d = p.pos.distanceTo(tgt); if (d > .9 * Math.max(1, p.scale)) { const before = p.pos.clone(); p.steer(dt, tgt, ws * 1.6, .5); walked += before.distanceTo(p.pos); return { moving: 1, speedMul: 1.6 }; } return { moving: 0 }; }); },
      update(dt) { const pt = planeHit(0) || p.pos.clone(); clampToHab(pt, p); if (W.inObstacle(pt.x, pt.z, .2)) { } tool.position.lerp(pt.setY(1), .15); towardCam(tool);
        const a = p.focusPoint(), b = tool.position; const pos = leash.geometry.attributes.position; pos.setXYZ(0, a.x, a.y, a.z); pos.setXYZ(1, b.x, b.y, b.z); pos.needsUpdate = true; leash.geometry.computeBoundingSphere();
        W.controls.goalDist = 6; this.prog = Math.min(1, walked / goal); this.hint = `Walked ${walked.toFixed(1)} / ${goal} m — keep going!`; },
      canEarly: true, done() { instant(p, 'walk'); } });
  }

  /* ---- VET VISIT (home mode): watch the vet examine and treat ---- */
  function vetVisit(p) {
    const steps = ['stetho', 'thermo', 'syringe']; let i = 0, t = 0;
    const sc = scaleFor(p);
    return begin({ kind: 'vet', pet: p, title: `Vet check-up for ${p.name}`, hint: 'The vet listens to the heart, takes a temperature and gives treatment…',
      start() { hold(p, () => ({ moving: 0 })); },
      update(dt) { t += dt; const tool = showTool(steps[i], sc); const fp = p.focusPoint(); const tgt = steps[i] === 'thermo' ? p.pos.clone().add(new V3(0, (p.model.size.height || .3) * p.scale * .5, 0)) : fp.clone().add(new V3(0, -.05 * sc, (p.model.size.R || .1) * p.scale));
        tool.position.lerp(tgt.add(new V3(0, Math.max(0, 1 - t) * .3, 0)), .2); towardCam(tool);
        if (steps[i] === 'stetho' && t > 1 && Math.random() < dt * 4) W.fx.spawn('heart', fp, 1, { size: .04 * sc, up: .2 });
        if (t > 1.8) { t = 0; i++; if (i >= steps.length) { this.prog = 1; return; } }
        this.prog = Math.min(.99, (i + t / 1.8) / steps.length); },
      done() { G.action(p, 'vet'); } });
  }

  /* ---- MESS clean-up (click a mess) ---- */
  I.scoopMess = function (mess) {
    if (S) return;
    const tool = showTool('scoop', 1); let t = 0;
    begin({ kind: 'mess', pet: null, focus: false, title: 'Scoop the poop', hint: '…into the bin it goes!',
      update(dt) { t += dt; tool.position.lerp(mess.position.clone().add(new V3(0, t < .3 ? .02 : t * .3, 0)), .5); towardCam(tool); if (t > .3) mess.position.copy(tool.position).add(new V3(0, .02, 0)); this.prog = Math.min(1, t / .8); },
      done() { G.cleanMess(mess); } });
  };

  /* ---- CLINIC instruments: animate the test on the patient, then reveal result ---- */
  const VT = { exam: 'hand', temp: 'thermo', stetho: 'stetho', eyesears: 'otoscope', skin: 'blade', fecal: 'testtube', blood: 'syringe', xray: 'xray', water: 'testtube' };
  I.vetTool = function (id) {
    const p = G.vet.pet; if (!p || !p.model || S) { G.vetTool(id); return; }
    const sc = scaleFor(p); const name = VT[id] || 'hand'; let t = 0;
    begin({ kind: 'vettool', pet: p, focus: false, title: (PS.data.VET_TOOLS.find(x => x.id === id) || {}).name || 'Exam', hint: 'Examining…',
      start() { hold(p, () => ({ moving: 0 })); this.tool = showTool(name, name === 'xray' ? 1 : sc); },
      update(dt) { t += dt; const fp = p.focusPoint(); const tool = this.tool;
        if (name === 'xray') { tool.position.copy(fp).add(new V3(0, .35 * sc, 0)); tool.rotation.x = -Math.PI / 2; tool.scale.setScalar(Math.max(.5, sc * 1.2)); tool.material.opacity = t < 1.2 ? Math.abs(Math.sin(t * 8)) * .45 : 0; W.clinicLight.intensity = 1.4 + (t < 1.2 && Math.sin(t * 8) > .8 ? 3 : 0); }
        else { const off = id === 'eyesears' ? new V3(0, .02 * sc, .12 * sc) : id === 'temp' ? new V3(0, -.03, -(p.model.size.L || .2) * p.scale * .45) : id === 'exam' ? new V3(0, .06 * sc, 0) : new V3(.05 * sc, 0, .04 * sc);
          tool.position.lerp(fp.clone().add(off).add(new V3(0, Math.max(0, .8 - t) * .4, 0)), .15); towardCam(tool);
          if (id === 'exam') tool.position.x += Math.sin(t * 6) * .03 * sc; }
        if (id === 'blood' && t > .8 && t < 1.2) W.fx.spawn('spark', this.tool.position, 1, { size: .02 });
        this.prog = Math.min(1, t / 1.5); },
      cleanup() { W.clinicLight.intensity = 1.4; TOOLS.xray.material.opacity = 0; },
      done() { G.vetTool(id); } });
  };

  I.session = () => S;
  return I;
})();
