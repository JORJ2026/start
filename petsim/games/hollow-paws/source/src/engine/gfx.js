/* Hollow Paws — renderer, graphics presets (Potato → Supercomputer), camera */
(function (HP) {
  const PRESETS = {
    potato: { label: '🥔 Potato', dpr: 0.5, shadows: 0, shadowSize: 512, fur: 0, furDen: 1, segs: 10, trees: 6, graves: 8, grass: 0, particles: 0, lights: 1, aa: false, mist: 0, env: false, glow: true, exposure: 1.2, eyeLights: false, maxPets: 6 },
    low: { label: '🔋 Low', dpr: 0.75, shadows: 0, shadowSize: 1024, fur: 6, furDen: 1, segs: 16, trees: 10, graves: 14, grass: 800, particles: 120, lights: 2, aa: false, mist: 0, env: true, glow: true, exposure: 1.15, eyeLights: false, maxPets: 8 },
    medium: { label: '🖥️ Medium', dpr: 1, shadows: 1, shadowSize: 1024, fur: 12, furDen: 1, segs: 24, trees: 16, graves: 20, grass: 3000, particles: 300, lights: 3, aa: true, mist: 2, env: true, glow: true, exposure: 1.1, eyeLights: false, maxPets: 10 },
    high: { label: '🎮 High', dpr: 1.5, shadows: 2, shadowSize: 2048, fur: 20, furDen: 1.2, segs: 32, trees: 24, graves: 28, grass: 8000, particles: 800, lights: 4, aa: true, mist: 4, env: true, glow: true, exposure: 1.1, eyeLights: true, maxPets: 12 },
    ultra: { label: '🔥 Ultra', dpr: 2, shadows: 2, shadowSize: 2048, fur: 32, furDen: 1.4, segs: 44, trees: 34, graves: 36, grass: 16000, particles: 1600, lights: 6, aa: true, mist: 6, env: true, glow: true, exposure: 1.1, eyeLights: true, maxPets: 12 },
    super: { label: '🧠 Supercomputer', dpr: 2.5, shadows: 2, shadowSize: 4096, fur: 48, furDen: 1.7, segs: 64, trees: 48, graves: 48, grass: 32000, particles: 4000, lights: 8, aa: true, mist: 9, env: true, glow: true, exposure: 1.1, eyeLights: true, maxPets: 12 }
  };
  const ORDER = ['potato', 'low', 'medium', 'high', 'ultra', 'super'];
  const EXTRA = { fov: 50, fogMul: 1, glowK: 1, grain: true, vignette: true, grade: 'classic', reduceMotion: false, noFlash: false, uiScale: 1, colorblind: false, autoQ: false, labels: true, minimap: true };
  const GRADES = { classic: '', crimson: 'saturate(1.25) sepia(0.15) hue-rotate(-12deg) contrast(1.05)', sepia: 'sepia(0.7) contrast(1.1)', ghoul: 'hue-rotate(60deg) saturate(0.8) contrast(1.1)', noir: 'grayscale(1) contrast(1.25)', frost: 'hue-rotate(-30deg) saturate(0.7) brightness(1.05)' };

  function defaultPreset() {
    const mobile = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
    if (mobile) return 'low';
    return (navigator.hardwareConcurrency || 4) >= 8 ? 'high' : 'medium';
  }

  const G = HP.gfx = {
    PRESETS, ORDER, EXTRA, GRADES, q: null, renderer: null, scene: null, camera: null, clock: null, canvas: null,
    settings: null,
    loadSettings() {
      const s = HP.store.get('hp_gfx', null);
      this.settings = s && PRESETS[s.preset] ? s : { preset: defaultPreset(), over: {} };
      this.settings.extra = this.settings.extra || {};
      this.q = Object.assign({}, EXTRA, this.settings.extra, PRESETS[this.settings.preset], this.settings.over || {});
      this.q.showFps = !!(this.settings.over && this.settings.over.showFps);
    },
    saveSettings() { HP.store.set('hp_gfx', this.settings); },
    setPreset(name) {
      this.settings = { preset: name, over: { showFps: this.q && this.q.showFps }, extra: this.settings.extra || {} };
      this.saveSettings();
      this.apply();
    },
    setOpt(key, val) {
      if (key in EXTRA) { this.settings.extra = this.settings.extra || {}; this.settings.extra[key] = val; this.saveSettings(); this.q[key] = val; this.applyExtras(); if (key === 'fogMul' && HP.world.group) HP.world.setWeather(HP.world.weather); if (key === 'glowK') this.apply(); return; }
      this.settings.over = this.settings.over || {};
      this.settings.over[key] = val;
      this.saveSettings();
      this.apply();
    },
    init(container) {
      this.container = container;
      this.loadSettings();
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(50, 1, 0.02, 900);
      this.clock = new THREE.Clock();
      this.raycaster = new THREE.Raycaster();
      this.createRenderer();
      this.applyExtras();
      window.addEventListener('resize', () => this.resize());
      this.initControls();
    },
    createRenderer() {
      const q = this.q;
      if (this.renderer) {
        this.renderer.dispose();
        if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
      }
      const r = new THREE.WebGLRenderer({ antialias: !!q.aa, powerPreference: 'high-performance', alpha: false, logarithmicDepthBuffer: true });
      r.outputEncoding = THREE.sRGBEncoding;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.physicallyCorrectLights = false;
      this.renderer = r;
      this.canvas = r.domElement;
      this.canvas.id = 'gl';
      this.container.insertBefore(this.canvas, this.container.firstChild);
      this._aa = !!q.aa;
      this.bindCanvas();
      this.applyRendererOpts();
      this.resize();
    },
    applyRendererOpts() {
      const q = this.q, r = this.renderer;
      const dpr = window.devicePixelRatio || 1;
      const pr = q.dpr <= 1 ? q.dpr * Math.min(dpr, 2) : Math.min(q.dpr, dpr * 1.5);
      r.setPixelRatio(Math.max(0.35, pr));
      r.toneMappingExposure = q.exposure;
      r.shadowMap.enabled = q.shadows > 0;
      r.shadowMap.type = q.shadows > 1 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
      r.shadowMap.needsUpdate = true;
    },
    apply() {
      const prevAA = this._aa;
      this.q = Object.assign({}, EXTRA, this.settings.extra || {}, PRESETS[this.settings.preset], this.settings.over || {});
      this.q.showFps = !!(this.settings.over && this.settings.over.showFps);
      this.applyExtras();
      if (prevAA !== !!this.q.aa) this.createRenderer(); else this.applyRendererOpts();
      HP.world.build();
      if (HP.game && HP.game.rebuildEntities) HP.game.rebuildEntities();
      HP.events.emit('gfx');
    },
    applyExtras() {
      const q = this.q;
      if (this.camera) { this.camera.fov = q.fov; this.camera.updateProjectionMatrix(); }
      if (this.canvas) this.canvas.style.filter = GRADES[q.grade] || '';
      const g = document.getElementById('grain'), v = document.getElementById('vignette');
      if (g) g.style.display = q.grain ? '' : 'none';
      if (v) v.style.display = q.vignette ? '' : 'none';
      document.documentElement.style.setProperty('--ui-scale', q.uiScale);
      document.body.classList.toggle('cb', !!q.colorblind);
      const lab = document.getElementById('labels'); if (lab) lab.style.display = q.labels ? '' : 'none';
    },
    /* adaptive quality: drop a preset if FPS stays low */
    _aq: { t: 0, frames: 0, low: 0 },
    autoQuality(dt) {
      if (!this.q.autoQ) return;
      const a = this._aq; a.t += dt; a.frames++;
      if (a.t < 2) return;
      const fps = a.frames / a.t; a.t = 0; a.frames = 0;
      if (fps < 24) a.low++; else a.low = 0;
      if (a.low >= 3) { a.low = 0; const i = ORDER.indexOf(this.settings.preset); if (i > 0) { const extra = this.settings.extra; this.setPreset(ORDER[i - 1]); this.settings.extra = extra; this.saveSettings(); HP.ui.toast('⚙️ Auto quality: switched to ' + PRESETS[ORDER[i - 1]].label + ' for smoother play.'); } }
    },
    resize() {
      if (!this.renderer) return;
      const w = this.container.clientWidth || window.innerWidth, h = this.container.clientHeight || window.innerHeight;
      this.renderer.setSize(w, h, false);
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
    },

    /* ---------------- orbit camera ---------------- */
    cam: { yaw: 0.5, pitch: 0.32, dist: 15, dDist: 15, target: null, dTarget: null, shake: 0, minD: 0.25, maxD: 90 },
    zoom(f) { const c = this.cam; c.dDist = HP.clamp(c.dDist * f, c.minD, c.maxD); },
    pan(right, fwd) {
      const c = this.cam, k = Math.max(0.3, c.dDist) * 0.0016, sy = Math.sin(c.yaw), cy = Math.cos(c.yaw), Y = HP.world && HP.world.YARD;
      c.dTarget.x += (cy * right - sy * fwd) * k; c.dTarget.z += (-sy * right - cy * fwd) * k;
      if (Y) { c.dTarget.x = HP.clamp(c.dTarget.x, Y.x0 - 8, Y.x1 + 8); c.dTarget.z = HP.clamp(c.dTarget.z, Y.z0 - 8, Y.z1 + 8); }
      if (HP.ui) HP.ui.freeCam = true;
    },
    initControls() {
      const c = this.cam;
      c.target = new THREE.Vector3(0, 0.6, 2);
      c.dTarget = c.target.clone();
      this._pointers = new Map();
    },
    bindCanvas() {
      const cv = this.canvas, c = this.cam, P = (this._pointers = this._pointers || new Map());
      let down = null, pinch0 = 0;
      cv.addEventListener('contextmenu', (e) => e.preventDefault());
      cv.addEventListener('pointerdown', (e) => {
        if (this.lock) { cv.setPointerCapture(e.pointerId); return; }
        cv.setPointerCapture(e.pointerId);
        P.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (P.size === 1) down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
        if (P.size === 2) { const [a, b] = [...P.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); }
        HP.audio && HP.audio.unlock();
      });
      cv.addEventListener('pointermove', (e) => {
        if (this.lock || !P.has(e.pointerId)) return;
        const prev = P.get(e.pointerId);
        const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
        P.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (P.size === 1 && (e.buttons & 2 || e.shiftKey)) { this.pan(-dx * 1.6, -dy * 1.6); if (down) down.moved += 20; }
        else if (P.size === 1) {
          c.yaw -= dx * 0.006; c.pitch = HP.clamp(c.pitch + dy * 0.005, -0.15, 1.45);
          if (down) down.moved += Math.abs(dx) + Math.abs(dy);
        } else if (P.size === 2) {
          const [a, b] = [...P.values()];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (pinch0) c.dDist = HP.clamp(c.dDist * (pinch0 / d), c.minD, c.maxD);
          pinch0 = d;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          if (this._mid) this.pan(-(mx - this._mid.x) * 1.6, -(my - this._mid.y) * 1.6);
          this._mid = { x: mx, y: my };
          if (down) down.moved += 50;
        }
      });
      const up = (e) => {
        if (this.lock) return;
        P.delete(e.pointerId); this._mid = null;
        if (down && P.size === 0 && down.moved < 8 && performance.now() - down.t < 500) { const now = performance.now(); const dbl = this._lastTap && now - this._lastTap < 350; this._lastTap = now; HP.events.emit('pick', { x: e.clientX, y: e.clientY, dbl }); }
        if (P.size === 0) down = null;
      };
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', (e) => { P.delete(e.pointerId); down = null; });
      cv.addEventListener('wheel', (e) => { e.preventDefault(); c.dDist = HP.clamp(c.dDist * Math.exp(e.deltaY * 0.0012), c.minD, c.maxD); }, { passive: false });
    },
    focus(pos, dist) {
      this.cam.dTarget.copy(pos);
      if (dist) this.cam.dDist = HP.clamp(dist, this.cam.minD, this.cam.maxD);
    },
    updateCamera(dt) {
      const c = this.cam;
      c.target.x = HP.damp(c.target.x, c.dTarget.x, 4, dt);
      c.target.y = HP.damp(c.target.y, c.dTarget.y, 4, dt);
      c.target.z = HP.damp(c.target.z, c.dTarget.z, 4, dt);
      c.dist = HP.damp(c.dist, c.dDist, 5, dt);
      const cp = Math.cos(c.pitch);
      const cam = this.camera;
      cam.position.set(c.target.x + Math.sin(c.yaw) * cp * c.dist, c.target.y + Math.sin(c.pitch) * c.dist, c.target.z + Math.cos(c.yaw) * cp * c.dist);
      const minY = (HP.world && HP.world.groundAt ? HP.world.groundAt(cam.position.x, cam.position.z) : 0) + 0.06;
      if (cam.position.y < minY) cam.position.y = minY;
      if (this.q.reduceMotion) c.shake = 0;
      if (c.shake > 0) {
        c.shake = Math.max(0, c.shake - dt * 2.5);
        const s = c.shake * 0.08 * Math.min(c.dist, 6);
        cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s;
      }
      cam.lookAt(c.target);
      cam.near = HP.clamp(c.dist * 0.01, 0.005, 0.2);
      cam.updateProjectionMatrix();
    },
    pick(x, y, objects) {
      const rect = this.canvas.getBoundingClientRect();
      const v = new THREE.Vector2(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
      this.raycaster.setFromCamera(v, this.camera);
      const hits = this.raycaster.intersectObjects(objects, true);
      for (const h of hits) {
        let o = h.object;
        while (o) { if (o.userData && o.userData.petId) return o.userData.petId; o = o.parent; }
      }
      return null;
    },
    render() { this.renderer.render(this.scene, this.camera); }
  };
})(window.HP);
