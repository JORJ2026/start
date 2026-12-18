// Test-only stand-in for three.js: real Vector3 + permissive proxies for everything else.
(function () {
  class Vector3 {
    constructor(x, y, z) { this.x = +x || 0; this.y = +y || 0; this.z = +z || 0; this.isVector3 = true; }
    set(x, y, z) { this.x = +x || 0; this.y = +y || 0; this.z = +z || 0; return this; }
    setScalar(s) { this.x = this.y = this.z = +s || 0; return this; }
    setX(v) { this.x = +v || 0; return this; } setY(v) { this.y = +v || 0; return this; } setZ(v) { this.z = +v || 0; return this; }
    copy(v) { this.x = +v.x || 0; this.y = +v.y || 0; this.z = +v.z || 0; return this; }
    clone() { return new Vector3(this.x, this.y, this.z); }
    add(v) { this.x += +v.x || 0; this.y += +v.y || 0; this.z += +v.z || 0; return this; }
    sub(v) { this.x -= +v.x || 0; this.y -= +v.y || 0; this.z -= +v.z || 0; return this; }
    addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
    subVectors(a, b) { this.x = a.x - b.x; this.y = a.y - b.y; this.z = a.z - b.z; return this; }
    addVectors(a, b) { this.x = a.x + b.x; this.y = a.y + b.y; this.z = a.z + b.z; return this; }
    multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
    length() { return Math.hypot(this.x, this.y, this.z); }
    normalize() { const l = this.length() || 1; return this.multiplyScalar(1 / l); }
    distanceTo(v) { return Math.hypot(this.x - (+v.x || 0), this.y - (+v.y || 0), this.z - (+v.z || 0)); }
    dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
    crossVectors(a, b) { const x = a.y * b.z - a.z * b.y, y = a.z * b.x - a.x * b.z, z = a.x * b.y - a.y * b.x; this.x = x; this.y = y; this.z = z; return this; }
    lerp(v, t) { this.x += (v.x - this.x) * t; this.y += (v.y - this.y) * t; this.z += (v.z - this.z) * t; return this; }
    lerpVectors(a, b, t) { this.x = a.x + (b.x - a.x) * t; this.y = a.y + (b.y - a.y) * t; this.z = a.z + (b.z - a.z) * t; return this; }
    get array() { return new Float32Array(0); } get count() { return 0; } setXYZ() { } getX() { return 0; } getY() { return 0; } getZ() { return 0; }
    applyQuaternion() { return this; } applyMatrix4() { return this; } project() { this.z = 0.5; return this; }
  }
  const NUMERIC = new Set(['count', 'length', 'intensity', 'opacity', 'fov', 'aspect', 'emissiveIntensity', 'far', 'near', 'renderOrder']);
  function mock(name) {
    const store = {};
    const fn = function () { };
    const p = new Proxy(fn, {
      get(t, prop) {
        if (prop in store) return store[prop];
        if (prop === Symbol.toPrimitive) return () => 0;
        if (prop === Symbol.iterator) return function* () { };
        if (prop === 'then' || prop === 'toJSON') return undefined;
        if (prop === 'valueOf') return () => 0;
        if (prop === 'toString') return () => '[mock ' + name + ']';
        if (prop === 'position') return (store.position = new Vector3());
        if (prop === 'scale' && !/Geometry/.test(name)) return (store.scale = new Vector3(1, 1, 1));
        if (prop === 'rotation') return (store.rotation = { x: 0, y: 0, z: 0, order: 'XYZ', set(a, b, c) { this.x = a; this.y = b; this.z = c; } });
        if (prop === 'userData') return (store.userData = {});
        if (NUMERIC.has(prop)) return 0;
        if (prop === 'array') return (store.array = new Float32Array(0));
        const m = mock(name + '.' + String(prop)); store[prop] = m; return m;
      },
      set(t, prop, v) { store[prop] = v; return true; },
      apply() { return mock(name + '()'); },
      construct(t, args) { const m = mock('new ' + name); return m; }
    });
    return p;
  }
  class WebGLRenderer {
    constructor() { this.domElement = document.createElement('canvas'); this.shadowMap = {}; }
    setPixelRatio() { } setSize() { } render() { window.__renders = (window.__renders || 0) + 1; } dispose() { }
  }
  const T = new Proxy({ Vector3, WebGLRenderer }, { get(t, p) { if (p in t) return t[p]; const m = mock('THREE.' + String(p)); t[p] = m; return m; } });
  window.THREE = T;
})();
