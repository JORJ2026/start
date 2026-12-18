/* PetVerse 3D — noise, procedural canvas textures and fur-shell materials */
PS.noise = (function () {
  // seeded permutation
  const p = new Uint8Array(512);
  let s = 1337;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + t * (b - a);
  function grad(h, x, y, z) { const u = (h & 15) < 8 ? x : y, v = (h & 15) < 4 ? y : ((h & 15) === 12 || (h & 15) === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
  function perlin(x, y, z) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(lerp(lerp(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), lerp(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), lerp(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  }
  function fbm(x, y, z, oct) { let a = 0, amp = .5, f = 1; for (let i = 0; i < (oct || 4); i++) { a += amp * perlin(x * f, y * f, z * f); f *= 2.03; amp *= .5; } return a; }
  function hash(x, y, z) { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; h = h ^ (h >>> 16); return (h >>> 0) / 4294967295; }
  // worley F1 distance + cell id
  function worley(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    let best = 9, id = 0;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      const cx = xi + i, cy = yi + j, cz = zi + k;
      const px = cx + hash(cx, cy, cz), py = cy + hash(cy, cz, cx + 7), pz = cz + hash(cz, cx, cy + 13);
      const d = Math.hypot(px - x, py - y, pz - z);
      if (d < best) { best = d; id = hash(cx + 3, cy + 5, cz + 11); }
    }
    return { d: best, id };
  }
  return { perlin, fbm, hash, worley };
})();

PS.tex = (function () {
  const cache = {};
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }
  function finish(c, repeat, srgb) {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat) t.repeat.set(repeat[0], repeat[1]);
    if (srgb !== false) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }
  function seeded(seed) { let s = seed || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  /* fine fur-strand detail (multiplies vertex colour) */
  function furDetail(size) {
    const k = 'fur' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), r = seeded(11);
    g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, size, size);
    const n = size * size / 6;
    for (let i = 0; i < n; i++) {
      const x = r() * size, y = r() * size, l = 2 + r() * size / 40, v = 170 + r() * 85;
      g.strokeStyle = `rgba(${v},${v},${v},${.35 + r() * .4})`; g.lineWidth = .6 + r();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 2, y + l); g.stroke();
    }
    return (cache[k] = finish(c, [3, 3]));
  }
  function skin(size) {
    const k = 'skin' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), r = seeded(5);
    g.fillStyle = '#f0f0f0'; g.fillRect(0, 0, size, size);
    for (let i = 0; i < size / 2; i++) { g.strokeStyle = `rgba(150,150,150,${.15 + r() * .2})`; g.lineWidth = .5 + r() * 1.5; const y = r() * size; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(size * .3, y + (r() - .5) * 20, size * .6, y + (r() - .5) * 20, size, y + (r() - .5) * 10); g.stroke(); }
    for (let i = 0; i < size * 8; i++) { const v = 200 + r() * 55; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(r() * size, r() * size, 1, 1); }
    return (cache[k] = finish(c, [2, 2]));
  }
  function scales(size, kind) {
    const k = 'sc' + size + kind; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d');
    g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, size, size);
    const n = kind === 'snake' ? 10 : 12, s = size / n;
    for (let row = -1; row <= n * 2; row++) for (let col = -1; col <= n; col++) {
      const x = col * s + (row % 2) * s / 2, y = row * s / 2;
      const grd = g.createRadialGradient(x, y - s * .2, 1, x, y, s * .7);
      grd.addColorStop(0, '#ffffff'); grd.addColorStop(.7, '#e2e2e2'); grd.addColorStop(1, '#8a8a8a');
      g.fillStyle = grd; g.beginPath();
      if (kind === 'snake') { g.moveTo(x, y - s * .55); g.lineTo(x + s * .5, y); g.lineTo(x, y + s * .55); g.lineTo(x - s * .5, y); g.closePath(); }
      else g.arc(x, y, s * .58, 0, Math.PI);
      g.fill(); g.strokeStyle = 'rgba(60,60,60,.35)'; g.stroke();
    }
    return (cache[k] = finish(c, kind === 'snake' ? [6, 30] : [3, 2]));
  }
  function eye(color, pupil, size) {
    const k = 'eye' + color + pupil + size; if (cache[k]) return cache[k];
    const W = size, H = size / 2, c = canvas(W, H), g = c.getContext('2d');
    g.fillStyle = '#f3efe8'; g.fillRect(0, 0, W, H);
    const cx = W * .25, cy = H * .5, R = H * .34;
    const grd = g.createRadialGradient(cx, cy, R * .1, cx, cy, R);
    const col = new THREE.Color(color);
    const dark = col.clone().multiplyScalar(.45), light = col.clone().lerp(new THREE.Color('#fff'), .25);
    grd.addColorStop(0, '#' + light.getHexString()); grd.addColorStop(.7, color); grd.addColorStop(1, '#' + dark.getHexString());
    g.fillStyle = '#1a1310'; g.beginPath(); g.arc(cx, cy, R * 1.25, 0, 7); g.fill();
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    // iris fibres
    for (let a = 0; a < 80; a++) { const t = a / 80 * Math.PI * 2; g.strokeStyle = `rgba(0,0,0,${.08 + Math.random() * .12})`; g.beginPath(); g.moveTo(cx + Math.cos(t) * R * .3, cy + Math.sin(t) * R * .3); g.lineTo(cx + Math.cos(t) * R, cy + Math.sin(t) * R); g.stroke(); }
    g.fillStyle = '#050505'; g.beginPath();
    if (pupil === 'slit') g.ellipse(cx, cy, R * .14, R * .8, 0, 0, 7);
    else if (pupil === 'horiz') g.ellipse(cx, cy, R * .7, R * .3, 0, 0, 7);
    else g.arc(cx, cy, R * .42, 0, 7);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(cx - R * .3, cy - R * .35, R * .16, 0, 7); g.fill();
    // whole eye dark everywhere except front, simulates animal eye (little sclera)
    const t = finish(c, null);
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return (cache[k] = t);
  }
  function solidEyeTex(size) { return eye('#120c08', 'round', size); }
  function particle(kind) {
    const k = 'p' + kind; if (cache[k]) return cache[k];
    const c = canvas(64), g = c.getContext('2d');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (kind === 'bubble') { const grd = g.createRadialGradient(26, 26, 2, 32, 32, 30); grd.addColorStop(0, 'rgba(255,255,255,.9)'); grd.addColorStop(.6, 'rgba(200,230,255,.15)'); grd.addColorStop(.92, 'rgba(220,240,255,.7)'); grd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = grd; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); }
    else if (kind === 'spark') { const grd = g.createRadialGradient(32, 32, 0, 32, 32, 30); grd.addColorStop(0, 'rgba(255,255,230,1)'); grd.addColorStop(.3, 'rgba(255,220,120,.6)'); grd.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = grd; g.fillRect(0, 0, 64, 64); }
    else if (kind === 'dust') { const grd = g.createRadialGradient(32, 32, 0, 32, 32, 30); grd.addColorStop(0, 'rgba(230,215,190,.8)'); grd.addColorStop(1, 'rgba(230,215,190,0)'); g.fillStyle = grd; g.fillRect(0, 0, 64, 64); }
    else if (kind === 'crumb') { g.fillStyle = '#8a5a2a'; g.beginPath(); g.arc(32, 32, 14, 0, 7); g.fill(); g.fillStyle = '#b07a3e'; g.beginPath(); g.arc(28, 28, 7, 0, 7); g.fill(); }
    else { g.font = '48px serif'; g.fillText({ heart: '❤️', zzz: '💤', sick: '🤢', note: '🎵', star: '⭐', sweat: '💦', angry: '💢', food: '🍖' }[kind] || '✨', 32, 36); }
    return (cache[k] = finish(c, null));
  }
  function wood(size) {
    const k = 'wood' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), r = seeded(3);
    const planks = 8, h = size / planks;
    for (let i = 0; i < planks; i++) {
      const base = 120 + r() * 30;
      g.fillStyle = `rgb(${base + 40},${base - 5},${base - 50})`; g.fillRect(0, i * h, size, h);
      for (let j = 0; j < 40; j++) { g.strokeStyle = `rgba(70,40,20,${.08 + r() * .15})`; g.lineWidth = 1 + r() * 2; const y = i * h + r() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= size; x += size / 8) g.lineTo(x, y + Math.sin(x * .02 + j) * 2); g.stroke(); }
      g.fillStyle = 'rgba(40,20,10,.55)'; g.fillRect(0, i * h, size, 2);
      const off = r() * size; g.fillRect(off, i * h, 2, h);
    }
    return (cache[k] = finish(c, [4, 4]));
  }
  function grass(size) {
    const k = 'grass' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), r = seeded(9);
    g.fillStyle = '#4a7a2e'; g.fillRect(0, 0, size, size);
    for (let i = 0; i < size * size / 10; i++) { const v = r(); g.fillStyle = `rgba(${40 + v * 60},${90 + v * 70},${20 + v * 30},.55)`; const x = r() * size, y = r() * size; g.fillRect(x, y, 1 + r() * 2, 2 + r() * 5); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(80,60,30,${.05 + r() * .08})`; g.beginPath(); g.arc(r() * size, r() * size, 5 + r() * size / 10, 0, 7); g.fill(); }
    return (cache[k] = finish(c, [40, 40]));
  }
  function tiles(size, colA, colB, n) {
    const k = 'tile' + size + colA + n; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), s = size / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? colA : colB; g.fillRect(i * s, j * s, s, s); g.strokeStyle = 'rgba(0,0,0,.15)'; g.strokeRect(i * s, j * s, s, s); }
    return (cache[k] = finish(c, [6, 6]));
  }
  function siding(size) {
    const k = 'side' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d');
    for (let i = 0; i < 16; i++) { const y = i * size / 16; const grd = g.createLinearGradient(0, y, 0, y + size / 16); grd.addColorStop(0, '#e9e2d4'); grd.addColorStop(1, '#c9bfae'); g.fillStyle = grd; g.fillRect(0, y, size, size / 16); }
    return (cache[k] = finish(c, [6, 3]));
  }
  function gravel(size) {
    const k = 'grav' + size; if (cache[k]) return cache[k];
    const c = canvas(size), g = c.getContext('2d'), r = seeded(21);
    g.fillStyle = '#8a7a66'; g.fillRect(0, 0, size, size);
    for (let i = 0; i < size * 3; i++) { const v = 90 + r() * 140; g.fillStyle = `rgb(${v},${v * .92},${v * .8})`; g.beginPath(); g.ellipse(r() * size, r() * size, 2 + r() * 4, 2 + r() * 3, r() * 3, 0, 7); g.fill(); }
    return (cache[k] = finish(c, [2, 2]));
  }

  /* ---------------- materials ---------------- */
  const HASH = 'float psHash3(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }\n';
  function baseMat(Q, opts) {
    opts = opts || {};
    const common = { vertexColors: true, map: opts.skin ? skin(Q.tex) : (opts.scales ? scales(Q.tex, opts.scales) : furDetail(Q.tex)) };
    if (Q.lambert) return new THREE.MeshLambertMaterial(common);
    return new THREE.MeshStandardMaterial(Object.assign(common, { roughness: opts.rough != null ? opts.rough : (opts.skin ? .55 : .88), metalness: opts.metal || 0 }));
  }
  /* one instanced material per animal: every shell layer is an instance (1 draw call per body part) */
  function shellMat(Q, len, density, grav) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0 });
    const u = { uLen: { value: len }, uDensity: { value: density }, uGrav: { value: grav } };
    m.userData.u = u;
    m.onBeforeCompile = function (sh) {
      sh.uniforms.uLen = u.uLen; sh.uniforms.uDensity = u.uDensity; sh.uniforms.uGrav = u.uGrav;
      sh.vertexShader = 'attribute float furLen;\nattribute float shellT;\nvarying float vFur;\nvarying float vShellT;\nvarying vec3 vBase;\nuniform float uLen;\nuniform float uGrav;\n' +
        sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vBase = position; vFur = furLen; vShellT = shellT;\n transformed += normal * (shellT * uLen * furLen);\n transformed.y -= uGrav * shellT * shellT * uLen * furLen;\n');
      sh.fragmentShader = 'varying float vFur;\nvarying float vShellT;\nvarying vec3 vBase;\nuniform float uDensity;\n' + HASH +
        sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if (vFur < 0.04) discard;\n vec3 cp = vBase * uDensity;\n float hv = max(psHash3(floor(cp)), psHash3(floor(cp*1.37 + 11.0))*0.93);\n if (hv < vShellT) discard;\n diffuseColor.rgb *= mix(0.62, 1.12, vShellT);\n');
    };
    return m;
  }
  /* body-wave bend (fish / snake). uniforms object shared per animal */
  function waveMat(base, u, axisMode) {
    base.onBeforeCompile = function (sh) {
      sh.uniforms.uPhase = u.uPhase; sh.uniforms.uAmp = u.uAmp; sh.uniforms.uK = u.uK; sh.uniforms.uLenW = u.uLenW;
      const code = axisMode === 'snake'
        ? ' float wz = transformed.z; float env = clamp(-wz / (uLenW*0.25), 0.0, 1.0);\n transformed.x += uAmp * env * (sin(uK*wz - uPhase) - sin(-uPhase));\n'
        : ' float tz = clamp((uLenW*0.5 - transformed.z) / uLenW, 0.0, 1.0);\n transformed.x += uAmp * tz * tz * sin(uK*transformed.z - uPhase);\n';
      sh.vertexShader = 'uniform float uPhase;\nuniform float uAmp;\nuniform float uK;\nuniform float uLenW;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + code);
    };
    return base;
  }
  return { furDetail, skin, scales, eye, solidEyeTex, particle, wood, grass, tiles, siding, gravel, baseMat, shellMat, waveMat, canvas, finish };
})();
