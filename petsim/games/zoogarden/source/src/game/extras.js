'use strict';
/* ===== v1.1 gameplay extensions: achievements, daily goals, vet career upgrades, audio, camera tools ===== */
const DATA_VERSION = 2;
/* ---------- achievements (#63) ---------- */
const ACHIEVEMENTS = [
  ['first_pet', '🐣', 'New Family', 'Adopt your first animal', g => g.gs('adopt') >= 1],
  ['fed_50', '🍽️', 'Head Chef', 'Feed your animals 50 times', g => g.gs('feed') >= 50],
  ['chef', '👩‍🍳', 'Home Cook', 'Cook 5 home-made recipes', g => g.gs('cook') >= 5],
  ['chef_master', '🧑‍🍳', 'Master Chef', 'Cook 20 home-made recipes', g => g.gs('cook') >= 20],
  ['bff', '💞', 'Soulmates', 'Reach bond 85 with any animal', g => g.allPets().some(p => p.bond >= 85)],
  ['collector', '🏡', 'Full House', 'Own 5 animals at once', g => g.state && g.state.pets.length >= 5],
  ['zoo', '🦓', 'Mini Zoo', 'Own 8 different species at once', g => g.state && new Set(g.state.pets.map(p => p.sp)).size >= 8],
  ['vet_10', '🩺', 'Junior Vet', 'Treat 10 patients in Vet Mode', g => g.gs('vetTreated') >= 10],
  ['vet_perfect5', '🏅', 'Dr. Perfect', 'Five perfect cases in a row', g => g.gs('vetBestStreak') >= 5],
  ['story_1', '📖', 'Storyteller', 'Finish a story', g => Object.keys(g.data.completed || {}).length >= 1],
  ['story_5', '📚', 'Saga Master', 'Finish five different stories', g => Object.keys(g.data.completed || {}).length >= 5],
  ['shopper', '🛍️', 'Shopaholic', 'Buy 30 things at the store', g => g.gs('buy') >= 30],
  ['trainer', '🎓', 'Trick Master', 'Teach 5 tricks in total', g => g.allPets().reduce((a, p) => a + (p.tricks || 0), 0) >= 5],
  ['survivor', '📅', 'Seasoned Keeper', 'Reach day 10', g => g.state && g.state.day >= 10],
  ['healer', '💊', 'Healer', 'Cure an illness', g => g.gs('cured') >= 1],
  ['oops', '☠️', 'Lesson Learned', 'Feed something toxic (and survive!)', g => g.gs('toxic') >= 1],
  ['night_owl', '🦉', 'Night Owl', 'Play with a nocturnal animal at night', g => g.gs('nightplay') >= 1],
  ['aquarist', '🪣', 'Aquarist', 'Do 10 water changes', g => g.gs('waterchange') >= 10],
  ['photographer', '📸', 'Photographer', 'Save a screenshot', g => g.gs('photo') >= 1],
  ['explorer', '🔭', 'Explorer', 'Look at 50 different breeds in the picker', g => (g.data.seen || []).length >= 50],
];
/* ---------- vitals (#104) ---------- */
function vitalsFor(sp) {
  const id = sp.id, gr = sp.groups;
  const T = { dog: [60, 140, 10, 30, 38.3, 39.2], cat: [140, 220, 20, 30, 38.1, 39.2], mouse: [300, 600, 60, 200, 37, 38.5], hamster: [250, 500, 35, 135, 37, 38], rat: [250, 450, 70, 115, 37.5, 38.5], chinchilla: [100, 150, 40, 80, 37, 38], squirrel: [250, 400, 40, 100, 38, 39.5], weasel: [180, 250, 33, 36, 37.8, 40], raccoon: [100, 140, 20, 30, 38, 39], possum: [120, 200, 20, 40, 35, 36.5], deer: [50, 80, 12, 20, 38, 39.5], capybara: [70, 100, 15, 30, 37, 38.5], hedgehog: [180, 280, 25, 50, 35, 37], glider: [200, 300, 16, 40, 36, 37], fennec: [120, 160, 20, 30, 38, 39.5], skunk: [140, 190, 20, 40, 37, 38.5], redpanda: [70, 110, 15, 30, 37.5, 38.5], bird: [200, 450, 25, 60, 40, 42] };
  if (T[id]) return T[id]; if (gr.includes('reptile')) return [20, 80, 4, 20, null, null]; return [null, null, 60, 120, null, null];
}
/* ---------- audio (#139-#143) ---------- */
const AudioFX = {
  ctx: null, master: null, amb: null, ambType: null,
  init(g) { if (this.ctx) return this.ctx; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination); } catch (e) { this.ctx = null; } this.vol(g); return this.ctx; },
  vol(g) { if (this.master) this.master.gain.value = (g.data.settings.sound ? 1 : 0) * (g.data.settings.volume ?? 0.7); },
  tone(f0, f1, dur, type = 'sine', gain = 0.08, t0 = 0) { const A = this.ctx; if (!A) return; const o = A.createOscillator(), gn = A.createGain(); o.type = type; const t = A.currentTime + t0; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(gain, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(gn); gn.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  noise(dur, freq = 1000, q = 1, gain = 0.08, t0 = 0, type = 'bandpass') { const A = this.ctx; if (!A) return; const n = Math.floor(A.sampleRate * dur); const b = A.createBuffer(1, n, A.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = A.createBufferSource(); s.buffer = b; const f = A.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const gn = A.createGain(); gn.gain.value = gain; s.connect(f); f.connect(gn); gn.connect(this.master); s.start(A.currentTime + t0); },
  voice(sp) {
    if (!this.ctx) return; const id = sp.id;
    if (id === 'cat') { this.tone(620, 480, 0.45, 'triangle', 0.06); this.tone(880, 520, 0.4, 'sine', 0.02); }
    else if (id === 'dog' || id === 'fennec') { this.noise(0.12, 600, 2, 0.12); this.tone(id === 'fennec' ? 900 : 300, id === 'fennec' ? 600 : 180, 0.14, 'sawtooth', 0.05); }
    else if (sp.kind === 'bird') { for (let i = 0; i < 3; i++) this.tone(2600 + Math.random() * 1200, 3600 + Math.random() * 800, 0.07, 'sine', 0.05, i * 0.09); }
    else if (sp.kind === 'snake' || id === 'beardie') this.noise(0.6, 5000, 0.6, 0.06, 0, 'highpass');
    else if (sp.kind === 'fish' || id === 'axolotl') { for (let i = 0; i < 3; i++) this.tone(400 + i * 120, 900, 0.06, 'sine', 0.05, i * 0.07); }
    else if (id === 'deer') this.tone(700, 420, 0.5, 'sawtooth', 0.03);
    else if (id === 'raccoon' || id === 'weasel' || id === 'skunk' || id === 'redpanda') { for (let i = 0; i < 4; i++) this.tone(900 + Math.random() * 300, 700, 0.05, 'square', 0.025, i * 0.07); }
    else if (id === 'capybara') { for (let i = 0; i < 3; i++) this.tone(180, 160, 0.08, 'sine', 0.07, i * 0.12); }
    else { this.tone(2200, 3000, 0.06, 'sine', 0.05); this.tone(2500, 1900, 0.07, 'sine', 0.04, 0.1); }
  },
  crunch() { for (let i = 0; i < 3; i++) this.noise(0.05, 2500 + Math.random() * 1500, 3, 0.05, i * 0.09); },
  swish() { this.noise(0.4, 1800, 0.7, 0.05); },
  ambient(type, on) {
    const A = this.ctx; if (!A) return; if (this.amb) { try { this.amb.stop(); } catch (e) { } this.amb = null; } this.ambType = type; if (!on || !type) return;
    const n = A.sampleRate * 2; const b = A.createBuffer(1, n, A.sampleRate); const d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < n; i++) { last = last * 0.98 + (Math.random() * 2 - 1) * 0.02; d[i] = last * (type === 'aquarium' ? 3 : 1.5); }
    const s = A.createBufferSource(); s.buffer = b; s.loop = true; const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = type === 'aquarium' ? 700 : type === 'outdoor' ? 1800 : 300; const gn = A.createGain(); gn.gain.value = type === 'aquarium' ? 0.25 : type === 'outdoor' ? 0.12 : 0.06;
    s.connect(f); f.connect(gn); gn.connect(this.master); s.start(); this.amb = s;
  },
  ambTick(type, night) { if (!this.ctx || !this.amb) return; if (type === 'aquarium' && Math.random() < 0.08) this.tone(300 + Math.random() * 500, 900 + Math.random() * 400, 0.05, 'sine', 0.015); if (type === 'outdoor' && Math.random() < (night ? 0.02 : 0.05)) { if (night) this.tone(4200, 4300, 0.05, 'sine', 0.01); else for (let i = 0; i < 3; i++) this.tone(3000 + Math.random() * 1500, 3500 + Math.random() * 1200, 0.06, 'sine', 0.012, i * 0.08); } },
};
/* ---------- Game extensions ---------- */
Object.assign(Game.prototype, {
  gs(k) { return (this.data.gstats && this.data.gstats[k]) || 0; },
  gsAdd(k, n = 1) { const g = this.data.gstats = this.data.gstats || {}; g[k] = (g[k] || 0) + n; },
  allPets() { const out = []; for (const s of Object.values(this.data.slots || {})) if (s && s.pets) out.push(...s.pets); return out; },
  checkAch() {
    const a = this.data.ach = this.data.ach || {};
    for (const [id, em, name, desc, fn] of ACHIEVEMENTS) if (!a[id]) { let ok = false; try { ok = fn(this); } catch (e) { } if (ok) { a[id] = Date.now(); this.toast(`🏆 Achievement unlocked: ${em} ${name}`, 'good'); this.sfx('good'); } }
  },
  autoPreset() { const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent); let gpu = ''; try { const gl = this.R.gl; const e = gl.getExtension('WEBGL_debug_renderer_info'); gpu = (e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : '') + ''; } catch (e) { }
    if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) return 'potato'; if (mobile) return /apple|adreno 7|mali-g7/i.test(gpu) ? 'medium' : 'low'; if (/intel|uhd|iris/i.test(gpu)) return 'low';
    if (/rtx|radeon rx [67]|rx 7|apple m[2-9]|apple m1 (pro|max|ultra)/i.test(gpu)) return 'high'; const cores = navigator.hardwareConcurrency || 4; return cores >= 12 ? 'high' : 'medium'; },
  save() { try { this.data.version = DATA_VERSION; if (this.state) this.data.slots[this.mode] = this.state; localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { if (!this._saveWarned) { this._saveWarned = true; this.toast('⚠️ Saving is unavailable here (private browsing or storage full). Use ☰ Menu → Export save to keep progress.', 'warn'); } } },
  migrate() { const d = this.data; d.gstats = d.gstats || {}; d.ach = d.ach || {}; d.completed = d.completed || {}; d.casebook = d.casebook || {}; d.seen = d.seen || []; for (const s of Object.values(d.slots || {})) { if (!s) continue; (s.pets || []).forEach(migratePet); if (s.vet) Object.assign(s.vet, Object.assign({ streak: 0, shift: 0, shiftEarn: 0, vday: 1 }, s.vet)); } d.version = DATA_VERSION; },
  voice(sp) { if (!this.data.settings.sound) return; AudioFX.init(this); AudioFX.voice(sp); },
  /* weather + blob shadow + grading + camera FX */
  preRender(sc, S2, dt) {
    const st = this.data.settings; const c = this.cam;
    S2.exposure *= st.exposure ?? 1; S2.grade = [st.saturation ?? 1, st.warmth ?? 0, st.vignette ?? 0.55, st.grain ? 1 : 0]; S2.bloom = 0.12 * (st.bloomAmt ?? 1); c.fov = (st.fov ?? 49) * PI / 180;
    const env = sc.env;
    if (env.outdoor) { S2.shadowCenter = [sc.actor.pos[0], 0, sc.actor.pos[2]]; S2.shadowRadius = env.type === 'pasture' ? Math.max(6, sc.rig.dims.length * 6) : Math.max(2.5, sc.rig.dims.length * 8); }
    if (env.type === 'aquarium') for (const m of sc.rig.mats) m.caustic = 7 / env.tank.W;
    if (sc.blob) { const p = sc.rig.kind === 'snake' ? sc.rig.path[Math.floor(sc.rig.path.length * 0.3)] : sc.actor.pos; sc.blob.pos = [p[0], (sc.rig.kind === 'fish' ? env.floorY : env.floorY) + 0.002, p[2]]; }
    if (this.cinematic && !st.reducedMotion) c.tYaw += dt * 0.18;
    // fur motion lag (#4)
    const a = sc.actor; const vx = Math.cos(a.yaw) * a.speed, vz = -Math.sin(a.yaw) * a.speed; for (const n of sc.rig.shells) n.mat.furMotion = [vx * 0.6, 0, vz * 0.6];
    if (this.state && this.state.petScale && sc.kind === 'pet') sc.rig.root.scl = [this.state.petScale, this.state.petScale, this.state.petScale];
  },
  postRender() { if (this.wantShot) { this.wantShot = false; try { const url = this.R.canvas.toDataURL('image/png'); const a = document.createElement('a'); a.href = url; a.download = 'zoogarden-' + Date.now() + '.png'; document.body.appendChild(a); a.click(); a.remove(); this.gsAdd('photo'); this.toast('📸 Screenshot saved'); } catch (e) { this.toast('Screenshot failed: ' + e.message, 'warn'); } } },
  tick(dt) {
    this._tk = (this._tk || 0) + dt; if (this._tk < 1) return; this._tk = 0;
    const S = this.state; const sc = this.scene;
    if (sc && AudioFX.ctx) AudioFX.ambTick(sc.env.outdoor ? 'outdoor' : sc.env.type === 'aquarium' ? 'aquarium' : 'indoor', (sc.env.S.night || 0) > 0.5);
    if (!S || this.mode === 'vet') { this.checkAch(); return; }
    const p = this.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp];
    // need alerts (#75)
    p._al = p._al || {};
    for (const k of NEED_KEYS.concat(['health'])) { const v = p.needs[k]; if ((sp.needs[k] || k === 'health') && v < 20 && !p._al[k]) { p._al[k] = 1; this.toast(`${NEED_ICON[k]} ${p.name}'s ${NEED_LABEL[k].toLowerCase()} is getting low!`, 'warn'); } if (v > 40) p._al[k] = 0; }
    // bond milestones (#74)
    for (const m of [25, 50, 75, 100]) if (p.bond >= m && !p.bondMil.includes(m)) { p.bondMil.push(m); const r = m * 2; if (this.mode !== 'sandbox') S.coins += r; this.toast(`💞 Bond milestone ${m}: ${p.name} is now your ${bondTitle(p.bond)}! +${r} 🪙`, 'good'); }
    // mess (#78)
    this.updateMess();
    this.checkDaily(); this.checkAch();
  },
  updateMess() {
    const sc = this.scene; if (!sc || sc.kind !== 'pet' || !sc.pet || !sc.pet.habitat || sc.rig.kind === 'fish' || sc.sp.aquatic) return;
    const want = Math.min(6, Math.max(0, Math.floor((60 - sc.pet.habitat.clean) / 10)));
    sc.mess = sc.mess || [];
    while (sc.mess.length < want) { const B = sc.env.builder; if (!this._messGeo) this._messGeo = 1; const sz = Math.max(0.005, sc.rig.dims.length * 0.06); const n = new Node('mess', B.mesh(geoDeform(gEllipsoid(sz, sz * 0.55, sz * 0.8, 10, 6), p => [p[0] + Math.sin(p[2] * 40) * sz * 0.1, Math.max(p[1], -sz * 0.2), p[2]], true)), mat({ color: lin('#4a3220'), rough: 0.35, clear: 0.3 })); const b = sc.env.bounds; n.pos = [rand(b[0], b[1]), sc.env.floorY + sz * 0.3, rand(b[2], b[3])]; sc.env.root.add(n); sc.mess.push(n); }
    while (sc.mess.length > want) { const n = sc.mess.pop(); sc.env.root.remove(n); }
  },
  /* daily goals (#65) */
  genDaily() {
    const S = this.state; const p = this.activePet(); if (!p) return; const union = [...new Set(S.pets.flatMap(pp => this.availableActions(pp)))].filter(a => S.pets.every(pp => this.availableActions(pp).includes(a)) || a === 'feed' || a === 'clean'); const acts = union.filter(a => ['feed', 'water', 'pet', 'play', 'groom', 'clean', 'train', 'walk', 'handle', 'mist', 'waterchange'].includes(a)).concat(['cook']);
    const goals = shuffleArr(acts).slice(0, 3).map(t => ({ type: t, n: t === 'cook' ? 1 : randi(2, 4), prog: 0, done: false, reward: randi(3, 6) * 10 }));
    S.daily = { day: S.day, goals };
  },
  checkDaily() { const S = this.state; if (!S.daily || S.daily.day !== S.day) this.genDaily(); },
  /* vet hint & casebook */
  vetHint() { const S = this.state, P = S.vet.patient; const c = COND_BY_ID[P.cond]; const cand = Object.keys(c.f).filter(k => P.exams.includes(k) && !P.done.includes(k)); if (!cand.length) { this.toast('💡 You already have every key finding — make your diagnosis!'); return; } if (S.coins < 15) { this.toast('Hints cost 15 🪙', 'warn'); return; } S.coins -= 15; const pid = pick(cand); const e = EXAMS.find(x => x.id === pid); this.toast(`💡 Senior vet: "Have you tried the ${e.emoji} ${e.name}?"`); },
  caseSeen(id) { const cb = this.data.casebook = this.data.casebook || {}; cb[id] = (cb[id] || 0) + 1; },
});
/* ---------- method wrappers ---------- */
(() => {
  const P = Game.prototype;
  const _startMode = P.startMode; P.startMode = function (mode, opts = {}) { this.migrate(); const r = _startMode.call(this, mode, opts); if (this.state) { (this.state.pets || []).forEach(migratePet); if (opts.storyPet || opts.firstPet) this.gsAdd('adopt'); if (this.mode !== 'vet') this.checkDaily(); } this.ui && this.ui.tutorial && this.ui.tutorial(); return r; };
  const _addPet = P.addPet; P.addPet = function (sp, vi, name) { if (this.state.pets.length >= 12) { this.toast('🏡 You can care for up to 12 animals at once. Rehome one first.', 'warn'); return null; } this.gsAdd('adopt'); return _addPet.call(this, sp, vi, name); };
  const _event = P.event; P.event = function (type, n = 1) { this.gsAdd(type, n); const S = this.state; if (S && S.daily && S.daily.day === S.day) for (const g of S.daily.goals) if (!g.done && g.type === type) { g.prog += n; if (g.prog >= g.n) { g.done = true; if (this.mode !== 'sandbox') S.coins += g.reward; this.toast(`✅ Daily goal: ${OBJ_LABEL[g.type]} ×${g.n}${this.mode !== 'sandbox' ? ' +' + g.reward + ' 🪙' : ''}`, 'good'); } } return _event.call(this, type, n); };
  const _doAction = P.doAction; P.doAction = function (name, arg) {
    const p = this.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp]; const S = this.state; const actor = this.scene && this.scene.actor;
    if (name === 'call') { const c = this.cam; const tgt = [c.pos[0] + (c.target[0] - c.pos[0]) * 0.55, 0, c.pos[2] + (c.target[2] - c.pos[2]) * 0.55]; actor && actor.command('call', tgt); this.voice(sp); return; }
    if (name === 'trick') { if (!p.tricks) return; const t = trickName(sp, randi(1, p.tricks)); actor && actor.react('train'); this.ui.emote(actor, '🌟'); p.needs.fun = clamp(p.needs.fun + 6, 0, 100); p.bond = clamp(p.bond + 0.5, 0, 100); this.toast(`🌟 ${p.name} shows off: ${t}!`, 'good'); return; }
    if (name === 'train' && !p.asleep) { const treat = ['freeze_chicken', 'millet', 'rosehips', 'mealworms', 'crickets'].find(id => S.inv[id] > 0 && dietMatch(sp, sp.variants[p.vi], ITEM_BY_ID[id]) === 'ok'); if (treat) { S.inv[treat]--; p.trained = (p.trained || 0) + 1; p.needs.fun = clamp(p.needs.fun + 4, 0, 100); this.toast(`🍬 Used a ${ITEM_BY_ID[treat].name} as a reward — training is twice as effective!`); } }
    const hour = S.hour; const night = hour < 6 || hour >= 20;
    const prevIll = p.illness;
    const r = _doAction.call(this, name, arg);
    if (name === 'feed' && arg) { const it = ITEM_BY_ID[arg]; if (it && isToxic(sp, it)) this.gsAdd('toxic'); if (arg === p.fav && dietMatch(sp, sp.variants[p.vi], it) === 'ok') { p.needs.fun = clamp(p.needs.fun + 15, 0, 100); if (!p.favKnown) { p.favKnown = true; this.toast(`⭐ ${p.name}'s favourite food is ${it.name}!`, 'good'); } else this.ui.emote(actor, '⭐'); } if (it && it.homemade) p.stats.homemade++; if (this.data.settings.sound) { AudioFX.init(this); AudioFX.crunch(); } }
    if (name === 'play' && sp.nocturnal && night) this.gsAdd('nightplay');
    if (name === 'pet' || name === 'handle') this.voice(sp);
    if (name === 'clean' || name === 'groom' || name === 'bath') { if (this.data.settings.sound) { AudioFX.init(this); AudioFX.swish(); } if (name === 'clean' && this.scene && this.scene.mess) { this.scene.mess.forEach(n => this.scene.env.root.remove(n)); this.scene.mess = []; } }
    const key = { groom: 'groomed', clean: 'cleaned', train: 'trained', walk: 'walks', play: 'played', pet: 'petted' }[name]; if (key && name !== 'play' && name !== 'pet') p.stats[key] = (p.stats[key] || 0) + 1;
    if (prevIll && !p.illness) this.gsAdd('cured');
    return r;
  };
  const _useItem = P.useItem; P.useItem = function (id) { const p = this.activePet(); const had = p && p.illness; const r = _useItem.call(this, id); if (had && !p.illness) { this.gsAdd('cured'); this.caseSeen(had.id); } return r; };
  const _vetTreat = P.vetTreat; P.vetTreat = function (p) { const had = p.illness; const r = _vetTreat.call(this, p); if (r) { p.stats.vet = (p.stats.vet || 0) + 1; if (had) { this.gsAdd('cured'); this.caseSeen(had.id); } } return r; };
  const _buy = P.buy; P.buy = function (id, n = 1) { const it = ITEM_BY_ID[id]; if (it && it.cat === 'clinic') { if (this.state.owned[id]) return false; if (this.state.coins < it.price) { this.toast('Not enough coins 🪙', 'warn'); return false; } this.state.coins -= it.price; this.state.owned[id] = 1; this.toast(`🏥 Installed: ${it.name}`, 'good'); this.save(); return true; } return _buy.call(this, id, n); };
  const _newDay = P.newDay; P.newDay = function () {
    const S = this.state; const p = this.activePet(); _newDay.call(this);
    for (const pp of S.pets) { if (pp.age > 0 && pp.age % 30 === 0) { this.toast(`🎂 Happy ${pp.age}-day birthday, ${pp.name}!`, 'good'); pp.needs.fun = 100; if (this.mode !== 'sandbox') S.coins += 50; if (this.scene && this.scene.pet === pp) setTimeout(() => this.ui.emote(this.scene.actor, '🎂'), 300); } }
    if (p) { if (petMood(p) >= 70) { p.streak = (p.streak || 0) + 1; const b = Math.min(100, p.streak * 10); if (this.mode !== 'sandbox' && p.streak > 1) { S.coins += b; this.toast(`🔥 ${p.streak}-day care streak! +${b} 🪙`, 'good'); } } else p.streak = 0; }
    S.raining = Math.random() < 0.3; if (this.scene && this.scene.env.outdoor) { this.scene.env.setWeather(S.raining); if (S.raining) this.toast('🌧️ It\'s raining today.'); }
    this.genDaily();
  };
  const _checkStory = P.checkStory; P.checkStory = function () {
    const S = this.state; const before = S.story ? S.story.chapter : 0; const wasDone = S.story && S.story.done; _checkStory.call(this);
    if (S.story && S.story.chapter > before) { const p = this.activePet(); if (p) { const sp = SPECIES_BY_ID[p.sp]; const toys = ITEMS.filter(i => i.cat === 'toy' && i.for.includes(sp.id) && !S.owned[i.id]); if (toys.length) { const t = pick(toys); S.owned[t.id] = 1; this.toast(`🎁 Chapter bonus: ${t.emoji} ${t.name}`, 'good'); } else { const f = pickFav(sp, sp.variants[p.vi]); if (f) { S.inv[f] = (S.inv[f] || 0) + ITEM_BY_ID[f].qty; this.toast(`🎁 Chapter bonus: ${ITEM_BY_ID[f].name} pack`, 'good'); } } } }
    if (S.story && S.story.done && !wasDone) { this.data.completed = this.data.completed || {}; this.data.completed[S.story.type] = Date.now(); this.save(); }
  };
  const _loadScene = P.loadScene; P.loadScene = function (spec, keepCam) {
    _loadScene.call(this, spec, keepCam); const sc = this.scene; if (!sc) return;
    if (this.Q.shadows === 0) { // blob contact shadow (#6)
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); const gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
      const r = Math.max(sc.rig.dims.length * 0.45, sc.rig.dims.radius * 0.6);
      const n = new Node('blob', sc.env.builder.mesh(gPlane(r * 2, r * 1.4)), mat({ map: sc.env.builder.tex(cv, { repeat: false, mips: false }), unlit: true, color: [1, 1, 1], transparent: true, castShadow: false, depthWrite: false }));
      sc.env.root.add(n); sc.blob = n;
    }
    if (this.state && sc.env.outdoor) sc.env.setWeather(this.state.raining);
    sc.env.lightsOff = !!(this.state && this.state.lightsOff && sc.kind === 'pet');
    if (this.data.settings.sound && this.data.settings.ambient !== false) { AudioFX.init(this); AudioFX.ambient(sc.env.outdoor ? 'outdoor' : sc.env.type === 'aquarium' ? 'aquarium' : 'indoor', true); }
    if (sc.kind === 'studio' && spec.sp) { const seen = this.data.seen = this.data.seen || []; const k = spec.sp + ':' + spec.vi; if (!seen.includes(k)) { seen.push(k); if (seen.length > 400) seen.shift(); } }
  };
  const _sfx = P.sfx; P.sfx = function (kind) { if (!this.data.settings.sound) return; if (kind === 'click' && this.data.settings.clickSound === false) return; AudioFX.init(this); if (!AudioFX.ctx) return; const f = { coin: [880, 1320], good: [523, 784], bad: [300, 180], purr: [70, 60], cook: [440, 660], heart: [60, 55], click: [600, 620] }[kind] || [440, 440]; AudioFX.tone(f[0], f[1], kind === 'purr' ? 0.6 : 0.18, kind === 'purr' || kind === 'heart' ? 'sawtooth' : 'sine', kind === 'click' ? 0.02 : 0.06); if (kind === 'good') AudioFX.tone(784, 1046, 0.2, 'sine', 0.05, 0.12); };
  /* vet career (#101-#112) */
  const _newPatient = P.newPatient; P.newPatient = function () {
    const Pt = _newPatient.call(this); const S = this.state; const sp = SPECIES_BY_ID[Pt.sp];
    Pt.exams = EXAMS.filter(e => (!e.aquatic || sp.aquatic) && (!e.needs || S.owned[e.needs])).map(e => e.id);
    if (Math.random() < 0.15) { const sev = conditionsFor(sp).filter(c => c.sev >= 2 && c.id !== 'poisoning'); if (sev.length) { const c = pick(sev); Pt.cond = c.id; const others = shuffleArr(conditionsFor(sp).filter(x => x.id !== c.id)).slice(0, 5); while (others.length < 5) { const x = pick(CONDITIONS); if (x.id !== c.id && !others.includes(x)) others.push(x); } Pt.dx = shuffleArr([c, ...others]).map(x => x.id); const wrong = shuffleArr(CONDITIONS.filter(x => x.tx !== c.tx)).slice(0, 3).map(x => x.tx); Pt.txOpts = shuffleArr([c.tx, ...wrong]); Pt.emergency = true; } }
    const v = vitalsFor(sp); const c = COND_BY_ID[Pt.cond]; const txt = Object.values(c.f).join(' ').toLowerCase();
    const mid = (a, b) => a == null ? null : a + (b - a) * rand(0.3, 0.7);
    Pt.vitals = { hr: mid(v[0], v[1]), rr: mid(v[2], v[3]), temp: v[4] == null ? null : mid(v[4], v[5]), ref: v };
    if (/fever|hypertherm/.test(txt) && Pt.vitals.temp) Pt.vitals.temp = v[5] + rand(0.8, 1.6);
    if (/rapid heart|racing heart|very rapid/.test(txt) && Pt.vitals.hr) Pt.vitals.hr = v[1] * rand(1.15, 1.3);
    if (/wheez|crackl|rattl|open-mouth|gasping/.test(txt)) Pt.vitals.rr = v[3] * rand(1.2, 1.5);
    return Pt;
  };
  P.runExam = function (examId) {
    const S = this.state, Pt = S.vet.patient; if (!Pt || Pt.done.includes(examId)) return; const c = COND_BY_ID[Pt.cond]; const ex = EXAMS.find(e => e.id === examId);
    let t = ex.time; if (examId === 'xray' && S.owned.up_xray) t = 8; if ((examId === 'blood' || examId === 'fecal') && S.owned.up_lab) t = Math.round(t / 2);
    Pt.done.push(examId); Pt.time += t; const f = (c.f && c.f[examId]) || NORMAL_FINDING[examId]; Pt.findings.push({ exam: ex.name, emoji: ex.emoji, text: f, key: !!(c.f && c.f[examId]) });
    if (examId === 'xray' && this.scene) this.xrayT = 4; if (examId === 'stethoscope') this.sfx('heart'); this.save();
  };
  const _treat = P.treat; P.treat = function (tx) {
    const S = this.state; const Pt = S.vet.patient; const r = _treat.call(this, tx); const V = S.vet;
    let mult = 0.7 + V.rep * 0.12; if (Pt.emergency) mult *= Pt.time <= 35 ? 1.6 : 0.8;
    const perfect = r.dxOK && r.txOK; V.streak = perfect ? (V.streak || 0) + 1 : 0; this.data.gstats = this.data.gstats || {}; this.data.gstats.vetBestStreak = Math.max(this.gs('vetBestStreak'), V.streak);
    const bonus = perfect ? Math.min(10, V.streak) * 10 : 0; const extra = Math.round(r.pay * (mult - 1)) + bonus; S.coins += extra; V.earned += extra; r.pay += extra; r.streak = V.streak; r.bonus = bonus;
    V.shift = (V.shift || 0) + 1; V.shiftEarn = (V.shiftEarn || 0) + r.pay; this.gsAdd('vetTreated'); this.caseSeen(Pt.cond); this.save(); return r;
  };
})();
/* food bowl colour (#79) + near-miss click tilt & tank click (#40 #46) */
(() => {
  const P = Game.prototype;
  const _sync = P.syncBowls; P.syncBowls = function () { _sync.call(this); const s = this.scene; if (!s || !s.pet || !s.pet.bowl) return; const fb = s.env.spots.foodBowl; if (fb && fb.fill) { const id = s.pet.bowl.item; fb.fill.mat.color = lin(FOOD_COLOR[id] || (id && id.startsWith('meal_') ? '#c8783a' : '#8a5a2a')); } };
  const _click = P.click; P.click = function (x, y) {
    const sc = this.scene; if (!sc) return; const r = this.R.ray(x, y); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center);
    const rad = sc.rig.dims.radius * 0.9 + 0.01; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad;
    if (b * b - c >= 0 && -b > 0) return _click.call(this, x, y);
    const dist = Math.sqrt(Math.max(0, v3.dot(oc, oc) - b * b));
    if (sc.kind === 'pet' && sc.env.type === 'aquarium' && this.pointer) { sc.actor.command('call', this.pointer); sc.actor.say('👀'); return; }
    if (dist < rad * 4 && sc.rig.kind === 'quad') { sc.actor.tiltA = 1; sc.actor.say('❓'); }
  };
})();
/* sex/personality for newly created pets (#83) */
const _newPetBase = newPet;
newPet = function (spId, vi, name) { const p = _newPetBase(spId, vi, name); const g = window.MENAGERIE && window.MENAGERIE.game; if (g && g._sex) p.sex = g._sex; return p; };
