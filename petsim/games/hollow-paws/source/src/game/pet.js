/* Hollow Paws — pet data model, needs simulation and care actions */
(function (HP) {
  const STATS = ['food', 'water', 'mood', 'energy', 'clean', 'health', 'bond'];
  const PET = HP.Pet = {
    STATS,
    LABELS: { food: 'Hunger', water: 'Thirst', mood: 'Happiness', energy: 'Energy', clean: 'Hygiene', health: 'Health', bond: 'Bond' },
    cleanLabel(sp) { return sp === 'fish' ? 'Tank' : ['snake', 'tarantula', 'scorpion'].includes(sp) ? 'Habitat' : sp === 'chinchilla' ? 'Dust bath' : 'Hygiene'; },
    variety(p) { return HP.DATA.variety(p.sp, p.vid); },
    species(p) { return HP.SPECIES[p.sp]; },
    create(sp, vid, o) {
      o = o || {};
      const v = HP.DATA.variety(sp, vid);
      const r = HP.rng(HP.hash(HP.uid()));
      const foods = Object.keys(HP.ITEMS).filter((k) => HP.ITEMS[k].cat === 'food' && HP.dietOk(v.diet, HP.ITEMS[k]));
      const others = Object.keys(HP.ITEMS).filter((k) => HP.ITEMS[k].cat === 'food' && !foods.includes(k));
      return {
        id: HP.uid(), sp, vid: v.id, name: o.name || HP.pick(r, HP.NAMES), born: (HP.game.S && HP.game.S.day) || 1,
        s: { food: 75, water: 75, mood: 65, energy: 80, clean: 80, health: 100, bond: o.bond || 8 },
        ill: null, ghost: false, acc: null, sleeping: false, vitT: 0,
        fav: foods.length ? HP.pick(r, foods) : null, hate: others.length ? HP.pick(r, others) : null,
        story: !!o.story, fedCount: 0
      };
    },
    mods(p) { return HP.X ? HP.X.mods(p) : { food: 1, water: 1, mood: 1, energy: 1, clean: 1, ill: 1, bond: 1, aggr: 1, play: 1, picky: 1, luck: 1 }; },
    diffMul(p) { const v = this.variety(p); return 0.55 + 0.22 * v.diff; },
    tick(p, h, ctx) {
      if (p.ghost || (ctx && ctx.freeze)) return;
      const v = this.variety(p), s = p.s, sp = p.sp, m = this.diffMul(p), X = this.mods(p);
      const slowEater = sp === 'snake' ? 0.3 : (sp === 'tarantula' || sp === 'scorpion') ? 0.35 : sp === 'fish' ? 0.8 : 1;
      s.food -= 4.2 * m * slowEater * X.food * h;
      s.water -= (sp === 'fish' ? 0 : (sp === 'snake' || sp === 'tarantula' || sp === 'scorpion') ? 2 : 5) * m * X.water * h;
      if (sp === 'fish') s.water = 100;
      let moodLoss = 2.1 * m + (s.food < 25 ? 2 : 0) + (s.clean < 25 ? 2 : 0) + (s.energy < 15 ? 1.5 : 0) + (p.ill ? 1.5 : 0);
      if (ctx && ctx.fog) moodLoss *= 0.75;
      if (ctx && ctx.bloodMoon && v.strain.id === 'blood') moodLoss *= 1.6;
      s.mood -= moodLoss * X.mood * h;
      if (p.sleeping) s.energy += 14 * (ctx && ctx.bed ? 1.3 : 1) * h; else s.energy -= 2.8 * m * X.energy * h;
      const long = (v.morph && v.morph.fur > 0.045) ? 1.3 : 1;
      s.clean -= (sp === 'fish' ? 2.2 : 2.3) * m * long * X.clean * h;
      if (s.food < 12 || s.water < 12 || s.clean < 10) s.health -= 4 * h;
      if (p.ill) { s.health -= p.ill.sev * 2.2 * h * ((sp === 'snake' || sp === 'tarantula' || sp === 'scorpion') && ctx && ctx.heat ? 0.5 : 1); p.ill.t += h; }
      else if (s.food > 50 && s.water > 45 && s.clean > 40) s.health += 1.3 * h;
      if (s.mood < 30) s.bond -= 0.25 * h;
      if (p.vitT > 0) p.vitT -= h;
      // illness roll
      if (!p.ill) {
        let ch = 0.0032 * v.diff * (s.clean < 30 ? 2.5 : 1) * (s.mood < 30 ? 1.6 : 1) * (p.vitT > 0 ? 0.3 : 1) * (ctx && ctx.bloodMoon ? 1.5 : 1) * (ctx && ctx.heat && ['snake', 'tarantula', 'scorpion'].includes(sp) ? 0.5 : 1) * X.ill;
        if (Math.random() < ch * h) this.makeIll(p);
      }
      // sleep
      if (!p.sleeping && s.energy < 12) { p.sleeping = true; HP.events.emit('petmsg', { pet: p, msg: 'fell asleep from exhaustion.' }); }
      if (p.sleeping && s.energy >= 98) { p.sleeping = false; s.energy = 100; }
      STATS.forEach((k) => { s[k] = HP.clamp(s[k], 0, 100); });
      if (s.health <= 0) { p.ghost = true; p.sleeping = false; p.ill = null; s.health = 0; HP.events.emit('ghost', p); }
    },
    makeIll(p, condId) {
      const list = HP.conditionsFor(p.sp).filter((c) => c.id !== 'possession' || Math.random() < 0.35);
      const c = condId ? HP.CONDITIONS.find((x) => x.id === condId) : list[Math.floor(Math.random() * list.length)];
      if (!c) return;
      p.ill = { id: c.id, sev: c.sev, t: 0 };
      HP.events.emit('ill', { pet: p, cond: c });
    },
    illness(p) { return p.ill ? HP.CONDITIONS.find((c) => c.id === p.ill.id) : null; },

    /* ---------------- actions — return {ok, msg, anim, good} ---------------- */
    feed(p, key) {
      if (p.ghost) return { ok: false, msg: 'Ghosts do not eat. They only watch you eat.' };
      if (p.sleeping) return { ok: false, msg: p.name + ' is asleep.' };
      const v = this.variety(p), s = p.s, isMeal = key.startsWith('meal:');
      let fx, suits, name;
      if (isMeal) { const r = HP.RECIPES.find((x) => 'meal:' + x.id === key); fx = r.fx; suits = r.diets.includes(v.diet); name = r.name; }
      else { const it = HP.ITEMS[key]; fx = { f: it.f || 0, w: it.w || 0, m: it.m || 0, h: it.h || 0, b: it.b || 0 }; suits = HP.dietOk(v.diet, it); name = it.name; }
      if (s.food > 96) return { ok: false, msg: p.name + ' is too full.' };
      const k = suits ? 1 : 0.4, X = this.mods(p);
      s.food += fx.f * k; s.water += (fx.w || 0) * k; s.health += (fx.h || 0) * k;
      let mood = (fx.m || 0) * (suits ? 1 : 0) - (suits ? 0 : 8), bond = (fx.b || 0) + (isMeal && suits ? 2 : 0);
      let msg = `${p.name} ate the ${name}.`;
      if (key === p.fav) { mood += 10 * X.picky; bond += 3; msg += ' Its favourite!'; }
      if (key === p.hate) { mood -= 12; msg += ' It hated that.'; }
      if (!suits) { mood -= 8 * (X.picky - 1); msg += ` Wrong diet for a ${HP.DIETS[v.diet].toLowerCase()}.`; if (!p.ill && Math.random() < 0.25) this.makeIll(p, HP.conditionsFor(p.sp).some((c) => c.id === 'colic') ? 'colic' : 'dehydration'); }
      s.mood += mood; s.bond += bond * X.bond; p.fedCount++;
      this.clampAll(p);
      HP.events.emit('fed', { pet: p, homemade: isMeal && suits, key });
      return { ok: true, msg, anim: 'eat', good: suits };
    },
    water(p) {
      if (p.ghost) return { ok: false, msg: 'The water ripples, but nothing drinks.' };
      if (p.sp === 'fish') return { ok: false, msg: 'Fish live in water. Clean the tank instead.' };
      p.s.water = Math.min(100, p.s.water + 60);
      return { ok: true, msg: `${p.name} drank deeply.`, anim: 'eat' };
    },
    pet(p) {
      if (p.ghost) { p.s.bond = Math.min(100, p.s.bond + 1); return { ok: true, msg: 'Your hand passes through. It seems to like it anyway.', anim: 'happy' }; }
      const v = this.variety(p), s = p.s;
      if (p.sleeping) { s.mood -= 4; p.sleeping = Math.random() < 0.5; return { ok: true, msg: `${p.name} stirs and glares at you.`, anim: 'aggro' }; }
      const X = this.mods(p);
      const biteCh = X.aggr * v.aggr * (s.mood < 40 ? 1.4 : 0.45) * (1 - s.bond / 140) * (p.ill ? 1.3 : 1) * (HP.world.bloodMoon ? 1.4 : 1);
      if (['fish'].includes(p.sp)) { s.mood += 3; s.bond += 1; return { ok: true, msg: `${p.name} follows your finger along the glass.`, anim: 'happy' }; }
      if (Math.random() < biteCh) {
        s.bond = Math.max(0, s.bond - 4); s.mood -= 3;
        const venom = v.venom;
        HP.events.emit('bite', { pet: p, venom });
        return { ok: true, msg: venom ? `${p.name} STRUCK! Venom — that will cost you a trip for antivenom.` : `${p.name} BIT YOU!`, anim: 'aggro', bite: true, cost: venom ? 60 : 8 };
      }
      s.mood += 9; s.bond += 3 * X.bond; this.clampAll(p);
      HP.events.emit('pet', { pet: p });
      return { ok: true, msg: `${p.name} ${['leans into your hand.', 'makes an unsettling but happy noise.', 'closes its glowing eyes.', 'stares at you with love (probably).'][Math.floor(Math.random() * 4)]}`, anim: 'happy', good: true };
    },
    play(p, toyKey) {
      if (p.ghost) return { ok: false, msg: 'It plays with something you cannot see.' };
      if (p.sleeping) return { ok: false, msg: p.name + ' is asleep.' };
      const s = p.s;
      if (s.energy < 10) return { ok: false, msg: p.name + ' is too tired to play.' };
      const toy = toyKey ? HP.ITEMS[toyKey] : null;
      const fits = toy && (toy.fits === '*' || toy.fits.includes(p.sp));
      const X = this.mods(p);
      const m = (toy ? (fits ? toy.m : toy.m * 0.4) : 10) * X.play, e = toy ? toy.e : -6, b = toy ? (toy.b || 2) : 2;
      s.mood += m; s.energy += e; s.bond += (fits ? b : 1) * X.bond; s.food -= 3;
      this.clampAll(p);
      HP.events.emit('played', { pet: p });
      return { ok: true, msg: toy ? (fits ? `${p.name} goes wild for the ${toy.name}!` : `${p.name} pokes at the ${toy.name}, unimpressed.`) : `You play with ${p.name}.`, anim: 'play', good: true };
    },
    groom(p, itemKey) {
      if (p.ghost) return { ok: false, msg: 'There is nothing left to clean.' };
      const it = itemKey ? HP.ITEMS[itemKey] : null, s = p.s;
      let c = it ? it.c : 18, mood = it ? (it.m || 0) : 0;
      if (it && itemKey === 'conditioner' && p.sp !== 'fish') return { ok: false, msg: 'Water conditioner is for aquariums.' };
      if (it && itemKey === 'dustbath' && p.sp !== 'chinchilla') { c *= 0.5; }
      s.clean += c; s.mood += mood; s.bond += it && it.b ? it.b : 1; if (it && it.h) s.health += it.h;
      if (!it && p.sp !== 'fish' && Math.random() < this.variety(p).aggr * 0.3) { s.mood -= 4; this.clampAll(p); return { ok: true, msg: `${p.name} hisses through the whole thing.`, anim: 'aggro' }; }
      this.clampAll(p);
      HP.events.emit('groomed', { pet: p });
      const label = this.cleanLabel(p.sp);
      return { ok: true, msg: p.sp === 'fish' ? 'The tank glass squeaks clean. Something taps back.' : label === 'Habitat' ? `${p.name}'s habitat is tidy and misted.` : `${p.name} is cleaner now.`, anim: 'groom', good: true };
    },
    sleep(p) {
      if (p.ghost) return { ok: false, msg: 'The dead do not sleep.' };
      p.sleeping = !p.sleeping;
      return { ok: true, msg: p.sleeping ? `${p.name} curls up to sleep.` : `${p.name} wakes up.` };
    },
    medicate(p, key) {
      const it = HP.ITEMS[key], s = p.s;
      if (it.revive) { if (!p.ghost) return { ok: false, msg: 'Ectoplasm only works on ghosts.' }; p.ghost = false; s.health = 60; s.mood = 50; s.food = 50; s.water = 50; HP.events.emit('revived', p); return { ok: true, msg: `${p.name} gasps back into the world of the living!`, anim: 'happy' }; }
      if (p.ghost) return { ok: false, msg: 'Medicine passes straight through.' };
      s.health += it.h || 0; s.mood += it.m || 0;
      if (key === 'vitamins') p.vitT = 24;
      if (key === 'herbs') { p.herbsT = 24; }
      if (key === 'draught') { p.sleeping = true; s.energy += 20; }
      if (key === 'antivenom') { return { ok: false, msg: 'Keep the antivenom in your bag — it is used automatically if a venomous pet strikes.' }; }
      let msg = `${p.name} takes the ${it.name}.`;
      if (it.cures && p.ill) { if (p.ill.sev <= 1) { const c = this.illness(p); p.ill = null; msg += ` The ${c.name} is gone!`; HP.events.emit('cured', { pet: p }); } else msg += ' It is not strong enough — see the vet.'; }
      this.clampAll(p);
      return { ok: true, msg, anim: 'happy' };
    },
    clampAll(p) { STATS.forEach((k) => { p.s[k] = HP.clamp(p.s[k], 0, 100); }); },
    status(p) {
      if (p.ghost) return { t: '👻 Ghost — needs Ectoplasm Tonic', c: 'ghost' };
      if (p.ill) return { t: '🤒 Sick: ' + (this.illness(p) || {}).name, c: 'bad' };
      if (p.sleeping) return { t: '💤 Sleeping', c: 'ok' };
      const s = p.s;
      if (s.food < 20) return { t: '🍖 Starving', c: 'bad' };
      if (s.water < 20) return { t: '💧 Parched', c: 'bad' };
      if (s.clean < 20) return { t: '🪳 Filthy', c: 'bad' };
      if (s.mood < 25) return { t: '😾 Miserable', c: 'warn' };
      if (s.energy < 20) return { t: '🥱 Exhausted', c: 'warn' };
      if (s.mood > 80) return { t: '🖤 Content (in its own way)', c: 'good' };
      return { t: '👁️ Watching you', c: 'ok' };
    },
    overall(p) { const s = p.s; return (s.food + s.water + s.mood + s.energy + s.clean + s.health) / 6; }
  };
})(window.HP);
