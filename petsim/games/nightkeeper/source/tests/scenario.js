async () => {
  const log = []; const step = (s) => log.push(s);
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const tick = (g, n, dt) => { for (let i = 0; i < n; i++) { g.update(dt || 0.05); g.render(); } };
  try {
    step('menu visible: ' + !document.getElementById('menu').classList.contains('hidden'));
    NK.Settings.data.preset = 'ultra'; NK.Settings.data.custom = {};
    // gallery / picker for every species
    for (const sp of Object.keys(NK.Breeds.SPECIES)) { NK.UI.open('picker', { mode: 'gallery', species: sp }); }
    step('gallery ok');
    NK.UI.close();
    // recipes from menu
    NK.UI.open('recipes', {}); NK.UI.close();
    NK.UI.open('settings'); NK.UI.close(); NK.UI.open('help'); NK.UI.close();
    // build every breed model once (timing)
    let t0 = performance.now(); const gfx = NK.Settings.gfx();
    NK.Breeds.ALL.forEach(b => NK.Models.build(b, gfx));
    step('built all ' + NK.Breeds.ALL.length + ' models (ultra) in ' + Math.round(performance.now() - t0) + 'ms');
    NK.Tex.clear();
    // ---------- STORY for each species
    for (const sp of Object.keys(NK.Stories)) {
      const b = NK.Breeds.forSpecies(sp)[0];
      const st = NK.Game.newState('story', { species: sp, breedId: b.id, name: 'Testy' });
      NK.Game.start(st); const g = NK.Game;
      NK.UI.close(); // intro message → starts step
      tick(g, 40);
      let guard = 0;
      while (!g.state.story.done && guard++ < 20) {
        const s = g.storyStep(); const pet = g.storyPet();
        await sleep(30);
        switch (s.type) {
          case 'feed': g.give(pet.meta.diet[0], 2); g.feed(pet, pet.meta.diet[0]); if (g.storyStep() === s) { pet.data.needs.hunger = 10; g.feed(pet, pet.meta.diet[0]); } break;
          case 'water': g.water(pet); break;
          case 'pet': pet.data.bond = 50; pet._cuddleT = 0; g.cuddle(pet); break;
          case 'play': pet.data.needs.energy = 80; g.play(pet); break;
          case 'clean': g.give('litter', 1); g.clean(pet, 'litter'); break;
          case 'cook': { const r = NK.Recipes.forSpecies(sp)[0]; Object.entries(r.ing).forEach(([id, n]) => g.give(id, n)); g.cook(r); break; }
          case 'buy': g.buy('treat_generic', 1); break;
          case 'find': tick(g, 2); if (!g.storyItems.length) { step('no item spawned for ' + sp); } else { g.storyItems[0].inter.action(g); NK.UI.close(); } break;
          case 'fuse': await sleep(2700); tick(g, 3); step(sp + ' power after blackout: ' + g.power); g.resetPower(); break;
          case 'lights': g.world.setLight(s.room, true); g.onLights(s.room); break;
          case 'heal': { const cure = { wound: 'med_firstaid', infection: 'med_antibiotic', tummy: 'med_probiotic', parasites: 'med_antiparasitic' }[s.cond]; g.give(cure, 1); g.medicate(pet, cure); break; }
          case 'survive': { g.player.pos.set(pet.pos.x + 0.5, 0, pet.pos.z); for (let i = 0; i < 200 && g.storyStep() === s; i++) { g.player.pos.set(pet.pos.x + 0.5, 0, pet.pos.z); tick(g, 1, 0.5); } break; }
        }
        await sleep(1300); tick(g, 5);
        while (NK.UI.anyOpen() && NK.UI.open_ !== 'message') NK.UI.close();
      }
      step(`story ${sp}: done=${g.state.story.done} step=${g.state.story.step} pets=${g.pets.length} msgOpen=${NK.UI.open_}`);
      NK.UI.close(true);
      // exercise panels in game
      NK.UI.open('pet', g.pets[0]); NK.UI.open('store'); NK.UI._storeTab = 'food'; NK.UI.refresh(); NK.UI._storeTab = 'vet'; NK.UI.refresh(); NK.UI._storeTab = 'adopt'; NK.UI.refresh();
      NK.UI.open('inventory'); NK.UI.open('recipes', { atStove: true }); NK.UI.open('feedbowl'); NK.UI.open('pause'); NK.UI.close(true);
      NK.UI.exitToMenu();
    }
    // ---------- SANDBOX with one of each species + 10 random
    const picks = Object.keys(NK.Breeds.SPECIES).map(sp => ({ breedId: NK.U.pick(NK.Breeds.forSpecies(sp)).id, name: sp }));
    NK.Main.startSandbox(picks, { decay: 'fast', horror: true, infinite: false });
    await sleep(300);
    const g = NK.Game; step('sandbox pets ' + g.pets.length + ' maxPets ' + g.gfx.maxPets);
    g.fillBowl('food_cat'); g.refillWater();
    t0 = performance.now(); tick(g, 3000, 0.05); step('3000 sandbox frames in ' + Math.round(performance.now() - t0) + 'ms; clock ' + Math.round(g.state.clock) + ' day ' + g.state.day + ' pets ' + g.pets.length);
    NK.UI.close(true);
    ['flicker', 'footsteps', 'knock', 'whisper', 'figure', 'petStare', 'tv', 'breath', 'creak', 'clock', 'slam', 'blackout'].forEach(e => g.horror.trigger(e));
    tick(g, 200, 0.05);
    g.pets.forEach(p => { g.feed(p, p.meta.diet[0]); g.water(p); g.cuddle(p); g.play(p); g.clean(p, 'groom_kit'); });
    g.adopt('dog_beagle', 'Rex'); g.adopt('fish_betta_siamese_fighting_fish_', 'Fin');
    g.callVet(); g.trySleep(); g.useItem('batteries'); g.callPets();
    g.interact();
    // pet positions sanity
    const bad = g.pets.filter(p => !isFinite(p.pos.x) || !isFinite(p.pos.z)).map(p => p.name); step('non-finite pets: ' + bad.join(','));
    const rooms = g.pets.map(p => p.name + ':' + g.world.roomAt(p.pos.x, p.pos.z)); step('rooms ' + rooms.join(' '));
    step('needs sample ' + JSON.stringify(g.pets[0].data.needs));
    // settings rebuild
    NK.Settings.data.preset = 'potato'; g.rebuild(); tick(NK.Game, 30); step('rebuilt potato pets ' + NK.Game.pets.length);
    NK.Settings.data.preset = 'super'; NK.Game.rebuild(); tick(NK.Game, 30); step('rebuilt super pets ' + NK.Game.pets.length);
    NK.Game.save(); NK.UI.exitToMenu();
    NK.Main.load('sandbox'); await sleep(300); step('reloaded sandbox pets ' + NK.Game.pets.length); tick(NK.Game, 50); NK.UI.exitToMenu();
    // ---------- VET
    NK.Settings.data.preset = 'high';
    NK.Vet.start(); await sleep(2700);
    for (let i = 0; i < 9; i++) {
      const v = NK.Vet; if (!v.patient) { await sleep(2600); }
      if (!v.patient) { step('no patient at ' + i); break; }
      NK.UI.open('vet', v); ['exam', 'temp', 'xray'].forEach(t => v.runTest(t)); NK.UI.refresh();
      tick(v, 20);
      v.submit(v.patient.cond.id, v.patient.cond.tx); NK.UI.close(); await sleep(2600);
    }
    step('vet shift n ' + NK.Vet.shift.n + ' earned ' + NK.Vet.shift.earned + ' msg ' + NK.UI.open_);
    NK.UI.close(true); NK.UI.exitToMenu();
    step('renders ' + window.__renders);
  } catch (e) { step('EXCEPTION ' + e.message + ' ' + e.stack); }
  return log;
}
