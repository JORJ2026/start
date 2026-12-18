// Pet: data + 3D model + behaviour AI + floating name tag.
(function () {
  const PS = window.PS;
  const U = PS.util;

  const STAT_KEYS = ['hunger', 'thirst', 'fun', 'energy', 'hygiene', 'health'];
  PS.STAT_KEYS = STAT_KEYS;
  PS.STAT_META = {
    hunger: { label: 'Food', icon: '🍖', color: '#ff9f43' }, thirst: { label: 'Water', icon: '💧', color: '#4fb3ff' },
    fun: { label: 'Fun', icon: '🎾', color: '#ff6fa8' }, energy: { label: 'Energy', icon: '⚡', color: '#ffd23a' },
    hygiene: { label: 'Clean', icon: '🫧', color: '#7ad7c8' }, health: { label: 'Health', icon: '❤️', color: '#ff5a6a' }
  };

  // personalities change how needs drop and how actions land
  PS.TRAITS = {
    playful: { label: 'Playful', icon: '🤸', desc: 'Gets bored fast, loves playtime extra.', decay: { fun: 1.3 }, bonus: { play: 1.35 } },
    lazy: { label: 'Lazy', icon: '🛋️', desc: 'Tires slowly, walks slowly, naps a lot.', decay: { energy: 0.7, fun: 0.8 }, speed: 0.75 },
    greedy: { label: 'Foodie', icon: '🍰', desc: 'Always hungry, but meals mean more.', decay: { hunger: 1.3 }, bonus: { feed: 1.3 } },
    shy: { label: 'Shy', icon: '🙈', desc: 'Bonds slowly — patience pays off.', bond: 0.7 },
    social: { label: 'Social', icon: '🥰', desc: 'Bonds quickly and loves other pets.', bond: 1.3, social: 2 },
    tidy: { label: 'Tidy', icon: '🧼', desc: 'Stays clean much longer.', decay: { hygiene: 0.6 } },
    curious: { label: 'Curious', icon: '🔎', desc: 'Explores constantly.', wander: 1.6 },
    brave: { label: 'Brave', icon: '🦁', desc: 'Calm at the vet, rarely gets sick.', sick: 0.6 }
  };
  PS.NOCTURNAL = ['possum', 'hamster', 'raccoon', 'hedgehog'];
  PS.BOND_TITLES = [[0, 'Stranger'], [15, 'Acquaintance'], [35, 'Friend'], [60, 'Best Friend'], [85, 'Soulmate']];
  PS.bondTitle = b => PS.BOND_TITLES.filter(([n]) => b >= n).pop()[1];
  const COLLARS = ['#e8403a', '#3a8ae8', '#36c2a8', '#ffb020', '#b86ae8', '#ff6fa8'];

  PS.newPetData = function (species, v, name) {
    const d = {
      id: U.uid(), name: name || PS.randomName(species), species, v,
      stats: { hunger: 80, thirst: 80, fun: 70, energy: 85, hygiene: 85, health: 100 },
      bond: 5, xp: 0, tricks: [], hat: null, sick: null, born: Date.now(), pos: null
    };
    return PS.migratePet(d);
  };
  PS.migratePet = function (d) {
    const sp = PS.SPECIES[d.species];
    if (!d.trait) d.trait = U.pick(Object.keys(PS.TRAITS));
    if (d.bornDay === undefined) d.bornDay = PS.game && PS.game.state ? PS.game.state.day - (d.v % 2 ? 0 : 4) : 1;
    if (!d.collar) d.collar = U.pick(COLLARS);
    if (!d.fav) { const foods = PS.ITEM_LIST.filter(it => it.cat === 'food' && PS.canEat(d.species, it)); d.fav = foods.length ? U.pick(foods).id : null; }
    if (d.favToy === undefined) { const toys = PS.ITEM_LIST.filter(it => it.cat === 'toy' && PS.canUse(d.species, it)); d.favToy = toys.length ? U.pick(toys).id : null; }
    d.log = d.log || []; d.treats = d.treats || { day: 0, n: 0 };
    if (d.glasses === undefined) d.glasses = null; if (d.neck === undefined) d.neck = null;
    d.counts = d.counts || {};
    if (d.wild === undefined) d.wild = !!(sp && sp.wild);
    return d;
  };
  const NAMES = ['Mochi', 'Biscuit', 'Pickles', 'Nugget', 'Pudding', 'Waffles', 'Bean', 'Clover', 'Maple', 'Tofu', 'Sprout', 'Peaches', 'Pepper',
    'Noodle', 'Juniper', 'Ollie', 'Luna', 'Mango', 'Pip', 'Ziggy', 'Marshmallow', 'Hazel', 'Bubbles', 'Toffee', 'Rascal', 'Socks', 'Basil',
    'Momo', 'Dumpling', 'Kiwi', 'Scout', 'Bramble', 'Fig', 'Button', 'Sushi', 'Caramel', 'Pebble', 'Willow', 'Oreo', 'Frodo', 'Cinnamon',
    'Taco', 'Beans', 'Gizmo', 'Lentil', 'Nori', 'Pumpkin', 'Sesame', 'Ramen', 'Truffle', 'Chai', 'Popcorn', 'Daisy', 'Jellybean', 'Wasabi'];
  PS.randomName = () => U.pick(NAMES);

  const TRICKS = {
    dog: ['Sit', 'Shake Paw', 'Roll Over', 'Play Dead', 'Spin', 'High Five', 'Fetch'], cat: ['Sit', 'High Five', 'Come', 'Spin', 'Jump Through Hoop', 'Fist Bump'],
    raccoon: ['Wash Hands', 'Open Puzzle', 'Spin'], weasel: ['Come', 'Weasel War Dance', 'Tunnel Dash'], possum: ['Climb', 'Target Touch', 'Play Possum'],
    deer: ['Calm Approach', 'Target Touch'], bird: ['Step Up', 'Wave', 'Whistle Tune', 'Turn Around', 'Talk: "Hello!"'],
    squirrel: ['Come', 'Find the Nut', 'Spin'], mouse: ['Come', 'Stand Up', 'Hoop Jump'], rat: ['Come by Name', 'Spin', 'Fetch', 'Hoop Jump', 'Basketball'],
    fish: ['Follow Finger', 'Hoop Swim'], hamster: ['Come Out', 'Stand Up', 'Tunnel Run'], snake: ['Calm Handling', 'Target Training'],
    chinchilla: ['Come', 'Hop to Hand', 'Popcorn on Cue'],
    chimp: ['Sign "Food"', 'Open Puzzle Box', 'Present Hand for Check-up', 'Wave', 'Stack Cups'], monkey: ['Come to Station', 'Target Touch', 'Show Teeth for Check-up', 'Spin'],
    ape: ['Sign "Thank You"', 'Present Foot', 'Open Mouth for Dentist', 'Stack Blocks'], lemur: ['Target Touch', 'Leap to Hand', 'Scale Training'],
    rabbit: ['Come by Name', 'Spin', 'Jump Over Bar', 'Stand Up'], guineapig: ['Come Out', 'Spin', 'Push the Ball'], hedgehog: ['Come Out', 'Uncurl on Cue'],
    fox: ['Come', 'Sit', 'High Five'], turtle: ['Come to Target', 'Ring the Bell'], lizard: ['Target Touch', 'Calm Handling'], frog: ['Hop to Target'],
    axolotl: ['Follow Finger', 'Come to Feeding Spot'], pony: ['Lead Nicely', 'Lift Hoof', 'Bow', 'Smile'], pig: ['Sit', 'Spin', 'Find It!', 'Ring the Bell', 'Kiss'],
    otter: ['Juggle Pebble', 'Come to Station', 'Hand-hold', 'Fetch Ring']
  };
  PS.TRICKS = TRICKS;

  class Pet {
    constructor(data) {
      this.d = PS.migratePet(data); this.sp = PS.SPECIES[data.species];
      this.state = 'idle'; this.timer = 1 + Math.random() * 2; this.target = null; this.onArrive = null;
      this.heading = Math.random() * 6.28; this.look = 0; this.happyT = 0; this.eatT = 0;
      this.flying = false; this.y = 0; this.climbY = 0; this.sitT = 0; this.stretchT = 0; this.zoomT = 0; this.shiverT = 0;
      this.fxT = 0; this.tag = null; this.inClinic = false; this.ball = null; this.lastSpin = 0;
    }
    get variant() { return this.sp.variants[this.d.v] || this.sp.variants[0]; }
    get difficulty() { return PS.difficultyOf(this.d.species, this.d.v); }
    get trait() { return PS.TRAITS[this.d.trait] || PS.TRAITS.playful; }
    get mood() { const s = this.d.stats; return Math.round((s.hunger + (this.sp.decay.thirst ? s.thirst : 100) + s.fun + s.energy + s.hygiene + s.health * 1.5) / 6.5); }
    get ageDays() { return Math.max(0, ((PS.game.state && PS.game.state.day) || 1) - this.d.bornDay); }
    get stage() { const a = this.ageDays; return a < 3 ? 'Baby' : a > 30 ? 'Senior' : 'Adult'; }
    get growth() { return this.inClinic ? 1 : U.clamp(0.65 + this.ageDays * 0.12, 0.65, 1); }
    get nocturnal() { return PS.NOCTURNAL.includes(this.d.species) || !!this.variant.nocturnal || /Flying/.test(this.variant.name); }

    spawn(scene) {
      this.model = PS.models.build(this.d.species, this.d.v, { collar: this.d.collar, seed: this.d.id });
      this.model.root.userData.pet = this;
      ['hat', 'glasses', 'neck'].forEach(s => PS.models.setWear(this.model, s, this.d[s]));
      scene.add(this.model.root);
      if (!this.d.pos) this.d.pos = this.randomSpot();
      this.place(this.d.pos.x, this.d.pos.z);
      this.makeTag();
    }
    despawn() {
      if (this.model && this.model.root.parent) this.model.root.parent.remove(this.model.root);
      if (this.tag && this.tag.parentNode) this.tag.parentNode.removeChild(this.tag);
      this.tag = null; this.dropBall();
    }
    rebuild(scene) { this.despawn(); this.spawn(scene); }
    setHat(id) { this.setWear('hat', id); }
    setWear(slot, id) { this.d[slot] = id; if (this.model) PS.models.setWear(this.model, slot, id); }
    journal(txt) { const g = PS.game.state; this.d.log.unshift({ day: g ? g.day : 1, txt }); this.d.log.length = Math.min(this.d.log.length, 25); }

    place(x, z) { this.d.pos = { x, z }; this.model.root.position.set(x, this.baseY(), z); }
    baseY() {
      if (this.inClinic) return PS.world.CLINIC_TABLE.y;
      if (this.sp.habitat === 'water') return 0.22;
      return this.y;
    }

    makeTag() {
      if (this.inClinic) return;
      const el = document.createElement('div'); el.className = 'pet-tag';
      el.innerHTML = `<div class="bubble"></div><div class="nm"></div>`;
      el.addEventListener('click', () => PS.game.select(this.d.id));
      el.addEventListener('dblclick', () => PS.ui.focusPet && PS.ui.focusPet(this));
      document.getElementById('tags').appendChild(el); this.tag = el;
      this.updateTagText();
    }
    updateTagText() { if (this.tag) this.tag.querySelector('.nm').textContent = (this.stage === 'Baby' ? '🍼 ' : '') + this.d.name; }

    randomSpot() {
      const W = PS.world, P = W.POND;
      if (this.sp.habitat === 'water') { const a = Math.random() * 6.28, d = Math.random() * (P.r - 0.8); return { x: P.x + Math.cos(a) * d, z: P.z + Math.sin(a) * d }; }
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * (W.ISLAND_R - 2.5);
        const x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (this.valid(x, z)) return { x, z };
      }
      return { x: 0, z: 2 };
    }
    valid(x, z) {
      const W = PS.world, P = W.POND;
      if (Math.hypot(x, z) > W.ISLAND_R - 1.2) return false;
      if (Math.hypot(x - P.x, z - P.z) < P.r + 0.9) return false;
      if (Math.hypot(x - W.HOUSE.x, z - W.HOUSE.z) < 3.6) return false;
      if (Math.hypot(x - 13, z + 12) < 2.2) return false;   // lighthouse
      if (Math.hypot(x - 3, z - 6) < 1.1) return false;     // campfire
      return true;
    }
    goTo(x, z, cb) {
      if (this.sp.habitat === 'water') {
        const P = PS.world.POND; const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz), m = P.r - 0.8;
        if (d > m) { x = P.x + dx / d * m; z = P.z + dz / d * m; }
      } else if (!this.valid(x, z)) {
        const P = PS.world.POND; const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) || 1;
        if (d < P.r + 0.9) { x = P.x + dx / d * (P.r + 1.1); z = P.z + dz / d * (P.r + 1.1); }
        const r = Math.hypot(x, z), mr = PS.world.ISLAND_R - 1.3; if (r > mr) { x *= mr / r; z *= mr / r; }
      }
      this.target = { x, z }; this.state = 'goto'; this.onArrive = cb || null; this.wake(); this.climbY = 0;
    }
    wake() { if (this.state === 'sleep') this.state = 'idle'; }
    doSleep() {
      this.state = 'sleep'; this.target = null; this.timer = 30;
      // prefer a pet bed if one is placed nearby
      const bed = (PS.game.state.decor || []).find(d => d.id === 'dec_bed');
      if (bed && this.sp.habitat === 'land' && !this.inClinic) { const p = this.model.root.position; if (Math.hypot(p.x - bed.x, p.z - bed.z) < 12) this.goTo(bed.x, bed.z, () => { this.state = 'sleep'; this.timer = 30; }); }
    }
    doEat(sec = 3) { this.state = 'eat'; this.eatT = sec; this.target = null; }
    doHappy(sec = 2) { this.happyT = sec; if (this.state === 'sleep') this.state = 'idle'; }
    startZoomies() { this.zoomT = 6; this.state = 'idle'; this.timer = 0; PS.world.burst(this.headPos(), '💨', 3); }
    spin() { this.state = 'spin'; this.timer = 1.2; this.doHappy(1.6); }
    headPos() { return this.model.headTop.getWorldPosition(new THREE.Vector3()); }
    chaseBall() {
      const p = this.model.root.position; let t = null;
      for (let i = 0; i < 10 && !t; i++) { const a = Math.random() * 6.28, d = 3 + Math.random() * 3, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (this.valid(x, z)) t = { x, z }; }
      if (!t) return;
      this.dropBall(); this.ball = PS.world.spawnBall(t.x, t.z);
      this.goTo(t.x, t.z, () => { this.dropBall(); this.doHappy(2); PS.world.burst(this.headPos(), '🎾', 2); });
    }
    dropBall() { if (this.ball) { PS.world.removeBall(this.ball); this.ball = null; } }

    update(dt, t) {
      const m = this.model; if (!m) return;
      const root = m.root; const s = this.d.stats;
      if (this.shiverT > 0) this.shiverT -= dt;
      let walk = 0;
      if (this.inClinic) {
        root.rotation.y = this.heading;
        m.update(dt, { t, walk: this.clinicWalk || 0, sit: this.clinicSit ? 1 : 0, rest: this.d.sick && !this.clinicWalk ? 0.2 : 0, happy: this.happyT > 0 ? 1 : 0, look: Math.sin(t * 0.5) * 0.4, shiver: this.shiverT > 0 ? 1 : 0, droop: this.d.sick ? 0.6 : 0 });
        if (this.happyT > 0) this.happyT -= dt;
        this.model.root.rotation.z = 0;
        if (this.pose && PS.anim) PS.anim.apply(this, dt, t);
        return;
      }
      const night = PS.world.isNight();
      const sleepyTime = this.nocturnal ? !night && PS.world.timeOfDay > 9 && PS.world.timeOfDay < 17 : night;
      const tr = this.trait;
      if (this.controlled && PS.walkMode) walk = PS.walkMode.drive(this, dt, t);
      else switch (this.state) {
        case 'idle':
          if (this.activity) break;
          this.timer -= dt;
          if (this.timer <= 0) {
            if (s.energy < 15 && this.sp.habitat !== 'water') { this.doSleep(); break; }
            if (sleepyTime && s.energy < 70 && this.sp.habitat !== 'water' && Math.random() < 0.35) { this.doSleep(); break; }
            const r = Math.random(), wander = 0.6 * (tr.wander || 1) * (this.zoomT > 0 ? 3 : 1);
            if (this.sp.climber && r < (this.sp.body === 'primate' ? 0.2 : 0.15) && PS.world.treeSpots.length) { const tp = U.pick(PS.world.treeSpots); this.goTo(tp[0] + 0.5, tp[1] + 0.5, () => { this.state = 'climb'; this.timer = 5 + Math.random() * 5; }); break; }
            if (this.sp.body === 'bird' && r < 0.12 && PS.world.treeSpots.length) { const tp = U.pick(PS.world.treeSpots); this.flying = true; this.goTo(tp[0], tp[1], () => { this.state = 'perch'; this.timer = 6 + Math.random() * 6; }); break; }
            if (r < wander) { const p = this.randomNear(); this.target = p; this.state = 'wander'; }
            else if (r < wander + 0.15 && (this.sp.body === 'quad' || this.sp.body === 'primate')) { this.sitT = 4 + Math.random() * 4; this.timer = this.sitT; }
            else if (r < wander + 0.22) { this.stretchT = 1.6; this.timer = 2; }
            else this.timer = 2 + Math.random() * 4;
            if (this.sp.body === 'bird' && Math.random() < 0.3) this.flying = true;
            if (this.zoomT <= 0 && ['dog', 'cat', 'weasel', 'chinchilla', 'rat', 'rabbit', 'guineapig', 'fox', 'otter', 'monkey', 'pig', 'lemur'].includes(this.d.species) && !this.variant.slow && s.energy > 70 && Math.random() < 0.02) this.startZoomies();
          }
          break;
        case 'wander': case 'goto': {
          const dx = this.target.x - root.position.x, dz = this.target.z - root.position.z, d = Math.hypot(dx, dz);
          const want = Math.atan2(dx, dz);
          let diff = want - this.heading; while (diff > Math.PI) diff -= 6.283; while (diff < -Math.PI) diff += 6.283;
          this.heading += diff * Math.min(1, dt * 6);
          let spd = (this.runSpeed || 1) * this.sp.speed * (this.state === 'goto' ? 1.4 : 0.8) * (0.6 + 0.4 * U.clamp(s.energy / 60, 0, 1)) * (this.d.sick ? 0.6 : 1) * (tr.speed || 1) * (this.variant.slow ? 0.35 : 1);
          if (this.zoomT > 0) spd *= 2.4;
          if (this.mood < 35) spd *= 0.75;
          if (d < 0.15) {
            this.flying = this.state === 'goto' && this.onArrive && this.sp.body === 'bird' ? this.flying : false;
            const cb = this.onArrive; this.onArrive = null; this.state = 'idle'; this.timer = this.zoomT > 0 ? 0 : 1.5 + Math.random() * 3;
            if (cb) cb();
          } else {
            const step = Math.min(d, spd * dt);
            root.position.x += Math.sin(this.heading) * step; root.position.z += Math.cos(this.heading) * step;
            walk = Math.min(1, spd / 2);
            if (walk > 0.3 && this.sp.habitat === 'land' && !this.flying && Math.random() < dt * (this.zoomT > 0 ? 6 : 0.8)) PS.world.burst(new THREE.Vector3(root.position.x, 0.1, root.position.z), '💨', 1);
          }
          break;
        }
        case 'sleep':
          this.timer -= dt;
          if (this.activity) { this.state = 'idle'; break; }
          if ((s.energy >= 98 && !sleepyTime) || this.timer <= -90 || s.energy >= 100) { this.state = 'idle'; this.timer = 1; this.stretchT = 1.6; }
          this.fxT -= dt; if (this.fxT <= 0) { this.fxT = 2.2; PS.world.burst(this.headPos().add(new THREE.Vector3(0, 0.2, 0)), '💤', 1); }
          break;
        case 'eat':
          this.eatT -= dt; if (this.eatT <= 0) { this.state = 'idle'; this.timer = 1; this.doHappy(1.5); }
          break;
        case 'climb': case 'perch':
          this.timer -= dt; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; this.flying = false; }
          break;
        case 'spin':
          this.timer -= dt; this.heading += dt * 9; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; }
          break;
      }
      if (this.zoomT > 0) this.zoomT -= dt;
      if (this.sitT > 0) this.sitT -= dt; if (this.stretchT > 0) this.stretchT -= dt;
      // gentle separation so pets don't overlap
      if (this.sp.habitat === 'land' && this.state !== 'climb') PS.game.pets.forEach(o => {
        if (o === this || o.sp.habitat !== 'land' || !o.model) return;
        const op = o.model.root.position, dx = root.position.x - op.x, dz = root.position.z - op.z, d = Math.hypot(dx, dz), min = 0.7 * (m.scale + o.model.scale);
        if (d > 0.001 && d < min) { root.position.x += dx / d * (min - d) * 0.3; root.position.z += dz / d * (min - d) * 0.3; }
      });
      // vertical position (birds fly, squirrels climb)
      let targetY = 0;
      if (this.controlled && PS.walkMode) targetY = PS.walkMode.heightFor(this, t);
      else if (this.sp.body === 'bird' && (this.flying || this.state === 'perch')) targetY = this.state === 'perch' ? 2.9 : 2.5 + Math.sin(t * 2) * 0.3;
      else if (this.sp.habitat === 'water') targetY = 0.18 + Math.sin(t + this.d.id.length) * 0.06;
      else if (this.state === 'climb') targetY = this.sp.body === 'primate' ? 2.15 + Math.sin(t * 1.6) * 0.08 : 1.4 + Math.sin(t * 0.8) * 0.3;
      this.y = U.lerp(this.y, targetY, Math.min(1, dt * (this.controlled ? 8 : 2)));
      if (!this.controlled && (this.jumpV || this.jumpY > 0)) { this.jumpY = (this.jumpY || 0) + this.jumpV * dt; this.jumpV -= 13 * dt; if (this.jumpY <= 0) { this.jumpY = 0; this.jumpV = 0; } }
      root.position.y = this.y + (this.jumpY || 0) + (this.liftY || 0);
      root.rotation.y = this.heading;
      root.rotation.x = this.state === 'climb' && this.sp.body !== 'primate' ? -1.2 : 0; root.rotation.z = 0;
      const g = m.scale * this.growth; root.scale.setScalar(g);
      this.d.pos = { x: root.position.x, z: root.position.z };
      // look around: at a focus point (activities), at the camera when selected, at friends nearby, or randomly
      const selected = PS.game.selectedId === this.d.id;
      if (this.lookAt) { let a = Math.atan2(this.lookAt.x - root.position.x, this.lookAt.z - root.position.z) - this.heading; while (a > Math.PI) a -= 6.283; while (a < -Math.PI) a += 6.283; this.look = U.clamp(a, -1, 1); }
      else if (Math.random() < dt * 0.4) {
        let tgt = null;
        if (selected && Math.random() < 0.6) tgt = PS.world.camera.position;
        else { const near = PS.game.pets.find(o => o !== this && o.model && o.model.root.position.distanceTo(root.position) < 3); if (near) tgt = near.model.root.position; }
        if (tgt) { let a = Math.atan2(tgt.x - root.position.x, tgt.z - root.position.z) - this.heading; while (a > Math.PI) a -= 6.283; while (a < -Math.PI) a += 6.283; this.look = U.clamp(a, -0.9, 0.9); }
        else this.look = (Math.random() - 0.5) * 1.2;
      }
      if (this.happyT > 0) this.happyT -= dt;
      if (this.walkAnim) walk = this.walkAnim;
      const sick = !!this.d.sick, sad = this.mood < 35;
      m.update(dt, {
        t, walk, rest: this.state === 'sleep' ? 1 : 0, eat: this.state === 'eat', happy: this.happyT > 0 ? 1 : 0, look: this.look,
        fly: this.flying && this.y > 0.3, sit: this.sitT > 0 || (this.ctl && this.controlled && this.ctl.sit) ? 1 : 0, stretch: this.stretchT > 0 ? 1 : 0, excited: selected && !sad,
        droop: sick ? 0.7 : sad ? 0.45 : 0, dirty: s.hygiene < 30, pant: this.zoomT > 0 || (s.energy < 30 && walk > 0), shiver: this.shiverT > 0 ? 1 : 0, hang: this.state === 'climb' && this.sp.body === 'primate' ? 1 : 0
      });
      if (this.pose && PS.anim) PS.anim.apply(this, dt, t);
    }
    randomNear() {
      const p = this.model.root.position;
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * 6.28, d = 1.5 + Math.random() * 5 * (this.trait.wander || 1);
        const x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
        if (this.sp.habitat === 'water') { const P = PS.world.POND; if (Math.hypot(x - P.x, z - P.z) < P.r - 0.8) return { x, z }; }
        else if (this.valid(x, z)) return { x, z };
      }
      return this.randomSpot();
    }
    urgent() { const s = this.d.stats; return !!this.d.sick || STAT_KEYS.some(k => (k !== 'thirst' || this.sp.decay.thirst) && s[k] < 20); }
    emote() {
      const s = this.d.stats;
      if (this.d.sick) return '🤒';
      if (this.state === 'sleep') return '💤';
      if (this.state === 'eat') return '😋';
      if (this.zoomT > 0) return '⚡';
      if (this.happyT > 0) return '💖';
      const low = STAT_KEYS.filter(k => k !== 'health' && (k !== 'thirst' || this.sp.decay.thirst)).map(k => [k, s[k]]).sort((a, b) => a[1] - b[1])[0];
      if (low[1] < 30) return { hunger: '🍖', thirst: '💧', fun: '🎾', energy: '😪', hygiene: '🫧' }[low[0]];
      if (this.mood > 85) return '✨';
      return '';
    }
    updateTag(selected) {
      if (!this.tag) return;
      if (PS.ui.hideTags || PS.ui.photo) { this.tag.style.display = 'none'; return; }
      const p = this.model.headTop.getWorldPosition(new THREE.Vector3()); p.y += 0.35;
      const sc = PS.world.toScreen(p);
      this.tag.style.display = sc.vis ? '' : 'none';
      this.tag.style.transform = `translate(${sc.x}px, ${sc.y}px) translate(-50%, -100%)`;
      const e = this.emote(); const b = this.tag.querySelector('.bubble');
      if (b.textContent !== e) b.textContent = e;
      b.style.display = e ? '' : 'none';
      this.tag.classList.toggle('sel', !!selected);
    }
  }
  PS.Pet = Pet;
})();
