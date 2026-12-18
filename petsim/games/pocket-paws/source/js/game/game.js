// Game state, economy, simulation tick and pet-care actions.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const G = PS.game = { pets: [], state: null, selectedId: null };
  const SAVE = m => 'pocketpaws_v1_' + m;
  const DURABLE = ['toy', 'wear', 'decor'];
  const DURABLE_IDS = ['brush', 'hoof_kit', 'nail_kit'];

  function freshState(mode) {
    return {
      mode, coins: mode === 'sandbox' ? 999999 : mode === 'story' ? 300 : 150, inventory: {}, pets: [], decor: [], day: 1, time: 9,
      story: { species: null, chapter: 0, counters: {}, done: [] },
      vet: { treated: 0, score: 0, streak: 0, best: 0, level: 1 },
      sandbox: { freeze: false }, created: Date.now(), hours: 0,
      stats: {}, ach: {}, daily: null, login: { last: 0, streak: 0 }, cases: [], showDay: 0, treasure: null, shells: [], fruitDay: {}
    };
  }

  G.hasSave = m => !!U.store.get(SAVE(m), null);
  G.start = function (mode, fresh) {
    G.clearPets();
    const saved = fresh ? null : U.store.get(SAVE(mode), null);
    G.state = Object.assign(freshState(mode), saved || {});
    G.state.mode = mode;
    G.state.pets.forEach(d => PS.migratePet(d));
    PS.world.timeOfDay = G.state.time || 9;
    if (mode === 'vet') { PS.world.setScene('clinic'); }
    else {
      PS.world.setScene('island');
      if (!saved) { // starter kit
        if (mode === 'sandbox') { ['kibble_dog', 'kibble_cat', 'seed_mix', 'flakes', 'omnivore_chow', 'timothy_hay', 'frozen_mouse', 'ferret_kibble', 'deer_pellets', 'nut_mix', 'rodent_blocks', 'chin_pellets'].forEach(id => G.state.inventory[id] = 20); }
      }
      G.state.pets.forEach(d => G.addPet(d, false));
      G.select(G.state.pets[0] && G.state.pets[0].id);
    }
    PS.world.rebuildDecor();
    G.save();
    PS.bus.emit('game:started', mode);
  };
  G.clearPets = function () { G.pets.forEach(p => p.despawn()); G.pets = []; G.selectedId = null; };
  G.save = function () { if (!G.state) return; G.state.time = PS.world.timeOfDay; U.store.set(SAVE(G.state.mode), G.state); };
  G.wipe = function (mode) { U.store.del(SAVE(mode)); };

  G.addPet = function (data, push = true) {
    if (push) G.state.pets.push(data);
    const p = new PS.Pet(data); p.spawn(PS.world.scene); G.pets.push(p);
    PS.bus.emit('pets:changed');
    return p;
  };
  G.removePet = function (id) {
    const p = G.pet(id); if (!p) return;
    p.despawn(); G.pets = G.pets.filter(x => x !== p); G.state.pets = G.state.pets.filter(d => d.id !== id);
    if (G.selectedId === id) G.select(G.pets[0] && G.pets[0].d.id);
    PS.bus.emit('pets:changed'); G.save();
  };
  G.pet = id => G.pets.find(p => p.d.id === id);
  G.active = () => G.pet(G.selectedId);
  G.select = function (id) {
    G.selectedId = id || null; const p = G.active();
    PS.world.cam.follow = p ? p.model.root : null;
    if (!p) PS.world.cam.goal.set(0, 0.5, 0);
    PS.bus.emit('pet:selected', p);
  };

  // ---------- economy ----------
  G.isSandbox = () => G.state && G.state.mode === 'sandbox';
  G.canAfford = n => G.isSandbox() || G.state.coins >= n;
  G.spend = function (n) { if (G.isSandbox()) return true; if (G.state.coins < n) return false; G.state.coins -= n; PS.bus.emit('coins'); return true; };
  G.earn = function (n, why) { if (G.isSandbox() || !n) return; G.state.coins += Math.round(n); G.stat('coinsEarned', Math.round(n)); PS.bus.emit('coins'); if (why) PS.ui.toast(`+${Math.round(n)} 🔔 ${why}`); PS.audio && PS.audio.sfx('coin'); };
  G.stat = function (k, n = 1) { if (!G.state) return; G.state.stats[k] = (G.state.stats[k] || 0) + n; PS.bus.emit('stat', k); };
  // daily sale: one random item 30% off; buying ×5 gets 10% off
  G.saleItem = function () { const list = PS.ITEM_LIST.filter(i => ['food', 'toy', 'care', 'wear', 'decor'].includes(i.cat)); return list[(G.state.day * 7919) % list.length].id; };
  G.priceOf = function (id, n = 1) { const it = PS.ITEMS[id]; let p = it.price * n; if (id === G.saleItem()) p *= 0.7; if (n >= 5) p *= 0.9; return Math.max(1, Math.round(p)); };
  G.sell = function (id, n = 1) {
    const it = PS.ITEMS[id]; if (!it || G.count(id) < n) return;
    const each = it.sell || Math.floor(it.price / 2); if (!each) { PS.ui.toast('That can\'t be sold.'); return; }
    G.take(id, n); G.earn(each * n, `Sold ${it.icon} ${it.name}`); G.stat('sold', n); G.save();
  };
  G.addBond = function (p, n) {
    const before = PS.bondTitle(p.d.bond);
    p.d.bond = U.clamp(p.d.bond + (n > 0 ? n * (p.trait.bond || 1) : n), 0, 100);
    const after = PS.bondTitle(p.d.bond);
    if (after !== before && n > 0) { PS.ui.toast(`💞 ${p.d.name} now sees you as: ${after}!`); p.journal(`Became your ${after}.`); if (p.model) PS.world.burst(p.headPos(), '💞', 8); PS.audio && PS.audio.sfx('level'); }
  };
  G.count = id => G.state.inventory[id] || 0;
  G.give = function (id, n = 1) { G.state.inventory[id] = (G.state.inventory[id] || 0) + n; PS.bus.emit('inventory'); };
  G.take = function (id, n = 1) { if (G.count(id) < n) return false; G.state.inventory[id] -= n; if (!G.state.inventory[id]) delete G.state.inventory[id]; PS.bus.emit('inventory'); return true; };
  G.buy = function (id, n = 1) {
    const it = PS.ITEMS[id]; if (!it) return false;
    if (DURABLE.includes(it.cat) && it.cat !== 'decor' && G.count(id) > 0) { PS.ui.toast('You already own that!'); return false; }
    if (!G.spend(G.priceOf(id, n))) { PS.ui.toast('Not enough bells 🔔'); return false; }
    G.give(id, n); PS.bus.emit('action', { type: 'buy', item: id }); G.stat('bought', n); PS.audio && PS.audio.sfx('coin');
    PS.ui.toast(`Bought ${n > 1 ? n + '× ' : ''}${it.icon} ${it.name}`); G.save(); return true;
  };
  G.adopt = function (species, v, name) {
    const price = PS.priceOf(species, v);
    if (G.state.mode === 'story' && G.state.pets.length >= 6) { PS.ui.toast('Your island is full! (6 pets max in Story)'); return null; }
    if (G.pets.length >= 24) { PS.ui.toast('That\'s a lot of pets! Max 24 for performance.'); return null; }
    if (!G.spend(price)) { PS.ui.toast('Not enough bells 🔔'); return null; }
    const p = G.addPet(PS.newPetData(species, v, name));
    G.select(p.d.id); PS.world.burst(p.model.root.position.clone().add(new THREE.Vector3(0, 1, 0)), '🎉', 10);
    PS.bus.emit('action', { type: 'adopt', species }); G.stat('adopted'); p.journal(`Adopted on day ${G.state.day}. Personality: ${p.trait.label}.`); G.save();
    return p;
  };

  // ---------- cooking ----------
  G.canCook = r => Object.entries(r.ingredients).every(([id, n]) => G.count(id) >= n);
  G.cook = function (r) {
    if (!G.canCook(r)) { PS.ui.toast('Missing ingredients!'); return false; }
    Object.entries(r.ingredients).forEach(([id, n]) => G.take(id, n));
    G.give('meal_' + r.id, r.servings);
    PS.bus.emit('action', { type: 'cook', recipe: r.id }); G.stat('cooked'); G.state.cookedSet = Object.assign(G.state.cookedSet || {}, { [r.id]: 1 });
    PS.ui.toast(`👩‍🍳 Cooked ${r.servings}× ${r.icon} ${r.name}!`); G.save(); return true;
  };
  G.buyMissing = function (r) {
    let cost = 0; const need = [];
    Object.entries(r.ingredients).forEach(([id, n]) => { const miss = n - G.count(id); if (miss > 0) { cost += PS.ITEMS[id].price * miss; need.push([id, miss]); } });
    if (!need.length) return true;
    if (!G.spend(cost)) { PS.ui.toast('Not enough bells 🔔'); return false; }
    need.forEach(([id, n]) => G.give(id, n)); PS.ui.toast(`Bought groceries for ${cost} 🔔`); G.save(); return true;
  };

  // ---------- actions ----------
  function apply(p, eff, mult = 1) {
    if (!eff) return;
    Object.entries(eff).forEach(([k, v]) => {
      if (k === 'bond') G.addBond(p, v * mult);
      else if (p.d.stats[k] !== undefined) p.d.stats[k] = U.clamp(p.d.stats[k] + v * mult, 0, 100);
    });
  }
  const headPos = p => p.model.headTop.getWorldPosition(new THREE.Vector3());
  function emit(type, p, extra) { p.d.counts[type] = (p.d.counts[type] || 0) + 1; G.stat(type); PS.bus.emit('action', Object.assign({ type, pet: p, species: p.d.species }, extra || {})); G.save(); }
  function busy(p) { if (p.state === 'eat') { PS.ui.toast(`${p.d.name} is busy eating!`); return true; } return false; }

  G.act = {
    feed(p, itemId, opt = {}) {
      if (!opt.instant && busy(p)) return;
      const it = PS.ITEMS[itemId];
      if (!PS.canEat(p.d.species, it)) { PS.ui.toast(`${p.d.name} can't eat ${it ? it.name : 'that'}! ${p.sp.life}`); return; }
      if (p.d.species === 'snake' && p.d.lastFedH !== undefined && G.state.hours - p.d.lastFedH < 24 && p.d.stats.hunger > 50) { PS.ui.toast(`${p.d.name} refuses — snakes only eat every few days. 🐍`); return; }
      if (!G.take(itemId)) return;
      const full = p.d.stats.hunger > 92;
      const td = p.d.treats; if (td.day !== G.state.day) { td.day = G.state.day; td.n = 0; }
      const treatCapped = it.treat && ++td.n > 4;
      const fav = itemId === p.d.fav;
      const go = () => {
        if (!opt.instant) p.doEat(3);
        if (treatCapped) { apply(p, { hunger: it.effects.hunger || 0 }); PS.ui.toast(`${p.d.name} has had enough treats today — no extra fun.`); }
        else apply(p, it.effects, p.trait.bonus && p.trait.bonus.feed || 1);
        if (full) { p.d.stats.health = Math.max(0, p.d.stats.health - 4); PS.ui.toast(`${p.d.name} is too full! Overfeeding isn't healthy. 🤢`); }
        if (fav && !full) { apply(p, { fun: 10, bond: 2 }); PS.ui.toast(`😍 ${it.name} is ${p.d.name}'s favorite!`); PS.world.burst(headPos(p), '😍', 3); }
        if (it.homemade) G.addBond(p, 3);
        p.d.lastFedH = G.state.hours; PS.audio && PS.audio.sfx('eat');
        PS.world.burst(headPos(p), it.icon, 4); PS.world.burst(headPos(p), '💖', 2);
        PS.world.foodInBowl.visible = false;
        emit('feed', p, { homemade: !!it.homemade });
      };
      if (!opt.instant && p.sp.habitat === 'land' && p.sp.body !== 'snake') {
        PS.world.foodInBowl.visible = true;
        const B = PS.world.BOWLS; p.goTo(B.x - 0.45, B.z + 1.0, () => { p.heading = Math.PI; go(); });
      } else go();
      if (!opt.instant) PS.ui.toast(`${it.icon} ${it.name} for ${p.d.name}`);
    },
    water(p, opt = {}) {
      if (!opt.instant && busy(p)) return;
      if (p.sp.habitat === 'water') { PS.ui.toast(`${p.sp.plural} live in water already! Try a water change (Clean).`); return; }
      const go = () => { if (!opt.instant) p.doEat(2); apply(p, { thirst: 45 }); PS.world.burst(headPos(p), '💧', 4); emit('water', p); };
      if (!opt.instant && p.sp.habitat === 'land' && p.sp.body !== 'snake') { const B = PS.world.BOWLS; p.goTo(B.x + 0.45, B.z + 1.0, () => { p.heading = Math.PI; go(); }); }
      else go();
    },
    play(p, toyId, opt = {}) {
      if (!opt.instant && busy(p)) return;
      if (p.d.stats.energy < 8) { PS.ui.toast(`${p.d.name} is too tired to play. Let them sleep!`); return; }
      const it = toyId && PS.ITEMS[toyId];
      const pm = p.trait.bonus && p.trait.bonus.play || 1;
      if (it) {
        if (!PS.canUse(p.d.species, it)) { PS.ui.toast(`${p.d.name} isn't interested in the ${it.name}.`); return; }
        apply(p, it.effects, 1); apply(p, { fun: (pm - 1) * 30, bond: 2 });
        if (toyId === p.d.favToy) { apply(p, { fun: 12, bond: 2 }); PS.ui.toast(`😍 The ${it.name} is ${p.d.name}'s favorite toy!`); }
      } else apply(p, { fun: 15 * pm, energy: -8, bond: 1 });
      p.doHappy(3); PS.audio && PS.audio.voice(p.d.species);
      if (opt.instant) { /* animated by the activity */ }
      else if (p.sp.body === 'bird') p.flying = true;
      if (opt.instant) { /* animated */ }
      else if (p.sp.habitat === 'land' && !['snake', 'turtle', 'lizard', 'frog'].includes(p.sp.body)) p.chaseBall();
      else { const q = p.randomNear(); p.goTo(q.x, q.z); }
      PS.world.burst(headPos(p), it ? it.icon : '🎾', 4); emit('play', p);
    },
    pet(p) {
      if (p.sp.habitat === 'water') { apply(p, { fun: 4, bond: 1 }); PS.ui.toast(`${p.d.name} follows your finger along the glass!`); }
      else { apply(p, { fun: 6, bond: 2 }); PS.ui.toast(`${p.d.name}: ${p.sp.sound}`); }
      if (p.d.species === 'snake') G.addBond(p, 0.5);
      if (p.d.species === 'fish') { const q = p.randomNear(); p.goTo(q.x, q.z); p.zoomT = 1.5; }
      p.doHappy(2.5); PS.world.burst(headPos(p), '💕', 5); PS.audio && PS.audio.voice(p.d.species); emit('pet', p);
    },
    perform(p, trick) {
      if (!p.d.tricks.length) { PS.ui.toast(`${p.d.name} hasn't learned any tricks yet. Train first! 🎓`); return; }
      if (Date.now() - p.lastSpin < 8000) { PS.ui.toast('Give them a short break between shows!'); return; }
      if (p.d.stats.energy < 10) { PS.ui.toast(`${p.d.name} is too tired to perform.`); return; }
      p.lastSpin = Date.now(); const tr = trick || U.pick(p.d.tricks); if (!trick) p.spin(); apply(p, { energy: -5, fun: 8 });
      PS.ui.toast(`🎪 ${p.d.name} performs "${tr}"! The crowd loves it.`); PS.world.burst(headPos(p), '👏', 6);
      G.earn(2 + p.d.tricks.length * 2, 'Trick tips'); emit('perform', p);
    },
    clean(p, itemId, opt = {}) {
      if (!opt.instant && busy(p)) return;
      const it = itemId && PS.ITEMS[itemId];
      if (it) {
        if (!PS.canUse(p.d.species, it)) { PS.ui.toast(`That's not right for a ${p.sp.name.toLowerCase()}!`); return; }
        if (!DURABLE_IDS.includes(itemId) && !G.take(itemId)) return;
        apply(p, it.effects);
        if (it.cures === 'mild' && p.d.sick) { const c = PS.CONDITIONS.find(x => x.id === p.d.sick); if (c && c.severity <= 1) { p.d.sick = null; PS.ui.toast(`${p.d.name} feels better! 🩹`); } else PS.ui.toast('This needs a proper vet visit. 🏥'); }
      } else {
        if (p.d.species === 'chinchilla') { PS.ui.toast('Never bathe chinchillas in water! Use a dust bath. 🫧'); apply(p, { hygiene: 5 }); }
        if (p.d.species === 'frog') PS.ui.toast('Amphibians absorb everything through their skin — only dechlorinated water, never soap. 🐸');
        if (p.d.species === 'rabbit' || p.d.species === 'guineapig') PS.ui.toast('Tip: rabbits and guinea pigs groom themselves — spot-clean and brush instead of full baths.');
        if (p.sp.body === 'primate') { PS.ui.toast(`${p.d.name} grooms you right back! Social grooming is how primates make friends. 🤲`); G.addBond(p, 1); }
        if (p.d.species !== 'chinchilla') apply(p, { hygiene: 18 });
      }
      PS.world.burst(headPos(p), '🫧', 6); emit('clean', p);
    },
    sleep(p) { if (busy(p)) return; p.doSleep(); PS.ui.toast(`${p.d.name} curls up for a nap. 💤`); emit('sleep', p); },
    train(p, boost = 0) {
      if (busy(p)) return;
      const s = p.d.stats;
      if (s.energy < 20 || s.hunger < 20) { PS.ui.toast(`${p.d.name} is too tired or hungry to train.`); return; }
      apply(p, { energy: -12, hunger: -5, fun: 6 });
      const chance = U.clamp(0.35 + p.d.bond / 140 - (p.difficulty - 1) * 0.06 + boost, 0.15, 0.97);
      const list = PS.TRICKS[p.d.species] || ['Come'];
      if (Math.random() < chance) {
        p.d.xp += 10; G.addBond(p, 3); p.doHappy(3);
        const next = list.find(tr => !p.d.tricks.includes(tr));
        if (next && p.d.xp >= (p.d.tricks.length + 1) * 20) { p.d.tricks.push(next); PS.ui.toast(`🎓 ${p.d.name} learned "${next}"!`); PS.world.burst(headPos(p), '⭐', 8); p.journal(`Learned the trick "${next}".`); PS.audio && PS.audio.sfx('level'); }
        else PS.ui.toast(`Great session! ${p.d.name} is getting it. (${p.d.xp} XP)`);
        G.earn(4 + p.difficulty * 2);
        emit('train', p);
      } else { PS.ui.toast(`${p.d.name} got distracted... try again! (bond helps)`); PS.world.burst(headPos(p), '❓', 2); }
    },
    dress(p, itemId, slot) {
      slot = slot || (itemId && PS.ITEMS[itemId].slot) || 'hat';
      p.setWear(slot, itemId); PS.world.burst(headPos(p), '✨', 5); if (itemId && !p.activity && p.state !== 'sleep') p.spin(); G.save(); PS.ui.toast(itemId ? `${p.d.name} looks fabulous!` : 'Accessory removed.');
      if (itemId) emit('dress', p);
    },
    collar(p, color) { p.d.collar = color; p.rebuild(PS.world.scene); G.select(p.d.id); G.save(); }
  };

  G.callAll = function () {
    const c = G.active() ? G.active().model.root.position : PS.world.cam.target;
    G.pets.forEach((p, i) => { if (p === G.active() || p.sp.habitat === 'water') return; const a = i * 2.1, r = 1.4 + (i % 3) * 0.6; p.goTo(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r, () => p.doHappy(1.5)); });
    PS.ui.toast('📣 Here, friends! Everyone comes running.');
  };
  G.placeDecor = function (id) {
    if (!G.take(id)) return;
    const p = G.active(); let x, z;
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * 6.28, d = 3 + Math.random() * 13; x = Math.cos(a) * d; z = Math.sin(a) * d;
      if (Math.hypot(x - PS.world.POND.x, z - PS.world.POND.z) > PS.world.POND.r + 1.5 && Math.hypot(x - PS.world.HOUSE.x, z - PS.world.HOUSE.z) > 4.5) break;
    }
    G.state.decor.push({ id, x, z, r: Math.random() * 6.28 }); PS.world.rebuildDecor();
    PS.world.cam.follow = null; PS.world.cam.goal.set(x, 0.5, z);
    setTimeout(() => { if (p) PS.world.cam.follow = p.model.root; }, 2500);
    PS.ui.toast('Placed on your island!'); G.save();
  };

  // ---------- simulation ----------
  let acc = 0, allowanceT = 0, sickT = 0, saveT = 0;
  G.tick = function (dt) {
    if (!G.state || G.state.mode === 'vet') return;
    acc += dt; allowanceT += dt; sickT += dt; saveT += dt;
    if (acc < 0.5) return;
    const step = acc; acc = 0;
    const freeze = G.isSandbox() && G.state.sandbox.freeze;
    G.state.hours += step / 30 * (PS.world.dayCycle ? 1 : 0);
    const night = PS.world.isNight(), hot = PS.world.timeOfDay > 12 && PS.world.timeOfDay < 16, wx = PS.weather ? PS.weather.kind : 'sun';
    G.pets.forEach(p => {
      const s = p.d.stats, dcy = p.sp.decay, k = (0.45 + p.difficulty * 0.18) * step / 10, td = p.trait.decay || {}, v = p.variant;
      if (!freeze) {
        let hyg = (td.hygiene || 1) * ((v.coat === 'l' || v.coat === 'f') ? 1.3 : 1);
        if (wx === 'rain' && p.sp.habitat === 'land') hyg *= 1.6;
        let en = (td.energy || 1) * (p.stage === 'Senior' ? 1.2 : 1) * (p.stage === 'Baby' ? 1.15 : 1);
        if (v.coat === 'h' && (night || wx === 'snow')) en *= 1.4;
        if (v.face === 'f' && hot && wx === 'sun') en *= 1.3;
        if (wx === 'snow' && v.coat === 's') en *= 1.15;
        s.hunger -= dcy.hunger * k * 1.1 * (td.hunger || 1); s.thirst -= dcy.thirst * k * 1.2 * (hot ? 1.15 : 1); s.fun -= dcy.fun * k * (td.fun || 1);
        s.hygiene -= dcy.hygiene * k * 0.7 * hyg;
        if (p.state === 'sleep') s.energy += 6 * step / 2; else s.energy -= dcy.energy * k * en * (p.state === 'wander' || p.state === 'goto' ? 1.5 : 0.8);
        if (p.sp.habitat === 'water' && s.hygiene < 30) s.health -= 0.4 * step;
        const pos = p.model.root.position;
        const friends = G.pets.filter(o => o !== p && o.model && o.model.root.position.distanceTo(pos) < 2.5).length;
        if (friends) s.fun += Math.min(friends, 3) * 0.25 * step * (p.trait.social || 1);
        const low = ['hunger', 'thirst', 'hygiene', 'energy'].filter(x => s[x] < 15).length;
        if (low) s.health -= low * 0.5 * step;
        else if (s.hunger > 50 && s.thirst > 50 && !p.d.sick) s.health += 0.25 * step;
        if (p.d.sick) { const c = PS.CONDITIONS.find(x => x.id === p.d.sick); s.health -= (c ? c.severity : 1) * 0.12 * step; s.fun -= 0.1 * step; }
      } else if (p.state === 'sleep') s.energy += 6 * step / 2;
      PS.STAT_KEYS.forEach(x => { s[x] = U.clamp(s[x], 0, 100); });
      if (s.health <= 0) {
        s.health = 35; PS.ui.toast(`🚑 ${p.d.name} fainted and was rushed to the vet! Take better care, please.`);
        if (!G.isSandbox()) G.state.coins = Math.max(0, G.state.coins - 80);
        Object.assign(s, { hunger: 60, thirst: 60, energy: 60 }); p.d.bond = Math.max(0, p.d.bond - 10);
        if (p.d.sick) PS.vetMode.openOwn(p);
      }
    });
    if (sickT > 45 && !freeze) {
      sickT = 0;
      G.pets.forEach(p => {
        if (p.d.sick) return;
        const s = p.d.stats; let risk = 0.01 * p.difficulty;
        if (s.hygiene < 25) risk += 0.12; if (s.hunger < 15) risk += 0.08; if (s.health < 40) risk += 0.1;
        risk *= p.trait.sick || 1;
        if (Math.random() < risk) {
          const list = PS.conditionsFor(p.d.species).filter(c => c.severity <= 2);
          if (list.length) { p.d.sick = U.pick(list).id; PS.ui.toast(`🤒 ${p.d.name} doesn't look well... visit the vet!`); p.journal('Came down with something.'); PS.audio && PS.audio.sfx('alert'); }
        }
      });
    }
    if (allowanceT > 60) {
      allowanceT = 0;
      const happy = G.pets.filter(p => p.mood > 60);
      if (happy.length) G.earn(happy.reduce((a, p) => a + 3 + p.difficulty * 2, 0), 'Happy-pet bonus');
    }
    if (G.state && PS.world.timeOfDay < (G.state._lastT || 0)) { G.state.day++; PS.bus.emit('day:new', G.state.day); G.pets.forEach(p => p.updateTagText()); }
    G.pets.forEach(p => {
      p._warn = p._warn || {};
      PS.STAT_KEYS.forEach(k => {
        if (k === 'thirst' && !p.sp.decay.thirst) return;
        const v = p.d.stats[k];
        if (v < 20 && !p._warn[k]) { p._warn[k] = 1; if (!freeze) PS.ui.toast(`${PS.STAT_META[k].icon} ${p.d.name} needs attention: ${PS.STAT_META[k].label} is low!`, 'warn'); }
        if (v > 40) p._warn[k] = 0;
      });
    });
    G.stat('playtime', step);
    G.state._lastT = PS.world.timeOfDay;
    if (saveT > 10) { saveT = 0; G.save(); }
    PS.bus.emit('tick');
  };

  // click in world: select pet or move selected
  PS.bus.on('world:click', ({ x, y }) => {
    if (!G.state || G.state.mode === 'vet' || PS.world.mode !== 'island' || PS.ui.photo) return;
    const hits = PS.world.raycast(x, y, G.pets.map(p => p.model.root));
    if (!hits.length && PS.interact && PS.interact(x, y)) return;
    if (hits.length) {
      let o = hits[0].object; while (o && !o.userData.pet) o = o.parent;
      if (o && o.userData.pet) { const p = o.userData.pet; if (p.d.id === G.selectedId) (PS.activity ? PS.activity.pet(p) : G.act.pet(p)); else G.select(p.d.id); return; }
    }
    const p = G.active(); const g = PS.world.groundPoint(x, y);
    if (PS.walkMode && PS.walkMode.on) return;
    if (p && g && !p.activity) { p.goTo(g.x, g.z); PS.world.burst(new THREE.Vector3(g.x, 0.2, g.z), '👣', 1); }
  });
})();
