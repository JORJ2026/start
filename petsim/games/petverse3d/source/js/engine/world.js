/* PetVerse 3D — renderer, graphics presets, environment (yard, habitats, clinic), camera, particles, day/night */
PS.PRESETS = (function () {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  return {
    potato: { label: '🥔 Potato', pr: .5, aa: false, shadows: false, shadowSize: 512, shells: 0, tex: 128, seg: 8, grass: 0, lambert: true, trees: 4, stars: 0, desc: 'Flat lighting, no fur, half resolution. Runs on a toaster.' },
    low: { label: '🔋 Low', pr: .75, aa: false, shadows: false, shadowSize: 512, shells: 0, tex: 256, seg: 12, grass: 0, lambert: false, trees: 8, stars: 300, desc: 'PBR lighting, no shadows, no fur shells.' },
    medium: { label: '⚖️ Medium', pr: 1, aa: true, shadows: true, shadowSize: 1024, shells: 8, tex: 512, seg: 18, grass: 5000, trees: 12, stars: 800, desc: 'Shadows, 8-layer fur, grass.' },
    high: { label: '✨ High', pr: Math.min(dpr, 1.5), aa: true, shadows: true, shadowSize: 2048, shells: 16, tex: 1024, seg: 24, grass: 14000, soft: true, trees: 16, stars: 1500, desc: 'Soft shadows, 16-layer fur, dense grass.' },
    ultra: { label: '💎 Ultra', pr: dpr, aa: true, shadows: true, shadowSize: 4096, shells: 28, tex: 1024, seg: 32, grass: 28000, soft: true, trees: 20, stars: 2500, desc: '28-layer fur, 4K shadows, native resolution.' },
    super: { label: '🖥️ Super Computer', pr: Math.min(dpr * 1.5, 3), aa: true, shadows: true, shadowSize: 4096, shells: 48, tex: 2048, seg: 44, grass: 60000, soft: true, trees: 26, stars: 4000, desc: '48-layer fur, supersampled, 60k grass blades. Bring a GPU.' }
  };
})();

PS.World = (function () {
  const W = {};
  const V3 = THREE.Vector3;
  const col = h => new THREE.Color(h).convertSRGBToLinear();
  let Q;
  W.time = 0;

  W.HAB = {
    yard: { type: 'yard', min: new V3(-13, 0, -4.5), max: new V3(13, 0, 17), food: new V3(-1.3, 0, -4.6), water: new V3(-.5, 0, -4.6), bed: new V3(2.6, 0, -5.2) },
    pen: { type: 'pen', c: new V3(-5.5, 0, 3.2), r: 1.25, food: new V3(-4.8, 0, 3.8), water: new V3(-4.75, 0, 3.0), bed: new V3(-6.2, 0, 3.6) },
    perch: { type: 'perch', min: new V3(3.2, .05, .8), max: new V3(8, 3.2, 5.6), c: new V3(5.6, 0, 3.2), top: 1.75, food: new V3(5.6, 1.48, 3.2) },
    aqua: { type: 'aqua', min: new V3(-6.15, .95, -6.75), max: new V3(-4.85, 1.45, -6.05), c: new V3(-5.5, 1.2, -6.4) },
    pond: { type: 'pond', c: new V3(8.5, 0, 12.5), r: 1.7, y0: .1, y1: .32 },
    terra: { type: 'terra', min: new V3(4.65, .78, -6.65), max: new V3(6.35, .78, -6.05), c: new V3(5.5, .78, -6.35), food: new V3(5.1, .8, -6.3), water: new V3(6.0, .8, -6.25) }
  };

  /* ---------------- renderer ---------------- */
  function makeRenderer() {
    if (W.renderer) { W.renderer.dispose(); W.renderer.domElement.remove(); }
    const r = new THREE.WebGLRenderer({ antialias: Q.aa, powerPreference: 'high-performance' });
    r.setPixelRatio(Q.pr);
    r.setSize(W.el.clientWidth, W.el.clientHeight);
    r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = Q.lambert ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = Q.shadows;
    r.shadowMap.type = Q.soft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    r.domElement.id = 'gl';
    W.el.prepend(r.domElement);
    W.renderer = r;
    W.controls && W.controls.bind(r.domElement);
  }

  W.init = function (el, quality) {
    W.el = el; Q = quality;
    W.scene = new THREE.Scene();
    W.camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, .02, 900);
    W.camera.position.set(0, 3.2, 8);
    W.controls = new OrbitCam(W.camera);
    makeRenderer();
    W.controls.bind(W.renderer.domElement);
    buildLights(); buildSky(); buildYard(); buildClinic();
    W.fx = new FX(W.scene);
    W.setScene('yard');
    window.addEventListener('resize', W.resize);
  };
  W.resize = function () {
    if (!W.renderer) return;
    W.camera.aspect = W.el.clientWidth / Math.max(1, W.el.clientHeight); W.camera.updateProjectionMatrix();
    W.renderer.setSize(W.el.clientWidth, W.el.clientHeight);
  };
  W.setQuality = function (quality) {
    const needNew = !W.renderer || quality.aa !== Q.aa;
    Q = quality;
    if (needNew) makeRenderer();
    else { W.renderer.setPixelRatio(Q.pr); W.renderer.shadowMap.enabled = Q.shadows; W.renderer.shadowMap.type = Q.soft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; W.renderer.toneMapping = Q.lambert ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping; W.resize(); }
    W.sun.castShadow = Q.shadows;
    if (W.sun.shadow.map) { W.sun.shadow.map.dispose(); W.sun.shadow.map = null; }
    W.sun.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
    W.scene.traverse(o => { if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); } if (o.isMesh && o.userData.env) { o.castShadow = Q.shadows && o.userData.cast !== false; o.receiveShadow = Q.shadows; } });
    buildGrass(); buildStars();
  };

  /* ---------------- lights & sky ---------------- */
  function buildLights() {
    W.hemi = new THREE.HemisphereLight(0xcfe6ff, 0x5a6a3a, .7); W.scene.add(W.hemi);
    W.sun = new THREE.DirectionalLight(0xfff1dc, 2.2);
    W.sun.position.set(12, 20, 8);
    W.sun.castShadow = Q.shadows;
    W.sun.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
    const sc = W.sun.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 80;
    W.sun.shadow.bias = -.0004; W.sun.shadow.normalBias = .02;
    W.scene.add(W.sun); W.scene.add(W.sun.target);
    W.lamp = new THREE.PointLight(0xffc27a, 0, 14, 2); W.lamp.position.set(0, 3.2, -7.4); W.scene.add(W.lamp);
    W.aquaLight = new THREE.PointLight(0x9fd8ff, .6, 2.4, 2); W.aquaLight.position.set(-5.5, 1.75, -6.4); W.scene.add(W.aquaLight);
    W.heatLight = new THREE.PointLight(0xff7a2a, 0, 1.6, 2); W.heatLight.position.set(5.5, 1.35, -6.35); W.scene.add(W.heatLight);
  }
  function buildSky() {
    const u = { top: { value: new THREE.Color() }, bottom: { value: new THREE.Color() }, sunDir: { value: new V3(0, 1, 0) }, sunCol: { value: new THREE.Color(1, .9, .7) } };
    const m = new THREE.ShaderMaterial({
      uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol; varying vec3 vD; void main(){ vec3 d=normalize(vD); float h=d.y; vec3 c=mix(bottom, top, pow(max(h,0.0),0.55)); float s=max(dot(d,normalize(sunDir)),0.0); c+=sunCol*(pow(s,900.0)*6.0+pow(s,12.0)*0.25); if(h<0.0) c=mix(bottom,bottom*0.55,min(-h*3.0,1.0)); gl_FragColor=vec4(c,1.0); }'
    });
    W.sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), m); W.sky.renderOrder = -10; W.scene.add(W.sky);
    W.skyU = u;
    W.scene.fog = new THREE.Fog(0xcfe6f5, 45, 220);
    buildStars();
  }
  function buildStars() {
    if (W.stars) { W.scene.remove(W.stars); W.stars.geometry.dispose(); }
    const n = Q.stars || 0; if (!n) { W.stars = null; return; }
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const t = Math.random() * Math.PI * 2, y = Math.random() * .9 + .08, r = Math.sqrt(1 - y * y); pos[i * 3] = Math.cos(t) * r * 380; pos[i * 3 + 1] = y * 380; pos[i * 3 + 2] = Math.sin(t) * r * 380; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    W.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    W.scene.add(W.stars);
  }

  /* ---------------- materials helpers ---------------- */
  function M(c, rough, extra) {
    if (Q.lambert) return new THREE.MeshLambertMaterial(Object.assign({ color: col(c) }, extra && extra.map ? { map: extra.map } : {}, extra && extra.transparent ? { transparent: true, opacity: extra.opacity } : {}));
    return new THREE.MeshStandardMaterial(Object.assign({ color: col(c), roughness: rough == null ? .8 : rough }, extra || {}));
  }
  function env(mesh, cast) { mesh.userData.env = true; mesh.userData.cast = cast; mesh.castShadow = Q.shadows && cast !== false; mesh.receiveShadow = Q.shadows; return mesh; }
  function box(w, h, d, mat, x, y, z, parent, cast) { const m = env(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), cast); m.position.set(x, y, z); (parent || W.yard).add(m); return m; }

  /* ---------------- yard ---------------- */
  function buildYard() {
    W.yard = new THREE.Group(); W.scene.add(W.yard);
    // ground
    const gTex = PS.tex.grass(Q.tex >= 512 ? 512 : 256);
    const ground = env(new THREE.Mesh(new THREE.PlaneGeometry(240, 240, 1, 1), M('#ffffff', .95, { map: gTex })), false);
    gTex.repeat.set(60, 60);
    ground.rotation.x = -Math.PI / 2; W.yard.add(ground); W.ground = ground;
    // deck
    const wood = PS.tex.wood(512);
    const deck = env(new THREE.Mesh(new THREE.BoxGeometry(18, .04, 5.4), M('#ffffff', .7, { map: wood })), false);
    deck.position.set(0, .0, -5.6); W.yard.add(deck);
    // house wall
    const sid = PS.tex.siding(512);
    box(34, 7, .5, M('#ffffff', .85, { map: sid }), 0, 3.5, -8.6);
    const trim = M('#f6f3ee', .6);
    box(34, .3, .7, trim, 0, 7.1, -8.5);
    const glass = Q.lambert ? M('#2a3a4a', .1) : new THREE.MeshPhysicalMaterial({ color: col('#1c2a38'), roughness: .05, metalness: .2, clearcoat: 1 });
    for (const x of [-9, -3.5, 3.5, 9]) { box(2.2, 1.8, .1, glass, x, 3.4, -8.3, null, false); box(2.5, .15, .25, trim, x, 2.45, -8.25); box(2.5, .15, .2, trim, x, 4.35, -8.27); box(.12, 1.9, .2, trim, x, 3.4, -8.25); }
    box(1.3, 2.4, .12, M('#6a3a22', .6), 0, 1.2, -8.3); box(.08, .08, .1, M('#d8b04a', .3, { metalness: .9 }), .45, 1.2, -8.2);
    // lamp fixture
    box(.25, .35, .2, M('#2a2a2a', .5), 0, 3.2, -8.25);
    // fence
    const fenceMat = M('#efe8dc', .8);
    const pk = new THREE.BoxGeometry(.12, 1.4, .04);
    const pickets = []; const add = (x, z, ry) => pickets.push([x, z, ry]);
    for (let x = -17; x <= 17; x += .28) add(x, 19, 0);
    for (let z = -8.2; z <= 19; z += .28) { add(-17.5, z, Math.PI / 2); add(17.5, z, Math.PI / 2); }
    const im = new THREE.InstancedMesh(pk, fenceMat, pickets.length);
    const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ss = new V3(1, 1, 1);
    pickets.forEach((p, i) => { qq.setFromAxisAngle(new V3(0, 1, 0), p[2]); mm.compose(new V3(p[0], .7, p[1]), qq, ss); im.setMatrixAt(i, mm); });
    env(im); W.yard.add(im);
    // rails
    box(35, .1, .06, fenceMat, 0, .45, 19.05); box(35, .1, .06, fenceMat, 0, 1.1, 19.05);
    for (const s of [-1, 1]) { box(.06, .1, 27.5, fenceMat, s * 17.55, .45, 5.4); box(.06, .1, 27.5, fenceMat, s * 17.55, 1.1, 5.4); }
    // trees
    W.treeGroup = new THREE.Group(); W.yard.add(W.treeGroup); buildTrees();
    // stepping stones & flowers
    const stoneMat = M('#9a948a', .9);
    for (let i = 0; i < 9; i++) { const s = env(new THREE.Mesh(new THREE.CylinderGeometry(.32, .35, .05, 10), stoneMat), false); s.position.set(Math.sin(i * .6) * .8, .02, -2.6 + i * 1.2); W.yard.add(s); }
    const fc = ['#e84a6a', '#f2c23a', '#9a5ae0', '#f6f2ea', '#f2802a'];
    const stem = M('#3a7a2a', .8);
    for (let i = 0; i < 70; i++) {
      const x = (Math.random() < .5 ? -1 : 1) * (12 + Math.random() * 4.5), z = -2 + Math.random() * 20;
      const st = env(new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .3, 4), stem), false); st.position.set(x, .15, z); W.yard.add(st);
      const fl = env(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), M(fc[i % 5], .6)), false); fl.position.set(x, .32, z); fl.scale.y = .5; W.yard.add(fl);
    }
    buildProps();
    buildGrass();
  }
  function buildTrees() {
    while (W.treeGroup.children.length) W.treeGroup.remove(W.treeGroup.children[0]);
    const trunkM = M('#5a3e2a', .95), leafM = [M('#3d6e2a', .85), M('#4a7e32', .85), M('#2f5e24', .85)];
    const spots = [[-15, 16], [-12, 18], [-6, 18], [3, 18.2], [11, 17.5], [15.5, 14], [-15.5, 8], [15.5, 4], [-15.6, 0], [14, -2], [-10, 12], [0, 15], [-14, -4], [7, 17], [15.6, 9], [-15.5, 12.5], [-3, 18.2], [13.5, 18], [-8, 17.8], [4.5, 15]];
    const n = Math.min(spots.length, Q.trees || 8);
    for (let i = 0; i < n; i++) {
      const [x, z] = spots[i]; const h = 2.6 + (i * 37 % 10) / 6;
      const t = env(new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, h, 8), trunkM)); t.position.set(x, h / 2, z); W.treeGroup.add(t);
      const blobs = Q.lambert ? 2 : 6;
      for (let k = 0; k < blobs; k++) {
        const g = new THREE.IcosahedronGeometry(1.1 + ((i + k) % 3) * .3, Q.seg > 20 ? 2 : 1);
        const p = g.attributes.position; for (let j = 0; j < p.count; j++) { const s = 1 + (Math.sin(j * 12.9898 + i) * .5) * .18; p.setXYZ(j, p.getX(j) * s, p.getY(j) * s, p.getZ(j) * s); } g.computeVertexNormals();
        const l = env(new THREE.Mesh(g, leafM[(i + k) % 3])); l.position.set(x + Math.sin(k * 2.1) * .9, h + .4 + (k % 3) * .55, z + Math.cos(k * 2.1) * .9); W.treeGroup.add(l);
      }
    }
  }
  function buildGrass() {
    if (W.grass) { W.yard.remove(W.grass); W.grass.geometry.dispose(); W.grass = null; }
    const n = Q.grass | 0; if (!n || !W.yard) return;
    const g = new THREE.PlaneGeometry(.035, .28, 1, 4); g.translate(0, .14, 0);
    const p = g.attributes.position; const cols = [];
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .28; p.setX(i, p.getX(i) * (1 - y * .85)); const c = col('#2f5a1e').lerp(col('#9ac85a'), y); cols.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    W.grassU = { uTime: { value: 0 } };
    mat.onBeforeCompile = sh => {
      sh.uniforms.uTime = W.grassU.uTime;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);\n#else\n vec3 ip = vec3(0.0);\n#endif\n float bend = position.y*position.y*3.0; transformed.x += sin(uTime*1.7 + ip.x*.35 + ip.z*.25)*0.05*bend; transformed.z += cos(uTime*1.3 + ip.z*.4)*0.03*bend;\n');
    };
    const im = new THREE.InstancedMesh(g, mat, n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new V3(), pos = new V3(), e = new THREE.Euler();
    let i = 0, guard = 0;
    while (i < n && guard++ < n * 4) {
      const x = (Math.random() - .5) * 34, z = -2.9 + Math.random() * 21.8;
      if (Math.abs(x) < 1.2 && z < 9) continue; // path
      if (Math.hypot(x + 5.5, z - 3.2) < 1.5 || Math.hypot(x - 8.5, z - 12.5) < 2.2 || Math.hypot(x - 5.6, z - 3.2) < .5) continue;
      e.set((Math.random() - .5) * .3, Math.random() * Math.PI, (Math.random() - .5) * .3); q.setFromEuler(e);
      const sc = .6 + Math.random() * .9; s.set(1, sc, 1); pos.set(x, 0, z);
      m4.compose(pos, q, s); im.setMatrixAt(i++, m4);
    }
    im.count = i; im.frustumCulled = false; im.receiveShadow = false; im.castShadow = false;
    W.grass = im; W.yard.add(im);
  }
  function buildProps() {
    const H = W.HAB;
    const steel = Q.lambert ? M('#c8ccd2') : new THREE.MeshStandardMaterial({ color: col('#c8ccd2'), roughness: .25, metalness: .9 });
    const bowlGeo = (r) => { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(r * (.75 + .25 * Math.sin(t * Math.PI / 2)) + (i === 10 ? 0 : 0), t * r * .45)); } pts.push(new THREE.Vector2(r * .9, r * .45)); pts.push(new THREE.Vector2(r * .8, r * .1)); pts.push(new THREE.Vector2(.001, r * .1)); return new THREE.LatheGeometry(pts, 28); };
    W.bowls = {};
    const mkBowl = (name, pos, r, fillCol, parent) => {
      const g = new THREE.Group(); g.position.copy(pos); (parent || W.yard).add(g);
      g.add(env(new THREE.Mesh(bowlGeo(r), steel)));
      const fillM = name.includes('water') ? (Q.lambert ? M(fillCol, .1, { transparent: true, opacity: .7 }) : new THREE.MeshStandardMaterial({ color: col(fillCol), roughness: .05, metalness: .1, transparent: true, opacity: .75 })) : M(fillCol, .9);
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(r * .82, r * .78, r * .25, 24), fillM); fill.position.y = r * .28; g.add(fill);
      W.bowls[name] = { g, fill, level: 1, r };
      return g;
    };
    W.mkBowl = mkBowl;
    mkBowl('food', H.yard.food, .17, '#8a5a32'); mkBowl('water', H.yard.water, .17, '#7ac4e8');
    mkBowl('penFood', H.pen.food, .07, '#c8a46a'); mkBowl('penWater', H.pen.water, .07, '#7ac4e8');
    // bed
    const bed = new THREE.Group(); bed.position.copy(H.yard.bed); W.yard.add(bed);
    const rim = env(new THREE.Mesh(new THREE.TorusGeometry(.5, .17, 12, 32), M('#7a4a8a', .95)), false); rim.rotation.x = -Math.PI / 2; rim.position.y = .15; bed.add(rim);
    const cush = env(new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .1, 32), M('#e8d8c8', .95)), false); cush.position.y = .06; bed.add(cush);
    W.bed = bed;
    // ---- playpen
    const pen = new THREE.Group(); pen.position.copy(H.pen.c); W.yard.add(pen);
    const bed2 = env(new THREE.Mesh(new THREE.CylinderGeometry(H.pen.r + .05, H.pen.r + .05, .04, 40), M('#e8dcc0', 1)), false); bed2.position.y = .02; pen.add(bed2);
    const barG = new THREE.CylinderGeometry(.008, .008, .45, 5); const barN = 90;
    const bars = new THREE.InstancedMesh(barG, steel, barN); const m4 = new THREE.Matrix4();
    for (let i = 0; i < barN; i++) { const a = i / barN * Math.PI * 2; m4.makeTranslation(Math.cos(a) * (H.pen.r + .08), .225, Math.sin(a) * (H.pen.r + .08)); bars.setMatrixAt(i, m4); }
    pen.add(env(bars, false));
    const ring = env(new THREE.Mesh(new THREE.TorusGeometry(H.pen.r + .08, .012, 6, 64), steel), false); ring.rotation.x = Math.PI / 2; ring.position.y = .45; pen.add(ring);
    // wheel
    const wheel = new THREE.Group(); wheel.position.set(.55, .22, -.55); pen.add(wheel);
    const wm = M('#4aa0d8', .4);
    wheel.add(env(new THREE.Mesh(new THREE.TorusGeometry(.2, .012, 8, 32), wm))); const w2 = env(new THREE.Mesh(new THREE.TorusGeometry(.2, .012, 8, 32), wm)); w2.position.z = .12; wheel.add(w2);
    const drum = env(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .12, 32, 1, true), M('#bfe0f5', .5, { side: THREE.DoubleSide, transparent: true, opacity: .55 }))); drum.rotation.x = Math.PI / 2; drum.position.z = .06; wheel.add(drum);
    const stand = env(new THREE.Mesh(new THREE.BoxGeometry(.04, .22, .04), wm)); stand.position.set(0, -.11, -.04); wheel.add(stand);
    wheel.rotation.y = .7; W.wheel = wheel;
    // hideout
    const hide = env(new THREE.Mesh(new THREE.SphereGeometry(.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#c87a4a', .8))); hide.position.set(-.6, .02, .4); pen.add(hide);
    // ---- bird perch
    const perch = new THREE.Group(); perch.position.copy(H.perch.c); W.yard.add(perch);
    const pw = M('#8a6040', .8);
    const pole = env(new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, H.perch.top, 10), pw)); pole.position.y = H.perch.top / 2; perch.add(pole);
    const base = env(new THREE.Mesh(new THREE.CylinderGeometry(.45, .5, .06, 24), M('#e8e2d8', .7))); base.position.y = .03; perch.add(base);
    W.perchPts = [];
    [[1.75, 0, .55], [1.35, Math.PI / 2, .45], [1.0, .5, .5]].forEach(([y, ry, len]) => {
      const b = env(new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, len * 2, 8), pw)); b.rotation.z = Math.PI / 2; b.rotation.y = ry; b.position.y = y; perch.add(b);
      for (const s of [-1, 1]) W.perchPts.push(new V3(H.perch.c.x + Math.cos(ry) * s * len * .7, y + .02, H.perch.c.z - Math.sin(ry) * s * len * .7));
    });
    const dish = mkBowl('birdFood', new V3(0, 1.45, 0), .07, '#d8b86a', perch);
    // ---- aquarium
    const ac = H.aqua.c;
    const standM = M('#3a2a22', .5);
    box(1.6, .88, .8, standM, ac.x, .44, ac.z);
    const glassM = Q.lambert ? M('#cfe8f0', .1, { transparent: true, opacity: .15 }) : new THREE.MeshPhysicalMaterial({ color: col('#dff2f7'), roughness: 0, metalness: 0, transparent: true, opacity: .14, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    const tank = new THREE.Mesh(new THREE.BoxGeometry(1.5, .72, .78), glassM); tank.position.set(ac.x, .88 + .36, ac.z); tank.renderOrder = 5; W.yard.add(tank);
    const water = new THREE.Mesh(new THREE.BoxGeometry(1.46, .62, .74), Q.lambert ? M('#3a9ac8', .1, { transparent: true, opacity: .18 }) : new THREE.MeshStandardMaterial({ color: col('#4aa8d0'), roughness: .1, transparent: true, opacity: .16, depthWrite: false }));
    water.position.set(ac.x, .88 + .32, ac.z); water.renderOrder = 4; W.yard.add(water);
    const frameM = M('#151515', .4);
    for (const y of [.89, 1.6]) for (const z of [-.39, .39]) box(1.52, .03, .03, frameM, ac.x, y, ac.z + z);
    const grav = env(new THREE.Mesh(new THREE.BoxGeometry(1.46, .07, .74), M('#ffffff', .95, { map: PS.tex.gravel(256) }))); grav.position.set(ac.x, .92, ac.z); W.yard.add(grav);
    const plantM = M('#3a9a4a', .7);
    for (let i = 0; i < 14; i++) { const h = .2 + Math.random() * .35; const pl = env(new THREE.Mesh(new THREE.ConeGeometry(.025, h, 5), plantM)); pl.position.set(ac.x - .65 + Math.random() * 1.3, .95 + h / 2, ac.z - .3 + Math.random() * .2); pl.rotation.z = (Math.random() - .5) * .4; W.yard.add(pl); }
    const rock = env(new THREE.Mesh(new THREE.DodecahedronGeometry(.12, 0), M('#7a7068', .9))); rock.position.set(ac.x + .4, 1.0, ac.z - .1); W.yard.add(rock);
    box(1.55, .05, .82, M('#1a1a1a', .5), ac.x, 1.62, ac.z);
    // ---- garden pond (koi)
    const pc = H.pond.c;
    const stoneM = M('#8c867c', .95);
    for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; const s = env(new THREE.Mesh(new THREE.DodecahedronGeometry(.22 + Math.random() * .08, 0), stoneM)); s.position.set(pc.x + Math.cos(a) * (H.pond.r + .15), .2, pc.z + Math.sin(a) * (H.pond.r + .15)); s.scale.y = 1.6; s.rotation.y = Math.random() * 3; W.yard.add(s); }
    const pondFloor = env(new THREE.Mesh(new THREE.CylinderGeometry(H.pond.r, H.pond.r, .05, 40), M('#3a4a3a', 1)), false); pondFloor.position.set(pc.x, .03, pc.z); W.yard.add(pondFloor);
    const wallP = env(new THREE.Mesh(new THREE.CylinderGeometry(H.pond.r + .02, H.pond.r + .02, .38, 40, 1, true), M('#5a5a52', 1, { side: THREE.DoubleSide })), false); wallP.position.set(pc.x, .19, pc.z); W.yard.add(wallP);
    const pw2 = new THREE.Mesh(new THREE.CircleGeometry(H.pond.r, 48), Q.lambert ? M('#2a6a7a', .1, { transparent: true, opacity: .45 }) : new THREE.MeshStandardMaterial({ color: col('#2f6f80'), roughness: .04, metalness: .3, transparent: true, opacity: .42, depthWrite: false }));
    pw2.rotation.x = -Math.PI / 2; pw2.position.set(pc.x, .34, pc.z); pw2.renderOrder = 4; W.yard.add(pw2);
    for (let i = 0; i < 4; i++) { const lp = env(new THREE.Mesh(new THREE.CircleGeometry(.2, 12, .3, Math.PI * 1.8), M('#4a8a3a', .7, { side: THREE.DoubleSide })), false); lp.rotation.x = -Math.PI / 2; lp.position.set(pc.x + Math.cos(i * 1.7) * 1.1, .345, pc.z + Math.sin(i * 1.7) * 1.1); W.yard.add(lp); }
    // ---- terrarium
    const tc = H.terra.c;
    box(2.0, .74, .8, standM, tc.x, .37, tc.z);
    const tg = new THREE.Mesh(new THREE.BoxGeometry(1.9, .7, .78), glassM); tg.position.set(tc.x, .74 + .35, tc.z); tg.renderOrder = 5; W.yard.add(tg);
    const sub = env(new THREE.Mesh(new THREE.BoxGeometry(1.86, .06, .74), M('#6a4a2e', 1)), false); sub.position.set(tc.x, .76, tc.z); W.yard.add(sub);
    const th = env(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .3, 16, 1, true, 0, Math.PI), M('#5a3e2a', .9, { side: THREE.DoubleSide }))); th.rotation.z = Math.PI / 2; th.position.set(tc.x + .6, .79, tc.z - .15); W.yard.add(th);
    const br = env(new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, 1.3, 8), M('#7a5a3a', .9))); br.rotation.z = 1.2; br.position.set(tc.x - .1, 1.0, tc.z - .2); W.yard.add(br);
    for (const y of [.75, 1.44]) for (const z of [-.39, .39]) box(1.92, .03, .03, frameM, tc.x, y, tc.z + z);
    box(1.95, .04, .82, M('#2a2a2a', .5, { transparent: true, opacity: .85 }), tc.x, 1.46, tc.z);
    mkBowl('terraWater', H.terra.water, .09, '#7ac4e8');
    W.heatLamp = new THREE.Group(); W.heatLamp.position.set(tc.x, 1.55, tc.z); W.yard.add(W.heatLamp);
    const hl = env(new THREE.Mesh(new THREE.CylinderGeometry(.12, .07, .15, 16), M('#2a2a2a', .4))); W.heatLamp.add(hl);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff6a2a })); bulb.position.y = -.08; W.heatLamp.add(bulb);
    W.heatLamp.visible = false;
    // toy ball (shared)
    W.ball = env(new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 12), M('#c8e83a', .7)));
    W.ball.visible = false; W.scene.add(W.ball);
  }

  /* ---------------- clinic ---------------- */
  function buildClinic() {
    const c = new THREE.Group(); c.position.set(0, 0, 60); W.scene.add(c); W.clinic = c;
    const floor = env(new THREE.Mesh(new THREE.PlaneGeometry(12, 12), M('#ffffff', .4, { map: PS.tex.tiles(512, '#d8dee4', '#eef2f5', 8) })), false); floor.rotation.x = -Math.PI / 2; c.add(floor);
    const wallM = M('#dfeef0', .9);
    box(12, 3.4, .2, wallM, 0, 1.7, -5, c); box(.2, 3.4, 12, wallM, -6, 1.7, 1, c); box(.2, 3.4, 12, wallM, 6, 1.7, 1, c);
    box(12, .2, .25, M('#5aa8a0', .6), 0, 1.0, -4.9, c);
    // poster
    const pc = PS.tex.canvas(512, 256), g = pc.getContext('2d');
    g.fillStyle = '#f8fbfb'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#2a8a80'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('PetVerse Vet Clinic', 256, 90);
    g.fillStyle = '#3a4a50'; g.font = '26px sans-serif'; g.fillText('Every species. Every heartbeat.', 256, 150); g.font = '64px serif'; g.fillText('🐾 🩺 💚', 256, 225);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: PS.tex.finish(pc, null) })); poster.position.set(0, 2.2, -4.88); c.add(poster);
    // exam table
    const steel = Q.lambert ? M('#c8ccd2') : new THREE.MeshStandardMaterial({ color: col('#d0d4da'), roughness: .2, metalness: .9 });
    box(1.6, .06, .8, steel, 0, .88, 0, c); box(.25, .85, .25, steel, 0, .43, 0, c); box(.9, .05, .6, steel, 0, .03, 0, c);
    const mat = env(new THREE.Mesh(new THREE.BoxGeometry(1.4, .02, .65), M('#4ab0a8', .8)), false); mat.position.set(0, .92, 0); c.add(mat);
    // cabinets & sink
    const cab = M('#f2f2f0', .5);
    for (let i = 0; i < 4; i++) box(1.1, .9, .6, cab, -4.2 + i * 1.12, .45, -4.55, c);
    box(4.6, .05, .65, M('#3a3a3a', .3), -2.52, .92, -4.55, c);
    box(.6, .12, .4, steel, -1.4, .9, -4.55, c);
    // shelves with bottles
    for (let i = 0; i < 9; i++) { const b = env(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .2, 10), M(['#e86a4a', '#4a8ae8', '#f2c23a', '#6ac86a'][i % 4], .3))); b.position.set(-4.4 + i * .3, 1.06, -4.6); c.add(b); }
    // lamp above table
    const lampM = new THREE.MeshBasicMaterial({ color: 0xfffbea });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .05, 24), lampM); lamp.position.set(0, 3.0, 0); c.add(lamp);
    W.clinicLight = new THREE.PointLight(0xfff6e8, 0, 8, 1.5); W.clinicLight.position.set(0, 2.8, 0.2); c.add(W.clinicLight);
    // fish tank for aquatic patients
    const glassM = Q.lambert ? M('#cfe8f0', .1, { transparent: true, opacity: .15 }) : new THREE.MeshPhysicalMaterial({ color: col('#dff2f7'), roughness: 0, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false });
    W.clinicTank = new THREE.Group(); c.add(W.clinicTank);
    const t = new THREE.Mesh(new THREE.BoxGeometry(.9, .45, .5), glassM); t.position.set(0, .91 + .225, 0); W.clinicTank.add(t);
    const wt = new THREE.Mesh(new THREE.BoxGeometry(.88, .4, .48), M('#4aa8d0', .1, { transparent: true, opacity: .2, depthWrite: false })); wt.position.set(0, .91 + .2, 0); W.clinicTank.add(wt);
    W.clinicTank.visible = false;
    W.TABLE = new V3(0, .92, 60);
    c.visible = false;
  }

  W.setScene = function (name) {
    W.sceneName = name;
    W.yard.visible = name === 'yard';
    W.clinic.visible = name === 'clinic';
    if (W.grass) W.grass.visible = name === 'yard';
    W.clinicLight.intensity = name === 'clinic' ? 1.4 : 0;
    if (name === 'clinic') { W.controls.setTarget(W.TABLE.clone().add(new V3(0, .15, 0)), 2.2, .3, .35); W.controls.limit = { minD: .3, maxD: 6 }; }
    else { W.controls.setTarget(new V3(0, .4, -1), 8.5, .35, .32); W.controls.limit = { minD: .15, maxD: 70 }; }
  };

  /* ---------------- day / night ---------------- */
  const DAY = { top: col('#3d8ee0'), bot: col('#cfe6f5'), fog: new THREE.Color('#cfe6f5') };
  const SET = { top: col('#3a4a8a'), bot: col('#f2a066'), fog: new THREE.Color('#e6a678') };
  const NIGHT = { top: col('#03060f'), bot: col('#101a30'), fog: new THREE.Color('#0d1424') };
  W.setTimeOfDay = function (h) {
    const a = (h - 6) / 12 * Math.PI; // 6h sunrise, 18h sunset
    const el = Math.sin(a);
    const sunDir = new V3(Math.cos(a) * .8, Math.max(-.3, el), .45).normalize();
    const day = THREE.MathUtils.smoothstep(el, -.12, .25), dusk = Math.max(0, 1 - Math.abs(el) / .3) * (el > -.25 ? 1 : 0);
    const top = NIGHT.top.clone().lerp(DAY.top, day).lerp(SET.top, dusk * .5);
    const bot = NIGHT.bot.clone().lerp(DAY.bot, day).lerp(SET.bot, dusk * .7);
    W.skyU.top.value.copy(top); W.skyU.bottom.value.copy(bot); W.skyU.sunDir.value.copy(el > -.1 ? sunDir : new V3(-sunDir.x, .5, -sunDir.z));
    W.skyU.sunCol.value.setRGB(1, .75 + .2 * day, .5 + .4 * day).multiplyScalar(el > -.1 ? 1 : .15);
    const fogC = NIGHT.fog.clone().lerp(DAY.fog, day).lerp(SET.fog, dusk * .6);
    W.scene.fog.color.copy(fogC);
    const focus = W.controls.target;
    const lightDir = el > -.05 ? sunDir : new V3(.3, .8, .4).normalize();
    W.sun.position.copy(focus).addScaledVector(lightDir, 30); W.sun.target.position.copy(focus);
    W.sun.intensity = (el > -.05 ? 2.6 * day + .2 : .25) * (Q.lambert ? .6 : 1);
    W.sun.color.setRGB(1, .8 + .18 * day, .6 + .35 * day); if (el <= -.05) W.sun.color.setRGB(.55, .65, 1);
    W.hemi.intensity = (.25 + .55 * day) * (Q.lambert ? 1.2 : 1);
    W.hemi.color.setRGB(.6 + .3 * day, .7 + .2 * day, 1);
    W.lamp.intensity = day < .5 ? (1 - day * 2) * 2.5 : 0;
    if (W.stars) W.stars.material.opacity = Math.max(0, 1 - day * 1.6);
    W.dayFactor = day;
    if (W.sceneName === 'clinic') { W.sun.intensity = 1.6; W.hemi.intensity = .9; W.sun.color.setRGB(1, .97, .92); }
  };

  /* ---------------- picking ---------------- */
  const ray = new THREE.Raycaster();
  W.pick = function (cx, cy, objects) {
    const r = W.renderer.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: (cx - r.left) / r.width * 2 - 1, y: -(cy - r.top) / r.height * 2 + 1 }, W.camera);
    const hits = ray.intersectObjects(objects, true);
    for (const h of hits) { let o = h.object; while (o && !o.userData.petId) o = o.parent; if (o) return o.userData.petId; }
    return null;
  };
  W.groundPoint = function (cx, cy) {
    const r = W.renderer.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: (cx - r.left) / r.width * 2 - 1, y: -(cy - r.top) / r.height * 2 + 1 }, W.camera);
    const p = new V3(); return ray.ray.intersectPlane(new THREE.Plane(new V3(0, 1, 0), 0), p) ? p : null;
  };

  W.render = function (dt) {
    W.time += dt;
    if (W.grassU) W.grassU.uTime.value = W.time;
    W.controls.update(dt);
    W.fx.update(dt, W.camera);
    if (W.wheel && W.wheelSpin > 0) { W.wheel.rotation.z -= dt * 8; W.wheelSpin -= dt; }
    W.renderer.render(W.scene, W.camera);
  };

  /* ---------------- orbit camera ---------------- */
  function OrbitCam(cam) {
    this.cam = cam; this.target = new V3(0, .4, -1); this.goal = this.target.clone();
    this.dist = 8.5; this.goalDist = 8.5; this.yaw = 0; this.pitch = .32; this.limit = { minD: .15, maxD: 70 };
    this.follow = null; this.autoRotate = 0;
  }
  /* robust mouse + multi-touch camera: 1 pointer = orbit, 2 pointers = pinch-zoom + pan, wheel = zoom, right/shift = pan */
  OrbitCam.prototype.bind = function (el) {
    if (this.el === el) return; this.el = el;
    const ptrs = new Map(); let drag = null, gest = null;
    const st = () => (PS.Game && PS.Game.settings) || {};
    const pan = (dx, dy) => { const s = this.dist * .0016; const right = new V3().setFromMatrixColumn(this.cam.matrixWorld, 0); const fwd = new V3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); this.goal.addScaledVector(right, -dx * s).addScaledVector(fwd, dy * s); this.follow = null; };
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => {
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.setPointerCapture && el.setPointerCapture(e.pointerId);
      if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, b: e.button, shift: e.shiftKey, moved: 0, t: performance.now(), touch: e.pointerType === 'touch' };
      else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; gest = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; if (drag) drag.moved = 99; }
    });
    el.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size >= 2 && gest) {
        const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
        if (gest.d > 0) this.zoomBy(gest.d / Math.max(1, d));
        pan(cx - gest.cx, cy - gest.cy); gest.d = d; gest.cx = cx; gest.cy = cy; return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.b === 2 || drag.shift) pan(dx, dy);
      else { const sens = (st().sens || 1) * (drag.touch ? 1.3 : 1); this.yaw -= dx * .006 * sens; this.pitch = Math.max(-.05, Math.min(1.45, this.pitch + dy * .005 * sens * (st().invertY ? -1 : 1))); }
    });
    const up = e => {
      if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
      if (ptrs.size < 2) gest = null;
      if (ptrs.size === 0) { if (drag && drag.moved < 8 && performance.now() - drag.t < 600 && this.onClick) this.onClick(e); drag = null; }
      else if (ptrs.size === 1) { const p = [...ptrs.values()][0]; drag = { x: p.x, y: p.y, b: 0, moved: 99, t: 0 }; }
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', e => { e.preventDefault(); this.zoomBy(Math.pow(1.0015, e.deltaY)); }, { passive: false });
  };
  OrbitCam.prototype.zoomBy = function (f) { this.goalDist = Math.max(this.limit.minD, Math.min(this.limit.maxD, this.goalDist * f)); };
  OrbitCam.prototype.rotateBy = function (dy, dp) { this.yaw += dy; this.pitch = Math.max(-.05, Math.min(1.45, this.pitch + (dp || 0))); };
  OrbitCam.prototype.setTarget = function (p, dist, yaw, pitch) { this.goal.copy(p); if (dist) this.goalDist = dist; if (yaw != null) this.yaw = yaw; if (pitch != null) this.pitch = pitch; };
  OrbitCam.prototype.update = function (dt) {
    if (this.follow) { const p = this.follow(); if (p) this.goal.copy(p); }
    this.yaw += this.autoRotate * dt;
    const k = 1 - Math.pow(.002, dt);
    this.target.lerp(this.goal, k); this.dist += (this.goalDist - this.dist) * k;
    const cp = Math.cos(this.pitch);
    this.cam.position.set(this.target.x + Math.sin(this.yaw) * cp * this.dist, this.target.y + Math.sin(this.pitch) * this.dist, this.target.z + Math.cos(this.yaw) * cp * this.dist);
    if (this.cam.position.y < .03) this.cam.position.y = .03;
    this.cam.lookAt(this.target);
  };

  /* ---------------- particles ---------------- */
  function FX(scene) { this.scene = scene; this.list = []; }
  FX.prototype.spawn = function (kind, pos, n, opt) {
    opt = opt || {};
    for (let i = 0; i < (n || 1); i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PS.tex.particle(kind), transparent: true, depthWrite: false }));
      const sz = (opt.size || .18) * (.7 + Math.random() * .6);
      s.scale.set(sz, sz, sz);
      s.position.copy(pos).add(new V3((Math.random() - .5) * (opt.spread || .3), Math.random() * .1, (Math.random() - .5) * (opt.spread || .3)));
      s.userData = { v: new V3((Math.random() - .5) * .3, (opt.up != null ? opt.up : .6) * (.6 + Math.random() * .8), (Math.random() - .5) * .3), life: opt.life || 1.6, age: 0, g: opt.g || 0, sz };
      this.scene.add(s); this.list.push(s);
    }
  };
  FX.prototype.update = function (dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const s = this.list[i], u = s.userData; u.age += dt;
      u.v.y -= u.g * dt; s.position.addScaledVector(u.v, dt);
      const t = u.age / u.life; s.material.opacity = t < .15 ? t / .15 : 1 - Math.max(0, (t - .6) / .4);
      if (t >= 1) { this.scene.remove(s); s.material.dispose(); this.list.splice(i, 1); }
    }
  };
  return W;
})();
