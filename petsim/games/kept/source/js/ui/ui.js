/* KEPT — all menus, HUD and overlays. Square edges everywhere. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data, $ = U.$, esc = U.esc;
  const UI = (K.ui = {});
  let modalEl = null, modalOnClose = null;

  UI.init = function () {
    UI.root = $('#ui');
    UI.hud = $('#hud');
    UI.toasts = $('#toasts');
    UI.prompt = $('#prompt');
    UI.whisperEl = $('#whisper');
    UI.fader = $('#fader');
    UI.menuEl = $('#menu');
    window.addEventListener('keydown', UI.keys);
  };

  /* ---------------- basics ---------------- */
  UI.toast = function (msg, cls) {
    const nowT = performance.now(); if (UI._lastToast === msg && nowT - UI._lastToastT < 2500) return; UI._lastToast = msg; UI._lastToastT = nowT;
    const t = U.el('div', 'toast ' + (cls || ''), esc(msg));
    UI.toasts.appendChild(t);
    setTimeout(() => t.classList.add('out'), 4200);
    setTimeout(() => t.remove(), 5000);
    while (UI.toasts.children.length > 5) UI.toasts.firstChild.remove();
  };
  UI.whisper = function (text) {
    const w = UI.whisperEl; w.textContent = text; w.classList.remove('show'); void w.offsetWidth; w.classList.add('show');
  };
  UI.fade = function (mid) { UI.fader.classList.add('on'); setTimeout(() => { try { mid && mid(); } finally { setTimeout(() => UI.fader.classList.remove('on'), 400); } }, 900); };
  UI.isOpen = () => !!modalEl;

  UI.modal = function (title, html, opts) {
    opts = opts || {};
    UI.closeModal(true);
    const m = U.el('div', 'modal ' + (opts.cls || ''));
    m.innerHTML = '<div class="panel"><div class="ptitle"><span>' + title + '</span>' + (opts.noClose ? '' : '<button class="x" data-close>×</button>') + '</div><div class="pbody">' + html + '</div></div>';
    UI.root.appendChild(m);
    modalEl = m; modalOnClose = opts.onClose || null;
    m.querySelectorAll('[data-close]').forEach(b => b.onclick = () => UI.closeModal());
    if (!opts.noClose) m.addEventListener('mousedown', e => { if (e.target === m) UI.closeModal(); });
    if (K.game.running) { K.game.paused = !opts.live; K.player.unlock(); }
    K.audio.click();
    return m;
  };
  UI.closeModal = function (silent) {
    if (!modalEl) return;
    modalEl.remove(); modalEl = null;
    K.preview.stop();
    const cb = modalOnClose; modalOnClose = null;
    if (K.game.running) K.game.paused = false;
    if (cb) cb();
    if (!silent) K.audio.click();
  };
  UI.chapterCard = function (title, text, cb) {
    const m = UI.modal('', '<div class="card"><h1>' + esc(title) + '</h1><p>' + esc(text).replace(/\n/g, '<br>') + '</p><button class="big" data-close>Continue</button></div>', { cls: 'cardm', noClose: true, onClose: cb });
    K.audio.page();
    return m;
  };

  UI.keys = function (e) {
    if (modalEl && /^Digit[1-9]$/.test(e.code) && !(e.target && e.target.tagName === 'INPUT')) { const b = modalEl.querySelectorAll('[data-act]')[+e.code.slice(5) - 1]; if (b) { b.click(); return; } }
    if (e.target && e.target.tagName === 'INPUT') { if (e.code === 'Escape') e.target.blur(); return; }
    if (e.code === 'Escape') { if (modalEl) UI.closeModal(); else if (K.game.running) UI.pause(); return; }
    if (!K.game.running || modalEl) return;
    const m = K.game.mode;
    if (e.code === 'KeyI') UI.openInventory();
    if (e.code === 'KeyJ' && m === 'story') UI.openJournal();
    if (e.code === 'Tab' && m !== 'vet') { e.preventDefault(); UI.openPetList(); }
    if (e.code === 'KeyB' && m !== 'vet') UI.openStore();
    if (e.code === 'KeyP' && m === 'sandbox') UI.openSandbox();
    if (e.code === 'KeyR' && m !== 'vet') UI.openRecipeBook();
    if (e.code === 'KeyV' && m === 'vet') UI.openVet();
    if (e.code === 'KeyH') UI.openHelp();
    if (e.code === 'KeyL') UI.openAchievements();
  };

  /* ---------------- main menu ---------------- */
  UI.showMenu = function () {
    UI.showHUD(false);
    const last = K.game.lastMode();
    const cont = last && K.game.hasSave(last);
    UI.menuEl.innerHTML = '<div class="title"><h1 class="glitch" data-t="KEPT">KEPT</h1><div class="sub">a pet simulator · ' + D().totalBreeds() + ' breeds · first person</div></div>' +
      '<div class="mbtns">' +
      (cont ? '<button data-m="continue">Continue <small>' + esc(UI.saveSummary(last)) + '</small></button>' : '') +
      '<button data-m="story">Story Mode</button><button data-m="sandbox">Sandbox</button><button data-m="vet">Vet Mode</button>' +
      '<button data-m="recipes">Recipe Book</button><button data-m="bestiary">Bestiary</button><button data-m="ach">Achievements &amp; Stats</button><button data-m="settings">Graphics &amp; Settings</button><button data-m="help">How to Play</button><div class="row"><button class="small" data-m="export">Export saves</button><button class="small" data-m="import">Import saves</button></div></div>' +
      '<div class="mfoot">Headphones recommended. Click to look around. <span class="q">Quality: ' + esc(K.gfx.s.preset === 'custom' ? 'Custom' : K.gfx.PRESETS[K.gfx.s.preset].label) + '</span></div>';
    UI.menuEl.style.display = 'flex';
    UI.menuEl.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { K.audio.init(); K.audio.click(); UI.menuAction(b.dataset.m); });
  };
  UI.saveSummary = function (mode) { const s = U.store.get('kept_save_' + mode + '_v1', null); if (!s) return mode; return mode + ' · day ' + s.day + (mode === 'vet' ? '' : ' · ' + (s.pets || []).length + ' pets'); };
  UI.hideMenu = () => { UI.menuEl.style.display = 'none'; };
  UI.menuAction = function (m) {
    if (m === 'continue') { const last = K.game.lastMode(); UI.hideMenu(); K.main.leaveMenu(); K.game.load(last); return; }
    if (m === 'recipes') return UI.openRecipeBook();
    if (m === 'bestiary') return UI.openBestiary();
    if (m === 'ach') return UI.openAchievements();
    if (m === 'export') return K.extras.exportSave();
    if (m === 'import') return K.extras.importSave();
    if (m === 'settings') return UI.openSettings();
    if (m === 'help') return UI.openHelp();
    if (m === 'vet') return UI.modeStart('vet');
    if (m === 'story') return UI.speciesGrid('Story Mode — choose an animal. Each has its own story.', sid => UI.breedPicker(sid, 'Choose your ' + D().speciesById[sid].name.toLowerCase(), (b, name) => UI.modeStart('story', { story: sid, breed: b.id, name })), true);
    if (m === 'sandbox') return UI.modeStart('sandbox');
  };
  UI.modeStart = function (mode, opts) {
    const go = fresh => {
      UI.closeModal(true); UI.hideMenu(); K.main.leaveMenu();
      if (!fresh && K.game.load(mode)) return;
      if (mode === 'sandbox' && !opts) { K.game.newGame('sandbox', {}); setTimeout(() => UI.speciesGrid('Sandbox — adopt any animal, free. Press P any time for the sandbox panel.', sid => UI.breedPicker(sid, 'Adopt (free)', (b, name) => { UI.closeModal(); K.game.adopt(b.id, name, true); }), false), 300); return; }
      K.game.newGame(mode, opts || {});
    };
    if (K.game.hasSave(mode) && !(opts && opts.fresh)) {
      UI.modal(mode[0].toUpperCase() + mode.slice(1), '<p>You have a saved ' + mode + ' game.</p><div class="row"><button class="big" data-a="load">Continue it</button><button class="big danger" data-a="new">Start over</button></div>');
      modalEl.querySelector('[data-a=load]').onclick = () => go(false);
      modalEl.querySelector('[data-a=new]').onclick = () => { K.game.deleteSave(mode); go(true); };
    } else go(true);
  };

  /* ---------------- adoption ---------------- */
  UI.speciesGrid = function (title, onPick, story) {
    const html = '<div class="sgrid">' + D().species.map(s => '<button class="scard" data-s="' + s.id + '"><b>' + esc(s.plural) + '</b><span>' + D().breeds[s.id].length + ' breeds · ' + esc(s.habitat === 'free' ? 'roams the house' : 'lives in a ' + s.habitat) + '</span><i>' + esc(story ? '"' + D().stories[s.id].title + '"' + (K.extras.meta.stories[s.id] ? '  ■ completed' : '') : s.blurb) + '</i></button>').join('') + '</div>';
    UI.modal(esc(title), html, { cls: 'wide' });
    modalEl.querySelectorAll('[data-s]').forEach(b => b.onclick = () => onPick(b.dataset.s));
  };
  UI.breedPicker = function (sid, title, onPick, shop) {
    const sp = D().speciesById[sid];
    const html = '<div class="picker"><div class="plist"><input class="search" placeholder="Search ' + D().breeds[sid].length + ' breeds…"><div class="filters"><select class="sort"><option value="name">A–Z</option><option value="diff">Easiest first</option><option value="diffd">Hardest first</option><option value="price">Cheapest</option></select><button data-d="0" class="on">All</button>' + [1, 2, 3, 4, 5].map(d => '<button data-d="' + d + '">' + U.stars(d) + '</button>').join('') + '</div><div class="blist"></div></div>' +
      '<div class="pview"><canvas class="pvc"></canvas><div class="pinfo"></div></div></div>';
    UI.modal(esc(title) + ' — ' + esc(sp.plural), html, { cls: 'wide' });
    const list = modalEl.querySelector('.blist'), info = modalEl.querySelector('.pinfo'), search = modalEl.querySelector('.search');
    let dFilter = 0, sel = null;
    const draw = () => {
      const q = search.value.toLowerCase();
      const so = modalEl.querySelector('.sort').value;
      const arr = D().breeds[sid].filter(b => (!dFilter || b.diff === dFilter) && b.name.toLowerCase().indexOf(q) >= 0).slice();
      arr.sort((a, b) => so === 'diff' ? a.diff - b.diff : so === 'diffd' ? b.diff - a.diff : so === 'price' ? a.price - b.price : a.name.localeCompare(b.name));
      list.innerHTML = arr.map(b => '<button class="bitem' + (sel && sel.id === b.id ? ' on' : '') + '" data-b="' + b.id + '"><span>' + esc(b.name) + '</span><em>' + U.stars(b.diff) + (shop ? ' ' + U.money(b.price) : '') + '</em></button>').join('');
      list.querySelectorAll('[data-b]').forEach(el => el.onclick = () => choose(D().breedById[el.dataset.b]));
    };
    const choose = b => {
      sel = b; draw();
      K.preview.show(b);
      const diffTxt = ['', 'Beginner', 'Easy', 'Moderate', 'Demanding', 'Expert'][b.diff];
      info.innerHTML = '<h3>' + esc(b.name) + '</h3><div class="meta">' + esc(sp.name) + ' · Care: ' + U.stars(b.diff) + ' ' + diffTxt + (shop ? ' · ' + U.money(b.price) : '') + '</div><p class="dim">' + esc(UI.breedBlurb(b)) + '</p><p class="dim">Habitat: ' + esc(sp.habitat === 'free' ? 'free-roaming' : sp.habitat) + ' · Diet: ' + esc(sp.diet) + (shop && K.game.state ? ' · You have ' + U.money(K.game.state.money) : '') + '</p>' +
        '<div class="row"><input class="nm" maxlength="18" value="' + esc(UI.suggestName(b)) + '"><button class="big" data-go>' + (shop ? 'Adopt for ' + U.money(b.price) : 'Choose') + '</button></div>';
      info.querySelector('[data-go]').onclick = () => onPick(b, info.querySelector('.nm').value.trim() || UI.suggestName(b));
    };
    search.oninput = draw; modalEl.querySelector('.sort').onchange = draw;
    modalEl.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { dFilter = +b.dataset.d; modalEl.querySelectorAll('[data-d]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    K.preview.attach(modalEl.querySelector('.pvc'));
    draw(); choose(D().breeds[sid][0]);
  };
  const NAMEPOOL = ['Mothball', 'Ash', 'Biscuit', 'Hush', 'Juniper', 'Wednesday', 'Pepper', 'Nyx', 'Clover', 'Bones', 'Echo', 'Marlow', 'Fig', 'Pip', 'Sable', 'Thimble', 'Grim', 'Waffles', 'Bram', 'Lantern', 'Rook', 'Velvet', 'Crumb', 'Moss'];
  UI.suggestName = b => { const used = (K.game.pets || []).map(p => p.rec.name); let i = U.hash(b.id) % NAMEPOOL.length; for (let k = 0; k < NAMEPOOL.length && used.indexOf(NAMEPOOL[i]) >= 0; k++) i = (i + 1) % NAMEPOOL.length; return NAMEPOOL[i]; };
  UI.breedBlurb = function (b) {
    const sp = D().speciesById[b.species];
    const bits = [];
    if (b.coat === 'h' || (b.flags && b.flags.hairless)) bits.push('Hairless: needs warmth and skin care.');
    if (b.coat === 'l') bits.push('Long coat: brush often or it mats (hygiene drops faster).');
    if (b.diff >= 4) bits.push('Needs drop faster and it is slow to trust you.');
    if (b.diff <= 2) bits.push('Forgiving. A good first ' + sp.name.toLowerCase() + '.');
    if (sp.habitat !== 'free') bits.push('Lives in the ' + sp.habitat + ' in the pet room.');
    if (b.species === 'snake') bits.push('Eats every week or two. Watch the humidity.');
    if (b.species === 'chinchilla') bits.push('Dust baths only. Never water. Hates heat.');
    if (['monkey', 'ape', 'lemur'].indexOf(b.species) >= 0) bits.push('Primates are brilliant, social and need constant enrichment. In real life they are not suitable pets.');
    if (b.species === 'sloth') bits.push('Very slow metabolism. Keep warm; feed leaves, not sugar.');
    if (b.species === 'rabbit' || b.species === 'guineapig') bits.push('Hay is most of the diet. Never keep alone.');
    if (b.species === 'otter') bits.push('Needs a pool and a lot of fish. Water gets dirty fast.');
    if (['fox', 'skunk', 'exotic', 'ape', 'monkey', 'lemur', 'otter', 'sloth'].indexOf(b.species) >= 0) bits.push('Exotic animal: in real life this needs a licence and specialist care.');
    if (['raccoon', 'possum', 'deer', 'squirrel', 'weasel'].indexOf(b.species) >= 0 && (!b.flags || b.flags.kind !== 'ferret')) bits.push('Wild animal: in real life this needs a licence and a rehabber.');
    return sp.blurb + ' ' + bits.join(' ');
  };

  /* ---------------- HUD ---------------- */
  UI.showHUD = function (on) { UI.hud.style.display = on ? 'block' : 'none'; $('#cross').style.display = on ? 'block' : 'none'; };
  UI.fpsT = 0; UI.frames = 0; UI.fps = 0;
  UI.update = function (dt) {
    UI.frames++; UI.fpsT += dt;
    if (UI.fpsT > 0.5) { UI.fps = Math.round(UI.frames / UI.fpsT); UI.frames = 0; UI.fpsT = 0; }
    K.gfx.fx.hurt = Math.max(0, K.gfx.fx.hurt - dt * 1.5);
    if (K.preview.active) K.preview.render(dt);
    if (!K.game.running) return;
    const G = K.game, st = G.state, P = K.player;
    UI.hudT = (UI.hudT || 0) - dt;
    const pt = !modalEl ? P.promptText() : '';
    UI.prompt.innerHTML = pt ? '<b>E</b> ' + esc(pt) : '';
    $('#cross').classList.toggle('hot', !!pt);
    $('#cross').style.visibility = K.gfx.s.crosshair === false && !pt ? 'hidden' : 'visible';
    if (UI.hudT > 0) return;
    UI.hudT = 0.25;
    const night = G.nightF() > 0.5;
    let html = '<div class="hl"><div class="clock">' + (night ? '☾' : '☀') + ' Day ' + st.day + ' · ' + U.fmtClock(st.time) + '</div><div class="money">' + U.money(st.money) + '</div><div class="room">' + esc((G.world.roomAt(P.pos.x, P.pos.z) && G.world.rooms[G.world.roomAt(P.pos.x, P.pos.z)].name) || 'Outside') + (K.extras.weather.rain > 0.5 ? ' · rain' : '') + '</div>' +
      '<div class="bar dread"><i style="width:' + Math.round(K.horror.dread) + '%"></i><span>DREAD</span></div>' +
      '<div class="bar batt"><i style="width:' + Math.round(P.battery) + '%"></i><span>' + (P.flashOn ? 'LIGHT ON' : 'LIGHT [F]') + ' ' + Math.round(P.battery) + '%</span></div>' +
      '<div class="bar stam"><i style="width:' + Math.round(P.stamina * 100) + '%"></i><span>STAMINA</span></div>' +
      (K.gfx.s.fps ? '<div class="fps">' + UI.fps + ' FPS</div>' : '') + (K.horror.dread > 75 && K.gfx.s.horror ? '<div class="watched">You feel watched.</div>' : '') + '</div>';
    if (G.mode !== 'vet') {
      html += '<div class="hr">' + G.pets.slice(0, 8).map(p => {
        const s = p.rec.stats; const warn = (p.rec.dead ? '†' : p.rec.ailment ? '+' : Math.min(s.hunger, s.thirst) < 25 ? '!' : '') + ' ' + K.extras.mood(p);
        return '<div class="pc' + (p.rec.dead ? ' dead' : '') + '"><div class="pn">' + esc(p.rec.name) + ' <em>' + esc(warn) + '</em></div>' + ['hunger', 'thirst', 'hygiene', 'fun', 'health'].map(k => '<div class="mb ' + k + '" title="' + p.sp.labels[k] + '"><i style="width:' + Math.round(s[k]) + '%"></i></div>').join('') + '</div>';
      }).join('') + (G.pets.length > 8 ? '<div class="pc">+' + (G.pets.length - 8) + ' more (Tab)</div>' : '') + '</div>';
    }
    if (G.mode === 'story') html += '<div class="obj"><h4>' + esc(D().stories[st.story.sid].title) + (st.story.done ? '' : ' — Ch. ' + (st.story.ch + 1) + '/5 · ' + K.story.objectives().filter(o => o.done).length + '/' + K.story.objectives().length + ' done') + '</h4>' + K.story.objectives().map(o => '<div class="' + (o.done ? 'done' : '') + '">' + (o.done ? '■ ' : '□ ') + esc(o.text) + '</div>').join('') + '</div>';
    if (G.mode === 'vet' && st.vet) html += '<div class="obj"><h4>Night Shift ' + st.vet.shift + '</h4><div>Patient ' + Math.min(6, (st.vet.idx || 0) + 1) + ' / 6</div><div>Tonight: $' + (st.vet.shiftCash || 0) + '</div><div>Reputation ' + st.vet.rep + '</div><div class="dim">V: open chart</div></div>';
    html += '<div class="keys">' + (G.mode === 'vet' ? 'WASD move · drag to look · V chart · F light · Esc pause' : 'WASD move · Shift run · E use · F light · Tab pets · B store · I items · R recipes' + (G.mode === 'story' ? ' · J journal' : '') + (G.mode === 'sandbox' ? ' · P sandbox' : '') + ' · H help · Esc pause') + '</div>';
    if (!P.locked && !P.noLock && !modalEl) html += '<div class="clickhint">Click to look around</div>';
    UI.hud.innerHTML = html;
  };

  /* ---------------- pause ---------------- */
  UI.pause = function () {
    const m = UI.modal('Paused', '<div class="col"><button class="big" data-close>Resume</button><button class="big" data-a="save">Save</button><button class="big" data-a="set">Graphics &amp; Settings</button><button class="big" data-a="help">Controls</button><button class="big" data-a="ach">Achievements &amp; Stats</button>' + (K.game.mode !== 'vet' ? '<button class="big" data-a="rec">Recipe Book</button>' : '') + '<button class="big danger" data-a="quit">Save &amp; Quit to Menu</button></div>');
    m.querySelector('[data-a=save]').onclick = () => K.game.save();
    m.querySelector('[data-a=set]').onclick = () => UI.openSettings();
    m.querySelector('[data-a=help]').onclick = () => UI.openHelp();
    m.querySelector('[data-a=ach]').onclick = () => UI.openAchievements();
    const r = m.querySelector('[data-a=rec]'); if (r) r.onclick = () => UI.openRecipeBook();
    m.querySelector('[data-a=quit]').onclick = () => { UI.closeModal(true); K.game.quitToMenu(); };
  };
  UI.openHelp = function () {
    UI.modal('How to Play', '<div class="help"><p><b>Look</b> with the mouse (click the screen; if your browser blocks pointer lock, hold the button and drag). <b>WASD</b> moves, <b>Shift</b> runs, <b>E</b> uses whatever is under the crosshair, <b>F</b> toggles the flashlight.</p>' +
      '<p><b>Caring:</b> look at a pet and press E. Every animal has needs: food, water, cleanliness, fun, rest, health and bond. Harder breeds (■■■■□+) need more and trust less. Neglected animals get sick, and at night… they change. If the horror setting is on, a pet that dies does not leave.</p>' +
      '<p><b>The house:</b> the laptop in the bedroom is the Pet Store (or press B). Cook home-made meals at the kitchen stove. The fridge and the bathroom cabinet open your inventory. Sleep in the bed after dark. Light switches are by each door. Candles, salt and night lights calm the dread.</p>' +
      '<p><b>Modes:</b> Story (a different five-chapter story for each animal type), Sandbox (everything free, P for the god panel), Vet (diagnose night-shift patients; read charts carefully).</p>' +
      '<p><b>Keys:</b> Tab pets · I inventory · B store · R recipes · J journal · P sandbox · V vet chart · L achievements · H help · Esc pause · Ctrl/X crouch · Z or right mouse zoom · O photo mode (C to capture) · 1–9 care actions. Gamepads work too: left stick move, right stick look, A use, B/X light, Y pets, Start pause.</p><p><b>Also:</b> pets have personalities, favourite foods and age stages; train tricks with treats; dress them in collars; earn money with odd jobs on the laptop; answer the hallway phone (it is also a vet hotline).</p></div>', { cls: 'wide' });
  };

  /* ---------------- settings ---------------- */
  UI.gpu = function () { try { const gl = K.gfx.renderer.getContext(); const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'unknown'; } catch (err) { return 'unknown'; } };
  UI.openSettings = function () {
    const s = K.gfx.s;
    const sl = (k, label, min, max, step, fmt) => '<label class="set"><span>' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + s[k] + '"><em>' + (fmt ? fmt(s[k]) : s[k]) + '</em></label>';
    const tg = (k, label) => '<label class="set"><span>' + label + '</span><button class="tog' + (s[k] ? ' on' : '') + '" data-t="' + k + '">' + (s[k] ? 'ON' : 'OFF') + '</button></label>';
    const ch = (k, label, opts) => '<label class="set"><span>' + label + '</span><div class="seg">' + opts.map(o => '<button data-c="' + k + '" data-v="' + o[0] + '" class="' + (String(s[k]) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>').join('') + '</div></label>';
    const html = '<div class="presets">' + K.gfx.ORDER.map(p => '<button data-p="' + p + '" class="' + (s.preset === p ? 'on' : '') + '">' + K.gfx.PRESETS[p].label + '</button>').join('') + '</div>' +
      '<div class="cols"><div><h4>Graphics</h4>' +
      sl('res', 'Resolution scale', 0.35, 2, 0.05, v => Math.round(v * 100) + '%') +
      ch('shadows', 'Shadows', [[0, 'Off'], [1, 'Hard'], [2, 'Soft']]) +
      ch('shadowSize', 'Shadow map', [[512, '512'], [1024, '1K'], [2048, '2K'], [4096, '4K']]) +
      sl('fur', 'Fur shell layers', 0, 64, 1) + sl('segments', 'Model detail', 8, 64, 2) +
      ch('tex', 'Texture resolution', [[128, '128'], [256, '256'], [512, '512'], [1024, '1K'], [2048, '2K']]) +
      ch('mat', 'Materials', [['lambert', 'Simple'], ['standard', 'PBR'], ['physical', 'PBR+ (wet eyes, clearcoat)']]) +
      tg('post', 'Post-processing') + tg('aa', 'Anti-aliasing') + tg('flashShadow', 'Flashlight shadows') +
      sl('grain', 'Film grain', 0, 0.2, 0.01) + sl('ca', 'Chromatic aberration', 0, 2, 0.1) + sl('lights', 'Room light budget', 1, 10, 1) + sl('drawDist', 'Draw distance (m)', 15, 150, 5) + sl('maxPets', 'Max pets', 2, 24, 1) + sl('furDensity', 'Fur density', 0.5, 2, 0.1) + sl('brightness', 'Brightness', 0.5, 2, 0.05) + sl('gamma', 'Gamma', 0.7, 1.4, 0.02) + sl('vignette', 'Vignette', 0, 2, 0.1) + sl('fogMul', 'Fog density', 0, 2, 0.1) + ch('fpsCap', 'FPS cap', [[0, 'Off'], [30, '30'], [60, '60'], [120, '120']]) + tg('dynRes', 'Dynamic resolution') +
      '</div><div><h4>Gameplay</h4>' + sl('fov', 'Field of view', 50, 110, 1) + sl('sens', 'Mouse sensitivity', 0.2, 3, 0.05) + tg('invertY', 'Invert Y') + tg('bob', 'Head bob') +
      ch('horror', 'Horror intensity', [[0, 'Off (cozy)'], [1, 'Mild'], [2, 'Full']]) + sl('volume', 'Volume', 0, 1, 0.05, v => Math.round(v * 100) + '%') + tg('fps', 'Show FPS') + tg('stats', 'Render stats') + tg('jumpScares', 'Jump scares') + tg('reduceFlicker', 'Reduce flicker (photosensitive)') + tg('subtitles', 'Sound subtitles') + tg('smoothing', 'Mouse smoothing') + tg('shake', 'Camera shake') + tg('crosshair', 'Crosshair') + tg('hints', 'Tutorial tips') + sl('uiScale', 'UI scale', 0.7, 1.5, 0.05) + '<div class="row"><button class="small" data-reset>Reset all settings</button></div>' +
      '<p class="dim">GPU: ' + esc(UI.gpu()) + '</p><p class="dim">Fur shells, model detail, textures and materials rebuild the animals. Potato renders at half resolution with simple materials; Supercomputer supersamples at 2x with 48 fur layers and 4K shadows.</p></div></div>';
    UI.modal('Graphics &amp; Settings', html, { cls: 'wide' });
    const m = modalEl;
    m.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { K.gfx.setPreset(b.dataset.p); UI.openSettings(); });
    m.querySelector('[data-reset]').onclick = () => { U.store.del('kept_gfx_v1'); K.gfx.load(); K.gfx.apply(true); UI.openSettings(); };
    m.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { i.nextSibling.textContent = i.value; }; i.onchange = () => { K.gfx.set(i.dataset.k, +i.value); if (i.dataset.k === 'volume') K.audio.setVolume(+i.value); UI.openSettings(); }; });
    m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { K.gfx.set(b.dataset.t, !s[b.dataset.t]); UI.openSettings(); });
    m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const v = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; K.gfx.set(b.dataset.c, v); UI.openSettings(); });
  };

  /* ---------------- care ---------------- */
  UI.statBars = function (p) {
    const s = p.rec.stats;
    return '<div class="stats">' + K.Pet.STATS.map(k => '<div class="st"><span>' + esc(p.sp.labels[k]) + '</span><div class="bar ' + k + (s[k] < 25 ? ' low' : '') + '"><i style="width:' + Math.round(s[k]) + '%"></i></div><em>' + Math.round(s[k]) + '</em></div>').join('') + '</div>';
  };
  UI.openCare = function (pet) {
    const draw = () => {
      if (!K.game.pets.includes(pet)) { UI.closeModal(); return; }
      const r = pet.rec, a = r.ailment ? D().ailmentById[r.ailment] : null;
      const age = Math.floor((r.ageMin || 0) / 1440);
      const html = '<div class="care"><div class="chead"><div><h2>' + esc(r.name) + '</h2><div class="meta">' + esc(pet.breed.name) + ' · ' + esc(pet.sp.name) + ' · ' + U.stars(pet.diff) + ' · ' + age + ' day' + (age === 1 ? '' : 's') + ' with you</div>' +
        '<div class="meta">' + esc(K.extras.ageStage(r)) + ' · ' + esc(K.extras.trait(r).name) + ' (' + esc(K.extras.trait(r).desc) + ') · Mood: ' + esc(K.extras.mood(pet)) + (K.extras.favFood(r) ? ' · Loves: ' + esc(D().itemById[K.extras.favFood(r)].name) : '') + (r.tricks && r.tricks.length ? ' · Tricks: ' + esc(r.tricks.join(', ')) : '') + (r.collar ? ' · Wearing: ' + esc(D().itemById[r.collar].name) : '') + '</div>' + (a ? '<div class="ail">Unwell: ' + esc(a.report) + (r.hinted ? ' (hotline: ' + esc(a.name) + ')' : ' — the hallway phone connects to a vet hotline.') + '</div>' : '') + (r.dead ? '<div class="ail">It doesn’t breathe. It still watches you.</div>' : '') + (pet.uncanny > 0.5 ? '<div class="ail">Something is wrong with the way it is looking at you.</div>' : '') + '</div><button class="small" data-rn>Rename</button></div>' +
        UI.statBars(pet) + '<div class="acts">' + (!r.dead && pet.available().some(x => x.id === 'feed') ? '<button data-quick>Quick feed</button>' : '') + pet.available().map(x => '<button data-act="' + x.id + '">' + esc(x.label) + '</button>').join('') + '</div><div class="sub"></div></div>';
      UI.modal(esc(r.name), html, { cls: 'wide' });
      modalEl.querySelector('[data-rn]').onclick = () => { const h = modalEl.querySelector('.chead h2'); h.innerHTML = '<input class="rn" maxlength="18" value="' + esc(r.name) + '"> <button class="small" data-ok>OK</button>'; const inp = h.querySelector('input'); inp.focus(); inp.select(); const ok = () => { if (inp.value.trim()) r.name = inp.value.trim().slice(0, 18); draw(); }; h.querySelector('[data-ok]').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); }; };
      const qf = modalEl.querySelector('[data-quick]'); if (qf) qf.onclick = () => { const fav = K.extras.favFood(r); const foods = K.game.ownedFor('meal', pet.sp.id).concat(K.game.ownedFor('food', pet.sp.id)); const pick = foods.find(f => f.id === fav) || foods[0]; if (pick) pet.act('feed', pick.id); else UI.toast('No suitable food. Open the store (B).'); draw(); };
      modalEl.querySelectorAll('[data-act]').forEach(b => {
        b.onclick = () => {
        const id = b.dataset.act;
        const def = K.ACTIONS[id];
        if (def && def.item) return itemSub(id, def.item);
        if (id === 'rehome' || id === 'letgo') { if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Are you sure?'; return; } }
        const ok = pet.act(id);
        if (ok && (id === 'call' || id === 'sleep' || id === 'letgo' || id === 'rehome')) UI.closeModal(); else draw();
        };
      });
    };
    const itemSub = (id, cats) => {
      const sub = modalEl.querySelector('.sub');
      const items = cats.reduce((a, c) => a.concat(K.game.ownedFor(c, pet.sp.id)), []);
      if (id === 'medicate' && K.game.has('vet_visit')) items.push(D().itemById.vet_visit);
      sub.innerHTML = '<h4>' + (id === 'medicate' ? 'Choose a medicine' : id === 'collar' ? 'Choose an accessory' : 'Choose food') + '</h4>' + (items.length ? '<div class="ilist">' + items.map(it => '<button data-i="' + it.id + '">' + esc(it.name) + ' <em>×' + K.game.count(it.id) + '</em></button>').join('') + '</div>' : '<p class="dim">You have nothing suitable for a ' + esc(pet.sp.name.toLowerCase()) + '.</p>') + '<button class="small" data-shop>Open store</button>' + (id === 'feed' ? ' <button class="small" data-cook>Kitchen</button>' : '');
      sub.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { pet.act(id, b.dataset.i); draw(); });
      sub.querySelector('[data-shop]').onclick = () => UI.openStore(id === 'medicate' ? 'med' : id === 'collar' ? 'accessory' : 'food', pet.sp.id);
      const ck = sub.querySelector('[data-cook]'); if (ck) ck.onclick = () => UI.openRecipeBook(pet.sp.id);
    };
    draw();
  };
  UI.openPetPicker = function (action) {
    const ps = K.game.pets.filter(p => !p.rec.dead && p.available().some(a => a.id === action));
    if (!ps.length) { UI.toast('None of your pets can do that here.'); return; }
    UI.modal('Which pet?', '<div class="ilist">' + ps.map((p, i) => '<button data-i="' + i + '">' + esc(p.rec.name) + ' <em>' + esc(p.breed.name) + '</em></button>').join('') + '</div>');
    modalEl.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ps[+b.dataset.i].act(action); UI.closeModal(); });
  };
  UI.openPetList = function () {
    const G = K.game;
    const urg = p => { const s = p.rec.stats; return p.rec.dead ? 999 : Math.min(s.hunger, s.thirst, s.hygiene, s.health) - (p.rec.ailment ? 50 : 0); };
    G.pets.sort((a, b) => urg(a) - urg(b));
    UI.modal('Your Pets (' + G.pets.length + '/' + G.maxPets() + ')', (G.pets.length ? '<div class="row"><button class="small" data-wall>Water everyone</button><button class="small" data-fall>Feed everyone</button></div>' : '') + (G.pets.length ? '<div class="plist2">' + G.pets.map((p, i) => '<div class="prow"><div><b>' + esc(p.rec.name) + '</b> <span class="dim">' + esc(p.breed.name) + ' · ' + esc((G.world.roomAt(p.pos.x, p.pos.z) && G.world.rooms[G.world.roomAt(p.pos.x, p.pos.z)].name) || '?') + '</span></div>' + UI.statBars(p) + '<div class="row"><button class="small" data-c="' + i + '">Care</button>' + (p.habitat === 'free' && !p.rec.dead ? '<button class="small" data-f="' + i + '">Call</button>' : '') + '</div></div>').join('') + '</div>' : '<p>No pets yet. Open the store (B) to adopt.</p>'), { cls: 'wide' });
    modalEl.querySelectorAll('[data-c]').forEach(b => b.onclick = () => UI.openCare(G.pets[+b.dataset.c]));
    modalEl.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { G.pets[+b.dataset.f].act('call'); UI.closeModal(); });
    const wa = modalEl.querySelector('[data-wall]'); if (wa) wa.onclick = () => { G.pets.forEach(p => { if (!p.rec.dead) p.act('water'); }); UI.openPetList(); };
    const fa = modalEl.querySelector('[data-fall]'); if (fa) fa.onclick = () => { G.pets.forEach(p => { if (p.rec.dead) return; const f = G.ownedFor('meal', p.sp.id).concat(G.ownedFor('food', p.sp.id))[0]; if (f) p.act('feed', f.id); }); UI.openPetList(); };
  };

  /* ---------------- store ---------------- */
  const TABS = [['pets', 'Pets'], ['food', 'Food'], ['treat', 'Treats'], ['toy', 'Toys'], ['care', 'Care'], ['med', 'Medicine'], ['accessory', 'Accessories'], ['supply', 'Supplies'], ['ingredient', 'Ingredients'], ['jobs', 'Odd Jobs']];
  UI.openStore = function (tab, sid) {
    tab = tab || 'pets';
    const G = K.game;
    const mine = {}; G.pets.forEach(p => { mine[p.sp.id] = 1; });
    let onlyMine = sid ? true : Object.keys(mine).length > 0;
    let q = '';
    const draw = () => {
      let body = '';
      const deal = K.extras.deal();
      if (tab === 'jobs') {
        body = '<p class="dim">Work from the laptop to earn money. Time passes while you work, and your pets keep needing you.</p><div class="shop">' + K.extras.jobs().map(j => '<div class="sitem"><div><b>' + esc(j.name) + '</b><span class="dim">' + Math.round(j.mins / 6) / 10 + ' hours</span></div><div class="buy"><em>+$' + j.pay + '</em><button data-job="' + j.i + '">Work</button></div></div>').join('') + '</div>';
      } else if (tab === 'pets') {
        body = '<div class="sgrid small">' + D().species.map(s => '<button class="scard" data-s="' + s.id + '"><b>' + esc(s.plural) + '</b><span>from ' + U.money(Math.min.apply(null, D().breeds[s.id].map(b => b.price))) + '</span></button>').join('') + '</div>';
      } else {
        const items = D().items.filter(i => i.cat === tab && (!q || i.name.toLowerCase().indexOf(q) >= 0) && (!onlyMine || i.for === 'all' || (sid ? D().itemFor(i, sid) : Object.keys(mine).some(m => D().itemFor(i, m)))));
        body = (deal ? '<div class="deal">Deal of the day: ' + esc(D().itemById[deal.id].name) + ' — 40% off</div>' : '') + '<div class="row"><input class="ssearch" placeholder="Search…" value="' + esc(q) + '"></div><label class="set inline"><button class="tog' + (onlyMine ? ' on' : '') + '" data-mine>' + (onlyMine ? 'Showing items for my pets' : 'Showing everything') + '</button></label><div class="shop">' + items.map(i => '<div class="sitem"><div><b>' + esc(i.name) + '</b><span class="dim">' + esc(i.desc) + (i.for !== 'all' ? ' · for: ' + i.for.map(f => D().speciesById[f] ? D().speciesById[f].plural : f).join(', ') : '') + '</span></div><div class="buy"><em>' + (deal && deal.id === i.id ? '<s>' + U.money(i.price) + '</s> ' + U.money(Math.round(i.price * 0.6)) : U.money(i.price)) + (i.uses > 1 ? ' / ' + i.uses : '') + '</em><span>own ' + (i.uses === 0 ? (G.has(i.id) ? '✓' : '—') : G.count(i.id)) + '</span><button data-b="' + i.id + '">Buy</button>' + (i.uses !== 0 ? '<button data-b5="' + i.id + '">×5 ' + U.money(i.price * 5) + '</button>' : '') + '</div></div>').join('') + '</div>';
      }
      UI.modal('Hollow Lane Pet Supply — ' + U.money(G.state.money), '<div class="tabs">' + TABS.map(t => '<button data-tab="' + t[0] + '" class="' + (t[0] === tab ? 'on' : '') + '">' + t[1] + '</button>').join('') + '</div>' + body, { cls: 'wide' });
      const m = modalEl;
      m.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
      m.querySelectorAll('[data-s]').forEach(b => b.onclick = () => UI.breedPicker(b.dataset.s, 'Adopt', (br, name) => { if (G.adopt(br.id, name, G.mode === 'sandbox')) UI.closeModal(); }, G.mode !== 'sandbox'));
      m.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (G.buy(b.dataset.b)) draw(); });
      m.querySelectorAll('[data-b5]').forEach(b => b.onclick = () => { if (G.buy(b.dataset.b5, 5)) draw(); });
      const mb = m.querySelector('[data-mine]'); if (mb) mb.onclick = () => { onlyMine = !onlyMine; sid = null; draw(); };
      const ss = m.querySelector('.ssearch'); if (ss) { ss.oninput = () => { q = ss.value.toLowerCase(); const pos = ss.selectionStart; draw(); const n = modalEl.querySelector('.ssearch'); n.focus(); n.setSelectionRange(pos, pos); }; }
      m.querySelectorAll('[data-job]').forEach(b => b.onclick = () => K.extras.doJob(+b.dataset.job));
    };
    draw();
  };

  /* ---------------- inventory ---------------- */
  UI.openInventory = function (filter) {
    const G = K.game;
    const draw = () => {
      const ids = Object.keys(G.state.inv).filter(id => D().itemById[id] && (!filter || D().itemById[id].cat === filter));
      const groups = {};
      ids.forEach(id => { const it = D().itemById[id]; (groups[it.cat] = groups[it.cat] || []).push(it); });
      const html = ids.length ? Object.keys(groups).map(c => '<h4>' + esc(D().CAT_LABEL[c] || c) + '</h4><div class="inv">' + groups[c].map(it => '<div class="iv"><span>' + esc(it.name) + (Array.isArray(it.for) && it.for.length < 6 ? '<small class="dim"> — ' + esc(it.for.map(f => D().speciesById[f].name).join(', ')) + '</small>' : '') + '</span><em>' + (it.uses === 0 ? 'owned' : '×' + G.count(it.id)) + '</em>' + (it.cat === 'supply' ? '<button class="small" data-u="' + it.id + '">Use</button>' : '') + '</div>').join('') + '</div>').join('') : '<p class="dim">Empty. The pantry smells faintly of copper.</p>';
      UI.modal(filter === 'med' ? 'Medicine Cabinet' : 'Inventory', html + '<div class="row"><button class="small" data-st>Open store</button></div>', { cls: 'wide' });
      modalEl.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { G.useSupply(b.dataset.u); UI.closeModal(); });
      modalEl.querySelector('[data-st]').onclick = () => UI.openStore(filter || 'food');
    };
    draw();
  };

  /* ---------------- kitchen & recipes ---------------- */
  UI.openKitchen = function () { UI.openRecipeBook(null, true); };
  UI.openRecipeBook = function (sid, kitchen) {
    const G = K.game, inGame = G.running && G.mode !== 'vet';
    const mine = {}; if (inGame) G.pets.forEach(p => { mine[p.sp.id] = 1; });
    let filter = sid || (inGame && Object.keys(mine).length ? 'mine' : 'all');
    let sel = null;
    const draw = () => {
      const list = D().recipes.filter(r => filter === 'all' || (filter === 'mine' ? r.for.some(f => mine[f]) : r.for.indexOf(filter) >= 0));
      if (!sel || list.indexOf(sel) < 0) sel = list[0];
      const chips = '<div class="tabs"><button data-f="all" class="' + (filter === 'all' ? 'on' : '') + '">All</button>' + (inGame ? '<button data-f="mine" class="' + (filter === 'mine' ? 'on' : '') + '">My pets</button>' : '') + D().species.map(s => '<button data-f="' + s.id + '" class="' + (filter === s.id ? 'on' : '') + '">' + esc(s.plural) + '</button>').join('') + '</div>';
      let detail = '<p class="dim">No recipes for this filter.</p>';
      if (sel) {
        const miss = inGame ? G.missing(sel) : {};
        detail = '<h2>' + esc(sel.name) + '</h2><div class="meta">For: ' + sel.for.map(f => D().speciesById[f].plural).join(', ') + ' · makes ' + sel.servings + ' serving' + (sel.servings > 1 ? 's' : '') + ' · ' + Object.keys(sel.eff).map(k => k + ' ' + (sel.eff[k] > 0 ? '+' : '') + sel.eff[k]).join(', ') + '</div>' +
          '<h4>Ingredients</h4><ul class="ing">' + Object.keys(sel.ing).map(k => '<li class="' + (inGame ? (miss[k] ? 'miss' : 'have') : '') + '">' + esc(D().itemById[k].name) + (sel.ing[k] > 1 ? ' ×' + sel.ing[k] : '') + (inGame ? ' <em>(have ' + G.count(k) + ')</em>' : '') + '</li>').join('') + '</ul>' +
          '<h4>Method</h4><ol class="steps">' + sel.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol><p class="note">' + esc(sel.note) + '</p>' +
          (inGame ? '<div class="row">' + (Object.keys(miss).length ? '<button class="big" data-bm>Buy missing ingredients</button>' : '') + '<button class="big" data-cook ' + (Object.keys(miss).length || !kitchen ? 'disabled' : '') + '>' + (kitchen ? 'Cook it' : 'Cook at the stove') + '</button></div>' : '') + '<div class="row"><button class="small" data-dl>Download recipe (.txt)</button></div>';
      }
      UI.modal(kitchen ? 'Kitchen — Home-made Meals' : 'Recipe Book', chips + '<div class="recipes"><div class="rlist">' + list.map(r => '<button class="' + (r === sel ? 'on' : '') + '" data-r="' + r.id + '">' + esc(r.name) + '<em>' + r.for.map(f => D().speciesById[f].name).join(', ') + '</em></button>').join('') + '</div><div class="rdetail">' + detail + '</div></div><p class="warn">' + esc(D().RECIPE_WARNING) + '</p>', { cls: 'wide' });
      const m = modalEl;
      m.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; sel = null; draw(); });
      m.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { sel = D().recipeById[b.dataset.r]; draw(); });
      const bm = m.querySelector('[data-bm]'); if (bm) bm.onclick = () => { if (G.buyMissing(sel.id)) draw(); };
      const ck = m.querySelector('[data-cook]'); if (ck) ck.onclick = () => { if (G.cook(sel.id)) draw(); };
      const dl = m.querySelector('[data-dl]'); if (dl) dl.onclick = () => { const txt = sel.name + '\nFor: ' + sel.for.join(', ') + ' (' + sel.servings + ' servings)\n\nIngredients:\n' + Object.keys(sel.ing).map(k => '- ' + D().itemById[k].name + (sel.ing[k] > 1 ? ' x' + sel.ing[k] : '')).join('\n') + '\n\nMethod:\n' + sel.steps.map((x, i) => (i + 1) + '. ' + x).join('\n') + '\n\nNote: ' + sel.note + '\n\n' + D().RECIPE_WARNING + '\n'; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = sel.id + '.txt'; document.body.appendChild(a); a.click(); a.remove(); };
    };
    draw();
  };

  /* ---------------- journal ---------------- */
  UI.openJournal = function () {
    const s = K.game.state.story; if (!s) return;
    UI.modal('Journal — ' + esc(D().stories[s.sid].title), '<div class="obj2"><h4>Current objectives</h4>' + K.story.objectives().map(o => '<div>' + (o.done ? '■ ' : '□ ') + esc(o.text) + '</div>').join('') + '</div><div class="journal"><p><i>' + esc(D().stories[s.sid].intro) + '</i></p>' + s.journal.map(j => '<h4>' + esc(j.title) + '</h4><p>' + esc(j.text) + '</p>').join('') + '</div>', { cls: 'wide' });
  };

  /* ---------------- sandbox ---------------- */
  UI.openSandbox = function () {
    const G = K.game, f = G.state.flags;
    const html = '<div class="cols"><div><h4>World</h4><label class="set"><span>Time of day</span><input type="range" data-time min="0" max="23.5" step="0.5" value="' + G.hour().toFixed(1) + '"><em>' + U.fmtClock(G.state.time) + '</em></label>' +
      '<label class="set"><span>Time speed</span><div class="seg">' + [[0, 'Frozen'], [1, '1x'], [5, '5x'], [20, '20x'], [60, '60x']].map(o => '<button data-ts="' + o[0] + '" class="' + (f.timeScale === o[0] ? 'on' : '') + '">' + o[1] + '</button>').join('') + '</div></label>' +
      '<label class="set"><span>Need decay</span><div class="seg">' + [[0, 'Off'], [0.5, 'Half'], [1, 'Normal'], [2, 'Double']].map(o => '<button data-dc="' + o[0] + '" class="' + (f.decay === o[0] ? 'on' : '') + '">' + o[1] + '</button>').join('') + '</div></label>' +
      '<label class="set"><span>Pets can die</span><button class="tog' + (!f.noDeath ? ' on' : '') + '" data-nd>' + (!f.noDeath ? 'YES' : 'NO') + '</button></label>' +
      '<label class="set"><span>Random illness</span><button class="tog' + (f.illness ? ' on' : '') + '" data-il>' + (f.illness ? 'ON' : 'OFF') + '</button></label>' +
      '<label class="set"><span>Horror</span><div class="seg">' + [[0, 'Off'], [1, 'Mild'], [2, 'Full']].map(o => '<button data-hr="' + o[0] + '" class="' + (K.gfx.s.horror === o[0] ? 'on' : '') + '">' + o[1] + '</button>').join('') + '</div></label>' +
      '</div><div><h4>Pets &amp; items</h4><div class="col"><button data-a="adopt">Adopt any animal (free)</button><button data-a="fill">Fill every need</button><button data-a="heal">Heal &amp; cure all</button><button data-a="sick">Make a random pet sick</button><button data-a="items">Give 10 of every item</button><button data-a="revive">Bring the dead back (wrong)</button><button data-a="all">Adopt one of every animal</button></div><h4>Teleport</h4><div class="acts">' + Object.keys(G.world.rooms).map(r => '<button data-tp="' + r + '">' + esc(G.world.rooms[r].name) + '</button>').join('') + '</div><h4>Weather</h4><div class="acts">' + [['auto', 'Auto'], ['clear', 'Clear'], ['storm', 'Storm']].map(o => '<button data-w="' + o[0] + '" class="' + ((f.weather || 'auto') === o[0] ? 'on' : '') + '">' + o[1] + '</button>').join('') + '</div>' +
      '<h4>Trigger</h4><div class="acts">' + ['flicker', 'blackout', 'knock', 'slam', 'whisper', 'figure', 'window', 'tv', 'steps', 'petStare'].map(e => '<button data-e="' + e + '">' + e + '</button>').join('') + '</div></div></div>';
    UI.modal('Sandbox Panel', html, { cls: 'wide' });
    const m = modalEl;
    const ti = m.querySelector('[data-time]'); ti.onchange = () => { G.state.time = Math.floor(G.state.time / 1440) * 1440 + (+ti.value) * 60; G.world.setTime(G.state.time); UI.openSandbox(); };
    m.querySelectorAll('[data-ts]').forEach(b => b.onclick = () => { f.timeScale = +b.dataset.ts; UI.openSandbox(); });
    m.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => { f.decay = +b.dataset.dc; UI.openSandbox(); });
    m.querySelector('[data-nd]').onclick = () => { f.noDeath = !f.noDeath; UI.openSandbox(); };
    m.querySelector('[data-il]').onclick = () => { f.illness = !f.illness; UI.openSandbox(); };
    m.querySelectorAll('[data-hr]').forEach(b => b.onclick = () => { K.gfx.set('horror', +b.dataset.hr); UI.openSandbox(); });
    m.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { UI.closeModal(); setTimeout(() => K.horror.fire(b.dataset.e, {}), 400); });
    m.querySelector('[data-a=adopt]').onclick = () => UI.speciesGrid('Adopt (free)', sid => UI.breedPicker(sid, 'Adopt (free)', (b, name) => { UI.closeModal(); G.adopt(b.id, name, true); }));
    m.querySelector('[data-a=fill]').onclick = () => { G.pets.forEach(p => K.Pet.STATS.forEach(k => { if (k !== 'bond') p.rec.stats[k] = 100; })); UI.toast('Every bowl full. Every pet content.'); };
    m.querySelector('[data-a=heal]').onclick = () => { G.pets.forEach(p => { p.rec.ailment = null; p.rec.stats.health = 100; }); UI.toast('All healed.'); };
    m.querySelector('[data-a=sick]').onclick = () => { const ps = G.pets.filter(p => !p.rec.dead); if (ps.length) ps[Math.floor(Math.random() * ps.length)].getSick(); };
    m.querySelector('[data-a=items]').onclick = () => { D().items.forEach(i => { if (i.cat !== 'meal') G.add(i.id, i.uses === 0 ? 1 : 10); }); UI.toast('The delivery van leaves ten of everything.'); };
    m.querySelector('[data-a=all]').onclick = () => { D().species.forEach(sp => { const br = D().breeds[sp.id]; G.adopt(br[Math.floor(Math.random() * br.length)].id, null, true); }); UI.closeModal(); };
    m.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { const r = G.world.rooms[b.dataset.tp]; K.player.pos.set(r.cx, 0, r.cz); G.world.collide(K.player.pos, 0.3); UI.closeModal(); });
    m.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { f.weather = b.dataset.w; if (G.state.weather) G.state.weather.until = 0; UI.openSandbox(); });
    m.querySelector('[data-a=revive]').onclick = () => { G.pets.forEach(p => { if (p.rec.dead) { p.rec.dead = false; p.rec.stats.health = 50; p.model.setGhost(false); } }); UI.toast('They come back. They come back different.'); K.horror.bump(30); };
  };

  /* ---------------- vet ---------------- */
  UI.openVet = function () {
    const V = K.vet, p = V.patient; if (!p) return;
    const sp = D().speciesById[p.breed.species];
    const opts = V.options();
    const draw = () => {
      const html = '<div class="vet"><div class="chart"><h2>' + esc(p.q.name) + '</h2><div class="meta">' + esc(p.breed.name) + ' · ' + esc(sp.name) + '</div><p><b>Owner:</b> ' + esc(p.q.owner) + '</p><p><b>Reported:</b> ' + esc(p.a.report) + '</p><p class="dim">Normal temperature: ' + esc(D().NORMAL_TEMP[p.breed.species]) + '</p>' +
        '<h4>Examination</h4><div class="acts">' + D().TOOLS.map(t => '<button data-tool="' + t.id + '" ' + (p.found[t.id] ? 'disabled' : '') + '>' + esc(t.name) + (t.cost ? ' ($' + t.cost + ')' : '') + '</button>').join('') + '</div>' +
        '<div class="finds">' + Object.keys(p.found).map(k => '<div><b>' + esc(D().TOOLS.find(t => t.id === k).name) + ':</b> ' + esc(p.found[k]) + '</div>').join('') + '</div><div class="dim">Test costs so far: $' + p.cost + ' · Waiting ' + Math.floor(p.t / 60) + ' min (fee drops while they wait)</div>' + (K.gfx.s.vetHints && Object.keys(p.found).length >= 2 ? '<div class="hintv">Hint: consider ' + esc(p.a.name) + ' or ' + esc(opts.diag.find(a => a !== p.a).name) + '.</div>' : '') + '<div class="row"><button class="small" data-ref>Reference book</button><button class="small tog' + (K.gfx.s.vetHints ? ' on' : '') + '" data-hints>Hints ' + (K.gfx.s.vetHints ? 'ON' : 'OFF') + '</button></div></div>' +
        '<div class="dx"><h4>Diagnosis</h4><select data-dx><option value="">— choose —</option>' + opts.diag.map(a => '<option value="' + a.id + '">' + esc(a.name) + '</option>').join('') + '</select>' +
        '<h4>Treatment</h4><select data-tx><option value="">— choose —</option>' + opts.tx.map(t => '<option>' + esc(t) + '</option>').join('') + '</select><button class="big" data-sub>Submit</button><p class="dim">Close this chart to walk around the room and look at the patient. Press V to reopen.</p></div></div>';
      UI.modal('Patient Chart', html, { cls: 'wide vetm', live: true });
      const m = modalEl;
      m.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { V.useTool(b.dataset.tool); const dx = m.querySelector('[data-dx]').value, tx = m.querySelector('[data-tx]').value; draw(); modalEl.querySelector('[data-dx]').value = dx; modalEl.querySelector('[data-tx]').value = tx; });
      m.querySelector('[data-ref]').onclick = () => UI.vetReference();
      m.querySelector('[data-hints]').onclick = () => { K.gfx.set('vetHints', !K.gfx.s.vetHints); draw(); };
      m.querySelector('[data-sub]').onclick = () => { const dx = m.querySelector('[data-dx]').value, tx = m.querySelector('[data-tx]').value; if (!dx || !tx) { UI.toast('Choose a diagnosis and a treatment.'); return; } UI.closeModal(true); V.submit(dx, tx); };
    };
    draw();
  };
  UI.vetResult = function (msg, cb) { UI.modal('Outcome', '<p>' + esc(msg) + '</p><button class="big" data-close>Next patient</button>', { onClose: cb, noClose: true }); };

  /* ---------------- improvement screens ---------------- */
  UI.vetReference = function () {
    const seen = (K.game.state && K.game.state.vet && K.game.state.vet.seen) || {};
    const list = D().ailments.filter(a => seen[a.id]);
    UI.modal('Vet Reference Book', '<p class="dim">Conditions you have diagnosed before. ' + list.length + ' / ' + D().ailments.length + ' known.</p>' + (list.length ? list.map(a => '<div class="sitem"><div><b>' + esc(a.name) + '</b><span class="dim">' + esc(Object.keys(a.findings).map(k => a.findings[k]).join(' ')) + '</span></div><div class="dim" style="max-width:40%">' + esc(a.tx) + '</div></div>').join('') : '<p>Empty. Every condition you see gets written down here.</p>') + '<div class="row"><button class="small" data-back>Back to chart</button></div>', { cls: 'wide', live: true });
    modalEl.querySelector('[data-back]').onclick = () => UI.openVet();
  };
  UI.openAchievements = function () {
    const X = K.extras, got = X.ACH.filter(a => X.ach[a.id]).length;
    const st = K.game.state ? K.game.state.stats : null;
    UI.modal('Achievements &amp; Stats', '<div class="cols"><div><h4>' + got + ' / ' + X.ACH.length + ' unlocked</h4>' + X.ACH.map(a => '<div class="ach' + (X.ach[a.id] ? ' got' : '') + '"><b>' + (X.ach[a.id] ? '■ ' : '□ ') + esc(a.name) + '</b> <span class="dim">' + esc(a.desc) + '</span></div>').join('') + '</div><div><h4>Lifetime</h4>' +
      '<div class="iv"><span>Time played</span><em>' + Math.round(X.meta.playMin) + ' min</em></div><div class="iv"><span>Animal types owned</span><em>' + Object.keys(X.meta.species).length + ' / ' + D().species.length + '</em></div><div class="iv"><span>Stories finished</span><em>' + Object.keys(X.meta.stories).length + ' / ' + D().species.length + '</em></div><div class="iv"><span>Times you saw it</span><em>' + X.meta.figures + '</em></div><div class="iv"><span>Photos taken</span><em>' + X.meta.photos + '</em></div>' +
      (st ? '<h4>This game</h4><div class="iv"><span>Meals cooked</span><em>' + st.cooked + '</em></div><div class="iv"><span>Items bought</span><em>' + st.bought + '</em></div><div class="iv"><span>Strange events</span><em>' + st.events + '</em></div><div class="iv"><span>Day</span><em>' + K.game.state.day + '</em></div>' : '') + '</div></div>', { cls: 'wide' });
  };
  UI.openBestiary = function () {
    UI.speciesGrid('Bestiary — browse every breed', sid => UI.breedPicker(sid, 'Bestiary', () => UI.toast('Adopt animals from the store in-game.'), false), false);
  };
  UI.renderStats = function () {
    const el = $('#rstats'); if (!el) return;
    if (!K.gfx.s.stats || !K.gfx.renderer) { el.style.display = 'none'; return; }
    const i = K.gfx.renderer.info; el.style.display = 'block';
    el.textContent = 'calls ' + (i.render && i.render.calls) + ' · tris ' + (i.render && i.render.triangles) + ' · geo ' + (i.memory && i.memory.geometries) + ' · tex ' + (i.memory && i.memory.textures) + ' · res ' + Math.round(K.gfx.pixelRatio() * 100) + '%';
  };
})(window.K);
