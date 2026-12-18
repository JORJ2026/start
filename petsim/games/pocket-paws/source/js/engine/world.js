// World: renderer, island diorama, vet clinic, camera, particles, day/night.
typeof THREE !== 'undefined' && (function () {
  const PS = window.PS;
  const U = PS.util;
  const W = PS.world = {};
  const toon = (c, x) => PS.models.toon(c, null, x);
  const blob = (...a) => PS.models.blob(...a);

  W.ISLAND_R = 19;
  W.POND = { x: 7, z: -5, r: 3.6, waterY: 0.5 };
  W.HOUSE = { x: -7, z: -8 };
  W.BOWLS = { x: -3.2, z: -4.5 };
  W.CLINIC_TABLE = new THREE.Vector3(0, 1.02, 0);
  // waiting room layout (clinic scene)
  W.SEATS = [[8.2, -3.2], [9.6, -3.2], [11.0, -3.2], [12.4, -3.2], [13.8, -3.2]];
  W.DESK = { x: 13.6, z: 3.4 };
  W.CLINIC_DOOR = { x: 6.15, z: 1.5 }; W.FRONT_DOOR = { x: 15.6, z: 1.5 }; W.OUTSIDE = { x: 17.5, z: 1.5 };
  W.LOBBY_VIEW = { x: 11.2, y: 0.9, z: -0.6 };
  W.EXAM = { owner: { x: 2.0, z: 1.2 }, vet: { x: 0.2, z: -1.2 }, hop: { x: 1.0, z: 0.9 }, vetHome: { x: 9.0, z: 1.6 } };

  let renderer, scene, camera, container, sun, hemi, sky, sea, seaBase;
  let islandGroup, clinicGroup, decorGroup, cloudGroup;
  const particles = [];
  const cam = { yaw: 0.6, pitch: 0.55, dist: 9, target: new THREE.Vector3(0, 0.5, 0), goal: new THREE.Vector3(0, 0.5, 0), follow: null, minD: 2, maxD: 30, auto: false };
  W.trees = []; W.windows = []; W.ripples = []; W.balls = [];
  let grassMat = null, fireLight = null, fireMesh = null, boat = null;
  W.cam = cam;
  W.timeOfDay = 10; W.dayCycle = true; W.mode = 'island';

  W.init = function (el) {
    container = el;
    scene = new THREE.Scene(); W.scene = scene;
    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400); W.camera = camera;
    makeRenderer();
    setupInput();
    window.addEventListener('resize', resize);
    W.build();
  };

  function makeRenderer() {
    if (renderer) { renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    renderer = new THREE.WebGLRenderer({ antialias: PS.gfx.antialias, powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = PS.gfx.shadows;
    renderer.shadowMap.type = PS.gfx.shadowSize >= 2048 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    renderer.domElement.id = 'gl';
    container.insertBefore(renderer.domElement, container.firstChild);
    W.renderer = renderer; W.aa = PS.gfx.antialias;
    resize();
    if (W._bindCanvas) W._bindCanvas(renderer.domElement);
  }

  function resize() {
    const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(PS.gfx.pixelRatio);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  W.resize = resize;

  // rebuild everything for new graphics settings
  W.applyGfx = function () {
    if (W.aa !== PS.gfx.antialias) makeRenderer();
    renderer.shadowMap.enabled = PS.gfx.shadows;
    renderer.shadowMap.type = PS.gfx.shadowSize >= 2048 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    resize();
    W.build();
  };

  function disposeTree(o) {
    o.traverse(n => { if (n.geometry && n.geometry.userData && n.geometry.userData.own) n.geometry.dispose(); });
  }

  W.build = function () {
    while (scene.children.length) { const c = scene.children[0]; disposeTree(c); scene.remove(c); }
    particles.length = 0;
    PS.models.reset();
    const g = PS.gfx;
    // lights
    hemi = new THREE.HemisphereLight(0xdff3ff, 0x8fbf6a, 0.75); scene.add(hemi);
    sun = new THREE.DirectionalLight(0xfff2dc, 0.9); sun.position.set(12, 22, 10);
    sun.castShadow = g.shadows;
    if (g.shadows) {
      sun.shadow.mapSize.set(g.shadowSize, g.shadowSize);
      const s = sun.shadow.camera; s.left = s.bottom = -24; s.right = s.top = 24; s.near = 1; s.far = 70;
      sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
    }
    scene.add(sun); scene.add(sun.target);
    scene.background = new THREE.Color('#8fd3ff');
    scene.fog = g.fog ? new THREE.Fog('#bfe6ff', 45, 120) : null;

    islandGroup = new THREE.Group(); scene.add(islandGroup); W.islandGroup = islandGroup;
    W.trees = []; W.windows = []; W.ripples = []; W.balls = []; fireLight = null;
    clinicGroup = new THREE.Group(); scene.add(clinicGroup);
    decorGroup = new THREE.Group(); islandGroup.add(decorGroup);
    buildIsland(g); buildClinic();
    W.setScene(W.mode);
    PS.bus.emit('world:rebuilt');
  };

  function recv(m) { m.receiveShadow = PS.gfx.shadows; return m; }
  function cast(m) { m.castShadow = PS.gfx.shadows; return m; }

  function buildIsland(g) {
    const R = W.ISLAND_R; const rnd = U.rng(42);
    // ground layers
    const ground = recv(new THREE.Mesh(new THREE.CylinderGeometry(R, R + 0.6, 1.6, 64), [toon('#7ccf5a'), toon('#7ccf5a'), toon('#7ccf5a')]));
    ground.position.y = -0.8; islandGroup.add(ground);
    const cliff = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.62, R + 1.2, 1.4, 64, 1, true), toon('#c9a676')); cliff.position.y = -2.2; islandGroup.add(cliff);
    const sand = recv(new THREE.Mesh(new THREE.CylinderGeometry(R + 3.2, R + 4.5, 1, 64), toon('#f3dfa8'))); sand.position.y = -1.3; islandGroup.add(sand);
    // checker-ish darker grass patches (AC lawn stripes)
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2, d = rnd() * (R - 4);
      const p = recv(new THREE.Mesh(new THREE.CircleGeometry(1.5 + rnd() * 2.5, 20), toon('#6fc24e')));
      p.rotation.x = -Math.PI / 2; p.position.set(Math.cos(a) * d, 0.005, Math.sin(a) * d); islandGroup.add(p);
    }
    // sea
    const segs = g.water === 'waves' ? 60 : 1;
    const seaGeo = new THREE.PlaneGeometry(260, 260, segs, segs); seaGeo.rotateX(-Math.PI / 2);
    sea = new THREE.Mesh(seaGeo, toon('#4fc3e8', { transparent: true, opacity: 0.92 })); sea.position.y = -0.95; islandGroup.add(sea);
    seaBase = g.water === 'waves' ? Float32Array.from(seaGeo.attributes.position.array) : null;
    // path
    for (let i = 0; i < 16; i++) {
      const t = i / 15; const x = U.lerp(-6, 10, t), z = U.lerp(-4.5, 9, t) + Math.sin(t * 6) * 1.5;
      const st = recv(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.08, 12), toon('#e8d2a0'))); st.position.set(x, 0.03, z); islandGroup.add(st);
    }
    buildPond(); buildHouse(); buildBowls(); buildProps(g);
    // trees
    const treeSpots = [];
    for (let i = 0; i < g.trees; i++) {
      let x, z, tries = 0;
      do { const a = rnd() * Math.PI * 2, d = 6 + rnd() * (R - 7.5); x = Math.cos(a) * d; z = Math.sin(a) * d; tries++; }
      while (tries < 20 && (Math.hypot(x - W.POND.x, z - W.POND.z) < W.POND.r + 2 || Math.hypot(x - W.HOUSE.x, z - W.HOUSE.z) < 5 || treeSpots.some(p => Math.hypot(p[0] - x, p[1] - z) < 3)));
      treeSpots.push([x, z]); const tr = makeTree(x, z, rnd); tr.userData.tree = true; tr.userData.phase = rnd() * 6; W.trees.push(tr); islandGroup.add(tr);
    }
    W.treeSpots = treeSpots;
    // rocks
    for (let i = 0; i < 8; i++) { const a = rnd() * 6.28, d = 8 + rnd() * 9; const r = blob(islandGroup, 0.5 + rnd() * 0.4, 0.35, 0.45, '#a8a8b0', Math.cos(a) * d, 0.15, Math.sin(a) * d); r.receiveShadow = g.shadows; }
    // flowers (instanced)
    if (g.flowers) {
      const cols = ['#ff6fa8', '#fff07a', '#ffffff', '#b38cff', '#ff8a5a', '#7ad0ff'];
      const fl = new THREE.InstancedMesh(PS.models.sphereGeo(), toon('#ffffff'), g.flowers);
      const stem = new THREE.InstancedMesh(PS.models.cylGeo(1), toon('#4caa3a'), g.flowers);
      const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
      for (let i = 0; i < g.flowers; i++) {
        let x, z; do { const a = rnd() * 6.28, d = 2 + rnd() * (R - 3); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (Math.hypot(x - W.POND.x, z - W.POND.z) < W.POND.r + 0.6 || Math.hypot(x - W.HOUSE.x, z - W.HOUSE.z) < 3.8);
        mtx.compose(new THREE.Vector3(x, 0.3, z), q, new THREE.Vector3(0.12, 0.1, 0.12)); fl.setMatrixAt(i, mtx);
        fl.setColorAt(i, col.set(cols[Math.floor(rnd() * cols.length)]));
        mtx.compose(new THREE.Vector3(x, 0.3, z), q, new THREE.Vector3(0.015, 0.3, 0.015)); stem.setMatrixAt(i, mtx);
      }
      fl.castShadow = g.shadows; islandGroup.add(fl); islandGroup.add(stem);
    }
    // grass blades (instanced)
    if (g.grass) {
      const bladeGeo = new THREE.ConeGeometry(0.04, 0.3, 3); bladeGeo.translate(0, 0.15, 0); bladeGeo.userData.own = true;
      grassMat = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: PS.models.gradient() });
      grassMat.onBeforeCompile = sh => {
        sh.uniforms.uTime = { value: 0 }; grassMat.userData.shader = sh;
        sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 ip = instanceMatrix * vec4(0.,0.,0.,1.);\ntransformed.x += sin(uTime*2.0 + ip.x*0.7 + ip.z*0.5) * 0.12 * position.y / 0.3;\ntransformed.z += cos(uTime*1.6 + ip.z*0.6) * 0.06 * position.y / 0.3;\n#endif');
      };
      const gr = new THREE.InstancedMesh(bladeGeo, grassMat, g.grass);
      const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
      for (let i = 0; i < g.grass; i++) {
        let x, z; do { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * (R - 0.5); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (Math.hypot(x - W.POND.x, z - W.POND.z) < W.POND.r + 0.4);
        e.set((rnd() - 0.5) * 0.5, rnd() * 6, (rnd() - 0.5) * 0.5); q.setFromEuler(e);
        const s = 0.6 + rnd() * 0.9;
        mtx.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s, s)); gr.setMatrixAt(i, mtx);
        gr.setColorAt(i, col.setHSL(0.27 + rnd() * 0.05, 0.55, 0.38 + rnd() * 0.15));
      }
      islandGroup.add(gr); W.grass = gr;
    }
    // clouds
    cloudGroup = new THREE.Group(); islandGroup.add(cloudGroup);
    for (let i = 0; i < g.clouds; i++) {
      const c = new THREE.Group(); const n = 3 + Math.floor(rnd() * 3);
      for (let k = 0; k < n; k++) { const m = new THREE.Mesh(PS.models.sphereGeo(), toon('#ffffff')); m.scale.setScalar(1.4 + rnd() * 1.4); m.position.set(k * 1.6 - n * 0.8, rnd() * 0.6, rnd() * 0.8); c.add(m); }
      c.position.set((rnd() - 0.5) * 90, 16 + rnd() * 8, (rnd() - 0.5) * 90); c.userData.speed = 0.3 + rnd() * 0.6; cloudGroup.add(c);
    }
    W.rebuildDecor();
  }

  function buildPond() {
    const P = W.POND, g = new THREE.Group(); g.position.set(P.x, 0, P.z); islandGroup.add(g);
    const wall = recv(cast(new THREE.Mesh(new THREE.CylinderGeometry(P.r + 0.35, P.r + 0.5, 0.55, 40, 1, true), toon('#b8b0a0', { side: THREE.DoubleSide }))));
    wall.position.y = 0.27; g.add(wall);
    const rim = recv(new THREE.Mesh(new THREE.TorusGeometry(P.r + 0.4, 0.18, 8, 48), toon('#d0c8b8'))); rim.rotation.x = Math.PI / 2; rim.position.y = 0.56; g.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.35, 40), toon('#3a8ab0')); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.03; g.add(floor);
    const water = new THREE.Mesh(new THREE.CircleGeometry(P.r + 0.36, 40), toon('#6fd8ff', { transparent: true, opacity: 0.45, depthWrite: false }));
    water.rotation.x = -Math.PI / 2; water.position.y = P.waterY; water.renderOrder = 2; g.add(water); W.pondWater = water;
    // lily pads
    for (let i = 0; i < 4; i++) { const a = i * 1.7, d = 1.5 + (i % 2); const l = new THREE.Mesh(new THREE.CircleGeometry(0.35, 14, 0.3, 5.8), toon('#5ab84a')); l.rotation.x = -Math.PI / 2; l.position.set(Math.cos(a) * d, P.waterY + 0.01, Math.sin(a) * d); g.add(l); }
    W.pondGroup = g;
  }

  function buildHouse() {
    const H = W.HOUSE, g = new THREE.Group(); g.position.set(H.x, 0, H.z); g.rotation.y = 0.5; islandGroup.add(g);
    const walls = cast(recv(new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.6, 3.6), toon('#fff2d6')))); walls.position.y = 1.3; g.add(walls);
    const roof = cast(new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.9, 4), toon('#e8584a'))); roof.position.y = 3.55; roof.rotation.y = Math.PI / 4; roof.scale.set(1.05, 1, 0.92); g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.1), toon('#9a6a3a')); door.position.set(0, 0.75, 1.82); g.add(door);
    blob(g, 0.07, 0.07, 0.07, '#ffd23a', 0.3, 0.75, 1.9, { outline: false });
    [-1.4, 1.4].forEach(x => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.1), new THREE.MeshBasicMaterial({ color: 0x8fd8ff })); w.position.set(x, 1.6, 1.82); g.add(w); W.windows.push(w);
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.14), toon('#ffffff')); f.position.set(x, 1.15, 1.85); g.add(f); });
    const chim = cast(new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.5), toon('#b8a088'))); chim.position.set(1.1, 3.8, -0.5); g.add(chim);
    const mail = new THREE.Group(); mail.position.set(2.8, 0, 2.2); g.add(mail);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8), toon('#8a5a30')); post.position.y = 0.5; mail.add(post);
    const box = cast(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.35, 0.6), toon('#4a90e2'))); box.position.y = 1.1; mail.add(box);
    // fence
    for (let i = 0; i < 9; i++) { const f = cast(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.12), toon('#f4ead8'))); f.position.set(-2.4 + i * 0.6, 0.4, 3.2); g.add(f); }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(5, 0.1, 0.08), toon('#f4ead8')); rail.position.set(0, 0.55, 3.2); g.add(rail);
  }

  function buildBowls() {
    const B = W.BOWLS, g = new THREE.Group(); g.position.set(B.x, 0, B.z); islandGroup.add(g);
    const mat = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.04, 24), toon('#ffb3c6')); mat.position.y = 0.02; mat.scale.z = 0.6; g.add(mat);
    [[-0.45, '#ff7a7a'], [0.45, '#7ab8ff']].forEach(([x, c]) => {
      const b = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.18, 20), toon(c))); b.position.set(x, 0.13, 0); g.add(b);
    });
    W.foodInBowl = blob(g, 0.24, 0.07, 0.24, '#c88a4a', -0.45, 0.22, 0, { outline: false }); W.foodInBowl.visible = false;
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.26, 16), toon('#8fdcff')); water.rotation.x = -Math.PI / 2; water.position.set(0.45, 0.22, 0); g.add(water); W.waterInBowl = water;
  }

  function buildProps(g) {
    // lighthouse on the north-east shore
    const lh = new THREE.Group(); lh.position.set(13, 0, -12); islandGroup.add(lh);
    for (let i = 0; i < 4; i++) { const c = cast(new THREE.Mesh(new THREE.CylinderGeometry(1.1 - i * 0.12, 1.2 - i * 0.12, 1.4, 16), toon(i % 2 ? '#e8403a' : '#ffffff'))); c.position.y = 0.7 + i * 1.4; lh.add(c); }
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.8, 12), new THREE.MeshBasicMaterial({ color: 0xfff6c0 })); lamp.position.y = 6.1; lh.add(lamp); W.lighthouseLamp = lamp;
    const cap = cast(new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.8, 12), toon('#3a3a48'))); cap.position.y = 6.9; lh.add(cap);
    // wooden dock + bobbing boat (south shore)
    const dock = new THREE.Group(); dock.position.set(-4, 0, W.ISLAND_R - 0.5); islandGroup.add(dock);
    for (let i = 0; i < 6; i++) { const pl = recv(cast(new THREE.Mesh(new THREE.BoxGeometry(2, 0.15, 0.9), toon(i % 2 ? '#c89058' : '#b8804a')))); pl.position.set(0, -0.05, i * 0.95); dock.add(pl); }
    [[-0.9, 0], [0.9, 0], [-0.9, 5], [0.9, 5]].forEach(([x, z]) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.6, 8), toon('#8a5a30')); post.position.set(x, -0.5, z); dock.add(post); });
    boat = new THREE.Group(); boat.position.set(-1.6, -0.8, W.ISLAND_R + 4.5); islandGroup.add(boat);
    const hull = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.6, 0.5, 12, 1, false, 0, Math.PI), toon('#f2f2f2', { side: THREE.DoubleSide }))); hull.rotation.z = Math.PI / 2; hull.rotation.y = Math.PI / 2; hull.scale.set(1, 2.2, 1); boat.add(hull);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), toon('#8a5a30')); mast.position.y = 1.1; boat.add(mast);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.8, 3), toon('#ffb3c6')); sail.scale.z = 0.08; sail.position.set(0, 1.3, 0.3); boat.add(sail);
    // campfire with flickering light
    const cf = new THREE.Group(); cf.position.set(3, 0, 6); islandGroup.add(cf);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; blob(cf, 0.22, 0.14, 0.18, '#a8a8b0', Math.cos(a) * 0.55, 0.08, Math.sin(a) * 0.55); }
    [0, 1.2, 2.4].forEach(a => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.8, 6), toon('#7a4a24')); l.rotation.set(Math.PI / 2, a, 0.3); l.position.y = 0.12; cf.add(l); });
    fireMesh = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.6, 8), new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 0.9 })); fireMesh.position.y = 0.4; cf.add(fireMesh);
    if (PS.gfx.shadows && PS.gfx.shadowSize >= 2048) { fireLight = new THREE.PointLight(0xff9a40, 0, 8, 2); fireLight.position.y = 0.8; cf.add(fireLight); }
    // stepping logs as seats
    [[-1.4, 0.4], [1.4, -0.3]].forEach(([x, z]) => { const s = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 10), toon('#9a6a3a'))); s.position.set(x, 0.2, z); cf.add(s); });
  }

  // ---------- toy ball ----------
  W.spawnBall = function (x, z) { const b = blob(scene, 0.15, 0.15, 0.15, '#ff5a6a', x, 0.15, z); b.userData.t = 0; W.balls.push(b); return b; };
  W.removeBall = function (b) { scene.remove(b); W.balls = W.balls.filter(o => o !== b); };

  function makeTree(x, z, rnd) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const trunk = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.6, 8), toon('#9a6a3a'))); trunk.position.y = 0.8; g.add(trunk);
    if (rnd() < 0.35) { // cedar
      for (let i = 0; i < 3; i++) { const c = cast(new THREE.Mesh(new THREE.ConeGeometry(1.5 - i * 0.35, 1.4, 10), toon('#3f9a4a'))); c.position.y = 1.6 + i * 0.75; g.add(c); }
    } else {
      const col = rnd() < 0.2 ? '#ffb3d1' : '#5cbf4a';
      [[0, 2.4, 0, 1.4], [0.7, 2.1, 0.3, 0.9], [-0.6, 2.2, -0.2, 1], [0, 3.1, 0, 0.9]].forEach(([a, b, c, s]) => { const m = blob(g, s, s * 0.9, s, col, a, b, c, { ok: 1.04 }); m.receiveShadow = PS.gfx.shadows; });
      if (col !== '#ffb3d1' && rnd() < 0.6) { const fc = U.pick(['#ff8a2a', '#ff4a4a', '#ffd84a'], rnd); for (let i = 0; i < 4; i++) { const a = i * 1.6; blob(g, 0.17, 0.17, 0.17, fc, Math.cos(a) * 1.2, 2.1 + (i % 2) * 0.5, Math.sin(a) * 1.2, { outline: false }); } }
    }
    return g;
  }

  // ---------- decor ----------
  function makeDecor(model) {
    const g = new THREE.Group();
    switch (model) {
      case 'bed': { const t = cast(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.22, 10, 24), toon('#ff9ec0'))); t.rotation.x = Math.PI / 2; t.position.y = 0.2; g.add(t);
        blob(g, 0.55, 0.08, 0.55, '#fff0f5', 0, 0.12, 0, { outline: false }); break; }
      case 'post': { const p = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2, 10), toon('#d8b888'))); p.position.y = 1; g.add(p);
        [0.6, 1.3, 2].forEach((y, i) => { const d = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.5 - i * 0.08, 0.5 - i * 0.08, 0.1, 16), toon('#8a6ac8'))); d.position.y = y; g.add(d); }); break; }
      case 'birdbath': { const p = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 0.9, 10), toon('#c8c8d0'))); p.position.y = 0.45; g.add(p);
        const b = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.3, 0.18, 18), toon('#d8d8e0'))); b.position.y = 0.95; g.add(b);
        const w = new THREE.Mesh(new THREE.CircleGeometry(0.48, 18), toon('#8fdcff')); w.rotation.x = -Math.PI / 2; w.position.y = 1.05; g.add(w); break; }
      case 'lamp': { const p = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.8, 8), toon('#3a3a48'))); p.position.y = 0.9; g.add(p);
        const l = new THREE.Mesh(PS.models.sphereGeo(), new THREE.MeshBasicMaterial({ color: 0xfff2a8 })); l.scale.setScalar(0.22); l.position.y = 1.9; g.add(l); g.userData.bulb = l; break; }
      case 'bench': { const s = cast(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.5), toon('#b8783a'))); s.position.y = 0.5; g.add(s);
        const b = cast(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.08), toon('#b8783a'))); b.position.set(0, 0.8, -0.22); g.add(b);
        [-0.7, 0.7].forEach(x => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.45), toon('#3a3a48')); l.position.set(x, 0.25, 0); g.add(l); }); break; }
      case 'mushroom': { const st = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.5, 10), toon('#fff4e0'))); st.position.y = 0.25; g.add(st);
        const cap = blob(g, 0.5, 0.3, 0.5, '#e8403a', 0, 0.55, 0); for (let i = 0; i < 5; i++) { const a = i * 1.25; blob(g, 0.08, 0.04, 0.08, '#ffffff', Math.cos(a) * 0.3, 0.74, Math.sin(a) * 0.3, { outline: false }); } break; }
      case 'tree': return makeTree(0, 0, U.rng(Math.floor(Math.random() * 1000)));
      case 'fountain': { const b = cast(recv(new THREE.Mesh(new THREE.CylinderGeometry(1, 1.1, 0.4, 20), toon('#c8c8d0')))); b.position.y = 0.2; g.add(b);
        const w = new THREE.Mesh(new THREE.CircleGeometry(0.9, 20), toon('#8fdcff')); w.rotation.x = -Math.PI / 2; w.position.y = 0.41; g.add(w);
        const c = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1, 10), toon('#d8d8e0'))); c.position.y = 0.8; g.add(c);
        const t = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.15, 16), toon('#d8d8e0'))); t.position.y = 1.3; g.add(t);
        const sp = new THREE.Mesh(PS.models.sphereGeo(), toon('#bfeeff', { transparent: true, opacity: 0.7 })); sp.scale.set(0.12, 0.35, 0.12); sp.position.y = 1.6; g.add(sp); g.userData.spray = sp; break; }
      case 'picnic': { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 32, 32); x.fillStyle = '#e8403a'; x.fillRect(0, 0, 16, 16); x.fillRect(16, 16, 16, 16);
        const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(4, 4); tx.magFilter = THREE.NearestFilter;
        const bl = recv(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshToonMaterial({ map: tx, gradientMap: PS.models.gradient() }))); bl.rotation.x = -Math.PI / 2; bl.position.y = 0.02; g.add(bl);
        const bk = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.35, 10), toon('#c89058'))); bk.position.set(0.5, 0.2, 0.4); g.add(bk);
        blob(g, 0.12, 0.12, 0.12, '#ff4a4a', -0.4, 0.12, -0.3); blob(g, 0.1, 0.1, 0.1, '#ffd84a', -0.6, 0.1, 0.1); break; }
      case 'tent': { const t = cast(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.6, 4), toon('#ff9a40'))); t.position.y = 0.8; t.rotation.y = Math.PI / 4; g.add(t);
        const d = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 3), toon('#5a3a20')); d.position.set(0, 0.45, 0.62); d.scale.z = 0.2; g.add(d); break; }
      case 'flowerbed': { const bd = cast(recv(new THREE.Mesh(new THREE.BoxGeometry(2, 0.3, 0.9), toon('#9a6a3a')))); bd.position.y = 0.15; g.add(bd);
        const soil = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.05, 0.75), toon('#6a4a2a')); soil.position.y = 0.31; g.add(soil);
        for (let i = 0; i < 10; i++) blob(g, 0.11, 0.11, 0.11, ['#ff6fa8', '#ffe14a', '#b38cff', '#ff8a5a'][i % 4], -0.8 + (i % 5) * 0.4, 0.45, i < 5 ? -0.18 : 0.18, { outline: false }); break; }
    }
    return g;
  }
  W.rebuildDecor = function () {
    if (!decorGroup) return;
    while (decorGroup.children.length) decorGroup.remove(decorGroup.children[0]);
    const list = (PS.game && PS.game.state && PS.game.state.decor) || [];
    list.forEach((d, i) => { const it = PS.ITEMS[d.id]; if (!it) return; const m = makeDecor(it.model); m.position.set(d.x, 0, d.z); m.rotation.y = d.r || 0; m.userData.decorIndex = i; m.traverse(o => { o.userData.decorRoot = m; }); decorGroup.add(m); });
  };
  W.decorObjects = () => decorGroup ? decorGroup.children : [];
  W._noop = function () {
  };

  // ---------- vet clinic ----------
  function buildClinic() {
    const g = clinicGroup;
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    x.fillStyle = '#d8f2ea'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#bfe8dc'; x.fillRect(0, 0, 32, 32); x.fillRect(32, 32, 32, 32);
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(8, 8); tex.magFilter = THREE.NearestFilter;
    const floor = recv(new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshToonMaterial({ map: tex, gradientMap: PS.models.gradient() }))); floor.rotation.x = -Math.PI / 2; g.add(floor);
    const wallM = toon('#fff6ea');
    const back = recv(new THREE.Mesh(new THREE.BoxGeometry(16, 6, 0.3), wallM)); back.position.set(0, 3, -5); g.add(back);
    const left = recv(new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 12), wallM)); left.position.set(-6, 3, 0); g.add(left);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 0.32), toon('#7fd1c0')); stripe.position.set(0, 1.2, -5); g.add(stripe);
    // exam table
    const top = cast(recv(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.3), toon('#dfe6ee')))); top.position.set(0, 0.95, 0); g.add(top);
    const leg = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, 0.9, 12), toon('#9aa4b0'))); leg.position.set(0, 0.45, 0); g.add(leg);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(2, 0.04, 1), toon('#9fe0ff')); pad.position.set(0, 1.02, 0); g.add(pad);
    // cabinet + jars
    const cab = cast(new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.6, 0.8), toon('#ffffff'))); cab.position.set(-3.6, 0.8, -4.4); g.add(cab);
    ['#ff8a8a', '#8ad0ff', '#ffe08a'].forEach((col, i) => { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.4, 12), toon(col)); j.position.set(-4.3 + i * 0.6, 1.8, -4.4); g.add(j); });
    // poster with cross
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), toon('#ffffff')); poster.position.set(2.5, 3.2, -4.84); g.add(poster);
    const cr1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.32), toon('#ff5a6a')); cr1.position.set(2.5, 3.2, -4.83); g.add(cr1);
    const cr2 = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 1), toon('#ff5a6a')); cr2.position.set(2.5, 3.2, -4.83); g.add(cr2);
    // plant
    const pot = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.6, 12), toon('#e8885a'))); pot.position.set(4.5, 0.3, -4); g.add(pot);
    [[0, 1, 0], [0.3, 0.85, 0.1], [-0.3, 0.9, -0.1]].forEach(p => blob(g, 0.35, 0.45, 0.35, '#5cbf4a', 4.5 + p[0], p[1], -4 + p[2]));
    // scale + window
    const sc = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.8), toon('#c8d0d8')); sc.position.set(3.2, 0.06, 1.5); g.add(sc);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), toon('#9fdcff')); win.position.set(-1.5, 3.4, -4.84); g.add(win);
    // ===== waiting room (x 6..16) with doorway into the exam room =====
    W.tankFish = [];
    const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x2 = c2.getContext('2d');
    x2.fillStyle = '#f0d9a8'; x2.fillRect(0, 0, 64, 64); x2.fillStyle = '#e4c890'; for (let i = 0; i < 4; i++) x2.fillRect(0, i * 16, 64, 2);
    const tex2 = new THREE.CanvasTexture(c2); tex2.wrapS = tex2.wrapT = THREE.RepeatWrapping; tex2.repeat.set(5, 6);
    const floor2 = recv(new THREE.Mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshToonMaterial({ map: tex2, gradientMap: PS.models.gradient() }))); floor2.rotation.x = -Math.PI / 2; floor2.position.set(11.15, 0.005, 1); g.add(floor2);
    const wallW = toon('#fff0d8');
    const back2 = recv(new THREE.Mesh(new THREE.BoxGeometry(10, 6, 0.3), wallW)); back2.position.set(11.15, 3, -5); g.add(back2);
    const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(10, 0.4, 0.32), toon('#ffb3c6')); stripe2.position.set(11.15, 1.2, -5); g.add(stripe2);
    // divider wall with a doorway (z 0.4 .. 2.6)
    const div1 = recv(new THREE.Mesh(new THREE.BoxGeometry(0.3, 3, 5.4), wallM)); div1.position.set(6.15, 1.5, -2.3); g.add(div1);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 2.2), toon('#7fd1c0')); lintel.position.set(6.15, 2.75, 1.5); g.add(lintel);
    [0.4, 2.6].forEach(z => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.36, 3, 0.16), toon('#7fd1c0')); post.position.set(6.15, 1.5, z); g.add(post); });
    // right wall with the front door
    const rw = recv(new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 5.4), wallW)); rw.position.set(16.2, 3, -2.3); g.add(rw);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 1.6), toon('#c87a4a')); door.position.set(16.1, 1.2, 1.5); g.add(door); W.frontDoor = door;
    const knob = new THREE.Mesh(PS.models.sphereGeo(), toon('#ffd65a')); knob.scale.setScalar(0.07); knob.position.set(16.0, 1.15, 2.0); g.add(knob);
    const mat2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 1.8), toon('#7fd1c0')); mat2.position.set(15.3, 0.01, 1.5); g.add(mat2);
    // chairs along the back wall
    W.SEATS.forEach(([sx, sz]) => {
      const seat = cast(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.7), toon('#ff8fb1'))); seat.position.set(sx, 0.45, sz); g.add(seat);
      const bk = cast(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.12), toon('#ff8fb1'))); bk.position.set(sx, 0.85, sz - 0.33); g.add(bk);
      [[-0.33, -0.28], [0.33, -0.28], [-0.33, 0.28], [0.33, 0.28]].forEach(([lx, lz]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 6), toon('#9aa4b0')); l.position.set(sx + lx, 0.22, sz + lz); g.add(l); });
    });
    // reception desk + receptionist bell
    const desk = cast(recv(new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 0.9), toon('#7fd1c0')))); desk.position.set(W.DESK.x, 0.55, W.DESK.z); g.add(desk);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 1.05), toon('#ffffff')); deskTop.position.set(W.DESK.x, 1.13, W.DESK.z); g.add(deskTop);
    const bell = new THREE.Mesh(PS.models.sphereGeo(), toon('#ffd65a')); bell.scale.set(0.12, 0.08, 0.12); bell.position.set(W.DESK.x - 0.8, 1.2, W.DESK.z); g.add(bell);
    const pc = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.05), toon('#3a3a48')); pc.position.set(W.DESK.x + 0.5, 1.4, W.DESK.z - 0.1); g.add(pc);
    // fish tank, magazine table, plants, sign
    const tank = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.5), new THREE.MeshToonMaterial({ color: 0x8fdcff, transparent: true, opacity: 0.6, gradientMap: PS.models.gradient() })); tank.position.set(8.4, 1.6, -4.6); g.add(tank);
    [[-0.3, 0.1, '#ff9f43'], [0.35, -0.1, '#ffd65a']].forEach(([fx, fy, fc]) => { const f = new THREE.Mesh(PS.models.sphereGeo(), toon(fc)); f.scale.set(0.1, 0.06, 0.04); f.position.set(8.4 + fx, 1.6 + fy, -4.5); g.add(f); W.tankFish = (W.tankFish || []).concat(f); });
    const tbl = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 16), toon('#e8c890'))); tbl.position.set(11, 0.42, -1.2); g.add(tbl);
    const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 6), toon('#9aa4b0')); tl.position.set(11, 0.21, -1.2); g.add(tl);
    ['#ff8a8a', '#7ab8ff'].forEach((mc, i) => { const mg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, 0.45), toon(mc)); mg.position.set(10.85 + i * 0.25, 0.48 + i * 0.03, -1.2); mg.rotation.y = i * 0.4; g.add(mg); });
    [[6.9, -4.3], [15.5, -4.3]].forEach(([px, pz]) => { const pp = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.6, 12), toon('#e8885a'))); pp.position.set(px, 0.3, pz); g.add(pp); [[0, 1, 0], [0.3, 0.85, 0.1], [-0.3, 0.9, -0.1]].forEach(q => blob(g, 0.35, 0.45, 0.35, '#5cbf4a', px + q[0], q[1], pz + q[2])); });
    const sc2 = document.createElement('canvas'); sc2.width = 256; sc2.height = 64; const sx2 = sc2.getContext('2d'); sx2.fillStyle = '#fffbea'; sx2.fillRect(0, 0, 256, 64); sx2.fillStyle = '#6b4f3a'; sx2.font = 'bold 30px "Space Grotesk", sans-serif'; sx2.textAlign = 'center'; sx2.fillText('🐾 Waiting Room', 128, 43);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc2) })); sign.position.set(11.6, 3.1, -4.83); g.add(sign);
  }

  // zoom: factor < 1 zooms in, > 1 zooms out (smoothly eased in W.update)
  W.zoom = function (f) { cam.dist = U.clamp(cam.dist * f, cam.minD, cam.maxD); PS.bus && PS.bus.emit('cam:zoom', cam.dist); return cam.dist; };
  W.zoomLevel = function () { return 1 - (Math.log(cam.dist) - Math.log(cam.minD)) / (Math.log(cam.maxD) - Math.log(cam.minD)); };
  W.setZoomLevel = function (k) { cam.dist = Math.exp(Math.log(cam.maxD) - U.clamp(k, 0, 1) * (Math.log(cam.maxD) - Math.log(cam.minD))); PS.bus && PS.bus.emit('cam:zoom', cam.dist); };
  W.resetCamera = function () { cam.yaw = 0.6; cam.pitch = 0.55; cam.dist = W.mode === 'clinic' ? 4.2 : 9; if (W.mode !== 'clinic' && !cam.follow) cam.goal.set(0, 0.5, 0); };
  W.lobbyView = function () { cam.follow = null; cam.goal.set(W.LOBBY_VIEW.x, W.LOBBY_VIEW.y, W.LOBBY_VIEW.z); cam.dist = 11.5; cam.pitch = 0.42; cam.yaw = 0.05; };
  W.examView = function () { cam.follow = null; cam.goal.copy(W.CLINIC_TABLE).add(new THREE.Vector3(0, 0.2, 0)); cam.dist = 4.2; cam.pitch = 0.35; cam.yaw = 0.3; };
  W.focus = function (obj) { cam.follow = obj; cam.dist = 4; cam.pitch = 0.35; };
  W.setScene = function (mode) {
    W.mode = mode;
    if (!islandGroup) return;
    islandGroup.visible = mode === 'island';
    clinicGroup.visible = mode === 'clinic';
    scene.background = new THREE.Color(mode === 'clinic' ? '#cfeee6' : '#8fd3ff');
    if (mode === 'clinic') { cam.follow = null; cam.goal.copy(W.CLINIC_TABLE).add(new THREE.Vector3(0, 0.2, 0)); cam.dist = 4.2; cam.pitch = 0.35; cam.yaw = 0.3; }
    else { cam.dist = 9; cam.pitch = 0.55; }
  };

  // ---------- particles (emoji sprites) ----------
  const emojiTex = {};
  function eTex(e) {
    if (emojiTex[e]) return emojiTex[e];
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    x.font = '48px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 32, 36);
    return (emojiTex[e] = new THREE.CanvasTexture(c));
  }
  W.emojiTex = eTex;
  W.burst = function (pos, emoji, n = 6) {
    const max = PS.gfx.particles; if (!max) return;
    n = Math.min(n, Math.max(1, Math.floor(max / 20)));
    for (let i = 0; i < n; i++) {
      if (particles.length >= max) break;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: eTex(emoji), transparent: true, depthWrite: false }));
      s.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.6, Math.random() * 0.4, (Math.random() - 0.5) * 0.6));
      s.scale.setScalar(0.35 + Math.random() * 0.2);
      s.userData = { v: new THREE.Vector3((Math.random() - 0.5) * 0.8, 1.4 + Math.random(), (Math.random() - 0.5) * 0.8), life: 1.3 + Math.random() * 0.5 };
      scene.add(s); particles.push(s);
    }
  };

  // ---------- camera input ----------
  function setupInput() {
    let down = null, moved = 0, pinch = 0;
    const pts = new Map();
    W._bindCanvas = function (el) {
      const act = (type, e) => PS.activity && PS.activity.pointer(type, e);
      el.addEventListener('pointerdown', e => { if (act('down', e)) { try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } return; } el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); down = { x: e.clientX, y: e.clientY, b: e.button }; moved = 0; if (pts.size === 2) pinch = dist2(); });
      el.addEventListener('pointermove', e => {
        if (act('move', e)) return;
        if (!pts.has(e.pointerId)) return;
        const p = pts.get(e.pointerId); const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
        if (pts.size === 2) { // pinch = zoom, two-finger drag = pan
          const d = dist2(); if (pinch) { W.zoom(pinch / d); cam.shown = cam.dist; } pinch = d; moved += 10;
          const hx = dx / 2, hy = dy / 2, k = cam.dist * 0.0016; cam.follow = null;
          cam.goal.x -= (Math.cos(cam.yaw) * hx - Math.sin(cam.yaw) * hy) * k; cam.goal.z -= (-Math.sin(cam.yaw) * hx - Math.cos(cam.yaw) * hy) * k;
          const r = Math.hypot(cam.goal.x, cam.goal.z); if (r > 26) { cam.goal.x *= 26 / r; cam.goal.z *= 26 / r; }
          W.lastInput = performance.now(); return;
        }
        moved += Math.abs(dx) + Math.abs(dy);
        if (moved > 4 && (down.b === 2 || e.shiftKey)) { // pan
          cam.follow = null; const k = cam.dist * 0.0016;
          cam.goal.x -= (Math.cos(cam.yaw) * dx - Math.sin(cam.yaw) * dy) * k; cam.goal.z -= (-Math.sin(cam.yaw) * dx - Math.cos(cam.yaw) * dy) * k;
          const r = Math.hypot(cam.goal.x, cam.goal.z); if (r > 26) { cam.goal.x *= 26 / r; cam.goal.z *= 26 / r; }
        } else if (moved > 4) { cam.yaw -= dx * 0.008; cam.pitch = U.clamp(cam.pitch + dy * 0.006, 0.08, 1.45); }
        W.lastInput = performance.now();
      });
      const up = e => {
        if (act('up', e)) { pts.delete(e.pointerId); if (pts.size === 0) down = null; return; }
        pts.delete(e.pointerId); if (pts.size < 2) pinch = 0;
        if (down && moved < 6 && pts.size === 0) PS.bus.emit('world:click', { x: e.clientX, y: e.clientY });
        if (pts.size === 0) down = null;
      };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      el.addEventListener('wheel', e => { e.preventDefault(); const d = e.ctrlKey ? e.deltaY * 3 : e.deltaY; W.zoom(Math.exp(U.clamp(d, -120, 120) * 0.0015)); }, { passive: false });
      el.addEventListener('contextmenu', e => e.preventDefault());
    };
    function dist2() { const a = [...pts.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1; }
  }

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  W.raycast = function (x, y, objs) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(objs, true);
  };
  W.groundPoint = function (x, y, h = 0) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -h); const out = new THREE.Vector3();
    return ray.ray.intersectPlane(pl, out) ? out : null;
  };
  W.toScreen = function (v3) {
    const v = v3.clone().project(camera); const r = renderer.domElement.getBoundingClientRect();
    return { x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height, vis: v.z < 1 };
  };

  // ---------- per-frame ----------
  const skyDay = new THREE.Color('#8fd3ff'), skyDusk = new THREE.Color('#ffb38a'), skyNight = new THREE.Color('#1d2b5a');
  W.update = function (dt, t) {
    // camera
    if (cam.follow) cam.goal.copy(cam.follow.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0, 0.5, 0));
    cam.target.lerp(cam.goal, 1 - Math.pow(0.002, dt));
    const cp = Math.cos(cam.pitch);
    cam.shown = cam.shown === undefined ? cam.dist : cam.shown + (cam.dist - cam.shown) * (1 - Math.pow(0.0005, dt));
    const dd = cam.shown;
    camera.position.set(cam.target.x + Math.sin(cam.yaw) * cp * dd, cam.target.y + Math.sin(cam.pitch) * dd, cam.target.z + Math.cos(cam.yaw) * cp * dd);
    camera.lookAt(cam.target);
    // day/night
    if (W.mode === 'island') {
      if (W.dayCycle) W.timeOfDay = (W.timeOfDay + dt / 30) % 24;
      const h = W.timeOfDay; const day = U.clamp(Math.sin((h - 6) / 12 * Math.PI) * 1.4, 0, 1);
      const dusk = U.clamp(1 - Math.abs(h - 18.5) / 1.8, 0, 1) + U.clamp(1 - Math.abs(h - 6) / 1.5, 0, 1);
      const col = skyNight.clone().lerp(skyDay, day).lerp(skyDusk, U.clamp(dusk, 0, 0.7));
      scene.background.copy(col); if (scene.fog) scene.fog.color.copy(col).lerp(new THREE.Color('#ffffff'), 0.25);
      sun.intensity = 0.15 + day * 0.85; hemi.intensity = 0.35 + day * 0.45;
      const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
      sun.position.set(Math.cos(a) * 20 + 4, Math.max(4, Math.sin(a) * 25 + 8), 10);
      if (cloudGroup) cloudGroup.children.forEach(c => { c.position.x += c.userData.speed * dt; if (c.position.x > 60) c.position.x = -60; });
      if (decorGroup) decorGroup.children.forEach(d => { if (d.userData.bulb) d.userData.bulb.material.color.set(day < 0.4 ? '#ffe06a' : '#fff8d8'); });
      if (seaBase) {
        const p = sea.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = seaBase[i * 3], z = seaBase[i * 3 + 2]; p.array[i * 3 + 1] = Math.sin(x * 0.25 + t * 1.2) * 0.12 + Math.cos(z * 0.3 + t) * 0.1; }
        p.needsUpdate = true;
      }
      if (W.pondWater) W.pondWater.material.opacity = 0.42 + Math.sin(t * 2) * 0.04;
    } else { sun.intensity = 0.9; hemi.intensity = 0.8; sun.position.set(6, 14, 8); }
    if (cam.auto && performance.now() - (W.lastInput || 0) > 3000 && !PS.ui.reduceMotion) cam.yaw += dt * 0.08;
    if (W.mode === 'island') {
      if (grassMat && grassMat.userData.shader && !PS.ui.reduceMotion) grassMat.userData.shader.uniforms.uTime.value = t;
      W.trees.forEach(tr => { tr.rotation.z = Math.sin(t * 0.9 + tr.userData.phase) * 0.015; tr.rotation.x = Math.cos(t * 0.7 + tr.userData.phase) * 0.01; });
      const night = W.isNight() || W.timeOfDay > 19;
      W.windows.forEach(w => w.material.color.set(night ? '#ffd86a' : '#8fd8ff'));
      if (W.lighthouseLamp) W.lighthouseLamp.material.color.set(night ? (Math.sin(t * 3) > 0 ? '#ffffff' : '#ffe680') : '#fff6c0');
      if (fireMesh) { fireMesh.scale.set(1 + Math.sin(t * 13) * 0.1, 1 + Math.sin(t * 17) * 0.18, 1); fireMesh.material.color.set(Math.sin(t * 9) > 0 ? '#ffa030' : '#ff7020'); }
      if (fireLight) fireLight.intensity = night ? 1.6 + Math.sin(t * 15) * 0.3 : 0;
      if (boat) { boat.position.y = -0.8 + Math.sin(t * 1.3) * 0.12; boat.rotation.z = Math.sin(t * 1.1) * 0.06; }
      if (decorGroup) decorGroup.children.forEach(d => { if (d.userData.spray) d.userData.spray.scale.y = 0.35 + Math.sin(t * 6) * 0.05; });
      W.balls.forEach(b => { b.userData.t += dt; b.position.y = 0.15 + Math.abs(Math.sin(b.userData.t * 6)) * 0.4 * Math.max(0, 1 - b.userData.t / 2); });
      // pond ripples
      if (Math.random() < dt * 0.8 && W.pondGroup) {
        const r = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.16, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }));
        r.rotation.x = -Math.PI / 2; const a = Math.random() * 6.28, d = Math.random() * (W.POND.r - 0.5); r.position.set(Math.cos(a) * d, W.POND.waterY + 0.02, Math.sin(a) * d);
        W.pondGroup.add(r); W.ripples.push(r);
      }
      for (let i = W.ripples.length - 1; i >= 0; i--) { const r = W.ripples[i]; r.scale.multiplyScalar(1 + dt * 1.2); r.material.opacity -= dt * 0.4; if (r.material.opacity <= 0) { r.parent.remove(r); r.geometry.dispose(); r.material.dispose(); W.ripples.splice(i, 1); } }
    }
    if (PS.weather) PS.weather.update(dt, t);
    // particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.userData.life -= dt;
      p.position.addScaledVector(p.userData.v, dt); p.userData.v.y -= dt * 1.2;
      p.material.opacity = U.clamp(p.userData.life, 0, 1);
      if (p.userData.life <= 0) { scene.remove(p); p.material.dispose(); particles.splice(i, 1); }
    }
  };
  W.render = function () { renderer.render(scene, camera); };
  W.isNight = function () { return W.timeOfDay < 6 || W.timeOfDay > 20; };
})();
