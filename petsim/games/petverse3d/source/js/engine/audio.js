/* PetVerse 3D v2 — synthesized audio (no sound files): animal voices, ambience, UI clicks */
PS.Audio = (function () {
  const A = {}; let ctx = null, master, sfx, amb, noiseBuf, ambT = 0, rainNode = null;
  const set = () => (PS.Game && PS.Game.settings) || {};
  A.init = function () {
    if (ctx) return;
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.connect(master); amb = ctx.createGain(); amb.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    A.applyVolume();
  };
  A.applyVolume = function () { if (!ctx) return; const s = set(); master.gain.value = s.mute ? 0 : (s.vol != null ? s.vol : .7); sfx.gain.value = s.sfx != null ? s.sfx : .8; amb.gain.value = s.amb != null ? s.amb : .35; };
  function env(g, t, a, d, peak) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function tone(type, f0, f1, dur, peak, dest, opts) {
    if (!ctx) return; const t = ctx.currentTime + (opts && opts.delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); if (opts && opts.mid) o.frequency.linearRampToValueAtTime(opts.mid, t + dur * .4); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    if (opts && opts.vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = opts.vib; lg.gain.value = f0 * .04; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + .05); }
    let node = o; if (opts && opts.bp) { const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = opts.bp; f.Q.value = 3; o.connect(f); node = f; }
    node.connect(g); g.connect(dest || sfx); env(g, t, Math.min(.04, dur * .2), dur, peak || .2); o.start(t); o.stop(t + dur + .1);
  }
  function noise(dur, fc, peak, dest, type, delay) {
    if (!ctx) return; const t = ctx.currentTime + (delay || 0);
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; const f = ctx.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = fc; f.Q.value = 1.2;
    const g = ctx.createGain(); s.connect(f); f.connect(g); g.connect(dest || sfx); env(g, t, .01, dur, peak || .2); s.start(t); s.stop(t + dur + .1);
  }
  const VOICES = {
    meow: p => tone('sawtooth', 520 * p, 420 * p, .55, .12, null, { mid: 850 * p, bp: 1400 * p, vib: 6 }),
    woof: p => { noise(.12, 500 * p, .35); tone('square', 180 * p, 110 * p, .16, .15, null, { bp: 600 * p }); },
    chirp: p => { for (let i = 0; i < 3; i++) tone('sine', 2600 * p, 3600 * p, .07, .08, null, { delay: i * .09 }); },
    squeak: p => tone('sine', 2200 * p, 2800 * p, .12, .08), wheek: p => { tone('sine', 1500 * p, 2600 * p, .35, .1); tone('sine', 1500 * p, 2600 * p, .35, .1, null, { delay: .4 }); },
    hiss: () => noise(.6, 4500, .12, null, 'highpass'), chitter: p => { for (let i = 0; i < 6; i++) tone('square', 1800 * p, 1400 * p, .04, .05, null, { delay: i * .05 }); },
    chatter: p => { for (let i = 0; i < 5; i++) tone('triangle', 1600 * p, 1200 * p, .05, .06, null, { delay: i * .06 }); }, dook: p => { for (let i = 0; i < 4; i++) tone('triangle', 700 * p, 500 * p, .05, .08, null, { delay: i * .07 }); },
    bleat: p => tone('sawtooth', 380 * p, 330 * p, .6, .12, null, { bp: 1100, vib: 9 }), blub: p => tone('sine', 300 * p, 900 * p, .1, .1),
    neigh: p => tone('sawtooth', 900 * p, 300 * p, .9, .12, null, { mid: 1200 * p, bp: 1500, vib: 14 }), oink: p => { tone('sawtooth', 160 * p, 120 * p, .14, .18, null, { bp: 450 }); tone('sawtooth', 170 * p, 120 * p, .14, .16, null, { bp: 450, delay: .18 }); },
    cluck: p => { for (let i = 0; i < 3; i++) tone('square', 500 * p, 380 * p, .06, .09, null, { bp: 900, delay: i * .12 }); }, quack: p => tone('sawtooth', 420 * p, 300 * p, .22, .14, null, { bp: 900 }),
    hum: p => tone('sine', 260 * p, 240 * p, .7, .1, null, { vib: 5 }), fox: p => tone('sawtooth', 1100 * p, 600 * p, .3, .1, null, { bp: 1500 }),
    monkey: p => { tone('sine', 500 * p, 900 * p, .2, .14); tone('sine', 600 * p, 1100 * p, .2, .14, null, { delay: .22 }); tone('sawtooth', 900 * p, 1300 * p, .35, .1, null, { delay: .45, bp: 1500 }); },
    ape: p => { for (let i = 0; i < 4; i++) tone('sawtooth', 180 * p + i * 40, 260 * p + i * 60, .18, .12, null, { bp: 700, delay: i * .18 }); }, bleatDeer: p => tone('sine', 700 * p, 500 * p, .3, .1)
  };
  const SP_VOICE = { cat: 'meow', dog: 'woof', bird: 'chirp', fish: 'blub', snake: 'hiss', hamster: 'squeak', mouse: 'squeak', rat: 'squeak', chinchilla: 'squeak', squirrel: 'chatter', weasel: 'dook', possum: 'hiss', raccoon: 'chitter', deer: 'bleatDeer',
    ape: 'ape', monkey: 'monkey', rabbit: 'squeak', guineapig: 'wheek', hedgehog: 'hiss', tortoise: 'hiss', lizard: 'hiss', fox: 'fox', horse: 'neigh', goat: 'bleat', sheep: 'bleat', pig: 'oink', camelid: 'hum', poultry: 'cluck' };
  let lastVoice = 0;
  A.voice = function (pet, mood) {
    if (!ctx || !pet || !pet.model) return; const now = ctx.currentTime; if (now - lastVoice < .25) return;
    const cam = PS.World.camera; const d = cam.position.distanceTo(pet.pos); if (d > 18) return;
    if (mood === 'idle' && Math.random() < .5) return;
    lastVoice = now;
    let v = SP_VOICE[pet.species] || 'squeak'; if (pet.breed.duck) v = 'quack';
    const pitch = Math.max(.5, Math.min(2.2, 1 / Math.sqrt(Math.max(.15, pet.scale * (pet.model.size.height || .3) * 3)))) * (mood === 'excited' ? 1.15 : 1);
    const vol = Math.max(.15, 1 - d / 18);
    const g0 = sfx.gain.value; sfx.gain.value = g0 * vol; VOICES[v](pitch); setTimeout(() => A.applyVolume(), 50);
  };
  A.click = function () { if (ctx) tone('sine', 900, 1300, .05, .04); };
  A.chime = function () { if (!ctx) return; [660, 880, 1320].forEach((f, i) => tone('sine', f, f, .25, .08, null, { delay: i * .1 })); };
  A.ambience = function (dt) {
    if (!ctx || !PS.Game.s || PS.Game.s.mode === 'vet') return;
    const W = PS.World, wx = W.x && W.x.weather, day = W.dayFactor || 0;
    ambT -= dt;
    if (ambT <= 0) {
      ambT = 1.2 + Math.random() * 3;
      if (wx !== 'rain' && wx !== 'snow') {
        if (day > .5 && (W.x.season < 3)) { const f = 2000 + Math.random() * 2000; for (let i = 0; i < 2 + Math.random() * 4; i++) tone('sine', f, f * (1.1 + Math.random() * .3), .08, .025, amb, { delay: i * .11 }); }
        else if (day < .3 && W.x.season < 3) { for (let i = 0; i < 6; i++) tone('sine', 4200, 4300, .03, .015, amb, { delay: i * .06 }); }
      }
    }
    if (wx === 'rain' && !rainNode) { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; const g = ctx.createGain(); g.gain.value = .12; s.connect(f); f.connect(g); g.connect(amb); s.start(); rainNode = { s, g }; }
    if (wx !== 'rain' && rainNode) { rainNode.s.stop(); rainNode = null; }
  };
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { A.init(); if (ctx && ctx.state === 'suspended') ctx.resume(); }, { once: false, passive: true }));
  return A;
})();
