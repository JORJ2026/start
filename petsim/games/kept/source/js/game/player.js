/* KEPT — first-person controller: walking, flashlight, interaction ray, pointer-lock / drag / touch look. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const P = (K.player = {
    pos: null, yaw: 0, pitch: 0, height: 1.62, crouch: 0, zoom: 0, shakeAmt: 0, sYaw: 0, sPitch: 0, radius: 0.27, stamina: 1, battery: 100, flashOn: false,
    keys: {}, locked: false, drag: null, bobT: 0, stepAcc: 0, enabled: false, look: { x: 0, y: 0 }, move: { x: 0, y: 0 }, target: null
  });

  P.init = function (dom) {
    P.dom = dom;
    P.pos = new THREE.Vector3(5, 0, 4);
    P.camera = new THREE.PerspectiveCamera(K.gfx.s.fov, window.innerWidth / window.innerHeight, 0.02, 200);
    P.camera.rotation.order = 'YXZ';
    P.flash = new THREE.SpotLight(0xfff2dc, 0, 18, 0.48, 0.55, 1.6);
    P.flash.position.set(0.12, -0.12, 0.05);
    P.flash.target.position.set(0.05, -0.05, -1);
    P.camera.add(P.flash); P.camera.add(P.flash.target);
    P.ray = new THREE.Raycaster(); P.ray.far = 2.7;
    K.gfx.onResize.push((w, h) => { P.camera.aspect = w / h; P.camera.updateProjectionMatrix(); });
    P.applySettings();
    K.on('gfx:minor', P.applySettings); K.on('gfx:applied', P.applySettings);

    window.addEventListener('keydown', e => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      P.keys[e.code] = true;
      if (!P.enabled) return;
      if (e.code === 'KeyF') P.toggleFlash();
      if (e.code === 'KeyE') P.interact();
      if (e.code === 'Tab') e.preventDefault();
      if (e.code === 'KeyO') K.extras.togglePhoto();
      if (e.code === 'KeyC' && K.extras.photo) K.extras.captureNext = true;
    });
    window.addEventListener('keyup', e => { P.keys[e.code] = false; });
    window.addEventListener('blur', () => { P.keys = {}; });
    document.addEventListener('pointerlockchange', () => { P.locked = document.pointerLockElement === P.dom; K.emit('lock', P.locked); });
    document.addEventListener('pointerlockerror', () => { P.lockFailed = true; P.locked = false; });
    document.addEventListener('mousemove', e => {
      if (!P.enabled) return;
      if (P.locked) P.turn(e.movementX, e.movementY);
      else if (P.drag) { P.turn((e.clientX - P.drag.x) * 1.6, (e.clientY - P.drag.y) * 1.6); P.drag.x = e.clientX; P.drag.y = e.clientY; }
    });
    dom.addEventListener('mousedown', e => {
      if (!P.enabled) return;
      K.audio.init();
      if (!P.locked && !P.lockFailed && !P.noLock && dom.requestPointerLock) { try { const r = dom.requestPointerLock(); if (r && r.catch) r.catch(() => { P.lockFailed = true; }); } catch (err) { P.lockFailed = true; } }
      P.drag = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mouseup', e => { P.drag = null; if (e.button === 2) P.rmb = false; });
    dom.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('mousedown', e => { if (e.button === 2) P.rmb = true; });
    P.initTouch();
  };

  P.applySettings = function () {
    if (!P.camera) return;
    P.camera.fov = K.gfx.s.fov; P.camera.far = K.gfx.s.drawDist || 60; P.camera.updateProjectionMatrix();
    P.flash.castShadow = !!K.gfx.s.flashShadow && K.gfx.s.shadows > 0;
    if (P.flash.castShadow) { P.flash.shadow.mapSize.set(1024, 1024); P.flash.shadow.bias = -0.0015; P.flash.shadow.camera.near = 0.1; P.flash.shadow.camera.far = 18; }
  };

  P.turn = function (dx, dy) {
    const s = 0.0022 * K.gfx.s.sens;
    P.yaw -= dx * s;
    P.pitch -= dy * s * (K.gfx.s.invertY ? -1 : 1);
    P.pitch = U.clamp(P.pitch, -1.45, 1.45);
  };
  P.shake = function (a) { if (K.gfx.s.shake !== false) P.shakeAmt = Math.max(P.shakeAmt, a); };
  P.unlock = function () { if (document.pointerLockElement) document.exitPointerLock(); };

  P.place = function (x, z, yaw, scene) {
    P.pos.set(x, 0, z); P.yaw = yaw || 0; P.pitch = 0;
    if (scene && P.camera.parent !== scene) scene.add(P.camera);
  };

  P.toggleFlash = function () {
    if (P.battery <= 0) { K.ui.toast('Flashlight battery is dead. Buy batteries in the store (B → Supplies) or use one from your inventory (I).'); K.audio.error(); return; }
    P.flashOn = !P.flashOn; K.audio.switchClick();
  };

  P.update = function (dt, world) {
    const k = P.keys;
    let fx = 0, fz = 0;
    if (P.enabled) {
      if (k.KeyW || k.ArrowUp) fz -= 1; if (k.KeyS || k.ArrowDown) fz += 1;
      if (k.KeyA || k.ArrowLeft) fx -= 1; if (k.KeyD || k.ArrowRight) fx += 1;
      fx += P.move.x; fz += P.move.y;
      if (P.look.x || P.look.y) P.turn(P.look.x * dt * 600, P.look.y * dt * 600);
    }
    const len = Math.hypot(fx, fz);
    const running = (k.ShiftLeft || k.ShiftRight || P.touchRun) && P.stamina > 0.05 && len > 0;
    P.stamina = U.clamp(P.stamina + (running ? -dt / 6 : dt / 8), 0, 1);
    const crouching = P.enabled && (k.ControlLeft || k.KeyX);
    P.crouch = U.damp(P.crouch, crouching ? 1 : 0, 10, dt);
    P.zoom = U.damp(P.zoom, P.enabled && (k.KeyZ || P.rmb) ? 1 : 0, 10, dt);
    const fov = U.clamp(K.gfx.s.fov * (P.zoomMul || 1) * (1 - P.zoom * 0.55), 14, 105);
    if (Math.abs(P.camera.fov - fov) > 0.05) { P.camera.fov = fov; P.camera.updateProjectionMatrix(); }
    if (P.stamina < 0.08 && !P.puffed) { P.puffed = true; K.audio.breathe(1); } if (P.stamina > 0.4) P.puffed = false;
    if (K.extras && K.extras.pollPad) K.extras.pollPad(dt);
    const speed = (running && !crouching ? 3.6 : 1.9) * (1 - P.crouch * 0.5);
    if (len > 0) {
      fx /= Math.max(1, len); fz /= Math.max(1, len);
      const s = Math.sin(P.yaw), c = Math.cos(P.yaw);
      const dx = (fx * c + fz * s) * speed * dt, dz = (-fx * s + fz * c) * speed * dt;
      P.pos.x += dx; P.pos.z += dz;
      if (world) world.collide(P.pos, P.radius);
      P.bobT += dt * (running ? 13 : 8.5);
      P.stepAcc += Math.hypot(dx, dz);
      if (P.stepAcc > (running ? 0.9 : 0.7)) { P.stepAcc = 0; const room = world && world.roomAt(P.pos.x, P.pos.z); K.audio.step(room === 'kitchen' || room === 'bath' || room === 'exam' ? 'tile' : 'wood', running); }
    }
    const bob = K.gfx.s.bob && len > 0 ? Math.sin(P.bobT) * 0.032 : 0;
    const breathe = Math.sin(performance.now() * 0.0012) * 0.006;
    P.shakeAmt = Math.max(0, P.shakeAmt - dt * 1.8);
    const sh = P.shakeAmt * P.shakeAmt;
    const sm = K.gfx.s.smoothing;
    P.sYaw = sm ? U.angDamp(P.sYaw, P.yaw, 18, dt) : P.yaw; P.sPitch = sm ? U.damp(P.sPitch, P.pitch, 18, dt) : P.pitch;
    P.eye = P.height - P.crouch * 0.75;
    P.camera.position.set(P.pos.x + (Math.random() - 0.5) * sh * 0.06, P.eye + bob + breathe + (Math.random() - 0.5) * sh * 0.05, P.pos.z);
    P.camera.rotation.set(P.sPitch + (Math.random() - 0.5) * sh * 0.03, P.sYaw + (Math.random() - 0.5) * sh * 0.03, K.gfx.s.bob && len > 0 ? Math.sin(P.bobT * 0.5) * 0.008 : 0);
    // flashlight
    if (P.flashOn) { P.battery = Math.max(0, P.battery - dt * 0.22); if (P.battery <= 0) { P.flashOn = false; K.ui.toast('The flashlight dies.'); } }
    const nearFig = K.horror && K.horror.figureOn && K.game.world && P.pos.distanceTo(K.game.world.figure.position) < 9;
    const flick = (P.battery < 15 || nearFig) && Math.random() < (nearFig ? 0.25 : 0.08) ? 0.15 : 1;
    if (P.battery < 10 && P.flashOn && !P.lowWarned) { P.lowWarned = true; K.ui.toast('Flashlight battery low.', 'warn'); } if (P.battery > 50) P.lowWarned = false;
    P.flash.intensity = P.flashOn ? 2.8 * flick * (0.4 + 0.6 * Math.min(1, P.battery / 30)) : 0;
    if (P.enabled) P.pick(world);
  };

  /* interaction ray */
  P.pick = function (world) {
    if (!world) return;
    P.ray.setFromCamera({ x: 0, y: 0 }, P.camera);
    const list = world.iaMeshes.concat(world.blockers || []);
    if (K.game && K.game.pets) K.game.pets.forEach(p => { if (p.model) for (let i = 0; i < p.model.hit.length; i++) list.push(p.model.hit[i]); });
    const hits = P.ray.intersectObjects(list, false);
    let tgt = null;
    for (const h of hits) {
      const o = h.object;
      if (!o.userData.ia && !o.userData.pet) break;
      if (o.userData.ia) { tgt = { kind: 'ia', ia: o.userData.ia, dist: h.distance }; break; }
      if (o.userData.pet) { tgt = { kind: 'pet', pet: o.userData.pet, dist: h.distance }; break; }
    }
    P.target = tgt;
  };
  P.interact = function () {
    const t = P.target; if (!t) return;
    K.audio.init();
    if (t.kind === 'ia') t.ia.act();
    else if (t.kind === 'pet') K.ui.openCare(t.pet);
  };
  P.promptText = function () {
    const t = P.target; if (!t) return '';
    if (t.kind === 'ia') return t.ia.label();
    const p = t.pet; return (p.rec.dead ? 'Something that used to be ' : '') + p.rec.name + ' — ' + p.breed.name;
  };

  /* simple touch controls */
  P.initTouch = function () {
    if (!('ontouchstart' in window)) return;
    const pad = U.el('div', 'touch'); pad.innerHTML = '<div class="tzone tl"></div><div class="tzone tr"></div><div class="tbtns"><button data-k="E">USE</button><button data-k="F">LIGHT</button><button data-k="R">RUN</button><button data-k="M">MENU</button></div>';
    document.body.appendChild(pad); P.touchPad = pad;
    const tl = pad.querySelector('.tl'), tr = pad.querySelector('.tr');
    let lt = null, rt = null;
    tl.addEventListener('touchstart', e => { const t = e.changedTouches[0]; lt = { id: t.identifier, x: t.clientX, y: t.clientY }; e.preventDefault(); }, { passive: false });
    tr.addEventListener('touchstart', e => { const t = e.changedTouches[0]; rt = { id: t.identifier, x: t.clientX, y: t.clientY }; e.preventDefault(); }, { passive: false });
    window.addEventListener('touchmove', e => {
      for (const t of e.changedTouches) {
        if (lt && t.identifier === lt.id) { P.move.x = U.clamp((t.clientX - lt.x) / 50, -1, 1); P.move.y = U.clamp((t.clientY - lt.y) / 50, -1, 1); }
        if (rt && t.identifier === rt.id) { P.turn((t.clientX - rt.x) * 2.2, (t.clientY - rt.y) * 2.2); rt.x = t.clientX; rt.y = t.clientY; }
      }
    }, { passive: true });
    window.addEventListener('touchend', e => { for (const t of e.changedTouches) { if (lt && t.identifier === lt.id) { lt = null; P.move.x = P.move.y = 0; } if (rt && t.identifier === rt.id) rt = null; } });
    pad.querySelectorAll('button').forEach(b => b.addEventListener('touchstart', e => {
      e.preventDefault(); K.audio.init();
      const k = b.dataset.k;
      if (k === 'E') P.interact(); if (k === 'F') P.toggleFlash(); if (k === 'R') { P.touchRun = !P.touchRun; b.classList.toggle('on', P.touchRun); } if (k === 'M') K.ui.pause();
    }, { passive: false }));
    P.noLock = true;
  };
  P.showTouch = on => { if (P.touchPad) P.touchPad.style.display = on ? 'block' : 'none'; };
})(window.K);
