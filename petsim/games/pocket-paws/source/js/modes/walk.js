// Walk-as-your-pet mode: third-person control of one of your pets on the island.
// WASD / arrows move (camera-relative), Shift runs, Space jumps (or flies / splashes),
// E sniffs & interacts, Q calls other pets over, X sits, Z naps, Tab switches pet, Esc pauses.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const Wk = PS.walkMode = { on: false, pet: null };
  const keys = {};
  let joy = { x: 0, y: 0 }, hud = null, promptT = 0, dist = 0, lastNear = null;

  const NO_JUMP = ['snake', 'turtle'];
  const BIG_HOP = ['rabbit', 'frog', 'squirrel', 'chinchilla', 'lemur', 'monkey', 'mouse', 'hamster', 'guineapig'];
  const isWater = p => p.sp.habitat === 'water';

  Wk.canWalk = () => !!(PS.game.state && PS.game.state.mode !== 'vet' && PS.world.mode === 'island' && PS.game.pets.length);

  Wk.start = function (pet) {
    if (!pet || !Wk.canWalk()) return;
    if (Wk.on) Wk.stop(true);
    PS.ui.photoMode(false);
    Wk.on = true; Wk.pet = pet; pet.controlled = true;
    pet.state = 'idle'; pet.target = null; pet.onArrive = null; pet.sitT = 0; pet.zoomT = 0; pet.flying = false;
    pet.jumpY = 0; pet.jumpV = 0; pet.ctl = { sit: false, nap: false, climb: false, fly: false, speed: 0 };
    PS.game.select(pet.d.id);
    const c = PS.world.cam; c.follow = pet.model.root; c.dist = U.clamp(2.6 + pet.model.scale * 3.2, 2.8, 7); c.pitch = 0.32;
    c.yaw = pet.heading + Math.PI;
    document.body.classList.add('walking');
    buildHud(); PS.audio && PS.audio.voice(pet.d.species);
    PS.ui.toast(`🐾 You are now ${pet.d.name}! Explore the island.`);
    PS.game.stat('walks');
  };
  Wk.stop = function (silent) {
    if (!Wk.on) return;
    const p = Wk.pet; Wk.on = false; Wk.pet = null;
    if (p) { p.controlled = false; p.state = 'idle'; p.timer = 2; p.jumpY = 0; p.flying = false; }
    Object.keys(keys).forEach(k => keys[k] = false); joy.x = joy.y = 0;
    document.body.classList.remove('walking');
    if (hud) { hud.remove(); hud = null; }
    PS.world.cam.follow = p && p.model ? p.model.root : null;
    if (!silent) PS.ui.toast('👋 Back to caretaker view.');
    PS.game.save();
  };
  Wk.next = function () {
    const ps = PS.game.pets; if (!Wk.on || ps.length < 2) return;
    Wk.start(ps[(ps.indexOf(Wk.pet) + 1) % ps.length]);
  };

  // ---------- input ----------
  const MOVE = { w: 'f', arrowup: 'f', s: 'b', arrowdown: 'b', a: 'l', arrowleft: 'l', d: 'r', arrowright: 'r' };
  window.addEventListener('keydown', e => {
    if (!Wk.on || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return;
    if (document.querySelector('#modal-root.open') || PS.paused || (PS.activity && PS.activity.cur)) return;
    const k = e.key.toLowerCase();
    let used = true;
    if (MOVE[k]) keys[MOVE[k]] = true;
    else if (k === 'shift') keys.run = true;
    else if (k === ' ') { if (!e.repeat) Wk.jump(); }
    else if (k === 'e') { if (!e.repeat) Wk.interact(); }
    else if (k === 'q') { if (!e.repeat) Wk.call(); }
    else if (k === 'x') { if (!e.repeat) Wk.sit(); }
    else if (k === 'z') { if (!e.repeat) Wk.nap(); }
    else if (k === 'tab') Wk.next();
    else used = false;
    if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  window.addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    if (MOVE[k]) keys[MOVE[k]] = false; if (k === 'shift') keys.run = false;
  }, true);
  window.addEventListener('blur', () => Object.keys(keys).forEach(k => keys[k] = false));

  // ---------- actions ----------
  Wk.jump = function () {
    const p = Wk.pet; if (!p) return; const c = p.ctl;
    c.sit = false; c.nap = false;
    if (c.climb) { c.climb = false; p.state = 'idle'; return; }
    if (p.sp.body === 'bird') { c.fly = !c.fly; PS.ui.toast(c.fly ? '🕊️ Flying! Space again to land.' : '🪶 Landed.'); return; }
    if (NO_JUMP.includes(p.d.species)) { PS.world.burst(p.headPos(), p.d.species === 'turtle' ? '🐢' : '〰️', 1); return; }
    if (p.jumpY > 0.02) return;
    p.jumpV = isWater(p) ? 4.6 : BIG_HOP.includes(p.d.species) || p.sp.hopper ? 5.4 : 4.2;
    if (p.variant.slow) p.jumpV *= 0.6;
    PS.audio && PS.audio.sfx('pop');
    if (isWater(p)) PS.world.burst(p.model.root.position.clone(), '💦', 2);
  };
  Wk.sit = function () { const c = Wk.pet && Wk.pet.ctl; if (!c) return; c.nap = false; c.sit = !c.sit; };
  Wk.nap = function () {
    const p = Wk.pet; if (!p) return; const c = p.ctl; c.sit = false; c.nap = !c.nap;
    if (c.nap) PS.ui.toast(`💤 ${p.d.name} curls up for a nap. Move to wake up.`);
  };
  Wk.call = function () {
    const p = Wk.pet; if (!p) return;
    PS.audio && PS.audio.voice(p.d.species);
    PS.world.burst(p.headPos(), '🎵', 3);
    const pos = p.model.root.position; let n = 0;
    PS.game.pets.forEach(o => {
      if (o === p || !o.model || o.state === 'sleep' || isWater(o) !== isWater(p)) return;
      const d = o.model.root.position.distanceTo(pos); if (d > 10) return;
      const a = Math.random() * 6.28; o.goTo(pos.x + Math.cos(a) * 1.2, pos.z + Math.sin(a) * 1.2, () => o.doHappy(2)); n++;
    });
    if (n) PS.ui.toast(`${n === 1 ? 'A friend is' : n + ' friends are'} coming over! 💕`);
  };

  // what is in reach right now? returns { label, run }
  function nearest(p) {
    const W = PS.world, G = PS.game, st = G.state, pos = p.model.root.position, reach = 1.3 + p.model.scale;
    // other pets
    let best = null, bd = 1e9;
    G.pets.forEach(o => { if (o === p || !o.model) return; const d = o.model.root.position.distanceTo(pos); if (d < reach + 0.4 && d < bd) { bd = d; best = o; } });
    if (best) return { label: `Nuzzle ${best.d.name}`, run: () => greet(p, best) };
    if (isWater(p)) return null;
    // world finds (shells, treasure, trees) live in weather.js
    const f = PS.findNear ? PS.findNear(pos.x, pos.z, reach, p) : null;
    if (f) return f;
    // water: pond edge or bowls
    const P = W.POND, B = W.BOWLS;
    if (p.sp.decay.thirst && (Math.hypot(pos.x - P.x, pos.z - P.z) < P.r + 1.2 || Math.hypot(pos.x - B.x, pos.z - B.z) < 1.6)) return { label: 'Have a drink', run: () => drink(p) };
    if (Math.hypot(pos.x - W.HOUSE.x, pos.z - W.HOUSE.z) < 4.2) return { label: 'Scratch at the door', run: () => { PS.world.burst(p.headPos(), '🚪', 1); PS.ui.toast(`🏠 ${p.d.name} wants to go inside… but the island is way more fun!`); } };
    return { label: 'Sniff around', run: () => sniff(p) };
  }
  function greet(p, o) {
    [p, o].forEach(x => { x.d.stats.fun = U.clamp(x.d.stats.fun + 6, 0, 100); x.doHappy(2); });
    o.wake(); o.state = 'idle'; o.timer = 2;
    o.heading = Math.atan2(p.model.root.position.x - o.model.root.position.x, p.model.root.position.z - o.model.root.position.z);
    PS.world.burst(p.headPos().lerp(o.headPos(), 0.5), '💕', 3); PS.audio && PS.audio.voice(o.d.species);
    PS.game.stat('walkGreets');
  }
  function drink(p) {
    p.d.stats.thirst = U.clamp(p.d.stats.thirst + 25, 0, 100); p.doEat(1.5); p.state = 'idle';
    PS.world.burst(p.headPos(), '💧', 3); PS.audio && PS.audio.sfx('pop');
  }
  const SNIFFS = ['smells something tasty nearby…', 'found an interesting pebble.', 'sniffed a flower. Achoo! 🌸', 'caught the scent of the sea breeze. 🌊',
    'discovered a beetle. Hello, beetle! 🐞', 'rolled in the soft grass.', 'heard a seagull. 🐦', 'found a cozy patch of sunshine. ☀️', 'dug a tiny hole. 🕳️'];
  function sniff(p) {
    p.ctl.sit = false;
    PS.world.burst(p.headPos(), '👃', 1);
    if (Math.random() < 0.08 && PS.game.state.mode !== 'vet') { PS.game.give('apple'); PS.ui.toast(`🍎 ${p.d.name} sniffed out a fallen apple!`); return; }
    p.d.stats.fun = U.clamp(p.d.stats.fun + 2, 0, 100);
    PS.ui.toast(`${p.d.name} ${U.pick(SNIFFS)}`);
  }
  Wk.interact = function () {
    const p = Wk.pet; if (!p) return;
    if (p.ctl.climb) { p.ctl.climb = false; p.state = 'idle'; return; }
    const n = nearest(p); if (n) n.run();
  };
  Wk.climb = function (p, tx, tz) { // called by findNear for climbers
    p.ctl.climb = true; p.ctl.sit = p.ctl.nap = false; p.state = 'climb';
    const r = p.model.root.position; r.x = tx + 0.5; r.z = tz + 0.5;
    PS.ui.toast(`🌳 ${p.d.name} climbs the tree! Space or E to climb down.`);
  };

  // ---------- per-frame drive (called from Pet.update) ----------
  const fwd = new THREE.Vector3();
  Wk.drive = function (p, dt, t) {
    if (!PS.game.pets.includes(p)) { Wk.stop(true); return 0; }
    const root = p.model.root, c = p.ctl, cam = PS.world.cam, s = p.d.stats;
    let ix = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + joy.x, iy = (keys.f ? 1 : 0) - (keys.b ? 1 : 0) + joy.y;
    const mag = Math.min(1, Math.hypot(ix, iy)); if (mag > 0.05) { const k = mag / Math.hypot(ix, iy); ix *= k; iy *= k; } else ix = iy = 0;
    if (mag > 0 && (c.sit || c.nap)) { c.sit = false; c.nap = false; }
    if (c.climb) { ix = iy = 0; p.state = 'climb'; } else if (p.state === 'climb') p.state = 'idle';
    if (c.nap) { p.state = 'sleep'; s.energy = U.clamp(s.energy + dt * 2.5, 0, 100); p.fxT -= dt; if (p.fxT <= 0) { p.fxT = 2.2; PS.world.burst(p.headPos(), '💤', 1); } }
    else if (p.state === 'sleep') p.state = 'idle';
    let walk = 0;
    if (mag > 0) {
      // camera-relative direction
      const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw), rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
      const mx = fx * iy + rx * ix, mz = fz * iy + rz * ix;
      const want = Math.atan2(mx, mz); let diff = want - p.heading; while (diff > Math.PI) diff -= 6.283; while (diff < -Math.PI) diff += 6.283;
      p.heading += diff * Math.min(1, dt * 10);
      const run = keys.run || joy.run;
      let spd = Math.max(1.6, p.sp.speed * 1.5) * (run ? 1.9 : 1) * mag * (p.variant.slow ? 0.5 : 1) * (0.65 + 0.35 * U.clamp(s.energy / 40, 0, 1));
      if (c.fly) spd *= 1.5;
      const step = spd * dt, nx = root.position.x + mx / Math.hypot(mx, mz) * step, nz = root.position.z + mz / Math.hypot(mx, mz) * step;
      // slide along obstacles
      if (Wk.free(p, nx, nz)) { root.position.x = nx; root.position.z = nz; }
      else if (Wk.free(p, nx, root.position.z)) root.position.x = nx;
      else if (Wk.free(p, root.position.x, nz)) root.position.z = nz;
      walk = Math.min(1, spd / 2.2);
      dist += step;
      if (dist > 5) { PS.game.stat('walkDist', Math.round(dist)); dist = 0; }
      s.fun = U.clamp(s.fun + dt * 0.4, 0, 100);
      if (run) s.energy = U.clamp(s.energy - dt * 0.35, 0, 100);
      if (run && p.sp.habitat === 'land' && !c.fly && Math.random() < dt * 4) PS.world.burst(new THREE.Vector3(root.position.x, Wk.groundY(root.position.x, root.position.z) + 0.1, root.position.z), '💨', 1);
      // camera eases in behind the pet when moving forward (unless the player is dragging the view)
      if (iy > 0.3 && performance.now() - (PS.world.lastInput || 0) > 1500) {
        let cd = p.heading + Math.PI - cam.yaw; while (cd > Math.PI) cd -= 6.283; while (cd < -Math.PI) cd += 6.283;
        cam.yaw += cd * Math.min(1, dt * 1.2);
      }
    }
    c.speed = walk;
    // jump physics
    if (p.jumpV || p.jumpY > 0) { p.jumpY += p.jumpV * dt; p.jumpV -= 13 * dt; if (p.jumpY <= 0) { p.jumpY = 0; p.jumpV = 0; } }
    p.flying = p.sp.body === 'bird' && c.fly;
    // context prompt
    promptT -= dt;
    if (promptT <= 0 && hud) { promptT = 0.25; const n = nearest(p); const lab = c.climb ? 'Climb down' : n ? n.label : ''; if (lab !== lastNear) { lastNear = lab; const el = hud.querySelector('#wkprompt'); el.textContent = lab ? `E · ${lab}` : ''; el.style.display = lab ? '' : 'none'; } }
    return walk;
  };
  Wk.groundY = function (x, z) {
    const r = Math.hypot(x, z), R = PS.world.ISLAND_R;
    return r <= R ? 0 : -0.8 * U.clamp((r - R) / 0.9, 0, 1);
  };
  Wk.heightFor = function (p, t) {
    const pos = p.model.root.position;
    if (isWater(p)) return 0.18 + Math.sin(t * 1.5) * 0.05;
    if (p.ctl.fly) return 2.4 + Math.sin(t * 2) * 0.25;
    if (p.ctl.climb) return p.sp.body === 'primate' ? 2.15 + Math.sin(t * 1.6) * 0.08 : 1.4 + Math.sin(t * 0.8) * 0.2;
    return Wk.groundY(pos.x, pos.z);
  };
  Wk.free = function (p, x, z) {
    const W = PS.world, P = W.POND, r = Math.hypot(x, z);
    if (isWater(p)) return Math.hypot(x - P.x, z - P.z) < P.r - 0.5;
    if (p.ctl.fly) return r < W.ISLAND_R + 6;
    if (r > W.ISLAND_R + 2.9) return false;
    if (Math.hypot(x - P.x, z - P.z) < P.r + 0.35) return false;
    if (Math.hypot(x - W.HOUSE.x, z - W.HOUSE.z) < 3.0) return false;
    if (Math.hypot(x - 13, z + 12) < 2.0) return false;
    if (Math.hypot(x - 3, z - 6) < 0.9) return false;
    if ((W.treeSpots || []).some(tp => Math.hypot(x - tp[0], z - tp[1]) < 0.55)) return false;
    return true;
  };

  // ---------- HUD + touch controls ----------
  function buildHud() {
    if (hud) hud.remove();
    const p = Wk.pet; hud = document.createElement('div'); hud.id = 'walkhud';
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    hud.innerHTML = `<div class="wkbar"><b>${p.sp.icon} ${U.esc(p.d.name)}</b>
        <span class="wkkeys"><kbd>WASD</kbd> move · <kbd>Shift</kbd> run · <kbd>Space</kbd> ${p.sp.body === 'bird' ? 'fly' : 'jump'} · <kbd>E</kbd> interact · <kbd>Q</kbd> call friends · <kbd>X</kbd> sit · <kbd>Z</kbd> nap · <kbd>Tab</kbd> switch · <kbd>Esc</kbd> pause</span>
        <button class="btn sm" id="wkpause" title="Pause (Esc)">⏸️</button><button class="btn ghost sm" id="wkstop">✖ Stop</button></div>
      <div id="wkprompt" style="display:none"></div>
      ${touch ? `<div id="wkjoy"><div class="knob"></div></div><div id="wkbtns"><button data-w="jump">⤴️</button><button data-w="interact">👃</button><button data-w="call">🎵</button><button data-w="run">💨</button></div>` : ''}`;
    document.body.appendChild(hud);
    hud.querySelector('#wkstop').onclick = () => Wk.stop();
    hud.querySelector('#wkpause').onclick = () => PS.ui.pause();
    const pad = hud.querySelector('#wkjoy');
    if (pad) {
      const knob = pad.querySelector('.knob'); let id = null;
      const mv = e => { const r = pad.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2;
        let dx = (e.clientX - cx) / R, dy = (e.clientY - cy) / R; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
        joy.x = dx; joy.y = -dy; knob.style.transform = `translate(${dx * R * 0.6}px, ${dy * R * 0.6}px)`; };
      pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); mv(e); e.stopPropagation(); });
      pad.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); });
      const end = e => { if (e.pointerId !== id) return; id = null; joy.x = joy.y = 0; knob.style.transform = ''; };
      pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
      hud.querySelectorAll('[data-w]').forEach(b => {
        const a = b.dataset.w;
        if (a === 'run') { b.onpointerdown = () => { joy.run = true; b.classList.add('on'); }; b.onpointerup = b.onpointerleave = () => { joy.run = false; b.classList.remove('on'); }; }
        else b.onclick = () => Wk[a]();
      });
    }
    lastNear = null;
  }

  PS.bus.on('world:rebuilt', () => { if (Wk.on && Wk.pet && Wk.pet.model) { PS.world.cam.follow = Wk.pet.model.root; Wk.pet.controlled = true; } });
})();
