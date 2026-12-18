/* KEPT Release 1 — laser pointer, personality attributes, beds, costumes, about screen.
   Produced by Jack Orville Rose Jr. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data, UI = K.ui, Pet = K.Pet;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  K.VERSION = '1.0.0'; K.RELEASE = 'Release 1'; K.AUTHOR = 'Jack Orville Rose Jr';
  document.title = 'KEPT — Release 1 · a first-person horror pet simulator';
  const R = (K.rel = {});
  const A = () => K.activity, kit = () => K.activity.kit;
  const clamp = U.clamp;

  /* ============================ 20 ATTRIBUTES ============================ */
  const AT = (K.attrs = {});
  AT.LIST = [
    ['curiosity', 'Curiosity', 'Cautious', 'Inquisitive', 'Wanders off to investigate things.'],
    ['boldness', 'Boldness', 'Timid', 'Fearless', 'Walks toward scary events instead of away.'],
    ['energy', 'Energy', 'Mellow', 'Hyper', 'Bursts of zoomies; burns energy and water faster.'],
    ['affection', 'Affection', 'Aloof', 'Cuddly', 'Bond grows faster from petting, grooming and play.'],
    ['playfulness', 'Playfulness', 'Serious', 'Playful', 'Gets bored faster but loves toys more.'],
    ['intelligence', 'Intelligence', 'Simple', 'Brilliant', 'Learns tricks faster.'],
    ['loyalty', 'Loyalty', 'Fickle', 'Devoted', 'Bond decays slowly when you are busy.'],
    ['independence', 'Independence', 'Clingy', 'Self-reliant', 'Neglect hurts its mood less.'],
    ['appetite', 'Appetite', 'Picky', 'Ravenous', 'Gets hungry faster; food is more rewarding.'],
    ['neatness', 'Neatness', 'Messy', 'Fastidious', 'Stays clean longer.'],
    ['sociability', 'Sociability', 'Loner', 'Social', 'Follows you and enjoys other pets.'],
    ['patience', 'Patience', 'Impatient', 'Placid', 'Takes less harm from low needs.'],
    ['mischief', 'Mischief', 'Well-behaved', 'Troublemaker', 'Knocks things over and steals things.'],
    ['vocalness', 'Vocalness', 'Quiet', 'Chatty', 'Calls out and answers you.'],
    ['nervousness', 'Nervousness', 'Calm', 'Jumpy', 'Reacts badly to horror events.'],
    ['aggression', 'Aggression', 'Gentle', 'Feisty', 'May lash out during baths and medicine.'],
    ['stubbornness', 'Stubbornness', 'Obedient', 'Obstinate', 'Resists training.'],
    ['sleepiness', 'Sleepiness', 'Light sleeper', 'Heavy sleeper', 'Needs more rest; sleeps deeper in a good bed.'],
    ['greed', 'Greed', 'Content', 'Greedy', 'Treats are extra rewarding; steals food.'],
    ['vanity', 'Vanity', 'Plain', 'Fashionista', 'Loves costumes; unhappy without them if high.']
  ];
  const BIAS = {
    cat: { independence: 25, curiosity: 15, affection: -8, mischief: 15, neatness: 25, vocalness: 5, sleepiness: 20 }, dog: { loyalty: 30, affection: 25, sociability: 25, energy: 10, intelligence: 8, independence: -25, playfulness: 15, vocalness: 10 },
    raccoon: { curiosity: 30, mischief: 35, intelligence: 15, greed: 20, neatness: 15 }, weasel: { energy: 30, mischief: 30, playfulness: 25, curiosity: 20, stubbornness: 10 }, possum: { nervousness: 15, sleepiness: 15, boldness: -15, aggression: -10 },
    deer: { nervousness: 35, boldness: -30, independence: 10 }, bird: { vocalness: 35, intelligence: 12, sociability: 15, curiosity: 10 }, squirrel: { energy: 30, greed: 25, nervousness: 20, curiosity: 15 },
    mouse: { nervousness: 20, energy: 15, appetite: 15 }, rat: { intelligence: 25, sociability: 25, affection: 10, curiosity: 20 }, hamster: { sleepiness: 20, greed: 25, independence: 20, aggression: 8 },
    fish: { energy: -10, vocalness: -40, affection: -25, loyalty: -10 }, snake: { energy: -25, vocalness: -40, patience: 20, affection: -20, independence: 30 }, chinchilla: { energy: 20, nervousness: 15, neatness: 20, vanity: 10 },
    monkey: { intelligence: 25, mischief: 30, curiosity: 25, sociability: 20, vanity: 10 }, ape: { intelligence: 35, sociability: 20, affection: 15, stubbornness: 20 }, lemur: { sociability: 25, playfulness: 20, vanity: 15 },
    rabbit: { nervousness: 15, neatness: 15, sociability: 10 }, guineapig: { vocalness: 25, sociability: 20, appetite: 20 }, hedgehog: { independence: 25, nervousness: 10, sleepiness: 15 }, fox: { curiosity: 25, mischief: 20, independence: 15 },
    skunk: { stubbornness: 20, aggression: 8, curiosity: 10 }, otter: { playfulness: 35, energy: 25, curiosity: 15, mischief: 10 }, sloth: { energy: -35, sleepiness: 35, patience: 25 }, pig: { appetite: 30, intelligence: 20, greed: 25, stubbornness: 10 }, goat: { stubbornness: 25, mischief: 25, curiosity: 20, appetite: 15 }
  };
  const rngFrom = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  AT.ensure = function (pet) {
    const r = pet.rec; if (r.attr && Object.keys(r.attr).length >= 20) return r.attr;
    const rnd = rngFrom(U.hash(String(r.uid || r.name) + pet.breed.id)), b = BIAS[pet.sp.id] || {};
    r.attr = {}; AT.LIST.forEach(a => { r.attr[a[0]] = Math.round(clamp(50 + (b[a[0]] || 0) + (rnd() + rnd() - 1) * 55, 3, 98)); });
    return r.attr;
  };
  AT.word = (a, v) => v >= 72 ? a[3] : v <= 28 ? a[2] : 'Balanced';
  AT.top = function (pet, n) { const at = AT.ensure(pet); return AT.LIST.map(a => ({ a, d: Math.abs(at[a[0]] - 50) })).sort((x, y) => y.d - x.d).slice(0, n || 3).map(x => AT.word(x.a, at[x.a[0]])); };
  const m = (v, coef) => 1 + (v - 50) / 50 * coef; // 0.5..1.5 style multiplier

  const oTick = Pet.prototype.tick;
  Pet.prototype.tick = function (gm, ctx) {
    if (this.rec.dead || gm <= 0) return oTick.call(this, gm, ctx);
    const at = AT.ensure(this), s = this.rec.stats, b = Object.assign({}, s), h = gm / 60;
    const r = oTick.call(this, gm, ctx);
    const mult = {
      hunger: m(at.appetite, 0.35) * m(at.energy, 0.1), thirst: m(at.energy, 0.25), hygiene: 1 / m(at.neatness, 0.45), fun: m(at.playfulness, 0.35) / m(at.independence, 0.2), energy: m(at.energy, 0.2) * m(at.sleepiness, 0.15), bond: 1 / m(at.loyalty, 0.5) * m(at.independence, -0.2), health: 1 / m(at.patience, 0.3)
    };
    Object.keys(mult).forEach(k => { const d = s[k] - b[k]; if (d < 0) s[k] = clamp(b[k] + d * mult[k], 0, 100); });
    if (this.sleeping) { const bed = R.bedOf(this); if (bed) s.energy = clamp(s.energy + 16 * h * ((bed.rest || 1) - 1) * m(at.sleepiness, 0.3), 0, 100); }
    const worn = R.wornCount(this);
    if (worn) { if (at.vanity > 55) { s.fun = clamp(s.fun + worn * 0.9 * h, 0, 100); s.bond = clamp(s.bond + 0.1 * h, 0, 100); } else if (at.vanity < 30) s.fun = clamp(s.fun - worn * 0.7 * h, 0, 100); }
    else if (at.vanity > 85) s.fun = clamp(s.fun - 0.4 * h, 0, 100);
    return r;
  };
  const oAct = Pet.prototype.act;
  const AFF = { pet: 1, groom: 1, play: 1, trick: 0.6, treat: 0.4, bathe: 0.2, collar: 0.2 };
  Pet.prototype.act = function (id, itemId) {
    if (id === 'laser') return R.laser(this);
    if (this.rec.dead) return oAct.call(this, id, itemId);
    const at = AT.ensure(this), s = this.rec.stats, b = Object.assign({}, s), bx = this.rec.trainXP || 0;
    const r = oAct.call(this, id, itemId);
    if (r === false) return r;
    const af = AFF[id]; const d = s.bond - b.bond;
    if (af && d > 0) s.bond = clamp(b.bond + d * (0.6 + at.affection / 100 * 0.9), 0, 100);
    if (id === 'treat' || id === 'feed') { const df = s.fun - b.fun; if (df > 0) s.fun = clamp(b.fun + df * m(at.greed, 0.5), 0, 100); const dh = s.hunger - b.hunger; if (dh > 0) s.hunger = clamp(b.hunger + dh * m(at.appetite, 0.15), 0, 100); }
    if (id === 'train') { const dx = (this.rec.trainXP || 0) - bx; if (dx > 0) this.rec.trainXP = bx + dx * clamp(0.5 + at.intelligence / 100 * 0.9 - at.stubbornness / 100 * 0.45 + 0.2, 0.3, 1.8); }
    if ((id === 'bathe' || id === 'medicate') && at.aggression > 75 && s.bond < 55 && Math.random() < 0.6) { s.bond = clamp(s.bond - 2, 0, 100); K.ui.toast(this.rec.name + ' lashes out during the ' + (id === 'bathe' ? 'bath' : 'medicine') + '.', 'warn'); try { this.speak('angry'); } catch (e) { /* ignore */ } }
    if (id === 'bathe' && at.nervousness > 78 && Math.random() < 0.5) { s.fun = clamp(s.fun - 4, 0, 100); K.ui.toast(this.rec.name + ' trembles through the bath.'); }
    return r;
  };
  // behaviour tick: attributes change what the pet does
  const oUpd = Pet.prototype.update;
  Pet.prototype.update = function (dt, t, ctx) {
    const r = oUpd.apply(this, arguments);
    try { R.sync(this); R.behave(this, dt); } catch (e) { if (!R._err) { R._err = 1; console.error('[KEPT] release1 update', e); } }
    return r;
  };
  R.behave = function (pet, dt) {
    if (pet.rec.dead || pet.habitat !== 'free' || (A() && A().cur) || K.game.paused) return;
    pet._bT = (pet._bT == null ? 6 + Math.random() * 10 : pet._bT) - dt; if (pet._bT > 0) return;
    pet._bT = 9 + Math.random() * 16;
    if (pet.sleeping || pet.state === 'stay' || pet.state === 'act') return;
    const at = AT.ensure(pet), s = pet.rec.stats, name = pet.rec.name, rnd = Math.random;
    const P = K.player;
    if (at.mischief > 68 && rnd() < (at.mischief - 55) / 90) {
      const things = ['knocks a cup off the table', 'steals a sock', 'unrolls the toilet paper', 'tips over a plant', 'drags a shoe across the hall', 'chews a cable', 'hides your keys'];
      K.ui.toast(name + ' ' + things[Math.floor(rnd() * things.length)] + '.', 'warn'); s.fun = clamp(s.fun + 8, 0, 100); s.hygiene = clamp(s.hygiene - 3, 0, 100); try { pet.speak('happy'); } catch (e) { /* ignore */ }
    } else if (at.energy > 70 && s.energy > 40 && rnd() < 0.7) {
      pet.zoom = 1.2; const a = rnd() * 6.283, d = 1.5 + rnd() * 2.5; pet.goto && pet.goto(pet.pos.x + Math.cos(a) * d, pet.pos.z + Math.sin(a) * d); s.energy = clamp(s.energy - 2, 0, 100); s.fun = clamp(s.fun + 3, 0, 100);
    } else if (at.curiosity > 68 && rnd() < 0.7) {
      const a = rnd() * 6.283, d = 2 + rnd() * 3; pet.goto && pet.goto(pet.pos.x + Math.cos(a) * d, pet.pos.z + Math.sin(a) * d);
    } else if (at.sociability > 70 && at.independence < 60 && rnd() < 0.7 && P.pos && Math.hypot(P.pos.x - pet.pos.x, P.pos.z - pet.pos.z) < 12) {
      pet.state = 'follow'; pet.timer = 12;
    } else if (at.vocalness > 66 && rnd() < 0.8) { try { pet.speak(s.bond > 50 ? 'happy' : 'sad'); } catch (e) { /* ignore */ } }
  };
  const oFire = K.horror.fire;
  K.horror.fire = function () {
    const r = oFire.apply(K.horror, arguments);
    try {
      (K.game.pets || []).forEach(p => {
        if (p.rec.dead || p.habitat !== 'free') return; const at = AT.ensure(p);
        if (at.nervousness > 74 && Math.random() < 0.6) { p.rec.stats.fun = clamp(p.rec.stats.fun - 4, 0, 100); try { p.speak('sad'); } catch (e) { /* ignore */ } if (Math.random() < 0.4) K.ui.toast(p.rec.name + ' bolts under the furniture.'); }
        else if (at.boldness > 76 && Math.random() < 0.5) { p.goto && p.goto(K.player.pos.x, K.player.pos.z); if (Math.random() < 0.4) K.ui.toast(p.rec.name + ' walks toward it, fearless.'); }
      });
    } catch (e) { /* ignore */ }
    return r;
  };

  /* ============================ COSTUMES & BEDS (rendering) ============================ */
  R.bedOf = pet => pet.rec.bed ? D().itemById[pet.rec.bed] : null;
  R.wornCount = pet => Object.keys(pet.rec.wear || {}).filter(k => pet.rec.wear[k]).length;
  const geos = {};
  const GF = { s: () => new THREE.SphereGeometry(1, 14, 10), b: () => new THREE.BoxGeometry(1, 1, 1), c: () => new THREE.CylinderGeometry(1, 1, 1, 18), t: () => new THREE.TorusGeometry(1, 0.2, 8, 24), h: () => new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2) };
  const mats = {};
  const mt = (col, o) => { o = o || {}; const k = col + (o.t || 0) + (o.e || 0); return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: col, roughness: o.r != null ? o.r : 0.7, transparent: !!o.t, opacity: o.t || 1, emissive: o.e ? col : '#000000', emissiveIntensity: o.e || 0, side: THREE.DoubleSide })); };
  const sh = (g, col, x, y, z, sx, sy, sz, o) => { const me = new THREE.Mesh(geos[g] || (geos[g] = GF[g]()), mt(col, o)); me.position.set(x, y, z); me.scale.set(sx, sy == null ? sx : sy, sz == null ? sx : sz); return me; };
  const shade = (hex, k) => { const n = parseInt(String(hex).replace('#', ''), 16) || 0; const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1); };
  const add = (g, ...ms) => { ms.forEach(x => g.add(x)); return g; };
  const hat = (kind, c, u) => {
    const g = new THREE.Group(); const y = 1.12 * u;
    if (kind === 'tophat') add(g, sh('c', c, 0, y, 0.15 * u, 1.0 * u, 0.07 * u, 1.0 * u), sh('c', c, 0, y + 0.5 * u, 0.15 * u, 0.62 * u, 0.9 * u, 0.62 * u), sh('c', shade(c, 0.5), 0, y + 0.18 * u, 0.15 * u, 0.64 * u, 0.2 * u, 0.64 * u));
    else if (kind === 'party') { add(g, sh('c', c, 0, y + 0.18 * u, 0.1 * u, 0.5 * u, 0.36 * u, 0.5 * u), sh('c', shade(c, 1.2), 0, y + 0.5 * u, 0.1 * u, 0.34 * u, 0.3 * u, 0.34 * u), sh('c', c, 0, y + 0.75 * u, 0.1 * u, 0.18 * u, 0.25 * u, 0.18 * u), sh('s', '#ffffff', 0, y + 0.95 * u, 0.1 * u, 0.1 * u)); g.rotation.x = -0.1; }
    else if (kind === 'crown') { add(g, sh('c', '#d4af37', 0, y + 0.1 * u, 0.1 * u, 0.7 * u, 0.28 * u, 0.7 * u, { r: 0.3 })); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; add(g, sh('b', '#d4af37', Math.cos(a) * 0.66 * u, y + 0.38 * u, 0.1 * u + Math.sin(a) * 0.66 * u, 0.12 * u, 0.3 * u, 0.12 * u), sh('s', c, Math.cos(a) * 0.66 * u, y + 0.58 * u, 0.1 * u + Math.sin(a) * 0.66 * u, 0.07 * u, 0.07 * u, 0.07 * u, { e: 0.6 })); } }
    else if (kind === 'beanie') add(g, sh('h', c, 0, 0.55 * u, 0.2 * u, 1.0 * u, 0.7 * u, 1.04 * u), sh('c', shade(c, 0.7), 0, 0.62 * u, 0.2 * u, 1.0 * u, 0.2 * u, 1.04 * u), sh('s', shade(c, 1.3), 0, 1.3 * u, 0.2 * u, 0.2 * u));
    else if (kind === 'witch') { add(g, sh('c', c, 0, y, 0.1 * u, 1.25 * u, 0.06 * u, 1.25 * u), sh('c', c, 0, y + 0.3 * u, 0.1 * u, 0.7 * u, 0.55 * u, 0.7 * u), sh('c', c, 0.03 * u, y + 0.75 * u, 0.1 * u, 0.42 * u, 0.4 * u, 0.42 * u), sh('c', c, 0.1 * u, y + 1.1 * u, 0.1 * u, 0.2 * u, 0.35 * u, 0.2 * u), sh('c', '#e8c040', 0, y + 0.12 * u, 0.1 * u, 0.72 * u, 0.12 * u, 0.72 * u)); }
    else if (kind === 'santa') { add(g, sh('c', c, 0, y + 0.1 * u, 0.1 * u, 0.7 * u, 0.3 * u, 0.7 * u), sh('c', c, 0, y + 0.45 * u, 0.0, 0.5 * u, 0.4 * u, 0.5 * u), sh('c', c, 0, y + 0.8 * u, -0.15 * u, 0.28 * u, 0.4 * u, 0.28 * u), sh('c', '#f4f4f4', 0, y, 0.1 * u, 0.74 * u, 0.14 * u, 0.74 * u), sh('s', '#ffffff', 0, y + 0.95 * u, -0.3 * u, 0.13 * u)); g.rotation.x = 0.1; }
    else if (kind === 'halo') add(g, sh('t', '#ffe27a', 0, y + 0.5 * u, 0.15 * u, 0.6 * u, 0.6 * u, 0.6 * u, { e: 1.2, r: 0.2 }), sh('t', c, 0, y + 0.5 * u, 0.15 * u, 0.5 * u, 0.5 * u, 0.5 * u, { e: 0.5 })), g.children.forEach(x => { x.rotation.x = Math.PI / 2; });
    else if (kind === 'bunny') [-1, 1].forEach(s => { add(g, sh('s', c, s * 0.42 * u, y + 0.75 * u, 0.0, 0.22 * u, 0.85 * u, 0.12 * u), sh('s', '#f4b4c8', s * 0.42 * u, y + 0.75 * u, 0.08 * u, 0.12 * u, 0.6 * u, 0.05 * u)); g.children[g.children.length - 1].rotation.z = -s * 0.15; g.children[g.children.length - 2].rotation.z = -s * 0.15; });
    return g;
  };
  const neck = (kind, c, u) => {
    const g = new THREE.Group(), y = -0.5 * u, z = -0.1 * u;
    const ring = (rad, tube) => { const t = sh('t', c, 0, y, z, rad, rad, tube); t.rotation.x = Math.PI / 2; return t; };
    if (kind === 'bow') add(g, ring(0.8 * u, 1.0 * u * 0.4), sh('s', c, -0.28 * u, y - 0.05 * u, 0.62 * u, 0.28 * u, 0.2 * u, 0.1 * u), sh('s', c, 0.28 * u, y - 0.05 * u, 0.62 * u, 0.28 * u, 0.2 * u, 0.1 * u), sh('s', shade(c, 0.7), 0, y - 0.05 * u, 0.64 * u, 0.1 * u));
    else if (kind === 'bowtie') add(g, ring(0.8 * u, 0.15 * u * 2), sh('b', c, -0.2 * u, y - 0.05 * u, 0.66 * u, 0.34 * u, 0.22 * u, 0.06 * u), sh('b', c, 0.2 * u, y - 0.05 * u, 0.66 * u, 0.34 * u, 0.22 * u, 0.06 * u), sh('s', shade(c, 0.6), 0, y - 0.05 * u, 0.68 * u, 0.09 * u));
    else if (kind === 'bandana') { add(g, ring(0.82 * u, 0.5 * u), sh('b', c, 0, y - 0.28 * u, 0.62 * u, 0.62 * u, 0.62 * u, 0.04 * u)); g.children[1].rotation.z = Math.PI / 4; }
    else if (kind === 'scarf') add(g, ring(0.84 * u, 0.9 * u), sh('b', c, 0.3 * u, y - 0.4 * u, 0.62 * u, 0.26 * u, 0.7 * u, 0.06 * u), sh('b', shade(c, 1.3), 0.3 * u, y - 0.2 * u, 0.66 * u, 0.26 * u, 0.1 * u, 0.07 * u));
    else if (kind === 'ribbon') add(g, ring(0.78 * u, 0.3 * u), sh('s', c, -0.14 * u, y - 0.03 * u, 0.62 * u, 0.16 * u, 0.12 * u, 0.06 * u), sh('s', c, 0.14 * u, y - 0.03 * u, 0.62 * u, 0.16 * u, 0.12 * u, 0.06 * u));
    return g;
  };
  const face = (kind, c, u) => {
    const g = new THREE.Group();
    if (kind === 'glasses') { [-1, 1].forEach(s => { const t = sh('t', c, s * 0.45 * u, 0.62 * u, 1.02 * u, 0.3 * u, 0.3 * u, 0.5 * u); add(g, t, sh('s', '#bfe8ff', s * 0.45 * u, 0.62 * u, 1.04 * u, 0.28 * u, 0.28 * u, 0.02 * u, { t: 0.35 })); }); add(g, sh('b', c, 0, 0.64 * u, 1.04 * u, 0.2 * u, 0.04 * u, 0.04 * u)); }
    else if (kind === 'mask') add(g, sh('b', c, 0, 0.62 * u, 1.04 * u, 1.45 * u, 0.4 * u, 0.1 * u), sh('s', '#ffe27a', 0.55 * u, 0.82 * u, 1.04 * u, 0.12 * u), sh('s', '#ffe27a', -0.55 * u, 0.82 * u, 1.04 * u, 0.12 * u));
    else if (kind === 'stache') [-1, 1].forEach(s => { const e = sh('s', c, s * 0.2 * u, 0.04 * u, 1.62 * u, 0.28 * u, 0.1 * u, 0.1 * u); e.rotation.z = -s * 0.3; g.add(e); });
    return g;
  };
  const body = (kind, c, d) => {
    const g = new THREE.Group(), rx = d.rx || d.H * 0.15, ry = d.ry || d.H * 0.2, rz = d.rz || d.H * 0.3;
    if (/sweater|tee|vest|tux|rain/.test(kind)) {
      const k = kind === 'rain' ? 1.12 : kind === 'sweater' ? 1.1 : 1.05, zs = kind === 'vest' || kind === 'tee' ? 0.62 : 0.78;
      add(g, sh('s', c, 0, 0, rz * 0.1, rx * k, ry * k, rz * zs, kind === 'rain' ? { t: 0.8, r: 0.2 } : null));
      if (kind === 'sweater') for (let i = -2; i <= 2; i++) add(g, sh('t', shade(c, 1.35), 0, 0, rz * 0.1 + i * rz * 0.28, rx * 1.08, ry * 1.08, 0.015 * rx)).rotation.x = 0; 
      if (kind === 'tux') add(g, sh('s', '#f4f4f4', 0, ry * 0.2, rz * 0.5, rx * 0.5, ry * 0.5, rz * 0.2), sh('s', '#c02030', 0, ry * 0.7, rz * 0.62, rx * 0.12, rx * 0.12, rx * 0.08));
    } else if (kind === 'cape') { const cp = sh('b', c, 0, ry * 0.6, -rz * 0.35, rx * 2.3, 0.03 * ry, rz * 1.5); cp.rotation.x = -0.28; add(g, cp, sh('s', '#d4af37', 0, ry * 0.85, rz * 0.38, rx * 0.16, rx * 0.16, rx * 0.1, { e: 0.4 })); }
    else if (kind === 'tutu') add(g, sh('c', c, 0, ry * 0.12, -rz * 0.42, rx * 1.55, ry * 0.18, rx * 1.55), sh('c', shade(c, 1.2), 0, ry * 0.0, -rz * 0.42, rx * 1.85, ry * 0.12, rx * 1.85), sh('c', shade(c, 0.8), 0, ry * 0.24, -rz * 0.42, rx * 1.25, ry * 0.12, rx * 1.25));
    else if (kind === 'wings') [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) { const f = sh('s', i % 2 ? shade(c, 0.85) : c, s * (rx * 1.0 + i * rx * 0.55), ry * (0.95 + i * 0.35), -rz * 0.05 - i * rz * 0.1, rx * 0.4, ry * 0.9 - i * ry * 0.1, rz * 0.35); f.rotation.z = s * (0.5 + i * 0.25); g.add(f); } });
    else if (kind === 'pack') add(g, sh('b', c, 0, ry * 0.95, -rz * 0.05, rx * 1.1, ry * 0.85, rz * 0.5), sh('b', shade(c, 0.7), 0, ry * 0.8, rz * 0.2, rx * 1.12, ry * 0.2, rz * 0.12), sh('b', shade(c, 1.3), 0, ry * 1.1, -rz * 0.05, rx * 0.8, ry * 0.15, rz * 0.4));
    return g;
  };
  const HEAD = { tophat: hat, party: hat, crown: hat, beanie: hat, witch: hat, santa: hat, halo: hat, bunny: hat, bow: neck, bowtie: neck, bandana: neck, scarf: neck, ribbon: neck, glasses: face, mask: face, stache: face };
  const unit = model => { const P = model.P || {}; if (P.bird) return P.bird.size * 0.15; if (model.dims && model.dims.rz) return P.height * (P.headSize || 0.4) * 0.5; return (P.height || 0.3) * 0.28; };
  const BEDMAKE = {
    flat: (c, L) => add(new THREE.Group(), sh('b', c, 0, 0.025, 0, L * 2, 0.05, L * 1.6)),
    round: (c, L) => add(new THREE.Group(), sh('c', c, 0, 0.04, 0, L, 0.08, L), sh('c', shade(c, 0.85), 0, 0.09, 0, L * 0.85, 0.03, L * 0.85)),
    donut: (c, L) => add(new THREE.Group(), sh('c', shade(c, 0.9), 0, 0.03, 0, L, 0.06, L), (() => { const t = sh('t', c, 0, 0.1, 0, L * 0.82, L * 0.82, L * 0.3); t.rotation.x = Math.PI / 2; return t; })()),
    bolster: (c, L) => add(new THREE.Group(), sh('b', shade(c, 0.9), 0, 0.04, 0, L * 2, 0.08, L * 1.6), sh('c', c, -L * 0.9, 0.14, 0, L * 0.18, L * 1.5, L * 0.18), sh('c', c, 0, 0.14, -L * 0.7, L * 0.18, L * 1.8, L * 0.18), sh('c', c, L * 0.9, 0.14, 0, L * 0.18, L * 1.5, L * 0.18)),
    cave: (c, L) => add(new THREE.Group(), sh('h', c, 0, 0, 0, L * 1.0, L * 0.75, L * 1.0, { t: 0.62 }), sh('c', shade(c, 0.8), 0, 0.02, 0, L * 0.98, 0.04, L * 0.98)),
    tent: (c, L) => { const g = new THREE.Group(), a = sh('b', c, -L * 0.45, L * 0.5, 0, 0.03, L * 1.1, L * 1.6, { t: 0.65 }), b = sh('b', c, L * 0.45, L * 0.5, 0, 0.03, L * 1.1, L * 1.6, { t: 0.65 }); a.rotation.z = -0.55; b.rotation.z = 0.55; return add(g, a, b, sh('b', shade(c, 0.8), 0, 0.02, 0, L * 1.9, 0.04, L * 1.6)); },
    hammock: (c, L) => add(new THREE.Group(), sh('b', c, 0, 0.22, 0, L * 1.8, 0.04, L * 1.4), sh('c', '#6a5030', -L * 0.95, 0.12, -L * 0.7, 0.025, 0.24, 0.025), sh('c', '#6a5030', L * 0.95, 0.12, -L * 0.7, 0.025, 0.24, 0.025), sh('c', '#6a5030', -L * 0.95, 0.12, L * 0.7, 0.025, 0.24, 0.025), sh('c', '#6a5030', L * 0.95, 0.12, L * 0.7, 0.025, 0.24, 0.025)),
    basket: (c, L) => add(new THREE.Group(), sh('b', shade(c, 0.9), 0, 0.03, 0, L * 2, 0.06, L * 1.6), sh('b', c, 0, 0.12, L * 0.8, L * 2, 0.2, 0.04), sh('b', c, 0, 0.12, -L * 0.8, L * 2, 0.2, 0.04), sh('b', c, L, 0.12, 0, 0.04, 0.2, L * 1.6), sh('b', c, -L, 0.12, 0, 0.04, 0.2, L * 1.6)),
    box: (c, L) => add(new THREE.Group(), sh('b', shade(c, 0.8), 0, 0.03, 0, L * 2, 0.06, L * 1.6), sh('b', c, 0, 0.16, L * 0.8, L * 2, 0.26, 0.03), sh('b', c, 0, 0.16, -L * 0.8, L * 2, 0.26, 0.03), sh('b', c, L, 0.16, 0, 0.03, 0.26, L * 1.6), sh('b', c, -L, 0.16, 0, 0.03, 0.26, L * 1.6))
  };
  R.sync = function (pet) {
    const mo = pet.model; if (!mo) return;
    const key = JSON.stringify([pet.rec.wear || {}, pet.rec.bed || '']) + (mo._rid || (mo._rid = Math.random()));
    if (mo._relKey !== key) {
      mo._relKey = key;
      (mo._relObjs || []).forEach(o => { if (o.parent) o.parent.remove(o); }); mo._relObjs = []; mo._bedObj = null;
      const rig = mo.rig || {}, u = unit(mo), w = pet.rec.wear || {};
      Object.keys(w).forEach(slot => {
        const it = D().itemById[w[slot]]; if (!it) return; const fn = HEAD[it.kind]; let host, g;
        try {
          if (fn) { host = rig.head; if (host) g = fn(it.kind, it.col, u); }
          else if (mo.dims && mo.dims.rz && rig.body) { host = rig.body; g = body(it.kind, it.col, mo.dims); }
        } catch (e) { console.error('[KEPT] costume', it.id, e); }
        if (host && g) { host.add(g); mo._relObjs.push(g); }
      });
      const bed = pet.rec.bed ? D().itemById[pet.rec.bed] : null;
      if (bed && BEDMAKE[bed.shape]) { const L = ((mo.P && mo.P.height) || 0.3) * 1.2 * bed.size + 0.12; const g = BEDMAKE[bed.shape](bed.col, L); g.visible = false; mo.root.add(g); mo._relObjs.push(g); mo._bedObj = g; }
    }
    if (mo._bedObj) mo._bedObj.visible = !!(pet.sleeping || pet.state === 'sleep' || (mo._fx && mo._fx.pose === 'lie'));
  };

  /* ============================ UI: wardrobe / beds / personality ============================ */
  const SLOTS = [['all', 'All'], ['head', 'Head'], ['neck', 'Neck'], ['body', 'Outfit'], ['back', 'Back'], ['face', 'Face']];
  const PER = 48;
  R.owned = id => K.game.has(id);
  function shopModal(kind, pet) {
    const G = K.game; if (!G.pets.length) return K.ui.toast('Adopt a pet first.');
    pet = pet && G.pets.indexOf(pet) >= 0 ? pet : G.pets[0];
    let slot = 'all', q = '', page = 0, only = false, sort = 'price';
    const draw = () => {
      const all = D().CATALOG[kind === 'bed' ? 'beds' : 'wear'].filter(i => D().itemFor(i, pet.sp.id) && (slot === 'all' || i.slot === slot) && (!q || i.name.toLowerCase().indexOf(q) >= 0) && (!only || R.owned(i.id)));
      all.sort((a, b) => sort === 'rest' ? b.rest - a.rest : sort === 'name' ? a.name.localeCompare(b.name) : a.price - b.price);
      const pages = Math.max(1, Math.ceil(all.length / PER)); page = clamp(page, 0, pages - 1);
      const cur = kind === 'bed' ? pet.rec.bed : pet.rec.wear || {};
      const cards = all.slice(page * PER, (page + 1) * PER).map(i => {
        const own = R.owned(i.id), on = kind === 'bed' ? cur === i.id : cur[i.slot] === i.id;
        return '<div class="wcard' + (on ? ' on' : '') + '"><div class="sw" style="background:' + i.col + '"><b>' + (kind === 'bed' ? i.shape : i.kind) + '</b></div><div class="wn">' + esc(i.name) + '</div><div class="wm">' + (kind === 'bed' ? 'Rest ×' + i.rest.toFixed(2) : i.slot) + ' · ' + U.money(i.price) + '</div>' +
          (own ? '<button class="small" data-eq="' + i.id + '">' + (on ? 'Remove' : (kind === 'bed' ? 'Use' : 'Wear')) + '</button>' : '<button class="small" data-buy="' + i.id + '">Buy</button>') + '</div>';
      }).join('');
      const worn = kind === 'wear' ? Object.keys(cur).filter(k => cur[k]).map(k => esc(D().itemById[cur[k]].name)).join(' · ') || 'nothing yet' : (cur ? esc(D().itemById[cur].name) : 'the floor');
      const html = '<div class="row"><select class="wpet">' + G.pets.map((p, n) => '<option value="' + n + '"' + (p === pet ? ' selected' : '') + '>' + esc(p.rec.name) + ' (' + esc(p.breed.name) + ')</option>').join('') + '</select>' +
        (kind === 'wear' ? '<select class="wslot">' + SLOTS.map(s => '<option value="' + s[0] + '"' + (s[0] === slot ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select>' : '<select class="wsort"><option value="price">Cheapest</option><option value="rest"' + (sort === 'rest' ? ' selected' : '') + '>Best rest</option><option value="name">A–Z</option></select>') +
        '<input class="wq" placeholder="Search ' + all.length + ' items…" value="' + esc(q) + '"><button class="small tog' + (only ? ' on' : '') + '" data-own>Owned only</button></div>' +
        '<p class="dim">' + esc(pet.rec.name) + ' ' + (kind === 'bed' ? 'sleeps on: ' : 'is wearing: ') + '<b>' + worn + '</b>' + (kind === 'wear' ? ' · Vanity ' + AT.ensure(pet).vanity : '') + ' · Money ' + U.money(G.state.money) + '</p>' +
        '<div class="wgrid">' + (cards || '<p class="dim">Nothing matches.</p>') + '</div><div class="row"><button class="small" data-pg="-1">‹ Prev</button><span class="dim">Page ' + (page + 1) + ' / ' + pages + '</span><button class="small" data-pg="1">Next ›</button>' + (kind === 'wear' ? '<button class="small" data-strip>Remove all</button>' : '<button class="small" data-floor>Use floor</button>') + '<button class="small" data-back>Back to ' + esc(pet.rec.name) + '</button></div>';
      const mm = UI.modal(kind === 'bed' ? 'Pet Beds — 500 to choose from' : 'Wardrobe — 500 costumes &amp; accessories', html, { cls: 'wide wshop' });
      mm.querySelector('.wpet').onchange = e => { pet = G.pets[+e.target.value]; page = 0; draw(); };
      const sl = mm.querySelector('.wslot'); if (sl) sl.onchange = e => { slot = e.target.value; page = 0; draw(); };
      const so = mm.querySelector('.wsort'); if (so) so.onchange = e => { sort = e.target.value; draw(); };
      const wq = mm.querySelector('.wq'); wq.onchange = () => { q = wq.value.toLowerCase(); page = 0; draw(); };
      mm.querySelector('[data-own]').onclick = () => { only = !only; page = 0; draw(); };
      mm.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { page += +b.dataset.pg; draw(); });
      mm.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { if (G.buy(b.dataset.buy)) draw(); });
      mm.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { R.equip(pet, b.dataset.eq); draw(); });
      const st = mm.querySelector('[data-strip]'); if (st) st.onclick = () => { pet.rec.wear = {}; draw(); };
      const fl = mm.querySelector('[data-floor]'); if (fl) fl.onclick = () => { pet.rec.bed = null; draw(); };
      mm.querySelector('[data-back]').onclick = () => UI.openCare(pet);
      const inp = mm.querySelector('.wq'); if (inp && q) { /* keep caret out of the way */ }
    };
    draw();
  }
  R.equip = function (pet, id) {
    const it = D().itemById[id]; if (!it || !K.game.has(id)) return false; const at = AT.ensure(pet);
    if (it.cat === 'bed') { pet.rec.bed = pet.rec.bed === id ? null : id; if (pet.rec.bed) K.ui.toast(pet.rec.name + ' sniffs the new bed' + (at.sleepiness > 65 ? ' and yawns.' : '.')); }
    else { pet.rec.wear = pet.rec.wear || {}; if (pet.rec.wear[it.slot] === id) { pet.rec.wear[it.slot] = null; } else { pet.rec.wear[it.slot] = id; K.ui.toast(at.vanity > 68 ? pet.rec.name + ' struts. It adores this.' : at.vanity < 28 ? pet.rec.name + ' looks deeply unimpressed.' : pet.rec.name + ' puts up with it.'); if (at.vanity > 68) pet.rec.stats.fun = clamp(pet.rec.stats.fun + 6, 0, 100); } }
    R.sync(pet); K.audio.click(); return true;
  };
  UI.openWardrobe = pet => shopModal('wear', pet); UI.openBeds = pet => shopModal('bed', pet);

  function personalityHTML(pet) {
    const at = AT.ensure(pet);
    return '<h4>Personality · ' + esc(AT.top(pet, 3).join(', ')) + '</h4><div class="attrs">' + AT.LIST.map(a => '<div class="at" title="' + esc(a[4]) + '"><span>' + a[1] + '</span><i><u style="width:' + at[a[0]] + '%"></u></i><em>' + AT.word(a, at[a[0]]) + '</em></div>').join('') + '</div><div class="dim">Hover a bar to see what it does. Attributes change how the pet behaves and reacts to care.</div>';
  }
  const oModal = UI.modal;
  UI.modal = function () {
    const mm = oModal.apply(UI, arguments);
    try {
      const care = mm && mm.querySelector('.care');
      if (care && R.carePet && K.game.pets.indexOf(R.carePet) >= 0) {
        const pet = R.carePet, body = mm.querySelector('.pbody');
        body.insertAdjacentHTML('beforeend', personalityHTML(pet) + '<div class="row"><button class="small" data-wd>Wardrobe</button><button class="small" data-bd>Bed</button><button class="small" data-lg>Learn about ' + esc(pet.breed.name) + '</button></div>');
        body.querySelector('[data-wd]').onclick = () => UI.openWardrobe(pet); body.querySelector('[data-bd]').onclick = () => UI.openBeds(pet); body.querySelector('[data-lg]').onclick = () => UI.openGuide(pet.sp.id, pet.breed.id);
      }
    } catch (e) { console.error('[KEPT] care extras', e); }
    return mm;
  };
  const oCare = UI.openCare;
  UI.openCare = function (pet) { R.carePet = pet; return oCare.apply(UI, arguments); };
  // store tabs for beds & costumes
  const oStore = UI.openStore;
  UI.openStore = function (tab, sid) {
    if (tab === 'bed') return UI.openBeds(); if (tab === 'wear') return UI.openWardrobe();
    const r = oStore.apply(UI, arguments);
    const tabs = document.querySelector('.modal .tabs');
    if (tabs && !tabs.querySelector('[data-r1]')) ['bed', 'Beds', 'wear', 'Costumes'].forEach((v, i, a) => { if (i % 2) return; const b = document.createElement('button'); b.dataset.r1 = a[i]; b.textContent = a[i + 1]; b.onclick = () => (a[i] === 'bed' ? UI.openBeds() : UI.openWardrobe()); tabs.appendChild(b); });
    return r;
  };

  /* ============================ LASER POINTER ============================ */
  const LASER_FOR = ['cat', 'dog', 'weasel', 'fox', 'skunk', 'raccoon', 'otter'];
  const hasLaser = () => K.game.mode === 'sandbox' || K.game.has('toy_laser');
  const oAvail = Pet.prototype.available;
  Pet.prototype.available = function () {
    const out = oAvail.apply(this, arguments);
    if (!this.rec.dead && LASER_FOR.indexOf(this.sp.id) >= 0 && this.habitat === 'free' && hasLaser()) { const i = out.findIndex(x => x.id === 'play'); out.splice(i >= 0 ? i + 1 : out.length, 0, { id: 'laser', label: 'Laser pointer' }); }
    return out;
  };
  R.laser = function (pet) {
    const s = pet.rec.stats, name = pet.rec.name;
    if (!hasLaser()) { K.ui.toast('You need a laser pointer. Buy one in the Toys tab.'); return false; }
    if (s.energy < 12) { K.ui.toast(name + ' is too tired to chase the dot.'); return false; }
    const Act = A(), fin = (a, skipped) => {
      const won = a && a.rewarded; const at = AT.ensure(pet);
      s.fun = clamp(s.fun + (won ? 30 : skipped ? 12 : 18) * m(at.playfulness, 0.3), 0, 100); s.energy = clamp(s.energy - 8, 0, 100); s.hunger = clamp(s.hunger - 2, 0, 100);
      s.bond = clamp(s.bond + (won ? 3 : -1) * (won ? 0.6 + at.affection / 100 * 0.9 : 1), 0, 100);
      if (!won) K.ui.toast(name + ' is a little frustrated: end with a toy it can catch.', 'warn'); else K.ui.toast(name + ' caught the toy. Satisfying.', 'good');
      try { K.emit('care', { a: 'play', pet }); } catch (e) { /* ignore */ }
    };
    if (!Act || !Act.enabled || !K.game.running) { fin({ rewarded: true }, false); return true; }
    if (Act.cur || Act.pending) { K.ui.toast('Finish what you are doing first.'); return false; }
    Act.lastBegin = performance.now();
    return Act.begin({ kind: 'laser', pet, finish: fin });
  };
  const kitOK = () => A() && A().BUILD;
  const defineLaser = () => {
    const Act = A(), k = Act.kit, BUILD = Act.BUILD, V3 = k.V3;
    BUILD.laser = {
      init: a => {
        a.dot = k.mk('s', '#ff2a2a', 0.02, 0.005, 0.02, { e: 1.6 }); a.beam = k.mk('c', '#ff3030', 0.0025, 0.5, 0.0025, { t: 0.45, e: 1 }); a.glow = k.mk('s', '#ff5050', 0.045, 0.004, 0.045, { t: 0.25, e: 1 });
        [a.dot, a.beam, a.glow].forEach(x => { Act.root.add(x); a.props.push(x); });
        const lp = k.grp(); lp.add(k.mk('c', '#202226', 0.012, 0.09, 0.012)); const tip = k.mk('s', '#ff2a2a', 0.008, 0.008, 0.008, { e: 1.5 }); tip.position.y = 0.05; lp.add(tip); lp.rotation.x = Math.PI / 2; k.heldItem(a, lp, 0.04, -0.04, -0.06); k.heldItem(a, k.handMesh(), -0.02, -0.05, 0.03).scale.setScalar(0.9);
        const e = k.eye(), d = k.dir(); a.lp = V3(e.x + d.x * 1.8, 0.01, e.z + d.z * 1.8); a.pv = V3(); a.pounces = 0; a.need = 7; a.cool = 0; a.phase = 'come'; a.rewarded = false; a.jit = 0;
      },
      update: (a, dt) => {
        const pet = a.pet, P = K.player;
        if (a.phase === 'come') { if (k.come(a, dt)) a.phase = 'play'; else return; }
        k.stay(a);
        if (a.phase === 'play') {
          const pp = k.planePt(0.01); let tx = a.lp.x, tz = a.lp.z;
          if (pp) { tx = pp.x; tz = pp.z; const dd = Math.hypot(tx - P.pos.x, tz - P.pos.z); if (dd > 5) { tx = P.pos.x + (tx - P.pos.x) * 5 / dd; tz = P.pos.z + (tz - P.pos.z) * 5 / dd; } const v = k.collide(V3(tx, 0, tz)); tx = v.x; tz = v.z; }
          const ox = a.lp.x, oz = a.lp.z; a.lp.x = U.damp(a.lp.x, tx, 14, dt); a.lp.z = U.damp(a.lp.z, tz, 14, dt);
          a.jit += dt; a.lp.x += Math.sin(a.jit * 31) * 0.004; a.lp.z += Math.cos(a.jit * 27) * 0.004;
          const spd = Math.hypot(a.lp.x - ox, a.lp.z - oz) / Math.max(dt, 0.001);
          a.dot.position.set(a.lp.x, 0.012, a.lp.z); a.glow.position.set(a.lp.x, 0.008, a.lp.z); a.glow.scale.x = a.glow.scale.z = 0.04 + Math.abs(Math.sin(a.t * 18)) * 0.012;
          const e = k.eye(); const bx = e.x + k.dir().x * 0.35 + 0.1, by = e.y - 0.12, bz = e.z + k.dir().z * 0.35;
          a.beam.position.set((bx + a.lp.x) / 2, (by + 0.012) / 2, (bz + a.lp.z) / 2); const len = Math.hypot(a.lp.x - bx, by - 0.012, a.lp.z - bz); a.beam.scale.set(0.0025, len / 2, 0.0025); a.beam.lookAt(a.lp.x, 0.012, a.lp.z); a.beam.rotateX(Math.PI / 2);
          const d = Math.hypot(pet.pos.x - a.lp.x, pet.pos.z - a.lp.z);
          pet.zoom = d > 0.7 ? 0.5 : d > 0.25 ? 0.2 : 0; pet.target = d > 0.12 ? [a.lp.x, a.lp.z] : null; k.faceTo(pet, a.lp.x, a.lp.z, dt, 12); a.fx.look = V3(a.lp.x, 0.05, a.lp.z);
          a.cool -= dt; a.fx.x.bow = U.damp(a.fx.x.bow || 0, d < 0.6 && d > 0.2 ? 1 : 0, 8, dt);
          if (a.pvT > 0) { a.pvT -= dt; a.fx.x.jump = Math.max(0, Math.sin((1 - a.pvT / 0.35) * Math.PI)) * 0.9; } else a.fx.x.jump = 0;
          if (d < 0.24 && a.cool <= 0 && (spd > 0.15 || Math.random() < dt * 1.5)) { a.pvT = 0.35; a.cool = 0.9; a.pounces++; Act.say && K.audio.thud(); if (a.pounces % 3 === 0) { try { pet.speak('happy'); } catch (er) { /* ignore */ } } }
          Act.say('Laser pointer', 'Aim the crosshair to move the dot. Pounces ' + a.pounces + '/' + a.need, a.pounces / a.need);
          if (a.pounces >= a.need || a.t > 50) { a.phase = 'toy'; a.tT = 0; [a.dot, a.beam, a.glow].forEach(x => { x.visible = false; }); a.toy = k.mk('s', '#d84a4a', 0.045, 0.045, 0.045); a.toy.position.set(a.lp.x, 0.05, a.lp.z); Act.root.add(a.toy); a.props.push(a.toy); K.audio.pop(); }
          return;
        }
        if (a.phase === 'toy') {
          a.tT += dt; Act.say('Now catch it!', pet.rec.name + ' needs something real to catch.');
          pet.zoom = 0.6; pet.target = [a.toy.position.x, a.toy.position.z]; k.faceTo(pet, a.toy.position.x, a.toy.position.z, dt, 10); a.fx.look = a.toy.position;
          if (Math.hypot(pet.pos.x - a.toy.position.x, pet.pos.z - a.toy.position.z) < Math.max(0.25, pet.radius * 1.6) || a.tT > 8) { a.phase = 'win'; a.wT = 0; a.rewarded = true; K.audio.pop(); try { pet.speak('happy'); } catch (er) { /* ignore */ } k.wag(a, 2); }
          return;
        }
        if (a.phase === 'win') { a.wT += dt; const hp = k.headPos(pet); a.toy.position.set(hp.x + Math.sin(pet.yaw) * pet.size * 0.25, Math.max(0.05, hp.y - pet.size * 0.1), hp.z + Math.cos(pet.yaw) * pet.size * 0.25); a.fx.x.jump = Math.max(0, Math.sin(a.wT * 9)) * 0.25; pet.target = null; Act.say('Got it!', ''); if (a.wT > 1.4) return 'done'; }
      }
    };
  };
  defineLaser();

  /* ============================ ABOUT / RELEASE ============================ */
  UI.openAbout = function () {
    const C = D().CATALOG.counts;
    UI.modal('About KEPT — ' + K.RELEASE, '<div class="about"><h1>KEPT</h1><div class="rel">' + K.RELEASE + ' · version ' + K.VERSION + '</div><p>A first-person horror pet simulator. Adopt, feed, wash, train, dress and bed down more than ' + D().totalBreeds() + ' animals, and keep them safe through the night.</p>' +
      '<div class="gtags"><span class="gt"><i>Breeds</i>' + D().totalBreeds() + '</span><span class="gt"><i>Species</i>' + D().species.length + '</span><span class="gt"><i>Toys</i>' + (C.toys + 12) + '+</span><span class="gt"><i>Beds</i>' + C.beds + '</span><span class="gt"><i>Costumes</i>' + C.wear + '</span><span class="gt"><i>Attributes</i>20</span><span class="gt"><i>Recipes</i>' + D().recipes.length + '</span></div>' +
      '<h4>In this release</h4><ul><li>Hands-on activities for every care task</li><li>Laser pointer play for cats and other chasers</li><li>500 toys, 500 beds, 500 costumes and accessories</li><li>20 personality attributes that change behaviour and care results</li><li>Field Guide with real animal facts</li><li>Zoom, full mobile controls and a 2026 interface</li></ul>' +
      '<div class="credit big">Produced by ' + K.AUTHOR + '</div></div>', {});
  };
  const oMenu = UI.showMenu;
  UI.showMenu = function () {
    oMenu.apply(UI, arguments);
    const sub = UI.menuEl.querySelector('.sub'); if (sub && !sub.querySelector('.rb')) sub.insertAdjacentHTML('afterbegin', '<span class="rb">' + K.RELEASE + '</span> ');
    const box = UI.menuEl.querySelector('.mbtns'); if (box && !box.querySelector('[data-m=about]')) { const b = document.createElement('button'); b.dataset.m = 'about'; b.textContent = 'About & Release Notes'; b.onclick = () => { K.audio.init(); K.audio.click(); UI.openAbout(); }; box.insertBefore(b, box.querySelector('[data-m=help]') || null); }
    const cr = UI.menuEl.querySelector('.mfoot .cr'); if (cr) cr.textContent = K.RELEASE + ' · Produced by ' + K.AUTHOR;
  };
})(window.K);
