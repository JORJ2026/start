/* Gameplay extras: achievements, daily tasks, care XP, aging, favourites, messes, weather, fetch, play-dates, insurance & automation. */
(function (PS) {
  'use strict';
  const G = PS.G, Node = PS.Node, V = PS.V3, clamp = PS.clamp;
  const ACH = [
    { id: 'first_pet', name: 'New Best Friend', desc: 'Adopt your first pet', icon: '🏡', test: g => g.state.pets.length >= 1 },
    { id: 'zoo', name: 'Menagerie', desc: 'Own 5 pets', icon: '🦒', test: g => g.state.pets.length >= 5 },
    { id: 'variety', name: 'Biodiversity', desc: 'Own 4 different species', icon: '🌍', test: g => new Set(g.state.pets.map(d => d.species)).size >= 4 },
    { id: 'chef', name: 'Pet Chef', desc: 'Cook 5 recipes', icon: '👩‍🍳', stat: 'cook', n: 5 },
    { id: 'cuddler', name: 'Cuddle Monster', desc: 'Pet animals 50 times', icon: '🤗', stat: 'pet', n: 50 },
    { id: 'feeder', name: 'Well Fed', desc: 'Serve 25 meals', icon: '🍽️', stat: 'feed', n: 25 },
    { id: 'trainer', name: 'Trick Master', desc: 'Teach 3 tricks to one pet', icon: '🎓', test: g => g.state.pets.some(d => (d.tricks || []).length >= 3) },
    { id: 'bff', name: 'Inseparable', desc: 'Reach 100 bond with a pet', icon: '💞', test: g => g.state.pets.some(d => d.bond >= 99.5) },
    { id: 'doctor', name: 'Dr. Dolittle', desc: 'Solve 10 vet cases perfectly', icon: '🩺', test: g => g.state.vet.correct >= 10 },
    { id: 'intern', name: 'Vet Intern', desc: 'Complete your first vet case', icon: '🥼', test: g => g.state.vet.cases >= 1 },
    { id: 'parade1', name: 'Marching Band', desc: 'Clear a Pet Parade level', icon: '🎈', test: g => Object.keys(g.state.parade.best).some(k => g.state.parade.best[k] >= PS.PARADE_LEVELS[k].need) },
    { id: 'parade_all', name: 'Grand Marshal', desc: 'Clear every Pet Parade level', icon: '🏆', test: g => PS.PARADE_LEVELS.every((L, i) => (g.state.parade.best[i] || 0) >= L.need) },
    { id: 'story1', name: 'Storyteller', desc: 'Finish a story', icon: '📖', test: g => Object.values(g.state.story).some(s => s && s.done) },
    { id: 'story5', name: 'Saga Collector', desc: 'Finish 5 stories', icon: '📚', test: g => Object.values(g.state.story).filter(s => s && s.done).length >= 5 },
    { id: 'week', name: 'One Week Strong', desc: 'Reach day 7', icon: '📅', test: g => g.state.day >= 7 },
    { id: 'rich', name: 'Coin Hoarder', desc: 'Hold 2,000 coins', icon: '💰', test: g => g.state.coins >= 2000 },
    { id: 'clean', name: 'Pooper Scooper', desc: 'Clean up 10 messes', icon: '🧹', stat: 'scoop', n: 10 },
    { id: 'expert', name: 'Expert Keeper', desc: 'Own a 5-star difficulty pet', icon: '⭐', test: g => g.state.pets.some(d => (d.diff || 0) >= 5) },
    { id: 'healer', name: 'Get Well Soon', desc: 'Cure a sick pet', icon: '💊', stat: 'heal', n: 1 },
    { id: 'fetch10', name: 'Fetch Champion', desc: 'Throw 10 fetch balls', icon: '🎾', stat: 'fetch', n: 10 },
    { id: 'spa', name: 'Spa Day', desc: 'Give 5 full baths', icon: '🛁', stat: 'bath', n: 5 },
    { id: 'tricks5', name: 'Trick Star', desc: 'Teach 5 tricks in total', icon: '🌟', test: g => g.state.pets.reduce((s, d) => s + (d.tricks || []).length, 0) >= 5 },
    { id: 'primate', name: 'Primate Keeper', desc: 'Care for a primate', icon: '🐒', test: g => g.state.pets.some(d => d.species === 'primate') },
    { id: 'farm3', name: 'Old MacDonald', desc: 'Own 3 farm animals', icon: '🚜', test: g => g.state.pets.filter(d => d.species === 'farm').length >= 3 },
    { id: 'night', name: 'Night Owl', desc: 'Care for a nocturnal pet at night', icon: '🦉', stat: 'nightcare', n: 1 }
  ];
  const DAILY_POOL = [['feed', 3, 'Serve 3 meals'], ['pet', 6, 'Pet your animals 6 times'], ['play', 2, 'Play twice'], ['clean', 2, 'Groom/clean twice'], ['train', 2, 'Train twice'], ['cook', 1, 'Cook a recipe'], ['special', 2, 'Meet special needs twice'], ['scoop', 1, 'Clean up a mess'], ['drink', 2, 'Pets drink water twice'], ['treat', 2, 'Give 2 treats']];

  Object.assign(PS.Game.prototype, {
    initExtras() {
      const st = this.state; st.ach = st.ach || {}; st.stats = st.stats || {}; st.journal = st.journal || [];
      if (!st.weather) st.weather = { kind: 'clear', until: 6 };
      this.on('*', (ev, pet, data) => this.extrasEvent(ev, pet, data));
      this.messes = []; this.rainNode = null; this.ring = null; this.ball = null;
      this.ensureDaily(); this.checkAch(true);
    },
    log(txt, pet) { const j = this.state.journal; j.unshift({ d: this.state.day, h: Math.floor(this.state.hour), txt, pet: pet ? pet.def.name : '' }); if (j.length > 40) j.length = 40; },
    extrasEvent(ev, pet) {
      const st = this.state; st.stats[ev] = (st.stats[ev] || 0) + 1;
      if (pet && pet.def && ['feed', 'pet', 'play', 'clean', 'train', 'special', 'treat', 'drink'].includes(ev)) {
        const d = pet.def; const before = this.petLevel(d); d.careXp = (d.careXp || 0) + 1;
        if (this.petLevel(d) > before) { this.toast(`⬆️ ${d.name} reached care level ${this.petLevel(d)}!`, 'good'); this.addCoins(5 * this.petLevel(d), 'Level up'); this.log(`reached level ${this.petLevel(d)}`, pet); }
        if (PS.SP[d.species].nocturnal && this.isNight()) st.stats.nightcare = (st.stats.nightcare || 0) + 1;
      }
      if (ev === 'heal' && pet) this.log('recovered from illness', pet);
      const dl = st.daily; if (dl && dl.day === st.day) for (const t of dl.tasks) if (t.type === ev && !t.done) { t.prog++; if (t.prog >= t.n) { t.done = true; this.addCoins(25, 'Daily task: ' + t.label); } }
      this.checkAch();
      this.ui && this.ui.refreshDaily && this.ui.refreshDaily();
    },
    petLevel(d) { return Math.floor(Math.sqrt((d.careXp || 0) / 4)) + 1; },
    checkAch(silent) {
      const st = this.state;
      for (const a of ACH) {
        if (st.ach[a.id]) continue;
        const ok = a.test ? a.test(this) : (st.stats[a.stat] || 0) >= a.n;
        if (ok) { st.ach[a.id] = Date.now(); if (!silent) { this.toast(`🏅 Achievement: ${a.icon} ${a.name}`, 'good'); this.addCoins(30, ''); } }
      }
    },
    ensureDaily() {
      const st = this.state; if (st.daily && st.daily.day === st.day) return;
      const pool = DAILY_POOL.slice().sort(() => Math.random() - 0.5).slice(0, 3);
      st.daily = { day: st.day, tasks: pool.map(([type, n, label]) => ({ type, n, label, prog: 0, done: false })) };
    },
    onNewDay() {
      const st = this.state; this.ensureDaily();
      // care bonus from average mood
      if (this.pets.length) { const m = this.pets.reduce((s, p) => s + p.mood(), 0) / this.pets.length; const bonus = Math.round(m / 4); if (bonus > 5) this.addCoins(bonus, 'Happy-pets bonus'); }
      // aging
      for (const d of st.pets) if ((d.age ?? 1) < 1) { const old = d.age; d.age = Math.min(1, d.age + 0.12); if ((old < 0.6) !== (d.age < 0.6) || d.age === 1 && old < 1) { this.toast(`🎂 ${d.name} is growing up!`, 'good'); this.log('grew bigger', { def: d }); const p = this.pets.find(p => p.def.id === d.id); if (p) { p.spec = PS.makeSpec(d); const par = p.node.parent; par.remove(p.node); p.build(this.R, this.quality()); par.add(p.node); } } }
      this.checkAch();
    },
    // favourite food
    favFor(d) {
      if (d.fav === undefined) { const foods = PS.ITEMS.filter(i => (i.cat === 'food' || i.cat === 'treat') && i.for.includes(d.species)); d.fav = foods.length ? foods[(Math.random() * foods.length) | 0].id : null; }
      return d.fav;
    },
    onEat(pet, itemId) {
      const d = pet.def;
      if (d.needs.hunger > 92) { d.health = clamp(d.health - 3, 0, 100); if (!this._overfedWarned) { this.toast(`${d.name} was already full — overfeeding leads to obesity.`, 'warn'); this._overfedWarned = true; setTimeout(() => this._overfedWarned = false, 30000); } }
      { const AT = PS.Attr; let m = 0.85 + AT.v(pet, 'appetite') * 0.3; const fav = itemId && (itemId === this.favFor(d) || itemId.startsWith('meal_') || AT.likes(d, itemId, 'food'));
        if (itemId && !fav) { const pk = AT.v(pet, 'pickiness'); m *= 1 - pk * 0.3; if (pk > 0.75 && Math.random() < 0.25) this.toast(`${d.name} sniffs the food and eats only a little.`); } else if (fav && AT.v(pet, 'pickiness') > 0.5) m *= 1.2; this._eatMult = m; }
      if (itemId && (itemId === this.favFor(d) || itemId.startsWith('meal_'))) { this.applyEffect(pet, { fun: 10, bond: 2 }); this.float(pet, '😍'); }
      if (pet.kind !== 'fish' && Math.random() < 0.15 + (1 - PS.Attr.v(pet, 'neatness')) * 0.5) setTimeout(() => this.spawnMess(pet), 6000 + Math.random() * 6000);
    },
    // messes
    spawnMess(pet) {
      if (!this.garden || (this.mode !== 'sandbox' && this.mode !== 'story') || !pet.node) return;
      if (this.messes.length > 8) return;
      const s = Math.max(0.02, Math.min(0.12, (pet.spec.L || 0.3) * 0.12));
      const B = this.garden.B; const n = B.node(null, 'mess', () => G.merge([G.ellipsoid([0, 0, 0], 1, 0.55, 1, 12, 6), G.ellipsoid([0.1, 0.5, 0], 0.7, 0.45, 0.7, 12, 6), G.ellipsoid([0, 0.9, 0], 0.4, 0.35, 0.4, 10, 5)]), B.mat('#5a3a1e', 0.35));
      n.pos = [pet.pos[0] - Math.sin(pet.yaw) * (pet.spec.L || 0.3) * 0.6, 0.0, pet.pos[2] - Math.cos(pet.yaw) * (pet.spec.L || 0.3) * 0.6]; n.scl = [s, s, s];
      this.scene.add(n); this.messes.push(n);
    },
    scoopAt(p) {
      for (let i = 0; i < this.messes.length; i++) { const m = this.messes[i]; if (Math.hypot(m.pos[0] - p[0], m.pos[2] - p[2]) < Math.max(0.25, m.scl[0] * 3)) { this.messes.splice(i, 1); if (this.interact && !this.settings.quickActions) this.interact.start(PS.Sessions.scoop(this.interact, m)); else this.scene.remove(m); this.emit('scoop'); this.addCoins(2, 'Tidy yard'); return true; } }
      return false;
    },
    scoopAll() { let n = 0; while (this.messes.length) { const m = this.messes.pop(); this.scene.remove(m); n++; this.emit('scoop'); } if (n) { this.addCoins(n * 2, 'Tidy yard'); this.toast(`🧹 Cleaned ${n} mess${n > 1 ? 'es' : ''}`); } else this.toast('The yard is already spotless ✨'); },
    // weather
    updateWeather(hours) {
      const w = this.state.weather; w.until -= hours;
      if (w.until <= 0) { const r = Math.random(); const prev = w.kind; w.kind = r < 0.55 ? 'clear' : r < 0.8 ? 'cloudy' : 'rain'; w.until = 3 + Math.random() * 8; if (w.kind !== prev && w.kind === 'rain') this.toast('🌧️ It started raining — pets outside get wet!'); }
    },
    applyWeather(env, dt) {
      const k = this.mode === 'sandbox' || this.mode === 'story' ? this.state.weather.kind : 'clear';
      this._rainAmt = PS.lerp(this._rainAmt || 0, k === 'rain' ? 1 : 0, Math.min(1, dt * 0.5));
      this._cloudAmt = PS.lerp(this._cloudAmt || 0, k === 'clear' ? 0 : 1, Math.min(1, dt * 0.5));
      const c = this._cloudAmt * 0.55 + this._rainAmt * 0.25;
      if (c > 0.01) { env.sunCol = V.scale(env.sunCol, 1 - c * 0.75); env.skyTop = V.lerp(env.skyTop, V.scale([0.45, 0.48, 0.52], env.day + 0.05), c); env.horizon = V.lerp(env.horizon, V.scale([0.55, 0.57, 0.6], env.day + 0.05), c); env.fogCol = env.horizon.slice(); env.fogDensity *= 1 + this._rainAmt * 2.5; env.skyCol = V.lerp(env.skyCol, V.scale([0.45, 0.47, 0.5], env.day), c); }
      // rain streaks follow camera
      if (this._rainAmt > 0.05 && this.garden) {
        if (!this.rainNode) { const g = { pos: [], normal: [], uv: [], index: [] }; const r = PS.rng(5); for (let i = 0; i < 700; i++) G.mergeInto(g, G.transform(G.box(0.01, 0.4, 0.01), [(r() - 0.5) * 16, r() * 10, (r() - 0.5) * 16])); this.rainMesh = this.R.createMesh(g); this.rainMesh.noCull = true;
          this.rainNode = new Node('rain'); for (let j = 0; j < 2; j++) { const n = new Node('rainL', this.rainMesh, { type: 'std', color: [0.75, 0.8, 0.9], rough: 0.2, alpha: 0.5, emissive: [0.15, 0.16, 0.2] }); n.castShadow = false; n.pos = [0, j * 10, 0]; this.rainNode.add(n); } }
        if (!this.rainNode.parent) this.scene.add(this.rainNode);
        const t = this.cam.target; const fall = (this.time * 9) % 10; this.rainNode.pos = [t[0], -fall + t[1] - 3, t[2]];
        for (const n of this.rainNode.children) n.mat.alpha = 0.5 * this._rainAmt;
      } else if (this.rainNode && this.rainNode.parent) this.scene.remove(this.rainNode);
      for (const p of this.pets) if (p.rig && p.rig.mat.anim && p.kind !== 'fish') { const under = Math.hypot(p.pos[0], p.pos[2] + 7.5) < 3 && p.pos[2] < -5.5; p.wetness = clamp((p.wetness || 0) + (this._rainAmt > 0.5 && !under ? dt * 0.2 : -dt * 0.02), 0, 1); p.rig.mat.anim.wet = Math.max(p.kind === 'snake' ? 0.55 : 0, p.wetness * 0.8); }
    },
    // selection ring + name tag
    updateRing() {
      if (!this.garden) return;
      if (!this.ring) { this.ringMesh = this.R.createMesh(G.annulus(0.86, 1, 48)); this.ring = new Node('ring', this.ringMesh, { type: 'std', color: [1, 0.6, 0.2], rough: 0.5, emissive: [0.9, 0.45, 0.1], alpha: 0.85, doubleSided: true }); this.ring.castShadow = false; }
      const p = this.selected; const show = p && (this.mode === 'sandbox' || this.mode === 'story') && p.kind !== 'fish' && !this.preview && this.state.ui_ring !== false;
      if (show) { if (!this.ring.parent) this.scene.add(this.ring); const r = Math.max(0.06, (p.spec.L || 0.2) * 0.7); this.ring.pos = [p.pos[0], 0.002 + (p.alt || 0) * 0, p.pos[2]]; this.ring.scl = [r, 1, r]; this.ring.rot[1] += 0.01; }
      else if (this.ring.parent) this.scene.remove(this.ring);
    },
    // fetch
    throwBall(p) {
      const g = this.garden.toy; const ang = p.yaw + (Math.random() - 0.5) * 1.6, d = 2 + Math.random() * 3;
      const to = [clamp(p.pos[0] + Math.sin(ang) * d, -12, 12), 0.035, clamp(p.pos[2] + Math.cos(ang) * d, -5.5, 12)];
      const from = p.headWorld(); this.ball = { from, to, t: 0, dur: 0.9, pet: p, phase: 'fly', home: p.pos.slice() };
      g.visible = true;
    },
    updateBall(dt) {
      const b = this.ball; if (!b || !this.garden) return; const g = this.garden.toy;
      if (b.phase === 'fly') { b.t += dt / b.dur; const t = Math.min(1, b.t); const bounce = Math.abs(Math.sin(t * Math.PI * 2.2)) * (1 - t) * 1.2;
        g.pos = [PS.lerp(b.from[0], b.to[0], t), PS.lerp(b.from[1], b.to[1], t) + bounce, PS.lerp(b.from[2], b.to[2], t)];
        if (t >= 1) { b.phase = 'chase'; b.pet.goTo([b.to[0], 0, b.to[2]], null, 2.4); b.pet.after = null; } }
      else if (b.phase === 'chase') { if (b.pet.state !== 'goto') { const dd = Math.hypot(b.pet.pos[0] - g.pos[0], b.pet.pos[2] - g.pos[2]); if (dd < 0.6 && b.pet.def.species === 'dog') { b.phase = 'carry'; b.pet.goTo(b.home, null, 1.8); } else { b.pet.setState('playbow', 1.5); this.ball = null; } } }
      else if (b.phase === 'carry') { const h = b.pet.headWorld(); const f = b.pet.yaw; g.pos = [h[0] + Math.sin(f) * (b.pet.spec.snoutLen || 0.05) * 1.6, h[1] - (b.pet.spec.headR || 0.05) * 0.6, h[2] + Math.cos(f) * (b.pet.spec.snoutLen || 0.05) * 1.6];
        if (b.pet.state !== 'goto') { g.pos = [g.pos[0], 0.035, g.pos[2]]; b.pet.setState('sit', 2); b.pet.lookAt = this.cam.pos.slice(); this.float(b.pet, '🎾❗'); this.applyEffect(b.pet, { fun: 10, bond: 2 }); this.ball = null; } }
    },
    // play-dates between pets
    playDates(dt) {
      this._pdT = (this._pdT || 0) + dt; if (this._pdT < 4) return; this._pdT = 0;
      const ps = this.pets.filter(p => p.kind === 'quad' && p.def.needs.fun > 55 && p.def.needs.energy > 40 && (p.state === 'idle' || p.state === 'sit'));
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const a = ps[i], b = ps[j];
        if (V.dist(a.pos, b.pos) < 4 && Math.random() < 0.3) { a.goTo(b.pos, 'playbow', 2); b.setState('playbow', 2.5); this.float(a, '🐾'); this.float(b, '🐾'); this.applyEffect(a, { fun: 12, social: 10 }); this.applyEffect(b, { fun: 12, social: 10 }); this.emit('playdate', a); return; } }
    },
    notifyCritical() {
      for (const p of this.pets) { const d = p.def; d._warned = d._warned || {};
        for (const k of PS.NEEDS) { const v = d.needs[k]; if (v < 15 && !d._warned[k]) { d._warned[k] = 1; this.toast(`⚠️ ${d.name}'s ${k === 'special' ? PS.SP[d.species].special.label.toLowerCase() : k} is critically low!`, 'warn'); } else if (v > 40) d._warned[k] = 0; } }
    },
    automation(hours) {
      const st = this.state; const inv = st.inventory;
      if (inv.auto_water && st.bowls && st.bowls.water < 0.6) { st.bowls.water = 1; this.updateBowls(); }
      if (inv.auto_feed && st.bowls && st.bowls.foodServ <= 0) { const p = this.pets.find(p => p.kind !== 'fish' && p.def.needs.hunger < 40); if (p) { const f = this.itemsFor(p, ['food'])[0]; if (f && this.useItem(f.id)) { st.bowls.food = f.id; st.bowls.foodServ = 2; this.updateBowls(); this.toast('🤖 Auto-feeder dispensed ' + f.name); } } }
      if (st.bowls && !inv.auto_water) st.bowls.water = Math.max(0, st.bowls.water - hours * 0.025);
    },
    extrasUpdate(dt, hours, env) {
      if (this.mode !== 'sandbox' && this.mode !== 'story') { if (this.ring && this.ring.parent) this.scene.remove(this.ring); return; }
      if (hours > 0) { this.updateWeather(hours); this.automation(hours); }
      this.updateRing(); this.updateBall(dt); this.playDates(dt);
      this._critT = (this._critT || 0) + dt; if (this._critT > 2) { this._critT = 0; this.notifyCritical(); }
      if (this.messes.length && hours > 0) for (const p of this.pets) p.def.needs.hygiene = clamp(p.def.needs.hygiene - hours * 0.4 * this.messes.length, 0, 100);
    }
  });
  PS.ACHIEVEMENTS = ACH;
  // extra store items
  const ALL = PS.SPECIES.map(s => s.id);
  PS.ITEMS.push(
    { id: 'auto_water', name: 'Automatic Water Fountain', cat: 'habitat', price: 45, icon: '⛲', for: ALL, effect: {}, desc: 'Keeps the water bowl topped up.' },
    { id: 'auto_feed', name: 'Smart Auto-Feeder', cat: 'habitat', price: 70, icon: '🤖', for: ALL, effect: {}, desc: 'Dispenses food from your inventory when the bowl is empty.' },
    { id: 'insurance', name: 'Pet Insurance Policy', cat: 'med', price: 90, icon: '📋', for: ALL, effect: {}, desc: 'Halves all vet fees. Lasts forever.' }
  );
})(window.PS);
