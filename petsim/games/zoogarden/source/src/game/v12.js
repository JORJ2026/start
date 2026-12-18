'use strict';
/* ===== v1.2 improvements: seasons, events, keeper level, vet career depth, decor, quality of life ===== */
const SEASONS = [['🌸', 'Spring', 14, [0.85, 1.05, 0.8]], ['☀️', 'Summer', 26, [1.0, 1.0, 0.85]], ['🍂', 'Autumn', 13, [1.25, 0.85, 0.5]], ['❄️', 'Winter', -2, [1.6, 1.6, 1.7]]];
function seasonOf(day) { return SEASONS[Math.floor(((day || 1) - 1) / 7) % 4]; }
const KEEPER_TITLES = ['Newbie Keeper', 'Pet Sitter', 'Animal Carer', 'Junior Keeper', 'Keeper', 'Senior Keeper', 'Head Keeper', 'Animal Whisperer', 'Wildlife Expert', 'Legendary Zookeeper'];
function keeperLevel(xp) { return Math.min(KEEPER_TITLES.length, 1 + Math.floor(Math.sqrt((xp || 0) / 25))); }
const WET_FOODS = ['wet_cat', 'bloodworms', 'smelt', 'fruitcup', 'greens', 'fruit_gecko', 'earthworms', 'bamboo', 'browse'];
const WATER_LOVERS = ['capybara', 'otter', 'frog', 'axolotl', 'deer', 'fish'];
const OUTDOOR_ENVS = ['pasture', 'garden', 'jungle'];
const SALE_CATS = ['food', 'toy', 'habitat', 'health', 'grocery'];
const DECOR = { wall: ['sage', 'cream', 'blue', 'rose', 'charcoal'], floor: ['oak', 'walnut', 'ash', 'ebony'], rug: ['persian', 'ocean', 'forest', 'sunset'], gravel: ['gravel', 'sand', 'black', 'pebble'], light: ['daylight', 'blue', 'sunset', 'plant'], substrate: ['soil', 'sand', 'moss'] };
ITEMS.push({ id: 'up_assist', cat: 'clinic', name: 'Hire a Vet Nurse', emoji: '🧑‍⚕️', price: 600, desc: 'Every exam is 20% faster.' }); ITEM_BY_ID.up_assist = ITEM_BY_ID.up_assist || ITEMS[ITEMS.length - 1];
const MusicFX = { t: 0, scale: [0, 2, 4, 7, 9, 12, 14], root: 220, step(g, dt) { if (!g.data.settings.music || !g.data.settings.sound) return; this.t -= dt; if (this.t > 0) return; this.t = rand(0.6, 1.6); AudioFX.init(g); if (!AudioFX.ctx) return; const n = pick(this.scale); const f = this.root * Math.pow(2, n / 12) * (Math.random() < 0.3 ? 2 : 1); AudioFX.tone(f, f * 0.999, rand(1.2, 2.4), 'sine', 0.018); if (Math.random() < 0.25) AudioFX.tone(f / 2, f / 2, 2.5, 'triangle', 0.012); } };
(() => {
  const P = Game.prototype;
  /* ---- season / outdoor / visual tweaks in preRender ---- */
  const _pre = P.preRender; P.preRender = function (sc, S2, dt) {
    _pre.call(this, sc, S2, dt); const S = this.state; const env = sc.env; const st = this.data.settings;
    if (env.outdoor && S && sc.kind === 'pet') {
      const se = seasonOf(S.day); const tint = se[3]; env.snowing = se[1] === 'Winter' && S.raining;
      if (!env._tinted) { env._tinted = true; env.root.traverse(n => { if (n.name === 'grass' && n.mat) n.mat._c0 = n.mat.color.slice(); if (n.name === 'foliage' && n.mat) n.mat._c0 = n.mat.color.slice(); }); env._ground = env.root.children[0]; if (env._ground && env._ground.mat) env._ground.mat._c0 = env._ground.mat.color.slice(); }
      env.root.traverse(n => { if ((n.name === 'grass' || n.name === 'foliage') && n.mat && n.mat._c0) { n.mat.color = n.mat._c0.map((c, i) => c * tint[i]); if (n.name === 'grass') n.mat.wind = S.raining ? 2.4 : 1; } });
      if (env._ground && env._ground.mat && env._ground.mat._c0) env._ground.mat.color = se[1] === 'Winter' ? [1.4, 1.45, 1.55] : env._ground.mat._c0;
      const h = S.hour; if (h > 4.5 && h < 8.5) S2.fogDen = (S2.fogDen || 0) + 0.035 * Math.sin((h - 4.5) / 4 * PI);
      for (const n of sc.rig.shells) n.mat.clear = S.raining ? 0.35 : 0;
    }
    if (sc.kind === 'pet' && sc.pet && sc.pet.id) {
      const p = sc.pet; const grow = 0.62 + 0.38 * Math.min(1, (p.age || 0) / 12); const k = grow * ((S && S.petScale) || 1); sc.rig.root.scl = [k, k, k];
      if (sc.rig.kind === 'quad') { const hab = habitatFor(sc.sp, sc.v); const T = p.habitat.temp; const a = sc.actor;
        if (hab.temp && T < hab.temp[0] - 1) { sc.rig.body.rot[0] += Math.sin(a.t * 45) * 0.025; if (Math.random() < 0.003) a.say('🥶'); }
        if (hab.temp && T > hab.temp[1] + 1 && sc.rig.jaw) { sc.rig.jaw.rot[2] = -0.35 - Math.abs(Math.sin(a.t * 9)) * 0.15; sc.rig.body.scl[1] = 1 + Math.sin(a.t * 9) * 0.02; if (Math.random() < 0.003) a.say('🥵'); } }
    }
    if (sc.ripples) for (const r of sc.ripples) { r.t += dt; const s = r.r0 * (1 + r.t * 3); r.node.scl = [s, 1, s]; r.node.mat.opacity = Math.max(0, 0.5 - r.t * 0.35); if (r.t > 1.5) { sc.env.root.remove(r.node); r.dead = true; } }
    if (sc.ripples) sc.ripples = sc.ripples.filter(r => !r.dead);
    MusicFX.step(this, dt);
  };
  const _post = P.postRender; P.postRender = function () {
    if (this.wantShot || this.wantCard) { try { const cv = this.R.canvas; const th = document.createElement('canvas'); const w = 200, h = Math.round(200 * cv.height / cv.width); th.width = w; th.height = h; th.getContext('2d').drawImage(cv, 0, 0, w, h);
      if (this.wantShot) { const al = this.data.album = this.data.album || []; const p = this.activePet(); al.unshift({ img: th.toDataURL('image/jpeg', 0.7), name: p ? p.name : '', at: Date.now() }); if (al.length > 12) al.length = 12; }
      if (this.wantCard) { this.wantCard = false; this.makeIdCard(cv); } } catch (e) { } }
    _post.call(this);
  };
  P.makeIdCard = function (frame) {
    const p = this.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const c = document.createElement('canvas'); c.width = 720; c.height = 420; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 720, 420); g.addColorStop(0, '#2a2140'); g.addColorStop(1, '#14304a'); x.fillStyle = g; x.fillRect(0, 0, 720, 420);
    x.save(); x.beginPath(); x.rect(24, 70, 300, 300); x.clip(); const s = Math.max(300 / frame.width, 300 / frame.height); x.drawImage(frame, 24 + (300 - frame.width * s) / 2, 70 + (300 - frame.height * s) / 2, frame.width * s, frame.height * s); x.restore();
    x.fillStyle = '#ffc66b'; x.font = 'bold 30px system-ui'; x.fillText('ZOO GARDEN · PET ID', 24, 48);
    x.fillStyle = '#fff'; x.font = 'bold 40px system-ui'; x.fillText(p.name + (p.sex === 'f' ? ' ♀' : ' ♂'), 350, 120); x.font = '22px system-ui'; x.fillStyle = '#cfd6e4';
    const tr = TRAITS[p.trait]; const lines = [sp.emoji + ' ' + v.name, 'Difficulty: ' + '★'.repeat(difficultyOf(p.sp, p.vi)), 'Personality: ' + (tr ? tr.label : '—'), 'Bond: ' + Math.round(p.bond) + ' (' + bondTitle(p.bond) + ')', 'Age: ' + p.age + ' days · ' + lifeStage(p).replace(/^\S+\s/, ''), 'Tricks: ' + (p.tricks || 0) + ' · Ribbons: ' + (p.ribbons || 0), 'Keeper: ' + KEEPER_TITLES[keeperLevel(this.data.keeperXP) - 1]];
    lines.forEach((l, i) => x.fillText(l, 350, 165 + i * 34));
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = p.name + '-id-card.png'; document.body.appendChild(a); a.click(); a.remove(); this.toast('🪪 ID card saved');
  };
  /* ---- per-second tick extras ---- */
  const _tick = P.tick; P.tick = function (dt) {
    this.data.playTime = (this.data.playTime || 0) + dt;
    const fired = (this._tk || 0) + dt >= 1; _tick.call(this, dt); if (!fired) return;
    const S = this.state; if (!S || this.mode === 'vet' || this.paused) return; const p = this.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp]; const sc = this.scene;
    const gh = (this.lastGH || 0) * 60; // game hours per second approx
    // outdoor temperature (#5) & weather moods (#28)
    for (const pp of S.pets) { const s2 = SPECIES_BY_ID[pp.sp]; if (!OUTDOOR_ENVS.includes(s2.env)) continue; const se = seasonOf(S.day); const out = se[2] + 5 * Math.sin((S.hour - 9) / 24 * TAU) - (S.raining ? 3 : 0); pp.habitat.temp += (out - pp.habitat.temp) * (S.owned.heater || S.owned.chiller ? 0.01 : 0.04);
      if (S.raining && !WATER_LOVERS.includes(s2.id)) pp.needs.fun = Math.max(0, pp.needs.fun - 0.05); if (S.raining && WATER_LOVERS.includes(s2.id)) pp.needs.fun = Math.min(100, pp.needs.fun + 0.03); }
    // buddies (#29)
    const counts = {}; S.pets.forEach(pp => counts[pp.sp] = (counts[pp.sp] || 0) + 1); for (const pp of S.pets) if (counts[pp.sp] > 1) pp.needs.social = Math.min(100, pp.needs.social + 0.04);
    // history (#31 #32)
    p._histT = (p._histT || 0) + gh; if (p._histT >= 1) { p._histT = 0; const h = p.hist = p.hist || { mood: [], weight: [] }; h.mood.push(Math.round(petMood(p))); h.weight.push(+p.weight.toFixed(3)); if (h.mood.length > 48) { h.mood.shift(); h.weight.shift(); } }
    // auto-care (#37)
    if (this.mode === 'sandbox' && S.autoCare) { const N = p.needs; if (N.hunger < 30 && sp.actions.includes('feed')) { const f = Object.keys(S.inv).find(id => S.inv[id] > 0 && ITEM_BY_ID[id] && ITEM_BY_ID[id].cat === 'food' && dietMatch(sp, sp.variants[p.vi], ITEM_BY_ID[id]) === 'ok') || pickFav(sp, sp.variants[p.vi]); if (f) this.doAction('feed', f); } if (N.thirst < 30 && sp.actions.includes('water')) this.doAction('water'); if (N.hygiene < 30 && sp.actions.includes('clean')) this.doAction('clean'); if (N.social < 30 && sp.actions.includes('pet')) this.doAction('pet'); if (N.fun < 30 && sp.actions.includes('play')) this.doAction('play', null); }
    // random events (#51-#54)
    const freq = this.data.settings.eventFreq ?? 1; if (freq > 0 && Math.random() < 0.0025 * freq * Math.max(0.2, S.speed)) this.randomEvent();
    if (S.powerCut && S.day * 24 + S.hour > S.powerCut) { S.powerCut = 0; this.toast('💡 Power is back on.', 'good'); }
    if (S.powerCut) for (const pp of S.pets) { pp.habitat.temp += (20 - pp.habitat.temp) * 0.03; }
    // audio extras (#94 #95)
    if (AudioFX.ctx && sc) { if (S.raining && sc.env.outdoor && Math.random() < 0.6) AudioFX.noise(0.9, 3000, 0.4, 0.02, 0, 'highpass'); if (sc.env.outdoor && S.hour > 5 && S.hour < 8 && Math.random() < 0.25) AudioFX.tone(2800 + Math.random() * 1500, 3800, 0.08, 'sine', 0.012); if (sc.env.outdoor && (S.hour > 21 || S.hour < 4) && Math.random() < 0.3) for (let i = 0; i < 3; i++) AudioFX.tone(4400, 4450, 0.04, 'square', 0.004, i * 0.06); }
  };
  P.randomEvent = function () {
    const S = this.state; const p = this.activePet(); if (!p) return; const r = Math.random();
    if (r < 0.35) { const opts = ITEMS.filter(i => (i.cat === 'food' && dietMatch(SPECIES_BY_ID[p.sp], SPECIES_BY_ID[p.sp].variants[p.vi], i) === 'ok') || i.cat === 'grocery'); const it = pick(opts.length ? opts : INGREDIENTS); S.inv[it.id] = (S.inv[it.id] || 0) + (it.qty || 1); this.toast(`🎁 Your neighbour dropped off a gift: ${it.emoji} ${it.name}!`, 'good'); }
    else if (r < 0.55) { if (S.powerCut) return; S.powerCut = S.day * 24 + S.hour + 2; this.toast('⚡ Power cut! Heaters and chillers are off for 2 hours. Keep an eye on the temperature.', 'warn'); }
    else if (r < 0.85) { p.needs.social = Math.min(100, p.needs.social + 20); const c = this.mode === 'sandbox' ? 0 : randi(15, 40); S.coins += c; this.toast(`👋 A visitor came to meet ${p.name}!${c ? ` They left a ${c} 🪙 donation.` : ''}`, 'good'); this.scene && this.ui.hearts(this.scene.actor); }
    else { const c = this.mode === 'sandbox' ? 0 : 25; S.coins += c; this.toast(`📰 ${p.name} was featured in the local newsletter!${c ? ' +25 🪙' : ''}`, 'good'); }
    this.addXP(3);
  };
  P.addXP = function (n) { const before = keeperLevel(this.data.keeperXP); this.data.keeperXP = (this.data.keeperXP || 0) + n; const after = keeperLevel(this.data.keeperXP); if (after > before) { this.toast(`🎖️ Keeper level ${after}: ${KEEPER_TITLES[after - 1]}!`, 'good'); this.ui && this.ui.confetti && this.ui.confetti(); } };
  /* ---- events → XP (#49) ---- */
  const _event = P.event; P.event = function (type, n = 1) { this.addXP({ feed: 1, play: 2, pet: 1, groom: 2, clean: 2, train: 3, walk: 3, cook: 4, vet: 3, homemade: 2, bath: 2 }[type] || 1); return _event.call(this, type, n); };
  /* ---- actions: toy/food boredom, wet food, insurance, bath bubbles, ripples, tip jar ---- */
  const _do = P.doAction; P.doAction = function (name, arg) {
    const p = this.activePet(); if (!p) return; const S = this.state; const sp = SPECIES_BY_ID[p.sp];
    const r = _do.call(this, name, arg);
    if (name === 'play' && arg) { p.toyLog = (p.toyLog || []).slice(-5); const same = p.toyLog.filter(t => t === arg).length; if (same >= 2) { p.needs.fun = Math.max(0, p.needs.fun - 6 * (same - 1)); this.toast(`${p.name} is getting bored of the ${ITEM_BY_ID[arg].name} — try a different toy!`); } else if (!p.toyLog.includes(arg) && p.toyLog.length >= 2) { p.needs.fun = Math.min(100, p.needs.fun + 6); } p.toyLog.push(arg); }
    if (name === 'feed' && arg && ITEM_BY_ID[arg]) { p.foodLog = (p.foodLog || []).slice(-6); const same = p.foodLog.filter(f => f === arg).length; if (same >= 4) { p.needs.fun = Math.max(0, p.needs.fun - 4); } else if (!p.foodLog.includes(arg)) p.needs.fun = Math.min(100, p.needs.fun + 3); p.foodLog.push(arg); if (WET_FOODS.includes(arg) || ITEM_BY_ID[arg].homemade) p.needs.thirst = Math.min(100, p.needs.thirst + 12);
      const sc = this.scene; if (sc && sc.env.type === 'aquarium') { const T = sc.env.tank; for (let i = 0; i < 3; i++) setTimeout(() => { if (!this.scene || this.scene !== sc) return; const n = new Node('ripple', sc.env.builder.mesh(gTorus(1, 0.04, 32, 4)), mat({ unlit: true, color: [0.85, 0.95, 1], transparent: true, opacity: 0.5, castShadow: false })); n.pos = [rand(-0.1, 0.1) * T.W, T.H * 0.921, rand(-0.1, 0.1) * T.D]; sc.env.root.add(n); (sc.ripples = sc.ripples || []).push({ node: n, t: 0, r0: T.W * 0.02 }); }, i * 250); } }
    if (name === 'bath' || name === 'dustbath') { const a = this.scene && this.scene.actor; for (let i = 0; i < 5; i++) setTimeout(() => this.ui.emote(a, name === 'bath' ? '🫧' : '💨', (i - 2) * 18), i * 120); }
    if (name === 'trick' && this.mode !== 'sandbox' && Math.random() < 0.35) { const c = randi(5, 15); S.coins += c; this.toast(`🫙 Someone dropped ${c} 🪙 in the tip jar!`); }
    return r;
  };
  const _vetCost = P.vetCost; P.vetCost = function (p) { const c = _vetCost.call(this, p); return this.state && this.state.insured ? Math.round(c / 2) : c; };
  /* ---- shopping: sale, loyalty (#41 #42) ---- */
  P.salePrice = function (it) { const S = this.state; if (!S || this.mode === 'sandbox') return it.price; const cat = SALE_CATS[Math.floor((S.day - 1) / 7) % SALE_CATS.length]; return it.cat === cat ? Math.max(1, Math.round(it.price * 0.75)) : it.price; };
  const _buy = P.buy; P.buy = function (id, n = 1) {
    const it = ITEM_BY_ID[id]; const S = this.state; if (!it) return false; const sp = this.salePrice(it);
    if (sp !== it.price && this.mode !== 'sandbox' && it.cat !== 'clinic') { const cost = sp * n; if (S.coins < cost) { this.toast('Not enough coins 🪙', 'warn'); return false; } S.coins += (it.price - sp) * n; }
    const ok = _buy.call(this, id, n); if (ok && this.mode !== 'sandbox') { S.stamps = (S.stamps || 0) + 1; if (S.stamps >= 10) { S.stamps = 0; S.coins += 25; this.toast('🎟️ Loyalty card full! +25 🪙', 'good'); } } return ok;
  };
  P.sell = function (id) { const it = ITEM_BY_ID[id]; const S = this.state; if (!it) return; const val = Math.max(1, Math.floor(it.price * 0.5 / Math.max(1, ['grocery'].includes(it.cat) ? 1 : (it.qty || 1)))); if (S.inv[id] > 0) S.inv[id]--; else if (S.owned[id]) { delete S.owned[id]; } else return; if (this.mode !== 'sandbox') S.coins += val; this.toast(`Sold ${it.name} for ${val} 🪙`); this.save(); };
  /* ---- new day: pet show, insurance premium, season, goals ---- */
  const _newDay = P.newDay; P.newDay = function () {
    const S = this.state; const prevSeason = seasonOf(S.day - 1)[1]; S.raining = false; _newDay.call(this);
    S.raining = Math.random() < (this.data.settings.rainChance ?? 0.3); if (this.scene && this.scene.env.outdoor) this.scene.env.setWeather(S.raining);
    const se = seasonOf(S.day); if (se[1] !== prevSeason) this.toast(`${se[0]} ${se[1]} has arrived!`, 'good');
    if (S.insured && (S.day % 7 === 1)) { if (S.coins >= 40) { S.coins -= 40; this.toast('🛡️ Pet insurance premium paid (40 🪙)'); } else { S.insured = false; this.toast('🛡️ Insurance lapsed (not enough coins).', 'warn'); } }
    if (S.day % 7 === 0 && S.pets.length) this.petShow();
  };
  P.petShow = function () {
    const S = this.state; const p = this.activePet(); if (!p) return; const score = petMood(p) * 0.4 + p.bond * 0.3 + p.needs.hygiene * 0.2 + (p.tricks || 0) * 5 + rand(-15, 15);
    const place = score > 85 ? 1 : score > 70 ? 2 : score > 55 ? 3 : 0; const prize = [0, 150, 80, 40][place];
    if (place) { p.ribbons = (p.ribbons || 0) + 1; if (this.mode !== 'sandbox') S.coins += prize; this.ui.confetti && this.ui.confetti(); }
    this.ui.modal(`<h2>🏆 Weekly Exotic Pet Show</h2><p>${esc(p.name)} the ${esc(SPECIES_BY_ID[p.sp].variants[p.vi].name)} entered the show.</p><div class="kv"><b>Judges' score</b><span>${Math.round(score)}/100</span><b>Result</b><span>${place ? ['', '🥇 Best in Show!', '🥈 Second place', '🥉 Third place'][place] : 'Highly commended 🎗️'}</span>${place && this.mode !== 'sandbox' ? `<b>Prize</b><span>${prize} 🪙</span>` : ''}</div><p class="pc-sub">Judges look at mood, bond, grooming and tricks.</p><button class="pri" data-a="closeModal">Hooray!</button>`);
  };
  const _genDaily = P.genDaily; P.genDaily = function () { _genDaily.call(this); };
  const _addPet = P.addPet; P.addPet = function (sp, vi, name) { const r = _addPet.call(this, sp, vi, name); const S = this.state; if (r && S.daily) { const ok = S.daily.goals.every(g => g.type === 'cook' || S.pets.every(pp => this.availableActions(pp).includes(g.type))); if (!ok && !S.daily.goals.some(g => g.prog > 0)) this.genDaily(); } return r; };
  P.rerollDaily = function () { const S = this.state; if (S.daily.rerolled === S.day) { this.toast('Already rerolled today.', 'warn'); return; } if (this.mode !== 'sandbox') { if (S.coins < 20) { this.toast('Rerolling costs 20 🪙', 'warn'); return; } S.coins -= 20; } this.genDaily(); S.daily.rerolled = S.day; };
  /* ---- offline catch-up (#30) ---- */
  const _start = P.startMode; P.startMode = function (mode, opts = {}) {
    const prev = !opts.fresh && this.data.slots[mode]; const r = _start.call(this, mode, opts); const S = this.state;
    if (prev && S && mode !== 'vet' && S.savedAt) { const hrs = Math.min(8, (Date.now() - S.savedAt) / 60000 * (24 / (this.data.settings.dayLen || 24))); if (hrs > 0.25) { const before = S.pets.map(p => Math.round(petMood(p))); for (const p of S.pets) simulatePet(p, hrs, { day: S.day, owned: S.owned, decayMul: 0.5, illness: false }); S.hour += hrs; while (S.hour >= 24) { S.hour -= 24; S.day++; } this.toast(`⏰ Welcome back! ${hrs.toFixed(1)} in-game hours passed while you were away.`, 'warn'); } }
    return r;
  };
  const _save = P.save; P.save = function () { if (this.state) this.state.savedAt = Date.now(); try { const prev = localStorage.getItem(SAVE_KEY); if (prev) localStorage.setItem(SAVE_KEY + '.bak', prev); } catch (e) { } _save.call(this); this.ui && this.ui.saved && this.ui.saved(); };
  /* ---- brush mode (#24) ---- */
  P.brushAt = function (x, y) { const sc = this.scene; if (!sc || !this.state || sc.kind !== 'pet') return false; const r = this.R.ray(x, y); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center); const rad = sc.rig.dims.radius + 0.01; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad; if (!(b * b - c >= 0 && -b > 0)) return false;
    const p = sc.pet; p.needs.hygiene = Math.min(100, p.needs.hygiene + 0.6); p.needs.social = Math.min(100, p.needs.social + 0.15); p.bond = Math.min(100, p.bond + 0.02); this._brushN = (this._brushN || 0) + 1; if (this._brushN % 12 === 0) { this.ui.emote(sc.actor, '✨'); if (this._brushN % 60 === 0) this.event('groom'); } return true; };
  /* ---- vet depth (#56-#70) ---- */
  const _newPatient = P.newPatient; P.newPatient = function () {
    const S = this.state, V = S.vet; V.queue = V.queue || [];
    const Pt = _newPatient.call(this);
    if (V.spec && Math.random() < 0.5) { const pool = speciesList(this.edition).filter(sp => sp.groups.includes(V.spec)); if (pool.length) { const sp = pick(pool); const conds = conditionsFor(sp).filter(c => c.id !== 'poisoning'); if (conds.length) { Pt.sp = sp.id; Pt.vi = randi(0, sp.variants.length - 1); const c = pick(conds); Pt.cond = c.id; const others = shuffleArr(conds.filter(x => x.id !== c.id)).slice(0, 7); while (others.length < 7) { const x = pick(CONDITIONS); if (x.id !== c.id && !others.includes(x) && x.id !== 'poisoning') others.push(x); } Pt.dxAll = [c, ...others]; Pt.exams = EXAMS.filter(e => (!e.aquatic || sp.aquatic) && (!e.needs || S.owned[e.needs])).map(e => e.id); const wrong = shuffleArr(CONDITIONS.filter(x => x.tx !== c.tx)).slice(0, 3).map(x => x.tx); Pt.txOpts = shuffleArr([c.tx, ...wrong]); Pt.specBonus = true; } } }
    const nOpt = { intern: 4, resident: 6, specialist: 8 }[V.level || 'resident']; const correct = COND_BY_ID[Pt.cond]; let pool = (Pt.dxAll || Pt.dx.map(id => COND_BY_ID[id])).filter(c => c.id !== correct.id); while (pool.length < nOpt - 1) { const x = pick(CONDITIONS); if (x.id !== correct.id && !pool.includes(x) && x.id !== 'poisoning') pool.push(x); } Pt.dx = shuffleArr([correct, ...shuffleArr(pool).slice(0, nOpt - 1)]).map(c => c.id);
    Pt.stress = Pt.emergency ? 30 : 10;
    while (V.queue.length < 3) { const sp = pick(speciesList(this.edition)); V.queue.push({ sp: sp.id, vi: randi(0, sp.variants.length - 1) }); }
    const nx = V.queue.shift(); if (!Pt.specBonus && nx && SPECIES_BY_ID[nx.sp]) { const sp = SPECIES_BY_ID[nx.sp]; const conds = conditionsFor(sp).filter(c => c.id !== 'poisoning'); if (conds.length && !Pt.emergency) { Pt.sp = nx.sp; Pt.vi = clamp(nx.vi, 0, sp.variants.length - 1); const c = pick(conds); Pt.cond = c.id; let pl = shuffleArr(conds.filter(x => x.id !== c.id)); while (pl.length < nOpt - 1) { const x = pick(CONDITIONS); if (x.id !== c.id && !pl.includes(x) && x.id !== 'poisoning') pl.push(x); } Pt.dx = shuffleArr([c, ...pl.slice(0, nOpt - 1)]).map(x => x.id); const wrong = shuffleArr(CONDITIONS.filter(x => x.tx !== c.tx)).slice(0, 3).map(x => x.tx); Pt.txOpts = shuffleArr([c.tx, ...wrong]); Pt.exams = EXAMS.filter(e => (!e.aquatic || sp.aquatic) && (!e.needs || S.owned[e.needs])).map(e => e.id); const v = vitalsFor(sp); Pt.vitals = { hr: v[0] == null ? null : lerp(v[0], v[1], 0.5), rr: lerp(v[2], v[3], 0.5), temp: v[4] == null ? null : lerp(v[4], v[5], 0.5), ref: v }; } }
    while (V.queue.length < 3) { const sp = pick(speciesList(this.edition)); V.queue.push({ sp: sp.id, vi: randi(0, sp.variants.length - 1) }); }
    if (Pt.emergency && this.data.settings.sound) { AudioFX.init(this); for (let i = 0; i < 4; i++) { AudioFX.tone(700, 1000, 0.25, 'square', 0.025, i * 0.5); AudioFX.tone(1000, 700, 0.25, 'square', 0.025, i * 0.5 + 0.25); } }
    return Pt;
  };
  const _runExam = P.runExam; P.runExam = function (id) {
    const S = this.state, Pt = S.vet.patient; if (!Pt || Pt.done.includes(id)) return; const t0 = Pt.time; _runExam.call(this, id);
    if (S.owned.up_assist) Pt.time = t0 + Math.round((Pt.time - t0) * 0.8);
    Pt.stress = (Pt.stress || 0) + ({ xray: 18, blood: 22, skin: 15, otoscope: 12, ultrasound: 10, palpation: 8, thermometer: 10 }[id] || 5);
    if (Pt.stress >= 100) { Pt.stress = 60; S.vet.rep = clamp(S.vet.rep - 0.15, 0.5, 5); Pt.bitten = true; this.toast(`🦷 Ouch! ${Pt.name} was too stressed and bit you. Calm patients before more tests. (−reputation)`, 'bad'); }
    if (id === 'stethoscope' && this.data.settings.sound && Pt.vitals && Pt.vitals.hr) { AudioFX.init(this); const iv = 60 / Math.min(400, Pt.vitals.hr); for (let i = 0; i < Math.min(12, 3 / iv); i++) { AudioFX.tone(70, 50, 0.08, 'sine', 0.12, i * iv); AudioFX.tone(60, 45, 0.06, 'sine', 0.08, i * iv + iv * 0.3); } }
  };
  P.calmPatient = function () { const S = this.state, Pt = S.vet.patient; if (S.coins < 5) { this.toast('A calming treat costs 5 🪙', 'warn'); return; } S.coins -= 5; Pt.stress = Math.max(0, (Pt.stress || 0) - 30); this.toast(`🍬 ${Pt.name} calms down.`); };
  const _treat = P.treat; P.treat = function (tx) {
    const S = this.state, V = S.vet, Pt = V.patient; const r = _treat.call(this, tx);
    if (Pt.specBonus) { const b = Math.round(r.pay * 0.25); S.coins += b; V.earned += b; r.pay += b; }
    const stars5 = clamp((r.dxOK ? 2 : 0) + (r.txOK ? 1.5 : 0) + (Pt.time <= 40 ? 1 : 0) + ((Pt.stress || 0) < 50 ? 0.5 : 0) - (Pt.bitten ? 1 : 0), 0, 5); r.sat = Math.round(stars5);
    V.history = V.history || []; V.history.unshift({ name: Pt.name, sp: Pt.sp, cond: Pt.cond, diag: Pt.diag, ok: r.dxOK && r.txOK, pay: r.pay, sat: r.sat }); if (V.history.length > 20) V.history.length = 20;
    if (!r.dxOK) { const m = this.data.caseMiss = this.data.caseMiss || {}; m[Pt.cond] = (m[Pt.cond] || 0) + 1; }
    if (r.dxOK && r.txOK && Math.random() < 0.4) setTimeout(() => this.toast(`💌 Thank-you note from ${Pt.owner}: "${esc(Pt.name)} is doing so much better. You're the best vet in town!"`, 'good'), 1800);
    this.addXP(r.dxOK && r.txOK ? 6 : 2); return r;
  };
  P.vetQuiz = function () {
    const seen = Object.keys(this.data.casebook || {}).filter(id => COND_BY_ID[id] && Object.keys(COND_BY_ID[id].f).length); if (seen.length < 2) { this.toast('Diagnose at least 2 different conditions to unlock quizzes.', 'warn'); return null; }
    const c = COND_BY_ID[pick(seen)]; const opts = shuffleArr([c, ...shuffleArr(CONDITIONS.filter(x => x.id !== c.id && x.id !== 'poisoning')).slice(0, 3)]); return { c, opts };
  };
})();
