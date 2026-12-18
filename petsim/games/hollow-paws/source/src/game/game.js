/* Hollow Paws — game state, time, saves, money, inventory, scares */
(function (HP) {
  const SEC_PER_HOUR = 12;
  const G = HP.game = {
    S: null, ents: new Map(), sel: null, running: false, saveT: 0, scareT: 30, paused: false,
    key(mode) { return 'hp_save_' + mode; },
    hasSave(mode) { return !!HP.store.get(this.key(mode), null); },
    newState(mode) {
      const start = { sandbox: 5000, story: 400, vet: 150 }[mode];
      return {
        v: 1, mode, money: start, day: 1, hour: 21, pets: [], inv: { kibble: 4, pate: 2, seedmix: 2, crickets: 3, hay: 2, flakes: 3, frozenmice: 2, fruitcup: 2, bloodmeal: 1, hamstermix: 2 },
        sandbox: { infinite: false, freeze: false, timeScale: 1, weather: 'fog', blood: false, blacklight: false },
        story: null, vet: { shift: 0, rep: 50, treated: 0, failed: 0, earned: 0 },
        scare: (this.S && this.S.scare) || HP.store.get('hp_scare', 'mild'), lastBlood: 0
      };
    },
    start(mode, fresh) {
      this.clear();
      const saved = !fresh && HP.store.get(this.key(mode), null);
      this.S = saved || this.newState(mode);
      this.S.scare = this.S.scare || 'mild';
      HP.X.onStart(this.S);
      this.running = true;
      HP.world.setWeather(this.S.sandbox.weather || 'fog');
      HP.world.setBloodMoon(!!this.S.sandbox.blood || this.isBloodNight(), true);
      HP.world.blacklight = !!this.S.sandbox.blacklight;
      this.S.pets.forEach((p) => this.spawnEntity(p));
      if (this.S.pets.length) this.select(this.S.pets[0].id); else HP.gfx.focus(new THREE.Vector3(0, 0.6, 2), 15);
      HP.ui.enterGame();
      if (mode === 'vet') HP.vet.enterMode();
      if (mode === 'story' && this.S.story && !this.S.story.done) HP.story.resume();
      if (mode === 'story' && !this.S.story) HP.ui.openStorySelect();
      this.save();
    },
    clear() {
      this.ents.forEach((e) => e.dispose()); this.ents.clear(); this.sel = null;
      if (HP.vet) HP.vet.leave(true);
      this.running = false;
    },
    exitToMenu() { this.save(); this.clear(); this.S = null; HP.world.setBloodMoon(false, true); HP.ui.showMenu(); },
    save() { if (this.S) { this.S.savedAt = Date.now(); HP.store.set(this.key(this.S.mode), this.S); this.lastSave = Date.now(); HP.ui.savedFlash && HP.ui.savedFlash(); } },
    rebuildEntities() { this.ents.forEach((e) => e.rebuild()); if (HP.vet && HP.vet.ent) HP.vet.ent.rebuild(); },
    spawnEntity(p) {
      const e = new HP.PetEntity(p);
      this.ents.set(p.id, e);
      return e;
    },
    maxPets() { return HP.gfx.q.maxPets || 10; },
    adopt(sp, vid, opts) {
      opts = opts || {};
      const v = HP.DATA.variety(sp, vid);
      if (this.S.pets.length >= this.maxPets()) { HP.ui.toast(`Your yard is full (${this.maxPets()} pets max at this graphics level).`, 'bad'); return null; }
      if (!opts.free && !this.spend(v.price)) return null;
      const p = HP.Pet.create(sp, v.id, opts);
      this.S.pets.push(p);
      this.spawnEntity(p);
      this.select(p.id);
      HP.events.emit('adopted', { pet: p });
      HP.audio && HP.audio.voice(HP.SPECIES[sp].voice, HP.X.pitch(p));
      this.save();
      return p;
    },
    release(id) {
      const i = this.S.pets.findIndex((p) => p.id === id);
      if (i < 0) return;
      const p = this.S.pets[i];
      this.S.pets.splice(i, 1);
      const e = this.ents.get(id); if (e) e.dispose(); this.ents.delete(id);
      if (this.sel === id) this.sel = null;
      HP.ui.toast(`${p.name} slipped back into the fog. A small stone marks the spot.`);
      this.S.graves = this.S.graves || []; this.S.graves.push(p.name); if (this.S.graves.length > 12) this.S.graves.shift(); HP.world.buildMemorial(this.S.graves);
      if (this.S.pets.length) this.select(this.S.pets[0].id);
      this.save(); HP.ui.refresh();
    },
    pet(id) { return this.S && this.S.pets.find((p) => p.id === id); },
    selected() { return this.sel ? this.pet(this.sel) : null; },
    select(id) {
      this.sel = id;
      const e = this.ents.get(id);
      if (e) HP.gfx.focus(e.focusPoint(), e.focusDist());
      HP.ui.refresh();
    },
    // money
    canSpend(n) { return this.S.sandbox.infinite && this.S.mode === 'sandbox' ? true : this.S.money >= n; },
    spend(n) {
      if (this.S.mode === 'sandbox' && this.S.sandbox.infinite) return true;
      if (this.S.money < n) { HP.ui.toast(`Not enough money (${HP.money(n)} needed).`, 'bad'); HP.audio && HP.audio.bad(); return false; }
      this.S.money -= n; HP.ui.refreshTop(); return true;
    },
    earn(n, why) { this.S.money += n; HP.X.meta.stats.earned += n; HP.audio && HP.audio.coin(); if (why) HP.ui.toast(`+${HP.money(n)} ${why}`, 'good'); HP.ui.refreshTop(); },
    // inventory
    count(k) { return this.S.inv[k] || 0; },
    addItem(k, n) { this.S.inv[k] = (this.S.inv[k] || 0) + (n || 1); },
    useItem(k) { if (!this.S.inv[k]) return false; const it = HP.ITEMS[k]; if (it && it.reuse) return true; this.S.inv[k]--; if (this.S.inv[k] <= 0) delete this.S.inv[k]; return true; },
    buy(k, n) {
      n = n || 1;
      const it = HP.ITEMS[k];
      if (!this.spend(HP.X.price(k) * n)) return false;
      if (it.cat === 'habitat' || (it.reuse && this.count(k))) this.S.inv[k] = 1; else this.addItem(k, n);
      HP.audio && HP.audio.coin();
      HP.events.emit('bought', { key: k, n });
      if (['toy', 'habitat'].includes(it.cat)) HP.world.buildProps(this.S.inv);
      this.save();
      return true;
    },
    isBloodNight() { return this.S && this.S.day % 7 === 0; },
    ctx() { const S = this.S; return { freeze: S.mode === 'sandbox' && S.sandbox.freeze, bed: !!S.inv.coffinbed, fog: !!S.inv.fogmachine, heat: !!S.inv.heatlamp, bloodMoon: HP.world.bloodMoon }; },

    /* ---------------- pet actions (UI → sim → entity) ---------------- */
    action(kind, arg) {
      const p = this.selected(); if (!p) return;
      const e = this.ents.get(p.id);
      let r;
      if (kind === 'feed') { if (!this.count(arg)) { HP.ui.toast('You have none of that.', 'bad'); return; } r = HP.Pet.feed(p, arg); if (r.ok) this.useItem(arg); }
      else if (kind === 'water') r = HP.Pet.water(p);
      else if (kind === 'pet') r = HP.Pet.pet(p);
      else if (kind === 'play') { if (arg && !this.count(arg)) return; r = HP.Pet.play(p, arg); }
      else if (kind === 'groom') { if (arg && !this.count(arg)) return; r = HP.Pet.groom(p, arg); if (r.ok && arg) this.useItem(arg); }
      else if (kind === 'sleep') r = HP.Pet.sleep(p);
      else if (kind === 'med') { if (!this.count(arg)) return; r = HP.Pet.medicate(p, arg); if (r.ok) this.useItem(arg); if (r.ok && HP.ITEMS[arg].revive && e) e.rebuild(); }
      else if (kind === 'trick') { HP.X.trick(p, arg); return; }
      else if (kind === 'walk') { HP.X.walk(p); return; }
      else if (kind === 'call') { HP.X.callPet(p); return; }
      else if (kind === 'acc') { p.acc = arg === p.acc ? null : arg; if (e) e.rebuild(); HP.ui.toast(arg ? `${p.name} wears the ${(HP.ITEMS['acc_' + arg] || {}).name || arg}.` : 'Accessory removed.'); this.save(); HP.ui.refresh(); return; }
      if (!r) return;
      HP.ui.toast(r.msg, r.ok ? (r.bite ? 'bad' : r.good ? 'good' : '') : 'bad');
      if (r.ok && e) {
        if (r.anim) e.do(r.anim, r.anim === 'eat' ? 3 : r.anim === 'play' ? 3.5 : 2.2);
        if (r.anim === 'happy' && HP.audio) HP.audio.voice(p.sp === 'cat' ? 'purr' : HP.SPECIES[p.sp].voice, HP.X.pitch(p));
        if (r.anim === 'aggro' && HP.audio) HP.audio.voice(['snake', 'possum', 'tarantula', 'cat'].includes(p.sp) ? 'hiss' : 'growl');
        e.anim.vocal = 1;
      }
      if (r.bite && r.cost >= 60 && this.count('antivenom')) { this.useItem('antivenom'); r.cost = 0; HP.ui.toast('💉 Antivenom used. You will live.', 'good'); }
      if (r.bite && e) { e.lunge = 0.35; }
      if (r.bite) { HP.ui.scare(this.S.scare === 'full' ? 1 : 0.5); if (r.cost < 1) { /* antivenom */ } else if (r.cost < 60 && this.count('bandage')) { this.useItem('bandage'); HP.ui.toast('🩹 You patched yourself up with a bandage.'); } else if (this.S.mode !== 'sandbox' || !this.S.sandbox.infinite) { this.S.money = Math.max(0, this.S.money - r.cost); HP.ui.toast(`Medical bill: -${HP.money(r.cost)}`, 'bad'); } }
      this.save();
      HP.ui.refresh();
    },

    /* ---------------- loop ---------------- */
    update(dt, t) {
      if (!this.running || !this.S) return;
      const S = this.S;
      const ts = (S.mode === 'sandbox' ? S.sandbox.timeScale : 1) * (S.speed || 1);
      if (!this.paused && S.mode !== 'vet') {
        const h = (dt * ts) / SEC_PER_HOUR;
        const prevHour = S.hour;
        S.hour += h;
        if (S.hour >= 24) { S.hour -= 24; S.day++; this.newDay(); }
        const ctx = this.ctx();
        S.pets.forEach((p) => HP.Pet.tick(p, h, ctx));
        HP.X.tick(dt, h);
        if (Math.floor(prevHour) !== Math.floor(S.hour)) { HP.ui.refresh(); if (Math.floor(S.hour) === 3) this.scareEvent(true); }
        this.scareT -= dt * ts;
        if (this.scareT < 0) { this.scareT = 45 + Math.random() * 90; this.scareEvent(false); }
      }
      this.ents.forEach((e) => e.update(dt, t));
      // follow selected
      const e = this.sel && this.ents.get(this.sel);
      if (e && !HP.vet.active && !HP.ui.freeCam) HP.gfx.cam.dTarget.copy(e.focusPoint());
      if (HP.story) HP.story.tick(dt);
      this.saveT -= dt; if (this.saveT < 0) { this.saveT = 15; this.save(); }
    },
    newDay() {
      const S = this.S;
      HP.ui.toast(`🌒 Night ${S.day} begins.`);
      if (S.mode === 'sandbox') S.money += S.sandbox.infinite ? 0 : 40;
      const blood = this.isBloodNight() || (S.mode === 'sandbox' && S.sandbox.blood) || (HP.story && HP.story.wantsBlood());
      if (blood !== HP.world.bloodMoon) { HP.world.setBloodMoon(blood); if (blood) HP.ui.toast('🩸 THE BLOOD MOON RISES. Pets are restless tonight.', 'bad'); }
      HP.events.emit('day', S.day);
    },
    scareEvent(threeAm) {
      const lvl = this.S.scare;
      if (lvl === 'off' || HP.vet.active) return;
      const r = Math.random();
      if (r < 0.3 || threeAm) { HP.world.spawnFigure && HP.world.spawnFigure(); if (threeAm) HP.ui.toast('🕒 3:00 AM. Something is standing at the fence.', 'bad'); }
      else if (r < 0.55) HP.world.lightning();
      else if (r < 0.8 && this.S.pets.length) {
        const p = this.S.pets[Math.floor(Math.random() * this.S.pets.length)], e = this.ents.get(p.id);
        if (e && !p.sleeping && !p.ghost) { e.do('aggro', 2.5); HP.audio && HP.audio.voice(HP.SPECIES[p.sp].voice); HP.ui.toast(`${p.name} is staring at something behind you.`); }
      } else { HP.audio && HP.audio.chime(); }
      if (lvl === 'full' && Math.random() < 0.35) HP.ui.scare(0.8);
      if (this.S.event === 'spirits') this.earn(15, '— hazard pay (Restless Spirits)');
    }
  };

  // shadow figure (lives here to keep world.js focused on static scenery)
  HP.world.spawnFigure = function () {
    const g = new THREE.Group();
    const m = new THREE.MeshBasicMaterial({ color: 0x020203, transparent: true, opacity: 0 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.45, 2.2, 10), m); body.position.y = 1.1; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), m); head.position.y = 2.45; g.add(head);
    const eyes = [];
    [-0.08, 0.08].forEach((x) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0xff1010, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); s.scale.setScalar(0.18); s.position.set(x, 2.48, 0.2); g.add(s); eyes.push(s); });
    const Y = HP.world.YARD, side = Math.floor(Math.random() * 3);
    if (side === 0) g.position.set(-12 + Math.random() * 24, 0, Y.z1 + 3.5);
    else g.position.set(side === 1 ? Y.x0 - 4 : Y.x1 + 4, 0, -4 + Math.random() * 14);
    g.lookAt(HP.gfx.camera.position.x, 0, HP.gfx.camera.position.z);
    HP.gfx.scene.add(g);
    let t = 0;
    const tick = () => {
      t += 0.016;
      const a = t < 0.6 ? t / 0.6 : t > 3.2 ? Math.max(0, 1 - (t - 3.2) / 0.5) : 1;
      m.opacity = a * 0.92; eyes.forEach((e) => { e.material.opacity = a; });
      if (t < 3.8) requestAnimationFrame(tick); else { HP.gfx.scene.remove(g); HP.disposeObj(g); }
    };
    tick();
    HP.audio && HP.audio.creak();
  };
})(window.HP);
