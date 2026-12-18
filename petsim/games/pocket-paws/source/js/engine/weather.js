// Weather, sky life (stars, moon, shooting stars), ambient critters and island interactions.
typeof THREE !== 'undefined' && (function () {
  const PS = window.PS;
  const U = PS.util;
  const Wx = PS.weather = { kind: 'sun', rainbow: false };
  let group, rain, snow, stars, moon, rainbow, flies, butterflies = [], gulls = [], shooting = null, treasure = null, shells = [];
  const KINDS = { sun: '☀️ Sunny', rain: '🌧️ Rainy', snow: '❄️ Snowy', rainbow: '🌈 Rainbow' };
  Wx.label = () => KINDS[Wx.kind] || KINDS.sun;

  function pts(n, color, size, spread, h) {
    const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (Math.random() - 0.5) * spread; a[i * 3 + 1] = Math.random() * h; a[i * 3 + 2] = (Math.random() - 0.5) * spread; }
    g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.8, depthWrite: false }));
  }

  Wx.build = function () {
    const W = PS.world; if (!W.islandGroup) return;
    group = new THREE.Group(); W.islandGroup.add(group);
    const n = PS.gfx.particles;
    rain = n ? pts(n * 5, 0x9fc8ff, 0.12, 50, 25) : null; snow = n ? pts(n * 3, 0xffffff, 0.25, 50, 25) : null;
    if (rain) { rain.visible = false; group.add(rain); } if (snow) { snow.visible = false; group.add(snow); }
    // star dome
    const sg = new THREE.BufferGeometry(), sa = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) { const th = Math.random() * 6.28, ph = Math.random() * 1.3; sa[i * 3] = Math.cos(th) * Math.sin(ph) * 150; sa[i * 3 + 1] = Math.cos(ph) * 150 + 10; sa[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * 150; }
    sg.setAttribute('position', new THREE.BufferAttribute(sa, 3));
    stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false })); group.add(stars);
    moon = new THREE.Mesh(PS.models.sphereGeo(), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false })); moon.scale.setScalar(5); moon.position.set(-60, 55, -90); group.add(moon);
    // rainbow
    rainbow = new THREE.Group(); ['#ff5a5a', '#ffa040', '#ffe14a', '#6ad86a', '#5ab0ff', '#9a6aff'].forEach((c, i) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(40 - i * 1.4, 0.7, 6, 48, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.45, depthWrite: false, fog: false })); rainbow.add(t);
    }); rainbow.position.set(0, -6, -80); rainbow.visible = false; group.add(rainbow);
    // fireflies
    flies = n ? pts(Math.min(60, Math.ceil(n / 4)), 0xfff27a, 0.18, 30, 2.5) : null; if (flies) { flies.position.y = 0.3; group.add(flies); }
    // butterflies
    butterflies = [];
    const nb = Math.min(10, Math.floor(n / 25));
    for (let i = 0; i < nb; i++) {
      const b = new THREE.Group(), col = U.pick(['#ffb3d1', '#fff07a', '#a0d8ff', '#ffffff', '#ffa040']);
      [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.CircleGeometry(0.14, 8), PS.models.toon(col, null, { side: THREE.DoubleSide })); w.position.x = s * 0.12; w.rotation.x = -Math.PI / 2; const piv = new THREE.Group(); piv.add(w); b.add(piv); b.userData[s < 0 ? 'l' : 'r'] = piv; });
      b.userData.p = new THREE.Vector3((Math.random() - 0.5) * 30, 0.8, (Math.random() - 0.5) * 30); b.userData.ph = Math.random() * 6;
      group.add(b); butterflies.push(b);
    }
    // seagulls circling the island
    gulls = [];
    for (let i = 0; i < (n ? 3 : 0); i++) {
      const gl = new THREE.Group(); [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.25), PS.models.toon('#ffffff')); w.position.x = s * 0.45; const piv = new THREE.Group(); piv.add(w); gl.add(piv); gl.userData[s < 0 ? 'wl' : 'wr'] = piv; });
      gl.userData.rad = 24 + i * 6; gl.userData.ph = i * 2; gl.userData.h = 12 + i * 2; group.add(gl); gulls.push(gl);
    }
    Wx.buildFinds();
    Wx.apply();
  };

  // daily weather roll
  Wx.roll = function (day) {
    const was = Wx.kind, r = U.rng(day * 97 + 13)();
    Wx.kind = r < 0.55 ? 'sun' : r < 0.8 ? 'rain' : r < 0.9 ? 'snow' : 'sun';
    if (was === 'rain' && Wx.kind === 'sun') Wx.kind = 'rainbow';
    Wx.apply();
  };
  Wx.set = function (k) { Wx.kind = k; Wx.apply(); };
  Wx.apply = function () {
    if (rain) rain.visible = Wx.kind === 'rain';
    if (snow) snow.visible = Wx.kind === 'snow';
    if (rainbow) rainbow.visible = Wx.kind === 'rainbow';
    PS.bus.emit('weather', Wx.kind);
  };

  // ---------- daily finds: treasure + shells ----------
  Wx.buildFinds = function () {
    const G = PS.game, st = G.state; shells.forEach(s => s.parent && s.parent.remove(s)); shells = []; if (treasure && treasure.parent) treasure.parent.remove(treasure); treasure = null;
    if (!st || st.mode === 'vet' || !group) return;
    if (!st.treasure || st.treasure.day !== st.day) {
      let x = 0, z = 0; for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, d = 3 + Math.random() * 14; x = Math.cos(a) * d; z = Math.sin(a) * d; if (Math.hypot(x - PS.world.POND.x, z - PS.world.POND.z) > 5 && Math.hypot(x - PS.world.HOUSE.x, z - PS.world.HOUSE.z) > 5) break; }
      st.treasure = { day: st.day, x, z, found: false };
      st.shells = Array.from({ length: 4 }, () => { const a = Math.random() * 6.28, r = PS.world.ISLAND_R + 1.4 + Math.random() * 1.3; return { x: Math.cos(a) * r, z: Math.sin(a) * r, got: false }; });
    }
    if (!st.treasure.found) {
      treasure = new THREE.Group(); treasure.position.set(st.treasure.x, 0.02, st.treasure.z);
      [0, 1].forEach(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.12), new THREE.MeshBasicMaterial({ color: 0x8a5a30 })); m.rotation.set(-Math.PI / 2, 0, i ? 0.8 : -0.8); treasure.add(m); }); // an X marks the spot
      const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.12), new THREE.MeshBasicMaterial({ color: 0xfff27a })); sp.position.y = 0.4; treasure.add(sp); treasure.userData.sp = sp;
      group.add(treasure);
    }
    st.shells.forEach((s, i) => { if (s.got) return; const m = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 7), PS.models.toon(['#ffd0e0', '#fff0d0', '#d0e8ff'][i % 3])); m.rotation.x = -1.2; m.position.set(s.x, -0.72, s.z); m.userData.shell = i; group.add(m); shells.push(m); });
  };

  // ---------- click interactions ----------
  function takeShell(m) {
    const G = PS.game, st = G.state, W = PS.world;
    st.shells[m.userData.shell].got = true; m.parent && m.parent.remove(m); shells = shells.filter(o => o !== m);
    G.give('shell'); G.stat('shells'); PS.ui.toast('🐚 You found a pretty seashell!'); W.burst(m.position.clone().add(new THREE.Vector3(0, 0.6, 0)), '✨', 4); PS.audio && PS.audio.sfx('coin'); G.save();
  }
  function revealTreasure() {
    const G = PS.game, st = G.state, W = PS.world; if (!treasure || st.treasure.found) return;
    st.treasure.found = true; group.remove(treasure); treasure = null;
    if (Math.random() < 0.3) { G.give('fossil'); PS.ui.toast('🦴 You dug up a Mystery Fossil! Sell it from your bag.'); }
    else G.earn(40 + Math.floor(Math.random() * 120), 'Buried treasure!');
    W.burst(new THREE.Vector3(st.treasure.x, 0.4, st.treasure.z), '💰', 8); G.stat('treasure'); G.save();
  }
  // a pet runs over and digs it up (animated); falls back to instant
  function digTreasure(p) {
    const st = PS.game.state; if (!treasure || st.treasure.found || treasure.userData.digging) return;
    const at = () => {
      if (!treasure) return; treasure.userData.digging = true;
      p.heading = Math.atan2(st.treasure.x - p.model.root.position.x, st.treasure.z - p.model.root.position.z);
      PS.anim.pose(p, 'dig', 2, { done: () => { if (treasure) treasure.userData.digging = false; revealTreasure(); p.doHappy(2); } });
      PS.ui.toast(`🕳️ ${p.d.name} is digging…`);
    };
    if (!p || !p.model || p.sp.habitat !== 'land' || p.activity) return revealTreasure();
    if (p.controlled) return at();
    p.goTo(st.treasure.x, st.treasure.z + 0.5, at);
  }
  function shakeTree(o, by) {
    const G = PS.game, st = G.state, W = PS.world;
    const key = Math.round(o.position.x) + ',' + Math.round(o.position.z);
    o.userData.shake = 0.6;
    if (st.fruitDay[key] === st.day) { PS.ui.toast('This tree has no more fruit today. 🌳'); return; }
    st.fruitDay[key] = st.day; const g = Math.random() < 0.5 ? 'apple' : 'fruit_medley'; G.give(g, 2);
    PS.ui.toast(`🍎 ${by ? by.d.name + ' shook' : 'You shook'} the tree: 2× ${PS.ITEMS[g].name}!`);
    // fruit actually falls out of the canopy
    if (PS.anim) for (let i = 0; i < 4; i++) setTimeout(() => PS.anim.bits(o.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.6, 2.6, (Math.random() - 0.5) * 1.6)), i % 2 ? '#e8403a' : '#ffb020', 1, { vel: new THREE.Vector3(0, -0.5, 0), spread: 0.4, size: 0.12, life: 3, gravity: 9 }), i * 120);
    G.stat('fruit'); G.save();
  }

  PS.interact = function (x, y) {
    const G = PS.game, st = G.state, W = PS.world;
    // decor edit
    const dh = W.raycast(x, y, W.decorObjects());
    if (dh.length && dh[0].object.userData.decorRoot) { PS.ui.decorMenu(dh[0].object.userData.decorRoot.userData.decorIndex); return true; }
    // shells
    const sh = W.raycast(x, y, shells);
    if (sh.length) { takeShell(sh[0].object); return true; }
    // treasure: click near the X — your selected pet digs it up
    const gp = W.groundPoint(x, y);
    if (treasure && gp && Math.hypot(gp.x - st.treasure.x, gp.z - st.treasure.z) < 1.2) { digTreasure(G.active()); return true; }
    // fruit trees
    const th = W.raycast(x, y, W.trees);
    if (th.length) {
      let o = th[0].object; while (o && !o.userData.tree) o = o.parent;
      if (o) { shakeTree(o); return true; }
    }
    return false;
  };

  // walk mode: what can the pet interact with at (x, z)?
  PS.findNear = function (x, z, reach, p) {
    const st = PS.game.state, W = PS.world;
    const s = shells.find(m => Math.hypot(m.position.x - x, m.position.z - z) < reach + 0.3);
    if (s) return { label: 'Pick up the seashell', run: () => { PS.anim.pose(p, 'bow', 0.6); takeShell(s); } };
    if (treasure && !st.treasure.found && Math.hypot(st.treasure.x - x, st.treasure.z - z) < reach + 0.4) return { label: 'Dig here!', run: () => digTreasure(p) };
    const tr = (W.trees || []).find(o => Math.hypot(o.position.x - x, o.position.z - z) < reach + 0.6);
    if (tr) {
      if (p.sp.climber) return { label: 'Climb the tree', run: () => { PS.walkMode.climb(p, tr.position.x, tr.position.z); shakeTree(tr, p); } };
      return { label: 'Bump the tree', run: () => { PS.anim.pose(p, 'pounce', 0.5, { power: 3 }); setTimeout(() => shakeTree(tr, p), 300); } };
    }
    return null;
  };

  // ---------- per frame ----------
  let shootT = 10;
  Wx.update = function (dt, t) {
    if (!group || PS.world.mode !== 'island') return;
    const W = PS.world, h = W.timeOfDay, night = W.isNight(), dusk = h > 18 || h < 6.5;
    const nightK = U.clamp(h > 12 ? (h - 18.5) / 2 : (5.5 - h) / 1.5, 0, 1);
    stars.material.opacity = Wx.kind === 'sun' || Wx.kind === 'rainbow' ? nightK : nightK * 0.2;
    moon.visible = nightK > 0.1;
    if (Wx.kind === 'rain' || Wx.kind === 'snow') { W.scene.background.lerp(new THREE.Color(Wx.kind === 'rain' ? '#6a7a8a' : '#c8d4e0'), 0.55); if (W.scene.fog) { W.scene.fog.near = 25; W.scene.fog.far = 80; } }
    else if (W.scene.fog) { W.scene.fog.near = 45; W.scene.fog.far = 120; }
    const motion = !PS.ui.reduceMotion;
    [[rain, 22], [snow, 2.2]].forEach(([p, sp]) => {
      if (!p || !p.visible || !motion) return; const a = p.geometry.attributes.position.array;
      for (let i = 1; i < a.length; i += 3) { a[i] -= sp * dt; if (sp < 5) a[i - 1] += Math.sin(t + i) * dt * 0.3; if (a[i] < 0) a[i] = 25; }
      p.geometry.attributes.position.needsUpdate = true;
    });
    if (flies) { flies.visible = dusk && Wx.kind !== 'snow'; flies.material.opacity = 0.5 + Math.sin(t * 4) * 0.4; flies.rotation.y += dt * 0.05; }
    butterflies.forEach(b => {
      b.visible = !night && Wx.kind !== 'rain' && Wx.kind !== 'snow'; if (!b.visible) return;
      const u = b.userData; u.ph += dt;
      b.position.set(u.p.x + Math.sin(u.ph * 0.4) * 4, 0.9 + Math.sin(u.ph * 1.3) * 0.4, u.p.z + Math.cos(u.ph * 0.3) * 4);
      b.rotation.y = -u.ph * 0.4; const f = Math.sin(u.ph * 18) * 0.9; u.l.rotation.z = f; u.r.rotation.z = -f;
    });
    gulls.forEach(g => { const u = g.userData; u.ph += dt * 0.15; g.position.set(Math.cos(u.ph) * u.rad, u.h + Math.sin(u.ph * 3) * 0.8, Math.sin(u.ph) * u.rad); g.rotation.y = -u.ph; const f = Math.sin(t * 4 + u.rad) * 0.4; u.wl.rotation.z = f; u.wr.rotation.z = -f; });
    if (treasure) { treasure.userData.sp.rotation.y += dt * 2; treasure.userData.sp.position.y = 0.4 + Math.sin(t * 3) * 0.08; }
    W.trees.forEach(tr => { if (tr.userData.shake > 0) { tr.userData.shake -= dt; tr.rotation.z += Math.sin(t * 50) * 0.04 * tr.userData.shake; } });
    // shooting stars on clear nights
    if (night && Wx.kind !== 'rain' && Wx.kind !== 'snow' && motion) {
      shootT -= dt;
      if (shootT < 0 && !shooting) {
        shootT = 25 + Math.random() * 40;
        shooting = new THREE.Mesh(new THREE.BoxGeometry(6, 0.15, 0.15), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, fog: false }));
        shooting.position.set(-40 + Math.random() * 30, 45, -60); shooting.rotation.z = -0.3; shooting.userData.life = 1.5; group.add(shooting);
        if (PS.game.state && PS.game.state.mode !== 'vet') { PS.game.give('star_frag'); PS.ui.toast('🌠 A shooting star! You make a wish… and find a Star Fragment!'); PS.game.stat('stars'); }
      }
    }
    if (shooting) { shooting.position.x += dt * 50; shooting.position.y -= dt * 15; shooting.userData.life -= dt; shooting.material.opacity = shooting.userData.life; if (shooting.userData.life <= 0) { group.remove(shooting); shooting.geometry.dispose(); shooting = null; } }
  };

  PS.bus.on('world:rebuilt', () => Wx.build());
  PS.bus.on('day:new', d => { Wx.roll(d); Wx.buildFinds(); PS.ui.toast(`🌅 Day ${d}! Today is ${Wx.label()}.`); });
  PS.bus.on('game:started', () => { if (PS.game.state) Wx.roll(PS.game.state.day); Wx.buildFinds(); });
})();
