/* PetVerse 3D — game state, economy, modes (sandbox / story / vet), actions, saving */
PS.Game = (function () {
  const V3 = THREE.Vector3;
  const D = PS.data;
  const SAVE_KEY = 'petverse3d_save_v1', SET_KEY = 'petverse3d_settings_v1';
  const G = {
    pets: [], selected: null, decayOn: true,
    s: null, // serialisable state
  };
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };
  G.settings = Object.assign({ preset: 'medium', fps: true, labels: true, autoRotateMenu: true }, ls.get(SET_KEY) || {});
  G.saveSettings = () => ls.set(SET_KEY, G.settings);
  G.hasSave = () => !!ls.get(SAVE_KEY);

  Object.defineProperty(G, 'hour', { get() { return G.s ? (G.s.minutes / 60) % 24 : 12; } });
  Object.defineProperty(G, 'day', { get() { return G.s ? Math.floor(G.s.minutes / 1440) + 1 : 1; } });
  G.toast = (m, k) => PS.UI && PS.UI.toast(m, k);
  G.Q = () => PS.Q;

  function fresh(mode) {
    return { v: 1, mode, coins: mode === 'sandbox' ? 999999 : 600, minutes: 8 * 60, speed: 1, decayOn: true, inventory: {}, owned: {}, pets: [],
      story: null, vet: { rep: 3, cases: 0, correct: 0, earned: 0 }, stats: { fed: 0, played: 0, cooked: 0, vets: 0 }, lastDay: 1 };
  }

  /* ---------------- lifecycle ---------------- */
  G.newGame = function (mode, opts) {
    G.clearPets();
    G.s = fresh(mode); G.decayOn = true;
    if (mode === 'sandbox') {
      ['catwet', 'kibble', 'seeds', 'flakes', 'frozenmouse', 'labblock', 'chinpellet', 'omni', 'browse', 'ferretfood', 'nutmix'].forEach(id => G.s.inventory[id] = 20);
      ['ball', 'wand', 'wheel', 'swing', 'puzzle', 'climb', 'tunnel', 'driftwood', 'salt', 'brush', 'heatlamp', 'bed'].forEach(id => G.s.owned[id] = 1);
      ['shampoo', 'litter', 'dustbath', 'bedding', 'conditioner'].forEach(id => G.s.inventory[id] = 30);
      const starter = [['dog', 'Golden Retriever'], ['cat', 'Maine Coon'], ['bird', 'Scarlet Macaw'], ['fish', 'Common Goldfish'], ['fish', 'Neon Tetra'], ['hamster', 'Syrian Hamster (Golden)'], ['snake', 'Corn Snake'], ['raccoon', 'Common Raccoon']];
      starter.forEach(([sp, nm]) => G.addPet(sp, (D.BREEDS[sp].find(b => b.name === nm) || D.BREEDS[sp][0]).id, { silent: true }));
    }
    if (mode === 'story') G.startStory(opts.species);
    if (mode === 'vet') { G.s.coins = 300; }
    G.applyMode();
    G.save();
  };
  G.applyMode = function () {
    PS.World.setScene(G.s.mode === 'vet' ? 'clinic' : 'yard');
    G.syncHabitatProps();
    if (G.s.mode === 'vet') G.vetNext(true);
    PS.UI.onModeChange();
  };
  G.clearPets = function () { G.pets.forEach(p => p.disposeModel()); G.pets = []; G.selected = null; if (G.vet && G.vet.pet) { G.vet.pet.disposeModel(); G.vet.pet = null; } };
  G.save = function () {
    if (!G.s || G.s.mode === 'menu') return;
    G.s.pets = G.pets.map(p => p.toJSON());
    G.s.decayOn = G.decayOn;
    ls.set(SAVE_KEY, G.s);
  };
  G.load = function () {
    const s = ls.get(SAVE_KEY); if (!s) return false;
    G.clearPets(); G.s = Object.assign(fresh(s.mode), s); G.decayOn = s.decayOn !== false;
    for (const pd of s.pets || []) {
      if (!D.BREEDS[pd.species]) continue;
      const p = new PS.Pet(pd); if (pd.pos) p.pos.fromArray(pd.pos);
      G.pets.push(p); p.buildModel(PS.Q);
    }
    G.selected = G.pets[0] ? G.pets[0].id : null;
    G.applyMode();
    return true;
  };
  G.rebuildModels = function () {
    G.pets.forEach(p => p.buildModel(PS.Q));
    if (G.vet && G.vet.pet) { G.vet.pet.buildModel(PS.Q, PS.World.scene); }
    PS.UI.refreshPreview && PS.UI.refreshPreview();
  };

  /* ---------------- pets ---------------- */
  G.uniqueName = function () { const used = new Set(G.pets.map(p => p.name)); const pool = D.PET_NAMES.filter(n => !used.has(n)); return (pool.length ? pool : D.PET_NAMES)[Math.floor(Math.random() * (pool.length || D.PET_NAMES.length))]; };
  G.addPet = function (species, breedId, opts) {
    opts = opts || {};
    const p = new PS.Pet({ name: opts.name || G.uniqueName(), species, breedId, ageDays: opts.ageDays, sex: opts.sex });
    G.pets.push(p);
    if (PS.World.scene) p.buildModel(PS.Q);
    if (!opts.silent) { G.toast(`🎉 Welcome home, ${p.name} the ${G.breedOf(p).name}!`, 'good'); G.emit('adopt', p); }
    if (!G.selected || !opts.silent) G.selected = p.id;
    G.syncHabitatProps();
    PS.UI.refreshPets && PS.UI.refreshPets();
    return p;
  };
  G.removePet = function (p, reason) {
    p.disposeModel(); G.pets = G.pets.filter(x => x !== p);
    if (G.selected === p.id) G.selected = G.pets[0] ? G.pets[0].id : null;
    if (reason) G.toast(reason, 'warn');
    PS.UI.refreshPets(); G.save();
  };
  G.breedOf = p => p.breed;
  G.sel = () => G.pets.find(p => p.id === G.selected) || null;
  G.adoptPrice = function (sp, breed) { if (G.s.mode === 'sandbox') return 0; return Math.round(D.SPECIES[sp].price * (.55 + breed.diff * .22) / 5) * 5; };

  /* ---------------- inventory ---------------- */
  G.owns = id => !!(G.s && (G.s.owned[id] || (G.s.inventory[id] > 0 && D.ITEM[id] && D.ITEM[id].consumable === false)));
  G.count = id => (G.s.inventory[id] || 0);
  G.itemDef = function (id) {
    if (id.startsWith('meal_')) { const r = D.RECIPES.find(x => 'meal_' + x.id === id); if (!r) return null; return { id, name: r.name, icon: r.icon, cat: 'meal', species: r.species, effects: r.effects, consumable: true, meal: true, toxic: [] }; }
    return D.ITEM[id];
  };
  G.buy = function (id, qty) {
    const it = D.ITEM[id]; qty = qty || 1;
    const cost = (G.s.mode === 'sandbox' ? 0 : it.price) * qty;
    if (G.s.coins < cost) { G.toast('Not enough coins 🪙 — work a shift or complete story chapters.', 'warn'); return false; }
    if ((it.cat === 'toy' || it.cat === 'habitat' || it.consumable === false) && G.owns(id)) { G.toast(`You already own ${it.name}.`); return false; }
    G.s.coins -= cost;
    if (it.cat === 'toy' || it.cat === 'habitat' || it.consumable === false) G.s.owned[id] = 1;
    else G.s.inventory[id] = (G.s.inventory[id] || 0) + (it.uses || 1) * qty;
    G.emit('buy', null, qty);
    G.syncHabitatProps();
    G.toast(`🛍️ Bought ${it.icon} ${it.name}${qty > 1 ? ' ×' + qty : ''}`, 'good');
    PS.UI.refreshHUD(); G.save();
    return true;
  };
  G.bonuses = function (sp) {
    const b = {};
    for (const id in G.s.owned) { const it = D.ITEM[id]; if (it && it.bonus && (it.species.includes(sp))) for (const k in it.bonus) b[k] = (b[k] || 1) * it.bonus[k]; }
    return b;
  };
  G.syncHabitatProps = function () {
    if (!G.s || !PS.World.heatLamp) return;
    const lamp = G.owns('heatlamp'); PS.World.heatLamp.visible = lamp; PS.World.heatLight.intensity = lamp ? .9 : 0;
  };

  /* ---------------- feeding rules ---------------- */
  G.canEat = function (pet, id) {
    const it = G.itemDef(id); if (!it) return { ok: false };
    if (it.toxic && it.toxic.includes(pet.species)) return { ok: true, toxic: true, reason: it.note || 'Toxic!' };
    if (it.cat === 'food' || it.cat === 'ingredient' || it.meal) {
      if (it.species.includes(pet.species)) return { ok: true };
      return { ok: false, reason: `${pet.S.plural} won't eat this.` };
    }
    return { ok: false };
  };
  G.edibleFor = function (pet) {
    const list = [];
    for (const id in G.s.inventory) { if (G.s.inventory[id] <= 0) continue; const it = G.itemDef(id); if (!it || !(it.cat === 'food' || it.cat === 'ingredient' || it.meal)) continue; const r = G.canEat(pet, id); list.push({ id, it, ok: r.ok, toxic: r.toxic, reason: r.reason }); }
    list.sort((a, b) => (b.ok - a.ok) || ((b.it.meal ? 1 : 0) - (a.it.meal ? 1 : 0)) || ((a.toxic ? 1 : 0) - (b.toxic ? 1 : 0)));
    return list;
  };
  G.usableFor = function (pet) {
    const list = [];
    for (const id in G.s.inventory) { if (G.s.inventory[id] <= 0) continue; const it = D.ITEM[id]; if (!it || !(it.cat === 'medicine' || (it.cat === 'care' && id === 'vitamins'))) continue; if (!it.species.includes(pet.species)) continue; list.push({ id, it }); }
    return list;
  };
  function applyEffects(p, eff, mult) {
    for (const k in eff) { if (p.needs[k] == null) continue; p.needs[k] = Math.max(0, Math.min(100, p.needs[k] + eff[k] * (mult || 1))); }
  }

  /* ---------------- player actions ---------------- */
  G.action = function (p, kind, arg) {
    if (!p || !p.model) return;
    if (p.state === 'sleep' && kind !== 'wake' && kind !== 'vet' && kind !== 'pet') { G.toast(`${p.name} is asleep. Wake them first (or let them rest).`); return; }
    if (p.queue && kind !== 'wake') { G.toast(`${p.name} is busy.`); return; }
    const S = p.S, wild = ['raccoon', 'deer', 'possum', 'squirrel'].includes(p.species);
    switch (kind) {
      case 'feed': {
        const id = arg, it = G.itemDef(id), chk = G.canEat(p, id);
        if (!chk.ok) { G.toast(chk.reason || 'Not edible.', 'warn'); return; }
        G.s.inventory[id]--; if (G.s.inventory[id] <= 0) delete G.s.inventory[id];
        const overfed = p.needs.hunger > 85;
        p.command('eat', { onDone: () => {
          applyEffects(p, it.effects);
          if (chk.toxic) { p.needs.health = Math.max(5, p.needs.health - 35); p.sick = null; p.makeSick('toxicity'); G.toast(`☠️ ${it.name} is toxic to ${S.plural.toLowerCase()}! ${chk.reason}`, 'bad'); }
          if (overfed) { if (S.waterQuality) { p.needs.hygiene = Math.max(0, p.needs.hygiene - 18); G.toast('🐟 Uneaten food is fouling the water!', 'warn'); } else if (p.species !== 'snake') { p.needs.health -= 3; G.toast(`${p.name} is overfed — careful!`, 'warn'); } }
          if (p.species === 'snake') p.handled += 3; // don't handle after eating
          p.bond += 2; G.s.stats.fed++; G.emit('feed', p); if (it.meal) G.emit('feedMeal', p);
        } });
        break;
      }
      case 'water':
        if (S.noWater) { G.toast('Fish live in water 😉'); return; }
        p.command('drink', { onDone: () => { p.needs.thirst = Math.min(100, p.needs.thirst + 50); G.emit('drink', p); } });
        break;
      case 'play': {
        const toys = Object.keys(G.s.owned).map(id => D.ITEM[id]).filter(it => it && it.cat === 'toy' && it.species.includes(p.species));
        const toy = toys.sort((a, b) => (b.effects.fun || 0) - (a.effects.fun || 0))[0];
        if (p.needs.energy < 12) { G.toast(`${p.name} is too tired to play.`); return; }
        p.command('play', { onDone: () => {
          applyEffects(p, toy ? toy.effects : { fun: 14, energy: -6, social: 5 });
          if (!toy) G.toast(`Tip: buy a ${S.name.toLowerCase()} toy for more fun.`);
          if (p.species === 'snake') { p.handled += 1.5; }
          p.bond += 3; G.s.stats.played++; G.emit('play', p);
        } });
        break;
      }
      case 'pet':
        if (p.state === 'sleep') { p.wake(); if (p.species === 'hamster') { p.needs.fun -= 10; G.toast(`🐹 ${p.name} was grumpy about being woken!`, 'warn'); } }
        p.command('pet', { onDone: () => {
          p.handled += 1;
          const stressy = ['snake', 'deer', 'fish'].includes(p.species) || wild;
          if (p.handled > 4 && stressy) { p.needs.fun = Math.max(0, p.needs.fun - 10); G.toast(`😣 ${p.name} is stressed from too much handling.`, 'warn'); }
          else applyEffects(p, { social: wild ? 7 : p.species === 'fish' ? 4 : 15, fun: 5 });
          p.bond += wild ? 1.5 : 4; G.emit('pet', p);
        } });
        break;
      case 'clean': {
        const c = S.clean; let eff = 18, fx = 'bubble', used = false;
        if (c.item) { if (G.count(c.item) > 0) { G.s.inventory[c.item]--; eff = D.ITEM[c.item].effects.hygiene; used = true; } else G.toast(`Tip: buy ${D.ITEM[c.item].icon} ${D.ITEM[c.item].name} for a proper clean.`); }
        else eff = 45;
        if (p.species === 'chinchilla') fx = 'dust';
        p.command('clean', { fx, onDone: () => {
          p.needs.hygiene = Math.min(100, p.needs.hygiene + eff);
          if (used && D.ITEM[c.item].effects.fun) p.needs.fun = Math.max(0, p.needs.fun + D.ITEM[c.item].effects.fun);
          if (p.species === 'snake') p.needs.thirst = Math.min(100, p.needs.thirst + 20);
          G.emit('clean', p);
        } });
        break;
      }
      case 'bathe': // optional water bath (dangerous for chinchillas)
        p.command('clean', { fx: 'bubble', onDone: () => {
          if (S.noBath) { p.needs.health -= 20; p.sick = null; p.makeSick('furslip'); G.toast(`🚫 Chinchillas must never be wet-bathed! ${p.name}'s fur is getting fungus.`, 'bad'); }
          else { p.needs.hygiene = Math.min(100, p.needs.hygiene + 40); p.needs.fun -= 5; G.emit('clean', p); }
        } });
        break;
      case 'groom':
        if (!G.owns('brush')) { G.toast('Buy a 🪮 Grooming Brush first.'); return; }
        p.command('groom', { onDone: () => { applyEffects(p, { hygiene: 20, social: 12 }); p.bond += 2; G.emit('clean', p); } });
        break;
      case 'sleep': p.command('sleep', { onDone: () => { G.emit('sleep', p); } }); break;
      case 'wake': p.wake(); break;
      case 'vet': {
        const cost = G.s.mode === 'sandbox' ? 0 : 60;
        if (G.s.coins < cost) { G.toast('A vet visit costs 60 🪙.', 'warn'); return; }
        G.s.coins -= cost;
        if (p.state === 'sleep') p.wake();
        const was = p.sick;
        p.sick = null; p.needs.health = Math.min(100, p.needs.health + 40);
        PS.World.fx.spawn('spark', p.focusPoint(), 12, { size: .12 });
        G.toast(was ? `🏥 The vet diagnosed ${was.name} and treated ${p.name}. (-${cost} 🪙)` : `🏥 ${p.name} got a clean bill of health! (-${cost} 🪙)`, 'good');
        G.s.stats.vets++; G.emit('vet', p); PS.UI.refreshHUD();
        break;
      }
      case 'use': {
        const it = D.ITEM[arg]; if (!it || !G.count(arg)) return;
        G.s.inventory[arg]--;
        applyEffects(p, it.effects);
        if (it.cures && p.sick && it.cures.includes(p.sick.id)) { G.toast(`💊 ${it.name} worked — ${p.name} is recovering from ${p.sick.name}!`, 'good'); p.sick = null; }
        else if (it.cures && p.sick) G.toast(`${it.name} didn't help ${p.sick.name}. A vet may know better.`, 'warn');
        else G.toast(`${it.icon} Used ${it.name} on ${p.name}.`);
        PS.World.fx.spawn('spark', p.focusPoint(), 6, { size: .1 });
        break;
      }
    }
    p.bond = Math.min(100, p.bond);
    PS.UI.refreshPanel();
  };

  /* ---------------- cooking ---------------- */
  G.canCook = r => Object.entries(r.ing).every(([id, n]) => G.count(id) >= n);
  G.cook = function (rid) {
    const r = D.RECIPES.find(x => x.id === rid); if (!r) return;
    if (!G.canCook(r)) { G.toast('Missing ingredients.', 'warn'); return; }
    for (const [id, n] of Object.entries(r.ing)) { G.s.inventory[id] -= n; if (G.s.inventory[id] <= 0) delete G.s.inventory[id]; }
    const mid = 'meal_' + r.id; G.s.inventory[mid] = (G.s.inventory[mid] || 0) + 2;
    G.s.stats.cooked++; G.emit('cook', null);
    G.toast(`🍳 Cooked ${r.icon} ${r.name} ×2 — find it under Feed.`, 'good');
    G.save();
  };
  G.buyMissing = function (r) {
    let ok = true;
    for (const [id, n] of Object.entries(r.ing)) { const need = n - G.count(id); for (let i = 0; i < need; i++) ok = G.buy(id, 1) && ok; }
    return ok;
  };

  /* ---------------- time ---------------- */
  G.work = function () {
    if (G.s.mode !== 'story') return;
    const pay = 90 + Math.round(Math.random() * 40);
    advanceHours(4);
    G.s.coins += pay; G.toast(`💼 You worked a 4-hour shift and earned ${pay} 🪙. Your pets waited for you…`, 'good');
    PS.UI.refreshHUD();
  };
  function advanceHours(h) { const steps = Math.ceil(h * 4); for (let i = 0; i < steps; i++) { G.s.minutes += h * 60 / steps; G.pets.forEach(p => p.tickNeeds(h / steps, G)); } }
  G.tick = function (dt) {
    if (!G.s) return;
    G.decayOn = G.s.mode === 'sandbox' ? G.decayOn : G.s.mode !== 'menu';
    const gm = dt * G.s.speed; // game minutes
    if (G.s.mode !== 'vet') {
      G.s.minutes += gm;
      const h = gm / 60;
      if (h > 0) G.pets.forEach(p => p.tickNeeds(h, G));
      // rehome on neglect
      for (const p of G.pets.slice()) if (p.needs.health <= 0) G.removePet(p, `💔 ${p.name} became too unwell and was taken in by an animal rescue for intensive care. Keep a closer eye on needs!`);
      // daily
      if (G.day !== G.s.lastDay) {
        G.s.lastDay = G.day;
        if (G.s.mode === 'story') { const happy = G.pets.filter(p => p.mood > 70).length; const pay = 40 + happy * 25; G.s.coins += pay; G.toast(`☀️ Day ${G.day}! Allowance: +${pay} 🪙 (${happy} happy pet${happy === 1 ? '' : 's'})`, 'good'); }
        G.save();
      }
      if (G.s.story && h > 0) storyTick(h);
    } else { G.s.minutes += gm * 0; }
    PS.World.setTimeOfDay(G.s.mode === 'vet' ? 13 : G.hour);
  };

  /* ---------------- story ---------------- */
  G.startStory = function (sp) {
    const st = D.STORIES[sp];
    G.s.story = { species: sp, chapter: 0, progress: {}, done: false };
    const br = D.BREEDS[sp].find(b => b.name === st.starter) || D.BREEDS[sp][0];
    const p = G.addPet(sp, br.id, { name: st.name, ageDays: 1, silent: true });
    p.needs = { hunger: 30, thirst: 35, energy: 40, hygiene: 35, fun: 40, social: 30, health: 75 };
    // starter supplies
    const food = D.ITEMS.find(i => i.cat === 'food' && i.species.includes(sp) && !i.treat);
    if (food) G.s.inventory[food.id] = 3;
    G.selected = p.id;
  };
  G.emit = function (type, pet, n) {
    if (!G.s || !G.s.story || G.s.story.done) return;
    const st = G.s.story; if (pet && pet.species !== st.species && !['adopt'].includes(type)) return;
    if (type === 'adopt' && pet && pet.species !== st.species) return;
    st.progress[type] = (st.progress[type] || 0) + (n || 1);
    checkChapter();
  };
  function storyTick(h) {
    const st = G.s.story; if (st.done) return;
    const mine = G.pets.filter(p => p.species === st.species);
    if (!mine.length) return;
    const avg = mine.reduce((a, p) => a + p.mood, 0) / mine.length;
    if (avg >= 70) st.progress.happy = (st.progress.happy || 0) + h;
    st.progress.health = Math.max(...mine.map(p => p.needs.health));
    st.progress.bond = Math.max(...mine.map(p => p.bond));
    st._acc = (st._acc || 0) + h; if (st._acc > .25) { st._acc = 0; checkChapter(); }
  }
  G.chapterGoals = function () {
    const st = G.s && G.s.story; if (!st) return [];
    const ch = D.STORIES[st.species].chapters[st.chapter]; if (!ch) return [];
    return ch.g.map(([type, n]) => ({ type, n, have: Math.min(n, Math.floor((st.progress[type] || 0) * 10) / 10) }));
  };
  function checkChapter() {
    const st = G.s.story; const story = D.STORIES[st.species]; const ch = story.chapters[st.chapter]; if (!ch) return;
    const goals = G.chapterGoals();
    if (goals.every(g => g.have >= g.n)) {
      G.s.coins += ch.r;
      st.chapter++; st.progress = {};
      if (st.chapter >= story.chapters.length) { st.done = true; PS.UI.storyDialog({ title: '🏆 Story Complete!', text: `You finished "${story.title}". ${D.SPECIES[st.species].icon} Thank you for caring so well. Try another animal's story from the menu!`, reward: ch.r }); }
      else PS.UI.storyDialog({ title: `Chapter ${st.chapter + 1}: ${story.chapters[st.chapter].t}`, text: story.chapters[st.chapter].s, reward: ch.r, prev: ch.t });
      G.save(); PS.UI.refreshHUD();
    }
    PS.UI.refreshStory && PS.UI.refreshStory();
  }

  /* ---------------- vet mode ---------------- */
  G.vet = { pet: null, case: null };
  PS.World.HAB.table = { type: 'table', c: new V3(0, .92, 60), r: .32 };
  PS.World.HAB.clinicTank = { type: 'aqua', min: new V3(-.38, 1.0, 59.8), max: new V3(.38, 1.25, 60.2), c: new V3(0, 1.1, 60) };
  G.vetNext = function (first) {
    if (G.vet.pet) { G.vet.pet.disposeModel(); G.vet.pet = null; }
    const weights = { cat: 5, dog: 6, bird: 3, fish: 2, hamster: 2, rat: 2, mouse: 1, chinchilla: 2, snake: 2, raccoon: 1, weasel: 2, possum: 1, deer: 1, squirrel: 1 };
    const sps = Object.keys(weights); let tot = 0; sps.forEach(s => tot += weights[s]); let r = Math.random() * tot, sp = 'dog';
    for (const s of sps) { r -= weights[s]; if (r <= 0) { sp = s; break; } }
    const pool = D.DISEASES.filter(d => d.sp.includes(sp));
    const dz = pool[Math.floor(Math.random() * pool.length)];
    const breeds = D.BREEDS[sp].filter(b => sp !== 'fish' || b.shape !== 'koi');
    const br = breeds[Math.floor(Math.random() * breeds.length)];
    const p = new PS.Pet({ name: D.PET_NAMES[Math.floor(Math.random() * D.PET_NAMES.length)], species: sp, breedId: br.id, ageDays: 5 + Math.random() * 40 });
    p.habitatKey = sp === 'fish' ? 'clinicTank' : 'table';
    if (sp === 'deer') p.ageDays = 2; // fawn-size so it fits the table
    p.sick = { id: dz.id, name: dz.name, sym: dz.sym, sev: 0 };
    p.needs.health = 60;
    p.pos.copy(p.hab.c);
    p.buildModel(PS.Q, PS.World.scene);
    G.vet.pet = p;
    PS.World.clinicTank.visible = sp === 'fish';
    G.vet.case = { sp, breed: br, dz, owner: D.OWNER_NAMES[Math.floor(Math.random() * D.OWNER_NAMES.length)], tests: {}, spent: 0, mins: 0,
      dxOptions: shuffle(Array.from(new Set(pool.map(d => d.id).concat(D.DISEASES.filter(d => !d.sp.includes(sp)).sort(() => Math.random() - .5).slice(0, 2).map(d => d.id))))) };
    const W = PS.World; W.controls.setTarget(p.focusPoint(), Math.max(.5, p.viewDist() * .9), .3, .3);
    PS.UI.refreshVet && PS.UI.refreshVet();
  };
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  G.vetTool = function (id) {
    const c = G.vet.case; if (!c || c.tests[id]) return;
    const tool = D.VET_TOOLS.find(t => t.id === id);
    if (G.s.coins < tool.cost) { G.toast('Not enough coins for that test.', 'warn'); return; }
    G.s.coins -= tool.cost; c.spent += tool.cost; c.mins += tool.mins;
    let txt = c.dz.f[id];
    const aquatic = c.sp === 'fish';
    if (!txt) {
      if (id === 'temp') txt = aquatic || c.sp === 'snake' ? `N/A — ${D.NORMAL_TEMP[c.sp]}` : `Normal (${D.NORMAL_TEMP[c.sp]}).`;
      else if (id === 'water') txt = (aquatic || c.sp === 'snake') ? 'Parameters within normal range.' : 'Not applicable for this patient.';
      else if (id === 'stetho' && aquatic) txt = 'Gill movement normal.';
      else txt = 'Within normal limits.';
    } else if (id === 'temp') txt += ` (normal ${D.NORMAL_TEMP[c.sp]})`;
    c.tests[id] = txt;
    if (G.vet.pet) PS.World.fx.spawn('spark', G.vet.pet.focusPoint(), 4, { size: .06 });
    PS.UI.refreshVet(); PS.UI.refreshHUD();
  };
  G.vetSubmit = function (dx, tx) {
    const c = G.vet.case; if (!c) return;
    const okDx = dx === c.dz.id, okTx = tx === c.dz.tx;
    const v = G.s.vet;
    let fee = 60 + (okDx ? 90 : 0) + (okTx ? 110 : 0);
    fee = Math.round(fee * (.7 + v.rep * .12)) + (okDx && okTx ? Math.max(0, 40 - c.mins) : 0);
    if (!okDx && !okTx) fee = 20;
    v.rep = Math.max(0, Math.min(5, v.rep + (okDx && okTx ? .35 : okDx || okTx ? .05 : -.45)));
    v.cases++; if (okDx && okTx) v.correct++; v.earned += fee; G.s.coins += fee;
    G.save();
    if (okDx && okTx && G.vet.pet) PS.World.fx.spawn('heart', G.vet.pet.focusPoint(), 8, { size: .1 });
    PS.UI.vetResult({ okDx, okTx, fee, dz: c.dz, txName: D.VET_TX[c.dz.tx] });
  };

  return G;
})();
