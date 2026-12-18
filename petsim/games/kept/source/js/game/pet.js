/* KEPT — a living pet: needs, difficulty, illness, AI, and the slow wrongness of neglect. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const STATS = ['hunger', 'thirst', 'hygiene', 'fun', 'energy', 'health', 'bond'];

  /* care actions; habitat-specific labels */
  const ACTIONS = {
    pet: { label: { free: 'Pet', cage: 'Hold & cuddle', aviary: 'Head scratch', terrarium: 'Handle gently', tank: null }, eff: { fun: 6, bond: 5 } },
    play: { label: { free: 'Play', cage: 'Playtime', aviary: 'Play / train', terrarium: 'Adjust heat & basking', tank: 'Rearrange decor' } },
    feed: { label: { free: 'Feed', cage: 'Feed', aviary: 'Feed', terrarium: 'Offer food (tongs)', tank: 'Feed' }, item: ['food', 'meal'] },
    treat: { label: { free: 'Give treat', cage: 'Give treat', aviary: 'Give treat', terrarium: null, tank: 'Give treat' }, item: ['treat'] },
    water: { label: { free: 'Fresh water', cage: 'Refill bottle', aviary: 'Fresh water', terrarium: 'Mist & refill dish', tank: 'Aerate / top up' }, eff: { thirst: 45 } },
    groom: { label: { free: 'Brush', cage: 'Brush', aviary: null, terrarium: null, tank: null }, need: 'brush', eff: { hygiene: 16, bond: 3, fun: 2 } },
    bathe: { label: { free: 'Bathe', cage: 'Bath', aviary: 'Mist bath', terrarium: 'Warm soak', tank: null } },
    clean: { label: { free: 'Clean litter', cage: 'Change bedding', aviary: 'Clean cage', terrarium: 'Spot clean', tank: 'Water change' } },
    medicate: { label: { free: 'Give medicine', cage: 'Give medicine', aviary: 'Give medicine', terrarium: 'Give medicine', tank: 'Treat water' }, item: ['med'] },
    call: { label: { free: 'Call (follow me)', cage: null, aviary: null, terrarium: null, tank: null } },
    sleep: { label: { free: 'Send to bed', cage: null, aviary: 'Cover cage (sleep)', terrarium: null, tank: 'Lights out' } },
    stay: { label: { free: 'Stay', cage: null, aviary: null, terrarium: null, tank: null } },
    train: { label: { free: 'Train (uses a treat)', cage: 'Train (uses a treat)', aviary: 'Teach a word (uses a treat)', terrarium: null, tank: null } },
    trick: { label: { free: 'Do a trick', cage: 'Do a trick', aviary: 'Show off', terrarium: null, tank: null } },
    collar: { label: { free: 'Accessory', cage: null, aviary: null, terrarium: null, tank: null }, item: ['accessory'] },
    rehome: { label: { free: 'Rehome', cage: 'Rehome', aviary: 'Rehome', terrarium: 'Rehome', tank: 'Rehome' } }
  };
  K.ACTIONS = ACTIONS;
  const CLEAN_ITEM = { cat: 'litter', weasel: 'litter', raccoon: 'litter', possum: 'litter', mouse: 'bedding', rat: 'bedding', hamster: 'bedding', chinchilla: 'bedding', squirrel: 'bedding', bird: 'bedding', deer: 'bedding', fish: 'water_cond', snake: 'substrate' };
  const BATHE_ITEM = { chinchilla: 'dust_bath', hamster: 'dust_bath' };
  Object.assign(CLEAN_ITEM, (K.data && K.data.CLEAN_EXTRA) || {});
  const NO_BATHE = Object.assign({ fish: 1, squirrel: 1 }, (K.data && K.data.NO_BATHE_EXTRA) || {});

  class Pet {
    constructor(rec, world) {
      this.rec = rec;
      this.breed = D().breedById[rec.breed];
      this.sp = D().speciesById[this.breed.species];
      this.world = world;
      this.pos = new THREE.Vector3(rec.x || 5, 0, rec.z || 4);
      this.yaw = rec.yaw || 0;
      this.speed = 0; this.vy = 0;
      this.state = 'idle'; this.timer = 1 + Math.random() * 2; this.path = []; this.target = null;
      this.follow = 0; this.vocalT = 4 + Math.random() * 10; this.vocal = 0; this.eating = 0; this.sleeping = false;
      this.rng = U.rng(U.hash(rec.uid) + Date.now() % 1000);
      this.uncanny = 0; this.shine = 0; this.happyT = 0;
      this.build();
    }
    get diff() { return this.breed.diff; }
    get habitat() { return this.sp.habitat; }
    get size() { return this.model ? this.model.P.height : 0.3; }

    build() {
      if (this.model) this.model.dispose();
      this.model = new K.Animal(this.breed);
      this.model.hit.forEach(m => { m.userData.pet = this; });
      this.world.scene.add(this.model.root);
      this.radius = Math.min(0.5, Math.max(0.06, (this.model.radius || 0.2) * 0.55));
      if (this.habitat !== 'free') this.placeInHabitat(true);
      this.sync();
      if (this.rec.dead) this.model.setGhost(true);
      this.addCollar();
      this.tintT = 0;
    }
    addCollar() {
      const c = this.rec.collar, R = this.model.rig, d = this.model.dims;
      if (!c || !R.neck || !d || !d.rx) return;
      const it = D().itemById[c]; if (!it) return;
      const r = d.rx * 0.5 * this.model.P.neckThick * 1.12;
      const g = new THREE.TorusGeometry(r, r * 0.14, 6, 20); this.model.geos.push(g);
      const m = K.gfx.mat({ color: new THREE.Color(it.color || '#8a1a1a'), roughness: 0.4, metalness: it.metal ? 0.8 : 0 }); this.model.mats.push(m);
      const mesh = new THREE.Mesh(g, m); mesh.rotation.x = Math.PI / 2; mesh.position.y = this.model.P.height * this.model.P.neckLen * 0.2; R.neck.add(mesh);
      if (it.bell) { const bg = new THREE.SphereGeometry(r * 0.25, 8, 6); this.model.geos.push(bg); const b = new THREE.Mesh(bg, K.gfx.mat({ color: new THREE.Color('#c8a03a'), metalness: 0.9, roughness: 0.3 })); b.position.set(0, -r * 0.1, r * 1.1); mesh.add(b); }
    }
    setWorld(world) { this.world = world; if (this.model) { world.scene.add(this.model.root); } }
    placeInHabitat(force) {
      const h = this.world.habitat[this.habitat]; if (!h) return;
      if (force || this.pos.x < h.x0 || this.pos.x > h.x1 || this.pos.z < h.z0 || this.pos.z > h.z1) {
        this.pos.set(U.lerp(h.x0, h.x1, Math.random()), 0, U.lerp(h.z0, h.z1, Math.random()));
      }
      this.pos.y = h.y != null ? h.y : (h.y0 + h.y1) / 2;
    }
    sync() { this.model.root.position.copy(this.pos); this.model.root.rotation.y = this.yaw; this.rec.x = this.pos.x; this.rec.z = this.pos.z; this.rec.yaw = this.yaw; }

    /* ---------- needs ---------- */
    tick(gm, ctx) {
      const r = this.rec, s = r.stats;
      if (r.dead || gm <= 0) return;
      const h = gm / 60;
      const df = (0.55 + this.diff * 0.2) * (ctx.decay != null ? ctx.decay : 1);
      const m = this.sp.decay;
      const sleep = this.sleeping ? 0.5 : 1;
      const tm = (K.extras.trait(r).mod) || {};
      const stage = K.extras.ageStage(r);
      const babyH = stage === 'Baby' ? 1.2 : 1;
      s.hunger -= 4.5 * m.hunger * df * h * sleep * (tm.hunger || 1) * babyH;
      s.thirst -= 6 * m.thirst * df * h * sleep;
      s.hygiene -= 2.4 * m.hygiene * df * h * (tm.hygiene || 1);
      s.fun -= 5 * m.fun * df * h * (this.sleeping ? 0.2 : 1) * (tm.fun || 1);
      if (this.sleeping) s.energy += 16 * h; else s.energy -= 3.6 * m.energy * df * h * (tm.energy || 1);
      if (s.fun < 35) s.bond -= 0.5 * df * h;
      // long coats mat without grooming
      if (this.model.P.furLen > 0.025) s.hygiene -= 0.8 * df * h;
      let dh = 0;
      if (s.hunger < 15) dh -= 3; if (s.thirst < 15) dh -= 4; if (s.hygiene < 12) dh -= 1.2; if (s.energy < 8) dh -= 0.8;
      if (r.ailment) { const a = D().ailmentById[r.ailment]; dh -= 1.1 * (a ? a.sev : 1); }
      if (!r.ailment && s.hunger > 40 && s.thirst > 40 && s.hygiene > 30) dh += (stage === 'Senior' ? 0.7 : 1.5) + s.bond / 100;
      s.health += dh * h * (ctx.decay != null ? Math.max(0.2, ctx.decay) : 1);
      STATS.forEach(k => { s[k] = U.clamp(s[k], 0, 100); });
      // illness
      if (!r.ailment && ctx.illness !== false) {
        const p = 0.0032 * df * (s.hygiene < 40 ? 2.5 : 1) * (s.hunger < 30 ? 1.5 : 1) * (s.health < 50 ? 1.6 : 1) * h;
        if (Math.random() < p) this.getSick();
      }
      r.ageMin = (r.ageMin || 0) + gm;
      if (s.health <= 0 && !ctx.noDeath) this.die();
      else if (s.health <= 0) s.health = 1;
    }
    getSick(id) {
      const list = D().ailmentsFor(this.sp.id);
      const a = id ? D().ailmentById[id] : list.length ? list[Math.floor(Math.random() * list.length)] : D().ailmentById.worms;
      if (!a) return;
      this.rec.ailment = a.id;
      K.ui.toast(this.rec.name + ' seems unwell: ' + a.report, 'warn');
      K.emit('pet:sick', this);
    }
    die() {
      this.rec.dead = true; this.rec.stats.health = 0;
      this.model.setGhost(true);
      K.audio.stinger();
      K.ui.whisper(this.rec.name + ' has gone quiet.');
      K.ui.toast(this.rec.name + ' has died. Something still walks where it walked.', 'bad');
      K.emit('pet:died', this);
    }
    avgNeeds() { const s = this.rec.stats; return (s.hunger + s.thirst + s.fun + s.hygiene) / 4; }

    /* ---------- actions ---------- */
    available() {
      const out = [];
      if (this.rec.dead) return [{ id: 'letgo', label: 'Let it go' }];
      Object.keys(ACTIONS).forEach(id => {
        const a = ACTIONS[id];
        let label = a.label[this.habitat];
        if (!label) return;
        if (id === 'groom' && (this.sp.id === 'chinchilla')) label = 'Brush (gently)';
        if (id === 'bathe' && NO_BATHE[this.sp.id]) return;
        if (id === 'bathe' && BATHE_ITEM[this.sp.id]) label = 'Dust bath';
        if (id === 'clean' && this.habitat === 'free' && !CLEAN_ITEM[this.sp.id]) return;
        if (id === 'clean' && this.sp.id === 'dog') return;
        if (id === 'clean' && this.sp.id === 'deer') label = 'Muck out bedding';
        if (id === 'trick' && !(this.rec.tricks && this.rec.tricks.length)) return;
        if (id === 'collar' && ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer', 'fox', 'pig', 'goat', 'monkey', 'ape', 'lemur', 'otter', 'skunk', 'rabbit'].indexOf(this.sp.id) < 0) return;
        if (id === 'stay' && this.state === 'stay') label = 'Release from stay';
        out.push({ id, label, item: a.item });
      });
      return out;
    }
    act(id, itemId) {
      const G = K.game, s = this.rec.stats, sp = this.sp.id, name = this.rec.name;
      const add = eff => { Object.keys(eff || {}).forEach(k => { if (s[k] != null) s[k] = U.clamp(s[k] + eff[k], 0, 100); }); };
      const voice = mood => this.speak(mood);
      switch (id) {
        case 'letgo': G.removePet(this); K.ui.toast('You open the window. The cold comes in, and then it goes.'); return true;
        case 'stay': if (this.state === 'stay') { this.state = 'idle'; this.timer = 0; K.ui.toast(name + ' is free to roam.'); } else { this.state = 'stay'; this.target = null; this.path = []; this.follow = 0; this.timer = 9999; K.ui.toast(name + ' stays.'); } break;
        case 'train': {
          const tr = G.ownedFor('treat', sp)[0];
          if (!tr) { K.ui.toast('Training needs a treat ' + name + ' can eat.'); return false; }
          if (s.energy < 15) { K.ui.toast(name + ' is too tired to learn.'); return false; }
          G.use(tr.id); add({ hunger: 4, fun: 6, energy: -5, bond: 2 });
          this.rec.trainXP = (this.rec.trainXP || 0) + (s.bond > 50 ? 2 : 1) * (this.diff >= 4 ? 0.6 : 1);
          this.rec.tricks = this.rec.tricks || [];
          if (this.rec.trainXP >= 3 && this.rec.tricks.length < K.extras.TRICKS.length) { this.rec.trainXP = 0; const t = K.extras.TRICKS[this.rec.tricks.length]; this.rec.tricks.push(t); K.ui.toast(name + ' learned a trick: ' + t + '!', 'good'); K.extras.unlock('trick'); }
          else K.ui.toast(name + ' is getting the idea (' + Math.round((this.rec.trainXP || 0) / 3 * 100) + '%).');
          voice('happy'); break;
        }
        case 'trick': { const t = this.rec.tricks[Math.floor(Math.random() * this.rec.tricks.length)]; add({ fun: 6, bond: 2, energy: -2 }); this.zoom = t === 'Spin' || t === 'Fetch' ? 1.5 : 0; this.state = t === 'Play dead' || t === 'Roll over' ? 'lie' : 'sit'; this.timer = 3; voice('happy'); K.ui.toast(name + ': ' + t + '.' + (t === 'Play dead' && K.horror.dread > 50 ? ' It holds it a little too long.' : '')); break; }
        case 'collar': { const it = D().itemById[itemId]; if (!it) return false; this.rec.collar = it.id; this.build(); K.ui.toast(name + ' is wearing the ' + it.name + '.'); break; }
        case 'rehome': { const back = Math.round(this.breed.price * 0.5); G.earn(back); G.removePet(this); K.ui.toast(name + ' goes to a new home' + (G.state.money === Infinity ? '.' : '. You receive $' + back + '.') + ' The house feels emptier.'); return true; }
        case 'pet': {
          if (this.sleeping) { this.sleeping = false; this.state = 'idle'; this.timer = 2; add({ fun: -3, energy: -2 }); K.ui.toast(name + ' wakes up, grumbling.'); voice('angry'); break; }
          const shy = this.diff >= 4 && s.bond < 30 && Math.random() < 0.4;
          if (shy) { add({ bond: 1 }); voice('angry'); K.ui.toast(name + ' flinches away. Earn trust first.'); }
          else { add(ACTIONS.pet.eff); voice('happy'); this.happyT = 3; K.ui.toast(name + (sp === 'cat' ? ' purrs.' : sp === 'dog' ? ' leans into your hand.' : ' relaxes.')); }
          break;
        }
        case 'play': {
          if (s.energy < 12) { K.ui.toast(name + ' is too tired to play.'); return false; }
          const toys = G.ownedFor('toy', sp);
          let fun = 10, best = null;
          toys.forEach(t => { if ((t.eff.fun || 0) > fun) { fun = t.eff.fun; best = t; } });
          if (sp === 'snake' && G.has('heat_lamp')) fun += 12;
          add({ fun, energy: -6, bond: 3, hunger: -2 });
          if (best && best.eff.health) add({ health: best.eff.health });
          this.zoom = 3; voice('happy'); this.happyT = 4;
          K.ui.toast(best ? 'You play with ' + name + ' using the ' + best.name + '.' : name + ' plays half-heartedly. A toy from the store would help.');
          break;
        }
        case 'feed': case 'treat': {
          const it = D().itemById[itemId]; if (!it || !G.has(itemId)) { K.ui.toast('You don’t have that.'); return false; }
          if (sp === 'snake' && id === 'feed' && s.hunger > 70) { K.ui.toast(name + ' ignores the food. Snakes eat every week or two, not daily.'); return false; }
          const overfed = s.hunger > 95 && id === 'feed';
          G.use(itemId);
          add(it.eff);
          if (overfed) { add({ health: -3, fun: -2 }); K.ui.toast(name + ' is overfed.', 'warn'); }
          if (sp === 'fish' && s.hunger > 95) add({ hygiene: -8 });
          if (itemId === K.extras.favFood(this.rec) || it.cat === 'meal') { add({ fun: 8, bond: 2 }); K.ui.toast(it.cat === 'meal' ? name + ' loves home cooking.' : 'That’s ' + name + '’s favourite!', 'good'); }
          this.eating = 3.5; voice('happy');
          K.ui.toast(name + ' eats the ' + it.name + '.');
          break;
        }
        case 'water': add({ thirst: sp === 'fish' ? (G.has('air_pump') ? 60 : 35) : 45 }); if (sp === 'fish') add({ hygiene: 3 }); K.ui.toast(sp === 'fish' ? 'Bubbles stream through the tank.' : name + ' drinks.'); if (sp !== 'fish') this.eating = 2; break;
        case 'groom': {
          if (!G.has('brush')) { K.ui.toast('You need a Grooming Brush (Care section of the store).'); return false; }
          add(ACTIONS.groom.eff); if (G.has('nail_clip')) add({ health: 1, hygiene: 4 });
          if (this.model.P.furLen > 0.025) add({ hygiene: 10 });
          voice('happy'); K.ui.toast('You brush ' + name + '. ' + (this.model.P.furLen > 0.025 ? 'Long fur comes away in clumps.' : 'The coat shines.'));
          break;
        }
        case 'bathe': {
          const need = BATHE_ITEM[sp] || (this.habitat === 'free' || sp === 'rat' ? 'shampoo' : null);
          if (need && !G.has(need)) { K.ui.toast('You need ' + D().itemById[need].name + '.'); return false; }
          if (need) G.use(need);
          if (sp === 'chinchilla' && !need) return false;
          add({ hygiene: need === 'dust_bath' ? 40 : 45 });
          if (sp === 'cat') { add({ fun: -18, bond: -3 }); voice('angry'); K.ui.toast(name + ' hates every second of it.'); }
          else if (sp === 'bird') { add({ fun: 8 }); K.ui.toast(name + ' fluffs up and shakes off.'); }
          else { add({ fun: 4 }); K.ui.toast(name + ' is clean.'); }
          break;
        }
        case 'clean': {
          const need = CLEAN_ITEM[sp];
          if (need && !G.has(need)) { K.ui.toast('You need ' + D().itemById[need].name + '.'); return false; }
          if (need) G.use(need);
          add({ hygiene: 38, health: 1 }); if (sp === 'fish') add({ thirst: 15 });
          K.ui.toast('Clean. For now.');
          break;
        }
        case 'medicate': {
          const it = D().itemById[itemId]; if (!it || !G.has(itemId)) return false;
          G.use(itemId);
          const a = this.rec.ailment ? D().ailmentById[this.rec.ailment] : null;
          if (it.id === 'vet_visit' || (a && a.med === it.id)) {
            if (a) { K.ui.toast((it.id === 'vet_visit' ? 'The vet arrives after dark and leaves without a word. ' : '') + name + ' is recovering from ' + a.name + '.', 'good'); this.rec.ailment = null; K.emit('cure', this); }
            else K.ui.toast('The vet finds nothing wrong. They keep looking at the hallway.');
            add({ health: 25 });
          } else {
            add(it.eff);
            K.ui.toast(a ? 'No improvement. That isn’t the right treatment for this.' : name + ' isn’t sick.', a ? 'warn' : '');
          }
          break;
        }
        case 'call': this.follow = 40; this.state = 'follow'; voice('happy'); K.ui.toast(name + ' follows you.'); break;
        case 'sleep': this.goSleep(); K.ui.toast(name + ' settles down to sleep.'); break;
        default: return false;
      }
      K.emit('care', { a: id === 'treat' ? 'feed' : id, pet: this });
      return true;
    }

    speak(mood) {
      const v = this.sp.voice;
      const sz = this.size;
      if (v === 'meow') K.audio.voice(mood === 'happy' && Math.random() < 0.6 ? 'purr' : mood === 'angry' ? 'hiss' : 'meow', sz);
      else if (v === 'bark') K.audio.voice(mood === 'angry' ? 'growl' : mood === 'sad' ? 'whine' : 'bark', sz, mood);
      else K.audio.voice(v, sz, mood);
      this.vocal = 0.4;
      if (this.sp.id === 'bird' && /Parrot|Macaw|Cockatoo|Grey|Galah|Quaker|Eclectus|Raven|Crow|Budgerigar/.test(this.breed.name) && Math.random() < 0.35) {
        const lines = mood === 'angry' ? ['no', 'go away', 'bad'] : K.horror && K.horror.dread > 60 ? ['who’s there', 'don’t let it in', 'it’s behind you', 'hello? hello?'] : ['hello', 'pretty bird', 'good night', this.rec.name, 'what’s that'];
        K.audio.speak(lines[Math.floor(Math.random() * lines.length)], 1.7, 1.05);
      }
    }

    goSleep() {
      this.state = 'sleep'; this.follow = 0;
      if (this.habitat === 'free') { const b = this.world.petBedPos; if (b) this.goto(b.x + (Math.random() - 0.5) * 0.3, b.z + (Math.random() - 0.5) * 0.3); }
      else this.target = null;
    }
    goto(x, z) {
      if (this.habitat !== 'free' || !this.world.nodes) { this.target = [x, z]; this.path = []; return; }
      this.path = this.world.path(this.pos.x, this.pos.z, x, z);
      this.target = this.path.shift() || null;
    }

    /* ---------- brain ---------- */
    think(ctx) {
      const s = this.rec.stats, r = this.rng;
      if (this.rec.dead) {
        // ghosts drift and stand in doorways
        if (this.habitat === 'free' && this.world.nodes) { const ids = Object.keys(this.world.nodes); const n = this.world.nodes[ids[Math.floor(r() * ids.length)]]; this.goto(n.x, n.z); }
        this.state = 'wander'; this.timer = 6 + r() * 10; return;
      }
      if (this.sleeping && s.energy < 92 && !(ctx.playerNear && r() < 0.05)) { this.timer = 4; return; }
      this.sleeping = false;
      if (s.energy < 18 || (ctx.night > 0.8 && s.energy < 55 && r() < 0.3)) { this.goSleep(); this.timer = 6; return; }
      if (this.state === 'stay') { this.timer = 5; return; }
      if (this.follow > 0) { this.state = 'follow'; this.timer = 0.6; return; }
      const tr = K.extras.trait(this.rec);
      if (tr.mod.follow && this.habitat === 'free' && r() < 0.35) { this.follow = 20; this.state = 'follow'; this.timer = 0.6; return; }
      if (this.sp.id === 'cat' && this.habitat === 'free' && ctx.night > 0.6 && r() < 0.12) { const rooms = Object.keys(this.world.rooms); const p = this.world.randomPointIn(rooms[Math.floor(r() * rooms.length)], r); this.goto(p[0], p[1]); this.zoom = 6; this.state = 'zoomies'; this.timer = 6; return; }
      if (s.hunger < 25 && this.habitat === 'free' && ctx.player && r() < 0.3) { this.follow = 10; this.state = 'follow'; this.speak('sad'); this.timer = 0.6; return; }
      if (this.uncanny > 0.55 && this.habitat === 'free' && ctx.player) {
        // it stands where you will pass, and watches
        this.state = 'stare';
        const pp = ctx.player.pos;
        const ang = Math.atan2(this.pos.x - pp.x, this.pos.z - pp.z);
        this.goto(pp.x + Math.sin(ang) * 3.2, pp.z + Math.cos(ang) * 3.2);
        this.timer = 3 + r() * 3; return;
      }
      if (this.habitat === 'free') {
        if ((s.hunger < 45 && this.world.bowls && this.world.bowls.food > 0.05 || s.thirst < 45 && this.world.bowls && this.world.bowls.water > 0.05 || s.hunger < 30) && this.world.bowlPos && r() < 0.6) { this.state = 'beg'; this.goto(this.world.bowlPos.x + (r() - 0.5) * 0.5, this.world.bowlPos.z - 0.35); this.timer = 8; return; }
        const roll = r();
        if (roll < 0.42) { const rooms = Object.keys(this.world.rooms); const room = rooms[Math.floor(r() * rooms.length)]; const p = this.world.randomPointIn(room, r); this.goto(p[0], p[1]); this.state = 'wander'; this.timer = 8 + r() * 8; }
        else if (roll < 0.62 && ctx.player) { const pp = ctx.player.pos; this.goto(pp.x + (r() - 0.5) * 2, pp.z + (r() - 0.5) * 2); this.state = 'approach'; this.timer = 6; }
        else if (roll < 0.85) { this.state = 'sit'; this.target = null; this.path = []; this.timer = 4 + r() * 8; }
        else { this.state = 'lie'; this.target = null; this.path = []; this.timer = 6 + r() * 10; }
        return;
      }
      const h = this.world.habitat[this.habitat]; if (!h) return;
      if (this.habitat === 'aviary') { const p = h.perches[Math.floor(r() * h.perches.length)]; this.target = [p.x + (r() - 0.5) * 0.5, p.z]; this.perchY = p.y; this.state = 'hop'; this.timer = 3 + r() * 5; return; }
      if (this.habitat === 'tank') { this.target = [U.lerp(h.x0, h.x1, r()), U.lerp(h.z0, h.z1, r())]; this.swimY = U.lerp(h.y0, h.y1, r()); this.state = 'swim'; this.timer = 2 + r() * 4; return; }
      if (r() < 0.55) { this.target = [U.lerp(h.x0, h.x1, r()), U.lerp(h.z0, h.z1, r())]; this.state = 'wander'; this.timer = 4 + r() * 6; }
      else { this.target = null; this.state = r() < 0.5 ? 'sit' : 'lie'; this.timer = 5 + r() * 8; }
    }

    update(dt, t, ctx) {
      if (!this.model) return;
      const s = this.rec.stats;
      this.timer -= dt; this.follow = Math.max(0, this.follow - dt); this.zoom = Math.max(0, (this.zoom || 0) - dt);
      this.eating = Math.max(0, this.eating - dt); this.happyT = Math.max(0, this.happyT - dt); this.vocal = Math.max(0, this.vocal - dt);
      // uncanny: neglect + night + horror setting
      const neglect = U.clamp((48 - this.avgNeeds()) / 36, 0, 1);
      const hl = [0, 0.55, 1][ctx.horror] || 0;
      this.uncanny = this.rec.dead ? 1 : U.clamp((neglect * (0.35 + 0.65 * ctx.night) + (ctx.dread > 85 ? 0.15 : 0)) * hl * (K.extras.trait(this.rec).mod.uncanny || 1), 0, 1);
      if (this.timer <= 0) this.think(ctx);
      // movement
      let want = 0;
      const H = this.size;
      const walk = U.clamp(H * 2.2, 0.18, 1.3) * (this.sp.id === 'deer' ? 0.8 : 1);
      if (this.state === 'follow' && ctx.player) {
        const pp = ctx.player.pos, d = Math.hypot(pp.x - this.pos.x, pp.z - this.pos.z);
        if (d > 1.4) { if (!this.target || this.timer < 0.1 || Math.random() < 0.02) { this.goto(pp.x, pp.z); } }
        else { this.target = null; this.path = []; }
      }
      if (this.target) {
        const dx = this.target[0] - this.pos.x, dz = this.target[1] - this.pos.z, d = Math.hypot(dx, dz);
        if (d < Math.max(0.05, this.radius * 0.4)) {
          this.target = this.path.length ? this.path.shift() : null;
          if (!this.target && this.state === 'sleep') { this.sleeping = true; }
        } else {
          const run = this.state === 'follow' && d > 3 || this.zoom > 0;
          want = walk * (run ? 2.2 : 1) * (this.uncanny > 0.5 ? 0.6 : 1) * (this.rec.dead ? 0.5 : 1) * (this.rec.ailment ? 0.6 : 1);
          if (this.habitat === 'tank') want = H * 4 + 0.05;
          const ty = Math.atan2(dx, dz);
          this.yaw = U.angDamp(this.yaw, ty, this.habitat === 'tank' ? 2.5 : 6, dt);
        }
      } else if (this.state === 'sleep' && this.habitat !== 'free') this.sleeping = true;
      this.speed = U.damp(this.speed, want, 6, dt);
      if (this.speed > 0.001) {
        this.pos.x += Math.sin(this.yaw) * this.speed * dt;
        this.pos.z += Math.cos(this.yaw) * this.speed * dt;
        if (this.habitat === 'free') this.world.collide(this.pos, this.radius);
      }
      if (this.habitat === 'free' && ctx.pets) for (const o of ctx.pets) { if (o === this || o.habitat !== 'free') continue; const dx = this.pos.x - o.pos.x, dz = this.pos.z - o.pos.z, dd = Math.hypot(dx, dz), min = this.radius + o.radius; if (dd > 0.001 && dd < min) { this.pos.x += dx / dd * (min - dd) * 0.5; this.pos.z += dz / dd * (min - dd) * 0.5; } }
      // cosmetic: grime tint & growth
      this.tintT -= dt;
      if (this.tintT < 0 && this.model) { this.tintT = 2; const k = 0.62 + 0.38 * U.clamp(s.hygiene / 60, 0, 1); this.model.mats.forEach(m => { if (m.userData && m.userData.map && m.color) m.color.setScalar(k); }); const st = K.extras.ageStage(this.rec); const sc = this.habitat === 'free' ? (st === 'Baby' ? 0.72 : st === 'Young' ? 0.88 : 1) : 1; this.model.root.scale.setScalar(sc); }
      // eat & drink from the bowls by themselves
      const B = this.world.bowls;
      if (B && this.habitat === 'free' && !this.rec.dead && this.world.bowlPos && Math.hypot(this.pos.x - this.world.bowlPos.x, this.pos.z - this.world.bowlPos.z) < 0.7) {
        if (s.hunger < 60 && B.food > 0.05) { B.food = Math.max(0, B.food - 0.25); s.hunger = Math.min(100, s.hunger + 25); this.eating = 3; }
        if (s.thirst < 60 && B.water > 0.05) { B.water = Math.max(0, B.water - 0.2); s.thirst = Math.min(100, s.thirst + 30); this.eating = 2; }
      }
      if (this.habitat !== 'free') {
        const h = this.world.habitat[this.habitat];
        if (h) {
          this.pos.x = U.clamp(this.pos.x, h.x0, h.x1); this.pos.z = U.clamp(this.pos.z, h.z0, h.z1);
          if (this.habitat === 'tank') this.pos.y = U.damp(this.pos.y, this.swimY || (h.y0 + h.y1) / 2, 1.5, dt);
          else if (this.habitat === 'aviary') this.pos.y = U.damp(this.pos.y, this.perchY != null ? this.perchY : h.y, 6, dt);
          else this.pos.y = h.y;
        }
      } else this.pos.y = 0;
      this.sync();
      // greet you after time apart
      if (ctx.playerDist > 8) this.apart = (this.apart || 0) + dt;
      else if (ctx.playerDist < 2.5 && this.apart > 90 && !this.sleeping && !this.rec.dead && this.uncanny < 0.5) { this.apart = 0; this.happyT = 3; this.speak('happy'); if (this.habitat === 'free') { this.state = 'sit'; this.target = null; this.timer = 3; } }
      // voice
      this.vocalT -= dt;
      if (this.vocalT < 0) {
        this.vocalT = 8 + Math.random() * 25;
        if (ctx.playerDist < 12 && !this.sleeping && !this.rec.dead) {
          const mood = this.uncanny > 0.6 ? 'angry' : s.hunger < 30 || s.thirst < 30 ? 'sad' : 'happy';
          if (this.uncanny > 0.6 && Math.random() < 0.6) { /* silence is worse */ } else this.speak(mood);
        }
      }
      // look at the player when close, or at the figure if it is out
      let look = null;
      if (ctx.figurePos && Math.random() < 0.999) look = ctx.figurePos;
      else if (ctx.playerDist < 4.5 || this.uncanny > 0.4) look = ctx.player.headPos;
      const pose = this.sleeping || this.state === 'lie' ? 'lie' : this.state === 'sit' || this.state === 'beg' && !this.target ? 'sit' : 'stand';
      const shine = ctx.flashOn ? this.eyeshine(ctx) : 0;
      if (shine > 0.6 && this.habitat === 'free' && !this.target && this.uncanny < 0.5 && Math.random() < dt * 0.5 && this.state !== 'stay') { this.yaw += Math.PI * 0.6; this.happyT = 0; }
      this.model.update(dt, t, {
        speed: this.speed, pose, sleeping: this.sleeping, look, uncanny: this.uncanny, shine,
        wag: this.sp.id === 'dog' ? U.clamp((s.fun + s.bond) / 160 + (this.happyT > 0 ? 0.4 : 0), 0, 1) * (ctx.playerDist < 6 ? 1 : 0.3) : this.happyT > 0 ? 0.8 : 0,
        vocal: this.vocal > 0 ? 1 : 0, eating: this.eating > 0, fly: this.habitat === 'aviary' && Math.abs(this.pos.y - (this.perchY || 0)) > 0.05, flap: this.happyT > 0,
        tilt: this.state === 'sit' && ctx.playerDist < 3 ? Math.sin(t * 0.7) * 0.25 : 0
      });
    }
    eyeshine(ctx) {
      const cam = ctx.camera; if (!cam || !this.model.headLocal) return 0;
      const hp = Pet._v || (Pet._v = new THREE.Vector3());
      hp.copy(this.model.headLocal); this.model.root.localToWorld(hp);
      const dir = Pet._d || (Pet._d = new THREE.Vector3());
      cam.getWorldDirection(dir);
      const to = hp.sub(cam.position); const dist = to.length(); if (dist > 16 || dist < 0.3) return 0;
      to.divideScalar(dist);
      const dot = to.dot(dir);
      return dot > 0.9 ? U.smooth(0.9, 0.99, dot) * U.clamp(1.4 - dist / 12, 0, 1) * (1 - (ctx.light || 0) * 0.6) : 0;
    }
    dispose() { if (this.model) this.model.dispose(); this.model = null; }
  }

  Pet.newRecord = function (breedId, name, pos) {
    return { uid: U.uid(), breed: breedId, name: name || 'Unnamed', x: pos ? pos[0] : 5, z: pos ? pos[1] : 4, yaw: 0, ageMin: 0, ailment: null, dead: false,
      stats: { hunger: 80, thirst: 80, hygiene: 85, fun: 70, energy: 85, health: 95, bond: 20 } };
  };
  Pet.STATS = STATS; Pet.CLEAN_ITEM = CLEAN_ITEM; Pet.BATHE_ITEM = BATHE_ITEM; Pet.NO_BATHE = NO_BATHE;
  K.Pet = Pet;
})(window.K);
