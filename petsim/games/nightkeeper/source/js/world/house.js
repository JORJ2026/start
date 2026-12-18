// Night Keeper — the house (procedural environment)
(function (NK) {
  'use strict';
  const U = NK.U, T = NK.Tex;
  const WALL_H = 2.8, WT = 0.18;

  // box with world-scaled UVs so textures don't stretch
  function boxUV(w, h, d, scale) {
    const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv; scale = scale || 2;
    const spans = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * spans[f][0] / scale, uv.getY(i) * spans[f][1] / scale); }
    return g;
  }
  function planeUV(w, h, scale) { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / scale, uv.getY(i) * h / scale); return g; }

  NK.House = {
    build(scene, gfx) {
      const W = { colliders: [], interactables: [], lights: {}, rooms: {}, doors: [], spots: {}, perches: [], hiding: {}, flickers: [], tick: [] };
      const ts = Math.min(1024, gfx.tex);
      const shadow = gfx.shadows;
      const mk = (kind, rough, bumpS, repeatScale) => { const t = T.surface(kind, ts); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: bumpS || 0.02, roughness: rough || 0.85 }); };
      const mat = {
        wall: mk('wallpaper', 0.9, 0.01), wall2: mk('wallpaper2', 0.9, 0.01), wall3: mk('wallpaper3', 0.9, 0.01), wood: mk('wood', 0.7, 0.03), tile: mk('tile', 0.4, 0.02),
        ceiling: mk('ceiling', 0.95, 0.02), carpet: mk('carpet', 1, 0.05), fabric: mk('fabric', 0.95, 0.03), dark: mk('darkwood', 0.6, 0.02), metal: mk('metal', 0.4, 0.01), grass: mk('grass', 1, 0.05),
        white: new THREE.MeshStandardMaterial({ color: 0xbab4a6, roughness: 0.5 }), black: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 }),
        glass: new THREE.MeshStandardMaterial({ color: 0x223040, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.25 }),
        water: new THREE.MeshStandardMaterial({ color: 0x2a5a60, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.35, emissive: 0x08262a, emissiveIntensity: 0.6 }),
        bulb: new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd890, emissiveIntensity: 1.2 }),
        shade: new THREE.MeshStandardMaterial({ color: 0xc9b48a, emissive: 0x6a5020, emissiveIntensity: 0.4, roughness: 0.9, side: THREE.DoubleSide })
      };
      W.mat = mat;
      const add = (geo, m, x, y, z, opts) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (shadow) { o.castShadow = !(opts && opts.noCast); o.receiveShadow = true; } scene.add(o); return o; };
      const collide = (x1, z1, x2, z2, tag) => W.colliders.push({ minX: Math.min(x1, x2), maxX: Math.max(x1, x2), minZ: Math.min(z1, z2), maxZ: Math.max(z1, z2), tag });
      const solid = (w, h, d, m, x, y, z, opts) => { const o = add(boxUV(w, h, d, (opts && opts.uv) || 1.5), m, x, y, z, opts); if (!(opts && opts.walk)) collide(x - w / 2, z - d / 2, x + w / 2, z + d / 2); return o; };

      // ---------------- rooms ----------------
      W.rooms = {
        living: { name: 'Living Room', x1: -8, x2: 0, z1: -6, z2: 1, floor: 'wood' },
        study: { name: 'Study', x1: -8, x2: 0, z1: 1, z2: 6, floor: 'wood' },
        kitchen: { name: 'Kitchen', x1: 0, x2: 8, z1: -6, z2: 0, floor: 'tile' },
        bedroom: { name: 'Bedroom', x1: 0, x2: 8, z1: 0, z2: 6, floor: 'wood' }
      };
      W.doors = [
        { a: 'living', b: 'kitchen', x: 0, z: -2.6, axis: 'x' },
        { a: 'living', b: 'study', x: -4, z: 1, axis: 'z' },
        { a: 'kitchen', b: 'bedroom', x: 3.6, z: 0, axis: 'z' },
        { a: 'study', b: 'bedroom', x: 0, z: 3.4, axis: 'x' }
      ];
      W.roomAt = (x, z) => { for (const k in W.rooms) { const r = W.rooms[k]; if (x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) return k; } return null; };
      W.randomPointIn = (room, margin) => { const r = W.rooms[room]; margin = margin || 0.8; for (let i = 0; i < 30; i++) { const x = U.lerp(r.x1 + margin, r.x2 - margin, Math.random()), z = U.lerp(r.z1 + margin, r.z2 - margin, Math.random()); if (!W.blocked(x, z, 0.25)) return new THREE.Vector3(x, 0, z); } return new THREE.Vector3((r.x1 + r.x2) / 2, 0, (r.z1 + r.z2) / 2); };
      W.blocked = (x, z, r) => W.colliders.some(c => x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ);
      W.path = (fromRoom, toRoom) => { // BFS over rooms → list of door waypoints
        if (fromRoom === toRoom || !fromRoom || !toRoom) return [];
        const prev = { [fromRoom]: null }; const q = [fromRoom];
        while (q.length) { const r = q.shift(); if (r === toRoom) break; W.doors.forEach(d => { const n = d.a === r ? d.b : d.b === r ? d.a : null; if (n && !(n in prev)) { prev[n] = { r, d }; q.push(n); } }); }
        const out = []; let cur = toRoom; while (prev[cur]) { const { r, d } = prev[cur]; out.unshift({ door: d, from: r, to: cur }); cur = r; }
        return out.map(s => { const d = s.door; const R0 = W.rooms[s.from]; const before = new THREE.Vector3(d.x, 0, d.z), after = new THREE.Vector3(d.x, 0, d.z);
          if (d.axis === 'x') { const dir = (W.rooms[s.to].x1 + W.rooms[s.to].x2) / 2 > d.x ? 1 : -1; before.x -= dir * 0.7; after.x += dir * 0.7; } else { const dir = (W.rooms[s.to].z1 + W.rooms[s.to].z2) / 2 > d.z ? 1 : -1; before.z -= dir * 0.7; after.z += dir * 0.7; }
          return [before, after]; }).flat();
      };

      // floors
      Object.entries(W.rooms).forEach(([k, r]) => {
        const w = r.x2 - r.x1, d = r.z2 - r.z1;
        const f = add(planeUV(w, d, r.floor === 'tile' ? 2.4 : 3), r.floor === 'tile' ? mat.tile : mat.wood, (r.x1 + r.x2) / 2, 0, (r.z1 + r.z2) / 2, { noCast: true });
        f.rotation.x = -Math.PI / 2;
      });
      const ceil = add(planeUV(16.4, 12.4, 3), mat.ceiling, 0, WALL_H, 0); ceil.rotation.x = Math.PI / 2;
      const roof = add(new THREE.BoxGeometry(17, 0.2, 13), mat.dark, 0, WALL_H + 0.11, 0);

      // ---------------- walls ----------------
      // axis-aligned wall from a→b, with openings: {from,to,type:'door'|'window'}
      function wall(x1, z1, x2, z2, openings, m) {
        const alongX = z1 === z2; const len = alongX ? Math.abs(x2 - x1) : Math.abs(z2 - z1); const start = alongX ? Math.min(x1, x2) : Math.min(z1, z2);
        const ops = (openings || []).slice().sort((a, b) => a.from - b.from);
        let cur = start;
        const piece = (a, b, y0, y1, isCollider) => {
          if (b - a < 0.01) return; const mid = (a + b) / 2, l = b - a, h = y1 - y0;
          const g = alongX ? boxUV(l, h, WT, 2) : boxUV(WT, h, l, 2);
          const x = alongX ? mid : x1, z = alongX ? z1 : mid;
          add(g, m, x, y0 + h / 2, z);
          if (isCollider) collide(alongX ? a : x1 - WT / 2, alongX ? z1 - WT / 2 : a, alongX ? b : x1 + WT / 2, alongX ? z1 + WT / 2 : b);
        };
        ops.forEach(o => {
          piece(cur, o.from, 0, WALL_H, true);
          if (o.type === 'door') piece(o.from, o.to, 2.15, WALL_H, false);
          else {
            piece(o.from, o.to, 0, 0.9, true); piece(o.from, o.to, 2.0, WALL_H, false);
            const mid = (o.from + o.to) / 2, l = o.to - o.from;
            const glass = add(new THREE.PlaneGeometry(l, 1.1), mat.glass, alongX ? mid : x1, 1.45, alongX ? z1 : mid, { noCast: true });
            if (!alongX) glass.rotation.y = Math.PI / 2;
            // frame cross
            const fr1 = add(alongX ? new THREE.BoxGeometry(l, 0.05, 0.08) : new THREE.BoxGeometry(0.08, 0.05, l), mat.dark, alongX ? mid : x1, 1.45, alongX ? z1 : mid);
            const fr2 = add(alongX ? new THREE.BoxGeometry(0.05, 1.1, 0.08) : new THREE.BoxGeometry(0.08, 1.1, 0.05), mat.dark, alongX ? mid : x1, 1.45, alongX ? z1 : mid);
            W.windows = W.windows || []; W.windows.push({ x: alongX ? mid : x1, z: alongX ? z1 : mid, alongX, outward: alongX ? Math.sign(z1) : Math.sign(x1) });
          }
          cur = o.to;
        });
        piece(cur, start + len, 0, WALL_H, true);
      }
      // exterior
      wall(-8, -6, 8, -6, [{ from: -7, to: -5.8, type: 'window' }, { from: 4, to: 5.4, type: 'window' }], mat.wall);
      wall(-8, 6, 8, 6, [{ from: -5.8, to: -4.4, type: 'window' }, { from: 2.4, to: 3.8, type: 'window' }], mat.wall2);
      wall(-8, -6, -8, 6, [{ from: -4.9, to: -3.6, type: 'window' }, { from: 3, to: 4.3, type: 'window' }], mat.wall);
      wall(8, -6, 8, 6, [{ from: 2.5, to: 3.8, type: 'window' }], mat.wall3);
      // interior
      wall(0, -6, 0, 6, [{ from: -3.2, to: -2.0, type: 'door' }, { from: 2.8, to: 4.0, type: 'door' }], mat.wall);
      wall(-8, 1, 0, 1, [{ from: -4.6, to: -3.4, type: 'door' }], mat.wall);
      wall(0, 0, 8, 0, [{ from: 3.0, to: 4.2, type: 'door' }], mat.wall3);
      // door frames
      W.doors.forEach(d => { const fm = mat.dark; if (d.axis === 'x') { add(new THREE.BoxGeometry(0.26, 2.15, 0.08), fm, d.x, 1.075, d.z - 0.62); add(new THREE.BoxGeometry(0.26, 2.15, 0.08), fm, d.x, 1.075, d.z + 0.62); } else { add(new THREE.BoxGeometry(0.08, 2.15, 0.26), fm, d.x - 0.62, 1.075, d.z); add(new THREE.BoxGeometry(0.08, 2.15, 0.26), fm, d.x + 0.62, 1.075, d.z); } });
      // baseboards
      Object.values(W.rooms).forEach(r => { [[r.x1, r.z1, r.x2, r.z1], [r.x1, r.z2, r.x2, r.z2]].forEach(([a, z, b]) => add(new THREE.BoxGeometry(b - a, 0.12, 0.04), mat.dark, (a + b) / 2, 0.06, z + (z === r.z1 ? 0.11 : -0.11), { noCast: true })); });

      // front door (closed, knocks) & basement door
      const frontDoor = add(boxUV(1.0, 2.1, 0.08, 1), mat.dark, -4, 1.05, -5.86); add(new THREE.SphereGeometry(0.04, 8, 6), mat.metal, -3.65, 1.0, -5.8);
      W.spots.frontDoor = new THREE.Vector3(-4, 1.2, -5.7);
      const baseDoor = add(boxUV(0.08, 2.1, 1.0, 1), mat.dark, 7.86, 1.05, -3.5); add(new THREE.SphereGeometry(0.04, 8, 6), mat.metal, 7.8, 1.0, -3.15);
      W.spots.basement = new THREE.Vector3(7.6, 1.2, -3.5);
      W.interactables.push({ mesh: frontDoor, label: () => 'Front door (locked)', action: (g) => { NK.UI.toast('It’s locked. You don’t want to open it at night anyway.'); } });
      W.interactables.push({ mesh: baseDoor, label: () => 'Basement door', action: (g) => { NK.Audio.play('creak', W.spots.basement); NK.UI.toast('Locked from the other side. Something breathes behind it.'); g.sanity -= 4; } });

      // ---------------- lights ----------------
      const lampDefs = { living: [-6.9, -4.9], kitchen: [4, -3], bedroom: [7.5, 1.6], study: [-6.6, 5.2] };
      Object.entries(lampDefs).forEach(([room, [x, z]]) => {
        const ceilingLamp = room === 'kitchen';
        const y = ceilingLamp ? 2.45 : 1.55;
        const L = new THREE.PointLight(0xffc98a, 0, ceilingLamp ? 12 : 11, 1.6); L.position.set(x, y, z);
        if (gfx.lampShadows && shadow) { L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.004; L.shadow.camera.near = 0.2; }
        scene.add(L);
        const bulb = add(new THREE.SphereGeometry(0.06, 12, 8), mat.bulb.clone(), x, y, z, { noCast: true });
        let shadeM;
        if (ceilingLamp) { shadeM = add(new THREE.ConeGeometry(0.35, 0.3, 16, 1, true), mat.shade.clone(), x, y + 0.1, z, { noCast: true }); add(new THREE.CylinderGeometry(0.01, 0.01, 0.25, 4), mat.black, x, y + 0.38, z); }
        else { shadeM = add(new THREE.CylinderGeometry(0.15, 0.25, 0.3, 16, 1, true), mat.shade.clone(), x, y + 0.05, z, { noCast: true }); add(new THREE.CylinderGeometry(0.015, 0.02, y - 0.1, 6), mat.metal, x, (y - 0.1) / 2, z); add(new THREE.CylinderGeometry(0.15, 0.18, 0.04, 12), mat.metal, x, 0.02, z); collide(x - 0.2, z - 0.2, x + 0.2, z + 0.2); }
        W.lights[room] = { light: L, bulb, shade: shadeM, on: false, base: ceilingLamp ? 1.7 : 1.5, flicker: 0, room };
      });
      // switches near doors
      const switchPos = { living: [-0.12, 1.3, -1.6, Math.PI / 2], kitchen: [0.12, 1.3, -1.6, -Math.PI / 2], bedroom: [4.5, 1.3, 0.12, 0], study: [-3.0, 1.3, 1.12, 0] };
      Object.entries(switchPos).forEach(([room, [x, y, z, ry]]) => {
        const sw = add(new THREE.BoxGeometry(0.08, 0.12, 0.02), mat.white, x, y, z, { noCast: true }); sw.rotation.y = ry;
        W.interactables.push({ mesh: sw, label: () => `${W.lights[room].on ? 'Turn off' : 'Turn on'} ${W.rooms[room].name} light`, action: (g) => { if (g.power === false) { NK.UI.toast('The power is out. Find the fuse box in the kitchen.'); NK.Audio.play('click', sw.position); return; } W.setLight(room, !W.lights[room].on); NK.Audio.play('click', sw.position); g.onLights && g.onLights(room); } });
      });
      W.setLight = (room, on) => { const l = W.lights[room]; l.on = on; };
      W.updateLights = (dt, power) => {
        Object.values(W.lights).forEach(l => {
          let target = l.on && power !== false ? l.base : 0;
          if (l.flicker > 0) { l.flicker -= dt; target *= Math.random() < 0.5 ? 0.05 : 1; }
          l.light.intensity = U.damp(l.light.intensity, target, 25, dt);
          const k = l.light.intensity / l.base;
          l.bulb.material.emissiveIntensity = 0.05 + k * 2.2; l.shade.material.emissiveIntensity = 0.02 + k * 0.6;
        });
      };
      // moon
      const moon = new THREE.DirectionalLight(0x6f86c0, shadow ? 0.55 : 0.12); moon.position.set(-14, 9, -10);
      if (shadow) { moon.castShadow = true; moon.shadow.mapSize.set(gfx.shadowSize, gfx.shadowSize); const c = moon.shadow.camera; c.left = -12; c.right = 12; c.top = 12; c.bottom = -12; c.near = 1; c.far = 50; moon.shadow.bias = -0.0015; moon.shadow.normalBias = 0.02; }
      scene.add(moon); scene.add(moon.target);
      W.moon = moon;
      const hemi = new THREE.HemisphereLight(0x3a4466, 0x0a0806, 0.24); scene.add(hemi); W.hemi = hemi;

      // ---------------- outside ----------------
      const ground = add(planeUV(120, 120, 6), mat.grass, 0, -0.01, 0, { noCast: true }); ground.rotation.x = -Math.PI / 2;
      const barkM = new THREE.MeshStandardMaterial({ color: 0x1c1610, roughness: 1 }), leafM = new THREE.MeshStandardMaterial({ color: 0x0c140c, roughness: 1 });
      const rr = U.rng('trees');
      for (let i = 0; i < 46; i++) {
        const a = rr() * Math.PI * 2, d = 13 + rr() * 22; const x = Math.cos(a) * d, z = Math.sin(a) * d; const h = 5 + rr() * 7;
        add(new THREE.CylinderGeometry(0.12, 0.3, h, 6), barkM, x, h / 2, z);
        for (let k = 0; k < 3; k++) add(new THREE.ConeGeometry(1.8 - k * 0.45, 2.6, 7), leafM, x, h * 0.55 + k * 1.3, z);
      }
      const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(2.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xd8dcf0, fog: false })); moonDisc.position.set(-70, 45, -55); scene.add(moonDisc);

      // ---------------- furniture ----------------
      // LIVING
      const rug = add(planeUV(3.4, 2.6, 3.4), mat.carpet, -4.6, 0.005, -2.6, { noCast: true }); rug.rotation.x = -Math.PI / 2; rug.material = mat.carpet; rug.geometry = new THREE.PlaneGeometry(3.4, 2.6);
      // couch
      solid(0.95, 0.42, 2.3, mat.fabric, -7.35, 0.21, -2.6); add(boxUV(0.25, 0.55, 2.3, 1), mat.fabric, -7.72, 0.68, -2.6);
      add(boxUV(0.95, 0.6, 0.22, 1), mat.fabric, -7.35, 0.4, -3.85); add(boxUV(0.95, 0.6, 0.22, 1), mat.fabric, -7.35, 0.4, -1.35);
      for (let i = 0; i < 3; i++) add(boxUV(0.7, 0.14, 0.7, 1), mat.fabric, -7.25, 0.49, -3.3 + i * 0.72);
      // coffee table
      solid(0.7, 0.05, 1.2, mat.dark, -5.7, 0.42, -2.6); [[-0.3, -0.55], [0.3, -0.55], [-0.3, 0.55], [0.3, 0.55]].forEach(([a, b]) => add(new THREE.BoxGeometry(0.05, 0.4, 0.05), mat.dark, -5.7 + a, 0.2, -2.6 + b));
      // TV
      solid(0.5, 0.55, 1.6, mat.dark, -0.4, 0.275, -4.6);
      add(new THREE.BoxGeometry(0.4, 0.45, 0.6), mat.black, -0.45, 0.78, -4.6);
      const staticTex = T.staticTex(); staticTex.userData.update();
      const tvScreen = add(new THREE.PlaneGeometry(0.48, 0.36), new THREE.MeshBasicMaterial({ color: 0x050505, map: staticTex }), -0.66, 0.79, -4.6, { noCast: true }); tvScreen.rotation.y = -Math.PI / 2;
      W.tv = { screen: tvScreen, tex: staticTex, on: false, light: new THREE.PointLight(0x9fb4ff, 0, 4, 2) }; W.tv.light.position.set(-1.0, 0.9, -4.6); scene.add(W.tv.light);
      W.interactables.push({ mesh: tvScreen, label: () => W.tv.on ? 'Turn off TV' : 'Turn on TV', action: () => { W.tv.on = !W.tv.on; NK.Audio.play('click', tvScreen.position); if (W.tv.on) NK.Audio.play('static', tvScreen.position, 1.2); } });
      W.tick.push((dt) => { if (W.tv.on) { if (Math.random() < 0.5) W.tv.tex.userData.update(); W.tv.screen.material.color.setHex(0xffffff); W.tv.light.intensity = 0.4 + Math.random() * 0.4; } else { W.tv.screen.material.color.setHex(0x050505); W.tv.light.intensity = 0; } });
      // bookshelf
      const shelf = (x, z, rotY, w) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
        const parts = [[w, 0.04, 0.35, 0, 0.02], [w, 0.04, 0.35, 0, 2.0], [0.04, 2.0, 0.35, -w / 2, 1.0], [0.04, 2.0, 0.35, w / 2, 1.0], [w, 2.0, 0.02, 0, 1.0, -0.17]];
        parts.forEach(([a, b, c, px, py, pz]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), mat.dark); m.position.set(px, py, pz || 0); if (shadow) { m.castShadow = m.receiveShadow = true; } g.add(m); });
        const br = U.rng('books' + x + z);
        for (let s = 0; s < 4; s++) { const y = 0.06 + s * 0.48; const sh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, 0.33), mat.dark); sh.position.y = y; g.add(sh); let bx = -w / 2 + 0.04;
          while (bx < w / 2 - 0.08) { const bw = 0.03 + br() * 0.05, bh = 0.25 + br() * 0.17; const book = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.24), new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(br(), 0.35, 0.12 + br() * 0.15), roughness: 0.8 })); book.position.set(bx + bw / 2, y + bh / 2 + 0.015, 0); book.rotation.z = br() < 0.1 ? 0.2 : 0; g.add(book); bx += bw + 0.005; } }
        const cw = Math.abs(Math.cos(rotY)) > 0.5; collide(x - (cw ? w / 2 : 0.2), z - (cw ? 0.2 : w / 2), x + (cw ? w / 2 : 0.2), z + (cw ? 0.2 : w / 2)); };
      shelf(-2.2, -5.75, 0, 1.4);
      // grandfather clock
      solid(0.45, 2.1, 0.3, mat.dark, -7.6, 1.05, 0.55); const face = add(new THREE.CircleGeometry(0.15, 20), mat.white, -7.44, 1.75, 0.55, { noCast: true }); face.rotation.y = Math.PI / 2;
      const pend = new THREE.Group(); pend.position.set(-7.43, 1.5, 0.55); scene.add(pend); const pm = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.6, 4), mat.metal); pm.position.y = -0.3; pend.add(pm); const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 16), mat.metal); bob.rotation.z = Math.PI / 2; bob.position.y = -0.6; pend.add(bob);
      W.clock = { pend, t: 0, stopped: false, pos: new THREE.Vector3(-7.4, 1.5, 0.55) };
      W.tick.push((dt) => { if (W.clock.stopped) return; W.clock.t += dt; pend.rotation.x = Math.sin(W.clock.t * Math.PI) * 0.18; if (Math.floor(W.clock.t) !== Math.floor(W.clock.t - dt)) NK.Audio.play('tick', W.clock.pos); });
      // aquarium
      const AX = -5.6; solid(1.3, 0.8, 0.55, mat.dark, AX, 0.4, 0.55);
      const tank = add(new THREE.BoxGeometry(1.2, 0.6, 0.45), mat.glass, AX, 1.1, 0.55, { noCast: true }); const water = add(new THREE.BoxGeometry(1.16, 0.52, 0.41), mat.water, AX, 1.08, 0.55, { noCast: true });
      add(new THREE.BoxGeometry(1.16, 0.04, 0.41), new THREE.MeshStandardMaterial({ color: 0x8a7a5a, roughness: 1 }), AX, 0.82, 0.55);
      for (let i = 0; i < 7; i++) { const p = add(new THREE.ConeGeometry(0.02, 0.2 + Math.random() * 0.2, 5), new THREE.MeshStandardMaterial({ color: 0x2a5a2a, roughness: .8 }), AX - 0.5 + i * 0.16, 0.95, 0.5 + (Math.random() - 0.5) * 0.25, { noCast: true }); p.rotation.z = (Math.random() - 0.5) * 0.3; }
      const tankLight = new THREE.PointLight(0x4ab8d8, 0.35, 2.5, 2); tankLight.position.set(AX, 1.45, 0.55); scene.add(tankLight);
      W.tank = { min: new THREE.Vector3(AX - 0.52, 0.88, 0.38), max: new THREE.Vector3(AX + 0.52, 1.3, 0.72), center: new THREE.Vector3(AX, 1.1, 0.55), light: tankLight, water };
      W.spots.tank = new THREE.Vector3(AX, 1.1, -0.1);
      // armchair living
      solid(0.85, 0.42, 0.85, mat.fabric, -2.2, 0.21, -1.0); add(boxUV(0.85, 0.6, 0.2, 1), mat.fabric, -2.2, 0.72, -0.62);

      // KITCHEN
      for (let x = 0.9; x < 6.8; x += 0.62) { const isStove = Math.abs(x - 2.76) < 0.3, isSink = Math.abs(x - 4.62) < 0.3; solid(0.6, 0.88, 0.62, isStove ? mat.black : mat.white, x, 0.44, -5.65); add(new THREE.BoxGeometry(0.62, 0.04, 0.64), mat.dark, x, 0.9, -5.65); }
      const stove = add(new THREE.BoxGeometry(0.56, 0.02, 0.56), mat.black, 2.76, 0.93, -5.65); for (let i = 0; i < 4; i++) add(new THREE.TorusGeometry(0.07, 0.01, 6, 16), mat.metal, 2.62 + (i % 2) * 0.28, 0.945, -5.78 + Math.floor(i / 2) * 0.26).rotation.x = Math.PI / 2;
      const pot = add(new THREE.CylinderGeometry(0.12, 0.1, 0.14, 16), mat.metal, 2.62, 1.02, -5.52);
      W.spots.stove = new THREE.Vector3(2.76, 1.0, -5.3);
      W.interactables.push({ mesh: stove, extra: [pot], label: () => 'Cook (recipe book)', action: (g) => NK.UI.open('recipes', { atStove: true }) });
      const sink = add(new THREE.BoxGeometry(0.45, 0.05, 0.4), mat.metal, 4.62, 0.93, -5.6); add(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 6), mat.metal, 4.62, 1.08, -5.85);
      W.interactables.push({ mesh: sink, label: () => 'Sink: refill the water bowl', action: (g) => g.refillWater() });
      // upper cabinets
      for (let x = 0.9; x < 6.8; x += 0.62) { if (Math.abs(x - 2.76) < 0.3) continue; add(new THREE.BoxGeometry(0.6, 0.7, 0.35), mat.white, x, 1.9, -5.78); }
      // fridge
      solid(0.85, 1.9, 0.75, mat.white, 7.45, 0.95, -5.5); add(new THREE.BoxGeometry(0.02, 0.5, 0.04), mat.metal, 7.05, 1.2, -5.1);
      // table
      solid(1.6, 0.05, 1.0, mat.dark, 4.2, 0.76, -2.7); [[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]].forEach(([a, b]) => add(new THREE.BoxGeometry(0.06, 0.74, 0.06), mat.dark, 4.2 + a, 0.37, -2.7 + b));
      [[-0.5, -0.75], [0.5, -0.75], [-0.5, 0.75], [0.5, 0.75]].forEach(([a, b]) => { add(new THREE.BoxGeometry(0.42, 0.04, 0.42), mat.dark, 4.2 + a, 0.46, -2.7 + b); add(new THREE.BoxGeometry(0.42, 0.5, 0.04), mat.dark, 4.2 + a, 0.72, -2.7 + b + Math.sign(b) * 0.2); collide(4.2 + a - 0.2, -2.7 + b - 0.2, 4.2 + a + 0.2, -2.7 + b + 0.2); });
      // pet bowls
      const bowlM = new THREE.MeshStandardMaterial({ color: 0x7a2a2a, roughness: 0.4 }), bowlM2 = new THREE.MeshStandardMaterial({ color: 0x2a4a7a, roughness: 0.4 });
      const foodBowl = add(new THREE.CylinderGeometry(0.13, 0.1, 0.07, 18), bowlM, 1.0, 0.035, -0.6); const waterBowl = add(new THREE.CylinderGeometry(0.13, 0.1, 0.07, 18), bowlM2, 1.4, 0.035, -0.6);
      const foodFill = add(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16), new THREE.MeshStandardMaterial({ color: 0x5a3a1a, roughness: 1 }), 1.0, 0.06, -0.6, { noCast: true });
      const waterFill = add(new THREE.CylinderGeometry(0.11, 0.11, 0.01, 16), mat.water, 1.4, 0.06, -0.6, { noCast: true });
      W.bowls = { food: foodBowl, water: waterBowl, foodFill, waterFill, foodPos: new THREE.Vector3(1.0, 0, -0.85), waterPos: new THREE.Vector3(1.4, 0, -0.85) };
      W.interactables.push({ mesh: foodBowl, extra: [foodFill], label: () => 'Food bowl: fill with food', action: (g) => NK.UI.open('feedbowl') });
      W.interactables.push({ mesh: waterBowl, extra: [waterFill], label: () => 'Water bowl: refill', action: (g) => g.refillWater() });
      // fuse box
      const fuse = add(new THREE.BoxGeometry(0.06, 0.5, 0.35), mat.metal, 7.9, 1.5, -1.4); W.spots.fuse = fuse.position.clone();
      W.interactables.push({ mesh: fuse, label: (g) => g.power === false ? 'Reset the fuse box' : 'Fuse box', action: (g) => g.resetPower() });

      // BEDROOM
      solid(1.7, 0.5, 2.1, mat.dark, 6.95, 0.25, 3.6); const mattress = add(boxUV(1.6, 0.2, 2.0, 1), mat.white, 6.95, 0.6, 3.6); add(boxUV(0.08, 1.1, 1.8, 1), mat.dark, 7.9, 0.55, 3.6);
      const pillow = add(M_ell(0.3, 0.08, 0.2), mat.white, 7.45, 0.75, 3.6); const blanket = add(boxUV(1.62, 0.06, 1.3, 1), mat.fabric, 6.8, 0.72, 3.6);
      W.interactables.push({ mesh: mattress, extra: [blanket, pillow], label: () => 'Bed: rest until dawn', action: (g) => g.trySleep() });
      solid(0.45, 0.55, 0.45, mat.dark, 7.55, 0.275, 1.65);
      // desk + laptop
      solid(1.3, 0.05, 0.65, mat.dark, 1.1, 0.75, 5.5); [[-0.6, -0.28], [0.6, -0.28], [-0.6, 0.28], [0.6, 0.28]].forEach(([a, b]) => add(new THREE.BoxGeometry(0.05, 0.74, 0.05), mat.dark, 1.1 + a, 0.37, 5.5 + b));
      const lapBase = add(new THREE.BoxGeometry(0.36, 0.02, 0.25), mat.black, 1.1, 0.79, 5.45);
      const lapScreen = add(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshBasicMaterial({ color: 0x5a8ac8 }), 1.1, 0.92, 5.6, { noCast: true }); lapScreen.rotation.y = Math.PI; lapScreen.rotation.x = -0.25;
      const lapLight = new THREE.PointLight(0x7aa0e0, 0.35, 2.2, 2); lapLight.position.set(1.1, 1.0, 5.3); scene.add(lapLight);
      W.interactables.push({ mesh: lapScreen, extra: [lapBase], label: () => 'Laptop: Pet Store & Vet line', action: (g) => NK.UI.open('store') });
      solid(1.2, 2.0, 0.6, mat.dark, 4.6, 1.0, 5.65); W.spots.wardrobe = new THREE.Vector3(4.6, 1, 5.3);
      // pet bed
      const pbed = add(new THREE.TorusGeometry(0.32, 0.12, 10, 24), mat.fabric, 2.6, 0.1, 2.2); pbed.rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 20), mat.fabric, 2.6, 0.04, 2.2);
      W.spots.petBed = new THREE.Vector3(2.6, 0, 2.2);

      // STUDY
      solid(1.4, 0.05, 0.7, mat.dark, -6.6, 0.75, 5.4); [[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].forEach(([a, b]) => add(new THREE.BoxGeometry(0.05, 0.74, 0.05), mat.dark, -6.6 + a, 0.37, 5.4 + b));
      shelf(-7.75, 2.6, Math.PI / 2, 1.6);
      solid(0.85, 0.42, 0.85, mat.fabric, -2.5, 0.21, 4.9); add(boxUV(0.85, 0.6, 0.2, 1), mat.fabric, -2.5, 0.72, 5.28);
      // bird perch stand
      add(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), mat.dark, -1.2, 0.7, 2.2); add(new THREE.CylinderGeometry(0.25, 0.3, 0.05, 16), mat.dark, -1.2, 0.025, 2.2);
      const bar = add(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), mat.dark, -1.2, 1.4, 2.2); bar.rotation.z = Math.PI / 2; collide(-1.35, 2.05, -1.05, 2.35);
      W.perches = [new THREE.Vector3(-1.2, 1.42, 2.2), new THREE.Vector3(-1.45, 1.42, 2.2), new THREE.Vector3(-0.95, 1.42, 2.2), new THREE.Vector3(-6.6, 0.78, 5.4), new THREE.Vector3(-2.2, 0.44, -0.95), new THREE.Vector3(4.2, 0.79, -2.7), new THREE.Vector3(-2.2, 2.02, -5.75), new THREE.Vector3(7.55, 0.56, 1.65)];
      // medicine cabinet
      const cab = add(new THREE.BoxGeometry(0.5, 0.6, 0.15), mat.white, -0.2, 1.5, 5.5); add(new THREE.BoxGeometry(0.1, 0.25, 0.02), new THREE.MeshStandardMaterial({ color: 0xaa1a1a }), -0.2, 1.5, 5.42);
      W.interactables.push({ mesh: cab, label: () => 'Supplies cabinet (inventory)', action: () => NK.UI.open('inventory') });
      // creepy portrait in study
      const frame = add(new THREE.BoxGeometry(0.6, 0.8, 0.04), mat.dark, -4, 1.6, 5.88); const pic = add(new THREE.PlaneGeometry(0.5, 0.7), new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: 1 }), -4, 1.6, 5.85, { noCast: true }); pic.rotation.y = Math.PI;
      W.portrait = pic;

      // hiding spots (story items)
      W.hiding = {
        living: [new THREE.Vector3(-5.7, 0.47, -2.9), new THREE.Vector3(-2.2, 1.06, -5.6), new THREE.Vector3(-7.3, 0.58, -2.0), new THREE.Vector3(-2.2, 0.45, -1.05)],
        kitchen: [new THREE.Vector3(4.4, 0.8, -2.5), new THREE.Vector3(6.4, 0.94, -5.6), new THREE.Vector3(7.2, 0.05, -0.6), new THREE.Vector3(1.6, 0.94, -5.6)],
        bedroom: [new THREE.Vector3(7.55, 0.57, 1.65), new THREE.Vector3(6.4, 0.76, 3.0), new THREE.Vector3(1.4, 0.79, 5.4), new THREE.Vector3(4.6, 0.05, 4.9)],
        study: [new THREE.Vector3(-6.3, 0.79, 5.3), new THREE.Vector3(-7.6, 1.04, 2.6), new THREE.Vector3(-2.5, 0.45, 4.8), new THREE.Vector3(-0.6, 0.05, 1.6)]
      };
      // figure appearances: [position, facing yaw]
      W.figureSpots = [
        [new THREE.Vector3(-0.0, 0, 3.4), 'door'], [new THREE.Vector3(0, 0, -2.6), 'door'], [new THREE.Vector3(-4, 0, 1), 'door'], [new THREE.Vector3(3.6, 0, 0), 'door']
      ].concat((W.windows || []).map(w => [new THREE.Vector3(w.alongX ? w.x : w.x + w.outward * 1.4, 0, w.alongX ? w.z + w.outward * 1.4 : w.z), 'window']));
      W.lightCheck = (p) => { // brightness at point from lamps (0..1)
        let b = 0; Object.values(W.lights).forEach(l => { if (l.light.intensity > 0.05) { const d = l.light.position.distanceTo(p); b += l.light.intensity / l.base * U.clamp(1 - d / 6, 0, 1); } }); return U.clamp(b, 0, 1);
      };
      return W;
      function M_ell(a, b, c) { return NK.Models.ellipsoid(a, b, c, 12, 8); }
    }
  };
})(window.NK);
