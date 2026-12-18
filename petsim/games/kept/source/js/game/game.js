/* KEPT — game manager: modes, saves, time, inventory, money, pets, kitchen, store. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const G = (K.game = { mode: null, running: false, paused: false, pets: [], world: null, state: null, t: 0 });

  const START = { story: 600, sandbox: Infinity, vet: 0 };
  const saveKey = mode => 'kept_save_' + mode + '_v1';

  G.hasSave = mode => !!U.store.get(saveKey(mode), null);
  G.lastMode = () => U.store.get('kept_last', null);

  G.blankState = function (mode) {
    return { v: 1, mode, money: START[mode], time: 22 * 60, day: 1, inv: {}, pets: [], lights: {}, nightlights: {}, salt: 0, candleUntil: 0,
      story: null, flags: { decay: 1, noDeath: mode === 'sandbox' ? false : false, illness: true, timeScale: 1 }, battery: 100, player: null, vet: null, tv: false, stats: { fed: 0, cooked: 0, bought: 0, events: 0 } };
  };

  /* ---------- lifecycle ---------- */
  G.newGame = function (mode, opts) {
    opts = opts || {};
    G.state = G.blankState(mode);
    if (mode === 'story' || mode === 'sandbox') {
      const starter = mode === 'sandbox' ? { brush: 1, kibble_cat: 12, kibble_dog: 14, battery: 3, candle: 3 } : { battery: 2, candle: 1 };
      Object.keys(starter).forEach(k => { G.state.inv[k] = starter[k]; });
    }
    if (opts.breed) {
      const sp = D().breedById[opts.breed].species;
      G.state.pets.push(K.Pet.newRecord(opts.breed, opts.name, [5.5, 3.5]));
      D().items.filter(i => i.cat === 'food' && D().itemFor(i, sp)).slice(0, 1).forEach(i => { G.state.inv[i.id] = (G.state.inv[i.id] || 0) + i.uses; });
      const cl = { cat: 'litter', fish: 'water_cond', snake: 'substrate', mouse: 'bedding', rat: 'bedding', hamster: 'bedding', chinchilla: 'dust_bath' }[sp];
      if (cl) G.state.inv[cl] = (G.state.inv[cl] || 0) + 4;
    }
    if (mode === 'story') { G.state.story = { sid: opts.story, ch: 0, prog: [], journal: [], petUid: G.state.pets[0] && G.state.pets[0].uid, done: false }; }
    G.start(mode);
    if (mode === 'story') K.story.begin();
    if (mode === 'vet') K.vet.startShift();
    G.save();
  };
  G.load = function (mode) {
    const s = U.store.get(saveKey(mode), null);
    if (!s) return false;
    if (s.money === null) s.money = START[mode];
    G.state = Object.assign(G.blankState(mode), s);
    G.start(mode);
    if (mode === 'story') K.story.resume();
    if (mode === 'vet') K.vet.resume();
    K.ui.toast('Loaded. Day ' + G.state.day + ', ' + U.fmtClock(G.state.time) + '.');
    return true;
  };
  G.save = function (silent) {
    if (!G.state || !G.mode) return;
    G.pets.forEach(p => p.sync());
    const P = K.player;
    G.state.player = { x: P.pos.x, z: P.pos.z, yaw: P.yaw };
    G.state.battery = P.battery;
    G.state.lights = Object.assign({}, G.world.lightOn);
    G.state.tv = G.world.tvOn;
    const copy = Object.assign({}, G.state, { money: G.state.money === Infinity ? null : G.state.money });
    const ok = U.store.set(saveKey(G.mode), copy);
    U.store.set('kept_last', G.mode);
    if (!silent) K.ui.toast(ok ? 'Saved.' : 'Could not save (browser storage blocked).');
  };
  G.deleteSave = mode => U.store.del(saveKey(mode));

  G.start = function (mode) {
    G.stop();
    G.mode = mode;
    G.world = new K.World(mode === 'vet' ? 'clinic' : 'house');
    K.player.noLock = mode === 'vet' || ('ontouchstart' in window);
    const st = G.state;
    Object.keys(st.lights || {}).forEach(k => { if (G.world.lightOn[k] !== undefined) G.world.lightOn[k] = st.lights[k]; });
    if (mode !== 'vet') { G.pets = st.pets.map(r => new K.Pet(r, G.world)); if (st.tv) G.world.setTV(true); }
    const ps = st.player && mode !== 'vet' ? st.player : G.world.playerStart;
    K.player.place(ps.x, ps.z, ps.yaw, G.world.scene);
    K.player.battery = st.battery != null ? st.battery : 100;
    K.player.enabled = true;
    G.running = true; G.paused = false;
    G.autosave = 60;
    G.world.setTime(st.time);
    K.horror.reset();
    K.audio.init(); K.audio.startAmbience(mode === 'vet' ? 'clinic' : 'house');
    K.ui.showHUD(true);
    K.player.showTouch(true);
    K.emit('game:start', mode);
  };
  G.stop = function () {
    if (!G.world) return;
    G.pets.forEach(p => p.dispose()); G.pets = [];
    if (K.vet.patient) K.vet.clearPatient();
    G.world.dispose(); G.world = null;
    G.running = false; G.mode = null;
    K.audio.stopAmbience(); K.audio.staticOn(false);
    K.player.enabled = false;
  };
  G.quitToMenu = function () { if (G.mode) G.save(true); G.stop(); K.ui.showHUD(false); K.player.showTouch(false); K.main.toMenu(); };

  /* ---------- time ---------- */
  G.hour = () => ((G.state.time % 1440) + 1440) % 1440 / 60;
  G.nightF = () => (G.world ? G.world.night || 0 : 0);
  G.advance = function (mins) {
    const before = G.state.time;
    G.state.time += mins;
    const dayB = Math.floor((before - 360) / 1440), dayA = Math.floor((G.state.time - 360) / 1440);
    if (dayA > dayB) G.newDay();
  };
  G.newDay = function () {
    G.state.day++;
    if (G.mode === 'story') { G.state.money += 60; K.ui.toast('Day ' + G.state.day + '. The trust deposits $60.', 'good'); const live = G.pets.filter(p => !p.rec.dead); if (live.length && live.every(p => p.avgNeeds() > 50)) { G.state.money += 25; K.ui.toast('Good keeper bonus: +$25. Every animal is cared for.', 'good'); } }
    G.pets.forEach(p => { if (!p.rec.dead) p.rec.stats.bond = U.clamp(p.rec.stats.bond + 1, 0, 100); });
  };

  /* ---------- inventory & money ---------- */
  G.has = (id, n) => (G.state.inv[id] || 0) >= (n || 1);
  G.count = id => G.state.inv[id] || 0;
  G.add = (id, n) => { G.state.inv[id] = (G.state.inv[id] || 0) + n; };
  G.use = (id, n) => { const it = D().itemById[id]; if (it && it.uses === 0) return true; if (!G.has(id, n)) return false; G.state.inv[id] -= (n || 1); if (G.state.inv[id] <= 0) delete G.state.inv[id]; return true; };
  G.ownedFor = (cat, sid) => Object.keys(G.state.inv).map(id => D().itemById[id]).filter(it => it && it.cat === cat && D().itemFor(it, sid) && G.has(it.id));
  G.canAfford = n => G.state.money === Infinity || G.state.money >= n;
  G.spend = n => { if (!G.canAfford(n)) return false; if (G.state.money !== Infinity) G.state.money -= n; return true; };
  G.earn = n => { if (G.state.money !== Infinity) G.state.money += n; };

  G.buy = function (id, qty) {
    qty = qty || 1;
    const it = D().itemById[id]; if (!it) return false;
    if (it.uses === 0 && G.has(id)) { K.ui.toast('You already own that.'); return false; }
    const deal = K.extras.deal();
    const cost = Math.round(it.price * (deal && deal.id === id ? 1 - deal.off : 1)) * qty;
    if (!G.spend(cost)) { K.audio.error(); K.ui.toast('Not enough money.'); return false; }
    G.add(id, (it.uses || 1) * qty);
    K.audio.coin();
    G.state.stats.bought++;
    K.emit('buy', it);
    return true;
  };
  G.maxPets = () => K.gfx.s.maxPets || 8;
  G.adopt = function (breedId, name, free) {
    const b = D().breedById[breedId];
    if (G.pets.length >= G.maxPets()) { K.ui.toast('Your house is full (' + G.maxPets() + ' pets at this graphics level).'); return null; }
    if (!free && !G.spend(b.price)) { K.audio.error(); K.ui.toast('Not enough money.'); return null; }
    const sp = D().speciesById[b.species];
    const pos = sp.habitat === 'free' ? [1.5, 8.2] : [5, 11];
    const rec = K.Pet.newRecord(breedId, name || b.name.split(' ')[0], pos);
    G.state.pets.push(rec);
    const pet = new K.Pet(rec, G.world);
    G.pets.push(pet);
    if (sp.habitat === 'free') { K.audio.knock(2); K.ui.toast('A knock. ' + rec.name + ' the ' + b.name + ' was left at the front door.'); }
    else K.ui.toast(rec.name + ' the ' + b.name + ' is settling into the ' + G.world.habitat[sp.habitat].name.toLowerCase() + '.');
    K.emit('adopt', pet);
    G.save(true);
    return pet;
  };
  G.removePet = function (pet) {
    G.pets = G.pets.filter(p => p !== pet);
    G.state.pets = G.state.pets.filter(r => r !== pet.rec);
    pet.dispose();
  };
  G.petsIn = h => G.pets.filter(p => p.habitat === h);
  G.storyPet = () => G.state.story ? G.pets.find(p => p.rec.uid === G.state.story.petUid) : null;

  /* ---------- kitchen ---------- */
  G.missing = function (recipe) { const out = {}; Object.keys(recipe.ing).forEach(k => { const need = recipe.ing[k] - G.count(k); if (need > 0) out[k] = need; }); return out; };
  G.cook = function (rid) {
    const r = D().recipeById[rid]; if (!r) return false;
    const miss = G.missing(r);
    if (Object.keys(miss).length) { K.audio.error(); K.ui.toast('Missing ingredients.'); return false; }
    Object.keys(r.ing).forEach(k => G.use(k, r.ing[k]));
    G.add('meal_' + r.id, r.servings);
    K.audio.cook();
    G.advance(20);
    G.state.stats.cooked++;
    K.ui.toast('Cooked ' + r.name + ' (' + r.servings + ' servings). It smells wonderful. The house goes quiet to listen.', 'good');
    K.emit('cook', r);
    return true;
  };
  G.buyMissing = function (rid) {
    const r = D().recipeById[rid]; const miss = G.missing(r);
    let cost = 0; Object.keys(miss).forEach(k => { cost += D().itemById[k].price * miss[k]; });
    if (!G.spend(cost)) { K.audio.error(); K.ui.toast('Not enough money ($' + cost + ').'); return false; }
    Object.keys(miss).forEach(k => G.add(k, miss[k]));
    K.audio.coin(); K.ui.toast('Bought ingredients for $' + cost + '.');
    return true;
  };

  /* ---------- house interactions ---------- */
  G.fillBowls = function (kind) {
    const free = G.pets.filter(p => p.habitat === 'free' && !p.rec.dead);
    if (!free.length) { K.ui.toast('No free-roaming pets to feed here.'); return; }
    let n = 0;
    free.forEach(p => {
      if (kind === 'water') { p.act('water'); n++; return; }
      const foods = G.ownedFor('food', p.sp.id).concat(G.ownedFor('meal', p.sp.id));
      if (foods.length) { p.act('feed', foods[0].id); n++; p.goto(G.world.bowlPos.x, G.world.bowlPos.z - 0.3); }
      else K.ui.toast('No suitable food for ' + p.rec.name + '.', 'warn');
    });
    if (G.world.bowls) G.world.bowls[kind === 'water' ? 'water' : 'food'] = 1;
    K.audio.click();
  };
  G.cleanLitter = function () {
    const ps = G.pets.filter(p => ['cat', 'weasel', 'raccoon', 'possum'].indexOf(p.sp.id) >= 0 && !p.rec.dead);
    if (!ps.length) { K.ui.toast('The litter box is empty. It still smells of something.'); return; }
    if (!G.has('litter')) { K.ui.toast('You need Clumping Litter.'); return; }
    ps.forEach(p => p.act('clean'));
  };
  G.sleep = function () {
    const h = G.hour();
    if (h > 7 && h < 19) { K.ui.fade(() => { G.simulate(120); G.advance(120); G.world.setTime(G.state.time); K.ui.toast('You nap for two hours. You dream of nothing, which is a mercy.'); }); return; }
    K.ui.fade(() => {
      let until = Math.ceil((G.state.time - 420) / 1440) * 1440 + 420;
      if (until <= G.state.time) until += 1440;
      const mins = until - G.state.time;
      G.simulate(mins);
      G.advance(mins);
      G.world.setTime(G.state.time);
      const dread = K.horror.dread;
      const dreams = ['You dream of the house from outside. Every window has someone in it.', 'You dream your pet is speaking. It is using your voice.', 'You wake once at 3:17. Something is breathing at the foot of the bed. Then you are asleep again.', 'You sleep without dreams. The pets do not.', 'In the dream, the hallway is longer. It is always longer.'];
      K.ui.whisper(dread > 50 || Math.random() < 0.5 ? dreams[Math.floor(Math.random() * dreams.length)] : 'You sleep. Morning comes grey and thin.');
      K.horror.dread *= 0.3;
      K.emit('sleep');
      G.save(true);
    });
  };
  G.simulate = function (mins) {
    const ctx = G.tickCtx();
    for (let m = 0; m < mins; m += 30) G.pets.forEach(p => p.tick(Math.min(30, mins - m), ctx));
  };
  G.frontDoor = function () {
    K.audio.creak(0.1);
    const h = G.hour();
    if (h > 21 || h < 5) { K.ui.toast('You open the door. Wet footprints lead up to the porch, and stop.'); K.horror.bump(10); }
    else K.ui.toast('Empty porch. The trees lean in. You close the door.');
    K.emit('frontdoor');
  };
  G.useSupply = function (id) {
    const P = K.player, W = G.world;
    if (!G.has(id)) return;
    if (id === 'battery') { G.use(id); P.battery = 100; K.ui.toast('Fresh batteries. The beam is bright again.'); }
    if (id === 'candle') {
      G.use(id); G.state.candleUntil = G.state.time + 360;
      const dir = new THREE.Vector3(-Math.sin(P.yaw), 0, -Math.cos(P.yaw));
      W.candle.position.set(P.pos.x + dir.x * 0.6, 0.07, P.pos.z + dir.z * 0.6); W.candle.visible = true;
      W.candleLight.position.set(W.candle.position.x, 0.35, W.candle.position.z);
      K.ui.toast('You light a candle. The dark draws back a little.'); K.extras.unlock('candle');
    }
    if (id === 'salt') { G.use(id); G.state.salt = Math.min(5, (G.state.salt || 0) + 1); K.ui.toast('You pour a line of salt across the doorway. You feel foolish. You feel safer.'); }
    if (id === 'nightlight') { const room = W.roomAt(P.pos.x, P.pos.z); if (!room) return; G.use(id); G.state.nightlights[room] = true; K.ui.toast('Night light plugged in: ' + W.rooms[room].name + '.'); }
    K.audio.click();
  };

  /* ---------- per-frame ---------- */
  G.tickCtx = function () {
    const f = G.state.flags;
    return { decay: f.decay, noDeath: f.noDeath, illness: f.illness };
  };
  G.update = function (dt, t) {
    if (!G.running || G.paused || !G.world) return;
    const st = G.state, W = G.world, P = K.player;
    const scale = G.mode === 'vet' ? 0.5 : (st.flags.timeScale != null ? st.flags.timeScale : 1);
    const gm = dt * scale; // 1 real second = 1 game minute
    G.advance(gm);
    W.setTime(st.time);
    P.update(dt, W);
    W.update(dt, t);
    // candle
    const candleOn = st.candleUntil > st.time;
    W.candle.visible = candleOn; W.candleLight.intensity = candleOn ? 0.9 + Math.sin(t * 13) * 0.08 + Math.random() * 0.06 : 0;
    const headPos = G._hp || (G._hp = new THREE.Vector3()); headPos.set(P.pos.x, P.eye || P.height, P.pos.z);
    const playerRoom = W.roomAt(P.pos.x, P.pos.z);
    const light = W.lightLevelAt(P.pos.x, P.pos.z) + (P.flashOn ? 0.5 : 0) + (candleOn && P.pos.distanceTo(W.candle.position) < 4 ? 0.6 : 0) + (st.nightlights[playerRoom] ? 0.25 : 0);
    const ctx = Object.assign(G.tickCtx(), { night: G.nightF(), player: { pos: P.pos, headPos }, camera: P.camera, flashOn: P.flashOn, horror: K.gfx.s.horror, dread: K.horror.dread, light, figurePos: K.horror.figureOn ? W.figure.position : null, pets: G.pets });
    G.pets.forEach(p => {
      p.tick(gm, ctx);
      ctx.playerDist = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z);
      ctx.playerNear = ctx.playerDist < 2;
      p.update(dt, t, ctx);
    });
    K.horror.update(dt, t, { night: ctx.night, light, room: playerRoom, candle: candleOn });
    K.extras.tick(dt);
    if (G.mode === 'story') K.story.update(dt);
    if (G.mode === 'vet') K.vet.update(dt, t);
    G.autosave -= dt;
    if (G.autosave < 0) { G.autosave = 60; G.save(true); }
  };
})(window.K);
