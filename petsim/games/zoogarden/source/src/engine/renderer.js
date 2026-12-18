'use strict';
/* ===== Scene graph + WebGL2 renderer with PBR, fur shells, shadows, SSAO, bloom, FXAA ===== */
let _nodeId = 0;
class Node {
  constructor(name = '', mesh = null, mat = null) {
    this.id = ++_nodeId; this.name = name; this.children = []; this.parent = null;
    this.pos = [0, 0, 0]; this.rot = [0, 0, 0]; this.scl = [1, 1, 1];
    this.local = m4.create(); this.world = m4.create(); this.mesh = mesh; this.mat = mat; this.visible = true;
  }
  add(c) { if (c.parent) c.parent.remove(c); c.parent = this; this.children.push(c); return c; }
  remove(c) { const k = this.children.indexOf(c); if (k >= 0) this.children.splice(k, 1); c.parent = null; }
  updateWorld(pw) {
    m4.compose(this.local, this.pos, this.rot, this.scl);
    if (pw) m4.mul(this.world, pw, this.local); else this.world.set(this.local);
    for (const c of this.children) c.updateWorld(this.world);
  }
  traverse(fn) { fn(this); for (const c of this.children) c.traverse(fn); }
  worldPos() { return [this.world[12], this.world[13], this.world[14]]; }
}
function mat(o = {}) {
  return Object.assign({
    color: [1, 1, 1], map: null, mapRep: [1, 1], rough: 0.6, metal: 0, clear: 0, emissive: [0, 0, 0], opacity: 1,
    transparent: false, doubleSided: false, sss: 0, bump: 0, bumpScale: [1, 1], bumpStr: 0, unlit: false,
    fur: null, wave: null, wavePhase: 0, xray: 0, caustic: 0, alphaTest: 0, water: false, sky: false, grass: false, inst: false,
    castShadow: true, receiveShadow: true, depthWrite: true, additive: false, wind: 1, order: 0,
  }, o);
}

const QUALITY_PRESETS = {
  potato: { label: 'Potato', resScale: 0.5, maxDpr: 1, shadows: 0, shadowSize: 512, fur: 0, msaa: 0, fxaa: false, ssao: 0, bloom: false, grass: 0, seg: 10, tex: 128, aniso: 1, post: false },
  low: { label: 'Low', resScale: 0.75, maxDpr: 1, shadows: 1, shadowSize: 1024, fur: 6, msaa: 0, fxaa: true, ssao: 0, bloom: false, grass: 0.25, seg: 16, tex: 256, aniso: 1, post: true },
  medium: { label: 'Medium', resScale: 1, maxDpr: 1.5, shadows: 2, shadowSize: 2048, fur: 14, msaa: 0, fxaa: true, ssao: 0, bloom: true, grass: 0.5, seg: 24, tex: 256, aniso: 4, post: true },
  high: { label: 'High', resScale: 1, maxDpr: 2, shadows: 3, shadowSize: 2048, fur: 24, msaa: 4, fxaa: false, ssao: 8, bloom: true, grass: 1, seg: 32, tex: 512, aniso: 8, post: true },
  ultra: { label: 'Ultra', resScale: 1, maxDpr: 2, shadows: 4, shadowSize: 4096, fur: 36, msaa: 4, fxaa: true, ssao: 16, bloom: true, grass: 1.6, seg: 40, tex: 512, aniso: 16, post: true },
  supercomputer: { label: 'Super Computer', resScale: 1.5, maxDpr: 3, shadows: 4, shadowSize: 4096, fur: 64, msaa: 8, fxaa: true, ssao: 24, bloom: true, grass: 3, seg: 56, tex: 1024, aniso: 16, post: true },
};
const SHADOW_TAPS = [0, 1, 4, 8, 16];

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    if (!gl) throw new Error('WebGL2 is not available in this browser.');
    this.gl = gl;
    this.extCBF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    this.extAniso = gl.getExtension('EXT_texture_filter_anisotropic');
    gl.getExtension('OES_texture_float_linear');
    this.maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 0;
    this.progs = new Map(); this.frame = 0; this.stats = { draws: 0, tris: 0 };
    this.Q = Object.assign({}, QUALITY_PRESETS.medium);
    this.white = this.texData(1, 1, new Uint8Array([255, 255, 255, 255]));
    this.dummyDepth = this._depthTex(1, 1, true);
    this.vaoEmpty = gl.createVertexArray();
    this.kernel = new Float32Array(24 * 3);
    const rnd = mulberry(7);
    for (let i = 0; i < 24; i++) { let v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd()]; v = v3.norm(v); let s = i / 24; s = lerp(0.1, 1, s * s); v = v3.scale(v, s * (0.3 + 0.7 * rnd())); this.kernel.set(v, i * 3); }
    this.view = m4.create(); this.proj = m4.create(); this.viewProj = m4.create(); this.invProj = m4.create();
    this.shadowMat = m4.create(); this._tmp = m4.create(); this._nm = new Float32Array(9);
    this.w = 0; this.h = 0; this.targetsKey = '';
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  }
  reinit() { const gl = this.gl; this.progs.clear(); this.targetsKey = ''; this.shadowKey = ''; this.T = null; this.shadowTex = null; this.white = this.texData(1, 1, new Uint8Array([255, 255, 255, 255])); this.dummyDepth = this._depthTex(1, 1, true); this.vaoEmpty = gl.createVertexArray(); this.extCBF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); }
  setQuality(q) { this.Q = Object.assign({}, q); this.progs.forEach(p => this.gl.deleteProgram(p.prog)); this.progs.clear(); this.targetsKey = ''; this.shadowKey = ''; }
  /* ---------- resources ---------- */
  createMesh(g, dynamic = false) {
    const gl = this.gl; const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const mk = (data, loc, size) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return b; };
    const m = { vao, pb: mk(g.p, 0, 3), nb: mk(g.n, 1, 3), ub: mk(g.uv, 2, 2), cb: mk(g.c, 3, 4), count: g.i.length, lines: !!g.lines, inst: null, instCount: 0 };
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(g.i), gl.STATIC_DRAW); m.ib = ib;
    let r = 0, cx = 0, cy = 0, cz = 0; const n = g.count || 1;
    for (let k = 0; k < g.p.length; k += 3) { cx += g.p[k]; cy += g.p[k + 1]; cz += g.p[k + 2]; }
    cx /= n; cy /= n; cz /= n;
    for (let k = 0; k < g.p.length; k += 3) r = Math.max(r, Math.hypot(g.p[k] - cx, g.p[k + 1] - cy, g.p[k + 2] - cz));
    m.center = [cx, cy, cz]; m.radius = r;
    gl.bindVertexArray(null); return m;
  }
  updateMesh(m, g) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.p), gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.n), gl.DYNAMIC_DRAW);
    if (g.uvDirty) { gl.bindBuffer(gl.ARRAY_BUFFER, m.ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.uv), gl.DYNAMIC_DRAW); }
  }
  setInstances(m, data, count) {
    const gl = this.gl; gl.bindVertexArray(m.vao);
    if (!m.inst) { m.inst = gl.createBuffer(); }
    gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(4, 1);
    m.instCount = count; gl.bindVertexArray(null);
  }
  deleteMesh(m) { if (!m) return; const gl = this.gl; for (const b of [m.pb, m.nb, m.ub, m.cb, m.ib, m.inst]) if (b) gl.deleteBuffer(b); gl.deleteVertexArray(m.vao); }
  texture(src, { repeat = true, mips = true } = {}) {
    const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (mips) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    if (this.extAniso && this.Q.aniso > 1) gl.texParameterf(gl.TEXTURE_2D, this.extAniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(this.Q.aniso, gl.getParameter(this.extAniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    return t;
  }
  texData(w, h, data) { const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; }
  deleteTex(t) { if (t) this.gl.deleteTexture(t); }
  _depthTex(w, h, compare) {
    const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    const f = compare ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (compare) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); }
    return t;
  }
  _colorTex(w, h, hdr) {
    const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (hdr && this.extCBF) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  _fbo(color, depth) {
    const gl = this.gl; const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    if (color) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color, 0);
    if (depth) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
    const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return st === gl.FRAMEBUFFER_COMPLETE ? f : null;
  }
  /* ---------- programs ---------- */
  _compile(vs, fs, defs) {
    const gl = this.gl; const head = '#version 300 es\n' + defs.map(d => '#define ' + d + '\n').join('');
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, head + src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { const log = gl.getShaderInfoLog(s); console.error(log, defs); throw new Error('Shader error: ' + log); } return s; };
    const p = gl.createProgram(); const v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Link error: ' + gl.getProgramInfoLog(p));
    gl.deleteShader(v); gl.deleteShader(f);
    return { prog: p, locs: new Map(), frame: -1, id: this.progs.size };
  }
  prog(key, vs, fs, defs) { let p = this.progs.get(key); if (!p) { p = this._compile(vs, fs, defs); this.progs.set(key, p); } return p; }
  L(p, n) { let l = p.locs.get(n); if (l === undefined) { l = this.gl.getUniformLocation(p.prog, n); p.locs.set(n, l); } return l; }
  u1(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniform1f(l, v); }
  u1i(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniform1i(l, v); }
  u2(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniform2f(l, v[0], v[1]); }
  u3(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniform3f(l, v[0], v[1], v[2]); }
  u4(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniform4f(l, v[0], v[1], v[2], v[3]); }
  m4u(p, n, v) { const l = this.L(p, n); if (l) this.gl.uniformMatrix4fv(l, false, v); }
  matDefs(m, depth) {
    const d = [];
    if (m.fur && !depth) d.push('FUR'); if (m.wave) d.push('WAVE'); if (m.grass) d.push('GRASS'); if (m.inst) d.push('INST');
    if (m.sky) d.push('SKY'); if (m.water) d.push('WATER');
    return d;
  }
  stdProg(m) {
    const d = this.matDefs(m, false); const post = this.usePost;
    const key = 'std|' + d.join(',') + (post ? '' : '|TM');
    return this.prog(key, SH.vert, SH.frag, d.concat(['SHADOW_TAPS ' + (SHADOW_TAPS[this.Q.shadows] || 1)], post ? [] : ['TONEMAP_INLINE']));
  }
  depthProg(m) { const d = this.matDefs(m, true); return this.prog('dep|' + d.join(','), SH.vert, SH.depthFrag, d); }
  /* ---------- targets ---------- */
  resize() {
    const Q = this.Q; const dpr = Math.min(window.devicePixelRatio || 1, Q.maxDpr);
    const cw = Math.max(1, this.canvas.clientWidth), ch = Math.max(1, this.canvas.clientHeight);
    const rs = Q.resScale * (this.dynScale || 1); const w = Math.max(1, Math.round(cw * dpr * rs)), h = Math.max(1, Math.round(ch * dpr * rs));
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    this.w = w; this.h = h;
    this.usePost = Q.post && !!this.extCBF;
    const key = [w, h, Q.msaa, Q.ssao, Q.bloom, Q.fxaa, this.usePost].join('|');
    if (key !== this.targetsKey) { this._freeTargets(); if (this.usePost) this._makeTargets(w, h); this.targetsKey = key; }
    const sk = Q.shadows + '|' + Q.shadowSize;
    if (sk !== this.shadowKey) {
      const gl = this.gl; if (this.shadowTex) { gl.deleteTexture(this.shadowTex); gl.deleteFramebuffer(this.shadowFbo); this.shadowTex = null; }
      if (Q.shadows > 0) { this.shadowTex = this._depthTex(Q.shadowSize, Q.shadowSize, true); this.shadowFbo = this._fbo(null, this.shadowTex); if (!this.shadowFbo) { this.shadowTex = null; } }
      this.shadowKey = sk;
    }
  }
  _freeTargets() {
    const gl = this.gl; const T = this.T; if (!T) return;
    for (const k in T) { const v = T[k]; if (!v) continue; if (v instanceof WebGLTexture) gl.deleteTexture(v); else if (v instanceof WebGLFramebuffer) gl.deleteFramebuffer(v); else if (v instanceof WebGLRenderbuffer) gl.deleteRenderbuffer(v); else if (Array.isArray(v)) v.forEach(x => { if (x instanceof WebGLTexture) gl.deleteTexture(x); else if (x instanceof WebGLFramebuffer) gl.deleteFramebuffer(x); }); }
    this.T = null;
  }
  _makeTargets(w, h) {
    const gl = this.gl, Q = this.Q; const T = this.T = {};
    T.color = this._colorTex(w, h, true); T.depth = this._depthTex(w, h, false); T.fbo = this._fbo(T.color, T.depth);
    const samples = Math.min(Q.msaa, this.maxSamples);
    if (samples > 0) {
      T.msFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, T.msFbo);
      T.msColor = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msColor); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA16F, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, T.msColor);
      T.msDepth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, T.msDepth); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, T.msDepth);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { T.msFbo = null; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    if (Q.ssao > 0) { T.aoW = Math.max(1, w >> 1); T.aoH = Math.max(1, h >> 1); T.ao = this._colorTex(T.aoW, T.aoH, false); T.aoFbo = this._fbo(T.ao, null); }
    if (Q.bloom) {
      T.bl = []; T.blF = []; T.bp = []; T.bpF = []; T.bs = [];
      let bw = w, bh = h;
      for (let i = 0; i < 4; i++) { bw = Math.max(1, bw >> 1); bh = Math.max(1, bh >> 1); const a = this._colorTex(bw, bh, true), b = this._colorTex(bw, bh, true); T.bl.push(a); T.blF.push(this._fbo(a)); T.bp.push(b); T.bpF.push(this._fbo(b)); T.bs.push([bw, bh]); }
    }
    if (Q.fxaa) { T.ldr = this._colorTex(w, h, false); T.ldrFbo = this._fbo(T.ldr); }
  }
  /* ---------- rendering ---------- */
  setCamera(cam) {
    m4.perspective(this.proj, cam.fov, this.w / this.h, cam.near, cam.far);
    m4.lookAt(this.view, cam.pos, cam.target, [0, 1, 0]);
    m4.mul(this.viewProj, this.proj, this.view); m4.invert(this.invProj, this.proj);
    this.camPos = cam.pos;
  }
  frameUniforms(p, S) {
    if (p.frame === this.frame) return; p.frame = this.frame; const gl = this.gl;
    this.m4u(p, 'uViewProj', this.viewProj); this.u3(p, 'uCamPos', this.camPos); this.u1(p, 'uTime', S.time);
    this.u3(p, 'uSunDir', S.sunDir); this.u3(p, 'uSunCol', S.sunCol); this.u3(p, 'uSky', S.sky); this.u3(p, 'uGround', S.ground);
    this.u1(p, 'uEnvInt', S.envInt); this.u3(p, 'uFogCol', S.fogCol); this.u1(p, 'uFogDen', S.fogDen); this.u1(p, 'uExposure', S.exposure);
    this.u3(p, 'uSkyTop', S.skyTop || S.sky); this.u3(p, 'uSkyHor', S.skyHor || S.sky); this.u1(p, 'uCloud', S.cloud || 0);
    const pl = S.lights || [];
    for (let i = 0; i < 2; i++) { const l = pl[i]; this.u4(p, 'uPL' + i + 'p', l ? [l.pos[0], l.pos[1], l.pos[2], l.range] : [0, 0, 0, 1]); this.u4(p, 'uPL' + i + 'c', l ? [l.col[0], l.col[1], l.col[2], l.int] : [0, 0, 0, 0]); }
    const sh = this.shadowOn ? 1 : 0;
    this.u1(p, 'uShadowOn', sh); this.m4u(p, 'uShadowMat', this.shadowMat);
    this.u1(p, 'uShadowTexel', 1 / (this.Q.shadowSize || 1024)); this.u1(p, 'uShadowSoft', this.Q.shadows >= 4 ? 2.2 : 1.6); this.u1(p, 'uShadowNB', S.shadowRadius * 0.0025);
    this.u1i(p, 'uMap', 0); this.u1i(p, 'uShadow', 1);
    this.u1(p, 'uNight', S.night || 0); this.u3(p, 'uMoonDir', S.moonDir || [0, 1, 0]); this.u4(p, 'uGrade', S.grade || [1, 0, 0.55, 0]);
  }
  drawItem(p, n, depth) {
    const gl = this.gl, m = n.mat, mesh = n.mesh;
    this.m4u(p, 'uModel', n.world);
    if (!depth) {
      m4.normal(this._nm, n.world); const l = this.L(p, 'uNrmMat'); if (l) gl.uniformMatrix3fv(l, false, this._nm);
      this.u3(p, 'uColor', m.color); this.u1(p, 'uUseMap', m.map ? 1 : 0); this.u2(p, 'uMapRep', m.mapRep);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, m.map || this.white);
      this.u1(p, 'uRough', m.rough); this.u1(p, 'uMetal', m.metal); this.u1(p, 'uClear', m.clear); this.u1(p, 'uOpacity', m.opacity);
      this.u1(p, 'uSSS', m.sss); this.u1(p, 'uUnlit', m.unlit ? 1 : 0); this.u1(p, 'uXray', m.xray); this.u1(p, 'uCaustic', m.caustic); this.u1(p, 'uAlphaTest', m.alphaTest);
      this.u3(p, 'uEmissive', m.emissive); this.u1i(p, 'uBump', this.Q.seg <= 10 ? 0 : m.bump); this.u2(p, 'uBumpScale', m.bumpScale); this.u1(p, 'uBumpStr', m.bumpStr);
      this.u1(p, 'uWind', m.wind);
      if (m.fur) { const f = m.fur; this.u2(p, 'uFurDensity', f.density); this.u1(p, 'uFurThick', f.thick); this.u1(p, 'uFurRoot', f.root); this.u1(p, 'uFurCurl', f.curl || 0); this.u3(p, 'uFurTip', f.tip || m.color); this.u1(p, 'uFurTipMix', f.tipMix || 0); }
    }
    if (m.fur) { const f = m.fur; this.u1(p, 'uFurLen', f.len); this.u1(p, 'uFurShells', f.shells); this.u1(p, 'uFurDroop', f.droop); }
    if (m.wave) { this.u4(p, 'uWave', m.wave); this.u1(p, 'uWavePhase', m.wavePhase); }
    if (m.fur) this.u3(p, 'uFurMotion', m.furMotion || [0, 0, 0]);
    if (m.doubleSided || m.fur) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
    gl.bindVertexArray(mesh.vao);
    const mode = mesh.lines ? gl.LINES : gl.TRIANGLES;
    if (m.fur && !depth) { const a2c = this._msaaActive; this.u1(p, 'uFurCut', a2c ? 0.08 : 0.5); if (a2c) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.drawElementsInstanced(mode, mesh.count, gl.UNSIGNED_INT, 0, m.fur.shells); if (a2c) gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
    else if ((m.grass || m.inst) && mesh.inst) { if (mesh.instCount > 0) gl.drawElementsInstanced(mode, mesh.count, gl.UNSIGNED_INT, 0, mesh.instCount); }
    else gl.drawElements(mode, mesh.count, gl.UNSIGNED_INT, 0);
    this.stats.draws++;
  }
  collect(root) {
    const out = []; const walk = n => { if (!n.visible) return; if (n.mesh && n.mat) out.push(n); for (const c of n.children) walk(c); }; walk(root); return out;
  }
  render(S, cam) {
    const gl = this.gl, Q = this.Q; this.frame++; this.stats.draws = 0;
    this.resize(); S.root.updateWorld(null); this.setCamera(cam);
    const items = this.collect(S.root);
    /* --- shadow pass --- */
    this.shadowOn = false;
    if (this.shadowTex && S.sunCol[0] + S.sunCol[1] + S.sunCol[2] > 0.02) {
      const r = S.shadowRadius, c = S.shadowCenter; const sd = S.sunDir;
      const eye = [c[0] + sd[0] * r * 2, c[1] + sd[1] * r * 2, c[2] + sd[2] * r * 2];
      const lv = m4.lookAt(m4.create(), eye, c, Math.abs(sd[1]) > 0.99 ? [0, 0, 1] : [0, 1, 0]);
      const lp = m4.ortho(m4.create(), -r, r, -r, r, 0.01, r * 4.5);
      m4.mul(this.shadowMat, lp, lv);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo); gl.viewport(0, 0, Q.shadowSize, Q.shadowSize);
      gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.colorMask(false, false, false, false);
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3); gl.disable(gl.BLEND);
      const saveVP = this.viewProj; this.viewProj = this.shadowMat; const fr = this.frame; this.frame = -fr;
      for (const n of items) {
        const m = n.mat; if (!m.castShadow || m.transparent || m.sky || m.water || m.unlit || m.grass) continue;
        const p = this.depthProg(m); gl.useProgram(p.prog);
        if (p.frame !== this.frame) { p.frame = this.frame; this.m4u(p, 'uViewProj', this.shadowMat); this.u1(p, 'uTime', S.time); }
        this.drawItem(p, n, true);
      }
      this.viewProj = saveVP; this.frame = fr;
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true);
      this.shadowOn = true;
    }
    /* --- main pass --- */
    const T = this.T; const post = this.usePost && T && T.fbo;
    const target = post ? (T.msFbo || T.fbo) : null; this._msaaActive = !!(post && T.msFbo);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, this.w, this.h);
    const bg = S.bg || [0.05, 0.05, 0.06];
    gl.clearColor(bg[0], bg[1], bg[2], 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.shadowOn ? this.shadowTex : this.dummyDepth);
    const opaque = [], trans = [], sky = [];
    for (const n of items) { if (n.mat.sky) sky.push(n); else if (n.mat.transparent || n.mat.water || n.mat.xray > 0) trans.push(n); else opaque.push(n); }
    gl.disable(gl.BLEND);
    for (const n of sky) { const p = this.stdProg(n.mat); gl.useProgram(p.prog); this.frameUniforms(p, S); gl.depthMask(false); this.drawItem(p, n, false); }
    gl.depthMask(true);
    opaque.sort((a, b) => (a.mat.order - b.mat.order) || (this.stdProg(a.mat).id - this.stdProg(b.mat).id));
    for (const n of opaque) { const p = this.stdProg(n.mat); gl.useProgram(p.prog); this.frameUniforms(p, S); this.drawItem(p, n, false); }
    const cp = this.camPos;
    for (const n of trans) { const w = n.world; n._d = (w[12] - cp[0]) ** 2 + (w[13] - cp[1]) ** 2 + (w[14] - cp[2]) ** 2 - (n.mat.order || 0) * 1000; }
    trans.sort((a, b) => b._d - a._d);
    gl.enable(gl.BLEND);
    for (const n of trans) {
      const m = n.mat; if (m.additive) gl.blendFunc(gl.SRC_ALPHA, gl.ONE); else gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(!!m.depthWrite && !m.water && m.opacity > 0.95 && !m.xray);
      const p = this.stdProg(m); gl.useProgram(p.prog); this.frameUniforms(p, S); this.drawItem(p, n, false);
    }
    gl.disable(gl.BLEND); gl.depthMask(true); gl.bindVertexArray(null);
    if (post) this.postProcess(S);
  }
  fs(p) { const gl = this.gl; gl.bindVertexArray(this.vaoEmpty); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  bindTex(unit, t) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); }
  postProcess(S) {
    const gl = this.gl, T = this.T, Q = this.Q, w = this.w, h = this.h;
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    if (T.msFbo) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, T.fbo);
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      if (Q.ssao > 0) gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    }
    if (Q.ssao > 0 && T.aoFbo) {
      const p = this.prog('ssao' + Q.ssao, SH.fsVert, SH.ssao, ['SAMPLES ' + Q.ssao]); gl.useProgram(p.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, T.aoFbo); gl.viewport(0, 0, T.aoW, T.aoH);
      this.bindTex(0, T.depth); this.u1i(p, 'uDepth', 0);
      this.m4u(p, 'uProj', this.proj); this.m4u(p, 'uInvProj', this.invProj); this.u2(p, 'uTexel', [1 / T.aoW, 1 / T.aoH]);
      this.u1(p, 'uRadius', S.aoRadius || 0.3);
      const l = this.L(p, 'uKernel[0]'); if (l) gl.uniform3fv(l, this.kernel);
      this.fs(p);
    }
    if (Q.bloom && T.bl) {
      let p = this.prog('bright', SH.fsVert, SH.bright, []); gl.useProgram(p.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, T.blF[0]); gl.viewport(0, 0, T.bs[0][0], T.bs[0][1]);
      this.bindTex(0, T.color); this.u1i(p, 'uTex', 0); this.u1(p, 'uThresh', S.bloomThresh || 1.0); this.u2(p, 'uTexel', [1 / w, 1 / h]); this.fs(p);
      const bp = this.prog('blur', SH.fsVert, SH.blur, []); gl.useProgram(bp.prog); this.u1i(bp, 'uTex', 0);
      for (let i = 0; i < 4; i++) {
        const [bw, bh] = T.bs[i];
        if (i > 0) { // downsample from previous level
          gl.bindFramebuffer(gl.FRAMEBUFFER, T.blF[i]); gl.viewport(0, 0, bw, bh);
          this.bindTex(0, T.bl[i - 1]); this.u2(bp, 'uDir', [0, 0]); this.fs(bp);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, T.bpF[i]); gl.viewport(0, 0, bw, bh); this.bindTex(0, T.bl[i]); this.u2(bp, 'uDir', [1 / bw, 0]); this.fs(bp);
        gl.bindFramebuffer(gl.FRAMEBUFFER, T.blF[i]); this.bindTex(0, T.bp[i]); this.u2(bp, 'uDir', [0, 1 / bh]); this.fs(bp);
      }
    }
    const cp = this.prog('comp', SH.fsVert, SH.composite, []); gl.useProgram(cp.prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, Q.fxaa && T.ldrFbo ? T.ldrFbo : null); gl.viewport(0, 0, w, h);
    this.bindTex(0, T.color); this.u1i(cp, 'uScene', 0);
    this.bindTex(1, T.ao || this.white); this.u1i(cp, 'uAO', 1); this.u1(cp, 'uAOOn', Q.ssao > 0 && T.ao ? 1 : 0);
    if (T.aoW) this.u2(cp, 'uAOTexel', [1 / T.aoW, 1 / T.aoH]);
    for (let i = 0; i < 4; i++) { this.bindTex(2 + i, T.bl ? T.bl[i] : this.white); this.u1i(cp, 'uB' + i, 2 + i); }
    this.u1(cp, 'uBloom', Q.bloom && T.bl ? (S.bloom || 0.12) : 0); this.u1(cp, 'uExposure', S.exposure); const gr = S.grade || [1, 0, 0.55, 0]; this.u4(cp, 'uGrade', gr); this.u1(cp, 'uVignette', gr[2]); this.u1(cp, 'uGrain', gr[3]); this.u1(cp, 'uTime', S.time % 100);
    this.fs(cp);
    if (Q.fxaa && T.ldrFbo) {
      const fp = this.prog('fxaa', SH.fsVert, SH.fxaa, []); gl.useProgram(fp.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.bindTex(0, T.ldr); this.u1i(fp, 'uTex', 0); this.u2(fp, 'uRcp', [1 / w, 1 / h]); this.fs(fp);
    }
    for (let i = 0; i < 6; i++) this.bindTex(i, null);
    gl.activeTexture(gl.TEXTURE0);
    gl.enable(gl.DEPTH_TEST);
  }
  /* screen ray */
  ray(sx, sy) {
    const x = sx / this.canvas.clientWidth * 2 - 1, y = 1 - sy / this.canvas.clientHeight * 2;
    const inv = m4.invert(m4.create(), this.viewProj);
    const a = m4.point(inv, [x, y, -1]), b = m4.point(inv, [x, y, 1]);
    return { o: a, d: v3.norm(v3.sub(b, a)) };
  }
  project(p) {
    const m = this.viewProj; const x = p[0], y = p[1], z = p[2];
    const cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (cw <= 0) return null;
    return [(cx / cw * 0.5 + 0.5) * this.canvas.clientWidth, (1 - (cy / cw * 0.5 + 0.5)) * this.canvas.clientHeight];
  }
}
