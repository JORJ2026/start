/* Hollow Paws — procedural animal models (quadrupeds, birds, fish, snakes, spiders, scorpions, bats)
   All model dimensions are in "body-length units" and the root is scaled by variety.sizeM (metres). */
(function (HP) {
  let Q = null;
  const PI = Math.PI;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------------- geometry helpers ---------------- */
  function capProf(r0, r1, cap) {
    cap = cap || 0.15;
    return (t) => {
      let r = r0 + (r1 - r0) * t, c = 1;
      if (t < cap) c = Math.sqrt(Math.max(0, 1 - Math.pow(1 - t / cap, 2)));
      else if (t > 1 - cap) c = Math.sqrt(Math.max(0, 1 - Math.pow(1 - (1 - t) / cap, 2)));
      return r * c;
    };
  }
  function latheY(len, prof, rings, seg) {
    const pts = [];
    rings = rings || Math.max(8, Math.round(Q.segs * 0.6));
    for (let i = 0; i <= rings; i++) { const t = i / rings; pts.push(new THREE.Vector2(Math.max(prof(t), 0.0001), t * len)); }
    return new THREE.LatheGeometry(pts, seg || Q.segs);
  }
  function latheZ(len, prof, sx, sy, o) {
    o = o || {};
    const g = latheY(len, prof, o.rings, o.seg);
    g.rotateX(PI / 2);
    g.scale(sx, sy, 1);
    if (o.center !== false) g.translate(0, 0, -len / 2);
    g.computeVertexNormals();
    return g;
  }
  function bendY(geo, len, amount) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / len + 0.5; p.setY(i, p.getY(i) + Math.sin(PI * HP.clamp(t, 0, 1)) * amount); }
    p.needsUpdate = true; geo.computeVertexNormals();
  }
  function sphere(r, sx, sy, sz, segs) { const s = segs || Math.max(8, Math.round(Q.segs * 0.6)); const g = new THREE.SphereGeometry(r, s, Math.max(6, Math.round(s * 0.7))); g.scale(sx || 1, sy || 1, sz || 1); return g; }
  function cone(r, h, segs) { return new THREE.ConeGeometry(r, h, segs || Math.max(5, Math.round(Q.segs * 0.4))); }
  function cylBetween(a, b, r0, r1, mat, parent) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const g = new THREE.CylinderGeometry(r1, r0, len, 6, 1);
    const m = new THREE.Mesh(g, mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize());
    m.castShadow = Q.shadows > 0;
    parent.add(m);
    return m;
  }

  /* ---------------- materials ---------------- */
  function furPair(map, o) {
    o = o || {};
    const base = new THREE.MeshStandardMaterial({ map, color: o.color || 0xffffff, roughness: o.rough != null ? o.rough : 0.88, metalness: 0, envMapIntensity: 0.5 });
    if (o.emissiveMap) { base.emissiveMap = o.emissiveMap; base.emissive = new THREE.Color(1, 1, 1); base.emissiveIntensity = 1.3; }
    base.userData.ownTextures = [map, o.emissiveMap];
    if (!o.furLen || !Q.fur) return { base, shell: null };
    const shell = new THREE.MeshStandardMaterial({ map, color: o.color || 0xffffff, roughness: 1, metalness: 0, envMapIntensity: 0.4 });
    if (o.emissiveMap) { shell.emissiveMap = o.emissiveMap; shell.emissive = new THREE.Color(1, 1, 1); shell.emissiveIntensity = 0.9; }
    const u = { furLen: { value: o.furLen }, furDen: { value: (o.density || 1) * Q.furDen }, furGrav: { value: o.grav != null ? o.grav : 0.6 }, furNoise: { value: HP.tex.noise() } };
    shell.userData.fur = u;
    shell.onBeforeCompile = function (sh) {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = 'attribute float shellH;\nuniform float furLen;\nuniform float furGrav;\nvarying float vShellH;\nvarying vec2 vFurUv;\n' +
        sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed += normalize(objectNormal) * shellH * furLen;\n  transformed.y -= furGrav * shellH * shellH * furLen;\n  vShellH = shellH; vFurUv = uv;');
      sh.fragmentShader = 'uniform sampler2D furNoise;\nuniform float furDen;\nvarying float vShellH;\nvarying vec2 vFurUv;\n' +
        sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  float fN = texture2D(furNoise, vFurUv * vec2(furDen * 4.0, furDen * 2.0)).r;\n  if (fN < vShellH) discard;\n  diffuseColor.rgb *= mix(0.42, 1.1, vShellH);');
    };
    shell.customProgramCacheKey = () => 'hp-fur-shell';
    return { base, shell };
  }
  function makeShells(geo, mat) {
    const n = Q.fur, g = geo.clone();
    const arr = new Float32Array(n);
    for (let i = 0; i < n; i++) arr[i] = (i + 1) / n;
    g.setAttribute('shellH', new THREE.InstancedBufferAttribute(arr, 1));
    const im = new THREE.InstancedMesh(g, mat, n);
    const id = new THREE.Matrix4();
    for (let i = 0; i < n; i++) im.setMatrixAt(i, id);
    im.instanceMatrix.needsUpdate = true;
    im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false;
    im.userData.shell = true;
    im.raycast = function () {};
    return im;
  }
  function addPart(parent, geo, pair, o) {
    o = o || {};
    const mat = pair.base || pair;
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = Q.shadows > 0; m.receiveShadow = Q.shadows > 1;
    if (o.pos) m.position.copy(o.pos);
    if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    parent.add(m);
    if (pair.shell && Q.fur > 0 && o.fur !== false) m.add(makeShells(geo, pair.shell));
    return m;
  }
  function std(color, rough, metal, extra) {
    const m = new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(color), roughness: rough == null ? 0.7 : rough, metalness: metal || 0 }, extra || {}));
    return m;
  }

  function MatSet(v, pet) {
    this.v = v; this.seed = HP.hash((pet && pet.id) || v.id); this.c = {};
    this.runes = v.strain && v.strain.runes ? HP.tex.runes(this.seed, v.eye) : null;
  }
  MatSet.prototype.coat = function (zone, furMul) {
    const key = zone + ':' + (furMul || 1);
    if (this.c[key]) return this.c[key];
    const v = this.v, M = v.morph || {};
    const map = HP.tex.coat(v, zone, this.seed + zone.length * 131);
    const hairless = v.hairless || !M.fur;
    const pair = furPair(map, { furLen: hairless ? 0 : (M.fur || 0.02) * (furMul || 1), density: M.furDen || 1, grav: M.furGrav != null ? M.furGrav : 0.6,
      rough: hairless ? 0.55 : 0.9, emissiveMap: this.runes });
    return (this.c[key] = pair);
  };
  MatSet.prototype.solid = function (key, color, rough, metal, extra) {
    if (this.c[key]) return this.c[key];
    return (this.c[key] = std(color, rough, metal, extra));
  };

  /* ---------------- shared bits: eyes, fangs, glow ---------------- */
  function addEye(parent, ms, rig, pos, r, o) {
    o = o || {};
    const v = ms.v;
    let ecol = v.eye || '#ff2a1a';
    if (v.oddEyes && pos.x < 0) ecol = '#3ad8ff';
    const g = new THREE.Group(); g.position.copy(pos); if (o.rotY) g.rotation.y = o.rotY;
    parent.add(g);
    const eyeMat = ms.solid('eye' + ecol, ecol, 0.12, 0, { emissive: new THREE.Color(ecol), emissiveIntensity: 1.8 });
    const eye = new THREE.Mesh(sphere(r, 1, 1, 1, Math.max(10, Q.segs >> 1)), eyeMat); g.add(eye);
    const pupMat = ms.solid('pupil', '#020202', 0.05);
    const slit = o.slit != null ? o.slit : (v.morph && v.morph.slit);
    const pup = new THREE.Mesh(sphere(r, slit ? 0.22 : 0.45, slit ? 0.9 : 0.45, 0.35, 10), pupMat);
    pup.position.z = r * 0.78; g.add(pup);
    let glow = null;
    if (Q.glow) {
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: new THREE.Color(ecol), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 }));
      glow.scale.setScalar(r * (o.glowSize || 7) * (Q.glowK || 1));
      glow.position.z = r * 0.6;
      g.add(glow);
    }
    rig.eyes.push({ g, eye, glow, mat: eyeMat, baseScale: 1 });
    return g;
  }
  function addFang(parent, ms, pos, len, r, up) {
    const g = cone(r, len, 6);
    if (!up) g.rotateX(PI);
    const m = new THREE.Mesh(g, ms.solid('tooth', '#e8e0cc', 0.3));
    m.position.copy(pos); m.position.y += (up ? 1 : -1) * len * 0.5;
    parent.add(m); return m;
  }

  /* ---------------- quadruped ---------------- */
  function buildQuad(v, pet) {
    const M = v.morph, ms = new MatSet(v, pet), st = v.strain || {};
    const root = new THREE.Group();
    const rig = { plan: 'quad', legs: [], tail: [], ears: [], eyes: [], M };
    const fL = M.frontLeg || 1, hL = M.hindLeg || 1;
    const body = new THREE.Group(); root.add(body); rig.body = body;
    const bodyY = M.legLen * (fL + hL) / 2 + M.H * 0.45;
    body.position.y = bodyY; rig.bodyY = bodyY;
    const pitch = Math.atan2((fL - hL) * M.legLen, M.L * 0.68);
    body.rotation.x = -pitch - (M.upright || 0) * 0.35; rig.bodyPitch = body.rotation.x;

    // torso
    const torsoProf = (t) => {
      const s = Math.pow(Math.sin(PI * HP.clamp(t, 0, 1)), 0.5);
      const chest = 0.84 + 0.26 * t;
      const waist = 1 - (M.waist || 0) * Math.exp(-Math.pow((t - 0.38) / 0.16, 2));
      return s * chest * waist;
    };
    const tg = latheZ(M.L, torsoProf, M.W, M.H, { rings: Math.max(14, Q.segs) });
    if (M.arch) bendY(tg, M.L, M.arch * M.H);
    const coatBody = ms.coat('body');
    const torso = addPart(body, tg, coatBody); rig.torso = torso;

    // spines / mane
    if (st.spines || M.mane) {
      const sm = ms.solid('spine', st.spines ? '#1a1214' : HP.shade(v.colors[1] || v.colors[0], 0.5), 0.6);
      const n = st.spines ? 8 : 12;
      for (let i = 0; i < n; i++) {
        const t = 0.25 + (i / (n - 1)) * 0.6;
        const z = (t - 0.5) * M.L;
        const h = st.spines ? M.H * (0.35 + Math.sin(PI * t) * 0.25) : M.H * 0.22;
        const s = new THREE.Mesh(cone(M.H * (st.spines ? 0.06 : 0.05), h, 5), sm);
        s.position.set(0, M.H * torsoProf(t) * 0.95 + h * 0.35 + (M.arch ? Math.sin(PI * t) * M.arch * M.H : 0), z);
        s.rotation.x = -0.45;
        body.add(s);
      }
    }

    // quills (hedgehogs)
    if (M.quills) {
      const qm = ms.solid('quill', HP.shade(v.colors[0], 0.55), 0.7), cream = ms.solid('quilltip', '#e9e0cc', 0.7);
      const n = Math.max(30, Math.round(Q.segs * 4));
      const r = HP.rng(HP.hash(v.id + 'q'));
      for (let i = 0; i < n; i++) {
        const t = 0.12 + r() * 0.72, a = (r() - 0.5) * 2.5;
        const rad = M.H * torsoProf(t);
        const q = new THREE.Mesh(cone(M.H * 0.04, M.H * (0.5 + r() * 0.3), 4), i % 3 ? qm : cream);
        q.position.set(Math.sin(a) * M.W * torsoProf(t) * 0.95, Math.cos(a) * rad * 0.95, (t - 0.5) * M.L);
        q.rotation.set(-0.5 - (1 - t) * 0.3, 0, -Math.sin(a) * 1.1);
        body.add(q);
      }
    }
    // neck + head
    const neck = new THREE.Group();
    neck.position.set(0, M.H * 0.4, M.L * 0.38);
    neck.rotation.x = -M.neckTilt;
    body.add(neck); rig.neck = neck; rig.neckBase = neck.rotation.x;
    const nlen = M.neckLen + M.neckR * 0.8;
    const ng = latheZ(nlen, capProf(1, 0.85, 0.25), M.neckR, M.neckR * 1.08, { center: false });
    ng.translate(0, 0, -M.neckR * 0.5);
    addPart(neck, ng, coatBody);
    const head = new THREE.Group();
    head.position.set(0, 0, M.neckLen);
    head.rotation.x = M.neckTilt * 0.85 - (M.upright || 0) * -0.3;
    neck.add(head); rig.head = head; rig.headBase = head.rotation.x;
    const coatHead = ms.coat('head', 0.7);
    const skullProf = M.eggHead ? capProf(0.9, 0.7, 0.35) : (t) => Math.pow(Math.sin(PI * t), 0.55) * (1.05 - 0.25 * t);
    const skullL = M.eggHead ? M.headL * 1.5 : M.headL;
    addPart(head, latheZ(skullL, skullProf, M.headW, M.headH), coatHead, { pos: v3(0, 0, M.headL * 0.25) });
    if (M.cheeks) { [-1, 1].forEach((s) => addPart(head, sphere(M.headW * 0.42, 1, 0.85, 1), coatHead, { pos: v3(s * M.headW * 0.62, -M.headH * 0.25, M.headL * 0.3) })); }
    // snout
    const snoutLen = M.snoutL + M.headL * 0.28;
    const snoutZ = M.headL * 0.42;
    const sg = latheZ(snoutLen, capProf(1, 0.78, 0.3), M.snoutR * 1.15, M.snoutR, { center: false });
    addPart(head, sg, coatHead, { pos: v3(0, -M.headH * 0.2, snoutZ) });
    const tipZ = snoutZ + snoutLen;
    const noseCol = v.hairless || /white|ivory|skin/.test(v.name) || v.sp === 'possum' || v.sp === 'mouse' || v.sp === 'rat' || v.sp === 'hamster' || v.sp === 'chinchilla' ? '#c98a8a' : '#151012';
    const nose = new THREE.Mesh(sphere(M.snoutR * 0.42, 1.25, 0.85, 0.9), ms.solid('nose' + noseCol, noseCol, 0.25));
    nose.position.set(0, -M.headH * 0.2 + M.snoutR * 0.45, tipZ - M.snoutR * 0.22); head.add(nose);
    // jaw
    const jaw = new THREE.Group(); jaw.position.set(0, -M.headH * 0.2 - M.snoutR * 0.55, snoutZ - M.headL * 0.05); head.add(jaw); rig.jaw = jaw;
    const jg = latheZ(snoutLen * 0.95, capProf(1, 0.75, 0.3), M.snoutR * 0.95, M.snoutR * 0.38, { center: false });
    addPart(jaw, jg, coatHead, { fur: false });
    const mouth = new THREE.Mesh(sphere(M.snoutR * 0.7, 1, 0.3, 2.2), ms.solid('mouth', '#3a0508', 0.4)); mouth.position.set(0, M.snoutR * 0.2, snoutLen * 0.45); jaw.add(mouth);
    // fangs
    const fangs = Math.max(v.fangs || 0, 0.15);
    const fl = M.snoutR * (0.35 + fangs * 1.1), fr = M.snoutR * (0.09 + fangs * 0.05);
    [-1, 1].forEach((s) => {
      addFang(head, ms, v3(s * M.snoutR * 0.62, -M.headH * 0.2 - M.snoutR * 0.62, tipZ - M.snoutR * 0.65), fl, fr, false);
      if (fangs > 0.5) addFang(jaw, ms, v3(s * M.snoutR * 0.5, M.snoutR * 0.25, snoutLen * 0.8), fl * 0.6, fr * 0.8, true);
    });
    // eyes + brows
    const eyeR = M.eyeSize * M.headH * 0.5;
    const eyeZ = M.headL * 0.25 + M.headL * 0.22;
    [-1, 1].forEach((s) => {
      addEye(head, ms, rig, v3(s * M.headW * 0.55, M.headH * 0.28, eyeZ), eyeR, { rotY: s * (v.sp === 'deer' || v.sp === 'possum' ? 0.9 : 0.4) });
      const brow = new THREE.Mesh(sphere(eyeR * 1.3, 1.2, 0.3, 0.6), ms.solid('brow', HP.shade(v.colors[0], 0.5), 0.9));
      brow.position.set(s * M.headW * 0.5, M.headH * 0.28 + eyeR * 1.05, eyeZ + eyeR * 0.1); brow.rotation.z = s * 0.45; head.add(brow);
    });
    if (st.extraEyes) [-1, 1].forEach((s) => addEye(head, ms, rig, v3(s * M.headW * 0.22, M.headH * 0.6, eyeZ - eyeR * 0.5), eyeR * 0.6, { rotY: 0 }));
    // ears
    const earMat = M.earNaked ? { base: ms.solid('earskin', '#c79391', 0.6), shell: null } : ms.coat('ear', 0.6);
    const inner = ms.solid('earin', '#5a2a2e', 0.8);
    [-1, 1].forEach((s) => {
      const eg = new THREE.Group(); head.add(eg);
      const type = M.ear;
      const es = M.earSize, ew = M.earW || es * 0.55;
      if (type === 'floppy' || type === 'long' || type === 'rose') {
        const len = type === 'long' ? es * 1.9 : type === 'rose' ? es * 0.6 : es;
        const g = latheY(len, (t) => Math.pow(Math.sin(PI * (0.08 + t * 0.92)), 0.6) * (0.6 + t * 0.4), 10, Math.max(8, Q.segs >> 1));
        g.rotateX(PI); g.scale(0.28 * ew / 0.08 * 0.08, 1, ew);
        eg.position.set(s * M.headW * 0.72, M.headH * 0.45, M.headL * 0.2);
        eg.rotation.z = s * (type === 'rose' ? -0.9 : 0.22); eg.rotation.x = type === 'rose' ? -0.6 : 0.1;
        addPart(eg, g, earMat);
        rig.ears.push({ g: eg, type: 'floppy', base: eg.rotation.z, s });
      } else if (type === 'round') {
        const g = sphere(es * 0.5, 1, 1, 0.28);
        eg.position.set(s * M.headW * 0.55, M.headH * 0.62, M.headL * 0.12);
        eg.rotation.z = -s * 0.45;
        addPart(eg, g, earMat, { pos: v3(0, es * 0.35, 0) });
        const ig = new THREE.Mesh(sphere(es * 0.36, 1, 1, 0.15), inner); ig.position.set(0, es * 0.35, es * 0.07); eg.add(ig);
        rig.ears.push({ g: eg, type: 'round', base: eg.rotation.z, s });
      } else if (type === 'tall') {
        const g = latheY(es, (t) => Math.pow(Math.sin(PI * t), 0.7) * (0.5 + 0.5 * Math.sin(PI * t)), 10, Math.max(8, Q.segs >> 1));
        g.scale(ew, 1, ew * 0.35);
        eg.position.set(s * M.headW * 0.55, M.headH * 0.5, M.headL * 0.05);
        eg.rotation.z = -s * 1.05;
        addPart(eg, g, earMat);
        rig.ears.push({ g: eg, type: 'tall', base: eg.rotation.z, s });
      } else { // point, fold, curl, tuft
        const g = cone(ew, es, 12); g.scale(1, 1, 0.4); g.translate(0, es / 2, 0);
        eg.position.set(s * M.headW * 0.42, M.headH * 0.5, M.headL * 0.12);
        eg.rotation.z = -s * 0.28;
        if (type === 'fold') eg.rotation.x = 1.5;
        if (type === 'curl') eg.rotation.x = -0.9;
        addPart(eg, g, earMat);
        const ig = cone(ew * 0.65, es * 0.75, 10); ig.scale(1, 1, 0.2); ig.translate(0, es * 0.4, ew * 0.18);
        eg.add(new THREE.Mesh(ig, inner));
        if (type === 'tuft' || v.tufts) { const t = new THREE.Mesh(cone(ew * 0.18, es * 0.6, 5), ms.solid('tuft', '#0c0a0a', 0.9)); t.position.y = es * 1.15; eg.add(t); }
        if (st.scars) eg.rotation.y = s * 0.3;
        rig.ears.push({ g: eg, type: 'point', base: eg.rotation.z, s, bx: eg.rotation.x });
      }
    });
    // whiskers
    if (M.whiskers && Q.segs >= 16) {
      const pts = [];
      [-1, 1].forEach((s) => { for (let i = 0; i < 4; i++) { const o = v3(s * M.snoutR * 0.8, -M.headH * 0.2 + M.snoutR * 0.1, tipZ - M.snoutR * 0.9); pts.push(o.clone(), o.clone().add(v3(s * M.headW * 1.1, (i - 1.5) * M.headH * 0.18, -M.headW * 0.3))); } });
      const wg = new THREE.BufferGeometry().setFromPoints(pts);
      head.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0xdedede, transparent: true, opacity: 0.55 })));
    }
    // antlers
    if (v.antlers) buildAntlers(head, ms, M, v.antlers);
    // legs
    const legCoat = ms.coat('leg', 0.7);
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([s, f], idx) => {
      const front = f > 0;
      const Lg = M.legLen * (front ? fL : hL);
      const hip = new THREE.Group();
      hip.position.set(s * M.W * 0.55, -M.H * 0.42, front ? M.L * 0.31 : -M.L * 0.33);
      hip.rotation.x = -body.rotation.x;
      body.add(hip);
      const rTop = M.legR * (front ? 1.5 : 2.0);
      const ug = latheY(Lg * 0.58, capProf(M.legR * 1.1, rTop, 0.2), 8, Math.max(8, Q.segs >> 1));
      ug.translate(0, -Lg * 0.58 + M.legR * 0.4, 0); ug.scale(0.85, 1, 1.15);
      addPart(hip, ug, legCoat);
      const knee = new THREE.Group(); knee.position.y = -Lg * 0.5; hip.add(knee);
      const lg = latheY(Lg * 0.52, capProf(M.legR * 0.78, M.legR * 1.05, 0.15), 8, Math.max(8, Q.segs >> 1));
      lg.translate(0, -Lg * 0.52 + M.legR * 0.2, 0);
      addPart(knee, lg, legCoat);
      if (M.hooves) {
        const h = new THREE.Mesh(new THREE.CylinderGeometry(M.legR * 0.9, M.legR * 1.15, M.legR * 1.6, 8), ms.solid('hoof', '#1a1412', 0.4));
        h.position.set(0, -Lg * 0.5 + M.legR * 0.8, M.legR * 0.2); knee.add(h);
      } else {
        addPart(knee, sphere(M.legR * 1.25, 1, 0.62, 1.45), legCoat, { pos: v3(0, -Lg * 0.5 + M.legR * 0.7, M.legR * 0.5) });
        if (st.feral || st.id === 'feral' || st.id === 'ghoul') {
          for (let k = -1; k <= 1; k++) { const c = new THREE.Mesh(cone(M.legR * 0.12, M.legR * 0.8, 4), ms.solid('claw', '#0d0b0a', 0.3)); c.rotation.x = PI / 2; c.position.set(k * M.legR * 0.45, -Lg * 0.5 + M.legR * 0.4, M.legR * 1.9); knee.add(c); }
        }
      }
      rig.legs.push({ hip, knee, front, s, len: Lg, phase: idx === 0 || idx === 3 ? 0 : 0.5, hipBase: hip.rotation.x });
    });
    // tail
    buildTail(body, ms, M, v, rig);
    // accessories
    rig.attach = { neck, head, neckR: M.neckR, headH: M.headH, headL: M.headL, neckLen: M.neckLen };
    if (M.hands) decoratePrimate(v, ms, rig, M, head, snoutZ, snoutLen, eyeZ, eyeR);
    const height = (bodyY + M.H + M.neckLen * Math.sin(M.neckTilt) + M.headH);
    return { root, rig, height, length: M.L };
  }


  function decoratePrimate(v, ms, rig, M, head, snoutZ, snoutLen, eyeZ, eyeR) {
    const skin = v.colors[2] || '#6b5a55';
    const skinM = ms.solid('pskin' + skin, skin, 0.55);
    const dark = ms.solid('pdark', HP.shade(skin, 0.45), 0.6);
    // bare face disc
    const face = new THREE.Mesh(sphere(M.headW * 0.78, 1, 1.05, 0.45), skinM);
    face.position.set(0, -M.headH * 0.04, M.headL * 0.52); head.add(face);
    // brow ridge
    if (M.brow) {
      const br = new THREE.Mesh(sphere(M.headW * 0.62, 1.15, 0.28, 0.5), dark);
      br.position.set(0, M.headH * 0.4, eyeZ + eyeR * 0.1); head.add(br);
    }
    // nostrils / flat nose
    [-1, 1].forEach((s) => { const n = new THREE.Mesh(sphere(M.snoutR * 0.16, 1, 1.4, 0.6), dark); n.position.set(s * M.snoutR * 0.3, -M.headH * 0.1, snoutZ + snoutLen * 0.9); head.add(n); });
    // sagittal crest / mohawk
    if (M.crest) {
      const cm = ms.solid('crest', HP.shade(v.colors[0], 0.7), 0.9);
      const c = new THREE.Mesh(cone(M.headW * 0.4, M.headH * (0.55 + M.crest * 0.4), 6), cm); c.scale.set(0.5, 1, 1.8); c.position.set(0, M.headH * 0.85, M.headL * 0.05); c.rotation.x = -0.25; head.add(c);
    }
    // orangutan cheek flanges
    if (M.flanges) [-1, 1].forEach((s) => { const f = new THREE.Mesh(sphere(M.headW * 0.5, 0.5, 1, 0.8), skinM); f.position.set(s * M.headW * 0.95, -M.headH * 0.1, M.headL * 0.35); head.add(f); });
    // mandrill muzzle ridges
    if (M.muzzleCol) {
      const bl = ms.solid('mblue', '#2a5fd0', 0.4);
      [-1, 1].forEach((s) => { const r = new THREE.Mesh(sphere(M.snoutR * 0.45, 0.5, 0.45, 2.6), bl); r.position.set(s * M.snoutR * 1.05, -M.headH * 0.12, snoutZ + snoutLen * 0.4); head.add(r); });
      const nz = new THREE.Mesh(sphere(M.snoutR * 0.35, 1, 0.5, 2.4), ms.solid('mred', '#d8222c', 0.4)); nz.position.set(0, -M.headH * 0.02, snoutZ + snoutLen * 0.45); head.add(nz);
    }
    // proboscis nose
    if (M.nose) { const n = new THREE.Mesh(cone(M.snoutR * 0.8, M.snoutR * 2.2, 8), skinM); n.rotation.x = PI / 2 + 0.3; n.position.set(0, -M.headH * 0.05, snoutZ + snoutLen); head.add(n); }
    // hands & feet with fingers
    rig.legs.forEach((L) => {
      const r = M.legR;
      for (let k = -2; k <= 2; k++) {
        const fg = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.2, r * (k === 0 ? 2.6 : 2.1), 5), dark);
        fg.rotation.x = PI / 2 - 0.15; fg.position.set(k * r * 0.4, -L.len * 0.5 + r * 0.55, r * 1.9 + (k === 0 ? r * 0.2 : 0));
        L.knee.add(fg);
      }
      const th = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.2, r * 1.6, 5), dark);
      th.rotation.set(PI / 2 - 0.2, 0, -L.s * 0.8); th.position.set(L.s * r * 0.9, -L.len * 0.5 + r * 0.6, r * 1.2); L.knee.add(th);
    });
    rig.primate = true;
  }

  function buildTail(body, ms, M, v, rig) {
    if (M.tail === 'none' || !M.tailLen) return;
    const type = M.tail;
    const N = type === 'short' ? 2 : Q.segs >= 24 ? 10 : 6;
    const segLen = M.tailLen / N;
    const base = new THREE.Group();
    base.position.set(0, M.H * 0.3, -M.L * 0.46);
    body.add(base);
    const bushy = type === 'bushy' || type === 'squirrel';
    const furMul = (M.tailFur || 1) * (type === 'squirrel' ? 4.5 : bushy ? 3.2 : 1);
    let mat;
    if (type === 'naked') mat = { base: ms.solid('tailskin', v.hairless ? v.colors[0] : '#b89a96', 0.55), shell: null };
    else mat = ms.coat('tail', furMul);
    let ringMat = null, tipMat = null;
    if (M.ringed) ringMat = ms.solid('ring', '#151214', 0.9);
    if (v.tailTip) { const map = null; tipMat = { base: ms.solid('tailtip', v.tailTip, 0.9), shell: null }; }
    const curve = { long: 0.1, bushy: 0.05, squirrel: -0.35, naked: 0.06, curl: -0.55, short: 0 }[type] || 0.05;
    base.rotation.x = { long: 0.35, bushy: 0.25, squirrel: 1.15, naked: 0.05, curl: 1.1, short: 0.9 }[type] || 0.2;
    rig.tailBaseRot = base.rotation.x;
    rig.tailType = type;
    let parent = base;
    for (let i = 0; i < N; i++) {
      const j = new THREE.Group();
      if (i > 0) j.position.z = -segLen;
      j.rotation.x = -curve;
      parent.add(j);
      const t0 = i / N, t1 = (i + 1) / N;
      const rad = (t) => M.tailR * (bushy ? (0.75 + 0.5 * Math.sin(PI * Math.min(1, t * 1.1))) : (1.1 - t * 0.6));
      const r0 = rad(t0), r1 = rad(t1);
      const g = latheZ(segLen * 1.35, capProf(1, r1 / r0, 0.25), r0, r0, { center: false, rings: 6, seg: Math.max(8, Q.segs >> 1) });
      g.rotateY(PI); g.translate(0, 0, segLen * 0.17);
      let m = mat;
      if (ringMat && i % 2 === 1) m = { base: ringMat, shell: mat.shell };
      if (tipMat && i >= N - 2) m = tipMat;
      addPart(j, g, m);
      rig.tail.push({ g: j, base: j.rotation.x, i, n: N });
      parent = j;
    }
    rig.tailBase = base;
    if (v.rattle) { /* handled by snake */ }
  }

  function buildAntlers(head, ms, M, size) {
    const mat = ms.solid('antler', '#3a3026', 0.75);
    const g = new THREE.Group(); g.position.set(0, M.headH * 0.55, M.headL * 0.15); head.add(g);
    const sc = M.headL * 0.9 * size;
    [-1, 1].forEach((s) => {
      let a = v3(s * M.headW * 0.35, 0, 0);
      const dirs = [v3(s * 0.5, 1, -0.3), v3(s * 0.4, 0.8, 0.25), v3(s * 0.2, 0.9, 0.35), v3(s * 0.05, 0.8, 0.3)];
      let r = 0.035 * sc;
      dirs.forEach((d, i) => {
        const b = a.clone().add(d.clone().normalize().multiplyScalar(sc * (0.55 - i * 0.07)));
        cylBetween(a, b, r, r * 0.8, mat, g);
        if (i > 0 && size > 0.6) { const tip = b.clone().add(v3(s * 0.05, 0.9, 0.25).normalize().multiplyScalar(sc * 0.32)); cylBetween(b, tip, r * 0.7, r * 0.15, mat, g); }
        a = b; r *= 0.8;
      });
      const tip = a.clone().add(v3(0, sc * 0.2, sc * 0.05)); cylBetween(a, tip, r, r * 0.15, mat, g);
    });
  }

  /* ---------------- bird ---------------- */
  function buildBird(v, pet) {
    const ms = new MatSet(v, pet), sub = v.sub || 'corvid';
    const root = new THREE.Group();
    const rig = { plan: 'bird', eyes: [], wings: [], legs: [], sub };
    const P = {
      corvid: { L: 0.55, W: 0.17, H: 0.19, hr: 0.11, beak: 0.16, beakR: 0.035, leg: 0.24, tilt: 0.45, wing: 0.62, tail: 0.32 },
      vulture: { L: 0.6, W: 0.22, H: 0.22, hr: 0.09, beak: 0.1, beakR: 0.035, leg: 0.22, tilt: 0.55, wing: 0.75, tail: 0.25 },
      shoebill: { L: 0.55, W: 0.2, H: 0.22, hr: 0.14, beak: 0.32, beakR: 0.08, leg: 0.55, tilt: 1.0, wing: 0.6, tail: 0.2 },
      owl: { L: 0.45, W: 0.24, H: 0.26, hr: 0.16, beak: 0.05, beakR: 0.025, leg: 0.16, tilt: 1.1, wing: 0.55, tail: 0.18 },
      parrot: { L: 0.5, W: 0.18, H: 0.2, hr: 0.13, beak: 0.1, beakR: 0.05, leg: 0.16, tilt: 0.9, wing: 0.5, tail: 0.38 },
      nightjar: { L: 0.55, W: 0.17, H: 0.14, hr: 0.12, beak: 0.03, beakR: 0.03, leg: 0.1, tilt: 0.2, wing: 0.65, tail: 0.35 }
    }[sub];
    rig.P = P;
    const body = new THREE.Group(); body.position.y = P.leg + P.H * 0.7; body.rotation.x = -P.tilt; root.add(body); rig.body = body; rig.bodyY = body.position.y; rig.bodyPitch = body.rotation.x;
    const coat = ms.coat('body', 0.5);
    addPart(body, latheZ(P.L, (t) => Math.pow(Math.sin(PI * t), 0.6) * (0.7 + 0.4 * Math.sin(PI * (t * 0.8 + 0.1))), P.W, P.H), coat);
    // head
    const head = new THREE.Group(); head.position.set(0, P.H * 0.45, P.L * 0.42); head.rotation.x = P.tilt; body.add(head); rig.head = head; rig.headBase = 0;
    const headCoat = sub === 'vulture' ? { base: ms.solid('baldhead', '#9e3a32', 0.6), shell: null } : ms.coat('head', 0.5);
    const hr = P.hr;
    addPart(head, latheZ(hr * 2.1, (t) => Math.pow(Math.sin(PI * t), 0.55), hr, hr * 1.02), headCoat, { pos: v3(0, hr * 0.5, hr * 0.15) });
    if (sub === 'vulture') { const ruff = new THREE.Mesh(new THREE.TorusGeometry(hr * 1.05, hr * 0.45, 8, 16), coat.base); ruff.position.set(0, P.H * 0.35, P.L * 0.35); body.add(ruff); }
    if (sub === 'owl') { const disc = new THREE.Mesh(sphere(hr * 1.05, 1, 1, 0.35), ms.solid('disc', HP.mixHex(v.colors[1] || v.colors[0], '#ffffff', 0.25), 0.9)); disc.position.set(0, hr * 0.5, hr * 1.05); head.add(disc); }
    if (sub === 'parrot') { const crestMat = ms.solid('crest', HP.shade(v.colors[0], 0.8), 0.9); for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(cone(hr * 0.12, hr * (1.1 + i * 0.12), 5), crestMat); c.position.set(0, hr * 1.4, hr * (0.4 - i * 0.18)); c.rotation.x = -0.6 - i * 0.18; head.add(c); } if (v.colors[1] === HP.PALETTE.redcrest) [-1, 1].forEach((s) => { const p = new THREE.Mesh(sphere(hr * 0.35, 0.5, 1, 1), ms.solid('cheek', '#c4261c', 0.5)); p.position.set(s * hr * 0.85, hr * 0.3, hr * 0.7); head.add(p); }); }
    if (v.tufts) [-1, 1].forEach((s) => { const t = new THREE.Mesh(cone(hr * 0.22, hr * 0.8, 5), coat.base); t.position.set(s * hr * 0.6, hr * 1.5, hr * 0.3); t.rotation.z = -s * 0.35; head.add(t); });
    // beak
    const beakCol = sub === 'shoebill' ? '#b8ae92' : sub === 'parrot' ? '#1a1a1a' : sub === 'vulture' ? '#e9e0c8' : '#141414';
    const bm = ms.solid('beak' + beakCol, beakCol, 0.35);
    const bg = cone(P.beakR, P.beak, 10); bg.rotateX(PI / 2);
    if (sub === 'shoebill') bg.scale(1.5, 1.2, 1);
    const beak = new THREE.Mesh(bg, bm); beak.position.set(0, hr * 0.35, hr * 1.1 + P.beak * 0.5); head.add(beak);
    if (sub !== 'corvid' && sub !== 'nightjar') { const hook = new THREE.Mesh(cone(P.beakR * 0.4, P.beakR * 1.8, 6), bm); hook.rotation.x = PI; hook.position.set(0, hr * 0.35 - P.beakR * 0.6, hr * 1.1 + P.beak * 0.95); head.add(hook); }
    const jaw = new THREE.Group(); jaw.position.set(0, hr * 0.28, hr * 1.1); head.add(jaw); rig.jaw = jaw;
    const lg = cone(P.beakR * 0.8, P.beak * 0.9, 8); lg.rotateX(PI / 2); lg.scale(1, 0.5, 1);
    const lower = new THREE.Mesh(lg, bm); lower.position.z = P.beak * 0.45; jaw.add(lower);
    // eyes
    const eyeR = hr * (sub === 'owl' ? 0.32 : 0.2);
    [-1, 1].forEach((s) => addEye(head, ms, rig, sub === 'owl' ? v3(s * hr * 0.42, hr * 0.62, hr * 1.12) : v3(s * hr * 0.78, hr * 0.62, hr * 0.62), eyeR, { rotY: sub === 'owl' ? 0 : s * 1.0, slit: 0, glowSize: 6 }));
    if (v.strain && v.strain.extraEyes) [-1, 1].forEach((s) => addEye(head, ms, rig, v3(s * hr * 0.35, hr * 1.1, hr * 0.8), eyeR * 0.6, { slit: 0 }));
    // wings
    const wingMat = ms.coat('wing', 0.4);
    const featherMat = ms.solid('feather', HP.shade(v.colors[0], 0.85), 0.75, 0, { side: THREE.DoubleSide });
    [-1, 1].forEach((s) => {
      const w = new THREE.Group(); w.position.set(s * P.W * 0.8, P.H * 0.35, P.L * 0.18); body.add(w);
      const inner = new THREE.Group(); w.add(inner); inner.scale.x = s;
      const arm = latheZ(P.wing * 0.55, (t) => Math.pow(Math.sin(PI * t), 0.5), 0.05, 0.022, { center: false });
      arm.rotateY(PI / 2); arm.scale(1, 1, 1);
      const armM = addPart(inner, arm, wingMat); armM.scale.z = 3.0; armM.position.z = -0.06;
      for (let i = 0; i < 7; i++) {
        const fl = P.wing * (0.42 + (i < 4 ? 0.06 * (4 - i) : 0)) * 0.9;
        const fg = latheY(fl, (t) => Math.pow(Math.sin(PI * t), 0.5) * (1 - t * 0.4), 6, 6);
        fg.scale(0.006, 1, 0.06); fg.rotateZ(-PI / 2);
        const f = new THREE.Mesh(fg, featherMat);
        f.position.set(P.wing * (0.18 + i * 0.06), 0, -0.04 - i * 0.012);
        f.rotation.y = 0.15 + i * 0.12;
        f.castShadow = Q.shadows > 0;
        inner.add(f);
      }
      rig.wings.push({ g: w, inner, s });
    });
    // tail
    const tail = new THREE.Group(); tail.position.set(0, P.H * 0.1, -P.L * 0.45); body.add(tail); rig.tailG = tail;
    for (let i = -2; i <= 2; i++) {
      const fg = latheY(P.tail, (t) => Math.pow(Math.sin(PI * t), 0.45), 6, 6); fg.scale(0.05, 1, 0.012 / 0.05 * 0.05); fg.rotateX(-PI / 2 - 0.15);
      const f = new THREE.Mesh(fg, featherMat); f.rotation.y = i * 0.14; f.position.x = i * 0.012; tail.add(f);
    }
    // legs
    const legMat = ms.solid('birdleg', sub === 'shoebill' ? '#4a4a48' : '#202020', 0.6);
    [-1, 1].forEach((s) => {
      const lg2 = new THREE.Group(); lg2.position.set(s * P.W * 0.35, P.leg, 0.02); root.add(lg2);
      cylBetween(v3(0, 0, 0), v3(0, -P.leg, 0.02), 0.012, 0.01, legMat, lg2);
      [-0.5, 0, 0.5].forEach((a) => cylBetween(v3(0, -P.leg, 0.02), v3(Math.sin(a) * 0.08, -P.leg, 0.02 + Math.cos(a) * 0.08), 0.007, 0.004, legMat, lg2));
      cylBetween(v3(0, -P.leg, 0.02), v3(0, -P.leg, -0.05), 0.006, 0.003, legMat, lg2);
      rig.legs.push({ g: lg2, s });
    });
    const height = P.leg + P.H * 1.5 + hr * 2;
    return { root, rig, height, length: P.L };
  }

  /* ---------------- fish ---------------- */
  function swimShader(mat, u) {
    mat.onBeforeCompile = function (sh) {
      sh.uniforms.uSwimT = u.t; sh.uniforms.uSwimA = u.a;
      sh.vertexShader = 'uniform float uSwimT;\nuniform float uSwimA;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n  float sw = clamp(0.35 - transformed.z, 0.0, 1.5);\n  transformed.x += sin(transformed.z * 7.0 - uSwimT) * uSwimA * sw * sw;');
    };
    mat.customProgramCacheKey = () => 'hp-swim';
  }
  function buildFish(v, pet) {
    const ms = new MatSet(v, pet), sub = v.sub || 'piranha';
    const root = new THREE.Group();
    const rig = { plan: 'fish', eyes: [], sub, fins: [] };
    const P = {
      piranha: { W: 0.13, H: 0.3, head: 0.3, mouth: 0.12 }, angler: { W: 0.3, H: 0.32, head: 0.55, mouth: 0.3 }, viper: { W: 0.08, H: 0.12, head: 0.2, mouth: 0.12 },
      lion: { W: 0.13, H: 0.22, head: 0.3, mouth: 0.08 }, fangtooth: { W: 0.15, H: 0.27, head: 0.45, mouth: 0.18 }, payara: { W: 0.1, H: 0.17, head: 0.3, mouth: 0.12 },
      snakehead: { W: 0.12, H: 0.13, head: 0.3, mouth: 0.1 }, stone: { W: 0.22, H: 0.2, head: 0.45, mouth: 0.18 }, tiger: { W: 0.11, H: 0.2, head: 0.3, mouth: 0.12 }
    }[sub] || { W: 0.12, H: 0.25, head: 0.3, mouth: 0.1 };
    const u = { t: { value: 0 }, a: { value: 0.06 } }; rig.swim = u;
    const sc = HP.tex.scales(v, { len: 256, bumpRepU: 3, bumpRepV: 4 });
    const mat = new THREE.MeshStandardMaterial({ map: sc.map, bumpMap: sc.bump, bumpScale: 0.004, roughness: 0.32, metalness: 0.3 });
    mat.userData.ownTextures = [sc.map, sc.bump];
    swimShader(mat, u);
    const prof = (t) => Math.pow(Math.sin(PI * (0.04 + 0.96 * t)), 0.6) * (0.22 + 0.78 * (1 - Math.pow(1 - Math.min(1, t * 1.6), 2)));
    const bodyG = latheZ(1, prof, P.W, P.H, { rings: Math.max(16, Q.segs) });
    if (sub === 'stone') bendY(bodyG, 1, -0.04);
    const body = new THREE.Mesh(bodyG, mat); body.castShadow = Q.shadows > 0; root.add(body); rig.body = body;
    if (sub === 'stone') { const wm = ms.solid('wart', HP.shade(v.colors[0], 0.8), 0.9); for (let i = 0; i < 18; i++) { const w = new THREE.Mesh(sphere(0.02 + Math.random() * 0.02), wm); const a = Math.random() * PI; w.position.set(Math.cos(a) * P.W * 0.9, Math.sin(a) * P.H * 0.7, (Math.random() - 0.4) * 0.6); root.add(w); } }
    // fins
    const finMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(v.colors[1] || v.colors[0]), side: THREE.DoubleSide, transparent: true, opacity: 0.78, roughness: 0.5, depthWrite: false });
    const shapeFin = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); const g = new THREE.ShapeGeometry(s); g.rotateY(PI / 2); return g; };
    const tail = new THREE.Group(); tail.position.z = -0.5; root.add(tail); rig.tail = tail;
    tail.add(new THREE.Mesh(shapeFin([[0, 0], [0.22, P.H * 0.9], [0.16, 0], [0.22, -P.H * 0.9]]), finMat));
    const dorsal = new THREE.Mesh(shapeFin(sub === 'lion' ? [[-0.25, 0], [-0.2, P.H * 1.6], [0.1, P.H * 1.4], [0.3, 0]] : [[-0.2, 0], [-0.05, P.H * 0.75], [0.25, 0]]), finMat);
    dorsal.position.set(0, P.H * 0.85, -0.05); root.add(dorsal);
    const anal = new THREE.Mesh(shapeFin([[-0.15, 0], [0.05, -P.H * 0.6], [0.2, 0]]), finMat); anal.position.set(0, -P.H * 0.85, -0.15); root.add(anal);
    [-1, 1].forEach((s) => { const g = shapeFin(sub === 'lion' ? [[0, 0], [0.35, 0.25], [0.45, -0.1], [0.1, -0.2]] : [[0, 0], [0.18, 0.06], [0.16, -0.06]]); const f = new THREE.Mesh(g, finMat); f.position.set(s * P.W * 0.9, -P.H * 0.3, 0.18); f.rotation.y = s * 0.9 - PI / 2 + PI / 2; f.rotation.z = s * 0.4; root.add(f); rig.fins.push({ m: f, s }); });
    if (sub === 'lion') { const spM = ms.solid('lionspine', '#e8dccb', 0.5); for (let i = 0; i < 12; i++) { const sp = new THREE.Mesh(cone(0.006, 0.4, 4), spM); sp.position.set(0, P.H * 0.8, 0.25 - i * 0.05); sp.rotation.x = -0.35 - i * 0.03; root.add(sp); } }
    // eyes
    const eyeR = P.H * 0.17 * (sub === 'viper' || sub === 'fangtooth' ? 1.3 : 1);
    [-1, 1].forEach((s) => addEye(root, ms, rig, v3(s * P.W * 0.65, P.H * 0.3, 0.32), eyeR, { rotY: s * 1.4, slit: 0, glowSize: 6 }));
    // teeth / mouth
    const tooth = ms.solid('fishtooth', '#ece6d6', 0.25);
    const mz = 0.49;
    const teeth = sub === 'piranha' ? 10 : sub === 'angler' ? 16 : sub === 'tiger' ? 10 : 6;
    for (let i = 0; i < teeth; i++) {
      const a = (i / (teeth - 1) - 0.5) * 2.4;
      const big = sub === 'angler' || sub === 'fangtooth' || sub === 'viper' || sub === 'payara';
      const tl = big ? P.mouth * (sub === 'viper' ? 1.2 : 0.7) * (0.6 + Math.random() * 0.6) : P.mouth * 0.25;
      const up = i % 2 === 0;
      const t = new THREE.Mesh(cone(tl * 0.12, tl, 4), tooth);
      t.position.set(Math.sin(a) * P.W * 0.55, (up ? -0.02 : -0.06) * P.H * 3, mz - Math.abs(a) * 0.03);
      t.rotation.x = up ? PI : 0;
      if (sub === 'viper') { t.rotation.x = up ? PI + 0.4 : -0.6; }
      root.add(t);
    }
    if (sub === 'payara') [-1, 1].forEach((s) => { const f = new THREE.Mesh(cone(0.012, 0.16, 5), tooth); f.position.set(s * P.W * 0.4, P.H * 0.1, 0.42); root.add(f); });
    if (sub === 'angler') {
      const lureMat = ms.solid('lure', '#a8fff0', 0.3, 0, { emissive: new THREE.Color('#7affe8'), emissiveIntensity: 3 });
      const stalk = ms.solid('stalk', HP.shade(v.colors[0], 0.8), 0.7);
      const p0 = v3(0, P.H * 0.9, 0.25), p1 = v3(0, P.H * 1.6, 0.45), p2 = v3(0, P.H * 1.4, 0.65);
      cylBetween(p0, p1, 0.008, 0.006, stalk, root); cylBetween(p1, p2, 0.006, 0.004, stalk, root);
      const bulb = new THREE.Mesh(sphere(0.035), lureMat); bulb.position.copy(p2); root.add(bulb); rig.lure = bulb;
      if (Q.glow) { const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0x7affe8, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); gl.scale.setScalar(0.3); gl.position.copy(p2); root.add(gl); rig.lureGlow = gl; }
    }
    return { root, rig, height: P.H * 2, length: 1 };
  }

  /* ---------------- snake (vertex-shader slither + coil) ---------------- */
  const SN = HP.snakeMath = {
    // centreline position + heading for distance s from head, in local space; params: L, amp, k, phase, coil, b, lift
    at(s, p, out) {
      const env = HP.clamp(s / (p.L * 0.15), 0, 1);
      const ph = p.k * (s - p.phase);
      const wx = Math.sin(ph) * p.amp * env, wz = p.L * 0.5 - s;
      const wdx = -p.amp * env * p.k * Math.cos(ph);
      // coil
      const u = Math.max(0.0001, p.L - s);
      const th = Math.sqrt(2 * u / p.b), r = p.b * th;
      const cx = r * Math.cos(th), cz = r * Math.sin(th);
      const tx = p.b * Math.cos(th) - r * Math.sin(th), tz = p.b * Math.sin(th) + r * Math.cos(th);
      const x = wx + (cx - wx) * p.coil, z = wz + (cz - wz) * p.coil;
      const hx = wdx + (tx / Math.hypot(tx, tz) - wdx) * p.coil, hz = 1 + (tz / Math.hypot(tx, tz) - 1) * p.coil;
      const y = HP.clamp(1 - s / (p.L * 0.12), 0, 1) * p.lift * p.coil;
      out.x = x; out.y = y; out.z = z; out.a = Math.atan2(hx, hz);
      return out;
    }
  };
  const SNAKE_GLSL = `
uniform float sL; uniform float sAmp; uniform float sK; uniform float sPhase; uniform float sCoil; uniform float sB; uniform float sLift;
vec4 snakeAt(float s){
  float env = clamp(s / (sL * 0.15), 0.0, 1.0);
  float ph = sK * (s - sPhase);
  float wx = sin(ph) * sAmp * env; float wz = sL * 0.5 - s;
  float wdx = -sAmp * env * sK * cos(ph);
  float u = max(0.0001, sL - s);
  float th = sqrt(2.0 * u / sB); float r = sB * th;
  float cx = r * cos(th); float cz = r * sin(th);
  vec2 t = normalize(vec2(sB * cos(th) - r * sin(th), sB * sin(th) + r * cos(th)));
  float x = mix(wx, cx, sCoil); float z = mix(wz, cz, sCoil);
  float hx = mix(wdx, t.x, sCoil); float hz = mix(1.0, t.y, sCoil);
  float y = clamp(1.0 - s / (sL * 0.12), 0.0, 1.0) * sLift * sCoil;
  return vec4(x, y, z, atan(hx, hz));
}
vec3 rotY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
`;
  function snakeMaterialHook(mat, u, depth) {
    mat.onBeforeCompile = function (sh) {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = SNAKE_GLSL + sh.vertexShader;
      if (!depth) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n  { float sN = sL * 0.5 - position.z; vec4 cN = snakeAt(sN); objectNormal = rotY(objectNormal, cN.w); }');
      sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  { float sS = sL * 0.5 - position.z; vec4 cS = snakeAt(sS); transformed = vec3(cS.x, cS.y, cS.z) + rotY(vec3(position.x, position.y, 0.0), cS.w); }');
    };
    mat.customProgramCacheKey = () => (depth ? 'hp-snake-d' : 'hp-snake');
  }
  function buildSnake(v, pet) {
    const ms = new MatSet(v, pet), sub = v.sub || 'colubrid';
    const root = new THREE.Group();
    const rig = { plan: 'snake', eyes: [], sub };
    const L = 1, R = 0.022 * (v.thick || 1);
    const p = { L, amp: 0.06, k: 2 * PI / 0.33, phase: 0, coil: 0, b: (R * 2.4) / (2 * PI), lift: R * 5 };
    rig.p = p;
    const u = { sL: { value: L }, sAmp: { value: p.amp }, sK: { value: p.k }, sPhase: { value: 0 }, sCoil: { value: 0 }, sB: { value: p.b }, sLift: { value: p.lift } };
    rig.u = u;
    const sc = HP.tex.scales(v, { len: 1024, bumpRepU: 3, bumpRepV: 28 });
    const mat = new THREE.MeshStandardMaterial({ map: sc.map, bumpMap: sc.bump, bumpScale: 0.003, roughness: 0.38, metalness: 0.08 });
    mat.userData.ownTextures = [sc.map, sc.bump];
    snakeMaterialHook(mat, u, false);
    const prof = (t) => { const tail = Math.pow(Math.min(1, t / 0.55), 0.7); const neck = 1 - 0.25 * Math.exp(-Math.pow((t - 0.94) / 0.03, 2)); return Math.max(0.03, tail) * neck * (t > 0.985 ? Math.sqrt((1 - t) / 0.015) : 1); };
    const g = latheZ(L, prof, R, R * 0.88, { rings: Math.max(60, Q.segs * 4), seg: Math.max(8, Q.segs >> 1) });
    const body = new THREE.Mesh(g, mat); body.frustumCulled = false; body.castShadow = Q.shadows > 0; body.receiveShadow = Q.shadows > 1;
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); snakeMaterialHook(dm, u, true); body.customDepthMaterial = dm;
    root.add(body); rig.body = body;
    // head
    const head = new THREE.Group(); root.add(head); rig.head = head;
    const hcol = v.colors[0];
    const hm = new THREE.MeshStandardMaterial({ map: sc.map, roughness: 0.38, metalness: 0.08 });
    const hw = R * (sub === 'viper' ? 1.9 : sub === 'python' ? 1.5 : 1.35);
    const hg = latheZ(R * 4.2, (t) => Math.pow(Math.sin(PI * (0.15 + t * 0.85)), 0.6) * (1.1 - 0.35 * t), hw, R * 0.85);
    const hmesh = new THREE.Mesh(hg, hm); hmesh.position.z = R * 1.4; hmesh.castShadow = Q.shadows > 0; head.add(hmesh);
    if (sub === 'cobra') { const hood = new THREE.Mesh(sphere(R * 3.2, 1, 1.4, 0.18), hm); hood.position.set(0, R * 0.3, -R * 2.4); hood.rotation.x = -0.25; head.add(hood); rig.hood = hood; }
    [-1, 1].forEach((s) => addEye(head, ms, rig, v3(s * hw * 0.62, R * 0.45, R * 2.4), R * 0.42, { rotY: s * 0.8, slit: 1, glowSize: 7 }));
    if (/Eyelash/.test(v.name)) [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(cone(R * 0.12, R * 0.9, 4), hm); c.position.set(s * hw * 0.6, R * 0.95, R * (2.1 + i * 0.25)); c.rotation.z = -s * 0.5; head.add(c); } });
    const fangM = ms.solid('sfang', '#efe8d6', 0.2);
    const fangs = [];
    [-1, 1].forEach((s) => { const f = new THREE.Mesh(cone(R * 0.1, R * (v.venom ? 1.4 : 0.6), 5), fangM); f.rotation.x = PI - 0.3; f.position.set(s * hw * 0.35, -R * 0.55, R * 3.0); head.add(f); fangs.push(f); });
    rig.fangs = fangs;
    const tongue = new THREE.Group(); tongue.position.set(0, -R * 0.2, R * 3.5); head.add(tongue); rig.tongue = tongue;
    const tm = ms.solid('tongue', '#1a0204', 0.4);
    [-1, 1].forEach((s) => cylBetween(v3(0, 0, 0), v3(s * R * 0.35, 0, R * 1.6), R * 0.07, R * 0.04, tm, tongue));
    tongue.scale.setScalar(0.01);
    if (v.rattle) { const rm = ms.solid('rattle', '#c9b48a', 0.6); const rg = new THREE.Group(); root.add(rg); rig.rattle = rg; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(sphere(R * 0.7 * (1 - i * 0.1), 1, 0.8, 0.6), rm); s.position.z = -i * R * 0.7; rg.add(s); } }
    return { root, rig, height: R * 6, length: L };
  }

  /* ---------------- arachnids ---------------- */
  function legChain(parent, ms, mat, side, yaw, lens, radii, rig, o) {
    o = o || {};
    const hip = new THREE.Group(); hip.rotation.y = yaw; parent.add(hip);
    const angles = o.angles || [0.75, -1.35, -0.55];
    let par = hip; const joints = [];
    lens.forEach((len, i) => {
      const j = new THREE.Group(); j.rotation.z = angles[i] || 0;
      if (i > 0) j.position.x = lens[i - 1];
      par.add(j);
      const g = latheZ(len * 1.1, capProf(1, radii[i + 1] / radii[i], 0.2), radii[i], radii[i], { center: false, rings: 6, seg: Math.max(6, Q.segs >> 2) });
      g.rotateY(PI / 2);
      const segMat = o.mats ? o.mats[i] || mat : mat;
      addPart(j, g, segMat);
      joints.push(j);
      par = j;
    });
    return { hip, joints, base: joints.map((j) => j.rotation.z), yaw, side };
  }
  function buildSpider(v, pet) {
    const ms = new MatSet(v, pet);
    const root = new THREE.Group();
    const rig = { plan: 'spider', eyes: [], legs: [] };
    const cols = v.colors;
    const hairy = { furLen: 0.035 };
    const legColor = v.pattern === 'gbb' ? HP.PALETTE.blue : cols[0];
    const mkCoat = (col, key, fur) => {
      const vv = Object.assign({}, v, { colors: [col, HP.shade(col, 0.6)], pattern: 'solid', morph: { fur: fur, furDen: 1.4, furGrav: 0.2 } });
      const map = HP.tex.coat(vv, 'body', ms.seed + key.length);
      return furPair(map, { furLen: fur, density: 1.6, grav: 0.2, rough: 0.85 });
    };
    const carMat = mkCoat(v.pattern === 'gbb' ? (cols[2] || cols[0]) : cols[0], 'car', 0.02);
    const abMat = mkCoat(v.pattern === 'gbb' ? cols[1] : cols[0], 'abd', 0.045);
    const legMat = mkCoat(legColor, 'leg', 0.03);
    const kneeMat = v.pattern === 'knees' ? mkCoat(cols[1], 'knee', 0.03) : legMat;
    const toeMat = v.pattern === 'toes' ? mkCoat(cols[1], 'toe', 0.03) : legMat;
    const body = new THREE.Group(); body.position.y = 0.2; root.add(body); rig.body = body; rig.bodyY = 0.2;
    addPart(body, latheZ(0.42, (t) => Math.pow(Math.sin(PI * t), 0.5), 0.17, 0.09), carMat, { pos: v3(0, 0.02, 0.12) });
    const abd = new THREE.Group(); abd.position.set(0, 0.04, -0.12); body.add(abd); rig.abd = abd;
    const ab = latheZ(0.58, (t) => Math.pow(Math.sin(PI * t), 0.6) * (0.8 + 0.25 * Math.sin(PI * t)), 0.24, 0.21);
    addPart(abd, ab, abMat, { pos: v3(0, 0.03, -0.28) });
    if (v.strain && v.strain.runes) { const rm = new THREE.Mesh(sphere(0.06, 1, 0.3, 1.4), new THREE.MeshBasicMaterial({ color: v.eye })); rm.position.set(0, 0.26, -0.3); abd.add(rm); }
    // eyes (8)
    for (let i = 0; i < 8; i++) { const a = (i % 4 - 1.5) * 0.35, row = i < 4 ? 0 : 1; addEye(body, ms, rig, v3(Math.sin(a) * 0.06, 0.1 + row * 0.025, 0.3 - row * 0.03), 0.012 + (i === 1 || i === 2 ? 0.006 : 0), { slit: 0, glowSize: 6 }); }
    // chelicerae + fangs
    const fangM = ms.solid('sp_fang', '#0a0808', 0.2);
    [-1, 1].forEach((s) => { addPart(body, sphere(0.055, 1, 1.1, 1.2), carMat, { pos: v3(s * 0.05, -0.01, 0.34) }); const f = new THREE.Mesh(cone(0.014, 0.08, 5), fangM); f.position.set(s * 0.05, -0.08, 0.38); f.rotation.x = PI + 0.4; body.add(f); });
    // pedipalps
    [-1, 1].forEach((s) => rig.legs.push(Object.assign(legChain(body, ms, legMat, s, s > 0 ? -1.1 : PI + 1.1, [0.16, 0.14, 0.1], [0.028, 0.026, 0.022, 0.018], rig, { angles: [0.6, -1.1, -0.6] }), { palp: true })));
    for (let i = 0; i < 4; i++) {
      [-1, 1].forEach((s) => {
        const spread = (i - 1.5) * 0.42;
        const yaw = s > 0 ? spread : PI - spread;
        const L = 1 + (i === 0 || i === 3 ? 0.12 : 0);
        const leg = legChain(body, ms, legMat, s, yaw, [0.32 * L, 0.3 * L, 0.28 * L], [0.034, 0.032, 0.026, 0.018], rig, { mats: [legMat, kneeMat, toeMat] });
        leg.hip.position.set(s * 0.12, 0, 0.18 - i * 0.075);
        leg.idx = i; leg.group = (i + (s > 0 ? 0 : 1)) % 2;
        rig.legs.push(leg);
      });
    }
    return { root, rig, height: 0.4, length: 1 };
  }
  function buildScorpion(v, pet) {
    const ms = new MatSet(v, pet);
    const root = new THREE.Group();
    const rig = { plan: 'scorpion', eyes: [], legs: [], tail: [] };
    const tex = HP.tex.chitin(v);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.32, metalness: 0.15, emissive: new THREE.Color('#5cffd5'), emissiveIntensity: 0 });
    mat.userData.ownTextures = [tex];
    rig.uvMat = mat;
    const pair = { base: mat, shell: null };
    const body = new THREE.Group(); body.position.y = 0.09; root.add(body); rig.body = body; rig.bodyY = 0.09;
    addPart(body, latheZ(0.3, capProf(0.9, 1, 0.3), 0.13, 0.06), pair, { pos: v3(0, 0, 0.22) });
    for (let i = 0; i < 7; i++) { const w = 0.15 + Math.sin(i / 6 * PI) * 0.03; addPart(body, latheZ(0.1, capProf(1, 1, 0.3), w, 0.065), pair, { pos: v3(0, 0.005, 0.04 - i * 0.075) }); }
    // eyes
    [-1, 1].forEach((s) => addEye(body, ms, rig, v3(s * 0.03, 0.06, 0.3), 0.014, { slit: 0, glowSize: 6 }));
    for (let i = 0; i < 4; i++) addEye(body, ms, rig, v3((i < 2 ? -1 : 1) * 0.1, 0.035, 0.34 - (i % 2) * 0.02), 0.007, { slit: 0, glowSize: 5 });
    // tail (metasoma)
    const th = v.thick || 1;
    let par = new THREE.Group(); par.position.set(0, 0.03, -0.46); body.add(par);
    const tailRoot = par;
    for (let i = 0; i < 6; i++) {
      const j = new THREE.Group(); if (i > 0) j.position.z = -0.12; j.rotation.x = i === 0 ? -1.0 : -0.42; par.add(j);
      if (i < 5) addPart(j, latheZ(0.13, capProf(1, 0.9, 0.25), 0.05 * th * (1 - i * 0.04), 0.045 * th, { center: false, seg: Math.max(8, Q.segs >> 1) }).rotateY(PI), pair);
      else { addPart(j, sphere(0.05 * th, 1, 0.9, 1.3), pair, { pos: v3(0, 0, -0.04) }); const st = new THREE.Mesh(cone(0.014, 0.1, 6), ms.solid('stinger', '#1a0a06', 0.2)); st.position.set(0, -0.04, -0.1); st.rotation.x = -2.2; j.add(st); }
      rig.tail.push({ g: j, base: j.rotation.x });
      par = j;
    }
    rig.tailRoot = tailRoot;
    // pincers
    rig.claws = [];
    [-1, 1].forEach((s) => {
      const arm = new THREE.Group(); arm.position.set(s * 0.1, 0, 0.34); arm.rotation.y = s * 0.6; body.add(arm);
      const a1 = latheZ(0.18, capProf(1, 0.9, 0.2), 0.03, 0.03, { center: false }); addPart(arm, a1, pair);
      const elbow = new THREE.Group(); elbow.position.z = 0.17; elbow.rotation.y = -s * 1.1; arm.add(elbow);
      addPart(elbow, latheZ(0.14, capProf(1, 0.9, 0.2), 0.035, 0.035, { center: false }), pair);
      const hand = new THREE.Group(); hand.position.z = 0.14; hand.rotation.y = s * 0.5; elbow.add(hand);
      addPart(hand, sphere(0.06, 0.9, 0.65, 1.3), pair, { pos: v3(0, 0, 0.05) });
      const fixed = new THREE.Mesh(cone(0.02, 0.12, 6), mat); fixed.rotation.x = PI / 2; fixed.position.set(s * 0.02, 0, 0.16); hand.add(fixed);
      const mv = new THREE.Group(); mv.position.set(-s * 0.02, 0, 0.1); hand.add(mv);
      const mf = new THREE.Mesh(cone(0.018, 0.12, 6), mat); mf.rotation.x = PI / 2; mf.position.z = 0.06; mv.add(mf);
      rig.claws.push({ arm, mv, s });
    });
    for (let i = 0; i < 4; i++) {
      [-1, 1].forEach((s) => {
        const spread = (i - 1.5) * 0.35 + 0.15;
        const leg = legChain(body, ms, pair, s, s > 0 ? spread : PI - spread, [0.12, 0.13, 0.12], [0.02, 0.018, 0.014, 0.008], rig, { angles: [0.7, -1.3, -0.5] });
        leg.hip.position.set(s * 0.1, -0.01, 0.18 - i * 0.07);
        leg.idx = i; leg.group = (i + (s > 0 ? 0 : 1)) % 2;
        rig.legs.push(leg);
      });
    }
    return { root, rig, height: 0.4, length: 1 };
  }

  /* ---------------- bat ---------------- */
  function buildBat(v, pet) {
    const ms = new MatSet(v, pet), sub = v.sub || 'micro';
    const root = new THREE.Group();
    const rig = { plan: 'bat', eyes: [], wings: [] };
    const body = new THREE.Group(); body.position.y = 0.12; root.add(body); rig.body = body; rig.bodyY = 0.12;
    const coat = ms.coat('body', 0.8);
    addPart(body, latheZ(0.5, (t) => Math.pow(Math.sin(PI * t), 0.6), 0.16, 0.15), coat);
    const head = new THREE.Group(); head.position.set(0, 0.05, 0.3); body.add(head); rig.head = head;
    const hc = ms.coat('head', 0.6);
    addPart(head, latheZ(0.2, (t) => Math.pow(Math.sin(PI * t), 0.55), 0.11, 0.1), hc, { pos: v3(0, 0, 0.02) });
    const snL = sub === 'fox' ? 0.14 : sub === 'hammer' ? 0.16 : 0.05;
    addPart(head, latheZ(snL + 0.05, capProf(1, 0.8, 0.3), sub === 'hammer' ? 0.07 : 0.045, sub === 'hammer' ? 0.07 : 0.04, { center: false }), hc, { pos: v3(0, -0.02, 0.07) });
    if (sub === 'leaf' || sub === 'vampire') { const nl = new THREE.Mesh(cone(0.025, 0.06, 6), ms.solid('noseleaf', '#5a3a3a', 0.6)); nl.position.set(0, 0.02, 0.13 + snL); head.add(nl); }
    const earMat = ms.solid('batear', HP.shade(v.colors[0], 0.6), 0.65);
    [-1, 1].forEach((s) => {
      const eg = cone(0.05, sub === 'leaf' ? 0.2 : sub === 'fox' ? 0.08 : 0.13, 10); eg.scale(1, 1, 0.35); eg.translate(0, 0.05, 0);
      const e = new THREE.Mesh(eg, earMat); e.position.set(s * 0.06, 0.12, 0); e.rotation.z = -s * 0.35; head.add(e);
      addEye(head, ms, rig, v3(s * 0.055, 0.03, 0.1), sub === 'fox' || sub === 'hammer' ? 0.022 : 0.013, { rotY: s * 0.5, slit: 0, glowSize: 7 });
    });
    [-1, 1].forEach((s) => addFang(head, ms, v3(s * 0.02, -0.05, 0.1 + snL), 0.04 + (v.fangs || 0) * 0.02, 0.007, false));
    // wings (membrane)
    const memMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(HP.shade(v.colors[0], 0.55)), roughness: 0.7, side: THREE.DoubleSide, emissive: new THREE.Color('#2a0505'), emissiveIntensity: 0.4 });
    const boneMat = ms.solid('batbone', HP.shade(v.colors[0], 0.4), 0.6);
    const span = sub === 'fox' || sub === 'hammer' ? 1.3 : 1.0;
    [-1, 1].forEach((s) => {
      const w = new THREE.Group(); w.position.set(s * 0.1, 0.03, 0.12); body.add(w);
      const inner = new THREE.Group(); inner.scale.x = s; w.add(inner);
      const P = { sh: v3(0, 0, 0), el: v3(0.35, 0.02, 0.08), wr: v3(0.62, 0, 0.02), d2: v3(1.15, 0, 0.12), d3: v3(1.12, 0, -0.32), d4: v3(0.86, 0, -0.58), d5: v3(0.5, 0, -0.56), ft: v3(0.05, 0, -0.5) };
      Object.values(P).forEach((p) => p.multiplyScalar(span * 0.5));
      const sag = (a, b, k) => a.clone().lerp(b, 0.5).add(v3(0, 0, 0)).lerp(P.wr, k);
      const outline = [P.sh, P.el, P.wr, P.d2, sag(P.d2, P.d3, 0.18), P.d3, sag(P.d3, P.d4, 0.18), P.d4, sag(P.d4, P.d5, 0.18), P.d5, sag(P.d5, P.ft, 0.2), P.ft];
      const pos = [];
      const tri = (a, b, c) => pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      tri(P.sh, P.el, P.wr);
      for (let i = 2; i < outline.length - 1; i++) tri(P.wr, outline[i], outline[i + 1]);
      tri(P.wr, P.ft, P.sh);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      const mem = new THREE.Mesh(g, memMat); mem.castShadow = Q.shadows > 0; inner.add(mem);
      [[P.sh, P.el], [P.el, P.wr], [P.wr, P.d2], [P.wr, P.d3], [P.wr, P.d4], [P.wr, P.d5]].forEach(([a, b]) => cylBetween(a, b, 0.008, 0.005, boneMat, inner));
      rig.wings.push({ g: w, inner, s });
    });
    return { root, rig, height: 0.3, length: 0.5 };
  }

  /* ---------------- accessories ---------------- */
  function addAccessory(res, acc) {
    if (!acc) return;
    const rig = res.rig, A = rig.attach;
    const metal = std('#2a2a2e', 0.35, 0.8), boneM = std('#e5dcc6', 0.5), gold = std('#8a6a2a', 0.3, 0.9);
    const neckR = A ? A.neckR : 0.06;
    const neck = A ? A.neck : rig.head || rig.body;
    const head = A ? A.head : rig.head || rig.body;
    const headH = A ? A.headH : 0.12;
    if (acc === 'spiked' || acc === 'bones' || acc === 'lantern') {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(neckR * 1.12, neckR * 0.13, 8, 24), metal);
      ring.position.z = A ? A.neckLen * 0.2 : 0; neck.add(ring);
      const n = 10;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * PI * 2;
        if (acc === 'spiked') { const c = new THREE.Mesh(cone(neckR * 0.08, neckR * 0.35, 5), metal); c.position.set(Math.cos(a) * neckR * 1.25, Math.sin(a) * neckR * 1.25, ring.position.z); c.rotation.z = a - PI / 2; neck.add(c); }
        if (acc === 'bones' && i % 2 === 0) { const b = new THREE.Mesh(sphere(neckR * 0.12, 1, 1, 2.2), boneM); b.position.set(Math.cos(a) * neckR * 1.3, Math.sin(a) * neckR * 1.3, ring.position.z); neck.add(b); }
      }
      if (acc === 'lantern') { const l = new THREE.Mesh(sphere(neckR * 0.25), std('#ffcc66', 0.3, 0, { emissive: new THREE.Color('#ffaa33'), emissiveIntensity: 2.5 })); l.position.set(0, -neckR * 1.5, ring.position.z); neck.add(l); if (Q.glow) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0xffaa33, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(neckR * 2.5); s.position.copy(l.position); neck.add(s); } }
    }
    if (acc === 'hat') {
      const hat = new THREE.Group(); hat.position.set(0, headH * 0.9, (A ? A.headL : 0.1) * 0.2); head.add(hat);
      const hm = std('#141016', 0.85);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(headH * 1.3, headH * 1.3, headH * 0.05, 20), hm); hat.add(brim);
      const c = new THREE.Mesh(cone(headH * 0.6, headH * 1.8, 16), hm); c.position.y = headH * 0.9; c.rotation.z = 0.25; hat.add(c);
      const band = new THREE.Mesh(new THREE.TorusGeometry(headH * 0.58, headH * 0.06, 6, 20), std('#5a1020', 0.6)); band.rotation.x = PI / 2; band.position.y = headH * 0.1; hat.add(band);
    }
    if (acc === 'horns') {
      const hm = std('#1a0e0c', 0.35, 0.2);
      [-1, 1].forEach((s) => { let p = v3(s * headH * 0.35, headH * 0.75, (A ? A.headL : 0.1) * 0.1); let r = headH * 0.13; const dirs = [v3(s * 0.4, 1, 0), v3(s * 0.6, 0.6, -0.3), v3(s * 0.3, 0.2, -0.6)]; dirs.forEach((d) => { const q = p.clone().add(d.normalize().multiplyScalar(headH * 0.35)); cylBetween(p, q, r, r * 0.65, hm, head); p = q; r *= 0.65; }); });
    }
    if (acc === 'cape') {
      const cm = new THREE.MeshStandardMaterial({ color: 0x0c0608, roughness: 0.6, side: THREE.FrontSide }), im = new THREE.MeshStandardMaterial({ color: 0x7a0a18, roughness: 0.5, side: THREE.BackSide });
      const body = rig.body; const M = rig.M || { L: 0.5, W: 0.15, H: 0.15 };
      const g = new THREE.CylinderGeometry(M.W * 1.25, M.W * 1.6, M.L * 0.8, 16, 4, true, Math.PI * 0.15, Math.PI * 1.7);
      g.rotateX(Math.PI / 2); g.translate(0, M.H * 0.25, -M.L * 0.05);
      [cm, im].forEach((m) => { const c = new THREE.Mesh(g, m); c.castShadow = Q.shadows > 0; body.add(c); });
      const col = new THREE.Mesh(new THREE.TorusGeometry(neckR * 1.15, neckR * 0.18, 6, 20), im); col.position.z = A ? A.neckLen * 0.15 : 0; neck.add(col);
    }
    if (acc === 'crown') {
      const cr = new THREE.Group(); cr.position.set(0, headH * 0.85, (A ? A.headL : 0.1) * 0.2); head.add(cr);
      for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; const t = new THREE.Mesh(cone(headH * 0.06, headH * 0.5, 4), gold); t.position.set(Math.cos(a) * headH * 0.45, headH * 0.2, Math.sin(a) * headH * 0.45); t.rotation.z = Math.cos(a) * -0.3; t.rotation.x = Math.sin(a) * 0.3; cr.add(t); }
    }
  }

  /* ---------------- entry ---------------- */
  HP.buildAnimal = function (v, pet, q) {
    Q = q || HP.gfx.q;
    const plan = HP.SPECIES[v.sp].plan;
    const fn = { quad: buildQuad, bird: buildBird, fish: buildFish, snake: buildSnake, spider: buildSpider, scorpion: buildScorpion, bat: buildBat }[plan];
    const res = fn(v, pet || {});
    res.plan = plan;
    if (pet && pet.acc && (plan === 'quad' || plan === 'bird' || plan === 'bat')) addAccessory(res, pet.acc);
    if (pet && pet.acc === 'halo') {
      const host = res.rig.head || res.rig.body || res.root;
      const hh = (res.rig.attach && res.rig.attach.headH) || (plan === 'snake' ? 0.03 : plan === 'fish' ? 0.15 : 0.12);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(hh * 0.8, hh * 0.08, 8, 28), std('#fff2b0', 0.3, 0.2, { emissive: new THREE.Color('#ffe080'), emissiveIntensity: 2 }));
      halo.rotation.x = Math.PI / 2; halo.position.y = hh * (plan === 'fish' ? 1.6 : 1.5); host.add(halo);
      if (Q.glow) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: HP.tex.glow(), color: 0xffe080, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.5 })); sp.scale.setScalar(hh * 3); sp.position.copy(halo.position); host.add(sp); }
    }
    if (HP.dress) HP.dress(res, pet, plan);
    const outer = new THREE.Group();
    outer.add(res.root);
    outer.scale.setScalar(v.sizeM);
    res.outer = outer;
    res.height *= v.sizeM; res.length *= v.sizeM;
    if (v.strain && v.strain.ghostly) HP.builder.ghostify(outer, 0.75);
    return res;
  };
  HP.builder = {
    ghostify(obj, opacity) {
      obj.traverse((o) => {
        if (!o.material || o.isSprite) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => { m.transparent = true; m.opacity = Math.min(m.opacity, opacity); if (m.emissive && opacity < 0.5) { m.emissive.set('#6fd8ff'); m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.35); } m.depthWrite = opacity > 0.6; });
      });
    },
    setXray(obj, on) {
      obj.traverse((o) => {
        if (!o.isMesh) return;
        if (o.userData.shell) { o.visible = !on; return; }
        if (on) { if (!o.userData.origMat) o.userData.origMat = o.material; o.material = HP.builder._xm || (HP.builder._xm = new THREE.MeshBasicMaterial({ color: 0x7fd3ff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); }
        else if (o.userData.origMat) { o.material = o.userData.origMat; delete o.userData.origMat; }
      });
    }
  };
})(window.HP);
