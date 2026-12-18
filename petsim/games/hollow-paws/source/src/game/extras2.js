/* Hollow Paws v1.2 systems: species quirks, troops, grooming pacts, tool use, dawn chorus, owl gifts, skunk spray, mimicry,
   daily quests, Manor level, login rewards, game rules (hardcore/gentle), pause + speed, notification log, vet extras */
(function (HP) {
  const X = HP.X, PRIM = HP.PRIMATES;
  const today = () => new Date().toISOString().slice(0, 10);
  const X2 = HP.X2 = {
    log: [],
    S() { return HP.game.S; },
    awake(p) { return !p.sleeping && !p.ghost; },
    prims(S) { return S.pets.filter((p) => PRIM.includes(p.sp) && X2.awake(p)); },

    /* ---------- modifiers: quirks, rules, habitat items ---------- */
    applyMods(p, m) {
      const S = this.S(); if (!S) return m;
      const Q = HP.QUIRKS[p.sp];
      const inv = S.inv || {};
      if (Q) for (const k of ['food', 'water', 'mood', 'energy', 'clean', 'ill', 'bond', 'aggr', 'play', 'luck']) if (typeof Q[k] === 'number') m[k] *= Q[k];
      const h = S.hour;
      if (Q && Q.night && (h >= 20 || h < 5)) m.mood *= Q.night;
      if (inv.hibernest && ['bear', 'hedgehog', 'skunk'].includes(p.sp)) m.energy *= 0.8;
      if (inv.heatrock) { const t = HP.SPECIES[p.sp].tags; if (t.includes('reptile') || t.includes('arachnid') || p.sp === 'lemur' || p.sp === 'sqmonkey') m.ill *= 0.7; }
      if (p.star) m.bond *= 1.05;
      const rules = S.rules || 'normal';
      if (rules === 'hard') { m.food *= 1.35; m.water *= 1.35; m.mood *= 1.3; m.clean *= 1.3; m.ill *= 1.4; m.aggr *= 1.3; }
      else if (rules === 'gentle') { m.food *= 0.7; m.water *= 0.7; m.mood *= 0.7; m.clean *= 0.7; m.ill *= 0.6; m.aggr *= 0.6; }
      return m;
    },

    /* ---------- hourly behaviours ---------- */
    hourly() {
      const S = this.S(); if (!S || S.mode === 'vet') return;
      const inv = S.inv || {}, h = Math.floor(S.hour);
      const awakePr = this.prims(S);
      // troop bonus
      const bySp = {}; awakePr.forEach((p) => { (bySp[p.sp] = bySp[p.sp] || []).push(p); });
      Object.values(bySp).forEach((g) => { if (g.length >= 2) g.forEach((p) => { p.s.mood = Math.min(100, p.s.mood + 1.5 * (inv.troopcharm ? 2 : 1)); }); });
      // mutual grooming pact
      for (let i = 0; i < awakePr.length; i++) for (let j = i + 1; j < awakePr.length; j++) {
        const a = awakePr[i], b = awakePr[j];
        if (a.s.bond > 50 && b.s.bond > 50 && Math.random() < 0.3) {
          a.s.clean = Math.min(100, a.s.clean + 4); b.s.clean = Math.min(100, b.s.clean + 4);
          const ea = HP.game.ents.get(a.id); if (ea) X.emote(a, '🤝');
        }
      }
      // sun lamp
      if (inv.sunlamp) awakePr.forEach((p) => { p.s.mood = Math.min(100, p.s.mood + 3); });
      S.pets.forEach((p) => {
        if (!this.awake(p) || p.s.mood < 40) return;
        const v = HP.Pet.variety(p), m = X.mods(p);
        // tool use
        if (['chimp', 'ape', 'monkey'].includes(p.sp) && Math.random() < 0.05 * m.luck) {
          const c = 12 + Math.floor(Math.random() * 40);
          HP.game.earn(c, `— ${p.name} fished up treasure with a stick`); X.emote(p, '🪄'); X.journal(p, 'Used a tool to find treasure.');
        }
        // dawn chorus
        if (h === 5 && /Gibbon|Siamang/.test(v.name) && S.chorusDay !== S.day) {
          S.chorusDay = S.day; HP.game.earn(25, `— ${p.name} sang the dawn chorus`); HP.audio && HP.audio.voice('hoot', 1.5); X.emote(p, '🎶'); X.award('gibbon');
          S.pets.forEach((o) => { if (o !== p && !o.ghost) o.s.mood = Math.min(100, o.s.mood + 4); });
        }
        // owl night gifts
        if (p.sp === 'owl' && (h >= 22 || h < 5) && p.s.bond >= 30 && Math.random() < 0.12 * (inv.owlbell ? 2 : 1) * m.luck) {
          const gifts = [['a field mouse', 12], ['a silver coin', 30], ['a tiny skull', 15], ['a gold ring', 45]];
          const g = gifts[Math.floor(Math.random() * gifts.length)];
          HP.game.earn(g[1], `— ${p.name} dropped ${g[0]} at your feet`); HP.audio && HP.audio.voice('hoot', 1); X.emote(p, '🎁'); X.award('owl');
        }
      });
    },
    skunkSpray() {
      const S = this.S(); if (!S) return;
      S.pets.forEach((p) => {
        if (p.sp !== 'skunk' || !this.awake(p) || Math.random() > 0.5) return;
        const e = HP.game.ents.get(p.id); if (e) e.do('aggro', 2.2);
        HP.audio && HP.audio.voice('hiss'); HP.ui.toast(`🦨 ${p.name} was startled and SPRAYED! Everyone nearby is miserable.`, 'bad');
        S.pets.forEach((o) => { if (o !== p && !o.ghost) { o.s.mood = Math.max(0, o.s.mood - 8); o.s.clean = Math.max(0, o.s.clean - 10); } });
        p.s.clean = Math.max(0, p.s.clean - 15); X.award('skunk');
      });
    },
    mimic(pet) {
      const S = this.S(); if (!S) return;
      const mk = this.prims(S).find((p) => p !== pet && Math.random() < 0.3);
      if (!mk || PRIM.includes(pet.sp)) return;
      mk.s.mood = Math.min(100, mk.s.mood + 5); X.emote(mk, '🪞'); const e = HP.game.ents.get(mk.id); if (e) e.do('happy', 1.5);
      X.award('mimic');
    },

    /* ---------- daily quests ---------- */
    newQuests() {
      const S = this.S(); if (!S || S.mode === 'vet') return;
      const r = HP.rng(HP.hash('q' + S.day + (S.mode || ''))), pool = HP.QUESTS.slice(), list = [];
      for (let i = 0; i < 3 && pool.length; i++) { const q = pool.splice(Math.floor(r() * pool.length), 1)[0]; const n = q.min + Math.floor(r() * (q.max - q.min + 1)); list.push({ id: q.id, n, have: 0, done: false }); }
      S.q = { day: S.day, list, bonus: false };
    },
    questText(q) { const d = HP.QUESTS.find((x) => x.id === q.id); return d.t.replace('{n}', q.n); },
    questReward(q) { const d = HP.QUESTS.find((x) => x.id === q.id); return d.r * q.n; },
    progress(ev) {
      const S = this.S(); if (!S || !S.q || S.mode === 'vet') return;
      const m = X.meta; m.qdone = m.qdone || 0;
      S.q.list.forEach((q) => {
        const d = HP.QUESTS.find((x) => x.id === q.id);
        if (q.done || d.ev !== ev) return;
        q.have++;
        if (q.have >= q.n) {
          q.done = true; m.qdone++; const r = this.questReward(q);
          HP.game.earn(r, `— quest complete: ${this.questText(q)}`); this.addManorXP(20); X.saveMeta();
          if (m.qdone >= 10) X.award('quest10'); if (m.qdone >= 50) X.award('quest50');
          if (S.q.list.every((z) => z.done) && !S.q.bonus) { S.q.bonus = true; HP.game.earn(50, '— all daily quests done!'); this.addManorXP(30); HP.audio && HP.audio.levelUp(); }
        }
      });
    },
    manorLevel() { return Math.floor(Math.sqrt((X.meta.mxp || 0) / 30)) + 1; },
    addManorXP(n) {
      const m = X.meta, before = this.manorLevel(); m.mxp = (m.mxp || 0) + n;
      const after = this.manorLevel();
      if (after > before) { HP.ui.toast(`🏚️ Manor level ${after}! Store prices drop by ${Math.min(15, after - 1)}%.`, 'good'); HP.audio && HP.audio.levelUp(); if (after >= 5) X.award('mlv5'); }
    },
    discount() { return Math.min(0.15, (this.manorLevel() - 1) * 0.01); },

    /* ---------- login streak ---------- */
    login() {
      const m = X.meta, d = today(); const L = m.login || { d: '', s: 0 };
      if (L.d === d) return;
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      L.s = L.d === y ? Math.min(7, L.s + 1) : 1; L.d = d; m.login = L; X.saveMeta();
      const c = 20 + L.s * 10;
      setTimeout(() => { if (HP.game.S) { HP.game.earn(c, `— daily visit reward (day ${L.s} streak)`); } }, 1400);
    },

    /* ---------- pause + speed ---------- */
    togglePause() { HP.game.paused = !HP.game.paused; this.pauseChip(); HP.ui.toast(HP.game.paused ? '⏸️ Paused.' : '▶️ Resumed.'); },
    setSpeed(n) { const S = this.S(); if (!S) return; S.speed = n; this.pauseChip(); HP.ui.toast(`⏩ Speed ×${n}`); HP.game.save(); },
    pauseChip() {
      let el = document.getElementById('pausechip');
      if (!el) { el = document.createElement('div'); el.id = 'pausechip'; document.body.appendChild(el); }
      const S = this.S(); const sp = (S && S.speed) || 1;
      el.textContent = HP.game.paused ? '⏸️ PAUSED' : sp > 1 ? `⏩ ×${sp}` : '';
      el.style.display = el.textContent ? 'block' : 'none';
    },

    /* ---------- misc ---------- */
    vetBonus(c) {
      let f = 1; const sp = c.pet.sp;
      if (PRIM.includes(sp) || sp === 'owl' || sp === 'bear') f += 0.25;
      const S = this.S(); S.vet.streak = (S.vet.streak || 0) + 1;
      f += Math.min(0.3, (S.vet.streak - 1) * 0.05);
      return f;
    },
    resetStreak() { const S = this.S(); if (S && S.vet) S.vet.streak = 0; }
  };

  /* ---- wire into existing systems ---- */
  const baseMods = X.mods.bind(X); X.mods = function (p) { return X2.applyMods(p, baseMods(p)); };
  const baseHourly = X.hourly.bind(X); X.hourly = function () { baseHourly(); X2.hourly(); };
  const basePrice = X.price.bind(X); X.price = function (k) { return Math.max(1, Math.round(basePrice(k) * (1 - X2.discount()))); };
  const baseOnStart = X.onStart.bind(X); X.onStart = function (S) { baseOnStart(S); S.speed = S.speed || 1; S.rules = S.rules || 'normal'; HP.game.paused = false; if (!S.q || S.q.day !== S.day) X2.newQuests(); X2.pauseChip(); X2.login(); };
  const baseOnDay = X.onDay.bind(X);
  X.onDay = function () {
    baseOnDay(); const S = X2.S(); X2.newQuests();
    if (S.rules === 'hard' && S.mode !== 'vet') { S.hardNights = (S.hardNights || 0) + 1; if (S.hardNights >= 7) X.award('hard'); }
    if (S.pets.length) { const sick = S.pets.filter((p) => p.ill).length, ok = S.pets.length - sick; HP.ui.toast(`📰 Dawn report: ${S.pets.length} pets · ${ok} well · ${sick} ailing · 💰 ${HP.money(S.money)}`); }
  };
  const baseTrick = X.trick.bind(X); X.trick = function (p, id) { baseTrick(p, id); X2.progress('trick'); };
  const baseWalk = X.walk.bind(X); X.walk = function (p) { const r = baseWalk(p); X2.progress('walk'); return r; };
  const baseAch = X.checkAch.bind(X);
  X.checkAch = function () {
    baseAch(); const S = X.S(); if (!S) return; const P = S.pets, sp = new Set(P.map((p) => p.sp)), pr = P.filter((p) => PRIM.includes(p.sp));
    const c = (id, ok) => ok && X.award(id);
    c('prim3', pr.length >= 3); c('prim5', pr.length >= 5); c('chimp', P.some((p) => p.sp === 'chimp')); c('gorilla', P.some((p) => /Gorilla/.test(HP.Pet.variety(p).name)));
    c('sp15', sp.size >= 15); c('best200', Object.keys(X.meta.best).length >= 200);
    const NEW = ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur', 'fox', 'skunk', 'hedgehog', 'bear', 'owl'];
    const seen = new Set(Object.keys(X.meta.best).map((id) => id.split('_')[0]));
    c('new10', NEW.every((s) => seen.has(s)));
  };
  ['fed', 'pet', 'played', 'groomed', 'cooked', 'cured'].forEach((ev) => HP.events.on(ev, () => X2.progress(ev)));
  HP.events.on('pet', ({ pet }) => X2.mimic(pet));
  const baseScare = HP.game.scareEvent.bind(HP.game); HP.game.scareEvent = function (t) { baseScare(t); X2.skunkSpray(); };
  const baseToast = HP.ui.toast.bind(HP.ui);
  HP.ui.toast = function (msg, kind) { try { X2.log.unshift({ t: Date.now(), msg, kind: kind || '' }); if (X2.log.length > 80) X2.log.pop(); } catch (e) { /* */ } return baseToast(msg, kind); };

  /* ---- vet: ultrasound test + exotic bonus ---- */
  HP.TESTS.ultra = { name: 'Ultrasound', icon: '📶', cost: 40, time: 9, normal: 'Organs look normal. Nothing odd is moving inside.' };
  const U = { colic: 'Gas-distended loops of bowel.', worms: 'Writhing shapes in the gut.', pellet: 'A dense knot lodged in the crop.', poison: 'Irritated stomach lining.', quillmite: 'Normal organs.',
    wobble: 'Slight fluid around the spine.', loris: 'Fluid-filled pocket in the elbow gland.', pcold: 'Swollen lymph nodes in the throat.', bearpaw: 'Soft-tissue damage around the toes.' };
  HP.CONDITIONS.forEach((c) => { if (U[c.id] && !c.res.ultra) c.res.ultra = U[c.id]; });
})(window.HP);
