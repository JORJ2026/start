/* KEPT — boot, attract mode, main loop. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const M = (K.main = { menu: true, attract: null });

  M.start = function () {
    K.gfx.init(document.getElementById('app'));
    K.ui.init();
    K.player.init(K.gfx.renderer.domElement);
    K.on('gfx:renderer', r => { K.player.dom = r.domElement; r.domElement.addEventListener('mousedown', e => { if (!K.player.enabled) return; K.audio.init(); if (!K.player.locked && !K.player.lockFailed && !K.player.noLock && r.domElement.requestPointerLock) { try { const p = r.domElement.requestPointerLock(); if (p && p.catch) p.catch(() => { K.player.lockFailed = true; }); } catch (err) { K.player.lockFailed = true; } } K.player.drag = { x: e.clientX, y: e.clientY }; }); });
    const rebuild = () => {
      K.tex.clearSurfaceCache();
      if (K.game.running) {
        const mode = K.game.mode; K.game.save(true);
        const open = K.ui.isOpen();
        K.game.start(mode);
        if (mode === 'vet') K.vet.resume(); if (mode === 'story') K.story.resume();
        K.game.paused = open;
      } else if (M.menu) M.buildAttract();
    };
    K.on('gfx:rebuild', rebuild);
    K.on('gfx:applied', () => { if (!K.game.running && M.menu) M.buildAttract(); });
    M.toMenu();
    document.getElementById('loading').style.display = 'none';
    M.last = performance.now();
    requestAnimationFrame(M.loop);
  };

  M.buildAttract = function () {
    M.clearAttract();
    const W = new K.World('house');
    W.setTime(2 * 60);
    ['living', 'hall', 'kitchen'].forEach(r => { W.lightOn[r] = false; });
    W.lightOn.pet = false; W.lightOn.bedroom = false; W.lightOn.bath = false;
    W.setTV(false); W.tvOn = true;
    const picks = ['cat_maine_coon', 'dog_german_shepherd', 'raccoon_common_raccoon', 'cat_bombay', 'possum_virginia_opossum', 'deer_white_tailed_buck'];
    let animal = null;
    try { animal = new K.Animal(K.data.breedById[picks[Math.floor(Math.random() * picks.length)]]); animal.root.position.set(5, 0, 5.2); animal.root.rotation.y = Math.PI; W.scene.add(animal.root); } catch (e) { console.error(e); }
    M.attract = { W, animal, t: 0 };
    K.player.place(4.6, 1.8, Math.PI, W.scene);
    K.player.enabled = false;
  };
  M.clearAttract = function () { if (!M.attract) return; if (M.attract.animal) M.attract.animal.dispose(); M.attract.W.dispose(); M.attract = null; K.audio.staticOn(false); };
  M.toMenu = function () { M.menu = true; M.buildAttract(); K.ui.showMenu(); };
  M.leaveMenu = function () { M.menu = false; M.clearAttract(); };

  M.loop = function (now) {
    requestAnimationFrame(M.loop);
    const cap = K.gfx.s.fpsCap; if (cap && now - M.last < 1000 / cap - 1) return;
    let dt = (now - M.last) / 1000; M.last = now;
    if (!(dt > 0)) dt = 0.016; dt = Math.min(dt, 0.05);
    const t = now / 1000;
    try {
      if (M.menu && M.attract) {
        const A = M.attract; A.t += dt;
        if (A.t > 25 && !K.ui.isOpen()) { A.t = 0; if (A.animal) A.animal.dispose(); const ids = ['cat_siamese', 'dog_great_dane', 'fish_veiltail_betta', 'bird_common_raven', 'snake_ball_python', 'chinchilla_standard_grey_chinchilla', 'cat_sphynx', 'dog_samoyed', 'squirrel_eurasian_red_squirrel']; try { A.animal = new K.Animal(K.data.breedById[ids[Math.floor(Math.random() * ids.length)]]); A.animal.root.position.set(5, A.animal.P.plan === 'fish' ? 0.5 : 0, 5.2); A.animal.root.rotation.y = Math.PI; A.W.scene.add(A.animal.root); } catch (e) { A.animal = null; } }
        const cam = K.player.camera;
        cam.position.set(4.6 + Math.sin(A.t * 0.07) * 1.2, 1.55 + Math.sin(A.t * 0.4) * 0.02, 1.9 + Math.sin(A.t * 0.05) * 0.4);
        cam.lookAt(5, 0.45, 5.2);
        A.W.update(dt, t);
        if (A.animal) A.animal.update(dt, t, { speed: 0, pose: 'sit', look: cam.position, uncanny: 0.7 + Math.sin(t * 0.2) * 0.3, shine: 0.6 });
        K.gfx.fx.dread = 0.35; K.gfx.fx.vig = 1.1;
        K.gfx.render(A.W.scene, cam, t);
      } else if (K.game.running && K.game.world) {
        K.game.update(dt, t);
        K.gfx.render(K.game.world.scene, K.player.camera, t);
        if (K.extras.captureNext) { K.extras.captureNext = false; K.extras.capture(); }
      }
      K.ui.update(dt);
      K.ui.renderStats();
    } catch (e) {
      console.error('[KEPT] frame error', e);
      if (!M.errShown) { M.errShown = true; K.ui.toast('Something went wrong: ' + e.message, 'bad'); }
    }
  };
})(window.K);
