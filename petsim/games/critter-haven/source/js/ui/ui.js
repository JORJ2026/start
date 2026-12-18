/* DOM user interface. */
(function (PS) {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) { const v = attrs[k]; if (k === 'class') el.className = v; else if (k === 'style') el.style.cssText = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'html') el.innerHTML = v; else if (v !== false && v !== null && v !== undefined) el.setAttribute(k, v); }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid);
    return el;
  }
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const NEED_UI = { hunger: ['🍖', 'Hunger', '#ff9f5a'], thirst: ['💧', 'Thirst', '#5ab0ff'], energy: ['⚡', 'Energy', '#ffd84a'], fun: ['🎾', 'Fun', '#ff6fb0'], hygiene: ['🛁', 'Hygiene', '#6fd3e8'], social: ['💞', 'Social', '#c58cff'], special: ['⭐', 'Special', '#6fd3a8'] };
  const DIFF_LABEL = ['', 'Beginner', 'Easy', 'Moderate', 'Challenging', 'Expert'];

  class UI {
    constructor(game) {
      this.g = game; game.ui = this;
      this.top = $('#top'); this.petPanel = $('#petPanel'); this.actions = $('#actions'); this.petListEl = $('#petList'); this.modal = $('#modal'); this.menuEl = $('#menu');
      this.storyPanel = $('#storyPanel'); this.vetPanel = $('#vetPanel'); this.toasts = $('#toasts'); this.floatsEl = $('#floats'); this.fpsEl = $('#fps'); this.picker = $('#picker');
      this.paradeTop = $('#paradeTop'); this.paradeBar = $('#paradeBar'); this.paradeHint = $('#paradeHint');
      game.on('*', (ev, pet, data) => game.storyEvent(ev, pet, data));
      this.buildTop(); this.buildActions(); this.initExtras();
      this.showMenu();
    }
    // ---------------- top bar ----------------
    buildTop() {
      this.top.innerHTML = '';
      this.coinsEl = h('div', { class: 'coins' });
      this.midEl = h('div', { class: 'mid' });
      const btn = (t, f, title) => h('button', { onclick: f, title: title || '' }, t);
      this.topBtns = h('div', { class: 'btns' },
        btn('🛒 Store', () => this.openStore()), btn('🍳 Kitchen', () => this.openKitchen()), btn('🐾 Pets', () => this.openPets()),
        btn('⚙️ Graphics', () => this.openSettings()), h('button', { class: 'mkeep-no', onclick: () => this.openMore(), title: 'More: bag, achievements, help, photo…' }, '⋯'), btn('☰ Menu', () => { if (this.g.mode === 'parade' && this.g.parade && !this.g.parade.done && !confirm('Leave this parade level?')) return; this.showMenu(); }));
      this.top.append(h('div', { class: 'brand' }, '🐾 Critter ', h('span', null, 'Haven 3D')), this.midEl, this.coinsEl, this.topBtns);
      this.refreshTop();
    }
    refreshTop() {
      const g = this.g, s = g.state; this.coinsEl.textContent = (s.creative ? '∞' : Math.floor(s.coins)) + ' 🪙';
      const hh = Math.floor(s.hour), mm = Math.floor((s.hour % 1) * 60);
      const clock = `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`;
      const label = { menu: 'Main Menu', sandbox: 'Sandbox', story: 'Story Mode', vet: 'Vet Clinic', parade: 'Pet Parade' }[g.mode];
      const wx = { clear: g.isNight() ? '🌙' : '☀️', cloudy: '☁️', rain: '🌧️' }[s.weather ? s.weather.kind : 'clear'];
      this.midEl.textContent = g.mode === 'sandbox' || g.mode === 'story' ? `${label} · Day ${s.day} · ${clock} ${wx}${g.timeScale !== 1 ? ' · ' + (g.timeScale === 0 ? '⏸' : g.timeScale + '×') : ''}` : label;
    }
    setModeUI() {
      const m = this.g.mode; const care = m === 'sandbox' || m === 'story';
      this.top.classList.toggle('hidden', m === 'menu');
      this.petPanel.classList.toggle('hidden', !care); this.actions.classList.toggle('hidden', !care);
      this.petListEl.classList.toggle('hidden', m !== 'sandbox'); this.storyPanel.classList.toggle('hidden', m !== 'story');
      this.vetPanel.classList.toggle('hidden', m !== 'vet');
      for (const el of [this.paradeTop, this.paradeBar, this.paradeHint]) el.classList.toggle('hidden', m !== 'parade');
      this.picker.classList.add('hidden');
      this.refreshTop(); this.refreshPet(); this.refreshPetList();
    }
    // ---------------- menu ----------------
    showMenu() {
      this.closeModal(); this.g.enterMenu(); this.setModeUI();
      const g = this.g; const s = g.settings;
      const b = (ic, t, sub, f, cls) => h('button', { class: cls || '', onclick: f }, h('span', { class: 'ic' }, ic), h('span', null, t, h('small', null, sub)));
      const presetSel = h('select', { onchange: (e) => { g.setPreset(e.target.value); } }, ...Object.keys(PS.PRESETS).map(k => h('option', { value: k, selected: s.preset === k ? 'selected' : null }, PS.PRESETS[k].label)));
      this.menuEl.innerHTML = '';
      const last = g.state.lastMode; const cont = last === 'story' && g.state.lastStory ? h('button', { class: 'green', style: 'width:100%;margin-bottom:10px;padding:12px', onclick: () => { this.menuEl.classList.add('hidden'); g.enterStory(g.state.lastStory); this.setModeUI(); this.refreshStory(); } }, '▶ Continue story: ' + PS.STORIES[g.state.lastStory].title) : g.state.pets.length ? h('button', { class: 'green', style: 'width:100%;margin-bottom:10px;padding:12px', onclick: () => this.startMode('sandbox') }, `▶ Continue — ${g.state.pets.length} pet${g.state.pets.length > 1 ? 's' : ''} waiting`) : null;
      this.menuEl.append(h('div', { class: 'box panel' },
        h('h1', null, '🐾 Critter ', h('span', null, 'Haven 3D')),
        h('div', { class: 'tag' }, `${PS.SPECIES.reduce((s, x) => s + PS.breeds(x.id).length, 0)} breeds & animals · 200 cats & dogs, apes & monkeys, raccoons, deer, farm animals, reptiles & more`),
        cont || '',
        h('div', { class: 'grid' },
          b('🏡', 'Sandbox', 'Free play, adopt & care', () => this.startMode('sandbox'), 'primary'),
          b('📖', 'Story Mode', `${Object.keys(PS.STORIES).length} storylines`, () => this.openStorySelect()),
          b('🩺', 'Vet Clinic', 'Diagnose & treat', () => this.startMode('vet')),
          b('🎈', 'Pet Parade', 'Lemmings-style puzzles', () => this.openParadeSelect()),
          b('🛒', 'Pet Store', 'Adopt, food, toys', () => { this.startMode('sandbox', true); this.openStore('adopt'); }),
          b('🍳', 'Kitchen', 'Home-made pet meals', () => { this.startMode('sandbox', true); this.openKitchen(); })),
        h('div', { class: 'foot' }, 'Graphics:', presetSel, h('button', { onclick: () => this.openSettings() }, '⚙️ Advanced'), h('span', null, `🪙 ${g.state.creative ? '∞' : g.state.coins}`), h('span', null, `🐾 ${g.state.pets.length} pets`), h('span', null, `🏅 ${Object.keys(g.state.ach || {}).length}/${PS.ACHIEVEMENTS.length}`), h('span', null, `📅 Day ${g.state.day}`), h('button', { onclick: () => this.openHelp() }, '❓ Help'), h('button', { onclick: () => this.openAbout() }, 'ℹ️'))));
      this.menuEl.classList.remove('hidden');
    }
    startMode(m, keepOpen) {
      this.menuEl.classList.add('hidden'); if (!keepOpen) this.closeModal();
      if (m === 'sandbox') { if (this.g.mode !== 'sandbox') this.g.enterSandbox(); }
      else if (m === 'vet') this.g.enterVet();
      this.setModeUI();
    }
    escape() { if (this.g.interact && this.g.interact.session) { this.g.interact.end(false); return; } if (!this.picker.classList.contains('hidden')) { this.picker.classList.add('hidden'); return; } if (!this.modal.classList.contains('hidden')) { this.closeModal(); return; } }
    // ---------------- pet panel ----------------
    refreshPet(light) {
      const g = this.g, p = g.selected; const care = g.mode === 'sandbox' || g.mode === 'story';
      if (!care) return;
      this.refreshActionAvailability();
      if (!p) { this.petPanel.innerHTML = ''; this.petPanel.append(h('h2', null, 'No pet yet'), h('p', { class: 'muted' }, 'Visit the store to adopt your first companion.'), h('button', { class: 'primary', onclick: () => this.openStore('adopt') }, '🛒 Adopt a pet')); return; }
      const d = p.def, sp = PS.SP[d.species]; const br = PS.breeds(d.species)[d.breed];
      if (light && this._petPanelFor === d.id) { // update bars only
        for (const k of PS.NEEDS) { const el = this.petPanel.querySelector(`[data-need=${k}]`); if (el) { el.querySelector('.fill').style.width = d.needs[k] + '%'; el.querySelector('.val').textContent = Math.round(d.needs[k]); el.classList.toggle('crit', d.needs[k] < 15); } }
        for (const k of ['health', 'bond']) { const el = this.petPanel.querySelector(`[data-need=${k}]`); if (el) { el.querySelector('.fill').style.width = d[k] + '%'; el.querySelector('.val').textContent = Math.round(d[k]); } }
        const m = this.petPanel.querySelector('.mood'); if (m) m.textContent = p.moodLabel();
        return;
      }
      this._petPanelFor = d.id;
      const bar = (k, val, ic, label, color) => h('div', { class: 'bar' + (val < 15 ? ' crit' : ''), 'data-need': k }, h('span', null, ic), h('span', null, label), h('div', { class: 'track' }, h('div', { class: 'fill', style: `width:${val}%;background:${color}` })), h('span', { class: 'val' }, Math.round(val)));
      const special = sp.special;
      this.petPanel.innerHTML = '';
      this.petPanel.append(...[
        h('h2', null, sp.icon, ' ', d.name, h('button', { style: 'margin-left:auto;padding:3px 8px;font-size:12px', onclick: () => this.rename(d) }, '✏️'), h('button', { style: 'padding:3px 8px;font-size:12px', title: 'Collapse', onclick: () => { this.petPanel.classList.toggle('mini'); } }, '▾')),
        h('div', { class: 'sub' }, `${br.name} · ${d.sex}${d.age < 0.6 ? ' · baby' : ''} · ${(p.spec.mass || 0) < 1 ? Math.round((p.spec.mass || 0) * 1000) + ' g' : (p.spec.mass || 0).toFixed(1) + ' kg'} · ${Math.max(0, Math.floor((Date.now() - (d.adopted || Date.now())) / 864e5))} real days`),
        h('div', { class: 'sub' }, `⭐ Care level ${g.petLevel(d)}`, sp.nocturnal ? h('span', { class: 'badge' }, '🌙 nocturnal') : null, h('button', { style: 'margin-left:6px;padding:2px 8px;font-size:11px', onclick: () => { g.followSel = true; g.orbit.dist = Math.max(0.35, (p.rig.radius || 0.3) * 3.2 + 0.3); } }, '📍 Locate'), h('button', { style: 'margin-left:4px;padding:2px 8px;font-size:11px', onclick: () => this.openEncyclopedia(d.species, br.name) }, '📚 Learn')),
        h('div', { class: 'sub' }, h('span', { class: 'stars' }, stars(d.diff || br.diff)), ` ${DIFF_LABEL[d.diff || br.diff]} care`),
        h('div', { class: 'sub' }, 'Mood: ', h('b', { class: 'mood' }, p.moodLabel())),
        d.sick ? h('div', null, h('span', { class: 'badge bad' }, `🤒 ${d.sick.name}`)) : null,
        ...PS.NEEDS.filter(k => !(p.kind === 'fish' && k === 'thirst')).map(k => { const u = NEED_UI[k]; return bar(k, d.needs[k], k === 'special' ? special.icon : u[0], k === 'special' ? special.label.split(' ')[0] : u[1], u[2]); }),
        h('div', { style: 'height:6px' }),
        bar('health', d.health, '❤️', 'Health', '#ff6b6b'), bar('bond', d.bond, '🤝', 'Bond', '#ffb347'),
        d.tricks && d.tricks.length ? h('div', { class: 'small muted', style: 'margin-top:6px' }, '🎓 ', d.tricks.join(', ')) : null,
        h('div', { class: 'small muted', style: 'margin-top:8px' }, br.traits ? '“' + br.traits + '”' : ''),
        PS.SP[d.species].wild ? h('div', { class: 'note' }, '🌲 Wild animal: in real life only licensed rehabilitators may care for them.') : null
      ].filter(x => x !== null && x !== undefined && x !== false));
    }
    rename(d) { const n = prompt('New name:', d.name); if (n) { d.name = n.slice(0, 24); this.g.save(); this.refreshPet(); this.refreshPetList(); } }
    refreshPetList() {
      if (this.g.mode !== 'sandbox') return; const g = this.g; this.petListEl.innerHTML = '';
      this.petListEl.append(h('h4', null, 'Your pets'));
      const shown = new Set(g.pets.map(p => p.def.id));
      for (const d of g.state.pets) {
        const on = g.selected && g.selected.def.id === d.id;
        this.petListEl.append(h('div', { class: 'chip' + (on ? ' on' : ''), onclick: () => { const p = g.pets.find(p => p.def.id === d.id); if (p) { g.select(p); g.followSel = true; } else { g.state.active = d.id; g.populate(); } this.refreshPetList(); } },
          h('span', { class: 'e' }, PS.SP[d.species].icon), h('span', { class: 'n' }, d.name), d.sick ? '🤒' : !shown.has(d.id) ? h('span', { class: 'small muted' }, 'away') : (() => { let lo = null, v = 101; for (const k of PS.NEEDS) if (d.needs[k] < v) { v = d.needs[k]; lo = k; } return v < 30 ? h('span', { title: lo + ' low' }, { hunger: '🍖', thirst: '💧', energy: '⚡', fun: '🎾', hygiene: '🛁', social: '💞', special: '⭐' }[lo]) : ''; })()));
      }
      this.petListEl.append(h('button', { style: 'width:100%;margin-top:6px', onclick: () => this.openStore('adopt') }, '+ Adopt'));
      const ts = h('div', { class: 'row2 small', style: 'justify-content:center' }, '⏱', ...[0, 1, 3, 8].map(v => h('button', { class: g.timeScale === v ? 'sel' : '', style: 'padding:3px 7px', onclick: () => { g.timeScale = v; this.refreshPetList(); this.refreshTop(); } }, v === 0 ? '⏸' : v + '×')));
      this.petListEl.append(ts);
      this.petListEl.append(h('div', { class: 'row2', style: 'justify-content:center' }, h('button', { style: 'padding:4px 8px;font-size:12px', onclick: () => g.scoopAll() }, '🧹 Scoop all'), g.isNight() ? h('button', { style: 'padding:4px 8px;font-size:12px', onclick: () => this.sleepUntilMorning() }, '🌅 Sleep') : null));
      this.dailyEl = h('div'); this.petListEl.append(this.dailyEl); this.refreshDaily();
    }
    // ---------------- actions ----------------
    buildActions() {
      const A = [['feed', '🍽️', 'Feed'], ['water', '💧', 'Water'], ['pet', '✋', 'Pet'], ['play', '🎾', 'Play'], ['clean', '🛁', 'Clean'], ['special', '⭐', 'Special'], ['sleep', '💤', 'Sleep'], ['train', '🎓', 'Train'], ['treat', '🍪', 'Treat'], ['med', '💊', 'Meds'], ['vet', '🏥', 'Vet']];
      this.actions.innerHTML = '';
      const tips = { feed: 'Fill the bowl with food or a home-cooked meal (1)', water: 'Refill the water bowl (2)', pet: 'Give affection: social + bond (3) — or hold/stroke the pet', play: 'Play with a toy; dogs fetch! (4)', clean: 'Groom, bathe, dust-bathe or mist — species-appropriate (5)', special: 'Meet the species\' special need at its station (6)', sleep: 'Send to bed (7)', train: 'Teach tricks — dogs, cats, rats, birds & more (8)', treat: 'Give a treat: fun + bond (9)', med: 'Use a medicine from your bag (0)', vet: 'Quick vet visit: check-up or cure' };
      for (const [id, ic, label] of A) this.actions.append(h('button', { 'data-act': id, onclick: () => this.onAction(id), title: tips[id] || label }, h('span', { class: 'ic' }, ic), label));
    }
    refreshActionAvailability() {
      const p = this.g.selected; if (!p) return; const sp = p.def.species;
      const off = { water: p.kind === 'fish', train: !PS.TRAINABLE.includes(sp), med: !p.def.sick };
      for (const b of this.actions.querySelectorAll('button')) { const id = b.dataset.act; b.classList.toggle('dim', !!off[id]); if (id === 'special') b.querySelector('.ic').textContent = PS.SP[sp].special.icon; }
    }
    onAction(id) {
      const g = this.g, p = g.selected; if (!p) { this.openStore('adopt'); return; }
      const pick = (cats, act, emptyMsg, storeTab, allowNone) => {
        const items = g.itemsFor(p, cats);
        this.picker.innerHTML = '';
        if (allowNone) this.picker.append(h('button', { onclick: () => { this.picker.classList.add('hidden'); g.act(act, null); } }, h('span', { class: 'ic' }, allowNone[0]), allowNone[1], h('span', { class: 'c' }, 'free')));
        for (const it of items) this.picker.append(h('button', { onclick: () => { this.picker.classList.add('hidden'); g.act(act, it.id); } }, h('span', { class: 'ic' }, it.icon), it.name.length > 22 ? it.name.slice(0, 21) + '…' : it.name, h('span', { class: 'c' }, '×' + it.count)));
        if (!items.length && !allowNone) this.picker.append(h('div', { class: 'small muted', style: 'padding:6px' }, emptyMsg));
        this.picker.append(h('button', { onclick: () => { this.picker.classList.add('hidden'); if (storeTab === 'kitchen') this.openKitchen(); else this.openStore(storeTab); } }, h('span', { class: 'ic' }, storeTab === 'kitchen' ? '🍳' : '🛒'), storeTab === 'kitchen' ? 'Cook' : 'Buy more'));
        if (cats.includes('food')) this.picker.append(h('button', { onclick: () => { this.picker.classList.add('hidden'); this.openKitchen(); } }, h('span', { class: 'ic' }, '🍳'), 'Kitchen'));
        this.picker.append(h('button', { onclick: () => this.picker.classList.add('hidden') }, h('span', { class: 'ic' }, '✖'), 'Close'));
        this.picker.classList.remove('hidden');
      };
      if (id === 'feed') return pick(['food', 'meal'], 'feed', 'No suitable food. Buy some or cook a recipe!', 'food');
      if (id === 'treat') return pick(['treat'], 'treat', 'No treats for this pet.', 'treat');
      if (id === 'play') return pick(['toy'], 'play', '', 'toy', ['🤲', 'Play with hands']);
      if (id === 'clean') return pick(['care'], 'clean', '', 'care', ['🧽', 'Quick wipe']);
      if (id === 'med') return pick(['med'], 'med', 'No medicine for this species.', 'med');
      this.picker.classList.add('hidden');
      g.act(id);
    }
    // ---------------- floats ----------------
    updateFloats(dt) {
      const g = this.g; const W = this.floatsEl.clientWidth, H = this.floatsEl.clientHeight;
      for (const f of g.floats) {
        f.t += dt;
        if (!f.el) { f.el = h('div', { class: 'fl' }, f.txt); this.floatsEl.appendChild(f.el); }
        let p = f.pos; if (f.pet) { if (!f.pet.node) { f.t = 9; } else { const wp = f.pet.node.worldPos(); p = [wp[0] + f.off[0], wp[1] + f.off[1], wp[2] + f.off[2]]; } }
        if (!p) continue;
        const v = g.cam.viewProj; const x = v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12], y = v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13], w = v[3] * p[0] + v[7] * p[1] + v[11] * p[2] + v[15];
        if (w <= 0) { f.el.style.display = 'none'; continue; }
        const rm = g.settings.reducedMotion ? 0 : 1; f.el.style.display = ''; f.el.style.left = ((x / w) * 0.5 + 0.5) * W + f.dx * f.t * rm + 'px'; f.el.style.top = (1 - ((y / w) * 0.5 + 0.5)) * H - f.t * 50 * rm + 'px';
        f.el.style.opacity = String(Math.max(0, 1 - f.t / 1.6));
      }
      this.paradeHover(W, H); this.updateNameTag(W, H); this.panCamera(dt); this.dynamicResolution(dt);
      g.floats = g.floats.filter(f => { if (f.t > 1.6) { f.el && f.el.remove(); return false; } return true; });
    }
    paradeHover(W, H) {
      const P = this.g.parade; if (!this._hov) { this._hov = h('div', { class: 'fl', style: 'font-size:18px' }, '▼'); this.floatsEl.appendChild(this._hov); }
      const w = P && P.hover && P.hover.st !== 'out' ? P.hover : null; if (!w || this.g.mode !== 'parade') { this._hov.style.display = 'none'; return; }
      const p = [w.x, w.y + 1.25, 0]; const v = this.g.cam.viewProj; const x = v[0] * p[0] + v[4] * p[1] + v[12], y = v[1] * p[0] + v[5] * p[1] + v[13], ww = v[3] * p[0] + v[7] * p[1] + v[15];
      this._hov.style.display = ''; this._hov.style.left = ((x / ww) * 0.5 + 0.5) * W + 'px'; this._hov.style.top = (1 - ((y / ww) * 0.5 + 0.5)) * H + 'px'; this._hov.style.opacity = '1';
      this._hov.textContent = (PS.PARADE_SKILLS.find(s => s.id === P.selected) || {}).icon + '▼';
    }
    flash() { const f = h('div', { style: 'position:fixed;inset:0;background:#cfe8ff;z-index:90;pointer-events:none;opacity:.85;transition:opacity .5s' }); document.body.appendChild(f); requestAnimationFrame(() => { f.style.opacity = '0'; }); setTimeout(() => f.remove(), 600); }
    flyToBag(icon, ev) { const f = h('div', { class: 'flyIng' }, icon); const x = ev && ev.clientX || innerWidth / 2, y = ev && ev.clientY || innerHeight / 2; f.style.left = x + 'px'; f.style.top = y + 'px'; document.body.appendChild(f); const t = this.coinsEl.getBoundingClientRect(); requestAnimationFrame(() => { f.style.left = t.left + 'px'; f.style.top = t.top + 10 + 'px'; f.style.transform = 'translate(-50%,-50%) scale(.4)'; f.style.opacity = '0.2'; }); setTimeout(() => f.remove(), 600); }
    fps(v) { if (!this.g.settings.showFps) { this.fpsEl.classList.add('hidden'); return; } this.fpsEl.classList.remove('hidden'); const st = this.g.R.stats; this.fpsEl.textContent = `${v.toFixed(0)} fps · ${st.calls} draws · ${(st.tris / 1e6).toFixed(2)}M tris`; }
    toast(msg, kind) { const t = h('div', { class: 'toast ' + (kind || '') }, msg); this.toasts.appendChild(t); setTimeout(() => t.remove(), kind === 'warn' ? 4200 : 2800); while (this.toasts.children.length > 4) this.toasts.firstChild.remove(); }
    // ---------------- modal helpers ----------------
    openModal(title, body, opts) {
      opts = opts || {}; this.modal.innerHTML = ''; this.modal.className = opts.drawer ? 'drawer' : '';
      const win = h('div', { class: 'win panel ' + (opts.cls || '') }, h('div', { class: 'head' }, h('h2', null, title), ...(opts.headExtra || []), h('button', { onclick: () => this.closeModal() }, '✖')), h('div', { class: 'body' }, body));
      this.modal.appendChild(win); this.modal.classList.remove('hidden'); this.onClose = opts.onClose || null;
      if (!opts.drawer) this.modal.onclick = (e) => { if (e.target === this.modal && !opts.sticky) this.closeModal(); }; else this.modal.onclick = null;
      return win;
    }
    closeModal() { if (this.modal.classList.contains('hidden')) return; this.modal.classList.add('hidden'); this.modal.innerHTML = ''; const f = this.onClose; this.onClose = null; if (f) f(); }
    // ---------------- store ----------------
    openStore(tab) {
      const g = this.g; if (g.mode === 'menu' || g.mode === 'vet' || g.mode === 'parade') { this.startMode('sandbox', true); }
      tab = tab || 'adopt'; const body = h('div');
      const tabs = [['adopt', '🐾 Adopt'], ['food', '🍽️ Food'], ['treat', '🍪 Treats'], ['toy', '🎾 Toys'], ['bed', '🛏️ Beds'], ['wear', '👗 Costumes'], ['care', '🛁 Care'], ['med', '💊 Medicine'], ['habitat', '🏠 Habitat'], ['ingredient', '🥕 Ingredients']];
      const tabsEl = h('div', { class: 'tabs' }, ...tabs.map(([k, l]) => h('button', { class: k === tab ? 'sel' : '', onclick: () => this.openStore(k) }, l)));
      body.append(tabsEl);
      if (tab === 'adopt') this.storeAdopt(body);
      else this.storeItems(body, tab);
      this.openModal('🛒 Pet Store', body, { drawer: true, onClose: () => g.showPreview(null) });
    }
    storeAdopt(body) {
      const g = this.g; const sel = this._adopt = this._adopt || { sp: 'cat', breed: 0, look: 0, q: '' };
      const spRow = h('div', { class: 'tabs' }, ...PS.SPECIES.map(s => h('button', { class: s.id === sel.sp ? 'sel' : '', onclick: () => { sel.sp = s.id; sel.breed = 0; sel.look = 0; sel.q = ''; this.openStore('adopt'); } }, s.icon + ' ' + s.name + ' ', h('span', { class: 'small muted' }, PS.breeds(s.id).length))));
      body.append(spRow);
      const list = PS.breeds(sel.sp); const b = list[sel.breed] || list[0]; const sp = PS.SP[sel.sp];
      const price = Math.round(sp.base * (1 + (b.diff - 1) * 0.25));
      const def = PS.newPetDef(sel.sp, sel.breed, sel.look, { seed: 12345, size: 1, name: sel.name || PS.randomName(sel.sp) });
      sel.name = def.name;
      g.showPreview(Object.assign({}, def));
      const nameIn = h('input', { value: sel.name, maxlength: 24, oninput: (e) => { sel.name = e.target.value; } });
      const ageSel = h('select', { onchange: (e) => sel.age = +e.target.value }, h('option', { value: 1 }, 'Adult'), h('option', { value: 0.35, selected: sel.age === 0.35 ? 'selected' : null }, 'Baby'));
      const sexSel = h('select', { onchange: (e) => sel.sex = e.target.value }, h('option', { value: 'female', selected: sel.sex === 'female' ? 'selected' : null }, '♀ Female'), h('option', { value: 'male', selected: sel.sex === 'male' ? 'selected' : null }, '♂ Male'));
      const swatches = h('div', { class: 'swatches' }, ...b.looks.map((ln, i) => { const L = PS.LOOKS[ln]; return h('div', { class: 'sw' + (i === sel.look ? ' on' : ''), title: ln, style: `background: linear-gradient(135deg, ${L.a} 0 50%, ${L.white > 0.3 ? L.c : L.point ? L.p : L.b} 50% 100%)`, onclick: () => { sel.look = i; this.openStore('adopt'); } }); }));
      const sp2 = PS.makeSpec(def);
      body.append(h('div', { class: 'detail' },
        h('h3', null, sp.icon, ' ', b.name), h('div', { class: 'muted small' }, b.traits),
        h('div', { class: 'row2' }, h('span', { class: 'stars' }, stars(b.diff)), h('span', { class: 'small' }, DIFF_LABEL[b.diff] + ' care'), h('span', { class: 'price', style: 'margin-left:auto' }, price + ' 🪙')),
        h('div', { class: 'small muted' }, `Special need: ${sp.special.icon} ${sp.special.label}${sp.nocturnal ? ' · 🌙 nocturnal' : ''}${sp.wild ? ' · 🌲 wildlife (rehab story)' : ''}`),
        (() => { const I = PS.breedInfo(sel.sp, b.name); return I ? h('div', { class: 'factgrid' }, ...[['Origin', I.origin], ['Weight', I.weight], ['Lifespan', I.life], ['Status', I.status]].filter(p => p[1]).map(([k, v]) => h('div', null, h('b', null, k), h('span', null, v)))) : ''; })(),
        (() => { const I = PS.breedInfo(sel.sp, b.name); return I && I.fact ? h('div', { class: 'fact' }, '💡 ', I.fact) : ''; })(),
        h('button', { onclick: () => this.openEncyclopedia(sel.sp, b.name) }, '📚 Learn everything about this breed'),
        b.looks.length > 1 ? h('div', { class: 'small muted', style: 'margin-top:8px' }, 'Coat / colour:') : null, b.looks.length > 1 ? swatches : null,
        h('div', { class: 'small muted' }, `Adult size: ~${(sp2.mass || 0) < 1 ? Math.round((sp2.mass || 0) * 1000) + ' g' : Math.round(sp2.mass || 0) + ' kg'}${sp2.kind === 'quad' && sel.sp === 'dog' ? ' · ' + Math.round(b.height * 100) + ' cm tall' : ''}`),
        h('div', { class: 'row2' }, 'Name', nameIn, ageSel, sexSel),
        h('div', { class: 'row2' }, h('button', { class: 'primary', onclick: () => { const d = PS.newPetDef(sel.sp, sel.breed, sel.look, { name: (sel.name || '').trim() || PS.randomName(sel.sp), age: sel.age || 1 }); if (sel.sex) d.sex = sel.sex; if (g.adopt(d, price)) { sel.name = null; g.showPreview(null); this.closeModal(); this.setModeUI(); } } }, `🏡 Adopt for ${price} 🪙`), h('span', { class: 'small muted' }, 'Drag the 3D view to inspect'))));
      const search = h('input', { placeholder: `Search ${list.length} ${sp.name.toLowerCase()}…`, value: sel.q, style: 'flex:1', oninput: (e) => { sel.q = e.target.value; render(); } });
      const sortSel = h('select', { onchange: (e) => { sel.sort = e.target.value; render(); } }, ...[['', 'Sort: A–Z'], ['easy', 'Easiest first'], ['hard', 'Hardest first']].map(([v, t]) => h('option', { value: v, selected: sel.sort === v ? 'selected' : null }, t)));
      const diffSel = h('select', { onchange: (e) => { sel.maxDiff = +e.target.value; render(); } }, ...[[0, 'Any difficulty'], [2, '★★ or easier'], [3, '★★★ or easier']].map(([v, t]) => h('option', { value: v, selected: sel.maxDiff === v ? 'selected' : null }, t)));
      const surprise = h('button', { onclick: () => { sel.breed = (Math.random() * list.length) | 0; sel.look = (Math.random() * list[sel.breed].looks.length) | 0; sel.name = null; this.openStore('adopt'); } }, '🎲 Surprise me');
      const lst = h('div', { class: 'list' });
      const render = () => { lst.innerHTML = ''; const idx = list.map((b, i) => i); if (sel.sort === 'easy') idx.sort((a, b) => list[a].diff - list[b].diff); else if (sel.sort === 'hard') idx.sort((a, b) => list[b].diff - list[a].diff); else idx.sort((a, b) => list[a].name.localeCompare(list[b].name)); idx.forEach(i => { const br = list[i]; if (sel.q && !br.name.toLowerCase().includes(sel.q.toLowerCase())) return; if (sel.maxDiff && br.diff > sel.maxDiff) return;
        lst.append(h('div', { class: 'li' + (i === sel.breed ? ' on' : ''), onclick: () => { sel.breed = i; sel.look = 0; this.openStore('adopt'); } }, h('span', { class: 'n' }, br.name, PS.EXPANSION && PS.EXPANSION.has(sel.sp + ':' + br.name) ? h('span', { class: 'badge good', style: 'margin-left:6px;font-size:10px' }, 'NEW') : ''), h('span', { class: 'stars small' }, stars(br.diff)), h('span', { class: 'm' }, Math.round(sp.base * (1 + (br.diff - 1) * 0.25)) + '🪙'))); }); };
      render(); body.append(h('div', { class: 'row2' }, search, surprise), h('div', { class: 'row2' }, sortSel, diffSel), lst);
      setTimeout(() => { const on = lst.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }, 0);
    }
    // ---------------- kitchen ----------------
    openKitchen() {
      const g = this.g; if (g.mode === 'menu' || g.mode === 'vet' || g.mode === 'parade') this.startMode('sandbox', true);
      const mine = new Set(g.state.pets.map(d => d.species)); const onlyMine = this._kMine ?? mine.size > 0;
      const body = h('div');
      body.append(h('p', { class: 'muted small', style: 'margin-top:0' }, 'Cook real-world style home-made meals. Cooking makes 2 servings that appear in the Feed menu. ⚠️ For real pets, long-term home-made diets should be balanced with a vet or vet nutritionist.'),
        h('label', { class: 'small muted row2' }, h('input', { type: 'checkbox', checked: onlyMine ? 'checked' : null, onchange: (e) => { this._kMine = e.target.checked; this.openKitchen(); } }), ' Only recipes for my pets'));
      const inv = g.state.inventory; const kf = this._kSp;
      body.append(h('div', { class: 'tabs' }, h('button', { class: !kf ? 'sel' : '', onclick: () => { this._kSp = null; this.openKitchen(); } }, 'All'), ...PS.SPECIES.filter(s => PS.RECIPES.some(r => r.for.includes(s.id))).map(s => h('button', { class: kf === s.id ? 'sel' : '', onclick: () => { this._kSp = s.id; this._kMine = false; this.openKitchen(); } }, s.icon))));
      for (const r of PS.RECIPES) {
        if (kf && !r.for.includes(kf)) continue;
        if (!kf && onlyMine && mine.size && !r.for.some(s => mine.has(s))) continue;
        const ings = Object.keys(r.ing).map(k => { const it = PS.itemById('ing_' + k); const have = inv['ing_' + k] || 0; return h('span', { class: 'ing' + (have < r.ing[k] && !g.state.creative ? ' miss' : '') }, it.icon, ' ', it.name, ` ${have}/${r.ing[k]}`); });
        const eff = Object.entries(r.effect).map(([k, v]) => `${k} +${v}`).join(' · ');
        const meals = inv['meal_' + r.id] || 0;
        body.append(h('div', { class: 'detail' }, h('div', { class: 'row2', style: 'margin:0' }, h('span', { style: 'font-size:28px' }, r.icon), h('h3', { style: 'flex:1;margin:0' }, r.name), h('span', null, r.for.map(s => PS.SP[s].icon).join(' '))),
          h('div', null, ...ings), h('ol', { class: 'steps' }, ...r.steps.map(s => h('li', null, s))), h('div', { class: 'note' }, '⚠️ ', r.note),
          h('div', { class: 'row2' }, h('span', { class: 'small muted', style: 'flex:1' }, eff + (meals ? ` · ${meals} ready` : '')), h('button', { onclick: () => { if (g.buyMissing(r)) this.openKitchen(); } }, '🛒 Buy missing'), h('button', { class: 'green', onclick: (e) => { if (!g.state.creative && Object.keys(r.ing).some(k => (inv['ing_' + k] || 0) < r.ing[k])) { g.cook(r); return; } if (g.settings.quickActions) { g.cook(r); this.openKitchen(); return; } this.openCookStage(r); } }, '🍳 Cook'))));
      }
      this.openModal('🍳 Kitchen — Home-made Recipes', body);
    }
    // ---------------- pets manager ----------------
    openPets() {
      const g = this.g; const body = h('div');
      if (!g.state.pets.length) body.append(h('p', null, 'No pets yet.'));
      const cards = h('div', { class: 'cards' });
      for (const d of g.state.pets) {
        const br = PS.breeds(d.species)[d.breed];
        cards.append(h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', { class: 'ic' }, PS.SP[d.species].icon), d.sick ? h('span', { class: 'badge bad' }, '🤒') : null),
          h('div', { class: 't' }, d.name), h('div', { class: 'd' }, br.name, h('br'), `❤️ ${Math.round(d.health)} · 🤝 ${Math.round(d.bond)}`, d.story ? h('div', { class: 'small' }, '📖 story pet') : null),
          h('div', { class: 'row' }, h('button', { onclick: () => { g.state.active = d.id; this.closeModal(); if (g.mode !== 'sandbox') this.startMode('sandbox'); else g.populate(); this.refreshPetList(); } }, 'Focus'),
            h('button', { onclick: () => { if (confirm(`Rehome ${d.name}? They'll go to a loving new family.`)) { g.state.pets = g.state.pets.filter(x => x.id !== d.id); g.save(); if (g.mode === 'sandbox') g.populate(); this.openPets(); this.setModeUI(); } } }, '🏠 Rehome'))));
      }
      body.append(cards, h('div', { class: 'row2' }, h('button', { class: 'primary', onclick: () => this.openStore('adopt') }, '+ Adopt another pet')));
      this.openModal('🐾 Your Pets', body);
    }
    // ---------------- settings ----------------
    openSettings() {
      const g = this.g, s = g.settings; const body = h('div');
      const pdesc = { potato: 'Runs on anything', low: 'Old laptops & phones', medium: 'Integrated GPUs', high: 'Gaming laptops', ultra: 'Desktop GPUs', super: 'RTX-class, 8× MSAA + supersampling' };
      body.append(h('div', { class: 'presets' }, ...Object.keys(PS.PRESETS).map(k => h('button', { class: s.preset === k ? 'sel' : '', onclick: () => { g.setPreset(k); this.openSettings(); } }, PS.PRESETS[k].label, h('small', null, pdesc[k])))));
      const grid = h('div', { class: 'setgrid' });
      const slider = (label, key, min, max, step, fmt) => { const v = h('span', { class: 'v' }, fmt ? fmt(s[key]) : s[key]); grid.append(h('span', null, label), h('input', { type: 'range', min, max, step, value: s[key], oninput: (e) => { s[key] = +e.target.value; v.textContent = fmt ? fmt(s[key]) : s[key]; }, onchange: () => { s.preset = 'custom'; g.applySettings(); } }), v); };
      const sel = (label, key, opts) => { grid.append(h('span', null, label), h('select', { onchange: (e) => { s[key] = +e.target.value; s.preset = 'custom'; g.applySettings(); } }, ...opts.map(([v, t]) => h('option', { value: v, selected: s[key] === v ? 'selected' : null }, t))), h('span')); };
      const tog = (label, key, game) => { const obj = game ? g.state : s; grid.append(h('span', null, label), h('input', { type: 'checkbox', style: 'justify-self:start;width:20px;height:20px', checked: obj[key] ? 'checked' : null, onchange: (e) => { obj[key] = e.target.checked; if (!game) { s.preset = s.preset; g.applySettings(); } else g.save(); this.refreshTop(); } }), h('span')); };
      slider('Render scale', 'scale', 0.4, 2, 0.05, v => Math.round(v * 100) + '%');
      sel('Anti-aliasing (MSAA)', 'msaa', [[0, 'Off'], [2, '2×'], [4, '4×'], [8, '8×']]);
      sel('Shadow quality', 'shadowSize', [[0, 'Off'], [1024, '1024'], [2048, '2048'], [4096, '4096']]);
      slider('Shadow softness', 'pcf', 0, 3, 1);
      slider('Fur shells', 'shells', 0, 48, 1);
      slider('Model detail', 'seg', 6, 40, 1);
      slider('Grass blades', 'grass', 0, 200000, 1000, v => v >= 1000 ? Math.round(v / 1000) + 'k' : v);
      slider('Pets visible at once', 'maxPets', 1, 30, 1);
      tog('Bloom glow', 'bloom'); tog('FXAA', 'fxaa'); tog('Sky clouds', 'clouds'); tog('Whiskers', 'whiskers'); tog('Show FPS', 'showFps'); tog('Sound effects', 'sound');
      tog('Quick actions (skip interactive mini-games)', 'quickActions');
      tog('Dynamic resolution (hold FPS)', 'dynRes'); tog('Dynamic fur (cut shells when slow)', 'dynFur');
      s.fov = s.fov || 50; s.dayLen = s.dayLen || 6; s.uiScale = s.uiScale || 1;
      const sl2 = (label, key, min, max, step, fmt) => { const v = h('span', { class: 'v' }, fmt(s[key])); grid.append(h('span', null, label), h('input', { type: 'range', min, max, step, value: s[key], oninput: (e) => { s[key] = +e.target.value; v.textContent = fmt(s[key]); this.applyAccess(); }, onchange: () => g.saveSettings() }), v); };
      sl2('Field of view', 'fov', 35, 85, 1, v => v + '°'); sl2('Day length', 'dayLen', 2, 30, 1, v => v + ' min'); sl2('UI scale', 'uiScale', 0.75, 1.4, 0.05, v => Math.round(v * 100) + '%');
      const acc = (label, key) => grid.append(h('span', null, label), h('input', { type: 'checkbox', style: 'justify-self:start;width:20px;height:20px', checked: s[key] ? 'checked' : null, onchange: (e) => { s[key] = e.target.checked; g.saveSettings(); this.applyAccess(); } }), h('span'));
      acc('Reduced motion', 'reducedMotion'); acc('High-contrast UI', 'highContrast'); acc('Haptic feedback (phones)', 'haptics');
      grid.append(h('span', null, 'Interface mode'), h('select', { onchange: (e) => { s.uiMode = e.target.value; g.saveSettings(); this.applyMobile(); } }, ...[['auto', 'Auto-detect'], ['desktop', 'Desktop'], ['mobile', 'Mobile / touch']].map(([v, t]) => h('option', { value: v, selected: (s.uiMode || 'auto') === v ? 'selected' : null }, t))), h('span'));
      let gpu = 'unknown'; try { const gl = g.R.gl; const ext = gl.getExtension('WEBGL_debug_renderer_info'); gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); } catch (e) { }
      grid.append(h('span', null, 'GPU'), h('span', { class: 'small muted', style: 'grid-column:span 2' }, gpu + ` · max MSAA ${g.R.maxSamples}×`));
      body.append(h('h4', { class: 'sec' }, 'Graphics (custom)'), grid);
      const gg = h('div', { class: 'setgrid' });
      const t2 = (label, key) => { gg.append(h('span', null, label), h('input', { type: 'checkbox', style: 'justify-self:start;width:20px;height:20px', checked: g.state[key] ? 'checked' : null, onchange: (e) => { g.state[key] = e.target.checked; g.save(); this.refreshTop(); } }), h('span')); };
      t2('Creative mode (∞ coins & items)', 'creative'); t2('Pets can get sick', 'sickness');
      body.append(h('h4', { class: 'sec' }, 'Gameplay'), gg,
        h('div', { class: 'row2' }, h('button', { onclick: () => { if (confirm('Erase all progress?')) { g.resetSave(); this.closeModal(); this.showMenu(); } } }, '🗑️ Reset save'), h('span', { class: 'small muted' }, 'Progress auto-saves in this browser.')));
      body.append(h('p', { class: 'small muted' }, 'Controls: drag to orbit · scroll/pinch to zoom · right-drag to pan · click a pet to select · hold on a pet to pet it · click the ground to call your pet · F = follow · Esc = close.'));
      this.openModal('⚙️ Settings', body);
    }
    // ---------------- story ----------------
    openStorySelect() {
      const g = this.g; const body = h('div'); const cards = h('div', { class: 'cards' });
      for (const sp of PS.SPECIES) {
        const S = PS.STORIES[sp.id]; const st = g.state.story[sp.id];
        const prog = st ? (st.done ? '✅ Complete' : `Chapter ${st.chapter + 1}/${S.chapters.length}`) : 'New';
        cards.append(h('div', { class: 'card', style: 'cursor:pointer', onclick: () => { this.closeModal(); this.menuEl.classList.add('hidden'); g.enterStory(sp.id); this.setModeUI(); this.refreshStory(); } },
          h('span', { class: 'ic' }, sp.icon), h('div', { class: 't' }, S.title), h('div', { class: 'd' }, sp.name), h('div', { class: 'bar', style: 'grid-template-columns:1fr' }, h('div', { class: 'track' }, h('div', { class: 'fill', style: `width:${st ? (st.done ? 100 : st.chapter / S.chapters.length * 100) : 0}%;background:#ffb347` }))), h('span', { class: 'badge' + (st && st.done ? ' good' : '') }, prog)));
      }
      body.append(h('p', { class: 'muted', style: 'margin-top:0' }, 'Every animal type has its own story. Wildlife stories follow rescue & rehabilitation — the right way to help wild animals.'), cards);
      this.openModal('📖 Story Mode', body);
    }
    showStoryChapter(first) {
      const g = this.g; const sp = g.storySpecies; const S = PS.STORIES[sp]; const st = g.state.story[sp];
      if (st.done) { this.storyComplete(sp); return; }
      const ch = S.chapters[st.chapter];
      const body = h('div', { class: 'dialog' }, first && st.chapter === 0 ? h('div', { class: 'big' }, PS.SP[sp].icon) : null,
        h('div', { class: 'muted small' }, `${S.title} — Chapter ${st.chapter + 1} of ${S.chapters.length}`), h('h2', { style: 'margin:4px 0 10px' }, ch.title),
        h('p', { class: 'story' }, ch.text), h('h4', { class: 'sec' }, 'Goals'), ...ch.goals.map(gl => h('div', { class: 'goal' }, h('span', { class: 'ck' }, '•'), gl.label + (gl.type === 'bond' || gl.type === 'health' ? '' : ` (${gl.n})`))),
        h('div', { class: 'row2', style: 'margin-top:14px' }, h('button', { class: 'primary', onclick: () => this.closeModal() }, "Let's go! 🐾"), h('span', { class: 'small muted' }, `Reward: ${ch.reward} 🪙`)));
      this.openModal('📖 Story', body, { cls: 'dialog' });
      this.refreshStory();
    }
    refreshStory() {
      const g = this.g; if (g.mode !== 'story') return; const sp = g.storySpecies; const S = PS.STORIES[sp]; const st = g.state.story[sp];
      this.storyPanel.innerHTML = '';
      if (st.done) { this.storyPanel.append(h('h3', null, S.title), h('div', { class: 'ch' }, '✅ Story complete!'), h('button', { onclick: () => this.storyComplete(sp) }, 'Options')); return; }
      const ch = S.chapters[st.chapter];
      this.storyPanel.append(h('h3', null, S.title), h('div', { class: 'ch' }, `Ch. ${st.chapter + 1}: ${ch.title}`),
        ...ch.goals.map((gl, i) => { const v = Math.min(gl.n, g.goalValue(gl, i)); const done = v >= gl.n; return h('div', { class: 'goal' + (done ? ' done' : '') }, h('span', { class: 'ck' }, done ? '✓' : ''), gl.label, h('span', { class: 'pg' }, `${Math.max(0, v)}/${gl.n}`)); }),
        h('div', { class: 'row2' }, h('button', { onclick: () => this.showStoryChapter(false) }, '📜 Story'), h('span', { class: 'small muted' }, 'Tip: Story goals use the action bar ↓')));
    }
    storyComplete(sp) {
      const S = PS.STORIES[sp]; const g = this.g;
      this.openModal('🏆 Story Complete', h('div', { class: 'dialog' }, h('div', { class: 'big' }, '🏆'), h('h2', null, S.title), h('p', { class: 'story' }, 'You finished this story! Your companion is now in your Sandbox pets.'),
        h('div', { class: 'row2' }, h('button', { class: 'primary', onclick: () => { this.closeModal(); this.startMode('sandbox'); } }, 'Go to Sandbox'), h('button', { onclick: () => { g.state.story[sp] = null; delete g.state.story[sp]; g.save(); this.closeModal(); this.openStorySelect(); } }, '↺ Replay story'), h('button', { onclick: () => this.showMenu() }, 'Menu'))));
    }
    // ---------------- vet ----------------
    openVetCase(c) {
      const g = this.g; const p = c.pet; const br = PS.breeds(c.def.species)[c.def.breed]; const sp = PS.SP[c.def.species];
      this.setModeUI(); this.vetPanel.innerHTML = '';
      const log = h('div', { class: 'log' }, h('div', { class: 'muted' }, 'Use exam tools to gather findings. Fewer, smarter tests = higher score.'));
      const tools = h('div', { class: 'tools' }, ...PS.Vet.TOOLS.filter(t => t.id !== 'water' || c.def.species === 'fish').map(t => h('button', { onclick: (e) => { const f = g.vetUseTool(t.id); if (f) { log.append(h('div', null, h('b', null, t.icon + ' ' + t.name + ': '), f)); log.scrollTop = 1e6; e.currentTarget.disabled = true; } } }, h('span', { class: 'ic' }, t.icon), t.name)));
      const all = PS.Vet.forSpecies(c.def.species).concat(g.vetOwn && c.cond.id !== 'healthy' ? [PS.Vet.HEALTHY] : []); const others = PS.Vet.CONDITIONS.filter(x => x.id !== c.cond.id);
      const pool = [c.cond, ...all.filter(x => x.id !== c.cond.id)]; while (pool.length < 6) { const r = others[(Math.random() * others.length) | 0]; if (!pool.includes(r)) pool.push(r); }
      const dxOpts = pool.slice(0, 7).sort(() => Math.random() - 0.5);
      const txKeys = Object.keys(PS.Vet.TREAT); const txPool = new Set([c.cond.tx]); while (txPool.size < 7) txPool.add(txKeys[(Math.random() * txKeys.length) | 0]);
      const dxSel = h('select', { style: 'width:100%' }, h('option', { value: '' }, '— Diagnosis —'), ...dxOpts.map(x => h('option', { value: x.id }, x.name)));
      const txSel = h('select', { style: 'width:100%' }, h('option', { value: '' }, '— Treatment —'), ...[...txPool].sort(() => Math.random() - 0.5).map(k => h('option', { value: k }, PS.Vet.TREAT[k])));
      const result = h('div');
      const timer = h('span', { class: 'badge' }, '⏱ 0s'); clearInterval(this._vetTimer); this._vetTimer = setInterval(() => { if (!c.secs) timer.textContent = '⏱ ' + Math.floor((performance.now() - c.start) / 1000) + 's'; else clearInterval(this._vetTimer); }, 500);
      const hintBtn = h('button', { onclick: () => { c.hint = true; const best = Object.keys(c.cond.findings)[0]; const t = PS.Vet.TOOLS.find(t => t.id === best); log.append(h('div', null, h('b', null, '💡 Hint: '), `Try the ${t.icon} ${t.name}. (−10 score)`)); hintBtn.disabled = true; } }, '💡 Hint');
      const submit = h('button', { class: 'primary', onclick: () => {
        if (!dxSel.value || !txSel.value) { this.toast('Choose a diagnosis and a treatment'); return; }
        const r = g.vetSubmit(dxSel.value, txSel.value); submit.disabled = true; g.interact.vetTool(c.pet, { injection: 'blood', antibiotics: 'blood', bandage: 'belly', eardrops: 'ears', eyewash: 'eyes', dental: 'mouth' }[txSel.value] || 'heart'); if (r.okTx) setTimeout(() => g.interact.parts.emit('sparkle', c.pet.headWorld(), 14, { vel: [0, 0.6, 0], jitter: 1 }), 900);
        result.innerHTML = ''; result.append(h('div', { class: 'detail' }, h('h3', null, r.okDx && r.okTx ? '✅ Spot on!' : r.okDx ? '🟡 Right diagnosis, wrong treatment' : '❌ Missed diagnosis'),
          h('div', null, `Diagnosis: ${c.cond.name}`), h('div', null, `Best treatment: ${PS.Vet.TREAT[c.cond.tx]}`), h('div', { class: 'row2' }, h('b', null, `Score ${r.score}/100`), h('span', { class: 'price' }, `+${r.coins} 🪙`), c.fast ? h('span', { class: 'badge good' }, '⚡ Speed bonus') : null, g.state.vet.streak > 1 ? h('span', { class: 'badge good' }, `🔥 Streak ${g.state.vet.streak}`) : null),
          h('div', { class: 'row2' }, h('button', { class: 'green', onclick: () => g.newVetCase() }, 'Next patient ▶'), h('button', { onclick: () => this.showMenu() }, 'Menu'))));
      } }, '🩺 Submit diagnosis & treatment');
      this.vetPanel.append(...[
        h('div', { class: 'row2', style: 'margin:0' }, h('span', { style: 'font-size:34px' }, sp.icon), h('div', null, h('h3', null, `${c.def.name} the ${br.name}`), h('div', { class: 'small muted' }, `${c.owner}${this.g.vetOwn ? ' (your pet)' : ''} · Cases ${g.state.vet.cases} · Perfect ${g.state.vet.correct}`))),
        g.vetReturn && g.vetOwn ? h('button', { class: 'green', onclick: () => { g.vetReturn = null; this.startMode('sandbox'); } }, `🏡 Take ${c.def.name} home`) : null,
        h('div', { class: 'detail', style: 'margin:0' }, h('b', null, 'Owner says: '), '“' + c.cond.symptoms.join('. ') + '.”'),
        h('div', { class: 'row2', style: 'margin:0' }, h('h4', { class: 'sec', style: 'margin:4px 0;flex:1' }, 'Exam tools'), timer, hintBtn, h('button', { onclick: () => this.openHandbook(c.def.species) }, '📘 Handbook')), tools, log, dxSel, txSel, submit, result,
        h('div', { class: 'small muted' }, `Vet stats: ${g.state.vet.correct}/${g.state.vet.cases} perfect cases`)].filter(Boolean));
    }
    openHandbook(sp) {
      const body = h('div'); const tabs = h('div', { class: 'tabs' }, ...PS.SPECIES.map(s => h('button', { class: s.id === sp ? 'sel' : '', onclick: () => this.openHandbook(s.id) }, s.icon + ' ' + s.single)));
      body.append(h('p', { class: 'muted small', style: 'margin-top:0' }, 'Vet handbook: common conditions, tell-tale findings and the best treatment.'), tabs);
      for (const c of PS.Vet.forSpecies(sp)) body.append(h('div', { class: 'detail' }, h('h3', null, c.name), h('div', { class: 'small' }, '🗣️ ', c.symptoms.join(', ')),
        ...Object.entries(c.findings).map(([k, v]) => h('div', { class: 'small muted' }, PS.Vet.TOOLS.find(t => t.id === k).icon + ' ' + v)), h('div', { class: 'small', style: 'margin-top:4px;color:#b6f3d8' }, '💊 ' + PS.Vet.TREAT[c.tx])));
      this.openModal('📘 Vet Handbook — ' + PS.SP[sp].name, body, { drawer: this.g.mode === 'vet' });
    }
    // ---------------- parade ----------------
    openParadeSelect() {
      const g = this.g; const body = h('div');
      const land = g.state.pets.filter(d => !['fish'].includes(d.species));
      const choice = this._pchoice = this._pchoice || { pet: land[0] ? land[0].id : 'preset:dog:2' };
      const presets = [['primate', 8, 'Squirrel Monkeys'], ['rabbit', 1, 'Netherland Dwarf Rabbits'], ['guinea', 0, 'Guinea Pigs'], ['fox', 0, 'Red Foxes'], ['hedgehog', 0, 'Hedgehogs'], ['farm', 0, 'Pygmy Goats'], ['farm', 2, 'Mini Pigs'], ['exotic', 7, 'Meerkats'], ['dog', 2, 'Golden Retriever'], ['cat', 95, 'Domestic Shorthair'], ['dog', 12, 'Pembroke Corgi'], ['raccoon', 0, 'Raccoon'], ['hamster', 0, 'Syrian Hamster'], ['rat', 0, 'Hooded Rat'], ['chinchilla', 0, 'Chinchilla'], ['squirrel', 0, 'Grey Squirrel'], ['weasel', 0, 'Ferret'], ['deer', 2, 'Fawn'], ['possum', 0, 'Opossum'], ['dog', 40, 'Pug']];
      const sel = h('select', { onchange: (e) => choice.pet = e.target.value },
        land.length ? h('optgroup', { label: 'Your pets' }, ...land.map(d => h('option', { value: d.id, selected: choice.pet === d.id ? 'selected' : null }, `${PS.SP[d.species].icon} ${d.name} (${PS.breeds(d.species)[d.breed].name})`))) : null,
        h('optgroup', { label: 'Parade troupes' }, ...presets.map(([s, b, n]) => h('option', { value: `preset:${s}:${b}`, selected: choice.pet === `preset:${s}:${b}` ? 'selected' : null }, `${PS.SP[s].icon} ${n}`))));
      body.append(h('p', { class: 'muted', style: 'margin-top:0' }, 'A Lemmings-style puzzle: a line of pets marches from the carrier. They walk until they hit a wall, and will faint after big falls 💫 or fall in ponds 💦. Click a pet to give it the selected skill. Get enough pets home to the pet house!'),
        h('div', { class: 'row2' }, 'Marching pets:', sel, h('label', { class: 'small' }, h('input', { type: 'checkbox', checked: choice.mixed ? 'checked' : null, onchange: e => choice.mixed = e.target.checked }), ' Mixed-breed troupe')));
      const cards = h('div', { class: 'cards' });
      const starsMap = g.state.parade.stars || {};
      PS.PARADE_LEVELS.forEach((L, i) => { const best = g.state.parade.best[i]; const locked = i > 0 && !g.state.creative && (g.state.parade.best[i - 1] || 0) < PS.PARADE_LEVELS[i - 1].need;
        cards.append(h('div', { class: 'card', style: locked ? 'opacity:.45' : 'cursor:pointer', onclick: () => locked ? this.toast('🔒 Clear the previous level first') : this.startParade(i) }, h('span', { class: 'ic' }, locked ? '🔒' : ['🌳', '🌉', '⛏️', '🧱', '🎈', '🪜', '🚇', '🏆'][i]), h('div', { class: 'stars' }, '★'.repeat(starsMap[i] || 0) + '☆'.repeat(3 - (starsMap[i] || 0))), h('div', { class: 't' }, `${i + 1}. ${L.name}`), h('div', { class: 'd' }, L.hint), h('div', { class: 'row' }, h('span', { class: 'small' }, `Save ${L.need}/${L.count}`), best !== undefined ? h('span', { class: 'badge' + (best >= L.need ? ' good' : '') }, `Best ${best}`) : null))); });
      body.append(cards);
      this.openModal('🎈 Pet Parade', body);
    }
    startParade(i) {
      const g = this.g; const c = this._pchoice = this._pchoice || { pet: 'preset:dog:2' }; let def;
      if (c.pet.startsWith('preset:')) { const [, s, b] = c.pet.split(':'); def = PS.newPetDef(s, +b, 0, { seed: 777, size: 1, age: 1 }); }
      else { const f = g.state.pets.find(d => d.id === c.pet); def = f ? Object.assign({}, f) : PS.newPetDef('dog', 2, 0, { seed: 777, size: 1, age: 1 }); }
      def.mixed = !!c.mixed;
      this.closeModal(); this.menuEl.classList.add('hidden'); this._paradeArgs = [i, def];
      g.enterParade(i, def); this.setModeUI();
    }
    openParadeHud(P) { this.refreshParade(); this.paradeHint.textContent = '💡 ' + P.level.hint + '  (Keys 1–6 select skills, Space pauses)'; }
    refreshParade() {
      const P = this.g.parade; if (!P) return;
      this.paradeTop.innerHTML = '';
      const tl = Math.ceil(P.timeLeft); this.paradeTop.append(h('span', null, h('b', null, `${P.idx + 1}. ${P.level.name}`)), h('span', null, `Out ${P.spawned}/${P.level.count}`), h('span', null, `🏠 Home ${P.saved}`), h('span', null, `Need ${P.level.need}`), h('span', null, `💫 Lost ${P.lost}`), h('span', { style: tl < 30 ? 'color:#ff8a8a' : '' }, `⏱ ${Math.floor(tl / 60)}:${String(tl % 60).padStart(2, '0')}`), h('span', null, 'Rate ', h('button', { style: 'padding:1px 7px', onclick: () => { P.rate = Math.min(4, P.rate + 0.25); } }, '−'), ` ${(1 / P.rate).toFixed(1)}/s `, h('button', { style: 'padding:1px 7px', onclick: () => { P.rate = Math.max(0.5, P.rate - 0.25); } }, '+')));
      this.paradeBar.innerHTML = '';
      PS.PARADE_SKILLS.forEach((s, i) => this.paradeBar.append(h('button', { class: P.selected === s.id ? 'sel' : '', title: s.desc, disabled: P.skills[s.id] <= 0 ? 'disabled' : null, onclick: () => { P.selected = s.id; this.refreshParade(); } }, h('span', { class: 'k' }, i + 1), h('span', { class: 'ic' }, s.icon), s.name, h('span', { class: 'c' }, P.skills[s.id]))));
      this.paradeBar.append(
        h('button', { onclick: () => { P.paused = !P.paused; this.refreshParade(); } }, h('span', { class: 'ic' }, P.paused ? '▶️' : '⏸'), P.paused ? 'Play' : 'Pause'),
        h('button', { class: P.speed > 1 ? 'sel' : '', onclick: () => { P.speed = P.speed > 1 ? 1 : 3; this.refreshParade(); } }, h('span', { class: 'ic' }, '⏩'), 'Fast'),
        h('button', { onclick: () => this.startParade(P.idx) }, h('span', { class: 'ic' }, '↺'), 'Restart'),
        h('button', { onclick: () => { if (confirm('Call every pet home and end the level?')) P.recall(); } }, h('span', { class: 'ic' }, '📣'), 'Recall'),
        h('button', { onclick: () => this.openParadeSelect() }, h('span', { class: 'ic' }, '🗺️'), 'Levels'));
      clearTimeout(this._prT); this._prT = setTimeout(() => this.refreshParade(), 400);
    }
    paradeResult(win, P) {
      const next = P.idx + 1 < PS.PARADE_LEVELS.length;
      this.openModal(win ? '🎉 Parade Success!' : '😿 Not quite', h('div', { class: 'dialog' }, h('div', { class: 'big' }, win ? '🏆' : '💫'),
        h('div', { class: 'big stars' }, '★'.repeat(P.stars()) + '☆'.repeat(3 - P.stars())),
        h('p', { class: 'story' }, `${P.saved} of ${P.level.count} pets made it home (needed ${P.level.need}).`),
        h('div', { class: 'row2' }, win && next ? h('button', { class: 'primary', onclick: () => this.startParade(P.idx + 1) }, 'Next level ▶') : null,
          h('button', { onclick: () => this.startParade(P.idx) }, '↺ Retry'), h('button', { onclick: () => this.openParadeSelect() }, 'Levels'), h('button', { onclick: () => this.showMenu() }, 'Menu'))), { sticky: true });
    }
  }
  PS.UI = UI; PS.h = h;
})(window.PS);
