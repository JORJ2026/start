// Night Keeper — fully synthesized WebAudio (no audio files)
(function (NK) {
  'use strict';
  const A = { ctx: null, master: null, amb: null, started: false, listener: { x: 0, z: 0, yaw: 0 } };

  A.init = function () {
    if (A.ctx) { if (A.ctx.state === 'suspended') A.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    A.ctx = new AC();
    A.master = A.ctx.createGain(); A.master.gain.value = NK.Settings.data.volume; A.master.connect(A.ctx.destination);
    // shared noise buffers
    const len = A.ctx.sampleRate * 2;
    A.white = A.ctx.createBuffer(1, len, A.ctx.sampleRate);
    const d = A.white.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    A.brown = A.ctx.createBuffer(1, len, A.ctx.sampleRate);
    const b = A.brown.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; b[i] = last * 3.5; }
  };
  A.setVolume = function (v) { if (A.master) A.master.gain.value = v; };
  const now = () => A.ctx.currentTime;

  function noise(type) { const s = A.ctx.createBufferSource(); s.buffer = type === 'brown' ? A.brown : A.white; s.loop = true; return s; }
  function env(g, t0, a, peak, dcy, sustainT) {
    g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + (sustainT || 0) + dcy);
  }
  // spatial output node: returns a node to connect into
  function out(pos, vol) {
    const g = A.ctx.createGain(); let gain = vol === undefined ? 1 : vol;
    let node = g;
    if (pos && A.ctx.createStereoPanner) {
      const dx = pos.x - A.listener.x, dz = pos.z - A.listener.z; const dist = Math.hypot(dx, dz);
      gain *= 1 / (1 + dist * 0.35);
      const ang = Math.atan2(dx, dz) - A.listener.yaw; // relative bearing
      const p = A.ctx.createStereoPanner(); p.pan.value = -Math.sin(ang) * 0.85;
      g.connect(p); p.connect(A.master);
    } else g.connect(A.master);
    g.gain.value = gain;
    return node;
  }
  function osc(type, f) { const o = A.ctx.createOscillator(); o.type = type; o.frequency.value = f; return o; }

  A.startAmbience = function () {
    if (!A.ctx || A.amb) return;
    const t = now();
    const g = A.ctx.createGain(); g.gain.value = 0; g.connect(A.master);
    g.gain.linearRampToValueAtTime(0.5, t + 4);
    const lp = A.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; lp.connect(g);
    const o1 = osc('sawtooth', 41.2), o2 = osc('sawtooth', 41.9), o3 = osc('sine', 61.7);
    const og = A.ctx.createGain(); og.gain.value = 0.07; o1.connect(og); o2.connect(og); o3.connect(og); og.connect(lp);
    const wind = noise('brown'); const wf = A.ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 400; wf.Q.value = 0.6;
    const wg = A.ctx.createGain(); wg.gain.value = 0.12; wind.connect(wf); wf.connect(wg); wg.connect(g);
    const lfo = osc('sine', 0.07); const lfoG = A.ctx.createGain(); lfoG.gain.value = 250; lfo.connect(lfoG); lfoG.connect(wf.frequency);
    const lfo2 = osc('sine', 0.13); const lfo2G = A.ctx.createGain(); lfo2G.gain.value = 0.08; lfo2.connect(lfo2G); lfo2G.connect(wg.gain);
    [o1, o2, o3, wind, lfo, lfo2].forEach(n => n.start());
    A.amb = { g, nodes: [o1, o2, o3, wind, lfo, lfo2], tension: og };
  };
  A.setTension = function (v) { if (A.amb) A.amb.tension.gain.setTargetAtTime(0.05 + v * 0.18, now(), 1.5); };
  A.stopAmbience = function () {
    if (!A.amb) return; const a = A.amb; A.amb = null;
    a.g.gain.setTargetAtTime(0, now(), 0.5); setTimeout(() => a.nodes.forEach(n => { try { n.stop(); } catch (e) { } }), 2500);
  };

  // ---------- one-shot SFX ----------
  const SFX = {};
  SFX.step = (pos, v) => { const t = now(); const s = A.ctx.createBufferSource(); s.buffer = A.brown; const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500 + Math.random() * 300; const g = A.ctx.createGain(); env(g, t, 0.005, 0.35 * (v || 1), 0.12); s.connect(f); f.connect(g); g.connect(out(pos, 0.7)); s.start(t, Math.random()); s.stop(t + 0.2); };
  SFX.click = (pos) => { const t = now(); const o = osc('square', 1800); const g = A.ctx.createGain(); env(g, t, 0.001, 0.15, 0.03); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.06); };
  SFX.creak = (pos) => { const t = now(); const o = osc('sawtooth', 90); o.frequency.setValueAtTime(90, t); o.frequency.linearRampToValueAtTime(140, t + 0.6); o.frequency.linearRampToValueAtTime(70, t + 1.3);
    const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 8; const g = A.ctx.createGain(); env(g, t, 0.15, 0.25, 0.8, 0.5);
    const am = osc('square', 23); const amg = A.ctx.createGain(); amg.gain.value = 0.5; am.connect(amg); amg.connect(g.gain);
    o.connect(f); f.connect(g); g.connect(out(pos)); o.start(t); am.start(t); o.stop(t + 1.6); am.stop(t + 1.6); };
  SFX.knock = (pos, n) => { n = n || 3; for (let i = 0; i < n; i++) { const t = now() + i * 0.32 + Math.random() * 0.05; const o = osc('sine', 85); o.frequency.exponentialRampToValueAtTime(50, t + 0.12); const g = A.ctx.createGain(); env(g, t, 0.002, 0.9, 0.18); const s = A.ctx.createBufferSource(); s.buffer = A.brown; const sg = A.ctx.createGain(); env(sg, t, 0.002, 0.5, 0.06); s.connect(sg); sg.connect(out(pos)); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.3); s.start(t); s.stop(t + 0.1); } };
  SFX.whisper = (pos) => { const t = now(); const s = noise(); const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 4; f.frequency.setValueAtTime(1200, t);
    for (let i = 0; i < 12; i++) f.frequency.linearRampToValueAtTime(800 + Math.random() * 2600, t + 0.15 + i * 0.14);
    const g = A.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); for (let i = 0; i < 12; i++) g.gain.linearRampToValueAtTime(Math.random() * 0.25, t + 0.1 + i * 0.14); g.gain.linearRampToValueAtTime(0.0001, t + 2);
    s.connect(f); f.connect(g); g.connect(out(pos, 0.9)); s.start(t); s.stop(t + 2.1); };
  SFX.stinger = () => { const t = now(); const g = A.ctx.createGain(); env(g, t, 0.02, 0.5, 2.5, 0.3); g.connect(A.master);
    [233, 247, 311, 466, 523].forEach(fq => { const o = osc('sawtooth', fq); o.detune.value = Math.random() * 30; const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3000; o.connect(f); f.connect(g); o.start(t); o.stop(t + 3); });
    const s = noise(); const sg = A.ctx.createGain(); env(sg, t, 0.01, 0.4, 1.2); s.connect(sg); sg.connect(A.master); s.start(t); s.stop(t + 1.4); };
  SFX.heartbeat = () => { [0, 0.28].forEach((d, i) => { const t = now() + d; const o = osc('sine', 55); o.frequency.exponentialRampToValueAtTime(35, t + 0.15); const g = A.ctx.createGain(); env(g, t, 0.01, i ? 0.4 : 0.6, 0.2); o.connect(g); g.connect(A.master); o.start(t); o.stop(t + 0.3); }); };
  SFX.static = (pos, dur) => { const t = now(); const s = noise(); const f = A.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; const g = A.ctx.createGain(); env(g, t, 0.02, 0.18, 0.2, dur || 1.5); s.connect(f); f.connect(g); g.connect(out(pos)); s.start(t); s.stop(t + (dur || 1.5) + 0.3); };
  SFX.slam = (pos) => { const t = now(); const s = A.ctx.createBufferSource(); s.buffer = A.brown; const g = A.ctx.createGain(); env(g, t, 0.003, 1.2, 0.5); const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; s.connect(f); f.connect(g); g.connect(out(pos)); s.start(t); s.stop(t + 0.7); };
  SFX.cash = () => { const t = now(); [1318, 1760].forEach((fq, i) => { const o = osc('triangle', fq); const g = A.ctx.createGain(); env(g, t + i * 0.08, 0.005, 0.2, 0.4); o.connect(g); g.connect(A.master); o.start(t + i * 0.08); o.stop(t + 0.7); }); };
  SFX.sizzle = (pos) => { const t = now(); const s = noise(); const f = A.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 3000; const g = A.ctx.createGain(); env(g, t, 0.1, 0.2, 0.6, 1.5); s.connect(f); f.connect(g); g.connect(out(pos)); s.start(t); s.stop(t + 2.4); };
  SFX.ui = () => { const t = now(); const o = osc('sine', 660); const g = A.ctx.createGain(); env(g, t, 0.003, 0.08, 0.08); o.connect(g); g.connect(A.master); o.start(t); o.stop(t + 0.12); };
  SFX.breath = () => { const t = now(); const s = noise(); const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 1; const g = A.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.35, t + 0.9); g.gain.linearRampToValueAtTime(0.0001, t + 1.8);
    const p = A.ctx.createStereoPanner ? A.ctx.createStereoPanner() : null; s.connect(f); f.connect(g); if (p) { p.pan.value = Math.random() < 0.5 ? -0.9 : 0.9; g.connect(p); p.connect(A.master); } else g.connect(A.master); s.start(t); s.stop(t + 2); };
  SFX.tick = (pos) => { const t = now(); const o = osc('square', 3200); const g = A.ctx.createGain(); env(g, t, 0.001, 0.05, 0.02); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.04); };

  // ---------- animal voices ----------
  SFX.meow = (pos, pitch) => { pitch = pitch || 1; const t = now(); const o = osc('sawtooth', 500 * pitch); o.frequency.setValueAtTime(420 * pitch, t); o.frequency.linearRampToValueAtTime(780 * pitch, t + 0.25); o.frequency.linearRampToValueAtTime(380 * pitch, t + 0.75);
    const f1 = A.ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 3; f1.frequency.setValueAtTime(700, t); f1.frequency.linearRampToValueAtTime(1600, t + 0.25); f1.frequency.linearRampToValueAtTime(900, t + 0.75);
    const g = A.ctx.createGain(); env(g, t, 0.06, 0.35, 0.35, 0.3); o.connect(f1); f1.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.85); };
  SFX.purr = (pos) => { const t = now(); const s = A.ctx.createBufferSource(); s.buffer = A.brown; s.loop = true; const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 350; const g = A.ctx.createGain(); g.gain.value = 0;
    const am = osc('sine', 26); const amg = A.ctx.createGain(); amg.gain.value = 0.35; am.connect(amg); amg.connect(g.gain); const mg = A.ctx.createGain(); env(mg, t, 0.3, 0.8, 0.8, 1.6);
    s.connect(f); f.connect(g); g.connect(mg); mg.connect(out(pos)); s.start(t); am.start(t); s.stop(t + 3); am.stop(t + 3); };
  SFX.bark = (pos, pitch) => { pitch = pitch || 1; for (let k = 0; k < 2; k++) { const t = now() + k * 0.28; const o = osc('sawtooth', 260 * pitch); o.frequency.setValueAtTime(330 * pitch, t); o.frequency.exponentialRampToValueAtTime(170 * pitch, t + 0.16);
    const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900 * pitch; f.Q.value = 1.4; const g = A.ctx.createGain(); env(g, t, 0.01, 0.55, 0.16);
    const s = noise(); const sg = A.ctx.createGain(); env(sg, t, 0.005, 0.25, 0.1); sg.connect(f);
    o.connect(f); f.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.25); s.connect(sg); s.start(t); s.stop(t + 0.15); } };
  SFX.growl = (pos) => { const t = now(); const o = osc('sawtooth', 70); const am = osc('sine', 18); const amg = A.ctx.createGain(); amg.gain.value = 25; am.connect(amg); amg.connect(o.frequency);
    const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = A.ctx.createGain(); env(g, t, 0.2, 0.45, 0.6, 1.2); o.connect(f); f.connect(g); g.connect(out(pos)); o.start(t); am.start(t); o.stop(t + 2.1); am.stop(t + 2.1); };
  SFX.hiss = (pos) => { const t = now(); const s = noise(); const f = A.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2500; const g = A.ctx.createGain(); env(g, t, 0.05, 0.4, 0.6, 0.4); s.connect(f); f.connect(g); g.connect(out(pos)); s.start(t); s.stop(t + 1.2); };
  SFX.chirp = (pos, pitch) => { pitch = pitch || 1; for (let k = 0; k < 3; k++) { const t = now() + k * 0.12; const o = osc('sine', 2800 * pitch); o.frequency.setValueAtTime(2400 * pitch, t); o.frequency.exponentialRampToValueAtTime(4200 * pitch, t + 0.06); const g = A.ctx.createGain(); env(g, t, 0.005, 0.18, 0.06); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.1); } };
  SFX.squeak = (pos) => { const t = now(); const o = osc('sine', 3600); o.frequency.setValueAtTime(3200, t); o.frequency.linearRampToValueAtTime(4400, t + 0.08); o.frequency.linearRampToValueAtTime(3000, t + 0.16); const g = A.ctx.createGain(); env(g, t, 0.01, 0.12, 0.12); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.2); };
  SFX.chitter = (pos) => { for (let k = 0; k < 6; k++) { const t = now() + k * 0.06; const o = osc('square', 1400 + Math.random() * 500); const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; const g = A.ctx.createGain(); env(g, t, 0.003, 0.1, 0.04); o.connect(f); f.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.06); } };
  SFX.chatter = SFX.chitter;
  SFX.dook = (pos) => { for (let k = 0; k < 4; k++) { const t = now() + k * 0.11; const o = osc('triangle', 520); o.frequency.exponentialRampToValueAtTime(380, t + 0.07); const g = A.ctx.createGain(); env(g, t, 0.004, 0.2, 0.07); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.1); } };
  SFX.bleat = (pos) => { const t = now(); const o = osc('sawtooth', 600); const vib = osc('sine', 9); const vg = A.ctx.createGain(); vg.gain.value = 40; vib.connect(vg); vg.connect(o.frequency); const f = A.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 2; const g = A.ctx.createGain(); env(g, t, 0.05, 0.25, 0.5, 0.2); o.connect(f); f.connect(g); g.connect(out(pos)); o.start(t); vib.start(t); o.stop(t + 0.9); vib.stop(t + 0.9); };
  SFX.bubble = (pos) => { for (let k = 0; k < 5; k++) { const t = now() + k * 0.09 + Math.random() * 0.05; const o = osc('sine', 500 + Math.random() * 600); o.frequency.exponentialRampToValueAtTime(1400, t + 0.05); const g = A.ctx.createGain(); env(g, t, 0.003, 0.08, 0.05); o.connect(g); g.connect(out(pos)); o.start(t); o.stop(t + 0.08); } };

  A.play = function (name, pos, a, b) { if (!A.ctx || !SFX[name]) return; try { SFX[name](pos, a, b); } catch (e) { console.warn('sfx', name, e); } };
  NK.Audio = A;
})(window.NK);
