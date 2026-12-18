'use strict';
/* ===== Game state, modes, scenes, actions, saving ===== */
const SAVE_KEY = 'menagerie3d.save.v1';
const ACTIONS = {
  feed: { label: 'Feed', icon: '🍖' }, water: { label: 'Water', icon: '💧' }, pet: { label: 'Pet', icon: '🤚' }, play: { label: 'Play', icon: '🎾' },
  groom: { label: 'Groom', icon: '🪮' }, clean: { label: 'Clean', icon: '🧹' }, train: { label: 'Train', icon: '🎓' }, walk: { label: 'Walk', icon: '🦮' },
  bath: { label: 'Bath', icon: '🛁' }, dustbath: { label: 'Dust bath', icon: '🌫️' }, mist: { label: 'Mist', icon: '💦' }, waterchange: { label: 'Water change', icon: '🪣' },
  handle: { label: 'Handle', icon: '🫳' }, sleep: { label: 'Bedtime', icon: '🌙' },
};
function defaultSlot(mode) {
  return { mode, coins: mode === 'story' ? 450 : mode === 'vet' ? 100 : 999999, inv: { }, owned: {}, pets: [], active: null, day: 1, hour: 9, speed: 1, decay: true, illness: true, stats: {}, log: [],
    story: null, vet: mode === 'vet' ? { rep: 3, treated: 0, correct: 0, patient: null, dayPatients: 0, earned: 0 } : null, created: Date.now() };
}
class Game {
  constructor(R, canvas) {
    this.R = R; this.canvas = canvas; this.ui = null;
    this.data = this.load() || { settings: { preset: 'auto', custom: null, fps: false, edition: 'exotic', quality: null, sound: true, units: 'C' }, slots: {} };
    this.mode = null; this.state = null; this.scene = null; this.t = 0; this.saveT = 0;
    this.cam = { yaw: 0.6, pitch: 0.32, dist: 2, target: [0, 0.3, 0], pos: [0, 1, 2], fov: 0.85, near: 0.01, far: 800, follow: true, tYaw: 0.6, tPitch: 0.32, tDist: 2 };
    this.applyQuality(); this.bindInput();
  }
  /* ---------- persistence ---------- */
  load() { try { const s = localStorage.getItem(SAVE_KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  save() { try { if (this.state) this.data.slots[this.mode] = this.state; localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { } }
  resetAll() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } this.data = { settings: this.data.settings, slots: {} }; }
  get edition() { return this.data.settings.edition || 'exotic'; }
  /* ---------- quality ---------- */
  autoPreset() { const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent); const cores = navigator.hardwareConcurrency || 4; return mobile ? 'low' : cores >= 12 ? 'high' : 'medium'; }
  currentQuality() { const s = this.data.settings; const name = s.preset === 'auto' ? this.autoPreset() : s.preset; if (name === 'custom' && s.custom) return Object.assign({}, QUALITY_PRESETS.medium, s.custom, { label: 'Custom' }); return Object.assign({}, QUALITY_PRESETS[name] || QUALITY_PRESETS.medium); }
  applyQuality(rebuild) { this.Q = this.currentQuality(); this.R.setQuality(this.Q); if (rebuild && this.sceneSpec) this.loadScene(this.sceneSpec, true); }
  /* ---------- time ---------- */
  hourNow() { return this.state ? this.state.hour : 12; }
  /* ---------- modes ---------- */
  startMode(mode, opts = {}) {
    this.mode = mode; let slot = this.data.slots[mode];
    if (!slot || opts.fresh) { slot = defaultSlot(mode); this.data.slots[mode] = slot; }
    this.state = slot;
    if (mode === 'story' && opts.storyPet) {
      const { sp, vi, name } = opts.storyPet; const p = newPet(sp, vi, name); slot.pets = [p]; slot.active = p.id;
      slot.story = { type: SPECIES_BY_ID[sp].story, chapter: 0, prog: [], chStart: slot.day, done: false, hours: { happy: 0, habitat: 0 } };
      this.giveStarter(slot, p); this.ui.storyDialog(true);
    }
    if (mode === 'sandbox' && opts.firstPet) { const { sp, vi, name } = opts.firstPet; const p = newPet(sp, vi, name); slot.pets.push(p); slot.active = p.id; this.giveStarter(slot, p, true); }
    if (mode === 'vet') { if (!slot.vet.patient) this.newPatient(); this.loadScene({ kind: 'clinic', patient: true }); this.ui.enterMode(); this.save(); return; }
    this.loadScene({ kind: 'pet' }); this.ui.enterMode(); this.save();
  }
  giveStarter(slot, p, generous) {
    const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const diet = dietFor(sp, v);
    const foods = ITEMS.filter(i => i.cat === 'food' && i.for.some(t => diet.includes(t)));
    foods.slice(0, generous ? 4 : 2).forEach(f => slot.inv[f.id] = (slot.inv[f.id] || 0) + f.qty);
    const hab = habitatFor(sp, v); if (hab.temp && hab.temp[0] > 24) slot.owned.heater = 1; if (hab.temp && hab.temp[1] < 21) slot.owned.chiller = 1;
    if (generous) { if (sp.needsUV) slot.owned.uvb = 1; if (sp.id === 'chinchilla') slot.owned.dustbath = 1; if (hab.humidity && hab.humidity[0] > 50) slot.owned.humidifier = 1; if (sp.aquatic) slot.owned.filter = 1; }
  }
  activePet() { return this.state && this.state.pets.find(p => p.id === this.state.active); }
  addPet(sp, vi, name) { const p = newPet(sp, vi, name); this.state.pets.push(p); this.state.active = p.id; this.giveStarter(this.state, p, this.mode === 'sandbox'); this.loadScene({ kind: 'pet' }); this.save(); return p; }
  switchPet(id) { this.state.active = id; this.loadScene({ kind: 'pet' }); }
  /* ---------- scenes ---------- */
  disposeScene() { const s = this.scene; if (!s) return; s.rig && s.rig.dispose(); s.env && s.env.dispose(); this.scene = null; }
  loadScene(spec, keepCam) {
    this.sceneSpec = spec; this.disposeScene(); const Q = this.Q;
    let pet = null, sp, v, envType;
    if (spec.kind === 'pet') { pet = this.activePet(); if (!pet) { spec = { kind: 'studio', sp: 'raccoon', vi: 0 }; this.sceneSpec = spec; } }
    if (spec.kind === 'pet') { sp = SPECIES_BY_ID[pet.sp]; v = sp.variants[pet.vi]; envType = sp.env; }
    else if (spec.kind === 'clinic') { const pt = spec.patient ? this.state.vet.patient : null; pet = spec.patient ? pt : spec.pet; sp = SPECIES_BY_ID[pet.sp]; v = sp.variants[pet.vi]; envType = 'clinic'; }
    else { sp = SPECIES_BY_ID[spec.sp]; v = sp.variants[spec.vi]; envType = 'studio'; pet = { sp: spec.sp, vi: spec.vi, needs: { hunger: 80, thirst: 80, energy: 80, fun: 80, hygiene: 80, social: 80, health: 100 }, bond: 50, habitat: {} }; }
    const size = petSize(sp, v);
    const env = buildEnv(this.R, Q, envType, Object.assign({ size }, sp.envOpts || {}, { wheel: (sp.envOpts || {}).wheel !== false && envType === 'enclosure', decor: (this.state && this.state.decor) || {} }));
    const rig = buildAnimal(this.R, Q, sp, v);
    if (pet && pet.collar && rig.kind === 'quad') { const it = ITEM_BY_ID[pet.collar]; if (it) addCollar(this.R, rig, it.color); }
    env.root.add(rig.root);
    const actor = new PetActor(this, pet, rig, env);
    this.scene = { env, rig, actor, pet, sp, v, kind: spec.kind };
    env.setHour(this.hourNow());
    if (!keepCam) {
      const c = env.cam; this.cam.tDist = this.cam.dist = clamp(c.dist, c.min, c.max); this.cam.tPitch = this.cam.pitch = envType === 'aquarium' ? 0.12 : envType === 'terrarium' ? 0.45 : 0.3; this.cam.tYaw = this.cam.yaw = envType === 'aquarium' || envType === 'terrarium' || envType === 'enclosure' ? PI / 2 + 0.25 : 0.7;
      if (envType === 'studio') { this.cam.tDist = this.cam.dist = Math.max(Math.max(rig.dims.length * (rig.kind === 'snake' ? 1.2 : 1.5), rig.dims.height * 2.2), 0.12); this.cam.tYaw = this.cam.yaw = PI / 2 - 0.4; this.cam.tPitch = this.cam.pitch = 0.2; }
      if (envType === 'clinic') { this.cam.tDist = this.cam.dist = Math.max(Math.max(rig.dims.length * (rig.kind === 'snake' ? 1.4 : 1.8), rig.dims.height * 2.4), 0.3); this.cam.tYaw = this.cam.yaw = PI / 2 - 0.5; this.cam.tPitch = this.cam.pitch = 0.35; }
      this.cam.target = v3.add(actor.pos, rig.center);
    }
    this.cam.near = Math.max(0.003, size * 0.04); this.cam.far = env.outdoor ? 900 : 200;
    this.syncBowls();
    this.ui && this.ui.onScene();
  }
  syncBowls() {
    const s = this.scene; if (!s || !s.pet || !s.pet.id) return; const p = s.pet; p.bowl = p.bowl || { item: null, food: 0, water: 0.8 };
    if (s.env.spots.foodBowl && s.env.spots.foodBowl.setFill) s.env.spots.foodBowl.setFill(p.bowl.food); if (s.env.spots.waterBowl && s.env.spots.waterBowl.setFill) s.env.spots.waterBowl.setFill(p.bowl.water);
    s.env.foodLevel = p.bowl.food; s.env.waterLevel = p.bowl.water;
  }
  /* actor eating callback */
  consume(pet, kind, dt) {
    if (!pet || !pet.id || !pet.bowl) return; const b = pet.bowl; const N = pet.needs; const sp = SPECIES_BY_ID[pet.sp];
    if (kind === 'eat') {
      const it = ITEM_BY_ID[b.item]; if (!it || b.food <= 0) { if (sp.kind !== 'fish' && sp.kind !== 'snake') return; }
      const amt = Math.min(b.food, dt * 0.22); b.food -= amt; const k = amt; const nut = it ? it.nut : 30;
      N.hunger = clamp(N.hunger + nut * k * (sp.kind === 'snake' ? 1.1 : 1), 0, 110); N.fun = clamp(N.fun + (it ? it.fun : 5) * k * 0.5, 0, 100);
      N.health = clamp(N.health + (it ? it.hp : 0) * k, 0, 100); if (b.homemade) N.health = clamp(N.health + 4 * k, 0, 100);
      if (N.hunger > 100) { this.state.stats.overfed = (this.state.stats.overfed || 0) + 1; pet.weight = Math.min(1.6, pet.weight + 0.01 * k); N.hunger = 100; }
      pet.lastMeal = this.state.day * 24 + this.state.hour;
    } else if (kind === 'drink') { const amt = Math.min(b.water, dt * 0.25); b.water -= amt; N.thirst = clamp(N.thirst + amt * 140, 0, 100); }
    this.syncBowls();
  }
  /* ---------- actions ---------- */
  availableActions(p) { const sp = SPECIES_BY_ID[p.sp]; const a = sp.actions.slice(); if (!a.includes('sleep') && sp.kind !== 'fish') a.push('sleep'); return a; }
  toast(t, kind) { this.ui && this.ui.toast(t, kind); }
  doAction(name, arg) {
    const p = this.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const N = p.needs; const S = this.state; const actor = this.scene && this.scene.actor; const nm = p.name;
    const hour = S.hour; const awake = isAwakeTime(sp, hour);
    const wakeCheck = () => { if (p.asleep || (actor && actor.state === 'sleep')) { p.asleep = false; N.fun = clamp(N.fun - 8, 0, 100); p.bond = Math.max(0, p.bond - 1); this.toast(`${nm} was woken up and is grumpy 😾 (${sp.nocturnal ? 'nocturnal — play at night!' : 'let them rest'})`, 'warn'); return true; } return false; };
    const bondUp = n => { p.bond = clamp(p.bond + n * (1 + (5 - difficultyOf(p.sp, p.vi)) * 0.1), 0, 100); };
    switch (name) {
      case 'feed': {
        const it = ITEM_BY_ID[arg]; if (!it) return; if (this.mode !== 'sandbox' && !(S.inv[arg] > 0)) { this.toast('You don\'t have any ' + it.name, 'warn'); return; }
        const m = dietMatch(sp, v, it);
        if (m === 'no') { this.toast(`${nm} sniffs the ${it.name} and refuses. Wrong diet for a ${v.name}.`, 'warn'); return; }
        if (this.mode !== 'sandbox' || true) { if (S.inv[arg] > 0) S.inv[arg]--; }
        if (it.homemade) this.event('homemade');
        p.bowl = { item: arg, food: 1, water: p.bowl ? p.bowl.water : 0.5, homemade: !!it.homemade };
        if (isToxic(sp, it)) { N.health = clamp(N.health - 35, 0, 100); p.illness = { id: 'poisoning', since: S.day }; this.toast(`☠️ ${it.name} is TOXIC to ${sp.name.toLowerCase()}! ${nm} needs a vet urgently.`, 'bad'); }
        else if (m === 'snack') this.toast(`${nm} ate human junk food. Not healthy!`, 'warn');
        p.stats.fed = (p.stats.fed || 0) + 1; this.event('feed'); actor && actor.command('eat'); this.syncBowls(); break; }
      case 'water': p.bowl = p.bowl || { item: null, food: 0 }; p.bowl.water = 1; this.event('water'); actor && actor.command('drink'); this.syncBowls(); break;
      case 'pet': { const woke = wakeCheck(); if (sp.kind === 'snake' || sp.kind === 'fish') { this.toast(`${nm} doesn't really enjoy being petted.`); return; }
        N.social = clamp(N.social + 14, 0, 100); N.fun = clamp(N.fun + 4, 0, 100); bondUp(woke ? 0 : 2); actor && actor.command('pet'); this.ui.hearts(actor); p.stats.petted = (p.stats.petted || 0) + 1; this.event('pet'); this.sfx('purr'); break; }
      case 'play': { wakeCheck(); if (N.energy < 12) { this.toast(`${nm} is too tired to play.`, 'warn'); return; }
        const toy = ITEM_BY_ID[arg]; const f = toy ? toy.fun : 12; N.fun = clamp(N.fun + f, 0, 100); N.energy = clamp(N.energy - 9, 0, 100); N.social = clamp(N.social + 5, 0, 100); bondUp(toy ? 2 : 1);
        actor && actor.command('play', arg); this.event('play'); p.stats.played = (p.stats.played || 0) + 1; this.toast(toy ? `${nm} loves the ${toy.name}! +${f} fun` : `You play with ${nm}. (Toys from the store are much more fun!)`); break; }
      case 'groom': wakeCheck(); N.hygiene = clamp(N.hygiene + 28, 0, 100); N.social = clamp(N.social + 5, 0, 100); bondUp(1); actor && actor.command('groom'); this.event('groom'); this.ui.sparkle(actor); break;
      case 'clean': p.habitat.clean = 100; N.hygiene = clamp(N.hygiene + 18, 0, 100); this.event('clean'); this.toast('Habitat cleaned ✨'); this.ui.sparkle(actor); break;
      case 'train': { if (wakeCheck()) return; if (N.energy < 20 || N.fun < 20) { this.toast(`${nm} isn't in the mood for training.`, 'warn'); return; }
        N.energy -= 8; N.fun = clamp(N.fun + 4, 0, 100); bondUp(3); p.trained = (p.trained || 0) + 1; const tricks = Math.floor(p.trained / 4); if (tricks > (p.tricks || 0)) { p.tricks = tricks; this.toast(`🎓 ${nm} learned a new trick: ${trickName(sp, tricks)}!`, 'good'); }
        actor && actor.command('train'); this.event('train'); break; }
      case 'walk': if (N.energy < 25) { this.toast(`${nm} is too tired for a walk.`, 'warn'); return; } N.fun = clamp(N.fun + 30, 0, 100); N.energy -= 22; N.social = clamp(N.social + 15, 0, 100); N.hygiene = clamp(N.hygiene - 10, 0, 100); bondUp(2); p.weight = Math.max(0.85, p.weight - 0.02); actor && actor.command('walk'); this.event('walk'); break;
      case 'bath': { const likes = ['capybara', 'beardie', 'raccoon', 'dog'].includes(sp.id); N.hygiene = 100; N.fun = clamp(N.fun + (likes ? 10 : -6), 0, 100); actor && actor.command('bath'); this.event('bath'); this.toast(likes ? `${nm} enjoyed the bath! 🛁` : `${nm} tolerated the bath. Squeaky clean!`); this.ui.sparkle(actor); break; }
      case 'dustbath': if (!S.owned.dustbath && this.mode !== 'sandbox') { this.toast('Buy a Dust Bath House in the store first.', 'warn'); return; } N.hygiene = 100; N.fun = clamp(N.fun + 15, 0, 100); actor && actor.command('dustbath'); this.event('dustbath'); this.toast(`${nm} rolls joyfully in the dust 🌫️`); break;
      case 'mist': p.habitat.humidity = clamp(p.habitat.humidity + 15, 0, 95); N.hygiene = clamp(N.hygiene + 6, 0, 100); this.event('mist'); this.toast('Misted the enclosure 💦'); break;
      case 'waterchange': p.habitat.water = clamp(p.habitat.water + 45, 0, 100); p.habitat.clean = clamp(p.habitat.clean + 30, 0, 100); this.event('waterchange'); this.toast('25% water change done — water quality up 🪣'); break;
      case 'handle': { const now = S.day * 24 + S.hour; if (sp.kind === 'snake' && now - p.lastMeal < 48) { N.health -= 4; p.bond = Math.max(0, p.bond - 3); this.toast(`⚠️ Never handle a snake within 48 h of a meal — risk of regurgitation!`, 'bad'); return; }
        if (wakeCheck() && sp.id === 'hamster') { this.toast(`${nm} nipped you! Hamsters bite when woken.`, 'bad'); return; }
        N.social = clamp(N.social + 10, 0, 100); bondUp(2); actor && actor.command('handle'); this.event('handle'); if (sp.kind !== 'snake') this.ui.hearts(actor); break; }
      case 'sleep': actor && actor.command('sleep'); break;
    }
    this.save();
  }
  useItem(id) {
    const p = this.activePet(); const it = ITEM_BY_ID[id]; if (!p || !it) return; const S = this.state;
    if (it.cat === 'health') { if (this.mode !== 'sandbox') { if (!(S.inv[id] > 0)) return; S.inv[id]--; } p.needs.health = clamp(p.needs.health + (it.heal || 0), 0, 100); if (p.illness && it.cures && it.cures.includes(p.illness.id)) { this.toast(`💊 ${it.name} cured ${COND_BY_ID[p.illness.id].name}!`, 'good'); p.illness = null; } else this.toast(`Used ${it.name}. +${it.heal} health`); }
    if (it.cat === 'accessory') { p.collar = p.collar === id ? null : id; this.loadScene({ kind: 'pet' }, true); }
    this.save();
  }
  buy(id, n = 1) {
    const it = ITEM_BY_ID[id]; const S = this.state; const cost = it.price * n; if (this.mode !== 'sandbox' && S.coins < cost) { this.toast('Not enough coins 🪙', 'warn'); return false; }
    if (this.mode !== 'sandbox') S.coins -= cost;
    if (it.cat === 'habitat' || it.cat === 'toy' || it.cat === 'accessory') S.owned[id] = 1; else S.inv[id] = (S.inv[id] || 0) + (it.qty || 1) * n;
    this.event('buy'); this.sfx('coin'); this.save(); return true;
  }
  cook(rid) {
    const r = RECIPE_BY_ID[rid]; const S = this.state; const missing = r.ing.filter(([id, q]) => (S.inv[id] || 0) < q);
    if (missing.length && this.mode !== 'sandbox') { this.toast('Missing: ' + missing.map(([id]) => ITEM_BY_ID[id].name).join(', '), 'warn'); return false; }
    if (this.mode !== 'sandbox') for (const [id, q] of r.ing) S.inv[id] -= q;
    const mealId = 'meal_' + rid;
    if (!ITEM_BY_ID[mealId]) ITEM_BY_ID[mealId] = { id: mealId, cat: 'meal', homemade: true, name: r.name + ' (home-made)', emoji: '🍲', price: 0, qty: 1, for: ['__any__'], nut: r.nut, fun: r.fun, hp: r.hp, forSp: r.for };
    S.inv[mealId] = (S.inv[mealId] || 0) + 2; this.event('cook'); this.toast(`👩‍🍳 Cooked ${r.name} ×2`, 'good'); this.sfx('cook'); this.save(); return true;
  }
  /* ---------- vet ---------- */
  vetCost(p) { const c = p.illness ? COND_BY_ID[p.illness.id] : null; return c ? 60 + c.sev * 50 : 30; }
  vetTreat(p) { const S = this.state; const cost = this.vetCost(p); if (this.mode !== 'sandbox' && S.coins < cost) { this.toast('Not enough coins for the vet', 'warn'); return false; } if (this.mode !== 'sandbox') S.coins -= cost;
    if (p.illness) { this.toast(`🩺 Vet diagnosed ${COND_BY_ID[p.illness.id].name} and treated it: ${COND_BY_ID[p.illness.id].tx}.`, 'good'); p.illness = null; p.needs.health = Math.max(p.needs.health, 70); } else { p.needs.health = clamp(p.needs.health + 15, 0, 100); this.toast('Wellness check complete: healthy! ✅', 'good'); }
    this.event('vet'); this.save(); return true; }
  newPatient() {
    const list = speciesList(this.edition); const sp = pick(list); const vi = randi(0, sp.variants.length - 1); const conds = conditionsFor(sp); const cond = pick(conds.length ? conds : CONDITIONS);
    const owners = ['Mrs. Alvarez', 'Dr. Chen', 'Sam', 'Priya', 'Mr. Okafor', 'The Nguyen family', 'Grandpa Joe', 'Lena', 'Captain Reyes', 'Aiko', 'Tomás', 'Fatima', 'Ollie', 'Mx. Rivers', 'Hannah', 'Kwame'];
    const name = pick(PET_NAMES); const P = { sp: sp.id, vi, name, owner: pick(owners), cond: cond.id, done: [], findings: [], time: 0, phase: 'exam', needs: { hunger: 70, thirst: 70, energy: 60, fun: 50, hygiene: 70, social: 60, health: 60 }, bond: 30, habitat: {} };
    const ex = EXAMS.filter(e => !e.aquatic || sp.aquatic); P.exams = ex.map(e => e.id);
    const others = shuffleArr(conditionsFor(sp).filter(c => c.id !== cond.id)).slice(0, 5); while (others.length < 5) { const c = pick(CONDITIONS); if (c.id !== cond.id && !others.includes(c)) others.push(c); }
    P.dx = shuffleArr([cond, ...others]).map(c => c.id);
    const wrongTx = shuffleArr(CONDITIONS.filter(c => c.tx !== cond.tx)).slice(0, 3).map(c => c.tx); P.txOpts = shuffleArr([cond.tx, ...wrongTx]);
    this.state.vet.patient = P; return P;
  }
  runExam(examId) {
    const P = this.state.vet.patient; if (!P || P.done.includes(examId)) return; const c = COND_BY_ID[P.cond]; const ex = EXAMS.find(e => e.id === examId);
    P.done.push(examId); P.time += ex.time; const f = (c.f && c.f[examId]) || NORMAL_FINDING[examId]; P.findings.push({ exam: ex.name, emoji: ex.emoji, text: f, key: !!(c.f && c.f[examId]) });
    if (examId === 'xray' && this.scene) { this.xrayT = 4; }
    if (examId === 'stethoscope') this.sfx('heart');
    this.save();
  }
  diagnose(cid) { const P = this.state.vet.patient; P.diag = cid; P.phase = 'treat'; this.save(); }
  treat(tx) {
    const S = this.state, P = S.vet.patient, c = COND_BY_ID[P.cond]; const dxOK = P.diag === P.cond, txOK = tx === c.tx;
    const keyFound = P.findings.filter(f => f.key).length; const wasted = P.findings.filter(f => !f.key).length;
    let pay = 40 + (dxOK ? 90 : 0) + (txOK ? 70 : 0) + keyFound * 10 - wasted * 6 + Math.max(0, 60 - P.time); pay = Math.max(15, Math.round(pay));
    const repD = (dxOK ? 0.15 : -0.25) + (txOK ? 0.1 : -0.15); S.vet.rep = clamp(S.vet.rep + repD, 0.5, 5); S.vet.treated++; if (dxOK && txOK) S.vet.correct++;
    S.coins += pay; S.vet.earned += pay; P.phase = 'done'; P.result = { dxOK, txOK, pay, cond: c, tx: c.tx };
    this.sfx(dxOK && txOK ? 'good' : 'bad'); this.save(); return P.result;
  }
  nextPatient() { this.newPatient(); this.loadScene({ kind: 'clinic', patient: true }); }
  /* ---------- story ---------- */
  storyDef() { const s = this.state && this.state.story; return s ? STORIES[s.type] : null; }
  event(type, n = 1) {
    const S = this.state; S.stats[type] = (S.stats[type] || 0) + n;
    if (this.mode !== 'story' || !S.story || S.story.done) return; const st = this.storyDef(); const ch = st.ch[S.story.chapter]; if (!ch) return;
    ch.obj.forEach((o, i) => { if (o.type === type) S.story.prog[i] = (S.story.prog[i] || 0) + n; });
    this.checkStory();
  }
  objProgress(o, i) {
    const S = this.state; const p = this.activePet(); const st = S.story;
    if (o.type === 'bond') return Math.floor(p ? p.bond : 0); if (o.type === 'days') return S.day - st.chStart;
    if (o.type === 'happy') return Math.floor(st.hours.happy); if (o.type === 'habitat') return Math.floor(st.hours.habitat);
    return st.prog[i] || 0;
  }
  checkStory() {
    const S = this.state; const st = this.storyDef(); if (!st || S.story.done) return; const ch = st.ch[S.story.chapter];
    if (ch.obj.every((o, i) => this.objProgress(o, i) >= o.n)) {
      S.coins += ch.reward; this.toast(`📖 Chapter complete: ${ch.title}! +${ch.reward} 🪙`, 'good'); this.sfx('good');
      S.story.chapter++; S.story.prog = []; S.story.chStart = S.day; S.story.hours = { happy: 0, habitat: 0 };
      if (S.story.chapter >= st.ch.length) { S.story.done = true; } this.ui.storyDialog(); this.save();
    }
  }
  /* ---------- main update ---------- */
  update(dt) {
    this.t += dt; const S = this.state;
    if (S && this.mode !== 'vet' && !this.paused && this.scene && this.scene.kind === 'pet') {
      const gh = dt * S.speed / 60 * (24 / (this.data.settings.dayLen || 24)); S.hour += gh; this.lastGH = gh; if (S.hour >= 24) { S.hour -= 24; S.day++; this.newDay(); }
      for (const p of S.pets) simulatePet(p, gh, { day: S.day, owned: S.owned, lightsOff: !!S.lightsOff, diff: this.mode === 'sandbox' ? S.diffOverride || 0 : 0, decayMul: this.mode === 'sandbox' && !S.decay ? 0 : ({ gentle: 0.6, hardcore: 1.5 }[S.decayPreset] || 1), illness: !(this.mode === 'sandbox' && !S.illness), onIll: (pp, c) => this.toast(`🤒 ${pp.name} seems unwell: ${c.sym.toLowerCase()}. Visit the vet!`, 'bad'), onCritical: pp => this.critical(pp) });
      const p = this.activePet();
      if (p && this.mode === 'story' && S.story && !S.story.done) { if (petMood(p) >= 70) S.story.hours.happy += gh; if (habitatStatus(p).every(h => h.ok)) S.story.hours.habitat += gh; this._chk = (this._chk || 0) + dt; if (this._chk > 1) { this._chk = 0; this.checkStory(); } }
      if (p && S.owned.autofeeder && p.bowl && p.bowl.food <= 0.02) { const sp = SPECIES_BY_ID[p.sp]; const f = Object.keys(S.inv).find(id => S.inv[id] > 0 && ITEM_BY_ID[id] && ITEM_BY_ID[id].cat === 'food' && dietMatch(sp, sp.variants[p.vi], ITEM_BY_ID[id]) === 'ok'); if (f) { S.inv[f]--; p.bowl.item = f; p.bowl.food = 1; this.syncBowls(); } }
      this.scene.env.setHour(S.hour);
    }
    const sc = this.scene;
    if (sc) {
      if (this.xrayT > 0) { this.xrayT -= dt; const x = this.xrayT > 0 ? 1 : 0; for (const m of sc.rig.mats) m.xray = x; }
      sc.actor.update(dt, this.cam); sc.env.update(dt, this.t);
      this.updateCamera(dt);
      const S2 = sc.env.S; S2.time = this.t; if (!sc.env.outdoor) S2.shadowCenter = sc.env.type === 'room' || sc.env.type === 'aviary' ? [0, 0, 0] : S2.shadowCenter;
      const ex0 = S2.exposure; this.preRender && this.preRender(sc, S2, dt);
      this.R.render(S2, this.cam); S2.exposure = ex0;
      this.postRender && this.postRender();
    }
    this.tick && this.tick(dt);
    this.saveT += dt; if (this.saveT > 20) { this.saveT = 0; this.save(); }
  }
  newDay() {
    const S = this.state; for (const p of S.pets) p.age++;
    if (this.mode === 'story') { const p = this.activePet(); const bonus = p ? Math.round(petMood(p) * 0.8) : 0; S.coins += 50 + bonus; this.toast(`☀️ Day ${S.day}. Daily allowance: +${50 + bonus} 🪙 (care bonus included)`, 'good'); this.checkStory(); }
    else if (this.mode === 'sandbox') this.toast(`☀️ Day ${S.day}`);
    this.save();
  }
  critical(p) { if (p._crit) return; p._crit = true; this.toast(`🚑 ${p.name} collapsed! An emergency vet visit was made automatically.`, 'bad'); const S = this.state; const cost = 200; if (this.mode !== 'sandbox') S.coins = Math.max(0, S.coins - cost); p.illness = null; p.needs.health = 55; for (const k of NEED_KEYS) p.needs[k] = Math.max(p.needs[k], 50); setTimeout(() => p._crit = false, 2000); }
  /* ---------- camera ---------- */
  updateCamera(dt) {
    const c = this.cam, sc = this.scene; if (!sc) return;
    const tgt = v3.add(sc.rig.kind === 'snake' ? sc.rig.path[Math.floor(sc.rig.path.length * 0.3)] : sc.actor.pos, sc.rig.kind === 'snake' ? [0, 0, 0] : sc.rig.center);
    const foc = this.inter && this.inter.focus ? this.inter.focus() : null; const tg2 = foc ? v3.lerp(tgt, foc, 0.65) : tgt;
    if (c.follow || foc) c.target = v3.lerp(c.target, tg2, Math.min(1, dt * 2.5));
    const cs = this.data.settings.reducedMotion ? 1 : Math.min(1, dt * 8); c.yaw = lerp(c.yaw, c.tYaw, cs); c.pitch = lerp(c.pitch, c.tPitch, cs); c.dist = lerp(c.dist, c.tDist, cs);
    const cp = Math.cos(c.pitch); c.pos = [c.target[0] + Math.cos(c.yaw) * cp * c.dist, c.target[1] + Math.sin(c.pitch) * c.dist, c.target[2] + Math.sin(c.yaw) * cp * c.dist];
    const env = sc.env; if (env.type !== 'aquarium' && env.type !== 'terrarium') c.pos[1] = Math.max(c.pos[1], (env.floorY || 0) + c.near * 4 + 0.01);
    if (env.type === 'room' || env.type === 'aviary' || env.type === 'clinic') { c.pos[0] = Math.max(c.pos[0], -3.3); c.pos[2] = Math.max(c.pos[2], -3.3); }
    if (env.tank) { const T = env.tank; if (Math.abs(c.pos[0]) < T.W / 2 + 0.02 && c.pos[1] < T.H + 0.02 && Math.abs(c.pos[2]) < T.D / 2 + 0.03) c.pos[2] = c.pos[2] >= 0 ? T.D / 2 + 0.04 : -T.D / 2 - 0.04; if (c.pos[2] < -T.D / 2 && c.pos[1] < T.H) c.pos[2] = T.D / 2 + 0.04; }
  }
  bindInput() {
    const cv = this.canvas; let drag = null, moved = 0; const pts = new Map(); let lpT = null, lastTap = 0, panMode = false;
    const clearLP = () => { if (lpT) { clearTimeout(lpT); lpT = null; } };
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; moved = 0;
      panMode = e.button === 1 || (e.button === 0 && e.shiftKey && !this.inter) || e.button === 2 && false;
      if (pts.size === 2) { clearLP(); this._pd = null; this._pm = null; if (this.inter) { this.inter.held = false; this._iCons = false; } return; }
      this._iCons = !!(this.inter && !panMode && this.inter.down(e));
      if (e.pointerType === 'touch' && !this.inter) { clearLP(); lpT = setTimeout(() => { lpT = null; if (moved < 10 && pts.size === 1 && this.onLongPress) { this.onLongPress(e.clientX, e.clientY); drag = null; } }, 550); }
    });
    cv.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size >= 2) { const a = [...pts.values()]; const d1 = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); const mid = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2];
        if (this._pd) this.zoom(this._pd / Math.max(1, d1)); this._pd = d1; if (this._pm) this.pan(mid[0] - this._pm[0], mid[1] - this._pm[1]); this._pm = mid; moved += 20; return; }
      const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved > 10) clearLP();
      if (panMode) { this.pan(dx, dy); return; }
      if (this.brushMode && this.brushAt && this.brushAt(e.clientX, e.clientY)) return;
      if (this.inter && (this.inter.move(e, true) || this._iCons)) return;
      const sens = (this.data.settings.sens || 1) * (e.pointerType === 'touch' ? 1.25 : 1); this.cam.tYaw += dx * 0.006 * sens; this.cam.tPitch = clamp(this.cam.tPitch + dy * 0.005 * sens, -0.25, 1.45);
    });
    const up = e => {
      clearLP(); const had = pts.has(e.pointerId); pts.delete(e.pointerId); if (pts.size < 2) { this._pd = null; this._pm = null; } if (!had) return; if (pts.size >= 1) { moved = 99; return; }
      const ic = this._iCons; this._iCons = false; if (this.inter) this.inter.up(e);
      if (!panMode && !ic && moved < 8 && drag && !(this.inter && this.inter.eatClicks)) { const now = performance.now(); if (e.pointerType === 'touch' && now - lastTap < 320 && !this.inter && this.onDoubleTap) { lastTap = 0; this.onDoubleTap(e.clientX, e.clientY); } else { lastTap = now; this.click(e.clientX, e.clientY); } }
      drag = null; panMode = false;
    };
    cv.addEventListener('pointermove', e => { if (!pts.has(e.pointerId) && this.inter) this.inter.move(e, false); });
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => { clearLP(); pts.delete(e.pointerId); this._pd = null; this._pm = null; panMode = false; });
    cv.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey) { this.zoom(Math.exp(e.deltaY * 0.01)); return; } this.zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
    window.addEventListener('keydown', e => { if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return; this.ui && this.ui.key(e); });
  }
  zoomLimits() { const sc = this.scene; if (!sc) return [0.1, 10]; const c = sc.env.cam; const R = sc.rig ? Math.max(0.02, sc.rig.dims.length * ((sc.rig.root.scl && sc.rig.root.scl[0]) || 1)) : 0.2; return [Math.max(this.cam.near * 6, Math.min(c.min * 0.6, R * 0.9)), c.max * 1.6]; }
  zoom(f) { const sc = this.scene; if (!sc) return; const [lo, hi] = this.zoomLimits(); this.cam.tDist = clamp(this.cam.tDist * f, lo, hi); }
  setZoom01(t) { const [lo, hi] = this.zoomLimits(); this.cam.tDist = lo * Math.pow(hi / lo, clamp(t, 0, 1)); }
  zoom01() { const [lo, hi] = this.zoomLimits(); return Math.log(this.cam.tDist / lo) / Math.log(hi / lo); }
  pan(dx, dy) { const sc = this.scene; if (!sc) return; const c = this.cam; c.follow = false; const k = c.dist * 0.0016; const fw = [-Math.cos(c.yaw), 0, -Math.sin(c.yaw)], rt = [Math.sin(c.yaw), 0, -Math.cos(c.yaw)];
    let t = v3.add(c.target, v3.add(v3.scale(rt, -dx * k), v3.scale(fw, dy * k))); const b = sc.env.bounds; if (b) { const m = 0.25 * Math.max(b[1] - b[0], b[3] - b[2]); t[0] = clamp(t[0], b[0] - m, b[1] + m); t[2] = clamp(t[2], b[2] - m, b[3] + m); } c.target = t; }
  overview() { const sc = this.scene; if (!sc) return; const b = sc.env.bounds; const c = this.cam; if (!b) { this.setZoom01(1); return; } c.follow = false; const fy = sc.env.floorY || 0; c.target = [(b[0] + b[1]) / 2, fy + 0.05, (b[2] + b[3]) / 2]; const span = Math.max(b[1] - b[0], b[3] - b[2]); const [lo, hi] = this.zoomLimits(); c.tDist = clamp(span * 1.15, lo, hi); c.tPitch = Math.max(c.tPitch, 0.55); }
  focusPet(close) { const c = this.cam; c.follow = true; const sc = this.scene; if (!sc || !sc.rig) return; const [lo, hi] = this.zoomLimits(); const R = sc.rig.dims.length * ((sc.rig.root.scl && sc.rig.root.scl[0]) || 1); c.tDist = clamp(close ? R * 1.6 : Math.max(R * 3, sc.env.cam.dist * 0.8), lo, hi); }
  click(x, y) {
    const sc = this.scene; if (!sc) return; const r = this.R.ray(x, y); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center);
    const rad = sc.rig.dims.radius * 0.9 + 0.01; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad;
    if (b * b - c >= 0 && -b > 0) { if (sc.kind === 'pet' && this.state) { const sp = SPECIES_BY_ID[sc.pet.sp]; this.doAction(sp.actions.includes('pet') ? 'pet' : sp.actions.includes('handle') ? 'handle' : 'feed', null); } else { sc.actor.command('pet'); this.ui.hearts(sc.actor); } }
  }
  sfx(kind) { if (!this.data.settings.sound) return; try { const A = this._ac || (this._ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(); o.connect(g); g.connect(A.destination); const t = A.currentTime;
    const f = { coin: [880, 1320], good: [523, 784], bad: [300, 180], purr: [70, 60], cook: [440, 660], heart: [60, 55], click: [600, 600] }[kind] || [440, 440];
    o.type = kind === 'purr' || kind === 'heart' ? 'sawtooth' : 'sine'; o.frequency.setValueAtTime(f[0], t); o.frequency.linearRampToValueAtTime(f[1], t + 0.15); g.gain.setValueAtTime(kind === 'purr' ? 0.04 : 0.07, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'purr' ? 0.6 : 0.25)); o.start(t); o.stop(t + 0.65); } catch (e) { } }
}
function shuffleArr(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const PET_NAMES = ['Bandit', 'Noodle', 'Clementine', 'Hazel', 'Pip', 'Admiral', 'Cheeks', 'Bramble', 'Zuri', 'Pepper', 'Biscuit', 'Mochi', 'Ziggy', 'Luna', 'Mango', 'Pickle', 'Olive', 'Waffles', 'Juniper', 'Kiwi', 'Pumpkin', 'Socks', 'Maple', 'Nugget', 'Pebble', 'Tofu', 'Sprout', 'Comet', 'Fig', 'Basil', 'Truffle', 'Nova', 'Echo', 'Marble', 'Taco', 'Peanut', 'Sushi', 'Willow', 'Blue', 'Ruby'];
function trickName(sp, n) { const T = { dog: ['Sit', 'Paw', 'Roll over', 'Play dead', 'Spin', 'High five', 'Fetch the newspaper'], cat: ['Sit', 'High five', 'Come when called', 'Jump through hoop', 'Fetch'], bird: ['Step up', 'Wave', 'Say hello', 'Turn around', 'Whistle a tune', 'Say your name'], rat: ['Come to name', 'Spin', 'Stand up', 'Jump to hand', 'Ring the bell'], raccoon: ['Open the puzzle box', 'Wash food', 'High five', 'Fetch'], weasel: ['Come', 'Sit up', 'Roll over'], fennec: ['Sit', 'Spin', 'Litter training'], skunk: ['Come', 'Sit', 'Spin'] }; const L = T[sp.id] || ['Recall', 'Target training', 'Station training']; return L[(n - 1) % L.length]; }
