/* Game logic for wardrobe (costumes), pet beds, toys with personality, and the laser pointer. */
(function (PS) {
  'use strict';
  const V = PS.V3, clamp = PS.clamp, lerp = PS.lerp, A = PS.Attr;
  const SLOTS = ['head', 'face', 'neck', 'body', 'back'];
  const SLOT_LABEL = { head: '🎩 Head', face: '🕶️ Face', neck: '🎀 Neck', body: '👕 Body', back: '🪽 Back' };

  // ========================================================= bed shape data
  const SURF = { cushion: 0.55, oval: 0.55, bolster: 0.4, donut: 0.3, cave: 0.05, hammock: 0.62, basket: 0.2, sofa: 0.55, tent: 0, igloo: 0, box: 0.2, mat: 1, heatpad: 1, pillow: 0.9, nest: 0.3, hide: 0, treehut: 0, canopy: 0.3, straw: 0.5, leaf: 0.5 };
  const ENTER = { cave: 1, tent: 1, igloo: 1, hide: 1, box: 1, treehut: 1 };

  // ========================================================= wardrobe
  const Wardrobe = {
    SLOTS, SLOT_LABEL,
    builder(R) { if (!PS._gearB || PS._gearB.R !== R) PS._gearB = new PS.Builder(R); return PS._gearB; },
    parse(ref) { if (!ref) return null; const [id, i] = String(ref).split('#'); const it = PS.WEAR_BY_ID[id]; if (!it) return null; return { item: it, part: i === undefined ? null : +i }; },
    // list of resolved pieces worn right now: [{slot, item, w}]
    worn(def) {
      const out = []; for (const s of SLOTS) { const r = this.parse(def.wear && def.wear[s]); if (!r) continue;
        const w = r.part === null ? r.item.wear : Object.assign({}, r.item.wear, { kind: r.item.wear.parts[r.part].kind, slot: s });
        out.push({ slot: s, item: r.item, w }); }
      return out;
    },
    count(def) { return this.worn(def).length; },
    apply(pet) {
      if (!pet.rig || !pet.rig.dims) return;
      for (const o of pet.wearNodes || []) if (o.node.parent) o.node.parent.remove(o.node);
      pet.wearNodes = []; pet.wings = [];
      const B = this.builder(pet.rig.R);
      for (const { w } of this.worn(pet.def)) {
        let list; try { list = PS.Gear.wearNodes(B, w, pet.rig.dims, pet.spec); } catch (e) { console.warn('costume build failed', w.kind, e); continue; }
        for (const o of list) { o.parent.add(o.node); pet.wearNodes.push(o); o.node.traverse(n => { if (n.userData && n.userData.sg) pet.wings.push(n); }); }
      }
      if (pet.rig.root) pet.rig.root.update && 0;
    },
    owned(game, id) { return game.state.creative || (game.state.inventory[id] || 0) > 0; },
    // equip an item (a set fills several slots); returns true if worn
    equip(game, pet, item, quiet) {
      if (!item || !item.wear) return false;
      if (!this.owned(game, item.id)) { game.toast(`Buy ${item.name} first.`, 'warn'); return false; }
      const d = pet.def; d.wear = d.wear || {};
      if (item.wear.set) item.wear.parts.forEach((p, i) => { d.wear[p.slot] = item.id + '#' + i; });
      else d.wear[item.wear.slot] = item.id;
      this.apply(pet); game.save();
      if (!quiet) this.react(game, pet, item);
      game.ui && game.ui.refreshPet && game.ui.refreshPet();
      return true;
    },
    unequip(game, pet, slot) {
      const d = pet.def; if (!d.wear) return; if (slot === 'all') d.wear = {}; else delete d.wear[slot];
      this.apply(pet); game.save(); game.ui && game.ui.refreshPet && game.ui.refreshPet();
      if (pet.node) game.interact.parts.emit('dust', pet.headWorld(), 4, { vel: [0, 0.3, 0], jitter: 0.5 });
    },
    // animated reaction: sparkle burst + a response that depends on vanity / patience / boldness
    react(game, pet, item) {
      const van = A.v(pet, 'vanity'), pat = A.v(pet, 'patience'); const head = pet.headWorld();
      game.interact.parts.emit('sparkle', head, 12, { vel: [0, 0.8, 0], jitter: 1.0, spread: 0.2 });
      game.sfx && game.sfx('coin');
      const score = van * 0.65 + pat * 0.35 + (A.likes(pet.def, item.id, 'wear') ? 0.2 : 0);
      if (pet.kind === 'quad') { if (score > 0.62) { pet.setState('playbow', 2.2); game.float(pet, Math.random() < 0.5 ? '😎' : '✨'); game.interact.parts.emit('heart', head, 3, { vel: [0, 0.5, 0], r: 0.014 }); game.applyEffect(pet, { fun: 6, bond: 1.5 }); }
        else if (score < 0.38) { pet.shakeT = 1.3; game.float(pet, '😾'); game.applyEffect(pet, { fun: -4 }); }
        else { pet.setState('sit', 1.6); game.float(pet, '🙂'); game.applyEffect(pet, { fun: 2 }); } }
      else { game.float(pet, score > 0.55 ? '😎' : '🙂'); if (pet.kind === 'bird') pet.shakeT = 0.8; game.applyEffect(pet, { fun: score > 0.5 ? 4 : 0 }); }
      pet.lookAt = game.cam.pos.slice(); setTimeout(() => { if (pet.lookAt && !pet.scripted) pet.lookAt = null; }, 1800);
    },
    // hourly: vain pets enjoy their clothes, others slowly get cranky
    tick(pet, hours) {
      const n = this.count(pet.def); if (!n) return;
      const van = A.v(pet, 'vanity'), pat = A.v(pet, 'patience');
      const d = (van * 0.8 + pat * 0.2 - 0.45) * 4 * Math.min(n, 4) * hours; pet.def.needs.fun = clamp(pet.def.needs.fun + d, 0, 100);
      if (van > 0.6) pet.def.bond = clamp(pet.def.bond + 0.05 * n * hours, 0, 100);
    },
    animate(pet, dt) {
      if (!pet.wings || !pet.wings.length) return; const mv = pet.vel > 0.4 || pet.state === 'goto';
      for (const w of pet.wings) { const f = mv ? 0.55 + Math.sin(pet.t * 16) * 0.35 : 0.38 + Math.sin(pet.t * 2) * 0.06; w.rot[2] = -w.userData.sg * f; }
    }
  };
  PS.Wardrobe = Wardrobe;

  // ========================================================= beds
  const Beds = {
    SURF, ENTER,
    def(pet) { const id = pet.def.bed || 'bed0'; return PS.BED_BY_ID[id] || PS.BED_BY_ID.bed0; },
    fits(bed, species) { return bed.for.includes(species); },
    // preferred style from personality
    prefer(def) { const s = { soft: 0.35 + A.v(def, 'affection') * 0.5, enclosed: 0.2 + (1 - A.v(def, 'boldness')) * 0.7, elevated: 0.1 + A.v(def, 'independence') * 0.6 + A.v(def, 'curiosity') * 0.2, warm: 0.2 + (1 - A.v(def, 'resilience')) * 0.7 }; return Object.keys(s).sort((a, b) => s[b] - s[a])[0]; },
    // sleep quality multiplier (recovery speed while asleep) and a short explanation
    quality(pet) {
      const b = this.def(pet); if (!b || !b.bed) return { m: 1, why: 'No bed' };
      const fit = this.fits(b, pet.def.species); let m = fit ? 0.85 + b.bed.comfort * 0.12 : 0.7; const pref = this.prefer(pet.def);
      if (b.bed.style === pref) m += 0.15; if (A.likes(pet.def, b.id, 'bed')) m += 0.1; if (b.bed.style === 'warm' && A.v(pet, 'resilience') < 0.4) m += 0.1;
      m *= 0.9 + A.v(pet, 'sleepiness') * 0.25; if (!fit) return { m, why: 'Not made for this species' };
      return { m: clamp(m, 0.6, 2.0), why: (b.bed.style === pref ? 'Matches its taste · ' : '') + `comfort ${b.bed.comfort}/5` };
    },
    scale(pet, bed) { return clamp((pet.spec.L || 0.4) * 1.7 / (bed.fp * 2), 0.15, 5); }
  };
  PS.Beds = Beds;

  // Garden: one bed per pet, laid out in the sleeping corner (fish get a resting leaf in the tank)
  PS.Garden.prototype.setBeds = function (game) {
    const B = this.B; this.bedNodes = this.bedNodes || new Map(); if (this.bed) this.bed.visible = false;
    const alive = new Set(game.pets.map(p => p.def.id));
    for (const [id, o] of this.bedNodes) if (!alive.has(id)) { o.node.parent && o.node.parent.remove(o.node); this.bedNodes.delete(id); }
    let x = -0.5, z = -6.0, rowH = 0;
    for (const pet of game.pets) {
      const bed = Beds.def(pet); const key = bed.id + ':' + Math.round((pet.spec.L || 0.4) * 100);
      let o = this.bedNodes.get(pet.def.id);
      if (!o || o.key !== key) { if (o) o.node.parent && o.node.parent.remove(o.node); const k = pet.kind === 'fish' ? 1.2 : Beds.scale(pet, bed.bed); const node = PS.Gear.buildBed(B, bed.bed, k); o = { node, key, k, bed }; this.care.add(node); this.bedNodes.set(pet.def.id, o); }
      if (pet.kind === 'fish') { const t = this.aquarium.userData.tank; const i = game.pets.filter(f => f.kind === 'fish').indexOf(pet); o.node.parent !== this.root && this.root.add(o.node); o.node.pos = [PS.lerp(t.min[0], t.max[0], 0.2 + (i % 4) * 0.2), t.min[1] + 0.01, PS.lerp(t.min[2], t.max[2], 0.5)]; o.node.visible = true; pet.bedPos = null; continue; }
      const half = o.node.userData.fp * (bed.bed.shape === 'sofa' ? 1.6 : bed.bed.shape === 'oval' ? 1.2 : 1) + 0.08; if (x - half < -4.6) { x = -0.5; z += rowH * 2 + 0.25; rowH = 0; } x -= half; rowH = Math.max(rowH, half);
      o.node.pos = [x, 0.0, z]; o.node.rot = [0, 0.0, 0]; pet.bedPos = [x, 0, z]; pet.bedY = o.node.userData.h * (SURF[bed.bed.shape] ?? 0.5); pet.bedEnter = !!ENTER[bed.bed.shape]; x -= half;
    }
  };

  // ========================================================= game integration
  const GP = PS.Game.prototype;
  const origPopulate = GP.populate;
  GP.populate = function () { origPopulate.call(this); if (this.garden && this.garden.setBeds && (this.mode === 'sandbox' || this.mode === 'story')) this.garden.setBeds(this); };
  GP.refreshBeds = function () { if (this.garden && this.garden.setBeds) this.garden.setBeds(this); };
  GP.setBed = function (pet, id) {
    const b = PS.BED_BY_ID[id]; if (!b) return false; if (!(this.state.creative || (this.state.inventory[id] || 0) > 0 || b.starter)) { this.toast('Buy this bed first.', 'warn'); return false; }
    if (!b.for.includes(pet.def.species)) { this.toast(`${b.name} isn't made for ${PS.SP[pet.def.species].name.toLowerCase()}.`, 'warn'); return false; }
    pet.def.bed = id; this.refreshBeds(); this.save(); const q = Beds.quality(pet);
    this.float(pet, q.m >= 1.2 ? '😴' : '🙂'); this.ui && this.ui.refreshPet && this.ui.refreshPet(); return true;
  };
  // buy once-only gear (beds, costumes)
  GP.buyOnce = function (it) { if ((this.state.inventory[it.id] || 0) > 0) return true; if (!this.spend(it.price)) return false; this.state.inventory[it.id] = 1; this.emit('buy', null, it); this.sfx('coin'); this.save(); return true; };
  // make sure the free starter gear exists in old saves
  const origLoad = GP.loadState;
  GP.loadState = function () { const s = origLoad.call(this); s.inventory = s.inventory || {}; if (!s.inventory.laser) s.inventory.laser = 1; s.inventory.bed0 = 1; return s; };
  const origDefault = GP.defaultState;
  GP.defaultState = function () { const s = origDefault.call(this); s.inventory.laser = 1; s.inventory.bed0 = 1; return s; };

  // ========================================================= toy affinity (personality-driven fun)
  const Toys = {
    affinity(pet, toy) {
      const v = (k) => A.v(pet, k); const st = toy.toy ? toy.toy.style : 'chase';
      const a = { chase: v('preyDrive') * 0.6 + v('playfulness') * 0.4, fetch: v('playfulness') * 0.5 + v('obedience') * 0.2 + v('vigor') * 0.3, tug: v('playfulness') * 0.4 + v('destructiveness') * 0.3 + v('vigor') * 0.3,
        chew: v('destructiveness') * 0.6 + v('appetite') * 0.2 + v('curiosity') * 0.2, pounce: v('preyDrive') * 0.7 + v('vigor') * 0.3, puzzle: v('intelligence') * 0.6 + v('curiosity') * 0.4,
        sound: v('vocality') * 0.5 + v('curiosity') * 0.3 + v('playfulness') * 0.2, cuddle: v('affection') * 0.6 + (1 - v('independence')) * 0.4 }[st];
      return a ?? 0.5;
    },
    // bonus (or penalty) applied on top of the base toy effect after a play session
    finish(game, pet, it, progress) {
      if (!it || !it.toy) return; const d = pet.def; d.seenToys = d.seenToys || {};
      let m = 0.6 + this.affinity(pet, it) * 0.9; if (A.likes(d, it.id, 'toy')) m += 0.15;
      let novel = 0; if (!d.seenToys[it.id]) { d.seenToys[it.id] = 1; novel = A.v(pet, 'curiosity') * 0.3; m += novel; }
      const k = clamp(progress, 0.2, 1); const eff = it.effect;
      game.applyEffect(pet, { fun: (eff.fun || 0) * (m - 0.6) * k, bond: (eff.bond || 0) * (m - 0.7) * k, special: (eff.special || 0) * (m - 0.6) * k }, 1);
      game.float(pet, m >= 1.35 ? '😍' : m >= 1.05 ? '😊' : m >= 0.85 ? '🙂' : '😐');
      if (m >= 1.35) game.toast(`${d.name} adores the ${it.name}!`, 'good'); else if (m < 0.85) game.toast(`${d.name} isn't very into this kind of toy.`);
      if (it.toy.style === 'puzzle') A.grow(pet, 'intelligence', 0.15); if (it.toy.style === 'chase' || it.toy.style === 'pounce') A.grow(pet, 'preyDrive', 0.05);
      // destructive pets can wreck soft toys
      if (!game.state.creative && ['plush', 'mouse', 'fish', 'feather'].includes(it.toy.shape) && A.v(pet, 'destructiveness') > 0.7 && Math.random() < 0.22 * A.v(pet, 'destructiveness') && it.id !== 'laser') {
        game.useItem(it.id); game.toast(`${d.name} shredded the ${it.name}! 🧵`, 'warn'); game.interact.parts.emit('fur', pet.headWorld(), 8, { col: it.toy.c1, vel: [0, 0.8, 0], jitter: 1 }); }
    }
  };
  PS.Toys = Toys;

  // ========================================================= sessions
  function install() {
    const S = PS.Sessions; if (!S) return;
    const oldPlay = S.play;
    const QUADP = ['cat', 'dog', 'weasel', 'raccoon', 'fox', 'exotic', 'primate', 'farm', 'rabbit'];
    S.play = (I, pet, itemId) => {
      const it = itemId ? PS.itemById(itemId) : null; const sp = pet.def.species;
      if (it && it.laser) return S.laser(I, pet, it);
      if (!it && sp === 'cat' && pet.kind === 'quad') return S.laser(I, pet, PS.itemById('laser'));
      if (it && it.toy) { const st = it.toy.style; const quad = pet.kind === 'quad' && QUADP.includes(sp); let ses;
        if (st === 'fetch' && quad) ses = S.fetch(I, pet, it); else if (st === 'tug' && quad) ses = S.tug(I, pet, it); else if (st === 'pounce' && quad) ses = S.wand(I, pet, it); else ses = S.toyPlay(I, pet, it);
        const f = ses.finish; ses.finish = function (ok) { f && f.call(this, ok); Toys.finish(I.g, pet, it, Math.min(1, this.progress || 0)); };
        if (it.toy.style === 'pounce' && quad) ses.title = `🪶 ${it.name} — tease ${pet.def.name}`;
        return ses; }
      return oldPlay(I, pet, itemId);
    };

    S.laser = (I, pet, it) => {
      const g = I.g; const auto = !!(it && it.auto); const L = pet.spec.L || 0.4; const reach = Math.max(0.14, L * 0.85);
      const prey = A.v(pet, 'preyDrive'), vig = A.v(pet, 'vigor'), play = A.v(pet, 'playfulness'), curio = A.v(pet, 'curiosity'), bold = A.v(pet, 'boldness');
      let pounces = 0, fails = 0, attn = 0.55, still = 0, speed = 0, cool = 0.6, mode = 'watch', fin = null, wanderT = 0, goal = null, wp = null;
      const bounds = () => { const b = g.garden ? g.garden.bounds : { min: [-13, -6], max: [13, 13] }; return b; };
      const clampDot = (p) => { const b = bounds(); p[0] = clamp(p[0], b.min[0] + 0.3, b.max[0] - 0.3); p[2] = clamp(p[2], b.min[1] + 0.3, b.max[1] - 0.3); return p; };
      return { pet, title: `🔴 Laser pointer — ${pet.def.name}`, hint: 'Move the cursor (or drag) to move the red dot. Quick moves = chase; stop to tempt a pounce.', captureDrag: false,
        init() {
          this.dev = I.tool('laser'); this.dot = I.tool('laserdot'); this.beam = I.tool('laserbeam');
          const c = pet.pos; const f = [Math.sin(pet.yaw), Math.cos(pet.yaw)]; this.dotPos = clampDot([c[0] + f[0] * 1.3, 0.006, c[2] + f[1] * 1.3]); goal = this.dotPos.slice();
          I.focus([c[0], 0.1, c[2]], Math.max(3.4, L * 7), 0.78); pet.setState('crouch', 1e9); g.sfx && g.sfx('click');
        },
        onMove(e) { if (fin) return; const p = I.onPlane(e, 0.006); if (!p) return; goal = clampDot(p); still = 0; wanderT = 0; },
        onDown(e) { this.onMove(e); },
        update(dt) {
          const dp = this.dotPos; const old = dp.slice();
          if (fin) { if (fin.t < 0.9) { goal = fin.dot.slice(); } }
          if (auto && !fin && still > 1.3 && !I.isDown) { wanderT -= dt; if (wanderT <= 0 || !wp) { wanderT = 0.5 + Math.random() * 1.1; const a = Math.random() * 6.28, r = 0.5 + Math.random() * 1.6; wp = clampDot([pet.pos[0] + Math.cos(a) * r, 0.006, pet.pos[2] + Math.sin(a) * r]); } goal = wp; }
          // dot follows the pointer instantly-ish
          const sm = Math.min(1, dt * (auto && still > 1.3 ? 4 : 16)); dp[0] = lerp(dp[0], goal[0], sm); dp[2] = lerp(dp[2], goal[2], sm);
          const mv = V.dist(old, dp) / Math.max(dt, 1e-3); speed = lerp(speed, mv, Math.min(1, dt * 8));
          still = speed < 0.12 ? still + dt : 0;
          const dh = [dp[0], 0.09, dp[2]]; this.dot.pos = dh; const gs = 0.05 * (1 + Math.sin(this.t * 40) * 0.1); this.dot.userData.glow.scl = [gs, gs, gs];
          // handheld pointer + beam
          const tp = V.add(dp, [-0.55, 0.62, -0.55]); this.dev.pos = tp; const dir = V.norm(V.sub(dh, tp)); const yaw = Math.atan2(dir[0], dir[2]), pit = -Math.asin(dir[1]); this.dev.rot = [pit, yaw, 0];
          const tip = V.add(tp, V.scale(dir, 0.062)); const len = V.dist(tip, dh); this.beam.pos = tip; this.beam.rot = [pit, yaw, 0]; this.beam.userData.beam.scl = [1, 1, len];
          // ---------- pet brain ----------
          const px = pet.pos[0], pz = pet.pos[2]; const dx = dp[0] - px, dz = dp[2] - pz; const d = Math.hypot(dx, dz);
          pet.lookAt = [dp[0], 0.05, dp[2]]; cool -= dt; pet.scripted = true;
          const want = Math.atan2(dx, dz);
          if (fin) { fin.t += dt;
            if (fin.phase === 'stalk') { pet.setState('crouch', 1e9); pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 6)); if (d > reach * 1.6) { const v = 0.8 * (pet.spec.speed || 1); pet.pos[0] += Math.sin(pet.yaw) * v * dt; pet.pos[2] += Math.cos(pet.yaw) * v * dt; pet.vel = v; } else { pet.vel = 0; fin.phase = 'pounce'; fin.jt = 0; fin.from = pet.pos.slice(); } }
            else if (fin.phase === 'pounce') { fin.jt += dt; const k = Math.min(1, fin.jt / 0.4); pet.setState('crouch', 1e9); pet.jumpY = Math.sin(k * Math.PI) * (pet.spec.H || 0.1) * 1.2; pet.pos = V.lerp(fin.from, [dp[0] - Math.sin(pet.yaw) * reach * 0.3, 0, dp[2] - Math.cos(pet.yaw) * reach * 0.3], k);
              if (k >= 1) { fin.phase = 'caught'; fin.ct = 0; pet.jumpY = 0; g.sfx && g.sfx('pounce'); I.parts.emit('dust', [dp[0], 0.02, dp[2]], 4, { vel: [0, 0.3, 0] }); I.parts.emit('heart', pet.headWorld(), 4, { vel: [0, 0.6, 0], r: 0.014 }); g.float(pet, '😻'); } }
            else if (fin.phase === 'caught') { fin.ct += dt; this.dot.scl = [Math.max(0.01, 1 - fin.ct * 2), 1, Math.max(0.01, 1 - fin.ct * 2)]; this.beam.visible = false; pet.setState('lean', 1e9); pet.vel = 0; this.progress = 1; I.setHint(`${pet.def.name} got it! A satisfying finish.`); }
            g.world.clampPos(pet); return;
          }
          if (pet.jumpPounce) { const j = pet.jumpPounce; j.t += dt; const k = Math.min(1, j.t / 0.42); pet.jumpY = Math.sin(k * Math.PI) * (pet.spec.H || 0.1) * 1.35; pet.pos = V.lerp(j.from, j.to, k);
            if (k >= 1) { pet.jumpPounce = null; pet.jumpY = 0; pounces++; fails++; g.sfx && g.sfx('pounce'); I.parts.emit('dust', [j.to[0], 0.02, j.to[2]], 4, { vel: [0, 0.3, 0] }); mode = 'confused'; this.cT = 0;
              // the dot always slips away — shift it a little so it isn't under the paws
              const a = Math.random() * 6.28, r = 0.7 + Math.random() * 0.8; goal = clampDot([dp[0] + Math.cos(a) * r, 0.006, dp[2] + Math.sin(a) * r]); g.applyEffect(pet, { fun: 3, energy: -1.5 }); }
          } else if (mode === 'confused') { this.cT += dt; pet.setState('lean', 1e9); pet.vel = 0; pet.lookAt = [px + Math.sin(pet.yaw) * 0.1, 0.0, pz + Math.cos(pet.yaw) * 0.1]; if (this.cT > 0.9) { mode = 'watch'; cool = 0.7; } }
          else {
            const chaseRate = speed > 0.45 + (1 - prey) * 0.25;
            if (d < reach * 2.3 && speed < 0.4 && cool <= 0 && attn > 0.2 && Math.random() < dt * (1.6 + prey * 2.6)) { pet.jumpPounce = { t: 0, from: pet.pos.slice(), to: [dp[0] - Math.sin(want) * reach * 0.35, 0, dp[2] - Math.cos(want) * reach * 0.35] }; pet.yaw = want; mode = 'pounce'; }
            else if (chaseRate && attn > 0.12 && d > reach * 0.9) { mode = 'chase'; pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * (5 + vig * 5)));
              const v = Math.min(d * 3.2 + 0.4, (1.7 + vig * 1.5 + prey * 1.0) * (pet.spec.speed || 1) * (pet.kind === 'quad' ? Math.max(0.5, Math.min(1.4, L * 2.2 + 0.3)) : 1)); pet.pos[0] += Math.sin(pet.yaw) * v * dt; pet.pos[2] += Math.cos(pet.yaw) * v * dt; pet.vel = v; pet.setState('goto', 1e9); }
            else if (d > reach * 2.4 && attn > 0.3 && speed > 0.12) { mode = 'stalk'; pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 4)); const v = 0.55 * (pet.spec.speed || 1); pet.pos[0] += Math.sin(pet.yaw) * v * dt; pet.pos[2] += Math.cos(pet.yaw) * v * dt; pet.vel = v; pet.setState('crouch', 1e9); }
            else { mode = 'watch'; pet.vel = 0; pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 5)); pet.setState(attn < 0.15 && still > 3 ? 'sit' : 'crouch', 1e9); }
          }
          // attention: movement refreshes it, a long still dot bores the pet
          attn = clamp(attn + (speed > 0.3 ? dt * (0.25 + curio * 0.2) : -dt * (0.12 - play * 0.05)) - (pet.def.needs.energy < 20 ? dt * 0.1 : 0), 0, 1);
          g.world.clampPos(pet);
          const gain = (pounces + attn * this.t * 0.25) / 7; this.progress = Math.max(this.progress, Math.min(0.97, gain));
          if (pounces >= 7 && !fin) { // finale: let the pet finally catch it
            const f = [Math.sin(pet.yaw), Math.cos(pet.yaw)]; fin = { t: 0, phase: 'stalk', dot: clampDot([pet.pos[0] + f[0] * 0.9, 0.006, pet.pos[2] + f[1] * 0.9]) }; goal = fin.dot.slice(); this.progress = 0.98; I.setHint('Final pounce — the dot slows down…'); }
          else if (!fin) I.setHint(pounces >= 5 ? 'Nearly there — a few more pounces, then a satisfying catch.' : mode === 'confused' ? `${pet.def.name} can't find it…` : attn < 0.2 ? 'Bored… give it a quick zig-zag to wake the hunter!' : speed < 0.3 ? 'Hold still to tempt a pounce, or zip it away.' : 'Chase!');
        },
        finish() { pet.jumpY = 0; pet.jumpPounce = null; pet.lookAt = null; const k = Math.min(1, this.progress);
          if (k > 0.1) { const base = (it && it.effect) || { fun: 36, energy: -12 }; const m = 0.7 + prey * 0.5 + play * 0.3; g.applyEffect(pet, { fun: base.fun * k * m, energy: base.energy * k, bond: (base.bond || 1) + (fin ? 2 : 0) }); g.emit('play', pet);
            if (!fin && fails >= 6) { g.applyEffect(pet, { fun: -4 }); g.toast(`${pet.def.name} never got a "catch" — keep sessions to a satisfying finish.`); }
            A.grow(pet, 'preyDrive', 0.05); if (it && it.id) g.state.laserCount = (g.state.laserCount || 0) + 1; } }
      };
    };
  }
  PS.installGearSessions = install; install();
})(window.PS);
