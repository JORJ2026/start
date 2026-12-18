/* Hollow Paws — HUD, menus, modals and in-world labels */
(function (HP) {
  const $ = (s) => HP.$(s), esc = HP.esc;
  const skulls = (n) => '💀'.repeat(n) + '<span style="opacity:.25">' + '💀'.repeat(5 - n) + '</span>';
  const barColor = (v) => document.body.classList.contains('cb') ? (v < 25 ? '#ff8c00' : v < 50 ? '#ffe14a' : '#4aa3ff') : (v < 25 ? 'var(--bad)' : v < 50 ? 'var(--warn)' : 'var(--good)');
  const moonIcon = (d) => ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][d % 8];
  const fmtHour = (h) => { const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); };

  const UI = HP.ui = {
    freeCam: false, modalKind: null, storeTab: 'food', adoptSp: 'cat', adoptQ: '', kitchenAll: false, panelMin: false, adoptDiff: 0, adoptSort: 'name', storeQ: '', listSort: 'none',
    init() {
      const ui = $('#ui');
      ui.innerHTML = `
        <div id="menu"></div>
        <div id="hud" hidden>
          <div id="top"></div><div id="petlist"></div><div id="objective" hidden></div>
          <div id="petpanel"></div><div id="vetpanel" hidden></div>
        </div>
        <div id="modal" hidden><div class="mbox"><div class="mhead"><h2 id="mtitle"></h2><button class="btn ghost small" data-a="closeModal">✕</button></div><div class="mbody" id="mbody"></div></div></div>
        <div id="toasts"></div><div id="fps" hidden></div>`;
      // film grain texture
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const d = x.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      x.putImageData(d, 0, 0); $('#grain').style.backgroundImage = `url(${c.toDataURL()})`;
      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-a]'); if (!el) return;
        const fn = UI.A[el.dataset.a]; if (!fn) return;
        e.preventDefault(); HP.audio && HP.audio.unlock(); HP.audio && HP.audio.ui();
        fn(el.dataset.v, el);
      });
      document.addEventListener('input', (e) => { const el = e.target.closest('[data-i]'); if (el && UI.I[el.dataset.i]) UI.I[el.dataset.i](el.value, el); });
      $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal' && UI.modalKind !== 'locked') UI.closeModal(); });
      HP.events.on('pick', ({ x, y, dbl }) => {
        if (!HP.game.running || HP.vet.active) return;
        const objs = [...HP.game.ents.values()].map((e) => e.obj).filter(Boolean);
        const id = HP.gfx.pick(x, y, objs);
        if (id) { HP.game.select(id); UI.freeCam = false; if (dbl) { const e = HP.game.ents.get(id); if (e) HP.gfx.cam.dDist = Math.max(HP.gfx.cam.minD, e.focusDist() * 0.5); } }
      });
      HP.events.on('ill', ({ pet, cond }) => UI.toast(`🤒 ${pet.name} is sick: ${cond.name}. ${cond.sym}`, 'bad'));
      HP.events.on('ghost', (p) => { UI.toast(`👻 ${p.name} has died… and come back as a ghost. An Ectoplasm Tonic can revive it.`, 'bad'); const e = HP.game.ents.get(p.id); if (e) e.rebuild(); UI.scare(0.6); });
      HP.events.on('revived', (p) => { const e = HP.game.ents.get(p.id); if (e) e.rebuild(); });
      HP.events.on('petmsg', ({ pet, msg }) => UI.toast(`${pet.name} ${msg}`));
      HP.events.on('gfx', () => { $('#fps').hidden = !HP.gfx.q.showFps; });
      $('#fps').hidden = !HP.gfx.q.showFps;
      this.labels = $('#labels');
    },
    /* ---------------- menu ---------------- */
    showMenu() {
      $('#hud').hidden = true; $('#menu').hidden = false; this.closeModal();
      const card = (mode, title, desc) => {
        const has = HP.game.hasSave(mode);
        const sv = has ? HP.store.get(HP.game.key(mode), null) : null;
        const sum = sv ? `<div style="font-size:11px;color:var(--gold);margin:-6px 0 8px">${mode === 'vet' ? `Shift ${sv.vet.shift} · Rep ${Math.round(sv.vet.rep)}` : `Night ${sv.day} · ${sv.pets.length} pets`} · ${HP.money(sv.money)}</div>` : '';
        return `<div class="mcard"><h3>${title}</h3><p>${desc}</p>${sum}<div class="row">
          ${has ? `<button class="btn grow" data-a="play" data-v="${mode}">Continue</button><button class="btn ghost" data-a="newGame" data-v="${mode}">New</button>` : `<button class="btn grow" data-a="newGame" data-v="${mode}">Begin</button>`}
        </div></div>`;
      };
      $('#menu').innerHTML = `
        <h1 class="flicker">HOLLOW <span>PAWS</span></h1>
        <div class="sub">A scary pet simulator · ${HP.DATA.count()} creatures of the night · 100 cat breeds · 100 dog breeds</div>
        <div class="mgrid">
          ${card('sandbox', '🕯️ Sandbox', 'Adopt anything. Unlimited money toggle, weather, Blood Moon, time controls. Build your haunted menagerie.')}
          ${card('story', '📖 Story', 'A different tale for each animal type. Five chapters each — curses, sickness, and the Blood Moon.')}
          ${card('vet', '🩺 Vet Mode', 'Run the midnight clinic. Examine, test, diagnose and treat a stream of strange patients.')}
        </div>
        <div class="mfoot"><button class="btn ghost" data-a="settings">⚙️ Graphics & Settings</button><button class="btn ghost" data-a="help">❓ How to play</button><button class="btn ghost" data-a="achievements">🏅 Achievements</button><button class="btn ghost" data-a="bestiary">📕 Bestiary</button><button class="btn ghost" data-a="about">🕯️ About</button></div>
        <div class="sub tip" style="font-size:13px;margin-top:14px">💡 ${esc(HP.TIPS[Math.floor(Math.random() * HP.TIPS.length)])}</div>
        <div class="sub" style="font-size:12px;margin-top:16px">Graphics: <b>${HP.gfx.PRESETS[HP.gfx.settings.preset].label}</b> — change any time in Settings.</div>`;
    },
    enterGame() {
      $('#menu').hidden = true; $('#hud').hidden = false;
      const vet = HP.game.S.mode === 'vet';
      $('#petpanel').hidden = vet; $('#petlist').hidden = vet;
      this.refresh();
    },
    /* ---------------- HUD ---------------- */
    refreshTop() {
      const S = HP.game.S; if (!S) return;
      const mode = { sandbox: '🕯️ Sandbox', story: '📖 Story', vet: '🩺 Vet Mode' }[S.mode];
      const money = S.mode === 'sandbox' && S.sandbox.infinite ? '∞' : HP.money(S.money);
      let acts = '';
      if (S.mode !== 'vet') acts += `<button class="btn small" data-a="adopt">🐾 Adopt</button><button class="btn small" data-a="store">🛒 Store</button><button class="btn small" data-a="kitchen">🍳 Kitchen</button>`;
      if (S.mode === 'story') acts += `<button class="btn small" data-a="storyInfo">📖 Story</button>`;
      if (S.mode === 'sandbox') acts += `<button class="btn small" data-a="sandboxTools">🧪 Tools</button>`;
      acts += `<button class="btn small" data-a="hub">🌙 More</button><button class="btn small ghost" data-a="overview" title="Yard overview (O)">🗺️</button><button class="btn small ghost" data-a="mute" title="Mute">${HP.audio.vol.muted ? '🔇' : '🔊'}</button><button class="btn small" data-a="settings">⚙️</button><button class="btn small ghost" data-a="help">❓</button>`;
      const vetInfo = S.mode === 'vet' ? `<span class="chip">Shift ${S.vet.shift}</span><span class="chip">⭐ Rep ${Math.round(S.vet.rep)}</span><span class="chip">✅ ${S.vet.treated} ❌ ${S.vet.failed}</span><span class="chip">🩺 ${HP.vet.tier()}</span>${HP.vet.active && !HP.vet.ownPet ? `<span class="chip">⏳ ${HP.vet.queue} waiting</span>` : ''}<button class="btn small" data-a="vetUpgrades">🔧 Upgrades</button><button class="btn small ghost" data-a="vetLog">📋 Cases</button><button class="btn small ghost" data-a="vetBook">📘 Conditions</button>` : `<span class="chip">${moonIcon(S.day)} Night ${S.day} · ${fmtHour(S.hour)}</span><span class="chip" title="Pets / max">🐾 ${S.pets.length}/${HP.game.maxPets()}</span>${S.event && S.event !== 'none' ? `<span class="chip" title="${esc(HP.NIGHT_EVENTS[S.event].desc)}">${HP.NIGHT_EVENTS[S.event].icon} ${HP.NIGHT_EVENTS[S.event].name}</span>` : ''}${S.streak ? `<span class="chip" title="Healthy streak">🔥 ${S.streak}</span>` : ''}`;
      $('#top').innerHTML = `<button class="btn small ghost" data-a="menu">☰</button><span class="chip">${mode}</span><span class="chip">💰 ${money}</span>${vetInfo}${HP.world.bloodMoon ? '<span class="chip blood">🩸 Blood Moon</span>' : ''}<div class="acts">${acts}</div>`;
    },
    refresh() {
      if (!HP.game.S) return;
      this.refreshTop();
      const S = HP.game.S;
      if (S.mode === 'vet') return;
      // list
      const sorted = S.pets.slice();
      if (this.listSort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
      if (this.listSort === 'need') sorted.sort((a, b) => HP.Pet.overall(a) - HP.Pet.overall(b));
      if (this.listSort === 'species') sorted.sort((a, b) => a.sp.localeCompare(b.sp));
      sorted.sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0));
      $('#petlist').innerHTML = (S.pets.length > 1 ? `<div class="tabs" style="margin:0"><button class="btn small ghost" data-a="listSort">⇅ ${{ none: 'Order', name: 'Name', need: 'Neediest', species: 'Species' }[this.listSort]}</button><button class="btn small ghost" data-a="waterAll" title="Water all">💧 All</button></div>` : '') + sorted.map((p) => {
        const v = HP.Pet.variety(p);
        const o = HP.Pet.overall(p);
        const urgent = !p.ghost && ['food', 'water', 'clean', 'health'].some((k) => p.s[k] < 20 && !(p.sp === 'fish' && k === 'water'));
        return `<div class="pcard ${HP.game.sel === p.id ? 'sel' : ''} ${urgent ? 'urgent' : ''}" data-a="select" data-v="${p.id}"><b>${HP.SPECIES[p.sp].icon} ${p.star ? '⭐' : ''}${esc(p.name)}</b> <small style="color:var(--gold)">Lv${p.lvl || 1}</small> ${p.ghost ? '👻' : p.ill ? '🤒' : p.sleeping ? '💤' : ''}<div style="color:var(--dim)">${esc(v.name)}</div><div class="mini"><i style="width:${o}%;background:${barColor(o)}"></i></div></div>`;
      }).join('');
      this.renderPanel();
      this.renderObjective();
    },
    renderPanel() {
      const p = HP.game.selected(), el = $('#petpanel');
      if (!p) { el.innerHTML = `<div class="empty">No pets yet. <button class="btn" data-a="adopt">🐾 Adopt a creature</button></div>`; return; }
      const v = HP.Pet.variety(p), sp = HP.SPECIES[p.sp], st = HP.Pet.status(p);
      const bars = HP.Pet.STATS.map((k) => { const val = p.s[k]; const label = k === 'clean' ? HP.Pet.cleanLabel(p.sp) : HP.Pet.LABELS[k]; return `<div class="bar" title="${label}: ${val.toFixed(1)} / 100">${label} ${Math.round(val)}<div class="t"><i style="width:${val}%;background:${k === 'bond' ? 'linear-gradient(90deg,#7a1424,#ff3a4a)' : barColor(val)}"></i></div></div>`; }).join('');
      const groomLabel = p.sp === 'fish' ? '🧽 Clean tank' : HP.Pet.cleanLabel(p.sp) === 'Habitat' ? '🌫️ Mist/clean' : p.sp === 'chinchilla' ? '⏳ Dust bath' : '🪮 Groom';
      el.className = this.panelMin ? 'min' : '';
      el.innerHTML = `
        <button class="btn small ghost collapse" data-a="togglePanel">${this.panelMin ? '▴' : '▾'}</button>
        <div class="head"><span class="name" data-a="rename" title="Rename">${sp.icon} ${esc(p.name)}</span>
          <span class="breed">${esc(v.name)} · <span style="color:${v.eye}">${esc(v.strain.name)}</span> ${sp.one}</span>
          <span class="skulls" title="Care difficulty">${skulls(v.diff)}</span>
          <span class="status ${st.c}">${st.t}</span></div>
        <div class="xprow"><button class="btn small ghost" data-a="prevPet" title="Previous (Shift+Tab)">◀</button><span class="lvl">⭐ Lv ${p.lvl || 1}</span><div class="xp"><i style="width:${Math.min(100, (p.xp || 0) / HP.X.xpNeed(p.lvl || 1) * 100)}%"></i></div><span class="traits">${(p.traits || []).map((t) => `<span class="tag" title="${esc(HP.TRAITS[t].desc)}">${HP.TRAITS[t].icon} ${HP.TRAITS[t].name}</span>`).join('')}<span class="tag">${HP.X.ageStage(p)}</span>${p.herbsT > 0 ? '<span class="tag good">🌿 calm</span>' : ''}</span><button class="btn small ghost" data-a="nextPet" title="Next (Tab)">▶</button></div>
        <div class="bars">${bars}</div>
        <div class="actions">
          <button class="btn" data-a="pick" data-v="feed">🍖 Feed</button>
          ${p.sp !== 'fish' ? '<button class="btn" data-a="act" data-v="water">💧 Water</button>' : ''}
          <button class="btn" data-a="act" data-v="pet">✋ Pet</button>
          <button class="btn" data-a="pick" data-v="play">🎾 Play</button>
          <button class="btn" data-a="pick" data-v="groom">${groomLabel}</button>
          <button class="btn" data-a="act" data-v="sleep">${p.sleeping ? '☀️ Wake' : '💤 Sleep'}</button>
          <button class="btn" data-a="pick" data-v="med">💊 Meds</button>
          <button class="btn" data-a="pick" data-v="trick">🎪 Trick</button>
          <button class="btn" data-a="act" data-v="walk">🚶 Walk</button>
          <button class="btn ghost" data-a="act" data-v="call">📣 Call</button>
          <button class="btn" data-a="vetVisit">🩺 Vet</button>
          <button class="btn ghost" data-a="wardrobe">👗 Wardrobe</button><button class="btn ghost" data-a="beds">🛏️ Bed</button><button class="btn ghost" data-a="toys">🧸 Toys</button><button class="btn ghost" data-a="attrs">🧬 Traits</button>
          <button class="btn ghost" data-a="info">📜 Info</button>
        </div>
        <div class="lore">“${esc(v.strain.desc)}” · Diet: ${HP.DIETS[v.diet]} · ${esc(sp.life)}</div>`;
    },
    renderObjective() {
      const el = $('#objective'), S = HP.game.S;
      if (!S || S.mode !== 'story' || !S.story) { el.hidden = true; return; }
      el.hidden = false;
      if (S.story.done) { el.innerHTML = `<h4>${esc(HP.STORIES[S.story.sp].title)}</h4>✅ Tale complete. Keep caring for your companion, or start a new tale from the menu.`; return; }
      const c = HP.story.chapter(), pr = HP.story.progress();
      const nCh = HP.story.tale().chapters.length;
      el.innerHTML = `<h4>Ch. ${S.story.ch + 1}/${nCh}: ${esc(c.t)}</h4>🎯 ${HP.story.goalText(c)} <b style="color:${pr.done ? 'var(--good)' : 'var(--warn)'}">${pr.text}</b><div class="xp" style="margin:6px 0 4px"><i style="width:${S.story.ch / nCh * 100}%"></i></div><div style="font-size:11px;color:var(--dim)">💡 ${esc((HP.story.hints || {})[c.g.type] || '')}</div>`;
    },
    /* ---------------- labels / fps ---------------- */
    _fpsT: 0, _frames: 0,
    update(dt) {
      if (HP.gfx.q.showFps) { this._frames++; this._fpsT += dt; if (this._fpsT > 0.5) { $('#fps').textContent = Math.round(this._frames / this._fpsT) + ' FPS · ' + HP.gfx.settings.preset; this._frames = 0; this._fpsT = 0; } }
      const S = HP.game.S;
      if (!S || !HP.game.running || HP.vet.active) { this.labels.innerHTML = ''; this._labels = null; return; }
      if (!this._labels || this._labels.n !== HP.game.ents.size) {
        this.labels.innerHTML = ''; this._labels = { n: HP.game.ents.size, m: new Map() };
        HP.game.ents.forEach((e, id) => { const d = document.createElement('div'); d.className = 'plabel'; this.labels.appendChild(d); this._labels.m.set(id, d); });
      }
      const cam = HP.gfx.camera, w = window.innerWidth, h = window.innerHeight, v = new THREE.Vector3();
      this._lt = (this._lt || 0) - dt;
      const txt = this._lt < 0; if (txt) this._lt = 0.5;
      HP.game.ents.forEach((e, id) => {
        const d = this._labels.m.get(id); if (!d || !e.obj) return;
        v.copy(e.obj.position); v.y += e.height * 1.25 + 0.05;
        const dist = v.distanceTo(cam.position);
        v.project(cam);
        if (v.z > 1 || dist > 30) { d.style.display = 'none'; return; }
        d.style.display = '';
        d.style.left = ((v.x + 1) / 2 * w) + 'px'; d.style.top = ((1 - v.y) / 2 * h) + 'px';
        if (txt) { const p = e.pet; d.className = 'plabel' + (HP.game.sel === id ? ' sel' : ''); d.innerHTML = `${esc(p.name)} <small style="opacity:.7">${p.lvl || 1}</small> <i>${p.ghost ? '👻' : p.ill ? '🤒' : p.sleeping ? '💤' : p.s.mood > 75 ? '🖤' : p.s.food < 25 ? '🍖' : ''}</i>`; }
      });
    },
    /* ---------------- modal helpers ---------------- */
    openModal(title, html, kind) { $('#mtitle').innerHTML = title; $('#mbody').innerHTML = html; $('#modal').hidden = false; this.modalKind = kind || 'x'; },
    closeModal() { $('#modal').hidden = true; this.modalKind = null; },
    toast(msg, cls) {
      const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.textContent = msg;
      const box = $('#toasts'); box.appendChild(t);
      while (box.children.length > 5) box.removeChild(box.firstChild);
      setTimeout(() => { t.style.transition = 'opacity .5s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 500); }, 3800);
    },
    scare(k) {
      if (!HP.game.S || HP.game.S.scare === 'off') return;
      const f = $('#flash'); f.style.opacity = ''; f.classList.add('on'); f.style.opacity = String(Math.min(1, k));
      setTimeout(() => { f.classList.remove('on'); f.style.opacity = '0'; }, 120);
      HP.gfx.cam.shake = Math.max(HP.gfx.cam.shake, k);
      if (HP.game.S.scare === 'full') HP.audio && HP.audio.scare();
    },

    /* ---------------- adopt ---------------- */
    openAdopt() {
      const S = HP.game.S;
      const grp = HP.GROUPS[this.adoptGroup || 'all'];
      const groupBar = Object.entries(HP.GROUPS).map(([k, g]) => `<button class="btn small ${(this.adoptGroup || 'all') === k ? 'on' : 'ghost'}" data-a="adoptGroup" data-v="${k}">${g.icon} ${g.name}</button>`).join('');
      const tabs = HP.SPECIES_ORDER.filter((sp) => !grp.sp || grp.sp.includes(sp)).map((sp) => `<button class="btn ${this.adoptSp === sp ? 'on' : 'ghost'}" data-a="adoptTab" data-v="${sp}">${HP.SPECIES[sp].icon} ${HP.SPECIES[sp].name} <small>(${HP.DATA.varieties(sp).length})</small></button>`).join('');
      const q = this.adoptQ.toLowerCase();
      const sorters = { name: (a, b) => a.name.localeCompare(b.name), price: (a, b) => a.price - b.price, diff: (a, b) => a.diff - b.diff, size: (a, b) => a.sizeM - b.sizeM };
      const src = q ? HP.DATA.all().filter((v) => !grp.sp || grp.sp.includes(v.sp)) : HP.DATA.varieties(this.adoptSp);
      const vs = src.filter((v) => (!q || v.full.toLowerCase().includes(q)) && (!this.adoptDiff || v.diff === this.adoptDiff)).slice().sort(sorters[this.adoptSort]);
      const owned = HP.X.meta.best;
      const list = vs.map((v) => `
        <div class="item"><h4>${q ? HP.SPECIES[v.sp].icon + ' ' : ''}${esc(v.name)} ${owned[v.id] ? '<span class="tag good" title="In your bestiary">📕</span>' : ''}</h4><div class="meta" style="font-style:italic">${esc(v.strain.desc)}</div>
          <div class="meta"><span class="eyedot" style="color:${v.eye}"></span> ${esc(v.strain.name)} · ${v.colors.map((c) => `<span class="sw" style="background:${c}"></span>`).join('')}</div>
          <div class="meta">${skulls(v.diff)} · ${HP.DIETS[v.diet]} · ${v.sizeM < 1 ? Math.round(v.sizeM * 100) + ' cm' : v.sizeM.toFixed(1) + ' m'}${v.venom ? ' · <span class="tag bad">venomous</span>' : ''}${v.aggr > 0.35 ? ' <span class="tag bad">bites</span>' : ''}</div>
          ${v.note ? `<div class="meta">${esc(v.note)}</div>` : ''}
          <div class="row"><span class="price">${S.mode === 'sandbox' && S.sandbox.infinite ? 'free' : HP.money(v.price)}</span><span class="grow"></span><button class="btn small ghost" data-a="guide" data-v="v:${v.id}">📖 Learn</button><button class="btn small" data-a="doAdopt" data-v="${v.id}">Adopt</button></div></div>`).join('');
      this.openModal(`🐾 Adopt — ${HP.SPECIES[this.adoptSp].name}`, `<div class="tabs">${groupBar}</div><div class="tabs">${tabs}</div><div class="tabs"><input type="search" placeholder="Search all creatures…" value="${esc(this.adoptQ)}" data-i="adoptSearch" style="flex:1;min-width:160px">${[0, 1, 2, 3, 4, 5].map((d) => `<button class="btn small ${this.adoptDiff === d ? 'on' : 'ghost'}" data-a="adoptDiff" data-v="${d}">${d ? '💀'.repeat(d) : 'Any'}</button>`).join('')}<select data-i="adoptSort" style="width:auto">${['name', 'price', 'diff', 'size'].map((k) => `<option value="${k}" ${this.adoptSort === k ? 'selected' : ''}>Sort: ${k}</option>`).join('')}</select><button class="btn small" data-a="adoptRandom">🎲 Surprise me</button></div><div class="list" id="adoptList">${list || '<div class="empty">Nothing matches.</div>'}</div>`);
    },
    /* ---------------- store ---------------- */
    openStore() {
      const cats = [['food', '🍖 Food'], ['ingredient', '🥕 Ingredients'], ['toy', '🎾 Toys'], ['care', '🧽 Care'], ['med', '💊 Medicine'], ['acc', '🎩 Accessories'], ['habitat', '⚰️ Habitat']];
      const p = HP.game.selected(), v = p && HP.Pet.variety(p);
      const tabs = cats.map(([k, l]) => `<button class="btn ${this.storeTab === k ? 'on' : 'ghost'}" data-a="storeTab" data-v="${k}">${l}</button>`).join('');
      const sq = this.storeQ.toLowerCase();
      const S0 = HP.game.S;
      const items = Object.entries(HP.ITEMS).filter(([, it]) => (sq ? it.name.toLowerCase().includes(sq) : it.cat === this.storeTab)).map(([k, it]) => {
        const nSuit = it.diets ? S0.pets.filter((pp) => HP.dietOk(HP.Pet.variety(pp).diet, it)).length : it.fits ? S0.pets.filter((pp) => it.fits === '*' || it.fits.includes(pp.sp)).length : 0;
        const price = HP.X.price(k), deal = S0.deal === k;
        let tags = '';
        if (it.diets) tags = it.diets.map((d) => `<span class="tag ${v && d === v.diet ? 'good' : ''}">${HP.DIETS[d]}</span>`).join('');
        if (it.fits) tags = it.fits === '*' ? '<span class="tag">any pet</span>' : it.fits.map((s) => `<span class="tag ${p && s === p.sp ? 'good' : ''}">${HP.SPECIES[s].one}</span>`).join('');
        const owned = HP.game.count(k);
        const once = it.cat === 'habitat' || it.reuse || it.cat === 'acc';
        return `<div class="item ${v && it.diets && it.diets.includes(v.diet) ? 'ok' : ''}"><h4>${it.icon} ${esc(it.name)}</h4>${it.desc ? `<div class="meta">${esc(it.desc)}</div>` : ''}<div>${tags}</div>
          ${(it.diets || it.fits) && S0.pets.length ? `<div class="meta">Suits ${nSuit} of your ${S0.pets.length} pets</div>` : ''}
          <div class="row"><span class="price">${price < it.price ? `<s style="opacity:.5">${HP.money(it.price)}</s> ` : ''}${HP.money(price)}${deal ? ' <span class="tag good">DEAL</span>' : ''}</span><span class="meta">owned: ${owned}</span><span class="grow"></span>
          ${once && owned ? '<span class="tag good">owned</span>' : `<button class="btn small" data-a="buy" data-v="${k}">Buy</button>${once ? '' : `<button class="btn small ghost" data-a="buy5" data-v="${k}">×5</button>`}`}</div></div>`;
      }).join('');
      this.openModal(`🛒 Grimwood's Pet Emporium <span style="font-size:14px;color:var(--gold)">💰 ${HP.game.S.sandbox.infinite && HP.game.S.mode === 'sandbox' ? '∞' : HP.money(HP.game.S.money)}</span>`, `<div class="tabs">${tabs}</div><input type="search" placeholder="Search every item…" value="${esc(this.storeQ)}" data-i="storeSearch" style="margin-bottom:8px">${HP.game.S.deal ? `<div class="meta" style="margin-bottom:6px;color:var(--gold)">🏷️ Tonight’s deal: ${HP.ITEMS[HP.game.S.deal].icon} ${esc(HP.ITEMS[HP.game.S.deal].name)} — 40% off${HP.game.S.event === 'market' ? ' · 🛍️ Witching Market: everything 25% off' : ''}</div>` : ''}${p ? `<div class="meta" style="margin-bottom:8px;color:var(--dim)">Green = suits ${esc(p.name)} (${HP.DIETS[v.diet]}).</div>` : ''}<div class="list">${items}</div>`, 'store');
    },
    /* ---------------- kitchen ---------------- */
    openKitchen() {
      const p = HP.game.selected(), v = p && HP.Pet.variety(p);
      const recs = HP.RECIPES.filter((r) => this.kitchenAll || !v || r.diets.includes(v.diet));
      const list = recs.map((r) => {
        const ing = Object.entries(r.ing).map(([k, n]) => { const have = HP.game.count(k) >= n; return `<span class="tag ${have ? 'good' : 'bad'}">${HP.ITEMS[k].icon} ${esc(HP.ITEMS[k].name)}</span>`; }).join(' ');
        const ok = Object.entries(r.ing).every(([k, n]) => HP.game.count(k) >= n);
        const missCost = Object.entries(r.ing).reduce((s, [k, n]) => s + Math.max(0, n - HP.game.count(k)) * HP.ITEMS[k].price, 0);
        const made = HP.game.count('meal:' + r.id);
        return `<div class="item ${v && r.diets.includes(v.diet) ? 'ok' : ''}"><h4>🍲 ${esc(r.name)}</h4><div class="meta">For: ${esc(r.for)} · ${r.diets.map((d) => HP.DIETS[d]).join(', ')}</div>
          <div>${ing}</div><details><summary class="meta">Steps</summary><ol class="steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details>
          <div class="meta">Effect: +${r.fx.f} food, +${r.fx.m} mood, +${r.fx.h || 0} health, +${r.fx.b} bond${made ? ` · <b>${made} ready</b>` : ''}</div>
          <div class="row">${ok ? '' : `<button class="btn small ghost" data-a="buyMissing" data-v="${r.id}">Buy missing (${HP.money(missCost)})</button>`}<span class="grow"></span><button class="btn small" data-a="cook" data-v="${r.id}" ${ok ? '' : 'disabled'}>Cook</button><button class="btn small ghost" data-a="cook3" data-v="${r.id}" ${Object.entries(r.ing).every(([k, n]) => HP.game.count(k) >= n * 3) ? '' : 'disabled'}>×3</button></div></div>`;
      }).join('');
      this.openModal('🍳 The Witch’s Kitchen', `<div class="tabs"><button class="btn ${!this.kitchenAll ? 'on' : 'ghost'}" data-a="kitchenFilter" data-v="0">${v ? 'Suits ' + esc(p.name) : 'All'}</button><button class="btn ${this.kitchenAll ? 'on' : 'ghost'}" data-a="kitchenFilter" data-v="1">All ${HP.RECIPES.length} recipes</button></div>
        <div class="meta" style="color:var(--dim);margin-bottom:8px">Home-made meals give bigger mood, health and bond boosts. Real-world note: recipes are inspired by common homemade-diet ingredients; real pets (especially cats) need vet-approved, balanced diets.</div>
        <div id="cooking"></div><div class="list">${list || '<div class="empty">No recipes for this diet.</div>'}</div>`, 'kitchen');
    },
    cook(id, times) {
      times = times || 1;
      const r = HP.RECIPES.find((x) => x.id === id);
      if (times > 1 && !Object.entries(r.ing).every(([k, n]) => HP.game.count(k) >= n * times)) return;
      if (times > 1) Object.entries(r.ing).forEach(([k, n]) => { for (let i = 0; i < n * (times - 1); i++) HP.game.useItem(k); });
      if (!Object.entries(r.ing).every(([k, n]) => HP.game.count(k) >= n)) return;
      Object.entries(r.ing).forEach(([k, n]) => { for (let i = 0; i < n; i++) HP.game.useItem(k); });
      const box = $('#cooking'); let i = 0;
      box.innerHTML = `<div class="item"><h4>🔥 Cooking ${esc(r.name)}…</h4><div class="meta" id="cookstep"></div><div class="cookbar"><i id="cookfill"></i></div></div>`;
      const step = () => {
        if (i < r.steps.length) { $('#cookstep').textContent = `${i + 1}. ${r.steps[i]}`; $('#cookfill').style.width = ((i + 1) / r.steps.length * 100) + '%'; HP.audio && HP.audio.noise(0.4, 900, 0.5, 0.06); i++; setTimeout(step, 750); }
        else { HP.game.addItem('meal:' + r.id, times); for (let k = 0; k < times; k++) HP.events.emit('cooked', { recipe: r.id }); HP.game.save(); this.toast(`🍲 ${r.name} is ready! Feed it from the Feed menu.`, 'good'); HP.audio && HP.audio.coin(); if (this.modalKind === 'kitchen') this.openKitchen(); }
      };
      step();
    },
    /* ---------------- pickers ---------------- */
    picker(kind) {
      const p = HP.game.selected(); if (!p) return;
      const v = HP.Pet.variety(p), S = HP.game.S;
      let rows = [], title = '';
      const row = (key, icon, name, meta, ok, n) => `<div class="item ${ok ? 'ok' : 'no'}"><h4>${icon} ${esc(name)}</h4><div class="meta">${meta}</div><div class="row"><span class="meta">${n != null ? '×' + n : ''}</span><span class="grow"></span><button class="btn small" data-a="use" data-v="${kind}|${key}">Use</button></div></div>`;
      if (kind === 'feed') {
        title = `🍖 Feed ${esc(p.name)} <small style="color:var(--dim)">(${HP.DIETS[v.diet]})</small>`;
        Object.keys(S.inv).forEach((k) => {
          if (k.startsWith('meal:')) { const r = HP.RECIPES.find((x) => 'meal:' + x.id === k); if (r) rows.push(row(k, '🍲', r.name + ' (home-made)', r.diets.includes(v.diet) ? '<span class="tag good">suits diet</span>' : '<span class="tag bad">wrong diet</span>', r.diets.includes(v.diet), S.inv[k])); }
          else { const it = HP.ITEMS[k]; if (it && it.cat === 'food') { const ok = HP.dietOk(v.diet, it); rows.push(row(k, it.icon, it.name, `<span class="tag">+${Math.round((it.f || 0) * (ok ? 1 : 0.4))} food</span>` + (ok ? '<span class="tag good">suits diet</span>' : '<span class="tag bad">wrong diet</span>') + (k === p.fav ? ' <span class="tag good">favourite ♥</span>' : ''), ok, S.inv[k])); } }
        });
      } else if (kind === 'play') {
        title = `🎾 Play with ${esc(p.name)}`;
        rows.push(`<div class="item"><h4>✋ Just play</h4><div class="meta">No toy needed. Small mood boost.</div><div class="row"><span class="grow"></span><button class="btn small" data-a="use" data-v="play|">Play</button></div></div>`);
        Object.keys(S.inv).forEach((k) => { const it = HP.ITEMS[k]; if (it && it.cat === 'toy') { const ok = it.fits === '*' || it.fits.includes(p.sp); rows.push(row(k, it.icon, it.name, ok ? '<span class="tag good">loves this</span>' : '<span class="tag bad">not interested</span>', ok, null)); } });
      } else if (kind === 'groom') {
        title = `🧽 Clean / groom ${esc(p.name)}`;
        rows.push(`<div class="item"><h4>🧤 By hand</h4><div class="meta">Free, +18 ${HP.Pet.cleanLabel(p.sp)}.</div><div class="row"><span class="grow"></span><button class="btn small" data-a="use" data-v="groom|">Do it</button></div></div>`);
        Object.keys(S.inv).forEach((k) => { const it = HP.ITEMS[k]; if (it && it.cat === 'care') rows.push(row(k, it.icon, it.name, `+${it.c} ${HP.Pet.cleanLabel(p.sp)}${it.reuse ? ' · reusable' : ''}`, true, it.reuse ? null : S.inv[k])); });
      } else if (kind === 'med') {
        title = `💊 Medicine for ${esc(p.name)}`;
        Object.keys(S.inv).forEach((k) => { const it = HP.ITEMS[k]; if (it && it.cat === 'med') rows.push(row(k, it.icon, it.name, esc(it.desc), true, S.inv[k])); });
      } else if (kind === 'acc') {
        title = `🎩 Dress ${esc(p.name)}`;
        const full = ['quad', 'bird', 'bat'].includes(HP.SPECIES[p.sp].plan);
        Object.keys(S.inv).forEach((k) => { const it = HP.ITEMS[k]; if (it && it.cat === 'acc' && (full || it.acc === 'halo')) rows.push(row(it.acc, it.icon, it.name, p.acc === it.acc ? '<span class="tag good">wearing — click to remove</span>' : 'Shown on the 3D model', true, null)); });
        if (!full) rows.push('<div class="empty">This creature can only wear the Ghostly Halo.</div>');
      }
      if (kind === 'feed') rows.sort((a, b) => (b.includes('item ok') ? 1 : 0) - (a.includes('item ok') ? 1 : 0));
      if (kind === 'trick') {
        title = `🎪 Tricks for ${esc(p.name)} <small style="color:var(--dim)">(bond ${Math.round(p.s.bond)})</small>`;
        rows = HP.TRICKS.map((T) => `<div class="item ${p.s.bond >= T.bond ? 'ok' : 'no'}"><h4>${T.icon} ${T.name}</h4><div class="meta">${(p.tricks || []).includes(T.id) ? '<span class="tag good">learned</span>' : `Needs bond ${T.bond}`}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="use" data-v="trick|${T.id}" ${p.s.bond >= T.bond ? '' : 'disabled'}>Perform</button></div></div>`);
      }
      if (!rows.length) rows.push(`<div class="empty">Nothing in your inventory. <button class="btn small" data-a="store">🛒 Visit the store</button></div>`);
      this.openModal(title, `<div class="list">${rows.join('')}</div>`, 'picker');
    },
    /* ---------------- settings ---------------- */
    openSettings() {
      const G = HP.gfx, q = G.q, S = HP.game.S;
      const presets = G.ORDER.map((k) => `<button class="btn ${G.settings.preset === k && !Object.keys(G.settings.over || {}).filter((x) => x !== 'showFps').length ? 'on' : 'ghost'}" data-a="preset" data-v="${k}">${G.PRESETS[k].label}</button>`).join('');
      const rng = (key, label, min, max, step) => `<div class="r"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${q[key]}" data-i="gfxRange" data-k="${key}"><b id="gv_${key}">${q[key]}</b></div>`;
      const tog = (key, label) => `<div class="r"><span>${label}</span><button class="btn small ${q[key] ? 'on' : 'ghost'}" data-a="gfxToggle" data-v="${key}">${q[key] ? 'On' : 'Off'}</button></div>`;
      const vol = (k, l) => `<div class="r"><span>${l}</span><input type="range" min="0" max="1" step="0.05" value="${HP.audio.vol[k]}" data-i="vol" data-k="${k}"></div>`;
      const scare = S ? S.scare : HP.store.get('hp_scare', 'mild');
      this.openModal('⚙️ Settings', `
        <h5>Graphics preset</h5><div class="presets">${presets}</div>
        <div class="meta" style="color:var(--dim);font-size:12px">Potato turns off fur, shadows, grass and particles and renders at half resolution. Supercomputer uses 48 fur shells, 4K shadows, 32k grass blades and super-sampling.</div>
        <h5>Advanced</h5><div class="set">
          ${rng('dpr', 'Resolution scale', 0.35, 3, 0.05)}${rng('fur', 'Fur shells', 0, 64, 1)}${rng('furDen', 'Fur density', 0.5, 3, 0.1)}${rng('segs', 'Model detail', 8, 64, 2)}
          ${rng('shadows', 'Shadows (0 off · 1 · 2 soft)', 0, 2, 1)}${rng('shadowSize', 'Shadow map', 512, 4096, 512)}${rng('trees', 'Dead trees', 0, 60, 1)}${rng('graves', 'Gravestones', 0, 60, 1)}
          ${rng('grass', 'Grass blades', 0, 40000, 1000)}${rng('particles', 'Wisps / fireflies', 0, 5000, 50)}${rng('mist', 'Ground mist layers', 0, 12, 1)}${rng('lights', 'Lantern lights', 0, 8, 1)}
          ${rng('exposure', 'Brightness', 0.6, 2.2, 0.05)}${rng('maxPets', 'Max pets', 2, 16, 1)}
          ${tog('aa', 'Anti-aliasing')}${tog('env', 'Reflections')}${tog('glow', 'Eye glow')}${tog('showFps', 'FPS counter')}
        </div>
        <h5>Visuals & accessibility</h5><div class="set">
          ${rng('fov', 'Field of view', 35, 90, 1)}${rng('fogMul', 'Fog thickness', 0.2, 3, 0.1)}${rng('glowK', 'Eye-glow strength', 0, 3, 0.1)}${rng('uiScale', 'UI size', 0.75, 1.5, 0.05)}
          ${tog('grain', 'Film grain')}${tog('vignette', 'Vignette')}${tog('labels', 'Name labels')}${tog('minimap', 'Mini-map')}
          ${tog('reduceMotion', 'Reduce motion (no shake)')}${tog('noFlash', 'No flashing lights')}${tog('colorblind', 'Colour-blind bars')}${tog('autoQ', 'Auto quality (drop preset if slow)')}
          <div class="r"><span>Colour grading</span><select data-i="grade" style="width:150px">${Object.keys(G.GRADES).map((k) => `<option value="${k}" ${q.grade === k ? 'selected' : ''}>${k[0].toUpperCase() + k.slice(1)}</option>`).join('')}</select></div>
          <div class="r"><span>Render size</span><b>${Math.round(G.renderer.domElement.width)}×${Math.round(G.renderer.domElement.height)}</b><button class="btn small ghost" data-a="benchmark">⏱️ Benchmark</button></div>
        </div>
        <h5>Audio</h5><div class="set">${vol('master', 'Master')}${vol('amb', 'Ambience')}${vol('sfx', 'Effects')}${vol('music', 'Music box')}</div>
        <h5>Scares</h5><div class="tabs">${['off', 'mild', 'full'].map((k) => `<button class="btn ${scare === k ? 'on' : 'ghost'}" data-a="scareLvl" data-v="${k}">${{ off: '😌 Off', mild: '😨 Mild', full: '😱 Full jump-scares' }[k]}</button>`).join('')}</div>
        ${S ? `<h5>Save</h5><div class="tabs"><button class="btn" data-a="saveNow">💾 Save now</button><button class="btn ghost" data-a="exportSave">⬇️ Export save</button><button class="btn ghost" data-a="importSave">⬆️ Import save</button><button class="btn ghost" data-a="resetMode">🗑️ Delete this ${S.mode} save</button></div><div class="meta" style="font-size:12px;color:var(--dim)">Last saved: ${HP.game.lastSave ? new Date(HP.game.lastSave).toLocaleTimeString() : 'not yet'} · autosaves every 15 s</div>` : `<h5>Save</h5><div class="tabs"><button class="btn ghost" data-a="importSave">⬆️ Import save</button></div>`}`, 'settings');
    },
    openSandboxTools() {
      const sb = HP.game.S.sandbox;
      const t = (k, l) => `<button class="btn ${sb[k] ? 'on' : 'ghost'}" data-a="sbToggle" data-v="${k}">${l}</button>`;
      this.openModal('🧪 Sandbox tools', `
        <h5>Cheats</h5><div class="tabs">${t('infinite', '∞ Unlimited money')}${t('freeze', '🧊 Freeze needs')}${t('blood', '🩸 Blood Moon')}${t('blacklight', '🟣 Blacklight')}</div>
        <h5>Time speed</h5><div class="tabs">${[0, 0.5, 1, 2, 5, 20].map((x) => `<button class="btn ${sb.timeScale === x ? 'on' : 'ghost'}" data-a="timeScale" data-v="${x}">${x === 0 ? '⏸ Pause' : x + '×'}</button>`).join('')}</div>
        <h5>Weather</h5><div class="tabs">${['clear', 'fog', 'rain', 'storm'].map((w) => `<button class="btn ${sb.weather === w ? 'on' : 'ghost'}" data-a="weather" data-v="${w}">${{ clear: '🌙 Clear', fog: '🌫️ Fog', rain: '🌧️ Rain', storm: '⛈️ Storm' }[w]}</button>`).join('')}</div>
        <h5>Hour of the night</h5><div class="set"><div class="r"><span>Clock</span><input type="range" min="0" max="23.9" step="0.5" value="${HP.game.S.hour}" data-i="setHour"></div></div>
        <h5>More cheats</h5><div class="tabs">${t('nobite', '🧤 No-bite mode')}<button class="btn" data-a="skipNight">⏭️ Skip to next night</button><button class="btn" data-a="healAll">💚 Heal & revive all</button></div>
        <h5>Spawning</h5><div class="tabs"><button class="btn" data-a="spawnRandom">🎲 Random creature</button><button class="btn" data-a="spawnPack">🎲×5 Spawn a pack</button><button class="btn" data-a="cloneSel">🧬 Clone selected</button><button class="btn" data-a="fillNeeds">✨ Fill all needs</button><button class="btn" data-a="sickAll">🤒 Make selected sick</button><button class="btn ghost" data-a="releaseSel">🌫️ Release selected</button><button class="btn ghost" data-a="lightning">⚡ Lightning</button><button class="btn ghost" data-a="figure">🧍 Summon figure</button></div>`, 'tools');
    },
    help() {
      this.openModal('❓ How to play', `<div style="font-size:14px;line-height:1.55">
        <p><b>Camera:</b> drag to orbit, scroll or pinch to zoom. Tap a creature to select it — the camera follows it.</p>
        <p><b>Care:</b> keep Hunger, Thirst, Happiness, Energy, Hygiene and Health up. Higher 💀 difficulty means needs fall faster, more illness and more bites. Each animal has a diet — feeding the wrong food makes it miserable or sick. Every pet secretly has a favourite food.</p>
        <p><b>Kitchen:</b> buy ingredients in the store, cook home-made meals, then feed them for big boosts.</p>
        <p><b>Sickness:</b> cheap tonics cure mild illness; serious ones need the 🩺 Vet, where you run tests, diagnose and pick a treatment. If health hits zero your pet becomes a ghost — an Ectoplasm Tonic brings it back.</p>
        <p><b>Blood Moon:</b> every 7th night. Pets get restless, eyes blaze, illness is more likely.</p>
        <p><b>Vet Mode:</b> use tests wisely — each costs money and patience. Correct diagnosis + treatment earns fees and reputation.</p>
        <p><b>Graphics:</b> ⚙️ Settings has presets from 🥔 Potato to 🧠 Supercomputer plus every individual option.</p></div>`);
    },
    info() {
      const p = HP.game.selected(); if (!p) return;
      const v = HP.Pet.variety(p), sp = HP.SPECIES[p.sp];
      const fav = p.s.bond >= 40 && p.fav ? HP.ITEMS[p.fav].name : '??? (raise bond to 40)';
      this.openModal(`📜 ${esc(p.name)}`, `<div style="font-size:14px;line-height:1.6">
        <p><b>${esc(v.name)}</b> — ${sp.one}, <span style="color:${v.eye}">${esc(v.strain.name)} strain</span>. ${esc(v.strain.desc)}</p>
        <p>Difficulty ${skulls(v.diff)} · Diet: ${HP.DIETS[v.diet]} · Size ${v.sizeM < 1 ? Math.round(v.sizeM * 100) + ' cm' : v.sizeM.toFixed(2) + ' m'} · Temperament: ${v.aggr > 0.4 ? 'vicious' : v.aggr > 0.2 ? 'snappy' : 'tolerant'}${v.venom ? ' · <b style="color:var(--bad)">VENOMOUS</b>' : ''}</p>
        <p>Favourite food: ${esc(fav)} · Adopted night ${p.born} · Meals eaten: ${p.fedCount}</p>
        <p>${esc(sp.life)}</p>
        <p>⭐ Level ${p.lvl || 1} · ${HP.X.ageStage(p)} · Traits: ${(p.traits || []).map((t) => `${HP.TRAITS[t].icon} <b>${HP.TRAITS[t].name}</b> — ${esc(HP.TRAITS[t].desc)}`).join('; ')}</p>
        <p>🧬 Quirk: ${esc((HP.QUIRKS[p.sp] || { desc: 'No special quirk.' }).desc)}</p>
        ${p.note ? `<p>📝 ${esc(p.note)}</p>` : ''}
        <p>🎪 Tricks: ${(p.tricks || []).length ? p.tricks.map((t) => HP.TRICKS.find((x) => x.id === t).name).join(', ') : 'none yet'}</p>
        <p style="color:var(--gold)">🔎 Real fact: ${esc(HP.FACTS[p.sp])}</p>
        <h5>Journal</h5><div class="log">${(p.journal || []).map((j) => `<div>${esc(j)}</div>`).join('') || 'Nothing yet.'}</div>
        <div class="tabs" style="margin-top:10px"><button class="btn ghost" data-a="guideSel">📖 Learn about it</button><button class="btn ghost" data-a="rename">✏️ Rename</button><button class="btn ghost" data-a="nameGen">🎲 New name</button><button class="btn ghost" data-a="star">⭐ Favourite</button><button class="btn ghost" data-a="note">📝 Note</button><button class="btn ghost" data-a="share">📋 Copy card</button><button class="btn ghost" data-a="releaseSel">🌫️ Release into the fog</button></div></div>`);
    },
    /* ---------------- story ---------------- */
    openStorySelect() {
      const cards = HP.SPECIES_ORDER.map((sp) => { const t = HP.STORIES[sp]; return `<div class="item ${HP.X.meta.badges[sp] ? 'ok' : ''}"><h4>${HP.SPECIES[sp].icon} ${esc(t.title)} ${HP.X.meta.badges[sp] ? '✅' : ''}</h4><div class="meta">${esc(t.intro)}</div><div class="row"><select id="sv_${sp}">${HP.DATA.varieties(sp).map((v) => `<option value="${v.id}">${esc(v.name)} (${'💀'.repeat(v.diff)})</option>`).join('')}</select><button class="btn small" data-a="startStory" data-v="${sp}">Begin</button></div></div>`; }).join('');
      this.openModal(`📖 Choose your tale <small style="color:var(--gold)">${Object.keys(HP.X.meta.badges).length}/${HP.SPECIES_ORDER.length} complete</small>`, `<div class="list">${cards}</div>`, 'locked');
    },
    storyIntro() {
      const t = HP.story.tale();
      this.openModal(esc(t.title), `<div class="letter"><h3>${esc(t.title)}</h3>${esc(t.intro)}</div><div class="row" style="margin-top:12px;display:flex"><span class="grow"></span><button class="btn big" data-a="storyBegin">Read chapter one →</button></div>`, 'locked');
    },
    storyChapter() {
      const c = HP.story.chapter(), st = HP.game.S.story;
      this.openModal(`Chapter ${st.ch + 1}`, `<div class="letter"><h3>${esc(c.t)}</h3>${esc(c.x)}<div class="goal">🎯 ${HP.story.goalText(c)} · Reward ${HP.money(c.r)}</div></div><div style="margin-top:12px;display:flex"><span class="grow"></span><button class="btn big" data-a="chapterGo">Continue</button></div>`, 'locked');
    },
    storyEnd() {
      const t = HP.story.tale(), p = HP.story.pet();
      this.openModal('The End', `<div class="letter"><h3>${esc(t.title)} — complete</h3>The curse is broken — or perhaps it simply belongs to you now. ${esc(p ? p.name : 'Your companion')} will stay at Hollow Manor forever. And ever. And ever.</div><div style="margin-top:12px;display:flex;gap:8px"><span class="grow"></span><button class="btn ghost" data-a="closeModal">Stay in the yard</button><button class="btn" data-a="newStory">Start another tale</button></div>`);
      HP.audio && HP.audio.chime();
    },
    /* ---------------- vet ---------------- */
    vetPanel() {
      const V = HP.vet, c = V.c, el = $('#vetpanel');
      if (!c) { el.hidden = true; return; }
      el.hidden = false;
      if (!V.ownPet) $('#petpanel').hidden = true;
      const sp = HP.SPECIES[c.pet.sp];
      const up = HP.game.S.vet.up || {};
      const tests = Object.entries(HP.TESTS).map(([k, T]) => { const cost = k === 'xray' && up.xray ? T.cost / 2 : k === 'emf' && up.lantern ? 0 : T.cost; const tm = (k === 'blood' || k === 'fecal') && up.assistant ? Math.round(T.time / 2) : T.time; return `<button class="btn ${c.tests[k] ? 'on' : 'ghost'}" data-a="vetTest" data-v="${k}" ${c.tests[k] ? 'disabled' : ''}>${T.icon} ${T.name}<br><small style="color:var(--dim)">${cost ? HP.money(cost) : 'free'} · ${tm}s</small></button>`; }).join('');
      const log = Object.entries(c.tests).map(([k, r]) => `<div><b>${HP.TESTS[k].icon} ${HP.TESTS[k].name}:</b> <span style="color:${c.abn && c.abn[k] ? 'var(--bad)' : 'inherit'}">${esc(r)}</span></div>`).join('') || '<div style="color:var(--dim)">Run tests to gather clues.</div>';
      const conds = HP.conditionsFor(c.pet.sp);
      el.innerHTML = `<h3>${sp.icon} ${esc(c.pet.name)}</h3>
        <div class="meta" style="color:var(--dim);font-size:12px">${esc(c.v.name)} · <span style="color:${c.v.eye}">${esc(c.v.strain.name)}</span> · ${skulls(c.v.diff)}</div>
        <div style="font-size:13px;margin-top:6px"><b>Owner:</b> ${esc(c.owner)}<br><b>Complaint:</b> “${esc(c.complaint)}”</div>
        ${V.ownPet ? '' : `<div class="pat"><i id="vetpat" style="width:${Math.max(0, c.patience)}%"></i></div><div class="meta" style="font-size:11px;color:var(--dim)">Owner patience${c.emergency ? ' ⚡' : ''} · fee ${HP.money(c.fee)} · tests so far ${HP.money(c.cost)}</div>`}
        <div class="tests">${tests}</div><button class="btn small ghost" data-a="vetHint">💡 Hint${V.ownPet ? '' : ' (−3 rep)'}</button>
        <div class="log">${log}</div>
        <label class="f">Diagnosis</label><select id="vdiag"><option value="healthy">Healthy (nothing wrong)</option>${conds.map((x) => `<option value="${x.id}">${esc(x.name)}${(HP.game.S.vet.seen || {})[x.id] ? ' ✓' : ''}</option>`).join('')}</select>
        <label class="f">Treatment</label><select id="vtreat">${Object.entries(HP.TREATMENTS).map(([k, T]) => `<option value="${k}">${esc(T.name)}${T.cost ? ' — ' + HP.money(T.cost) : ''}</option>`).join('')}</select>
        <div style="display:flex;gap:8px;margin-top:10px"><button class="btn grow" data-a="vetSubmit">✅ Treat</button>${V.ownPet ? '<button class="btn ghost" data-a="vetLeave">Leave</button>' : '<button class="btn ghost" data-a="vetSkip">Send away</button>'}</div>`;
    },
    vetPatience(v) { const i = $('#vetpat'); if (i) i.style.width = Math.max(0, v) + '%'; },
    closeVet() { $('#vetpanel').hidden = true; if (HP.game.S && HP.game.S.mode !== 'vet') $('#petpanel').hidden = false; },
    shiftSummary(log) {
      const S = HP.game.S;
      $('#vetpanel').hidden = true;
      this.openModal('🌅 Shift over', `<div class="letter"><h3>Dawn at the clinic</h3>Treated: <b>${log.treated}</b> · Lost: <b>${log.failed}</b><br>Earned tonight: <b>${HP.money(log.earned)}</b>${log.record ? ' 🏆 new record!' : ''}<br>Best shift ever: ${HP.money(HP.X.meta.bestShift)}<br>Reputation: <b>${Math.round(S.vet.rep)}</b>/100 · Total money ${HP.money(S.money)}</div><div style="margin-top:12px;display:flex;gap:8px"><span class="grow"></span><button class="btn ghost" data-a="menu">Main menu</button><button class="btn big" data-a="nextShift">Next shift →</button></div>`, 'locked');
      HP.game.save();
    }
  };

  /* ---------------- actions ---------------- */
  const A = UI.A = {
    newGame(mode) { if (HP.game.hasSave(mode) && !confirm('Start over? Your current ' + mode + ' save will be replaced.')) return; HP.store.del(HP.game.key(mode)); HP.game.start(mode, true); },
    play(mode) { HP.game.start(mode, false); },
    menu() { UI.closeModal(); HP.vet.leave(true); $('#vetpanel').hidden = true; HP.game.exitToMenu(); },
    select(id) { HP.game.select(id); UI.freeCam = false; },
    closeModal() { UI.closeModal(); },
    adopt() { UI.openAdopt(); },
    adoptGroup(g) { UI.adoptGroup = g; const G = HP.GROUPS[g]; if (G.sp && !G.sp.includes(UI.adoptSp)) UI.adoptSp = G.sp[0]; UI.adoptQ = ''; UI.openAdopt(); },
    adoptTab(sp) { UI.adoptSp = sp; UI.adoptQ = ''; UI.openAdopt(); },
    doAdopt(id) { const sp = id.split('_')[0]; const p = HP.game.adopt(sp, id); if (p) { UI.closeModal(); UI.toast(`🐾 ${p.name} the ${HP.Pet.variety(p).name} has joined Hollow Manor.`, 'good'); } },
    store() { UI.openStore(); },
    storeTab(k) { UI.storeTab = k; UI.openStore(); },
    buy(k) { if (HP.game.buy(k, 1)) { UI.toast(`Bought ${HP.ITEMS[k].name}.`, 'good'); UI.openStore(); UI.refreshTop(); } },
    buy5(k) { if (HP.game.buy(k, 5)) { UI.toast(`Bought 5× ${HP.ITEMS[k].name}.`, 'good'); UI.openStore(); UI.refreshTop(); } },
    kitchen() { UI.openKitchen(); },
    kitchenFilter(v) { UI.kitchenAll = v === '1'; UI.openKitchen(); },
    buyMissing(id) { const r = HP.RECIPES.find((x) => x.id === id); let ok = true; Object.entries(r.ing).forEach(([k, n]) => { const need = n - HP.game.count(k); if (need > 0 && ok) ok = HP.game.buy(k, need); }); if (ok) UI.toast('Ingredients bought.', 'good'); UI.openKitchen(); },
    cook(id) { UI.cook(id); },
    pick(kind) { UI.picker(kind); },
    use(v) { const [kind, key] = v.split('|'); UI.closeModal(); HP.game.action(kind, key || null); },
    act(kind) { HP.game.action(kind); },
    rename() { const p = HP.game.selected(); if (!p) return; const n = prompt('Name your creature:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 24); HP.game.save(); UI.refresh(); UI._labels = null; if (UI.modalKind) UI.closeModal(); } },
    togglePanel() { UI.panelMin = !UI.panelMin; UI.renderPanel(); },
    info() { UI.info(); },
    vetVisit() { const p = HP.game.selected(); if (!p) return; if (p.ghost) { UI.toast('The vet cannot treat ghosts. Try an Ectoplasm Tonic.', 'bad'); return; } UI.closeModal(); HP.vet.visit(p); },
    vetTest(k) { HP.vet.runTest(k); },
    vetSubmit() { HP.vet.submit($('#vdiag').value, $('#vtreat').value); },
    vetLeave() { HP.vet.leave(false); UI.closeVet(); },
    vetSkip() { HP.vet.finish(false, 'You turned the patient away.'); },
    nextShift() { UI.closeModal(); HP.vet.startShift(); },
    settings() { UI.openSettings(); },
    help() { UI.help(); },
    preset(k) { HP.gfx.setPreset(k); UI.openSettings(); UI.toast('Graphics: ' + HP.gfx.PRESETS[k].label); },
    gfxToggle(k) { HP.gfx.setOpt(k, !HP.gfx.q[k]); UI.openSettings(); },
    scareLvl(k) { HP.store.set('hp_scare', k); if (HP.game.S) { HP.game.S.scare = k; HP.game.save(); } UI.openSettings(); },
    saveNow() { HP.game.save(); UI.toast('💾 Saved.', 'good'); },
    resetMode() { const m = HP.game.S.mode; if (!confirm('Delete your ' + m + ' save permanently?')) return; HP.store.del(HP.game.key(m)); HP.game.clear(); HP.game.S = null; UI.showMenu(); },
    sandboxTools() { UI.openSandboxTools(); },
    sbToggle(k) {
      const sb = HP.game.S.sandbox; sb[k] = !sb[k];
      if (k === 'blood') HP.world.setBloodMoon(sb.blood || HP.game.isBloodNight());
      if (k === 'blacklight') HP.world.blacklight = sb.blacklight;
      HP.game.save(); UI.openSandboxTools(); UI.refreshTop();
    },
    timeScale(x) { HP.game.S.sandbox.timeScale = +x; HP.game.save(); UI.openSandboxTools(); },
    weather(w) { HP.game.S.sandbox.weather = w; HP.world.setWeather(w); HP.game.save(); UI.openSandboxTools(); },
    spawnRandom() { const sp = HP.SPECIES_ORDER[Math.floor(Math.random() * HP.SPECIES_ORDER.length)]; const vs = HP.DATA.varieties(sp); const v = vs[Math.floor(Math.random() * vs.length)]; const p = HP.game.adopt(sp, v.id, { free: true }); if (p) UI.toast(`🎲 ${p.name} the ${v.name} crawled out of the fog.`, 'good'); },
    fillNeeds() { HP.game.S.pets.forEach((p) => { HP.Pet.STATS.forEach((k) => { if (k !== 'bond') p.s[k] = 100; }); p.ill = null; }); UI.refresh(); },
    sickAll() { const p = HP.game.selected(); if (p && !p.ghost) HP.Pet.makeIll(p); UI.refresh(); },
    releaseSel() { const p = HP.game.selected(); if (p && confirm(`Release ${p.name} into the fog forever?`)) { UI.closeModal(); HP.game.release(p.id); } },
    lightning() { HP.world.lightning(); },
    figure() { HP.world.spawnFigure(); },
    storyInfo() { if (HP.game.S.story && !HP.game.S.story.done) UI.storyChapter(); else UI.openStorySelect(); },
    startStory(sp) { const vid = $('#sv_' + sp).value; UI.closeModal(); HP.story.start(sp, vid); },
    storyBegin() { UI.closeModal(); UI.storyChapter(); },
    chapterGo() { UI.closeModal(); HP.story.beginChapter(); },
    newStory() { UI.closeModal(); HP.store.del(HP.game.key('story')); HP.game.start('story', true); }
  };
  const I = UI.I = {
    adoptSearch(v) { UI.adoptQ = v; clearTimeout(UI._st); UI._st = setTimeout(() => { UI.openAdopt(); const s = HP.$('[data-i=adoptSearch]'); if (s) { s.focus(); s.setSelectionRange(v.length, v.length); } }, 250); },
    gfxRange(v, el) { const k = el.dataset.k; HP.$('#gv_' + k).textContent = v; clearTimeout(UI._gt); UI._gt = setTimeout(() => HP.gfx.setOpt(k, +v), 350); },
    vol(v, el) { HP.audio.unlock(); HP.audio.vol[el.dataset.k] = +v; HP.audio.apply(); }
  };
})(window.HP);
