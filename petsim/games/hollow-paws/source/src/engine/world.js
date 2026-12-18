/* Hollow Paws — the haunted world: Hollow Manor yard, graveyard, aquarium and the vet clinic */
(function (HP) {
  const PI = Math.PI;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const W = HP.world = {
    group: null, clinicGroup: null, perches: [], lights: [], flickers: [], windows: [], particles: null, mist: [], rain: null,
    bloodMoon: false, blacklight: false, weather: 'fog', lightningT: 0, flash: 0,
    YARD: { x0: -13, x1: 13, z0: -9, z1: 13 },
    tank: { center: null, half: null },
    clinic: { pos: null, table: null },
    groundAt(x, z) {
      const d = Math.hypot(x, z * 0.9);
      const k = HP.clamp((d - 42) / 50, 0, 1);
      return k * k * (5 + Math.sin(x * 0.05) * 3 + Math.cos(z * 0.07) * 2.5);
    },

    build() {
      const G = HP.gfx, q = G.q, scene = G.scene;
      if (this.group) { scene.remove(this.group); HP.disposeObj(this.group); }
      if (this.clinicGroup) { scene.remove(this.clinicGroup); HP.disposeObj(this.clinicGroup); }
      this.group = new THREE.Group(); this.clinicGroup = new THREE.Group();
      scene.add(this.group); scene.add(this.clinicGroup);
      this.perches = []; this.lights = []; this.flickers = []; this.windows = []; this.mist = []; this.rain = null; this.particles = null; this.pumpkins = [];
      const rnd = HP.rng(1234);
      const g = this.group;

      // fog + background
      this.fogColor = new THREE.Color('#0c1017');
      scene.fog = new THREE.FogExp2(this.fogColor, 0.022);
      scene.background = this.fogColor;

      // sky dome
      const skyMat = new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: { top: { value: new THREE.Color('#05060c') }, mid: { value: new THREE.Color('#141a2a') }, bot: { value: new THREE.Color('#0c1017') }, blood: { value: 0 } },
        vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform float blood; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, pow(h, 0.6)) : bot; c = mix(c, c * vec3(2.2,0.5,0.5), blood); gl_FragColor = vec4(c,1.0); }'
      });
      this.sky = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 16), skyMat); this.sky.renderOrder = -1; g.add(this.sky);
      if (q.segs >= 16) {
        const n = q.segs >= 32 ? 2500 : 900, pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { const th = rnd() * PI * 2, ph = Math.acos(0.15 + rnd() * 0.85); pos[i * 3] = Math.sin(ph) * Math.cos(th) * 380; pos[i * 3 + 1] = Math.cos(ph) * 380; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 380; }
        const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xbfc8ff, size: 1.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8 })));
      }
      // moon
      this.moonTex = HP.tex.moon(false); this.bloodTex = HP.tex.moon(true);
      this.moon = new THREE.Mesh(new THREE.CircleGeometry(16, 32), new THREE.MeshBasicMaterial({ map: this.moonTex, fog: false }));
      this.moon.position.set(-120, 150, -260); this.moon.lookAt(0, 0, 0); g.add(this.moon);
      this.moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0x9fb4ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0.55 }));
      this.moonGlow.scale.setScalar(110); this.moonGlow.position.copy(this.moon.position); g.add(this.moonGlow);

      // lights
      this.hemi = new THREE.HemisphereLight(0x3a4a78, 0x1a1410, 0.75); g.add(this.hemi);
      this.amb = new THREE.AmbientLight(0x2a1830, 0.25); g.add(this.amb);
      const moon = this.moonLight = new THREE.DirectionalLight(0xa8bcff, 1.0);
      moon.position.set(-14, 26, -18);
      moon.target.position.set(0, 0, 2);
      if (q.shadows > 0) {
        moon.castShadow = true; moon.shadow.mapSize.set(q.shadowSize, q.shadowSize);
        const sc = moon.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 80;
        moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.02;
      }
      g.add(moon); g.add(moon.target);
      const rim = new THREE.DirectionalLight(0x6a3050, 0.45); rim.position.set(12, 8, 20); g.add(rim);

      // ground
      const gs = q.segs >= 32 ? 160 : q.segs >= 16 ? 80 : 30;
      const gg = new THREE.PlaneGeometry(260, 260, gs, gs); gg.rotateX(-PI / 2);
      const gp = gg.attributes.position;
      for (let i = 0; i < gp.count; i++) gp.setY(i, this.groundAt(gp.getX(i), gp.getZ(i)));
      gg.computeVertexNormals();
      const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: HP.tex.ground(), roughness: 0.96, color: 0x9a9a90 }));
      ground.receiveShadow = q.shadows > 0; g.add(ground);
      // path slabs
      const slabMat = new THREE.MeshStandardMaterial({ map: HP.tex.stone(3), roughness: 0.9 });
      for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.1 + rnd() * 0.3, 0.08, 0.8), slabMat); s.position.set((rnd() - 0.5) * 0.4, 0.03, 15 - i * 1.4); s.rotation.y = (rnd() - 0.5) * 0.3; s.receiveShadow = q.shadows > 0; g.add(s); }

      // grass
      if (q.grass > 0) {
        const bg = new THREE.PlaneGeometry(0.08, 0.35, 1, 2); bg.translate(0, 0.17, 0);
        const p = bg.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.3) p.setX(i, 0);
        const merged = new THREE.BufferGeometry();
        const parts = [0, 1, 2].map((k) => { const c = bg.clone(); c.rotateY(k * PI / 3); return c; });
        const pos = [], nor = [];
        parts.forEach((c) => { const ci = c.index.array, cp = c.attributes.position.array; for (let i = 0; i < ci.length; i++) { pos.push(cp[ci[i] * 3], cp[ci[i] * 3 + 1], cp[ci[i] * 3 + 2]); nor.push(0, 1, 0); } });
        merged.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); merged.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        const gm = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 1 });
        const im = new THREE.InstancedMesh(merged, gm, q.grass);
        const m4 = new THREE.Matrix4(), col = new THREE.Color();
        for (let i = 0; i < q.grass; i++) {
          const r = Math.sqrt(rnd()) * 60, a = rnd() * PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r;
          const s = 0.6 + rnd() * 1.4;
          m4.makeRotationY(rnd() * PI); m4.scale(v3(s, s * (0.7 + rnd() * 0.8), s)); m4.setPosition(x, this.groundAt(x, z), z);
          im.setMatrixAt(i, m4);
          col.setHSL(0.12 + rnd() * 0.08, 0.25 + rnd() * 0.2, 0.12 + rnd() * 0.12); im.setColorAt(i, col);
        }
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
        g.add(im);
      }

      this.buildFence(g, q, rnd);
      this.buildHouse(g, q, rnd);
      // trees
      const barkMat = new THREE.MeshStandardMaterial({ map: HP.tex.bark(), roughness: 0.95, color: 0x8a8078 });
      this.deadTree(g, barkMat, 9.5, -4.5, 1.25, 7, true);
      for (let i = 0; i < q.trees; i++) {
        let x, z; do { x = (rnd() - 0.5) * 120; z = (rnd() - 0.5) * 120; } while (Math.abs(x) < 20 && z > -32 && z < 20);
        this.deadTree(g, barkMat, x, z, 0.7 + rnd() * 0.9, 100 + i, false);
      }
      this.buildGraveyard(g, q, rnd);
      this.buildStation(g, q, rnd);
      this.buildLanterns(g, q, rnd);
      this.buildPumpkins(g, q, rnd);
      this.buildParticles(g, q, rnd);
      this.buildClinic(q);
      this.setBloodMoon(this.bloodMoon, true);
      this.setWeather(this.weather);
      // environment map for reflections
      if (q.env) this.buildEnv(); else { scene.environment = null; }
    },

    buildEnv() {
      const G = HP.gfx;
      try {
        const pm = new THREE.PMREMGenerator(G.renderer);
        const es = new THREE.Scene();
        es.background = new THREE.Color('#0d1220');
        const s = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 8), new THREE.MeshBasicMaterial({ color: '#202a44', side: THREE.BackSide })); es.add(s);
        const m = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 8), new THREE.MeshBasicMaterial({ color: '#cfd8ff' })); m.position.set(-4, 6, -5); es.add(m);
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 8), new THREE.MeshBasicMaterial({ color: '#ff9a40' })); l.position.set(5, 1, 4); es.add(l);
        if (this.envRT) this.envRT.dispose();
        this.envRT = pm.fromScene(es, 0.04);
        G.scene.environment = this.envRT.texture;
        pm.dispose();
      } catch (e) { console.warn('env map failed', e); }
    },

    buildFence(g, q, rnd) {
      const Y = this.YARD, mat = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.45, metalness: 0.8 });
      const pts = [];
      const add = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.35); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (Math.abs(x) < 1.4 && z > Y.z1 + 1) continue; pts.push([x, z]); } };
      const x0 = Y.x0 - 3, x1 = Y.x1 + 3, z0 = Y.z0 - 5, z1 = Y.z1 + 2.5;
      add(x0, z1, x1, z1); add(x0, z0, x0, z1); add(x1, z0, x1, z1);
      const bar = new THREE.CylinderGeometry(0.025, 0.025, 1.8, 5); bar.translate(0, 0.9, 0);
      const im = new THREE.InstancedMesh(bar, mat, pts.length);
      const tip = new THREE.ConeGeometry(0.06, 0.18, 4); tip.translate(0, 1.88, 0);
      const it = new THREE.InstancedMesh(tip, mat, pts.length);
      const m4 = new THREE.Matrix4();
      pts.forEach((p, i) => { m4.makeTranslation(p[0], 0, p[1]); im.setMatrixAt(i, m4); it.setMatrixAt(i, m4); });
      im.castShadow = q.shadows > 1; g.add(im); g.add(it);
      const rail = (a, b, y) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const r = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, len), mat); r.position.set((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); r.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); g.add(r); };
      [0.3, 1.5].forEach((y) => { rail([x0, z1], [-1.4, z1], y); rail([1.4, z1], [x1, z1], y); rail([x0, z0], [x0, z1], y); rail([x1, z0], [x1, z1], y); });
      // gate pillars
      const stone = new THREE.MeshStandardMaterial({ map: HP.tex.stone(8), roughness: 0.9 });
      [-1.6, 1.6].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.6, 0.5), stone); p.position.set(x, 1.3, z1); p.castShadow = q.shadows > 0; g.add(p); const s = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), stone); s.position.set(x, 2.8, z1); g.add(s); });
    },

    buildHouse(g, q, rnd) {
      const z = -24;
      const wallM = new THREE.MeshStandardMaterial({ color: 0x2a2626, roughness: 0.92, map: HP.tex.stone(21) });
      const roofM = new THREE.MeshStandardMaterial({ color: 0x141218, roughness: 0.8 });
      const trimM = new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 0.8 });
      const house = new THREE.Group(); house.position.set(0, 0, z); g.add(house);
      const main = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 9), wallM); main.position.y = 5; main.castShadow = main.receiveShadow = q.shadows > 0; house.add(main);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 7.2, 22.6, 3, 1), roofM); roof.rotation.z = PI / 2; roof.rotation.x = PI / 6 * 0; roof.position.y = 12.3; roof.scale.set(1, 1, 0.85); house.add(roof);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 16, q.segs >= 24 ? 20 : 10), wallM); tower.position.set(-8, 8, 2); tower.castShadow = q.shadows > 0; house.add(tower);
      const tr = new THREE.Mesh(new THREE.ConeGeometry(3.6, 7, q.segs >= 24 ? 20 : 10), roofM); tr.position.set(-8, 19.5, 2); house.add(tr);
      const chim = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5, 1.4), wallM); chim.position.set(6, 14, -1); house.add(chim);
      const winLit = HP.tex.window(true), winDark = HP.tex.window(false);
      const wpos = [[-4, 3.5], [4, 3.5], [-4, 7.5], [4, 7.5], [8, 7.5], [-1.5, 7.5], [1.5, 7.5], [8, 3.5]];
      wpos.forEach((p, i) => {
        const lit = i % 3 !== 1;
        const m = new THREE.MeshStandardMaterial({ map: lit ? winLit : winDark, emissiveMap: lit ? winLit : null, emissive: new THREE.Color(lit ? 0xffffff : 0x000000), emissiveIntensity: lit ? 1.2 : 0, roughness: 0.3 });
        const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), m); w.position.set(p[0], p[1], 4.52); house.add(w);
        const fr = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.7, 0.15), trimM); fr.position.set(p[0], p[1], 4.45); house.add(fr);
        if (lit) this.windows.push(m);
      });
      [[-8, 10], [-8, 14]].forEach((p) => { const m = new THREE.MeshStandardMaterial({ map: winLit, emissiveMap: winLit, emissive: new THREE.Color(0xff3020), emissiveIntensity: 1.5 }); const w = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.8), m); w.position.set(p[0], p[1], 5.05); house.add(w); this.windows.push(m); });
      const door = new THREE.Mesh(new THREE.BoxGeometry(2, 3.6, 0.2), new THREE.MeshStandardMaterial({ color: 0x2a1408, roughness: 0.7 })); door.position.set(0, 1.8, 4.55); house.add(door);
      const porch = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 3), wallM); porch.position.set(0, 0.15, 6); house.add(porch);
      [-2.6, 2.6].forEach((x) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 4, 10), wallM); c.position.set(x, 2, 7.2); house.add(c); });
      const awn = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.25, 3.2), roofM); awn.position.set(0, 4.1, 6); house.add(awn);
    },

    deadTree(g, mat, x, z, s, seed, hanging) {
      const r = HP.rng(seed * 7919 + 17), q = HP.gfx.q;
      const tree = new THREE.Group(); tree.position.set(x, this.groundAt(x, z), z); tree.scale.setScalar(s); tree.rotation.y = r() * PI * 2; g.add(tree);
      const maxD = q.segs >= 32 ? 4 : 3;
      const branch = (p0, dir, len, rad, d) => {
        const p1 = p0.clone().addScaledVector(dir, len);
        const geo = new THREE.CylinderGeometry(rad * 0.65, rad, len, d === 0 ? 8 : 5, 1);
        const m = new THREE.Mesh(geo, mat); m.position.copy(p0).addScaledVector(dir, len / 2); m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir); m.castShadow = q.shadows > 1 || (q.shadows > 0 && d < 2); tree.add(m);
        if (d >= maxD) { if (hanging && dir.y < 0.75 && p1.y > 3.5) { const wp = p1.clone().multiplyScalar(s); wp.applyAxisAngle(v3(0, 1, 0), tree.rotation.y); wp.add(tree.position); this.perches.push(wp); } return; }
        const n = d === 0 ? 3 : 2 + (r() < 0.5 ? 1 : 0);
        for (let i = 0; i < n; i++) {
          const nd = dir.clone().add(v3((r() - 0.5) * 1.4, (r() - 0.2) * 0.6, (r() - 0.5) * 1.4)).normalize();
          if (hanging && d === 0) nd.y = Math.min(nd.y, 0.35);
          branch(p1, nd.normalize(), len * (0.62 + r() * 0.15), rad * 0.6, d + 1);
        }
      };
      branch(v3(0, 0, 0), v3((r() - 0.5) * 0.2, 1, (r() - 0.5) * 0.2).normalize(), hanging ? 4.5 : 3 + r() * 2, hanging ? 0.45 : 0.3, 0);
      if (hanging) { // noose-free hanging lanterns & cages for spookiness
        const cm = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, metalness: 0.8, roughness: 0.4 });
        for (let i = 0; i < 2; i++) { const cg = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.6, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0x1b1b1d, metalness: 0.8, roughness: 0.4, wireframe: true })); cg.position.set(1.5 - i * 3, 3.6, 0.5); tree.add(cg); const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.2, 4), cm); ch.position.set(1.5 - i * 3, 4.5, 0.5); tree.add(ch); }
      }
    },

    buildGraveyard(g, q, rnd) {
      const stones = [HP.tex.stone(11), HP.tex.stone(12), HP.tex.stone(13)];
      const mats = stones.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 }));
      const shape = new THREE.Shape(); shape.moveTo(-0.4, 0); shape.lineTo(-0.4, 0.9); shape.quadraticCurveTo(-0.4, 1.3, 0, 1.3); shape.quadraticCurveTo(0.4, 1.3, 0.4, 0.9); shape.lineTo(0.4, 0); shape.lineTo(-0.4, 0);
      const tomb = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: q.segs >= 24, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: q.segs >= 24 ? 8 : 3 });
      const cross = new THREE.Group();
      for (let i = 0; i < q.graves; i++) {
        const x = 19 + rnd() * 16, z = -10 + rnd() * 24;
        const m = mats[i % 3];
        let o;
        if (rnd() < 0.75) o = new THREE.Mesh(tomb, m);
        else { o = new THREE.Group(); const a = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.5, 0.15), m); a.position.y = 0.75; const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.16, 0.15), m); b.position.y = 1.05; o.add(a); o.add(b); }
        o.position.set(x, this.groundAt(x, z) - 0.05, z); o.rotation.y = -PI / 2 + (rnd() - 0.5) * 0.3; o.rotation.z = (rnd() - 0.5) * 0.18;
        o.traverse((c) => { if (c.isMesh) { c.castShadow = q.shadows > 1; c.receiveShadow = q.shadows > 0; } });
        g.add(o);
        const mound = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 6), new THREE.MeshStandardMaterial({ color: 0x2a2218, roughness: 1 })); mound.scale.set(0.7, 0.18, 1.6); mound.position.set(x + 1.1, this.groundAt(x, z), z); g.add(mound);
      }
      // mausoleum
      const mm = mats[0];
      const mz = new THREE.Group(); mz.position.set(30, 0, 18); mz.rotation.y = -0.6; g.add(mz);
      const box = new THREE.Mesh(new THREE.BoxGeometry(4, 3.4, 5), mm); box.position.y = 1.7; box.castShadow = q.shadows > 0; mz.add(box);
      const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.2, 5.4, 3), mm); rf.rotation.x = PI / 2; rf.rotation.y = PI / 2; rf.position.y = 4.2; rf.scale.set(1, 1, 0.5); mz.add(rf);
      const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), new THREE.MeshBasicMaterial({ color: 0x000000 })); dr.position.set(0, 1.2, 2.51); mz.add(dr);
      const ey = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.12), new THREE.MeshBasicMaterial({ color: 0xff2020 })); ey.position.set(0, 1.7, 2.52); mz.add(ey); this.mausEyes = ey;
    },

    buildStation(g, q, rnd) {
      // bowls
      const bowlM = new THREE.MeshStandardMaterial({ color: 0x3a3438, roughness: 0.3, metalness: 0.7 });
      const mkBowl = (x, z, water) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.12, 20, 1, true), bowlM); b.position.set(x, 0.06, z); g.add(b);
        const bot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), bowlM); bot.rotation.x = -PI / 2; bot.position.set(x, 0.01, z); g.add(bot);
        const fill = new THREE.Mesh(new THREE.CircleGeometry(0.25, 20), new THREE.MeshStandardMaterial({ color: water ? 0x223844 : 0x4a2a1a, roughness: water ? 0.05 : 0.9, metalness: 0 }));
        fill.rotation.x = -PI / 2; fill.position.set(x, 0.09, z); g.add(fill);
        return fill;
      };
      this.foodFill = mkBowl(1.8, -6.2, false); this.waterFill = mkBowl(3.0, -6.2, true);
      this.bowlPos = v3(2.4, 0, -5.2);
      // coffin bed
      const cof = new THREE.Group(); cof.position.set(-2.5, 0, -7); cof.rotation.y = 0.2; g.add(cof);
      const cs = new THREE.Shape(); cs.moveTo(-0.35, -0.9); cs.lineTo(0.35, -0.9); cs.lineTo(0.5, 0.35); cs.lineTo(0.3, 0.9); cs.lineTo(-0.3, 0.9); cs.lineTo(-0.5, 0.35); cs.closePath();
      const cg = new THREE.ExtrudeGeometry(cs, { depth: 0.35, bevelEnabled: false }); cg.rotateX(-PI / 2);
      const wood = new THREE.MeshStandardMaterial({ color: 0x2a140c, roughness: 0.55 });
      const cm = new THREE.Mesh(cg, wood); cm.castShadow = q.shadows > 0; cof.add(cm);
      const vel = new THREE.Mesh(new THREE.ShapeGeometry(cs), new THREE.MeshStandardMaterial({ color: 0x6a0c18, roughness: 0.95 })); vel.rotation.x = -PI / 2; vel.position.y = 0.36; vel.scale.setScalar(0.9); cof.add(vel);
      const lid = new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: 0.08, bevelEnabled: false }), wood); lid.rotation.x = -PI / 2 + 1.25; lid.position.set(0, 0.36, -0.9); lid.rotation.z = 0; cof.add(lid);
      this.bedPos = v3(-2.5, 0, -7);
      // aquarium
      const ped = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.0, 0.9), new THREE.MeshStandardMaterial({ map: HP.tex.stone(31), roughness: 0.9 })); ped.position.set(-7, 0.5, -6); ped.castShadow = q.shadows > 0; g.add(ped);
      const tc = v3(-7, 1.38, -6);
      this.tank = { center: tc.clone().add(v3(0, 0.02, 0)), half: v3(0.68, 0.28, 0.24) };
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.76, 0.66), new THREE.MeshStandardMaterial({ color: 0x9fc8d8, transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0.1, depthWrite: false }));
      glass.position.copy(tc); glass.renderOrder = 5; g.add(glass);
      const water = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.66, 0.62), new THREE.MeshStandardMaterial({ color: 0x0e3a3a, transparent: true, opacity: 0.32, emissive: new THREE.Color(0x0a3030), emissiveIntensity: 0.6, roughness: 0.1, depthWrite: false }));
      water.position.copy(tc).add(v3(0, -0.04, 0)); water.renderOrder = 4; g.add(water); this.waterMesh = water;
      const gravel = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.05, 0.62), new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: 1 })); gravel.position.copy(tc).add(v3(0, -0.35, 0)); g.add(gravel);
      const rimM = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.6, roughness: 0.4 });
      const rimTop = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.05, 0.7), rimM); rimTop.position.copy(tc).add(v3(0, 0.39, 0)); g.add(rimTop);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd8cfb8, roughness: 0.7 })); skull.scale.set(1, 0.9, 1.1); skull.position.copy(tc).add(v3(0.4, -0.25, 0.05)); g.add(skull);
      const tl = new THREE.PointLight(0x40ffd0, 0.6, 2.5); tl.position.copy(tc).add(v3(0, 0.3, 0)); g.add(tl); this.tankLight = tl;
      // bubbles
      const bn = 40, bp = new Float32Array(bn * 3);
      for (let i = 0; i < bn; i++) { bp[i * 3] = tc.x + 0.45 + (rnd() - 0.5) * 0.05; bp[i * 3 + 1] = tc.y - 0.3 + rnd() * 0.6; bp[i * 3 + 2] = tc.z + (rnd() - 0.5) * 0.05; }
      const bgeo = new THREE.BufferGeometry(); bgeo.setAttribute('position', new THREE.BufferAttribute(bp, 3));
      this.bubbles = new THREE.Points(bgeo, new THREE.PointsMaterial({ color: 0xbfffff, size: 0.02, transparent: true, opacity: 0.6, depthWrite: false }));
      g.add(this.bubbles);
    },

    buildLanterns(g, q, rnd) {
      const post = new THREE.MeshStandardMaterial({ color: 0x151517, metalness: 0.8, roughness: 0.4 });
      const spots = [[-9, 9], [9, 9], [0, -9.5], [-12, -6], [12, -6], [-6, 2], [6, 2], [0, 14]];
      spots.forEach((p, i) => {
        const lg = new THREE.Group(); lg.position.set(p[0], 0, p[1]); g.add(lg);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.4, 6), post); pole.position.y = 1.2; lg.add(pole);
        const cage = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.3), new THREE.MeshStandardMaterial({ color: 0xffb060, emissive: new THREE.Color(0xff8a30), emissiveIntensity: 2, transparent: true, opacity: 0.9 }));
        cage.position.y = 2.5; lg.add(cage);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.2, 4), post); cap.position.y = 2.8; cap.rotation.y = PI / 4; lg.add(cap);
        if (q.glow) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0xff9a40, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.6 })); s.scale.setScalar(1.6); s.position.y = 2.5; lg.add(s); this.flickers.push({ s, cage }); }
        if (i < q.lights) {
          const L = new THREE.PointLight(0xff8a3a, 1.4, 11, 2); L.position.set(p[0], 2.45, p[1]); g.add(L);
          this.lights.push({ L, base: 1.4, seed: rnd() * 100 });
        }
      });
    },

    buildPumpkins(g, q, rnd) {
      const pm = new THREE.MeshStandardMaterial({ color: 0xb4560f, roughness: 0.6 });
      const face = HP.tex.jackFace();
      const fm = new THREE.MeshBasicMaterial({ map: face, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const n = Math.min(12, 4 + Math.floor(q.segs / 6));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * PI * 2, x = Math.cos(a) * 14.5, z = 2 + Math.sin(a) * 12.5;
        const p = new THREE.Group(); p.position.set(x, 0, z); p.lookAt(0, 0, 2); g.add(p);
        const s = 0.3 + rnd() * 0.25;
        const b = new THREE.Mesh(new THREE.SphereGeometry(s, Math.max(10, q.segs >> 1), 10), pm); b.scale.set(1.15, 0.78, 1.15); b.position.y = s * 0.7; b.castShadow = q.shadows > 0; p.add(b);
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.15, 5), new THREE.MeshStandardMaterial({ color: 0x2a3a14 })); st.position.y = s * 1.45; p.add(st);
        const f = new THREE.Mesh(new THREE.PlaneGeometry(s * 2.4, s * 1.2), fm); f.position.set(0, s * 0.7, s * 1.13); f.scale.x = 0.5; p.add(f);
        this.pumpkins.push(f);
      }
    },

    buildParticles(g, q, rnd) {
      if (q.particles > 0) {
        const n = q.particles, pos = new Float32Array(n * 3);
        this.pSeeds = new Float32Array(n);
        for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 50; pos[i * 3 + 1] = 0.3 + rnd() * 4; pos[i * 3 + 2] = (rnd() - 0.5) * 50; this.pSeeds[i] = rnd() * 100; }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        this.particles = new THREE.Points(geo, new THREE.PointsMaterial({ map: HP.tex.glow(), color: 0xb8ff60, size: 0.18, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
        g.add(this.particles);
      }
      for (let i = 0; i < q.mist; i++) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: HP.tex.soft(), color: 0x8090a8, transparent: true, opacity: 0.35, depthWrite: false }));
        m.rotation.x = -PI / 2; m.position.set((rnd() - 0.5) * 50, 0.25 + i * 0.12, (rnd() - 0.5) * 40); m.userData.v = 0.2 + rnd() * 0.4;
        g.add(m); this.mist.push(m);
      }
    },

    buildClinic(q) {
      const c = this.clinicGroup, P = v3(300, 0, 0);
      this.clinic.pos = P;
      c.position.copy(P);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: HP.tex.tiles(), roughness: 0.6 })); floor.rotation.x = -PI / 2; floor.receiveShadow = q.shadows > 0; c.add(floor);
      const walls = new THREE.Mesh(new THREE.BoxGeometry(12, 5, 12), new THREE.MeshStandardMaterial({ map: HP.tex.wall(), roughness: 0.95, side: THREE.BackSide })); walls.position.y = 2.5; c.add(walls);
      const steel = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.85, roughness: 0.28 });
      const table = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.9), steel); table.position.set(0, 1.0, 0); table.castShadow = table.receiveShadow = q.shadows > 0; c.add(table);
      [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]].forEach((p) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), steel); l.position.set(p[0], 0.5, p[1]); c.add(l); });
      const drain = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), new THREE.MeshBasicMaterial({ color: 0x050505 })); drain.rotation.x = -PI / 2; drain.position.set(0, 1.035, 0); c.add(drain);
      this.clinic.table = P.clone().add(v3(0, 1.03, 0));
      // surgical lamp
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), steel); arm.position.set(0, 4.2, 0); c.add(arm);
      const dish = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 8, 0, PI * 2, 0, PI / 2), steel); dish.rotation.x = PI; dish.position.set(0, 3.3, 0); c.add(dish);
      const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.33, 16), new THREE.MeshBasicMaterial({ color: 0xfff4dd })); bulb.rotation.x = PI / 2; bulb.position.set(0, 3.29, 0); c.add(bulb);
      const spot = new THREE.SpotLight(0xfff0d8, 2.2, 8, 0.55, 0.5, 1.5); spot.position.set(0, 3.25, 0); spot.target.position.set(0, 1, 0); c.add(spot); c.add(spot.target);
      if (q.shadows > 0) { spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0008; }
      this.clinicSpot = spot;
      const fl = new THREE.PointLight(0xc8ffe0, 0.8, 14); fl.position.set(-3, 4.5, -3); c.add(fl); this.clinicFluor = fl;
      const amb = new THREE.HemisphereLight(0x8090a0, 0x302020, 0.35); c.add(amb);
      // cabinets + jars
      const cab = new THREE.MeshStandardMaterial({ color: 0x4a5048, roughness: 0.7, metalness: 0.3 });
      for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 0.6), cab); b.position.set(-4.5 + i * 1.5, 1.1, -5.6); c.add(b); }
      const jarG = new THREE.CylinderGeometry(0.12, 0.12, 0.35, 12);
      for (let i = 0; i < 9; i++) {
        const col = [0x60ff70, 0xffd040, 0xff4040][i % 3];
        const j = new THREE.Mesh(jarG, new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6, transparent: true, opacity: 0.75, roughness: 0.1 }));
        j.position.set(-5 + i * 0.45, 2.4, -5.5); c.add(j);
        const thing = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3a2a20 })); thing.position.copy(j.position); thing.scale.set(1, 1.6, 1); c.add(thing);
      }
      // x-ray lightbox
      const xr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshBasicMaterial({ map: HP.tex.xray() })); xr.position.set(0, 2.6, -5.95); c.add(xr); this.xrayBox = xr;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.5), new THREE.MeshBasicMaterial({ color: 0x5a0a0a })); sign.position.set(0, 4.3, -5.95); c.add(sign);
    },

    setBloodMoon(on, silent) {
      this.bloodMoon = on;
      if (!this.moon) return;
      this.moon.material.map = on ? this.bloodTex : this.moonTex; this.moon.material.needsUpdate = true;
      this.moonGlow.material.color.set(on ? 0xff3020 : 0x9fb4ff);
      this.moonLight.color.set(on ? 0xff6a5a : 0xa8bcff);
      this.hemi.color.set(on ? 0x6a2020 : 0x3a4a78);
      this.sky.material.uniforms.blood.value = on ? 1 : 0;
      this.fogColor.set(on ? '#1a0c0e' : '#0c1017');
      if (!silent) HP.events.emit('bloodmoon', on);
    },
    setWeather(w) {
      this.weather = w;
      const G = HP.gfx;
      if (G.scene.fog) G.scene.fog.density = w === 'clear' ? 0.012 : w === 'storm' ? 0.03 : w === 'rain' ? 0.026 : 0.022;
      if (this.rain) { this.group.remove(this.rain); this.rain.geometry.dispose(); this.rain = null; }
      if (w === 'rain' || w === 'storm') {
        const n = G.q.particles > 0 ? Math.min(6000, 800 + G.q.particles * 2) : 600, pos = new Float32Array(n * 6);
        for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 50, y = Math.random() * 20, z = (Math.random() - 0.5) * 50; pos.set([x, y, z, x + 0.05, y - 0.5, z], i * 6); }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        this.rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x8fa0c0, transparent: true, opacity: 0.4 }));
        this.group.add(this.rain);
      }
    },
    lightning() { this.flash = 1; HP.audio && HP.audio.thunder(); HP.gfx.cam.shake = Math.max(HP.gfx.cam.shake, 0.25); },

    update(dt, t) {
      if (!this.group) return;
      // lantern flicker
      this.lights.forEach((l) => { l.L.intensity = l.base * (0.8 + 0.2 * Math.sin(t * 13 + l.seed) * Math.sin(t * 7.3 + l.seed * 2) + (Math.random() < 0.01 ? -0.6 : 0)); });
      this.flickers.forEach((f, i) => { f.s.material.opacity = 0.45 + 0.2 * Math.sin(t * 11 + i * 3); });
      this.windows.forEach((m, i) => { m.emissiveIntensity = 1.0 + 0.3 * Math.sin(t * 2 + i) + (Math.random() < 0.003 ? -0.9 : 0); });
      this.pumpkins.forEach((p, i) => { p.material.opacity = 0.75 + 0.25 * Math.sin(t * 9 + i * 1.7); });
      if (this.mausEyes) this.mausEyes.visible = Math.sin(t * 0.37) > 0.6;
      // particles
      if (this.particles) {
        const p = this.particles.geometry.attributes.position, s = this.pSeeds;
        for (let i = 0; i < p.count; i++) { const k = s[i]; p.setXYZ(i, p.getX(i) + Math.sin(t * 0.6 + k) * dt * 0.3, 0.4 + (Math.sin(t * 0.4 + k * 1.3) * 0.5 + 0.5) * 4, p.getZ(i) + Math.cos(t * 0.5 + k) * dt * 0.3); }
        p.needsUpdate = true;
        this.particles.material.opacity = 0.55 + 0.3 * Math.sin(t * 2.2);
        this.particles.material.color.set(this.bloodMoon ? 0xff5030 : 0xb8ff60);
      }
      this.mist.forEach((m) => { m.position.x += m.userData.v * dt; if (m.position.x > 30) m.position.x = -30; m.rotation.z += dt * 0.01; });
      if (this.bubbles) { const p = this.bubbles.geometry.attributes.position; const top = this.tank.center.y + 0.3; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.1 + (i % 5) * 0.03); if (y > top) y = this.tank.center.y - 0.3; p.setY(i, y); p.setX(i, this.tank.center.x + 0.45 + Math.sin(t * 3 + i) * 0.02); } p.needsUpdate = true; }
      if (this.rain) { const p = this.rain.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { let y = p.getY(i) - dt * 18; if (y < 0) y += 20; p.setY(i, y); p.setY(i + 1, y - 0.5); } p.needsUpdate = true; }
      // lightning
      if (this.weather === 'storm') { this.lightningT -= dt; if (this.lightningT < 0) { this.lightningT = 6 + Math.random() * 12; this.lightning(); } }
      if (this.flash > 0) { this.flash = Math.max(0, this.flash - dt * 2.5); }
      const fl = this.flash > 0 ? (Math.sin(this.flash * 40) > 0 ? this.flash : this.flash * 0.3) : 0;
      this.amb.intensity = 0.25 + fl * 4;
      this.hemi.intensity = 0.75 + fl * 2;
      if (this.tankLight) this.tankLight.intensity = 0.5 + 0.15 * Math.sin(t * 1.7);
      if (this.clinicFluor) this.clinicFluor.intensity = Math.random() < 0.02 ? 0.1 : 0.8;
      // keep shadow camera near focus
      const c = HP.gfx.cam.target;
      if (c.x < 100) { this.moonLight.position.set(c.x - 14, 26, c.z - 18); this.moonLight.target.position.set(c.x, 0, c.z); }
    }
  };
})(window.HP);
