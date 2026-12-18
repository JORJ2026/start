// Synthesised audio (WebAudio, no files). Produced by Jack Orville Rose Jr
import { SURF } from './data.js';
// each kind of sound has its own volume in Options
const BUSES = ['engine', 'road', 'ambient', 'effects', 'menu'];
export class Audio {
  constructor(settings) { this.settings = settings; this.ctx = null; this.on = false;
    const kick = () => this.init(); addEventListener('pointerdown', kick, { once: false }); addEventListener('keydown', kick, { once: false }); }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.settings.volume ?? 0.8; this.master.connect(c.destination);
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; this.noiseBuf = buf;
    this.race = c.createGain(); this.race.gain.value = 0; this.race.connect(this.master);
    // drive = things that stop when the stage is paused; bus = one-off sounds
    this.drive = {}; this.bus = {}; for (const k of BUSES) { const v = this.settings['vol_' + k] ?? 0.8; const a = this.drive[k] = c.createGain(), b = this.bus[k] = c.createGain(); a.gain.value = b.gain.value = v; a.connect(this.race); b.connect(this.master); }
    // engine voices
    this.o1 = c.createOscillator(); this.o2 = c.createOscillator(); this.o1.type = 'sawtooth'; this.o2.type = 'triangle';
    this.eg = c.createGain(); this.eg.gain.value = 0; this.ef = c.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 300; this.ef.Q.value = 0.5;
    this.g2 = c.createGain(); this.g2.gain.value = 0.5; this.o1.connect(this.ef); this.o2.connect(this.g2); this.g2.connect(this.ef); this.ef.connect(this.eg); this.eg.connect(this.drive.engine);
    this.lfo = c.createOscillator(); this.lfo.type = 'square'; this.lg = c.createGain(); this.lg.gain.value = 0; this.lfo.connect(this.lg); this.lg.connect(this.eg.gain);
    this.o1.start(); this.o2.start(); this.lfo.start();
    const loop = (type, f, q, bus) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.drive[bus]); s.start(); return { g, fl }; };
    this.roll = loop('bandpass', 500, 0.6, 'road'); this.skid = loop('bandpass', 900, 1.1, 'road'); this.wind = loop('lowpass', 500, 0.3, 'road'); this.hiss = loop('bandpass', 700, 0.5, 'engine');
    this.rain = loop('highpass', 1800, 0.3, 'ambient'); this.crowdN = loop('bandpass', 900, 0.8, 'ambient');
    this.kind = 'single'; this.ambT = 2; this.revT = 0; this.lastThr = 0; this.windX = 0;
  }
  ambient(night, W) { this.night = night; this.ambOn = !W.p; }
  setWeather(r, w) { if (!this.ctx) return; this.rain.g.gain.setTargetAtTime(Math.min(0.3, r * 0.17), this.ctx.currentTime, 0.5); this.windX = w; }
  thunder() { setTimeout(() => { this.burst(2.4, 170, 0.8, 'ambient'); this.tone(55, 1.8, 'sine', 0.4, 30, 'ambient'); }, 300 + Math.random() * 1600); }
  crowd(k) { if (!this.ctx) return; this.crowdN.g.gain.setTargetAtTime(k * 0.11, this.ctx.currentTime, 0.3); if (k > 0.5 && Math.random() < 0.06) this.tone(466, 0.5, 'sawtooth', 0.05, 0, 'ambient'); }
  shift() { this.burst(0.05, 700, 0.1, 'engine'); }
  rattle(k) { this.burst(0.05, 700 + Math.random() * 500, 0.1 * k); this.tone(70 + Math.random() * 30, 0.06, 'square', 0.05 * k); }
  pop() { this.burst(0.07, 1100, 0.3, 'engine'); this.tone(120, 0.08, 'triangle', 0.2, 60, 'engine'); }
  // volumes from Options
  apply() { if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(this.settings.volume ?? 0.8, t, 0.03);
    for (const k of BUSES) { const v = this.settings['vol_' + k] ?? 0.8; this.bus[k].gain.setTargetAtTime(v, t, 0.03); this.drive[k].gain.setTargetAtTime(this.solo && this.solo !== k ? 0 : v, t, 0.03); } }
  // let the player hear a volume as they change it: the engine and tires get a short rev
  preview(kind, sound) {
    this.init(); if (!this.ctx) return; this.apply();
    if (kind === 'menu') return; if (kind === 'effects') { this.thump(0.7); return; } if (kind === 'ambient') { for (const [i, f] of [1900, 2300, 2000].entries()) setTimeout(() => this.tone(f, 0.12, 'sine', 0.05, f * 1.3, 'ambient'), i * 170); return; }
    this.stopPreview(); this.saved = [this.on, this.kind, this.ambOn]; this.kind = sound || this.kind; this.setWaves(); this.on = true; this.ambOn = false; this.solo = kind; this.apply(); this.race.gain.setTargetAtTime(1, this.ctx.currentTime, 0.05);
    let n = 0; this.pv = setInterval(() => { n += 0.05; const k = n < 1.6 ? n / 1.6 : Math.max(0, 1 - (n - 1.6) / 0.7); this.update({ vf: k * 20, vl: 0, air: false, boosting: false, surf: 'gravel', onRoad: true, reversing: false }, { vtop: 21, engine: 0 }, { throttle: n < 1.6 ? 1 : 0 }, 0.05); if (n > 2.3) this.stopPreview(); }, 50);
  }
  stopPreview() { clearInterval(this.pv); this.pv = 0; this.solo = null; if (!this.saved) return; [this.on, this.kind, this.ambOn] = this.saved; this.saved = null; this.setWaves(); this.race.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05); this.apply(); }
  setWaves() { const el = this.kind === 'electric'; this.o1.type = el ? 'triangle' : 'sawtooth'; this.o2.type = el ? 'sine' : 'triangle'; }
  startRace(veh) { if (!this.ctx) return; this.stopPreview(); this.kind = veh.sound; this.on = true; this.setWaves(); this.race.gain.setTargetAtTime(1, this.ctx.currentTime, 0.2); }
  stopRace() { if (!this.ctx) return; this.on = false; this.race.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15); }
  mute(m) { if (!this.ctx) return; this.stopPreview(); this.race.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.1); }
  update(st, P, inp, dt, state) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, v = Math.abs(st.vf), n = v / P.vtop, th = inp.throttle || 0, k = this.kind;
    let f, vol, cut;
    if (k === 'electric') { f = 60 + 150 * (1 - Math.exp(-n * 1.8)); vol = 0.1 + th * 0.12 + n * 0.06; cut = 280 + th * 220 + n * 180; this.lg.gain.setTargetAtTime(0, t, 0.05); }
    else { const gears = 3, x = Math.min(0.999, n) * gears, fr = x - Math.floor(x), rpm = st.air ? 1 : 0.35 + 0.65 * (Math.floor(x) === 0 ? fr : 0.35 + fr * 0.65); const base = k === 'diesel' ? 34 : k === 'twin' ? 52 : 42;
      f = base * (0.8 + rpm * 2.1); vol = 0.09 + th * 0.13; cut = 260 + th * 420 + rpm * 340; this.lfo.frequency.setTargetAtTime(f / (k === 'twin' ? 1 : 2), t, 0.05); this.lg.gain.setTargetAtTime(k === 'twin' ? 0.03 : 0.07, t, 0.05); }
    if (st.boosting) { f *= 1.12; vol += 0.05; }
    this.o1.frequency.setTargetAtTime(f, t, 0.06); this.o2.frequency.setTargetAtTime(f * 0.5, t, 0.06); this.eg.gain.setTargetAtTime(vol, t, 0.08); this.ef.frequency.setTargetAtTime(cut, t, 0.08);
    const sf = SURF[st.surf] || SURF.gravel, loose = sf.dust[1], gnd = st.air ? 0 : 1;
    this.roll.g.gain.setTargetAtTime(gnd * Math.min(0.22, n * (0.04 + loose * 0.14) * (st.onRoad ? 1 : 1.5)), t, 0.08); this.roll.fl.frequency.setTargetAtTime(300 + n * 900, t, 0.1);
    const slip = Math.abs(st.vl); this.skid.g.gain.setTargetAtTime(gnd * Math.min(0.2, Math.max(0, slip - 1.2) * (st.surf === 'tarmac' ? 0.07 : 0.035)), t, 0.06); this.skid.fl.frequency.setTargetAtTime(st.surf === 'tarmac' ? 950 : 650, t, 0.1);
    this.wind.g.gain.setTargetAtTime(Math.min(0.3, n * n * 0.12 + this.windX * 0.1), t, 0.1);
    if (st.reversing) { this.revT -= dt; if (this.revT < 0) { this.tone(700, 0.18, 'triangle', 0.06); this.revT = 0.6; } }
    if (this.lastThr > 0.5 && th === 0 && P.engine >= 2 && n > 0.4) this.burst(0.25, 1400, 0.1, 'engine'); this.lastThr = th;
    this.ambT -= dt; if (this.ambOn && this.ambT < 0) { if (this.night) { for (let i = 0; i < 3; i++) setTimeout(() => this.tone(3400, 0.05, 'sine', 0.012, 0, 'ambient'), i * 70); this.ambT = 0.5 + Math.random() * 0.9; } else { const f = 2200 + Math.random() * 1800; this.tone(f, 0.12, 'sine', 0.025, f * 1.4, 'ambient'); if (Math.random() < 0.5) setTimeout(() => this.tone(f * 1.1, 0.1, 'sine', 0.02, f * 0.8, 'ambient'), 150); this.ambT = 0.8 + Math.random() * 3.5; } } this.hiss.g.gain.setTargetAtTime(st.boosting ? 0.12 : 0, t, 0.05);
  }
  tone(f, dur, type = 'sine', vol = 0.2, f2, bus = 'effects') { if (!this.ctx) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(this.bus[bus]); o.start(t); o.stop(t + dur + 0.02); }
  burst(dur, f, vol, bus = 'effects') { if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = this.noiseBuf; fl.type = 'lowpass'; fl.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(fl); fl.connect(g); g.connect(this.bus[bus]); s.start(t, Math.random()); s.stop(t + dur + 0.02); }
  beep(f, dur) { this.tone(f, dur + 0.1, 'square', 0.12); }
  thump(a) { this.tone(110, 0.22, 'sine', 0.35 * a + 0.1, 40); this.burst(0.15, 500, 0.2 * a); }
  crash(a) { this.burst(0.35, 1800, 0.25 + 0.4 * a); this.tone(160, 0.3, 'triangle', 0.3 * a + 0.1, 50); }
  horn() { const h = { electric: [784, 988], diesel: [220, 277], twin: [330, 415], single: [392, 494] }[this.kind] || [415, 523]; this.tone(h[0], 0.4, 'square', 0.12); this.tone(h[1], 0.4, 'square', 0.1); }
  click() { this.tone(560, 0.04, 'triangle', 0.08, 0, 'menu'); }
  buy() { this.tone(660, 0.1, 'triangle', 0.15, 0, 'menu'); setTimeout(() => this.tone(990, 0.16, 'triangle', 0.15, 0, 'menu'), 90); }
  finish(pos) { const seq = pos === 1 ? [523, 659, 784, 1047] : pos <= 3 ? [523, 659, 784] : [440, 523]; seq.forEach((f, i) => setTimeout(() => this.tone(f, 0.3, 'triangle', 0.18), i * 130)); }
}
