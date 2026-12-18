/* Hollow Paws — synthesized audio (no files): ambience, creatures, UI */
(function (HP) {
  const A = HP.audio = {
    ctx: null, master: null, amb: null, sfx: null, vol: { master: 0.7, amb: 0.6, sfx: 0.8, music: 0.35, muted: false }, started: false,
    unlock() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      try {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        this.ctx = new C();
        this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
        this.amb = this.ctx.createGain(); this.amb.connect(this.master);
        this.sfx = this.ctx.createGain(); this.sfx.connect(this.master);
        const s = HP.store.get('hp_audio', null); if (s) this.vol = Object.assign(this.vol, s);
        this.apply();
        this.startAmbience();
        if (this._rainWanted) this.rain(true);
        if (this.vol.music == null) this.vol.music = 0.35;
        if (this.vol.music > 0) this.music(true);
      } catch (e) { console.warn('audio off', e); }
    },
    apply() { if (!this.ctx) return; this.master.gain.value = this.vol.muted ? 0 : this.vol.master; if (this.mus) this.mus.gain.value = this.vol.music; this.amb.gain.value = this.vol.amb; this.sfx.gain.value = this.vol.sfx; HP.store.set('hp_audio', this.vol); },
    noiseBuf() {
      if (this._nb) return this._nb;
      const b = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return (this._nb = b);
    },
    startAmbience() {
      const c = this.ctx;
      // wind
      const n = c.createBufferSource(); n.buffer = this.noiseBuf(); n.loop = true;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.6;
      const g = c.createGain(); g.gain.value = 0.12;
      const lfo = c.createOscillator(); lfo.frequency.value = 0.07; const lg = c.createGain(); lg.gain.value = 250; lfo.connect(lg); lg.connect(f.frequency);
      n.connect(f); f.connect(g); g.connect(this.amb); n.start(); lfo.start();
      // drone
      [55, 82.4, 110.7].forEach((fr, i) => {
        const o = c.createOscillator(); o.type = i === 1 ? 'triangle' : 'sine'; o.frequency.value = fr;
        const og = c.createGain(); og.gain.value = 0.035;
        const l2 = c.createOscillator(); l2.frequency.value = 0.05 + i * 0.03; const l2g = c.createGain(); l2g.gain.value = 0.025; l2.connect(l2g); l2g.connect(og.gain);
        o.connect(og); og.connect(this.amb); o.start(); l2.start();
      });
      this.started = true;
      const tick = () => { if (!this.ctx) return; const r = Math.random(); if (r < 0.35) this.owl(); else if (r < 0.7) this.creak(); else this.chime(); setTimeout(tick, 9000 + Math.random() * 16000); };
      setTimeout(tick, 5000);
    },
    env(g, t, a, d, peak) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); },
    tone(type, f0, f1, dur, vol, dest) {
      if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
      const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      const g = c.createGain(); this.env(g, t, 0.02, dur, vol || 0.2); o.connect(g); g.connect(dest || this.sfx); o.start(t); o.stop(t + dur + 0.05);
      return o;
    },
    noise(dur, freq, q, vol, type, dest) {
      if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
      const n = c.createBufferSource(); n.buffer = this.noiseBuf();
      const f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q || 1;
      const g = c.createGain(); this.env(g, t, 0.01, dur, vol || 0.2);
      n.connect(f); f.connect(g); g.connect(dest || this.sfx); n.start(t); n.stop(t + dur + 0.1);
    },
    owl() { this.tone('sine', 420, 380, 0.35, 0.05, this.amb); setTimeout(() => this.tone('sine', 400, 330, 0.6, 0.05, this.amb), 450); },
    creak() { if (!this.ctx) return; const o = this.tone('sawtooth', 90 + Math.random() * 60, 140, 0.9, 0.025, this.amb); },
    chime() { [660, 990, 830].forEach((f, i) => setTimeout(() => this.tone('sine', f, f * 0.98, 1.6, 0.025, this.amb), i * 300)); },
    thunder() { this.noise(2.8, 90, 0.4, 0.5, 'lowpass'); setTimeout(() => this.noise(1.6, 60, 0.4, 0.35, 'lowpass'), 300); },
    ui() { this.tone('triangle', 520, 380, 0.08, 0.06); },
    coin() { this.tone('square', 880, 1320, 0.08, 0.05); setTimeout(() => this.tone('square', 1320, 1760, 0.1, 0.05), 70); },
    bad() { this.tone('sawtooth', 200, 80, 0.4, 0.12); },
    scare() { this.noise(0.9, 2400, 0.8, 0.5); this.tone('sawtooth', 120, 40, 1.0, 0.3); this.tone('square', 1500, 3000, 0.4, 0.08); },
    heartbeat() { this.tone('sine', 60, 40, 0.15, 0.4); setTimeout(() => this.tone('sine', 55, 38, 0.18, 0.35), 220); },
    chew() { this.noise(0.08, 1800, 2, 0.08); },
    levelUp() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone('triangle', f, f, 0.18, 0.06), i * 90)); },
    alert() { this.tone('square', 880, 660, 0.12, 0.05); setTimeout(() => this.tone('square', 880, 660, 0.12, 0.05), 160); },
    whistle() { this.tone('sine', 1400, 2200, 0.15, 0.06); setTimeout(() => this.tone('sine', 1500, 1100, 0.2, 0.06), 170); },
    rain(on) {
      if (!this.ctx) { this._rainWanted = on; return; }
      if (on && !this._rain) { const c = this.ctx, n = c.createBufferSource(); n.buffer = this.noiseBuf(); n.loop = true; const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 900; const g = c.createGain(); g.gain.value = 0.08; n.connect(f); f.connect(g); g.connect(this.amb); n.start(); this._rain = { n, g }; }
      if (!on && this._rain) { try { this._rain.n.stop(); } catch (e) { /* */ } this._rain = null; }
    },
    /* procedural music box: a slow minor waltz with random variation */
    music(on) {
      if (!this.ctx) return;
      if (!this.mus) { this.mus = this.ctx.createGain(); this.mus.connect(this.master); }
      this.mus.gain.value = this.vol.music != null ? this.vol.music : 0.35;
      if (on === false) { clearTimeout(this._musT); this._musOn = false; return; }
      if (this._musOn) return; this._musOn = true;
      const scale = [220, 246.9, 261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3];
      const prog = [[0, 2, 4], [5, 7, 9], [3, 5, 7], [4, 6, 8]];
      let bar = 0;
      const playBar = () => {
        if (!this._musOn || !this.ctx) return;
        const ch = prog[bar % prog.length]; const t0 = this.ctx.currentTime;
        [0, 1, 2].forEach((beat) => {
          const note = scale[ch[beat === 0 ? 0 : Math.floor(Math.random() * 3)]] * (beat === 0 ? 0.5 : 1) * (Math.random() < 0.2 ? 2 : 1);
          const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.value = note;
          const o2 = this.ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = note * 2.01;
          const g = this.ctx.createGain(); const st = t0 + beat * 0.62;
          g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.08, st + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, st + 1.4);
          const g2 = this.ctx.createGain(); g2.gain.value = 0.25; o2.connect(g2); g2.connect(g);
          o.connect(g); g.connect(this.mus); o.start(st); o2.start(st); o.stop(st + 1.5); o2.stop(st + 1.5);
        });
        bar++;
        this._musT = setTimeout(playBar, 1860 + (bar % 8 === 0 ? 1800 : 0));
      };
      playBar();
    },
    voice(kind, pitch) {
      pitch = pitch || 1;
      switch (kind) {
        case 'meow': this.tone('sawtooth', 500 * pitch, 900 * pitch, 0.18, 0.06); setTimeout(() => this.tone('sawtooth', 900 * pitch, 420 * pitch, 0.35, 0.06), 160); break;
        case 'bark': this.noise(0.12, 700 / pitch, 2, 0.25); this.tone('square', 260 / pitch, 160 / pitch, 0.15, 0.1); break;
        case 'howl': this.tone('sawtooth', 300 * pitch, 520 * pitch, 1.6, 0.07); break;
        case 'laugh': for (let i = 0; i < 5; i++) setTimeout(() => this.tone('sawtooth', 600 + Math.random() * 150, 400, 0.11, 0.07), i * 120); break;
        case 'hiss': this.noise(0.7, 5000, 0.6, 0.18, 'highpass'); break;
        case 'growl': { const o = this.tone('sawtooth', 75, 60, 1.0, 0.16); break; }
        case 'squeak': this.tone('sine', 2600 * pitch, 3400 * pitch, 0.09, 0.07); break;
        case 'chitter': for (let i = 0; i < 6; i++) setTimeout(() => this.tone('square', 1800 + Math.random() * 600, 1400, 0.04, 0.04), i * 55); break;
        case 'caw': this.tone('sawtooth', 700 * pitch, 450 * pitch, 0.28, 0.1); this.noise(0.25, 1400, 1.5, 0.08); break;
        case 'hoot': for (let i = 0; i < 3; i++) setTimeout(() => this.tone('sine', (i === 2 ? 330 : 420) * pitch, 300 * pitch, 0.32, 0.09), i * 260); break;
        case 'bleat': this.tone('sawtooth', 420, 380, 0.5, 0.07); break;
        case 'screech': this.tone('square', 3200, 4200, 0.15, 0.05); setTimeout(() => this.tone('square', 3600, 3000, 0.12, 0.05), 140); break;
        case 'click': for (let i = 0; i < 3; i++) setTimeout(() => this.noise(0.03, 3000, 4, 0.12), i * 70); break;
        case 'bubble': for (let i = 0; i < 4; i++) setTimeout(() => this.tone('sine', 300 + Math.random() * 400, 900, 0.06, 0.05), i * 90); break;
        case 'purr': { if (!this.ctx) return; const c = this.ctx, t = c.currentTime; const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 26; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; const g = c.createGain(); this.env(g, t, 0.2, 1.6, 0.12); o.connect(f); f.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 2); break; }
        default: this.tone('sine', 600, 500, 0.2, 0.05);
      }
    }
  };
})(window.HP);
