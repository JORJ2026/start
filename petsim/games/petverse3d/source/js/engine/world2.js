/* PetVerse 3D v2 — world extras: weather, seasons, clouds, moon, fireflies, butterflies, lamps, new props, messes, obstacles */
(function () {
  const W = PS.World, V3 = THREE.Vector3;
  const col = h => new THREE.Color(h).convertSRGBToLinear();
  const X = W.x = { weather: 'sunny', season: 0, wetness: 0, snowCover: 0 };
  W.messes = [];
  W.HAB.frame = { c: new V3(-10, 0, 9), r: 1.1, levels: [1.05, 1.85] };
  W.OBST = [
    { x: -5.5, z: 3.2, r: 1.55 }, { x: 8.5, z: 12.5, r: 2.15, pond: true }, { x: 5.6, z: 3.2, r: .55 }, { x: -5.5, z: -6.4, r: 1.0 }, { x: 5.5, z: -6.35, r: 1.15 },
    { x: 11.5, z: -2.5, r: 1.2 }, { x: -10, z: 9, r: .25, frame: true }
  ];
  function std(c, r, extra) { return PS.Q.lambert ? new THREE.MeshLambertMaterial({ color: col(c) }) : new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: r == null ? .8 : r }, extra || {})); }
  function mesh(g, m, x, y, z, parent) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = PS.Q.shadows; o.receiveShadow = PS.Q.shadows; o.userData.env = true; (parent || W.yard).add(o); return o; }
  function canvasTex(w, h, draw) { const c = PS.tex.canvas(w, h); draw(c.getContext('2d'), w, h); const t = PS.tex.finish(c, null); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }

  W.buildExtras = function () {
    const Q = PS.Q;
    // ---- climbing frame (primates, squirrels, goats)
    const wood = std('#8a6040', .85), rope = std('#c8a878', .95);
    const f = W.HAB.frame.c;
    for (const [dx, dz] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) mesh(new THREE.CylinderGeometry(.06, .07, 2.3, 8), wood, f.x + dx, 1.15, f.z + dz);
    W.HAB.frame.levels.forEach((y, i) => { const p = mesh(new THREE.BoxGeometry(1.7 - i * .4, .06, 1.7 - i * .4), wood, f.x, y, f.z); });
    for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(.025, .025, .9, 6), wood, f.x + .9, .25 + i * .17, f.z, null).rotation.x = Math.PI / 2;
    const r1 = mesh(new THREE.CylinderGeometry(.015, .015, 1.5, 6), rope, f.x - .3, 1.05, f.z + .9); r1.rotation.z = .15;
    const tire = mesh(new THREE.TorusGeometry(.22, .07, 10, 20), std('#222222', .9), f.x - .3, .4, f.z + .95); tire.rotation.x = Math.PI / 2;
    W.tire = tire;
    // ---- chicken coop
    const coop = new THREE.Group(); coop.position.set(11.5, 0, -2.5); W.yard.add(coop);
    const red = std('#a83a2a', .8), white = std('#f2ede4', .7);
    mesh(new THREE.BoxGeometry(1.5, .9, 1.1), red, 0, .95, 0, coop);
    for (const [dx, dz] of [[-.65, -.45], [.65, -.45], [-.65, .45], [.65, .45]]) mesh(new THREE.BoxGeometry(.08, .5, .08), white, dx, .25, dz, coop);
    const roof = mesh(new THREE.CylinderGeometry(.01, .95, .55, 4, 1), std('#4a3a30', .8), 0, 1.68, 0, coop); roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, .85);
    mesh(new THREE.BoxGeometry(.35, .45, .03), std('#2a1a14', .8), 0, .85, .56, coop);
    const ramp = mesh(new THREE.BoxGeometry(.3, .03, .9), wood, 0, .28, .9, coop); ramp.rotation.x = .55;
    // ---- rabbit hutch inside pen
    const pc = W.HAB.pen.c;
    const hutch = new THREE.Group(); hutch.position.set(pc.x - .55, 0, pc.z - .6); W.yard.add(hutch);
    mesh(new THREE.BoxGeometry(.6, .32, .35), std('#c89a6a', .8), 0, .2, 0, hutch);
    const hr = mesh(new THREE.BoxGeometry(.7, .04, .45), std('#5a6a4a', .8), 0, .38, 0, hutch); hr.rotation.x = .12;
    mesh(new THREE.BoxGeometry(.14, .16, .02), std('#2a1a14', .9), .15, .13, .18, hutch);
    // ---- terrarium basking rock + UVB tube
    const tc = W.HAB.terra.c;
    const rock = mesh(new THREE.DodecahedronGeometry(.16, 1), std('#8a7a6a', .95), tc.x - .55, .82, tc.z + .05); rock.scale.set(1.3, .45, 1);
    W.uvbTube = mesh(new THREE.CylinderGeometry(.02, .02, 1.2, 8), new THREE.MeshBasicMaterial({ color: 0xbfe8ff }), tc.x, 1.43, tc.z + .1); W.uvbTube.rotation.z = Math.PI / 2; W.uvbTube.visible = false;
    // ---- extra dishes: terrarium food dish, bird water dish, cat litter tray
    W.mkBowl('terraFood', W.HAB.terra.food, .08, '#6a8a3a');
    W.HAB.perch.water = new V3(W.HAB.perch.c.x + .32, 0, W.HAB.perch.c.z + .3); W.mkBowl('birdWater', W.HAB.perch.water, .09, '#7ac4e8');
    const tray = new THREE.Group(); tray.position.set(4.2, 0, -6.6); W.yard.add(tray); W.litterTray = tray;
    mesh(new THREE.BoxGeometry(.6, .12, .45), std('#5a8ac8', .5), 0, .06, 0, tray);
    mesh(new THREE.BoxGeometry(.54, .04, .39), std('#d8d0c0', 1), 0, .11, 0, tray);
    W.OBST.push({ x: 4.2, z: -6.6, r: .4 });
    // ---- lamp posts
    W.lampBulbs = [];
    const bulbM = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
    for (const [x, z] of [[-8, -2.6], [8, -2.6], [0, 10.5], [-12, 14], [12, 6]]) {
      mesh(new THREE.CylinderGeometry(.04, .06, 2.2, 8), std('#2a2a2a', .5, { metalness: .6 }), x, 1.1, z);
      const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), bulbM); b.position.set(x, 2.28, z); W.yard.add(b); W.lampBulbs.push(b);
      W.OBST.push({ x, z, r: .25 });
    }
    // ---- glowing windows
    W.windowGlow = [];
    const gm = new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0, depthWrite: false });
    for (const x of [-9, -3.5, 3.5, 9]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.7), gm); g.position.set(x, 3.4, -8.23); W.yard.add(g); W.windowGlow.push(g); }
    W.windowMat = gm;
    // ---- bushes along fence
    const bushM = [std('#2f5e24', .9), std('#3d6e2a', .9), std('#4a7e32', .9)];
    for (let i = 0; i < (Q.lambert ? 14 : 34); i++) {
      const side = i % 3; let x, z;
      if (side === 0) { x = -16.6; z = -3 + (i * 2.3) % 21; } else if (side === 1) { x = 16.6; z = -3 + (i * 1.9) % 21; } else { x = -15 + (i * 3.1) % 30; z = 18.3; }
      const g = new THREE.IcosahedronGeometry(.55 + (i % 4) * .12, 1); const b = mesh(g, bushM[i % 3], x, .35, z); b.scale.y = .75;
    }
    // trees as obstacles
    if (W.treeGroup) W.treeGroup.children.forEach(t => { if (t.geometry && t.geometry.type === 'CylinderGeometry') W.OBST.push({ x: t.position.x, z: t.position.z, r: .5 }); });
    buildSkyExtras(); buildWeather();
    W.blobTex = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  };

  function buildSkyExtras() {
    // clouds
    const ct = canvasTex(256, 128, (g) => { for (let i = 0; i < 18; i++) { const x = 40 + Math.random() * 176, y = 50 + Math.random() * 40, r = 20 + Math.random() * 35; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
    W.clouds = [];
    for (let i = 0; i < 22; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, fog: false, opacity: .85 }));
      const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 200;
      s.position.set(Math.cos(a) * d, 70 + Math.random() * 60, Math.sin(a) * d); s.scale.set(90 + Math.random() * 80, 40 + Math.random() * 25, 1);
      s.renderOrder = -9; W.scene.add(s); W.clouds.push(s);
    }
    // moon
    const mt = canvasTex(128, 128, g => { const gr = g.createRadialGradient(64, 64, 20, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.45, 'rgba(240,240,225,1)'); gr.addColorStop(.5, 'rgba(200,210,255,.35)'); gr.addColorStop(1, 'rgba(160,180,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(160,160,150,.35)'; [[50, 50, 8], [72, 60, 6], [60, 78, 9], [80, 44, 4]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); });
    W.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: mt, transparent: true, depthWrite: false, fog: false })); W.moon.scale.set(40, 40, 1); W.moon.renderOrder = -8; W.scene.add(W.moon);
    // fireflies
    const n = PS.Q.lambert ? 40 : 120;
    const fp = new Float32Array(n * 3); W.ffSeeds = [];
    for (let i = 0; i < n; i++) { fp[i * 3] = (Math.random() - .5) * 28; fp[i * 3 + 1] = .3 + Math.random() * 1.6; fp[i * 3 + 2] = -2 + Math.random() * 20; W.ffSeeds.push(Math.random() * 10); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
    W.fireflies = new THREE.Points(fg, new THREE.PointsMaterial({ color: 0xd8ff6a, size: .09, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    W.yard.add(W.fireflies);
    // butterflies
    W.butterflies = [];
    const cols = ['#f2a030', '#4a8af0', '#f6f2ea', '#e8d040', '#d84a8a'];
    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: col(cols[i % 5]), side: THREE.DoubleSide });
      const wg = new THREE.CircleGeometry(.06, 8); wg.translate(.06, 0, 0);
      const l = new THREE.Mesh(wg, m), r = new THREE.Mesh(wg, m); r.rotation.y = Math.PI; g.add(l, r);
      g.userData = { l, r, c: new V3((Math.random() - .5) * 24, .5 + Math.random(), Math.random() * 16), ph: Math.random() * 10 };
      W.yard.add(g); W.butterflies.push(g);
    }
  }
  function buildWeather() {
    const n = { potato: 300, low: 800, medium: 1800, high: 3500, ultra: 5000, super: 8000, custom: 2500 }[PS.Q.preset] || 2000;
    const rp = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { const x = (Math.random() - .5) * 40, y = Math.random() * 16, z = (Math.random() - .5) * 40; rp.set([x, y, z, x, y - .35, z], i * 6); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    W.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xaec8e0, transparent: true, opacity: .45, depthWrite: false }));
    W.rain.frustumCulled = false; W.rain.visible = false; W.scene.add(W.rain);
    const sp = new Float32Array(n * 3); for (let i = 0; i < n; i++) sp.set([(Math.random() - .5) * 40, Math.random() * 16, (Math.random() - .5) * 40], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    W.snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .06, transparent: true, opacity: .9, depthWrite: false }));
    W.snow.frustumCulled = false; W.snow.visible = false; W.scene.add(W.snow);
  }
  W.rebuildWeather = function () { if (W.rain) { W.scene.remove(W.rain); W.rain.geometry.dispose(); } if (W.snow) { W.scene.remove(W.snow); W.snow.geometry.dispose(); } buildWeather(); };

  /* ---- messes ---- */
  const messGeo = (() => { const g = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); return g; })();
  const messMat = new THREE.MeshStandardMaterial({ color: col('#4a3220'), roughness: .5 });
  W.addMess = function (pos, scale) {
    if (W.messes.length > 25) return null;
    const g = new THREE.Group(); g.position.set(pos.x, pos.y + .005, pos.z);
    const s = Math.max(.025, Math.min(.12, scale || .05));
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(messGeo, messMat); m.scale.set(s * (1 - i * .25), s * .7 * (1 - i * .2), s * (1 - i * .25)); m.position.set((Math.random() - .5) * s * .4, i * s * .35, (Math.random() - .5) * s * .4); g.add(m); }
    g.userData.mess = true; W.yard.add(g); W.messes.push(g);
    return g;
  };
  W.removeMess = function (g) { W.yard.remove(g); W.messes = W.messes.filter(m => m !== g); PS.World.fx.spawn('spark', g.position.clone().add(new V3(0, .1, 0)), 6, { size: .08 }); };
  const ray = new THREE.Raycaster();
  W.pickMess = function (cx, cy) {
    if (!W.messes.length) return null;
    const r = W.renderer.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: (cx - r.left) / r.width * 2 - 1, y: -(cy - r.top) / r.height * 2 + 1 }, W.camera);
    const hits = ray.intersectObjects(W.messes, true);
    if (!hits.length) return null; let o = hits[0].object; while (o && !o.userData.mess) o = o.parent; return o;
  };

  /* ---- bowls empty as pets eat and refill when you feed ---- */
  W.setBowl = function (pet, kind) {
    const t = pet.hab.type, B = W.bowls || {};
    const b = kind === 'drink' ? (t === 'pen' ? B.penWater : t === 'terra' ? B.terraWater : B.water) : (t === 'pen' ? B.penFood : t === 'perch' ? B.birdFood : t === 'yard' ? B.food : null);
    if (!b) return; b.level = 1; b.drain = kind === 'drink' ? 2.2 : 3.0;
  };
  function tickBowls(dt) { for (const k in (W.bowls || {})) { const b = W.bowls[k]; if (b.level == null) b.level = .35; if (b.drain > 0) { b.drain -= dt; b.level = Math.max(.15, b.level - dt * .22); } b.fill.scale.y = Math.max(.05, b.level); b.fill.visible = b.level > .06; } }
  /* ---- obstacle helpers ---- */
  W.inObstacle = function (x, z, pad, allowPond) { for (const o of W.OBST) { if (allowPond && o.pond) continue; if (Math.hypot(x - o.x, z - o.z) < o.r + (pad || 0)) return o; } return null; };

  /* ---- per-frame: weather & ambience ---- */
  const baseSetTime = W.setTimeOfDay;
  W.setTimeOfDay = function (h) {
    baseSetTime(h);
    if (W.sceneName !== 'yard') { if (W.rain) W.rain.visible = W.snow.visible = false; return; }
    const wx = X.weather, dark = wx === 'rain' ? .55 : wx === 'snow' ? .75 : wx === 'cloudy' ? .8 : wx === 'fog' ? .85 : 1;
    if (dark < 1) {
      const grey = new THREE.Color(.5, .52, .56);
      W.skyU.top.value.lerp(grey.clone().multiplyScalar(W.dayFactor * .8 + .05), 1 - dark);
      W.skyU.bottom.value.lerp(grey.clone().multiplyScalar(W.dayFactor + .08), 1 - dark);
      W.skyU.sunCol.value.multiplyScalar(dark * dark);
      W.sun.intensity *= dark; W.scene.fog.color.lerp(new THREE.Color(.62, .65, .7).multiplyScalar(.2 + W.dayFactor * .8), 1 - dark);
    }
    W.scene.fog.near = wx === 'fog' ? 4 : wx === 'rain' || wx === 'snow' ? 25 : 45; W.scene.fog.far = wx === 'fog' ? 45 : wx === 'rain' || wx === 'snow' ? 140 : 220;
    const night = 1 - (W.dayFactor || 0);
    if (W.windowMat) W.windowMat.opacity = Math.max(0, night - .2) * .75;
    if (W.lampBulbs) W.lampBulbs.forEach(b => b.material.color.setRGB(.25 + night * .75, .22 + night * .6, .18 + night * .35));
    if (W.moon) { const sd = W.skyU.sunDir.value; W.moon.position.set(-sd.x * 340, Math.max(40, Math.abs(sd.y) * 340 + 40), -sd.z * 340); W.moon.material.opacity = Math.max(0, night - .15) * (wx === 'sunny' ? 1 : .35); }
    if (W.clouds) { const cover = { sunny: .35, cloudy: .95, rain: 1, snow: 1, fog: .6 }[wx]; const tint = .25 + W.dayFactor * .75; W.clouds.forEach((c, i) => { c.material.opacity = (i / W.clouds.length < cover ? .85 : 0) * (wx === 'rain' ? .9 : 1); c.material.color.setScalar(tint * (wx === 'rain' ? .6 : 1)); }); }
    // seasons tint ground & grass
    const S = PS.data.SEASONS[X.season];
    const gtint = col(S.grass).lerp(new THREE.Color(1, 1, 1), 0).multiplyScalar(1 - X.wetness * .25);
    if (X.snowCover > 0) gtint.lerp(new THREE.Color(1.1, 1.1, 1.15), X.snowCover);
    if (W.ground && W.ground.material.color) W.ground.material.color.copy(gtint);
    if (W.grass) W.grass.material.color.copy(gtint);
  };
  W.updateExtras = function (dt) {
    if (!W.clouds) return;
    const t = W.time;
    W.clouds.forEach((c, i) => { c.position.x += dt * (1.2 + i % 3); if (c.position.x > 320) c.position.x = -320; });
    const night = 1 - (W.dayFactor || 0), wx = X.weather, season = X.season;
    // fireflies
    if (W.fireflies) {
      W.fireflies.material.opacity = (season < 3 && wx !== 'rain' && wx !== 'snow') ? Math.max(0, night - .3) * (.6 + Math.sin(t * 3) * .4) : 0;
      if (W.fireflies.material.opacity > 0) { const p = W.fireflies.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const s = W.ffSeeds[i]; p.setXYZ(i, p.getX(i) + Math.sin(t * .7 + s) * dt * .3, .4 + Math.sin(t * .5 + s * 3) * .5 + (s % 1), p.getZ(i) + Math.cos(t * .6 + s) * dt * .3); } p.needsUpdate = true; }
    }
    // butterflies
    const bfOn = W.dayFactor > .6 && season < 3 && wx === 'sunny' || wx === 'cloudy' && season === 1;
    W.butterflies && W.butterflies.forEach(b => { b.visible = !!bfOn; if (!bfOn) return; const u = b.userData; const tt = t * .4 + u.ph; b.position.set(u.c.x + Math.sin(tt) * 2, u.c.y + Math.sin(tt * 3) * .3, u.c.z + Math.cos(tt * .8) * 2); b.rotation.y = -tt; const fl = Math.sin(t * 18 + u.ph) * 1.1; u.l.rotation.y = fl; u.r.rotation.y = Math.PI - fl; });
    // precipitation follows camera target
    const tg = W.controls.target;
    if (W.rain) { W.rain.visible = wx === 'rain' && W.sceneName === 'yard'; if (W.rain.visible) { W.rain.position.set(tg.x, 0, tg.z); const p = W.rain.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { let y = p.getY(i) - dt * 14; if (y < 0) y += 16; p.setY(i, y); p.setY(i + 1, y - .35); } p.needsUpdate = true; } }
    if (W.snow) { W.snow.visible = wx === 'snow' && W.sceneName === 'yard'; if (W.snow.visible) { W.snow.position.set(tg.x, 0, tg.z); const p = W.snow.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 1.2; if (y < 0) y += 16; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t + i) * dt * .2); } p.needsUpdate = true; } }
    X.wetness += ((wx === 'rain' ? 1 : 0) - X.wetness) * Math.min(1, dt * .05);
    X.snowCover += ((wx === 'snow' ? .7 : 0) - X.snowCover) * Math.min(1, dt * .03);
    tickBowls(dt);
    if (W.tire) W.tire.rotation.z = Math.sin(t * .8) * .15;
    if (W.uvbTube) W.uvbTube.visible = PS.Game && PS.Game.s && PS.Game.owns && PS.Game.owns('uvb');
  };
  const baseRender = W.render;
  W.render = function (dt) { W.updateExtras(dt); baseRender(dt); };
})();
