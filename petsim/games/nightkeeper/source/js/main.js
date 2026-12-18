// Night Keeper — engine bootstrap, preview renderer, main menu & loop
(function (NK) {
  'use strict';
  const U = NK.U;

  // ------------------------------------------------ Engine (single shared WebGL renderer)
  const Engine = {
    renderer: null, aa: null,
    ensureRenderer() {
      const gfx = NK.Settings.gfx();
      if (this.renderer && this.aa === gfx.antialias) { this.configure(gfx); return this.renderer; }
      if (this.renderer) { this.renderer.dispose(); this.renderer.domElement.remove(); }
      const r = new THREE.WebGLRenderer({ antialias: gfx.antialias, powerPreference: 'high-performance' });
      this.aa = gfx.antialias; this.renderer = r;
      document.getElementById('game').appendChild(r.domElement);
      this.configure(gfx);
      return r;
    },
    configure(gfx) {
      const r = this.renderer;
      r.setPixelRatio(gfx.effectivePixelRatio); r.setSize(innerWidth, innerHeight);
      r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
      r.shadowMap.enabled = !!gfx.shadows; r.shadowMap.type = gfx.shadowSize >= 2048 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
      r.physicallyCorrectLights = false;
    },
    recreateIfNeeded() { this.ensureRenderer(); }
  };
  NK.Engine = Engine;

  // ------------------------------------------------ Preview (breed viewer in menus)
  const Preview = {
    r: null, scene: null, cam: null, model: null, holder: null, active: false, rotY: 0, drag: null,
    init() {
      const r = this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25; r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
      const s = this.scene = new THREE.Scene(); s.fog = new THREE.Fog(0x0a0a0e, 3, 9);
      this.cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
      const key = new THREE.SpotLight(0xffe6c8, 2.2, 12, 0.5, 0.6, 1.5); key.position.set(1.6, 2.6, 2.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0005; s.add(key); s.add(key.target);
      const rim = new THREE.DirectionalLight(0x7f9fff, 0.9); rim.position.set(-2, 1.5, -2.5); s.add(rim);
      s.add(new THREE.HemisphereLight(0x50586a, 0x151010, 0.55));
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.15, 0.06, 48), new THREE.MeshStandardMaterial({ color: 0x1a1714, roughness: 0.55, metalness: 0.2 })); ped.position.y = -0.03; ped.receiveShadow = true; s.add(ped);
      const el = r.domElement; el.className = 'prev-canvas';
      el.addEventListener('pointerdown', e => { this.drag = e.clientX; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', e => { if (this.drag !== null) { this.rotY += (e.clientX - this.drag) * 0.01; this.drag = e.clientX; } });
      el.addEventListener('pointerup', () => this.drag = null);
    },
    mount(holder) { if (!this.r) this.init(); this.holder = holder; holder.appendChild(this.r.domElement); this.active = true; this.resize(); },
    resize() { if (!this.holder) return; const w = this.holder.clientWidth || 320, h = this.holder.clientHeight || 240; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); },
    show(breed) {
      if (this.model) { this.scene.remove(this.model.root); this.model.root.traverse(o => o.geometry && o.geometry.dispose()); }
      const g = NK.Settings.gfx(); const pg = Object.assign({}, g, { tex: Math.min(1024, Math.max(512, g.tex)), fur: Math.min(g.fur, 16), shadows: true, segs: Math.max(24, Math.min(40, g.segs)) });
      const m = this.model = NK.Models.build(breed, pg); this.scene.add(m.root);
      m.root.traverse(o => { if (o.isMesh && !(o.material && o.material.alphaTest)) { o.castShadow = true; } });
      if (m.kind === 'snake') { m.spine.forEach((s, i) => { const a = i * 0.28; const rr = 0.05 + i * 0.004 * m.length; s.set(Math.cos(a) * rr, m.girth + i * 0.0006, Math.sin(a) * rr); }); NK.Models.updateSnake(m); }
      if (m.kind === 'fish') m.root.position.y = 0.06;
      const box = new THREE.Box3().setFromObject(m.root); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
      const fitScale = 1.1 / Math.max(size.x, size.y, size.z, 0.01);
      this.fit = fitScale; this.center = c;
      // place camera relative to object size
      const d = Math.max(size.x, size.y, size.z) * 2.6;
      this.cam.position.set(c.x + d * 0.55, c.y + d * 0.35, c.z + d * 0.85); this.cam.lookAt(c);
      this.t = 0; this.rotY = 0.6;
    },
    hide() { this.active = false; if (this.r && this.r.domElement.parentNode) this.r.domElement.parentNode.removeChild(this.r.domElement); this.holder = null; },
    update(dt) {
      if (!this.active || !this.model || !this.holder || !document.body.contains(this.holder)) return;
      this.t += dt; if (this.drag === null) this.rotY += dt * 0.35;
      const m = this.model; m.root.rotation.y = this.rotY;
      if (m.kind === 'quad') { m.body.scale.set(1 + Math.sin(this.t * 2.4) * 0.012, 1 + Math.sin(this.t * 2.4) * 0.012, 1); m.head.rotation.y = Math.sin(this.t * 0.6) * 0.4; m.tail.forEach((s, i) => s.rotation.y = Math.sin(this.t * 2 - i * 0.6) * 0.1 * i * 0.3); m.eyes.forEach(e => e.scale.y = (this.t % 4) < 0.12 ? 0.1 : 1); }
      if (m.kind === 'bird') { m.head.rotation.y = Math.sin(this.t) * 0.5; m.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (0.08 + Math.max(0, Math.sin(this.t * 0.8)) * 0.3)); }
      if (m.kind === 'fish') { m.tail[0].rotation.y = Math.sin(this.t * 8) * 0.45; m.root.position.y = 0.08 + Math.sin(this.t) * 0.01; }
      if (m.kind === 'snake') { m.tongue.scale.setScalar(Math.sin(this.t * 3) > 0.85 ? 0.9 : 0.01); }
      this.r.render(this.scene, this.cam);
    }
  };
  NK.Preview = Preview;

  // ------------------------------------------------ Menu background scene
  const MenuBG = {
    scene: null, cam: null, model: null, t: 0, switchT: 0,
    init() {
      const s = this.scene = new THREE.Scene(); s.background = new THREE.Color(0x020204); s.fog = new THREE.FogExp2(0x020204, 0.32);
      this.cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.01, 40);
      const g = NK.Settings.gfx();
      const fg = new THREE.PlaneGeometry(20, 20); const fuv = fg.attributes.uv; for (let i = 0; i < fuv.count; i++) fuv.setXY(i, fuv.getX(i) * 5, fuv.getY(i) * 5);
      const floor = new THREE.Mesh(fg, (() => { const t = NK.Tex.surface('wood', Math.min(512, g.tex)); return new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 0.02, roughness: 0.7 }); })());
      floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
      this.flash = new THREE.SpotLight(0xfff0d8, 3, 10, 0.35, 0.5, 1.4); this.flash.castShadow = !!g.shadows; this.flash.shadow.mapSize.set(1024, 1024); this.flash.shadow.bias = -0.0005; s.add(this.flash); s.add(this.flash.target);
      s.add(new THREE.HemisphereLight(0x223355, 0x050505, 0.12));
      this.next();
    },
    next() {
      if (this.model) { this.scene.remove(this.model.root); this.model.root.traverse(o => o.geometry && o.geometry.dispose()); }
      const pool = NK.Breeds.ALL.filter(b => ['cat', 'dog', 'raccoon', 'deer', 'opossum', 'chinchilla', 'squirrel', 'weasel'].includes(b.species));
      const b = U.pick(pool); const g = NK.Settings.gfx();
      const m = this.model = NK.Models.build(b, Object.assign({}, g, { fur: Math.min(g.fur, 14), tex: Math.min(g.tex, 1024) }));
      m.root.traverse(o => { if (o.isMesh && !(o.material && o.material.alphaTest)) o.castShadow = true; });
      this.scene.add(m.root);
      const box = new THREE.Box3().setFromObject(m.root); const sz = box.getSize(new THREE.Vector3());
      this.focus = box.getCenter(new THREE.Vector3()); this.dist = Math.max(sz.x, sz.y, sz.z) * 2.4 + 0.3;
      m.root.rotation.y = -0.6; this.switchT = 9; this.label = b.name;
      const el = document.getElementById('menu-animal'); if (el) el.textContent = b.name;
    },
    update(dt, r) {
      if (!this.scene) this.init();
      this.t += dt; this.switchT -= dt; if (this.switchT < 0) this.next();
      const a = this.t * 0.12; const f = this.focus;
      this.cam.position.set(f.x + Math.sin(a) * this.dist, f.y + this.dist * 0.35, f.z + Math.cos(a) * this.dist); this.cam.lookAt(f);
      this.flash.position.copy(this.cam.position).add(new THREE.Vector3(0.2, 0.1, 0)); this.flash.target.position.lerp(f, 0.1);
      this.flash.intensity = Math.random() < 0.015 ? 0.2 : 3;
      const m = this.model; if (m.kind === 'quad') { m.head.rotation.y = U.damp(m.head.rotation.y, U.clamp(U.angleDiff(m.root.rotation.y, Math.atan2(this.cam.position.x - f.x, this.cam.position.z - f.z)), -0.9, 0.9), 3, dt); m.body.scale.set(1 + Math.sin(this.t * 2.4) * 0.012, 1 + Math.sin(this.t * 2.4) * 0.012, 1); m.eyes.forEach(e => { e.material.emissiveIntensity = 1.2; e.scale.y = (this.t % 5) < 0.1 ? 0.1 : 1; }); m.tail.forEach((s, i) => s.rotation.y = Math.sin(this.t * 1.5 - i * 0.6) * 0.05 * i); }
      this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix();
      r.render(this.scene, this.cam);
    },
    dispose() { if (!this.scene) return; this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); this.scene = null; this.model = null; }
  };

  // ------------------------------------------------ Main
  const Main = {
    fps: 60,
    boot() {
      NK.UI.init();
      Engine.ensureRenderer();
      this.bindMenu(); this.showMenu();
      window.addEventListener('resize', () => { const r = Engine.renderer; r.setSize(innerWidth, innerHeight); const g = NK.UI.game; if (g && g.camera) { g.camera.aspect = innerWidth / innerHeight; g.camera.updateProjectionMatrix(); } Preview.resize(); });
      let last = performance.now();
      const loop = (now) => {
        requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) / 1000); last = now; this.fps = U.lerp(this.fps, 1 / Math.max(dt, 0.001), 0.05);
        try {
          const g = NK.UI.game;
          if (g && g.active) { g.update(dt); g.render(); }
          else MenuBG.update(dt, Engine.renderer);
          Preview.update(dt);
        } catch (e) { console.error(e); if (!this._errShown) { this._errShown = true; NK.UI.toast('Error: ' + e.message, 'bad'); } }
      };
      requestAnimationFrame(loop);
      document.getElementById('loading').classList.add('hidden');
    },
    showMenu() {
      document.getElementById('menu').classList.remove('hidden');
      const last = U.storage.get('nk_last', null); const has = last && U.storage.get('nk_save_' + last, null);
      document.getElementById('btn-continue').style.display = has ? '' : 'none';
      if (has) document.getElementById('btn-continue').textContent = 'Continue (' + (last === 'story' ? 'Story' : 'Sandbox') + ')';
      const sb = U.storage.get('nk_save_sandbox', null); document.getElementById('btn-sandbox-load').style.display = sb && last !== 'sandbox' ? '' : 'none';
      const st = U.storage.get('nk_save_story', null); document.getElementById('btn-story-load').style.display = st && last !== 'story' ? '' : 'none';
      document.getElementById('preset-label').textContent = NK.Settings.gfx().label;
      MenuBG.dispose();
    },
    bindMenu() {
      const go = (id, fn) => document.getElementById(id).addEventListener('click', () => { NK.Audio.init(); fn(); });
      go('btn-continue', () => { const last = U.storage.get('nk_last'); this.load(last); });
      go('btn-story-load', () => this.load('story'));
      go('btn-sandbox-load', () => this.load('sandbox'));
      go('btn-story', () => NK.UI.open('picker', { mode: 'story' }));
      go('btn-sandbox', () => { NK.UI._sbPets = NK.UI._sbPets || []; NK.UI.open('picker', { mode: 'sandbox' }); });
      go('btn-vet', () => this.withLoading(() => { MenuBG.dispose(); NK.Vet.start(); }));
      go('btn-gallery', () => NK.UI.open('picker', { mode: 'gallery' }));
      go('btn-recipes', () => NK.UI.open('recipes', {}));
      go('btn-settings', () => NK.UI.open('settings'));
      go('btn-help', () => NK.UI.open('help'));
    },
    withLoading(fn) {
      const l = document.getElementById('loading'); l.classList.remove('hidden'); l.querySelector('p').textContent = 'Generating fur, textures & the house…';
      setTimeout(() => { try { fn(); } catch (e) { console.error(e); NK.UI.toast('Failed to start: ' + e.message, 'bad'); } l.classList.add('hidden'); }, 60);
    },
    startStory(breed, name) { const st = NK.Game.newState('story', { species: breed.species, breedId: breed.id, name }); this.withLoading(() => { MenuBG.dispose(); NK.Game.start(st); }); },
    startSandbox(pets, opts) { const st = NK.Game.newState('sandbox', { pets, sandbox: opts }); this.withLoading(() => { MenuBG.dispose(); NK.Game.start(st); }); },
    load(mode) { const st = U.storage.get('nk_save_' + mode, null); if (!st) return NK.UI.toast('No save found.'); this.withLoading(() => { MenuBG.dispose(); NK.Game.start(st); }); }
  };
  NK.Main = Main;
  window.addEventListener('DOMContentLoaded', () => {
    if (!window.THREE) { document.getElementById('loading').querySelector('p').textContent = 'Could not load three.js from the CDN. Check your internet connection and reload.'; return; }
    try { Main.boot(); } catch (e) { console.error(e); document.getElementById('loading').querySelector('p').textContent = 'Startup error: ' + e.message; }
  });
})(window.NK);
