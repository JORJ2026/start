/* KEPT — turntable preview renderer for the adoption picker and store. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const PV = (K.preview = { active: false, model: null });
  PV.attach = function (canvas) {
    if (!PV.renderer || PV.canvas !== canvas) {
      if (PV.renderer) PV.renderer.dispose();
      PV.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      PV.renderer.outputEncoding = THREE.sRGBEncoding;
      PV.renderer.toneMapping = THREE.ACESFilmicToneMapping; PV.renderer.toneMappingExposure = 1.2;
      PV.canvas = canvas;
      PV.scene = new THREE.Scene();
      PV.scene.add(new THREE.HemisphereLight(0x8890a0, 0x201810, 0.7));
      const key = new THREE.DirectionalLight(0xffe8d0, 1.6); key.position.set(2, 3, 2); PV.scene.add(key);
      const rim = new THREE.DirectionalLight(0x6a8aff, 0.9); rim.position.set(-2, 1.5, -2.5); PV.scene.add(rim);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; PV.scene.add(floor);
      PV.camera = new THREE.PerspectiveCamera(35, 1, 0.01, 50);
    }
    PV.active = true;
  };
  PV.show = function (breed) {
    if (!PV.scene) return;
    if (PV.model) { PV.model.dispose(); PV.model = null; }
    try { PV.model = new K.Animal(breed, { preview: true }); } catch (e) { console.error(e); return; }
    PV.scene.add(PV.model.root);
    const P = PV.model.P;
    const span = Math.max(P.height * 1.6, (PV.model.length || P.height) * 1.1, 0.12);
    PV.target = new THREE.Vector3(0, P.plan === 'fish' ? 0 : Math.max(P.height * 0.55, 0.03), 0);
    if (P.plan === 'fish') PV.model.root.position.y = P.height;
    PV.dist = span * 1.7;
    PV.t = 0;
  };
  PV.render = function (dt) {
    if (!PV.active || !PV.renderer || !PV.canvas.isConnected) { PV.active = false; return; }
    const c = PV.canvas, w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w || c.height !== h) { PV.renderer.setSize(w, h, false); PV.camera.aspect = w / Math.max(1, h); PV.camera.updateProjectionMatrix(); }
    PV.t = (PV.t || 0) + dt;
    if (PV.model) {
      const a = PV.t * 0.5 + 0.8;
      PV.camera.position.set(PV.target.x + Math.sin(a) * PV.dist, PV.target.y + PV.dist * 0.35, PV.target.z + Math.cos(a) * PV.dist);
      PV.camera.lookAt(PV.target);
      PV.model.update(dt, PV.t, { speed: 0, pose: 'stand', look: PV.camera.position, wag: 0.6 });
    }
    PV.renderer.render(PV.scene, PV.camera);
  };
  PV.stop = function () { PV.active = false; if (PV.model) { PV.model.dispose(); PV.model = null; } };
})(window.K);
