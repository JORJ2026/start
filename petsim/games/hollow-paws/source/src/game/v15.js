/* Hollow Paws Release 1 — attributes, beds, wardrobe, toy emporium. */
(function (HP) {
  const UI = HP.ui, A = UI.A, X = HP.X, esc = HP.esc, $ = (s, r) => (r || document).querySelector(s);
  const S0 = () => HP.game.S;
  const clamp = HP.clamp;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const say = (m, k) => UI.toast(m, k);

  /* ================= ATTRIBUTES ================= */
  const BASE = {
    cat: { affection: -10, curiosity: 25, cleanliness: 30, laziness: 20, playfulness: 10, nocturnal: 10, stubbornness: 15, patience: -5 },
    dog: { affection: 30, loyalty: 35, sociability: 30, playfulness: 25, energy: 15, appetite: 20, intelligence: 10, aggression: -10, jealousy: 15, vocal: 15 },
    raccoon: { curiosity: 35, mischief: 40, intelligence: 15, nocturnal: 30, cleanliness: 10, greed: 25 }, weasel: { energy: 30, curiosity: 25, boldness: 25, mischief: 25, aggression: 15, playfulness: 20 },
    possum: { laziness: 20, fearfulness: 20, nocturnal: 30, boldness: -15, patience: 10 }, deer: { fearfulness: 35, boldness: -20, sociability: 15, vocal: -15 },
    bird: { vocal: 35, intelligence: 15, sociability: 20, curiosity: 15, energy: 10, cleanliness: 10 }, squirrel: { energy: 25, curiosity: 25, greed: 30, fearfulness: 15, mischief: 15 },
    mouse: { fearfulness: 25, curiosity: 20, energy: 10, sociability: 15, boldness: -15 }, rat: { intelligence: 25, sociability: 30, affection: 15, curiosity: 20, cleanliness: 15, loyalty: 10 },
    fish: { laziness: 10, intelligence: -20, vocal: -45, affection: -30, appetite: 15 }, hamster: { nocturnal: 35, energy: 20, greed: 30, sociability: -30, fearfulness: 10 },
    snake: { patience: 30, laziness: 25, vocal: -40, affection: -20, appetite: -10 }, chinchilla: { cleanliness: 25, fearfulness: 20, energy: 15, nocturnal: 20 },
    bat: { nocturnal: 45, sociability: 25, vocal: 15, fearfulness: 10 }, tarantula: { patience: 40, laziness: 30, vocal: -45, intelligence: -20, affection: -35, aggression: 10 },
    scorpion: { patience: 35, aggression: 25, vocal: -40, affection: -35, boldness: 20 }, wolf: { loyalty: 30, sociability: 25, boldness: 20, vocal: 20, aggression: 20, nocturnal: 15 },
    hyena: { sociability: 30, vocal: 40, boldness: 25, aggression: 20, greed: 20, intelligence: 10 }, chimp: { intelligence: 35, sociability: 30, mischief: 30, curiosity: 30, aggression: 10, jealousy: 20 },
    ape: { intelligence: 25, patience: 20, boldness: 15, affection: 10, laziness: 10 }, monkey: { mischief: 35, curiosity: 30, sociability: 25, energy: 25, vocal: 20, intelligence: 15 },
    sqmonkey: { energy: 35, vocal: 30, sociability: 30, curiosity: 25, mischief: 20 }, lemur: { sociability: 30, playfulness: 25, laziness: 10, vocal: 20, curiosity: 15 },
    fox: { curiosity: 30, mischief: 30, intelligence: 15, nocturnal: 20, fearfulness: 10, vocal: 10 }, skunk: { boldness: 25, patience: 10, nocturnal: 30, stubbornness: 20, cleanliness: 10 },
    hedgehog: { nocturnal: 35, fearfulness: 20, laziness: 15, aggression: -5 }, bear: { aggression: 20, appetite: 35, laziness: 25, boldness: 25, stubbornness: 20, patience: 10, greed: 25 },
    owl: { nocturnal: 45, patience: 30, intelligence: 15, vocal: 10, laziness: 15, boldness: 10 }
  };
  const AT = HP.AT = {
    ensure(p) {
      if (p.attr) return p.attr;
      const v = HP.Pet.variety(p), r = HP.rng(HP.hash(p.id + '|attr')), b = BASE[p.sp] || {}, o = {};
      HP.ATTRS.forEach((a) => { o[a.id] = 50 + (b[a.id] || 0) + Math.round((r() - 0.5) * 44); });
      o.aggression += Math.round(v.aggr * 55 - 10); o.boldness += Math.round(v.aggr * 20);
      if (v.strain && v.strain.id === 'blood') { o.nocturnal += 15; o.aggression += 10; } if (v.strain && v.strain.id === 'feral') { o.boldness += 10; o.mischief += 8; }
      if (v.diff >= 4) o.stubbornness += 8;
      HP.ATTRS.forEach((a) => { o[a.id] = clamp(Math.round(o[a.id]), 2, 98); });
      return (p.attr = o);
    },
    get(p, id) { return this.ensure(p)[id]; },
    d(p, id) { return (this.ensure(p)[id] - 50) / 50; },
    words(p) { const o = this.ensure(p); return HP.ATTRS.map((a) => [a, o[a.id]]).sort((x, y) => Math.abs(y[1] - 50) - Math.abs(x[1] - 50)).slice(0, 3).map(([a, v]) => (v >= 50 ? a.hi : a.lo)); }
  };
  const aliveCount = () => S0().pets.filter((p) => !p.ghost).length;
  const styleOf = (p) => Object.values(p.outfit || {}).reduce((s, id) => s + ((HP.COSTUME[id] || {}).style || 0), 0);

  const baseMods = X.mods.bind(X);
  X.mods = function (p) {
    const m = baseMods(p), S = S0(); if (!S || !p.sp) return m;
    const d = (id) => AT.d(p, id);
    m.food *= 1 + 0.25 * d('appetite'); m.energy *= clamp(1 - 0.18 * d('laziness') + 0.12 * d('energy'), 0.6, 1.5); m.clean *= 1 - 0.25 * d('cleanliness');
    m.bond *= 1 + 0.3 * d('affection') + 0.12 * d('loyalty'); m.play *= 1 + 0.4 * d('playfulness') + 0.1 * d('energy'); m.picky *= 1 + 0.5 * d('stubbornness');
    if (m.aggr) m.aggr *= Math.max(0.1, 1 + 0.6 * d('aggression') - 0.2 * d('patience')); m.ill *= 1 - 0.12 * d('boldness');
    const night = S.hour < 6 || S.hour >= 20; m.mood *= night ? 1 - 0.2 * d('nocturnal') : 1 + 0.15 * d('nocturnal');
    const alone = aliveCount() <= 1; m.mood *= alone ? 1 + 0.15 * Math.max(0, d('sociability')) : 1 - 0.08 * d('sociability');
    m.mood *= 1 - Math.min(0.1, styleOf(p) / 500);
    return m;
  };

  /* jealousy, fear, greed, intelligence */
  let jealT = 0;
  const jealous = (pet) => { const S = S0(); if (!S || !pet) return; S.pets.forEach((o) => { if (o === pet || o.ghost || o.sleeping || AT.get(o, 'jealousy') < 65 || o.s.bond < 25 || Math.random() < 0.5) return; o.s.mood = Math.max(0, o.s.mood - 4); if (performance.now() - jealT > 25000) { jealT = performance.now(); say(`💚 ${o.name} glares at ${pet.name}…`); } }); };
  ['fed', 'pet', 'played', 'groomed'].forEach((ev) => HP.events.on(ev, (d) => jealous(d && d.pet)));
  const scare = HP.game.scareEvent.bind(HP.game);
  HP.game.scareEvent = function (a) { const r = scare(a); const S = S0(); if (S) S.pets.forEach((p) => { if (p.ghost) return; const f = AT.get(p, 'fearfulness'), b = AT.get(p, 'boldness'); if (f > 70) p.s.mood = Math.max(0, p.s.mood - 6); if (b > 70) p.s.mood = Math.min(100, p.s.mood + 2); }); return r; };
  const feed0 = HP.Pet.feed.bind(HP.Pet);
  HP.Pet.feed = function (p, key) { const r = feed0(p, key); const it = HP.ITEMS[key]; if (r && r.ok && it && (it.m || 0) >= 6 && AT.get(p, 'greed') > 60) p.s.mood = Math.min(100, p.s.mood + 3); return r; };
  const trick0 = X.trick.bind(X);
  X.trick = function (p, id) { const r = trick0(p, id); if (AT.get(p, 'intelligence') > 62) p.s.bond = Math.min(100, p.s.bond + 1); return r; };

  /* hourly behaviours */
  const hourly0 = X.hourly.bind(X);
  X.hourly = function () {
    hourly0(); const S = S0(); if (!S) return;
    S.pets.forEach((p) => {
      if (p.ghost || p.sleeping) return; const e = HP.game.ents.get(p.id);
      if (AT.get(p, 'curiosity') > 72 && Math.random() < 0.05) { const c = 3 + Math.floor(Math.random() * 8); S.money += c; say(`🔍 ${p.name} dug up ${c} coins.`, 'good'); }
      if (AT.get(p, 'mischief') > 70 && Math.random() < 0.06) {
        const k = Object.keys(S.inv).find((x) => HP.ITEMS[x] && HP.ITEMS[x].cat === 'food' && S.inv[x] > 1);
        if (k && Math.random() < 0.6) { S.inv[k]--; p.s.mood = Math.min(100, p.s.mood + 6); say(`😈 ${p.name} swiped a ${HP.ITEMS[k].name}!`); } else { S.money += 4; say(`😈 ${p.name} left you a shiny gift (+4 coins).`, 'good'); }
      }
      if (AT.get(p, 'vocal') > 75 && Math.random() < 0.25 && e && HP.audio) HP.audio.voice(HP.SPECIES[p.sp].voice, HP.X.pitch ? HP.X.pitch(p) : 1);
    });
  };
  /* live behaviour: speed, idling, seeking affection */
  let bt = 0;
  const frame0 = X.frame.bind(X);
  X.frame = function (dt, t) {
    frame0(dt, t); bt -= dt; syncBeds(dt);
    if (bt > 0 || !HP.game.running || !S0() || (HP.act && HP.act.cur)) return; bt = 1.5;
    S0().pets.forEach((p) => {
      const e = HP.game.ents.get(p.id); if (!e || !e.obj || p.ghost || e.script) return;
      if (!e._bw) e._bw = e.walkSpeed; const en = AT.d(p, 'energy'), pl = AT.d(p, 'playfulness');
      e.walkSpeed = e._bw * clamp(1 + 0.25 * en + 0.1 * pl, 0.6, 1.5);
      e.aiBias = 0.2 * AT.d(p, 'laziness') - 0.15 * AT.d(p, 'curiosity') - 0.1 * en;
      if (AT.get(p, 'affection') > 72 && !p.sleeping && e.plan !== 'fish' && e.plan !== 'bat' && !(e.act) && e.ai.mode !== 'flyto' && Math.random() < 0.06 && p.s.bond > 30) {
        const c = HP.gfx.cam.target; e.ai.mode = 'walk'; e.ai.target = v3(c.x + (Math.random() - 0.5) * 2, 0, c.z + (Math.random() - 0.5) * 2); e.ai.run = false;
      }
    });
  };

  /* ================= BEDS ================= */
  const bedGroup = new THREE.Group(); bedGroup.name = 'beds'; let bedsAdded = false, syncT = 0; const bedMeshes = new Map();
  const spotFor = (i) => { const Y = HP.world.YARD; const x = Y.x0 + 15 + (i % 5) * 2.4, z = Y.z0 + 1.8 + Math.floor(i / 5) * 2.8; return v3(x, HP.world.groundAt ? HP.world.groundAt(x, z) : 0, z); };
  function bedOf(p) { return p && p.bed && HP.BED[p.bed] && (S0().beds || {})[p.bed] ? HP.BED[p.bed] : null; }
  HP.v15 = {
    bedTarget(e) { const p = e.pet, S = S0(); if (!S || e.opts.clinic || !bedOf(p) || ['fish', 'bat'].includes(e.plan) || p.ghost) return null; const i = S.pets.indexOf(p); return i < 0 ? null : spotFor(i); }
  };
  function syncBeds(dt) {
    const S = S0(); if (!HP.gfx.scene) return;
    if (!bedsAdded) { HP.gfx.scene.add(bedGroup); bedsAdded = true; }
    bedGroup.visible = !!(HP.game.running && !HP.vet.active && S);
    syncT -= dt; if (syncT > 0 || !S) return; syncT = 0.8;
    const live = new Set();
    S.pets.forEach((p, i) => {
      const b = bedOf(p), e = HP.game.ents.get(p.id); if (!b || !e || !e.obj || ['fish', 'bat'].includes(e.plan)) return; live.add(p.id);
      const sc = clamp(e.length * 1.25, 0.45, 3.2), cur = bedMeshes.get(p.id);
      if (!cur || cur.bed !== b.id || Math.abs(cur.sc - sc) > 0.05) {
        if (cur) { bedGroup.remove(cur.m); HP.disposeObj(cur.m); }
        const m = HP.bedMesh(b); m.scale.setScalar(sc); bedGroup.add(m); bedMeshes.set(p.id, { m, bed: b.id, sc });
      }
      const spot = spotFor(i), c = bedMeshes.get(p.id); c.m.position.copy(spot);
    });
    bedMeshes.forEach((c, id) => { if (!live.has(id)) { bedGroup.remove(c.m); HP.disposeObj(c.m); bedMeshes.delete(id); } });
  }
  const tick0 = HP.Pet.tick.bind(HP.Pet);
  HP.Pet.tick = function (p, h, ctx) {
    const was = p.s.energy, r = tick0(p, h, ctx);
    if (p.sleeping && !p.ghost) { const b = bedOf(p); if (b) { p.s.energy = Math.min(100, p.s.energy + (b.comfort - 1) * 14 * h); p.s.mood = Math.min(100, p.s.mood + b.mood * 0.12 * h); if (b.heal) p.s.health = Math.min(100, p.s.health + b.heal * 0.9 * h); if (b.warm && p.s.health < 100 && ctx && ctx.heat) p.s.health = Math.min(100, p.s.health + 0.5 * b.warm * h); } }
    return r;
  };

  /* ================= CATALOGUES ================= */
  const PAGE = 18;
  const ST = { toys: { page: 0, q: '', a: 'fit', b: 'all', sort: 'price' }, beds: { page: 0, q: '', a: 'all', b: 'all', sort: 'price' }, cos: { page: 0, q: '', a: 'all', b: 'all', sort: 'price', slot: 'all', own: 'all' } };
  const money = (n) => (S0().mode === 'sandbox' && S0().sandbox.infinite ? 'free' : HP.money(n));
  const price = (n) => Math.max(1, Math.round(n * (1 - (HP.X2 ? HP.X2.discount() : 0))));
  const pay = (n) => HP.game.spend(n);
  const opt = (arr, cur) => arr.map(([v, l]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`).join('');
  const sel = (key, f, arr, cur, label) => `<label class="meta">${label} <select data-i="cat" data-k="${key}" data-f="${f}" style="width:auto">${opt(arr, cur)}</select></label>`;
  function frame(title, key, total, controls, cards, kind) {
    const st = ST[key], pages = Math.max(1, Math.ceil(total / PAGE));
    st.page = clamp(st.page, 0, pages - 1);
    UI.openModal(title, `<div class="tabs">${controls}<input type="search" placeholder="Search…" value="${esc(st.q)}" data-i="cat" data-k="${key}" data-f="q" style="flex:1;min-width:140px"></div>
      <div class="meta" style="margin:4px 0 8px">${total} results · page ${st.page + 1}/${pages}</div>
      <div class="list">${cards || '<div class="empty">Nothing matches.</div>'}</div>
      <div class="tabs" style="margin-top:10px;justify-content:center"><button class="btn small ghost" data-a="catPage" data-v="${key}:-1">◀ Prev</button><button class="btn small ghost" data-a="catPage" data-v="${key}:1">Next ▶</button></div>`, kind || 'catalog');
  }
  const slice = (key, arr) => arr.slice(ST[key].page * PAGE, ST[key].page * PAGE + PAGE);
  const reopen = { toys: () => A.toys(), beds: () => A.beds(), cos: () => A.wardrobe() };
  A.catPage = (v) => { const [k, d] = v.split(':'); ST[k].page = Math.max(0, ST[k].page + parseInt(d, 10)); reopen[k](); const b = $('#mbody'); if (b) b.scrollTop = 0; };
  UI.I.cat = (val, el) => {
    const k = el.dataset.k, f = el.dataset.f, st = ST[k]; st[f] = val; st.page = 0;
    if (f === 'q') { clearTimeout(UI._cq); UI._cq = setTimeout(() => { reopen[k](); const s = $('[data-f=q]'); if (s) { s.focus(); s.setSelectionRange(val.length, val.length); } }, 250); } else reopen[k]();
  };

  /* ---- toys ---- */
  const toyList = () => {
    const st = ST.toys, p = HP.game.selected(), q = st.q.toLowerCase();
    let l = Object.entries(HP.ITEMS).filter(([, it]) => it.cat === 'toy' && (it.gen || it.laser));
    l = l.filter(([, it]) => (st.a === 'fit' ? !p || it.fits === '*' || it.fits.includes(p.sp) : st.a === 'laser' ? it.laser : st.a === 'all' ? true : it.grp === st.a));
    if (st.b !== 'all') l = l.filter(([, it]) => String(it.tier) === st.b);
    if (q) l = l.filter(([, it]) => it.name.toLowerCase().includes(q));
    const so = { price: (a, b) => a[1].price - b[1].price, mood: (a, b) => b[1].m - a[1].m, name: (a, b) => a[1].name.localeCompare(b[1].name) }[st.sort];
    return l.sort(so);
  };
  A.toys = () => {
    const st = ST.toys, S = S0(), l = toyList(), p = HP.game.selected();
    const cards = slice('toys', l).map(([k, it]) => {
      const fit = !p || it.fits === '*' || it.fits.includes(p.sp), owned = S.inv[k], pr = price(it.price);
      const tag = it.fits === '*' ? 'any pet' : it.fits.slice(0, 4).map((s) => HP.SPECIES[s].one).join(', ') + (it.fits.length > 4 ? '…' : '');
      return `<div class="item ${fit ? 'ok' : ''}"><h4>${it.icon} ${esc(it.name)}</h4><div class="meta">${esc(it.desc)}</div><div><span class="tag ${fit ? 'good' : ''}">${esc(tag)}</span><span class="tag">😊 +${it.m}</span><span class="tag">⚡ ${it.e}</span><span class="tag">💞 +${it.b}</span>${it.laser ? `<span class="tag bad">🔴 ${esc(it.pattern)}</span>` : ''}</div>
        <div class="row"><span class="price">${money(pr)}</span><span class="grow"></span>${owned ? '<span class="tag good">owned</span>' : `<button class="btn small" data-a="catBuy" data-v="toys|${k}">Buy</button>`}</div></div>`;
    }).join('');
    frame(`🧸 Toy Emporium <small style="color:var(--gold)">💰 ${S.sandbox && S.sandbox.infinite && S.mode === 'sandbox' ? '∞' : HP.money(S.money)}</small>`, 'toys', l.length,
      sel('toys', 'a', [['fit', p ? 'For ' + p.name : 'All'], ['all', 'Everything'], ['laser', '🔴 Laser pointers'], ...Object.keys(HP.TOY_GROUPS).map((g) => [g, cap(g)]), ['legend', 'Legendary']], st.a, 'Show') + sel('toys', 'b', [['all', 'Any tier'], ['0', 'Plain'], ['1', 'Cursed'], ['2', 'Haunted'], ['3', 'Gilded'], ['4', 'Spectral'], ['5', 'Bloodstained / legend']], st.b, 'Tier') + sel('toys', 'sort', [['price', 'Price'], ['mood', 'Mood'], ['name', 'Name']], st.sort, 'Sort'), cards);
  };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /* ---- beds ---- */
  A.beds = () => {
    const st = ST.beds, S = S0(), p = HP.game.selected(); S.beds = S.beds || {}; const q = st.q.toLowerCase();
    let l = HP.BEDS.filter((b) => (st.a === 'all' || b.type === st.a) && (st.b === 'all' || b.mat === st.b) && (!q || b.name.toLowerCase().includes(q)) && (st.own !== 'own' || S.beds[b.id]));
    const so = { price: (a, b) => a.price - b.price, comfort: (a, b) => b.comfort - a.comfort, mood: (a, b) => b.mood - a.mood, name: (a, b) => a.name.localeCompare(b.name) }[st.sort]; l = l.sort(so);
    const users = (id) => S.pets.filter((x) => x.bed === id).length;
    const cards = slice('beds', l).map((b) => {
      const owned = S.beds[b.id], mine = p && p.bed === b.id;
      return `<div class="item ${mine ? 'ok' : ''}"><h4>${b.icon} ${esc(b.name)}</h4><div class="meta"><span class="sw" style="background:${b.c1}"></span> <span class="sw" style="background:${b.c2}"></span> ${esc(b.mat)} ${esc((HP.BED_TYPES.find((t) => t.id === b.type) || {}).name)}</div>
        <div><span class="tag good">😴 ×${b.comfort.toFixed(2)} rest</span><span class="tag">😊 +${b.mood}</span>${b.warm ? `<span class="tag">🔥 warm ${b.warm}</span>` : ''}${b.heal ? '<span class="tag good">❤️ heals</span>' : ''}</div>
        <div class="row"><span class="price">${owned ? 'owned' : money(price(b.price))}</span>${users(b.id) ? `<span class="meta">in use ×${users(b.id)}</span>` : ''}<span class="grow"></span>${owned ? (p ? `<button class="btn small ${mine ? 'on' : ''}" data-a="bedUse" data-v="${b.id}">${mine ? 'Remove' : 'Use for ' + esc(p.name)}</button>` : '') : `<button class="btn small" data-a="catBuy" data-v="beds|${b.id}">Buy</button>`}</div></div>`;
    }).join('');
    ST.beds.own = ST.beds.own || 'all';
    frame(`🛏️ Bed Shop <small style="color:var(--gold)">${p ? esc(p.name) + ': ' + (bedOf(p) ? esc(bedOf(p).name) : 'no bed') : ''}</small>`, 'beds', l.length,
      sel('beds', 'a', [['all', 'All types'], ...HP.BED_TYPES.map((t) => [t.id, t.name])], st.a, 'Type') + sel('beds', 'b', [['all', 'All materials'], ...HP.BED_MATS.map((m) => [m, m])], st.b, 'Material') + sel('beds', 'own', [['all', 'All'], ['own', 'Owned only']], st.own, 'Show') + sel('beds', 'sort', [['price', 'Price'], ['comfort', 'Comfort'], ['mood', 'Mood'], ['name', 'Name']], st.sort, 'Sort'), cards);
  };
  A.bedUse = (id) => { const p = HP.game.selected(); if (!p) return; p.bed = p.bed === id ? null : id; const e = HP.game.ents.get(p.id); if (e) e.inBed = false; HP.game.save(); say(p.bed ? `🛏️ ${p.name} now sleeps in the ${HP.BED[id].name}.` : `${p.name} has no bed.`, 'good'); A.beds(); };
  /* ---- wardrobe ---- */
  A.wardrobe = () => {
    const st = ST.cos, S = S0(), p = HP.game.selected(); S.wardrobe = S.wardrobe || {}; const q = st.q.toLowerCase();
    if (!p) { say('Select a pet first.', 'bad'); return; }
    if (['spider', 'scorpion'].includes(HP.SPECIES[p.sp].plan)) { say(`${p.name} has too many legs for clothes.`, 'bad'); return; }
    let l = HP.COSTUMES.filter((c) => (st.slot === 'all' || c.slot === st.slot) && (st.b === 'all' || String(c.rarity) === st.b) && (st.a === 'all' || c.name.startsWith(st.a + ' ')) && (!q || c.name.toLowerCase().includes(q)) && (st.own !== 'own' || S.wardrobe[c.id]));
    const so = { price: (a, b) => a.price - b.price, style: (a, b) => b.style - a.style, name: (a, b) => a.name.localeCompare(b.name) }[st.sort]; l = l.sort(so);
    const worn = Object.values(p.outfit || {});
    const cards = slice('cos', l).map((c) => {
      const owned = S.wardrobe[c.id], on = worn.includes(c.id);
      return `<div class="item ${on ? 'ok' : ''}"><h4>${c.icon} ${esc(c.name)}</h4><div class="meta"><span class="sw" style="background:${c.c1}"></span> <span class="sw" style="background:${c.c2}"></span> ${esc(HP.SLOTS[c.slot][1])}</div>
        <div><span class="tag ${c.rarity >= 3 ? 'good' : ''}">${HP.RARITY[c.rarity]}</span><span class="tag">✨ style ${c.style}</span>${c.glow ? '<span class="tag">glows</span>' : ''}</div>
        <div class="row"><span class="price">${owned ? 'owned' : money(price(c.price))}</span><span class="grow"></span>${owned ? `<button class="btn small ${on ? 'on' : ''}" data-a="wear" data-v="${c.id}">${on ? 'Remove' : 'Wear'}</button>` : `<button class="btn small" data-a="catBuy" data-v="cos|${c.id}">Buy</button>`}</div></div>`;
    }).join('');
    const slots = [['all', '🧺', 'All'], ...Object.entries(HP.SLOTS).map(([k, v]) => [k, v[0], v[1]])].map(([k, i, n]) => `<button class="btn small ${st.slot === k ? 'on' : 'ghost'}" data-a="cosSlot" data-v="${k}">${i} ${n}</button>`).join('');
    const full = (['quad', 'bird', 'bat'].includes(HP.SPECIES[p.sp].plan)) ? '' : '<div class="meta">This body shape only wears head items.</div>';
    frame(`👗 Wardrobe — ${esc(p.name)} <small style="color:var(--gold)">style ✨ ${styleOf(p)}</small>`, 'cos', l.length,
      `<div class="tabs" style="width:100%">${slots}</div>` + sel('cos', 'b', [['all', 'Any rarity'], ...HP.RARITY.map((r, i) => [String(i), r])], st.b, 'Rarity') + sel('cos', 'a', [['all', 'Any palette'], ...HP.COSTUME_PALETTES.map((x) => [x, x])], st.a, 'Palette') + sel('cos', 'own', [['all', 'All'], ['own', 'Owned only']], st.own, 'Show') + sel('cos', 'sort', [['price', 'Price'], ['style', 'Style'], ['name', 'Name']], st.sort, 'Sort') + `<button class="btn small ghost" data-a="cosClear">Remove all</button><button class="btn small" data-a="cosRandom">🎲 Random look</button>` + full, cards);
  };
  A.cosSlot = (v) => { ST.cos.slot = v; ST.cos.page = 0; A.wardrobe(); };
  const rebuild = (p) => { const e = HP.game.ents.get(p.id); if (e) e.rebuild(); };
  A.wear = (id) => { const p = HP.game.selected(), c = HP.COSTUME[id]; if (!p || !c) return; p.outfit = p.outfit || {}; if (p.outfit[c.slot] === id) delete p.outfit[c.slot]; else p.outfit[c.slot] = id; rebuild(p); HP.game.save(); HP.audio && HP.audio.coin(); A.wardrobe(); };
  A.cosClear = () => { const p = HP.game.selected(); if (!p) return; p.outfit = {}; rebuild(p); HP.game.save(); A.wardrobe(); };
  A.cosRandom = () => { const p = HP.game.selected(), S = S0(); if (!p) return; const own = HP.COSTUMES.filter((c) => S.wardrobe[c.id]); if (!own.length) { say('Buy some costumes first.', 'bad'); return; } p.outfit = {}; own.sort(() => Math.random() - 0.5).forEach((c) => { if (!p.outfit[c.slot] && Math.random() < 0.7) p.outfit[c.slot] = c.id; }); rebuild(p); HP.game.save(); A.wardrobe(); };
  /* ---- buying ---- */
  A.catBuy = (v) => {
    const [k, id] = v.split('|'), S = S0();
    if (k === 'toys') { if (HP.game.buy(id)) { say(`🧸 Bought ${HP.ITEMS[id].name}.`, 'good'); A.toys(); } return; }
    const o = k === 'beds' ? HP.BED[id] : HP.COSTUME[id]; if (!o) return;
    if (!pay(price(o.price))) { say('Not enough coins.', 'bad'); return; }
    if (k === 'beds') { (S.beds = S.beds || {})[id] = 1; const p = HP.game.selected(); if (p && !p.bed) { p.bed = id; } HP.audio && HP.audio.coin(); say(`🛏️ ${o.name} bought${p && p.bed === id ? ' and given to ' + p.name : ''}.`, 'good'); HP.game.save(); A.beds(); }
    else { (S.wardrobe = S.wardrobe || {})[id] = 1; const p = HP.game.selected(); if (p) { p.outfit = p.outfit || {}; if (!p.outfit[o.slot]) { p.outfit[o.slot] = id; rebuild(p); } } HP.audio && HP.audio.coin(); say(`👗 ${o.name} bought.`, 'good'); HP.game.save(); A.wardrobe(); }
  };

  /* ---- attributes screen ---- */
  A.attrs = () => {
    const p = HP.game.selected(); if (!p) { say('Select a pet first.', 'bad'); return; }
    const o = AT.ensure(p), rows = HP.ATTRS.map((a) => { const v = o[a.id]; return `<div class="item"><h4>${a.icon} ${a.name} <span class="tag ${v >= 70 ? 'good' : v <= 30 ? 'bad' : ''}">${v >= 50 ? a.hi : a.lo}</span></h4><div class="bar"><div class="t" style="height:8px;position:relative"><i style="width:${v}%;background:${v >= 50 ? 'var(--blood2)' : 'var(--ghost)'}"></i></div></div><div class="meta" style="display:flex;justify-content:space-between"><span>${a.lo}</span><b>${v}</b><span>${a.hi}</span></div><div class="meta">${esc(a.fx)}</div></div>`; }).join('');
    UI.openModal(`🧬 ${esc(p.name)} — Personality`, `<div class="meta" style="margin-bottom:8px">Twenty traits shape how ${esc(p.name)} acts: its needs, moods, choices and reactions. They come from species, breed and strain, plus a random streak. Most stand out: <b>${AT.words(p).join(', ')}</b>.</div><div class="list">${rows}</div>`, 'attrs');
  };

  /* ================= UI wiring ================= */
  // shop's toy tab keeps the original toys; the Emporium has the 500 new ones
  const os = UI.openStore.bind(UI); UI.openStore = function () { os(); if (this.storeTab === 'toy') { const l = $('#mbody .list'); if (l) l.insertAdjacentHTML('afterbegin', `<div class="item ok"><h4>🧸 Toy Emporium</h4><div class="meta">500+ more toys including laser pointers for cats.</div><div class="row"><span class="grow"></span><button class="btn small" data-a="toys">Open</button></div></div>`); } };
  const picker0 = UI.picker.bind(UI);
  UI.picker = function (kind) {
    const S = S0(); if (kind === 'play') { S.inv.laser = S.inv.laser || 1; }
    if (kind === 'acc') return A.wardrobe();
    picker0(kind);
    if (kind === 'play') { const l = $('#mbody .list'); if (l) l.insertAdjacentHTML('afterbegin', `<div class="item ok"><h4>🧸 More toys</h4><div class="meta">Browse 500+ toys, lasers included.</div><div class="row"><span class="grow"></span><button class="btn small" data-a="toys">Toy Emporium</button></div></div>`); }
  };
  // info panel: personality line
  const info0 = UI.info.bind(UI);
  UI.info = function () { info0(); const p = HP.game.selected(), b = $('#mbody'); if (p && b) b.insertAdjacentHTML('afterbegin', `<div class="tabs"><button class="btn small" data-a="attrs">🧬 Personality: ${esc(AT.words(p).join(', '))}</button>${bedOf(p) ? `<span class="tag">🛏️ ${esc(bedOf(p).name)}</span>` : ''}${styleOf(p) ? `<span class="tag">✨ style ${styleOf(p)}</span>` : ''}</div>`); };
  // hub entries
  const hub0 = A.hub; A.hub = function () { hub0(); const l = $('#mbody .list'); if (l) l.insertAdjacentHTML('afterbegin', [['toys', '🧸', 'Toy Emporium', '500+ toys and laser pointers'], ['beds', '🛏️', 'Bed Shop', '500 beds; pets sleep in them in the yard'], ['wardrobe', '👗', 'Wardrobe', '500 costumes, bows and accessories'], ['attrs', '🧬', 'Personality', '20 traits that change how your pet acts']].map(([a, i, t, d]) => `<div class="item"><h4>${i} ${t}</h4><div class="meta">${d}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="${a}">Open</button></div></div>`).join('')); };
  A.dress = A.wardrobe;
})(window.HP);
