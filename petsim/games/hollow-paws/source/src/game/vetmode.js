/* Hollow Paws — Vet: diagnose and treat scary patients (Vet Mode shifts + clinic visits for your own pets) */
(function (HP) {
  const VT = HP.vet = {
    active: false, c: null, ent: null, ownPet: null, queue: 0, shiftLog: null, xrayT: 0, emfT: 0,
    enterMode() {
      this.startShift();
    },
    startShift() {
      const S = HP.game.S;
      S.vet.shift++;
      this.queue = 4 + Math.min(6, Math.floor(S.vet.shift / 2));
      this.shiftLog = { treated: 0, failed: 0, earned: 0 };
      HP.ui.toast(`🩺 Shift ${S.vet.shift} begins. ${this.queue} patients tonight.`);
      this.next();
    },
    randomCase() {
      const types = HP.SPECIES_ORDER;
      const sp = types[Math.floor(Math.random() * types.length)];
      const vs = HP.DATA.varieties(sp);
      const v = vs[Math.floor(Math.random() * vs.length)];
      const rep = HP.game.S.vet.rep;
      const conds = HP.conditionsFor(sp);
      const healthy = Math.random() < (rep > 60 ? 0.06 : 0.1);
      const pool = conds.filter((c) => rep >= 55 ? true : c.sev === 1 || Math.random() < 0.5);
      const cond = healthy ? null : (pool.length ? pool : conds)[Math.floor(Math.random() * (pool.length ? pool : conds).length)];
      const pet = HP.Pet.create(sp, v.id, {});
      if (cond) pet.ill = { id: cond.id, sev: cond.sev, t: 0 };
      return pet;
    },
    next() {
      if (this.queue <= 0) { this.endShift(); return; }
      this.queue--;
      this.open(this.randomCase(), false);
      if (this.c && Math.random() < 0.12 + HP.game.S.vet.rep / 400) { this.c.emergency = true; this.c.fee *= 2; this.c.complaint = '⚡ EMERGENCY! ' + this.c.complaint; HP.ui.toast('⚡ Emergency patient — double fee, but hurry!', 'bad'); HP.audio && HP.audio.alert(); HP.ui.vetPanel(); }
    },
    log(c, ok) { const S = HP.game.S; S.vet.log = S.vet.log || []; S.vet.log.unshift({ n: c.pet.name, sp: c.pet.sp, v: c.v.name, cond: c.cond ? c.cond.name : 'Healthy', ok, night: S.vet.shift }); if (S.vet.log.length > 20) S.vet.log.length = 20; },
    hint() {
      const c = this.c; if (!c) return;
      const S = HP.game.S;
      if (!this.ownPet) S.vet.rep = Math.max(0, S.vet.rep - 3);
      const keys = c.cond ? Object.keys(c.cond.res).filter((k) => !c.tests[k]) : [];
      const pick = keys[0];
      HP.ui.toast(pick ? `💡 Hint: try the ${HP.TESTS[pick].icon} ${HP.TESTS[pick].name}.` : c.cond ? '💡 Hint: you already have every clue you need.' : '💡 Hint: nothing seems wrong with this one…', '');
      HP.ui.vetPanel();
    },
    buyUpgrade(k) { const S = HP.game.S, U = HP.VET_UPGRADES[k]; S.vet.up = S.vet.up || {}; if (S.vet.up[k]) return; if (!HP.game.spend(U.price)) return; S.vet.up[k] = 1; HP.ui.toast(`${U.icon} ${U.name} installed.`, 'good'); HP.game.save(); },
    tier() { const r = HP.game.S.vet.rep; let t = HP.REP_TIERS[0][1]; HP.REP_TIERS.forEach(([min, n]) => { if (r >= min) t = n; }); return t; },
    visit(pet) { // own pet from sandbox/story
      this.open(pet, true);
    },
    open(pet, own) {
      this.leave(true);
      this.active = true; this.ownPet = own ? pet : null;
      const cond = HP.Pet.illness(pet);
      const v = HP.Pet.variety(pet);
      this.c = {
        pet, cond, v, owner: own ? 'You' : HP.OWNERS[Math.floor(Math.random() * HP.OWNERS.length)],
        complaint: cond ? cond.sym : ['Just a check-up. It keeps staring at the ceiling.', 'It seems fine, but the owner insists something is wrong.', 'Annual exam. Bring garlic.'][Math.floor(Math.random() * 3)],
        tests: {}, cost: 0, patience: 100, fee: Math.round((45 + (cond ? cond.sev * 35 : 15) + v.diff * 8) * (0.7 + HP.game.S.vet.rep / 100))
      };
      if (own) { const e = HP.game.ents.get(pet.id); if (e) e.obj.visible = false; }
      this.ent = new HP.PetEntity(pet, { clinic: true });
      this.ent.update(0.016, 0);
      HP.gfx.focus(this.ent.focusPoint(), Math.max(1.6, this.ent.focusDist() * 1.1));
      HP.gfx.cam.pitch = 0.35;
      HP.ui.vetPanel();
      HP.audio && HP.audio.voice(HP.SPECIES[pet.sp].voice);
    },
    runTest(id) {
      const c = this.c; if (!c || c.tests[id]) return;
      const T = HP.TESTS[id], up = (HP.game.S.vet.up || {});
      let cost = T.cost, time = T.time;
      if (id === 'xray' && up.xray) cost = Math.round(cost / 2);
      if (id === 'emf' && up.lantern) cost = 0;
      if ((id === 'blood' || id === 'fecal') && up.assistant) time = Math.round(time / 2);
      if (this.ownPet && !HP.game.spend(cost)) return;
      c.cost += cost; c.patience -= time;
      let res = c.cond && c.cond.res[id] ? c.cond.res[id] : T.normal;
      c.abn = c.abn || {}; if (c.cond && c.cond.res[id]) c.abn[id] = 1;
      if (c.pet.sp === 'fish' && id === 'temp') res = c.cond && c.cond.res.temp ? c.cond.res.temp : 'Water temperature and chemistry normal.';
      c.tests[id] = res;
      if (id === 'xray') { this.xrayT = 3.5; HP.builder.setXray(this.ent.obj, true); }
      if (id === 'emf') { this.emfT = 3; HP.gfx.cam.shake = c.cond && c.cond.id === 'possession' ? 1 : 0.2; if (c.cond && c.cond.id === 'possession') { HP.audio && HP.audio.scare(); HP.ui.scare(0.6); this.ent.do('aggro', 3); } }
      if (id === 'steth') HP.audio && HP.audio.heartbeat();
      if (id === 'exam' || id === 'oral' || id === 'otoscope') this.ent.do(Math.random() < this.c.v.aggr ? 'aggro' : 'happy', 1.6);
      HP.ui.vetPanel();
      if (c.patience <= 0 && !this.ownPet) this.finish(false, 'The owner lost patience and left with the patient.');
    },
    submit(diag, treat) {
      const c = this.c; if (!c) return;
      const correctD = c.cond ? diag === c.cond.id : diag === 'healthy';
      const correctT = c.cond ? treat === c.cond.treat : treat === 'rest';
      const tcost = (HP.TREATMENTS[treat] || {}).cost || 0;
      if (this.ownPet) {
        if (!HP.game.spend(tcost)) return;
        if (correctD && correctT) {
          if (c.cond) { c.pet.ill = null; c.pet.s.health = Math.min(100, c.pet.s.health + 25); HP.events.emit('cured', { pet: c.pet }); }
          this.finish(true, c.cond ? `Treatment worked! ${c.pet.name} is cured of ${c.cond.name}.` : `${c.pet.name} is perfectly healthy (for a creature of the night).`);
        } else this.finish(false, `That didn't help. ${c.cond ? 'The ' + c.cond.name + ' persists.' : ''} Try other tests next time.`);
        return;
      }
      const S = HP.game.S;
      if (correctD && correctT) {
        const bonus = Math.round(c.patience * 0.4);
        const pay = Math.round(Math.max(10, c.fee + bonus - Math.round(c.cost * 0.5)) * HP.X2.vetBonus(c));
        S.vet.seen = S.vet.seen || {}; if (c.cond) S.vet.seen[c.cond.id] = 1;
        this.log(c, true);
        S.vet.rep = Math.min(100, S.vet.rep + (c.emergency ? 6 : 4)); S.vet.treated++; this.shiftLog.treated++; this.shiftLog.earned += pay; S.vet.earned += pay;
        HP.game.earn(pay, 'fee');
        this.finish(true, `Correct! ${c.cond ? c.cond.name + ' treated with ' + HP.TREATMENTS[treat].name : 'Healthy — sent home'}. Paid ${HP.money(pay)}${bonus ? ' (incl. speed bonus)' : ''}.`);
      } else {
        this.log(c, false); HP.X2.resetStreak();
        S.vet.rep = Math.max(0, S.vet.rep - 8); S.vet.failed++; this.shiftLog.failed++;
        const truth = c.cond ? `${c.cond.name} → ${HP.TREATMENTS[c.cond.treat].name}` : 'Healthy → send home';
        this.finish(false, `Wrong call. It was: ${truth}. Reputation fell.`);
      }
    },
    finish(ok, msg) {
      HP.ui.toast(msg, ok ? 'good' : 'bad');
      if (!ok) HP.audio && HP.audio.bad();
      const own = this.ownPet;
      this.leave(false);
      HP.game.save();
      if (own) { HP.ui.closeVet(); HP.ui.refresh(); return; }
      setTimeout(() => this.next(), 600);
    },
    endShift() {
      this.leave(true);
      if (this.shiftLog.earned > HP.X.meta.bestShift) { HP.X.meta.bestShift = this.shiftLog.earned; this.shiftLog.record = true; HP.X.saveMeta(); }
      HP.ui.shiftSummary(this.shiftLog);
    },
    leave(silent) {
      if (this.ent) { this.ent.dispose(); this.ent = null; }
      if (this.ownPet) { const e = HP.game.ents.get(this.ownPet.id); if (e && e.obj) e.obj.visible = true; }
      this.active = false; this.c = null; this.ownPet = null;
      if (!silent && HP.game.S && HP.game.S.mode !== 'vet') { const p = HP.game.selected(); if (p) HP.game.select(p.id); else HP.gfx.focus(new THREE.Vector3(0, 0.6, 2), 15); }
    },
    update(dt, t) {
      if (!this.active || !this.ent) return;
      this.ent.update(dt, t);
      if (this.xrayT > 0) { this.xrayT -= dt; if (this.xrayT <= 0 && this.ent) HP.builder.setXray(this.ent.obj, false); }
      if (this.emfT > 0) { this.emfT -= dt; const ws = HP.world; if (ws.clinicSpot) ws.clinicSpot.color.set(this.emfT > 0 && Math.sin(t * 30) > 0 ? 0xff2020 : 0xfff0d8); }
      if (this.c && !this.ownPet) { this.c.patience -= dt * 0.5 * (this.c.emergency ? 2 : 1) * ((HP.game.S.vet.up || {}).waiting ? 0.6 : 1); if (this.c.patience <= 0) this.finish(false, 'The owner lost patience and left.'); else HP.ui.vetPatience(this.c.patience); }
    }
  };
})(window.HP);
