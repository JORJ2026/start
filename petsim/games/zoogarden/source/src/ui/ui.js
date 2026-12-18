'use strict';
/* ===== DOM user interface ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const DIFF_NAME = ['', 'Beginner', 'Easy', 'Moderate', 'Hard', 'Expert'];
const barColor = v => v > 66 ? '#5fd4a0' : v > 33 ? '#ffcf5c' : '#ff6b6b';
const fmtHour = h => { const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); const ap = hh >= 12 ? 'PM' : 'AM'; return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${ap}`; };
const coinStr = (g) => g.mode === 'sandbox' ? '∞' : Math.floor(g.state.coins).toLocaleString();

class UI {
  constructor(game) {
    this.g = game; game.ui = this; this.drawerName = null; this.cardCollapsed = window.innerWidth < 640; this.pk = null; this.hudT = 0; this.fpsT = 0; this.frames = 0; this.shopTab = 'food'; this.kitchenAll = false;
    document.body.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const fn = this.A[el.dataset.a]; if (fn) { this.g.sfx('click'); fn.call(this, el.dataset.v, el); } });
    document.body.addEventListener('input', e => { const el = e.target.closest('[data-in]'); if (!el) return; const fn = this.IN[el.dataset.in]; if (fn) fn.call(this, el.value, el); });
  }
  /* ---------- title ---------- */
  showTitle() {
    this.hideHUD(); this.closeDrawer(); $('#picker').classList.add('hidden');
    const d = this.g.data; const ed = this.g.edition; const nEx = speciesList('exotic').reduce((a, s) => a + s.variants.length, 0), nAll = speciesList('complete').reduce((a, s) => a + s.variants.length, 0);
    const cont = m => d.slots[m] ? `<button data-a="continue" data-v="${m}">Continue</button>` : '';
    $('#title').innerHTML = `<div class="title-card glass">
      <div class="logo">ZOO GARDEN</div>
      <div class="subtitle">${ed === 'exotic' ? '🦝 Exotic Edition — ' + nEx + ' exotic animals across ' + speciesList('exotic').length + ' species' : '🐾 Complete Edition — ' + nAll + ' animals incl. 100 cat & 100 dog breeds'}</div>
      <div class="edition"><button class="${ed === 'exotic' ? 'on' : ''}" data-a="edition" data-v="exotic">🦎 Exotic Only Edition</button><button class="${ed === 'complete' ? 'on' : ''}" data-a="edition" data-v="complete">🐾 Complete Edition</button></div>
      <div class="modes">
        <div class="mode"><div class="big">🧪</div><h3>Sandbox</h3><p>Unlimited coins, any animal, as many pets as you like. Toggle needs decay & illness, control time.</p><div class="row"><button class="pri" data-a="newmode" data-v="sandbox">New sandbox</button>${cont('sandbox')}</div></div>
        <div class="mode"><div class="big">📖</div><h3>Story Mode</h3><p>A different story for every animal type, with chapters, objectives, rewards and a budget to manage.</p><div class="row"><button class="pri" data-a="newmode" data-v="story">New story</button>${cont('story')}</div></div>
        <div class="mode"><div class="big">🩺</div><h3>Vet Mode</h3><p>Run an exotic animal clinic. Examine patients, read X-rays and bloodwork, diagnose and treat.</p><div class="row"><button class="pri" data-a="newmode" data-v="vet">New career</button>${cont('vet')}</div></div>
      </div>
      <div class="title-foot"><button data-a="drawer" data-v="settings">⚙️ Graphics: ${esc(this.g.Q.label)}</button><button data-a="drawer" data-v="help">❓ How to play</button><span style="align-self:center">Drag to orbit · scroll/pinch to zoom · click the animal to interact</span></div>
    </div>`;
    $('#title').classList.remove('hidden');
    const list = speciesList(ed); const sp = pick(list); this.g.mode = null; this.g.state = null; this.g.loadScene({ kind: 'studio', sp: sp.id, vi: randi(0, sp.variants.length - 1) });
  }
  hideTitle() { $('#title').classList.add('hidden'); }
  /* ---------- picker ---------- */
  openPicker(purpose) {
    this.hideTitle(); this.closeDrawer(); this.hideHUD(true);
    const list = speciesList(this.g.edition); const sp = this.pk && list.find(s => s.id === this.pk.sp) ? this.pk.sp : list[0].id;
    this.pk = { purpose, sp, vi: 0, q: '', name: pick(PET_NAMES) }; this.renderPicker(true);
  }
  renderPicker(reload) {
    const k = this.pk; const list = speciesList(this.g.edition); const sp = SPECIES_BY_ID[k.sp]; const v = sp.variants[k.vi]; const d = difficultyOf(sp.id, k.vi);
    const price = adoptPrice(sp, v); const free = k.purpose !== 'adopt' || this.g.mode === 'sandbox';
    const q = k.q.toLowerCase(); const vars = sp.variants.map((vv, i) => [vv, i]).filter(([vv]) => !q || vv.name.toLowerCase().includes(q));
    const hab = habitatFor(sp, v); const story = STORIES[sp.story];
    $('#picker').innerHTML = `
      <div class="pk-col glass"><h2>${k.purpose === 'story' ? '📖 Choose your story' : '🐾 Choose an animal'}</h2>
        ${list.map(s => `<button class="sp-btn ${s.id === k.sp ? 'on' : ''}" data-a="pkSp" data-v="${s.id}"><span class="e">${s.emoji}</span><span class="n">${esc(s.name)}</span><span class="c">${s.variants.length}</span><span class="stars">${'★'.repeat(s.diff)}</span></button>`).join('')}
        <button data-a="pkBack">← Back</button></div>
      <div class="pk-mid"><div class="glass">🖱️ Drag to rotate · scroll to zoom · <b>${esc(v.name)}</b></div></div>
      <div class="pk-col glass">
        <h2>${sp.emoji} ${esc(sp.name)}</h2>
        <input class="search" placeholder="Search ${sp.variants.length} breeds / morphs…" data-in="pkQ" value="${esc(k.q)}">
        <div style="max-height:32vh;overflow:auto;display:flex;flex-direction:column;gap:4px">${vars.map(([vv, i]) => `<button class="sp-btn ${i === k.vi ? 'on' : ''}" data-a="pkVar" data-v="${i}"><span class="n">${esc(vv.name)}</span><span class="stars">${'★'.repeat(difficultyOf(sp.id, i))}</span></button>`).join('') || '<div class="pc-sub">No matches</div>'}</div>
        <div class="sec"><div class="kv"><b>Difficulty</b><span class="stars">${stars(d)} ${DIFF_NAME[d]}</span><b>Lifespan</b><span>${esc(sp.life)}</span><b>Diet</b><span>${esc(dietFor(sp, v).join(', '))}</span>${hab.temp ? `<b>Temperature</b><span>${hab.temp[0]}–${hab.temp[1]} °C</span>` : ''}${hab.humidity ? `<b>Humidity</b><span>${hab.humidity[0]}–${hab.humidity[1]}%</span>` : ''}<b>Activity</b><span>${sp.nocturnal ? '🌙 Nocturnal / crepuscular' : '☀️ Diurnal'}</span><b>Habitat</b><span>${esc(sp.env)}</span>${k.purpose === 'adopt' ? `<b>Adoption fee</b><span>${free ? 'Free' : price + ' 🪙'}</span>` : ''}</div>
        <p class="pc-sub" style="line-height:1.45">${esc(sp.care)}</p>
        ${k.purpose === 'story' && story ? `<div class="note-box"><b>📖 ${esc(story.title)}</b><br>${esc(story.intro)}</div>` : ''}</div>
        <div class="sec"><h4>Name</h4><div style="display:flex;gap:6px"><input data-in="pkName" value="${esc(k.name)}" maxlength="18" style="flex:1"><button data-a="pkRandName">🎲</button></div>
        <button class="pri" style="width:100%;margin-top:8px" data-a="pkGo">${k.purpose === 'story' ? 'Begin story' : k.purpose === 'adopt' ? (free ? 'Adopt' : `Adopt for ${price} 🪙`) : 'Start sandbox'}</button></div>
      </div>`;
    $('#picker').classList.remove('hidden');
    if (reload) { this.g.loadScene({ kind: 'studio', sp: k.sp, vi: k.vi }); }
  }
  /* ---------- HUD ---------- */
  hideHUD(keepTop) { for (const id of ['#petcard', '#actions', '#side', '#vetpanel', '#findings']) $(id).classList.add('hidden'); if (!keepTop) $('#top').classList.add('hidden'); else $('#top').classList.add('hidden'); }
  enterMode() { this.hideTitle(); $('#picker').classList.add('hidden'); this.closeDrawer(); this.renderTop(); this.renderSide(); this.renderHUD(true); }
  onScene() { if (this.g.state && this.g.scene && this.g.scene.kind === 'pet') this.renderActions(); }
  renderTop() {
    const g = this.g, S = g.state; if (!S) return; const t = $('#top'); t.classList.remove('hidden');
    const m = { sandbox: '🧪 Sandbox', story: '📖 Story', vet: '🩺 Vet Clinic' }[g.mode];
    const speed = g.mode === 'vet' ? '' : `<span class="speed">${[0, 1, 2, 5, 10].map(s => `<button class="${(g.paused ? 0 : S.speed) === s ? 'on' : ''}" data-a="speed" data-v="${s}">${s === 0 ? '⏸' : s + '×'}</button>`).join('')}</span>`;
    t.innerHTML = `<span class="brand">ZOO GARDEN</span><span class="chip">${m}</span><span class="chip" id="coins">🪙 ${coinStr(g)}</span>${g.mode !== 'vet' ? `<span class="chip" id="clock">Day ${S.day} · ${fmtHour(S.hour)}</span>` : `<span class="chip">⭐ ${S.vet.rep.toFixed(1)} · ${S.vet.treated} treated</span>`}<span class="sp"></span>${speed}<button data-a="drawer" data-v="settings">⚙️</button><button data-a="menu">☰ Menu</button>`;
    t.classList.add('glass');
  }
  renderSide() {
    const g = this.g; const s = $('#side'); if (g.mode === 'vet') { s.innerHTML = `<button data-a="drawer" data-v="store">🛒 Supplies</button><button data-a="drawer" data-v="help">❓ Help</button>`; s.classList.remove('hidden'); return; }
    s.innerHTML = [['store', '🛒 Store'], ['kitchen', '👩‍🍳 Kitchen'], ['inventory', '🎒 Inventory'], ['habitat', '🏠 Habitat'], ['pets', '🐾 Pets'], ['vet', '🩺 Vet'], g.mode === 'story' ? ['story', '📖 Story'] : ['sandbox', '🧪 Sandbox'], ['help', '❓ Help']].map(([v, l]) => `<button data-a="drawer" data-v="${v}">${l}</button>`).join('');
    s.classList.remove('hidden');
  }
  renderActions() {
    const g = this.g; const p = g.activePet(); const a = $('#actions'); if (!p || g.mode === 'vet') { a.classList.add('hidden'); return; }
    a.innerHTML = g.availableActions(p).map((k, i) => `<button data-a="act" data-v="${k}" title="${ACTIONS[k].label} (${i + 1})"><span class="i">${ACTIONS[k].icon}</span>${ACTIONS[k].label}</button>`).join('');
    a.classList.add('glass'); a.classList.remove('hidden');
  }
  renderHUD(force) {
    const g = this.g; if (!g.state) return;
    if (g.mode === 'vet') return this.renderVet();
    const p = g.activePet(); const pc = $('#petcard'); if (!p) { pc.classList.add('hidden'); return; }
    const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const d = difficultyOf(p.sp, p.vi); const m = petMood(p);
    const needs = NEED_KEYS.filter(k => (sp.needs[k] || 0) > 0).concat(['health']);
    const hab = habitatStatus(p); const ill = p.illness ? COND_BY_ID[p.illness.id] : null;
    pc.innerHTML = `<div class="pc-head"><div class="pc-mood">${moodEmoji(m, p)}</div><div><div class="pc-name">${esc(p.name)}</div><div class="pc-sub">${sp.emoji} ${esc(v.name)}</div><div class="stars">${stars(d)} <span class="pc-sub">${DIFF_NAME[d]}</span></div></div></div>
      ${needs.map(k => { const val = Math.round(p.needs[k]); return `<div class="bar"><span>${NEED_ICON[k]}</span><span>${sp.aquatic && k === 'hygiene' ? 'Water' : NEED_LABEL[k]}</span><div class="tr"><div class="fl" style="width:${val}%;background:${barColor(val)}"></div></div><span class="v">${val}</span></div>`; }).join('')}
      <div class="bar"><span>🤝</span><span>Bond</span><div class="tr"><div class="fl" style="width:${p.bond}%;background:#c46bff"></div></div><span class="v">${Math.round(p.bond)}</span></div>
      <div class="sec"><h4>Habitat</h4>${hab.map(h => `<div class="hab"><span>${h.label}</span><span class="${h.ok ? 'ok' : 'nok'}">${h.val} ${h.ok ? '✓' : '⚠'}</span></div>`).join('')}
      <div class="hab"><span>Age · weight</span><span>${p.age} d · ${p.weight > 1.25 ? 'overweight' : p.weight < 0.9 ? 'lean' : 'healthy'}</span></div>${p.tricks ? `<div class="hab"><span>Tricks</span><span>${p.tricks} 🎓</span></div>` : ''}${p.asleep ? '<div class="hab"><span>Status</span><span>💤 Sleeping</span></div>' : ''}</div>
      ${ill ? `<div class="alert">🤒 <b>Symptom:</b> ${esc(ill.sym)}<br><button style="margin-top:6px" data-a="drawer" data-v="vet">🩺 Visit the vet</button></div>` : ''}`;
    pc.classList.add('glass'); pc.classList.remove('hidden');
    const c = $('#coins'); if (c) c.textContent = '🪙 ' + coinStr(g); const cl = $('#clock'); if (cl) cl.textContent = `Day ${g.state.day} · ${fmtHour(g.state.hour)}`;
  }
  /* ---------- vet mode ---------- */
  renderVet() {
    const g = this.g, S = g.state, P = S.vet.patient; if (!P) return; const sp = SPECIES_BY_ID[P.sp], v = sp.variants[P.vi]; const c = COND_BY_ID[P.cond];
    const vp = $('#vetpanel'); vp.classList.add('glass'); vp.classList.remove('hidden');
    vp.innerHTML = `<div class="pc-head"><div class="pc-mood">${sp.emoji}</div><div><div class="pc-name">${esc(P.name)}</div><div class="pc-sub">${esc(v.name)} · owner: ${esc(P.owner)}</div></div></div>
      <div class="note-box">💬 "${esc(P.name)} ${esc(c.complaint)}"</div>
      <div class="kv"><b>Exam time</b><span>${P.time} min</span><b>Reputation</b><span class="stars">${stars(Math.round(S.vet.rep))}</span><b>Accuracy</b><span>${S.vet.treated ? Math.round(S.vet.correct / S.vet.treated * 100) : 0}% of ${S.vet.treated}</span><b>Earned</b><span>${S.vet.earned} 🪙</span></div>
      <div class="sec"><h4>Species notes</h4><p class="pc-sub" style="line-height:1.4">${esc(sp.care)}</p></div>
      ${P.phase === 'exam' ? `<button class="pri" style="width:100%" data-a="vetDx" ${P.findings.length ? '' : 'disabled'}>🧠 Make a diagnosis →</button>` : P.phase === 'treat' ? `<button class="pri" style="width:100%" data-a="vetTx">💊 Choose treatment →</button>` : `<button class="pri" style="width:100%" data-a="vetNext">Next patient →</button>`}`;
    const fd = $('#findings'); fd.classList.add('glass'); fd.classList.remove('hidden');
    fd.innerHTML = `<h4 style="margin:0 0 8px;color:var(--mut)">📋 FINDINGS</h4>${P.findings.length ? P.findings.map(f => `<div class="find"><b>${f.emoji} ${esc(f.exam)}:</b> ${esc(f.text)}</div>`).join('') : '<p class="pc-sub">Run exams using the tools below. Each exam costs time — efficient vets earn more.</p>'}`;
    const a = $('#actions'); a.classList.add('glass'); a.classList.remove('hidden');
    a.innerHTML = P.exams.map(id => { const e = EXAMS.find(x => x.id === id); return `<button data-a="exam" data-v="${id}" ${P.done.includes(id) || P.phase !== 'exam' ? 'disabled' : ''}><span class="i">${e.emoji}</span>${e.name.split(' (')[0]}<span class="pc-sub">${e.time}m</span></button>`; }).join('');
    $('#petcard').classList.add('hidden');
  }
  /* ---------- drawer ---------- */
  openDrawer(name) { this.drawerName = name; this.renderDrawer(); $('#drawer').classList.remove('hidden'); $('#side').classList.add('hidden'); }
  closeDrawer() { const was = this.drawerName; this.drawerName = null; $('#drawer').classList.add('hidden'); if (this.g.state && $('#picker').classList.contains('hidden')) this.renderSide(); if (was === 'vet' && this.g.mode !== 'vet' && this.g.state) this.g.loadScene({ kind: 'pet' }, false); }
  renderDrawer() {
    const n = this.drawerName; if (!n) return; const g = this.g; const p = g.activePet(); let title = '', body = '';
    const sp = p ? SPECIES_BY_ID[p.sp] : null, v = sp ? sp.variants[p.vi] : null;
    const R = this.renderers[n]; if (R) [title, body] = R.call(this, g, p, sp, v);
    $('#drawer').innerHTML = `<div class="dh"><h2>${title}</h2><button data-a="closeDrawer">✕</button></div><div class="db">${body}</div>`; $('#drawer').classList.add('glass');
  }
  /* ---------- feedback ---------- */
  toast(text, kind = '') { const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text; $('#toasts').appendChild(t); setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 450); }, kind === 'bad' ? 5200 : 3400); while ($('#toasts').children.length > 4) $('#toasts').firstChild.remove(); }
  emote(actor, ch, dx = 0) {
    if (!actor || !this.g.R) return; const rig = actor.rig; rig.root.updateWorld(null); const hp = (rig.head || rig.body).worldPos(); hp[1] += rig.dims.height * 0.3;
    const s = this.g.R.project(hp); if (!s) return; const e = document.createElement('div'); e.className = 'emote'; e.textContent = ch; e.style.left = (s[0] + dx) + 'px'; e.style.top = s[1] + 'px'; document.body.appendChild(e); setTimeout(() => e.remove(), 1700);
  }
  hearts(actor) { for (let i = 0; i < 3; i++) setTimeout(() => this.emote(actor, pick(['❤️', '💕', '💖']), (i - 1) * 22), i * 140); }
  sparkle(actor) { for (let i = 0; i < 3; i++) setTimeout(() => this.emote(actor, '✨', (i - 1) * 26), i * 120); }
  storyDialog(intro) {
    const g = this.g, S = g.state; const st = g.storyDef(); if (!st) return; const sto = S.story;
    let html;
    if (sto.done) html = `<h2>🏆 ${esc(st.title)} — The End</h2><p>${esc(st.end)}</p><p class="pc-sub">You can keep playing with your pet, adopt more animals, or start a new story from the menu.</p><button class="pri" data-a="closeModal">Wonderful!</button>`;
    else { const ch = st.ch[sto.chapter]; html = `<h2>${intro ? '📖 ' + esc(st.title) : 'Chapter ' + (sto.chapter + 1) + ': ' + esc(ch.title)}</h2>${intro ? `<p>${esc(st.intro)}</p><h3 style="margin:10px 0 0">Chapter 1: ${esc(ch.title)}</h3>` : ''}<p>${esc(ch.text)}</p>${ch.obj.map(o => `<div class="obj"><span class="ck">◻️</span>${OBJ_LABEL[o.type]} × ${o.n}</div>`).join('')}<p class="pc-sub">Reward: ${ch.reward} 🪙</p><button class="pri" data-a="closeModal">Let's go!</button>`; }
    $('#modal').innerHTML = `<div class="glass">${html}</div>`; $('#modal').classList.remove('hidden');
  }
  modal(html) { $('#modal').innerHTML = `<div class="glass">${html}</div>`; $('#modal').classList.remove('hidden'); }
  key(e) {
    if (e.key === 'Escape') { if (!$('#modal').classList.contains('hidden')) $('#modal').classList.add('hidden'); else if (this.drawerName) this.closeDrawer(); return; }
    if (!this.g.state || this.g.mode === 'vet') return; const p = this.g.activePet(); if (!p) return;
    const n = parseInt(e.key, 10); if (n >= 1 && n <= 9) { const a = this.g.availableActions(p)[n - 1]; if (a) this.A.act.call(this, a); }
    if (e.key === ' ') { e.preventDefault(); this.A.speed.call(this, this.g.paused ? String(this.g.state.speed || 1) : '0'); }
    if (e.key === 'f' || e.key === 'F') { this.g.data.settings.fps = !this.g.data.settings.fps; $('#fps').classList.toggle('hidden', !this.g.data.settings.fps); }
  }
  frame(dt) {
    this.hudT += dt; if (this.hudT > 0.5) { this.hudT = 0; if (this.g.state && this.g.mode !== 'vet' && $('#picker').classList.contains('hidden')) this.renderHUD(); if (this.drawerName === 'habitat' || this.drawerName === 'story') { const db = $('#drawer .db'); const st = db ? db.scrollTop : 0; if (!document.activeElement || document.activeElement.type !== 'range') { this.renderDrawer(); const db2 = $('#drawer .db'); if (db2) db2.scrollTop = st; } } }
    this.frames++; this.fpsT += dt; if (this.fpsT > 1) { if (this.g.data.settings.fps) { const f = $('#fps'); f.classList.remove('hidden'); f.textContent = `${Math.round(this.frames / this.fpsT)} FPS · ${this.g.R.stats.draws} draws · ${this.g.R.w}×${this.g.R.h} · ${this.g.Q.label}`; } this.frames = 0; this.fpsT = 0; }
  }
}
/* ---------- drawer content ---------- */
UI.prototype.renderers = {
  store(g, p, sp, v) {
    const S = g.state; const tabs = g.mode === 'vet' ? [['health', '💊 Health']] : [['food', '🍖 Food'], ['grocery', '🥕 Groceries'], ['snack', '🍫 Human snacks'], ['toy', '🎾 Toys'], ['habitat', '🏠 Habitat'], ['health', '💊 Health'], ['accessory', '🎀 Accessories'], ['adopt', '🐾 Adopt']];
    if (!tabs.find(t => t[0] === this.shopTab)) this.shopTab = tabs[0][0];
    let list = this.shopTab === 'grocery' ? INGREDIENTS : ITEMS.filter(i => i.cat === this.shopTab);
    let body = `<div class="tabs">${tabs.map(([k, l]) => `<button class="${this.shopTab === k ? 'on' : ''}" data-a="shopTab" data-v="${k}">${l}</button>`).join('')}</div>`;
    if (this.shopTab === 'adopt') return ['🛒 Pet Store', body + `<div class="note-box">Adopt a new animal — ${g.mode === 'sandbox' ? 'free in sandbox' : 'adoption fees depend on difficulty and rarity'}. You currently have ${S.pets.length} pet(s).</div><button class="pri" data-a="adopt">Browse animals →</button>`];
    if (this.shopTab === 'grocery') body += `<div class="note-box">Ingredients for home-made meals. See the 👩‍🍳 Kitchen for recipes.</div>`;
    if (this.shopTab === 'snack') body += `<div class="note-box">⚠️ Human food can be toxic! This aisle exists so you can learn what <b>not</b> to feed.</div>`;
    const tagFor = it => { if (!sp) return ''; if (it.cat === 'food' || it.cat === 'snack') { if (isToxic(sp, it)) return '<span class="tag w">☠ toxic</span>'; const m = dietMatch(sp, v, it); return m === 'ok' ? `<span class="tag">✓ ${esc(p.name)}</span>` : m === 'snack' ? '<span class="tag w">junk</span>' : '<span class="tag n">not suitable</span>'; } if (it.cat === 'toy') return it.for.includes(sp.id) ? `<span class="tag">✓ ${esc(p.name)}</span>` : '<span class="tag n">other pets</span>'; return ''; };
    body += `<div class="items">${list.map(it => { const own = it.cat === 'toy' || it.cat === 'habitat' || it.cat === 'accessory' ? !!S.owned[it.id] : false; const have = S.inv[it.id] || 0;
      return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div class="d">${esc(it.desc || '')}${it.qty > 1 ? ` (pack of ${it.qty})` : ''}</div><div>${tagFor(it)} ${have ? `<span class="tag n">have ${have}</span>` : ''}</div><div class="b"><span>${g.mode === 'sandbox' ? 'Free' : it.price + ' 🪙'}</span>${own ? '<span class="tag">Owned</span>' : `<span><button data-a="buy" data-v="${it.id}">Buy</button>${it.cat === 'grocery' || it.cat === 'food' ? ` <button data-a="buy5" data-v="${it.id}">×5</button>` : ''}</span>`}</div></div>`; }).join('')}</div>`;
    return ['🛒 Pet Store', body];
  },
  kitchen(g, p, sp) {
    const S = g.state; const mine = sp ? RECIPES.filter(r => r.for.includes(sp.id)) : []; const list = this.kitchenAll || !mine.length ? RECIPES : mine;
    let body = sp ? `<div class="note-box">🚫 <b>Never feed ${esc(sp.name.toLowerCase())}:</b> ${toxicListFor(sp).map(esc).join(' · ')}</div>` : '';
    body += `<div class="tabs"><button class="${!this.kitchenAll ? 'on' : ''}" data-a="kAll" data-v="0">For ${p ? esc(p.name) : 'my pet'} (${mine.length})</button><button class="${this.kitchenAll ? 'on' : ''}" data-a="kAll" data-v="1">All recipes (${RECIPES.length})</button></div>`;
    body += list.map(r => { const miss = r.ing.filter(([id, q]) => (S.inv[id] || 0) < q); const cost = miss.reduce((a, [id, q]) => a + ITEM_BY_ID[id].price * (q - (S.inv[id] || 0)), 0);
      return `<div class="recipe"><h3>🍲 ${esc(r.name)}</h3><div class="pc-sub">For: ${r.for.map(id => SPECIES_BY_ID[id] ? SPECIES_BY_ID[id].emoji + ' ' + esc(SPECIES_BY_ID[id].name) : id).join(', ')} · +${r.nut} food · +${r.fun} fun · +${r.hp} health</div>
      <div class="ing">${r.ing.map(([id, q]) => `<span class="${(S.inv[id] || 0) < q && g.mode !== 'sandbox' ? 'miss' : ''}">${ITEM_BY_ID[id].emoji} ${esc(ITEM_BY_ID[id].name)} ×${q} <small>(${S.inv[id] || 0})</small></span>`).join('')}</div>
      <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="note">⚠️ ${esc(r.note)}</div>
      <div style="display:flex;gap:6px;margin-top:8px">${miss.length && g.mode !== 'sandbox' ? `<button data-a="buyIng" data-v="${r.id}">Buy missing (${cost} 🪙)</button>` : ''}<button class="pri" data-a="cook" data-v="${r.id}" ${miss.length && g.mode !== 'sandbox' ? 'disabled' : ''}>Cook ×2</button></div></div>`; }).join('');
    body += `<p class="pc-sub">Recipes are educational. Long-term home-made diets should be formulated with a veterinarian or veterinary nutritionist.</p>`;
    return ['👩‍🍳 Kitchen', body];
  },
  feed(g, p, sp, v) {
    const S = g.state; const keys = g.mode === 'sandbox' ? ITEMS.filter(i => i.cat === 'food' || i.cat === 'snack').map(i => i.id).concat(Object.keys(S.inv).filter(k => k.startsWith('meal_'))) : Object.keys(S.inv).filter(k => S.inv[k] > 0 && ITEM_BY_ID[k] && ['food', 'snack', 'meal'].includes(ITEM_BY_ID[k].cat));
    const sorted = keys.map(k => ITEM_BY_ID[k]).filter(Boolean).sort((a, b) => (dietMatch(sp, v, a) === 'ok' ? 0 : 1) - (dietMatch(sp, v, b) === 'ok' ? 0 : 1));
    let body = `<p class="pc-sub">Choose what to put in ${esc(p.name)}'s ${sp.kind === 'fish' ? 'tank' : sp.kind === 'snake' ? 'feeding tongs' : 'bowl'}. Diet: <b>${esc(dietFor(sp, v).join(', '))}</b></p>`;
    body += sorted.length ? `<div class="items">${sorted.map(it => { const m = dietMatch(sp, v, it); const tox = isToxic(sp, it); return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div>${tox ? '<span class="tag w">☠ toxic</span>' : m === 'ok' ? '<span class="tag">✓ suitable</span>' : m === 'snack' ? '<span class="tag w">junk food</span>' : '<span class="tag n">wrong diet</span>'} ${g.mode !== 'sandbox' ? `<span class="tag n">×${S.inv[it.id]}</span>` : ''}</div><div class="b"><span class="pc-sub">+${it.nut} food</span><button class="${m === 'ok' ? 'pri' : ''}" data-a="feedItem" data-v="${it.id}">Feed</button></div></div>`; }).join('')}</div>` : '<p>No food! Visit the store.</p>';
    body += `<div style="margin-top:10px;display:flex;gap:6px"><button data-a="drawer" data-v="store">🛒 Store</button><button data-a="drawer" data-v="kitchen">👩‍🍳 Kitchen</button></div>`;
    return ['🍖 Feed ' + esc(p.name), body];
  },
  play(g, p, sp) {
    const S = g.state; const toys = ITEMS.filter(i => i.cat === 'toy' && (g.mode === 'sandbox' || S.owned[i.id]) && i.for.includes(sp.id));
    let body = `<div class="items"><div class="item"><div class="t"><span class="e">🖐️</span><span>Basic play</span></div><div class="d">No toy needed. +12 fun.</div><div class="b"><span></span><button data-a="playToy" data-v="">Play</button></div></div>${toys.map(t => `<div class="item"><div class="t"><span class="e">${t.emoji}</span><span>${esc(t.name)}</span></div><div class="d">${esc(t.desc)} +${t.fun} fun</div><div class="b"><span></span><button class="pri" data-a="playToy" data-v="${t.id}">Play</button></div></div>`).join('')}</div>`;
    const more = ITEMS.filter(i => i.cat === 'toy' && i.for.includes(sp.id) && !S.owned[i.id]); if (more.length && g.mode !== 'sandbox') body += `<p class="pc-sub">${more.length} more toys for ${esc(sp.name.toLowerCase())} in the store.</p><button data-a="drawer" data-v="store">🛒 Store</button>`;
    return ['🎾 Play with ' + esc(p.name), body];
  },
  inventory(g, p) {
    const S = g.state; const inv = Object.keys(S.inv).filter(k => S.inv[k] > 0 && ITEM_BY_ID[k]); const owned = Object.keys(S.owned).filter(k => ITEM_BY_ID[k]);
    let body = `<h4 style="color:var(--mut)">CONSUMABLES</h4>${inv.length ? `<div class="items">${inv.map(k => { const it = ITEM_BY_ID[k]; const usable = it.cat === 'health'; const feed = ['food', 'snack', 'meal'].includes(it.cat); return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div class="b"><span class="tag n">×${S.inv[k]}</span>${usable ? `<button data-a="use" data-v="${k}">Use</button>` : feed ? `<button data-a="feedItem" data-v="${k}">Feed</button>` : ''}</div></div>`; }).join('')}</div>` : '<p class="pc-sub">Empty.</p>'}`;
    body += `<h4 style="color:var(--mut);margin-top:14px">OWNED EQUIPMENT & TOYS</h4>${owned.length ? `<div class="items">${owned.map(k => { const it = ITEM_BY_ID[k]; return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div>${it.cat === 'accessory' && p ? `<div class="b"><span></span><button data-a="use" data-v="${k}">${p.collar === k ? 'Remove' : 'Put on ' + esc(p.name)}</button></div>` : ''}</div>`; }).join('')}</div>` : '<p class="pc-sub">Nothing yet.</p>'}`;
    return ['🎒 Inventory', body];
  },
  habitat(g, p, sp, v) {
    const S = g.state; const H = p.habitat; const hab = habitatFor(sp, v); const lo = S.owned.chiller ? 12 : 18, hi = S.owned.heater ? 36 : 24;
    let body = `<div class="kv"><b>Habitat</b><span>${esc(sp.env)}</span><b>Ideal temp</b><span>${hab.temp ? hab.temp[0] + '–' + hab.temp[1] + ' °C' : '—'}</span>${hab.humidity ? `<b>Ideal humidity</b><span>${hab.humidity[0]}–${hab.humidity[1]}%</span>` : ''}<b>Activity</b><span>${sp.nocturnal ? '🌙 nocturnal' : '☀️ diurnal'}</span><b>Lifespan</b><span>${esc(sp.life)}</span></div>`;
    body += `<div class="sec"><h4>Thermostat: ${H.setTemp} °C (now ${H.temp.toFixed(1)} °C)</h4><input type="range" min="${lo}" max="${hi}" step="1" value="${H.setTemp}" data-in="thermo" style="width:100%"><div class="pc-sub">Range ${lo}–${hi} °C. ${!S.owned.heater ? 'Buy a heater for >24 °C. ' : ''}${!S.owned.chiller ? 'Buy a chiller/fan for <18 °C.' : ''}</div></div>`;
    body += `<div class="sec"><h4>Status</h4>${habitatStatus(p).map(h => `<div class="hab"><span>${h.label} <small class="pc-sub">(${h.range})</small></span><span class="${h.ok ? 'ok' : 'nok'}">${h.val}</span></div>`).join('')}</div>`;
    body += `<div class="sec"><h4>Equipment</h4>${['heater', 'chiller', 'filter', 'uvb', 'humidifier', 'dustbath', 'hide', 'bigger', 'plants', 'autofeeder'].map(k => `<div class="hab"><span>${ITEM_BY_ID[k].emoji} ${esc(ITEM_BY_ID[k].name)}</span><span class="${S.owned[k] ? 'ok' : 'pc-sub'}">${S.owned[k] ? 'installed' : '—'}</span></div>`).join('')}<button style="margin-top:6px" data-a="drawer" data-v="store">🛒 Buy equipment</button></div>`;
    body += `<div class="sec"><h4>Care sheet</h4><p style="line-height:1.5">${esc(sp.care)}</p></div>`;
    return ['🏠 Habitat & care', body];
  },
  pets(g) {
    const S = g.state; let body = `<div class="items petlist">${S.pets.map(p => { const sp = SPECIES_BY_ID[p.sp]; return `<div class="item ${p.id === S.active ? 'on' : ''}"><div class="t"><span class="e">${sp.emoji}</span><span>${esc(p.name)}</span><span>${moodEmoji(petMood(p), p)}</span></div><div class="d">${esc(sp.variants[p.vi].name)} · ${p.age} days · bond ${Math.round(p.bond)}${p.illness ? ' · 🤒' : ''}</div><div class="b">${p.id === S.active ? '<span class="tag">Active</span>' : `<button data-a="switchPet" data-v="${p.id}">Switch</button>`}<span><button data-a="rename" data-v="${p.id}">✏️</button>${S.pets.length > 1 ? ` <button data-a="rehome" data-v="${p.id}">🏡</button>` : ''}</span></div></div>`; }).join('')}</div>`;
    body += `<button class="pri" style="margin-top:10px" data-a="adopt">➕ Adopt another animal</button>`;
    return ['🐾 Your animals', body];
  },
  vet(g, p, sp) {
    const ill = p.illness ? COND_BY_ID[p.illness.id] : null; const cost = g.vetCost(p); const V = this.ownVet;
    let body = `<p>${esc(p.name)} is on the exam table at <b>Willowbrook Exotic Vets</b>.</p>`;
    if (!ill) return ['🩺 Vet clinic', body + `<div class="note-box">${esc(p.name)} shows no symptoms. A wellness check gives +15 health and counts toward story goals.</div><button class="pri" data-a="vetPay">Wellness check (${g.mode === 'sandbox' ? 'free' : cost + ' 🪙'})</button>`];
    body += `<div class="alert">Symptom: <b>${esc(ill.sym)}</b> — "${esc(p.name)} ${esc(ill.complaint)}"</div>`;
    body += `<div class="sec"><h4>Option A — pay the vet</h4><button class="pri" data-a="vetPay">Full diagnosis & treatment (${g.mode === 'sandbox' ? 'free' : cost + ' 🪙'})</button></div>`;
    body += `<div class="sec"><h4>Option B — examine & diagnose yourself (50% off if correct)</h4><div style="display:flex;flex-wrap:wrap;gap:4px">${EXAMS.filter(e => !e.aquatic || sp.aquatic).map(e => `<button data-a="ownExam" data-v="${e.id}" ${V.done.includes(e.id) ? 'disabled' : ''}>${e.emoji} ${e.name.split(' (')[0]}</button>`).join('')}</div>${V.findings.map(f => `<div class="find" style="margin-top:6px"><b>${f.emoji} ${esc(f.exam)}:</b> ${esc(f.text)}</div>`).join('')}
      ${V.findings.length ? `<h4 style="margin-top:8px">Your diagnosis</h4>${V.dx.map(id => `<button class="choice" data-a="ownDx" data-v="${id}">${esc(COND_BY_ID[id].name)}</button>`).join('')}` : ''}</div>`;
    return ['🩺 Vet clinic', body];
  },
  story(g) {
    const S = g.state; const st = g.storyDef(); if (!st) return ['📖 Story', '<p>No story.</p>']; const sto = S.story;
    let body = `<h3 style="margin:0">${esc(st.title)}</h3><p class="pc-sub">${esc(st.intro)}</p>`;
    st.ch.forEach((ch, i) => { const cur = i === sto.chapter && !sto.done; const done = i < sto.chapter || sto.done;
      body += `<div class="recipe" style="${cur ? 'border-color:var(--acc)' : ''}"><h3>${done ? '✅' : cur ? '▶️' : '🔒'} Chapter ${i + 1}: ${esc(ch.title)}</h3>${done || cur ? `<p class="pc-sub">${esc(ch.text)}</p>` : ''}${cur ? ch.obj.map((o, k) => { const pr = Math.min(o.n, g.objProgress(o, k)); return `<div class="obj ${pr >= o.n ? 'dn' : ''}"><span class="ck">${pr >= o.n ? '✅' : '⬜'}</span>${OBJ_LABEL[o.type]}: ${pr}/${o.n}</div>`; }).join('') + `<p class="pc-sub">Reward: ${ch.reward} 🪙</p>` : ''}</div>`; });
    if (sto.done) body += `<div class="note-box">🏆 ${esc(st.end)}</div>`;
    return ['📖 Story', body];
  },
  sandbox(g) {
    const S = g.state; const body = `<div class="settings-grid"><span>Needs decay</span><button data-a="sbToggle" data-v="decay">${S.decay ? 'On' : 'Off'}</button><span>Random illness</span><button data-a="sbToggle" data-v="illness">${S.illness ? 'On' : 'Off'}</button><span>Time of day: ${fmtHour(S.hour)}</span><input type="range" min="0" max="23.9" step="0.1" value="${S.hour}" data-in="sbHour"><span>Max out all needs</span><button data-a="sbMax">✨ Fill</button><span>Make pet ill (test vet)</span><button data-a="sbIll">🤒</button><span>Adopt any animal</span><button data-a="adopt">🐾 Browse</button></div><p class="pc-sub">Sandbox has unlimited coins — everything in the store and kitchen is free.</p>`;
    return ['🧪 Sandbox tools', body];
  },
  settings(g) {
    const s = g.data.settings; const Q = g.Q; const cur = s.preset;
    const names = [['auto', 'Auto'], ['potato', 'Potato 🥔'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra'], ['supercomputer', 'Super Computer 🖥️'], ['custom', 'Custom']];
    let gpu = ''; try { const gl = g.R.gl; const ext = gl.getExtension('WEBGL_debug_renderer_info'); gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); } catch (e) { }
    const c = Object.assign({}, Q);
    const sel = (k, opts) => `<select data-in="q" data-k="${k}">${opts.map(([v, l]) => `<option value="${v}" ${String(c[k]) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
    const rng = (k, min, max, st) => `<input type="range" data-in="q" data-k="${k}" min="${min}" max="${max}" step="${st}" value="${c[k]}"><small>${c[k]}</small>`;
    let body = `<div class="presets">${names.map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-a="preset" data-v="${k}">${l}</button>`).join('')}</div>
      <div class="note-box">Active: <b>${esc(Q.label)}</b>${cur === 'auto' ? ' (auto-detected)' : ''}. Potato runs on almost anything; Super Computer supersamples at 1.5×, 64 fur shells, 8× MSAA, 24-sample SSAO and 4K shadows.</div>
      <div class="settings-grid">
      <span>Resolution scale</span><span>${rng('resScale', 0.3, 2, 0.05)}</span><span>Max pixel ratio</span><span>${rng('maxDpr', 0.5, 3, 0.25)}</span>
      <span>Shadows</span>${sel('shadows', [[0, 'Off'], [1, 'Hard'], [2, 'Soft 4-tap'], [3, 'Soft 8-tap'], [4, 'Ultra 16-tap']])}<span>Shadow map</span>${sel('shadowSize', [[512, '512'], [1024, '1024'], [2048, '2048'], [4096, '4096']])}
      <span>Fur shells</span><span>${rng('fur', 0, 64, 1)}</span><span>Anti-aliasing (MSAA)</span>${sel('msaa', [[0, 'Off'], [2, '2×'], [4, '4×'], [8, '8×']])}<span>FXAA</span>${sel('fxaa', [['false', 'Off'], ['true', 'On']])}
      <span>Ambient occlusion</span>${sel('ssao', [[0, 'Off'], [8, 'SSAO 8'], [16, 'SSAO 16'], [24, 'SSAO 24']])}<span>Bloom</span>${sel('bloom', [['false', 'Off'], ['true', 'On']])}<span>Post-processing (HDR)</span>${sel('post', [['false', 'Off'], ['true', 'On']])}
      <span>Grass density</span><span>${rng('grass', 0, 3, 0.05)}</span><span>Geometry detail</span><span>${rng('seg', 8, 64, 1)}</span><span>Texture size</span>${sel('tex', [[128, '128'], [256, '256'], [512, '512'], [1024, '1024']])}<span>Anisotropic filtering</span>${sel('aniso', [[1, 'Off'], [4, '4×'], [8, '8×'], [16, '16×']])}
      </div><button class="pri" style="margin-top:10px" data-a="applyCustom">Apply custom settings</button>
      <div class="sec"><h4>General</h4><div class="settings-grid"><span>FPS counter (F)</span><button data-a="toggleSet" data-v="fps">${s.fps ? 'On' : 'Off'}</button><span>Sound effects</span><button data-a="toggleSet" data-v="sound">${s.sound ? 'On' : 'Off'}</button><span>Edition</span><button data-a="edition" data-v="${g.edition === 'exotic' ? 'complete' : 'exotic'}">${g.edition === 'exotic' ? 'Exotic only' : 'Complete'}</button><span>Delete all saves</span><button data-a="resetSave">🗑️ Reset</button></div></div>
      <p class="pc-sub">GPU: ${esc(gpu || 'unknown')} · WebGL2 ${g.R.extCBF ? '· HDR float targets' : '· no float targets (HDR off)'} · max MSAA ${g.R.maxSamples}</p>`;
    this._custom = c; return ['⚙️ Graphics & settings', body];
  },
  help() {
    return ['❓ How to play', `<div class="kv"><b>Orbit</b><span>Drag on the scene</span><b>Zoom</b><span>Mouse wheel / pinch</span><b>Pet the animal</b><span>Click / tap it</span><b>Actions</b><span>Bottom bar or keys 1–9</span><b>Pause</b><span>Space</span><b>FPS</b><span>F</span><b>Close panels</b><span>Esc</span><b>Hide UI / photo</b><span>H</span><b>Screenshot</b><span>P</span><b>Cinematic orbit</b><span>C</span><b>Reset camera</b><span>R or double-click</span><b>Free camera</b><span>V</span><b>Lights</b><span>L</span><b>Orbit / zoom</b><span>Arrows/WASD · + / −</span></div>
      <div class="sec"><h4>Caring</h4><p style="line-height:1.5">Keep every bar high. Feed foods that match the animal's diet — the store tags what suits your pet and what is toxic. Check 🏠 Habitat for temperature, humidity and water quality. Nocturnal animals sleep in the day; waking them makes them grumpy. Difficulty (★) changes how fast needs drop, how picky habitats are and how often illness strikes.</p></div>
      <div class="sec"><h4>Modes</h4><p style="line-height:1.5"><b>Sandbox</b> — free everything, toggle decay & illness. <b>Story</b> — each animal type has its own 5-chapter story with objectives and rewards. <b>Vet</b> — examine random patients, choose tests wisely, diagnose and treat to earn coins & reputation.</p></div>
      <div class="sec"><h4>Graphics</h4><p style="line-height:1.5">Open ⚙️ to choose Potato → Super Computer, or tune every option. All models, fur and textures are generated procedurally in your browser — no downloads.</p></div>`];
  },
};
/* ---------- click actions ---------- */
UI.prototype.A = {
  edition(v) { this.g.data.settings.edition = v; this.g.save(); if (this.g.state) { this.renderDrawer(); } else this.showTitle(); },
  newmode(m) { if (m === 'vet') { this.g.startMode('vet', { fresh: true }); return; } if (this.g.data.slots[m] && !confirm('Start over? Your existing ' + m + ' save will be replaced.')) return; this.openPicker(m); },
  continue(m) { this.g.startMode(m); },
  pkSp(id) { this.pk.sp = id; this.pk.vi = 0; this.pk.q = ''; this.renderPicker(true); },
  pkVar(i) { this.pk.vi = +i; this.renderPicker(true); },
  pkRandName() { this.pk.name = pick(PET_NAMES); this.renderPicker(false); },
  pkBack() { $('#picker').classList.add('hidden'); if (this.pk.purpose === 'adopt' && this.g.state) { this.g.loadScene({ kind: 'pet' }); this.enterMode(); } else this.showTitle(); },
  pkGo() {
    const k = this.pk; const name = (k.name || 'Buddy').trim().slice(0, 18) || 'Buddy'; const g = this.g;
    if (k.purpose === 'sandbox') g.startMode('sandbox', { fresh: true, firstPet: { sp: k.sp, vi: k.vi, name } });
    else if (k.purpose === 'story') g.startMode('story', { fresh: true, storyPet: { sp: k.sp, vi: k.vi, name } });
    else { const sp = SPECIES_BY_ID[k.sp], v = sp.variants[k.vi]; const price = adoptPrice(sp, v); if (g.mode !== 'sandbox') { if (g.state.coins < price) { this.toast('Not enough coins to adopt', 'warn'); return; } g.state.coins -= price; } g.addPet(k.sp, k.vi, name); $('#picker').classList.add('hidden'); this.enterMode(); this.toast(`🎉 Welcome home, ${name}!`, 'good'); }
  },
  drawer(n) { if (n === 'vet' && this.g.mode !== 'vet') { const p = this.g.activePet(); if (!p) return; const sp = SPECIES_BY_ID[p.sp]; const conds = conditionsFor(sp); const cur = p.illness ? COND_BY_ID[p.illness.id] : null; this.ownVet = { done: [], findings: [], dx: cur ? shuffleArr([cur, ...shuffleArr(conds.filter(c => c !== cur)).slice(0, 4)]).map(c => c.id) : [] }; this.g.loadScene({ kind: 'clinic', pet: p }); } if (this.drawerName === n) { this.closeDrawer(); return; } this.openDrawer(n); },
  closeDrawer() { this.closeDrawer(); },
  closeModal() { $('#modal').classList.add('hidden'); },
  menu() { this.g.save(); this.modal(`<h2>☰ Menu</h2><div style="display:flex;flex-direction:column;gap:8px"><button data-a="closeModal">▶ Resume</button><button data-a="toTitle">🏠 Main menu (auto-saved)</button><button data-a="drawer" data-v="settings">⚙️ Graphics settings</button><button data-a="drawer" data-v="help">❓ Help</button></div>`); },
  toTitle() { $('#modal').classList.add('hidden'); this.g.save(); this.showTitle(); },
  speed(v) { const g = this.g; v = +v; if (v === 0) g.paused = true; else { g.paused = false; g.state.speed = v; } this.renderTop(); },
  act(a) {
    const g = this.g; const p = g.activePet(); if (!p) return;
    if (a === 'feed') return this.openDrawer('feed');
    if (a === 'play') { const sp = SPECIES_BY_ID[p.sp]; const toys = ITEMS.filter(i => i.cat === 'toy' && i.for.includes(sp.id) && (g.mode === 'sandbox' || g.state.owned[i.id])); if (!toys.length && !(sp.envOpts && this.g.scene.env.wheel)) { g.doAction('play', null); return; } return this.openDrawer('play'); }
    g.doAction(a); this.renderHUD();
  },
  feedItem(id) { this.g.doAction('feed', id); this.closeDrawer(); },
  playToy(id) { this.g.doAction('play', id || null); this.closeDrawer(); },
  shopTab(t) { this.shopTab = t; this.renderDrawer(); },
  buy(id) { if (this.g.buy(id, 1)) { this.toast(`Bought ${ITEM_BY_ID[id].name}`); this.renderDrawer(); this.renderTop(); } },
  buy5(id) { if (this.g.buy(id, 5)) { this.toast(`Bought 5× ${ITEM_BY_ID[id].name}`); this.renderDrawer(); this.renderTop(); } },
  buyIng(rid) { const S = this.g.state; const r = RECIPE_BY_ID[rid]; let ok = true; for (const [id, q] of r.ing) { const need = q - (S.inv[id] || 0); for (let i = 0; i < need && ok; i++) ok = this.g.buy(id, 1); } this.renderDrawer(); this.renderTop(); },
  cook(rid) { this.g.cook(rid); this.renderDrawer(); },
  kAll(v) { this.kitchenAll = v === '1'; this.renderDrawer(); },
  use(id) { this.g.useItem(id); this.renderDrawer(); },
  adopt() { this.closeDrawer(); this.openPicker('adopt'); },
  switchPet(id) { this.g.switchPet(id); this.renderDrawer(); this.renderActions(); },
  rename(id) { const p = this.g.state.pets.find(x => x.id === id); const n = prompt('New name', p.name); if (n) { p.name = n.slice(0, 18); this.g.save(); this.renderDrawer(); } },
  rehome(id) { const S = this.g.state; const p = S.pets.find(x => x.id === id); if (!confirm(`Rehome ${p.name} to a loving sanctuary? This cannot be undone.`)) return; S.pets = S.pets.filter(x => x.id !== id); if (S.active === id) { S.active = S.pets[0].id; this.g.loadScene({ kind: 'pet' }); } this.g.save(); this.renderDrawer(); },
  vetPay() { const p = this.g.activePet(); if (this.g.vetTreat(p)) { this.closeDrawer(); } },
  ownExam(id) { const p = this.g.activePet(); const c = p.illness ? COND_BY_ID[p.illness.id] : null; const e = EXAMS.find(x => x.id === id); this.ownVet.done.push(id); this.ownVet.findings.push({ exam: e.name, emoji: e.emoji, text: (c && c.f[id]) || NORMAL_FINDING[id] }); if (id === 'xray') this.g.xrayT = 4; this.renderDrawer(); },
  ownDx(id) { const g = this.g, p = g.activePet(); const c = COND_BY_ID[p.illness.id]; const S = g.state; const cost = g.vetCost(p);
    if (id === c.id) { const pay = g.mode === 'sandbox' ? 0 : Math.round(cost / 2); if (S.coins < pay) { this.toast('Not enough coins', 'warn'); return; } S.coins -= pay; p.illness = null; p.needs.health = Math.max(70, p.needs.health); g.event('vet'); this.toast(`✅ Correct! ${c.name}. Treatment: ${c.tx}. Paid ${pay} 🪙`, 'good'); g.sfx('good'); }
    else { this.toast(`❌ Not quite — it was ${c.name}. The vet treated it (${c.tx}).`, 'bad'); g.vetTreat(p); }
    this.closeDrawer(); },
  exam(id) { this.g.runExam(id); this.renderVet(); },
  vetDx() { const P = this.g.state.vet.patient; this.modal(`<h2>🧠 Diagnosis for ${esc(P.name)}</h2><p class="pc-sub">Based on ${P.findings.length} findings:</p>${P.dx.map(id => `<button class="choice" data-a="vetPickDx" data-v="${id}">${esc(COND_BY_ID[id].name)}</button>`).join('')}<button class="ghost" data-a="closeModal">← More exams</button>`); },
  vetPickDx(id) { this.g.diagnose(id); this.A.vetTx.call(this); this.renderVet(); },
  vetTx() { const P = this.g.state.vet.patient; this.modal(`<h2>💊 Treatment plan</h2><p class="pc-sub">Your diagnosis: <b>${esc(COND_BY_ID[P.diag].name)}</b></p>${P.txOpts.map((t, i) => `<button class="choice" data-a="vetPickTx" data-v="${i}">${esc(t)}</button>`).join('')}`); },
  vetPickTx(i) { const P = this.g.state.vet.patient; const r = this.g.treat(P.txOpts[+i]); this.modal(`<h2>${r.dxOK && r.txOK ? '🎉 Perfect care!' : r.dxOK ? '👍 Right diagnosis' : '😬 Missed diagnosis'}</h2><div class="kv"><b>Condition</b><span>${esc(r.cond.name)} ${r.dxOK ? '✅' : '❌'}</span><b>Treatment</b><span>${esc(r.tx)} ${r.txOK ? '✅' : '❌'}</span><b>Key findings</b><span>${esc(Object.values(r.cond.f).slice(0, 2).join(' '))}</span><b>Earned</b><span>${r.pay} 🪙</span></div><button class="pri" style="margin-top:12px" data-a="vetNext">Next patient →</button>`); this.renderTop(); this.renderVet(); },
  vetNext() { $('#modal').classList.add('hidden'); this.g.nextPatient(); this.renderTop(); this.renderVet(); this.toast(`🔔 New patient: ${this.g.state.vet.patient.name}`); },
  preset(k) { this.g.data.settings.preset = k; if (k === 'custom' && !this.g.data.settings.custom) this.g.data.settings.custom = Object.assign({}, this.g.Q); this.g.save(); this.g.applyQuality(true); this.renderDrawer(); if (!this.g.state) this.showTitle(); },
  applyCustom() { const s = this.g.data.settings; s.preset = 'custom'; s.custom = Object.assign({}, this._custom); this.g.save(); this.g.applyQuality(true); this.renderDrawer(); },
  toggleSet(k) { const s = this.g.data.settings; s[k] = !s[k]; if (k === 'fps') $('#fps').classList.toggle('hidden', !s.fps); this.g.save(); this.renderDrawer(); },
  resetSave() { if (!confirm('Delete ALL saved games?')) return; this.g.resetAll(); this.g.state = null; this.g.mode = null; this.closeDrawer(); this.showTitle(); },
  sbToggle(k) { this.g.state[k] = !this.g.state[k]; this.renderDrawer(); },
  sbMax() { const p = this.g.activePet(); for (const k of NEED_KEYS) p.needs[k] = 100; p.needs.health = 100; this.renderHUD(); this.toast('✨ All needs maxed'); },
  sbIll() { const p = this.g.activePet(); const c = pick(conditionsFor(SPECIES_BY_ID[p.sp])); if (c) { p.illness = { id: c.id, since: this.g.state.day }; this.toast('🤒 ' + p.name + ': ' + c.sym, 'bad'); } },
};
UI.prototype.IN = {
  pkQ(v) { this.pk.q = v; const el = document.activeElement; const pos = el.selectionStart; this.renderPicker(false); const inp = $('#picker .search'); inp.focus(); inp.setSelectionRange(pos, pos); },
  pkName(v) { this.pk.name = v; },
  thermo(v) { const p = this.g.activePet(); p.habitat.setTemp = +v; const h = $('#drawer .sec h4'); if (h) h.textContent = `Thermostat: ${v} °C (now ${p.habitat.temp.toFixed(1)} °C)`; },
  sbHour(v) { this.g.state.hour = +v; this.g.scene && this.g.scene.env.setHour(+v); },
  q(v, el) { const k = el.dataset.k; let val = v; if (val === 'true') val = true; else if (val === 'false') val = false; else val = +val; this._custom[k] = val; const sm = el.nextElementSibling; if (sm && sm.tagName === 'SMALL') sm.textContent = v; },
};
