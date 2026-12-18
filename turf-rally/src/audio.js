// Synthesised audio (WebAudio, no files). Produced by Jack Orville Rose Jr
import { SURF } from './data.js';
export class Audio {
  constructor(settings) { this.settings = settings; this.ctx = null; this.on = false;
    const kick = () => this.init(); addEventListener('pointerdown', kick, { once: false }); addEventListener('keydown', kick, { once: false }); }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.settings.volume ?? 0.8; this.master.connect(c.destination);
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; this.noiseBuf = buf;
    this.race = c.createGain(); this.race.gain.value = 0; this.race.connect(this.master);
    // engine voices
    this.o1 = c.createOscillator(); this.o2 = c.createOscillator(); this.o1.type = 'sawtooth'; this.o2.type = 'square';
    this.eg = c.createGain(); this.eg.gain.value = 0; this.ef = c.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 600;
    this.g2 = c.createGain(); this.g2.gain.value = 0.5; this.o1.connect(this.ef); this.o2.connect(this.g2); this.g2.connect(this.ef); this.ef.connect(this.eg); this.eg.connect(this.race);
    this.lfo = c.createOscillator(); this.lfo.type = 'square'; this.lg = c.createGain(); this.lg.gain.value = 0; this.lfo.connect(this.lg); this.lg.connect(this.eg.gain);
    this.o1.start(); this.o2.start(); this.lfo.start();
    const loop = (type, f, q) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.race); s.start(); return { g, fl }; };
    this.roll = loop('bandpass', 500, 0.6); this.skid = loop('bandpass', 1400, 2.5); this.wind = loop('lowpass', 500, 0.3); this.hiss = loop('highpass', 2500, 0.5);
    this.rain = loop('highpass', 1800, 0.3); this.crowdN = loop('bandpass', 900, 0.8);
    this.kind = 'single'; this.ambT = 2; this.revT = 0; this.lastThr = 0; this.windX = 0;
  }
  ambient(night, W) { this.night = night; this.ambOn = !W.p; }
  setWeather(r, w) { if (!this.ctx) return; this.rain.g.gain.setTargetAtTime(Math.min(0.3, r * 0.17), this.ctx.currentTime, 0.5); this.windX = w; }
  thunder() { setTimeout(() => { this.burst(2.4, 170, 0.8); this.tone(55, 1.8, 'sine', 0.4, 30); }, 300 + Math.random() * 1600); }
  crowd(k) { if (!this.ctx) return; this.crowdN.g.gain.setTargetAtTime(k * 0.11, this.ctx.currentTime, 0.3); if (k > 0.5 && Math.random() < 0.06) this.tone(466, 0.5, 'sawtooth', 0.05); }
  shift() { this.burst(0.05, 900, 0.1); }
  rattle(k) { this.burst(0.05, 700 + Math.random() * 500, 0.1 * k); this.tone(70 + Math.random() * 30, 0.06, 'square', 0.05 * k); }
  pop() { this.burst(0.07, 2500, 0.3); this.tone(120, 0.08, 'square', 0.14, 60); }
  setVolume(v) { if (this.master) this.master.gain.value = v; }
  startRace(veh) { if (!this.ctx) return; this.kind = veh.sound; this.on = true; const el = this.kind === 'electric'; this.o1.type = el ? 'triangle' : 'sawtooth'; this.o2.type = el ? 'sine' : 'square'; this.race.gain.setTargetAtTime(1, this.ctx.currentTime, 0.2); }
  stopRace() { if (!this.ctx) return; this.on = false; this.race.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15); }
  mute(m) { if (!this.ctx) return; this.race.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.1); }
  update(st, P, inp, dt, state) {
    if (!this.ctx || !this.on) return; const t = this.ctx.currentTime, v = Math.abs(st.vf), n = v / P.vtop, th = inp.throttle || 0, k = this.kind;
    let f, vol, cut;
    if (k === 'electric') { f = 70 + n * 520; vol = 0.05 + th * 0.07 + n * 0.05; cut = 1200 + n * 2500; this.lg.gain.setTargetAtTime(0, t, 0.05); }
    else { const gears = 3, x = Math.min(0.999, n) * gears, fr = x - Math.floor(x), rpm = st.air ? 1 : 0.35 + 0.65 * (Math.floor(x) === 0 ? fr : 0.35 + fr * 0.65); const base = k === 'diesel' ? 34 : k === 'twin' ? 52 : 42;
      f = base * (0.8 + rpm * 2.1); vol = 0.09 + th * 0.13; cut = 350 + th * 900 + rpm * 700; this.lfo.frequency.setTargetAtTime(f / (k === 'twin' ? 1 : 2), t, 0.05); this.lg.gain.setTargetAtTime(k === 'twin' ? 0.03 : 0.07, t, 0.05); }
    if (st.boosting) { f *= 1.12; vol += 0.05; }
    this.o1.frequency.setTargetAtTime(f, t, 0.06); this.o2.frequency.setTargetAtTime(f * (k === 'electric' ? 2.01 : 0.5), t, 0.06); this.eg.gain.setTargetAtTime(vol, t, 0.08); this.ef.frequency.setTargetAtTime(cut, t, 0.08);
    const sf = SURF[st.surf] || SURF.gravel, loose = sf.dust[1], gnd = st.air ? 0 : 1;
    this.roll.g.gain.setTargetAtTime(gnd * Math.min(0.22, n * (0.04 + loose * 0.14) * (st.onRoad ? 1 : 1.5)), t, 0.08); this.roll.fl.frequency.setTargetAtTime(300 + n * 900, t, 0.1);
    const slip = Math.abs(st.vl); this.skid.g.gain.setTargetAtTime(gnd * Math.min(0.2, Math.max(0, slip - 1.2) * (st.surf === 'tarmac' ? 0.07 : 0.035)), t, 0.06); this.skid.fl.frequency.setTargetAtTime(st.surf === 'tarmac' ? 1500 : 700, t, 0.1);
    this.wind.g.gain.setTargetAtTime(Math.min(0.3, n * n * 0.12 + this.windX * 0.1), t, 0.1);
    if (st.reversing) { this.revT -= dt; if (this.revT < 0) { this.tone(1000, 0.18, 'square', 0.045); this.revT = 0.6; } }
    if (this.lastThr > 0.5 && th === 0 && P.engine >= 2 && n > 0.4) this.burst(0.25, 6000, 0.07); this.lastThr = th;
    this.ambT -= dt; if (this.ambOn && this.ambT < 0) { if (this.night) { for (let i = 0; i < 3; i++) setTimeout(() => this.tone(4300, 0.05, 'sine', 0.018), i * 70); this.ambT = 0.5 + Math.random() * 0.9; } else { const f = 2200 + Math.random() * 1800; this.tone(f, 0.12, 'sine', 0.025, f * 1.4); if (Math.random() < 0.5) setTimeout(() => this.tone(f * 1.1, 0.1, 'sine', 0.02, f * 0.8), 150); this.ambT = 0.8 + Math.random() * 3.5; } } this.hiss.g.gain.setTargetAtTime(st.boosting ? 0.12 : 0, t, 0.05);
  }
  tone(f, dur, type = 'sine', vol = 0.2, f2) { if (!this.ctx) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02); }
  burst(dur, f, vol) { if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = this.noiseBuf; fl.type = 'lowpass'; fl.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.02); }
  beep(f, dur) { this.tone(f, dur + 0.1, 'square', 0.12); }
  thump(a) { this.tone(110, 0.22, 'sine', 0.35 * a + 0.1, 40); this.burst(0.15, 500, 0.2 * a); }
  crash(a) { this.burst(0.35, 1800, 0.25 + 0.4 * a); this.tone(160, 0.3, 'triangle', 0.3 * a + 0.1, 50); }
  horn() { const h = { electric: [784, 988], diesel: [220, 277], twin: [330, 415], single: [392, 494] }[this.kind] || [415, 523]; this.tone(h[0], 0.4, 'square', 0.12); this.tone(h[1], 0.4, 'square', 0.1); }
  click() { this.tone(900, 0.04, 'square', 0.04); }
  buy() { this.tone(660, 0.1, 'triangle', 0.15); setTimeout(() => this.tone(990, 0.16, 'triangle', 0.15), 90); }
  finish(pos) { const seq = pos === 1 ? [523, 659, 784, 1047] : pos <= 3 ? [523, 659, 784] : [440, 523]; seq.forEach((f, i) => setTimeout(() => this.tone(f, 0.3, 'triangle', 0.18), i * 130)); }
}
