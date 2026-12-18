/* PetVerse 3D — boot + main loop */
(function () {
  const G = PS.Game, W = PS.World, UI = PS.UI;
  function qualityFrom(settings) {
    if (settings.preset === 'custom' && settings.custom) return Object.assign({ preset: 'custom' }, PS.PRESETS.high, settings.custom);
    return Object.assign({ preset: settings.preset }, PS.PRESETS[settings.preset] || PS.PRESETS.medium);
  }
  PS.main = {
    start(fn) { PS.Interact && PS.Interact.cancel(); W.controls.autoRotate = 0; fn(); },
    toMenu() { PS.Interact && PS.Interact.cancel(); showcase(); UI.showMenu(); },
    setPreset(id) {
      G.settings.preset = id; G.saveSettings();
      PS.Q = qualityFrom(G.settings); W.setQuality(PS.Q); W.rebuildWeather && W.rebuildWeather(); G.rebuildModels();
    },
    applyCustom() {
      G.settings.preset = 'custom'; G.settings.custom = { pr: PS.Q.pr, shells: PS.Q.shells, seg: PS.Q.seg, grass: PS.Q.grass, shadows: PS.Q.shadows, aa: PS.Q.aa };
      G.saveSettings(); PS.Q = qualityFrom(G.settings); W.setQuality(PS.Q); G.rebuildModels();
    }
  };
  function showcase() {
    G.clearPets();
    G.s = { mode: 'menu', coins: 0, minutes: 17.4 * 60, speed: 1, inventory: {}, owned: {}, pets: [], story: null, vet: { rep: 3, cases: 0, correct: 0, earned: 0 }, stats: {}, lastDay: 1 };
    W.setScene('yard');
    const picks = [['dog', 'Golden Retriever', [-.9, -1.2]], ['cat', 'Bengal', [.6, -.6]], ['dog', 'Siberian Husky', [1.8, .6]], ['cat', 'Persian', [-1.6, .4]], ['raccoon', 'Common Raccoon', [.2, 1.2]],
      ['deer', 'White-tailed Fawn', [3.2, 2.5]], ['bird', 'Scarlet Macaw', null], ['fish', 'Clownfish', null], ['fish', 'Betta (Royal Blue)', null], ['squirrel', 'Red Squirrel', [-2.4, 2.2]], ['fish', 'Koi (Kohaku)', null]];
    for (const [sp, nm, pos] of picks) {
      const b = PS.data.BREEDS[sp].find(x => x.name === nm) || PS.data.BREEDS[sp][0];
      const p = G.addPet(sp, b.id, { silent: true, ageDays: 30 });
      if (pos) p.pos.set(pos[0], 0, pos[1]);
    }
    W.controls.follow = null; W.controls.setTarget(new THREE.Vector3(0, .5, 0), 6.5, .5, .25); W.controls.autoRotate = .05;
  }

  function boot() { UI.splash && UI.splash(); requestAnimationFrame(() => setTimeout(realBoot, 60)); }
  function realBoot() {
    const ld = document.getElementById('loading');
    if (typeof THREE === 'undefined') { ld.innerHTML = '<div class="paw">🐾</div><b>Could not load the 3D engine (three.js).</b><div class="dim">PetVerse loads three.js from a CDN — check your internet connection and reload.</div>'; return; }
    try {
      PS.Q = qualityFrom(G.settings);
      W.init(document.getElementById('viewport'), PS.Q);
      W.buildExtras();
      UI.init();
      PS.Interact.init();
      document.getElementById('fps').classList.toggle('hidden', !G.settings.fps);
      showcase(); UI.showMenu();
    } catch (e) { ld.innerHTML = '<div class="paw">😿</div><b>Something went wrong starting PetVerse.</b><pre class="dim" style="white-space:pre-wrap;max-width:700px">' + (e && e.stack || e) + '</pre>'; console.error(e); return; }
    if (UI.splashDone) UI.splashDone(); else ld.classList.add('hidden');
    let last = performance.now(), acc = 0, accClock = 0, accSave = 0, frames = 0, fpsT = 0;
    let dynT = 0, dynFrames = 0;
    function loop(now) {
      requestAnimationFrame(loop);
      const cap = G.settings.fpsCap; if (cap && now - last < 1000 / cap - 1) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (G.settings.dynRes) { dynT += dt; dynFrames++; if (dynT > 2) { const fps = dynFrames / dynT; const pr = W.renderer.getPixelRatio(); if (fps < 42 && pr > .5) W.renderer.setPixelRatio(Math.max(.5, pr - .15)); else if (fps > 57 && pr < PS.Q.pr) W.renderer.setPixelRatio(Math.min(PS.Q.pr, pr + .1)); dynT = 0; dynFrames = 0; } }
      try {
        G.tick(dt);
        if (G.s.mode !== 'vet') for (const p of G.pets) p.update(dt, G);
        else if (G.vet.pet) G.vet.pet.update(dt, G);
        PS.Interact.update(dt);
        W.render(dt);
        UI.previewRender(dt);
        UI.tickLabels();
        acc += dt; accClock += dt; accSave += dt;
        if (acc > .25) { acc = 0; UI.tickPanel(); }
        if (accClock > .5) { accClock = 0; UI.refreshClock(); UI.refreshStory(); }
        if (accSave > 20) { accSave = 0; G.save(); }
      } catch (e) { console.error(e); }
      frames++; fpsT += dt;
      if (fpsT > .5) { const el = document.getElementById('fps'); const info = W.renderer.info.render; el.textContent = `${Math.round(frames / fpsT)} fps · ${info.calls} draws · ${(info.triangles / 1000).toFixed(0)}k tris · ${PS.Q.preset}`; frames = 0; fpsT = 0; }
    }
    requestAnimationFrame(loop);
    window.addEventListener('beforeunload', () => G.save());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
