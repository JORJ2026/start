// Tiny synthesized audio: UI blips, pet voices and a gentle procedural music box. No audio files needed.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const A = PS.audio = { vol: U.store.get('pocketpaws_vol', 0.6), music: U.store.get('pocketpaws_music', false), sfxOn: U.store.get('pocketpaws_sfx', true) };
  let ctx = null, master = null, musicGain = null, musicTimer = null;

  function ensure() {
    if (ctx) return ctx;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    master = ctx.createGain(); master.gain.value = A.vol; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.18; musicGain.connect(master);
    return ctx;
  }
  // browsers only allow audio after a user gesture
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { if (ensure() && ctx.state === 'suspended') ctx.resume(); if (A.music && !musicTimer) A.startMusic(); }, { passive: true }));

  function tone(freq, dur, type = 'sine', vol = 0.3, slide = 0, when = 0, dest) {
    if (!ensure()) return;
    const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.02);
  }

  A.sfx = function (name) {
    if (!A.sfxOn || !ensure() || ctx.state !== 'running') return;
    switch (name) {
      case 'click': tone(880, 0.06, 'triangle', 0.15); break;
      case 'coin': tone(988, 0.08, 'square', 0.08); tone(1319, 0.18, 'square', 0.08, 0, 0.07); break;
      case 'eat': [0, 0.12, 0.24].forEach(w => tone(300 + Math.random() * 80, 0.07, 'triangle', 0.15, 0.6, w)); break;
      case 'level': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.2, 0, i * 0.09)); break;
      case 'alert': tone(660, 0.15, 'sine', 0.2, 0.7); tone(440, 0.2, 'sine', 0.2, 0.7, 0.16); break;
      case 'open': tone(520, 0.1, 'sine', 0.15, 1.5); break;
      case 'close': tone(700, 0.1, 'sine', 0.12, 0.6); break;
      case 'splash': tone(200, 0.3, 'sawtooth', 0.05, 0.3); break;
    }
  };
  // species voices: little synthesized chirps with a characteristic pitch & contour
  const VOICES = {
    cat: [620, 1.4, 'triangle', 0.35], dog: [260, 0.6, 'square', 0.18], raccoon: [900, 0.8, 'sawtooth', 0.15], weasel: [700, 1.2, 'square', 0.12],
    possum: [180, 0.9, 'sawtooth', 0.12], deer: [480, 0.7, 'triangle', 0.3], bird: [2200, 1.5, 'sine', 0.3], squirrel: [1500, 0.8, 'square', 0.1],
    mouse: [2600, 1.2, 'sine', 0.2], rat: [1800, 0.9, 'sine', 0.2], fish: [200, 1.8, 'sine', 0.25], hamster: [2000, 1.1, 'sine', 0.2],
    snake: [3000, 0.98, 'sawtooth', 0.04], chinchilla: [1700, 1.3, 'triangle', 0.22],
    chimp: [420, 2.2, 'triangle', 0.3], monkey: [1400, 1.6, 'square', 0.12], ape: [140, 1.2, 'triangle', 0.4], lemur: [700, 0.7, 'sine', 0.3],
    rabbit: [900, 0.9, 'sine', 0.08], guineapig: [1800, 1.8, 'sine', 0.3], hedgehog: [300, 0.8, 'sawtooth', 0.08], fox: [800, 1.5, 'sawtooth', 0.15],
    turtle: [120, 0.9, 'sine', 0.2], lizard: [2400, 0.95, 'sine', 0.05], frog: [180, 1.1, 'square', 0.25], axolotl: [500, 1.2, 'sine', 0.15],
    pony: [600, 0.6, 'sawtooth', 0.45], pig: [160, 0.8, 'square', 0.15], otter: [1600, 1.4, 'sine', 0.15]
  };
  A.voice = function (sp) {
    if (!A.sfxOn || !ensure() || ctx.state !== 'running') return;
    const v = VOICES[sp] || VOICES.cat, f = v[0] * (0.9 + Math.random() * 0.2);
    const n = ['dog', 'squirrel', 'bird', 'chimp', 'monkey', 'pig', 'otter', 'guineapig'].includes(sp) ? (sp === 'chimp' ? 4 : 2) : 1;
    for (let i = 0; i < n; i++) tone(f, sp === 'cat' ? 0.4 : 0.14, v[2], v[3], v[1], i * 0.16);
  };

  // gentle pentatonic music box
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  A.startMusic = function () {
    if (!ensure() || musicTimer) return;
    let step = 0;
    musicTimer = setInterval(() => {
      if (!A.music || ctx.state !== 'running') return;
      const night = PS.world && PS.world.isNight && PS.world.isNight();
      if (step % 2 === 0 || Math.random() < 0.4) tone(SCALE[Math.floor(Math.random() * SCALE.length)] * (night ? 0.5 : 1), 0.9, 'sine', 0.25, 0, 0, musicGain);
      if (step % 8 === 0) tone([131, 147, 165, 196][(step / 8) % 4] * (night ? 0.75 : 1), 2.2, 'triangle', 0.2, 0, 0, musicGain);
      step++;
    }, 380);
  };
  A.stopMusic = function () { clearInterval(musicTimer); musicTimer = null; };
  A.setVol = function (v) { A.vol = v; U.store.set('pocketpaws_vol', v); if (master) master.gain.value = v; };
  A.setMusic = function (on) { A.music = on; U.store.set('pocketpaws_music', on); if (on) A.startMusic(); else A.stopMusic(); };
  A.setSfx = function (on) { A.sfxOn = on; U.store.set('pocketpaws_sfx', on); };
})();
