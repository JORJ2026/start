// Night Keeper — Pet: needs simulation, AI & animation
(function (NK) {
  'use strict';
  const U = NK.U;
  const SPEED = { cat: [0.7, 2.6], dog: [1.0, 3.0], raccoon: [0.6, 1.8], weasel: [0.6, 2.0], opossum: [0.4, 1.0], deer: [0.9, 2.8], squirrel: [0.5, 2.2], mouse: [0.25, 0.9], rat: [0.35, 1.2], hamster: [0.18, 0.5], chinchilla: [0.35, 1.4], snake: [0.22, 0.4], bird: [0.4, 2.2], fish: [0.08, 0.25] };
  const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();

  class Pet {
    constructor(game, data) {
      this.game = game; this.data = data;
      this.breed = NK.Breeds.BY_ID[data.breedId];
      this.species = this.breed.species; this.meta = NK.Breeds.SPECIES[this.species];
      if (!data.needs) data.needs = { hunger: 80, thirst: 80, hygiene: 85, fun: 70, energy: 85, health: 100 };
      if (data.bond === undefined) data.bond = 20;
      this.state = 'idle'; this.stateT = 2 + Math.random() * 3; this.target = null; this.waypoints = [];
      this.t = Math.random() * 10; this.phase = 0; this.speed = 0; this.heading = Math.random() * Math.PI * 2;
      this.blinkT = 2; this.soundT = 6 + Math.random() * 10; this.shine = 0; this.alarm = 0; this.puff = 0;
    }
    get name() { return this.data.name; }
    get diff() { return this.breed.difficulty; }
    build(scene, gfx) {
      this.rig = NK.Models.build(this.breed, gfx);
      this.root = this.rig.root; scene.add(this.root);
      if (this.rig.shells) this.rig.shells.forEach(s => s.castShadow = false);
      // hitbox for interaction
      const h = Math.max(0.12, this.rig.height), l = Math.max(0.15, this.rig.length);
      this.hit = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.12, l * 0.5), h, l), new THREE.MeshBasicMaterial({ visible: false }));
      this.hit.position.y = h / 2; this.hit.userData.pet = this;
      if (this.rig.kind === 'snake') { scene.add(this.hit); } else this.root.add(this.hit);
      if (this.rig.kind !== 'quad') this.hit.scale.setScalar(this.rig.kind === 'bird' ? 2.2 : 1);
      this.radius = U.clamp(this.rig.length * 0.3, 0.06, 0.35);
      // spawn position
      const W = this.game.world;
      let p = this.data.pos ? new THREE.Vector3(this.data.pos[0], 0, this.data.pos[2]) : null;
      if (this.species === 'fish') { p = W.tank.center.clone(); }
      else if (!p || W.blocked(p.x, p.z, this.radius)) p = W.randomPointIn(this.data.room || 'living');
      this.pos = p.clone(); this.root.position.copy(p);
      if (this.species === 'bird') { this.pos.copy(W.perches[0]); this.root.position.copy(this.pos); this.state = 'perch'; }
      if (this.rig.kind === 'snake') { this.rig.spine.forEach((s, i) => s.set(p.x, this.rig.girth, p.z - i * this.rig.segLen)); NK.Models.updateSnake(this.rig); }
      this.rig.eyes.forEach(e => e.userData.baseScaleY = e.scale.y);
    }
    dispose(scene) {
      scene.remove(this.root); if (this.hit.parent) this.hit.parent.remove(this.hit);
      this.root.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    }
    worldPos(out) { out = out || new THREE.Vector3(); if (this.rig.kind === 'snake') return out.copy(this.rig.spine[0]); return out.copy(this.root.position).setY(this.root.position.y + this.rig.height * 0.6); }
    mood() { const n = this.data.needs; return (n.hunger + n.thirst + n.hygiene + n.fun + n.energy + n.health) / 6; }
    moodLabel() { const m = this.mood(); if (this.data.sick) return 'Unwell'; if (m > 80) return 'Content'; if (m > 60) return 'Okay'; if (m > 40) return 'Restless'; if (m > 20) return 'Distressed'; return 'Desperate'; }
    say(force) { const pos = this.worldPos(); const pitch = this.species === 'dog' ? 1.6 - this.breed.size * 0.6 : this.species === 'cat' ? 1.1 - (this.breed.size - 1) * 0.3 : 1; NK.Audio.play(this.meta.sound, pos, pitch); }

    // ------------------------------------------------ needs
    simulate(dt, mult) {
      const n = this.data.needs; const d = this.meta.decay * (0.55 + this.diff * 0.18) * mult;
      const sleeping = this.state === 'sleep';
      n.hunger -= 0.2 * d * dt; n.thirst -= 0.25 * d * dt; n.hygiene -= 0.08 * d * dt; n.fun -= (sleeping ? 0.05 : 0.18) * d * dt;
      n.energy += sleeping ? 1.4 * dt : -0.11 * d * dt;
      let hurt = 0; ['hunger', 'thirst', 'hygiene', 'energy'].forEach(k => { if (n[k] < 12) hurt += 0.18; });
      if (this.data.sick) hurt += 0.12 * (0.5 + this.diff * 0.25);
      if (hurt) n.health -= hurt * dt * mult; else if (this.mood() > 55) n.health += 0.08 * dt;
      Object.keys(n).forEach(k => n[k] = U.clamp(n[k], 0, 100));
      if (!this.data.sick && mult > 0) {
        const p = (n.hygiene < 25 ? 0.004 : 0.0004) * (0.4 + this.diff * 0.3) * mult;
        if (Math.random() < p * dt) this.getSick(U.pick(['tummy', 'parasites', 'infection', n.hygiene < 25 ? 'parasites' : 'tummy']));
      }
      if (n.fun < 20 || n.hunger < 20) this.data.bond = Math.max(0, this.data.bond - 0.02 * dt);
    }
    getSick(cond) { if (this.data.sick) return; this.data.sick = cond; const names = { tummy: 'an upset stomach', parasites: 'parasites', infection: 'an infection', wound: 'a wound' }; NK.UI.toast(`${this.name} has ${names[cond] || cond}. Check the store for medicine.`, 'warn'); }
    apply(eff, label) {
      const n = this.data.needs; Object.entries(eff || {}).forEach(([k, v]) => { if (k === 'bond') this.data.bond = U.clamp(this.data.bond + v, 0, 100); else if (k in n) n[k] = U.clamp(n[k] + v, 0, 100); });
      NK.UI.floatText(this.worldPos(), label || '♥');
    }

    // ------------------------------------------------ AI
    goTo(p, run) { this.target = p.clone(); this.run = !!run; const W = this.game.world; this.waypoints = W.path(W.roomAt(this.pos.x, this.pos.z), W.roomAt(p.x, p.z)); }
    setState(s, t) { this.state = s; this.stateT = t === undefined ? 3 + Math.random() * 5 : t; }
    think() {
      const g = this.game, W = g.world, n = this.data.needs;
      if (this.species === 'fish' || this.species === 'bird') return; // handled in their update
      const pp = g.player.pos;
      const distP = Math.hypot(pp.x - this.pos.x, pp.z - this.pos.z);
      if (n.energy < 22 && this.state !== 'sleep') { this.goTo(W.spots.petBed.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.4, 0, (Math.random() - 0.5) * 0.4))); this.setState('tosleep', 20); return; }
      if (n.hunger < 45 && g.bowl.food > 0 && NK.Items.fits(NK.Items.BY_ID[g.bowl.foodType] || {}, this.species)) { this.goTo(W.bowls.foodPos); this.setState('toeat', 15); return; }
      if (n.thirst < 45 && g.bowl.water > 0 && this.species !== 'snake') { this.goTo(W.bowls.waterPos); this.setState('todrink', 15); return; }
      const r = Math.random();
      if (this.data.follow || (this.data.bond > 40 && r < 0.35 && distP > 2.5)) { const a = Math.random() * Math.PI * 2; const tp = new THREE.Vector3(pp.x + Math.cos(a) * 1.1, 0, pp.z + Math.sin(a) * 1.1); if (!W.blocked(tp.x, tp.z, this.radius)) { this.goTo(tp, distP > 5); this.setState('walk', 8); return; } }
      if (r < 0.65) { const room = Math.random() < 0.7 ? (W.roomAt(this.pos.x, this.pos.z) || 'living') : U.pick(Object.keys(W.rooms)); this.goTo(W.randomPointIn(room, 0.7)); this.setState('walk', 12); }
      else this.setState(Math.random() < 0.5 ? 'idle' : 'sit', 4 + Math.random() * 6);
    }
    stare(at, dur) { this.staring = at.clone(); this.setState('stare', dur || 6); this.target = null; this.waypoints = []; this.puff = 1; if (['cat', 'snake', 'opossum'].includes(this.species)) NK.Audio.play('hiss', this.worldPos()); else if (this.species === 'dog' || this.species === 'raccoon') NK.Audio.play('growl', this.worldPos()); }

    // ------------------------------------------------ update
    update(dt) {
      const g = this.game; this.t += dt; this.stateT -= dt;
      if (this.rig.kind === 'fish') return this.updateFish(dt);
      if (this.rig.kind === 'bird') return this.updateBird(dt);
      // state machine
      if (this.state === 'sleep') { if (this.data.needs.energy >= 98 || this.stateT < -40) this.setState('idle', 2); }
      else if (this.state === 'stare') { if (this.stateT <= 0) { this.staring = null; this.setState('idle', 1); } }
      else if (!this.target && this.stateT <= 0) this.think();
      // movement
      let moving = false;
      if (this.target && this.state !== 'stare' && this.state !== 'sleep') {
        const wp = this.waypoints.length ? this.waypoints[0] : this.target;
        _v.set(wp.x - this.pos.x, 0, wp.z - this.pos.z); const d = _v.length();
        const arrive = this.waypoints.length ? 0.25 : Math.max(0.12, this.radius * 0.8);
        if (d < arrive) { if (this.waypoints.length) this.waypoints.shift(); else this.arrived(); }
        else {
          const want = Math.atan2(_v.x, _v.z);
          this.heading += U.angleDiff(this.heading, want) * Math.min(1, dt * 5);
          if (this.rig.kind === 'snake') this.heading += Math.sin(this.t * 3.2) * dt * 1.8;
          const sp = SPEED[this.species] || [0.5, 1.5]; const max = (this.run ? sp[1] : sp[0]) * Math.max(0.6, Math.sqrt(this.breed.size || 1));
          this.speed = U.damp(this.speed, max, 4, dt);
          if (!this.tryMove(dt)) { this.blockedT = (this.blockedT || 0) + dt; if (this.blockedT > 1.2) { this.target = null; this.waypoints = []; this.blockedT = 0; this.stateT = 0.5; } } else this.blockedT = 0;
          moving = true;
        }
      }
      if (!moving) this.speed = U.damp(this.speed, 0, 6, dt);
      if (this.state === 'stare' && this.staring) { const want = Math.atan2(this.staring.x - this.pos.x, this.staring.z - this.pos.z); this.heading += U.angleDiff(this.heading, want) * Math.min(1, dt * 4); }
      // ambient voice
      this.soundT -= dt; if (this.soundT < 0) { this.soundT = 15 + Math.random() * 30; if (this.state !== 'sleep' && Math.hypot(g.player.pos.x - this.pos.x, g.player.pos.z - this.pos.z) < 9) this.say(); }
      if (this.rig.kind === 'snake') return this.animSnake(dt, moving);
      this.root.position.set(this.pos.x, 0, this.pos.z); this.root.rotation.y = this.heading;
      this.animQuad(dt, moving);
    }
    tryMove(dt) {
      const W = this.game.world; const step = this.speed * dt;
      for (const off of [0, 0.6, -0.6, 1.2, -1.2]) {
        const h = this.heading + off; const nx = this.pos.x + Math.sin(h) * step, nz = this.pos.z + Math.cos(h) * step;
        if (!W.blocked(nx, nz, this.radius)) { this.pos.x = nx; this.pos.z = nz; if (off) this.heading += off * 0.2; return true; }
      }
      return false;
    }
    arrived() {
      const g = this.game; this.target = null; const n = this.data.needs;
      if (this.state === 'toeat' && g.bowl.food > 0) { const it = NK.Items.BY_ID[g.bowl.foodType]; g.bowl.food--; this.apply(it ? it.eff : { hunger: 35 }, '🍖'); g.onPetAction && g.onPetAction(this, 'feed'); this.setState('eat', 3); }
      else if (this.state === 'todrink' && g.bowl.water > 0) { g.bowl.water = Math.max(0, g.bowl.water - 1); this.apply({ thirst: 55 }, '💧'); g.onPetAction && g.onPetAction(this, 'water'); this.setState('eat', 2.5); }
      else if (this.state === 'tosleep') { this.setState('sleep', 40); }
      else this.setState(Math.random() < 0.4 ? 'sit' : 'idle', 2 + Math.random() * 5);
    }

    // ------------------------------------------------ animation
    animQuad(dt, moving) {
      const r = this.rig, P = r.P, g = this.game;
      const sp = this.speed / Math.max(0.3, r.scale);
      this.phase += dt * (3 + sp * 5.5);
      const amp = U.clamp(sp * 0.45, 0, 0.75);
      const lying = this.state === 'sleep', sitting = this.state === 'sit' && !moving;
      this.pose = U.damp(this.pose || 0, lying ? 1 : sitting ? 0.5 : 0, 4, dt);
      const breathe = 1 + Math.sin(this.t * (lying ? 1.6 : 2.8)) * 0.012;
      r.body.scale.set(breathe, breathe, 1);
      r.legs.forEach((L, i) => {
        const off = (i === 0 || i === 3) ? 0 : Math.PI; const s = Math.sin(this.phase + off);
        let hip = s * amp, knee = Math.max(0, -Math.cos(this.phase + off)) * amp * 1.1 * (L.front ? -1 : 1) * -1;
        if (this.pose > 0.01) {
          if (this.pose > 0.6) { hip = U.lerp(hip, L.front ? -1.35 : 1.35, this.pose); knee = U.lerp(knee, L.front ? 0.2 : -2.2, this.pose); }
          else if (!L.front) { hip = U.lerp(hip, 1.2, this.pose * 2); knee = U.lerp(knee, -2.3, this.pose * 2); }
        }
        L.hip.rotation.x = hip; L.knee.rotation.x = knee;
      });
      const lieY = P.lr * 2.4 + P.bh * 0.6;
      const sitDrop = this.pose <= 0.5 ? this.pose * 2 : 1;
      r.body.position.y = U.lerp(r.bodyY, lieY, Math.max(0, (this.pose - 0.5) * 2)) + Math.abs(Math.sin(this.phase * 2)) * amp * P.bh * 0.08 - (this.pose <= 0.5 ? sitDrop * P.ll * 0.25 : 0);
      r.body.rotation.x = this.pose <= 0.5 ? -sitDrop * 0.35 : U.lerp(-0.35, 0, (this.pose - 0.5) * 2);
      // head: look at player
      const pp = g.player.pos; _v.set(pp.x - this.pos.x, 0, pp.z - this.pos.z);
      const dist = _v.length();
      let yaw = 0, pitch = 0;
      if (this.state === 'stare' && this.staring) { yaw = 0; pitch = -0.2; }
      else if (dist < 4 && !lying) { yaw = U.clamp(U.angleDiff(this.heading, Math.atan2(_v.x, _v.z)), -0.9, 0.9); pitch = -0.25; }
      else if (lying) { pitch = 0.35; }
      else if (moving) pitch = 0.1;
      if (this.state === 'eat') pitch = 0.9 + Math.sin(this.t * 10) * 0.1;
      r.head.rotation.y = U.damp(r.head.rotation.y, yaw, 5, dt); r.head.rotation.x = U.damp(r.head.rotation.x, pitch, 5, dt);
      if (r.jaw) r.jaw.rotation.x = this.state === 'eat' ? Math.max(0, Math.sin(this.t * 14)) * 0.25 : 0;
      // tail
      if (r.tail.length) {
        const happy = this.data.bond / 100 * 0.6 + this.mood() / 100 * 0.4;
        let wag = 0, freq = 1.5;
        if (this.species === 'dog') { wag = happy > 0.5 && dist < 5 ? 0.45 : 0.12; freq = happy > 0.5 ? 12 : 3; }
        else if (this.species === 'cat') { wag = this.state === 'stare' ? 0.5 : 0.15; freq = this.state === 'stare' ? 7 : 1.4; }
        else { wag = 0.12; freq = 2; }
        if (lying) wag *= 0.2;
        r.tail.forEach((s, i) => { s.rotation.y = Math.sin(this.t * freq - i * 0.6) * wag * (0.3 + i * 0.12); });
        if (r.tail.base) r.tail.base.scale.setScalar(1 + this.puff * 0.35);
      }
      this.puff = Math.max(0, this.puff - dt * 0.15);
      r.ears.forEach((e, i) => { e.userData.twT = (e.userData.twT || Math.random() * 5) - dt; if (e.userData.twT < 0) { e.userData.twT = 3 + Math.random() * 6; e.userData.tw = 0.3; } e.userData.tw = Math.max(0, (e.userData.tw || 0) - dt); e.rotation.y = Math.sin(e.userData.tw * 30) * 0.15 * (e.userData.tw > 0 ? 1 : 0) + (this.state === 'stare' ? (i ? -0.5 : 0.5) : 0); });
      this.animEyes(dt, lying);
    }
    animEyes(dt, closed) {
      this.blinkT -= dt; let k = 1;
      if (this.blinkT < 0) { k = 0.1; if (this.blinkT < -0.12) this.blinkT = 2 + Math.random() * 5; }
      if (closed) k = 0.08;
      this.rig.eyes.forEach(e => { e.scale.y = k; e.material.emissiveIntensity = this.shine; if (this.redEyes) e.material.emissive.setHex(0xff1010); else e.material.emissive.set(this.meta.shine); });
    }
    animSnake(dt, moving) {
      const r = this.rig;
      // head moves along heading with lateral undulation
      const wig = Math.sin(this.t * 4) * (moving ? 0.9 : 0.1);
      const h = this.heading + wig * 0.35;
      const head = r.spine[0];
      if (moving) { head.x = this.pos.x; head.z = this.pos.z; }
      head.y = r.girth;
      for (let i = 1; i < r.spine.length; i++) {
        const a = r.spine[i - 1], b = r.spine[i];
        _v.subVectors(b, a); _v.y = 0; const l = _v.length() || 1; _v.multiplyScalar(r.segLen / l);
        b.set(a.x + _v.x, r.girth * (1 - 0.1 * Math.min(1, i / 6)), a.z + _v.z);
      }
      NK.Models.updateSnake(r);
      r.head.rotation.y = this.heading + wig * 0.3;
      this.hit.position.set(head.x, 0.08, head.z);
      // tongue flick
      this.tongueT = (this.tongueT || 2) - dt; if (this.tongueT < 0) { this.tongueT = 1.5 + Math.random() * 3; this.flick = 0.5; }
      this.flick = Math.max(0, (this.flick || 0) - dt); r.tongue.scale.setScalar(this.flick > 0 ? 0.6 + Math.abs(Math.sin(this.flick * 25)) * 0.5 : 0.01);
      this.animEyes(dt, false); this.rig.eyes.forEach(e => e.scale.y = 1);
    }
    updateFish(dt) {
      const r = this.rig, tank = this.game.world.tank;
      if (!this.target || this.pos.distanceTo(this.target) < 0.05) { this.target = new THREE.Vector3(U.lerp(tank.min.x + 0.06, tank.max.x - 0.06, Math.random()), U.lerp(tank.min.y + 0.05, tank.max.y - 0.05, Math.random()), U.lerp(tank.min.z + 0.05, tank.max.z - 0.05, Math.random())); }
      if (this.feedTarget) this.target.copy(this.feedTarget);
      _v.subVectors(this.target, this.pos); const d = _v.length(); _v.normalize();
      const want = Math.atan2(_v.x, _v.z); this.heading += U.angleDiff(this.heading, want) * Math.min(1, dt * 2);
      const sp = this.feedTarget ? 0.2 : 0.07 + Math.sin(this.t * 0.5) * 0.02;
      this.pos.x += Math.sin(this.heading) * sp * dt; this.pos.z += Math.cos(this.heading) * sp * dt; this.pos.y += _v.y * sp * dt;
      this.pos.x = U.clamp(this.pos.x, tank.min.x, tank.max.x); this.pos.y = U.clamp(this.pos.y, tank.min.y, tank.max.y); this.pos.z = U.clamp(this.pos.z, tank.min.z, tank.max.z);
      if (this.feedTarget && d < 0.05) { this.feedTarget = null; }
      this.root.position.copy(this.pos); this.root.rotation.y = this.heading + Math.sin(this.t * 6) * 0.08;
      r.tail[0].rotation.y = Math.sin(this.t * 9) * 0.45; r.fins.forEach((f, i) => { if (i > 1) f.rotation.z = Math.sin(this.t * 5 + i) * 0.4; });
      r.root.rotation.z = Math.sin(this.t * 1.2) * 0.05;
      this.hit.position.set(0, 0, 0);
      this.animEyes(dt, false); r.eyes.forEach(e => e.scale.y = 1);
    }
    updateBird(dt) {
      const r = this.rig, W = this.game.world;
      if (this.state === 'perch' || this.state === 'idle') {
        if (this.stateT <= 0) {
          // pick perch or floor spot
          const room = W.roomAt(this.pos.x, this.pos.z) || 'study';
          const local = W.perches.filter(p => W.roomAt(p.x, p.z) === room);
          if (local.length && Math.random() < 0.65) this.target = U.pick(local).clone(); else this.target = W.randomPointIn(Math.random() < 0.25 ? U.pick(Object.keys(W.rooms)) : room, 0.8);
          const tr = W.roomAt(this.target.x, this.target.z);
          if (tr !== room) { const wp = W.path(room, tr); if (wp.length) this.target = wp[0].clone().setY(1.6); }
          this.from = this.pos.clone(); this.flyT = 0; this.flyDur = Math.max(1, this.from.distanceTo(this.target) / 2.2);
          // only fly within reasonable distance – through door if needed: just arc high
          this.setState('fly', 99);
          if (this.data.follow) { const pp = this.game.player.pos; const pr = W.roomAt(pp.x, pp.z); if (pr === room) this.target = new THREE.Vector3(pp.x + 0.3, 1.9, pp.z + 0.3); else { const wp = W.path(room, pr); if (wp.length) this.target = wp[0].clone().setY(1.6); } this.flyDur = Math.max(1, this.from.distanceTo(this.target) / 2.2); }
        }
        r.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (0.08 + Math.max(0, Math.sin(this.t * 0.7)) * 0.05));
        r.head.rotation.y = Math.sin(this.t * 0.8) * 0.6; r.head.rotation.z = Math.sin(this.t * 0.37) * 0.25;
        r.body.position.y = 0.075 * r.scale + Math.sin(this.t * 3) * 0.001;
      } else if (this.state === 'fly') {
        this.flyT += dt; const k = U.clamp(this.flyT / this.flyDur, 0, 1); const e = k * k * (3 - 2 * k);
        // avoid walls: fly via door waypoints when crossing rooms
        const p = _v.lerpVectors(this.from, this.target, e); p.y += Math.sin(k * Math.PI) * 0.8;
        this.heading += U.angleDiff(this.heading, Math.atan2(this.target.x - this.from.x, this.target.z - this.from.z)) * Math.min(1, dt * 6);
        this.pos.copy(p);
        r.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (0.6 + Math.sin(this.t * 32) * 1.1));
        r.body.rotation.x = -0.1;
        if (k >= 1) { this.setState('perch', 4 + Math.random() * 10); r.body.rotation.x = -0.55; }
        if (Math.random() < dt * 0.3) this.say();
      }
      this.root.position.copy(this.pos); this.root.rotation.y = this.heading;
      this.soundT -= dt; if (this.soundT < 0) { this.soundT = 10 + Math.random() * 20; this.say(); }
      this.animEyes(dt, false);
    }
    serialize() { const p = this.rig && this.rig.kind === 'snake' ? this.rig.spine[0] : this.pos; this.data.pos = p ? [p.x, p.y, p.z] : null; return this.data; }
  }
  NK.Pet = Pet;
})(window.NK);
