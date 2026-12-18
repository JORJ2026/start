/* Scene graph node + camera */
(function (PS) {
  'use strict';
  const M4 = PS.M4;
  class Node {
    constructor(name, mesh, mat) {
      this.name = name || '';
      this.pos = [0, 0, 0]; this.rot = [0, 0, 0]; this.scl = [1, 1, 1];
      this.children = []; this.parent = null;
      this.local = M4.create(); this.world = M4.create();
      this.visible = true; this.mesh = mesh || null; this.mat = mat || null;
      this.castShadow = true; this.instances = 1; this.userData = {};
    }
    add(c) { if (c.parent) c.parent.remove(c); c.parent = this; this.children.push(c); return c; }
    remove(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; }
    clear() { for (const c of this.children) c.parent = null; this.children.length = 0; }
    update(parentWorld) {
      M4.compose(this.local, this.pos, this.rot, this.scl);
      if (parentWorld) M4.multiply(this.world, parentWorld, this.local); else this.world.set(this.local);
      for (let i = 0; i < this.children.length; i++) this.children[i].update(this.world);
    }
    traverse(fn) { fn(this); for (let i = 0; i < this.children.length; i++) this.children[i].traverse(fn); }
    worldPos() { return [this.world[12], this.world[13], this.world[14]]; }
  }
  class Camera {
    constructor() {
      this.pos = [0, 2, 5]; this.target = [0, 0.4, 0]; this.fov = 50 * Math.PI / 180; this.near = 0.05; this.far = 400;
      this.view = M4.create(); this.proj = M4.create(); this.viewProj = M4.create(); this.aspect = 1;
    }
    update(aspect) {
      this.aspect = aspect;
      M4.lookAt(this.view, this.pos, this.target, [0, 1, 0]);
      // portrait screens (phones): hold the horizontal field of view so subjects aren't cropped
      let fy = this.fov; const ref = 0.9;
      if (aspect < ref) fy = Math.min(1.85, 2 * Math.atan(Math.tan(this.fov / 2) * ref / aspect));
      this.fovEff = fy;
      M4.perspective(this.proj, fy, aspect, this.near, this.far);
      M4.multiply(this.viewProj, this.proj, this.view);
    }
    // returns ray {o, d} for normalized device coords
    ray(nx, ny) {
      const inv = M4.invert(new Float32Array(16), this.viewProj);
      const a = unproj(inv, nx, ny, -1), b = unproj(inv, nx, ny, 1);
      return { o: a, d: PS.V3.norm(PS.V3.sub(b, a)) };
    }
  }
  function unproj(inv, x, y, z) {
    const w = inv[3] * x + inv[7] * y + inv[11] * z + inv[15];
    return [(inv[0] * x + inv[4] * y + inv[8] * z + inv[12]) / w, (inv[1] * x + inv[5] * y + inv[9] * z + inv[13]) / w, (inv[2] * x + inv[6] * y + inv[10] * z + inv[14]) / w];
  }
  PS.Node = Node; PS.Camera = Camera;
})(window.PS);
