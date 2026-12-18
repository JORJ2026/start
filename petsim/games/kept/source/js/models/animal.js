/* KEPT — procedural animal models: quadrupeds, birds, fish, snakes.
   Shell-textured fur, wet eyes with tapetum eyeshine, articulated rigs, procedural animation. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const PI = Math.PI;

  /* ---------- geometry helpers ---------- */
  function sphere(rx, ry, rz, seg) { const g = new THREE.SphereGeometry(1, seg, Math.max(6, (seg / 2) | 0)); g.scale(rx, ry, rz); return g; }
  function cylUp(rTop, rBot, h, seg) { const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, false); g.translate(0, h / 2, 0); return g; }
  function cylDown(rTop, rBot, h, seg) { const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, false); g.translate(0, -h / 2, 0); return g; }
  function coneUp(r, h, seg) { const g = new THREE.ConeGeometry(r, h, seg, 1, false); g.translate(0, h / 2, 0); return g; }

  /* ---------- shell fur material ---------- */
  const FUR_VS_HEAD = 'attribute float shellIdx;\nuniform float furLen;\nuniform float shellCount;\nuniform float gravity;\nvarying float vShell;\n';
  const FUR_FS_HEAD = 'uniform sampler2D furNoise;\nuniform vec2 furScale;\nuniform vec3 tipColor;\nuniform float tipAmt;\nuniform float curl;\nvarying float vShell;\n';
  function furMaterial(map, fur, normalMap) {
    const lambert = K.gfx.s.mat === 'lambert';
    const m = lambert ? new THREE.MeshLambertMaterial({ map }) : new THREE.MeshStandardMaterial({ map, roughness: 0.95, metalness: 0 });
    if (normalMap && !lambert) { m.normalMap = normalMap; m.normalScale = new THREE.Vector2(0.3, 0.3); }
    m.onBeforeCompile = function (sh) {
      sh.uniforms.furLen = { value: fur.len };
      sh.uniforms.shellCount = { value: fur.count };
      sh.uniforms.gravity = { value: fur.gravity };
      sh.uniforms.furNoise = { value: K.tex.furNoise() };
      sh.uniforms.furScale = { value: new THREE.Vector2(fur.su, fur.sv) };
      sh.uniforms.tipColor = { value: new THREE.Color(fur.tip || '#ffffff') };
      sh.uniforms.tipAmt = { value: fur.tip ? fur.tipAmt : 0 };
      sh.uniforms.curl = { value: fur.curl };
      sh.vertexShader = FUR_VS_HEAD + sh.vertexShader.replace('#include <begin_vertex>', [
        '#include <begin_vertex>',
        'float shl = shellIdx / shellCount; vShell = shl;',
        'transformed += normal * furLen * shl;',
        'transformed.y -= gravity * furLen * shl * shl;'
      ].join('\n'));
      sh.fragmentShader = FUR_FS_HEAD + sh.fragmentShader.replace('#include <map_fragment>', [
        '#include <map_fragment>',
        'vec2 fuv = vUv * furScale;',
        'fuv += curl * 0.0035 * vec2(sin(vShell * 11.0 + vUv.y * 60.0), cos(vShell * 9.0 + vUv.x * 60.0));',
        'float nz = texture2D(furNoise, fuv).r;',
        'vec2 cell = fract(fuv * 128.0) - 0.5;',
        'float rad = length(cell) * 2.0;',
        'if (nz < vShell || rad > (1.0 - vShell * 0.85) * 1.15) discard;',
        'diffuseColor.rgb = mix(diffuseColor.rgb, tipColor, tipAmt * vShell * vShell);',
        'diffuseColor.rgb *= mix(0.5, 1.12, vShell);'
      ].join('\n'));
    };
    m.customProgramCacheKey = () => 'keptfur1' + (lambert ? 'L' : 'S');
    return m;
  }

  /* ---------- base class ---------- */
  class Animal {
    constructor(breed, opts) {
      opts = opts || {};
      this.breed = breed;
      this.sp = K.data.speciesById[breed.species];
      this.P = K.params.build(breed);
      this.q = K.gfx.s;
      this.res = opts.preview ? Math.min(512, this.q.tex) : this.q.tex;
      this.seg = Math.max(8, this.q.segments | 0);
      this.root = new THREE.Group();
      this.root.name = 'animal:' + breed.id;
      this.rig = {};
      this.maps = []; this.mats = []; this.geos = [];
      this.matCache = {};
      this.eyeMats = [];
      this.shells = [];
      this.phase = 0; this.sitW = 0; this.lieW = 0; this.blinkT = 2 + Math.random() * 3; this.earT = 3;
      this.lookYaw = 0; this.lookPitch = 0; this.roll = 0; this.uncanny = 0; this.shineLvl = 0;
      this.hit = [];
      const plan = this.P.plan;
      if (plan === 'bird') this.buildBird(); else if (plan === 'fish') this.buildFish(); else if (plan === 'snake') this.buildSnake(); else this.buildQuad();
      this.root.traverse(o => { if (o.isMesh && !o.isInstancedMesh) { o.castShadow = this.q.shadows > 0; o.receiveShadow = this.q.shadows > 0; this.hit.push(o); } });
    }

    /* ----- materials ----- */
    coatMat(part, color) {
      const key = part + '|' + (color || '');
      if (this.matCache[key]) return this.matCache[key];
      const P = this.P;
      const c = K.tex.coat(part, P.look, this.res, color);
      const map = K.tex.tex(c, { wrapU: true });
      this.maps.push(map);
      const m = K.gfx.mat({ map, roughness: P.hairless ? 0.55 : 0.92, normalMap: P.hairless ? K.tex.skinNormal(this.res) : K.tex.furNormal(this.res), normalScale: P.hairless ? 0.5 : 0.35 });
      m.userData.map = map;
      this.mats.push(m); this.matCache[key] = m;
      return m;
    }
    plainMat(color, o) {
      const key = 'plain|' + color + JSON.stringify(o || {});
      if (this.matCache[key]) return this.matCache[key];
      const m = K.gfx.mat(Object.assign({ color: new THREE.Color(color), roughness: 0.6 }, o || {}));
      this.mats.push(m); this.matCache[key] = m; return m;
    }
    skinMat(color) { return this.plainMat(color, { roughness: 0.5, normalMap: K.tex.skinNormal(this.res), normalScale: 0.5 }); }
    eyeMat(color) {
      const P = this.P;
      const c = K.tex.iris(color, P.pupil, this.res, P.seed);
      const map = K.tex.tex(c, { wrapU: true }); this.maps.push(map);
      const em = K.tex.tex(K.tex.eyeshineMask(P.pupil, this.res), { wrapU: true }); this.maps.push(em);
      const m = K.gfx.mat({ map, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, emissive: new THREE.Color(P.shine || '#000000'), emissiveMap: em, emissiveIntensity: 0 });
      this.mats.push(m); this.eyeMats.push(m); return m;
    }

    /* add a mesh + optional shell fur */
    part(parent, geo, mat, x, y, z, fur) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      parent.add(m);
      this.geos.push(geo);
      if (fur) this.addFur(m, fur);
      return m;
    }
    addFur(mesh, f) {
      const P = this.P, q = this.q;
      const len = P.furLen * (f.mul || 1);
      if (q.fur <= 0 || P.hairless || len <= 0.0015 || !mesh.material.userData.map) return;
      const count = Math.max(3, Math.min(q.fur, Math.round(len / 0.0011)));
      const spacing = 0.0024 / ((P.furScale || 1) * (q.furDensity || 1));
      const fur = { len, count, gravity: P.furGravity, curl: P.furCurl, tip: P.tipColor, tipAmt: P.tipAmt,
        su: Math.max(0.05, f.cu / (spacing * 128)), sv: Math.max(0.05, f.cv / (spacing * 128)) };
      const g = mesh.geometry.clone();
      const idx = new Float32Array(count); for (let i = 0; i < count; i++) idx[i] = i + 1;
      g.setAttribute('shellIdx', new THREE.InstancedBufferAttribute(idx, 1));
      const key = 'fur|' + mesh.material.uuid + '|' + len.toFixed(4) + '|' + fur.su.toFixed(2) + fur.sv.toFixed(2);
      let mat = this.matCache[key];
      if (!mat) { mat = furMaterial(mesh.material.userData.map, fur, mesh.material.normalMap); this.mats.push(mat); this.matCache[key] = mat; }
      const im = new THREE.InstancedMesh(g, mat, count);
      const I = new THREE.Matrix4();
      for (let i = 0; i < count; i++) im.setMatrixAt(i, I);
      im.frustumCulled = false; im.castShadow = false; im.receiveShadow = q.shadows > 0;
      mesh.add(im);
      this.geos.push(g); this.shells.push(im);
    }

    /* ======================= QUADRUPED ======================= */
    tailColors(n) {
      const P = this.P, L = P.look, c0 = L.c0, c1 = L.c1, out = [];
      for (let i = 0; i < n; i++) {
        let c = K.tex.partBase('tail', L);
        const p = L.pattern;
        if (p === 'point' || p === 'pointMitts' || p === 'van') c = c1;
        if ((p === 'tabby' || p === 'mackerel' || p === 'spotted' || p === 'tabbyWhite' || p === 'rosette') && i % 2 === 1) c = c1;
        if ((p === 'tabby' || p === 'mackerel' || p === 'spotted' || p === 'tabbyWhite' || p === 'rosette' || p === 'ticked') && i === n - 1) c = c1;
        if (P.tailRings) c = i % 2 ? c1 : U.mix(c0, '#e8e4dc', 0.25);
        if (P.tailRings && i === n - 1) c = c1;
        if (p === 'tortie' || p === 'calico') c = i % 3 === 1 ? c1 : (p === 'calico' ? '#f1eee7' : c0);
        if (p === 'saddle' || p === 'blacktan') c = c0;
        if (p === 'sable') c = i > n / 2 ? c1 : c0;
        if (p === 'piebald' || p === 'harlequin') c = i % 2 ? c1 : c0;
        if (p === 'hooded' || p === 'berkshire') c = P.nakedTail ? c : c0;
        if (p === 'bicolor' && this.breed.species === 'dog' && i === n - 1) c = '#f1eee7';
        if (P.tailTip && i >= n - 2) c = P.tailTip;
        if (p === 'deer' || p === 'fawn') c = c0;
        out.push(c);
      }
      return out;
    }

    buildQuad() {
      const P = this.P, H = P.height, seg = this.seg, segS = Math.max(8, (seg * 0.6) | 0);
      const R = this.rig;
      const legH = H * P.legLen;
      const ry = (H - legH) * 0.5;
      const cy = H - ry;
      const rz = H * P.bodyLen * 0.5;
      const rx = ry * P.girth;
      this.dims = { H, legH, ry, cy, rz, rx };
      const body = (R.body = new THREE.Group());
      body.position.y = cy; this.root.add(body);
      const mBody = this.coatMat('body');
      const circ = (a, b) => PI * (a + b);
      // torso: main + chest + hips + shoulders + haunches
      this.part(body, sphere(rx, ry, rz * 0.72, seg), mBody, 0, 0, 0, { cu: circ(rx, rz * 0.72), cv: PI * ry });
      const cdy = -ry * (P.chestDepth - 1) * 0.7;
      this.part(body, sphere(rx * 1.02 * P.chest, ry * 1.04 * P.chestDepth, rz * 0.46, seg), mBody, 0, cdy, rz * 0.45, { cu: circ(rx, rz * 0.46), cv: PI * ry });
      this.part(body, sphere(rx * 0.95, ry * 0.96, rz * 0.42, seg), mBody, 0, ry * 0.03, -rz * 0.5, { cu: circ(rx, rz * 0.42), cv: PI * ry });
      [-1, 1].forEach(s => {
        this.part(body, sphere(rx * 0.42, ry * 0.72, rz * 0.32, segS), mBody, s * rx * 0.55, -ry * 0.18, -rz * 0.56, { cu: circ(rx * 0.42, rz * 0.32), cv: PI * ry * 0.72 });
        this.part(body, sphere(rx * 0.38, ry * 0.62, rz * 0.28, segS), mBody, s * rx * 0.55, -ry * 0.12 + cdy * 0.5, rz * 0.52, { cu: circ(rx * 0.38, rz * 0.28), cv: PI * ry * 0.6 });
      });
      // legs
      const mU = this.coatMat('legU'), mL = this.coatMat('legL');
      const sock = K.tex.sockColor(P.look);
      const mPaw = P.hooves ? this.plainMat('#1a1412', { roughness: 0.45 }) : sock ? this.coatMat('legL', sock) : mL;
      R.legs = [];
      [[-1, true], [1, true], [-1, false], [1, false]].forEach(([side, front]) => {
        const lx = side * rx * 0.58, lz = front ? rz * 0.55 : -rz * 0.56;
        const pivotY = -ry * 0.35;
        const reach = cy + pivotY;
        const legR = H * 0.055 * P.legThick;
        const pawR = P.hooves ? legR * 0.9 : legR * 1.2;
        const a1 = front ? 0.08 : -0.45, a2 = front ? -0.12 : 0.85;
        const L = (reach - pawR * 0.75) / (Math.cos(a1) + Math.cos(a1 + a2));
        const upper = new THREE.Group(); upper.position.set(lx, pivotY, lz); upper.rotation.x = a1; body.add(upper);
        this.part(upper, cylDown(legR * (front ? 1.25 : 1.55), legR * 0.88, L, segS), mU, 0, 0, 0, { cu: 2 * PI * legR * 1.1, cv: L });
        const knee = new THREE.Group(); knee.position.y = -L; knee.rotation.x = a2; upper.add(knee);
        this.part(knee, sphere(legR * 0.9, legR * 0.9, legR * 0.9, segS), mL, 0, 0, 0, null);
        this.part(knee, cylDown(legR * 0.88, legR * 0.72, L, segS), mL, 0, 0, 0, { cu: 2 * PI * legR * 0.8, cv: L });
        const paw = new THREE.Group(); paw.position.y = -L; knee.add(paw);
        if (P.hooves) {
          this.part(paw, cylDown(legR * 0.75, legR * 0.95, pawR * 1.4, segS), mPaw, 0, pawR * 0.6, legR * 0.15, null);
        } else {
          this.part(paw, sphere(pawR, pawR * 0.55, pawR * 1.35, segS), mPaw, 0, -pawR * 0.22, pawR * 0.35, { cu: circ(pawR, pawR * 1.35), cv: PI * pawR * 0.5 });
        }
        R.legs.push({ upper, knee, paw, front, side, a1, a2, L });
      });
      // neck & head
      const neckBase = (R.neck = new THREE.Group());
      neckBase.rotation.order = 'YXZ';
      neckBase.position.set(0, ry * 0.32, rz * 0.8);
      neckBase.rotation.x = P.neckAngle;
      body.add(neckBase);
      const nl = H * P.neckLen, nr = rx * 0.5 * P.neckThick;
      const mHead = this.coatMat('head');
      this.part(neckBase, cylUp(nr * 0.82, nr * 1.08, nl, segS), mBody, 0, 0, 0, { cu: 2 * PI * nr, cv: nl, mul: 1.1 });
      const headPivot = (R.head = new THREE.Group());
      headPivot.position.y = nl; headPivot.rotation.x = -P.neckAngle; neckBase.add(headPivot);
      const hr = H * P.headSize * 0.5;
      const hc = new THREE.Vector3(0, hr * 0.35, hr * 0.2);
      this.part(headPivot, sphere(hr * 0.92 * P.headW, hr * 0.86, hr * 0.95, seg), mHead, hc.x, hc.y, hc.z, { cu: circ(hr * 0.92, hr * 0.95), cv: PI * hr * 0.86 });
      if (P.headW > 1.05 || this.breed.species === 'cat') [-1, 1].forEach(s => this.part(headPivot, sphere(hr * 0.42, hr * 0.38, hr * 0.42, segS), mHead, hc.x + s * hr * 0.42 * P.headW, hc.y - hr * 0.22, hc.z + hr * 0.38, { cu: PI * hr * 0.84, cv: PI * hr * 0.38 }));
      const snoutHalf = Math.max(hr * 0.22, hr * 0.5 * P.snoutLen);
      const sW = hr * 0.42 * P.snoutW, sH = hr * 0.36 * P.snoutH;
      const sp = new THREE.Vector3(0, hc.y - hr * 0.22, hc.z + hr * 0.6 + snoutHalf * 0.55);
      const mSnout = this.coatMat('snout');
      this.part(headPivot, sphere(sW, sH, snoutHalf, segS), mSnout, sp.x, sp.y, sp.z, { cu: circ(sW, snoutHalf), cv: PI * sH, mul: 0.6 });
      if (P.beard) this.part(headPivot, sphere(sW * 0.9, sH * 0.9, snoutHalf * 0.8, segS), mSnout, sp.x, sp.y - sH * 0.6, sp.z + snoutHalf * 0.1, { cu: circ(sW, snoutHalf), cv: PI * sH, mul: 2.2 });
      // nose
      const mNose = this.plainMat(P.nose, { roughness: 0.25, clearcoat: 0.6 });
      this.part(headPivot, sphere(hr * 0.12 * Math.max(0.7, P.snoutW), hr * 0.085, hr * 0.08, segS), mNose, sp.x, sp.y + sH * 0.5, sp.z + snoutHalf * 0.9, null);
      // jaw + mouth + teeth
      const jaw = (R.jaw = new THREE.Group()); jaw.position.set(0, sp.y - sH * 0.55, sp.z - snoutHalf * 0.55); headPivot.add(jaw);
      this.part(jaw, sphere(sW * 0.78, sH * 0.32, snoutHalf * 0.8, segS), mSnout, 0, 0, snoutHalf * 0.5, null);
      this.part(jaw, sphere(sW * 0.7, sH * 0.18, snoutHalf * 0.72, segS), this.plainMat('#3a0c0e', { roughness: 0.3 }), 0, sH * 0.18, snoutHalf * 0.5, null);
      const mTeeth = this.plainMat('#ece6d4', { roughness: 0.3 });
      [-1, 1].forEach(s => { const t = this.part(jaw, coneUp(sW * 0.07, sH * 0.5, 6), mTeeth, s * sW * 0.5, 0, snoutHalf * 1.15, null); t.rotation.x = 0.2; });
      if (P.incisors) this.part(headPivot, new THREE.BoxGeometry(sW * 0.3, sH * 0.7, sW * 0.12), this.plainMat('#e8d48a', { roughness: 0.3 }), 0, sp.y - sH * 0.75, sp.z + snoutHalf * 0.82, null);
      if (P.tusks) [-1, 1].forEach(s => { const t = this.part(headPivot, coneUp(sW * 0.08, sH * 1.8, 6), mTeeth, s * sW * 0.45, sp.y - sH * 0.3, sp.z + snoutHalf * 0.3, null); t.rotation.x = PI; });
      // eyes
      R.eyes = [];
      const er = hr * 0.17 * P.eyeSize;
      const mE1 = this.eyeMat(P.eye), mE2 = P.eye2 ? this.eyeMat(P.eye2) : mE1;
      [-1, 1].forEach((s, i) => {
        const eg = new THREE.Group();
        eg.position.set(s * hr * 0.4 * P.headW, hc.y + hr * 0.14, hc.z + hr * 0.7);
        eg.rotation.y = s * (P.eyeLateral * 0.75 + 0.1);
        headPivot.add(eg);
        const e = this.part(eg, sphere(er, er, er, segS), i ? mE2 : mE1, 0, 0, 0, null);
       
        R.eyes.push(e);
      });
      // ears
      R.ears = [];
      const mEar = P.nakedEars ? this.skinMat(this.breed.species === 'possum' ? '#1c1a19' : '#b89a94') : this.coatMat('ear', K.tex.partBase('ear', P.look));
      const mIn = this.skinMat(this.breed.species === 'possum' ? '#2a2422' : '#d49a94');
      [-1, 1].forEach(s => {
        const ear = this.makeEar(P.earType, P.earSize, s, hr, mEar, mIn);
        if (!ear) return;
        ear.position.set(s * hr * 0.48 * P.earSpread * Math.min(1.15, P.headW), hc.y + (P.earLow ? hr * 0.35 : hr * 0.62), hc.z - hr * 0.08);
        headPivot.add(ear); R.ears.push(ear);
      });
      // whiskers
      if (P.whiskers) {
        const pts = [];
        const wl = hr * (this.breed.species === 'cat' ? 1.3 : 1.0);
        [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) { const x0 = s * sW * 0.75, y0 = sp.y - sH * 0.1 + (i % 3) * sH * 0.12, z0 = sp.z + snoutHalf * 0.45; pts.push(x0, y0, z0, x0 + s * wl, y0 + (i % 3 - 1) * wl * 0.15 - wl * 0.05, z0 - wl * 0.25 + (i > 2 ? wl * 0.1 : 0)); } });
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const lm = new THREE.LineBasicMaterial({ color: 0xe8e4dc, transparent: true, opacity: 0.5 });
        this.mats.push(lm); this.geos.push(g);
        headPivot.add(new THREE.LineSegments(g, lm));
      }
      // antlers
      if (P.antlers > 0) this.makeAntlers(headPivot, hc, hr, P.antlers, P.palm);
      // tail
      this.buildTail(body, rx, ry, rz, H);
      this.root.updateMatrixWorld(true);
      this.headLocal = new THREE.Vector3(); headPivot.getWorldPosition(this.headLocal); this.root.worldToLocal(this.headLocal);
      this.radius = Math.max(rz * 0.9, H * 0.4);
      this.length = rz * 2 + snoutHalf;
    }

    makeEar(type, size, s, hr, mEar, mIn) {
      const g = new THREE.Group();
      const sz = hr * size;
      const seg = Math.max(8, (this.seg * 0.5) | 0);
      const furE = { cu: sz, cv: sz, mul: 0.5 };
      const pointEar = (rTilt, xTilt, scaleY) => {
        const geo = coneUp(sz * 0.42, sz * 0.85 * (scaleY || 1), seg); geo.scale(1, 1, 0.38);
        this.part(g, geo, mEar, 0, 0, 0, furE);
        const gi = coneUp(sz * 0.3, sz * 0.66 * (scaleY || 1), seg); gi.scale(1, 1, 0.2);
        this.part(g, gi, mIn, 0, sz * 0.05, sz * 0.05, null);
        g.rotation.z = -s * rTilt; g.rotation.x = xTilt;
        if (this.P.tufts) { const t = this.part(g, coneUp(sz * 0.06, sz * 0.4, 5), this.plainMat('#1a1614'), 0, sz * 0.8 * (scaleY || 1), 0, null); t.rotation.z = -s * 0.1; }
      };
      switch (type) {
        case 'point': pointEar(0.28, -0.1); break;
        case 'deer': pointEar(1.0, -0.2, 1.2); g.rotation.y = s * 0.4; break;
        case 'fold': pointEar(0.4, 1.35, 0.7); break;
        case 'curl': pointEar(0.25, -0.95); break;
        case 'rose': pointEar(1.05, -0.55, 0.8); break;
        case 'button': pointEar(0.35, 0.75, 0.9); break;
        case 'flop': {
          const geo = sphere(sz * 0.36, sz * 0.62, sz * 0.09, seg); geo.translate(0, -sz * 0.5, 0);
          this.part(g, geo, mEar, 0, 0, 0, { cu: sz * 1.2, cv: sz * 1.4, mul: 1.4 });
          g.rotation.z = s * 0.38; g.rotation.y = s * 0.25; g.rotation.x = 0.1;
          break;
        }
        case 'round': {
          const geo = sphere(sz * 0.42, sz * 0.42, sz * 0.07, seg); geo.translate(0, sz * 0.36, 0);
          this.part(g, geo, mEar, 0, 0, 0, this.P.nakedEars ? null : furE);
          const gi = sphere(sz * 0.33, sz * 0.33, sz * 0.04, seg); gi.translate(0, sz * 0.36, 0);
          this.part(g, gi, mIn, 0, 0, sz * 0.035, null);
          g.rotation.y = s * 0.45; g.rotation.z = -s * 0.3;
          if (this.P.earLow) { g.rotation.z = -s * 1.1; }
          break;
        }
        default: return null;
      }
      return g;
    }

    makeAntlers(head, hc, hr, points, palm) {
      const mat = this.plainMat('#8a7a62', { roughness: 0.75 });
      const H = this.P.height;
      const thick = H * 0.018, len = H * (0.35 + points * 0.035);
      [-1, 1].forEach(s => {
        const ctrl = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * len * 0.25, len * 0.35, -len * 0.15), new THREE.Vector3(s * len * 0.45, len * 0.7, 0), new THREE.Vector3(s * len * 0.35, len, len * 0.3)];
        const curve = new THREE.CatmullRomCurve3(ctrl);
        const geo = new THREE.TubeGeometry(curve, 16, thick, 6, false);
        const base = new THREE.Group(); base.position.set(hc.x + s * hr * 0.32, hc.y + hr * 0.7, hc.z - hr * 0.05); head.add(base);
        this.part(base, geo, mat, 0, 0, 0, null);
        const tines = Math.max(0, Math.floor(points / 2) - 1);
        for (let i = 0; i < tines; i++) {
          const t = 0.3 + i / Math.max(1, tines) * 0.65;
          const p0 = curve.getPoint(t);
          const tc = new THREE.CatmullRomCurve3([p0, p0.clone().add(new THREE.Vector3(s * len * 0.05, len * 0.25, len * 0.08)), p0.clone().add(new THREE.Vector3(s * len * 0.02, len * 0.42, len * 0.02))]);
          this.part(base, new THREE.TubeGeometry(tc, 8, thick * 0.7, 5, false), mat, 0, 0, 0, null);
        }
        if (palm) { const pg = sphere(len * 0.22, len * 0.14, len * 0.03, 10); const pm = this.part(base, pg, mat, s * len * 0.4, len * 0.85, len * 0.15, null); pm.rotation.z = s * 0.6; }
      });
    }

    buildTail(body, rx, ry, rz, H) {
      const P = this.P;
      if (P.tailType === 'none' || !(P.tailLen > 0)) { this.rig.tail = []; return; }
      const sp = this.breed.species;
      const T = {
        normal: { n: 7, base: -2.4, bend: 0.13, taper: 0.4 }, plume: { n: 7, base: -2.2, bend: 0.12, taper: 0.55 }, dogtail: { n: 6, base: -1.95, bend: 0.08, taper: 0.35 },
        curl: { n: 7, base: -0.55, bend: 0.45, taper: 0.4 }, bushy: { n: 6, base: -2.0, bend: 0.06, taper: 0.65 }, thin: { n: 8, base: -2.15, bend: 0.07, taper: 0.4 },
        naked: { n: 10, base: -2.05, bend: -0.02, taper: 0.18 }, otter: { n: 6, base: -1.95, bend: 0.05, taper: 0.3 }, deer: { n: 2, base: -0.95, bend: 0.15, taper: 0.8, flat: 1.7 }, bob: { n: 1, base: -1.4, bend: 0, taper: 1 }
      }[P.tailType] || { n: 6, base: -2, bend: 0.1, taper: 0.4 };
      if (sp === 'squirrel' && P.tailType === 'plume') { T.base = -0.55; T.bend = 0.3; T.taper = 0.7; }
      if (sp === 'chinchilla') { T.base = -0.9; T.bend = 0.25; }
      if (sp === 'weasel') { T.base = -1.9; T.bend = 0.03; }
      const n = Math.max(1, this.q.segments >= 20 ? T.n : Math.ceil(T.n * 0.7));
      const total = H * P.tailLen;
      const segLen = total / n;
      const r0 = rx * 0.17 * P.tailThick, r1 = r0 * T.taper;
      const cols = this.tailColors(n);
      const segS = Math.max(6, (this.seg * 0.45) | 0);
      const base = new THREE.Group(); base.position.set(0, ry * 0.35, -rz * 0.93); body.add(base);
      const tail = [];
      let parent = base;
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        g.position.y = i === 0 ? 0 : segLen;
        g.rotation.x = i === 0 ? T.base : T.bend;
        g.userData.baseX = g.rotation.x;
        parent.add(g);
        const ra = U.lerp(r0, r1, i / n), rb = U.lerp(r0, r1, (i + 1) / n);
        const naked = P.nakedTail && (sp !== 'possum' || i > 0);
        const mat = naked ? this.skinMat(sp === 'possum' ? '#d8b0a8' : sp === 'rat' || sp === 'mouse' ? '#d8a8a0' : '#c8a098') : this.coatMat('tail', cols[i]);
        if (P.tailType === 'bob') {
          this.part(g, sphere(r0 * 1.6, r0 * 1.4, r0 * 1.6, segS), mat, 0, 0, 0, { cu: PI * r0 * 3, cv: PI * r0 * 1.4, mul: 1.5 });
        } else {
          const geo = cylUp(rb, ra, segLen * 1.02, segS);
          if (T.flat) geo.scale(T.flat, 1, 0.6);
          this.part(g, geo, mat, 0, 0, 0, naked ? null : { cu: 2 * PI * ra, cv: segLen, mul: P.tailFur });
          this.part(g, sphere(ra, ra, ra, segS), mat, 0, 0, 0, naked ? null : { cu: 2 * PI * ra, cv: PI * ra, mul: P.tailFur });
        }
        tail.push(g); parent = g;
      }
      this.rig.tail = tail;
    }

    /* ======================= BIRD ======================= */
    buildBird() {
      const P = this.P, B = P.bird, s = B.size, seg = this.seg, segS = Math.max(8, (seg * 0.6) | 0);
      const R = this.rig, res = this.res;
      const legH = s * 0.22;
      const bodyMap = (() => {
        const c = K.tex.feathers(B.body, B.belly, res, 'body', P.seed);
        const ctx = c.getContext('2d'); const g = ctx.createLinearGradient(0, 0, 0, c.height);
        g.addColorStop(0.45, K.tex.rgba(B.belly, 0)); g.addColorStop(0.75, K.tex.rgba(B.belly, 0.95)); ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        const t = K.tex.tex(c, { wrapU: true }); this.maps.push(t); return t;
      })();
      const tex = (base, accent, kind) => { const t = K.tex.tex(K.tex.feathers(base, accent, res / 2, kind, P.seed + 3), { wrapU: true }); this.maps.push(t); return t; };
      const mk = (map, rough) => { const m = K.gfx.mat({ map, roughness: rough || 0.85 }); m.userData.map = map; this.mats.push(m); return m; };
      const mBody = mk(bodyMap), mHead = mk(tex(B.head, B.head, 'body')), mWing = mk(tex(B.wing, B.barred ? '#1a1a1a' : U.shade(B.wing, -0.3), 'wing')), mTail = mk(tex(B.tail, U.shade(B.tail, -0.3), 'wing'));
      const fur = (a, b) => ({ cu: a, cv: b, mul: 1 });
      this.P.furLen = s * 0.025; this.P.furGravity = 0.1; this.P.furScale = 0.6;
      const body = (R.body = new THREE.Group()); body.position.y = legH + s * 0.2; this.root.add(body);
      body.rotation.x = B.owl ? -1.1 : -0.75;
      this.part(body, sphere(s * 0.21, s * 0.21, s * 0.34, seg), mBody, 0, 0, 0, fur(PI * s * 0.5, PI * s * 0.21));
      // head
      const head = (R.head = new THREE.Group()); head.rotation.order = 'YXZ';
      head.position.set(0, s * 0.06, s * 0.32); body.add(head);
      const hg = new THREE.Group(); hg.rotation.x = -body.rotation.x; head.add(hg); R.headInner = hg;
      const hr = s * (B.owl ? 0.2 : 0.15);
      this.part(hg, sphere(hr, hr, hr * 1.05, seg), mHead, 0, hr * 0.6, 0, fur(PI * hr * 2, PI * hr));
      if (B.face) { const f = this.part(hg, sphere(hr * (B.owl ? 0.95 : 0.6), hr * (B.owl ? 0.95 : 0.55), hr * 0.25, segS), this.plainMat(B.face, { roughness: 0.9 }), 0, hr * 0.6, hr * 0.85, null); f.scale.z = 0.8; }
      if (B.cheek) [-1, 1].forEach(sd => this.part(hg, sphere(hr * 0.28, hr * 0.28, hr * 0.1, segS), this.plainMat(B.cheek, { roughness: 0.9 }), sd * hr * 0.82, hr * 0.45, hr * 0.4, null).rotation.y = sd * 1.1);
      // beak
      const mBeak = this.plainMat(B.beakColor, { roughness: 0.35 });
      const bz = hr * 1.0, by = hr * 0.45;
      if (B.beak === 'hook' || B.beak === 'owl') {
        const up = this.part(hg, coneUp(hr * 0.32, hr * (B.beak === 'owl' ? 0.5 : 0.75), segS), mBeak, 0, by + hr * 0.08, bz * 0.85, null); up.rotation.x = 2.1;
        const lo = this.part(hg, coneUp(hr * 0.22, hr * 0.3, segS), mBeak, 0, by - hr * 0.12, bz * 0.85, null); lo.rotation.x = 1.4;
      } else {
        const l = { cone: 0.45, crow: 0.95, thin: 0.5 }[B.beak] || 0.5;
        const w = { cone: 0.24, crow: 0.2, thin: 0.12 }[B.beak] || 0.2;
        const b = this.part(hg, coneUp(hr * w, hr * l, segS), mBeak, 0, by, bz * 0.9, null); b.rotation.x = PI / 2 + 0.12;
      }
      // eyes
      R.eyes = [];
      const er = hr * (B.owl ? 0.24 : 0.17);
      const mEye = this.eyeMat(B.eye);
      [-1, 1].forEach(sd => {
        const eg = new THREE.Group(); eg.position.set(sd * hr * (B.owl ? 0.38 : 0.78), hr * 0.72, hr * (B.owl ? 0.82 : 0.45)); eg.rotation.y = sd * (B.owl ? 0.15 : 1.2); hg.add(eg);
        const e = this.part(eg, sphere(er, er, er, segS), mEye, 0, 0, 0, null); R.eyes.push(e);
      });
      if (B.crest) for (let i = 0; i < 6; i++) { const c = this.part(hg, coneUp(hr * 0.08, hr * (0.9 + i * 0.12), 5), this.plainMat(B.crestColor, { roughness: 0.9 }), (i % 2 - 0.5) * hr * 0.15, hr * 1.4, hr * (0.3 - i * 0.12), null); c.rotation.x = -0.4 - i * 0.12; }
      // wings
      R.wings = [];
      [-1, 1].forEach(sd => {
        const wg = new THREE.Group(); wg.position.set(sd * s * 0.17, s * 0.08, s * 0.16); body.add(wg);
        const geo = sphere(s * 0.05, s * 0.17, s * 0.36, seg); geo.translate(0, -s * 0.04, -s * 0.3);
        this.part(wg, geo, mWing, 0, 0, 0, fur(PI * s * 0.4, PI * s * 0.17));
        wg.rotation.y = sd * 0.06;
        R.wings.push({ g: wg, s: sd });
      });
      // tail
      const tg = (R.tailG = new THREE.Group()); tg.position.set(0, -s * 0.04, -s * 0.3); body.add(tg);
      const tl = s * (B.longTail ? 0.95 : 0.38);
      for (let i = 0; i < 5; i++) { const fg = new THREE.Group(); fg.rotation.y = (i - 2) * 0.12; fg.rotation.x = 0.15; tg.add(fg); const geo = sphere(s * 0.045, s * 0.01, tl * 0.5, segS); geo.translate(0, 0, -tl * 0.5); this.part(fg, geo, mTail, 0, 0, 0, null); }
      // legs
      const mLeg = this.plainMat(B.owl ? '#e8dcc8' : '#9a8a80', { roughness: 0.7 });
      R.legs = [];
      [-1, 1].forEach(sd => {
        const lg = new THREE.Group(); lg.position.set(sd * s * 0.07, legH, s * 0.02); this.root.add(lg);
        this.part(lg, cylDown(s * 0.014, s * 0.011, legH, 6), mLeg, 0, 0, 0, null);
        for (let t = 0; t < 4; t++) { const toe = this.part(lg, cylDown(s * 0.008, s * 0.006, s * 0.08, 5), mLeg, 0, -legH, 0, null); toe.rotation.x = t < 3 ? -PI / 2 : PI / 2; toe.rotation.z = t < 3 ? (t - 1) * 0.5 : 0; }
        R.legs.push(lg);
      });
      this.root.updateMatrixWorld(true);
      this.headLocal = new THREE.Vector3(); head.getWorldPosition(this.headLocal);
      this.radius = s * 0.4; this.length = s;
      this.dims = { H: s };
    }

    /* ======================= FISH ======================= */
    buildFish() {
      const P = this.P, F = P.fish, L = F.len, seg = this.seg;
      const R = this.rig;
      const pts = [];
      const steps = 22;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        let r = Math.pow(Math.sin(PI * Math.pow(t, 0.72)), 0.85) * (1 - 0.45 * t);
        if (t > 0.9) r = Math.max(r, 0.08 * (1 - t) * 10 * 0.2);
        pts.push(new THREE.Vector2(Math.max(0.0001, r * L * F.h * 0.5), t * L));
      }
      const geo = new THREE.LatheGeometry(pts, Math.max(10, seg));
      geo.rotateX(-PI / 2); geo.translate(0, 0, L * 0.5);
      geo.scale(F.w / F.h, 1, 1);
      if (F.flat) geo.scale(1, 0.7, 1);
      this.geos.push(geo);
      const skin = K.tex.tex(K.tex.fishSkin(P.look, this.res), { wrapU: true }); skin.flipY = false; this.maps.push(skin);
      const mBody = K.gfx.mat({ map: skin, roughness: 0.3, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15 }); this.mats.push(mBody);
      const body = (R.body = new THREE.Group()); this.root.add(body);
      const bm = new THREE.Mesh(geo, mBody); body.add(bm);
      const finColor = F.tailColor || P.look.c1 || P.look.c0;
      const finMap = K.tex.tex(K.tex.finTex(P.look.c0, F.edge || finColor, this.res)); this.maps.push(finMap);
      const mFin = K.gfx.mat({ map: finMap, transparent: true, opacity: 0.82, side: THREE.DoubleSide, roughness: 0.5, depthWrite: false }); this.mats.push(mFin);
      const shapeMesh = (shape, parent) => { const g = new THREE.ShapeGeometry(shape, 8); g.rotateY(PI / 2); const m = new THREE.Mesh(g, mFin); parent.add(m); this.geos.push(g); return m; };
      const hh = L * F.h * 0.5;
      // tail fin
      const tail = (R.tailFin = new THREE.Group()); tail.position.z = -L * 0.46; body.add(tail);
      const ts = L * F.tailSize;
      const tShape = new THREE.Shape();
      if (F.tail === 'fork') { tShape.moveTo(0, 0); tShape.lineTo(ts, ts * 0.65); tShape.lineTo(ts * 0.55, 0); tShape.lineTo(ts, -ts * 0.65); tShape.lineTo(0, 0); }
      else if (F.tail === 'veil') { tShape.moveTo(0, hh * 0.3); tShape.bezierCurveTo(ts * 0.6, ts * 0.9, ts * 1.2, ts * 0.4, ts * 1.1, -ts * 0.6); tShape.bezierCurveTo(ts * 0.6, -ts * 0.9, ts * 0.2, -ts * 0.4, 0, -hh * 0.3); tShape.lineTo(0, hh * 0.3); }
      else { tShape.moveTo(0, 0); tShape.bezierCurveTo(ts * 0.4, ts * 0.7, ts * 1.05, ts * 0.6, ts, 0); tShape.bezierCurveTo(ts * 1.05, -ts * 0.6, ts * 0.4, -ts * 0.7, 0, 0); }
      if (F.tail === 'double') { const a = shapeMesh(tShape, tail); a.rotation.y = 0.35; const b = shapeMesh(tShape, tail); b.rotation.y = -0.35; }
      else shapeMesh(tShape, tail);
      // dorsal & anal
      const fin = (up, size, z0) => {
        const s = new THREE.Shape(); const len = L * 0.45, h = hh * size * 1.4;
        if (F.fin === 'spines') { s.moveTo(0, 0); for (let i = 0; i <= 8; i++) { s.lineTo(i / 8 * len, (i % 2 ? h * 1.2 : h * 0.3)); } s.lineTo(len, 0); }
        else if (F.fin === 'flowing') { s.moveTo(0, 0); s.bezierCurveTo(len * 0.2, h * 1.2, len * 1.2, h * 1.4, len * 1.5, h * 0.2); s.lineTo(len, 0); }
        else if (F.fin === 'tall') { s.moveTo(0, 0); s.lineTo(len * 0.3, h * 1.6); s.lineTo(len * 0.9, h * 0.2); s.lineTo(len, 0); }
        else if (F.fin === 'sail') { s.moveTo(0, 0); s.lineTo(0, h); s.lineTo(len, h * 0.4); s.lineTo(len, 0); }
        else { s.moveTo(0, 0); s.quadraticCurveTo(len * 0.3, h, len, h * 0.3); s.lineTo(len, 0); }
        const g = new THREE.Group(); g.position.set(0, up ? hh * 0.92 : -hh * 0.85, z0); if (!up) g.scale.y = -1; body.add(g); shapeMesh(s, g); return g;
      };
      R.dorsal = fin(true, F.dorsal, L * 0.12);
      R.anal = fin(false, F.anal || 0.4, -L * 0.05);
      // pectorals
      R.pects = [];
      [-1, 1].forEach(sd => {
        const s = new THREE.Shape(); const pl = L * 0.2 * (F.pect || 0.5) * 2;
        s.moveTo(0, 0); s.quadraticCurveTo(pl * 0.5, pl * 0.5, pl, 0); s.quadraticCurveTo(pl * 0.5, -pl * 0.2, 0, 0);
        const g = new THREE.Group(); g.position.set(sd * hh * F.w / F.h * 0.8, -hh * 0.2, L * 0.15); g.rotation.y = sd * 0.5; body.add(g);
        const m = shapeMesh(s, g); m.rotation.z = -0.3; R.pects.push({ g, s: sd });
      });
      // eyes
      R.eyes = [];
      const er = L * (F.eyes === 'moor' ? 0.1 : 0.065);
      const mEye = this.eyeMat(F.eyes === 'moor' ? '#141414' : '#c8a850');
      [-1, 1].forEach(sd => {
        const eg = new THREE.Group(); eg.position.set(sd * hh * F.w / F.h * 0.62, hh * 0.25, L * 0.36); eg.rotation.y = sd * 1.3; body.add(eg);
        const e = this.part(eg, sphere(er, er, er * (F.eyes === 'moor' ? 1.6 : 1), 10), mEye, 0, 0, 0, null); R.eyes.push(e);
      });
      if (F.barbels) { const mB = this.plainMat(P.look.c0); [-1, 1].forEach(sd => { const b = this.part(body, cylUp(L * 0.006, L * 0.003, L * 0.1, 5), mB, sd * hh * 0.2, -hh * 0.2, L * 0.5, null); b.rotation.x = 1.2; b.rotation.z = sd * 0.5; }); }
      this.root.updateMatrixWorld(true);
      this.headLocal = new THREE.Vector3(0, 0, L * 0.5);
      this.radius = L * 0.5; this.length = L;
      this.dims = { H: hh * 2 };
    }

    /* ======================= SNAKE ======================= */
    buildSnake() {
      const P = this.P, S = P.snake, len = S.len, rad = 0.02 * S.girth;
      const R = this.rig;
      const radial = Math.max(8, (this.seg * 0.6) | 0), along = Math.max(40, this.seg * 4);
      const geo = new THREE.CylinderGeometry(rad, rad, len, radial, along, true);
      geo.rotateX(PI / 2); // length along z, +z = head end (cylinder top)
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const z = pos.getZ(i), t = z / len + 0.5;
        let tp = t < 0.18 ? 0.12 + 0.88 * U.smooth(0, 0.18, t) : t > 0.96 ? 0.85 : 1;
        tp *= 1 - 0.12 * Math.abs(t - 0.55);
        pos.setX(i, pos.getX(i) * tp * 1.08); pos.setY(i, pos.getY(i) * tp * 0.86);
        const u0 = uv.getX(i), v0 = uv.getY(i);
        uv.setXY(i, v0, u0);
      }
      geo.computeVertexNormals();
      this.geos.push(geo);
      const map = K.tex.tex(K.tex.snakeSkin(P.look, this.res), { wrapU: true }); this.maps.push(map);
      const mat = K.gfx.mat({ map, roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.25, normalMap: K.tex.skinNormal(this.res), normalScale: 0.25 });
      this.mats.push(mat);
      const self = this;
      this.snakeU = { time: { value: 0 }, amp: { value: 0.06 * len }, freq: { value: 7 / len }, spd: { value: 1 }, len: { value: len } };
      mat.onBeforeCompile = function (sh) {
        Object.assign(sh.uniforms, self.snakeU);
        sh.vertexShader = 'uniform float time; uniform float amp; uniform float freq; uniform float spd; uniform float len;\n' + sh.vertexShader.replace('#include <begin_vertex>', [
          '#include <begin_vertex>',
          'float tt = transformed.z / len + 0.5;',
          'float env = 0.25 + 0.75 * (1.0 - tt);',
          'transformed.x += sin(transformed.z * freq + time * spd) * amp * env;'
        ].join('\n'));
      };
      mat.customProgramCacheKey = () => 'keptsnake1';
      const body = (R.body = new THREE.Group()); body.position.y = rad * 0.86; this.root.add(body);
      const bm = new THREE.Mesh(geo, mat); body.add(bm);
      // head
      const head = (R.head = new THREE.Group()); head.position.z = len * 0.5; body.add(head);
      const hmat = this.plainMat(P.look.c0, { roughness: 0.35, clearcoat: 0.6 });
      this.part(head, sphere(rad * 1.25, rad * 0.75, rad * 1.9, 14), hmat, 0, 0, rad * 0.9, null);
      if (S.hog) { const n = this.part(head, coneUp(rad * 0.4, rad * 0.8, 6), hmat, 0, rad * 0.2, rad * 2.6, null); n.rotation.x = -0.8; }
      R.eyes = [];
      const mEye = this.eyeMat(P.eye);
      [-1, 1].forEach(sd => { const eg = new THREE.Group(); eg.position.set(sd * rad * 0.95, rad * 0.3, rad * 1.7); eg.rotation.y = sd * 1.2; head.add(eg); const e = this.part(eg, sphere(rad * 0.28, rad * 0.28, rad * 0.28, 10), mEye, 0, 0, 0, null); R.eyes.push(e); });
      const tongue = (R.tongue = new THREE.Group()); tongue.position.set(0, -rad * 0.15, rad * 2.6); head.add(tongue);
      const tm = this.plainMat('#8a1a2a', { roughness: 0.4 });
      [-1, 1].forEach(sd => { const t = this.part(tongue, cylUp(rad * 0.05, rad * 0.05, rad * 1.4, 4), tm, sd * rad * 0.05, 0, 0, null); t.rotation.x = PI / 2; t.rotation.z = sd * 0.25; });
      tongue.scale.set(1, 1, 0.01);
      this.headLocal = new THREE.Vector3(0, rad, len * 0.5);
      this.radius = Math.max(0.15, len * 0.25); this.length = len;
      this.dims = { H: rad * 2 };
    }

    /* ======================= ANIMATION ======================= */
    update(dt, t, st) {
      st = st || {};
      this.uncanny = U.damp(this.uncanny, st.uncanny || 0, 1.5, dt);
      this.shineLvl = U.damp(this.shineLvl, (st.shine || 0) + this.uncanny * 0.8, 8, dt);
      for (let i = 0; i < this.eyeMats.length; i++) this.eyeMats[i].emissiveIntensity = this.shineLvl * 2.2;
      // blink
      this.blinkT -= dt;
      let blink = 1;
      if (this.blinkT < 0) { blink = Math.abs(this.blinkT) < 0.12 ? 0.1 : 1; if (this.blinkT < -0.14) this.blinkT = 2 + Math.random() * 5; }
      if (this.uncanny > 0.5) blink = 1; // it stops blinking
      if (this.rig.eyes) this.rig.eyes.forEach(e => { e.scale.y = U.damp(e.scale.y, st.pose === 'lie' && st.sleeping ? 0.08 : blink, 30, dt); });
      const plan = this.P.plan;
      if (plan === 'bird') this.animBird(dt, t, st); else if (plan === 'fish') this.animFish(dt, t, st); else if (plan === 'snake') this.animSnake(dt, t, st); else this.animQuad(dt, t, st);
    }

    lookAngles(st, maxYaw, maxPitch) {
      let yaw = 0, pitch = 0;
      if (st.look) {
        const v = Animal._v || (Animal._v = new THREE.Vector3());
        v.copy(st.look); this.root.worldToLocal(v); v.sub(this.headLocal);
        yaw = Math.atan2(v.x, v.z); pitch = Math.atan2(v.y, Math.hypot(v.x, v.z));
        if (Math.abs(yaw) > maxYaw * 1.6) { yaw = 0; pitch = 0; }
        yaw = U.clamp(yaw, -maxYaw, maxYaw); pitch = U.clamp(pitch, -maxPitch, maxPitch);
      }
      return [yaw, pitch];
    }

    animQuad(dt, t, st) {
      const P = this.P, R = this.rig, D = this.dims, H = D.H;
      const speed = st.speed || 0;
      const move = U.clamp(speed / (H * 1.1 + 0.05), 0, 1);
      this.phase += dt * (speed / Math.max(0.05, H * 0.9)) * 2.4 + dt * 0.0;
      this.sitW = U.damp(this.sitW, st.pose === 'sit' && move < 0.1 ? 1 : 0, 4, dt);
      this.lieW = U.damp(this.lieW, st.pose === 'lie' && move < 0.1 ? 1 : 0, 3, dt);
      const standW = 1 - this.sitW - this.lieW;
      const br = Math.sin(t * (this.lieW > 0.5 ? 1.3 : 2.4)) * 0.012;
      R.body.scale.set(1 + br, 1 + br * 1.4, 1);
      const bob = -Math.abs(Math.sin(this.phase * 2)) * H * 0.025 * move;
      R.body.position.y = D.cy + bob - this.sitW * D.legH * 0.28 - this.lieW * (D.legH * 0.82);
      R.body.rotation.x = -0.42 * this.sitW;
      R.body.rotation.z = Math.sin(this.phase) * 0.03 * move;
      const stretch = 1 + this.uncanny * 0.32;
      for (let i = 0; i < R.legs.length; i++) {
        const L = R.legs[i];
        const off = (L.front ? 0 : 0.5) + (L.side > 0 ? 0.5 : 0);
        const ph = this.phase + off * PI * 2;
        const swing = Math.sin(ph) * 0.5 * move, lift = Math.max(0, Math.cos(ph)) * 0.7 * move;
        const wu = L.a1 + swing, wk = L.a2 + lift * (L.front ? 1 : 0.6);
        const su = L.front ? 0.42 : -1.25, sk = L.front ? -0.05 : 2.15;
        const lu = L.front ? -1.35 : -1.45, lk = L.front ? 0.25 : 2.6;
        L.upper.rotation.x = wu * standW + su * this.sitW + lu * this.lieW;
        L.knee.rotation.x = wk * standW + sk * this.sitW + lk * this.lieW;
        L.paw.rotation.x = -(L.upper.rotation.x + L.knee.rotation.x) - R.body.rotation.x;
        L.upper.scale.y = stretch; L.knee.scale.y = stretch;
      }
      const la = this.lookAngles(st, 1.2, 0.6);
      this.lookYaw = U.damp(this.lookYaw, la[0], this.uncanny > 0.5 ? 2 : 5, dt);
      this.lookPitch = U.damp(this.lookPitch, la[1], 5, dt);
      R.neck.rotation.x = P.neckAngle + 0.42 * this.sitW + 0.25 * this.lieW - this.lookPitch * 0.3;
      R.neck.rotation.y = this.lookYaw * 0.5;
      R.head.rotation.y = this.lookYaw * 0.5;
      R.head.rotation.x = -P.neckAngle - this.lookPitch * 0.7 - (st.sleeping ? -0.35 : 0) + (st.eating ? 0.7 : 0);
      this.roll = U.damp(this.roll, this.uncanny > 0.4 ? Math.sin(t * 0.3) * 1.25 * this.uncanny : (st.tilt || 0), 2, dt);
      R.head.rotation.z = this.roll;
      R.jaw.rotation.x = U.damp(R.jaw.rotation.x, (st.vocal || 0) * 0.55 + this.uncanny * 0.35 + (st.eating ? Math.abs(Math.sin(t * 8)) * 0.3 : 0), 12, dt);
      // tail
      const wag = st.wag || 0, sp = this.breed.species;
      const tail = R.tail || [];
      const n = tail.length;
      for (let i = 0; i < n; i++) {
        const g = tail[i];
        let z;
        if (sp === 'dog') z = Math.sin(t * (3 + wag * 10) - i * 0.4) * (0.08 + wag * 0.45) * (i + 1) / n;
        else if (sp === 'cat') z = Math.sin(t * 1.1 - i * 0.6) * 0.25 * (i + 1) / n + (Math.sin(t * 7) > 0.95 ? Math.sin(t * 30) * 0.1 : 0);
        else z = Math.sin(t * 1.5 - i * 0.5) * 0.12 * (i + 1) / n;
        if (this.uncanny > 0.5) z *= 0.05;
        g.rotation.z = z;
        const droop = this.lieW * (i === 0 ? 0.9 : 0.05) + (sp === 'dog' && wag > 0.4 && i === 0 ? -0.5 : 0);
        g.rotation.x = g.userData.baseX + droop;
      }
      // ears twitch
      this.earT -= dt;
      if (this.earT < 0 && R.ears && R.ears.length) { const e = R.ears[(Math.random() * R.ears.length) | 0]; e.userData.tw = 0.25; this.earT = 2 + Math.random() * 6; }
      if (R.ears) R.ears.forEach(e => { e.userData.tw = U.damp(e.userData.tw || 0, 0, 10, dt); e.scale.setScalar(1 - (e.userData.tw || 0) * 0.15); });
      // interactive-activity poses (spin, roll over, paw, beg, bow, shake, lean, jump, head down)
      const X = st.x;
      R.body.rotation.y = X ? (X.spin || 0) + (X.shake ? Math.sin(t * 38 + 1) * 0.12 * X.shake : 0) : 0;
      if (X) {
        if (X.roll) { R.body.rotation.z += X.roll; R.body.position.y -= Math.abs(Math.sin(X.roll)) * D.legH * 0.75; }
        if (X.lean) { R.body.rotation.z += X.lean * 0.12; R.head.rotation.z += X.lean * 0.5; }
        if (X.shake) { R.body.rotation.z += Math.sin(t * 40) * 0.1 * X.shake; R.head.rotation.z += Math.sin(t * 40 + 2) * 0.2 * X.shake; }
        if (X.jump) R.body.position.y += X.jump * H * 0.6;
        if (X.headDown) { R.head.rotation.x += X.headDown * 0.9; R.neck.rotation.x += X.headDown * 0.5; }
        if (X.bow) R.body.rotation.x += X.bow * 0.35;
        if (X.beg) R.body.rotation.x -= X.beg * 0.2;
        if (X.paw || X.beg) {
          for (let i = 0; i < R.legs.length; i++) {
            const L = R.legs[i]; if (!L.front) continue;
            const w = X.beg || (L.side > 0 ? X.paw : 0); if (!w) continue;
            L.upper.rotation.x -= w * 1.3; L.knee.rotation.x += w * 0.9;
            L.paw.rotation.x = -(L.upper.rotation.x + L.knee.rotation.x) - R.body.rotation.x;
          }
        }
      }
    }

    animBird(dt, t, st) {
      const R = this.rig, s = this.P.bird.size;
      const speed = st.speed || 0;
      this.phase += dt * (3 + speed * 30);
      const hop = speed > 0.01 ? Math.abs(Math.sin(this.phase)) * s * 0.18 : 0;
      const fly = st.fly ? 1 : 0;
      R.body.position.y = s * 0.42 + hop + fly * s * 0.6;
      R.legs.forEach(l => { l.position.y = s * 0.22 + hop + fly * s * 0.6; });
      const la = this.lookAngles(st, 1.5, 0.7);
      const jerk = Math.floor(t * 1.4) !== this._jt ? (this._jt = Math.floor(t * 1.4), true) : false;
      if (jerk && !st.look) this._rnd = (Math.random() - 0.5) * 2;
      const tgt = st.look ? la[0] : (this._rnd || 0);
      this.lookYaw = U.damp(this.lookYaw, tgt, 18, dt);
      R.head.rotation.y = this.lookYaw;
      R.head.rotation.z = this.uncanny > 0.4 ? Math.sin(t * 0.4) * 1.3 * this.uncanny : (st.tilt || 0);
      R.head.position.y = s * 0.06 + Math.sin(t * 2.2) * s * 0.005;
      const flap = fly || st.flap ? Math.sin(t * 28) * 0.9 + 0.6 : 0;
      R.wings.forEach(w => { w.g.rotation.z = U.damp(w.g.rotation.z, -w.s * flap, 20, dt); });
      R.tailG.rotation.x = Math.sin(t * 3) * 0.06 + (st.wag || 0) * Math.sin(t * 12) * 0.2;
      const br = Math.sin(t * 4) * 0.02; R.body.scale.set(1 + br, 1 + br, 1);
    }

    animFish(dt, t, st) {
      const R = this.rig, sp = st.speed || 0;
      const f = 3 + sp * 60;
      this.phase += dt * f;
      R.tailFin.rotation.y = Math.sin(this.phase) * (0.25 + Math.min(0.4, sp * 4));
      R.body.rotation.y = Math.sin(this.phase - 1) * 0.06;
      R.pects.forEach(p => { p.g.rotation.y = p.s * (0.5 + Math.sin(t * 5 + p.s) * 0.3); });
      R.dorsal.rotation.z = Math.sin(t * 2) * 0.05;
      R.body.rotation.z = this.uncanny > 0.4 ? U.damp(R.body.rotation.z, 1.4, 1, dt) : U.damp(R.body.rotation.z, 0, 2, dt);
    }

    animSnake(dt, t, st) {
      const R = this.rig, u = this.snakeU, sp = st.speed || 0;
      const len = this.P.snake.len;
      this.phase += dt * (0.4 + sp * 12 / len);
      u.time.value = this.phase;
      u.amp.value = U.damp(u.amp.value, (sp > 0.005 ? 0.07 : 0.11) * len, 1, dt);
      const z = len * 0.5;
      const amp = u.amp.value * 0.25;
      R.head.position.x = Math.sin(z * u.freq.value + this.phase) * amp;
      R.head.rotation.y = Math.cos(z * u.freq.value + this.phase) * amp * u.freq.value * 0.8;
      const la = this.lookAngles(st, 0.8, 0.4);
      R.head.rotation.x = -la[1] * 0.5 - (this.uncanny > 0.4 ? 0.6 : 0);
      if (this.uncanny > 0.4) R.head.position.y = U.damp(R.head.position.y, 0.12, 1, dt); else R.head.position.y = U.damp(R.head.position.y, 0, 2, dt);
      const flick = (t % 3.2) < 0.35 ? Math.sin((t % 3.2) / 0.35 * PI) : 0;
      R.tongue.scale.z = 0.01 + flick;
    }

    setGhost(on) {
      if (on === this.ghost) return;
      this.ghost = on;
      if (!this.ghostMat) { this.ghostMat = new THREE.MeshStandardMaterial({ color: 0x0a0c12, emissive: 0x0c1424, transparent: true, opacity: 0.42, depthWrite: false, roughness: 1 }); this.mats.push(this.ghostMat); }
      this.root.traverse(o => {
        if (!o.isMesh) return;
        if (o.isInstancedMesh) { o.visible = !on; return; }
        if (this.eyeMats.indexOf(o.material) >= 0) return;
        if (on) { o.userData.orig = o.material; o.material = this.ghostMat; } else if (o.userData.orig) { o.material = o.userData.orig; }
        o.castShadow = !on && this.q.shadows > 0;
      });
    }

    dispose() {
      if (this.root.parent) this.root.parent.remove(this.root);
      this.geos.forEach(g => g.dispose());
      this.mats.forEach(m => m.dispose());
      this.maps.forEach(m => m.dispose());
      this.geos = []; this.mats = []; this.maps = [];
    }
  }

  K.Animal = Animal;
})(window.K);
