'use strict';
/* ===== v1.2 UI improvements ===== */
const PRESET_INFO = { auto: 'Detects your GPU and picks a preset.', potato: 'Half resolution, no fur or shadows. Runs on almost anything.', low: 'Light fur, hard shadows, FXAA.', medium: 'Fur, soft shadows, bloom.', high: 'Dense fur, 4× MSAA, SSAO.', ultra: '4K shadows, 36 fur shells, 16-sample SSAO.', supercomputer: '1.5× supersampling, 64 fur shells, 8× MSAA, 24-sample SSAO.', custom: 'Your own settings.' };
const HAB_NAMES = { room: '🛋️ Room', pasture: '🌾 Pasture', garden: '🌳 Garden', jungle: '🌴 Jungle', enclosure: '🏠 Enclosure', aquarium: '🐠 Aquarium', terrarium: '🦎 Terrarium', aviary: '🪶 Aviary' };
const SHORTCUTS = [['Drag / pinch', 'Orbit & zoom'], ['Click pet', 'Pet / interact'], ['Right-click pet', 'Quick-feed'], ['1–9', 'Actions'], ['Tab', 'Next pet'], ['Space', 'Pause'], ['H', 'Hide UI'], ['P', 'Screenshot'], ['C', 'Cinematic'], ['R / double-click', 'Reset camera'], ['V', 'Free camera'], ['L', 'Lights'], ['B', 'Brush mode'], ['N', 'Name labels'], ['F', 'FPS'], ['?', 'This list'], ['Esc', 'Close']];
Object.assign(UI.prototype, {
  confetti() { if (this.g.data.settings.reducedMotion) return; for (let i = 0; i < 18; i++) { const e = document.createElement('div'); e.className = 'confetti'; e.textContent = pick(['🎉', '🎊', '✨', '⭐', '🎈']); e.style.left = rand(20, 80) + 'vw'; e.style.animationDelay = rand(0, 0.5) + 's'; document.body.appendChild(e); setTimeout(() => e.remove(), 2600); } },
  saved() { const el = $('#saved'); if (!el) return; el.classList.remove('hidden'); el.style.opacity = '1'; clearTimeout(this._svT); this._svT = setTimeout(() => { el.style.opacity = '0'; }, 1200); },
  renderSwitcher() { const g = this.g, S = g.state, el = $('#switcher'); if (!S || g.mode === 'vet' || S.pets.length < 2 || document.body.classList.contains('photo')) { el.classList.add('hidden'); return; } el.innerHTML = S.pets.map(p => `<button class="${p.id === S.active ? 'on' : ''}" data-a="switchPet" data-v="${p.id}" title="${esc(p.name)}">${SPECIES_BY_ID[p.sp].emoji}<span>${esc(p.name)}</span>${p.illness ? '<b class="badge">!</b>' : ''}</button>`).join(''); el.classList.remove('hidden'); },
  labels() {
    const g = this.g, el = $('#namelabel'); const sc = g.scene; if (!g.data.settings.labels || !sc || !sc.pet || !sc.pet.name || document.body.classList.contains('photo')) { el.classList.add('hidden'); return; }
    const rig = sc.rig; rig.root.updateWorld(null); const hp = (rig.head || rig.body).worldPos(); hp[1] += rig.dims.height * 0.45 * (rig.root.scl[0] || 1); const s = g.R.project(hp); if (!s) { el.classList.add('hidden'); return; }
    el.style.left = s[0] + 'px'; el.style.top = s[1] + 'px'; el.textContent = `${sc.pet.name} ${moodEmoji(petMood(sc.pet), sc.pet)}`; el.classList.remove('hidden');
  },
});
/* frame hook: labels, switcher, paused overlay, trends */
const _frame = UI.prototype.frame;
UI.prototype.frame = function (dt) {
  _frame.call(this, dt); this.labels(); const g = this.g;
  $('#pausedov').classList.toggle('hidden', !(g.state && g.paused && g.mode !== 'vet'));
  this._swT = (this._swT || 0) + dt; if (this._swT > 1) { this._swT = 0; this.renderSwitcher(); const p = g.activePet(); if (p) { this._prevNeeds = this._curNeeds; this._curNeeds = Object.assign({}, p.needs); } }
};
/* top bar: season, keeper title, speed tooltips */
const _renderTop = UI.prototype.renderTop;
UI.prototype.renderTop = function () {
  _renderTop.call(this); const g = this.g, S = g.state; if (!S) return;
  const lvl = keeperLevel(g.data.keeperXP); const brand = $('#top .brand'); if (brand) { brand.title = `Keeper level ${lvl}: ${KEEPER_TITLES[lvl - 1]} (${g.data.keeperXP || 0} XP)`; brand.insertAdjacentHTML('afterend', `<span class="chip" title="${esc(brand.title)}">🎖️ ${lvl} ${KEEPER_TITLES[lvl - 1]}</span>`); }
  const cl = $('#clock'); if (cl && g.mode !== 'vet') { const se = seasonOf(S.day); cl.insertAdjacentHTML('afterend', `<span class="chip" id="season" title="Seasons change every 7 days">${se[0]} ${se[1]}</span>`); }
  document.querySelectorAll('#top .speed button').forEach(b => b.title = b.dataset.v === '0' ? 'Pause (Space)' : `${b.dataset.v}× speed: 1 game day ≈ ${Math.round((g.data.settings.dayLen || 24) / +b.dataset.v)} real minutes`);
  if (g.mode !== 'vet') document.querySelector('#top [data-a="lights"]').insertAdjacentHTML('beforebegin', `<button title="Brush mode (B): drag over your pet to groom" class="${g.brushMode ? 'on' : ''}" data-a="brush">🪮</button>`);
};
/* pet card: trends, time-to-empty, compact mode, reroll */
const _renderHUD = UI.prototype.renderHUD;
UI.prototype.renderHUD = function () {
  _renderHUD.call(this); const g = this.g; if (!g.state || g.mode === 'vet') return; const p = g.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp];
  const d = g.state.diffOverride || difficultyOf(p.sp, p.vi); const dm = DIFF_MULT[d - 1]; const tm = (TRAITS[p.trait] && TRAITS[p.trait].mul) || {};
  document.querySelectorAll('#petcard .bar').forEach(bar => { const lab = bar.children[1] && bar.children[1].textContent; const k = Object.keys(NEED_LABEL).find(kk => NEED_LABEL[kk] === lab) || (lab === 'Water' ? 'hygiene' : null); if (!k || k === 'health') return;
    const rate = BASE_DECAY[k] * (sp.needs[k] || 0) * dm * (tm[k] || 1); const hrs = rate > 0 ? p.needs[k] / rate : Infinity; bar.title += ` · ${hrs === Infinity ? 'stable' : 'empty in ~' + (hrs < 1 ? Math.round(hrs * 60) + ' game-min' : hrs.toFixed(1) + ' game-h')}`;
    if (this._prevNeeds && this._curNeeds) { const dlt = this._curNeeds[k] - this._prevNeeds[k]; const v = bar.querySelector('.v'); if (v && Math.abs(dlt) > 0.05) v.innerHTML = `${v.textContent}<span class="${dlt > 0 ? 'ok' : 'nok'}">${dlt > 0 ? '▲' : '▼'}</span>`; } });
  if (g.data.settings.compact) document.querySelectorAll('#petcard .sec').forEach(s => { if (!s.querySelector('h4') || !/Daily|Ch\./.test(s.querySelector('h4').textContent)) s.style.display = 'none'; });
  const dg = [...document.querySelectorAll('#petcard .sec h4')].find(h => h.textContent.includes('Daily goals')); if (dg && g.state.daily && g.state.daily.rerolled !== g.state.day) dg.insertAdjacentHTML('beforeend', ' <button class="ghost mini" data-a="reroll" title="Reroll daily goals (20 🪙, once a day)">🔄</button>');
};
/* actions: brush */
const _renderActions = UI.prototype.renderActions;
UI.prototype.renderActions = function () { _renderActions.call(this); };
/* toast: click to dismiss + bad sound */
const _toast = UI.prototype.toast;
UI.prototype.toast = function (text, kind = '') { _toast.call(this, text, kind); const t = $('#toasts').lastChild; if (t) { t.style.pointerEvents = 'auto'; t.style.cursor = 'pointer'; t.onclick = () => t.remove(); } if (kind === 'bad' && this.g.data.settings.sound) { AudioFX.init(this.g); AudioFX.tone(330, 220, 0.18, 'square', 0.03); AudioFX.tone(220, 160, 0.25, 'square', 0.03, 0.18); } };
/* vet panel: stress, calm, queue, satisfaction */
const _renderVet = UI.prototype.renderVet;
UI.prototype.renderVet = function () {
  _renderVet.call(this); const g = this.g, S = g.state, V = S.vet, P = V.patient; if (!P) return;
  const st = Math.round(P.stress || 0); const vp = $('#vetpanel');
  vp.insertAdjacentHTML('beforeend', `<div class="sec"><h4>😰 Patient stress</h4><div class="bar"><span>😰</span><span>Stress</span><div class="tr"><div class="fl" style="width:${st}%;background:${barColor(100 - st)}"></div></div><span class="v">${st}</span></div>${P.phase === 'exam' ? `<button style="margin-top:6px" data-a="calm">🍬 Calming treat (5 🪙)</button>` : ''}</div>
    <div class="sec"><h4>🪑 Waiting room</h4>${(V.queue || []).map(q => `<span class="tag n" style="margin-right:4px">${SPECIES_BY_ID[q.sp] ? SPECIES_BY_ID[q.sp].emoji + ' ' + esc(SPECIES_BY_ID[q.sp].variants[q.vi] ? SPECIES_BY_ID[q.sp].variants[q.vi].name : '') : ''}</span>`).join('') || '<span class="pc-sub">Empty</span>'}</div>
    <div class="pc-sub" style="margin-top:6px">Level: ${({ intern: 'Intern (4 options)', resident: 'Resident (6 options)', specialist: 'Specialist (8 options)' })[V.level || 'resident']}${V.spec ? ' · Specialty: ' + esc(V.spec) : ''}${S.owned.up_assist ? ' · 🧑‍⚕️ nurse' : ''}</div>`);
};
/* new drawers */
Object.assign(UI.prototype.renderers, {
  album(g) { const al = g.data.album || []; return ['🖼️ Photo album', al.length ? `<div class="items">${al.map((a, i) => `<div class="item"><img src="${a.img}" style="width:100%;"><div class="pc-sub">${esc(a.name)} · ${new Date(a.at).toLocaleString()}</div><button data-a="albumDel" data-v="${i}">🗑️</button></div>`).join('')}</div>` : '<p class="pc-sub">Take screenshots with 📸 or P. The last 12 are kept here.</p>']; },
  shortcuts() { return ['⌨️ Shortcuts', `<div class="kv">${SHORTCUTS.map(([k, v]) => `<b>${esc(k)}</b><span>${esc(v)}</span>`).join('')}</div>`]; },
  stats(g) { const d = g.data; const t = d.playTime || 0; const lvl = keeperLevel(d.keeperXP); const gs = d.gstats || {};
    return ['📊 Keeper stats', `<div class="kv"><b>Keeper level</b><span>${lvl} — ${KEEPER_TITLES[lvl - 1]}</span><b>XP</b><span>${d.keeperXP || 0} (next level at ${Math.pow(lvl, 2) * 25})</span><b>Play time</b><span>${Math.floor(t / 3600)} h ${Math.floor(t / 60) % 60} min</span><b>Meals served</b><span>${gs.feed || 0}</span><b>Play sessions</b><span>${gs.play || 0}</span><b>Recipes cooked</b><span>${gs.cook || 0}</span><b>Items bought</b><span>${gs.buy || 0}</span><b>Patients treated</b><span>${gs.vetTreated || 0}</span><b>Illnesses cured</b><span>${gs.cured || 0}</span><b>Achievements</b><span>${Object.keys(d.ach || {}).length}/${ACHIEVEMENTS.length}</span><b>Breeds viewed</b><span>${(d.seen || []).length}</span><b>Stories finished</b><span>${Object.keys(d.completed || {}).length}</span></div>`]; },
});
const _rP = UI.prototype.renderers.petpedia; UI.prototype.renderers.petpedia = function (g) {
  const q = (this.ppQ || '').toLowerCase(); let [t, b] = _rP.call(this, g);
  let head = `<input class="search" placeholder="🔍 Search all ${speciesList(g.edition).reduce((a, s) => a + s.variants.length, 0)} animals…" data-in="ppQ" value="${esc(this.ppQ || '')}" style="width:100%;margin-bottom:8px">`;
  if (q) { const hits = []; for (const sp of speciesList(g.edition)) sp.variants.forEach((v, i) => { if (v.name.toLowerCase().includes(q) || sp.name.toLowerCase().includes(q)) hits.push([sp, v, i]); }); return [t, head + `<p class="pc-sub">${hits.length} results</p><div class="items">${hits.slice(0, 60).map(([sp, v, i]) => `<div class="item"><div class="t"><span class="e">${sp.emoji}</span><span>${esc(v.name)}</span></div><div class="stars d${difficultyOf(sp.id, i)}">${stars(difficultyOf(sp.id, i))}</div><button data-a="ppSp" data-v="${sp.id}">Open ${esc(sp.name)}</button></div>`).join('')}</div>`]; }
  const cmp = this.ppCmp; const list = speciesList(g.edition);
  head += `<div style="display:flex;gap:6px;align-items:center;margin-bottom:8px"><span class="pc-sub">Compare with</span><select data-in="ppCmp"><option value="">—</option>${list.map(s => `<option value="${s.id}" ${cmp === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>`;
  if (cmp && SPECIES_BY_ID[cmp]) { const a = SPECIES_BY_ID[this.ppSp || list[0].id], c = SPECIES_BY_ID[cmp]; const row = (l, f) => `<b>${l}</b><span>${esc(f(a))}</span><span>${esc(f(c))}</span>`; head += `<div class="recipe"><div style="display:grid;grid-template-columns:110px 1fr 1fr;gap:4px 8px;font-size:13px"><b></b><b>${a.emoji} ${esc(a.name)}</b><b>${c.emoji} ${esc(c.name)}</b>${row('Difficulty', s => '★'.repeat(s.diff))}${row('Lifespan', s => s.life)}${row('Diet', s => s.diet.join(', '))}${row('Temp', s => s.temp ? s.temp.join('–') + ' °C' : '—')}${row('Habitat', s => s.env)}${row('Activity', s => s.nocturnal ? 'nocturnal' : 'diurnal')}${row('Breeds', s => String(s.variants.length))}</div></div>`; }
  return [t, head + b];
};
const _rAch = UI.prototype.renderers.achievements; UI.prototype.renderers.achievements = function (g) { const [t, b] = _rAch.call(this, g); return [t, `<div style="display:flex;gap:6px;margin-bottom:8px"><button data-a="drawer" data-v="stats">📊 Keeper stats</button><button data-a="drawer" data-v="album">🖼️ Photo album</button></div>` + b]; };
const _rLog = UI.prototype.renderers.log; UI.prototype.renderers.log = function (g) { const f = this.logF || 'all'; const save = this.logList; this.logList = (save || []).filter(e => f === 'all' || e.k === f); const [t, b] = _rLog.call(this, g); this.logList = save; return [t, `<div class="tabs">${[['all', 'All'], ['good', '✅ Good'], ['warn', '⚠️ Warnings'], ['bad', '❗ Problems']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-a="logF" data-v="${k}">${l}</button>`).join('')}</div>` + b]; };
const _rCase = UI.prototype.renderers.casebook; UI.prototype.renderers.casebook = function (g) {
  const [t, b] = _rCase.call(this, g); const miss = g.data.caseMiss || {}; const V = g.state && g.state.vet; const hist = (V && V.history) || [];
  let top = `<div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap"><button class="pri" data-a="quiz">🧠 Practice quiz (+10 🪙)</button></div>`;
  if (hist.length) top += `<div class="sec"><h4>Recent cases</h4>${hist.map(h => `<div class="hab"><span>${SPECIES_BY_ID[h.sp] ? SPECIES_BY_ID[h.sp].emoji : ''} ${esc(h.name)} — ${esc(COND_BY_ID[h.cond] ? COND_BY_ID[h.cond].name : h.cond)}</span><span class="${h.ok ? 'ok' : 'nok'}">${h.ok ? '✓' : '✗'} ${'⭐'.repeat(h.sat || 0)} ${h.pay}🪙</span></div>`).join('')}</div>`;
  const missed = Object.entries(miss); if (missed.length) top += `<div class="sec"><h4>Most-missed diagnoses</h4>${missed.sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id, n]) => `<div class="hab"><span>${esc(COND_BY_ID[id] ? COND_BY_ID[id].name : id)}</span><span class="nok">missed ×${n}</span></div>`).join('')}</div>`;
  return [t, top + b];
};
const _rStore2 = UI.prototype.renderers.store; UI.prototype.renderers.store = function (g, p, sp, v) {
  let [t, b] = _rStore2.call(this, g, p, sp, v); if (g.mode === 'sandbox' || !g.state) return [t, b];
  const cat = SALE_CATS[Math.floor((g.state.day - 1) / 7) % SALE_CATS.length]; b = `<div class="note-box">🏷️ This week's sale: <b>25% off ${cat === 'grocery' ? 'groceries' : cat}</b> · 🎟️ Loyalty stamps ${g.state.stamps || 0}/10</div>` + b;
  return [t, b];
};
const _itemGrid = UI.prototype.itemGrid; UI.prototype.itemGrid = function (g, list, p, sp, v) {
  const parts = _itemGrid.call(this, g, list, p, sp, v).split('<div class="item">');
  for (let i = 1; i < parts.length; i++) { const it = list[i - 1]; if (!it) continue; let c = parts[i]; const sale = g.salePrice ? g.salePrice(it) : it.price;
    if (g.mode !== 'sandbox' && sale !== it.price) c = c.replace(`<span>${it.price} 🪙</span>`, `<span><s class="pc-sub">${it.price}</s> <b class="ok">${sale} 🪙</b> <span class="tag w">SALE</span></span>`);
    if (it.nut) c = c.replace('</div><div class="d">', `</div><div><span class="tag n" title="Hunger restored / fun / health">+${it.nut}🍖 +${it.fun || 0}🎾${it.hp ? ' ' + (it.hp > 0 ? '+' : '') + it.hp + '❤️' : ''}</span></div><div class="d">`);
    parts[i] = c; }
  return parts.join('<div class="item">').replace(/<span class="tag">✓ /g, '<span class="tag" title="Suits this animal\'s diet or species">✓ ').replace(/<span class="tag w">☠ toxic<\/span>/g, '<span class="tag w" title="Poisonous to this species — never feed!">☠ toxic</span>').replace(/<span class="tag n">not suitable<\/span>/g, '<span class="tag n" title="Wrong diet — your pet will refuse it">not suitable</span>');
};
const _rInv2 = UI.prototype.renderers.inventory; UI.prototype.renderers.inventory = function (g, p) { const [t, b] = _rInv2.call(this, g, p); return [t, b.replace(/<span class="tag n">×(\d+)<\/span>/g, '<span class="tag n">×$1</span>').replace(/data-a="(use|feedItem)" data-v="([^"]+)">([^<]+)<\/button>/g, 'data-a="$1" data-v="$2">$3</button> <button class="ghost mini" data-a="sell" data-v="$2" title="Sell one for 50%">💱</button>')]; };
UI.prototype.renderers.kitchen = function (g, p, sp) {
  const S = g.state; const favs = g.data.favRecipes || []; const canCook = r => g.mode === 'sandbox' || r.ing.every(([id, q]) => (S.inv[id] || 0) >= q);
  const mine = sp ? RECIPES.filter(r => r.for.includes(sp.id)) : []; let list = this.kitchenAll || !mine.length ? RECIPES.slice() : mine; if (this.kCan) list = list.filter(canCook); list.sort((a, b) => (favs.includes(b.id) ? 1 : 0) - (favs.includes(a.id) ? 1 : 0));
  let body = sp ? `<div class="note-box">🚫 <b>Never feed ${esc(sp.name.toLowerCase())}:</b> ${toxicListFor(sp).map(esc).join(' · ')}</div>` : '';
  body += `<div class="tabs"><button class="${!this.kitchenAll ? 'on' : ''}" data-a="kAll" data-v="0">For ${p ? esc(p.name) : 'my pet'} (${mine.length})</button><button class="${this.kitchenAll ? 'on' : ''}" data-a="kAll" data-v="1">All (${RECIPES.length})</button><button class="${this.kCan ? 'on' : ''}" data-a="kCan">✅ Can cook now</button></div>`;
  body += list.map(r => { const miss = r.ing.filter(([id, q]) => (S.inv[id] || 0) < q); const cost = miss.reduce((a, [id, q]) => a + g.salePrice(ITEM_BY_ID[id]) * (q - (S.inv[id] || 0)), 0); const ok = canCook(r);
    return `<div class="recipe"><h3><button class="ghost mini" data-a="favR" data-v="${r.id}" title="Favourite">${favs.includes(r.id) ? '★' : '☆'}</button> 🍲 ${esc(r.name)}</h3><div class="pc-sub">For: ${r.for.map(id => SPECIES_BY_ID[id] ? SPECIES_BY_ID[id].emoji + ' ' + esc(SPECIES_BY_ID[id].name) : id).join(', ')} · +${r.nut} food · +${r.fun} fun · +${r.hp} health · also hydrates</div>
      <div class="ing">${r.ing.map(([id, q]) => `<span class="${(S.inv[id] || 0) < q && g.mode !== 'sandbox' ? 'miss' : ''}">${ITEM_BY_ID[id].emoji} ${esc(ITEM_BY_ID[id].name)} ×${q} <small>(${S.inv[id] || 0})</small></span>`).join('')}</div>
      <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="note">⚠️ ${esc(r.note)}</div>
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${miss.length && g.mode !== 'sandbox' ? `<button data-a="buyIng" data-v="${r.id}">Buy missing (${cost} 🪙)</button>` : ''}<button class="pri" data-a="cook" data-v="${r.id}" ${ok ? '' : 'disabled'}>Cook ×2</button><button data-a="cook4" data-v="${r.id}" ${ok && (g.mode === 'sandbox' || r.ing.every(([id, q]) => (S.inv[id] || 0) >= q * 2)) ? '' : 'disabled'}>Cook ×4</button></div></div>`; }).join('') || '<p class="pc-sub">Nothing you can cook right now — buy ingredients in the store.</p>';
  return ['👩‍🍳 Kitchen', body + `<p class="pc-sub">Recipes are educational. Long-term home-made diets should be formulated with a veterinarian.</p>`];
};
const _rHab2 = UI.prototype.renderers.habitat; UI.prototype.renderers.habitat = function (g, p, sp, v) {
  let [t, b] = _rHab2.call(this, g, p, sp, v); const S = g.state; const hab = habitatFor(sp, v); const env = sp.env;
  const meter = (lo, hi, val, min, max) => { const pc = x => clamp((x - min) / (max - min) * 100, 0, 100); return `<div class="meter"><div class="rng" style="left:${pc(lo)}%;width:${pc(hi) - pc(lo)}%"></div><div class="cur" style="left:${pc(val)}%"></div></div>`; };
  if (hab.temp) b = b.replace('<div class="sec"><h4>Status</h4>', `<div class="sec"><h4>Temperature vs ideal</h4>${meter(hab.temp[0], hab.temp[1], p.habitat.temp, -5, 45)}${hab.humidity ? '<h4 style="margin-top:6px">Humidity vs ideal</h4>' + meter(hab.humidity[0], hab.humidity[1], p.habitat.humidity, 0, 100) : ''}</div><div class="sec"><h4>Status</h4>`);
  if (OUTDOOR_ENVS.includes(env)) { const se = seasonOf(S.day); b = `<div class="note-box">${se[0]} ${se[1]} · outdoor temperature around ${tempStr(g, se[2])}. Outdoor habitats drift toward the weather unless you have a heater/chiller.${S.raining ? ' 🌧️ Rain today.' : ''}</div>` + b; }
  const opts = env === 'room' || env === 'aviary' ? ['wall', 'floor', 'rug'] : env === 'aquarium' ? ['gravel', 'light'] : env === 'terrarium' ? ['substrate'] : [];
  const lbl = { wall: 'Wallpaper', floor: 'Floor', rug: 'Rug', gravel: 'Substrate', light: 'Light colour', substrate: 'Substrate' }; const dc = S.decor || {};
  if (opts.length) b += `<div class="sec"><h4>🎨 Decor ${g.mode === 'sandbox' ? '' : '(25 🪙 per change)'}</h4>${opts.map(k => `<div style="margin:4px 0"><span class="pc-sub">${lbl[k]}:</span> ${DECOR[k].map(o => `<button class="mini ${(dc[k] || DECOR[k][0]) === o ? 'on' : ''}" data-a="decor" data-v="${k}:${o}">${o}</button>`).join(' ')}</div>`).join('')}</div>`;
  if (g.mode === 'story') b += `<div class="sec"><h4>Care difficulty</h4>${['gentle', 'normal', 'hardcore'].map(k => `<button class="mini ${(S.decayPreset || 'normal') === k ? 'on' : ''}" data-a="decayP" data-v="${k}">${{ gentle: '🌱 Gentle', normal: '⚖️ Normal', hardcore: '🔥 Hardcore' }[k]}</button>`).join(' ')}</div>`;
  return [t, b];
};
const _rVet2 = UI.prototype.renderers.vet; UI.prototype.renderers.vet = function (g, p, sp) { const [t, b] = _rVet2.call(this, g, p, sp); if (g.mode !== 'story') return [t, b]; const S = g.state; return [t, `<div class="note-box">🛡️ Pet insurance: ${S.insured ? '<b>active</b>, so vet bills are halved (40 🪙 a week).' : `not insured. <button class="mini" data-a="insure">Buy cover (40 🪙/week)</button>`}</div>` + b]; };
const _rSb2 = UI.prototype.renderers.sandbox; UI.prototype.renderers.sandbox = function (g) { const [t, b] = _rSb2.call(this, g); return [t, b.replace('<span>Stock every food</span>', `<span>Auto-care (feeds, waters & cleans)</span><button data-a="sbAuto">${g.state.autoCare ? 'On' : 'Off'}</button><span>Stock every food</span>`)]; };
const _rPets2 = UI.prototype.renderers.pets; UI.prototype.renderers.pets = function (g) { const [t, b] = _rPets2.call(this, g); return [t, b + `<div style="margin-top:8px;display:flex;gap:6px"><button data-a="idcard">🪪 Save ID card of active pet</button><button data-a="drawer" data-v="album">🖼️ Album</button></div>`]; };
const _rSet2 = UI.prototype.renderers.settings; UI.prototype.renderers.settings = function (g) {
  let [t, b] = _rSet2.call(this, g); const s = g.data.settings;
  b = b.replace(/<button class="([^"]*)" data-a="preset" data-v="(\w+)">/g, (m, c, k) => `<button class="${c}" data-a="preset" data-v="${k}" title="${esc(PRESET_INFO[k] || '')}">`);
  const tg = (k, label) => `<span>${label}</span><button data-a="toggleSet" data-v="${k}">${s[k] ? 'On' : 'Off'}</button>`;
  const sel = (k, opts, def) => `<select data-in="setSelAny" data-k="${k}">${opts.map(([v, l]) => `<option value="${v}" ${String(s[k] ?? def) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  const extra = `<div class="sec"><h4>Gameplay & interface</h4><div class="settings-grid"><span>Day length</span>${sel('dayLen', [[12, '12 min / day'], [24, '24 min / day'], [48, '48 min / day'], [96, '96 min / day']], 24)}<span>Rain chance</span>${sel('rainChance', [[0, 'Never'], [0.15, 'Rare'], [0.3, 'Normal'], [0.6, 'Often']], 0.3)}<span>Random events</span>${sel('eventFreq', [[0, 'Off'], [0.5, 'Rare'], [1, 'Normal'], [2, 'Frequent']], 1)}${tg('labels', 'Name labels (N)')}${tg('compact', 'Compact pet card')}${tg('light', 'Light theme')}${tg('music', 'Ambient music')}</div></div>`;
  return [t, b.replace('<div class="sec"><h4>Saves</h4>', extra + '<div class="sec"><h4>Saves</h4>')];
};
/* picker: NEW badges, habitat filter, favourites */
const _renderPicker = UI.prototype.renderPicker;
UI.prototype.renderPicker = function (reload) {
  const k = this.pk; const g = this.g; const favs = g.data.favBreeds || [];
  if (k.hab) { const ok = speciesList(g.edition).filter(s => s.env === k.hab); if (ok.length && !ok.find(s => s.id === k.sp)) { k.sp = ok[0].id; k.vi = 0; reload = true; } }
  _renderPicker.call(this, reload);
  document.querySelectorAll('#picker .pk-col:first-child .sp-btn').forEach(btn => { const sp = SPECIES_BY_ID[btn.dataset.v]; if (!sp) return; if (k.hab && sp.env !== k.hab) btn.style.display = 'none'; if (sp.isNew) btn.querySelector('.n').insertAdjacentHTML('beforeend', ' <span class="tag w">NEW</span>'); });
  const first = $('#picker .pk-col:first-child h2'); if (first) first.insertAdjacentHTML('afterend', `<select data-in="pkHab" style="width:100%"><option value="">All habitats</option>${Object.entries(HAB_NAMES).map(([e, l]) => `<option value="${e}" ${k.hab === e ? 'selected' : ''}>${l}</option>`).join('')}</select><button class="${k.favOnly ? 'pri' : ''}" data-a="pkFavOnly">♥ Favourites (${favs.length})</button>`);
  document.querySelectorAll('#picker .pk-col:last-child .sp-btn[data-a="pkVar"]').forEach(btn => { const id = k.sp + ':' + btn.dataset.v; if (k.favOnly && !favs.includes(id)) btn.style.display = 'none'; btn.insertAdjacentHTML('beforeend', `<span class="fav ${favs.includes(id) ? 'on' : ''}" data-a="pkFav" data-v="${id}" title="Favourite">${favs.includes(id) ? '♥' : '♡'}</span>`); });
};
/* title counts by category */
const _showTitle = UI.prototype.showTitle;
UI.prototype.showTitle = function () { _showTitle.call(this); const list = speciesList(this.g.edition); const cats = [['🐒 Primates', s => s.groups.includes('primate')], ['🐹 Small mammals', s => s.groups.includes('rodent') || s.groups.includes('lagomorph') || ['hedgehog', 'glider'].includes(s.id)], ['🦊 Carnivores', s => s.groups.includes('carnivoran')], ['🦎 Reptiles & amphibians', s => s.groups.includes('reptile') || s.groups.includes('amphibian')], ['🐦 Birds & fish', s => s.kind === 'bird' || s.kind === 'fish'], ['🦌 Hoofed & pouched', s => s.groups.includes('ungulate') || s.groups.includes('marsupial')]];
  const sub = $('#title .subtitle'); if (sub) sub.insertAdjacentHTML('afterend', `<div class="pc-sub" style="margin:-8px 0 14px">${cats.map(([l, f]) => `${l} ${list.filter(f).reduce((a, s) => a + s.variants.length, 0)}`).join(' · ')} · <span class="tag w">NEW</span> 100 animals incl. apes & monkeys</div>`); };
/* keys */
const _key12 = UI.prototype.key;
UI.prototype.key = function (e) {
  const g = this.g, k = e.key;
  if (k === '?') { this.openDrawer('shortcuts'); return; }
  if (k === 'Tab' && g.state && g.mode !== 'vet' && g.state.pets.length > 1) { e.preventDefault && e.preventDefault(); const S = g.state; const i = S.pets.findIndex(p => p.id === S.active); this.A.switchPet.call(this, S.pets[(i + 1) % S.pets.length].id); return; }
  if ((k === 'b' || k === 'B') && g.state && g.mode !== 'vet') { this.A.brush.call(this); return; }
  if (k === 'n' || k === 'N') { g.data.settings.labels = !g.data.settings.labels; return; }
  _key12.call(this, e);
};
/* actions */
Object.assign(UI.prototype.A, {
  brush() { const g = this.g; g.brushMode = !g.brushMode; document.body.classList.toggle('brushing', g.brushMode); this.toast(g.brushMode ? '🪮 Brush mode: drag over your pet to groom it (B to exit)' : 'Brush mode off'); this.renderTop(); },
  reroll() { this.g.rerollDaily(); this.renderHUD(); this.renderTop(); },
  calm() { this.g.calmPatient(); this.renderVet(); this.renderTop(); },
  quiz() { const q = this.g.vetQuiz(); if (!q) return; this._quiz = q; const f = Object.entries(q.c.f).slice(0, 2).map(([k, v]) => `<div class="find"><b>${esc((EXAMS.find(e => e.id === k) || { name: k }).name)}:</b> ${esc(v)}</div>`).join(''); this.modal(`<h2>🧠 Which condition is this?</h2>${f}${q.opts.map(o => `<button class="choice" data-a="quizAns" data-v="${o.id}">${esc(o.name)}</button>`).join('')}`); },
  quizAns(id) { const q = this._quiz; const ok = id === q.c.id; if (ok && this.g.state) this.g.state.coins += 10; this.modal(`<h2>${ok ? '✅ Correct!' : '❌ Not quite'}</h2><p>It was <b>${esc(q.c.name)}</b>. Treatment: ${esc(q.c.tx)}.</p>${ok && this.g.state ? '<p>+10 🪙</p>' : ''}<button class="pri" data-a="quiz">Next question</button> <button data-a="closeModal">Done</button>`); },
  logF(k) { this.logF = k; this.renderDrawer(); },
  albumDel(i) { (this.g.data.album || []).splice(+i, 1); this.g.save(); this.renderDrawer(); },
  idcard() { this.g.wantCard = true; },
  sell(id) { this.g.sell(id); this.renderDrawer(); this.renderTop(); },
  cook4(rid) { if (this.g.cook(rid)) this.g.cook(rid); this.renderDrawer(); },
  kCan() { this.kCan = !this.kCan; this.renderDrawer(); },
  favR(id) { const f = this.g.data.favRecipes = this.g.data.favRecipes || []; const i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else f.push(id); this.g.save(); this.renderDrawer(); },
  decor(v) { const [k, o] = v.split(':'); const g = this.g, S = g.state; S.decor = S.decor || {}; if ((S.decor[k] || DECOR[k][0]) === o) return; if (g.mode !== 'sandbox') { if (S.coins < 25) { this.toast('Decor changes cost 25 🪙', 'warn'); return; } S.coins -= 25; } S.decor[k] = o; g.save(); this.busy(() => { g.loadScene({ kind: 'pet' }, true); this.renderDrawer(); }, 'Redecorating…'); },
  decayP(k) { this.g.state.decayPreset = k; this.g.save(); this.renderDrawer(); this.toast('Care difficulty: ' + k); },
  insure() { const S = this.g.state; if (S.coins < 40) { this.toast('Insurance costs 40 🪙 a week', 'warn'); return; } S.coins -= 40; S.insured = true; this.g.save(); this.renderDrawer(); this.toast('🛡️ Your pets are insured: vet bills are halved.', 'good'); },
  sbAuto() { this.g.state.autoCare = !this.g.state.autoCare; this.renderDrawer(); },
  pkFav(id) { const f = this.g.data.favBreeds = this.g.data.favBreeds || []; const i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else f.push(id); this.g.save(); this.renderPicker(false); },
  pkFavOnly() { this.pk.favOnly = !this.pk.favOnly; this.renderPicker(false); },
});
const _toggleSet2 = UI.prototype.A.toggleSet; UI.prototype.A.toggleSet = function (k) { _toggleSet2.call(this, k); if (k === 'light') document.body.classList.toggle('light', !!this.g.data.settings.light); if (k === 'compact') this.renderHUD(); };
const _vetNextBase = UI.prototype.A.vetNext;
UI.prototype.A.vetNext = function () { const S = this.g.state, V = S.vet; if ((V.shift || 0) >= 6) { const rent = 120; S.coins = Math.max(0, S.coins - rent); const earn = V.shiftEarn || 0; this.toast(`🏥 Clinic running costs: −${rent} 🪙 · profit today ${earn - rent} 🪙`, earn - rent >= 0 ? 'good' : 'warn'); } return _vetNextBase.call(this); };
const _vetPickTx2 = UI.prototype.A.vetPickTx; UI.prototype.A.vetPickTx = function (i) { _vetPickTx2.call(this, i); const V = this.g.state.vet; const h = V.history && V.history[0]; if (h) { const m = $('#modal .kv'); if (m) m.insertAdjacentHTML('beforeend', `<b>Owner rating</b><span>${'⭐'.repeat(h.sat)}${'☆'.repeat(5 - h.sat)}</span>`); } if (h && h.ok) this.confetti(); };
const _menu = UI.prototype.A.menu; UI.prototype.A.menu = function () { _menu.call(this); const box = $('#modal .glass > div'); if (box) box.insertAdjacentHTML('beforeend', `<button data-a="drawer" data-v="stats">📊 Keeper stats</button><button data-a="drawer" data-v="album">🖼️ Photo album</button><button data-a="drawer" data-v="shortcuts">⌨️ Shortcuts (?)</button>${this.g.mode === 'vet' ? `<div class="sec"><h4>Vet career</h4>${['intern', 'resident', 'specialist'].map(l => `<button class="mini ${(this.g.state.vet.level || 'resident') === l ? 'on' : ''}" data-a="vetLevel" data-v="${l}">${l}</button>`).join(' ')}<div style="margin-top:6px"><span class="pc-sub">Specialty:</span> ${[['', 'General'], ['primate', '🐒 Primates'], ['reptile', '🦎 Reptiles'], ['bird', '🐦 Birds'], ['fish', '🐠 Aquatics'], ['rodent', '🐹 Small mammals'], ['carnivoran', '🦊 Carnivores']].map(([v, l]) => `<button class="mini ${(this.g.state.vet.spec || '') === v ? 'on' : ''}" data-a="vetSpec" data-v="${v}">${l}</button>`).join(' ')}</div></div>` : ''}`); };
Object.assign(UI.prototype.A, { vetLevel(l) { this.g.state.vet.level = l; this.g.save(); this.A.menu.call(this); }, vetSpec(sv) { this.g.state.vet.spec = sv || null; this.g.save(); this.A.menu.call(this); this.toast(sv ? `Specialising in ${sv}: more of those patients, +25% pay for them.` : 'General practice'); } });
Object.assign(UI.prototype.IN, {
  ppQ(v) { this.ppQ = v; const el = document.activeElement; const pos = el.selectionStart; this.renderDrawer(); const inp = $('#drawer .search'); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); } },
  ppCmp(v) { this.ppCmp = v; this.renderDrawer(); },
  pkHab(v) { this.pk.hab = v || null; this.renderPicker(true); },
  setSelAny(v, el) { this.g.data.settings[el.dataset.k] = +v; this.g.save(); },
});
/* right-click quick feed (#23), hover cursor (#81) */
(function bindExtra() {
  const cv = document.getElementById('gl');
  cv.addEventListener('contextmenu', e => { const ui = window.MENAGERIE && window.MENAGERIE.ui; if (!ui) return; const g = ui.g; const sc = g.scene; if (!g.state || !sc || sc.kind !== 'pet') return; e.preventDefault(); const p = g.activePet(); const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi];
    const cands = [p.fav].concat(Object.keys(g.state.inv)).filter(id => id && ITEM_BY_ID[id] && (g.mode === 'sandbox' || g.state.inv[id] > 0) && ['food', 'meal'].includes(ITEM_BY_ID[id].cat) && dietMatch(sp, v, ITEM_BY_ID[id]) === 'ok');
    if (cands.length) { g.doAction('feed', cands[0]); ui.toast(`🍖 Quick-fed ${ITEM_BY_ID[cands[0]].name}`); } else ui.toast('No suitable food in your inventory.', 'warn'); });
  cv.addEventListener('pointermove', e => { const ui = window.MENAGERIE && window.MENAGERIE.ui; if (!ui || e.buttons) return; const g = ui.g, sc = g.scene; if (!sc) return; const r = g.R.ray(e.clientX, e.clientY); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center); const rad = sc.rig.dims.radius * 0.9 + 0.01; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad; cv.classList.toggle('overpet', b * b - c >= 0 && -b > 0); });
})();
const _applyPrefs = UI.prototype.applyPrefs; UI.prototype.applyPrefs = function () { _applyPrefs.call(this); document.body.classList.toggle('light', !!this.g.data.settings.light); };

/* ===== interactive actions UI ===== */
UI.prototype.renderInter = function () {
  const g = this.g, el = $('#interbar'); const I = g.inter; if (!I) { el.classList.add('hidden'); return; }
  el.innerHTML = `<div class="ih">${esc(I.hint || 'Interacting…')}</div><div class="tr"><div class="fl" style="width:${Math.round(clamp(I.prog, 0, 1) * 100)}%"></div></div><div class="ib"><button class="mini" data-a="interSkip" title="Finish instantly">⏩ Skip</button><button class="mini" data-a="interCancel">✕ Cancel</button></div>`; el.classList.remove('hidden'); this._ihint = I.hint;
};
const _frameI = UI.prototype.frame; UI.prototype.frame = function (dt) { _frameI.call(this, dt); const I = this.g.inter; const el = $('#interbar'); if (!I) { if (!el.classList.contains('hidden')) el.classList.add('hidden'); return; } if (el.classList.contains('hidden') || this._ihint !== I.hint) this.renderInter(); const fl = el.querySelector('.fl'); if (fl) fl.style.width = Math.round(clamp(I.prog, 0, 1) * 100) + '%'; };
const _actI = UI.prototype.A.act; UI.prototype.A.act = function (a) { const g = this.g; if (a !== 'feed' && a !== 'play' && INTERACTIONS[a] && g.data.settings.interactive !== false && g.scene && g.scene.kind === 'pet') { g.interact(a); return; } return _actI.call(this, a); };
UI.prototype.A.feedItem = function (id) { this.closeDrawer(); this.g.interact('feed', id); };
UI.prototype.A.playToy = function (id) { this.closeDrawer(); if (id === 'wheel') { this.g.doAction('play', 'wheel'); return; } this.g.interact('play', id || null); };
UI.prototype.A.interSkip = function () { const I = this.g.inter; if (I) { I.skip = true; } };
UI.prototype.A.interCancel = function () { const I = this.g.inter; if (I) { I.cancel(); this.toast('Cancelled'); } };
const _keyI = UI.prototype.key; UI.prototype.key = function (e) { if (e.key === 'Escape' && this.g.inter && $('#modal').classList.contains('hidden')) { this.g.inter.cancel(); return; } _keyI.call(this, e); };
const _rSet3 = UI.prototype.renderers.settings; UI.prototype.renderers.settings = function (g) { const [t, b] = _rSet3.call(this, g); const on = g.data.settings.interactive !== false; return [t, b.replace('<div class="sec"><h4>Gameplay & interface</h4><div class="settings-grid">', `<div class="sec"><h4>Gameplay & interface</h4><div class="settings-grid"><span>Hands-on interactive actions</span><button data-a="toggleInter">${on ? 'On' : 'Off'}</button>`)]; };
UI.prototype.A.toggleInter = function () { const s = this.g.data.settings; s.interactive = s.interactive === false; this.g.save(); this.renderDrawer(); };
