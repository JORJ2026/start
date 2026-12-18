/* KEPT — improvement pack: achievements, odd jobs, deals, weather, phone, tutorial, gamepad, photo mode,
   save export/import, alerts, personalities, tricks, dynamic resolution, subtitles. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const X = (K.extras = {});

  /* ---------- personalities & tricks ---------- */
  X.TRAITS = [
    { id: 'shy', name: 'Shy', desc: 'Slow to trust, but loyal.', mod: { bond: 0.6 } },
    { id: 'bold', name: 'Bold', desc: 'Fearless. Barely notices the dark.', mod: { uncanny: 0.6 } },
    { id: 'lazy', name: 'Lazy', desc: 'Sleeps a lot. Gets bored slowly.', mod: { fun: 0.7, energy: 0.7 } },
    { id: 'playful', name: 'Playful', desc: 'Needs constant play.', mod: { fun: 1.4 } },
    { id: 'glutton', name: 'Glutton', desc: 'Always hungry.', mod: { hunger: 1.35 } },
    { id: 'clingy', name: 'Clingy', desc: 'Follows you everywhere.', mod: { follow: 1 } },
    { id: 'tidy', name: 'Fastidious', desc: 'Keeps itself clean.', mod: { hygiene: 0.6 } },
    { id: 'sensitive', name: 'Sensitive', desc: 'Feels the house more than you do.', mod: { uncanny: 1.4 } }
  ];
  X.TRICKS = ['Sit', 'Spin', 'Speak', 'Paw', 'Play dead', 'Roll over', 'Beg', 'Fetch'];
  X.trait = rec => { if (!rec.trait) rec.trait = X.TRAITS[U.hash(rec.uid) % X.TRAITS.length].id; return X.TRAITS.find(t => t.id === rec.trait) || X.TRAITS[0]; };
  X.favFood = rec => { if (rec.fav === undefined) { const all = D().items.filter(i => (i.cat === 'food' || i.cat === 'treat') && D().itemFor(i, D().breedById[rec.breed].species)); rec.fav = all.length ? all[U.hash(rec.uid + 'f') % all.length].id : null; } return rec.fav; };
  X.ageStage = rec => { const d = (rec.ageMin || 0) / 1440; return d < 3 ? 'Baby' : d < 10 ? 'Young' : d < 40 ? 'Adult' : 'Senior'; };
  X.mood = pet => {
    const s = pet.rec.stats;
    if (pet.rec.dead) return 'Gone';
    if (pet.uncanny > 0.55) return 'Wrong';
    if (pet.rec.ailment) return 'Sick';
    if (pet.sleeping) return 'Asleep';
    const low = ['hunger', 'thirst', 'hygiene', 'fun', 'energy'].reduce((a, k) => (s[k] < s[a] ? k : a), 'hunger');
    if (s[low] < 25) return { hunger: 'Hungry', thirst: 'Thirsty', hygiene: 'Filthy', fun: 'Bored', energy: 'Exhausted' }[low];
    if (s.bond > 75 && s.fun > 60) return 'Devoted';
    if (s.fun > 60) return 'Content';
    return 'Restless';
  };

  /* ---------- achievements ---------- */
  X.ACH = [
    ['first_pet', 'First Friend', 'Adopt your first pet.'], ['five_pets', 'Menagerie', 'Own five pets at once.'], ['ten_pets', 'Ark', 'Own ten pets at once.'],
    ['all_species', 'Collector', 'Own one of every animal type (across play).'], ['cook1', 'Home Cook', 'Cook a home-made meal.'], ['cook10', 'Chef', 'Cook ten meals.'],
    ['bond100', 'Inseparable', 'Reach 100 bond with a pet.'], ['cure', 'Nurse', 'Cure an illness at home.'], ['night1', 'First Night', 'Survive until dawn.'],
    ['day7', 'A Week on Hollow Lane', 'Reach day 7.'], ['day30', 'Resident', 'Reach day 30.'], ['figure', 'You Saw It', 'Look directly at the figure.'],
    ['figure10', 'Familiar Face', 'See the figure ten times.'], ['ghost', 'Still Here', 'Lose a pet. It stays.'], ['story1', 'The End?', 'Finish a story.'],
    ['story5', 'Teller of Tales', 'Finish five stories.'], ['vet1', 'Night Vet', 'Treat a patient correctly.'], ['vetperfect', 'Flawless Shift', 'Six correct diagnoses in one shift.'],
    ['hollow', 'Return to Sender', 'Correctly handle the Hollow patient.'], ['rich', 'Trust Fund', 'Hold $2,000 in Story Mode.'], ['trick', 'Good Trick', 'Teach a pet a trick.'],
    ['candle', 'Small Light', 'Light a candle.'], ['phone', 'Wrong Number', 'Answer the phone at night.'], ['photo', 'Say Cheese', 'Take a photo.'],
    ['job', 'Side Hustle', 'Finish an odd job.'], ['expert', 'Expert Keeper', 'Adopt a 5-difficulty animal.'], ['zoo', 'Wild Things', 'Adopt a deer.']
  ].map(a => ({ id: a[0], name: a[1], desc: a[2] }));
  const ACHKEY = 'kept_ach_v1', METAKEY = 'kept_meta_v1';
  X.ach = U.store.get(ACHKEY, {});
  X.meta = U.store.get(METAKEY, { species: {}, stories: {}, figures: 0, photos: 0, playMin: 0 });
  X.unlock = id => {
    if (X.ach[id]) return; X.ach[id] = Date.now(); U.store.set(ACHKEY, X.ach);
    const a = X.ACH.find(x => x.id === id); if (a) { K.ui.toast('Achievement: ' + a.name + ' — ' + a.desc, 'good'); K.audio.coin(); }
  };
  const saveMeta = () => U.store.set(METAKEY, X.meta);
  K.on('adopt', pet => {
    X.unlock('first_pet'); X.meta.species[pet.sp.id] = 1; saveMeta();
    if (K.game.pets.length >= 5) X.unlock('five_pets'); if (K.game.pets.length >= 10) X.unlock('ten_pets');
    if (Object.keys(X.meta.species).length >= D().species.length) X.unlock('all_species');
    if (pet.diff >= 5) X.unlock('expert'); if (pet.sp.id === 'deer') X.unlock('zoo');
    X.trait(pet.rec); X.favFood(pet.rec);
    X.hint('adopt', 'Look at ' + pet.rec.name + ' and press E to care for it. Food, toys and medicine are in the store (B).');
  });
  K.on('cook', () => { X.unlock('cook1'); if (K.game.state.stats.cooked >= 10) X.unlock('cook10'); });
  K.on('cure', () => X.unlock('cure'));
  K.on('pet:died', () => X.unlock('ghost'));

  /* ---------- tutorial hints (once each) ---------- */
  X.hints = U.store.get('kept_hints_v1', {});
  X.hint = (id, text) => { if (X.hints[id] || K.gfx.s.hints === false) return; X.hints[id] = 1; U.store.set('kept_hints_v1', X.hints); setTimeout(() => K.ui.toast('Tip: ' + text), 1200); };
  K.on('game:start', mode => {
    X.hint('start_' + mode, mode === 'vet' ? 'Press V to open the patient chart. Run tests, then choose a diagnosis and treatment.' : 'Click to look around. WASD to move, F for the flashlight, E to use things. The laptop in the bedroom is the store.');
    X.lastHour = null; X.dealDay = null;
  });

  /* ---------- odd jobs (story money) ---------- */
  const JOBS = [['Transcribe old letters', 40, 120], ['Proofread a ghost-written memoir', 55, 150], ['Moderate a late-night forum', 35, 90], ['Catalogue an estate sale online', 70, 200], ['Answer a crisis line for pets', 50, 120]];
  X.jobs = () => JOBS.map((j, i) => ({ i, name: j[0], pay: j[1], mins: j[2] }));
  X.doJob = function (i) {
    const j = JOBS[i]; const G = K.game;
    K.ui.closeModal();
    K.ui.fade(() => { G.simulate(j[2]); G.advance(j[2]); G.earn(j[1]); K.ui.toast('Job done: ' + j[0] + '. +$' + j[1] + '. ' + Math.round(j[2] / 60 * 10) / 10 + ' hours passed.', 'good'); X.unlock('job'); if (Math.random() < 0.3) K.horror.fire('whisper', {}); });
  };

  /* ---------- deal of the day ---------- */
  X.deal = function () {
    const G = K.game; if (!G.state) return null;
    const day = G.state.day;
    const pool = D().items.filter(i => i.price > 8 && ['food', 'toy', 'care', 'med', 'treat'].indexOf(i.cat) >= 0);
    const it = pool[U.hash('deal' + day) % pool.length];
    return { id: it.id, off: 0.4 };
  };

  /* ---------- phone ---------- */
  X.phone = function () {
    const W = K.game.world, G = K.game;
    if (W.phoneRinging) { W.phoneRinging = false; K.audio.whisper(); K.ui.whisper(['"Is it in the room with you?"', '"Don’t feed it after midnight."', '"It remembers the last owner."', '"Count them again."'][Math.floor(Math.random() * 4)]); X.unlock('phone'); K.horror.bump(15); return; }
    const sick = G.pets.filter(p => p.rec.ailment && !p.rec.dead);
    if (!sick.length) { K.ui.toast('Dial tone. Under it, very faintly, someone breathing.'); return; }
    if (!G.spend(20)) { K.ui.toast('The hotline costs $20.'); return; }
    sick.forEach(p => { const a = D().ailmentById[p.rec.ailment]; const med = a.med && D().itemById[a.med]; K.ui.toast('Vet hotline: ' + p.rec.name + ' probably has ' + a.name + '. Treat with: ' + (med ? med.name : a.tx) + '.', 'good'); p.rec.hinted = true; });
  };
  X.ringPhone = function () { const W = K.game.world; if (!W || !W.phone) return; W.phoneRinging = true; let n = 0; const ring = () => { if (!W.phoneRinging || n++ > 6) { W.phoneRinging = false; return; } K.audio.ring(); setTimeout(ring, 2600); }; ring(); X.sub('[telephone ringing]'); };

  /* ---------- weather ---------- */
  X.weather = { rain: 0, nextFlash: 20 };
  X.updateWeather = function (dt) {
    const G = K.game, W = G.world; if (!W || G.mode === 'vet' || !W.hemi) return;
    const st = G.state; st.weather = st.weather || { raining: false, until: 0 };
    if (st.time > st.weather.until) { st.weather.raining = Math.random() < (st.flags.weather === 'clear' ? 0 : st.flags.weather === 'storm' ? 1 : 0.35); st.weather.until = st.time + 120 + Math.random() * 240; }
    const raining = st.flags.weather === 'storm' || (st.flags.weather !== 'clear' && st.weather.raining);
    X.weather.rain = U.damp(X.weather.rain, raining ? 1 : 0, 0.3, dt);
    K.audio.rain(X.weather.rain);
    if (raining && G.nightF() > 0.3) {
      X.weather.nextFlash -= dt;
      if (X.weather.nextFlash < 0) { X.weather.nextFlash = 15 + Math.random() * 40; X.flash = 0.25; setTimeout(() => { K.audio.thunder(); X.sub('[thunder]'); }, 400 + Math.random() * 1500); }
    }
    if (X.flash > 0) { X.flash -= dt; W.hemi.intensity += Math.random() < 0.5 ? 2.5 : 0; }
  };

  /* ---------- subtitles ---------- */
  X.sub = text => { if (K.gfx.s.subtitles) K.ui.toast(text); };

  /* ---------- alerts, milestones, dawn ---------- */
  X.tick = function (dt) {
    const G = K.game; if (!G.running || G.paused || !G.state) return;
    X.updateWeather(dt);
    X.meta.playMin += dt / 60;
    const h = Math.floor(G.hour());
    if (X.lastHour !== null && h !== X.lastHour) {
      if (h === 6) { K.ui.toast('Dawn. Grey light at the windows.'); X.unlock('night1'); }
      if (h === 20) K.ui.toast('The sun goes down. The house settles.');
      if (h === 3 && G.mode !== 'vet') { K.ui.whisper('3:17'); if (K.gfx.s.horror) X.ringPhone(); }
      if (G.state.day >= 7) X.unlock('day7'); if (G.state.day >= 30) X.unlock('day30');
      if (G.mode === 'story' && G.state.money >= 2000) X.unlock('rich');
      saveMeta();
    }
    X.lastHour = h;
    G.pets.forEach(p => {
      if (p.rec.dead) return;
      const s = p.rec.stats; p.rec.alerts = p.rec.alerts || {};
      ['hunger', 'thirst', 'hygiene', 'health'].forEach(k => {
        if (s[k] < 20 && !p.rec.alerts[k]) { p.rec.alerts[k] = 1; K.ui.toast(p.rec.name + ': ' + p.sp.labels[k] + ' critically low.', 'bad'); }
        if (s[k] > 40) p.rec.alerts[k] = 0;
      });
      const b = Math.floor(s.bond / 25) * 25;
      p.rec.bondMs = p.rec.bondMs || 0;
      if (b > p.rec.bondMs) { p.rec.bondMs = b; if (b >= 25) K.ui.toast(p.rec.name + ' ' + ({ 25: 'is getting used to you.', 50: 'trusts you.', 75: 'adores you.', 100: 'would die for you. It may have to.' }[b]), 'good'); if (b >= 100) X.unlock('bond100'); }
    });
    // dynamic resolution
    if (K.gfx.s.dynRes) X.dynRes(dt);
  };
  X.fpsAcc = 0; X.fpsN = 0;
  X.dynRes = function (dt) {
    X.fpsAcc += dt; X.fpsN++;
    if (X.fpsAcc > 2) {
      const fps = X.fpsN / X.fpsAcc; X.fpsAcc = 0; X.fpsN = 0;
      const target = K.gfx.s.fpsCap || 60;
      const s = K.gfx.s;
      s.dynScale = U.clamp((s.dynScale || 1) * (fps < target * 0.85 ? 0.9 : fps > target * 0.98 ? 1.05 : 1), 0.5, 1);
      K.gfx.resize();
    }
  };

  /* ---------- photo mode & screenshots ---------- */
  X.photo = false;
  X.togglePhoto = function () { X.photo = !X.photo; document.body.classList.toggle('photo', X.photo); K.ui.toast(X.photo ? 'Photo mode: HUD hidden. Press O again to return, C to capture.' : 'Photo mode off.'); };
  X.captureNext = false;
  X.capture = function () {
    const c = K.gfx.renderer.domElement;
    try {
      const url = c.toDataURL('image/png');
      const a = document.createElement('a'); a.href = url; a.download = 'KEPT-' + Date.now() + '.png'; document.body.appendChild(a); a.click(); a.remove();
      X.meta.photos++; saveMeta(); X.unlock('photo'); K.audio.shutter(); K.ui.toast('Photo saved to your downloads.');
    } catch (e) { K.ui.toast('Could not capture the screen in this browser.'); }
  };

  /* ---------- save export / import ---------- */
  X.exportSave = function () {
    const data = {}; ['story', 'sandbox', 'vet'].forEach(m => { const s = U.store.get('kept_save_' + m + '_v1', null); if (s) data[m] = s; });
    data.ach = X.ach; data.meta = X.meta;
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'KEPT-save.json'; document.body.appendChild(a); a.click(); a.remove();
  };
  X.importSave = function () {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); ['story', 'sandbox', 'vet'].forEach(m => { if (d[m]) U.store.set('kept_save_' + m + '_v1', d[m]); }); if (d.ach) { X.ach = d.ach; U.store.set(ACHKEY, d.ach); } if (d.meta) { X.meta = d.meta; saveMeta(); } K.ui.toast('Save imported.'); K.ui.showMenu(); } catch (e) { K.ui.toast('That file is not a KEPT save.'); } }); };
    inp.click();
  };

  /* ---------- gamepad ---------- */
  X.pad = { prev: {} };
  X.pollPad = function (dt) {
    if (X.noPad) return;
    let pads = []; try { pads = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { X.noPad = true; return; }
    const gp = pads && Array.prototype.find.call(pads, p => p && p.connected);
    const P = K.player;
    if (!gp) { if (X.pad.active) { P.move.x = P.move.y = 0; P.look.x = P.look.y = 0; X.pad.active = false; } return; }
    X.pad.active = true;
    const dz = v => (Math.abs(v) < 0.15 ? 0 : v);
    P.move.x = dz(gp.axes[0] || 0); P.move.y = dz(gp.axes[1] || 0);
    P.look.x = dz(gp.axes[2] || 0) * 0.8; P.look.y = dz(gp.axes[3] || 0) * 0.6;
    const btn = i => gp.buttons[i] && gp.buttons[i].pressed;
    const edge = i => { const b = btn(i), was = X.pad.prev[i]; X.pad.prev[i] = b; return b && !was; };
    P.touchRun = btn(10) || btn(4);
    if (edge(0)) { if (K.ui.isOpen()) K.ui.closeModal(); else P.interact(); }
    if (edge(1) || edge(2)) P.toggleFlash();
    if (edge(9)) { if (K.ui.isOpen()) K.ui.closeModal(); else if (K.game.running) K.ui.pause(); }
    if (edge(3) && K.game.running && !K.ui.isOpen()) K.ui.openPetList();
  };

  /* ---------- lifecycle hooks ---------- */
  document.addEventListener('visibilitychange', () => { if (document.hidden && K.game.running && !K.ui.isOpen()) K.ui.pause(); });
  window.addEventListener('beforeunload', () => { try { if (K.game.running) K.game.save(true); saveMeta(); } catch (e) { /* ignore */ } });
})(window.K);
