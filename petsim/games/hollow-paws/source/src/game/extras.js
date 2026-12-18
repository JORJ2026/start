/* Hollow Paws — v1.1 systems: levels, traits, tricks, age, journal, achievements, bestiary, stats,
   nightly events, daily deals, streaks, pet show, night walks, digging, gifts, prophecy, memorials,
   offline progress, auto-feeder/fountain, critical alerts, prey/predator fear, selection ring */
(function (HP) {
  const DIGGERS = ['dog', 'raccoon', 'squirrel', 'hyena', 'possum', 'rat', 'hamster', 'weasel', 'wolf', 'fox', 'skunk', 'hedgehog', 'bear'];
  const GIFTERS = ['cat', 'bird'];
  const PREY = ['mouse', 'hamster', 'chinchilla', 'rat', 'squirrel'];
  const PRED = ['cat', 'snake', 'wolf', 'hyena', 'weasel', 'fox', 'owl'];
  const X = HP.X = {
    meta: null,
    loadMeta() {
      this.meta = HP.store.get('hp_meta', null) || {};
      const m = this.meta;
      m.ach = m.ach || {}; m.best = m.best || {}; m.badges = m.badges || {}; m.tut = m.tut || {};
      m.stats = Object.assign({ adopted: 0, fed: 0, cooked: 0, pet: 0, played: 0, bitten: 0, cured: 0, revived: 0, dig: 0, walks: 0, earned: 0, showWins: 0, tricks: 0, ghosts: 0 }, m.stats || {});
      m.bestShift = m.bestShift || 0;
    },
    saveMeta() { HP.store.set('hp_meta', this.meta); },
    S() { return HP.game.S; },

    /* ---------- pets ---------- */
    decorate(p) {
      if (!p.traits) { const keys = Object.keys(HP.TRAITS); const r = HP.rng(HP.hash(p.id + 't')); const a = keys[Math.floor(r() * keys.length)]; let b = keys[Math.floor(r() * keys.length)]; p.traits = r() < 0.55 && b !== a ? [a, b] : [a]; }
      if (p.xp == null) p.xp = 0;
      if (!p.lvl) p.lvl = 1;
      if (!p.journal) p.journal = [];
      if (!p.tricks) p.tricks = [];
      if (p.herbsT == null) p.herbsT = 0;
      if (!p._alert) p._alert = {};
      return p;
    },
    mods(p) {
      const m = { food: 1, water: 1, mood: 1, energy: 1, clean: 1, ill: 1, bond: 1, aggr: 1, play: 1, picky: 1, luck: 1 };
      (p.traits || []).forEach((t) => { const T = HP.TRAITS[t]; if (T) for (const k in m) if (typeof T[k] === 'number') m[k] *= T[k]; });
      const lk = 1 - Math.min(0.4, ((p.lvl || 1) - 1) * 0.015);
      m.food *= lk; m.water *= lk; m.mood *= lk; m.clean *= lk;
      const S = this.S();
      if (S) {
        if (S.event === 'plague') m.ill *= 2;
        if (S.event === 'harvest') m.bond *= 1.5;
        if (S.event === 'calm') m.mood *= 0.6;
        if (S.mode === 'sandbox' && S.sandbox.nobite) m.aggr = 0;
        if ((p.traits || []).includes('owl') && S.hour < 4) m.mood *= 0.6;
      }
      if (p.herbsT > 0) m.aggr *= 0.2;
      const st = this.ageStage(p);
      if (st === 'Youngling') { m.food *= 1.15; m.bond *= 1.25; }
      if (st === 'Elder') { m.energy *= 1.15; m.ill *= 1.2; m.aggr *= 0.7; }
      return m;
    },
    ageStage(p) { const S = this.S(); if (!S) return 'Adult'; const n = S.day - (p.born || S.day); return n < 3 ? 'Youngling' : n > 30 ? 'Elder' : 'Adult'; },
    ageScale(p) { return this.ageStage(p) === 'Youngling' ? 0.78 : 1; },
    xpNeed(l) { return 40 + l * 22; },
    addXP(p, n) {
      if (!p || p.ghost) return;
      this.decorate(p);
      const v = HP.Pet.variety(p);
      p.xp += n * (1 + (v.diff - 1) * 0.15);
      while (p.xp >= this.xpNeed(p.lvl) && p.lvl < 30) {
        p.xp -= this.xpNeed(p.lvl); p.lvl++;
        HP.ui.toast(`⭐ ${p.name} reached level ${p.lvl}! Needs now fall ${Math.round(Math.min(40, (p.lvl - 1) * 1.5))}% slower.`, 'good');
        HP.audio && HP.audio.levelUp();
        this.emote(p, '⭐'); this.journal(p, `Reached level ${p.lvl}.`);
      }
    },
    journal(p, text) { if (!p) return; this.decorate(p); const S = this.S(); p.journal.unshift(`N${S ? S.day : 1} ${S ? String(Math.floor(S.hour)).padStart(2, '0') : '00'}h — ${text}`); if (p.journal.length > 40) p.journal.length = 40; },
    emote(p, icon) { HP.ui.emote && HP.ui.emote(p.id, icon); },

    /* ---------- economy ---------- */
    price(k) {
      const it = HP.ITEMS[k], S = this.S(); if (!it) return 0;
      let f = 1;
      if (S && S.event === 'market') f *= 0.75;
      if (S && S.deal === k) f *= 0.6;
      return Math.max(1, Math.round(it.price * f));
    },

    /* ---------- night lifecycle ---------- */
    onStart(S) {
      S.pets.forEach((p) => this.decorate(p));
      S.vet.up = S.vet.up || {}; S.vet.log = S.vet.log || []; S.vet.seen = S.vet.seen || {};
      S.graves = S.graves || []; S.streak = S.streak || 0;
      if (!S.event) { S.event = 'none'; S.deal = this.pickDeal(); }
      // offline progress
      if (S.savedAt && S.mode !== 'vet') {
        const sec = (Date.now() - S.savedAt) / 1000;
        if (sec > 90) {
          const h = Math.min(8, sec / 12);
          const ctx = HP.game.ctx();
          for (let t = 0; t < h; t += 0.25) S.pets.forEach((p) => HP.Pet.tick(p, Math.min(0.25, h - t), ctx));
          S.hour += h; while (S.hour >= 24) { S.hour -= 24; S.day++; }
          setTimeout(() => HP.ui.toast(`⏳ While you were away, ${h.toFixed(1)} hours passed at Hollow Manor.`, ''), 800);
        }
      }
      HP.world.buildMemorial(S.graves);
      HP.world.buildProps(S.inv);
    },
    pickDeal() { const pool = Object.keys(HP.ITEMS).filter((k) => ['food', 'toy', 'care', 'med', 'acc'].includes(HP.ITEMS[k].cat)); return pool[Math.floor(Math.random() * pool.length)]; },
    onDay() {
      const S = this.S();
      // blood moon survived
      if (S._wasBlood) this.award('blood');
      S._wasBlood = HP.world.bloodMoon;
      // streak
      const healthy = S.pets.length && S.pets.every((p) => !p.ill && !p.ghost && p.s.health > 50);
      if (S.mode !== 'vet') {
        if (healthy) { S.streak++; const bonus = Math.min(100, S.streak * 10); HP.game.earn(bonus, `— ${S.streak}-night healthy streak`); if (S.streak >= 7) this.award('streak7'); }
        else if (S.streak) { HP.ui.toast('💔 Healthy streak broken.', 'bad'); S.streak = 0; }
      }
      // nightly event + deal
      const keys = Object.keys(HP.NIGHT_EVENTS);
      S.event = Math.random() < 0.4 ? 'none' : keys[1 + Math.floor(Math.random() * (keys.length - 1))];
      S.deal = this.pickDeal();
      const E = HP.NIGHT_EVENTS[S.event];
      if (S.event !== 'none') HP.ui.toast(`${E.icon} ${E.name}: ${E.desc}`, '');
      // ageing → rebuild younglings that grew up
      S.pets.forEach((p) => { const e = HP.game.ents.get(p.id); if (e && this.ageStage(p) !== e._age) e.rebuild(); });
      if (S.mode !== 'vet') { const w = ['clear', 'fog', 'fog', 'rain', 'storm']; if (S.mode !== 'sandbox') HP.world.setWeather(w[Math.floor(Math.random() * w.length)]); }
    },

    /* ---------- activities ---------- */
    trick(p, id) {
      const T = HP.TRICKS.find((t) => t.id === id), e = HP.game.ents.get(p.id);
      if (p.ghost || p.sleeping) return HP.ui.toast(`${p.name} can't perform right now.`, 'bad');
      if (p.s.bond < T.bond) return HP.ui.toast(`${p.name} needs bond ${T.bond} to learn ${T.name}.`, 'bad');
      if (!p.tricks.includes(id)) { p.tricks.push(id); this.journal(p, `Learned the trick “${T.name}”.`); HP.ui.toast(`🎪 ${p.name} learned ${T.name}!`, 'good'); }
      if (e) { e.do(HP.SPECIES[p.sp].plan === 'quad' ? T.anim : 'play', 2.6); e.anim.vocal = 1; }
      if (id === 'howl') HP.audio && HP.audio.voice(p.sp === 'dog' || p.sp === 'wolf' ? 'howl' : HP.SPECIES[p.sp].voice, this.pitch(p));
      p.s.mood = Math.min(100, p.s.mood + 5); p.s.bond = Math.min(100, p.s.bond + 1 * this.mods(p).bond);
      this.addXP(p, 4); this.meta.stats.tricks++;
      if (p.tricks.length >= 4) this.award('tricks');
      this.emote(p, T.icon);
      HP.game.save(); HP.ui.refresh();
    },
    walk(p) {
      const S = this.S();
      if (p.ghost || p.sleeping) return HP.ui.toast(`${p.name} can't go for a walk right now.`, 'bad');
      if (p.sp === 'fish') return HP.ui.toast('Fish do not walk. Not anymore.', 'bad');
      if (p.s.energy < 25) return HP.ui.toast(`${p.name} is too tired to walk.`, 'bad');
      if (p.walkDay === S.day && p.walkHour != null && S.hour - p.walkHour < 2 && S.hour >= p.walkHour) return HP.ui.toast(`${p.name} just came back. Try again in a couple of hours.`, 'bad');
      p.walkDay = S.day; p.walkHour = S.hour;
      const m = this.mods(p);
      p.s.mood = Math.min(100, p.s.mood + 16); p.s.energy -= 15; p.s.clean -= 10; p.s.bond = Math.min(100, p.s.bond + 3 * m.bond); p.s.food -= 6;
      HP.Pet.clampAll(p);
      const lines = ['You walk the cemetery path. Something follows, then stops.', 'Past the mausoleum, the red eyes blink twice.', 'The fog parts. The lake is very still.', 'Around the manor walls. A window opens upstairs by itself.', 'Along the old fence. Your pet growls at nothing.'];
      let msg = `🚶 ${lines[Math.floor(Math.random() * lines.length)]}`;
      const r = Math.random() / m.luck;
      if (r < 0.35) { const c = 5 + Math.floor(Math.random() * 35); HP.game.earn(c); msg += ` ${p.name} found ${HP.money(c)}!`; }
      else if (r < 0.5) { const pool = Object.keys(HP.ITEMS).filter((k) => HP.ITEMS[k].cat === 'ingredient'); const k = pool[Math.floor(Math.random() * pool.length)]; HP.game.addItem(k, 1); msg += ` Found: ${HP.ITEMS[k].icon} ${HP.ITEMS[k].name}.`; }
      HP.ui.toast(msg, 'good');
      this.meta.stats.walks++; if (this.meta.stats.walks >= 10) this.award('walk10');
      this.addXP(p, 8); this.journal(p, 'Went for a night walk.');
      const e = HP.game.ents.get(p.id); if (e) e.do('play', 2.5);
      HP.game.save(); HP.ui.refresh();
    },
    prophecy() {
      const S = this.S();
      if (S.prophecyDay === S.day) return HP.ui.toast('🔮 The crystal ball is dark. Return next night.', 'bad');
      S.prophecyDay = S.day;
      const all = S.pets.filter((p) => !p.ghost);
      const r = Math.random();
      let msg;
      if (r < 0.2) { HP.game.earn(50); msg = '“Fortune favours the faithful.” You find $50 under the ball.'; }
      else if (r < 0.4) { all.forEach((p) => { p.s.bond = Math.min(100, p.s.bond + 5); }); msg = '“Your creatures dream of you.” All pets +5 bond.'; }
      else if (r < 0.6) { all.forEach((p) => { p.s.health = Math.min(100, p.s.health + 15); }); msg = '“Vitality flows from the grave.” All pets +15 health.'; }
      else if (r < 0.8) { const pool = Object.keys(HP.ITEMS).filter((k) => HP.ITEMS[k].cat === 'food'); const k = pool[Math.floor(Math.random() * pool.length)]; HP.game.addItem(k, 3); msg = `“The pantry provides.” Gained 3× ${HP.ITEMS[k].name}.`; }
      else { msg = '“Something is coming.” Nothing else happens. Yet.'; HP.world.spawnFigure(); }
      HP.ui.openModal('🔮 The Crystal Ball', `<div class="letter"><h3>The mists swirl…</h3>${HP.esc(msg)}</div>`);
      HP.game.save(); HP.ui.refresh();
    },
    petShow(p) {
      const S = this.S();
      if (S.showDay === S.day) return HP.ui.toast('🏆 The Midnight Pet Show is over for tonight.', 'bad');
      if (!p || p.ghost) return HP.ui.toast('Select a living pet to enter.', 'bad');
      S.showDay = S.day;
      const v = HP.Pet.variety(p);
      const score = Math.round(p.lvl * 4 + p.s.bond * 0.6 + HP.Pet.overall(p) * 0.5 + v.diff * 5 + (p.acc ? 8 : 0) + Math.random() * 25);
      const names = ['Countess Vex’s Hellhound', 'The Undertaker’s Raven', 'Mrs. Ravenscroft’s Six-Eyed Cat', 'A Thing in a Jar', 'The Twins’ Bone Rat', 'Old Morrow’s Lantern Toad'];
      const rivals = [0, 1, 2].map((i) => ({ n: names[(S.day + i * 2) % names.length], s: Math.round(40 + S.day * 2 + Math.random() * 45) }));
      const all = rivals.concat([{ n: p.name, s: score, me: true }]).sort((a, b) => b.s - a.s);
      const place = all.findIndex((x) => x.me) + 1;
      const prize = [0, 80 + S.day * 10, 40, 15, 0][place];
      if (prize) HP.game.earn(prize);
      if (place === 1) { this.meta.stats.showWins++; this.award('show'); }
      this.addXP(p, 20); this.journal(p, `Placed #${place} at the Midnight Pet Show.`);
      const e = HP.game.ents.get(p.id); if (e) e.do('happy', 3);
      HP.ui.openModal('🏆 The Midnight Pet Show', `<div class="letter"><h3>Results</h3>${all.map((x, i) => `<div>${['🥇', '🥈', '🥉', '4.'][i]} ${HP.esc(x.n)} — <b>${x.s}</b> pts${x.me ? ' ⬅' : ''}</div>`).join('')}<div class="goal">${place === 1 ? 'Best in Show!' : 'You placed #' + place + '.'} ${prize ? 'Prize: ' + HP.money(prize) : ''}</div><div style="font-size:12px;margin-top:8px">Scored on level, bond, care, difficulty and costume.</div></div>`);
      HP.game.save(); HP.ui.refresh();
    },
    callPet(p) {
      const e = HP.game.ents.get(p.id); if (!e || p.sleeping || p.ghost) return;
      if (['fish', 'bat'].includes(e.plan)) return HP.ui.toast(`${p.name} ignores you.`);
      e.ai.mode = 'walk'; e.ai.target = new THREE.Vector3(0, 0, 4); e.ai.run = true; e.ai.t = 0;
      HP.ui.toast(`📣 You call ${p.name}.`); HP.audio && HP.audio.whistle();
    },
    waterAll() { let n = 0; this.S().pets.forEach((p) => { if (!p.ghost && p.sp !== 'fish') { p.s.water = Math.min(100, p.s.water + 60); n++; } }); HP.ui.toast(`💧 Refilled water for ${n} pets.`, 'good'); HP.game.save(); HP.ui.refresh(); },

    /* ---------- achievements / bestiary ---------- */
    award(id) {
      if (this.meta.ach[id]) return;
      const a = HP.ACHIEVEMENTS.find((x) => x[0] === id); if (!a) return;
      this.meta.ach[id] = Date.now(); this.saveMeta();
      HP.ui.toast(`🏅 Achievement unlocked: ${a[1]} ${a[2]}`, 'good'); HP.audio && HP.audio.levelUp();
    },
    checkAch() {
      const S = this.S(), st = this.meta.stats; if (!S) return;
      const P = S.pets, sp = new Set(P.map((p) => p.sp));
      const c = (id, ok) => ok && this.award(id);
      c('first', st.adopted >= 1); c('five', P.length >= 5); c('ten', P.length >= 10); c('sp5', sp.size >= 5); c('sp10', sp.size >= 10);
      c('fed50', st.fed >= 50); c('cook1', st.cooked >= 1); c('cook25', st.cooked >= 25); c('pet100', st.pet >= 100); c('cure', st.cured >= 1); c('revive', st.revived >= 1);
      c('bond100', P.some((p) => p.s.bond >= 100)); c('lvl10', P.some((p) => p.lvl >= 10)); c('lvl20', P.some((p) => p.lvl >= 20));
      c('story1', Object.keys(this.meta.badges).length >= 1); c('story5', Object.keys(this.meta.badges).length >= 5);
      c('vet10', S.vet.treated >= 10); c('vet50', S.vet.treated >= 50); c('rep90', S.vet.rep >= 90); c('rich', st.earned >= 5000); c('bitten', st.bitten >= 10);
      c('venom', P.some((p) => HP.Pet.variety(p).venom)); c('dig10', st.dig >= 10); c('best100', Object.keys(this.meta.best).length >= 100);
    },

    /* ---------- per-frame + per-hour ---------- */
    _acc: 0, _achT: 0, _fearT: 0,
    tick(dt, hours) {
      const S = this.S(); if (!S || S.mode === 'vet') return;
      this._acc += hours;
      if (this._acc >= 1) { this._acc -= 1; this.hourly(); }
      this._achT -= dt; if (this._achT < 0) { this._achT = 2; this.checkAch(); this.alerts(); }
      this._fearT -= dt; if (this._fearT < 0) { this._fearT = 0.5; this.fear(); }
      S.pets.forEach((p) => { if (p.herbsT > 0) p.herbsT -= hours; });
      if (S.bowlFood > 0) S.bowlFood = Math.max(0, S.bowlFood - dt * 0.02);
    },
    hourly() {
      const S = this.S();
      const ctx = HP.game.ctx();
      S.pets.forEach((p) => {
        if (p.ghost) return;
        const m = this.mods(p), e = HP.game.ents.get(p.id);
        if (S.inv.autowater && p.sp !== 'fish' && p.s.water < 60) p.s.water = 100;
        if (S.inv.autofeeder && p.s.food < 30 && !p.sleeping) {
          const v = HP.Pet.variety(p);
          const k = Object.keys(S.inv).find((key) => HP.ITEMS[key] && HP.ITEMS[key].cat === 'food' && HP.dietOk(v.diet, HP.ITEMS[key]));
          if (k) { const r = HP.Pet.feed(p, k); if (r.ok) { HP.game.useItem(k); HP.ui.toast(`⚙️ Auto-feeder fed ${p.name}.`); if (e) e.do('eat', 2.5); } }
        }
        if (p.sleeping || p.s.mood < 60) return;
        if (DIGGERS.includes(p.sp) && Math.random() < 0.05 * m.luck) {
          this.meta.stats.dig++;
          if (Math.random() < 0.6) { const c = 10 + Math.floor(Math.random() * 50); HP.game.earn(c, `— ${p.name} dug up buried coins`); }
          else { const pool = Object.keys(HP.ITEMS).filter((k) => ['ingredient', 'food'].includes(HP.ITEMS[k].cat)); const k = pool[Math.floor(Math.random() * pool.length)]; HP.game.addItem(k, 1); HP.ui.toast(`⛏️ ${p.name} dug up ${HP.ITEMS[k].icon} ${HP.ITEMS[k].name}!`, 'good'); }
          if (e) e.do('eat', 2); this.emote(p, '⛏️'); this.journal(p, 'Dug up treasure.');
        }
        if ((GIFTERS.includes(p.sp) || HP.Pet.variety(p).sub === 'corvid') && p.s.bond >= 60 && Math.random() < 0.035 * m.luck) {
          const gifts = [['a shiny button', 5], ['a silver ring', 40], ['a tiny skull', 15], ['an old coin', 25], ['a dead moth (with love)', 1]];
          const g = gifts[Math.floor(Math.random() * gifts.length)];
          HP.game.earn(g[1], `— ${p.name} brought you ${g[0]}`); this.emote(p, '🎁'); this.journal(p, `Brought you ${g[0]}.`);
        }
      });
    },
    alerts() {
      const S = this.S();
      S.pets.forEach((p) => {
        if (p.ghost) return; this.decorate(p);
        ['food', 'water', 'clean', 'health', 'energy'].forEach((k) => {
          if (p.sp === 'fish' && k === 'water') return;
          if (p.s[k] < 15 && !p._alert[k]) { p._alert[k] = 1; HP.ui.toast(`⚠️ ${p.name}: ${k === 'clean' ? HP.Pet.cleanLabel(p.sp) : HP.Pet.LABELS[k]} is critical!`, 'bad'); HP.audio && HP.audio.alert(); this.emote(p, '⚠️'); }
          if (p.s[k] > 30) p._alert[k] = 0;
        });
      });
    },
    fear() {
      const ents = [...HP.game.ents.values()];
      ents.forEach((a) => {
        if (!PREY.includes(a.pet.sp) || a.pet.sleeping || a.pet.ghost || a.plan !== 'quad') return;
        ents.forEach((b) => {
          if (a === b || !PRED.includes(b.pet.sp) || b.pet.sleeping || b.pet.ghost) return;
          const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, d = Math.hypot(dx, dz);
          if (d < 2.2 && a.ai.mode !== 'flee') {
            a.ai.mode = 'walk'; a.ai.run = true; a.ai.t = 0;
            const Y = HP.world.YARD;
            a.ai.target = new THREE.Vector3(HP.clamp(a.pos.x + dx / (d || 1) * 4, Y.x0, Y.x1), 0, HP.clamp(a.pos.z + dz / (d || 1) * 4, Y.z0, Y.z1));
            a.pet.s.mood = Math.max(0, a.pet.s.mood - 1);
            if (Math.random() < 0.15) this.emote(a.pet, '😱');
          }
        });
      });
    },
    pitch(p) { const v = HP.Pet.variety(p); return HP.clamp(1.6 - Math.log10(v.sizeM * 10 + 1) * 0.6, 0.55, 1.8); },

    /* ---------- selection ring ---------- */
    ring: null,
    frame(dt, t) {
      const e = HP.game.sel && HP.game.ents.get(HP.game.sel);
      if (!this.ring) {
        const c = HP.tex.canvas(128, 128), x = c.getContext('2d');
        x.strokeStyle = '#ff2a3a'; x.lineWidth = 4; x.shadowColor = '#ff2a3a'; x.shadowBlur = 8;
        x.beginPath(); x.arc(64, 64, 56, 0, 7); x.stroke(); x.beginPath(); x.arc(64, 64, 44, 0, 7); x.stroke();
        for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 4 / 5, b = -Math.PI / 2 + (i + 1) * Math.PI * 4 / 5; x.beginPath(); x.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); x.lineTo(64 + Math.cos(b) * 44, 64 + Math.sin(b) * 44); x.stroke(); }
        this.ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        this.ring.rotation.x = -Math.PI / 2; HP.gfx.scene.add(this.ring);
      }
      const show = !!(e && e.obj && HP.game.running && !HP.vet.active && e.plan !== 'fish' && !(e.plan === 'bat' && e.anim.w.fly > 0.5) && !(e.plan === 'bird' && e.ai.mode !== 'idle' && e.ai.mode !== 'walk' && e.ai.mode !== 'sit' && e.ai.mode !== 'lie'));
      this.ring.visible = show;
      if (show) { const s = Math.max(0.25, e.length * 1.4); this.ring.scale.set(s, s, s); this.ring.position.set(e.obj.position.x, HP.world.groundAt(e.obj.position.x, e.obj.position.z) + 0.02, e.obj.position.z); this.ring.rotation.z = t * 0.4; this.ring.material.opacity = 0.6 + 0.3 * Math.sin(t * 3); }
    }
  };

  /* ---------- event wiring ---------- */
  X.loadMeta();
  const st = () => X.meta.stats;
  HP.events.on('adopted', ({ pet }) => { X.decorate(pet); st().adopted++; X.meta.best[pet.vid] = 1; const v = HP.Pet.variety(pet); if (v.diff >= 5) X.award('skull5'); X.journal(pet, `Adopted at Hollow Manor (${X.ageStage(pet)}).`); X.saveMeta(); X.checkAch(); });
  HP.events.on('fed', ({ pet, homemade }) => { st().fed++; X.addXP(pet, homemade ? 12 : 6); if (homemade) X.journal(pet, 'Ate a home-made meal.'); X.emote(pet, homemade ? '🍲' : '🍖'); HP.game.S && (HP.game.S.bowlFood = 1); });
  HP.events.on('pet', ({ pet }) => { st().pet++; X.addXP(pet, 3); X.emote(pet, '🖤'); });
  HP.events.on('played', ({ pet }) => { st().played++; X.addXP(pet, 5); X.emote(pet, '✨'); });
  HP.events.on('groomed', ({ pet }) => { X.addXP(pet, 4); X.emote(pet, '🫧'); });
  HP.events.on('cooked', () => { st().cooked++; X.saveMeta(); });
  HP.events.on('cured', ({ pet }) => { st().cured++; X.addXP(pet, 15); X.journal(pet, 'Was cured of an illness.'); X.emote(pet, '💚'); });
  HP.events.on('revived', (p) => { st().revived++; X.journal(p, 'Returned from the Veil.'); });
  HP.events.on('ghost', (p) => { st().ghosts++; X.journal(p, 'Died… and came back as a ghost.'); });
  HP.events.on('ill', ({ pet, cond }) => { X.journal(pet, `Fell ill: ${cond.name}.`); X.emote(pet, '🤢'); });
  HP.events.on('bite', ({ pet }) => { st().bitten++; X.journal(pet, 'Bit you.'); X.emote(pet, '💢'); if (navigator.vibrate) try { navigator.vibrate([60, 40, 120]); } catch (e) { /* */ } });
  HP.events.on('day', () => X.onDay());
  setInterval(() => X.saveMeta(), 10000);
})(window.HP);
