/* Audio engine: Karplus-Strong plucked-string synth, strum, click and tone helpers */
(function () {
  let ctx = null;
  let master = null;
  let comp = null;
  const cache = new Map();
  let volume = 0.8;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = volume;
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  // Build a plucked string sample at integer period; playbackRate fine-tunes pitch.
  function buildPluck(midi) {
    const sr = ctx.sampleRate;
    const f = Theory.freq(midi);
    const p = Math.max(2, Math.round(sr / f - 0.5));
    const dur = midi < 52 ? 3.4 : midi < 64 ? 2.8 : 2.2;
    const N = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, N, sr);
    const d = buf.getChannelData(0);
    const ring = new Float32Array(p);
    // Noise burst, lightly smoothed so it sounds like a pick rather than a hiss
    let prev = 0;
    for (let i = 0; i < p; i++) {
      const n = Math.random() * 2 - 1;
      prev = prev * 0.45 + n * 0.55;
      ring[i] = prev;
    }
    const decay = midi < 52 ? 0.9985 : midi < 64 ? 0.9978 : 0.9968;
    let idx = 0;
    for (let n = 0; n < N; n++) {
      const cur = ring[idx];
      const next = ring[(idx + 1) % p];
      ring[idx] = (cur + next) * 0.5 * decay;
      d[n] = cur;
      idx = (idx + 1) % p;
    }
    // normalise
    let peak = 0;
    for (let n = 0; n < N; n++) peak = Math.max(peak, Math.abs(d[n]));
    const g = peak > 0 ? 0.9 / peak : 1;
    for (let n = 0; n < N; n++) d[n] *= g;
    const effective = sr / (p + 0.5);
    return { buf, rate: f / effective };
  }

  function getPluck(midi) {
    let s = cache.get(midi);
    if (!s) { s = buildPluck(midi); cache.set(midi, s); }
    return s;
  }

  const Audio = {
    ensure,
    get ctx() { return ctx; },
    setVolume(v) {
      volume = v;
      if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.02);
    },
    get volume() { return volume; },

    /** Pluck one note. `when` is an AudioContext time (default now). */
    pluck(midi, when, vel, fx) {
      const c = ensure();
      if (!c) return () => {};
      const t = when == null ? c.currentTime : when;
      const { buf, rate } = getPluck(midi);
      const src = c.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      if (fx && (fx.from || fx.to)) { // pitch glide: slides and bends
        src.playbackRate.setValueAtTime(rate * Math.pow(2, (fx.from || 0) / 12), t);
        src.playbackRate.linearRampToValueAtTime(rate * Math.pow(2, (fx.to || 0) / 12), t + (fx.glide || 0.12));
      }
      const g = c.createGain();
      const v = (vel == null ? 0.85 : vel) * 0.6;
      g.gain.setValueAtTime(v, t);
      const hold = Math.min(buf.duration / rate - 0.1, 3);
      g.gain.setValueAtTime(v, t + hold - 0.4);
      g.gain.linearRampToValueAtTime(0, t + hold);
      if (fx && fx.lp) {
        const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = fx.lp; lp.Q.value = 0.7;
        src.connect(lp); lp.connect(g);
      } else src.connect(g);
      g.connect(master);
      src.start(t);
      src.stop(t + hold + 0.05);
      // returns a function that damps this note (a new note on the same string cuts the old one)
      return function cut(at) {
        const a = Math.max(at == null ? c.currentTime : at, t);
        try { g.gain.cancelScheduledValues(a); g.gain.setTargetAtTime(0, a, 0.015); } catch (e) { /* ignore */ }
      };
    },

    /** Pluck a fretted position on a string index (0 = low E). */
    pluckString(stringIdx, fret, when, vel) {
      Audio.pluck(Theory.midiAt(stringIdx, fret), when, vel);
    },

    /** Play a list of midi notes as a strum. dir: 'down' | 'up' */
    strum(midis, opts) {
      const c = ensure();
      if (!c) return;
      opts = opts || {};
      const dir = opts.dir || 'down';
      const spread = opts.spread == null ? 0.028 : opts.spread;
      const start = opts.when == null ? c.currentTime + 0.01 : opts.when;
      const list = dir === 'down' ? midis : midis.slice().reverse();
      list.forEach((m, i) => {
        Audio.pluck(m, start + i * spread, (opts.vel || 0.8) * (0.9 + Math.random() * 0.15));
      });
    },

    /** Play notes one after another (arpeggio / scale run). Returns total duration in s. */
    sequence(midis, step, onNote) {
      const c = ensure();
      if (!c) return 0;
      const base = c.currentTime + 0.03;
      midis.forEach((m, i) => {
        Audio.pluck(m, base + i * step, 0.85);
        if (onNote) setTimeout(() => onNote(i, m), (0.03 + i * step) * 1000);
      });
      return midis.length * step;
    },

    /** Short percussive click (metronome). */
    click(when, accent, soft) {
      const c = ensure();
      if (!c) return;
      const t = when == null ? c.currentTime : when;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'square';
      o.frequency.value = accent ? 1500 : soft ? 800 : 1000;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(accent ? 0.5 : soft ? 0.12 : 0.3, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.06);
    },

    /** Sustained reference tone (tuner). Returns a stop() function. */
    tone(freq) {
      const c = ensure();
      if (!c) return () => {};
      const o = c.createOscillator();
      const o2 = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine'; o2.type = 'triangle';
      o.frequency.value = freq; o2.frequency.value = freq * 2;
      const g2 = c.createGain(); g2.gain.value = 0.15;
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.35, c.currentTime + 0.05);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      o.start(); o2.start();
      return function stop() {
        const t = c.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        o.stop(t + 0.1); o2.stop(t + 0.1);
      };
    },
  };

  // ---- drum kit (synthesized) ----
  let noiseBuf = null;
  function noise() {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
  }
  function env(t, peak, dur) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);
    return g;
  }
  /** type: kick | snare | hat | ohat | rim ; vel 0..1 */
  Audio.drum = function (type, when, vel) {
    const c = ensure(); if (!c) return;
    const t = when == null ? c.currentTime : when; const v = vel == null ? 1 : vel;
    if (type === 'kick') {
      const o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      o.connect(env(t, 0.9 * v, 0.32)); o.start(t); o.stop(t + 0.35);
    } else if (type === 'snare') {
      const n = noise(); const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1200;
      n.connect(hp); hp.connect(env(t, 0.45 * v, 0.17)); n.start(t); n.stop(t + 0.2);
      const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
      o.connect(env(t, 0.3 * v, 0.09)); o.start(t); o.stop(t + 0.1);
    } else if (type === 'hat' || type === 'ohat') {
      const n = noise(); const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000;
      n.connect(hp); hp.connect(env(t, 0.16 * v, type === 'ohat' ? 0.28 : 0.045)); n.start(t); n.stop(t + 0.3);
    } else if (type === 'rim') {
      const o = c.createOscillator(); o.type = 'square'; o.frequency.value = 820;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700;
      o.connect(bp); bp.connect(env(t, 0.25 * v, 0.04)); o.start(t); o.stop(t + 0.05);
    }
  };

  /**
   * Transport: lookahead step scheduler shared by chord progressions and the metronome.
   * start({bpm, sub, onStep(stepIndex, audioTime)}) ; sub = steps per beat.
   */
  const T = { timer: null, playing: false, bpm: 90, sub: 2, step: 0, next: 0, cb: null };
  Audio.transport = {
    get playing() { return T.playing; },
    start(o) {
      const c = ensure();
      if (!c) return;
      Audio.transport.stop();
      T.bpm = o.bpm || 90; T.sub = o.sub || 2; T.cb = o.onStep; T.step = 0;
      T.next = c.currentTime + 0.08; T.playing = true;
      T.timer = setInterval(() => {
        while (T.next < c.currentTime + 0.12) {
          T.cb(T.step, T.next);
          T.next += 60 / T.bpm / T.sub;
          T.step++;
        }
      }, 25);
    },
    setBpm(b) { T.bpm = b; },
    stop() {
      if (T.timer) clearInterval(T.timer);
      T.timer = null; T.playing = false;
    },
    /** milliseconds from now until an audio-clock time, for syncing visuals */
    delayFor(t) { return Math.max(0, (t - ctx.currentTime) * 1000); },
  };

  // Unlock audio on first gesture (browsers require it)
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) =>
    window.addEventListener(ev, () => ensure(), { once: true, passive: true })
  );

  window.Audio2 = Audio; // avoid clobbering the built-in Audio constructor
})();
