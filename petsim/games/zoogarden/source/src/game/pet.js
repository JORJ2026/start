'use strict';
/* ===== Pet simulation (needs, habitat, illness) ===== */
const NEED_KEYS = ['hunger', 'thirst', 'energy', 'fun', 'hygiene', 'social'];
const NEED_LABEL = { hunger: 'Hunger', thirst: 'Thirst', energy: 'Energy', fun: 'Fun', hygiene: 'Hygiene', social: 'Social', health: 'Health' };
const NEED_ICON = { hunger: '🍖', thirst: '💧', energy: '⚡', fun: '🎾', hygiene: '🛁', social: '💞', health: '❤️' };
const BASE_DECAY = { hunger: 5, thirst: 7, energy: 4, fun: 6, hygiene: 2.5, social: 4 };
const DIFF_MULT = [0.55, 0.8, 1, 1.25, 1.55];
CONDITIONS.push({ id: 'poisoning', name: 'Food toxicity', g: [], sev: 3, complaint: 'ate something it shouldn\'t have and is vomiting.', f: { visual: 'Drooling, restless, vomiting.', stethoscope: 'Racing heart rate.', blood: 'Abnormal liver/kidney values.', thermometer: 'Slightly elevated temperature.' }, tx: 'Induce vomiting / activated charcoal & supportive care', sym: 'Poisoned' });
COND_BY_ID.poisoning = CONDITIONS[CONDITIONS.length - 1];

let _petId = Date.now() % 100000;
function newPet(spId, vi, name) {
  const sp = SPECIES_BY_ID[spId]; const hab = habitatFor(sp, sp.variants[vi]);
  const t0 = hab.temp ? clamp(22, hab.temp[0] + 1, hab.temp[1] - 1) : 22;
  return { id: 'p' + (++_petId), sp: spId, vi, name, needs: { hunger: 80, thirst: 85, energy: 80, fun: 70, hygiene: 85, social: 70, health: 100 }, bond: 5, age: 0, weight: 1, illness: null,
    habitat: { temp: Math.round(t0), setTemp: Math.round(t0), humidity: hab.humidity ? (hab.humidity[0] + hab.humidity[1]) / 2 : 45, setHum: hab.humidity ? Math.round((hab.humidity[0] + hab.humidity[1]) / 2) : 45, water: 90, clean: 90 }, collar: null, tricks: 0, lastMeal: -999, adopted: Date.now(), trained: 0,
    stats: { fed: 0, played: 0, petted: 0, groomed: 0, cleaned: 0, trained: 0, walks: 0, vet: 0, homemade: 0 }, trait: pick(Object.keys(typeof TRAITS !== 'undefined' ? TRAITS : { calm: 1 })), fav: pickFav(sp, sp.variants[vi]), favKnown: false, sex: Math.random() < 0.5 ? 'f' : 'm', bondMil: [], streak: 0 };
}
function pickFav(sp, v) { const diet = dietFor(sp, v); const f = ITEMS.filter(i => i.cat === 'food' && i.for.some(t => diet.includes(t))); return f.length ? pick(f).id : null; }
function migratePet(p) { const sp = SPECIES_BY_ID[p.sp]; if (!sp) return; if (!p.trait) p.trait = pick(Object.keys(TRAITS)); if (p.fav === undefined) p.fav = pickFav(sp, sp.variants[p.vi]); if (!p.sex) p.sex = Math.random() < 0.5 ? 'f' : 'm'; p.bondMil = p.bondMil || []; p.streak = p.streak || 0; p.stats = Object.assign({ fed: 0, played: 0, petted: 0, groomed: 0, cleaned: 0, trained: 0, walks: 0, vet: 0, homemade: 0 }, p.stats || {}); if (p.habitat && p.habitat.setHum === undefined) p.habitat.setHum = 45; }
function petMood(p) { const n = p.needs; const sp = SPECIES_BY_ID[p.sp]; let s = 0, w = 0; for (const k of NEED_KEYS) { const wt = (sp.needs[k] || 0) > 0 ? 1 : 0; s += n[k] * wt; w += wt; } let m = (s / Math.max(1, w)) * 0.7 + n.health * 0.3; if (p.illness) m -= 15; return clamp(m, 0, 100); }
function moodEmoji(m, p) { if (p && p.asleep) return '😴'; if (p && p.illness) return '🤒'; return m > 85 ? '😍' : m > 70 ? '😊' : m > 50 ? '🙂' : m > 30 ? '😟' : '😫'; }
function habitatStatus(p) {
  const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const hab = habitatFor(sp, v); const out = [];
  if (hab.temp) out.push({ k: 'temp', label: 'Temperature', val: p.habitat.temp.toFixed(1) + ' °C', ok: p.habitat.temp >= hab.temp[0] && p.habitat.temp <= hab.temp[1], range: hab.temp[0] + '–' + hab.temp[1] + ' °C' });
  if (hab.humidity) out.push({ k: 'humidity', label: 'Humidity', val: Math.round(p.habitat.humidity) + '%', ok: p.habitat.humidity >= hab.humidity[0] && p.habitat.humidity <= hab.humidity[1], range: hab.humidity[0] + '–' + hab.humidity[1] + '%' });
  if (sp.aquatic) out.push({ k: 'water', label: 'Water quality', val: Math.round(p.habitat.water) + '%', ok: p.habitat.water > 55, range: '> 55%' });
  out.push({ k: 'clean', label: 'Cleanliness', val: Math.round(p.habitat.clean) + '%', ok: p.habitat.clean > 40, range: '> 40%' });
  if (sp.needsUV) out.push({ k: 'uv', label: 'UVB lamp', val: p._hasUV ? 'On' : 'Missing!', ok: !!p._hasUV, range: 'required' });
  return out;
}
/* advance simulation by h game hours */
function simulatePet(p, h, ctx) {
  const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const d = ctx.diff || difficultyOf(p.sp, p.vi); const dm = DIFF_MULT[d - 1] * (ctx.decayMul ?? 1); const tm = (typeof TRAITS !== 'undefined' && TRAITS[p.trait] && TRAITS[p.trait].mul) || {};
  const N = p.needs; const hab = habitatFor(sp, v); const H = p.habitat; const owned = ctx.owned || {};
  p._hasUV = !!owned.uvb;
  // habitat dynamics
  let lo = owned.chiller ? 12 : 18, hi = owned.heater ? 36 : 24; if (sp.aquatic && !owned.heater) hi = 24;
  H.setTemp = clamp(H.setTemp, lo, hi);
  H.temp += (H.setTemp - H.temp) * Math.min(1, h * 0.8);
  if (hab.humidity) { const target = clamp(H.setHum ?? 45, 25, owned.humidifier ? 85 : 50); H.humidity += (target - H.humidity) * Math.min(1, h * 0.08); }
  if (sp.aquatic) { let wq = 3.2 * dm; if (owned.filter) wq *= 0.5; if (owned.plants) wq *= 0.8; H.water = clamp(H.water - wq * h, 0, 100); }
  H.clean = clamp(H.clean - 2.2 * h * dm * (owned.bigger ? 0.75 : 1), 0, 100);
  // needs
  const sleeping = !!p.asleep;
  for (const k of NEED_KEYS) {
    const rate = BASE_DECAY[k] * (sp.needs[k] || 0) * dm;
    if (rate <= 0) { N[k] = 100; continue; }
    let r = rate * (tm[k] || 1);
    if (sleeping) { if (k === 'energy') { N.energy = clamp(N.energy + 14 * h * (ctx.lightsOff ? 1.35 : 1), 0, 100); continue; } if (k === 'fun') r = 0; else r *= 0.45; }
    if (k === 'fun' && owned.bigger) r *= 0.8;
    if (k === 'hygiene') { if (sp.aquatic) { N.hygiene = H.water; continue; } N.hygiene = clamp(N.hygiene - r * h, 0, 100); N.hygiene = Math.min(N.hygiene, H.clean + 30); continue; }
    N[k] = clamp(N[k] - r * h, 0, 100);
  }
  if (sp.aquatic) N.thirst = 100;
  // habitat mismatch
  let bad = 0;
  if (hab.temp && (H.temp < hab.temp[0] - 0.5 || H.temp > hab.temp[1] + 0.5)) bad += 1 + Math.min(3, Math.max(hab.temp[0] - H.temp, H.temp - hab.temp[1]) / 3);
  if (hab.humidity && (H.humidity < hab.humidity[0] - 3 || H.humidity > hab.humidity[1] + 3)) bad += 0.6;
  if (sp.aquatic && H.water < 45) bad += (45 - H.water) / 15;
  if (sp.needsUV && !owned.uvb) bad += 0.8;
  let low = 0; for (const k of NEED_KEYS) if ((sp.needs[k] || 0) > 0 && N[k] < 15) low++;
  const healthDelta = -(low * 3 + bad * 2.2) * dm - (p.illness ? 2 * (COND_BY_ID[p.illness.id]?.sev || 1) : 0) + (low === 0 && bad === 0 && !p.illness ? 1.2 : 0);
  N.health = clamp(N.health + healthDelta * h, 0, 100);
  if (N.hunger > 96 && ctx.overfeed) p.weight = Math.min(1.6, p.weight + 0.002); else p.weight = Math.max(0.85, p.weight - 0.0004 * h);
  // bond
  if (N.social < 25) p.bond = Math.max(0, p.bond - 0.25 * h);
  // illness
  if (!p.illness && ctx.illness !== false) {
    const chance = 0.0035 * dm * (1 + (100 - N.health) / 35 + low * 0.8 + bad * 1.4) * h;
    if (Math.random() < chance) {
      const list = conditionsFor(sp).filter(c => c.id !== 'poisoning');
      let pickC = null;
      if (hab.temp && H.temp > hab.temp[1] + 1) pickC = list.find(c => c.id === 'heat_stroke' || c.id === 'gill_stress');
      if (!pickC && sp.aquatic && H.water < 45) pickC = list.find(c => c.id === 'fin_rot' || c.id === 'gill_stress');
      if (!pickC && sp.needsUV && !owned.uvb) pickC = list.find(c => c.id === 'mbd');
      if (!pickC && N.hygiene < 25) pickC = list.find(c => ['myco', 'fleas', 'mange', 'wet_tail', 'bumblefoot'].includes(c.id));
      if (!pickC && N.thirst < 15) pickC = list.find(c => c.id === 'dehydration');
      if (!pickC && p.weight > 1.3) pickC = list.find(c => c.id === 'obesity');
      if (!pickC) pickC = pick(list);
      if (pickC) { p.illness = { id: pickC.id, since: ctx.day }; ctx.onIll && ctx.onIll(p, pickC); }
    }
  }
  if (N.health <= 0 && ctx.onCritical) ctx.onCritical(p);
}
function dietMatch(sp, v, item) {
  const diet = dietFor(sp, v); if (item.cat === 'snack') return 'snack';
  if (item.homemade) return item.forSp && item.forSp.includes(sp.id) ? 'ok' : 'no';
  return item.for && item.for.some(t => diet.includes(t)) ? 'ok' : 'no';
}
function isToxic(sp, item) { if (!item.toxic) return false; const tags = new Set([sp.id, ...sp.groups]); return item.toxic.some(t => tags.has(t)); }
function isAwakeTime(sp, hour) { const night = hour < 6 || hour >= 20; return sp.nocturnal ? (night || hour >= 18 || hour < 8) : !night; }

/* ===== 3D actor: behaviour + procedural animation ===== */
class PetActor {
  constructor(game, pet, rig, env) {
    this.g = game; this.pet = pet; this.rig = rig; this.env = env; this.sp = SPECIES_BY_ID[pet.sp]; { const vv = this.sp.variants[pet.vi]; if (vv && vv.nocturnal && !this.sp.nocturnal) this.sp = Object.assign({}, this.sp, { nocturnal: true }); }
    this.state = 'idle'; this.timer = 1; this.target = null; this.speed = 0; this.phase = 0; this.t = 0;
    this.sitW = 0; this.lieW = 0; this.headPitch = 0; this.headYaw = 0; this.chew = 0; this.blink = 0; this.nextBlink = 2; this.wag = 0;
    const b = env.bounds; this.pos = [(b[0] + b[1]) / 2 + rand(-0.1, 0.1) * (b[1] - b[0]), env.floorY, (b[2] + b[3]) / 2 + rand(-0.1, 0.1) * (b[3] - b[2])];
    this.yaw = rand(0, TAU); this.queue = []; this.excite = 0; this.emoteT = 0;
    const L = rig.dims.length; this.walkSpeed = rig.kind === 'fish' ? L * 1.2 : rig.kind === 'snake' ? rig.P.len * 0.12 : rig.kind === 'bird' ? L * 1.5 : Math.max(0.05, (rig.P.legH || 0.1) * 2.2);
    if (rig.kind === 'fish') { this.pos = env.swim ? [0, (env.swim.y[0] + env.swim.y[1]) / 2, 0] : [0, env.floorY + rig.dims.height, 0]; this.vel = [0, 0, 0]; this.pitch = 0; }
    if (this.sp.bottomWalker && env.swim) this.pos[1] = env.floorY;
    if (rig.kind === 'bird') { this.perch = env.perches.length ? pick(env.perches) : null; if (this.perch) this.pos = this.perch.slice(); this.tilt = 0.9; this.fly = null; }
    if (rig.kind === 'snake') { this.initSnake(); }
    rig.root.pos = this.pos.slice(); rig.root.rot = [0, this.yaw, 0];
    this.prey = null; this.flakes = [];
    if (env.type === 'clinic') { this.pos = [0, env.floorY, 0]; this.clinic = true; }
    if (env.type === 'studio') { this.pos = [0, 0, 0]; this.studio = true; this.yaw = -0.6; }
  }
  initSnake() {
    const rig = this.rig; const c = [(this.env.bounds[0] + this.env.bounds[1]) * 0.5, this.env.floorY, (this.env.bounds[2] + this.env.bounds[3]) * 0.5];
    for (const p of rig.path) { p[0] += c[0]; p[1] = c[1] + rig.P.r * 0.9; p[2] += c[2]; }
    rig.root.pos = [0, 0, 0]; this.pos = rig.path[0].slice(); this.step = rig.P.len / (rig.N - 1); this.wig = 0; this.bulge = -1; rig.rebuild();
  }
  say(e) { this.g.ui && this.g.ui.emote(this, e); }
  headWorld() { const h = this.rig.head || this.rig.body; h && this.rig.root.updateWorld(null); return h ? h.worldPos() : this.pos; }
  command(cmd, data) { // from game actions
    const env = this.env; if (this.g._noCmd) return;
    if (this.clinic || this.studio) { if (cmd === 'pet') { this.react(); } return; }
    this.pet.asleep = false;
    switch (cmd) {
      case 'eat': if (this.rig.kind === 'fish') { this.spawnFlakes(); this.state = 'swim'; } else if (this.rig.kind === 'snake') { this.spawnPrey(); } else this.goTo(env.spots.foodBowl && (env.spots.foodBowl.pos || env.spots.foodBowl.worldPos()), 'eat'); break;
      case 'drink': if (env.spots.waterBowl) this.goTo(env.spots.waterBowl.pos || env.spots.waterBowl.worldPos(), 'drink'); break;
      case 'play': if (data === 'wheel' && env.wheel) this.goTo(env.wheel.pos, 'wheel'); else this.startPlay(); break;
      case 'sleep': this.goTo(env.spots.bed || this.pos, 'sleep'); break;
      case 'walk': this.state = 'walkies'; this.timer = 9; this.walkA = Math.atan2(this.pos[2], this.pos[0]); break;
      case 'pet': case 'groom': case 'handle': case 'train': case 'bath': case 'dustbath': this.react(cmd); if (cmd === 'pet') { this.petTimes = (this.petTimes || []).filter(t => this.t - t < 10); this.petTimes.push(this.t); if (this.petTimes.length >= 3) { setTimeout(() => this.say(pick(['🎵', '🎶'])), 500); this.g.sfx && this.g.voice && this.g.voice(this.sp, 'happy'); } } break;
      case 'call': { const c = data; if (this.rig.kind === 'fish' || this.sp.bottomWalker && env.swim) { if (env.swim) this.target3 = [clamp(c[0], env.swim.x[0], env.swim.x[1]), this.sp.bottomWalker ? env.floorY : (env.swim.y[0] + env.swim.y[1]) / 2, env.swim.z[1]]; this.timer = 6; this.excite = 1; if (this.sp.bottomWalker) { this.target = [this.target3[0], this.target3[2]]; this.state = 'call'; } } else if (this.rig.kind === 'bird') { let best = null, bd = 1e9; for (const p of env.perches) { const d = Math.hypot(p[0] - c[0], p[2] - c[2]); if (d < bd) { bd = d; best = p; } } if (best) this.startFly(best, 'react'); } else if (this.rig.kind === 'snake') { this.state = 'slither'; this.target = [c[0], c[2]]; this.timer = 10; } else { const b = env.bounds; this.target = [clamp(c[0], b[0], b[1]), clamp(c[2], b[2], b[3])]; this.state = 'call'; this.timer = 8; } break; }
      default: this.react();
    }
  }
  doTrick(type, dur = 1.6) { if (this.rig.kind === 'fish' || this.rig.kind === 'snake') { this.excite = 1; this.trickYaw0 = this.yaw; return; } this.state = 'trick'; this.trickType = type; this.trickDur = dur; this.timer = dur; this.trickYaw0 = this.yaw; }
  react(kind) { if (this.rig.kind === 'snake' || this.rig.kind === 'fish') { this.excite = 1; return; } this.state = 'react'; this.timer = kind === 'train' ? 2.2 : 1.8; this.reactKind = kind; this.excite = 1; this.speed = 0; }
  goTo(p, then) { if (!p) return; if (this.rig.kind === 'bird' && then !== 'eat' && then !== 'drink') { if (then === 'sleep' && this.env.perches.length) this.startFly(pick(this.env.perches), 'sleep'); else this.startFly(pick(this.env.perches), null); return; } if (this.rig.kind === 'bird') { this.startFly([p[0] + 0.05, this.env.floorY, p[2] + 0.05], then); return; } this.target = [p[0], p[2]]; this.then = then; this.state = 'goto'; }
  startPlay() {
    const toy = this.env.spots.toy; if (!toy || this.rig.kind === 'snake') { this.react(); return; }
    if (this.rig.kind === 'fish') { this.excite = 1; this.say('✨'); return; }
    const b = this.env.bounds; toy._vel = [rand(-1, 1) * (b[1] - b[0]) * 0.5, 0, rand(-1, 1) * (b[3] - b[2]) * 0.5]; toy._vy = this.walkSpeed * 3; this.state = 'chase'; this.timer = 7; this.playBounces = 3;
  }
  startFly(dst, then) { this.fly = { a: this.pos.slice(), b: dst.slice(), t: 0, dur: Math.max(0.8, v3.dist(this.pos, dst) / (this.walkSpeed * 2.2)) }; this.state = 'fly'; this.then = then; this.perch = null; }
  spawnFlakes(at) {
    const env = this.env; const sw = env.swim; const B = env.builder; const n = at ? 4 : 8;
    if (!this._flakeMesh) this._flakeMesh = B.mesh(gEllipsoid(1, 0.25, 1, 6, 4));
    for (let i = 0; i < n; i++) { const node = new Node('flake', this._flakeMesh, mat({ color: lin(pick(['#c86a30', '#e8b040', '#6a8a30'])), rough: 0.8, castShadow: false })); node.pos = at ? [clamp(at[0] + rand(-0.02, 0.02), sw.x[0], sw.x[1]), sw.y[1] + 0.02, clamp(at[2] + rand(-0.02, 0.02), sw.z[0], sw.z[1])] : [rand(-0.1, 0.1) * (sw.x[1] - sw.x[0]), sw.y[1] + 0.02, rand(-0.2, 0.2) * (sw.z[1] - sw.z[0])]; const s = Math.max(0.003, this.rig.dims.length * 0.05); node.scl = [s, s, s]; env.root.add(node); this.flakes.push(node); }
  }
  spawnPrey() {
    const env = this.env; const B = env.builder; const r = this.rig.P.r;
    const node = new Node('prey', B.mesh(gEllipsoidX(r * 1.6, r * 0.8, r * 0.85, 12, 8)), mat({ color: lin('#9a8a80'), rough: 0.9, bump: 3, bumpScale: [30, 30], bumpStr: 0.3 }));
    const b = env.bounds; node.pos = [lerp(b[0], b[1], 0.65), env.floorY + r * 0.8, lerp(b[2], b[3], 0.6)]; env.root.add(node); this.prey = node; this.state = 'hunt';
  }
  pickWander() {
    const b = this.env.bounds; let tries = 0, x, z;
    do { x = rand(b[0], b[1]); z = rand(b[2], b[3]); tries++; } while (tries < 10 && this.env.obstacles.some(o => x > o[0] && x < o[1] && z > o[2] && z < o[3]));
    this.target = [x, z];
  }
  think() {
    const N = this.pet.needs; const hour = this.g.state ? this.g.hourNow() : 12; const awake = isAwakeTime(this.sp, hour);
    if (this.clinic || this.studio) { this.state = 'idle'; this.timer = rand(2, 4); return; }
    const k = this.rig.kind;
    if (k === 'fish') { this.state = 'swim'; this.pickSwim(); this.timer = rand(3, 7); return; }
    if (k === 'snake') { if (Math.random() < 0.45 || N.energy < 30) { this.state = 'rest'; this.timer = rand(6, 14); } else { this.state = 'slither'; this.pickWander(); this.timer = rand(8, 16); } return; }
    if (N.energy < 22 || (!awake && Math.random() < 0.7)) { this.goTo(this.env.spots.bed || this.pos, 'sleep'); return; }
    if (N.hunger < 45 && this.env.spots.foodBowl && (this.env.foodLevel || 0) > 0.05) { this.command('eat'); return; }
    if (N.thirst < 45 && this.env.spots.waterBowl && (this.env.waterLevel || 0) > 0.05) { this.command('drink'); return; }
    if (k === 'bird') { const r = Math.random(); if (r < 0.45 && this.env.perches.length) this.startFly(pick(this.env.perches), null); else { this.state = 'idle'; this.timer = rand(2, 5); } return; }
    const r = Math.random(); const mood = petMood(this.pet); const sid = this.sp.id; const rodent = this.sp.groups.includes('rodent') && sid !== 'capybara';
    if (this.pet.illness && r < 0.55) { this.state = 'lie'; this.timer = rand(6, 12); return; }
    if (['dog', 'weasel', 'fennec'].includes(sid) && mood > 82 && N.energy > 55 && r < 0.1) { this.state = 'zoomies'; this.timer = 5; this.walkA = Math.atan2(this.pos[2], this.pos[0]); this.say('💨'); return; }
    if (this.env.outdoor && ['deer', 'capybara'].includes(sid) && r < 0.4) { this.state = 'graze'; this.pickWander(); this.timer = rand(6, 11); return; }
    if (this.sp.bottomWalker && r < 0.12) { this.state = 'gulp'; this.timer = 5; return; }
    if (this.env.wheel && r < 0.15 && N.energy > 40) { this.goTo(this.env.wheel.pos, 'wheel'); return; }
    if (this.rig.upright === 'rear' && r < 0.45) { this.state = 'rear'; this.timer = rand(3, 6); return; }
    if (this.rig.upright === true && r < 0.5) { this.state = 'sit'; this.timer = rand(4, 9); return; }
    if (rodent && r < 0.28) { this.state = 'rear'; this.timer = rand(1.8, 3); return; }
    if (r > 0.88) { this.state = Math.random() < 0.5 ? 'groomself' : 'sniff'; this.timer = rand(2, 4); return; }
    if (r < 0.5) { this.state = 'wander'; this.pickWander(); this.timer = 12; }
    else if (r < 0.7) { this.state = 'sit'; this.timer = rand(3, 7); }
    else if (r < 0.82) { this.state = 'lie'; this.timer = rand(4, 9); }
    else { this.state = 'idle'; this.timer = rand(2, 4); }
  }
  pickSwim() { const s = this.env.swim; this.target3 = [rand(s.x[0], s.x[1]), this.sp.bottomWalker ? this.env.floorY : rand(s.y[0], s.y[1]), rand(s.z[0], s.z[1])]; }
  moveTo(dt, tx, tz, spd) {
    const dx = tx - this.pos[0], dz = tz - this.pos[2]; const d = Math.hypot(dx, dz);
    const want = Math.atan2(-dz, dx); const da = angDiff(this.yaw, want); this.yaw += clamp(da, -dt * 4, dt * 4);
    const fwd = Math.cos(da) > 0.3 ? 1 : 0.25; if (this.pet.needs) spd *= lerp(0.6, 1.15, (this.pet.needs.energy || 50) / 100) * (this.pet.illness ? 0.65 : 1); this.speed = lerp(this.speed, spd * fwd * clamp(d / (this.walkSpeed * 0.5), 0.2, 1), Math.min(1, dt * 4));
    this.pos[0] += Math.cos(this.yaw) * this.speed * dt; this.pos[2] -= Math.sin(this.yaw) * this.speed * dt;
    const b = this.env.bounds; this.pos[0] = clamp(this.pos[0], b[0], b[1]); this.pos[2] = clamp(this.pos[2], b[2], b[3]);
    return d;
  }
  update(dt, cam) {
    this.t += dt; this.timer -= dt; this.excite = Math.max(0, this.excite - dt * 0.6);
    const k = this.rig.kind;
    if (!this.studio && !this.clinic && this.pet && this.pet.needs) { this.thinkT = (this.thinkT ?? rand(4, 8)) - dt; if (this.thinkT <= 0) { this.thinkT = rand(8, 12); const N = this.pet.needs; const sp = this.sp; let low = null, lv = 30; for (const kk of NEED_KEYS) if ((sp.needs[kk] || 0) > 0 && N[kk] < lv && !(this.pet.asleep && kk === 'energy')) { lv = N[kk]; low = kk; } if (low) this.say({ hunger: '🍖', thirst: '💧', energy: '💤', fun: '🎾', hygiene: '🧼', social: '💭' }[low]); else if (this.pet.illness) this.say('🤒'); } }
    if (k === 'fish') return this.updateFish(dt);
    if (k === 'snake') return this.updateSnake(dt);
    if (k === 'bird') return this.updateBird(dt, cam);
    this.updateQuad(dt, cam);
  }
  /* --------- quadruped --------- */
  updateQuad(dt, cam) {
    const rig = this.rig, P = rig.P, env = this.env; let wantSit = 0, wantLie = 0, headPitch = 0, eyesClosed = false, wheel = false;
    const ws = this.walkSpeed;
    switch (this.state) {
      case 'idle': this.speed = lerp(this.speed, 0, dt * 5); if (this.timer <= 0) this.think(); break;
      case 'wander': { const d = this.moveTo(dt, this.target[0], this.target[1], ws * 0.6); this.stuckT = this.speed < ws * 0.08 ? (this.stuckT || 0) + dt : 0; if (this.stuckT > 2) { this.pickWander(); this.stuckT = 0; } if (this.env.obstacles.some(o => this.pos[0] > o[0] && this.pos[0] < o[1] && this.pos[2] > o[2] && this.pos[2] < o[3])) this.pickWander(); if (d < ws * 0.15 || this.timer <= 0) { this.state = 'idle'; this.timer = rand(1, 3); } break; }
      case 'groomself': this.speed = lerp(this.speed, 0, dt * 6); wantSit = 0.7; headPitch = -0.55; this.groomYaw = 1.5 * Math.sign(Math.sin(this.t * 0.2) || 1); this.chew += dt * 6; if (this.timer <= 0) { this.groomYaw = 0; this.think(); } break;
      case 'sniff': this.speed = lerp(this.speed, ws * 0.12, dt * 3); headPitch = -0.7; this.groomYaw = Math.sin(this.t * 5) * 0.35; if (this.timer <= 0) { this.groomYaw = 0; this.think(); } break;
      case 'yawn': this.speed = 0; wantSit = 0.5; headPitch = 0.4; this.yawnJaw = 1; if (this.timer <= 0) { this.yawnJaw = 0; this.think(); } break;
      case 'rear': this.speed = lerp(this.speed, 0, dt * 6); wantSit = 1; this.rearW = 1; headPitch = 0.2 + Math.sin(this.t * 7) * 0.08; if (this.timer <= 0) { this.rearW = 0; this.think(); } break;
      case 'graze': { const d = this.moveTo(dt, this.target[0], this.target[1], ws * 0.12); headPitch = -1.05; this.chew += dt * 7; if (d < ws * 0.1 || this.timer <= 0) this.think(); break; }
      case 'circle': this.speed = ws * 0.25; this.yaw += dt * 4.4; if (this.timer <= 0) { this.state = 'sleep'; this.timer = rand(20, 40); } break;
      case 'zoomies': { this.walkA += dt * 2.2; const R0 = (env.bounds[1] - env.bounds[0]) * 0.28; this.moveTo(dt, Math.cos(this.walkA) * R0, Math.sin(this.walkA) * R0, ws * 2.4); if (this.timer <= 0) { this.state = 'idle'; this.timer = 2; } break; }
      case 'gulp': { const top = env.swim ? env.swim.y[1] : this.pos[1]; const f = this.timer > 2.5 ? 1 - (this.timer - 2.5) / 2.5 : this.timer / 2.5; this.pos[1] = lerp(env.floorY, top, smoothstep(0, 1, f)); this.speed = ws * 0.3; if (this.timer <= 0) { this.pos[1] = env.floorY; this.think(); } break; }
      case 'petted': this.speed = lerp(this.speed, 0, dt * 6); headPitch = 0.12; this.excite = Math.max(this.excite, 0.8); this.eyesHalf = true; wantSit = this.sp.id === 'dog' ? 0.6 : 0; if (this.timer <= 0) { this.eyesHalf = false; this.state = 'idle'; this.timer = 1; } break;
      case 'lure': { const tg = this.lureTarget || this.pos; const d = this.moveTo(dt, tg[0], tg[2], ws * 1.7); headPitch = -0.3; this.excite = 1; if (d < rig.dims.length * 0.55 && (this.pounceT || 0) <= 0) { this.pounceT = 0.45; this.onPounce && this.onPounce(); } if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break; }
      case 'fetch': { const tg = this.fetchTarget || this.pos; const d = this.moveTo(dt, tg[0], tg[2], ws * 1.8); this.excite = 1; if (d < rig.dims.length * 0.5 && this.onFetch) this.onFetch(); break; }
      case 'held': this.speed = 0; this.eyesHalf = true; break;
      case 'tub': this.speed = 0; break;
      case 'roll': this.speed = 0; wantLie = 1; this.rollA = (this.rollA || 0) + dt * 5; break;
      case 'leash': { const tg = this.leashTarget || this.pos; const d = this.moveTo(dt, tg[0], tg[2], ws * 0.9); this.excite = 0.6; if (d < ws * 0.25 && this.onLeashArrive) this.onLeashArrive(); break; }
      case 'trick': this.speed = 0; if (this.trickType === 'beg') { wantSit = 1; this.rearW = 1; } if (this.trickType === 'playdead' || this.trickType === 'rollover') wantLie = 1; if (this.timer <= 0) { this.rearW = 0; this.trickType = null; this.state = 'idle'; this.timer = 1; } break;
      case 'lookTreat': this.speed = lerp(this.speed, 0, dt * 6); wantSit = 0.5; headPitch = 0.35; break;
      case 'shake': this.speed = 0; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'goToy': { const tg = this.toyTarget || this.pos; const d = this.moveTo(dt, tg[0], tg[2], ws * 0.9); if (d < rig.dims.length * 0.7) { this.state = 'playToy'; this.timer = 4; } break; }
      case 'playToy': this.speed = 0; headPitch = -0.6 + Math.sin(this.t * 8) * 0.25; this.pawT = (this.pawT || 0) + dt; this.excite = 1; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; this.onToyDone && this.onToyDone(); } break;
      case 'call': { const d = this.moveTo(dt, this.target[0], this.target[1], ws * 1.1); if (d < rig.dims.length * 0.9 || this.timer <= 0) { this.react('pet'); this.say('❤️'); } break; }
      case 'goto': { const d = this.moveTo(dt, this.target[0], this.target[1], ws * (this.then === 'wheel' ? 0.8 : 0.7)); const reach = this.then === 'eat' || this.then === 'drink' ? rig.dims.length * 0.55 + 0.02 : ws * 0.12; if (d < reach) { this.state = this.then === 'sleep' && ['cat', 'dog', 'fennec', 'raccoon', 'weasel', 'skunk'].includes(this.sp.id) ? 'circle' : (this.then || 'idle'); if (this.state === 'circle') { this.timer = 1.4; break; } this.timer = this.then === 'sleep' ? rand(20, 40) : this.then === 'wheel' ? rand(8, 14) : 4.5; if (this.then === 'eat' || this.then === 'drink') { const tgt = this.target; this.yaw = Math.atan2(-(tgt[1] - this.pos[2]), tgt[0] - this.pos[0]); } } break; }
      case 'eat': case 'drink': this.speed = lerp(this.speed, 0, dt * 6); headPitch = -0.85; this.chew += dt * 10; this.g.consume && this.g.consume(this.pet, this.state, dt); if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'sit': this.speed = lerp(this.speed, 0, dt * 6); wantSit = 1; if (this.timer <= 0) this.think(); break;
      case 'lie': this.speed = lerp(this.speed, 0, dt * 6); wantLie = 1; if (this.timer <= 0) this.think(); break;
      case 'sleep': this.speed = 0; wantLie = 1; eyesClosed = true; headPitch = -0.35; this.pet.asleep = true; this.emoteT -= dt; if (this.emoteT <= 0) { this.say('💤'); this.emoteT = 3; } if ((this.timer <= 0 && this.pet.needs.energy > 85) || this.timer <= -60) { this.pet.asleep = false; this.state = 'yawn'; this.timer = 1.6; this.say('🥱'); } break;
      case 'react': this.speed = lerp(this.speed, 0, dt * 6); wantSit = this.reactKind === 'train' ? 1 : 0; headPitch = 0.25 + Math.sin(this.t * 8) * 0.1; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'chase': { const toy = env.spots.toy; const tp = toy.pos; const d = this.moveTo(dt, tp[0], tp[2], ws * 1.6); if (d < rig.dims.length * 0.6 && Math.hypot(toy._vel[0], toy._vel[2]) < ws * 0.4) { this.playBounces--; this.say('❗'); const b = env.bounds; toy._vel = [rand(-1, 1) * (b[1] - b[0]) * 0.45, 0, rand(-1, 1) * (b[3] - b[2]) * 0.45]; toy._vy = ws * 2.5; } if (this.playBounces <= 0 || this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break; }
      case 'walkies': { this.walkA += dt * ws * 0.9 / Math.max(0.5, (env.bounds[1] - env.bounds[0]) * 0.3); const R0 = (env.bounds[1] - env.bounds[0]) * 0.3; this.moveTo(dt, Math.cos(this.walkA) * R0, Math.sin(this.walkA) * R0, ws * 1.1); if (this.timer <= 0) { this.state = 'idle'; this.timer = 2; } break; }
      case 'wheel': { wheel = true; const w = env.wheel; this.speed = ws * 1.3 * (1 + this.excite + petMood(this.pet) / 200); this.pos[0] = w.pos[0]; this.pos[2] = w.pos[2]; this.yaw = 0; w.node.rot[2] -= dt * this.speed / w.r; if (this.timer <= 0) { this.state = 'wander'; this.pickWander(); this.timer = 8; } break; }
      default: this.state = 'idle';
    }
    // toy physics
    const toy = env.spots.toy; if (toy && toy._vel) { const tr = toy.radius || 0.05; toy._vy = (toy._vy || 0) - 9.8 * Math.max(0.15, tr * 4) * dt; toy.pos[1] += toy._vy * dt; if (toy.pos[1] < env.floorY + tr) { toy.pos[1] = env.floorY + tr; toy._vy = Math.abs(toy._vy) > 0.05 ? -toy._vy * 0.55 : 0; } toy.pos[0] += toy._vel[0] * dt; toy.pos[2] += toy._vel[2] * dt; const f = Math.pow(0.25, dt); toy._vel[0] *= f; toy._vel[2] *= f; const b = env.bounds; if (toy.pos[0] < b[0] || toy.pos[0] > b[1]) { toy._vel[0] *= -1; toy.pos[0] = clamp(toy.pos[0], b[0], b[1]); } if (toy.pos[2] < b[2] || toy.pos[2] > b[3]) { toy._vel[2] *= -1; toy.pos[2] = clamp(toy.pos[2], b[2], b[3]); } toy.rot[2] -= toy._vel[0] * dt / (toy.radius || 0.05); toy.rot[0] += toy._vel[2] * dt / (toy.radius || 0.05); }
    this.sitW = lerp(this.sitW, wantSit, Math.min(1, dt * 4)); this.lieW = lerp(this.lieW, wantLie, Math.min(1, dt * 3));
    const moving = this.speed / ws; const amp = clamp(moving, 0, 1.6) * 0.55;
    this.phase += dt * this.speed / Math.max(0.02, P.legH * 1.5) * PI;
    const breath = Math.sin(this.t * (eyesClosed ? 1.6 : 3.2)) * 0.015;
    const by = rig.bodyY;
    rig.body.pos[1] = by + Math.abs(Math.sin(this.phase)) * amp * by * 0.06 - this.sitW * by * 0.28 - this.lieW * (by - P.girth * 0.95);
    this.rearS = lerp(this.rearS || 0, this.rearW || 0, Math.min(1, dt * 5));
    const bp = rig.basePitch || 0; rig.body.rot[2] = bp + (this.sitW * 0.42 + this.rearS * 0.55) * (bp > 0.5 ? 0.35 : 1) + Math.sin(this.phase * 2) * amp * 0.03;
    if (rig.hopper && moving > 0.05) { rig.body.pos[1] += Math.max(0, Math.sin(this.phase)) * P.legH * 0.7 * clamp(moving, 0, 1.2); rig.body.rot[2] += Math.cos(this.phase) * 0.12 * clamp(moving, 0, 1); }
    if ((this.pounceT || 0) > 0) { this.pounceT -= dt; const kk = Math.sin(clamp((0.45 - this.pounceT) / 0.45, 0, 1) * PI); rig.body.pos[1] += kk * P.legH * 0.6; rig.body.rot[2] += kk * 0.35; }
    if (this.state === 'roll') rig.body.rot[0] = this.rollA;
    if (this.state === 'shake') rig.body.rot[0] = Math.sin(this.t * 45) * 0.3 * Math.min(1, this.timer);
    if (this.state === 'trick') { const tt = clamp(1 - this.timer / (this.trickDur || 1.6), 0, 1);
      if (this.trickType === 'spin') this.yaw = this.trickYaw0 + tt * TAU;
      if (this.trickType === 'rollover') rig.body.rot[0] = tt * TAU;
      if (this.trickType === 'playdead') rig.body.rot[0] = Math.min(1, tt * 3) * PI / 2;
      if (this.trickType === 'jump') rig.body.pos[1] += Math.sin(tt * PI) * P.legH * 1.1; }
    if (this.state === 'playToy' && rig.legs[0]) { rig.legs[0].hip.rot[2] = rig.legs[0].a1 - 0.6 - Math.abs(Math.sin(this.t * 7)) * 0.6; }
    if (rig.torso && this.pet.weight) { const w = this.pet.weight - 1; rig.torso.scl = [1, 1 + w * 0.6, 1 + w * 0.9]; }
    if (rig.cheekPouches) { const c = this.state === 'eat' ? 1 : 0; this.cheekS = lerp(this.cheekS || 0, c, Math.min(1, dt * 2)); rig.cheekPouches.forEach(n => { const k = 0.05 + this.cheekS; n.scl = [k, k, k]; }); }
    rig.body.rot[0] = Math.sin(this.phase) * amp * 0.04;
    rig.body.scl = [1, 1 + breath, 1 + breath];
    if (wheel) rig.body.pos[1] = by + (env.wheel ? 0.015 : 0);
    for (let i = 0; i < rig.legs.length; i++) {
      const L = rig.legs[i]; const off = rig.hopper ? (L.front ? 0.6 : 0) : (i === 0 || i === 3) ? 0 : PI; const ph = this.phase + off;
      const sw = Math.sin(ph) * amp; const lift = Math.max(0, Math.cos(ph)) * amp;
      let hr = L.a1 + sw * 0.75, kr = L.a2 + (L.front ? -lift * 1.1 : lift * 0.9);
      if (!L.front) { hr = lerp(hr, 1.15, this.sitW); kr = lerp(kr, -2.2, this.sitW); } else { hr = lerp(hr, -0.25, this.sitW); }
      if (L.front) { hr = lerp(hr, -1.35, this.lieW); kr = lerp(kr, 0.25, this.lieW); hr = lerp(hr, -0.9, this.rearS); kr = lerp(kr, 1.2, this.rearS); } else { hr = lerp(hr, 1.35, this.lieW); kr = lerp(kr, -2.5, this.lieW); }
      L.hip.rot[2] = hr; L.knee.rot[2] = kr; L.foot.rot[2] = -(hr + kr) * 0.85;
    }
    if (this.state === 'held') for (const L of rig.legs) { L.hip.rot[2] = L.a1 + Math.sin(this.t * 2 + (L.front ? 0 : 1)) * 0.15; L.knee.rot[2] = L.a2 * 0.3; }
    if (this.state === 'playToy' && rig.legs[0]) rig.legs[0].hip.rot[2] = rig.legs[0].a1 - 0.6 - Math.abs(Math.sin(this.t * 7)) * 0.6;
    // tail
    const mood = petMood(this.pet); const happy = mood / 100 + this.excite;
    const isDog = this.sp.id === 'dog' || this.sp.id === 'fennec';
    const wf = isDog ? 6 + happy * 8 : 1.5 + happy; const wa = isDog ? 0.15 + happy * 0.35 : 0.08 + this.excite * 0.2;
    this.wag += dt * wf;
    rig.tail.forEach((s, i) => { const n = rig.tail.length; s.node.rot[1] = Math.sin(this.wag - i * 0.6) * wa * (0.4 + i / n); s.node.rot[2] = s.rest[2] + (i === 0 && mood < 40 ? 0.45 : 0) + (this.sp.id === 'cat' ? -this.excite * 0.25 : 0) - this.lieW * (i === 0 ? -0.3 : 0.02) + Math.sin(this.t * 1.3 + i) * 0.03; });
    // head
    let lookYaw = 0, lookPitch = 0;
    if (cam && this.state !== 'sleep' && this.state !== 'eat' && this.state !== 'drink') {
      const hw = rig.root.pos; const dx = cam.pos[0] - hw[0], dz = cam.pos[2] - hw[2]; const a = angDiff(this.yaw, Math.atan2(-dz, dx));
      const ptr = this.g.pointer; let pa = null; if (ptr && this.t - (this.g.pointerT || 0) < 3) { pa = angDiff(this.yaw, Math.atan2(-(ptr[2] - hw[2]), ptr[0] - hw[0])); }
      if (pa !== null && Math.abs(pa) < 1.7 && (this.state === 'idle' || this.state === 'sit' || this.state === 'lie' || this.state === 'wander')) { lookYaw = clamp(pa, -1.0, 1.0); lookPitch = -0.1; }
      else if (Math.abs(a) < 1.6 && (this.state === 'idle' || this.state === 'sit' || this.state === 'react' || this.state === 'lie')) { lookYaw = clamp(a, -0.9, 0.9); lookPitch = 0.1; }
      else lookYaw = Math.sin(this.t * 0.4) * 0.3 * (1 - moving);
    }
    this.headYaw = lerp(this.headYaw, lookYaw + (this.groomYaw || 0), Math.min(1, dt * 3)); this.tiltA = Math.max(0, (this.tiltA || 0) - dt * 0.5); this.headPitch = lerp(this.headPitch, headPitch + lookPitch - this.sitW * 0.3 - this.lieW * 0.1, Math.min(1, dt * 4));
    rig.headPivot.rot[1] = this.headYaw; rig.headPivot.rot[2] = this.headPitch; rig.headPivot.rot[0] = (this.state === 'react' ? Math.sin(this.t * 6) * 0.15 : 0) + this.tiltA * 0.4;
    if (rig.jaw) rig.jaw.rot[2] = this.yawnJaw ? -0.75 : (this.state === 'eat' || this.state === 'drink' || this.state === 'graze') ? -Math.abs(Math.sin(this.chew)) * 0.3 : (isDog && moving > 1 ? -0.25 : 0);
    // ears
    rig.ears.forEach((e, i) => { const tw = Math.max(0, Math.sin(this.t * 0.7 + i * 2.1) - 0.97) * 12; e.node.rot[0] = e.rest[0] + tw * 0.15 * e.side; e.node.rot[2] = e.rest[2] + (e.floppy ? Math.sin(this.phase * 2) * amp * 0.25 : 0) - ((this.pet.illness || mood < 35) && !e.floppy ? 0.55 : 0); });
    // blink
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blink = 0.15; this.nextBlink = rand(2, 6); } this.blink -= dt;
    const ey = eyesClosed || (this.state === 'trick' && this.trickType === 'playdead') ? 0.08 : this.blink > 0 ? 0.15 : this.eyesHalf ? 0.45 : 1; rig.eyes.forEach(e => e.scl = [1, lerp(e.scl[1], ey, Math.min(1, dt * 25)), 1]);
    if (this.state !== 'petted' && this.state !== 'held') this.eyesHalf = false;
    if (this.lookAt3 && this.state === 'lookTreat') { const a = angDiff(this.yaw, Math.atan2(-(this.lookAt3[2] - this.pos[2]), this.lookAt3[0] - this.pos[0])); rig.headPivot.rot[1] = clamp(a, -1.2, 1.2); if (Math.abs(a) > 1.0) this.yaw += clamp(a, -1, 1) * dt * 2.5; }
    rig.root.pos = [this.pos[0], this.pos[1] + (this.liftY || 0), this.pos[2]]; rig.root.rot = [0, this.yaw, 0];
    if (this.sp.bottomWalker && env.swim && this.state !== 'gulp') { rig.root.pos[1] = env.floorY + Math.sin(this.t * 0.8) * 0.002; }
    if (this.studio) { this.yaw += dt * 0.25; }
  }
  /* --------- bird --------- */
  updateBird(dt, cam) {
    const rig = this.rig, P = rig.P; let flap = 0, tiltT = 0.85, headDown = 0, eyesClosed = false, spread = 0;
    switch (this.state) {
      case 'fly': {
        const f = this.fly; f.t += dt / f.dur; const t = clamp(f.t, 0, 1);
        const arc = Math.sin(t * PI) * Math.max(0.15, v3.dist(f.a, f.b) * 0.25);
        this.pos = [lerp(f.a[0], f.b[0], t), lerp(f.a[1], f.b[1], t) + arc, lerp(f.a[2], f.b[2], t)];
        const dx = f.b[0] - f.a[0], dz = f.b[2] - f.a[2]; if (Math.hypot(dx, dz) > 0.01) this.yaw = lerp(this.yaw, this.yaw + angDiff(this.yaw, Math.atan2(-dz, dx)), Math.min(1, dt * 6));
        flap = 1; spread = 1; tiltT = 0.12;
        if (t >= 1) { this.perch = f.b; this.state = this.then || 'idle'; this.timer = this.then === 'sleep' ? rand(20, 40) : this.then ? 4.5 : rand(2, 5); }
        break; }
      case 'eat': case 'drink': headDown = 1; tiltT = 0.35; this.g.consume && this.g.consume(this.pet, this.state, dt); if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'sleep': eyesClosed = true; this.pet.asleep = true; this.emoteT -= dt; if (this.emoteT <= 0) { this.say('💤'); this.emoteT = 3; } if (this.timer <= 0 && this.pet.needs.energy > 85) { this.pet.asleep = false; this.think(); } break;
      case 'react': spread = 0.6; flap = 1; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'petted': eyesClosed = this.blink > 0; headDown = 0.35; rig.headPivot.rot[0] = 0.4; if (this.timer <= 0) { rig.headPivot.rot[0] = 0; this.state = 'idle'; this.timer = 1; } break;
      case 'held': spread = 0.15; break;
      case 'trick': spread = 0.5; flap = 1; if (this.trickType === 'spin') this.yaw = this.trickYaw0 + clamp(1 - this.timer / (this.trickDur || 1.6), 0, 1) * TAU; if (this.timer <= 0) { this.state = 'idle'; this.timer = 1; } break;
      case 'goToy': { const tg = this.toyTarget; this.startFly([tg[0], this.env.floorY, tg[2]], 'react'); break; }
      case 'dance': rig.body.rot[0] = Math.sin(this.t * 7) * 0.18; headDown = 0.25 + Math.sin(this.t * 14) * 0.25; if (this.timer <= 0) { rig.body.rot[0] = 0; this.state = 'idle'; this.timer = 1; } break;
      case 'preen': headDown = 0.5; this.preenYaw = 2.3 * (Math.sin(this.t * 0.5) > 0 ? 1 : -1); if (this.timer <= 0) { this.preenYaw = 0; this.state = 'idle'; this.timer = 1; } break;
      default: if (this.timer <= 0) { const r = Math.random(); if (r < 0.15 && petMood(this.pet) > 80) { this.state = 'dance'; this.timer = 3; this.say('🎶'); } else if (r < 0.3) { this.state = 'preen'; this.timer = 2.5; } else this.think(); }
    }
    this.tilt = lerp(this.tilt, tiltT, Math.min(1, dt * 5));
    rig.body.rot[2] = this.tilt; rig.headPivot.rot[2] = -this.tilt * 0.85 - headDown * 0.9 + Math.sin(this.t * 2.3) * 0.05;
    const look = cam ? clamp(angDiff(this.yaw, Math.atan2(-(cam.pos[2] - this.pos[2]), cam.pos[0] - this.pos[0])), -1.2, 1.2) : 0;
    rig.headPivot.rot[1] = this.state === 'fly' ? 0 : this.state === 'preen' ? this.preenYaw : (Math.floor(this.t * 0.7) % 3 === 0 ? look : Math.sin(Math.floor(this.t * 1.3) * 1.7) * 0.8);
    for (const w of rig.wings) { const fl = flap ? Math.sin(this.t * 22) * 0.9 : 0; w.node.rot = [w.side * (-0.05 - spread * (1.35 + fl)), w.side * (-0.08 - spread * 0.2), -0.12 + spread * 0.1]; }
    if (rig.tailNode) rig.tailNode.rot[2] = rig.tailRest[2] + Math.sin(this.t * 1.7) * 0.04 - (this.state === 'fly' ? 0.1 : 0);
    rig.legs.forEach(l => { l.rot = [0, 0, this.state === 'fly' ? 1.2 : 0]; });
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blink = 0.15; this.nextBlink = rand(2, 6); } this.blink -= dt;
    const ey = eyesClosed ? 0.08 : this.blink > 0 ? 0.15 : 1; rig.eyes.forEach(e => e.scl = [1, ey, 1]);
    rig.body.scl = [1, 1 + Math.sin(this.t * 5) * 0.015, 1];
    rig.root.pos = [this.pos[0], this.pos[1] + (this.liftY || 0), this.pos[2]]; rig.root.rot = [0, this.yaw, 0];
    if (this.studio) { this.yaw += dt * 0.25; this.pos = [0, 0, 0]; }
  }
  /* --------- fish --------- */
  updateFish(dt) {
    const rig = this.rig, env = this.env; const sw = env.swim || { x: [-0.2, 0.2], y: [0.05, 0.3], z: [-0.1, 0.1] };
    let tgt = this.target3 || this.pos; let spd = this.walkSpeed * (0.5 + this.excite);
    if (this.flakes.length) { let best = null, bd = 1e9; for (const f of this.flakes) { const d = v3.dist(f.pos, this.pos); if (d < bd) { bd = d; best = f; } } tgt = best.pos; spd = this.walkSpeed * 1.3; if (bd < rig.dims.length * 0.35) { env.root.remove(best); this.flakes.splice(this.flakes.indexOf(best), 1); this.g.consume && this.g.consume(this.pet, 'eat', 0.6); this.say('😋'); } }
    for (const f of this.flakes) { f.pos[1] = Math.max(env.floorY + 0.005, f.pos[1] - dt * 0.02); f.pos[0] += Math.sin(this.t + f.id) * dt * 0.005; }
    if (this.studio || this.clinic) { tgt = [Math.cos(this.t * 0.25) * rig.dims.length * 1.2, this.clinic ? env.floorY + rig.dims.height : rig.dims.height * 0.9, Math.sin(this.t * 0.25) * rig.dims.length * 1.2]; spd = this.walkSpeed * 0.3; }
    const d = v3.sub(tgt, this.pos); const dist = v3.len(d);
    if (!this.flakes.length && (dist < rig.dims.length * 0.4 || this.timer <= 0) && !this.studio && !this.clinic) { if (this.timer <= 0 || !this.excite) { this.pickSwim(); this.timer = rand(3, 8); } }
    const night = this.g.state && !isAwakeTime(this.sp, this.g.hourNow()); if (night && !this.flakes.length) spd *= 0.3;
    const want = Math.atan2(-d[2], d[0]); this.yaw += clamp(angDiff(this.yaw, want), -dt * 2, dt * 2);
    const wantP = clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -0.6, 0.6); this.pitch = lerp(this.pitch || 0, wantP, Math.min(1, dt * 2));
    this.speed = lerp(this.speed, spd * clamp(dist / (rig.dims.length * 0.5), 0.15, 1), Math.min(1, dt * 2));
    this.pos[0] += Math.cos(this.yaw) * Math.cos(this.pitch) * this.speed * dt; this.pos[2] -= Math.sin(this.yaw) * Math.cos(this.pitch) * this.speed * dt; this.pos[1] += Math.sin(this.pitch) * this.speed * dt;
    if (!this.studio && !this.clinic) { this.pos[0] = clamp(this.pos[0], sw.x[0], sw.x[1]); this.pos[1] = clamp(this.pos[1], sw.y[0], sw.y[1]); this.pos[2] = clamp(this.pos[2], sw.z[0], sw.z[1]); }
    const wph = (this.wph || 0) + dt * (4 + this.speed / Math.max(0.01, rig.dims.length) * 6); this.wph = wph;
    rig.bodyMat.wavePhase = wph; rig.finMat.wavePhase = wph;
    const amp = rig.dims.length / 1.4 * (0.05 + clamp(this.speed / this.walkSpeed, 0, 1.5) * 0.05); rig.bodyMat.wave[0] = amp; rig.finMat.wave[0] = amp;
    rig.root.pos = this.pos.slice(); rig.root.rot = [0, this.yaw, this.pitch];
    this.nextBlink -= dt;
    if (this.g.state && this.pet.needs.health < 30) rig.root.rot[0] = 0.4; // listing when sick
  }
  /* --------- snake --------- */
  updateSnake(dt) {
    const rig = this.rig, env = this.env, P = rig.P; const path = rig.path; let moving = false; let spd = this.walkSpeed;
    if (this.state === 'hunt' && this.prey) { this.target = [this.prey.pos[0], this.prey.pos[2]]; spd *= 1.3; }
    if (this.state === 'coil') { this.coilA = (this.coilA || 0) + dt * 0.9; const R = Math.max(P.r * 3, P.len * 0.05); this.target = [this.coilC[0] + Math.cos(this.coilA) * R, this.coilC[2] - Math.sin(this.coilA) * R]; spd *= 0.3; }
    if (this.state === 'slither' || this.state === 'hunt' || this.state === 'coil') {
      const head = path[0]; const dx = this.target[0] - head[0], dz = this.target[1] - head[2]; const d = Math.hypot(dx, dz);
      this.wig += dt * 3.2; const want = Math.atan2(-dz, dx) + Math.sin(this.wig) * 0.7;
      this.yaw += clamp(angDiff(this.yaw, want), -dt * 2.5, dt * 2.5);
      const step = spd * dt; head[0] += Math.cos(this.yaw) * step; head[2] -= Math.sin(this.yaw) * step;
      const b = env.bounds; head[0] = clamp(head[0], b[0], b[1]); head[2] = clamp(head[2], b[2], b[3]);
      moving = true;
      if (this.state === 'hunt' && !this.prey) { this.state = 'idle'; this.timer = 1; }
      if (this.state === 'hunt' && this.prey && d < P.headL * 1.2) { env.root.remove(this.prey); this.prey = null; this.bulge = 0.05; this.state = 'rest'; this.timer = 15; this.g.consume && this.g.consume(this.pet, 'eat', 6); this.say('😋'); }
      else if (this.state === 'coil') { if (this.timer <= 0) { this.state = 'rest'; this.timer = rand(8, 16); } } else if (d < P.headL || this.timer <= 0) { if (this.state === 'slither') { if (Math.random() < 0.5) { this.state = 'coil'; this.coilC = path[0].slice(); this.coilA = 0; this.timer = rand(6, 10); } else { this.state = 'rest'; this.timer = rand(5, 12); } } }
    } else if (this.timer <= 0) this.think();
    if (moving) {
      for (let k = 1; k < path.length; k++) { const a = path[k - 1], c = path[k]; const dx = c[0] - a[0], dz = c[2] - a[2]; const l = Math.hypot(dx, dz) || 1; c[0] = a[0] + dx / l * this.step; c[2] = a[2] + dz / l * this.step; }
    }
    if (this.bulge >= 0) { this.bulge += dt * 0.03; if (this.bulge > 0.8) this.bulge = -1; }
    if (moving || this.bulge >= 0 || !this._built) { rig.rebuild(this.bulge); this._built = true; }
    const h0 = path[0], h1 = path[1]; const dir = v3.norm(v3.sub(h0, h1));
    rig.head.pos = [h0[0] + dir[0] * P.r * 0.2, h0[1], h0[2] + dir[2] * P.r * 0.2]; const e = eulerFromDir(dir); rig.head.rot = [0, e[1], 0.08 + (this.state === 'hunt' ? 0.1 : 0)];
    const tf = (this.t * (this.state === 'hunt' ? 1.6 : 0.6)) % 3; rig.tongue.scl = [tf < 0.35 ? Math.sin(tf / 0.35 * PI) : 0.01, 1, 1];
    if (this.studio || this.clinic) rig.root.rot[1] += dt * 0.15;
  }
}
