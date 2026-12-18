// Procedural cartoon animal models (toon shading, ink outlines, shell fur on high presets).
(function () {
  const PS = window.PS;
  const U = PS.util;
  const MODELS = PS.models = {};
  let BUILD = {}; // per-build options (collar colour, seed)

  // ---------- shared resources ----------
  let gradientMap = null, outlineMat = null, noiseTex = null;
  const matCache = {}, geoCache = {}, texCache = {}, furMatCache = {};

  function gradient() {
    if (!gradientMap) {
      gradientMap = new THREE.DataTexture(new Uint8Array([120, 175, 225, 255]), 4, 1, THREE.LuminanceFormat);
      gradientMap.minFilter = gradientMap.magFilter = THREE.NearestFilter;
      gradientMap.generateMipmaps = false;
      gradientMap.needsUpdate = true;
    }
    return gradientMap;
  }
  MODELS.gradient = gradient;

  function toon(color, map, extra) {
    const key = color + '|' + (map ? map.uuid : '') + '|' + (extra ? JSON.stringify(extra) : '');
    if (!matCache[key]) matCache[key] = new THREE.MeshToonMaterial(Object.assign({ color: new THREE.Color(map ? '#ffffff' : color), gradientMap: gradient(), map: map || null }, extra || {}));
    return matCache[key];
  }
  MODELS.toon = toon;

  function outlineMaterial() {
    if (!outlineMat) outlineMat = new THREE.MeshBasicMaterial({ color: 0x3b2a22, side: THREE.BackSide });
    return outlineMat;
  }

  function seg() { return PS.gfx.seg; }
  function sphereGeo() {
    const s = seg(); const k = 'sph' + s;
    return geoCache[k] || (geoCache[k] = new THREE.SphereGeometry(1, s, Math.max(6, Math.round(s * 0.75))));
  }
  function coneGeo() {
    const s = seg(); const k = 'cone' + s;
    if (!geoCache[k]) { const g = new THREE.ConeGeometry(1, 1, Math.max(6, Math.round(s / 1.5))); g.translate(0, 0.5, 0); geoCache[k] = g; }
    return geoCache[k];
  }
  function cylGeo(taper = 0.8) {
    const s = seg(); const k = 'cyl' + s + '_' + taper;
    if (!geoCache[k]) { const g = new THREE.CylinderGeometry(1, taper, 1, Math.max(6, Math.round(s / 1.5))); g.translate(0, -0.5, 0); geoCache[k] = g; }
    return geoCache[k];
  }
  MODELS.sphereGeo = sphereGeo; MODELS.coneGeo = coneGeo; MODELS.cylGeo = cylGeo;

  MODELS.reset = function () {
    Object.values(geoCache).forEach(g => g.dispose()); Object.keys(geoCache).forEach(k => delete geoCache[k]);
    Object.values(matCache).forEach(m => m.dispose()); Object.keys(matCache).forEach(k => delete matCache[k]);
    Object.values(furMatCache).forEach(m => m.dispose()); Object.keys(furMatCache).forEach(k => delete furMatCache[k]);
  };

  function shadowize(m) { m.castShadow = PS.gfx.shadows; m.receiveShadow = false; }
  function outline(m, k = 1.06) {
    if (!PS.gfx.outlines) return;
    const o = new THREE.Mesh(m.geometry, outlineMaterial());
    o.scale.setScalar(k); o.castShadow = false; o.userData.isOutline = true;
    m.add(o);
  }
  function mesh(parent, geo, mat, sx, sy, sz, x, y, z, opt = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(sx, sy, sz); m.position.set(x, y, z);
    if (opt.rot) m.rotation.set(opt.rot[0], opt.rot[1], opt.rot[2]);
    shadowize(m);
    if (opt.outline !== false) outline(m, opt.ok || 1.06);
    parent.add(m);
    return m;
  }
  function blob(parent, sx, sy, sz, color, x, y, z, opt = {}) {
    return mesh(parent, sphereGeo(), opt.mat || toon(color, opt.map), sx, sy, sz, x, y, z, opt);
  }
  MODELS.blob = blob;

  // ---------- textures ----------
  function noise() {
    if (noiseTex) return noiseTex;
    const W = 512, H = 256; const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); const img = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) { const v = Math.random() * 255; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
    g.putImageData(img, 0, 0);
    noiseTex = new THREE.CanvasTexture(c); noiseTex.magFilter = THREE.NearestFilter; noiseTex.minFilter = THREE.NearestFilter;
    return noiseTex;
  }

  // Body texture. Sphere is rotated so its pole points along +z: canvas top = front, canvas x 0.25 = belly, 0.75 = back.
  function patternTex(v, kind) {
    const key = (kind || 'body') + '|' + v.name + '|' + v.base + v.accent + v.pattern;
    if (texCache[key]) return texCache[key];
    const W = 256, H = 128; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const r = U.rng(U.hash(key));
    const base = v.base, acc = v.accent, p = v.pattern;
    const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, W, H); };
    const belly = (col, w = 0.13) => { // soft belly band around u=0.25
      g.fillStyle = col;
      for (let y = 0; y < H; y++) { const ww = W * w * (0.85 + 0.3 * Math.sin(y * 0.15)); g.fillRect(W * 0.25 - ww, y, ww * 2, 1); }
    };
    const blots = (col, n, rmin, rmax, avoidBelly) => {
      g.fillStyle = col;
      for (let i = 0; i < n; i++) {
        let x = r() * W; if (avoidBelly && Math.abs(x - W * 0.25) < W * 0.12) x += W * 0.3;
        const y = r() * H, rr = rmin + r() * (rmax - rmin);
        g.beginPath(); g.ellipse(x % W, y, rr * 1.3, rr, r() * 3, 0, Math.PI * 2); g.fill();
      }
    };
    const bands = (col, n, thick, wav, skipBelly) => {
      g.fillStyle = col;
      for (let i = 0; i < n; i++) {
        const y0 = (i + 0.5) * H / n;
        for (let x = 0; x < W; x++) {
          if (skipBelly && Math.abs(x - W * 0.25) < W * 0.11) continue;
          const yy = y0 + Math.sin(x * 0.08 + i) * wav; g.fillRect(x, yy - thick / 2, 1, thick);
        }
      }
    };
    switch (p) {
      case 'tabby': fill(base); belly(U.shade(base, 0.12)); bands(acc, 9, 5, 4, true); break;
      case 'spot': fill(base); belly(U.shade(base, 0.15)); blots(acc, 55, 3, 7, true); break;
      case 'ticked': fill(base); for (let i = 0; i < 2500; i++) { g.fillStyle = r() > 0.5 ? acc : U.shade(base, 0.15); g.fillRect(r() * W, r() * H, 2, 2); } belly(U.shade(base, 0.12)); break;
      case 'point': case 'mitted': fill(base); g.fillStyle = U.shade(acc, 0.25); g.globalAlpha = 0.35; g.fillRect(0, H * 0.7, W, H * 0.3); g.globalAlpha = 1; break;
      case 'bicolor': case 'tux': fill(base); belly(acc, p === 'tux' ? 0.12 : 0.2); if (p === 'tux') { g.fillStyle = acc; g.fillRect(W * 0.1, 0, W * 0.3, H * 0.25); } break;
      case 'calico': fill(base); blots(acc, 9, 10, 22, true); blots('#2a2420', 7, 8, 18, true); break;
      case 'tortie': fill(base); blots(acc, 40, 4, 12, false); break;
      case 'van': fill(base); break;
      case 'tricolor': fill(acc); { const dark = U.shade(base, -0.5) === base ? base : '#1e1a18'; const side = base === '#1e1a18' ? '#a0562a' : base;
        g.fillStyle = side; g.fillRect(W * 0.38, 0, W * 0.74, H); g.fillStyle = dark; g.beginPath(); g.ellipse(W * 0.75, H * 0.55, W * 0.18, H * 0.38, 0, 0, Math.PI * 2); g.fill(); } break;
      case 'tan': fill(base); belly(acc, 0.12); break;
      case 'saddle': fill(base); g.fillStyle = acc; g.beginPath(); g.ellipse(W * 0.75, H * 0.55, W * 0.17, H * 0.4, 0, 0, Math.PI * 2); g.fill(); break;
      case 'mask': fill(base); belly(U.shade(base, 0.12)); break;
      case 'merle': fill(base); blots('#2a2a30', 30, 3, 10, true); belly(acc, 0.1); break;
      case 'patch': fill(base); blots(acc, 6, 14, 26, false); break;
      case 'raccoon': fill(base); for (let i = 0; i < 1500; i++) { g.fillStyle = r() > 0.5 ? '#3a3a3a' : '#d8d8d8'; g.fillRect(r() * W, r() * H, 2, 3); } belly(U.shade(base, 0.15)); break;
      case 'possum': fill(base); for (let i = 0; i < 2000; i++) { g.fillStyle = r() > 0.4 ? '#ffffff' : '#5a5a5a'; g.fillRect(r() * W, r() * H, 1, 3); } break;
      case 'deer': fill(base); belly(acc, 0.12); break;
      case 'fawn': fill(base); belly(acc, 0.1); g.fillStyle = '#fffaf0'; for (let i = 0; i < 46; i++) { const x = W * 0.55 + r() * W * 0.4, y = r() * H * 0.9; g.beginPath(); g.arc(x, y, 2 + r() * 2, 0, 7); g.fill(); } break;
      case 'belly': fill(base); belly(acc, 0.17); break;
      case 'tailtip': fill(base); break;
      case 'hooded': fill(base); g.fillStyle = acc; g.fillRect(W * 0.7, 0, W * 0.1, H); g.fillRect(0, 0, W, H * 0.18); break;
      case 'bird': case 'cockatiel': case 'lovebird': case 'grey': fill(base); belly(U.shade(base, 0.12), 0.16); break;
      case 'macaw': fill(base); break;
      case 'clown': fill(base); g.fillStyle = acc; [0.22, 0.5, 0.82].forEach(y => g.fillRect(0, H * y - 6, W, 12)); g.fillStyle = '#1e1e1e'; [0.22, 0.5, 0.82].forEach(y => { g.fillRect(0, H * y - 8, W, 2); g.fillRect(0, H * y + 6, W, 2); }); break;
      case 'stripes': fill(base); g.fillStyle = acc; for (let i = 0; i < 6; i++) g.fillRect(0, H * (0.15 + i * 0.14), W, 5); break;
      case 'neon': fill('#c8d0d8'); g.fillStyle = base; g.fillRect(W * 0.55, 0, W * 0.4, H * 0.95); g.fillStyle = acc; g.fillRect(0, H * 0.55, W * 0.4, H * 0.45); break;
      case 'grizzle': fill(base); for (let i = 0; i < 2200; i++) { g.fillStyle = r() > 0.5 ? U.shade(base, 0.22) : U.shade(base, -0.18); g.fillRect(r() * W, r() * H, 2, 2); } belly(acc, 0.1); break;
      case 'fox': fill(base); belly(acc, 0.16); break;
      case 'dutch': fill(base); g.fillStyle = acc; g.fillRect(0, 0, W, H * 0.42); break;
      case 'harlequin': fill(base); g.fillStyle = acc; for (let i = 0; i < 5; i += 2) g.fillRect(0, H * i / 5, W, H / 5); break;
      case 'scute': fill(base); break;
      default: fill(base); belly(U.shade(base, 0.1), 0.12);
    }
    const t = new THREE.CanvasTexture(c);
    texCache[key] = t; return t;
  }
  MODELS.patternTex = patternTex;

  function furify(m, map, color, len) {
    const n = PS.gfx.fur; if (!n) return;
    const tex = noise();
    for (let i = 1; i <= n; i++) {
      const key = (map ? map.uuid : color) + '|' + i + '|' + n;
      if (!furMatCache[key]) {
        furMatCache[key] = new THREE.MeshToonMaterial({ color: new THREE.Color(map ? '#ffffff' : color), map: map || null, gradientMap: gradient(), alphaMap: tex, alphaTest: 0.25 + 0.7 * (i / n) });
      }
      const s = new THREE.Mesh(m.geometry, furMatCache[key]);
      s.scale.setScalar(1 + (i / n) * len); s.castShadow = false; s.userData.isFur = true;
      m.add(s);
    }
  }

  // ---------- colour scheme from variant ----------
  function scheme(v, speciesId) {
    const p = v.pattern, base = v.base, acc = v.accent;
    const c = { head: base, ears: base, earIn: '#f4a6a6', legs: base, paws: base, tail: base, muzzle: U.shade(base, 0.1), mask: null, nose: '#3a2a2a' };
    if (p === 'point' || p === 'mitted') { c.ears = acc; c.legs = acc; c.paws = p === 'mitted' ? '#ffffff' : acc; c.tail = acc; c.mask = acc; c.muzzle = acc; }
    if (p === 'van') { c.ears = acc; c.tail = acc; c.headPatch = acc; c.muzzle = '#ffffff'; }
    if (p === 'tux' || p === 'bicolor') { c.paws = acc; c.muzzle = acc; c.chest = acc; }
    if (p === 'tan') { c.paws = acc; c.muzzle = acc; c.brows = acc; }
    if (p === 'tricolor') { c.muzzle = acc; c.paws = acc; c.chest = acc; c.ears = base === '#1e1a18' ? base : U.shade(base, -0.1); c.tail = base === '#1e1a18' ? base : '#1e1a18'; c.tailTip = acc; }
    if (p === 'mask') { c.mask = acc; c.muzzle = acc; c.ears = acc; }
    if (p === 'saddle') { c.muzzle = acc; c.tail = acc; }
    if (p === 'merle') { c.muzzle = acc; c.paws = acc; c.chest = acc; }
    if (p === 'calico' || p === 'patch') { c.ears = acc; c.headPatch = acc; }
    if (p === 'tortie') { c.headPatch = acc; }
    if (p === 'raccoon') { c.mask = '#2a2a2e'; c.muzzle = '#f2f2f0'; c.ears = U.shade(base, -0.15); c.ringTail = [base, acc]; c.legs = U.shade(base, -0.25); c.paws = '#2a2a2e'; c.nose = '#1a1a1a'; }
    if (p === 'possum') { c.head = acc; c.muzzle = acc; c.ears = '#2a2a2e'; c.legs = '#3a3a3e'; c.paws = '#f2c6c0'; c.tail = '#f0c8c0'; c.nose = '#f08a9a'; c.bareTail = true; }
    if (p === 'hooded') { c.head = acc; c.ears = acc; c.muzzle = acc; }
    if (p === 'belly' || p === 'deer' || p === 'fawn') { c.muzzle = acc; c.chest = acc; }
    if (p === 'tailtip') { c.tailTip = acc; }
    if (v.coat === 'h') { c.earIn = U.shade(base, -0.05); }
    if (speciesId === 'deer') { c.paws = '#3a2a20'; c.nose = '#2a1e1a'; c.tailWhite = true; }
    if (p === 'fox') { c.muzzle = acc; c.chest = acc; c.tailTip = acc; c.legs = v.stock || base; c.paws = v.stock || U.shade(base, -0.2); c.earIn = acc; c.nose = '#1a1414'; if (v.stock) c.ears = U.shade(base, -0.1); }
    if (p === 'dutch') { c.head = base; c.muzzle = acc; c.paws = acc; c.chest = acc; }
    if (p === 'grizzle') { c.muzzle = U.shade(base, 0.1); }
    if (speciesId === 'pony') { c.paws = '#2a2420'; c.nose = '#2a1e1a'; c.muzzle = U.shade(base, -0.15); }
    if (speciesId === 'pig') { c.nose = U.shade(base, -0.12); c.earIn = U.shade(base, -0.08); c.muzzle = base; }
    if (['rabbit', 'guineapig', 'hedgehog'].includes(speciesId)) { c.nose = speciesId === 'hedgehog' ? '#1a1414' : '#f08a9a'; c.paws = U.shade(base, 0.1); }
    if (speciesId === 'hedgehog') { c.head = base; c.muzzle = base; c.ears = U.shade(base, -0.05); }
    if (speciesId === 'otter') { c.muzzle = acc; c.nose = '#1a1414'; c.paws = U.shade(base, -0.15); if (v.sea) c.head = acc; }
    if (['mouse', 'rat', 'hamster', 'chinchilla'].includes(speciesId)) { c.nose = '#f08a9a'; if (speciesId !== 'chinchilla') c.tail = '#f0b8b0'; c.paws = '#f4c0b8'; }
    return c;
  }

  // ---------- generic pieces ----------
  function addFace(head, R, c, opt = {}) {
    const eyeMat = toon('#1c1418', null, { }), shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const ex = R * (opt.eyeX || 0.4), ey = R * (opt.eyeY || 0.1), ez = R * (opt.eyeZ || 0.82), er = R * (opt.eyeR || 0.17);
    const eyes = [];
    [-1, 1].forEach(s => {
      const irisCol = opt.iris ? opt.iris[s < 0 ? 0 : 1] : null;
      const e = new THREE.Mesh(sphereGeo(), irisCol ? toon(irisCol) : eyeMat); e.scale.set(er * 0.85, er, er * 0.55); e.position.set(s * ex, ey, ez);
      e.rotation.y = s * 0.35; head.add(e); eyes.push(e);
      if (irisCol) { const pu = new THREE.Mesh(sphereGeo(), eyeMat); pu.scale.set(0.6, 0.66, 0.5); pu.position.set(0, 0, 0.55); e.add(pu); }
      const h = new THREE.Mesh(sphereGeo(), shine); h.scale.set(0.32, 0.32, 0.4); h.position.set(0.35, 0.4, 0.75); e.add(h);
      if (opt.blush !== false) {
        const b = new THREE.Mesh(sphereGeo(), toon('#ff9db0', null, { transparent: true, opacity: 0.55 }));
        b.scale.set(R * 0.14, R * 0.08, R * 0.04); b.position.set(s * R * 0.58, -R * 0.12, R * 0.78); b.rotation.y = s * 0.6; head.add(b);
      }
    });
    // anchors for glasses / face accessories
    const face = new THREE.Object3D(); face.position.set(0, ey, R * 0.95); head.add(face); head.userData.face = face;
    if (c.mask) { // eye mask / dark face
      [-1, 1].forEach(s => blob(head, R * 0.32, R * 0.26, R * 0.12, c.mask, s * ex * 0.95, ey, ez * 0.93, { outline: false, rot: [0, s * 0.35, 0] }));
    }
    if (c.brows) [-1, 1].forEach(s => blob(head, R * 0.08, R * 0.06, R * 0.05, c.brows, s * ex, ey + er * 1.6, ez * 0.95, { outline: false }));
    return eyes;
  }

  function addMuzzle(head, R, c, snout, opt = {}) {
    const mz = blob(head, R * (opt.w || 0.42), R * 0.3, R * 0.3 + snout * 0.6, c.muzzle, 0, -R * 0.28, R * 0.72 + snout * 0.45, { outline: true, ok: 1.04 });
    const nose = blob(head, R * 0.11, R * 0.08, R * 0.08, c.nose, 0, -R * 0.14, R * 0.98 + snout * 1.0, { outline: false });
    // little "w" mouth
    [-1, 1].forEach(s => blob(head, R * 0.07, R * 0.022, R * 0.03, '#5a3a30', s * R * 0.055, -R * 0.29, R * 0.96 + snout * 0.92, { outline: false, rot: [0, 0, s * 0.55] }));
    if (opt.whiskers) {
      const pts = [];
      [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) { const z = R * 0.95 + snout * 0.8, y = -R * 0.25 + i * 0.03; pts.push(s * R * 0.25, y, z, s * R * 0.9, y + (i - 1) * R * 0.12, z - R * 0.1); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      head.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x5a4a40 })));
    }
    return { mz, nose };
  }

  function addEars(head, R, type, c, opt = {}) {
    const ears = [];
    [-1, 1].forEach(s => {
      const pivot = new THREE.Group(); head.add(pivot); ears.push(pivot);
      const size = opt.size || 1;
      if (type === 'floppy') {
        pivot.position.set(s * R * 0.78, R * 0.45, -R * 0.05); pivot.rotation.z = s * 0.25;
        blob(pivot, R * 0.17, R * 0.5 * size, R * 0.32, c.ears, 0, -R * 0.38 * size, 0);
      } else if (type === 'round') {
        pivot.position.set(s * R * 0.62, R * 0.62, -R * 0.05); pivot.rotation.z = s * -0.5;
        blob(pivot, R * 0.36 * size, R * 0.36 * size, R * 0.1, c.ears, 0, R * 0.2 * size, 0);
        blob(pivot, R * 0.24 * size, R * 0.24 * size, R * 0.06, c.earIn, 0, R * 0.2 * size, R * 0.06, { outline: false });
      } else if (type === 'long') { // rabbit
        pivot.position.set(s * R * 0.3, R * 0.72, -R * 0.12); pivot.rotation.set(-0.15, 0, s * -0.14);
        blob(pivot, R * 0.17 * Math.min(1.2, size), R * 0.72 * size, R * 0.08, c.ears, 0, R * 0.66 * size, 0);
        blob(pivot, R * 0.1 * Math.min(1.2, size), R * 0.56 * size, R * 0.05, c.earIn, 0, R * 0.66 * size, R * 0.05, { outline: false });
      } else if (type === 'lop') {
        pivot.position.set(s * R * 0.62, R * 0.55, -R * 0.05); pivot.rotation.z = s * 0.35;
        blob(pivot, R * 0.18, R * 0.62 * size, R * 0.3, c.ears, 0, -R * 0.45 * size, 0);
      } else if (type === 'leaf') { // deer
        pivot.position.set(s * R * 0.6, R * 0.55, -R * 0.15); pivot.rotation.z = s * -1.1;
        blob(pivot, R * 0.2 * size, R * 0.5 * size, R * 0.08, c.ears, 0, R * 0.42 * size, 0);
        blob(pivot, R * 0.12 * size, R * 0.36 * size, R * 0.05, c.earIn, 0, R * 0.42 * size, R * 0.05, { outline: false });
      } else { // cone family: pointy, big, small, fold, curl, semi, bat
        let h = R * 0.55, w = R * 0.28, tiltX = 0;
        if (type === 'big' || type === 'bat') { h *= 1.35; w *= 1.3; }
        if (type === 'small') { h *= 0.7; w *= 0.85; }
        if (type === 'fold') { h *= 0.45; tiltX = 1.3; }
        if (type === 'curl') { tiltX = -0.8; }
        if (type === 'semi') { tiltX = 0.9; h *= 0.85; }
        pivot.position.set(s * R * 0.5, R * 0.62, -R * 0.05); pivot.rotation.set(tiltX, 0, s * -0.35);
        mesh(pivot, coneGeo(), toon(c.ears), w * size, h * size, w * 0.6 * size, 0, 0, 0);
        mesh(pivot, coneGeo(), toon(c.earIn), w * 0.55 * size, h * 0.7 * size, w * 0.2 * size, 0, h * 0.06, w * 0.5, { outline: false });
      }
    });
    return ears;
  }

  // chain of nested joints going backwards (-z). returns joints array
  function chain(parent, n, len, r0, r1, colorFn, curl, opt = {}) {
    const joints = []; let p = parent;
    for (let i = 0; i < n; i++) {
      const j = new THREE.Group(); j.position.z = i === 0 ? 0 : -len; j.rotation.x = curl; p.add(j);
      const t = i / Math.max(1, n - 1); const r = U.lerp(r0, r1, t);
      const m = blob(j, r, r, len * 0.75 + r * 0.6, colorFn(i, t), 0, 0, -len * 0.5, { ok: 1.08, map: opt.map });
      if (opt.fur && i % 1 === 0) furify(m, null, colorFn(i, t), 0.35);
      joints.push(j); p = j;
    }
    return joints;
  }

  function addLegs(root, pos, legLen, legR, c, opt = {}) {
    const legs = [];
    pos.forEach((p, i) => {
      const pivot = new THREE.Group(); pivot.position.set(p[0], legLen, p[1]); root.add(pivot);
      mesh(pivot, cylGeo(0.85), toon(c.legs), legR, legLen - legR * 0.5, legR, 0, 0, 0);
      blob(pivot, legR * 1.25, legR * 0.8, legR * (opt.hoof ? 1.1 : 1.5), i < 2 || !opt.backPaws ? c.paws : opt.backPaws, 0, -legLen + legR * 0.6, legR * 0.35);
      pivot.userData.front = p[1] > 0; pivot.userData.side = p[0] > 0 ? 1 : -1;
      legs.push(pivot);
    });
    return legs;
  }

  // ---------- hats ----------
  MODELS.makeHat = function (model, color) {
    const g = new THREE.Group();
    switch (model) {
      case 'bow': blob(g, 0.16, 0.12, 0.08, color, -0.13, 0.05, 0, { rot: [0, 0, 0.4] }); blob(g, 0.16, 0.12, 0.08, color, 0.13, 0.05, 0, { rot: [0, 0, -0.4] }); blob(g, 0.07, 0.07, 0.07, U.shade(color, -0.1), 0, 0.05, 0); g.position.x = 0.18; break;
      case 'party': mesh(g, coneGeo(), toon(color), 0.18, 0.45, 0.18, 0, 0, 0); blob(g, 0.07, 0.07, 0.07, '#ffe14a', 0, 0.47, 0); break;
      case 'crown': { const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 16, 1, true), toon(color, null, { side: THREE.DoubleSide })); ring.position.y = 0.07; g.add(ring);
        for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(g, coneGeo(), toon(color), 0.05, 0.12, 0.05, Math.cos(a) * 0.19, 0.13, Math.sin(a) * 0.19, { outline: false }); }
        blob(g, 0.04, 0.04, 0.04, '#e8304a', 0, 0.08, 0.2, { outline: false }); break; }
      case 'beanie': blob(g, 0.3, 0.22, 0.3, color, 0, 0.02, 0); blob(g, 0.31, 0.06, 0.31, U.shade(color, 0.15), 0, -0.02, 0); blob(g, 0.08, 0.08, 0.08, '#ffffff', 0, 0.26, 0); break;
      case 'flower': for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; blob(g, 0.07, 0.07, 0.07, ['#ffb3d1', '#fff07a', '#b3e0ff', '#ffffff'][i % 4], Math.cos(a) * 0.24, 0.02, Math.sin(a) * 0.24, { outline: false }); } break;
      case 'top': mesh(g, new THREE.CylinderGeometry(0.17, 0.17, 0.32, 16), toon(color), 1, 1, 1, 0, 0.18, 0); mesh(g, new THREE.CylinderGeometry(0.28, 0.28, 0.03, 20), toon(color), 1, 1, 1, 0, 0.02, 0);
        mesh(g, new THREE.CylinderGeometry(0.175, 0.175, 0.06, 16), toon('#e8304a'), 1, 1, 1, 0, 0.07, 0, { outline: false }); break;
      case 'leaf': blob(g, 0.22, 0.03, 0.14, color, 0, 0.04, 0, { rot: [0, 0.4, 0.2] }); mesh(g, cylGeo(1), toon('#7a5a30'), 0.015, 0.1, 0.015, 0, 0.12, 0, { outline: false }); break;
      case 'cowboy': blob(g, 0.4, 0.03, 0.34, color, 0, 0.02, 0); blob(g, 0.2, 0.16, 0.18, color, 0, 0.12, 0); mesh(g, new THREE.CylinderGeometry(0.205, 0.205, 0.04, 16), toon('#5a3a20'), 1, 1, 1, 0, 0.06, 0, { outline: false }); break;
      case 'wizard': mesh(g, coneGeo(), toon(color), 0.22, 0.6, 0.22, 0, 0, 0, { rot: [-0.2, 0, 0] }); blob(g, 0.32, 0.03, 0.32, color, 0, 0.01, 0); blob(g, 0.05, 0.05, 0.02, '#ffe14a', 0.1, 0.22, 0.17, { outline: false }); break;
      case 'halo': { const h = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfff28a })); h.rotation.x = Math.PI / 2; h.position.y = 0.28; g.add(h); g.userData.spin = h; break; }
      case 'chef': mesh(g, new THREE.CylinderGeometry(0.17, 0.17, 0.2, 16), toon('#ffffff'), 1, 1, 1, 0, 0.1, 0); [-0.1, 0, 0.1].forEach((x, i) => blob(g, 0.13, 0.12, 0.13, '#ffffff', x, 0.26 + (i === 1 ? 0.05 : 0), 0)); break;
      case 'headphones': { const band = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 8, 20, Math.PI), toon(color)); band.position.y = -0.15; g.add(band);
        [-1, 1].forEach(s => mesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.07, 14), toon('#2a2a32'), 1, 1, 1, s * 0.3, -0.18, 0, { rot: [0, 0, Math.PI / 2] })); break; }
      case 'sunglasses': [-1, 1].forEach(s => blob(g, 0.11, 0.08, 0.03, '#1a1a24', s * 0.16, 0, 0.02)); mesh(g, new THREE.BoxGeometry(0.12, 0.02, 0.02), toon('#1a1a24'), 1, 1, 1, 0, 0.02, 0.02, { outline: false }); break;
      case 'roundglasses': [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 6, 20), toon(color)); r.position.set(s * 0.16, 0, 0.03); g.add(r); });
        mesh(g, new THREE.BoxGeometry(0.1, 0.015, 0.015), toon(color), 1, 1, 1, 0, 0.01, 0.03, { outline: false }); break;
      case 'bandana': mesh(g, coneGeo(), toon(color), 0.28, 0.3, 0.06, 0, 0, 0.05, { rot: [Math.PI + 0.3, 0, 0] }); blob(g, 0.06, 0.06, 0.04, color, 0.25, 0.02, 0, { outline: false }); break;
      case 'bowtie': mesh(g, coneGeo(), toon(color), 0.1, 0.14, 0.05, -0.1, 0, 0.1, { rot: [0, 0, -Math.PI / 2] }); mesh(g, coneGeo(), toon(color), 0.1, 0.14, 0.05, 0.1, 0, 0.1, { rot: [0, 0, Math.PI / 2] }); blob(g, 0.04, 0.04, 0.04, U.shade(color, -0.15), 0, 0, 0.1); break;
    }
    return g;
  };

  // =====================================================================
  //  BUILDERS. Each returns { root, head, headTop, update(dt, a) }
  //  a = { t, walk (0..1), rest (0..1), eat (bool), happy (0..1), look }
  // =====================================================================
  function quad(speciesId, v) {
    const c = scheme(v, speciesId);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    let bodyL = 1, bodyH = 0.55, bodyW = 0.5, legL = 0.42, legR = 0.085, R = 0.42, snout = 0.15;
    let earType = 'pointy', earSize = 1, tail = { n: 7, len: 0.12, r0: 0.07, r1: 0.05, curl: 0.12 };
    const isCat = speciesId === 'cat', isDog = speciesId === 'dog';
    if (isCat) {
      bodyL = 0.9; bodyH = 0.5; bodyW = 0.46; legL = 0.36; R = 0.45; snout = v.face === 'w' ? 0.12 : v.face === 'f' ? 0.0 : 0.06;
      earType = { n: 'pointy', b: 'big', s: 'small', f: 'fold', c: 'curl' }[v.ears] || 'pointy';
      tail = v.tail === 'x' ? null : v.tail === 'b' ? { n: 1, len: 0.1, r0: 0.09, r1: 0.09, curl: 0.4 } : { n: 8, len: 0.11, r0: 0.065, r1: 0.05, curl: 0.18 };
    } else if (isDog) {
      snout = { f: 0.02, s: 0.12, m: 0.24, l: 0.36 }[v.face] || 0.2;
      earType = { f: 'floppy', p: 'pointy', s: 'semi', b: 'bat' }[v.ears] || 'floppy';
      if (v.name.includes('Basset') || v.name.includes('Bloodhound')) earSize = 1.5;
      tail = { c: { n: 6, len: 0.1, r0: 0.08, r1: 0.06, curl: 0.55 }, l: { n: 7, len: 0.11, r0: 0.07, r1: 0.04, curl: 0.12 },
        s: { n: 2, len: 0.08, r0: 0.07, r1: 0.06, curl: 0.5 }, o: { n: 6, len: 0.11, r0: 0.1, r1: 0.05, curl: 0.05 } }[v.tail];
      if (v.sizeCode === 'XS') { R = 0.48; } if (v.sizeCode === 'XL') { legL = 0.5; R = 0.4; }
      if (/Greyhound|Whippet|Saluki|Borzoi|Wolfhound|Deerhound|Afghan|Great Dane|Doberman/.test(v.name)) { legL *= 1.3; bodyH *= 0.85; }
      if (/Bulldog|Pug|Mastiff|Rottweiler|Boxer|Bull/.test(v.name)) { bodyW *= 1.2; legR *= 1.2; }
    } else if (speciesId === 'raccoon') {
      bodyL = 1; bodyH = 0.62; bodyW = 0.6; legL = 0.3; R = 0.42; snout = 0.2; earType = 'round'; earSize = 0.75;
      tail = { n: 8, len: 0.11, r0: 0.11, r1: 0.08, curl: 0.06 };
    } else if (speciesId === 'fox') {
      bodyL = 0.95; bodyH = 0.48; bodyW = 0.42; legL = 0.42; legR = 0.07; R = 0.38; snout = 0.34; earType = 'big';
      earSize = v.ears === 'huge' ? 1.9 : v.ears === 'small' ? 0.72 : 1.1;
      tail = { n: 7, len: 0.12, r0: 0.09, r1: 0.11, curl: 0.04 };
    } else if (speciesId === 'pig') {
      bodyL = 1.0; bodyH = 0.62; bodyW = 0.64; legL = 0.24; legR = 0.09; R = 0.42; snout = 0.0;
      earType = { semi: 'semi', pointy: 'pointy', floppy: 'floppy' }[v.ears] || 'semi'; earSize = 0.9;
      tail = { n: 4, len: 0.06, r0: 0.03, r1: 0.025, curl: 1.1 };
    } else if (speciesId === 'possum') {
      bodyL = 1; bodyH = 0.52; bodyW = 0.5; legL = 0.28; R = 0.37; snout = 0.38; earType = 'round'; earSize = 0.7;
      tail = { n: 10, len: 0.1, r0: 0.05, r1: 0.02, curl: 0.06 };
    }
    if (v.shortLegs) legL *= 0.5;
    if (v.longBody) bodyL *= 1.45;
    const fluffy = v.coat === 'l' || v.coat === 'f' || v.coat === 'm' || speciesId === 'fox';
    const isPig = speciesId === 'pig', isFox = speciesId === 'fox';
    const bodyY = legL + bodyH * 0.38;

    const tex = patternTex(v);
    const torso = blob(body, bodyW / 2, bodyL / 2, bodyH / 2, null, 0, bodyY, 0, { map: tex, rot: [Math.PI / 2, 0, 0] });
    if (v.coat !== 'h' && speciesId !== 'possum' && !(isPig && !v.wattles)) furify(torso, tex, null, fluffy ? 0.12 : 0.04);
    if (isPig && v.belly) blob(body, bodyW * 0.42, bodyH * 0.3, bodyL * 0.3, v.base, 0, bodyY - bodyH * 0.3, 0);
    if (c.chest) blob(body, bodyW * 0.32, bodyH * 0.38, bodyH * 0.25, c.chest, 0, bodyY - bodyH * 0.05, bodyL * 0.38, { outline: false });
    if (fluffy && (isCat || isDog)) blob(body, bodyW * 0.42, bodyH * 0.42, bodyH * 0.3, U.shade(c.chest || v.base, 0.06), 0, bodyY + bodyH * 0.05, bodyL * 0.34, { ok: 1.04 });
    if (v.coat === 'c' && isDog) { // poodle-ish puffs
      [[0, bodyY + bodyH * 0.3, -bodyL * 0.2], [0, bodyY + bodyH * 0.25, bodyL * 0.15]].forEach(p => blob(body, bodyW * 0.45, bodyH * 0.35, bodyH * 0.4, U.shade(v.base, 0.04), ...p));
    }

    // legs
    const lx = bodyW * 0.3, lz = bodyL * 0.32;
    const legs = addLegs(body, [[-lx, lz], [lx, lz], [-lx, -lz], [lx, -lz]], legL + bodyH * 0.12, legR * (isDog ? v.size : 1), c);

    // head
    const head = new THREE.Group(); head.position.set(0, bodyY + bodyH * 0.42, bodyL * 0.5 + R * 0.35); body.add(head);
    const eggHead = /Bull Terrier/.test(v.name) && !/Staffordshire|Pit/.test(v.name);
    const skull = blob(head, R, R * 0.92, R * (eggHead ? 1.25 : 0.9), c.head, 0, 0, eggHead ? R * 0.15 : 0);
    if (v.coat !== 'h' && speciesId !== 'possum' && !isPig) furify(skull, null, c.head, fluffy ? 0.1 : 0.035);
    if (c.headPatch) blob(head, R * 0.6, R * 0.5, R * 0.5, c.headPatch, R * 0.35, R * 0.45, -R * 0.05, { outline: false });
    if (fluffy && isCat) [-1, 1].forEach(s => blob(head, R * 0.35, R * 0.3, R * 0.3, c.head, s * R * 0.75, -R * 0.3, R * 0.2, { ok: 1.04 }));
    if (v.coat === 'w') { [-1, 1].forEach(s => blob(head, R * 0.16, R * 0.1, R * 0.12, U.shade(c.head, 0.12), s * R * 0.4, R * 0.35, R * 0.78, { outline: false })); }
    // iris colours (blue for pointed cats & huskies, odd eyes for some white breeds)
    const hr = U.rng(U.hash(v.name + (BUILD.seed || '')));
    let iris = null;
    if (isCat) {
      const blue = '#4a8ae8', gold = hr() < 0.5 ? '#e8b030' : '#7ac04a';
      iris = ['point', 'mitted'].includes(v.pattern) || /Ojos|Khao/.test(v.name) ? [blue, blue] : [gold, gold];
      if (/Turkish|Khao Manee|Japanese Bobtail/.test(v.name) && hr() < 0.45) iris = [blue, '#e8b030']; // heterochromia
    } else if (isDog) {
      iris = /Husky|Malamute/.test(v.name) || (v.pattern === 'merle' && hr() < 0.5) ? ['#5aa8ff', '#5aa8ff'] : ['#6a3a1a', '#6a3a1a'];
      if (/Husky/.test(v.name) && hr() < 0.3) iris = ['#5aa8ff', '#7a4a20'];
    }
    if (/Husky|Malamute|Keeshond/.test(v.name)) blob(head, R * 0.72, R * 0.5, R * 0.4, '#ffffff', 0, -R * 0.12, R * 0.62, { outline: false });
    if (speciesId === 'raccoon') [-1, 1].forEach(s => blob(head, R * 0.18, R * 0.07, R * 0.06, '#f4f4f0', s * R * 0.35, R * 0.38, R * 0.8, { outline: false }));
    if (v.pattern === 'tricolor') c.brows = c.brows || '#b8742e';
    if (/Dalmatian|English Setter/.test(v.name)) for (let i = 0; i < 6; i++) blob(head, R * 0.09, R * 0.09, R * 0.05, v.accent, (hr() - 0.5) * R * 1.2, R * (0.2 + hr() * 0.5), R * (0.35 + hr() * 0.35), { outline: false });
    if (v.coat === 'h' && isCat) [0, 1].forEach(i => blob(head, R * 0.32, R * 0.04, R * 0.05, U.shade(c.head, -0.06), 0, R * (0.5 + i * 0.12), R * 0.7, { outline: false }));
    if (isFox) iris = ['#e8a020', '#e8a020'];
    if (isPig) iris = ['#4a2a14', '#4a2a14'];
    const eyes = addFace(head, R, c, { eyeR: speciesId === 'possum' ? 0.13 : 0.17, iris });
    const mz = isPig ? null : addMuzzle(head, R, c, snout, { whiskers: isCat || isFox || speciesId === 'raccoon' || speciesId === 'possum', w: isDog ? 0.45 : isFox ? 0.32 : 0.38 });
    if (isPig) { // round snout disc + nostrils + smile
      mesh(head, new THREE.CylinderGeometry(R * 0.3, R * 0.34, R * 0.34, Math.max(10, seg())), toon(U.shade(v.base, -0.06)), 1, 1, 1, 0, -R * 0.2, R * 0.95, { rot: [Math.PI / 2, 0, 0] });
      [-1, 1].forEach(s => blob(head, R * 0.06, R * 0.09, R * 0.04, '#5a3a3a', s * R * 0.11, -R * 0.2, R * 1.12, { outline: false }));
      blob(head, R * 0.25, R * 0.025, R * 0.04, '#5a3a3a', 0, -R * 0.52, R * 0.8, { outline: false });
      if (v.wattles) [-1, 1].forEach(s => blob(head, R * 0.08, R * 0.18, R * 0.08, v.base, s * R * 0.3, -R * 0.85, R * 0.4));
    }
    if (v.coat === 'w') blob(head, R * 0.3, R * 0.2, R * 0.2, U.shade(c.muzzle, 0.1), 0, -R * 0.5, R * 0.75 + snout * 0.7, { outline: false });
    const ears = addEars(head, R, earType, c, { size: earSize });
    if (isCat && /Maine Coon|Norwegian|Siberian|Pixie-bob|Highlander|Chausie/.test(v.name)) ears.forEach(e => mesh(e, coneGeo(), toon(U.shade(v.base, -0.2)), R * 0.05, R * 0.25, R * 0.05, 0, R * 0.55, 0, { outline: false }));
    if (v.coat === 'c' && isDog) blob(head, R * 0.55, R * 0.4, R * 0.5, U.shade(c.head, 0.05), 0, R * 0.7, -R * 0.1);
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.92, 0); head.add(headTop);
    // spitz ruff
    if (isDog && /Pomeranian|Samoyed|Keeshond|Chow|Akita|Elkhound|Shetland|Rough Collie|Malamute/.test(v.name)) blob(body, bodyW * 0.62, bodyH * 0.55, bodyH * 0.45, U.shade(c.chest || v.base, 0.04), 0, bodyY + bodyH * 0.3, bodyL * 0.42, { ok: 1.04 });
    // dog tongue (shows when happy / panting)
    let tongue = null;
    if (isDog) { tongue = blob(head, R * 0.12, R * 0.04, R * 0.16, '#ff7a90', 0, -R * 0.42, R * 0.86 + snout * 0.8, { outline: false, rot: [0.5, 0, 0] }); tongue.visible = false; }
    // collar with tag
    if ((isCat || isDog) && BUILD.collar) {
      const col = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, R * 0.07, 6, Math.max(10, seg())), toon(BUILD.collar));
      col.geometry.userData.own = true; col.rotation.x = Math.PI / 2 + 0.35; col.position.set(0, -R * 0.62, -R * 0.12); head.add(col);
      blob(head, R * 0.09, R * 0.09, R * 0.03, '#ffd23a', 0, -R * 0.9, R * 0.45, { outline: false });
    }

    // tail
    let joints = [];
    if (tail) {
      const tb = new THREE.Group(); tb.position.set(0, bodyY + bodyH * 0.15, -bodyL * 0.48); body.add(tb);
      const colFn = c.ringTail ? (i) => c.ringTail[i % 2] : (i, t) => (c.tailTip && t > 0.75 ? c.tailTip : c.tail);
      const rr = fluffy || c.ringTail ? (isFox ? 1.7 : 1.5) : 1;
      joints = chain(tb, tail.n, tail.len, tail.r0 * rr, tail.r1 * rr, colFn, tail.curl);
      if (joints.length) joints[0].rotation.x = tail.curl + 0.5;
      if (isDog && v.coat === 'c' && joints.length) blob(joints[joints.length - 1], 0.13, 0.13, 0.13, U.shade(v.base, 0.04), 0, 0, -tail.len); // pompom
    }

    return finish({ root, body, head, headTop, legs, ears, eyes, joints, torso, legL, tongue, kind: 'quad', speed: isDog ? 9 : 8 });
  }

  function weasel(speciesId, v) {
    const c = scheme(v, speciesId);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const ot = !!v.otter, legL = ot ? 0.14 : 0.18, R = ot ? 0.3 : 0.26, tex = patternTex(v);
    const segs = [];
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); g.position.set(0, legL + (ot ? 0.2 : 0.16), 0.35 - i * 0.32); body.add(g);
      const m = blob(g, ot ? 0.27 : 0.22, ot ? 0.26 : 0.24, ot ? 0.24 : 0.2, null, 0, 0, 0, { map: tex, rot: [Math.PI / 2, 0, 0] }); furify(m, tex, null, 0.04); segs.push(g);
    }
    const legs = addLegs(body, [[-0.12, 0.38], [0.12, 0.38], [-0.12, -0.32], [0.12, -0.32]], legL + 0.08, 0.06, c);
    const head = new THREE.Group(); head.position.set(0, legL + 0.28, 0.62); body.add(head);
    blob(head, R, R * (ot ? 0.78 : 0.85), R * 0.95, c.head, 0, 0, 0);
    const eyes = addFace(head, R, c, { eyeR: 0.15 });
    addMuzzle(head, R, c, ot ? 0.06 : 0.12, { whiskers: true, w: ot ? 0.5 : 0.38 });
    const ears = addEars(head, R, 'round', c, { size: ot ? 0.4 : 0.6 });
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.9, 0); head.add(headTop);
    const tb = new THREE.Group(); tb.position.set(0, legL + 0.18, -0.5); body.add(tb);
    const joints = ot ? chain(tb, 7, 0.11, 0.13, 0.035, () => U.shade(v.base, -0.05), 0.02)
      : chain(tb, 7, 0.1, 0.07, 0.05, (i, t) => (c.tailTip && t > 0.6 ? c.tailTip : v.pattern === 'mask' ? U.shade(v.base, -0.1) : c.tail), 0.06);
    return finish({ root, body, head, headTop, legs, ears, eyes, joints, segs, legL, kind: 'weasel', speed: 14 });
  }

  function deer(speciesId, v) {
    const c = scheme(v, speciesId);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const pony = !!v.pony;
    const legL = pony ? 0.6 : 0.78, bodyY = legL + 0.18, tex = patternTex(v), R = 0.3;
    const torso = blob(body, pony ? 0.3 : 0.24, 0.55, pony ? 0.33 : 0.28, null, 0, bodyY, 0, { map: tex, rot: [Math.PI / 2, 0, 0] });
    if (pony && v.coat === 'f') furify(torso, tex, null, 0.1);
    const legs = addLegs(body, [[-0.13, 0.34], [0.13, 0.34], [-0.13, -0.36], [0.13, -0.36]], legL + 0.1, pony ? 0.075 : 0.055, c, { hoof: true });
    const neck = new THREE.Group(); neck.position.set(0, bodyY + 0.1, 0.42); neck.rotation.x = 0.5; body.add(neck);
    mesh(neck, cylGeo(1.2), toon(v.base), 0.1, 0.45, 0.11, 0, 0.45, 0, { rot: [0, 0, 0] });
    const head = new THREE.Group(); head.position.set(0, bodyY + 0.52, 0.62); body.add(head);
    blob(head, R, R * 0.9, R * 1.05, c.head, 0, 0, 0);
    blob(head, R * (pony ? 0.55 : 0.42), R * (pony ? 0.5 : 0.4), R * (pony ? 0.95 : 0.7), pony ? c.head : c.head, 0, -R * 0.3, R * 0.85);
    if (pony) blob(head, R * 0.5, R * 0.42, R * 0.35, c.muzzle, 0, -R * 0.42, R * 1.55);
    if (pony && v.blaze) blob(head, R * 0.14, R * 0.08, R * 1.0, '#ffffff', 0, R * 0.25, R * 0.75, { outline: false, rot: [-0.3, 0, 0] });
    blob(head, R * 0.16, R * 0.12, R * 0.12, c.nose, 0, -R * 0.2, R * (pony ? 1.85 : 1.5), { outline: false });
    const eyes = addFace(head, R, c, { eyeR: 0.2, eyeX: 0.5, iris: pony ? ['#3a2210', '#3a2210'] : null });
    const ears = addEars(head, R, pony ? 'pointy' : 'leaf', c, { size: pony ? 0.65 : 1.1 });
    if (pony) { // mane, forelock and flowing tail
      const mc = v.mane || '#2a1e18';
      for (let i = 0; i < 6; i++) blob(neck, 0.06, 0.1, 0.06, mc, 0, 0.1 + i * 0.13, -0.1, { rot: [0.3, 0, (i % 2 ? 0.25 : -0.25)] });
      blob(head, R * 0.32, R * 0.4, R * 0.25, mc, 0, R * 0.75, R * 0.5, { rot: [0.5, 0, 0] });
    }
    if (v.antlers) {
      const ant = toon('#e8d8b8'); const small = v.antlers === 'small', palm = v.antlers === 'palm';
      [-1, 1].forEach(s => {
        const a = new THREE.Group(); a.position.set(s * R * 0.35, R * 0.75, -R * 0.1); a.rotation.z = s * -0.35; head.add(a);
        mesh(a, cylGeo(0.7), ant, 0.03, small ? 0.15 : 0.4, 0.03, 0, small ? 0.15 : 0.4, 0);
        if (!small) for (let i = 0; i < 3; i++) {
          const b = new THREE.Group(); b.position.set(0, 0.12 + i * 0.1, 0); b.rotation.set(0.6, 0, s * (0.6 - i * 0.15)); a.add(b);
          mesh(b, cylGeo(0.6), ant, 0.022, 0.15, 0.022, 0, 0.15, 0, { outline: false });
        }
        if (palm) blob(a, 0.14, 0.1, 0.03, '#e8d8b8', 0, 0.38, 0);
      });
    }
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.9, 0); head.add(headTop);
    const tb = new THREE.Group(); tb.position.set(0, bodyY + 0.12, -0.55); body.add(tb);
    if (pony) {
      const joints = chain(tb, 5, 0.13, 0.08, 0.11, () => v.mane || '#2a1e18', -0.08, { fur: true });
      joints[0].rotation.x = -1.0;
      return finish({ root, body, head, headTop, legs, ears, eyes, joints, torso, legL, kind: 'quad', speed: 7 });
    }
    const joints = chain(tb, 1, 0.12, 0.08, 0.08, () => '#ffffff', 0.6);
    return finish({ root, body, head, headTop, legs, ears, eyes, joints, legL, kind: 'quad', deer: true, speed: 7 });
  }

  function squirrel(speciesId, v) {
    const c = scheme(v, speciesId); c.muzzle = v.accent; c.chest = v.accent;
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const tex = patternTex(Object.assign({}, v, { pattern: 'belly' })), R = 0.3;
    blob(body, 0.26, 0.36, 0.3, null, 0, 0.42, 0, { map: tex, rot: [Math.PI / 2 - 0.7, 0, 0] });
    blob(body, 0.17, 0.22, 0.12, v.accent, 0, 0.45, 0.2, { outline: false, rot: [-0.6, 0, 0] });
    [-1, 1].forEach(s => { blob(body, 0.12, 0.15, 0.2, v.base, s * 0.2, 0.2, -0.08); blob(body, 0.07, 0.05, 0.16, v.base, s * 0.2, 0.05, 0.08); });
    const legs = addLegs(body, [[-0.1, 0.24], [0.1, 0.24]], 0.36, 0.04, c);
    const head = new THREE.Group(); head.position.set(0, 0.78, 0.22); body.add(head);
    blob(head, R, R * 0.9, R * 0.95, c.head, 0, 0, 0);
    const eyes = addFace(head, R, c, { eyeR: 0.18 });
    addMuzzle(head, R, c, 0.06, { whiskers: true, w: 0.36 });
    const ears = addEars(head, R, 'pointy', c, { size: 0.75 });
    if (v.tufts) ears.forEach(e => blob(e, 0.03, 0.08, 0.03, v.base, 0, 0.2, 0, { outline: false }));
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.9, 0); head.add(headTop);
    const tb = new THREE.Group(); tb.position.set(0, 0.25, -0.3); body.add(tb);
    const joints = chain(tb, 7, 0.13, 0.13, 0.2, () => v.base, 0.32, { fur: true });
    joints[0].rotation.x = 0.9;
    return finish({ root, body, head, headTop, legs, ears, eyes, joints, legL: 0.2, kind: 'squirrel', speed: 14 });
  }

  function rodent(speciesId, v) {
    const c = scheme(v, speciesId);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const tex = patternTex(v); const isHam = speciesId === 'hamster', isRat = speciesId === 'rat', isChin = speciesId === 'chinchilla';
    const isRab = speciesId === 'rabbit', isCavy = speciesId === 'guineapig', isHog = speciesId === 'hedgehog';
    const bw = isHam ? 0.46 : isChin ? 0.44 : isRab || isCavy ? 0.42 : isHog ? 0.44 : 0.36, bl = isRat ? 0.62 : isHam ? 0.46 : isCavy ? 0.56 : isRab ? 0.54 : 0.5, bh = isHam ? 0.42 : isRab ? 0.42 : 0.36;
    const torso = blob(body, bw, bl, bh, null, 0, bh + 0.02, -0.05, { map: tex, rot: [Math.PI / 2, 0, 0] });
    if (v.coat !== 'h' && !isHog) furify(torso, tex, null, v.coat === 'l' || v.coat === 'f' ? 0.12 : v.coat === 'velvet' ? 0.02 : 0.05);
    if (isCavy && v.coat === 'l') blob(body, bw * 1.12, bl * 1.12, bh * 0.62, U.shade(v.base, 0.03), 0, bh * 0.6, -0.12, { map: tex, rot: [Math.PI / 2, 0, 0] });
    if (isCavy && v.coat === 'w') for (let i = 0; i < 6; i++) blob(body, 0.1, 0.07, 0.1, U.shade(v.base, 0.08), (i % 2 ? 1 : -1) * 0.18, bh * 1.75, 0.2 - i * 0.1, { ok: 1.04 });
    if (isRab) { blob(body, 0.1, 0.1, 0.1, v.pattern === 'dutch' || v.pattern === 'point' ? '#ffffff' : U.shade(v.accent, 0.1), 0, bh + 0.08, -bl * 1.0); if (v.coat === 'f') blob(body, bw * 1.15, bl * 1.1, bh * 1.1, v.base, 0, bh + 0.02, -0.05, { ok: 1.03 }); }
    if (isHog) { // spiny mantle + quills
      const acc = v.accent, mant = blob(body, bw * 1.04, bl * 1.05, bh * 1.02, U.shade(acc, 0.35), 0, bh + 0.06, -0.08, { ok: 1.03 });
      const n = Math.min(90, 26 + PS.gfx.seg * 3), qr = U.rng(U.hash(v.name)), up = new THREE.Vector3(0, 1, 0);
      const mats = [toon(acc), toon(U.shade(v.base, 0.05)), toon(U.shade(acc, 0.2))];
      for (let i = 0; i < n; i++) {
        const th = qr() * Math.PI * 2, ph = qr() * 1.2;
        const nx = Math.sin(ph) * Math.cos(th), ny = Math.cos(ph), nz = Math.sin(ph) * Math.sin(th) - 0.15;
        if (nz > 0.75 && ny < 0.6) continue;
        const q = new THREE.Mesh(coneGeo(), mats[i % 3]); q.scale.set(0.025, 0.14, 0.025);
        q.position.set(nx * bw * 0.95, bh + 0.06 + ny * bh * 0.95, -0.08 + nz * bl * 0.95);
        q.quaternion.setFromUnitVectors(up, new THREE.Vector3(nx, ny, nz - 0.3).normalize()); shadowize(q); body.add(q);
      }
    }
    const R = isHam ? 0.34 : isChin ? 0.32 : isRab ? 0.3 : isCavy ? 0.31 : isHog ? 0.25 : 0.28;
    const head = new THREE.Group(); head.position.set(0, bh + 0.12, bl * 0.75); body.add(head);
    const sk = blob(head, R, R * 0.9, R * (isHam ? 0.85 : 1.05), c.head, 0, 0, 0);
    if (v.coat !== 'h' && !isHog) furify(sk, null, c.head, 0.05);
    if (isRab && v.coat === 'mane') blob(head, R * 1.28, R * 1.18, R * 0.8, U.shade(v.base, 0.04), 0, -R * 0.02, -R * 0.25, { ok: 1.03 });
    if (v.pattern === 'dutch') blob(head, R * 0.32, R * 0.55, R * 0.4, v.accent, 0, R * 0.1, R * 0.7, { outline: false });
    const cheeks = [];
    if (isHam || isChin) [-1, 1].forEach(s => cheeks.push(blob(head, R * (isHam ? 0.42 : 0.3), R * (isHam ? 0.38 : 0.28), R * 0.4, U.shade(v.accent, 0), s * R * 0.62, -R * 0.3, R * 0.25, { ok: 1.04 })));
    const eyes = addFace(head, R, c, { eyeR: isChin ? 0.2 : 0.16, eyeX: 0.45 });
    addMuzzle(head, R, c, isRat ? 0.12 : isHog ? 0.34 : isCavy ? 0.1 : 0.04, { whiskers: !isHog, w: isHog ? 0.3 : 0.34 });
    const ears = isRab ? addEars(head, R, v.ears === 'lop' ? 'lop' : 'long', c, { size: v.ears === 'short' ? 0.6 : v.ears === 'lop' ? 1.25 : v.size > 1.3 ? 1.15 : 1 })
      : addEars(head, R, 'round', c, { size: isChin ? 1.35 : v.ears === 'b' ? 1.2 : isHam ? 0.6 : isCavy ? 0.7 : isHog ? 0.62 : 0.95 });
    if (isCavy) ears.forEach(e => { e.rotation.x = 0.8; });
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.9, 0); head.add(headTop);
    const legs = addLegs(body, [[-0.18, 0.25], [0.18, 0.25], [-0.2, -0.3], [0.2, -0.3]], isRab ? 0.2 : isCavy || isHog ? 0.1 : 0.14, 0.05, c);
    if (isRab) legs.slice(2).forEach(l => blob(l, 0.07, 0.04, 0.17, c.paws, 0, -0.16, 0.08));
    let joints = [];
    if (v.tail !== 'none') {
      const tb = new THREE.Group(); tb.position.set(0, 0.2, -bl * 0.95); body.add(tb);
      joints = isChin ? chain(tb, 6, 0.1, 0.09, 0.12, () => v.base, 0.35, { fur: true })
        : chain(tb, isRat ? 11 : 9, 0.1, 0.035, 0.018, () => c.tail, 0.04);
    }
    const m = finish({ root, body, head, headTop, legs, ears, eyes, joints, cheeks: isHam ? cheeks : null, legL: 0.1, kind: 'rodent', speed: isRab ? 12 : 16 });
    if (isRab) m.hop = true;
    return m;
  }

  function bird(speciesId, v) {
    const c = scheme(v, speciesId);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const tex = patternTex(v); const R = 0.24;
    let headCol = v.base, wingCol = U.shade(v.base, -0.08), tailCol = U.shade(v.base, -0.12), cheek = null;
    if (v.pattern === 'cockatiel') { headCol = v.accent; cheek = '#ff8a3a'; }
    if (v.pattern === 'lovebird') { headCol = v.accent; }
    if (v.pattern === 'grey') { tailCol = v.accent; }
    if (v.pattern === 'macaw') { wingCol = v.accent; tailCol = v.accent; }
    if (v.name.includes('Budgerigar') || v.name.includes('Canary')) headCol = v.accent;
    blob(body, 0.27, 0.36, 0.3, null, 0, 0.45, 0, { map: tex, rot: [Math.PI / 2 - 0.5, 0, 0] });
    const head = new THREE.Group(); head.position.set(0, 0.78, 0.14); body.add(head);
    blob(head, R, R, R, headCol, 0, 0, 0);
    const eyes = addFace(head, R, { mask: null }, { eyeR: 0.17, eyeX: 0.55, eyeZ: 0.7, blush: false });
    if (cheek) [-1, 1].forEach(s => blob(head, R * 0.2, R * 0.2, R * 0.06, cheek, s * R * 0.75, -R * 0.2, R * 0.45, { outline: false, rot: [0, s * 1.0, 0] }));
    const beak = new THREE.Group(); beak.position.set(0, -R * 0.15, R * 0.85); beak.rotation.x = Math.PI / 2 + 0.3; head.add(beak);
    mesh(beak, coneGeo(), toon(v.beak || '#f0b060'), R * 0.28, R * (v.size > 1.2 ? 0.7 : 0.5), R * 0.26, 0, 0, 0);
    if (v.crest) for (let i = 0; i < 4; i++) mesh(head, coneGeo(), toon(v.pattern === 'cockatiel' ? v.accent : v.accent), 0.04, 0.22 - i * 0.03, 0.03, 0, R * 0.85, -i * 0.05, { rot: [-0.5 - i * 0.2, 0, 0] });
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.95, 0); head.add(headTop);
    const wings = [];
    [-1, 1].forEach(s => {
      const w = new THREE.Group(); w.position.set(s * 0.25, 0.56, 0.0); body.add(w);
      blob(w, 0.06, 0.2, 0.3, wingCol, s * 0.02, -0.05, -0.12, { rot: [0.5, 0, 0] }); wings.push(w);
      blob(w, 0.05, 0.12, 0.16, U.shade(wingCol, -0.18), s * 0.025, -0.16, -0.32, { rot: [0.6, 0, 0], outline: false });
    });
    const tb = new THREE.Group(); tb.position.set(0, 0.32, -0.3); body.add(tb);
    const joints = [];
    [-0.25, 0, 0.25].forEach(a => { const j = new THREE.Group(); j.rotation.set(-0.5, a, 0); tb.add(j); blob(j, 0.07, 0.02, v.pattern === 'macaw' ? 0.38 : 0.22, tailCol, 0, 0, -0.15); joints.push(j); });
    const legs = [];
    [-1, 1].forEach(s => { const p = new THREE.Group(); p.position.set(s * 0.09, 0.22, 0.03); body.add(p);
      mesh(p, cylGeo(1), toon('#e0a080'), 0.02, 0.2, 0.02, 0, 0, 0, { outline: false });
      for (let k = -1; k <= 1; k++) mesh(p, cylGeo(1), toon('#e0a080'), 0.015, 0.07, 0.015, 0, -0.2, 0, { rot: [1.4, k * 0.4, 0], outline: false });
      legs.push(p); });
    return finish({ root, body, head, headTop, legs, ears: [], eyes, joints, wings, legL: 0.22, kind: 'bird', speed: 10 });
  }

  function fish(speciesId, v) {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const tex = patternTex(v);
    const tall = v.fins === 'tall';
    blob(body, 0.16, 0.42, tall ? 0.42 : 0.26, null, 0, 0, 0, { map: tex, rot: [Math.PI / 2, 0, 0] });
    const head = new THREE.Group(); head.position.set(0, 0.02, 0.28); body.add(head);
    const eyes = [];
    [-1, 1].forEach(s => { const e = blob(head, 0.06, 0.07, 0.05, '#1a1418', s * 0.12, 0.03, 0.02, { outline: false, rot: [0, s * 1.3, 0] });
      const h = new THREE.Mesh(sphereGeo(), new THREE.MeshBasicMaterial({ color: 0xffffff })); h.scale.setScalar(0.35); h.position.set(0.3, 0.35, 0.7); e.add(h); eyes.push(e); });
    blob(head, 0.06, 0.04, 0.03, U.shade(v.base, -0.2), 0, -0.04, 0.14, { outline: false });
    if (/Koi|Corydoras/.test(v.name)) [-1, 1].forEach(s => mesh(head, coneGeo(), toon(U.shade(v.base, -0.1)), 0.012, 0.12, 0.012, s * 0.04, -0.06, 0.13, { rot: [1.9, 0, s * 0.5], outline: false }));
    const headTop = new THREE.Object3D(); headTop.position.set(0, 0.3, 0); head.add(headTop);
    const finCol = v.fins === 'veil' || v.fins === 'fan' ? v.accent : U.shade(v.base, 0.05);
    const finMat = toon(finCol, null, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const tail = new THREE.Group(); tail.position.set(0, 0, -0.4); body.add(tail);
    const big = v.fins === 'veil' ? 2.1 : v.fins === 'long' ? 1.6 : v.fins === 'fan' ? 1.5 : 1;
    blob(tail, 0.02, 0.18 * big, 0.16 * big, null, 0, 0.05 * big, -0.13 * big, { mat: finMat, rot: [-0.5, 0, 0] });
    blob(tail, 0.02, 0.18 * big, 0.16 * big, null, 0, -0.05 * big, -0.13 * big, { mat: finMat, rot: [0.5, 0, 0] });
    blob(body, 0.015, tall ? 0.35 : 0.14, 0.2, null, 0, tall ? 0.42 : 0.25, -0.05, { mat: finMat, rot: [0.3, 0, 0] });
    if (tall) blob(body, 0.015, 0.35, 0.2, null, 0, -0.42, -0.05, { mat: finMat, rot: [-0.3, 0, 0] });
    const wings = [];
    [-1, 1].forEach(s => { const f = new THREE.Group(); f.position.set(s * 0.14, -0.05, 0.1); body.add(f); blob(f, 0.01, 0.06, 0.1, null, 0, 0, -0.08, { mat: finMat }); wings.push(f); });
    return finish({ root, body, head, headTop, legs: [], ears: [], eyes, joints: [tail], wings, legL: 0, kind: 'fish', speed: 6 });
  }

  function snake(speciesId, v) {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const N = Math.max(14, Math.round(PS.gfx.seg * 1.1)), spacing = 0.075 * 32 / N * 1.15;
    const r = U.rng(U.hash(v.name));
    const colorAt = (i) => {
      const t = i / N;
      switch (v.pattern) {
        case 'bands': return Math.floor(i / 2) % 2 ? v.accent : v.base;
        case 'tricolor': return ['#e02a2a', '#1e1e1e', '#f6e05a', '#1e1e1e'][Math.floor(i / 2) % 4];
        case 'stripe': return i % 4 === 0 ? v.accent : v.base;
        case 'spot': return r() > 0.82 ? v.accent : v.base;
        case 'blotch': return Math.floor(i / 3) % 2 ? v.accent : v.base;
        default: return t > 0.5 ? U.shade(v.base, -0.05) : v.base;
      }
    };
    const segs = [];
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const rad = 0.09 * (i < 3 ? 0.85 + i * 0.07 : 1 - Math.pow(t, 2.5) * 0.85);
      const s = blob(body, rad, rad * 0.85, spacing * 0.9 + rad * 0.5, colorAt(i), 0, rad * 0.85, -i * spacing, { ok: 1.08 });
      s.userData.rad = rad; segs.push(s);
    }
    const head = new THREE.Group(); head.position.set(0, 0.09, 0.06); body.add(head);
    blob(head, 0.11, 0.075, 0.15, v.base === '#1e1e1e' ? '#2a2a2a' : v.base, 0, 0, 0.02);
    const eyes = [];
    [-1, 1].forEach(s => { const e = blob(head, 0.035, 0.04, 0.03, '#1a1418', s * 0.08, 0.03, 0.07, { outline: false, rot: [0, s * 0.9, 0] });
      const h = new THREE.Mesh(sphereGeo(), new THREE.MeshBasicMaterial({ color: 0xffffff })); h.scale.setScalar(0.35); h.position.set(0.3, 0.35, 0.7); e.add(h); eyes.push(e); });
    const tongue = new THREE.Group(); tongue.position.set(0, -0.02, 0.17); head.add(tongue);
    [-1, 1].forEach(s => mesh(tongue, cylGeo(1), toon('#e8304a'), 0.008, 0.12, 0.008, s * 0.01, 0, 0, { rot: [-Math.PI / 2, s * 0.2, 0], outline: false }));
    tongue.visible = false;
    const headTop = new THREE.Object3D(); headTop.position.set(0, 0.1, 0); head.add(headTop);
    const m = finish({ root, body, head, headTop, legs: [], ears: [], eyes, joints: [], legL: 0, kind: 'snake', speed: 5 });
    m.snake = { segs, spacing, tongue };
    return m;
  }

  // =====================================================================
  //  v3 BUILDERS: primates, turtles, lizards (+axolotl), frogs
  // =====================================================================
  function primate(speciesId, v) {
    const P = v.prim || {}, b = P.build || 'monkey';
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    let tL = 0.6, tW = 0.42, tH = 0.44, armL = 0.46, legL = 0.44, limbR = 0.065, R = 0.34, muz = 0.08;
    switch (b) {
      case 'chimp': tL = 0.6; tW = 0.5; tH = 0.55; armL = 0.6; legL = 0.42; limbR = 0.085; R = 0.36; muz = 0.2; break;
      case 'gorilla': tL = 0.7; tW = 0.72; tH = 0.68; armL = 0.68; legL = 0.38; limbR = 0.13; R = 0.36; muz = 0.12; break;
      case 'orang': tL = 0.6; tW = 0.62; tH = 0.6; armL = 0.74; legL = 0.36; limbR = 0.09; R = 0.35; muz = 0.16; break;
      case 'gibbon': tL = 0.46; tW = 0.36; tH = 0.4; armL = 0.84; legL = 0.42; limbR = 0.055; R = 0.3; muz = 0.05; break;
      case 'spider': tL = 0.5; tW = 0.36; tH = 0.4; armL = 0.64; legL = 0.62; limbR = 0.055; R = 0.3; muz = 0.07; break;
      case 'macaque': tL = 0.62; tW = 0.44; tH = 0.46; armL = 0.44; legL = 0.46; limbR = 0.075; R = 0.33; muz = 0.18; break;
      case 'marmoset': tL = 0.5; tW = 0.38; tH = 0.38; armL = 0.3; legL = 0.32; limbR = 0.06; R = 0.36; muz = 0.03; break;
      case 'lemur': tL = 0.68; tW = 0.4; tH = 0.42; armL = 0.42; legL = 0.5; limbR = 0.065; R = 0.3; muz = 0.26; break;
      case 'tiny': tL = 0.5; tW = 0.38; tH = 0.4; armL = 0.34; legL = 0.38; limbR = 0.055; R = 0.38; muz = 0.04; break;
    }
    const ape = ['chimp', 'gorilla', 'orang', 'gibbon'].includes(b);
    const face = P.face || U.shade(v.base, 0.3), hands = P.hands || (ape ? face : U.shade(P.limbs || v.base, -0.15));
    const limbCol = P.limbs || v.base, fluffy = v.coat === 'l' || v.coat === 'f';
    const tex = patternTex(v);
    // torso, tilted so the shoulders sit higher than the hips (knuckle-walk stance)
    const tilt = Math.atan2(armL - legL, tL * 0.64), torsoY = (armL + legL) / 2 + tH * 0.18;
    const torso = blob(body, tW / 2, tL / 2, tH / 2, null, 0, torsoY, 0, { map: tex, rot: [Math.PI / 2 - tilt, 0, 0] });
    furify(torso, tex, null, fluffy ? 0.14 : 0.05);
    if (fluffy) blob(body, tW * 0.56, tL * 0.4, tH * 0.42, U.shade(v.base, 0.04), 0, torsoY - tH * 0.08, 0, { rot: [Math.PI / 2 - tilt, 0, 0], ok: 1.03 });
    if (P.saddle) blob(body, tW * 0.36, tL * 0.3, tH * 0.16, P.saddle, 0, torsoY + tH * 0.38, -tL * 0.12, { outline: false, rot: [Math.PI / 2 - tilt, 0, 0] });
    if (v.pattern === 'belly' || ape) blob(body, tW * 0.3, tL * 0.3, tH * 0.2, U.shade(ape ? face : v.accent, ape ? -0.05 : 0), 0, torsoY - tH * 0.3, tL * 0.08, { outline: false, rot: [Math.PI / 2 - tilt, 0, 0] });
    // limbs: front arms are long, hands are bare-skinned
    const limb = (x, z, len, r, col, hand) => {
      const pv = new THREE.Group(); pv.position.set(x, len, z); body.add(pv);
      const up = mesh(pv, cylGeo(0.8), toon(col), r, len - r * 0.5, r, 0, 0, 0);
      if (fluffy || b === 'orang') furify(up, null, col, 0.12);
      blob(pv, r * 1.3, r * 0.75, r * 1.5, hand, 0, -len + r * 0.55, r * 0.3);
      return pv;
    };
    const fx = tW * 0.38, fz = tL * 0.34;
    const legs = [limb(-fx, fz, armL, limbR, limbCol, hands), limb(fx, fz, armL, limbR, limbCol, hands),
      limb(-fx * 0.85, -fz, legL, limbR * 1.05, limbCol, hands), limb(fx * 0.85, -fz, legL, limbR * 1.05, limbCol, hands)];
    legs.forEach((l, i) => { l.userData.front = i < 2; l.userData.side = i % 2 ? 1 : -1; });
    // head
    const head = new THREE.Group(); head.position.set(0, armL + tH * 0.42 + R * 0.35, tL * 0.5 + R * (ape ? 0.15 : 0.35)); body.add(head);
    const skull = blob(head, R, R * 0.95, R * 0.92, v.base, 0, 0, 0);
    furify(skull, null, v.base, fluffy ? 0.1 : 0.04);
    if (P.cap) blob(head, R * 0.92, R * 0.48, R * 0.86, P.cap, 0, R * 0.48, -R * 0.06, { ok: 1.03 });
    if (b === 'gorilla') blob(head, R * 0.3, R * 0.5, R * 0.55, P.cap || v.base, 0, R * 0.72, -R * 0.2);
    if (P.mane) blob(head, R * 1.4, R * 1.32, R * 0.95, P.mane, 0, -R * 0.02, -R * 0.28, { ok: 1.03 });
    if (P.ruff) blob(head, R * 1.16, R * 1.12, R * 0.5, P.ruff, 0, -R * 0.12, R * 0.12, { ok: 1.03 });
    if (P.ringFace) blob(head, R * 0.76, R * 0.8, R * 0.26, P.ringFace, 0, -R * 0.06, R * 0.63, { outline: false });
    if (P.cheekpads) [-1, 1].forEach(s => blob(head, R * 0.46, R * 0.78, R * 0.12, U.shade(face, -0.12), s * R * 0.86, -R * 0.06, R * 0.5, { rot: [0, s * 0.55, 0] }));
    // bare face disc
    blob(head, R * (b === 'lemur' ? 0.55 : 0.66), R * 0.7, R * 0.3, face, 0, -R * 0.06, R * 0.7, { outline: false });
    if (ape || b === 'macaque') blob(head, R * 0.62, R * 0.13, R * 0.22, U.shade(face, -0.12), 0, R * 0.3, R * 0.8, { outline: false }); // brow ridge
    if (muz > 0.03) {
      const mz = blob(head, R * (b === 'lemur' ? 0.3 : 0.42), R * (b === 'lemur' ? 0.24 : 0.3), R * 0.26 + muz * 0.65, P.muzzle || U.shade(face, 0.08), 0, -R * 0.36, R * 0.76 + muz * 0.42, { ok: 1.03 });
      [-1, 1].forEach(s => blob(head, R * 0.05, R * 0.035, R * 0.03, '#2a1e1a', s * R * 0.09, -R * 0.24, R * 1.0 + muz * 0.85, { outline: false }));
      if (b === 'lemur') blob(head, R * 0.1, R * 0.08, R * 0.08, '#1a1414', 0, -R * 0.26, R * 1.0 + muz * 1.05, { outline: false });
      blob(head, R * 0.22, R * 0.02, R * 0.03, '#3a2420', 0, -R * 0.5, R * 0.95 + muz * 0.7, { outline: false });
      if (P.lips) blob(head, R * 0.2, R * 0.06, R * 0.05, P.lips, 0, -R * 0.52, R * 0.93 + muz * 0.7, { outline: false });
    } else {
      [-1, 1].forEach(s => blob(head, R * 0.045, R * 0.03, R * 0.03, '#2a1e1a', s * R * 0.07, -R * 0.2, R * 0.99, { outline: false }));
      blob(head, R * 0.16, R * 0.02, R * 0.03, '#3a2420', 0, -R * 0.38, R * 0.95, { outline: false });
    }
    const big = P.bigEyes === 2 ? 0.36 : P.bigEyes ? 0.27 : ape ? 0.14 : 0.17;
    const iris = P.eye || (ape ? '#5a3418' : '#4a2a14');
    const eyes = addFace(head, R, { mask: P.mask || null }, { eyeR: big, eyeX: P.bigEyes ? 0.4 : 0.3, eyeY: 0.12, eyeZ: 0.9, iris: [iris, iris], blush: !ape });
    if (P.brows) [-1, 1].forEach(s => blob(head, R * 0.2, R * 0.06, R * 0.05, P.brows, s * R * 0.3, R * 0.34, R * 0.88, { outline: false, rot: [0, 0, s * -0.15] }));
    // ears
    const ears = [];
    if (b === 'lemur' || b === 'tiny') ears.push(...addEars(head, R, P.bigEars ? 'big' : 'small', { ears: v.base, earIn: U.shade(face, 0.1) }, { size: P.bigEars ? 1.25 : 0.8 }));
    else [-1, 1].forEach(s => {
      const pv = new THREE.Group(); pv.position.set(s * R * 0.94, R * 0.06, -R * 0.04); head.add(pv); ears.push(pv);
      const es = b === 'chimp' ? 1.2 : b === 'gorilla' || b === 'orang' ? 0.7 : 0.9;
      blob(pv, R * 0.1, R * 0.24 * es, R * 0.2 * es, ape ? face : U.shade(face, -0.05), 0, 0, 0, { rot: [0, s * 0.5, 0] });
      blob(pv, R * 0.05, R * 0.15 * es, R * 0.12 * es, U.shade(face, -0.15), s * R * 0.03, 0, R * 0.02, { outline: false, rot: [0, s * 0.5, 0] });
    });
    if (P.tufts) [-1, 1].forEach(s => blob(head, R * 0.32, R * 0.44, R * 0.09, P.tufts, s * R * 0.98, R * 0.12, -R * 0.08, { rot: [0, s * 0.45, s * -0.25] }));
    if (P.crest) { blob(head, R * 0.55, R * 0.55, R * 0.8, P.crest, 0, R * 0.6, -R * 0.35); blob(head, R * 0.35, R * 0.4, R * 0.5, P.crest, 0, R * 0.85, -R * 0.75); }
    if (P.horns) [-1, 1].forEach(s => blob(head, R * 0.12, R * 0.22, R * 0.12, P.horns, s * R * 0.32, R * 0.86, R * 0.1));
    if (P.mustache) [-1, 1].forEach(s => blob(head, R * 0.1, R * 0.52, R * 0.08, P.mustache, s * R * 0.32, -R * 0.68, R * 0.86, { rot: [0.2, 0, s * 0.45] }));
    if (P.beard) blob(head, R * 0.46, R * 0.42, R * 0.32, P.beard, 0, -R * 0.78, R * 0.5);
    if (P.sac) blob(head, R * 0.5, R * 0.45, R * 0.48, P.sac, 0, -R * 0.88, R * 0.42);
    if (P.cheeks) [-1, 1].forEach(s => blob(head, R * 0.2, R * 0.32, R * 0.1, P.cheeks, s * R * 0.56, -R * 0.22, R * 0.84, { outline: false }));
    if (P.part) [-1, 1].forEach(s => blob(head, R * 0.5, R * 0.25, R * 0.5, U.shade(v.base, 0.05), s * R * 0.42, R * 0.72, -R * 0.05, { rot: [0, 0, s * -0.5] }));
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.95, 0); head.add(headTop);
    // tail
    let joints = [];
    const tt = P.tail || (ape ? 'none' : 'long');
    if (tt !== 'none') {
      const tb = new THREE.Group(); tb.position.set(0, legL + tH * 0.2, -tL * 0.48); body.add(tb);
      const tc = P.tailCol || v.base;
      const cfg = { long: [9, 0.11, 0.045, 0.032, -0.02, -0.7], curl: [10, 0.11, 0.045, 0.03, 0.2, 0.35], ring: [10, 0.11, 0.07, 0.06, -0.1, 1.25],
        bushy: [8, 0.11, 0.11, 0.1, 0.02, 0.15], short: [2, 0.07, 0.05, 0.04, 0.3, 0.5], thin: [10, 0.1, 0.022, 0.016, 0.02, -0.4] }[tt] || [9, 0.11, 0.045, 0.032, 0, -0.6];
      const sc = b === 'marmoset' || b === 'tiny' ? 1.15 : 1;
      joints = chain(tb, cfg[0], cfg[1] * sc, cfg[2], cfg[3], (i) => (tt === 'ring' && P.ring && i % 2 ? P.ring : tc), cfg[4], { fur: tt === 'bushy' || tt === 'ring' });
      if (joints.length) joints[0].rotation.x = cfg[5];
      if (tt === 'thin') blob(joints[joints.length - 1], 0.04, 0.04, 0.1, U.shade(tc, -0.1), 0, 0, -0.1);
      if (tt === 'curl' && joints.length > 3) joints.slice(-3).forEach(j => { j.rotation.x = 0.55; });
    }
    return finish({ root, body, head, headTop, legs, ears, eyes, joints, torso, legL: legL * 0.6, kind: 'primate', speed: b === 'tiny' || b === 'marmoset' ? 12 : 8 });
  }

  function turtle(speciesId, v) {
    const c = scheme(v, speciesId); c.legs = v.base; c.paws = U.shade(v.base, -0.1);
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const dome = v.dome || 1, shellCol = v.shell || U.shade(v.base, -0.2), sc = U.shade(shellCol, 0.14);
    const torso = blob(body, 0.42, 0.24 * dome, 0.52, shellCol, 0, 0.26, 0, { ok: 1.04 });
    blob(body, 0.4, 0.07, 0.48, U.shade(v.accent, 0.25), 0, 0.17, 0, { outline: false });
    const plates = [[0, 1, -0.24], [0, 1, 0.02], [0, 1, 0.27], [-0.22, 0.72, -0.2], [0.22, 0.72, -0.2], [-0.22, 0.72, 0.14], [0.22, 0.72, 0.14], [-0.3, 0.4, 0.38], [0.3, 0.4, 0.38], [-0.3, 0.4, -0.38], [0.3, 0.4, -0.38]];
    plates.forEach(([x, hy, z]) => blob(body, 0.12, 0.035, 0.12, sc, x, 0.26 + 0.24 * dome * hy * 0.97, z, { outline: false, rot: [z * 0.9 * (hy < 1 ? 1.4 : 1), 0, -x * 2.2] }));
    if (v.rim) for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; blob(body, 0.06, 0.03, 0.06, v.rim, Math.sin(a) * 0.41, 0.22, Math.cos(a) * 0.5, { outline: false }); }
    const legs = addLegs(body, [[-0.3, 0.3], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3]], 0.2, 0.085, c, { hoof: true });
    const head = new THREE.Group(); head.position.set(0, 0.26, 0.58); body.add(head);
    mesh(head, cylGeo(1), toon(v.base), 0.08, 0.16, 0.08, 0, 0, -0.1, { rot: [-Math.PI / 2, 0, 0] });
    const R = 0.15;
    blob(head, R * 0.95, R * 0.85, R * 1.15, v.base, 0, 0.02, 0.06);
    if (v.cheek) [-1, 1].forEach(s => blob(head, R * 0.18, R * 0.12, R * 0.45, v.cheek, s * R * 0.82, -R * 0.02, -R * 0.1, { outline: false }));
    if (v.accent && v.pattern === 'scute' && !v.cheek) for (let i = 0; i < 4; i++) blob(head, R * 0.12, R * 0.1, R * 0.08, v.accent, (i % 2 ? 1 : -1) * R * 0.4, R * (0.2 + i * 0.1), R * 0.4, { outline: false });
    blob(head, R * 0.5, R * 0.03, R * 0.06, '#2a2018', 0, -R * 0.4, R * 0.95, { outline: false });
    const eyes = addFace(head, R, { mask: null }, { eyeR: 0.2, eyeX: 0.55, eyeY: 0.25, eyeZ: 0.75, blush: false, iris: ['#6a4a1a', '#6a4a1a'] });
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * 0.9, 0.05); head.add(headTop);
    const tb = new THREE.Group(); tb.position.set(0, 0.2, -0.5); body.add(tb);
    const joints = chain(tb, 2, 0.07, 0.05, 0.02, () => v.base, 0.1);
    return finish({ root, body, head, headTop, legs, ears: [], eyes, joints, torso, legL: 0.12, kind: 'turtle', speed: 4 });
  }

  function lizard(speciesId, v) {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const ax = !!v.axolotl, cham = !!v.chameleon, gecko = !!v.gecko;
    const tex = patternTex(v);
    const bL = ax ? 0.62 : cham ? 0.55 : 0.72, bW = ax ? 0.34 : cham ? 0.22 : gecko ? 0.34 : 0.32, bH = cham ? 0.42 : ax ? 0.22 : 0.22;
    const legL = cham ? 0.3 : v.skink ? 0.08 : 0.14, bodyY = legL + bH * 0.35;
    const torso = blob(body, bW / 2, bL / 2, bH / 2, null, 0, bodyY, 0, { map: tex, rot: [Math.PI / 2, 0, 0] });
    const c = { legs: v.base, paws: v.feet || U.shade(v.base, -0.08) };
    const legs = addLegs(body, [[-bW * 0.45, bL * 0.3], [bW * 0.45, bL * 0.3], [-bW * 0.45, -bL * 0.3], [bW * 0.45, -bL * 0.3]], legL + 0.06, ax ? 0.035 : 0.045, c);
    if (!cham) legs.forEach(l => { l.rotation.z = l.userData.side * 0.7; });
    const R = ax ? 0.2 : cham ? 0.15 : 0.15;
    const head = new THREE.Group(); head.position.set(0, bodyY + (cham ? 0.06 : 0.02), bL * 0.5 + 0.04); body.add(head);
    blob(head, R * (ax ? 1.25 : 0.9), R * (ax ? 0.6 : 0.62), R * 1.1, v.base, 0, 0, R * 0.45);
    blob(head, R * (ax ? 0.75 : 0.45), R * 0.02, R * 0.04, '#2a1e1a', 0, -R * 0.22, R * 1.5, { outline: false, rot: [0, 0, 0] });
    const eyes = addFace(head, R, { mask: null }, ax ? { eyeR: 0.13, eyeX: 0.62, eyeY: 0.25, eyeZ: 1.15 } :
      { eyeR: gecko ? 0.3 : 0.22, eyeX: 0.7, eyeY: 0.28, eyeZ: 0.95, blush: false, iris: [gecko ? '#b8a070' : '#c89030', gecko ? '#b8a070' : '#c89030'] });
    if (cham) eyes.forEach(e => blob(e.parent, R * 0.32, R * 0.32, R * 0.3, v.base, e.position.x * 1.02, e.position.y, e.position.z - R * 0.08, { ok: 1.03 }));
    if (cham) blob(head, R * 0.55, R * 0.9, R * 0.7, v.base, 0, R * 0.6, -R * 0.2, { rot: [-0.5, 0, 0] });
    if (v.lashes) [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) mesh(head, coneGeo(), toon(U.shade(v.base, 0.1)), R * 0.05, R * 0.2, R * 0.05, s * R * (0.45 + i * 0.12), R * 0.55, R * (0.6 - i * 0.2), { outline: false, rot: [-0.3, 0, s * -0.4] }); });
    if (v.beard) for (let i = -3; i <= 3; i++) mesh(head, coneGeo(), toon(U.shade(v.base, -0.15)), R * 0.06, R * 0.28, R * 0.06, i * R * 0.18, -R * 0.45, R * (0.5 - Math.abs(i) * 0.12), { outline: false, rot: [Math.PI - 0.4, 0, -i * 0.25] });
    if (v.beard) for (let i = 0; i < 6; i++) [-1, 1].forEach(s => mesh(body, coneGeo(), toon(U.shade(v.base, -0.1)), 0.02, 0.07, 0.02, s * bW * 0.48, bodyY, bL * (0.3 - i * 0.12), { outline: false, rot: [0, 0, -s * 1.4] }));
    if (v.crest) for (let i = 0; i < 9; i++) mesh(body, coneGeo(), toon(U.shade(v.base, -0.1)), 0.02, 0.1 - i * 0.006, 0.02, 0, bodyY + bH * 0.45, bL * (0.45 - i * 0.12), { outline: false, rot: [-0.3, 0, 0] });
    if (v.dewlap) blob(head, R * 0.1, R * 0.5, R * 0.5, U.shade(v.base, 0.1), 0, -R * 0.65, R * 0.2);
    let tongue = null;
    if (v.blueTongue) { tongue = blob(head, R * 0.2, R * 0.05, R * 0.25, '#3a6ae8', 0, -R * 0.25, R * 1.6, { outline: false }); tongue.visible = false; }
    if (ax) { // feathery external gills + dorsal fin
      [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) {
        const g = new THREE.Group(); g.position.set(s * R * 1.05, R * (0.4 - k * 0.3), -R * 0.05); g.rotation.set(0.3, s * 0.4, s * (0.9 - k * 0.55)); head.add(g);
        mesh(g, cylGeo(0.6), toon(v.axolotl), 0.025, 0.22, 0.025, 0, 0.22, 0, { outline: false, rot: [Math.PI, 0, 0] });
        for (let f = 0; f < 4; f++) blob(g, 0.022, 0.04, 0.012, U.shade(v.axolotl, 0.15), (f % 2 ? 1 : -1) * 0.03, 0.06 + f * 0.045, 0, { outline: false });
      } });
      blob(body, 0.012, bL * 0.4, 0.05, U.shade(v.base, 0.15), 0, bodyY + bH * 0.5, -bL * 0.1, { outline: false, rot: [Math.PI / 2, 0, 0] });
    }
    const headTop = new THREE.Object3D(); headTop.position.set(0, R * (cham ? 1.2 : 0.7), R * 0.3); head.add(headTop);
    const tb = new THREE.Group(); tb.position.set(0, bodyY, -bL * 0.46); body.add(tb);
    const fat = v.fatTail ? 1.5 : 1, spot = v.pattern === 'spot' || v.pattern === 'stripes';
    const joints = chain(tb, cham ? 9 : 8, ax ? 0.08 : 0.1, bH * 0.42 * fat, 0.015, (i) => (spot && i % 2 ? v.accent : v.base), cham ? 0.42 : 0.02);
    if (cham && joints.length) joints[0].rotation.x = -0.4;
    if (ax) joints.forEach(j => blob(j, 0.008, 0.06, 0.06, U.shade(v.base, 0.15), 0, 0, -0.04, { outline: false }));
    return finish({ root, body, head, headTop, legs, ears: [], eyes, joints, torso, tongue, legL: legL * 0.6, kind: 'lizard', speed: 11 });
  }

  function frog(speciesId, v) {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const tex = patternTex(v), w = v.bigMouth ? 1.25 : 1;
    const torso = blob(body, 0.36 * w, 0.34, 0.26, null, 0, 0.3, -0.02, { map: tex, rot: [Math.PI / 2 - 0.4, 0, 0] });
    blob(body, 0.3 * w, 0.2, 0.2, U.shade(v.accent, 0.1), 0, 0.24, 0.12, { outline: false, rot: [-0.5, 0, 0] });
    const head = new THREE.Group(); head.position.set(0, 0.42, 0.22); body.add(head);
    blob(head, 0.3 * w, 0.18, 0.24, v.base, 0, 0, 0.02);
    const throat = blob(head, 0.2 * w, 0.1, 0.16, U.shade(v.accent, 0.2), 0, -0.12, 0.06, { outline: false });
    blob(head, 0.24 * w, 0.012, 0.03, '#2a1e1a', 0, -0.04, 0.24, { outline: false });
    if (v.brow) blob(head, 0.3 * w, 0.08, 0.16, U.shade(v.base, 0.05), 0, 0.12, -0.04);
    const eyes = [], iris = v.eye || '#d8b030';
    [-1, 1].forEach(s => {
      blob(head, 0.1, 0.1, 0.1, v.base, s * 0.17 * w, 0.13, 0.06);
      const e = new THREE.Mesh(sphereGeo(), toon(iris)); e.scale.set(0.085, 0.085, 0.085); e.position.set(s * 0.18 * w, 0.16, 0.1); head.add(e);
      const pu = new THREE.Mesh(sphereGeo(), toon('#141014')); pu.scale.set(0.55, 0.3, 0.45); pu.position.set(0, 0, 0.62); e.add(pu);
      const hl = new THREE.Mesh(sphereGeo(), new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.scale.setScalar(0.25); hl.position.set(0.3, 0.4, 0.78); e.add(hl);
      eyes.push(e);
    });
    const face = new THREE.Object3D(); face.position.set(0, 0.16, 0.2); head.add(face); head.userData.face = face;
    const feet = v.feet || U.shade(v.base, -0.05), legs = [];
    [-1, 1].forEach(s => { // front legs
      const pv = new THREE.Group(); pv.position.set(s * 0.2 * w, 0.22, 0.2); body.add(pv);
      mesh(pv, cylGeo(0.8), toon(v.base), 0.045, 0.18, 0.045, 0, 0, 0, { rot: [0, 0, s * 0.3] });
      blob(pv, 0.07, 0.025, 0.07, feet, s * 0.05, -0.2, 0.04, { outline: false }); legs.push(pv);
    });
    [-1, 1].forEach(s => { // folded hind legs
      const pv = new THREE.Group(); pv.position.set(s * 0.3 * w, 0.18, -0.12); body.add(pv);
      blob(pv, 0.11, 0.1, 0.2, v.base, 0, 0, 0, { rot: [0.3, 0, 0] });
      blob(pv, 0.06, 0.06, 0.18, v.base, s * 0.06, -0.1, 0.1, { rot: [-0.3, 0, 0] });
      blob(pv, 0.1, 0.02, 0.12, feet, s * 0.08, -0.16, 0.22, { outline: false }); legs.push(pv);
    });
    const headTop = new THREE.Object3D(); headTop.position.set(0, 0.2, 0); head.add(headTop);
    const m = finish({ root, body, head, headTop, legs, ears: [], eyes, joints: [], torso, legL: 0.1, kind: 'frog', speed: 9 });
    m.hop = true; m.throat = throat; return m;
  }

  // ---------- animation ----------
  function finish(m) {
    m.blinkT = Math.random() * 3; m.phase = Math.random() * 10; m.hatAnchor = m.headTop;
    m.baseHeadRot = m.head.rotation.x;
    const hy = m.headTop.position.y;
    m.slots = { hat: m.headTop, glasses: m.head.userData.face || m.headTop, neck: new THREE.Object3D() };
    m.slots.neck.position.set(0, -hy * 0.82, hy * 0.25); m.head.add(m.slots.neck);
    m.wear = {}; m.headScale = Math.max(0.35, hy / 0.39);
    // dirt patches (visible when hygiene is low)
    if ((m.torso || m.kind === 'rodent' || m.kind === 'weasel') && m.kind !== 'turtle' && m.kind !== 'frog') {
      m.dirt = new THREE.Group(); const dr = U.rng(7);
      for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(sphereGeo(), toon('#7a5a3a', null, { transparent: true, opacity: 0.75 })); d.scale.set(0.07, 0.05, 0.07); d.position.set((dr() - 0.5) * 0.4, 0.35 + dr() * 0.3, (dr() - 0.5) * 0.6); m.dirt.add(d); }
      m.body.add(m.dirt); m.dirt.visible = false;
    }
    // fake blob shadow when real shadows are off
    if (!PS.gfx.shadows && m.kind !== 'fish') {
      const sh = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false }));
      sh.geometry.userData.own = true; sh.rotation.x = -Math.PI / 2; sh.position.y = 0.012; sh.scale.set(1, m.kind === 'snake' ? 2.4 : 1.4, 1);
      if (m.kind === 'snake') sh.position.z = -0.8; m.root.add(sh); m.shadow = sh;
    }
    m.update = function (dt, a) {
      const t = a.t + m.phase; const w = a.walk || 0, rest = a.rest || 0, happy = a.happy || 0;
      const sw = Math.sin(t * m.speed) * w;
      // legs
      const sit = (a.sit || 0) * (1 - w), str = (a.stretch || 0) * (1 - w);
      if (m.kind !== 'bird') m.legs.forEach((l, i) => {
        const diag = (i === 0 || i === 3) ? 1 : -1;
        l.rotation.x = sw * 0.7 * diag + (i < 2 ? -0.7 * str : 0);
        l.scale.y = 1 - rest * 0.75 - (i >= 2 ? sit * 0.55 : 0);
      });
      else m.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 12 + i * 3) * 0.5 * w; });
      // body bob / breathing / rest
      const breathe = 1 + Math.sin(t * (rest > 0.5 ? 1.6 : 3)) * 0.02;
      m.body.scale.set(1, breathe, 1);
      const hop = happy > 0 ? Math.abs(Math.sin(t * 8)) * 0.25 * happy : 0;
      const hopUp = m.hop && w > 0.05 ? Math.abs(Math.sin(t * m.speed * 0.5)) * 0.2 * Math.min(1, w * 1.5) : 0;
      m.body.position.y = Math.abs(sw) * 0.04 - rest * (m.legL * 0.75) + hop + hopUp - sit * m.legL * 0.2;
      if (m.kind === 'quad' || m.kind === 'weasel') m.body.rotation.x = U.lerp(m.body.rotation.x, -sit * 0.35 + str * 0.18, 0.1);
      if (m.kind === 'primate') {
        const hang = a.hang || 0;
        m.body.rotation.x = U.lerp(m.body.rotation.x, -sit * 0.7 + str * 0.12 - hang * 1.2, 0.1);
        m.body.rotation.z = hang ? Math.sin(t * 1.6) * 0.18 : U.lerp(m.body.rotation.z, 0, 0.1);
        if (sit || hang) m.legs.forEach((l, i) => { if (i < 2) l.rotation.x = hang ? -2.0 + Math.sin(t * 1.6 + i) * 0.15 : sit * 0.7; else if (hang) l.rotation.x = 0.4 + Math.sin(t * 1.6 + i) * 0.2; });
      }
      if (m.throat) m.throat.scale.y = 0.1 * (1 + Math.max(0, Math.sin(t * 3)) * 0.6);
      m.body.position.x = a.shiver ? Math.sin(t * 70) * 0.012 * a.shiver : 0;
      if (m.tongue) m.tongue.visible = (happy > 0 || w > 0.6 || a.pant) && rest < 0.5;
      if (m.cheeks) { const k = a.eat ? 1.35 : 1; m.cheeks.forEach(c => { c.userData.s0 = c.userData.s0 || c.scale.x; c.scale.x = U.lerp(c.scale.x, c.userData.s0 * k, 0.1); }); }
      if (m.dirt) m.dirt.visible = !!a.dirty;
      if (m.hat && m.hat.userData.spin) m.hat.userData.spin.rotation.z += dt;
      // tail
      const wagSpeed = 3 + happy * 12 + w * 4 + (a.excited ? 6 : 0), wagAmp = 0.15 + happy * 0.35 + (a.excited ? 0.15 : 0);
      if (m.deer && m.joints[0]) m.joints[0].rotation.x = U.lerp(m.joints[0].rotation.x, 0.6 + w * 1.1, 0.1);
      if (m.kind === 'fish') { m.joints[0].rotation.y = Math.sin(t * (6 + w * 8)) * 0.5; m.body.rotation.y = Math.sin(t * (6 + w * 8)) * 0.08; m.body.position.y = Math.sin(t * 1.5) * 0.04; }
      else if (m.kind === 'bird') m.joints.forEach((j, i) => { j.rotation.x = -0.5 + Math.sin(t * 3) * 0.05; });
      else if (!m.deer) m.joints.forEach((j, i) => { j.rotation.y = Math.sin(t * wagSpeed - i * 0.6) * wagAmp * (rest > 0.5 ? 0.2 : 1); });
      // wings
      if (m.wings) m.wings.forEach((wg, i) => {
        const s = i ? 1 : -1;
        if (m.kind === 'bird') wg.rotation.z = s * (a.fly ? Math.sin(t * 22) * 0.9 + 0.3 : Math.sin(t * 2) * 0.05 + happy * Math.sin(t * 20) * 0.6);
        else wg.rotation.y = s * Math.sin(t * 5) * 0.4;
      });
      // weasel spine wiggle
      if (m.segs) m.segs.forEach((s, i) => { s.position.x = Math.sin(t * 9 - i) * 0.04 * w; });
      // head
      if (m.kind !== 'fish' && m.kind !== 'snake') {
        m.head.rotation.y = U.lerp(m.head.rotation.y, (a.look || 0) * (1 - rest), 0.05);
        const eatDip = a.eat ? (0.5 + Math.sin(t * 10) * 0.15) : 0;
        m.head.rotation.x = U.lerp(m.head.rotation.x, eatDip + rest * 0.35 + (happy ? -0.15 : 0) + (a.droop || 0) * 0.4, 0.1);
        const tilt = m.kind === 'bird' && Math.sin(t * 0.8) > 0.75 ? 0.45 : 0;
        m.head.rotation.z = U.lerp(m.head.rotation.z, tilt + Math.sin(t * 0.7) * 0.05, 0.15);
      }
      // ears twitch
      m.ears.forEach((e, i) => { e.rotation.y = Math.sin(t * 7 + i) * (Math.sin(t * 0.9) > 0.95 ? 0.4 : 0.03); });
      // blink / sleep eyes
      m.blinkT -= dt;
      let eyeY = 1;
      if (m.blinkT < 0) { eyeY = 0.1; if (m.blinkT < -0.12) m.blinkT = 2 + Math.random() * 4; }
      if (rest > 0.5) eyeY = 0.08;
      if (happy > 0.5) eyeY = Math.min(eyeY, 0.45);
      if (a.droop) eyeY = Math.min(eyeY, 1 - a.droop * 0.5);
      m.eyes.forEach(e => { e.scale.y = U.lerp(e.scale.y, e.userData.sy0 * eyeY, 0.5); });
      // snake
      if (m.snake) {
        const sn = m.snake; let x = 0;
        sn.segs.forEach((s, i) => {
          const amp = w > 0.05 ? 0.12 : 0.05 + rest * 0.1;
          const ph = t * (w > 0.05 ? 6 : 1.2) - i * 0.45;
          s.position.x = Math.sin(ph) * amp * Math.min(1, i / 4);
          s.rotation.y = Math.cos(ph) * amp * 2.5 * Math.min(1, i / 4);
          if (i === 0) x = s.position.x;
        });
        m.head.position.x = x; m.head.rotation.y = sn.segs[0].rotation.y * 0.5 + (a.look || 0) * 0.3;
        sn.tongue.visible = Math.sin(t * 2.3) > 0.85;
      }
    };
    m.eyes.forEach(e => { e.userData.sy0 = e.scale.y; });
    return m;
  }

  MODELS.build = function (speciesId, vIndex, opts) {
    BUILD = opts || {};
    const sp = PS.SPECIES[speciesId]; const v = sp.variants[vIndex] || sp.variants[0];
    let m;
    switch (sp.body) {
      case 'quad': m = quad(speciesId, v); break;
      case 'weasel': m = weasel(speciesId, v); break;
      case 'deer': m = deer(speciesId, v); break;
      case 'squirrel': m = squirrel(speciesId, v); break;
      case 'rodent': case 'chinchilla': m = rodent(speciesId, v); break;
      case 'bird': m = bird(speciesId, v); break;
      case 'fish': m = fish(speciesId, v); break;
      case 'snake': m = snake(speciesId, v); break;
      case 'primate': m = primate(speciesId, v); break;
      case 'turtle': m = turtle(speciesId, v); break;
      case 'lizard': m = lizard(speciesId, v); break;
      case 'frog': m = frog(speciesId, v); break;
      default: m = quad(speciesId, v);
    }
    const s = sp.scale * (v.size || 1);
    m.root.scale.setScalar(s); m.scale = s;
    m.root.traverse(o => { o.userData.petRoot = m.root; });
    return m;
  };

  MODELS.setWear = function (m, slot, itemId) {
    if (m.wear[slot]) { m.wear[slot].parent.remove(m.wear[slot]); m.wear[slot] = null; }
    if (slot === 'hat') m.hat = null;
    const it = itemId && PS.ITEMS[itemId];
    if (!it) return;
    const g = MODELS.makeHat(it.model, it.color);
    g.scale.setScalar((m.kind === 'fish' || m.kind === 'snake' ? 0.5 : 0.9) * m.headScale);
    m.slots[slot].add(g); m.wear[slot] = g; if (slot === 'hat') m.hat = g;
  };
  MODELS.setHat = (m, id) => MODELS.setWear(m, 'hat', id);
})();
