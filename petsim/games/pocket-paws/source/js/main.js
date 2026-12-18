// Boot + main loop.
(function () {
  const PS = window.PS;
  const U = PS.util;

  PS.applyPreset = function (id) {
    PS.setGfx(id); U.store.set('pocketpaws_gfx', id);
    PS.world.applyGfx();
    PS.ui.toast(`Graphics: ${PS.GFX_PRESETS[id].label}`);
  };

  PS.bus.on('world:rebuilt', () => {
    if (!PS.game) return;
    PS.game.pets.forEach(p => { p.rebuild(PS.world.scene); if (PS.vetMode && PS.vetMode.own) { p.model.root.visible = false; if (p.tag) p.tag.style.visibility = 'hidden'; } });
    if (PS.game.selectedId) PS.game.select(PS.game.selectedId);
  });

  PS.startMode = function (mode, fresh) {
    if (PS.shell && PS.shell.hideSplash) PS.shell.hideSplash();
    PS.shell && PS.shell.closeSheet();
    if (PS.activity && PS.activity.cur) PS.activity.end(false);
    if (PS.walkMode && PS.walkMode.on) PS.walkMode.stop(true);
    PS.paused = false;
    if (PS.vetMode.patient) PS.vetMode.clearPatient();
    if (PS.vetMode.own) PS.vetMode.closeOwn();
    if (PS.vetMode.lobbyStop) PS.vetMode.lobbyStop();
    if (fresh) PS.game.wipe(mode);
    PS.ui.hideMenu(); PS.ui.closeModal(true);
    document.getElementById('vetpanel').style.display = 'none';
    PS.game.start(mode, fresh); document.title = `Pocket Paws Island — ${({ story: 'Story', sandbox: 'Sandbox', vet: 'Vet' })[mode]}`;
    PS.ui.showHUD(true); PS.ui.renderTop(); PS.ui.renderRoster(); PS.ui.renderPetPanel(); PS.ui.renderStory();
    document.body.classList.toggle('in-vet', mode === 'vet');
    if (mode === 'vet') { PS.vetMode.startCareer(); if (fresh) PS.ui.dialog('Dr. Sol 🦎', ['Welcome to the Island Vet Clinic, Doctor!', 'Patients wait with their owners in the waiting room — tap Take back to bring one to the exam room. Pick a tool and follow the glowing circles on the patient to examine, then diagnose, treat and send them home to pay at the desk. Fewer exams and no mistakes = higher score. Every 5 patients, the clinic levels up and harder cases arrive.']); }
    if (mode === 'story') PS.storyMode.onStart();
    if (mode === 'sandbox' && fresh) PS.ui.dialog('Mayor Maple 🍁', ['Welcome to Sandbox Island! Bells are unlimited here. 🔔∞', 'Tap ＋ Adopt to pick from 14 kinds of animals — including 100 cat breeds and 100 dog breeds. The 🧪 button opens sandbox tools.', 'Drag to look around, scroll to zoom, tap a pet to select it, tap the ground to walk there. Have fun!'], () => PS.ui.store('pets'));
  };

  function boot() {
    PS.setGfx(U.store.get('pocketpaws_gfx', null) || PS.guessPreset());
    PS.world.dayCycle = U.store.get('pocketpaws_day', true);
    PS.world.init(document.getElementById('app'));
    PS.ui.init();
    PS.shell.init();
    PS.ui.menu();
    PS.shell.splash();

    const clock = new THREE.Clock(); let t = 0, frames = 0, fpsT = 0, last = 0, slow = 0, lastDrop = 0;
    const fpsEl = document.getElementById('fps');
    function loop(now) {
      requestAnimationFrame(loop);
      const minDt = 1000 / (PS.gfx.maxFps || 60);
      if (now - last < minDt - 1) return; last = now;
      const dt = Math.min(clock.getDelta(), 0.1); t += dt;
      const paused = !!PS.paused;
      if (!paused) PS.game.tick(dt);
      const sel = PS.game.selectedId;
      const inIsland = PS.world.mode === 'island';
      PS.game.pets.forEach(p => { if (inIsland) { if (!paused) p.update(dt, t); p.updateTag(p.d.id === sel); } });
      if (!paused && PS.activity) PS.activity.update(dt, t);
      document.body.classList.toggle('in-island', inIsland && !!PS.game.state && PS.game.state.mode !== 'vet');
      if (!paused) PS.vetMode.update(dt, t);
      PS.world.update(paused ? 0 : dt, t);
      PS.world.render();
      PS.preview.update(dt, t);
      frames++; fpsT += dt;
      if (fpsT > 0.5) {
        const fps = Math.round(frames / fpsT), info = PS.world.renderer.info && PS.world.renderer.info.render;
        fpsEl.textContent = `${fps} FPS · ${PS.GFX_PRESETS[PS.gfx.id].label}${info ? ` · ${info.calls} draws · ${Math.round(info.triangles / 1000)}k tris` : ''}`;
        // adaptive quality: if we stay well below the target for ~6 s, step the preset down once (never below Low, at most every 20 s)
        const target = Math.min(PS.gfx.maxFps || 60, 60);
        if (PS.ui.adaptive && !document.hidden && fps < Math.min(24, target * 0.6)) slow += fpsT; else slow = Math.max(0, slow - fpsT);
        const i = PS.GFX_ORDER.indexOf(PS.gfx.id);
        if (slow > 6 && i > 1 && now - lastDrop > 20000) { slow = 0; lastDrop = now; PS.applyPreset(PS.GFX_ORDER[i - 1]); PS.ui.toast('Running slowly — lowered graphics quality. (Settings → turn off auto-lower)', 'warn'); }
        frames = 0; fpsT = 0;
      }
    }
    requestAnimationFrame(loop);
    window.addEventListener('beforeunload', () => PS.game.save());
    document.addEventListener('visibilitychange', () => { if (document.hidden) PS.game.save(); });
  }

  if (typeof THREE === 'undefined') {
    document.getElementById('splashstate').textContent = '⚠️ Could not load the 3D engine (three.js). Check your internet connection and reload.';
  } else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
