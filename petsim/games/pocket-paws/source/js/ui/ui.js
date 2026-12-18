// HUD, modals, store, kitchen, bag, settings, sandbox tools and main menu.
(function () {
  const PS = window.PS;
  const U = PS.util, E = U.esc;
  const UI = PS.ui = {};
  const $ = s => document.querySelector(s);
  const G = () => PS.game;

  // ---------- toasts ----------
  UI.history = [];
  UI.toast = function (msg, kind) {
    UI.history.unshift({ msg, t: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }); UI.history.length = Math.min(UI.history.length, 40);
    const b = document.getElementById('notifBadge'); if (b) { UI.unread = (UI.unread || 0) + 1; b.textContent = UI.unread > 9 ? '9+' : UI.unread; b.style.display = ''; }
    if (UI.photo) return;
    const el = document.createElement('div'); el.className = 'toast' + (kind ? ' ' + kind : ''); el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100);
    const all = $('#toasts').children; if (all.length > 4) all[0].remove();
  };

  // ---------- modal ----------
  UI.modal = function (title, html, onMount, opt = {}) {
    UI.closeModal(true); PS.paused = !!opt.pause; document.body.classList.toggle('paused', PS.paused);
    const root = $('#modal-root');
    root.innerHTML = `<div class="backdrop"></div><div class="modal ${opt.wide ? 'wide' : ''} ${opt.cls || ''}"><div class="modal-head"><h2>${title}</h2>${opt.noClose ? '' : '<button class="btn ghost sm close">✕</button>'}</div><div class="modal-body">${html}</div></div>`;
    root.classList.add('open'); PS.audio && PS.audio.sfx('open');
    if (!opt.noClose) { root.querySelector('.close').onclick = () => UI.closeModal(); root.querySelector('.backdrop').onclick = () => UI.closeModal(); }
    UI._onClose = opt.onClose || null;
    if (onMount) onMount(root.querySelector('.modal-body'));
  };
  UI.closeModal = function (silent) {
    const root = $('#modal-root'); root.classList.remove('open'); root.innerHTML = ''; PS.paused = false; document.body.classList.remove('paused');
    PS.preview.stop();
    const f = UI._onClose; UI._onClose = null; if (f && !silent) f();
  };

  // ---------- AC-style dialog ----------
  UI.dialog = function (speaker, pages, done) {
    const el = $('#dialog'); let i = 0, typing = null;
    el.classList.remove('hidden');
    const show = () => {
      const txt = pages[i]; let n = 0;
      el.innerHTML = `<div class="speaker">${E(speaker)}</div><div class="text"></div><div class="next">▼</div>`;
      const t = el.querySelector('.text'); clearInterval(typing);
      typing = setInterval(() => { n += 2; t.textContent = txt.slice(0, n); if (n >= txt.length) { clearInterval(typing); typing = null; } }, 16);
      el.onclick = () => {
        if (typing) { clearInterval(typing); typing = null; t.textContent = txt; return; }
        i++; if (i < pages.length) show(); else { el.classList.add('hidden'); el.onclick = null; if (done) done(); }
      };
    };
    show();
  };

  // ---------- HUD ----------
  UI.showHUD = function (on) { $('#hud').classList.toggle('hidden', !on); };
  UI.renderTop = function () {
    const s = G().state; if (!s) return;
    const names = { sandbox: '🧪 Sandbox', story: '📖 Story', vet: '🏥 Vet Clinic' };
    $('#modechip').textContent = names[s.mode];
    $('#coins').innerHTML = s.mode === 'sandbox' ? '🔔 ∞' : `🔔 ${s.coins.toLocaleString()}`;
    const h = PS.world.timeOfDay, hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
    const time = UI.clock24 ? `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}` : `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`;
    $('#clock').textContent = `${h >= 6 && h < 19 ? '☀️' : '🌙'} Day ${s.day} · ${time}`;
    const w = $('#weatherchip'); if (w) { w.textContent = s.mode === 'vet' ? '' : PS.weather.label(); w.style.display = s.mode === 'vet' ? 'none' : ''; }
    document.body.dataset.mode = s.mode;
  };

  UI.renderRoster = function () {
    const el = $('#roster'); let pets = G().pets.slice();
    if (UI.rosterSort === 'mood') pets.sort((a, b) => a.mood - b.mood); else if (UI.rosterSort === 'name') pets.sort((a, b) => a.d.name.localeCompare(b.d.name));
    el.innerHTML = (pets.length > 1 ? `<button class="sortbtn" title="Sort pets">⇅ ${({ mood: 'Needy', name: 'A–Z' })[UI.rosterSort] || 'Order'}</button>` : '') + pets.map(p => `<button class="pet-card ${p.d.id === G().selectedId ? 'sel' : ''}" data-id="${p.d.id}" title="Double-click to zoom in">
        <span class="ic">${p.sp.icon}</span><span class="nm">${E(p.d.name)}</span><span class="mood" style="--m:${p.mood}%"></span>${p.d.sick ? '<span class="sick">🤒</span>' : p.urgent() ? '<span class="sick urgent">❗</span>' : ''}</button>`).join('')
      + `<button class="pet-card add" data-ui="adopt">＋<span class="nm">Adopt</span></button>`;
    el.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => G().select(b.dataset.id); b.ondblclick = () => UI.focusPet(G().pet(b.dataset.id)); });
    const sb = el.querySelector('.sortbtn'); if (sb) sb.onclick = () => { UI.rosterSort = ({ undefined: 'mood', order: 'mood', mood: 'name', name: 'order' })[UI.rosterSort]; UI.renderRoster(); };
    el.querySelector('[data-ui="adopt"]').onclick = () => UI.store('pets');
  };

  // ---------- pet panel ----------
  UI.renderPetPanel = function () {
    const el = $('#petpanel'); const p = G().active();
    if (!p) { el.innerHTML = G().state && G().state.mode !== 'vet' ? `<div class="empty">No pets yet!<br><button class="btn primary" data-ui="adopt2">🐾 Adopt your first pet</button></div>` : ''; const b = el.querySelector('[data-ui="adopt2"]'); if (b) b.onclick = () => UI.store('pets'); return; }
    const labels = p.sp.statLabels || {};
    el.innerHTML = `
      <div class="pp-head">
        <div class="pp-icon">${p.sp.icon}</div>
        <div class="pp-name"><b class="rename" title="Rename">${E(p.d.name)} ✏️</b><small>${E(p.variant.name)} · ${p.sp.name}</small>
          <small><span class="diff" title="Care difficulty">Care ${U.stars(p.difficulty)}</span> · ${p.stage} (${p.ageDays}d)${p.nocturnal ? ' · 🌙 Nocturnal' : ''}</small>
          <small class="trait" title="${E(p.trait.desc)}">${p.trait.icon} ${p.trait.label} · 💞 ${PS.bondTitle(p.d.bond)}${p.d.ribbons ? ` · 🏆×${p.d.ribbons}` : ''}</small></div>
        <button class="btn ghost sm collapse" title="Collapse">▾</button>
      </div>
      <div class="pp-body">
      <div class="stats">${PS.STAT_KEYS.filter(k => !(k === 'thirst' && p.sp.decay.thirst === 0)).map(k => { const m = PS.STAT_META[k]; return `<div class="stat" data-k="${k}"><span>${m.icon} ${labels[k] || m.label} <em></em></span><div class="bar"><i style="background:${m.color}"></i></div></div>`; }).join('')}
        <div class="stat" data-k="bond"><span>💞 Bond <em></em></span><div class="bar"><i style="background:#c38bff"></i></div></div></div>
      <div class="pp-meta"><span class="mood-l"></span><span>🎓 ${p.d.tricks.length} tricks</span>${p.d.sick ? '<span class="warn">🤒 Unwell</span>' : ''}</div>
      <div class="actions">
        ${[['feed', '🍖', 'Feed'], ['water', '💧', 'Water'], ['play', '🎾', 'Play'], ['pet', '🤚', p.sp.habitat === 'water' ? 'Wave' : 'Pet'], ['clean', '🫧', p.sp.habitat === 'water' ? 'Tank' : 'Clean'],
          ['sleep', '💤', 'Sleep'], ['train', '🎓', 'Train'], ['perform', '🎪', 'Perform'], ['dress', '🎀', 'Dress'], ['vet', '🏥', 'Vet'], ['info', '📖', 'Care'], ['call', '📣', 'Call all'], ['focus', '🔍', 'Zoom'], ['show', '🏆', 'Show'], ['journal', '📔', 'Diary']]
          .map(([a, i, l]) => `<button class="act ${a === 'vet' && p.d.sick ? 'pulse' : ''}" data-a="${a}"><span>${i}</span>${l}</button>`).join('')}
      </div></div>`;
    el.querySelector('.rename').onclick = () => UI.rename(p);
    el.querySelector('.collapse').onclick = () => el.classList.toggle('collapsed');
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => UI.action(p, b.dataset.a));
    UI.updateStats();
  };
  UI.updateStats = function () {
    const p = G().active(); const el = $('#petpanel'); if (!p || !el.querySelector('.stats')) return;
    el.querySelectorAll('.stat').forEach(s => {
      const k = s.dataset.k; const v = k === 'bond' ? p.d.bond : p.d.stats[k];
      const i = s.querySelector('i'); i.style.width = Math.max(2, v) + '%'; s.classList.toggle('low', v < 25 && k !== 'bond');
      const em = s.querySelector('em'); if (em) em.textContent = Math.round(v); s.title = `${Math.round(v)} / 100`;
    });
    const ml = el.querySelector('.mood-l'); if (ml) ml.textContent = `${p.mood > 80 ? '😄' : p.mood > 55 ? '🙂' : p.mood > 30 ? '😕' : '😢'} Mood ${p.mood}`;
  };

  UI.rename = function (p) {
    UI.modal('Rename', `<input class="input" id="rn" maxlength="18" value="${E(p.d.name)}"><button class="btn primary wide" id="rnok">Save</button>`, root => {
      const i = root.querySelector('#rn'); i.focus(); i.select();
      const ok = () => { const v = i.value.trim(); if (v) { p.d.name = v; p.updateTagText(); G().save(); UI.renderRoster(); UI.renderPetPanel(); } UI.closeModal(); };
      root.querySelector('#rnok').onclick = ok; i.onkeydown = e => { if (e.key === 'Enter') ok(); };
    });
  };

  function picker(title, items, onPick, emptyMsg, extra) {
    UI.modal(title, `${extra || ''}<div class="grid items">${items.map(it => `<button class="card item" data-id="${it.id}"><div class="big">${it.icon}</div><b>${E(it.name)}</b>${it.count !== undefined ? `<small>×${it.count}</small>` : ''}${it.sub ? `<small>${E(it.sub)}</small>` : ''}</button>`).join('') || `<p class="muted">${emptyMsg}</p>`}</div>`,
      root => root.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { UI.closeModal(); onPick(b.dataset.id); }));
  }
  function fx(eff) { return eff ? Object.entries(eff).filter(([, v]) => v).map(([k, v]) => `${k === 'bond' ? '💞' : PS.STAT_META[k] ? PS.STAT_META[k].icon : k}${v > 0 ? '+' : ''}${v}`).join(' ') : ''; }

  UI.action = function (p, a) {
    const g = G(), inv = g.state.inventory;
    const owned = Object.keys(inv).map(id => PS.ITEMS[id]).filter(Boolean);
    if (a === 'feed') {
      const foods = owned.filter(it => PS.canEat(p.d.species, it)).map(it => ({ id: it.id, icon: it.icon, name: it.name, count: inv[it.id], sub: (it.homemade ? '🏠 Homemade · ' : '') + fx(it.effects) }));
      foods.forEach(f => { if (f.id === p.d.fav) f.sub = '😍 Favorite! · ' + f.sub; });
      picker(`Feed ${E(p.d.name)}`, foods, id => PS.activity.feed(p, id), `No suitable food! ${E(p.sp.name)}s eat: ${E(p.sp.life)}<br><br><button class="btn primary" onclick="PS.ui.store('food')">🏪 Visit the store</button> <button class="btn" onclick="PS.ui.kitchen()">🍳 Cook something</button>`);
    } else if (a === 'water') PS.activity.water(p);
    else if (a === 'play') {
      const toys = owned.filter(it => it.cat === 'toy' && PS.canUse(p.d.species, it)).map(it => ({ id: it.id, icon: it.icon, name: it.name, sub: (it.id === p.d.favToy ? '😍 Favorite! · ' : '') + fx(it.effects) }));
      picker(`Play with ${E(p.d.name)}`, [{ id: '_free', icon: '🤸', name: 'Free play', sub: '🎾+15 ⚡-8' }].concat(toys), id => PS.activity.play(p, id === '_free' ? null : id), '', '<p class="muted">Toys you own are never used up. Buy more at the store!</p>');
    } else if (a === 'pet') PS.activity.pet(p);
    else if (a === 'clean') {
      const care = owned.filter(it => it.cat === 'care' && PS.canUse(p.d.species, it)).map(it => ({ id: it.id, icon: it.icon, name: it.name, count: ['brush', 'hoof_kit', 'nail_kit'].includes(it.id) ? undefined : inv[it.id], sub: fx(it.effects) }));
      picker(`Care for ${E(p.d.name)}`, [{ id: '_basic', icon: '🧽', name: p.sp.habitat === 'water' ? 'Wipe the glass' : 'Quick wipe', sub: '🫧+18' }].concat(care), id => PS.activity.clean(p, id === '_basic' ? null : id), '');
    } else if (a === 'sleep') g.act.sleep(p);
    else if (a === 'train') PS.activity.train(p);
    else if (a === 'dress') UI.wardrobe(p);
    else if (a === 'vet') PS.vetMode.openOwn(p);
    else if (a === 'info') UI.careGuide(p);
    else if (a === 'perform') PS.activity.perform(p);
    else if (a === 'call') g.callAll();
    else if (a === 'focus') UI.focusPet(p);
    else if (a === 'show') UI.petShow(p);
    else if (a === 'journal') UI.journal('pets');
    UI.renderPetPanel();
  };

  // species grid split into groups with jump chips
  UI.speciesGroups = function (card) {
    const groups = PS.SPECIES_GROUPS.map(g => ({ g, ids: PS.SPECIES_ORDER.filter(id => PS.SPECIES[id].group === g.id) })).filter(x => x.ids.length);
    return `<div class="groupchips">${groups.map(({ g }) => `<button class="chipbtn" onclick="this.closest('.modal, .store-body, #modal-root').querySelector('#grp-${g.id}').scrollIntoView({behavior:'smooth',block:'start'})">${g.icon} ${g.name}${g.isNew ? ' 🆕' : ''}</button>`).join('')}</div>`
      + groups.map(({ g, ids }) => `<h4 class="grouph" id="grp-${g.id}">${g.icon} ${g.name} <small class="muted">${ids.reduce((a, id) => a + PS.SPECIES[id].variants.length, 0)} kinds</small></h4><div class="grid species-grid">${ids.map(card).join('')}</div>`).join('');
  };

  UI.wardrobe = function (p) {
    const g = G(), owned = Object.keys(g.state.inventory).map(id => PS.ITEMS[id]).filter(it => it && it.cat === 'wear');
    const slots = [['hat', '🎩 Head'], ['glasses', '👓 Face'], ['neck', '🧣 Neck']];
    const collars = ['#e8403a', '#3a8ae8', '#36c2a8', '#ffb020', '#b86ae8', '#ff6fa8', '#2a2a32', '#ffffff'];
    UI.modal(`🎀 ${E(p.d.name)}'s wardrobe`, slots.map(([sl, label]) => `<h4>${label}</h4><div class="grid items">
        <button class="card item ${!p.d[sl] ? 'on' : ''}" data-w="${sl}|"><div class="big">🚫</div><b>None</b></button>
        ${owned.filter(it => (it.slot || 'hat') === sl).map(it => `<button class="card item ${p.d[sl] === it.id ? 'on' : ''}" data-w="${sl}|${it.id}"><div class="big">${it.icon}</div><b>${E(it.name)}</b></button>`).join('')}</div>`).join('')
      + (['cat', 'dog'].includes(p.d.species) ? `<h4>🔖 Collar colour</h4><div class="swatches">${collars.map(c => `<button class="swatch ${p.d.collar === c ? 'on' : ''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>` : '')
      + (owned.length ? '' : '<p class="muted">Buy accessories in the store\'s Fashion tab!</p>'), root => {
      root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const [sl, id] = b.dataset.w.split('|'); g.act.dress(p, id || null, sl); UI.wardrobe(p); });
      root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { g.act.collar(p, b.dataset.c); UI.wardrobe(G().pet(p.d.id)); });
    }, { wide: true });
  };

  UI.careGuide = function (p) {
    const sp = p.sp, diet = PS.ITEM_LIST.filter(it => it.cat === 'food' && PS.canEat(p.d.species, it));
    const recipes = PS.RECIPES.filter(r => r.species.includes(p.d.species));
    const storyPet = G().state.mode === 'story' && G().state.story.petId === p.d.id;
    UI.modal(`${sp.icon} ${E(p.d.name)}'s care guide`, `
      <p><b>${E(p.variant.name)}</b> · Care difficulty <span class="diff">${U.stars(p.difficulty)}</span></p>
      <p>${E(sp.life)}</p>
      <p>${p.trait.icon} <b>${p.trait.label}:</b> ${E(p.trait.desc)}<br>😍 Favorite food: ${p.d.fav ? PS.ITEMS[p.d.fav].icon + ' ' + E(PS.ITEMS[p.d.fav].name) : '—'} · Favorite toy: ${p.d.favToy ? PS.ITEMS[p.d.favToy].icon + ' ' + E(PS.ITEMS[p.d.favToy].name) : '—'}<br>
      🎂 ${p.stage}, ${p.ageDays} days old · 💞 ${PS.bondTitle(p.d.bond)} (${Math.round(p.d.bond)}/100)${p.nocturnal ? ' · 🌙 Most active at night' : ''}</p>
      ${(b => b ? `<p class="fact-line">📍 ${E(b.origin)} · 💡 ${E(b.fact)}</p>` : '')(PS.breedInfo(p.d.species, p.variant.name))}
      <button class="btn sm" id="openPedia">📖 Open in Pet-o-pedia</button>
      <h4>Good foods</h4><p>${diet.map(d => d.icon + ' ' + E(d.name)).join(' · ')}</p>
      <h4>Homemade recipes</h4><p>${recipes.map(r => r.icon + ' ' + E(r.name)).join(' · ') || '—'}</p>
      <h4>Tricks learned</h4><p>${p.d.tricks.map(E).join(', ') || 'None yet — train with good bond and energy!'}</p>
      <p class="muted small">Difficulty affects how fast needs drop, how easily they get sick, and how hard training is.</p>
      ${storyPet ? '' : `<button class="btn danger" id="rehome">Rehome ${E(p.d.name)}</button>`}`, root => {
      root.querySelector('#openPedia').onclick = () => UI.pedia(p.d.species, p.d.v);
      const b = root.querySelector('#rehome');
      if (b) b.onclick = () => { if (b.dataset.sure) { G().removePet(p.d.id); UI.closeModal(); UI.toast(`${p.d.name} went to a loving new home. 💌`); } else { b.dataset.sure = 1; b.textContent = 'Tap again to confirm'; } };
    });
  };

  // ---------- Pet-o-pedia (educational encyclopedia) ----------
  UI.speciesFacts = function (spId, opt = {}) {
    const sp = PS.SPECIES[spId], e = PS.ENCYC[spId]; if (!e) return '';
    const row = (k, v) => `<div class="fact"><dt>${k}</dt><dd>${E(v)}</dd></div>`;
    return `<div class="pedia-sp">
      ${opt.head === false ? '' : `<div class="pedia-hero"><span class="big">${sp.icon}</span><div><h3>${E(sp.name)}</h3><i class="sci">${E(e.sci)}</i></div></div>`}
      ${sp.wild ? '<div class="note warn">🌿 Wild animal. In real life it belongs in the wild or in an accredited sanctuary, not in a home.</div>' : ''}
      <dl class="facts">${row('Origin', e.origin)}${row('Lifespan', e.life)}${row('Size', e.size)}${row('Diet', e.diet)}${row('Home', e.home)}${row('Social life', e.social)}${row('Temperament', e.temper)}${row('Health watch', e.health)}${row('Status', e.status)}</dl>
      <h4>Care checklist</h4><ul class="checks">${e.care.map(c => `<li>${E(c)}</li>`).join('')}</ul>
      <h4>Did you know?</h4><ul class="dyk">${e.facts.map(c => `<li>${E(c)}</li>`).join('')}</ul>
    </div>`;
  };
  UI.breedFacts = function (spId, i) {
    const v = PS.SPECIES[spId].variants[i], b = PS.breedInfo(spId, v.name), prof = PS.breedProfile(spId, v);
    return `<div class="pedia-breed"><h3>${E(v.name)}</h3>
      ${b ? `<dl class="facts">${'<div class="fact"><dt>Origin</dt><dd>' + E(b.origin) + '</dd></div>'}${prof.map(([k, val]) => `<div class="fact"><dt>${k}</dt><dd>${E(val)}</dd></div>`).join('')}</dl><p class="fact-line">💡 ${E(b.fact)}</p>` : ''}</div>`;
  };
  UI.pedia = function (spId, vi) {
    spId = spId || (G().active() ? G().active().d.species : PS.SPECIES_ORDER[0]); let sel = vi === undefined ? -1 : vi, q = '', tab = sel >= 0 ? 'breeds' : 'about';
    const learned = () => { const s = G().state; if (s) { s.stats = s.stats || {}; s.pediaSeen = s.pediaSeen || {}; s.pediaSeen[spId] = 1; } };
    UI.modal('📖 Pet-o-pedia', `<div class="pedia">
        <nav class="pedia-nav"><input class="input sm" id="pq" placeholder="Search animals & breeds…"><div class="pedia-list"></div></nav>
        <article class="pedia-main"></article></div>`, root => {
      const nav = root.querySelector('.pedia-list'), main = root.querySelector('.pedia-main');
      const drawNav = () => {
        const groups = PS.SPECIES_GROUPS.map(g => ({ g, ids: PS.SPECIES_ORDER.filter(id => PS.SPECIES[id].group === g.id) })).filter(x => x.ids.length);
        nav.innerHTML = groups.map(({ g, ids }) => {
          const hits = ids.filter(id => !q || PS.SPECIES[id].name.toLowerCase().includes(q) || PS.SPECIES[id].variants.some(v => v.name.toLowerCase().includes(q)));
          return hits.length ? `<div class="pn-g">${g.icon} ${E(g.name)}</div>` + hits.map(id => `<button class="pn ${id === spId ? 'on' : ''}" data-s="${id}"><span>${PS.SPECIES[id].icon}</span>${E(PS.SPECIES[id].name)}<small>${PS.SPECIES[id].variants.length}</small></button>`).join('') : '';
        }).join('') || '<p class="muted">No matches.</p>';
        nav.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { spId = b.dataset.s; sel = -1; tab = 'about'; drawNav(); drawMain(); main.scrollTop = 0; });
      };
      const drawMain = () => {
        learned();
        const sp = PS.SPECIES[spId];
        const vs = sp.variants.map((v, i) => ({ v, i })).filter(o => !q || o.v.name.toLowerCase().includes(q) || sp.name.toLowerCase().includes(q));
        main.innerHTML = `<div class="pedia-hero"><span class="big">${sp.icon}</span><div><h3>${E(sp.name)}</h3><i class="sci">${E(PS.ENCYC[spId].sci)}</i></div></div>
          <div class="seg"><button class="${tab === 'about' ? 'on' : ''}" data-t="about">About</button><button class="${tab === 'breeds' ? 'on' : ''}" data-t="breeds">${sp.variants.length > 20 ? 'Breeds' : 'Kinds'} (${sp.variants.length})</button></div>
          ${tab === 'about' ? UI.speciesFacts(spId, { head: false }) : `<div class="pedia-breeds"><div class="pb-list">${vs.map(({ v, i }) => `<button class="vrow ${i === sel ? 'on' : ''}" data-i="${i}"><span class="sw" style="background:linear-gradient(135deg,${v.base} 50%,${v.accent} 50%)"></span><span class="vn">${E(v.name)}</span></button>`).join('')}</div>
            <div class="pb-detail">${sel >= 0 ? `<div class="preview"></div>${UI.breedFacts(spId, sel)}` : '<p class="muted">Pick one from the list to see a 3D model, where it comes from, size, coat care and a fun fact.</p>'}</div></div>`}
          ${G().state && G().state.mode !== 'vet' && tab === 'breeds' && sel >= 0 ? `<button class="btn primary" id="pAdopt">Adopt a ${E(sp.variants[sel].name)}</button>` : ''}`;
        main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; if (tab === 'breeds' && sel < 0) sel = 0; drawMain(); });
        main.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = +b.dataset.i; drawMain(); });
        const pv = main.querySelector('.preview'); if (pv) { PS.preview.mount(pv); PS.preview.show(spId, sel); const on = main.querySelector('.vrow.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }
        const ad = main.querySelector('#pAdopt'); if (ad) ad.onclick = () => UI.adoptPicker(spId, { start: sel, onBack: () => UI.pedia(spId, sel) });
      };
      root.querySelector('#pq').oninput = e => { q = e.target.value.toLowerCase().trim(); drawNav(); if (q) { const m = PS.SPECIES_ORDER.find(id => PS.SPECIES[id].variants.some(v => v.name.toLowerCase().includes(q)) || PS.SPECIES[id].name.toLowerCase().includes(q)); if (m && m !== spId) { spId = m; sel = -1; } tab = PS.SPECIES[spId].name.toLowerCase().includes(q) ? 'about' : 'breeds'; } drawMain(); };
      drawNav(); drawMain();
    }, { wide: true, cls: 'pedia-modal' });
  };

  // ---------- store ----------
  UI.store = function (tab = 'pets') {
    const g = G();
    const render = (root) => {
      const tabs = PS.STORE_TABS.map(t => `<button class="tab ${t.id === tab ? 'on' : ''}" data-tab="${t.id}">${t.icon} ${t.name}</button>`).join('');
      let body;
      if (tab === 'pets') {
        body = UI.speciesGroups(id => { const sp = PS.SPECIES[id];
          return `<button class="card species" data-sp="${id}">${PS.NEW_SPECIES.includes(id) ? '<span class="ribbon newr">NEW</span>' : ''}<div class="big">${sp.icon}</div><b>${sp.name}</b><small>${sp.variants.length} ${sp.variants.length > 20 ? 'breeds' : 'kinds'}</small><span class="diff">${U.stars(sp.difficulty)}</span><small>from 🔔${Math.min(...sp.variants.map((v, i) => PS.priceOf(id, i)))}</small></button>`; });
      } else {
        const p = g.active();
        const sale = g.saleItem(), coins = g.isSandbox() ? Infinity : g.state.coins, q = (UI._sq || '').toLowerCase();
        let list = PS.ITEM_LIST.filter(it => it.cat === tab && (!q || it.name.toLowerCase().includes(q)));
        if (UI._ssort === 'lo') list = list.slice().sort((a, b) => a.price - b.price); else if (UI._ssort === 'hi') list = list.slice().sort((a, b) => b.price - a.price);
        const si = PS.ITEMS[sale];
        body = `<div class="row wrap storebar"><input class="input" id="sq" placeholder="🔍 Search…" value="${E(UI._sq || '')}"><select class="input" id="ssort"><option value="">Default order</option><option value="lo" ${UI._ssort === 'lo' ? 'selected' : ''}>Price: low → high</option><option value="hi" ${UI._ssort === 'hi' ? 'selected' : ''}>Price: high → low</option></select>
          <span class="salechip" data-tab="${si.cat}">🏷️ Today's sale: ${si.icon} ${E(si.name)} −30%</span></div>
          ${p && tab !== 'ingredient' && tab !== 'decor' && tab !== 'wear' ? `<label class="filter"><input type="checkbox" id="onlyFor" ${UI._onlyFor ? 'checked' : ''}> Only show items for ${E(p.d.name)} ${p.sp.icon}</label>` : ''}
          <div class="grid items">${list.filter(it => !UI._onlyFor || !p || (tab === 'food' ? PS.canEat(p.d.species, it) : !it.species || PS.canUse(p.d.species, it))).map(it => {
            const who = it.diet ? PS.SPECIES_ORDER.filter(s => PS.canEat(s, it)).map(s => PS.SPECIES[s].icon).join('') : it.species ? (it.species.includes('all') ? 'All pets' : it.species.map(s => PS.SPECIES[s].icon).join('')) : '';
            const owned = g.count(it.id);
            const durable = ['toy', 'wear'].includes(it.cat);
            const pr = g.priceOf(it.id, 1), pr5 = g.priceOf(it.id, 5);
            return `<div class="card item ${it.id === sale ? 'sale' : ''} ${pr > coins && !(durable && owned) ? 'poor' : ''}">${it.id === sale ? '<span class="ribbon">SALE</span>' : ''}<div class="big">${it.icon}</div><b>${E(it.name)}</b><small>${fx(it.effects)}</small><small class="who">${who}</small>
              <div class="buyrow">${durable && owned ? '<span class="owned">✔ Owned</span>' : `<button class="btn primary sm" data-buy="${it.id}">${pr < it.price ? `<s>${it.price}</s> ` : ''}🔔 ${pr}</button>${!durable && it.cat !== 'decor' ? `<button class="btn sm" data-buy5="${it.id}" title="Bulk: 10% off">×5 · ${pr5}</button>` : ''}`}</div>
              ${owned && !durable ? `<small class="have">Have ${owned}</small>` : ''}</div>`; }).join('')}</div>`;
      }
      root.innerHTML = `<div class="tabs">${tabs}</div><div class="store-body">${body}</div>`;
      root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(root); });
      root.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => UI.adoptPicker(b.dataset.sp, { onBack: () => UI.store('pets') }));
      root.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { g.buy(b.dataset.buy, 1); render(root); UI.renderTop(); });
      root.querySelectorAll('[data-buy5]').forEach(b => b.onclick = () => { g.buy(b.dataset.buy5, 5); render(root); UI.renderTop(); });
      const of = root.querySelector('#onlyFor'); if (of) of.onchange = () => { UI._onlyFor = of.checked; render(root); };
      const sq = root.querySelector('#sq'); if (sq) sq.oninput = () => { UI._sq = sq.value; const pos = sq.selectionStart; render(root); const n = root.querySelector('#sq'); n.focus(); n.setSelectionRange(pos, pos); };
      const ss = root.querySelector('#ssort'); if (ss) ss.onchange = () => { UI._ssort = ss.value; render(root); };
    };
    UI.modal('🏪 Paws &amp; Claws Emporium', '', render, { wide: true });
  };

  UI.adoptPicker = function (spId, opt = {}) {
    const sp = PS.SPECIES[spId]; let sel = opt.start || 0, q = '';
    UI.modal(opt.title || `Adopt a ${sp.name.toLowerCase()} ${sp.icon}`, `
      <div class="adopt">
        <div class="adopt-list"><input class="input" id="q" placeholder="Search ${sp.variants.length} ${sp.variants.length > 20 ? 'breeds' : 'kinds'}…">
          <div class="row"><select class="input sm" id="dsort"><option value="">A–Z order</option><option value="easy">Easiest first</option><option value="hard">Hardest first</option><option value="cheap">Cheapest first</option></select><select class="input sm" id="dmax"><option value="5">Any care level</option><option value="2">★★ or easier</option><option value="3">★★★ or easier</option></select><button class="btn sm" id="rand" title="Surprise me">🎲</button></div>
          <div class="vlist"></div></div>
        <div class="adopt-side"><div class="preview"></div><div class="vinfo"></div>
          <input class="input" id="pname" maxlength="18" placeholder="Name your pet" value="${E(PS.randomName())}">
          <button class="btn primary wide" id="adoptBtn"></button>${opt.onBack ? '<button class="btn ghost wide" id="back">← Back to store</button>' : ''}</div>
      </div>`, root => {
      const list = root.querySelector('.vlist'), info = root.querySelector('.vinfo'), btn = root.querySelector('#adoptBtn');
      PS.preview.mount(root.querySelector('.preview'));
      let dsort = '', dmax = 5;
      const draw = () => {
        let rows = sp.variants.map((v, i) => ({ v, i, d: PS.difficultyOf(spId, i), p: PS.priceOf(spId, i) })).filter(o => o.v.name.toLowerCase().includes(q) && o.d <= dmax);
        if (dsort === 'easy') rows.sort((a, b) => a.d - b.d || a.v.name.localeCompare(b.v.name)); else if (dsort === 'hard') rows.sort((a, b) => b.d - a.d); else if (dsort === 'cheap') rows.sort((a, b) => a.p - b.p);
        list.innerHTML = (rows.length ? '' : '<p class="muted">No matches.</p>') + rows.map(({ v, i }) =>
          `<button class="vrow ${i === sel ? 'on' : ''}" data-i="${i}"><span class="sw" style="background:linear-gradient(135deg,${v.base} 50%,${v.accent} 50%)"></span><span class="vn">${E(v.name)}</span><span class="diff">${U.stars(PS.difficultyOf(spId, i))}</span>${opt.free ? '' : `<span class="pr">🔔${PS.priceOf(spId, i)}</span>`}</button>`).join('');
        list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { sel = +b.dataset.i; draw(); pick(); });
      };
      const pick = () => {
        const v = sp.variants[sel], d = PS.difficultyOf(spId, sel);
        PS.preview.show(spId, sel);
        const extra = sp.variants.length > 20 ? [v.shortLegs && 'Short legs', v.longBody && 'Long body', v.coat && ({ s: 'Short', m: 'Medium', l: 'Long', h: 'Hairless', c: 'Curly', w: 'Wiry', f: 'Fluffy' })[v.coat] + ' coat', v.sizeCode && 'Size ' + v.sizeCode, v.face === 'f' && 'Flat face'].filter(Boolean).join(' · ') : '';
        info.innerHTML = `<b>${E(v.name)}</b>${extra ? `<small class="muted">${E(extra)}</small>` : ''}<div class="diff">Care: ${U.stars(d)} ${['', 'Beginner', 'Easy', 'Moderate', 'Challenging', 'Expert'][d]}</div>${(b => b ? `<small class="muted">📍 ${E(b.origin)}</small><p class="fact-line">💡 ${E(b.fact)}</p>` : '')(PS.breedInfo(spId, v.name))}<small class="muted">${E(sp.life)}</small> <button class="linkbtn" id="learn">📖 Learn more</button>`;
        info.querySelector('#learn').onclick = () => UI.pedia(spId, sel);
        btn.textContent = opt.free ? `Begin the story with this ${sp.name.toLowerCase()}!` : `Adopt for 🔔 ${PS.priceOf(spId, sel)}`;
      };
      root.querySelector('#q').oninput = e => { q = e.target.value.toLowerCase(); draw(); };
      root.querySelector('#dsort').onchange = e => { dsort = e.target.value; draw(); };
      root.querySelector('#dmax').onchange = e => { dmax = +e.target.value; draw(); };
      root.querySelector('#rand').onclick = () => { sel = Math.floor(Math.random() * sp.variants.length); root.querySelector('#pname').value = PS.randomName(); draw(); pick(); const on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' }); };
      btn.onclick = () => {
        const name = root.querySelector('#pname').value.trim() || PS.randomName();
        if (opt.onPick) { UI.closeModal(true); opt.onPick(sel, name); return; }
        const p = G().adopt(spId, sel, name); if (p) { UI.closeModal(); UI.toast(`Welcome home, ${name}! ${sp.icon}`); UI.renderTop(); }
      };
      const bk = root.querySelector('#back'); if (bk) bk.onclick = opt.onBack;
      draw(); pick();
    }, { wide: true, noClose: !!opt.free && !G().pets.length });
  };

  // ---------- kitchen ----------
  UI.kitchen = function () {
    const g = G(); const p = g.active();
    const canN = (r, n) => Object.entries(r.ingredients).every(([id, k]) => g.count(id) >= k * n);
    let filter = p ? p.d.species : 'all', sel = null;
    const render = root => {
      const list = PS.RECIPES.filter(r => (filter === 'all' || r.species.includes(filter)) && (!UI._canCook || g.canCook(r)));
      const cooked = g.state.cookedSet || {};
      if (!sel || !list.includes(sel)) sel = list[0];
      const r = sel;
      root.innerHTML = `<div class="kitchen">
        <div class="k-list"><select class="input" id="kf"><option value="all">All animals</option>${PS.SPECIES_ORDER.map(s => `<option value="${s}" ${s === filter ? 'selected' : ''}>${PS.SPECIES[s].icon} ${PS.SPECIES[s].name}</option>`).join('')}</select>
          <label class="filter"><input type="checkbox" id="cc" ${UI._canCook ? 'checked' : ''}> Ready to cook only</label><small class="muted">📒 ${Object.keys(cooked).length}/${PS.RECIPES.length} recipes mastered</small>
          ${list.map(x => `<button class="vrow ${x === r ? 'on' : ''}" data-r="${x.id}"><span>${x.icon}</span><span class="vn">${E(x.name)}</span>${cooked[x.id] ? '<span title="Cooked before">⭐</span>' : ''}${g.canCook(x) ? '<span class="ok">✔</span>' : ''}</button>`).join('') || '<p class="muted">No recipes match.</p>'}</div>
        <div class="k-detail">${r ? `<h3>${r.icon} ${E(r.name)}</h3><p class="muted">For: ${r.species.map(s => PS.SPECIES[s].icon + ' ' + PS.SPECIES[s].name).join(', ')} · Makes ${r.servings} servings · ${fx(r.effects)}</p>
          <h4>Ingredients</h4><ul class="ing">${Object.entries(r.ingredients).map(([id, n]) => { const it = PS.ITEMS[id], have = g.count(id); return `<li class="${have >= n ? 'ok' : 'miss'}">${it.icon} ${n}× ${E(it.name)} <small>(have ${have})</small></li>`; }).join('')}</ul>
          <h4>Steps</h4><ol class="steps">${r.steps.map(s => `<li>${E(s)}</li>`).join('')}</ol>
          <p class="tip">💡 ${E(r.tip)}</p>
          <div class="row"><button class="btn primary" id="cook" ${g.canCook(r) ? '' : 'disabled'}>👩‍🍳 Cook it!</button>${canN(r, 3) ? '<button class="btn" id="cook3">Cook ×3</button>' : ''}${g.canCook(r) ? '' : '<button class="btn" id="buymiss">🛒 Buy missing groceries</button>'}</div>
          <p class="muted small">⚠️ Real-world note: these recipes avoid common toxic foods, but home diets should be balanced with your vet. Not a substitute for veterinary advice.</p>` : ''}</div></div>`;
      root.querySelector('#kf').onchange = e => { filter = e.target.value; sel = null; render(root); };
      root.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { sel = PS.RECIPES.find(x => x.id === b.dataset.r); render(root); });
      const c = root.querySelector('#cook'); if (c) c.onclick = () => PS.activity.cook(r, 1, () => UI.kitchen());
      const c3 = root.querySelector('#cook3'); if (c3) c3.onclick = () => PS.activity.cook(r, 3, () => UI.kitchen());
      root.querySelector('#cc').onchange = e => { UI._canCook = e.target.checked; sel = null; render(root); };
      const bm = root.querySelector('#buymiss'); if (bm) bm.onclick = () => { g.buyMissing(r); render(root); UI.renderTop(); };
    };
    UI.modal('🍳 Island Kitchen — Homemade Pet Meals', '', render, { wide: true });
  };

  // ---------- bag ----------
  UI.bag = function () {
    const g = G();
    const sellPrice = it => it.sell || Math.max(1, Math.floor((it.price || 2) / 2));
    const render = root => {
      const inv = g.state.inventory; const ids = Object.keys(inv).filter(id => PS.ITEMS[id]);
      const groups = [['meal', '🏠 Homemade meals'], ['food', '🥣 Food'], ['ingredient', '🥕 Groceries'], ['toy', '⚾ Toys'], ['care', '🧴 Care'], ['wear', '🎀 Fashion'], ['decor', '🏮 Decor'], ['collect', '🐚 Collectibles']];
      root.innerHTML = groups.map(([cat, label]) => {
        const its = ids.filter(id => PS.ITEMS[id].cat === cat); if (!its.length) return '';
        return `<h4>${label}</h4><div class="grid items">${its.map(id => { const it = PS.ITEMS[id];
          return `<div class="card item"><div class="big">${it.icon}</div><b>${E(it.name)}</b><small>×${inv[id]}</small><div class="buyrow">${cat === 'decor' ? `<button class="btn primary sm" data-place="${id}">Place</button>` : ''}${g.isSandbox() ? '' : `<button class="btn sm" data-sell="${id}" title="Sell one">💰 ${sellPrice(it)}</button>`}</div></div>`; }).join('')}</div>`;
      }).join('') || '<p class="muted">Your bag is empty. Visit the store! 🏪</p>';
      root.querySelectorAll('[data-place]').forEach(b => b.onclick = () => { UI.closeModal(); g.placeDecor(b.dataset.place); });
      root.querySelectorAll('[data-sell]').forEach(b => b.onclick = () => { g.sell(b.dataset.sell, 1); render(root); });
      if (!g.isSandbox()) root.insertAdjacentHTML('afterbegin', `<p class="muted small">💰 Items sell back for half price (collectibles sell for their full value). Total value: 🔔 ${ids.reduce((a, id) => a + sellPrice(PS.ITEMS[id]) * inv[id], 0)}</p>`);
    };
    UI.modal('🎒 Your Bag', '', render, { wide: true });
  };

  // ---------- settings ----------
  UI.settings = function () {
    const render = root => {
      root.innerHTML = `<h4>Graphics quality</h4><div class="presets">${PS.GFX_ORDER.map(id => `<button class="preset ${PS.gfx.id === id ? 'on' : ''}" data-g="${id}"><b>${PS.GFX_PRESETS[id].label}</b><small>${PS.GFX_PRESETS[id].desc}</small></button>`).join('')}</div>
        <div class="row wrap">
          <label class="toggle"><input type="checkbox" id="fpsT" ${UI._fps ? 'checked' : ''}> Show FPS</label>
          <label class="toggle"><input type="checkbox" id="dayT" ${PS.world.dayCycle ? 'checked' : ''}> Day/night cycle</label>
          <label class="toggle"><input type="checkbox" id="adT" ${UI.adaptive ? 'checked' : ''}> Auto-lower quality if slow</label>
        </div>
        <h4>Display &amp; comfort</h4><div class="row wrap">
          <label class="toggle"><input type="checkbox" id="tagT" ${!UI.hideTags ? 'checked' : ''}> Pet name tags</label>
          <label class="toggle"><input type="checkbox" id="c24" ${UI.clock24 ? 'checked' : ''}> 24-hour clock</label>
          <label class="toggle"><input type="checkbox" id="rmT" ${UI.reduceMotion ? 'checked' : ''}> Reduce motion</label>
          <label class="toggle"><input type="checkbox" id="arT" ${PS.world.cam.auto ? 'checked' : ''}> Idle camera drift</label>
          <label class="toggle"><input type="checkbox" id="hcT" ${UI.contrast ? 'checked' : ''}> High-contrast UI</label></div>
        <label class="slider">🔠 Interface size <input type="range" min="0.8" max="1.3" step="0.05" id="uis" value="${UI.scale}"></label>
        <h4>Sound</h4><div class="row wrap">
          <label class="toggle"><input type="checkbox" id="sfxT" ${PS.audio.sfxOn ? 'checked' : ''}> Sound effects</label>
          <label class="toggle"><input type="checkbox" id="musT" ${PS.audio.music ? 'checked' : ''}> Music</label></div>
        <label class="slider">🔊 Volume <input type="range" min="0" max="1" step="0.05" id="vol" value="${PS.audio.vol}"></label>
        ${G().isSandbox() ? `<h4>Weather (sandbox)</h4><div class="row wrap">${['sun', 'rain', 'snow', 'rainbow'].map(k => `<button class="chipbtn ${PS.weather.kind === k ? 'on' : ''}" data-wx="${k}">${({ sun: '☀️ Sun', rain: '🌧️ Rain', snow: '❄️ Snow', rainbow: '🌈 Rainbow' })[k]}</button>`).join('')}</div>` : ''}
        <label class="slider">🕐 Time of day <input type="range" min="0" max="23.9" step="0.1" id="tod" value="${PS.world.timeOfDay}"></label>
        <h4>Save data</h4><p class="muted small">Progress auto-saves in this browser (separately for each mode).</p>
        <div class="row wrap"><button class="btn" id="exp">⬇️ Export save</button><label class="btn">⬆️ Import save<input type="file" id="imp" accept=".json,application/json" hidden></label>
        <button class="btn danger" id="wipe">Reset ${G().state ? G().state.mode : ''} save</button></div>
        <h4>Controls</h4><p class="small">🖱️ Drag to orbit · Right-drag / Shift-drag to pan · Scroll / pinch to zoom · Tap a pet to select (tap again to pet it) · Tap the ground to walk there · Press <kbd>?</kbd> for all shortcuts.</p>`;
      root.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { PS.applyPreset(b.dataset.g); render(root); });
      root.querySelector('#fpsT').onchange = e => { UI._fps = e.target.checked; U.store.set('pocketpaws_fps', UI._fps); $('#fps').style.display = UI._fps ? '' : 'none'; };
      root.querySelector('#dayT').onchange = e => { PS.world.dayCycle = e.target.checked; U.store.set('pocketpaws_day', PS.world.dayCycle); };
      root.querySelector('#tod').oninput = e => { PS.world.timeOfDay = +e.target.value; UI.renderTop(); };
      const chk = (id, f) => { const el = root.querySelector(id); if (el) el.onchange = e => f(e.target.checked); };
      chk('#adT', v => { UI.adaptive = v; U.store.set('pocketpaws_adaptive', v); });
      chk('#tagT', v => { UI.hideTags = !v; U.store.set('pocketpaws_tags', v); });
      chk('#c24', v => { UI.clock24 = v; U.store.set('pocketpaws_24h', v); UI.renderTop(); });
      chk('#rmT', v => { UI.reduceMotion = v; U.store.set('pocketpaws_rm', v); document.body.classList.toggle('rm', v); });
      chk('#arT', v => { PS.world.cam.auto = v; U.store.set('pocketpaws_auto', v); });
      chk('#hcT', v => { UI.contrast = v; U.store.set('pocketpaws_hc', v); document.body.classList.toggle('hc', v); });
      chk('#sfxT', v => PS.audio.setSfx(v)); chk('#musT', v => PS.audio.setMusic(v));
      root.querySelector('#vol').oninput = e => PS.audio.setVol(+e.target.value);
      root.querySelector('#uis').oninput = e => UI.setScale(+e.target.value);
      root.querySelectorAll('[data-wx]').forEach(b => b.onclick = () => { PS.weather.set(b.dataset.wx); render(root); UI.renderTop(); });
      root.querySelector('#exp').onclick = () => {
        G().save(); const blob = new Blob([JSON.stringify({ app: 'pocket-paws', v: 1, state: G().state }, null, 1)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `pocket-paws-${G().state.mode}-day${G().state.day}.json`; document.body.appendChild(a); a.click(); a.remove();
      };
      root.querySelector('#imp').onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = () => { try { const o = JSON.parse(r.result); const st = o.state || o; if (!st.mode || !st.pets) throw 0; U.store.set('pocketpaws_v1_' + st.mode, st); UI.closeModal(true); PS.startMode(st.mode, false); UI.toast('Save imported! 📦'); } catch (err) { UI.toast('That file is not a Pocket Paws save.', 'warn'); } };
        r.readAsText(f);
      };
      const w = root.querySelector('#wipe');
      w.onclick = () => { if (!G().state) return; if (!w.dataset.sure) { w.dataset.sure = 1; w.textContent = 'Tap again — this cannot be undone'; return; } const m = G().state.mode; G().wipe(m); UI.closeModal(); PS.startMode(m, true); };
    };
    UI.modal('⚙️ Settings', '', render, { wide: true });
  };

  // ---------- sandbox tools ----------
  UI.sandbox = function () {
    const g = G(); if (!g.isSandbox()) return;
    UI.modal('🧪 Sandbox Tools', `
      <label class="toggle"><input type="checkbox" id="frz" ${g.state.sandbox.freeze ? 'checked' : ''}> ❄️ Freeze all needs</label>
      <div class="grid tools2">
        <button class="btn" id="spawn">🐾 Spawn any pet (free)</button>
        <button class="btn" id="rnd">🎲 Spawn 5 random pets</button>
        <button class="btn" id="fill">💯 Max all stats</button>
        <button class="btn" id="drain">⏬ Drain all stats</button>
        <button class="btn" id="sick">🤒 Make selected pet sick</button>
        <button class="btn" id="all">🎁 Get 10 of everything</button>
        <button class="btn" id="party">🎉 Party! (everyone happy)</button>
        <button class="btn danger" id="clear">🧹 Remove all pets</button>
      </div>`, root => {
      root.querySelector('#frz').onchange = e => { g.state.sandbox.freeze = e.target.checked; g.save(); };
      root.querySelector('#spawn').onclick = () => UI.store('pets');
      root.querySelector('#rnd').onclick = () => { for (let i = 0; i < 5; i++) { const s = U.pick(PS.SPECIES_ORDER); g.adopt(s, Math.floor(Math.random() * PS.SPECIES[s].variants.length)); } UI.closeModal(); };
      root.querySelector('#fill').onclick = () => { g.pets.forEach(p => { PS.STAT_KEYS.forEach(k => p.d.stats[k] = 100); p.d.sick = null; }); UI.toast('All stats maxed!'); UI.renderPetPanel(); };
      root.querySelector('#drain').onclick = () => { g.pets.forEach(p => PS.STAT_KEYS.forEach(k => { if (k !== 'health') p.d.stats[k] = 10; })); UI.toast('Uh oh, everyone needs care!'); };
      root.querySelector('#sick').onclick = () => { const p = g.active(); if (!p) return; p.d.sick = U.pick(PS.conditionsFor(p.d.species)).id; UI.toast(`${p.d.name} is sick — try the 🏥 Vet button!`); UI.closeModal(); UI.renderPetPanel(); };
      root.querySelector('#all').onclick = () => { PS.ITEM_LIST.forEach(it => { if (!['wear', 'toy'].includes(it.cat) || !g.count(it.id)) g.give(it.id, ['wear', 'toy'].includes(it.cat) ? 1 : 10); }); UI.toast('Inventory stuffed! 🎒'); };
      root.querySelector('#party').onclick = () => { g.pets.forEach(p => { p.doHappy(6); PS.world.burst(p.model.root.position.clone().add(new THREE.Vector3(0, 1, 0)), '🎉', 6); }); UI.closeModal(); };
      root.querySelector('#clear').onclick = () => { [...g.pets].forEach(p => g.removePet(p.d.id)); UI.closeModal(); };
    });
  };

  // ---------- story box ----------
  UI.renderStory = function () {
    const el = $('#storybox'); const S = PS.storyMode;
    if (!G().state || G().state.mode !== 'story') { el.innerHTML = ''; el.style.display = 'none'; return; }
    el.style.display = '';
    if (!S.active()) { el.innerHTML = `<div class="sb-title">📖 Story</div><button class="btn primary sm" id="newstory">Start a new story</button>`; el.querySelector('#newstory').onclick = () => S.pickSpecies(); return; }
    const s = G().state.story, story = PS.STORIES[s.species], ch = S.chapter();
    const tot = ch.goals.reduce((a, g) => a + g.n, 0), got = ch.goals.reduce((a, g) => a + Math.min(g.n, S.progress(g)), 0);
    el.innerHTML = `<div class="sb-title">📖 ${E(story.title)}</div><div class="sb-ch">Chapter ${s.chapter + 1}/${story.chapters.length} · ${E(ch.title)}</div><div class="bar sbbar"><i style="width:${(s.chapter + got / tot) / story.chapters.length * 100}%;background:#ffb020"></i></div>
      <ul>${ch.goals.map(g => { const pr = S.progress(g); return `<li class="${pr >= g.n ? 'done' : ''}"><span>${pr >= g.n ? '✅' : '⬜'} ${E(g.label)}</span><b>${pr}/${g.n}</b></li>`; }).join('')}</ul>
      <button class="btn ghost sm" id="reread">Re-read chapter</button>`;
    el.querySelector('#reread').onclick = () => S.showIntro();
  };

  // ---------- journal (daily tasks, achievements, stats, pet diaries, stories, vet cases) ----------
  UI.journal = function (tab) {
    const g = G(), s = g.state, P = PS.prog; let t = tab || (s.mode === 'vet' ? 'cases' : 'daily');
    const STAT_LABELS = { feed: '🍖 Meals served', water: '💧 Drinks given', play: '⚾ Play sessions', pet: '🤚 Pets given', clean: '🛁 Grooms & cleans', train: '🎓 Training sessions', perform: '🎪 Tricks performed', cooked: '🍳 Meals cooked', bought: '🛒 Items bought', sold: '💰 Items sold', adopted: '🐾 Pets adopted', shells: '🐚 Shells collected', fruit: '🍎 Trees shaken', treasure: '💎 Treasures dug up', stars: '🌠 Shooting stars caught', photos: '📸 Photos taken', showWins: '🏆 Show wins', cured: '🏥 Patients cured', coinsEarned: '🔔 Bells earned', playtime: '⏱️ Minutes played', dress: '🎀 Outfits changed' };
    const render = root => {
      const tabs = [['daily', '📋 Daily'], ['ach', '🏅 Badges'], ['stats', '📊 Stats'], ['pets', '📔 Pet diaries'], ['stories', '📖 Stories'], ['cases', '🏥 Case log']]
        .filter(([id]) => s.mode === 'vet' ? ['ach', 'stats', 'cases'].includes(id) : id !== 'cases' || (s.cases && s.cases.length));
      let body = '';
      if (t === 'daily') {
        P.ensureDaily();
        body = `<p class="muted small">New tasks every island day. Login streak: 🔥 ${s.login.streak || 0} day(s).</p>` + s.daily.tasks.map((k, i) => { const pr = P.taskProgress(k);
          return `<div class="task ${k.claimed ? 'done' : ''}"><span>${k.claimed ? '✅' : pr >= k.n ? '🎁' : '⬜'} ${E(k.label)}</span><div class="bar"><i style="width:${pr / k.n * 100}%;background:#6bd36b"></i></div><b>${pr}/${k.n}</b>
            ${k.claimed ? '<small>Claimed</small>' : `<button class="btn primary sm" data-claim="${i}" ${pr >= k.n ? '' : 'disabled'}>🔔 ${k.reward}</button>`}</div>`; }).join('')
          + `<button class="btn ghost sm" id="reroll" ${s.daily.rerolled ? 'disabled' : ''}>🔄 Swap one task ${s.daily.rerolled ? '(used today)' : '(once per day)'}</button>`;
      } else if (t === 'ach') {
        const got = P.ACH.filter(a => s.ach[a[0]]).length;
        body = `<p class="muted small">${got} / ${P.ACH.length} unlocked · each one is worth 🔔 50</p><div class="grid items">` + P.ACH.map(([id, icon, name, desc]) => `<div class="card item ach ${s.ach[id] ? 'on' : 'locked'}"><div class="big">${s.ach[id] ? icon : '🔒'}</div><b>${E(name)}</b><small>${E(desc)}</small>${s.ach[id] ? `<small class="have">Day ${s.ach[id]}</small>` : ''}</div>`).join('') + '</div>';
      } else if (t === 'stats') {
        const st = s.stats || {};
        body = `<table class="stats-t">${Object.keys(STAT_LABELS).filter(k => st[k]).map(k => `<tr><td>${STAT_LABELS[k]}</td><td><b>${k === 'playtime' ? Math.round(st[k] / 60) : Math.round(st[k])}</b></td></tr>`).join('') || '<tr><td class="muted">Nothing yet — go play!</td></tr>'}
          <tr><td>📅 Island day</td><td><b>${s.day}</b></td></tr><tr><td>🐾 Pets now</td><td><b>${g.pets.length}</b></td></tr><tr><td>📒 Recipes mastered</td><td><b>${Object.keys(s.cookedSet || {}).length}/${PS.RECIPES.length}</b></td></tr></table>`;
      } else if (t === 'pets') {
        body = g.pets.map(p => `<div class="diary"><h4>${p.sp.icon} ${E(p.d.name)} <small class="muted">${p.trait.icon} ${p.trait.label} · ${p.stage} · ${PS.bondTitle(p.d.bond)}</small></h4>
          <ul>${(p.d.log || []).slice(0, 8).map(l => `<li><small>Day ${l.day}</small> ${E(l.txt)}</li>`).join('') || '<li class="muted">No entries yet.</li>'}</ul>
          <small class="muted">Tricks: ${p.d.tricks.length ? p.d.tricks.map(E).join(', ') : 'none yet'}</small></div>`).join('') || '<p class="muted">No pets yet.</p>';
      } else if (t === 'stories') {
        const done = (s.story && s.story.done) || [];
        body = `<p class="muted small">${done.length} / ${PS.SPECIES_ORDER.length} stories finished.</p>` + PS.SPECIES_ORDER.map(id => { const st = PS.STORIES[id]; const ok = done.includes(id);
          return `<details class="diary ${ok ? '' : 'locked'}"><summary>${PS.SPECIES[id].icon} ${ok ? E(st.title) : '??? — finish this story to unlock'}</summary>${ok ? st.chapters.map((c, i) => `<p><b>Chapter ${i + 1}: ${E(c.title)}</b><br>${E(c.intro)}<br><i>${E(c.outro)}</i></p>`).join('') : ''}</details>`; }).join('');
      } else if (t === 'cases') {
        body = `<p class="muted small">Best career score: ⭐ ${(s.vet && s.vet.high) || 0}</p><table class="stats-t">${(s.cases || []).map(c => `<tr><td>Day ${c.day}</td><td>${c.icon} ${E(c.name)}</td><td>${E(c.cond)}${c.em ? ' 🚨' : ''}</td><td><b>${c.score}</b></td></tr>`).join('') || '<tr><td class="muted">No cases yet.</td></tr>'}</table>`;
      }
      root.innerHTML = `<div class="tabs">${tabs.map(([id, l]) => `<button class="tab ${id === t ? 'on' : ''}" data-t="${id}">${l}</button>`).join('')}</div><div class="store-body">${body}</div>`;
      root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { t = b.dataset.t; render(root); });
      root.querySelectorAll('[data-claim]').forEach(b => b.onclick = () => { P.claim(+b.dataset.claim); render(root); });
      const rr = root.querySelector('#reroll'); if (rr) rr.onclick = () => { P.reroll(); render(root); };
    };
    UI.modal('📔 Island Journal', '', render, { wide: true });
  };

  // ---------- pet show ----------
  UI.petShow = function (p) {
    const g = G(); p = p || g.active();
    if (!p) { UI.toast('Select a pet to enter the show.'); return; }
    const done = g.state.showDay === g.state.day;
    UI.modal('🏆 Island Pet Show', `<p>Today's judges score <b>happiness</b>, <b>bond</b>, <b>tricks</b> and <b>outfits</b>. Entry costs 🔔 20; prizes are 🔔 150 / 80 / 40.</p>
      <div class="show-card"><span class="big">${p.sp.icon}</span><div><b>${E(p.d.name)}</b><br><small>😊 ${Math.round(p.mood)} · 💞 ${Math.round(p.d.bond)} · 🎓 ${p.d.tricks.length} tricks · 🎀 ${['hat', 'glasses', 'neck'].filter(k => p.d[k]).length} accessories${p.d.ribbons ? ` · 🏆×${p.d.ribbons}` : ''}</small></div></div>
      <div id="showres"></div>
      <button class="btn primary wide" id="enter" ${done ? 'disabled' : ''}>${done ? 'Already competed today — come back tomorrow!' : `Enter ${E(p.d.name)}!`}</button>`, root => {
      const b = root.querySelector('#enter');
      b.onclick = () => {
        const r = PS.prog.enterShow(p); if (!r) return; b.disabled = true; b.textContent = 'See you tomorrow!';
        const out = root.querySelector('#showres'); out.innerHTML = '<p class="center">🥁 The judges are deliberating…</p>';
        setTimeout(() => {
          out.innerHTML = `<ol class="board">${r.board.map((x, i) => `<li class="${x.you ? 'you' : ''}">${['🥇', '🥈', '🥉', '🎗️'][i]} ${x.icon} ${E(x.name)} <b>${x.score}</b></li>`).join('')}</ol>
            <p class="center">${r.place === 1 ? '🎉 <b>Best in Show!</b> A ribbon for the collection.' : `#${r.place} — ${r.prize ? `🔔 ${r.prize} prize.` : 'better luck tomorrow!'}`}</p>`;
          PS.audio && PS.audio.sfx(r.place === 1 ? 'level' : 'coin'); UI.renderPetPanel();
        }, PS.ui.reduceMotion ? 50 : 1200);
      };
    });
  };

  // ---------- decor menu ----------
  UI.decorMenu = function (i) {
    const g = G(), d = g.state.decor[i]; if (!d) return; const it = PS.ITEMS[d.id];
    UI.modal(`${it.icon} ${E(it.name)}`, `<div class="grid tools2">
      <button class="btn" id="rot">🔄 Rotate</button><button class="btn" id="mv">📍 Move next to ${g.active() ? E(g.active().d.name) : 'the camera'}</button>
      <button class="btn" id="up">🎒 Put back in bag</button></div>`, root => {
      const apply = () => { PS.world.rebuildDecor(); g.save(); };
      root.querySelector('#rot').onclick = () => { d.r = ((d.r || 0) + Math.PI / 4) % (Math.PI * 2); apply(); };
      root.querySelector('#mv').onclick = () => { const c = g.active() ? g.active().model.root.position : PS.world.cam.target; d.x = U.clamp(c.x + 1.6, -15, 15); d.z = U.clamp(c.z + 1.2, -15, 15); apply(); UI.closeModal(); };
      root.querySelector('#up').onclick = () => { g.state.decor.splice(i, 1); g.give(d.id); apply(); UI.closeModal(); UI.toast(`${it.icon} ${it.name} packed into your bag.`); };
    });
  };

  UI.focusPet = function (p) { if (!p) return; G().select(p.d.id); PS.world.focus(p.model.root); };

  // ---------- notifications ----------
  UI.notifications = function () {
    UI.unread = 0; const b = $('#notifBadge'); if (b) b.style.display = 'none';
    UI.modal('🔔 Recent notifications', UI.history.length ? `<ul class="notif">${UI.history.map(h => `<li><small>${h.t}</small> ${E(h.msg)}</li>`).join('')}</ul>` : '<p class="muted">Nothing yet.</p>');
  };

  // ---------- photo mode ----------
  UI.photoMode = function (on) {
    UI.photo = on === undefined ? !UI.photo : on;
    document.body.classList.toggle('photo', UI.photo); UI.closeModal(true);
    if (UI.photo) {
      const bar = document.createElement('div'); bar.id = 'photobar';
      bar.innerHTML = `<button class="btn primary" id="snap">📸 Save photo</button><button class="btn" id="fr">🖼️ Frame: ${UI._frame ? 'on' : 'off'}</button><button class="btn ghost" id="px">✖ Exit</button>`;
      document.body.appendChild(bar);
      bar.querySelector('#snap').onclick = UI.snap;
      bar.querySelector('#fr').onclick = e => { UI._frame = !UI._frame; e.target.textContent = `🖼️ Frame: ${UI._frame ? 'on' : 'off'}`; };
      bar.querySelector('#px').onclick = () => UI.photoMode(false);
    } else { const bar = $('#photobar'); if (bar) bar.remove(); }
  };
  UI.snap = function () {
    try {
      PS.world.render();
      const src = PS.world.renderer.domElement; let url = src.toDataURL('image/png');
      if (UI._frame) {
        const c = document.createElement('canvas'); c.width = src.width + 60; c.height = src.height + 140; const x = c.getContext('2d');
        x.fillStyle = '#fffaf0'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 30, 30);
        x.fillStyle = '#5a4630'; x.font = `900 ${Math.round(c.width / 40)}px 'Space Grotesk', sans-serif`; x.textAlign = 'center';
        const p = G().active(); x.fillText(`${p ? p.d.name + ' · ' : ''}Pocket Paws Island · Day ${G().state.day}`, c.width / 2, c.height - 50); url = c.toDataURL('image/png');
      }
      const a = document.createElement('a'); a.href = url; a.download = `pocket-paws-day${G().state.day}.png`; document.body.appendChild(a); a.click(); a.remove();
      const fl = document.createElement('div'); fl.className = 'flash'; document.body.appendChild(fl); setTimeout(() => fl.remove(), 400);
      PS.audio && PS.audio.sfx('click'); G().stat('photos');
    } catch (e) { UI.toast('Could not save the photo in this browser.'); }
  };

  // ---------- help ----------
  UI.help = function () {
    UI.modal('❓ How to play', `<div class="help">
      <h4>🐾 Caring</h4><p>Keep each pet's needs topped up: food, water, fun, energy, hygiene and health. Every pet has a <b>personality</b>, a <b>favorite food & toy</b> and grows from Baby → Adult → Senior. Night owls (🌙) prefer the night.</p>
      <h4>🏝️ The island</h4><p>Tap fruit trees to shake them, collect 🐚 shells on the beach, dig up the ❌ treasure each day and watch for 🌠 shooting stars at night. Weather changes daily. Tap placed decor to move, rotate or pack it away.</p>
      <h4>📈 Progress</h4><p>Finish 📋 daily tasks, unlock 🏅 badges, enter the 🏆 Pet Show once per day, and keep a login streak for bonus bells.</p>
      <h4>⌨️ Shortcuts</h4><table class="stats-t keys">
        <tr><td><kbd>Tab</kbd></td><td>Next pet</td><td><kbd>F</kbd></td><td>Feed</td></tr>
        <tr><td><kbd>W</kbd></td><td>Water</td><td><kbd>P</kbd></td><td>Play</td></tr>
        <tr><td><kbd>C</kbd></td><td>Clean</td><td><kbd>S</kbd></td><td>Store</td></tr>
        <tr><td><kbd>K</kbd></td><td>Kitchen</td><td><kbd>B</kbd></td><td>Bag</td></tr>
        <tr><td><kbd>J</kbd></td><td>Journal</td><td><kbd>T</kbd></td><td>Toggle name tags</td></tr>
        <tr><td><kbd>Z</kbd></td><td>Zoom to pet</td><td><kbd>R</kbd></td><td>Reset camera</td></tr>
        <tr><td><kbd>H</kbd></td><td>Photo mode</td><td><kbd>M</kbd></td><td>Music on/off</td></tr>
        <tr><td><kbd>E</kbd></td><td>Pet-o-pedia</td><td><kbd>+ / −</kbd></td><td>Zoom in / out</td></tr>
        <tr><td><kbd>?</kbd></td><td>This help</td><td><kbd>Esc</kbd></td><td>Pause menu / close</td></tr></table>
      <h4>🐾 Walk as your pet</h4><p>Pause (<kbd>Esc</kbd>) → pick a pet. <kbd>WASD</kbd>/arrows move · <kbd>Shift</kbd> run · <kbd>Space</kbd> jump/fly · <kbd>E</kbd> interact (shake trees, dig treasure, grab shells, drink, nuzzle friends) · <kbd>Q</kbd> call friends · <kbd>X</kbd> sit · <kbd>Z</kbd> nap · <kbd>Tab</kbd> switch pet.</p>
      <h4>🎮 Hands-on care</h4><p>Every action is something you do: hold to pour food & water, drag back to throw balls, wiggle lures, scrub-rinse-dry at bath time, brush coats, trim each paw, reward tricks at the right moment, and put vet tools on the right spot. <kbd>Space</kbd> also works for hold/tap, <kbd>Esc</kbd> stops.</p>
      <h4>🖱️ Camera</h4><p>Drag to orbit · right-drag or Shift-drag to pan · scroll / pinch to zoom · double-click a pet to zoom in.</p></div>`, null, { wide: true });
  };

  // ---------- pause menu (with walk-as-your-pet) ----------
  UI.pause = function () {
    const g = G(); if (!g.state) return;
    if (UI.photo) UI.photoMode(false);
    const W = PS.walkMode, can = W.canWalk(), cur = W.on ? W.pet : null;
    const card = p => `<button class="card item walkpet ${cur === p ? 'on' : ''}" data-walk="${p.d.id}"><div class="big">${p.sp.icon}</div><b>${E(p.d.name)}</b><small>${E(p.variant.name)}${p.sp.habitat === 'water' ? ' · swims the pond' : p.sp.body === 'bird' ? ' · can fly' : p.sp.climber ? ' · climbs trees' : ''}</small></button>`;
    UI.modal('⏸️ Paused', `<div class="pausemenu">
      <button class="btn primary wide" data-p="resume">▶️ Resume</button>
      <h4>🐾 Walk around as your pet</h4>
      ${cur ? `<button class="btn wide" data-p="stopwalk">✖ Stop walking as ${E(cur.d.name)}</button>` : ''}
      ${can ? `<p class="muted">Become one of your pets and explore the island yourself! Shake trees, dig up treasure, collect shells, drink from the pond and say hi to your other pets.</p>
        <div class="grid items walkgrid">${g.pets.map(card).join('')}</div>
        <p class="muted keys-line"><kbd>WASD</kbd> move · <kbd>Shift</kbd> run · <kbd>Space</kbd> jump/fly · <kbd>E</kbd> interact · <kbd>Q</kbd> call friends · <kbd>X</kbd> sit · <kbd>Z</kbd> nap · <kbd>Tab</kbd> switch · <kbd>Esc</kbd> pause · drag to look around</p>`
        : `<p class="muted">${g.state.mode === 'vet' ? 'Walking is available on the island (Story & Sandbox modes).' : 'Adopt a pet first to walk around as them!'}</p>`}
      <div class="pause-row">
        <button class="btn" data-p="settings">⚙️ Settings</button><button class="btn" data-p="help">❓ Help</button>
        <button class="btn" data-p="save">💾 Save</button><button class="btn ghost" data-p="menu">🏠 Main menu</button></div></div>`, root => {
      root.querySelectorAll('[data-walk]').forEach(b => b.onclick = () => { const p = g.pet(b.dataset.walk); UI.closeModal(); if (p) W.start(p); });
      root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
        const a = b.dataset.p;
        if (a === 'resume') UI.closeModal();
        if (a === 'stopwalk') { UI.closeModal(); W.stop(); }
        if (a === 'settings') UI.settings(); if (a === 'help') UI.help();
        if (a === 'save') { g.save(); UI.toast('💾 Game saved!'); }
        if (a === 'menu') { if (W.on) W.stop(true); if (PS.activity.cur) PS.activity.end(false); g.save(); UI.closeModal(true); if (PS.vetMode.own) PS.vetMode.closeOwn(); if (PS.vetMode.lobbyStop) PS.vetMode.lobbyStop(); UI.menu(); }
      });
    }, { pause: true });
    PS.audio && PS.audio.sfx('open');
  };

  // ---------- keyboard ----------
  function keys(e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Escape') {
      if (UI.photo) UI.photoMode(false);
      else if (document.querySelector('#modal-root.open')) UI.closeModal();
      else if (G().state && !$('#hud').classList.contains('hidden')) UI.pause();
      return;
    }
    const g = G(); if (!g.state || $('#hud').classList.contains('hidden')) return;
    if (document.querySelector('#modal-root.open') && e.key !== '?') return;
    if (PS.activity && PS.activity.cur) return;
    if (PS.walkMode && PS.walkMode.on && e.key.toLowerCase() === 'r') return;
    const p = g.active(), k = e.key.toLowerCase();
    const inIsland = g.state.mode !== 'vet';
    if (k === 'tab' && g.pets.length) { e.preventDefault(); const i = g.pets.indexOf(p); g.select(g.pets[(i + 1) % g.pets.length].d.id); return; }
    if (inIsland && p && ({ f: 'feed', w: 'water', p: 'play', c: 'clean' })[k]) { UI.action(p, ({ f: 'feed', w: 'water', p: 'play', c: 'clean' })[k]); return; }
    if (k === 's') UI.store(); else if (k === 'k') UI.kitchen(); else if (k === 'b') UI.bag(); else if (k === 'j') UI.journal();
    else if (k === 't') { UI.hideTags = !UI.hideTags; U.store.set('pocketpaws_tags', !UI.hideTags); UI.toast(UI.hideTags ? 'Name tags hidden' : 'Name tags shown'); }
    else if (k === 'z' && p) UI.focusPet(p); else if (k === 'r') { PS.world.cam.follow = null; PS.world.resetCamera(); }
    else if (k === 'h') UI.photoMode(); else if (k === 'm' && PS.audio) { PS.audio.setMusic(!PS.audio.music); UI.toast(PS.audio.music ? '🎵 Music on' : '🔇 Music off'); }
    else if (e.key === '?') UI.help();
  }

  const TIPS = ['Tip: each pet has a favorite food — it gives a big happiness bonus. 😍', 'Tip: shake fruit trees once a day for free apples. 🍎', 'Tip: hamsters stuff their cheeks when they eat. 🐹', 'Tip: snakes only need a meal every couple of days. 🐍',
    'Tip: buy 5 at once for a 10% bulk discount. 🛒', 'Tip: long-haired breeds need grooming more often. 🪮', 'Tip: flat-faced breeds tire quickly in the heat. 🥵', 'Tip: watch the night sky for shooting stars! 🌠',
    'Tip: the Pet Show rewards tricks and outfits. 🏆', 'Tip: press ? in game for keyboard shortcuts. ⌨️', 'Tip: tap a placed decoration to move or rotate it. 🪑', 'Tip: rainy days make pets muddy faster. 🌧️', 'Tip: in Vet Mode, a hint costs 15 points. 💡'];

  // ---------- main menu ----------
  function saveSum(m) {
    const s = U.store.get('pocketpaws_v1_' + m, null); if (!s) return '';
    if (m === 'vet') return `Day ${s.day || 1} · ⭐ best ${(s.vet && s.vet.high) || 0} · ${(s.stats && s.stats.cured) || 0} cured`;
    return `Day ${s.day || 1} · ${(s.pets || []).length} pets${m === 'sandbox' ? '' : ` · 🔔 ${s.coins || 0}`}${s.story && s.story.done ? ` · 📖 ${s.story.done.length}/${PS.SPECIES_ORDER.length}` : ''}`;
  }
  UI.menu = function () {
    UI.photoMode(false); clearInterval(UI._tipT);
    UI.showHUD(false); const el = $('#menu'); el.classList.remove('hidden');
    const card = (m, icon, title, desc, n) => `<div class="mode-card"><div class="mc-top"><span class="mc-n">0${n}</span><span class="big">${icon}</span></div><h3>${title}</h3><p>${desc}</p>
      ${G().hasSave(m) ? `<small class="savesum">${saveSum(m)}</small><div class="mc-btns"><button class="btn primary" data-start="${m}">Continue</button><button class="btn ghost" data-new="${m}">New game</button></div>` : `<div class="mc-btns"><button class="btn primary" data-new="${m}">Play</button></div>`}</div>`;
    el.innerHTML = `<div class="menu-inner">
      <div class="logo"><p class="kicker">A cozy 3D pet life sim</p><h1>Pocket Paws<br>Island</h1>
        <div class="menu-stats"><span><b>${PS.VARIANT_TOTAL}</b> breeds &amp; kinds</span><span><b>${PS.SPECIES_ORDER.length}</b> animal types</span><span><b>3</b> ways to play</span></div></div>
      <div class="modes">
        ${card('story', '📖', 'Story Mode', 'A unique 3-chapter tale for every animal — rescue a kitten, rehab a raccoon, release a fawn.', 1)}
        ${card('sandbox', '🧪', 'Sandbox', 'Unlimited bells, every animal, freeze needs, spawn tools. Pure cozy chaos.', 2)}
        ${card('vet', '🏥', 'Vet Clinic', 'Greet owners in the waiting room, take patients back, examine, diagnose and treat.', 3)}
      </div>
      <div class="menu-row"><button class="btn" id="menuPedia">📖 Pet-o-pedia</button><button class="btn" id="menuSettings">⚙️ Settings</button></div>
      <div class="menu-gfx"><span>Graphics</span>${PS.GFX_ORDER.map(id => `<button class="chipbtn ${PS.gfx.id === id ? 'on' : ''}" data-g="${id}">${PS.GFX_PRESETS[id].label}</button>`).join('')}</div>
      <p class="tipline" id="tipline">${TIPS[Math.floor(Math.random() * TIPS.length)]}</p>
      <p class="fine">Wild animals belong in the wild. In real life, contact a licensed wildlife rehabilitator.</p>
      <p class="credit">${PS.shell ? PS.shell.CREDIT : ''}</p></div>`;
    el.querySelector('#menuPedia').onclick = () => UI.pedia(PS.SPECIES_ORDER[0]);
    el.querySelector('#menuSettings').onclick = () => UI.settings();
    el.querySelectorAll('[data-start]').forEach(b => b.onclick = () => PS.startMode(b.dataset.start, false));
    el.querySelectorAll('[data-new]').forEach(b => b.onclick = () => {
      if (G().hasSave(b.dataset.new) && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Overwrite save?'; return; }
      PS.startMode(b.dataset.new, true);
    });
    el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { PS.applyPreset(b.dataset.g); UI.menu(); });
    let ti = 0; UI._tipT = setInterval(() => { const t = $('#tipline'); if (!t) return; t.textContent = TIPS[ti++ % TIPS.length]; }, 6000);
  };
  UI.hideMenu = function () { $('#menu').classList.add('hidden'); };

  // ---------- wiring ----------
  UI.init = function () {
    document.querySelectorAll('#topbar [data-ui]').forEach(b => b.onclick = () => {
      const a = b.dataset.ui;
      if (a === 'store') UI.store(); if (a === 'kitchen') UI.kitchen(); if (a === 'bag') UI.bag(); if (a === 'settings') UI.settings();
      if (a === 'sandbox') UI.sandbox(); if (a === 'menu') { if (PS.walkMode.on) PS.walkMode.stop(true); if (PS.activity.cur) PS.activity.end(false); G().save(); if (PS.vetMode.own) PS.vetMode.closeOwn(); if (PS.vetMode.lobbyStop) PS.vetMode.lobbyStop(); UI.menu(); }
      if (a === 'journal') UI.journal(); if (a === 'show') UI.petShow(); if (a === 'photo') UI.photoMode(true); if (a === 'help') UI.help(); if (a === 'notif') UI.notifications();
      if (a === 'cam') { PS.world.cam.follow = null; PS.world.resetCamera(); }
      if (a === 'pause') UI.pause();
      PS.audio && PS.audio.sfx('click');
    });
    UI.setScale = v => { UI.scale = v; U.store.set('pocketpaws_scale', v); document.documentElement.style.setProperty('--ui', v); };
    UI.setScale(U.store.get('pocketpaws_scale', window.innerWidth < 700 ? 0.9 : 1));
    UI.hideTags = !U.store.get('pocketpaws_tags', true); UI.clock24 = U.store.get('pocketpaws_24h', false);
    UI.reduceMotion = U.store.get('pocketpaws_rm', !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)); document.body.classList.toggle('rm', UI.reduceMotion);
    UI.contrast = U.store.get('pocketpaws_hc', false); document.body.classList.toggle('hc', UI.contrast);
    UI.adaptive = U.store.get('pocketpaws_adaptive', true); PS.world.cam.auto = U.store.get('pocketpaws_auto', false);
    PS.bus.on('pet:selected', () => { const p = G().active(); if (p && PS.audio) PS.audio.voice(p.d.species); });
    PS.bus.on('pet:selected', () => { UI.renderPetPanel(); UI.renderRoster(); });
    PS.bus.on('pets:changed', () => UI.renderRoster());
    PS.bus.on('coins', () => UI.renderTop());
    let n = 0;
    PS.bus.on('tick', () => { UI.updateStats(); if (++n % 4 === 0) { UI.renderRoster(); UI.renderTop(); } });
    UI._fps = U.store.get('pocketpaws_fps', false); $('#fps').style.display = UI._fps ? '' : 'none';
    window.addEventListener('keydown', keys);
    document.addEventListener('pointerdown', () => { if (PS.audio && PS.audio.music) PS.audio.startMusic(); }, { once: true });
  };
})();
