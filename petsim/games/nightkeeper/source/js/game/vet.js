// Night Keeper — Vet Mode: the night clinic
(function (NK) {
  'use strict';
  const U = NK.U;
  const NAMES = ['Biscuit', 'Mochi', 'Pepper', 'Shadow', 'Luna', 'Bean', 'Ziggy', 'Waffles', 'Nugget', 'Hazel', 'Otis', 'Pickles', 'Clover', 'Ghost', 'Mabel', 'Rusty', 'Juniper', 'Tofu', 'Socks', 'Raven', 'Peanut', 'Ash', 'Willow', 'Bandit', 'Pip', 'Marble', 'Sprout', 'Ember', 'Noodle', 'Velvet'];
  const OWNERS = ['Mrs. Halloway', 'Mr. Crane', 'Dr. Voss', 'the Pruitt family', 'a man who wouldn’t give his name', 'Ms. Ashgrove', 'old Mr. Dunmore', 'a nervous teenager', 'the night nurse from St. Agnes', 'Mrs. Leland'];

  const Vet = {
    active: false, mode: 'vet',
    start() {
      const R = NK.Engine.ensureRenderer(); this.renderer = R; this.gfx = NK.Settings.gfx();
      const scene = this.scene = new THREE.Scene(); scene.background = new THREE.Color(0x020306); scene.fog = new THREE.FogExp2(0x04060a, 0.06);
      const cam = this.camera = new THREE.PerspectiveCamera(NK.Settings.data.fov, innerWidth / innerHeight, 0.03, 80); scene.add(cam);
      this.world = this.buildClinic(scene);
      this.sanity = 100; this.flashFlicker = 0; this.scareFlash = 0; this.paused = false;
      this.player = new NK.Player(this, cam); this.player.pos.set(0, 0, 2.2); this.player.yaw = 0; this.player.pitch = -0.2; this.player.battery = 100;
      const stats = U.storage.get('nk_vet', { shifts: 0, cases: 0, correct: 0, earnings: 0, rep: 50 });
      this.stats = stats; this.shift = { n: 0, total: 8, earned: 0, correct: 0, log: [] };
      this.raycaster = new THREE.Raycaster();
      this.active = true;
      NK.Audio.init(); NK.Audio.startAmbience(); NK.Audio.setTension(0.2);
      NK.UI.enterGame(this);
      NK.UI.objective('Night shift: wait for your first patient…');
      this.player.enabled = true;
      setTimeout(() => this.active && this.nextPatient(), 2500);
    },
    stop() {
      if (!this.active) return; this.active = false; this.player.releaseLock(); this.player.unbind(); this.player.enabled = false; NK.Audio.stopAmbience();
      this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); }); NK.Tex.clear();
    },
    rebuild() { const keep = { shift: this.shift, stats: this.stats }; this.stop(); NK.Engine.recreateIfNeeded(); this.start(); Object.assign(this, keep); },
    buildClinic(scene) {
      const W = { colliders: [], interactables: [], tick: [] }; const gfx = this.gfx; const shadow = gfx.shadows; const T = NK.Tex; const ts = Math.min(1024, gfx.tex);
      const mk = (k, r) => { const t = T.surface(k, ts); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.01, roughness: r }); };
      const tile = mk('tile', 0.35), wall = mk('plaster', 0.9), ceil = mk('ceiling', 0.95), metal = mk('metal', 0.3); metal.metalness = 0.6;
      const white = new THREE.MeshStandardMaterial({ color: 0xc8c6bc, roughness: 0.5 }), dark = mk('darkwood', 0.6);
      const add = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); if (shadow) { o.castShadow = true; o.receiveShadow = true; } scene.add(o); return o; };
      const col = (x1, z1, x2, z2) => W.colliders.push({ minX: x1, maxX: x2, minZ: z1, maxZ: z2 });
      const fg = new THREE.PlaneGeometry(9, 7); const fuv = fg.attributes.uv; for (let i = 0; i < fuv.count; i++) fuv.setXY(i, fuv.getX(i) * 4, fuv.getY(i) * 3);
      const f = add(fg, tile, 0, 0, 0); f.rotation.x = -Math.PI / 2;
      const c = add(new THREE.PlaneGeometry(9, 7), ceil, 0, 2.9, 0); c.rotation.x = Math.PI / 2;
      [[0, -3.5, 9, 0.2], [0, 3.5, 9, 0.2], [-4.5, 0, 0.2, 7], [4.5, 0, 0.2, 7]].forEach(([x, z, w, d]) => { add(new THREE.BoxGeometry(w, 2.9, d), wall, x, 1.45, z); col(x - w / 2, z - d / 2, x + w / 2, z + d / 2); });
      // exam table
      add(new THREE.BoxGeometry(1.4, 0.06, 0.75), metal, 0, 0.88, 0); add(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 12), metal, 0, 0.43, 0); add(new THREE.CylinderGeometry(0.35, 0.35, 0.03, 20), metal, 0, 0.015, 0); col(-0.72, -0.4, 0.72, 0.4);
      W.table = new THREE.Vector3(0, 0.91, 0);
      const tableHit = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.8, 0.9), new THREE.MeshBasicMaterial({ visible: false })); tableHit.position.set(0, 1.1, 0); scene.add(tableHit);
      W.interactables.push({ mesh: tableHit, label: () => this.patient ? `Examine ${this.patient.name}` : 'Exam table (empty)', action: () => { if (this.patient) NK.UI.open('vet', this); } });
      // counter & cabinets
      for (let x = -3.6; x <= 0; x += 0.7) { add(new THREE.BoxGeometry(0.68, 0.9, 0.6), white, x, 0.45, -3.1); add(new THREE.BoxGeometry(0.7, 0.04, 0.62), dark, x, 0.92, -3.1); add(new THREE.BoxGeometry(0.66, 0.7, 0.32), white, x, 2.0, -3.25); }
      col(-4, -3.4, 0.4, -2.8);
      // jars
      for (let i = 0; i < 9; i++) { const j = add(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 10), new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.1 + Math.random() * 0.3, 0.3, 0.3), transparent: true, opacity: 0.7, roughness: 0.1 }), -3.6 + i * 0.4, 1.01, -3.0); }
      // x-ray lightbox
      const xr = add(new THREE.PlaneGeometry(1.0, 0.7), new THREE.MeshStandardMaterial({ color: 0x9ab8d8, emissive: 0x6a88b8, emissiveIntensity: 0.5 }), 2.2, 1.7, -3.38); W.xray = xr;
      // computer
      add(new THREE.BoxGeometry(1.2, 0.05, 0.6), dark, 3.6, 0.75, 0.6); add(new THREE.BoxGeometry(0.45, 0.3, 0.04), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }), 3.75, 1.0, 0.6).rotation.y = -Math.PI / 2;
      const scr = add(new THREE.PlaneGeometry(0.4, 0.26), new THREE.MeshBasicMaterial({ color: 0x3a9a6a }), 3.72, 1.0, 0.6); scr.rotation.y = -Math.PI / 2; col(3, 0.3, 4.3, 0.9);
      W.interactables.push({ mesh: scr, label: () => 'Clinic records (shift stats)', action: () => NK.UI.open('message', { title: 'Clinic Records', text: `Career: ${this.stats.cases} cases · ${this.stats.correct} correct diagnoses · $${this.stats.earnings} earned · reputation ${Math.round(this.stats.rep)}/100\n\nTonight: ${this.shift.n}/${this.shift.total} patients · $${this.shift.earned}` }) });
      // cages wall with eyes
      const cageM = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.7, wireframe: true });
      W.cageEyes = [];
      for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = -1.6 + k * 0.9; const y = 0.5 + r * 0.9; add(new THREE.BoxGeometry(0.85, 0.85, 0.7), cageM, x, y, 3.05); if (Math.random() < 0.5) { const e = new THREE.Group(); [-1, 1].forEach(s => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: 0xa8ff9a })); m.position.x = s * 0.04; e.add(m); }); e.position.set(x + (Math.random() - 0.5) * 0.4, y, 3.0); scene.add(e); W.cageEyes.push(e); } }
      col(-2.1, 2.7, 1.6, 3.4);
      // door
      add(new THREE.BoxGeometry(1.0, 2.1, 0.06), dark, -3.2, 1.05, 3.42); W.door = new THREE.Vector3(-3.2, 1.2, 3.3);
      // fluorescent lights
      W.lamps = [];
      [[-1.5, 0], [1.5, 0]].forEach(([x, z], i) => {
        const tube = add(new THREE.BoxGeometry(1.2, 0.05, 0.15), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe8f4ff, emissiveIntensity: 1.5 }), x, 2.85, z);
        const L = new THREE.PointLight(0xdfeeff, 1.2, 9, 2); L.position.set(x, 2.6, z); if (shadow && i === 0) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.003; } scene.add(L);
        W.lamps.push({ tube, L, flicker: 0, bad: i === 1 });
      });
      scene.add(new THREE.HemisphereLight(0x405060, 0x101010, 0.2));
      W.tick.push((dt) => W.lamps.forEach(l => { let k = 1; if (l.bad && Math.random() < 0.02) l.flicker = 0.25 + Math.random() * 0.4; if (l.flicker > 0) { l.flicker -= dt; k = Math.random() < 0.5 ? 0.05 : 1; } if (this.creepy) k *= 0.35 + Math.random() * 0.2; l.L.intensity = 1.2 * k; l.tube.material.emissiveIntensity = 1.5 * k; }));
      W.tick.push(() => { const t = performance.now() / 1000; W.cageEyes.forEach((e, i) => e.visible = Math.sin(t * 0.7 + i * 2) > -0.6); });
      W.lightCheck = () => 1; W.tv = { on: false };
      return W;
    },
    nextPatient() {
      if (!this.active) return;
      if (this.shift.n >= this.shift.total) return this.endShift();
      this.shift.n++;
      const creepyRoll = this.shift.n >= 5 && !this.shift.hadCreepy && Math.random() < 0.45 * Math.max(0.2, NK.Settings.horrorScale());
      let cond, breed;
      if (creepyRoll) { cond = NK.VetCases.CONDITIONS.find(c => c.creepy); breed = NK.Breeds.BY_ID['deer_white_tailed_fawn']; this.shift.hadCreepy = true; }
      else { cond = U.pick(NK.VetCases.CONDITIONS.filter(c => !c.creepy)); const sp = U.pick(cond.sp); breed = U.pick(NK.Breeds.forSpecies(sp)); }
      this.creepy = !!cond.creepy;
      const name = cond.creepy ? '?????' : U.pick(NAMES);
      const pt = { name, breed, cond, owner: cond.creepy ? 'nobody' : U.pick(OWNERS), tests: {}, testsUsed: 0, diag: null, tx: null };
      // build options
      const pool = NK.VetCases.CONDITIONS.filter(c => c !== cond && !c.creepy);
      const sameSp = pool.filter(c => c.sp.includes(breed.species));
      const diagOpts = [cond].concat(U.pick([0]) === 0 ? shuffle(sameSp).slice(0, 3) : []).concat(shuffle(pool.filter(c => !sameSp.includes(c))).slice(0, 2));
      pt.diagOpts = shuffle(uniq(diagOpts)).slice(0, 6); if (!pt.diagOpts.includes(cond)) pt.diagOpts[0] = cond; pt.diagOpts = shuffle(pt.diagOpts);
      pt.txOpts = shuffle(uniq([cond.tx].concat(shuffle(pool).slice(0, 5).map(c => c.tx)))).slice(0, 6); if (!pt.txOpts.includes(cond.tx)) pt.txOpts[0] = cond.tx;
      if (cond.creepy) { pt.diagOpts = shuffle([cond].concat(shuffle(pool.filter(c => c.sp.includes('deer'))).slice(0, 3))); pt.txOpts = shuffle([cond.tx, 'Fracture repair', 'Dewormer appropriate to species', 'Euthanasia', 'Fluids + bland diet + anti-nausea']); }
      this.patient = pt;
      NK.Audio.play('knock', this.world.door, 3);
      // model
      const rig = NK.Models.build(breed, this.gfx); pt.rig = rig; this.scene.add(rig.root);
      const T = this.world.table;
      if (rig.kind === 'fish') { const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 14), new THREE.MeshStandardMaterial({ color: 0x406a80, transparent: true, opacity: 0.3, roughness: 0.05 })); bowl.position.copy(T).setY(T.y + 0.17); this.scene.add(bowl); pt.extra = bowl; rig.root.position.copy(T).setY(T.y + 0.17); }
      else if (rig.kind === 'snake') { rig.spine.forEach((s, i) => { const a = i * 0.32; const r = 0.08 + i * 0.006 * rig.length; s.set(T.x + Math.cos(a) * r, T.y + rig.girth + i * 0.0005, T.z + Math.sin(a) * r); }); NK.Models.updateSnake(rig); }
      else { rig.root.position.copy(T); rig.root.rotation.y = Math.PI / 2 + 0.3; const s = rig.root.scale.x; if (rig.length > 1.3) rig.root.scale.setScalar(s * 1.3 / rig.length); }
      if (cond.creepy) { rig.eyes.forEach(e => { e.material.emissive.setHex(0xff2020); e.material.emissiveIntensity = 1.5; }); NK.Audio.play('stinger'); }
      NK.UI.objective(`Patient ${this.shift.n}/${this.shift.total}: ${name} (${breed.name}) — examine at the table`);
      NK.UI.toast(`${name} the ${breed.name} has been brought in by ${pt.owner}.`, 'obj');
      pt.t = 0;
    },
    runTest(id) {
      const pt = this.patient; if (!pt || pt.tests[id]) return;
      pt.tests[id] = pt.cond.find[id] || NK.VetCases.NORMAL[id]; pt.testsUsed++;
      NK.Audio.play('click'); if (id === 'xray') { this.world.xray.material.emissiveIntensity = 1.4; setTimeout(() => this.world.xray.material.emissiveIntensity = 0.5, 1500); }
      if (pt.cond.creepy) { this.sanity = Math.max(0, this.sanity - 12); if (id === 'listen') NK.Audio.play('whisper', this.world.table); if (id === 'xray') NK.Audio.play('stinger'); this.world.lamps.forEach(l => l.flicker = 1); }
    },
    submit(diagId, tx) {
      const pt = this.patient; if (!pt) return;
      const dOk = diagId === pt.cond.id, tOk = tx === pt.cond.tx;
      let pay = 0; if (dOk) pay += 80; if (tOk) pay += 70; pay -= Math.max(0, pt.testsUsed - 3) * 10; if (!pt.testsUsed) pay -= 40; pay = Math.max(0, pay);
      if (pt.cond.creepy && tOk) pay = 300;
      this.shift.earned += pay; if (dOk && tOk) this.shift.correct++;
      this.stats.cases++; if (dOk) this.stats.correct++; this.stats.earnings += pay; this.stats.rep = U.clamp(this.stats.rep + (dOk && tOk ? 4 : dOk || tOk ? 0 : -6), 0, 100);
      U.storage.set('nk_vet', this.stats);
      const verdict = dOk && tOk ? 'Perfect call.' : dOk ? 'Right diagnosis, wrong treatment.' : tOk ? 'Right treatment, but your diagnosis was wrong.' : 'Misdiagnosis.';
      let text = `${verdict}\n\nDiagnosis: ${pt.cond.name}\nCorrect treatment: ${pt.cond.tx}\n\nFee earned: $${pay}`;
      if (pt.cond.creepy) text = tOk ? 'You open the back door. It walks out on legs that bend the wrong way, and the lights come back to full brightness. Somewhere, someone says “thank you.”\n\nFee earned: $300 (left in an envelope you don’t remember receiving)' : 'You try to treat it. It stops breathing. Then it stops pretending to.\n\nThe lights go out for eleven seconds. When they come back on, the table is empty and wet.';
      NK.UI.open('message', { title: pt.cond.creepy ? '…' : `Case closed: ${pt.name}`, text, button: 'Next patient', onClose: () => { this.dischargePatient(); setTimeout(() => this.nextPatient(), 2500); } });
    },
    dischargePatient() { const pt = this.patient; if (!pt) return; this.scene.remove(pt.rig.root); if (pt.extra) this.scene.remove(pt.extra); this.patient = null; this.creepy = false; NK.UI.objective('Waiting for the next patient…'); },
    endShift() {
      this.stats.shifts++; U.storage.set('nk_vet', this.stats);
      NK.UI.open('message', { title: 'Shift over — dawn', text: `Patients seen: ${this.shift.total}\nPerfect calls: ${this.shift.correct}\nEarnings tonight: $${this.shift.earned}\nClinic reputation: ${Math.round(this.stats.rep)}/100\n\nThe sun comes up. The cages are quiet. For now.`, button: 'Start another shift', onClose: () => { this.shift = { n: 0, total: 8, earned: 0, correct: 0, log: [] }; setTimeout(() => this.nextPatient(), 1500); } });
    },
    update(dt) {
      if (!this.active) return; this.paused = NK.UI.anyOpen();
      this.player.update(this.paused ? 0 : dt);
      this.world.tick.forEach(f => f(dt));
      this.flashFlicker = Math.max(0, this.flashFlicker - dt); this.scareFlash = Math.max(0, this.scareFlash - dt);
      if (!this.creepy) this.sanity = Math.min(100, this.sanity + dt * 2); else this.sanity = Math.max(0, this.sanity - dt * 1.2);
      const pt = this.patient;
      if (pt) {
        pt.t += dt; const r = pt.rig; const cp = this.camera.position;
        if (r.kind === 'quad') {
          r.body.scale.set(1 + Math.sin(pt.t * 2.4) * 0.012, 1 + Math.sin(pt.t * 2.4) * 0.012, 1);
          const local = r.root.worldToLocal(cp.clone()); const yaw = U.clamp(Math.atan2(local.x, local.z), -0.9, 0.9);
          r.head.rotation.y = U.damp(r.head.rotation.y, pt.cond.creepy ? 0 : yaw, 3, dt); r.head.rotation.x = -0.15;
          if (pt.cond.creepy) r.head.rotation.z = Math.sin(pt.t * 0.5) * 0.4;
          // sit on table
          r.legs.forEach(L => { if (!L.front) { L.hip.rotation.x = 1.1; L.knee.rotation.x = -2.1; } });
          r.body.rotation.x = -0.3; r.body.position.y = r.bodyY * 0.82;
          r.tail.forEach((s, i) => s.rotation.y = Math.sin(pt.t * 1.5 - i * 0.6) * 0.08 * i);
        } else if (r.kind === 'bird') { r.head.rotation.y = Math.sin(pt.t) * 0.6; r.root.position.copy(this.world.table); }
        else if (r.kind === 'fish') { r.root.rotation.y += dt * 0.6; r.tail[0].rotation.y = Math.sin(pt.t * 9) * 0.45; r.root.position.x = this.world.table.x + Math.sin(pt.t * 0.6) * 0.06; }
        else if (r.kind === 'snake') { r.tongue.scale.setScalar(Math.sin(pt.t * 3) > 0.8 ? 0.9 : 0.01); }
        const blink = (pt.t % 4) < 0.12 ? 0.1 : 1; r.eyes.forEach(e => e.scale.y = r.kind === 'quad' ? blink : 1);
      }
      this.hover = this.pick();
      NK.UI.prompt(this.hover ? '[E] ' + this.hover.label(this) : null);
      NK.UI.updateHUD(this);
    },
    render() { if (this.active) this.renderer.render(this.scene, this.camera); },
    pick() { this.raycaster.setFromCamera({ x: 0, y: 0 }, this.camera); this.raycaster.far = 3; const hits = this.raycaster.intersectObjects(this.world.interactables.map(i => i.mesh), false); if (!hits.length) return null; return this.world.interactables.find(i => i.mesh === hits[0].object); },
    interact() { if (this.hover) this.hover.action(this); },
    callPets() { }
  };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function uniq(a) { return Array.from(new Set(a)); }
  NK.Vet = Vet;
})(window.NK);
