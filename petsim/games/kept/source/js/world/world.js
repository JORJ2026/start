/* KEPT — the house on Hollow Lane, and the night clinic. Geometry, lights, colliders, interactables, nav graph. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const WALL_H = 2.6, WALL_T = 0.14;

  function setBoxUV(geo, w, h, d, tile) {
    const uv = geo.attributes.uv;
    for (let f = 0; f < 6; f++) {
      const su = f < 2 ? d : w, sv = f < 2 ? h : f < 4 ? d : h;
      for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * su / tile, uv.getY(i) * sv / tile); }
    }
    uv.needsUpdate = true;
  }

  class World {
    constructor(kind) {
      this.kind = kind;
      this.q = K.gfx.s;
      this.scene = new THREE.Scene();
      this.colliders = [];
      this.blockers = [];
      this.ia = []; this.iaMeshes = [];
      this.rooms = {}; this.roomLights = {}; this.lightOn = {}; this.flick = {};
      this.spots = {}; this.finds = {};
      this.habitat = {};
      this.figureSpots = [];
      this.disposables = [];
      this.mats = {};
      this.t = 0;
      this.tvOn = false;
      if (kind === 'clinic') this.buildClinic(); else this.buildHouse();
      this.buildFigure();
    }

    /* ---------- material helpers ---------- */
    surf(kind, tile, opts) {
      const key = kind + (opts ? JSON.stringify(opts) : '');
      if (this.mats[key]) return this.mats[key];
      const res = Math.max(128, Math.min(1024, this.q.tex));
      const s = K.tex.surface(kind, res);
      s.map.repeat.set(1, 1); if (s.normal) s.normal.repeat.set(1, 1);
      s.map.wrapS = s.map.wrapT = THREE.RepeatWrapping;
      const m = K.gfx.mat(Object.assign({ map: s.map, normalMap: s.normal || undefined, normalScale: 0.6, roughness: 0.85 }, opts || {}));
      m.userData.tile = tile;
      this.mats[key] = m; this.disposables.push(m);
      return m;
    }
    plain(color, o) {
      const key = 'p' + color + JSON.stringify(o || {});
      if (this.mats[key]) return this.mats[key];
      const m = K.gfx.mat(Object.assign({ color: new THREE.Color(color), roughness: 0.7 }, o || {}));
      this.mats[key] = m; this.disposables.push(m); return m;
    }
    box(w, h, d, mat, x, y, z, o) {
      o = o || {};
      const g = new THREE.BoxGeometry(w, h, d);
      const tile = o.tile || (Array.isArray(mat) ? 1.6 : (mat.userData && mat.userData.tile) || 0);
      if (tile) setBoxUV(g, w, h, d, tile);
      const m = new THREE.Mesh(g, mat);
      m.position.set(x, y, z);
      if (o.ry) m.rotation.y = o.ry;
      m.castShadow = o.cast !== false && this.q.shadows > 0;
      m.receiveShadow = this.q.shadows > 0;
      (o.parent || this.scene).add(m);
      this.disposables.push(g);
      if (o.collide) this.colliders.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
      if (o.collide || o.block) this.blockers.push(m);
      return m;
    }
    cyl(rt, rb, h, mat, x, y, z, seg, o) {
      o = o || {};
      const g = new THREE.CylinderGeometry(rt, rb, h, seg || 16);
      const m = new THREE.Mesh(g, mat); m.position.set(x, y, z);
      m.castShadow = o.cast !== false && this.q.shadows > 0; m.receiveShadow = this.q.shadows > 0;
      (o.parent || this.scene).add(m); this.disposables.push(g);
      if (o.collide) this.colliders.push([x - rb, z - rb, x + rb, z + rb]);
      return m;
    }
    plane(w, h, mat, x, y, z, rx, ry, tile) {
      const g = new THREE.PlaneGeometry(w, h);
      if (tile) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * h / tile); }
      const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0);
      m.receiveShadow = this.q.shadows > 0; this.scene.add(m); this.disposables.push(g); return m;
    }
    addIA(mesh, o) { mesh.userData.ia = o; this.ia.push(o); this.iaMeshes.push(mesh); o.mesh = mesh; return o; }
    removeIA(o) { this.ia = this.ia.filter(x => x !== o); this.iaMeshes = this.iaMeshes.filter(m => m !== o.mesh); }

    roomAt(x, z) {
      for (const id in this.rooms) { const r = this.rooms[id]; if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return id; }
      return null;
    }
    wallMat(x, z) { const r = this.roomAt(x, z); return r ? this.surf('wall_' + (this.rooms[r].wall || r), 2.2) : this.surf('wall_hall', 2.2); }

    /* wall along x (fixed z) or along z (fixed x), with door/window gaps */
    wall(axis, fixed, a0, a1, gaps) {
      gaps = (gaps || []).slice().sort((p, q) => p.c - q.c);
      let cur = a0;
      const seg = (s0, s1, y0, y1, collide) => {
        if (s1 - s0 < 0.01 || y1 - y0 < 0.01) return;
        const len = s1 - s0, mid = (s0 + s1) / 2, h = y1 - y0;
        const sideA = axis === 'x' ? this.wallMat(mid, fixed + 0.3) : this.wallMat(fixed + 0.3, mid);
        const sideB = axis === 'x' ? this.wallMat(mid, fixed - 0.3) : this.wallMat(fixed - 0.3, mid);
        const top = this.plain('#2a2420');
        let mats, w, d, x, z;
        if (axis === 'x') { w = len; d = WALL_T; x = mid; z = fixed; mats = [top, top, top, top, sideA, sideB]; }
        else { w = WALL_T; d = len; x = fixed; z = mid; mats = [sideA, sideB, top, top, top, top]; }
        const m = this.box(w, h, d, mats, x, y0 + h / 2, z, { collide: false, tile: 2.2, block: true });
        if (collide) this.colliders.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
        return m;
      };
      gaps.forEach(g => {
        const s0 = g.c - g.w / 2, s1 = g.c + g.w / 2;
        seg(cur, s0, 0, WALL_H, true);
        if (g.bottom) seg(s0, s1, 0, g.bottom, true);
        seg(s0, s1, g.top || 2.15, WALL_H, false);
        if (g.window) this.window(axis, fixed, g.c, g.w, g.bottom, g.top);
        cur = s1;
      });
      seg(cur, a1, 0, WALL_H, true);
    }
    window(axis, fixed, c, w, y0, y1) {
      const h = y1 - y0;
      const glass = this.plain('#0a1020', { roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.35, emissive: new THREE.Color('#0c1428'), emissiveIntensity: 0.5 });
      const frame = this.surf('darkwood', 1);
      const x = axis === 'x' ? c : fixed, z = axis === 'x' ? fixed : c;
      const pw = axis === 'x' ? w : 0.02, pd = axis === 'x' ? 0.02 : w;
      const pane = this.box(pw, h, pd, glass, x, y0 + h / 2, z, { cast: false });
      pane.castShadow = false;
      this.box(axis === 'x' ? w + 0.1 : 0.18, 0.06, axis === 'x' ? 0.18 : w + 0.1, frame, x, y0, z);
      this.box(axis === 'x' ? w + 0.1 : 0.18, 0.06, axis === 'x' ? 0.18 : w + 0.1, frame, x, y1, z);
      this.box(axis === 'x' ? 0.05 : 0.18, h, axis === 'x' ? 0.18 : 0.05, frame, x, y0 + h / 2, z);
      this.windows = this.windows || [];
      this.windows.push({ axis, fixed, c, y0, y1, x, z });
    }

    roomLight(id, x, y, z, color, intensity, priority, lamp) {
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
      this.disposables.push(bulbMat);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), bulbMat);
      bulb.position.set(x, y, z); this.scene.add(bulb); this.disposables.push(bulb.geometry);
      if (lamp !== false) {
        const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.2, 16, 1, true), this.plain('#5a4a38', { side: THREE.DoubleSide, roughness: 0.9 }));
        shade.position.set(x, y + 0.08, z); this.scene.add(shade); this.disposables.push(shade.geometry);
        if (lamp === 'cord') { const cord = this.cyl(0.005, 0.005, WALL_H - y - 0.1, this.plain('#111'), x, (WALL_H + y) / 2 + 0.05, z, 4); cord.castShadow = false; }
      }
      const rec = { id, bulb, bulbMat, base: intensity, color, light: null, priority, pos: new THREE.Vector3(x, y, z) };
      if (priority < this.q.lights) {
        const L = new THREE.PointLight(color, intensity, 9, 2);
        L.position.set(x, y - 0.1, z);
        L.castShadow = false;
        this.scene.add(L); rec.light = L;
      }
      this.roomLights[id] = rec;
      this.lightOn[id] = this.lightOn[id] !== undefined ? this.lightOn[id] : true;
      return rec;
    }
    lightSwitch(room, x, y, z, ry) {
      const plate = this.box(0.08, 0.12, 0.02, this.plain('#c8c0a8', { roughness: 0.5 }), x, y, z, { ry, cast: false });
      this.addIA(plate, { label: () => (this.lightOn[room] ? 'Turn off ' : 'Turn on ') + this.rooms[room].name + ' light', act: () => { this.setLight(room, !this.lightOn[room]); K.audio.switchClick(); K.emit('light', { room, on: this.lightOn[room] }); } });
    }
    setLight(room, on) { this.lightOn[room] = on; }
    flicker(room, dur) { this.flick[room] = Math.max(this.flick[room] || 0, dur); }

    /* =================== HOUSE =================== */
    buildHouse() {
      const S = this.scene, q = this.q;
      S.fog = new THREE.FogExp2(0x040507, 0.06);
      S.background = new THREE.Color(0x020203);
      const R = (id, name, x0, z0, x1, z1, floor, wall) => { this.rooms[id] = { id, name, x0, z0, x1, z1, floor, wall: wall || id, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 }; };
      R('living', 'Living Room', 0, 0, 10, 7, 'wood');
      R('kitchen', 'Kitchen', 10, 0, 20, 7, 'tile');
      R('hall', 'Hallway', 0, 7, 20, 9, 'wood');
      R('pet', 'Pet Room', 0, 9, 7, 14, 'wood');
      R('bedroom', 'Bedroom', 7, 9, 14, 14, 'wood');
      R('bath', 'Bathroom', 14, 9, 20, 14, 'tile');
      // floors & ceilings
      Object.keys(this.rooms).forEach(id => {
        const r = this.rooms[id], w = r.x1 - r.x0, d = r.z1 - r.z0;
        const fm = this.surf(r.floor, r.floor === 'tile' ? 1.4 : 1.8);
        this.plane(w, d, fm, r.cx, 0, r.cz, -Math.PI / 2, 0, r.floor === 'tile' ? 1.4 : 1.8);
        const c = this.plane(w, d, this.surf('ceiling', 3), r.cx, WALL_H, r.cz, Math.PI / 2, 0, 3);
        c.castShadow = q.shadows > 0;
        // ceiling also blocks moonlight: thin box above
        this.box(w, 0.05, d, this.plain('#0a0a0a'), r.cx, WALL_H + 0.03, r.cz, { cast: true });
      });
      // outer walls
      const win = (c, w) => ({ c, w: w || 1.3, bottom: 0.9, top: 2.0, window: true });
      this.wall('x', 0, 0, 20, [win(2.5), win(7.5), win(13), win(17.5)]);
      this.wall('x', 14, 0, 20, [win(10.5, 1.2), win(17, 0.8)]);
      this.wall('z', 0, 0, 14, [win(3.5), { c: 8, w: 1.0, top: 2.1 }, win(11.5, 1.0)]);
      this.wall('z', 20, 0, 14, [win(3.5), { c: 8, w: 1.0, top: 2.1 }]);
      // inner walls
      this.wall('z', 10, 0, 7, [{ c: 4.5, w: 3, top: 2.3 }]);
      this.wall('x', 7, 0, 20, [{ c: 4.5, w: 1.3 }, { c: 15, w: 1.3 }]);
      this.wall('x', 9, 0, 20, [{ c: 3.5, w: 1.1 }, { c: 10.5, w: 1.1 }, { c: 17, w: 1.1 }]);
      this.wall('z', 7, 9, 14, []);
      this.wall('z', 14, 9, 14, []);
      // outside: ground, sky, trees
      const ground = this.plane(120, 120, this.plain('#07090a', { roughness: 1 }), 10, -0.01, 7, -Math.PI / 2);
      ground.receiveShadow = q.shadows > 0;
      const skyMap = K.tex.surface('night', 512).map;
      skyMap.repeat.set(4, 1);
      this.skyMat = new THREE.MeshBasicMaterial({ map: skyMap, side: THREE.BackSide, fog: false, color: 0xffffff });
      const sky = new THREE.Mesh(new THREE.SphereGeometry(70, 24, 12), this.skyMat); sky.position.set(10, 0, 7); S.add(sky);
      this.disposables.push(sky.geometry, this.skyMat);
      const treeMat = this.plain('#050806', { roughness: 1 });
      const r = U.rng(5);
      for (let i = 0; i < 70; i++) {
        const a = r() * Math.PI * 2, d = 16 + r() * 30, h = 5 + r() * 9;
        const tx = 10 + Math.cos(a) * d, tz = 7 + Math.sin(a) * d;
        const t = this.cyl(0, 1 + r() * 1.5, h, treeMat, tx, h / 2, tz, 6); t.castShadow = false;
      }
      // lights
      this.hemi = new THREE.HemisphereLight(0x303848, 0x0a0806, 0.25); S.add(this.hemi);
      this.sun = new THREE.DirectionalLight(0x8090c0, 0.35);
      this.sun.position.set(-6, 14, -8); this.sun.target.position.set(10, 0, 7); S.add(this.sun); S.add(this.sun.target);
      if (q.shadows > 0) {
        this.sun.castShadow = true;
        const sc = this.sun.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 50;
        this.sun.shadow.mapSize.set(q.shadowSize, q.shadowSize); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03;
      }
      this.roomLight('living', 8.8, 1.55, 6.2, 0xffc98a, 1.25, 0, true);
      this.roomLight('pet', 3.5, 2.3, 11.5, 0xffd8a8, 1.2, 1, 'cord');
      this.roomLight('kitchen', 15, 2.3, 3.5, 0xfff0d0, 1.3, 2, 'cord');
      this.roomLight('bedroom', 12.3, 0.95, 13.55, 0xffb880, 0.9, 3, true);
      this.roomLight('hall', 6, 2.3, 8, 0xffc890, 0.9, 4, 'cord');
      this.roomLight('bath', 17, 2.3, 11.5, 0xe8f0ff, 1.0, 5, 'cord');
      this.lightSwitch('living', 5.3, 1.25, 6.92, 0);
      this.lightSwitch('kitchen', 15.75, 1.25, 6.92, 0);
      this.lightSwitch('hall', 0.6, 1.25, 7.08, 0);
      this.lightSwitch('pet', 4.2, 1.25, 9.08, 0);
      this.lightSwitch('bedroom', 11.2, 1.25, 9.08, 0);
      this.lightSwitch('bath', 17.7, 1.25, 9.08, 0);
      this.furnish();
      this.buildHabitats();
      this.buildExtras();
      this.navGraph();
      this.spots = {
        living_shelf: [0.55, 1.25, 5.5], living_couch: [5.6, 0.5, 1.05], kitchen_fridge: [18.9, 1.1, 1.0], kitchen_table: [15, 0.05, 4.2],
        hall_door: [0.45, 0.9, 8.3], hall_end: [19.4, 0.3, 8.5], pet_corner: [0.45, 0.06, 13.55], bed_under: [10.5, 0.06, 11.4],
        bed_wardrobe: [7.75, 0.06, 10.5], bath_tub: [19.4, 0.4, 12.7], bath_mirror: [17, 1.5, 13.85], attic_hatch: [12, 2.5, 8]
      };
      this.figureSpots = [[19.3, 8.0], [0.8, 8.2], [6.5, 13.5], [19.3, 6.4], [13.4, 13.4], [0.7, 6.4], [2.5, -1.2, 'out'], [7.5, -1.2, 'out'], [-1.4, 3.5, 'out'], [10.5, 15.3, 'out']];
      this.playerStart = { x: 5, z: 4.5, yaw: Math.PI };
    }

    furnish() {
      const wood = this.surf('darkwood', 1.2), fab = this.surf('fabric', 1), metal = this.plain('#8a8c90', { roughness: 0.35, metalness: 0.7 });
      const white = this.plain('#d8d4cc', { roughness: 0.25 }), black = this.plain('#121212', { roughness: 0.4 });
      // ----- living room -----
      const rug = this.plane(3.6, 2.6, this.surf('rug', 3.6), 5, 0.006, 3.4, -Math.PI / 2, 0, 0); rug.receiveShadow = this.q.shadows > 0;
      this.box(2.4, 0.45, 0.9, fab, 5, 0.225, 1.0, { collide: true });
      this.box(2.4, 0.55, 0.22, fab, 5, 0.72, 0.6);
      this.box(0.22, 0.65, 0.9, fab, 3.8, 0.33, 1.0); this.box(0.22, 0.65, 0.9, fab, 6.2, 0.33, 1.0);
      [4.4, 5.6].forEach(x => this.box(1.1, 0.12, 0.75, this.surf('fabric', 0.6), x, 0.51, 1.05));
      this.box(1.1, 0.06, 0.6, wood, 5, 0.42, 2.6, { collide: true });
      [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].forEach(o => this.box(0.05, 0.4, 0.05, wood, 5 + o[0], 0.2, 2.6 + o[1]));
      this.box(1.6, 0.5, 0.45, wood, 5, 0.25, 6.65, { collide: true });
      const tv = this.box(1.15, 0.7, 0.1, black, 5, 0.88, 6.62);
      this.tvTex = K.tex.staticCanvas();
      this.tvMat = new THREE.MeshBasicMaterial({ map: this.tvTex, color: 0x111111 }); this.disposables.push(this.tvMat, this.tvTex);
      const screen = this.plane(1.0, 0.58, this.tvMat, 5, 0.88, 6.565, 0, Math.PI);
      this.tvLight = new THREE.PointLight(0x9ab0ff, 0, 6, 2); this.tvLight.position.set(5, 0.9, 6.2); this.scene.add(this.tvLight);
      this.addIA(screen, { label: () => (this.tvOn ? 'Turn off TV' : 'Turn on TV'), act: () => this.setTV(!this.tvOn) });
      this.addIA(tv, { label: () => (this.tvOn ? 'Turn off TV' : 'Turn on TV'), act: () => this.setTV(!this.tvOn) });
      this.box(0.95, 0.45, 0.9, fab, 8.4, 0.225, 2.2, { collide: true }); this.box(0.95, 0.55, 0.2, fab, 8.4, 0.72, 1.8); this.box(0.18, 0.6, 0.9, fab, 7.95, 0.3, 2.2); this.box(0.18, 0.6, 0.9, fab, 8.85, 0.3, 2.2);
      this.box(0.35, 2.0, 1.2, wood, 0.25, 1.0, 5.5, { collide: true });
      for (let i = 0; i < 4; i++) { this.box(0.36, 0.03, 1.2, wood, 0.3, 0.3 + i * 0.45, 5.5); for (let b = 0; b < 7; b++) { const col = ['#4a1a14', '#1a2a3a', '#3a3420', '#2a1a2a', '#5a4a3a'][(b + i) % 5]; this.box(0.22, 0.28 + (b % 3) * 0.04, 0.1, this.plain(col, { roughness: 0.8 }), 0.32, 0.47 + i * 0.45 + (b % 3) * 0.02, 5.05 + b * 0.14, { cast: false }); } }
      this.cyl(0.015, 0.015, 1.5, metal, 8.8, 0.75, 6.2, 8); this.cyl(0.18, 0.2, 0.03, black, 8.8, 0.015, 6.2, 16);
      // ----- kitchen -----
      this.box(7, 0.88, 0.65, wood, 14.5, 0.44, 0.33, { collide: true });
      this.box(7.04, 0.04, 0.68, this.plain('#2a2826', { roughness: 0.3 }), 14.5, 0.9, 0.34);
      this.box(7, 0.7, 0.36, wood, 14.5, 1.85, 0.18);
      const stove = this.box(0.76, 0.05, 0.62, black, 16, 0.93, 0.33);
      [[-0.17, -0.14], [0.17, -0.14], [-0.17, 0.14], [0.17, 0.14]].forEach(o => this.cyl(0.09, 0.09, 0.012, this.plain('#2a2a2a', { metalness: 0.6, roughness: 0.4 }), 16 + o[0], 0.96, 0.33 + o[1], 16));
      this.box(0.74, 0.5, 0.02, black, 16, 0.6, 0.66);
      this.addIA(stove, { label: () => 'Cook at the stove', act: () => K.ui.openKitchen() });
      this.box(0.6, 0.06, 0.45, this.plain('#3a3c3e', { metalness: 0.8, roughness: 0.2 }), 12.5, 0.9, 0.33);
      this.cyl(0.015, 0.015, 0.3, metal, 12.5, 1.05, 0.12, 8);
      const fridge = this.box(0.8, 1.9, 0.72, this.plain('#c8c4b8', { roughness: 0.3 }), 19.45, 0.95, 0.5, { collide: true });
      this.box(0.03, 0.5, 0.03, metal, 19.1, 1.25, 0.88);
      this.addIA(fridge, { label: () => 'Open pantry (inventory)', act: () => K.ui.openInventory() });
      this.box(1.4, 0.05, 0.9, wood, 15, 0.75, 4.2, { collide: true });
      [[-0.62, -0.38], [0.62, -0.38], [-0.62, 0.38], [0.62, 0.38]].forEach(o => this.box(0.05, 0.73, 0.05, wood, 15 + o[0], 0.365, 4.2 + o[1]));
      [[14.4, 5.0], [15.6, 3.4]].forEach(p => { this.box(0.42, 0.04, 0.42, wood, p[0], 0.45, p[1]); this.box(0.42, 0.5, 0.04, wood, p[0], 0.72, p[1] + (p[1] > 4.2 ? 0.2 : -0.2)); [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(o => this.box(0.03, 0.45, 0.03, wood, p[0] + o[0], 0.225, p[1] + o[1])); });
      // ----- hall -----
      const door = this.box(0.06, 2.05, 0.98, wood, 0.05, 1.03, 8, { collide: true });
      this.cyl(0.03, 0.03, 0.06, metal, 0.12, 1.0, 8.35, 10).rotation.z = Math.PI / 2;
      this.addIA(door, { label: () => 'Front door', act: () => K.game.frontDoor() });
      const closet = this.box(0.06, 2.05, 0.98, wood, 19.95, 1.03, 8, { collide: true });
      this.addIA(closet, { label: () => 'Closet', act: () => { K.audio.creak(0.08); K.ui.toast('It is locked from the inside.'); K.horror && K.horror.bump(6); } });
      this.box(0.9, 0.04, 0.4, wood, 8, 0.8, 8.75, { collide: true });
      this.box(0.04, 0.78, 0.38, wood, 7.6, 0.39, 8.75); this.box(0.04, 0.78, 0.38, wood, 8.4, 0.39, 8.75);
      this.box(0.18, 0.08, 0.14, black, 8, 0.86, 8.72);
      const hatch = this.box(0.8, 0.02, 0.8, wood, 12, WALL_H - 0.02, 8, { cast: false });
      this.hatch = hatch;
      this.cyl(0.02, 0.02, 1.8, wood, 1.0, 0.9, 7.25, 6); this.cyl(0.2, 0.22, 0.03, wood, 1.0, 0.015, 7.25, 10);
      // ----- pet room -----
      const bed = this.cyl(0.42, 0.46, 0.16, this.surf('fabric', 0.5), 5.6, 0.08, 10.1, 24);
      this.petBedPos = new THREE.Vector3(5.6, 0, 10.1);
      const torusG = new THREE.TorusGeometry(0.42, 0.09, 8, 24); this.disposables.push(torusG);
      const rim = new THREE.Mesh(torusG, this.surf('fabric', 0.5)); rim.rotation.x = Math.PI / 2; rim.position.set(5.6, 0.16, 10.1); this.scene.add(rim);
      const bowlF = this.cyl(0.11, 0.08, 0.06, this.plain('#8a1a1a', { roughness: 0.3 }), 6.2, 0.03, 11.5, 16);
      const bowlW = this.cyl(0.11, 0.08, 0.06, this.plain('#1a3a8a', { roughness: 0.3 }), 6.5, 0.03, 11.5, 16);
      this.bowlPos = new THREE.Vector3(6.3, 0, 11.3);
      this.addIA(bowlF, { label: () => 'Fill food bowls (free-roaming pets)', act: () => K.game.fillBowls('food') });
      this.addIA(bowlW, { label: () => 'Refill water bowls', act: () => K.game.fillBowls('water') });
      const litter = this.box(0.6, 0.15, 0.45, this.plain('#4a5a6a', { roughness: 0.5 }), 6.4, 0.075, 9.55, { collide: true });
      this.addIA(litter, { label: () => 'Scoop litter box', act: () => K.game.cleanLitter() });
      this.box(0.5, 0.35, 0.35, wood, 3.0, 0.175, 9.4, { collide: true });
      // ----- bedroom -----
      this.box(1.6, 0.4, 2.1, wood, 10.5, 0.2, 12.9, { collide: true });
      const mattress = this.box(1.55, 0.2, 2.0, this.plain('#c8c0b0', { roughness: 0.95 }), 10.5, 0.5, 12.9);
      this.box(1.58, 0.06, 1.4, this.plain('#3a2a3a', { roughness: 0.95 }), 10.5, 0.62, 12.55);
      this.box(1.0, 0.14, 0.4, this.plain('#d8d0c0', { roughness: 0.95 }), 10.5, 0.66, 13.65);
      const head = this.box(1.7, 1.1, 0.08, wood, 10.5, 0.55, 13.95);
      const bedIA = { label: () => 'Sleep until morning', act: () => K.game.sleep() };
      this.addIA(head, bedIA); this.addIA(mattress, bedIA);
      this.box(0.45, 0.55, 0.4, wood, 12.3, 0.275, 13.6, { collide: true });
      this.box(0.6, 2.1, 1.2, wood, 7.38, 1.05, 10.5, { collide: true });
      const ward = this.box(0.02, 1.9, 0.55, wood, 7.7, 1.0, 10.8);
      this.addIA(ward, { label: () => 'Wardrobe', act: () => { K.audio.creak(0.1); K.ui.toast('Coats. Mothballs. A smell like wet soil.'); K.horror && K.horror.bump(4); } });
      this.box(0.6, 0.04, 1.2, wood, 13.6, 0.75, 10.4, { collide: true });
      this.box(0.56, 0.73, 0.04, wood, 13.6, 0.365, 9.85); this.box(0.56, 0.73, 0.04, wood, 13.6, 0.365, 10.95);
      const laptop = this.box(0.34, 0.02, 0.24, this.plain('#2a2a2e', { metalness: 0.5, roughness: 0.4 }), 13.55, 0.78, 10.4);
      const lscreen = this.box(0.02, 0.22, 0.34, this.plain('#2a2a2e'), 13.75, 0.89, 10.4);
      const sMat = new THREE.MeshBasicMaterial({ color: 0x6a8ab8 }); this.disposables.push(sMat);
      const glow = this.plane(0.3, 0.19, sMat, 13.735, 0.89, 10.4, 0, -Math.PI / 2);
      const storeIA = { label: () => 'Open the Pet Store (laptop)', act: () => K.ui.openStore() };
      this.addIA(laptop, storeIA); this.addIA(lscreen, storeIA); this.addIA(glow, storeIA);
      this.box(0.45, 0.45, 0.45, wood, 13.0, 0.45, 10.4, { collide: true });
      // ----- bathroom -----
      const tub = this.box(0.8, 0.6, 1.7, white, 19.55, 0.3, 12.6, { collide: true });
      this.box(0.66, 0.05, 1.56, this.plain('#9aa8b0', { roughness: 0.1, metalness: 0.2 }), 19.55, 0.56, 12.6);
      this.addIA(tub, { label: () => 'Bathtub (bathe a pet)', act: () => K.ui.openPetPicker('bathe') });
      this.box(0.4, 0.42, 0.6, white, 15.0, 0.21, 13.6, { collide: true }); this.box(0.42, 0.5, 0.2, white, 15.0, 0.6, 13.88);
      this.box(0.55, 0.12, 0.42, white, 17, 0.85, 13.75, { collide: true }); this.cyl(0.08, 0.1, 0.8, white, 17, 0.4, 13.75, 12);
      const mirror = this.box(0.7, 0.9, 0.02, this.plain('#0e1216', { roughness: 0.02, metalness: 0.95 }), 17, 1.55, 13.92);
      this.mirror = mirror;
      this.addIA(mirror, { label: () => 'Mirror', act: () => K.horror && K.horror.mirror() });
      const cab = this.box(0.6, 0.7, 0.3, wood, 15.5, 1.6, 9.2);
      this.addIA(cab, { label: () => 'Medicine cabinet (inventory)', act: () => K.ui.openInventory('med') });
    }

    buildExtras() {
      const wood = this.surf('darkwood', 1.2);
      // wall clocks (canvas, updated each game minute)
      this.clocks = [];
      [[5, 2.0, 0.08, 0], [13.2, 2.1, 0.39, 0]].forEach(c => {
        const cv = K.tex.canvas(128, 128), tex = K.tex.tex(cv); this.disposables.push(tex);
        const mat = new THREE.MeshBasicMaterial({ map: tex, color: 0x9a9080 }); this.disposables.push(mat);
        const g = new THREE.CircleGeometry(0.2, 24); this.disposables.push(g);
        const m = new THREE.Mesh(g, mat); m.position.set(c[0], c[1], c[2]); this.scene.add(m);
        this.clocks.push({ cv, tex, last: -1 });
      });
      // hallway telephone
      this.phone = this.box(0.2, 0.07, 0.16, this.plain('#1a1414', { roughness: 0.4 }), 8, 0.86, 8.72);
      this.addIA(this.phone, { label: () => this.phoneRinging ? 'Answer the phone' : 'Telephone (vet hotline, $20)', act: () => K.extras.phone() });
      // bowl contents
      this.foodFill = this.cyl(0.085, 0.085, 0.02, this.plain('#6a4a2a', { roughness: 1 }), 6.2, 0.045, 11.5, 12, { cast: false });
      this.waterFill = this.cyl(0.085, 0.085, 0.01, this.plain('#3a6a9a', { roughness: 0.05, metalness: 0.3 }), 6.5, 0.05, 11.5, 12, { cast: false });
      this.bowls = { food: 0.6, water: 0.8 };
      // toys that appear when owned
      this.toyMeshes = {
        toy_ball: this.cyl(0.04, 0.04, 0.08, this.plain('#c8341a', { roughness: 0.4 }), 4.6, 0.04, 12.6, 10, { cast: true }),
        toy_branch: this.cyl(0.08, 0.1, 1.3, wood, 6.6, 0.65, 10.8, 8, { cast: true }),
        toy_castle: this.box(0.16, 0.18, 0.14, this.plain('#7a7a70', { roughness: 0.9 }), 2.4, 0.86, 13.7, { cast: false }),
        toy_tunnel: this.cyl(0.14, 0.14, 0.7, this.plain('#3a5a8a', { roughness: 0.9, side: THREE.DoubleSide }), 2.0, 0.14, 10.1, 12, { cast: true })
      };
      this.toyMeshes.toy_tunnel.rotation.z = Math.PI / 2;
      // footprints & handprints for horror events
      const fp = new THREE.MeshBasicMaterial({ color: 0x050302, transparent: true, opacity: 0.7, depthWrite: false }); this.disposables.push(fp);
      const fg = new THREE.PlaneGeometry(0.1, 0.26); this.disposables.push(fg);
      this.footprints = new THREE.Group(); this.scene.add(this.footprints);
      for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(fg, fp); m.rotation.x = -Math.PI / 2; m.position.set(0.5 + i * 0.6, 0.004, 8 + (i % 2 ? 0.14 : -0.14)); this.footprints.add(m); }
      this.footprints.visible = false;
      const hp = new THREE.MeshBasicMaterial({ color: 0xc8d0d8, transparent: true, opacity: 0.25, depthWrite: false }); this.disposables.push(hp);
      this.handprints = new THREE.Group(); this.scene.add(this.handprints);
      for (let i = 0; i < 5; i++) { const g = new THREE.CircleGeometry(0.06, 8); this.disposables.push(g); const m = new THREE.Mesh(g, hp); m.position.set(2.2 + i * 0.15, 1.2 + (i % 2) * 0.25 + Math.random() * 0.2, 0.09); this.handprints.add(m); }
      this.handprints.visible = false;
      // tank light switch
      this.addIA(this.box(0.1, 0.03, 0.1, this.plain('#2a2a2a'), 3.2, 1.29, 13.62), { label: () => 'Aquarium light', act: () => { this.tankLightOn = !this.tankLightOn; K.audio.switchClick(); } });
      this.tankLightOn = true;
    }
    drawClock(c, mins) {
      const ctx = c.cv.getContext('2d'), m = Math.floor(mins) % 1440;
      const frozen = K.horror && K.horror.dread > 75;
      const shown = frozen ? 197 : m;
      if (shown === c.last) return; c.last = shown;
      ctx.fillStyle = '#d8d0c0'; ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(64, 64, 60, 0, 7); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); ctx.lineTo(64 + Math.sin(a) * 56, 64 - Math.cos(a) * 56); ctx.stroke(); }
      const hand = (a, l, w) => { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64 + Math.sin(a) * l, 64 - Math.cos(a) * l); ctx.stroke(); };
      hand(((shown / 60) % 12) / 12 * Math.PI * 2, 30, 5); hand((shown % 60) / 60 * Math.PI * 2, 46, 3);
      c.tex.needsUpdate = true;
    }
    buildHabitats() {
      const wood = this.surf('darkwood', 1.2);
      const wire = this.plain('#9a9a96', { roughness: 0.4, metalness: 0.6, wireframe: false });
      const glass = this.plain('#a8c8d8', { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.16, depthWrite: false });
      // cage table (small mammals)
      this.box(1.4, 0.05, 2.4, wood, 1.1, 0.78, 11.3, { collide: true });
      [[-0.6, -1.1], [0.6, -1.1], [-0.6, 1.1], [0.6, 1.1]].forEach(o => this.box(0.06, 0.76, 0.06, wood, 1.1 + o[0], 0.38, 11.3 + o[1]));
      this.box(1.2, 0.06, 2.1, this.plain('#2a4a3a', { roughness: 0.8 }), 1.1, 0.84, 11.3);
      this.box(1.18, 0.04, 2.08, this.plain('#d8c8a0', { roughness: 1 }), 1.1, 0.88, 11.3, { cast: false });
      this.cageBars(1.1, 0.86, 11.3, 1.2, 0.75, 2.1, wire);
      this.habitat.cage = { x0: 0.65, x1: 1.55, z0: 10.4, z1: 12.2, y: 0.9, name: 'Cage', open: [1.1, 11.3] };
      // aquarium
      this.box(1.3, 0.72, 0.55, wood, 2.7, 0.36, 13.62, { collide: true });
      const tank = this.box(1.2, 0.55, 0.5, glass, 2.7, 1.0, 13.62, { cast: false });
      tank.castShadow = false;
      const water = this.box(1.17, 0.46, 0.47, this.plain('#1a4a5a', { transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false, emissive: new THREE.Color('#06202a'), emissiveIntensity: 0.6 }), 2.7, 0.96, 13.62, { cast: false });
      water.castShadow = false;
      this.box(1.17, 0.05, 0.47, this.plain('#6a5a48', { roughness: 1 }), 2.7, 0.75, 13.62, { cast: false });
      for (let i = 0; i < 5; i++) { const p = this.cyl(0.005, 0.01, 0.2 + i * 0.05, this.plain('#1a5a2a', { roughness: 0.9 }), 2.25 + i * 0.22, 0.85 + i * 0.02, 13.75 - (i % 2) * 0.1, 5); p.castShadow = false; }
      this.tankLight = new THREE.PointLight(0x4ab8d8, 0.0, 2.5, 2); this.tankLight.position.set(2.7, 1.25, 13.62); this.scene.add(this.tankLight);
      this.habitat.tank = { x0: 2.2, x1: 3.2, z0: 13.47, z1: 13.77, y0: 0.82, y1: 1.15, name: 'Aquarium', mesh: tank };
      // terrarium
      this.box(1.3, 0.72, 0.55, wood, 4.6, 0.36, 13.62, { collide: true });
      const terr = this.box(1.2, 0.5, 0.5, glass, 4.6, 0.97, 13.62, { cast: false });
      this.box(1.17, 0.04, 0.47, this.plain('#3a2416', { roughness: 1 }), 4.6, 0.74, 13.62, { cast: false });
      const branch = this.cyl(0.02, 0.03, 0.9, this.plain('#4a3424', { roughness: 1 }), 4.6, 0.95, 13.62, 6); branch.rotation.z = 1.2;
      this.heatLamp = this.cyl(0.07, 0.07, 0.06, this.plain('#ff6a2a', { emissive: new THREE.Color('#ff3a1a'), emissiveIntensity: 1.2 }), 4.25, 1.24, 13.62, 10);
      this.habitat.terrarium = { x0: 4.15, x1: 5.05, z0: 13.5, z1: 13.75, y: 0.77, name: 'Terrarium', mesh: terr };
      // aviary
      this.box(0.9, 0.05, 0.9, wood, 6.25, 0.4, 12.9, { collide: true });
      [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(o => this.box(0.04, 0.4, 0.04, wood, 6.25 + o[0], 0.2, 12.9 + o[1]));
      this.cageBars(6.25, 0.42, 12.9, 0.9, 1.6, 0.9, wire);
      this.box(0.9, 0.02, 0.9, this.plain('#d8c8a0'), 6.25, 0.44, 12.9, { cast: false });
      const perchMat = this.plain('#6a4a2a', { roughness: 0.9 });
      this.perches = [];
      [[0.75, -0.15], [1.15, 0.12], [1.55, -0.05]].forEach(p => { const m = this.cyl(0.012, 0.012, 0.8, perchMat, 6.25, p[0], 12.9 + p[1], 6); m.rotation.z = Math.PI / 2; this.perches.push(new THREE.Vector3(6.25, p[0] + 0.012, 12.9 + p[1])); });
      this.perches.push(new THREE.Vector3(6.25, 0.45, 12.9));
      this.habitat.aviary = { x0: 5.9, x1: 6.6, z0: 12.55, z1: 13.25, y: 0.45, name: 'Aviary', perches: this.perches };
      // habitat interactions open the care menu for animals that live there
      const hab = (mesh, h) => this.addIA(mesh, { label: () => { const p = K.game.petsIn(h); return p.length ? 'Care for ' + p.map(x => x.rec.name).join(', ') : this.habitat[h].name + ' (empty)'; }, act: () => { const p = K.game.petsIn(h); if (p.length) K.ui.openCare(p[0]); else K.ui.toast('Nothing lives here. Yet.'); } });
      hab(tank, 'tank'); hab(terr, 'terrarium');
      if (this.cageMeshes) { this.cageMeshes.cage && hab(this.cageMeshes.cage, 'cage'); this.cageMeshes.aviary && hab(this.cageMeshes.aviary, 'aviary'); }
    }
    cageBars(cx, y0, cz, w, h, d, mat) {
      const g = new THREE.Group(); this.scene.add(g);
      const bar = new THREE.CylinderGeometry(0.004, 0.004, h, 4); this.disposables.push(bar);
      const n = Math.max(6, Math.round((w + d) * 2 / 0.05 * Math.min(1, this.q.segments / 28)));
      const per = (w * 2 + d * 2) / n;
      for (let i = 0; i < n; i++) {
        let s = i * per, x, z;
        if (s < w) { x = cx - w / 2 + s; z = cz - d / 2; } else if ((s -= w) < d) { x = cx + w / 2; z = cz - d / 2 + s; } else if ((s -= d) < w) { x = cx + w / 2 - s; z = cz + d / 2; } else { s -= w; x = cx - w / 2; z = cz + d / 2 - s; }
        const m = new THREE.Mesh(bar, mat); m.position.set(x, y0 + h / 2, z); g.add(m);
      }
      const frame = this.box(w, 0.02, d, mat, cx, y0 + h, cz, { cast: false });
      // invisible hit box so the whole cage can be clicked
      const hitMat = new THREE.MeshBasicMaterial({ visible: false }); this.disposables.push(hitMat);
      const hit = this.box(w, h, d, hitMat, cx, y0 + h / 2, cz, { cast: false });
      this.cageMeshes = this.cageMeshes || {};
      this.cageMeshes[cx < 3 ? 'cage' : 'aviary'] = hit;
      return frame;
    }

    navGraph() {
      const N = this.nodes = {};
      const n = (id, x, z, room) => { N[id] = { id, x, z, room, nb: [] }; };
      const e = (a, b) => { N[a].nb.push(b); N[b].nb.push(a); };
      n('L', 4.5, 3.6, 'living'); n('L2', 2, 2.2, 'living'); n('L3', 7.8, 4.8, 'living'); n('L4', 2.2, 5.6, 'living');
      n('A', 10, 4.5, 'living'); n('K2', 12, 5.2, 'kitchen'); n('K', 16, 5.6, 'kitchen'); n('K3', 18.5, 3.5, 'kitchen');
      n('LD', 4.5, 6.6, 'living'); n('KD', 15, 6.6, 'kitchen');
      ['1.5', '3.5', '4.5', '7', '10.5', '13', '15', '17', '19'].forEach(x => n('H' + x, +x, 8, 'hall'));
      n('PD', 3.5, 9.4, 'pet'); n('P', 3.6, 11.4, 'pet'); n('P2', 5.4, 12.2, 'pet');
      n('BD', 10.5, 9.4, 'bedroom'); n('B', 9.0, 11.2, 'bedroom'); n('B2', 12.6, 12.2, 'bedroom');
      n('TD', 17, 9.4, 'bath'); n('T', 16.5, 11.5, 'bath'); n('T2', 18.2, 11.0, 'bath');
      e('L', 'L2'); e('L', 'L3'); e('L', 'L4'); e('L', 'LD'); e('L3', 'A'); e('A', 'K2'); e('K2', 'K'); e('K', 'K3'); e('K', 'KD'); e('L4', 'LD');
      e('LD', 'H4.5'); e('KD', 'H15');
      const hs = ['1.5', '3.5', '4.5', '7', '10.5', '13', '15', '17', '19']; for (let i = 0; i < hs.length - 1; i++) e('H' + hs[i], 'H' + hs[i + 1]);
      e('H3.5', 'PD'); e('PD', 'P'); e('P', 'P2'); e('H10.5', 'BD'); e('BD', 'B'); e('B', 'B2'); e('H17', 'TD'); e('TD', 'T'); e('T', 'T2');
    }
    nearestNode(x, z) {
      const room = this.roomAt(x, z);
      let best = null, bd = 1e9;
      for (const id in this.nodes) { const nd = this.nodes[id]; if (room && nd.room !== room && !(room === 'hall' && nd.id[0] === 'H')) continue; const d = (nd.x - x) ** 2 + (nd.z - z) ** 2; if (d < bd) { bd = d; best = nd; } }
      if (!best) for (const id in this.nodes) { const nd = this.nodes[id]; const d = (nd.x - x) ** 2 + (nd.z - z) ** 2; if (d < bd) { bd = d; best = nd; } }
      return best;
    }
    path(x0, z0, x1, z1) {
      if (!this.nodes) return [[x1, z1]];
      const a = this.nearestNode(x0, z0), b = this.nearestNode(x1, z1);
      if (!a || !b) return [[x1, z1]];
      if (a === b) return [[x1, z1]];
      const prev = {}; const q = [a.id]; prev[a.id] = null;
      while (q.length) { const c = q.shift(); if (c === b.id) break; this.nodes[c].nb.forEach(nb => { if (!(nb in prev)) { prev[nb] = c; q.push(nb); } }); }
      const out = []; let c = b.id;
      while (c) { out.unshift([this.nodes[c].x, this.nodes[c].z]); c = prev[c]; }
      out.push([x1, z1]);
      return out;
    }
    randomPointIn(room, r) {
      const R = this.rooms[room]; if (!R) return [5, 4];
      for (let i = 0; i < 20; i++) {
        const x = U.lerp(R.x0 + 0.5, R.x1 - 0.5, r()), z = U.lerp(R.z0 + 0.5, R.z1 - 0.5, r());
        if (!this.blocked(x, z, 0.25)) return [x, z];
      }
      return [R.cx, R.cz];
    }
    blocked(x, z, rad) { for (const c of this.colliders) if (x > c[0] - rad && x < c[2] + rad && z > c[1] - rad && z < c[3] + rad) return true; return false; }
    collide(pos, rad) {
      for (let it = 0; it < 3; it++) {
        for (const c of this.colliders) {
          const x0 = c[0] - rad, z0 = c[1] - rad, x1 = c[2] + rad, z1 = c[3] + rad;
          if (pos.x > x0 && pos.x < x1 && pos.z > z0 && pos.z < z1) {
            const dl = pos.x - x0, dr = x1 - pos.x, dt = pos.z - z0, db = z1 - pos.z;
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) pos.x = x0; else if (m === dr) pos.x = x1; else if (m === dt) pos.z = z0; else pos.z = z1;
          }
        }
      }
    }

    /* =================== CLINIC =================== */
    buildClinic() {
      const S = this.scene, q = this.q;
      S.fog = new THREE.FogExp2(0x05070a, 0.05);
      S.background = new THREE.Color(0x020203);
      this.rooms.exam = { id: 'exam', name: 'Exam Room', x0: 0, z0: 0, x1: 8, z1: 8, floor: 'clinicfloor', wall: 'clinic', cx: 4, cz: 4 };
      this.plane(8, 8, this.surf('clinicfloor', 1.2), 4, 0, 4, -Math.PI / 2, 0, 1.2);
      this.plane(8, 8, this.surf('ceiling', 3), 4, WALL_H, 4, Math.PI / 2, 0, 3);
      this.wall('x', 0, 0, 8, []); this.wall('x', 8, 0, 8, [{ c: 6.5, w: 1.0, top: 2.1 }]); this.wall('z', 0, 0, 8, []); this.wall('z', 8, 0, 8, [{ c: 3, w: 1.2, bottom: 1.0, top: 2.0, window: true }]);
      this.hemi = new THREE.HemisphereLight(0x8890a0, 0x101010, 0.25); S.add(this.hemi);
      const metal = this.plain('#a8acb0', { roughness: 0.25, metalness: 0.8 }), wood = this.surf('darkwood', 1.2);
      const table = this.box(1.5, 0.06, 0.75, metal, 4, 0.86, 3.6, { collide: true });
      this.cyl(0.08, 0.12, 0.84, metal, 4, 0.42, 3.6, 12);
      this.examTop = new THREE.Vector3(4, 0.89, 3.6);
      this.box(2.6, 0.9, 0.6, this.plain('#d8d8d0', { roughness: 0.4 }), 1.6, 0.45, 0.32, { collide: true });
      this.box(2.6, 0.8, 0.35, this.plain('#d8d8d0', { roughness: 0.4 }), 1.6, 1.85, 0.2);
      this.box(0.5, 0.06, 0.4, this.plain('#3a3c3e', { metalness: 0.8, roughness: 0.2 }), 1.0, 0.92, 0.32);
      this.box(0.5, 2.0, 1.4, this.plain('#8a9a8a', { roughness: 0.5 }), 7.6, 1.0, 1.6, { collide: true });
      const lbMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a }); this.disposables.push(lbMat);
      this.lightbox = this.plane(1.0, 0.7, lbMat, 4.0, 1.7, 0.03, 0, 0);
      this.lightboxMat = lbMat;
      this.box(1.1, 0.8, 0.04, this.plain('#2a2a2a'), 4.0, 1.7, 0.02);
      const tubeMat = new THREE.MeshBasicMaterial({ color: 0xe8f4ff }); this.disposables.push(tubeMat);
      const tube = this.box(1.6, 0.05, 0.12, tubeMat, 4, WALL_H - 0.05, 3.6, { cast: false });
      this.roomLights.exam = { id: 'exam', bulb: tube, bulbMat: tubeMat, base: 1.6, light: null, priority: 0, pos: new THREE.Vector3(4, 2.4, 3.6) };
      const L = new THREE.PointLight(0xdfeeff, 1.6, 12, 2); L.position.set(4, 2.4, 3.6); S.add(L); this.roomLights.exam.light = L;
      this.lightOn.exam = true;
      if (q.shadows > 0) { L.castShadow = q.shadows > 1; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.002; }
      this.box(0.6, 0.45, 0.6, wood, 6.5, 0.225, 5.8, { collide: true });
      const door = this.box(0.98, 2.05, 0.06, wood, 6.5, 1.03, 7.97, { collide: true });
      this.addIA(door, { label: () => 'Waiting room door', act: () => { K.audio.knock(2); K.ui.toast('The waiting room is empty. The chairs are warm.'); } });
      this.lightSwitch('exam', 7.2, 1.25, 7.92, 0);
      this.rooms.exam.name = 'Exam Room';
      this.figureSpots = [[7.4, 7.2], [0.6, 7.4], [3, 9.5, 'out']];
      this.playerStart = { x: 4, z: 5.9, yaw: 0 };
      this.nodes = null;
    }

    /* =================== figure & story finds =================== */
    buildFigure() {
      const g = new THREE.Group();
      const black = new THREE.MeshBasicMaterial({ color: 0x010101 });
      const eye = new THREE.MeshBasicMaterial({ color: 0xd8d8c8 });
      this.disposables.push(black, eye);
      const add = (geo, m, x, y, z, rz) => { const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); if (rz) mesh.rotation.z = rz; g.add(mesh); this.disposables.push(geo); return mesh; };
      add(new THREE.CylinderGeometry(0.13, 0.17, 1.2, 8), black, 0, 1.25, 0);
      add(new THREE.CylinderGeometry(0.06, 0.05, 0.95, 6), black, -0.08, 0.48, 0); add(new THREE.CylinderGeometry(0.06, 0.05, 0.95, 6), black, 0.08, 0.48, 0);
      add(new THREE.CylinderGeometry(0.035, 0.025, 1.15, 6), black, -0.22, 1.2, 0.02, 0.06); add(new THREE.CylinderGeometry(0.035, 0.025, 1.15, 6), black, 0.22, 1.2, 0.02, -0.06);
      const head = add(new THREE.SphereGeometry(0.13, 12, 10), black, 0, 1.98, 0.05); head.scale.set(0.9, 1.25, 0.95);
      add(new THREE.SphereGeometry(0.014, 6, 6), eye, -0.045, 2.0, 0.165); add(new THREE.SphereGeometry(0.014, 6, 6), eye, 0.045, 2.0, 0.165);
      g.visible = false;
      this.scene.add(g);
      this.figure = g;
      // candle (always present so lighting never recompiles mid-game)
      const cm = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, emissive: 0x2a1a08, roughness: 0.8 });
      const cg = new THREE.CylinderGeometry(0.03, 0.03, 0.14, 10); this.disposables.push(cm, cg);
      this.candle = new THREE.Mesh(cg, cm); this.candle.visible = false; this.scene.add(this.candle);
      this.candleLight = new THREE.PointLight(0xff9a3a, 0, 4.5, 2); this.scene.add(this.candleLight);
    }
    spawnFind(spotId, label, onCollect) {
      const p = this.spots[spotId]; if (!p) return null;
      const mat = new THREE.MeshStandardMaterial({ color: 0xd8ccb0, emissive: 0x3a3020, emissiveIntensity: 0.6, roughness: 0.9 });
      const geo = new THREE.BoxGeometry(0.16, 0.01, 0.22);
      const m = new THREE.Mesh(geo, mat); m.position.set(p[0], p[1] + 0.01, p[2]); m.rotation.y = 0.4; this.scene.add(m);
      this.disposables.push(mat, geo);
      const ia = this.addIA(m, { label: () => 'Pick up: ' + label, act: () => { this.scene.remove(m); this.removeIA(ia); delete this.finds[spotId]; K.audio.page(); onCollect && onCollect(); } });
      this.finds[spotId] = { mesh: m, ia };
      return ia;
    }
    clearFinds() { Object.keys(this.finds).forEach(k => { const f = this.finds[k]; this.scene.remove(f.mesh); this.removeIA(f.ia); }); this.finds = {}; }

    setTV(on) { this.tvOn = on; K.audio.staticOn(on); K.emit('tv', on); }

    /* =================== per-frame =================== */
    setTime(mins) {
      const h = ((mins % 1440) + 1440) % 1440 / 60;
      const night = h < 5 || h > 21 ? 1 : h < 8 ? 1 - U.smooth(5, 8, h) : h > 18 ? U.smooth(18, 21, h) : 0;
      this.night = night;
      if (this.kind === 'clinic') { this.hemi.intensity = 0.25; return; }
      const sunAng = (h - 6) / 12 * Math.PI;
      this.sun.position.set(10 - Math.cos(sunAng) * 14, 6 + Math.abs(Math.sin(sunAng)) * 10, 7 - 10);
      this.sun.color.setHex(night > 0.5 ? 0x8090c0 : 0xffe6c0);
      this.sun.intensity = U.lerp(1.5, 0.32, night);
      this.hemi.intensity = U.lerp(0.75, 0.16, night);
      this.hemi.color.setHex(night > 0.5 ? 0x303848 : 0xa8b8c8);
      this.scene.fog.color.setHex(night > 0.5 ? 0x040507 : 0x4a5058);
      this.scene.fog.density = U.lerp(0.025, 0.06, night) * (K.gfx.s.fogMul != null ? K.gfx.s.fogMul : 1);
      this.skyMat.color.setRGB(U.lerp(1.6, 1, night), U.lerp(1.9, 1, night), U.lerp(2.4, 1, night));
    }
    update(dt, t) {
      this.t = t;
      const budget = this.q.lights;
      for (const id in this.roomLights) {
        const L = this.roomLights[id];
        let k = this.lightOn[id] ? 1 : 0;
        if (this.flick[id] > 0) { this.flick[id] -= dt; k *= Math.random() < 0.45 ? 0.05 : 0.6 + Math.random() * 0.5; }
        else if (k && this.kind === 'clinic') k *= Math.random() < 0.01 ? 0.3 : 1;
        L.k = k;
        if (L.light) L.light.intensity = L.base * k;
        L.bulbMat.color.setHex(id === 'exam' ? 0xe8f4ff : 0xffe2b0).multiplyScalar(0.06 + 0.94 * k);
      }
      if (this.tvTex) { this.tvTex.tick(this.tvOn, t); this.tvMat.color.setHex(this.tvOn ? 0xffffff : 0x111111); this.tvLight.intensity = this.tvOn ? 0.6 + Math.random() * 0.4 : 0; }
      if (this.tankLight) this.tankLight.intensity = this.tankLightOn && K.game && K.game.petsIn && K.game.petsIn('tank').length ? 0.35 : 0;
      if (this.clocks && K.game && K.game.state) this.clocks.forEach(c => this.drawClock(c, K.game.state.time));
      if (this.foodFill) { this.foodFill.visible = this.bowls.food > 0.02; this.foodFill.scale.y = Math.max(0.05, this.bowls.food); this.waterFill.visible = this.bowls.water > 0.02; }
      if (this.toyMeshes && K.game && K.game.has) { for (const id in this.toyMeshes) this.toyMeshes[id].visible = K.game.running && K.game.has(id); if (this.heatLamp) this.heatLamp.visible = K.game.running && K.game.has('heat_lamp'); }
      void budget;
    }
    lightLevelAt(x, z) {
      const room = this.roomAt(x, z);
      let l = this.night !== undefined ? (1 - this.night) * 0.8 : 0;
      if (room && this.roomLights[room]) l += (this.roomLights[room].k || 0);
      return l;
    }
    dispose() {
      this.scene.traverse(o => { if (o.isLight && o.shadow && o.shadow.map) o.shadow.map.dispose(); });
      this.disposables.forEach(d => { try { d.dispose(); } catch (e) { /* ignore */ } });
      this.disposables = [];
    }
  }

  K.World = World;
  K.WALL_H = WALL_H;
})(window.K);
