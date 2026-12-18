/* Hollow Paws — v1.1 UI: hub, achievements, bestiary, stats, inventory, mini-map, emotes, shortcuts,
   tutorial, photo mode, benchmark, save export/import, vet upgrades/logs/encyclopedia */
(function (HP) {
  const UI = HP.ui, A = UI.A, I = UI.I, esc = HP.esc, $ = HP.$;

  /* ---------- hub ---------- */
  A.hub = () => {
    const S = HP.game.S, p = HP.game.selected();
    UI.openModal('🌙 Hollow Manor', `<div class="list">
      ${[['achievements', '🏅', 'Achievements', `${Object.keys(HP.X.meta.ach).length}/${HP.ACHIEVEMENTS.length} unlocked`],
        ['bestiary', '📕', 'Bestiary', `${Object.keys(HP.X.meta.best).length}/${HP.DATA.count()} creatures discovered`],
        ['stats', '📊', 'Statistics', 'Everything you have done at the manor'],
        ['inventory', '🎒', 'Inventory', `${Object.keys(S.inv).length} kinds of items`],
        ['petShow', '🏆', 'Midnight Pet Show', S.showDay === S.day ? 'Over for tonight' : p ? `Enter ${esc(p.name)} (once per night)` : 'Select a pet first'],
        ['fortune', '🔮', 'Crystal Ball', S.prophecyDay === S.day ? 'Dark until next night' : 'One free prophecy per night'],
        ['photo', '📸', 'Photo mode', 'Hide the UI and save a screenshot (P)'],
        ['tutorial', '🎓', 'Replay tutorial', 'The five-step introduction']
      ].map(([a, i, t, d]) => `<div class="item"><h4>${i} ${t}</h4><div class="meta">${d}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="${a}">Open</button></div></div>`).join('')}</div>`);
  };
  A.achievements = () => {
    const got = HP.X.meta.ach;
    UI.openModal(`🏅 Achievements <small style="color:var(--gold)">${Object.keys(got).length}/${HP.ACHIEVEMENTS.length}</small>`, `<div class="list">${HP.ACHIEVEMENTS.map(([id, ic, n, d]) => `<div class="item ${got[id] ? 'ok' : 'no'}"><h4>${got[id] ? ic : '🔒'} ${esc(n)}</h4><div class="meta">${esc(d)}</div>${got[id] ? `<div class="meta" style="color:var(--gold)">${new Date(got[id]).toLocaleDateString()}</div>` : ''}</div>`).join('')}</div>`);
  };
  A.bestiary = (sp) => {
    sp = sp || UI.bestSp || 'cat'; UI.bestSp = sp;
    const best = HP.X.meta.best;
    const tabs = HP.SPECIES_ORDER.map((s) => { const vs = HP.DATA.varieties(s); const n = vs.filter((v) => best[v.id]).length; return `<button class="btn small ${s === sp ? 'on' : 'ghost'}" data-a="bestiary" data-v="${s}">${HP.SPECIES[s].icon} ${n}/${vs.length}</button>`; }).join('');
    const list = HP.DATA.varieties(sp).map((v) => best[v.id] ? `<div class="item ok"><h4>${esc(v.name)}</h4><div class="meta"><span class="eyedot" style="color:${v.eye}"></span> ${esc(v.strain.name)} · ${'💀'.repeat(v.diff)} · ${HP.DIETS[v.diet]}</div><div class="meta" style="font-style:italic">${esc(v.strain.desc)}</div></div>` : `<div class="item no"><h4>❔ Undiscovered</h4><div class="meta">Adopt one to record it.</div></div>`).join('');
    UI.openModal(`📕 Bestiary — ${HP.SPECIES[sp].name} <small style="color:var(--gold)">${Object.keys(best).length}/${HP.DATA.count()}</small>`, `<div class="tabs">${tabs}</div><div class="meta" style="color:var(--gold);margin-bottom:8px">🔎 ${esc(HP.FACTS[sp])}</div><div class="list">${list}</div>`);
  };
  A.stats = () => {
    const st = HP.X.meta.stats, S = HP.game.S;
    const rows = [['🐾 Creatures adopted', st.adopted], ['🍖 Meals served', st.fed], ['🍳 Meals cooked', st.cooked], ['✋ Pets given', st.pet], ['🎾 Play sessions', st.played], ['🎪 Tricks performed', st.tricks],
      ['🚶 Night walks', st.walks], ['⛏️ Treasures dug up', st.dig], ['🩹 Times bitten', st.bitten], ['🩺 Cures', st.cured], ['👻 Ghosts', st.ghosts], ['✨ Revivals', st.revived],
      ['🏆 Pet show wins', st.showWins], ['💰 Total earned', HP.money(st.earned)], ['🏥 Best vet shift', HP.money(HP.X.meta.bestShift)], ['🔥 Current streak', S ? S.streak || 0 : 0]];
    UI.openModal('📊 Statistics', `<div class="set">${rows.map(([k, v]) => `<div class="r"><span>${k}</span><b>${v}</b></div>`).join('')}</div>`);
  };
  A.inventory = () => {
    const S = HP.game.S;
    const rows = Object.entries(S.inv).map(([k, n]) => { if (k.startsWith('meal:')) { const r = HP.RECIPES.find((x) => 'meal:' + x.id === k); return r ? `<div class="item"><h4>🍲 ${esc(r.name)}</h4><div class="meta">Home-made · ×${n}</div></div>` : ''; } const it = HP.ITEMS[k]; return it ? `<div class="item"><h4>${it.icon} ${esc(it.name)}</h4><div class="meta">${it.cat} · ×${n}</div></div>` : ''; }).join('');
    UI.openModal('🎒 Inventory', `<div class="list">${rows || '<div class="empty">Empty.</div>'}</div>`);
  };
  A.petShow = () => { UI.closeModal(); HP.X.petShow(HP.game.selected()); };
  A.fortune = () => { UI.closeModal(); HP.X.prophecy(); };
  A.about = () => UI.openModal('🕯️ About Hollow Paws', `<div style="font-size:14px;line-height:1.6"><p><b>Hollow Paws — ${HP.RELEASE}</b> — a scary pet simulator. ${HP.DATA.count()} creatures across ${HP.SPECIES_ORDER.length} species, ${HP.RECIPES.length} recipes, ${Object.keys(HP.ITEMS).length} store items, ${Object.keys(HP.STORIES).length} stories, ${HP.CONDITIONS.length} vet conditions and ${HP.ACHIEVEMENTS.length} achievements.</p><p>Every model, texture and sound is generated procedurally in your browser. 3D by three.js.</p><p>Recipes are inspired by commonly recommended homemade-diet ingredients but are part of a game — ask a vet before changing a real pet’s diet.</p></div>`);
  A.overview = () => { UI.freeCam = true; HP.gfx.focus(new THREE.Vector3(0, 0.6, 2), 22); HP.gfx.cam.pitch = 0.6; };
  A.mute = () => { HP.audio.unlock(); HP.audio.vol.muted = !HP.audio.vol.muted; HP.audio.apply(); UI.refreshTop(); };
  A.listSort = () => { const o = ['none', 'name', 'need', 'species']; UI.listSort = o[(o.indexOf(UI.listSort) + 1) % o.length]; UI.refresh(); };
  A.waterAll = () => HP.X.waterAll();
  const cycle = (d) => { const P = HP.game.S.pets; if (!P.length) return; const i = P.findIndex((p) => p.id === HP.game.sel); HP.game.select(P[(i + d + P.length) % P.length].id); UI.freeCam = false; };
  A.prevPet = () => cycle(-1); A.nextPet = () => cycle(1);
  A.adoptDiff = (d) => { UI.adoptDiff = +d; UI.openAdopt(); };
  A.adoptRandom = () => { const vs = HP.DATA.varieties(UI.adoptSp); A.doAdopt(vs[Math.floor(Math.random() * vs.length)].id); };
  A.cook3 = (id) => UI.cook(id, 3);
  I.adoptSort = (v) => { UI.adoptSort = v; UI.openAdopt(); };
  I.storeSearch = (v) => { UI.storeQ = v; clearTimeout(UI._ss); UI._ss = setTimeout(() => { UI.openStore(); const s = $('[data-i=storeSearch]'); if (s) { s.focus(); s.setSelectionRange(v.length, v.length); } }, 250); };
  I.grade = (v) => HP.gfx.setOpt('grade', v);
  I.setHour = (v) => { HP.game.S.hour = +v; UI.refreshTop(); };
  const baseVol = I.vol;
  I.vol = (v, el) => { baseVol(v, el); if (el.dataset.k === 'music') HP.audio.music(+v > 0 ? true : false); };

  /* ---------- sandbox ---------- */
  A.skipNight = () => { const S = HP.game.S; S.hour = 23.99; HP.game.update(0.2, 0); UI.toast('⏭️ Time lurches forward…'); };
  A.healAll = () => { HP.game.S.pets.forEach((p) => { HP.Pet.STATS.forEach((k) => { if (k !== 'bond') p.s[k] = 100; }); p.ill = null; if (p.ghost) { p.ghost = false; const e = HP.game.ents.get(p.id); if (e) e.rebuild(); } }); UI.toast('💚 All creatures healed and restored.', 'good'); UI.refresh(); };
  A.spawnPack = () => { for (let i = 0; i < 5; i++) A.spawnRandom(); };
  A.cloneSel = () => { const p = HP.game.selected(); if (!p) return; const c = HP.game.adopt(p.sp, p.vid, { free: true, name: p.name + ' II' }); if (c) { c.acc = p.acc; c.traits = (p.traits || []).slice(); const e = HP.game.ents.get(c.id); if (e) e.rebuild(); UI.toast(`🧬 ${c.name} stitched together in the cellar.`, 'good'); } };

  /* ---------- vet ---------- */
  A.vetHint = () => HP.vet.hint();
  A.vetUpgrades = () => {
    const up = HP.game.S.vet.up || {};
    UI.openModal('🔧 Clinic upgrades', `<div class="list">${Object.entries(HP.VET_UPGRADES).map(([k, U]) => `<div class="item ${up[k] ? 'ok' : ''}"><h4>${U.icon} ${esc(U.name)}</h4><div class="meta">${esc(U.desc)}</div><div class="row"><span class="price">${HP.money(U.price)}</span><span class="grow"></span>${up[k] ? '<span class="tag good">installed</span>' : `<button class="btn small" data-a="buyUpgrade" data-v="${k}">Buy</button>`}</div></div>`).join('')}</div>`);
  };
  A.buyUpgrade = (k) => { HP.vet.buyUpgrade(k); A.vetUpgrades(); UI.refreshTop(); };
  A.vetLog = () => { const L = HP.game.S.vet.log || []; UI.openModal('📋 Recent cases', `<div class="log" style="max-height:none">${L.map((c) => `<div>${c.ok ? '✅' : '❌'} Shift ${c.night}: <b>${esc(c.n)}</b> (${esc(c.v)}) — ${esc(c.cond)}</div>`).join('') || 'No cases yet.'}</div>`); };
  A.vetBook = () => {
    const seen = HP.game.S.vet.seen || {};
    UI.openModal(`📘 Conditions <small style="color:var(--gold)">${Object.keys(seen).length}/${HP.CONDITIONS.length} documented</small>`, `<div class="list">${HP.CONDITIONS.map((c) => seen[c.id] ? `<div class="item ok"><h4>${esc(c.name)}</h4><div class="meta">${esc(c.sym)}</div><div class="meta">Key tests: ${Object.keys(c.res).map((k) => HP.TESTS[k].icon + ' ' + HP.TESTS[k].name).join(', ')}</div><div class="meta" style="color:var(--good)">Treatment: ${esc(HP.TREATMENTS[c.treat].name)}</div></div>` : `<div class="item no"><h4>🔒 ???</h4><div class="meta">Diagnose it correctly to document it.</div></div>`).join('')}</div>`);
  };

  /* ---------- save export / import ---------- */
  A.exportSave = () => {
    const S = HP.game.S; if (!S) return; HP.game.save();
    const blob = new Blob([JSON.stringify({ hollowPaws: 1, save: S, meta: HP.X.meta })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `hollow-paws-${S.mode}-night${S.day}.json`; document.body.appendChild(a); a.click(); a.remove();
    UI.toast('⬇️ Save exported.', 'good');
  };
  A.importSave = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then((t) => { try { const d = JSON.parse(t); if (!d.hollowPaws || !d.save || !d.save.mode) throw new Error('not a Hollow Paws save'); HP.store.set(HP.game.key(d.save.mode), d.save); if (d.meta) { HP.store.set('hp_meta', d.meta); HP.X.loadMeta(); } UI.closeModal(); if (HP.game.S) HP.game.exitToMenu(); HP.game.start(d.save.mode, false); UI.toast('⬆️ Save imported.', 'good'); } catch (e) { UI.toast('Import failed: ' + e.message, 'bad'); } }); };
    inp.click();
  };

  /* ---------- benchmark ---------- */
  A.benchmark = () => {
    UI.closeModal(); UI.toast('⏱️ Benchmarking for 4 seconds…');
    let n = 0; const t0 = performance.now();
    const tick = () => { n++; if (performance.now() - t0 < 4000) requestAnimationFrame(tick); else { const fps = n / 4; const order = HP.gfx.ORDER; const cur = order.indexOf(HP.gfx.settings.preset); const rec = fps > 75 ? Math.min(order.length - 1, cur + 1) : fps < 28 ? Math.max(0, cur - 1) : cur; UI.openModal('⏱️ Benchmark', `<div class="letter"><h3>${Math.round(fps)} FPS</h3>on ${HP.gfx.PRESETS[order[cur]].label}. Recommended: <b>${HP.gfx.PRESETS[order[rec]].label}</b></div><div style="margin-top:10px;display:flex;gap:8px"><span class="grow"></span>${rec !== cur ? `<button class="btn" data-a="preset" data-v="${order[rec]}">Use recommended</button>` : ''}<button class="btn ghost" data-a="closeModal">OK</button></div>`); } };
    requestAnimationFrame(tick);
  };

  /* ---------- photo mode ---------- */
  A.photo = () => {
    UI.closeModal();
    const ui = $('#ui'), lab = $('#labels'); ui.style.visibility = 'hidden'; lab.style.visibility = 'hidden';
    if (HP.X.ring) HP.X.ring.visible = false;
    setTimeout(() => {
      try {
        HP.gfx.render();
        const url = HP.gfx.renderer.domElement.toDataURL('image/png');
        const a = document.createElement('a'); a.href = url; a.download = `hollow-paws-${Date.now()}.png`; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { console.warn(e); }
      ui.style.visibility = ''; lab.style.visibility = '';
      UI.toast('📸 Photo saved.', 'good');
    }, 80);
  };

  /* ---------- emotes ---------- */
  UI.emotes = [];
  UI.emote = (petId, icon) => {
    const box = $('#labels'); if (!box) return;
    const d = document.createElement('div'); d.className = 'emote'; d.textContent = icon; box.appendChild(d);
    UI.emotes.push({ d, id: petId, t: 0 });
  };
  const baseUpdate = UI.update.bind(UI);
  let sleepT = 0;
  UI.update = function (dt) {
    baseUpdate(dt);
    const cam = HP.gfx.camera, w = window.innerWidth, h = window.innerHeight, v = new THREE.Vector3();
    UI.emotes = UI.emotes.filter((E) => {
      E.t += dt; const e = HP.game.ents.get(E.id);
      if (!e || !e.obj || E.t > 1.8 || !HP.game.running || HP.vet.active) { E.d.remove(); return false; }
      v.copy(e.obj.position); v.y += e.height * 1.25 + 0.15 + E.t * Math.max(0.2, e.height * 0.6); v.project(cam);
      if (v.z > 1) { E.d.style.display = 'none'; return true; }
      E.d.style.display = ''; E.d.style.left = ((v.x + 1) / 2 * w) + 'px'; E.d.style.top = ((1 - v.y) / 2 * h) + 'px'; E.d.style.opacity = String(1 - E.t / 1.8);
      return true;
    });
    sleepT -= dt;
    if (sleepT < 0 && HP.game.running && HP.game.S) { sleepT = 2.2; HP.game.S.pets.forEach((p) => { if (p.sleeping && !p.ghost) UI.emote(p.id, '💤'); else if (p.ill && Math.random() < 0.3) UI.emote(p.id, '🤢'); }); }
    UI.minimap(dt);
  };

  /* ---------- mini-map ---------- */
  UI.minimap = function () {
    let c = $('#minimap');
    const show = HP.game.running && HP.game.S && HP.game.S.mode !== 'vet' && !HP.vet.active && HP.gfx.q.minimap;
    if (!c) { c = document.createElement('canvas'); c.id = 'minimap'; c.width = c.height = 140; $('#ui').appendChild(c); c.addEventListener('click', (e) => { const r = c.getBoundingClientRect(); const mx = (e.clientX - r.left) / r.width * 140, my = (e.clientY - r.top) / r.height * 140; let best = null, bd = 12; HP.game.ents.forEach((en, id) => { const p = UI.mmPos(en.pos.x, en.pos.z); const d = Math.hypot(p[0] - mx, p[1] - my); if (d < bd) { bd = d; best = id; } }); if (best) { HP.game.select(best); UI.freeCam = false; } }); }
    c.hidden = !show; if (!show) return;
    const x = c.getContext('2d');
    x.clearRect(0, 0, 140, 140); x.fillStyle = 'rgba(10,6,10,0.75)'; x.fillRect(0, 0, 140, 140);
    x.strokeStyle = 'rgba(255,80,90,0.5)'; const a = UI.mmPos(-16, -14), b = UI.mmPos(16, 15.5); x.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    x.fillStyle = '#3a3438'; const tk = UI.mmPos(-7, -6); x.fillRect(tk[0] - 5, tk[1] - 3, 10, 6);
    x.fillStyle = '#5a1018'; const bd = UI.mmPos(-2.5, -7); x.fillRect(bd[0] - 3, bd[1] - 4, 6, 8);
    x.fillStyle = '#4a3a2a'; const hs = UI.mmPos(0, -24); x.fillRect(hs[0] - 30, hs[1] - 12, 60, 18);
    HP.game.ents.forEach((en, id) => { const p = UI.mmPos(en.pos.x, en.pos.z); x.fillStyle = id === HP.game.sel ? '#ff3a4a' : en.pet.ghost ? '#7fe3ff' : en.pet.ill ? '#c9ff1a' : '#e9dfc9'; x.beginPath(); x.arc(p[0], p[1], id === HP.game.sel ? 4 : 2.6, 0, 7); x.fill(); });
    const cp = HP.gfx.camera.position, cc = UI.mmPos(cp.x, cp.z); x.fillStyle = '#ffd060'; x.fillRect(cc[0] - 2, cc[1] - 2, 4, 4);
  };
  UI.mmPos = (wx, wz) => [70 + wx * 3.2, 70 + (wz - 2) * 3.2];

  /* ---------- save flash ---------- */
  UI.savedFlash = () => { let d = $('#savedot'); if (!d) { d = document.createElement('div'); d.id = 'savedot'; d.textContent = '💾 saved'; $('#ui').appendChild(d); } d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); };

  /* ---------- tutorial ---------- */
  const TUT = [['Welcome to Hollow Manor', 'Drag to orbit the camera, scroll or pinch to zoom. Tap a creature to select it.'], ['Keep them alive', 'The bars show Hunger, Thirst, Happiness, Energy, Hygiene, Health and Bond. 💀 skulls show how hard a creature is to keep.'],
    ['Diet matters', 'Every creature has a diet. Food that suits it is marked green. Wrong food makes it miserable — or sick.'], ['Store & Kitchen', '🛒 buys food, toys, medicine and accessories. 🍳 turns ingredients into home-made meals with big boosts.'],
    ['Things go wrong at night', 'Sick pets need tonics or the 🩺 vet. At zero health they become ghosts. Blood Moons come every 7th night. Press H for shortcuts.']];
  A.tutorial = (step) => {
    step = +(step || 0);
    if (step >= TUT.length) { UI.closeModal(); HP.X.meta.tut.done = 1; HP.X.saveMeta(); return; }
    UI.openModal(`🎓 ${step + 1}/${TUT.length}`, `<div class="letter"><h3>${TUT[step][0]}</h3>${TUT[step][1]}</div><div style="margin-top:12px;display:flex;gap:8px"><button class="btn ghost" data-a="tutorial" data-v="99">Skip</button><span class="grow"></span><button class="btn big" data-a="tutorial" data-v="${step + 1}">${step + 1 < TUT.length ? 'Next →' : 'Begin'}</button></div>`);
  };
  const baseEnter = UI.enterGame.bind(UI);
  UI.enterGame = function () { baseEnter(); if (!HP.X.meta.tut.done && HP.game.S.mode !== 'vet') setTimeout(() => { if (!UI.modalKind) A.tutorial(0); }, 400); };

  /* ---------- help: add shortcuts ---------- */
  const baseHelp = UI.help.bind(UI);
  UI.help = function () { baseHelp(); $('#mbody').insertAdjacentHTML('beforeend', `<h5>Keyboard shortcuts</h5><div class="set" style="font-size:13px">${[['F', 'Feed'], ['W', 'Water'], ['E', 'Pet'], ['G', 'Groom / clean'], ['Z', 'Sleep / wake'], ['T', 'Tricks'], ['K', 'Kitchen'], ['B', 'Store'], ['A', 'Adopt'], ['Tab / Shift+Tab', 'Next / previous pet'], ['O', 'Yard overview'], ['C', 'Call pet'], ['P', 'Photo mode'], ['M', 'Mute'], ['Esc', 'Close window'], ['H', 'This help']].map(([k, d]) => `<div class="r"><span>${d}</span><b class="kbd">${k}</b></div>`).join('')}</div><p style="font-size:13px">Double-tap / double-click a creature to zoom right in.</p>`); };

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { if (UI.modalKind && UI.modalKind !== 'locked') UI.closeModal(); return; }
    if (!HP.game.running || !HP.game.S || HP.game.S.mode === 'vet' || HP.vet.active) return;
    if (UI.modalKind) return;
    const k = e.key.toLowerCase();
    const map = { f: () => A.pick('feed'), w: () => A.act('water'), e: () => A.act('pet'), g: () => A.pick('groom'), z: () => A.act('sleep'), t: () => A.pick('trick'), k: () => A.kitchen(), b: () => A.store(), a: () => A.adopt(), o: () => A.overview(), c: () => A.act('call'), p: () => A.photo(), m: () => A.mute(), h: () => A.help() };
    if (k === 'tab') { e.preventDefault(); cycle(e.shiftKey ? -1 : 1); return; }
    if (map[k]) { e.preventDefault(); HP.audio && HP.audio.unlock(); map[k](); }
  });

  /* ---------- styles for new UI ---------- */
  const css = document.createElement('style');
  css.textContent = `
    #hud, #menu, #modal, #toasts { zoom: var(--ui-scale, 1); }
    .emote { position:absolute; transform:translate(-50%,-100%); font-size:22px; pointer-events:none; text-shadow:0 0 8px #000; }
    #minimap { position:absolute; left:10px; bottom:170px; width:140px; height:140px; border:1px solid var(--line); border-radius:12px; cursor:pointer; }
    #savedot { position:absolute; right:12px; top:52px; font-size:11px; color:var(--good); opacity:0; pointer-events:none; }
    #savedot.on { animation: sv 1.6s ease-out; }
    @keyframes sv { 10% { opacity: .9; } 100% { opacity: 0; } }
    .pcard.urgent { animation: urg 1s infinite; }
    @keyframes urg { 50% { border-color: var(--bad); box-shadow: 0 0 12px rgba(255,60,70,.6); } }
    .xprow { display:flex; align-items:center; gap:8px; margin-top:6px; flex-wrap:wrap; }
    .xprow .lvl { font-size:12px; color:var(--gold); font-weight:700; }
    .xp { flex:1; min-width:80px; height:5px; background:rgba(255,255,255,.08); border-radius:4px; overflow:hidden; }
    .xp i { display:block; height:100%; background:linear-gradient(90deg,#8a6a2a,#ffd060); }
    .traits .tag { font-size:11px; }
    .kbd { font-family: monospace; background: rgba(255,255,255,.08); padding: 1px 6px; border-radius: 5px; }
    .flicker { animation: flick 6s infinite; }
    @keyframes flick { 0%,100% { opacity:1 } 92% { opacity:1 } 93% { opacity:.4 } 94% { opacity:1 } 96% { opacity:.7 } 97% { opacity:1 } }
    @media (max-width: 820px) { #minimap { bottom: auto; left: auto; right: 8px; top: 124px; width: 96px; height: 96px; } #savedot { top: 118px; } }
  `;
  document.head.appendChild(css);
})(window.HP);
