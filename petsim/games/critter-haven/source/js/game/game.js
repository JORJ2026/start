/* Game controller: modes (menu, sandbox, story, vet, parade), world API for pets, actions, time, save/load. */
(function (PS) {
  'use strict';
  const V = PS.V3, clamp = PS.clamp;
  const SAVE_KEY = 'critterhaven3d_save_v1', SET_KEY = 'critterhaven3d_settings_v1';

  const PRESETS = {
    potato: { label: 'Potato', scale: 0.5, msaa: 0, shadowSize: 0, pcf: 0, shells: 0, seg: 8, grass: 0, bloom: false, fxaa: true, clouds: false, whiskers: false, tailSegs: 3, maxPets: 2, vignette: 0 },
    low: { label: 'Low', scale: 0.7, msaa: 0, shadowSize: 1024, pcf: 0, shells: 4, seg: 10, grass: 3000, bloom: false, fxaa: true, clouds: false, whiskers: false, tailSegs: 4, maxPets: 4, vignette: 0.2 },
    medium: { label: 'Medium', scale: 0.85, msaa: 2, shadowSize: 1024, pcf: 1, shells: 10, seg: 14, grass: 15000, bloom: false, fxaa: false, clouds: true, whiskers: false, tailSegs: 5, maxPets: 6, vignette: 0.3 },
    high: { label: 'High', scale: 1.0, msaa: 4, shadowSize: 2048, pcf: 1, shells: 18, seg: 18, grass: 40000, bloom: true, fxaa: false, clouds: true, whiskers: true, tailSegs: 6, maxPets: 8, vignette: 0.35 },
    ultra: { label: 'Ultra', scale: 1.0, msaa: 4, shadowSize: 4096, pcf: 2, shells: 28, seg: 24, grass: 80000, bloom: true, fxaa: false, clouds: true, whiskers: true, tailSegs: 6, maxPets: 12, vignette: 0.35 },
    super: { label: 'Super Computer', scale: 1.5, msaa: 8, shadowSize: 4096, pcf: 3, shells: 40, seg: 32, grass: 160000, bloom: true, fxaa: false, clouds: true, whiskers: true, tailSegs: 7, maxPets: 20, vignette: 0.35 }
  };
  const TRAINABLE = ['dog', 'cat', 'rat', 'bird', 'weasel', 'raccoon', 'mouse', 'squirrel'];
  const TRICKS = ['Sit', 'Paw / high-five', 'Spin', 'Come when called', 'Roll over', 'Speak', 'Play dead', 'Wave'];
  const MED_FOR = { antiparasitic: 'flea', dewormer: 'dewormer', eyewash: 'eyedrops', ich: 'aqua_med', water: 'aqua_med', fluids: 'probiotic', laxative: 'probiotic', bandage: 'firstaid', antibiotics: null };

  class Game {
    constructor(canvas) {
      this.canvas = canvas; this.R = new PS.Renderer(canvas);
      this.cam = new PS.Camera(); this.orbit = { yaw: 0.6, pitch: 0.32, dist: 3, target: [0, 0.3, 0], auto: 0 };
      this.scene = new PS.Node('scene');
      this.settings = this.loadSettings(); this.applySettings(true);
      this.state = this.loadState();
      this.pets = []; this.mode = 'menu'; this.time = 0; this.selected = null; this.floats = [];
      this.timeScale = 1; this.secondsPerHour = 15; this.fps = 60; this._fpsAcc = 0; this._fpsN = 0;
      this.garden = null; this.clinic = null; this.parade = null; this.preview = null; this.listeners = {};
      this.audio = null;
      this.bindInput();
      this.interact = new PS.Interact(this);
      this.initExtras();
    }
    // ---------------- settings ----------------
    loadSettings() {
      let s = null; try { s = JSON.parse(localStorage.getItem(SET_KEY)); } catch (e) { }
      if (!s) { const mobile = /Mobi|Android/i.test(navigator.userAgent); s = Object.assign({ preset: mobile ? 'low' : 'high', showFps: false, sound: true }, PRESETS[mobile ? 'low' : 'high']); }
      return s;
    }
    saveSettings() { try { localStorage.setItem(SET_KEY, JSON.stringify(this.settings)); } catch (e) { } }
    setPreset(p) { Object.assign(this.settings, PRESETS[p]); this.settings.preset = p; this.applySettings(); }
    applySettings(first) {
      const s = this.settings;
      this.R.setQuality({ scale: s.scale, msaa: s.msaa, shadowSize: Math.max(256, s.shadowSize || 256), pcf: s.pcf, bloom: s.bloom, fxaa: s.fxaa, clouds: s.clouds, vignette: s.vignette ?? 0.3 });
      this.saveSettings();
      if (!first) { const key = s.shells + ':' + s.seg + ':' + s.whiskers + ':' + s.tailSegs; if (this.interact && this.interact.session) { try { this.interact.end(true); } catch (e) { this.interact.session = null; } } if (key !== this._qKey) this.rebuildPets(); this._qKey = key; this.populate && this.mode !== 'parade' && this.mode !== 'vet' && this.populate(); }
      else this._qKey = s.shells + ':' + s.seg + ':' + s.whiskers + ':' + s.tailSegs;
    }
    quality() { const s = this.settings; return { seg: s.seg, shells: s.shells, whiskers: s.whiskers, tailSegs: s.tailSegs, furScale: 1 }; }
    // ---------------- state ----------------
    defaultState() { return { coins: 400, day: 1, hour: 9, pets: [], active: null, inventory: { kibble_cat: 3, kibble_dog: 3, rodent_pellets: 3, flakes: 3, seed_mix: 3 }, story: {}, vet: { cases: 0, correct: 0 }, parade: { best: {} }, creative: false, sickness: true, created: Date.now() }; }
    loadState() { let s = null; try { s = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { } return Object.assign(this.defaultState(), s || {}); }
    save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.state)); } catch (e) { } }
    resetSave() { this.state = this.defaultState(); this.save(); }
    // ---------------- events ----------------
    on(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    emit(ev, pet, data) { (this.listeners[ev] || []).forEach(f => f(pet, data)); (this.listeners['*'] || []).forEach(f => f(ev, pet, data)); }
    toast(msg, kind) { this.ui && this.ui.toast(msg, kind); }
    float(pet, txt) { if (!pet || !pet.node) return; const h = (pet.rig && pet.rig.height || 0.3) * (pet.node.scl[0] || 1); this.floats.push({ pet, txt, t: 0, off: [0, h + 0.05, 0], dx: (Math.random() - 0.5) * 30 }); }
    float3(pos, txt) { this.floats.push({ pos, txt, t: 0, off: [0, 0, 0], dx: (Math.random() - 0.5) * 30 }); }
    sfx(kind) {
      if (!this.settings.sound) return;
      try {
        if (!this.audio) this.audio = new (window.AudioContext || window.webkitAudioContext)();
        const a = this.audio, o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination);
        const f = { pour: [900, 700], bowl: [600, 600], water: [300, 500], throw: [400, 900], bounce: [300, 200], pounce: [500, 900], tug: [180, 140], tap: [1200, 1000], bell: [2000, 2000], brush: [3000, 2500], scrub: [800, 1200], splash: [200, 600], spray: [4000, 3000], clip: [1800, 900], chomp: [300, 150], drop: [1400, 900], whistle: [1200, 1800], assign: [660, 880], build: [330, 440], dig: [140, 90], save: [880, 1320], lose: [400, 200], coin: [990, 1480], pet: [220, 260], click: [520, 520], cook: [440, 660], bad: [200, 120] }[kind] || [440, 440];
        o.type = kind === 'dig' ? 'square' : 'sine'; o.frequency.setValueAtTime(f[0], a.currentTime); o.frequency.exponentialRampToValueAtTime(f[1], a.currentTime + 0.12);
        g.gain.setValueAtTime(0.06, a.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.2); o.start(); o.stop(a.currentTime + 0.22);
      } catch (e) { }
    }
    voice(sp) {
      if (!this.settings.sound) return;
      try {
        if (!this.audio) this.audio = new (window.AudioContext || window.webkitAudioContext)();
        const a = this.audio, t0 = a.currentTime; const o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination);
        const env = (peak, dur) => { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.start(t0); o.stop(t0 + dur + 0.05); };
        if (sp === 'cat') { // purr: low sawtooth with fast amplitude wobble
          o.type = 'sawtooth'; o.frequency.value = 26; const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 22; lg.gain.value = 0.03; lfo.connect(lg); lg.connect(g.gain); lfo.start(t0); lfo.stop(t0 + 1.3); env(0.05, 1.2);
        } else if (sp === 'dog') { o.type = 'square'; o.frequency.setValueAtTime(520, t0); o.frequency.exponentialRampToValueAtTime(260, t0 + 0.12); env(0.05, 0.15); }
        else if (sp === 'bird') { o.type = 'sine'; o.frequency.setValueAtTime(2200, t0); o.frequency.linearRampToValueAtTime(3400, t0 + 0.06); o.frequency.linearRampToValueAtTime(2600, t0 + 0.12); env(0.05, 0.16); }
        else if (sp === 'primate') { o.type = 'triangle'; o.frequency.setValueAtTime(380, t0); o.frequency.linearRampToValueAtTime(700, t0 + 0.12); o.frequency.linearRampToValueAtTime(420, t0 + 0.25); env(0.05, 0.3); }
        else if (sp === 'farm') { o.type = 'sawtooth'; o.frequency.setValueAtTime(320, t0); const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 9; lg.gain.value = 40; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t0); lfo.stop(t0 + 0.5); env(0.035, 0.45); }
        else if (sp === 'fox') { o.type = 'square'; o.frequency.setValueAtTime(900, t0); o.frequency.exponentialRampToValueAtTime(1400, t0 + 0.05); o.frequency.exponentialRampToValueAtTime(700, t0 + 0.12); env(0.035, 0.14); }
        else if (sp === 'guinea') { o.type = 'sine'; o.frequency.setValueAtTime(1500, t0); o.frequency.linearRampToValueAtTime(2400, t0 + 0.15); o.frequency.linearRampToValueAtTime(1800, t0 + 0.3); env(0.04, 0.32); }
        else if (sp === 'hedgehog' || sp === 'lizard' || sp === 'turtle') { const n = a.createBufferSource(); const buf = a.createBuffer(1, a.sampleRate * 0.2, a.sampleRate); const dd = buf.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * (1 - i / dd.length); n.buffer = buf; const ng = a.createGain(); ng.gain.value = 0.04; n.connect(ng); ng.connect(a.destination); n.start(t0); o.frequency.value = 1; env(0.0002, 0.05); }
        else if (['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel', 'weasel', 'rabbit', 'exotic'].includes(sp)) { o.type = 'triangle'; o.frequency.setValueAtTime(1800, t0); o.frequency.exponentialRampToValueAtTime(2600, t0 + 0.05); env(0.04, 0.08); }
        else { o.type = 'sine'; o.frequency.setValueAtTime(220, t0); o.frequency.exponentialRampToValueAtTime(260, t0 + 0.12); env(0.05, 0.2); }
      } catch (e) { }
    }
    // ---------------- time ----------------
    isNight() { const h = this.state.hour; return h < 6 || h >= 20; }
    isDay() { return !this.isNight(); }
    allowSickness() { return this.state.sickness && (this.mode === 'sandbox' || this.mode === 'story'); }
    advanceTime(dt) {
      if (this.mode !== 'sandbox' && this.mode !== 'story') return 0;
      const hours = dt / this.secondsPerHour * this.timeScale;
      const before = this.state.hour; this.state.hour += hours;
      if (this.state.hour >= 24) { this.state.hour -= 24; this.state.day++; this.addCoins(50, 'Daily allowance'); this.emit('day'); this.onNewDay(); this.save(); }
      return hours;
    }
    addCoins(n, why) { this.state.coins += n; if (n > 0) { this.toast(`+${n} 🪙 ${why || ''}`, 'coin'); this.sfx('coin'); } this.ui && this.ui.refreshTop(); }
    spend(n) { if (this.state.creative) return true; if (this.state.coins < n) { this.toast('Not enough coins 🪙', 'warn'); this.sfx('bad'); return false; } this.state.coins -= n; this.ui && this.ui.refreshTop(); return true; }
    // ---------------- scene management ----------------
    clearScene() {
      for (const p of this.pets) p.dispose(); this.pets = []; this.selected = null; this.messes = []; this.ball = null;
      if (this.parade) { this.parade.dispose(); this.parade = null; }
      if (this.preview) { this.preview.dispose(); this.preview = null; }
      if (this.vetPatient) { this.vetPatient.dispose(); this.vetPatient = null; }
      if (this.interact) { this.interact.end(false); this.interact.parts.clear(); this.interact.anims = []; }
      this.scene.clear(); this.floats = [];
    }
    ensureGarden() { if (!this.garden) this.garden = new PS.Garden(this.R); this.scene.add(this.garden.root); this.world = this.makeWorld(); }
    makeWorld() {
      const g = this.garden, game = this; const st = this.state;
      st.bowls = st.bowls || { food: null, foodServ: 0, water: 1, tank: null };
      const bowlPos = (b) => b.worldPos ? [b.pos[0], 0, b.pos[2]] : b;
      return {
        bowlHas(kind) { return kind === 'food' ? st.bowls.foodServ > 0 : st.bowls.water > 0.05; },
        spot(kind, pet) {
          const s = pet.spec; const reach = pet.kind === 'quad' ? s.L * 0.5 + s.neckLen * 0.6 + s.headR + s.snoutLen * 0.6 : pet.kind === 'bird' ? s.L * 0.5 : 0.2;
          if (pet.kind === 'fish') { const t = g.aquarium.userData.tank; return [PS.lerp(t.min[0], t.max[0], Math.random()), t.max[1] - 0.05, PS.lerp(t.min[2], t.max[2], 0.5)]; }
          let p; if (kind === 'food') p = bowlPos(g.foodBowl); else if (kind === 'water') p = bowlPos(g.waterBowl); else if (kind === 'bed') { if (pet.bedPos) { pet.faceAfter = 0; return [pet.bedPos[0], 0, pet.bedPos[2]]; } const b = g.bed.pos; pet.faceAfter = Math.PI * 0.5; return [b[0] + (Math.random() - 0.5) * 0.1, 0, b[2]]; }
          else if (kind === 'station') { const n = g.station(PS.SP[pet.def.species].special.id); p = [n.pos[0], 0, n.pos[2]]; pet.faceAfter = Math.PI; return [p[0], 0, p[2] + reach + 0.25]; }
          else if (kind === 'toy') p = g.toy.pos;
          pet.faceAfter = Math.PI;
          return [p[0], 0, p[2] + reach + 0.02];
        },
        consume(kind, pet) {
          if (kind === 'food') {
            if (pet.kind === 'fish') { if (!st.bowls.tank) return; const it = PS.itemById(st.bowls.tank); st.bowls.tank = null; game.applyEffect(pet, it ? it.effect : { hunger: 30 }); game.emit('feed', pet); return; }
            if (st.bowls.foodServ <= 0) return; st.bowls.foodServ--; const it = PS.itemById(st.bowls.food) || { effect: { hunger: 35 } };
            game.onEat(pet, st.bowls.food); game.applyEffect(pet, it.effect); game.emit('feed', pet); if (it.cat === 'meal') game.float(pet, '😋');
          } else { st.bowls.water = Math.max(0, st.bowls.water - 0.25); pet.def.needs.thirst = 100; game.emit('drink', pet); }
          game.updateBowls();
        },
        hasStation(id) { return !!st.inventory['st_' + id] || st.creative; },
        randomPoint(pet) {
          const b = g.bounds; const s = pet.spec.L || 0.3; const R = s < 0.12 ? 2.2 : s < 0.3 ? 4.5 : 9;
          const cx = 0, cz = -2.5;
          return [clamp(cx + (Math.random() - 0.5) * 2 * R, b.min[0], b.max[0]), 0, clamp(cz + (Math.random() - 0.5) * 2 * R * 0.8, b.min[1], b.max[1])];
        },
        randomTankPoint() { const t = g.aquarium.userData.tank; return [PS.lerp(t.min[0], t.max[0], Math.random()), PS.lerp(t.min[1], t.max[1], Math.random()), PS.lerp(t.min[2], t.max[2], Math.random())]; },
        obstacles: [[-5, -7.4, 1.25], [-9, 8, 0.45], [10, 6, 0.4], [-1.4, -6.0, 0], [3.2, -6.6, 0.12]],
        clampPos(pet) {
          if (pet.kind !== 'fish' && pet.alt < 0.3) for (const o of this.obstacles) { if (!o[2]) continue; const dx = pet.pos[0] - o[0], dz = pet.pos[2] - o[1]; const d = Math.hypot(dx, dz); const r = o[2] + (pet.spec.L || 0.2) * 0.35; if (d < r && d > 1e-4) { pet.pos[0] = o[0] + dx / d * r; pet.pos[2] = o[1] + dz / d * r; } }
          if (pet.kind === 'fish') { const t = g.aquarium.userData.tank; const m = pet.spec.L * 0.5; for (let i = 0; i < 3; i++) pet.pos[i] = clamp(pet.pos[i], t.min[i] + (i === 1 ? 0 : m * 0.6), t.max[i] - (i === 1 ? 0 : m * 0.6)); }
          else { pet.pos[0] = clamp(pet.pos[0], g.bounds.min[0], g.bounds.max[0]); pet.pos[2] = clamp(pet.pos[2], g.bounds.min[1], g.bounds.max[1]); pet.pos[1] = 0; }
        }
      };
    }
    updateBowls() {
      if (!this.garden) return; const b = this.state.bowls; const g = this.garden;
      g.foodBowl.userData.fill.visible = b.foodServ > 0; g.foodBowl.userData.fill.scl = [1, Math.max(0.1, b.foodServ / 2), 1];
      g.waterBowl.userData.fill.visible = b.water > 0.05; g.waterBowl.userData.fill.scl = [1, Math.max(0.1, b.water), 1];
      for (const k in this.state.inventory) if (k.startsWith('st_') && this.state.inventory[k] > 0) g.station(k.slice(3));
    }
    spawnPet(def, pos) {
      const p = new PS.Pet(def).build(this.R, this.quality());
      if (p.kind === 'fish') { p.pos = this.world.randomTankPoint(); }
      else p.pos = pos || this.world.randomPoint(p);
      this.scene.add(p.node); this.pets.push(p); return p;
    }
    rebuildPets() {
      const Q = this.quality();
      for (const p of this.pets) { const parent = p.node && p.node.parent; if (parent) parent.remove(p.node); p.build(this.R, Q); if (parent) parent.add(p.node); }
      if (this.preview) { const parent = this.preview.node.parent; parent.remove(this.preview.node); this.preview.build(this.R, Q); parent.add(this.preview.node); }
      if (this.vetPatient) { const parent = this.vetPatient.node.parent; parent.remove(this.vetPatient.node); this.vetPatient.build(this.R, Q); parent.add(this.vetPatient.node); this.vetPatient.syncNode(); }
    }
    // ---------------- modes ----------------
    enterMenu() {
      this.clearScene(); this.mode = 'menu'; this.ensureGarden(); this.updateBowls();
      const demo = [['dog', 2, 0], ['cat', 51, 0], ['primate', 0, 0], ['exotic', 1, 0], ['rabbit', 3, 0], ['raccoon', 0, 0], ['squirrel', 1, 0], ['dog', 23, 0], ['cat', 78, 0], ['fish', 3, 0], ['bird', 5, 0], ['chinchilla', 0, 0], ['deer', 1, 0]];
      const n = Math.max(2, Math.min(demo.length, this.settings.maxPets));
      for (let i = 0; i < n; i++) { const d = demo[i]; const p = this.spawnPet(PS.newPetDef(d[0], d[1], d[2])); }
      this.orbit.auto = 0.06; this.orbit.dist = 7; this.orbit.pitch = 0.28; this.orbit.target = [0, 0.5, -3];
      this.followSel = false;
    }
    enterSandbox() {
      this.clearScene(); this.mode = 'sandbox'; this.state.lastMode = 'sandbox'; this.ensureGarden(); this.updateBowls();
      this.populate(); this.orbit.auto = 0; this.followSel = true;
      if (!this.state.pets.length) this.ui && this.ui.openStore('adopt');
    }
    populate() {
      if (this.mode !== 'sandbox' && this.mode !== 'story') return;
      const want = this.mode === 'story' ? this.state.pets.filter(d => d.id === this.storyPetId) : this.state.pets.slice();
      const max = this.settings.maxPets;
      // keep active first
      want.sort((a, b) => (b.id === this.state.active) - (a.id === this.state.active));
      const list = want.slice(0, max);
      const have = new Map(this.pets.map(p => [p.def.id, p]));
      for (const p of this.pets) if (!list.find(d => d.id === p.def.id)) { this.scene.remove(p.node); p.dispose(); }
      this.pets = this.pets.filter(p => list.find(d => d.id === p.def.id));
      for (const d of list) if (!have.has(d.id)) this.spawnPet(d);
      const act = this.pets.find(p => p.def.id === this.state.active) || this.pets[0];
      this.select(act);
    }
    select(p) {
      this.selected = p || null; if (p) { this.state.active = p.def.id; this.orbit.dist = Math.max(0.35, (p.rig.radius || 0.3) * 3.2 + 0.3); }
      this.ui && this.ui.refreshPet();
    }
    enterStory(species) {
      const story = PS.STORIES[species]; if (!story) return;
      const st = this.state.story[species] = this.state.story[species] || { chapter: 0, progress: {}, petId: null, dayStart: this.state.day, done: false };
      let def = this.state.pets.find(d => d.id === st.petId);
      if (!def) { def = PS.newPetDef(species, story.breed || 0, story.look || 0, { name: story.name, age: story.age ?? 1, story: species }); this.state.pets.push(def); st.petId = def.id; }
      this.clearScene(); this.mode = 'story'; this.storySpecies = species; this.state.lastMode = 'story'; this.state.lastStory = species; this.storyPetId = def.id; this.state.active = def.id;
      this.ensureGarden(); this.updateBowls(); this.populate(); this.followSel = true; this.orbit.auto = 0;
      this.ui && this.ui.showStoryChapter(true); this.save();
    }
    storyEvent(ev, pet, data) {
      if (this.mode !== 'story') return; const sp = this.storySpecies; const st = this.state.story[sp]; if (!st || st.done) return;
      if (pet && pet.def && pet.def.id !== this.storyPetId && ev !== 'buy' && ev !== 'parade' && ev !== 'cook') return;
      const ch = PS.STORIES[sp].chapters[st.chapter]; if (!ch) return;
      ch.goals.forEach((g, i) => { if (g.type === ev) { const before = st.progress[i] || 0; st.progress[i] = before + 1; if (before < g.n && before + 1 >= g.n) this.toast('✅ Goal complete: ' + g.label, 'good'); } });
      this.checkStory();
    }
    goalValue(g, i) {
      const st = this.state.story[this.storySpecies]; const def = this.state.pets.find(d => d.id === this.storyPetId);
      if (g.type === 'bond') return Math.floor(def ? def.bond : 0);
      if (g.type === 'health') return Math.floor(def ? def.health : 0);
      if (g.type === 'days') return this.state.day - (st.dayStart || this.state.day);
      return st.progress[i] || 0;
    }
    checkStory() {
      const sp = this.storySpecies; const st = this.state.story[sp]; if (!st || st.done) return;
      const ch = PS.STORIES[sp].chapters[st.chapter];
      const ok = ch.goals.every((g, i) => this.goalValue(g, i) >= g.n);
      this.ui && this.ui.refreshStory();
      if (ok) {
        this.addCoins(ch.reward, `Chapter complete: ${ch.title}`);
        const gift = PS.ITEMS.find(i => (i.cat === 'treat' || i.cat === 'toy') && i.for.includes(sp)); if (gift) { this.state.inventory[gift.id] = (this.state.inventory[gift.id] || 0) + 2; this.toast(`🎁 Story gift: ${gift.icon} ${gift.name} ×2`, 'good'); }
        st.chapter++; st.progress = {}; st.dayStart = this.state.day;
        if (st.chapter >= PS.STORIES[sp].chapters.length) { st.done = true; this.ui && this.ui.storyComplete(sp); }
        else this.ui && this.ui.showStoryChapter(false);
        this.save();
      }
    }
    enterVet(ownPet) {
      this.clearScene(); this.mode = 'vet';
      if (!this.clinic) this.clinic = new PS.Clinic(this.R);
      this.scene.add(this.clinic.root); this.followSel = false; this.orbit.auto = 0;
      this.newVetCase(ownPet);
    }
    newVetCase(ownDef) {
      if (this.vetPatient) { this.scene.remove(this.vetPatient.node); this.vetPatient.dispose(); this.vetPatient = null; }
      let def, cond;
      const sickOwn = ownDef || this.state.pets.find(d => d.sick);
      if (sickOwn) { def = sickOwn; cond = sickOwn.sick ? (PS.Vet.byId(sickOwn.sick.id) || PS.Vet.randomCondition(def.species)) : PS.Vet.HEALTHY; this.vetOwn = true; }
      else {
        this.vetOwn = false;
        let sp, tries = 0; do { sp = PS.SPECIES[(Math.random() * PS.SPECIES.length) | 0].id; tries++; } while (!PS.Vet.forSpecies(sp).length && tries < 20);
        const list = PS.breeds(sp); const bi = (Math.random() * list.length) | 0;
        def = PS.newPetDef(sp, bi, (Math.random() * 4) | 0); cond = PS.Vet.randomCondition(sp);
      }
      const p = new PS.Pet(def).build(this.R, this.quality());
      const s = p.spec; const big = (p.rig.height || 0.3) > 0.9 || (s.L || 0) > 0.9;
      p.onTable = !big;
      if (p.kind === 'fish') { p.pos = [0, 1.25, 0]; } else p.pos = big ? [0, 0, 1.6] : [0, 0.88, 0];
      p.yaw = Math.PI * 0.5; p.setState(p.kind === 'quad' ? 'sit' : 'idle', 9999); p.stateT = 1e9;
      this.scene.add(p.node); this.vetPatient = p; p.syncNode();
      if (p.kind === 'fish') { // little tank on the table
        const B = this.clinic.B; const tank = B.node(null, 'vtank', () => PS.G.box(1, 0.6, 0.5), B.mat('#bfe6f2', 0.03, { alpha: 0.18 }), [0, 1.18, 0]); tank.castShadow = false; this.scene.add(tank); this.vetTank = tank;
      } else if (this.vetTank) { this.scene.remove(this.vetTank); this.vetTank = null; }
      const ht = p.pos[1] + (p.rig.height || 0.3) * 0.5;
      this.orbit.target = [0, ht, p.pos[2]]; this.orbit.dist = clamp((p.rig.radius || 0.3) * 3.0 + 0.45, 0.7, 4.2); this.orbit.yaw = -0.35; this.orbit.pitch = 0.22;
      this.vetCase = { pet: p, def, cond, owner: PS.Vet.OWNERS[(Math.random() * PS.Vet.OWNERS.length) | 0], used: {}, cost: 0, start: performance.now(), hint: false };
      this.ui && this.ui.openVetCase(this.vetCase);
    }
    vetUseTool(tool) {
      const c = this.vetCase; if (!c || c.used[tool]) return null; c.used[tool] = true; c.cost += ['xray', 'blood'].includes(tool) ? 2 : 1;
      if (tool === 'temp' && c.pet.kind === 'quad') c.pet.setState('sit', 1e9);
      const p = c.pet; this.interact.vetTool(p, tool); this.sfx('click');
      const abnormal = !!c.cond.findings[tool];
      if (abnormal && (tool === 'belly' || tool === 'ears' || tool === 'skin')) { setTimeout(() => { this.float(p, '😣'); p.shakeT = 0.6; }, 400); }
      let txt = PS.Vet.finding(c.cond, tool);
      const sp = c.def.species, m = p.spec.mass || 1;
      const baseT = { bird: 41.5, snake: 0, fish: 0 }[sp] ?? (sp === 'deer' ? 38.8 : 38.6);
      if (tool === 'temp' && baseT) { const fever = /[Ff]ever|high body/.test(txt) ? 1.6 + Math.random() : /low/.test(txt) ? -1.3 : (Math.random() - 0.5) * 0.4; txt = `${(baseT + fever).toFixed(1)} °C — ` + txt; }
      else if (tool === 'temp') txt = `Enclosure ${sp === 'fish' ? 'water' : 'warm side'} ${sp === 'fish' ? 24 + ((Math.random() * 3) | 0) : 30 + ((Math.random() * 3) | 0)} °C — ` + txt;
      if (tool === 'heart' && sp !== 'fish') { const bpm = Math.round(240 / Math.pow(Math.max(m, 0.02), 0.25) * (/[Rr]apid/.test(txt) ? 1.4 : 1)); txt = `${bpm} bpm — ` + txt; }
      if (tool === 'weight') { const kg = m * (/above|fat/.test(txt) ? 1.35 : /below|loss/.test(txt) ? 0.82 : 1); txt = (kg < 1 ? `${Math.round(kg * 1000)} g` : `${kg.toFixed(1)} kg`) + ' — ' + txt; }
      return txt;
    }
    vetSubmit(dx, tx) {
      const c = this.vetCase; const okDx = dx === c.cond.id, okTx = tx === c.cond.tx;
      let score = (okDx ? 60 : 0) + (okTx ? 40 : 0) - Math.max(0, c.cost - 4) * 3 - (c.hint ? 10 : 0); score = clamp(score, 0, 100);
      const secs = (performance.now() - c.start) / 1000; const fast = okDx && okTx && secs < 60;
      const v = this.state.vet; v.streak = okDx && okTx ? (v.streak || 0) + 1 : 0; v.best = Math.max(v.best || 0, v.streak);
      const coins = Math.round(score * 0.6) + (okDx && okTx ? 20 : 0) + (fast ? 10 : 0) + Math.min(5, v.streak) * 4;
      c.secs = secs; c.fast = fast;
      this.state.vet.cases++; if (okDx && okTx) this.state.vet.correct++; this.emit('vetcase', null);
      if (okTx && this.vetOwn) { if (c.cond.id === 'healthy') this.applyEffect(null, {}); c.def.health = Math.min(100, c.def.health + 10); c.def.sick = null; c.def.health = Math.max(c.def.health, 85); this.emit('heal', null); this.emit('vet', null); }
      if (coins) this.addCoins(coins, 'Vet fee');
      if (okDx && okTx) { this.float(c.pet, '💖'); c.pet.setState('petted', 1e9); this.sfx('save'); } else this.sfx('lose');
      this.save();
      return { okDx, okTx, score, coins };
    }
    enterParade(levelIdx, def) {
      this.clearScene(); this.mode = 'parade';
      this.scene.add(new PS.Node('x'));
      this.parade = new PS.Parade(this, levelIdx, def);
      const P = this.parade; this.orbit.target = [P.W / 2, P.H * 0.5, 0]; this.orbit.yaw = 0; this.orbit.pitch = 0.2; this.orbit.dist = P.W * 0.66; this.orbit.auto = 0; this.followSel = false;
      this.ui && this.ui.openParadeHud(P);
    }
    onParadeDone(win, P) {
      const best = this.state.parade.best; const prev = best[P.idx] || 0; best[P.idx] = Math.max(prev, P.saved);
      const stars = this.state.parade.stars = this.state.parade.stars || {}; stars[P.idx] = Math.max(stars[P.idx] || 0, P.stars());
      if (win) { this.addCoins(40 + P.idx * 20, 'Parade cleared'); this.emit('parade', null); this.storyEventGlobal('parade'); }
      this.save(); this.ui && this.ui.paradeResult(win, P);
    }
    storyEventGlobal(ev) { // parade completion counts toward any active story chapter goal
      for (const sp in this.state.story) { const st = this.state.story[sp]; if (st.done) continue; const ch = PS.STORIES[sp].chapters[st.chapter]; ch.goals.forEach((g, i) => { if (g.type === ev) st.progress[i] = (st.progress[i] || 0) + 1; }); }
    }
    // ---------------- preview (store) ----------------
    showPreview(def) {
      if (this.preview) { this.scene.remove(this.preview.node); this.preview.dispose(); this.preview = null; }
      if (!def) { if (this.selected) this.orbit.dist = Math.max(0.35, (this.selected.rig.radius || 0.3) * 3.2 + 0.3); return; }
      const p = new PS.Pet(def).build(this.R, this.quality());
      p.pos = p.kind === 'fish' ? [-5.4, 1.3, -7.0] : [-2.0, 0, -3.6]; p.yaw = 0.6; p.setState(p.kind === 'quad' ? 'sit' : 'idle', 1e9);
      this.scene.add(p.node); this.preview = p; p.syncNode();
      const h = (p.rig.height || 0.3);
      this.orbit.target = [p.pos[0], p.pos[1] + h * 0.45, p.pos[2]]; this.orbit.dist = Math.max(0.35, (p.rig.radius || 0.3) * 3.0 + 0.25);
    }
    // ---------------- actions ----------------
    applyEffect(pet, e, mult) {
      if (!pet || !e) return; const n = pet.def.needs; mult = mult || 1; const at = PS.Attr; const ses = this.interact && this.interact.session; const ctx = this._ctx || (ses && ses.pet === pet ? ses.kind : null);
      const eatM = this._eatMult || 1; this._eatMult = 0;
      if (ctx === 'clean' && (e.hygiene || 0) > 0 && !this._patDone) { this._patDone = true; setTimeout(() => this._patDone = false, 500); pet.def.bond = clamp(pet.def.bond + (at.v(pet, 'patience') - 0.5) * 2.2, 0, 100); }
      for (let k in e) {
        let m2 = mult;
        if (ctx === 'pet' && (k === 'social' || k === 'bond')) m2 *= 0.65 + at.v(pet, 'affection') * 0.7;
        else if (ctx === 'play' && k === 'fun') m2 *= 0.7 + at.v(pet, 'playfulness') * 0.6;
        else if (k === 'energy' && e[k] < 0) m2 *= 1.35 - at.v(pet, 'vigor') * 0.6;
        else if (k === 'hunger' && eatM && e[k] > 0) m2 *= eatM;
        if (k === 'health') pet.def.health = clamp(pet.def.health + e[k] * m2, 0, 100);
        else if (k === 'bond') pet.def.bond = clamp(pet.def.bond + e[k] * m2, 0, 100);
        else if (n[k] !== undefined) n[k] = clamp(n[k] + e[k] * m2, 0, 100);
      }
      this.ui && this.ui.refreshPet();
    }
    hasItem(id) { return (this.state.inventory[id] || 0) > 0 || this.state.creative; }
    useItem(id) { if (this.state.creative) return true; if (!this.state.inventory[id]) return false; this.state.inventory[id]--; if (!this.state.inventory[id]) delete this.state.inventory[id]; return true; }
    buy(item, qty) {
      qty = qty || 1; if (!this.spend(item.price * qty)) return false;
      this.state.inventory[item.id] = (this.state.inventory[item.id] || 0) + qty;
      if (item.cat === 'habitat' && this.garden) this.garden.station(item.id.slice(3));
      this.emit('buy', null, item); this.sfx('coin'); this.save(); return true;
    }
    adopt(def, price) {
      if (!this.spend(price)) return false;
      this.state.pets.push(def); this.state.active = def.id; this.save();
      this.toast(`Welcome home, ${def.name}! 🎉`, 'good');
      if (this.mode === 'sandbox') { this.populate(); const np = this.pets.find(p => p.def.id === def.id); if (np && np.kind !== 'fish' && !this.settings.quickActions) setTimeout(() => { if (np.node) { np.pos = V.add(this.cam.target, [0.3, 0, 0.3]); np.pos[1] = 0; this.interact.start(PS.Sessions.arrive(this.interact, np)); } }, 300); }
      return true;
    }
    itemsFor(pet, cats) {
      const sp = pet.def.species; const out = [];
      for (const id in this.state.inventory) { const it = PS.itemById(id); if (it && cats.includes(it.cat) && it.for.includes(sp)) out.push(Object.assign({ count: this.state.inventory[id] }, it)); }
      if (this.state.creative) for (const it of PS.ITEMS) if (cats.includes(it.cat) && it.for.includes(sp) && !out.find(o => o.id === it.id)) out.push(Object.assign({ count: '∞' }, it));
      return out;
    }
    act(kind, itemId) {
      const p = this.selected; if (!p) { this.toast('Adopt or select a pet first'); return; }
      const sp = p.def.species, SPd = PS.SP[sp];
      this.sfx('click'); this._actKind = kind;
      // no item chosen (keyboard shortcut / gesture): pick the first suitable one from the bag
      if (!itemId && (kind === 'feed' || kind === 'treat' || kind === 'med')) {
        const cats = kind === 'feed' ? ['food', 'meal'] : kind === 'treat' ? ['treat'] : ['med'];
        const pick = this.itemsFor(p, cats)[0];
        if (!pick) { this.toast(`No suitable ${kind === 'feed' ? 'food' : kind === 'treat' ? 'treats' : 'medicine'} for ${p.def.name} in your bag — visit the Store.`, 'warn'); this.ui && this.ui.openStore && this.ui.openStore(kind === 'feed' ? 'food' : kind); return; }
        itemId = pick.id;
      }
      if (!this.settings.quickActions && this.actInteractive(kind, itemId, p)) { this.save(); return; }
      switch (kind) {
        case 'feed': {
          const it = PS.itemById(itemId); if (!it || !this.useItem(itemId)) return;
          if (!it.for.includes(sp)) { this.toast(`${it.name} isn't suitable for ${SPd.name.toLowerCase()}!`, 'warn'); return; }
          if (p.kind === 'fish') { this.state.bowls.tank = itemId; this.pets.filter(f => f.kind === 'fish').forEach(f => f.goTo(this.world.spot('food', f), 'eat', 1.2)); this.toast('A pinch of food drifts down… 🐟'); }
          else { this.state.bowls.food = itemId; this.state.bowls.foodServ = 2; this.updateBowls(); p.goTo(this.world.spot('food', p), 'eat', 1.3); }
          if (it.cat === 'meal') this.emit('meal', p);
          break; }
        case 'water':
          if (p.kind === 'fish') { this.toast('Fish live in water 😄 — try a water change (special) instead.'); return; }
          this.state.bowls.water = 1; this.updateBowls(); p.goTo(this.world.spot('water', p), 'drink', 1.2); this.emit('water', p); break;
        case 'pet':
          if (p.kind === 'fish') { this.applyEffect(p, { fun: 5, social: 5 }); this.float(p, '👀'); this.emit('pet', p); break; }
          p.target = null; p.setState('petted', 3); p.lookAt = this.cam.pos.slice();
          this.applyEffect(p, { social: 14, fun: 6, bond: 2 + (p.def.needs.social < 40 ? 1 : 0) });
          for (let i = 0; i < 3; i++) setTimeout(() => this.float(p, sp === 'cat' ? (i === 1 ? '〰️ purr' : '💕') : sp === 'snake' ? '🐍' : '💕'), i * 250);
          this.emit('pet', p); this.voice(sp);
          if (sp === 'bird' && p.def.bond > 35 && /Budgerigar|Cockatiel|Grey|Macaw|Cockatoo|Conure|Eclectus/.test(PS.breeds(sp)[p.def.breed].name)) { const words = ['Hello!', 'Pretty bird!', 'Love you!', `${p.def.name}!`, 'Peekaboo!', 'Good morning!', '*whistles*']; setTimeout(() => this.float(p, '💬 ' + words[(Math.random() * words.length) | 0]), 600); }
          break;
        case 'play': {
          const toy = itemId ? PS.itemById(itemId) : null;
          if (toy && !this.useItemPersist(toy)) return;
          const eff = toy ? toy.effect : { fun: 15, energy: -6, bond: 1 };
          if (p.def.needs.energy < 12) { this.toast(`${p.def.name} is too tired to play 😴`); return; }
          if (p.kind === 'quad' && (sp === 'dog' || sp === 'cat' || sp === 'weasel' || sp === 'raccoon')) { this.throwBall(p); } else { p.setState(p.kind === 'quad' ? 'playbow' : 'special', 3); if (p.kind === 'bird') p.flyTrip = true; }
          this.applyEffect(p, eff); this.float(p, toy ? toy.icon : '🎾'); this.emit('play', p); break; }
        case 'clean': {
          const it = itemId ? PS.itemById(itemId) : null;
          if (it && it.id === 'shampoo' && sp === 'chinchilla') { this.applyEffect(p, { health: -15 }); this.toast('Never get a chinchilla wet! Their fur can\'t dry → fungus risk.', 'warn'); return; }
          if (it && !this.useItemPersist(it)) return;
          this.applyEffect(p, it ? it.effect : { hygiene: 12 }); this.float(p, it ? it.icon : '🧽'); if (it && it.id === 'shampoo') { setTimeout(() => { p.shakeT = 1.4; this.float(p, '💦'); }, 1500); }
          if (p.kind === 'quad') p.setState('sit', 2); this.emit('clean', p); break; }
        case 'special': {
          const id = SPd.special.id;
          if (!this.world.hasStation(id)) { this.toast(`You need the ${PS.ITEMS.find(i => i.id === 'st_' + id).name} from the store first.`, 'warn'); this.ui && this.ui.openStore('habitat'); return; }
          if (p.kind === 'fish') { p.def.needs.special = 100; p.def.needs.hygiene = 100; this.applyEffect(p, { health: 4 }); this.float(p, '💧'); this.emit('special', p); this.toast('Water change done — 25% fresh, conditioned water.'); break; }
          if (p.kind === 'bird') { const st = this.garden.station('flight'); p.flyTrip = true; p.perchAlt = 1.32; p.goTo([st.pos[0], 0, st.pos[2]], 'special', 1.5); break; }
          p.goTo(this.world.spot('station', p), 'special', 1.2); break; }
        case 'sleep':
          if (p.kind === 'fish') { p.setState('idle', 10); this.float(p, '💤'); break; }
          p.goTo(this.world.spot('bed', p), 'sleep', 1); this.emit('sleep', p); break;
        case 'train': {
          if (!TRAINABLE.includes(sp)) { this.toast(`${SPd.name} can't really learn tricks — but they still love attention.`); return; }
          if (p.def.needs.energy < 15) { this.toast(`${p.def.name} is too tired to train.`); return; }
          p.target = null; p.setState(p.kind === 'quad' ? (Math.random() < 0.5 ? 'beg' : 'sit') : 'special', 2.5);
          p.def.xp = (p.def.xp || 0) + 1; this.applyEffect(p, { fun: 6, energy: -5, bond: 3 });
          if (p.def.xp % 4 === 0 && p.def.tricks.length < TRICKS.length) { const t = TRICKS[p.def.tricks.length]; p.def.tricks.push(t); this.toast(`🎓 ${p.def.name} learned "${t}"!`, 'good'); this.addCoins(10, 'Trick bonus'); }
          if (p.def.tricks.length && Math.random() < 0.5) { const tr = p.def.tricks[(Math.random() * p.def.tricks.length) | 0]; this.toast(`${p.def.name} performs: ${tr}! 👏`); if (/Spin|Roll/.test(tr)) p.spinT = 1.2; }
          this.float(p, '🎓'); this.emit('train', p); break; }
        case 'treat': {
          const it = PS.itemById(itemId); if (!it || !this.useItem(itemId)) return;
          if (!it.for.includes(sp)) { this.toast(`${it.name} isn't for ${SPd.name.toLowerCase()}.`, 'warn'); return; }
          this.applyEffect(p, it.effect); this.float(p, it.icon); if (p.kind === 'quad') p.setState('beg', 1.5); this.emit('treat', p); break; }
        case 'med': {
          const it = PS.itemById(itemId); if (!it) return;
          if (!it.for.includes(sp)) { this.toast(`${it.name} is not safe for ${SPd.name.toLowerCase()}.`, 'warn'); return; }
          if (!this.useItem(itemId)) return;
          this.applyMedicine(p, it); break; }
        case 'vet': {
          const ins = this.state.inventory.insurance ? 0.5 : 1; const fee = Math.round(45 * ins);
          if (!p.def.sick) { if (!this.spend(Math.round(25 * ins))) return; this.applyEffect(p, { health: 15 }); this.toast(`Check-up done: ${p.def.name} is healthy! (${Math.round(25 * ins)} 🪙)`, 'good'); this.emit('vet', p); break; }
          if (!this.spend(fee)) return; const cond = PS.Vet.byId(p.def.sick.id);
          p.def.sick = null; p.def.health = Math.max(p.def.health, 80);
          this.toast(`Vet diagnosed ${cond ? cond.name : 'an illness'} and treated it (${fee} 🪙).`, 'good'); this.emit('vet', p); this.emit('heal', p); break; }
      }
      this.save(); this.ui && this.ui.refreshPet();
    }
    applyMedicine(p, it) {
      this.applyEffect(p, it.effect);
      if (p.def.sick) { const cond = PS.Vet.byId(p.def.sick.id); const right = cond && (MED_FOR[cond.tx] === it.id || (cond.tx === 'vitc' && it.id === 'vitc') || (cond.tx === 'uvb' && it.id === 'calcium_dust'));
        if (right) { this.toast(`${p.def.name} is feeling better! (${cond.name} treated)`, 'good'); p.def.sick = null; this.emit('heal', p); this.interact.parts.emit('sparkle', p.headWorld(), 10, { vel: [0, 0.5, 0], jitter: 0.8 }); }
        else this.toast(`That helped a little, but ${p.def.name} needs a proper diagnosis. Try the vet.`, 'warn'); }
      this.ui && this.ui.refreshPet();
    }
    birdTalk(p) { const words = ['Hello!', 'Pretty bird!', 'Love you!', `${p.def.name}!`, 'Peekaboo!', 'Good morning!', '*whistles*']; this.float(p, '💬 ' + words[(Math.random() * words.length) | 0]); }
    actInteractive(kind, itemId, p) {
      const I = this.interact, S = PS.Sessions, sp = p.def.species, SPd = PS.SP[sp];
      if (!this.garden || (this.mode !== 'sandbox' && this.mode !== 'story')) return false;
      const need = (id) => { const it = PS.itemById(id); if (!it) return null; if (!it.for.includes(sp)) { this.toast(`${it.name} isn't suitable for ${SPd.name.toLowerCase()}!`, 'warn'); return false; } return it; };
      switch (kind) {
        case 'feed': { const it = need(itemId); if (!it) return true; if (!this.useItem(itemId)) return true; I.start(S.feed(I, p, itemId)); if (it.cat === 'meal') this.emit('meal', p); return true; }
        case 'water': if (p.kind === 'fish') { this.toast('Fish live in water 😄 — try a water change (Clean or Special).'); return true; } I.start(S.water(I, p)); return true;
        case 'pet': I.start(S.pet(I, p)); return true;
        case 'play': { const it = itemId ? need(itemId) : null; if (it === false) return true; if (it && !this.useItemPersist(it)) return true; if (p.def.needs.energy < 12) { this.toast(`${p.def.name} is too tired to play 😴`); return true; } I.start(S.play(I, p, itemId)); return true; }
        case 'clean': { const it = itemId ? PS.itemById(itemId) : null; if (it && it.id === 'shampoo' && sp === 'chinchilla') { this.applyEffect(p, { health: -15 }); this.toast('Never get a chinchilla wet! Their fur can\'t dry → fungus risk.', 'warn'); return true; } if (it && !this.useItemPersist(it)) return true; I.start(S.clean(I, p, itemId)); return true; }
        case 'special': if (p.kind === 'fish') { if (!this.world.hasStation('water')) return false; I.start(S.waterChange(I, p, null)); return true; } return false;
        case 'train': if (!PS.TRAINABLE.includes(sp) && p.kind !== 'quad' && p.kind !== 'bird') { this.toast(`${SPd.name} can't really learn tricks — but they still love attention.`); return true; } I.start(S.train(I, p)); return true;
        case 'treat': { const it = need(itemId); if (!it) return true; if (!this.useItem(itemId)) return true; if (p.kind === 'fish' || p.kind === 'snake') { this.applyEffect(p, it.effect); this.emit('treat', p); this.interact.parts.emit('flake', p.headWorld(), 6, {}); return true; } I.start(S.treat(I, p, itemId, false)); return true; }
        case 'med': { const it = need(itemId); if (!it) return true; if (!this.useItem(itemId)) return true; if (p.kind === 'fish' || it.id === 'aqua_med') { this.applyMedicine(p, it); I.parts.emit('drop', V.add(p.pos, [0, 0.3, 0]), 12, { vel: [0, -0.3, 0], jitter: 0.3 }); return true; } I.start(S.treat(I, p, itemId, true)); return true; }
        case 'vet': if (this.mode === 'sandbox') { this.vetReturn = 'sandbox'; this.enterVet(p.def); this.ui && this.ui.setModeUI(); this.ui && this.ui.openVetCase(this.vetCase); return true; } return false;
        case '_talk': this.birdTalk(p); return true;
      }
      return false;
    }
    useItemPersist(it) { // toys/brushes are durable; consumable care (shampoo/dust/conditioner) used up
      if (this.state.creative) return true;
      if (!this.state.inventory[it.id]) { this.toast(`You don't have ${it.name}.`, 'warn'); return false; }
      if (['shampoo', 'dust', 'conditioner', 'mister', 'humidity'].includes(it.id) && Math.random() < 0.34) this.useItem(it.id);
      return true;
    }
    cook(recipe) {
      const inv = this.state.inventory;
      const missing = Object.keys(recipe.ing).filter(k => !this.state.creative && (inv['ing_' + k] || 0) < recipe.ing[k]);
      if (missing.length) { this.toast('Missing ingredients: ' + missing.map(k => PS.itemById('ing_' + k).name).join(', '), 'warn'); return false; }
      if (!this.state.creative) for (const k in recipe.ing) { inv['ing_' + k] -= recipe.ing[k]; if (inv['ing_' + k] <= 0) delete inv['ing_' + k]; }
      inv['meal_' + recipe.id] = (inv['meal_' + recipe.id] || 0) + 2;
      this.toast(`${recipe.icon} Cooked ${recipe.name} ×2 — find it under Feed.`, 'good'); this.sfx('cook');
      this.emit('cook', null, recipe); this.save(); return true;
    }
    buyMissing(recipe) {
      let cost = 0; const inv = this.state.inventory; const buy = [];
      for (const k in recipe.ing) { const have = inv['ing_' + k] || 0; const need = recipe.ing[k] - have; if (need > 0) { const it = PS.itemById('ing_' + k); cost += it.price * need; buy.push([it, need]); } }
      if (!buy.length) return true; if (!this.spend(cost)) return false;
      for (const [it, n] of buy) inv[it.id] = (inv[it.id] || 0) + n; this.toast(`Bought ingredients for ${cost} 🪙`); this.save(); return true;
    }
    // ---------------- input ----------------
    bindInput() {
      const c = this.canvas; let down = null; const pts = new Map();
      c.addEventListener('contextmenu', e => e.preventDefault());
      c.addEventListener('pointerdown', e => { try { c.setPointerCapture(e.pointerId); } catch (_) { } pts.set(e.pointerId, [e.clientX, e.clientY]); down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, btn: e.button }; this.orbit.auto = this.mode === 'menu' ? this.orbit.auto : 0;
        if (this.interact.session && e.button === 0) { this.interact.down(e); down.inter = true; return; }
        const hit = this.pick(e); if (hit && (this.mode === 'sandbox' || this.mode === 'story')) { down.pet = hit; down.holdTimer = setTimeout(() => { if (down && down.pet === hit && down.moved < 6) { this.select(hit); this.act('pet'); down.petted = true; } }, 450); } });
      c.addEventListener('pointermove', e => {
        if (this.interact.session) { const cap = this.interact.move(e); if (cap || (down && down.inter)) { if (down) { const prev = pts.get(e.pointerId); if (prev) pts.set(e.pointerId, [e.clientX, e.clientY]); } return; } }
        if (this.mode === 'parade' && this.parade) { const [nx, ny] = this.ndc(e); this.parade.hover = this.parade.pick(this.cam, nx, ny); }
        if (!down || !pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
        down.moved += Math.abs(dx) + Math.abs(dy);
        if (down.pet && (this.mode === 'sandbox' || this.mode === 'story') && this.pick(e) === down.pet) { clearTimeout(down.holdTimer); down.stroke = (down.stroke || 0) + Math.abs(dx) + Math.abs(dy); if (down.stroke > 140 && performance.now() - (this._lastStroke || 0) > 700) { down.stroke = 0; this._lastStroke = performance.now(); this.select(down.pet); this.act('pet'); down.petted = true; } return; }
        if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (this._pinch) this.orbit.dist = clamp(this.orbit.dist * this._pinch / d, 0.12, 120); this._pinch = d; const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (this._mid) { const mx = mid[0] - this._mid[0], my = mid[1] - this._mid[1]; const s = this.orbit.dist * 0.0018; this.orbit.target[0] -= mx * s * Math.cos(this.orbit.yaw); this.orbit.target[2] += mx * s * Math.sin(this.orbit.yaw); this.orbit.target[1] += my * s; if (this.mode !== 'parade') this.followSel = false; } this._mid = mid; return; }
        if (this.mode === 'parade' || down.btn === 2) { const s = this.orbit.dist * 0.0015; this.orbit.target[0] -= dx * s * Math.cos(this.orbit.yaw); this.orbit.target[2] += dx * s * Math.sin(this.orbit.yaw); this.orbit.target[1] += dy * s; if (this.mode !== 'parade') this.followSel = false; return; }
        this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.004, -0.15, 1.45);
      });
      const up = e => { pts.delete(e.pointerId); this._pinch = null; this._mid = null; if (down && down.inter) { this.interact.up(e); down = null; return; } if (!down) return; clearTimeout(down.holdTimer);
        if (down.moved < 6 && !down.petted && performance.now() - down.t < 450) this.click(e, down);
        down = null; };
      c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
      c.addEventListener('wheel', e => { e.preventDefault(); this.orbit.dist = clamp(this.orbit.dist * Math.exp(e.deltaY * 0.001), 0.12, 120); }, { passive: false });
      window.addEventListener('keydown', e => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
        if (e.key === 'f' || e.key === 'F') { this.followSel = true; }
        if (this.mode === 'parade' && this.parade) { if (e.key === '+' || e.key === '=') this.parade.rate = Math.max(0.5, this.parade.rate - 0.25); if (e.key === '-') this.parade.rate = Math.min(4, this.parade.rate + 0.25); const k = parseInt(e.key); if (k >= 1 && k <= 6) { this.parade.selected = PS.PARADE_SKILLS[k - 1].id; this.ui.refreshParade(); } if (e.key === ' ') { this.parade.paused = !this.parade.paused; this.ui.refreshParade(); } }
        if (e.key === 'Escape') this.ui && this.ui.escape();
      });
    }
    ndc(e) { const r = this.canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)]; }
    pick(e) {
      const [nx, ny] = this.ndc(e); const ray = this.cam.ray(nx, ny); let best = null, bt = 1e9;
      for (const p of this.pets) { if (!p.node) continue; const h = (p.rig.height || 0.3); const c = [p.pos[0], p.pos[1] + h * 0.5, p.pos[2]]; const r = Math.max(h * 0.6, (p.rig.length || 0.3) * 0.45);
        const oc = V.sub(ray.o, c); const b = V.dot(oc, ray.d); const cc = V.dot(oc, oc) - r * r; const disc = b * b - cc; if (disc < 0) continue; const t = -b - Math.sqrt(disc); if (t > 0 && t < bt) { bt = t; best = p; } }
      return best;
    }
    click(e, down) {
      if (this.mode === 'parade' && this.parade) { const [nx, ny] = this.ndc(e); const w = this.parade.pick(this.cam, nx, ny); if (w) { this.parade.assign(w); this.ui.refreshParade(); } return; }
      if (this.mode !== 'sandbox' && this.mode !== 'story') return;
      if (down.pet) { if (this.selected === down.pet) this.followSel = true; this.select(down.pet); this.followSel = true; return; }
      // click ground: call the selected pet over
      const [nx, ny] = this.ndc(e); const ray = this.cam.ray(nx, ny); if (ray.d[1] >= -0.01 || !this.selected) return;
      const t = -ray.o[1] / ray.d[1]; const p = V.add(ray.o, V.scale(ray.d, t));
      if (this.scoopAt(p)) return;
      if (this.selected.kind === 'fish') return;
      this.sfx('whistle');
      if (Math.random() > 0.35 + PS.Attr.v(this.selected, 'obedience') * 0.65) { this.float(this.selected, '🙄'); this.selected.goTo([p[0] * 0.5 + this.selected.pos[0] * 0.5, 0, p[2] * 0.5 + this.selected.pos[2] * 0.5], null, 0.6); return; }
      this.selected.goTo([p[0], 0, p[2]], null, 1.2); this.float3([p[0], 0.05, p[2]], '📍'); this.followSel = true;
    }
    // ---------------- loop ----------------
    start() { let last = performance.now(); const loop = (now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; this.frame(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
    frame(dt) {
      this.time += dt;
      this._fpsAcc += dt; this._fpsN++; if (this._fpsAcc > 0.5) { this.fps = this._fpsN / this._fpsAcc; this._fpsAcc = 0; this._fpsN = 0; this.ui && this.ui.fps(this.fps); }
      const hours = this.advanceTime(dt);
      const indoor = this.mode === 'vet';
      const hour = this.mode === 'menu' ? 16.5 : this.mode === 'parade' ? 14 : this.state.hour;
      const env = PS.envAt(hour, indoor); env.time = this.time;
      // pets
      if (this.world && (this.mode === 'sandbox' || this.mode === 'story' || this.mode === 'menu')) {
        for (const p of this.pets) {
          if (hours > 0) p.simulate(hours, this);
          if (p.state !== 'petted') { const dc = V.dist(p.pos, this.cam.pos); p.lookAt = (p.state === 'idle' || p.state === 'sit') && dc < (p.rig.radius || 0.3) * 9 ? this.cam.pos.slice() : null; }
          p.update(dt, this.world, this);
          if (p.faceAfter !== undefined && p.state !== 'goto') { p.yaw = PS.angleLerp(p.yaw, p.faceAfter, Math.min(1, dt * 5)); if (Math.abs(p.yaw - p.faceAfter) < 0.05) p.faceAfter = undefined; }
        }
        if (hours > 0) { this._uiT = (this._uiT || 0) + dt; if (this._uiT > 0.5) { this._uiT = 0; this.ui && this.ui.refreshPet(true); this.ui && this.ui.refreshTop(); if (this.mode === 'story') this.checkStory(); } this._saveT = (this._saveT || 0) + dt; if (this._saveT > 10) { this._saveT = 0; this.save(); } }
        if (this.garden) { this.garden.update(env, hour); this.garden.animate(dt, env, this.time); }
        for (const p of this.pets) p.applyLOD(this.cam.pos, this.settings.shadowSize > 0);
        // prey startle: small/prey animals bolt from fast-moving bigger pets, then freeze
        this._startleT = (this._startleT || 0) + dt;
        if (this._startleT > 0.4) { this._startleT = 0; const PREY = ['rabbit', 'guinea', 'deer', 'mouse', 'hamster', 'squirrel', 'chinchilla', 'bird', 'rat'];
          for (const a of this.pets) { if (!PREY.includes(a.def.species) || a.scripted || a.state === 'sleep') continue;
            for (const b of this.pets) { if (b === a || b.kind === 'fish' || b.vel < 1.0 || (b.spec.mass || 1) < (a.spec.mass || 1) * 2) continue; const d = Math.hypot(a.pos[0] - b.pos[0], a.pos[2] - b.pos[2]);
              if (d < 1.6 * (1.35 - PS.Attr.v(a, 'boldness') * 0.7)) { const ax = (a.pos[0] - b.pos[0]) / (d || 1), az = (a.pos[2] - b.pos[2]) / (d || 1); a.goTo([a.pos[0] + ax * 1.8, 0, a.pos[2] + az * 1.8], 'freeze', 2.8); a.flyTrip = a.kind === 'bird'; this.float(a, '❗'); break; } } } }
        // separation steering so pets don't overlap
        for (let i = 0; i < this.pets.length; i++) for (let j = i + 1; j < this.pets.length; j++) {
          const a = this.pets[i], b = this.pets[j]; if (a.kind === 'fish' || b.kind === 'fish' || a.alt > 0.2 || b.alt > 0.2) continue;
          const ra = (a.spec.L || 0.2) * 0.45, rb = (b.spec.L || 0.2) * 0.45; const dx = b.pos[0] - a.pos[0], dz = b.pos[2] - a.pos[2]; const d = Math.hypot(dx, dz) || 1e-4; const ov = ra + rb - d;
          if (ov > 0 && a.state !== 'sleep' && b.state !== 'sleep') { const k = ov * 0.5 / d; a.pos[0] -= dx * k; a.pos[2] -= dz * k; b.pos[0] += dx * k; b.pos[2] += dz * k; }
        }
        const wheel = this.garden && this.garden.stations.wheel; if (wheel && this.pets.some(p => p.state === 'special' && PS.SP[p.def.species].special.id === 'wheel')) { const w = wheel.children[0]; if (w) w.rot[2] -= dt * 9; }
      }
      if (this.preview) { this.preview.applyLOD(this.cam.pos, this.settings.shadowSize > 0); this.preview.t += dt; this.preview.animate(dt, false); this.preview.syncNode(); this.preview.yaw += dt * 0.35; }
      if (this.vetPatient) { const p = this.vetPatient; p.applyLOD(this.cam.pos, this.settings.shadowSize > 0); p.t += dt; p.animate(dt, false); if (p.kind === 'fish') { p.wave += dt * 3; } p.syncNode(); p.yaw = PS.angleLerp(p.yaw, Math.PI * 0.5 + Math.sin(this.time * 0.3) * 0.4, dt); }
      if (this.parade) this.parade.update(dt);
      this.interact.update(dt);
      // camera
      const o = this.orbit; if (o.auto && !this.settings.reducedMotion) o.yaw += dt * o.auto;
      if (this.followSel && this.selected && (this.mode === 'sandbox' || this.mode === 'story') && !this.preview) {
        const p = this.selected; const h = (p.rig.height || 0.3); const tgt = [p.pos[0], p.pos[1] + h * 0.45 + (p.alt || 0), p.pos[2]];
        o.target = V.lerp(o.target, tgt, Math.min(1, dt * 3));
      }
      const cp = Math.cos(o.pitch); this.cam.target = o.target.slice();
      this.cam.pos = [o.target[0] + Math.sin(o.yaw) * cp * o.dist, o.target[1] + Math.sin(o.pitch) * o.dist, o.target[2] + Math.cos(o.yaw) * cp * o.dist];
      if (this.mode !== 'vet' && this.mode !== 'parade' && this.cam.pos[1] < 0.04) this.cam.pos[1] = 0.04;
      if (this.mode === 'vet') { this.cam.pos[1] = clamp(this.cam.pos[1], 0.2, 3.6); this.cam.pos[0] = clamp(this.cam.pos[0], -5.5, 5.5); this.cam.pos[2] = clamp(this.cam.pos[2], -4.5, 4.8); }
      this.cam.near = Math.max(0.005, o.dist * 0.02); this.cam.far = this.mode === 'vet' ? 60 : 400;
      // render
      const s = this.settings;
      env.shadows = s.shadowSize > 0; env.shadowCenter = o.target; env.shadowRadius = this.mode === 'parade' ? Math.max(14, this.parade ? this.parade.W * 0.6 : 14) : clamp(o.dist * 1.4, 2.5, 18);
      env.grassCount = (this.mode === 'sandbox' || this.mode === 'story' || this.mode === 'menu') && this.garden ? s.grass : 0;
      if (this.garden) { env.grassNode = this.garden.grassNode; const t = o.target; const area = clamp(Math.sqrt(s.grass) * 0.09, 4, 16); env.grassArea = [t[0], t[2], area, area]; env.grassHole = [0, -7.0, 8.1, 2.3]; env.grassHole2 = [-5, -7.4, 1.1, 0.5]; env.grassH = 0.13; env.wind = [0.8, 0.25, 1]; }
      if (indoor) env.fogDensity = 0;
      this.extrasUpdate(dt, hours, env); this.applyWeather(env, dt);
      this.R.render(this.scene, this.cam, env);
      if (this.capture) { this.capture = false; try { const a = document.createElement('a'); a.href = this.canvas.toDataURL('image/png'); a.download = 'critter-haven-photo.png'; document.body.appendChild(a); a.click(); a.remove(); this.toast('📸 Photo saved'); } catch (e) { this.toast('Could not save photo here', 'warn'); } }
      this.ui && this.ui.updateFloats(dt);
    }
  }
  PS.Game = Game; PS.PRESETS = PRESETS; PS.TRICKS = TRICKS; PS.TRAINABLE = TRAINABLE;
})(window.PS);
