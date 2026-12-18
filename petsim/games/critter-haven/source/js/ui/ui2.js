/* UI extensions: bag, achievements, journal, care guide, help, photo mode, camera modes, accessibility, save import/export. */
(function (PS) {
  'use strict';
  const h = PS.h;
  const CARE = {
    cat: ['Obligate carnivore: needs taurine; never feed onions, garlic, lilies (deadly), chocolate.', 'Scratching is a need, not a bad habit — provide posts.', 'Keep litter clean; straining to pee is an emergency.'],
    dog: ['Daily walks and play are essential; breed energy levels vary hugely.', 'Toxic: chocolate, grapes/raisins, xylitol, onions/garlic, macadamia nuts.', 'Flat-faced breeds overheat easily — avoid hot-weather exercise.'],
    raccoon: ['Wild animal: only licensed rehabilitators may raise orphans.', 'Can carry rabies and roundworm — never handle wild raccoons bare-handed.', 'Needs foraging enrichment; extremely destructive when bored.'],
    weasel: ['Ferrets are obligate carnivores — no fruit, veg or sugary treats.', 'Sleep 14–18 hours; need hours of supervised play when awake.', 'Prone to insulinoma and adrenal disease — regular vet checks.'],
    possum: ['Opossums are wild; rehabbers raise joeys that are orphaned.', 'Need a high-calcium diet to prevent metabolic bone disease.', 'Playing dead is an involuntary fear response.'],
    deer: ['Fawns alone are usually NOT abandoned — mum returns to feed them.', 'Never feed wild deer corn or bread; it can kill them.', 'Captive deer need large, secure paddocks and permits.'],
    bird: ['Parrots are flock animals: daily social time and out-of-cage flight.', 'Avocado, chocolate, caffeine, salt and non-stick pan fumes are toxic.', 'Pellets + fresh veg beat seed-only diets.'],
    squirrel: ['Orphan squirrels need rehabbers; adults should stay wild.', 'Teeth grow constantly — provide chews.', 'Too many nuts → calcium deficiency.'],
    mouse: ['Social: keep same-sex groups (females usually do best).', 'Solid running wheel (no rungs) to protect feet and tails.', 'Avoid cedar/pine shavings; use paper bedding.'],
    rat: ['Highly social and smart; keep at least two.', 'Prone to respiratory infections and tumours.', 'Daily free-roam time and puzzles keep them happy.'],
    fish: ['Cycle the tank before adding fish; test ammonia & nitrite.', 'Do regular partial water changes with conditioner.', 'Overfeeding is the #1 cause of dirty, toxic water.'],
    hamster: ['Syrian hamsters must live alone; they fight.', 'Big enclosure, deep bedding to burrow, and a large wheel.', 'Nocturnal — don\'t wake them during the day.'],
    snake: ['Needs a warm side and a cool side (thermal gradient).', 'Feed frozen/thawed prey with tongs; never live prey.', 'Raise humidity during shedding.'],
    chinchilla: ['NEVER bathe in water — dust baths only.', 'Overheat above ~25 °C; keep them cool.', 'Unlimited hay keeps their ever-growing teeth healthy.']
  };
  setTimeout(() => Object.assign(CARE, PS.CARE_EXTRA || {}), 0);
  const TIPS = ['Hold or stroke a pet to pet it 💕', 'Click the ground to call your selected pet', 'Cooked meals are every pet\'s favourite 😍', 'Chinchillas bathe in dust, never water!', 'Press F to follow your pet, C to change camera', 'Graphics presets go from Potato to Super Computer', 'Scoop messes for coins 🧹', 'Same-species pets keep each other company', 'Use the Vet Handbook if a diagnosis stumps you'];
  PS.TIPS = TIPS;

  Object.assign(PS.UI.prototype, {
    initExtras() {
      const g = this.g;
      this.applyAccess();
      // name tag
      this.tag = h('div', { class: 'nametag hidden' }); document.body.appendChild(this.tag);
      // keyboard shortcuts for actions
      window.addEventListener('keydown', e => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.ctrlKey || e.metaKey) return;
        const care = g.mode === 'sandbox' || g.mode === 'story';
        const map = { '1': 'feed', '2': 'water', '3': 'pet', '4': 'play', '5': 'clean', '6': 'special', '7': 'sleep', '8': 'train', '9': 'treat', '0': 'med' };
        if (care && map[e.key] && this.modal.classList.contains('hidden')) this.onAction(map[e.key]);
        if (e.key === 'c' || e.key === 'C') this.cycleCamera();
        if (e.key === 'r' || e.key === 'R') this.resetCamera();
        if (e.key === 'p' || e.key === 'P') this.photoMode(!document.body.classList.contains('photo'));
        if (e.key === 'Escape' && document.body.classList.contains('photo')) this.photoMode(false);
        if (e.key === 'h' || e.key === 'H' || e.key === '?') this.openHelp();
        if (e.key === ' ' && g.interact.session && !e.repeat) { e.preventDefault(); const ev = g.interact.lastE || { clientX: innerWidth / 2, clientY: innerHeight / 2 }; g.interact.down(ev); }
      });
      window.addEventListener('keyup', e => { if (e.key === ' ' && g.interact.session) { const ev = g.interact.lastE || { clientX: innerWidth / 2, clientY: innerHeight / 2 }; g.interact.up(ev); } });
      // WASD / arrows pan the camera
      this.keys = {}; window.addEventListener('keydown', e => this.keys[e.key.toLowerCase()] = true); window.addEventListener('keyup', e => this.keys[e.key.toLowerCase()] = false);
      // double-click to zoom on a pet
      g.canvas.addEventListener('dblclick', e => { const p = g.pick(e); if (p) { g.select(p); g.followSel = true; g.orbit.dist = Math.max(0.2, (p.rig.radius || 0.3) * 1.8); } });
      // auto pause when hidden
      document.addEventListener('visibilitychange', () => { if (document.hidden) { this._prevTS = g.timeScale; g.timeScale = 0; } else if (this._prevTS !== undefined) { g.timeScale = this._prevTS; this._prevTS = undefined; } });
      // perf suggestion
      setTimeout(() => { if (g.fps < 24 && !['potato', 'low'].includes(g.settings.preset)) { this.toast(`Running at ${g.fps.toFixed(0)} fps — try a lower graphics preset in ⚙️ Graphics (or enable Dynamic resolution).`, 'warn'); } }, 9000);
    },
    applyAccess() {
      const s = this.g.settings; document.body.classList.toggle('hc', !!s.highContrast); document.body.classList.toggle('reduced', !!s.reducedMotion);
      document.documentElement.style.setProperty('--uis', s.uiScale || 1);
      this.g.cam.fov = (s.fov || 50) * Math.PI / 180; this.g.secondsPerHour = (s.dayLen || 6) * 60 / 24;
    },
    cycleCamera() { const g = this.g; const modes = ['follow', 'free', 'overhead']; g.camMode = modes[(modes.indexOf(g.camMode || 'follow') + 1) % 3];
      if (g.camMode === 'follow') { g.followSel = true; g.orbit.pitch = 0.32; } else if (g.camMode === 'free') g.followSel = false; else { g.followSel = true; g.orbit.pitch = 1.35; g.orbit.dist = Math.max(g.orbit.dist, 4); }
      this.toast('🎥 Camera: ' + g.camMode); },
    resetCamera() { const g = this.g; g.orbit.yaw = 0.6; g.orbit.pitch = 0.32; if (g.selected) { g.orbit.dist = Math.max(0.35, (g.selected.rig.radius || 0.3) * 3.2 + 0.3); g.followSel = true; } },
    photoMode(on) {
      document.body.classList.toggle('photo', on);
      if (on) { this.photoBar = h('div', { class: 'photobar panel' }, h('button', { class: 'primary', onclick: () => { this.g.capture = true; } }, '📸 Save photo'), h('button', { onclick: () => this.photoMode(false) }, '✖ Exit'), h('span', { class: 'small muted' }, 'Drag to frame your shot')); document.body.appendChild(this.photoBar); }
      else if (this.photoBar) { this.photoBar.remove(); this.photoBar = null; }
    },
    updateNameTag(W, H) {
      const g = this.g, p = g.selected; const show = p && p.node && (g.mode === 'sandbox' || g.mode === 'story') && !document.body.classList.contains('photo') && !g.preview;
      if (!show) { this.tag.classList.add('hidden'); return; }
      const hgt = (p.rig.height || 0.3) * 1.15 + (p.alt || 0); const pp = [p.pos[0], p.pos[1] + hgt, p.pos[2]]; const v = g.cam.viewProj;
      const x = v[0] * pp[0] + v[4] * pp[1] + v[8] * pp[2] + v[12], y = v[1] * pp[0] + v[5] * pp[1] + v[9] * pp[2] + v[13], w = v[3] * pp[0] + v[7] * pp[1] + v[11] * pp[2] + v[15];
      if (w <= 0) { this.tag.classList.add('hidden'); return; }
      this.tag.classList.remove('hidden'); const [lo, val] = p.lowestNeed();
      this.tag.textContent = `${p.def.name}${p.def.sick ? ' 🤒' : val < 25 ? ' ❗' : ''}`; this.tag.style.left = ((x / w) * 0.5 + 0.5) * W + 'px'; this.tag.style.top = (1 - ((y / w) * 0.5 + 0.5)) * H + 'px';
    },
    // ---- panels ----
    openMore() {
      const g = this.g; const b = (t, f) => h('button', { style: 'width:100%;text-align:left', onclick: () => { f(); } }, t);
      const body = h('div', { class: 'cards', style: 'grid-template-columns:repeat(auto-fill,minmax(200px,1fr))' },
        b('🎒 Bag / inventory', () => this.openBag()), b('🏅 Achievements', () => this.openAchievements()), b('📓 Pet journal', () => this.openJournal()),
        b('📚 Animal encyclopedia', () => this.openEncyclopedia()), b('📗 Species care guide', () => this.openCareGuide()), b('📘 Vet handbook', () => this.openHandbook(g.selected ? g.selected.def.species : 'cat')), b('❓ How to play', () => this.openHelp()),
        b('📷 Photo mode (P)', () => { this.closeModal(); this.photoMode(true); }), b('⛶ Fullscreen', () => { this.closeModal(); if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen(); }),
        b(g.settings.sound ? '🔇 Mute sound' : '🔊 Unmute sound', () => { g.settings.sound = !g.settings.sound; g.saveSettings(); this.openMore(); }),
        b('💾 Export save', () => this.exportSave()), b('📂 Import save', () => this.importSave()), b('ℹ️ About', () => this.openAbout()));
      this.openModal('⋯ More', body);
    },
    openBag() {
      const g = this.g; const inv = g.state.inventory; const groups = {};
      for (const id in inv) { const it = PS.itemById(id); if (!it) continue; (groups[it.cat] = groups[it.cat] || []).push([it, inv[id]]); }
      const names = { food: '🍽️ Food', meal: '🍲 Home-cooked meals', treat: '🍪 Treats', toy: '🎾 Toys', care: '🛁 Care', med: '💊 Medicine', habitat: '🏠 Habitat', ingredient: '🥕 Ingredients' };
      const body = h('div'); if (!Object.keys(groups).length) body.append(h('p', { class: 'muted' }, 'Your bag is empty.'));
      for (const k of Object.keys(names)) if (groups[k]) body.append(h('h4', { class: 'sec' }, names[k]), h('div', null, ...groups[k].map(([it, n]) => h('span', { class: 'ing' }, it.icon, ' ', it.name, ' ×' + n))));
      this.openModal('🎒 Bag', body);
    },
    openAchievements() {
      const g = this.g; const got = g.state.ach || {}; const n = Object.keys(got).length;
      const cards = h('div', { class: 'cards' }, ...PS.ACHIEVEMENTS.map(a => h('div', { class: 'card', style: got[a.id] ? '' : 'opacity:.45' }, h('span', { class: 'ic' }, got[a.id] ? a.icon : '🔒'), h('div', { class: 't' }, a.name), h('div', { class: 'd' }, a.desc))));
      this.openModal(`🏅 Achievements ${n}/${PS.ACHIEVEMENTS.length}`, cards);
    },
    openJournal() {
      const j = this.g.state.journal || []; const body = h('div', { class: 'list' });
      if (!j.length) body.append(h('p', { class: 'muted' }, 'Nothing written yet — care for your pets and milestones will appear here.'));
      for (const e of j) body.append(h('div', { class: 'li' }, h('span', { class: 'm' }, `Day ${e.d} ${e.h}:00`), h('span', { class: 'n' }, `${e.pet ? e.pet + ' ' : ''}${e.txt}`)));
      this.openModal('📓 Pet Journal', body);
    },
    openCareGuide(sp) {
      sp = sp || (this.g.selected ? this.g.selected.def.species : 'cat'); const S = PS.SP[sp];
      const body = h('div', null, h('div', { class: 'tabs' }, ...PS.SPECIES.map(s => h('button', { class: s.id === sp ? 'sel' : '', onclick: () => this.openCareGuide(s.id) }, s.icon + ' ' + s.single))),
        h('div', { class: 'detail' }, h('h3', null, S.icon, ' ', S.name), h('div', { class: 'small muted' }, `Diet: ${S.diet} · Special need: ${S.special.icon} ${S.special.label} · Bathing: ${S.bath}${S.nocturnal ? ' · 🌙 nocturnal' : ''}${S.wild ? ' · 🌲 wildlife' : ''}`),
          h('ul', null, ...CARE[sp].map(t => h('li', { style: 'margin:6px 0' }, t)))),
        h('h4', { class: 'sec' }, 'Recipes for ' + S.name.toLowerCase()), h('div', null, ...PS.RECIPES.filter(r => r.for.includes(sp)).map(r => h('span', { class: 'ing' }, r.icon, ' ', r.name))),
        h('p', { class: 'small muted' }, 'Real-world tips are general guidance — always check with a vet for your own animal.'));
      this.openModal('📗 Care Guide', body);
    },
    openHelp() {
      const li = (t) => h('li', { style: 'margin:5px 0' }, t);
      this.openModal('❓ How to Play', h('div', { class: 'dialog' },
        h('h4', { class: 'sec' }, 'Caring'), h('ul', null, li('Select a pet, then use the action bar (keys 1–0). Watch the need bars on the left.'), li('Hold or stroke a pet to pet it. Click the ground to call it over.'), li('Each species has a special need — buy its station in the store (🏠 Habitat).'), li('Cook home-made meals in the Kitchen — pets love them.'), li('Sick pets: use the right medicine, the 🏥 Vet button, or treat them yourself in the Vet Clinic.')),
        h('h4', { class: 'sec' }, 'Modes'), h('ul', null, li('Sandbox: free play with all your pets.'), li('Story: 14 stories, one per animal type.'), li('Vet Clinic: diagnose patients with exam tools.'), li('Pet Parade: Lemmings-style — assign skills so the marching pets reach home.')),
        h('h4', { class: 'sec' }, 'Camera & keys'), h('ul', null, li('Drag to orbit, scroll/pinch to zoom, right-drag or WASD to pan.'), li('F follow · C camera mode · R reset camera · P photo mode · H help · Esc close.'), li('Double-click a pet to zoom in close.'))));
    },
    openAbout() { this.openModal('ℹ️ About', h('div', { class: 'dialog' }, h('p', null, 'Critter Haven 3D — a self-contained browser pet simulator. Everything (3D engine, fur shader, animals, world) is generated procedurally in code: no downloads, no external assets.'), h('p', { class: 'small muted' }, `${PS.CAT_BREEDS.length} cat breeds · ${PS.DOG_BREEDS.length} dog breeds · ${Object.values(PS.VARIANTS).reduce((s, v) => s + v.length, 0)} other animals · ${PS.RECIPES.length} recipes · ${PS.Vet.CONDITIONS.length} vet conditions · ${PS.PARADE_LEVELS.length} parade levels`))); },
    exportSave() { const blob = new Blob([JSON.stringify(this.g.state, null, 1)], { type: 'application/json' }); const a = h('a', { href: URL.createObjectURL(blob), download: 'critter-haven-save.json' }); document.body.appendChild(a); a.click(); a.remove(); this.toast('💾 Save exported'); },
    importSave() { const inp = h('input', { type: 'file', accept: '.json,application/json' }); inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(t => { try { const s = JSON.parse(t); if (!s.pets) throw 0; this.g.state = Object.assign(this.g.defaultState(), s); this.g.save(); this.closeModal(); this.showMenu(); this.toast('📂 Save imported', 'good'); } catch (e) { this.toast('That file is not a valid save', 'warn'); } }); }; inp.click(); },
    sleepUntilMorning() {
      const g = this.g, st = g.state; let hours = (24 - st.hour + 7) % 24; if (hours < 1) return;
      for (const p of g.pets) { p.setState('sleep', 2); p.simulate(hours * 0.5, g); p.def.needs.energy = 100; p.setState('idle', 1); }
      const crossed = st.hour + hours >= 24; st.hour = 7; if (crossed) { st.day++; g.addCoins(50, 'Daily allowance'); g.onNewDay(); }
      this.toast('🌅 Good morning! Everyone slept well.'); g.save(); this.refreshTop(); this.refreshPet();
    },
    refreshDaily() {
      const g = this.g; if (!this.dailyEl) return; const dl = g.state.daily; if (!dl) return;
      this.dailyEl.innerHTML = ''; this.dailyEl.append(h('h4', null, 'Daily tasks'), ...dl.tasks.map(t => h('div', { class: 'goal' + (t.done ? ' done' : ''), style: 'font-size:12px;margin:3px 6px' }, h('span', { class: 'ck' }, t.done ? '✓' : ''), t.label, h('span', { class: 'pg' }, `${Math.min(t.prog, t.n)}/${t.n}`))));
    },
    dynamicResolution(dt) {
      const g = this.g, s = g.settings; if (!s.dynRes) { if (this._dynScale) { this._dynScale = null; g.R.setQuality({ scale: s.scale }); } return; }
      this._dynT = (this._dynT || 0) + dt; if (this._dynT < 1.5) return; this._dynT = 0;
      let sc = this._dynScale || s.scale; if (g.fps < 40) sc = Math.max(0.4, sc - 0.1); else if (g.fps > 57) sc = Math.min(s.scale, sc + 0.05);
      if (Math.abs(sc - (this._dynScale || s.scale)) > 0.01) { this._dynScale = sc; g.R.setQuality({ scale: sc }); }
      if (s.dynFur) { const target = g.fps < 35 ? Math.max(2, Math.round(s.shells * 0.5)) : s.shells; if (target !== this._dynShells) { this._dynShells = target; for (const p of g.pets) if (p.rig && p.rig.furNodes) for (const n of p.rig.furNodes) n.userData.maxInst = Math.min(target + 1, n.userData.origInst || (n.userData.origInst = n.userData.maxInst)); } }
    },
    panCamera(dt) {
      const k = this.keys || {}; const g = this.g; if (!g.orbit) return; let dx = 0, dz = 0;
      if (k['w'] || k['arrowup']) dz -= 1; if (k['s'] || k['arrowdown']) dz += 1; if (k['a'] || k['arrowleft']) dx -= 1; if (k['d'] || k['arrowright']) dx += 1;
      if (!dx && !dz) return; if (g.mode !== 'parade') g.followSel = false;
      const sp = g.orbit.dist * dt * 0.9; const cy = Math.cos(g.orbit.yaw), sy = Math.sin(g.orbit.yaw);
      if (g.mode === 'parade') { g.orbit.target[0] += dx * sp; g.orbit.target[1] -= dz * sp; return; }
      g.orbit.target[0] += (dx * cy + dz * sy) * sp; g.orbit.target[2] += (-dx * sy + dz * cy) * sp;
    }
  });
})(window.PS);
/* Interactive cooking stage */
(function (PS) {
  'use strict';
  const h = PS.h;
  PS.UI.prototype.openCookStage = function (r) {
    const g = this.g; const ings = Object.keys(r.ing).map(k => PS.itemById('ing_' + k)); let added = 0; let stir = 0; let lastA = null; let phase = 'add';
    const pot = h('div', { class: 'pot' }, h('div', { class: 'potIn' }), h('div', { class: 'steam s1' }), h('div', { class: 'steam s2' }), h('div', { class: 'steam s3' }), h('div', { class: 'spoon' }));
    const status = h('div', { class: 'ihint', style: 'text-align:center' }, 'Click each ingredient to add it to the pot.');
    const bar = h('div', { class: 'ibar' }, h('div', { class: 'ifill' }));
    const tray = h('div', { class: 'tray' }, ...ings.map(it => { const b = h('button', { class: 'ingBtn', onclick: () => {
      if (b.disabled) return; b.disabled = true; const fly = h('div', { class: 'flyIng' }, it.icon); const br = b.getBoundingClientRect(), pr = pot.getBoundingClientRect();
      fly.style.left = br.left + br.width / 2 + 'px'; fly.style.top = br.top + 'px'; document.body.appendChild(fly);
      requestAnimationFrame(() => { fly.style.left = pr.left + pr.width / 2 + 'px'; fly.style.top = pr.top + pr.height * 0.35 + 'px'; fly.style.transform = 'translate(-50%,-50%) scale(.6) rotate(200deg)'; fly.style.opacity = '0.2'; });
      setTimeout(() => { fly.remove(); pot.classList.add('plop'); setTimeout(() => pot.classList.remove('plop'), 250); const chunk = h('span', { class: 'chunk' }, it.icon); chunk.style.left = (20 + Math.random() * 55) + '%'; chunk.style.top = (25 + Math.random() * 30) + '%'; pot.firstChild.appendChild(chunk); g.sfx('drop'); added++; bar.firstChild.style.width = (added / ings.length * 40) + '%';
        if (added >= ings.length) { phase = 'stir'; pot.classList.add('hot'); status.textContent = '🔥 Now stir! Drag in circles around the pot.'; } }, 520); } }, h('span', { style: 'font-size:28px' }, it.icon), h('span', { class: 'small' }, it.name)); return b; }));
    const steps = h('ol', { class: 'steps' }, ...r.steps.map(s => h('li', null, s)));
    const serve = h('button', { class: 'primary', disabled: 'disabled', onclick: () => { if (g.cook(r)) { this.closeModal(); this.openKitchen(); } } }, '🍽️ Serve');
    const onMove = (e) => { if (phase !== 'stir' || !(e.buttons & 1)) { lastA = null; return; } const pr = pot.getBoundingClientRect(); const a = Math.atan2(e.clientY - (pr.top + pr.height / 2), e.clientX - (pr.left + pr.width / 2)); if (lastA !== null) { let d = a - lastA; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; stir += Math.abs(d); pot.lastChild.style.transform = `rotate(${a}rad)`; pot.firstChild.style.transform = `rotate(${stir * 20}deg)`; if (Math.random() < 0.08) g.sfx('scrub'); }
      lastA = a; const k = Math.min(1, stir / (Math.PI * 2 * 4)); bar.firstChild.style.width = (40 + k * 60) + '%'; if (k >= 1 && phase === 'stir') { phase = 'done'; status.textContent = `✨ ${r.name} is ready!`; serve.disabled = false; g.sfx('cook'); pot.classList.add('done'); } };
    const stage = h('div', { class: 'cookStage', onpointermove: onMove, onpointerdown: (e) => { e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); onMove(e); } }, pot);
    this.openModal(`${r.icon} Cooking: ${r.name}`, h('div', null, stage, status, bar, h('div', { class: 'small muted', style: 'margin:8px 0 4px' }, 'Ingredients'), tray, h('div', { class: 'note' }, '⚠️ ', r.note), steps, h('div', { class: 'row2', style: 'justify-content:center' }, serve, h('button', { onclick: () => this.openKitchen() }, '← Back'))));
  };
})(window.PS);
