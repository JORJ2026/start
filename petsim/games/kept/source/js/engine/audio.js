/* KEPT — fully synthesised audio (WebAudio): ambience, horror stingers, pet voices, footsteps. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const A = (K.audio = {});
  let ctx = null, master = null, amb = null, noiseBuf = null, heart = null, tv = null;

  A.init = function () {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = K.gfx.s.volume; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; }
  };
  A.ready = () => !!ctx;
  A.setMuted = m => { if (master) master.gain.value = m ? 0 : K.gfx.s.volume; };
  A.setVolume = v => { if (master) master.gain.value = v; };
  const now = () => ctx.currentTime;

  function noise(dur, filterType, freq, q, gain, when, attack, release) {
    if (!ctx) return null;
    const t = (when || now());
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = filterType || 'lowpass'; f.frequency.value = freq || 800; f.Q.value = q || 1;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + (attack || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + (release || 0.05));
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random()); src.stop(t + dur + (release || 0.05) + 0.05);
    return { src, f, g };
  }
  function tone(type, f0, f1, dur, gain, when, attack) {
    if (!ctx) return null;
    const t = (when || now());
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + (attack || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    return { o, g };
  }
  function pan(node, x) { if (!ctx || !ctx.createStereoPanner) return node; const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, x || 0)); return p; }

  /* ----- ambience ----- */
  A.startAmbience = function (kind) {
    if (!ctx) return;
    A.stopAmbience();
    const out = ctx.createGain(); out.gain.value = 0; out.connect(master);
    out.gain.linearRampToValueAtTime(kind === 'clinic' ? 0.25 : 0.35, now() + 3);
    const nodes = [];
    const drone = (f, type, g) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; const gg = ctx.createGain(); gg.gain.value = g; o.connect(gg); gg.connect(out); o.start(); nodes.push(o); return o; };
    drone(kind === 'clinic' ? 60 : 41, 'sine', 0.22); drone(kind === 'clinic' ? 120 : 41.7, 'sine', 0.12); drone(kind === 'clinic' ? 180.5 : 82.9, 'triangle', 0.03);
    const wind = ctx.createBufferSource(); wind.buffer = noiseBuf; wind.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 400; wf.Q.value = 0.7;
    const wg = ctx.createGain(); wg.gain.value = kind === 'clinic' ? 0.02 : 0.08;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = 250; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
    wind.connect(wf); wf.connect(wg); wg.connect(out); wind.start(); nodes.push(wind, lfo);
    amb = { out, nodes };
  };
  A.stopAmbience = function () { if (!amb) return; const a = amb; amb = null; try { a.out.gain.linearRampToValueAtTime(0, now() + 1); setTimeout(() => a.nodes.forEach(n => { try { n.stop(); } catch (e) { /* stopped */ } }), 1200); } catch (e) { /* ignore */ } };

  /* ----- one-shots ----- */
  A.click = () => tone('square', 900, 600, 0.05, 0.03);
  A.step = (surf, run) => { if (!ctx) return; const f = surf === 'tile' ? 2200 : 700; noise(0.06, 'bandpass', f * (0.8 + Math.random() * 0.4), 1.5, run ? 0.08 : 0.05); if (surf !== 'tile' && Math.random() < 0.08) A.creak(0.03); };
  A.creak = (g) => { if (!ctx) return; const t = now(); const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(90 + Math.random() * 40, t); o.frequency.linearRampToValueAtTime(140 + Math.random() * 80, t + 0.4); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 8; const gg = ctx.createGain(); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(g || 0.06, t + 0.1); gg.gain.linearRampToValueAtTime(0, t + 0.6); o.connect(f); f.connect(gg); gg.connect(master); o.start(t); o.stop(t + 0.7); };
  A.knock = (n) => { if (!ctx) return; n = n || 3; for (let i = 0; i < n; i++) { const w = now() + i * 0.32 + Math.random() * 0.05; tone('sine', 120, 50, 0.18, 0.5, w); noise(0.05, 'lowpass', 600, 1, 0.3, w); } };
  A.slam = () => { if (!ctx) return; tone('sine', 80, 30, 0.6, 0.8); noise(0.25, 'lowpass', 900, 0.8, 0.6); setTimeout(() => A.creak(0.05), 300); };
  A.stinger = () => { if (!ctx || K.gfx.s.jumpScares === false) { A.whisper && ctx && A.whisper(); return; } [311, 329.6, 349, 466].forEach((f, i) => { tone('sawtooth', f, f * 0.98, 2.2, 0.035, now() + i * 0.01, 0.02); }); noise(1.4, 'highpass', 3000, 0.5, 0.06, null, 0.01, 0.4); };
  A.whisper = () => { if (!ctx) return; for (let i = 0; i < 5; i++) { const n = noise(0.25 + Math.random() * 0.3, 'bandpass', 1800 + Math.random() * 2200, 6, 0.06, now() + i * 0.28 + Math.random() * 0.1, 0.05, 0.1); if (n) n.f.frequency.linearRampToValueAtTime(900 + Math.random() * 2000, now() + i * 0.3 + 0.3); } };
  A.heartbeat = (k) => { if (!ctx) return; const g = 0.15 + 0.35 * k; tone('sine', 62, 40, 0.14, g); tone('sine', 58, 38, 0.12, g * 0.7, now() + 0.22); };
  A.flicker = () => { if (!ctx) return; for (let i = 0; i < 4; i++) noise(0.02, 'highpass', 4000, 1, 0.05, now() + i * 0.06 + Math.random() * 0.05); tone('square', 120, 120, 0.3, 0.01); };
  A.switchClick = () => { tone('square', 1400, 900, 0.03, 0.05); noise(0.02, 'highpass', 3000, 1, 0.05); };
  A.coin = () => { tone('triangle', 880, 880, 0.08, 0.08); tone('triangle', 1320, 1320, 0.15, 0.06, now() + 0.07); };
  A.error = () => tone('square', 200, 140, 0.18, 0.05);
  A.crunch = () => { noise(0.07, 'bandpass', 2200 + Math.random() * 900, 2, 0.12, null, 0.002, 0.03); noise(0.05, 'highpass', 3500, 1, 0.06, now() + 0.06, 0.002, 0.02); };
  A.lap = () => { tone('sine', 500 + Math.random() * 200, 260, 0.07, 0.05); };
  A.pour = () => { noise(0.18, 'bandpass', 3000, 1.5, 0.05, null, 0.01, 0.08); };
  A.scrub = () => { noise(0.12, 'bandpass', 1800, 1, 0.06, null, 0.01, 0.05); };
  A.splash = () => { noise(0.35, 'lowpass', 1800, 0.7, 0.14, null, 0.005, 0.2); };
  A.pop = () => { tone('sine', 900, 1500, 0.06, 0.07); };
  A.whoosh = () => { noise(0.25, 'bandpass', 900, 0.8, 0.08, null, 0.08, 0.1); };
  A.thud = () => { tone('sine', 120, 50, 0.12, 0.14); };
  A.beep = () => { tone('square', 1500, 1500, 0.12, 0.05); };
  A.brushSfx = () => { noise(0.16, 'highpass', 4500, 0.7, 0.05, null, 0.03, 0.06); };
  A.cook = () => { noise(1.2, 'highpass', 2500, 0.6, 0.05, null, 0.2, 0.4); tone('sine', 600, 600, 0.1, 0.05, now() + 1.3); };
  A.page = () => noise(0.25, 'bandpass', 3000, 0.8, 0.08, null, 0.02, 0.1);
  A.bubble = () => { for (let i = 0; i < 3; i++) tone('sine', 400 + Math.random() * 600, 1200 + Math.random() * 800, 0.08, 0.04, now() + i * 0.09); };
  A.staticOn = (on) => { if (!ctx) return; if (on && !tv) { const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; const g = ctx.createGain(); g.gain.value = 0.04; n.connect(f); f.connect(g); g.connect(master); n.start(); tv = { n, g }; } else if (!on && tv) { try { tv.n.stop(); } catch (e) { /* ignore */ } tv = null; } };

  A.ring = () => { if (!ctx) return; for (let i = 0; i < 2; i++) { const w = now() + i * 0.45; tone('square', 440, 440, 0.38, 0.03, w); tone('square', 480, 480, 0.38, 0.03, w); } };
  A.shutter = () => { noise(0.04, 'highpass', 3000, 1, 0.15); noise(0.06, 'bandpass', 1200, 2, 0.1, now() + 0.07); };
  A.thunder = () => { if (!ctx) return; noise(3.5, 'lowpass', 180, 0.7, 0.55, null, 0.05, 1.5); tone('sine', 45, 28, 2.5, 0.35); };
  A.breathe = (k) => { if (!ctx) return; noise(0.9, 'bandpass', 700, 1.2, 0.03 + 0.05 * (k || 0), null, 0.35, 0.3); };
  A.drip = () => tone('sine', 1800 + Math.random() * 600, 600, 0.12, 0.04);
  let rainN = null;
  A.rain = (k) => {
    if (!ctx) return;
    if (k > 0.02 && !rainN) { const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 0.4; const g = ctx.createGain(); g.gain.value = 0; n.connect(f); f.connect(g); g.connect(master); n.start(); rainN = { n, g }; }
    if (rainN) { rainN.g.gain.value = 0.07 * k; if (k <= 0.02) { try { rainN.n.stop(); } catch (e) { /* ignore */ } rainN = null; } }
  };
  A.setDread = (d) => { if (amb && amb.nodes[0] && amb.nodes[0].frequency) amb.nodes[0].frequency.value = 41 - d * 8; };

  /* ----- pet voices ----- */
  A.voice = function (kind, size, mood) {
    if (!ctx) return;
    size = size || 0.3; const p = Math.max(0.4, Math.min(2.5, 0.3 / size));
    switch (kind) {
      case 'meow': { const t = now(); const o = ctx.createOscillator(); o.type = 'sawtooth'; const f0 = 420 * Math.sqrt(p); o.frequency.setValueAtTime(f0 * 0.8, t); o.frequency.linearRampToValueAtTime(f0 * 1.3, t + 0.18); o.frequency.linearRampToValueAtTime(f0 * 0.7, t + 0.55); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1800, t + 0.2); f.frequency.linearRampToValueAtTime(700, t + 0.55); f.Q.value = 3; const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.06); g.gain.linearRampToValueAtTime(0, t + 0.6); o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + 0.65); break; }
      case 'purr': { const t = now(); const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180; const g = ctx.createGain(); g.gain.value = 0; const lfo = ctx.createOscillator(); lfo.frequency.value = 26; const lg = ctx.createGain(); lg.gain.value = 0.25; lfo.connect(lg); lg.connect(g.gain); n.connect(f); f.connect(g); g.connect(master); n.start(t); lfo.start(t); n.stop(t + 2.5); lfo.stop(t + 2.5); break; }
      case 'bark': { const reps = mood === 'angry' ? 3 : 2; for (let i = 0; i < reps; i++) { const w = now() + i * 0.28; const f0 = 280 * p; tone('sawtooth', f0, f0 * 0.6, 0.16, 0.18, w, 0.005); noise(0.1, 'bandpass', 900 * p, 2, 0.18, w); } break; }
      case 'growl': { const t = now(); const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 70 * p; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 400; const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.15, t + 0.3); g.gain.linearRampToValueAtTime(0, t + 1.6); const lfo = ctx.createOscillator(); lfo.frequency.value = 18; const lg = ctx.createGain(); lg.gain.value = 0.05; lfo.connect(lg); lg.connect(g.gain); o.connect(f); f.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + 1.7); lfo.stop(t + 1.7); break; }
      case 'whine': tone('sine', 900 * p, 1300 * p, 0.5, 0.06); break;
      case 'hiss': noise(0.9, 'highpass', 2500, 0.7, 0.12, null, 0.05, 0.2); break;
      case 'chitter': for (let i = 0; i < 7; i++) tone('square', 1800 + Math.random() * 900, 1400, 0.04, 0.03, now() + i * 0.06); break;
      case 'dook': for (let i = 0; i < 5; i++) { tone('triangle', 600 + Math.random() * 200, 500, 0.07, 0.06, now() + i * 0.11); } break;
      case 'bleat': { const t = now(); const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 300; const lfo = ctx.createOscillator(); lfo.frequency.value = 9; const lg = ctx.createGain(); lg.gain.value = 25; lfo.connect(lg); lg.connect(o.frequency); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 2; const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.05); g.gain.linearRampToValueAtTime(0, t + 0.7); o.connect(f); f.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + 0.75); lfo.stop(t + 0.75); break; }
      case 'chirp': for (let i = 0; i < 3; i++) { const f0 = 2600 * Math.sqrt(p) + Math.random() * 800; tone('sine', f0, f0 * 1.4, 0.08, 0.06, now() + i * 0.12); } break;
      case 'squeak': tone('sine', 3000 * Math.sqrt(p), 3600 * Math.sqrt(p), 0.07, 0.05); tone('sine', 3200, 2800, 0.06, 0.04, now() + 0.1); break;
      case 'hoot': for (let i = 0; i < 4; i++) tone('triangle', 380 + i * 60, 520 + i * 90, 0.22, 0.09, now() + i * 0.2, 0.02); break;
      case 'grunt': tone('sawtooth', 110, 70, 0.22, 0.12); tone('sawtooth', 120, 80, 0.2, 0.1, now() + 0.28); break;
      case 'oink': tone('sawtooth', 180, 120, 0.14, 0.12); tone('sawtooth', 200, 110, 0.18, 0.12, now() + 0.2); break;
      case 'chuff': noise(0.25, 'bandpass', 500, 1, 0.08, null, 0.02, 0.1); break;
      case 'bubble': A.bubble(); break;
      default: break;
    }
  };
  /* parrots really talk: speech synthesis when the browser has it */
  A.speak = function (text, pitch, rate) {
    try {
      if (!window.speechSynthesis) return false;
      const u = new SpeechSynthesisUtterance(text); u.pitch = pitch == null ? 1.6 : pitch; u.rate = rate || 0.9; u.volume = Math.min(1, K.gfx.s.volume);
      window.speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  };
})(window.K);
