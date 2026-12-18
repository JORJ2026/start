// Small 3D turntable used by the adoption screen.
(function () {
  const PS = window.PS;
  const P = PS.preview = { active: false };
  let renderer, scene, camera, current, holder;

  function init() {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(35, 1, 0.05, 50);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xa8d88a, 0.85));
    const d = new THREE.DirectionalLight(0xffffff, 0.8); d.position.set(3, 5, 4); scene.add(d);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.25, 0.12, 40), PS.models.toon('#9be07a'));
    disc.position.y = -0.06; scene.add(disc);
    holder = new THREE.Group(); scene.add(holder);
  }

  P.mount = function (el) {
    if (!renderer) init();
    el.appendChild(renderer.domElement);
    const w = el.clientWidth || 260, h = el.clientHeight || 260;
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    P.active = true;
  };
  P.show = function (sp, v) {
    if (!renderer) init();
    if (current) holder.remove(current.root);
    current = PS.models.build(sp, v);
    // normalise size to fit the turntable
    const box = new THREE.Box3().setFromObject(current.root); const size = box.getSize(new THREE.Vector3());
    const k = 1.5 / Math.max(size.x, size.y, size.z, 0.01);
    current.root.scale.multiplyScalar(k);
    const box2 = new THREE.Box3().setFromObject(current.root);
    current.root.position.y = -box2.min.y; current.root.position.z = -(box2.min.z + box2.max.z) / 2;
    holder.add(current.root);
    const h = box2.max.y - box2.min.y;
    camera.position.set(0, h * 0.6 + 0.6, 3.6); camera.lookAt(0, h * 0.45, 0);
  };
  P.stop = function () { P.active = false; if (renderer && renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); };
  P.update = function (dt, t) {
    if (!P.active || !current) return;
    holder.rotation.y += dt * 0.6;
    current.update(dt, { t, walk: 0, rest: 0, happy: Math.sin(t * 0.7) > 0.8 ? 1 : 0, look: Math.sin(t) * 0.4 });
    renderer.render(scene, camera);
  };
})();
