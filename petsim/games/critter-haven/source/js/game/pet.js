/* Pet: needs simulation, autonomous behaviour and procedural animation. */
(function (PS) {
  'use strict';
  const V = PS.V3, clamp = PS.clamp, lerp = PS.lerp;
  const NEEDS = ['hunger', 'thirst', 'energy', 'fun', 'hygiene', 'social', 'special'];

  let NEXT_ID = 1;
  function newPetDef(species, breed, look, opts) {
    opts = opts || {};
    const list = PS.breeds(species); const b = list[breed];
    const needs = {}; for (const n of NEEDS) needs[n] = 75 + Math.random() * 20;
    return Object.assign({
      id: 'p' + Date.now().toString(36) + (NEXT_ID++), name: opts.name || PS.randomName(species), species, breed, look: look || 0,
      age: opts.age ?? 1, size: opts.size ?? (0.92 + Math.random() * 0.16), seed: (Math.random() * 1e9) | 0, sex: Math.random() < 0.5 ? 'female' : 'male',
      needs, health: 100, bond: 10, sick: null, tricks: [], xp: 0, adopted: Date.now(), diff: b.diff
    }, opts);
  }

  class Pet {
    constructor(def) {
      this.def = def; PS.Attr.ensure(def); this.spec = PS.makeSpec(def); this.care = PS.careProfile(def.species, def.diff || 2);
      this.pos = [0, 0, 0]; this.yaw = Math.random() * 6.28; this.vel = 0; this.target = null; this.state = 'idle'; this.stateT = 0; this.action = null;
      this.phase = 0; this.t = Math.random() * 10; this.blinkT = 2 + Math.random() * 3; this.blink = 1;
      this.pose = { bodyY: 0, bodyPitch: 0, bodyRoll: 0, neckPitch: 0, neckYaw: 0, headPitch: 0, headYaw: 0, fl: [0, 0], bl: [0, 0], tailRaise: 0, tailCurl: 0, wag: 0, ear: 0, jaw: 0, eyes: 1, wingOpen: 0, alt: 0 };
      this.cur = JSON.parse(JSON.stringify(this.pose));
      this.alt = 0; this.wave = 0; this.thinkT = 0; this.lookAt = null; this.emoteT = 0; this.carried = false; this.speedMul = 1;
    }
    get kind() { return this.spec.kind; }
    build(R, Q) {
      if (this.rig) this.rig.dispose();
      this.rig = PS.buildAnimal(this.spec, R, Q); this.node = this.rig.root;
      this.node.userData.pet = this;
      if (PS.Wardrobe) PS.Wardrobe.apply(this);
      if (this.kind === 'quad') { this.pose.tailRaise = this.spec.tail.ang; this.pose.tailCurl = this.spec.tail.curl; }
      this.cur = JSON.parse(JSON.stringify(this.pose));
      this.syncNode(); return this;
    }
    dispose() { if (this.rig) this.rig.dispose(); this.rig = null; }
    mood() {
      const n = this.def.needs; let s = 0, k = 0; for (const key of NEEDS) { s += n[key]; k++; }
      let m = s / k; if (this.def.sick) m -= 20; m = m * 0.8 + this.def.health * 0.2; return clamp(m, 0, 100);
    }
    moodLabel() {
      const m = this.mood(); if (this.def.sick) return 'Unwell 🤒'; if (this.state === 'sleep') return 'Sleeping 💤';
      return m > 85 ? 'Ecstatic 😻' : m > 70 ? 'Happy 😊' : m > 50 ? 'Content 🙂' : m > 30 ? 'Grumpy 😕' : 'Miserable 😿';
    }
    lowestNeed() { let lo = null, v = 999; for (const k of NEEDS) if (this.def.needs[k] < v) { v = this.def.needs[k]; lo = k; } return [lo, v]; }
    // ---- simulation (hours = in-game hours elapsed) ----
    simulate(hours, game) {
      const d = this.def, c = this.care, n = d.needs;
      const asleep = this.state === 'sleep';
      const nightOwl = PS.SP[d.species].nocturnal;
      for (const k of NEEDS) {
        let rate = c[k] || 0; const at = PS.Attr;
        if (k === 'hunger') rate *= 0.75 + at.v(this, 'appetite') * 0.55;
        else if (k === 'hygiene') rate *= 1.45 - at.v(this, 'neatness') * 0.9;
        else if (k === 'fun') rate *= 0.75 + at.v(this, 'playfulness') * 0.55;
        else if (k === 'social') rate *= 1.4 - at.v(this, 'independence') * 0.8;
        if (k === 'energy') rate = asleep ? -14 * (PS.Beds ? PS.Beds.quality(this).m : 1) : rate * (this.vel > 0.05 ? 1.6 : 1) * (0.8 + at.v(this, 'vigor') * 0.5);
        if (asleep && k !== 'energy') rate *= 0.4;
        if (k === 'social' && game && game.pets && game.pets.some(o => o !== this && o.def.species === d.species)) rate *= 0.5 + 0.4 * (1 - at.v(this, 'sociability'));
        if (k === 'fun' && nightOwl && game && game.isNight()) rate *= 0.7;
        n[k] = clamp(n[k] - rate * hours, 0, 100);
      }
      // health drift
      const low = NEEDS.filter(k => n[k] < 15).length;
      if (d.sick) d.health = clamp(d.health - (1.2 + d.sick.severity) * hours, 0, 100);
      else if (low) d.health = clamp(d.health - low * 0.6 * hours * (1.4 - PS.Attr.v(this, 'resilience') * 0.8), 0, 100);
      else d.health = clamp(d.health + 0.8 * hours * (0.7 + PS.Attr.v(this, 'resilience') * 0.6), 0, 100);
      if (!d.sick && game && game.allowSickness()) {
        const risk = c.sickChance * hours * (1 + low * 2 + (n.hygiene < 30 ? 1.5 : 0)) * (1.5 - PS.Attr.v(this, 'resilience'));
        if (Math.random() < risk) { const cond = PS.Vet.randomCondition(d.species); if (cond) { d.sick = { id: cond.id, name: cond.name, severity: 1 + Math.random() }; game.toast(`${d.name} seems unwell: ${cond.symptoms[0]}. Consider a vet visit.`, 'warn'); } }
      }
      if (PS.Wardrobe) PS.Wardrobe.tick(this, hours);
      d.bond = clamp(d.bond - 0.15 * hours * (n.social < 30 ? 2 : 0.3), 0, 100);
    }
    // ---- behaviour ----
    setState(s, t) { this.state = s; this.stateT = t ?? 0; }
    goTo(p, then, speedMul) { this.target = p.slice(); this.after = then || null; this.setState('goto'); this.speedMul = speedMul || 1; }
    think(world, game) {
      // choose autonomous behaviour
      const n = this.def.needs; const sp = PS.SP[this.def.species]; const at = PS.Attr, av = (k) => at.v(this, k);
      if (game && this.kind !== 'fish' && this.state !== 'sleep') {
        if (Math.random() < av('vocality') * 0.06 && PS.SP[this.def.species].voiced !== false) { game.voice(this.def.species); game.float(this, '💬'); }
        if (av('affection') > 0.68 && n.social < 85 && Math.random() < 0.14 * av('affection') && game.cam) { const t = game.cam.target, a = Math.random() * 6.28, r = 0.5 + Math.random() * 0.7; this.goTo([t[0] + Math.cos(a) * r, 0, t[2] + Math.sin(a) * r], null, 1.1); game.float(this, '💗'); return; }
        if (av('territoriality') > 0.62 && game.pets.length > 1 && Math.random() < 0.22 * av('territoriality')) { const o = game.pets.find(q => q !== this && q.kind !== 'fish' && Math.hypot(q.pos[0] - this.pos[0], q.pos[2] - this.pos[2]) < 1.3); if (o) { const dx = this.pos[0] - o.pos[0], dz = this.pos[2] - o.pos[2], l = Math.hypot(dx, dz) || 1; this.goTo([this.pos[0] + dx / l * 1.4, 0, this.pos[2] + dz / l * 1.4], null, 1.4); game.float(this, '💢'); o.def.needs.social = clamp(o.def.needs.social - 3, 0, 100); if (Math.random() < 0.3) game.toast(`${this.def.name} squabbles with ${o.def.name}.`); return; } }
        if (av('curiosity') > 0.55 && Math.random() < av('curiosity') * 0.14) { const kind = Math.random() < 0.5 ? 'food' : 'water'; this.goTo(world.spot(kind, this), 'lean', 0.9); return; }
        if (av('destructiveness') > 0.75 && Math.random() < 0.04 && game.spawnMess) game.spawnMess(this);
      }
      if (this.kind === 'fish') { const mates = game && game.pets.filter(o => o !== this && o.kind === 'fish' && o.def.breed === this.def.breed); if (mates && mates.length && Math.random() < 0.7) { const m = mates[0]; this.goTo([m.pos[0] + (Math.random() - 0.5) * 0.25, m.pos[1] + (Math.random() - 0.5) * 0.1, m.pos[2] + (Math.random() - 0.5) * 0.2], null, 0.8); return; } this.goTo(world.randomTankPoint(), null, 0.6); return; }
      if (n.energy < 12 + av('sleepiness') * 14 || (sp.nocturnal ? game.isDay() : game.isNight()) && n.energy < 55 && Math.random() < 0.5) { this.goTo(world.spot('bed', this), 'sleep'); return; }
      if (n.hunger < 35 && world.bowlHas('food')) { this.goTo(world.spot('food', this), 'eat'); return; }
      if (n.thirst < 35 && world.bowlHas('water')) { this.goTo(world.spot('water', this), 'drink'); return; }
      if (n.special < 30 && world.hasStation(sp.special.id) && Math.random() < 0.5) { this.goTo(world.spot('station', this), 'special'); return; }
      if (n.hygiene < 45 && this.kind === 'quad' && (this.def.species === 'cat' || this.def.species === 'raccoon' || this.def.species === 'chinchilla') && Math.random() < 0.3) { this.setState('groom', 4); return; }
      if (this.def.species === 'dog' && n.fun > 80 && n.energy > 65 && Math.random() < 0.12) { this.zoomies = 4; game && game.float(this, '💨'); }
      if (this.zoomies > 0) { this.zoomies--; this.goTo(world.randomPoint(this), null, 2.6); return; }
      if (n.hygiene < 35 && this.kind === 'quad' && Math.random() < 0.25) { this.setState('itch', 2.2); return; }
      if (this.def.sick && this.kind === 'quad' && Math.random() < 0.5) { this.setState('lie', 8); return; }
      const spn = this.spec.breedName || '';
      if ((this.def.species === 'rabbit' || this.def.species === 'guinea') && n.fun > 70 && Math.random() < 0.3) { this.binkyT = 0.7; game && game.interact && game.interact.parts.emit('sparkle', this.headWorld(), 3, { vel: [0, 0.5, 0] }); }
      if (/Pig/.test(spn) && Math.random() < 0.3) { this.setState('dig', 4); this.rooting = true; return; }
      if (this.def.species === 'exotic' && /Meerkat/.test(spn) && Math.random() < 0.4) { this.setState('idle', 5); this.sentry = true; return; }
      if (this.spec.kind === 'bird' && /Peafowl/.test(spn) && this.spec.lookName === 'peacock' && Math.random() < 0.35) { this.setState('idle', 6); this.display = 6; return; }
      // herd / flock / school: social species drift toward companions
      const herd = ['farm', 'deer', 'guinea', 'rabbit', 'primate', 'bird', 'fish'].includes(this.def.species) || (this.kind === 'fish' && (s => s.L < 0.08)(this.spec));
      if (herd && game && Math.random() < 0.15 + av('sociability') * 0.6) { const mates = game.pets.filter(o => o !== this && o.def.species === this.def.species && o.node); if (mates.length) { const m = mates[(Math.random() * mates.length) | 0]; const off = (this.spec.L || 0.2) * 1.5; const p = [m.pos[0] + (Math.random() - 0.5) * off * 2, m.pos[1], m.pos[2] + (Math.random() - 0.5) * off * 2]; this.goTo(p, null, 0.7); if (this.kind === 'bird' && m.alt > 0.3) this.flyTrip = true; return; } }
      const r = Math.random();
      if (r < 0.2 + av('vigor') * 0.5) this.goTo(world.randomPoint(this), null, 0.5 + Math.random() * 0.5);
      else if (r < 0.6 && this.kind === 'quad') this.setState('sit', 4 + Math.random() * 5);
      else if (r < 0.7 && this.kind === 'quad') this.setState('lie', 6 + Math.random() * 6);
      else if (r < 0.8 && this.kind === 'bird') { this.goTo(world.randomPoint(this), null, 1.4); this.flyTrip = true; }
      else if (r < 0.85 && this.kind === 'quad' && n.fun > 50) this.setState('playbow', 1.5);
      else this.setState('idle', 2 + Math.random() * 3);
    }
    update(dt, world, game) {
      this.game0 = game;
      this.t += dt; this.stateT -= dt;
      const s = this.spec;
      const baseSpeed = (s.speed || 0.8) * (this.kind === 'quad' ? Math.max(0.35, Math.min(1.4, s.L * 2.2 + 0.3)) : 1) * (0.82 + PS.Attr.v(this, 'vigor') * 0.4);
      let moving = false, speed = 0;
      if (this.carried) { this.state = 'held'; }
      if (this.state === 'goto' && this.target) {
        const dx = this.target[0] - this.pos[0], dz = this.target[2] - this.pos[2], dy = (this.target[1] || 0) - this.pos[1];
        const dist = this.kind === 'fish' ? Math.hypot(dx, dy, dz) : Math.hypot(dx, dz);
        const stopR = this.kind === 'fish' ? 0.05 : Math.max(0.03, s.L * 0.15);
        if (dist < stopR) {
          this.target = null; const a = this.after; this.after = null; this.flyTrip = false;
          if (a) this.beginAction(a, world, game); else this.setState('idle', 1 + Math.random() * 2);
        } else {
          const want = Math.atan2(dx, dz); this.yaw = PS.angleLerp(this.yaw, want, Math.min(1, dt * 4));
          const facing = Math.cos(want - this.yaw);
          speed = baseSpeed * this.speedMul * clamp(facing, 0.1, 1) * (this.flyTrip ? 2.5 : 1) * Math.min(1, dist * 3 + 0.2);
          const step = Math.min(dist, speed * dt);
          this.pos[0] += Math.sin(this.yaw) * step; this.pos[2] += Math.cos(this.yaw) * step;
          if (this.kind === 'fish') this.pos[1] += clamp(dy, -1, 1) * Math.min(1, dt * 1.5) * this.speedMul;
          moving = true;
        }
      } else if (this.stateT <= 0 && !['held'].includes(this.state) && !this.scripted) {
        if (this.state === 'sleep' && this.def.needs.energy < 95) { this.stateT = 3; if (game && Math.random() < 0.4) game.float(this, '💤'); }
        else if (this.state === 'sleep' && this.kind === 'quad') { this.endAction(game); this.setState('playbow', 1.6); this.stretching = true; }
        else { this.endAction(game); this.thinkT = 0; this.think(world, game); }
      }
      if (this.state === 'sleep') { this.def.needs.energy = clamp(this.def.needs.energy + dt * 0.8 * (0.8 + PS.Attr.v(this, 'sleepiness') * 0.5) * (PS.Beds ? PS.Beds.quality(this).m : 1), 0, 100); }
      if (PS.Wardrobe) PS.Wardrobe.animate(this, dt);
      if ((this.kind === 'quad' || this.kind === 'snake') && !this.scripted && this.node) { const sleeping = this.state === 'sleep' && this.bedPos && Math.hypot(this.pos[0] - this.bedPos[0], this.pos[2] - this.bedPos[2]) < 0.6; this.pos[1] = lerp(this.pos[1], sleeping ? (this.bedY || 0) : 0, Math.min(1, dt * 5)); }
      this.vel = lerp(this.vel, speed, Math.min(1, dt * 6));
      if (this.spinT > 0) { this.spinT -= dt; this.yaw += dt * 5.5; }
      if (world.clampPos) world.clampPos(this);
      this.animate(dt, moving);
      this.syncNode();
    }
    beginAction(a, world, game) {
      this.action = a;
      const dur = { eat: 5, drink: 4, sleep: 25, special: 6, play: 5, groom: 4, freeze: 2.5 }[a] || 3;
      this.setState(a === 'eat' || a === 'drink' ? a : a === 'special' ? 'special' : a, dur);
      if (a === 'sleep') { this.yawnT = 1.3; this.spinT = this.kind === 'quad' ? 1.15 : 0; }
      if (a === 'eat') world.consume('food', this, game);
      if (a === 'drink') world.consume('water', this, game);
      if (a === 'special') { this.def.needs.special = clamp(this.def.needs.special + 45, 0, 100); this.def.needs.fun = clamp(this.def.needs.fun + 15, 0, 100); game && game.emit('special', this); game && game.float(this, PS.SP[this.def.species].special.icon); }
    }
    endAction(game) { if (this.action === 'sleep' && game) game.float(this, '☀️'); this.action = null; this.perchAlt = 0; }
    // ---- animation ----
    animate(dt, moving) {
      const P = this.pose, s = this.spec, rig = this.rig; if (!rig) return;
      if (this.state !== 'special') this.animOverride = null;
      const st = this.state === 'special' && this.animOverride ? this.animOverride : this.state;
      // reset targets
      P.bodyY = 0; P.bodyPitch = 0; P.bodyRoll = 0; P.neckPitch = 0; P.neckYaw = 0; P.headPitch = 0; P.headYaw = 0; P.fl = [0, 0]; P.bl = [0, 0]; P.jaw = 0; P.eyes = 1; P.ear = 0; P.wingOpen = 0; P.alt = 0;
      const mood = this.mood ? this.mood() : 70;
      if (this.kind === 'quad') { P.tailRaise = s.tail.ang; P.tailCurl = s.tail.curl; P.wag = 0.1 + (this.def.species === 'dog' ? Math.max(0, mood - 50) / 100 * 0.8 : 0); if (mood < 35) { P.ear = -0.3; P.tailRaise -= 0.4; } }
      if (this.def.sick) { P.neckPitch += 0.25; P.ear = -0.3; P.wag = 0; P.eyes = 0.6; }
      const H = s.H || 0.1;
      const t = this.t;
      if (this.kind === 'quad') {
        if (st === 'sit' || st === 'beg' || st === 'groom') { P.bodyPitch = -0.6; P.bodyY = -H * 0.28; P.bl = [-1.05, 1.95]; P.fl = [0.6, 0]; P.neckPitch = -0.35; P.tailRaise = -0.3; P.tailCurl = 0.05;
          if (st === 'beg') { P.fl = [-0.7, 1.0]; P.bodyPitch = -0.95; P.neckPitch = -0.6; P.wag = 0.6; }
          if (st === 'groom') { P.fl = [-0.9, 1.4]; P.neckPitch = 0.45; P.headYaw = 0.5; P.jaw = 0.15 + Math.sin(t * 9) * 0.1; P.eyes = 0.4; } }
        else if (st === 'lie' || st === 'sleep' || st === 'petted' && s.L < 0.25) { P.bodyY = -H * 0.86; P.fl = [-1.45, 0.2]; P.bl = [-1.25, 2.5]; P.tailRaise = -0.15; P.tailCurl = 0.2; P.neckPitch = -0.1;
          if (st === 'sleep') { P.neckPitch = 0.55; P.headPitch = 0.3; P.eyes = 0.05; P.headYaw = 0.25; P.tailCurl = 0.35; P.ear = -0.2; } }
        else if (st === 'eat' || st === 'drink') { P.neckPitch = 1.05; P.headPitch = 0.35; P.fl = [-0.12, 0.1]; P.jaw = Math.max(0, Math.sin(t * (st === 'eat' ? 10 : 14))) * 0.25; if (st === 'drink' && rig.tongue) rig.tongue.visible = Math.sin(t * 14) > 0; }
        else if (st === 'playbow') { P.bodyPitch = 0.35; P.bodyY = -H * 0.2; P.fl = [-0.8, 0.3]; P.bl = [0.3, 0]; P.wag = 0.8; P.tailRaise = 1.0; P.neckPitch = -0.4; }
        else if (st === 'petted') { P.eyes = 0.35; P.ear = -0.35; P.wag = 0.7; P.neckPitch = -0.15; P.headYaw = Math.sin(t * 1.5) * 0.2; P.tailRaise = s.tail.ang + 0.3; }
        else if (st === 'special' || st === 'play') { P.bodyPitch = Math.sin(t * 6) * 0.08; P.wag = 0.9; P.fl = [Math.sin(t * 8) * 0.5 - 0.3, 0.5]; P.tailRaise = 1; }
        else if (st === 'held') { P.bodyY = 0; P.fl = [0.3, 0.2]; P.bl = [0.4, 0.3]; P.tailRaise = -0.6; P.ear = -0.2; }
        else if (st === 'lean') { P.eyes = 0.3; P.ear = -0.35; P.neckPitch = -0.1; P.headYaw = this.leanYaw || 0; P.bodyRoll = this.leanRoll || 0; P.wag = 0.9; P.tailRaise = s.tail.ang + 0.3; if (s.L < 0.3) { P.bodyY = -H * 0.5; P.bl = [-0.8, 1.6]; } }
        else if (st === 'chew') { P.jaw = Math.max(0, Math.sin(t * 13)) * 0.3; P.neckPitch = -0.05; P.eyes = 0.65; P.wag = 0.6; }
        else if (st === 'paw' || st === 'speak' || st === 'wave') { P.bodyPitch = -0.6; P.bodyY = -H * 0.28; P.bl = [-1.05, 1.95]; P.fl = [0.6, 0]; P.neckPitch = -0.35; P.wag = 0.7; if (st === 'speak') P.jaw = Math.max(0, Math.sin(t * 8)) * 0.45; }
        else if (st === 'playdead') { P.bodyY = -H * 0.9; P.bodyRoll = 1.45; P.fl = [-0.25, 0]; P.bl = [0.25, 0]; P.eyes = 0.05; P.tailRaise = -0.2; P.neckPitch = 0.2; if (rig.tongue && this.def.species === 'dog') { rig.tongue.visible = true; P.jaw = 0.25; } }
        else if (st === 'rollover') { P.bodyY = -H * 0.85; P.bodyRoll = (this.rollP || 0) * Math.PI * 2; P.fl = [-0.9, 0.8]; P.bl = [-0.8, 1.6]; P.wag = 0.8; }
        else if (st === 'dig') { P.neckPitch = 0.7; P.bodyPitch = 0.15; P.bodyY = -H * 0.1; P.tailRaise = s.tail.ang + 0.4; P.wag = 0.6; }
        else if (st === 'scratchpost') { P.bodyPitch = -1.1; P.bodyY = H * 0.05; P.bl = [1.1, -0.2]; P.fl = [-0.4, 0.2]; P.neckPitch = 0.6; P.tailRaise = 0.6; }
        else if (st === 'climb') { P.bodyPitch = -1.4; P.bl = [1.3, 0]; P.fl = [-0.2, 0.3]; P.neckPitch = 0.9; P.tailRaise = -0.4; }
        else if (st === 'swim') { P.bodyY = -H * 1.05; P.neckPitch = -0.45; P.headPitch = 0.1; P.tailRaise = -0.1; P.wag = 0.3; }
        else if (st === 'tug') { P.bodyPitch = 0.22; P.bodyY = -H * 0.15; P.fl = [-0.55, 0.1]; P.bl = [0.55, 0]; P.headYaw = Math.sin(t * 14) * 0.25; P.jaw = 0.18; P.wag = 0.9; P.tailRaise = 1.0; }
        else if (st === 'crouch') { P.bodyY = -H * 0.45; P.bodyPitch = 0.12; P.fl = [-0.5, 0.9]; P.bl = [-0.9, 1.9]; P.neckPitch = -0.1; P.tailRaise = 0.1; P.wag = 0.4 + Math.sin(t * 20) * 0.2; }
        else if (st === 'bask') { P.bodyY = -H * 0.9; P.fl = [-1.5, 0.2]; P.bl = [-1.3, 2.5]; P.eyes = 0.35; P.neckPitch = 0.1; }
        else if (st === 'roll') { P.bodyY = -H * 0.85; P.fl = [-1.2, 0.6]; P.bl = [-1.0, 1.8]; P.bodyRoll = Math.sin(t * 5) * 1.4; P.eyes = 0.4; }
        else if (st === 'freeze') { P.bodyY = -H * 0.25; P.ear = 0.35; P.eyes = 1.15; P.neckPitch = -0.15; P.tailRaise = s.tail.ang + 0.2; }
        else if (st === 'bath') { P.bodyY = -H * 0.45; P.ear = -0.4; P.eyes = 0.6; P.tailRaise = -0.5; P.neckPitch = -0.2; }
        else if (st === 'itch') { P.bodyPitch = -0.55; P.bodyY = -H * 0.28; P.bl = [-1.05, 1.95]; P.fl = [0.6, 0]; P.headYaw = 0.6; P.neckPitch = 0.2; P.eyes = 0.3; this.itchLeg = true; }
        else if (st === 'idle' && Math.sin(t * 0.6 + this.def.seed) > 0.85) { P.neckPitch = 0.75; P.headPitch = 0.2; }
        if (st !== 'itch') this.itchLeg = false;
        if (st === 'petted' && this.def.species === 'cat') { this.knead = true; } else this.knead = false;
        if (this.yawnT > 0) { this.yawnT -= dt; P.jaw = 0.55 * Math.sin(Math.min(1, this.yawnT / 1.3) * Math.PI); P.eyes = 0.3; }
        if (this.shakeT > 0) { this.shakeT -= dt; P.bodyRoll = Math.sin(this.t * 38) * 0.22 * Math.min(1, this.shakeT); P.ear = 0.3; }
        if (this.def.species === 'chinchilla' && st === 'special') { P.bodyRoll = Math.sin(t * 6) * 1.1; P.bodyY = -H * 0.6; }
        if (st !== 'sleep' && rig.tongue && st !== 'drink') rig.tongue.visible = this.def.species === 'dog' && (this.def.needs.energy < 40 || this.vel > 1.2);
        if (this.def.species === 'dog' && rig.tongue && rig.tongue.visible && st !== 'drink') P.jaw = 0.3;
        if (this.lookAt && st !== 'sleep' && st !== 'eat' && st !== 'drink') {
          const dx = this.lookAt[0] - this.pos[0], dz = this.lookAt[2] - this.pos[2]; let a = Math.atan2(dx, dz) - this.yaw; while (a > Math.PI) a -= 6.283; while (a < -Math.PI) a += 6.283;
          P.headYaw = clamp(a, -0.9, 0.9) * 0.6; P.neckYaw = clamp(a, -0.9, 0.9) * 0.4;
        }
      } else if (this.kind === 'bird') {
        const perched = st === 'special' && this.perchAlt > 0;
        const flying = !perched && (this.flyTrip || st === 'special' && this.def.species === 'bird' || this.alt > 0.05 && moving);
        P.alt = perched ? this.perchAlt : flying ? 1.2 + Math.sin(t) * 0.2 : 0; P.wingOpen = flying ? 1 : 0;
        if (!flying && moving) P.neckPitch = Math.sin(this.phase * 0.5) * 0.25;
        if (st === 'eat' || st === 'drink') { P.bodyPitch = 0.5; P.neckPitch = 0.5 + Math.max(0, Math.sin(t * 10)) * 0.3; }
        if (st === 'sleep') { P.eyes = 0.05; P.neckPitch = 0.4; P.bodyY = -s.legH * 0.5; }
        if (st === 'petted') { P.eyes = 0.4; P.neckPitch = 0.3; }
        if (st === 'idle') { P.headYaw = Math.sin(t * 0.7) * 0.6 * (Math.sin(t * 0.31) > 0 ? 1 : 0); }
      } else if (this.kind === 'snake') {
        if (st === 'sleep' || st === 'lie') P.eyes = 1;
      }
      if (this.kind === 'quad' && s.pitch) { const up = st === 'sit' || st === 'beg' || st === 'groom' || st === 'itch'; P.bodyPitch -= s.pitch * (up ? 0.9 : 1); P.fl[0] += s.pitch * (up ? 0.2 : 1); P.bl[0] += s.pitch * (up ? 0.4 : 1); const extra = st === 'eat' || st === 'drink' ? 0.9 : st === 'sleep' ? 0.55 : st === 'groom' ? 0.45 : 0; P.neckPitch = -P.bodyPitch * 0.92 + extra; if (this.def.species === 'primate' && up) { P.fl = [-0.35 + s.pitch * 0.3, 0.9]; } }
      const spn = s.breedName || '';
      if (this.rig.frill) { this.rig.frill.visible = st !== 'sleep'; const ex = st === 'crouch' || st === 'playbow' || st === 'special' || this.vel > 0.6 ? 1 : 0.25; this.frillK = lerp(this.frillK || 0.25, ex, Math.min(1, dt * 4)); this.rig.frill.scl = [this.frillK, this.frillK, this.frillK]; }
      if (this.binkyT > 0) { this.binkyT -= dt; this.jumpY = Math.sin((0.7 - this.binkyT) / 0.7 * Math.PI) * (s.H || 0.05) * 2.2; P.bodyRoll = Math.sin((0.7 - this.binkyT) / 0.7 * Math.PI) * 0.5; if (this.binkyT <= 0) this.jumpY = 0; }
      if (this.def.species === 'turtle' && this.rig.neck) { const hide = st === 'lean' || st === 'sleep' || st === 'bath'; this.shellK = lerp(this.shellK ?? 1, hide ? 0.25 : 1, Math.min(1, dt * 4)); this.rig.neck.scl = [1, 1, this.shellK]; for (const L of rig.legs) L.upper.scl = [1, 0.4 + this.shellK * 0.6, 1]; }
      if (this.def.species === 'hedgehog' && this.rig.neck) { const curl = (st === 'lean' && (this.leanT = (this.leanT || 0) + dt) < 2) || st === 'sleep'; if (st !== 'lean') this.leanT = 0; this.curlK = lerp(this.curlK || 0, curl ? 1 : 0, Math.min(1, dt * 5)); this.rig.neck.scl = [1, 1, 1 - this.curlK * 0.6]; P.bodyY -= (s.H || 0.02) * this.curlK; P.neckPitch += this.curlK * 0.9; }
      if (/Chameleon/.test(spn) && this.rig.mat) { this.baseColA = this.baseColA || this.rig.mat.anim.colA.slice(); const mood = this.mood ? this.mood() / 100 : 0.7; const k = 0.5 + 0.5 * Math.sin(t * 0.25); const alt = mood > 0.6 ? [0.55, 0.62, 0.08] : [0.25, 0.16, 0.08]; this.rig.mat.anim.colA = this.baseColA.map((c, i) => lerp(c, alt[i], k * 0.6)); }
      if (s.owl && st === 'idle') P.headYaw = Math.sin(t * 0.35) * 2.2;
      if (this.sentry) { if (st !== 'idle') this.sentry = false; else { P.headYaw = Math.sin(t * 0.8) * 1.0; P.bodyY = (s.H || 0.05) * 0.4; } }
      if (this.rooting && st === 'dig' && Math.random() < dt * 6 && this.game0) this.game0.interact.parts.emit('dirt', this.headWorld(), 1, { vel: [0, 1, 0], jitter: 0.8 }); if (st !== 'dig') this.rooting = false;
      if (this.display > 0 && this.kind === 'bird' && rig.tail[0]) { this.display -= dt; const k = Math.min(1, Math.min(this.display, 6 - this.display) * 2); rig.tail[0].rot[0] = -1.3 * k; rig.tail[0].scl = [1 + 2.5 * k, 1, 1]; if (this.display <= 0) rig.tail[0].scl = [1, 1, 1]; }
      // smooth
      const C = this.cur; const k = Math.min(1, dt * 6);
      for (const key in P) { if (Array.isArray(P[key])) { C[key][0] = lerp(C[key][0], P[key][0], k); C[key][1] = lerp(C[key][1], P[key][1], k); } else C[key] = lerp(C[key], P[key], key === 'alt' ? Math.min(1, dt * 1.5) : k); }
      // blink
      this.blinkT -= dt; if (this.blinkT < 0) { this.blinkT = 2.5 + Math.random() * 4; this.blinking = 0.14; }
      if (this.blinking > 0) this.blinking -= dt;
      const eyeOpen = this.blinking > 0 ? 0.08 : C.eyes;
      for (const e of rig.eyes) { const r = e.userData.baseScale; e.scl[1] = r * Math.max(0.05, eyeOpen); }
      // gait
      const sp = this.vel;
      if (this.kind === 'quad') this.animQuad(dt, sp, C);
      else if (this.kind === 'bird') this.animBird(dt, sp, C);
      else if (this.kind === 'fish') this.animFish(dt, sp, C);
      else this.animSnake(dt, sp, C);
    }
    animQuad(dt, sp, C) {
      const rig = this.rig, s = this.spec; const legLen = s.H;
      const stride = Math.max(legLen * 2.4, 0.02);
      this.phase += dt * sp / stride * Math.PI * 2;
      const amp = clamp(sp / (stride * 1.2), 0, 1) * 0.55;
      const bound = s.gait === 'bound';
      const trot = sp > (s.speed || 1) * 0.9; const gallop = !bound && sp > (s.speed || 1) * 1.6;
      const ph = this.phase;
      for (const L of rig.legs) {
        let off = gallop ? (L.front ? (L.sgn > 0 ? 0 : 0.5) : (L.sgn > 0 ? Math.PI + 0.3 : Math.PI + 0.8)) : bound ? (L.front ? 0 : Math.PI) + (L.sgn > 0 ? 0.3 : 0) : trot ? ((L.front === (L.sgn > 0)) ? 0 : Math.PI) : (L.front ? (L.sgn > 0 ? Math.PI * 0.5 : Math.PI * 1.5) : (L.sgn > 0 ? 0 : Math.PI));
        const a = ph + off;
        const swing = Math.sin(a) * amp;
        const lift = Math.max(0, Math.cos(a)) * amp * 1.4;
        const base = L.front ? C.fl : C.bl;
        L.upper.rot[0] = base[0] - swing;
        if (L.lower) L.lower.rot[0] = base[1] + (L.front ? lift : -lift * 0.6) * (1 - Math.min(1, Math.abs(base[1])));
        L.upper.rot[2] = 0;
        if ((this.state === 'paw' || this.state === 'wave') && L.front && L.sgn > 0) { L.upper.rot[0] = -1.35 + (this.state === 'wave' ? Math.sin(this.t * 10) * 0.35 : 0); if (L.lower) L.lower.rot[0] = 0.5; }
        if (this.state === 'dig' && L.front) { L.upper.rot[0] = -0.55 + Math.sin(this.t * 18 + (L.sgn > 0 ? 0 : Math.PI)) * 0.6; if (L.lower) L.lower.rot[0] = 0.6; }
        if (this.state === 'scratchpost' && L.front) { L.upper.rot[0] = -1.9 + Math.sin(this.t * 9 + (L.sgn > 0 ? 0 : Math.PI)) * 0.35; }
        if ((this.state === 'swim' || this.state === 'climb') && true) { L.upper.rot[0] += Math.sin(this.t * (this.state === 'swim' ? 9 : 5) + (L.front === (L.sgn > 0) ? 0 : Math.PI)) * 0.55; }
        if (this.knead && L.front) { L.upper.rot[0] += Math.max(0, Math.sin(this.t * 5 + (L.sgn > 0 ? 0 : Math.PI))) * 0.35; }
        if (this.itchLeg && !L.front && L.sgn > 0) { L.upper.rot[0] = -1.6 + Math.sin(this.t * 22) * 0.25; L.upper.rot[2] = -0.5; if (L.lower) L.lower.rot[0] = 1.2; }
      }
      const bob = bound ? Math.abs(Math.sin(ph)) * amp * legLen * 0.35 : Math.abs(Math.sin(ph * (trot ? 1 : 2))) * amp * legLen * 0.06;
      const breath = Math.sin(this.t * (this.state === 'sleep' ? 1.6 : 3)) * 0.012 * (1 - amp);
      const body = rig.body;
      body.pos[1] = (s.H + s.ry * 0.65) + C.bodyY + bob + (this.jumpY || 0);
      body.rot[0] = C.bodyPitch + (bound || gallop ? Math.cos(ph) * amp * (gallop ? 0.12 : 0.25) : 0);
      // realistic locomotion: lateral sway, spine yaw, banking into turns
      this.turnRate = lerp(this.turnRate || 0, ((this.yaw - (this._lastYaw ?? this.yaw)) / Math.max(dt, 1e-3)), Math.min(1, dt * 5)); this._lastYaw = this.yaw;
      const bank = clamp(-this.turnRate * sp * 0.12, -0.22, 0.22);
      body.rot[2] = C.bodyRoll + Math.sin(ph) * amp * (trot ? 0.025 : 0.05) + bank;
      body.rot[1] = Math.sin(ph) * amp * 0.05;
      // idle weight shifting
      const idleish = sp < 0.03 && (this.state === 'idle' || this.state === 'sit');
      body.pos[0] = idleish ? Math.sin(this.t * 0.45 + this.def.seed) * s.rx * 0.06 : 0;
      body.scl = [1 + breath, 1 + breath, 1];
      if (this.state === 'petted' && this.def.species === 'cat') body.rot[2] = Math.sin(this.t * 40) * 0.004; // purr
      // eye saccades: quick glances while idle
      this.saccadeT = (this.saccadeT ?? 1) - dt; if (this.saccadeT < 0) { this.saccadeT = 0.7 + Math.random() * 2.6; this.lookYaw = (Math.random() - 0.5) * 0.9; this.lookPitch = (Math.random() - 0.5) * 0.25; if (Math.random() < 0.02 && this.state === 'idle') this.sneezeT = 0.5; }
      const gl = !this.lookAt && ['idle', 'sit', 'lie', 'bask', 'crouch'].includes(this.state) ? 1 : 0;
      this.glance = lerp(this.glance || 0, (this.lookYaw || 0) * gl, Math.min(1, dt * 9)); this.glanceP = lerp(this.glanceP || 0, (this.lookPitch || 0) * gl, Math.min(1, dt * 9));
      let sneeze = 0; if (this.sneezeT > 0) { this.sneezeT -= dt; sneeze = Math.sin((0.5 - this.sneezeT) / 0.5 * Math.PI) * 0.45; if (this.sneezeT < 0.05 && this.sneezeT > 0) this.game0 && this.game0.interact && this.game0.interact.parts.emit('mist', this.headWorld(), 3, { vel: [Math.sin(this.yaw) * 0.6, 0, Math.cos(this.yaw) * 0.6] }); }
      const headBob = (s.neckLen || 0) > (s.L || 0.3) * 0.35 ? Math.sin(ph * 2) * amp * 0.12 : Math.sin(ph * 2) * amp * 0.05;
      rig.neck.rot[0] = C.neckPitch + headBob + sneeze + this.glanceP; rig.neck.rot[1] = C.neckYaw - body.rot[1] * 0.8 + this.glance * 0.4;
      const upT = Math.min(0, C.bodyPitch + C.neckPitch); rig.head.rot[0] = C.headPitch - C.neckPitch * 0.25 - upT * 0.8 + (this.headTilt || 0); rig.head.rot[1] = C.headYaw + this.glance * 0.6; rig.head.rot[2] = this.headCock || 0;
      if (this.forceJaw > 0) { this.forceJaw -= dt; C.jaw = 0.5; }
      if (rig.jaw) rig.jaw.rot[0] = C.jaw;
      for (const e of rig.ears) { const sg = e.userData.sgn; const tw = this.twitch && this.twitch.ear === e ? Math.sin(this.twitch.t * 30) * 0.3 : 0; e.rot[2] = -sg * C.ear * 0.8; e.rot[0] = C.ear * 0.5 + tw; }
      if (this.twitch) { this.twitch.t -= dt; if (this.twitch.t <= 0) this.twitch = null; } else if (Math.random() < dt * 0.15 && rig.ears.length) this.twitch = { ear: rig.ears[(Math.random() * rig.ears.length) | 0], t: 0.25 };
      const n = rig.tail.length; const wagSpeed = 6 + C.wag * 8;
      for (let i = 0; i < n; i++) {
        const seg = rig.tail[i];
        seg.rot[0] = (i === 0 ? C.tailRaise : C.tailCurl) + (i > 0 ? Math.sin(this.t * 1.3 - i * 0.6) * 0.04 : 0);
        seg.rot[1] = Math.sin(this.t * wagSpeed - i * 0.7) * (0.08 + C.wag * 0.35) * (i + 1) / n * (this.def.species === 'cat' ? 0.6 : 1);
        if (i === 0) seg.rot[1] += -Math.sin(this.phase) * Math.min(1, this.vel * 2) * 0.25;
        if (this.def.species === 'cat' && (this.state === 'crouch' || this.mood() < 40) && i === n - 1) seg.rot[1] += Math.sin(this.t * 14) * 0.5;
        if (this.def.species === 'squirrel') { const flick = Math.pow(Math.max(0, Math.sin(this.t * 2.1)), 12); seg.rot[0] += flick * 0.5 * (i % 2 ? -1 : 1); }
      }
    }
    animBird(dt, sp, C) {
      const rig = this.rig, s = this.spec;
      this.phase += dt * (C.wingOpen > 0.5 ? 18 : sp * 25);
      const hop = C.wingOpen < 0.5 && sp > 0.02 ? Math.abs(Math.sin(this.phase * 0.5)) * s.legH * 0.6 : 0;
      this.alt = C.alt;
      rig.body.pos[1] = s.legH + s.r * 0.85 + C.bodyY + hop + C.alt;
      rig.body.rot[0] = C.bodyPitch - (C.wingOpen > 0.5 ? 0.2 : 0);
      rig.neck.rot[0] = C.neckPitch; rig.head.rot[1] = C.headYaw;
      for (const w of rig.wings) { const sg = w.userData.sgn; const fold = 1 - C.wingOpen; const flap = Math.sin(this.phase) * 0.9 * C.wingOpen;
        w.rot[1] = sg * fold * Math.PI * 0.47; w.rot[2] = sg * (flap + fold * -0.15); w.rot[0] = fold * 0.12; }
      for (const L of rig.legs) { L.upper.rot[0] = C.wingOpen > 0.5 ? 0.9 : Math.sin(this.phase * 0.5 + (L.sgn > 0 ? 0 : Math.PI)) * 0.2 * Math.min(1, sp * 5); }
      if (rig.tail[0] && !(this.display > 0)) rig.tail[0].rot[0] = Math.sin(this.t * 2) * 0.05 + (C.wingOpen > 0.5 ? 0.2 : 0);
    }
    animFish(dt, sp, C) {
      const rig = this.rig, s = this.spec, a = rig.mat.anim;
      const freq = 4 + sp * 14 / Math.max(s.L, 0.03) * 0.15;
      this.wave += dt * freq;
      a.wiggle[2] = this.wave; a.wiggle[0] = s.L * (0.04 + Math.min(0.06, sp * 0.3));
      const A = a.wiggle[0], k = a.wiggle[1];
      for (const f of rig.fins) {
        if (f.userData.tail) { const z = f.userData.z; const env = Math.pow(Math.max(0, 0.38 - z / s.L), 1.6); f.pos[0] = A * env * Math.sin(z * k - this.wave); f.rot[1] = A * env * k * Math.cos(z * k - this.wave) * 0.8; }
        if (f.userData.pec) f.rot[1] = f.userData.pec * (2.4 + Math.sin(this.t * 6 + f.userData.pec) * 0.3);
      }
      rig.body.rot[0] = clamp(-(this.climb || 0) * 2, -0.5, 0.5);
    }
    animSnake(dt, sp, C) {
      const rig = this.rig, s = this.spec, a = rig.mat.anim;
      this.wave += sp * dt * rig.wave.k * 1.0 + dt * 0.3;
      a.wiggle[2] = this.wave; a.wiggle[0] = rig.wave.A * (0.6 + Math.min(1, sp * 3) * 0.6);
      const A = a.wiggle[0], k = rig.wave.k; const z = rig.head.userData.z;
      rig.head.pos[0] = A * Math.sin(z * k - this.wave);
      rig.head.rot[1] = Math.atan(A * k * Math.cos(z * k - this.wave)) * 0.8;
      rig.head.rot[0] = this.state === 'eat' ? 0.3 : 0;
      if (rig.tongue) rig.tongue.visible = (this.t % (sp > 0.05 ? 1.2 : 3)) < 0.35 && Math.sin(this.t * 40) > -0.3;
      rig.headMat.anim.colA = a.colA;
    }
    syncNode() {
      if (!this.node) return;
      this.node.pos[0] = this.pos[0]; this.node.pos[1] = this.pos[1]; this.node.pos[2] = this.pos[2];
      this.node.rot[1] = this.yaw;
      if (this.kind === 'fish' && this.target) this.climb = clamp(((this.target[1] || 0) - this.pos[1]) * 2, -0.25, 0.25);
    }
    applyLOD(camPos, shadowsOn) {
      const rig = this.rig; if (!rig) return;
      if (rig.blob) rig.blob.visible = !shadowsOn && this.alt < 0.3;
      if (!rig.furNodes || !rig.furNodes.length) return;
      const d = Math.hypot(camPos[0] - this.pos[0], camPos[1] - this.pos[1], camPos[2] - this.pos[2]);
      const ref = Math.max(0.25, (rig.radius || 0.3)) * 9;
      const f = PS.clamp(1.6 - d / ref, 0.15, 1);
      for (const n of rig.furNodes) n.instances = Math.max(2, Math.round((n.userData.maxInst - 1) * f) + 1);
    }
    headWorld() { if (!this.rig || !this.rig.head) return this.pos; return this.rig.head.worldPos(); }
  }

  const NAMES = {
    cat: 'Luna,Milo,Oliver,Leo,Bella,Nala,Simba,Cleo,Mochi,Whiskers,Pumpkin,Shadow,Ziggy,Tofu,Pepper,Biscuit,Salem,Willow,Ginger,Smokey',
    dog: 'Max,Buddy,Bailey,Daisy,Rocky,Cooper,Lucy,Charlie,Rosie,Duke,Koda,Waffles,Scout,Penny,Bear,Ollie,Maple,Rex,Ziggy,Hazel',
    raccoon: 'Bandit,Rascal,Rocket,Trash Panda,Ringo,Mask,Scraps', weasel: 'Noodle,Slinky,Zippy,Sock Thief,Ferris,Dooks,Wiggles',
    possum: 'Possumbly,Hissy,Gremlin,Pearl,Opal,Tater,Marsupi', deer: 'Bambi,Clover,Fern,Willow,Dasher,Hazel,Antler',
    bird: 'Kiwi,Mango,Sunny,Pip,Tweety,Peaches,Rio,Echo,Skye,Cracker', squirrel: 'Nutmeg,Acorn,Hazel,Chip,Peanut,Twitch,Pecan',
    mouse: 'Pip,Squeak,Nibbles,Crumb,Button,Pebble', rat: 'Remy,Ratatouille,Splinter,Templeton,Ratsy,Mocha',
    fish: 'Bubbles,Nemo,Finn,Goldie,Splash,Captain,Gill', hamster: 'Hammy,Peanut,Cheeks,Nugget,Teddy,Biscuit',
    snake: 'Noodle,Monty,Sir Hiss,Kaa,Slinky,Basil,Medusa', chinchilla: 'Chilly,Dusty,Cloud,Velvet,Pebbles,Puff'
  };
  PS.randomName = (sp) => { const l = (NAMES[sp] || (PS.EXTRA_NAMES || {})[sp] || NAMES.cat).split(','); return l[(Math.random() * l.length) | 0]; };
  PS.Pet = Pet; PS.newPetDef = newPetDef; PS.NEEDS = NEEDS;
})(window.PS);
