/* PetVerse 3D — user interface (HUD, panels, store, kitchen, story, vet, settings) */
PS.UI = (function () {
  const D = PS.data, G = PS.Game;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stars = n => '★'.repeat(n) + '<span class="dim">' + '★'.repeat(5 - n) + '</span>';
  const NEED_UI = [['hunger', '🍖', 'Hunger'], ['thirst', '💧', 'Thirst'], ['energy', '⚡', 'Energy'], ['hygiene', '🧼', 'Hygiene'], ['fun', '🎾', 'Fun'], ['social', '💞', 'Social'], ['health', '❤️', 'Health']];
  const UI = {};
  let modalKind = null, preview = null, storeState = { tab: 'adopt', sp: null, breed: null, q: '', mine: false };

  UI.init = function () {
    document.body.addEventListener('click', onClick);
    document.body.addEventListener('input', onInput);
    window.addEventListener('keydown', onKey);
    let lastClick = 0;
    PS.World.controls.onClick = e => {
      if (!G.s || G.s.mode === 'vet' || G.s.mode === 'menu' || (PS.Interact && PS.Interact.active())) return;
      const mess = PS.World.pickMess && PS.World.pickMess(e.clientX, e.clientY); if (mess) { PS.Interact.scoopMess(mess); return; }
      const objs = []; G.pets.forEach(p => p.pickables && objs.push(...p.pickables));
      const id = PS.World.pick(e.clientX, e.clientY, objs);
      if (id) { G.selected = id; UI.focusSelected(); UI.refreshPets(); UI.refreshPanel(); const p = G.sel(); p && PS.Audio && PS.Audio.voice(p, 'happy'); if (p) { p.anim.happy = 1; } }
      else if (e.shiftKey || performance.now() - lastClick < 380) { const p = G.sel(), gp = PS.World.groundPoint(e.clientX, e.clientY); if (p && gp) { G.action(p, 'goHere', gp); PS.World.fx.spawn('spark', gp.clone().setY(.05), 3, { size: .1 }); } }
      lastClick = performance.now();
    };
  };

  /* ---------------- menu ---------------- */
  UI.showMenu = function () {
    $('#menu').classList.remove('hidden'); $('#hud').classList.add('hidden'); $('#petList').classList.add('hidden'); $('#petPanel').classList.add('hidden'); $('#vetPanel').classList.add('hidden'); $('#storyCard').classList.add('hidden');
    const presets = Object.entries(PS.PRESETS).map(([k, p]) => `<button class="pill ${G.settings.preset === k ? 'on' : ''}" data-act="preset" data-id="${k}" title="${esc(p.desc)}">${p.label}</button>`).join('');
    const nBreeds = Object.values(D.BREEDS).reduce((a, b) => a + b.length, 0);
    $('#menu').innerHTML = `
      <div class="menu-card">
        <div class="logo">🐾 PetVerse <span>3D</span></div>
        <p class="tag">A 3D pet life simulator — ${D.CAT_BREEDS.length} cat breeds, ${D.DOG_BREEDS.length} dog breeds and ${D.SPECIES_ORDER.length - 2} more species. ${nBreeds} animals in total.</p>
        <div class="menu-btns">
          ${G.hasSave() ? '<button class="big primary" data-act="continue">▶ Continue</button>' : ''}
          <button class="big" data-act="mode" data-id="sandbox"><b>🧪 Sandbox</b><small>Unlimited coins, every animal, time & needs controls</small></button>
          <button class="big" data-act="storyPick"><b>📖 Story Mode</b><small>A different story for each of the ${D.SPECIES_ORDER.length} animal types</small></button>
          <button class="big" data-act="mode" data-id="vet"><b>🏥 Vet Clinic</b><small>Examine, test, diagnose and treat patients</small></button>
        </div>
        <div class="menu-gfx"><div class="lbl">Graphics</div><div class="pills">${presets}</div><div class="desc" id="presetDesc">${esc((PS.PRESETS[G.settings.preset] || { desc: 'Custom settings' }).desc)}</div></div>
        <p class="foot">Drag to orbit · right-drag / shift-drag to pan · scroll to zoom · click a pet to select</p>
      </div>`;
  };
  UI.hideMenu = function () { $('#menu').classList.add('hidden'); $('#hud').classList.remove('hidden'); };

  UI.onModeChange = function () {
    if (!G.s || G.s.mode === 'menu') return;
    UI.hideMenu();
    const vet = G.s.mode === 'vet';
    $('#petList').classList.toggle('hidden', vet); $('#petPanel').classList.toggle('hidden', vet || !G.sel());
    $('#vetPanel').classList.toggle('hidden', !vet); $('#storyCard').classList.toggle('hidden', !G.s.story);
    UI.refreshHUD(); UI.refreshPets(); UI.refreshPanel(); UI.refreshStory(); if (vet) UI.refreshVet();
    if (!vet && G.sel()) UI.focusSelected();
    if (G.s.mode === 'story' && G.s.story && !G.s.story._intro) { G.s.story._intro = 1; const st = D.STORIES[G.s.story.species]; UI.storyDialog({ title: st.title, text: st.intro + '<br><br><b>Chapter 1: ' + esc(st.chapters[0].t) + '</b><br>' + esc(st.chapters[0].s) }); }
  };

  /* ---------------- HUD ---------------- */
  UI.refreshHUD = function () {
    if (!G.s || G.s.mode === 'menu') return;
    const m = G.s.mode, vet = m === 'vet';
    const speeds = [0, 1, 3, 10, 30].concat(m === 'sandbox' ? [60] : []);
    $('#hud').innerHTML = `
      <div class="hud-l"><span class="brand">🐾 PetVerse</span><span class="badge">${{ sandbox: '🧪 Sandbox', story: '📖 Story', vet: '🏥 Vet Clinic' }[m]}</span></div>
      <div class="hud-c">${vet ? `<span class="rep">Reputation ${stars(Math.round(G.s.vet.rep))}</span><span class="dim">Cases ${G.s.vet.correct}/${G.s.vet.cases}</span>` :
        `<span id="clock"></span><span class="speeds">${speeds.map(s => `<button class="sp ${G.s.speed === s ? 'on' : ''}" data-act="speed" data-id="${s}">${s === 0 ? '⏸' : s + '×'}</button>`).join('')}</span>`}</div>
      <div class="hud-r"><span class="coins">🪙 ${m === 'sandbox' ? '∞' : Math.floor(G.s.coins).toLocaleString()}</span>
        ${vet ? '' : `<button data-act="store" title="Pet store">🛒<span>Store</span></button><button data-act="kitchen" title="Recipes">🍳<span>Kitchen</span></button><button data-act="bag" title="Inventory">🎒<span>Bag</span></button>`}
        ${m === 'story' ? '<button data-act="journal">📖<span>Story</span></button><button data-act="work" title="Work a 4h shift for coins">💼<span>Work</span></button>' : ''}
        ${m === 'sandbox' ? '<button data-act="sandbox">🧪<span>Tools</span></button>' : ''}
        ${vet ? '' : '<button data-act="careAll" title="Quick-care: feed & water everyone">🧺<span>Care all</span></button>'}
        <button data-act="progress" title="Quests, achievements, journal & stats">🏆<span>Progress</span></button>
        <button data-act="photo" title="Photo mode">📷</button><button data-act="help" title="How to play">❓</button>
        <button data-act="settings" title="Settings">⚙️</button><button data-act="toMenu" title="Main menu">☰</button></div>`;
    UI.refreshClock();
  };
  UI.refreshClock = function () {
    const c = $('#clock'); if (!c || !G.s) return;
    const h = G.hour, hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
    const S = PS.data.SEASONS[G.season ? G.season() : 0], wx = PS.data.WEATHER[(PS.World.x && PS.World.x.weather) || 'sunny'];
    c.innerHTML = `${h > 6 && h < 19 ? '☀️' : '🌙'} Day ${G.day} · ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} <span class="chip" title="Season & weather">${S.icon} ${S.name} · ${wx.icon} ${wx.name}</span>`;
  };

  /* ---------------- pet list & panel ---------------- */
  UI.refreshPets = function () {
    if (!G.s || G.s.mode === 'vet' || G.s.mode === 'menu') return;
    const el = $('#petList');
    const urg = p => Math.min(...['hunger', 'thirst', 'energy', 'hygiene', 'fun', 'social', 'health'].filter(k => !(k === 'thirst' && p.S.noWater)).map(k => p.needs[k]));
    let list = G.pets.slice(); const so = G.settings.sort;
    if (so === 'name') list.sort((a, b) => a.name.localeCompare(b.name)); else if (so === 'urgent') list.sort((a, b) => urg(a) - urg(b)); else if (so === 'species') list.sort((a, b) => a.species.localeCompare(b.species));
    el.innerHTML = `<select class="sortsel" data-inp="sort"><option value="none">Sort: adopted</option><option value="urgent" ${so === 'urgent' ? 'selected' : ''}>Sort: most urgent</option><option value="name" ${so === 'name' ? 'selected' : ''}>Sort: name</option><option value="species" ${so === 'species' ? 'selected' : ''}>Sort: species</option></select>` +
      list.map(p => `<div class="pcard ${p.id === G.selected ? 'on' : ''}" data-act="select" data-id="${p.id}">
        <span class="pi">${p.S.icon}</span><div class="pn"><b>${esc(p.name)}</b><small>${esc(p.breed.name)}</small>
        <div class="mini"><i style="width:${p.needs.health}%;background:${barCol(p.needs.health)}"></i></div></div><span class="pm" data-mood="${p.id}">${p.moodEmoji}</span>${urg(p) < 20 ? '<span class="urg" title="Needs attention">❗</span>' : ''}</div>`).join('') +
      `<button class="addpet" data-act="store" data-id="adopt">＋ Adopt a pet</button>`;
    $('#petPanel').classList.toggle('hidden', !G.sel());
  };
  const barCol = v => v > 66 ? '#5fd38a' : v > 33 ? '#f2c14e' : '#f06a5a';
  UI.refreshPanel = function () {
    const p = G.sel(); const el = $('#petPanel');
    if (!p || !G.s || G.s.mode === 'vet') { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const S = p.S, b = p.breed;
    const needs = NEED_UI.filter(([k]) => !(k === 'thirst' && S.noWater)).map(([k, ic, lb]) => `<div class="need" title="${lb}"><span>${ic}</span><div class="bar"><i data-need="${k}" style="width:${p.needs[k]}%;background:${barCol(p.needs[k])}"></i></div><em data-needv="${k}">${Math.round(p.needs[k])}</em></div>`).join('');
    const sleeping = p.state === 'sleep';
    el.innerHTML = `
      <div class="pp-head">
        <div><div class="pp-name">${S.icon} ${esc(p.name)} <button class="tiny" data-act="rename" title="Rename">✏️</button></div>
        <div class="pp-sub">${esc(b.name)} · ${p.sex === 'female' ? '♀' : '♂'} · ${p.ageText} (${Math.floor(p.ageDays)} d) · Care ${stars(b.diff)} · ⚖️ ${p.weightText}</div></div>
        <div class="pp-status">${p.sick ? `<span class="chip bad">🤒 ${esc(sympText(p.sick.sym))}</span>` : ''}<span class="chip" id="ppState">${stateText(p)}</span>
          <span class="chip" title="${esc(p.traitDef.desc)}">${p.traitDef.icon} ${p.traitDef.name}</span><span class="chip" title="Bond ${Math.round(p.bond)}">${p.trust[2]} ${p.trust[1]}</span>
          ${p.favFood !== 'none' && G.itemDef(p.favFood) ? `<span class="chip" title="Favourite food">❤️ ${G.itemDef(p.favFood).icon}</span>` : ''}${p.tricks.length ? `<span class="chip" title="${esc(p.tricks.join(', '))}">🎓 ${p.tricks.length}</span>` : ''}</div>
      </div>
      <div class="needs">${needs}</div>
      <div class="acts">
        <button data-act="feedMenu">🍖 Feed</button>
        ${S.noWater ? '' : '<button data-act="ia" data-id="water">💧 Water</button>'}
        <button data-act="ia" data-id="play">🎾 Play</button>
        <button data-act="ia" data-id="pet">${p.species === 'fish' ? '👆 Tap glass' : p.species === 'snake' ? '🤲 Handle' : '🤚 Pet'}</button>
        <button data-act="ia" data-id="clean">${S.clean.icon} ${S.clean.label}</button>
        ${S.groom ? '<button data-act="ia" data-id="groom">🪮 Brush</button>' : ''}
        <button data-act="ia" data-id="treat">🍬 Treat</button>
        ${(PS.data.TRICKS[p.species] || []).length ? '<button data-act="ia" data-id="train">🎓 Train</button>' : ''}${p.tricks.length ? '<button data-act="do" data-id="trick">⭐ Trick</button>' : ''}
        ${G.canWalk(p) ? '<button data-act="ia" data-id="walk">🚶 Walk</button>' : ''}
        ${p.hab.type === 'yard' || p.hab.type === 'pen' ? '<button data-act="do" data-id="call" title="Call them to you (or double-click the ground)">📣 Call</button>' : ''}
        <button data-act="do" data-id="${sleeping ? 'wake' : 'sleep'}">${sleeping ? '⏰ Wake' : '🛏️ Sleep'}</button>
        <button data-act="useMenu">💊 Items</button>
        <button data-act="ia" data-id="vet">🏥 Vet${G.s.mode === 'sandbox' ? '' : ' (60🪙)'}</button>
        <button data-act="focus" title="Camera follow">🎯</button>
        <button data-act="info" title="Care guide">ℹ️</button>
      </div>`;
  };
  function sympText(s) { return { sneeze: 'Sneezing', cough: 'Coughing', scratch: 'Itchy', limp: 'Limping', thirst: 'Very thirsty', lethargy: 'Lethargic', none: 'Off food' }[s] || 'Unwell'; }
  function stateText(p) { return { idle: '😌 Relaxing', wander: '🚶 Exploring', goto: '🏃 On the way', eat: '😋 Eating', drink: '💧 Drinking', play: '🎾 Playing', petted: '🥰 Loving it', busy: '🫧 Being cared for', sleep: '😴 Sleeping', sit: '🪑 Sitting', social: '🐾 Socialising', trick: '⭐ Doing a trick', walkies: '🚶 On a walk', interact: '🤲 With you' }[p.state] || p.state; }
  UI.tickPanel = function () { // cheap per-frame updates
    const p = G.sel(); if (!p) return;
    for (const k of Object.keys(p.needs)) { const i = document.querySelector(`[data-need="${k}"]`); if (i) { i.style.width = p.needs[k] + '%'; i.style.background = barCol(p.needs[k]); } const e = document.querySelector(`[data-needv="${k}"]`); if (e) e.textContent = Math.round(p.needs[k]); }
    const st = $('#ppState'); if (st) st.textContent = stateText(p);
    G.pets.forEach(q => { const m = document.querySelector(`[data-mood="${q.id}"]`); if (m && m.textContent !== q.moodEmoji) m.textContent = q.moodEmoji; });
  };
  UI.focusSelected = function () {
    const p = G.sel(); if (!p) return;
    const c = PS.World.controls; c.follow = () => p.model ? p.focusPoint() : null; c.goalDist = p.viewDist();
  };

  /* ---------------- popovers ---------------- */
  function popover(html, anchor) {
    closePop();
    const d = document.createElement('div'); d.className = 'pop'; d.id = 'pop'; d.innerHTML = html; document.body.appendChild(d);
    const r = anchor.getBoundingClientRect();
    d.style.left = Math.min(window.innerWidth - d.offsetWidth - 8, Math.max(8, r.left)) + 'px';
    d.style.top = Math.max(8, r.top - d.offsetHeight - 8) + 'px';
  }
  function closePop() { const p = $('#pop'); if (p) p.remove(); }

  /* ---------------- modal ---------------- */
  function openModal(kind, html, wide) {
    modalKind = kind; const m = $('#modal'); m.classList.remove('hidden'); m.querySelector('.modal-box').className = 'modal-box' + (wide ? ' wide' : '');
    $('#modalBody').innerHTML = html;
  }
  function closeModal() { $('#modal').classList.add('hidden'); modalKind = null; stopPreview(); }
  UI.closeModal = closeModal;

  /* ---------------- store ---------------- */
  function storeHTML() {
    const tabs = D.STORE_TABS.map(([k, l]) => `<button class="tab ${storeState.tab === k ? 'on' : ''}" data-act="stab" data-id="${k}">${l}</button>`).join('');
    let body = '';
    if (storeState.tab === 'adopt') body = adoptHTML();
    else {
      const mySp = new Set(G.pets.map(p => p.species));
      let items = D.ITEMS.filter(i => i.cat === storeState.tab);
      if (storeState.mine) items = items.filter(i => i.species.some(s => mySp.has(s)));
      if (storeState.q) items = items.filter(i => i.name.toLowerCase().includes(storeState.q.toLowerCase()));
      if (storeState.sort === 'price') items = items.slice().sort((a, b) => a.price - b.price); else if (storeState.sort === 'name') items = items.slice().sort((a, b) => a.name.localeCompare(b.name));
      const saleIt = G.s.sale && D.ITEM[G.s.sale.id];
      body = `${saleIt && G.s.mode !== 'sandbox' ? `<div class="sale">🏷️ Today's deal: <b>${saleIt.icon} ${esc(saleIt.name)}</b> 30% off!</div>` : ''}<div class="filt"><input placeholder="Search items…" data-inp="sq" value="${esc(storeState.q)}"><label><input type="checkbox" data-act="mine" ${storeState.mine ? 'checked' : ''}> Only for my pets</label>
        <select data-inp="ssort"><option value="">Sort: default</option><option value="price" ${storeState.sort === 'price' ? 'selected' : ''}>Price ↑</option><option value="name" ${storeState.sort === 'name' ? 'selected' : ''}>Name A–Z</option></select></div>
        <div class="grid">${items.map(itemCard).join('') || '<p class="dim">Nothing here.</p>'}</div>`;
    }
    return `<h2>🛒 PetVerse Pet Store <span class="coinsm">🪙 ${G.s.mode === 'sandbox' ? '∞ (free)' : Math.floor(G.s.coins)}</span></h2><div class="tabs">${tabs}</div><div class="store-body">${body}</div>`;
  }
  function spIcons(list) { return list.length >= 13 ? '<span class="dim">All pets</span>' : list.map(s => `<span title="${D.SPECIES[s].name}">${D.SPECIES[s].icon}</span>`).join(''); }
  function effText(e) { return Object.entries(e || {}).map(([k, v]) => `<span class="${v < 0 ? 'neg' : 'pos'}">${(NEED_UI.find(n => n[0] === k) || [0, k])[1]}${v > 0 ? '+' : ''}${v}</span>`).join(' '); }
  function itemCard(it) {
    const owned = (it.cat === 'toy' || it.cat === 'habitat' || it.consumable === false) && G.owns(it.id);
    const toxic = it.toxic && it.toxic.length ? `<div class="warn">⚠️ Toxic to: ${it.toxic.map(s => D.SPECIES[s].icon).join('')}</div>` : '';
    return `<div class="icard"><div class="ii">${it.icon}</div><div class="ib"><b>${esc(it.name)}</b><div class="is">${spIcons(it.species)}</div>
      <div class="ie">${effText(it.effects)}${it.uses ? ` <span class="dim">· ${it.uses} uses</span>` : ''}</div>${it.desc ? `<div class="dim sm">${esc(it.desc)}</div>` : ''}${it.note ? `<div class="dim sm">${esc(it.note)}</div>` : ''}${toxic}
      ${it.cures ? `<div class="dim sm">Treats: ${it.cures.map(c => (D.DISEASES.find(d => d.id === c) || { name: c }).name).join(', ')}</div>` : ''}</div>
      <div class="ia"><span class="price">${G.s.mode === 'sandbox' ? 'Free' : (G.salePrice(it) < it.price ? `<s class="dim">${it.price}</s> 🪙 ${G.salePrice(it)}` : '🪙 ' + it.price)}</span>${owned ? '<span class="chip">Owned</span>' : `<button data-act="buy" data-id="${it.id}">Buy</button>${it.consumable !== false && it.cat !== 'toy' && it.cat !== 'habitat' ? `<button class="ghost" data-act="buy5" data-id="${it.id}">×5</button><button class="ghost" data-act="buy10" data-id="${it.id}">×10</button>` : ''}`}
      ${it.consumable !== false && G.count(it.id) ? `<span class="dim sm">Have ${G.count(it.id)}</span>` : ''}</div></div>`;
  }
  function adoptHTML() {
    if (!storeState.sp) {
      const gq = (storeState.gq || '').toLowerCase(), df = storeState.diff || 0;
      const total = Object.values(D.BREEDS).reduce((a, b) => a + b.length, 0);
      const head = `<div class="filt"><input placeholder="🔎 Search all ${total} breeds…" data-inp="gq" value="${esc(storeState.gq || '')}"><select data-inp="adiff"><option value="0">Any difficulty</option>${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${df === n ? 'selected' : ''}>${'★'.repeat(n)} only</option>`).join('')}</select><button data-act="surprise">🎲 Surprise me</button></div>`;
      if (gq || df) {
        const hits = []; for (const sp of D.SPECIES_ORDER) for (const b of D.BREEDS[sp]) if ((!gq || b.name.toLowerCase().includes(gq) || D.SPECIES[sp].plural.toLowerCase().includes(gq)) && (!df || b.diff === df)) hits.push(b);
        return head + `<div class="blist big">${hits.slice(0, 300).map(b => `<div class="brow" data-act="gopick" data-id="${b.id}"><span>${D.SPECIES[b.species].icon} ${esc(b.name)}</span><span class="st">${stars(b.diff)}</span><span class="pr">${G.s.mode === 'sandbox' ? '' : '🪙' + G.adoptPrice(b.species, b)}</span></div>`).join('') || '<p class="dim">No matches.</p>'}</div>`;
      }
      return head + `<p class="dim">Choose an animal. Difficulty affects how quickly needs drop and how fussy they are.</p><div class="spgrid">${D.SPECIES_ORDER.map(sp => {
        const S = D.SPECIES[sp], br = D.BREEDS[sp]; const ds = br.map(b => b.diff); const ps = br.map(b => G.adoptPrice(sp, b));
        return `<button class="spcard" data-act="asp" data-id="${sp}"><span class="big-ic">${S.icon}</span><b>${S.plural}</b><small>${br.length} breeds · ${G.s.mode === 'sandbox' ? 'Free' : '🪙 ' + Math.min(...ps) + '–' + Math.max(...ps)}</small><small>${stars(Math.min(...ds))}${Math.min(...ds) !== Math.max(...ds) ? ' – ' + Math.max(...ds) + '★' : ''}</small>${S.legal ? '<small class="warn">⚖️ Wildlife</small>' : ''}</button>`;
      }).join('')}</div>`;
    }
    const sp = storeState.sp, S = D.SPECIES[sp];
    let list = D.BREEDS[sp]; const q = storeState.q.toLowerCase(); if (q) list = list.filter(b => b.name.toLowerCase().includes(q));
    const sel = D.BREEDS[sp].find(b => b.id === storeState.breed) || list[0] || D.BREEDS[sp][0];
    storeState.breed = sel.id;
    return `<div class="adopt">
      <div class="alist"><button class="ghost" data-act="asp" data-id="">← All animals</button><input placeholder="Search ${D.BREEDS[sp].length} ${esc(S.plural.toLowerCase())}…" data-inp="aq" value="${esc(storeState.q)}">
        <div class="blist">${list.map(b => `<div class="brow ${b.id === sel.id ? 'on' : ''}" data-act="abreed" data-id="${b.id}"><span>${esc(b.name)}</span><span class="st">${stars(b.diff)}</span><span class="pr">${G.s.mode === 'sandbox' ? '' : '🪙' + G.adoptPrice(sp, b)}</span></div>`).join('')}</div></div>
      <div class="apreview"><canvas id="previewCanvas" width="420" height="320"></canvas>
        <h3>${S.icon} ${esc(sel.name)}</h3><div class="dim">Care difficulty ${stars(sel.diff)} · ${sel.size ? (['bird', 'fish', 'snake'].includes(sp) ? 'Length ≈ ' + Math.round(sel.size * 100) + ' cm' : 'Size ×' + sel.size) : ''}</div>
        ${D.FACTS && D.FACTS[sp] ? `<div class="facts"><span>⏳ Lifespan ${D.FACTS[sp][0]}</span><span>🌍 ${esc(D.FACTS[sp][1])}</span></div>` : ''}
        <p class="sm">${esc(S.diet)}</p><ul class="sm">${S.quirks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${S.legal ? `<p class="warn sm">⚖️ ${esc(S.legal)}</p>` : ''}
        <div class="arow"><input id="adoptName" placeholder="Name (optional)" maxlength="18"><button class="ghost" data-act="dice" data-id="${sp}" title="Random name">🎲</button><button class="primary" data-act="adopt" data-id="${sel.id}">Adopt ${G.s.mode === 'sandbox' ? '' : '· 🪙 ' + G.adoptPrice(sp, sel)}</button></div></div></div>`;
  }
  UI.openStore = function (tab) { if (tab) storeState.tab = tab; openModal('store', storeHTML(), true); afterStore(); };
  function rerenderStore() { const sc = $('.blist') && $('.blist').scrollTop; const q = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.inp : null; $('#modalBody').innerHTML = storeHTML(); afterStore(); if ($('.blist') && sc) $('.blist').scrollTop = sc; if (q) { const i = document.querySelector(`[data-inp="${q}"]`); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } }
  function afterStore() {
    if (storeState.tab === 'adopt' && storeState.sp) { const on = $('.brow.on'); if (on && on.scrollIntoViewIfNeeded) on.scrollIntoViewIfNeeded(); startPreview(storeState.sp, storeState.breed); } else stopPreview();
  }

  /* ---------------- 3D preview (second renderer) ---------------- */
  function startPreview(sp, breedId) {
    const cv = $('#previewCanvas'); if (!cv) return;
    if (!preview || preview.canvas !== cv) {
      stopPreview();
      const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.setSize(cv.clientWidth || 420, cv.clientHeight || 320, false);
      r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping;
      const sc = new THREE.Scene();
      sc.add(new THREE.HemisphereLight(0xdfefff, 0x6a5a4a, .9));
      const d = new THREE.DirectionalLight(0xfff2e0, 2.2); d.position.set(2, 3, 2.5); sc.add(d);
      const d2 = new THREE.DirectionalLight(0x9fc8ff, .6); d2.position.set(-2, 1, -2); sc.add(d2);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x2a3340, roughness: .9 })); disc.rotation.x = -Math.PI / 2; sc.add(disc);
      const cam = new THREE.PerspectiveCamera(35, (cv.clientWidth || 420) / (cv.clientHeight || 320), .005, 50);
      preview = { canvas: cv, r, sc, cam, disc, t: 0, model: null };
    }
    if (preview.key === sp + breedId) return;
    if (preview.model) { preview.sc.remove(preview.model.root); PS.Models.dispose(preview.model); }
    const b = D.BREEDS[sp].find(x => x.id === breedId);
    const Q = Object.assign({}, PS.Q, { shells: Math.min(PS.Q.shells, 24), shadows: false });
    const pet = new PS.Pet({ name: 'preview', species: sp, breedId, ageDays: 30, seed: 42 });
    const m = PS.Models.build(sp, Object.assign({}, b, { _seed: 42 }), Q);
    m.root.scale.setScalar(pet.scale);
    preview.sc.add(m.root); preview.model = m; preview.key = sp + breedId; preview.pet = pet; pet.model = m;
    const h = m.size.height * pet.scale, L = (m.size.L || .3) * pet.scale, s = Math.max(h, L * .8);
    preview.disc.scale.setScalar(Math.max(L, h) * .9);
    preview.focus = new THREE.Vector3(0, (m.kind === 'fish' ? 0 : h * .45), 0); preview.dist = s * 2.6;
    if (m.kind === 'fish') m.root.position.y = 0, preview.focus.y = 0;
  }
  function stopPreview() { if (preview) { if (preview.model) PS.Models.dispose(preview.model); preview.r.dispose(); preview.r.forceContextLoss && preview.r.forceContextLoss(); preview = null; } }
  UI.previewRender = function (dt) {
    if (!preview || !document.body.contains(preview.canvas)) { if (preview) stopPreview(); return; }
    preview.t += dt;
    const a = preview.t * .5, c = preview.cam;
    c.position.set(Math.sin(a) * preview.dist, preview.focus.y + preview.dist * .35, Math.cos(a) * preview.dist); c.lookAt(preview.focus);
    const p = preview.pet; p.t += dt;
    p.anim.happy = .6; p.animate(dt, p.model.kind === 'fish' ? 1 : 0, 1, .3);
    preview.r.render(preview.sc, c);
  };
  UI.refreshPreview = function () { if (preview) { preview.key = null; startPreview(storeState.sp, storeState.breed); } };

  /* ---------------- kitchen ---------------- */
  let kitchenSp = null;
  function kitchenHTML() {
    const mine = Array.from(new Set(G.pets.map(p => p.species)));
    const spList = D.SPECIES_ORDER.filter(sp => D.RECIPES.some(r => r.species.includes(sp)));
    if (!kitchenSp) kitchenSp = mine.find(s => spList.includes(s)) || 'dog';
    const chips = spList.map(sp => `<button class="pill ${kitchenSp === sp ? 'on' : ''}" data-act="ksp" data-id="${sp}">${D.SPECIES[sp].icon} ${D.SPECIES[sp].plural}${mine.includes(sp) ? ' •' : ''}</button>`).join('');
    let rs = D.RECIPES.filter(r => r.species.includes(kitchenSp));
    if (UI.cookableOnly) rs = rs.filter(r => G.canCook(r));
    return `<h2>🍳 Home Kitchen</h2><p class="disclaimer">⚠️ ${esc(D.RECIPE_DISCLAIMER)}</p><div class="pills wrap">${chips}</div>
      <div class="filt"><label><input type="checkbox" data-act="cookable" ${UI.cookableOnly ? 'checked' : ''}> Only recipes I can cook now</label><span class="dim sm">Cooking is hands-on: you add, chop and stir yourself!</span></div>
      <div class="recipes">${rs.map(r => {
        const can = G.canCook(r);
        return `<div class="rcard"><div class="rh"><span class="ri">${r.icon}</span><div><b>${esc(r.name)}</b><div class="dim sm">For ${r.species.map(s => D.SPECIES[s].icon + ' ' + D.SPECIES[s].plural).join(', ')} · ⏱ ${r.time}${r.treat ? ' · treat' : ''}</div></div></div>
          <div class="ing">${Object.entries(r.ing).map(([id, n]) => { const it = D.ITEM[id]; const have = G.count(id); return `<span class="ingc ${have >= n ? 'ok' : 'no'}">${it.icon} ${esc(it.name)} ${have}/${n}</span>`; }).join('')}</div>
          <ol class="steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${r.note ? `<p class="sm note">💡 ${esc(r.note)}</p>` : ''}
          <div class="rf"><span class="ie">Meal: ${effText(r.effects)}</span><span><button class="ghost" data-act="buymissing" data-id="${r.id}" ${can ? 'disabled' : ''}>Buy missing</button><button class="primary" data-act="cook" data-id="${r.id}" ${can ? '' : 'disabled'}>🍳 Cook ×2</button></span></div></div>`;
      }).join('')}</div>`;
  }
  UI.openKitchen = () => openModal('kitchen', kitchenHTML(), true);
  UI._x = { openModal, closeModal: () => closeModal(), kitchenHTML: () => kitchenHTML(), bagHTML: () => bagHTML(), storeState: () => storeState, rerenderStore: () => rerenderStore(), modalKind: () => modalKind, esc, stars, closePop: () => closePop(), startPreview: (sp, id) => startPreview(sp, id), stopPreview: () => stopPreview() };

  /* ---------------- bag ---------------- */
  function bagHTML() {
    const inv = Object.entries(G.s.inventory).filter(([, n]) => n > 0).map(([id, n]) => { const it = G.itemDef(id); return it ? `<div class="bagi"><span>${it.icon}</span><b>${esc(it.name)}</b><em>×${n}</em><button class="tiny" data-act="sell" data-id="${id}" title="Sell one (50%)">💱</button><button class="tiny" data-act="sellAll" data-id="${id}" title="Sell all">💱×</button></div>` : ''; }).join('');
    const own = Object.keys(G.s.owned).map(id => D.ITEM[id]).filter(Boolean).map(it => `<div class="bagi"><span>${it.icon}</span><b>${esc(it.name)}</b><em>owned</em></div>`).join('');
    return `<h2>🎒 Your Bag</h2><h4>Supplies & food</h4><div class="baggrid">${inv || '<p class="dim">Empty — visit the store.</p>'}</div><h4>Toys, tools & habitat</h4><div class="baggrid">${own || '<p class="dim">Nothing yet.</p>'}</div>`;
  }

  /* ---------------- story ---------------- */
  function storyPickHTML() {
    return `<h2>📖 Choose Your Story</h2><p class="dim">Every one of the ${D.SPECIES_ORDER.length} animal types has its own five-chapter story with its own challenges. Completed: ${(G.settings.storiesDone || []).length}/${D.SPECIES_ORDER.length}</p><div class="storygrid">${D.SPECIES_ORDER.map(sp => {
      const st = D.STORIES[sp], S = D.SPECIES[sp];
      const doneB = (G.settings.storiesDone || []).includes(sp) ? '<span class="chip good">🏆 Completed</span>' : '';
      return `<div class="scard"><div class="sct"><span class="big-ic">${S.icon}</span><div><b>${esc(st.title)}</b> ${doneB}<div class="dim sm">${S.plural} · starring ${esc(st.name)} the ${esc(st.starter)}</div></div></div><p class="sm">${esc(st.intro)}</p><button class="primary" data-act="startStory" data-id="${sp}">Begin</button></div>`;
    }).join('')}</div>`;
  }
  function journalHTML() {
    const st = G.s.story; const story = D.STORIES[st.species];
    return `<h2>📖 ${esc(story.title)}</h2><p class="dim">${esc(story.intro)}</p><div class="chapters">${story.chapters.map((c, i) => {
      const state = st.done || i < st.chapter ? 'done' : i === st.chapter ? 'cur' : 'lock';
      return `<div class="chap ${state}"><b>${state === 'done' ? '✅' : state === 'cur' ? '▶️' : '🔒'} Chapter ${i + 1}: ${esc(c.t)}</b>${state !== 'lock' ? `<p class="sm">${esc(c.s)}</p>` : ''}<div class="dim sm">Goals: ${c.g.map(g => goalText(g[0], g[1])).join(' · ')} · Reward 🪙${c.r}</div></div>`;
    }).join('')}</div>`;
  }
  function goalText(type, n) { return { feed: `Feed ${n}×`, drink: `Give water ${n}×`, play: `Play ${n}×`, pet: `Pet / handle ${n}×`, clean: `Clean ${n}×`, sleep: `Rest ${n}×`, vet: `Vet visit ${n}×`, cook: `Cook ${n} recipe${n > 1 ? 's' : ''}`, buy: `Buy ${n} item${n > 1 ? 's' : ''}`, adopt: `Adopt ${n} pet`, happy: `Keep mood ≥70 for ${n} h`, health: `Health ≥ ${n}`, bond: `Bond ≥ ${n}` }[type] || type; }
  UI.refreshStory = function () {
    const el = $('#storyCard'); if (!G.s || !G.s.story || G.s.mode === 'menu') { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const st = G.s.story, story = D.STORIES[st.species];
    if (st.done) { el.innerHTML = `<b>🏆 ${esc(story.title)}</b><div class="dim sm">Story complete!</div>`; return; }
    const ch = story.chapters[st.chapter];
    el.innerHTML = `<div class="sc-h" data-act="journal">📖 Ch. ${st.chapter + 1}/5 · ${esc(ch.t)}</div>${G.chapterGoals().map(g => `<div class="goal"><span>${goalText(g.type, g.n)}</span><div class="bar"><i style="width:${Math.min(100, g.have / g.n * 100)}%"></i></div><em>${g.type === 'happy' ? g.have.toFixed(1) : Math.floor(g.have)}/${g.n}</em></div>`).join('')}`;
  };
  UI.storyDialog = function (o) {
    openModal('dialog', `<div class="dialog"><h2>${o.title}</h2>${o.prev ? `<p class="good">✅ "${esc(o.prev)}" complete!</p>` : ''}<p>${o.text}</p>${o.reward ? `<p class="coinsm">Reward: 🪙 ${o.reward}</p>` : ''}<button class="primary" data-act="close">Continue</button></div>`);
  };

  /* ---------------- sandbox / settings ---------------- */
  function sandboxHTML() {
    return `<h2>🧪 Sandbox Tools</h2><div class="tools">
      <label class="tog"><input type="checkbox" data-act="decay" ${G.decayOn ? 'checked' : ''}> Needs decay over time</label>
      <label>Time of day <input type="range" min="0" max="23.9" step=".1" value="${G.hour.toFixed(1)}" data-inp="tod"></label>
      <div class="btnrow"><button data-act="sbx" data-id="spawn1">🎲 Spawn random pet</button><button data-act="sbx" data-id="spawn10">🎲 Spawn 10</button><button data-act="sbx" data-id="max">✨ Max all needs</button>
      <button data-act="sbx" data-id="sick">🤒 Make selected sick</button><button data-act="sbx" data-id="heal">💚 Heal everyone</button><button data-act="sbx" data-id="age">🎂 Age selected +10 days</button>
      <button data-act="sbx" data-id="clear">🗑️ Remove all pets</button><button data-act="store" data-id="adopt">🐾 Spawn any breed</button><button data-act="sbx" data-id="mess">💩 Spawn messes</button><button data-act="sbx" data-id="bday">🎂 Birthday party</button></div>
      <div class="lbl">Weather</div><div class="btnrow">${Object.entries(PS.data.WEATHER).map(([k, w]) => `<button data-act="sbx" data-id="w_${k}">${w.icon} ${w.name}</button>`).join('')}</div>
      <div class="lbl">Season</div><div class="btnrow">${PS.data.SEASONS.map((x, i) => `<button data-act="sbx" data-id="s_${i}">${x.icon} ${x.name}</button>`).join('')}</div>
      <p class="dim sm">Pets: ${G.pets.length}. Tip: lots of furry pets on Ultra/Super Computer is a real GPU stress test.</p></div>`;
  }
  function settingsHTML() {
    const Q = PS.Q;
    return `<h2>⚙️ Graphics & Settings</h2><div class="pills wrap">${Object.entries(PS.PRESETS).map(([k, p]) => `<button class="pill ${G.settings.preset === k ? 'on' : ''}" data-act="preset" data-id="${k}">${p.label}</button>`).join('')}</div>
      <p class="dim" id="presetDesc">${esc((PS.PRESETS[G.settings.preset] || {}).desc || 'Custom')}</p>
      <div class="tools">
        <label>Resolution scale <b id="v_pr">${Q.pr.toFixed(2)}</b><input type="range" min=".35" max="3" step=".05" value="${Q.pr}" data-inp="q_pr"></label>
        <label>Fur shell layers <b id="v_shells">${Q.shells}</b><input type="range" min="0" max="64" step="1" value="${Q.shells}" data-inp="q_shells"></label>
        <label>Geometry detail <b id="v_seg">${Q.seg}</b><input type="range" min="6" max="56" step="2" value="${Q.seg}" data-inp="q_seg"></label>
        <label>Grass blades <b id="v_grass">${Q.grass}</b><input type="range" min="0" max="80000" step="1000" value="${Q.grass}" data-inp="q_grass"></label>
        <label class="tog"><input type="checkbox" data-act="q_shadows" ${Q.shadows ? 'checked' : ''}> Shadows</label>
        <label class="tog"><input type="checkbox" data-act="q_aa" ${Q.aa ? 'checked' : ''}> Anti-aliasing</label>
        <label class="tog"><input type="checkbox" data-act="s_fps" ${G.settings.fps ? 'checked' : ''}> Show FPS</label>
        <label class="tog"><input type="checkbox" data-act="s_labels" ${G.settings.labels ? 'checked' : ''}> Show pet name tags</label>
        <label class="tog"><input type="checkbox" data-act="s_dynRes" ${G.settings.dynRes ? 'checked' : ''}> Dynamic resolution (keeps ~50 fps)</label>
        <label>FPS cap <select data-inp="s_fpsCap"><option value="0">Unlimited</option><option value="30" ${G.settings.fpsCap == 30 ? 'selected' : ''}>30</option><option value="60" ${G.settings.fpsCap == 60 ? 'selected' : ''}>60</option></select></label>
        <div class="btnrow"><button class="primary" data-act="applyQ">Apply custom graphics</button></div>
        <h4>🔊 Audio</h4>
        <label>Master volume <input type="range" min="0" max="1" step=".05" value="${G.settings.vol}" data-inp="s_vol"></label>
        <label>Animal sounds <input type="range" min="0" max="1" step=".05" value="${G.settings.sfx}" data-inp="s_sfx"></label>
        <label>Ambience (birds, crickets, rain) <input type="range" min="0" max="1" step=".05" value="${G.settings.amb}" data-inp="s_amb"></label>
        <label class="tog"><input type="checkbox" data-act="s_mute" ${G.settings.mute ? 'checked' : ''}> Mute everything</label>
        <h4>🎮 Gameplay & controls</h4>
        <label>Day length <select data-inp="s_dayLen"><option value="2" ${G.settings.dayLen == 2 ? 'selected' : ''}>Short (12 min)</option><option value="1" ${G.settings.dayLen == 1 ? 'selected' : ''}>Normal (24 min)</option><option value=".5" ${G.settings.dayLen == .5 ? 'selected' : ''}>Long (48 min)</option></select></label>
        <label>UI scale <b>${Math.round(G.settings.uiScale * 100)}%</b><input type="range" min=".75" max="1.4" step=".05" value="${G.settings.uiScale}" data-inp="s_uiScale"></label>
        <label>Camera sensitivity <input type="range" min=".3" max="2.5" step=".1" value="${G.settings.sens}" data-inp="s_sens"></label>
        <label class="tog"><input type="checkbox" data-act="s_invertY" ${G.settings.invertY ? 'checked' : ''}> Invert camera Y</label>
        <label class="tog"><input type="checkbox" data-act="s_weatherOn" ${G.settings.weatherOn ? 'checked' : ''}> Weather changes</label>
        <label class="tog"><input type="checkbox" data-act="s_alerts" ${G.settings.alerts ? 'checked' : ''}> Low-need alerts</label>
        <h4>💾 Save</h4>
        <div class="btnrow"><button data-act="exportSave">⬇️ Export save file</button><label class="filebtn">⬆️ Import save<input type="file" accept=".json" data-inp="importSave" hidden></label><button class="ghost" data-act="resetSave">Delete saved game</button></div>
      </div>`;
  }

  /* ---------------- vet panel ---------------- */
  let vetSel = { dx: '', tx: '' };
  UI.refreshVet = function () {
    const el = $('#vetPanel'); const c = G.vet.case; if (!c || !G.s || G.s.mode !== 'vet') return;
    const S = D.SPECIES[c.sp];
    const tools = D.VET_TOOLS.map(t => `<button class="tool ${c.tests[t.id] ? 'done' : ''} ${c.hint === t.id && !c.tests[t.id] ? 'hint' : ''}" data-act="vtool" data-id="${t.id}" ${c.tests[t.id] ? 'disabled' : ''}>${t.icon}<span>${t.name}</span><small>${t.cost ? '🪙' + t.cost : 'free'} · ${t.mins}m</small></button>`).join('');
    const findings = Object.entries(c.tests).map(([k, v]) => `<li><b>${D.VET_TOOLS.find(t => t.id === k).icon} ${D.VET_TOOLS.find(t => t.id === k).name}:</b> ${esc(v)}</li>`).join('');
    el.innerHTML = `<div class="vp-h"><span class="big-ic">${S.icon}</span><div><b>${esc(G.vet.pet ? G.vet.pet.name : '')}</b> <span class="dim">— ${esc(c.breed.name)}</span><div class="dim sm">Owner: ${esc(c.owner)} · ${S.name} · ⏱ ${c.mins} min · tests 🪙${c.spent}</div></div></div>
      <div class="complaint">💬 “${esc(c.dz.c)}”</div>
      <div class="tools-grid">${tools}</div>
      <h4>Findings</h4><ul class="findings">${findings || '<li class="dim">Run some tests…</li>'}</ul>
      <label>Diagnosis<select data-inp="vdx"><option value="">— choose —</option>${c.dxOptions.map(id => { const d = D.DISEASES.find(x => x.id === id); return `<option value="${id}" ${vetSel.dx === id ? 'selected' : ''}>${esc(d.name)}</option>`; }).join('')}</select></label>
      <label>Treatment<select data-inp="vtx"><option value="">— choose —</option>${Object.entries(D.VET_TX).map(([k, v]) => `<option value="${k}" ${vetSel.tx === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
      <div class="btnrow"><button class="primary" data-act="vsubmit">✅ Diagnose & treat</button><button class="ghost" data-act="vhint">💡 Hint</button><button class="ghost" data-act="vskip">Refer & skip</button></div>
      <p class="dim sm">⏱️ <span id="vetTimer">0</span> s — solve fast for a bonus · 🔥 streak ${G.s.vet.streak || 0}</p>
      <p class="dim sm">Game-level medicine for fun & learning — not veterinary advice.</p>`;
  };
  UI.vetResult = function (r) {
    vetSel = { dx: '', tx: '' };
    openModal('dialog', `<div class="dialog"><h2>${r.okDx && r.okTx ? '🎉 Spot on!' : r.okDx || r.okTx ? '🙂 Partly right' : '😬 Missed it'}</h2>
      <p>It was <b>${esc(r.dz.name)}</b>. ${r.okDx ? '✅ Correct diagnosis.' : '❌ Wrong diagnosis.'}</p>
      <p>Best treatment: <b>${esc(r.txName)}</b>. ${r.okTx ? '✅' : '❌'}</p>
      <p class="sm dim">Key findings: ${Object.entries(r.dz.f).map(([k, v]) => `${D.VET_TOOLS.find(t => t.id === k).name}: ${esc(v)}`).join(' · ')}</p>
      <p class="coinsm">Fee earned: 🪙 ${r.fee}</p><button class="primary" data-act="vnext">Next patient →</button></div>`);
    UI.refreshHUD();
  };

  /* ---------------- labels ---------------- */
  const _v = new THREE.Vector3();
  UI.tickLabels = function () {
    const box = $('#labels');
    if (!G.settings.labels || !G.s || G.s.mode === 'vet' || G.s.mode === 'menu') { if (box.childElementCount) box.innerHTML = ''; return; }
    const cam = PS.World.camera, W = box.clientWidth, H = box.clientHeight;
    const have = new Set();
    for (const p of G.pets) {
      if (!p.model) continue;
      let el = box.querySelector(`[data-l="${p.id}"]`);
      if (!el) { el = document.createElement('div'); el.className = 'tag3d'; el.dataset.l = p.id; el.dataset.act = 'select'; el.dataset.id = p.id; box.appendChild(el); }
      have.add(p.id);
      _v.copy(p.pos); _v.y += p.model.size.height * p.scale * 1.15 + .05; _v.project(cam);
      const d = cam.position.distanceTo(p.pos);
      if (_v.z > 1 || d > 22) { el.style.display = 'none'; continue; }
      el.style.display = '';
      el.style.transform = `translate(${(_v.x * .5 + .5) * W}px, ${(-_v.y * .5 + .5) * H}px) translate(-50%,-100%)`;
      let worst = null, wv = 20; for (const k of ['hunger', 'thirst', 'energy', 'hygiene', 'fun', 'social', 'health']) { if (k === 'thirst' && p.S.noWater) continue; if (p.needs[k] < wv) { wv = p.needs[k]; worst = k; } }
      const icon = worst ? { hunger: '🍖', thirst: '💧', energy: '⚡', hygiene: '🧼', fun: '🎾', social: '💞', health: '❤️' }[worst] + '❗ ' : '';
      const txt = `${icon}${p.moodEmoji} ${p.name}`; if (el.textContent !== txt) el.textContent = txt;
      el.classList.toggle('on', p.id === G.selected);
    }
    for (const el of Array.from(box.children)) if (!have.has(el.dataset.l)) el.remove();
  };

  /* ---------------- toasts ---------------- */
  UI.toast = function (msg, kind) {
    const t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.innerHTML = msg; $('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 4800); setTimeout(() => t.remove(), 5400);
    const all = $('#toasts').children; if (all.length > 5) all[0].remove();
  };

  /* ---------------- events ---------------- */
  function onClick(e) {
    const t = e.target.closest('[data-act]');
    if (!t) { if (!e.target.closest('#pop')) closePop(); if (e.target.id === 'modal') closeModal(); return; }
    const act = t.dataset.act, id = t.dataset.id;
    const p = G.sel();
    if (act !== 'feedMenu' && act !== 'useMenu' && act !== 'more' && !t.closest('#pop')) closePop();
    switch (act) {
      case 'close': closeModal(); break;
      case 'continue': PS.main.start(() => G.load()); break;
      case 'mode': PS.main.start(() => G.newGame(id)); break;
      case 'storyPick': openModal('story', storyPickHTML(), true); break;
      case 'startStory': closeModal(); PS.main.start(() => G.newGame('story', { species: id })); break;
      case 'preset': PS.main.setPreset(id); document.querySelectorAll('[data-act="preset"]').forEach(b => b.classList.toggle('on', b.dataset.id === id)); const pd = $('#presetDesc'); if (pd) pd.textContent = PS.PRESETS[id].desc; if (modalKind === 'settings') $('#modalBody').innerHTML = settingsHTML(); break;
      case 'speed': G.s.speed = +id; UI.refreshHUD(); break;
      case 'store': storeState.tab = id || storeState.tab || 'food'; if (id === 'adopt') storeState.tab = 'adopt'; UI.openStore(); break;
      case 'stab': storeState.tab = id; storeState.q = ''; rerenderStore(); break;
      case 'mine': storeState.mine = t.checked; rerenderStore(); break;
      case 'buy': G.buy(id, 1); rerenderStore(); break;
      case 'buy5': G.buy(id, 5); rerenderStore(); break;
      case 'asp': storeState.sp = id || null; storeState.breed = null; storeState.q = ''; rerenderStore(); break;
      case 'abreed': storeState.breed = id; rerenderStore(); break;
      case 'adopt': {
        const b = D.BREEDS[storeState.sp].find(x => x.id === id); const price = G.adoptPrice(storeState.sp, b);
        if (G.s.coins < price) { UI.toast('Not enough coins to adopt.', 'warn'); break; }
        G.s.coins -= price; const nm = ($('#adoptName') && $('#adoptName').value.trim()) || undefined;
        const np = G.addPet(storeState.sp, id, { name: nm }); closeModal(); UI.refreshHUD(); UI.focusSelected(); UI.refreshPanel(); G.save(); break;
      }
      case 'kitchen': UI.openKitchen(); break;
      case 'ksp': kitchenSp = id; $('#modalBody').innerHTML = kitchenHTML(); break;
      case 'cook': UI.cookGame(id); break;
      case 'buymissing': { const r = D.RECIPES.find(x => x.id === id); G.buyMissing(r); $('#modalBody').innerHTML = kitchenHTML(); break; }
      case 'bag': openModal('bag', bagHTML()); break;
      case 'journal': openModal('journal', journalHTML()); break;
      case 'work': G.work(); break;
      case 'sandbox': openModal('sandbox', sandboxHTML()); break;
      case 'decay': G.decayOn = t.checked; break;
      case 'sbx': sandboxAct(id); break;
      case 'settings': openModal('settings', settingsHTML()); break;
      case 'applyQ': PS.main.applyCustom(); closeModal(); break;
      case 'q_shadows': PS.Q.shadows = t.checked; break;
      case 'q_aa': PS.Q.aa = t.checked; break;
      case 's_fps': G.settings.fps = t.checked; G.saveSettings(); $('#fps').classList.toggle('hidden', !t.checked); break;
      case 's_labels': G.settings.labels = t.checked; G.saveSettings(); break;
      case 'resetSave': if (confirm('Delete your saved game?')) { try { localStorage.removeItem('petverse3d_save_v1'); } catch (er) { } UI.toast('Save deleted.'); } break;
      case 'toMenu': G.save(); closeModal(); PS.main.toMenu(); break;
      case 'select': G.selected = id; UI.refreshPets(); UI.refreshPanel(); UI.focusSelected(); break;
      case 'focus': UI.focusSelected(); break;
      case 'do': G.action(p, id); UI.refreshPanel(); break;
      case 'rename': { const n = prompt('New name:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 18); UI.refreshPets(); UI.refreshPanel(); G.save(); } break; }
      case 'info': if (UI.openEncyclopedia) { UI.openEncyclopedia(p.species, p.breedId, p); break; }
      case 'infoOld': {
        const S = p.S;
        openModal('info', `<h2>${S.icon} ${esc(p.breed.name)} care guide</h2><p><b>Diet:</b> ${esc(S.diet)}</p><ul>${S.quirks.map(q => `<li>${esc(q)}</li>`).join('')}</ul>${S.legal ? `<p class="warn">⚖️ ${esc(S.legal)}</p>` : ''}<p class="dim">Difficulty ${stars(p.breed.diff)} — needs drop ${Math.round((.55 + .15 * p.breed.diff) * 100)}% as fast as baseline.</p>
          <div class="btnrow">${S.noBath ? '<button class="ghost" data-act="do" data-id="bathe">🛁 Water bath (?)</button>' : (['bird', 'fish', 'snake'].includes(p.species) ? '' : '<button class="ghost" data-act="do" data-id="bathe">🛁 Water bath</button>')}<button class="ghost" data-act="rehome">🏡 Rehome ${esc(p.name)}</button></div>`);
        break;
      }
      case 'rehome': if (confirm(`Rehome ${p.name} to a loving family?`)) { closeModal(); G.removePet(p, `🏡 ${p.name} went to a wonderful new home.`); } break;
      case 'feedMenu': {
        const list = G.edibleFor(p);
        popover(`<div class="pop-h">Feed ${esc(p.name)}</div>${list.length ? list.map(x => `<button class="pop-i ${x.ok ? '' : 'no'} ${x.toxic ? 'tox' : ''}" data-act="feed" data-id="${x.id}" ${x.ok ? '' : 'disabled'}>${x.it.icon} ${esc(x.it.name)} <em>×${G.count(x.id)}</em>${x.toxic ? '<small>⚠️ TOXIC</small>' : !x.ok ? '<small>won\'t eat</small>' : x.it.meal ? '<small>⭐ homemade</small>' : ''}</button>`).join('') : '<p class="dim sm">No food! Visit the 🛒 store.</p>'}<button class="pop-i" data-act="store" data-id="food">🛒 Buy food…</button>`, t);
        break;
      }
      case 'feed': closePop(); PS.Interact.start('feed', p, id); break;
      case 'useMenu': {
        const list = G.usableFor(p);
        popover(`<div class="pop-h">Use on ${esc(p.name)}</div>${list.map(x => `<button class="pop-i" data-act="useItem" data-id="${x.id}">${x.it.icon} ${esc(x.it.name)} <em>×${G.count(x.id)}</em></button>`).join('') || '<p class="dim sm">No medicine. Buy some in the store.</p>'}<button class="pop-i" data-act="store" data-id="medicine">🛒 Medicine…</button>`, t);
        break;
      }
      case 'useItem': closePop(); PS.Interact.start('use', p, id); break;
      case 'vtool': PS.Interact.vetTool(id); break;
      case 'ia': if (PS.Interact.active()) PS.Interact.cancel(); if (modalKind) closeModal(); PS.Interact.start(id, p); break;
      case 'iaDone': PS.Interact.finish(); break;
      case 'iaCancel': PS.Interact.cancel(); break;
      case 'vhint': G.vetHint(); break;
      default: if (UI.ext && UI.ext(act, id, t, e)) break;
      case 'vsubmit': if (!vetSel.dx || !vetSel.tx) { UI.toast('Pick a diagnosis and a treatment.', 'warn'); break; } G.vetSubmit(vetSel.dx, vetSel.tx); break;
      case 'vskip': vetSel = { dx: '', tx: '' }; G.s.vet.rep = Math.max(0, G.s.vet.rep - .1); G.vetNext(); UI.refreshHUD(); break;
      case 'vnext': closeModal(); G.vetNext(); break;
    }
  }
  function onInput(e) {
    const k = e.target.dataset.inp; if (!k) return;
    const v = e.target.value;
    if (k === 'sq' || k === 'aq') { storeState.q = v; rerenderStore(); }
    if (k === 'tod') { G.s.minutes = Math.floor(G.s.minutes / 1440) * 1440 + (+v) * 60; }
    if (k.startsWith('q_')) { const key = k.slice(2); PS.Q[key] = +v; const l = $('#v_' + key); if (l) l.textContent = key === 'pr' ? (+v).toFixed(2) : v; }
    if (k === 'vdx') vetSel.dx = v; if (k === 'vtx') vetSel.tx = v;
    if (k === 'sort') { G.settings.sort = v; G.saveSettings(); UI.refreshPets(); }
    if (UI.extInput) UI.extInput(k, v, e);
  }
  function onKey(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'Escape') { closeModal(); closePop(); }
    if (!G.s || G.s.mode === 'menu' || G.s.mode === 'vet') return;
    if (e.key === ' ') { G.s.speed = G.s.speed ? 0 : 1; UI.refreshHUD(); e.preventDefault(); }
    if (['1', '2', '3', '4'].includes(e.key)) { G.s.speed = [1, 3, 10, 30][+e.key - 1]; UI.refreshHUD(); }
    if (e.key === 'f') UI.focusSelected();
    if (e.key === 'Tab' && G.pets.length) { e.preventDefault(); const i = G.pets.findIndex(p => p.id === G.selected); G.selected = G.pets[(i + 1) % G.pets.length].id; UI.refreshPets(); UI.refreshPanel(); UI.focusSelected(); }
  }
  function sandboxAct(id) {
    const p = G.sel();
    const rnd = () => { const sp = D.SPECIES_ORDER[Math.floor(Math.random() * D.SPECIES_ORDER.length)]; const b = D.BREEDS[sp][Math.floor(Math.random() * D.BREEDS[sp].length)]; G.addPet(sp, b.id, { silent: true }); };
    if (id === 'spawn1') rnd();
    if (id === 'spawn10') for (let i = 0; i < 10; i++) rnd();
    if (id === 'max') G.pets.forEach(q => { for (const k in q.needs) q.needs[k] = 100; });
    if (id === 'sick' && p) { p.sick = null; p.makeSick(); }
    if (id === 'heal') G.pets.forEach(q => { q.sick = null; q.needs.health = 100; });
    if (id === 'age' && p) p.ageDays += 10;
    if (id === 'clear') { G.pets.slice().forEach(q => G.removePet(q)); }
    if (UI.extSbx) UI.extSbx(id, p);
    UI.refreshPets(); UI.refreshPanel(); $('#modalBody').innerHTML = sandboxHTML(); G.save();
  }
  return UI;
})();
