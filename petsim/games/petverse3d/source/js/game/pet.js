/* PetVerse 3D — Pet: needs simulation state + 3D behaviour/animation */
PS.Pet = (function () {
  const V3 = THREE.Vector3;
  const NEED_KEYS = ['hunger', 'thirst', 'energy', 'hygiene', 'fun', 'social', 'health'];
  let nextId = 1;
  const rand = (a, b) => a + Math.random() * (b - a);
  const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

  class Pet {
    constructor(d) {
      this.id = d.id || ('p' + Date.now().toString(36) + (nextId++));
      this.name = d.name; this.species = d.species; this.breedId = d.breedId;
      this.sex = d.sex || (Math.random() < .5 ? 'female' : 'male');
      this.ageDays = d.ageDays != null ? d.ageDays : rand(3, 30);
      this.needs = d.needs || { hunger: 80, thirst: 80, energy: 85, hygiene: 85, fun: 75, social: 70, health: 100 };
      this.bond = d.bond || 20; this.sick = d.sick || null; this.seed = d.seed || Math.random() * 100;
      this.habitatKey = d.habitatKey || null;
      this.handled = 0; this.pos = new V3(); this.heading = Math.random() * Math.PI * 2;
      this.state = 'idle'; this.timer = 1; this.target = null; this.t = Math.random() * 10;
      this.anim = { walk: 0, lie: 0, eat: 0, happy: 0, phase: 0, blink: 2, look: 0, lookT: 0, sad: 0, fly: 0, swimSpeed: 0, speed: 0, jaw: 0, sit: 0, cl: 0, camLook: 0 };
      this.queue = null; this.model = null;
      const TR = PS.data.TRAITS;
      this.trait = d.trait || TR[Math.floor(Math.random() * TR.length)].id;
      this.fav = d.fav || null; this.weight = d.weight != null ? d.weight : 1;
      this.tricks = d.tricks || []; this.trickProg = d.trickProg || {};
      this.nextBday = d.nextBday || (Math.floor(this.ageDays / 30) + 1) * 30;
      this.vitC = d.vitC || 0; this.alerted = {}; this.messT = rand(3, 9); this.vel = 0; this.pant = 0;
      this.adoptedDay = d.adoptedDay || (PS.Game && PS.Game.day) || 1;
    }
    get traitDef() { return PS.data.TRAITS.find(t => t.id === this.trait) || PS.data.TRAITS[0]; }
    get favFood() {
      if (!this.fav) { const foods = PS.data.ITEMS.filter(i => (i.cat === 'food' || i.cat === 'ingredient') && i.species.includes(this.species) && !(i.toxic || []).includes(this.species)); const f = foods[Math.floor((this.seed * 7919) % Math.max(1, foods.length))]; this.fav = f ? f.id : 'none'; }
      return this.fav;
    }
    get trust() { const T = PS.data.TRUST; let r = T[0]; for (const t of T) if (this.bond >= t[0]) r = t; return r; }
    get weightText() { const w = this.weight; return w < .85 ? 'Underweight' : w < 1.15 ? 'Ideal' : w < 1.35 ? 'Chubby' : 'Overweight'; }
    get S() { return PS.data.SPECIES[this.species]; }
    get breed() { return PS.data.BREEDS[this.species].find(b => b.id === this.breedId) || PS.data.BREEDS[this.species][0]; }
    get diff() { return this.breed.diff || 2; }
    get hab() {
      const k = this.habitatKey || (this.species === 'fish' && this.breed.shape === 'koi' ? 'pond' : this.breed.hab || this.S.habitat);
      return PS.World.HAB[k];
    }
    get mood() { const n = this.needs; return (n.hunger + n.thirst * (this.S.noWater ? 0 : 1) + n.energy + n.hygiene + n.fun * 1.3 + n.social + n.health * 1.5) / (6.8 - (this.S.noWater ? 1 : 0)); }
    get moodEmoji() { if (this.sick) return '🤒'; if (this.state === 'sleep') return '😴'; const m = this.mood; return m > 80 ? '😄' : m > 62 ? '🙂' : m > 45 ? '😐' : m > 28 ? '😟' : '😭'; }
    get scale() { const S = this.S, b = this.breed; const grow = .62 + .38 * Math.min(1, this.ageDays / 12); return (['bird', 'fish', 'snake', 'poultry'].includes(this.species) ? 1 : b.size) * grow; }
    get ageText() { const d = this.ageDays; return d < 4 ? 'Baby' : d < 12 ? 'Young' : d < 60 ? 'Adult' : 'Senior'; }

    toJSON() { return { id: this.id, name: this.name, species: this.species, breedId: this.breedId, sex: this.sex, ageDays: this.ageDays, needs: this.needs, bond: this.bond, sick: this.sick, seed: this.seed, pos: this.pos.toArray(), habitatKey: this.habitatKey, trait: this.trait, fav: this.fav, weight: this.weight, tricks: this.tricks, trickProg: this.trickProg, nextBday: this.nextBday, vitC: this.vitC, adoptedDay: this.adoptedDay }; }

    /* ---------------- 3D ---------------- */
    buildModel(Q, parent) {
      this.disposeModel();
      const br = Object.assign({}, this.breed, { _seed: this.seed });
      this.model = PS.Models.build(this.species, br, Q);
      this.model.root.userData.petId = this.id;
      this.model.root.scale.setScalar(this.scale);
      (parent || PS.World.scene).add(this.model.root);
      if (this.pos.lengthSq() === 0) this.placeRandom();
      this.syncRoot();
      this.pickables = [];
      this.model.root.traverse(o => { if (o.userData.pickable) this.pickables.push(o); });
      if (!Q.shadows && this.model.kind !== 'fish' && PS.World.blobTex) {
        const sz = Math.max(this.model.size.L || .3, this.model.size.height) * 1.1;
        const blob = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), new THREE.MeshBasicMaterial({ map: PS.World.blobTex, transparent: true, depthWrite: false }));
        blob.rotation.x = -Math.PI / 2; blob.position.y = .004; blob.renderOrder = 2; this.model.root.add(blob); this.model.blob = blob;
      }
      this._tint = -1;
    }
    disposeModel() { if (this.model) { this.model.root.parent && this.model.root.parent.remove(this.model.root); PS.Models.dispose(this.model); this.model = null; } }
    placeRandom() { this.pos.copy(this.randomPoint()); }
    randomPoint() {
      const h = this.hab;
      if (h.type === 'yard') {
        const W = PS.World;
        this.climb = false; this.swim = false;
        if (this.S.body && this.S.body.primate && Math.random() < .35 && W.HAB.frame) { const f = W.HAB.frame; this.climb = true; return new V3(f.c.x + rand(-.4, .4), f.levels[Math.random() < .5 ? 0 : 1], f.c.z + rand(-.4, .4)); }
        if (this.breed.duck && Math.random() < .45) { const p = W.HAB.pond; this.swim = true; const a = rand(0, 6.28), r = Math.sqrt(Math.random()) * p.r * .7; return new V3(p.c.x + Math.cos(a) * r, .3, p.c.z + Math.sin(a) * r); }
        for (let i = 0; i < 12; i++) { const wide = Math.random() < .35; const p = new V3(wide ? rand(-12.5, 12.5) : rand(-6, 6), 0, wide ? rand(-4, 16.5) : rand(-3.5, 8)); if (!W.inObstacle || !W.inObstacle(p.x, p.z, .3)) return p; }
        return new V3(rand(-3, 3), 0, rand(-2, 4));
      }
      if (h.type === 'pen' || h.type === 'pond') { const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * h.r * .8; return new V3(h.c.x + Math.cos(a) * r, h.type === 'pond' ? rand(h.y0 + .04, h.y1 - .05) : 0, h.c.z + Math.sin(a) * r); }
      if (h.type === 'aqua') { const m = .08; return new V3(rand(h.min.x + m, h.max.x - m), rand(h.min.y + .05, h.max.y - .05), rand(h.min.z + .05, h.max.z - .05)); }
      if (h.type === 'table') { const a2 = rand(0, Math.PI * 2), r2 = Math.random() * h.r * .6; return new V3(h.c.x + Math.cos(a2) * r2, h.c.y, h.c.z + Math.sin(a2) * r2 * .6); }
      if (h.type === 'terra') return new V3(rand(h.min.x + .2, h.max.x - .1), h.min.y, rand(h.min.z, h.max.z));
      if (h.type === 'perch') { if (Math.random() < .3) return new V3(rand(h.min.x + .3, h.max.x - .3), 0, rand(h.min.z + .3, h.max.z - .3)); const p = PS.World.perchPts[Math.floor(Math.random() * PS.World.perchPts.length)]; return p.clone(); }
      return new V3();
    }
    syncRoot() { if (!this.model) return; this.model.root.position.copy(this.pos); this.model.root.rotation.order = 'YXZ'; this.model.root.rotation.set(0, this.heading, 0); if (this.model.kind === 'fish') this.model.root.rotation.x = -(this.pitch || 0); }
    focusPoint() { const h = this.model ? this.model.size.height * this.scale : .3; return this.pos.clone().add(new V3(0, h * .6, 0)); }
    viewDist() { const s = this.model ? Math.max(this.model.size.height, (this.model.size.L || .3) * .8) * this.scale : .4; return Math.max(.35, s * 4.2); }

    /* ---------------- needs (gameHours elapsed) ---------------- */
    tickNeeds(h, G) {
      const S = this.S, n = this.needs, dm = .55 + .15 * this.diff;
      const bonus = G.bonuses(this.species);
      const night = G.hour < 6 || G.hour > 20;
      const asleep = this.state === 'sleep';
      const td = this.traitDef, X = PS.World.x || {}, outdoor = this.hab.type === 'yard' || this.hab.type === 'perch';
      const season = X.season || 0;
      for (const k in S.decay) {
        let r = S.decay[k] * dm * (bonus[k] || 1) * ((td.decay && td.decay[k]) || 1);
        if (outdoor && X.weather === 'rain') { if (k === 'hygiene') r *= 1.6; if (k === 'fun') r *= 1.2; }
        if (outdoor && X.weather === 'snow' && k === 'energy') r *= 1.2;
        if (season === 1 && k === 'thirst') r *= 1.3;
        if (k === 'hygiene' && this.hab.type === 'yard' && PS.World.messes) r *= 1 + PS.World.messes.length * .06;
        if (k === 'hunger' && this.weight > 1.2) r *= .9;
        if (k === 'energy') { if (asleep) r = -22 * (bonus.energy || 1); else if (S.nocturnal && !night) r *= 1.5; }
        if (k === 'fun' && asleep) r *= .2; if (k === 'social' && asleep) r *= .3;
        if (!G.decayOn && r > 0) r = 0;
        n[k] = Math.max(0, Math.min(100, n[k] - r * h));
      }
      if (S.noWater) n.thirst = 100;
      if (G.decayOn) {
        let low = 0; for (const k of ['hunger', 'thirst', 'energy', 'hygiene', 'fun', 'social']) if (n[k] < 15) low++;
        let dh = low ? -3.5 * low : (this.mood > 60 ? 2.5 : 0);
        if (this.sick) dh -= (this.sick.sev || 2);
        if (S.needsHeat && this.hab.type === 'terra' && !G.owns('heatlamp')) { dh -= 2; if (Math.random() < .02 * h) this.makeSick(this.species === 'snake' ? 'mouthrot' : this.species === 'tortoise' ? 'tortresp' : 'mbd'); }
        if (S.needsVitC) { this.vitC += h; if (this.vitC > 48 && Math.random() < .03 * h) this.makeSick('scurvy'); }
        if (this.weight > 1.38 && Math.random() < .004 * h) this.makeSick('obesity');
        if (S.heatSensitive && season === 1 && G.hour > 12 && G.hour < 17 && !G.owns('cooling') && Math.random() < .003 * h) this.makeSick('heatstroke');
        n.health = Math.max(0, Math.min(100, n.health + dh * h));
        // illness
        if (!this.sick) {
          const p = .0035 * dm * (1 + low * 1.5) * (n.health < 50 ? 2 : 1) * (n.hygiene < 25 ? 2 : 1) * (td.sickMul || 1) * (X.weather === 'snow' && outdoor ? 1.3 : 1);
          if (Math.random() < p * h) this.makeSick();
        }
        if (this.species === 'chinchilla' && G.hour > 12 && G.hour < 16 && !G.owns('cooling') && Math.random() < .004 * h) this.makeSick('heatstroke');
        if (G.owns('autofeeder') && n.hunger < 35) { n.hunger = 55; G.toast(`🤖 Auto-feeder fed ${this.name}`); }
        this.bond = Math.max(0, this.bond - (this.mood < 35 ? .8 : .05) * h);
        // weight drifts with feeding vs activity
        if (n.hunger > 92) this.weight = Math.min(1.7, this.weight + .015 * h); else if (n.hunger < 25) this.weight = Math.max(.7, this.weight - .02 * h); else this.weight += (1 - this.weight) * .004 * h;
        // messes
        if (this.hab.type === 'yard' && ['dog', 'horse', 'goat', 'sheep', 'pig', 'camelid', 'poultry', 'raccoon', 'fox', 'ape', 'monkey', 'deer'].includes(this.species) && this.state !== 'sleep') {
          this.messT -= h * (td.messMul || 1);
          if (this.messT <= 0) { this.messT = rand(6, 12); if (PS.World.addMess) PS.World.addMess(this.pos.clone().add(new V3(Math.sin(this.heading) * -.3 * this.scale, 0, Math.cos(this.heading) * -.3 * this.scale)), (this.model ? this.model.size.R : .1) * this.scale * .5); }
        }
        // critical alerts
        for (const k of ['hunger', 'thirst', 'energy', 'hygiene', 'fun', 'social', 'health']) { if (k === 'thirst' && S.noWater) continue; if (n[k] < 20 && !this.alerted[k]) { this.alerted[k] = 1; G.alert && G.alert(this, k); } else if (n[k] > 40) this.alerted[k] = 0; }
      }
      if (this.ageDays >= this.nextBday) { this.nextBday += 30; G.birthday && G.birthday(this); }
      this.handled = Math.max(0, this.handled - h * 2);
      this.ageDays += h / 24;
      if (this.model) { const s = this.scale; if (Math.abs(this.model.root.scale.x - s) > .002) this.model.root.scale.setScalar(s); }
    }
    makeSick(id) {
      if (this.sick) return;
      let d;
      if (id) d = PS.data.DISEASES.find(x => x.id === id);
      if (!d) { const pool = PS.data.DISEASES.filter(x => x.sp.includes(this.species) && !['toxicity', 'cwd', 'foreign', 'parvo'].includes(x.id)); d = pool[Math.floor(Math.random() * pool.length)]; }
      if (!d) return;
      this.sick = { id: d.id, name: d.name, sym: d.sym, sev: 1.5 + Math.random() * 2 };
      PS.Game && PS.Game.toast(`🤒 ${this.name} seems unwell — ${{ sneeze: 'sneezing', cough: 'coughing', scratch: 'scratching a lot', limp: 'limping', thirst: 'drinking a lot', lethargy: 'very lethargic', none: 'off their food' }[d.sym] || 'not themselves'}.`, 'warn');
    }

    /* ---------------- behaviour ---------------- */
    command(kind, opts) { // called by Game for player actions; opts.onDone
      this.queue = Object.assign({ kind }, opts || {});
      const h = this.hab;
      let dest = null;
      if (kind === 'eat') dest = h.food || (h.type === 'aqua' || h.type === 'pond' ? null : null);
      if (kind === 'drink') dest = h.water;
      if (kind === 'sleep') dest = h.bed || null;
      if (h.type === 'aqua' || h.type === 'pond') { if (kind === 'eat') { const p = this.pos.clone(); p.y = (h.max ? h.max.y : h.y1) - .03; dest = p; } else dest = null; }
      if (h.type === 'perch' && kind === 'eat') dest = h.food.clone().add(new V3(.08, .02, 0));
      if (h.type === 'perch' && kind === 'sleep') dest = PS.World.perchPts[0];
      if (opts && opts.dest) dest = opts.dest;
      if (kind === 'walk' && h.type === 'yard') { this.walkPath = [new V3(-9, 0, -1.5), new V3(-10, 0, 15), new V3(0, 0, 16.5), new V3(10, 0, 15), new V3(9, 0, -1.5), new V3(0, 0, -2)]; this.walkI = 0; this.state = 'walkies'; this.target = this.walkPath[0]; return; }
      if (dest) {
        this.state = 'goto'; this.target = dest.clone();
        if ((kind === 'eat' || kind === 'drink') && this.model.kind === 'quad') {
          const off = (this.model.size.L * .5 + this.model.size.R * .7) * this.scale;
          const dir = this.pos.clone().sub(dest).setY(0); if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1); dir.normalize();
          this.target = dest.clone().addScaledVector(dir, off); this.faceTarget = dest.clone();
        }
      }
      else this.beginQueued();
    }
    beginQueued() {
      const q = this.queue; if (!q) return;
      const dur = { eat: 3.2, drink: 2.4, play: 6, pet: 3, clean: 3, sleep: 999, vet: 1, groom: 3, trick: 2.4, treat: 2, call: 1.5 }[q.kind] || 2;
      this.sleepT = 0;
      if (this.faceTarget) { this.heading = Math.atan2(this.faceTarget.x - this.pos.x, this.faceTarget.z - this.pos.z); this.faceTarget = null; }
      this.state = q.kind === 'eat' || q.kind === 'treat' ? 'eat' : q.kind === 'drink' ? 'drink' : q.kind === 'sleep' ? 'sleep' : q.kind === 'play' ? 'play' : q.kind === 'pet' || q.kind === 'call' ? 'petted' : q.kind === 'trick' ? 'trick' : 'busy';
      if (q.kind === 'trick') { this.trickAnim = trickAnim(q.trick); this.trickT = 0; this.trickHead0 = this.heading; }
      if (q.kind === 'eat' || q.kind === 'treat' || q.kind === 'drink') PS.World.setBowl && PS.World.setBowl(this, q.kind);
      PS.Audio && PS.Audio.voice(this, q.kind === 'pet' || q.kind === 'trick' || q.kind === 'call' ? 'happy' : q.kind === 'play' ? 'excited' : 'soft');
      this.timer = dur;
      const W = PS.World, p = this.focusPoint();
      if (q.kind === 'pet') W.fx.spawn('heart', p, 4, { size: .12 + this.scale * .05 });
      if (q.kind === 'clean') W.fx.spawn(q.fx || 'bubble', p, 14, { size: .08 + this.scale * .05, spread: .4 * Math.max(.4, this.scale) });
      if (q.kind === 'groom') W.fx.spawn('spark', p, 8, { size: .1 });
      if (q.kind === 'play') { this.playT = 0; this.playTarget = this.randomPoint(); if (this.hab.type === 'yard') { W.ball.visible = true; W.ball.position.copy(this.pos).add(new V3(0, .5, 0)); W.ballVel = new V3((Math.random() - .5) * 4, 3, 3 + Math.random() * 2); } if (this.hab.type === 'pen') W.wheelSpin = 5; }
      if (q.kind === 'eat' && (this.hab.type === 'aqua' || this.hab.type === 'pond')) W.fx.spawn('crumb', this.pos.clone().setY((this.hab.max ? this.hab.max.y : this.hab.y1) + .02), 8, { size: .02, up: -.05, spread: .2, life: 2.5 });
    }
    finishQueued() {
      const q = this.queue; this.queue = null;
      if (q && q.onDone) q.onDone();
      if (PS.World.ball.visible && q && q.kind === 'play') { PS.World.ball.visible = false; if (this.species === 'dog' || this.species === 'fox') this.pant = 10; }
      this.state = 'idle'; this.timer = rand(1, 3);
    }

    update(dt, G) {
      if (!this.model) return;
      this.t += dt;
      const a = this.anim, S = this.S, h = this.hab, m = this.model;
      const sc = this.scale;
      const size = m.size.height * sc;
      const walkSpeed = Math.max(.05, Math.min(1.5, size * 1.8)) * S.speed * .55;
      let moving = 0, speedMul = 1;
      const night = G.hour < 6 || G.hour > 20;
      // ---- state machine
      switch (this.state) {
        case 'idle':
          this.timer -= dt;
          if (this.timer <= 0) {
            const wantSleep = this.needs.energy < 18 || (!S.nocturnal ? night : (G.hour > 9 && G.hour < 17)) && this.needs.energy < 70 && Math.random() < .4;
            if (wantSleep && !this.queue && h.type !== 'aqua' && h.type !== 'pond') { this.state = 'sleep'; this.sleepT = 0; this.target = null; }
            else if (Math.random() < .25 && m.kind === 'quad' && SITTERS.includes(this.species)) { this.state = 'sit'; this.timer = rand(3, 8); }
            else if (Math.random() < .12 && (h.type === 'yard' || h.type === 'pen')) {
              const mates = G.pets.filter(q => q !== this && q.model && q.hab === h && q.state !== 'sleep' && q.pos.distanceTo(this.pos) < 8);
              if (mates.length) { const q = mates[Math.floor(Math.random() * mates.length)]; this.state = 'social'; this.mate = q; this.timer = 12; }
              else { this.state = 'wander'; this.target = this.randomPoint(); }
            }
            else if (Math.random() < .7) { this.state = 'wander'; this.target = this.randomPoint(); }
            else { this.timer = rand(1.5, 5); if (Math.random() < .15) PS.Audio && PS.Audio.voice(this, 'idle'); }
          }
          if (h.type === 'aqua' || h.type === 'pond') { this.state = 'wander'; this.target = this.randomPoint(); }
          break;
        case 'wander': case 'goto': {
          const arrived = this.steer(dt, this.target, walkSpeed * (this.state === 'goto' ? 1.8 : 1) * (this.sick && this.sick.sym === 'limp' ? .5 : 1));
          moving = 1; speedMul = this.state === 'goto' ? 1.8 : 1;
          if (arrived) { if (this.state === 'goto') this.beginQueued(); else { this.state = 'idle'; this.timer = rand(1, 4); } }
          break;
        }
        case 'play': {
          this.timer -= dt; this.playT += dt;
          if (h.type === 'yard') {
            const W = PS.World;
            if (W.ball.visible) { W.ballVel.y -= 9.8 * dt; W.ball.position.addScaledVector(W.ballVel, dt); if (W.ball.position.y < .035) { W.ball.position.y = .035; W.ballVel.y *= -.5; W.ballVel.x *= .85; W.ballVel.z *= .85; } W.ball.position.x = Math.max(-12, Math.min(12, W.ball.position.x)); W.ball.position.z = Math.max(-4, Math.min(16, W.ball.position.z)); }
            const tgt = W.ball.position.clone().setY(0);
            if (this.steer(dt, tgt, walkSpeed * 2.6, .15 + size * .3)) { W.ballVel.set((Math.random() - .5) * 5, 2.5 + Math.random() * 2, (Math.random() - .5) * 5); }
            moving = 1; speedMul = 2.6;
          } else {
            if (!this.playTarget || this.steer(dt, this.playTarget, walkSpeed * 2.2)) this.playTarget = this.randomPoint();
            moving = 1; speedMul = 2.2;
          }
          a.happy = 1;
          if (this.timer <= 0) this.finishQueued();
          break;
        }
        case 'eat': case 'drink': case 'petted': case 'busy':
          this.timer -= dt; if (this.state === 'petted') a.happy = 1;
          if (this.state === 'eat' && Math.random() < dt * 3 && h.type !== 'aqua') PS.World.fx.spawn('crumb', this.focusPoint().setY(this.pos.y + .03), 1, { size: .015 + sc * .01, up: .3, g: 2, life: .7 });
          if (this.state === 'eat' && (h.type === 'aqua' || h.type === 'pond')) { moving = 1; this.steer(dt, this.pos.clone().add(new V3(Math.sin(this.t) * .2, 0, Math.cos(this.t) * .2)).setY((h.max ? h.max.y : h.y1) - .03), walkSpeed); }
          if (this.timer <= 0) this.finishQueued();
          break;
        case 'interact': {
          const r = this.ictl ? this.ictl(dt, walkSpeed) : null;
          if (r) { moving = r.moving ? 1 : 0; speedMul = r.speedMul || 1; }
          break;
        }
        case 'sit':
          this.timer -= dt; if (this.timer <= 0) { this.state = 'idle'; this.timer = rand(.5, 2); }
          break;
        case 'social': {
          const q = this.mate; this.timer -= dt;
          if (!q || !q.model || this.timer <= 0) { this.state = 'idle'; this.timer = 1; break; }
          const arr = this.steer(dt, q.pos, walkSpeed * 1.2, (m.size.L * sc + q.model.size.L * q.scale) * .55 + .05);
          moving = arr ? 0 : 1;
          if (arr) { this.heading += angDiff(this.heading, Math.atan2(q.pos.x - this.pos.x, q.pos.z - this.pos.z)) * Math.min(1, dt * 4); this.socialT = (this.socialT || 0) + dt; a.happy = 1;
            if (this.socialT > 2.5) { this.socialT = 0; PS.World.fx.spawn('heart', this.focusPoint(), 2, { size: .08 + sc * .05 }); this.needs.social = Math.min(100, this.needs.social + 6); q.needs.social = Math.min(100, q.needs.social + 6); this.state = 'idle'; this.timer = 2; G.logEvent && G.logEvent(`${this.name} and ${q.name} hung out together.`); } }
          break;
        }
        case 'trick': {
          this.timer -= dt; this.trickT += dt; a.happy = 1;
          if (this.trickAnim === 'spin') this.heading = this.trickHead0 + Math.min(1, this.trickT / 1.6) * Math.PI * 2;
          if (this.timer <= 0) { this.heading = this.trickHead0; this.trickAnim = null; this.finishQueued(); }
          break;
        }
        case 'walkies': {
          const tgt = this.walkPath[this.walkI];
          if (this.steer(dt, tgt, walkSpeed * 1.7, .6)) { this.walkI++; if (this.walkI >= this.walkPath.length) { this.walkPath = null; this.finishQueued(); break; } this.target = this.walkPath[this.walkI]; }
          moving = 1; speedMul = 1.7; a.happy = .6;
          break;
        }
        case 'sleep':
          this.sleepT = (this.sleepT || 0) + dt;
          if (Math.random() < dt * .5) PS.World.fx.spawn('zzz', this.focusPoint(), 1, { size: .08 + sc * .06, up: .25, life: 2 });
          if (this.needs.energy >= 99 || (!G.decayOn && this.sleepT > 10) || this.sleepT > 600) { this.sleepT = 0; if (this.queue) this.finishQueued(); else { this.state = 'idle'; this.timer = 2; } }
          break;
      }
      // ground height: climbing frame, pond swimming
      if (h.type === 'yard') {
        let gy = 0; const W = PS.World;
        if (this.S.body && this.S.body.primate && W.HAB.frame && this.climb) { const f = W.HAB.frame; if (Math.hypot(this.pos.x - f.c.x, this.pos.z - f.c.z) < f.r) gy = this.target && this.target.y > 0 ? this.target.y : f.levels[0]; }
        if (this.breed.duck) { const p = W.HAB.pond; if (Math.hypot(this.pos.x - p.c.x, this.pos.z - p.c.z) < p.r * .92) gy = .3; }
        this.pos.y += (gy - this.pos.y) * Math.min(1, dt * 3.5);
        this.swimming = this.breed.duck && gy > .2;
        // separation from other pets
        if ((this._sepT = (this._sepT || 0) + dt) > .1) { this._sepT = 0; for (const q of G.pets) { if (q === this || !q.model || q.hab !== h) continue; const dx = this.pos.x - q.pos.x, dz = this.pos.z - q.pos.z, d = Math.hypot(dx, dz), min = (m.size.L * sc + q.model.size.L * q.scale) * .32 + .03; if (d > 0 && d < min && this.state !== 'social') { const push = (min - d) * .5; this.pos.x += dx / d * push; this.pos.z += dz / d * push; } } this.clampHab(); }
      }
      // look at the camera when selected
      a.camLook = 0;
      if (G.selected === this.id && (this.state === 'idle' || this.state === 'sit' || this.state === 'petted')) {
        const cp = PS.World.camera.position; let ang = angDiff(this.heading, Math.atan2(cp.x - this.pos.x, cp.z - this.pos.z));
        if (Math.abs(ang) < 1.6) a.camLook = ang;
      }
      if (this.pant > 0) this.pant -= dt;
      // dirt / wet / sick tint
      if (m.mat && m.mat.color && (this._tintT = (this._tintT || 0) + dt) > .5) {
        this._tintT = 0; const dirt = Math.max(0, (45 - this.needs.hygiene) / 45), wet = (PS.World.x && PS.World.x.wetness && (h.type === 'yard')) ? PS.World.x.wetness * .15 : 0;
        const key = Math.round(dirt * 20) + Math.round(wet * 20) * 100 + (this.sick ? 5000 : 0);
        if (key !== this._tint) { this._tint = key; m.mat.color.setRGB(1, 1, 1).lerp(new THREE.Color(.42, .33, .24), dirt * .55).multiplyScalar(1 - wet); if (this.sick) m.mat.color.lerp(new THREE.Color(.75, .78, .72), .25); }
      }
      // symptoms
      if (this.sick && Math.random() < dt * .25) { const s = this.sick.sym; PS.World.fx.spawn(s === 'scratch' ? 'angry' : s === 'sneeze' || s === 'cough' ? 'sweat' : 'sick', this.focusPoint(), 1, { size: .08 + sc * .06 }); }
      a.happy = Math.max(0, a.happy - dt * .6);
      a.speed = moving ? speedMul : 0;
      this.animate(dt, moving, speedMul, walkSpeed);
      this.syncRoot();
    }
    wake() { if (this.state === 'sleep') { this.state = 'idle'; this.timer = 1; if (this.queue && this.queue.kind === 'sleep') this.finishQueued(); } }

    steer(dt, target, speed, arriveR) {
      const h = this.hab, kind = this.model.kind;
      const d = new V3().subVectors(target, this.pos);
      const flat = Math.hypot(d.x, d.z);
      arriveR = arriveR || Math.max(.05, this.model.size.height * this.scale * .4);
      const groundBird = kind === 'bird' && this.model.ground;
      if (kind === 'fish' || (kind === 'bird' && !groundBird && (this.flying || d.length() > .5))) {
        const dist = d.length();
        if (dist < arriveR * .6) { this.flying = false; return true; }
        const yaw = Math.atan2(d.x, d.z);
        this.heading += angDiff(this.heading, yaw) * Math.min(1, dt * (kind === 'fish' ? 2.2 : 4));
        this.pitch = Math.atan2(d.y, Math.max(.01, flat)) * .7;
        const sp = (kind === 'bird' ? 2.2 : speed * 1.2) * dt;
        const fwd = new V3(Math.sin(this.heading), 0, Math.cos(this.heading));
        this.pos.addScaledVector(fwd, Math.min(sp, flat));
        this.pos.y += Math.sign(d.y) * Math.min(Math.abs(d.y), sp * .8);
        if (kind === 'bird') this.flying = dist > .05;
        this.clampHab();
        return false;
      }
      if (flat < arriveR) { this.vel *= .5; return true; }
      let yaw = Math.atan2(d.x, d.z);
      // steer around obstacles in the yard
      if (h.type === 'yard' && PS.World.inObstacle) {
        const look = Math.max(.6, this.model.size.L * this.scale);
        const ax = this.pos.x + Math.sin(this.heading) * look, az = this.pos.z + Math.cos(this.heading) * look;
        const ob = PS.World.inObstacle(ax, az, .15, this.breed.duck);
        if (ob && !(ob.frame && this.climb)) { const away = Math.atan2(this.pos.x - ob.x, this.pos.z - ob.z); const side = angDiff(away, yaw) > 0 ? 1 : -1; yaw = away + side * 1.4; }
      }
      const diff = angDiff(this.heading, yaw);
      this.heading += diff * Math.min(1, dt * 4);
      this.vel += (speed - this.vel) * Math.min(1, dt * 3);
      if (Math.abs(diff) < 1.3) { const step = Math.min(flat, this.vel * dt); this.pos.x += Math.sin(this.heading) * step; this.pos.z += Math.cos(this.heading) * step; this.distMoved = (this.distMoved || 0) + step; }
      if (h.type === 'yard' && PS.World.inObstacle) { const ob = PS.World.inObstacle(this.pos.x, this.pos.z, 0, this.breed.duck); if (ob && !(ob.frame && this.climb)) { const dx = this.pos.x - ob.x, dz = this.pos.z - ob.z, dd = Math.hypot(dx, dz) || 1; this.pos.x = ob.x + dx / dd * ob.r; this.pos.z = ob.z + dz / dd * ob.r; } }
      if (kind === 'bird' && !groundBird) this.pos.y = Math.max(0, this.pos.y + (target.y - this.pos.y) * Math.min(1, dt * 3));
      this.clampHab();
      return false;
    }
    clampHab() {
      const h = this.hab, p = this.pos;
      if (h.type === 'yard') { p.x = Math.max(h.min.x, Math.min(h.max.x, p.x)); p.z = Math.max(h.min.z, Math.min(h.max.z, p.z)); }
      else if (h.type === 'pen' || h.type === 'pond') { const dx = p.x - h.c.x, dz = p.z - h.c.z, r = Math.hypot(dx, dz), R = h.r * .9; if (r > R) { p.x = h.c.x + dx / r * R; p.z = h.c.z + dz / r * R; } if (h.type === 'pen') p.y = 0; else p.y = Math.max(h.y0 + .03, Math.min(h.y1 - .03, p.y)); }
      else if (h.type === 'aqua') { p.x = Math.max(h.min.x + .05, Math.min(h.max.x - .05, p.x)); p.y = Math.max(h.min.y, Math.min(h.max.y, p.y)); p.z = Math.max(h.min.z + .03, Math.min(h.max.z - .03, p.z)); }
      else if (h.type === 'table') { const dx = p.x - h.c.x, dz = p.z - h.c.z, r = Math.hypot(dx, dz); if (r > h.r) { p.x = h.c.x + dx / r * h.r; p.z = h.c.z + dz / r * h.r; } p.y = h.c.y; }
      else if (h.type === 'terra') { p.x = Math.max(h.min.x, Math.min(h.max.x, p.x)); p.z = Math.max(h.min.z, Math.min(h.max.z, p.z)); p.y = h.min.y; }
      else if (h.type === 'perch') { p.x = Math.max(h.min.x, Math.min(h.max.x, p.x)); p.y = Math.max(0, Math.min(h.max.y, p.y)); p.z = Math.max(h.min.z, Math.min(h.max.z, p.z)); }
    }

    /* ---------------- animation ---------------- */
    animate(dt, moving, speedMul, walkSpeed) {
      const m = this.model, a = this.anim, t = this.t;
      const k = 1 - Math.pow(.001, dt);
      const sleeping = this.state === 'sleep';
      a.walk += ((moving ? 1 : 0) - a.walk) * k * 1.5;
      a.lie += ((sleeping ? 1 : 0) - a.lie) * k * .7;
      a.eat += (((this.state === 'eat' || this.state === 'drink') ? 1 : 0) - a.eat) * k;
      a.sad = this.mood < 40 ? 1 : 0;
      // blink
      a.blink -= dt; let eyeY = 1;
      if (sleeping || a.lie > .6) eyeY = .08; else if (this.bliss > 0) eyeY = .35; else if (a.blink < 0) { eyeY = .1; if (a.blink < -.13) a.blink = rand(2, 6); }
      if (m.eyes) m.eyes.forEach(e => e.scale.y = eyeY);
      a.sit += (((this.state === 'sit' || (this.state === 'trick' && ['sit', 'wave', 'stand'].includes(this.trickAnim))) ? 1 : 0) - a.sit) * Math.min(1, k * 1.2);
      if (m.tongue) m.tongue.visible = !sleeping && (this.pant > 0 || (PS.World.x && PS.World.x.season === 1 && a.walk > .5) || (this.state === 'play'));
      if (m.kind === 'quad') this.animQuad(dt, speedMul, walkSpeed);
      else if (m.kind === 'bird') this.animBird(dt);
      else if (m.kind === 'fish') { m.u.uPhase.value += dt * (4 + a.walk * 6 * speedMul); m.u.uAmp.value = m.size.L * (.04 + a.walk * .05); m.pecs.forEach((p, i) => p.rotation.y = (i ? 1 : -1) * (.5 + Math.sin(t * 6 + i) * .3)); }
      else if (m.kind === 'snake') {
        const dist = (this.distMoved || 0); this.distMoved = 0;
        m.u.uPhase.value += dist * m.u.uK.value + dt * .4;
        m.u.uAmp.value = m.size.R * (2.5 + a.walk * 2.5) * (1 - a.lie * .4);
        const fl = (t % 5) < .5; m.tongue.visible = fl && Math.sin(t * 40) > 0;
        m.headG.rotation.y = Math.sin(t * .7) * .15 * (1 - a.walk);
        m.headG.position.y = m.size.R * .8 + a.happy * m.size.R * 2;
      }
    }
    animQuad(dt, speedMul, walkSpeed) {
      const m = this.model, a = this.anim, t = this.t, R = m.rest;
      const stride = Math.max(.02, m.size.legLen * 1.9);
      a.phase += dt * a.walk * walkSpeed * speedMul / (stride * this.scale) * Math.PI;
      const run = speedMul > 1.5 ? 1 : 0;
      const amp = (.45 + run * .3) * a.walk;
      const lie = a.lie;
      const sit = (a.sit || 0) * (1 - lie), hop = m.bunny, tr = (this.state === 'trick' || this.state === 'interact') ? this.trickAnim : null;
      const trT = this.trickT || 0;
      for (const L of m.legs) {
        // gallop: pairs move together at speed; bunnies hop with hind legs together
        let off = (L.front ? 0 : Math.PI) + (L.side > 0 ? Math.PI : 0);
        if (run) off = (L.front ? 0 : 2.2) + (L.side > 0 ? .35 : 0);
        if (hop) off = (L.front ? 0 : Math.PI) + (L.side > 0 ? .15 : 0);
        const ph = a.phase + off;
        const swing = Math.sin(ph) * amp;
        const lift = Math.max(0, Math.cos(ph)) * amp * 1.3;
        let hip = L.base + swing, knee = L.rest.k + (L.front ? lift : lift * .8);
        if (lie > 0) { hip = hip * (1 - lie) + (L.front ? L.base - 1.35 : L.base - 1.15) * lie; knee = knee * (1 - lie) + (L.front ? .1 : 2.3) * lie; }
        if (sit > 0) { const sh = L.front ? L.base + .85 * (m.primate ? 1.2 : 1) : L.base - 1.35, sk = L.front ? -.1 : 2.2; hip = hip * (1 - sit) + sh * sit; knee = knee * (1 - sit) + sk * sit; }
        if (tr === 'wave' && L.front && L.side > 0) { hip = L.base - 2.2 + Math.sin(t * 10) * .3; knee = -.4; }
        if (tr === 'bow' && L.front) { hip = L.base - 1.1; knee = .2; }
        L.hip.rotation.x = hip; L.knee.rotation.x = knee;
        L.hip.rotation.z = (L.sprawl || 0) * L.side + lie * L.side * .15;
      }
      let bob = Math.abs(Math.sin(a.phase)) * m.size.R * .12 * a.walk;
      if (hop) bob = Math.max(0, Math.sin(a.phase)) * m.size.legLen * 1.4 * a.walk;
      if (tr === 'jump') bob += Math.max(0, Math.sin(Math.min(1, trT / 1.2) * Math.PI)) * m.size.height * .8;
      m.bodyPivot.position.y = R.by + bob - lie * m.size.legLen * .88 - a.eat * m.size.legLen * .05 - sit * m.size.legLen * .55 - (tr === 'bow' ? m.size.legLen * .3 : 0);
      m.bodyPivot.rotation.x = R.bodyRot - sit * (m.primate ? .95 : .7) + (tr === 'bow' ? .35 : 0) + (hop ? -Math.sin(a.phase) * .15 * a.walk : 0);
      let rz = Math.sin(a.phase) * .03 * a.walk + lie * .25 * (this.sideLie || (this.sideLie = Math.random() < .5 ? 1 : -1)) * (this.species === 'cat' || this.species === 'dog' ? 1 : .3);
      if (tr === 'roll') rz = Math.min(1, trT / 1.8) * Math.PI * 2; if (tr === 'dead') rz = Math.min(1, trT / .5) * 1.5;
      if (this.shake > 0) { this.shake -= dt; rz += Math.sin(this.shake * 40) * .25 * Math.min(1, this.shake); }
      m.bodyPivot.rotation.z = rz;
      // breathing & weight
      const br = 1 + Math.sin(t * (this.state === 'sleep' ? 1.6 : 3.2)) * .018, wt = .85 + this.weight * .15;
      m.meshes[0].scale.set(br * wt, br * wt, 1);
      // neck / head
      const look = this.state === 'idle' ? Math.sin(t * .35 + this.seed) * .6 : 0;
      a.look += (look - a.look) * Math.min(1, dt * 2);
      m.neckPivot.rotation.x = R.neckRot + a.eat * 1.05 + lie * .55 + a.sad * .15 + sit * (m.primate ? .85 : .6);
      a.cl = (a.cl || 0) + ((a.camLook || 0) * .7 - (a.cl || 0)) * Math.min(1, dt * 3);
      m.headG.rotation.y = (a.camLook ? a.cl : a.look) * (1 - a.eat) + (this.state === 'petted' ? Math.sin(t * 2) * .2 : 0);
      m.headG.rotation.x = -R.theta + a.eat * .4 - lie * .3 + Math.sin(a.phase * 2) * .04 * a.walk + (this.sick && this.sick.sym === 'cough' && (t % 3) < .4 ? Math.sin(t * 40) * .1 : 0);
      m.headG.rotation.z = this.state === 'petted' ? Math.sin(t * 1.5) * .18 : 0;
      a.jaw = this.state === 'eat' || this.state === 'drink' ? Math.max(0, Math.sin(t * 9)) * .35 : (this.state === 'play' && this.species === 'dog' ? .3 : 0);
      if (m.jawPivot) m.jawPivot.rotation.x = a.jaw;
      // ears
      m.ears.forEach((e, i) => { const tw = Math.sin(t * 13 + i) * (Math.sin(t * .5 + i * 3 + this.seed) > .93 ? .3 : 0); e.rotation.x = e.userData.rest.x + tw - a.sad * .25; });
      // tail
      const happy = Math.max(a.happy, this.mood > 70 ? .3 : 0);
      const wagS = this.species === 'dog' ? 6 + happy * 12 : this.species === 'cat' ? 1.5 + happy * 1.5 : 3 + happy * 5;
      const wagA = this.species === 'dog' ? .08 + happy * .45 : .1 + happy * .15;
      const curl = this.species === 'cat' && lie > .5 ? lie : 0; // cats curl their tail around them when sleeping
      m.tail.forEach((s, i) => { s.rotation.y = Math.sin(t * wagS - i * .55) * wagA * (this.state === 'sleep' ? .1 : 1) + curl * (i ? .35 : .9) * (this.sideLie || 1); s.rotation.x = s.userData.rest - (i === 0 ? a.sad * .5 + lie * .4 + (this.sick ? .35 : 0) : 0) + Math.sin(t * 1.3 - i * .4) * .03 - curl * (i ? s.userData.rest : 0); });
    }
    animBird(dt) {
      const m = this.model, a = this.anim, t = this.t;
      const fly = this.flying ? 1 : 0;
      a.fly += (fly - a.fly) * Math.min(1, dt * 6);
      m.bodyPivot.rotation.x = m.rest.bodyRot + a.fly * .45 + a.eat * (m.ground ? .6 : .35);
      const walkBob = m.ground ? Math.abs(Math.sin(t * 9)) * m.size.R * .12 * a.walk : 0;
      m.bodyPivot.position.y = m.rest.by + Math.sin(t * 2.5) * .004 * (1 - a.fly) + walkBob - (this.swimming ? m.rest.by * .9 : 0);
      if (m.ground) m.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 9 + i * Math.PI) * .5 * a.walk);
      if (this.state === 'trick' && this.trickAnim === 'jump') m.bodyPivot.position.y += Math.max(0, Math.sin(Math.min(1, (this.trickT || 0) / 1.2) * Math.PI)) * m.size.R * 2;
      m.wings.forEach(w => {
        const s = w.userData.side;
        w.rotation.x = 1.45 * (1 - a.fly) + .15 * a.fly;
        w.rotation.z = s * (.12 + a.fly * (1.1 + Math.sin(t * 28) * .85)) + (a.happy > .5 ? s * Math.max(0, Math.sin(t * 10)) * .5 : 0);
      });
      m.legs.forEach(l => l.visible = a.fly < .5 && !this.swimming);
      m.tailG.rotation.x = -.25 + Math.sin(t * 3) * .05 + a.fly * .2;
      m.headG.rotation.y = this.state === 'idle' ? Math.sin(t * .9 + this.seed) * .7 : 0;
      m.headG.rotation.z = Math.sin(t * .6 + this.seed) * .25 * (this.state === 'idle' ? 1 : 0);
      m.headG.rotation.x = -m.rest.bodyRot + a.eat * .6 - (this.state === 'sleep' ? .3 : 0) + (m.ground ? Math.sin(t * 9) * .15 * a.walk : 0);
      if (a.camLook) m.headG.rotation.y = a.camLook * .7;
      if (m.jawPivot) m.jawPivot.rotation.x = .3 + (this.state === 'eat' ? Math.max(0, Math.sin(t * 12)) * .3 : 0);
    }
  }
  const SITTERS = ['cat', 'dog', 'fox', 'ape', 'monkey', 'rabbit', 'squirrel', 'guineapig', 'hamster', 'rat', 'mouse', 'chinchilla', 'raccoon', 'pig'];
  function trickAnim(name) { const n = (name || '').toLowerCase(); if (n.includes('spin') || n.includes('somersault')) return 'spin'; if (n.includes('roll')) return 'roll'; if (n.includes('dead')) return 'dead'; if (n.includes('jump') || n.includes('high')) return 'jump'; if (n.includes('wave') || n.includes('paw') || n.includes('clap') || n.includes('sign') || n.includes('smile')) return 'wave'; if (n.includes('bow') || n.includes('spanish')) return 'bow'; if (n.includes('stand')) return 'stand'; if (n.includes('sit')) return 'sit'; return 'jump'; }
  Pet.NEED_KEYS = NEED_KEYS;
  return Pet;
})();
