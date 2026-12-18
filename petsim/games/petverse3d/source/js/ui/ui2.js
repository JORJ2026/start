/* PetVerse 3D v2 — UI additions: interaction bar, hands-on cooking mini-game, progress (quests / achievements /
 * journal / stats / vet encyclopedia), help, photo mode, settings handlers, store helpers. */
(function () {
  const UI = PS.UI, G = PS.Game, D = PS.data;
  const $ = s => document.querySelector(s);
  const X = () => UI._x;

  /* ---------------- interaction bar ---------------- */
  UI.interactBar = function (S, tick) {
    let el = $('#interactBar');
    if (!el) { el = document.createElement('div'); el.id = 'interactBar'; document.getElementById('app').appendChild(el); }
    if (!S) { el.classList.add('hidden'); document.body.classList.remove('interacting'); return; }
    document.body.classList.add('interacting');
    el.classList.remove('hidden');
    const pct = Math.round(Math.min(1, S.prog || 0) * 100);
    if (tick && el.dataset.k === S.kind + (S.title || '')) {
      el.querySelector('.ib-fill').style.width = pct + '%'; el.querySelector('.ib-hint').textContent = S.hint || '';
      const cue = el.querySelector('.cue-m'); if (cue) cue.style.left = (S.cuePos || 0) * 100 + '%';
      const d = el.querySelector('[data-act=iaDone]'); if (d) d.disabled = !(S.canEarly || pct >= 100);
      return;
    }
    el.dataset.k = S.kind + (S.title || '');
    el.innerHTML = `<div class="ib-t">${S.title || ''}</div><div class="ib-hint">${S.hint || ''}</div>
      <div class="ib-bar"><i class="ib-fill" style="width:${pct}%"></i></div>
      ${S.cue ? '<div class="cue"><div class="cue-z"></div><div class="cue-m"></div></div>' : ''}
      <div class="ib-btns">${S.canEarly ? '<button class="primary" data-act="iaDone">✓ Done</button>' : ''}<button class="ghost" data-act="iaCancel">✕ Cancel</button></div>`;
  };

  /* ---------------- cooking mini-game ---------------- */
  UI.cookGame = function (rid) {
    const r = D.RECIPES.find(x => x.id === rid); if (!r || !G.canCook(r)) return;
    const ing = Object.keys(r.ing).map(id => D.ITEM[id]);
    X().openModal('cook', `<h2>${r.icon} Cooking: ${X().esc(r.name)}</h2><p class="dim" id="cookHint"></p><canvas id="cookCv" width="720" height="380"></canvas><div class="btnrow"><button class="ghost" data-act="cookQuit">Stop cooking</button></div>`, true);
    const cv = $('#cookCv'), g = cv.getContext('2d');
    const pot = { x: 520, y: 230, r: 95 };
    const items = ing.map((it, i) => ({ it, x: 70 + (i % 3) * 110, y: 80 + Math.floor(i / 3) * 110, hx: 70 + (i % 3) * 110, hy: 80 + Math.floor(i / 3) * 110, inPot: false, chops: 0 }));
    let stage = 0, drag = null, stir = 0, lastAng = null, chopTarget = items.find(x => !x.it.id.match(/oil|calcium|taurine|gelatin|water|pb|yogurt|pumpkin/)) || items[0], chopN = 0, knife = 0, t = 0, steam = [], done = false;
    const STAGES = ['Drag every ingredient into the pot.', `Chop the ${chopTarget.it.name}: click the board quickly 8 times!`, 'Stir: drag around inside the pot in circles.', 'Click the pot to serve onto plates!'];
    const hint = () => { const h = $('#cookHint'); if (h) h.textContent = `Step ${stage + 1}/4 — ${STAGES[stage]}`; };
    hint();
    const pos = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * cv.width / b.width, y: (e.clientY - b.top) * cv.height / b.height }; };
    cv.onpointerdown = e => { const p = pos(e);
      if (stage === 0) { for (const it of items) if (!it.inPot && Math.hypot(p.x - it.x, p.y - it.y) < 40) { drag = it; break; } }
      else if (stage === 1) { if (p.x < 380) { chopN++; knife = 1; PS.Audio && PS.Audio.click(); if (chopN >= 8) { stage = 2; hint(); } } }
      else if (stage === 2) { lastAng = Math.atan2(p.y - pot.y, p.x - pot.x); drag = 'stir'; }
      else if (stage === 3 && Math.hypot(p.x - pot.x, p.y - pot.y) < pot.r) { done = true; finish(); } };
    cv.onpointermove = e => { const p = pos(e);
      if (drag && drag !== 'stir') { drag.x = p.x; drag.y = p.y; }
      if (drag === 'stir' && Math.hypot(p.x - pot.x, p.y - pot.y) < pot.r * 1.1) { const a = Math.atan2(p.y - pot.y, p.x - pot.x); let d = a - lastAng; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; stir += Math.abs(d); lastAng = a; if (Math.random() < .3) steam.push({ x: pot.x + (Math.random() - .5) * 80, y: pot.y - 30, a: 1 }); if (stir > Math.PI * 2 * 4) { stage = 3; hint(); drag = null; } } };
    cv.onpointerup = () => { if (drag && drag !== 'stir') { if (Math.hypot(drag.x - pot.x, drag.y - pot.y) < pot.r) { drag.inPot = true; PS.Audio && PS.Audio.click(); if (items.every(x => x.inPot)) { stage = 1; hint(); } } else { drag.x = drag.hx; drag.y = drag.hy; } } drag = null; };
    function finish() { G.cook(rid); PS.Audio && PS.Audio.chime(); setTimeout(() => { if (X().modalKind() === 'cook') { X().openModal('kitchen', X().kitchenHTML(), true); } UI.refreshHUD(); }, 900); }
    function frame() {
      if (!document.body.contains(cv)) return; requestAnimationFrame(frame); t += .016;
      g.clearRect(0, 0, cv.width, cv.height);
      // counter
      const grd = g.createLinearGradient(0, 0, 0, cv.height); grd.addColorStop(0, '#3a2e28'); grd.addColorStop(1, '#2a201c'); g.fillStyle = grd; g.fillRect(0, 0, cv.width, cv.height);
      // board
      g.fillStyle = '#c8975a'; g.fillRect(20, 240, 340, 120); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(30, 252, 320, 4);
      // stove ring + pot
      g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(pot.x, pot.y + 18, pot.r + 22, 0, 7); g.fill();
      g.strokeStyle = stage >= 2 ? `rgba(255,${120 + Math.sin(t * 8) * 40},40,.9)` : '#444'; g.lineWidth = 6; g.beginPath(); g.arc(pot.x, pot.y + 18, pot.r + 14, 0, 7); g.stroke();
      g.fillStyle = '#9aa3ad'; g.beginPath(); g.ellipse(pot.x, pot.y, pot.r, pot.r * .55, 0, 0, 7); g.fill();
      g.fillStyle = stage >= 2 ? '#c88a4a' : '#5a6068'; g.beginPath(); g.ellipse(pot.x, pot.y + 4, pot.r * .86, pot.r * .44, 0, 0, 7); g.fill();
      g.font = '34px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      items.filter(x => x.inPot).forEach((x, i) => { const a = t * (stage === 2 && drag === 'stir' ? 3 : .4) + i * 1.7; g.fillText(x.it.icon, pot.x + Math.cos(a) * 45, pot.y + 4 + Math.sin(a) * 20); });
      // chopping
      if (stage === 1) { const n = Math.min(8, chopN); for (let k = 0; k <= n; k++) { g.save(); g.translate(90 + k * 30, 300); g.rotate((k % 2 ? .2 : -.2)); g.font = `${Math.max(14, 40 - n * 3)}px serif`; g.fillText(chopTarget.it.icon, 0, 0); g.restore(); }
        knife *= .85; g.save(); g.translate(250, 260 + knife * 40); g.rotate(-.5); g.fillStyle = '#d8dce2'; g.fillRect(-10, -60, 22, 70); g.fillStyle = '#3a2a1a'; g.fillRect(-8, -95, 18, 38); g.restore(); }
      // shelf items
      items.forEach(x => { if (x.inPot) return; g.font = '42px serif'; g.fillText(x.it.icon, x.x, x.y); g.font = '11px sans-serif'; g.fillStyle = '#e8e0d8'; g.fillText(x.it.name.slice(0, 18), x.x, x.y + 32); });
      // stir spoon
      if (stage === 2) { const a = lastAng == null ? t : lastAng; g.strokeStyle = '#d8b080'; g.lineWidth = 8; g.beginPath(); g.moveTo(pot.x + Math.cos(a) * 50, pot.y + Math.sin(a) * 26); g.lineTo(pot.x + Math.cos(a) * 50 + 30, pot.y + Math.sin(a) * 26 - 110); g.stroke();
        g.fillStyle = '#fff'; g.font = '13px sans-serif'; g.fillText(`Stirred ${Math.min(4, stir / (Math.PI * 2)).toFixed(1)} / 4 turns`, pot.x, pot.y + pot.r + 40); }
      steam.forEach(s => { s.y -= 1.2; s.a -= .012; g.fillStyle = `rgba(255,255,255,${Math.max(0, s.a) * .35})`; g.beginPath(); g.arc(s.x + Math.sin(s.y * .05) * 6, s.y, 10, 0, 7); g.fill(); }); steam = steam.filter(s => s.a > 0);
      if (stage === 3) { g.font = 'bold 20px sans-serif'; g.fillStyle = '#ffd080'; g.fillText(done ? '✨ Served! ✨' : '👆 Click the pot to serve', pot.x, 40); if (done) { g.font = '60px serif'; g.fillText(r.icon, 190, 140); } }
    }
    frame();
  };

  /* ---------------- progress modal ---------------- */
  let ptab = 'quests';
  function progressHTML() {
    G.ensure(); const s = G.s;
    const tabs = [['quests', '📋 Daily quests'], ['ach', '🏆 Achievements'], ['log', '📓 Journal'], ['stats', '📊 Stats'], ['ency', '🩺 Vet encyclopedia']].map(([k, l]) => `<button class="tab ${ptab === k ? 'on' : ''}" data-act="ptab" data-id="${k}">${l}</button>`).join('');
    let body = '';
    if (ptab === 'quests') body = `<p class="dim">New quests every in-game day. Rewards go straight to your wallet.</p>` + (s.quests ? s.quests.list.map(q => `<div class="quest ${q.done ? 'done' : ''}"><b>${q.done ? '✅' : '⬜'} ${q.text}</b><div class="bar"><i style="width:${q.have / q.n * 100}%"></i></div><em>${q.have}/${q.n} · 🪙${q.reward}</em></div>`).join('') : '');
    if (ptab === 'ach') { const got = Object.keys(s.ach).length; body = `<p class="dim">${got}/${D.ACHIEVEMENTS.length} unlocked</p><div class="achgrid">${D.ACHIEVEMENTS.map(([id, ic, n, d]) => `<div class="ach ${s.ach[id] ? 'on' : ''}"><span>${s.ach[id] ? ic : '🔒'}</span><b>${n}</b><small>${d}${s.ach[id] ? ` · day ${s.ach[id]}` : ''}</small></div>`).join('')}</div>`; }
    if (ptab === 'log') body = `<div class="log">${s.log.map(l => `<div><span class="dim">Day ${l.d} ${String(l.h).padStart(2, '0')}:00</span> ${l.m}</div>`).join('') || '<p class="dim">Nothing yet.</p>'}</div>`;
    if (ptab === 'stats') { const st = s.stats; const rows = [['🐾 Pets now', G.pets.length], ['🏠 Pets adopted', st.adopted], ['🍖 Meals served', st.fed], ['🎾 Play sessions', st.played], ['🤚 Pets & cuddles', st.petted], ['🧼 Cleanings', st.cleaned], ['🍳 Recipes cooked', st.cooked], ['🎓 Tricks learned', st.tricks], ['🚶 Walks', st.walks], ['🍬 Treats', st.treats], ['💩 Messes scooped', st.messes], ['🎂 Birthdays', st.birthdays], ['🏥 Vet visits', st.vets], ['🩺 Clinic cases', `${s.vet.correct}/${s.vet.cases}`], ['📋 Quests done', st.quests], ['📅 Day', G.day]];
      body = `<div class="stats">${rows.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`; }
    if (ptab === 'ency') { const seen = s.vet.seen || []; body = `<p class="dim">Conditions you have diagnosed in the clinic: ${seen.length}/${D.DISEASES.length}</p>` + D.DISEASES.map(d => seen.includes(d.id) ? `<div class="ency"><b>${d.name}</b> <span class="dim sm">${d.sp.map(x => D.SPECIES[x] ? D.SPECIES[x].icon : '').join('')}</span><div class="sm">Signs: ${X().esc(d.c)}</div><div class="sm">Key tests: ${Object.keys(d.f).map(k => (D.VET_TOOLS.find(t => t.id === k) || {}).name).join(', ')} · Treatment: <b>${D.VET_TX[d.tx]}</b></div></div>` : `<div class="ency lock">🔒 ???</div>`).join(''); }
    return `<h2>🏆 Progress</h2><div class="tabs">${tabs}</div>${body}`;
  }
  function helpHTML() {
    return `<h2>❓ How to play PetVerse 3D</h2>
      <h4>Hands-on care</h4><p>Every care action is something you do yourself in 3D — a tool follows your mouse/finger:</p>
      <ul class="help"><li>🍖 <b>Feed</b> — pick a food, then tip the bag over the bowl (click-hold) to pour. Fish: shake flakes over the water. Snakes: offer prey with tongs.</li>
      <li>💧 <b>Water</b> — pour from the jug into the water bowl.</li><li>🤚 <b>Pet</b> — click-drag your hand over the fur; they close their eyes and lean in.</li>
      <li>🪮 <b>Brush</b> — drag the brush along the coat; loose fur flies off.</li><li>🛁 <b>Bath</b> — scrub with the soapy sponge, then rinse every bubble off with the shower. They shake dry!</li>
      <li>🧹 <b>Litter / bedding / muck-out</b> — click each dirty clump to scoop it. Tanks: wipe the algae off the glass. Chinchillas: pour a dust bath and watch them roll. Pigs: make a mud wallow.</li>
      <li>🎾 <b>Play</b> — dogs & friends play fetch: drag and release to throw, they bring it back. Others chase a feather wand you wiggle.</li>
      <li>🍬 <b>Treats & 💊 medicine</b> — hold your hand low; when they come close, click to give it.</li><li>🎓 <b>Train</b> — lure with a treat and click when the marker is in the green zone.</li>
      <li>🚶 <b>Walk</b> — lead them around on a leash with your hand.</li><li>🍳 <b>Cook</b> — drag ingredients into the pot, chop, stir, serve.</li><li>💩 Click messes in the yard to scoop them.</li></ul>
      <h4>Camera & shortcuts</h4><p>Drag = orbit · right/shift-drag = pan · scroll/pinch = zoom · click pet = select · double-click ground = send selected pet there.<br><kbd>Space</kbd> pause · <kbd>1–4</kbd> speed · <kbd>Tab</kbd> next pet · <kbd>F</kbd> follow · <kbd>P</kbd> photo mode · <kbd>Esc</kbd> cancel / close · <kbd>?</kbd> help</p>
      <h4>Tips</h4><ul class="help"><li>Each pet has a personality trait, a favourite food and a trust level.</li><li>Seasons change every 7 days; rain makes pets muddy, summer makes them thirsty.</li><li>Daily quests and achievements earn coins in story mode.</li></ul>
      <button class="primary" data-act="close">Let's go!</button>`;
  }
  /* ---------------- photo mode ---------------- */
  UI.photoMode = function (on) {
    document.body.classList.toggle('photo', on);
    let el = $('#photoBar'); if (!el) { el = document.createElement('div'); el.id = 'photoBar'; el.innerHTML = '<button class="primary" data-act="snap">📸 Capture</button><button data-act="photoExit">Exit photo mode</button><span class="dim sm">Orbit & zoom to frame your shot</span>'; document.getElementById('app').appendChild(el); }
    el.classList.toggle('hidden', !on);
  };
  function snap() {
    const W = PS.World; W.renderer.render(W.scene, W.camera);
    const url = W.renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a'); a.href = url; a.download = 'PetVerse3D-photo-day' + G.day + '.png'; document.body.appendChild(a); a.click(); a.remove();
    const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 400);
    G.ensure(); G.s.stats.photos++;
  }

  /* ---------------- click / input extensions ---------------- */
  UI.ext = function (act, id, t) {
    const p = G.sel(), st = X().storeState();
    switch (act) {
      case 'buy10': G.buy(id, 10); X().rerenderStore(); return true;
      case 'surprise': { const sps = D.SPECIES_ORDER; const sp = sps[Math.floor(Math.random() * sps.length)]; const b = D.BREEDS[sp][Math.floor(Math.random() * D.BREEDS[sp].length)]; st.sp = sp; st.breed = b.id; st.q = ''; X().rerenderStore(); return true; }
      case 'gopick': { const sp = id.split('_')[0]; st.sp = sp; st.breed = id; st.q = ''; st.gq = ''; X().rerenderStore(); return true; }
      case 'dice': { const i = $('#adoptName'); if (i) i.value = G.randomName(id); return true; }
      case 'sell': G.sell(id, false); $('#modalBody').innerHTML = X().bagHTML(); return true;
      case 'sellAll': G.sell(id, true); $('#modalBody').innerHTML = X().bagHTML(); return true;
      case 'cookable': UI.cookableOnly = t.checked; $('#modalBody').innerHTML = X().kitchenHTML(); return true;
      case 'cookQuit': X().openModal('kitchen', X().kitchenHTML(), true); return true;
      case 'careAll': G.careAll(); return true;
      case 'progress': X().openModal('progress', progressHTML(), true); return true;
      case 'ptab': ptab = id; $('#modalBody').innerHTML = progressHTML(); return true;
      case 'help': X().openModal('help', helpHTML(), true); return true;
      case 'photo': X().closeModal(); UI.photoMode(true); return true;
      case 'photoExit': UI.photoMode(false); return true;
      case 'snap': snap(); return true;
      case 'exportSave': G.exportSave(); return true;
      case 's_dynRes': case 's_mute': case 's_invertY': case 's_weatherOn': case 's_alerts': G.settings[act.slice(2)] = t.checked; G.saveSettings(); PS.Audio && PS.Audio.applyVolume(); return true;
    }
    return false;
  };
  UI.extInput = function (k, v, e) {
    const st = X().storeState();
    if (k === 'gq') { st.gq = v; X().rerenderStore(); }
    if (k === 'adiff') { st.diff = +v; X().rerenderStore(); }
    if (k === 'ssort') { st.sort = v; X().rerenderStore(); }
    if (['s_vol', 's_sfx', 's_amb', 's_dayLen', 's_uiScale', 's_sens', 's_fpsCap'].includes(k)) { G.settings[k.slice(2)] = +v; G.saveSettings(); PS.Audio && PS.Audio.applyVolume(); if (k === 's_uiScale') UI.applyScale(); }
    if (k === 'importSave' && e.target.files && e.target.files[0]) { X().closeModal(); G.importSave(e.target.files[0]); }
  };
  UI.extSbx = function (id, p) {
    if (id === 'mess') for (let i = 0; i < 5; i++) PS.World.addMess(new THREE.Vector3((Math.random() - .5) * 14, 0, Math.random() * 12 - 2), .05);
    if (id === 'bday' && p) G.birthday(p);
    if (id.startsWith('w_')) { G.setWeather(id.slice(2)); UI.refreshClock(); }
    if (id.startsWith('s_')) { const n = +id.slice(2); G.s.minutes = (n * 7) * 1440 + (G.s.minutes % 1440); G.s.lastDay = G.day; UI.refreshClock(); }
  };
  UI.applyScale = function () { document.documentElement.style.setProperty('--uis', G.settings.uiScale || 1); };
  const baseShowMenu = UI.showMenu;
  UI.showMenu = function () { baseShowMenu(); UI.photoMode(false); const t = document.querySelector('.menu-card .tag'); if (t) t.innerHTML = `A 3D pet life simulator — ${D.SPECIES_ORDER.length} species including apes, monkeys, horses, rabbits, reptiles and farm animals. ${Object.values(D.BREEDS).reduce((a, b) => a + b.length, 0)} breeds, all hands-on care.`; };
  const baseMode = UI.onModeChange;
  UI.onModeChange = function () { baseMode(); if (G.s && G.s.mode !== 'menu' && !G.settings.seenHelp) { G.settings.seenHelp = true; G.saveSettings(); setTimeout(() => X().openModal('help', helpHTML(), true), 400); } };
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'Escape') { if (PS.Interact.active()) PS.Interact.cancel(); if (document.body.classList.contains('photo')) UI.photoMode(false); }
    if (!G.s || G.s.mode === 'menu') return;
    if (e.key === 'p' || e.key === 'P') UI.photoMode(!document.body.classList.contains('photo'));
    if (e.key === '?') X().openModal('help', helpHTML(), true);
  });
  setInterval(() => { const vt = $('#vetTimer'); if (vt && G.vet && G.vet.case && G.vet.case.t0) vt.textContent = Math.round((performance.now() - G.vet.case.t0) / 1000); }, 500);
  UI.applyScale();
})();
