// Story mode: per-species chapters with goals tracked from pet-care actions.
(function () {
  const PS = window.PS;
  const S = PS.storyMode = {};
  const COUNT_TYPES = ['feed', 'water', 'play', 'pet', 'clean', 'sleep', 'train', 'cook', 'buy'];
  const ANY_PET = ['cook', 'buy'];

  const st = () => PS.game.state && PS.game.state.story;
  S.active = () => PS.game.state && PS.game.state.mode === 'story' && st().species;
  S.pet = () => st() && PS.game.pet(st().petId);
  S.chapter = () => { const s = st(); return s && s.species ? PS.STORIES[s.species].chapters[s.chapter] : null; };

  S.onStart = function () {
    if (!st().species) S.pickSpecies();
    else { PS.ui.renderStory(); }
  };

  S.pickSpecies = function () {
    const done = st().done || [];
    PS.ui.modal('Choose your story', `
      <p class="muted">Every animal has its own tale. Your starter is free!</p>
      ${PS.ui.speciesGroups(id => {
        const sp = PS.SPECIES[id], story = PS.STORIES[id];
        return `<button class="card species" data-sp="${id}">${PS.NEW_SPECIES.includes(id) ? '<span class="ribbon newr">NEW</span>' : ''}<div class="big">${sp.icon}</div><b>${sp.name}</b><small>${PS.util.esc(story.title)}</small>
          <span class="diff">${PS.util.stars(sp.difficulty)}</span>${done.includes(id) ? '<span class="badge">✔ Done</span>' : ''}</button>`;
      })}`, (root) => {
      root.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { PS.ui.closeModal(); S.pickVariant(b.dataset.sp); });
    }, { wide: true, noClose: !PS.game.pets.length });
  };

  S.pickVariant = function (spId) {
    PS.ui.adoptPicker(spId, { free: true, title: `Your ${PS.SPECIES[spId].name.toLowerCase()} for "${PS.STORIES[spId].title}"`, onPick: (v, name) => S.begin(spId, v, name) });
  };

  S.begin = function (spId, v, name) {
    const G = PS.game;
    const p = G.addPet(PS.newPetData(spId, v, name)); G.select(p.d.id);
    Object.assign(st(), { species: spId, petId: p.d.id, chapter: 0, counters: {} });
    G.save(); S.showIntro();
  };

  S.showIntro = function () {
    const s = st(), story = PS.STORIES[s.species], ch = S.chapter();
    PS.ui.dialog(story.narrator, [`📖 ${story.title} — Chapter ${s.chapter + 1}: ${ch.title}`, ch.intro], () => PS.ui.renderStory());
  };

  S.progress = function (goal) {
    const s = st(), p = S.pet();
    if (goal.type === 'bond') return Math.min(goal.n, Math.floor(p ? p.d.bond : 0));
    if (goal.type === 'happy') return Math.min(goal.n, p ? p.mood : 0);
    return Math.min(goal.n, s.counters[goal.type] || 0);
  };

  let completing = false;
  S.check = function () {
    if (!S.active() || completing) return;
    const ch = S.chapter(); if (!ch) return;
    if (!S.pet()) { // story pet was rehomed: restart chapter choice
      st().species = null; PS.ui.renderStory(); S.pickSpecies(); return;
    }
    if (ch.goals.every(g => S.progress(g) >= g.n)) {
      completing = true;
      const s = st(), story = PS.STORIES[s.species];
      PS.game.earn(ch.reward, 'Chapter complete!');
      // chapter gift: a toy the animal can use (or treats), plus a homemade meal
      const toys = PS.ITEM_LIST.filter(it => it.cat === 'toy' && PS.canUse(s.species, it) && !PS.game.count(it.id));
      const gift = toys.length ? toys[0] : PS.ITEM_LIST.find(it => it.cat === 'food' && PS.canEat(s.species, it));
      if (gift) { PS.game.give(gift.id, gift.cat === 'toy' ? 1 : 3); setTimeout(() => PS.ui.toast(`🎁 Gift from ${story.narrator}: ${gift.icon} ${gift.name}!`), 1200); }
      const meal = PS.RECIPES.find(r => r.species.includes(s.species)); if (meal) PS.game.give('meal_' + meal.id, 2);
      PS.audio && PS.audio.sfx('level');
      const p = S.pet(); if (p) { PS.world.burst(p.model.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), '⭐', 14); p.doHappy(4); }
      PS.ui.dialog(story.narrator, [`🎉 Chapter ${s.chapter + 1} complete!`, ch.outro], () => {
        completing = false;
        s.chapter++; s.counters = {};
        if (s.chapter >= story.chapters.length) {
          s.done = Array.from(new Set((s.done || []).concat(s.species)));
          const wasWild = !!PS.SPECIES[s.species].wild, wildMsg = PS.SPECIES[s.species].wildMsg;
          const sp = s.species; s.species = null; s.petId = null; PS.game.save(); PS.ui.renderStory();
          PS.ui.dialog('Mayor Maple 🍁', [wasWild ? (wildMsg ? `Your ${PS.SPECIES[sp].name.toLowerCase()} friend ${wildMsg}. 🌿` : `Your ${PS.SPECIES[sp].name.toLowerCase()} friend has been released back to the wild — but its spot on your island stays open for visits. 🌿`) : `What a story! Your ${PS.SPECIES[sp].name.toLowerCase()} will always be part of the island.`,
            `Stories finished: ${s.done.length} / ${PS.SPECIES_ORDER.length}. Ready for the next tale?`], () => S.pickSpecies());
        } else { PS.game.save(); S.showIntro(); }
      });
    }
    PS.ui.renderStory();
  };

  PS.bus.on('action', e => {
    if (!S.active()) return;
    if (!COUNT_TYPES.includes(e.type)) return;
    if (!ANY_PET.includes(e.type) && (!e.pet || e.pet.d.id !== st().petId)) return;
    st().counters[e.type] = (st().counters[e.type] || 0) + 1;
    S.check();
  });
  let t = 0;
  PS.bus.on('tick', () => { if (++t % 4 === 0) S.check(); });
})();
