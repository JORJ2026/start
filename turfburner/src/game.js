function Mr(s) {
  let t = 2166136261;
  for (let e = 0; e < s.length; e++) ((t ^= s.charCodeAt(e)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
var Ge = class {
    constructor(t = 1) {
      this.s = t >>> 0 || 1;
    }
    next() {
      let t = (this.s += 1831565813);
      return ((t = Math.imul(t ^ (t >>> 15), t | 1)), (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
    }
    range(t, e) {
      return t + (e - t) * this.next();
    }
    int(t, e) {
      return Math.floor(this.range(t, e + 1));
    }
    pick(t) {
      return t[Math.floor(this.next() * t.length) % t.length];
    }
    chance(t) {
      return this.next() < t;
    }
    sign() {
      return this.next() < 0.5 ? -1 : 1;
    }
    weighted(t) {
      let e = 0;
      for (let i of t) e += i.w;
      let n = this.next() * e;
      for (let i of t) if (((n -= i.w), n <= 0)) return i.v;
      return t[t.length - 1].v;
    }
  },
  Jv = 0.5 * (Math.sqrt(3) - 1),
  br = (3 - Math.sqrt(3)) / 6,
  ah = [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ],
  wr = class {
    constructor(t = 1) {
      let e = new Ge(t),
        n = new Uint8Array(256);
      for (let i = 0; i < 256; i++) n[i] = i;
      for (let i = 255; i > 0; i--) {
        let r = Math.floor(e.next() * (i + 1)),
          a = n[i];
        ((n[i] = n[r]), (n[r] = a));
      }
      this.perm = new Uint8Array(512);
      for (let i = 0; i < 512; i++) this.perm[i] = n[i & 255];
    }
    noise(t, e) {
      let n = this.perm,
        i = (t + e) * Jv,
        r = Math.floor(t + i),
        a = Math.floor(e + i),
        o = (r + a) * br,
        l = t - (r - o),
        c = e - (a - o),
        h = l > c ? 1 : 0,
        u = l > c ? 0 : 1,
        d = l - h + br,
        f = c - u + br,
        m = l - 1 + 2 * br,
        x = c - 1 + 2 * br,
        p = r & 255,
        g = a & 255,
        v = 0,
        y = 0,
        _ = 0,
        T = 0.5 - l * l - c * c;
      if (T > 0) {
        let R = ah[n[p + n[g]] & 7];
        ((T *= T), (v = T * T * (R[0] * l + R[1] * c)));
      }
      let M = 0.5 - d * d - f * f;
      if (M > 0) {
        let R = ah[n[p + h + n[g + u]] & 7];
        ((M *= M), (y = M * M * (R[0] * d + R[1] * f)));
      }
      let A = 0.5 - m * m - x * x;
      if (A > 0) {
        let R = ah[n[p + 1 + n[g + 1]] & 7];
        ((A *= A), (_ = A * A * (R[0] * m + R[1] * x)));
      }
      return 70 * (v + y + _);
    }
    fbm(t, e, n = 5, i = 2, r = 0.5) {
      let a = 1,
        o = 1,
        l = 0,
        c = 0;
      for (let h = 0; h < n; h++) ((l += a * this.noise(t * o, e * o)), (c += a), (a *= r), (o *= i));
      return l / c;
    }
    ridged(t, e, n = 4) {
      let i = 1,
        r = 1,
        a = 0,
        o = 0;
      for (let l = 0; l < n; l++) ((a += i * (1 - Math.abs(this.noise(t * r, e * r)))), (o += i), (i *= 0.5), (r *= 2));
      return a / o;
    }
  },
  kt = (s, t, e) => (s < t ? t : s > e ? e : s),
  Se = (s, t, e) => s + (t - s) * e,
  dn = (s, t, e) => {
    let n = kt((e - s) / (t - s), 0, 1);
    return n * n * (3 - 2 * n);
  },
  tn = (s, t, e, n) => s + (t - s) * (1 - Math.exp(-e * n));
function Nd(s) {
  for (; s > Math.PI;) s -= 2 * Math.PI;
  for (; s < -Math.PI;) s += 2 * Math.PI;
  return s;
}
var Ka = class {
  constructor() {
    ((this.keys = new Set()),
      (this.pressed = new Set()),
      (this.touch = { steer: 0, throttle: 0, brake: 0, handbrake: !1, boost: !1 }),
      (this.state = { steer: 0, throttle: 0, brake: 0, handbrake: !1, boost: !1 }),
      (this._steer = 0),
      (this.assist = 1),
      addEventListener('keydown', (t) => {
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(t.key) && t.preventDefault();
        let e = t.key.length === 1 ? t.key.toLowerCase() : t.key;
        (this.keys.has(e) || this.pressed.add(e), this.keys.add(e));
      }),
      addEventListener('keyup', (t) => {
        let e = t.key.length === 1 ? t.key.toLowerCase() : t.key;
        this.keys.delete(e);
      }),
      addEventListener('blur', () => this.keys.clear()),
      (this.padPrev = {}),
      (this.navT = { ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0 }),
      (this.padName = ''));
  }
  rumble(t = 0.5, e = 0.5, n = 150) {
    let i = this.pad();
    if (i)
      try {
        i.vibrationActuator && i.vibrationActuator.playEffect
          ? i.vibrationActuator.playEffect('dual-rumble', { duration: n, strongMagnitude: Math.min(1, t), weakMagnitude: Math.min(1, e) })
          : i.hapticActuators && i.hapticActuators[0] && i.hapticActuators[0].pulse(Math.min(1, t), n);
      } catch {}
  }
  wasPressed(...t) {
    for (let e of t) if (this.pressed.has(e)) return !0;
    return !1;
  }
  endFrame() {
    this.pressed.clear();
  }
  pad() {
    let t = navigator.getGamepads ? navigator.getGamepads() : [];
    for (let e of t) if (e && e.connected) return e;
    return null;
  }
  update(t) {
    let e = this.keys,
      n = this.state,
      i = e.has('ArrowLeft') || e.has('a'),
      r = e.has('ArrowRight') || e.has('d'),
      a = e.has('ArrowUp') || e.has('w') ? 1 : 0,
      o = e.has('ArrowDown') || e.has('s') ? 1 : 0,
      l = e.has(' '),
      c = e.has('Shift') || e.has('n'),
      h = (r ? 1 : 0) - (i ? 1 : 0),
      u = h === 0 ? 7 : Math.sign(h) !== Math.sign(this._steer) && this._steer !== 0 ? 9 : 3.6;
    this._steer += kt(h - this._steer, -u * t, u * t);
    let d = this._steer,
      f = this.pad();
    if (f) {
      let x = f.axes[0] || 0;
      Math.abs(x) > 0.08 && (d = Math.sign(x) * ((Math.abs(x) - 0.08) / 0.92) ** 1.4);
      let p = f.buttons[7]?.value || 0,
        g = f.buttons[6]?.value || 0;
      ((a = Math.max(a, p)),
        (o = Math.max(o, g)),
        (l = l || !!f.buttons[0]?.pressed || !!f.buttons[5]?.pressed),
        (c = c || !!f.buttons[4]?.pressed),
        (this.padName = f.id));
      let v = f.axes[0] || 0,
        y = f.axes[1] || 0,
        _ = { ArrowLeft: v < -0.6 || !!f.buttons[14]?.pressed, ArrowRight: v > 0.6 || !!f.buttons[15]?.pressed, ArrowUp: y < -0.6 || !!f.buttons[12]?.pressed, ArrowDown: y > 0.6 || !!f.buttons[13]?.pressed };
      for (let [M, A] of Object.entries(_)) A ? (this.navT[M] <= 0 ? (this.pressed.add(M), (this.navT[M] = this.navT[M] < 0 ? 0.12 : 0.4)) : (this.navT[M] -= t)) : (this.navT[M] = -1e-9);
      let T = { 8: 'c', 3: 'c', 2: 'r', 10: 'horn', 11: 'horn' };
      for (let [M, A] of Object.entries(T)) {
        let R = !!f.buttons[M]?.pressed;
        (R && !this.padPrev[M] && this.pressed.add(A), (this.padPrev[M] = R));
      }
    }
    let m = this.touch;
    return (
      m.active && ((d = m.steer), (a = Math.max(a, m.throttle)), (o = Math.max(o, m.brake)), (l = l || m.handbrake), (c = c || m.boost)),
      (n.steer = kt(d, -1, 1)),
      (n.throttle = a),
      (n.brake = o),
      (n.handbrake = l),
      (n.boost = c),
      n
    );
  }
};
var Fd = {
    electric: { kind: 'electric' },
    mower: { idle: 26, max: 66, wave: 'sawtooth', drive: 3, lp: [220, 700], gain: 0.2, sub: 0.7, blades: !0 },
    kart: { idle: 38, max: 150, wave: 'sawtooth', drive: 2.4, lp: [380, 1300], gain: 0.15, sub: 0.5 },
    quad: { idle: 30, max: 120, wave: 'sawtooth', drive: 2.6, lp: [320, 1100], gain: 0.17, sub: 0.6 },
    utv: { idle: 28, max: 108, wave: 'sawtooth', drive: 2.4, lp: [300, 1e3], gain: 0.17, sub: 0.65 },
    buggy: { idle: 22, max: 92, wave: 'sawtooth', drive: 2.4, lp: [280, 950], gain: 0.17, sub: 0.7 },
    tuktuk: { idle: 34, max: 112, wave: 'sawtooth', drive: 3, lp: [320, 1100], gain: 0.15, sub: 0.45 },
    kei: { idle: 30, max: 108, wave: 'sawtooth', drive: 2.2, lp: [300, 1e3], gain: 0.16, sub: 0.6 },
    monster: { idle: 17, max: 70, wave: 'sawtooth', drive: 3, lp: [200, 800], gain: 0.22, sub: 0.9 },
  },
  Kv = {
    Gravel: [2600, 0.7, 1],
    Dirt: [1800, 0.7, 0.8],
    'Red Dirt': [1900, 0.7, 0.8],
    Sand: [1300, 0.6, 0.7],
    Snow: [700, 0.8, 0.6],
    'Deep Snow': [600, 0.8, 0.8],
    Tarmac: [900, 0.5, 0.25],
    Fairway: [1500, 0.6, 0.45],
    Grass: [1600, 0.6, 0.6],
    Heather: [1500, 0.6, 0.7],
    Lawn: [1600, 0.6, 0.55],
    Savanna: [1700, 0.6, 0.7],
    Undergrowth: [1400, 0.6, 0.75],
  },
  oh = ['engine', 'road', 'ambient', 'effects', 'menu'],
  ja = class {
    constructor() {
      ((this.ctx = null), (this.vol = 0.8), (this.mix = { engine: 0.7, road: 0.8, ambient: 0.8, effects: 0.8, menu: 0.6 }), (this.muted = !1), (this.bus = {}), (this.musicVol = 0.4), (this.on = !0));
    }
    ensure() {
      if (this.ctx) return (this.ctx.state === 'suspended' && this.ctx.resume(), !0);
      let t = window.AudioContext || window.webkitAudioContext;
      if (!t) return !1;
      ((this.ctx = new t()), (this.master = this.ctx.createGain()), (this.master.gain.value = this.muted ? 0 : this.vol), this.master.connect(this.ctx.destination));
      for (let r of oh) {
        let a = (this.bus[r] = this.ctx.createGain());
        ((a.gain.value = this.mix[r]), a.connect(this.master));
      }
      let e = this.ctx.sampleRate * 2,
        n = this.ctx.createBuffer(1, e, this.ctx.sampleRate),
        i = n.getChannelData(0);
      for (let r = 0; r < e; r++) i[r] = Math.random() * 2 - 1;
      return ((this.noiseBuf = n), !0);
    }
    setVolume(t) {
      ((this.vol = t), this.master && (this.master.gain.value = this.muted ? 0 : t));
    }
    setMuted(t) {
      ((this.muted = !!t), this.setVolume(this.vol));
    }
    setMix(t, e) {
      ((this.mix[t] = e), this._applyMix());
    }
    applySettings(t) {
      for (let e of oh) this.mix[e] = t['vol_' + e] ?? this.mix[e];
      ((this.muted = !!t.mute), this.setVolume(t.volume), this._applyMix());
    }
    _applyMix() {
      if (!this.ctx) return;
      let t = this.ctx.currentTime;
      for (let e of oh) this.bus[e].gain.setTargetAtTime(this.hushed && e !== 'menu' && e !== this.loud ? 0 : this.mix[e], t, 0.03);
    }
    hush(t) {
      ((this.hushed = t), (this.loud = null), clearInterval(this._pv), (this._pv = null), this._applyMix());
    }
    preview(t, e) {
      if (!this.ensure()) return;
      if (t === 'effects') {
        ((this.loud = 'effects'), this._applyMix(), this.impact(6));
        return;
      }
      if (t === 'menu') {
        this.click();
        return;
      }
      if (t !== 'engine' && t !== 'road') return;
      let n = !this.e;
      (n && this.startEngine(e), n ? (this._pvOwn = !0) : this._pv || (this._pvOwn = !1), (this.loud = t), this.hushed || ((this._pvHush = !0), (this.hushed = !0)), this._applyMix());
      let i = 0;
      (clearInterval(this._pv),
        (this._pv = setInterval(() => {
          i += 0.05;
          let r = i < 1.6 ? i / 1.6 : Math.max(0, 1 - (i - 1.6) / 0.7);
          (this.updateEngine({ rpm: r, throttle: i < 1.6 ? 0.9 : 0.1, speed: r * 24, slide: 0, wheelspin: 0, surface: { name: 'Gravel' }, air: !1, boost: !1, offroad: !1, brake: 0 }), i > 2.3 && this.stopPreview());
        }, 50)));
    }
    stopPreview() {
      (clearInterval(this._pv), (this._pv = null), (this.loud = null), this._pvHush && ((this._pvHush = !1), (this.hushed = !1)), this._pvOwn && ((this._pvOwn = !1), this.stopEngine()), this._applyMix());
    }
    _noise(t, e, n, i = 'road') {
      let r = this.ctx,
        a = r.createBufferSource();
      ((a.buffer = this.noiseBuf), (a.loop = !0));
      let o = r.createBiquadFilter();
      ((o.type = t), (o.frequency.value = e), (o.Q.value = n));
      let l = r.createGain();
      return ((l.gain.value = 0), a.connect(o), o.connect(l), l.connect(this.bus[i]), a.start(), { src: a, flt: o, g: l });
    }
    startEngine(t) {
      if (!this.ensure()) return;
      this.stopEngine();
      let e = this.ctx,
        n = Fd[t.engine] || Fd.quad;
      this.P = n;
      let i = (this.e = { nodes: [] });
      if (n.kind === 'electric') {
        ((i.o1 = e.createOscillator()),
          (i.o1.type = 'sawtooth'),
          (i.o2 = e.createOscillator()),
          (i.o2.type = 'triangle'),
          (i.o2.detune.value = 9),
          (i.o3 = e.createOscillator()),
          (i.o3.type = 'sine'),
          (i.lp = e.createBiquadFilter()),
          (i.lp.type = 'lowpass'),
          (i.lp.Q.value = 0.5),
          (i.lp.frequency.value = 300),
          (i.g = e.createGain()),
          (i.g.gain.value = 0));
        let r = e.createGain(),
          a = e.createGain(),
          o = e.createGain();
        ((r.gain.value = 0.35), (a.gain.value = 0.6), (o.gain.value = 0.7), i.o1.connect(r), i.o2.connect(a), i.o3.connect(o));
        for (let l of [r, a, o]) l.connect(i.lp);
        (i.lp.connect(i.g), i.g.connect(this.bus.engine), i.o1.start(), i.o2.start(), i.o3.start(), i.nodes.push(i.o1, i.o2, i.o3), (i.hum = this._noise('lowpass', 260, 0.5, 'engine')));
      } else {
        ((i.o1 = e.createOscillator()), (i.o1.type = n.wave), (i.o2 = e.createOscillator()), (i.o2.type = 'sine'), (i.o3 = e.createOscillator()), (i.o3.type = 'triangle'));
        let r = e.createWaveShaper(),
          a = new Float32Array(1024);
        for (let c = 0; c < 1024; c++) {
          let h = c / 512 - 1;
          a[c] = Math.tanh(h * n.drive);
        }
        ((r.curve = a), (i.lp = e.createBiquadFilter()), (i.lp.type = 'lowpass'), (i.lp.Q.value = 0.6), (i.g = e.createGain()), (i.g.gain.value = 0));
        let o = e.createGain();
        o.gain.value = n.sub;
        let l = e.createGain();
        if (
          ((l.gain.value = 0.25),
          i.o1.connect(r),
          i.o2.connect(o),
          o.connect(r),
          i.o3.connect(l),
          l.connect(r),
          r.connect(i.lp),
          i.lp.connect(i.g),
          i.g.connect(this.bus.engine),
          i.o1.start(),
          i.o2.start(),
          i.o3.start(),
          i.nodes.push(i.o1, i.o2, i.o3),
          n.blades)
        ) {
          ((i.bl = e.createOscillator()), (i.bl.type = 'sawtooth'), (i.bl.frequency.value = 92));
          let c = e.createBiquadFilter();
          ((c.type = 'bandpass'),
            (c.frequency.value = 300),
            (c.Q.value = 1),
            (i.bg = e.createGain()),
            (i.bg.gain.value = 0.02),
            i.bl.connect(c),
            c.connect(i.bg),
            i.bg.connect(this.bus.engine),
            i.bl.start(),
            i.nodes.push(i.bl));
        }
      }
      ((i.surf = this._noise('bandpass', 2e3, 0.7)), (i.skid = this._noise('bandpass', 950, 1.2)), (i.wind = this._noise('lowpass', 500, 0.5)));
    }
    setSurfaceSounds(t, e) {
      if (!this.ctx) return;
      for (let i of ['rain', 'rainB', 'gale'])
        if (this[i]) {
          try {
            this[i].src.stop();
          } catch {}
          this[i] = null;
        }
      let n = (i) => {
        if (!i || !i.precip) return null;
        let r =
          i.precip === 'rain'
            ? this._noise('highpass', 2500, 0.3, 'ambient')
            : i.precip === 'hail'
              ? this._noise('bandpass', 5200, 3, 'ambient')
              : i.precip === 'sand'
                ? this._noise('bandpass', 900, 0.7, 'ambient')
                : this._noise('lowpass', 700, 0.5, 'ambient');
        return ((r.base = (i.precip === 'rain' ? 0.05 : i.precip === 'hail' ? 0.09 : i.precip === 'sand' ? 0.08 : 0.03) * (i.rate || 1)), (r.g.gain.value = r.base), r);
      };
      ((this.rain = n(t)), (this.rainB = n(e)), this.rainB && (this.rainB.g.gain.value = 0), (t.wind || e?.wind) && ((this.gale = this._noise('bandpass', 420, 0.9, 'ambient')), (this.gale.g.gain.value = 0)));
    }
    setWeatherMix(t, e) {
      if (!this.ctx) return;
      let n = this.ctx.currentTime;
      (this.rain && this.rain.g.gain.setTargetAtTime(this.rain.base * (1 - t), n, 0.3),
        this.rainB && this.rainB.g.gain.setTargetAtTime(this.rainB.base * t, n, 0.3),
        this.gale && (this.gale.g.gain.setTargetAtTime(e * 0.09, n, 0.2), this.gale.flt.frequency.setTargetAtTime(300 + e * 500, n, 0.3)));
    }
    updateEngine(t) {
      if (!this.e || !this.ctx) return;
      let e = this.e,
        n = this.P,
        i = this.ctx.currentTime,
        r = 0.06;
      if (n.kind === 'electric') {
        let c = (60 + 150 * (1 - Math.exp(-t.speed / 16))) * (t.boost ? 1.12 : 1);
        (e.o1.frequency.setTargetAtTime(c, i, r),
          e.o2.frequency.setTargetAtTime(c, i, r),
          e.o3.frequency.setTargetAtTime(c * 0.5, i, r),
          e.lp.frequency.setTargetAtTime(260 + t.throttle * 260 + Math.min(180, t.speed * 6), i, r),
          e.g.gain.setTargetAtTime(0.05 + t.throttle * 0.1 + Math.min(0.06, t.speed * 0.003) + (t.boost ? 0.04 : 0), i, r),
          e.hum.g.gain.setTargetAtTime(0.02 + t.throttle * 0.03, i, r));
      } else {
        let c = n.idle + (n.max - n.idle) * Math.min(1.1, t.rpm) + (t.boost ? 8 : 0);
        (e.o1.frequency.setTargetAtTime(c, i, r),
          e.o2.frequency.setTargetAtTime(c * 0.5, i, r),
          e.o3.frequency.setTargetAtTime(c * 1.5, i, r),
          e.lp.frequency.setTargetAtTime(n.lp[0] + (n.lp[1] - n.lp[0]) * (0.3 * t.rpm + 0.7 * t.throttle), i, r),
          e.g.gain.setTargetAtTime(n.gain * (0.35 + 0.65 * t.throttle) * (t.air ? 1.1 : 1), i, r),
          e.bg && e.bg.gain.setTargetAtTime(0.012 + Math.min(0.03, t.speed * 0.002) * (t.offroad ? 2 : 1), i, r));
      }
      let a = Kv[t.surface?.name] || [1500, 0.6, 0.6];
      (e.surf.flt.frequency.setTargetAtTime(a[0], i, 0.1), e.surf.g.gain.setTargetAtTime(t.air ? 0 : Math.min(0.22, t.speed * 0.012) * a[2], i, 0.08));
      let o = t.surface?.name === 'Tarmac' && t.brake > 0.7 && t.speed > 8 ? 0.06 : 0,
        l = t.air ? 0 : Math.min(0.2, Math.max(0, t.slide - 0.08) * 0.5 + t.wheelspin * 0.06 + o) * (t.surface?.name === 'Tarmac' ? 1 : 0.5);
      (e.skid.flt.frequency.setTargetAtTime(t.surface?.name === 'Tarmac' ? 950 : 700, i, 0.1), e.skid.g.gain.setTargetAtTime(l, i, 0.05), e.wind.g.gain.setTargetAtTime(Math.min(0.12, t.speed * t.speed * 12e-5), i, 0.1));
    }
    stopEngine() {
      if (!this.e) return;
      let t = this.e;
      try {
        t.nodes.forEach((e) => e.stop());
        for (let e of [t.surf, t.skid, t.wind, t.hum]) e && e.src.stop();
      } catch {}
      this.e = null;
      for (let e of ['rain', 'rainB', 'gale'])
        if (this[e]) {
          try {
            this[e].src.stop();
          } catch {}
          this[e] = null;
        }
    }
    _burst(t, e, n, i = 'lowpass', r = 'effects') {
      if (!this.ensure()) return;
      let a = this.ctx,
        o = a.createBufferSource();
      o.buffer = this.noiseBuf;
      let l = a.createBiquadFilter();
      ((l.type = i), (l.frequency.value = e));
      let c = a.createGain(),
        h = a.currentTime;
      (c.gain.setValueAtTime(n, h), c.gain.exponentialRampToValueAtTime(1e-4, h + t), o.connect(l), l.connect(c), c.connect(this.bus[r]), o.start(h, Math.random()), o.stop(h + t + 0.05));
    }
    _thump(t, e, n, i = 'effects') {
      let r = this.ctx,
        a = r.createOscillator(),
        o = r.createGain(),
        l = r.currentTime;
      (a.frequency.setValueAtTime(t, l),
        a.frequency.exponentialRampToValueAtTime(t * 0.4, l + e),
        o.gain.setValueAtTime(n, l),
        o.gain.exponentialRampToValueAtTime(1e-4, l + e),
        a.connect(o),
        o.connect(this.bus[i]),
        a.start(l),
        a.stop(l + e + 0.05));
    }
    impact(t) {
      if (!this.ensure()) return;
      let e = Math.min(0.9, t * 0.08);
      (this._burst(0.35, 1400, e), this._thump(90, 0.3, e * 0.8));
    }
    thud(t) {
      this.ensure() && this._thump(70, 0.18, Math.min(0.4, t * 0.06));
    }
    soft(t) {
      this._burst(0.4, 700, Math.min(0.4, t * 0.06));
    }
    beep(t = 660, e = 0.12, n = 'effects') {
      if (!this.ensure()) return;
      let i = this.ctx,
        r = i.createOscillator(),
        a = i.createGain(),
        o = i.currentTime;
      ((r.type = 'square'), (r.frequency.value = t), a.gain.setValueAtTime(0.12, o), a.gain.exponentialRampToValueAtTime(1e-4, o + e), r.connect(a), a.connect(this.bus[n]), r.start(o), r.stop(o + e + 0.02));
    }
    click() {
      this.beep(620, 0.03, 'menu');
    }
    startAmbient(t, e) {
      if (!this.ensure()) return;
      this.stopAmbient();
      let n = ['scotland', 'florida', 'japan', 'italy', 'ireland', 'canada', 'brazil', 'switzerland', 'norway', 'mexico'].includes(t),
        i = !!e.night,
        r = ['kenya', 'florida', 'australia', 'brazil', 'mexico', 'egypt'].includes(t),
        a = (this.amb = { iv: [] });
      ((a.wind = this._noise('lowpass', 380, 0.6, 'ambient')), (a.wind.g.gain.value = ['iceland', 'egypt', 'sweden', 'norway', 'scotland'].includes(t) ? 0.05 : 0.025));
      let o = () => {
          let c = 2400 + Math.random() * 1800,
            h = 2 + Math.floor(Math.random() * 4);
          for (let u = 0; u < h; u++) this._tone('sine', c, c * (0.8 + Math.random() * 0.4), 0.07, 0.025, u * 0.11, 'ambient');
        },
        l = () => {
          for (let c = 0; c < 6; c++) this._tone('sine', 4300, 4300, 0.03, 0.012, c * 0.06, 'ambient');
        };
      (n &&
        !i &&
        !e.precip &&
        a.iv.push(
          setInterval(() => {
            this.ctx.state === 'running' && Math.random() < 0.55 && o();
          }, 1300),
        ),
        (i || (r && !e.precip)) &&
          a.iv.push(
            setInterval(
              () => {
                this.ctx.state === 'running' && l();
              },
              i ? 700 : 1600,
            ),
          ));
    }
    stopAmbient() {
      if (this.amb) {
        this.amb.iv.forEach(clearInterval);
        try {
          this.amb.wind.src.stop();
        } catch {}
        this.amb = null;
      }
    }
    splash(t) {
      this.ensure() && this._burst(t === 'ice' ? 0.15 : 0.45, t === 'mud' ? 600 : t === 'ice' ? 3e3 : 1400, 0.3);
    }
    rumble() {
      if (this.ensure()) for (let t = 0; t < 8; t++) this._tone('square', 70, 60, 0.03, 0.12, t * 0.035);
    }
    cheer() {
      if (!this.ensure()) return;
      let t = this.ctx,
        e = t.createBufferSource();
      e.buffer = this.noiseBuf;
      let n = t.createBiquadFilter();
      ((n.type = 'bandpass'), (n.frequency.value = 1100), (n.Q.value = 0.8));
      let i = t.createGain(),
        r = t.currentTime;
      (i.gain.setValueAtTime(1e-4, r), i.gain.linearRampToValueAtTime(0.22, r + 0.3), i.gain.linearRampToValueAtTime(1e-4, r + 2.2), e.connect(n), n.connect(i), i.connect(this.bus.effects), e.start(r), e.stop(r + 2.3));
      for (let a = 0; a < 4; a++) this._tone('sine', 900 + Math.random() * 500, 1300, 0.25, 0.015, 0.2 + a * 0.3);
    }
    thunder() {
      this.ensure() && (this._burst(2.5, 180, 0.6, 'lowpass', 'ambient'), this._thump(40, 1.8, 0.4, 'ambient'));
    }
    _tone(t, e, n, i, r, a = 0, o = 'effects') {
      let l = this.ctx,
        c = l.createOscillator(),
        h = l.createGain(),
        u = l.currentTime + a;
      ((c.type = t),
        c.frequency.setValueAtTime(e, u),
        n !== e && c.frequency.linearRampToValueAtTime(n, u + i),
        h.gain.setValueAtTime(1e-4, u),
        h.gain.linearRampToValueAtTime(r, u + 0.015),
        h.gain.setValueAtTime(r, u + i - 0.03),
        h.gain.linearRampToValueAtTime(1e-4, u + i),
        c.connect(h),
        h.connect(this.bus[o]),
        c.start(u),
        c.stop(u + i + 0.02));
    }
    horn(t = 'beep') {
      if (!this.ensure() || (this._hornT && this.ctx.currentTime < this._hornT)) return;
      let e =
          {
            beep: [
              ['square', 880, 0.12, 0],
              ['square', 880, 0.12, 0.16],
            ],
            toot: [
              ['square', 520, 0.18, 0],
              ['square', 620, 0.22, 0.2],
            ],
            honk: [
              ['sawtooth', 400, 0.4, 0],
              ['sawtooth', 500, 0.4, 0],
            ],
            truck: [
              ['sawtooth', 165, 0.8, 0],
              ['sawtooth', 208, 0.8, 0],
              ['square', 247, 0.8, 0],
            ],
            duck: [
              ['square', 700, 0.12, 0],
              ['square', 560, 0.14, 0.14],
            ],
            tune: [
              ['square', 523, 0.12, 0],
              ['square', 659, 0.12, 0.14],
              ['square', 784, 0.12, 0.28],
              ['square', 1047, 0.25, 0.42],
            ],
          }[t] || [],
        n = 0;
      for (let [i, r, a, o] of e) (this._tone(i, r, t === 'duck' ? r * 0.8 : r, a, 0.09, o), (n = Math.max(n, o + a)));
      this._hornT = this.ctx.currentTime + n;
    }
    shift() {
      if (!(!this.ensure() || !this.e) && (this._burst(0.06, 900, 0.05, 'bandpass', 'engine'), this.e.g)) {
        let t = this.ctx.currentTime;
        (this.e.g.gain.cancelScheduledValues(t), this.e.g.gain.setValueAtTime(0.02, t));
      }
    }
    backfire() {
      this.ensure() && (this._burst(0.12, 900, 0.35, 'lowpass', 'engine'), this._thump(60, 0.12, 0.3, 'engine'));
    }
    limiter() {
      if (!this.ensure() || !this.e || !this.e.g) return;
      let t = this.ctx.currentTime;
      this.e.g.gain.setValueAtTime(0.03, t);
    }
    whoosh() {
      if (!this.ensure()) return;
      let t = this.ctx,
        e = t.createBufferSource();
      e.buffer = this.noiseBuf;
      let n = t.createBiquadFilter();
      ((n.type = 'bandpass'), (n.Q.value = 2));
      let i = t.createGain(),
        r = t.currentTime;
      (n.frequency.setValueAtTime(400, r),
        n.frequency.exponentialRampToValueAtTime(3500, r + 0.6),
        i.gain.setValueAtTime(1e-4, r),
        i.gain.linearRampToValueAtTime(0.25, r + 0.15),
        i.gain.exponentialRampToValueAtTime(1e-4, r + 0.8),
        e.connect(n),
        n.connect(i),
        i.connect(this.bus.effects),
        e.start(r),
        e.stop(r + 0.85));
    }
    cash() {
      (this.beep(880, 0.07, 'menu'), setTimeout(() => this.beep(1175, 0.1, 'menu'), 70));
    }
  };
var On = [
    { id: 'cart', name: 'Golf Carts', cup: 'Cart Cup', icon: '\u26F3' },
    { id: 'mower', name: 'Riding Mowers', cup: 'Mower Masters', icon: '\u{1F331}' },
    { id: 'kart', name: 'Go-Karts', cup: 'Kart Klash', icon: '\u{1F3C1}' },
    { id: 'atv', name: 'Four-Wheelers', cup: 'Quad Squad', icon: '\u{1F6DE}' },
    { id: 'utv', name: 'Side-by-Sides', cup: 'SxS Showdown', icon: '\u{1F699}' },
    { id: 'buggy', name: 'Dune Buggies', cup: 'Buggy Bash', icon: '\u{1F3DC}\uFE0F' },
    { id: 'tuktuk', name: 'Tuk-Tuks', cup: 'Tuk-Tuk Trophy', icon: '\u{1F6FA}' },
    { id: 'kei', name: 'Kei Mini-Trucks', cup: 'Kei Truck Classic', icon: '\u{1F6FB}' },
    { id: 'scooter', name: 'Mobility Scooters', cup: 'Mobility Grand Prix', icon: '\u{1F9BD}' },
    { id: 'monster', name: 'Mini Monster Trucks', cup: "Lil' Monster Jam", icon: '\u{1F69A}' },
  ],
  Gs = [
    {
      id: 'fairway',
      cls: 'cart',
      name: 'Fairway Classic',
      price: 0,
      desc: 'The clubhouse favourite. Quiet electric torque, light and nimble on gravel.',
      mass: 420,
      length: 2.4,
      width: 1.2,
      wheelbase: 1.66,
      cgH: 0.55,
      wheelR: 0.26,
      top: 74,
      power: 3.56,
      grip: 1,
      steer: 0.62,
      drive: 'RWD',
      brake: 7.5,
      durability: 1,
      engine: 'electric',
      gears: 1,
      boost: 'regen',
      front: 0.44,
      colors: { body: '#f3f1ea', accent: '#1c8a3a', seat: '#2a2a2a', roof: '#f3f1ea' },
      model: { kind: 'cart' },
    },
    {
      id: 'caddyking',
      cls: 'cart',
      name: 'Caddy King 4x4',
      price: 9e3,
      desc: 'Lifted utility cart with all-wheel drive and knobby tyres. Shrugs off the rough.',
      mass: 520,
      length: 2.7,
      width: 1.3,
      wheelbase: 1.85,
      cgH: 0.72,
      wheelR: 0.34,
      top: 70,
      power: 3.45,
      grip: 1.05,
      steer: 0.58,
      drive: 'AWD',
      brake: 7.2,
      durability: 1.3,
      engine: 'electric',
      gears: 1,
      boost: 'regen',
      front: 0.46,
      offroad: !0,
      colors: { body: '#2f4f2a', accent: '#d8b420', seat: '#1a1a1a', roof: '#1a1a1a' },
      model: { kind: 'cart', lifted: !0, bed: !0 },
    },
    {
      id: 'yardhog',
      cls: 'mower',
      name: 'Yard Hog 42',
      price: 0,
      desc: 'Classic lawn tractor with a 42" deck. Fills its Mulch Boost cutting grass off-line.',
      mass: 260,
      length: 2,
      width: 1.1,
      wheelbase: 1.2,
      cgH: 0.55,
      wheelR: 0.34,
      wheelRF: 0.22,
      top: 64,
      power: 3.45,
      grip: 0.98,
      steer: 0.68,
      drive: 'RWD',
      brake: 6.8,
      durability: 0.95,
      engine: 'mower',
      gears: 3,
      boost: 'mulch',
      front: 0.4,
      colors: { body: '#d2372a', accent: '#f2c230', seat: '#1a1a1a' },
      model: { kind: 'mower' },
    },
    {
      id: 'zeroturn',
      cls: 'mower',
      name: 'ZeroTurn Z9',
      price: 11e3,
      desc: 'Commercial zero-turn. Rotates on a dime \u2014 twitchy, quick and very fun.',
      mass: 340,
      length: 2,
      width: 1.4,
      wheelbase: 1.25,
      cgH: 0.5,
      wheelR: 0.36,
      wheelRF: 0.2,
      top: 70,
      power: 3.91,
      grip: 1,
      steer: 0.95,
      drive: 'RWD',
      brake: 7.8,
      durability: 1,
      engine: 'mower',
      gears: 1,
      boost: 'mulch',
      front: 0.35,
      colors: { body: '#ff7a1a', accent: '#1a1a1a', seat: '#2a2a2a' },
      model: { kind: 'zeroturn' },
    },
    {
      id: 'kart125',
      cls: 'kart',
      name: 'Kart Sprint 125',
      price: 14e3,
      desc: 'Featherweight shifter kart. Rockets on tarmac, bounces like a pinball on dirt.',
      mass: 165,
      length: 1.9,
      width: 1.3,
      wheelbase: 1.05,
      cgH: 0.28,
      wheelR: 0.14,
      top: 100,
      power: 5.98,
      grip: 1.12,
      steer: 0.5,
      drive: 'RWD',
      brake: 9,
      durability: 0.7,
      engine: 'kart',
      gears: 5,
      boost: 'nitro',
      front: 0.42,
      lowRide: !0,
      colors: { body: '#1f5fd6', accent: '#ffd21a', seat: '#111' },
      model: { kind: 'kart' },
    },
    {
      id: 'dirtkart',
      cls: 'kart',
      name: 'Dirt Kart X',
      price: 16e3,
      desc: 'Caged off-road kart with long-travel suspension and knobblies.',
      mass: 230,
      length: 2.2,
      width: 1.45,
      wheelbase: 1.35,
      cgH: 0.42,
      wheelR: 0.27,
      top: 92,
      power: 5.06,
      grip: 1.05,
      steer: 0.55,
      drive: 'RWD',
      brake: 8.2,
      durability: 1,
      engine: 'kart',
      gears: 5,
      boost: 'nitro',
      front: 0.4,
      offroad: !0,
      colors: { body: '#e8262e', accent: '#111111', seat: '#111' },
      model: { kind: 'kart', cage: !0 },
    },
    {
      id: 'mudslinger',
      cls: 'atv',
      name: 'Mudslinger 450',
      price: 15e3,
      desc: 'Sport quad. Rear-drive, light front end, loves to slide.',
      mass: 280,
      length: 1.9,
      width: 1.2,
      wheelbase: 1.25,
      cgH: 0.62,
      wheelR: 0.3,
      top: 96,
      power: 5.29,
      grip: 1,
      steer: 0.56,
      drive: 'RWD',
      brake: 8.4,
      durability: 0.9,
      engine: 'quad',
      gears: 5,
      boost: 'nitro',
      front: 0.42,
      offroad: !0,
      colors: { body: '#7a2ad8', accent: '#ffffff', seat: '#111' },
      model: { kind: 'atv' },
    },
    {
      id: 'ranchhand',
      cls: 'atv',
      name: 'Ranchhand 700 4x4',
      price: 17e3,
      desc: 'Utility quad with racks and 4x4. Planted and tough.',
      mass: 360,
      length: 2.15,
      width: 1.25,
      wheelbase: 1.3,
      cgH: 0.66,
      wheelR: 0.33,
      top: 88,
      power: 4.6,
      grip: 1.08,
      steer: 0.54,
      drive: 'AWD',
      brake: 8,
      durability: 1.25,
      engine: 'quad',
      gears: 4,
      boost: 'nitro',
      front: 0.46,
      offroad: !0,
      colors: { body: '#556b2f', accent: '#222222', seat: '#111' },
      model: { kind: 'atv', racks: !0 },
    },
    {
      id: 'trailblazer',
      cls: 'utv',
      name: 'Trailblazer XP',
      price: 24e3,
      desc: 'Long-travel sport side-by-side. The fastest thing here on loose stuff.',
      mass: 620,
      length: 3,
      width: 1.6,
      wheelbase: 2.2,
      cgH: 0.7,
      wheelR: 0.36,
      top: 98,
      power: 5.17,
      grip: 1.08,
      steer: 0.55,
      drive: 'AWD',
      brake: 8.2,
      durability: 1.3,
      engine: 'utv',
      gears: 5,
      boost: 'nitro',
      front: 0.45,
      offroad: !0,
      colors: { body: '#ffd21a', accent: '#111111', seat: '#222', roof: '#111' },
      model: { kind: 'utv', sport: !0 },
    },
    {
      id: 'farmhand',
      cls: 'utv',
      name: 'Farmhand Crew',
      price: 2e4,
      desc: 'Work UTV with a cargo bed. Heavy and unkillable.',
      mass: 700,
      length: 3.1,
      width: 1.55,
      wheelbase: 2.25,
      cgH: 0.78,
      wheelR: 0.34,
      top: 90,
      power: 4.48,
      grip: 1.04,
      steer: 0.52,
      drive: 'AWD',
      brake: 7.6,
      durability: 1.6,
      engine: 'utv',
      gears: 4,
      boost: 'nitro',
      front: 0.48,
      offroad: !0,
      colors: { body: '#c8102e', accent: '#2a2a2a', seat: '#222', roof: '#2a2a2a' },
      model: { kind: 'utv', bed: !0 },
    },
    {
      id: 'sandpiper',
      cls: 'buggy',
      name: 'Sandpiper',
      price: 21e3,
      desc: 'Fibreglass beach buggy on an air-cooled flat-four. Tail-happy fun.',
      mass: 560,
      length: 3.3,
      width: 1.6,
      wheelbase: 2.1,
      cgH: 0.55,
      wheelR: 0.33,
      wheelRR: 0.38,
      top: 98,
      power: 4.94,
      grip: 1,
      steer: 0.55,
      drive: 'RWD',
      brake: 8,
      durability: 1.1,
      engine: 'buggy',
      gears: 4,
      boost: 'nitro',
      front: 0.38,
      colors: { body: '#ff7a3d', accent: '#ffffff', seat: '#111' },
      model: { kind: 'buggy' },
    },
    {
      id: 'hopper',
      cls: 'buggy',
      name: 'Desert Hopper',
      price: 25e3,
      desc: 'Tube-frame sand rail. Big wheel travel, huge jumps.',
      mass: 520,
      length: 3.4,
      width: 1.75,
      wheelbase: 2.3,
      cgH: 0.6,
      wheelR: 0.38,
      top: 102,
      power: 5.4,
      grip: 1.03,
      steer: 0.54,
      drive: 'RWD',
      brake: 8.2,
      durability: 1.15,
      engine: 'buggy',
      gears: 5,
      boost: 'nitro',
      front: 0.38,
      offroad: !0,
      colors: { body: '#2a2a2a', accent: '#39d353', seat: '#111' },
      model: { kind: 'buggy', rail: !0 },
    },
    {
      id: 'bullet',
      cls: 'tuktuk',
      name: 'Bangkok Bullet',
      price: 12e3,
      desc: 'Three wheels, two-stroke, zero fear. Lean into those corners.',
      mass: 380,
      length: 2.7,
      width: 1.35,
      wheelbase: 1.95,
      cgH: 0.8,
      wheelR: 0.24,
      top: 78,
      power: 3.91,
      grip: 0.95,
      steer: 0.6,
      drive: 'RWD',
      brake: 6.8,
      durability: 0.95,
      engine: 'tuktuk',
      gears: 4,
      boost: 'nitro',
      front: 0.32,
      trike: !0,
      colors: { body: '#1fa3d6', accent: '#ffd21a', seat: '#a8202a', roof: '#111111' },
      model: { kind: 'tuktuk' },
    },
    {
      id: 'chai',
      cls: 'tuktuk',
      name: 'Chai Express',
      price: 13e3,
      desc: 'Cargo tuk-tuk with a tea stall on the back. Surprisingly stable.',
      mass: 430,
      length: 2.9,
      width: 1.4,
      wheelbase: 2.05,
      cgH: 0.75,
      wheelR: 0.25,
      top: 72,
      power: 3.68,
      grip: 0.98,
      steer: 0.58,
      drive: 'RWD',
      brake: 6.8,
      durability: 1.15,
      engine: 'tuktuk',
      gears: 4,
      boost: 'nitro',
      front: 0.32,
      trike: !0,
      colors: { body: '#39b54a', accent: '#ffd21a', seat: '#a8202a', roof: '#ffd21a' },
      model: { kind: 'tuktuk', cargo: !0 },
    },
    {
      id: 'keihauler',
      cls: 'kei',
      name: 'Kei Hauler',
      price: 16e3,
      desc: 'Tiny cab-over pickup with a big heart. Light rear end swings out easily.',
      mass: 720,
      length: 3.3,
      width: 1.45,
      wheelbase: 1.9,
      cgH: 0.7,
      wheelR: 0.28,
      top: 86,
      power: 4.14,
      grip: 0.98,
      steer: 0.6,
      drive: 'RWD',
      brake: 7.4,
      durability: 1.35,
      engine: 'kei',
      gears: 5,
      boost: 'nitro',
      front: 0.55,
      colors: { body: '#f4f4f0', accent: '#2a2a2a', seat: '#333' },
      model: { kind: 'kei' },
    },
    {
      id: 'keidump',
      cls: 'kei',
      name: 'Kei 4WD Dumper',
      price: 19e3,
      desc: 'Four-wheel-drive dump-bed kei truck. Farm-tough, mountain-capable.',
      mass: 790,
      length: 3.3,
      width: 1.45,
      wheelbase: 1.9,
      cgH: 0.75,
      wheelR: 0.3,
      top: 82,
      power: 4.14,
      grip: 1.04,
      steer: 0.58,
      drive: 'AWD',
      brake: 7.4,
      durability: 1.5,
      engine: 'kei',
      gears: 5,
      boost: 'nitro',
      front: 0.55,
      offroad: !0,
      colors: { body: '#2a6fbf', accent: '#c0c0c0', seat: '#333' },
      model: { kind: 'kei', dump: !0 },
    },
    {
      id: 'granturismo',
      cls: 'scooter',
      name: 'Gran Turismo',
      price: 8e3,
      desc: 'Four-wheel mobility scooter with basket and flag. Top speed: brisk walk... modified.',
      mass: 140,
      length: 1.4,
      width: 0.66,
      wheelbase: 0.95,
      cgH: 0.45,
      wheelR: 0.13,
      top: 56,
      power: 3.22,
      grip: 0.95,
      steer: 0.62,
      drive: 'RWD',
      brake: 6.5,
      durability: 0.75,
      engine: 'electric',
      gears: 1,
      boost: 'regen',
      front: 0.42,
      colors: { body: '#c8102e', accent: '#e0e0e0', seat: '#1a1a1a' },
      model: { kind: 'scooter' },
    },
    {
      id: 'scoottech',
      cls: 'scooter',
      name: 'Scoot-Tech Pro 4',
      price: 1e4,
      desc: 'All-terrain mobility scooter with chunky tyres and a canopy.',
      mass: 170,
      length: 1.5,
      width: 0.75,
      wheelbase: 1,
      cgH: 0.5,
      wheelR: 0.17,
      top: 60,
      power: 3.33,
      grip: 1,
      steer: 0.6,
      drive: 'RWD',
      brake: 6.6,
      durability: 0.95,
      engine: 'electric',
      gears: 1,
      boost: 'regen',
      front: 0.42,
      offroad: !0,
      colors: { body: '#2a5db0', accent: '#d0d0d0', seat: '#1a1a1a', roof: '#ffffff' },
      model: { kind: 'scooter', canopy: !0 },
    },
    {
      id: 'lilcrusher',
      cls: 'monster',
      name: "Lil' Crusher",
      price: 22e3,
      desc: 'Half-scale monster truck. Massive tyres, massive air, massive body roll.',
      mass: 650,
      length: 2.8,
      width: 1.9,
      wheelbase: 1.8,
      cgH: 1.05,
      wheelR: 0.55,
      top: 88,
      power: 4.6,
      grip: 1,
      steer: 0.5,
      drive: 'AWD',
      brake: 7,
      durability: 1.5,
      engine: 'monster',
      gears: 4,
      boost: 'nitro',
      front: 0.48,
      offroad: !0,
      colors: { body: '#39d353', accent: '#111111', seat: '#111' },
      model: { kind: 'monster' },
    },
    {
      id: 'stompjr',
      cls: 'monster',
      name: 'Stomp Jr.',
      price: 26e3,
      desc: 'Racing mini monster with four-wheel steer. Agile for a giant.',
      mass: 620,
      length: 2.7,
      width: 1.85,
      wheelbase: 1.75,
      cgH: 1,
      wheelR: 0.52,
      top: 92,
      power: 4.94,
      grip: 1.02,
      steer: 0.62,
      drive: 'AWD',
      brake: 7.2,
      durability: 1.35,
      engine: 'monster',
      gears: 4,
      boost: 'nitro',
      front: 0.48,
      offroad: !0,
      fourWS: !0,
      colors: { body: '#7a2ad8', accent: '#ff7a1a', seat: '#111' },
      model: { kind: 'monster', flames: !0 },
    },
  ],
  me = Object.fromEntries(Gs.map((s) => [s.id, s])),
  lh = ['fairway', 'yardhog'];
var zd = ['Steel 5', 'Star 6', 'Dish', 'Split 8', 'Mesh 12'],
  uh = ['none', 'stripes', 'checker', 'flames', 'number', 'camo', 'lightning'],
  dh = ['none', 'golfbag', 'cooler', 'flamingo', 'cone', 'flag', 'antenna', 'spoiler', 'lightbar', 'trophy', 'roofrack', 'snorkel', 'mudflaps', 'beacon'],
  ch = { none: null, lime: 13168700, cyan: 3203327, pink: 16726696, purple: 10111743, red: 16724e3, gold: 16760864 },
  Bd = { white: 16774864, warm: 16767120, blue: 13164799 },
  hh = null;
function jv(s) {
  let t = (e, n = {}) => new Te(Object.assign({ color: e, roughness: 0.55, metalness: 0.15, flatShading: !1 }, n));
  return {
    body: t(s.body, { roughness: 0.38, metalness: 0.25 }),
    accent: t(s.accent, { roughness: 0.42, metalness: 0.2 }),
    seat: t(s.seat, { roughness: 0.85 }),
    roof: t(s.roof || s.body, { roughness: 0.6 }),
    dark: t(1974050, { roughness: 0.8 }),
    metal: t(10133670, { roughness: 0.35, metalness: 0.7 }),
    chrome: t(15132906, { roughness: 0.15, metalness: 0.95 }),
    glass: new Te({ color: 10406120, transparent: !0, opacity: 0.35, roughness: 0.05, metalness: 0.1 }),
    light: new Te({ color: Bd[s.headlight] || 16774864, emissive: Bd[s.headlight] || 16773824, emissiveIntensity: 1.2 }),
    rev: new Te({ color: 14540253, emissive: 16777215, emissiveIntensity: 0 }),
    tail: new Te({ color: 16724016, emissive: 11141120, emissiveIntensity: 0.8 }),
    tire: t(1710618, { roughness: 0.95 }),
    rim: t(s.rimColor || (s.rims === 'gold' ? 13938487 : s.rims === 'black' ? 2236962 : s.rims === 'color' ? s.accent : 13225168), { roughness: 0.3, metalness: s.rims === 'black' ? 0.3 : 0.85 }),
    skin: t(14262906, { roughness: 0.9 }),
    suit: t(s.suit || s.accent, { roughness: 0.8 }),
    helmet: t(s.helmet || s.body, { roughness: 0.25, metalness: 0.3 }),
    visor: t(1119256, { roughness: 0.1, metalness: 0.6 }),
    white: t(16053488),
    orange: t(16738816),
    wood: t(9067058),
  };
}
function $(s, t, e, n, i, r = 0, a = 0, o = 0, l = 0, c = 0, h = 0) {
  let u = new ut(new Gt(t, e, n), i);
  return (u.position.set(r, a, o), u.rotation.set(l, c, h), (u.castShadow = !0), s.add(u), u);
}
function fn(s, t, e, n, i, r = 0, a = 0, o = 0, l = 0, c = 0, h = 0, u = 10) {
  let d = new ut(new ye(t, e, n, u), i);
  return (d.position.set(r, a, o), d.rotation.set(l, c, h), (d.castShadow = !0), s.add(d), d);
}
function Ki(s, t, e, n, i, r, a = 1, o = 1, l = 1) {
  let c = new ut(new ln(t, 12, 8), e);
  return (c.position.set(n, i, r), c.scale.set(a, o, l), (c.castShadow = !0), s.add(c), c);
}
function Bt(s, t, e, n, i) {
  let r = new P(...t),
    a = new P(...e),
    o = a.clone().sub(r),
    l = new ut(new ye(n, n, o.length(), 6), i);
  return (l.position.copy(r).add(a).multiplyScalar(0.5), l.quaternion.setFromUnitVectors(new P(0, 1, 0), o.normalize()), (l.castShadow = !0), s.add(l), l);
}
function Qv(s, t, e, n, i) {
  let r = new se(),
    a = new se();
  r.add(a);
  let o = new ut(new ye(s, s, t, i ? 10 : 16), n.tire);
  if (((o.rotation.z = Math.PI / 2), (o.castShadow = !0), a.add(o), i))
    for (let u = 0; u < 10; u++) {
      let d = (u / 10) * Math.PI * 2,
        f = $(a, t * 1.04, s * 0.16, s * 0.22, n.tire, 0, Math.cos(d) * s * 0.96, Math.sin(d) * s * 0.96, d);
    }
  let l = s * 0.6,
    c = new ut(new ye(l, l, t * 1.04, e === 2 ? 20 : 12), n.rim);
  ((c.rotation.z = Math.PI / 2), a.add(c));
  let h = [5, 6, 0, 8, 12][e % 5];
  for (let u = 0; u < h; u++) {
    let d = (u / h) * Math.PI * 2;
    $(a, t * 1.08, l * 0.85, l * (e === 4 ? 0.06 : 0.14), n.dark, 0, 0, 0, d);
  }
  return ($(a, t * 1.1, l * 0.3, l * 0.3, n.chrome), { group: r, spin: a, r: s });
}
// nobody rides in any vehicle: they drive themselves. The seats stay empty.
function ty(s, t, e, n, i) {
  let a = new se();
  return (a.position.set(e, n, i), s.add(a), a);
}
function Sr(s, t, e, n, i, r = -0.9, a = 0.16) {
  let o = new ut(new ks(a, 0.022, 6, 16), t.dark);
  return (o.position.set(e, n, i), (o.rotation.x = r), s.add(o), $(o, 0.03, a * 1.8, 0.03, t.dark, 0, 0, 0), (hh = o), o);
}
function ey(s, t) {
  let e = document.createElement('canvas');
  ((e.width = 512), (e.height = 128));
  let n = e.getContext('2d');
  n.clearRect(0, 0, 512, 128);
  let i = '#' + new ct(s.accent).getHexString();
  if ((t === 'stripes' && ((n.fillStyle = i), n.fillRect(0, 44, 512, 16), n.fillRect(0, 70, 512, 8)), t === 'checker'))
    for (let a = 0; a < 16; a++) for (let o = 0; o < 4; o++) (a + o) % 2 ? ((n.fillStyle = '#111'), n.fillRect(a * 32, o * 32, 32, 32)) : ((n.fillStyle = '#fff'), n.fillRect(a * 32, o * 32, 32, 32));
  if (t === 'flames') {
    let a = n.createLinearGradient(0, 0, 512, 0);
    (a.addColorStop(0, '#ffd21a'), a.addColorStop(0.5, '#ff7a1a'), a.addColorStop(1, 'rgba(220,30,20,0.0)'), (n.fillStyle = a), n.beginPath(), n.moveTo(0, 20));
    for (let o = 0; o <= 8; o++) n.quadraticCurveTo(60 + o * 50, 10 + (o % 2) * 40, 80 + o * 52, 54 + (o % 2 ? -26 : 20));
    n.lineTo(500, 64);
    for (let o = 8; o >= 0; o--) n.quadraticCurveTo(70 + o * 50, 120 - (o % 2) * 30, 50 + o * 50, 100);
    (n.lineTo(0, 108), n.fill());
  }
  if (t === 'camo') {
    let a = ['#4b5320', '#6b6b3a', '#2f3a1f', '#8a7a4a'];
    for (let o = 0; o < 40; o++)
      ((n.fillStyle = a[o % 4]), n.beginPath(), n.ellipse(Math.random() * 512, Math.random() * 128, 20 + Math.random() * 40, 10 + Math.random() * 20, Math.random() * 3, 0, Math.PI * 2), n.fill());
  }
  (t === 'lightning' && ((n.strokeStyle = i), (n.lineWidth = 12), n.beginPath(), n.moveTo(0, 64), n.lineTo(120, 30), n.lineTo(200, 80), n.lineTo(320, 28), n.lineTo(400, 76), n.lineTo(512, 40), n.stroke()),
    (t === 'number' || s.numberAlways) &&
      ((n.fillStyle = '#fff'),
      n.beginPath(),
      n.arc(256, 64, 54, 0, Math.PI * 2),
      n.fill(),
      (n.lineWidth = 6),
      (n.strokeStyle = '#111'),
      n.stroke(),
      (n.fillStyle = '#111'),
      (n.font = '900 70px Impact, Arial Black, sans-serif'),
      (n.textAlign = 'center'),
      (n.textBaseline = 'middle'),
      n.fillText(String(s.number ?? 7), 256, 68)));
  let r = new zn(e);
  return ((r.colorSpace = ze), r);
}
function ny(s, t, e) {
  let n = t.decal || 'none';
  if (n === 'none') return;
  let i = ey(t, n),
    r = new he({ map: i, transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -2 });
  for (let a of [-1, 1]) {
    let o = new ut(new He(e.len, e.h), r);
    (o.position.set(a * (e.x + 0.005), e.y, e.z), (o.rotation.y = (a * Math.PI) / 2), a < 0 && (o.scale.x = -1), s.add(o));
  }
}
function iy(s, t, e, n) {
  let i = e.accessory || 'none',
    { x: r, y: a, z: o } = n;
  if (i === 'golfbag') {
    fn(s, 0.12, 0.12, 0.8, t.accent, r, a + 0.4, o, 0.25);
    for (let l = 0; l < 3; l++) fn(s, 0.02, 0.02, 0.3, t.metal, r - 0.05 + l * 0.05, a + 0.9, o + 0.1, 0.25);
    Ki(s, 0.05, t.white, r, a + 1.05, o + 0.12);
  }
  if ((i === 'cooler' && ($(s, 0.45, 0.32, 0.3, t.white, r, a + 0.16, o), $(s, 0.47, 0.08, 0.32, t.accent, r, a + 0.34, o)), i === 'flamingo')) {
    let l = new Te({ color: 16744360 });
    (Ki(s, 0.14, l, r, a + 0.55, o, 1.4, 0.9, 0.9), fn(s, 0.02, 0.02, 0.4, l, r, a + 0.8, o + 0.12, 0.3), Ki(s, 0.06, l, r, a + 1, o + 0.18), fn(s, 0.01, 0.01, 0.45, l, r, a + 0.22, o));
  }
  if ((i === 'cone' && (fn(s, 0.02, 0.16, 0.45, t.orange, r, a + 0.24, o), $(s, 0.3, 0.03, 0.3, t.orange, r, a + 0.02, o)), i === 'flag')) {
    fn(s, 0.012, 0.012, 1.8, t.metal, r, a + 0.9, o);
    let l = $(s, 0.02, 0.28, 0.45, t.orange, r, a + 1.65, o - 0.23);
  }
  if (
    (i === 'antenna' && (fn(s, 0.008, 0.012, 1.4, t.dark, r, a + 0.7, o), Ki(s, 0.05, t.accent, r, a + 1.42, o)),
    i === 'spoiler' && ($(s, 1, 0.04, 0.32, t.accent, 0, a + 0.55, o, 0.1), $(s, 0.04, 0.5, 0.18, t.dark, 0.35, a + 0.28, o), $(s, 0.04, 0.5, 0.18, t.dark, -0.35, a + 0.28, o)),
    i === 'trophy')
  ) {
    let l = new Te({ color: 13938487, metalness: 0.9, roughness: 0.2 });
    (fn(s, 0.12, 0.05, 0.22, l, r, a + 0.3, o), fn(s, 0.06, 0.1, 0.12, l, r, a + 0.12, o));
  }
}
var sy = {
  cart(s, t, e, n) {
    let i = n.lifted ? 0.16 : 0,
      r = e.length,
      a = e.width,
      o = e.wheelR,
      l = o + 0.05 + i;
    ($(s, a * 0.92, 0.12, r * 0.9, t.dark, 0, l, 0),
      $(s, a * 0.94, 0.42, 0.55, t.body, 0, l + 0.24, r / 2 - 0.32),
      $(s, a * 0.9, 0.12, 0.5, t.body, 0, l + 0.5, r / 2 - 0.45, -0.25),
      $(s, a * 0.96, 0.08, 0.12, t.accent, 0, l + 0.08, r / 2 - 0.02));
    for (let u of [-1, 1]) $(s, 0.16, 0.1, 0.05, t.light, u * 0.32, l + 0.32, r / 2 - 0.04);
    if (($(s, a * 0.86, 0.26, 0.5, t.seat, 0, l + 0.28, -0.18), $(s, a * 0.86, 0.5, 0.1, t.seat, 0, l + 0.66, -0.45, -0.18), n.bed)) {
      $(s, a * 0.94, 0.08, 0.7, t.metal, 0, l + 0.3, -0.9);
      for (let u of [-1, 1]) $(s, 0.05, 0.25, 0.7, t.accent, u * a * 0.45, l + 0.45, -0.9);
      $(s, a * 0.9, 0.25, 0.05, t.accent, 0, l + 0.45, -1.25);
    } else $(s, a * 0.94, 0.46, 0.6, t.body, 0, l + 0.24, -0.88);
    for (let u of [-1, 1]) $(s, 0.08, 0.05, 0.05, t.tail, u * 0.4, l + 0.36, -r / 2 + 0.02);
    let c = l + 1.42;
    $(s, a * 1.02, 0.06, 1.55, t.roof, 0, c, -0.2);
    for (let u of [-1, 1]) (Bt(s, [u * a * 0.44, l + 0.4, 0.4], [u * a * 0.46, c, 0.38], 0.025, t.metal), Bt(s, [u * a * 0.44, l + 0.5, -0.62], [u * a * 0.46, c, -0.85], 0.025, t.metal));
    let h = new ut(new He(a * 0.92, 0.72), t.glass);
    if ((h.position.set(0, l + 1.02, 0.4), (h.rotation.x = -0.12), s.add(h), Bt(s, [0.27, l + 0.4, 0.42], [0.27, l + 0.78, 0.18], 0.025, t.dark), Sr(s, t, 0.27, l + 0.8, 0.16, -1), n.lifted)) {
      $(s, a * 0.8, 0.08, 0.08, t.dark, 0, c + 0.07, 0.4);
      for (let u = 0; u < 4; u++) $(s, 0.12, 0.07, 0.05, t.light, -0.27 + u * 0.18, c + 0.07, 0.45);
    }
    return {
      wheels: [
        { x: a / 2 - 0.08, z: e.wheelbase / 2, steer: 1 },
        { x: -(a / 2 - 0.08), z: e.wheelbase / 2, steer: 1 },
        { x: a / 2 - 0.08, z: -e.wheelbase / 2 },
        { x: -(a / 2 - 0.08), z: -e.wheelbase / 2 },
      ].map((u) => ({ ...u, r: o, w: n.lifted ? 0.24 : 0.18, knobby: n.lifted })),
      panel: { x: a * 0.47, y: l + 0.24, z: -0.88, len: 0.58, h: 0.42 },
      acc: { x: -0.3, y: l + 0.47, z: -0.95 },
      lights: [
        [0.32, l + 0.32, r / 2],
        [-0.32, l + 0.32, r / 2],
      ],
      seats: [
        { x: 0.27, y: l + 0.42, z: -0.2, hand: [-0, 0.42, 0.36] },
        { x: -0.27, y: l + 0.42, z: -0.2, notes: !0 },
      ],
    };
  },
  mower(s, t, e, n) {
    let i = e.wheelR,
      r = e.wheelRF || 0.22;
    ($(s, 0.5, 0.12, 1.7, t.dark, 0, 0.32, 0), $(s, 0.62, 0.36, 0.75, t.body, 0, 0.58, 0.55), $(s, 0.56, 0.08, 0.7, t.body, 0, 0.79, 0.52, -0.08), $(s, 0.5, 0.3, 0.05, t.dark, 0, 0.55, 0.93));
    for (let a of [-1, 1]) $(s, 0.1, 0.06, 0.03, t.light, a * 0.16, 0.66, 0.95);
    ($(s, 1.12, 0.12, 0.72, t.metal, 0, 0.2, 0.05), $(s, 1.14, 0.05, 0.74, t.accent, 0, 0.27, 0.05));
    for (let a of [-1, 1]) $(s, 0.24, 0.08, 0.62, t.body, a * 0.42, 0.78, -0.48);
    return (
      $(s, 0.78, 0.12, 0.62, t.body, 0, 0.72, -0.48),
      $(s, 0.44, 0.12, 0.42, t.seat, 0, 0.86, -0.42),
      $(s, 0.44, 0.45, 0.1, t.seat, 0, 1.1, -0.64, -0.15),
      Bt(s, [0, 0.75, 0.2], [0, 1.02, 0.05], 0.025, t.dark),
      Sr(s, t, 0, 1.04, 0.02, -1.1, 0.15),
      $(s, 0.64, 0.06, 0.04, t.accent, 0, 0.7, 0.92),
      {
        wheels: [
          { x: 0.36, z: 0.58, r, w: 0.14, steer: 1 },
          { x: -0.36, z: 0.58, r, w: 0.14, steer: 1 },
          { x: 0.46, z: -0.55, r: i, w: 0.22 },
          { x: -0.46, z: -0.55, r: i, w: 0.22 },
        ].map((a) => ({ ...a, knobby: !0 })),
        panel: { x: 0.315, y: 0.58, z: 0.55, len: 0.72, h: 0.34 },
        acc: { x: 0, y: 0.78, z: -0.78 },
        lights: [
          [0.16, 0.66, 0.96],
          [-0.16, 0.66, 0.96],
        ],
        seats: [{ x: 0, y: 0.92, z: -0.38, hand: [0.12, 0.3, 0.38] }],
      }
    );
  },
  zeroturn(s, t, e, n) {
    ($(s, 0.9, 0.1, 1.6, t.dark, 0, 0.36, -0.1),
      $(s, 1.4, 0.13, 0.75, t.metal, 0, 0.22, 0.55),
      $(s, 1.42, 0.05, 0.77, t.body, 0, 0.3, 0.55),
      $(s, 0.95, 0.2, 0.55, t.body, 0, 0.5, 0.1),
      $(s, 0.5, 0.12, 0.45, t.seat, 0, 0.66, -0.25),
      $(s, 0.5, 0.55, 0.1, t.seat, 0, 0.95, -0.5, -0.12),
      $(s, 0.75, 0.5, 0.45, t.body, 0, 0.7, -0.85),
      $(s, 0.4, 0.2, 0.3, t.dark, 0, 1, -0.85));
    for (let i of [-1, 1]) (Bt(s, [i * 0.42, 0.55, -0.05], [i * 0.38, 0.95, 0.15], 0.025, t.dark), Bt(s, [i * 0.38, 0.95, 0.15], [0, 0.95, 0.2], 0.025, t.dark), $(s, 0.24, 0.08, 0.5, t.body, i * 0.56, 0.78, -0.62));
    (Bt(s, [0.48, 0.6, -0.62], [0.48, 1.6, -0.62], 0.035, t.accent), Bt(s, [-0.48, 0.6, -0.62], [-0.48, 1.6, -0.62], 0.035, t.accent), Bt(s, [0.48, 1.6, -0.62], [-0.48, 1.6, -0.62], 0.035, t.accent));
    for (let i of [-1, 1]) $(s, 0.1, 0.05, 0.03, t.light, i * 0.3, 0.55, 0.39);
    return {
      wheels: [
        { x: 0.6, z: 0.62, r: 0.2, w: 0.1, steer: 1 },
        { x: -0.6, z: 0.62, r: 0.2, w: 0.1, steer: 1 },
        { x: 0.6, z: -0.62, r: 0.36, w: 0.28, knobby: !0 },
        { x: -0.6, z: -0.62, r: 0.36, w: 0.28, knobby: !0 },
      ],
      panel: { x: 0.375, y: 0.7, z: -0.85, len: 0.44, h: 0.48 },
      acc: { x: 0, y: 0.95, z: -1 },
      lights: [
        [0.3, 0.55, 0.4],
        [-0.3, 0.55, 0.4],
      ],
      seats: [{ x: 0, y: 0.7, z: -0.22, hand: [0.32, 0.5, 0.36] }],
    };
  },
  kart(s, t, e, n) {
    let i = e.wheelR;
    ($(s, 0.75, 0.05, 1.7, t.metal, 0, 0.12, -0.05), $(s, 0.85, 0.22, 0.4, t.body, 0, 0.2, 0.78, -0.25), $(s, 0.5, 0.18, 0.4, t.body, 0, 0.24, 0.45));
    for (let o of [-1, 1]) $(s, 0.18, 0.2, 0.9, t.accent, o * 0.55, 0.2, -0.05);
    if (
      ($(s, 0.42, 0.12, 0.45, t.seat, 0, 0.2, -0.3),
      $(s, 0.42, 0.45, 0.08, t.seat, 0, 0.42, -0.5, -0.3),
      $(s, 0.25, 0.28, 0.3, t.dark, -0.3, 0.3, -0.65),
      fn(s, 0.05, 0.05, 0.35, t.chrome, -0.3, 0.45, -0.85, 1.4),
      $(s, 1.25, 0.08, 0.12, t.body, 0, 0.18, -0.98),
      Bt(s, [0, 0.2, 0.55], [0, 0.42, 0.25], 0.02, t.dark),
      Sr(s, t, 0, 0.44, 0.22, -0.9, 0.13),
      n.cage)
    ) {
      for (let o of [-1, 1])
        (Bt(s, [o * 0.4, 0.15, 0.3], [o * 0.32, 1.05, -0.15], 0.025, t.dark),
          Bt(s, [o * 0.4, 0.15, -0.65], [o * 0.32, 1.05, -0.35], 0.025, t.dark),
          Bt(s, [o * 0.32, 1.05, -0.15], [o * 0.32, 1.05, -0.35], 0.025, t.dark));
      (Bt(s, [0.32, 1.05, -0.15], [-0.32, 1.05, -0.15], 0.025, t.dark), $(s, 0.7, 0.03, 0.5, t.roof, 0, 1.08, -0.25));
    }
    let r = n.cage ? 0.18 : 0.13,
      a = n.cage ? 0.22 : 0.2;
    return {
      wheels: [
        { x: 0.58, z: e.wheelbase / 2, r: i * 0.9, w: r, steer: 1 },
        { x: -0.58, z: e.wheelbase / 2, r: i * 0.9, w: r, steer: 1 },
        { x: 0.62, z: -e.wheelbase / 2, r: i, w: a },
        { x: -0.62, z: -e.wheelbase / 2, r: i, w: a },
      ].map((o) => ({ ...o, knobby: !!n.cage })),
      panel: { x: 0.64, y: 0.2, z: -0.05, len: 0.88, h: 0.2 },
      acc: { x: 0.3, y: 0.32, z: -0.8 },
      lights: [
        [0.12, 0.3, 0.98],
        [-0.12, 0.3, 0.98],
      ],
      seats: [{ x: 0, y: 0.18, z: -0.28, hand: [0.12, 0.26, 0.42], legs: !0 }],
    };
  },
  atv(s, t, e, n) {
    let i = e.wheelR,
      r = i + 0.12;
    ($(s, 0.5, 0.25, 1.3, t.dark, 0, r, 0),
      $(s, 0.42, 0.25, 0.5, t.body, 0, r + 0.3, 0.15),
      $(s, 0.38, 0.12, 0.6, t.seat, 0, r + 0.36, -0.35),
      $(s, 1, 0.1, 0.55, t.body, 0, r + 0.28, 0.62, 0.15),
      $(s, 1, 0.1, 0.6, t.body, 0, r + 0.28, -0.62, -0.1),
      $(s, 0.35, 0.18, 0.15, t.body, 0, r + 0.3, 0.92),
      $(s, 0.14, 0.08, 0.04, t.light, 0, r + 0.32, 1),
      Bt(s, [0, r + 0.35, 0.4], [0, r + 0.65, 0.32], 0.03, t.dark),
      Bt(s, [0.36, r + 0.68, 0.32], [-0.36, r + 0.68, 0.32], 0.022, t.dark));
    for (let a of [-1, 1]) $(s, 0.12, 0.06, 0.08, t.accent, a * 0.34, r + 0.68, 0.32);
    if (n.racks)
      for (let a of [0.66, -0.66]) {
        for (let o of [-1, 1]) Bt(s, [o * 0.42, r + 0.45, a - 0.22], [o * 0.42, r + 0.45, a + 0.22], 0.015, t.dark);
        for (let o = 0; o < 4; o++) Bt(s, [0.42, r + 0.45, a - 0.21 + o * 0.14], [-0.42, r + 0.45, a - 0.21 + o * 0.14], 0.015, t.dark);
      }
    return {
      wheels: [
        { x: 0.5, z: e.wheelbase / 2, steer: 1 },
        { x: -0.5, z: e.wheelbase / 2, steer: 1 },
        { x: 0.52, z: -e.wheelbase / 2 },
        { x: -0.52, z: -e.wheelbase / 2 },
      ].map((a) => ({ ...a, r: i, w: 0.24, knobby: !0 })),
      panel: { x: 0.215, y: r + 0.3, z: 0.15, len: 0.48, h: 0.22 },
      acc: { x: 0, y: r + 0.5, z: -0.72 },
      lights: [[0, r + 0.32, 1.02]],
      seats: [{ x: 0, y: r + 0.42, z: -0.32, hand: [0.32, 0.28, 0.62], legs: !0 }],
    };
  },
  utv(s, t, e, n) {
    let i = e.wheelR,
      r = i + (n.sport ? 0.2 : 0.14),
      a = e.width,
      o = e.length;
    ($(s, a * 0.85, 0.14, o * 0.85, t.dark, 0, r, 0), $(s, a * 0.85, 0.32, 0.75, t.body, 0, r + 0.25, o / 2 - 0.45), $(s, a * 0.8, 0.1, 0.6, t.body, 0, r + 0.45, o / 2 - 0.55, -0.15));
    for (let c of [-1, 1])
      ($(s, 0.22, 0.12, 0.6, t.body, c * a * 0.47, r + 0.35, o / 2 - 0.4), $(s, 0.22, 0.12, 0.6, t.body, c * a * 0.47, r + 0.35, -o / 2 + 0.45), $(s, 0.16, 0.07, 0.04, t.light, c * 0.4, r + 0.35, o / 2 - 0.06));
    for (let c of [-1, 1]) ($(s, 0.48, 0.18, 0.5, t.seat, c * 0.34, r + 0.2, -0.1), $(s, 0.48, 0.6, 0.1, t.seat, c * 0.34, r + 0.55, -0.36, -0.12));
    let l = r + 1.3;
    for (let c of [-1, 1])
      (Bt(s, [c * a * 0.42, r + 0.1, 0.38], [c * a * 0.4, l, 0.18], 0.035, t.dark),
        Bt(s, [c * a * 0.42, r + 0.1, -0.55], [c * a * 0.4, l, -0.5], 0.035, t.dark),
        Bt(s, [c * a * 0.4, l, 0.18], [c * a * 0.4, l, -0.5], 0.035, t.dark));
    if ((Bt(s, [a * 0.4, l, 0.18], [-a * 0.4, l, 0.18], 0.035, t.dark), Bt(s, [a * 0.4, l, -0.5], [-a * 0.4, l, -0.5], 0.035, t.dark), $(s, a * 0.84, 0.05, 0.75, t.roof, 0, l + 0.04, -0.16), n.bed)) {
      $(s, a * 0.86, 0.1, 0.85, t.metal, 0, r + 0.35, -o / 2 + 0.5);
      for (let c of [-1, 1]) $(s, 0.05, 0.3, 0.85, t.body, c * a * 0.42, r + 0.52, -o / 2 + 0.5);
      $(s, a * 0.86, 0.3, 0.05, t.body, 0, r + 0.52, -o / 2 + 0.08);
    } else ($(s, a * 0.7, 0.35, 0.6, t.dark, 0, r + 0.3, -o / 2 + 0.5), fn(s, 0.06, 0.06, 0.4, t.chrome, 0.3, r + 0.4, -o / 2 + 0.1, 1.4));
    if ((Sr(s, t, 0.34, r + 0.62, 0.22, -1.1), n.sport)) for (let c of [-1, 1]) for (let h of [e.wheelbase / 2, -e.wheelbase / 2]) Bt(s, [c * a * 0.3, r + 0.05, h], [c * a * 0.5, i, h], 0.03, t.accent);
    return {
      wheels: [
        { x: a / 2, z: e.wheelbase / 2, steer: 1 },
        { x: -a / 2, z: e.wheelbase / 2, steer: 1 },
        { x: a / 2, z: -e.wheelbase / 2 },
        { x: -a / 2, z: -e.wheelbase / 2 },
      ].map((c) => ({ ...c, r: i, w: 0.26, knobby: !0 })),
      panel: { x: a * 0.425, y: r + 0.25, z: o / 2 - 0.45, len: 0.72, h: 0.3 },
      acc: { x: -0.3, y: r + 0.4, z: -o / 2 + 0.4 },
      lights: [
        [0.4, r + 0.35, o / 2],
        [-0.4, r + 0.35, o / 2],
      ],
      seats: [
        { x: 0.34, y: r + 0.28, z: -0.08, hand: [0, 0.38, 0.32] },
        { x: -0.34, y: r + 0.28, z: -0.08, notes: !0 },
      ],
    };
  },
  buggy(s, t, e, n) {
    let i = e.wheelR,
      r = e.wheelRR || e.wheelR,
      a = 0.42,
      o = e.length,
      l = e.width;
    if (n.rail) {
      let c = t.accent;
      for (let h of [-1, 1])
        (Bt(s, [h * 0.55, a, o / 2 - 0.3], [h * 0.6, a, -o / 2 + 0.3], 0.035, c),
          Bt(s, [h * 0.55, a, 0.6], [h * 0.45, a + 1.15, 0.1], 0.035, c),
          Bt(s, [h * 0.6, a, -0.7], [h * 0.45, a + 1.15, -0.4], 0.035, c),
          Bt(s, [h * 0.45, a + 1.15, 0.1], [h * 0.45, a + 1.15, -0.4], 0.035, c),
          Bt(s, [h * 0.55, a, o / 2 - 0.3], [h * 0.3, a + 0.45, 0.6], 0.03, c));
      (Bt(s, [0.45, a + 1.15, 0.1], [-0.45, a + 1.15, 0.1], 0.035, c),
        Bt(s, [0.45, a + 1.15, -0.4], [-0.45, a + 1.15, -0.4], 0.035, c),
        $(s, 1, 0.05, 1.4, t.metal, 0, a - 0.02, 0),
        $(s, 0.9, 0.06, 0.4, t.body, 0, a + 0.4, o / 2 - 0.55, -0.4),
        $(s, 0.7, 0.45, 0.6, t.dark, 0, a + 0.3, -o / 2 + 0.55));
    } else {
      ($(s, l * 0.8, 0.35, o * 0.75, t.body, 0, a + 0.1, -0.05), $(s, l * 0.75, 0.25, 0.7, t.body, 0, a + 0.2, o / 2 - 0.45, -0.25));
      for (let c of [-1, 1]) ($(s, 0.3, 0.12, 0.8, t.body, c * l * 0.45, a + 0.36, o / 2 - 0.62, 0.1), $(s, 0.3, 0.12, 0.8, t.body, c * l * 0.45, a + 0.4, -o / 2 + 0.62, -0.1));
      $(s, 0.7, 0.4, 0.5, t.dark, 0, a + 0.3, -o / 2 + 0.3);
      for (let c = 0; c < 4; c++) fn(s, 0.05, 0.05, 0.3, t.chrome, -0.2 + c * 0.13, a + 0.1, -o / 2 + 0.02, 1.57);
    }
    for (let c of [-1, 1]) ($(s, 0.42, 0.16, 0.45, t.seat, c * 0.25, a + 0.15, -0.2), $(s, 0.42, 0.55, 0.1, t.seat, c * 0.25, a + 0.45, -0.45, -0.15), $(s, 0.12, 0.08, 0.04, t.light, c * 0.3, a + 0.36, o / 2 - 0.1));
    return (
      n.rail ||
        (Bt(s, [0.5, a + 0.3, -0.6], [0.45, a + 1.05, -0.5], 0.035, t.chrome),
        Bt(s, [-0.5, a + 0.3, -0.6], [-0.45, a + 1.05, -0.5], 0.035, t.chrome),
        Bt(s, [0.45, a + 1.05, -0.5], [-0.45, a + 1.05, -0.5], 0.035, t.chrome)),
      Sr(s, t, 0.25, a + 0.55, 0.22, -1),
      {
        wheels: [
          { x: l / 2, z: e.wheelbase / 2, r: i, steer: 1, w: 0.22 },
          { x: -l / 2, z: e.wheelbase / 2, r: i, steer: 1, w: 0.22 },
          { x: l / 2, z: -e.wheelbase / 2, r, w: 0.32 },
          { x: -l / 2, z: -e.wheelbase / 2, r, w: 0.32 },
        ].map((c) => ({ ...c, knobby: !0 })),
        panel: { x: l * 0.4, y: a + 0.1, z: -0.05, len: o * 0.7, h: 0.33 },
        acc: { x: -0.25, y: a + 0.5, z: -o / 2 + 0.35 },
        lights: [
          [0.3, a + 0.36, o / 2],
          [-0.3, a + 0.36, o / 2],
        ],
        seats: [
          { x: 0.25, y: a + 0.2, z: -0.18, hand: [0, 0.32, 0.38] },
          { x: -0.25, y: a + 0.2, z: -0.18, notes: !0 },
        ],
      }
    );
  },
  tuktuk(s, t, e, n) {
    let i = e.wheelR,
      r = i + 0.12,
      a = e.length,
      o = e.width;
    ($(s, 0.55, 0.6, 0.45, t.body, 0, r + 0.35, a / 2 - 0.35),
      $(s, 0.5, 0.04, 0.3, t.glass, 0, r + 0.95, a / 2 - 0.25, -0.4),
      $(s, o * 0.95, 0.12, a * 0.7, t.dark, 0, r, -0.3),
      $(s, 0.4, 0.15, 0.35, t.seat, 0, r + 0.35, 0.3),
      $(s, o * 0.9, 0.2, 0.45, t.seat, 0, r + 0.3, -0.55),
      $(s, o * 0.9, 0.45, 0.1, t.seat, 0, r + 0.55, -0.82));
    for (let c of [-1, 1]) $(s, 0.05, 0.5, a * 0.55, t.accent, c * o * 0.48, r + 0.3, -0.35);
    let l = r + 1.45;
    $(s, o * 1.05, 0.12, a * 0.95, t.roof, 0, l, -0.15);
    for (let c of [-1, 1]) (Bt(s, [c * o * 0.46, r + 0.1, 0.5], [c * o * 0.48, l, 0.6], 0.025, t.metal), Bt(s, [c * o * 0.46, r + 0.1, -0.95], [c * o * 0.48, l, -1.05], 0.025, t.metal));
    return (
      n.cargo && ($(s, o * 0.95, 0.75, 0.6, t.wood, 0, r + 0.5, -a / 2 + 0.3), $(s, o * 0.9, 0.05, 0.62, t.accent, 0, r + 0.9, -a / 2 + 0.3)),
      $(s, 0.16, 0.12, 0.05, t.light, 0, r + 0.62, a / 2 - 0.11),
      Bt(s, [0, r + 0.7, a / 2 - 0.4], [0, r + 0.95, 0.45], 0.025, t.dark),
      Bt(s, [0.25, r + 0.95, 0.45], [-0.25, r + 0.95, 0.45], 0.02, t.chrome),
      {
        wheels: [
          { x: 0, z: e.wheelbase / 2 + 0.05, r: i, w: 0.13, steer: 1 },
          { x: o / 2 - 0.05, z: -e.wheelbase / 2 + 0.05, r: i, w: 0.15 },
          { x: -(o / 2 - 0.05), z: -e.wheelbase / 2 + 0.05, r: i, w: 0.15 },
        ],
        panel: { x: o * 0.485, y: r + 0.3, z: -0.35, len: a * 0.5, h: 0.45 },
        acc: { x: 0.3, y: l + 0.06, z: -0.6 },
        lights: [[0, r + 0.62, a / 2 - 0.08]],
        seats: [
          { x: 0, y: r + 0.42, z: 0.28, hand: [0.22, 0.48, 0.2] },
          { x: 0.25, y: r + 0.4, z: -0.55, notes: !0, noArms: !0 },
        ],
      }
    );
  },
  kei(s, t, e, n) {
    let i = e.wheelR,
      r = i + 0.12,
      a = e.length,
      o = e.width;
    $(s, o * 0.9, 0.12, a * 0.92, t.dark, 0, r, 0);
    let l = a / 2 - 0.55,
      c = r + 1.45;
    ($(s, o, 0.62, 1.05, t.body, 0, r + 0.37, l), $(s, o, 0.08, 1, t.body, 0, c, l - 0.02));
    for (let f of [-1, 1])
      ($(s, 0.07, 0.8, 0.07, t.body, f * (o / 2 - 0.035), r + 1.06, a / 2 - 0.06),
        $(s, 0.07, 0.8, 0.07, t.body, f * (o / 2 - 0.035), r + 1.06, l - 0.49),
        $(s, 0.03, 0.62, 0.9, t.glass, f * (o / 2 - 0.02), r + 1.06, l),
        $(s, 0.18, 0.1, 0.04, t.light, f * 0.48, r + 0.35, a / 2 + 0.005));
    ($(s, o * 0.94, 0.78, 0.03, t.glass, 0, r + 1.05, a / 2 - 0.05, 0.08), $(s, o, 0.8, 0.06, t.body, 0, r + 1.06, l - 0.52), $(s, o * 1.02, 0.14, 0.08, t.accent, 0, r + 0.16, a / 2 + 0.01));
    let h = r + 0.28,
      u = -0.45,
      d = new se();
    (d.position.set(0, h, -a / 2 + 0.05), s.add(d), n.dump && (d.rotation.x = -0.18), $(d, o, 0.08, 1.9, t.metal, 0, 0, 0.95));
    for (let f of [-1, 1]) $(d, 0.05, 0.32, 1.9, t.accent, f * o * 0.48, 0.2, 0.95);
    ($(d, o, 0.32, 0.05, t.accent, 0, 0.2, 0.02), $(d, o, 0.55, 0.05, t.accent, 0, 0.3, 1.88));
    for (let f of [-1, 1]) $(s, 0.08, 0.06, 0.04, t.tail, f * 0.55, r + 0.2, -a / 2);
    return {
      wheels: [
        { x: o / 2 - 0.12, z: a / 2 - 0.62, steer: 1 },
        { x: -(o / 2 - 0.12), z: a / 2 - 0.62, steer: 1 },
        { x: o / 2 - 0.12, z: a / 2 - 0.62 - e.wheelbase },
        { x: -(o / 2 - 0.12), z: a / 2 - 0.62 - e.wheelbase },
      ].map((f) => ({ ...f, r: i, w: 0.17, knobby: !!n.dump })),
      panel: { x: o * 0.5, y: r + 0.42, z: a / 2 - 0.55, len: 0.9, h: 0.35 },
      acc: { x: 0, y: h + 0.05, z: -0.7 },
      lights: [
        [0.48, r + 0.35, a / 2 + 0.02],
        [-0.48, r + 0.35, a / 2 + 0.02],
      ],
      seats: [
        { x: 0.3, y: r + 0.62, z: a / 2 - 0.75, hand: [0, 0.28, 0.32] },
        { x: -0.3, y: r + 0.62, z: a / 2 - 0.75, notes: !0 },
      ],
      wheelOffsetZ: 0,
    };
  },
  scooter(s, t, e, n) {
    let i = e.wheelR,
      r = i + 0.06;
    ($(s, 0.55, 0.1, 1.2, t.body, 0, r, 0),
      $(s, 0.5, 0.25, 0.32, t.body, 0, r + 0.12, 0.48, -0.3),
      Bt(s, [0, r + 0.1, 0.55], [0, r + 0.75, 0.42], 0.04, t.body),
      Bt(s, [0.22, r + 0.78, 0.4], [-0.22, r + 0.78, 0.4], 0.02, t.dark),
      $(s, 0.38, 0.22, 0.25, t.metal, 0, r + 0.68, 0.62),
      fn(s, 0.04, 0.04, 0.4, t.dark, 0, r + 0.2, -0.2),
      $(s, 0.45, 0.12, 0.42, t.seat, 0, r + 0.44, -0.2),
      $(s, 0.45, 0.5, 0.1, t.seat, 0, r + 0.72, -0.42, -0.1));
    for (let a of [-1, 1]) $(s, 0.06, 0.05, 0.35, t.seat, a * 0.24, r + 0.62, -0.2);
    if ((Bt(s, [-0.2, r + 0.2, -0.55], [-0.22, r + 1.9, -0.6], 0.008, t.dark), $(s, 0.02, 0.2, 0.3, t.orange, -0.22, r + 1.8, -0.45), $(s, 0.12, 0.08, 0.03, t.light, 0, r + 0.2, 0.66), n.canopy)) {
      let a = r + 1.5;
      for (let o of [-1, 1]) (Bt(s, [o * 0.26, r + 0.1, 0.35], [o * 0.26, a, 0.3], 0.018, t.metal), Bt(s, [o * 0.26, r + 0.1, -0.5], [o * 0.26, a, -0.5], 0.018, t.metal));
      $(s, 0.62, 0.04, 0.95, t.roof, 0, a, -0.1);
    }
    return {
      wheels: [
        { x: 0.24, z: e.wheelbase / 2, steer: 1 },
        { x: -0.24, z: e.wheelbase / 2, steer: 1 },
        { x: 0.27, z: -e.wheelbase / 2 },
        { x: -0.27, z: -e.wheelbase / 2 },
      ].map((a) => ({ ...a, r: i, w: n.canopy ? 0.12 : 0.08, knobby: !!n.canopy })),
      panel: { x: 0.28, y: r + 0.05, z: 0, len: 1, h: 0.1 },
      acc: { x: 0.18, y: r + 0.08, z: -0.5 },
      lights: [[0, r + 0.2, 0.68]],
      seats: [{ x: 0, y: r + 0.5, z: -0.18, hand: [0.18, 0.32, 0.58], legs: !0 }],
    };
  },
  monster(s, t, e, n) {
    let i = e.wheelR,
      r = i + 0.2,
      a = e.length,
      o = e.width;
    $(s, 0.9, 0.12, a * 0.8, t.dark, 0, r, 0);
    for (let c of [-1, 1])
      for (let h of [e.wheelbase / 2, -e.wheelbase / 2])
        (Bt(s, [c * 0.35, r, h], [c * (o / 2 - 0.15), i, h], 0.04, t.dark), fn(s, 0.06, 0.06, 0.55, t.accent, c * 0.48, r + 0.2, h - 0.12 * Math.sign(h), 0.2 * Math.sign(h), 0, c * 0.3));
    let l = r + 0.55;
    ($(s, o * 0.88, 0.5, a * 0.95, t.body, 0, l, 0), $(s, o * 0.75, 0.45, 0.9, t.body, 0, l + 0.45, -0.1), $(s, o * 0.72, 0.36, 0.04, t.glass, 0, l + 0.48, 0.36, 0.25));
    for (let c of [-1, 1]) $(s, 0.04, 0.3, 0.6, t.glass, c * o * 0.375, l + 0.5, -0.1);
    $(s, o * 0.9, 0.12, 0.1, t.chrome, 0, l - 0.2, a / 2 + 0.02);
    for (let c of [-1, 1]) $(s, 0.16, 0.1, 0.04, t.light, c * 0.5, l + 0.05, a / 2 + 0.01);
    $(s, o * 0.6, 0.08, 0.08, t.dark, 0, l + 0.72, 0.25);
    for (let c = 0; c < 4; c++) Ki(s, 0.06, t.light, -0.3 + c * 0.2, l + 0.72, 0.31);
    return {
      wheels: [
        { x: o / 2 + 0.05, z: e.wheelbase / 2, steer: 1 },
        { x: -(o / 2 + 0.05), z: e.wheelbase / 2, steer: 1 },
        { x: o / 2 + 0.05, z: -e.wheelbase / 2, steer: e.fourWS ? -1 : 0 },
        { x: -(o / 2 + 0.05), z: -e.wheelbase / 2, steer: e.fourWS ? -1 : 0 },
      ].map((c) => ({ ...c, r: i, w: 0.42, knobby: !0 })),
      panel: { x: o * 0.44, y: l, z: 0, len: a * 0.85, h: 0.45 },
      acc: { x: 0, y: l + 0.25, z: -a / 2 + 0.3 },
      lights: [
        [0.5, l + 0.05, a / 2 + 0.02],
        [-0.5, l + 0.05, a / 2 + 0.02],
      ],
      seats: [{ x: 0.3, y: l + 0.28, z: -0.1, hand: [0, 0.3, 0.35], hidden: !0 }],
    };
  },
};
function fh(s) {
  return {
    body: s.colors.body,
    accent: s.colors.accent,
    seat: s.colors.seat,
    roof: s.colors.roof || s.colors.body,
    rims: 'steel',
    rimStyle: 0,
    decal: 'number',
    number: 7,
    accessory: 'none',
    helmet: null,
    suit: null,
    underglow: 'none',
    headlight: 'white',
    horn: 'auto',
    flame: 'default',
  };
}
function Qa(s, t) {
  t = Object.assign(fh(s), t || {});
  let e = jv(t),
    n = new se(),
    i = new se();
  n.add(i);
  let r = s.model || {};
  hh = null;
  let a = sy[r.kind || s.cls](i, e, s, r),
    o = hh;
  if ((ny(i, t, a.panel), iy(i, e, t, a.acc), t.accessory === 'lightbar')) {
    let v = a.acc.y + 1;
    $(i, 0.8, 0.07, 0.07, e.dark, 0, v, 0.2);
    for (let y = 0; y < 4; y++) $(i, 0.14, 0.06, 0.04, e.light, -0.27 + y * 0.18, v, 0.24);
  }
  let l = [];
  for (let v of a.seats) {
    if (v.hidden) continue;
    let y = v.hand || [0.15, 0.36, 0.36];
    l.push(ty(i, e, v.x, v.y, v.z, { handX: y[0], handY: y[1], handZ: y[2], legs: v.legs, notes: v.notes, noArms: v.noArms }));
  }
  let c = a.wheels.map((v) => {
    let y = Qv(v.r ?? s.wheelR, v.w ?? 0.18, t.rimStyle || 0, e, v.knobby);
    return (y.group.position.set(v.x, v.r ?? s.wheelR, v.z), n.add(y.group), { ...y, x: v.x, z: v.z, steer: v.steer || 0, baseY: v.r ?? s.wheelR });
  });
  n.traverse((v) => {
    v.isMesh && (v.castShadow = !0);
  });
  let h = new In().setFromObject(i),
    u = a.lights[0] ? Math.max(0.3, a.lights[0][1]) : 0.5,
    d = h.min.z,
    f = Math.max(h.max.x, -h.min.x);
  for (let v of [-1, 1]) $(i, 0.1, 0.06, 0.04, e.rev, v * f * 0.45, u, d - 0.01);
  let m = t.accessory,
    x = h.max.y;
  if (m === 'roofrack') {
    for (let v of [-1, 1]) $(i, 0.04, 0.04, 1, e.dark, v * 0.35, x + 0.05, -0.1);
    for (let v = 0; v < 4; v++) $(i, 0.74, 0.03, 0.03, e.dark, 0, x + 0.07, -0.5 + v * 0.27);
    $(i, 0.5, 0.25, 0.4, e.orange, 0.05, x + 0.2, 0);
  }
  if (m === 'snorkel') {
    let v = f - 0.02,
      y = h.max.z * 0.4;
    (Bt(i, [v, u, y], [v, x + 0.15, y], 0.05, e.dark), $(i, 0.12, 0.1, 0.18, e.dark, v, x + 0.18, y + 0.06));
  }
  if (m === 'mudflaps') for (let v of [-1, 1]) $(i, 0.24, 0.3, 0.02, e.dark, v * f * 0.75, 0.25, d + 0.05);
  if ((m === 'beacon' && ($(i, 0.12, 0.05, 0.12, e.dark, 0, x + 0.03, -0.1), Ki(i, 0.09, new Te({ color: 16752672, emissive: 16747008, emissiveIntensity: 1.5 }), 0, x + 0.12, -0.1)), ch[t.underglow])) {
    let v = new ut(new He(f * 2.2, (h.max.z - h.min.z) * 1.05), new he({ color: ch[t.underglow], transparent: !0, opacity: 0.5, blending: _i, depthWrite: !1 }));
    ((v.rotation.x = -Math.PI / 2), v.position.set(0, 0.04, (h.max.z + h.min.z) / 2), n.add(v));
    let y = new ai(ch[t.underglow], 3, 5, 1.6);
    (y.position.set(0, 0.15, (h.max.z + h.min.z) / 2), n.add(y));
  }
  let p = s.engine === 'electric' ? null : new P(f * 0.45, Math.min(0.9, Math.max(0.3, u - 0.1)), d - 0.05),
    g = { seats: a.seats.map((v) => ({ x: v.x, y: v.y, z: v.z })), roofY: h.max.y, frontZ: h.max.z, rearZ: h.min.z, halfW: Math.max(h.max.x, -h.min.x) };
  return { root: n, body: i, wheels: c, lights: a.lights, mats: e, look: t, cam: g, steering: o, drivers: l, exhaust: p };
}
var Hd = 'turfburner.save.v1';
function to() {
  return {
    touch: 'auto',
    quality: 1,
    units: 'kmh',
    voice: !0,
    voiceVol: 1,
    volume: 0.8,
    camera: 0,
    noteTiming: 1,
    showHelp: !0,
    difficulty: 1,
    mute: !1,
    vol_engine: 0.7,
    vol_road: 0.8,
    vol_ambient: 0.8,
    vol_effects: 0.8,
    vol_menu: 0.6,
    scale: 1,
    shadows: 2,
    glow: !1,
    brightness: 1,
    fov: 62,
    shake: 1,
    fpsCap: 0,
    showFps: !1,
  };
}
function eo(s) {
  let t = me[s];
  return {
    id: s,
    tyres: ['stock'],
    setup: { mods: { engine: 0, gearbox: 0, tyres: 0, suspension: 0, brakes: 0, weight: 0, boost: 0, armor: 0, tyreType: 'stock' }, tune: { gearing: 0, stiff: 0, lock: 0, bias: 0.62, handbrake: 0, ride: 0 } },
    look: fh(t),
  };
}
function Od() {
  let s = {};
  for (let t of lh) s[t] = eo(t);
  return { name: 'Driver', credits: 6e3, garage: s, current: lh[0], crew: 'bogey', bests: {}, champ: null, stats: { stages: 0, wins: 0, titles: 0, km: 0 } };
}
function Gd() {
  try {
    let s = localStorage.getItem(Hd);
    if (s) {
      let t = JSON.parse(s),
        e = t.settings || {};
      return (e.glow === void 0 && e.quality >= 2 && (e.glow = !0), { settings: Object.assign(to(), e), profile: Object.assign(Od(), t.profile || {}) });
    }
  } catch {}
  return { settings: to(), profile: Od() };
}
function Vd(s) {
  try {
    return (localStorage.setItem(Hd, JSON.stringify(s)), !0);
  } catch {
    return !1;
  }
}
var ue = 2,
  ph = Math.PI / 180;
function no(s, t, e = 1) {
  let n = s.length,
    i = Float32Array.from(s);
  for (let r = 0; r < e; r++) {
    let a = new Float32Array(n),
      o = 0,
      l = Math.floor(t / 2),
      c = new Float64Array(n + 1);
    for (let h = 0; h < n; h++) c[h + 1] = c[h] + i[h];
    for (let h = 0; h < n; h++) {
      let u = Math.max(0, h - l),
        d = Math.min(n - 1, h + l);
      a[h] = (c[d + 1] - c[u]) / (d - u + 1);
    }
    ((i = a), (o = 0));
  }
  return i;
}
function ry(s, t) {
  let e = [],
    n = 0,
    i = 0,
    r = (t.devLimit || 105) * ph;
  for (e.push({ len: 60, k: 0 }), n += 60; n < t.length + 140;) {
    if (!t._chain) {
      let f = s.range(t.straightMin, t.straightMax);
      (s.chance(0.18) && (f *= 2.2), e.push({ len: f, k: 0 }), (n += f));
    }
    t._chain = !1;
    let h, u;
    if (s.chance(t.hairpinChance)) ((h = t.minR * s.range(0.85, 1.1)), (u = s.range(140, 178) * ph));
    else {
      let f = Math.pow(s.next(), t.tightPow || 1.4);
      h = Se(t.minR * 1.3, t.maxR, f);
      let m = Se(t.angleMax, 35, kt((h - t.minR) / (t.maxR - t.minR), 0, 1));
      u = s.range(18, Math.max(24, m)) * ph;
    }
    let d = s.sign();
    (Math.abs(i + d * u) > r && (d = -d), Math.abs(i + d * u) > r && (u *= 0.4), e.push({ len: h * u, k: d / h }), (n += h * u), (i += d * u), s.chance(t.chainChance || 0.3) && (t._chain = !0));
  }
  let a = Math.ceil(n / ue),
    o = new Float32Array(a),
    l = 0,
    c = 0;
  for (let h = 0; h < a; h++) {
    let u = h * ue;
    for (; l < e.length - 1 && u > c + e[l].len;) ((c += e[l].len), l++);
    o[h] = e[l].k;
  }
  return no(o, t.transition || 9, 2);
}
var Er = class {
  constructor(t) {
    this.opts = t;
    let e = 0,
      n = !1;
    for (; !n && e < 40;) {
      let r = new Ge((t.seed + e * 7919) >>> 0),
        a = Object.assign({}, t),
        o = ry(r, a);
      (this._integrate(o, r.range(0, Math.PI * 2)), (n = this._checkSelfIntersect()), e++, (this.rng = r));
    }
    ((this.attempts = e),
      (this.halfW = t.width / 2),
      (this.width = t.width),
      this._buildElevation(t, this.rng),
      this._buildHash(),
      (this.startIdx = 30),
      (this.finishIdx = Math.min(this.n - 45, this.startIdx + Math.round(t.length / ue))),
      (this.length = (this.finishIdx - this.startIdx) * ue));
    let i = this.finishIdx - this.startIdx;
    this.splits = [this.startIdx + Math.round(i / 3), this.startIdx + Math.round((2 * i) / 3)];
  }
  _integrate(t, e) {
    let n = t.length;
    ((this.n = n), (this.kap = t), (this.px = new Float32Array(n)), (this.pz = new Float32Array(n)), (this.hd = new Float32Array(n)));
    let i = 0,
      r = 0,
      a = e;
    for (let o = 0; o < n; o++) ((this.px[o] = i), (this.pz[o] = r), (this.hd[o] = a), (a += t[o] * ue), (i += Math.sin(a) * ue), (r += Math.cos(a) * ue));
  }
  _checkSelfIntersect() {
    let e = new Map(),
      n = (a, o) => (a * 73856093) ^ (o * 19349663),
      i = 24,
      r = 60;
    for (let a = 0; a < this.n; a++) {
      let o = this.px[a],
        l = this.pz[a],
        c = Math.floor(o / 24),
        h = Math.floor(l / 24);
      for (let d = -1; d <= 1; d++)
        for (let f = -1; f <= 1; f++) {
          let m = e.get(n(c + d, h + f));
          if (m)
            for (let x of m) {
              if (a - x < r) continue;
              let p = this.px[x] - o,
                g = this.pz[x] - l;
              if (p * p + g * g < i * i) return !1;
            }
        }
      let u = n(c, h);
      (e.has(u) || e.set(u, []), e.get(u).push(a));
    }
    return !0;
  }
  _buildElevation(t, e) {
    let n = this.n,
      i = new Float32Array(n);
    for (let c = 0; c < n; c++) i[c] = t.heightFn(this.px[c], this.pz[c]);
    i = no(i, 45, 3);
    let r = (t.maxGrade || 0.1) * ue,
      a = Float32Array.from(i),
      o = Float32Array.from(i);
    for (let c = 1; c < n; c++) a[c] = kt(a[c], a[c - 1] - r, a[c - 1] + r);
    for (let c = n - 2; c >= 0; c--) o[c] = kt(o[c], o[c + 1] - r, o[c + 1] + r);
    for (let c = 0; c < n; c++) i[c] = (a[c] + o[c]) * 0.5;
    if (((i = no(i, 9, 2)), t.waterLevel !== void 0 && t.waterLevel !== null)) {
      for (let c = 0; c < n; c++) i[c] = Math.max(i[c], t.waterLevel + 1.3);
      i = no(i, 15, 2);
    }
    this.crests = [];
    let l = -999;
    for (let c = 50; c < n - 60; c += 3) {
      if (c - l < 70) continue;
      let h = !0;
      for (let m = -14; m <= 14; m += 2)
        if (Math.abs(this.kap[c + m]) > 0.006) {
          h = !1;
          break;
        }
      if (!h || !e.chance(t.crestRate || 0.08)) continue;
      let u = e.chance(t.jumpRate || 0.35),
        d = u ? e.range(1.5, 2.4) : e.range(0.8, 1.4),
        f = u ? e.range(6.5, 9) : e.range(9, 14);
      for (let m = -30; m <= 30; m++) {
        let x = m * ue,
          p = c + m;
        p < 0 || p >= n || (i[p] += d * Math.exp(-(x * x) / (f * f)));
      }
      (this.crests.push({ i: c, H: d, W: f, big: u }), (l = c));
    }
    if (t.bump) for (let c = 0; c < n; c++) i[c] += t.bump * (Math.sin(c * 1.07 + t.seed) * 0.5 + Math.sin(c * 0.61) * 0.8 + Math.sin(c * 0.23 + 2) * 1.2);
    this.py = i;
  }
  _buildHash() {
    ((this.cell = 16), (this.hash = new Map()));
    for (let r = 0; r < this.n; r++) {
      let a = this._key(Math.floor(this.px[r] / this.cell), Math.floor(this.pz[r] / this.cell)),
        o = this.hash.get(a);
      (o || ((o = []), this.hash.set(a, o)), o.push(r));
    }
    let t = 1e9,
      e = -1e9,
      n = 1e9,
      i = -1e9;
    for (let r = 0; r < this.n; r++) ((t = Math.min(t, this.px[r])), (e = Math.max(e, this.px[r])), (n = Math.min(n, this.pz[r])), (i = Math.max(i, this.pz[r])));
    this.bounds = { minX: t, maxX: e, minZ: n, maxZ: i };
  }
  _key(t, e) {
    return (t * 92837111) ^ (e * 689287499);
  }
  nearestIndex(t, e, n = -1) {
    let i = -1,
      r = 1 / 0;
    if (n >= 0) {
      let l = Math.max(0, n - 40),
        c = Math.min(this.n - 1, n + 40);
      for (let h = l; h <= c; h++) {
        let u = this.px[h] - t,
          d = this.pz[h] - e,
          f = u * u + d * d;
        f < r && ((r = f), (i = h));
      }
      if (r < 400) return i;
    }
    let a = Math.floor(t / this.cell),
      o = Math.floor(e / this.cell);
    for (let l = 1; l <= 12; l++) {
      for (let c = -l; c <= l; c++)
        for (let h = -l; h <= l; h++) {
          if (Math.max(Math.abs(c), Math.abs(h)) !== l && l > 1) continue;
          let u = this.hash.get(this._key(a + c, o + h));
          if (u)
            for (let d of u) {
              let f = this.px[d] - t,
                m = this.pz[d] - e,
                x = f * f + m * m;
              x < r && ((r = x), (i = d));
            }
        }
      if (i >= 0 && Math.sqrt(r) < l * this.cell) break;
    }
    return (i < 0 && (i = n >= 0 ? n : 0), i);
  }
  project(t, e, n, i) {
    let r = this.nearestIndex(t, e, n),
      a = 1 / 0;
    i.idx = r;
    for (let o = -1; o <= 0; o++) {
      let l = r + o,
        c = l + 1;
      if (l < 0 || c >= this.n) continue;
      let h = this.px[l],
        u = this.pz[l],
        d = this.px[c] - h,
        f = this.pz[c] - u,
        m = ((t - h) * d + (e - u) * f) / (d * d + f * f);
      m = kt(m, 0, 1);
      let x = h + d * m,
        p = u + f * m,
        g = t - x,
        v = e - p,
        y = g * g + v * v;
      if (y < a) {
        a = y;
        let _ = this.hd[l] + (this.hd[c] - this.hd[l]) * m;
        ((i.idx = m < 0.5 ? l : c),
          (i.seg = l),
          (i.t = m),
          (i.s = (l + m) * ue),
          (i.hd = _),
          (i.lat = g * Math.cos(_) - v * Math.sin(_)),
          (i.y = this.py[l] + (this.py[c] - this.py[l]) * m),
          (i.grade = (this.py[c] - this.py[l]) / ue),
          (i.cx = x),
          (i.cz = p));
      }
    }
    return ((i.dist = Math.sqrt(a)), i);
  }
};
var Le = 4,
  Ti = 32,
  en = Le * Ti,
  Tr = 250,
  io = class {
    constructor(t, e, n) {
      ((this.track = t), (this.biome = e), (this.noise = n));
      let i = t.bounds;
      ((this.x0 = Math.floor((i.minX - Tr) / en) * en), (this.z0 = Math.floor((i.minZ - Tr) / en) * en));
      let r = Math.ceil((i.maxX + Tr) / en) * en,
        a = Math.ceil((i.maxZ + Tr) / en) * en;
      ((this.cx = (r - this.x0) / en), (this.cz = (a - this.z0) / en), (this.nx = this.cx * Ti + 1), (this.nz = this.cz * Ti + 1));
      let o = this.nx * this.nz;
      ((this.h = new Float32Array(o)), (this.dist = new Float32Array(o).fill(1e6)), (this.ry = new Float32Array(o)), (this.nidx = new Int32Array(o).fill(-1)), this._stamp(), this._heights());
    }
    _stamp() {
      let t = this.track,
        e = this.nx,
        i = t.halfW + this.biome.blend + 8,
        r = Math.ceil(i / Le);
      for (let o = 0; o < t.n; o++) {
        let l = t.px[o],
          c = t.pz[o],
          h = Math.round((l - this.x0) / Le),
          u = Math.round((c - this.z0) / Le);
        for (let d = -r; d <= r; d++) {
          let f = u + d;
          if (f < 0 || f >= this.nz) continue;
          let m = this.z0 + f * Le - c;
          for (let x = -r; x <= r; x++) {
            let p = h + x;
            if (p < 0 || p >= e) continue;
            let g = this.x0 + p * Le - l,
              v = Math.sqrt(g * g + m * m),
              y = f * e + p;
            v < this.dist[y] && ((this.dist[y] = v), (this.nidx[y] = o));
          }
        }
      }
      let a = {};
      for (let o = 0; o < this.dist.length; o++) {
        let l = this.nidx[o];
        if (l < 0) continue;
        let c = this.x0 + (o % e) * Le,
          h = this.z0 + Math.floor(o / e) * Le;
        (t.project(c, h, l, a), (this.dist[o] = a.dist), (this.ry[o] = a.y));
      }
    }
    _heights() {
      let t = this.biome,
        e = this.nx,
        n = this.track.halfW;
      for (let i = 0; i < this.h.length; i++) {
        let r = this.x0 + (i % e) * Le,
          a = this.z0 + Math.floor(i / e) * Le,
          o = t.heightFn(r, a),
          l = this.dist[i];
        if (l > 1e5) {
          this.h[i] = o;
          continue;
        }
        let c = dn(n + 0.7, n + t.blend, l),
          h = Se(this.ry[i] - 0.14, o, c);
        (t.ditch && (h -= t.ditch * Math.exp(-Math.pow((l - (n + 2.6)) / 1.2, 2))), t.bunker && (h -= 0.5 * t.bunker(r, a, l, n)), (this.h[i] = h));
      }
    }
    inBounds(t, e) {
      return t > this.x0 && e > this.z0 && t < this.x0 + (this.nx - 1) * Le && e < this.z0 + (this.nz - 1) * Le;
    }
    sample(t, e, n) {
      let i = (t - this.x0) / Le,
        r = (e - this.z0) / Le;
      ((i = kt(i, 0, this.nx - 1.001)), (r = kt(r, 0, this.nz - 1.001)));
      let a = Math.floor(i),
        o = Math.floor(r),
        l = i - a,
        c = r - o,
        h = o * this.nx + a,
        u = this.h[h],
        d = this.h[h + 1],
        f = this.h[h + this.nx],
        m = this.h[h + this.nx + 1],
        x = u + (d - u) * l,
        p = f + (m - f) * l;
      return ((n.h = x + (p - x) * c), (n.gx = ((d - u) * (1 - c) + (m - f) * c) / Le), (n.gz = (p - x) / Le), (n.dist = Math.min(this.dist[h], this.dist[h + 1], this.dist[h + this.nx], this.dist[h + this.nx + 1])), n);
    }
    heightAt(t, e) {
      return this.sample(t, e, this._tmp || (this._tmp = {})).h;
    }
    buildMeshes(t) {
      let e = new se(),
        n = this.track,
        i = this.biome,
        r = this.nx,
        a = new Uint8Array(this.cx * this.cz),
        o = Tr + en * 0.75;
      for (let d = 0; d < n.n; d += 6) {
        let f = Math.floor((n.px[d] - this.x0) / en),
          m = Math.floor((n.pz[d] - this.z0) / en),
          x = Math.ceil(o / en);
        for (let p = -x; p <= x; p++)
          for (let g = -x; g <= x; g++) {
            let v = f + g,
              y = m + p;
            if (v < 0 || y < 0 || v >= this.cx || y >= this.cz) continue;
            let _ = this.x0 + (v + 0.5) * en,
              T = this.z0 + (y + 0.5) * en,
              M = _ - n.px[d],
              A = T - n.pz[d];
            M * M + A * A < o * o && (a[y * this.cx + v] = 1);
          }
      }
      let l = new Ye({ vertexColors: !0, map: t });
      ((l.onBeforeCompile = (d) => {
        ((d.vertexShader =
          `varying vec2 vWXZ;
` +
          d.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
 vWXZ = position.xz;`,
          )),
          (d.fragmentShader =
            `varying vec2 vWXZ;
float tbh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float tbn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(tbh(i),tbh(i+vec2(1,0)),f.x), mix(tbh(i+vec2(0,1)),tbh(i+vec2(1,1)),f.x), f.y); }
` +
            d.fragmentShader.replace(
              '#include <map_fragment>',
              `#include <map_fragment>
 float tbm = tbn(vWXZ * 0.018) * 0.6 + tbn(vWXZ * 0.09) * 0.4; diffuseColor.rgb *= 0.86 + tbm * 0.28;`,
            )));
      }),
        (this.material = l));
      let c = Ti + 1,
        h = [];
      for (let d = 0; d < Ti; d++)
        for (let f = 0; f < Ti; f++) {
          let m = d * c + f,
            x = m + 1,
            p = m + c,
            g = p + 1;
          h.push(m, p, x, x, p, g);
        }
      let u = new ct();
      for (let d = 0; d < this.cz; d++)
        for (let f = 0; f < this.cx; f++) {
          if (!a[d * this.cx + f]) continue;
          let m = new Float32Array(c * c * 3),
            x = new Float32Array(c * c * 3),
            p = new Float32Array(c * c * 3),
            g = new Float32Array(c * c * 2);
          for (let _ = 0; _ < c; _++)
            for (let T = 0; T < c; T++) {
              let M = f * Ti + T,
                A = d * Ti + _,
                R = A * r + M,
                b = this.x0 + M * Le,
                w = this.z0 + A * Le,
                I = _ * c + T,
                L = this.h[R];
              ((m[I * 3] = b), (m[I * 3 + 1] = L), (m[I * 3 + 2] = w));
              let D = this.h[A * r + Math.max(0, M - 1)],
                W = this.h[A * r + Math.min(r - 1, M + 1)],
                tt = this.h[Math.max(0, A - 1) * r + M],
                Y = this.h[Math.min(this.nz - 1, A + 1) * r + M],
                st = (W - D) / (2 * Le),
                V = (Y - tt) / (2 * Le),
                at = 1 / Math.sqrt(st * st + 1 + V * V);
              ((x[I * 3] = -st * at), (x[I * 3 + 1] = at), (x[I * 3 + 2] = -V * at));
              let ft = Math.sqrt(st * st + V * V);
              (i.colorAt(u, b, w, L, ft, this.dist[R], n.halfW), (p[I * 3] = u.r), (p[I * 3 + 1] = u.g), (p[I * 3 + 2] = u.b), (g[I * 2] = b / 7), (g[I * 2 + 1] = w / 7));
            }
          let v = new jt();
          (v.setAttribute('position', new Kt(m, 3)), v.setAttribute('normal', new Kt(x, 3)), v.setAttribute('color', new Kt(p, 3)), v.setAttribute('uv', new Kt(g, 2)), v.setIndex(h), v.computeBoundingSphere());
          let y = new ut(v, l);
          ((y.receiveShadow = !0), (y.matrixAutoUpdate = !1), e.add(y));
        }
      return e;
    }
    center() {
      let t = this.track.bounds;
      return { x: (t.minX + t.maxX) / 2, z: (t.minZ + t.maxZ) / 2, r: Math.hypot(t.maxX - t.minX, t.maxZ - t.minZ) / 2 };
    }
  };
function Vs(s, t) {
  let e = document.createElement('canvas');
  return ((e.width = s), (e.height = t), e);
}
function so(s, t = !0) {
  let e = new zn(s);
  return ((e.colorSpace = ze), t && (e.wrapS = e.wrapT = Ss), (e.anisotropy = 4), e);
}
var ay = (s, t, e) => `rgb(${s | 0},${t | 0},${e | 0})`;
function $d(s = 7) {
  let t = Vs(256, 256),
    e = t.getContext('2d'),
    n = new Ge(s),
    i = e.createImageData(256, 256);
  for (let r = 0; r < 256 * 256; r++) {
    let a = 205 + n.next() * 50;
    ((i.data[r * 4] = i.data[r * 4 + 1] = i.data[r * 4 + 2] = a), (i.data[r * 4 + 3] = 255));
  }
  e.putImageData(i, 0, 0);
  for (let r = 0; r < 400; r++) {
    e.fillStyle = `rgba(${n.next() < 0.5 ? '0,0,0' : '255,255,255'},${0.04 + n.next() * 0.06})`;
    let a = 2 + n.next() * 10;
    (e.beginPath(), e.arc(n.next() * 256, n.next() * 256, a, 0, Math.PI * 2), e.fill());
  }
  return so(t);
}
var Wd = {
  gravel: { base: [150, 136, 112], var: 36, rut: [128, 116, 96], speck: !0, edge: [110, 104, 80] },
  dirt: { base: [128, 98, 70], var: 26, rut: [104, 80, 58], speck: !0, edge: [96, 92, 60] },
  reddirt: { base: [168, 86, 48], var: 30, rut: [140, 70, 40], speck: !0, edge: [140, 110, 60] },
  sand: { base: [214, 196, 150], var: 18, rut: [196, 176, 130], ripples: !0, edge: [190, 180, 130] },
  snow: { base: [232, 238, 246], var: 10, rut: [176, 190, 208], edge: [245, 248, 252], icy: !0 },
  tarmac: { base: [62, 63, 68], var: 14, rut: [52, 53, 58], lines: !0, edge: [90, 96, 70] },
  volcanic: { base: [58, 56, 56], var: 22, rut: [46, 44, 44], speck: !0, edge: [60, 72, 50] },
  whitegravel: { base: [206, 198, 178], var: 22, rut: [186, 178, 158], speck: !0, edge: [150, 150, 100] },
  mud: { base: [112, 70, 44], var: 20, rut: [86, 54, 36], speck: !0, edge: [70, 90, 46] },
  fairway: { base: [92, 150, 62], var: 10, rut: [84, 136, 56], stripes: !0, edge: [70, 120, 50] },
};
function Xd(s, t = 3) {
  let e = Wd[s] || Wd.gravel,
    n = 256,
    i = 512,
    r = Vs(n, i),
    a = r.getContext('2d'),
    o = new Ge(t),
    l = a.createImageData(n, i);
  for (let c = 0; c < i; c++)
    for (let h = 0; h < n; h++) {
      let u = h / n,
        d = e.base[0],
        f = e.base[1],
        m = e.base[2],
        x = Math.exp(-Math.pow((u - 0.32) / 0.06, 2)) + Math.exp(-Math.pow((u - 0.68) / 0.06, 2));
      ((d += (e.rut[0] - e.base[0]) * x), (f += (e.rut[1] - e.base[1]) * x), (m += (e.rut[2] - e.base[2]) * x));
      let p = Math.max(0, Math.max(0.1 - u, u - 0.9) / 0.1);
      if (((d += (e.edge[0] - d) * p), (f += (e.edge[1] - f) * p), (m += (e.edge[2] - m) * p), e.stripes)) {
        let y = Math.floor(u * 8) % 2 ? 1.08 : 0.94;
        ((d *= y), (f *= y), (m *= y));
      }
      if (e.ripples) {
        let y = Math.sin(c * 0.18 + Math.sin(h * 0.05) * 2) * 6;
        ((d += y), (f += y), (m += y));
      }
      let g = (o.next() - 0.5) * e.var,
        v = (c * n + h) * 4;
      ((l.data[v] = d + g), (l.data[v + 1] = f + g), (l.data[v + 2] = m + g), (l.data[v + 3] = 255));
    }
  if ((a.putImageData(l, 0, 0), e.speck))
    for (let c = 0; c < 2600; c++) {
      let h = o.next() < 0.5 ? 0.7 : 1.25;
      a.fillStyle = ay(e.base[0] * h, e.base[1] * h, e.base[2] * h);
      let u = 1 + o.next() * 2.5;
      a.fillRect(o.next() * n, o.next() * i, u, u);
    }
  if (e.icy)
    for (let c = 0; c < 30; c++) ((a.fillStyle = 'rgba(160,190,220,0.25)'), a.beginPath(), a.ellipse(n * (0.25 + o.next() * 0.5), o.next() * i, 10 + o.next() * 20, 20 + o.next() * 50, 0, 0, Math.PI * 2), a.fill());
  if (e.lines) {
    ((a.fillStyle = 'rgba(235,235,225,0.9)'), a.fillRect(n * 0.085, 0, 5, i), a.fillRect(n * 0.915 - 5, 0, 5, i));
    for (let c = 0; c < i; c += 64) a.fillRect(n / 2 - 3, c, 6, 32);
    for (let c = 0; c < 8; c++) ((a.fillStyle = `rgba(30,30,34,${0.25 + o.next() * 0.25})`), a.fillRect(n * (0.15 + o.next() * 0.6), o.next() * i, 20 + o.next() * 50, 20 + o.next() * 60));
  }
  return so(r);
}
function ji(s, t = {}) {
  let e = t.w || 512,
    n = t.h || 128,
    i = Vs(e, n),
    r = i.getContext('2d');
  if (((r.fillStyle = t.bg || '#c8102e'), r.fillRect(0, 0, e, n), t.checker)) {
    let a = n / 4;
    for (let o = 0; o < e / a; o++) for (let l = 0; l < 4; l++) (o + l) % 2 && ((r.fillStyle = '#111'), r.fillRect(o * a, l * a, a, a));
  }
  return (
    s &&
      ((r.fillStyle = t.fg || '#fff'),
      (r.font = `900 ${t.size || Math.round(n * 0.62)}px Impact, "Arial Black", sans-serif`),
      (r.textAlign = 'center'),
      (r.textBaseline = 'middle'),
      t.stroke && ((r.lineWidth = 8), (r.strokeStyle = t.stroke), r.strokeText(s, e / 2, n / 2 + 4)),
      r.fillText(s, e / 2, n / 2 + 4)),
    so(i, !1)
  );
}
function qd() {
  return ji('', { w: 256, h: 64, bg: '#fff', checker: !0 });
}
function mh(s = 1) {
  let t = Vs(256, 128),
    e = t.getContext('2d');
  ((e.fillStyle = '#ffd21a'), e.fillRect(0, 0, 256, 128), (e.fillStyle = '#111'));
  for (let n = 0; n < 3; n++) {
    let i = 40 + n * 70;
    (e.beginPath(),
      s > 0
        ? (e.moveTo(i, 14), e.lineTo(i + 40, 64), e.lineTo(i, 114), e.lineTo(i + 22, 114), e.lineTo(i + 62, 64), e.lineTo(i + 22, 14))
        : (e.moveTo(i + 62, 14), e.lineTo(i + 22, 64), e.lineTo(i + 62, 114), e.lineTo(i + 40, 114), e.lineTo(i, 64), e.lineTo(i + 40, 14)),
      e.fill());
  }
  return so(t, !1);
}
function Yd(s = 5) {
  let e = Vs(256, 256),
    n = e.getContext('2d'),
    i = new Ge(s),
    r = new Float32Array(256 * 256);
  for (let l = 0; l < 60; l++) {
    let c = i.int(1, 6),
      h = i.int(1, 6),
      u = i.range(0, 6.28),
      d = 1 / (c + h);
    for (let f = 0; f < 256; f++) for (let m = 0; m < 256; m++) r[f * 256 + m] += d * Math.sin(((m * c + f * h) / 256) * Math.PI * 2 + u);
  }
  let a = n.createImageData(256, 256);
  for (let l = 0; l < 256; l++)
    for (let c = 0; c < 256; c++) {
      let h = r[l * 256 + ((c + 1) % 256)] - r[l * 256 + ((c + 256 - 1) % 256)],
        u = r[((l + 1) % 256) * 256 + c] - r[((l + 256 - 1) % 256) * 256 + c],
        d = -h * 2,
        f = -u * 2,
        m = 1,
        x = Math.hypot(d, f, m),
        p = (l * 256 + c) * 4;
      ((a.data[p] = ((d / x) * 0.5 + 0.5) * 255), (a.data[p + 1] = ((f / x) * 0.5 + 0.5) * 255), (a.data[p + 2] = ((m / x) * 0.5 + 0.5) * 255), (a.data[p + 3] = 255));
    }
  n.putImageData(a, 0, 0);
  let o = new zn(e);
  return ((o.wrapS = o.wrapT = Ss), o);
}
function Zd() {
  let s = Vs(64, 64),
    t = s.getContext('2d'),
    e = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return (e.addColorStop(0, 'rgba(255,255,255,1)'), e.addColorStop(0.4, 'rgba(255,255,255,0.6)'), e.addColorStop(1, 'rgba(255,255,255,0)'), (t.fillStyle = e), t.fillRect(0, 0, 64, 64), new zn(s));
}
function Jd(s, t, e, n = !1) {
  let i = s.n,
    r = s.halfW,
    a = 1,
    o = [-(r + a), -r, r, r + a],
    l = [0, 0.1, 0.9, 1],
    c = [-0.07, 0.02, 0.02, -0.07],
    h = o.length,
    u = new Float32Array(i * h * 3),
    d = new Float32Array(i * h * 2),
    f = new Float32Array(i * h * 3);
  for (let T = 0; T < i; T++) {
    let M = s.hd[T],
      A = Math.cos(M),
      R = -Math.sin(M);
    for (let b = 0; b < h; b++) {
      let w = T * h + b;
      ((u[w * 3] = s.px[T] + A * o[b]), (u[w * 3 + 1] = s.py[T] + c[b]), (u[w * 3 + 2] = s.pz[T] + R * o[b]), (d[w * 2] = l[b]), (d[w * 2 + 1] = (T * ue) / 12), (f[w * 3 + 1] = 1));
    }
  }
  let m = [];
  for (let T = 0; T < i - 1; T++)
    for (let M = 0; M < h - 1; M++) {
      let A = T * h + M,
        R = A + 1,
        b = A + h,
        w = b + 1;
      m.push(A, b, R, R, b, w);
    }
  let x = new jt();
  (x.setAttribute('position', new Kt(u, 3)), x.setAttribute('normal', new Kt(f, 3)), x.setAttribute('uv', new Kt(d, 2)), x.setIndex(m), x.computeVertexNormals(), x.computeBoundingSphere());
  let p = Xd(t, e),
    g = t === 'tarmac' ? (n ? 0.28 : 0.82) : t === 'snow' ? 0.55 : n ? 0.6 : 0.97,
    y =
      t === 'tarmac' || t === 'snow' || n
        ? new Te({ map: p, roughness: g, metalness: 0, envMapIntensity: n ? 0.9 : 0.35, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
        : new Ye({ map: p, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    _ = new ut(x, y);
  return ((_.receiveShadow = !0), _);
}
function Ar(s, t) {
  let e = s.hd[t];
  return { x: s.px[t], y: s.py[t], z: s.pz[t], h: e, lx: Math.cos(e), lz: -Math.sin(e) };
}
function Rr(s, t, e, n = {}) {
  let i = Ar(s, t),
    r = new se(),
    a = s.halfW + 1.8,
    o = new Ye({ color: n.post || 2236962 }),
    l = new Gt(0.35, 5.2, 0.35);
  for (let h of [-1, 1]) {
    let u = new ut(l, o);
    (u.position.set(h * a, 2.6, 0), (u.castShadow = !0), r.add(u));
  }
  let c = new ut(new Gt(a * 2 + 0.4, 1.3, 0.2), [
    o,
    o,
    o,
    o,
    new he({ map: ji(e, { bg: n.bg || '#c8102e', fg: '#fff', w: 1024, h: 128 }) }),
    new he({ map: ji(e, { bg: n.bg || '#c8102e', fg: '#fff', w: 1024, h: 128 }) }),
  ]);
  return ((c.position.y = 4.9), r.add(c), r.position.set(i.x, i.y, i.z), (r.rotation.y = i.h), r);
}
function gh(s, t, e = !0) {
  let n = Ar(s, t),
    i = new ut(new He(s.width, 1.6), new Ye({ map: e ? qd() : null, color: e ? 16777215 : 15658734, polygonOffset: !0, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  i.rotation.x = -Math.PI / 2;
  let r = new se();
  return (r.add(i), r.position.set(n.x, n.y + 0.03, n.z), (r.rotation.y = n.h), r);
}
function xh(s, t, e, n, i) {
  let r = Ar(s, t),
    a = new se(),
    o = new ut(new ye(0.06, 0.06, 1.4), new Ye({ color: 4473924 }));
  ((o.position.y = 0.7), a.add(o));
  let l = new ut(new He(1.4, 0.7), new he({ map: ji(n, { w: 256, h: 128, bg: i?.bg || '#ffffff', fg: i?.fg || '#111' }), side: De }));
  ((l.position.y = 1.45), a.add(l));
  let c = s.halfW + 1.8;
  return (a.position.set(r.x + r.lx * c * e, r.y, r.z + r.lz * c * e), (a.rotation.y = r.h + Math.PI), a);
}
var ro = null;
function Kd(s, t, e, n) {
  ro || (ro = { l: mh(-1), r: mh(1) });
  let i = Ar(s, t),
    r = new se(),
    a = new ut(new He(1.6, 0.8), new he({ map: n > 0 ? ro.l : ro.r, side: De }));
  ((a.position.y = 1), r.add(a));
  let o = new ut(new Gt(0.08, 0.7, 0.08), new Ye({ color: 3355443 }));
  ((o.position.y = 0.35), r.add(o));
  let l = s.halfW + 2.2;
  return (r.position.set(i.x + i.lx * l * e, i.y, i.z + i.lz * l * e), (r.rotation.y = i.h + Math.PI), r);
}
function jd(s, t, e, n, i) {
  let r = [],
    a = s.halfW + 5.5;
  for (let d = t; d <= e; d += 3) {
    let f = Ar(s, d),
      m = f.x + f.lx * a * n,
      x = f.z + f.lz * a * n;
    r.push(new P(m, (i ? i(m, x) : f.y) + 0.9, x));
  }
  let o = new se();
  if (r.length < 2) return o;
  let l = new gr(r),
    c = new ut(new Ua(l, r.length * 3, 0.03, 4), new he({ color: 15606306 }));
  o.add(c);
  let h = new Ye({ color: 14540253 }),
    u = new ye(0.03, 0.03, 1);
  for (let d = 0; d < r.length; d += 2) {
    let f = new ut(u, h);
    (f.position.copy(r[d]), (f.position.y -= 0.45), o.add(f));
  }
  return o;
}
var _t = (s, t, e) => new ct(s, t, e),
  Qd = [
    {
      id: 'australia',
      name: 'Australia',
      rally: 'Red Centre Rally',
      accent: '#d9531e',
      stageCount: 5,
      blurb: 'Endless red sand tracks through the outback, ghost gums and spinifex. Mind the kangaroos.',
      surfaces: [{ w: 1, v: 'reddirt' }],
      offroad: 'desert',
      terrain: { amp: 10, freq: 1 / 520, ridge: 8, detail: 1, water: null },
      landmark: 'uluru',
      realism: { posts: 'white', poles: !0, fence: 'wire', outcrops: 0.6 },
      track: { minR: 22, maxR: 230, straightMin: 40, straightMax: 160, hairpinChance: 0.02, angleMax: 95, crestRate: 0.12, jumpRate: 0.4, width: 7, maxGrade: 0.07, chainChance: 0.2 },
      weather: [
        { w: 5, v: 'safari' },
        { w: 2, v: 'haze' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'storm' },
        { w: 1, v: 'dusk' },
        { w: 1, v: 'sandstorm' },
        { w: 1, v: 'heatwave' },
      ],
      palette: {
        grass: _t(0.7, 0.42, 0.24),
        grass2: _t(0.62, 0.38, 0.22),
        dry: _t(0.64, 0.58, 0.3),
        dryAmt: 0.5,
        rock: _t(0.6, 0.3, 0.18),
        shoulder: _t(0.72, 0.38, 0.2),
        shore: _t(0.7, 0.5, 0.3),
        far: _t(0.62, 0.36, 0.24),
      },
      props: [
        { t: 'gumtree', n: 26, near: 8, far: 180, clump: 0.3 },
        { t: 'tallgrass', n: 90, near: 3.5, far: 50 },
        { t: 'termite', n: 14, near: 6, far: 70 },
        { t: 'rock', n: 16, near: 6, far: 100, red: !0 },
        { t: 'kangaroo', n: 6, near: 10, far: 60, clump: 0.6 },
        { t: 'bush', n: 24, near: 5, far: 80, dry: !0 },
      ],
      names: {
        a: ['Alice', 'Coober', 'Wattle', 'Dingo', 'Billabong', 'Kata', 'Mulga', 'Spinifex', 'Gibber', 'Yulara'],
        b: [' Springs', ' Creek', ' Flat', ' Gap', ' Downs', ' Plain', ' Range', ' Station', ' Ridge', ' Well'],
        c: ['Run', 'Track', 'Dash', 'Crossing', 'Sprint', 'Loop', 'Gallop', 'Trail', 'Haul', 'Road'],
      },
    },
    {
      id: 'iceland',
      name: 'Iceland',
      rally: 'Fire & Ice Rally',
      accent: '#3a7bd5',
      stageCount: 5,
      blurb: 'Black volcanic gravel, mossy lava fields and steaming hills under a smoking volcano.',
      surfaces: [{ w: 1, v: 'volcanic' }],
      offroad: 'moss',
      terrain: { amp: 26, freq: 1 / 360, ridge: 20, detail: 2.2, water: -10 },
      landmark: 'volcano',
      realism: { posts: 'snow', poles: !1, outcrops: 1.4 },
      track: { minR: 16, maxR: 170, straightMin: 24, straightMax: 110, hairpinChance: 0.05, angleMax: 120, crestRate: 0.14, jumpRate: 0.5, width: 6, maxGrade: 0.1, chainChance: 0.3 },
      weather: [
        { w: 3, v: 'overcast' },
        { w: 2, v: 'drizzle' },
        { w: 2, v: 'arctic' },
        { w: 2, v: 'fog' },
        { w: 1, v: 'night' },
        { w: 1, v: 'blizzard' },
        { w: 1, v: 'aurora' },
        { w: 1, v: 'windy' },
      ],
      palette: {
        grass: _t(0.36, 0.46, 0.28),
        grass2: _t(0.3, 0.4, 0.26),
        dry: _t(0.22, 0.22, 0.22),
        dryAmt: 0.7,
        rock: _t(0.2, 0.2, 0.21),
        shoulder: _t(0.24, 0.23, 0.23),
        shore: _t(0.18, 0.18, 0.19),
        far: _t(0.3, 0.34, 0.32),
      },
      props: [
        { t: 'rock', n: 40, near: 4, far: 110 },
        { t: 'boulder', n: 8, near: 14, far: 120 },
        { t: 'heather', n: 50, near: 4, far: 60 },
        { t: 'cabin', n: 2, near: 18, far: 80 },
        { t: 'sheep', n: 5, near: 10, far: 60, clump: 0.6 },
      ],
      names: {
        a: ['Hekla', 'Katla', 'Vik', 'Geysir', 'Sk\xF3ga', '\xDEing', 'Myvatn', 'Laki', 'Askja', 'Eld'],
        b: ['foss', 'vellir', 'fell', 'dalur', 'hraun', 'sandur', 'j\xF6kull', 'nes', 'vatn', 'gil'],
        c: ['Lava Run', 'Ash Road', 'Black Sands', 'Steam Pass', 'Crater Loop', 'Moss Track', 'Rift', 'Fissure', 'Ridge', 'Sprint'],
      },
    },
    {
      id: 'mexico',
      name: 'Mexico',
      rally: 'Sierra Madre Rally',
      accent: '#1d8a4a',
      stageCount: 5,
      blurb: 'Dusty high-altitude dirt roads, cactus forests and an ancient pyramid watching the stage.',
      surfaces: [{ w: 1, v: 'dirt' }],
      offroad: 'desert',
      terrain: { amp: 30, freq: 1 / 400, ridge: 22, detail: 1.6, water: null },
      landmark: 'pyramid',
      realism: { poles: !0, fence: 'wire', outcrops: 0.9 },
      track: { minR: 15, maxR: 150, straightMin: 22, straightMax: 100, hairpinChance: 0.07, angleMax: 130, crestRate: 0.12, jumpRate: 0.4, width: 6, maxGrade: 0.11, chainChance: 0.35 },
      weather: [
        { w: 5, v: 'haze' },
        { w: 3, v: 'clear' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'storm' },
        { w: 1, v: 'heatwave' },
        { w: 1, v: 'sandstorm' },
      ],
      palette: {
        grass: _t(0.6, 0.54, 0.36),
        grass2: _t(0.54, 0.5, 0.34),
        dry: _t(0.72, 0.62, 0.44),
        dryAmt: 0.6,
        rock: _t(0.55, 0.45, 0.36),
        shoulder: _t(0.62, 0.52, 0.38),
        shore: _t(0.6, 0.5, 0.4),
        far: _t(0.55, 0.5, 0.42),
      },
      props: [
        { t: 'cactus', n: 50, near: 4.5, far: 120, clump: 0.4 },
        { t: 'agave', n: 40, near: 4, far: 60 },
        { t: 'rock', n: 18, near: 6, far: 90 },
        { t: 'bush', n: 24, near: 5, far: 70, dry: !0 },
        { t: 'house', n: 3, near: 18, far: 80 },
      ],
      names: {
        a: ['Sierra', 'Barranca', 'Cerro', 'Valle', 'Mesa', 'Arroyo', 'Loma', 'Ca\xF1\xF3n', 'Paso', 'Rancho'],
        b: [' Alta', ' Seca', ' Verde', ' Roja', ' Grande', ' Vieja', ' del Sol', ' Azul', ' Blanca', ' Chica'],
        c: ['Run', 'Dust Bowl', 'Pass', 'Climb', 'Descent', 'Cactus Road', 'Sprint', 'Loop', 'Trail', 'Crossing'],
      },
    },
    {
      id: 'italy',
      name: 'Italy',
      rally: 'Tuscan Hills Rally',
      accent: '#c8102e',
      stageCount: 5,
      blurb: 'White gravel strade bianche between vineyards and cypress avenues to a hilltop bell tower.',
      surfaces: [
        { w: 4, v: 'whitegravel' },
        { w: 1, v: 'tarmac' },
      ],
      offroad: 'grass',
      terrain: { amp: 36, freq: 1 / 380, ridge: 10, detail: 1.4, water: null },
      landmark: 'tower',
      realism: { posts: 'white', poles: !0, outcrops: 0.3 },
      track: { minR: 14, maxR: 140, straightMin: 20, straightMax: 90, hairpinChance: 0.06, angleMax: 125, crestRate: 0.12, jumpRate: 0.3, width: 6, maxGrade: 0.11, chainChance: 0.4 },
      weather: [
        { w: 4, v: 'clear' },
        { w: 3, v: 'golden' },
        { w: 2, v: 'haze' },
        { w: 1, v: 'drizzle' },
        { w: 1, v: 'dawn' },
        { w: 1, v: 'heatwave' },
        { w: 1, v: 'mist' },
        { w: 1, v: 'hail' },
      ],
      palette: {
        grass: _t(0.44, 0.5, 0.24),
        grass2: _t(0.5, 0.52, 0.26),
        dry: _t(0.66, 0.58, 0.34),
        dryAmt: 0.5,
        rock: _t(0.6, 0.56, 0.48),
        shoulder: _t(0.78, 0.74, 0.64),
        shore: _t(0.6, 0.58, 0.5),
        far: _t(0.5, 0.52, 0.4),
      },
      props: [
        { t: 'cypress', n: 40, near: 6, far: 150, clump: 0.55 },
        { t: 'vines', n: 24, near: 8, far: 70 },
        { t: 'olive', n: 26, near: 7, far: 120, clump: 0.4 },
        { t: 'house', n: 4, near: 18, far: 90 },
        { t: 'bush', n: 20, near: 4, far: 60 },
      ],
      names: {
        a: ['Monte', 'San', 'Castel', 'Poggio', 'Villa', 'Colle', 'Pieve', 'Rocca', 'Borgo', 'Val'],
        b: ['alcino', ' Gimignano', 'nuovo', ' Bonizzi', ' Antinori', ' Salvi', ' a Elsa', " d'Orcia", ' Chianti', ' di Siena'],
        c: ['Strada Bianca', 'Vigneto', 'Cipressi', 'Salita', 'Discesa', 'Sprint', 'Loop', 'Crinale', 'Valle', 'Corsa'],
      },
    },
    {
      id: 'ireland',
      name: 'Ireland',
      rally: 'Emerald Lanes Rally',
      accent: '#169b62',
      stageCount: 5,
      blurb: 'Narrow bumpy tarmac lanes between stone walls, emerald fields and a lonely round tower.',
      surfaces: [
        { w: 3, v: 'tarmac' },
        { w: 1, v: 'gravel' },
      ],
      offroad: 'grass',
      terrain: { amp: 22, freq: 1 / 300, ridge: 8, detail: 1.6, water: -8 },
      landmark: 'castle',
      realism: { posts: 'white', poles: !0, outcrops: 0.3 },
      track: { minR: 13, maxR: 120, straightMin: 16, straightMax: 70, hairpinChance: 0.04, angleMax: 120, crestRate: 0.16, jumpRate: 0.35, width: 5.5, maxGrade: 0.1, chainChance: 0.45 },
      weather: [
        { w: 4, v: 'drizzle' },
        { w: 3, v: 'overcast' },
        { w: 2, v: 'clear' },
        { w: 1, v: 'fog' },
        { w: 2, v: 'windy' },
        { w: 1, v: 'rainbow' },
        { w: 1, v: 'mist' },
      ],
      palette: {
        grass: _t(0.26, 0.52, 0.2),
        grass2: _t(0.32, 0.58, 0.24),
        dry: _t(0.4, 0.46, 0.26),
        dryAmt: 0.3,
        rock: _t(0.45, 0.45, 0.43),
        shoulder: _t(0.36, 0.44, 0.28),
        shore: _t(0.5, 0.5, 0.44),
        far: _t(0.3, 0.45, 0.32),
      },
      props: [
        { t: 'wall', special: !0 },
        { t: 'broadleaf', n: 22, near: 8, far: 140, clump: 0.5 },
        { t: 'sheep', n: 12, near: 8, far: 60, clump: 0.7 },
        { t: 'gorse', n: 30, near: 4, far: 60 },
        { t: 'cabin', n: 3, near: 16, far: 80 },
        { t: 'rock', n: 10, near: 6, far: 80 },
      ],
      names: {
        a: ['Bally', 'Kil', 'Glen', 'Drum', 'Lough', 'Carrig', 'Knock', 'Ennis', 'Rath', 'Tullamore'],
        b: ['kerry', 'darragh', 'more', 'shannon', 'na', 'beg', 'corran', 'mullen', 'leigh', 'dew'],
        c: ['Lanes', 'Boreen', 'Hill', 'Bog Road', 'Cross', 'Glen', 'Sprint', 'Loop', 'Climb', 'Stone Walls'],
      },
    },
    {
      id: 'egypt',
      name: 'Egypt',
      rally: 'Pharaoh Dunes Rally',
      accent: '#c09a3e',
      stageCount: 5,
      blurb: 'Soft sand pistes between golden dunes and date-palm oases, with the Great Pyramids on the horizon.',
      surfaces: [{ w: 1, v: 'sand' }],
      offroad: 'desert',
      terrain: { amp: 14, freq: 1 / 240, ridge: 16, detail: 0.6, water: -9 },
      landmark: 'pyramids',
      realism: { poles: !0, outcrops: 0.3 },
      track: { minR: 20, maxR: 200, straightMin: 30, straightMax: 140, hairpinChance: 0.02, angleMax: 100, crestRate: 0.16, jumpRate: 0.45, width: 7, maxGrade: 0.08, chainChance: 0.25 },
      weather: [
        { w: 5, v: 'safari' },
        { w: 3, v: 'haze' },
        { w: 2, v: 'golden' },
        { w: 2, v: 'dawn' },
        { w: 2, v: 'sandstorm' },
        { w: 1, v: 'heatwave' },
      ],
      palette: {
        grass: _t(0.86, 0.74, 0.5),
        grass2: _t(0.82, 0.7, 0.46),
        dry: _t(0.9, 0.8, 0.56),
        dryAmt: 0.5,
        rock: _t(0.7, 0.58, 0.42),
        shoulder: _t(0.84, 0.72, 0.5),
        shore: _t(0.6, 0.62, 0.36),
        far: _t(0.85, 0.72, 0.5),
      },
      props: [
        { t: 'palm', n: 14, near: 8, far: 120, clump: 0.7, water: !1 },
        { t: 'rock', n: 10, near: 6, far: 100 },
        { t: 'camel', n: 5, near: 14, far: 80, clump: 0.6 },
        { t: 'bush', n: 10, near: 6, far: 60, dry: !0 },
      ],
      names: {
        a: ['Giza', 'Siwa', 'Luxor', 'Aswan', 'Dahab', 'Faiyum', 'Saqqara', 'Karnak', 'Bahariya', 'Dakhla'],
        b: [' Oasis', ' Dunes', ' Sands', ' Wadi', ' Erg', ' Gate', ' Plateau', ' Valley', ' Basin', ' Pass'],
        c: ['Piste', 'Dune Run', 'Crossing', 'Sprint', 'Mirage', 'Caravan', 'Loop', 'Track', 'Sphinx Road', 'Haul'],
      },
    },
    {
      id: 'canada',
      name: 'Canada',
      rally: 'Rocky Mountain Rally',
      accent: '#d52b1e',
      stageCount: 5,
      blurb: 'Fast logging roads past glacier-blue lakes and dark spruce forests below towering peaks.',
      surfaces: [{ w: 1, v: 'gravel' }],
      offroad: 'forest',
      terrain: { amp: 40, freq: 1 / 420, ridge: 26, detail: 1.8, water: -12 },
      landmark: 'peak',
      realism: { posts: 'white', poles: !0, fence: 'zigzag', outcrops: 1 },
      track: { minR: 16, maxR: 180, straightMin: 28, straightMax: 120, hairpinChance: 0.04, angleMax: 115, crestRate: 0.11, jumpRate: 0.4, width: 6, maxGrade: 0.1, chainChance: 0.3 },
      weather: [
        { w: 3, v: 'clear' },
        { w: 2, v: 'overcast' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'drizzle' },
        { w: 1, v: 'snowfall' },
        { w: 1, v: 'blizzard' },
        { w: 1, v: 'aurora' },
        { w: 1, v: 'mist' },
      ],
      palette: {
        grass: _t(0.3, 0.42, 0.22),
        grass2: _t(0.26, 0.38, 0.2),
        dry: _t(0.46, 0.44, 0.28),
        dryAmt: 0.3,
        rock: _t(0.42, 0.42, 0.42),
        shoulder: _t(0.5, 0.48, 0.4),
        shore: _t(0.5, 0.5, 0.46),
        far: _t(0.36, 0.42, 0.44),
      },
      props: [
        { t: 'pine', n: 110, near: 7, far: 170, clump: 0.8 },
        { t: 'birch', n: 14, near: 8, far: 100, clump: 0.5 },
        { t: 'rock', n: 16, near: 6, far: 90 },
        { t: 'cabin', n: 3, near: 16, far: 80 },
        { t: 'moose', n: 3, near: 14, far: 70 },
      ],
      names: {
        a: ['Banff', 'Jasper', 'Kicking', 'Moraine', 'Bow', 'Yoho', 'Maligne', 'Spray', 'Elk', 'Grizzly'],
        b: [' Lake', ' Valley', ' Horse', ' Ridge', ' River', ' Pass', ' Creek', ' Falls', ' Basin', ' Summit'],
        c: ['Logging Road', 'Spruce Run', 'Glacier Road', 'Sprint', 'Switchbacks', 'Loop', 'Trail', 'Haul', 'Descent', 'Climb'],
      },
    },
    {
      id: 'brazil',
      name: 'Brazil',
      rally: 'Rainforest Rally',
      accent: '#009c3b',
      stageCount: 5,
      blurb: 'Sticky red mud under a dripping jungle canopy, with a granite sugarloaf peak above the trees.',
      surfaces: [{ w: 1, v: 'mud' }],
      offroad: 'jungle',
      terrain: { amp: 34, freq: 1 / 340, ridge: 20, detail: 2, water: -11 },
      landmark: 'sugarloaf',
      realism: { poles: !0, outcrops: 0.5 },
      track: { minR: 13, maxR: 120, straightMin: 16, straightMax: 70, hairpinChance: 0.06, angleMax: 130, crestRate: 0.12, jumpRate: 0.35, width: 6, maxGrade: 0.11, chainChance: 0.45 },
      weather: [
        { w: 4, v: 'storm' },
        { w: 3, v: 'haze' },
        { w: 2, v: 'drizzle' },
        { w: 1, v: 'golden' },
        { w: 2, v: 'monsoon' },
        { w: 1, v: 'rainbow' },
      ],
      palette: {
        grass: _t(0.2, 0.42, 0.16),
        grass2: _t(0.16, 0.36, 0.14),
        dry: _t(0.3, 0.44, 0.18),
        dryAmt: 0.3,
        rock: _t(0.4, 0.36, 0.3),
        shoulder: _t(0.48, 0.28, 0.18),
        shore: _t(0.42, 0.34, 0.24),
        far: _t(0.18, 0.36, 0.2),
      },
      props: [
        { t: 'broadleaf', n: 130, near: 6, far: 160, clump: 0.85 },
        { t: 'palm', n: 30, near: 6, far: 120, clump: 0.5 },
        { t: 'bamboo', n: 20, near: 5, far: 50 },
        { t: 'bush', n: 60, near: 4, far: 60 },
      ],
      names: {
        a: ['Amaz\xF4nia', 'Serra', 'Rio', 'Mata', 'Floresta', 'Ilha', 'Vale', 'Morro', 'Cachoeira', 'Parati'],
        b: [' Verde', ' Grande', ' do Sol', ' Azul', ' Negra', ' Alta', ' Bonita', ' Funda', ' Escura', ' Clara'],
        c: ['Lama', 'Trilha', 'Jungle Run', 'Mud Bath', 'Sprint', 'Loop', 'Canopy Road', 'River Run', 'Climb', 'Descent'],
      },
    },
    {
      id: 'switzerland',
      name: 'Switzerland',
      rally: 'Alpine Pass Rally',
      accent: '#ff0000',
      stageCount: 5,
      blurb: 'Hairpin-stacked mountain tarmac, wooden chalets and the jagged Matterhorn overhead.',
      surfaces: [{ w: 1, v: 'tarmac' }],
      offroad: 'grass',
      terrain: { amp: 72, freq: 1 / 320, ridge: 40, detail: 2.4, water: null },
      landmark: 'matterhorn',
      realism: { posts: 'snow', poles: !1, outcrops: 1.2 },
      track: { minR: 11, maxR: 100, straightMin: 14, straightMax: 60, hairpinChance: 0.18, angleMax: 160, crestRate: 0.05, jumpRate: 0.15, width: 6, maxGrade: 0.12, chainChance: 0.45, devLimit: 125 },
      weather: [
        { w: 4, v: 'clear' },
        { w: 2, v: 'overcast' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'snowfall' },
        { w: 1, v: 'night' },
        { w: 1, v: 'hail' },
        { w: 1, v: 'mist' },
        { w: 1, v: 'blizzard' },
      ],
      palette: {
        grass: _t(0.3, 0.5, 0.22),
        grass2: _t(0.36, 0.54, 0.26),
        dry: _t(0.44, 0.46, 0.3),
        dryAmt: 0.2,
        rock: _t(0.5, 0.5, 0.5),
        shoulder: _t(0.44, 0.46, 0.4),
        shore: _t(0.5, 0.5, 0.48),
        far: _t(0.62, 0.66, 0.72),
      },
      props: [
        { t: 'guardrail', special: !0 },
        { t: 'pine', n: 60, near: 7, far: 160, clump: 0.75 },
        { t: 'chalet', n: 5, near: 16, far: 90 },
        { t: 'cow', n: 6, near: 10, far: 60, clump: 0.6 },
        { t: 'rock', n: 14, near: 6, far: 80 },
      ],
      names: {
        a: ['Grimsel', 'Furka', 'Susten', 'Klausen', 'Nufenen', 'Gotthard', 'Albula', 'Julier', 'Oberalp', 'Bernina'],
        b: [' Pass', ' Kehre', ' H\xF6he', ' Alp', ' Tal', ' Grat', ' Joch', ' Spitz', ' Blick', ' Matte'],
        c: ['Hairpins', 'Climb', 'Descent', 'Sprint', 'Tremola', 'Loop', 'Switchbacks', 'Summit', 'Kehren', 'Road'],
      },
    },
    {
      id: 'norway',
      name: 'Norway',
      rally: 'Fjord Rally',
      accent: '#ba0c2f',
      stageCount: 5,
      blurb: 'Rain-slick roads clinging above deep fjords, red boathouses and waterfalls off sheer cliffs.',
      surfaces: [
        { w: 2, v: 'tarmac' },
        { w: 1, v: 'gravel' },
      ],
      offroad: 'moss',
      terrain: { amp: 50, freq: 1 / 300, ridge: 32, detail: 2, water: -14 },
      landmark: 'peak',
      realism: { posts: 'snow', poles: !0, outcrops: 1.2 },
      track: { minR: 13, maxR: 130, straightMin: 18, straightMax: 80, hairpinChance: 0.09, angleMax: 140, crestRate: 0.08, jumpRate: 0.25, width: 6, maxGrade: 0.12, chainChance: 0.4 },
      weather: [
        { w: 4, v: 'drizzle' },
        { w: 3, v: 'overcast' },
        { w: 2, v: 'arctic' },
        { w: 1, v: 'fog' },
        { w: 1, v: 'aurora' },
        { w: 1, v: 'windy' },
        { w: 1, v: 'blizzard' },
      ],
      palette: {
        grass: _t(0.28, 0.44, 0.24),
        grass2: _t(0.24, 0.38, 0.22),
        dry: _t(0.38, 0.4, 0.3),
        dryAmt: 0.3,
        rock: _t(0.4, 0.42, 0.44),
        shoulder: _t(0.4, 0.42, 0.38),
        shore: _t(0.42, 0.44, 0.42),
        far: _t(0.34, 0.4, 0.44),
      },
      props: [
        { t: 'pine', n: 70, near: 7, far: 160, clump: 0.75 },
        { t: 'birch', n: 20, near: 8, far: 100, clump: 0.5 },
        { t: 'cabin', n: 5, near: 14, far: 80 },
        { t: 'rock', n: 20, near: 6, far: 90 },
      ],
      names: {
        a: ['Geiranger', 'Trollstig', 'Lofoten', 'Sogne', 'Hardanger', 'Aurland', 'Lyse', 'Stryn', 'Romsdal', 'Atlant'],
        b: ['fjord', 'vegen', 'dalen', 'nes', 'berg', 'vik', 'heia', 'botn', 'stranda', '\xF8y'],
        c: ['Fjord Road', 'Troll Climb', 'Cliff Run', 'Sprint', 'Hairpins', 'Loop', 'Waterfall Road', 'Tunnel Run', 'Descent', 'Rain Road'],
      },
    },
  ],
  tf = {
    volcanic: { name: 'Volcanic Gravel', mu: 0.74, rr: 0.032, dust: [0.28, 0.27, 0.27], loose: 1 },
    whitegravel: { name: 'White Gravel', mu: 0.77, rr: 0.03, dust: [0.86, 0.83, 0.75], loose: 1 },
    mud: { name: 'Mud', mu: 0.58, rr: 0.05, dust: [0.42, 0.28, 0.18], loose: 1 },
    desert: { name: 'Desert', mu: 0.56, rr: 0.075, dust: [0.85, 0.72, 0.5], loose: 1 },
    moss: { name: 'Moss', mu: 0.56, rr: 0.07, dust: [0.4, 0.5, 0.32], loose: 0.6, grass: !0 },
    jungle: { name: 'Jungle', mu: 0.5, rr: 0.09, dust: [0.3, 0.36, 0.2], loose: 0.8, grass: !0 },
  };
var Ve = {
    gravel: { name: 'Gravel', mu: 0.78, rr: 0.03, dust: [0.72, 0.66, 0.55], loose: 1 },
    dirt: { name: 'Dirt', mu: 0.74, rr: 0.032, dust: [0.55, 0.44, 0.32], loose: 1 },
    reddirt: { name: 'Red Dirt', mu: 0.72, rr: 0.032, dust: [0.75, 0.42, 0.25], loose: 1 },
    sand: { name: 'Sand', mu: 0.66, rr: 0.05, dust: [0.86, 0.79, 0.6], loose: 1 },
    snow: { name: 'Snow', mu: 0.52, rr: 0.03, dust: [0.95, 0.97, 1], loose: 1 },
    tarmac: { name: 'Tarmac', mu: 1.02, rr: 0.015, dust: [0.5, 0.5, 0.5], loose: 0 },
    fairway: { name: 'Fairway', mu: 0.8, rr: 0.028, dust: [0.45, 0.65, 0.3], loose: 0.6 },
    bunker: { name: 'Bunker', mu: 0.55, rr: 0.09, dust: [0.9, 0.84, 0.64], loose: 1 },
    ice: { name: 'Ice', mu: 0.26, rr: 0.012, dust: [0.9, 0.95, 1], loose: 0.2 },
    grass: { name: 'Grass', mu: 0.58, rr: 0.07, dust: [0.42, 0.58, 0.28], loose: 0.8, grass: !0 },
    heather: { name: 'Heather', mu: 0.54, rr: 0.08, dust: [0.45, 0.4, 0.35], loose: 0.8, grass: !0 },
    deepsnow: { name: 'Deep Snow', mu: 0.44, rr: 0.065, dust: [0.95, 0.97, 1], loose: 1 },
    savanna: { name: 'Savanna', mu: 0.55, rr: 0.08, dust: [0.78, 0.66, 0.4], loose: 0.9, grass: !0 },
    forest: { name: 'Undergrowth', mu: 0.55, rr: 0.09, dust: [0.35, 0.4, 0.25], loose: 0.8, grass: !0 },
    lawn: { name: 'Lawn', mu: 0.62, rr: 0.055, dust: [0.4, 0.62, 0.3], loose: 0.6, grass: !0 },
  },
  ne = (s, t, e) => new ct(s, t, e),
  Hn = [
    {
      id: 'scotland',
      name: 'Scotland',
      rally: 'Highland Links Rally',
      flag: '\u{1F3F4}',
      accent: '#2a5db0',
      blurb: 'Windswept moors, dry-stone walls and the birthplace of golf. Loose gravel, sheep and sideways drizzle.',
      surfaces: [
        { w: 14, v: 'gravel' },
        { w: 6, v: 'fairway' },
      ],
      offroad: 'heather',
      terrain: { amp: 30, freq: 1 / 380, ridge: 14, detail: 2, water: -9 },
      bunkers: !0,
      landmark: 'castle',
      realism: { posts: 'white', poles: !0, outcrops: 0.8 },
      track: { minR: 14, maxR: 150, straightMin: 18, straightMax: 85, hairpinChance: 0.05, angleMax: 120, crestRate: 0.08, jumpRate: 0.3, width: 6, maxGrade: 0.1, chainChance: 0.35 },
      weather: [
        { w: 3, v: 'overcast' },
        { w: 4, v: 'drizzle' },
        { w: 2, v: 'clear' },
        { w: 2, v: 'fog' },
        { w: 1, v: 'golden' },
        { w: 1, v: 'dawn' },
        { w: 1, v: 'windy' },
        { w: 1, v: 'mist' },
        { w: 1, v: 'rainbow' },
      ],
      palette: {
        grass: ne(0.34, 0.47, 0.22),
        grass2: ne(0.42, 0.52, 0.26),
        dry: ne(0.44, 0.33, 0.38),
        dryAmt: 0.75,
        rock: ne(0.42, 0.42, 0.4),
        shoulder: ne(0.5, 0.47, 0.36),
        shore: ne(0.55, 0.52, 0.42),
        far: ne(0.36, 0.42, 0.38),
      },
      props: [
        { t: 'heather', n: 110, near: 4, far: 60 },
        { t: 'gorse', n: 30, near: 4, far: 70 },
        { t: 'rock', n: 28, near: 4, far: 90 },
        { t: 'pine', n: 34, near: 10, far: 160, clump: 0.7 },
        { t: 'sheep', n: 9, near: 8, far: 60, clump: 0.6 },
        { t: 'flagpin', n: 4, near: 9, far: 30 },
        { t: 'stone', n: 3, near: 12, far: 70, clump: 0.85 },
        { t: 'wall', special: !0 },
        { t: 'boulder', n: 5, near: 14, far: 120 },
      ],
      names: {
        a: ['Glen', 'Loch', 'Ben', 'Strath', 'Kirk', 'Bal', 'Inver', 'Auch', 'Dun', 'Craig'],
        b: ['more', 'ness', 'dhu', 'garry', 'achan', 'lochy', 'rannoch', 'etive', 'lyon', 'shiel'],
        c: ['Moor', 'Links', 'Pass', 'Braes', 'Forest', 'Glen', 'Bothy Run', 'Fairway', 'Crags', 'Shore'],
      },
      sky: 'cool',
    },
    {
      id: 'florida',
      name: 'Florida, USA',
      rally: 'Sunshine Retirement Rally',
      flag: '\u{1F1FA}\u{1F1F8}',
      accent: '#ff7a3d',
      blurb: 'Gated golf communities, sandy cart paths, gator ponds and flamingos. Watch the speed bumps, sonny.',
      surfaces: [
        { w: 10, v: 'sand' },
        { w: 6, v: 'tarmac' },
        { w: 4, v: 'fairway' },
      ],
      offroad: 'lawn',
      terrain: { amp: 6, freq: 1 / 220, ridge: 0, detail: 1, water: -2 },
      bunkers: !0,
      landmark: 'watertower',
      realism: { poles: !0, fence: 'picket' },
      track: { minR: 16, maxR: 120, straightMin: 22, straightMax: 95, hairpinChance: 0.03, angleMax: 110, crestRate: 0.12, jumpRate: 0.15, width: 6.5, maxGrade: 0.06, chainChance: 0.3 },
      weather: [
        { w: 5, v: 'clear' },
        { w: 2, v: 'haze' },
        { w: 2, v: 'storm' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'dusk' },
        { w: 1, v: 'monsoon' },
        { w: 1, v: 'heatwave' },
        { w: 1, v: 'rainbow' },
      ],
      palette: {
        grass: ne(0.38, 0.62, 0.24),
        grass2: ne(0.46, 0.68, 0.28),
        dry: ne(0.66, 0.62, 0.38),
        dryAmt: 0.3,
        rock: ne(0.6, 0.56, 0.48),
        shoulder: ne(0.78, 0.72, 0.55),
        shore: ne(0.86, 0.8, 0.6),
        far: ne(0.45, 0.6, 0.45),
      },
      props: [
        { t: 'palm', n: 34, near: 6, far: 120, clump: 0.4 },
        { t: 'bush', n: 40, near: 4, far: 70 },
        { t: 'flamingo', n: 10, near: 7, far: 40 },
        { t: 'house', n: 9, near: 18, far: 90 },
        { t: 'flagpin', n: 8, near: 9, far: 40 },
        { t: 'mailbox', n: 6, near: 4.5, far: 6 },
        { t: 'gator', n: 4, near: 7, far: 30, water: !0 },
        { t: 'broadleaf', n: 14, near: 10, far: 140 },
      ],
      names: {
        a: ['Palm', 'Sunny', 'Pelican', 'Heron', 'Coral', 'Gator', 'Mango', 'Seabreeze', 'Bingo', 'Shuffleboard'],
        b: [' Acres', ' Lakes', ' Isles', ' Grove', ' Pointe', ' Villas', ' Shores', ' Hammock', ' Estates', ' Commons'],
        c: ['Loop', 'Drive', 'Cart Path', 'Boulevard', 'Circle', 'Fairway', 'Causeway', 'Promenade', 'Way', 'Trail'],
      },
      sky: 'warm',
    },
    {
      id: 'sweden',
      name: 'Sweden',
      rally: 'Frozen Fj\xE4ll Rally',
      flag: '\u{1F1F8}\u{1F1EA}',
      accent: '#ffd21a',
      blurb: 'Packed-snow forest roads, snowbank walls to lean on and huge crests. Studded tyres advised.',
      surfaces: [{ w: 1, v: 'snow' }],
      offroad: 'deepsnow',
      terrain: { amp: 28, freq: 1 / 420, ridge: 10, detail: 1.5, water: -12, ice: !0 },
      landmark: 'skijump',
      realism: { posts: 'snow', poles: !0, fence: 'zigzag', outcrops: 0.5 },
      track: { minR: 18, maxR: 190, straightMin: 26, straightMax: 120, hairpinChance: 0.03, angleMax: 110, crestRate: 0.11, jumpRate: 0.45, width: 6, maxGrade: 0.09, chainChance: 0.25 },
      weather: [
        { w: 3, v: 'snowfall' },
        { w: 3, v: 'arctic' },
        { w: 2, v: 'night' },
        { w: 1, v: 'fog' },
        { w: 2, v: 'blizzard' },
        { w: 1, v: 'aurora' },
      ],
      palette: {
        grass: ne(0.9, 0.93, 0.97),
        grass2: ne(0.84, 0.88, 0.95),
        dry: ne(0.78, 0.83, 0.9),
        dryAmt: 0.5,
        rock: ne(0.38, 0.4, 0.43),
        shoulder: ne(0.92, 0.94, 0.98),
        shore: ne(0.9, 0.92, 0.95),
        far: ne(0.75, 0.8, 0.88),
      },
      props: [
        { t: 'snowpine', n: 130, near: 7, far: 170, clump: 0.75 },
        { t: 'rock', n: 10, near: 8, far: 80, snowy: !0 },
        { t: 'snowbank', special: !0 },
        { t: 'cabin', n: 4, near: 16, far: 80 },
        { t: 'birch', n: 16, near: 8, far: 100 },
        { t: 'reindeer', n: 6, near: 12, far: 70, clump: 0.7 },
      ],
      names: {
        a: ['Bj\xF6rk', '\xC4lv', 'Fj\xE4ll', 'Sn\xF6', 'Tall', 'Varg', '\xC4lg', 'Is', 'Gran', 'Norr'],
        b: ['backen', 'dalen', 'skogen', 'sj\xF6n', 'berget', 'vallen', 'myren', '\xE5sen', 'byn', 'heden'],
        c: ['Crest', 'Forest Run', 'Snowbank', 'Ridge', 'Ice Lane', 'Hollow', 'Pines', 'Drift', 'Summit', 'Trail'],
      },
      sky: 'cold',
    },
    {
      id: 'kenya',
      name: 'Kenya',
      rally: 'Savanna Safari Rally',
      flag: '\u{1F1F0}\u{1F1EA}',
      accent: '#e24a2b',
      blurb: 'Red earth tracks across the plains under acacia trees. Fast, rough and wide open \u2014 mind the giraffes.',
      surfaces: [{ w: 1, v: 'reddirt' }],
      offroad: 'savanna',
      terrain: { amp: 16, freq: 1 / 500, ridge: 18, detail: 1.2, water: -10 },
      landmark: 'kilimanjaro',
      realism: { poles: !0, fence: 'wire', outcrops: 1, kopje: !0 },
      track: { minR: 20, maxR: 220, straightMin: 30, straightMax: 140, hairpinChance: 0.02, angleMax: 100, crestRate: 0.1, jumpRate: 0.35, width: 7, maxGrade: 0.08, chainChance: 0.22 },
      weather: [
        { w: 5, v: 'safari' },
        { w: 2, v: 'haze' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'storm' },
        { w: 1, v: 'dawn' },
        { w: 1, v: 'dusk' },
        { w: 1, v: 'sandstorm' },
        { w: 1, v: 'heatwave' },
      ],
      palette: {
        grass: ne(0.5, 0.5, 0.2),
        grass2: ne(0.42, 0.47, 0.2),
        dry: ne(0.62, 0.5, 0.25),
        dryAmt: 0.55,
        rock: ne(0.55, 0.36, 0.26),
        shoulder: ne(0.68, 0.4, 0.25),
        shore: ne(0.5, 0.36, 0.26),
        far: ne(0.55, 0.52, 0.42),
      },
      props: [
        { t: 'acacia', n: 30, near: 8, far: 200, clump: 0.25 },
        { t: 'tallgrass', n: 120, near: 3.5, far: 50 },
        { t: 'termite', n: 10, near: 6, far: 60 },
        { t: 'rock', n: 14, near: 6, far: 100, red: !0 },
        { t: 'giraffe', n: 4, near: 20, far: 90 },
        { t: 'zebra', n: 7, near: 16, far: 80 },
        { t: 'bush', n: 26, near: 5, far: 80, dry: !0 },
      ],
      names: {
        a: ['Nai', 'Ma', 'Kili', 'Ama', 'Ol', 'Ngo', 'Tsa', 'Sam', 'Lai', 'Nyi'],
        b: ['vasha', 'sai', 'boseli', 'mara', 'karia', 'rongai', 'vo', 'buru', 'kipia', 'eri'],
        c: ['Plains', 'Escarpment', 'Crossing', 'Waterhole', 'Ridge', 'Acacia Run', 'Valley', 'Dust Bowl', 'Kopje', 'Track'],
      },
      sky: 'hot',
    },
    {
      id: 'japan',
      name: 'Japan',
      rally: 'Sakura Pass Rally',
      flag: '\u{1F1EF}\u{1F1F5}',
      accent: '#ff4f8b',
      blurb: 'Tight mountain tarmac lined with cedar and cherry blossom. Guardrails, hairpins and torii gates.',
      surfaces: [{ w: 1, v: 'tarmac' }],
      offroad: 'forest',
      terrain: { amp: 64, freq: 1 / 330, ridge: 34, detail: 2.5, water: null },
      landmark: 'fuji',
      realism: { posts: 'white', poles: !0, outcrops: 1 },
      track: { minR: 12, maxR: 110, straightMin: 14, straightMax: 70, hairpinChance: 0.13, angleMax: 150, crestRate: 0.05, jumpRate: 0.15, width: 6, maxGrade: 0.12, chainChance: 0.45, devLimit: 120 },
      weather: [
        { w: 3, v: 'clear' },
        { w: 2, v: 'overcast' },
        { w: 2, v: 'drizzle' },
        { w: 2, v: 'golden' },
        { w: 1, v: 'night' },
        { w: 1, v: 'dusk' },
        { w: 1, v: 'monsoon' },
        { w: 1, v: 'mist' },
        { w: 1, v: 'hail' },
      ],
      palette: {
        grass: ne(0.3, 0.46, 0.22),
        grass2: ne(0.24, 0.4, 0.2),
        dry: ne(0.42, 0.44, 0.24),
        dryAmt: 0.3,
        rock: ne(0.44, 0.42, 0.4),
        shoulder: ne(0.46, 0.44, 0.38),
        shore: ne(0.5, 0.5, 0.45),
        far: ne(0.3, 0.4, 0.36),
      },
      props: [
        { t: 'cedar', n: 95, near: 7, far: 170, clump: 0.75 },
        { t: 'cherry', n: 20, near: 6, far: 100 },
        { t: 'bamboo', n: 22, near: 5, far: 50 },
        { t: 'lantern', n: 7, near: 4.5, far: 8 },
        { t: 'torii', special: !0 },
        { t: 'guardrail', special: !0 },
        { t: 'rock', n: 10, near: 6, far: 80 },
        { t: 'bush', n: 30, near: 4, far: 60 },
      ],
      names: {
        a: ['Sakura', 'Fuji', 'Hakone', 'Nikko', 'Kiso', 'Usui', 'Akagi', 'Myogi', 'Irohazaka', 'Tsubaki'],
        b: [' Ridge', ' Touge', ' Valley', ' Pass', ' Shrine', ' Lake', ' Cedar', ' Falls', ' Bend', ' Summit'],
        c: ['Uphill', 'Downhill', 'Hairpins', 'Switchback', 'Gate Run', 'Blossom Lane', 'Mist Road', 'Lantern Way', 'Spiral', 'Sprint'],
      },
      sky: 'soft',
    },
  ];
Object.assign(Ve, tf);
Hn.push(...Qd);
var vh = Hn.slice(0, 5).map((s) => s.id),
  nn = Object.fromEntries(Hn.map((s) => [s.id, s])),
  Ws = (s) => nn[s].stageCount || 20,
  ef = Hn.reduce((s, t) => s + (t.stageCount || 20), 0);
function Gn(s, t) {
  let e = nn[s],
    n = Mr(`${s}:${t}:turfburner`),
    i = new Ge(n),
    r = e.names,
    a = `${r.a[t % 10]}${r.b[(t * 7 + 3) % 10]} ${r.c[(t * 3 + Math.floor(t / 10)) % 10]}`,
    o = e.stageCount || 20,
    l = o >= 20 ? (t % 10) / 9 : t / Math.max(1, o - 1),
    c = Math.round(Se(1500, 3300, l * 0.8 + i.next() * 0.2) / 50) * 50,
    h = i.weighted(e.surfaces),
    u = t === 0 ? e.weather[0].v : i.weighted(e.weather),
    d = o >= 20 ? t >= 10 : t >= o - 2,
    f = null,
    m = 0.5;
  if (t > 0 && i.chance(0.2)) {
    let x = e.weather.map((p) => p.v).filter((p) => p !== u && p !== 'night' && p !== 'aurora' && u !== 'night' && u !== 'aurora');
    x.length && ((f = i.pick(x)), (m = i.range(0.3, 0.7)));
  }
  return { weather2: f, changeAt: m, id: `${s}-${t + 1}`, world: s, index: t, seed: n, name: a, length: d ? c + 300 : c, surface: h, weather: u, expert: d };
}
function nf(s) {
  let t = [];
  for (let e = 0; e < (nn[s].stageCount || 20); e++) t.push(Gn(s, e));
  return t;
}
function yh(s, t) {
  let e = s.terrain,
    n = s.palette,
    i = (h, u) => {
      let d = e.amp * t.fbm(h * e.freq, u * e.freq, 5);
      return (e.ridge && (d += e.ridge * (t.ridged(h * e.freq * 0.6 + 31.7, u * e.freq * 0.6 - 12.3, 4) - 0.55) * 1.6), (d += e.detail * t.noise(h * 0.045, u * 0.045)), d);
    },
    r = e.water,
    a = new ct(),
    o = new ct(0.9, 0.84, 0.64),
    l = (h, u, d, f) => {
      if (d < f + 3.5 || d > f + 34) return 0;
      let m = t.noise(h * 0.035 + 211.3, u * 0.035 - 97.1);
      return dn(0.52, 0.62, m) * dn(f + 3.5, f + 6, d);
    };
  return {
    heightFn: i,
    colorAt: (h, u, d, f, m, x, p) => {
      let g = t.noise(u * 0.011 + 7, d * 0.011) * 0.5 + 0.5,
        v = t.noise(u * 0.06 + 50, d * 0.06 - 9) * 0.5 + 0.5;
      (h.copy(n.grass).lerp(n.grass2, g),
        h.lerp(n.dry, dn(0.5, 0.85, v) * n.dryAmt),
        h.lerp(n.rock, dn(0.42, 0.9, m)),
        r != null && (h.lerp(n.shore, 1 - dn(r + 0.05, r + 0.8, f)), f < r && h.multiplyScalar(0.7)),
        s.bunkers && h.lerp(o, l(u, d, x, p)),
        h.lerp(n.shoulder, 1 - dn(p + 0.6, p + 3.8, x)));
      let y = 0.94 + t.noise(u * 0.3, d * 0.3) * 0.06;
      h.multiplyScalar(y);
    },
    blend: 26,
    ditch: (s.id === 'sweden' || s.id === 'fx-frost') ? 0 : 0.35,
    waterLevel: r,
    ice: !!e.ice,
    bunker: s.bunkers ? l : null,
  };
}
var _n = {
    clear: { name: 'Sunny', top: 4161494, hor: 12572911, fog: 12572911, near: 140, far: 620, sun: 16774108, sunI: 2.6, elev: 52, hemiSky: 13625087, hemiGnd: 5921344, hemiI: 1.15, grip: 1 },
    overcast: { name: 'Overcast', top: 8226706, hor: 12173510, fog: 11844545, near: 90, far: 430, sun: 15265008, sunI: 1.1, elev: 60, hemiSky: 14212578, hemiGnd: 5592394, hemiI: 1.6, grip: 0.98 },
    drizzle: {
      name: 'Drizzle',
      top: 6186608,
      hor: 10134443,
      fog: 9673892,
      near: 60,
      far: 330,
      sun: 14212838,
      sunI: 0.8,
      elev: 60,
      hemiSky: 12897235,
      hemiGnd: 4868676,
      hemiI: 1.45,
      grip: 0.86,
      precip: 'rain',
      rate: 0.6,
    },
    storm: {
      name: 'Thunderstorm',
      top: 3422788,
      hor: 7107710,
      fog: 6844538,
      near: 40,
      far: 260,
      sun: 12634324,
      sunI: 0.55,
      elev: 60,
      hemiSky: 10792376,
      hemiGnd: 3815990,
      hemiI: 1.3,
      grip: 0.8,
      precip: 'rain',
      rate: 1,
      wind: 0.4,
      lightning: !0,
    },
    dawn: { name: 'Dawn', top: 3824282, hor: 15900794, fog: 14198928, near: 90, far: 480, sun: 16756864, sunI: 1.9, elev: 7, hemiSky: 16763056, hemiGnd: 4864576, hemiI: 0.95, grip: 0.97 },
    dusk: { name: 'Dusk', top: 2763354, hor: 14711386, fog: 11038832, near: 80, far: 420, sun: 16747088, sunI: 1.5, elev: 4, hemiSky: 14192784, hemiGnd: 3156016, hemiI: 0.8, grip: 1 },
    blizzard: {
      name: 'Blizzard',
      top: 10134706,
      hor: 13949924,
      fog: 13687010,
      near: 12,
      far: 120,
      sun: 15660287,
      sunI: 0.6,
      elev: 40,
      hemiSky: 15134456,
      hemiGnd: 10133678,
      hemiI: 1.6,
      grip: 0.82,
      precip: 'snow',
      rate: 2,
      wind: 0.95,
    },
    sandstorm: {
      name: 'Sandstorm',
      top: 11569232,
      hor: 14200952,
      fog: 13146720,
      near: 6,
      far: 95,
      sun: 16767136,
      sunI: 1,
      elev: 50,
      hemiSky: 15779984,
      hemiGnd: 8413248,
      hemiI: 1.3,
      grip: 0.9,
      precip: 'sand',
      rate: 1.6,
      wind: 0.9,
    },
    hail: {
      name: 'Hailstorm',
      top: 4870750,
      hor: 9081500,
      fog: 8818328,
      near: 40,
      far: 250,
      sun: 13160666,
      sunI: 0.6,
      elev: 60,
      hemiSky: 12107978,
      hemiGnd: 3815990,
      hemiI: 1.35,
      grip: 0.78,
      precip: 'hail',
      rate: 1,
      wind: 0.5,
      lightning: !0,
    },
    monsoon: {
      name: 'Monsoon',
      top: 2764856,
      hor: 5923434,
      fog: 5660262,
      near: 25,
      far: 180,
      sun: 11581636,
      sunI: 0.45,
      elev: 60,
      hemiSky: 10003118,
      hemiGnd: 3421232,
      hemiI: 1.25,
      grip: 0.72,
      precip: 'rain',
      rate: 1.9,
      wind: 0.5,
      lightning: !0,
    },
    heatwave: { name: 'Heatwave', top: 6262736, hor: 15918792, fog: 15524036, near: 90, far: 480, sun: 16773848, sunI: 3, elev: 70, hemiSky: 16773340, hemiGnd: 8021064, hemiI: 1.25, grip: 0.95 },
    mist: { name: 'Morning Mist', top: 10466504, hor: 15265007, fog: 14870249, near: 8, far: 190, sun: 16774368, sunI: 1.4, elev: 18, hemiSky: 15791352, hemiGnd: 6974042, hemiI: 1.4, grip: 0.95 },
    rainbow: {
      name: 'After the Rain',
      top: 5210824,
      hor: 13162724,
      fog: 12899552,
      near: 110,
      far: 560,
      sun: 16773336,
      sunI: 2.2,
      elev: 12,
      hemiSky: 14215416,
      hemiGnd: 4868672,
      hemiI: 1.2,
      grip: 0.88,
      rainbow: !0,
      wet: !0,
    },
    aurora: { name: 'Aurora Night', top: 264724, hor: 1058874, fog: 662052, near: 30, far: 260, sun: 10479816, sunI: 0.4, elev: 40, hemiSky: 3832426, hemiGnd: 1053724, hemiI: 0.6, grip: 0.94, night: !0, aurora: !0 },
    windy: { name: 'Gale', top: 5932736, hor: 13161692, fog: 12635350, near: 110, far: 540, sun: 16773340, sunI: 2.1, elev: 40, hemiSky: 13951728, hemiGnd: 5592382, hemiI: 1.2, grip: 0.97, wind: 0.85 },
    fog: { name: 'Fog', top: 11054514, hor: 13159632, fog: 12830667, near: 18, far: 160, sun: 16777215, sunI: 0.7, elev: 45, hemiSky: 14738664, hemiGnd: 6316122, hemiI: 1.5, grip: 0.95 },
    faerie: { name: 'Faerie Light', top: 0x3a2a6a, hor: 0xd89ae0, fog: 0xb88ad0, near: 60, far: 420, sun: 0xffa8e0, sunI: 1.7, elev: 9, hemiSky: 0xd8b0ff, hemiGnd: 0x3a3050, hemiI: 1.1, grip: 0.97 },
    ember: { name: 'Ember Sky', top: 0x3a0e0a, hor: 0xe0582a, fog: 0xb04a2a, near: 60, far: 440, sun: 0xff7a30, sunI: 2.2, elev: 7, hemiSky: 0xff9a6a, hemiGnd: 0x3a1a10, hemiI: 0.9, grip: 0.99 },
    moonlit: { name: 'Moonlit', top: 0x08102a, hor: 0x2a3a6a, fog: 0x1a2648, near: 40, far: 300, sun: 0xb8c8ff, sunI: 0.7, elev: 45, hemiSky: 0x5a6aa8, hemiGnd: 0x10141c, hemiI: 0.75, grip: 0.97, night: !0 },
    golden: { name: 'Golden Hour', top: 4876968, hor: 16037754, fog: 15251596, near: 120, far: 560, sun: 16760954, sunI: 2.4, elev: 12, hemiSky: 16767408, hemiGnd: 5916214, hemiI: 1, grip: 1 },
    haze: { name: 'Hazy Heat', top: 7314384, hor: 15129796, fog: 14735039, near: 70, far: 420, sun: 16773328, sunI: 2.3, elev: 64, hemiSky: 15788248, hemiGnd: 6970436, hemiI: 1.2, grip: 0.98 },
    safari: { name: 'Safari Sun', top: 3111120, hor: 14209200, fog: 13946032, near: 150, far: 700, sun: 16773324, sunI: 2.8, elev: 58, hemiSky: 15266047, hemiGnd: 8018490, hemiI: 1.1, grip: 1 },
    snowfall: {
      name: 'Snowfall',
      top: 9082276,
      hor: 13226460,
      fog: 12897496,
      near: 40,
      far: 260,
      sun: 15660287,
      sunI: 0.9,
      elev: 40,
      hemiSky: 14674164,
      hemiGnd: 9080992,
      hemiI: 1.5,
      grip: 0.92,
      precip: 'snow',
      rate: 0.8,
    },
    arctic: { name: 'Arctic Sun', top: 3895231, hor: 14411765, fog: 14082800, near: 130, far: 620, sun: 16774372, sunI: 2.2, elev: 14, hemiSky: 14674687, hemiGnd: 9082024, hemiI: 1.1, grip: 1 },
    night: { name: 'Night', top: 329746, hor: 1581114, fog: 791074, near: 30, far: 240, sun: 10466559, sunI: 0.35, elev: 40, hemiSky: 3820152, hemiGnd: 1053724, hemiI: 0.55, grip: 0.96, night: !0 },
  },
  sf = {
    blizzard: 1,
    sandstorm: 0.6,
    hail: 1,
    monsoon: 1,
    heatwave: 0.08,
    mist: 0.5,
    rainbow: 0.55,
    aurora: 0.2,
    windy: 0.6,
    dawn: 0.35,
    dusk: 0.4,
    clear: 0.3,
    overcast: 0.95,
    drizzle: 0.9,
    storm: 1,
    fog: 0.7,
    golden: 0.45,
    haze: 0.35,
    safari: 0.25,
    snowfall: 0.9,
    arctic: 0.3,
    night: 0.35,
  };
function rf(s) {
  let t = Object.keys(_n).find((e) => _n[e] === s);
  return s.kcover ?? sf[t] ?? 0.4;
}
function _h(s, t, e = 1800) {
  let n = new ln(e, 48, 24),
    i = new Ae({
      side: Qe,
      depthWrite: !1,
      fog: !1,
      uniforms: {
        top: { value: new ct(s.top) },
        hor: { value: new ct(s.hor) },
        sunDir: { value: new P(0, 1, 0) },
        sunCol: { value: new ct(s.sun) },
        night: { value: s.night ? 1 : 0 },
        cover: { value: sf[t] ?? 0.4 },
        time: { value: 0 },
        rainbow: { value: s.rainbow ? 1 : 0 },
        aurora: { value: s.aurora ? 1 : 0 },
        wspeed: { value: 1 + (s.wind || 0) * 4 },
        dark: { value: s.precip === 'rain' ? 0.45 : t === 'overcast' || t === 'snowfall' || t === 'drizzle' ? 0.2 : 0 },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }',
      fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; uniform float cover; uniform float time; uniform float dark; uniform float rainbow; uniform float aurora; uniform float wspeed; varying vec3 vDir;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*vn(p); p*=2.03; a*=0.5; } return s; }
      void main(){ vec3 d = normalize(vDir); float t = clamp(d.y*1.6+0.05,0.0,1.0);
        vec3 c = mix(hor, top, pow(t,0.7));
        vec3 sd = normalize(sunDir); float s = max(dot(d, sd),0.0);
        c += sunCol * (pow(s, 900.0)*2.4 + pow(s, 14.0)*0.3 + pow(s,3.0)*0.08) * (1.0-night*0.6);
        if(night>0.5){ vec2 g = floor(d.xz/(d.y+0.3)*300.0); float st = step(0.997, h(g)) * smoothstep(0.05,0.4,d.y); c += vec3(st); float mo = smoothstep(0.99955, 0.99975, s); c = mix(c, vec3(0.92,0.93,0.98) * (0.85 + 0.15*vn(d.xz*400.0)), mo); c += vec3(0.25,0.28,0.4)*pow(s,60.0); }
        if (d.y > 0.0) {
          vec2 cp = d.xz / (d.y + 0.12) * 1.6 + vec2(time*0.012, time*0.004) * wspeed;
          float n = fbm(cp);
          float cl = smoothstep(1.0 - cover*0.75, 1.15 - cover*0.55, n) * smoothstep(0.0, 0.18, d.y);
          vec3 lit = mix(vec3(1.0), sunCol, 0.35) * (night>0.5 ? 0.18 : 1.0);
          vec3 shade = mix(hor, vec3(0.55,0.58,0.62), 0.5) * (1.0 - dark) * (night>0.5 ? 0.25 : 1.0);
          float edge = fbm(cp + sd.xz*0.08);
          vec3 cc = mix(shade, lit, clamp((n - edge)*2.5 + 0.55 + pow(s,8.0)*0.6, 0.0, 1.0));
          c = mix(c, cc, cl * 0.92);
        }
        if (rainbow > 0.0) { float ang = acos(clamp(dot(d, -sd), -1.0, 1.0)); float bw = (ang - 0.70) / 0.05;
          if (bw > 0.0 && bw < 1.0 && d.y > -0.02) { vec3 rb = clamp(abs(mod(bw * 5.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); c = mix(c, c + rb * 0.35, rainbow * smoothstep(0.0, 0.15, bw) * smoothstep(1.0, 0.85, bw) * smoothstep(-0.02, 0.12, d.y)); } }
        if (aurora > 0.0 && d.y > 0.05) { vec2 ap = d.xz / (d.y + 0.25); float band = sin(ap.x * 3.0 + time * 0.25 + fbm(ap * 1.5 + time * 0.03) * 4.0);
          float a = smoothstep(0.55, 1.0, band) * smoothstep(0.05, 0.3, d.y) * smoothstep(0.85, 0.4, d.y);
          c += aurora * a * mix(vec3(0.1, 0.9, 0.5), vec3(0.6, 0.2, 0.9), smoothstep(0.3, 0.7, d.y)) * 0.65; }
        gl_FragColor = vec4(c,1.0); }`,
    }),
    r = new ut(n, i);
  return ((r.renderOrder = -10), (r.frustumCulled = !1), r);
}
var Cr = class {
  constructor(t, e, n = 0) {
    ((this.kind = t), (this.box = 34), (this.t = 0), (this.wind = n), (this.intensity = 1));
    let i = (this.N = Math.round((t === 'snow' ? 2600 : t === 'sand' ? 3e3 : t === 'hail' ? 1500 : 2200) * e)),
      r = this.box;
    this.base = new Float32Array(i * 3);
    for (let l = 0; l < i; l++) ((this.base[l * 3] = (Math.random() - 0.5) * r * 2), (this.base[l * 3 + 1] = Math.random() * 26), (this.base[l * 3 + 2] = (Math.random() - 0.5) * r * 2));
    let a = new Float32Array(i * (t === 'rain' ? 6 : 3)),
      o = new jt();
    if ((o.setAttribute('position', new Kt(a, 3)), t === 'rain')) this.obj = new Ls(o, new $i({ color: 11056838, transparent: !0, opacity: 0.2, depthWrite: !1 }));
    else {
      let l = document.createElement('canvas');
      l.width = l.height = 32;
      let c = l.getContext('2d'),
        h = c.createRadialGradient(16, 16, 0, 16, 16, 16);
      (h.addColorStop(0, 'rgba(255,255,255,1)'), h.addColorStop(t === 'hail' ? 0.6 : 0.2, 'rgba(255,255,255,0.8)'), h.addColorStop(1, 'rgba(255,255,255,0)'), (c.fillStyle = h), c.fillRect(0, 0, 32, 32));
      let u = t === 'sand' ? 14198888 : 16777215,
        d = t === 'sand' ? 0.15 : t === 'hail' ? 0.12 : 0.22;
      this.obj = new Mi(o, new Xi({ color: u, size: d, map: new zn(l), transparent: !0, opacity: t === 'sand' ? 0.7 : 0.95, depthWrite: !1 }));
    }
    ((this.baseOpacity = this.obj.material.opacity), (this.pos = a), (this.points = this.obj), (this.obj.frustumCulled = !1));
  }
  setIntensity(t) {
    ((this.intensity = t),
      (this.obj.visible = t > 0.02),
      (this.obj.material.opacity = this.baseOpacity * Math.min(1, t * 1.2)),
      this.obj.geometry.setDrawRange(0, Math.floor(this.N * Math.min(1, t)) * (this.kind === 'rain' ? 2 : 1)));
  }
  update(t, e, n, i) {
    let r = this.base,
      a = this.pos,
      o = this.kind,
      l = this.box,
      c = o === 'snow' ? 2 + this.wind * 2 : o === 'hail' ? 24 : o === 'sand' ? 0.6 : 17,
      h = this.wind * (o === 'sand' ? 16 : o === 'snow' ? 9 : 4);
    this.t += t;
    for (let u = 0; u < this.N; u++) {
      let d = r[u * 3 + 1] - c * t;
      (d < 0 && (d += 26), (r[u * 3 + 1] = d));
      let f = r[u * 3] + h * t + (o === 'snow' ? Math.sin(this.t * 0.8 + u) * 0.5 * t : 0) + (o === 'sand' ? Math.sin(this.t * 2 + u) * t : 0);
      (f > l && (f -= 2 * l), (r[u * 3] = f));
      let m = r[u * 3 + 2];
      if (o === 'rain') {
        let x = u * 6;
        ((a[x] = f), (a[x + 1] = d), (a[x + 2] = m), (a[x + 3] = f + 0.08 + h * 0.04), (a[x + 4] = d + 0.7), (a[x + 5] = m));
      } else ((a[u * 3] = f), (a[u * 3 + 1] = o === 'sand' ? d * 0.35 : d), (a[u * 3 + 2] = m));
    }
    ((this.obj.geometry.attributes.position.needsUpdate = !0), this.obj.position.set(e, n - 8, i));
  }
};
function of(s, t = !1) {
  let e = s[0].index !== null,
    n = new Set(Object.keys(s[0].attributes)),
    i = new Set(Object.keys(s[0].morphAttributes)),
    r = {},
    a = {},
    o = s[0].morphTargetsRelative,
    l = new jt(),
    c = 0;
  for (let h = 0; h < s.length; ++h) {
    let u = s[h],
      d = 0;
    if (e !== (u.index !== null))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            h +
            '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.',
        ),
        null
      );
    for (let f in u.attributes) {
      if (!n.has(f))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              h +
              '. All geometries must have compatible attributes; make sure "' +
              f +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (r[f] === void 0 && (r[f] = []), r[f].push(u.attributes[f]), d++);
    }
    if (d !== n.size) return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + h + '. Make sure all geometries have the same number of attributes.'), null);
    if (o !== u.morphTargetsRelative)
      return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + h + '. .morphTargetsRelative must be consistent throughout all geometries.'), null);
    for (let f in u.morphAttributes) {
      if (!i.has(f)) return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + h + '.  .morphAttributes must be consistent throughout all geometries.'), null);
      (a[f] === void 0 && (a[f] = []), a[f].push(u.morphAttributes[f]));
    }
    if (t) {
      let f;
      if (e) f = u.index.count;
      else if (u.attributes.position !== void 0) f = u.attributes.position.count;
      else return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + h + '. The geometry must have either an index or a position attribute'), null);
      (l.addGroup(c, f, h), (c += f));
    }
  }
  if (e) {
    let h = 0,
      u = [];
    for (let d = 0; d < s.length; ++d) {
      let f = s[d].index;
      for (let m = 0; m < f.count; ++m) u.push(f.getX(m) + h);
      h += s[d].attributes.position.count;
    }
    l.setIndex(u);
  }
  for (let h in r) {
    let u = af(r[h]);
    if (!u) return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' + h + ' attribute.'), null);
    l.setAttribute(h, u);
  }
  for (let h in a) {
    let u = a[h][0].length;
    if (u === 0) break;
    ((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[h] = []));
    for (let d = 0; d < u; ++d) {
      let f = [];
      for (let x = 0; x < a[h].length; ++x) f.push(a[h][x][d]);
      let m = af(f);
      if (!m) return (console.error('THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' + h + ' morphAttribute.'), null);
      l.morphAttributes[h].push(m);
    }
  }
  return l;
}
function af(s) {
  let t,
    e,
    n,
    i = -1,
    r = 0;
  for (let c = 0; c < s.length; ++c) {
    let h = s[c];
    if ((t === void 0 && (t = h.array.constructor), t !== h.array.constructor))
      return (console.error('THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.'), null);
    if ((e === void 0 && (e = h.itemSize), e !== h.itemSize)) return (console.error('THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.'), null);
    if ((n === void 0 && (n = h.normalized), n !== h.normalized))
      return (console.error('THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.'), null);
    if ((i === -1 && (i = h.gpuType), i !== h.gpuType)) return (console.error('THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.'), null);
    r += h.count * e;
  }
  let a = new t(r),
    o = new Kt(a, e, n),
    l = 0;
  for (let c = 0; c < s.length; ++c) {
    let h = s[c];
    if (h.isInterleavedBufferAttribute) {
      let u = l / e;
      for (let d = 0, f = h.count; d < f; d++)
        for (let m = 0; m < e; m++) {
          let x = h.getComponent(d, m);
          o.setComponent(d + u, m, x);
        }
    } else a.set(h.array, l);
    l += h.count * e;
  }
  return (i !== void 0 && (o.gpuType = i), o);
}
var ao = new qe(),
  oo = new un(),
  lo = new re(),
  lf = new P(),
  cf = new P();
function G(s, t, e = 0, n = 0, i = 0, r = 0, a = 0, o = 0, l = 1, c = 1, h = 1) {
  (s.attributes.uv && s.deleteAttribute('uv'), s.index && (s = s.toNonIndexed()));
  let u = new ct(t),
    d = s.attributes.position.count,
    f = new Float32Array(d * 3);
  for (let m = 0; m < d; m++) ((f[m * 3] = u.r), (f[m * 3 + 1] = u.g), (f[m * 3 + 2] = u.b));
  return (s.setAttribute('color', new Kt(f, 3)), ao.set(r, a, o), oo.setFromEuler(ao), lo.compose(lf.set(e, n, i), oo, cf.set(l, c, h)), s.applyMatrix4(lo), s);
}
var Nt = G;
function Ut(s) {
  let t = of(s, !1);
  return (t.computeVertexNormals(), t.computeBoundingSphere(), t);
}
var Qt = (s, t, e, n = 6) => new ye(s, t, e, n),
  Ce = (s, t, e = 7) => new on(s, t, e),
  Tt = (s, t, e) => new Gt(s, t, e),
  Fe = (s, t = 0) => new ka(s, t),
  bh = (s) => new Ds(s, 0),
  oi = (s, t = 6, e = 5) => new ln(s, t, e),
  wh = 5980456;
var oy = 2902570,
  hf = {
    pine: () => ({ geo: Ut([G(Qt(0.18, 0.28, 2.4), wh, 0, 1.2), G(Ce(2.2, 3.4), oy, 0, 3.4), G(Ce(1.7, 2.8), 3364401, 0, 4.9), G(Ce(1.1, 2.2), 3825462, 0, 6.2)]), r: 0.45, shadow: !0 }),
    snowpine: () => ({
      geo: Ut([
        G(Qt(0.18, 0.28, 2.4), wh, 0, 1.2),
        G(Ce(2.2, 3.4), 2835250, 0, 3.4),
        G(Ce(2, 1.1), 15922939, 0, 4.4),
        G(Ce(1.7, 2.8), 3033654, 0, 4.9),
        G(Ce(1.5, 0.9), 16054524, 0, 5.8),
        G(Ce(1.1, 2.2), 3362875, 0, 6.3),
        G(Ce(0.9, 1), 16777215, 0, 7),
      ]),
      r: 0.45,
      shadow: !0,
    }),
    cedar: () => ({ geo: Ut([G(Qt(0.2, 0.32, 3), 4863012, 0, 1.5), G(Ce(1.9, 6.5, 6), 2046502, 0, 5.6), G(Ce(1.3, 4, 6), 2376491, 0, 8.4)]), r: 0.5, shadow: !0 }),
    broadleaf: () => ({ geo: Ut([G(Qt(0.2, 0.3, 3), wh, 0, 1.5), G(Fe(2.2), 4156206, 0, 4.2, 0, 0, 0, 0, 1, 0.85, 1), G(Fe(1.5), 4880948, 1, 4.8, 0.6)]), r: 0.5, shadow: !0 }),
    birch: () => ({ geo: Ut([G(Qt(0.1, 0.14, 5), 15262940, 0, 2.5), G(Fe(1.3), 13226700, 0, 5.2, 0, 0, 0, 0, 1, 1.3, 1), G(Fe(0.9), 15922680, 0.3, 5.9, 0.2, 0, 0, 0, 1, 0.5, 1)]), r: 0.25, shadow: !0 }),
    palm: () => {
      let s = [],
        t = 0,
        e = 0;
      for (let n = 0; n < 6; n++) (s.push(G(Qt(0.16, 0.2, 1.3), 9072202, t, e + 0.65, 0, 0, 0, -0.06 * n)), (t += 0.08 * n), (e += 1.25));
      for (let n = 0; n < 8; n++) {
        let i = (n / 8) * Math.PI * 2;
        s.push(G(Tt(0.95, 0.08, 3.2), n % 2 ? 4033082 : 4889150, t + Math.sin(i) * 1.45, e - 0.35, Math.cos(i) * 1.45, 0.42, i, 0));
      }
      return (s.push(G(oi(0.3), 7031338, t, e - 0.2, 0)), { geo: Ut(s), r: 0.35, shadow: !0 });
    },
    acacia: () => ({
      geo: Ut([
        G(Qt(0.18, 0.3, 3.2), 5914672, 0, 1.6, 0, 0, 0, 0.12),
        G(Qt(0.12, 0.16, 2), 5914672, 0.6, 3.4, 0, 0, 0, -0.6),
        G(Qt(0.12, 0.16, 2), 5914672, -0.5, 3.3, 0.3, 0.4, 0, 0.6),
        G(Qt(3.6, 3.2, 0.9, 9), 6122284, 0.2, 4.5, 0),
        G(Qt(2.6, 3, 0.5, 9), 7043636, 0.2, 5, 0),
      ]),
      r: 0.4,
      shadow: !0,
    }),
    cherry: () => ({ geo: Ut([G(Qt(0.18, 0.28, 2.6), 4861992, 0, 1.3), G(Fe(1.8), 16033478, 0, 3.6), G(Fe(1.3), 16302038, 1.2, 3.4, 0.4), G(Fe(1.2), 15700920, -1, 3.9, -0.5)]), r: 0.4, shadow: !0 }),
    bush: (s) => ({ geo: Ut([G(Fe(0.9), s?.dry ? 8024128 : 4090412, 0, 0.5, 0, 0, 0, 0, 1.2, 0.8, 1), G(Fe(0.6), s?.dry ? 9075784 : 4880948, 0.6, 0.45, 0.3)]), r: 0, shadow: !1 }),
    gorse: () => ({ geo: Ut([G(Fe(0.8), 4873770, 0, 0.5, 0, 0, 0, 0, 1.3, 0.8, 1), G(Fe(0.55), 15123242, 0.3, 0.75, 0.2), G(Fe(0.45), 14201888, -0.4, 0.6, -0.2)]), r: 0, shadow: !1 }),
    heather: () => ({ geo: Ut([G(Fe(0.7), 8014458, 0, 0.2, 0, 0, 0, 0, 1.5, 0.45, 1.2), G(Fe(0.5), 9329290, 0.7, 0.15, 0.3, 0, 0, 0, 1.4, 0.4, 1)]), r: 0, shadow: !1 }),
    rock: (s) => ({
      geo: Ut([G(bh(0.8), s?.red ? 9062960 : s?.snowy ? 6975092 : 8026226, 0, 0.3, 0, 0.3, 0.5, 0, 1.2, 0.8, 1)].concat(s?.snowy ? [G(bh(0.6), 16054267, 0, 0.75, 0, 0, 0.2, 0, 1.3, 0.35, 1.1)] : [])),
      r: 0.8,
      shadow: !0,
    }),
    boulder: () => ({ geo: Ut([G(bh(2.2), 7697262, 0, 0.9, 0, 0.2, 0.8, 0.1, 1.2, 0.85, 1)]), r: 2.3, shadow: !0 }),
    sheep: () => ({
      geo: Ut([
        G(Fe(0.45, 1), 15921384, 0, 0.62, 0, 0, 0, 0, 1.3, 0.9, 0.9),
        G(Tt(0.22, 0.24, 0.3), 2236962, 0.58, 0.72, 0),
        ...[
          [-0.3, -0.2],
          [-0.3, 0.2],
          [0.3, -0.2],
          [0.3, 0.2],
        ].map(([s, t]) => G(Qt(0.05, 0.05, 0.4), 2236962, s, 0.2, t)),
      ]),
      r: 0.6,
      shadow: !0,
    }),
    flamingo: () => ({
      geo: Ut([
        G(oi(0.25), 16744360, 0, 0.95, 0, 0, 0, 0, 1.4, 0.9, 0.9),
        G(Qt(0.03, 0.04, 0.6), 16744360, 0.25, 1.35, 0, 0, 0, -0.3),
        G(oi(0.09), 16744360, 0.36, 1.66, 0),
        G(Ce(0.04, 0.12, 4), 2236962, 0.45, 1.63, 0, 0, 0, -1.6),
        G(Qt(0.015, 0.015, 0.75), 16751288, 0, 0.38, 0),
      ]),
      r: 0.3,
      shadow: !0,
    }),
    house: () => {
      let s = [16048577, 13625064, 15911352, 15261864, 14210288],
        t = s[Math.floor(Math.random() * s.length)];
      return {
        geo: Ut([
          G(Tt(8, 3.2, 6), t, 0, 1.6),
          G(Ce(6.2, 2.4, 4), 10115648, 0, 4.4, 0, 0, Math.PI / 4, 0, 1, 1, 0.78),
          G(Tt(1.2, 2.2, 0.1), 6965808, 0, 1.1, 3.02),
          G(Tt(1.4, 1, 0.1), 10274012, 2.4, 1.8, 3.02),
          G(Tt(1.4, 1, 0.1), 10274012, -2.4, 1.8, 3.02),
        ]),
        r: 4.6,
        shadow: !0,
      };
    },
    cabin: () => ({
      geo: Ut([
        G(Tt(6, 2.8, 4.6), 9054752, 0, 1.4),
        G(Ce(4.8, 2.2, 4), 2763306, 0, 3.9, 0, 0, Math.PI / 4, 0, 1, 1, 0.8),
        G(Ce(4.6, 0.6, 4), 16185852, 0, 4.6, 0, 0, Math.PI / 4, 0, 0.95, 1, 0.78),
        G(Tt(1.2, 1, 0.1), 16777215, 1.6, 1.6, 2.32),
        G(Tt(1, 2, 0.1), 16777215, -1.2, 1, 2.32),
      ]),
      r: 3.6,
      shadow: !0,
    }),
    flagpin: () => ({ geo: Ut([G(Qt(0.03, 0.03, 2.2), 16777215, 0, 1.1), G(Tt(0.5, 0.32, 0.02), 15214126, 0.25, 2.05, 0), G(Qt(0.6, 0.6, 0.04, 12), 6076490, 0, 0.02, 0)]), r: 0, shadow: !0 }),
    mailbox: () => ({ geo: Ut([G(Tt(0.1, 1.1, 0.1), 8018490, 0, 0.55), G(Tt(0.3, 0.28, 0.5), 2768522, 0, 1.2), G(Tt(0.04, 0.2, 0.04), 15214126, 0.17, 1.35, 0)]), r: 0.25, shadow: !0 }),
    gator: () => ({ geo: Ut([G(Tt(0.6, 0.25, 2.2), 4086318, 0, 0.12), G(Tt(0.4, 0.2, 0.7), 3822121, 0, 0.12, 1.4), G(Tt(0.25, 0.12, 1.2), 4086318, 0, 0.1, -1.6)]), r: 0.8, shadow: !0 }),
    tallgrass: () => ({
      geo: Ut([0, 1, 2, 3, 4].map((s) => G(Ce(0.12, 1.1 + (s % 3) * 0.3, 3), s % 2 ? 13152352 : 11573840, Math.sin(s * 2.4) * 0.35, 0.55, Math.cos(s * 2.4) * 0.35, 0.1 * (s - 2), 0, 0.12 * (2 - s)))),
      r: 0,
      shadow: !1,
    }),
    termite: () => ({ geo: Ut([G(Ce(0.8, 2.6, 6), 10114098, 0, 1.3), G(Ce(0.4, 1.4, 5), 10639926, 0.4, 0.7, 0.1)]), r: 0.7, shadow: !0 }),
    giraffe: () => ({
      geo: Ut([
        G(Tt(0.7, 0.7, 1.7), 14198858, 0, 2.3),
        ...[
          [-0.22, -0.6],
          [0.22, -0.6],
          [-0.22, 0.6],
          [0.22, 0.6],
        ].map(([e, n]) => G(Tt(0.14, 2, 0.14), 14198858, e, 1, n)),
        G(Tt(0.28, 2.2, 0.28), 14198858, 0, 3.6, 0.95, 0.42, 0, 0),
        G(Tt(0.3, 0.3, 0.6), 14198858, 0, 4.6, 1.55),
        G(Tt(0.72, 0.1, 0.9), 8014368, 0, 2.66, 0),
        G(Tt(0.05, 0.25, 0.05), 8014368, 0.1, 4.85, 1.4),
      ]),
      r: 1,
      shadow: !0,
    }),
    zebra: () => {
      let s = [G(Tt(0.55, 0.6, 1.5), 16053488, 0, 1), G(Tt(0.25, 0.7, 0.25), 16053488, 0, 1.45, 0.85, 0.5, 0, 0), G(Tt(0.25, 0.25, 0.5), 2236962, 0, 1.75, 1.1)];
      for (let t = 0; t < 5; t++) s.push(G(Tt(0.57, 0.62, 0.08), 1710618, 0, 1, -0.6 + t * 0.3));
      for (let [t, e] of [
        [-0.18, -0.55],
        [0.18, -0.55],
        [-0.18, 0.55],
        [0.18, 0.55],
      ])
        s.push(G(Tt(0.1, 0.75, 0.1), 15658734, t, 0.38, e));
      return { geo: Ut(s), r: 0.8, shadow: !0 };
    },
    bamboo: () => ({
      geo: Ut(
        [0, 1, 2, 3, 4, 5]
          .map((s) => G(Qt(0.06, 0.07, 6 + (s % 3)), s % 2 ? 6986298 : 8038984, Math.sin(s * 2.1) * 0.5, 3.2, Math.cos(s * 2.1) * 0.5, 0.04 * (s - 3), 0, 0.03 * (3 - s)))
          .concat([0, 1, 2, 3].map((s) => G(Tt(0.9, 0.05, 0.25), 8038984, Math.sin(s * 1.7) * 0.5, 5.6 + s * 0.6, Math.cos(s * 1.7) * 0.5, 0.3, s * 1.7, 0))),
      ),
      r: 0.3,
      shadow: !0,
    }),
    lantern: () => ({
      geo: Ut([G(Qt(0.35, 0.45, 0.3, 6), 9078912, 0, 0.15), G(Qt(0.12, 0.14, 0.9, 6), 9078912, 0, 0.75), G(Tt(0.5, 0.4, 0.5), 10131598, 0, 1.4), G(Ce(0.55, 0.4, 4), 8026222, 0, 1.8, 0, 0, Math.PI / 4, 0)]),
      r: 0.4,
      shadow: !0,
    }),
    reindeer: () => {
      let e = [G(Tt(0.5, 0.55, 1.3), 8018494, 0, 1), G(Tt(0.3, 0.55, 0.3), 8018494, 0, 1.4, 0.65, 0.5, 0, 0), G(Tt(0.26, 0.26, 0.45), 8018494, 0, 1.68, 0.88), G(Tt(0.5, 0.2, 0.3), 15260872, 0, 0.82, 0.55)];
      for (let [n, i] of [
        [-0.16, -0.5],
        [0.16, -0.5],
        [-0.16, 0.5],
        [0.16, 0.5],
      ])
        e.push(G(Tt(0.09, 0.8, 0.09), 5914672, n, 0.4, i));
      for (let n of [-1, 1]) (e.push(G(Qt(0.025, 0.03, 0.6, 4), 14207144, n * 0.14, 2.05, 0.8, 0, 0, n * 0.4)), e.push(G(Qt(0.02, 0.025, 0.35, 4), 14207144, n * 0.3, 2.25, 0.92, 0.6, 0, n * 0.2)));
      return { geo: Ut(e), r: 0.7, shadow: !0 };
    },
    stone: () => ({ geo: Ut([G(Tt(0.8, 3, 0.45), 8289396, 0, 1.4, 0, 0.04, 0, 0.05), G(Tt(0.7, 0.3, 0.4), 7236708, 0.04, 2.95, 0, 0, 0, 0.1)]), r: 0.6, shadow: !0 }),
    gumtree: () => ({
      geo: Ut([
        G(Qt(0.16, 0.26, 4.5), 15262422, 0, 2.25, 0, 0, 0, 0.06),
        G(Qt(0.08, 0.12, 2.2), 15262422, 0.6, 4.6, 0, 0, 0, -0.5),
        G(Fe(1.6), 8030810, 0.4, 5.6, 0, 0, 0, 0, 1.4, 0.8, 1.2),
        G(Fe(1.2), 6978638, -0.8, 5, 0.4, 0, 0, 0, 1.2, 0.8, 1),
      ]),
      r: 0.35,
      shadow: !0,
    }),
    kangaroo: () => ({
      geo: Ut([
        G(oi(0.3), 10510394, 0, 0.9, 0, 0, 0, 0, 0.9, 1.3, 1),
        G(oi(0.14), 10510394, 0, 1.45, 0.12),
        G(Tt(0.05, 0.16, 0.05), 10510394, 0.06, 1.62, 0.1),
        G(Tt(0.05, 0.16, 0.05), 10510394, -0.06, 1.62, 0.1),
        G(Qt(0.06, 0.1, 0.8), 10510394, 0, 0.45, -0.35, -1, 0, 0),
        G(Tt(0.12, 0.5, 0.35), 9064496, 0, 0.3, 0.05),
      ]),
      r: 0.4,
      shadow: !0,
    }),
    cactus: () => ({
      geo: Ut([
        G(Qt(0.22, 0.26, 3.2, 8), 4094522, 0, 1.6),
        G(oi(0.22, 8, 6), 4094522, 0, 3.2),
        G(Qt(0.14, 0.14, 1, 8), 4094522, 0.45, 1.8, 0, 0, 0, 0),
        G(Qt(0.14, 0.14, 0.5, 8), 4094522, 0.3, 1.35, 0, 0, 0, 1.57),
        G(Qt(0.13, 0.13, 0.8, 8), 4094522, -0.4, 2.2, 0),
        G(Qt(0.13, 0.13, 0.4, 8), 4094522, -0.25, 1.85, 0, 0, 0, 1.57),
      ]),
      r: 0.3,
      shadow: !0,
    }),
    agave: () => ({
      geo: Ut([0, 1, 2, 3, 4, 5, 6, 7].map((s) => G(Ce(0.1, 1, 4), 6982266, Math.sin(s * 0.785) * 0.25, 0.4, Math.cos(s * 0.785) * 0.25, Math.cos(s * 0.785) * 0.7, 0, -Math.sin(s * 0.785) * 0.7))),
      r: 0,
      shadow: !1,
    }),
    cypress: () => ({ geo: Ut([G(Qt(0.12, 0.18, 1.4), 4863012, 0, 0.7), G(Qt(0.2, 0.75, 7.5, 7), 2771494, 0, 5), G(Ce(0.22, 1.2, 7), 3035176, 0, 9.3)]), r: 0.3, shadow: !0 }),
    olive: () => ({ geo: Ut([G(Qt(0.16, 0.3, 1.8), 5917242, 0, 0.9, 0, 0.15, 0, 0.1), G(Fe(1.3), 8030824, 0, 2.6, 0, 0, 0, 0, 1.4, 0.8, 1.3), G(Fe(0.9), 9083508, 0.8, 2.4, 0.3)]), r: 0.35, shadow: !0 }),
    vines: () => {
      let s = [];
      for (let t = 0; t < 4; t++) {
        s.push(G(Tt(0.35, 1, 9), 4876842, t * 1.8, 0.5, 0));
        for (let e = -4; e <= 4; e += 4) s.push(G(Tt(0.08, 1.3, 0.08), 6969920, t * 1.8, 0.65, e));
      }
      return { geo: Ut(s), r: 0, shadow: !0 };
    },
    camel: () => ({
      geo: Ut([
        G(Tt(0.6, 0.6, 1.5), 12884570, 0, 1.5),
        G(oi(0.35), 12884570, 0, 1.95, 0.1, 0, 0, 0, 1, 0.8, 1.3),
        ...[
          [-0.2, -0.55],
          [0.2, -0.55],
          [-0.2, 0.55],
          [0.2, 0.55],
        ].map(([s, t]) => G(Tt(0.12, 1.2, 0.12), 11831882, s, 0.6, t)),
        G(Tt(0.2, 0.9, 0.2), 12884570, 0, 2, 0.85, 0.6, 0, 0),
        G(Tt(0.25, 0.22, 0.45), 12884570, 0, 2.4, 1.15),
      ]),
      r: 0.9,
      shadow: !0,
    }),
    moose: () => ({
      geo: Ut([
        G(Tt(0.7, 0.8, 1.7), 4863012, 0, 1.6),
        G(Tt(0.3, 0.35, 0.6), 4074526, 0, 1.9, 1.05, 0.3, 0, 0),
        ...[
          [-0.22, -0.6],
          [0.22, -0.6],
          [-0.22, 0.6],
          [0.22, 0.6],
        ].map(([s, t]) => G(Tt(0.12, 1.2, 0.12), 3811868, s, 0.6, t)),
        G(Tt(1, 0.06, 0.3), 13154458, 0, 2.2, 0.95),
      ]),
      r: 1,
      shadow: !0,
    }),
    cow: () => ({
      geo: Ut([
        G(Tt(0.6, 0.65, 1.5), 15921386, 0, 1),
        G(Tt(0.62, 0.4, 0.4), 2761760, 0, 1.1, -0.2),
        G(Tt(0.3, 0.32, 0.45), 15921386, 0, 1.15, 0.9),
        ...[
          [-0.2, -0.55],
          [0.2, -0.55],
          [-0.2, 0.55],
          [0.2, 0.55],
        ].map(([s, t]) => G(Tt(0.12, 0.7, 0.12), 14538956, s, 0.35, t)),
        G(oi(0.07), 14196768, 0, 0.9, 1.1),
      ]),
      r: 0.8,
      shadow: !0,
    }),
    chalet: () => ({
      geo: Ut([
        G(Tt(7, 3.4, 6), 9067058, 0, 1.7),
        G(Tt(7.1, 1, 6.1), 15262940, 0, 0.5),
        G(Ce(6.2, 2.2, 4), 5913124, 0, 4.5, 0, 0, Math.PI / 4, 0, 1.25, 1, 1.05),
        G(Tt(7.4, 0.15, 1.2), 8014378, 0, 2.2, 3.4),
        G(Tt(1.4, 1, 0.1), 10274012, 1.8, 2.3, 3.02),
        G(Tt(1.4, 1, 0.1), 10274012, -1.8, 2.3, 3.02),
        G(Tt(1.2, 0.3, 0.3), 14166570, 1.8, 1.7, 3.1),
      ]),
      r: 4.6,
      shadow: !0,
    }),
    spectator: () => ({
      geo: Ut([G(Qt(0.22, 0.2, 0.9, 6), 16777215, 0, 1.05), G(oi(0.15), 14725264, 0, 1.68), G(Qt(0.08, 0.09, 0.62, 5), 3359846, -0.1, 0.31), G(Qt(0.08, 0.09, 0.62, 5), 3359846, 0.1, 0.31)]),
      r: 0.3,
      shadow: !0,
      tint: !0,
    }),
  },
  co = class {
    constructor() {
      ((this.group = new se()), (this.colliders = new Map()), (this.cell = 8), (this.mat = new Te({ vertexColors: !0, flatShading: !0, roughness: 0.9, metalness: 0, envMapIntensity: 0.3 })), (this.items = []));
    }
    _key(t, e) {
      return (t * 73856093) ^ (e * 19349663);
    }
    addCollider(t, e, n, i = 'hard', r = 0) {
      let a = { x: t, z: e, r: n, kind: i, y: r },
        o = Math.floor((t - n) / this.cell),
        l = Math.floor((t + n) / this.cell),
        c = Math.floor((e - n) / this.cell),
        h = Math.floor((e + n) / this.cell);
      for (let u = o; u <= l; u++)
        for (let d = c; d <= h; d++) {
          let f = this._key(u, d),
            m = this.colliders.get(f);
          (m || ((m = []), this.colliders.set(f, m)), m.push(a));
        }
    }
    query(t, e, n) {
      n.length = 0;
      let i = this.colliders.get(this._key(Math.floor(t / this.cell), Math.floor(e / this.cell)));
      if (i) for (let r of i) n.push(r);
      return n;
    }
    addInstanced(t, e, n, i = !0) {
      if (!n.length) return;
      let r = hf[t](e),
        a = new wi(r.geo, this.mat, n.length),
        o = new ct();
      return (
        n.forEach((l, c) => {
          if ((ao.set(0, l.ry || 0, 0), oo.setFromEuler(ao), lo.compose(lf.set(l.x, l.y, l.z), oo, cf.set(l.s, l.sy || l.s, l.s)), a.setMatrixAt(c, lo), r.tint)) a.setColorAt(c, o.setHex(l.color || 16777215));
          else {
            let h = 0.86 + (((c * 7919) % 97) / 97) * 0.26;
            a.setColorAt(c, o.setRGB(h * (0.97 + ((c * 31) % 7) / 100), h, h * (0.96 + ((c * 17) % 9) / 100)));
          }
        }),
        (a.name = t),
        (a.castShadow = i && r.shadow),
        (a.receiveShadow = !1),
        (a.instanceMatrix.needsUpdate = !0),
        a.computeBoundingSphere(),
        this.group.add(a),
        r
      );
    }
  },
  ly = {
    gumtree: 2.4,
    cypress: 0.9,
    olive: 2.1,
    chalet: 5.2,
    cactus: 0.8,
    vines: 5.5,
    camel: 1,
    moose: 1,
    cow: 1,
    pine: 2.3,
    snowpine: 2.3,
    cedar: 2,
    broadleaf: 2.6,
    birch: 1.4,
    palm: 3.2,
    acacia: 3.9,
    cherry: 2,
    bamboo: 1.2,
    house: 5.2,
    cabin: 4,
    giraffe: 1.2,
    termite: 0.9,
  };
function uf(s, t, e, n, i, r, a = 1) {
  let o = {},
    l = (e.n * ue) / 1e3,
    c = e.halfW,
    h = i.waterLevel;
  for (let u of t.props) {
    if (u.special) continue;
    let d = Math.round(u.n * l * 3 * a),
      f = [],
      m = null,
      x = hf[u.t](u);
    for (let p = 0; p < d * 2 && f.length < d; p++) {
      let g, v;
      if (m && u.clump && r.chance(u.clump)) {
        let M = r.range(0, Math.PI * 2),
          A = r.range(4, 14);
        ((g = m.x + Math.cos(M) * A), (v = m.z + Math.sin(M) * A));
      } else {
        let M = r.int(0, e.n - 1),
          A = r.sign(),
          R = c + u.near + (u.far - u.near) * Math.pow(r.next(), 1.5),
          b = e.hd[M];
        ((g = e.px[M] + Math.cos(b) * R * A), (v = e.pz[M] - Math.sin(b) * R * A));
      }
      if (!n.inBounds(g, v) || (n.sample(g, v, o), o.dist < c + Math.min(u.near, 3) + 0.5 + (x.r || 0))) continue;
      if (h != null) {
        if (u.water) {
          if (o.h > h + 0.8 || o.h < h - 0.4) continue;
        } else if (o.h < h + 0.35) continue;
      } else if (u.water) continue;
      let y = r.range(0.75, 1.3),
        _ = ly[u.t];
      if (_ && o.dist < c + Math.max(u.near, 2.2 + _ * y)) continue;
      let T = { x: g, y: o.h - 0.05, z: v, ry: r.range(0, Math.PI * 2), s: y };
      (f.push(T), (m = T), x.r > 0 && o.dist < 45 && s.addCollider(g, v, x.r * y, 'hard'));
    }
    s.addInstanced(u.t, u, f);
  }
}
function df(s, t, e, n, i, r, a) {
  let o = {},
    l = [],
    c = [15214126, 2776496, 16765466, 2271829, 16742973, 16777215, 10107608, 1118481];
  for (let h of i) {
    let u = -Math.sign(h.dir) || 1,
      d = Math.max(2, h.i - 8),
      f = Math.min(t.n - 3, h.i + 8);
    a.add(r(t, d, f, u, (m, x) => e.heightAt(m, x)));
    for (let m = 0; m < 14; m++) {
      let x = n.int(d, f),
        p = t.hd[x],
        g = t.halfW + 6.2 + n.range(0, 4),
        v = t.px[x] + Math.cos(p) * g * u,
        y = t.pz[x] - Math.sin(p) * g * u;
      (e.sample(v, y, o),
        !(o.dist < t.halfW + 5.5) && (l.push({ x: v, y: o.h, z: y, ry: p + Math.PI + (u > 0 ? -1 : 1) * 1.2 + n.range(-0.5, 0.5), s: n.range(0.92, 1.08), color: n.pick(c) }), s.addCollider(v, y, 0.35, 'hard')));
    }
  }
  s.addInstanced('spectator', null, l);
}
function cy(s = 5, t = 0.55, e = 0.07) {
  let n = [],
    i = [];
  for (let o = 0; o < s; o++) {
    let l = (o / s) * Math.PI * 2 + o * 0.7,
      c = 0.08 + (o % 3) * 0.05,
      h = Math.cos(l) * c,
      u = Math.sin(l) * c,
      d = 0.12 + (o % 2) * 0.1,
      f = h + Math.cos(l) * d,
      m = u + Math.sin(l) * d,
      x = -Math.sin(l) * e,
      p = Math.cos(l) * e,
      g = t * (0.7 + (o % 3) * 0.2);
    (n.push(h - x, 0, u - p, h + x, 0, u + p, f, g, m, h + x, 0, u + p, h - x, 0, u - p, f, g, m), i.push(0.62, 0.62, 0.62, 0.62, 0.62, 0.62, 1.12, 1.12, 1.12, 0.62, 0.62, 0.62, 0.62, 0.62, 0.62, 1.12, 1.12, 1.12));
  }
  let r = new jt();
  (r.setAttribute('position', new $t(n, 3)), r.setAttribute('color', new $t(i, 3)), r.computeVertexNormals());
  let a = r.attributes.normal;
  for (let o = 0; o < a.count; o++) a.setXYZ(o, 0, 1, 0);
  return r;
}
function ff(s, t, e, n, i, r) {
  if (!r || (e.id === 'sweden' || e.id === 'fx-frost')) return null;
  let a = e.id === 'kenya',
    o = cy(a ? 7 : 8, a ? 0.9 : 0.42, a ? 0.045 : 0.06),
    l = new Ye({ vertexColors: !0 });
  l.onBeforeCompile = (A) => {
    ((A.uniforms.time = { value: 0 }),
      (A.vertexShader =
        `uniform float time;
` +
        A.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
      vec4 wp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float sway = sin(time * 1.7 + wp.x * 0.35 + wp.z * 0.21) * 0.6 + sin(time * 3.1 + wp.z * 0.5) * 0.25;
      transformed.x += sway * 0.12 * position.y; transformed.z += sway * 0.08 * position.y;`,
        )),
      (l.userData.shader = A));
  };
  let c = new wi(o, l, r),
    h = e.palette,
    u = h.grass.clone().lerp(h.grass2, 0.5),
    d = h.dry,
    f = new re(),
    m = new un(),
    x = new qe(),
    p = new P(),
    g = new P(),
    v = new ct(),
    y = {},
    _ = s.halfW,
    T = n.waterLevel,
    M = 0;
  for (let A = 0; A < r * 3 && M < r; A++) {
    let R = i.int(0, s.n - 1),
      b = i.sign(),
      w = _ + 1.3 + Math.pow(i.next(), 1.7) * 34,
      I = s.hd[R],
      L = s.px[R] + Math.cos(I) * w * b + i.range(-1, 1),
      D = s.pz[R] - Math.sin(I) * w * b + i.range(-1, 1);
    if (!t.inBounds(L, D) || (t.sample(L, D, y), y.dist < _ + 1) || (T != null && y.h < T + 0.3) || Math.hypot(y.gx, y.gz) > 0.9 || (n.bunker && n.bunker(L, D, y.dist, _) > 0.3)) continue;
    let W = i.range(0.7, 1.4);
    (x.set(0, i.range(0, 6.28), 0),
      m.setFromEuler(x),
      f.compose(g.set(L, y.h - 0.03, D), m, p.set(W, W * i.range(0.8, 1.3), W)),
      c.setMatrixAt(M, f),
      v
        .copy(u)
        .lerp(d, i.next() * (a ? 0.8 : 0.35))
        .multiplyScalar(i.range(0.95, 1.25)),
      c.setColorAt(M, v),
      M++);
  }
  return ((c.count = M), (c.instanceMatrix.needsUpdate = !0), c.instanceColor && (c.instanceColor.needsUpdate = !0), c.computeBoundingSphere(), (c.frustumCulled = !1), c);
}
var pf = {};
function hy(s) {
  let t = document.createElement('canvas');
  ((t.width = 60), (t.height = 40));
  let e = t.getContext('2d');
  if (s === 'scotland') ((e.fillStyle = '#005eb8'), e.fillRect(0, 0, 60, 40), (e.strokeStyle = '#fff'), (e.lineWidth = 7), e.beginPath(), e.moveTo(0, 0), e.lineTo(60, 40), e.moveTo(60, 0), e.lineTo(0, 40), e.stroke());
  else if (s === 'florida') {
    for (let n = 0; n < 13; n++) ((e.fillStyle = n % 2 ? '#fff' : '#b22234'), e.fillRect(0, (n * 40) / 13, 60, 40 / 13 + 0.5));
    ((e.fillStyle = '#3c3b6e'), e.fillRect(0, 0, 26, 21.5), (e.fillStyle = '#fff'));
    for (let n = 0; n < 4; n++) for (let i = 0; i < 5; i++) (e.beginPath(), e.arc(3 + i * 5 + (n % 2) * 2.5, 3 + n * 5, 0.9, 0, 7), e.fill());
  } else if (s === 'sweden') ((e.fillStyle = '#006aa7'), e.fillRect(0, 0, 60, 40), (e.fillStyle = '#fecc00'), e.fillRect(17, 0, 8, 40), e.fillRect(0, 16, 60, 8));
  else if (s === 'kenya')
    ((e.fillStyle = '#000'),
      e.fillRect(0, 0, 60, 13),
      (e.fillStyle = '#fff'),
      e.fillRect(0, 12, 60, 16),
      (e.fillStyle = '#bb0000'),
      e.fillRect(0, 14.5, 60, 11),
      (e.fillStyle = '#006600'),
      e.fillRect(0, 27, 60, 13),
      (e.fillStyle = '#bb0000'),
      e.beginPath(),
      e.ellipse(30, 20, 6, 13, 0, 0, 7),
      e.fill(),
      (e.fillStyle = '#000'),
      e.beginPath(),
      e.ellipse(30, 20, 2.5, 9, 0, 0, 7),
      e.fill(),
      (e.fillStyle = '#fff'),
      e.fillRect(29.4, 8, 1.2, 24));
  else if (s === 'japan') ((e.fillStyle = '#fff'), e.fillRect(0, 0, 60, 40), (e.fillStyle = '#bc002d'), e.beginPath(), e.arc(30, 20, 12, 0, 7), e.fill());
  else if (s === 'australia') {
    ((e.fillStyle = '#012169'),
      e.fillRect(0, 0, 60, 40),
      (e.strokeStyle = '#fff'),
      (e.lineWidth = 3),
      e.beginPath(),
      e.moveTo(0, 0),
      e.lineTo(30, 20),
      e.moveTo(30, 0),
      e.lineTo(0, 20),
      e.stroke(),
      (e.strokeStyle = '#c8102e'),
      (e.lineWidth = 1.2),
      e.stroke(),
      (e.fillStyle = '#fff'),
      e.fillRect(12.5, 0, 5, 20),
      e.fillRect(0, 7.5, 30, 5),
      (e.fillStyle = '#c8102e'),
      e.fillRect(13.5, 0, 3, 20),
      e.fillRect(0, 8.5, 30, 3),
      (e.fillStyle = '#fff'));
    for (let [n, i, r] of [
      [15, 31, 3.2],
      [46, 8, 1.8],
      [40, 18, 1.8],
      [52, 16, 1.8],
      [46, 32, 1.8],
    ])
      (e.beginPath(), e.arc(n, i, r, 0, 7), e.fill());
  } else if (s === 'iceland' || s === 'norway') {
    let n = s === 'iceland' ? '#02529c' : '#ba0c2f',
      i = s === 'iceland' ? '#dc1e35' : '#00205b';
    ((e.fillStyle = n), e.fillRect(0, 0, 60, 40), (e.fillStyle = '#fff'), e.fillRect(16, 0, 10, 40), e.fillRect(0, 15, 60, 10), (e.fillStyle = i), e.fillRect(18.5, 0, 5, 40), e.fillRect(0, 17.5, 60, 5));
  } else
    s === 'mexico' || s === 'italy' || s === 'ireland'
      ? ({ mexico: ['#006847', '#fff', '#ce1126'], italy: ['#009246', '#fff', '#ce2b37'], ireland: ['#169b62', '#fff', '#ff883e'] }[s].forEach((i, r) => {
          ((e.fillStyle = i), e.fillRect(r * 20, 0, 20, 40));
        }),
        s === 'mexico' && ((e.fillStyle = '#8a5a2a'), e.beginPath(), e.arc(30, 20, 5, 0, 7), e.fill()))
      : s === 'egypt'
        ? (['#ce1126', '#fff', '#000'].forEach((n, i) => {
            ((e.fillStyle = n), e.fillRect(0, i * 13.34, 60, 13.4));
          }),
          (e.fillStyle = '#c09300'),
          e.beginPath(),
          e.arc(30, 20, 4, 0, 7),
          e.fill())
        : s === 'canada'
          ? ((e.fillStyle = '#d52b1e'),
            e.fillRect(0, 0, 60, 40),
            (e.fillStyle = '#fff'),
            e.fillRect(15, 0, 30, 40),
            (e.fillStyle = '#d52b1e'),
            e.beginPath(),
            e.moveTo(30, 7),
            e.lineTo(33, 13),
            e.lineTo(38, 12),
            e.lineTo(36, 20),
            e.lineTo(40, 22),
            e.lineTo(33, 26),
            e.lineTo(31, 33),
            e.lineTo(29, 33),
            e.lineTo(27, 26),
            e.lineTo(20, 22),
            e.lineTo(24, 20),
            e.lineTo(22, 12),
            e.lineTo(27, 13),
            e.closePath(),
            e.fill())
          : s === 'brazil'
            ? ((e.fillStyle = '#009c3b'),
              e.fillRect(0, 0, 60, 40),
              (e.fillStyle = '#ffdf00'),
              e.beginPath(),
              e.moveTo(30, 4),
              e.lineTo(56, 20),
              e.lineTo(30, 36),
              e.lineTo(4, 20),
              e.closePath(),
              e.fill(),
              (e.fillStyle = '#002776'),
              e.beginPath(),
              e.arc(30, 20, 8.5, 0, 7),
              e.fill())
            : s === 'switzerland'
              ? ((e.fillStyle = '#ff0000'), e.fillRect(0, 0, 60, 40), (e.fillStyle = '#fff'), e.fillRect(26, 8, 8, 24), e.fillRect(18, 16, 24, 8))
              : ((e.fillStyle = '#888'), e.fillRect(0, 0, 60, 40));
  return ((e.strokeStyle = 'rgba(0,0,0,.35)'), (e.lineWidth = 2), e.strokeRect(0, 0, 60, 40), t.toDataURL());
}
function Mh(s) {
  return pf[s] || (pf[s] = hy(s));
}
function Mn(s, t = 'flagimg') {
  return `<img class="${t}" src="${Mh(s)}" alt="">`;
}
var uy = ['scotland', 'sweden', 'canada', 'ireland', 'iceland'],
  dy = ['norway', 'ireland', 'florida'],
  fy = ['scotland', 'ireland', 'australia', 'kenya', 'iceland'],
  py = { japan: 'petals', canada: 'leaves', egypt: 'sand', kenya: 'dust', australia: 'dust', iceland: 'ash', italy: 'pollen', brazil: 'drips', florida: 'pollen', mexico: 'dust' },
  my = ['sweden', 'japan', 'canada', 'brazil', 'norway', 'switzerland'];
function mf(s, t) {
  let e = s.track,
    n = e.halfW,
    i = s.world,
    r = s.weather,
    a = s.group,
    o = s.terrain,
    l = { anim: [], patches: [], grids: [], crowds: [], lights: [] },
    c = [],
    h = (k, j, J, F, O, Q = 0, Z = 0, ht = 0, pt = 1, Ft = 1, te = 1) => c.push(Nt(k, j, J, F, O, Q, Z, ht, pt, Ft, te)),
    u = (k, j) => s._latPos(k, j),
    d = (k, j, J) => new Gt(k, j, J),
    f = (k, j, J, F = 8) => new ye(k, j, J, F),
    m = s.biome.waterLevel,
    x = !!r.night;
  if (m != null && !s.biome.ice)
    for (let k = 2; k < e.n - 2; k += 2) {
      if (s.biome.heightFn(e.px[k], e.pz[k]) > m - 0.2) continue;
      let J = e.hd[k],
        F = e.py[k];
      for (let O of [-1, 1]) {
        let [Q, Z] = u(k, O * (n + 0.4));
        (h(d(0.12, 0.12, 2.2), 9071178, Q, F + 0.9, Z, 0, J, 0), h(d(0.14, 0.9, 0.14), 6967352, Q, F + 0.45, Z, 0, J, 0), s.props.addCollider(Q, Z, 0.3, 'rail'));
      }
      if (k % 8 === 0) {
        let [O, Q] = u(k, 0);
        h(d(n * 2, Math.max(0.5, F - m + 1), 1.2), 8025456, O, (F + m - 1) / 2 - 0.2, Q, 0, J, 0);
      }
    }
  if (fy.includes(i.id))
    for (let k = 0; k < 3; k++) {
      let j = Math.round(Se(e.startIdx + 60, e.finishIdx - 60, (k + t.range(0.2, 0.8)) / 3)),
        [J, F] = u(j, 0),
        O = e.hd[j],
        Q = e.py[j];
      for (let Z = -4; Z <= 4; Z++) h(d(n * 2, 0.05, 0.08), 10132122, J + Math.sin(O) * Z * 0.18, Q + 0.05, F + Math.cos(O) * Z * 0.18, 0, O + Math.PI / 2, 0);
      for (let Z of [-1, 1]) {
        let [ht, pt] = u(j, Z * (n + 0.6));
        h(d(0.2, 1.1, 0.2), 15262940, ht, Q + 0.55, pt);
      }
      l.grids.push(j);
    }
  if (s.def.surface === 'tarmac')
    for (let k of s.corners) {
      if (k.grade > 2) continue;
      let j = Math.sign(k.dir);
      for (let J = Math.max(1, k.start); J <= Math.min(e.n - 2, k.end); J++) {
        let [F, O] = u(J, j * (n + 0.25));
        h(d(0.5, 0.08, 2.05).rotateX(-Math.atan((e.py[J + 1] - e.py[J - 1]) / 4)), J % 2 ? 14165534 : 16053492, F, e.py[J] + 0.04, O, 0, e.hd[J], 0);
      }
    }
  let p = {},
    g = (k, j, J, F = '#ffd21a') => {
      let O = { x: e.px[k], y: e.py[k], z: e.pz[k], h: e.hd[k] },
        Q = p[J] || (p[J] = ji(J, { w: 256, h: 128, bg: F, fg: '#111' })),
        Z = new se(),
        ht = new ut(new He(1.5, 0.75), new he({ map: Q, side: De }));
      ((ht.position.y = 1.5), Z.add(ht));
      let [pt, Ft] = u(k, j * (n + 2));
      (Z.position.set(pt, o.heightAt(pt, Ft), Ft), (Z.rotation.y = O.h + Math.PI), a.add(Z), h(f(0.05, 0.05, 1.2, 5), 4473924, pt, o.heightAt(pt, Ft) + 0.6, Ft));
    };
  for (let k of e.crests) k.big && k.i > e.startIdx && k.i < e.finishIdx && g(Math.max(2, k.i - 40), 1, 'JUMP!');
  for (let k of s.corners) {
    if (k.grade > 1 || k.i < e.startIdx || k.i > e.finishIdx) continue;
    let j = -Math.sign(k.dir);
    for (let J = k.apex - 6; J <= k.apex + 6; J += 2) {
      let [F, O] = u(J, j * (n + 1.6)),
        Q = o.heightAt(F, O);
      (h(d(0.55, 0.5, 1.1), 14205040, F, Q + 0.25, O, 0, e.hd[J], 0), s.props.addCollider(F, O, 0.5, 'soft'));
    }
  }
  for (let k of [500, 200]) {
    let j = e.finishIdx - Math.round(k / ue);
    j > e.startIdx && g(j, -1, `${k} m`, '#ffffff');
  }
  let v = e.startIdx,
    y = e.hd[v],
    _ = new he({ map: new Ba().load(Mh(i.id)), side: De }),
    T = [];
  for (let [k, j] of [
    [-14, -1],
    [-10, -1],
    [-6, -1],
    [-14, 1],
    [-10, 1],
  ]) {
    let J = Math.max(1, v + k),
      [F, O] = u(J, j * (n + 4.5)),
      Q = o.heightAt(F, O);
    if (j < 0 && k > -7) {
      (h(d(3, 2.2, 3), 16053492, F, Q + 1.1, O, 0, e.hd[J], 0), h(new on(2.4, 0.9, 4), i.accent ? new ct(i.accent).getHex() : 13111342, F, Q + 2.6, O, 0, e.hd[J] + Math.PI / 4, 0));
      continue;
    }
    h(f(0.04, 0.04, 4, 5), 14540253, F, Q + 2, O);
    let Z = new ut(new He(1.2, 0.8), _);
    (Z.position.set(F + 0.62, Q + 3.55, O), T.push(Z), a.add(Z));
  }
  {
    let [k, j] = u(v + 4, -(n + 3.5)),
      J = o.heightAt(k, j);
    (h(d(2, 2.4, 2), 2776496, k, J + 1.2, j, 0, y, 0), h(d(2.2, 0.15, 2.2), 16777215, k, J + 2.5, j, 0, y, 0));
  }
  for (let k of [-24, -30]) {
    let j = Math.max(1, v + k),
      [J, F] = u(j, n + 6),
      O = o.heightAt(J, F);
    (h(d(2, 2.2, 4.6), 16053492, J, O + 1.3, F, 0, e.hd[j], 0), h(d(1.9, 1, 1.4), 2763306, J, O + 1.9, F + 0, 0, e.hd[j], 0));
    for (let Q of [-0.8, 0.8]) for (let Z of [-1.5, 1.5]) h(f(0.35, 0.35, 0.3, 10), 1710618, J + Q, O + 0.35, F + Z, 0, 0, Math.PI / 2);
  }
  {
    let k = Math.min(e.n - 3, e.finishIdx + 30),
      [j, J] = u(k, n + 3.5),
      F = o.heightAt(j, J);
    (h(d(2.4, 2.3, 2), 13111342, j, F + 1.15, J, 0, e.hd[k], 0), h(d(2.6, 0.15, 2.2), 16777215, j, F + 2.35, J, 0, e.hd[k], 0));
  }
  let M = (k, j, J, F) => {
    (h(f(0.2, 0.18, 0.9, 6), F, k, j + 1.05, J), h(new ln(0.15, 8, 6), 14725264, k, j + 1.68, J), h(f(0.08, 0.09, 0.62, 5), 3355443, k, j + 0.31, J));
  };
  for (let k of [...e.splits, e.finishIdx + 4]) {
    if (k >= e.n - 2) continue;
    let [j, J] = u(k, -(n + 2.6)),
      F = o.heightAt(j, J);
    (M(j, F, J, 16742938), h(f(0.02, 0.02, 1.4, 4), 2236962, j + 0.25, F + 1.6, J));
    let O = new ut(new He(0.6, 0.4), new he({ color: k > e.finishIdx ? 16777215 : 16765466, side: De }));
    (O.position.set(j + 0.55, F + 2.1, J), T.push(O), a.add(O));
  }
  let A = [15214126, 2776496, 16765466, 2271829, 16742973, 16777215, 10107608],
    R = e.crests
      .filter((k) => k.big && k.i > e.startIdx + 20 && k.i < e.finishIdx - 20)
      .slice(0, 3)
      .map((k) => ({ i: k.i + 8, side: t.sign() }));
  for (let k of s.corners) k.grade <= 2 && k.i > e.startIdx + 20 && k.i < e.finishIdx - 20 && t.chance(0.3) && R.length < 7 && R.push({ i: k.apex, side: -Math.sign(k.dir) || 1 });
  for (let k of R) {
    for (let O = 0; O < 10; O++) {
      let Q = k.i + t.int(-10, 10);
      if (Q < 2 || Q > e.n - 3) continue;
      let [Z, ht] = u(Q, k.side * (n + 7 + t.range(0, 4)));
      (o.sample(Z, ht, s._t), !(s._t.dist < n + 6) && (M(Z, s._t.h, ht, t.pick(A)), s.props.addCollider(Z, ht, 0.35, 'hard')));
    }
    let [j, J] = u(k.i + 14, k.side * (n + 13));
    if ((o.sample(j, J, s._t), s._t.dist > n + 10)) {
      let O = t.pick([13111342, 2776496, 15263976, 2763306, 3781962]);
      (h(d(1.8, 0.9, 4.2), O, j, s._t.h + 0.75, J, 0, e.hd[k.i] + 0.3, 0), h(d(1.6, 0.7, 2.2), O, j, s._t.h + 1.5, J, 0, e.hd[k.i] + 0.3, 0));
    }
    let F = [];
    for (let O = k.i - 10; O <= k.i + 10; O += 2) {
      if (O < 1 || O > e.n - 2) continue;
      let [Q, Z] = u(O, k.side * (n + 5.6));
      F.push([Q, o.heightAt(Q, Z) + 1.3, Z]);
    }
    if (
      (F.forEach((O, Q) => {
        Q % 1 === 0 && h(new on(0.12, 0.25, 3), A[Q % A.length], O[0], O[1] - 0.1, O[2], Math.PI, 0, 0);
      }),
      x)
    ) {
      let [O, Q] = u(k.i, k.side * (n + 6)),
        Z = o.heightAt(O, Q);
      h(f(0.3, 0.3, 0.9, 10), 4868682, O, Z + 0.45, Q);
      let ht = new ai(16751168, 6, 18, 1.5);
      (ht.position.set(O, Z + 1.4, Q), a.add(ht), l.lights.push({ L: ht, x: O, y: Z + 1, z: Q }));
    }
    l.crowds.push(k.i);
  }
  let b = [];
  if (uy.includes(i.id))
    for (let k = 0; k < 4; k++) {
      let j = t.int(e.startIdx, e.finishIdx),
        [J, F] = u(j, t.sign() * t.range(80, 160));
      if (!o.inBounds(J, F) || (o.sample(J, F, s._t), s._t.dist < 50 || (m != null && s._t.h < m + 1))) continue;
      let O = s._t.h;
      (h(f(0.6, 1.1, 40, 10), 15658734, J, O + 20, F), h(d(1.4, 1.4, 3), 15658734, J, O + 40, F));
      let Q = new se();
      Q.position.set(J, O + 40, F + 1.6);
      for (let Z = 0; Z < 3; Z++) {
        let ht = new ut(new Gt(0.6, 16, 0.2), s.props.mat);
        ht.position.y = 8;
        let pt = new se();
        ((pt.rotation.z = (Z * Math.PI * 2) / 3), pt.add(ht), Q.add(pt));
      }
      ((Q.rotation.y = t.range(0, 6.28)), a.add(Q), b.push({ o: Q, sp: t.range(0.6, 1.1) }));
    }
  if (dy.includes(i.id) && m !== null && m !== void 0)
    for (let k = 0; k < 60; k++) {
      let j = t.int(e.startIdx, e.finishIdx),
        [J, F] = u(j, t.sign() * t.range(60, 140));
      if (!o.inBounds(J, F) || (o.sample(J, F, s._t), s._t.dist < 40 || s._t.h < m + 0.5 || s._t.h > m + 4)) continue;
      let O = s._t.h;
      for (let Z = 0; Z < 5; Z++) h(f(1.5 - Z * 0.12, 1.6 - Z * 0.12, 3, 12), Z % 2 ? 13111342 : 16777215, J, O + 1.5 + Z * 3, F);
      (h(f(1.1, 1.1, 1.6, 12), 3355443, J, O + 16, F), h(new on(1.4, 1.4, 12), 13111342, J, O + 17.5, F));
      let Q = new ai(16773824, x ? 30 : 4, 60, 1.2);
      (Q.position.set(J, O + 16, F), a.add(Q));
      break;
    }
  if (my.includes(i.id)) {
    let k = e.bounds,
      j = (k.minX + k.maxX) / 2,
      J = (k.minZ + k.maxZ) / 2,
      F = Math.max(k.maxX - k.minX, k.maxZ - k.minZ) / 2 + 420,
      O = new ct(i.id === 'brazil' ? 1980954 : 1846818).lerp(new ct(r.fog), 0.5),
      Q = [];
    for (let ht = 0; ht < 240; ht++) {
      let pt = (ht / 240) * Math.PI * 2 + t.range(-0.01, 0.01),
        Ft = F + t.range(-30, 30),
        te = t.range(14, 26);
      Q.push(Nt(new on(te * 0.35, te, 5), O.getHex(), j + Math.sin(pt) * Ft, te / 2 - 6, J + Math.cos(pt) * Ft));
    }
    let Z = new ut(Ut(Q), new he({ vertexColors: !0, fog: !1 }));
    a.add(Z);
  }
  let w = new se();
  {
    let k = s.props.mat,
      j = [
        Nt(new ln(1.2, 10, 8), 2776496, 0, 0, 0, 0, 0, 0, 1, 0.8, 1.6),
        Nt(d(0.3, 0.3, 4), 2776496, 0, 0.2, -2.8),
        Nt(d(0.1, 1, 0.6), 16777215, 0, 0.6, -4.6),
        Nt(d(0.1, 0.1, 2.4), 3355443, 0.8, -1.1, 0),
        Nt(d(0.1, 0.1, 2.4), 3355443, -0.8, -1.1, 0),
      ];
    w.add(new ut(Ut(j), k));
    let J = new ut(d(9, 0.05, 0.3), new he({ color: 2236962, transparent: !0, opacity: 0.6 }));
    ((J.position.y = 1.1), w.add(J), (w.userData.rotor = J), a.add(w));
  }
  let I = new wi(new on(0.25, 0.9, 3), new he({ color: x ? 1118481 : 2763306 }), 24);
  ((I.frustumCulled = !1), !x && !r.precip && a.add(I));
  let L = { cx: e.px[Math.round(e.n / 2)], cz: e.pz[Math.round(e.n / 2)], y: Math.max(e.py[Math.round(e.n / 2)]) + 35, ph: Array.from({ length: 24 }, () => [t.range(0, 6.28), t.range(20, 60), t.range(-6, 6)]) },
    D = py[i.id] || (x ? 'fireflies' : null),
    W = ['sweden', 'norway', 'iceland', 'canada', 'switzerland'].includes(i.id) && (r.name === 'Snowfall' || r.name === 'Arctic Sun' || r.name === 'Night' || (i.id === 'sweden' || i.id === 'fx-frost')),
    tt = s.surface.loose > 0.5,
    Y = {
      puddle: new Te({ color: 3815988, roughness: 0.05, metalness: 0.3, transparent: !0, opacity: 0.75, envMapIntensity: 1.4 }),
      ice: new Te({ color: 13625078, roughness: 0.08, transparent: !0, opacity: 0.7, envMapIntensity: 1.2 }),
      mud: new Te({ color: 4861984, roughness: 0.4, transparent: !0, opacity: 0.9 }),
    },
    st = [];
  if (
    ((r.precip === 'rain' || r.wet || s.weatherB?.precip === 'rain') && tt && st.push('puddle'),
    W && st.push('ice'),
    (['brazil', 'ireland'].includes(i.id) || (r.precip === 'rain' && s.def.surface === 'dirt')) && st.push('mud'),
    st.length)
  ) {
    let k = Math.round(e.length / 140);
    for (let j = 0; j < k; j++) {
      let J = t.int(e.startIdx + 20, e.finishIdx - 10),
        F = t.range(-n * 0.6, n * 0.6),
        O = t.range(1.2, 2.6),
        Q = t.pick(st),
        [Z, ht] = u(J, F),
        pt = new ut(new ri(O, 16), Y[Q]);
      ((pt.rotation.x = -Math.PI / 2),
        pt.position.set(Z, e.py[J] + 0.045, ht),
        pt.scale.set(1, 1.6, 1),
        (pt.rotation.z = e.hd[J]),
        (pt.renderOrder = 1),
        (pt.material.polygonOffset = !0),
        (pt.material.polygonOffsetFactor = -5),
        a.add(pt),
        l.patches.push({ i: J, x: Z, z: ht, r: O * 1.3, type: Q }));
    }
    l.patches.sort((j, J) => j.i - J.i);
  }
  if (c.length) {
    let k = new ut(Ut(c), s.props.mat);
    ((k.castShadow = !0), a.add(k));
  }
  let V = null;
  if (D) {
    let j = new Float32Array(780),
      J = Array.from({ length: 260 }, () => [Math.random() * 60 - 30, Math.random() * 14, Math.random() * 60 - 30, Math.random() * 6.28]),
      F = { petals: 16758480, leaves: 14184490, sand: 14731408, dust: 13144160, ash: 5592405, pollen: 16773280, drips: 11061472, fireflies: 14221152 }[D],
      O = new jt();
    (O.setAttribute('position', new Kt(j, 3)),
      (V = new Mi(
        O,
        new Xi({ color: F, map: Zd(), size: D === 'fireflies' ? 0.18 : D === 'sand' || D === 'dust' ? 0.12 : 0.16, transparent: !0, opacity: D === 'fireflies' ? 1 : D === 'sand' || D === 'dust' ? 0.4 : 0.85, depthWrite: !1, blending: D === 'fireflies' ? _i : xi }),
      )),
      (V.frustumCulled = !1),
      a.add(V),
      (V.userData = { N: 260, pos: j, seed: J, amb: D }));
  }
  let at = r.lightning || s.weatherB?.lightning ? new Oa(14543103, 0) : null;
  at && a.add(at);
  let ft = () => (r.lightning ? 1 - s.blend : 0) + (s.weatherB?.lightning ? s.blend : 0) > 0.5;
  return (
    (l.update = (k, j, J, F) => {
      for (let zt of b) (zt.o.children.forEach(() => {}), (zt.o.rotation.z += k * zt.sp));
      T.forEach((zt, ae) => {
        ((zt.rotation.y = Math.sin(j * 3 + ae) * 0.35), (zt.rotation.x = Math.sin(j * 2.3 + ae) * 0.08));
      });
      let O = J.x + Math.sin(j * 0.13) * 40,
        Q = J.z + Math.cos(j * 0.13) * 40;
      ((w.position.x += (O - w.position.x) * Math.min(1, k * 0.6)),
        (w.position.z += (Q - w.position.z) * Math.min(1, k * 0.6)),
        (w.position.y = J.y + 32 + Math.sin(j * 0.5) * 3),
        w.lookAt(J.x, w.position.y, J.z),
        (w.userData.rotor.rotation.y += k * 30));
      let Z = new re(),
        ht = new un(),
        pt = new qe(),
        Ft = new P(1, 1, 1),
        te = new P();
      if (
        (L.ph.forEach(([zt, ae, N], ge) => {
          let Ot = j * 0.25 + zt;
          (te.set(L.cx + Math.cos(Ot) * ae, L.y + N + Math.sin(j * 3 + ge) * 0.6, L.cz + Math.sin(Ot) * ae),
            pt.set(Math.PI / 2, 0, -Ot),
            ht.setFromEuler(pt),
            Ft.set(1 + Math.sin(j * 12 + ge) * 0.5, 1, 1),
            Z.compose(te, ht, Ft),
            I.setMatrixAt(ge, Z));
        }),
        (I.instanceMatrix.needsUpdate = !0),
        V)
      ) {
        let { N: zt, pos: ae, seed: N, amb: ge } = V.userData;
        for (let Ot = 0; Ot < zt; Ot++) {
          let wt = N[Ot];
          (ge === 'sand' || ge === 'dust'
            ? ((wt[0] += k * 6), (wt[1] += Math.sin(j + wt[3]) * k * 0.3))
            : ge === 'fireflies'
              ? ((wt[0] += Math.sin(j * 0.7 + wt[3]) * k * 0.8), (wt[1] = 0.8 + Math.sin(j + wt[3]) * 0.8))
              : ((wt[1] -= k * (ge === 'drips' ? 6 : 0.9)), (wt[0] += Math.sin(j + wt[3]) * k * 0.7)),
            wt[1] < 0 && (wt[1] += 14),
            wt[0] > 30 && (wt[0] -= 60),
            (ae[Ot * 3] = J.x + wt[0]),
            (ae[Ot * 3 + 1] = J.y + wt[1]),
            (ae[Ot * 3 + 2] = J.z + wt[2]));
        }
        V.geometry.attributes.position.needsUpdate = !0;
      }
      for (let zt of l.lights) zt.L.intensity = 5 + Math.random() * 2.5;
      at &&
        ((l.lt = (l.lt ?? 6) - k),
        l.lt < 0 && ft() && ((l.lt = 7 + Math.random() * 10), (at.intensity = 4), (l.thunder = 0.4 + Math.random() * 1.6)),
        (at.intensity *= Math.exp(-k * 9)),
        l.thunder !== void 0 && ((l.thunder -= k), l.thunder < 0 && (F?.thunder(), (l.thunder = void 0))));
    }),
    (l.patchAt = (k, j, J) => {
      let F = l.patches;
      if (!F.length) return null;
      for (let O of F) if (!(Math.abs(O.i - k) > 6) && (O.x - j) ** 2 + (O.z - J) ** 2 < O.r * O.r) return O.type;
      return null;
    }),
    l
  );
}
var gf = 1 / 260;
function gy(s) {
  return s < 21 ? 1 : s < 34 ? 2 : s < 52 ? 3 : s < 80 ? 4 : s < 125 ? 5 : 6;
}
function uo(s) {
  let t = s.kap,
    e = s.n,
    n = [],
    i = 0;
  for (; i < e;) {
    if (Math.abs(t[i]) < gf) {
      i++;
      continue;
    }
    let o = Math.sign(t[i]),
      l = i;
    for (; l < e && Math.sign(t[l]) === o && Math.abs(t[l]) >= gf * 0.6;) l++;
    (n.push({ start: i, end: l - 1, dir: o }), (i = l));
  }
  let r = [];
  for (let o of n) {
    let l = r[r.length - 1];
    l && l.dir === o.dir && o.start - l.end < 8 ? (l.end = o.end) : r.push({ ...o });
  }
  let a = [];
  for (let o of r) {
    let l = 0,
      c = o.start,
      h = 0;
    for (let y = o.start; y <= o.end; y++) {
      let _ = Math.abs(t[y]);
      ((h += t[y] * ue), _ > l && ((l = _), (c = y)));
    }
    let u = 1 / l,
      d = (Math.abs(h) * 180) / Math.PI;
    if (d < 14 && u > 60) continue;
    let f = gy(u),
      m = (o.end - o.start) * ue,
      x = Math.max(1, Math.floor((o.end - o.start) / 3)),
      p = 0,
      g = 0;
    for (let y = o.start; y < o.start + x; y++) p += Math.abs(t[y]);
    for (let y = o.end - x; y <= o.end; y++) g += Math.abs(t[y]);
    let v = [];
    (d > 135 && u < 28 ? v.push('hairpin') : m > 55 && d > 60 && v.push('long'),
      g > p * 1.45 && f < 6 ? v.push('tightens') : p > g * 1.45 && f < 6 && v.push('opens'),
      a.push({ i: o.start, start: o.start, end: o.end, apex: c, dir: o.dir, R: u, angle: d, grade: f, mods: v }));
  }
  return a;
}
var xy = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' };
function xf(s, t, e) {
  let n = [];
  for (let i of t) {
    if (i.i < s.startIdx - 10 || i.i > s.finishIdx) continue;
    let r = i.dir > 0 ? 'Left' : 'Right',
      a,
      o;
    (i.mods.includes('hairpin') ? ((a = `${r} Hairpin`), (o = `${r} hairpin`)) : ((a = `${r} ${i.grade}`), (o = `${r} ${xy[i.grade]}`), i.mods.includes('long') && ((a += ' long'), (o += ' long'))),
      i.mods.includes('tightens') && ((a += ' tightens'), (o += ' tightens')),
      i.mods.includes('opens') && ((a += ' opens'), (o += ' opens')),
      i.grade <= 3 && e && e.chance(0.25) && ((a += " don't cut"), (o += ", don't cut")),
      n.push({ i: i.i, end: i.end, kind: 'corner', dir: i.dir, grade: i.mods.includes('hairpin') ? 0 : i.grade, text: a, say: o, caution: i.grade <= 1 || i.mods.includes('hairpin') }));
  }
  for (let i of s.crests) {
    if (i.i < s.startIdx || i.i > s.finishIdx) continue;
    let r = i.big && i.H > 2.2,
      a = i.big ? (r ? 'Big Jump!' : 'Jump') : 'Over crest';
    n.push({ i: i.i - 10, end: i.i + 6, kind: i.big ? 'jump' : 'crest', dir: 0, grade: -1, text: a, say: i.big ? (r ? 'Big jump! Flat out' : 'Jump') : 'Over crest', caution: r });
  }
  (n.push({ i: s.splits[0], end: s.splits[0], kind: 'split', dir: 0, grade: -1, text: 'Split 1', say: '', silent: !0 }),
    n.push({ i: s.splits[1], end: s.splits[1], kind: 'split', dir: 0, grade: -1, text: 'Split 2', say: '', silent: !0 }),
    n.push({ i: s.finishIdx, end: s.finishIdx, kind: 'finish', dir: 0, grade: -1, text: 'Flying Finish', say: 'Flat over the finish!' }),
    n.sort((i, r) => i.i - r.i));
  for (let i = 0; i < n.length - 1; i++) {
    let r = (n[i + 1].i - n[i].end) * ue;
    ((n[i].gap = r), r < 22 ? (n[i].link = 'into') : r < 55 ? (n[i].link = 'and') : (n[i].link = String(Math.min(400, Math.round(r / 50) * 50))));
  }
  for (let i = 1; i < n.length; i++) {
    let r = n[i];
    r.kind === 'corner' && r.grade >= 0 && r.grade <= 2 && n[i - 1].gap > 140 && (r.caution = !0);
  }
  return n.filter((i) => !i.silent || i.kind === 'split');
}
var ho = class {
  constructor(t, e = {}) {
    ((this.notes = t.filter((n) => n.kind !== 'split')),
      (this.next = 0),
      (this.voice = e),
      (this.enabled = e.enabled !== !1),
      (this.lead = e.lead || 2.6),
      (this.synth = typeof window < 'u' ? window.speechSynthesis : null),
      this._pickVoice(),
      (this.visible = []));
  }
  _pickVoice() {
    if (!this.synth) return;
    let t = () => {
      let e = this.synth.getVoices(),
        n = this.voice.lang || 'en-GB';
      this.v = e.find((i) => i.lang === n) || e.find((i) => i.lang && i.lang.startsWith('en')) || e[0] || null;
    };
    (t(), !this.v && this.synth.onvoiceschanged !== void 0 && (this.synth.onvoiceschanged = t));
  }
  reset(t = 0) {
    for (this.next = 0; this.next < this.notes.length && this.notes[this.next].i < t;) this.next++;
    this.synth && this.synth.cancel();
  }
  speak(t) {
    if (!(!this.enabled || !this.synth || !t))
      try {
        let e = new SpeechSynthesisUtterance(t);
        (this.v && (e.voice = this.v), (e.rate = this.voice.rate || 1.18), (e.pitch = this.voice.pitch || 1), (e.volume = this.voice.volume ?? 1), this.synth.speak(e));
      } catch {}
  }
  update(t, e) {
    let n = kt(e * this.lead, 55, 170) / ue,
      i = [];
    for (; this.next < this.notes.length && this.notes[this.next].i - t < n;) {
      let a = this.notes[this.next];
      if ((i.push(a), this.next++, !(a.link === 'into' || a.link === 'and') || i.length >= 3)) break;
    }
    if (i.length) {
      let a = i
        .map((o, l) => {
          let c = (o.caution && o.kind === 'corner' ? 'Caution! ' : '') + o.say;
          return (l < i.length - 1 ? (c += ` ${o.link}`) : o.link && /^\d+$/.test(o.link) && Number(o.link) >= 100 && (c += `, ${o.link}`), c);
        })
        .join(' ');
      this.speak(a);
    }
    let r = [];
    for (let a = Math.max(0, this.next - 5); a < Math.min(this.notes.length, this.next + 2) && r.length < 3; a++) {
      let o = this.notes[a];
      o.end >= t - 2 && r.push(o);
    }
    return ((this.visible = r), i);
  }
};
function vf(s, t, e) {
  let n = Object.assign({}, t.track, { seed: s.seed, length: s.length, heightFn: e.heightFn, waterLevel: e.waterLevel });
  return (
    s.surface === 'fairway' && (n.width = Math.max(n.width, 7)),
    s.expert &&
      ((n.hairpinChance = Math.min(0.25, n.hairpinChance * 1.8 + 0.02)),
      (n.minR *= 0.9),
      (n.chainChance = Math.min(0.6, (n.chainChance || 0.3) + 0.15)),
      (n.straightMax *= 0.8),
      (n.width = Math.max(5.5, n.width - 0.5)),
      (n.crestRate = (n.crestRate || 0.08) * 1.3)),
    n
  );
}
var Sh = new Map();
function Ir(s) {
  if (Sh.has(s.id)) return Sh.get(s.id);
  let t = landOf(s),
    e = new wr(s.seed ^ 1540483477),
    n = kitTrack(s, t, yh(t, e));
  return (Sh.set(s.id, n), n);
}
var fo = class {
  constructor(t, e = {}) {
    ((this.def = t), (this.world = landOf(t)), (this.weather = kitSky(t.weather, t.tod)), (this.weatherB = t.weather2 ? kitSky(t.weather2, t.tod) : null), (this.grip = this.weather.grip), (this.blend = 0));
    let n = Math.max(this.weather.wind || 0, this.weatherB?.wind || 0),
      i = (t.seed % 628) / 100;
    ((this.wind = { x: Math.sin(i), z: Math.cos(i), a: this.weather.wind || 0, b: this.weatherB?.wind || 0, max: n, gust: 0 }),
      (this.surface = Ve[t.surface]),
      (this.offroad = Ve[this.world.offroad]),
      (this.quality = e.quality ?? 1),
      (this.renderer = e.renderer || null));
    let r = this.world;
    ((this.noise = new wr(t.seed ^ 1540483477)),
      (this.biome = yh(r, this.noise)),
      (this.track = kitTrack(t, r, this.biome)),
      (this.terrain = new io(this.track, this.biome, this.noise)),
      (this.corners = uo(this.track)),
      (this.group = new se()),
      (this.props = new co()),
      (this._q = {}),
      (this._t = {}),
      this._build());
  }
  _build() {
    let t = this.world,
      e = this.weather,
      n = this.track,
      i = this.group,
      r = new Ge(this.def.seed ^ 2654435769);
    ((this.sky = _h(e, this.def.weather)), i.add(this.sky), (this.fog = new Ps(e.fog, e.near, e.far)), (this.hemi = new Ns(e.hemiSky, e.hemiGnd, e.hemiI)), i.add(this.hemi), (this.sun = new Ji(e.sun, e.sunI)));
    let a = r.range(0, Math.PI * 2),
      o = Ed.degToRad(e.elev);
    ((this.sunDir = new P(Math.cos(o) * Math.sin(a), Math.sin(o), Math.cos(o) * Math.cos(a))), this.sky.material.uniforms.sunDir.value.copy(this.sunDir), this._envMap(e), (this.sun.castShadow = !0));
    let l = this.quality >= 2 ? 4096 : this.quality >= 1 ? 2048 : 1024;
    this.sun.shadow.mapSize.set(l, l);
    let c = this.sun.shadow.camera;
    if (
      ((c.left = -45),
      (c.right = 45),
      (c.top = 45),
      (c.bottom = -45),
      (c.near = 1),
      (c.far = 260),
      (this.sun.shadow.bias = -6e-4),
      (this.sun.shadow.normalBias = 0.04),
      i.add(this.sun),
      i.add(this.sun.target),
      (this.detail = $d(this.def.seed & 255)),
      i.add(this.terrain.buildMeshes(this.detail)),
      kRich(this.quality) && RICH.ground(this.terrain.material, { q: kRich(this.quality), soil: t.palette.shoulder.getHex(), rock: t.palette.rock.getHex(), soilAmt: (t.id === 'sweden' || t.id === 'fx-frost') ? 0 : 0.5, cliff: 0.3 }),
      (this.roadMesh = Jd(n, this.def.surface, this.def.seed & 1023, e.precip === 'rain' || !!e.wet || this.weatherB?.precip === 'rain')),
      i.add(this.roadMesh),
      kRich(this.quality) && RICH.road(this.roadMesh.material, this.def.surface === 'tarmac' ? 'tarmac' : this.def.surface === 'snow' ? 'snow' : this.def.surface === 'sand' ? 'sand' : 'gravel', { q: kRich(this.quality) }),
      (this._roadRough = this.roadMesh.material.roughness),
      this.biome.waterLevel !== null && this.biome.waterLevel !== void 0)
    ) {
      let p = n.bounds,
        g = (p.minX + p.maxX) / 2,
        v = (p.minZ + p.maxZ) / 2,
        y = Math.max(p.maxX - p.minX, p.maxZ - p.minZ) + 700,
        _ = Yd(this.def.seed & 63);
      (_.repeat.set(y / 18, y / 18),
        (this.waterMat = this.biome.ice
          ? new Te({ color: 14084340, roughness: 0.12, metalness: 0.05, normalMap: _, normalScale: new gt(0.08, 0.08), envMapIntensity: 1 })
          : new Te({ color: t.id === 'florida' ? 2781050 : 2968154, roughness: 0.06, metalness: 0.15, transparent: !0, opacity: 0.86, normalMap: _, normalScale: new gt(0.35, 0.35), envMapIntensity: 1.3 })));
      let T = new ut(new He(y, y), this.waterMat);
      (this.biome.ice && (T.receiveShadow = !0), (T.rotation.x = -Math.PI / 2), T.position.set(g, this.biome.waterLevel, v), i.add(T), (this.water = T));
    }
    (i.add(this._farHills(r)),
      this._landmark(r),
      i.add(Rr(n, n.startIdx, 'START', { bg: '#1c8a3a' })),
      i.add(Rr(n, Math.max(2, n.startIdx - 12), t.rally.toUpperCase(), { bg: t.accent || '#c8102e' })),
      i.add(gh(n, n.startIdx, !1)),
      n.splits.forEach((p, g) => i.add(Rr(n, p, `SPLIT ${g + 1}`, { bg: '#2a5db0' }))),
      i.add(Rr(n, n.finishIdx, 'FLYING FINISH', { bg: '#c8102e' })),
      i.add(gh(n, n.finishIdx, !0)),
      i.add(xh(n, Math.min(n.n - 3, n.finishIdx + 30), 1, 'STOP', { bg: '#c8102e', fg: '#fff' })));
    for (let p = 1; p * 1e3 < n.length - 200; p++) i.add(xh(n, n.startIdx + p * 500, -1, `${p} KM`, { bg: '#ffd21a', fg: '#111' }));
    for (let p of this.corners)
      if (p.grade <= 2 && p.i > n.startIdx && p.i < n.finishIdx) {
        let g = -Math.sign(p.dir);
        (i.add(Kd(n, p.apex, g, p.dir)), this.props.addCollider(...this._latPos(p.apex, g * (n.halfW + 2.2)), 0.25, 'hard'));
      }
    let h = this.quality >= 1 ? 1 : 0.55;
    this.props.kctx = { q: kRich(this.quality), terrain: this.terrain, world: t };
    uf(this.props, t, n, this.terrain, this.biome, r, h);
    let u = new Set(t.props.filter((p) => p.special).map((p) => p.t));
    (u.has('wall') && this._walls(r),
      u.has('snowbank') && this._snowbanks(r),
      u.has('guardrail') && this._guardrails(r),
      u.has('torii') && this._torii(r),
      t.realism && this._realism(t.realism, r),
      (this.extras = mf(this, r)));
    let d = this.corners.filter((p) => p.grade <= 3 && p.i > n.startIdx + 20 && p.i < n.finishIdx - 20),
      f = [];
    for (let p of d) r.chance(0.35) && f.length < 5 && f.push(p);
    (df(this.props, n, this.terrain, r, f, jd, i), i.add(this.props.group));
    let m = 0; // ground plants now come from the rally kit
    ((this.grass = ff(n, this.terrain, t, this.biome, r, Math.round(m * Math.min(1.6, (n.n * ue) / 2400)))),
      this.grass && i.add(this.grass),
      e.precip && ((this.precip = new Cr(e.precip, e.rate, e.wind || 0)), i.add(this.precip.points)));
    this.kitDress();
    let x = this.weatherB;
    if ((x && x.precip && ((this.precipB = new Cr(x.precip, x.rate, x.wind || 0)), this.precipB.setIntensity(0), i.add(this.precipB.points)), x)) {
      ((this._wA = this._wSnap(e)), (this._wB = this._wSnap(x)));
      let p = this.track;
      this.changeIdx = p.startIdx + Math.round((p.finishIdx - p.startIdx) * (this.def.changeAt || 0.5));
    }
  }
  _landmark(t) {
    let e = this.world,
      n = this.track,
      i = n.bounds,
      r = this.group,
      a = (i.minX + i.maxX) / 2,
      o = (i.minZ + i.maxZ) / 2,
      l = Math.max(i.maxX - i.minX, i.maxZ - i.minZ) / 2 + 750,
      c = new ct(this.weather.fog),
      h = (g, v = 0.45) => new he({ color: new ct(g).lerp(c, v), fog: !1 }),
      u = t.range(0, Math.PI * 2),
      d = a + Math.sin(u) * l,
      f = o + Math.cos(u) * l,
      x = {
        fuji: { H: 420, Rb: 620, topR: 40, col: 4872814, cap: 0.3 },
        kilimanjaro: { H: 330, Rb: 900, topR: 160, col: 6971472, cap: 0.3 },
        volcano: { H: 380, Rb: 720, topR: 70, col: 3420210, cap: 0.12, smoke: !0 },
        uluru: { H: 120, Rb: 560, topR: 430, col: 11554858, cap: 0 },
        peak: { H: 560, Rb: 640, topR: 8, col: 5660780, cap: 0.42 },
        matterhorn: { H: 700, Rb: 420, topR: 4, col: 5790820, cap: 0.4, seg: 5 },
        sugarloaf: { H: 400, Rb: 280, topR: 110, col: 6974048, cap: 0 },
      }[e.landmark];
    if (x || e.landmark === 'pyramids') {
      let g = new se();
      if (x) {
        let v = x.seg || 40,
          y = new ut(new ye(x.topR, x.Rb, x.H, v, 1, !0), h(x.col));
        if (((y.position.y = x.H / 2 - 60), g.add(y), x.cap > 0)) {
          let T = x.H * x.cap,
            M = x.topR + (x.Rb - x.topR) * x.cap,
            A = new ut(new ye(x.topR, M, T, v, 1, !0), h(15922682, 0.3));
          ((A.position.y = x.H - 60 - T / 2 + 1), g.add(A));
        }
        let _ = new ut(new ri(Math.max(x.topR, 1), v), h(x.cap > 0.2 ? 15922682 : x.col, 0.35));
        if (((_.rotation.x = -Math.PI / 2), (_.position.y = x.H - 59), g.add(_), x.smoke))
          for (let T = 0; T < 6; T++) {
            let M = new ut(new ln(60 + T * 22, 12, 8), new he({ color: new ct(9078402).lerp(c, 0.4), fog: !1, transparent: !0, opacity: 0.55 - T * 0.07 }));
            (M.position.set(T * 30, x.H - 20 + T * 70, T * 12), g.add(M));
          }
      } else
        for (let [v, y, _] of [
          [0, 0, 300],
          [420, 160, 250],
          [760, 260, 150],
        ]) {
          let T = new ut(new on(_ * 1.05, _, 4), h(13150320, 0.35));
          (T.position.set(v, _ / 2 - 20, y), (T.rotation.y = Math.PI / 4), g.add(T));
        }
      (g.position.set(d, 0, f), (g.renderOrder = -4), r.add(g));
      return;
    }
    let p = {};
    for (let g = 0; g < 40; g++) {
      let v = t.int(n.startIdx + 80, n.finishIdx - 80),
        y = t.sign(),
        _ = y * t.range(70, 150),
        T = n.px[v] + Math.cos(n.hd[v]) * _,
        M = n.pz[v] - Math.sin(n.hd[v]) * _;
      if (!this.terrain.inBounds(T, M) || (this.terrain.sample(T, M, p), p.dist < 40) || (this.biome.waterLevel !== null && p.h < this.biome.waterLevel + 1)) continue;
      let A = !0;
      for (let I = 0; I < 12 && A; I++) {
        let L = (I / 12) * Math.PI * 2;
        for (let D of [15, 32])
          if ((this.terrain.sample(T + Math.cos(L) * D, M + Math.sin(L) * D, p), p.dist < 14)) {
            A = !1;
            break;
          }
      }
      if (!A) continue;
      this.terrain.sample(T, M, p);
      let R = new se();
      (R.position.set(T, p.h - 0.3, M), (R.rotation.y = t.range(0, 6.28)));
      let b = [];
      if (e.landmark === 'castle') {
        for (let [D, W] of [
          [-9, -9],
          [9, -9],
          [-9, 9],
          [9, 9],
        ])
          (b.push(Nt(new ye(2.6, 3, 14, 10), 9078654, D, 7, W)), b.push(Nt(new ye(3, 3, 1.2, 10), 7302244, D, 14.4, W)));
        for (let [D, W, tt] of [
          [0, -9, 0],
          [0, 9, 0],
          [-9, 0, Math.PI / 2],
          [9, 0, Math.PI / 2],
        ])
          b.push(Nt(new Gt(16, 9, 1.6), 9078654, D, 4.5, W, 0, tt, 0));
        for (let D = -6; D <= 6; D += 2) b.push(Nt(new Gt(1, 1.2, 1.7), 7302244, D, 9.6, -9));
        (b.push(Nt(new Gt(7, 20, 7), 9078654, 0, 10, 0)), b.push(Nt(new Gt(3, 5, 0.3), 2762272, 0, 2.5, -9.9)));
      } else if (e.landmark === 'watertower') {
        for (let [I, L] of [
          [-3, -3],
          [3, -3],
          [-3, 3],
          [3, 3],
        ])
          b.push(Nt(new ye(0.3, 0.4, 22, 6), 14211280, I, 11, L));
        (b.push(Nt(new ln(6, 16, 12), 8308963, 0, 25, 0, 0, 0, 0, 1, 0.75, 1)), b.push(Nt(new ye(6.05, 6.05, 1.4, 16), 16747100, 0, 25, 0)), b.push(Nt(new on(1.2, 2, 8), 14211280, 0, 30, 0)));
      } else if (e.landmark === 'pyramid') {
        for (let L = 0; L < 6; L++) b.push(Nt(new Gt(34 - L * 5, 3.2, 34 - L * 5), L % 2 ? 10127984 : 9075298, 0, 1.6 + L * 3.2, 0));
        (b.push(Nt(new Gt(6, 5, 6), 8022610, 0, 21.6, 0)), b.push(Nt(new Gt(4, 19, 2), 9075298, 0, 9.5, -16, 0.5, 0, 0)));
      } else if (e.landmark === 'tower') {
        (b.push(Nt(new Gt(6, 36, 6), 14207144, 0, 18, 0)), b.push(Nt(new Gt(6.6, 6, 6.6), 13153424, 0, 33, 0)));
        for (let [L, D] of [
          [0, 3.31],
          [0, -3.31],
          [3.31, 0],
          [-3.31, 0],
        ])
          b.push(Nt(new Gt(D ? 2 : 0.1, 3.4, D ? 0.1 : 2), 2761760, L, 33, D));
        b.push(Nt(new on(4.8, 5, 4), 10506282, 0, 38.5, 0, 0, Math.PI / 4, 0));
        for (let [L, D] of [
          [-16, 6],
          [14, -8],
          [10, 14],
        ])
          (b.push(Nt(new Gt(10, 7, 8), 14733488, L, 3.5, D)), b.push(Nt(new on(7.2, 2.4, 4), 11032634, L, 8.2, D, 0, Math.PI / 4, 0, 1, 1, 0.8)));
      } else if (e.landmark === 'skijump') {
        (b.push(Nt(new Gt(4, 1, 60), 14213096, 0, 18, 0, -0.55, 0, 0)), b.push(Nt(new Gt(5, 36, 5), 9054752, 0, 18, 26)), b.push(Nt(new Gt(6, 4, 6), 2763306, 0, 38, 26)));
        for (let L = 0; L < 6; L++) b.push(Nt(new Gt(0.6, 6 + L * 5, 0.6), 5592405, 2.4, 3 + L * 2.5, -22 + L * 9));
      }
      let w = new ut(Ut(b), this.props.mat);
      ((w.castShadow = !0), R.add(w), r.add(R));
      return;
    }
  }
  _envMap(t) {
    let e = this.renderer;
    if (!e) return;
    let n = new si(),
      i = _h(t, this.def.weather, 50);
    (i.material.uniforms.sunDir.value.copy(this.sunDir), n.add(i));
    let r = new ut(new ri(60, 16), new he({ color: this.world.palette.grass.clone().multiplyScalar(0.55) }));
    ((r.rotation.x = -Math.PI / 2), (r.position.y = -2), n.add(r));
    let a = new Is(e);
    ((this.env = a.fromScene(n, 0.03, 0.1, 200).texture), a.dispose(), i.geometry.dispose(), i.material.dispose(), r.geometry.dispose());
  }
  _realism(t, e) {
    let n = this.track,
      i = n.halfW,
      r = this.group,
      a = this.terrain,
      o = {},
      l = Math.max(2, n.startIdx - 20),
      c = Math.min(n.n - 3, n.finishIdx + 25),
      h = (d, f, m) => (a.inBounds(d, f) ? (a.sample(d, f, o), o.dist >= m) : !1),
      u = this.biome.waterLevel;
    if (t.posts) {
      let d = [],
        f = t.posts === 'snow';
      for (let m = l; m < c; m += 20)
        for (let x of [-1, 1]) {
          let [p, g] = this._latPos(m, x * (i + 1.45));
          if (!h(p, g, i + 1.2)) continue;
          let v = Math.min(a.heightAt(p, g), n.py[m] + 0.1) - 0.05,
            y = this.track.hd[m];
          f
            ? (d.push(Nt(new ye(0.035, 0.035, 2.3, 5), 9062944, p, v + 1.15, g)), d.push(Nt(new ye(0.04, 0.04, 0.45, 5), 16734746, p, v + 2.1, g)))
            : (d.push(Nt(new Gt(0.12, 1, 0.12), 15921902, p, v + 0.5, g, 0, y, 0)),
              d.push(Nt(new Gt(0.125, 0.18, 0.125), 1118481, p, v + 0.82, g, 0, y, 0)),
              d.push(Nt(new Gt(0.13, 0.08, 0.13), x > 0 ? 16726554 : 16777215, p, v + 0.66, g, 0, y, 0)));
        }
      if (d.length) {
        let m = new ut(Ut(d), this.props.mat);
        ((m.castShadow = !0), r.add(m));
      }
      if (this.weather.night && d.length) {
        let m = [];
        for (let x = l; x < c; x += 20)
          for (let p of [-1, 1]) {
            let [g, v] = this._latPos(x, p * (i + 1.38));
            h(g, v, i + 1.1) && m.push(Nt(new Gt(0.06, 0.12, 0.06), p > 0 ? 16726554 : 16777215, g, Math.min(a.heightAt(g, v), n.py[x] + 0.1) + (f ? 1.9 : 0.66), v));
          }
        m.length && r.add(new ut(Ut(m), new he({ vertexColors: !0 })));
      }
    }
    if (t.poles) {
      let d = [],
        f = [],
        m = e.sign(),
        x = null,
        p = i + e.range(6.5, 9);
      for (let g = l; g < c; g += 23) {
        e.chance(0.04) && ((m = -m), (x = null));
        let [v, y] = this._latPos(g, m * p);
        if (!h(v, y, i + 5) || (u != null && o.h < u + 0.4)) {
          x = null;
          continue;
        }
        let _ = o.h,
          T = 7.2,
          M = _ + T;
        if (x) {
          let w = (x[0] + v) / 2,
            I = (x[2] + y) / 2;
          (!h(w, I, i + 3.5) || Math.hypot(x[0] - v, x[2] - y) > 70) && (x = null);
        }
        (d.push(Nt(new ye(0.11, 0.15, T, 7), 5916210, v, _ + T / 2, y)), d.push(Nt(new Gt(1.5, 0.1, 0.1), 4864554, v, M - 0.4, y, 0, n.hd[g] + Math.PI / 2, 0)));
        let A = Math.cos(n.hd[g] + Math.PI / 2) * 0.65,
          R = -Math.sin(n.hd[g] + Math.PI / 2) * 0.65,
          b = [v, M - 0.3, y, A, R];
        if (x)
          for (let w of [-1, 0, 1]) {
            let I = x[0] + x[3] * w,
              L = x[2] + x[4] * w,
              D = v + A * w,
              W = y + R * w,
              tt = Math.hypot(D - I, W - L) * 0.03;
            for (let Y = 0; Y < 6; Y++) {
              let st = Y / 6,
                V = (Y + 1) / 6,
                at = [I + (D - I) * st, x[1] + (b[1] - x[1]) * st - tt * 4 * st * (1 - st), L + (W - L) * st],
                ft = [I + (D - I) * V, x[1] + (b[1] - x[1]) * V - tt * 4 * V * (1 - V), L + (W - L) * V];
              f.push(...at, ...ft);
            }
          }
        ((x = b), o.dist < 16 && this.props.addCollider(v, y, 0.25, 'hard'));
      }
      if (d.length) {
        let g = new ut(Ut(d), this.props.mat);
        ((g.castShadow = !0), r.add(g));
      }
      if (f.length) {
        let g = new jt();
        (g.setAttribute('position', new $t(f, 3)), r.add(new Ls(g, new $i({ color: 2236962, transparent: !0, opacity: 0.7 }))));
      }
    }
    if (t.fence) {
      let d = [],
        f = t.fence === 'picket' ? 16053486 : t.fence === 'zigzag' ? 9071178 : 6967352;
      for (let m of [-1, 1]) {
        let x = l + e.int(0, 60);
        for (; x < c - 10;) {
          if (!e.chance(0.35)) {
            x += e.int(30, 90);
            continue;
          }
          let p = e.int(25, 70),
            g = m * (i + e.range(5.5, 9)),
            v = null;
          for (let y = x; y < Math.min(c, x + p); y += 2) {
            let [_, T] = this._latPos(y, g);
            if (!h(_, T, i + 4.5) || (u != null && o.h < u + 0.3)) {
              v = null;
              continue;
            }
            let M = o.h;
            if (
              (t.fence === 'zigzag' &&
                (d.push(Nt(new Gt(0.08, 0.08, 2.6), f, _, M + 0.6, T, 0.35, n.hd[y] + (y % 4 ? 0.5 : -0.5), 0)), d.push(Nt(new Gt(0.08, 0.08, 2.6), f, _, M + 0.95, T, 0.35, n.hd[y] + (y % 4 ? 0.5 : -0.5), 0))),
              (t.fence !== 'zigzag' || y % 4 === 0) && d.push(Nt(new Gt(0.1, t.fence === 'picket' ? 0.9 : 1.2, 0.1), f, _, M + (t.fence === 'picket' ? 0.45 : 0.6), T)),
              v && t.fence !== 'zigzag')
            ) {
              let A = _ - v[0],
                R = T - v[1],
                b = Math.hypot(A, R),
                w = Math.atan2(A, R);
              for (let I of t.fence === 'picket' ? [0.35, 0.7] : [0.55, 0.95])
                d.push(Nt(new Gt(t.fence === 'wire' ? 0.02 : 0.06, t.fence === 'wire' ? 0.02 : 0.08, b), t.fence === 'wire' ? 8947848 : f, (_ + v[0]) / 2, (M + v[2]) / 2 + I, (T + v[1]) / 2, 0, w, 0));
            }
            ((v = [_, T, M]), o.dist < 12 && this.props.addCollider(_, T, 0.3, 'soft'));
          }
          x += p + e.int(20, 80);
        }
      }
      if (d.length) {
        let m = new ut(Ut(d), this.props.mat);
        ((m.castShadow = !0), r.add(m));
      }
    }
    if (t.outcrops) {
      let d = [],
        f = this.world.palette.rock,
        m = Math.round(((n.n * ue) / 1e3) * 14 * t.outcrops);
      for (let x = 0, p = 0; x < m * 6 && p < m; x++) {
        let g = e.int(l, c),
          v = e.sign(),
          y = v * (i + e.range(12, 90)),
          [_, T] = this._latPos(g, y);
        if (!h(_, T, i + 10)) continue;
        let M = Math.hypot(o.gx, o.gz);
        if ((!t.kopje && M < 0.45) || (t.kopje && !e.chance(0.3))) continue;
        let A = e.int(2, 5),
          R = o.h;
        for (let b = 0; b < A; b++) {
          let w = t.kopje ? e.range(1.2, 3.2) : e.range(0.9, 2.6),
            I = e.range(-3, 3),
            L = e.range(-3, 3),
            D = e.range(0.8, 1.1),
            W = t.kopje ? new ln(w, 8, 6) : new Ds(w, 0);
          if (kRich(this.quality)) { (this._crop = this._crop || []).push({ x: _ + I, y: this.terrain.heightAt(_ + I, T + L) - w * 0.2, z: T + L, ry: e.range(0, 6), s: w * 1.15 }); continue; }
          d.push(Nt(W, new ct(f.r * D, f.g * D, f.b * D).getHex(), _ + I, R + w * 0.35 + (t.kopje ? b * 0.6 : 0), T + L, e.range(0, 3), e.range(0, 3), 0, 1, t.kopje ? 0.8 : e.range(0.6, 1.1), 1));
        }
        (p++, o.dist < 30 && this.props.addCollider(_, T, 2.4, 'hard'));
      }
      if (this._crop) { this.props.addInstanced('rock', {}, this._crop); this._crop = null; }
      if (d.length) {
        let x = new ut(Ut(d), this.props.mat);
        ((x.castShadow = !0), (x.receiveShadow = !0), r.add(x));
      }
    }
  }
  _wSnap(t) {
    return {
      fog: new ct(t.fog),
      near: t.near,
      far: t.far,
      top: new ct(t.top),
      hor: new ct(t.hor),
      hs: new ct(t.hemiSky),
      hg: new ct(t.hemiGnd),
      hi: t.hemiI,
      sun: new ct(t.sun),
      si: t.sunI,
      grip: t.grip,
      cover: rf(t),
      dark: t.precip === 'rain' ? 0.45 : 0,
    };
  }
  setBlend(t) {
    if (!this.weatherB || Math.abs(t - this.blend) < 0.002) return;
    this.blend = t;
    let e = this._wA,
      n = this._wB,
      i = this.sky.material.uniforms;
    (this.fog.color.copy(e.fog).lerp(n.fog, t),
      (this.fog.near = Se(e.near, n.near, t)),
      (this.fog.far = Se(e.far, n.far, t)),
      i.top.value.copy(e.top).lerp(n.top, t),
      i.hor.value.copy(e.hor).lerp(n.hor, t),
      (i.cover.value = Se(e.cover, n.cover, t)),
      (i.dark.value = Se(e.dark, n.dark, t)),
      this.hemi.color.copy(e.hs).lerp(n.hs, t),
      this.hemi.groundColor.copy(e.hg).lerp(n.hg, t),
      (this.hemi.intensity = Se(e.hi, n.hi, t)),
      this.sun.color.copy(e.sun).lerp(n.sun, t),
      (this.sun.intensity = Se(e.si, n.si, t)),
      (this.grip = Se(e.grip, n.grip, t)),
      this.precip && this.precip.setIntensity(1 - t),
      this.precipB && this.precipB.setIntensity(t));
    let r = this.weather.precip === 'rain' || this.weather.wet,
      a = this.weatherB.precip === 'rain' || this.weatherB.wet;
    r !== a && this.roadMesh.material.roughness !== void 0 && (this.roadMesh.material.roughness = Se(r ? 0.28 : this._roadRough, a ? 0.28 : this._roadRough, t));
  }
  _latPos(t, e) {
    let n = this.track.hd[t];
    return [this.track.px[t] + Math.cos(n) * e, this.track.pz[t] - Math.sin(n) * e];
  }
  _farHills(t) {
    let e = this.track.bounds,
      n = (e.minX + e.maxX) / 2,
      i = (e.minZ + e.maxZ) / 2,
      r = Math.max(e.maxX - e.minX, e.maxZ - e.minZ) / 2 + 900,
      a = 96,
      o = [],
      l = [],
      c = new ct(this.weather.fog),
      h = this.world.palette.far.clone().lerp(c, 0.55),
      u = Math.max(40, this.world.terrain.amp * 3),
      d = null,
      f = [];
    for (let p = 0; p <= a; p++) f.push(u * (0.35 + 0.65 * (this.noise.noise(p * 0.18, 9.1) * 0.5 + 0.5)) + u * 0.4 * this.noise.noise(p * 0.6, 3.3));
    for (let p = 0; p < a; p++) {
      let g = (p / a) * Math.PI * 2,
        v = ((p + 1) / a) * Math.PI * 2,
        y = [n + Math.sin(g) * r, i + Math.cos(g) * r],
        _ = [n + Math.sin(v) * r, i + Math.cos(v) * r],
        T = -40,
        M = f[p],
        A = f[p + 1];
      (o.push(y[0], T, y[1], _[0], T, _[1], y[0], M, y[1]), o.push(_[0], T, _[1], _[0], A, _[1], y[0], M, y[1]));
      for (let R = 0; R < 6; R++) {
        let b = h.clone().multiplyScalar(R === 2 || R === 4 || R === 5 ? 1.05 : 0.8);
        l.push(b.r, b.g, b.b);
      }
    }
    let m = new jt();
    (m.setAttribute('position', new $t(o, 3)), m.setAttribute('color', new $t(l, 3)));
    let x = new ut(m, new he({ vertexColors: !0, fog: !1, side: De }));
    return ((x.renderOrder = -5), x);
  }
  _alongSide(t, e, n, i, r) {
    let a = this.track;
    for (let o = t; o < e; o += i) {
      let l = a.hd[o];
      r(a.px[o] + Math.cos(l) * n, a.py[o], a.pz[o] - Math.sin(l) * n, l, o);
    }
  }
  _walls(t) {
    let e = this.track,
      n = [],
      i = e.halfW;
    for (let r of [-1, 1]) {
      let a = 40;
      for (; a < e.n - 40;)
        if (t.chance(0.3)) {
          let o = t.int(20, 60),
            l = r * (i + t.range(3.2, 4.5));
          (this._alongSide(a, Math.min(e.n - 2, a + o), l, 2, (c, h, u, d) => {
            let f = this.terrain.heightAt(c, u),
              m = 0.85 + t.range(-0.1, 0.12);
            (n.push(Nt(new Gt(0.7, m, 4.3).rotateX(this._wp = -Math.atan((this.terrain.heightAt(c + Math.sin(d) * 2, u + Math.cos(d) * 2) - this.terrain.heightAt(c - Math.sin(d) * 2, u - Math.cos(d) * 2)) / 4)), t.chance(0.5) ? 9078652 : 7763050, c, f + m / 2 - 0.05, u, 0, d, 0)),
              n.push(Nt(new Gt(0.8, 0.14, 4.3).rotateX(this._wp), 6973535, c, f + m + 0.02, u, 0, d, 0)),
              this.props.addCollider(c, u, 0.55, 'hard'));
          }),
            (a += o + t.int(10, 40)));
        } else a += t.int(20, 60);
    }
    if (n.length) {
      let r = new ut(Ut(n), this.props.mat);
      ((r.castShadow = !0), this.group.add(r));
    }
  }
  _snowbanks(t) {
    let e = this.track,
      n = e.halfW,
      i = [
        [n + 0.8, -0.05],
        [n + 1.5, 0.75],
        [n + 2.5, 1.05],
        [n + 3.7, 0.25],
      ];
    for (let r of [-1, 1]) {
      let a = [],
        o = [],
        l = [],
        c = 0,
        h = !1,
        u = -1;
      for (let m = 0; m < e.n; m += 2) {
        m > u && t.chance(0.015) && (u = m + t.int(10, 30));
        let x = m <= u,
          p = e.hd[m],
          g = Math.cos(p),
          v = -Math.sin(p),
          y = 1 + this.noise.noise(m * 0.05, r * 7) * 0.35;
        if (x) {
          h = !1;
          continue;
        }
        for (let [_, T] of i) {
          let M = _ * r;
          a.push(e.px[m] + g * M, e.py[m] + T * y, e.pz[m] + v * M);
          let A = 0.92 + T * 0.06;
          o.push(A, A + 0.02, A + 0.05);
        }
        if (h) {
          let _ = c - 4;
          for (let T = 0; T < 3; T++) {
            let M = _ + T,
              A = _ + T + 1,
              R = c + T,
              b = c + T + 1;
            r > 0 ? l.push(M, R, A, A, R, b) : l.push(M, A, R, A, b, R);
          }
        }
        if (((c += 4), (h = !0), m % 4 === 0)) {
          let [_, T] = this._latPos(m, r * (n + 1.7));
          this.props.addCollider(_, T, 0.7, 'soft');
        }
      }
      let d = new jt();
      (d.setAttribute('position', new $t(a, 3)), d.setAttribute('color', new $t(o, 3)), d.setIndex(l), d.computeVertexNormals());
      let f = new ut(d, new Ye({ vertexColors: !0, side: De }));
      ((f.receiveShadow = !0), this.group.add(f));
    }
  }
  _guardrails(t) {
    let e = this.track,
      n = e.halfW,
      i = [];
    for (let r of this.corners) {
      if (r.grade > 4) continue;
      let a = -Math.sign(r.dir),
        o = Math.max(1, r.start - 6),
        l = Math.min(e.n - 2, r.end + 6),
        c = a * (n + 1.3);
      this._alongSide(o, l, c, 2, (h, u, d, f, m) => {
        (i.push(Nt(new Gt(0.1, 0.32, 4.45).rotateX(-Math.atan((e.py[Math.min(e.n - 1, m + 1)] - e.py[Math.max(0, m - 1)]) / 4)), 11186872, h, u + 0.62, d, 0, f, 0)),
          m % 4 === 0 && i.push(Nt(new Gt(0.12, 0.75, 0.12), 9080466, h + Math.cos(f) * a * 0.12, u + 0.37, d - Math.sin(f) * a * 0.12, 0, f, 0)),
          this.props.addCollider(h, d, 0.35, 'rail'));
      });
    }
    if (i.length) {
      let r = new ut(Ut(i), this.props.mat);
      ((r.castShadow = !0), this.group.add(r));
    }
  }
  _torii(t) {
    let e = this.track,
      n = e.halfW,
      i = [],
      r = 4;
    for (let o = 0; o < r; o++) {
      let l = Math.round(Se(e.startIdx + 60, e.finishIdx - 60, (o + t.range(0.1, 0.9)) / r)),
        c = e.hd[l],
        h = e.py[l];
      for (let m of [-1, 1]) {
        let [x, p] = this._latPos(l, m * (n + 1.6));
        (i.push(Nt(new ye(0.28, 0.32, 5.4, 8), 14168094, x, h + 2.7, p)), this.props.addCollider(x, p, 0.4, 'hard'));
      }
      let [u, d] = this._latPos(l, 0),
        f = (n + 1.6) * 2;
      (i.push(Nt(new Gt(f + 2.4, 0.45, 0.6), 1710618, u, h + 5.6, d, 0, c + Math.PI / 2, 0)),
        i.push(Nt(new Gt(f + 1.6, 0.4, 0.5), 14168094, u, h + 5.2, d, 0, c + Math.PI / 2, 0)),
        i.push(Nt(new Gt(f + 0.4, 0.3, 0.4), 14168094, u, h + 4.3, d, 0, c + Math.PI / 2, 0)));
    }
    let a = new ut(Ut(i), this.props.mat);
    ((a.castShadow = !0), this.group.add(a));
  }
  ground(t, e, n, i) {
    let r = this.track,
      a = r.project(t, e, n, this._q),
      o = this.terrain.sample(t, e, this._t),
      l = r.halfW,
      c = Math.abs(a.lat),
      h = dn(l + 0.2, l + 2.2, c);
    ((i.idx = a.idx), (i.s = a.s), (i.lat = a.lat), (i.trackHd = a.hd), (i.h = Se(a.y + 0.02, o.h, h)));
    let u = Math.sin(a.hd) * a.grade,
      d = Math.cos(a.hd) * a.grade;
    ((i.gx = Se(u, o.gx, h)), (i.gz = Se(d, o.gz, h)));
    let f = h < 0.5 ? this.surface : this.offroad;
    ((i.surface = f), (i.onRoad = h < 0.5), (i.mu = Se(this.surface.mu, this.offroad.mu, h) * this.grip), (i.rr = Se(this.surface.rr, this.offroad.rr, h)), (i.rough = dn(l + 3, l + 12, c)), (i.dist = c));
    let m = this.biome.waterLevel;
    if (
      ((i.water = m != null && i.h < m - 0.15),
      i.water && this.biome.ice
        ? ((i.water = !1), (i.h = m), (i.gx = i.gz = 0), (i.surface = Ve.ice), (i.onRoad = !1), (i.mu = Ve.ice.mu * this.grip), (i.rr = Ve.ice.rr), (i.rough = 0))
        : !i.onRoad && this.biome.bunker && this.biome.bunker(t, e, c, l) > 0.45 && ((i.surface = Ve.bunker), (i.mu = Ve.bunker.mu * this.grip), (i.rr = Ve.bunker.rr)),
      (i.patch = null),
      i.onRoad)
    ) {
      this.surface.loose > 0.5 && (i.mu *= 1 - 0.08 * dn(l * 0.35, l, c));
      let x = this.extras && this.extras.patchAt(a.idx, t, e);
      x && ((i.patch = x), x === 'puddle' ? ((i.mu *= 0.78), (i.rr += 0.04)) : x === 'ice' ? (i.mu *= 0.45) : x === 'mud' && ((i.mu *= 0.7), (i.rr += 0.08)));
    }
    return i;
  }
  collide(t, e) {
    if (t.air && t.y - t.gh > 1.1) return;
    let n = t.p,
      i = Math.sin(t.yaw),
      r = Math.cos(t.yaw),
      a = Math.max(0, n.length / 2 - n.width / 2),
      o = n.width / 2 + 0.05,
      l = this._cl || (this._cl = []),
      c = this._vel || (this._vel = {});
    for (let h of [a, -a]) {
      let u = t.x + i * h,
        d = t.z + r * h;
      this.props.query(u, d, l);
      for (let f of l) {
        let m = u - f.x,
          x = d - f.z,
          p = m * m + x * x,
          g = o + f.r;
        if (p >= g * g || p < 1e-6) continue;
        if (f.kind === 'soft' && n.crusher) {
          let w = Math.hypot(t.u, t.v);
          ((t.u *= 0.995), (t.softHit = Math.max(t.softHit, w * 0.15)));
          continue;
        }
        let v = Math.sqrt(p),
          y = m / v,
          _ = x / v,
          T = g - v;
        ((t.x += y * T), (t.z += _ * T), t.worldVel(c));
        let M = c.x * y + c.z * _;
        if (M >= 0) continue;
        let A = f.kind === 'soft' ? 0.02 : f.kind === 'rail' ? 0.2 : 0.16;
        ((c.x -= (1 + A) * M * y), (c.z -= (1 + A) * M * _));
        let R = f.kind === 'soft' ? 0.96 : f.kind === 'rail' ? 0.975 : 0.9 + Math.min(0.05, Math.max(0, (n.m - 400) / 4e3));
        ((c.x *= R), (c.z *= R), t.setWorldVel(c.x, c.z));
        let b = -M;
        if (f.kind === 'soft') t.softHit = Math.max(t.softHit, b);
        else {
          t.hitImpact = Math.max(t.hitImpact, f.kind === 'rail' ? b * 0.6 : b);
          let w = y * r - _ * i;
          t.r += w * Math.sign(h) * b * 0.25;
        }
      }
    }
  }
  update(t, e, n, i) {
    (this.precip && this.precip.update(t, e.position.x, e.position.y, e.position.z),
      this.precipB && this.precipB.update(t, e.position.x, e.position.y, e.position.z),
      this.weatherB && i !== void 0 && this.setBlend(dn(this.changeIdx - 60, this.changeIdx + 60, i)));
    let r = this.wind,
      a = Se(r.a, r.b, this.blend);
    ((this.windNow = a * (0.55 + 0.3 * Math.sin((this.time || 0) * 0.6) + 0.25 * Math.sin((this.time || 0) * 1.7 + 1.3))),
      this.sky.position.copy(e.position),
      (this.time = (this.time || 0) + t),
      (this.sky.material.uniforms.time.value = this.time),
      this.waterMat && this.waterMat.normalMap && this.waterMat.normalMap.offset.set(this.time * 0.012, this.time * 0.008),
      this.grass && this.grass.material.userData.shader && (this.grass.material.userData.shader.uniforms.time.value = this.time),
      this.sun.position.set(n.x + this.sunDir.x * 120, n.y + this.sunDir.y * 120, n.z + this.sunDir.z * 120),
      this.sun.target.position.set(n.x, n.y, n.z),
      this.extras?.update(t, this.time, n, this.audio));
  }
  dispose() {
    (this.env && this.env.dispose(),
      this.group.traverse((t) => {
        (t.geometry && t.geometry.dispose(),
          t.material &&
            (Array.isArray(t.material) ? t.material : [t.material]).forEach((n) => {
              (n.map && n.map.dispose(), n.dispose());
            }));
      }));
  }
};
var Vn = 9.81,
  po = class {
    constructor(t) {
      ((this.p = t), (this.g = {}), this.reset(0, 0, 0, 0, -1));
    }
    reset(t, e, n, i, r) {
      (Object.assign(this, {
        x: t,
        y: e,
        z: n,
        yaw: i,
        u: 0,
        v: 0,
        r: 0,
        vy: 0,
        delta: 0,
        ax: 0,
        ay: 0,
        air: !1,
        airTime: 0,
        idx: r ?? -1,
        wheelspin: 0,
        slide: 0,
        wear: this.wear || 0,
        gear: 1,
        shiftCut: 0,
        launch: 0,
        lastThr: 0,
        events: [],
        landImpact: 0,
        hitImpact: 0,
        softHit: 0,
        offroad: !1,
        inWater: !1,
        rpm: 0,
        spin: 0,
      }),
        (this.gh = e),
        (this.boost = this.boost ?? 1));
    }
    speed() {
      return Math.hypot(this.u, this.v);
    }
    step(t, e, n, i) {
      let r = this.p,
        a = n.ground(this.x, this.z, this.idx, this.g);
      ((this.idx = a.idx), (this.offroad = !a.onRoad));
      let o = Math.sin(this.yaw),
        l = Math.cos(this.yaw),
        c = Math.abs(this.u),
        h = kt(this.u / 0.4, -1, 1),
        u = r.steerLock / (1 + c * r.steerFalloff),
        d = i ? i.steer * 0.08 : 0,
        f = kt(e.steer, -1, 1) * -u + d,
        m = r.steerRate * (Math.abs(f) < Math.abs(this.delta) ? 1.6 : 1);
      this.delta += kt(f - this.delta, -m * t, m * t);
      let x = e.throttle,
        p = e.brake;
      this._ebF = 0;
      let g = 0,
        v = i ? 1 - i.engine * 0.45 : 1,
        y = r.vTop * v,
        _ = !1;
      if ((e.boost && this.boost > 0.01 && x > 0.1 && !this.air && ((_ = !0), (y *= r.boostTop), (this.boost = Math.max(0, this.boost - t / r.boostDur))), (this.boosting = _), p > 0.05 && this.u < 0.6 && x < 0.05))
        ((g = -p * r.F0 * 0.55 * kt(1 + this.u / r.vRev, 0, 1)), (p = 0));
      else {
        let wt = Math.max(0, this.u) / y,
          At = r.electric ? 0.55 : 0.3,
          oe = wt < At ? 1 : kt((1 - wt) / (1 - At), 0, 1) ** (r.electric ? 0.45 : 0.55);
        if (((g = x * r.F0 * v * oe * (_ ? r.boostF : 1)), r.gears > 1)) {
          let Pt = Math.min(r.gears, 1 + Math.floor((Math.max(0, this.u) / y) * r.gears));
          (Pt > this.gear && x > 0.3 && ((this.shiftCut = 0.11), this.events.push('shift')), (this.gear = Pt), this.shiftCut > 0 && ((this.shiftCut -= t), (g *= 0.35)));
        }
        (this.launch > 0 && ((this.launch -= t), (g *= 1.25)),
          x > 0.8 && wt > 0.985 && !_ && ((this._lim = (this._lim || 0) - t), this._lim <= 0 && ((this._lim = 0.18), this.events.push('limiter'))),
          x < 0.05 &&
            p < 0.05 &&
            this.u > 1.5 &&
            ((this._ebF = r.engBrake * r.m * kt(this.u / y, 0.2, 1) * Math.min(1, a.mu * 1.4)), r.electric && r.boostType === 'regen' && (this.boost = Math.min(1, this.boost + t * 0.04))),
          this.lastThr > 0.7 && x < 0.1 && this.rpm > 0.55 && r.backfire && this.events.push('backfire'),
          (this.lastThr = x),
          this.u < -0.5 && x > 0 && (p = Math.max(p, x)));
      }
      let T = r.a + r.b,
        M = (r.m * Vn * r.b) / T - (r.m * this.ax * r.h) / T,
        A = (r.m * Vn * r.a) / T + (r.m * this.ax * r.h) / T;
      ((M = Math.max(M, 0.15 * r.m * Vn)), (A = Math.max(A, 0.15 * r.m * Vn)));
      let R = i ? 1 - i.tyres * 0.35 : 1,
        b = a.mu * r.grip * R * (1 - this.wear * 0.12) * ((r.surfGrip && r.surfGrip[a.surface.name]) || 1);
      !this.air && c > 2 && (this.wear = Math.min(1, this.wear + (t * (12e-5 * c * (a.surface.loose ? 0.6 : 1.3) + this.slide * 0.004 + this.wheelspin * 0.003)) / r.durability));
      let w = b * M,
        I = b * A;
      if (r.tc !== !1 && g > 0) {
        let wt = r.frontDrive > 0 ? w / Math.max(r.frontDrive, 0.01) : 1 / 0,
          At = r.frontDrive < 1 ? I / Math.max(1 - r.frontDrive, 0.01) : 1 / 0;
        g = Math.min(g, Math.min(wt, At) * 0.92);
        let oe = Math.abs(Math.atan2(this.v - r.b * this.r, Math.max(c, 2.5)));
        !e.handbrake && oe > 0.22 && (g *= kt(1 - (oe - 0.22) * 2.2, 0.35, 1));
      }
      let L = g * r.frontDrive,
        D = g * (1 - r.frontDrive),
        W = p * r.brakeF;
      ((L -= W * r.bias * h), (D -= W * (1 - r.bias) * h));
      let tt = 1,
        Y = 1;
      (e.handbrake && ((D = -h * I * 0.8), (tt = r.handbrakeLat)),
        (this.wheelspin = 0),
        Math.abs(L) > w && (g * r.frontDrive && Math.sign(L) === Math.sign(g) ? (this.wheelspin = Math.max(this.wheelspin, (Math.abs(L) - w) / w)) : (Y = 0.55), (L = Math.sign(L) * w)),
        Math.abs(D) > I && (g * (1 - r.frontDrive) && Math.sign(D) === Math.sign(g) ? (this.wheelspin = Math.max(this.wheelspin, (Math.abs(D) - I) / I)) : (tt = Math.min(tt, 0.55)), (D = Math.sign(D) * I)));
      let st = kt(this.u / 1.2, -1, 1),
        V = Math.max(c, 2.5),
        at = Math.atan2(this.v + r.a * this.r, V) - this.delta * st,
        ft = Math.atan2(this.v - r.b * this.r, V) + (r.fourWS ? this.delta * 0.45 * st : 0),
        k = Math.max(Math.sqrt(Math.max(0, w * w - L * L)), 0.35 * w) * Y,
        j = Math.max(Math.sqrt(Math.max(0, I * I - D * D)), 0.3 * I) * tt,
        J = -k * Math.sin(1.5 * Math.atan(r.B * at)),
        F = -j * Math.sin(1.5 * Math.atan(r.B * ft));
      this.slide = Math.max(Math.abs(ft), Math.abs(at) * 0.6) * kt(c / 6, 0, 1);
      let O = a.gx * o + a.gz * l,
        Q = a.gx * l - a.gz * o,
        Z = (-Vn * O) / Math.sqrt(1 + O * O),
        ht = (-Vn * Q) / Math.sqrt(1 + Q * Q),
        pt = a.rough * (r.offroadBonus ? 0.5 : 1),
        Ft = (a.rr * r.rrMult + pt * 0.04) * r.m * Vn * h,
        te = r.drag * this.u * c;
      if (this.air) ((this.u -= (te / r.m) * t), (this.r *= 1 - 0.6 * t), (this.r += -e.steer * 0.8 * t));
      else {
        let wt = Math.cos(this.delta),
          At = Math.sin(this.delta),
          oe = L * wt - J * At + D - te - Ft - (this._ebF || 0),
          Pt = L * At + J * wt + F,
          C = r.a * (J * wt + L * At) - r.b * F,
          S = oe / r.m + Z;
        if (((this.u += (S + this.v * this.r) * t), (this.v += (Pt / r.m + ht - this.u * this.r) * t), (this.r += (C / r.Iz) * t), r.pivot && c < 4)) {
          let rt = -e.steer * 1.9 * (1 - c / 4);
          this.r += (rt - this.r) * Math.min(1, 6 * t);
        }
        i && i.tyres > 0.45 && c > 3 && (this.r += (i.tyres - 0.45) * 0.25 * t * Math.sign(i.steer || 1));
        let H = kt(1 - c / 4, 0, 1);
        this.r *= 1 - (1.5 * H + (e.handbrake ? 0 : 0.12)) * t;
        let nt = Math.hypot(this.u, this.v);
        if (!e.handbrake && nt > 3.5 && this.u > -1) {
          let rt = Math.atan2(this.v, Math.max(0.5, this.u));
          Math.abs(rt) > 0.55 && (this.r += kt(rt - Math.sign(rt) * 0.55, -1.2, 1.2) * 3.2 * t);
        }
        ((this.ax = tn(this.ax, oe / r.m, 8, t)),
          (this.ay = tn(this.ay, Pt / r.m, 8, t)),
          r.boostType === 'regen'
            ? (p > 0.1 || (Z > 0.6 && x < 0.2)) && (this.boost = Math.min(1, this.boost + t * 0.12 * (p + 0.4)))
            : r.boostType === 'mulch'
              ? a.surface.grass && c > 3 && (this.boost = Math.min(1, this.boost + t * 0.22))
              : (this.boost = Math.min(1, this.boost + t * 0.035)),
          c < 0.08 && x < 0.05 && Math.abs(this.v) < 0.1 && ((this.u *= 0.5), (this.v *= 0.5), (this.r *= 0.5)));
      }
      ((this.r = kt(this.r, -4.5, 4.5)), this.u > y * 1.25 && (this.u = y * 1.25));
      let zt = this.u * o + this.v * l,
        ae = this.u * l - this.v * o;
      ((this.x += zt * t), (this.z += ae * t), (this.yaw += this.r * t));
      let N = n.ground(this.x, this.z, this.idx, this.g);
      this.idx = N.idx;
      let ge = N.h;
      if (((this.landImpact = 0), this.air)) {
        if (((this.airTime += t), (this.vy -= Vn * t), (this.y += this.vy * t), this.y <= ge)) {
          let wt = (ge - this.gh) / t;
          ((this.landImpact = Math.max(0, kt(wt, -20, 20) - this.vy)), (this.y = ge), (this.vy = kt(wt, -12, 8)), (this.air = !1), (this.lastAir = this.airTime), (this.airTime = 0));
        }
      } else {
        let wt = this.y + (this.vy - Vn * t) * t;
        wt > ge + 5e-4 && c > 5 ? ((this.air = !0), (this.vy -= Vn * t), (this.y = wt), (this.airTime = t)) : ((this.vy = kt((ge - this.y) / t, -15, 10)), (this.y = ge));
      }
      ((this.gh = ge), (this.inWater = N.water), this.inWater && ((this.u *= 1 - 1.8 * t), (this.v *= 1 - 2 * t)), (this.hitImpact = 0), (this.softHit = 0), n.collide(this, t), (this.gq = N));
      let Ot = Math.abs(this.u) / Math.max(1, r.vTop);
      ((this.rpm = tn(this.rpm, kt(0.18 + (r.gears > 1 ? ((Ot * r.gears) % 1) * 0.8 + 0.1 : Ot * 0.9) + this.wheelspin * 0.3 + (this.air ? x * 0.4 : 0), 0, 1.1), 14, t)), (this.spin += (this.u * t) / r.wheelR));
    }
    worldVel(t) {
      let e = Math.sin(this.yaw),
        n = Math.cos(this.yaw);
      return ((t.x = this.u * e + this.v * n), (t.z = this.u * n - this.v * e), (t.y = this.vy), t);
    }
    setWorldVel(t, e) {
      let n = Math.sin(this.yaw),
        i = Math.cos(this.yaw);
      ((this.u = t * n + e * i), (this.v = t * i - e * n));
    }
  };
var yf = {
  stock: { name: 'All-Rounder', grip: {} },
  gravel: { name: 'Gravel Knobblies', grip: { Gravel: 1.12, Dirt: 1.12, 'Red Dirt': 1.12, Sand: 1.08, Tarmac: 0.93, Snow: 0.95, Heather: 1.05, Savanna: 1.05 } },
  tarmac: { name: 'Tarmac Slicks', grip: { Tarmac: 1.22, Fairway: 1.02, Gravel: 0.86, Dirt: 0.86, 'Red Dirt': 0.86, Sand: 0.8, Snow: 0.65, 'Deep Snow': 0.6, Grass: 0.85, Lawn: 0.85 } },
  snow: { name: 'Snow Studs', grip: { Snow: 1.38, 'Deep Snow': 1.3, Tarmac: 0.92, Gravel: 1 } },
  turf: { name: 'Turf Tyres', grip: { Fairway: 1.15, Grass: 1.28, Lawn: 1.28, Heather: 1.22, Savanna: 1.15, Undergrowth: 1.15, Sand: 1.05, Tarmac: 0.95 } },
};
var K_FLOAT = { Tarmac: 0.82, Gravel: 1.06, Dirt: 1.1, 'Red Dirt': 1.12, Sand: 1.2, Snow: 1.5, 'Deep Snow': 1.7, Ice: 2.6, Mud: 1.4, Desert: 1.4, Moss: 1.4, Jungle: 1.5, Grass: 1.35, Heather: 1.45, Savanna: 1.4, Undergrowth: 1.4, Lawn: 1.3, Bunker: 1.4, 'Volcanic Gravel': 1.1, 'White Gravel': 1.06, Fairway: 1.02 };
function Qi(s, t = {}, e = null) {
  let n = t.mods || {},
    i = t.tune || {},
    r = e?.perk,
    a = (m) => n[m] || 0,
    o = s.mass * (1 - 0.05 * a('weight')),
    l = s.wheelbase,
    c = s.front ?? 0.45,
    h = i.gearing || 0,
    u = (s.top / 3.6) * (1 + 0.06 * a('engine') + 0.04 * a('gearbox')) * (1 + 0.08 * h) * (r === 'tune' ? 1.04 : 1),
    d = (s.power * (1 + 0.1 * a('engine') + 0.06 * a('gearbox')) * (1 - 0.1 * h)) / (1 - 0.05 * a('weight') * 0.6),
    f = yf[n.tyreType || 'stock'] || yf.stock;
  return {
    m: o,
    a: l * (1 - c),
    b: l * c,
    h: s.cgH * (1 - 0.05 * (i.ride || 0)),
    Iz: ((o * (s.length ** 2 + s.width ** 2)) / 12) * 1.15,
    F0: o * d,
    vTop: u,
    vRev: 6,
    drag: 0.35 * s.width,
    brakeF: o * s.brake * (1 + 0.12 * a('brakes')),
    bias: i.bias ?? 0.62,
    steerLock: s.steer * (1 + 0.15 * (i.lock || 0)),
    steerFalloff: s.cls === 'mower' && s.steer > 0.9 ? 0.05 : 0.032,
    steerRate: 2.8,
    grip: s.grip * (1 + 0.035 * a('tyres')) * (r === 'grip' ? 1.03 : 1),
    surfGrip: s.floats ? K_FLOAT : f.grip,
    B: (s.cls === 'kart' ? 10.5 : s.cls === 'monster' ? 7 : s.cls === 'scooter' ? 8 : 8.5) * (1 + 0.12 * (i.stiff || 0)),
    frontDrive: s.drive === 'AWD' ? 0.45 : s.drive === 'FWD' ? 1 : 0,
    handbrakeLat: 0.55 - 0.1 * (i.handbrake || 0),
    rrMult: (s.offroad ? 0.7 : 1) * (s.rr || 1),
    offroadBonus: !!s.offroad || a('suspension') >= 2,
    boostType: s.boost,
    boostF: 1.45 + 0.08 * a('boost'),
    boostTop: 1.16,
    boostDur: 3.2 * (1 + 0.25 * a('boost')) * (r === 'boost' ? 1.25 : 1),
    wheelR: s.wheelR,
    gears: s.gears || 1,
    length: s.length,
    width: s.width,
    electric: s.engine === 'electric' || !!s.quiet,
    engBrake: s.engine === 'electric' ? 1.1 : 0.7,
    backfire: ['kart', 'buggy', 'quad', 'utv', 'tuktuk', 'monster'].includes(s.engine) || !!s.backfire,
    pivot: (s.steer > 0.9 && s.cls === 'mower') || !!s.pivot,
    fourWS: !!s.fourWS,
    crusher: s.cls === 'monster' || !!s.crusher,
    rollK: s.rollK ? s.rollK : s.cls === 'tuktuk' ? 1.8 : s.cls === 'monster' ? 1.6 : s.cls === 'kart' ? 0.4 : 1,
    durability: s.durability * (1 + 0.2 * a('armor')) * (r === 'tough' ? 1.33 : 1),
    suspension: (1 + 0.18 * a('suspension')) * (1 - 0.1 * (i.ride || 0)),
  };
}
var mo = class {
  constructor(t, e, n, i = {}) {
    ((this.spec = t),
      (this.setup = e || {}),
      (this.params = Qi(t, this.setup, i.crew)),
      (this.phys = new po(this.params)),
      (this.model = Qa(t, n)),
      (this.root = this.model.root),
      (this.root.rotation.order = 'YXZ'),
      (this.body = this.model.body),
      (this.dmg = Object.assign({ engine: 0, tyres: 0, steer: 0, susp: 0, body: 0 }, i.damage || {})),
      (this.vis = { pitch: 0, roll: 0, dp: 0, dr: 0, bounce: 0, bv: 0 }),
      (this.lights = []),
      i.night && this._addHeadlights(),
      (this.events = []),
      (this.dirt = 0),
      (this._dirtCol = new ct()),
      (this._paint = ['body', 'accent', 'roof'].map((r) => ({ m: this.model.mats[r], base: this.model.mats[r].color.clone() }))));
  }
  updateDirt(t, e) {
    let n = this.phys;
    if (!e || n.air) return;
    let i = Math.min(1, Math.abs(n.u) / 15),
      r = (e.loose ?? 0.4) * i * (n.offroad ? 0.02 : 0.008) + (n.inWater ? 0.05 : 0);
    (n.inWater && e.name !== 'Ice' && (this.dirt = Math.max(0, this.dirt - t * 0.02)), (this.dirt = Math.min(0.55, this.dirt + r * t)), this._dirtCol.setRGB(e.dust[0] * 0.75, e.dust[1] * 0.7, e.dust[2] * 0.65));
    let a = this.dirt + this.dmg.body * 0.25;
    for (let o of this._paint) o.m.color.copy(o.base).lerp(this._dirtCol, a);
  }
  _addHeadlights() {
    let t = this.spec.length,
      e = new za(16773848, 60, 90, 0.55, 0.45, 1.2);
    (e.position.set(0, 1, t * 0.45), e.target.position.set(0, -1.5, t * 0.45 + 20), this.root.add(e), this.root.add(e.target), this.lights.push(e));
    let n = new ai(16773848, 4, 9, 1.5);
    (n.position.set(0, 1.2, t * 0.5 + 1.5), this.root.add(n));
  }
  place(t, e, n, i, r) {
    (this.phys.reset(t, e, n, i, r), (this.vis.pitch = this.vis.roll = this.vis.dp = this.vis.dr = this.vis.bounce = this.vis.bv = 0), this.syncVisual(0));
  }
  applyDamage(t) {
    let e = this.phys,
      n = this.params,
      i = this.dmg,
      r = n.durability;
    if (((this.events.length = 0), e.hitImpact > 2.5)) {
      let o = ((e.hitImpact - 2.5) * 0.02) / r;
      ((i.body = kt(i.body + o * 1.4, 0, 1)),
        (i.steer = kt(i.steer + o * 0.6 * (Math.random() < 0.5 ? -1 : 1), -1, 1)),
        e.hitImpact > 7 && (i.engine = kt(i.engine + o * 0.6, 0, 1)),
        e.hitImpact > 5 && (i.tyres = kt(i.tyres + o * 0.3, 0, 1)),
        this.events.push({ type: 'hit', v: e.hitImpact }));
    }
    if (e.landImpact > 5.5) {
      let o = ((e.landImpact - 5.5) * 0.045) / r / n.suspension;
      ((i.susp = kt(i.susp + o, 0, 1)), (i.tyres = kt(i.tyres + o * 0.3, 0, 1)), this.events.push({ type: 'land', v: e.landImpact }));
    } else e.landImpact > 2 && this.events.push({ type: 'thud', v: e.landImpact });
    e.softHit > 1 && this.events.push({ type: 'soft', v: e.softHit });
    let a = e.gq;
    (a && a.rough > 0.5 && Math.abs(e.u) > 12 && i.tyres < 0.6 && Math.random() < (t * 0.012 * a.rough) / r && ((i.tyres = Math.min(1, i.tyres + 0.5)), this.events.push({ type: 'puncture' })),
      (this.vis.bv -= e.landImpact * 0.06));
  }
  syncVisual(t) {
    let e = this.phys,
      n = this.vis,
      i = this.params;
    this.root.position.set(e.x, e.y, e.z);
    let r = Math.sin(e.yaw),
      a = Math.cos(e.yaw),
      o = e.gq || { gx: 0, gz: 0 },
      l = 0,
      c = 0;
    if (e.air) ((l = n.pitch + (0.25 + (this._ctl ? (this._ctl.brake - this._ctl.throttle) * 0.6 : 0)) * t), (c = n.roll));
    else {
      let x = o.gx * r + o.gz * a,
        p = o.gx * a - o.gz * r;
      ((l = -Math.atan(x)), (c = Math.atan(p)));
    }
    let h = e.air ? 2 : 14;
    ((n.pitch = t ? tn(n.pitch, kt(l, -0.7, 0.7), h, t) : l), (n.roll = t ? tn(n.roll, kt(c, -0.6, 0.6), h, t) : c), this.root.rotation.set(n.pitch, e.yaw, n.roll));
    let u = 1 / i.suspension,
      d = kt(-e.ax * 0.012 * u, -0.12, 0.12),
      f = kt(e.ay * 0.016 * i.h * u * (i.rollK || 1), -0.22, 0.22) + this.dmg.susp * 0.05;
    if ((t && ((n.dp = tn(n.dp, d, 8, t)), (n.dr = tn(n.dr, f, 8, t))), t)) {
      let x = (o.rough || 0) * Math.min(1, Math.abs(e.u) / 10);
      ((n.bv += (-n.bounce * 120 - n.bv * 9) * t + (Math.random() - 0.5) * x * 0.6), (n.bounce += n.bv * t), (n.bounce = kt(n.bounce, -0.12, 0.08)));
    }
    (this.body.rotation.set(n.dp, 0, n.dr), (this.body.position.y = n.bounce));
    let m = this.dmg.tyres > 0.45;
    for (let [x, p] of this.model.wheels.entries())
      ((p.spin.rotation.x = e.spin),
        (p.group.rotation.z = m && x === 1 ? 0.08 + Math.sin(e.spin * 2) * 0.04 : 0),
        (p.group.rotation.y = p.steer ? e.delta * p.steer : 0),
        (p.group.position.y = p.baseY + (e.air ? -0.07 : 0) + n.bounce * 0.2));
  }
};
var go = class {
  constructor(t = 900) {
    ((this.max = t),
      (this.pos = new Float32Array(t * 3)),
      (this.vel = new Float32Array(t * 3)),
      (this.col = new Float32Array(t * 3)),
      (this.alpha = new Float32Array(t)),
      (this.size = new Float32Array(t)),
      (this.life = new Float32Array(t)),
      (this.age = new Float32Array(t)),
      (this.grow = new Float32Array(t)),
      (this.grav = new Float32Array(t)),
      (this.n = 0),
      (this.head = 0));
    let e = new jt();
    (e.setAttribute('position', new Kt(this.pos, 3)), e.setAttribute('color', new Kt(this.col, 3)), e.setAttribute('alpha', new Kt(this.alpha, 1)), e.setAttribute('size', new Kt(this.size, 1)));
    let n = new Ae({
      uniforms: { map: { value: Zd() }, scale: { value: 600 } },
      vertexShader: `attribute float alpha; attribute float size; varying float vA; varying vec3 vC;
        uniform float scale;
        void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform sampler2D map; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if(gl_FragColor.a<0.01) discard; }`,
      transparent: !0,
      depthWrite: !1,
      vertexColors: !0,
    });
    ((this.points = new Mi(e, n)), (this.points.frustumCulled = !1));
  }
  setScale(t) {
    this.points.material.uniforms.scale.value = t * 0.9;
  }
  emit(t, e, n, i, r, a, o, l, c, h = 1.5, u = -0.5, d = 0.55) {
    let f = this.head;
    ((this.head = (this.head + 1) % this.max),
      (this.pos[f * 3] = t),
      (this.pos[f * 3 + 1] = e),
      (this.pos[f * 3 + 2] = n),
      (this.vel[f * 3] = i),
      (this.vel[f * 3 + 1] = r),
      (this.vel[f * 3 + 2] = a),
      (this.col[f * 3] = o[0]),
      (this.col[f * 3 + 1] = o[1]),
      (this.col[f * 3 + 2] = o[2]),
      (this.size[f] = l),
      (this.life[f] = c),
      (this.age[f] = 0),
      (this.grow[f] = h),
      (this.grav[f] = u),
      (this.alpha[f] = d),
      (this._a0 = this._a0 || new Float32Array(this.max)),
      (this._a0[f] = d));
  }
  update(t) {
    for (let n = 0; n < this.max; n++) {
      if (this.life[n] <= 0) continue;
      this.age[n] += t;
      let i = this.age[n] / this.life[n];
      if (i >= 1) {
        ((this.life[n] = 0), (this.alpha[n] = 0));
        continue;
      }
      let r = n * 3,
        a = 1 - 1.6 * t;
      ((this.vel[r] *= a),
        (this.vel[r + 2] *= a),
        (this.vel[r + 1] = this.vel[r + 1] * a - this.grav[n] * t * -1),
        (this.pos[r] += this.vel[r] * t),
        (this.pos[r + 1] += this.vel[r + 1] * t),
        (this.pos[r + 2] += this.vel[r + 2] * t),
        (this.size[n] += this.grow[n] * t),
        (this.alpha[n] = this._a0[n] * (1 - i) * Math.min(1, i * 8)));
    }
    let e = this.points.geometry.attributes;
    e.position.needsUpdate = e.alpha.needsUpdate = e.size.needsUpdate = e.color.needsUpdate = !0;
  }
  clear() {
    (this.life.fill(0), this.alpha.fill(0));
  }
};
var $s = [
    { name: 'Chase \xB7 Close', type: 'chase', dist: 3.4, h: 1.4, lag: 6 },
    { name: 'Chase \xB7 Classic', type: 'chase', dist: 4.6, h: 1.8, lag: 4.5 },
    { name: 'Chase \xB7 Far', type: 'chase', dist: 8, h: 2.9, lag: 3.2 },
    { name: 'Chase \xB7 High', type: 'chase', dist: 6, h: 4.6, lag: 4 },
    { name: 'Chase \xB7 Low', type: 'chase', dist: 3.8, h: 0.7, lag: 6, lookH: 0.6 },
    { name: 'Bonnet', type: 'mount', at: 'bonnet', fov: 8 },
    { name: 'Bumper', type: 'mount', at: 'bumper', fov: 10 },
    { name: "Driver's Eye", type: 'mount', at: 'driver', fov: 12 },
    { name: 'Co-Driver Seat', type: 'mount', at: 'codriver', fov: 12 },
    { name: 'Roof Cam', type: 'mount', at: 'roof', fov: 6 },
    { name: 'Wheel Cam', type: 'mount', at: 'wheel', fov: 10 },
    { name: 'Side Cam', type: 'mount', at: 'side', fov: 4 },
    { name: 'Rear View', type: 'mount', at: 'rear', fov: 6 },
    { name: 'TV Onboard', type: 'mount', at: 'tv', fov: 10 },
    { name: 'Helicopter', type: 'heli' },
    { name: 'Drone \xB7 Top Down', type: 'drone' },
    { name: 'Trackside TV', type: 'trackside' },
    { name: 'Orbit', type: 'orbit' },
    { name: 'Cinematic Swing', type: 'swing' },
    { name: 'Spectator Cam', type: 'spectator' },
  ],
  S_ = $s.map((s) => s.name),
  xo = () => new P(),
  vo = class {
    constructor(t) {
      ((this.cam = t),
        (this.mode = 1),
        (this.yaw = 0),
        (this.pos = xo()),
        (this.look = xo()),
        (this.shake = 0),
        (this.init = !1),
        (this.fovBase = 62),
        (this.t = 0),
        (this.tsIdx = -1),
        (this._v = xo()),
        (this._w = xo()));
    }
    cycle(t = 1) {
      return ((this.mode = (this.mode + t + $s.length) % $s.length), (this.init = !1), (this.tsIdx = -1), $s[this.mode].name);
    }
    name() {
      return $s[this.mode].name;
    }
    _mountPoint(t, e) {
      let n = t.spec,
        i = t.model.cam,
        r = i.seats[0] || { x: 0, y: 0.8, z: 0 },
        a = r.y + 0.72,
        o = i.frontZ,
        l = i.rearZ;
      switch (e) {
        case 'bonnet':
          return [
            [0, Math.min(i.roofY, a) - 0.15 + (n.cls === 'monster' ? 0.2 : 0), o * 0.35],
            [0, a - 0.6, 30],
          ];
        case 'bumper':
          return [
            [0, 0.45 + (n.cls === 'monster' ? 0.9 : 0), o + 0.12],
            [0, 0.4, 30],
          ];
        case 'driver':
          return [
            [r.x, a + 0.05, r.z + 0.05],
            [r.x * 0.5, a - 0.5, 30],
          ];
        case 'codriver': {
          let c = i.seats[1] || { x: -0.3, y: r.y, z: r.z - 0.1 };
          return [
            [c.x, c.y + 0.78, c.z + 0.05],
            [c.x * 0.2, c.y + 0.2, 30],
          ];
        }
        case 'roof':
          return [
            [0, i.roofY + 0.35, l * 0.3],
            [0, i.roofY - 0.5, 30],
          ];
        case 'wheel':
          return [
            [i.halfW + 0.22, 0.42, l * 0.7],
            [i.halfW + 0.05, 0.3, 30],
          ];
        case 'side':
          return [
            [-(i.halfW + 2.2), 1, 0.2],
            [0, 0.6, 0.6],
          ];
        case 'rear':
          return [
            [0, Math.max(1.2, a), l - 0.25],
            [0, a - 0.4, -30],
          ];
        case 'tv':
          return [
            [0.05, a + 0.12, o + 0.35],
            [0, a - 0.15, r.z],
          ];
      }
      return [
        [0, 1.5, 0],
        [0, 1, 30],
      ];
    }
    update(t, e, n) {
      this.t += t;
      let i = e.phys,
        r = e.spec,
        a = $s[this.mode],
        o = Math.max(1.6, r.length),
        l = Math.hypot(i.u, i.v),
        c = i.yaw;
      (l > 3 && i.u > 0 && (c = i.yaw + Math.atan2(i.v, i.u) * 0.35), this.init || (this.yaw = c), (this.yaw += Nd(c - this.yaw) * (1 - Math.exp(-(a.lag || 4) * t))));
      let h = Math.sin(this.yaw),
        u = Math.cos(this.yaw),
        d = this.cam,
        f = this.shake * (this.shakeAmt ?? 1);
      this.shake = Math.max(0, this.shake - t * 3);
      let m = () => (Math.random() - 0.5) * f * 0.12,
        x = this.fovBase + kt(l * 0.35, 0, 14) + (i.boosting ? 6 : 0),
        p = this._v,
        g = n.track,
        v = (_, T, M, A) => {
          (p.set(_, T, M), this.init || this.pos.copy(p), this.pos.lerp(p, 1 - Math.exp(-A * t)));
        },
        y = (_ = 0.6) => {
          let T = n.terrain.heightAt(this.pos.x, this.pos.z) + _;
          this.pos.y < T && (this.pos.y = T);
        };
      if (a.type === 'chase') {
        let _ = a.dist + o * 0.75,
          T = a.h + o * 0.22,
          M = i.x - h * _,
          A = i.z - u * _;
        (p.set(M, i.y + T, A), this.init || this.pos.copy(p));
        let R = 1 - Math.exp(-10 * t);
        ((this.pos.x += (p.x - this.pos.x) * R),
          (this.pos.z += (p.z - this.pos.z) * R),
          (this.pos.y += (p.y - this.pos.y) * (1 - Math.exp(-6 * t))),
          y(a.h < 1 ? 0.35 : 0.8),
          d.position.set(this.pos.x + m(), this.pos.y + m(), this.pos.z + m()),
          this.look.set(i.x + h * 3, i.y + (a.lookH ?? 0.9) + o * 0.1, i.z + u * 3),
          d.lookAt(this.look));
      } else if (a.type === 'mount') {
        let [_, T] = this._mountPoint(e, a.at),
          M = e.body;
        M.updateMatrixWorld(!0);
        let A = this._v.set(_[0], _[1], _[2]).applyMatrix4(M.matrixWorld);
        (d.position.set(A.x + m(), A.y + m(), A.z + m()), d.lookAt(this._w.set(T[0], T[1], T[2]).applyMatrix4(M.matrixWorld)), (x += a.fov || 0));
      } else if (a.type === 'heli') (v(i.x - h * 16, i.y + 14, i.z - u * 16, 2.5), d.position.copy(this.pos), d.lookAt(i.x + h * 6, i.y, i.z + u * 6));
      else if (a.type === 'drone') (v(i.x - h * 3, i.y + 34, i.z - u * 3, 3), d.position.copy(this.pos), d.up.set(h, 0, u), d.lookAt(i.x + h * 4, i.y, i.z + u * 4), d.up.set(0, 1, 0), (x = 55));
      else if (a.type === 'trackside' || a.type === 'spectator') {
        let _ = a.type === 'trackside' ? 70 : 0;
        if (a.type === 'trackside') {
          if (this.tsIdx < 0 || i.idx > this.tsIdx + 12) {
            this.tsIdx = Math.min(g.n - 2, i.idx + _);
            let M = Math.floor(this.tsIdx / _) % 2 ? 1 : -1,
              A = g.hd[this.tsIdx],
              R = M * (g.halfW + 10),
              b = g.px[this.tsIdx] + Math.cos(A) * R,
              w = g.pz[this.tsIdx] - Math.sin(A) * R;
            this.pos.set(b, Math.max(n.terrain.heightAt(b, w), g.py[this.tsIdx]) + 4.5, w);
          }
        } else if (this.tsIdx < 0 || i.idx > this.tsIdx + 10) {
          let M = n.corners.find((L) => L.apex > i.idx + 20) || { apex: Math.min(g.n - 2, i.idx + 60), dir: 1 };
          this.tsIdx = M.apex;
          let A = -Math.sign(M.dir) || 1,
            R = g.hd[M.apex],
            b = A * (g.halfW + 7),
            w = g.px[M.apex] + Math.cos(R) * b,
            I = g.pz[M.apex] - Math.sin(R) * b;
          this.pos.set(w, n.terrain.heightAt(w, I) + 1.6, I);
        }
        (d.position.copy(this.pos), this.look.set(i.x, i.y + 0.8, i.z), d.lookAt(this.look));
        let T = this.pos.distanceTo(this.look);
        ((x = kt((2 * Math.atan((o * 2.6) / T) * 180) / Math.PI, 8, 70)), (this.init = !0), (d.fov = x), d.updateProjectionMatrix());
        return;
      } else if (a.type === 'orbit') {
        let _ = this.t * 0.45,
          T = 5 + o;
        (v(i.x + Math.sin(_) * T, i.y + 2.2, i.z + Math.cos(_) * T, 8), y(0.6), d.position.copy(this.pos), d.lookAt(i.x, i.y + 0.7, i.z));
      } else if (a.type === 'swing') {
        let _ = Math.sin(this.t * 0.25) * 1.9,
          T = this.yaw + Math.PI + _,
          M = 5.5 + o * 0.6;
        (v(i.x + Math.sin(T) * M, i.y + 1.3 + Math.abs(Math.sin(this.t * 0.17)) * 1.5, i.z + Math.cos(T) * M, 5), y(0.5), d.position.copy(this.pos), d.lookAt(i.x + h * 1.5, i.y + 0.7, i.z + u * 1.5), (x = 50));
      }
      ((d.fov = this.init ? tn(d.fov, x, 4, t || 1) : x), d.updateProjectionMatrix(), (this.init = !0));
    }
  };
function Ie(s, t = !1) {
  if (s == null || !isFinite(s)) return '--:--.--';
  let e = Math.abs(s),
    n = Math.floor(e / 60),
    i = e - n * 60,
    r = `${n}:${i < 10 ? '0' : ''}${i.toFixed(2)}`;
  return t ? (s < 0 ? '-' : '+') + r : (s < 0 ? '-' : '') + r;
}
var vy = { L: '\u2B05', R: '\u27A1' },
  yo = class {
    constructor(t) {
      ((this.el = document.createElement('div')),
        (this.el.className = 'hud'),
        (this.el.innerHTML = `
      <div class="hud-top">
        <div class="hud-left"><div class="hud-stage"><span class="flag"></span><span class="sname"></span></div><canvas class="hud-map" width="170" height="170"></canvas><div class="hud-togo"></div></div>
        <div class="hud-time"><div class="t">0:00.00</div><div class="split"></div></div>
        <div class="hud-pos"></div>
      </div>
      <div class="hud-notes"></div>
      <div class="hud-progress"><div class="bar"><div class="fill"></div><div class="mk s1"></div><div class="mk s2"></div><div class="car"></div></div></div>
      <div class="hud-msg"></div><div class="hud-cam"></div>
      <div class="hud-lights"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="hud-bottom">
        <div class="hud-dmg"><div class="dt">DAMAGE</div><div class="dg" data-k="engine">ENG</div><div class="dg" data-k="tyres">TYR</div><div class="dg" data-k="steer">STR</div><div class="dg" data-k="susp">SUS</div><div class="dg" data-k="body">BDY</div><div class="dg" data-k="wear">WEAR</div></div>
        <div class="hud-speedo"><div class="spd">0</div><div class="unit">KM/H</div><div class="gear"></div>
          <div class="boost"><div class="bf"></div><span class="bl">BOOST</span></div></div>
      </div>
      <div class="hud-help">W/\u2191 throttle (hold at the start for a launch) \xB7 S/\u2193 brake/reverse \xB7 A D/\u2190 \u2192 steer \xB7 SPACE handbrake \xB7 SHIFT boost \xB7 H horn \xB7 R reset (+5s) \xB7 C / V view \xB7 ESC pause</div>`),
        t.appendChild(this.el));
      let e = (n) => this.el.querySelector(n);
      ((this.$ = {
        t: e('.hud-time .t'),
        split: e('.split'),
        sname: e('.sname'),
        flag: e('.flag'),
        notes: e('.hud-notes'),
        fill: e('.fill'),
        car: e('.car'),
        s1: e('.s1'),
        s2: e('.s2'),
        msg: e('.hud-msg'),
        lights: e('.hud-lights'),
        spd: e('.spd'),
        unit: e('.unit'),
        gear: e('.gear'),
        bf: e('.bf'),
        bl: e('.bl'),
        dmg: [...this.el.querySelectorAll('.dg')],
        pos: e('.hud-pos'),
        help: e('.hud-help'),
        cam: e('.hud-cam'),
        map: e('.hud-map'),
        togo: e('.hud-togo'),
      }),
        (this.msgT = 0),
        (this.units = 'kmh'),
        (this._lastNotes = ''),
        setTimeout(() => this.$.help.classList.add('fade'), 9e3));
    }
    setStage(t, e, n) {
      ((this.$.sname.textContent = t), (this.$.flag.innerHTML = Mn(e)));
      let i = n.finishIdx - n.startIdx;
      ((this.$.s1.style.top = 100 - ((n.splits[0] - n.startIdx) / i) * 100 + '%'), (this.$.s2.style.top = 100 - ((n.splits[1] - n.startIdx) / i) * 100 + '%'));
    }
    setUnits(t) {
      ((this.units = t), (this.$.unit.textContent = t === 'mph' ? 'MPH' : 'KM/H'));
    }
    setMap(t) {
      let e = Math.max(0, t.startIdx - 5),
        n = Math.min(t.n - 1, t.finishIdx + 5),
        i = 1e9,
        r = -1e9,
        a = 1e9,
        o = -1e9;
      for (let g = e; g <= n; g++) ((i = Math.min(i, t.px[g])), (r = Math.max(r, t.px[g])), (a = Math.min(a, t.pz[g])), (o = Math.max(o, t.pz[g])));
      let l = 170,
        c = 10,
        h = Math.min((l - 2 * c) / (r - i || 1), (l - 2 * c) / (o - a || 1)),
        u = (l - (r - i) * h) / 2,
        d = (l - (o - a) * h) / 2;
      this._mp = (g, v) => [l - u - (g - i) * h, d + (o - v) * h];
      let f = document.createElement('canvas');
      f.width = f.height = l;
      let m = f.getContext('2d');
      ((m.lineJoin = 'round'), (m.lineCap = 'round'));
      let x = (g, v, y, _) => {
        ((m.strokeStyle = v), (m.lineWidth = g), m.beginPath());
        for (let T = y; T <= _; T += 2) {
          let [M, A] = this._mp(t.px[T], t.pz[T]);
          T === y ? m.moveTo(M, A) : m.lineTo(M, A);
        }
        m.stroke();
      };
      (x(7, 'rgba(0,0,0,.6)', e, n), x(3, '#f2f2f2', t.startIdx, t.splits[0]), x(3, '#c8f03c', t.splits[0], t.splits[1]), x(3, '#ffd21a', t.splits[1], t.finishIdx));
      let p = (g, v) => {
        let [y, _] = this._mp(t.px[g], t.pz[g]);
        ((m.fillStyle = v), m.beginPath(), m.arc(y, _, 4, 0, 7), m.fill(), (m.strokeStyle = '#000'), (m.lineWidth = 1.5), m.stroke());
      };
      (p(t.startIdx, '#3aff4a'), t.splits.forEach((g) => p(g, '#6aa0ff')), p(t.finishIdx, '#ff3a2a'), (this._mapBg = f));
    }
    camLabel(t) {
      let e = this.$.cam;
      ((e.textContent = t), e.classList.add('show'), clearTimeout(this._ct), (this._ct = setTimeout(() => e.classList.remove('show'), 1600)));
    }
    show(t) {
      this.el.style.display = t ? '' : 'none';
    }
    message(t, e = 2, n = '') {
      ((this.$.msg.innerHTML = t), (this.$.msg.className = 'hud-msg show ' + n), (this.msgT = e));
    }
    lights(t, e = !1) {
      let n = this.$.lights;
      ((n.style.display = t < 0 ? 'none' : 'flex'),
        [...n.children].forEach((i, r) => {
          i.className = e ? 'go' : r < t ? 'on' : '';
        }));
    }
    update(t, e) {
      if (((this.$.t.textContent = Ie(e.time)), this._mapBg && e.px !== void 0)) {
        let r = this.$.map.getContext('2d');
        (r.clearRect(0, 0, 170, 170), r.drawImage(this._mapBg, 0, 0));
        let [a, o] = this._mp(e.px, e.pz);
        ((r.fillStyle = '#fff'),
          (r.strokeStyle = '#000'),
          (r.lineWidth = 2),
          r.beginPath(),
          r.arc(a, o, 5.5, 0, 7),
          r.fill(),
          r.stroke(),
          (this.$.togo.textContent = e.toGo > 0 ? `${(e.toGo / 1e3).toFixed(2)} km to go` : ''));
      }
      let n = e.speed * (this.units === 'mph' ? 2.23694 : 3.6);
      ((this.$.spd.textContent = Math.round(n)),
        (this.$.gear.textContent = e.gear),
        (this.$.bf.style.width = (e.boost * 100).toFixed(0) + '%'),
        (this.$.bl.textContent = e.boostLabel),
        this.$.bf.parentElement.classList.toggle('active', e.boosting),
        (this.$.fill.style.width = (e.progress * 100).toFixed(1) + '%'),
        (this.$.car.style.top = (100 - e.progress * 100).toFixed(1) + '%'));
      for (let r of this.$.dmg) {
        let a = Math.abs(e.dmg[r.dataset.k]);
        r.className = 'dg ' + (a > 0.66 ? 'bad' : a > 0.33 ? 'mid' : a > 0.05 ? 'low' : '');
      }
      (e.splitText !== void 0 && (this.$.split.innerHTML = e.splitText), (this.$.pos.innerHTML = e.posText || ''));
      let i = e.notes.map((r) => r.text + r.i).join('|');
      (i !== this._lastNotes &&
        ((this._lastNotes = i),
        (this.$.notes.innerHTML = e.notes
          .map((r, a) => {
            let o = r.dir > 0 ? 'L' : r.dir < 0 ? 'R' : '',
              l =
                r.kind === 'corner'
                  ? `<b class="arr ${o}">${vy[o]}</b><b class="gr">${r.grade === 0 ? 'H' : r.grade}</b>`
                  : r.kind === 'jump'
                    ? '<b class="gr j">\u2934</b>'
                    : r.kind === 'crest'
                      ? '<b class="gr c">\u2312</b>'
                      : '<b class="gr f">\u{1F3C1}</b>';
            return `<div class="note ${a === 0 ? 'now' : ''} ${r.caution ? 'caution' : ''}">${l}<span>${r.text}${r.link && a === 0 && (r.link === 'into' || r.link === 'and') ? ` <em>${r.link}</em>` : ''}</span></div>`;
          })
          .join(''))),
        this.msgT > 0 && ((this.msgT -= t), this.msgT <= 0 && (this.$.msg.className = 'hud-msg')));
    }
    destroy() {
      this.el.remove();
    }
  };
function _f(s) {
  return s === 'on' ? !0 : s === 'off' ? !1 : 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
var _o = class {
  constructor(t) {
    this.app = t;
    let e = (this.t = t.input.touch);
    ((e.active = !0), (e.steer = 0), (e.throttle = 0), (e.brake = 0), (e.handbrake = !1), (e.boost = !1));
    let n = (this.el = document.createElement('div'));
    ((n.className = 'touch'),
      (n.innerHTML = `<div class="tzone"><div class="tknob"></div><span>STEER</span></div>
      <button class="tb gas" data-k="throttle">GAS</button><button class="tb brk" data-k="brake">BRAKE</button>
      <button class="tb hb" data-k="handbrake">HAND<br>BRAKE</button><button class="tb bst" data-k="boost">BOOST</button>
      <button class="tsm pause" data-x="pause" aria-label="Pause">Pause</button><button class="tsm cam" data-x="cam" aria-label="Next view">View</button><button class="tsm rst" data-x="reset" aria-label="Recover to road">Reset</button>`),
      t.uiRoot.appendChild(n));
    let i = n.querySelector('.tzone'),
      r = n.querySelector('.tknob'),
      a = null,
      o = 0;
    (i.addEventListener('pointerdown', (c) => {
      ((a = c.pointerId), (o = c.clientX), i.setPointerCapture(c.pointerId), c.preventDefault());
    }),
      i.addEventListener('pointermove', (c) => {
        if (c.pointerId !== a) return;
        let h = Math.max(-1, Math.min(1, (c.clientX - o) / 70));
        ((e.steer = Math.sign(h) * Math.abs(h) ** 1.2), (r.style.transform = `translateX(${h * 60}px)`));
      }));
    let l = (c) => {
      c.pointerId === a && ((a = null), (e.steer = 0), (r.style.transform = ''));
    };
    (i.addEventListener('pointerup', l), i.addEventListener('pointercancel', l));
    for (let c of n.querySelectorAll('.tb')) {
      let h = c.dataset.k,
        u = (f) => {
          (f.preventDefault(), c.setPointerCapture(f.pointerId), c.classList.add('on'), (e[h] = h === 'handbrake' || h === 'boost' ? !0 : 1));
        },
        d = () => {
          (c.classList.remove('on'), (e[h] = h === 'handbrake' || h === 'boost' ? !1 : 0));
        };
      (c.addEventListener('pointerdown', u), c.addEventListener('pointerup', d), c.addEventListener('pointercancel', d));
    }
    for (let c of n.querySelectorAll('.tsm'))
      c.addEventListener('pointerdown', (h) => {
        h.preventDefault();
        let u = t.race;
        if (u) {
          if ((c.dataset.x === 'pause' && t.menu.togglePause(), c.dataset.x === 'cam')) {
            let d = u.rig.cycle();
            ((t.settings.camera = u.rig.mode), u.hud.camLabel(`${u.rig.mode + 1}/${$s.length} \xB7 ${d}`));
          }
          c.dataset.x === 'reset' && t.input.pressed.add('r');
        }
      });
  }
  destroy() {
    (this.el.remove(), (this.t.active = !1), (this.t.steer = 0), (this.t.throttle = 0), (this.t.brake = 0), (this.t.handbrake = !1), (this.t.boost = !1));
  }
};
var yy = { default: null, orange: [1, 0.55, 0.15], blue: [0.35, 0.6, 1], green: [0.4, 1, 0.3], purple: [0.75, 0.35, 1], pink: [1, 0.35, 0.7] },
  Eh = class {
    constructor(t = 1400) {
      ((this.max = t), (this.head = 0), (this.pos = new Float32Array(t * 18)), (this.col = new Float32Array(t * 18)));
      let e = new jt();
      (e.setAttribute('position', new Kt(this.pos, 3)),
        e.setAttribute('color', new Kt(this.col, 3)),
        (this.mesh = new ut(e, new he({ vertexColors: !0, transparent: !0, opacity: 0.5, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }))),
        (this.mesh.frustumCulled = !1),
        (this.mesh.renderOrder = 2),
        (this.last = [null, null]));
    }
    add(t, e, n, i, r, a = 0.17) {
      let o = this.last[t];
      if (!o) {
        this.last[t] = [e, n, i];
        return;
      }
      let l = e - o[0],
        c = i - o[2],
        h = Math.hypot(l, c);
      if (h < 0.5) return;
      if (h > 3) {
        this.last[t] = [e, n, i];
        return;
      }
      let u = (-c / h) * a,
        d = (l / h) * a,
        f = [o[0] + u, o[1], o[2] + d, o[0] - u, o[1], o[2] - d, e + u, n, i + d, e - u, n, i - d],
        m = this.head * 18,
        x = [0, 1, 2, 1, 3, 2];
      for (let g = 0; g < 6; g++) {
        let v = x[g] * 3;
        ((this.pos[m + g * 3] = f[v]),
          (this.pos[m + g * 3 + 1] = f[v + 1] + 0.035),
          (this.pos[m + g * 3 + 2] = f[v + 2]),
          (this.col[m + g * 3] = r[0]),
          (this.col[m + g * 3 + 1] = r[1]),
          (this.col[m + g * 3 + 2] = r[2]));
      }
      ((this.head = (this.head + 1) % this.max), (this.last[t] = [e, n, i]));
      let p = this.mesh.geometry.attributes;
      p.position.needsUpdate = p.color.needsUpdate = !0;
    }
    break() {
      this.last = [null, null];
    }
  },
  bo = class {
    constructor(t, e, n, i, r) {
      ((this.veh = t), (this.stage = e), (this.pt = n), (this.audio = i), (this.input = r), (this.tracks = new Eh()), (this.v = new P()), (this.t = 0));
      let a = e.weather;
      ((this.dim = !(a.night || a.precip || a.name === 'Fog')),
        (t.model.drivers || []).forEach((l) => {
          l.userData.y0 = l.position.y;
        }),
        (this.flame = yy[t.model.look.flame] || null),
        (this.g = {}));
    }
    world(t, e, n) {
      return this.veh.root.localToWorld(this.v.set(t, e, n));
    }
    update(t, e) {
      let n = this.veh,
        i = n.phys,
        r = n.model.mats,
        a = n.params,
        o = i.speed();
      ((this.t += t), (n._ctl = e), (r.tail.emissiveIntensity = e.brake > 0.1 && i.u > 0.3 ? 3.2 : 0.7), (r.rev.emissiveIntensity = i.u < -0.3 ? 2.5 : 0), (r.light.emissiveIntensity = this.dim ? 0.9 : 2.6));
      let l = n.model.steering;
      (l && (l.rotation.z = tn(l.rotation.z, i.delta * 7, 12, t)),
        (n.model.drivers || []).forEach((m, x) => {
          ((m.rotation.z = tn(m.rotation.z, kt(-i.ay * 0.025, -0.25, 0.25), 6, t)),
            (m.rotation.y = tn(m.rotation.y, kt(i.delta * (x === 0 ? 0.9 : 0.5), -0.4, 0.4), 5, t)),
            (m.position.y = m.userData.y0 + (x > 0 ? Math.max(-0.04, n.vis.bounce * 0.6) : 0) + (i.air ? 0.04 : 0)));
        }));
      let h = this.g;
      for (let m of n.model.wheels) {
        let x = this.world(m.x, 0, m.z);
        this.stage.ground(x.x, x.z, i.idx, h);
        let p = i.air ? -0.08 : kt(h.h - x.y, -0.1, 0.12);
        ((m.travel = tn(m.travel || 0, p, 25, t)), (m.group.position.y = m.baseY + m.travel + n.vis.bounce * 0.2));
      }
      let u = i.gq;
      if (!u) return;
      let d = u.surface.loose || 0;
      if (!i.air && o > 2 && (d >= 0.6 || i.slide > 0.18 || (e.brake > 0.6 && o > 8)) && !i.inWater) {
        let m = n.model.wheels,
          x = m.slice(-2),
          p = u.surface.dust,
          g = u.onRoad ? 0.55 : 0.7,
          v = [p[0] * g, p[1] * g * 0.98, p[2] * g * 0.95];
        x.forEach((y, _) => {
          let T = this.world(y.x, 0, y.z),
            M = T.x,
            A = T.z;
          (this.stage.ground(M, A, i.idx, h), this.tracks.add(_, M, h.h, A, v, (y.w || 0.18) * 0.55));
        });
      } else this.tracks.break();
      let f = n.model.exhaust;
      if (f) {
        let m = this.world(f.x, f.y, f.z);
        e.throttle > 0.3 &&
          Math.random() < t * (6 + i.rpm * 10) &&
          this.pt.emit(m.x, m.y, m.z, (Math.random() - 0.5) * 0.5, 0.4 + Math.random() * 0.4, (Math.random() - 0.5) * 0.5, [0.32, 0.32, 0.34], 0.18, 0.8, 0.9, 0.2, 0.25);
      }
      for (let m of i.events) {
        if (m === 'backfire' && f) {
          let x = this.world(f.x, f.y, f.z);
          for (let p = 0; p < 6; p++) this.pt.emit(x.x, x.y, x.z, (Math.random() - 0.5) * 2, Math.random(), (Math.random() - 0.5) * 2, [1, 0.5 + Math.random() * 0.3, 0.1], 0.25, 0.18, 1.2, 0, 0.9);
          this.audio?.backfire();
        }
        (m === 'shift' && this.audio?.shift(), m === 'limiter' && this.audio?.limiter());
      }
      if (((i.events.length = 0), i.boosting)) {
        this._wasBoost || this.audio?.whoosh();
        let m = a.boostType,
          x = f ? this.world(f.x, f.y, f.z) : this.world(0, 0.3, n.model.cam.rearZ),
          p = this.flame || (m === 'regen' ? [0.4, 0.75, 1] : m === 'mulch' ? [0.45, 0.9, 0.3] : [1, 0.55, 0.15]);
        for (let g = 0; g < 3; g++)
          this.pt.emit(x.x, x.y, x.z, (Math.random() - 0.5) * 1.2 - Math.sin(i.yaw) * 2, Math.random() * 0.6, (Math.random() - 0.5) * 1.2 - Math.cos(i.yaw) * 2, p, 0.22 + Math.random() * 0.12, 0.25, 0.6, 0, 0.85);
      }
      if (((this._wasBoost = i.boosting), n.spec.cls === 'mower' && u.surface.grass && o > 2 && !i.air && Math.random() < t * 40)) {
        let m = this.world(n.spec.width * 0.55, 0.25, 0.1);
        this.pt.emit(m.x, m.y, m.z, Math.cos(i.yaw) * 2.5 + (Math.random() - 0.5), 1 + Math.random(), -Math.sin(i.yaw) * 2.5 + (Math.random() - 0.5), [0.35 + Math.random() * 0.1, 0.6, 0.22], 0.12, 0.7, 0.3, -6, 0.9);
      }
    }
    dispose() {
      this.tracks.mesh.geometry.dispose();
    }
  };
var _y = { cart: 'beep', mower: 'toot', kart: 'beep', atv: 'honk', utv: 'honk', buggy: 'duck', tuktuk: 'toot', kei: 'honk', scooter: 'duck', monster: 'truck' },
  wo = 1 / 120,
  by = { regen: 'REGEN BOOST', mulch: 'MULCH BOOST', nitro: 'NITRO' },
  Mo = class {
    constructor(t, e) {
      ((this.app = t), (this.cfg = e));
      let n = t.settings;
      ((this.stage = new fo(e.stageDef, { quality: n.quality, renderer: t.renderer })),
        (t.scene.environment = this.stage.env || null),
        t.scene.add(this.stage.group),
        (t.scene.fog = this.stage.fog),
        t.renderer.setClearColor(this.stage.weather.fog),
        (this.vehicle = new mo(e.spec, e.setup, e.look, { night: !!this.stage.weather.night, damage: e.damage, crew: e.crew })),
        t.scene.add(this.vehicle.root),
        (this.particles = new go(n.quality >= 1 ? 1600 : 800)),
        t.scene.add(this.particles.points),
        (this.fx = new bo(this.vehicle, this.stage, this.particles, t.audio, t.input)),
        t.scene.add(this.fx.tracks.mesh),
        (this.rig = new vo(t.camera)),
        (this.rig.mode = (n.camera ?? 1) % $s.length),
        (this.rig.fovBase = n.fov ?? 62),
        (this.rig.shakeAmt = n.shake ?? 1));
      let i = this.stage.track;
      this.notes = xf(i, this.stage.corners, new Ge(e.stageDef.seed ^ 77));
      let r = e.crew || {};
      ((this.codriver = new ho(this.notes, {
        enabled: n.voice !== !1 && !n.mute,
        rate: r.voice?.rate,
        pitch: r.voice?.pitch,
        lang: r.voice?.lang,
        lead: (r.perk === 'early' ? 3.3 : 2.6) * (n.noteTiming || 1),
        volume: (n.voiceVol ?? 1) * n.volume,
      })),
        (this.codriver.lead0 = this.codriver.lead / (n.noteTiming || 1)),
        (this.hud = new yo(t.uiRoot)),
        this.hud.setUnits(n.units),
        _f(n.touch || 'auto') && ((this.touch = new _o(t)), this.hud.el.classList.add('touchmode')));
      let a = this.stage.world;
      (this.hud.setStage(
        `${e.stageDef.name} \xB7 ${(i.length / 1e3).toFixed(2)} km \xB7 ${this.stage.surface.name} \xB7 ${this.stage.weather.name}${this.stage.weatherB ? ' \u2192 ' + this.stage.weatherB.name : ''}`,
        a.id,
        i,
      ),
        this.place(i.startIdx - 3),
        (this.state = 'countdown'),
        (this.cd = 3.6),
        (this.time = 0),
        (this.penalty = 0),
        (this.splits = []),
        (this.acc = 0),
        (this.finishT = 0),
        (this.maxIdx = i.startIdx),
        (this.oob = 0),
        (this.stuck = 0),
        (this.resets = 0),
        (this.hits = 0),
        (this.ref = e.reference || null),
        (this.paused = !1),
        this.hud.lights(0),
        (this._tmp = new P()),
        t.audio?.startEngine(e.spec, this.vehicle.params),
        t.audio?.setSurfaceSounds(this.stage.weather, this.stage.weatherB),
        (this.stage.audio = t.audio),
        t.audio?.startAmbient(this.stage.world.id, this.stage.weather),
        this.hud.setMap(i));
    }
    place(t, e = 0) {
      let n = this.stage.track;
      t = kt(t, 1, n.n - 2);
      let i = this.stage.ground(n.px[t], n.pz[t], t, {});
      (this.vehicle.place(n.px[t], i.h, n.pz[t], n.hd[t], t),
        (this.vehicle.phys.boost = this.vehicle.phys.boost ?? 1),
        (this.rig.init = !1),
        this.particles.clear(),
        e && ((this.penalty += e), this.resets++, this.hud.message(`RESET +${e}s`, 1.6, 'warn')),
        this.codriver.reset(t));
    }
    update(t) {
      if (this.paused) return;
      let e = this.app,
        n = this.stage.track,
        i = this.vehicle,
        r = i.phys,
        a = e.input.update(t);
      if (e.input.wasPressed('c', 'v')) {
        let u = this.rig.cycle(e.input.wasPressed('v') ? -1 : 1);
        ((e.settings.camera = this.rig.mode), this.hud.camLabel(`${this.rig.mode + 1}/${$s.length} \xB7 ${u}`));
      }
      let o = a;
      if (this.state === 'countdown') {
        this.cd -= t;
        let u = Math.min(5, Math.floor((3.6 - this.cd) / 0.6) + 0);
        (u !== this._lastN && ((this._lastN = u), u >= 1 && u <= 5 && e.audio?.beep(440, 0.12)),
          this.hud.lights(Math.min(5, u)),
          this.cd <= 0 &&
            ((this.state = 'racing'),
            this.hud.lights(5, !0),
            e.audio?.beep(880, 0.35),
            this.hud.message('GO!', 1, 'go'),
            (this._goT = 1),
            this.codriver.speak('Go, go, go!'),
            (this._revs || 0) > 0.5 && (this._revs || 0) < 1.01 && this._revT > 0.6 && ((this.vehicle.phys.launch = 1.2), this.hud.message('PERFECT LAUNCH!', 1.2, 'go'), e.audio?.whoosh())),
          (o = { steer: a.steer, throttle: 0, brake: 0, handbrake: !0, boost: !1 }),
          (this._revs = a.throttle),
          (this._revT = a.throttle > 0.5 ? (this._revT || 0) + t : 0));
      } else
        this.state === 'finished' &&
          ((o = { steer: 0, throttle: 0, brake: 0.55, handbrake: !1, boost: !1 }),
          (this.finishT += t),
          ((this.finishT > 2.2 && r.speed() < 2) || this.finishT > 6) && (this._done || ((this._done = !0), this.cfg.onFinish?.(this.result()))));
      if (
        (this._goT > 0 && ((this._goT -= t), this._goT <= 0 && this.hud.lights(-1)),
        this.state === 'racing' && ((this.time += t), e.input.wasPressed('r') && this.place(Math.max(n.startIdx, r.idx - 2), this.resetPen())),
        this.state !== 'countdown')
      ) {
        this.acc += Math.min(t, 0.1);
        let u = 0;
        for (; this.acc >= wo && u < 12;) (r.step(wo, o, this.stage, i.dmg), i.applyDamage(wo), this._events(i.events), (this.acc -= wo), u++);
      } else (r.step(1e-4, o, this.stage, i.dmg), (r.u = r.v = r.r = 0));
      let l = this.stage.windNow || 0;
      if (l > 0.05 && this.state !== 'countdown' && r.speed() > 2) {
        let u = this.stage.wind,
          d = l * 1.7 * kt(450 / i.params.m, 0.5, 2.4) * Math.min(t, 0.05) * (r.air ? 1.6 : 1),
          f = Math.sin(r.yaw),
          m = Math.cos(r.yaw);
        ((r.u += (u.x * f + u.z * m) * d * 0.3),
          (r.v += (u.x * m - u.z * f) * d),
          l > 0.6 && !this._windMsg && ((this._windMsg = !0), this.hud.message('\u26A0 CROSSWIND', 1.6, 'warn'), this.codriver.speak('Careful, strong crosswind')));
      }
      (i.syncVisual(t),
        this.fx.update(t, o),
        e.input.wasPressed('h', 'horn') && e.audio?.horn(i.model.look.horn && i.model.look.horn !== 'auto' ? i.model.look.horn : _y[i.spec.cls]),
        this.state === 'racing' && this._racingLogic(t, a),
        this._effects(t));
      let c = this.codriver.update(r.idx, Math.max(8, r.speed()));
      (this.rig.update(t, i, this.stage),
        this.stage.update(t, e.camera, i.root.position, r.idx),
        e.audio?.setWeatherMix?.(this.stage.blend || 0, this.stage.windNow || 0),
        this.particles.update(t),
        e.audio?.updateEngine({
          rpm: this.state === 'countdown' ? 0.2 + (this._revs || 0) * 0.6 : r.rpm,
          throttle: this.state === 'countdown' ? this._revs || 0 : a.throttle,
          speed: r.speed(),
          slide: r.slide,
          wheelspin: r.wheelspin,
          surface: r.gq?.surface,
          air: r.air,
          boost: r.boosting,
          offroad: r.offroad,
          brake: this.state === 'racing' ? a.brake : 0,
        }));
      let h = kt((r.idx - n.startIdx) / (n.finishIdx - n.startIdx), 0, 1);
      this.hud.update(t, {
        time: this.state === 'countdown' ? 0 : this.time + this.penalty,
        speed: r.speed(),
        gear: this._gear(),
        boost: r.boost,
        boosting: r.boosting,
        boostLabel: by[i.params.boostType],
        toGo: Math.max(0, (n.finishIdx - r.idx) * ue),
        mapIdx: r.idx,
        px: r.x,
        pz: r.z,
        progress: h,
        dmg: { ...i.dmg, wear: r.wear },
        notes: this.codriver.visible,
        splitText: this._splitText,
        posText: this.cfg.posText,
      });
    }
    resetPen() {
      return this.cfg.crew?.perk === 'calm' ? 3 : 5;
    }
    _gear() {
      let t = this.vehicle.phys,
        e = this.vehicle.params;
      return t.u < -0.3 ? 'R' : e.gears <= 1 ? 'D' : String(Math.min(e.gears, 1 + Math.floor((Math.abs(t.u) / e.vTop) * e.gears)));
    }
    _events(t) {
      for (let e of t)
        (e.type === 'hit' && this.app.input.rumble(Math.min(1, e.v * 0.12), Math.min(1, e.v * 0.1), 120 + e.v * 20),
          e.type === 'land' && this.app.input.rumble(Math.min(1, e.v * 0.08), 0.4, 160),
          e.type === 'puncture' && this.app.input.rumble(0.8, 0.2, 400),
          e.type === 'hit' && ((this.rig.shake = Math.min(2, e.v * 0.25)), this.app.audio?.impact(e.v), this.hits++, e.v > 7 && this.hud.message('BIG HIT!', 1.2, 'warn')),
          e.type === 'land' && ((this.rig.shake = Math.min(1.5, e.v * 0.12)), this.app.audio?.impact(e.v * 0.6), e.v > 8 && this.hud.message('HARD LANDING', 1.2, 'warn')),
          e.type === 'thud' && this.app.audio?.thud(e.v),
          e.type === 'soft' && (this.app.audio?.soft(e.v), (this.rig.shake = 0.4)),
          e.type === 'puncture' && (this.hud.message('PUNCTURE!', 2, 'warn'), this.codriver.speak('Puncture! Careful now'), this.app.audio?.impact(4)));
    }
    _worldFx(t) {
      let e = this.vehicle.phys,
        n = this.stage.extras,
        i = e.gq;
      if (!(!n || !i)) {
        if (i.patch && !e.air && e.speed() > 4) {
          let r = i.patch === 'mud' ? [0.36, 0.24, 0.15] : i.patch === 'ice' ? [0.85, 0.92, 1] : [0.6, 0.66, 0.72];
          for (let a = 0; a < 4; a++)
            this.particles.emit(e.x + (Math.random() - 0.5), e.y + 0.2, e.z + (Math.random() - 0.5), (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2, (Math.random() - 0.5) * 3, r, 0.3, 0.6, 1, -6, 0.6);
          i.patch !== this._lastPatch && this.app.audio?.splash(i.patch);
        }
        this._lastPatch = i.patch;
        for (let r of n.grids) Math.abs(e.idx - r) <= 1 && this._lastGrid !== r && ((this._lastGrid = r), this.app.audio?.rumble(), (this.vehicle.vis.bv -= 0.4), this.app.input.rumble(0.3, 0.6, 180));
        for (let r of n.crowds) e.idx > r - 12 && e.idx < r + 4 && !(this._cheered || (this._cheered = new Set())).has(r) && (this._cheered.add(r), this.app.audio?.cheer());
      }
    }
    _racingLogic(t, e) {
      this._worldFx(t);
      let n = this.vehicle.phys;
      ((this._rt = (this._rt || 0) - t), this._rt <= 0 && !n.air && n.speed() > 6 && (n.offroad || n.slide > 0.25) && ((this._rt = 0.25), this.app.input.rumble(n.offroad ? 0.15 : 0, n.slide > 0.25 ? 0.2 : 0.12, 220)));
      let i = this.stage.track,
        r = this.vehicle.phys;
      this.maxIdx = Math.max(this.maxIdx, r.idx);
      for (let o = 0; o < i.splits.length; o++)
        if (this.splits[o] === void 0 && r.idx >= i.splits[o] && this.maxIdx >= i.splits[o]) {
          let l = this.time + this.penalty;
          this.splits[o] = l;
          let c = `Split ${o + 1}: ${Ie(l)}`;
          if (this.ref && this.ref.splits && this.ref.splits[o]) {
            let h = l - this.ref.splits[o];
            c += ` <b class="${h <= 0 ? 'good' : 'bad'}">${Ie(h, !0)}</b>`;
          }
          ((this._splitText = c), this.app.audio?.beep(660, 0.1));
        }
      if (r.idx >= i.finishIdx && this.maxIdx >= i.finishIdx - 2) {
        ((this.state = 'finished'),
          (this.final = this.time + this.penalty),
          this.hud.message(`FINISH<br><span>${Ie(this.final)}</span>`, 5, 'finish'),
          this.codriver.speak('Stage end. Good job!'),
          this.app.audio?.beep(990, 0.5));
        return;
      }
      let a = r.gq;
      (a && a.dist > i.halfW + 38 ? ((this.oob += t), this.oob > 0.4 && this.hud.message('OUT OF STAGE \u2014 RESETTING', 1, 'warn')) : (this.oob = 0),
        r.inWater && r.y < this.stage.biome.waterLevel - 0.6 && (this.oob += t * 2),
        this.oob > 2 && ((this.oob = 0), this.place(Math.max(i.startIdx, Math.min(this.maxIdx, r.idx) - 2), this.resetPen())),
        r.idx < this.maxIdx - 25 ? this._ww || (this.hud.message('WRONG WAY', 1.5, 'warn'), (this._ww = !0)) : (this._ww = !1),
        e.throttle > 0.5 && r.speed() < 0.6 ? ((this.stuck += t), this.stuck > 4 && (this.hud.message('STUCK? PRESS R TO RESET', 2, 'warn'), (this.stuck = 0))) : (this.stuck = 0));
    }
    _effects(t) {
      let e = this.vehicle,
        n = e.phys,
        i = n.gq;
      if ((e.updateDirt(t, i?.surface), e.dmg.engine > 0.35 && Math.random() < e.dmg.engine * t * 30)) {
        let x = Math.sin(n.yaw),
          p = Math.cos(n.yaw),
          g = e.spec.engine === 'electric' ? -0.6 : 0.6,
          v = 0.25 + e.dmg.engine * 0.4;
        this.particles.emit(n.x + x * g, n.y + 1, n.z + p * g, Math.random() - 0.5, 1.5 + Math.random(), Math.random() - 0.5, [v, v, v], 0.5, 1.6, 2.2, -0.1, 0.45);
      }
      if (!i || n.air) return;
      let r = i.surface,
        o = (n.speed() * 0.06 * (r.loose ?? 0.5) + n.slide * 3 + n.wheelspin * 2.5) * (t * 60) * (this.app.settings.quality >= 1 ? 1 : 0.5),
        l = Math.floor(o + Math.random());
      if (l <= 0) return;
      let c = Math.sin(n.yaw),
        h = Math.cos(n.yaw),
        u = e.params.b,
        d = e.spec.width * 0.45,
        f = n.inWater ? [0.75, 0.85, 0.95] : r.dust,
        m = [f[0] * 0.72, f[1] * 0.72, f[2] * 0.72];
      l = Math.min(l, 6);
      for (let x = 0; x < l; x++) {
        let p = x % 2 ? 1 : -1,
          g = n.x - c * u + h * d * p,
          v = n.z - h * u - c * d * p,
          y = -0.25 - Math.random() * 0.3,
          _ = r.name === 'Snow' || r.name === 'Deep Snow' || n.inWater;
        this.particles.emit(
          g,
          n.y + 0.15,
          v,
          c * n.u * y + (Math.random() - 0.5) * 2,
          0.6 + Math.random() * 1.6 + n.wheelspin,
          h * n.u * y + (Math.random() - 0.5) * 2,
          m,
          _ ? 0.7 : 0.45,
          0.7 + Math.random() * (r.loose ? 1.4 : 0.5),
          _ ? 2.4 : 1.8,
          _ ? 0 : -0.3,
          r.name === 'Tarmac' && n.slide < 0.1 ? 0.08 : 0.34,
        );
      }
    }
    result() {
      return {
        stage: this.cfg.stageDef,
        time: this.final ?? this.time + this.penalty,
        rawTime: this.time,
        penalty: this.penalty,
        splits: this.splits,
        resets: this.resets,
        hits: this.hits,
        damage: { ...this.vehicle.dmg },
      };
    }
    render() {
      this.app.composer ? this.app.composer.render() : this.app.renderer.render(this.app.scene, this.app.camera);
    }
    dispose() {
      let t = this.app.scene;
      (t.remove(this.stage.group),
        t.remove(this.vehicle.root),
        t.remove(this.particles.points),
        t.remove(this.fx.tracks.mesh),
        this.fx.dispose(),
        this.stage.dispose(),
        this.vehicle.root.traverse((e) => {
          e.geometry && e.geometry.dispose();
        }),
        this.hud.destroy(),
        this.touch?.destroy(),
        this.app.audio?.stopEngine(),
        this.app.audio?.stopAmbient(),
        window.speechSynthesis && window.speechSynthesis.cancel());
    }
  };
var So = [
    {
      key: 'engine',
      name: 'Motor / Engine',
      icon: '\u2699\uFE0F',
      prices: [900, 2e3, 3800],
      desc: ['Street Kit: +10% power, +6% top speed', 'Sport Kit: +20% power, +12% top speed', 'Rally Spec: +30% power, +18% top speed'],
    },
    {
      key: 'gearbox',
      name: 'Gearbox / Controller',
      icon: '\u{1F529}',
      prices: [600, 1400, 2800],
      desc: ['Quick shift: +6% acceleration', 'Close ratio: +12% acceleration, +8% top speed', 'Sequential: +18% acceleration, +12% top speed'],
    },
    { key: 'tyres', name: 'Tyre Compound', icon: '\u{1F6DE}', prices: [500, 1200, 2500], desc: ['Sport compound: +3.5% grip', 'Rally compound: +7% grip', 'Works compound: +10.5% grip'] },
    {
      key: 'suspension',
      name: 'Suspension',
      icon: '\u{1FA9B}',
      prices: [700, 1600, 3e3],
      desc: ['Uprated dampers: softer landings', 'Long travel: big landings hurt less, better off-road', 'Works coilovers: best landings and rough-ground grip'],
    },
    { key: 'brakes', name: 'Brakes', icon: '\u{1F6D1}', prices: [400, 1e3, 2e3], desc: ['+12% braking', '+24% braking', '+36% braking'] },
    { key: 'weight', name: 'Weight Reduction', icon: '\u{1FAB6}', prices: [600, 1500, 3e3], desc: ['-5% weight', '-10% weight', '-15% weight'] },
    { key: 'boost', name: 'Boost System', icon: '\u26A1', prices: [700, 1600, 3200], desc: ['+25% boost duration, more push', '+50% duration', '+75% duration'] },
    { key: 'armor', name: 'Roll Cage & Armour', icon: '\u{1F6E1}\uFE0F', prices: [500, 1200, 2400], desc: ['+20% durability', '+40% durability', '+60% durability'] },
  ],
  Pr = [
    { key: 'stock', name: 'All-Rounder', price: 0, desc: 'Decent everywhere, great nowhere.' },
    { key: 'gravel', name: 'Gravel Knobblies', price: 700, desc: 'More grip on gravel, dirt and sand; slightly worse on tarmac.' },
    { key: 'tarmac', name: 'Tarmac Slicks', price: 700, desc: 'Big grip on tarmac; poor on loose surfaces and snow.' },
    { key: 'snow', name: 'Snow Studs', price: 900, desc: 'Huge grip on snow and ice; a little worse on tarmac.' },
    { key: 'turf', name: 'Turf Tyres', price: 700, desc: 'Grip on grass, fairways and lawns. Mowers love them.' },
  ],
  bf = [
    { key: 'gearing', name: 'Gearing', min: -1, max: 1, step: 0.1, left: 'Acceleration', right: 'Top speed' },
    { key: 'stiff', name: 'Tyre / Spring Stiffness', min: -1, max: 1, step: 0.1, left: 'Soft & forgiving', right: 'Sharp & twitchy' },
    { key: 'lock', name: 'Steering Lock', min: -1, max: 1, step: 0.1, left: 'Less', right: 'More' },
    { key: 'bias', name: 'Brake Bias', min: 0.45, max: 0.8, step: 0.01, left: 'Rear', right: 'Front' },
    { key: 'handbrake', name: 'Handbrake Bite', min: -1, max: 1, step: 0.1, left: 'Gentle', right: 'Savage' },
    { key: 'ride', name: 'Ride Height', min: -1, max: 1, step: 0.1, left: 'High (rough stages)', right: 'Low (smooth stages)' },
  ],
  Ai = ['#f3f1ea', '#111111', '#c8102e', '#ff7a1a', '#ffd21a', '#c8f03c', '#39b54a', '#1c8a3a', '#2f4f2a', '#1fa3d6', '#2a5db0', '#1a2a6a', '#7a2ad8', '#ff4f8b', '#8a5a32', '#9aa0a6', '#d4af37', '#40e0d0'],
  Eo = [
    { key: 'steel', name: 'Steel' },
    { key: 'chrome', name: 'Chrome' },
    { key: 'black', name: 'Black' },
    { key: 'gold', name: 'Gold' },
    { key: 'color', name: 'Accent' },
  ],
  wf = {
    roofrack: 'Roof Rack',
    snorkel: 'Snorkel',
    mudflaps: 'Mud Flaps',
    beacon: 'Amber Beacon',
    none: 'None',
    golfbag: 'Golf Bag',
    cooler: 'Cooler',
    flamingo: 'Lawn Flamingo',
    cone: 'Traffic Cone',
    flag: 'Safety Flag',
    antenna: 'Whip Antenna',
    spoiler: 'Rear Wing',
    lightbar: 'Light Bar',
    trophy: 'Trophy',
  },
  Th = { none: 'Off', lime: 'Turf Lime', cyan: 'Cyan', pink: 'Hot Pink', purple: 'Purple', red: 'Red', gold: 'Gold' },
  Ah = { white: 'Standard', warm: 'Warm Halogen', blue: 'Ice Blue' },
  Rh = { auto: 'Class default', beep: 'Golf Cart Beep', toot: 'Tractor Toot', honk: 'Car Honk', truck: 'Air Horn', duck: 'Rubber Duck', tune: 'Victory Tune' },
  Ch = { default: 'Class default', orange: 'Orange', blue: 'Blue', green: 'Green', purple: 'Purple', pink: 'Pink' },
  Mf = { none: 'Clean', stripes: 'Racing Stripes', checker: 'Checkers', flames: 'Flames', number: 'Race Number', camo: 'Camo', lightning: 'Lightning' };
var Lr = {
    tough: { name: 'Built Tough', desc: 'Your machine takes 25% less damage.' },
    repair: { name: 'Pit Wizards', desc: 'Service park repairs take 35% less time (Championship).' },
    early: { name: 'Eagle Eyes', desc: 'Pace notes are called earlier, so you have more time to react.' },
    cash: { name: 'Sponsor Magnets', desc: 'Earn 20% more credits from every stage.' },
    grip: { name: 'Tyre Whisperers', desc: '+3% grip on every surface.' },
    boost: { name: 'Boost Junkies', desc: 'Boost lasts 25% longer.' },
    tune: { name: 'Engine Tweakers', desc: '+4% top speed from a secret map.' },
    calm: { name: 'Cool Heads', desc: 'Resetting to the road costs 3 s instead of 5 s.' },
  },
  Ih = [
    {
      id: 'bogey',
      team: 'The Bogey Boys',
      color: '#2a5db0',
      codriver: 'Angus "Mulligan" McTavish',
      mechanic: 'Hamish Doig',
      perk: 'tough',
      voice: { lang: 'en-GB', rate: 1.12, pitch: 0.85 },
      bio: 'Three generations of Highland greenkeepers. They have rebuilt carts with baler twine.',
    },
    {
      id: 'lawnorder',
      team: 'Lawn & Order',
      color: '#39b54a',
      codriver: 'Dolores Pruett',
      mechanic: 'Earl "Wrench" Hollis',
      perk: 'repair',
      voice: { lang: 'en-US', rate: 1.2, pitch: 1.25 },
      bio: 'Retired traffic cop and her neighbour Earl. Nothing on four wheels scares them.',
    },
    {
      id: 'forewheel',
      team: 'Fore Wheel Drive',
      color: '#ff7a1a',
      codriver: 'Skip Fairbanks',
      mechanic: 'Chip Delgado',
      perk: 'early',
      voice: { lang: 'en-US', rate: 1.15, pitch: 1 },
      bio: 'Ex-caddie who knows every bend by heart and calls them a beat early.',
    },
    {
      id: 'clubhouse',
      team: 'Clubhouse Racing',
      color: '#7a2ad8',
      codriver: 'Penelope Ashworth-Smythe',
      mechanic: 'Rupert Gale',
      perk: 'cash',
      voice: { lang: 'en-GB', rate: 1.25, pitch: 1.2 },
      bio: 'Old money, new money and a great deal of sponsor money.',
    },
    {
      id: 'sandtrap',
      team: 'Sand Trap Squad',
      color: '#e2b24a',
      codriver: 'Kofi Mensah',
      mechanic: 'Wanjiru Kamau',
      perk: 'grip',
      voice: { lang: 'en-GB', rate: 1.1, pitch: 0.95 },
      bio: 'Desert and savanna specialists. Wanjiru reads tyre wear like a book.',
    },
    {
      id: 'divot',
      team: 'Divot Diggers',
      color: '#e24a2b',
      codriver: 'Bruce "Roo" Dawson',
      mechanic: 'Sheila Watts',
      perk: 'boost',
      voice: { lang: 'en-AU', rate: 1.2, pitch: 0.95 },
      bio: 'If it has a battery or a fuel tank, Sheila can make it go faster for a bit.',
    },
    {
      id: 'mulch',
      team: 'Team Mulch Mayhem',
      color: '#ffd21a',
      codriver: 'Sven Lindqvist',
      mechanic: 'Astrid Berg',
      perk: 'tune',
      voice: { lang: 'en-GB', rate: 1.05, pitch: 0.75 },
      bio: 'Swedish lawn-tractor racing champions. Their engine maps are a closely guarded secret.',
    },
    {
      id: 'menagerie',
      team: 'The Grass Menagerie',
      color: '#ff4f8b',
      codriver: 'Yuki Tanaka',
      mechanic: 'Kenji Mori',
      perk: 'calm',
      voice: { lang: 'en-US', rate: 1.18, pitch: 1.15 },
      bio: 'Mountain-pass veterans. Unflappable, even when you are sideways into a ditch.',
    },
  ],
  We = Object.fromEntries(Ih.map((s) => [s.id, s]));
var Wn = (s) => String(s).replace(/[&<>"]/g, (t) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[t]);
function Sf(s, t) {
  let e = s.prototype;
  ((e.garageEntry = function () {
    let i = this.app.profile;
    return i.garage[this.gv || i.current] || this.app.currentEntry();
  }),
    (e.perfStats = function (i, r) {
      let a = We[this.app.profile.crew],
        o = Qi(i, r, a),
        l = Qi(i, { mods: {}, tune: {} }, null),
        c = (h, u, d, f, m) => `<div class="pstat"><span>${h}</span><i><b style="width:${Math.min(100, (d / f) * 100)}%"></b><u style="width:${Math.min(100, (u / f) * 100)}%"></u></i><em>${m(u)}</em></div>`;
      return `<div class="pstats">
      ${c('Top speed', o.vTop * 3.6, l.vTop * 3.6, 130, (h) => h.toFixed(0) + ' km/h')}
      ${c('Acceleration', o.F0 / o.m, l.F0 / l.m, 8, (h) => h.toFixed(2) + ' m/s\xB2')}
      ${c('Grip', o.grip, l.grip, 1.4, (h) => (h * 100).toFixed(0) + '%')}
      ${c('Braking', o.brakeF / o.m, l.brakeF / l.m, 13, (h) => h.toFixed(1) + ' m/s\xB2')}
      ${c('Weight', 1e3 - o.m, 1e3 - l.m, 1e3, () => o.m.toFixed(0) + ' kg')}
      ${c('Durability', o.durability, l.durability, 3, (h) => (h * 100).toFixed(0) + '%')}
      ${c('Boost', o.boostDur, l.boostDur, 8, (h) => h.toFixed(1) + ' s')}
    </div>`;
    }),
    (e.prRating = function (i, r) {
      let a = Qi(i, r || { mods: {}, tune: {} }, We[this.app.profile.crew]);
      return Math.round(a.vTop * 3.6 * 2.2 + (a.F0 / a.m) * 28 + a.grip * 90 + (a.brakeF / a.m) * 6 + a.durability * 25 + a.boostDur * 4);
    }),
    (e.prBadge = function (i, r) {
      let a = this.prRating(i, r.setup),
        o = a >= 420 ? 'S' : a >= 380 ? 'A' : a >= 340 ? 'B' : a >= 300 ? 'C' : 'D',
        l = r.stats || {};
      return `<p class="meta"><span class="pr pr${o}">${o} \xB7 PR ${a}</span> \xB7 ${(l.km || 0).toFixed(1)} km \xB7 ${l.stages || 0} stages \xB7 ${l.wins || 0} wins</p>`;
    }),
    (e.s_garage = function () {
      let i = this.app.profile,
        r = this.garageEntry(),
        a = me[r.id];
      this.gtab = this.gtab || 'perf';
      let l = Object.values(i.garage)
          .filter((u) => t.includes(me[u.id].cls))
          .map((u) => `<button class="veh-chip ${u.id === r.id ? 'sel' : ''}" data-a="gsel" data-v="${u.id}">${On.find((d) => d.id === me[u.id].cls).icon} ${Wn(me[u.id].name)}</button>`)
          .join(''),
        c = [
          ['perf', 'Performance'],
          ['tyres', 'Tyres'],
          ['tune', 'Tuning'],
          ['paint', 'Paint & Parts'],
          ['share', 'Share Build'],
        ]
          .map(([u, d]) => `<button class="tab ${this.gtab === u ? 'sel' : ''}" data-a="gtab" data-v="${u}">${d}</button>`)
          .join(''),
        h = '';
      return (
        this.gtab === 'perf'
          ? (h = this.g_perf(r, a))
          : this.gtab === 'tyres'
            ? (h = this.g_tyres(r))
            : this.gtab === 'tune'
              ? (h = this.g_tune(r))
              : this.gtab === 'paint'
                ? (h = this.g_paint(r, a))
                : this.gtab === 'dealer'
                  ? (h = this.g_dealer())
                  : (h = this.g_share(r, a)),
        `<div class="panel left wide garage">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>Garage</h1><div class="credits">${i.credits.toLocaleString()} cr</div></div>
      <div class="veh-list">${l}</div>
      <div class="gtop"><div><h2 class="vname">${Wn(a.name)}</h2><p class="meta">${Wn(a.desc)}</p>
        <p class="meta">${a.drive} \xB7 ${a.engine === 'electric' ? 'Electric' : 'Petrol'} \xB7 ${a.mass} kg \xB7 Boost: ${a.boost === 'regen' ? 'Regen (brake & downhill)' : a.boost === 'mulch' ? 'Mulch (cut grass)' : 'Nitro'}</p>
        ${this.prBadge(a, r)}
        ${i.current === r.id ? '<span class="badge">Your active vehicle</span>' : `<button class="mini" data-a="gactive" data-v="${r.id}">Make active</button>`}</div>
        ${this.perfStats(a, r.setup)}</div>
      <div class="tabs">${c}</div>
      <div class="tabbody">${h}</div>
    </div>`
      );
    }),
    (e.g_perf = function (i) {
      let r = this.app.profile,
        a = i.setup.mods;
      return `<div class="parts">${So.map((o) => {
        let l = a[o.key] || 0,
          c = o.prices[l],
          h = [0, 1, 2].map((u) => `<i class="${u < l ? 'on' : ''}"></i>`).join('');
        return `<div class="part"><div class="pi">${o.icon}</div><div class="pn"><b>${o.name}</b><div class="pips">${h}</div>
        <small>${l < 3 ? 'Next: ' + o.desc[l] : 'Maxed: ' + o.desc[2]}</small></div>
        ${l < 3 ? `<button class="buy ${r.credits >= c ? '' : 'no'}" data-a="gbuy" data-v="${o.key}">${c.toLocaleString()} cr</button>` : '<span class="maxed">MAX</span>'}
        ${l > 0 ? `<button class="mini ghost" data-a="gsell" data-v="${o.key}" title="Sell back one level for half price">\u2212</button>` : ''}</div>`;
      }).join('')}</div>`;
    }),
    (e.g_tyres = function (i) {
      let r = this.app.profile,
        a = i.tyres || ['stock'],
        o = i.setup.mods.tyreType || 'stock';
      return `<p class="meta">Pick the right rubber for each world: gravel for Scotland & Kenya, slicks for Japan, studs for Sweden, turf for golf-course stages.</p>
      <div class="parts">${Pr.map((l) => {
        let c = a.includes(l.key);
        return `<div class="part ${o === l.key ? 'cur' : ''}"><div class="pi">\u{1F6DE}</div><div class="pn"><b>${l.name}</b><small>${l.desc}</small></div>
        ${o === l.key ? '<span class="maxed">FITTED</span>' : c ? `<button class="buy" data-a="gfit" data-v="${l.key}">Fit</button>` : `<button class="buy ${r.credits >= l.price ? '' : 'no'}" data-a="gtyre" data-v="${l.key}">${l.price} cr</button>`}</div>`;
      }).join('')}</div>`;
    }),
    (e.g_tune = function (i) {
      let r = i.setup.tune;
      return `<p class="meta">Tuning is free. Changes apply from your next stage.</p>${bf
        .map((a) => {
          let o = r[a.key] ?? (a.key === 'bias' ? 0.62 : 0);
          return `<label class="tune"><b>${a.name}</b><input type="range" min="${a.min}" max="${a.max}" step="${a.step}" value="${o}" data-c="gtune" data-k="${a.key}"><span class="tl"><em>${a.left}</em><em>${a.right}</em></span></label>`;
        })
        .join('')}<button class="mini" data-a="gtunereset">Reset to default</button>`;
    }),
    (e.g_paint = function (i, r) {
      let a = i.look,
        o = (c) =>
          `<div class="swrow"><span>${{ body: 'Body', accent: 'Accent / decals', seat: 'Seats', roof: 'Roof / canopy', helmet: 'Helmet', suit: 'Race suit' }[c]}</span><div class="sws">${Ai.map((h) => `<button class="sw ${String(a[c] || '').toLowerCase() === h ? 'sel' : ''}" style="background:${h}" data-a="gpaint" data-v="${c}|${h}"></button>`).join('')}<input type="color" value="${/^#[0-9a-f]{6}$/i.test(a[c] || '') ? a[c] : '#ffffff'}" data-c="gcolor" data-k="${c}"></div></div>`,
        l = (c, h, u) => `<select data-c="glook" data-k="${c}">${h.map((d) => `<option value="${d}" ${String(a[c]) === String(d) ? 'selected' : ''}>${(u && u[d]) || d}</option>`).join('')}</select>`;
      return `${['body', 'accent', 'seat', 'roof'].map(o).join('')}
      <div class="grid2">
        <label>Rims ${l(
          'rims',
          Eo.map((c) => c.key),
          Object.fromEntries(Eo.map((c) => [c.key, c.name])),
        )}</label>
        <label>Rim style <select data-c="glook" data-k="rimStyle">${zd.map((c, h) => `<option value="${h}" ${+a.rimStyle === h ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
        <label>Livery ${l('decal', uh, Mf)}</label>
        <label>Race number <input type="number" min="0" max="99" value="${a.number ?? 7}" data-c="glook" data-k="number"></label>
        <label>Accessory ${l('accessory', dh, wf)}</label>
        <label>Underglow ${l('underglow', Object.keys(Th), Th)}</label>
        <label>Headlights ${l('headlight', Object.keys(Ah), Ah)}</label>
        <label>Horn (H key / L3) ${l('horn', Object.keys(Rh), Rh)} <button class="mini ghost" data-a="ghorn">Test</button></label>
        <label>Boost flame colour ${l('flame', Object.keys(Ch), Ch)}</label>
        <label>&nbsp;<button class="mini" data-a="grandom">Randomise look</button> <button class="mini ghost" data-a="glookreset">Reset</button></label>
      </div>`;
    }),
    (e.g_dealer = function () {
      let i = this.app.profile;
      return `<p class="meta">More classes arrive later in development. Owned vehicles keep their own upgrades and paint.</p><div class="dealer">${Gs.filter((a) => t.includes(a.cls))
        .map((a) => {
          let o = !!i.garage[a.id];
          return `<div class="dcard ${this.preview === a.id ? 'sel' : ''}"><b>${On.find((l) => l.id === a.cls).icon} ${Wn(a.name)}</b><small>${Wn(a.desc)}</small>
        <div class="dstats">${a.top} km/h \xB7 ${a.drive} \xB7 ${a.mass} kg \xB7 PR ${this.prRating(a)}</div>
        <div class="drow"><button class="mini ghost" data-a="gpreview" data-v="${a.id}">View</button>${o ? '<span class="maxed">OWNED</span>' : `<button class="buy ${i.credits >= a.price ? '' : 'no'}" data-a="gbuyveh" data-v="${a.id}">${a.price.toLocaleString()} cr</button>`}</div></div>`;
        })
        .join('')}</div>`;
    }),
    (e.g_share = function (i, r) {
      let a = 'TB1-' + btoa(unescape(encodeURIComponent(JSON.stringify({ id: i.id, tune: i.setup.tune, look: i.look, tyre: i.setup.mods.tyreType }))));
      return `<p class="meta">Share your paint job and tuning setup with friends. Codes carry the look and tuning; performance parts still have to be bought.</p>
      <label>Your build code for ${Wn(r.name)}<textarea readonly class="code">${a}</textarea></label>
      <button class="mini" data-a="gcopy">Copy code</button>
      <label>Paste a build code<textarea class="code" id="importcode" placeholder="TB1-..."></textarea></label>
      <button class="mini" data-a="gimport">\u2B07 Apply code</button>`;
    }));
  let n = function () {
    let i = this.el.querySelector('.panel'),
      r = i ? i.scrollTop : 0;
    this.go(this.screen);
    let a = this.el.querySelector('.panel');
    a && (a.scrollTop = r);
  };
  ((e.rerender = n),
    (e.a_gtab = function (i) {
      ((this.gtab = i), (this.preview = null), this.rerender());
    }),
    (e.a_gsel = function (i) {
      ((this.gv = i), (this.preview = null), this.rerender());
    }),
    (e.a_gactive = function (i) {
      ((this.app.profile.current = i), (this.q.vehicle = i), this.app.save(), this.rerender());
    }),
    (e.a_gbuy = function (i) {
      let r = this.app.profile,
        a = this.garageEntry(),
        o = So.find((h) => h.key === i),
        l = a.setup.mods[i] || 0;
      if (l >= 3) return;
      let c = o.prices[l];
      if (r.credits < c) return this.toast('Not enough credits \u2014 race some more stages!');
      ((r.credits -= c), (a.setup.mods[i] = l + 1), this.app.save(), this.app.audio.cash(), this.toast(`${o.name} upgraded to level ${l + 1}`), this.rerender());
    }),
    (e.a_gsell = function (i) {
      let r = this.app.profile,
        a = this.garageEntry(),
        o = So.find((c) => c.key === i),
        l = a.setup.mods[i] || 0;
      l <= 0 || ((r.credits += Math.round(o.prices[l - 1] / 2)), (a.setup.mods[i] = l - 1), this.app.save(), this.rerender());
    }),
    (e.a_gtyre = function (i) {
      let r = this.app.profile,
        a = this.garageEntry(),
        o = Pr.find((l) => l.key === i);
      if (r.credits < o.price) return this.toast('Not enough credits');
      ((r.credits -= o.price), (a.tyres = [...new Set([...(a.tyres || ['stock']), i])]), (a.setup.mods.tyreType = i), this.app.save(), this.app.audio.cash(), this.rerender());
    }),
    (e.a_gfit = function (i) {
      let r = this.garageEntry();
      ((r.setup.mods.tyreType = i), this.app.save(), this.rerender());
    }),
    (e.c_gtune = function (i, r) {
      let a = this.garageEntry();
      ((a.setup.tune[r.dataset.k] = +i), this.app.save());
      let o = this.el.querySelector('.pstats');
      o && (o.outerHTML = this.perfStats(me[a.id], a.setup));
    }),
    (e.a_gtunereset = function () {
      let i = this.garageEntry();
      ((i.setup.tune = { gearing: 0, stiff: 0, lock: 0, bias: 0.62, handbrake: 0, ride: 0 }), this.app.save(), this.rerender());
    }),
    (e.a_gpaint = function (i) {
      let [r, a] = i.split('|'),
        o = this.garageEntry();
      ((o.look = { ...o.look, [r]: a }), this.app.save(), this.rerender());
    }),
    (e.c_gcolor = function (i, r) {
      let a = this.garageEntry();
      ((a.look = { ...a.look, [r.dataset.k]: i }), this.app.save());
    }),
    (e.c_glook = function (i, r) {
      let a = this.garageEntry(),
        o = r.dataset.k;
      ((a.look = { ...a.look, [o]: o === 'rimStyle' || o === 'number' ? Math.max(0, Math.min(99, +i || 0)) : i }), this.app.save());
    }),
    (e.a_grandom = function () {
      let i = this.garageEntry(),
        r = (a) => a[Math.floor(Math.random() * a.length)];
      ((i.look = {
        ...i.look,
        body: r(Ai),
        accent: r(Ai),
        seat: r(Ai),
        roof: r(Ai),
        helmet: r(Ai),
        suit: r(Ai),
        rims: r(Eo).key,
        rimStyle: Math.floor(Math.random() * 5),
        decal: r(uh),
        number: Math.floor(Math.random() * 99) + 1,
        accessory: r(dh),
      }),
        this.app.save(),
        this.rerender());
    }),
    (e.a_glookreset = function () {
      let i = this.garageEntry();
      ((i.look = eo(i.id).look), this.app.save(), this.rerender());
    }),
    (e.a_ghorn = function () {
      let i = this.garageEntry(),
        r = { cart: 'beep', mower: 'toot', kart: 'beep', atv: 'honk', utv: 'honk', buggy: 'duck', tuktuk: 'toot', kei: 'honk', scooter: 'duck', monster: 'truck' },
        a = i.look.horn && i.look.horn !== 'auto' ? i.look.horn : _y[me[i.id].cls];
      ((this.app.audio._hornT = 0), this.app.audio.horn(a));
    }),
    (e.a_gpreview = function (i) {
      ((this.preview = i), this.rerender());
    }),
    (e.a_gbuyveh = function (i) {
      let r = this.app.profile,
        a = me[i];
      if (!r.garage[i]) {
        if (r.credits < a.price) return this.toast('Not enough credits');
        ((r.credits -= a.price),
          (r.garage[i] = eo(i)),
          (this.gv = i),
          (this.preview = null),
          this.app.save(),
          this.app.audio.cash(),
          this.toast(`${a.name} added to your garage!`),
          (this.gtab = 'paint'),
          this.rerender());
      }
    }),
    (e.a_gcopy = function () {
      let i = this.el.querySelector('textarea.code');
      i.select();
      try {
        navigator.clipboard.writeText(i.value);
      } catch {
        document.execCommand('copy');
      }
      this.toast('Build code copied');
    }),
    (e.a_gimport = function () {
      let i = (this.el.querySelector('#importcode').value || '').trim();
      try {
        let r = JSON.parse(decodeURIComponent(escape(atob(i.replace(/^TB1-/, ''))))),
          a = this.app.profile.garage[r.id];
        if (!a) return this.toast(`You need to own the ${me[r.id]?.name || 'vehicle'} to use this build.`);
        (r.look && (a.look = { ...a.look, ...r.look }),
          r.tune && (a.setup.tune = { ...a.setup.tune, ...r.tune }),
          r.tyre && (a.tyres || []).includes(r.tyre) && (a.setup.mods.tyreType = r.tyre),
          (this.gv = r.id),
          this.app.save(),
          this.toast('Build applied!'),
          this.rerender());
      } catch {
        this.toast('That code did not work.');
      }
    }),
    (e.s_crew = function () {
      let i = this.app.profile;
      return `<div class="panel left wide">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>Pick Your Crew</h1></div>
      <p class="meta">Your co-driver calls the pace notes in their own voice. Your mechanic keeps the machine alive. Each crew brings one perk.</p>
      <div class="crews">${Ih.map(
        (r) => `<div class="crew ${i.crew === r.id ? 'sel' : ''}" style="--cc:${r.color}">
        <div class="ch"><div class="av">${r.codriver
          .split(' ')
          .filter((a) => /^[A-Z]/.test(a))
          .slice(0, 2)
          .map((a) => a[0])
          .join('')}</div><div><b>${Wn(r.team)}</b><small>Co-driver: ${Wn(r.codriver)}<br>Mechanic: ${Wn(r.mechanic)}</small></div></div>
        <div class="perk">${Lr[r.perk].name}: <span>${Lr[r.perk].desc}</span></div>
        <p>${Wn(r.bio)}</p>
        <div class="drow"><button class="mini ghost" data-a="crewvoice" data-v="${r.id}">Hear co-driver</button>${i.crew === r.id ? '<span class="maxed">YOUR CREW</span>' : `<button class="buy" data-a="crewpick" data-v="${r.id}">Sign crew</button>`}</div>
      </div>`,
      ).join('')}</div></div>`;
    }),
    (e.a_crewpick = function (i) {
      if (this.app.profile.champ && this.app.profile.champ.active) return this.toast("You can't change crew mid-season.");
      ((this.app.profile.crew = i), this.app.save(), this.toast(`${We[i].team} signed!`), this.rerender());
    }),
    (e.a_crewvoice = function (i) {
      let r = We[i],
        a = window.speechSynthesis;
      if (!a) return this.toast('Speech is not available in this browser.');
      a.cancel();
      let o = new SpeechSynthesisUtterance(`${r.codriver.split(' ')[0].replace(/"/g, '')} here. Left three into right two tightens. Caution! Jump. One hundred.`),
        l = a.getVoices();
      ((o.voice = l.find((c) => c.lang === r.voice.lang) || l.find((c) => c.lang && c.lang.startsWith('en')) || null), (o.rate = r.voice.rate), (o.pitch = r.voice.pitch), a.speak(o));
    }));
}
var Po = {};
Nf(Po, {
  DIFFICULTY: () => Ri,
  POINTS: () => Ef,
  POWER_POINTS: () => Tf,
  REPAIR_MIN: () => Af,
  SEASON_LEN: () => Lh,
  SERVICE_BUDGET: () => Xs,
  TOURS: () => Dh,
  classRefParams: () => Uh,
  classify: () => Ci,
  currentStageDef: () => Dr,
  driverColor: () => Ro,
  driverName: () => Ur,
  driverTeam: () => Hh,
  finishRally: () => Oh,
  idealTime: () => kh,
  leaderRef: () => Gh,
  medalTargets: () => Io,
  newSeason: () => Nh,
  rallyFinished: () => zh,
  rallyStageIndices: () => Rf,
  recordStage: () => Bh,
  repairMinutes: () => Co,
  rivalTimes: () => kr,
  serviceDueAfter: () => Fh,
  standingsList: () => Ao,
  startRally: () => To,
});
var Ri = [
    { key: 'rookie', name: 'Rookie', base: 1.3, restarts: !0, desc: 'Relaxed rivals. Restarts allowed.' },
    { key: 'amateur', name: 'Amateur', base: 1.19, restarts: !0, desc: 'A fair fight. Restarts allowed.' },
    { key: 'pro', name: 'Pro', base: 1.11, restarts: !1, desc: 'Fast, tidy rivals. No restarts.' },
    { key: 'legend', name: 'Legend', base: 1.055, restarts: !1, desc: 'Near-perfect rivals. Upgrades needed. No restarts.' },
  ],
  Lh = [
    { key: 3, name: 'Short', desc: '3 stages per rally \xB7 ~40 min season' },
    { key: 5, name: 'Standard', desc: '5 stages per rally \xB7 ~1 hr season' },
    { key: 10, name: 'Long', desc: '10 stages per rally \xB7 ~2.5 hr season' },
    { key: 20, name: 'Full', desc: 'All 20 stages of every rally \xB7 the full 100' },
  ],
  Dh = [
    { key: 'classic', name: 'Classic', desc: '5 rallies: Scotland, Florida, Sweden, Kenya, Japan' },
    { key: 'new', name: 'New Worlds', desc: '10 rallies: Australia \u2192 Norway' },
    { key: 'world', name: 'World Tour', desc: 'All 15 rallies' },
  ],
  Ef = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1],
  Tf = [5, 4, 3, 2, 1],
  wy = [600, 460, 390, 330, 290, 250, 215, 185, 160, 140, 120, 100, 85],
  My = [4e3, 3e3, 2400, 2e3, 1600, 1300, 1050, 850, 650, 500, 400, 300, 200],
  Xs = 30,
  Af = { engine: 40, tyres: 6, steer: 22, susp: 30, body: 15 },
  Sy = [
    { name: 'Gordon "Gopher" Fairweather', team: 'Bunker Hill Motorsport', color: '#2a5db0', fav: 'scotland' },
    { name: 'Marguerite Ostrander', team: 'Pine Valley Pensioners', color: '#ff7a3d', fav: 'florida' },
    { name: 'Tadashi Kurosawa', team: 'Touge Turf Club', color: '#ff4f8b', fav: 'japan' },
    { name: 'Ingrid Halvorsen', team: 'Nordic Clippers', color: '#ffd21a', fav: 'sweden' },
    { name: 'Juma Otieno', team: 'Rift Valley Rallying', color: '#e24a2b', fav: 'kenya' },
    { name: 'Billy-Ray Puckett', team: 'Gator Bait Racing', color: '#39b54a', fav: 'florida' },
    { name: 'Fiona MacLeod', team: 'Tartan Turbo', color: '#1a2a6a', fav: 'scotland' },
    { name: 'Pedro "Putt" Alvarez', team: 'Hole-in-One Racing', color: '#c8102e', fav: 'kenya' },
    { name: 'Henrietta Clump', team: 'Clump & Daughters', color: '#7a2ad8', fav: 'sweden' },
    { name: 'Lars "Lawnboy" Eklund', team: 'Sn\xF6plog Sport', color: '#1fa3d6', fav: 'sweden' },
    { name: 'Akira Shibata', team: 'Sakura Speed', color: '#d4af37', fav: 'japan' },
    { name: 'Doris Wexley', team: 'Bingo Night Racing', color: '#40e0d0', fav: 'florida' },
  ];
function Rf(s, t = 20) {
  if (s >= t) return [...Array(t).keys()];
  let e = [];
  for (let n = 0; n < s; n++) e.push(Math.round((n * (t - 1)) / (s - 1 || 1)));
  return [...new Set(e)];
}
var Ph = new Map();
function kh(s, t) {
  let e = s.id + ':' + t.vTop.toFixed(2) + ':' + t.grip.toFixed(3) + ':' + (t.F0 / t.m).toFixed(2) + ':' + s.weather;
  if (Ph.has(e)) return Ph.get(e);
  let n = Ir(s),
    i = 9.81,
    r = Ve[s.surface],
    a = _n[s.weather] || _n.clear,
    o = r.mu * a.grip * t.grip * 0.95,
    l = n.startIdx,
    c = n.finishIdx,
    h = c - l + 1,
    u = new Float32Array(h);
  for (let x = 0; x < h; x++) {
    let p = Math.abs(n.kap[l + x]);
    u[x] = Math.min(t.vTop, p > 1e-4 ? Math.sqrt((o * i) / p) : t.vTop);
  }
  u[0] = 0;
  let d = t.F0 / t.m;
  for (let x = 0; x < h - 1; x++) {
    let p = u[x] / t.vTop,
      g = p < 0.3 ? 1 : Math.pow(kt((1 - p) / 0.7, 0, 1), 0.55),
      v = (n.py[l + x + 1] - n.py[l + x]) / ue,
      y = Math.min(d * g, o * i) - (r.rr + v) * i - (t.drag * u[x] * u[x]) / t.m;
    u[x + 1] = Math.min(u[x + 1], Math.sqrt(Math.max(0.5, u[x] * u[x] + 2 * Math.max(0.2, y) * ue)));
  }
  let f = Math.min(t.brakeF / t.m, o * i) * 0.9;
  for (let x = h - 2; x >= 0; x--) u[x] = Math.min(u[x], Math.sqrt(u[x + 1] * u[x + 1] + 2 * f * ue));
  let m = 0;
  for (let x = 0; x < h - 1; x++) m += ue / Math.max(0.5, (u[x] + u[x + 1]) / 2);
  return (Ph.set(e, m), m);
}
function Uh(s) {
  let t = Gs.find((e) => e.cls === s && e.rep) || Gs.find((e) => e.cls === s && e.price === 0) || Gs.find((e) => e.cls === s);
  return Qi(t, { mods: {}, tune: {} }, null);
}
function Nh(s) {
  let t = Mr(`season:${Date.now()}`),
    e = new Ge(t),
    n = Sy.map((a, o) => ({ id: 'ai' + o, ...a, skill: +(0.15 + e.next() * 0.85).toFixed(3) }))
      .sort(() => e.next() - 0.5)
      .slice(0, 11),
    i = Hn.map((a) => a.id),
    r = s.tour === 'world' ? i : s.tour === 'new' ? i.filter((a) => !vh.includes(a)) : vh.slice();
  return {
    active: !0,
    seed: t,
    tour: s.tour || 'classic',
    cls: s.cls,
    vehicle: s.vehicle,
    crew: s.crew,
    diff: s.diff,
    len: s.len,
    order: r,
    round: 0,
    rivals: n,
    standings: Object.fromEntries([['you', 0], ...n.map((a) => [a.id, 0])]),
    rally: null,
    history: [],
    started: Date.now(),
  };
}
function To(s) {
  let t = s.order[s.round];
  return (
    (s.rally = {
      world: t,
      stages: Rf(s.len, Ws(t)),
      next: 0,
      totals: Object.fromEntries([['you', 0], ...s.rivals.map((e) => [e.id, 0])]),
      results: [],
      damage: { engine: 0, tyres: 0, steer: 0, susp: 0, body: 0 },
      penalties: 0,
      dnf: {},
    }),
    s.rally
  );
}
function Dr(s) {
  let t = s.rally;
  if (!t) return null;
  let e = Gn(t.world, t.stages[t.next]);
  return ((e.power = t.next === t.stages.length - 1), e);
}
function Fh(s, t) {
  let e = s.rally,
    n = s.len <= 3 ? 1 : 2;
  return t < e.stages.length && t % n === 0;
}
function kr(s, t) {
  let e = Ri.find((a) => a.key === s.diff) || Ri[1],
    n = kh(t, Uh(s.cls)),
    i = new Ge(Mr(`${s.seed}:${t.id}`)),
    r = {};
  for (let a of s.rivals) {
    let o = e.base * (1 + (1 - a.skill) * 0.1) * (1 - 0.012 * s.round);
    (a.fav === t.world && (o *= 0.98), (o *= 1 + (i.next() + i.next() + i.next() - 1.5) * 0.03));
    let l = n * o;
    (i.chance(0.07) && (l += i.range(5, 25)), i.chance(0.006) && (l += 300), (r[a.id] = l));
  }
  return r;
}
function Ci(s) {
  return Object.entries(s)
    .map(([t, e]) => ({ id: t, t: e }))
    .sort((t, e) => t.t - e.t);
}
function Bh(s, t, e) {
  let n = s.rally,
    i = kr(s, t);
  i.you = e;
  for (let [c, h] of Object.entries(i)) n.totals[c] += h;
  let r = Ci(i),
    a = r.findIndex((c) => c.id === 'you') + 1,
    o = { def: { id: t.id, name: t.name, index: t.index, world: t.world, power: t.power }, times: i, pos: a };
  (n.results.push(o), n.next++);
  let l = wy[a - 1] || 60;
  return ((l += Math.round(t.length / 10)), { res: o, cls: r, pos: a, credits: l });
}
function zh(s) {
  return s.rally && s.rally.next >= s.rally.stages.length;
}
function Oh(s) {
  let t = s.rally,
    e = Ci(t.totals),
    n = {};
  e.forEach((c, h) => {
    n[c.id] = Ef[h] || 0;
  });
  let i = t.results[t.results.length - 1];
  Ci(i.times)
    .slice(0, 5)
    .forEach((c, h) => {
      n[c.id] = (n[c.id] || 0) + Tf[h];
    });
  for (let [c, h] of Object.entries(n)) s.standings[c] = (s.standings[c] || 0) + h;
  let a = e.findIndex((c) => c.id === 'you') + 1,
    o = My[a - 1] || 150;
  (s.history.push({ world: t.world, pos: a, points: n.you || 0, time: t.totals.you }), (s.rally = null), s.round++);
  let l = s.round >= s.order.length;
  return (l && (s.active = !1), { overall: e, pts: n, pos: a, credits: o, seasonOver: l });
}
function Ao(s) {
  return Object.entries(s.standings)
    .map(([t, e]) => ({ id: t, p: e }))
    .sort((t, e) => e.p - t.p);
}
function Ur(s, t, e = 'You') {
  return t === 'you' ? e : s.rivals.find((n) => n.id === t)?.name || t;
}
function Hh(s, t) {
  return s.rivals.find((e) => e.id === t)?.team || '';
}
function Ro(s, t) {
  return s.rivals.find((e) => e.id === t)?.color || '#c8f03c';
}
function Co(s, t) {
  let e = t === 'repair' ? 0.65 : 1,
    n = {};
  for (let [i, r] of Object.entries(Af)) n[i] = Math.ceil(Math.abs(s[i] || 0) * r * e);
  return n;
}
function Io(s, t = 'cart') {
  let e = kh(s, Uh(t));
  return { gold: e * 1.1, silver: e * 1.2, bronze: e * 1.32 };
}
function Gh(s, t) {
  let e = kr(s, t),
    n = Math.min(...Object.values(e)),
    i = Ir(t),
    r = i.finishIdx - i.startIdx;
  return { time: n, splits: i.splits.map((a) => ((n * (a - i.startIdx)) / r) * 1.03) };
}
var cn = (s) => String(s).replace(/[&<>"]/g, (t) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[t]),
  Nr = (s) => s + (['th', 'st', 'nd', 'rd'][s % 100 > 10 && s % 100 < 14 ? 0 : s % 10 < 4 ? s % 10 : 0] || 'th');
function Cf(s, t) {
  let e = s.prototype;
  ((e.champ = function () {
    return this.app.profile.champ && this.app.profile.champ.active ? this.app.profile.champ : null;
  }),
    (e.s_champ = function () {
      let n = this.champ();
      return n ? this.champHub(n) : this.champSetup();
    }),
    (e.champSetup = function () {
      let n = this.app.profile,
        i = (this.cs = this.cs || { cls: 'cart', diff: 'amateur', len: 5, vehicle: null, tour: 'classic' });
      i.tour = i.tour || 'classic';
      let r = Object.keys(n.garage).filter((u) => me[u].cls === i.cls);
      r.includes(i.vehicle) || (i.vehicle = r[0] || null);
      let a = We[n.crew],
        o = On.filter((u) => t.includes(u.id))
          .map((u) => `<button class="opt ${i.cls === u.id ? 'sel' : ''}" data-a="cscls" data-v="${u.id}"><b>${u.icon} ${u.cup}</b><small>${u.name}</small></button>`)
          .join(''),
        l =
          r.map((u) => `<button class="veh-chip ${i.vehicle === u ? 'sel' : ''}" data-a="csveh" data-v="${u}">${cn(me[u].name)}</button>`).join('') ||
          `<p class="meta">You don't own a vehicle in this class yet \u2014 visit the Garage dealer.</p>`,
        c = Ri.map((u) => `<button class="opt ${i.diff === u.key ? 'sel' : ''}" data-a="csdiff" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join(''),
        h = Lh.map((u) => `<button class="opt ${i.len === u.key ? 'sel' : ''}" data-a="cslen" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join('');
      return `<div class="panel left wide champ">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>New Championship</h1></div>
      <p class="meta">Rally against 11 rival crews. The last stage of every rally is the <b>Power Stage</b> with bonus points. New-world rallies have 5 stages each.</p>
      <h3>Calendar</h3><div class="opts">${Dh.map((u) => `<button class="opt ${i.tour === u.key ? 'sel' : ''}" data-a="cstour" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join('')}</div>
      <h3>Cup</h3><div class="opts">${o}</div>
      <h3>Vehicle</h3><div class="veh-list">${l}</div>
      <h3>Difficulty</h3><div class="opts four">${c}</div>
      <h3>Season length</h3><div class="opts four">${h}</div>
      <h3>Crew</h3><p class="meta">${a ? `<b>${cn(a.team)}</b> \u2014 co-driver ${cn(a.codriver)} \xB7 ${Lr[a.perk].name}` : 'No crew signed'} <button class="mini ghost" data-a="nav" data-v="crew">Change</button> <small>(locked for the season)</small></p>
      <button class="go" data-a="csstart" ${i.vehicle ? '' : 'disabled'}>START SEASON</button>
    </div>`;
    }),
    (e.a_cscls = function (n) {
      ((this.cs.cls = n), this.rerender());
    }),
    (e.a_csveh = function (n) {
      ((this.cs.vehicle = n), (this.app.profile.current = n), this.rerender());
    }),
    (e.a_csdiff = function (n) {
      ((this.cs.diff = n), this.rerender());
    }),
    (e.a_cslen = function (n) {
      ((this.cs.len = +n), this.rerender());
    }),
    (e.a_cstour = function (n) {
      ((this.cs.tour = n), this.rerender());
    }),
    (e.a_csstart = function () {
      let n = this.app.profile,
        i = this.cs;
      i.vehicle && ((n.champ = Nh({ cls: i.cls, vehicle: i.vehicle, crew: n.crew, diff: i.diff, len: i.len, tour: i.tour })), To(n.champ), (n.current = i.vehicle), this.app.save(), this.go('champ'));
    }),
    (e.champHub = function (n) {
      let i = this.app.profile,
        r = n.rally,
        a = On.find((d) => d.id === n.cls),
        o = Ri.find((d) => d.key === n.diff),
        l = n.order
          .map((d, f) => {
            let m = nn[d],
              x = n.history[f],
              p = x ? `<span class="done">${Nr(x.pos)} \xB7 +${x.points} pts</span>` : f === n.round ? '<span class="now">NOW</span>' : '<span class="up">upcoming</span>';
            return `<div class="cal ${f === n.round ? 'cur' : ''}" style="--acc:${m.accent}">${Mn(d)}<b>${m.name}</b><small>${m.rally}</small>${p}</div>`;
          })
          .join(''),
        c = '';
      if (r) {
        let d = nn[r.world],
          f = r.stages
            .map((y, _) => {
              let T = r.results[_],
                M = this.stageName(r.world, y);
              return `<div class="srow ${_ === r.next ? 'next' : ''}"><span>SS${_ + 1}${_ === r.stages.length - 1 ? ' \u26A1' : ''}</span><b>${cn(M)}</b><em>${T ? `${Nr(T.pos)} \xB7 ${Ie(T.times.you)}` : _ === r.next ? 'next' : ''}</em></div>`;
            })
            .join(''),
          m = Ci(r.totals),
          x = m[0]?.t || 0,
          p = r.next > 0 ? this.classTable(n, m, x, 6) : '<p class="meta">No stages run yet.</p>',
          g = Dr(n),
          v =
            Object.entries(r.damage)
              .filter(([y, _]) => Math.abs(_) > 0.02)
              .map(([y, _]) => `${y} ${(Math.abs(_) * 100).toFixed(0)}%`)
              .join(' \xB7 ') || 'none';
        c = `<div class="cols2"><div><h3>${Mn(r.world, 'flagimg sm')} ${d.rally} \u2014 Stages</h3><div class="slist">${f}</div>
        <p class="meta">Damage carried: ${v}${r.penalties ? ` \xB7 Penalties: +${r.penalties}s` : ''}</p></div>
        <div><h3>Rally Overall</h3>${p}</div></div>
        <button class="go" data-a="chdrive">DRIVE SS${r.next + 1}: ${cn(g.name)}${g.power ? ' (POWER STAGE)' : ''}</button>`;
      }
      let u = `<table class="ctab">${Ao(n)
        .map(
          (d, f) =>
            `<tr class="${d.id === 'you' ? 'you' : ''}"><td>${f + 1}</td><td><i style="background:${d.id === 'you' ? '#c8f03c' : Ro(n, d.id)}"></i>${cn(Ur(n, d.id, i.name))}</td><td>${d.id === 'you' ? cn(We[n.crew]?.team || '') : cn(Hh(n, d.id))}</td><td><b>${d.p}</b></td></tr>`,
        )
        .join('')}</table>`;
      return `<div class="panel left wide champ">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>${a.icon} ${a.cup}</h1><div class="credits">${i.credits.toLocaleString()} cr</div></div>
      <p class="meta">${o.name} \xB7 ${n.len} stages per rally \xB7 ${cn(me[n.vehicle].name)} \xB7 ${cn(We[n.crew]?.team || '')}</p>
      <div class="calendar">${l}</div>
      ${c}
      <h3>Championship Standings</h3>${u}
      <div class="btns left">${r && r.next === 0 ? '<button data-a="nav" data-v="garage">Garage (upgrade before the rally)</button>' : ''}<button data-a="chabandon" class="danger">Abandon season</button></div>
    </div>`;
    }),
    (e.stageName = function (n, i) {
      return Ey(n, i);
    }),
    (e.classTable = function (n, i, r, a = 10) {
      let o = this.app.profile,
        l = i.findIndex((h) => h.id === 'you'),
        c = i.slice(0, a);
      return (
        l >= a && c.push(i[l]),
        `<table class="ctab">${c
          .map((h) => {
            let u = i.indexOf(h);
            return `<tr class="${h.id === 'you' ? 'you' : ''}"><td>${u + 1}</td><td><i style="background:${h.id === 'you' ? '#c8f03c' : Ro(n, h.id)}"></i>${cn(Ur(n, h.id, o.name))}</td><td>${Ie(h.t)}</td><td>${u === 0 ? '' : Ie(h.t - r, !0)}</td></tr>`;
          })
          .join('')}</table>`
      );
    }),
    (e.a_chdrive = function () {
      let n = this.champ();
      if (!n) return;
      let i = Dr(n),
        r = this.app.profile,
        a = r.garage[n.vehicle],
        o = n.rally,
        l = Gh(n, i),
        c = Ci(o.totals),
        h = c.findIndex((u) => u.id === 'you') + 1;
      this.app.startRace({
        stageDef: i,
        spec: me[a.id],
        setup: a.setup,
        look: a.look,
        crew: We[n.crew],
        damage: { ...o.damage },
        reference: l,
        mode: 'champ',
        posText: o.next > 0 ? `Rally P${h} \xB7 SS${o.next + 1}/${o.stages.length}` : `SS1/${o.stages.length}`,
        onFinish: (u) => this.champFinished(u),
      });
    }),
    (e.a_chabandon = function () {
      confirm('Abandon this championship season? Progress will be lost.') && ((this.app.profile.champ = null), this.app.save(), this.go('champ'));
    }),
    (e.champFinished = function (n, i = !1) {
      let r = this.champ();
      if (!r) return;
      let a = this.app.profile,
        o = r.rally,
        l = this.app.race.cfg.stageDef,
        c = n.time;
      if (i) {
        let v = kr(r, l);
        c = Math.max(...Object.values(v)) + 60;
      }
      o.damage = i ? o.damage : { ...n.damage };
      let h = Bh(r, l, c),
        u = We[r.crew]?.perk === 'cash' ? 1.2 : 1,
        d = Math.round(h.credits * u);
      ((a.credits += d), a.stats.stages++, (a.stats.km += l.length / 1e3), h.pos === 1 && a.stats.wins++);
      {
        let v = a.garage[r.vehicle];
        v && ((v.stats = v.stats || {}), (v.stats.km = (v.stats.km || 0) + l.length / 1e3), (v.stats.stages = (v.stats.stages || 0) + 1), h.pos === 1 && (v.stats.wins = (v.stats.wins || 0) + 1));
      }
      let f = a.bests[l.id];
      (!i && (!f || c < f.time) && (a.bests[l.id] = { time: c, splits: n.splits, vehicle: r.vehicle }), this.app.save(), this.app.race?.hud.show(!1));
      let m = nn[l.world],
        x = o.next,
        p = h.cls[0].t,
        g = Ci(o.totals);
      ((this.overlay.className = 'overlay on'),
        (this.overlay.innerHTML = `<div class="dialog results wide">
      <div class="rflag">${Mn(l.world, 'flagimg lg')}</div>
      <h2>SS${x}: ${cn(l.name)}${l.power ? ' \u26A1' : ''}</h2><p class="meta">${m.rally}${i ? ' \xB7 <b style="color:#ff5a3c">RETIRED \u2014 time penalty applied</b>' : ''}</p>
      <div class="bigtime">${Ie(c)}</div><div class="pb">${Nr(h.pos)} ON STAGE \xB7 +${d} cr</div>
      <div class="cols2"><div><h3>Stage</h3>${this.classTable(r, h.cls, p, 8)}</div><div><h3>Rally Overall</h3>${this.classTable(r, g, g[0].t, 8)}</div></div>
      <div class="btns"><button data-a="chcontinue">Continue</button></div></div>`),
        this.app.audio.cash());
    }),
    (e.a_chcontinue = function () {
      let n = this.champ();
      if (((this.overlay.className = 'overlay'), (this.overlay.innerHTML = ''), this.app.endRace(), !n)) return this.go('champ');
      let i = n.rally;
      if (zh(n)) return this.rallyEnd();
      if (Fh(n, i.next)) return ((this.svc = null), this.go('service'));
      this.go('champ');
    }),
    (e.rallyEnd = function () {
      let n = this.app.profile.champ,
        i = this.app.profile,
        r = n.rally.world,
        a = nn[r],
        o = Oh(n),
        l = We[n.crew]?.perk === 'cash' ? 1.2 : 1,
        c = Math.round(o.credits * l),
        h = '';
      if (o.seasonOver) {
        let u = Ao(n),
          d = u.findIndex((f) => f.id === 'you') + 1;
        (d === 1
          ? ((c += 15e3), i.stats.titles++, (h = `<h2>Champions</h2><p>You are the ${cn(On.find((f) => f.id === n.cls).cup)} champion! +15,000 cr bonus.</p>`))
          : (h = `<h2>Season complete</h2><p>You finished ${Nr(d)} in the championship.</p>`),
          (h += `<h3>Final Standings</h3><table class="ctab">${u
            .slice(0, 12)
            .map((f, m) => `<tr class="${f.id === 'you' ? 'you' : ''}"><td>${m + 1}</td><td>${cn(Ur(n, f.id, i.name))}</td><td><b>${f.p}</b></td></tr>`)
            .join('')}</table>`));
      } else To(n);
      ((i.credits += c),
        this.app.save(),
        this.go('champ'),
        (this.overlay.className = 'overlay on'),
        (this.overlay.innerHTML = `<div class="dialog results wide">
      <div class="rflag">${Mn(r, 'flagimg lg')}</div><h2>${a.rally} \u2014 Final</h2>
      <div class="pb">${Nr(o.pos)} OVERALL \xB7 +${o.pts.you || 0} POINTS \xB7 +${c.toLocaleString()} cr</div>
      ${this.classTable(n, o.overall, o.overall[0].t, 10)}
      ${h}
      <div class="btns"><button data-a="closeov">${o.seasonOver ? 'Finish' : 'Next Rally'}</button></div></div>`),
        this.app.audio.cash());
    }),
    (e.a_closeov = function () {
      ((this.overlay.className = 'overlay'), (this.overlay.innerHTML = ''), this.go(this.champ() ? 'champ' : 'title'));
    }),
    (e.s_service = function () {
      let n = this.champ(),
        i = n.rally,
        r = this.app.profile,
        a = r.garage[n.vehicle],
        o = We[n.crew],
        l = Co(i.damage, o?.perk);
      this.svc = this.svc || { fix: Object.fromEntries(Object.keys(l).map((p) => [p, l[p] > 0])), tyre: a.setup.mods.tyreType || 'stock' };
      let c = this.svc,
        h = c.tyre !== (a.setup.mods.tyreType || 'stock') ? 3 : 0,
        u = Object.entries(c.fix).reduce((p, [g, v]) => p + (v ? l[g] : 0), 0) + h,
        d = Math.max(0, u - Xs),
        f = Object.keys(l)
          .map(
            (p) =>
              `<label class="svc ${l[p] ? '' : 'ok'}"><input type="checkbox" data-c="svcfix" data-k="${p}" ${c.fix[p] ? 'checked' : ''} ${l[p] ? '' : 'disabled'}><b>${{ engine: 'Engine / Motor', tyres: 'Tyres & Wheels', steer: 'Steering', susp: 'Suspension', body: 'Bodywork' }[p]}</b><span class="bar"><i style="width:${Math.abs(i.damage[p]) * 100}%"></i></span><em>${l[p] ? l[p] + ' min' : 'OK'}</em></label>`,
          )
          .join(''),
        m = (a.tyres || ['stock']).map((p) => `<option value="${p}" ${c.tyre === p ? 'selected' : ''}>${Pr.find((g) => g.key === p).name}</option>`).join(''),
        x = Dr(n);
      return `<div class="panel left champ">
      <div class="hdr"><h1>Service Park</h1></div>
      <p class="meta">${cn(o?.mechanic || 'Your mechanic')} has <b>${Xs} minutes</b>. Going over costs 10 s per minute late. ${o?.perk === 'repair' ? 'Pit Wizards: repairs 35% faster.' : ''}</p>
      ${f}
      <label>Tyres for the next stages (${Ve[x.surface].name} next) <select data-c="svctyre">${m}</select></label>
      <div class="svcsum ${d ? 'over' : ''}">Time used: <b>${u} / ${Xs} min</b>${d ? ` \xB7 Late by ${d} min \u2192 +${d * 10}s penalty` : ''}</div>
      <button class="go" data-a="svcdone">LEAVE SERVICE</button></div>`;
    }),
    (e.c_svcfix = function (n, i) {
      ((this.svc.fix[i.dataset.k] = n), this.rerender());
    }),
    (e.c_svctyre = function (n) {
      ((this.svc.tyre = n), this.rerender());
    }),
    (e.a_svcdone = function () {
      let n = this.champ(),
        i = n.rally,
        r = this.app.profile,
        a = r.garage[n.vehicle],
        o = this.svc,
        l = Co(i.damage, We[n.crew]?.perk),
        c = 0;
      for (let [u, d] of Object.entries(o.fix)) d && ((c += l[u]), (i.damage[u] = 0));
      o.tyre !== (a.setup.mods.tyreType || 'stock') && ((c += 3), (a.setup.mods.tyreType = o.tyre));
      let h = Math.max(0, c - Xs);
      (h && ((i.totals.you += h * 10), (i.penalties += h * 10)), (this.svc = null), this.app.save(), this.go('champ'), h && this.toast(`Late out of service: +${h * 10}s`));
    }));
}
function Ey(s, t) {
  return Gn(s, t).name;
}
var Vh = ['cart', 'mower', 'kart', 'atv', 'utv', 'buggy', 'tuktuk', 'kei', 'scooter', 'monster'],
  If = {
    blizzard: '\u{1F328}\uFE0F',
    sandstorm: '\u{1F3DC}\uFE0F',
    hail: '\u{1F9CA}',
    monsoon: '\u{1F327}\uFE0F',
    heatwave: '\u{1F525}',
    mist: '\u{1F301}',
    rainbow: '\u{1F308}',
    aurora: '\u{1F30C}',
    windy: '\u{1F4A8}',
    dawn: '\u{1F305}',
    dusk: '\u{1F306}',
    clear: '\u2600\uFE0F',
    overcast: '\u2601\uFE0F',
    drizzle: '\u{1F326}\uFE0F',
    storm: '\u26C8\uFE0F',
    fog: '\u{1F32B}\uFE0F',
    golden: '\u{1F307}',
    haze: '\u{1F324}\uFE0F',
    safari: '\u2600\uFE0F',
    snowfall: '\u{1F328}\uFE0F',
    arctic: '\u2744\uFE0F',
    night: '\u{1F319}',
  },
  qs = class {
    constructor(t) {
      ((this.app = t),
        (this.el = document.createElement('div')),
        (this.el.className = 'menu'),
        t.uiRoot.appendChild(this.el),
        (this.overlay = document.createElement('div')),
        (this.overlay.className = 'overlay'),
        t.uiRoot.appendChild(this.overlay),
        (this.loader = document.createElement('div')),
        (this.loader.className = 'loader'),
        t.uiRoot.appendChild(this.loader),
        (this.screen = null),
        (this.q = { world: 'scotland', stage: 0, weather: 'default', vehicle: t.profile.current }),
        this.el.addEventListener('click', (e) => this._click(e)),
        this.overlay.addEventListener('click', (e) => this._click(e)),
        this.el.addEventListener('change', (e) => this._change(e)),
        this.overlay.addEventListener('change', (e) => this._change(e)));
      for (let e of [this.el, this.overlay]) e.addEventListener('input', (n) => this._slide(n));
    }
    showroomSpec() {
      if (!this.screen || this.screen === 'results') return null;
      if (this.screen === 'garage' && this.preview) return { spec: me[this.preview], look: null, offset: 0.3 };
      let t = this.screen === 'quick' ? this.q.vehicle : this.screen === 'garage' ? this.gv || this.app.profile.current : this.app.profile.current,
        e = this.app.profile.garage[t] || this.app.currentEntry();
      return e ? { spec: me[e.id], look: e.look, offset: this.screen === 'title' ? 0.22 : this.screen === 'crew' ? 0.33 : 0.3 } : null;
    }
    go(t, e) {
      if (((this.screen = t), (this.overlay.innerHTML = ''), (this.overlay.className = 'overlay'), !t)) {
        ((this.el.innerHTML = ''), (this.el.style.display = 'none'));
        return;
      }
      this.el.style.display = '';
      let n = this['s_' + t];
      ((this.el.innerHTML = n ? n.call(this, e) : ''), (this.el.scrollTop = 0), this._after?.(), (this._after = null));
    }
    update(t) {}
    loading(t, e) {
      if (!t) {
        this.loader.className = 'loader';
        return;
      }
      let n = e ? landOf(e) : null,
        i = e ? this.app.profile.bests[e.id] : null;
      ((this.loader.style.backgroundImage = e && e.id ? `url(stages/${String(e.id).replace(/-r$/, '')}.webp)` : ''), (this.loader.innerHTML = `<div class="ld"><div class="ldflag">${n ? Mn(n.id, 'flagimg lg') : ''}</div><h2>${e ? e.name : ''}</h2><p>${n ? n.rally : ''} \xB7 ${e ? (e.length / 1e3).toFixed(2) + ' km \xB7 ' + Ve[e.surface].name + ' \xB7 ' + (_n[e.weather]?.name || '') : ''}</p>${e ? `<div class="ldmap">${this.stageMap(e)}</div><p class="meta">${i ? 'Your record: ' + Ie(i.time) : 'No record yet'}</p>` : ''}<div class="spin" role="progressbar" aria-label="Loading the stage"><i></i></div><p class="tip">${Pf[Math.floor(Math.random() * Pf.length)]}</p></div>`),
        (this.loader.className = 'loader on'));
    }
    _click(t) {
      let e = t.target.closest('[data-a]');
      if (!e) return;
      let n = e.dataset.a,
        i = e.dataset.v;
      this.app.audio.click();
      let r = this['a_' + n];
      r && r.call(this, i, e);
    }
    _change(t) {
      let e = t.target;
      if (!e.dataset.c) return;
      let n = this['c_' + e.dataset.c];
      n && n.call(this, e.type === 'checkbox' ? e.checked : e.value, e);
    }
    _slide(t) {
      let e = t.target;
      if (e.type !== 'range' || e.dataset.c !== 'set') return;
      let n = e.dataset.k;
      ((this.app.settings[n] = +e.value), this.applySetting(n));
      let i = e.closest('label')?.querySelector('output');
      i && (i.textContent = this.showVal(n, +e.value));
    }
    s_title() {
      let t = this.app.profile;
      return `<div class="title-screen">
      <div class="logo"><div class="l1">Off<span>Course</span>Rally</div><div class="l2">WORLD MOWER &amp; CART RALLY</div></div>
      <div class="main-menu">
        <button class="big" data-a="nav" data-v="quick">Quick Race</button>
        <button class="big" data-a="nav" data-v="champ">Championship <small>${t.champ && t.champ.active ? `Season in progress \xB7 Rally ${t.champ.round + 1} of ${t.champ.order.length}` : '15 worlds \xB7 11 rival crews \xB7 Power Stages'}</small></button>
        <button class="big" data-a="nav" data-v="garage">Garage &amp; Mods <small>parts \xB7 tyres \xB7 tuning \xB7 paint \xB7 dealer</small></button>
        <button class="big" data-a="nav" data-v="crew">Pick Your Crew <small>${We[t.crew]?.team || 'No crew signed'}</small></button>
        <button class="big" data-a="nav" data-v="settings">Settings</button>
        <button class="big" data-a="nav" data-v="about">\u2139\uFE0F About</button>
      </div>
      <div class="profile-chip">${t.credits.toLocaleString()} cr \xB7 ${me[t.current]?.name || ''}</div>
      <div class="credit">Produced by Jack Orville Rose Jr.</div>
    </div>`;
    }
    s_quick() {
      let t = this.q,
        e = this.app.profile,
        n = nn[t.world],
        i = nf(t.world),
        r = Hn.map(
          (u) =>
            `<button class="world-card ${u.id === t.world ? 'sel' : ''}" data-a="qworld" data-v="${u.id}" style="--acc:${u.accent}"><span class="wf">${Mn(u.id)}</span><b>${u.name}</b><small>${u.rally}</small></button>`,
        ).join(''),
        a = i
          .map((u, d) => {
            let f = e.bests[u.id],
              m = (e.medals || {})[u.id];
            return `<button class="stage-row ${d === t.stage ? 'sel' : ''}" data-a="qstage" data-v="${d}"><span class="sn">${d + 1}</span><span class="nm">${u.name}${u.expert ? ' <em>EXPERT</em>' : ''}</span><span class="meta">${(u.length / 1e3).toFixed(2)} km \xB7 ${Ve[u.surface].name} \xB7 ${If[u.weather] || ''}${u.weather2 ? '\u2192' + (If[u.weather2] || '') : ''}</span><span class="bt">${m ? Ii[m] + ' ' : ''}${f ? Ie(f.time) : ''}</span></button>`;
          })
          .join(''),
        o = Object.values(e.garage)
          .filter((u) => Vh.includes(me[u.id].cls))
          .map((u) => {
            let d = me[u.id];
            return `<button class="veh-chip ${u.id === t.vehicle ? 'sel' : ''}" data-a="qveh" data-v="${u.id}">${On.find((f) => f.id === d.cls).icon} ${d.name}</button>`;
          })
          .join(''),
        l = ['default', 'changing', ...Object.keys(_n)]
          .map((u) => `<option value="${u}" ${t.weather === u ? 'selected' : ''}>${u === 'default' ? 'Stage default' : u === 'changing' ? 'Changing (weather turns mid-stage)' : _n[u].name}</option>`)
          .join(''),
        c = i[t.stage],
        h = me[t.vehicle];
      return `<div class="panel left wide">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>Quick Race</h1><button class="mini" data-a="qrandom">Random stage</button><div class="credits">${this.medalCount()}</div></div>
      <div class="world-row">${r}</div>
      <p class="blurb">${Mn(n.id, 'flagimg sm')} <b>${n.rally}</b> \u2014 ${n.blurb}</p>
      <div class="cols">
        <div class="stage-list">${a}</div>
        <div class="side">
          <h3>${c.name}</h3>
          <p class="meta">Stage ${t.stage + 1} of ${Ws(t.world)} \xB7 ${(c.length / 1e3).toFixed(2)} km \xB7 ${Ve[c.surface].name}${c.expert ? ' \xB7 Expert' : ''}</p>
          ${this.stageMap(c)}
          ${this.medalLine(c)}
          <label>Weather &amp; time <select data-c="qwx">${l}</select></label>
          <h3>Vehicle</h3>
          <div class="veh-list">${o}</div>
          <p class="meta">${h.desc}</p>
          ${this.statBars(h)}
          <button class="go" data-a="qstart">START STAGE</button>
        </div>
      </div>
    </div>`;
    }
    stageMap(t) {
      let e;
      try {
        e = Ir(t);
      } catch {
        return '';
      }
      let n = Math.max(0, e.startIdx - 8),
        i = Math.min(e.n - 1, e.finishIdx + 8),
        r = 1e9,
        a = -1e9,
        o = 1e9,
        l = -1e9,
        c = 1e9,
        h = -1e9;
      for (let b = n; b <= i; b++) ((r = Math.min(r, e.px[b])), (a = Math.max(a, e.px[b])), (o = Math.min(o, e.pz[b])), (l = Math.max(l, e.pz[b])), (c = Math.min(c, e.py[b])), (h = Math.max(h, e.py[b])));
      let u = 300,
        d = 170,
        f = 12,
        m = Math.min((u - 2 * f) / (a - r || 1), (d - 2 * f) / (l - o || 1)),
        x = (u - (a - r) * m) / 2,
        p = (d - (l - o) * m) / 2,
        g = (b) => `${(u - x - (e.px[b] - r) * m).toFixed(1)},${(p + (l - e.pz[b]) * m).toFixed(1)}`,
        v = [];
      for (let b = n; b <= i; b += 3) v.push(g(b));
      let y = (b, w, I = 5) => {
          let [L, D] = g(b).split(',');
          return `<circle cx="${L}" cy="${D}" r="${I}" fill="${w}" stroke="#000" stroke-width="1.5"/>`;
        },
        _ = [],
        T = e.finishIdx - e.startIdx;
      for (let b = e.startIdx; b <= e.finishIdx; b += 4) _.push(`${(((b - e.startIdx) / T) * u).toFixed(1)},${(46 - ((e.py[b] - c) / Math.max(5, h - c)) * 40).toFixed(1)}`);
      let M = uo(e).filter((b) => b.i >= e.startIdx && b.i <= e.finishIdx),
        A = M.filter((b) => b.mods.includes('hairpin')).length,
        R = e.crests.filter((b) => b.big && b.i >= e.startIdx && b.i <= e.finishIdx).length;
      return `<div class="smap"><svg viewBox="0 0 ${u} ${d}"><polyline points="${v.join(' ')}" fill="none" stroke="#0b130d" stroke-width="7" stroke-linejoin="round"/><polyline points="${v.join(' ')}" fill="none" stroke="#c8f03c" stroke-width="3" stroke-linejoin="round"/>${e.splits.map((b) => y(b, '#6aa0ff', 4)).join('')}${y(e.startIdx, '#3aff4a')}${y(e.finishIdx, '#ff3a2a')}</svg>
      <svg class="elev" viewBox="0 0 ${u} 50" preserveAspectRatio="none"><polyline points="0,50 ${_.join(' ')} ${u},50" fill="rgba(200,240,60,.18)" stroke="#c8f03c" stroke-width="1.5"/></svg>
      <div class="smeta"><span>\u2195 ${(h - c).toFixed(0)} m climb range</span><span>\u21AA ${M.length} corners</span><span>H ${A} hairpins</span><span>\u2934 ${R} jumps</span></div></div>`;
    }
    medalCount() {
      let t = Object.values(this.app.profile.medals || {});
      return `${Ii.gold} ${t.filter((e) => e === 'gold').length} gold \xB7 ${Ii.silver} ${t.filter((e) => e === 'silver').length} silver \xB7 ${Ii.bronze} ${t.filter((e) => e === 'bronze').length} bronze <small>of ${K_MAPS.length} maps</small>`;
    }
    medalLine(t) {
      let e = me[this.q.vehicle]?.cls || 'cart',
        n = Io(t, e);
      return `<div class="medals"><span>${Ii.gold} ${Ie(n.gold)}</span><span>${Ii.silver} ${Ie(n.silver)}</span><span>${Ii.bronze} ${Ie(n.bronze)}</span><small>${On.find((i) => i.id === e).name} targets</small></div>`;
    }
    statBars(t) {
      let e = (n, i) => `<div class="stat"><span>${n}</span><i style="--v:${Math.max(4, Math.min(100, i))}%"></i></div>`;
      return `<div class="stats">${e('Top speed', ((t.top - 35) / 60) * 100)}${e('Acceleration', ((t.power - 2.4) / 3) * 100)}${e('Handling', (t.steer * 0.6 + t.grip * 0.6 - 0.6) * 100)}${e('Toughness', (t.durability / 1.6) * 100)}${e('Off-road', t.offroad ? 85 : 40)}</div>`;
    }
    settingsPanel() {
      let t = this.app.settings,
        e = this.stab || 'sound',
        n = this.app,
        i = (u, d, f) => `<option value="${d}" ${String(t[u]) === String(d) ? 'selected' : ''}>${f}</option>`,
        r = (u, d, f, m) => `<label>${d} <select data-c="set" data-k="${u}">${f.map(([x, p]) => i(u, x, p)).join('')}</select>${m ? `<small>${m}</small>` : ''}</label>`,
        a = (u, d) => `<label class="chk"><input type="checkbox" ${t[u] ? 'checked' : ''} data-c="set" data-k="${u}"> ${d}</label>`,
        o = (u, d, f, m, x, p) =>
          `<label class="sld"><span>${d}</span><output>${this.showVal(u, t[u])}</output><input type="range" min="${f}" max="${m}" step="${x}" value="${t[u]}" data-c="set" data-k="${u}">${p ? `<small>${p}</small>` : ''}</label>`,
        l = (u, d, f) => o(u, d, 0, 1, 0.05, f),
        c = [
          ['sound', 'Sound'],
          ['picture', 'Picture'],
          ['driving', 'Driving'],
        ]
          .map(([u, d]) => `<button class="tab ${u === e ? 'sel' : ''}" data-a="stab" data-v="${u}" aria-pressed="${u === e}">${d}</button>`)
          .join(''),
        h;
      return (
        e === 'sound'
          ? (h = `
      ${a('mute', 'Mute all sound')}
      ${l('volume', 'Everything')}
      ${l('vol_engine', 'Vehicle engine', 'Plays a short rev as you change it.')}
      ${l('vol_road', 'Tires, road and wind')}
      ${l('vol_ambient', 'Weather and surroundings')}
      ${l('vol_effects', 'Crashes, horn and start lights')}
      ${l('vol_menu', 'Menu sounds')}
      ${a('voice', 'Spoken co-driver pace notes')}
      ${l('voiceVol', 'Co-driver voice')}`)
          : e === 'picture'
            ? (h = `
      ${r(
        'quality',
        'World detail',
        [
          [2, 'Ultra: dense grass, 4K shadows'],
          [1, 'High: grass, soft shadows'],
          [0, 'Performance: for older computers'],
        ],
        n.race ? 'Grass and scenery change on the next stage. The rest of this page changes right away.' : '',
      )}
      ${r('scale', 'Resolution', [
        [1.25, '125%: sharpest'],
        [1, '100%'],
        [0.75, '75%: faster'],
        [0.5, '50%: fastest'],
      ])}
      ${r('shadows', 'Shadows', [
        [2, 'Soft'],
        [1, 'Simple'],
        [0, 'Off: faster'],
      ])}
      ${a('glow', 'Glow and color effects (uses more graphics power)')}
      ${o('brightness', 'Brightness', 0.6, 1.6, 0.05)}
      ${o('fov', 'Field of view', 50, 90, 2, 'Wider shows more of the road and feels faster.')}
      ${o('shake', 'Camera shake', 0, 1, 0.1)}
      ${r('fpsCap', 'Frame rate limit', [
        [0, 'None'],
        [60, '60 FPS'],
        [30, '30 FPS: saves battery'],
      ])}
      ${a('showFps', 'Show the frame rate')}
      <button class="mini wide" data-a="fullscreen">\u26F6 ${document.fullscreenElement ? 'Leave full screen' : 'Full screen'}</button>`)
            : (h = `
      ${n.race ? '' : `<label>Driver name <input type="text" maxlength="24" value="${(n.profile.name || 'Driver').replace(/"/g, '')}" data-c="pname" class="txt"></label>`}
      ${r('units', 'Speed units', [
        ['kmh', 'km/h'],
        ['mph', 'mph'],
      ])}
      ${r('noteTiming', 'Pace note timing', [
        [0.8, 'Late'],
        [1, 'Normal'],
        [1.3, 'Early'],
      ])}
      ${r(
        'touch',
        'Touch controls',
        [
          ['auto', 'Auto (show on touch screens)'],
          ['on', 'Always on'],
          ['off', 'Off'],
        ],
        n.race ? 'Changes on the next stage.' : '',
      )}
      <h3>Controls</h3>
      <p class="meta">Controller: ${n.input.padName ? 'connected \u2014 ' + n.input.padName.slice(0, 40) : 'none detected yet (press any button on it)'}<br>Menus: D-pad or left stick to move \xB7 left and right change a setting \xB7 A select \xB7 B back \xB7 LB and RB change tab \xB7 right stick scrolls.</p>
      <p class="meta">Keyboard: W/\u2191 throttle \xB7 S/\u2193 brake &amp; reverse \xB7 A/D or \u2190/\u2192 steer \xB7 Space handbrake \xB7 Shift boost \xB7 R reset to road (+5s) \xB7 C / V next view \xB7 Esc pause.<br>Controller: RT throttle \xB7 LT brake and reverse \xB7 left stick steer \xB7 A or RB handbrake \xB7 LB boost \xB7 B fire \xB7 X recover to road \xB7 Select (View) or Y next view \xB7 hold D-pad down to restart \xB7 L3 or R3 horn \xB7 Start pause. Keyboard extras: F fire \xB7 T restart.</p>`),
        `<div class="tabs">${c}</div><div class="setbody">${h}</div><button class="mini wide" data-a="sreset">\u21BA Reset ${e === 'sound' ? 'sound' : e === 'picture' ? 'picture' : 'driving'} settings</button>`
      );
    }
    showVal(t, e) {
      return t === 'fov' ? `${e}\xB0` : `${Math.round(e * 100)}%`;
    }
    s_settings() {
      return `<div class="panel left settings">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>Settings</h1></div>
      ${this.settingsPanel()}
    </div>`;
    }
    redrawSettings(t) {
      let e = this.overlay.querySelector('.settings') || this.el.querySelector('.settings');
      if (!e) return;
      let n = e.querySelector('.hdr').outerHTML;
      ((e.innerHTML = n + this.settingsPanel()), (e.scrollTop = 0));
      let i = t && e.querySelector(t),
        r = this.app.padnav;
      i && r?.visible && r.focus(i);
    }
    a_stab(t) {
      ((this.stab = t), this.redrawSettings(`[data-a=stab][data-v=${t}]`));
    }
    a_sreset() {
      let t = to(),
        e = this.app.settings,
        n = {
          sound: ['mute', 'volume', 'vol_engine', 'vol_road', 'vol_ambient', 'vol_effects', 'vol_menu', 'voice', 'voiceVol'],
          picture: ['quality', 'scale', 'shadows', 'glow', 'brightness', 'fov', 'shake', 'fpsCap', 'showFps'],
          driving: ['units', 'noteTiming', 'touch'],
        }[this.stab || 'sound'];
      for (let i of n) e[i] = t[i];
      for (let i of n) this.applySetting(i);
      (this.app.save(), this.redrawSettings('[data-a=sreset]'));
    }
    a_fullscreen() {
      let t = () => this.redrawSettings('[data-a=fullscreen]');
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.() || Promise.resolve()).then(t, () => this.toast('Full screen needs a click or a key press. Try F11.'));
    }
    a_psettings() {
      this.app.race &&
        (this.app.audio.hush(!0),
        this.app.audio.ctx?.resume(),
        (this.overlay.className = 'overlay on'),
        (this.overlay.innerHTML = `<div class="dialog settings"><div class="hdr"><button class="back" data-a="psback" aria-label="Back to the pause menu">Back</button><h1>Settings</h1></div>${this.settingsPanel()}</div>`));
    }
    a_psback() {
      (this.app.audio.stopPreview(), this.app.audio.hush(!1), window.speechSynthesis && window.speechSynthesis.cancel(), this.showPause());
    }
    applySetting(t) {
      let e = this.app,
        n = e.settings,
        i = e.race;
      if (
        (t === 'volume' || t === 'mute' || t.startsWith('vol_')
          ? e.audio.applySettings(n)
          : t === 'voice' ||
            t === 'voiceVol' ||
            t === 'mute' ||
            (t === 'units' ? i?.hud.setUnits(n.units) : ['quality', 'scale', 'shadows', 'glow', 'brightness', 'fov', 'shake', 'showFps'].includes(t) && e.applyVideo()),
        i)
      ) {
        let r = i.codriver;
        ((r.enabled = n.voice !== !1 && !n.mute), (r.voice.volume = (n.voiceVol ?? 1) * n.volume), (r.lead = r.lead0 ? r.lead0 * n.noteTiming : r.lead));
      }
    }
    previewSetting(t) {
      let e = this.app,
        n = e.settings;
      if (t === 'volume' || t === 'vol_engine') e.audio.preview('engine', e.race?.cfg.spec || me[e.currentEntry().id]);
      else if (t === 'vol_road') e.audio.preview('road', e.race?.cfg.spec || me[e.currentEntry().id]);
      else if (t === 'vol_effects') e.audio.preview('effects');
      else if (t === 'vol_menu') e.audio.preview('menu');
      else if (t === 'voiceVol' && window.speechSynthesis && n.voice && !n.mute) {
        let i = window.speechSynthesis;
        (i.cancel(), i.resume());
        let r = new SpeechSynthesisUtterance('Left four over crest');
        ((r.volume = n.voiceVol * n.volume), (r.rate = 1.1), i.speak(r));
      }
    }
    s_about() {
      return `<div class="panel left">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">Back</button><h1>About</h1></div>
      <h2 class="about-logo">OffCourseRally</h2>
      <p>Rally ${Gs.length} vehicles, from golf carts and 1900s cars to tanks and hoverboards, over ${K_MAPS.length} maps in 15 countries and an off-road category. Corner calls, weapons, damage, crews, parts and a championship.</p>
      <p>The cars are original designs in the style of 1900 to 1970. The military machines are original designs too, at about 70% of full size so they fit the roads. Nobody rides on anything. They drive themselves.</p>
      <p class="credit-about">Produced by Jack Orville Rose Jr.</p>
      <p class="meta">Built with three.js. All 3D models, textures and sounds are generated in code.</p>
    </div>`;
    }
    a_nav(t) {
      this.go(t);
    }
    a_soon(t) {
      this.toast(`${t} arrives in a later milestone.`);
    }
    a_qworld(t) {
      ((this.q.world = t), (this.q.stage = 0), this.go('quick'));
    }
    a_qstage(t) {
      ((this.q.stage = +t), this.go('quick'));
    }
    a_qveh(t) {
      ((this.q.vehicle = t), (this.app.profile.current = t), this.app.save(), this.go('quick'));
    }
    c_qwx(t) {
      this.q.weather = t;
    }
    c_pname(t) {
      ((this.app.profile.name = String(t).slice(0, 24) || 'Driver'), this.app.save());
    }
    a_qrandom() {
      ((this.q.world = Hn[Math.floor(Math.random() * Hn.length)].id), (this.q.stage = Math.floor(Math.random() * Ws(this.q.world))), this.go('quick'));
    }
    c_set(t, e) {
      let n = e.dataset.k,
        i = this.app.settings;
      if (((i[n] = e.type === 'checkbox' || isNaN(+t) || n === 'units' ? t : +t), this.applySetting(n), e.type === 'range')) {
        let r = e.closest('label')?.querySelector('output');
        (r && (r.textContent = this.showVal(n, i[n])), this.previewSetting(n));
      }
      this.app.save();
    }
    a_qstart() {
      let t = Gn(this.q.world, this.q.stage);
      if (this.q.weather === 'changing') {
        let e = nn[t.world],
          n = e.weather.map((i) => i.v).filter((i) => i !== t.weather && !['night', 'aurora'].includes(i));
        (['night', 'aurora'].includes(t.weather) && (t.weather = 'overcast'), (t.weather2 = n[Math.floor(Math.random() * n.length)] || 'drizzle'), (t.changeAt = 0.3 + Math.random() * 0.4));
      } else this.q.weather !== 'default' && ((t.weather = this.q.weather), (t.weather2 = null));
      ((this.lastQuick = { ...this.q }), this.startStage(t, 'quick'));
    }
    startStage(t, e) {
      let n = this.app.profile,
        i = n.garage[this.q.vehicle] || this.app.currentEntry(),
        r = n.bests[t.id];
      this.app.startRace({ stageDef: t, spec: me[i.id], setup: i.setup, look: i.look, crew: We[n.crew], reference: r ? { splits: r.splits, time: r.time } : null, mode: e, kit: Object.assign({}, this.kopt), onFinish: (a) => this.finished(a, e) });
    }
    finished(t, e) {
      let n = this.app.profile,
        i = n.bests[t.stage.id],
        r = !i || t.time < i.time,
        a = Io(t.stage, me[this.q.vehicle]?.cls || 'cart'),
        o = t.time <= a.gold ? 'gold' : t.time <= a.silver ? 'silver' : t.time <= a.bronze ? 'bronze' : null;
      n.medals = n.medals || {};
      let l = { gold: 3, silver: 2, bronze: 1 };
      (o && l[o] > (l[n.medals[t.stage.id]] || 0) && (n.medals[t.stage.id] = o),
        r && (n.bests[t.stage.id] = { time: t.time, splits: t.splits, vehicle: this.q.vehicle }),
        n.stats.stages++,
        (n.stats.km += t.stage.length / 1e3));
      {
        let d = n.garage[this.q.vehicle];
        d && ((d.stats = d.stats || {}), (d.stats.km = (d.stats.km || 0) + t.stage.length / 1e3), (d.stats.stages = (d.stats.stages || 0) + 1));
      }
      let c = Math.round((150 + t.stage.length / 20 - t.penalty * 10) * (We[n.crew]?.perk === 'cash' ? 1.2 : 1));
      ((n.credits += Math.max(50, c)),
        this.app.save(),
        (this.results = { r: t, isBest: r, prev: i, earn: Math.max(50, c) }),
        (this.screen = 'results'),
        this.app.race?.hud.show(!1),
        (this.overlay.className = 'overlay on'));
      let h = landOf(t.stage),
        u = Object.entries(t.damage)
          .map(([d, f]) => `<span class="dmgchip ${Math.abs(f) > 0.5 ? 'bad' : Math.abs(f) > 0.15 ? 'mid' : ''}">${d} ${(Math.abs(f) * 100).toFixed(0)}%</span>`)
          .join('');
      ((this.overlay.innerHTML = `<div class="dialog results">
      <div class="rhead"><div class="rflag">${Mn(h.id, 'flagimg lg')}</div><div><h2>${t.stage.name}</h2><p class="meta">${h.rally} \xB7 Stage ${t.stage.index + 1}</p></div></div>
      <div class="rsum"><div class="bigtime">${Ie(t.time)}</div><div>${o ? `<div class="medal-won">${Ii[o]} ${o[0].toUpperCase() + o.slice(1)} medal</div>` : `<p class="meta">Bronze target ${Ie(a.bronze)}</p>`}${r ? '<div class="pb">New stage record</div>' : `<p class="meta">Record ${Ie(i.time)} (${Ie(t.time - i.time, !0)})</p>`}</div></div>
      ${((sp, pv) => { const col = sp.length + 1, own = [...sp, t.time], par = pv ? [...(pv.splits || []), pv.time] : null, cell = (v, k) => { if (!par || par[k] == null) return `<td>${Ie(v)}</td>`; const d = v - par[k]; return `<td class="${d < 0 ? 'u' : d > 0 ? 'o' : ''}"><span>${Ie(v)}</span></td>`; }; return `<div class="scard"><table class="sc"><tr><th>Split</th>${sp.map((x, k) => `<th>${k + 1}</th>`).join('')}<th>Finish</th></tr>${par ? `<tr class="par"><th>Record</th>${par.map((v) => `<td>${v == null ? '' : Ie(v)}</td>`).join('')}</tr>` : ''}<tr class="you"><th>This run</th>${own.map(cell).join('')}</tr>${par ? `<tr class="dif"><th>Difference</th>${own.map((v, k) => (par[k] == null ? '<td></td>' : `<td>${Ie(v - par[k], !0)}</td>`)).join('')}</tr>` : ''}</table></div>`; })(t.splits || [], r ? i : i)}
      <div class="rfacts"><span>Driving <b>${Ie(t.rawTime)}</b></span><span${t.penalty ? ' class="bad"' : ''}>Penalties <b>+${t.penalty.toFixed(0)}s</b> (${t.resets} resets)</span><span>Earned <b>+${this.results.earn} cr</b></span><span>Targets ${Ii.gold} <b>${Ie(a.gold)}</b> ${Ii.silver} <b>${Ie(a.silver)}</b> ${Ii.bronze} <b>${Ie(a.bronze)}</b></span></div>
      <div class="dmgrow">${u}</div>
      <div class="btns"><button class="pri" data-a="nextstage">Next map</button><button data-a="restart">Drive it again</button><button data-a="tomenu">Menu</button></div>
    </div>`),
        this.app.audio.cash());
    }
    a_restart() {
      let t = this.app.race ? this.app.race.cfg.stageDef : null;
      if (
        ((this.overlay.className = 'overlay'),
        (this.overlay.innerHTML = ''),
        this.app.race && (this.app.race.paused = !1),
        this.app.audio.ctx?.resume(),
        window.speechSynthesis && (window.speechSynthesis.cancel(), window.speechSynthesis.resume()),
        this.app.race?.cfg.mode === 'champ')
      ) {
        this.app.race.cfg.onFinish && this.a_chdrive();
        return;
      }
      t && this.startStage(t, this.app.race?.cfg.mode || 'quick');
    }
    a_nextstage() {
      let t = this.app.race.cfg.stageDef;
      ((this.q.world = t.world), (this.q.stage = (t.index + 1) % Ws(t.world)), (this.overlay.className = 'overlay'), this.startStage(Gn(this.q.world, this.q.stage), 'quick'));
    }
    a_tomenu() {
      ((this.overlay.className = 'overlay'),
        (this.overlay.innerHTML = ''),
        this.app.audio.ctx?.resume(),
        window.speechSynthesis && (window.speechSynthesis.cancel(), window.speechSynthesis.resume()),
        this.app.endRace(),
        this.go('quick'));
    }
    togglePause() {
      let t = this.app.race;
      if (t) {
        if (t.paused && this.overlay.querySelector('.settings')) {
          this.a_psback();
          return;
        }
        ((t.paused = !t.paused), t.paused ? (window.speechSynthesis && window.speechSynthesis.pause(), this.showPause()) : this.a_resume());
      }
    }
    showPause() {
      let t = this.app.race;
      if (!t) return;
      (this.app.audio.ctx?.suspend(), (this.overlay.className = 'overlay on'));
      let e = t.cfg.mode === 'champ',
        n = this.app.profile.champ,
        i = !e || Ri.find((r) => r.key === n?.diff)?.restarts;
      this.overlay.innerHTML = `<div class="dialog"><h2>Paused</h2><div class="btns col"><button data-a="resume">Resume</button>${i ? '<button data-a="restart">Restart Stage</button>' : ''}<button data-a="psettings">Settings</button><button data-a="camcycle">${this.app.race.rig.name()}</button>${e ? '<button data-a="retire">Retire from Stage (time penalty)</button>' : '<button data-a="tomenu">Quit to Menu</button>'}</div></div>`;
    }
    a_retire() {
      let t = this.app.race;
      t && (this.app.audio.ctx?.resume(), window.speechSynthesis && window.speechSynthesis.cancel(), (t.paused = !0), this.champFinished(t.result(), !0));
    }
    a_resume() {
      let t = this.app.race;
      (t && (t.paused = !1), (this.overlay.className = 'overlay'), (this.overlay.innerHTML = ''), this.app.audio.ctx?.resume(), window.speechSynthesis && window.speechSynthesis.resume());
    }
    a_camcycle(t, e) {
      let n = this.app.race;
      if (!n) return;
      let i = n.rig.cycle();
      ((this.app.settings.camera = n.rig.mode), (e.textContent = `${i}`));
    }
    toast(t) {
      let e = document.createElement('div');
      ((e.className = 'toast'), (e.textContent = t), this.app.uiRoot.appendChild(e), setTimeout(() => e.classList.add('out'), 1800), setTimeout(() => e.remove(), 2400));
    }
  };
Sf(qs, Vh);
Cf(qs, Vh);
var Ii = { gold: '<i class="md gold" title="Gold"></i>', silver: '<i class="md silver" title="Silver"></i>', bronze: '<i class="md bronze" title="Bronze"></i>' },
  Pf = [
    'Tap the handbrake (Space) to flick the back end round hairpins.',
    'Mowers recharge Mulch Boost by cutting grass off the racing line.',
    'Golf carts regenerate boost while braking and rolling downhill.',
    'Listen to your co-driver: "Left 3" is quicker than "Left 1". "H" means hairpin.',
    'Jumps land smoother if you lift off the throttle before the crest.',
    'Stuck? Press R to reset to the road \u2014 it costs 5 seconds.',
    'Snowbanks in Sweden will catch you \u2014 lean on them, but not too hard.',
    'Japanese guardrails are forgiving, cedar trees are not.',
  ];
var Lo = class {
  constructor(t) {
    ((this.app = t), (this.cur = null), (this.visible = !1), (this.lastScreen = null), addEventListener('pointerdown', () => this.hide(), !0));
  }
  hide() {
    ((this.visible = !1), this.cur && this.cur.classList.remove('padfocus'));
  }
  container() {
    let t = this.app.menu;
    return t.overlay.classList.contains('on') ? t.overlay : this.app.race || t.el.style.display === 'none' ? null : t.el;
  }
  items(t) {
    return [...t.querySelectorAll('button:not([disabled]), select, input:not([type=color]):not([type=text]), [data-a].stage-row')].filter((e) => e.offsetParent !== null && !e.closest('.touch'));
  }
  focus(t) {
    (this.cur && this.cur.classList.remove('padfocus'), (this.cur = t), t && (t.classList.add('padfocus'), t.scrollIntoView({ block: 'nearest', inline: 'nearest' })));
  }
  move(t, e) {
    if (!this.cur || !e.includes(this.cur)) {
      this.focus(e[0]);
      return;
    }
    if (this.cur.closest('.settings') && (t === 'up' || t === 'down')) {
      let l = e.filter((h) => !h.classList.contains('tab') || h.classList.contains('sel')),
        c = l.indexOf(this.cur.classList.contains('tab') ? l.find((h) => h.classList.contains('tab')) : this.cur);
      this.focus(l[Math.max(0, Math.min(l.length - 1, c + (t === 'down' ? 1 : -1)))]);
      return;
    }
    let n = this.cur.getBoundingClientRect(),
      i = n.left + n.width / 2,
      r = n.top + n.height / 2,
      a = null,
      o = 1 / 0;
    for (let l of e) {
      if (l === this.cur) continue;
      let c = l.getBoundingClientRect(),
        h = c.left + c.width / 2,
        u = c.top + c.height / 2,
        d = h - i,
        f = u - r,
        m,
        x;
      if ((t === 'up' ? ((m = -f), (x = Math.abs(d))) : t === 'down' ? ((m = f), (x = Math.abs(d))) : t === 'left' ? ((m = -d), (x = Math.abs(f))) : ((m = d), (x = Math.abs(f))), m <= 4)) continue;
      let p = m + x * 2.2;
      p < o && ((o = p), (a = l));
    }
    a && this.focus(a);
  }
  update() {
    let t = this.app.input,
      e = this.container();
    if (!e) {
      this.cur && this.hide();
      return;
    }
    if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'range' && document.activeElement.type !== 'checkbox') return;
    let i = (this.app.menu.screen || '') + (e === this.app.menu.overlay ? ':ov' : '') + e.childElementCount;
    i !== this.lastScreen && ((this.lastScreen = i), this.visible && (this.cur = null));
    let r = this.items(e);
    if (!r.length) return;
    (this.cur && !r.includes(this.cur) && (this.cur = null), this.visible && !this.cur && this.focus(r[0]));
    let a = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
    for (let [o, l] of Object.entries(a)) {
      if (!t.wasPressed(o)) continue;
      this.visible = !0;
      let c = this.cur;
      if (c && c.type === 'range' && (l === 'left' || l === 'right')) {
        let h = +c.step || 0.1;
        ((c.value = Math.max(+c.min, Math.min(+c.max, +c.value + (l === 'left' ? -h : h)))), c.dispatchEvent(new Event('change', { bubbles: !0 })));
        continue;
      }
      if (c && c.tagName === 'SELECT' && (l === 'left' || l === 'right')) {
        let h = c.options.length;
        ((c.selectedIndex = (c.selectedIndex + (l === 'left' ? h - 1 : 1)) % h), c.dispatchEvent(new Event('change', { bubbles: !0 })));
        continue;
      }
      this.move(l, r);
    }
    if (t.wasPressed('Enter', ' '))
      if (((this.visible = !0), !this.cur)) this.focus(r[0]);
      else if (this.cur.tagName === 'SELECT') {
        let o = this.cur.options.length;
        ((this.cur.selectedIndex = (this.cur.selectedIndex + 1) % o), this.cur.dispatchEvent(new Event('change', { bubbles: !0 })));
      } else this.cur.type === 'checkbox' ? ((this.cur.checked = !this.cur.checked), this.cur.dispatchEvent(new Event('change', { bubbles: !0 }))) : this.cur.click();
    if (t.wasPressed('Backspace')) {
      let o = this.app.menu;
      if (e === o.overlay) {
        let l = e.querySelector('[data-a=psback]') || e.querySelector('[data-a=resume],[data-a=chcontinue],[data-a=closeov],[data-a=tomenu]');
        l && l.click();
      } else {
        let l = e.querySelector('.back');
        l && l.click();
      }
    }
    this.visible && !this.cur && this.focus(r[0]);
  }
};
var Ty = {
    uniforms: { tDiffuse: { value: null }, vignette: { value: 0.32 }, sat: { value: 1.1 }, contrast: { value: 1.06 }, warm: { value: 0.02 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, sat, contrast, warm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      c.rgb = mix(vec3(l), c.rgb, sat); c.rgb = (c.rgb - 0.18) * contrast + 0.18; c.rgb *= vec3(1.0 + warm, 1.0, 1.0 - warm);
      vec2 d = vUv - 0.5; c.rgb *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(max(c.rgb, 0.0), c.a); }`,
  },
  Vb = 'Produced by Jack Orville Rose Jr.',
  Wb = '1.5.0',
  Wh = class {
    constructor() {
      ((this.scene = new si()), (this.scene.background = new ct(1714719)), (this.scene.fog = new Ps(1714719, 14, 40)));
      let t = new Ns(14676223, 3162160, 1.6);
      this.scene.add(t);
      let e = new Ji(16773341, 2.6);
      (e.position.set(5, 8, 6), (e.castShadow = !0), e.shadow.mapSize.set(1024, 1024));
      let n = e.shadow.camera;
      ((n.left = n.bottom = -5), (n.right = n.top = 5), this.scene.add(e));
      let i = new Ji(10473727, 1.2);
      (i.position.set(-6, 4, -6), this.scene.add(i));
      let r = new ut(new ye(3.4, 3.6, 0.2, 48), new Te({ color: 2899504, roughness: 0.6 }));
      ((r.position.y = -0.1), (r.receiveShadow = !0), this.scene.add(r));
      let a = new ut(new ks(3.45, 0.04, 8, 64), new he({ color: 13168700 }));
      ((a.rotation.x = Math.PI / 2), (a.position.y = 0.01), this.scene.add(a));
      let o = new ut(new ri(40, 32), new Ye({ color: 2771500 }));
      ((o.rotation.x = -Math.PI / 2),
        (o.position.y = -0.2),
        (o.receiveShadow = !0),
        this.scene.add(o),
        (this.turn = new se()),
        this.scene.add(this.turn),
        (this.camera = new Oe(40, 1, 0.1, 200)),
        (this.angle = 0.6),
        (this.model = null),
        (this.key = ''));
    }
    show(t, e) {
      let n = t.id + JSON.stringify(e || {});
      n !== this.key &&
        ((this.key = n),
        this.model &&
          (this.turn.remove(this.model.root),
          this.model.root.traverse((i) => {
            i.geometry && i.geometry.dispose();
          })),
        (this.model = Qa(t, e)),
        this.model.root.traverse((i) => {
          i.isMesh && (i.castShadow = !0);
        }),
        this.turn.add(this.model.root),
        (this.size = Math.max(t.length, 1.6)));
    }
    render(t, e, n, i = 0.18) {
      ((this.angle += e * 0.35), (this.turn.rotation.y = this.angle));
      let r = 2.6 + (this.size || 2.4) * 1.35;
      ((this.camera.aspect = n),
        this.camera.position.set(r * 0.9, r * 0.42, r * 0.9),
        this.camera.lookAt(0, 0.55, 0),
        this.camera.setViewOffset(1e3, 1e3 / n, -i * 1e3, 0, 1e3, 1e3 / n),
        this.camera.updateProjectionMatrix(),
        t.render(this.scene, this.camera));
    }
  },
  $h = class {
    constructor() {
      let t = Gd();
      ((this.settings = t.settings),
        (this.profile = t.profile),
        (this.canvas = document.getElementById('game')),
        (this.renderer = new Ra({ canvas: this.canvas, antialias: !0, powerPreference: 'high-performance' })),
        this.applyVideo(),
        (this.renderer.toneMapping = yr),
        (this.renderer.outputColorSpace = ze),
        (this.scene = new si()),
        (this.camera = new Oe(62, 1, 0.1, 2400)),
        (this.input = new Ka()),
        (this.audio = new ja()),
        this.audio.applySettings(this.settings),
        (this.uiRoot = document.getElementById('ui')),
        (this.showroom = new Wh()),
        (this.race = null),
        (this.menu = new qs(this)),
        kitApp(this),
        addEventListener('resize', () => this.resize()),
        this.resize());
      let e = () => {
        (this.audio.ensure(), removeEventListener('pointerdown', e), removeEventListener('keydown', e));
      };
      (addEventListener('pointerdown', e),
        addEventListener('keydown', e),
        (this.last = performance.now()),
        this.menu.go('title'),
        (this.manual = /[?&]test/.test(location.search)),
        (window.__turfburner = this),
        /[?&]test/.test(location.search) && (window.__tb = { CH: Po, stageDef: Gn, VEHICLE_BY_ID: me, VEHICLES: Gs, MAPS: K_MAPS, defOf, landOf, Stage: fo, track: Ir, corners: uo, surfaces: Ve, weather: _n, sky: kitSky, Vehicle: mo, drive: kDrive, cams: $s, RICH, own: kown }),
        this.manual || requestAnimationFrame((n) => this.loop(n)));
    }
    save() {
      Vd({ settings: this.settings, profile: this.profile });
    }
    applyVideo() {
      let t = this.settings,
        e = t.quality,
        n = this.renderer,
        i = n.shadowMap;
      (n.setPixelRatio(Math.min(devicePixelRatio, e >= 2 ? 2 : e >= 1 ? 1.5 : 1) * t.scale), (n.toneMappingExposure = t.brightness));
      let r = t.shadows > 0,
        a = t.shadows >= 2 ? zc : Ga;
      if (i.enabled !== r || i.type !== a) {
        ((i.enabled = r), (i.type = a), (i.needsUpdate = !0));
        for (let o of [this.scene, this.showroom?.scene])
          o?.traverse((l) => {
            if (l.material) for (let c of [].concat(l.material)) c.needsUpdate = !0;
          });
      }
      (this.race && ((this.race.rig.fovBase = t.fov), (this.race.rig.shakeAmt = t.shake), !!this.composer != !!t.glow && this.setupPost()),
        this.camera && this.resize(),
        !this.fpsEl && t.showFps && ((this.fpsEl = document.createElement('div')), (this.fpsEl.className = 'fps'), document.body.appendChild(this.fpsEl)),
        this.fpsEl && (this.fpsEl.style.display = t.showFps ? '' : 'none'));
    }
    setupPost() {
      if ((this.composer && (this.composer.renderTarget1.dispose(), this.composer.renderTarget2.dispose(), this.composer.passes.forEach((a) => a.dispose && a.dispose())), (this.composer = null), !this.settings.glow))
        return;
      let t = innerWidth,
        e = innerHeight,
        n = this.renderer.getPixelRatio(),
        i = new Xe(t * n, e * n, { samples: 4, type: vn }),
        r = new Ya(this.renderer, i);
      (r.addPass(new Za(this.scene, this.camera)), r.addPass(new Hs(new gt(t, e), 0.28, 0.45, 0.9)), (this.grade = new Os(Ty)), r.addPass(this.grade), r.addPass(new Ja()), (this.composer = r));
    }
    resize() {
      let t = innerWidth,
        e = innerHeight;
      (this.renderer.setSize(t, e, !1),
        (this.camera.aspect = t / e),
        this.camera.updateProjectionMatrix(),
        this.composer && (this.composer.setPixelRatio(this.renderer.getPixelRatio()), this.composer.setSize(t, e)),
        this.race && this.race.particles.setScale(e));
    }
    currentEntry() {
      return this.profile.garage[this.profile.current] || Object.values(this.profile.garage)[0];
    }
    startRace(t) {
      (this.audio.stopPreview(),
        this.menu.loading(!0, t.stageDef),
        setTimeout(() => {
          try {
            (this.endRace(!0), (this.scene = new si()), (this.race = new Mo(this, t)), this.setupPost(), this.applyVideo(), this.race.particles.setScale(innerHeight), this.menu.go(null));
          } catch (e) {
            (console.error(e), this.menu.go('title'), this.menu.toast('That map did not load. Please try another.'));
          }
          this.menu.loading(!1);
        }, 40));
    }
    endRace(t) {
      (this.race && (this.race.dispose(), (this.race = null)), (this.scene = new si()));
    }
    loop(t) {
      requestAnimationFrame((r) => this.loop(r));
      let e = this.settings.fpsCap,
        n = t - this.last;
      if (e && n < 1e3 / e - 2) return;
      let i = Math.min(0.05, n / 1e3);
      ((this.last = t),
        this.settings.showFps &&
          this.fpsEl &&
          ((this._fn = (this._fn || 0) + 1), t - (this._ft || 0) > 500 && ((this.fpsEl.textContent = Math.round((this._fn * 1e3) / (t - (this._ft || t - 500))) + ' FPS'), (this._ft = t), (this._fn = 0))),
        this.frame(i, !0));
    }
    frame(t, e = !0) {
      if (this.race)
        (this.input.wasPressed('Escape', 'p') && this.race.state !== 'finished' && this.menu.togglePause(), this.race.paused && this.input.update(t), this.race.update(t), this.padnav.update(), e && this.race.render());
      else {
        this.input.update(t);
        let n = this.menu.showroomSpec();
        (e && (n ? (this.showroom.show(n.spec, n.look), this.showroom.render(this.renderer, t, innerWidth / innerHeight, n.offset ?? 0.18)) : (this.renderer.setClearColor(924178), this.renderer.clear())),
          this.padnav.update(),
          this.menu.update(t));
      }
      this.input.endFrame();
    }
  };
// ============================================================================
//  Links to the shared rally kit (../rally-kit): more vehicles, off-road maps, detailed
//  scenery, selection screens, weapons, tutorial, engine sounds and film views.
//  The names below (ut, Gt, ye …) are the short names the built three.js uses.
// ============================================================================
class KRing extends jt {
  constructor(ri, ro, seg = 32, rows = 1, a0 = 0, al = Math.PI * 2) {
    super(); const p = [], n = [], u = [], ix = []; rows = Math.max(1, rows);
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) { const r = ri + (ro - ri) * j / rows, a = a0 + al * i / seg; p.push(Math.cos(a) * r, Math.sin(a) * r, 0); n.push(0, 0, 1); u.push((Math.cos(a) * r / ro + 1) / 2, (Math.sin(a) * r / ro + 1) / 2); }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; ix.push(a, b, b + 1, a, b + 1, a + 1); }
    this.setIndex(ix); this.setAttribute('position', new $t(p, 3)); this.setAttribute('normal', new $t(n, 3)); this.setAttribute('uv', new $t(u, 2));
  }
}
const KT = { Mesh: ut, InstancedMesh: wi, Group: se, Object3D: se, Scene: si, BufferGeometry: jt, BufferAttribute: Kt, Float32BufferAttribute: $t, Color: ct, Matrix4: re, Vector3: P, Vector2: gt, Quaternion: un, Euler: qe, Box3: In, CanvasTexture: zn, MeshLambertMaterial: Ye, MeshBasicMaterial: he, MeshStandardMaterial: Te, IcosahedronGeometry: ka, CylinderGeometry: ye, BoxGeometry: Gt, SphereGeometry: ln, PlaneGeometry: He, TorusGeometry: ks, RingGeometry: KRing, CircleGeometry: ri, ConeGeometry: on, WebGLRenderer: Ra, PerspectiveCamera: Oe, HemisphereLight: Ns, DirectionalLight: Ji, RepeatWrapping: Ss, SRGBColorSpace: ze, DoubleSide: De, BackSide: Qe, ACESFilmicToneMapping: yr };
const Kit = window.RallyKit, RICH = Kit.makeRich(KT), kcl = (v, a, b) => Math.max(a, Math.min(b, v)), klerp = (a, b, t) => a + (b - a) * t;

// ---- time of day laid over any weather
const K_TODS = [['dawn', 'Dawn', 'dawn'], ['morning', 'Morning', 'arctic'], ['midday', 'Midday', 'clear'], ['golden', 'Golden hour', 'golden'], ['dusk', 'Dusk', 'dusk'], ['night', 'Night', 'night']], K_WX = [['Dry', ['clear', 'safari', 'overcast', 'arctic']], ['Wet', ['drizzle', 'storm', 'monsoon', 'hail']], ['Snow', ['snowfall', 'blizzard']], ['Wind and sand', ['windy', 'sandstorm']], ['Heat', ['haze', 'heatwave']], ['Fog', ['mist', 'fog']], ['Sky shows', ['rainbow', 'golden', 'dawn', 'dusk', 'night', 'aurora']], ['Changes', ['changing']]];
const K_LIGHTONLY = { dawn: 1, dusk: 1, golden: 1, night: 1, aurora: 1 }, kmix = (a, b, t) => new ct(a).lerp(new ct(b), t).getHex(), kskies = new Map();
function kitSky(key, tod) {
  const b = _n[key] || _n.clear, T = K_TODS.find((t) => t[0] === tod); if (!T) return b; const id = key + '|' + tod; if (kskies.has(id)) return kskies.get(id);
  const L = _n[T[2]], grey = K_LIGHTONLY[key] ? 0 : b.precip ? 0.6 : (sf[key] || 0) > 0.6 ? 0.5 : (sf[key] || 0) > 0.45 ? 0.3 : 0.08, g = T[0] === 'night' ? grey * 0.25 : grey, dim = kcl(b.sunI / 2.6, 0.25, 1.1);
  const o = Object.assign({}, b, { top: kmix(L.top, b.top, g), hor: kmix(L.hor, b.hor, g), fog: kmix(L.fog, b.fog, g), sun: L.sun, sunI: L.sunI * (K_LIGHTONLY[key] ? 1 : dim), elev: L.elev, hemiSky: kmix(L.hemiSky, b.hemiSky, g), hemiGnd: L.hemiGnd, hemiI: L.hemiI * (b.precip ? 1.15 : 1), near: Math.min(L.near, b.near), far: Math.min(L.far, b.far), night: !!L.night, aurora: !!b.aurora && !!L.night, rainbow: !!b.rainbow && !L.night, kcover: sf[key] });
  if (key === 'golden' || key === 'dawn' || key === 'dusk' || key === 'night') o.name = L.name; kskies.set(id, o); return o;
}

// ---- off-road maps: each borrows a country's land and roughens the road
// name | country | metres | character | weather | surface | hills | bumps (cm) | jumps | description
const K_OFF = `Sprinkler Bog|scotland|2200|twisty|drizzle|mud|1.0|7|0.4|The greenkeeper left the water on in about 1974.
Gator Alley Cut|florida|2400|fast|haze|sand|1.3|6|0.6|Flat, sandy and watched from both sides.
Moss Giant|iceland|2300|technical|overcast|volcanic|1.2|9|0.6|Soft green lumps with very hard middles.
Thorn Tree Trail|kenya|2900|fast|safari|reddirt|1.1|8|1.2|Wide open until the thorns start.
Reindeer Shortcut|sweden|2400|mixed|snowfall|snow|1.1|6|0.8|They use it every year. They are not in a hurry.
Canyon Crumbs|mexico|2500|technical|clear|dirt|1.4|9|0.8|What is left after the canyon wall fell down.
Olive Press|italy|2100|twisty|golden|dirt|1.2|8|0.5|Between the rows, over the roots, mind the nets.
Peat Cutter|ireland|2200|mixed|mist|mud|1.1|9|0.6|Black, deep and cut into steps.
Dune Sea|egypt|3000|jumps|haze|sand|1.8|7|2.2|Every dune hides the next one.
Timber Skid|canada|2500|jumps|overcast|mud|1.2|9|1.8|Logs came down here. Very quickly.
Red River Ruts|brazil|2400|twisty|monsoon|mud|1.2|9|0.6|The road and the river share a bed.
Goat Ledge|switzerland|2200|hairpins|clear|gravel|1.5|9|0.4|One wheel on the grass, one wheel on the view.
Scree Run|norway|2300|technical|windy|gravel|1.5|10|0.8|It moves a little each time you drive it.
Bamboo Rush|japan|2200|twisty|rainbow|dirt|1.2|8|0.6|Green walls, brown road, sudden temple.
Corrugation Street|australia|3100|fast|heatwave|reddirt|1.0|8|1.4|A hundred thousand ripples in a row.
Salt Marsh Dash|florida|2600|mixed|storm|mud|1.4|7|0.8|The tide is somewhere near here.
Lava Tube|iceland|2500|mixed|fog|volcanic|1.4|10|1.0|The roof came off some time ago.
Crater Rim|kenya|2700|jumps|golden|dirt|1.9|9|2.0|Up the outside, round the top, down the inside.
Heather Hopper|scotland|2500|jumps|windy|gravel|1.5|9|2.2|Brow after brow after brow.
Nowhere Near|australia|3400|jumps|dusk|reddirt|1.5|10|1.8|The long one, and nobody can tell you where it goes.`.split('\n').map((l, i) => {
  const a = l.split('|'), b = nn[a[1]], R = b.track, h = +a[6], c = a[3], f = { fast: { minR: 1.1, maxR: 1.1, s: 1.15, hp: 0.4 }, twisty: { minR: 0.95, maxR: 0.6, s: 0.55, hp: 1 }, technical: { minR: 0.85, maxR: 0.5, s: 0.5, hp: 1.6 }, hairpins: { minR: 0.95, maxR: 0.55, s: 0.6, hp: 3.2 }, jumps: { minR: 1, maxR: 0.9, s: 0.95, hp: 0.5 }, mixed: { minR: 1, maxR: 0.8, s: 0.8, hp: 1 } }[c], j = +a[8];
  const land = Object.assign({}, b, { name: 'Off-road', rally: 'Off-road, ' + b.name, off: true, terrain: Object.assign({}, b.terrain, { amp: b.terrain.amp * (0.75 + h * 0.3) + (h > 1.3 ? 6 : 0), detail: b.terrain.detail * 1.2 }), props: b.props.filter((p) => !['guardrail', 'torii', 'wall'].includes(p.t)), realism: Object.assign({}, b.realism, { posts: null, outcrops: Math.max(1, (b.realism && b.realism.outcrops || 0.5) * 1.6) }),
    track: Object.assign({}, R, { width: 5, minR: Math.max(11, R.minR * f.minR), maxR: Math.max(60, R.maxR * f.maxR), straightMin: Math.max(12, R.straightMin * 0.7), straightMax: Math.max(45, R.straightMax * f.s), hairpinChance: Math.min(0.26, Math.max(0.02, R.hairpinChance) * f.hp), maxGrade: Math.min(0.17, R.maxGrade * 1.35), crestRate: 0.1 + j * 0.14, jumpRate: kcl(0.25 + j * 0.2, 0, 0.75), bump: +a[7] / 100 }) });
  return { id: 'offroad-' + (i + 1), world: a[1], index: i, name: a[0], length: +a[2], char: c, surface: a[5], weather: a[4], weather2: null, changeAt: 0.5, seed: Mr('offcourse:off:' + i + ':' + a[0]), expert: false, off: true, land, blurb: a[9] };
});

// ---- fantasy: 20 maps in five made-up realms, built on real places with their own colours, skies and scenery
const K_REALM = {
  'fx-mush': { base: 'japan', name: 'Mushroom Hollow', blurb: 'Toadstools taller than houses, violet trees and soft teal moss.', offroad: 'forest', pal: [[0.18, 0.42, 0.3], [0.24, 0.48, 0.34], [0.36, 0.3, 0.48], 0.3, [0.42, 0.38, 0.52], [0.36, 0.24, 0.36], [0.3, 0.36, 0.3], [0.2, 0.32, 0.34]],
    props: [{ t: 'broadleaf', n: 34, near: 7, far: 160, clump: 0.5 }, { t: 'cherry', n: 16, near: 8, far: 160, clump: 0.4 }, { t: 'bush', n: 30, near: 4, far: 70 }, { t: 'rock', n: 10, near: 6, far: 90 }], ktree: { broadleaf: 'toadstool', cherry: 'glowleaf' }, weather: [{ w: 3, v: 'faerie' }, { w: 2, v: 'mist' }, { w: 1, v: 'moonlit' }] },
  'fx-crystal': { base: 'egypt', name: 'Crystal Wastes', blurb: 'Lilac sand and glass, with crystal spires that ring in the wind.', offroad: 'sand', pal: [[0.72, 0.65, 0.78], [0.66, 0.6, 0.74], [0.8, 0.76, 0.84], 0.4, [0.54, 0.47, 0.63], [0.78, 0.7, 0.82], [0.8, 0.74, 0.86], [0.6, 0.55, 0.72]],
    props: [{ t: 'cactus', n: 40, near: 6, far: 170, clump: 0.5 }, { t: 'rock', n: 26, near: 6, far: 120 }, { t: 'boulder', n: 6, near: 12, far: 140 }], ktree: { cactus: 'crystal' }, weather: [{ w: 2, v: 'moonlit' }, { w: 2, v: 'haze' }, { w: 1, v: 'golden' }] },
  'fx-ember': { base: 'iceland', name: 'Ember Peaks', blurb: 'Black ash slopes, red-leaved trees and a mountain that is still warm.', offroad: 'heather', pal: [[0.22, 0.16, 0.15], [0.29, 0.19, 0.15], [0.42, 0.22, 0.13], 0.35, [0.17, 0.14, 0.15], [0.35, 0.17, 0.1], [0.3, 0.2, 0.16], [0.26, 0.15, 0.13]],
    props: [{ t: 'broadleaf', n: 22, near: 7, far: 150, clump: 0.4 }, { t: 'pine', n: 14, near: 8, far: 150 }, { t: 'rock', n: 30, near: 5, far: 120 }, { t: 'boulder', n: 8, near: 10, far: 140 }], ktree: { broadleaf: 'emberleaf', pine: 'deadtree' }, weather: [{ w: 3, v: 'ember' }, { w: 1, v: 'dusk' }, { w: 1, v: 'haze' }] },
  'fx-frost': { base: 'sweden', name: 'Frostfae Wood', blurb: 'White-barked trees with ice-blue leaves, deep snow and lights in the sky.', offroad: 'deepsnow', pal: [[0.86, 0.9, 0.95], [0.8, 0.86, 0.92], [0.92, 0.95, 0.98], 0.2, [0.48, 0.54, 0.63], [0.66, 0.72, 0.8], [0.8, 0.85, 0.9], [0.7, 0.76, 0.86]],
    props: [{ t: 'birch', n: 40, near: 6, far: 170, clump: 0.5 }, { t: 'snowpine', n: 16, near: 8, far: 170 }, { t: 'cactus', n: 8, near: 8, far: 120 }, { t: 'rock', n: 6, near: 6, far: 90 }], ktree: { birch: 'frostleaf', cactus: 'crystal' }, weather: [{ w: 2, v: 'aurora' }, { w: 2, v: 'snowfall' }, { w: 1, v: 'faerie' }] },
  'fx-gold': { base: 'ireland', name: 'Goldleaf Vale', blurb: 'Emerald grass, golden trees and the broken roads of an old kingdom.', offroad: 'lawn', pal: [[0.25, 0.48, 0.17], [0.31, 0.54, 0.19], [0.48, 0.6, 0.23], 0.25, [0.66, 0.6, 0.5], [0.6, 0.48, 0.29], [0.4, 0.5, 0.3], [0.3, 0.46, 0.24]],
    props: [{ t: 'broadleaf', n: 34, near: 7, far: 170, clump: 0.4 }, { t: 'cherry', n: 4, near: 8, far: 140 }, { t: 'bush', n: 24, near: 4, far: 70 }, { t: 'rock', n: 12, near: 6, far: 100 }, { t: 'boulder', n: 5, near: 10, far: 120 }], ktree: { broadleaf: 'goldleaf', cherry: 'glowleaf' }, weather: [{ w: 2, v: 'golden' }, { w: 1, v: 'faerie' }, { w: 1, v: 'mist' }] },
};
for (const [id, r] of Object.entries(K_REALM)) { const b = nn[r.base]; r.land = Object.assign({}, b, { id, name: r.name, rally: r.name, blurb: r.blurb, fantasy: true, offroad: r.offroad, ktree: r.ktree, weather: r.weather, props: r.props, landmark: { 'fx-mush': 'peak', 'fx-crystal': 'peak', 'fx-ember': 'volcano', 'fx-frost': 'matterhorn', 'fx-gold': 'castle' }[id],
  palette: { grass: _t(...r.pal[0]), grass2: _t(...r.pal[1]), dry: _t(...r.pal[2]), dryAmt: r.pal[3], rock: _t(...r.pal[4]), shoulder: _t(...r.pal[5]), shore: _t(...r.pal[6]), far: _t(...r.pal[7]) },
  realism: Object.assign({}, b.realism, { posts: null, fence: null }) }); }
// a pennant for the realms instead of a country flag
for (const [id, r] of Object.entries(K_REALM)) pf[id] = (() => { const c = document.createElement('canvas'); c.width = 60; c.height = 40; const g = c.getContext('2d'); g.fillStyle = { 'fx-mush': '#5a3c7a', 'fx-crystal': '#8a78b0', 'fx-ember': '#7a1e12', 'fx-frost': '#3a6a9a', 'fx-gold': '#2f6a2a' }[id]; g.fillRect(0, 0, 60, 40); g.fillStyle = '#f2e6a0'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? 6 : 14; g.lineTo(30 + Math.cos(a) * q, 20 + Math.sin(a) * q); } g.fill(); return c.toDataURL(); })();
const K_FAN = `Toadstool Twist|fx-mush|2300|twisty|faerie|dirt|1.0|7|0.6|Round the stems, under the caps, and never touch the red ones.
Spore Lantern Lane|fx-mush|2500|mixed|moonlit|dirt|1.0|7|0.8|The mushrooms light the way. Mostly.
Gnome Ford|fx-mush|2200|technical|mist|dirt|0.9|8|0.5|Three streams, two bridges and one very small toll keeper.
Puffball Hop|fx-mush|2400|jumps|faerie|fairway|1.3|7|2.0|Crest after crest of soft green humps. Some of them sneeze.
Prism Run|fx-crystal|2800|fast|moonlit|sand|1.2|7|1.2|Long lilac flats between spires that ring as you pass.
Shardfall Flats|fx-crystal|3000|fast|haze|gravel|0.9|7|1.0|Fast and open, with sharp things lying about.
Moonglass Canyon|fx-crystal|2500|technical|moonlit|gravel|1.5|8|0.8|The canyon floor is glass in places. You will find out which places.
Singing Spires|fx-crystal|2700|mixed|golden|sand|1.3|8|1.4|Wind through the crystals plays a tune nobody can name.
Dragon's Spine|fx-ember|3000|jumps|ember|gravel|1.9|9|2.0|Up and down the ridges of something that may only be asleep.
Cinder Gate|fx-ember|2300|technical|dusk|gravel|1.4|9|0.8|Black gravel, red sky, and a gate nobody remembers building.
Ashfall Switchbacks|fx-ember|2500|hairpins|ember|gravel|1.8|8|0.5|Hairpin after hairpin up a mountain that is still warm.
Wyrm Hollow|fx-ember|2400|mixed|moonlit|dirt|1.5|9|1.2|A valley shaped like a sleeping tail. Keep the engine quiet.
Winterwisp Trail|fx-frost|2400|twisty|aurora|snow|1.0|6|0.6|Little lights follow the car. They are not headlights.
Frozen Harp|fx-frost|2600|fast|snowfall|ice|1.0|5|0.8|Across a lake of ice that hums under the tyres.
Rime Crown|fx-frost|2800|technical|aurora|snow|1.6|7|1.0|A climb to the frost queen's hill and a very cold way down.
Aurora Sledway|fx-frost|3200|fast|aurora|snow|1.3|6|1.4|The long one, under the lights in the sky.
Elder Oak Road|fx-gold|2500|fast|golden|gravel|1.0|6|0.6|Old paving under gold leaves, past trees older than the road.
Fairy Ring Sprint|fx-gold|2100|twisty|faerie|fairway|0.9|6|0.5|Round and round the rings. Try not to wake anyone.
Lost Kingdom Stair|fx-gold|2700|hairpins|golden|tarmac|1.8|8|0.8|Broken steps of an old road up to a castle nobody lives in.
Sunken Causeway|fx-gold|2800|mixed|mist|gravel|0.8|8|0.8|A stone road across a drowned valley. The water is rising, slowly.`.split('\n').map((l, i) => {
  const a = l.split('|'), b = K_REALM[a[1]].land, R = b.track, h = +a[6], c = a[3], f = { fast: { minR: 1.1, maxR: 1.1, s: 1.15, hp: 0.4 }, twisty: { minR: 0.95, maxR: 0.6, s: 0.55, hp: 1 }, technical: { minR: 0.85, maxR: 0.5, s: 0.5, hp: 1.6 }, hairpins: { minR: 0.95, maxR: 0.55, s: 0.6, hp: 3.2 }, jumps: { minR: 1, maxR: 0.9, s: 0.95, hp: 0.5 }, mixed: { minR: 1, maxR: 0.8, s: 0.8, hp: 1 } }[c], j = +a[8];
  const land = Object.assign({}, b, { terrain: Object.assign({}, b.terrain, { amp: b.terrain.amp * (0.75 + h * 0.3) + (h > 1.3 ? 6 : 0) }),
    track: Object.assign({}, R, { width: 5.6, minR: Math.max(11, R.minR * f.minR), maxR: Math.max(60, R.maxR * f.maxR), straightMin: Math.max(12, R.straightMin * 0.75), straightMax: Math.max(45, R.straightMax * f.s), hairpinChance: Math.min(0.26, Math.max(0.02, R.hairpinChance) * f.hp), maxGrade: Math.min(0.16, R.maxGrade * 1.25), crestRate: 0.1 + j * 0.14, jumpRate: kcl(0.25 + j * 0.2, 0, 0.75), bump: +a[7] / 100 }) });
  return { id: 'fantasy-' + (i + 1), world: K_REALM[a[1]].base, realm: a[1], index: i, name: a[0], length: +a[2], char: c, surface: a[5], weather: a[4], weather2: null, changeAt: 0.5, seed: Mr('offcourse:fantasy:' + i + ':' + a[0]), expert: false, fan: true, land, blurb: a[9] };
});
const K_TUTOR = { id: 'tutorial', tutorial: true, world: 'scotland', index: 0, name: 'Tutorial Lane', length: 1100, surface: 'gravel', weather: 'clear', weather2: null, seed: 4242, expert: false, land: Object.assign({}, nn.scotland, { rally: 'Tutorial', props: nn.scotland.props.filter((p) => p.t !== 'wall'), track: Object.assign({}, nn.scotland.track, { minR: 34, maxR: 160, straightMin: 50, straightMax: 130, hairpinChance: 0, angleMax: 70, crestRate: 1e-6, jumpRate: 0, width: 7, maxGrade: 0.05 }) }) };
const landOf = (d) => d.land || nn[d.world];
const k0_Gn = Gn; Gn = function (s, t) { return s === 'offroad' ? Object.assign({}, K_OFF[(t + 20) % 20]) : s === 'fantasy' ? Object.assign({}, K_FAN[(t + 20) % 20]) : k0_Gn(s, t); };
const K_MAPS = [...K_OFF.map((d) => d.id), ...K_FAN.map((d) => d.id), ...Hn.flatMap((w) => Array.from({ length: Ws(w.id) }, (_, i) => w.id + '-' + (i + 1)))];
const defOf = (id) => { if (id === 'tutorial') return Object.assign({}, K_TUTOR); const k = id.lastIndexOf('-'); return Gn(id.slice(0, k), +id.slice(k + 1) - 1); };
// the same road driven from the other end
function flipTrack(T) {
  const n = T.n, L = T.finishIdx - T.startIdx; for (const k of ['px', 'pz', 'py', 'hd', 'kap']) T[k].reverse(); for (let i = 0; i < n; i++) { T.hd[i] += Math.PI; T.kap[i] = -T.kap[i]; } for (const c of T.crests) c.i = n - 1 - c.i; T.crests.reverse();
  T.startIdx = n - 1 - T.finishIdx - 10; T.finishIdx = T.startIdx + L; T.splits = [T.startIdx + Math.round(L / 3), T.startIdx + Math.round((2 * L) / 3)]; T._buildHash(); return T;
}
function kitTrack(def, world, biome) { const T = new Er(vf(def, world, biome)); return def.rev ? flipTrack(T) : T; }

// ---- vehicles from the shared garage
const K_CLASS = [['early', 'Cars 1900 to 1929', 'Brass Cup', '🎩'], ['midcar', 'Cars 1930 to 1954', 'Running Board Cup', '🚗'], ['latecar', 'Cars 1955 to 1970', 'Chrome Cup', '🏁'], ['moto', 'Motorbikes', 'Two Wheel Trophy', '🏍️'], ['pedal', 'Pedal Bikes', 'Pedal Prix', '🚲'], ['balance', 'Balancers', 'Balance Cup', '🛴'], ['hoverb', 'Hoverboards', 'Hover Cup', '🛹'], ['tank', 'Tanks', 'Track Cup', '🛡️'], ['armour', 'Carriers and Scouts', 'Carrier Cup', '🚙'], ['bigrig', 'Artillery and Support', 'Heavy Haul Cup', '🚛']];
const K_SND = { electric: 'electric', mower: 'single', kart: 'moto2', quad: 'single', utv: 'twin', buggy: 'flat6', tuktuk: 'moto2', kei: 'four', monster: 'v8' };
(() => {
  const ex = (v, k) => 1 - Math.exp(-v / k), r2 = (v) => +v.toFixed(2);
  const add = (s, cls, o) => { const v = Object.assign({ id: s.id, cls, kit: s, name: s.name, year: s.year, kind: s.kind.replace(/^\d+ /, ''), price: 0, desc: s.desc, group: s.group, length: s.L, width: Math.max(0.6, s.W), wheelbase: Math.max(0.95, s.WB || 1), wheelR: s.wheelR || 0.15, engine: s.sound, gears: Math.max(1, s.gears || 1), front: 0.45, colors: { body: s.c1, accent: s.c2, seat: '#4a2e1e', roof: s.c1 }, model: { kind: 'kit' } }, o); Gs.push(v); me[v.id] = v; };
  for (const s of Kit.CLASSIC_LIST.all) {
    const bike = s.body === 'moto' || s.body === 'bike', bal = s.body === 'segway', hov = s.body === 'hover', flt = s.f.includes('float'), pw = s.hp / (s.small ? s.kg + 40 : s.kg) * 1000, mass = Math.round(Math.max(95, s.kg + (s.small ? 40 : 0))), quiet = bal || hov || s.body === 'bike' || s.f.includes('electric');
    add(s, s.body === 'moto' ? 'moto' : s.body === 'bike' ? 'pedal' : bal ? 'balance' : hov ? 'hoverb' : s.year < 1930 ? 'early' : s.year < 1955 ? 'midcar' : 'latecar', { mass, cgH: s.small ? 0.36 : r2(Math.min(0.62, s.H * 0.34)), top: Math.round(58 + 52 * ex(s.kmh, 110)), power: r2(2.9 + 3.3 * ex(pw, 95)), grip: r2(0.9 + (s.grip - 0.85) * 0.75), steer: bal || hov ? 0.78 : bike ? 0.6 : r2(0.5 + Math.max(0, 2.8 - s.WB) * 0.07), drive: s.drive === '4wd' ? 'AWD' : 'RWD', brake: r2(6.2 + Math.max(0, (s.year || 1990) - 1900) * 0.022), durability: r2(0.55 + s.tough * 0.6), offroad: s.offroad > 0.6 || flt, quiet, pivot: bal || hov, rr: flt ? 0.35 : 1, boost: quiet ? 'regen' : 'nitro', backfire: !quiet && (bike || s.hp > 150), rollK: bike ? 0.1 : 1, floats: flt });
  }
  for (const s of Kit.HEAVY_LIST) { const mass = Math.round(Math.min(3600, 600 + s.kg * 0.052 + (s.tons < 10 ? s.kg * 0.2 : 0))); add(s, /tanks/.test(s.group) ? 'tank' : /carriers|vehicles|Scouts/.test(s.group) ? 'armour' : 'bigrig', { mass, cgH: r2(Math.min(0.7, s.H * 0.3)), top: Math.round(54 + 46 * ex(s.kmh, 85)), power: r2(3 + 1.9 * ex(s.hp / s.tons, 24)), grip: s.tracked ? 1.04 : 1, steer: s.tracked ? 0.72 : 0.56, drive: 'AWD', brake: 7.4, durability: r2(0.9 + s.tough * 0.8), offroad: true, crusher: true, pivot: s.tracked, boost: 'nitro', backfire: true, rollK: 0.8, weapon: s.weapon, tracked: s.tracked }); }
  for (const [id, name, cup, icon] of K_CLASS) { const l = Gs.filter((v) => v.cls === id).sort((a, b) => a.top * a.power - b.top * b.power); On.push({ id, name, cup, icon, kit: true }); Vh.push(id); if (l.length) l[Math.floor(l.length / 2)].rep = true; }
})();
for (const v of Gs) if (v.drive === 'FWD' && v.kit) v.drive = 'RWD';
Object.assign(_y, { early: 'toot', midcar: 'honk', latecar: 'honk', moto: 'beep', pedal: 'beep', balance: 'beep', hoverb: 'beep', tank: 'truck', armour: 'truck', bigrig: 'truck' });
let K_TREAD = null; const kTread = () => { if (!K_TREAD) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#2b2d30'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#15171a'; g.fillRect(0, 0, 64, 14); g.fillStyle = '#4a4d52'; g.fillRect(4, 20, 24, 26); g.fillRect(36, 20, 24, 26); K_TREAD = c; } const t = new zn(K_TREAD); t.wrapS = t.wrapT = Ss; t.colorSpace = ze; return t; };
function kitModel(spec, look) {
  const s = spec.kit, e = jv(look), root = new se(), body = new se(), K = new se(), std = (c, r, m, o) => new Te(Object.assign({ color: c, roughness: r, metalness: m }, o || {})); root.add(body); body.add(K); e.body.side = e.accent.side = De;
  const M = { paint: e.body, trim: e.accent, chrome: e.chrome, black: e.dark, rubber: e.tire, glass: std(0x22323c, 0.06, 0.2, { transparent: true, opacity: 0.66, side: De }), head: e.light, tail: e.tail, dark: std(0x33363a, 0.5, 0.5), brass: std(0xd2a544, 0.25, 0.9), seat: e.seat, wood: e.wood, white: e.white, glow: new he({ color: 0x35e0ff }) }; let tread = null; if (s.tracked) { tread = kTread(); M.track = new Te({ map: tread, roughness: 0.8, metalness: 0.3, side: De }); } if (s.heavy) { e.body.roughness = 0.8; e.body.metalness = 0.1; }
  const b = (s.heavy ? Kit.buildHeavy : Kit.buildClassic)(KT, s, (n) => M[n] || e.dark), four = !s.small && !s.heavy && b.wheels.length >= 4, hL = s.L / 2; K.add(b.body); const wheels = [], free = [];
  if (four) for (const w of b.wheels) { root.add(w.group); wheels.push({ group: w.group, spin: w.spin, r: w.r, x: w.x, z: w.z, steer: w.front ? 1 : 0, baseY: w.group.position.y, kit: true, w: 0.18 }); }
  else { for (const w of b.wheels) { if (!w.group.parent) K.add(w.group); free.push(w); } if (b.fork && !b.fork.parent) K.add(b.fork); for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const g = new se(), sp = new se(); g.add(sp); root.add(g); wheels.push({ group: g, spin: sp, x: s.small && s.body !== 'segway' && s.body !== 'hover' ? 0 : x * s.W * 0.42, z: z * (s.WB || s.L * 0.7) / 2, steer: 0, baseY: 0, ghost: true, w: s.heavy ? 0.4 : 0.12 }); } }
  wheels.sort((a, c) => c.z - a.z); root.traverse((m) => { if (m.isMesh) m.castShadow = true; }); const sy = b.seatY || s.H, eye = s.small ? sy + 0.55 : s.H * 0.8;
  if (ch[look.underglow]) { const v = new ut(new He(s.W * 1.2, s.L * 1.05), new he({ color: ch[look.underglow], transparent: true, opacity: 0.5, blending: _i, depthWrite: false })); v.rotation.x = -Math.PI / 2; v.position.y = 0.04; root.add(v); }
  return { root, body, wheels, lights: b.lights, mats: e, look, steering: b.steering || null, drivers: [], exhaust: spec.quiet ? null : new P(s.W * 0.3, Math.min(0.6, s.H * 0.25), -hL - 0.05), cam: { seats: [{ x: s.small ? 0 : s.W * 0.18, y: eye - 0.72, z: s.heavy ? hL * 0.5 : s.small ? -0.1 : hL * 0.12 }, { x: -s.W * 0.18, y: eye - 0.78, z: s.heavy ? hL * 0.5 : s.small ? -0.1 : hL * 0.12 }], roofY: s.small ? sy + 0.3 : s.H, frontZ: hL, rearZ: -hL, halfW: s.W / 2 }, kit: b, K, free, tread, lean: b.lean || 0, balance: !!b.balance || s.body === 'segway', gunAt: [0, b.hoodY || s.H * 0.8, hL * 0.45] };
}
const k0_Qa = Qa; Qa = function (s, t) { return s.kit ? kitModel(s, Object.assign(fh(s), t || {})) : k0_Qa(s, t); };
const k0_sync = mo.prototype.syncVisual; mo.prototype.syncVisual = function (dt) {
  k0_sync.call(this, dt); const M = this.model, p = this.phys; if (!M.kit) return; const K = M.K, u = p.u, k = dt ? 1 - Math.exp(-7 * dt) : 1; this.trav = (this.trav || 0) + u * dt;
  if (M.lean) { const t = kcl(-Math.atan(p.ay / 9.81) * M.lean, -0.85, 0.85); K.rotation.z += (t - K.rotation.z) * k; this.body.rotation.z *= 0.15; } if (M.balance) K.rotation.x += (kcl(p.ax * 0.035, -0.28, 0.28) - K.rotation.x) * k; if (M.kit.hover) K.position.y = 0.03 + Math.sin(performance.now() * 0.004) * 0.02;
  for (const w of M.wheels) if (w.kit) w.spin.rotation.x = this.trav / w.r; for (const w of M.free) { w.spin.rotation.x = this.trav / w.r; if (w.front && !M.kit.fork && !this.spec.tracked) w.group.rotation.y = p.delta; }
  if (M.kit.fork) M.kit.fork.rotation.y = p.delta * 1.1; if (M.kit.crank && this._ctl && this._ctl.throttle > 0.1) M.kit.crank.rotation.x += Math.min(Math.abs(u) / 3.2, 11) * dt; if (M.tread) M.tread.offset.y = (M.tread.offset.y + u * dt * 5) % 1; if (M.kit.radar) M.kit.radar.rotation.y += dt * 1.6;
};
const k0_dmg = mo.prototype.applyDamage; mo.prototype.applyDamage = function (t) { k0_dmg.call(this, t); if (this.noHurt) { for (const k in this.dmg) this.dmg[k] = 0; this.phys.wear = 0; } };

// ---- detailed scenery
const KTREE = { pine: 'pine', snowpine: 'snowpine', cedar: 'cedar', broadleaf: 'oak', birch: 'birch', gumtree: 'gum', cypress: 'cypress', olive: 'olive', acacia: 'acacia', cherry: 'cherry', bamboo: 'bamboo', palm: 'palm', cactus: 'saguaro' }, KHOUSE = { scotland: 'farmhouse', ireland: 'farmhouse', florida: 'villa', italy: 'villa', japan: 'jhouse', egypt: 'adobe', mexico: 'adobe', kenya: 'hut', brazil: 'hut', switzerland: 'chalet', sweden: 'redcottage', norway: 'redcottage', canada: 'cabin', australia: 'shed', iceland: 'shed' };
const KBIO = { australia: 'desert', iceland: 'volcanic', mexico: 'desert', italy: 'med', ireland: 'meadow', egypt: 'desert', canada: 'forest', brazil: 'jungle', switzerland: 'alpine', norway: 'alpine', scotland: 'links', florida: 'meadow', sweden: 'snow', kenya: 'savanna', japan: 'forest' }, kRich = (q) => [0, 2, 3][q] || 0;
const KMORE = { brazil: [['palm', 0.05], ['broadleaf', 0.1]], canada: [['pine', 0.05], ['spruce', 0.05]], switzerland: [['spruce', 0.07], ['larch', 0.03]], norway: [['pine', 0.05]], japan: [['cedar', 0.05], ['maple', 0.02]], ireland: [['oak', 0.03]], scotland: [['birch', 0.015]], italy: [['cypress', 0.02], ['olive', 0.03]], kenya: [['acacia', 0.012]], australia: [['gum', 0.02]], florida: [['palm', 0.03], ['oak', 0.015]], sweden: [['spruce', 0.05], ['birch', 0.02]], mexico: [['saguaro', 0.02]] };
const kBuildingOf = (t, w) => t === 'chalet' ? 'chalet' : t === 'cabin' ? (w === 'sweden' ? 'redcottage' : 'cabin') : t === 'house' ? KHOUSE[w] || 'farmhouse' : null;
const k0_addInst = co.prototype.addInstanced; co.prototype.addInstanced = function (t, e, n, i = true) {
  const C = this.kctx; this.knock = this.knock || new Map(); const rec = (l, im, k) => { l._im = im; l._i = k; this.knock.set(l.x.toFixed(1) + ',' + l.z.toFixed(1), l); };
  if (!n.length) return; if (!C || !C.q) { const r = k0_addInst.call(this, t, e, n, i), im = this.group.children[this.group.children.length - 1]; n.forEach((l, k) => rec(l, im, k)); return r; }
  const tr = (C.world.ktree && C.world.ktree[t]) || KTREE[t], bd = kBuildingOf(t, C.world.id), rk = t === 'rock' || t === 'boulder'; if (!tr && !bd && !rk) { const r = k0_addInst.call(this, t, e, n, i), im = this.group.children[this.group.children.length - 1]; n.forEach((l, k) => rec(l, im, k)); return r; }
  const near = C.world.fantasy ? 1e9 : [0, 26, 48, 85][C.q], o = {}, close = [], far = []; for (const l of n) { C.terrain.sample(l.x, l.z, o); (bd || o.dist < near ? close : far).push(l); } if (far.length) { k0_addInst.call(this, t, e, far, i); const im = this.group.children[this.group.children.length - 1]; far.forEach((l, k) => rec(l, im, k)); }
  const mat = this.kmat || (this.kmat = new Ye({ vertexColors: true })), snow = (C.world.id === 'sweden' || C.world.id === 'fx-frost'), cells = new Map(), big = t === 'boulder' ? 2.6 : 1; close.forEach((l, k) => { const v = Math.floor((k * 7919 % 97) / 97 * (bd ? 1 : tr ? 3 : 4)), key = v + '|' + Math.floor(l.x / 170) + '|' + Math.floor(l.z / 170); let c = cells.get(key); if (!c) cells.set(key, (c = [])); c.push(l); });
  const col = new ct(), rock = C.world.palette.rock.clone(), q = new un(), eu = new qe(), m = new re(), v1 = new P(), v2 = new P();
  for (const [key, arr] of cells) { const va = +key.split('|')[0], geo = bd ? RICH.building(bd) : tr ? RICH.tree(tr, va, snow && tr !== 'snowpine') : RICH.rock(va, snow ? 'snow' : ''); if (!geo) continue; const im = new wi(geo, mat, arr.length); arr.forEach((l, k) => { const sc = (l.s || 1) * (bd ? 1 : big); q.setFromEuler(eu.set(0, l.ry || 0, 0)); im.setMatrixAt(k, m.compose(v1.set(l.x, l.y - 0.04, l.z), q, v2.set(sc, sc, sc))); const a = ((k * 7919) % 97) / 97, b = ((k * 31) % 17) / 17; if (rk) col.copy(rock).multiplyScalar(1 + a * 0.5); else col.setRGB(0.84 + a * 0.28, 0.85 + b * 0.26, 0.84 + a * b * 0.28); im.setColorAt(k, col); rec(l, im, k); }); im.computeBoundingSphere(); im.castShadow = C.q > 1; im.userData.shared = true; this.group.add(im); }
};
co.prototype.around = function (x, z, R, cb) { const s = this.cell, seen = this._sn || (this._sn = new Set()); seen.clear(); for (let a = Math.floor((x - R) / s); a <= Math.floor((x + R) / s); a++) for (let b = Math.floor((z - R) / s); b <= Math.floor((z + R) / s); b++) { const l = this.colliders.get(this._key(a, b)); if (l) for (const c of l) if (!seen.has(c) && c.r > 0) { seen.add(c); cb(c); } } };
co.prototype.knockAt = function (c) { const l = this.knock && this.knock.get(c.x.toFixed(1) + ',' + c.z.toFixed(1)); c.r = -99; if (!l || !l._im) return; const m = new re(), q = new un().setFromEuler(new qe(1.45, l.ry || 0, 0, 'YXZ')), s = l.s || 1; l._im.setMatrixAt(l._i, m.compose(new P(l.x, l.y, l.z), q, new P(s, s, s))); l._im.instanceMatrix.needsUpdate = true; };
fo.prototype.kitDress = function () {
  const q = kRich(this.quality), T = this.track, W = this.world, t = this.terrain, p = {}, o = {}, P0 = W.palette; if (!q) return; const bio = KBIO[W.id] || 'meadow', SN = { reddirt: 'dirt', volcanic: 'gravel', whitegravel: 'gravel', fairway: 'grass' }, sf0 = SN[this.def.surface] || this.def.surface, hex = (c, k = 1) => c.clone().multiplyScalar(k).getHex();
  this.rich = RICH.dress({ n: T.n, ds: ue, x: (i) => T.px[i], y: (i) => T.py[i], z: (i) => T.pz[i], tx: (i) => Math.sin(T.hd[i]), tz: (i) => Math.cos(T.hd[i]), hw: () => T.halfW, height: (x, z) => t.heightAt(x, z), dist: (x, z) => { if (!t.inBounds(x, z)) return 0; t.sample(x, z, o); return o.dist > 34 ? Math.min(400, o.dist) : T.project(x, z, -1, p).dist; }, water: this.biome.waterLevel != null ? this.biome.waterLevel : null, biome: bio, surf: () => sf0, start: T.startIdx, finish: T.finishIdx, seed: (this.def.seed >>> 0) % 99991 + 77, q, night: !!this.weather.night, snow: (W.id === 'sweden' || W.id === 'fx-frost'), grassCol: hex(P0.grass, 1.2), dryCol: hex(P0.dry, 1.2), rockCol: hex(P0.rock), soilCol: hex(P0.shoulder), edgeCol: hex(P0.shoulder), trees: KMORE[W.id] || [], collide: (x, z, r, soft) => this.props.addCollider(x, z, r, soft ? 'soft' : 'hard'), free: (x, z, r) => { let k = true; this.props.around(x, z, r + 1, (c) => { if (Math.hypot(c.x - x, c.z - z) < c.r + r) k = false; }); return k; }, shadows: q > 1, roadY: (i) => T.py[i] + 0.02, petals: W.id === 'japan', dryBush: bio === 'desert' || bio === 'savanna' });
  this.group.add(this.rich.group);
};
const k0_fovUpd = fo.prototype.update; fo.prototype.update = function (t, e, n, i) { k0_fovUpd.call(this, t, e, n, i); if (this.rich) this.rich.update(this.time, e.position || e); };
fo.prototype.dispose = function () { if (this.rich) { this.group.remove(this.rich.group); this.rich.dispose(); this.rich = null; } if (this.env) this.env.dispose(); this.group.traverse((m) => { if (m.geometry && !m.userData.shared) m.geometry.dispose(); if (m.material) for (const a of [].concat(m.material)) { if (a.map) a.map.dispose(); a.dispose(); } }); };
// two mountain ridges with slopes, a snow line and haze at the foot
fo.prototype._farHills = function () {
  const b = this.track.bounds, cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2, R0 = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 900, W = this.world, hor = new ct(this.weather.fog).multiplyScalar(this.weather.precip ? 0.78 : 0.9), top = Math.max(46, W.terrain.amp * 3.4), snowy = ['sweden', 'switzerland', 'norway', 'canada', 'iceland'].includes(W.id), G = new se(), N = this.noise, dim = this.weather.night ? 0.12 : 1, SEG = 260, ROWS = 6, tc = new ct(), sm = (a, c, x) => { const t = kcl((x - a) / (c - a), 0, 1); return t * t * (3 - 2 * t); };
  for (const [R, hs, hz, off] of [[R0 + 160, 1.15, 0.22, 5], [R0 - 120, 0.55, 0.14, 17]]) {
    const pos = [], cols = [], ix = [], base = W.palette.far.clone().multiplyScalar(0.5 * dim), snow = new ct(0xdfe8f0).multiplyScalar(0.8 * dim), H = []; for (let k = 0; k <= SEG; k++) { const a = k / SEG * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), rg = 1 - Math.abs(N.fbm(c * 5 + off, q * 5 - off, 4)) * 2.2; H.push(top * hs * Math.max(0.16, 0.26 + 0.42 * N.fbm(c * 2 + off, q * 2 + off, 3) + 0.72 * Math.pow(Math.max(0, rg), 2.2))); }
    for (let k = 0; k <= SEG; k++) for (let j = 0; j <= ROWS; j++) { const a = k / SEG * Math.PI * 2, f = j / ROWS, g = N.fbm(Math.cos(a) * 22 + f * 2.2, Math.sin(a) * 22 + off, 2), rr = R + f * 120 + g * 30 * f, y = H[k] * Math.pow(f, 1.15) * (1 + g * 0.1 * (1 - f)); pos.push(cx + Math.sin(a) * rr, -40 + y * 1.1 + 30 * f, cz + Math.cos(a) * rr); const sl = (H[Math.min(SEG, k + 1)] - H[Math.max(0, k - 1)]) / (R * Math.PI * 4 / SEG), sh = kcl(0.86 - sl * 0.55 + g * 0.35, 0.55, 1.2), wh = snowy ? sm(top * 0.55, top * 0.8, y + g * top * 0.16) : 0; tc.copy(base).lerp(snow, wh).multiplyScalar(sh).lerp(hor, kcl(hz + (1 - f) * (1 - f) * 0.5, 0, 0.94)); cols.push(tc.r, tc.g, tc.b); if (k < SEG && j < ROWS) { const i0 = k * (ROWS + 1) + j, i1 = i0 + ROWS + 1; ix.push(i0, i1, i0 + 1, i0 + 1, i1, i1 + 1); } }
    const g = new jt(); g.setAttribute('position', new $t(pos, 3)); g.setAttribute('color', new $t(cols, 3)); g.setIndex(ix); const m = new ut(g, new he({ vertexColors: true, fog: false, side: De })); m.renderOrder = hs > 1 ? -6 : -5; m.frustumCulled = false; G.add(m);
  }
  return G;
};

// ---- engine sounds
const k0_startE = ja.prototype.startEngine; ja.prototype.startEngine = function (s, p) { k0_startE.call(this, s, p); const e = this.e; if (!e) return; try { e.g.disconnect(); if (e.hum) e.hum.g.disconnect(); if (e.bg) e.bg.disconnect(); } catch (x) { /* silent already */ } e.kit = Kit.engine(this.ctx, this.bus.engine, Kit.SOUNDS.includes(s.engine) && s.kit ? s.engine : K_SND[s.engine] || 'single'); };
const k0_stopE = ja.prototype.stopEngine; ja.prototype.stopEngine = function () { if (this.e && this.e.kit) this.e.kit.stop(); k0_stopE.call(this); };
const k0_updE = ja.prototype.updateEngine; ja.prototype.updateEngine = function (t) { k0_updE.call(this, t); const e = this.e; if (!e || !e.kit) return; const now = performance.now(), dt = Math.min(0.1, (now - (e.kt || now - 16)) / 1000); e.kt = now; e.kit.set({ dt, rev: kcl(t.rpm, 0, 1.05), load: t.throttle, speed: t.speed, boost: t.boost, vol: 0.62 }); };

// ---- film views
for (const n of Kit.CAMS) $s.push({ name: n, type: 'kit' });
const k0_rig = vo.prototype.update; vo.prototype.update = function (t, e, n) {
  if ($s[this.mode].type !== 'kit') return k0_rig.call(this, t, e, n); this.t += t; const p = e.phys, T = n.track, f = Kit.camera($s[this.mode].name, this.cam, { x: p.x, y: p.y, z: p.z, yaw: p.yaw, v: p.speed(), L: e.spec.length, W: e.spec.width }, this.init ? t : 1, (x, z) => n.terrain.heightAt(x, z), (m, lat) => { const i = kcl(p.idx + m / ue, 1, T.n - 2), a = Math.floor(i), w = i - a, h = T.hd[a], x = klerp(T.px[a], T.px[a + 1], w) + Math.cos(h) * lat, z = klerp(T.pz[a], T.pz[a + 1], w) - Math.sin(h) * lat; return [x, Math.max(n.terrain.heightAt(x, z), Math.abs(lat) < T.halfW ? T.py[a] : -1e9), z]; }); this.cam.fov = this.init ? klerp(this.cam.fov, f, 1 - Math.exp(-5 * t)) : f; this.cam.updateProjectionMatrix(); this.init = true; this.pos.copy(this.cam.position);
};

// ---- the race: weapons, helper, practice, recover
const k0_input = Ka.prototype.update; Ka.prototype.update = function (t) { const n = k0_input.call(this, t); if (this.mod) this.mod(n, t); return n; };
const kRoofy = { cart: 1, tuktuk: 1, kei: 1, utv: 1, monster: 1 };
// a simple driver that follows the middle of the road (used for tests and to help with the first seconds)
function kSteer(race) { const p = race.vehicle.phys, T = race.stage.track, i = kcl(p.idx + 3 + Math.round(p.speed() * 0.32), 1, T.n - 2), a = Math.atan2(T.px[i] - p.x, T.pz[i] - p.z) - p.yaw, e = Math.atan2(Math.sin(a), Math.cos(a)); return kcl(-e * 2.6, -1, 1); }
function kDrive(race) { const p = race.vehicle.phys, T = race.stage.track, v = p.speed(), mu = (race.stage.surface.mu || 0.7) * race.stage.grip * 0.72; let lim = 60; for (let k = 2; k < 60; k += 2) { const i = Math.min(T.n - 1, p.idx + k), c = Math.abs(T.kap[i]); const vm = Math.sqrt(mu * 9.8 / Math.max(c, 0.0016)), d = Math.max(0, k * ue - 6); lim = Math.min(lim, Math.sqrt(vm * vm + 2 * mu * 6 * d)); } return { steer: kSteer(race), throttle: v < lim - 0.5 ? 1 : 0, brake: v > lim + 1 ? kcl((v - lim) * 0.3, 0, 1) : 0, handbrake: false, boost: false }; }
Mo.prototype.kitStart = function () {
  const k = this.cfg.kit = this.cfg.kit || {}, app = this.app, st = this.stage, T = st.track, V = this.vehicle, M = V.model, champ = this.cfg.mode === 'champ'; V.noHurt = !!k.practice; this.hud.el.classList.add('kithud');
  const own = V.spec.weapon && V.spec.weapon !== 'none' ? V.spec.weapon : null, type = champ || k.tutorial || k.weapon === 'none' ? null : !k.weapon || k.weapon === 'fitted' ? own : k.weapon;
  if (type) { let gn = own && M.kit && M.kit.turret && M.kit.muzzles.length ? M.kit : null; if (!gn) { const g = Kit.gunMount(KT, type, (n) => n === 'dark' ? M.mats.dark : M.mats.metal), p = M.gunAt || (kRoofy[V.spec.cls] ? [0, M.cam.roofY, 0] : [0, M.cam.roofY * 0.62, M.cam.frontZ * 0.55]); g.group.position.set(p[0], p[1], p[2]); (M.K || M.body).add(g.group); gn = g; }
    const pt = this.particles, E = (x, y, z, vx, vy, vz, c, s, l, a) => pt.emit(x, y, z, vx, vy, vz, c, s, l, 1.2, -2, a), R = Math.random, p = V.phys, kn = st.props, known = (c) => kn.knock && kn.knock.has(c.x.toFixed(1) + ',' + c.z.toFixed(1)) && !(kn.knock.get(c.x.toFixed(1) + ',' + c.z.toFixed(1))._im.name === 'spectator');
    this.guns = new Kit.Weapons(KT, app.scene, { type, turret: gn.turret, gun: gn.gun, muzzles: gn.muzzles, len: T.length, hw: T.halfW, ground: (x, z) => st.terrain.heightAt(x, z), near: (x, z, cb) => kn.around(x, z, 3, (c) => { c.keep = c.r > 1.6 || !known(c); cb(c); }), road: (m, lat) => { const i = kcl(Math.round(T.startIdx + m / ue), 1, T.n - 2), [x, z] = st._latPos(i, lat); return [x, st.terrain.heightAt(x, z), z]; },
      boom: (x, y, z, a) => { const n = Math.round(5 + a * 6); for (let i = 0; i < n; i++) { E(x, y + 0.2, z, (R() - 0.5) * 5 * a, 1 + R() * 3 * a, (R() - 0.5) * 5 * a, i % 3 ? [0.42, 0.35, 0.28] : [0.22, 0.22, 0.22], 0.4 + a * 0.3, 1.1, 0.5); E(x, y + 0.3, z, (R() - 0.5) * 7 * a, R() * 5 * a, (R() - 0.5) * 7 * a, i % 2 ? [1, 0.69, 0.25] : [1, 0.42, 0.12], 0.25 + a * 0.15, 0.35, 0.95); } if (a > 2) this.rig.shake = Math.max(this.rig.shake, kcl(14 / Math.max(4, Math.hypot(x - p.x, z - p.z)), 0, 0.8)); },
      smash: (c) => { const gy = st.terrain.heightAt(c.x, c.z); kn.knockAt(c); for (let i = 0; i < 8; i++) E(c.x, gy + 0.7, c.z, (R() - 0.5) * 7, 1 + R() * 5, (R() - 0.5) * 7, [0.48, 0.38, 0.28], 0.28, 0.9, 0.9); }, flash: (x, y, z, a) => { for (let i = 0; i < 3; i++) E(x, y, z, (R() - 0.5) * 3, R() * 2, (R() - 0.5) * 3, [1, 0.82, 0.5], 0.2 + a * 0.5, 0.1, 0.9); }, trail: (x, y, z) => E(x, y, z, 0, 0.3, 0, [0.8, 0.8, 0.8], 0.3, 0.7, 0.35),
      sound: (f, d, v) => app.audio._burst(d, f * 6, v * 0.8), rumble: (a, b, ms) => app.input.rumble(a, b, ms), scored: (n, all) => this.hud.message(n === all ? 'EVERY TARGET DOWN!' : `TARGET ${n} OF ${all}`, 1.1) }); }
  const restarts = !champ || (Ri.find((r) => r.key === app.profile.champ?.diff) || {}).restarts;
  app.coach.begin({ notes: this.notes.filter((n) => n.kind !== 'split').map((n) => ({ s: n.i * ue, e: n.end * ue, text: n.text, kind: n.kind === 'corner' ? 'turn' : n.kind, dir: n.kind === 'corner' ? n.dir : 0, sev: n.kind === 'corner' ? kcl(n.grade, 1, 6) : 7 })), tutorial: !!k.tutorial, noRestart: !restarts, rows: this.guns ? [['Fire', 'F', 'B']] : [] });
  app.input.mod = (n, t) => { if (this.auto) Object.assign(n, kDrive(this)); else if (this.state === 'racing' && this.time < 4.5) n.steer = Kit.firstAssist(this.time, n.steer, kSteer(this)); };
};
const k0_raceUpd = Mo.prototype.update; Mo.prototype.update = function (t) {
  if (this.paused) return; if (!this.kitOn) { this.kitOn = true; this.kitStart(); } k0_raceUpd.call(this, t); const p = this.vehicle.phys, g = p.gq || {}, T = this.stage.track, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), vx = p.u * sy + p.v * cy, vz = p.u * cy - p.v * sy, inp = this.app.input.state;
  if (this.guns) this.guns.tick(t, { x: p.x, y: p.y, z: p.z, yaw: p.yaw, vx, vz, live: this.state === 'racing' });
  this.app.coach.tick(t, { phase: this.state === 'countdown' ? 'count' : this.state === 'racing' ? 'race' : 'end', s: g.s || p.idx * ue, v: p.speed(), onRoad: (g.dist || 0) < T.halfW + 1.2 || p.air, x: p.x, z: p.z, vx, vz, r: this.vehicle.spec.width * 0.5, near: p.air ? null : (x, z, cb) => this.stage.props.around(x, z, 3, (c) => { if (c.kind !== 'soft') cb(c); }), throttle: inp.throttle, steer: -inp.steer, brake: inp.brake, hand: inp.handbrake, view: this.rig.mode, resets: this.recN || 0 });
};
const k0_place = Mo.prototype.place; Mo.prototype.place = function (t, e) { k0_place.call(this, t, e); if (this.state === 'racing') { this.recN = (this.recN || 0) + 1; if (!e) this.hud.message('BACK ON THE ROAD', 1.2); } };
const k0_pen = Mo.prototype.resetPen; Mo.prototype.resetPen = function () { return this.cfg.kit && this.cfg.kit.practice ? 0 : k0_pen.call(this); };
const k0_raceDis = Mo.prototype.dispose; Mo.prototype.dispose = function () { if (this.guns) { this.guns.stop(); this.guns = null; } this.app.coach.stop(); this.app.input.mod = null; k0_raceDis.call(this); };

// ---- selection screens and title
const K_ROUTES = window.RALLY_ROUTES || {}, kspeed = (a, v) => a.settings.units === 'mph' ? Math.round(v / 1.609) + ' mph' : Math.round(v) + ' km/h', kdist = (a, m) => a.settings.units === 'mph' ? (m / 1609).toFixed(1) + ' mi' : (m / 1000).toFixed(1) + ' km', K_CHAR = { fast: 'Fast', twisty: 'Twisty', technical: 'Technical', hairpins: 'Hairpins', jumps: 'Jumps', mixed: 'Mixed' };
const kown = (app, id) => app.profile.garage[id] || (app.profile.garage[id] = eo(id));
const kstats = (v) => ({ 'Top speed': kcl((v.top - 45) / 65, 0.04, 1), Accel: kcl((v.power - 2.4) / 4, 0.04, 1), Handling: kcl((v.steer * 0.6 + v.grip * 0.6 - 0.55) * 1.15, 0.04, 1), Toughness: kcl(v.durability / 1.8, 0.04, 1), 'Rough ground': v.floats ? 0.95 : v.tracked ? 0.95 : v.offroad ? 0.82 : 0.4 });
function kitApp(app) {
  Kit.theme('#c8f03c', '#10241a', getComputedStyle(document.body).fontFamily); const menu = app.menu, pr = app.profile, S = app.pick = Object.assign({ veh: pr.current, map: 'scotland-1', rev: false, wx: 'default', tod: 'default', practice: false, weapon: 'fitted' }, pr.pick || {}); if (!me[S.veh]) S.veh = 'fairway'; if (!K_MAPS.includes(S.map)) S.map = 'scotland-1'; S.veh = me[pr.current] ? pr.current : S.veh;
  const DR = { AWD: 'all wheels', RWD: 'rear', FWD: 'front' }, vlist = () => Gs.map((v) => ({ id: v.id, name: v.name, year: v.year || '', kind: v.kind || On.find((c) => c.id === v.cls).name.replace(/s$/, ''), cls: v.group || On.find((c) => c.id === v.cls).name, desc: v.desc, stats: kstats(v), facts: [['Top speed', kspeed(app, v.top)], ['Pull', v.power.toFixed(1) + ' m/s²'], ['Weight', v.mass + ' kg in the game'], ['Drive', v.floats ? 'floats, no wheels' : v.tracked ? 'tracks' : DR[v.drive]], ['Gears', v.gears > 1 ? v.gears + '-speed' : 'single speed'], ['Weapon', v.weapon && v.weapon !== 'none' ? v.weapon : 'none fitted, add one before the race']] }));
  const maps = K_MAPS.map((id) => { const d = defOf(id), W = landOf(d), t = () => (K_ROUTES[id] || {}).d || {}, r = (x) => pr.bests[x]; return { id, name: d.name, place: d.fan ? 'Fantasy' : d.off ? 'Off-road' : W.name, photo: 'stages/' + id + '.webp', get info() { return kdist(app, d.length) + ' · ' + Ve[d.surface].name + (d.off ? ' · ' + K_CHAR[d.char] : d.expert ? ' · Expert' : ''); }, blurb: d.fan ? W.name + '. ' + d.blurb : d.off ? nn[d.world].name + '. ' + d.blurb : W.rally + '. ' + W.blurb, wxName: _n[d.weather].name, get tag() { const m = (pr.medals || {})[id], b = r(id); return (m ? m[0].toUpperCase() + m.slice(1) + ' \xB7 ' : '') + (b ? Ie(b.time) : ''); }, get facts() { const q = t(), a = r(id), b = r(id + '-r'); return [['Length', kdist(app, d.length)], ['Surface', Ve[d.surface].name], ['Corners', q.c ? `${q.c}, ${q.tight} of them tight` : ''], ['Climb and drop', q.up != null ? `${q.up} m up, ${q.dn} m down` : ''], ['Jumps', q.j != null ? String(q.j) : ''], ['Width', q.w ? q.w + ' m' : ''], ['Weather', _n[d.weather].name + (d.weather2 ? ', then ' + _n[d.weather2].name.toLowerCase() : '')], ['Best from A', a ? Ie(a.time) : 'not set'], ['Best from B', b ? Ie(b.time) : 'not set']].filter((x) => x[1]); } }; });
  app.thumbs = new Kit.Thumbs(KT, (id) => { const g = pr.garage[id], M = Qa(me[id], g && g.look); M.mats.tail.emissiveIntensity = 0.4; return M.root; }, { exp: 1.0, env: (sc, r) => { const pm = new Is(r), t = new si(); t.background = new ct('#9fb4c4'); const m = new ut(new Gt(6, 1, 6), new he({ color: '#ffffff' })); m.position.y = 6; t.add(m); sc.environment = pm.fromScene(t, 0.03).texture; } });
  app.kmenu = new Kit.Menu({ state: S, thumbs: app.thumbs, click: () => app.audio.click(), save: () => { kown(app, S.veh); pr.current = S.veh; menu.q.vehicle = S.veh; pr.pick = Object.assign({}, S); app.save(); }, opened: () => { app.thumbsOn = true; }, vehicles: vlist, maps: () => maps,
    route: (id) => { const r = K_ROUTES[id]; return r && { p: r.p, h: r.h, ends: [0, 1].map((e) => { const a = r.h[0], b = r.h[r.h.length - 1], d = e ? a - b : b - a; return Math.abs(d) < 3 ? 'Much the same height at both ends' : d > 0 ? 'Finishes ' + Math.round(d) + ' m higher than it starts' : 'Finishes ' + Math.round(-d) + ' m lower than it starts'; }) }; },
    weather: () => K_WX.map(([n, l]) => [n, l.map((k) => [k, k === 'changing' ? 'Turns halfway round' : _n[k].name])]), wxFor: (m) => { const b = KBIO[defOf(m.id).world]; return b === 'snow' || b === 'alpine' ? ['clear', 'arctic', 'overcast', 'snowfall', 'blizzard', 'mist', 'windy'] : b === 'desert' || b === 'savanna' ? ['clear', 'safari', 'haze', 'heatwave', 'sandstorm', 'windy', 'storm'] : ['clear', 'safari', 'overcast', 'drizzle', 'storm', 'monsoon', 'mist', 'fog', 'windy', 'rainbow']; }, tods: K_TODS.map((t) => [t[0], t[1]]),
    extra: (Q) => { const g = kown(app, Q.veh), o = g.tyres || ['stock'], f = g.setup.mods.tyreType || 'stock'; return `<h4>Tyres</h4><div class="rk-row">${Pr.map((k) => `<button class="rk-b ${f === k.key ? 'on' : ''}" data-a="tyre" data-v="${k.key}">${k.name}${o.includes(k.key) ? '' : ' · ' + k.price + ' cr'}</button>`).join('')}</div><p style="margin:6px 0 0;color:#a9b4bc;font-size:13px">You have ${pr.credits.toLocaleString()} credits.</p>`; },
    extraActs: (Q, again) => ({ tyre: (k) => { const g = kown(app, Q.veh), t = Pr.find((x) => x.key === k); g.tyres = g.tyres || ['stock']; if (!g.tyres.includes(k)) { if (pr.credits < t.price) return menu.toast('Not enough credits'); pr.credits -= t.price; g.tyres.push(k); } g.setup.mods.tyreType = k; app.save(); again(); } }),
    tune: (id, back) => { kown(app, id); app.kmenu.close(); menu.gv = id; S.veh = pr.current = id; menu.garageBack = back; menu.gtab = 'perf'; menu.go('garage'); }, race: (Q) => app.kitRace(Q), fly: (Q, back) => app.kitFly(Q, back) });
  const key = { go: ['W or ↑', 'RT'], brake: ['S or ↓', 'LT'], steer: ['A and D or ← →', 'the left stick'], hand: ['Space', 'A'], view: ['C', 'Select'], rec: ['R', 'X'] };
  app.coach = new Kit.Coach({ go: key.go, rec: key.rec, lessons: key, top: '92px', units: () => app.settings.units, rumble: (a, b, ms) => app.input.rumble(a, b, ms), recover: () => { const r = app.race; if (r && r.state === 'racing' && !r.paused) r.place(Math.max(r.stage.track.startIdx, r.vehicle.phys.idx - 2), r.resetPen()); }, restart: () => menu.a_restart(), rows: [['Go', 'W', 'RT'], ['Brake / reverse', 'S', 'LT'], ['Steer', 'A D', 'L-stick'], ['Slide', 'Space', 'A'], ['Boost', 'Shift', 'LB'], ['Recover', 'R', 'X'], ['Next view', 'C', 'Select'], ['Pause', 'Esc', 'Menu']] });
  const root = () => app.kmenu.on || app.flying || menu.loader.classList.contains('on') ? null : menu.overlay.classList.contains('on') ? menu.overlay : app.race || menu.el.style.display === 'none' ? null : menu.el;
  app.knav = new Kit.Nav({ root, keys: true, cls: 'rk-focus', tabs: '.tabs', back: () => { const e = root(); app.input.pressed.delete('Escape'); if (e === menu.overlay) { const l = e.querySelector('[data-a=psback]') || e.querySelector('[data-a=kno]') || e.querySelector('[data-a=resume],[data-a=chcontinue],[data-a=closeov],[data-a=tomenu]'); if (l) l.click(); } else if (e) { const l = e.querySelector('.back'); if (l) l.click(); } }, start: () => { const e = root(); if (!e || app.race) return; const l = e.querySelector('button.go:not([disabled]),[data-a=krace]'); if (l) l.click(); }, sound: () => app.audio.click() });
  app.padnav = { update() {}, hide() {}, visible: true, focus: (e) => app.knav.set(e) }; document.addEventListener('mouseover', (e) => { const r = root(), b = r && e.target.closest && e.target.closest('button,select'); if (b && r.contains(b)) app.knav.set(b, true); });
}
$h.prototype.kitRace = function (Q) {
  const d = defOf(Q.map); if (Q.rev) { d.rev = true; d.id += '-r'; } if (Q.tod && Q.tod !== 'default') { d.tod = Q.tod; d.weather2 = null; }
  if (Q.wx === 'changing') { const n = nn[d.world].weather.map((i) => i.v).filter((i) => i !== d.weather && !K_LIGHTONLY[i]); if (K_LIGHTONLY[d.weather]) d.weather = 'overcast'; d.weather2 = n[Math.floor(Math.random() * n.length)] || 'drizzle'; d.changeAt = 0.3 + Math.random() * 0.4; } else if (Q.wx && Q.wx !== 'default') { d.weather = Q.wx; d.weather2 = null; }
  kown(this, Q.veh); const m = this.menu; m.q.vehicle = Q.veh; m.kopt = { weapon: Q.weapon, practice: !!Q.practice, map: Q.map }; m.startStage(d, 'quick');
};
$h.prototype.tutorial = function () { const m = this.menu, d = defOf('tutorial'); kown(this, this.pick.veh); m.q.vehicle = this.pick.veh; m.kopt = { practice: true, tutorial: true, weapon: 'none', map: 'tutorial' }; m.startStage(d, 'quick'); };
$h.prototype.kitFly = function (Q, back) {
  const d = defOf(Q.map); if (Q.rev) d.rev = true; if (Q.tod !== 'default' && Q.tod !== 'random') d.tod = Q.tod; if (Q.wx !== 'default' && Q.wx !== 'random' && Q.wx !== 'changing') d.weather = Q.wx; d.weather2 = null; this.menu.loading(true, d);
  setTimeout(() => { try { this.endRace(true); const st = new fo(d, { quality: this.settings.quality, renderer: this.renderer }); this.scene = new si(); this.scene.add(st.group); this.scene.fog = st.fog; this.scene.environment = st.env || null; this.renderer.setClearColor(st.weather.fog); this.menu.el.style.display = 'none'; this.flying = { st, t: 0, back, d }; } catch (e) { console.error(e); back(); } this.menu.loading(false); }, 40);
};
const k0_frame = $h.prototype.frame; $h.prototype.frame = function (t, e = true) {
  const F = this.flying, gp = Kit.pad(), st = !!(gp && gp.buttons[9] && gp.buttons[9].pressed && !gp.buttons[8].pressed), hit = st && !this._st; this._st = st; if (!F) { if (hit && this.race && this.race.state !== 'finished') this.menu.togglePause(); return k0_frame.call(this, t, e && !(this.kmenu.on && !this.race)); } const T = F.st.track, g = Kit.pad(), any = this.input.pressed.size || (g && g.buttons.some((b, i) => i < 10 && b.pressed)); F.t += t; const len = T.length; this.camera.fov = 60; this.camera.updateProjectionMatrix();
  const done = Kit.fly(this.camera, F.t, (u) => { const i = kcl(T.startIdx + u * (T.finishIdx - T.startIdx), 1, T.n - 2), a = Math.floor(i), w = i - a; return [klerp(T.px[a], T.px[a + 1], w), klerp(T.py[a], T.py[a + 1], w), klerp(T.pz[a], T.pz[a + 1], w)]; }, len, F.d.name); F.st.update(t, this.camera, this.camera.position, T.startIdx); if (e) this.renderer.render(this.scene, this.camera); this.input.update(t); this.input.endFrame();
  if ((any && F.t > 0.6) || done) { Kit.fly(null); this.flying = null; F.st.dispose(); this.scene = new si(); this.menu.el.style.display = ''; F.back(); }
};
const kq = qs.prototype, kbar = (n, f) => `<div class="stat"><span>${n}</span><i style="--v:${Math.round(f * 100)}%"></i></div>`;
kq.s_title = function () {
  const a = this.app, t = a.profile, v = me[t.current] || me.fairway, s = kstats(v); a.pick.veh = v.id; this._after = () => { a.kmenu.paint(this.el); for (const b of this.el.querySelectorAll('[data-rk]')) b.addEventListener('click', () => { a.audio.click(); a.kmenu.home(b.dataset.rk, () => this.go('title')); }); };
  const ch = t.champ && t.champ.active ? t.champ : null, ix = (act, v, label, meta = '') => `<button class="ix" data-a="${act}"${v ? ` data-v="${v}"` : ''}><span>${label}</span>${meta ? `<small>${meta}</small>` : ''}</button>`;
  return `<div class="title-screen kit"><div class="logo"><div class="l1">Off<span>Course</span>Rally</div><div class="l2">${Gs.length} vehicles · ${K_MAPS.length} maps · 15 countries, off-road and fantasy</div></div>
    <div class="kt-two"><div>${a.kmenu.cards()}<div class="stats">${Object.entries(s).map(([k, f]) => kbar(k, f)).join('')}</div><p class="meta">${kspeed(a, v.top)} · ${v.mass} kg · ${v.floats ? 'floats' : v.tracked ? 'tracks' : v.drive}</p>
    <button class="big pri tgo" data-a="krace"><b>Quick race</b><small>Set up the map, end and weather, then go</small></button></div>
    <nav class="kt-nav" aria-label="Main menu"><h4>Race</h4>${ix('krnd', '', 'Surprise me: go now', 'any map, any weather')}${ix('kchamp', '', ch ? 'Continue championship' : 'Championship', ch ? 'in progress' : 'a season of rallies')}${ix('kteach', '', 'Tutorial, two minutes', t.taught ? 'done' : '')}
    <h4>Garage</h4>${ix('nav', 'garage', 'Garage and parts', t.credits.toLocaleString() + ' cr')}${ix('nav', 'crew', 'Pick your crew', We[t.crew]?.team || '')}
    <h4>Help</h4>${ix('nav', 'settings', 'Settings')}${ix('nav', 'about', 'About')}</nav></div>
    <div class="profile-chip">${this.medalCount()}</div><div class="credit">Produced by Jack Orville Rose Jr.</div></div>`;
};
const k0_go = kq.go; kq.go = function (t, e) { if (t === 'quick') { k0_go.call(this, 'title'); return; } if (this.screen === 'garage' && t === 'title' && this.garageBack) { const b = this.garageBack; this.garageBack = null; this.app.pick.veh = this.gv || this.app.pick.veh; k0_go.call(this, 'title'); this.app.thumbs.forget(this.gv); b(); return; } if (this.screen === 'garage') this.app.thumbs.forget(this.garageEntry().id); k0_go.call(this, t, e); };
kq.a_krace = function () { this.app.kmenu.home('race', () => this.go('title')); };
kq.a_krnd = function () { this.app.kmenu.surprise(); };
kq.a_kteach = function () { this.overlay.className = 'overlay'; this.overlay.innerHTML = ''; this.app.tutorial(); };
kq.a_kchamp = function () { const p = this.app.profile; if (p.taught || (p.champ && p.champ.active)) return this.go('champ'); this.ask('New here?', 'The championship runs over many stages and damage carries on between them. The tutorial takes about two minutes and covers the controls, the corner calls and how to get back on the road.', [['kteach', 'Do the tutorial first'], ['kskip', 'Go straight to the championship'], ['kno', 'Back']]); };
kq.a_kskip = function () { this.app.profile.taught = true; this.app.save(); this.go('champ'); };
kq.a_kno = function () { this.overlay.className = 'overlay'; this.overlay.innerHTML = ''; };
kq.ask = function (h, p, b) { this.overlay.className = 'overlay on'; this.overlay.innerHTML = `<div class="dialog ask"><h2>${h}</h2><p>${p}</p><div class="btns col">${b.map(([a, t]) => `<button data-a="${a}">${t}</button>`).join('')}</div></div>`; };
const k0_chab = kq.a_chabandon; kq.a_chabandon = function () { this.ask('Abandon this season?', 'Your place in the championship will be lost.', [['kno', 'Keep racing'], ['kquitch', 'Abandon the season']]); };
kq.a_kquitch = function () { this.a_kno(); this.app.profile.champ = null; this.app.save(); this.go('champ'); };
// any vehicle can be picked for a cup; choosing one of another class changes the cup
const k0_cset = kq.champSetup; kq.champSetup = function () { const p = this.app.profile, i = this.cs = this.cs || { cls: me[p.current].cls, diff: 'amateur', len: 5, vehicle: p.current, tour: 'classic' }; if (!Object.keys(p.garage).some((u) => me[u] && me[u].cls === i.cls)) { const v = Gs.find((x) => x.cls === i.cls && x.rep) || Gs.find((x) => x.cls === i.cls); kown(this.app, v.id); } const h = k0_cset.call(this).replace('<h3>Difficulty</h3>', '<button class="mini" data-a="csv">Choose another vehicle</button><h3>Difficulty</h3>'); this._after = () => this.app.thumbs.scan(this.el); return h; };
kq.a_csv = function () { const back = () => { this.app.kmenu.close(); this.go('champ'); }; this.app.kmenu.vehicles(back, (id) => { kown(this.app, id); this.cs.cls = me[id].cls; this.cs.vehicle = id; back(); }); };
const k0_garage = kq.s_garage; kq.s_garage = function () { this.gv = this.gv || this.app.profile.current; kown(this.app, this.gv); if (this.gtab === 'dealer') this.gtab = 'perf'; const h = k0_garage.call(this), a = h.indexOf('<div class="veh-list">'), b = h.indexOf('<div class="gtop">'); return h.slice(0, a) + '<button class="mini" data-a="gpick">Change vehicle</button>' + h.slice(b); };
kq.a_gpick = function () { const back = () => { this.app.kmenu.close(); const g = this.garageBack; this.garageBack = null; this.go('garage'); this.garageBack = g; }; this.app.thumbs.forget(this.gv); this.app.kmenu.vehicles(back, (id) => { kown(this.app, id); this.gv = id; back(); }); };
const k0_paint = kq.g_paint; kq.g_paint = function (i, r) { let h = k0_paint.call(this, i, r); if (r.kit) h = h.replace(/<label>(Rims|Rim style|Livery|Race number|Accessory)[\s\S]*?<\/label>/g, ''); return h; };
const k0_pause = kq.showPause; kq.showPause = function () { k0_pause.call(this); this.app.coach.show(false); if (this.app.race && this.app.race.guns) this.app.race.guns.show(false); const r = this.overlay.querySelector('[data-a=restart]'); if (r) r.textContent = 'Restart stage (T)'; const b = this.overlay.querySelector('[data-a=resume]'); if (b && this.app.race.state === 'racing') b.insertAdjacentHTML('afterend', '<button data-a="krec">Recover to road (R)</button>'); };
kq.a_krec = function () { this.a_resume(); this.app.coach.o.recover(); };
const k0_resume = kq.a_resume; kq.a_resume = function () { k0_resume.call(this); if (this.app.race) { this.app.coach.show(true); if (this.app.race.guns) this.app.race.guns.show(true); } };
const k0_fin = kq.finished; kq.finished = function (t, e) {
  const R = this.app.race, k = R && R.cfg.kit || {}; this.app.coach.stop(); if (R && R.guns) R.guns.show(false); if (!k.practice) { k0_fin.call(this, t, e); const n = this.overlay.querySelector('[data-a=nextstage]'); if (n) n.textContent = 'Next map'; return; }
  if (k.tutorial) { this.app.profile.taught = true; this.app.save(); } R.hud.show(false); this.screen = 'results'; this.overlay.className = 'overlay on'; this.overlay.innerHTML = `<div class="dialog results"><h2>${k.tutorial ? 'Tutorial finished' : 'Practice finished'}</h2><p class="meta">${t.stage.name}</p><div class="bigtime">${Ie(t.time)}</div><p>Practice runs take no damage and save no time.</p><div class="btns"><button data-a="${k.tutorial ? 'ktorace' : 'kreal'}">${k.tutorial ? 'Pick a race' : 'Race it for real'}</button><button data-a="restart">Drive it again</button><button data-a="tomenu">Menu</button></div></div>`;
};
kq.a_kreal = function () { this.overlay.className = 'overlay'; this.overlay.innerHTML = ''; this.app.pick.practice = false; this.app.kitRace(Object.assign({}, this.app.pick, { map: this.kopt.map, weapon: this.kopt.weapon })); };
kq.a_ktorace = function () { this.a_tomenu(); this.a_krace(); };
kq.a_nextstage = function () { const S = this.app.pick, m = this.kopt && K_MAPS.includes(this.kopt.map) ? this.kopt.map : S.map, k = m.lastIndexOf('-'), w = m.slice(0, k), n = w === 'offroad' || w === 'fantasy' ? 20 : Ws(w); S.map = w + '-' + ((+m.slice(k + 1) % n) + 1); this.overlay.className = 'overlay'; this.overlay.innerHTML = ''; this.app.profile.pick = Object.assign({}, S); this.app.save(); this.app.kitRace(Object.assign({}, S, { wx: 'default', tod: 'default' })); };
const k0_chfin = kq.champFinished; kq.champFinished = function (n, i) { this.app.coach.stop(); k0_chfin.call(this, n, i); };

addEventListener('DOMContentLoaded', () => {
  new $h();
});
