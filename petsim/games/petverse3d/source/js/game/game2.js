/* PetVerse 3D v2 — new game systems layered on top of PS.Game:
 * stats, daily quests, achievements, journal, weather & seasons, birthdays, alerts, tricks & training,
 * treats, walks, call / go-here, quick-care, selling, daily sale, messes, vet hints/encyclopedia/timer,
 * story trophies & item rewards, save export/import. */
(function () {
  const G = PS.Game, D = PS.data, W = PS.World;
  const V3 = THREE.Vector3;
  G.settings = Object.assign({ vol: .7, sfx: .8, amb: .35, mute: false, uiScale: 1, sens: 1, invertY: false, fpsCap: 0, dynRes: false, dayLen: 1, weatherOn: true, alerts: true, sort: 'none', storiesDone: [], seenHelp: false, autoFollow: true }, G.settings);

  function ensure() {
    const s = G.s; if (!s) return;
    s.stats = Object.assign({ fed: 0, played: 0, cooked: 0, vets: 0, petted: 0, cleaned: 0, tricks: 0, quests: 0, messes: 0, birthdays: 0, photos: 0, rainPlay: 0, walks: 0, adopted: 0, treats: 0, earned: 0, trickTips: {} }, s.stats || {});
    s.ach = s.ach || {}; s.log = s.log || []; s.weather = s.weather || { type: 'sunny', until: 0 };
    s.vet = Object.assign({ seen: [], streak: 0 }, s.vet || {});
  }
  G.ensure = ensure;
  G.logEvent = function (msg) { if (!G.s || G.s.mode === 'menu') return; ensure(); G.s.log.unshift({ d: G.day, h: Math.floor(G.hour), m: msg }); if (G.s.log.length > 80) G.s.log.length = 80; };
  const baseToast = G.toast; G.toast = (m, k) => { baseToast(m, k); if (k === 'good' || k === 'bad' || k === 'warn') G.logEvent(String(m).replace(/<[^>]+>/g, '')); };

  /* ---------------- names ---------------- */
  G.randomName = function (sp) { const pool = (D.NAMES_BY_SP[sp] || []).concat(D.PET_NAMES); const used = new Set(G.pets.map(p => p.name)); const free = pool.filter(n => !used.has(n)); return (free.length ? free : pool)[Math.floor(Math.random() * (free.length || pool.length))]; };
  const baseUnique = G.uniqueName; G.uniqueName = () => baseUnique();
  const baseAdd = G.addPet;
  G.addPet = function (species, breedId, opts) {
    opts = opts || {}; if (!opts.name) opts.name = G.randomName(species);
    const p = baseAdd(species, breedId, opts);
    if (G.s && G.s.mode !== 'menu') { ensure(); if (!opts.silent) G.s.stats.adopted++; p.adoptedDay = G.day; }
    return p;
  };

  /* ---------------- stats + quests via emit ---------------- */
  const baseEmit = G.emit;
  const STAT = { feed: 'fed', play: 'played', cook: 'cooked', vet: 'vets', pet: 'petted', clean: 'cleaned', train: null, trick: null, treat: 'treats', walk: 'walks', mess: 'messes' };
  G.emit = function (type, pet, n) {
    if (G.s && G.s.mode !== 'menu') {
      ensure(); const k = STAT[type]; if (k && !['fed', 'played', 'cooked', 'vets'].includes(k)) G.s.stats[k] = (G.s.stats[k] || 0) + (n || 1);
      const q = G.s.quests; if (q) q.list.forEach(x => { if (!x.done && x.type === type) { x.have = Math.min(x.n, x.have + (n || 1)); if (x.have >= x.n) { x.done = true; G.s.coins += x.reward; G.s.stats.quests++; G.toast(`📋 Daily quest complete: ${x.text} (+${x.reward} 🪙)`, 'good'); PS.Audio && PS.Audio.chime(); PS.UI.refreshHUD(); } } });
    }
    const before = G.s && G.s.story ? G.s.story.chapter : -1;
    baseEmit(type, pet, n);
    storyRewards(before);
  };
  function newQuests() {
    const T = D.QUEST_TEMPLATES.slice().sort(() => Math.random() - .5).slice(0, 3);
    G.s.quests = { day: G.day, list: T.map(([type, text, [a, b]]) => { const n = a + Math.floor(Math.random() * (b - a + 1)); return { type, n, have: 0, text: text.replace('{n}', n), reward: 40 + n * 12, done: false }; }) };
  }
  function storyRewards(before) {
    const st = G.s && G.s.story; if (!st) return;
    if (before >= 0 && st.chapter > before) {
      const food = D.ITEMS.filter(i => (i.cat === 'food') && i.species.includes(st.species));
      const pick = food[Math.floor(Math.random() * food.length)];
      if (pick) { G.s.inventory[pick.id] = (G.s.inventory[pick.id] || 0) + 3; G.toast(`🎁 Chapter reward: ${pick.icon} ${pick.name} ×3`, 'good'); }
    }
    if (st.done && !G.settings.storiesDone.includes(st.species)) { G.settings.storiesDone.push(st.species); G.saveSettings(); }
  }

  /* ---------------- achievements ---------------- */
  function achStats() {
    const s = G.s, st = s.stats;
    return Object.assign({}, st, { petCount: G.pets.length, speciesCount: new Set(G.pets.map(p => p.species)).size, maxBond: Math.max(0, ...G.pets.map(p => p.bond)), vetCorrect: s.vet.correct || 0,
      storiesDone: G.settings.storiesDone.length, coins: s.mode === 'sandbox' ? 0 : s.coins, day: G.day, hasPrimate: G.pets.some(p => p.species === 'ape' || p.species === 'monkey'), hasHorse: G.pets.some(p => p.species === 'horse') });
  }
  G.checkAchievements = function () {
    if (!G.s || G.s.mode === 'menu') return; ensure();
    const st = achStats();
    for (const [id, icon, name, desc, fn] of D.ACHIEVEMENTS) {
      if (G.s.ach[id]) continue;
      let ok = false; try { ok = fn(st); } catch (e) { }
      if (ok) { G.s.ach[id] = G.day; if (G.s.mode !== 'sandbox') G.s.coins += 50; G.toast(`🏆 Achievement unlocked: ${icon} <b>${name}</b> — ${desc}${G.s.mode !== 'sandbox' ? ' (+50 🪙)' : ''}`, 'good'); PS.Audio && PS.Audio.chime(); }
    }
  };

  /* ---------------- weather & seasons ---------------- */
  G.season = () => Math.floor((G.day - 1) / 7) % 4;
  function rollWeather() {
    const S = D.SEASONS[G.season()]; const w = S.weather; let tot = 0; for (const k in w) tot += w[k];
    let r = Math.random() * tot, pick = 'sunny'; for (const k in w) { r -= w[k]; if (r <= 0) { pick = k; break; } }
    if (!G.settings.weatherOn) pick = 'sunny';
    const prev = G.s.weather.type;
    G.s.weather = { type: pick, until: G.s.minutes + (3 + Math.random() * 6) * 60 };
    if (prev !== pick && G.s.mode !== 'vet') G.toast(`${D.WEATHER[pick].icon} The weather turns ${D.WEATHER[pick].name.toLowerCase()}.`);
  }
  G.setWeather = function (type) { ensure(); G.s.weather = { type, until: G.s.minutes + 6 * 60 }; };

  /* ---------------- birthdays & alerts ---------------- */
  G.birthday = function (p) {
    if (!G.s || G.s.mode === 'menu') return; ensure(); G.s.stats.birthdays++;
    const gift = G.s.mode === 'story' ? 50 : 0; G.s.coins += gift;
    if (p.model) { W.fx.spawn('heart', p.focusPoint(), 10, { size: .12, spread: .8 }); W.fx.spawn('star', p.focusPoint(), 10, { size: .12, spread: .8 }); }
    p.needs.fun = 100; p.bond = Math.min(100, p.bond + 5);
    G.toast(`🎂 Happy birthday, ${p.name}! ${Math.round(p.ageDays)} days old.${gift ? ' +' + gift + ' 🪙 from the neighbours' : ''}`, 'good');
  };
  const NEED_NAME = { hunger: 'hungry 🍖', thirst: 'thirsty 💧', energy: 'exhausted ⚡', hygiene: 'dirty 🧼', fun: 'bored 🎾', social: 'lonely 💞', health: 'in poor health ❤️' };
  G.alert = function (p, k) { if (!G.settings.alerts || !G.s || G.s.mode === 'menu') return; G.toast(`⚠️ ${p.S.icon} ${p.name} is ${NEED_NAME[k]}!`, 'warn'); };

  /* ---------------- extra actions ---------------- */
  const baseAction = G.action;
  G.canWalk = p => !!(p.S.walkable || ['dog', 'fox', 'ape'].includes(p.species)) && p.hab.type === 'yard';
  G.action = function (p, kind, arg) {
    if (!p || !p.model) return;
    ensure();
    const busy = () => { if (p.queue) { G.toast(`${p.name} is busy.`); return true; } if (p.state === 'sleep') { G.toast(`${p.name} is asleep.`); return true; } return false; };
    const td = p.traitDef;
    switch (kind) {
      case 'train': {
        if (busy()) return;
        const list = D.TRICKS[p.species] || []; const next = list.find(t => !p.tricks.includes(t));
        if (!list.length) { G.toast(`${p.S.plural} can't really learn tricks — try enrichment instead.`); return; }
        if (!next) { G.toast(`${p.name} already knows every trick! Use ⭐ Perform.`); return; }
        if (p.needs.energy < 15) { G.toast(`${p.name} is too tired to train.`); return; }
        p.command('trick', { trick: next, onDone: () => {
          let chance = Math.min(.9, (.3 + p.bond / 180 - p.diff * .03) * (td.trainMul || 1));
          if (arg && arg.hit != null) chance = arg.hit ? Math.min(.97, chance + .55) : chance * .25;
          p.needs.energy = Math.max(0, p.needs.energy - 6); p.needs.fun = Math.min(100, p.needs.fun + 6);
          if (Math.random() < chance) {
            p.trickProg[next] = (p.trickProg[next] || 0) + 1;
            if (p.trickProg[next] >= 3) { p.tricks.push(next); G.s.stats.tricks++; G.toast(`🎓 ${p.name} learned <b>${next}</b>!`, 'good'); PS.Audio && PS.Audio.chime(); }
            else G.toast(`🎓 Good ${p.name}! "${next}" ${p.trickProg[next]}/3`);
            p.bond = Math.min(100, p.bond + 2);
          } else G.toast(`🤔 ${p.name} didn't get "${next}" this time. (Higher bond helps.)`);
          G.emit('train', p); PS.UI.refreshPanel();
        } });
        break;
      }
      case 'trick': {
        if (busy()) return;
        if (!p.tricks.length) { G.toast(`${p.name} hasn't learned any tricks yet — use 🎓 Train.`); return; }
        const tr = arg || p.tricks[Math.floor(Math.random() * p.tricks.length)];
        p.command('trick', { trick: tr, onDone: () => {
          p.needs.fun = Math.min(100, p.needs.fun + 8); p.needs.social = Math.min(100, p.needs.social + 5);
          let tip = 0; const key = p.id + ':' + G.day; G.s.stats.trickTips[key] = G.s.stats.trickTips[key] || 0;
          if (G.s.mode === 'story' && G.s.stats.trickTips[key] < 5) { tip = 5 + Math.floor(p.bond / 20); G.s.stats.trickTips[key]++; G.s.coins += tip; }
          W.fx.spawn('star', p.focusPoint(), 5, { size: .1 });
          G.toast(`⭐ ${p.name} performed <b>${tr}</b>!${tip ? ` Neighbours tipped ${tip} 🪙` : ''}`);
          G.emit('trick', p); PS.UI.refreshHUD();
        } });
        break;
      }
      case 'treat': {
        if (busy()) return;
        const id = Object.keys(G.s.inventory).find(i => { const it = G.itemDef(i); return it && G.s.inventory[i] > 0 && (it.treat || (it.meal && D.RECIPES.find(r => 'meal_' + r.id === i && r.treat))) && it.species.includes(p.species); });
        if (!id) { G.toast(`No treats for ${p.S.plural.toLowerCase()} — buy some in the store.`); return; }
        const it = G.itemDef(id); G.s.inventory[id]--; if (G.s.inventory[id] <= 0) delete G.s.inventory[id];
        p.command('treat', { onDone: () => { for (const k in it.effects) if (p.needs[k] != null) p.needs[k] = Math.max(0, Math.min(100, p.needs[k] + it.effects[k])); p.bond = Math.min(100, p.bond + 3 * (td.bondMul || 1)); p.weight = Math.min(1.7, p.weight + .01); W.fx.spawn('heart', p.focusPoint(), 3, { size: .1 }); G.emit('treat', p); } });
        break;
      }
      case 'walk': {
        if (busy()) return;
        if (!G.canWalk(p)) { G.toast(`${p.S.plural} don't go on walks.`); return; }
        if (p.needs.energy < 20) { G.toast(`${p.name} is too tired for a walk.`); return; }
        p.command('walk', { onDone: () => {
          const rain = W.x.weather === 'rain';
          p.needs.fun = Math.min(100, p.needs.fun + 22); p.needs.social = Math.min(100, p.needs.social + 12); p.needs.energy = Math.max(0, p.needs.energy - 15); p.needs.hygiene = Math.max(0, p.needs.hygiene - (rain ? 18 : 5));
          p.weight = Math.max(.75, p.weight - .05); p.bond = Math.min(100, p.bond + 3 * (td.bondMul || 1)); if (rain) G.s.stats.rainPlay++;
          G.toast(`🚶 Lovely walk with ${p.name}!${rain ? ' (Muddy paws…)' : ''}`); G.emit('walk', p);
        } });
        break;
      }
      case 'call': case 'goHere': {
        if (p.queue) { G.toast(`${p.name} is busy.`); return; }
        if (p.state === 'sleep') p.wake();
        if (p.hab.type !== 'yard' && p.hab.type !== 'pen') { G.toast(`${p.name} stays in their habitat.`); return; }
        let dest = arg;
        if (!dest) { const t = W.controls.target.clone(); const c = W.camera.position; dest = new V3(t.x + (c.x - t.x) * .25, 0, t.z + (c.z - t.z) * .25); }
        p.command('call', { dest: dest.clone().setY(0), onDone: () => { if (kind === 'call') { p.needs.social = Math.min(100, p.needs.social + 4); W.fx.spawn('heart', p.focusPoint(), 2, { size: .08 }); } } });
        break;
      }
      default: {
        const before = p.queue;
        baseAction(p, kind, arg);
        if (p.queue && p.queue !== before && p.queue.onDone) {
          const od = p.queue.onDone;
          p.queue.onDone = () => {
            od();
            if (kind === 'feed') {
              const it = G.itemDef(arg) || {};
              if (arg === p.favFood) { p.needs.fun = Math.min(100, p.needs.fun + 12); G.toast(`😍 ${p.name} LOVES ${it.name}! (favourite food)`); }
              if (td.foodFun) p.needs.fun = Math.min(100, p.needs.fun + td.foodFun);
              if (it.vitC || ['pepper', 'kale', 'meal_gp_vitc', 'gppellet', 'strawberry'].includes(arg)) p.vitC = 0;
            }
            if (kind === 'play') { if (td.playMul) p.needs.fun = Math.min(100, p.needs.fun + 10 * (td.playMul - 1)); if (W.x.weather === 'rain' && p.hab.type === 'yard') G.s.stats.rainPlay++; p.weight = Math.max(.75, p.weight - .02); }
            if (kind === 'pet' && td.petMul) p.needs.social = Math.min(100, p.needs.social + 15 * (td.petMul - 1));
            if (td.bondMul && ['feed', 'play', 'pet'].includes(kind)) p.bond = Math.min(100, p.bond + 2 * (td.bondMul - 1));
            if (kind === 'groom' || kind === 'clean') G.emit('cleanStat', p);
            PS.UI.refreshPanel();
          };
        }
      }
    }
    PS.UI.refreshPanel();
  };
  G.careAll = function () {
    let fed = 0, watered = 0, missing = 0;
    for (const p of G.pets) {
      if (!p.model || p.queue || p.state === 'sleep') continue;
      if (p.needs.hunger < 70) {
        const list = G.edibleFor(p).filter(x => x.ok && !x.toxic && !x.it.treat);
        if (list.length) { G.action(p, 'feed', list[0].id); fed++; continue; } else missing++;
      }
      if (!p.S.noWater && p.needs.thirst < 70 && !p.queue) { G.action(p, 'water'); watered++; }
    }
    G.toast(`🧺 Quick care: fed ${fed}, watered ${watered}.${missing ? ` ${missing} pet(s) had no suitable food!` : ''}`, missing ? 'warn' : 'good');
  };

  /* ---------------- economy: sale, bulk, selling ---------------- */
  G.salePrice = function (it) { if (!G.s || G.s.mode === 'sandbox') return 0; ensure(); if (!G.s.sale || G.s.sale.day !== G.day) { const pool = D.ITEMS.filter(i => i.price >= 8); G.s.sale = { day: G.day, id: pool[Math.floor(Math.random() * pool.length)].id }; } return G.s.sale.id === it.id ? Math.round(it.price * .7) : it.price; };
  G.buy = function (id, qty) {
    const it = D.ITEM[id]; qty = qty || 1;
    const durable = it.cat === 'toy' || it.cat === 'habitat' || it.consumable === false;
    if (durable) qty = 1;
    const cost = G.salePrice(it) * qty;
    if (G.s.coins < cost) { G.toast('Not enough coins 🪙 — work a shift, do daily quests or complete story chapters.', 'warn'); return false; }
    if (durable && G.owns(id)) { G.toast(`You already own ${it.name}.`); return false; }
    G.s.coins -= cost;
    if (durable) G.s.owned[id] = 1; else G.s.inventory[id] = (G.s.inventory[id] || 0) + (it.uses || 1) * qty;
    G.emit('buy', null, qty); G.syncHabitatProps();
    G.toast(`🛍️ Bought ${it.icon} ${it.name}${qty > 1 ? ' ×' + qty : ''}${cost < it.price * qty ? ' (on sale!)' : ''}`, 'good');
    PS.Audio && PS.Audio.click();
    PS.UI.refreshHUD(); G.save(); return true;
  };
  G.sell = function (id, all) {
    const it = G.itemDef(id); if (!it || !G.count(id)) return;
    const n = all ? G.count(id) : 1; const each = it.meal ? 10 : Math.max(1, Math.floor((it.price || 4) / (it.uses || 1) * .5));
    G.s.inventory[id] -= n; if (G.s.inventory[id] <= 0) delete G.s.inventory[id];
    if (G.s.mode !== 'sandbox') G.s.coins += each * n;
    G.toast(`💱 Sold ${it.icon} ${it.name} ×${n} for ${each * n} 🪙`); PS.UI.refreshHUD();
  };

  /* ---------------- messes ---------------- */
  G.cleanMess = function (m) { W.removeMess(m); ensure(); if (G.s.mode === 'story') G.s.coins += 2; G.emit('mess', null); PS.Audio && PS.Audio.click(); };

  /* ---------------- vet extras ---------------- */
  const baseVetNext = G.vetNext;
  G.vetNext = function (first) { baseVetNext(first); if (G.vet.case) { G.vet.case.t0 = performance.now(); G.vet.case.hint = null; } };
  G.vetHint = function () {
    const c = G.vet.case; if (!c) return;
    const useful = Object.keys(c.dz.f).filter(k => !c.tests[k]);
    if (!useful.length) { G.toast('🩺 You already ran every test that shows something abnormal.'); return; }
    G.s.vet.rep = Math.max(0, G.s.vet.rep - .1);
    const t = D.VET_TOOLS.find(x => x.id === useful[0]); c.hint = t.id;
    G.toast(`💡 Senior vet: "Try the ${t.icon} ${t.name}." (−0.1 reputation)`); PS.UI.refreshVet(); PS.UI.refreshHUD();
  };
  const baseSubmit = G.vetSubmit;
  G.vetSubmit = function (dx, tx) {
    const c = G.vet.case; ensure();
    const secs = c && c.t0 ? (performance.now() - c.t0) / 1000 : 999;
    if (c && !G.s.vet.seen.includes(c.dz.id)) G.s.vet.seen.push(c.dz.id);
    const ok = c && dx === c.dz.id && tx === c.dz.tx;
    G.s.vet.streak = ok ? (G.s.vet.streak || 0) + 1 : 0;
    baseSubmit(dx, tx);
    if (ok && secs < 75) { const b = Math.round(40 * (1 - secs / 75)) + 5; G.s.coins += b; G.toast(`⏱️ Fast diagnosis bonus: +${b} 🪙 (${Math.round(secs)} s)`, 'good'); }
    if (ok && G.s.vet.streak % 3 === 0) { G.s.coins += 50; G.toast(`🔥 ${G.s.vet.streak}-case streak! +50 🪙`, 'good'); }
    if (G.s.vet.cases % 5 === 0) G.toast(`📊 Shift summary: ${G.s.vet.correct}/${G.s.vet.cases} fully correct · earned ${G.s.vet.earned} 🪙 · reputation ${G.s.vet.rep.toFixed(1)}★`, 'good');
  };

  /* ---------------- save export / import ---------------- */
  G.exportSave = function () {
    G.save(); const data = JSON.stringify({ app: 'PetVerse3D', v: 2, save: G.s, settings: G.settings }, null, 1);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = 'PetVerse3D-save-day' + G.day + '.json'; document.body.appendChild(a); a.click(); a.remove();
  };
  G.importSave = function (file) {
    const r = new FileReader();
    r.onload = () => { try { const j = JSON.parse(r.result); if (!j.save || !j.save.mode) throw new Error('bad file'); localStorage.setItem('petverse3d_save_v1', JSON.stringify(j.save)); PS.main.start(() => G.load()); G.toast('📂 Save imported!', 'good'); } catch (e) { G.toast('That file is not a PetVerse save.', 'bad'); } };
    r.readAsText(file);
  };

  /* ---------------- tick wrapper ---------------- */
  const baseTick = G.tick; let achT = 0;
  G.tick = function (dt) {
    if (!G.s) return;
    baseTick(dt * (G.s.mode === 'menu' ? 1 : (G.settings.dayLen || 1)));
    if (G.s.mode === 'menu') { W.x.weather = 'sunny'; return; }
    ensure();
    if (!G.s.quests || G.s.quests.day !== G.day) { if (G.s.quests && G.s.mode !== 'vet') G.toast('📋 New daily quests are ready!'); newQuests(); }
    if (G.s.minutes >= G.s.weather.until) rollWeather();
    W.x.weather = G.s.mode === 'vet' ? 'sunny' : G.s.weather.type; W.x.season = G.season();
    achT += dt; if (achT > 2) { achT = 0; G.checkAchievements(); }
    PS.Audio && PS.Audio.ambience(dt);
  };
  const baseNew = G.newGame; G.newGame = function (mode, opts) { baseNew(mode, opts); ensure(); newQuests(); rollWeather(); G.s.weather.type = 'sunny'; G.logEvent(`Started a new ${mode} game.`); };
  const baseLoad = G.load; G.load = function () { const ok = baseLoad(); ensure(); return ok; };
})();
