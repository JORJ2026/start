// Interactive, animated activities: every care action is something you actually do in 3D.
// Feed/water = pour into the bowl and watch them eat · Play = throw & fetch, chase a lure, tug, shake treats out of puzzles…
// Pet = rub · Clean = scrub, rinse, shake-off · Brush, trim nails, dust bath, mist, tank scrub, UVB lamp…
// Train = reward at the right moment · Perform = real trick animations · Vet exams = put the tool on the right spot · Cooking.
(function () {
  const PS = window.PS;
  const U = PS.util, AN = PS.anim, PR = PS.anim.props;
  const Act = PS.activity = { cur: null };
  const W = () => PS.world, G = () => PS.game;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const $ = s => document.querySelector(s);
  const E = U.esc;

  // ---------- helpers ----------
  const fwd = p => V3(Math.sin(p.heading), 0, Math.cos(p.heading));
  const pos = p => p.model.root.position;
  const front = (p, d) => pos(p).clone().add(fwd(p).multiplyScalar(d));
  const sc = p => p.model.root.scale.x || 1;
  const mouth = p => { const h = p.model.head.getWorldPosition(V3()); return h.add(fwd(p).multiplyScalar(0.22 * sc(p))); };
  const face = (p, x, z) => { p.heading = Math.atan2(x - pos(p).x, z - pos(p).z); };
  const isWater = p => p.sp.habitat === 'water';
  const legless = p => ['snake', 'fish'].includes(p.sp.body) || !p.model.legs || !p.model.legs.length;
  const sfx = n => PS.audio && PS.audio.sfx(n);
  const voice = p => PS.audio && PS.audio.voice(p.d.species);
  function safeSpot(p, x, z) {
    const Wd = W(); let r = Math.hypot(x, z); const mr = Wd.ISLAND_R - 1.4; if (r > mr) { x *= mr / r; z *= mr / r; }
    const P = Wd.POND, d = Math.hypot(x - P.x, z - P.z);
    if (d < P.r + 0.9) { x = P.x + (x - P.x) / (d || 1) * (P.r + 1.1); z = P.z + (z - P.z) / (d || 1) * (P.r + 1.1); }
    return V3(x, 0, z);
  }
  function pondSpot(x, z, m = 0.8) { const P = W().POND, dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz), r = P.r - m; if (d > r) { x = P.x + dx / d * r; z = P.z + dz / d * r; } return V3(x, 0, z); }
  const ground = (c, h = 0) => c.ptr ? W().groundPoint(c.ptr.x, c.ptr.y, h) : null;
  function hitPet(c, p) {
    if (!c.ptr) return null;
    const hs = W().raycast(c.ptr.x, c.ptr.y, [p.model.root]).filter(h => !h.object.userData.actProp);
    return hs[0] || null;
  }
  function addProp(c, obj, parent) { (parent || W().scene).add(obj); obj.traverse(o => { o.userData.actProp = true; }); c.props.push(obj); return obj; }
  function region(p, point) {
    const root = p.model.root, loc = root.worldToLocal(point.clone()), hl = root.worldToLocal(p.headPos());
    if (loc.distanceTo(hl) < 0.42) return 'head';
    if (loc.z < -0.22) return 'rear';
    if (loc.y < 0.28) return 'leg';
    return 'body';
  }

  // ---------- HUD ----------
  function buildHud(c) {
    const h = document.createElement('div'); h.id = 'acthud';
    h.innerHTML = `<div class="ah-title">${c.def.title}</div><div class="ah-text"></div><div class="ah-bar"><b class="zone" style="display:none"></b><i></i><u style="display:none"></u></div>
      <div class="ah-row">${c.def.holdBtn ? `<button class="btn primary" id="ahhold">${c.def.holdBtn}</button>` : ''}${c.def.tapBtn ? `<button class="btn primary" id="ahtap">${c.def.tapBtn}</button>` : ''}<button class="btn ghost sm" id="ahx">✖ Stop</button></div>`;
    document.body.appendChild(h); c.hud = h;
    h.querySelector('#ahx').onclick = () => Act.cancel();
    const hb = h.querySelector('#ahhold');
    if (hb) { hb.onpointerdown = e => { e.preventDefault(); c.btnHold = true; }; hb.onpointerup = hb.onpointerleave = hb.onpointercancel = () => { c.btnHold = false; }; }
    const tb = h.querySelector('#ahtap'); if (tb) tb.onclick = () => c.def.tap && c.def.tap(c);
    document.body.classList.add('acting');
  }
  Act.text = (c, t) => { const el = c.hud && c.hud.querySelector('.ah-text'); if (el && el.innerHTML !== t) el.innerHTML = t; };
  Act.bar = (c, v, zone, marker) => {
    if (!c.hud) return; const b = c.hud.querySelector('.ah-bar');
    b.querySelector('i').style.width = Math.round(U.clamp(v, 0, 1) * 100) + '%';
    const z = b.querySelector('.zone'); if (zone) { z.style.display = ''; z.style.left = zone[0] * 100 + '%'; z.style.width = (zone[1] - zone[0]) * 100 + '%'; } else z.style.display = 'none';
    const u = b.querySelector('u'); if (marker !== undefined) { u.style.display = ''; u.style.left = U.clamp(marker, 0, 1) * 100 + '%'; } else u.style.display = 'none';
  };

  // ---------- lifecycle ----------
  Act.begin = function (p, def) {
    if (Act.cur) Act.end(false);
    if (!p || !p.model) return null;
    PS.ui.closeModal(true); PS.ui.photoMode && PS.ui.photo && PS.ui.photoMode(false);
    const c = { p, def, t: 0, props: [], d: {}, down: false, ptr: null, prog: 0, wasCtl: !!p.controlled };
    if (p.controlled) p.controlled = false;
    p.activity = true; p.state = 'idle'; p.target = null; p.onArrive = null; p.sitT = 0; p.zoomT = 0; p.jumpY = p.jumpY || 0;
    Act.cur = c; buildHud(c);
    if (G().pets.includes(p)) PS.game.select(p.d.id);
    const Wd = W();
    if (Wd.mode === 'island') {
      c.anchor = new THREE.Object3D(); c.anchor.position.copy(pos(p)); Wd.scene.add(c.anchor);
      Wd.cam.follow = def.followPet === false ? c.anchor : p.model.root;
      Wd.cam.dist = def.camDist || U.clamp(2.4 + sc(p) * 3, 2.6, 6.5); Wd.cam.pitch = def.pitch || 0.45;
    }
    try { def.start && def.start(c); } catch (e) { console.error(e); Act.end(false); return null; }
    return c;
  };
  Act.end = function (ok) {
    const c = Act.cur; if (!c) return; Act.cur = null;
    const p = c.p;
    try { c.def.cleanup && c.def.cleanup(c); } catch (e) { console.error(e); }
    c.props.forEach(o => o.parent && o.parent.remove(o));
    if (c.anchor && c.anchor.parent) c.anchor.parent.remove(c.anchor);
    if (c.hud) c.hud.remove(); document.body.classList.remove('acting');
    p.activity = false; p.lookAt = null; p.walkAnim = 0; p.runSpeed = 0; p.liftY = 0; p.sitT = 0;
    if (p.state === 'goto' || p.state === 'wander') { p.state = 'idle'; p.target = null; p.onArrive = null; }
    if (!ok) AN.clear(p);
    if (c.wasCtl && PS.walkMode && PS.walkMode.on && PS.walkMode.pet === p) { p.controlled = true; W().cam.follow = p.model.root; }
    else if (W().mode === 'island' && p.model) W().cam.follow = p.model.root;
    if (ok && c.def.finish) { try { c.def.finish(c); } catch (e) { console.error(e); } }
    PS.ui.renderPetPanel && PS.ui.renderPetPanel();
  };
  Act.cancel = function () { if (!Act.cur) return; const n = Act.cur.p.d.name; Act.end(false); PS.ui.toast(`Stopped — ${n} wanders off.`); };
  Act.update = function (dt, t) {
    AN.updateBits(dt);
    const c = Act.cur; if (!c) return;
    c.t += dt;
    if (!c.p.model || (!G().pets.includes(c.p) && !c.p.inClinic)) { Act.end(false); return; }
    c.hold = c.down || c.btnHold || c.keyHold;
    if (c.def.update) c.def.update(c, dt, t);
  };
  Act.pointer = function (type, e) {
    const c = Act.cur; if (!c) return false;
    if (type === 'down') { if (e.button !== 0) return false; c.down = true; }
    if (type === 'move' && (e.buttons & 2)) return false;
    if (type === 'up') { if (!c.down) return false; c.down = false; }
    c.ptr = { x: e.clientX, y: e.clientY };
    if (c.def.pointer) c.def.pointer(c, type, e);
    return type !== 'move' || c.down || !!c.def.hover;
  };
  window.addEventListener('keydown', e => {
    const c = Act.cur; if (!c || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return;
    if (e.key === ' ') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) { c.keyHold = true; if (c.def.tap) c.def.tap(c); } }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); Act.cancel(); }
  }, true);
  window.addEventListener('keyup', e => { if (e.key === ' ' && Act.cur) Act.cur.keyHold = false; }, true);

  // walk the pet somewhere and run cb on arrival (handles water pets)
  function go(p, v, cb, run) { p.runSpeed = run || 1; p.goTo(v.x, v.z, () => { p.runSpeed = 0; cb && cb(); }); }
  function finishAfter(c, sec, fn) { c.d.finishAt = c.t + sec; c.d.finishFn = fn; }
  function tickFinish(c) { if (c.d.finishAt && c.t >= c.d.finishAt) { const f = c.d.finishFn; c.d.finishAt = 0; if (f) f(); Act.end(true); return true; } return false; }

  // =================== FEED / WATER: pour into the bowl ===================
  function pourDef(p, kind, it) {
    const B = W().BOWLS, bx = B.x + (kind === 'food' ? -0.45 : 0.45), bowl = V3(bx, 0.2, B.z), spot = V3(bx, 0, B.z + 1.0);
    const color = kind === 'food' ? AN.foodColor(it) : '#8fdcff';
    const zone = [0.6, 0.85];
    return {
      title: kind === 'food' ? `${it.icon} Feeding ${E(p.d.name)}` : `💧 Fresh water for ${E(p.d.name)}`,
      holdBtn: kind === 'food' ? '🫳 Hold to pour' : '🫗 Hold to pour', followPet: false, camDist: 3.4, pitch: 0.55,
      start(c) {
        c.anchor.position.set(bx, 0.3, B.z + 0.4);
        c.d.fill = 0; c.d.phase = 'pour'; c.d.arrived = false;
        go(p, spot, () => { c.d.arrived = true; face(p, bx, B.z); p.sitT = 999; p.happyT = 1; });
        c.d.tool = addProp(c, kind === 'food' ? PR.bag(color) : PR.can()); c.d.tool.position.set(bx + 0.38, 0.85, B.z);
        if (kind === 'food') { c.d.mound = addProp(c, PR.mound(color)); c.d.mound.position.copy(bowl); }
        else { c.d.wb = W().waterInBowl; c.d.wy = c.d.wb.position.y; c.d.wb.position.y = 0.06; c.d.wb.scale.setScalar(0.75); }
        Act.text(c, `Hold the mouse (or Space) to pour ${kind === 'food' ? `<b>${E(it.name)}</b>` : 'water'} — let go in the <span class="g">green zone</span>!`);
        p.lookAt = bowl;
      },
      update(c, dt, t) {
        const tool = c.d.tool;
        if (c.d.phase === 'pour') {
          tool.rotation.z = U.lerp(tool.rotation.z, c.hold ? 1.25 : 0, dt * 8);
          if (c.hold) {
            c.d.poured = true; c.d.spawnT = (c.d.spawnT || 0) - dt;
            if (c.d.spawnT <= 0) {
              c.d.spawnT = kind === 'food' ? 0.05 : 0.03;
              const lip = tool.localToWorld(kind === 'food' ? V3(-0.13, 0.17, 0) : tool.userData.spout.clone());
              const vel = bowl.clone().sub(lip).setY(0).multiplyScalar(1.6);
              AN.bits(lip, color, 1, { vel, spread: 0.3, size: kind === 'food' ? 0.035 : 0.025, gravity: 9, life: 3, floor: 0.18 + c.d.fill * 0.08, alpha: kind === 'water' ? 0.85 : 0,
                onLand: b => { const inBowl = Math.hypot(b.mesh.position.x - bx, b.mesh.position.z - B.z) < 0.32; if (inBowl && c.d.fill < 1.05) { c.d.fill += kind === 'food' ? 0.022 : 0.018; return 'remove'; } c.d.spilt = (c.d.spilt || 0) + 1; b.floor = 0.02; b.life = 2; } });
              if (kind === 'water' && Math.random() < 0.3) sfx('pop');
            }
          } else if (c.d.poured && c.d.fill > 0.15 && !c.d.judged) {
            c.d.judged = true;
            const f = c.d.fill; c.d.perfect = f >= zone[0] && f <= zone[1];
            if (c.d.perfect) { PS.ui.toast('⭐ Perfect portion!'); W().burst(bowl.clone().setY(0.6), '⭐', 3); sfx('level'); }
            else if (f > zone[1]) PS.ui.toast(kind === 'food' ? 'Whoa, a bit much! Some spilled. 😅' : 'Splash! A little overfull. 💦');
            else PS.ui.toast('A small portion — that works too.');
            c.d.phase = 'wait';
          }
          Act.bar(c, c.d.fill, zone);
          if (kind === 'food') c.d.mound.scale.set(0.22, 0.001 + Math.min(1, c.d.fill) * 0.09, 0.22);
          else { c.d.wb.position.y = 0.06 + Math.min(1, c.d.fill) * 0.16; c.d.wb.scale.setScalar(0.75 + Math.min(1, c.d.fill) * 0.25); }
        }
        if (c.d.phase === 'wait') {
          tool.position.y = U.lerp(tool.position.y, 1.6, dt * 3); tool.rotation.z = U.lerp(tool.rotation.z, 0, dt * 5);
          if (c.d.arrived) { c.d.phase = 'eat'; c.d.eatT = 3.6; p.sitT = 0; p.doEat(3.6); Act.text(c, `${E(p.d.name)} is ${kind === 'food' ? 'eating' : 'lapping up the water'}… nom nom!`); sfx('eat'); }
          else Act.text(c, `${E(p.d.name)} is on the way…`);
        }
        if (c.d.phase === 'eat') {
          c.d.eatT -= dt; const k = U.clamp(c.d.eatT / 3.6, 0, 1);
          if (kind === 'food') c.d.mound.scale.y = 0.001 + Math.min(1, c.d.fill) * 0.09 * k;
          else c.d.wb.position.y = 0.06 + Math.min(1, c.d.fill) * 0.16 * (0.35 + 0.65 * k);
          if (Math.random() < dt * 6) AN.bits(mouth(p), color, 1, { up: 1, spread: 0.8, size: kind === 'food' ? 0.025 : 0.02, life: 0.8, alpha: kind === 'water' ? 0.8 : 0 });
          Act.bar(c, 1 - k);
          if (c.d.eatT <= 0 && p.state !== 'eat') {
            if (kind === 'food') G().act.feed(p, it.id, { instant: true }); else G().act.water(p, { instant: true });
            if (c.d.perfect) { G().addBond(p, 1); p.d.stats.fun = U.clamp(p.d.stats.fun + 5, 0, 100); }
            AN.pose(p, 'dance', 1.2); p.doHappy(1.5); voice(p);
            finishAfter(c, 1.2);
            c.d.phase = 'done';
          }
        }
        tickFinish(c);
      },
      cleanup(c) { if (c.d.wb) { c.d.wb.position.y = c.d.wy; c.d.wb.scale.setScalar(1); } }
    };
  }

  // water pets: sprinkle food on the pond
  function sprinkleDef(p, it) {
    const color = AN.foodColor(it), need = 5;
    return {
      title: `${it.icon} Feeding ${E(p.d.name)}`, hover: false, camDist: 4, pitch: 0.75,
      start(c) { c.d.pel = []; c.d.n = 0; Act.text(c, `Tap the water to drop <b>${E(it.name)}</b> — ${E(p.d.name)} will swim up and gobble it! (0/${need})`); },
      pointer(c, type) {
        if (type !== 'down') return;
        const g = ground(c, 0.3); if (!g) return; const P = W().POND;
        if (Math.hypot(g.x - P.x, g.z - P.z) > P.r - 0.4) { PS.ui.toast('Drop it in the pond! 🌊'); return; }
        if (c.d.pel.length >= 6) return;
        const b = AN.bits(V3(g.x, 0.45, g.z), color, 1, { vel: V3(0, -0.05, 0), spread: 0, size: 0.05, gravity: 0.25, floor: 0.08, life: 20, keep: true, flat: true })[0];
        if (b) c.d.pel.push(b); sfx('pop');
      },
      update(c, dt) {
        c.d.pel = c.d.pel.filter(b => b.life > 0);
        const tgt = c.d.pel[0];
        if (tgt && p.state !== 'eat') {
          const d = Math.hypot(tgt.mesh.position.x - pos(p).x, tgt.mesh.position.z - pos(p).z);
          if (d < 0.35) { tgt.life = 0; c.d.n++; p.doEat(0.6); W().burst(pos(p).clone().setY(0.5), '😋', 1); sfx('eat'); }
          else if (!p.target || Math.hypot(p.target.x - tgt.mesh.position.x, p.target.z - tgt.mesh.position.z) > 0.2) go(p, pondSpot(tgt.mesh.position.x, tgt.mesh.position.z, 0.5), null, 1.8);
        }
        Act.text(c, `Tap the water to drop food — ${E(p.d.name)} gobbles each piece! (${c.d.n}/${need})`); Act.bar(c, c.d.n / need);
        if (c.d.n >= need && !c.d.fin) { c.d.fin = true; G().act.feed(p, it.id, { instant: true }); p.doHappy(1.5); finishAfter(c, 0.8); }
        tickFinish(c);
      },
      cleanup(c) { c.d.pel.forEach(b => { b.life = 0; }); }
    };
  }

  // reptiles/amphibians/snakes (and pills): offer on tongs
  function tongsDef(p, it, onDone, title) {
    const color = it ? AN.foodColor(it) : '#ff6fa8';
    return {
      title: title || `${it.icon} Feeding ${E(p.d.name)}`, hover: true,
      start(c) {
        c.d.tool = addProp(c, PR.tongs(color)); c.d.tool.position.copy(front(p, 1.2)).setY(0.4);
        Act.text(c, `Move the tongs slowly to ${E(p.d.name)}'s mouth…`);
      },
      update(c, dt) {
        const tool = c.d.tool, m = mouth(p);
        if (c.ptr && !c.d.got) { const g = ground(c, m.y); if (g) { const tgt = V3(g.x, m.y, g.z); tool.position.lerp(tgt, Math.min(1, dt * 10)); } }
        p.lookAt = tool.position;
        const d = tool.position.distanceTo(m);
        Act.bar(c, c.d.got ? 1 : U.clamp(1 - (d - 0.2) / 2, 0, 1));
        if (!c.d.got && d < 0.22 + 0.25 * sc(p)) {
          c.d.got = true; face(p, tool.position.x, tool.position.z);
          AN.pose(p, 'strike', 0.45); tool.children[tool.children.length - 1].visible = false;
          setTimeout(() => { if (Act.cur === c) { p.doEat(1.4); sfx('eat'); } }, 250);
          Act.text(c, `Snap! ${E(p.d.name)} takes it. 😋`);
          finishAfter(c, 1.8, onDone);
        }
        tickFinish(c);
      }
    };
  }

  // =================== PLAY ===================
  function fetchDef(p, toy) {
    const need = 3, color = toy && toy.id === 'jolly_ball' ? '#e8403a' : '#c8e84a';
    return {
      title: `${toy ? toy.icon : '🎾'} Fetch with ${E(p.d.name)}`, camDist: 7, pitch: 0.7, followPet: false,
      start(c) {
        c.d.home = safeSpot(p, pos(p).x, pos(p).z); c.anchor.position.copy(c.d.home);
        c.d.ball = addProp(c, PR.ball(color)); c.d.ball.position.copy(front(p, 0.7)).setY(0.12);
        c.d.state = 'ready'; c.d.n = 0;
        const geo = new THREE.BufferGeometry().setFromPoints([V3(), V3()]);
        c.d.line = addProp(c, new THREE.Line(geo, new THREE.LineDashedMaterial({ color: 0xff6fa8, dashSize: 0.2, gapSize: 0.1 }))); c.d.line.visible = false;
        c.d.tgt = addProp(c, PR.marker('#ff6fa8')); c.d.tgt.visible = false;
        p.sitT = 999; AN.pose(p, 'bow', 1.4);
      },
      pointer(c, type) {
        const g = ground(c); if (!g) return;
        if (type === 'down' && c.d.state === 'ready') { c.d.aim = g.clone(); }
        if (!c.d.aim) return;
        const pull = c.d.aim.clone().sub(g); pull.y = 0; let len = Math.hypot(pull.x, pull.z) * 2.4; len = U.clamp(len, 0, 9);
        const tgt = c.d.ball.position.clone().add(pull.normalize().multiplyScalar(len)); tgt.y = 0;
        if (type === 'move') { c.d.line.visible = true; c.d.line.geometry.setFromPoints([c.d.ball.position.clone(), tgt.clone().setY(0.1)]); c.d.line.computeLineDistances(); c.d.tgt.visible = len > 1.5; c.d.tgt.position.copy(tgt).setY(0.05); c.d.tgt.scale.setScalar(0.25); }
        if (type === 'up') {
          c.d.line.visible = false; c.d.tgt.visible = false; c.d.aim = null;
          if (len < 1.5) { PS.ui.toast('Drag further back for a bigger throw!'); return; }
          const s = safeSpot(p, tgt.x, tgt.z);
          c.d.fly = { from: c.d.ball.position.clone(), to: s, k: 0, dur: 0.35 + len * 0.07, h: 0.6 + len * 0.22 };
          c.d.state = 'fly'; p.sitT = 0; sfx('pop'); voice(p);
          p.lookAt = s;
        }
      },
      update(c, dt, t) {
        const b = c.d.ball;
        if (c.d.state === 'fly') {
          const f = c.d.fly; f.k += dt / f.dur; const k = Math.min(1, f.k);
          b.position.lerpVectors(f.from, f.to, k); b.position.y = 0.12 + 4 * f.h * k * (1 - k); b.rotation.x += dt * 12;
          if (k > 0.35 && !c.d.chasing) { c.d.chasing = true; go(p, f.to, null, 1.9); }
          if (k >= 1) { c.d.state = 'land'; c.d.bounce = 0.5; W().burst(f.to.clone().setY(0.2), '💨', 2); }
        } else if (c.d.state === 'land') {
          c.d.bounce -= dt; b.position.y = 0.12 + Math.abs(Math.sin(c.d.bounce * 14)) * c.d.bounce * 0.4;
          if (p.state !== 'goto' && !c.d.grabbing) { c.d.grabbing = true; go(p, b.position, () => grab(), 1.9); }
          else if (p.state === 'goto' && p.target && Math.hypot(p.target.x - b.position.x, p.target.z - b.position.z) > 0.3) { c.d.grabbing = true; go(p, b.position, () => grab(), 1.9); }
        } else if (c.d.state === 'carry') {
          b.position.copy(mouth(p)); b.position.y -= 0.03;
        } else if (c.d.state === 'ready') b.position.y = U.lerp(b.position.y, 0.12, dt * 8);
        function grab() {
          if (Act.cur !== c) return;
          c.d.state = 'carry'; c.d.chasing = false; c.d.grabbing = false; p.lookAt = null; sfx('pop');
          go(p, c.d.home, () => {
            if (Act.cur !== c) return;
            c.d.state = 'ready'; c.d.n++; b.position.copy(front(p, 0.5)).setY(0.3);
            p.doHappy(1.5); p.sitT = 999; W().burst(p.headPos(), '💖', 2);
            if (c.d.n >= need) { finishAfter(c, 1.2, () => G().act.play(p, toy ? toy.id : null, { instant: true })); AN.pose(p, 'dance', 1.2); }
          }, 1.6);
        }
        Act.bar(c, c.d.n / need);
        Act.text(c, c.d.state === 'ready' ? `<b>Drag back</b> from the ball and let go to throw it! (${c.d.n}/${need} fetches)` : c.d.state === 'carry' ? `${E(p.d.name)} brings it back! 🐾` : `Go get it, ${E(p.d.name)}!`);
        tickFinish(c);
      }
    };
  }

  function chaseDef(p, toy, opt = {}) {
    const need = opt.need || 5, water = isWater(p);
    return {
      title: opt.title || `${toy ? toy.icon : '🪶'} Chase game with ${E(p.d.name)}`, hover: true, camDist: water ? 4.5 : 5.5, pitch: 0.7, followPet: false,
      start(c) {
        c.anchor.position.copy(pos(p)); c.d.n = 0; c.d.cool = 0;
        c.d.lure = addProp(c, water ? PR.marker('#ff6fa8') : PR.lure()); if (water) c.d.lure.scale.setScalar(0.15);
        c.d.lure.position.copy(front(p, 1.5)); c.d.lure.position.y = water ? 0.3 : 0;
        if (!water) { const v = safeSpot(p, c.d.lure.position.x, c.d.lure.position.z); c.d.lure.position.set(v.x, 0, v.z); } else { const v = pondSpot(c.d.lure.position.x, c.d.lure.position.z); c.d.lure.position.set(v.x, 0.3, v.z); }
        Act.text(c, water ? `Move your finger along the water — ${E(p.d.name)} follows it! (0/${need} boops)` : `Wiggle the lure with your mouse — ${E(p.d.name)} will stalk and pounce! (0/${need} catches)`);
      },
      update(c, dt, t) {
        const L = c.d.lure;
        if (c.ptr) { const g = ground(c, water ? 0.3 : 0); if (g) { const v = water ? pondSpot(g.x, g.z, 0.6) : safeSpot(p, g.x, g.z); L.position.x = U.lerp(L.position.x, v.x, Math.min(1, dt * 12)); L.position.z = U.lerp(L.position.z, v.z, Math.min(1, dt * 12)); } }
        if (!water) L.position.y = Math.abs(Math.sin(t * 6)) * 0.12; else L.rotation.z += dt * 2;
        c.anchor.position.lerp(V3(L.position.x, 0, L.position.z).lerp(pos(p), 0.5), dt * 2);
        p.lookAt = L.position; c.d.cool -= dt;
        const d = Math.hypot(L.position.x - pos(p).x, L.position.z - pos(p).z);
        if (c.d.cool <= 0 && d < 0.55 + 0.3 * sc(p)) {
          c.d.cool = 1.4; c.d.n++; face(p, L.position.x, L.position.z);
          if (water) { p.doHappy(1); W().burst(pos(p).clone().setY(0.6), '💖', 1); }
          else if (p.sp.body === 'snake' || p.sp.body === 'lizard') AN.pose(p, 'strike', 0.5);
          else AN.pose(p, 'pounce', 0.7, { power: p.variant.slow ? 2.5 : 4.2 });
          sfx('pop'); if (c.d.n % 2) voice(p);
          W().burst(L.position.clone().setY(0.3), water ? '🫧' : '✨', 2);
          if (c.d.n >= need) { finishAfter(c, 1, opt.onDone || (() => G().act.play(p, toy ? toy.id : null, { instant: true }))); }
        } else if (p.state !== 'goto' || !p.target || Math.hypot(p.target.x - L.position.x, p.target.z - L.position.z) > 0.4) {
          if (d > 0.5 && !p.pose) { const v = water ? pondSpot(L.position.x, L.position.z, 0.5) : L.position; go(p, v, null, d > 2 ? 1.7 : 1.1); }
        }
        Act.bar(c, c.d.n / need);
        Act.text(c, water ? `Move your finger along the water — ${E(p.d.name)} follows it! (${c.d.n}/${need})` : `Wiggle the lure — ${E(p.d.name)} stalks and pounces! (${c.d.n}/${need} catches)`);
        tickFinish(c);
      }
    };
  }

  function tugDef(p, toy) {
    return {
      title: `${toy.icon} Tug-of-war with ${E(p.d.name)}`, camDist: 3.5, pitch: 0.4,
      start(c) {
        c.d.rope = addProp(c, PR.rope()); c.d.rope.position.copy(front(p, 1.0)).setY(0.08); c.d.held = false; c.d.last = null;
        go(p, front(p, 0.5), () => { c.d.held = true; AN.pose(p, 'tug', 999); });
        Act.text(c, `${E(p.d.name)} grabs the rope… now <b>drag back and forth</b> to tug!`);
      },
      update(c, dt, t) {
        const r = c.d.rope;
        if (c.d.held) {
          const m = mouth(p); const end = c.d.pull || front(p, 1.0).setY(m.y - 0.02);
          r.position.lerpVectors(m, end, 0.5); r.rotation.y = p.heading + Math.PI / 2;
          if (c.down && c.ptr) { const g = ground(c, m.y); if (g) { const sp = c.d.last ? g.distanceTo(c.d.last) : 0; c.d.last = g; c.prog = Math.min(1, c.prog + sp * 0.12); c.d.pull = front(p, 0.95).lerp(g, 0.25); if (sp > 0.05 && Math.random() < 0.3) sfx('pop'); if (sp > 0.03) { pos(p).add(fwd(p).multiplyScalar(-sp * 0.02)); } } }
          else c.d.last = null;
          Act.bar(c, c.prog);
          if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; AN.clear(p); p.doHappy(2); voice(p); finishAfter(c, 1, () => G().act.play(p, toy.id, { instant: true })); }
        }
        tickFinish(c);
      }
    };
  }

  function forageDef(p, toy) {
    const need = 5;
    return {
      title: `${toy.icon} ${E(toy.name)} with ${E(p.d.name)}`, camDist: 3.6, pitch: 0.5,
      start(c) {
        const v = safeSpot(p, front(p, 1.1).x, front(p, 1.1).z);
        c.d.toy = addProp(c, PR.sprite(toy.icon, 0.55)); c.d.toy.position.copy(v); c.d.n = 0; c.d.treats = [];
        go(p, front(p, 0.4), () => { face(p, v.x, v.z); });
        Act.text(c, `Tap the ${E(toy.name)} to shake treats out! (0/${need})`);
      },
      pointer(c, type) {
        if (type !== 'down') return;
        const g = ground(c); if (!g || g.distanceTo(c.d.toy.position) > 1.2) return;
        c.d.wob = 0.6; sfx('pop');
        if (c.d.treats.length < 3) {
          const dir = Math.random() * 6.28;
          const b = AN.bits(c.d.toy.position.clone().setY(0.3), '#d98c4a', 1, { vel: V3(Math.cos(dir) * 1.2, 2.2, Math.sin(dir) * 1.2), spread: 0.2, size: 0.05, life: 20, keep: true })[0];
          if (b) c.d.treats.push(b);
        }
      },
      update(c, dt, t) {
        if (c.d.wob > 0) { c.d.wob -= dt; c.d.toy.rotation.z = Math.sin(c.d.wob * 30) * c.d.wob * 0.6; c.d.toy.position.y = Math.abs(Math.sin(c.d.wob * 15)) * 0.1; }
        c.d.treats = c.d.treats.filter(b => b.life > 0);
        const tr = c.d.treats.find(b => b.mesh.position.y < 0.05);
        if (tr && p.state !== 'eat') {
          const d = Math.hypot(tr.mesh.position.x - pos(p).x, tr.mesh.position.z - pos(p).z);
          if (d < 0.35 + 0.2 * sc(p)) { tr.life = 0; c.d.n++; face(p, tr.mesh.position.x, tr.mesh.position.z); p.doEat(0.8); sfx('eat'); if (c.d.n >= need) { finishAfter(c, 1.1, () => G().act.play(p, toy.id, { instant: true })); } }
          else if (p.state !== 'goto') go(p, tr.mesh.position, null, 1.2);
        } else if (!tr && p.state !== 'goto' && p.state !== 'eat') { face(p, c.d.toy.position.x, c.d.toy.position.z); p.lookAt = c.d.toy.position; }
        Act.bar(c, c.d.n / need); Act.text(c, `Tap the ${E(toy.name)} to shake treats out! (${c.d.n}/${need})`);
        tickFinish(c);
      },
      cleanup(c) { c.d.treats.forEach(b => { b.life = 0; }); }
    };
  }

  // tunnels, wheels, bells, nets, slides, basking rocks, hides…
  function toyDef(p, toy) {
    const need = 4, id = toy.id;
    return {
      title: `${toy.icon} ${E(toy.name)} with ${E(p.d.name)}`, camDist: 3.8, pitch: 0.45,
      start(c) {
        const v = safeSpot(p, front(p, 1.2).x, front(p, 1.2).z);
        c.d.toy = addProp(c, id === 'bask_rock' ? PR.lamp() : PR.sprite(toy.icon, id === 'tunnel' || id === 'rope_net' || id === 'slide_pool' ? 0.9 : 0.6)); c.d.toy.position.copy(v); c.d.n = 0; c.d.busy = 0;
        if (id === 'bask_rock') { c.d.rock = addProp(c, PR.sprite('🪨', 0.7)); c.d.rock.position.copy(v).add(V3(0.5, 0, 0)); }
        go(p, id === 'bask_rock' ? c.d.rock.position : v.clone().add(fwd(p).multiplyScalar(-0.5)), () => face(p, v.x, v.z));
        Act.text(c, id === 'bask_rock' ? `Tap the lamp to switch it on, then let ${E(p.d.name)} soak up the warmth.` : `Tap the ${E(toy.name)} to play! (0/${need})`);
      },
      pointer(c, type) {
        if (type !== 'down' || c.d.busy > 0 || p.state === 'goto') return;
        const g = ground(c); if (!g || g.distanceTo(c.d.toy.position) > 1.6) return;
        if (id === 'bask_rock') { if (!c.d.on) { c.d.on = true; c.d.toy.userData.bulb.material = AN.mat('#ffd23a'); sfx('click'); AN.pose(p, 'bask', 4.5); c.d.busy = 4.5; } return; }
        c.d.busy = 1.6; c.d.wob = 0.6; react(c); c.d.n++; sfx('pop');
        if (c.d.n >= need) finishAfter(c, 1.8, () => G().act.play(p, toy.id, { instant: true }));
      },
      update(c, dt, t) {
        if (c.d.busy > 0) c.d.busy -= dt;
        if (c.d.wob > 0) { c.d.wob -= dt; c.d.toy.rotation.z = Math.sin(c.d.wob * 30) * c.d.wob * 0.5; }
        if (id === 'wheel' && c.d.spin > 0) { c.d.spin -= dt; p.walkAnim = 1; c.d.toy.children[0].material.rotation += dt * 10; } else if (id === 'wheel') { p.walkAnim = 0; }
        if (c.d.climb > 0) { c.d.climb -= dt; p.liftY = Math.sin((1.6 - c.d.climb) / 1.6 * Math.PI) * 0.7; } else p.liftY = 0;
        if (id === 'bask_rock') {
          if (c.d.on) { c.prog = Math.min(1, c.prog + dt / 4.5); if (Math.random() < dt * 3) W().burst(p.headPos(), '☀️', 1); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; finishAfter(c, 0.3, () => G().act.play(p, toy.id, { instant: true })); } }
          Act.bar(c, c.prog);
        } else { Act.bar(c, c.d.n / need); Act.text(c, `Tap the ${E(toy.name)} to play! (${c.d.n}/${need})`); }
        tickFinish(c);
      }
    };
    function react(c) {
      const tp = c.d.toy.position;
      if (id === 'wheel') { c.d.spin = 1.5; W().burst(p.headPos(), '💨', 2); }
      else if (id === 'tunnel') { const far = tp.clone().add(tp.clone().sub(pos(p)).setY(0).normalize().multiplyScalar(0.8)); const back = pos(p).clone(); go(p, far, () => go(p, back, null, 1.8), 1.8); }
      else if (id === 'rope_net' || id === 'hide') { c.d.climb = 1.6; W().burst(p.headPos(), '🧗', 1); }
      else if (id === 'slide_pool') { p.jumpV = 4.5; setTimeout(() => { if (Act.cur === c) AN.bits(pos(p).clone().setY(0.2), '#8fdcff', 10, { up: 2.5, spread: 2, size: 0.03, alpha: 0.85 }); }, 600); }
      else if (id === 'bell' || id === 'mirror_board') { AN.pose(p, 'paw', 1.2, { wave: true }); W().burst(tp.clone().setY(0.7), id === 'bell' ? '🎶' : '✨', 2); }
      else U.pick([() => AN.pose(p, 'pounce', 0.7), () => p.spin(), () => AN.pose(p, 'bow', 1.2), () => { p.jumpV = 4; }])();
    }
  }

  // =================== PET (rub) ===================
  function rubDef(p) {
    return {
      title: `🤚 Petting ${E(p.d.name)}`, camDist: U.clamp(1.8 + sc(p) * 2.4, 2, 5), pitch: 0.35,
      start(c) { c.d.heartT = 0; Act.text(c, `<b>Click and drag</b> over ${E(p.d.name)} to give gentle pets.`); p.sitT = 999; },
      pointer(c, type) {
        if (type === 'down') c.d.last = null;
        if (type !== 'move' || !c.down) return;
        const h = hitPet(c, p); if (!h) { c.d.last = null; return; }
        const sp = c.d.last ? h.point.distanceTo(c.d.last) : 0; c.d.last = h.point.clone();
        c.prog = Math.min(1, c.prog + sp * 0.9 / sc(p));
        c.d.heartT -= sp; if (c.d.heartT <= 0) { c.d.heartT = 0.25 * sc(p); W().burst(h.point, region(p, h.point) === 'head' ? '💕' : '💗', 1); if (Math.random() < 0.25) voice(p); }
        if (!p.pose) AN.pose(p, 'lean', 1.4);
      },
      update(c) { Act.bar(c, c.prog); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; G().act.pet(p); AN.pose(p, 'roll', 1.2); finishAfter(c, 1.3); } tickFinish(c); }
    };
  }

  // =================== CLEAN ===================
  // scrub (foam) → rinse → shake-off; options tune it for each kind of animal
  function bathDef(p, item, o = {}) {
    const needFoam = o.foam === undefined ? 18 : o.foam;
    return {
      title: o.title || `🛁 Bath time for ${E(p.d.name)}`, camDist: U.clamp(1.9 + sc(p) * 2.6, 2.2, 5.5), pitch: 0.4,
      start(c) {
        c.d.foam = []; c.d.phase = needFoam ? 'scrub' : 'rinse'; c.d.rinse = 0;
        if (!o.noTub) { c.d.tub = addProp(c, PR.tub(o.tubColor)); c.d.tub.position.copy(pos(p)); c.d.tub.scale.setScalar(Math.max(0.8, sc(p) * 1.7)); }
        p.sitT = 999; if (!legless(p)) p.shiverT = 0.6;
        c.d.tool = addProp(c, PR.sprite(c.d.phase === 'scrub' ? (item ? item.icon : '🧽') : '🚿', 0.35)); c.d.tool.visible = false;
      },
      pointer(c, type) {
        if (type === 'down') c.d.last = null;
        const h = hitPet(c, p); c.d.tool.visible = !!h;
        if (h) c.d.tool.position.copy(h.point).add(V3(0, 0.05, 0)).add(W().camera.position.clone().sub(h.point).normalize().multiplyScalar(0.15));
        if (!c.down || !h) return;
        const sp = c.d.last ? h.point.distanceTo(c.d.last) : 0.05; c.d.last = h.point.clone();
        if (c.d.phase === 'scrub' && sp > 0.02 * sc(p)) {
          if (c.d.foam.length < needFoam + 6) {
            const f = new THREE.Mesh(PS.models.sphereGeo(), AN.mat('#ffffff', 0.92)); const s = (0.05 + Math.random() * 0.05) * Math.max(0.7, sc(p) * 1.5);
            const loc = p.model.root.worldToLocal(h.point.clone()); f.position.copy(loc); f.scale.setScalar(s / sc(p)); f.userData.actProp = true;
            p.model.root.add(f); c.d.foam.push(f); c.props.push(f); if (Math.random() < 0.3) W().burst(h.point, '🫧', 1);
          }
        }
        if (c.d.phase === 'rinse') {
          AN.bits(h.point.clone().add(V3(0, 0.35, 0)), '#8fdcff', 2, { vel: V3(0, -2, 0), spread: 0.5, size: 0.02, alpha: 0.85, life: 0.6 });
          c.d.foam = c.d.foam.filter(f => { const wp = f.getWorldPosition(V3()); if (wp.distanceTo(h.point) < 0.25 + 0.15 * sc(p)) { f.parent && f.parent.remove(f); return false; } return true; });
          c.d.rinse += sp;
        }
      },
      update(c, dt) {
        if (c.d.phase === 'scrub') {
          Act.text(c, `<b>Scrub</b>: drag over ${E(p.d.name)} to lather ${item ? E(item.name) : 'soap'} all over! 🫧`);
          Act.bar(c, c.d.foam.length / needFoam);
          if (c.d.foam.length >= needFoam) { c.d.phase = 'rinse'; c.d.tool.userData.sprite.material.map = W().emojiTex('🚿'); c.d.tool.userData.sprite.material.needsUpdate = true; sfx('pop'); }
        } else if (c.d.phase === 'rinse') {
          const left = c.d.foam.length, done = needFoam ? 1 - left / Math.max(1, needFoam) : c.d.rinse / (1.2 * sc(p) + 0.5);
          Act.text(c, `<b>Rinse</b>: drag the shower over ${E(p.d.name)} to wash ${needFoam ? 'all the suds' : ''} off! 🚿`); Act.bar(c, done);
          if (c.d.tub) c.d.tub.userData.water.material.color.lerp(new THREE.Color('#b8ecff'), 0.01);
          if ((needFoam && left === 0) || (!needFoam && done >= 1)) {
            c.d.foam.forEach(f => f.parent && f.parent.remove(f)); c.d.foam = [];
            c.d.tool.visible = false;
            if (o.noShake) { c.d.phase = 'done'; p.doHappy(1.5); finishAfter(c, 0.8, () => G().act.clean(p, item ? item.id : null, { instant: true })); }
            else {
              c.d.phase = 'shake'; p.sitT = 0; Act.text(c, `${E(p.d.name)} shakes off! Brrrr! 💦`);
              AN.pose(p, legless(p) ? 'dance' : 'shake', 1.6, { onTick: q => AN.bits(q.model.body.getWorldPosition(V3()).add(V3(0, 0.1, 0)), '#8fdcff', 2, { up: 1.5, spread: 4, size: 0.025, alpha: 0.85, life: 0.9 }) });
              finishAfter(c, 1.8, () => { G().act.clean(p, item ? item.id : null, { instant: true }); W().burst(p.headPos(), '✨', 4); });
            }
          }
        }
        tickFinish(c);
      }
    };
  }

  function brushDef(p, item) {
    return {
      title: `${item.icon} Brushing ${E(p.d.name)}`, camDist: U.clamp(1.8 + sc(p) * 2.4, 2, 5), pitch: 0.4,
      start(c) { c.d.tool = addProp(c, PR.brush()); c.d.tool.visible = false; p.sitT = 999; Act.text(c, `<b>Drag along</b> ${E(p.d.name)}'s coat to brush out loose fur.`); },
      pointer(c, type) {
        if (type === 'down') c.d.last = null;
        const h = hitPet(c, p); c.d.tool.visible = !!h;
        if (h) { c.d.tool.position.copy(h.point).add(W().camera.position.clone().sub(h.point).normalize().multiplyScalar(0.12)); c.d.tool.rotation.y = p.heading; }
        if (!c.down || !h) { c.d.last = null; return; }
        const sp = c.d.last ? h.point.distanceTo(c.d.last) : 0; c.d.last = h.point.clone();
        c.prog = Math.min(1, c.prog + sp * 0.7 / sc(p));
        const col = h.object.material && h.object.material.color ? '#' + h.object.material.color.getHexString() : '#d8c8b0';
        if (Math.random() < sp * 25) AN.bits(h.point, col, 1, { up: 0.6, spread: 0.8, size: 0.03, gravity: 1.2, life: 1.6 });
        if (!p.pose && Math.random() < 0.05) AN.pose(p, 'lean', 1.2);
      },
      update(c) { Act.bar(c, c.prog); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; AN.pose(p, 'shake', 1); finishAfter(c, 1.1, () => G().act.clean(p, item.id, { instant: true })); } tickFinish(c); }
    };
  }

  function pawsDef(p, item) {
    return {
      title: `${item.icon} ${item.id === 'hoof_kit' ? 'Hoof care' : 'Nail trim'} for ${E(p.d.name)}`, camDist: U.clamp(1.8 + sc(p) * 2.6, 2.2, 5.5), pitch: 0.3,
      start(c) {
        p.sitT = 0; c.d.left = p.model.legs.map((l, i) => i);
        c.d.marks = p.model.legs.map(() => addProp(c, PR.marker('#ffd23a')));
        Act.text(c, `Tap each <span class="g">glowing paw</span> to ${item.id === 'hoof_kit' ? 'pick out and comb' : 'trim'} it. Gently!`);
      },
      pointer(c, type) {
        if (type !== 'down' || p.pose) return;
        let best = -1, bd = 60;
        c.d.left.forEach(i => { const s = W().toScreen(c.d.marks[i].position); const d = Math.hypot(s.x - (c.ptr.x - W().renderer.domElement.getBoundingClientRect().left), s.y - (c.ptr.y - W().renderer.domElement.getBoundingClientRect().top)); if (d < bd) { bd = d; best = i; } });
        if (best < 0) return;
        c.d.left = c.d.left.filter(i => i !== best); c.d.marks[best].visible = false;
        AN.pose(p, 'paw', 1.0, { leg: best }); sfx('click');
        AN.bits(c.d.marks[best].position.clone().setY(0.1), item.id === 'hoof_kit' ? '#8a6a44' : '#f4efe4', 4, { up: 1, spread: 1, size: 0.02, life: 1 });
        W().burst(c.d.marks[best].position.clone().setY(0.4), '✨', 1);
      },
      update(c, dt, t) {
        p.model.legs.forEach((l, i) => { const w = l.getWorldPosition(V3()); c.d.marks[i].position.set(w.x, Math.max(0.03, pos(p).y + 0.03), w.z); c.d.marks[i].scale.setScalar((0.09 + Math.sin(t * 6) * 0.015) * Math.max(0.8, sc(p) * 1.5)); });
        const n = p.model.legs.length; Act.bar(c, (n - c.d.left.length) / n);
        if (!c.d.left.length && !c.d.fin) { c.d.fin = true; p.doHappy(1.5); finishAfter(c, 1.1, () => G().act.clean(p, item.id, { instant: true })); }
        tickFinish(c);
      }
    };
  }

  function dustDef(p, item) {
    const need = 3;
    return {
      title: `⏳ Dust bath for ${E(p.d.name)}`, camDist: U.clamp(1.8 + sc(p) * 3, 2.2, 4.5), pitch: 0.5,
      start(c) { c.d.tub = addProp(c, PR.tub('#e8d8b0')); c.d.tub.position.copy(pos(p)); c.d.tub.scale.setScalar(Math.max(0.7, sc(p) * 1.6)); c.d.n = 0; Act.text(c, `Tap the bath to sprinkle dust — ${E(p.d.name)} will roll in it! (0/${need})`); },
      pointer(c, type) {
        if (type !== 'down' || p.pose) return;
        AN.bits(pos(p).clone().add(V3(0, 0.6, 0)), '#efe4c8', 10, { vel: V3(0, -1, 0), spread: 1.2, size: 0.03, gravity: 2, life: 1.2 });
        AN.pose(p, 'roll', 1.2); c.d.n++; sfx('pop');
        setTimeout(() => { if (Act.cur === c) AN.bits(pos(p).clone().setY(0.2), '#e8d8b0', 12, { up: 1.2, spread: 2.2, size: 0.04, gravity: 1.5, life: 1.5, alpha: 0.7 }); }, 300);
        if (c.d.n >= need) finishAfter(c, 1.6, () => G().act.clean(p, item ? item.id : null, { instant: true }));
      },
      update(c) { Act.bar(c, c.d.n / need); Act.text(c, `Tap the bath to sprinkle dust — ${E(p.d.name)} rolls around! (${c.d.n}/${need})`); tickFinish(c); }
    };
  }

  // hold to spray / pour something around the pet (mister, fresh bedding)
  function sprayDef(p, item, o = {}) {
    return {
      title: o.title || `${item ? item.icon : '💦'} ${item ? E(item.name) : 'Misting'} — ${E(p.d.name)}`, holdBtn: o.btn || '💦 Hold to spray', camDist: U.clamp(2 + sc(p) * 3, 2.4, 5), pitch: 0.45,
      start(c) {
        c.d.tool = addProp(c, o.bedding ? PR.bag('#c8a070') : PR.mister());
        c.d.tool.position.copy(pos(p)).add(V3(0.6 * Math.max(1, sc(p) * 2), 0.6 + sc(p) * 0.5, 0.3));
        Act.text(c, o.text || `Hold the mouse (or Space) to mist ${E(p.d.name)} with a fine spray.`);
      },
      update(c, dt) {
        const tl = c.d.tool; if (!o.bedding) tl.lookAt(p.headPos());
        if (o.bedding) tl.rotation.z = U.lerp(tl.rotation.z, c.hold ? 1.2 : 0, dt * 8);
        if (c.hold && !c.d.fin) {
          c.prog = Math.min(1, c.prog + dt * 0.35);
          const from = tl.getWorldPosition(V3());
          if (o.bedding) AN.bits(from, U.pick(['#c8a070', '#a8885a', '#e0c890']), 1, { vel: V3((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2), spread: 0.5, size: 0.04, life: 8, keep: true, flat: true });
          else AN.bits(from, '#cfefff', 2, { vel: p.headPos().sub(from).multiplyScalar(2.2), spread: 0.7, size: 0.018, gravity: 2, alpha: 0.8, life: 0.8 });
          if (!o.bedding && Math.random() < dt * 2) p.doHappy(0.6);
        }
        Act.bar(c, c.prog);
        if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; p.doHappy(1.5); finishAfter(c, 0.8, o.onDone || (() => G().act.clean(p, item ? item.id : null, { instant: true }))); }
        tickFinish(c);
      }
    };
  }

  // aquatic pets: wipe algae off the pond, optionally pour conditioner
  function algaeDef(p, item) {
    return {
      title: `${item ? item.icon : '🧽'} Clean ${E(p.d.name)}'s water`, camDist: 5.5, pitch: 0.95, followPet: false,
      start(c) {
        const P = W().POND; c.anchor.position.set(P.x, 0.3, P.z); c.d.spots = [];
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * 6.28 + Math.random() * 0.5, r = 0.8 + Math.random() * (P.r - 1.5);
          const s = new THREE.Mesh(new THREE.CircleGeometry(1, 12), AN.mat('#5a8a3a', 0.85)); s.rotation.x = -Math.PI / 2; s.position.set(P.x + Math.cos(a) * r, 0.32, P.z + Math.sin(a) * r); s.scale.setScalar(0.3 + Math.random() * 0.15); s.userData.hp = 1;
          s.material = s.material.clone(); addProp(c, s); c.d.spots.push(s);
        }
        c.d.sponge = addProp(c, PR.sprite('🧽', 0.4)); c.d.sponge.visible = false;
        Act.text(c, '<b>Scrub</b>: drag over the green algae to wipe it away.');
      },
      pointer(c, type) {
        const g = ground(c, 0.32); c.d.sponge.visible = !!g; if (!g) return; c.d.sponge.position.copy(g);
        if (!c.down) return;
        c.d.spots.forEach(s => { if (s.userData.hp > 0 && Math.hypot(s.position.x - g.x, s.position.z - g.z) < s.scale.x + 0.2) { s.userData.hp -= 0.08; s.material.opacity = Math.max(0, s.userData.hp) * 0.85; if (Math.random() < 0.2) AN.bits(g.clone().setY(0.4), '#8fdcff', 1, { up: 1, size: 0.02, alpha: 0.8, life: 0.6 }); } });
      },
      update(c) {
        const left = c.d.spots.filter(s => s.userData.hp > 0).length; Act.bar(c, 1 - left / 8);
        if (!left && !c.d.fin) { c.d.fin = true; W().burst(W().POND && V3(W().POND.x, 0.8, W().POND.z), '✨', 5); p.doHappy(2); finishAfter(c, 0.8, () => G().act.clean(p, item ? item.id : null, { instant: true })); Act.text(c, `Sparkling! ${E(p.d.name)} zooms around happily.`); }
        tickFinish(c);
      }
    };
  }

  function lampDef(p, item) {
    return {
      title: `${item.icon} ${E(item.name)}`, camDist: 3.5, pitch: 0.4,
      start(c) { c.d.lamp = addProp(c, PR.lamp()); c.d.lamp.position.copy(pos(p)).add(V3(0.5, 0, 0)); Act.text(c, 'Tap the lamp to fit the fresh UVB bulb and switch it on.'); },
      pointer(c, type) { if (type === 'down' && !c.d.on) { c.d.on = true; c.d.lamp.userData.bulb.material = AN.mat('#c8a0ff'); sfx('click'); AN.pose(p, 'bask', 4); Act.text(c, `${E(p.d.name)} basks under the new UVB light. ☀️`); } },
      update(c, dt) { if (c.d.on) { c.prog = Math.min(1, c.prog + dt / 3.5); if (Math.random() < dt * 3) W().burst(p.headPos(), '☀️', 1); } Act.bar(c, c.prog); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; finishAfter(c, 0.3, () => G().act.clean(p, item.id, { instant: true })); } tickFinish(c); }
    };
  }

  // drag a tool onto the right part of the pet and hold it there (first aid, vet exams & treatments)
  function toolDef(p, o) {
    const hold = o.hold || 1.2;
    return {
      title: o.title, hover: true, camDist: o.camDist || U.clamp(1.8 + sc(p) * 2.4, 2, 5), pitch: 0.35,
      start(c) { c.d.tool = addProp(c, PR.sprite(o.icon, 0.38)); c.d.tool.visible = false; c.d.held = 0; Act.text(c, o.text); },
      pointer(c) {
        const h = hitPet(c, p); c.d.hit = h;
        if (h) { c.d.tool.visible = true; c.d.tool.position.copy(h.point).add(W().camera.position.clone().sub(h.point).normalize().multiplyScalar(0.18)); }
        else if (c.ptr) { const g = ground(c, 0.4); c.d.tool.visible = !!g; if (g) c.d.tool.position.copy(g); }
      },
      update(c, dt, t) {
        const h = c.d.hit, ok = h && (!o.region || o.region === 'any' || region(p, h.point) === o.region || (o.region === 'body' && region(p, h.point) !== 'head'));
        if (c.hold && ok && !c.d.fin) {
          c.d.held += dt; if (o.sweep) c.d.held += 0; if (Math.random() < dt * 5) W().burst(h.point, o.fx || '✨', 1);
          if (o.onHold) o.onHold(c, dt, t);
        } else if (c.hold && h && !ok && !c.d.warned) { c.d.warned = true; PS.ui.toast(`Try the ${({ head: 'head', rear: 'back end', leg: 'leg', body: 'body' })[o.region]} 👉`); setTimeout(() => { c.d.warned = false; }, 1500); }
        if (c.d.tool.visible) c.d.tool.userData.sprite.material.rotation = c.hold && ok ? Math.sin(t * 20) * 0.15 : 0;
        Act.bar(c, c.d.held / hold);
        if (c.d.held >= hold && !c.d.fin) { c.d.fin = true; sfx('level'); finishAfter(c, 0.4, o.onDone); }
        tickFinish(c);
      }
    };
  }

  // =================== TRICKS ===================
  // animate a named trick; returns its duration
  function trickAnim(p, name, c) {
    const n = name.toLowerCase();
    if (/spin|turn around|tunnel/.test(n)) { p.spin(); return 1.4; }
    if (/roll over|popcorn on cue/.test(n)) { AN.pose(p, 'roll', 1.3); return 1.4; }
    if (/play dead|play possum/.test(n)) { AN.pose(p, 'playdead', 2.4); return 2.5; }
    if (/shake paw|high five|fist bump|wave|lift hoof|present|hand-hold|step up|target touch|touch/.test(n)) { AN.pose(p, 'paw', 1.6, { wave: /wave|high five/.test(n) }); return 1.7; }
    if (/stand up|beg|bow/.test(n)) { AN.pose(p, /bow/.test(n) ? 'bow' : 'stand', 1.6); return 1.7; }
    if (/hoop|jump|hop|leap/.test(n)) {
      if (c && /hoop/.test(n)) { const h = addProp(c, PR.hoop()); h.userData.trickProp = true; h.position.copy(front(p, 0.9)); h.rotation.y = p.heading; h.scale.setScalar(Math.max(0.6, sc(p) * 1.6)); }
      AN.pose(p, 'pounce', 0.6, { power: 5 }); const f = front(p, 1.8); setTimeout(() => { if (p.model) go(p, f, null, 2); }, 250); return 1.6;
    }
    if (/fetch|basketball|ring|juggle|find|puzzle|stack|open|wash/.test(n)) {
      if (c) { const b = addProp(c, /stack|puzzle|open/.test(n) ? PR.sprite(/stack/.test(n) ? '🥤' : '🧩', 0.35) : PR.ball(/basket/.test(n) ? '#ff9f43' : '#c8e84a')); b.position.copy(front(p, 0.45)).setY(0.12); b.userData.trickProp = true; }
      AN.pose(p, /find|dig/.test(n) ? 'dig' : 'paw', 1.6, { wave: true }); return 1.7;
    }
    if (/sit|calm|lead|uncurl|come|station|follow|scale/.test(n)) { p.sitT = 1.6; if (/come|station|follow/.test(n)) p.jumpV = 2.5; return 1.6; }
    if (/dance|war dance|zoom|dash/.test(n)) { AN.pose(p, 'dance', 1.8); return 1.8; }
    if (/talk|whistle|sign|smile|kiss|teeth|mouth|thank/.test(n)) { AN.pose(p, 'nod', 1.5); voice(p); return 1.6; }
    if (/climb/.test(n)) { p.liftY = 0.6; setTimeout(() => { p.liftY = 0; }, 1300); return 1.5; }
    AN.pose(p, 'dance', 1.4); return 1.5;
  }
  Act.trickAnim = trickAnim;

  function trainDef(p) {
    const list = PS.TRICKS[p.d.species] || ['Come'], trick = list.find(tr => !p.d.tricks.includes(tr)) || U.pick(list), reps = 3;
    return {
      title: `🎓 Training "${E(trick)}"`, tapBtn: '🍪 Reward!', camDist: U.clamp(2.2 + sc(p) * 3, 2.4, 6), pitch: 0.4,
      start(c) { c.d.rep = 0; c.d.good = 0; c.d.state = 'cue'; c.d.t0 = 0; Act.text(c, `Watch ${E(p.d.name)} — click (or Space) to <b>reward</b> right as the trick lands!`); face(p, W().camera.position.x, W().camera.position.z); },
      tap(c) {
        if (c.d.state !== 'trick' || c.d.tapped) return; c.d.tapped = true;
        const k = (c.t - c.d.t0) / c.d.dur, ok = k >= 0.55 && k <= 1.05;
        if (ok) { c.d.good++; AN.bits(W().camera.position.clone().lerp(mouth(p), 0.85), '#d98c4a', 1, { vel: mouth(p).sub(W().camera.position.clone().lerp(mouth(p), 0.85)).multiplyScalar(3), spread: 0, gravity: 0, life: 0.35, size: 0.05 }); setTimeout(() => { if (Act.cur === c) { p.doEat(0.6); W().burst(p.headPos(), '⭐', 2); } }, 330); sfx('coin'); PS.ui.toast('🍪 Good timing!'); }
        else { W().burst(p.headPos(), '❓', 1); PS.ui.toast(k < 0.55 ? 'Too early!' : 'A bit late!'); }
      },
      pointer(c, type) { if (type === 'down') this.tap(c); },
      update(c, dt) {
        if (c.d.state === 'cue') {
          if (c.t - c.d.t0 > 0.9) { c.d.state = 'trick'; c.d.tapped = false; c.d.t0 = c.t; c.d.dur = trickAnim(p, trick, c); voice(p); W().burst(W().camera.position.clone().lerp(p.headPos(), 0.8), '🗣️', 1); }
        } else if (c.d.state === 'trick') {
          const k = (c.t - c.d.t0) / c.d.dur; Act.bar(c, (c.d.rep + Math.min(1, k)) / reps, null, k);
          c.hud.querySelector('.zone').style.display = ''; Object.assign(c.hud.querySelector('.zone').style, { left: '55%', width: '45%' });
          if (k > 1.15) {
            c.d.rep++; c.props.filter(o => o.userData.trickProp).forEach(o => o.parent && o.parent.remove(o));
            if (c.d.rep >= reps) {
              c.d.state = 'done'; const boost = c.d.good * 0.14 - (reps - c.d.good) * 0.03;
              finishAfter(c, 0.4, () => G().act.train(p, boost));
            } else { c.d.state = 'cue'; c.d.t0 = c.t; Act.text(c, `Rep ${c.d.rep + 1}/${reps} — reward when the trick lands! (${c.d.good} good)`); }
          }
        }
        tickFinish(c);
      }
    };
  }

  function performDef(p) {
    const tr = U.pick(p.d.tricks);
    return {
      title: `🎪 ${E(p.d.name)} performs "${E(tr)}"`, tapBtn: '👏 Cheer!', camDist: U.clamp(2.4 + sc(p) * 3, 2.6, 6), pitch: 0.35,
      start(c) { c.d.cheers = 0; face(p, W().camera.position.x, W().camera.position.z); Act.text(c, `Tap to cheer! Every cheer makes ${E(p.d.name)} prouder.`); c.d.dur = trickAnim(p, tr, c) + 0.6; W().burst(p.headPos().add(V3(0, 0.3, 0)), '🎪', 1); },
      tap(c) { c.d.cheers++; W().burst(p.headPos().add(V3((Math.random() - 0.5) * 0.6, 0.3, 0)), U.pick(['👏', '🎉', '⭐', '💖']), 1); sfx('pop'); },
      pointer(c, type) { if (type === 'down') this.tap(c); },
      update(c) {
        Act.bar(c, c.t / c.d.dur);
        if (c.t > c.d.dur && !c.d.fin) { c.d.fin = true; finishAfter(c, 0.1, () => { G().act.perform(p, tr); if (c.d.cheers >= 3) { G().addBond(p, 1); PS.ui.toast(`📣 ${c.d.cheers} cheers! ${p.d.name} beams with pride.`); } p.doHappy(2); }); }
        tickFinish(c);
      }
    };
  }

  // =================== public entry points (with the same checks as the instant actions) ===================
  const busy = p => p.state === 'eat' || p.activity;
  const busyMsg = p => { PS.ui.toast(`${p.d.name} is busy right now!`); };
  const FETCH = ['ball', 'jolly_ball'], CHASE = ['wand'], TUG = ['rope'], FORAGE = ['puzzle', 'foraging', 'dig_box', 'ice_block', 'lick_mat', 'chew_sticks', 'mirror_board'];

  Act.feed = function (p, id) {
    if (busy(p)) return busyMsg(p);
    const it = PS.ITEMS[id], g = G();
    if (!it || !PS.canEat(p.d.species, it) || !g.count(id) || (p.d.species === 'snake' && p.d.lastFedH !== undefined && g.state.hours - p.d.lastFedH < 24 && p.d.stats.hunger > 50)) return g.act.feed(p, id);
    if (p.inClinic || W().mode !== 'island') return g.act.feed(p, id);
    if (isWater(p)) return Act.begin(p, sprinkleDef(p, it));
    if (['snake', 'lizard', 'frog', 'turtle'].includes(p.sp.body)) return Act.begin(p, tongsDef(p, it, () => g.act.feed(p, id, { instant: true })));
    Act.begin(p, pourDef(p, 'food', it));
  };
  Act.water = function (p) {
    if (busy(p)) return busyMsg(p);
    if (isWater(p) || W().mode !== 'island') return G().act.water(p);
    if (['snake', 'lizard', 'frog'].includes(p.sp.body)) return Act.begin(p, sprayDef(p, null, { title: `💧 Water for ${E(p.d.name)}`, text: `Hold to mist droplets — ${E(p.d.name)} drinks them off the leaves.`, onDone: () => G().act.water(p, { instant: true }) }));
    Act.begin(p, pourDef(p, 'water'));
  };
  Act.play = function (p, toyId) {
    if (busy(p)) return busyMsg(p);
    const toy = toyId && PS.ITEMS[toyId];
    if (p.d.stats.energy < 8 || (toy && !PS.canUse(p.d.species, toy)) || W().mode !== 'island') return G().act.play(p, toyId);
    if (isWater(p)) return Act.begin(p, chaseDef(p, toy, { need: 4 }));
    if (!toy) {
      const fetcher = ['dog', 'fox', 'pig', 'pony', 'otter', 'rat', 'bird'].includes(p.d.species);
      return Act.begin(p, fetcher && p.d.species !== 'bird' ? fetchDef(p, null) : chaseDef(p, null));
    }
    if (FETCH.includes(toy.id)) return Act.begin(p, fetchDef(p, toy));
    if (CHASE.includes(toy.id)) return Act.begin(p, chaseDef(p, toy));
    if (TUG.includes(toy.id) && !legless(p)) return Act.begin(p, tugDef(p, toy));
    if (FORAGE.includes(toy.id)) return Act.begin(p, forageDef(p, toy));
    Act.begin(p, toyDef(p, toy));
  };
  Act.pet = function (p) {
    if (busy(p)) return busyMsg(p);
    if (W().mode !== 'island') return G().act.pet(p);
    if (isWater(p)) return Act.begin(p, chaseDef(p, null, { need: 3, title: `👆 Finger-follow with ${E(p.d.name)}`, onDone: () => G().act.pet(p) }));
    Act.begin(p, rubDef(p));
  };
  Act.clean = function (p, id) {
    if (busy(p)) return busyMsg(p);
    const it = id && PS.ITEMS[id], g = G();
    if (it && (!PS.canUse(p.d.species, it) || (!['brush', 'hoof_kit', 'nail_kit'].includes(id) && !g.count(id)))) return g.act.clean(p, id);
    if (W().mode !== 'island') return g.act.clean(p, id);
    const sp = p.d.species, name = E(p.d.name);
    if (!it) {
      if (isWater(p)) return Act.begin(p, algaeDef(p, null));
      if (sp === 'chinchilla' || sp === 'hamster') { PS.ui.toast('No water baths for this one — dust bath instead! ⏳'); return Act.begin(p, dustDef(p, null)); }
      if (p.sp.body === 'primate') return Act.begin(p, Object.assign(brushDef(p, { id: '_groom', icon: '🤲', name: 'Grooming' }), { title: `🤲 Social grooming with ${name}`, finish: null, update(c) { Act.bar(c, c.prog); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; p.doHappy(2); finishAfter(c, 0.8, () => g.act.clean(p, null, { instant: true })); } tickFinish(c); } }));
      if (sp === 'frog' || sp === 'axolotl') return Act.begin(p, bathDef(p, null, { foam: 0, noShake: true, title: `💧 Gentle rinse for ${name}`, tubColor: '#a8e8d8' }));
      if (sp === 'rabbit' || sp === 'guineapig') return Act.begin(p, bathDef(p, null, { foam: 8, noTub: true, noShake: true, title: `🧽 Spot-clean ${name}` }));
      if (['snake', 'lizard', 'turtle'].includes(p.sp.body)) return Act.begin(p, bathDef(p, null, { foam: 0, noShake: true, title: `🛁 Warm soak for ${name}` }));
      return Act.begin(p, bathDef(p, null));
    }
    if (id === 'shampoo') return Act.begin(p, bathDef(p, it, { foam: 24 }));
    if (id === 'brush') return Act.begin(p, brushDef(p, it));
    if ((id === 'nail_kit' || id === 'hoof_kit') && !legless(p)) return Act.begin(p, pawsDef(p, it));
    if (id === 'dust') return Act.begin(p, dustDef(p, it));
    if (id === 'tank_kit') return isWater(p) ? Act.begin(p, algaeDef(p, it)) : Act.begin(p, bathDef(p, it, { foam: 0, noShake: true, title: `🪣 Fresh water soak for ${name}` }));
    if (id === 'mister') return Act.begin(p, sprayDef(p, it));
    if (id === 'substrate') return Act.begin(p, sprayDef(p, it, { bedding: true, btn: '🫳 Hold to spread', text: `Hold to spread fresh bedding around ${name}.` }));
    if (id === 'uvb_lamp') return Act.begin(p, lampDef(p, it));
    if (id === 'vitamins') return Act.begin(p, tongsDef(p, null, () => g.act.clean(p, id, { instant: true }), `💊 Vitamins for ${name}`));
    Act.spots(p, { title: `${it.icon} ${E(it.name)}`, icon: it.icon, toolName: it.name.toLowerCase(), mode: 'hold', spots: ['coat'], hold: 1.2, onDone: () => g.act.clean(p, id, { instant: true }) });
  };
  Act.train = function (p) {
    if (busy(p)) return busyMsg(p);
    const s = p.d.stats; if (s.energy < 20 || s.hunger < 20 || W().mode !== 'island') return G().act.train(p);
    Act.begin(p, trainDef(p));
  };
  Act.perform = function (p) {
    if (busy(p)) return busyMsg(p);
    if (!p.d.tricks.length || Date.now() - p.lastSpin < 8000 || p.d.stats.energy < 10 || W().mode !== 'island') return G().act.perform(p);
    Act.begin(p, performDef(p));
  };

  // ---------- glowing-spot tools (vet exams, treatments, first aid) ----------
  // Spots float over the pet as labelled circles; the tool follows your mouse.
  // mode: 'hover' (just move over each spot) · 'hold' (press & hold on the spot) · 'rub' (press & scrub back and forth) · 'click'
  const SPOT = {
    eyes: { label: '👁️ Eyes', at: p => p.model.head.getWorldPosition(V3()).add(fwd(p).multiplyScalar(0.2 * sc(p))) },
    earL: { label: '👂 Left ear', at: p => p.model.headTop.getWorldPosition(V3()).add(V3(Math.cos(p.heading), 0, -Math.sin(p.heading)).multiplyScalar(0.14 * sc(p))) },
    earR: { label: '👂 Right ear', at: p => p.model.headTop.getWorldPosition(V3()).add(V3(Math.cos(p.heading), 0, -Math.sin(p.heading)).multiplyScalar(-0.14 * sc(p))) },
    ears: { label: '👂 Ears', at: p => p.model.headTop.getWorldPosition(V3()) },
    mouth: { label: '👄 Mouth', at: p => p.model.head.getWorldPosition(V3()).add(fwd(p).multiplyScalar(0.28 * sc(p))).add(V3(0, -0.06 * sc(p), 0)) },
    chest: { label: '💓 Chest', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().lerp(h, 0.45).setY(r.y + (h.y - r.y) * 0.5); } },
    coat: { label: '🧥 Coat / back', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().add(fwd(p).multiplyScalar(-0.1 * sc(p))).setY(r.y + (h.y - r.y) * 0.8); } },
    rear: { label: '🍑 Back end', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().add(fwd(p).multiplyScalar(-0.42 * sc(p))).setY(r.y + (h.y - r.y) * 0.5); } },
    paw: { label: '🐾 Front leg', at: p => { const l = p.model.legs && p.model.legs[0]; if (!l || legless(p)) return pos(p).clone().add(fwd(p).multiplyScalar(0.15 * sc(p))).setY(pos(p).y + 0.1 * sc(p)); const w = l.getWorldPosition(V3()); return w.setY(pos(p).y + (w.y - pos(p).y) * 0.45); } },
    front: { label: '◀ Front', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().lerp(h, 0.7).setY(r.y + (h.y - r.y) * 0.6); } },
    middle: { label: '⬛ Middle', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().setY(r.y + (h.y - r.y) * 0.55); } },
    back: { label: '▶ Back', at: p => SPOT.rear.at(p) },
    whole: { label: '⬇️ Patient', at: p => { const r = pos(p), h = p.model.head.getWorldPosition(V3()); return r.clone().lerp(h, 0.3).setY(r.y + (h.y - r.y) * 0.5); } }
  };
  function spotsDef(p, o) {
    const spots = o.spots.map(id => ({ id, label: SPOT[id].label, at: SPOT[id].at, k: 0, done: false }));
    const verb = { hover: 'Move', hold: 'Click and hold', rub: 'Click and scrub back and forth', click: 'Click' }[o.mode];
    return {
      title: o.title, hover: true, camDist: o.camDist || U.clamp(1.8 + sc(p) * 2.4, 2, 5), pitch: 0.35,
      start(c) {
        c.d.spots = spots; c.d.last = null;
        const lay = document.createElement('div'); lay.id = 'vspots';
        lay.innerHTML = spots.map((s, i) => `<div class="vspot" data-i="${i}"><b>${s.label}</b><i></i></div>`).join('') + `<div id="toolcursor">${o.icon}</div>`;
        document.body.appendChild(lay); c.d.lay = lay; document.body.classList.add('toolmode');
        c.d.mv = e => { c.ptr = { x: e.clientX, y: e.clientY }; const tc = lay.querySelector('#toolcursor'); tc.style.left = e.clientX + 'px'; tc.style.top = e.clientY + 'px'; };
        window.addEventListener('pointermove', c.d.mv);
        if (o.onStart) o.onStart(c);
      },
      pointer(c, type) {
        if (type === 'down' && o.mode === 'click') { const s = nearSpot(c); if (s) complete(c, s); else PS.ui.toast(`Click on the glowing circle 👉 ${spots.find(x => !x.done).label}`); }
        if (type === 'down' && o.mode !== 'click' && o.mode !== 'hover' && !nearSpot(c)) PS.ui.toast(`Aim for the glowing circle: ${spots.find(x => !x.done).label}`);
      },
      update(c, dt, t) {
        const rect = W().renderer.domElement.getBoundingClientRect();
        spots.forEach((s, i) => { const sp = W().toScreen(s.at(p)); s.sx = rect.left + sp.x; s.sy = rect.top + sp.y; const el = c.d.lay.querySelector(`[data-i="${i}"]`); el.style.left = s.sx + 'px'; el.style.top = s.sy + 'px'; el.style.display = sp.vis ? '' : 'none'; el.classList.toggle('done', s.done); el.style.setProperty('--p', Math.round(s.k * 100) + '%'); });
        const s = nearSpot(c); spots.forEach(x => c.d.lay.querySelector(`[data-i="${spots.indexOf(x)}"]`).classList.toggle('active', x === s));
        const tc = c.d.lay.querySelector('#toolcursor'); tc.classList.toggle('busy', !!(s && (o.mode === 'hover' || c.hold)));
        if (s && !c.d.fin) {
          let add = 0;
          if (o.mode === 'hover') add = dt / (o.dwell || 0.7);
          else if (o.mode === 'hold' && c.hold) add = dt / (o.hold || 1.2);
          else if (o.mode === 'rub' && c.down && c.ptr) { if (c.d.last) add = Math.hypot(c.ptr.x - c.d.last.x, c.ptr.y - c.d.last.y) / (o.rub || 500); c.d.last = { x: c.ptr.x, y: c.ptr.y }; }
          if (add > 0) { s.k = Math.min(1, s.k + add); if (o.tick) o.tick(c, s, dt, t); if (Math.random() < dt * 6) W().burst(s.at(p), o.fx || '✨', 1); if (s.k >= 1) complete(c, s); }
        }
        if (!c.down) c.d.last = null;
        const done = spots.filter(x => x.done).length, cur = spots.find(x => !x.done);
        const k = (done + (cur ? cur.k : 0)) / spots.length;
        Act.bar(c, k);
        Act.text(c, (cur ? `<b>${verb}</b> the ${o.icon} ${o.toolName || 'tool'} ${o.mode === 'hover' ? 'over' : 'on'} the glowing circle: <b>${cur.label}</b>${spots.length > 1 ? ` <small>(${done}/${spots.length})</small>` : ''}` : (o.doneText || 'Done!'))
          + (o.readout ? `<div class="readout">${o.readout(c, k)}</div>` : ''));
        tickFinish(c);
      },
      cleanup(c) { if (c.d.lay) c.d.lay.remove(); window.removeEventListener('pointermove', c.d.mv); document.body.classList.remove('toolmode'); }
    };
    function nearSpot(c) {
      if (!c.ptr) return null;
      const cur = spots.filter(x => !x.done); let best = null, bd = o.radius || 55;
      cur.forEach(x => { const d = Math.hypot(c.ptr.x - x.sx, c.ptr.y - x.sy); if (d < bd) { bd = d; best = x; } });
      return best;
    }
    function complete(c, s) {
      if (s.done) return; s.done = true; s.k = 1; sfx('pop'); W().burst(s.at(p), '✅', 1);
      if (o.onSpot) o.onSpot(c, s);
      if (spots.every(x => x.done) && !c.d.fin) { c.d.fin = true; sfx('level'); finishAfter(c, o.wait || 0.6, o.onDone); }
    }
  }
  Act.spots = (p, o) => Act.begin(p, spotsDef(p, o));

  // comfort / pet a patient (also works in the clinic)
  Act.comfort = function (p, done) {
    const d = rubDef(p);
    d.title = `🤚 Comfort ${E(p.d.name)}`;
    d.update = function (c) { Act.bar(c, c.prog); if (c.prog >= 1 && !c.d.fin) { c.d.fin = true; p.doHappy(2); AN.pose(p, 'lean', 1.2); finishAfter(c, 1, done); } tickFinish(c); };
    return Act.begin(p, d);
  };

  // ---------- vet exams: every tool has a clear, physical action ----------
  function examCfg(toolId, P) {
    const p = P.pet, wild = !legless(p);
    const beat = (c, k) => `<span class="beat" style="animation-duration:${(60 / (P.vit.hr || 100)).toFixed(2)}s">♥</span> ${k < 1 ? 'Listening… lub-dub, lub-dub' : `Heart rate: <b>${P.vit.hr} bpm</b>`}`;
    const C = {
      look: { mode: 'hover', spots: ['eyes', 'ears', 'coat', 'paw'], toolName: 'magnifier', dwell: 0.6, doneText: 'Visual exam complete — check the notes!', fx: '🔍' },
      steth: { mode: 'hold', spots: ['chest'], hold: 1.8, toolName: 'stethoscope', readout: beat, fx: '💓', tick: (c, s, dt) => { c.d.bt = (c.d.bt || 0) - dt; if (c.d.bt <= 0) { c.d.bt = 60 / (P.vit.hr || 100); sfx('click'); } } },
      thermo: { mode: 'hold', spots: ['rear'], hold: 1.6, toolName: 'thermometer', readout: (c, k) => `🌡️ <b>${(35 + (parseFloat(P.vit.temp) - 35) * Math.min(1, k)).toFixed(1)}°C</b>${k >= 1 ? ' ✔' : '…'}`, onStart: () => { if (p.d.trait !== 'brave') p.shiverT = 1.5; } },
      otoscope: { mode: 'hold', spots: ['earL', 'earR'], hold: 0.9, toolName: 'ear scope', fx: '🔦' },
      mouth: { mode: 'hold', spots: ['mouth'], hold: 1.2, toolName: 'light', onStart: () => AN.pose(p, 'nod', 3), readout: () => 'Say "aah"! 👄' },
      xray: { mode: 'hover', spots: ['front', 'middle', 'back'], dwell: 0.5, toolName: 'X-ray scanner', fx: '🦴', readout: (c, k) => `<span class="xr" style="--k:${Math.round(k * 100)}%">☢️ Scanning ${Math.round(k * 100)}%</span>` },
      blood: { mode: 'hold', spots: [wild ? 'paw' : 'middle'], hold: 1.3, toolName: 'needle', fx: '🩸', onStart: () => { p.shiverT = 1.2; }, readout: (c, k) => `🧪 Sample: ${Math.round(k * 100)}%` },
      skin: { mode: 'rub', spots: ['coat'], rub: 450, toolName: 'skin scraper', fx: '🧫' },
      scale: { mode: 'click', spots: ['whole'], toolName: 'scale', doneText: 'Weighed!', readout: (c) => c.d.w !== undefined ? `⚖️ <b>${c.d.w.toFixed(1)} kg</b>` : '⚖️ 0.0 kg', onSpot: (c) => { const target = parseFloat(P.vit.wt); c.d.w = 0; const r0 = pos(p).y; let k = 0; const iv = setInterval(() => { k += 0.08; c.d.w = target * Math.min(1, k); if (p.model) p.model.root.position.y = r0 + Math.sin(Math.min(1, k) * Math.PI) * 0.25; if (k >= 1) { clearInterval(iv); if (p.model) p.model.root.position.y = r0; } }, 50); }, wait: 1.1 },
      water: { mode: 'click', spots: ['whole'], toolName: 'test strip', doneText: 'Strip changed colour — results noted!', readout: (c) => c.d.dip ? '🟩🟨🟥 reading…' : 'Dip the strip next to the patient', onSpot: (c) => { c.d.dip = true; AN.bits(pos(p).clone().add(V3(0, 0.3, 0)), '#8fdcff', 6, { up: 1, spread: 0.8, size: 0.02, alpha: 0.8 }); }, wait: 1 }
    };
    return C[toolId] || { mode: 'hold', spots: ['whole'], hold: 1, toolName: 'tool' };
  }
  function treatCfg(id) {
    const s = id.toLowerCase();
    if (/ear/.test(s)) return { mode: 'hold', spots: ['earL', 'earR'], hold: 0.8, verbText: 'drops' };
    if (/dental|teeth/.test(s)) return { mode: 'rub', spots: ['mouth'], rub: 400 };
    if (/flea|antifungal|wash|mite|sunscreen|shell|bath|skin/.test(s)) return { mode: 'rub', spots: ['coat', 'rear'], rub: 380 };
    if (/fluid|inject|vacc|vit_c|calcium/.test(s)) return { mode: 'hold', spots: ['paw'], hold: 1.4 };
    if (/splint|hoof|foot|nail/.test(s)) return { mode: 'hold', spots: ['paw'], hold: 1.6 };
    if (/antibiotic|laxative|pea|diet|fast|gut|plan|motility/.test(s)) return { mode: 'click', spots: ['mouth'] };
    return { mode: 'hold', spots: ['whole'], hold: 1.4 };
  }
  function wrapVet() {
    const Vt = PS.vetMode; if (!Vt || Vt._wrapped) return; Vt._wrapped = true;
    const exam = Vt.exam, treat = Vt.treat;
    Vt.exam = function (toolId) {
      const P = Vt.patient; if (!P || P.examined[toolId] || Act.cur) return exam(toolId);
      const tool = PS.VET_TOOLS.find(t => t.id === toolId), cfg = examCfg(toolId, P);
      Act.spots(P.pet, Object.assign({ title: `${tool.icon} ${tool.name}`, icon: tool.icon, onDone: () => { exam(toolId); } }, cfg));
    };
    Vt.treat = function (id) {
      const P = Vt.patient; if (!P || !P.cond || id !== P.cond.treatment || Act.cur) return treat(id);
      const t = PS.VET_TREATMENTS[id];
      Act.spots(P.pet, Object.assign({ title: `${t.icon} ${t.name}`, icon: t.icon, toolName: t.name.toLowerCase(), fx: '💚', doneText: 'Treatment given! 💚', onDone: () => treat(id) }, treatCfg(id)));
    };
  }
  if (PS.vetMode) wrapVet(); else document.addEventListener('DOMContentLoaded', wrapVet);
  Act.wrapVet = wrapVet;

  // ---------- kitchen: toss ingredients in, stir, plate ----------
  Act.cook = function (r, times, done) {
    const g = G(); if (!g.canCook(r)) { g.cook(r); return; }
    const ings = []; Object.entries(r.ingredients).forEach(([id, n]) => { for (let i = 0; i < n; i++) ings.push(id); });
    PS.ui.modal(`👩‍🍳 Cooking ${r.icon} ${E(r.name)}`, `<div class="cookstage">
        <p class="ck-msg" id="ckmsg">Tap each ingredient to toss it into the pot!</p>
        <div class="ck-ings" id="ckings">${ings.map((id, i) => `<button class="ck-ing" data-i="${i}" title="${E(PS.ITEMS[id].name)}">${PS.ITEMS[id].icon}</button>`).join('')}</div>
        <div class="ck-pot" id="ckpot"><div class="ck-in" id="ckin"></div><div class="ck-spoon" id="ckspoon">🥄</div><div class="ck-potem">🍲</div><div class="ck-steam" id="cksteam"></div></div>
        <div class="ah-bar ck-bar"><i id="ckbar"></i></div>
        <button class="btn primary" id="ckplate" style="display:none">🍽️ Plate it!</button></div>`, root => {
      let added = 0, phase = 'toss', ang = 0, lastA = null; const pot = root.querySelector('#ckpot'), bar = root.querySelector('#ckbar'), msg = root.querySelector('#ckmsg');
      root.querySelectorAll('.ck-ing').forEach(b => b.onclick = () => {
        if (b.disabled) return; b.disabled = true; const fly = b.cloneNode(true); fly.classList.add('ck-fly');
        const a = b.getBoundingClientRect(), t = pot.getBoundingClientRect();
        Object.assign(fly.style, { left: a.left + 'px', top: a.top + 'px' }); document.body.appendChild(fly);
        requestAnimationFrame(() => Object.assign(fly.style, { left: (t.left + t.width / 2 - 20) + 'px', top: (t.top + t.height * 0.3) + 'px', transform: 'scale(.6) rotate(220deg)', opacity: '.2' }));
        setTimeout(() => { fly.remove(); const s = document.createElement('span'); s.textContent = b.textContent; s.style.left = (15 + Math.random() * 60) + '%'; root.querySelector('#ckin').appendChild(s); }, 450);
        b.style.visibility = 'hidden'; added++; PS.audio && PS.audio.sfx('pop'); bar.style.width = (added / ings.length * 50) + '%';
        if (added >= ings.length) { phase = 'stir'; msg.innerHTML = '<b>Stir!</b> Drag around the pot in circles. 🌀'; pot.classList.add('stir'); }
      });
      const mv = e => {
        if (phase !== 'stir') return; const t = pot.getBoundingClientRect(), cx = t.left + t.width / 2, cy = t.top + t.height / 2;
        const a = Math.atan2(e.clientY - cy, e.clientX - cx); const sp = root.querySelector('#ckspoon');
        sp.style.left = (e.clientX - t.left - 14) + 'px'; sp.style.top = (e.clientY - t.top - 14) + 'px';
        if (lastA !== null && (e.buttons || e.pointerType === 'touch')) { let d = a - lastA; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; ang += Math.abs(d); root.querySelector('#ckin').style.transform = `rotate(${ang * 40}deg)`; }
        lastA = a; const k = Math.min(1, ang / (Math.PI * 2 * 3)); bar.style.width = (50 + k * 50) + '%';
        root.querySelector('#cksteam').style.opacity = k;
        if (k >= 1) { phase = 'plate'; msg.innerHTML = 'Smells amazing! 😋'; root.querySelector('#ckplate').style.display = ''; pot.classList.remove('stir'); PS.audio && PS.audio.sfx('level'); }
      };
      pot.addEventListener('pointermove', mv); pot.addEventListener('pointerdown', e => { lastA = null; pot.setPointerCapture(e.pointerId); mv(e); });
      root.querySelector('#ckplate').onclick = () => { let n = 0; for (let i = 0; i < times; i++) if (g.cook(r)) n++; PS.audio && PS.audio.sfx('eat'); if (done) done(n); };
    }, { onClose: () => done && done(0) });
  };
})();
