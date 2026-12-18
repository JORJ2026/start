/* Hollow Paws — Story mode: one tale per animal type, chapter goals tracked from game events */
(function (HP) {
  const ST = HP.story = {
    get st() { return HP.game.S && HP.game.S.story; },
    start(sp, vid) {
      const S = HP.game.S;
      // story pets come free
      S.pets.forEach((p) => { const e = HP.game.ents.get(p.id); if (e) e.dispose(); });
      HP.game.ents.clear(); S.pets = [];
      const pet = HP.game.adopt(sp, vid, { free: true, story: true, bond: 5, name: HP.STORY_NAMES[sp] });
      S.story = { sp, petId: pet.id, ch: 0, prog: {}, startDay: S.day, done: false };
      HP.game.save();
      HP.ui.storyIntro();
    },
    resume() { HP.ui.refresh(); },
    tale() { return this.st && HP.STORIES[this.st.sp]; },
    chapter() { const t = this.tale(); return t && t.chapters[this.st.ch]; },
    pet() { return this.st && HP.game.pet(this.st.petId); },
    beginChapter() {
      const c = this.chapter(), p = this.pet();
      if (!c) return;
      this.st.prog = {}; this.st.startDay = HP.game.S.day;
      if (c.sick && p && !p.ill && !p.ghost) HP.Pet.makeIll(p);
      if (c.bloodMoon) { HP.world.setBloodMoon(true); HP.ui.toast('🩸 The Blood Moon rises for the final chapter.', 'bad'); }
      HP.game.save(); HP.ui.refresh();
    },
    wantsBlood() { const c = this.chapter(); return !!(HP.game.S && HP.game.S.mode === 'story' && c && c.bloodMoon && !this.st.done); },
    onEvent(name, d) {
      if (!this.st || this.st.done || HP.game.S.mode !== 'story') return;
      if (d && d.pet && d.pet.id !== this.st.petId) return;
      const key = name === 'fed' && d && d.homemade ? ['fed', 'homemade'] : [name];
      key.forEach((k) => { this.st.prog[k] = (this.st.prog[k] || 0) + 1; });
      this.check();
    },
    progress() {
      const c = this.chapter(), p = this.pet(); if (!c || !p) return { done: false, text: '' };
      const g = c.g, pr = this.st.prog;
      this.hints = { feed: 'Use 🍖 Feed with food that suits its diet.', homemade: 'Cook in 🍳 Kitchen, then feed the meal.', cook: 'Open 🍳 Kitchen, buy missing ingredients, press Cook.', pet: 'Press ✋ Pet (watch for bites).', play: 'Press 🎾 Play — toys that suit it work best.', groom: 'Press the clean/groom button.', buy: 'Buy anything in 🛒 Store.', cured: 'Press 🩺 Vet, run tests, pick diagnosis + treatment.', bond: 'Pet, play, tricks and home-made meals raise bond.', stat: 'Raise that need with the matching action.', allstats: 'Keep every bar high and cure any illness.', days: 'Keep it alive and let the nights pass.' };
      const map = { feed: 'fed', homemade: 'homemade', cook: 'cooked', pet: 'pet', play: 'played', groom: 'groomed', buy: 'bought', cured: 'cured' };
      if (map[g.type]) { const n = pr[map[g.type]] || 0; return { done: n >= g.n, text: `${n}/${g.n}` }; }
      if (g.type === 'bond') return { done: p.s.bond >= g.min, text: `Bond ${Math.floor(p.s.bond)}/${g.min}` };
      if (g.type === 'stat') return { done: p.s[g.k] >= g.min, text: `${HP.Pet.LABELS[g.k]} ${Math.floor(p.s[g.k])}/${g.min}` };
      if (g.type === 'allstats') { const lo = Math.min(...['food', 'water', 'mood', 'energy', 'clean', 'health'].map((k) => p.s[k])); return { done: lo >= g.min && !p.ill, text: `Lowest need ${Math.floor(lo)}/${g.min}${p.ill ? ' (cure illness)' : ''}` }; }
      if (g.type === 'days') { const n = HP.game.S.day - this.st.startDay; return { done: n >= g.n, text: `${n}/${g.n} nights` }; }
      return { done: false, text: '' };
    },
    goalText(c) {
      const g = c.g;
      return { feed: `Feed ${g.n}×`, homemade: `Feed a home-made meal ${g.n}×`, cook: `Cook ${g.n} meal(s) in the kitchen`, pet: `Pet it ${g.n}×`, play: `Play ${g.n}×`, groom: `Clean / groom ${g.n}×`,
        buy: `Buy ${g.n} item(s) at the store`, cured: 'Cure the illness at the vet (🩺)', bond: `Reach bond ${g.min}`, stat: `${HP.Pet.LABELS[g.k]} ≥ ${g.min}`, allstats: `All needs ≥ ${g.min}`, days: `Survive ${g.n} nights` }[g.type];
    },
    check() {
      const pr = this.progress();
      if (!pr.done) return;
      const c = this.chapter();
      HP.game.earn(c.r, `— Chapter complete: ${c.t}`);
      { const pool = ['treats', 'vitamins', 'medicine', 'herbs', 'bandage']; const k = pool[this.st.ch % pool.length]; HP.game.addItem(k, 1); HP.ui.toast(`🎁 Chapter reward: ${HP.ITEMS[k].icon} ${HP.ITEMS[k].name}`, 'good'); }
      this.st.ch++;
      if (this.st.ch >= this.tale().chapters.length) {
        this.st.done = true;
        HP.X.meta.badges[this.st.sp] = 1; HP.X.saveMeta(); HP.X.checkAch();
        HP.world.setBloodMoon(false);
        HP.game.save();
        HP.ui.storyEnd();
        return;
      }
      HP.game.save();
      HP.ui.storyChapter();
    },
    tick(dt) {
      if (!this.st || this.st.done || !HP.game.S || HP.game.S.mode !== 'story') return;
      this._t = (this._t || 0) - dt;
      if (this._t < 0) { this._t = 1; const c = this.chapter(); if (c && ['bond', 'stat', 'allstats', 'days'].includes(c.g.type)) this.check(); }
      const p = this.pet();
      if (p && p.ghost && !this._ghostWarned) { this._ghostWarned = true; HP.ui.toast(`${p.name} has crossed into the Veil. Buy an Ectoplasm Tonic to continue the tale.`, 'bad'); }
      if (p && !p.ghost) this._ghostWarned = false;
    }
  };
  ['fed', 'cooked', 'pet', 'played', 'groomed', 'bought', 'cured'].forEach((ev) => HP.events.on(ev, (d) => ST.onEvent(ev, d)));
})(window.HP);
