// Race runtime: loop, input, cameras, HUD, rivals. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { SURF, WORLDS, CAMS } from './data.js';
import { buildTrack, speedProfile, clamp, wrapA, DS, rng } from './track.js';
import { effParams, mkState, step, autopilot, resetToRoad, setDamage } from './physics.js';
import { buildScene } from './scenery.js';
import { buildVehicle } from './vehicles.js';
import { Kit } from './kitglue.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
// Cinematic finish (bloom -> grade/vignette -> tone mapping). The chain follows the post recipe in
// Lemo-Opuscar by Lemomo (LemoLab), MIT, https://github.com/lemomo-ai/lemo-opuscar, cut down for real time.
const GradeShader = { uniforms: { tDiffuse: { value: null }, sat: { value: 1.12 }, con: { value: 1.08 }, vig: { value: 0.55 }, tint: { value: new THREE.Vector3(1.02, 1.0, 0.97) }, wt: { value: new THREE.Vector3(1, 1, 1) }, res: { value: new THREE.Vector2(1 / 1280, 1 / 720) }, t: { value: 0 }, grain: { value: 0.05 }, ca: { value: 0 }, blur: { value: 0 }, sharp: { value: 0.12 }, hurt: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float sat,con,vig,t,grain,ca,blur,sharp,hurt; uniform vec3 tint,wt; uniform vec2 res; varying vec2 vUv;
    void main(){ vec2 d=vUv-0.5; float r2=dot(d,d); vec3 c;
      if(blur>0.002){ c=vec3(0.0); for(int i=0;i<6;i++){ c+=texture2D(tDiffuse,0.5+d*(1.0-blur*r2*float(i)*0.07)).rgb; } c/=6.0; } else c=texture2D(tDiffuse,vUv).rgb;
      if(ca>0.0005){ c.r=texture2D(tDiffuse,vUv+d*ca).r; c.b=texture2D(tDiffuse,vUv-d*ca).b; }
      vec3 n=texture2D(tDiffuse,vUv+vec2(res.x,0.0)).rgb+texture2D(tDiffuse,vUv-vec2(res.x,0.0)).rgb+texture2D(tDiffuse,vUv+vec2(0.0,res.y)).rgb+texture2D(tDiffuse,vUv-vec2(0.0,res.y)).rgb; c=max(c+(c*4.0-n)*sharp*(1.0-min(1.0,blur*3.0)),0.0);
      float l=dot(c,vec3(0.2126,0.7152,0.0722)); c=mix(vec3(l),c,sat)*tint*wt; c=max((c-0.18)*con+0.18,0.0); c*=1.0-vig*r2*1.6;
      c.r+=hurt*r2*1.6*(0.3+l); c.gb*=1.0-hurt*r2*1.4; c*=1.0+(fract(sin(dot(vUv*vec2(1280.0,720.0)+t*60.0,vec2(12.9898,78.233)))*43758.5453)-0.5)*grain;
      gl_FragColor=vec4(c,1.0); }` };
import { VEHICLES, WX } from './data.js';

export const QUALITY = {
  low: { rich: 0, shadows: false, pr: 1, tuft: 0.2, dens: 0.3, far: 300, dd: 230, minRs: 0.45 },
  medium: { rich: 1, shadows: true, shadowSize: 1024, pr: 1, tuft: 0.5, dens: 0.55, far: 520, dd: 380, minRs: 0.5, shEvery: 3 },
  high: { rich: 2, shadows: true, shadowSize: 2048, pr: 1.5, tuft: 0.8, dens: 0.85, dd: 650, minRs: 0.6, shEvery: 2 },
  ultra: { rich: 3, shadows: true, shadowSize: 2048, pr: 1.5, tuft: 1, dens: 1, dd: 950, post: true, minRs: 0.6 },
};
// 'auto' starts on High and steps itself down a tier when a stage could not hold its frame rate even at reduced resolution
const TIERS = ['low', 'medium', 'high'];
export const tierOf = (settings) => { if (settings.quality !== 'auto') return QUALITY[settings.quality] ? settings.quality : 'medium'; return TIERS.includes(settings.autoTier) ? settings.autoTier : 'medium'; };
const _white = new THREE.Color(0xffffff);
const _dustBrk = new THREE.Color(0x3a3026);
export const fmtTime = (t) => { if (t == null || !isFinite(t)) return '--:--.--'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2); };
const SEVC = ['', '#ff3b30', '#ff7a1a', '#ffc21a', '#c8e02a', '#5fd35f', '#e8eef2', '#7fd0ff'];
const $ = (id) => document.getElementById(id);

export class Input {
  constructor() {
    this.k = {}; this.edge = {}; this.touch = {}; this.padIndex = -1; this.padPrev = []; this.usingPad = false; this.menuCb = null; this.navT = 0;
    addEventListener('keydown', e => { if (!this.k[e.code]) this.edge[e.code] = true; this.k[e.code] = true; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && this.captureKeys) e.preventDefault(); });
    addEventListener('keyup', e => { this.k[e.code] = false; });
    addEventListener('blur', () => { this.k = {}; });
    addEventListener('gamepadconnected', e => { this.padIndex = e.gamepad.index; this.onPad && this.onPad(e.gamepad.id); });
  }
  pad() { const gps = navigator.getGamepads ? navigator.getGamepads() : []; let g = gps[this.padIndex]; if (!g) for (const q of gps) if (q && q.connected) { g = q; this.padIndex = q.index; break; } return g || null; }
  rumble(strong, weak, ms) { const g = this.pad(); if (!g || !this.rumbleOn) return; try { g.vibrationActuator && g.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: clamp(strong, 0, 1), weakMagnitude: clamp(weak, 0, 1) }); } catch (e) { /* unsupported */ } }
  // returns pressed-this-frame flags for pad buttons
  pollPad() { const g = this.pad(), out = {}; if (!g) return out; g.buttons.forEach((b, i) => { const p = b.pressed || b.value > 0.5; if (p && !this.padPrev[i]) out[i] = true; this.padPrev[i] = p; }); out.g = g; return out; }
  read(out) {
    const k = this.k, t = this.touch; let steer = (k.ArrowLeft || k.KeyA ? 1 : 0) - (k.ArrowRight || k.KeyD ? 1 : 0), th = k.ArrowUp || k.KeyW ? 1 : 0, br = k.ArrowDown || k.KeyS ? 1 : 0, hand = !!k.Space, nitro = !!(k.ShiftLeft || k.ShiftRight);
    const E = this.edge; let reset = !!E.KeyR, cam = !!E.KeyC, camPrev = !!E.KeyV, lights = !!E.KeyL, pause = !!(E.Escape || E.KeyP), horn = !!E.KeyH, look = (k.KeyQ ? 1 : 0) - (k.KeyE ? 1 : 0); this.edge = {};
    if (t.left) steer += 1; if (t.right) steer -= 1; if (t.gas) th = 1; if (t.brake) br = 1; if (t.hand) hand = true; if (t.boost) nitro = true;
    if (t.reset) { reset = true; t.reset = false; } if (t.cam) { cam = true; t.cam = false; } if (t.pause) { pause = true; t.pause = false; }
    const pe = this.pollPad(), g = pe.g;
    if (g) {
      let ax = g.axes[0] || 0; const dz = 0.12; ax = Math.abs(ax) < dz ? 0 : Math.sign(ax) * Math.pow((Math.abs(ax) - dz) / (1 - dz), 1.5);
      const b = (i) => g.buttons[i] ? g.buttons[i].value || (g.buttons[i].pressed ? 1 : 0) : 0;
      if (b(14)) ax = -1; if (b(15)) ax = 1;
      const pth = Math.max(b(7), g.axes[3] < -0.3 ? -g.axes[3] : 0), pbr = Math.max(b(6), g.axes[3] > 0.3 ? g.axes[3] : 0);
      if (Math.abs(ax) > 0.02 || pth > 0.05 || pbr > 0.05) this.usingPad = true;
      if (Math.abs(ax) > Math.abs(steer)) steer = -ax; th = Math.max(th, pth); br = Math.max(br, pbr);
      if (b(0)) hand = true; if (b(2) || (b(1) && !this.armed) || b(5)) nitro = true; if (pe[3]) reset = true; if (pe[8] && !b(9)) cam = true; if (pe[4]) camPrev = true; if (pe[12]) lights = true; if (pe[9]) pause = true; if (pe[10] || pe[11]) horn = true;
      const rx = g.axes[2] || 0; if (Math.abs(rx) > 0.2) look = -rx;
    }
    out.steer = clamp(steer, -1, 1); out.throttle = th; out.brake = br; out.hand = hand; out.nitro = nitro; out.reset = reset; out.cam = cam; out.camPrev = camPrev; out.lights = lights; out.look = look; out.pause = pause; out.horn = horn; return out;
  }
}

export class Game {
  constructor(canvas, input, settings) {
    this.canvas = canvas; this.input = input; this.settings = settings; this.state = 'idle'; this.audio = null;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 6000); this.camMode = 0; this.inp = {}; this.aiInp = {};
    addEventListener('resize', () => this.resize()); this.last = 0; this.raf = 0; this.loop = this.loop.bind(this);
    this.buildHud(); this.resize();
    const key = { go: ['W or ↑', 'RT'], brake: ['S or ↓', 'LT'], steer: ['A and D or ← →', 'the left stick'], hand: ['Space', 'A'], view: ['C', 'Select'], rec: ['R', 'Y'] };
    this.coach = new Kit.Coach({ go: key.go, rec: key.rec, lessons: key, top: '14px', units: () => this.settings.units, rumble: (a, b, ms) => this.input.rumble(a, b, ms), recover: () => { if (this.state === 'racing') this.doReset(true); }, restart: () => { if (this.cfg && this.cfg.onRestart) this.cfg.onRestart(); },
      rows: [['Go', 'W', 'RT'], ['Brake / reverse', 'S', 'LT'], ['Steer', 'A D', 'L-stick'], ['Slide', 'Space', 'A'], ['Boost', 'Shift', 'X'], ['Recover', 'R', 'Y'], ['Next view', 'C', 'Select'], ['Pause', 'Esc', 'Menu']] });
  }
  resize() { const Q = QUALITY[tierOf(this.settings)]; const w = innerWidth, h = innerHeight; this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Q.pr) * (this.rs || 1) * (this.settings.scale || 1)); this.renderer.setSize(w, h, false); if (this.composer) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); this.grade.uniforms.res.value.set(1 / (w * this.renderer.getPixelRatio()), 1 / (h * this.renderer.getPixelRatio())); } this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
  buildHud() {
    const h = document.createElement('div'); h.id = 'hud'; h.innerHTML = `
      <div class="h-tl"><div id="hStage"></div><div id="hTime">0:00.00</div><div id="hPen"></div><div id="hGap"></div><div id="hWind" style="display:none;font-size:13px;font-weight:700;letter-spacing:.06em;margin-top:4px;text-shadow:0 1px 3px #000"></div></div>
      <div class="h-tc"><div id="hNote"><canvas id="hNoteC" width="64" height="64"></canvas><span id="hNoteI"></span><span id="hNoteT"></span></div><div id="hNext"></div></div>
      <div class="h-tr"><canvas id="hMap" width="150" height="230"></canvas><div id="hPos"></div></div>
      <div class="h-bl"><div id="hSurf"></div><div class="bar"><i id="hDmg"></i><b>DAMAGE</b></div><div class="bar" id="hBoostW"><i id="hBoost"></i><b>BOOST</b></div><div class="bar" id="hTempW"><i id="hTemp"></i><b>TEMP</b></div><div class="bar"><i id="hGrip"></i><b>GRIP</b></div><div class="bar"><i id="hTyre"></i><b>TYRES</b></div><div class="bar"><i id="hBrk"></i><b>BRAKES</b></div></div>
      <div class="h-br"><div id="hParts"><span>ENG</span><span>STR</span><span>SUS</span><span>TYR</span></div><canvas id="hArc" width="220" height="130"></canvas><div id="hGear">1</div><div id="hSpd">0</div><div id="hUnit">MPH</div><div class="bar rpm"><i id="hRpm"></i></div></div>
      <div class="h-bc"><canvas id="hProf" width="520" height="30"></canvas><div id="hProg"><i id="hProgF"></i><span id="hProgM"></span></div></div>
      <div id="hLights"><i></i><i></i><i></i></div><div id="hBig"></div><div id="hMsg"></div><div id="hCam"></div>
      <div id="touch"><div class="tL"><button data-t="left">◀</button><button data-t="right">▶</button></div>
      <div class="tR"><button data-t="boost" class="sm">BOOST</button><button data-t="hand" class="sm">SLIDE</button><button data-t="brake">BRAKE</button><button data-t="gas">GAS</button></div>
      <div class="tT"><button data-t="pause" class="sm">II</button><button data-t="cam" class="sm">CAM</button><button data-t="reset" class="sm">RESET</button></div></div>`;
    document.body.appendChild(h); this.hud = h; h.style.display = 'none';
    const fx = document.createElement('div'); fx.id = 'fx'; fx.innerHTML = '<canvas id="fxDrops" width="480" height="270"></canvas><div id="fxSpeed"></div><div id="fxHurt"></div><div id="fxFlash"></div><div id="fxBarT"></div><div id="fxBarB"></div><div id="fxTitle"></div>'; fx.style.display = 'none'; document.body.insertBefore(fx, h); this.fxEl = fx;
    const ph = document.createElement('div'); ph.id = 'phHint'; ph.textContent = 'PHOTO MODE · arrows / left stick: orbit · Q E / triggers: zoom · Enter / A: save PNG · Esc / B: back'; ph.style.display = 'none'; document.body.appendChild(ph); this.phEl = ph;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0; $('touch').style.display = isTouch ? 'block' : 'none';
    h.querySelectorAll('#touch button').forEach(b => { const k = b.dataset.t; const on = (e) => { e.preventDefault(); this.input.touch[k] = true; }, off = (e) => { e.preventDefault(); if (!['reset', 'cam', 'pause'].includes(k)) this.input.touch[k] = false; };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); });
  }
  big(text, ms = 1200, cls = '') { const e = $('hBig'); e.textContent = text; e.className = 'show ' + cls; clearTimeout(this._bt); if (ms) this._bt = setTimeout(() => e.className = '', ms); }
  msg(text, ms = 2200) { const e = $('hMsg'); e.innerHTML = text; e.className = 'show'; clearTimeout(this._mt); this._mt = setTimeout(() => e.className = '', ms); }

  // cfg: {stage, veh, setup, crew, mode:'tt'|'h2h', rivals:[{crew,veh,setup,pace}], ghost, onFinish, onPause, demo}
  load(cfg) {
    this.unload(); this.cfg = cfg; this.camera.clearViewOffset(); this.camera.rotation.order = 'XYZ'; const stage = cfg.stage, world = WORLDS[stage.world]; const Q = this.wantQ(); this.Q = Q; this.rs = this.rs || 1; this.rsHold = 0; this.ftA = 16; this.rsT = -3; this.slowAcc = 0; this.runT = 0;
    this.usePost = !!Q.post;
    if (Q.post) this.ensurePost();
    this.resize(); this.renderer.shadowMap.enabled = !!Q.shadows;
    Q.crewC = cfg.crew ? cfg.crew.c1 : 0; const tr = this.tr = buildTrack(stage, world); const S = this.S = buildScene(tr, Q, this.renderer); this.renderer.toneMappingExposure = S.tod.exp * this.settings.brightness; if (this.usePost) { this.rp.scene = S.scene; this.grade.uniforms.con.value = S.night ? 1.0 : 1.08; this.grade.uniforms.vig.value = S.night ? 0.35 : 0.55; }
    this.P = effParams(cfg.veh, cfg.setup, cfg.crew, { tc: this.settings.tc, abs: this.settings.abs, stab: this.settings.stab, practice: cfg.practice }); const h2h = cfg.mode === 'h2h';
    const rows = h2h ? Math.ceil((cfg.rivals.length + 1) / 2) : 0;
    this.st = mkState(tr, this.P, tr.startI, h2h ? ((cfg.rivals.length % 2) ? 1 : -1) * tr.hw * 0.42 : 0);
    const lights = S.night || S.tod.el < 12 || !!(S.W.dim && S.W.dim < 0.7) || tr.dynamic;
    this.car = buildVehicle(cfg.veh, cfg.setup, cfg.crew, { lights }); S.scene.add(this.car.root); this.car.root.rotation.order = 'YXZ';
    { const bar = (cfg.setup.cos || []).includes('lightbar'), m = this.car.mount, root = this.car.root, lp = this.car.lampPos[0] || [0, m.frontY + 0.1, m.frontZ];
      const sp = new THREE.SpotLight(0xfff0d0, 0, 140, 0.72, 0.8, 1.15); sp.position.set(0, lp[1] + 0.1, m.frontZ + 0.2); sp.target.position.set(0, 0.2, 16); root.add(sp, sp.target); this.spot = sp; this.spotI = (S.night ? 520 : 160) * (world.ground.snowAll ? 0.45 : 1);
      if (Q.post && S.night) { sp.castShadow = true; sp.shadow.mapSize.setScalar(1024); sp.shadow.camera.near = 0.4; sp.shadow.camera.far = 70; sp.shadow.bias = -0.002; }
      this.flood = null; if (bar) { const fl = new THREE.SpotLight(0xffffff, 0, 70, 1.05, 0.9, 1.2); fl.position.set(0, m.roofY + 0.15, m.roofZ + 0.1); fl.target.position.set(0, 0, 12); root.add(fl, fl.target); this.flood = fl; }
      this.frontL = new THREE.PointLight(0xfff0d0, 0, 9, 1.6); this.frontL.position.set(0, 0.8, m.frontZ + 1.3); this.rearL = new THREE.PointLight(0xff2010, 0, 7, 1.6); this.rearL.position.set(0, 0.7, m.rearZ - 0.7); root.add(this.frontL, this.rearL);
      const cg = new THREE.ConeGeometry(5.5, 24, 18, 1, true); cg.translate(0, -12, 0); cg.rotateX(-Math.PI / 2); this.beam = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.beam.position.set(0, lp[1], m.frontZ + 0.2); this.beam.rotation.x = 0.04; root.add(this.beam);
      this.lightMode = lights ? 1 : 0; this.autoLit = lights; this.hazT = 0; this.rearPulse = 0; this.fw = 0; this.expo = S.tod.exp; }
    this.dustC = new THREE.Color(tr.wet === 1 ? 0x5a4a3a : SURF[tr.surfNames[0]].dust[0]); this.wxK = tr.dynamic ? 0 : 1; this.wetAcc = undefined; this.gustT = undefined; this.gustA = 0; this.gustNow = 0; this.thQ = 0; this.ltDbl = 0; this.devT = undefined; this.dev = null; this.stageLbl = null; this.wxPhase = (stage.seed % 7) / 10; this.windDir = (stage.seed % 13); this.ltT = 3; this.crowdK = 0; this.frame = 0; this.goT = -1; this.preThr = 0; this.camT = 0; this.launched = false; this.hurt = 0; this.slowT = 0; this.drops = []; this.flashS = 0; this.bh = 0; this.lastPos = 0; this.snowT = 0; this.wfx = 0;
    this.fxEl.style.display = cfg.demo ? 'none' : 'block'; $('fxTitle').innerHTML = '<small>' + world.country + ' · ' + world.name + '</small>' + stage.name; $('hNote').style.visibility = 'hidden'; this.hud.classList.remove('in'); void this.hud.offsetWidth; this.hud.classList.add('in');
    if (this.usePost) { const wt = { sco: [0.97, 1, 1.02], fin: [0.98, 1.01, 1], ken: [1.05, 1, 0.94], fra: [1, 1, 1.02], swe: [0.96, 1, 1.05], aus: [1.06, 0.99, 0.92], jpn: [1.02, 0.99, 1.01], mex: [1.05, 1, 0.93], nzl: [0.98, 1.02, 0.99] }[world.id] || [1, 1, 1]; this.grade.uniforms.wt.value.set(wt[0], wt[1], wt[2]); this.grade.uniforms.grain.value = S.night ? 0.09 : 0.05; }
    this.prof = speedProfile(tr, this.P, 0.97);
    // weapons: what the vehicle came with, or a small mount on the roof or bonnet
    this.guns = null; this.input.armed = false; { const car = this.car, m = car.mount, own = cfg.veh.weapon && cfg.veh.weapon !== 'none' ? cfg.veh.weapon : null, pick = cfg.weapon === 'none' || cfg.demo || cfg.fly ? null : !cfg.weapon || cfg.weapon === 'fitted' ? own : cfg.weapon;
      if (pick) { let g = own && car.turret && car.muzzles.length ? car : null; if (!g) { const k = Kit.gunMount(THREE, pick, null), low = car.spec ? !m.roofed : !m.roofed; k.group.position.set(0, low ? (car.hoodY || m.frontY + 0.3) : m.roofY - 0.04, low ? m.frontZ - 0.5 : m.roofZ * 0.4); (car.lean || car.root).add(k.group); g = { turret: k.turret, gun: k.gun, muzzles: k.muzzles }; }
        const keep = { house: 1, landmark: 1, arch: 1 }; this.input.armed = true; this.guns = new Kit.Weapons(THREE, S.scene, { type: pick, turret: g.turret, gun: g.gun, muzzles: g.muzzles, len: tr.len, hw: tr.hw, ground: tr.gridH, near: (x, z, cb) => tr.nearProps(x, z, (p) => { if (p.t !== 'fan' && p.r > 0) { p.keep = keep[p.t]; cb(p); } }), road: (mm, lat) => { const i = clamp(Math.round((mm + tr.startI * DS) / DS), 2, tr.n - 3), x = tr.px[i] - tr.tz[i] * lat, z = tr.pz[i] + tr.tx[i] * lat; return [x, tr.gridH(x, z), z]; },
          boom: (x, y, z, a) => { const k = Math.round(6 + a * 7); for (let i = 0; i < k; i++) { S.emit(x, y + 0.2, z, (Math.random() - 0.5) * 5 * a, 1 + Math.random() * 3 * a, (Math.random() - 0.5) * 5 * a, i % 3 ? 0x6a5a48 : 0x3a3a3a, 0.3 + a * 0.3, 1.1, 0.5, 2); if (a > 0.8) S.emitGlow(x, y + 0.3, z, i % 2 ? 0xffb040 : 0xff6a20, 0.2 + a * 0.2, 0.35, (Math.random() - 0.5) * 7 * a, Math.random() * 5 * a, (Math.random() - 0.5) * 7 * a); } if (a > 2) this.shake = Math.max(this.shake, 0.18 * clamp(30 / Math.hypot(x - this.st.x, z - this.st.z), 0, 1)); },
          smash: (p) => { S.knock(p); p.r = -99; p.hit = true; for (let i = 0; i < 8; i++) S.emit(p.x, p.y + 0.6, p.z, (Math.random() - 0.5) * 7, 1 + Math.random() * 5, (Math.random() - 0.5) * 7, 0x7a6248, 0.25, 1, 0.9, 0.3); }, flash: (x, y, z, a) => { for (let i = 0; i < 4; i++) S.emitGlow(x, y, z, 0xffc060, 0.2 + a * 0.5, 0.09, (Math.random() - 0.5) * 4, Math.random() * 2, (Math.random() - 0.5) * 4); }, trail: (x, y, z) => S.emit(x, y, z, 0, 0.3, 0, 0xcfcfcf, 0.25, 0.8, 0.35, 1.2),
          sound: (f, d, v) => { if (this.audio) { this.audio.burst(d, f * 6, v * 0.8); this.audio.tone(f, d * 0.8, 'triangle', v * 0.3, Math.max(30, f * 0.4)); } }, rumble: (a2, b2, ms) => this.input.rumble(a2, b2, ms), scored: (n, all) => this.msg(n === all ? '<b class="g">EVERY TARGET DOWN</b>' : 'TARGET ' + n + ' OF ' + all, 1100) }); } }
    // rivals
    this.rivals = []; const R = rng(stage.seed * 7 + (cfg.runSeed || 1));
    (cfg.rivals || []).forEach((rv, i) => {
      const P = effParams(rv.veh, rv.setup, rv.crew); const WQ = WX[tr.wxT] || {}, pace = rv.pace * (0.985 + R() * 0.03) * (WQ.fogAbs ? 0.965 : 1) * (WQ.hail || WQ.sleet ? 0.98 : 1); const prof = speedProfile(tr, P, pace);
      const r = { cfg: rv, P, prof, pace, time: prof.time * 1.06 + (R() < 0.12 ? 2 + R() * 6 : 0), finished: false, fin: 0 };
      if (h2h) { const row = Math.floor(i / 2) + 1, lat = (i % 2 ? -1 : 1) * tr.hw * 0.42; r.st = mkState(tr, P, tr.startI + row * 3, lat); r.lat = lat * 0.6; r.car = buildVehicle(rv.veh, rv.setup, rv.crew, { lights, lite: true }); r.car.root.rotation.order = 'YXZ'; S.scene.add(r.car.root); this.place(r.car, r.st, P, 0); }
      this.rivals.push(r);
    });
    // ghost
    for (const r of this.rivals) if (r.car) { const c = document.createElement('canvas'); c.width = 256; c.height = 40; const g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, 256, 40); g.fillStyle = '#' + new THREE.Color(r.cfg.crew.c1).getHexString(); g.fillRect(0, 0, 10, 40); g.fillStyle = '#fff'; g.font = 'bold 24px Arial'; g.textBaseline = 'middle'; g.fillText(r.cfg.crew.team, 18, 21); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthWrite: false, fog: false, toneMapped: false })); sp.scale.set(2.2, 0.34, 1); sp.position.y = 2.7; r.car.root.add(sp); }
    this.ghostRec = []; this.ghost = null;
    if (cfg.ghost && cfg.ghost.length > 8 && !h2h) { this.ghost = { d: cfg.ghost, car: buildVehicle(cfg.veh, cfg.setup, null, { ghost: true }) }; this.ghost.car.root.rotation.order = 'YXZ'; S.scene.add(this.ghost.car.root); this.ghost.car.root.visible = false; }
    this.time = 0; this.pen = 0; this.resets = 0; this.noteI = 0; this.splitI = 0; this.splitT = []; this.topSpeed = 0; this.airBest = 0; this.wrongT = 0; this.cd = this.manual ? 3.6 : 6.0; this.finT = 0; this.driftScore = 0;
    this.camPos = new THREE.Vector3(); this.camYaw = this.st.yaw; this.camInit = false; this.shake = 0;
    $('hStage').textContent = world.country.toUpperCase() + '  ·  ' + stage.name + '  ·  ' + (tr.dynamic ? '🌦 CHANGEABLE' : (S.W.light ? '⛈ ' : S.W.p === 'rain' ? '🌧 ' : S.W.p === 'snow' ? '❄ ' : S.W.p === 'dust' ? '🌪 ' : S.W.fogAbs ? '🌫 ' : S.W.dim ? '☁ ' : S.night ? '🌙 ' : '☀ ') + S.W.name.toUpperCase()); $('hPen').textContent = ''; $('hGap').textContent = ''; $('hNoteT').textContent = ''; $('hNoteI').textContent = ''; $('hNext').textContent = '';
    $('hBoostW').style.display = $('hTempW').style.display = this.P.nitroCap > 0 ? '' : 'none'; $('hGear').style.display = this.P.gears > 1 ? '' : 'none'; $('hPos').textContent = ''; $('hUnit').textContent = this.settings.units === 'kmh' ? 'KM/H' : 'MPH';
    this.drawMapBase();
    { const stops = [], fI = tr.finishI; let a = 0; for (let i = 1; i <= fI; i++) if (i === fI || tr.ss[i] !== tr.ss[a]) { const c = '#' + new THREE.Color(SURF[tr.surfNames[tr.ss[a]]].dust[0]).multiplyScalar(0.55).getHexString(); stops.push(`${c} ${(a / fI * 100).toFixed(1)}%`, `${c} ${(i / fI * 100).toFixed(1)}%`); a = i; } $('hProg').style.background = `linear-gradient(90deg, ${stops.join(',')})`;
      const c = document.createElement('canvas'); c.width = 520; c.height = 30; const g = c.getContext('2d'); let lo = 1e9, hi = -1e9; for (let i = 0; i <= fI; i++) { lo = Math.min(lo, tr.h[i]); hi = Math.max(hi, tr.h[i]); } g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(0, 30); for (let x = 0; x <= 520; x += 2) g.lineTo(x, 27 - (tr.h[Math.floor(x / 520 * fI)] - lo) / Math.max(4, hi - lo) * 24); g.lineTo(520, 30); g.fill(); this.profBase = c; this.profLo = lo; this.profHi = hi; } this.hud.style.display = cfg.demo ? 'none' : 'block'; this.place(this.car, this.st, this.P, 0);
    this.chunks = S.scene.children.filter(o => o.isInstancedMesh && o.visible); for (const o of this.chunks) { if (!o.boundingSphere) o.computeBoundingSphere(); o.boundingSphere.center.applyMatrix4(o.matrixWorld); } this.lastReal = 0; this.slowN = 0;
    try { this.renderer.compile(S.scene, this.camera); } catch (e) { }
    this.state = 'countdown'; this.input.captureKeys = true; this.lastCd = 4; if (cfg.fly) { this.state = 'fly'; this.flyT = 0; this.hud.style.display = this.fxEl.style.display = 'none'; this.car.root.visible = false; this.input.edge = {}; this.input.pollPad(); } else if (!cfg.demo) { this.coach.begin({ notes: tr.notes, rows: this.guns ? [['Fire', 'F', 'B']] : [], tutorial: cfg.tutorial, noRestart: cfg.noRestart }); this.solid = (x, z, cb) => tr.nearProps(x, z, (p) => { if (!p.soft && this.st.y < p.y + (p.tall || 1.6)) cb(p); }); }
    if (cfg.demo) { this.state = 'racing'; this.cd = 0; }
    if (this.audio && !cfg.demo && !cfg.fly) this.audio.startRace(cfg.veh, stage);
    this.par = speedProfile(tr, effParams(VEHICLES[0]), 1).time * 1.06;
    if (this.audio && !cfg.demo) this.audio.ambient(S.night, S.W);
    this.last = performance.now(); if (!this.manual) { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(this.loop); }
  }
  unload() { cancelAnimationFrame(this.raf); this.coach.stop(); Kit.fly(null); if (this.guns) { this.guns.stop(); this.guns = null; } if (this.S && this.autoTierStep() && this.onTier) this.onTier(); if (this.S) { this.S.dispose(); this.S = null; } this.state = 'idle'; if (this.hud) this.hud.style.display = 'none'; if (this.fxEl) this.fxEl.style.display = 'none'; this.input.captureKeys = false; if (this.audio) this.audio.stopRace(); try { speechSynthesis.cancel(); } catch (e) { /* none */ } }
  drawMapBase() {
    const tr = this.tr, c = document.createElement('canvas'); c.width = 150; c.height = 230; const g = c.getContext('2d');
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i <= tr.finishI; i++) { x0 = Math.min(x0, tr.px[i]); x1 = Math.max(x1, tr.px[i]); z0 = Math.min(z0, tr.pz[i]); z1 = Math.max(z1, tr.pz[i]); }
    const sc = Math.min(130 / Math.max(1, x1 - x0), 210 / Math.max(1, z1 - z0)), flip = tr.pz[tr.finishI] < tr.pz[0] ? -1 : 1; this.mapF = (x, z) => [75 + ((x0 + x1) / 2 - x) * sc * flip, flip > 0 ? 220 - (z - z0) * sc : 10 + (z - z0) * sc];
    g.lineJoin = 'round'; for (const [w, col] of [[6, 'rgba(0,0,0,0.55)'], [2.5, '#fff']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= tr.finishI; i += 2) { const [x, y] = this.mapF(tr.px[i], tr.pz[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const [fx, fy] = this.mapF(tr.px[tr.finishI], tr.pz[tr.finishI]); g.fillStyle = '#ff3b30'; g.fillRect(fx - 5, fy - 3, 10, 5);
    const tick = (i, col, r) => { const [x, y] = this.mapF(tr.px[i], tr.pz[i]); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); };
    for (const f of tr.feats) if (f.kind === 'bridge' || f.kind === 'rail' || f.kind === 'grid' || f.kind === 'narrow') tick(Math.floor(f.s / DS), f.kind === 'bridge' ? '#a87a4a' : f.kind === 'narrow' ? '#ff7a1a' : '#c8ccd0', 3);
    for (const q of tr.hazards) tick(Math.floor(q.s / DS), q.surf === 'ice' ? '#7fd0ff' : q.surf === 'puddle' ? '#4a90ff' : '#c98a3a', 3); for (const q of tr.fords) tick(Math.floor(q / DS), '#4a90ff', 4); for (const q of tr.jumps) tick(Math.floor(q / DS), '#ffd400', 2.5); for (const i of tr.splits) tick(i, '#fff', 3.5); this.mapBase = c;
  }
  photo() { if (this.state !== 'paused') return; this.coach.show(false); this.state = 'photo'; this.hud.style.display = 'none'; this.fxEl.style.display = 'none'; this.phEl.style.display = 'block'; this.ph = { a: this.st.yaw + 2.5, r: 7, h: 2.2 }; this.input.edge = {}; this.last = performance.now(); }
  // screen-space effects and ambient world particles
  screenFx(dt) {
    const st = this.st, S = this.S, W = S.W, sp = Math.abs(st.vf), tr = this.tr, rnd = Math.random, intro = this.state === 'countdown' && this.cd > 3.7;
    $('fxBarT').style.height = $('fxBarB').style.height = intro ? '11vh' : '0'; $('fxTitle').style.opacity = intro ? 1 : 0;
    this.hurt *= Math.exp(-3 * dt); $('fxHurt').style.opacity = Math.min(0.8, this.hurt); this.flashS *= Math.exp(-7 * dt); $('fxFlash').style.opacity = this.flashS;
    $('fxSpeed').style.opacity = st.boosting ? 0.5 : clamp((sp / this.P.vtop - 0.92) * 3, 0, 0.22);
    const g = $('fxDrops').getContext('2d'), D = this.drops, rain = W.p === 'rain' ? (W.pi || 0) * this.wxK : 0; g.clearRect(0, 0, 480, 270);
    if (rain > 0.1 && rnd() < dt * rain * 14 && D.length < 60) D.push({ x: rnd() * 480, y: rnd() * 270, r: 2 + rnd() * 5, l: 2 + rnd() * 3, t: 0 });
    if (!st.air && sp > 6 && (st.surf === 'mud' || st.inWater || (!st.onRoad && tr.wet === 1 && this.wxK > 0.4)) && rnd() < dt * 10 && D.length < 70) D.push({ x: rnd() * 480, y: 120 + rnd() * 150, r: 3 + rnd() * 9, l: 3 + rnd() * 3, t: 1 });
    for (let i = D.length - 1; i >= 0; i--) { const d = D[i]; d.l -= dt; if (d.l <= 0) { D.splice(i, 1); continue; } const a = Math.min(1, d.l); if (d.t) { g.fillStyle = `rgba(70,52,36,${0.75 * a})`; g.beginPath(); g.ellipse(d.x, d.y, d.r, d.r * 0.8, 0, 0, 6.3); g.fill(); } else { d.y += dt * (6 + d.r * 5); g.fillStyle = `rgba(210,225,240,${0.2 * a})`; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.3); g.fill(); g.fillStyle = `rgba(255,255,255,${0.5 * a})`; g.beginPath(); g.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.25, 0, 6.3); g.fill(); } }
    if (this.usePost) { const u = this.grade.uniforms; u.t.value = this.time; u.ca.value = (st.boosting ? 0.006 : 0) + this.shake * 0.02; u.blur.value = clamp((sp / this.P.vtop - 0.8) * 2, 0, 0.45) + (st.boosting ? 0.3 : 0); u.hurt.value = this.hurt; }
    // ambient world particles
    const sy = Math.sin(st.yaw), cy = Math.cos(st.yaw), wid = tr.world.id;
    if (rain > 0.2) for (let i = 0; i < 3; i++) { const x = st.x + (rnd() - 0.5) * 26 + sy * 8, z = st.z + (rnd() - 0.5) * 26 + cy * 8; S.emit(x, tr.gridH(x, z) + 0.12, z, 0, 0.6, 0, 0xe8f0f8, 0.09, 0.18, 0.7, 0.6); }
    if (S.night && !W.dim && rnd() < dt * 0.14) { const a = rnd() * 6.28; S.emitGlow(st.x + Math.cos(a) * 500, st.y + 380 + rnd() * 200, st.z + Math.sin(a) * 500, 0xffffff, 9, 0.7, (rnd() - 0.5) * 500, -110, (rnd() - 0.5) * 500); }
    if ((tr.world.off === 'scrub' || tr.world.off === 'dune') && !W.p && !S.night) { this.wfx += dt; const i = clamp(st.hint + 30 + Math.floor((Math.sin(this.wfx * 0.05) + 1) * 20), 0, tr.n - 1), cx = tr.px[i] - tr.tz[i] * 22, cz = tr.pz[i] + tr.tx[i] * 22, cyy = tr.gridH(cx, cz); for (let q = 0; q < 2; q++) { const h = rnd() * 9, a = this.wfx * 5 + h * 0.8 + q * 3.1, r = 0.6 + h * 0.28; S.emit(cx + Math.cos(a) * r, cyy + h, cz + Math.sin(a) * r, -Math.sin(a) * 4, 1.2, Math.cos(a) * 4, this.dustC.getHex(), 0.7, 0.9, 0.22, 1.5); } }
    if (tr.world.ground.snowAll && rnd() < dt * 22) { const x = st.x + (rnd() - 0.5) * 40 + sy * 14, z = st.z + (rnd() - 0.5) * 40 + cy * 14; S.emit(x, tr.gridH(x, z) + 0.2, z, 7, 0.15, 2.5, 0xffffff, 0.5, 1.5, 0.2, 1.2); }
    if (rnd() < dt * 9) { const L = S.smokes.concat(S.fires), f = L[Math.floor(rnd() * L.length)]; if (f && Math.abs(f[0] - st.x) + Math.abs(f[2] - st.z) < 190) S.emit(f[0], f[1] + 0.4, f[2], 0.5 + rnd() * 0.4, 1.1 + rnd() * 0.5, 0.2, 0x9a9a9a, 0.6, 4.5, 0.3, 1.1); }
  }
  toggleLights() { this.lightMode = (this.lightMode + 1) % 3; this.msg(['HEADLIGHTS OFF', 'LOW BEAM', 'HIGH BEAM'][this.lightMode], 900); }
  // all vehicle and adaptive lighting, once per frame
  lighting(dt) {
    const S = this.S, st = this.st, car = this.car, dark = S.dark, t = this.time, cfg = this.cfg;
    if (this.settings.autoLights !== false) { if (dark > 0.4 && !this.autoLit) { this.autoLit = true; if (!this.lightMode) this.lightMode = 1; } else if (dark < 0.2) this.autoLit = false; }
    const mode = this.lightMode, hi = mode === 2, flick = st.dp[0] > 0.6 && Math.sin(t * 31) * Math.sin(t * 7.7) > 0.2 ? 0.35 : 1, lvl = (mode ? 1 : 0) * flick;
    const sp = this.spot; sp.intensity = lvl * this.spotI * (hi ? 1.9 : 1); sp.distance = hi ? 230 : 140; sp.angle = hi ? 0.6 : 0.74; sp.target.position.set(0, (hi ? 0.7 : 0.2) + st.heave * 5, hi ? 32 : 16);
    if (this.flood) this.flood.intensity = lvl * this.spotI * 0.55; this.frontL.intensity = lvl * (2 + 6 * dark);
    car.lamp.emissiveIntensity = mode ? (hi ? 7 : 4) * flick : 0.4; for (const g of car.glowF) { g.material.opacity = lvl * (0.5 + 0.5 * dark); g.scale.setScalar(hi ? 1.5 : 0.9); }
    const haze = clamp((S.W.fogAbs || S.W.p ? this.wxK : 0) * 0.9 + (S.night ? 0.35 : 0), 0, 1); this.beam.material.opacity = lvl * haze * (hi ? 0.04 : 0.028); this.beam.scale.set(hi ? 0.8 : 1, hi ? 0.8 : 1, hi ? 1.5 : 1);
    if (this.hazT > 0) this.hazT -= dt; if (this.rearPulse > 0) this.rearPulse -= dt * 4; const haz = this.hazT > 0 && Math.sin(t * 12) > 0;
    const rl = this.rearL; let ri = mode ? 0.6 : 0, rc = 0xff2010, gl = mode ? 0.35 : 0;
    if (st.brakeOn) { ri = 5; gl = 1; } else if (st.reversing) { ri = 4; rc = 0xffffff; gl = 0.6; } if (haz) { ri = 4; rc = 0xff9000; gl = 1; }
    if (st.boosting) { ri = 7 + Math.sin(t * 40) * 2; rc = 0xff8a30; } if (this.rearPulse > 0) { ri += 14 * this.rearPulse; rc = 0xffb060; }
    rl.intensity = ri; rl.color.setHex(rc); for (const g of car.glowR) { g.material.opacity = gl; g.material.color.setHex(haz ? 0xff9000 : 0xff2010); g.scale.setScalar(st.brakeOn || haz ? 0.75 : 0.45); }
    car.tail.emissiveIntensity = st.brakeOn || haz ? 6 : st.reversing ? 3 : mode ? 1.5 : 0.4;
    if (car.amber) car.amber.emissiveIntensity = Math.sin(t * 9) > 0.3 ? 6 : 0.3;
    for (const r of this.rivals) if (r.car) { const o = dark > 0.25 ? 0.9 : 0; for (const g of r.car.glowF) g.material.opacity = o; for (const g of r.car.glowR) { g.material.opacity = o * (r.st.brakeOn ? 1 : 0.4); g.scale.setScalar(r.st.brakeOn ? 0.75 : 0.45); } r.car.lamp.emissiveIntensity = o ? 4 : 0.4; r.car.tail.emissiveIntensity = r.st.brakeOn ? 6 : 0.5; if (r.car.amber) r.car.amber.emissiveIntensity = Math.sin(t * 9 + r.st.x) > 0.3 ? 6 : 0.3; }
    // grounded contact shadow
    for (const c of [{ car, st }, ...this.rivals.filter(r => r.car)]) { const sh = c.car.shadow, h = Math.max(0, c.st.y - (c.st.hg ?? c.st.y)); if (sh) { sh.position.y = 0.07 - h; sh.material.opacity = clamp(0.85 - h * 0.25, 0.15, 0.85); } }
    // exposure, bloom and grade follow time of day and weather
    const W = S.W, wd = (1 - (W.dim || 1)) * this.wxK, prog = S.setProgress(clamp(st.s / this.tr.len, 0, 1)), tod = cfg.stage.tod;
    this.expo += (S.tod.exp * (1 + 0.4 * wd) * (0.75 + 0.25 * prog) - this.expo) * Math.min(1, dt * 0.8); this.renderer.toneMappingExposure = this.expo * this.settings.brightness;
    if (this.usePost) { const warm = S.tod.el < 16 && !S.night, g = this.grade.uniforms; this.bloom.threshold = S.night ? 0.6 : warm ? 1.7 : 2.6 - wd; this.bloom.strength = S.night ? 0.55 : warm ? 0.4 : 0.28; g.sat.value = 1.12 - 0.2 * wd;
      g.tint.value.set(S.night ? 0.94 : warm ? 1.07 : 1.02 - 0.05 * wd, 1, S.night ? 1.09 : warm ? 0.91 : 0.97 + 0.07 * wd); }
    const md = CAMS[this.camMode]; S.setShadowRange(md === 'Top-down' || md === 'Helicopter' || md === 'Trackside TV' ? 135 : 75);
    S.lightTick(this.camera, st.x, st.y, st.z, Math.sin(st.yaw), Math.cos(st.yaw), lvl * (hi ? 1.5 : 1) * clamp(0.25 + dark, 0, 1));
    // campfire embers and night fireworks
    if (dark > 0.3 && S.fires.length && Math.random() < dt * 14) { const f = S.fires[Math.floor(Math.random() * S.fires.length)]; if (Math.abs(f[0] - st.x) + Math.abs(f[2] - st.z) < 90) S.emitGlow(f[0] + (Math.random() - 0.5) * 0.4, f[1] + 0.3, f[2] + (Math.random() - 0.5) * 0.4, 0xff9a40, 0.12, 1.2, (Math.random() - 0.5) * 0.6, 1.2 + Math.random(), (Math.random() - 0.5) * 0.6); }
    if (this.fw > 0 && this.state === 'finished') { this.fwT = (this.fwT || 0) - dt; if (this.fwT < 0) { this.fwT = 0.45; this.fw--; const C = [0xff4040, 0xffd040, 0x60ff80, 0x60b0ff, 0xff70d0][this.fw % 5], x = st.x + (Math.random() - 0.5) * 50, y = st.y + 16 + Math.random() * 14, z = st.z + (Math.random() - 0.5) * 50;
      for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, b = Math.acos(Math.random() * 2 - 1), v = 7 + Math.random() * 4; S.emitGlow(x, y, z, C, 0.5, 1.3, Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v); } S.flash(); if (this.audio) this.audio.thump(0.5); } }
  }
  place(car, st, P, dt) {
    const r = car.root; r.position.set(st.x, st.y, st.z); r.rotation.set(st.pitch, st.yaw, st.roll);
    const b = car.body; const k = Math.min(1, dt * 8 || 1);
    b.rotation.z += (clamp(st.latG * 0.012, -0.14, 0.14) + st.tip * 0.17 - b.rotation.z) * k; b.rotation.x += (clamp(-st.accelG * 0.008, -0.07, 0.09) - b.rotation.x) * k; b.position.y = (car.lift || 0) - st.squash;
    const maxSteer = P.steer / (1 + Math.pow(Math.abs(st.vf) / P.steerV, 2)) + 0.12;
    if (car.spec) { const s = car.spec, ang = st.steer * Math.min(0.6, maxSteer), tl = -clamp(Math.atan(st.latG / 9.81) * car.leanK, -0.85, 0.85); car.lean.rotation.z += (tl - car.lean.rotation.z) * k; if (car.leanK) b.rotation.z = 0; if (car.balance) car.lean.rotation.x += (clamp(st.accelG * 0.035, -0.28, 0.28) - car.lean.rotation.x) * k; if (car.hover) { b.position.y = 0.03 + Math.sin(performance.now() * 0.004 + st.x) * 0.018 - st.squash * 0.6; }
      car.wheels.forEach((w) => { w.spin.rotation.x = st.spin * P.wr / w.r; const sl = (w.front ? 0 : 2); if (!w.single && !car.heavy) w.pivot.position.y = w.y + (s.WB ? st.wh[sl + (w.sx > 0 ? 1 : 0)] : 0) + (st.air ? -0.05 : 0); if (w.front && !w.forked && !w.single) w.pivot.rotation.y = ang; }); if (car.fork) car.fork.rotation.y = ang * 1.1; if (car.crank && st.thr > 0.1) car.crank.rotation.x += Math.min(Math.abs(st.vf) / 3.2, 11) * (dt || 0); }
    if (car.trackTex) car.trackTex.offset.y = (car.trackTex.offset.y + st.vf * (dt || 0) * 5) % 1; if (car.radar) car.radar.rotation.y += (dt || 0) * 1.6;
    if (!car.spec) car.wheels.forEach((w, i) => { w.spin.rotation.x = st.spin; w.pivot.position.y = w.y + st.wh[(i < 2 ? 0 : 2) + (i % 2 === 0 ? 1 : 0)] + (st.air ? -0.05 : 0); if (w.front) w.pivot.rotation.y = st.steer * Math.min(0.6, maxSteer); });
    for (const m of car.sw) m.rotation.z = -st.steer * 1.7;
    for (const f of car.figs) { f.rotation.z += (clamp(st.latG * 0.014, -0.22, 0.22) - f.rotation.z) * k; f.rotation.x = clamp(st.accelG * 0.006, -0.08, 0.1); }
    if (car.paint.userData.base && Math.abs((car.dirtShown || 0) - st.dirt) > 0.02) { car.dirtShown = st.dirt; const d = st.dirt * 0.6; car.paint.color.copy(car.paint.userData.base).lerp(this.dustC, d); car.accent.color.copy(car.accent.userData.base).lerp(this.dustC, d * 0.8); car.paint.roughness = Math.min(1, car.paint.roughness + 0.004); }
    const sp = Math.abs(st.vf), tm = performance.now() * 0.001;
    { const d = car.dyn, me = car === this.car; if (d && d.cl) {
      // wheels: motion-blur disc, dirt on tyres and frame, axle follow, spring compression, flat-tyre wobble
      if (car.blurM) car.blurM.opacity = clamp((sp - 9) / 14, 0, 0.55);
      if (car.tyreM && Math.abs((car.tyreDirt || 0) - st.dirt) > 0.03) { car.tyreDirt = st.dirt; car.tyreM.color.copy(car.tyreM.userData.base).lerp(this.dustC, st.dirt * 0.5); d.frameM.color.copy(d.frameM.userData.base).lerp(this.dustC, st.dirt * 0.45); if (d.film) d.film.opacity = st.dirt * 0.16; }
      { const W2 = this.S.W, wk2 = this.wxK || 0; car.tyreM.roughness = W2 && W2.wet === 1 ? 0.95 - 0.45 * wk2 : 0.95; if (W2 && W2.wet === 2 && wk2 > 0.2 && sp > 2) car.tyreM.color.lerp(_white, 0.0015); }
      car.bdust = Math.min(0.55, (car.bdust || 0) + (st.brakeOn && sp > 3 ? dt * 0.006 : 0)); if (car.rimM.userData.base) car.rimM.color.copy(car.rimM.userData.base).lerp(_dustBrk, car.bdust);
      { const ws2 = 1 - st.wear * 0.035; for (const t of d.treads) t.scale.set(1, ws2, ws2); }
      car.wheels.forEach((w, i) => { const tv = st.wh[(i < 2 ? 0 : 2) + (i % 2 === 0 ? 1 : 0)]; w.pivot.scale.y = (i === 2 && st.dp[3] >= 0.35 ? 0.86 : 1) - clamp(tv * 0.5, 0, 0.09); const a = d.arms[i]; if (a) a.g.rotation.z = a.sx * Math.atan2(tv + (st.air ? -0.05 : 0), a.len); });
      for (const f of d.flaps) f.rotation.x += (clamp(st.accelG * 0.03 + sp * 0.012, -0.3, 0.6) - f.rotation.x) * k;
      if (d.pulley) d.pulley.rotation.y += (0.3 + (st.rpm || 0)) * (dt || 0) * 40; if (d.tip) d.tip.position.x = d.tip.userData.x0 === undefined ? (d.tip.userData.x0 = d.tip.position.x) : d.tip.userData.x0 + Math.sin(tm * 90) * 0.003 * (0.3 + (st.rpm || 0));
      if (d.glowM) d.glowM.opacity = st.air ? 0.15 : st.boosting ? 0.6 + Math.sin(tm * 30) * 0.3 : 0.5;
      d.axles.forEach((ax, i) => { const a = st.wh[i ? 2 : 0], b2 = st.wh[i ? 3 : 1]; ax.position.y = ax.userData.y * (car.wsz || 1) + (a + b2) / 2; ax.rotation.z = clamp((a - b2) * 0.9, -0.2, 0.2); });
      d.springs.forEach((sg, i) => { sg.scale.y = clamp(1 - st.wh[(i < 2 ? 0 : 2) + (i % 2 === 0 ? 1 : 0)] * 2.2, 0.6, 1.4); });
      if (st.dp[3] >= 0.35 && car.wheels[2]) car.wheels[2].pivot.rotation.z = Math.sin(st.spin * 1.3) * 0.06;
      if (d.bumper) d.bumper.rotation.x = st.dp[0] > 0.45 ? 0.16 : 0; if (d.crack) d.crack.visible = st.damage > 0.5;
      d.ind.emissiveIntensity = (st.dp[0] > 0.6 || st.hot) && (tm * 2.5 % 1) < 0.5 ? 2.6 : 0.3; d.fog.emissiveIntensity = this.S.night || (this.wxK || 0) > 0.5 ? 2.2 : 0.2;
      if (d.wiper) { const wk = this.S.W && this.S.W.wet ? (this.wxK || 0) : 0; d.wiper.rotation.z = wk > 0.15 ? Math.sin(tm * (3 + wk * 5)) * 0.95 : d.wiper.rotation.z * 0.9 + 1.2 * 0.1; }
      if (d.charge) d.charge.color.setHex(st.nitro > 0.5 ? 0x35ff5a : st.boosting ? 0xff8a1a : 0xffc21a);
      if (me || this.state === 'show') {
        const n = d.needles, vib = Math.sin(tm * 37) * 0.012 * Math.min(1, sp / 8); n[0].rotation.z = 2.356 - clamp(sp / (P.vtop * 1.15), 0, 1) * 4.712; n[1].rotation.z += ((2.356 - clamp(st.rpm || 0, 0, 1) * 4.712 + vib) - n[1].rotation.z) * Math.min(1, dt * 14 || 1); n[2].rotation.z = 2.356 - clamp(st.temp, 0, 1) * 4.712; n[3].rotation.z = 2.356 - clamp(P.nitroCap ? st.nitro / P.nitroCap : 0.8, 0, 1) * 4.712;
        const bl = (tm * 3 % 1) < 0.5, on = [st.hot || st.temp > 0.85, st.dp[0] > 0.4, st.dp[1] > 0.4, st.dp[2] > 0.4, st.dp[3] >= 0.35, !!this.S.night, st.brakeOn && sp < 0.5, st.boosting]; d.warn.forEach((m, i) => m.color.setHex(on[i] && (i > 4 || bl || i === 0) ? m.userData.on : 0x1a1a1a));
        d.leds.forEach((m, i) => m.color.setHex((st.rpm || 0) > 0.5 + i * 0.1 && (i < 4 || bl) ? m.userData.on : 0x1a1a1a));
        const gl = st.vf < -0.5 ? 'R' : sp < 0.3 ? 'N' : '' + ((st.gear | 0) + 1); if (d.gearL !== gl) { d.gearL = gl; const g = d.gearC.getContext('2d'); g.fillStyle = '#050607'; g.fillRect(0, 0, 64, 64); g.fillStyle = gl === 'R' ? '#ff5a4a' : '#7dffa0'; g.font = 'bold 52px Arial'; g.textAlign = 'center'; g.fillText(gl, 32, 51); d.gearT.needsUpdate = true; }
        if (tm - (d.tripAt || 0) > 0.5 && d.tripC) { d.tripAt = tm; const g = d.tripC.getContext('2d'); g.fillStyle = '#06130a'; g.fillRect(0, 0, 160, 64); g.fillStyle = '#8dffb0'; g.font = 'bold 26px monospace'; g.textAlign = 'right'; g.fillText(((st.hint || 0) * 0.002).toFixed(2) + ' km', 152, 27); g.fillText(Math.round(sp * 3.6) + ' km/h', 152, 56); d.tripT.needsUpdate = true; }
        const lit = this.S.night ? 1.4 : (this.S.tod === 'dusk' || this.S.tod === 'twilight' || this.S.tod === 'dawn') ? 0.8 : 0.12; for (const f of d.faces) f.emissiveIntensity = lit; d.mapL.emissiveIntensity = this.S.night ? 2 : 0;
        if (d.gas) { d.gas.rotation.x = -0.6 + clamp(st.accelG * 0.06, 0, 0.3) + (st.boosting ? 0.1 : 0); d.brk.rotation.x = -0.6 + (st.brakeOn ? 0.28 : 0); d.lever.rotation.x = st.shiftT > 0 ? 0.3 : d.lever.rotation.x * 0.8; d.hbrake.rotation.x = -(st.brakeOn && sp < 0.5 ? 0.5 : 0.08); }
        d.cl.position.x += 0; d.cl.rotation.z = Math.sin(tm * 31) * 0.004 * Math.min(1, sp / 6);
      } } }
    if (car.ant) { car.ant.rotation.x += (clamp(st.accelG * 0.035, -0.45, 0.45) + Math.sin(tm * 21) * 0.004 * sp - car.ant.rotation.x) * k; car.ant.rotation.z += (clamp(-st.latG * 0.03, -0.4, 0.4) - car.ant.rotation.z) * k; }
    for (const q of car.splats) { q[0].opacity = clamp((st.dirt - q[1]) * 5, 0, 0.85); q[0].color.copy(this.dustC).multiplyScalar(0.55); }
    if (!car.spec) if (st.dp[1] > 0.4) car.wheels[0].pivot.rotation.z = Math.sin(st.spin) * 0.13 * st.dp[1]; if (!car.spec && st.dp[3] >= 0.35 && car.wheels[2]) car.wheels[2].pivot.position.y -= car.wheels[2].r * 0.2;
    if (car.flame) { car.flame.visible = st.boosting; if (st.boosting) car.flame.scale.set(1 + Math.sin(tm * 60) * 0.25, 0.8 + Math.sin(tm * 47) * 0.3, 1 + Math.cos(tm * 53) * 0.25); }
    car.bh = clamp((car.bh || 0) + (st.brakeOn ? dt * 0.6 * Math.min(1, sp / 12) : -dt * 0.3), 0, 1); car.disc.emissiveIntensity = Math.max(0, car.bh - 0.3) * 4;
    { const W = this.S.W, wk = this.wxK || 0; if (W.wet === 2 && car.accent.userData.base) { car.snow = Math.min(0.75, (car.snow || 0) + dt * 0.012 * wk); car.accent.color.lerp(_white, car.snow * 0.2); } else if (W.wet === 1 && car === this.car) { car.paint.roughness += (0.14 - car.paint.roughness) * Math.min(1, dt * 0.3 * wk); car.paint.clearcoat = 1; } }
    if (r.userData.flag) r.userData.flag.rotation.y = Math.PI / 2 + Math.sin(performance.now() * 0.02) * 0.25 * Math.min(1, Math.abs(st.vf) / 8);
  }
  fx(st, P, dt, isPlayer, car) {
    const S = this.S, v = Math.abs(st.vf), sf = SURF[st.surf] || SURF.gravel; const sy = Math.sin(st.yaw), cy = Math.cos(st.yaw), tr = this.tr, rnd = Math.random;
    const ex = car.exh, exx = st.x + sy * ex[2] + cy * ex[0], exz = st.z + cy * ex[2] - sy * ex[0], exy = st.y + ex[1];
    if (!P.electric && (st.thr || 0) > 0.5 && rnd() < dt * (8 + 10 * P.engine)) S.emit(exx, exy, exz, st.vx * 0.4 - sy, 0.5, st.vz * 0.4 - cy, 0x4a4a4a, 0.22, 0.7, 0.22, 1.2);
    if (P.mows && !st.air && v > 3 && (st.surf === 'grass' || st.surf === 'fairway') && rnd() < dt * 40) S.emit(st.x - cy * P.W * 0.7, st.y + 0.2, st.z + sy * P.W * 0.7, -cy * 3 + st.vx * 0.3, 1 + rnd() * 1.5, sy * 3 + st.vz * 0.3, 0x86c24a, 0.12, 0.6, 0.9, 0.1);
    if (tr.wet === 1 && (tr.wetK || 0) > 0.3 && !st.air && v > 6 && rnd() < dt * 30) S.emit(st.x - sy * P.L * 0.6, st.y + 0.25, st.z - cy * P.L * 0.6, st.vx * 0.4 + (rnd() - 0.5) * 2, 1 + rnd(), st.vz * 0.4 + (rnd() - 0.5) * 2, 0xdfe8f0, 0.5, 0.7, 0.16, 2.5);
    if (!st.air && v > 3 && (Math.abs(st.vl) > 2.6 || st.locked || (st.hand && v > 4) || st.spinning)) { const cur = []; for (const sd of [-1, 1]) cur.push(st.x - sy * P.L * 0.5 + cy * sd * P.W * 0.5, st.z - cy * P.L * 0.5 - sy * sd * P.W * 0.5);
      if (st.sk) for (let q = 0; q < 2; q++) S.addSkid(st.sk[q * 2], st.skY, st.sk[q * 2 + 1], cur[q * 2], st.y, cur[q * 2 + 1], 0.09 + P.wr * 0.25); st.sk = cur; st.skY = st.y; } else st.sk = null;
    if (!st.air && v > 2.5) {
      const wetK = this.tr.wet === 1 ? 0.2 : 1, slide = Math.abs(st.vl), amt = sf.dust[1] * wetK * (0.25 + v * 0.035 + slide * 0.25) * (st.boosting ? 1.6 : 1);
      let n = amt * dt * 26; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      for (let i = 0; i < n; i++) { const sd = Math.random() < 0.5 ? -1 : 1, bx = st.x - sy * P.L * 0.5 + cy * sd * P.W * 0.5, bz = st.z - cy * P.L * 0.5 - sy * sd * P.W * 0.5; S.emit(bx, st.y + 0.15, bz, st.vx * 0.25 + (Math.random() - 0.5) * 1.5, 0.6 + Math.random() * 1.2, st.vz * 0.25 + (Math.random() - 0.5) * 1.5, sf.dust[0], 0.5 + Math.random() * 0.5, 0.9 + Math.random() * 0.9, 0.2, 2.6); }
      if (st.inWater) for (let i = 0; i < 3; i++) S.emit(st.x + (Math.random() - 0.5), st.y + 0.3, st.z + (Math.random() - 0.5), st.vx * 0.3 + (Math.random() - 0.5) * 4, 2 + Math.random() * 3, st.vz * 0.3 + (Math.random() - 0.5) * 4, 0xcfe6f2, 0.35, 0.6, 0.6, 1);
    }
    const wk = tr.wetK || 0, loose = sf.dust[1] > 0.8;
    if (!st.air && st.surf === 'tarmac' && v > 4 && (Math.abs(st.vl) > 2.6 || st.locked || st.spinning) && rnd() < dt * 50) S.emit(st.x - sy * P.L * 0.5, st.y + 0.15, st.z - cy * P.L * 0.5, st.vx * 0.2 + (rnd() - 0.5), 0.8 + rnd(), st.vz * 0.2 + (rnd() - 0.5), 0xe8e8e8, 0.45, 1.3, 0.26, 2.6);
    if (!st.air && loose && v > 7 && rnd() < dt * (10 + v)) S.emit(st.x - sy * P.L * 0.5 + (rnd() - 0.5) * P.W, st.y + 0.1, st.z - cy * P.L * 0.5 + (rnd() - 0.5) * P.W, -st.vx * 0.25 + (rnd() - 0.5) * 3, 1.5 + rnd() * 2.5, -st.vz * 0.25 + (rnd() - 0.5) * 3, 0x3a3228, 0.06, 0.7, 1, 0);
    if (st.inWater && !st.wasW) for (let i = 0; i < 34; i++) S.emit(st.x + (rnd() - 0.5) * 1.5, tr.waterLevel + 0.1, st.z + (rnd() - 0.5) * 1.5, st.vx * 0.4 + (rnd() - 0.5) * 7, 3 + rnd() * 5, st.vz * 0.4 + (rnd() - 0.5) * 7, 0xe8f4fa, 0.4, 0.9, 0.7, 1.2);
    if (st.inWater && rnd() < dt * 8) S.emit(st.x - sy * P.L, tr.waterLevel + 0.04, st.z - cy * P.L, 0, 0.02, 0, 0xffffff, 0.8, 1.6, 0.22, 5); st.wasW = st.inWater;
    if (st.dp[0] > 0.45 && rnd() < dt * 22 * st.dp[0]) S.emit(st.x + sy * P.L * 0.5, st.y + 0.7, st.z + cy * P.L * 0.5, st.vx * 0.6, 1.4, st.vz * 0.6, 0x1a1a1a, 0.4, 1.4, 0.45, 2.4);
    if (st.hot && rnd() < dt * 30) S.emit(st.x + sy * P.L * 0.5, st.y + 0.7, st.z + cy * P.L * 0.5, st.vx * 0.6, 2, st.vz * 0.6, 0xffffff, 0.35, 1.1, 0.4, 2.6);
    if (st.boosting) for (let i = 0; i < 2; i++) S.emit(st.x - sy * (P.L * 0.5 + 0.5), st.y + 0.5, st.z - cy * (P.L * 0.5 + 0.5), st.vx * 0.6 - sy * 3, 0.3, st.vz * 0.6 - cy * 3, i ? 0xffe08a : 0xff7a1a, 0.3, 0.25, 0.9, 0.5);
    for (const e of st.events) {
      if (e.t === 'land') { for (let i = 0; i < 14; i++) S.emit(st.x + (Math.random() - 0.5) * 1.5, st.y + 0.1, st.z + (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 5, 1 + Math.random() * 2, (Math.random() - 0.5) * 5, sf.dust[0], 0.7, 1.2, 0.4, 3);
        if (e.v > 6) { for (let i = 0; i < 8; i++) S.emitGlow(st.x + (rnd() - 0.5), st.y + 0.1, st.z + (rnd() - 0.5), 0xffb040, 0.06, 0.4, (rnd() - 0.5) * 7 + st.vx * 0.5, 1 + rnd() * 2, (rnd() - 0.5) * 7 + st.vz * 0.5); if (isPlayer) this.hurt = 0.4; }
        if (isPlayer) { this.airBest = Math.max(this.airBest, e.air); this.shake = Math.min(0.5, e.v * 0.05); this.input.rumble(Math.min(1, e.v / 8), 0.5, 180); if (e.air > 0.45) this.msg('AIR TIME ' + e.air.toFixed(2) + 's', 1400); if (this.audio) this.audio.thump(Math.min(1, e.v / 8)); } }
      else if (e.t === 'hit') { for (let i = 0; i < 10; i++) S.emit(e.p.x, e.p.y + 0.5, e.p.z, (Math.random() - 0.5) * 6, 1 + Math.random() * 3, (Math.random() - 0.5) * 6, e.p.t === 'bale' ? 0xd4b662 : 0x8a7a66, 0.3, 0.8, 0.7, 0.8);
        if (e.v > 3) for (let i = 0; i < 10; i++) S.emitGlow(e.p.x + (st.x - e.p.x) * 0.5, st.y + 0.4, e.p.z + (st.z - e.p.z) * 0.5, 0xffb040, 0.07, 0.5, (rnd() - 0.5) * 9, 1 + rnd() * 4, (rnd() - 0.5) * 9);
        if (isPlayer) { this.hurt = Math.min(1, e.v * 0.13); this.shake = Math.min(0.6, e.v * 0.06); this.input.rumble(Math.min(1, e.v / 10), 0.8, 220); if (this.audio) this.audio.crash(Math.min(1, e.v / 12)); } }
      else if (e.t === 'soft') { S.knock(e.p); if (e.p.t === 'fence' || e.p.t === 'tyres') for (let i = 0; i < 6; i++) S.emit(e.p.x, e.p.y + 0.5, e.p.z, st.vx * 0.5 + (rnd() - 0.5) * 6, 2 + rnd() * 3, st.vz * 0.5 + (rnd() - 0.5) * 6, e.p.t === 'fence' ? 0x9a7a55 : 0x222222, 0.2, 0.9, 1, 0); for (let i = 0; i < 6; i++) S.emit(e.p.x, e.p.y + 0.4, e.p.z, st.vx * 0.3 + (Math.random() - 0.5) * 4, 1 + Math.random() * 2, st.vz * 0.3 + (Math.random() - 0.5) * 4, e.p.t === 'bush' ? 0x4a7a30 : 0xdddddd, 0.25, 0.7, 0.8, 0.5); if (isPlayer) { this.input.rumble(0.2, 0.5, 90); if (this.audio) this.audio.thump(0.3); } }
      else if (e.t === 'shift') { if (P.engine >= 2 && rnd() < 0.6) { S.emitGlow(exx, exy, exz, 0xff9a3a, 0.5, 0.1); if (isPlayer) { this.rearPulse = 1; if (this.audio) this.audio.pop(); } } if (isPlayer && this.audio) this.audio.shift(); }
      else if (isPlayer && e.t === 'puncture') { this.msg('<b class="r">PUNCTURE</b> — grip reduced', 2600); if (this.audio) this.audio.crash(0.4); }
      else if (isPlayer && e.t === 'hot') { this.msg('<b class="r">OVERHEATING</b> — ease off the boost', 2600); }
      else if (isPlayer && e.t === 'fade') { this.msg('BRAKE FADE', 1400); this.input.rumble(0.2, 0.2, 150); }
      else if (isPlayer && e.t === 'bog') this.msg('ENGINE BOGGED', 1400);
      else if (e.t === 'bottom') { for (let i = 0; i < 6; i++) S.emit(st.x, st.y + 0.1, st.z, (Math.random() - 0.5) * 3, 0.5 + Math.random(), (Math.random() - 0.5) * 3, sf.dust[0], 0.5, 0.4); if (isPlayer) this.input.rumble(0.5, 0.2, 90); }
      else if (isPlayer && e.t === 'surf') this.input.rumble(0.15, 0.1, 60);
      else if (isPlayer && e.t === 'tip') { this.msg('TWO WHEELS!', 1200); this.input.rumble(0.3, 0.6, 200); }
    }
    st.events.length = 0;
  }
  standings(playerTime, partial) {
    const cfg = this.cfg, rows = this.rivals.map(r => ({ crew: r.cfg.crew, veh: r.cfg.veh, time: cfg.mode === 'h2h' ? (r.finished ? r.fin : null) : r.time, player: false, s: r.st ? r.st.s : 0 }));
    rows.push({ crew: cfg.crew, veh: cfg.veh, time: playerTime, player: true, s: this.st.s });
    if (cfg.mode === 'h2h') { const tr = this.tr; rows.forEach(r => { if (r.time == null) { const rv = this.rivals.find(q => q.cfg.crew === r.crew); const i = clamp(rv.st.hint, 0, tr.finishI); r.time = this.time + (rv.prof.cum[tr.finishI] - rv.prof.cum[i]) * 1.05 + 0.5; r.est = true; } }); }
    rows.sort((a, b) => (a.time ?? 1e9) - (b.time ?? 1e9)); return rows;
  }
  finish() {
    if (this.cfg.demo) { this.st = mkState(this.tr, this.P, this.tr.startI); this.camInit = false; return; }
    this.state = 'finished'; this.slowT = 2.3; const t = this.time + this.pen; const rows = this.standings(t); const pos = rows.findIndex(r => r.player) + 1;
    this.big('FINISH', 2500, 'fin'); if (this.audio) this.audio.finish(pos);
    { const st = this.st, C = [0xff3b30, 0xffd400, 0x4cd964, 0x3aa8ff, 0xff5d8f, 0xffffff]; this.fw = this.S.dark > 0.4 ? 8 : 0; for (let i = 0; i < 90; i++) this.S.emit(st.x + (Math.random() - 0.5) * 8, st.y + 4 + Math.random() * 3, st.z + (Math.random() - 0.5) * 8 + 0, (Math.random() - 0.5) * 6 + st.vx * 0.6, 2 + Math.random() * 4, (Math.random() - 0.5) * 6 + st.vz * 0.6, C[i % 6], 0.2, 2.5, 1, 0); }
    this.result = { time: t, raw: this.time, pen: this.pen, resets: this.resets, damage: this.st.damage, splits: this.splitT.slice(), rows, pos, topSpeed: this.topSpeed, air: this.airBest, ghost: this.ghostRec, stage: this.cfg.stage, par: this.par, dp: this.st.dp.slice() };
    setTimeout(() => { if (this.state === 'finished' && this.cfg.onFinish) this.cfg.onFinish(this.result); }, 2600);
  }
  doReset(manual) { resetToRoad(this.st, this.tr); const p = this.cfg.practice ? 0 : 5; this.pen += p; this.resets++; $('hPen').textContent = this.pen ? '+' + this.pen + 's penalty' : ''; this.msg(manual ? 'RECOVERY  +' + p + 's' : 'OFF COURSE  +' + p + 's'); this.camInit = false; this.hazT = 2.6; }
  pause() { if (this.state !== 'racing' && this.state !== 'countdown') return; this.prevState = this.state; this.state = 'paused'; this.coach.show(false); if (this.guns) this.guns.show(false); if (this.audio) this.audio.mute(true); if (this.cfg.onPause) this.cfg.onPause(); }
  resume() { if (this.state !== 'paused') return; this.state = this.prevState; this.coach.show(true); if (this.guns) this.guns.show(true); this.last = performance.now(); if (this.audio) this.audio.mute(false); }

  tick(dt) {
    const tr = this.tr, st = this.st, P = this.P, cfg = this.cfg; let inp = this.inp;
    if (cfg.demo || this.input.menuMode) { inp.steer = 0; inp.throttle = 0; inp.brake = 0; inp.hand = false; inp.nitro = false; inp.reset = inp.cam = inp.camPrev = inp.lights = inp.pause = inp.horn = false; inp.look = 0; } else inp = this.input.read(this.inp);
    if (inp.pause && !cfg.demo) { this.pause(); return; }
    if (inp.cam || inp.camPrev) { this.camMode = (this.camMode + (inp.cam ? 1 : CAMS.length - 1)) % CAMS.length; this.camInit = false; const e = $('hCam'); e.textContent = 'VIEW ' + (this.camMode + 1) + '/' + CAMS.length + ' · ' + CAMS[this.camMode].toUpperCase(); e.className = 'show'; clearTimeout(this._ct); this._ct = setTimeout(() => e.className = '', 1600); }
    if (inp.lights) this.toggleLights(); this.look = inp.look || 0; this.frame++; const rawThr = inp.throttle;
    if (inp.horn && this.audio) this.audio.horn();
    const racing = this.state === 'racing';
    if (this.state === 'countdown') {
      this.cd -= dt; const n = Math.ceil(this.cd - 0.6); if (n !== this.lastCd && n >= 0 && n <= 3) { this.lastCd = n; if (n > 0) { this.big(String(n), 900); this.S.setLights(4 - n, false); if (this.audio) this.audio.beep(440, 0.15); } }
      if (this.cd < 1.1) this.preThr = rawThr > 0.5 ? 1 : 0;
      if (this.cd <= 0.6) { this.state = 'racing'; this.big('GO!', 900, 'go'); this.S.setLights(3, true); $('hLights').className = 'go'; if (this.audio) this.audio.beep(880, 0.4); this.goT = 0; if (this.preThr) { st.launch = 0.6; this.msg('WHEELSPIN! Hit the gas on green', 1800); } }
      inp.steer = 0; inp.throttle = 0; inp.brake = 0; inp.hand = true; inp.nitro = false;
      const L3 = $('hLights'); L3.className = this.cd <= 0.6 ? 'go' : this.cd < 3.7 ? 'on' : ''; [...L3.children].forEach((e, i) => e.className = this.cd <= 0.6 || i < 4 - Math.ceil(this.cd - 0.6) ? 'lit' : '');
    } else if ($('hLights').className && this.time > 1.2) $('hLights').className = '';
    if (racing && this.settings.startHelp !== false && this.time < 4.5 && !cfg.demo) { autopilot(st, tr, P, this.prof, this.aiInp, 0, 1); inp.steer = Kit.firstAssist(this.time, inp.steer, this.aiInp.steer); }
    if ((cfg.demo || this.autoDrive) && racing) autopilot(st, tr, P, this.prof, inp, 0, 1);
    if (this.state === 'finished') { autopilot(st, tr, P, this.prof, inp, 0, 0.3); inp.throttle = 0; inp.brake = st.vf > 6 ? 0.5 : 0.15; inp.nitro = false; }
    if (racing && inp.reset) this.doReset(true);
    if (racing && this.goT >= 0) { this.goT += dt; if (!this.preThr && rawThr > 0.5 && this.goT < 0.38 && !this.launched) { this.launched = true; st.vx += Math.sin(st.yaw) * 2.6; st.vz += Math.cos(st.yaw) * 2.6; this.msg('<b class="g">PERFECT START</b>', 1600); } if (this.goT > 1.2) { st.launch = 1; this.goT = -1; } }
    // weather: changeable intensity, wind gusts, lightning
    { const S = this.S, W = S.W;
      const f = clamp(st.s / tr.len, 0, 1), T = this.time, sp = Math.abs(st.vf), syw = Math.sin(st.yaw), cyw = Math.cos(st.yaw), E = S.emit, R = Math.random;
      // intensity: changeable skies, showers that come and go, weather that builds, fog that burns off or sits in banks
      if (tr.dynamic || W.burst || W.burn || W.patch || W.build) { let kT = 1;
        if (tr.dynamic) kT = clamp(Math.sin((f * 1.5 + this.wxPhase) * Math.PI) * 1.6, 0, 1);
        if (W.burst) kT *= clamp(0.55 + 0.6 * Math.sin(T * W.burst + this.wxPhase * 9) + 0.25 * Math.sin(T * W.burst * 2.7), 0.12, 1);
        if (W.build) kT *= 0.45 + 0.55 * f; if (W.burn) kT *= 1 - W.burn * f; if (W.patch) kT *= 0.55 + 0.45 * Math.sin(st.s * 0.012 + this.wxPhase * 20);
        const was = this.wxK, sayWx = (t) => { this.msg(t.toUpperCase(), 1600); if (this.settings.voice) { try { const u = new SpeechSynthesisUtterance(t); u.rate = 1.2; u.volume = this.settings.voiceVol * this.settings.volume; speechSynthesis.speak(u); } catch (e) { } } }; this.wxK += (kT - this.wxK) * Math.min(1, dt * (W.patch ? 0.8 : 0.25)); S.setWx(this.wxK);
        // the road lags the sky: it wets quickly and dries slowly
        const tgt = (W.wk || 1) * this.wxK; this.wetAcc = this.wetAcc === undefined ? tgt : this.wetAcc + (tgt - this.wetAcc) * Math.min(1, dt * (tgt > this.wetAcc ? 0.2 : 0.04)); tr.wetK = this.wetAcc;
        if (!cfg.demo && this.state === 'racing') { const up = was < 0.5 && this.wxK >= 0.5, dn = was > 0.3 && this.wxK <= 0.3; if (up) sayWx(W.patch ? 'Fog bank' : W.wet === 2 ? 'Snow thickening' : W.wet ? 'Rain coming in' : 'Closing in'); else if (dn) sayWx(W.wet ? 'Easing off' : 'Clearing'); }
      } else if (W.wet === 2 || W.hail) tr.wetK = (W.wk || 1) * (1 + 0.15 * f); // snow and hail settle through the stage
      else if (W.dry) tr.wetK = (W.wk || 1) * (1 - W.dry * f); // roads dry out
      if (this.frame % 30 === 0 && (tr.dynamic || W.burst || W.build || W.burn || W.patch)) { if (!this.stageLbl) this.stageLbl = $('hStage').textContent; $('hStage').textContent = this.stageLbl + ' ' + Math.round(this.wxK * 100) + '%'; }
      // wind: slow veer, distinct gust fronts, stronger on bridges
      if (W.wind) { this.windDir += dt * 0.05 * Math.sin(T * 0.13); this.gustT = (this.gustT === undefined ? 4 : this.gustT) - dt;
        if (this.gustT < 0) { this.gustT = (5 + R() * 8) / (W.gusty || 1); this.gustD = 2.5 + R() * 2; this.gustA = this.gustD; this.gustP = 0.6 + R() * 0.6; if (!cfg.demo && this.state === 'racing' && W.wind * this.gustP > 0.8) { this.msg('GUST', 900); this.input.rumble(0.15, 0.25, 180); } }
        let gust = 0; if (this.gustA > 0) { this.gustA -= dt; gust = this.gustP * Math.sin(Math.PI * clamp(this.gustA / this.gustD, 0, 1)); this.shake = Math.max(this.shake, gust * W.wind * 0.02 * (P.side || 1)); } this.gustNow = gust;
        const wk3 = W.p || tr.dynamic ? Math.max(0.35, this.wxK) : 1, g = W.wind * wk3 * (0.45 + 0.3 * Math.sin(T * 0.7) + 0.2 * Math.sin(T * 2.3) + gust * 0.9) * 1.1 * (tr.isBridge && tr.isBridge[st.hint] ? 1.5 : 1);
        tr.windAx = Math.cos(this.windDir) * g; tr.windAz = Math.sin(this.windDir) * g;
        if (this.frame % 6 === 0) { const e = $('hWind'), cross = tr.windAx * cyw - tr.windAz * syw, along = tr.windAx * syw + tr.windAz * cyw, a = Math.atan2(-cross, along); e.style.display = ''; e.innerHTML = `<span style="display:inline-block;transform:rotate(${(a * 57.3).toFixed(0)}deg)">&#8593;</span> WIND ${(Math.abs(g) * 12).toFixed(0)}`; e.style.color = Math.abs(cross) > 1.1 ? '#ffb020' : '#fff'; }
        // things the wind carries: leaves and dust, spindrift over snow
        if (gust > 0.3 && R() < dt * 30 * gust) { const ux = Math.cos(this.windDir), uz = Math.sin(this.windDir), ox = st.x - ux * 14 + (R() - 0.5) * 30, oz = st.z - uz * 14 + (R() - 0.5) * 30; E(ox, st.y + 0.2 + R() * 1.5, oz, ux * 11, 0.5 + R(), uz * 11, W.wet === 2 ? 0xffffff : this.dustC.getHex(), 0.12 + R() * 0.2, 1.6, 0.6, 0.5); }
        if (W.wet === 2 && R() < dt * 50 * wk3) { const ux = Math.cos(this.windDir), uz = Math.sin(this.windDir), ox = st.x + syw * (8 + R() * 30) - ux * 8 + (R() - 0.5) * 16, oz = st.z + cyw * (8 + R() * 30) - uz * 8 + (R() - 0.5) * 16; E(ox, tr.gridH ? st.y + 0.12 : st.y, oz, ux * 9, 0.1, uz * 9, 0xffffff, 0.5, 1.2, 0.22, 2.5); }
      } else { tr.windAx = 0; if (this.frame % 60 === 0) $('hWind').style.display = 'none'; }
      // lightning: double flashes, thunder that arrives after the flash, the odd close strike
      if (W.light && this.wxK > 0.45) { this.ltT -= dt * (0.5 + this.wxK); if (this.ltT < 0) { const near = R() < 0.15; this.ltT = 3 + R() * 9; S.flash(); this.flashS = near ? 0.9 : 0.5; this.ltDbl = R() < 0.5 ? 0.09 : 0; this.thQ = near ? 0.15 : 0.6 + R() * 2.5; this.thNear = near; } }
      if (this.ltDbl > 0) { this.ltDbl -= dt; if (this.ltDbl <= 0) { S.flash(); this.flashS = Math.max(this.flashS, 0.4); } }
      if (this.thQ > 0) { this.thQ -= dt; if (this.thQ <= 0) { if (this.audio) this.audio.thunder(); this.input.rumble(this.thNear ? 0.7 : 0.25, this.thNear ? 0.4 : 0.1, this.thNear ? 500 : 300); if (this.thNear) this.shake = Math.max(this.shake, 0.22); } }
      // hail bounces off the road and rattles on the bodywork
      if (W.hail && this.wxK > 0.3) { for (let q = 0; q < 3; q++) if (R() < dt * 60 * this.wxK) E(st.x + syw * R() * 14 + (R() - 0.5) * 12, st.y + 0.08, st.z + cyw * R() * 14 + (R() - 0.5) * 12, (R() - 0.5) * 2, 2 + R() * 2.5, (R() - 0.5) * 2, 0xffffff, 0.07, 0.45, 1, 0); if (this.audio && this.frame % 9 === 0) this.audio.rattle(0.25 * this.wxK); if (this.frame % 30 === 0) this.input.rumble(0.08, 0.12, 60); }
      if (W.sleet && R() < dt * 40) E(st.x + syw * (4 + R() * 10) + (R() - 0.5) * 10, st.y + 2 + R() * 2, st.z + cyw * (4 + R() * 10) + (R() - 0.5) * 10, 0, -5, 0, 0xffffff, 0.06, 0.6, 0.9, 0);
      // spray in the wet, snow plumes, steam off a hot engine or brakes, cold-morning exhaust
      if (!st.air && sp > 7) { const bx = st.x - syw * 1.1, bz = st.z - cyw * 1.1;
        if (W.wet === 1 && this.wxK > 0.25 && R() < dt * 4 * sp * this.wxK) E(bx + (R() - 0.5) * 0.9, st.y + 0.25, bz + (R() - 0.5) * 0.9, -st.vx * 0.12 + (R() - 0.5) * 2 + (tr.windAx || 0) * 2, 1.2 + R() * 1.6, -st.vz * 0.12 + (R() - 0.5) * 2 + (tr.windAz || 0) * 2, 0xd8e4ec, 0.34, 0.8, 0.12, 2.6);
        if (W.wet === 2 && st.onRoad && R() < dt * 3 * sp) E(bx + (R() - 0.5) * 0.9, st.y + 0.2, bz + (R() - 0.5) * 0.9, (R() - 0.5) * 2, 0.8 + R() * 1.2, (R() - 0.5) * 2, 0xffffff, 0.45, 0.9, 0.3, 2.4); }
      if (W.wet === 1 && this.wxK > 0.3 && (st.temp > 0.6 || st.bt > 0.5) && R() < dt * 14) E(st.x + syw * 0.7 + (R() - 0.5) * 0.6, st.y + 0.6, st.z + cyw * 0.7 + (R() - 0.5) * 0.6, 0, 1.2, 0, 0xffffff, 0.4, 1.1, 0.18, 2.2);
      if ((W.wet === 2 || tr.frost) && !P.electric && sp < 9 && R() < dt * 10) E(st.x - syw * 1.2, st.y + 0.3, st.z - cyw * 1.2, -syw * 0.6, 0.5, -cyw * 0.6, 0xffffff, 0.3, 1.4, 0.2, 2.5);
      if (cfg.mode === 'h2h' && W.wet === 1 && this.wxK > 0.25) for (const r of this.rivals) { const q = r.st, d2 = (q.x - st.x) * (q.x - st.x) + (q.z - st.z) * (q.z - st.z); if (d2 < 3600 && Math.abs(q.vf) > 7 && R() < dt * 40) E(q.x - Math.sin(q.yaw) * 1.1, q.y + 0.3, q.z - Math.cos(q.yaw) * 1.1, (R() - 0.5) * 2, 1.4 + R() * 1.4, (R() - 0.5) * 2, 0xd8e4ec, 0.6, 0.9, 0.2, 2.8); }
      // drifting fog wisps, dust devils, smoke embers
      if (W.fogAbs && !W.p && this.wxK > 0.4 && R() < dt * 5) E(st.x + syw * (10 + R() * 25) + (R() - 0.5) * 24, st.y + 0.6 + R() * 1.2, st.z + cyw * (10 + R() * 25) + (R() - 0.5) * 24, (R() - 0.5) * 0.6, 0.02, (R() - 0.5) * 0.6, 0xe8ecf0, 3.2, 4, 0.07, 1.3);
      if (W.p === 'dust') { this.devT = (this.devT === undefined ? 3 : this.devT) - dt; if (this.devT < 0) { this.devT = 5 + R() * 6; this.dev = [st.x + syw * (28 + R() * 20) + (R() - 0.5) * 30, st.z + cyw * (28 + R() * 20) + (R() - 0.5) * 30, 2.5]; }
        if (this.dev && this.dev[2] > 0) { this.dev[2] -= dt; for (let q = 0; q < 2; q++) { const a = R() * 6.283, rr = 0.4 + R() * 1.2; E(this.dev[0] + Math.cos(a) * rr, st.y + R() * 0.5, this.dev[1] + Math.sin(a) * rr, -Math.sin(a) * 4, 2.5 + R() * 2, Math.cos(a) * 4, this.dustC.getHex(), 0.5, 1.5, 0.3, 2); } } }
      if (W === S.W && W.name === 'Bushfire smoke' && R() < dt * 6) S.emitGlow(st.x + syw * (6 + R() * 20) + (R() - 0.5) * 20, st.y + 0.5 + R() * 3, st.z + cyw * (6 + R() * 20) + (R() - 0.5) * 20, 0xff7a20, 0.12, 1.6, (R() - 0.5), 0.8, (R() - 0.5));
      if (W.name === 'Heat haze' && sp > 3 && st.onRoad && R() < dt * 3) E(st.x + syw * (25 + R() * 30), st.y + 0.25, st.z + cyw * (25 + R() * 30), 0, 0.15, 0, 0xffffff, 2.6, 1.6, 0.05, 1.2);
      if (this.audio && !cfg.demo) this.audio.setWeather(W.p === 'rain' ? ((W.pi || 0) + (W.hail ? 0.8 : W.sleet ? 0.3 : 0)) * this.wxK : 0, (W.wind || 0) * (W.p || tr.dynamic ? this.wxK : 1) * (0.6 + (this.gustNow || 0)));
      if (this.frame % 12 === 0) { let best = 1e9; for (const f of S.fans) { const d = (f.x - st.x) * (f.x - st.x) + (f.z - st.z) * (f.z - st.z); if (d < best) best = d; } this.crowdK = clamp(1 - Math.sqrt(best) / 45, 0, 1); if (this.audio) this.audio.crowd(this.crowdK); }
      if (this.crowdK > 0 && S.lum < 0.9 && Math.random() < dt * 9 * this.crowdK) { const src = S.photogs.length && Math.random() < 0.65 ? S.photogs : S.fans, f = src[Math.floor(Math.random() * src.length)]; if (f && Math.abs(f.x - st.x) + Math.abs(f.z - st.z) < 70) S.emitGlow(f.x, f.y + 1.4, f.z, 0xffffff, 1.3, 0.08); } }
    st.thr = inp.throttle; st.hand = inp.hand;
    // road feel: washboard, grids, rails, planks, kerbs
    if (racing && !st.air && st.vf > 4) { let rt = 0; for (const f of tr.feats) if (st.s >= f.s - 1 && st.s <= f.e + 1 && (f.kind === 'bumps' || f.kind === 'grid' || f.kind === 'rail' || f.kind === 'bridge' || f.kind === 'bump')) rt = f.kind === 'bridge' ? 0.35 : f.kind === 'bumps' ? 0.6 : 1;
      for (const kq of tr.kerbs) if (st.s >= kq[0] && st.s <= kq[1] && -st.lat * kq[2] > (tr.hw * tr.wv[st.hint]) * 0.82) rt = Math.max(rt, 0.7);
      if (rt > 0) { this.shake = Math.max(this.shake, 0.05 * rt); this.input.rumble(0.25 * rt, 0.6 * rt, 70); st.heaveV += (Math.random() - 0.5) * rt * 1.6; if (this.audio && this.frame % 4 === 0) this.audio.rattle(rt); } }
    if (st.surf === 'leaves' && st.vf > 5 && Math.random() < dt * 40) this.S.emit(st.x - Math.sin(st.yaw) * 1, st.y + 0.2, st.z - Math.cos(st.yaw) * 1, (Math.random() - 0.5) * 4, 1 + Math.random() * 2, (Math.random() - 0.5) * 4, [0xc8621e, 0xd89a2a, 0x8a4a1c][Math.floor(Math.random() * 3)], 0.1, 1.2, 1, 0);
    if (st.surf === 'puddle' && this.lastSurf !== 'puddle' && st.vf > 6 && !st.inWater) for (let i = 0; i < 22; i++) this.S.emit(st.x + (Math.random() - 0.5) * 1.4, st.y + 0.15, st.z + (Math.random() - 0.5) * 1.4, st.vx * 0.3 + (Math.random() - 0.5) * 6, 2 + Math.random() * 3, st.vz * 0.3 + (Math.random() - 0.5) * 6, 0xdfeaf2, 0.3, 0.7, 0.6, 1); this.lastSurf = st.surf;
    // physics
    const sub = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / sub;
    for (let i = 0; i < sub; i++) {
      step(st, tr, P, inp, h);
      if (cfg.mode === 'h2h') for (const r of this.rivals) {
        if (this.state === 'countdown') { this.aiInp.steer = 0; this.aiInp.throttle = 0; this.aiInp.brake = 0; this.aiInp.hand = true; }
        else { autopilot(r.st, tr, r.P, r.prof, this.aiInp, r.lat, r.finished ? 0.3 : 1); if (r.finished) { this.aiInp.throttle = 0; this.aiInp.brake = 0.3; } }
        r.st.thr = this.aiInp.throttle; step(r.st, tr, r.P, this.aiInp, h);
        if (r.st.needReset || r.st.stuckT > 2.5) resetToRoad(r.st, tr);
      }
    }
    if (this.state === 'countdown') { st.vx = st.vz = 0; for (const r of this.rivals) if (r.st) r.st.vx = r.st.vz = 0; }
    if (cfg.mode === 'h2h') { // car-car pushes
      const all = [{ st, P }, ...this.rivals.map(r => ({ st: r.st, P: r.P }))];
      for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) { const A = all[a].st, B = all[b].st, dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz), min = (all[a].P.radius + all[b].P.radius) * 0.85;
        if (d < min && d > 0.01 && Math.abs(A.y - B.y) < 1.2) { const nx = dx / d, nz = dz / d, mA = all[a].P.mass, mB = all[b].P.mass, wA = mB / (mA + mB), wB = 1 - wA, ov = min - d; A.x -= nx * ov * wA; A.z -= nz * ov * wA; B.x += nx * ov * wB; B.z += nz * ov * wB; const rv = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz; if (rv < 0) { const j = rv * 1.2; A.vx += j * nx * wA; A.vz += j * nz * wA; B.vx -= j * nx * wB; B.vz -= j * nz * wB; if (a === 0 && rv < -2) { this.input.rumble(0.5, 0.5, 120); if (this.audio) this.audio.thump(0.5); } } } }
      for (const c of all) { let dr = 0; const A = c.st, fx = Math.sin(A.yaw), fz = Math.cos(A.yaw); for (const o of all) { if (o === c) continue; const dx = o.st.x - A.x, dz = o.st.z - A.z, al = dx * fx + dz * fz, la = Math.abs(dx * fz - dz * fx); if (al > 3 && al < 15 && la < 1.6 && A.vf > 8) dr = Math.max(dr, 1 - (al - 3) / 12); } A.draft = dr; }
      for (const r of this.rivals) { if (!r.finished && r.st.s >= tr.len) { r.finished = true; r.fin = this.time; } this.fx(r.st, r.P, dt, false, r.car); this.place(r.car, r.st, r.P, dt); }
    }
    if (racing) {
      this.time += dt; if (st.needReset || st.stuckT > 4) this.doReset(false);
      this.topSpeed = Math.max(this.topSpeed, st.vf);
      // wrong way
      const dot = Math.sin(st.yaw) * tr.tx[st.hint] + Math.cos(st.yaw) * tr.tz[st.hint]; if (dot < -0.3 && st.vf > 2) this.wrongT += dt; else this.wrongT = 0; if (this.wrongT > 1.2) this.big('WRONG WAY', 300, 'warn');
      // splits
      if (this.splitI < tr.splits.length && st.hint >= tr.splits[this.splitI]) { const t = this.time + this.pen; this.splitT.push(t); const si = tr.splits[this.splitI]; this.splitI++;
        let best = 1e9; for (const r of this.rivals) { const rt = cfg.mode === 'h2h' ? null : r.time * (r.prof.cum[si] / r.prof.cum[tr.finishI]); if (rt != null) best = Math.min(best, rt); }
        if (cfg.pb) { const pbs = cfg.pb.splits && cfg.pb.splits[this.splitI - 1]; if (pbs) { const d = t - pbs; this.msg(`SPLIT ${this.splitI}  <b class="${d <= 0 ? 'g' : 'r'}">${d <= 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}</b> vs your best`, 3000); } }
        if (best < 1e8) { const d = t - best; $('hGap').innerHTML = `Split ${this.splitI}: <b class="${d <= 0 ? 'g' : 'r'}">${d <= 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}</b> to leader`; if (!cfg.pb) this.msg(`SPLIT ${this.splitI}  <b class="${d <= 0 ? 'g' : 'r'}">${d <= 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}</b>`, 2600); }
        if (this.audio) this.audio.beep(660, 0.12); }
      // pace notes
      while (this.noteI < tr.notes.length && st.s + 40 + st.vf * 4.4 >= tr.notes[this.noteI].s) { this.callNote(tr.notes[this.noteI], tr.notes[this.noteI + 1]); this.noteI++; }
      // ghost record
      if (this.time * 5 >= this.ghostRec.length / 4) this.ghostRec.push(+st.x.toFixed(2), +st.y.toFixed(2), +st.z.toFixed(2), +st.yaw.toFixed(3));
      if (st.s >= tr.len) this.finish();
      if (!st.onRoad && !st.air && st.vf > 6) this.input.rumble(0.15, 0.3, 60);
    }
    if (this.ghost) { const g = this.ghost, f = this.time * 5, i = Math.floor(f), d = g.d; if (racing && (i + 1) * 4 + 3 < d.length) { const u = f - i, a = i * 4, b = a + 4; g.car.root.visible = true; g.car.root.position.set(d[a] + (d[b] - d[a]) * u, d[a + 1] + (d[b + 1] - d[a + 1]) * u, d[a + 2] + (d[b + 2] - d[a + 2]) * u); g.car.root.rotation.y = d[a + 3] + wrapA(d[b + 3] - d[a + 3]) * u; } else g.car.root.visible = false; }
    this.fx(st, P, dt, true, this.car); this.place(this.car, st, P, dt); if (this.guns) this.guns.tick(dt, { x: st.x, y: st.y, z: st.z, yaw: st.yaw, vx: st.vx, vz: st.vz, live: racing });
    if (this.audio && !cfg.demo) this.audio.update(st, P, inp, dt, this.state);
    this.updateCam(dt); this.lighting(dt); if (!cfg.demo && this.coach.tick(dt, { phase: this.state === 'countdown' ? 'count' : this.state === 'racing' ? 'race' : 'end', s: st.s, v: Math.abs(st.vf), onRoad: st.onRoad || st.air, x: st.x, z: st.z, vx: st.vx, vz: st.vz, r: P.radius, near: st.air ? null : this.solid, throttle: rawThr, steer: inp.steer, brake: inp.brake, hand: inp.hand, view: this.camMode, resets: this.resets }) === 'restart') return; if (!cfg.demo) this.screenFx(dt); this.S.update(dt, this.camera, this.car.root.position); if (!cfg.demo) this.updateHud();
  }
  callNote(n, next) {
    const I = $('hNoteI'), T = $('hNoteT'); let icon = '', txt = '';
    if (n.kind === 'turn') { icon = n.sev === 1 ? (n.dir > 0 ? '↶' : '↷') : (n.dir > 0 ? '◀ ' + n.sev : n.sev + ' ▶'); txt = (n.caution ? 'CAUTION · ' : '') + n.text.toUpperCase() + (n.into ? ' · INTO' : ''); }
    else if (n.kind === 'jump') { icon = '⤒'; txt = 'JUMP'; } else if (n.kind === 'dip') { icon = '⤓'; txt = 'DIP'; } else if (n.kind === 'water') { icon = '≈'; txt = 'WATER SPLASH'; } else if (n.kind === 'slip') { icon = '⚠'; txt = 'SLIPPY · ' + n.text.toUpperCase(); } else if (n.kind === 'feat') { icon = '⚠'; txt = n.text.toUpperCase(); } else { icon = '⚑'; txt = 'FINISH'; }
    this.car.noteT = 1.0; this.car.noteDir = n.kind === 'turn' ? n.dir : 0;
    I.textContent = n.kind === 'turn' ? (n.sev === 1 ? 'H' : n.sev) : ''; I.style.color = SEVC[n.sev]; T.textContent = txt; $('hNote').style.visibility = 'visible';
    { const g = $('hNoteC').getContext('2d'), col = SEVC[n.sev]; g.clearRect(0, 0, 64, 64); g.strokeStyle = g.fillStyle = col; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
      if (n.kind === 'turn') { const ang = [0, 2.95, 2.1, 1.57, 1.1, 0.7, 0.4][n.sev], R = 20, d = n.dir > 0 ? -1 : 1; g.save(); g.translate(32, 0); g.scale(d, 1); g.beginPath(); g.moveTo(-12, 60); g.lineTo(-12, 40); g.arc(-12 + R, 40, R, Math.PI, Math.PI + ang); g.stroke(); const ex = -12 + R + Math.cos(Math.PI + ang) * R, ey = 40 + Math.sin(Math.PI + ang) * R, ta = Math.PI + ang + Math.PI / 2; g.translate(ex, ey); g.rotate(ta); g.beginPath(); g.moveTo(11, 0); g.lineTo(-5, -10); g.lineTo(-5, 10); g.fill(); g.restore(); }
      else if (n.kind === 'jump' || n.kind === 'dip') { const u = n.kind === 'jump' ? 1 : -1; g.beginPath(); g.moveTo(32, 32 - 22 * u); g.lineTo(52, 32 + 2 * u); g.lineTo(12, 32 + 2 * u); g.fill(); g.fillRect(27, n.kind === 'jump' ? 30 : 12, 10, 24); }
      else if (n.kind === 'water') { g.lineWidth = 6; for (let q = 0; q < 3; q++) { g.beginPath(); for (let x = 8; x <= 56; x += 4) g.lineTo(x, 18 + q * 15 + Math.sin(x * 0.4) * 4); g.stroke(); } }
      else if (n.kind === 'slip' || n.kind === 'feat') { g.beginPath(); g.moveTo(32, 6); g.lineTo(60, 56); g.lineTo(4, 56); g.closePath(); g.stroke(); g.fillRect(29, 24, 6, 16); g.fillRect(29, 44, 6, 6); }
      else { for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a + b) % 2) g.fillRect(12 + a * 10, 12 + b * 10, 10, 10); g.fillRect(8, 8, 4, 52); } } const e = $('hNote'); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop');
    if (this.settings.voice && !this.cfg.demo) { try { const u = new SpeechSynthesisUtterance((n.caution ? 'caution, ' : '') + n.text + (n.into ? ', into' : '')); u.rate = 1.35; u.pitch = this.cfg.crew ? this.cfg.crew.pitch : 1; u.volume = 0.9 * this.settings.voiceVol * this.settings.volume; speechSynthesis.speak(u); } catch (e2) { /* no speech */ } }
  }
  updateCam(dt) {
    const st = this.st, cam = this.camera, tr = this.tr, sp = Math.abs(st.vf), m = this.car.mount, veh = this.cfg.veh; const sy = Math.sin(st.yaw), cy = Math.cos(st.yaw);
    this.shake *= Math.exp(-5 * dt); const rough = (!st.onRoad && !st.air ? 0.02 : 0.004) * Math.min(1, sp / 10), sh = (this.shake + rough) * (this.settings.shake ?? 1), jx = (Math.random() - 0.5) * sh, jy = (Math.random() - 0.5) * sh;
    let fov = 62 + Math.min(16, sp * 0.5) + (st.boosting ? 6 : 0); cam.up.set(0, 1, 0); cam.rotation.order = 'XYZ';
    const at = (lx, ly, lz) => cam.position.set(st.x + sy * lz + cy * lx + jx, st.y + ly + jy, st.z + cy * lz - sy * lx);
    const fwd = (dir, drop = 0) => cam.lookAt(cam.position.x + sy * 10 * dir, cam.position.y - Math.sin(st.pitch) * 10 * dir - drop, cam.position.z + cy * 10 * dir);
    if (Kit.CAMS.includes(CAMS[this.camMode]) && this.state !== 'finished' && !(this.state === 'countdown' && this.cd > 3.7) && !this.cfg.demo) { const C = { x: st.x, y: st.y, z: st.z, yaw: st.yaw, v: sp, L: Math.max(1.4, m.frontZ - m.rearZ), W: m.w }; const f = Kit.camera(CAMS[this.camMode], cam, C, dt, (x, z) => tr.gridH(x, z), (m2, lat) => { const i = clamp(Math.round((st.s + m2) / DS), 2, tr.n - 3), x = tr.px[i] - tr.tz[i] * lat, z = tr.pz[i] + tr.tx[i] * lat; return [x, Math.max(tr.gridH(x, z), Math.abs(lat) < tr.hw ? tr.h[i] : -1e9), z]; }); cam.position.x += jx; cam.position.y += jy; cam.fov += (f - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); return; }
    const eye = Math.min(1.5, m.roofed ? m.roofY - 0.55 : m.roofY + 0.35), md = this.camMode, name = CAMS[md];
    if (this.cfg.demo) { const t = performance.now() * 0.00012; cam.position.set(st.x + Math.sin(t) * 9, st.y + 3.2, st.z + Math.cos(t) * 9); cam.lookAt(st.x, st.y + 0.8, st.z); return; }
    if (this.state === 'finished' && this.slowT > 0) { const a = st.yaw + 2.6 - this.slowT * 0.8; cam.position.set(st.x + Math.sin(a) * 7, st.y + 2 + (2.3 - this.slowT) * 0.5, st.z + Math.cos(a) * 7); const gy = tr.gridH(cam.position.x, cam.position.z) + 0.7; if (cam.position.y < gy) cam.position.y = gy; cam.lookAt(st.x, st.y + 0.9, st.z); cam.fov = 48; cam.updateProjectionMatrix(); this.camInit = false; return; }
    if (this.state === 'countdown' && this.cd > 3.7) { const u = clamp((this.cd - 3.7) / 2.3, 0, 1), a = st.yaw + Math.PI + u * 2.6, r = 6 + u * 16; cam.position.set(st.x + Math.sin(a) * r, st.y + 2.2 + u * 9, st.z + Math.cos(a) * r); cam.lookAt(st.x, st.y + 1, st.z); cam.fov = 55; cam.updateProjectionMatrix(); this.camInit = false; return; }
    if (md <= 3 || name === 'Helicopter' || name === 'Drone lead') {
      const C = [[5.4, 2.1, 1.0], [9, 4.2, 0.6], [4.2, 1.05, 0.8], [7.5, 6.5, 0.2]][md] || (name === 'Helicopter' ? [22, 20, 0] : [-9, 2.4, 1.0]);
      const dist = C[0] + sp * 0.06 * Math.sign(C[0]);
      this.camYaw += wrapA(st.yaw - this.camYaw) * Math.min(1, dt * 5.5); const ya = this.camYaw + (this.look || 0) * 1.3;
      const tx = st.x - Math.sin(ya) * dist, tz = st.z - Math.cos(ya) * dist, ty = st.y + C[1];
      if (!this.camInit) { this.camPos.set(tx, ty, tz); this.camInit = true; this.camYaw = st.yaw; }
      const k = Math.min(1, dt * 9); this.camPos.x += (tx - this.camPos.x) * k; this.camPos.z += (tz - this.camPos.z) * k; this.camPos.y += (ty - this.camPos.y) * Math.min(1, dt * 5);
      const gy = tr.gridH(this.camPos.x, this.camPos.z) + 0.7; if (this.camPos.y < gy) this.camPos.y = gy;
      cam.position.set(this.camPos.x + jx, this.camPos.y + jy, this.camPos.z);
      if (C[0] < 0) cam.lookAt(st.x, st.y + 0.9, st.z); else cam.lookAt(st.x + sy * 3.5, st.y + C[2], st.z + cy * 3.5);
    }
    else if (name === 'Hood') { at(0, eye, 0.15); fwd(1); }
    else if (name === 'Driving seat') { at(veh.W * 0.22, eye, -0.2); fwd(1); fov += 6; }
    else if (name === 'Passenger seat') { at(-veh.W * 0.22, eye, -0.2); fwd(1); fov += 6; }
    else if (name === 'Bumper') { at(0, 0.42, m.frontZ + 0.15); fwd(1); fov += 8; }
    else if (name === 'Roof') { at(0, m.roofY + 0.55, -0.3); fwd(1, 1.2); }
    else if (name === 'Front wheel') { at(veh.W * 0.5 + 0.5, 0.38, veh.L * 0.5 - 1.1); fwd(1, 0.3); fov += 6; }
    else if (name === 'Rear wheel') { at(-veh.W * 0.5 - 0.55, 0.42, -veh.L * 0.5 - 1.2); fwd(1, 0.2); fov += 6; }
    else if (name === 'Rear view') { at(0, Math.max(0.8, m.rearY + 0.35), m.rearZ - 0.35); fwd(-1); }
    else if (name === 'Left side' || name === 'Right side') { at(name === 'Left side' ? 7 : -7, 1.5, 1.2); cam.lookAt(st.x + sy, st.y + 0.8, st.z + cy); fov = 50; }
    else if (name === 'Facing back') { at(0, eye + 0.15, m.frontZ + 1.6); cam.lookAt(st.x, st.y + eye - 0.1, st.z); fov = 55; }
    else if (name === 'Top-down') { cam.up.set(sy, 0, cy); cam.position.set(st.x + sy * 5, st.y + 30, st.z + cy * 5); cam.lookAt(st.x + sy * 5, st.y, st.z + cy * 5); fov = 55; }
    else if (name === 'Trackside TV') { const seg = Math.floor(st.s / 90), i = clamp(Math.floor((seg * 90 + 72) / DS), 2, tr.n - 3), sd = seg % 2 ? -1 : 1, lat = sd * (tr.hw + 5.5), x = tr.px[i] - tr.tz[i] * lat, z = tr.pz[i] + tr.tx[i] * lat;
      cam.position.set(x, tr.gridH(x, z) + 2.6 + (seg % 3), z); cam.lookAt(st.x, st.y + 0.8, st.z); const d = cam.position.distanceTo(this.car.root.position); fov = clamp(2 * Math.atan(5 / Math.max(3, d)) * 57.3, 9, 55); }
    else { this.camT += dt; const a = this.camT * 0.5; cam.position.set(st.x + Math.sin(a) * 8.5, st.y + 3, st.z + Math.cos(a) * 8.5); const gy = tr.gridH(cam.position.x, cam.position.z) + 0.8; if (cam.position.y < gy) cam.position.y = gy; cam.lookAt(st.x, st.y + 0.8, st.z); fov = 55; }
    if (name !== 'Trackside TV') fov += this.settings.fovAdd || 0;
    cam.fov += (fov - cam.fov) * Math.min(1, dt * (name === 'Trackside TV' ? 8 : 3)); cam.updateProjectionMatrix();
  }
  updateHud() {
    const st = this.st, tr = this.tr, mph = this.settings.units !== 'kmh';
    $('hTime').textContent = fmtTime(this.time + this.pen); $('hSpd').textContent = Math.round(Math.abs(st.vf) * (mph ? 2.237 : 3.6));
    const sf = SURF[st.surf]; $('hSurf').textContent = (sf ? sf.label : '').toUpperCase() + '  ·  ' + this.P.tire.name; $('hSurf').className = st.onRoad ? '' : 'off';
    { const g = $('hArc').getContext('2d'), a0 = Math.PI * 0.86, a1 = Math.PI * 2.14, tp = clamp(Math.abs(st.vf) / this.P.vtop, 0, 1.25) / 1.25; g.clearRect(0, 0, 220, 130); g.lineCap = 'round'; g.lineWidth = 7; g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(110, 118, 100, a0, a1); g.stroke();
      g.strokeStyle = st.boosting ? '#3aa8ff' : st.rpm > 0.9 ? '#ff3b30' : '#ffd400'; g.beginPath(); g.arc(110, 118, 100, a0, a0 + (a1 - a0) * tp); g.stroke(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(110, 118, 90, a0, a0 + (a1 - a0) * clamp(st.rpm, 0, 1)); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.5)'; for (let q = 0; q <= 10; q++) { const a = a0 + (a1 - a0) * q / 10; g.fillRect(110 + Math.cos(a) * 108 - 1, 118 + Math.sin(a) * 108 - 1, 3, 3); } }
    $('hSpd').style.color = Math.abs(st.vf) > this.P.vtop * 0.97 ? '#ff6259' : ''; $('hBoostW').classList.toggle('full', this.P.nitroCap > 0 && st.nitro >= this.P.nitroCap * 0.99); $('hBoostW').classList.toggle('empty', this.P.nitroCap > 0 && st.nitro < 0.1);
    $('hDmg').style.width = (st.damage * 100).toFixed(0) + '%'; $('hGear').textContent = st.reversing ? 'R' : st.gear + 1; $('hRpm').style.width = (st.rpm * 100).toFixed(0) + '%'; $('hRpm').style.background = st.rpm > 0.9 ? '#ff3b30' : '#ffd400';
    { const tt = st.tt, bt = st.bt; $('hTyre').style.width = (clamp(tt, 0, 1) * 100).toFixed(0) + '%'; $('hTyre').style.background = tt < 0.25 ? '#3aa8ff' : tt > 0.9 ? '#ff3b30' : tt > 0.4 && tt < 0.75 ? '#4cd964' : '#ffd400'; $('hBrk').style.width = (bt * 100).toFixed(0) + '%'; $('hBrk').style.background = bt > 0.8 ? '#ff3b30' : bt > 0.5 ? '#ff9b3d' : '#9aa0a6'; }
    if (this.P.nitroCap) { $('hTemp').style.width = Math.min(100, st.temp * 100).toFixed(0) + '%'; $('hTemp').style.background = st.hot ? '#ff3b30' : '#ff9b3d'; }
    const ps = $('hParts').children; for (let i = 0; i < 4; i++) { const d = i === 3 ? Math.max(st.dp[3], st.wear * 0.5) : st.dp[i]; ps[i].style.color = d > 0.5 ? '#ff3b30' : d > 0.15 ? '#ffb020' : 'rgba(255,255,255,.45)'; ps[i].className = d > 0.5 ? 'crit' : ''; } if (this.P.nitroCap) $('hBoost').style.width = (st.nitro / this.P.nitroCap * 100).toFixed(0) + '%';
    const f = clamp(st.s / tr.len, 0, 1); $('hProgF').style.width = (f * 100).toFixed(1) + '%'; $('hGrip').style.width = clamp((st.mu || 0) / 1.3 * 100, 0, 100).toFixed(0) + '%'; $('hGrip').style.background = (st.mu || 1) < 0.5 ? '#3aa8ff' : (st.mu || 1) < 0.75 ? '#ffb020' : '#4cd964';
    { const g = $('hProf').getContext('2d'); g.clearRect(0, 0, 520, 30); g.drawImage(this.profBase, 0, 0); const x = f * 520, y = 27 - (tr.h[clamp(st.hint, 0, tr.n - 1)] - this.profLo) / Math.max(4, this.profHi - this.profLo) * 24; g.fillStyle = '#ffd400'; g.beginPath(); g.arc(x, y, 4, 0, 6.3); g.fill(); }
    const g = $('hMap').getContext('2d'); g.clearRect(0, 0, 150, 230); g.drawImage(this.mapBase, 0, 0);
    const dot = (x, z, col, r) => { const [mx, my] = this.mapF(x, z); g.fillStyle = col; g.beginPath(); g.arc(mx, my, r, 0, 6.3); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1; g.stroke(); };
    if (this.cfg.mode === 'h2h') { let pos = 1; for (const r of this.rivals) { dot(r.st.x, r.st.z, '#' + new THREE.Color(r.cfg.crew.c1).getHexString(), 3.5); if ((r.finished ? 1e9 : r.st.s) > st.s) pos++; } $('hPos').innerHTML = `<b>${pos}</b>/${this.rivals.length + 1}`; if (pos !== this.lastPos) { this.lastPos = pos; const e = $('hPos'); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } }
    if (this.ghost && this.ghost.car.root.visible) dot(this.ghost.car.root.position.x, this.ghost.car.root.position.z, '#9fd8ff', 3);
    { const [mx, my] = this.mapF(st.x, st.z), [ax, ay] = this.mapF(st.x + Math.sin(st.yaw) * 10, st.z + Math.cos(st.yaw) * 10), a = Math.atan2(ay - my, ax - mx); g.save(); g.translate(mx, my); g.rotate(a); g.fillStyle = '#ffd400'; g.strokeStyle = '#000'; g.lineWidth = 1; g.beginPath(); g.moveTo(8, 0); g.lineTo(-5, 5); g.lineTo(-2, 0); g.lineTo(-5, -5); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  }
  loop(now) {
    const cap = this.settings.fpsCap; if (cap && !this.manual && now - (this.capT || 0) < 1000 / cap - 2 && now >= (this.capT || 0)) { this.raf = requestAnimationFrame(this.loop); return; } this.capT = now;
    if (this.settings.showFps && this.fpsEl) { this.fc = (this.fc || 0) + 1; if (now - (this.fcT || 0) > 500) { this.fpsEl.textContent = Math.round(this.fc * 1000 / (now - (this.fcT || now - 500))) + ' FPS'; this.fcT = now; this.fc = 0; } }
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000)); this.last = now; if (window.__dtLog) window.__dtLog.push(dt);
    if (this.state === 'showroom') { const sr = this.sr, w = innerWidth, h = innerHeight, tt = now * 0.001; sr.car.root.rotation.y += dt * 0.45; (sr.people || []).forEach((f, i) => { const U = f.userData; U.chest.scale.y = 1 + Math.sin(tt * 1.6 + i) * 0.02; U.head.rotation.y = Math.sin(tt * 0.5 + i * 2) * 0.4; if (i >= sr.car.figs.length && i % 2) U.armL.sh.rotation.x = -2.5 + Math.sin(tt * 6) * 0.25; }); const c = this.camera; c.fov = 40; c.setViewOffset(w, h, w * 0.2 * sr.side, 0, w, h); sr.zoom += (1 - sr.zoom) * Math.min(1, dt * 3); c.up.set(0, 1, 0); c.position.set(0, 1.7 * sr.zoom, 6.4 * sr.zoom); c.rotation.order = 'XYZ'; c.lookAt(0, 0.85, 0); this.renderer.render(sr.scene, c); return; }
    if (this.state === 'fly' && this.S) { const tr = this.tr, pe = this.input.pollPad(), any = Object.keys(this.input.edge).length || Object.keys(pe).some((k) => k !== 'g') || this.input.touch.gas || this.flyStop; this.flyT += dt; const path = (u) => { const i = clamp(Math.round(u * tr.finishI), 0, tr.n - 1); return [tr.px[i], tr.h[i], tr.pz[i]]; }; this.camera.fov = 60; this.camera.updateProjectionMatrix(); const done = Kit.fly(this.camera, this.flyT, path, tr.len, this.cfg.stage.name); this.S.update(dt, this.camera, { x: this.camera.position.x, y: this.camera.position.y - 14, z: this.camera.position.z }); if (this.frame++ % 6 === 0) this.cull(); this.draw(); this.input.edge = {}; if ((any && this.flyT > 0.4) || done) { this.flyStop = false; Kit.fly(null); const f = this.cfg.onFinish; this.unload(); f(); } return; }
    if (this.state === 'photo' && this.S) { const k = this.input.k, E = this.input.edge, pe = this.input.pollPad(), g = pe.g, p = this.ph, st = this.st, cam = this.camera, ax = g && Math.abs(g.axes[0]) > 0.2 ? g.axes[0] : 0, ay = g && Math.abs(g.axes[1]) > 0.2 ? g.axes[1] : 0, bt = (i) => g && g.buttons[i] ? g.buttons[i].value : 0;
      p.a += ((k.ArrowLeft || k.KeyA ? 1 : 0) - (k.ArrowRight || k.KeyD ? 1 : 0) - ax) * dt * 1.4; p.h = clamp(p.h + ((k.ArrowUp || k.KeyW ? 1 : 0) - (k.ArrowDown || k.KeyS ? 1 : 0) - ay) * dt * 4, 0.4, 40); p.r = clamp(p.r + ((k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0) + bt(6) - bt(7)) * dt * 7, 2.5, 70);
      cam.up.set(0, 1, 0); cam.position.set(st.x + Math.sin(p.a) * p.r, st.y + p.h, st.z + Math.cos(p.a) * p.r); const gy = this.tr.gridH(cam.position.x, cam.position.z) + 0.4; if (cam.position.y < gy) cam.position.y = gy; cam.lookAt(st.x, st.y + 0.8, st.z); cam.fov = 48; cam.updateProjectionMatrix(); 
      this.S.update(0, cam, this.car.root.position); this.draw();
      if (E.Enter || E.Space || pe[0]) this.canvas.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'StreetIllegalRally-photo.png'; a.click(); });
      if (E.Escape || E.KeyP || pe[1] || pe[9]) { this.phEl.style.display = 'none'; this.state = 'paused'; this.hud.style.display = 'block'; this.fxEl.style.display = 'block'; this.camInit = false; this.cfg.onPause(); }
      this.input.edge = {}; return; }
    if (this.state === 'paused' || this.state === 'idle' || !this.S) return;
    if (this.slowT > 0) this.slowT -= dt; this.tick(this.slowT > 0 ? dt * 0.35 : dt); if (this.S) { if (this.frame % 6 === 0) this.cull(); this.draw(); this.adapt(Math.min(100, now - (this.lastReal || now))); this.lastReal = now; }
    if (this.state === 'racing') { this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt; if (this.fpsT > 5) { if (this.fpsN / this.fpsT < 27 && !this.slowTold && this.onSlow && this.rs <= (this.Q.minRs || 0.5) + 0.01) { this.slowTold = true; this.onSlow(); } this.fpsN = this.fpsT = 0; } }
  }
  showroom(veh, setup, crew, side = 1) {
    cancelAnimationFrame(this.raf); if (this.S) { this.S.dispose(); this.S = null; } this.hud.style.display = 'none'; this.input.captureKeys = false; if (this.audio) this.audio.stopRace();
    if (!this.sr) { const sc = new THREE.Scene(); sc.background = new THREE.Color(0x14171a); sc.fog = new THREE.Fog(0x14171a, 12, 34);
      const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshStandardMaterial({ color: 0x232629, roughness: 0.6, metalness: 0.1, envMapIntensity: 0.12 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; sc.add(fl);
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.9, 2.97, 64), new THREE.MeshBasicMaterial({ color: 0xffd400 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; sc.add(ring);
      const key = new THREE.DirectionalLight(0xfff2e0, 3.2); key.position.set(4, 7, 5); key.castShadow = true; key.shadow.mapSize.setScalar(1024); const k = key.shadow.camera; k.left = k.bottom = -5; k.right = k.top = 5; sc.add(key);
      const rim = new THREE.DirectionalLight(0x88bbff, 1.6); rim.position.set(-5, 3, -5); sc.add(rim, new THREE.HemisphereLight(0xbfd0e0, 0x202428, 0.9));
      const sky = new Sky(); sky.scale.setScalar(1000); const u = sky.material.uniforms; u.turbidity.value = 8; u.rayleigh.value = 1.5; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8; u.sunPosition.value.set(0.4, 0.5, 0.6);
      const pm = new THREE.PMREMGenerator(this.renderer), tmp = new THREE.Scene(); tmp.add(sky); sc.environment = pm.fromScene(tmp, 0.04).texture; pm.dispose(); const tt = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.86, 0.07, 56), new THREE.MeshStandardMaterial({ color: 0x30343a, roughness: 0.3, metalness: 0.7, envMapIntensity: 0.6 })); tt.position.y = 0.035; tt.receiveShadow = true; const grid = new THREE.GridHelper(44, 44, 0x3a4048, 0x282c31); grid.position.y = 0.004;
      const wc = document.createElement('canvas'); wc.width = 8; wc.height = 128; const wg = wc.getContext('2d'), gr = wg.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#0c0e10'); gr.addColorStop(0.7, '#1c2126'); gr.addColorStop(1, '#2a3038'); wg.fillStyle = gr; wg.fillRect(0, 0, 8, 128); const wall = new THREE.Mesh(new THREE.PlaneGeometry(90, 18), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(wc), fog: false })); wall.position.set(0, 8.5, -15); sc.add(tt, grid, wall);
      this.sr = { scene: sc, car: null, side: 1, zoom: 1 }; }
    if (!this.sr.crewRim) { const cr = new THREE.PointLight(0xffffff, 9, 14, 1.4); cr.position.set(-3.5, 2.6, -2.5); const top = new THREE.SpotLight(0xfff4e0, 60, 14, 0.5, 0.7, 1.2); top.position.set(0, 7, 0.5); this.sr.scene.add(cr, top, top.target); this.sr.crewRim = cr; } this.sr.crewRim.color.setHex(crew ? crew.c1 : 0xffd400);
    const sr = this.sr; let rot = 0.6; if (sr.car) { rot = sr.car.root.rotation.y; sr.scene.remove(sr.car.root); sr.car.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    if (!sr.car || sr.vid !== veh.id) sr.zoom = 1.35; sr.vid = veh.id; sr.car = buildVehicle(veh, setup, crew, {}); sr.car.root.rotation.y = rot; sr.car.root.position.y = 0.07; sr.scene.add(sr.car.root); sr.side = side;
    for (const f of sr.people || []) sr.scene.remove(f); sr.people = [];
    this.renderer.shadowMap.enabled = true; this.renderer.toneMappingExposure = 0.55 * this.settings.brightness; this.state = 'showroom'; this.last = performance.now(); if (!this.manual) this.raf = requestAnimationFrame(this.loop);
  }
  draw() { const sm = this.renderer.shadowMap, ev = this.Q && this.Q.shEvery; if (ev && sm.enabled) { sm.autoUpdate = false; if (this.frame % ev === 0 || this.manual) sm.needsUpdate = true; } else sm.autoUpdate = true;
    if (this.usePost) this.composer.render(); else this.renderer.render(this.S.scene, this.camera); }
  // performance: hold the frame rate by trading resolution, checked about once a second
  adapt(ms) { if (this.manual || (this.state !== 'racing' && this.state !== 'countdown')) return; this.ftA += (Math.min(ms, 100) - this.ftA) * 0.12; this.rsT += ms / 1000; this.runT += ms / 1000; if (this.rsHold > 0) this.rsHold -= ms / 1000; if (this.rsT < 0.8) return; this.rsT = 0;
    const Q = this.Q, min = Q.minRs || 0.5; let rs = this.rs; if (this.ftA > 21 && rs > min) { rs = this.ftA > 40 ? min : Math.max(min, rs - (this.ftA > 28 ? 0.2 : 0.1)); this.rsHold = 20; } else if (this.ftA < 17.6 && rs < 1 && this.rsHold <= 0) { rs = Math.min(1, rs + 0.1); this.rsHold = 8; }
    if (this.ftA > 26 && this.rs <= min + 0.01) { this.slowAcc += 0.8; this.slowN = (this.slowN || 0) + 1; if (this.slowN >= 3 && this.settings.quality === 'auto') { this.slowN = 0; const i2 = TIERS.indexOf(tierOf(this.settings)); if (i2 > 0) { this.settings.autoTier = TIERS[i2 - 1]; this.applyLive(); if (this.onTier) this.onTier(); } } } else this.slowN = 0;
    if (rs !== this.rs) { this.rs = rs; this.resize(); this.ftA = 17; } }
  // switch detail tier in the middle of a stage: shadows, post-processing, draw distance, resolution
  // the detail tier with the player's own shadow and glow choices on top
  wantQ() { const s = this.settings, Q = Object.assign({}, QUALITY[tierOf(s)]); if (s.shadows === false) Q.shadows = false; if (s.glow === true) Q.post = true; if (s.glow === false) Q.post = false; return Q; }
  ensurePost() {
    if (!this.composer) { const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 }); const c = this.composer = new EffectComposer(this.renderer, rt);
      this.rp = new RenderPass(new THREE.Scene(), this.camera); this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.3, 0.6, 2.2); this.grade = new ShaderPass(GradeShader); c.addPass(this.rp); c.addPass(this.bloom); c.addPass(this.grade); c.addPass(new OutputPass()); }
  }
  // picture options, also in the middle of a paused stage
  applyVideo() {
    const s = this.settings, racing = this.S && this.state !== 'showroom', Q = this.Q;
    if (racing && Q) { const w = this.wantQ(); if (!!w.shadows !== !!Q.shadows || !!w.post !== !!Q.post) this.applyLive(); }
    this.renderer.toneMappingExposure = (racing ? this.expo || this.S.tod.exp : 0.55) * s.brightness; this.resize();
    if (!this.fpsEl) { this.fpsEl = document.createElement('div'); this.fpsEl.className = 'fps'; document.body.appendChild(this.fpsEl); } this.fpsEl.style.display = s.showFps ? '' : 'none';
    if (racing && this.state === 'paused') { this.camera.fov = 62 + (s.fovAdd || 0); this.camera.updateProjectionMatrix(); this.draw(); }
  }
  applyLive() { const Q = this.wantQ(), S = this.S; if (!S) return; this.Q = Q; if (Q.post) { this.ensurePost(); this.rp.scene = S.scene; this.grade.uniforms.con.value = S.night ? 1.0 : 1.08; this.grade.uniforms.vig.value = S.night ? 0.35 : 0.55; } this.usePost = !!Q.post && !!this.composer; const sh = !!Q.shadows; if (this.renderer.shadowMap.enabled !== sh) { this.renderer.shadowMap.enabled = sh; S.sun.castShadow = sh; S.scene.traverse(o => { if (o.material) { if (Array.isArray(o.material)) o.material.forEach(m => m.needsUpdate = true); else o.material.needsUpdate = true; } }); }
    if (Q.far) { S.scene.fog.far = Math.min(S.scene.fog.far, Q.far); S.scene.fog.near = Math.min(S.scene.fog.near, Q.far * 0.4); } this.rs = 1; this.ftA = 17; this.rsT = -1; this.resize(); }
  // draw distance: scenery chunks beyond it are skipped entirely
  cull() { const ch = this.chunks; if (!ch) return; const c = this.camera.position, dd = this.Q.dd || 650; for (let i = 0; i < ch.length; i++) { const o = ch[i], b = o.boundingSphere, dx = b.center.x - c.x, dz = b.center.z - c.z; o.visible = Math.sqrt(dx * dx + dz * dz) - b.radius < dd; } }
  autoTierStep() { const s = this.settings; if (s.quality !== 'auto' || this.runT < 15) return false; if (this.slowAcc / this.runT > 0.5) { const i = TIERS.indexOf(tierOf(s)); if (i > 0) { s.autoTier = TIERS[i - 1]; this.rs = 1; return true; } } return false; }
  // test helper: advance simulated time with the autopilot and render one frame
  debugAdvance(sec) { if (this.state === 'showroom') { this.loop(performance.now()); cancelAnimationFrame(this.raf); return; } this.autoDrive = true; const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { if (this.state === 'idle') break; this.tick(1 / 60); } this.cull(); this.draw(); }
}
