/* KEPT — renderer, graphics presets (Potato → Supercomputer) and horror post-processing. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const G = (K.gfx = {});

  G.PRESETS = {
    potato: { label: 'Potato', res: 0.5, shadows: 0, shadowSize: 512, fur: 0, segments: 10, post: false, aa: false, mat: 'lambert', tex: 128, lights: 2, aniso: 1, grain: 0, ca: 0, flashShadow: false, maxPets: 4, drawDist: 22 },
    low: { label: 'Low', res: 0.75, shadows: 0, shadowSize: 512, fur: 4, segments: 14, post: false, aa: false, mat: 'standard', tex: 256, lights: 3, aniso: 2, grain: 0, ca: 0, flashShadow: false, maxPets: 6, drawDist: 30 },
    medium: { label: 'Medium', res: 1, shadows: 1, shadowSize: 1024, fur: 10, segments: 20, post: true, aa: false, mat: 'standard', tex: 512, lights: 5, aniso: 4, grain: 0.05, ca: 0.4, flashShadow: false, maxPets: 8, drawDist: 40 },
    high: { label: 'High', res: 1, shadows: 2, shadowSize: 2048, fur: 18, segments: 28, post: true, aa: true, mat: 'physical', tex: 1024, lights: 7, aniso: 8, grain: 0.06, ca: 0.6, flashShadow: true, maxPets: 10, drawDist: 60 },
    ultra: { label: 'Ultra', res: 1.5, shadows: 2, shadowSize: 4096, fur: 30, segments: 40, post: true, aa: true, mat: 'physical', tex: 1024, lights: 8, aniso: 16, grain: 0.06, ca: 0.8, flashShadow: true, maxPets: 12, drawDist: 80 },
    super: { label: 'Supercomputer', res: 2, shadows: 2, shadowSize: 4096, fur: 48, segments: 56, post: true, aa: true, mat: 'physical', tex: 2048, lights: 10, aniso: 16, grain: 0.06, ca: 1, flashShadow: true, maxPets: 16, drawDist: 120 }
  };
  G.ORDER = ['potato', 'low', 'medium', 'high', 'ultra', 'super'];
  const KEY = 'kept_gfx_v1';
  const EXTRA = { fov: 72, sens: 1, volume: 0.8, horror: 2, fps: false, bob: true, invertY: false, gamma: 1, brightness: 1, vignette: 1, fogMul: 1, fpsCap: 0, dynRes: false, jumpScares: true, reduceFlicker: false, subtitles: false, smoothing: false, stats: false, uiScale: 1, hints: true, furDensity: 1, shake: true, crosshair: true };
  G.EXTRA = EXTRA;

  function autoPreset() {
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    const cores = navigator.hardwareConcurrency || 4;
    if (mobile) return 'low';
    try { const c = document.createElement('canvas').getContext('webgl'); const ext = c && c.getExtension('WEBGL_debug_renderer_info'); const gpu = ext ? String(c.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''; if (/RTX|Radeon RX|Apple M[2-9]|M\d (Pro|Max)/i.test(gpu)) return 'high'; if (/Intel|Mali|Adreno|SwiftShader|llvmpipe/i.test(gpu)) return 'low'; } catch (e) { /* ignore */ }
    if (cores >= 12) return 'high';
    return 'medium';
  }

  G.load = function () {
    const saved = U.store.get(KEY, null);
    const preset = (saved && saved.preset) || autoPreset();
    G.s = Object.assign({}, G.PRESETS[preset] || G.PRESETS.medium, EXTRA, saved || {}, { preset: (saved && saved.preset) || preset });
  };
  G.save = () => U.store.set(KEY, G.s);

  G.setPreset = function (name) {
    const keep = {}; Object.keys(EXTRA).forEach(k => { keep[k] = G.s[k]; });
    G.s = Object.assign({}, G.PRESETS[name], keep, { preset: name });
    G.save(); G.apply(true);
  };
  /* change one field; heavy changes rebuild the renderer and the pet models */
  G.set = function (key, val) {
    G.s[key] = val;
    const minor = Object.keys(EXTRA);
    if (minor.indexOf(key) < 0) G.s.preset = 'custom';
    if (key === 'uiScale') document.documentElement.style.setProperty('--ui', val);
    G.save();
    const heavy = ['aa', 'post', 'shadows', 'shadowSize', 'mat', 'res'].indexOf(key) >= 0;
    const models = ['fur', 'segments', 'tex', 'mat', 'furDensity'].indexOf(key) >= 0;
    if (heavy) G.apply(models); else if (models) K.emit('gfx:rebuild'); else K.emit('gfx:minor');
  };

  G.init = function (container) {
    G.container = container;
    G.load();
    G.create();
    window.addEventListener('resize', G.resize);
  };

  G.create = function () {
    const s = G.s;
    if (G.renderer) { try { G.renderer.dispose(); G.renderer.forceContextLoss && G.renderer.forceContextLoss(); } catch (e) { /* ignore */ } G.renderer.domElement.remove(); }
    const r = new THREE.WebGLRenderer({ antialias: !!(s.aa && !s.post), powerPreference: 'high-performance', alpha: false, stencil: false });
    r.setClearColor(0x020203, 1);
    r.outputEncoding = THREE.sRGBEncoding;
    r.domElement.id = 'gl';
    G.container.insertBefore(r.domElement, G.container.firstChild);
    G.renderer = r;
    G.isWebGL2 = !!r.capabilities.isWebGL2;
    G.maxAniso = r.capabilities.getMaxAnisotropy ? r.capabilities.getMaxAnisotropy() : 1;
    r.shadowMap.enabled = s.shadows > 0;
    r.shadowMap.type = s.shadows >= 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    r.toneMapping = s.post ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    G.setupPost();
    G.resize();
    K.emit('gfx:renderer', r);
  };

  G.apply = function (rebuildModels) {
    G.create();
    K.emit('gfx:applied');
    if (rebuildModels) K.emit('gfx:rebuild');
  };

  G.aniso = () => Math.max(1, Math.min(G.s ? G.s.aniso : 1, G.maxAniso || 1));
  G.pixelRatio = () => U.clamp((window.devicePixelRatio || 1) * G.s.res * (G.s.dynRes ? (G.s.dynScale || 1) : 1), 0.3, 3);

  const POST_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const POST_FS = [
    'uniform sampler2D tDiffuse; uniform float time, grain, ca, vig, dread, desat, exposure, hurt, gamma, glitch;',
    'varying vec2 vUv;',
    'vec3 aces(vec3 x){ const float a=2.51; const float b=0.03; const float c=2.43; const float d=0.59; const float e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e),0.0,1.0); }',
    'float rnd(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }',
    'void main(){',
    '  vec2 uv = vUv; vec2 d = uv - 0.5; float r2 = dot(d,d);',
    '  if (glitch > 0.0) { float band = step(0.97, fract(sin(floor(uv.y*40.0)+floor(time*12.0))*43758.5)); uv.x += band * glitch * 0.03; }',
    '  float wob = dread * 0.0015 * sin(time*1.7 + uv.y*9.0);',
    '  uv.x += wob;',
    '  float off = ca * (0.0015 + 0.006*dread) * r2 * 4.0;',
    '  vec3 col;',
    '  col.r = texture2D(tDiffuse, uv + d*off).r;',
    '  col.g = texture2D(tDiffuse, uv).g;',
    '  col.b = texture2D(tDiffuse, uv - d*off).b;',
    '  col *= exposure;',
    '  col = aces(col);',
    '  float l = dot(col, vec3(0.299,0.587,0.114));',
    '  col = mix(col, vec3(l) * vec3(1.0,0.97,0.92), desat + dread*0.35);',
    '  col.r += hurt * 0.25 * smoothstep(0.1, 0.5, sqrt(r2));',
    '  float v = smoothstep(0.85, 0.15, sqrt(r2) * (1.0 + vig*0.6 + dread*0.5));',
    '  col *= mix(1.0, v, clamp(vig,0.0,1.0));',
    '  col = pow(col, vec3(1.0/(2.2*gamma)));',
    '  float g = rnd(uv*vec2(1.3,1.7) + fract(time*0.73)) - 0.5;',
    '  col += g * (grain + dread*0.05);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  G.setupPost = function () {
    if (G.rt) { G.rt.dispose(); G.rt = null; }
    if (!G.s.post) return;
    const opts = { type: G.isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: true, stencilBuffer: false };
    if (G.s.aa && G.isWebGL2 && THREE.WebGLMultisampleRenderTarget) { G.rt = new THREE.WebGLMultisampleRenderTarget(4, 4, opts); G.rt.samples = 4; }
    else G.rt = new THREE.WebGLRenderTarget(4, 4, opts);
    if (!G.postScene) {
      G.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      G.postMat = new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: 0.05 }, ca: { value: 0.5 }, vig: { value: 1 }, dread: { value: 0 }, desat: { value: 0.18 }, exposure: { value: 1.15 }, hurt: { value: 0 }, gamma: { value: 1 }, glitch: { value: 0 } },
        vertexShader: POST_VS, fragmentShader: POST_FS, depthTest: false, depthWrite: false
      });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), G.postMat);
      q.frustumCulled = false;
      G.postScene = new THREE.Scene(); G.postScene.add(q);
    }
  };

  G.onResize = [];
  G.resize = function () {
    if (!G.renderer) return;
    const w = window.innerWidth, h = window.innerHeight, pr = G.pixelRatio();
    G.renderer.setPixelRatio(pr);
    G.renderer.setSize(w, h);
    if (G.rt) G.rt.setSize(Math.max(4, Math.floor(w * pr)), Math.max(4, Math.floor(h * pr)));
    G.onResize.forEach(f => f(w, h));
  };

  G.fx = { dread: 0, hurt: 0, vig: 1, exposure: 1.15 };
  G.render = function (scene, camera, t) {
    const r = G.renderer;
    if (G.s.post && G.rt) {
      r.setRenderTarget(G.rt);
      r.render(scene, camera);
      r.setRenderTarget(null);
      const u = G.postMat.uniforms;
      u.tDiffuse.value = G.rt.texture; u.time.value = t; u.grain.value = G.s.grain; u.ca.value = G.s.ca;
      u.dread.value = G.fx.dread * (G.s.horror ? 1 : 0); u.hurt.value = G.fx.hurt; u.vig.value = G.fx.vig * G.s.vignette; u.exposure.value = G.fx.exposure * G.s.brightness; u.gamma.value = G.s.gamma; u.glitch.value = G.fx.glitch || 0;
      r.render(G.postScene, G.postCam);
    } else {
      r.toneMappingExposure = G.fx.exposure * G.s.brightness;
      const vg = document.getElementById('vignette'); if (vg) vg.style.opacity = String(Math.min(1.5, G.fx.vig * G.s.vignette));
      r.render(scene, camera);
    }
  };

  /* material factory that respects the quality preset */
  function clean(o) { const r = {}; Object.keys(o).forEach(k => { if (o[k] !== undefined && o[k] !== null) r[k] = o[k]; }); return r; }
  G.mat = function (o) {
    o = o || {};
    const s = G.s;
    const base = clean({ color: o.color, map: o.map, emissive: o.emissive, emissiveMap: o.emissiveMap, emissiveIntensity: o.emissiveIntensity, transparent: o.transparent, opacity: o.opacity, side: o.side, alphaTest: o.alphaTest, depthWrite: o.depthWrite, flatShading: o.flatShading });
    if (s.mat === 'lambert' || o.lambert) return new THREE.MeshLambertMaterial(base);
    const std = Object.assign(base, clean({ roughness: o.roughness != null ? o.roughness : 0.8, metalness: o.metalness || 0, normalMap: o.normalMap, roughnessMap: o.roughnessMap, envMapIntensity: o.envMapIntensity }));
    if (o.normalMap && o.normalScale != null) std.normalScale = new THREE.Vector2(o.normalScale, o.normalScale);
    if (s.mat === 'physical' && (o.clearcoat || o.transmission)) {
      return new THREE.MeshPhysicalMaterial(Object.assign(std, clean({ clearcoat: o.clearcoat, clearcoatRoughness: o.clearcoatRoughness, transmission: o.transmission })));
    }
    return new THREE.MeshStandardMaterial(std);
  };
})(window.K);
