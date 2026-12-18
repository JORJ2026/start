// Night Keeper — procedural animal models (quadrupeds, birds, fish, snakes) with shell-textured fur
(function (NK) {
  'use strict';
  const U = NK.U, T = NK.Tex;
  const M = {};

  // ---------- geometry helpers ----------
  M.ellipsoid = function (a, b, c, ws, hs, alongZ) {
    const g = new THREE.SphereGeometry(1, ws, hs);
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      p.setXYZ(i, x * a, y * b, z * c);
      const nx = x / a, ny = y / b, nz = z / c, l = Math.hypot(nx, ny, nz) || 1;
      n.setXYZ(i, nx / l, ny / l, nz / l);
    }
    if (alongZ) { g.rotateX(Math.PI / 2); }
    return g;
  };
  M.merge = function (list) { // list of BufferGeometry (indexed, pos/normal/uv), already transformed
    let vCount = 0, iCount = 0; list.forEach(g => { vCount += g.attributes.position.count; iCount += g.index ? g.index.count : g.attributes.position.count; });
    const pos = new Float32Array(vCount * 3), nor = new Float32Array(vCount * 3), uv = new Float32Array(vCount * 2), idx = new Uint32Array(iCount);
    let vo = 0, io = 0;
    list.forEach(g => {
      pos.set(g.attributes.position.array, vo * 3); nor.set(g.attributes.normal.array, vo * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, vo * 2);
      if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i++) idx[io + i] = a[i] + vo; io += a.length; }
      else { for (let i = 0; i < g.attributes.position.count; i++) idx[io + i] = vo + i; io += g.attributes.position.count; }
      vo += g.attributes.position.count;
    });
    const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    m.setIndex(new THREE.BufferAttribute(idx, 1)); m.computeBoundingSphere(); return m;
  };
  function placed(geo, x, y, z, rx, ry, rz) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)), new THREE.Vector3(1, 1, 1));
    return geo.applyMatrix4(m);
  }
  function cylBetween(r1, r2, len, segs) { const g = new THREE.CylinderGeometry(r2, r1, len, segs, 1); g.translate(0, -len / 2, 0); return g; } // hangs down from origin
  function mesh(geo, mat, opts) { const m = new THREE.Mesh(geo, mat); if (opts && opts.shadow) { m.castShadow = true; m.receiveShadow = true; } return m; }

  // ---------- materials ----------
  function furMat(tex, coat) {
    const hairless = coat === 'hairless';
    return new THREE.MeshStandardMaterial({ map: tex.map, bumpMap: tex.bump, bumpScale: hairless ? 0.004 : 0.012, roughness: hairless ? 0.55 : 0.92, metalness: 0 });
  }
  function shellMats(tex, layers, furLen, strandTex) {
    const mats = [];
    for (let i = 0; i < layers; i++) {
      const f = (i + 1) / layers;
      const m = new THREE.MeshStandardMaterial({ map: tex.map, alphaMap: strandTex, alphaTest: 0.25 + f * 0.7, roughness: 1, metalness: 0 });
      m.color.setScalar(0.55 + 0.5 * f);
      const off = furLen * f, droop = furLen * 0.35 * f * f;
      m.onBeforeCompile = (sh) => {
        sh.uniforms.shellOffset = { value: off }; sh.uniforms.shellDroop = { value: droop };
        sh.vertexShader = 'uniform float shellOffset;\nuniform float shellDroop;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += normal * shellOffset; transformed.y -= shellDroop;');
      };
      m.customProgramCacheKey = () => 'nkshell';
      mats.push(m);
    }
    return mats;
  }
  function addShells(meshObj, mats, rec) {
    mats.forEach(mat => { const s = new THREE.Mesh(meshObj.geometry, mat); s.renderOrder = 1; meshObj.add(s); rec.push(s); });
  }
  function eyeMat(iris, pupil, shine, size) {
    return new THREE.MeshStandardMaterial({ map: T.eye(iris, pupil, size), roughness: 0.04, metalness: 0.1, emissive: new THREE.Color(shine), emissiveIntensity: 0 });
  }
  const NOSE_DARK = () => new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.35 });
  const NOSE_PINK = () => new THREE.MeshStandardMaterial({ color: 0xc98a86, roughness: 0.4 });
  const PINK = () => new THREE.MeshStandardMaterial({ color: 0xd99a92, roughness: 0.6 });
  const CLAW = () => new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.5 });

  // ---------- quadruped species params ----------
  const Q = {
    cat: { bl: .46, bh: .115, bw: .1, ll: .2, lr: .024, hr: .066, sl: .026, sr: .03, nk: .07, ear: 'point', es: .045, tail: 'thin', tl: .32, tr: .017, pupil: 'slit', eyeR: .0165, spread: .34, fur: .012 },
    dog: { bl: .72, bh: .16, bw: .14, ll: .34, lr: .042, hr: .095, sl: .1, sr: .05, nk: .14, ear: 'floppy', es: .08, tail: 'straight', tl: .32, tr: .028, pupil: 'round', eyeR: .018, spread: .32, fur: .016 },
    raccoon: { bl: .55, bh: .16, bw: .15, ll: .15, lr: .04, hr: .085, sl: .07, sr: .033, nk: .05, ear: 'round', es: .04, tail: 'ringed', tl: .3, tr: .045, pupil: 'dark', eyeR: .015, spread: .45, fur: .03, mask: true },
    weasel: { bl: .4, bh: .048, bw: .05, ll: .055, lr: .017, hr: .038, sl: .03, sr: .021, nk: .07, ear: 'round', es: .018, tail: 'thin', tl: .17, tr: .015, pupil: 'dark', eyeR: .0085, spread: .55, fur: .006 },
    opossum: { bl: .45, bh: .12, bw: .11, ll: .1, lr: .03, hr: .064, sl: .1, sr: .03, nk: .04, ear: 'roundbig', es: .035, tail: 'bald', tl: .35, tr: .017, pupil: 'dark', eyeR: .012, spread: .55, fur: .02, whiteFace: true },
    deer: { bl: .9, bh: .2, bw: .16, ll: .6, lr: .027, hr: .08, sl: .14, sr: .042, nk: .34, neckUp: true, ear: 'oval', es: .12, tail: 'short', tl: .12, tr: .04, pupil: 'horiz', eyeR: .021, spread: 1.0, fur: .006, hooves: true },
    squirrel: { bl: .2, bh: .06, bw: .058, ll: .07, lr: .014, hr: .04, sl: .024, sr: .02, nk: .03, ear: 'point', es: .02, tail: 'bushyup', tl: .26, tr: .045, pupil: 'dark', eyeR: .011, spread: .95, fur: .008 },
    mouse: { bl: .08, bh: .026, bw: .026, ll: .016, lr: .006, hr: .02, sl: .02, sr: .01, nk: .006, ear: 'roundbig', es: .017, tail: 'bald', tl: .09, tr: .0035, pupil: 'dark', eyeR: .0062, spread: .95, fur: .002 },
    rat: { bl: .2, bh: .05, bw: .05, ll: .03, lr: .01, hr: .036, sl: .04, sr: .018, nk: .014, ear: 'round', es: .022, tail: 'bald', tl: .2, tr: .008, pupil: 'dark', eyeR: .0088, spread: .95, fur: .004 },
    hamster: { bl: .13, bh: .058, bw: .065, ll: .014, lr: .01, hr: .045, sl: .014, sr: .022, nk: 0, ear: 'round', es: .014, tail: 'none', pupil: 'dark', eyeR: .0088, spread: .8, fur: .007, chubby: true },
    chinchilla: { bl: .24, bh: .1, bw: .1, ll: .035, lr: .015, hr: .058, sl: .02, sr: .026, nk: 0, ear: 'roundbig', es: .045, tail: 'bushy', tl: .15, tr: .03, pupil: 'dark', eyeR: .0125, spread: .8, fur: .014, chubby: true }
  };
  const COAT_FUR = { short: 0.6, long: 1.6, double: 1.4, rex: 0.4, wire: 0.9, curly: 1.2, hairless: 0 };
  const DOG_SNOUT = { flat: .025, short: .055, med: .1, long: .15 };

  M.build = function (breed, gfx, opts) {
    opts = opts || {};
    const sp = breed.species;
    if (sp === 'bird') return buildBird(breed, gfx);
    if (sp === 'fish') return buildFish(breed, gfx);
    if (sp === 'snake') return buildSnake(breed, gfx);
    return buildQuad(breed, gfx, opts);
  };

  function buildQuad(breed, gfx, opts) {
    const sp = breed.species; const P = Object.assign({}, Q[sp]);
    const F = breed.flags || [];
    const segs = Math.max(8, gfx.segs), hs = Math.max(6, segs * 0.75 | 0);
    const shadow = gfx.shadows;
    // ---- breed modifiers ----
    if (sp === 'dog') {
      P.sl = DOG_SNOUT[breed.snout] || .1; P.ear = breed.ears; P.tail = breed.tail;
      if (breed.snout === 'flat') { P.hr *= 1.12; P.sr = .055; }
      if (breed.snout === 'long') { P.hr *= 0.92; P.sr = .04; }
      if (['t'].includes(breed.sizeClass)) { P.hr *= 1.35; P.eyeR *= 1.35; P.ll *= 0.95; }
      if (/Greyhound|Whippet|Saluki|Borzoi|Afghan|Deerhound|Wolfhound/.test(breed.name)) { P.bw *= 0.75; P.bh *= 0.9; P.ll *= 1.15; P.lr *= 0.75; }
      if (/Mastiff|Bulldog|Bordeaux|Corso|Rottweiler|Newfoundland|Saint|Chow|Shar-Pei|Bernese|Pyrenees|Leonberger/.test(breed.name)) { P.bw *= 1.25; P.lr *= 1.2; P.hr *= 1.12; }
    }
    if (sp === 'cat') { if (F.includes('flat')) { P.sl = .008; P.hr *= 1.08; } if (F.includes('round')) { P.hr *= 1.08; P.bw *= 1.08; } if (F.includes('ears')) P.es *= 1.35; }
    if (breed.dumbo) { P.ear = 'dumbo'; P.es *= 1.3; }
    if (F.includes('short')) { P.ll *= 0.48; P.bl *= 1.12; }
    if (F.includes('bob')) P.tail = 'bob';
    if (F.includes('manx')) P.tail = 'none';
    if (breed.coat === 'long' && sp === 'cat') { P.tail = 'plume'; }
    const coat = breed.coat;
    const furLen = gfx.fur > 0 && coat !== 'hairless' ? P.fur * (COAT_FUR[coat] || 1) * (sp === 'dog' ? 1.2 : 1) : 0;

    // ---- textures & materials ----
    const ts = gfx.tex;
    const spec = { coat, pattern: breed.pattern, base: breed.base, sec: breed.sec, seed: breed.id, flags: F };
    const tBody = T.coat(spec, 'body', ts);
    const tSec = T.coat(spec, 'sec', Math.max(128, ts >> 1));
    const tBase = T.coat(spec, 'base', Math.max(128, ts >> 1));
    const tBelly = T.coat(spec, 'belly', Math.max(128, ts >> 1));
    let mBody = furMat(tBody, coat); const mSec = furMat(tSec, coat), mBase = furMat(tBase, coat), mBelly = furMat(tBelly, coat);
    const pat = breed.pattern;
    const whiteish = U.mix(U.col('white'), U.col(breed.base), 0.08);
    const tWhite = T.coat({ coat, pattern: 'solid', base: whiteish, sec: whiteish, seed: breed.id + 'w' }, 'base', Math.max(128, ts >> 1));
    const mWhite = furMat(tWhite, coat);
    // part material choice
    let mHead = mBase, mSnout = mBase, mEar = mBase, mLegLow = mBase, mPaw = mBase, mTail = mBody, mLegUp = mBase;
    if (pat === 'point') { mEar = mSec; mSnout = mSec; mLegLow = mSec; mPaw = F.includes('mittens') ? mWhite : mSec; mTail = mSec; mHead = mBase; }
    else if (pat === 'mask') { mSnout = mSec; mEar = sp === 'dog' ? mSec : mBase; }
    else if (pat === 'tanpoint') { mSnout = mSec; mLegLow = mSec; mPaw = mSec; mHead = mBase; }
    else if (pat === 'van') { mBody = mWhite; mHead = mWhite; mEar = mSec; mTail = mSec; mLegUp = mWhite; mLegLow = mWhite; mPaw = mWhite; mSnout = mWhite; }
    else if (pat === 'bicolor' || pat === 'tricolor' || pat === 'calico' || pat === 'pied') { mLegLow = mWhite; mPaw = mWhite; mSnout = mWhite; mHead = pat === 'tricolor' ? mSec.map ? mBase : mBase : mBase; }
    else if (pat === 'saddle') { mHead = mBase; mLegUp = mBase; }
    else if (pat === 'belly' || pat === 'opossum' || pat === 'fawn') { mSnout = mBelly; }
    else if (pat === 'tabby' || pat === 'spotted' || pat === 'ticked' || pat === 'brindle' || pat === 'roan' || pat === 'merle' || pat === 'harlequin' || pat === 'tortie' || pat === 'marbled' || pat === 'raccoon') { mHead = mBody; mLegUp = mBody; mLegLow = mBody; }
    if (P.whiteFace) { mSnout = mWhite; mHead = mWhite; mEar = new THREE.MeshStandardMaterial({ color: 0x1a1614, roughness: 0.6 }); }
    if (sp === 'raccoon' && pat === 'raccoon') { mPaw = new THREE.MeshStandardMaterial({ color: 0x2a2624, roughness: 0.7 }); }
    if (F.includes('mittens') && pat !== 'point') mPaw = mWhite;
    const mTailBald = PINK(); mTailBald.roughness = 0.5;
    const mClaw = CLAW();
    const noseMat = (coat === 'hairless' || ['mouse', 'rat', 'hamster'].includes(sp) || (breed.base === 'white' && sp !== 'dog') || breed.base === 'albino') ? NOSE_PINK() : NOSE_DARK();

    const root = new THREE.Group(); root.name = breed.name;
    const shellRec = []; const strands = gfx.fur ? T.strands(Math.max(256, Math.min(1024, ts))) : null;
    const layers = gfx.fur ? Math.max(2, Math.round(gfx.fur * (coat === 'long' || coat === 'double' ? 1 : 0.6))) : 0;
    const shBody = furLen && layers ? shellMats(tBody, layers, furLen, strands) : null;
    const shBase = furLen && layers ? shellMats(tBase, layers, furLen, strands) : null;
    const shTail = furLen && layers ? shellMats(mTail === mSec ? tSec : tBody, layers, furLen * (P.tail === 'bushy' || P.tail === 'bushyup' || P.tail === 'ringed' || P.tail === 'plume' ? 1.6 : 1), strands) : null;

    // ---- dims ----
    const bodyY = P.ll + P.bh * 0.55;
    const body = new THREE.Group(); body.position.y = bodyY; root.add(body);
    const ch = P.chubby ? 1.25 : 1;
    // torso (merged ellipsoids: belly, chest, hips)
    const torsoGeo = M.merge([
      M.ellipsoid(P.bw * ch, P.bh * ch, P.bl * 0.5, segs, hs),
      placed(M.ellipsoid(P.bw * 1.05 * ch, P.bh * 1.08 * ch, P.bl * 0.24, segs, hs), 0, P.bh * 0.08, P.bl * 0.27),
      placed(M.ellipsoid(P.bw * 1.02 * ch, P.bh * 1.02 * ch, P.bl * 0.22, segs, hs), 0, P.bh * 0.05, -P.bl * 0.28)
    ]);
    const torso = mesh(torsoGeo, mBody, { shadow }); body.add(torso);
    if (shBody) addShells(torso, shBody, shellRec);

    // ---- head & neck ----
    const head = new THREE.Group();
    const neckBase = new THREE.Vector3(0, P.bh * 0.35, P.bl * 0.38);
    let headPos;
    if (P.neckUp) headPos = new THREE.Vector3(0, P.bh * 0.4 + P.nk * 0.95, P.bl * 0.5 + P.nk * 0.35);
    else headPos = new THREE.Vector3(0, P.bh * 0.55 + P.nk * 0.4 + (P.nk === 0 ? -P.bh * 0.3 : 0), P.bl * 0.5 + P.hr * 0.5 + P.nk * 0.5);
    if (P.nk > 0) {
      const dir = headPos.clone().sub(neckBase); const len = dir.length();
      const nr = Math.min(P.bw, P.bh) * (P.neckUp ? 0.42 : 0.75);
      const ng = new THREE.CylinderGeometry(nr * 0.85, nr, len * 1.15, Math.max(8, segs >> 1), 1);
      const neck = mesh(ng, mHead === mWhite ? mBase : mHead === mBody ? mBody : mBase, { shadow });
      neck.position.copy(neckBase).add(headPos).multiplyScalar(0.5);
      neck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      body.add(neck);
      if (shBase) addShells(neck, mHead === mBody ? shBody : shBase, shellRec);
    }
    head.position.copy(headPos); body.add(head);
    const skullGeo = P.chubby ? M.ellipsoid(P.hr * 1.15, P.hr, P.hr * 1.0, segs, hs) : M.merge([
      M.ellipsoid(P.hr, P.hr * 0.9, P.hr * 1.02, segs, hs),
      placed(M.ellipsoid(P.hr * 0.55, P.hr * 0.5, P.hr * 0.55, Math.max(8, segs >> 1), hs >> 1), P.hr * 0.48, -P.hr * 0.3, P.hr * 0.25),
      placed(M.ellipsoid(P.hr * 0.55, P.hr * 0.5, P.hr * 0.55, Math.max(8, segs >> 1), hs >> 1), -P.hr * 0.48, -P.hr * 0.3, P.hr * 0.25)
    ]);
    const skull = mesh(skullGeo, mHead, { shadow }); head.add(skull);
    if (shBase) addShells(skull, mHead === mBody ? shBody : shBase, shellRec);
    // snout / muzzle
    const sLen = Math.max(P.sl, P.sr * 0.6);
    const snout = mesh(M.ellipsoid(P.sr, P.sr * 0.78, sLen, segs >> 1 | 0, hs >> 1 | 0), mSnout, { shadow });
    snout.position.set(0, -P.hr * 0.28, P.hr * 0.78 + sLen * 0.55); head.add(snout);
    // jaw
    const jaw = mesh(M.ellipsoid(P.sr * 0.8, P.sr * 0.4, sLen * 0.85, segs >> 1 | 0, hs >> 1 | 0), mSnout, { shadow });
    jaw.position.set(0, -P.hr * 0.5, P.hr * 0.72 + sLen * 0.45); head.add(jaw);
    const nose = mesh(M.ellipsoid(P.sr * 0.42, P.sr * 0.3, P.sr * 0.25, 10, 8), noseMat);
    nose.position.set(0, -P.hr * 0.18, P.hr * 0.78 + sLen * 1.5); head.add(nose);
    if (F.includes('beard')) { const beard = mesh(M.ellipsoid(P.sr * 1.05, P.sr * 0.9, sLen * 0.7, 10, 8), mSec === mBase ? mBelly : mBelly); beard.position.set(0, -P.hr * 0.6, P.hr * 0.8 + sLen * 0.6); head.add(beard); }
    // raccoon mask
    if (P.mask && breed.pattern === 'raccoon') {
      const mk = mesh(M.ellipsoid(P.hr * 0.92, P.hr * 0.28, P.hr * 0.5, segs, hs), new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.8 }));
      mk.position.set(0, P.hr * 0.12, P.hr * 0.62); head.add(mk);
    }
    // eyes
    const eyes = [];
    const pupil = P.pupil;
    const shine = NK.Breeds.SPECIES[breed.species].shine;
    const irisL = breed.eye, irisR = F.includes('oddeye') ? '#4d8fd6' : breed.eye;
    [-1, 1].forEach((s, i) => {
      const a = P.spread * s;
      const e = mesh(new THREE.SphereGeometry(P.eyeR, 20, 14), eyeMat(i ? irisR : irisL, pupil, shine, 256));
      const r = P.hr * 0.86;
      e.position.set(Math.sin(a) * r, P.hr * 0.18, Math.cos(a) * r);
      e.rotation.y = a; head.add(e); eyes.push(e);
      // brow ridge / lid to seat the eye
      const lid = mesh(M.ellipsoid(P.eyeR * 1.25, P.eyeR * 0.5, P.eyeR * 1.1, 12, 8), mHead === mWhite ? mWhite : mHead);
      lid.position.copy(e.position).add(new THREE.Vector3(0, P.eyeR * 0.75, 0)); lid.rotation.y = a; head.add(lid);
    });
    // ears
    const ears = [];
    const inner = PINK();
    [-1, 1].forEach(s => {
      const g = new THREE.Group(); const es = P.es; let m;
      const ex = s * P.hr * 0.55, ey = P.hr * 0.72, ez = -P.hr * 0.05;
      g.position.set(ex, ey, ez); head.add(g);
      switch (P.ear) {
        case 'point': case 'small': case 'semi': case 'bat': case 'butterfly': case 'erect': {
          const big = P.ear === 'bat' ? 1.35 : P.ear === 'butterfly' ? 1.5 : P.ear === 'small' ? 0.55 : 1;
          const cg = new THREE.ConeGeometry(es * 0.5 * big, es * 1.25 * big, 4, 1); cg.translate(0, es * 0.6 * big, 0); cg.scale(1, 1, 0.45);
          m = mesh(cg, mEar, { shadow }); g.add(m);
          const ig = new THREE.ConeGeometry(es * 0.36 * big, es * 0.95 * big, 4, 1); ig.translate(0, es * 0.5 * big, 0); ig.scale(1, 1, 0.3);
          const im = mesh(ig, inner); im.position.z = es * 0.06; g.add(im);
          g.rotation.z = -s * (P.ear === 'butterfly' ? 0.7 : 0.25); g.rotation.x = -0.1;
          if (P.ear === 'semi') { m.scale.y = 0.75; g.rotation.x = 0.5; }
          if (F.includes('fold')) { g.rotation.x = 1.3; g.scale.setScalar(0.65); g.position.y -= es * 0.2; }
          if (F.includes('curl')) { g.rotation.x = -0.9; }
          if (F.includes('tufts')) { const tf = mesh(new THREE.ConeGeometry(es * 0.07, es * 0.6, 4), mSec); tf.position.y = es * 1.4; g.add(tf); }
          break;
        }
        case 'round': case 'roundbig': case 'oval': case 'dumbo': {
          const big = P.ear === 'roundbig' ? 1.25 : 1;
          const eg = P.ear === 'oval' ? M.ellipsoid(es * 0.38, es * 0.75, es * 0.1, 14, 10) : M.ellipsoid(es * 0.55 * big, es * 0.55 * big, es * 0.12, 14, 10);
          eg.translate(0, P.ear === 'oval' ? es * 0.65 : es * 0.35, 0);
          m = mesh(eg, mEar, { shadow }); g.add(m);
          const ig = P.ear === 'oval' ? M.ellipsoid(es * 0.28, es * 0.6, es * 0.06, 12, 8) : M.ellipsoid(es * 0.4 * big, es * 0.4 * big, es * 0.06, 12, 8);
          ig.translate(0, P.ear === 'oval' ? es * 0.65 : es * 0.35, es * 0.06); const im = mesh(ig, inner); g.add(im);
          g.rotation.z = -s * (P.ear === 'oval' ? 1.0 : P.ear === 'dumbo' ? 1.4 : 0.35);
          if (P.ear === 'dumbo') g.position.y -= es * 0.3;
          break;
        }
        case 'floppy': case 'longfloppy': case 'rose': default: {
          const long = P.ear === 'longfloppy' ? 1.9 : P.ear === 'rose' ? 0.55 : 1;
          const eg = M.ellipsoid(es * 0.12, es * 0.55 * long, es * 0.38, 12, 10); eg.translate(0, -es * 0.45 * long, 0);
          m = mesh(eg, mEar, { shadow }); g.add(m);
          g.position.x = s * P.hr * 0.82; g.position.y = P.hr * 0.45;
          g.rotation.z = s * (P.ear === 'rose' ? -1.2 : 0.18); if (P.ear === 'rose') g.rotation.x = 0.8;
          if (shBase && coat === 'long') addShells(m, shBase, shellRec);
        }
      }
      ears.push(g);
    });
    // antlers
    if (breed.antlers) {
      const am = new THREE.MeshStandardMaterial({ color: 0x8a7458, roughness: 0.8 });
      [-1, 1].forEach(s => {
        const ag = new THREE.Group(); ag.position.set(s * P.hr * 0.3, P.hr * 0.8, 0); ag.rotation.z = -s * 0.35; head.add(ag);
        const scale = breed.antlers === 'big' ? 1.8 : breed.antlers === 'small' ? 0.35 : 1.1;
        const beam = mesh(new THREE.CylinderGeometry(0.008 * scale, 0.014 * scale, 0.32 * scale, 6), am, { shadow }); beam.position.y = 0.15 * scale; beam.rotation.x = -0.4; ag.add(beam);
        for (let k = 0; k < (breed.antlers === 'small' ? 0 : 4); k++) { const tine = mesh(new THREE.ConeGeometry(0.006 * scale, 0.12 * scale, 5), am); tine.position.set(0, 0.06 * scale + k * 0.07 * scale, -0.04 * scale * k); tine.rotation.x = 0.6; ag.add(tine); }
        if (breed.antlers === 'palmate') { const palm = mesh(M.ellipsoid(0.05, 0.09, 0.012, 10, 8), am); palm.position.set(0, 0.3, -0.08); palm.rotation.x = -0.6; ag.add(palm); }
      });
    }

    // ---- legs ----
    const legs = [];
    const hipY = P.bh * 0.1; const pivotH = bodyY + hipY; // distance pivot → ground
    const upLen = pivotH * 0.52, lowLen = pivotH * 0.48;
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz], idx) => {
      const hip = new THREE.Group(); hip.position.set(sx * P.bw * 0.6 * (P.chubby ? 1.15 : 1), hipY, sz * P.bl * 0.34); body.add(hip);
      const front = sz > 0; const thick = front ? 1 : 1.25;
      const up = mesh(cylBetween(P.lr * 1.35 * thick, P.lr * 1.0, upLen, Math.max(8, segs >> 2)), mLegUp, { shadow }); hip.add(up);
      if (!front) { const haunch = mesh(M.ellipsoid(P.lr * 1.7, upLen * 0.6, P.lr * 2.2, 12, 10), mLegUp, { shadow }); haunch.position.y = -upLen * 0.2; hip.add(haunch); if (shBody && mLegUp === mBody) addShells(haunch, shBody, shellRec); }
      if (shBase && furLen) addShells(up, mLegUp === mBody ? shBody : shBase, shellRec);
      const knee = new THREE.Group(); knee.position.y = -upLen; hip.add(knee);
      const low = mesh(cylBetween(P.lr * 0.95, P.lr * 0.78, lowLen, Math.max(6, segs >> 2)), mLegLow, { shadow }); knee.add(low);
      let paw;
      if (P.hooves) { paw = mesh(new THREE.CylinderGeometry(P.lr * 0.8, P.lr * 1.0, P.lr * 1.4, 8), new THREE.MeshStandardMaterial({ color: 0x1c1814, roughness: 0.45 })); paw.position.y = -lowLen + P.lr * 0.5; }
      else { paw = mesh(M.ellipsoid(P.lr * 1.25, P.lr * 0.7, P.lr * 1.6, 12, 8), mPaw, { shadow }); paw.position.set(0, -lowLen + P.lr * 0.45, P.lr * 0.5); }
      knee.add(paw);
      if (!P.hooves && P.lr > 0.012) for (let c = -1; c <= 1; c++) { const cl = mesh(new THREE.ConeGeometry(P.lr * 0.12, P.lr * 0.5, 5), mClaw); cl.rotation.x = Math.PI / 2 + 0.4; cl.position.set(c * P.lr * 0.55, -lowLen + P.lr * 0.15, P.lr * 1.95); knee.add(cl); }
      legs.push({ hip, knee, front, side: sx });
    });

    // ---- tail ----
    const tail = [];
    if (P.tail !== 'none') {
      const t = P.tail; let n = t === 'bob' ? 2 : t === 'short' ? 2 : 9; let len = P.tl; let r = P.tr;
      if (t === 'bob') { len = P.tl * 0.18; r *= 1.3; }
      if (t === 'bushy' || t === 'bushyup' || t === 'plume') r *= 1.0;
      if (t === 'feather' || t === 'plume') r *= 1.25;
      const segLen = len / n;
      let parent = body; const base = new THREE.Group(); base.position.set(0, P.bh * 0.45, -P.bl * 0.48); body.add(base); parent = base;
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x1a1816, roughness: 0.9 });
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group(); if (i > 0) g.position.z = -segLen; parent.add(g);
        const f = 1 - i / n * (t === 'bushy' || t === 'bushyup' || t === 'ringed' ? 0.25 : 0.7);
        let gm;
        if (t === 'bushy' || t === 'bushyup' || t === 'ringed' || t === 'plume' || t === 'feather') gm = M.ellipsoid(r * f * (t === 'feather' ? 0.8 : 1), r * f * (t === 'feather' ? 1.3 : 1), segLen * 0.75, Math.max(8, segs >> 1), Math.max(6, hs >> 1));
        else { gm = new THREE.CylinderGeometry(r * f * 0.85, r * f, segLen * 1.08, Math.max(6, segs >> 2)); gm.rotateX(Math.PI / 2); }
        gm.translate(0, 0, -segLen * 0.5);
        let mt = t === 'bald' ? mTailBald : (t === 'ringed' && i % 2 === 1) ? ringMat : mTail;
        if (breed.tailTip && i >= n - 2) mt = new THREE.MeshStandardMaterial({ color: 0x151313, roughness: 0.9 });
        if (sp === 'deer' && t === 'short') mt = mWhite;
        const m = mesh(gm, mt, { shadow }); g.add(m);
        if (shTail && t !== 'bald' && mt !== ringMat) addShells(m, shTail, shellRec);
        tail.push(g); parent = g;
      }
      // default curvature
      base.rotation.x = t === 'bushyup' ? 1.4 : t === 'curl' ? 1.3 : t === 'short' || t === 'bob' ? 0.6 : 0.35;
      tail.forEach((g, i) => { if (i === 0) return; g.rotation.x = t === 'bushyup' ? -0.32 : t === 'curl' ? 0.38 : t === 'thin' || t === 'plume' || t === 'bald' ? -0.12 : t === 'ringed' ? -0.05 : -0.08; });
      tail.base = base;
    }
    const scale = breed.size || 1;
    root.scale.setScalar(scale);
    root.traverse(o => { if (o.isMesh && o.material && o.material.alphaTest) o.castShadow = false; });
    const height = (bodyY + headPos.y + P.hr) * scale;
    return { kind: 'quad', root, body, head, legs, tail, ears, eyes, jaw, P, bodyY, scale, height, length: (P.bl + P.hr * 2 + P.nk) * scale, shells: shellRec, species: sp };
  }

  // ---------------------------------------------------------------- BIRD
  function buildBird(breed, gfx) {
    const s = breed.bsize || 1; const segs = Math.max(8, gfx.segs); const hs = Math.max(6, segs * 0.75 | 0); const shadow = gfx.shadows;
    const ts = gfx.tex;
    const tb = T.scales({ pattern: breed.pattern === 'owl' ? 'spotted' : 'solid', base: breed.belly || breed.base, sec: breed.sec, seed: breed.id }, ts >> 1, 'feather');
    const tw = T.scales({ pattern: breed.pattern === 'budgie' ? 'tabby' : 'solid', base: breed.wing || breed.base, sec: 'black', seed: breed.id + 'w' }, ts >> 1, 'feather');
    const th = T.scales({ pattern: breed.pattern === 'budgie' ? 'tabby' : 'solid', base: breed.head || breed.base, sec: breed.pattern === 'budgie' ? 'black' : breed.head || breed.base, seed: breed.id + 'h' }, ts >> 2, 'feather');
    const mB = new THREE.MeshStandardMaterial({ map: tb.map, bumpMap: tb.bump, bumpScale: 0.004, roughness: 0.8 });
    const mW = new THREE.MeshStandardMaterial({ map: tw.map, bumpMap: tw.bump, bumpScale: 0.004, roughness: 0.75 });
    const mH = new THREE.MeshStandardMaterial({ map: th.map, bumpMap: th.bump, bumpScale: 0.003, roughness: 0.8 });
    const mBeak = new THREE.MeshStandardMaterial({ color: new THREE.Color(breed.beakCol || '#d0b080'), roughness: 0.35 });
    const mLeg = new THREE.MeshStandardMaterial({ color: 0x6a5a50, roughness: 0.6 });
    const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
    const legH = 0.03 * s; body.position.y = legH + 0.045 * s;
    const torso = mesh(M.ellipsoid(0.04 * s, 0.05 * s, 0.065 * s, segs, hs), mB, { shadow }); body.add(torso);
    body.rotation.x = -0.55;
    if (breed.rump) { const r = mesh(M.ellipsoid(0.03 * s, 0.03 * s, 0.03 * s, 10, 8), new THREE.MeshStandardMaterial({ color: U.col(breed.rump), roughness: .8 })); r.position.set(0, 0.0, -0.05 * s); body.add(r); }
    const head = new THREE.Group(); head.position.set(0, 0.035 * s, 0.06 * s); body.add(head);
    const hr = (breed.owl ? 0.042 : 0.03) * s;
    const sk = mesh(M.ellipsoid(hr, hr * 0.95, hr, segs, hs), mH, { shadow }); head.add(sk); head.rotation.x = 0.55;
    if (breed.owl) { const disc = mesh(M.ellipsoid(hr * 0.95, hr * 0.9, hr * 0.3, segs, hs), new THREE.MeshStandardMaterial({ color: 0xf2ece0, roughness: 0.85 })); disc.position.z = hr * 0.65; head.add(disc); }
    // beak
    let beak;
    if (breed.beak === 'hook') { const bg = new THREE.ConeGeometry(hr * 0.35, hr * 0.8, 10); bg.rotateX(Math.PI / 2 + 0.6); beak = mesh(bg, mBeak); beak.position.set(0, -hr * 0.2, hr * 1.05); const lower = mesh(M.ellipsoid(hr * 0.25, hr * 0.15, hr * 0.25, 8, 6), mBeak); lower.position.set(0, -hr * 0.45, hr * 0.85); head.add(lower); }
    else if (breed.beak === 'straight') { const bg = new THREE.ConeGeometry(hr * 0.3, hr * 1.6, 10); bg.rotateX(Math.PI / 2); beak = mesh(bg, mBeak); beak.position.set(0, -hr * 0.05, hr * 1.5); }
    else { const bg = new THREE.ConeGeometry(hr * 0.28, hr * 0.6, 10); bg.rotateX(Math.PI / 2); beak = mesh(bg, mBeak); beak.position.set(0, -hr * 0.1, hr * 1.1); }
    head.add(beak);
    if (breed.cheek) [-1, 1].forEach(sx => { const c = mesh(M.ellipsoid(hr * 0.3, hr * 0.3, hr * 0.12, 10, 8), new THREE.MeshStandardMaterial({ color: U.col(breed.cheek), roughness: .7 })); c.position.set(sx * hr * 0.75, -hr * 0.15, hr * 0.45); c.rotation.y = sx * 0.9; head.add(c); });
    if (breed.crest) for (let i = 0; i < 5; i++) { const c = mesh(new THREE.ConeGeometry(hr * 0.06, hr * 1.4, 5), mH); c.position.set((i - 2) * hr * 0.08, hr * 1.2, -hr * 0.1); c.rotation.x = -0.5 - i * 0.05; head.add(c); }
    const eyes = [];
    const spread = breed.owl ? 0.35 : 1.1;
    [-1, 1].forEach(sx => {
      const e = mesh(new THREE.SphereGeometry(hr * (breed.owl ? 0.26 : 0.2), 16, 12), eyeMat(breed.eye || '#100c08', breed.owl ? 'dark' : 'round', '#ffffff', 128));
      e.position.set(Math.sin(spread * sx) * hr * 0.86, hr * 0.15, Math.cos(spread * sx) * hr * 0.86); e.rotation.y = spread * sx; head.add(e); eyes.push(e);
    });
    const wings = [];
    [-1, 1].forEach(sx => {
      const g = new THREE.Group(); g.position.set(sx * 0.036 * s, 0.015 * s, 0.01 * s); body.add(g);
      const wg = M.ellipsoid(0.008 * s, 0.035 * s, 0.07 * s, segs >> 1, hs >> 1); wg.translate(0, -0.005 * s, -0.035 * s);
      const w = mesh(wg, mW, { shadow }); g.add(w); g.rotation.z = sx * 0.08; wings.push(g);
    });
    const tail = [];
    const tg = new THREE.Group(); tg.position.set(0, -0.01 * s, -0.06 * s); body.add(tg);
    const tlen = (breed.longTail ? 0.24 : breed.owl ? 0.05 : 0.09) * s;
    const tailGeo = M.ellipsoid(0.022 * s, 0.006 * s, tlen * 0.5, 10, 8); tailGeo.translate(0, 0, -tlen * 0.5);
    const tm = mesh(tailGeo, breed.tailCol ? new THREE.MeshStandardMaterial({ color: U.col(breed.tailCol), roughness: .8 }) : mW, { shadow }); tg.add(tm); tg.rotation.x = 0.35; tail.push(tg);
    const legs = [];
    [-1, 1].forEach(sx => {
      const hip = new THREE.Group(); hip.position.set(sx * 0.014 * s, legH + 0.012 * s, 0.005 * s); root.add(hip);
      const lg = mesh(cylBetween(0.004 * s, 0.003 * s, legH + 0.012 * s, 6), mLeg); hip.add(lg);
      for (let k = -1; k <= 1; k++) { const toe = mesh(new THREE.CylinderGeometry(0.0018 * s, 0.0018 * s, 0.018 * s, 5), mLeg); toe.rotation.x = Math.PI / 2; toe.rotation.y = k * 0.4; toe.position.set(k * 0.004 * s, -legH - 0.01 * s, 0.008 * s); hip.add(toe); }
      legs.push({ hip, knee: hip, front: true, side: sx });
    });
    root.scale.setScalar(1);
    return { kind: 'bird', root, body, head, wings, tail, legs, eyes, ears: [], scale: s, height: 0.15 * s, length: 0.2 * s, shells: [], species: 'bird' };
  }

  // ---------------------------------------------------------------- FISH
  function finShape(type, L, H) {
    const sh = new THREE.Shape();
    if (type === 'veil') { sh.moveTo(0, 0); sh.bezierCurveTo(-L * 0.4, H * 1.4, -L * 1.6, H * 1.6, -L * 1.8, H * 0.2); sh.bezierCurveTo(-L * 1.7, -H * 1.3, -L * 0.5, -H * 1.6, 0, 0); }
    else if (type === 'fan') { sh.moveTo(0, 0); sh.lineTo(-L * 1.2, H * 1.1); sh.quadraticCurveTo(-L * 1.45, 0, -L * 1.2, -H * 1.1); sh.lineTo(0, 0); }
    else if (type === 'round') { sh.moveTo(0, 0); sh.bezierCurveTo(-L * 0.2, H * 0.9, -L * 0.9, H * 0.9, -L * 0.9, 0); sh.bezierCurveTo(-L * 0.9, -H * 0.9, -L * 0.2, -H * 0.9, 0, 0); }
    else { sh.moveTo(0, 0); sh.lineTo(-L * 0.9, H * 0.9); sh.quadraticCurveTo(-L * 0.55, 0, -L * 0.9, -H * 0.9); sh.lineTo(0, 0); }
    return new THREE.ShapeGeometry(sh, 12);
  }
  function buildFish(breed, gfx) {
    const s = (breed.size || 1) * 0.08; const segs = Math.max(10, gfx.segs); const shadow = gfx.shadows;
    const tex = T.scales({ pattern: breed.pattern, base: breed.base, sec: breed.sec, seed: breed.id }, gfx.tex >> 1, 'scale');
    const mBody = new THREE.MeshStandardMaterial({ map: tex.map, bumpMap: tex.bump, bumpScale: 0.002, roughness: 0.28, metalness: 0.25 });
    const finCol = new THREE.Color(U.col(breed.fin === 'veil' || breed.fin === 'fan' ? breed.sec : breed.base));
    const mFin = new THREE.MeshStandardMaterial({ color: finCol, roughness: 0.4, transparent: true, opacity: 0.72, side: THREE.DoubleSide, emissive: finCol, emissiveIntensity: 0.08 });
    const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
    const tall = breed.fin === 'angel' ? 1.5 : breed.fin === 'round' ? 0.9 : 0.75;
    const torso = mesh(M.ellipsoid(s * 0.28, s * 0.42 * tall, s * 0.75, segs, segs * 0.75 | 0, false), mBody, { shadow });
    // texture runs head→tail: rotate uv by rotating geometry so poles are along z
    torso.geometry = M.ellipsoid(s * 0.28, s * 0.75, s * 0.42 * tall, segs, segs * 0.75 | 0, true);
    body.add(torso);
    const head = new THREE.Group(); head.position.z = s * 0.45; body.add(head);
    const eyes = [];
    [-1, 1].forEach(sx => { const e = mesh(new THREE.SphereGeometry(s * 0.085, 14, 10), eyeMat('#c8a040', 'round', '#d0f0ff', 128)); e.position.set(sx * s * 0.19, s * 0.08, s * 0.12); e.rotation.y = sx * 1.4; head.add(e); eyes.push(e); });
    const tailG = new THREE.Group(); tailG.position.z = -s * 0.68; body.add(tailG);
    const ft = breed.fin === 'angel' ? 'normal' : breed.fin;
    const tf = finShape(ft, s * 0.55, s * 0.42); tf.rotateY(Math.PI / 2);
    const tfin = mesh(tf, mFin); tailG.add(tfin);
    const fins = [tailG];
    const dorsal = finShape(breed.fin === 'angel' ? 'normal' : breed.fin === 'veil' ? 'veil' : 'round', s * (breed.fin === 'angel' ? 0.6 : 0.4), s * (breed.fin === 'angel' ? 0.9 : 0.25));
    dorsal.rotateZ(Math.PI / 2 + (breed.fin === 'angel' ? 0.3 : 0.9)); dorsal.rotateY(Math.PI / 2);
    const df = mesh(dorsal, mFin); df.position.set(0, s * 0.3 * tall, -s * 0.05); body.add(df); fins.push(df);
    const anal = df.clone(); anal.scale.y = -0.7; anal.position.y = -s * 0.3 * tall; body.add(anal);
    [-1, 1].forEach(sx => { const pg = finShape('round', s * 0.22, s * 0.12); pg.rotateY(Math.PI / 2); const pf = mesh(pg, mFin); const g = new THREE.Group(); g.position.set(sx * s * 0.22, -s * 0.1, s * 0.2); g.rotation.y = sx * 0.6; g.add(pf); body.add(g); fins.push(g); });
    return { kind: 'fish', root, body, head, tail: [tailG], fins, legs: [], eyes, ears: [], scale: s, height: s, length: s * 2, shells: [], species: 'fish' };
  }

  // ---------------------------------------------------------------- SNAKE (dynamic tube)
  function buildSnake(breed, gfx) {
    const L = breed.len || 1.2, girth = (breed.girth || 1) * 0.022; const shadow = gfx.shadows;
    const N = Math.max(24, Math.min(80, gfx.segs * 1.6 | 0)), R = Math.max(6, gfx.segs >> 2);
    const tex = T.snake({ pattern: breed.pattern, base: breed.base, sec: breed.sec, seed: breed.id }, gfx.tex);
    tex.map.repeat.set(Math.max(1, Math.round(L)), 1); tex.bump.repeat.set(Math.max(1, Math.round(L)), 1);
    tex.map.wrapT = tex.bump.wrapT = THREE.RepeatWrapping;
    const mat = new THREE.MeshStandardMaterial({ map: tex.map, bumpMap: tex.bump, bumpScale: 0.003, roughness: 0.38, metalness: 0.05 });
    const pos = new Float32Array((N + 1) * (R + 1) * 3), uv = new Float32Array((N + 1) * (R + 1) * 2), idx = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= R; j++) { const k = i * (R + 1) + j; uv[k * 2] = i / N; uv[k * 2 + 1] = j / R; }
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pos.length), 3)); geo.setIndex(idx);
    const bodyMesh = mesh(geo, mat, { shadow }); bodyMesh.frustumCulled = false;
    const root = new THREE.Group(); root.add(bodyMesh);
    const radius = []; for (let i = 0; i <= N; i++) { const t = i / N; radius.push(girth * (t < 0.06 ? 0.65 + t / 0.06 * 0.35 : t > 0.6 ? Math.max(0.08, 1 - (t - 0.6) / 0.4 * 0.95) : 1)); }
    const head = new THREE.Group(); root.add(head);
    const hg = M.ellipsoid(girth * 1.05, girth * 0.62, girth * 1.7, 16, 12); hg.translate(0, 0, girth * 0.9);
    head.add(mesh(hg, mat, { shadow }));
    const eyes = [];
    [-1, 1].forEach(sx => { const e = mesh(new THREE.SphereGeometry(girth * 0.22, 12, 10), eyeMat(breed.eye || '#c8902a', 'slit', '#ffd04a', 128)); e.position.set(sx * girth * 0.78, girth * 0.28, girth * 1.2); e.rotation.y = sx * 1.2; head.add(e); eyes.push(e); });
    const tongue = new THREE.Group(); const tm = new THREE.MeshStandardMaterial({ color: 0x8a1a2a, roughness: 0.4 });
    [-1, 1].forEach(sx => { const t = mesh(new THREE.CylinderGeometry(girth * 0.03, girth * 0.04, girth * 1.6, 4), tm); t.rotation.x = Math.PI / 2; t.rotation.y = sx * 0.25; t.position.set(sx * girth * 0.1, 0, girth * 0.8); tongue.add(t); });
    tongue.position.set(0, -girth * 0.15, girth * 2.4); tongue.scale.setScalar(0.01); head.add(tongue);
    const spine = []; for (let i = 0; i <= N; i++) spine.push(new THREE.Vector3(0, girth, -i * L / N));
    return { kind: 'snake', root, head, body: root, tongue, eyes, ears: [], legs: [], tail: [], scale: 1, height: girth * 2, length: L, girth, N, R, spine, radius, geo, segLen: L / N, shells: [], species: 'snake' };
  }
  const _t = new THREE.Vector3(), _n = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _p = new THREE.Vector3();
  M.updateSnake = function (rig) {
    const { spine, N, R, radius, geo } = rig; const pos = geo.attributes.position.array;
    for (let i = 0; i <= N; i++) {
      const a = spine[Math.max(0, i - 1)], b = spine[Math.min(N, i + 1)];
      _t.subVectors(a, b).normalize(); _b.crossVectors(_t, _up).normalize(); _n.crossVectors(_b, _t).normalize();
      const r = radius[i];
      for (let j = 0; j <= R; j++) {
        const ang = j / R * Math.PI * 2; const c = Math.cos(ang), s = Math.sin(ang);
        _p.copy(spine[i]).addScaledVector(_n, c * r * 0.82).addScaledVector(_b, s * r);
        const k = (i * (R + 1) + j) * 3; pos[k] = _p.x; pos[k + 1] = _p.y; pos[k + 2] = _p.z;
      }
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    rig.head.position.copy(spine[0]);
    _t.subVectors(spine[0], spine[2]); rig.head.rotation.y = Math.atan2(_t.x, _t.z);
  };

  // ---------------------------------------------------------------- horror figure
  M.figure = function () {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 });
    const torso = new THREE.Mesh(M.ellipsoid(0.17, 0.55, 0.1, 12, 10), m); torso.position.y = 1.45; g.add(torso);
    const head = new THREE.Mesh(M.ellipsoid(0.11, 0.15, 0.12, 12, 10), m); head.position.y = 2.15; head.rotation.z = 0.25; g.add(head);
    [-1, 1].forEach(s => {
      const arm = new THREE.Mesh(cylBetween(0.035, 0.02, 1.1, 6), m); arm.position.set(s * 0.2, 1.9, 0); arm.rotation.z = s * 0.08; g.add(arm);
      const leg = new THREE.Mesh(cylBetween(0.05, 0.03, 1.05, 6), m); leg.position.set(s * 0.08, 1.05, 0); g.add(leg);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0xd8e0ff })); eye.position.set(s * 0.04, 2.17, 0.105); g.add(eye);
    });
    return g;
  };

  NK.Models = M;
})(window.NK);
