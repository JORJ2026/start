/* KEPT — Expansion 2 improvement pack: 100 numbered improvements (#151-#250).
   The ordered list below is the source of truth for CHANGELOG2.md; each entry has code in this file
   (or in species2.js / params.js for the animal-related ones). */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const X = K.extras;
  const Z = (K.extras2 = {});

  Z.LIST = [
    // animals & behaviour (151-170)
    'Boredom mischief: bored primates open cabinets and knock things over',
    'Social grooming: bonded primates groom you and each other for bond',
    'Loneliness: social species (rabbits, guinea pigs, lemurs, meerkats, monkeys) fret when kept alone',
    'Sloth descent: sloths make their rare, slow trip to the bathroom',
    'Otter water: otters get dirty much faster without a paddling pool',
    'Goat climbing: goats climb the furniture and are delighted',
    'Pig fridge raid: bored mini pigs steal food from the pantry',
    'Fox scream: foxes scream at night and spike the dread',
    'Skunk warning: skunks stamp twice, and spray if the house gets too frightening',
    'Hedgehog anointing: hedgehogs foam up and spread it on their spines',
    'Hedgehog cold stress: hedgehogs without a heat lamp lose health on cold nights',
    'Rabbit binky: happy rabbits leap and twist',
    'Lemur sunbathing: lemurs sit up and sunbathe by day',
    'Meerkat sentry: a meerkat standing guard lowers the dread',
    'Tool use: clever animals with a puzzle box solve it and earn enrichment',
    'Grief: primates notice when a housemate has died',
    'Capybara bathing: capybaras use a paddling pool to get clean',
    'Species name pools: the name suggestion fits the species',
    '8 new tricks: high five, wave, hug, sign "more", open jar, balance, use tool, groom you',
    'Rarity labels: every breed is Common, Uncommon, Rare or Legendary',
    // systems (171-190)
    'Birthdays: pets celebrate adoption anniversaries with a bond bonus',
    'Care streak: a daily bonus when every pet is looked after',
    'Care Report (Y): every pet scored and ranked',
    'Zoo Registry (U): track every breed you have kept',
    'Notification log (N): scroll back through the last 60 messages',
    'Stats screen (K): play time, pets, money and events',
    'Quick-care hotkeys: Alt+1 feed, Alt+2 water, Alt+3 play, Alt+4 pet the nearest animal',
    'Auto-feeder: feeds hungry pets from your pantry',
    'Auto-waterer: tops up thirsty pets',
    'Smart litter box: keeps pets clean',
    'Pet monitor: early warnings at 35 instead of 20',
    'Heated pet bed: sleeping pets recover rest faster',
    'Pet insurance: one-time rescue from the brink',
    'Winter sale: December discounts on the daily deal',
    'Halloween: October brings more events and a pumpkin on the porch',
    'Thunder fear: storms scare pets that are not yet bonded',
    'Rainy-day naps: pets sleep more while it rains',
    'Full moon: every 14th night is stranger',
    'Weekly checkup: a reminder listing pets that need the vet',
    'Pet limit bonus: the Pen Extension adds room for two more pets',
    // options (191-210)
    'Colour filter: protanopia',
    'Colour filter: deuteranopia',
    'Colour filter: tritanopia',
    'Colour filter: greyscale',
    'High-contrast UI',
    'Dyslexia-friendly font',
    'Larger text',
    'Crosshair colour',
    'Crosshair size',
    '24-hour clock',
    'Fahrenheit temperatures in vet exams',
    'Difficulty: Gentle / Normal / Brutal need decay',
    'Hide HUD (F9)',
    'Reduced-motion UI',
    'Brightness slider',
    'Contrast slider',
    'Saturation slider',
    'Mute when the tab is hidden',
    'Autosave interval: Off / 1 / 3 / 5 / 10 minutes',
    'Critical-alert toasts can be turned off',
    // store (211-221)
    'Gourmet Wet Food Bundle',
    'Orthopedic Memory-foam Bed',
    'Tower & Jungle Gym',
    'Hay Feeder Rack',
    'Vitamin Boost Chews',
    'Enrichment Bundle',
    'Calming Diffuser',
    'Night Light',
    'Pen Extension',
    'Emergency Vet Voucher',
    'Sunbathing Lamp',
    // horror (222-229)
    'Event: the bathroom mirror',
    'Event: the radio',
    'Event: the doorbell',
    'Event: laughter in the walls',
    'Event: the fridge door',
    'Event: scratching inside the walls',
    'Event: every pet looks at the ceiling',
    'Event: the cold spot',
    // achievements (230-249)
    'Achievement: Opposable Thumbs (adopt a monkey)',
    'Achievement: Great Ape (adopt an ape)',
    'Achievement: Tiny (adopt a pygmy marmoset)',
    'Achievement: Moonlight Eyes (adopt a lemur)',
    'Achievement: Hours (adopt a sloth)',
    'Achievement: Hay Fever (own two rabbits)',
    'Achievement: Fox in the House (adopt a fox)',
    'Achievement: Wet Footprints (adopt an otter)',
    'Achievement: Full House (own six pets at once)',
    'Achievement: Savings (hold $5,000)',
    'Achievement: Streak (7-day care streak)',
    'Achievement: Fifty Breeds (register 50 breeds)',
    'Achievement: Hundred Breeds (register 100 breeds)',
    'Achievement: Primatologist (own all three primate types)',
    'Achievement: Gourmet (cook 25 meals)',
    'Achievement: Tinkerer (change 5 extra options)',
    'Achievement: Big Spender (spend $3,000)',
    'Achievement: Night Owl (survive 10 nights)',
    'Achievement: Moon Watcher (live through a full moon)',
    'Achievement: Birthday Party (celebrate a birthday)',
    // meta (250)
    'In-game expansion changelog (Options+ > What\'s new)'
  ];

  /* ---------- helpers ---------- */
  const O_KEY = 'kept_opts2_v1';
  Z.opts = Object.assign({ cb: 'off', hc: false, dys: false, big: false, xcol: 'white', xsize: 1, clock24: false, fahr: false, diff: 1, reduce: false, bright: 1, contrast: 1, sat: 1, muteBlur: true, autosave: 0, critical: true, hud: true }, U.store.get(O_KEY, {}));
  const saveOpts = () => U.store.set(O_KEY, Z.opts);
  const G = () => K.game;
  const live = () => { const g = K.game; return g && g.running && !g.paused && g.state; };
  const pets = () => (G().pets || []).filter(p => !p.rec.dead);
  const has = id => G().state && G().state.inv && (G().state.inv[id] || 0) > 0;
  const use = id => { const inv = G().state.inv; inv[id] = Math.max(0, (inv[id] || 0) - 1); };
  const st = () => { const s = G().state; s.x2 = s.x2 || { streak: 0, lastStreakDay: -1, best: 0, spent: 0, nights: 0, bday: {}, moons: 0, checkup: 0, opts: 0, insured: 0 }; return s.x2; };
  const chance = (dt, perMin) => Math.random() < dt * perMin / 60;
  const PRIM = ['monkey', 'ape', 'lemur'];
  const SOCIAL = ['rabbit', 'guineapig', 'lemur', 'monkey'];
  Z.log = [];

  /* ---------- #151-#169 animal behaviours (run once a second per pet) ---------- */
  let acc = 0;
  Z.petTick = function (dt) {
    const s = st(), hour = G().hour(), night = hour >= 21 || hour < 6;
    const all = pets();
    all.forEach(p => {
      const sp = p.sp.id, stats = p.rec.stats, name = p.rec.name, bn = p.breed.name;
      // 151 boredom mischief
      if (PRIM.indexOf(sp) >= 0 && stats.fun < 20 && chance(1, 1.2)) { stats.hygiene = Math.max(0, stats.hygiene - 4); K.ui.toast(name + ' is bored. A cabinet door bangs open.', 'warn'); K.audio.slam && K.audio.slam(); }
      // 152 grooming
      if (PRIM.indexOf(sp) >= 0 && stats.bond > 60 && stats.fun > 40 && chance(1, 0.5)) { stats.bond = Math.min(100, stats.bond + 2); stats.hygiene = Math.min(100, stats.hygiene + 3); K.ui.toast(name + ' picks through your sleeve, grooming you carefully.', 'good'); }
      // 153 loneliness
      if (SOCIAL.indexOf(sp) >= 0 || /Meerkat/.test(bn)) {
        const same = all.filter(o => o.sp.id === sp).length;
        if (same < 2) { stats.fun = Math.max(0, stats.fun - 0.12); if (!p.rec.lonely && stats.fun < 40) { p.rec.lonely = 1; K.ui.toast(name + ' is lonely. ' + p.sp.plural + ' do better in pairs.', 'warn'); } }
      }
      // 154 sloth descent
      if (sp === 'sloth' && chance(1, 0.05)) { K.ui.toast(name + ' begins the long climb down to the floor. It will take hours.'); stats.hygiene = Math.max(0, stats.hygiene - 8); }
      // 155 otter water
      if (sp === 'otter' && !has('toy_wading') && !has('pool_filter')) stats.hygiene = Math.max(0, stats.hygiene - 0.1);
      // 156 goat climbing
      if (sp === 'goat' && chance(1, 0.5)) { stats.fun = Math.min(100, stats.fun + 6); K.ui.toast(name + ' is standing on the dining table. Pleased with itself.'); }
      // 157 pig fridge raid
      if (sp === 'pig' && stats.fun < 40 && chance(1, 0.4)) {
        const inv = G().state.inv, foods = Object.keys(inv).filter(k => inv[k] > 0 && D().itemById[k] && (D().itemById[k].cat === 'food' || D().itemById[k].cat === 'meal'));
        if (foods.length) { const k = foods[Math.floor(Math.random() * foods.length)]; use(k); stats.hunger = Math.min(100, stats.hunger + 10); K.ui.toast(name + ' opened the pantry and ate some ' + D().itemById[k].name + '.', 'warn'); }
      }
      // 158 fox scream
      if (sp === 'fox' && night && chance(1, 0.3)) { K.audio.voice('chitter', 0.3, 'angry'); K.ui.whisper('that was not a person'); if (K.horror) K.horror.bump(8); }
      // 159 skunk
      if (sp === 'skunk') {
        if (K.horror && K.horror.dread > 70 && chance(1, 1.5)) { stats.bond = Math.max(0, stats.bond - 3); stats.hygiene = Math.max(0, stats.hygiene - 10); K.ui.toast(name + ' sprays the hallway. The smell is unbelievable.', 'bad'); K.audio.hiss && K.audio.hiss(); }
        else if (K.horror && K.horror.dread > 45 && chance(1, 1)) K.ui.toast(name + ' stamps its front feet twice. A warning.');
      }
      // 160 hedgehog anointing
      if (sp === 'hedgehog' && chance(1, 0.2)) { stats.fun = Math.min(100, stats.fun + 5); K.ui.toast(name + ' froths at the mouth and smears it along its spines. Perfectly normal.'); }
      // 161 hedgehog cold
      if (sp === 'hedgehog' && night && !has('heat_pad')) { stats.health = Math.max(1, stats.health - 0.02); if (!p.rec.coldWarn && stats.health < 70) { p.rec.coldWarn = 1; K.ui.toast(name + ' feels cold. Hedgehogs need a heat lamp.', 'warn'); } }
      // 162 rabbit binky
      if (sp === 'rabbit' && stats.fun > 70 && chance(1, 0.4)) { stats.fun = Math.min(100, stats.fun + 3); K.ui.toast(name + ' leaps and twists in mid-air. A binky!', 'good'); }
      // 163 lemur sunbathing
      if (sp === 'lemur' && hour > 9 && hour < 16 && chance(1, 0.4)) { stats.energy = Math.min(100, stats.energy + 4); stats.fun = Math.min(100, stats.fun + 2); K.ui.toast(name + ' sits upright in a patch of sun, arms wide.'); }
      // 165 tool use
      if ((PRIM.indexOf(sp) >= 0 || sp === 'otter' || sp === 'pig' || sp === 'fox') && has('toy_puzzle_box') && chance(1, 0.3)) { stats.fun = Math.min(100, stats.fun + 8); stats.bond = Math.min(100, stats.bond + 1); K.ui.toast(name + ' works the puzzle box open and finds the grape.', 'good'); }
      // 167 capybara bathing
      if (sp === 'exotic' && /Capybara/.test(bn) && has('toy_wading')) { stats.hygiene = Math.min(100, stats.hygiene + 0.05); }
      // 164 meerkat sentry
      if (/Meerkat/.test(bn) && !p.sleeping && K.horror) K.horror.dread = Math.max(0, K.horror.dread - 0.6);
      // 182 heated bed
      if (p.sleeping && has('heated_bed')) stats.energy = Math.min(100, stats.energy + 0.4);
      if (p.sleeping && has('ortho_bed')) stats.energy = Math.min(100, stats.energy + 0.25);
      if (has('hay_rack') && ['rabbit', 'guineapig', 'goat', 'deer', 'chinchilla', 'sloth'].indexOf(sp) >= 0) stats.hygiene = Math.min(100, stats.hygiene + 0.03);
      if (stats.health < 25 && has('vet_voucher')) { use('vet_voucher'); stats.health = Math.min(100, stats.health + 30); K.ui.toast('Vet voucher used for ' + name + '. +30 health.', 'good'); }
      // 187 rainy day naps
      if (K.extras.weather && K.extras.weather.rain > 0.6 && !p.sleeping) stats.energy = Math.max(0, stats.energy - 0.03);
      // 186 thunder fear
      if (K.extras.weather && K.extras.weather.rain > 0.9 && stats.bond < 50 && chance(1, 0.5)) { stats.fun = Math.max(0, stats.fun - 4); K.ui.toast(name + ' flinches at the thunder.'); }
      // 183 insurance
      if (stats.health <= 3 && has('pet_insurance')) { use('pet_insurance'); stats.health = 40; K.ui.toast('Pet insurance paid out. ' + name + ' is stable.', 'good'); }
      // 171 birthdays
      const age = Math.floor((p.rec.ageMin || 0) / 1440);
      if (age > 0 && age % 7 === 0 && s.bday[p.rec.uid] !== age) { s.bday[p.rec.uid] = age; stats.bond = Math.min(100, stats.bond + 5); stats.fun = Math.min(100, stats.fun + 15); K.ui.toast('Happy birthday, ' + name + '! ' + age + ' days with you.', 'good'); Z.unlock('birthday'); }
      // 178-181 automation
      if (has('auto_feeder') && stats.hunger < 25) Z.autoFeed(p);
      if (has('auto_waterer') && stats.thirst < 25) { stats.thirst = Math.min(100, stats.thirst + 40); }
      if (has('smart_litter') && stats.hygiene < 30) { stats.hygiene = Math.min(100, stats.hygiene + 20); }
    });
    // 166 grief
    const dead = (G().pets || []).filter(p => p.rec.dead).length;
    if (dead > (s.dead || 0)) { all.filter(p => PRIM.indexOf(p.sp.id) >= 0).forEach(p => { p.rec.stats.fun = Math.max(0, p.rec.stats.fun - 12); K.ui.toast(p.rec.name + ' sits by the empty place and will not move.', 'warn'); }); }
    s.dead = dead;
  };
  Z.autoFeed = function (p) {
    const inv = G().state.inv, sid = p.sp.id;
    const k = Object.keys(inv).find(i => inv[i] > 0 && D().itemById[i] && D().itemById[i].cat === 'food' && D().itemFor(D().itemById[i], sid));
    if (!k) return;
    use(k); const eff = D().itemById[k].eff; Object.keys(eff).forEach(e => { if (p.rec.stats[e] != null) p.rec.stats[e] = U.clamp(p.rec.stats[e] + eff[e], 0, 100); });
    K.ui.toast('The auto-feeder fed ' + p.rec.name + '.');
  };

  /* ---------- tick ---------- */
  const oldTick = X.tick;
  let lastDay = -1, lastHour = -1;
  X.tick = function (dt) {
    oldTick.call(X, dt);
    if (!live()) return;
    const g = G(), s = st();
    acc += dt;
    if (acc >= 1) { const a = acc; acc = 0; try { Z.petTick(a); } catch (e) { console.error('[KEPT] pet tick', e); } }
    // 217/218 calming diffuser & night light
    if (K.horror) { if (has('diffuser')) K.horror.dread = Math.max(0, K.horror.dread - dt * 0.35); if (has('night_light')) K.horror.dread = Math.max(0, K.horror.dread - dt * 0.2); }
    // 209 autosave interval
    if (Z.opts.autosave) { g.autosave = 1e9; Z.asT = (Z.asT || 0) + dt; if (Z.asT > Z.opts.autosave * 60) { Z.asT = 0; g.save(true); } }
    const day = g.state.day, hr = Math.floor(g.hour());
    if (day !== lastDay) { lastDay = day; Z.newDay(day); }
    if (hr !== lastHour) { lastHour = hr; if (hr === 6) { s.nights = (s.nights || 0) + 1; if (s.nights >= 10) Z.unlock('nights10'); } }
    // achievements: money, species
    if (g.state.money !== Infinity && g.state.money >= 5000) Z.unlock('rich5k');
    if (pets().length >= 6) Z.unlock('fullhouse');
    if (pets().filter(p => p.sp.id === 'rabbit').length >= 2) Z.unlock('rabbits2');
    // 217 pen extension
  };
  Z.newDay = function (day) {
    const s = st(), g = G();
    // 172 care streak
    if (s.lastStreakDay !== day) {
      const ps = pets();
      const ok = ps.length && ps.every(p => ['hunger', 'thirst', 'hygiene'].every(k => p.rec.stats[k] > 35));
      if (s.lastStreakDay >= 0) {
        if (ok) { s.streak++; s.best = Math.max(s.best, s.streak); const bonus = 20 * Math.min(s.streak, 10); g.earn(bonus); K.ui.toast('Care streak: ' + s.streak + ' day' + (s.streak > 1 ? 's' : '') + '. Bonus $' + bonus + '.', 'good'); if (s.streak >= 7) Z.unlock('streak7'); }
        else if (s.streak > 0) { K.ui.toast('Your care streak ended at ' + s.streak + '.', 'warn'); s.streak = 0; }
      }
      s.lastStreakDay = day;
    }
    // 184 winter sale
    const now = new Date();
    if (now.getMonth() === 11) K.ui.toast('Winter sale at the laptop store: 15% off today.');
    // 185 Halloween
    if (now.getMonth() === 9 && K.gfx.s.horror) { K.ui.toast('A pumpkin is on the porch. You did not put it there.'); if (K.horror) K.horror.bump(10); }
    // 188 full moon
    if (day % 14 === 0 && day > 0) { K.ui.toast('A full moon tonight. The pets are restless.'); s.moons = (s.moons || 0) + 1; if (K.horror) K.horror.bump(15); pets().forEach(p => { p.rec.stats.energy = Math.max(0, p.rec.stats.energy - 8); }); Z.unlock('moon'); }
    // 189 weekly checkup
    if (day > 0 && day % 7 === 0) { const low = pets().filter(p => p.rec.stats.health < 70 || p.rec.ailment); if (low.length) K.ui.toast('Weekly checkup due: ' + low.map(p => p.rec.name).join(', ') + '.', 'warn'); }
  };

  /* ---------- 175 notification log + 210 critical alerts ---------- */
  const UI = K.ui;
  const oldToast = UI.toast;
  UI.toast = function (msg, cls) {
    Z.log.push({ t: Date.now(), msg: String(msg), cls: cls || '' }); if (Z.log.length > 60) Z.log.shift();
    if (Z.opts.critical === false && /critically low/.test(msg)) return;
    return oldToast.call(UI, msg, cls);
  };

  /* ---------- 20 rarity, 18 names ---------- */
  Z.rarity = b => { const sc = (b.diff || 1) + (b.price > 1500 ? 1 : 0) + (b.price > 4000 ? 1 : 0); return sc <= 2 ? 'Common' : sc === 3 ? 'Uncommon' : sc === 4 ? 'Rare' : 'Legendary'; };
  const oldBlurb = UI.breedBlurb;
  UI.breedBlurb = function (b) { return '[' + Z.rarity(b) + '] ' + oldBlurb.call(UI, b); };
  const POOLS = {
    monkey: ['Bongo', 'Pip', 'Miso', 'Rascal', 'Juno', 'Banjo', 'Tilly', 'Kiko'], ape: ['Koko', 'Titan', 'Mabel', 'Gus', 'Zola', 'Kibo', 'Ruth', 'Bosco'],
    lemur: ['Moon', 'Wisp', 'Kali', 'Zazu', 'Mango', 'Opal', 'Fennel', 'Nyla'], rabbit: ['Clover', 'Thumper', 'Biscuit', 'Hazel', 'Pepper', 'Dandelion', 'Maple', 'Bun'],
    guineapig: ['Peanut', 'Wheeker', 'Nugget', 'Pickle', 'Sprout', 'Cocoa', 'Truffle', 'Dot'], hedgehog: ['Quill', 'Sonic', 'Thistle', 'Burr', 'Pin', 'Bramble', 'Spike', 'Acorn'],
    fox: ['Rusty', 'Vesper', 'Ember', 'Reynard', 'Tod', 'Maple', 'Juniper', 'Fennec'], skunk: ['Stripe', 'Pepe', 'Domino', 'Marlowe', 'Onyx', 'Salem', 'Flora', 'Mist'],
    otter: ['Pebble', 'Ripple', 'Marlin', 'Brook', 'Eddy', 'Dory', 'Sable', 'Otto'], sloth: ['Sunday', 'Molasses', 'Hush', 'Wren', 'Linger', 'Dusk', 'Tock', 'Pause'],
    pig: ['Hamlet', 'Truffle', 'Wilbur', 'Pickles', 'Bacon', 'Penny', 'Oink', 'Clementine'], goat: ['Billy', 'Gruff', 'Daisy', 'Mochi', 'Pan', 'Clover', 'Basil', 'Ziggy'],
    exotic: ['Timon', 'Cappy', 'Rowan', 'Ash', 'Bandit', 'Juno', 'Tank', 'Cleo']
  };
  const oldName = UI.suggestName;
  UI.suggestName = function (b) {
    const pool = POOLS[b.species]; if (!pool) return oldName.call(UI, b);
    const used = (G().pets || []).map(p => p.rec.name); let i = U.hash(b.id) % pool.length;
    for (let k = 0; k < pool.length && used.indexOf(pool[i]) >= 0; k++) i = (i + 1) % pool.length;
    return pool[i];
  };
  // 19 tricks
  ['High five', 'Wave', 'Hug', 'Sign "more"', 'Open jar', 'Balance', 'Use tool', 'Groom you'].forEach(t => { if (X.TRICKS.indexOf(t) < 0) X.TRICKS.push(t); });

  /* ---------- 211-221 store items ---------- */
  const ALLS = D().species.map(s => s.id);
  const FUR = ALLS.filter(s => ['bird', 'fish', 'snake'].indexOf(s) < 0);
  const item = (id, name, cat, price, uses, forList, eff, desc) => { if (D().itemById[id]) return; const it = { id, name, cat, price, uses, for: forList, eff, desc }; D().items.push(it); D().itemById[id] = it; };
  item('gourmet_wet', 'Gourmet Wet Food Bundle', 'food', 38, 6, ['cat', 'dog', 'fox', 'skunk', 'otter', 'raccoon', 'possum', 'weasel', 'exotic'], { hunger: 50, thirst: 8, fun: 6, health: 2, bond: 2 }, 'Restaurant-grade. Smells better than your dinner.');
  item('ortho_bed', 'Orthopedic Memory-foam Bed', 'care', 55, 0, FUR, {}, 'Sleeping pets recover rest faster.');
  item('jungle_gym', 'Tower & Jungle Gym', 'toy', 90, 0, ['cat', 'monkey', 'ape', 'lemur', 'sloth', 'squirrel', 'raccoon', 'possum', 'weasel', 'exotic', 'goat'], { fun: 28 }, 'Platforms, ropes, hiding holes.');
  item('hay_rack', 'Hay Feeder Rack', 'care', 24, 0, ['rabbit', 'guineapig', 'goat', 'deer', 'chinchilla', 'sloth'], {}, 'Hay-eaters stay cleaner.');
  item('vitamin_chews', 'Vitamin Boost Chews', 'treat', 14, 10, FUR, { health: 4, bond: 2 }, 'A daily tonic they think is a treat.');
  item('enrich_bundle', 'Enrichment Bundle', 'toy', 45, 0, FUR, { fun: 24, bond: 2 }, 'A rotating box of safe oddities.');
  item('diffuser', 'Calming Diffuser', 'care', 40, 0, 'all', { fun: 4 }, 'Keeps the house calm. Not always.');
  item('night_light', 'Night Light', 'care', 18, 0, 'all', { fun: 2 }, 'A small, steady light.');
  item('pen_ext', 'Pen Extension', 'care', 150, 0, 'all', {}, 'Room for two more pets.');
  item('vet_voucher', 'Emergency Vet Voucher', 'med', 60, 1, 'all', { health: 30 }, 'Auto-used when a pet drops below 25 health: +30 health.');
  item('sun_lamp', 'Sunbathing Lamp', 'toy', 42, 0, ['lemur', 'sloth', 'snake', 'hedgehog', 'bird', 'exotic', 'monkey'], { fun: 18, energy: 4 }, 'Warm UVB light for the basking spot.');
  item('auto_feeder', 'Auto-feeder', 'care', 80, 0, 'all', {}, 'Feeds hungry pets from the pantry.');
  item('auto_waterer', 'Auto-waterer', 'care', 60, 0, 'all', {}, 'Tops up thirsty pets.');
  item('smart_litter', 'Smart Litter Box', 'care', 85, 0, 'all', {}, 'Self-cleaning.');
  item('pet_monitor', 'Pet Monitor', 'care', 50, 0, 'all', {}, 'Warns you earlier when a pet is struggling.');
  item('heated_bed', 'Heated Pet Bed', 'care', 70, 0, FUR, {}, 'Sleeping pets recover rest faster.');
  item('pet_insurance', 'Pet Insurance Policy', 'care', 120, 1, 'all', {}, 'Rescues a pet at death\'s door, once.');
  const oldMax = G().maxPets;
  G().maxPets = () => oldMax() + (has('pen_ext') ? 2 : 0);
  // winter sale (184): 15% off during December

  // 181 pet monitor: early warnings
  const oldTickAlerts = X.tick;
  X.tick = function (dt) {
    oldTickAlerts.call(X, dt);
    if (!live() || !has('pet_monitor')) return;
    pets().forEach(p => { p.rec.alerts2 = p.rec.alerts2 || {}; ['hunger', 'thirst', 'hygiene', 'health'].forEach(k => { const v = p.rec.stats[k]; if (v < 35 && !p.rec.alerts2[k]) { p.rec.alerts2[k] = 1; UI.toast('Monitor: ' + p.rec.name + ' ' + p.sp.labels[k] + ' low.', 'warn'); } if (v > 50) p.rec.alerts2[k] = 0; }); });
  };

  /* ---------- 222-229 horror events ---------- */
  const NEWEV = {
    mirror: () => { K.ui.whisper('the mirror is still there when you look away'); K.audio.whisper(); K.horror.bump(10); K.extras.sub('[whispering, bathroom]'); },
    radio: () => { K.audio.whisper(); setTimeout(() => K.audio.whisper(), 700); K.ui.toast('A radio is playing somewhere. It is the same four notes.'); K.horror.bump(8); K.extras.sub('[static, a distant radio]'); },
    doorbell: () => { K.audio.knock(1); setTimeout(() => K.audio.knock(1), 450); K.ui.toast('The doorbell rings. No one is on the porch.'); K.horror.bump(9); K.extras.sub('[doorbell]'); },
    laughter: () => { K.audio.voice('chitter', 0.2, 'happy'); K.ui.whisper('giggling in the walls'); K.horror.bump(10); K.extras.sub('[quiet laughter]'); },
    fridge: () => { K.audio.slam(); K.ui.toast('The fridge door is hanging open. Everything inside is warm.'); K.horror.bump(7); },
    scratch: () => { for (let i = 0; i < 8; i++) setTimeout(() => K.audio.creak(0.06), i * 180); K.ui.whisper('scratching inside the wall'); K.horror.bump(8); K.extras.sub('[scratching]'); },
    ceiling: () => { pets().forEach(p => { try { p.speak('whine'); } catch (e) { /* ignore */ } }); K.ui.toast('Every animal in the house is looking at the same spot on the ceiling.'); K.horror.bump(12); },
    cold: () => { K.audio.breathe(0.4); K.ui.toast('A cold spot. Your breath fogs. The pets will not cross it.'); K.horror.bump(7); }
  };
  Z.EVENT_KEYS = Object.keys(NEWEV);
  if (K.horror) {
    const oldFire = K.horror.fire;
    K.horror.fire = function (kind, c) { if (NEWEV[kind]) { if (!K.game.world) return; K.game.state.stats.events++; return NEWEV[kind](c); } return oldFire.call(K.horror, kind, c); };
    const oldRand = K.horror.randomEvent;
    K.horror.randomEvent = function (c) {
      const boost = new Date().getMonth() === 9 ? 0.3 : 0.18;
      if (Math.random() < boost) return K.horror.fire(Z.EVENT_KEYS[Math.floor(Math.random() * Z.EVENT_KEYS.length)], c);
      return oldRand.call(K.horror, c);
    };
  }

  /* ---------- 230-249 achievements ---------- */
  const NEWACH = [
    ['monkey1', 'Opposable Thumbs', 'Adopt a monkey.'], ['ape1', 'Great Ape', 'Adopt an ape.'], ['pygmy', 'Tiny', 'Adopt a pygmy marmoset.'], ['lemur1', 'Moonlight Eyes', 'Adopt a lemur.'],
    ['sloth1', 'Hours', 'Adopt a sloth.'], ['rabbits2', 'Hay Fever', 'Own two rabbits.'], ['fox1', 'Fox in the House', 'Adopt a fox.'], ['otter1', 'Wet Footprints', 'Adopt an otter.'],
    ['fullhouse', 'Full House', 'Own six pets at once.'], ['rich5k', 'Savings', 'Hold $5,000.'], ['streak7', 'Streak', 'Reach a 7-day care streak.'], ['breeds50', 'Fifty Breeds', 'Register 50 breeds.'],
    ['breeds100', 'Hundred Breeds', 'Register 100 breeds.'], ['primatologist', 'Primatologist', 'Own a monkey, an ape and a lemur.'], ['gourmet', 'Gourmet', 'Cook 25 meals.'], ['tinkerer', 'Tinkerer', 'Change 5 extra options.'],
    ['spender', 'Big Spender', 'Spend $3,000.'], ['nights10', 'Night Owl', 'Survive 10 nights.'], ['moon', 'Moon Watcher', 'Live through a full moon.'], ['birthday', 'Birthday Party', 'Celebrate a birthday.']
  ];
  NEWACH.forEach(a => { if (!X.ACH.find(x => x.id === a[0])) X.ACH.push({ id: a[0], name: a[1], desc: a[2] }); });
  Z.unlock = id => X.unlock(id);
  K.on('adopt', pet => {
    const sid = pet.sp.id, b = pet.breed.name;
    if (sid === 'monkey') Z.unlock('monkey1'); if (sid === 'ape') Z.unlock('ape1'); if (sid === 'lemur') Z.unlock('lemur1'); if (sid === 'sloth') Z.unlock('sloth1');
    if (sid === 'fox') Z.unlock('fox1'); if (sid === 'otter') Z.unlock('otter1'); if (b === 'Pygmy Marmoset') Z.unlock('pygmy');
    if (PRIM.every(p => X.meta.species[p])) Z.unlock('primatologist');
    Z.meta = X.meta; X.meta.breeds = X.meta.breeds || {}; X.meta.breeds[pet.breed.id] = 1; U.store.set('kept_meta_v1', X.meta);
    const n = Object.keys(X.meta.breeds).length; if (n >= 50) Z.unlock('breeds50'); if (n >= 100) Z.unlock('breeds100');
  });
  K.on('cook', () => { const s = st(); s.cooked = (s.cooked || 0) + 1; if (s.cooked >= 25) Z.unlock('gourmet'); });
  K.on('buy', () => { const s = st(); s.spent = s.spent || 0; });
  const oldSpend = G().spend;
  G().spend = function (n) { if (Z.inBuy && new Date().getMonth() === 11) n = Math.round(n * 0.85); const ok = oldSpend.call(G(), n); if (ok && G().state) { const s = st(); s.spent = (s.spent || 0) + n; if (s.spent >= 3000) Z.unlock('spender'); } return ok; };

  const oldBuy = G().buy;
  G().buy = function () { Z.inBuy = true; try { return oldBuy.apply(G(), arguments); } finally { Z.inBuy = false; } };

  /* ---------- 173/174/175/176 screens ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  Z.careScore = p => { const s = p.rec.stats; return Math.round((s.hunger + s.thirst + s.hygiene + s.fun + s.energy + s.health * 2 + s.bond) / 8); };
  Z.openReport = function () {
    const ps = (G().pets || []).slice().sort((a, b) => Z.careScore(b) - Z.careScore(a));
    UI.modal('Care Report', ps.length ? '<div class="plist2">' + ps.map(p => '<div class="prow"><div><b>' + esc(p.rec.name) + '</b> <span class="dim">' + esc(p.breed.name) + ' · ' + esc(X.mood(p)) + '</span></div><div><b>' + (p.rec.dead ? '—' : Z.careScore(p)) + '</b> / 100</div></div>').join('') + '</div><p class="dim">Care streak: ' + st().streak + ' days (best ' + st().best + ').</p>' : '<p>No pets yet.</p>', { cls: 'wide' });
  };
  Z.openRegistry = function () {
    const owned = X.meta.breeds || {}; const total = D().totalBreeds();
    const html = '<p class="dim">' + Object.keys(owned).length + ' / ' + total + ' breeds registered.</p>' + D().species.map(sp => { const bs = D().breeds[sp.id], n = bs.filter(b => owned[b.id]).length; return '<div class="prow"><div><b>' + esc(sp.plural) + '</b></div><div>' + n + ' / ' + bs.length + '</div></div>'; }).join('');
    UI.modal('Zoo Registry', '<div class="plist2">' + html + '</div>', { cls: 'wide' });
  };
  Z.openLog = function () { UI.modal('Notification Log', Z.log.length ? '<div class="plist2">' + Z.log.slice().reverse().map(l => '<div class="prow"><div>' + esc(l.msg) + '</div></div>').join('') + '</div>' : '<p class="dim">Nothing yet.</p>', { cls: 'wide' }); };
  Z.openStats = function () {
    const s = G().state, x = st();
    const rows = [['Day', s.day], ['Money', U.money(s.money)], ['Pets', (G().pets || []).length + ' (' + (G().pets || []).filter(p => p.rec.dead).length + ' lost)'], ['Events survived', s.stats ? s.stats.events : 0], ['Longest care streak', x.best + ' days'], ['Full moons', x.moons || 0], ['Meals cooked', x.cooked || 0], ['Money spent', U.money(x.spent || 0)], ['Time played', Math.round(X.meta.playMin) + ' min']];
    UI.modal('Stats', '<div class="plist2">' + rows.map(r => '<div class="prow"><div>' + r[0] + '</div><div><b>' + esc(r[1]) + '</b></div></div>').join('') + '</div>');
  };

  /* ---------- 177 quick-care hotkeys ---------- */
  window.addEventListener('keydown', e => {
    if (!live() || (e.target && e.target.tagName === 'INPUT')) return;
    const m = G().mode;
    if (e.altKey && /^Digit[1-4]$/.test(e.code) && m !== 'vet') {
      e.preventDefault();
      const ps = pets().filter(p => p.habitat === 'free' || true); if (!ps.length) return;
      const P = K.player.pos; ps.sort((a, b) => Math.hypot(a.pos.x - P.x, a.pos.z - P.z) - Math.hypot(b.pos.x - P.x, b.pos.z - P.z));
      const act = ['feed', 'water', 'play', 'pet'][+e.code.slice(5) - 1]; try { ps[0].act(act); } catch (err) { /* ignore */ }
      return;
    }
    if (UI.isOpen && UI.isOpen()) return;
    if (m === 'vet') { if (e.code === 'KeyK') Z.openStats(); return; }
    if (e.code === 'KeyY') Z.openReport();
    if (e.code === 'KeyU') Z.openRegistry();
    if (e.code === 'KeyN') Z.openLog();
    if (e.code === 'KeyK') Z.openStats();
    if (e.code === 'KeyM') Z.openOptions();
    if (e.code === 'F9') { e.preventDefault(); Z.opts.hud = !Z.opts.hud; saveOpts(); Z.apply(); }
  });
  window.addEventListener('keydown', e => { if (e.code === 'F9' && !(G() && G().running)) { Z.opts.hud = !Z.opts.hud; saveOpts(); Z.apply(); } });

  /* ---------- 191-210 options: apply ---------- */
  const FILTERS = {
    off: '', prot: 'url(#kept-prot)', deut: 'url(#kept-deut)', trit: 'url(#kept-trit)', grey: 'grayscale(1)'
  };
  function ensureSvgFilters() {
    if (document.getElementById('kept-filters')) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('id', 'kept-filters'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.position = 'absolute';
    const m = (id, v) => '<filter id="' + id + '"><feColorMatrix type="matrix" values="' + v + '"/></filter>';
    svg.innerHTML = m('kept-prot', '0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0') + m('kept-deut', '0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0') + m('kept-trit', '0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0');
    document.body.appendChild(svg);
  }
  Z.apply = function () {
    const o = Z.opts, root = document.documentElement, b = document.body;
    ensureSvgFilters();
    const f = [FILTERS[o.cb] || '', 'brightness(' + o.bright + ')', 'contrast(' + o.contrast + ')', 'saturate(' + o.sat + ')'].filter(Boolean).join(' ');
    const app = document.getElementById('app') || document.getElementById('gl');
    const target = document.getElementById('gl'); if (target) target.style.filter = f;
    const menu = document.getElementById('menu'); if (menu) menu.style.filter = f;
    b.classList.toggle('x2-hc', !!o.hc); b.classList.toggle('x2-dys', !!o.dys); b.classList.toggle('x2-big', !!o.big); b.classList.toggle('x2-reduce', !!o.reduce); b.classList.toggle('x2-nohud', !o.hud);
    const cross = document.getElementById('cross'); if (cross) { cross.style.background = o.xcol === 'white' ? '' : o.xcol; cross.style.transform = 'scale(' + o.xsize + ')'; }
    // 202 difficulty: scale decay of every species from its stored baseline
    D().species.forEach(sp => { sp._base = sp._base || Object.assign({}, sp.decay); Object.keys(sp._base).forEach(k => { sp.decay[k] = sp._base[k] * o.diff; }); });
    // 201 temperature unit
    if (!Z.baseTemp) Z.baseTemp = Object.assign({}, D().NORMAL_TEMP);
    Object.keys(Z.baseTemp).forEach(k => { const m = /^([0-9.]+) C/.exec(Z.baseTemp[k]); D().NORMAL_TEMP[k] = m && o.fahr ? (Math.round((parseFloat(m[1]) * 9 / 5 + 32) * 10) / 10) + ' F' : Z.baseTemp[k]; });
    // 200 24h clock
    if (!U._fmt12) U._fmt12 = U.fmtClock;
    U.fmtClock = o.clock24 ? (mins => { const m = ((Math.floor(mins) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }) : U._fmt12;
  };
  document.addEventListener('visibilitychange', () => { if (Z.opts.muteBlur && K.audio && K.audio.setMuted) K.audio.setMuted(document.hidden); });

  const CSS = '.x2-hc .panel,.x2-hc #hud,.x2-hc .toast{background:#000!important;border-color:#fff!important;color:#fff!important}.x2-hc button{border-color:#fff!important}' +
    '.x2-dys,.x2-dys *{font-family:"Comic Sans MS","Trebuchet MS",Verdana,sans-serif!important;letter-spacing:.03em}.x2-big{font-size:118%}.x2-big #hud,.x2-big .panel{font-size:118%}' +
    '.x2-reduce *{transition:none!important;animation:none!important}.x2-nohud #hud{visibility:hidden!important}';
  const sty = document.createElement('style'); sty.textContent = CSS; document.head.appendChild(sty);

  /* ---------- Options+ modal (M or Pause menu) ---------- */
  Z.openOptions = function () {
    const o = Z.opts;
    const sel = (key, label, opts) => '<label class="set"><span>' + label + '</span><select data-k="' + key + '">' + opts.map(a => '<option value="' + a[0] + '"' + (String(o[key]) === String(a[0]) ? ' selected' : '') + '>' + a[1] + '</option>').join('') + '</select></label>';
    const tog = (key, label) => '<label class="set inline"><span>' + label + '</span><button class="tog' + (o[key] ? ' on' : '') + '" data-t="' + key + '">' + (o[key] ? 'On' : 'Off') + '</button></label>';
    const sl = (key, label, min, max, step) => '<label class="set"><span>' + label + '</span><input type="range" data-s="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + o[key] + '"></label>';
    const html = '<div class="settings">' +
      sel('cb', 'Colour filter', [['off', 'Off'], ['prot', 'Protanopia'], ['deut', 'Deuteranopia'], ['trit', 'Tritanopia'], ['grey', 'Greyscale']]) +
      sel('diff', 'Care difficulty', [[0.6, 'Gentle'], [1, 'Normal'], [1.5, 'Brutal']]) +
      sel('xcol', 'Crosshair colour', [['white', 'White'], ['#ff4040', 'Red'], ['#40ff60', 'Green'], ['#40c0ff', 'Cyan'], ['#ffd040', 'Yellow']]) +
      sel('xsize', 'Crosshair size', [[0.7, 'Small'], [1, 'Normal'], [1.6, 'Large'], [2.4, 'Huge']]) +
      sel('autosave', 'Autosave', [[0, 'Default (1 min)'], [1, 'Every minute'], [3, 'Every 3 minutes'], [5, 'Every 5 minutes'], [10, 'Every 10 minutes']]) +
      sl('bright', 'Brightness', 0.7, 1.8, 0.05) + sl('contrast', 'Contrast', 0.7, 1.6, 0.05) + sl('sat', 'Saturation', 0, 1.6, 0.05) +
      tog('hc', 'High-contrast UI') + tog('dys', 'Dyslexia-friendly font') + tog('big', 'Larger text') + tog('clock24', '24-hour clock') + tog('fahr', 'Fahrenheit in vet exams') +
      tog('reduce', 'Reduced-motion UI') + tog('muteBlur', 'Mute when tab hidden') + tog('critical', 'Critical alert toasts') + tog('hud', 'Show HUD (F9)') +
      '<div class="row"><button class="small" data-new>What\'s new in this expansion</button><button class="small" data-def>Reset these options</button></div></div>';
    const m = UI.modal('Options+', html, { cls: 'wide' });
    const changed = () => { st(); Z.optChanges = (Z.optChanges || 0) + 1; if (Z.optChanges >= 5) Z.unlock('tinkerer'); saveOpts(); Z.apply(); };
    m.querySelectorAll('select[data-k]').forEach(s => s.onchange = () => { const k = s.dataset.k, v = s.value; o[k] = (k === 'cb' || k === 'xcol') ? v : +v; changed(); });
    m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const k = b.dataset.t; o[k] = !o[k]; b.classList.toggle('on', o[k]); b.textContent = o[k] ? 'On' : 'Off'; changed(); });
    m.querySelectorAll('input[data-s]').forEach(s => s.oninput = () => { o[s.dataset.s] = +s.value; changed(); });
    m.querySelector('[data-new]').onclick = Z.openWhatsNew;
    m.querySelector('[data-def]').onclick = () => { Object.assign(o, { cb: 'off', hc: false, dys: false, big: false, xcol: 'white', xsize: 1, clock24: false, fahr: false, diff: 1, reduce: false, bright: 1, contrast: 1, sat: 1, muteBlur: true, autosave: 0, critical: true, hud: true }); saveOpts(); Z.apply(); Z.openOptions(); };
  };
  Z.openWhatsNew = function () {
    UI.modal('What\'s new — Expansion 2', '<p class="dim">100 new animals and 100 improvements (#151–#250). Keys: Y care report · U zoo registry · N log · K stats · M options.</p><div class="plist2">' + Z.LIST.map((t, i) => '<div class="prow"><div><b>#' + (151 + i) + '</b> ' + esc(t) + '</div></div>').join('') + '</div>', { cls: 'wide' });
  };
  const oldPause = UI.pause;
  UI.pause = function () {
    const r = oldPause.apply(UI, arguments);
    const a = document.querySelector('.modal [data-a=ach]');
    if (a && !document.querySelector('.modal [data-a=opt2]')) {
      const b = document.createElement('button'); b.className = 'big'; b.dataset.a = 'opt2'; b.textContent = 'Options+ (accessibility, filters)'; b.onclick = Z.openOptions; a.parentNode.insertBefore(b, a.nextSibling);
      const c = document.createElement('button'); c.className = 'big'; c.dataset.a = 'rep2'; c.textContent = 'Care Report & Registry'; c.onclick = Z.openReport; a.parentNode.insertBefore(c, b.nextSibling);
    }
    return r;
  };
  Z.apply();
  window.addEventListener('load', () => Z.apply());
})(window.K);
