/* Hollow Paws — v1.1 world additions */
(function (HP) {
  const W = HP.world, PI = Math.PI;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const baseBuild = W.build.bind(W), baseUpdate = W.update.bind(W), baseWeather = W.setWeather.bind(W), baseLightning = W.lightning.bind(W);

  W.build = function () {
    baseBuild();
    const q = HP.gfx.q, g = this.group;
    this.propsGroup = null; this.memGroup = null; this.moonPhaseTex = {};
    // second star layer for twinkling
    this.starLayers = [];
    g.children.forEach((c) => { if (c.isPoints && c.material && c.material.sizeAttenuation === false) this.starLayers.push(c); });
    if (q.segs >= 16) {
      const n = q.segs >= 32 ? 1200 : 400, pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const th = Math.random() * PI * 2, ph = Math.acos(0.15 + Math.random() * 0.85); pos[i * 3] = Math.sin(ph) * Math.cos(th) * 380; pos[i * 3 + 1] = Math.cos(ph) * 380; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 380; }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const st = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffe8d0, size: 2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.6 }));
      g.add(st); this.starLayers.push(st);
    }
    // bat flock around the tower
    this.bats = [];
    if (q.particles > 0) {
      const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.3, 0.25, 0.7, 0.1); s.lineTo(0.55, -0.02); s.lineTo(0.45, 0.05); s.lineTo(0.3, -0.05); s.quadraticCurveTo(0.15, 0.05, 0, -0.08);
      s.quadraticCurveTo(-0.15, 0.05, -0.3, -0.05); s.lineTo(-0.45, 0.05); s.lineTo(-0.55, -0.02); s.lineTo(-0.7, 0.1); s.quadraticCurveTo(-0.3, 0.25, 0, 0);
      const bg = new THREE.ShapeGeometry(s); const bm = new THREE.MeshBasicMaterial({ color: 0x050306, side: THREE.DoubleSide, fog: false });
      for (let i = 0; i < Math.min(14, 4 + q.particles / 100); i++) { const b = new THREE.Mesh(bg, bm); b.userData = { a: Math.random() * PI * 2, r: 6 + Math.random() * 8, h: 20 + Math.random() * 8, sp: 0.4 + Math.random() * 0.5 }; g.add(b); this.bats.push(b); }
    }
    // moths around lanterns
    this.moths = null;
    if (q.particles >= 100) {
      const spots = [[-9, 9], [9, 9], [0, -9.5], [-12, -6], [12, -6], [-6, 2], [6, 2], [0, 14]];
      const n = spots.length * 6, pos = new Float32Array(n * 3); this.mothData = [];
      for (let i = 0; i < n; i++) { const sp = spots[Math.floor(i / 6)]; this.mothData.push({ cx: sp[0], cz: sp[1], a: Math.random() * 7, r: 0.25 + Math.random() * 0.35, s: 2 + Math.random() * 3 }); }
      const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.moths = new THREE.Points(mg, new THREE.PointsMaterial({ color: 0xe8d8b0, size: 0.05, transparent: true, opacity: 0.9 }));
      g.add(this.moths);
    }
    this.shootT = 10; this.shooting = null;
    if (HP.game && HP.game.S) { this.buildProps(HP.game.S.inv); this.buildMemorial(HP.game.S.graves || []); }
  };

  /* props that appear when bought */
  W.buildProps = function (inv) {
    if (!this.group) return;
    if (this.propsGroup) { this.group.remove(this.propsGroup); HP.disposeObj(this.propsGroup); }
    const g = this.propsGroup = new THREE.Group(); this.group.add(g);
    inv = inv || {};
    const std = (c, r, m, e) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r == null ? 0.7 : r, metalness: m || 0 }, e || {}));
    const shadow = HP.gfx.q.shadows > 0;
    const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); mesh.castShadow = shadow; g.add(mesh); return mesh; };
    if (inv.bone || inv.rope) { const bm = std(0xe0d6bf, 0.6); const b = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), bm); sh.rotation.z = PI / 2; b.add(sh); [-0.2, 0.2].forEach((x) => [-0.04, 0.04].forEach((z) => { const k = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), bm); k.position.set(x, 0, z); b.add(k); })); b.position.set(4.5, 0.06, -1.5); b.rotation.y = 0.6; g.add(b); }
    if (inv.shadowball) add(new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), std(0x050505, 0.2, 0.3, { emissive: new THREE.Color(0x200010), emissiveIntensity: 1 })), -3.5, 0.14, 3);
    if (inv.yarn) add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.08, 0.03, 40, 6), std(0x6a0c18, 0.9)), 1.5, 0.12, 4);
    if (inv.digbox) { add(new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 0.8), std(0x2a1a10, 0.9)), 6, 0.125, -3); add(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.02, 0.7), std(0x3a2a1a, 1)), 6, 0.26, -3); }
    if (inv.tunnel) { const t = add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.6, 16, 1, true), std(0x2a1018, 0.8, 0, { side: THREE.DoubleSide })), -5, 0.3, 4); t.rotation.z = PI / 2; }
    if (inv.wheel) { const w = add(new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 8, 24), std(0x444448, 0.3, 0.8)), -4, 0.4, -4); this.wheel = w; } else this.wheel = null;
    if (inv.branch) { const b = add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.2, 6), std(0x3a2c22, 0.95)), 5, 0.5, 2); b.rotation.z = 1.1; }
    if (inv.mothlure) { add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 5), std(0x222222, 0.4, 0.8)), -6, 0.6, -2); add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std(0xfff0c0, 0.3, 0, { emissive: new THREE.Color(0xffd080), emissiveIntensity: 2 })), -6, 1.25, -2); }
    if (inv.cork) add(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.7, 10, 1, true, 0, PI), std(0x5a3a22, 1, 0, { side: THREE.DoubleSide })), 7, 0.0, 4).rotation.x = PI / 2;
    if (inv.ornament && this.tank.center) { const c = this.tank.center; const castle = new THREE.Group(); const m = std(0xb8ae98, 0.8); const sk = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), m); sk.scale.set(1, 0.9, 1.1); castle.add(sk); [-0.12, 0.12].forEach((x) => { const t = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.2, 6), m); t.position.set(x, 0.12, 0); castle.add(t); }); castle.position.set(c.x - 0.4, c.y - 0.25, c.z); g.add(castle); }
    if (inv.heatlamp && this.tank.center) { const c = this.tank.center; add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), std(0x222222, 0.4, 0.8)), c.x + 1.1, 0.45, c.z); const bulb = add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), std(0xff5020, 0.3, 0, { emissive: new THREE.Color(0xff3010), emissiveIntensity: 2.5 })), c.x + 1.1, 0.95, c.z); if (HP.gfx.q.glow) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0xff4020, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(0.7); s.position.copy(bulb.position); g.add(s); } }
    if (inv.fogmachine) { add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.4), std(0x1a1a1a, 0.5, 0.6)), -9, 0.15, -2); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ map: HP.tex.soft(), color: 0x9aa8c0, transparent: true, opacity: 0.45, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(-6 + i * 4, 0.2 + i * 0.05, -1 + i * 2); m.userData.v = 0.15; g.add(m); this.mist.push(m); } }
    if (inv.autofeeder) { add(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.6, 0.35), std(0x6a5a3a, 0.35, 0.8)), 1.1, 0.3, -6.6); const gear = add(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12), std(0xb08a3a, 0.3, 0.9)), 1.1, 0.45, -6.42); this.gear = gear; } else this.gear = null;
    if (inv.autowater) { const st = std(0x5a5a58, 0.9); add(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.5, 12), st), 3.9, 0.25, -6.6); add(new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), st), 3.9, 0.7, -6.6); }
    if (inv.coffinbed) { /* coffin is always visible; mark as owned with candles */ [-0.6, 0.6].forEach((x) => { add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.25, 8), std(0xe8e0d0, 0.8)), -2.5 + x, 0.12, -8.1); add(new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), std(0xffc060, 0.5, 0, { emissive: new THREE.Color(0xffa030), emissiveIntensity: 3 })), -2.5 + x, 0.27, -8.1); }); }
  };

  /* memorial gravestones for released pets */
  W.buildMemorial = function (names) {
    if (!this.group) return;
    if (this.memGroup) { this.group.remove(this.memGroup); HP.disposeObj(this.memGroup); }
    const g = this.memGroup = new THREE.Group(); this.group.add(g);
    (names || []).forEach((n, i) => {
      const c = HP.tex.canvas(128, 160), x = c.getContext('2d');
      x.fillStyle = '#6d6d6a'; x.fillRect(0, 0, 128, 160);
      for (let k = 0; k < 300; k++) { x.fillStyle = `rgba(${40 + Math.random() * 60},${40 + Math.random() * 60},40,0.3)`; x.fillRect(Math.random() * 128, Math.random() * 160, 2, 2); }
      x.fillStyle = '#2a2a28'; x.font = 'bold 18px Georgia'; x.textAlign = 'center'; x.fillText('R.I.P.', 64, 46); x.font = '16px Georgia'; x.fillText(String(n).slice(0, 12), 64, 82); x.font = '12px Georgia'; x.fillText('gone to fog', 64, 110);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.65, 0.08), [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: 0x6d6d6a, roughness: 0.9 })).concat([new THREE.MeshStandardMaterial({ map: HP.tex.make(c), roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: 0x6d6d6a, roughness: 0.9 })]));
      const col = i % 4, row = Math.floor(i / 4);
      m.position.set(-15.5 + col * 0.9, 0.32, 10 - row * 1.1); m.rotation.y = 0.4 + (Math.random() - 0.5) * 0.2; m.rotation.z = (Math.random() - 0.5) * 0.12;
      m.castShadow = HP.gfx.q.shadows > 0; g.add(m);
    });
  };

  /* moon phases */
  W.phaseTex = function (phase) {
    if (this.moonPhaseTex[phase]) return this.moonPhaseTex[phase];
    const base = HP.tex.moonCanvas(false);
    const c = HP.tex.canvas(256, 256), x = c.getContext('2d');
    x.drawImage(base, 0, 0);
    const k = phase / 8; // 0 new .. 0.5 full .. 1 new
    if (Math.abs(k - 0.5) > 0.06) {
      x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(8,10,20,0.93)';
      const off = (k < 0.5 ? 1 - k * 2 : (k - 0.5) * 2) * 256;
      x.beginPath(); x.arc(k < 0.5 ? 128 - off : 128 + off, 128, 128, 0, 7); x.fill();
    }
    return (this.moonPhaseTex[phase] = HP.tex.make(c));
  };

  W.setWeather = function (w) {
    baseWeather(w);
    const G = HP.gfx; if (G.scene.fog) G.scene.fog.density *= G.q.fogMul || 1;
    HP.audio && HP.audio.rain && HP.audio.rain(w === 'rain' || w === 'storm');
  };
  W.lightning = function () { if (HP.gfx.q.noFlash) { HP.audio && HP.audio.thunder(); return; } baseLightning(); };

  W.update = function (dt, t) {
    baseUpdate(dt, t);
    if (!this.group) return;
    const S = HP.game && HP.game.S;
    const hour = S ? S.hour : 22;
    // moon arc across the night sky (18h rise → 6h set)
    const nh = ((hour - 18 + 24) % 24) / 12; // 0..1 across night
    const ang = HP.clamp(nh, 0, 1) * PI;
    this.moon.position.set(-260 * Math.cos(ang), 60 + 150 * Math.sin(ang), -220);
    this.moon.lookAt(0, 0, 0); this.moonGlow.position.copy(this.moon.position);
    if (!this.bloodMoon && S) { const ph = S.day % 8; if (this._phase !== ph) { this._phase = ph; this.moon.material.map = this.phaseTex(ph === 0 ? 4 : ph); this.moon.material.needsUpdate = true; } }
    if (this.bloodMoon) this._phase = -1;
    // dawn tint
    const dawn = hour > 4.5 && hour < 8 ? Math.sin((hour - 4.5) / 3.5 * PI) : 0;
    const su = this.sky.material.uniforms;
    if (!su.dawn) { su.dawn = { value: 0 }; this.sky.material.fragmentShader = this.sky.material.fragmentShader.replace('uniform float blood;', 'uniform float blood; uniform float dawn;').replace('gl_FragColor = vec4(c,1.0);', 'c += vec3(0.35,0.12,0.05) * dawn * pow(1.0 - abs(h), 6.0); gl_FragColor = vec4(c,1.0);'); this.sky.material.needsUpdate = true; }
    su.dawn.value = dawn;
    // twinkle
    this.starLayers.forEach((s, i) => { s.material.opacity = 0.45 + 0.35 * Math.sin(t * (1.3 + i * 0.7) + i * 2); });
    // shooting stars
    this.shootT -= dt;
    if (this.shootT < 0 && !this.shooting && HP.gfx.q.segs >= 16) {
      this.shootT = 15 + Math.random() * 40;
      const geo = new THREE.BufferGeometry().setFromPoints([v3(0, 0, 0), v3(-12, -3, 0)]);
      this.shooting = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, fog: false }));
      this.shooting.position.set(-60 + Math.random() * 160, 120 + Math.random() * 60, -250); this.shooting.userData.t = 0; this.group.add(this.shooting);
    }
    if (this.shooting) { const s = this.shooting; s.userData.t += dt; s.position.x += 90 * dt; s.position.y -= 22 * dt; s.material.opacity = 1 - s.userData.t / 0.9; if (s.userData.t > 0.9) { this.group.remove(s); s.geometry.dispose(); s.material.dispose(); this.shooting = null; } }
    // bats
    this.bats.forEach((b) => { const u = b.userData; u.a += dt * u.sp; b.position.set(-8 + Math.cos(u.a) * u.r, u.h + Math.sin(u.a * 3) * 1.5, -22 + Math.sin(u.a) * u.r); b.rotation.y = -u.a; b.scale.set(1, 0.4 + 0.6 * Math.abs(Math.sin(t * 14 + u.r)), 1); });
    // moths
    if (this.moths) { const p = this.moths.geometry.attributes.position; this.mothData.forEach((m, i) => { m.a += dt * m.s; p.setXYZ(i, m.cx + Math.cos(m.a) * m.r, 2.5 + Math.sin(m.a * 1.7) * 0.25, m.cz + Math.sin(m.a) * m.r); }); p.needsUpdate = true; }
    // props animation
    if (this.wheel) this.wheel.rotation.z += dt * 3;
    if (this.gear) this.gear.rotation.z += dt * 1.5;
    // bowls
    if (S && this.foodFill) {
      const bf = HP.clamp(S.bowlFood || 0, 0, 1); this.foodFill.position.y = 0.02 + 0.07 * bf; this.foodFill.scale.setScalar(0.6 + 0.4 * bf);
      const pets = S.pets.filter((p) => p.sp !== 'fish' && !p.ghost);
      const wv = pets.length ? pets.reduce((s, p) => s + p.s.water, 0) / pets.length / 100 : 0.8;
      this.waterFill.position.y = 0.02 + 0.07 * wv; this.waterFill.scale.setScalar(0.6 + 0.4 * wv);
    }
  };
})(window.HP);
