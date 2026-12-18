/* Hollow Paws — PetEntity: a pet's 3D body, wandering AI and action playback */
(function (HP) {
  const PI = Math.PI, TAU = PI * 2;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ZERO_W = () => ({ sit: 0, lie: 0, eat: 0, aggro: 0, happy: 0, sick: 0, fly: 0, sleep: 0, coil: 0, play: 0, hang: 0, dead: 0, howl: 0 });

  class PetEntity {
    constructor(pet, opts) {
      this.pet = pet; this.opts = opts || {};
      this.v = HP.Pet.variety(pet); this.sp = HP.SPECIES[pet.sp]; this.plan = this.sp.plan;
      this.pos = v3(0, 0, 0); this.heading = Math.random() * TAU; this.pitch = 0;
      this.anim = { phase: 0, speed: 0, w: ZERO_W(), look: 0 };
      this.ai = { mode: 'idle', t: 1 + Math.random() * 2, target: null };
      this.act = null; this.dish = null;
      this.build();
      this.spawn();
    }
    build() {
      if (this.obj) { HP.gfx.scene.remove(this.obj); HP.disposeObj(this.obj); }
      this.v = HP.Pet.variety(this.pet);
      const res = HP.buildAnimal(this.v, this.pet, HP.gfx.q);
      this.res = res; this.rig = res.rig; this.obj = res.outer;
      this.obj.userData.petId = this.pet.id;
      this.height = res.height; this.length = res.length;
      const ag = HP.X ? HP.X.ageScale(this.pet) : 1; this._age = HP.X ? HP.X.ageStage(this.pet) : 'Adult';
      if (ag !== 1 && !this.opts.clinic) { this.obj.scale.multiplyScalar(ag); this.height *= ag; this.length *= ag; }
      const sm = this.v.sizeM;
      if (this.plan === 'quad') { this.walkSpeed = HP.clamp(sm * 1.1, 0.18, 1.6); this.stride = Math.max(0.05, this.v.morph.legLen * sm * 1.5); }
      else if (this.plan === 'bird') { this.walkSpeed = 0.45 * Math.min(1.5, sm * 2); this.stride = 0.12 * sm * 3; }
      else if (this.plan === 'spider' || this.plan === 'scorpion') { this.walkSpeed = 0.12 * Math.max(1, sm * 8); this.stride = sm * 0.35; }
      else if (this.plan === 'snake') { this.walkSpeed = 0.35; this.stride = 1; }
      else if (this.plan === 'fish') { this.walkSpeed = 0.12; this.stride = 1; }
      else { this.walkSpeed = 1.2; this.stride = 1; }
      this.ghostMats = null;
      if (this.pet.ghost) { HP.builder.ghostify(this.obj, 0.35); this.ghostMats = []; this.obj.traverse((o) => { if (o.material && !o.isSprite && !Array.isArray(o.material)) this.ghostMats.push(o.material); }); }
      HP.gfx.scene.add(this.obj);
      if (this.pos) this.applyTransform();
    }
    dispose() { if (this.obj) { HP.gfx.scene.remove(this.obj); HP.disposeObj(this.obj); this.obj = null; } this.removeDish(); }
    yardPoint() { const Y = HP.world.YARD; return v3(Y.x0 + Math.random() * (Y.x1 - Y.x0), 0, Y.z0 + Math.random() * (Y.z1 - Y.z0)); }
    tankPoint() { const T = HP.world.tank, c = T.center, h = T.half; const L = this.length * 0.5; return v3(c.x + (Math.random() * 2 - 1) * Math.max(0.05, h.x - L), c.y + (Math.random() * 2 - 1) * (h.y * 0.8), c.z + (Math.random() * 2 - 1) * Math.max(0.02, h.z - L * 0.3)); }
    spawn() {
      if (this.opts.clinic) { this.pos.copy(HP.world.clinic.table); this.heading = PI / 2; if (this.plan === 'fish') this.pos.y += 0.25; if (this.plan === 'bat') this.pos.y += 0.02; this.applyTransform(); return; }
      if (this.plan === 'fish') { this.fitTank(); this.pos.copy(this.tankPoint()); }
      else if (this.plan === 'bat') { this.pos.set((Math.random() - 0.5) * 8, 3 + Math.random() * 2, (Math.random() - 0.5) * 8); this.anim.w.fly = 1; this.ai.mode = 'fly'; }
      else this.pos.copy(this.yardPoint());
      this.applyTransform();
    }
    fitTank() {
      const maxL = HP.world.tank.half.x * 0.9;
      if (this.v.sizeM > maxL) { const k = maxL / this.v.sizeM; this.obj.scale.setScalar(this.v.sizeM * k); this.length *= k; this.height *= k; }
    }
    rebuild() { this.removeDish(); this.build(); if (this.plan === 'fish' && !this.opts.clinic) this.fitTank(); }

    do(name, dur) {
      this.act = { name, t: dur || 2.5 };
      if (name === 'eat') this.placeDish();
      if (this.plan === 'bat' && this.ai.mode !== 'land' && !this.opts.clinic) { this.ai.mode = 'land'; this.ai.target = this.yardPoint().setY(0); }
    }
    placeDish() {
      this.removeDish();
      if (this.plan === 'fish' || this.opts.clinic) return;
      const s = Math.max(0.12, Math.min(0.5, this.v.sizeM * 0.35));
      const g = new THREE.Group();
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(s, s * 0.8, s * 0.35, 18, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a3438, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }));
      bowl.position.y = s * 0.17; g.add(bowl);
      const food = new THREE.Mesh(new THREE.CircleGeometry(s * 0.92, 16), new THREE.MeshStandardMaterial({ color: 0x5a2a1a, roughness: 0.9 })); food.rotation.x = -PI / 2; food.position.y = s * 0.25; g.add(food);
      const reach = this.plan === 'quad' ? (this.v.morph.L * 0.5 + this.v.morph.neckLen * 0.7 + this.v.morph.headL * 0.8) * this.v.sizeM : this.length * 0.6;
      g.position.set(this.pos.x + Math.sin(this.heading) * reach, 0, this.pos.z + Math.cos(this.heading) * reach);
      HP.gfx.scene.add(g); this.dish = g;
    }
    removeDish() { if (this.dish) { HP.gfx.scene.remove(this.dish); HP.disposeObj(this.dish); this.dish = null; } }

    steer(target, speed, dt, turnRate) {
      const dx = target.x - this.pos.x, dz = target.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      const want = Math.atan2(dx, dz);
      let da = want - this.heading; while (da > PI) da -= TAU; while (da < -PI) da += TAU;
      this.heading += HP.clamp(da, -turnRate * dt, turnRate * dt);
      const fwd = Math.max(0, Math.cos(da));
      const step = Math.min(d, speed * dt * fwd);
      this.pos.x += Math.sin(this.heading) * step; this.pos.z += Math.cos(this.heading) * step;
      this.avoid();
      return { d, step };
    }

    update(dt, t) {
      if (!this.obj) return;
      const p = this.pet, a = this.anim, ai = this.ai;
      const tw = ZERO_W();
      let speed = 0;
      if (this.act) { this.act.t -= dt; if (this.act.t <= 0) { this.act = null; this.removeDish(); } }
      const act = this.act && this.act.name;
      const sleeping = p.sleeping && !p.ghost;
      if (act === 'eat') { tw.eat = 1; if (this.plan === 'quad') tw.sit = 0; if (Math.random() < dt * 4) HP.audio && HP.audio.chew(); }
      if (act === 'happy') { tw.happy = 1; if (this.plan === 'quad' && this.v.sp !== 'dog') tw.sit = 0.8; }
      if (act === 'play') { tw.play = 1; tw.happy = 0.8; }
      if (act === 'aggro') { tw.aggro = 1; }
      if (act === 'groom') { tw.happy = 0.4; tw.sit = 0.5; }
      if (act === 'sit') { tw.sit = 1; tw.happy = 0.5; }
      if (act === 'dead') { tw.lie = 1; tw.dead = 1; }
      if (act === 'howl') { tw.sit = 1; tw.howl = 1; }
      if (sleeping) { tw.sleep = 1; tw.lie = 1; tw.coil = 1; tw.hang = 1; }
      if (p.ill || p.s.health < 30) tw.sick = 0.8;
      if (!act && p.s.mood > 75) tw.happy = 0.3;
      if (!act && HP.world.bloodMoon && this.v.strain.id === 'blood') tw.aggro = 0.35;
      const clinic = this.opts.clinic;
      // walk to the coffin bed before sleeping
      const S = HP.game.S;
      const myBed = HP.v15 && HP.v15.bedTarget ? HP.v15.bedTarget(this) : null;
      if (sleeping && !clinic && S && !this.inBed && (myBed || (S.inv && S.inv.coffinbed && this.plan === 'quad' && this.v.sizeM < 1.3))) {
        const bed = myBed || HP.world.bedPos;
        if (bed) {
          const r = this.steer(bed, this.walkSpeed * 0.8, dt, 3);
          if (r.d < 0.35) this.inBed = true; else { tw.sleep = 0; tw.lie = 0; speed = r.step / dt; }
        }
      }
      if (!sleeping) this.inBed = false;
      // creepy stare at the camera
      a.stareT = (a.stareT || 0) - dt;
      if (!act && !sleeping && !clinic && a.stareT < -6 && Math.random() < dt * 0.06) a.stareT = 2.5 + Math.random() * 2;
      if (a.stareT > 0) {
        const cp = HP.gfx.camera.position, want = Math.atan2(cp.x - this.pos.x, cp.z - this.pos.z);
        let da = want - this.heading; while (da > PI) da -= TAU; while (da < -PI) da += TAU;
        a.lookTarget = HP.clamp(da, -1.3, 1.3); a.lookT = 0.3; tw.aggro = Math.max(tw.aggro, 0.15);
      }
      // lunge (bite / strike)
      if (this.lunge > 0) { this.lunge -= dt; tw.aggro = 1; const ls = this.walkSpeed * 3; this.pos.x += Math.sin(this.heading) * ls * dt; this.pos.z += Math.cos(this.heading) * ls * dt; speed = ls; }

      if (clinic) {
        if (!act && !sleeping) { if (this.plan === 'quad') tw.sit = 0.6; if (this.plan === 'snake') tw.coil = 1; }
      } else if (this.plan === 'fish') {
        if (this.script && this.script.t3) { ai.target = this.script.t3; ai.t = 1; }
        if (!ai.target || ai.t <= 0) { ai.target = this.tankPoint(); ai.t = 3 + Math.random() * 5; }
        ai.t -= dt;
        const sp = (act === 'play' ? 0.3 : act === 'eat' ? 0.12 : 0.07) * (sleeping ? 0.2 : 1);
        const r = this.steer(ai.target, sp, dt, 1.6);
        this.pos.y = HP.damp(this.pos.y, ai.target.y, 0.8, dt);
        if (r.d < 0.06) ai.t = 0;
        speed = r.step / dt / 0.1;
        const T = HP.world.tank;
        this.pos.x = HP.clamp(this.pos.x, T.center.x - T.half.x, T.center.x + T.half.x);
        this.pos.z = HP.clamp(this.pos.z, T.center.z - T.half.z, T.center.z + T.half.z);
      } else if (this.plan === 'bat') {
        speed = this.updateBat(dt, t, tw, sleeping, act);
      } else if (this.plan === 'bird' && (ai.mode === 'flyto' || ai.mode === 'perch' || ai.mode === 'flyback')) {
        speed = this.updateBirdFlight(dt, tw, sleeping);
      } else if (this.script && !p.ghost && !sleeping) {
        // hands-on action: the player directs this pet
        const sc = this.script; let moving = false;
        if (sc.target) {
          const dx = sc.target.x - this.pos.x, dz = sc.target.z - this.pos.z, d = Math.hypot(dx, dz);
          if (d > (sc.stop || 0.2)) { const r = this.steer(sc.target, this.walkSpeed * (sc.speed || 1), dt, 5); speed = r.step / dt; moving = true; }
          sc.d = d; sc.arrived = !moving;
        } else sc.arrived = true;
        if (!moving && sc.face) {
          const want = Math.atan2(sc.face.x - this.pos.x, sc.face.z - this.pos.z);
          let da = want - this.heading; while (da > PI) da -= TAU; while (da < -PI) da += TAU;
          this.heading += HP.clamp(da, -4 * dt, 4 * dt);
        }
        if (sc.w && (!moving || sc.wMove)) for (const k in sc.w) tw[k] = sc.w[k];
        if (sc.w && moving && sc.wMoveKeys) sc.wMoveKeys.forEach((k) => { tw[k] = sc.w[k]; });
      } else if (!act && !sleeping && !p.ghost) {
        ai.t -= dt;
        if (ai.mode === 'idle' || ai.mode === 'sit' || ai.mode === 'lie') {
          if (ai.mode === 'sit') tw.sit = 1;
          if (ai.mode === 'lie') { tw.lie = 1; tw.coil = 1; }
          if (ai.mode === 'idle' && this.plan === 'snake') tw.coil = 0.6;
          if (ai.t <= 0) {
            const hr = S ? S.hour : 22, night = hr < 4 || hr >= 22 ? 0.12 : hr < 7 ? -0.15 : 0;
            const r = Math.random() - night + (this.aiBias || 0);
            if (this.plan === 'bird' && r < 0.18 && HP.world.perches.length) { ai.mode = 'flyto'; ai.from = this.pos.clone(); ai.target = HP.world.perches[Math.floor(Math.random() * HP.world.perches.length)].clone(); ai.k = 0; }
            else if (r < 0.62) { ai.mode = 'walk'; ai.target = this.yardPoint(); ai.run = p.s.mood > 70 && p.s.energy > 50 && Math.random() < 0.3; }
            else if (r < 0.8 && this.plan === 'quad') { ai.mode = 'sit'; ai.t = 4 + Math.random() * 6; }
            else if (r < 0.92) { ai.mode = 'lie'; ai.t = 5 + Math.random() * 8; }
            else { ai.mode = 'idle'; ai.t = 2 + Math.random() * 4; }
          }
        } else if (ai.mode === 'walk') {
          const sp = this.walkSpeed * (ai.run ? 2.2 : 1) * (p.ill ? 0.6 : 1) * (p.s.energy < 20 ? 0.6 : 1);
          const r = this.steer(ai.target, sp, dt, this.plan === 'snake' ? 0.9 : 3);
          speed = r.step / dt;
          if (r.d < 0.15 || ai.t < -20) { ai.mode = 'idle'; ai.t = 1.5 + Math.random() * 4; }
        }
      } else if (p.ghost) {
        ai.t -= dt; if (!ai.target || ai.t <= 0) { ai.target = this.yardPoint(); ai.t = 6; }
        const r = this.steer(ai.target, this.walkSpeed * 0.4, dt, 1.5); speed = r.step / dt;
      }
      if (act === 'play' && this.plan !== 'fish' && this.plan !== 'bat' && !clinic) {
        // zoomies: little circles
        this.heading += dt * 2.5;
        const sp = this.walkSpeed * 1.6;
        this.pos.x += Math.sin(this.heading) * sp * dt; this.pos.z += Math.cos(this.heading) * sp * dt;
        speed = sp;
        const Y = HP.world.YARD; this.pos.x = HP.clamp(this.pos.x, Y.x0, Y.x1); this.pos.z = HP.clamp(this.pos.z, Y.z0, Y.z1);
      }
      // weights + gait
      for (const k in a.w) a.w[k] = HP.damp(a.w[k], tw[k], k === 'aggro' ? 10 : 4, dt);
      a.speed = speed / (this.walkSpeed || 1);
      if (this.plan === 'snake') a.distStep = (speed * dt) / this.v.sizeM;
      else a.phase = (a.phase + dt * speed / (this.stride || 1)) % 1;
      // vocal
      a.vocal = Math.max(0, (a.vocal || 0) - dt * 2);
      if (this.ghostMats) { const o = 0.22 + 0.16 * Math.sin(t * 2.2); this.ghostMats.forEach((m) => { m.opacity = o; }); }
      const fn = HP.anim[this.sp.build || this.plan];
      if (fn) fn(this, dt, t);
      this.applyTransform(t);
    }

    updateBat(dt, t, tw, sleeping, act) {
      const ai = this.ai, W = HP.world;
      if (sleeping || ai.mode === 'hang') {
        if (ai.mode !== 'hang' && ai.mode !== 'tohang') { ai.mode = 'tohang'; ai.target = W.perches.length ? W.perches[Math.floor(Math.random() * W.perches.length)].clone() : v3(9, 4, -4); }
        if (ai.mode === 'tohang') {
          tw.fly = 1;
          const tgt = ai.target.clone().add(v3(0, -this.height * 0.6, 0));
          const d = this.pos.distanceTo(tgt);
          this.flyToward(tgt, 2.5, dt);
          if (d < 0.15) ai.mode = 'hang';
          return 1.2;
        }
        tw.hang = 1; tw.fly = 0; tw.sleep = sleeping ? 1 : 0;
        if (!sleeping && Math.random() < dt * 0.1) ai.mode = 'fly';
        return 0;
      }
      if (ai.mode === 'land') {
        if (!act) { ai.mode = 'fly'; return 1; }
        const tgt = ai.target;
        const d = this.pos.distanceTo(tgt);
        if (d > 0.05) { tw.fly = 1; this.flyToward(tgt, 3, dt); return 1.2; }
        tw.fly = 0; this.pos.y = 0;
        return 0;
      }
      ai.mode = 'fly'; tw.fly = 1;
      ai.ang = (ai.ang || Math.random() * TAU) + dt * 0.55;
      const r = 5 + Math.sin(t * 0.3 + this.pet.id.length) * 2;
      const tgt = v3(Math.cos(ai.ang) * r, 3 + Math.sin(t * 0.8) * 1.2, 2 + Math.sin(ai.ang) * r);
      this.flyToward(tgt, 3, dt);
      return 1.2;
    }
    flyToward(tgt, sp, dt) {
      const d = new THREE.Vector3().subVectors(tgt, this.pos);
      const len = d.length();
      if (len > 0.001) {
        const step = Math.min(len, sp * dt);
        this.pos.addScaledVector(d.normalize(), step);
        const want = Math.atan2(d.x, d.z);
        let da = want - this.heading; while (da > PI) da -= TAU; while (da < -PI) da += TAU;
        this.heading += da * Math.min(1, dt * 5);
      }
    }
    updateBirdFlight(dt, tw, sleeping) {
      const ai = this.ai;
      if (ai.mode === 'flyto' || ai.mode === 'flyback') {
        tw.fly = 1;
        ai.k = Math.min(1, ai.k + dt * 0.35);
        const p = new THREE.Vector3().lerpVectors(ai.from, ai.target, ai.k);
        p.y += Math.sin(ai.k * PI) * 2.5;
        const dx = p.x - this.pos.x, dz = p.z - this.pos.z;
        if (Math.hypot(dx, dz) > 0.001) this.heading = Math.atan2(dx, dz);
        this.pos.copy(p);
        if (ai.k >= 1) { if (ai.mode === 'flyto') { ai.mode = 'perch'; ai.t = 6 + Math.random() * 10; } else { ai.mode = 'idle'; ai.t = 2; } }
        return 1;
      }
      // perched
      ai.t -= dt;
      if (sleeping) tw.sleep = 1;
      if (ai.t <= 0 && !sleeping) { ai.mode = 'flyback'; ai.from = this.pos.clone(); ai.target = this.yardPoint(); ai.k = 0; }
      return 0;
    }

    avoid() {
      if (this.opts.clinic || this.plan === 'fish' || this.plan === 'bat') return;
      const me = Math.max(0.12, this.length * 0.45);
      const push = (cx, cz, r) => { const dx = this.pos.x - cx, dz = this.pos.z - cz, d = Math.hypot(dx, dz); if (d < r && d > 1e-4) { this.pos.x = cx + dx / d * r; this.pos.z = cz + dz / d * r; } };
      PetEntity.OBST.forEach((o) => push(o[0], o[1], o[2] + me));
      if (HP.game && HP.game.ents) HP.game.ents.forEach((o) => { if (o === this || !o.obj || o.plan === 'fish' || o.plan === 'bat' || o.pet.ghost) return; push(o.pos.x, o.pos.z, me + Math.max(0.12, o.length * 0.45)); });
    }
    applyTransform(t) {
      const o = this.obj; if (!o) return;
      let y = this.pos.y;
      if (this.plan !== 'fish' && this.plan !== 'bat' && this.plan !== 'bird' && !this.opts.clinic) y = HP.world.groundAt(this.pos.x, this.pos.z);
      if (this.plan === 'bird' && this.ai.mode !== 'flyto' && this.ai.mode !== 'flyback' && this.ai.mode !== 'perch' && !this.opts.clinic) y = HP.world.groundAt(this.pos.x, this.pos.z);
      if (this.pet.ghost) y += 0.15 * this.v.sizeM + Math.sin((t || 0) * 2) * 0.05 * this.v.sizeM;
      o.position.set(this.pos.x, y, this.pos.z);
      o.rotation.set(0, this.heading, 0);
      if (this.plan === 'bat' && this.anim.w.hang > 0.5) { o.rotation.z = PI; }
      if (this.plan === 'fish' && this.ai.target) { const dy = this.ai.target.y - this.pos.y; o.rotation.x = HP.clamp(-dy * 2, -0.4, 0.4); }
      this.pos.y = this.plan === 'fish' || this.plan === 'bat' || (this.plan === 'bird' && this.ai.mode !== 'idle' && this.ai.mode !== 'walk' && this.ai.mode !== 'sit' && this.ai.mode !== 'lie') ? this.pos.y : 0;
    }
    focusPoint() { return new THREE.Vector3(this.obj.position.x, this.obj.position.y + this.height * (this.plan === 'bat' && this.anim.w.hang > 0.5 ? -0.4 : 0.55), this.obj.position.z); }
    focusDist() { return HP.clamp(Math.max(this.height * 3.2, this.length * 2.4), 0.35, 12); }
  }
  PetEntity.OBST = [[-7, -6, 1.15], [-2.5, -7, 0.9], [1.8, -6.2, 0.3], [3.0, -6.2, 0.3], [9.5, -4.5, 0.7], [-9, 9, 0.15], [9, 9, 0.15], [0, -9.5, 0.15], [-6, 2, 0.15], [6, 2, 0.15]];
  HP.PetEntity = PetEntity;
})(window.HP);
