// Night Keeper — house game (Story + Sandbox modes)
(function (NK) {
  'use strict';
  const U = NK.U;
  const NIGHT_START = 21 * 60, NIGHT_LEN = 9 * 60; // 21:00 → 06:00, 1 real second = 1 game minute

  const Game = {
    active: false,
    newState(mode, opts) {
      const st = { v: 1, mode, money: mode === 'sandbox' ? 2500 : 180, inventory: {}, pets: [], day: 1, clock: 0, sanity: 100, battery: 100,
        bowl: { food: 0, foodType: null, water: 3 }, story: null, sandbox: null, power: true, lights: { living: true } };
      if (mode === 'story') {
        st.story = { species: opts.species, step: 0, started: false, done: false, found: [] };
        st.pets.push({ id: U.uid(), breedId: opts.breedId, name: opts.name, room: 'living' });
        const diet = NK.Breeds.SPECIES[opts.species].diet[0];
        st.inventory[diet] = 3; st.inventory.groom_kit = 3; st.inventory.litter = 3; st.inventory.batteries = 1; st.inventory.treat_generic = 2;
        if (opts.species === 'chinchilla') st.inventory.dust_bath = 2; if (opts.species === 'fish') st.inventory.water_cond = 2;
      } else {
        st.sandbox = Object.assign({ decay: 'normal', horror: true, infinite: false }, opts.sandbox || {});
        (opts.pets || []).forEach((b, i) => st.pets.push({ id: U.uid(), breedId: b.breedId, name: b.name, room: U.pick(['living', 'kitchen', 'bedroom', 'study']) }));
        NK.Items.ALL.filter(i => i.cat === 'food').forEach(i => st.inventory[i.id] = 5);
        st.inventory.groom_kit = 5; st.inventory.litter = 5; st.inventory.toy_ball = 1; st.inventory.batteries = 3; st.inventory.med_firstaid = 2;
      }
      return st;
    },

    start(state) {
      const R = NK.Engine.ensureRenderer();
      this.state = state; this.mode = state.mode; this.sandbox = state.sandbox;
      this.gfx = NK.Settings.gfx(); this.renderer = R;
      const scene = this.scene = new THREE.Scene();
      scene.background = new THREE.Color(0x020306); scene.fog = new THREE.FogExp2(0x03040a, 2.2 / this.gfx.fogFar);
      const cam = this.camera = new THREE.PerspectiveCamera(NK.Settings.data.fov, innerWidth / innerHeight, 0.03, 120);
      scene.add(cam);
      this.world = NK.House.build(scene, this.gfx);
      this.player = new NK.Player(this, cam);
      this.player.battery = state.battery; this.sanity = state.sanity; this.power = state.power;
      if (state.playerPos) { this.player.pos.set(state.playerPos[0], 0, state.playerPos[2]); this.player.yaw = state.playerPos[3] || 0; }
      Object.entries(state.lights || {}).forEach(([r, on]) => this.world.lights[r] && (this.world.lights[r].on = on));
      this.bowl = state.bowl;
      this.pets = []; state.pets.forEach(d => this.addPet(d, true));
      this.horror = new NK.Horror(this);
      this.buildDust();
      this.storyItems = [];
      this.raycaster = new THREE.Raycaster(); this.raycaster.far = 3;
      this.active = true; this.paused = false; this.autosaveT = 20; this.flashFlicker = 0; this.scareFlash = 0;
      NK.Audio.init(); NK.Audio.startAmbience();
      NK.UI.enterGame(this);
      this.updateBowls();
      if (this.mode === 'story') this.storyBegin();
      this.player.enabled = true;
    },
    stop() {
      if (!this.active) return; this.active = false; this.save();
      this.player.releaseLock(); this.player.unbind(); this.player.enabled = false;
      NK.Audio.stopAmbience();
      this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } });
      NK.Tex.clear(); this.scene = null; this.pets = [];
    },
    rebuild() { // after graphics changes
      if (!this.active) return; const st = this.serialize(); this.stop(); NK.Engine.recreateIfNeeded(); this.start(st); },

    addPet(data, silent) {
      const pet = new NK.Pet(this, data); pet.build(this.scene, this.gfx); this.pets.push(pet);
      if (!silent) { NK.UI.toast(`${pet.name} the ${pet.breed.name} has arrived.`, 'good'); pet.say(); }
      return pet;
    },
    removePet(pet, reason) { pet.dispose(this.scene); this.pets = this.pets.filter(p => p !== pet); if (reason) NK.UI.toast(reason, 'bad'); },

    buildDust() {
      const n = this.gfx.dust; if (!n) return;
      const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = U.lerp(-7.8, 7.8, Math.random()); pos[i * 3 + 1] = Math.random() * 2.7; pos[i * 3 + 2] = U.lerp(-5.8, 5.8, Math.random()); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ size: 0.012, map: NK.Tex.glow(), transparent: true, opacity: 0.55, depthWrite: false, color: 0xc8b89a });
      this.dust = new THREE.Points(geo, mat); this.scene.add(this.dust);
    },

    // ------------------------------------------------ loop
    update(dt) {
      if (!this.active) return;
      const st = this.state;
      this.paused = NK.UI.anyOpen();
      if (!this.paused) {
        st.clock += dt;
        const decayMult = this.mode === 'sandbox' ? { off: 0, slow: 0.4, normal: 1, fast: 2 }[this.sandbox.decay] : 1;
        this.pets.forEach(p => { p.simulate(dt, decayMult); p.update(dt); });
        this.pets.slice().forEach(p => { if (p.data.needs.health <= 0) this.petLost(p); });
        this.horror.update(dt);
        if (st.clock >= NIGHT_LEN) this.dawn();
        if (this.mode === 'story') this.storyUpdate(dt);
        this.autosaveT -= dt; if (this.autosaveT < 0) { this.autosaveT = 30; this.save(); }
      }
      this.player.update(this.paused ? 0 : dt);
      this.world.updateLights(dt, this.power);
      this.world.tick.forEach(f => f(dt));
      this.flashFlicker = Math.max(0, this.flashFlicker - dt); this.scareFlash = Math.max(0, this.scareFlash - dt);
      // eye shine (tapetum lucidum) in flashlight beam
      const cp = this.camera.position; const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
      this.pets.forEach(p => {
        const ep = p.worldPos(); const d = ep.distanceTo(cp); const dir = ep.sub(cp).normalize();
        const inBeam = this.player.flashOn ? U.clamp((fwd.dot(dir) - 0.9) / 0.1, 0, 1) : 0;
        const dark = 1 - this.world.lightCheck(p.root.position);
        p.shine = U.damp(p.shine, inBeam * dark * U.clamp(1.6 - d / 10, 0, 1.6) * 1.4 + (p.redEyes ? 1.5 : 0), 8, dt);
      });
      if (this.dust) { const a = this.dust.geometry.attributes.position; for (let i = 0; i < a.count; i += 7) { a.array[i * 3 + 1] += Math.sin(performance.now() / 3000 + i) * 0.0004; } a.needsUpdate = true; this.dust.rotation.y += dt * 0.002; }
      this.storyItems.forEach(it => { it.mesh.rotation.y += dt; it.glow.material.opacity = 0.4 + Math.sin(performance.now() / 300) * 0.25; });
      // interaction prompt
      this.hover = this.pick();
      NK.UI.prompt(this.hover ? (this.hover.pet ? `[E] ${this.hover.pet.name} — care menu` : '[E] ' + this.hover.label(this)) : null);
      NK.UI.updateHUD(this);
      this.state.sanity = this.sanity;
    },
    render() { if (this.active) this.renderer.render(this.scene, this.camera); },

    pick() {
      if (!this.player.enabled) return null;
      this.raycaster.setFromCamera({ x: 0, y: 0 }, this.camera); this.raycaster.far = 2.8;
      const objs = []; const map = new Map();
      this.world.interactables.forEach(it => { [it.mesh].concat(it.extra || []).forEach(m => { objs.push(m); map.set(m, it); }); });
      this.storyItems.forEach(it => { objs.push(it.mesh); map.set(it.mesh, it.inter); });
      this.pets.forEach(p => { objs.push(p.hit); map.set(p.hit, { pet: p }); });
      // pets get slightly longer reach (fish tank etc.)
      const hits = this.raycaster.intersectObjects(objs, false);
      for (const h of hits) { const it = map.get(h.object); if (it) return it; }
      return null;
    },
    interact() {
      const h = this.hover; if (!h) return;
      if (h.pet) { NK.UI.open('pet', h.pet); return; }
      h.action(this);
    },
    callPets() { this.pets.forEach(p => { if (p.rig.kind === 'quad' || p.rig.kind === 'snake') { p.goTo(this.player.pos.clone().add(new THREE.Vector3((Math.random() - 0.5), 0, (Math.random() - 0.5))), true); p.setState('walk', 8); } }); NK.UI.subtitle('You call your pets.'); },

    // ------------------------------------------------ care actions
    has(id, n) { return (this.state.inventory[id] || 0) >= (n || 1); },
    consume(id, n) { this.state.inventory[id] = (this.state.inventory[id] || 0) - (n || 1); if (this.state.inventory[id] <= 0) delete this.state.inventory[id]; },
    give(id, n) { this.state.inventory[id] = (this.state.inventory[id] || 0) + (n || 1); },
    canAfford(c) { return (this.sandbox && this.sandbox.infinite) || this.state.money >= c; },
    spend(c) { if (!(this.sandbox && this.sandbox.infinite)) this.state.money -= c; NK.Audio.play('cash'); },

    feed(pet, itemId) {
      if (itemId.startsWith('meal_')) {
        const r = NK.Recipes.ALL.find(x => 'meal_' + x.id === itemId); if (!r) return;
        if (!r.for.includes(pet.species)) return NK.UI.toast(`That meal isn't suitable for a ${pet.meta.single.toLowerCase()}.`, 'warn');
        this.consume(itemId); pet.apply(r.eff, '😋'); if (r.cures && r.cures.includes(pet.data.sick)) { pet.data.sick = null; NK.UI.toast(`${pet.name} is feeling better.`, 'good'); }
        pet.say(); this.onPetAction(pet, 'feed'); return;
      }
      const it = NK.Items.BY_ID[itemId]; if (!it || !this.has(itemId)) return;
      if (!NK.Items.fits(it, pet.species)) return NK.UI.toast(`${pet.name} sniffs it and refuses. Wrong diet for a ${pet.meta.single.toLowerCase()}.`, 'warn');
      if (pet.data.needs.hunger > 95 && it.id !== 'treat_generic') return NK.UI.toast(`${pet.name} is full. Overfeeding causes health problems.`, 'warn');
      this.consume(itemId); pet.apply(it.eff, it.id === 'treat_generic' ? '★' : '🍖'); pet.say();
      if (pet.rig.kind === 'fish') pet.feedTarget = pet.pos.clone().setY(this.world.tank.max.y - 0.02);
      if (pet.species === 'snake') { pet.setState('sit', 15); NK.UI.toast(`${pet.name} strikes and swallows the thawed prey. Leave it be for a while.`); }
      this.onPetAction(pet, 'feed');
    },
    water(pet) { pet.apply({ thirst: 60 }, '💧'); NK.Audio.play('bubble', pet.worldPos()); this.onPetAction(pet, 'water'); },
    refillWater() { this.bowl.water = 4; NK.Audio.play('bubble', this.world.bowls.waterPos); NK.UI.toast('Water bowl refilled.'); this.updateBowls(); this.pets.forEach(p => { if (p.data.needs.thirst < 70 && p.rig.kind === 'quad' && p.state !== 'sleep') { p.goTo(this.world.bowls.waterPos); p.setState('todrink', 15); } }); },
    fillBowl(itemId) { if (!this.has(itemId)) return; this.consume(itemId); this.bowl.foodType = itemId; this.bowl.food = 3; NK.UI.toast('Food bowl filled (3 portions).'); this.updateBowls(); },
    updateBowls() { const b = this.world.bowls; b.foodFill.visible = this.bowl.food > 0; b.waterFill.visible = this.bowl.water > 0; },
    cuddle(pet) {
      const now = performance.now(); if (pet._cuddleT && now - pet._cuddleT < 1500) return; pet._cuddleT = now;
      const scared = pet.data.bond < 10 && pet.diff >= 4 && Math.random() < 0.4;
      if (scared) { NK.UI.toast(`${pet.name} flinches away. It needs more trust.`, 'warn'); NK.Audio.play(pet.species === 'snake' || pet.species === 'opossum' ? 'hiss' : pet.meta.sound, pet.worldPos()); pet.data.bond += 1; return; }
      pet.apply({ bond: 4, fun: 6 }, '♥'); this.sanity = Math.min(100, this.sanity + 6);
      if (pet.species === 'cat') NK.Audio.play('purr', pet.worldPos()); else pet.say();
      this.onPetAction(pet, 'pet');
    },
    play(pet, toyId) {
      if (pet.data.needs.energy < 15) return NK.UI.toast(`${pet.name} is too tired to play.`, 'warn');
      const it = toyId ? NK.Items.BY_ID[toyId] : null;
      if (it && !NK.Items.fits(it, pet.species)) return NK.UI.toast(`${pet.name} isn't interested in that.`);
      pet.apply(it ? it.eff : { fun: 15, energy: -6, bond: 3 }, '✦'); pet.say();
      if (pet.rig.kind === 'quad') { pet.goTo(this.world.randomPointIn(this.world.roomAt(pet.pos.x, pet.pos.z) || 'living'), true); pet.setState('walk', 4); }
      this.onPetAction(pet, 'play');
    },
    clean(pet, itemId) {
      const it = NK.Items.BY_ID[itemId]; if (!it || !this.has(itemId)) return;
      if (!NK.Items.fits(it, pet.species)) return NK.UI.toast(`That isn't right for a ${pet.meta.single.toLowerCase()}.`, 'warn');
      if (pet.species === 'chinchilla' && itemId === 'groom_kit') NK.UI.toast('Tip: chinchillas clean themselves in dust, never water.');
      this.consume(itemId); pet.apply(it.eff, '✧'); this.onPetAction(pet, 'clean');
    },
    medicate(pet, itemId) {
      const it = NK.Items.BY_ID[itemId]; if (!it || !this.has(itemId)) return;
      this.consume(itemId); pet.apply(it.eff, '✚');
      if (it.cures && it.cures.includes(pet.data.sick)) { pet.data.sick = null; NK.UI.toast(`${pet.name} has recovered!`, 'good'); this.onPetAction(pet, 'heal'); }
      else if (pet.data.sick) NK.UI.toast(`That helped a little, but it doesn't treat ${pet.name}'s condition.`, 'warn');
    },
    callVet() {
      const cost = 90; if (!this.canAfford(cost)) return NK.UI.toast('You can’t afford the emergency vet line ($90).', 'bad');
      this.spend(cost); let n = 0; this.pets.forEach(p => { if (p.data.sick || p.data.needs.health < 60) { p.data.sick = null; p.data.needs.health = Math.max(p.data.needs.health, 85); n++; this.onPetAction(p, 'heal'); } });
      NK.UI.toast(n ? `The night vet talks you through treatment. ${n} pet(s) treated.` : 'The vet says your pets look healthy.', 'good');
    },
    cook(recipe) {
      const ok = Object.entries(recipe.ing).every(([id, n]) => this.has(id, n)); if (!ok) return NK.UI.toast('Missing ingredients.', 'warn');
      Object.entries(recipe.ing).forEach(([id, n]) => this.consume(id, n));
      this.give('meal_' + recipe.id, recipe.useItem ? 1 : 2); NK.Audio.play('sizzle', this.world.spots.stove);
      NK.UI.toast(`Cooked: ${recipe.name} (${recipe.useItem ? 1 : 2} servings). Serve it from a pet's care menu.`, 'good');
      if (this.mode === 'story') this.storyHook('cook');
    },
    buy(itemId, qty) {
      const it = NK.Items.BY_ID[itemId]; qty = qty || 1; const cost = it.price * qty;
      if (!this.canAfford(cost)) return NK.UI.toast('Not enough money.', 'bad');
      this.spend(cost); this.give(itemId, (it.uses || 1) * qty); NK.UI.toast(`Bought ${it.name}${qty > 1 ? ' ×' + qty : ''}.`);
      if (this.mode === 'story') this.storyHook('buy');
      return true;
    },
    adopt(breedId, name) {
      const b = NK.Breeds.BY_ID[breedId]; if (this.pets.length >= this.gfx.maxPets) return NK.UI.toast(`Pet limit for this graphics preset reached (${this.gfx.maxPets}).`, 'warn');
      if (b.species === 'fish' && this.pets.filter(p => p.species === 'fish').length >= 6) return NK.UI.toast('The aquarium is full (6 fish).', 'warn');
      if (!this.canAfford(b.price)) return NK.UI.toast('Not enough money.', 'bad');
      this.spend(b.price);
      const data = { id: U.uid(), breedId, name: name || b.name.split(' ')[0], room: 'bedroom' };
      this.state.pets.push(data); this.addPet(data);
      const diet = NK.Breeds.SPECIES[b.species].diet[0]; this.give(diet, 2);
      if (this.mode === 'story') this.storyHook('buy');
      return true;
    },
    useItem(id) {
      const it = NK.Items.BY_ID[id];
      if (id === 'batteries') { this.consume(id); this.player.battery = 100; NK.UI.toast('Flashlight batteries replaced.'); }
      else if (id === 'candle') { this.consume(id); this.sanity = Math.min(100, this.sanity + 40); NK.UI.toast('The candle’s warm glow steadies you.', 'good'); }
    },
    setPower(on) {
      this.power = on; this.state.power = on;
      if (!on) { this.world.tv.on = false; }
    },
    resetPower() {
      if (this.power) { NK.UI.toast('All the fuses look fine.'); return; }
      NK.Audio.play('click', this.world.spots.fuse); NK.Audio.play('creak', this.world.spots.fuse);
      this.setPower(true); NK.UI.toast('Power restored.', 'good');
      if (Math.random() < 0.5 * this.horror.scale()) setTimeout(() => this.horror.trigger('figure'), 1500);
      if (this.mode === 'story') this.storyHook('fuse');
    },
    trySleep() {
      const st = this.state; const h = (NIGHT_START + st.clock) / 60 % 24;
      if (this.mode === 'story' && st.story && !st.story.done) { const step = this.storyStep(); if (step && step.type === 'survive') return NK.UI.toast('You can’t sleep. Not now. Not with that out there.', 'warn'); }
      if (st.clock < 180 && this.mode !== 'sandbox') return NK.UI.toast('It’s too early to sleep. (Available after midnight.)');
      const needy = this.pets.filter(p => p.data.needs.hunger < 35 || p.data.needs.thirst < 35);
      if (needy.length) return NK.UI.toast(`${needy[0].name} needs looking after before you rest.`, 'warn');
      NK.UI.fade(() => { st.clock = NIGHT_LEN; });
    },
    petLost(p) {
      const msg = `${p.name} slipped out into the dark while you weren’t looking after it. Its needs were neglected for too long.`;
      this.state.pets = this.state.pets.filter(d => d !== p.data); this.removePet(p);
      NK.UI.open('message', { title: 'Gone', text: msg + (this.mode === 'story' && !this.pets.length ? '\n\nWithout your companion, the house swallows the night. The story will restart from this chapter with a rescued pet.' : '') });
      if (this.mode === 'story' && !this.pets.length) { const sp = this.state.story.species; const b = NK.U.pick(NK.Breeds.forSpecies(sp)); const d = { id: U.uid(), breedId: b.id, name: 'Lucky', room: 'living' }; this.state.pets.push(d); this.addPet(d); }
    },
    dawn() {
      const st = this.state; st.clock = 0; st.day++;
      let income = 30; this.pets.forEach(p => income += Math.round(p.mood() / 100 * 18 + p.data.bond / 100 * 12));
      if (!(this.sandbox && this.sandbox.infinite)) st.money += income;
      this.pets.forEach(p => { const n = p.data.needs; n.energy = Math.min(100, n.energy + 40); n.hunger = Math.max(10, n.hunger - 15); n.thirst = Math.max(10, n.thirst - 15); });
      this.player.battery = Math.min(100, this.player.battery + 20); this.sanity = Math.min(100, this.sanity + 50);
      this.setPower(true); this.horror.dread *= 0.4;
      NK.UI.open('dawn', { day: st.day - 1, income, pets: this.pets.map(p => ({ name: p.name, mood: p.moodLabel(), bond: Math.round(p.data.bond) })) });
      this.save();
    },
    timeString() { const m = NIGHT_START + this.state.clock; const h = Math.floor(m / 60) % 24, mm = Math.floor(m % 60); return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; },

    // ------------------------------------------------ STORY
    storyData() { return NK.Stories[this.state.story.species]; },
    storyStep() { const s = this.state.story; return this.storyData().steps[s.step]; },
    storyPet() { return this.pets.find(p => p.species === this.state.story.species) || this.pets[0]; },
    fmt(t) { const p = this.storyPet(); return t.replace(/\{pet\}/g, p ? p.name : 'your pet'); },
    storyBegin() {
      const s = this.state.story;
      if (!s.started) { s.started = true; NK.UI.open('message', { title: this.storyData().title, text: this.fmt(this.storyData().intro), button: 'Begin the night', onClose: () => this.storyStartStep() }); }
      else this.storyStartStep(true);
    },
    storyStartStep(resume) {
      const s = this.state.story; if (s.done) { NK.UI.objective('Story complete — free play'); return; }
      const step = this.storyStep(); if (!step) return this.storyEnd();
      s.survT = step.type === 'survive' ? (s.survT && resume ? s.survT : step.secs) : 0;
      NK.UI.objective(this.fmt(step.obj));
      if (!resume) { NK.UI.toast('New objective: ' + this.fmt(step.obj), 'obj'); if (step.say) setTimeout(() => NK.UI.subtitle(this.fmt(step.say)), 1500); }
      if (step.type === 'find') this.spawnStoryItem(step.item);
      if (step.type === 'lights' && !resume) this.world.setLight(step.room, false);
      if (step.type === 'heal' && !resume) { const p = this.storyPet(); if (p) { p.data.sick = null; p.getSick(step.cond); } }
      if (step.type === 'fuse' && this.power) { setTimeout(() => this.horror.trigger('blackout'), resume ? 0 : 2500); }
      if (step.event && !(step.event === 'blackout' && step.type === 'fuse') && !resume) setTimeout(() => { if (this.active) this.horror.trigger(step.event); }, 4000);
      // already satisfied checks
      if (step.type === 'lights' && this.world.lights[step.room].on && this.power && resume) this.storyAdvance();
    },
    spawnStoryItem(item) {
      if (this.storyItems.length) return;
      const spots = this.world.hiding[item.room]; const p = spots[(this.state.story.step * 7 + this.state.day) % spots.length];
      const g = new THREE.Group(); g.position.copy(p).add(new THREE.Vector3(0, 0.06, 0));
      const paper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.01, 0.2), new THREE.MeshStandardMaterial({ map: NK.Tex.paper(), emissive: 0x332211, emissiveIntensity: 0.6 })); g.add(paper);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: NK.Tex.glow(), color: 0xffd89a, transparent: true, depthWrite: false, opacity: 0.5 })); glow.scale.set(0.5, 0.5, 0.5); g.add(glow);
      this.scene.add(g);
      const hit = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); g.add(hit);
      const entry = { mesh: hit, group: g, glow, inter: { label: () => 'Pick up: ' + item.name, action: () => { this.scene.remove(g); this.storyItems = this.storyItems.filter(x => x !== entry); this.state.story.found.push(item.name); NK.Audio.play('creak', p); NK.UI.open('note', { title: item.name, text: this.fmt(item.note) }); this.storyHook('find'); } } };
      entry.mesh.userData.spin = paper; this.storyItems.push(entry);
      NK.UI.subtitle(`Search the ${this.world.rooms[item.room].name.toLowerCase()}.`);
    },
    onPetAction(pet, type) { if (this.mode === 'story') { if (pet.species === this.state.story.species) this.storyHook(type); } },
    onLights(room) { if (this.mode === 'story') this.storyHook('lights', room); },
    storyHook(type, arg) {
      const s = this.state.story; if (!s || s.done) return; const step = this.storyStep(); if (!step) return;
      if (step.type !== type) return;
      if (type === 'lights' && (arg !== step.room || !this.world.lights[step.room].on)) return;
      this.storyAdvance();
    },
    storyAdvance() {
      const s = this.state.story; s.step++; s.survT = 0; NK.Audio.play('ui');
      if (s.step >= this.storyData().steps.length) return this.storyEnd();
      setTimeout(() => this.active && this.storyStartStep(), 1200); NK.UI.objective('…'); this.save();
    },
    storyUpdate(dt) {
      const s = this.state.story; if (!s || s.done || !s.started) return; const step = this.storyStep(); if (!step) return;
      if (step.type === 'survive' && s.survT > 0) {
        const pet = this.storyPet(); const near = pet && pet.pos && Math.hypot(pet.pos.x - this.player.pos.x, pet.pos.z - this.player.pos.z) < 4.5;
        s.survT -= dt * (near ? 1 : 0.35);
        this.horror.timer -= dt * 1.5 * this.horror.scale();
        NK.UI.objective(this.fmt(step.obj) + ` — ${Math.ceil(s.survT)}s${near ? '' : ' (get closer to ' + (pet ? pet.name : 'your pet') + '!)'}`);
        if (s.survT <= 0) this.storyAdvance();
      }
      if (step.type === 'fuse' && this.power && !this._fuseGrace) { this._fuseGrace = true; setTimeout(() => { this._fuseGrace = false; }, 4000); }
    },
    storyEnd() {
      const s = this.state.story; s.done = true; this.save();
      const done = U.storage.get('nk_story_done', {}); done[s.species] = true; U.storage.set('nk_story_done', done);
      NK.UI.objective('Story complete — free play');
      NK.UI.open('message', { title: 'Dawn — ' + this.storyData().title, text: this.fmt(this.storyData().ending) + '\n\n✦ Story complete. You can keep caring for your pet in free play, or start another animal’s story from the main menu.', button: 'Continue' });
    },

    // ------------------------------------------------ save
    serialize() {
      const st = this.state; st.pets = this.pets.map(p => p.serialize()); st.battery = this.player.battery; st.sanity = this.sanity; st.power = this.power;
      st.playerPos = [this.player.pos.x, 0, this.player.pos.z, this.player.yaw]; st.bowl = this.bowl;
      st.lights = {}; Object.entries(this.world.lights).forEach(([k, l]) => st.lights[k] = l.on);
      return JSON.parse(JSON.stringify(st));
    },
    save() { if (!this.active) return; const ok = U.storage.set('nk_save_' + this.mode, this.serialize()); U.storage.set('nk_last', this.mode); return ok; }
  };
  NK.Game = Game;
})(window.NK);
