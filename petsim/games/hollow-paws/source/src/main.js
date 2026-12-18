/* Hollow Paws — boot + main loop */
(function (HP) {
  HP.boot = function () {
    const load = document.getElementById('loading');
    try {
      HP.gfx.init(document.getElementById('app'));
      HP.world.build();
      HP.ui.init();
      HP.ui.showMenu();
      HP.gfx.focus(new THREE.Vector3(0, 0.8, 2), 16);
      // preview creatures wandering behind the menu
      HP.menuPets = [];
      const demo = [['cat', 'cat_12'], ['dog', 'dog_84'], ['wolf', 'wolf_0'], ['raccoon', 'raccoon_0'], ['bird', 'bird_0']];
      demo.forEach(([sp, id]) => { const p = HP.Pet.create(sp, id, {}); p.s.mood = 80; HP.menuPets.push(new HP.PetEntity(p)); });
      HP.events.on('gfx', () => HP.menuPets.forEach((e) => e.rebuild()));
      if (load) load.remove();
    } catch (e) {
      console.error(e);
      if (load) load.innerHTML = 'Something went wrong while summoning the manor.<small>' + HP.esc(e.message) + '</small>';
      return;
    }
    let last = performance.now();
    const loop = (now) => {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const t = now / 1000;
      try {
        const inGame = HP.game.running;
        HP.menuPets.forEach((e) => { if (e.obj) e.obj.visible = !inGame; if (!inGame) e.update(dt, t); });
        if (!inGame) HP.gfx.cam.yaw += dt * 0.05;
        HP.game.update(dt, t);
        HP.vet.update(dt, t);
        HP.X.frame(dt, t);
        HP.gfx.autoQuality(dt);
        HP.world.update(dt, t);
        HP.gfx.updateCamera(dt);
        HP.ui.update(dt);
        HP.gfx.render();
      } catch (e) { console.error(e); }
    };
    requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => { if (document.hidden && HP.game.S) HP.game.save(); last = performance.now(); });
    window.addEventListener('beforeunload', () => HP.game.S && HP.game.save());
  };

  // three.js loader with fallbacks (local lib → cdnjs → jsdelivr → unpkg)
  HP.loadThree = function (done) {
    if (window.THREE) return done();
    const urls = (window.HP_THREE_URLS || []).concat([
      '../vendor/three.min.js',
      '../vendor/three.min.js',
      '../vendor/three.min.js'
    ]);
    let i = 0;
    const next = () => {
      if (window.THREE) return done();
      if (i >= urls.length) { const l = document.getElementById('loading'); if (l) l.innerHTML = 'Could not load the 3D engine (three.js).<small>You need an internet connection the first time, or put three.min.js (r128) in the lib/ folder. See README.</small>'; return; }
      const s = document.createElement('script'); s.src = urls[i++]; s.onload = next; s.onerror = next; document.head.appendChild(s);
    };
    next();
  };
  window.addEventListener('DOMContentLoaded', () => HP.loadThree(HP.boot));
})(window.HP);
