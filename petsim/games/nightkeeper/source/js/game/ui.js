// Night Keeper — DOM UI: menus, HUD, panels
(function (NK) {
  'use strict';
  const U = NK.U, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = U.esc;
  const TIPS = {
    cat: 'Obligate carnivores – they need taurine (complete cat food has it). Fresh water daily; many cats drink more from fountains. Scoop litter daily. Two short “hunting” play sessions a day keep them happy.',
    dog: 'Daily walks and play. Never feed chocolate, grapes/raisins, onion, garlic, macadamia nuts or xylitol. Grooming needs depend on coat type.',
    raccoon: 'Wild animal – in most places keeping one needs a wildlife licence. Extremely clever; needs lots of enrichment and a secure space. Rabies-vector species: handle with care.',
    weasel: 'Ferrets are obligate carnivores, sleep 14–18 h a day and need a ferret-proofed room. Wild weasels and stoats should not be kept as pets.',
    opossum: 'Wild marsupial – usually only licensed rehabbers may keep them. Needs a calcium-balanced diet. “Playing dead” is an involuntary stress response.',
    deer: 'Wild ruminant – illegal to keep without permits in most places. Never feed bread or lots of corn. A fawn alone is usually NOT abandoned: call a wildlife rehabber.',
    bird: 'Non-stick (PTFE) cookware fumes, avocado, chocolate, caffeine and salt are dangerous. Pellet-based diet plus fresh veg. Birds are very social and need daily interaction.',
    squirrel: 'Wild rodent; often a rehab licence is required. Nut-heavy diets cause metabolic bone disease – use rodent block, greens and calcium.',
    mouse: 'Social – keep same-sex groups. Deep bedding and a solid-surface wheel. Lifespan about 1.5–3 years.',
    rat: 'Highly social and intelligent – keep in pairs or groups. Prone to respiratory problems; avoid pine/cedar bedding.',
    fish: 'Cycle the tank before adding fish, test water weekly and do partial water changes. Bettas need a heated, filtered tank; goldfish need far more space than a bowl.',
    hamster: 'Syrian hamsters are solitary. Big enclosure, deep bedding, a large wheel. Nocturnal – avoid waking them during the day.',
    snake: 'A correct heat gradient and humidity are essential. Feed frozen-thawed prey only, sized to the snake. Use a secure, lockable enclosure.',
    chinchilla: 'Keep cool (below ~24 °C / 75 °F) – heatstroke risk. Dust baths, never water baths. Unlimited hay, very few treats.'
  };
  const UI = { open_: null, arg: null, game: null };

  UI.init = function () {
    UI.panel = $('#panel'); UI.panelBody = $('#panel-body'); UI.panelTitle = $('#panel-title');
    $('#panel-close').onclick = () => UI.close();
    document.addEventListener('keydown', (e) => { if (e.code === 'Escape' && UI.open_ && UI.open_ !== 'dawn' && !UI.noEscape) { e.preventDefault(); UI.close(); } });
    UI.grain();
  };
  UI.anyOpen = () => !!UI.open_;

  // ------------------------------------------------ general helpers
  UI.toast = function (msg, type) {
    const t = document.createElement('div'); t.className = 'toast ' + (type || ''); t.textContent = msg; $('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 4200); setTimeout(() => t.remove(), 5000);
    const all = $$('#toasts .toast'); if (all.length > 5) all[0].remove();
  };
  UI.subtitle = function (text) { const s = $('#subtitle'); s.textContent = text; s.classList.add('show'); clearTimeout(UI._subT); UI._subT = setTimeout(() => s.classList.remove('show'), 4500); };
  UI.prompt = function (text) { const p = $('#prompt'); if (text) { p.textContent = text; p.style.opacity = 1; } else p.style.opacity = 0; };
  UI.objective = function (text) { $('#objective').innerHTML = text ? '<span>OBJECTIVE</span>' + esc(text) : ''; };
  UI.floatText = function (pos, text) {
    const g = UI.game; if (!g || !g.camera) return; const v = pos.clone().project(g.camera); if (v.z > 1) return;
    const d = document.createElement('div'); d.className = 'floater'; d.textContent = text; d.style.left = ((v.x + 1) / 2 * innerWidth) + 'px'; d.style.top = ((1 - v.y) / 2 * innerHeight) + 'px';
    $('#floaters').appendChild(d); setTimeout(() => d.remove(), 1600);
  };
  UI.fade = function (mid) { const f = $('#fade'); f.classList.add('on'); setTimeout(() => { mid && mid(); f.classList.remove('on'); }, 900); };
  UI.grain = function () {
    const c = $('#grain'); const ctx = c.getContext('2d'); c.width = 256; c.height = 256;
    const draw = () => { if (c.style.display !== 'none') { const id = ctx.createImageData(256, 256); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 22; } ctx.putImageData(id, 0, 0); } setTimeout(draw, 70); }; draw();
  };
  function bar(v, cls) { return `<div class="bar ${cls || ''}"><i style="width:${U.clamp(v, 0, 100)}%;background:${v > 60 ? '#6fae6a' : v > 30 ? '#d0a040' : '#c0392b'}"></i></div>`; }
  function stars(d) { return '<span class="stars">' + '★'.repeat(d) + '<em>' + '★'.repeat(5 - d) + '</em></span>'; }

  // ------------------------------------------------ game enter / HUD
  UI.enterGame = function (game) {
    UI.game = game; $('#menu').classList.add('hidden'); $('#hud').classList.remove('hidden');
    $('#hud').classList.toggle('vet', game.mode === 'vet');
    UI.objective(''); UI.close(true); UI.clickHint(true);
    $('#grain').style.display = game.gfx.grain ? 'block' : 'none';
  };
  UI.exitToMenu = function () {
    const g = UI.game; if (g) g.stop(); UI.game = null; UI.close(true);
    $('#hud').classList.add('hidden'); $('#menu').classList.remove('hidden'); NK.Main.showMenu();
  };
  UI.clickHint = function (on) { $('#clickhint').style.display = on ? 'block' : 'none'; };
  UI.updateHUD = function (g) {
    if (!UI._hudT) UI._hudT = 0; UI._hudT++;
    const p = g.player;
    $('#vignette').style.opacity = U.clamp(0.55 + (1 - g.sanity / 100) * 0.45, 0, 1);
    $('#scare').style.opacity = g.scareFlash > 0 ? g.scareFlash * 1.2 : 0;
    UI.clickHint(!p.locked && !UI.open_ && !('ontouchstart' in window) && !p.dragging && performance.now() - (p.lastLook || 0) > 5000);
    if (UI._hudT % 6) return; // throttle DOM writes
    if (g.mode === 'vet') {
      $('#hud-time').textContent = 'NIGHT CLINIC'; $('#hud-money').textContent = '$' + g.shift.earned + ' tonight';
      $('#hud-pets').innerHTML = g.patient ? `<div class="hp"><b>${esc(g.patient.name)}</b> <small>${esc(g.patient.breed.name)}</small><div class="hp-c">${esc(g.patient.cond.complaint)}</div></div>` : '';
    } else {
      $('#hud-time').textContent = `Night ${g.state.day} · ${g.timeString()}`;
      $('#hud-money').textContent = g.sandbox && g.sandbox.infinite ? '∞' : U.fmtMoney(g.state.money);
      $('#hud-pets').innerHTML = g.pets.slice(0, 8).map(pt => `<div class="hp${pt.data.sick ? ' sick' : ''}"><b>${esc(pt.name)}</b> <small>${pt.moodLabel()}</small>${bar(pt.mood())}</div>`).join('') + (g.pets.length > 8 ? `<div class="hp"><small>+${g.pets.length - 8} more</small></div>` : '');
    }
    $('#hud-flash').innerHTML = `🔦 ${Math.round(p.battery)}%${p.flashOn ? ' <b>ON</b>' : ''}`;
    $('#hud-sanity').innerHTML = `Nerve ${bar(g.sanity, 'small')}`;
    $('#hud-stam').style.width = (p.stamina * 100) + '%';
    if (NK.Settings.data.showFps) $('#fps').textContent = Math.round(NK.Main.fps) + ' fps · ' + NK.Settings.gfx().label; else $('#fps').textContent = '';
  };

  // ------------------------------------------------ panel system
  UI.open = function (name, arg) {
    const fn = PANELS[name]; if (!fn) return;
    if (UI.game && UI.game.player) UI.game.player.releaseLock();
    UI.open_ = name; UI.arg = arg; UI.noEscape = false;
    UI.panel.className = 'panel show ' + name;
    UI.panelBody.innerHTML = ''; UI.panelTitle.textContent = '';
    fn(arg || {});
    NK.Audio.ctx && NK.Audio.play('ui');
  };
  UI.refresh = function () { if (UI.open_) { const n = UI.open_, a = UI.arg; const sc = UI.panelBody.scrollTop; PANELS[n](a || {}); UI.panelBody.scrollTop = sc; } };
  UI.close = function (silent) {
    const was = UI.open_, arg = UI.arg; UI.open_ = null; UI.arg = null; UI.panel.className = 'panel';
    NK.Preview && NK.Preview.hide();
    if (!silent && arg && arg.onClose) arg.onClose();
  };
  function set(title, html) { UI.panelTitle.textContent = title; UI.panelBody.innerHTML = html; }
  function on(sel, ev, fn) { $$(sel, UI.panelBody).forEach(el => el.addEventListener(ev, (e) => fn(el, e))); }
  function inGame() { return UI.game && UI.game.mode !== 'vet' && UI.game.active; }

  const PANELS = {};

  PANELS.message = (a) => {
    set(a.title || '', `<div class="msg">${esc(a.text || '').replace(/\n/g, '<br>')}</div><div class="row end"><button class="btn primary" id="msg-ok">${esc(a.button || 'Close')}</button></div>`);
    $('#msg-ok').onclick = () => UI.close();
  };
  PANELS.note = (a) => {
    set('', `<div class="note-paper"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div><div class="row end"><button class="btn primary" id="msg-ok">Put it away</button></div>`);
    $('#msg-ok').onclick = () => UI.close();
  };
  PANELS.dawn = (a) => {
    UI.noEscape = true;
    set('☀ Dawn', `<div class="msg">You survived night ${a.day}.<br><br>${a.pets.map(p => `<b>${esc(p.name)}</b> — ${p.mood}, bond ${p.bond}`).join('<br>') || 'The house is empty.'}<br><br>Allowance & side-gig income: <b>${U.fmtMoney(a.income)}</b><br><br><i>The sun sets again far too soon…</i></div><div class="row end"><button class="btn primary" id="msg-ok">Begin night ${a.day + 1}</button></div>`);
    $('#msg-ok').onclick = () => UI.close();
  };

  // ---------- pause
  PANELS.pause = () => {
    const g = UI.game;
    set('Paused', `<div class="menu-list">
      <button class="btn primary" data-a="resume">Resume</button>
      ${g && g.mode !== 'vet' ? '<button class="btn" data-a="save">Save game</button>' : ''}
      <button class="btn" data-a="settings">Settings & graphics</button>
      <button class="btn" data-a="help">How to play</button>
      ${g && g.mode !== 'vet' ? '<button class="btn" data-a="recipes">Recipe book</button><button class="btn" data-a="inventory">Inventory</button>' : ''}
      <button class="btn danger" data-a="quit">Save & quit to menu</button></div>`);
    on('[data-a]', 'click', (el) => {
      const a = el.dataset.a;
      if (a === 'resume') UI.close(); else if (a === 'save') { UI.game.save(); UI.toast('Game saved.'); }
      else if (a === 'quit') UI.exitToMenu(); else UI.open(a);
    });
  };
  PANELS.help = () => set('How to play', `<div class="msg help">
    <b>Move</b> WASD / arrows · <b>Run</b> Shift · <b>Look</b> mouse (click the view to lock the cursor; if your browser blocks it, drag to look) · <b>Touch</b>: left side moves, right side looks.<br>
    <b>Interact</b> E or click · <b>Flashlight</b> F · <b>Inventory</b> I/Tab · <b>Recipes</b> R · <b>Call pets</b> C · <b>Pause</b> P/Esc${UI.game && UI.game.mode === 'sandbox' ? ' · <b>Store</b> B' : ''}<br><br>
    <b>Caring:</b> look at a pet and press E for its care menu. Keep hunger, thirst, hygiene, fun, energy and health up. Harder breeds' needs drop faster and they get sick more easily.<br>
    <b>Kitchen:</b> fill the food bowl and refill water at the sink so pets can help themselves. Cook home-made meals at the stove from ingredients bought on the bedroom laptop.<br>
    <b>Store:</b> the laptop in the bedroom (adopt, food, supplies, medicine, ingredients, emergency vet line).<br>
    <b>Nerve:</b> darkness drains it, lamps, the flashlight and being near a bonded pet restore it. Low nerve brings… company.<br>
    <b>Eye-shine:</b> animals' eyes reflect your flashlight in the dark (it's real – tapetum lucidum).<br>
    <b>Power cuts:</b> reset the fuse box on the kitchen's east wall.</div>`);

  // ---------- settings
  PANELS.settings = () => {
    const S = NK.Settings, d = S.data, gfx = S.gfx();
    const presetBtns = S.ORDER.map(k => `<button class="btn preset ${d.preset === k ? 'on' : ''}" data-p="${k}">${S.PRESETS[k].label}</button>`).join('');
    const c = d.custom || {};
    set('Settings', `
      <h4>Graphics preset</h4><div class="row wrap">${presetBtns}</div>
      <p class="hint">Potato → Super Computer. Higher presets add shell-rendered fur layers, larger textures, smoother geometry, more shadows, supersampling and atmospheric dust.</p>
      <details ${Object.keys(c).length ? 'open' : ''}><summary>Advanced overrides</summary>
        <div class="grid2">
          <label>Render scale <input type="range" min="0.4" max="3" step="0.05" data-c="pixelRatio" value="${gfx.pixelRatio}"><em>${gfx.pixelRatio}</em></label>
          <label>Fur shell layers <input type="range" min="0" max="40" step="1" data-c="fur" value="${gfx.fur}"><em>${gfx.fur}</em></label>
          <label>Texture size <select data-c="tex">${[128, 256, 512, 1024, 2048].map(v => `<option ${gfx.tex === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
          <label>Geometry detail <input type="range" min="6" max="64" step="2" data-c="segs" value="${gfx.segs}"><em>${gfx.segs}</em></label>
          <label>Shadows <select data-c="shadows"><option value="0" ${!gfx.shadows ? 'selected' : ''}>Off</option><option value="1" ${gfx.shadows ? 'selected' : ''}>On</option></select></label>
          <label>Shadow map <select data-c="shadowSize">${[256, 512, 1024, 2048, 4096].map(v => `<option ${gfx.shadowSize === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
          <label>Lamp shadows <select data-c="lampShadows"><option value="0" ${!gfx.lampShadows ? 'selected' : ''}>Off</option><option value="1" ${gfx.lampShadows ? 'selected' : ''}>On</option></select></label>
          <label>Antialiasing <select data-c="antialias"><option value="0" ${!gfx.antialias ? 'selected' : ''}>Off</option><option value="1" ${gfx.antialias ? 'selected' : ''}>On</option></select></label>
          <label>Dust particles <input type="range" min="0" max="2000" step="50" data-c="dust" value="${gfx.dust}"><em>${gfx.dust}</em></label>
          <label>Film grain <select data-c="grain"><option value="0" ${!gfx.grain ? 'selected' : ''}>Off</option><option value="1" ${gfx.grain ? 'selected' : ''}>On</option></select></label>
        </div><button class="btn small" id="reset-custom">Clear overrides</button></details>
      <h4>Gameplay & audio</h4>
      <div class="grid2">
        <label>Field of view <input type="range" min="55" max="100" data-s="fov" value="${d.fov}"><em>${d.fov}</em></label>
        <label>Mouse sensitivity <input type="range" min="0.2" max="3" step="0.1" data-s="sensitivity" value="${d.sensitivity}"><em>${d.sensitivity}</em></label>
        <label>Volume <input type="range" min="0" max="1" step="0.05" data-s="volume" value="${d.volume}"><em>${d.volume}</em></label>
        <label>Horror intensity <select data-s="horror">${['off', 'low', 'normal', 'nightmare'].map(v => `<option ${d.horror === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Head bob <select data-s="headBob"><option value="1" ${d.headBob ? 'selected' : ''}>On</option><option value="0" ${!d.headBob ? 'selected' : ''}>Off</option></select></label>
        <label>Invert Y <select data-s="invertY"><option value="0" ${!d.invertY ? 'selected' : ''}>Off</option><option value="1" ${d.invertY ? 'selected' : ''}>On</option></select></label>
        <label>Show FPS <select data-s="showFps"><option value="0" ${!d.showFps ? 'selected' : ''}>Off</option><option value="1" ${d.showFps ? 'selected' : ''}>On</option></select></label>
      </div>
      <div class="row end"><button class="btn primary" id="apply">Apply</button></div>`);
    let dirtyGfx = false;
    on('[data-p]', 'click', (el) => { d.preset = el.dataset.p; d.custom = {}; dirtyGfx = true; S.save(); UI.refresh(); UI._dirty = true; });
    on('[data-c]', 'input', (el) => { const k = el.dataset.c; let v = el.value; v = (k === 'shadows' || k === 'lampShadows' || k === 'antialias' || k === 'grain') ? v === '1' : +v; d.custom = d.custom || {}; d.custom[k] = v; const em = el.nextElementSibling; if (em && em.tagName === 'EM') em.textContent = el.value; S.save(); UI._dirty = true; });
    on('[data-c]', 'change', (el) => el.dispatchEvent(new Event('input')));
    on('[data-s]', 'input', (el) => { const k = el.dataset.s; let v = el.value; if (['headBob', 'invertY', 'showFps'].includes(k)) v = v === '1'; else if (k !== 'horror') v = +v; d[k] = v; const em = el.nextElementSibling; if (em && em.tagName === 'EM') em.textContent = el.value; S.save(); if (k === 'volume') NK.Audio.setVolume(v); if (k === 'fov' && UI.game) { UI.game.camera.fov = v; UI.game.camera.updateProjectionMatrix(); } });
    on('[data-s]', 'change', (el) => el.dispatchEvent(new Event('input')));
    $('#reset-custom').onclick = () => { d.custom = {}; S.save(); UI._dirty = true; UI.refresh(); };
    $('#apply').onclick = () => { UI.close(); if (UI._dirty) { UI._dirty = false; if (UI.game && UI.game.active) { UI.toast('Rebuilding the world with new graphics…'); setTimeout(() => UI.game.rebuild(), 50); } else { NK.Engine.recreateIfNeeded(); NK.Main.showMenu(); } } };
  };

  // ---------- pet care
  PANELS.pet = (pet) => {
    const g = UI.game; const n = pet.data.needs; const inv = g.state.inventory;
    const foods = Object.keys(inv).filter(id => { if (id.startsWith('meal_')) { const r = NK.Recipes.ALL.find(x => 'meal_' + x.id === id); return r && r.for.includes(pet.species); } const it = NK.Items.BY_ID[id]; return it && it.cat === 'food' && NK.Items.fits(it, pet.species); });
    const toys = Object.keys(inv).filter(id => { const it = NK.Items.BY_ID[id]; return it && it.reusable && NK.Items.fits(it, pet.species); });
    const cleans = Object.keys(inv).filter(id => { const it = NK.Items.BY_ID[id]; return it && it.eff && it.eff.hygiene && NK.Items.fits(it, pet.species); });
    const meds = Object.keys(inv).filter(id => { const it = NK.Items.BY_ID[id]; return it && it.cat === 'medicine'; });
    const name = (id) => id.startsWith('meal_') ? '🍲 ' + NK.Recipes.ALL.find(x => 'meal_' + x.id === id).name : NK.Items.BY_ID[id].name;
    const sickNames = { tummy: 'Upset stomach (probiotic / bland diet)', parasites: 'Parasites (antiparasitic)', infection: 'Infection (antibiotics)', wound: 'Wound (first aid kit)' };
    set(`${pet.name}`, `
      <div class="pet-head"><div><div class="sub">${esc(pet.breed.name)} · ${pet.meta.single} · ${stars(pet.diff)} ${NK.Breeds.difficultyLabel(pet.diff)}</div>
      <div class="sub">Mood: <b>${pet.moodLabel()}</b> · Bond ${Math.round(pet.data.bond)}/100 ${pet.data.sick ? '· <span class="bad">⚠ ' + sickNames[pet.data.sick] + '</span>' : ''}</div></div></div>
      <div class="needs">${['hunger', 'thirst', 'hygiene', 'fun', 'energy', 'health'].map(k => `<div><span>${k}</span>${bar(n[k])}</div>`).join('')}</div>
      <div class="actions">
        <div class="act"><h5>Feed</h5>${foods.length ? foods.map(id => `<button class="btn small" data-feed="${id}">${esc(name(id))} ×${inv[id]}</button>`).join('') : '<em>No suitable food. Buy ' + esc(NK.Items.BY_ID[pet.meta.diet[0]].name) + ' on the laptop.</em>'}</div>
        <div class="act"><h5>Care</h5><button class="btn small" data-x="water">💧 Give water</button><button class="btn small" data-x="cuddle">♥ ${pet.species === 'fish' ? 'Watch' : pet.species === 'snake' ? 'Handle gently' : 'Pet'}</button><button class="btn small" data-x="play">✦ Play (hands)</button>${toys.map(id => `<button class="btn small" data-toy="${id}">${esc(NK.Items.BY_ID[id].name)}</button>`).join('')}</div>
        <div class="act"><h5>Hygiene</h5>${cleans.length ? cleans.map(id => `<button class="btn small" data-clean="${id}">${esc(NK.Items.BY_ID[id].name)} ×${inv[id]}</button>`).join('') : '<em>No grooming supplies.</em>'}</div>
        <div class="act"><h5>Medicine</h5>${meds.length ? meds.map(id => `<button class="btn small" data-med="${id}">${esc(NK.Items.BY_ID[id].name)} ×${inv[id]}</button>`).join('') : '<em>None. Buy on the laptop, or call the vet line.</em>'}</div>
        <div class="act"><h5>Other</h5>${pet.rig.kind !== 'fish' ? `<button class="btn small" data-x="follow">${pet.data.follow ? 'Stop following' : 'Follow me'}</button>` : ''}${UI._renaming === pet ? `<input id="rn" value="${esc(pet.name)}" maxlength="24"><button class="btn small primary" data-x="rename-ok">Save</button>` : '<button class="btn small" data-x="rename">Rename</button>'}${g.mode === 'sandbox' ? (UI._releasing === pet ? '<button class="btn small danger" data-x="release-ok">Confirm rehome?</button>' : '<button class="btn small danger" data-x="release">Rehome</button>') : ''}</div>
      </div>
      <div class="tip"><b>Care guide:</b> ${esc(TIPS[pet.species])}</div>`);
    on('[data-feed]', 'click', el => { g.feed(pet, el.dataset.feed); UI.refresh(); });
    on('[data-toy]', 'click', el => { g.play(pet, el.dataset.toy); UI.refresh(); });
    on('[data-clean]', 'click', el => { g.clean(pet, el.dataset.clean); UI.refresh(); });
    on('[data-med]', 'click', el => { g.medicate(pet, el.dataset.med); UI.refresh(); });
    on('[data-x]', 'click', el => {
      const x = el.dataset.x;
      if (x === 'water') g.water(pet); else if (x === 'cuddle') g.cuddle(pet); else if (x === 'play') g.play(pet);
      else if (x === 'follow') { pet.data.follow = !pet.data.follow; }
      else if (x === 'rename') { UI._renaming = pet; }
      else if (x === 'rename-ok') { const v = ($('#rn').value || '').trim(); if (v) pet.data.name = v.slice(0, 24); UI._renaming = null; }
      else if (x === 'release') { UI._releasing = pet; }
      else if (x === 'release-ok') { UI._releasing = null; g.state.pets = g.state.pets.filter(d => d !== pet.data); g.removePet(pet, `${pet.name} went to a loving sanctuary.`); UI.close(); return; }
      UI.refresh();
    });
  };

  PANELS.feedbowl = () => {
    const g = UI.game; const inv = g.state.inventory;
    const foods = Object.keys(inv).filter(id => NK.Items.BY_ID[id] && NK.Items.BY_ID[id].cat === 'food' && id !== 'food_fish' && id !== 'food_frozen_mice');
    set('Food bowl', `<p>Currently: ${g.bowl.food ? g.bowl.food + ' portion(s) of ' + esc(NK.Items.BY_ID[g.bowl.foodType].name) : 'empty'}. Pets that can eat it will help themselves when hungry.</p>
      <div class="row wrap">${foods.map(id => `<button class="btn small" data-f="${id}">${esc(NK.Items.BY_ID[id].name)} ×${inv[id]}</button>`).join('') || '<em>No bowl food in your inventory.</em>'}</div>
      <p class="hint">Fish and snakes are fed directly from their care menu.</p>`);
    on('[data-f]', 'click', el => { g.fillBowl(el.dataset.f); UI.refresh(); });
  };

  // ---------- inventory
  PANELS.inventory = () => {
    const g = UI.game; if (!inGame()) return set('Inventory', '<p>Not available here.</p>');
    const inv = g.state.inventory; const ids = Object.keys(inv).sort();
    set('Inventory', `<p>Money: <b>${g.sandbox && g.sandbox.infinite ? '∞' : U.fmtMoney(g.state.money)}</b> · Flashlight ${Math.round(g.player.battery)}%</p>
      <div class="inv">${ids.map(id => { const meal = id.startsWith('meal_'); const it = meal ? null : NK.Items.BY_ID[id]; const r = meal ? NK.Recipes.ALL.find(x => 'meal_' + x.id === id) : null;
        return `<div class="inv-i"><b>${esc(meal ? '🍲 ' + r.name : it.name)}</b> ×${inv[id]}<small>${esc(meal ? 'For: ' + r.for.join(', ') : it.desc || '')}</small>${it && it.player ? `<button class="btn small" data-use="${id}">Use</button>` : ''}</div>`; }).join('') || '<em>Empty.</em>'}</div>`);
    on('[data-use]', 'click', el => { g.useItem(el.dataset.use); UI.refresh(); });
  };

  // ---------- store (laptop)
  PANELS.store = (a) => {
    const g = UI.game; if (!inGame()) return set('Store', '<p>Not available here.</p>');
    const tab = UI._storeTab || 'adopt';
    const tabs = [['adopt', 'Adopt'], ['food', 'Pet Food'], ['supplies', 'Supplies'], ['medicine', 'Medicine'], ['ingredients', 'Ingredients'], ['vet', 'Vet line']];
    let body = '';
    if (tab === 'adopt') {
      const sp = UI._storeSp || 'all', q = (UI._storeQ || '').toLowerCase();
      const list = NK.Breeds.ALL.filter(b => (sp === 'all' || b.species === sp) && (!q || b.name.toLowerCase().includes(q)));
      body = `<div class="row"><select id="st-sp"><option value="all">All species (${NK.Breeds.ALL.length})</option>${Object.entries(NK.Breeds.SPECIES).map(([k, v]) => `<option value="${k}" ${sp === k ? 'selected' : ''}>${v.icon} ${v.label} (${NK.Breeds.forSpecies(k).length})</option>`).join('')}</select><input id="st-q" placeholder="Search breeds…" value="${esc(UI._storeQ || '')}"></div>
        <div class="adopt-wrap"><div class="adopt-list">${list.slice(0, 300).map(b => `<div class="ad ${UI._sel === b.id ? 'sel' : ''}" data-b="${b.id}"><span>${NK.Breeds.SPECIES[b.species].icon} ${esc(b.name)}</span>${stars(b.difficulty)}<b>${U.fmtMoney(b.price)}</b></div>`).join('')}</div>
        <div class="adopt-prev"><div id="prev-holder" class="prev"></div><div id="ad-info"></div></div></div>`;
    } else if (tab === 'vet') {
      body = `<div class="msg">📞 <b>Emergency Night Vet Line</b><br>A vet talks you through treating every sick or injured pet in the house. $90.<br><br><button class="btn primary" id="callvet">Call ($90)</button></div>`;
    } else {
      body = `<div class="shop">${NK.Items.ALL.filter(i => i.cat === tab).map(i => `<div class="shop-i"><div><b>${esc(i.name)}</b><small>${esc(i.desc || '')}${i.for && i.for.length && !i.for.includes('*') ? ' · For: ' + i.for.join(', ') : ''}</small></div><span>${U.fmtMoney(i.price)}</span><span class="own">own ${g.state.inventory[i.id] || 0}</span><button class="btn small" data-buy="${i.id}">Buy</button><button class="btn small" data-buy5="${i.id}">×5</button></div>`).join('')}</div>`;
    }
    set('🖥 PetNight Online Store', `<div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}<span class="money">${g.sandbox && g.sandbox.infinite ? '∞' : U.fmtMoney(g.state.money)}</span></div>${body}`);
    on('[data-tab]', 'click', el => { UI._storeTab = el.dataset.tab; UI.refresh(); });
    on('[data-buy]', 'click', el => { g.buy(el.dataset.buy, 1); UI.refresh(); });
    on('[data-buy5]', 'click', el => { g.buy(el.dataset.buy5, 5); UI.refresh(); });
    if ($('#callvet')) $('#callvet').onclick = () => { g.callVet(); UI.refresh(); };
    if (tab === 'adopt') {
      $('#st-sp').onchange = (e) => { UI._storeSp = e.target.value; UI.refresh(); };
      $('#st-q').oninput = (e) => { UI._storeQ = e.target.value; clearTimeout(UI._qT); UI._qT = setTimeout(() => { UI.refresh(); const i = $('#st-q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 350); };
      const showInfo = (id) => { const b = NK.Breeds.BY_ID[id]; UI._sel = id; $$('.ad', UI.panelBody).forEach(x => x.classList.toggle('sel', x.dataset.b === id));
        $('#ad-info').innerHTML = `<h4>${esc(b.name)}</h4><div>${NK.Breeds.SPECIES[b.species].single} · ${stars(b.difficulty)} ${NK.Breeds.difficultyLabel(b.difficulty)}</div><div class="hint">${esc(TIPS[b.species])}</div><div class="row"><input id="ad-name" placeholder="Name" value="${esc(b.name.split(' ')[0])}"><button class="btn primary" id="ad-go">Adopt · ${U.fmtMoney(b.price)}</button></div>`;
        $('#ad-go').onclick = () => { if (g.adopt(id, $('#ad-name').value.trim())) UI.refresh(); };
        NK.Preview.mount($('#prev-holder')); NK.Preview.show(b); };
      on('.ad', 'click', el => showInfo(el.dataset.b));
      const first = UI._sel && NK.Breeds.BY_ID[UI._sel] ? UI._sel : ($('.ad', UI.panelBody) || {}).dataset?.b; if (first) showInfo(first);
    }
  };

  // ---------- recipes
  PANELS.recipes = (a) => {
    const g = inGame() ? UI.game : null; const atStove = a.atStove && g;
    const owned = g ? Array.from(new Set(g.pets.map(p => p.species))) : [];
    const filt = UI._recSp || (owned[0] || 'all');
    const list = NK.Recipes.ALL.filter(r => filt === 'all' || r.for.includes(filt));
    set('📖 Home-made Pet Meals', `<p class="hint">${atStove ? 'You’re at the stove: cook anything you have ingredients for.' : 'Cook at the kitchen stove.'} These are supplemental meals & treats – long-term home-made diets should be balanced with your vet or a veterinary nutritionist.</p>
      <div class="row wrap"><button class="btn small ${filt === 'all' ? 'on' : ''}" data-sp="all">All</button>${Object.entries(NK.Breeds.SPECIES).map(([k, v]) => `<button class="btn small ${filt === k ? 'on' : ''}" data-sp="${k}">${v.icon} ${v.single}</button>`).join('')}</div>
      <div class="recipes">${list.map(r => { const have = g ? Object.entries(r.ing).map(([id, n]) => [id, n, g.has(id, n)]) : Object.entries(r.ing).map(([id, n]) => [id, n, null]); const can = g && have.every(x => x[2]);
        const cost = have.filter(x => x[2] === false).reduce((s, [id, n]) => s + NK.Items.BY_ID[id].price * n, 0);
        return `<div class="rec"><h4>${esc(r.name)}</h4><div class="for">For: ${r.for.map(s => NK.Breeds.SPECIES[s].icon + ' ' + NK.Breeds.SPECIES[s].single).join(', ')}</div>
        <div class="ing">${have.map(([id, n, ok]) => `<span class="${ok === null ? '' : ok ? 'ok' : 'no'}">${esc(NK.Items.BY_ID[id].name)}${n > 1 ? ' ×' + n : ''}</span>`).join('')}</div>
        <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="note">⚠ ${esc(r.notes)}</div>
        <div class="eff">${Object.entries(r.eff).map(([k, v]) => `${k} ${v > 0 ? '+' : ''}${v}`).join(' · ')}${r.cures ? ' · soothes upset tummies' : ''}</div>
        ${g ? `<div class="row">${atStove ? `<button class="btn small primary" data-cook="${r.id}" ${can ? '' : 'disabled'}>Cook</button>` : ''}${cost > 0 ? `<button class="btn small" data-buyall="${r.id}">Order missing (${U.fmtMoney(cost)})</button>` : ''}</div>` : ''}</div>`; }).join('')}</div>`);
    on('[data-sp]', 'click', el => { UI._recSp = el.dataset.sp; UI.refresh(); });
    on('[data-cook]', 'click', el => { g.cook(NK.Recipes.ALL.find(r => r.id === el.dataset.cook)); UI.refresh(); });
    on('[data-buyall]', 'click', el => { const r = NK.Recipes.ALL.find(x => x.id === el.dataset.buyall); Object.entries(r.ing).forEach(([id, n]) => { const need = n - (g.state.inventory[id] || 0); if (need > 0) g.buy(id, need); }); UI.refresh(); });
  };

  // ---------- vet desk
  PANELS.vet = (vet) => {
    const pt = vet.patient; if (!pt) return UI.close();
    UI.panel.classList.add('wide');
    set(`🩺 ${pt.name} — ${pt.breed.name}`, `
      <div class="vet-grid">
        <div><h5>Chart</h5><div class="chart"><b>Patient:</b> ${esc(pt.name)}<br><b>Species:</b> ${NK.Breeds.SPECIES[pt.breed.species].single} (${esc(pt.breed.name)})<br><b>Owner:</b> ${esc(pt.owner)}<br><b>Complaint:</b> “${esc(pt.cond.complaint)}”</div>
        <h5>Diagnostics</h5><div class="tests">${NK.VetCases.TESTS.map(([id, l, ic]) => `<button class="btn small ${pt.tests[id] ? 'on' : ''}" data-t="${id}">${ic} ${l}</button>`).join('')}</div><p class="hint">Run what you need. More than 3 tests reduces your fee; none at all is malpractice.</p></div>
        <div><h5>Findings</h5><div class="findings">${Object.entries(pt.tests).map(([id, txt]) => `<div><b>${NK.VetCases.TESTS.find(t => t[0] === id)[1]}:</b> ${esc(txt)}</div>`).join('') || '<em>No tests run yet.</em>'}</div></div>
        <div><h5>Diagnosis</h5><select id="v-d"><option value="">— choose —</option>${pt.diagOpts.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
        <h5>Treatment</h5><select id="v-t"><option value="">— choose —</option>${pt.txOpts.map(t => `<option>${esc(t)}</option>`).join('')}</select>
        <div class="row end"><button class="btn primary" id="v-go">Submit treatment plan</button></div></div>
      </div>`);
    on('[data-t]', 'click', el => { vet.runTest(el.dataset.t); UI.refresh(); });
    $('#v-go').onclick = () => { const d = $('#v-d').value, t = $('#v-t').value; if (!d || !t) return UI.toast('Choose a diagnosis and a treatment.', 'warn'); UI.close(true); vet.submit(d, t); };
  };

  // ---------- breed picker (story / sandbox setup / gallery)
  PANELS.picker = (a) => {
    // a: { mode:'story'|'sandbox'|'gallery', species? }
    const mode = a.mode; const sp = a.species || UI._pickSp || 'cat';
    const sel = UI._pickSel && NK.Breeds.BY_ID[UI._pickSel] && (NK.Breeds.BY_ID[UI._pickSel].species === sp || mode !== 'story') ? UI._pickSel : NK.Breeds.forSpecies(sp)[0].id;
    UI._pickSel = sel; const b = NK.Breeds.BY_ID[sel];
    const done = U.storage.get('nk_story_done', {});
    const list = NK.Breeds.forSpecies(sp);
    const chosen = UI._sbPets || [];
    set(mode === 'story' ? 'Story Mode — choose your companion' : mode === 'sandbox' ? 'Sandbox — choose your pets' : 'Breed Gallery', `
      <div class="species-tabs">${Object.entries(NK.Breeds.SPECIES).map(([k, v]) => `<button class="tab ${k === sp ? 'on' : ''}" data-sp="${k}">${v.icon} ${v.label}${mode === 'story' && done[k] ? ' ✓' : ''}</button>`).join('')}</div>
      ${mode === 'story' ? `<div class="story-blurb"><b>${esc(NK.Stories[sp].title)}</b> — ${esc(NK.Stories[sp].intro.replace(/\{pet\}/g, 'your ' + NK.Breeds.SPECIES[sp].single.toLowerCase()))}</div>` : ''}
      <div class="adopt-wrap"><div class="adopt-list">${list.map(x => `<div class="ad ${x.id === sel ? 'sel' : ''}" data-b="${x.id}"><span>${esc(x.name)}</span>${stars(x.difficulty)}</div>`).join('')}</div>
      <div class="adopt-prev"><div id="prev-holder" class="prev"></div>
        <h4>${esc(b.name)}</h4><div>${NK.Breeds.SPECIES[b.species].single} · ${stars(b.difficulty)} ${NK.Breeds.difficultyLabel(b.difficulty)} care</div>
        <div class="hint">${esc(TIPS[b.species])}</div>
        ${mode !== 'gallery' ? `<div class="row"><input id="pk-name" placeholder="Name" value="${esc(UI._pkName || b.name.split(' ')[0])}"><button class="btn primary" id="pk-go">${mode === 'story' ? 'Begin story' : 'Add to house'}</button></div>` : ''}
      </div></div>
      ${mode === 'sandbox' ? `<div class="sb"><h5>Your pets (${chosen.length})</h5><div class="row wrap">${chosen.map((c, i) => `<span class="chip">${esc(c.name)} <small>${esc(NK.Breeds.BY_ID[c.breedId].name)}</small> <a data-rm="${i}">✕</a></span>`).join('') || '<em>None yet — add at least one.</em>'}</div>
        <div class="grid2"><label>Needs decay <select id="sb-decay">${['off', 'slow', 'normal', 'fast'].map(v => `<option ${(UI._sbDecay || 'normal') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Horror events <select id="sb-horror"><option value="1">On</option><option value="0" ${UI._sbHorror === false ? 'selected' : ''}>Off (cozy)</option></select></label>
        <label>Infinite money <select id="sb-inf"><option value="0">No ($2,500)</option><option value="1" ${UI._sbInf ? 'selected' : ''}>Yes</option></select></label>
        <label><button class="btn small" id="sb-rand">+ 5 random pets</button></label></div>
        <div class="row end"><button class="btn primary" id="sb-go" ${chosen.length ? '' : 'disabled'}>Start sandbox</button></div></div>` : ''}`);
    on('[data-sp]', 'click', el => { UI._pickSp = el.dataset.sp; UI._pickSel = null; UI._pkName = null; UI.refresh(); });
    on('.ad', 'click', el => { UI._pickSel = el.dataset.b; UI._pkName = null; UI.refresh(); });
    NK.Preview.mount($('#prev-holder')); NK.Preview.show(b);
    const nameEl = $('#pk-name'); if (nameEl) nameEl.oninput = () => UI._pkName = nameEl.value;
    if ($('#pk-go')) $('#pk-go').onclick = () => {
      const name = ($('#pk-name').value || b.name.split(' ')[0]).trim().slice(0, 24);
      if (mode === 'story') { UI.close(true); NK.Main.startStory(b, name); }
      else { const max = NK.Settings.gfx().maxPets; if (chosen.length >= max) return UI.toast(`This graphics preset allows ${max} pets.`, 'warn'); chosen.push({ breedId: b.id, name }); UI._sbPets = chosen; UI._pkName = null; UI.refresh(); }
    };
    if (mode === 'sandbox') {
      on('[data-rm]', 'click', el => { chosen.splice(+el.dataset.rm, 1); UI.refresh(); });
      $('#sb-decay').onchange = e => UI._sbDecay = e.target.value; $('#sb-horror').onchange = e => UI._sbHorror = e.target.value === '1'; $('#sb-inf').onchange = e => UI._sbInf = e.target.value === '1';
      $('#sb-rand').onclick = () => { const max = NK.Settings.gfx().maxPets; for (let i = 0; i < 5 && chosen.length < max; i++) { const r = U.pick(NK.Breeds.ALL); chosen.push({ breedId: r.id, name: r.name.split(' ')[0] }); } UI._sbPets = chosen; UI.refresh(); };
      $('#sb-go').onclick = () => { if (!chosen.length) return; UI.close(true); NK.Main.startSandbox(chosen.slice(), { decay: UI._sbDecay || 'normal', horror: UI._sbHorror !== false, infinite: !!UI._sbInf }); UI._sbPets = []; };
    }
  };

  NK.UI = UI;
})(window.NK);
