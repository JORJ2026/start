'use strict';
/* ===== v1.1 UI extensions ===== */
const tempStr = (g, c) => g && g.data.settings.units === 'F' ? (c * 9 / 5 + 32).toFixed(0) + ' °F' : (typeof c === 'number' ? (Math.round(c * 10) / 10) : c) + ' °C';
const NEED_HELP = { hunger: 'Feed food tagged ✓ for this animal.', thirst: 'Refill water. Aquatic pets never get thirsty.', energy: 'Let them sleep (🌙 Bedtime; lights off helps).', fun: 'Play with toys bought from the store.', hygiene: 'Groom, bathe, dust-bath or clean the habitat.', social: 'Pet, handle or play together.', health: 'Keep needs and habitat good. Illness needs the vet.' };
function actionBlock(g, p, a) {
  const S = g.state, N = p.needs, sp = SPECIES_BY_ID[p.sp];
  if (a === 'dustbath' && !S.owned.dustbath && g.mode !== 'sandbox') return 'Buy a Dust Bath House first';
  if ((a === 'walk') && N.energy < 25) return 'Too tired for a walk';
  if (a === 'play' && N.energy < 12) return 'Too tired to play';
  if (a === 'train' && (N.energy < 20 || N.fun < 20)) return 'Not in the mood';
  if (a === 'handle' && sp.kind === 'snake' && S.day * 24 + S.hour - p.lastMeal < 48) return 'Wait 48 h after a meal';
  return '';
}
Object.assign(UI.prototype, {
  /* title with continue info, story badges and rotating background (#121 #122 #97) */
  showTitle() {
    this.hideHUD(); this.closeDrawer(); $('#picker').classList.add('hidden'); document.body.classList.remove('photo');
    const g = this.g, d = g.data; const ed = g.edition; const nEx = speciesList('exotic').reduce((a, s) => a + s.variants.length, 0), nAll = speciesList('complete').reduce((a, s) => a + s.variants.length, 0);
    const info = m => { const s = d.slots[m]; if (!s) return ''; if (m === 'vet') return `<div class="pc-sub">⭐ ${(s.vet.rep || 3).toFixed(1)} · ${s.vet.treated} patients · ${Math.floor(s.coins)} 🪙</div>`; const p = s.pets.find(x => x.id === s.active) || s.pets[0]; return p ? `<div class="pc-sub">${SPECIES_BY_ID[p.sp].emoji} ${esc(p.name)} · Day ${s.day}${m !== 'sandbox' ? ' · ' + Math.floor(s.coins) + ' 🪙' : ''}</div>` : ''; };
    const cont = m => d.slots[m] ? `<button data-a="continue" data-v="${m}">Continue</button>` : '';
    const done = Object.keys(d.completed || {}); const achN = Object.keys(d.ach || {}).length;
    $('#title').innerHTML = `<div class="title-card glass">
      <div class="logo">ZOO GARDEN</div>
      <div class="subtitle">${ed === 'exotic' ? '🦝 Exotic Edition — ' + nEx + ' exotic animals across ' + speciesList('exotic').length + ' species' : '🐾 Complete Edition — ' + nAll + ' animals incl. 100 cat & 100 dog breeds'} · Release 1</div>
      <div class="edition"><button class="${ed === 'exotic' ? 'on' : ''}" data-a="edition" data-v="exotic">🦎 Exotic Only Edition</button><button class="${ed === 'complete' ? 'on' : ''}" data-a="edition" data-v="complete">🐾 Complete Edition</button></div>
      <div class="modes">
        <div class="mode"><div class="big">🧪</div><h3>Sandbox</h3><p>Unlimited coins, any animal, as many pets as you like. Toggle needs decay & illness, control time and weather.</p>${info('sandbox')}<div class="row"><button class="pri" data-a="newmode" data-v="sandbox">New sandbox</button>${cont('sandbox')}</div></div>
        <div class="mode"><div class="big">📖</div><h3>Story Mode</h3><p>A different story for every animal type, with chapters, objectives, rewards and a budget to manage.</p>${info('story')}<div class="row"><button class="pri" data-a="newmode" data-v="story">New story</button>${cont('story')}</div></div>
        <div class="mode"><div class="big">🩺</div><h3>Vet Mode</h3><p>Run an exotic animal clinic. Examine patients, read X-rays and bloodwork, diagnose, treat and upgrade your clinic.</p>${info('vet')}<div class="row"><button class="pri" data-a="newmode" data-v="vet">New career</button>${cont('vet')}</div></div>
      </div>
      ${done.length ? `<div class="sec"><h4>🏆 Stories completed</h4>${done.map(t => `<span class="tag" style="margin:2px;display:inline-block">${esc(STORIES[t] ? STORIES[t].title : t)}</span>`).join('')}</div>` : ''}
      <div class="title-foot"><button data-a="drawer" data-v="settings">⚙️ Graphics: ${esc(g.Q.label)}</button><button data-a="drawer" data-v="petpedia">📚 Petpedia</button><button data-a="drawer" data-v="achievements">🏆 Achievements (${achN}/${ACHIEVEMENTS.length})</button><button data-a="drawer" data-v="help">❓ How to play</button></div>
      <div class="title-foot"><span>Drag to orbit · scroll/pinch to zoom · click the animal · H hides UI · P screenshot</span></div>
    </div>`;
    $('#title').classList.remove('hidden');
    g.mode = null; g.state = null; this.titleBg(); clearInterval(this._titleIv); this._titleIv = setInterval(() => { if (!$('#title').classList.contains('hidden') && !g.state && !this.drawerName) this.titleBg(); else if (g.state) clearInterval(this._titleIv); }, 9000);
  },
  titleBg() { const list = speciesList(this.g.edition); const sp = pick(list); this.g.loadScene({ kind: 'studio', sp: sp.id, vi: randi(0, sp.variants.length - 1) }); },
  /* loading overlay (#120) */
  busy(fn, label = 'Generating fur, textures & habitat…') { const L = $('#loading'); L.textContent = '⏳ ' + label; L.classList.remove('hidden'); requestAnimationFrame(() => requestAnimationFrame(() => { try { fn(); } finally { L.classList.add('hidden'); } })); },
  /* picker with random, sort, beginner filter, fun fact, sex, arrow keys (#123-#127 #83) */
  openPicker(purpose) {
    this.hideTitle(); this.closeDrawer(); this.hideHUD(true); clearInterval(this._titleIv);
    const list = speciesList(this.g.edition); const sp = this.pk && list.find(s => s.id === this.pk.sp) ? this.pk.sp : list[0].id;
    this.pk = Object.assign({ sort: 'default', easy: false }, this.pk || {}, { purpose, sp, vi: 0, q: '', name: pick(PET_NAMES), sex: Math.random() < 0.5 ? 'f' : 'm' }); this.renderPicker(true);
  },
  renderPicker(reload) {
    const k = this.pk; const g = this.g; let list = speciesList(g.edition).slice(); if (k.sort === 'diff') list.sort((a, b) => a.diff - b.diff); if (k.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name)); if (k.easy) list = list.filter(s => s.variants.some((v, i) => difficultyOf(s.id, i) <= 2));
    if (!list.find(s => s.id === k.sp)) { k.sp = list[0].id; k.vi = 0; }
    const sp = SPECIES_BY_ID[k.sp]; const v = sp.variants[k.vi]; const d = difficultyOf(sp.id, k.vi);
    const price = adoptPrice(sp, v); const free = k.purpose !== 'adopt' || g.mode === 'sandbox';
    const q = k.q.toLowerCase(); const vars = sp.variants.map((vv, i) => [vv, i]).filter(([vv, i]) => (!q || vv.name.toLowerCase().includes(q)) && (!k.easy || difficultyOf(sp.id, i) <= 2));
    const hab = habitatFor(sp, v); const story = STORIES[sp.story];
    $('#picker').innerHTML = `
      <div class="pk-col glass"><h2>${k.purpose === 'story' ? '📖 Choose your story' : '🐾 Choose an animal'}</h2>
        <div style="display:flex;gap:4px;flex-wrap:wrap"><button data-a="pkRand">🎲 Random</button><button data-a="pkSort">↕ ${k.sort === 'diff' ? 'By difficulty' : k.sort === 'name' ? 'A–Z' : 'Default'}</button><button class="${k.easy ? 'pri' : ''}" data-a="pkEasy">🌱 Beginner</button></div>
        ${list.map(s => `<button class="sp-btn ${s.id === k.sp ? 'on' : ''}" data-a="pkSp" data-v="${s.id}"><span class="e">${s.emoji}</span><span class="n">${esc(s.name)}</span><span class="c">${s.variants.length}</span><span class="stars d${s.diff}">${'★'.repeat(s.diff)}</span></button>`).join('')}
        <button data-a="pkBack">← Back</button></div>
      <div class="pk-mid"><div class="glass">🖱️ Drag to rotate · scroll to zoom · ←→ species · ↑↓ breed · <b>${esc(v.name)}</b></div></div>
      <div class="pk-col glass">
        <h2>${sp.emoji} ${esc(sp.name)}</h2>
        <input class="search" placeholder="Search ${sp.variants.length} breeds / morphs…" data-in="pkQ" value="${esc(k.q)}">
        <div style="max-height:30vh;overflow:auto;display:flex;flex-direction:column;gap:4px">${vars.map(([vv, i]) => `<button class="sp-btn ${i === k.vi ? 'on' : ''}" data-a="pkVar" data-v="${i}"><span class="n">${esc(vv.name)}</span><span class="stars">${'★'.repeat(difficultyOf(sp.id, i))}</span></button>`).join('') || '<div class="pc-sub">No matches</div>'}</div>
        <div class="sec"><div class="kv"><b>Difficulty</b><span class="stars">${stars(d)} ${DIFF_NAME[d]}</span><b>Lifespan</b><span>${esc(sp.life)}</span><b>Diet</b><span>${esc(dietFor(sp, v).join(', '))}</span>${hab.temp ? `<b>Temperature</b><span>${tempStr(g, hab.temp[0])} – ${tempStr(g, hab.temp[1])}</span>` : ''}${hab.humidity ? `<b>Humidity</b><span>${hab.humidity[0]}–${hab.humidity[1]}%</span>` : ''}<b>Activity</b><span>${sp.nocturnal ? '🌙 Nocturnal / crepuscular' : '☀️ Diurnal'}</span><b>Habitat</b><span>${esc(sp.env)}</span>${k.purpose === 'adopt' ? `<b>Adoption fee</b><span>${free ? 'Free' : price + ' 🪙'}</span>` : ''}</div>
        <div class="note-box">💡 ${esc(FUN_FACTS[sp.id] || '')}</div>
        <p class="pc-sub" style="line-height:1.45">${esc(sp.care)}</p>
        ${k.purpose === 'story' && story ? `<div class="note-box"><b>📖 ${esc(story.title)}</b><br>${esc(story.intro)}</div>` : ''}</div>
        <div class="sec"><h4>Name & sex</h4><div style="display:flex;gap:6px"><input data-in="pkName" value="${esc(k.name)}" maxlength="18" style="flex:1"><button data-a="pkRandName">🎲</button><button data-a="pkSex">${k.sex === 'f' ? '♀' : '♂'}</button></div>
        <button class="pri" style="width:100%;margin-top:8px" data-a="pkGo">${k.purpose === 'story' ? 'Begin story' : k.purpose === 'adopt' ? (free ? 'Adopt' : `Adopt for ${price} 🪙`) : 'Start sandbox'}</button></div>
      </div>`;
    $('#picker').classList.remove('hidden'); this._pkList = list;
    if (reload) this.g.loadScene({ kind: 'studio', sp: k.sp, vi: k.vi });
  },
  /* top bar with clock icon, lights, camera tools, fullscreen (#130 #80 #29 #32 #27) */
  renderTop() {
    const g = this.g, S = g.state; if (!S) return; const t = $('#top'); t.classList.remove('hidden');
    const m = { sandbox: '🧪 Sandbox', story: '📖 Story', vet: '🩺 Vet Clinic' }[g.mode];
    const speed = g.mode === 'vet' ? '' : `<span class="speed">${[0, 1, 2, 5, 10].map(s => `<button class="${(g.paused ? 0 : S.speed) === s ? 'on' : ''}" data-a="speed" data-v="${s}">${s === 0 ? '⏸' : s + '×'}</button>`).join('')}</span>`;
    const night = S.hour < 6 || S.hour >= 20;
    t.innerHTML = `<span class="brand">ZOO GARDEN</span><span class="chip">${m}</span><span class="chip" id="coins">🪙 ${coinStr(g)}</span>${g.mode !== 'vet' ? `<span class="chip" id="clock">${night ? '🌙' : '☀️'} Day ${S.day} · ${fmtHour(S.hour)}${S.raining ? ' 🌧️' : ''}</span>` : `<span class="chip">⭐ ${S.vet.rep.toFixed(1)} · ${S.vet.treated} treated · Day ${S.vet.vday || 1} (${S.vet.shift || 0}/6)</span>`}<span class="sp"></span>${speed}
      ${g.mode !== 'vet' ? `<button title="Lights on/off (L)" data-a="lights">${S.lightsOff ? '🌑' : '💡'}</button>` : ''}<button title="Reset camera (R)" data-a="camReset">🎯</button><button title="Cinematic orbit (C)" class="${g.cinematic ? 'on' : ''}" data-a="cine">🎬</button><button title="Screenshot (P)" data-a="shot">📸</button><button title="Hide UI (H)" data-a="photo">👁️</button><button title="Fullscreen" data-a="fullscreen">⛶</button><button data-a="drawer" data-v="settings">⚙️</button><button data-a="menu">☰</button>`;
    t.classList.add('glass');
  },
  renderSide() {
    const g = this.g; const s = $('#side'); if (g.mode === 'vet') { s.innerHTML = `<button data-a="drawer" data-v="store">🏥 Upgrades</button><button data-a="drawer" data-v="casebook">📒 Casebook</button><button data-a="drawer" data-v="help">❓ Help</button>`; s.classList.remove('hidden'); return; }
    const p = g.activePet(); const habBad = p && habitatStatus(p).some(h => !h.ok); const ill = p && p.illness;
    const st = g.mode === 'story' && g.state.story && !g.state.story.done ? (() => { const def = g.storyDef(); const ch = def.ch[g.state.story.chapter]; const n = ch.obj.filter((o, i) => g.objProgress(o, i) >= o.n).length; return `${n}/${ch.obj.length}`; })() : '';
    const B = (v, l, badge) => `<button data-a="drawer" data-v="${v}">${l}${badge ? `<span class="badge">${badge}</span>` : ''}</button>`;
    s.innerHTML = [B('store', '🛒 Store'), B('kitchen', '👩‍🍳 Kitchen'), B('inventory', '🎒 Inventory'), B('habitat', '🏠 Habitat', habBad ? '!' : ''), B('pets', '🐾 Pets'), B('vet', '🩺 Vet', ill ? '!' : ''), g.mode === 'story' ? B('story', '📖 Story', st) : B('sandbox', '🧪 Sandbox'), B('achievements', '🏆 Awards'), B('log', '🔔 Log'), B('help', '❓ Help')].join('');
    s.classList.remove('hidden');
  },
  /* actions with key badges and disabled reasons (#115 #116 #60 #76) */
  renderActions() {
    const g = this.g; const p = g.activePet(); const a = $('#actions'); if (!p || g.mode === 'vet') { a.classList.add('hidden'); return; }
    const acts = g.availableActions(p).concat(['call']).concat(p.tricks ? ['trick'] : []);
    a.innerHTML = acts.map((k, i) => { const why = actionBlock(g, p, k); const A = ACTIONS[k] || { call: { label: 'Call', icon: '📣' }, trick: { label: 'Show off', icon: '🌟' } }[k]; return `<button data-a="act" data-v="${k}" ${why ? 'disabled' : ''} title="${esc(why || A.label)}${i < 9 ? ' (' + (i + 1) + ')' : ''}">${i < 9 ? `<span class="kb">${i + 1}</span>` : ''}<span class="i">${A.icon}</span>${A.label}</button>`; }).join('');
    a.classList.add('glass'); a.classList.remove('hidden'); this._acts = acts;
  },
  /* pet card: tooltips, pulse, collapse, life stage, sex, trait, goals (#113 #114 #117 #138 #95) */
  renderHUD() {
    const g = this.g; if (!g.state) return;
    if (g.mode === 'vet') return this.renderVet();
    const p = g.activePet(); const pc = $('#petcard'); if (!p) { pc.classList.add('hidden'); return; }
    const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi]; const d = difficultyOf(p.sp, p.vi); const m = petMood(p); const tr = TRAITS[p.trait];
    const needs = NEED_KEYS.filter(k => (sp.needs[k] || 0) > 0).concat(['health']);
    const hab = habitatStatus(p); const ill = p.illness ? COND_BY_ID[p.illness.id] : null; const col = !!this.cardCollapsed;
    const S = g.state; let goals = '';
    if (g.mode === 'story' && S.story && !S.story.done) { const def = g.storyDef(); const ch = def.ch[S.story.chapter]; goals += `<div class="sec"><h4>📖 Ch.${S.story.chapter + 1}: ${esc(ch.title)}</h4>${ch.obj.map((o, i) => { const pr = Math.min(o.n, g.objProgress(o, i)); return `<div class="obj ${pr >= o.n ? 'dn' : ''}" title="${esc(OBJ_HINT[o.type] || '')}"><span class="ck">${pr >= o.n ? '✅' : '⬜'}</span>${OBJ_LABEL[o.type]} ${pr}/${o.n}</div>`; }).join('')}</div>`; }
    if (S.daily && S.daily.goals) goals += `<div class="sec"><h4>📅 Daily goals</h4>${S.daily.goals.map(o => `<div class="obj ${o.done ? 'dn' : ''}" title="${esc(OBJ_HINT[o.type] || '')}"><span class="ck">${o.done ? '✅' : '⬜'}</span>${OBJ_LABEL[o.type]} ${Math.min(o.n, o.prog)}/${o.n}${g.mode !== 'sandbox' ? ` <small class="pc-sub">+${o.reward}</small>` : ''}</div>`).join('')}</div>`;
    pc.innerHTML = `<div class="pc-head"><div class="pc-mood" title="Mood ${Math.round(m)}/100 — average of needs & health">${moodEmoji(m, p)}</div><div style="flex:1"><div class="pc-name">${esc(p.name)} <span class="pc-sub">${p.sex === 'f' ? '♀' : '♂'}</span></div><div class="pc-sub">${sp.emoji} ${esc(v.name)}</div><div class="stars d${d}">${stars(d)} <span class="pc-sub">${DIFF_NAME[d]}</span></div></div><button class="ghost" data-a="collapse" title="Collapse">${col ? '▸' : '▾'}</button></div>
      ${col ? '' : `<div class="pc-sub" style="margin-top:4px">${lifeStage(p)} · ${tr ? tr.emoji + ' ' + tr.label : ''} · 🤝 ${bondTitle(p.bond)}${p.streak > 1 ? ' · 🔥' + p.streak : ''}</div>
      ${needs.map(k => { const val = Math.round(p.needs[k]); return `<div class="bar ${val < 20 ? 'crit' : ''}" title="${esc(NEED_HELP[k])}"><span>${NEED_ICON[k]}</span><span>${sp.aquatic && k === 'hygiene' ? 'Water' : NEED_LABEL[k]}</span><div class="tr"><div class="fl" style="width:${val}%;background:${barColor(val)}"></div></div><span class="v">${val}</span></div>`; }).join('')}
      <div class="bar" title="Bond grows through petting, play, training and handling"><span>🤝</span><span>Bond</span><div class="tr"><div class="fl" style="width:${p.bond}%;background:#c46bff"></div></div><span class="v">${Math.round(p.bond)}</span></div>
      <div class="sec"><h4>Habitat</h4>${hab.map(h => `<div class="hab" title="Ideal: ${esc(h.range)}"><span>${h.label}</span><span class="${h.ok ? 'ok' : 'nok'}">${h.k === 'temp' ? tempStr(g, p.habitat.temp) : h.val} ${h.ok ? '✓' : '⚠'}</span></div>`).join('')}
      <div class="hab"><span>Age · weight</span><span>${p.age} d · ${p.weight > 1.25 ? 'overweight' : p.weight < 0.9 ? 'lean' : 'healthy'}</span></div>${p.tricks ? `<div class="hab"><span>Tricks</span><span>${p.tricks} 🎓</span></div>` : ''}${p.asleep ? '<div class="hab"><span>Status</span><span>💤 Sleeping</span></div>' : ''}</div>${goals}`}
      ${ill ? `<div class="alert">🤒 <b>Symptom:</b> ${esc(ill.sym)}<br><button style="margin-top:6px" data-a="drawer" data-v="vet">🩺 Visit the vet</button></div>` : ''}`;
    pc.classList.add('glass'); pc.classList.remove('hidden');
    const c = $('#coins'); if (c) { const now = g.mode === 'sandbox' ? 0 : Math.floor(S.coins); if (this._lastCoins !== undefined && now !== this._lastCoins && g.mode !== 'sandbox') this.coinFloat(now - this._lastCoins); this._lastCoins = now; c.textContent = '🪙 ' + coinStr(g); }
    const cl = $('#clock'); if (cl) { const night = S.hour < 6 || S.hour >= 20; cl.textContent = `${night ? '🌙' : '☀️'} Day ${S.day} · ${fmtHour(S.hour)}${S.raining ? ' 🌧️' : ''}`; }
    this._sideT = (this._sideT || 0) + 1; if (this._sideT % 6 === 0 && !this.drawerName) this.renderSide();
  },
  coinFloat(d) { const c = $('#coins'); if (!c) return; const r = c.getBoundingClientRect(); const e = document.createElement('div'); e.className = 'coinfloat ' + (d > 0 ? 'up' : 'down'); e.textContent = (d > 0 ? '+' : '') + d; e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = (r.bottom + 4) + 'px'; document.body.appendChild(e); setTimeout(() => e.remove(), 1300); },
  /* vet panel with vitals, hint, emergency (#103-#105) */
  renderVet() {
    const g = this.g, S = g.state, P = S.vet.patient; if (!P) return; const sp = SPECIES_BY_ID[P.sp], v = sp.variants[P.vi]; const c = COND_BY_ID[P.cond];
    const vp = $('#vetpanel'); vp.classList.add('glass'); vp.classList.remove('hidden'); const vt = P.vitals || {};
    const fv = (val, lo, hi, unit, dec = 0) => val == null ? '<span class="pc-sub">n/a</span>' : `<span><span class="${val < lo || val > hi ? 'nok' : 'ok'}">${dec ? val.toFixed(dec) : Math.round(val)} ${unit}</span> <small class="pc-sub">(${lo}–${hi})</small></span>`;
    const ref = vt.ref || [];
    vp.innerHTML = `<div class="pc-head"><div class="pc-mood">${sp.emoji}</div><div><div class="pc-name">${esc(P.name)} ${P.emergency ? '<span class="tag w">🚨 EMERGENCY</span>' : ''}</div><div class="pc-sub">${esc(v.name)} · owner: ${esc(P.owner)}</div></div></div>
      <div class="note-box">💬 "${esc(P.name)} ${esc(c.complaint)}"</div>
      ${P.done.includes('stethoscope') || P.done.includes('thermometer') || P.done.includes('visual') ? `<div class="sec"><h4>📟 Vitals monitor <span class="beat">♥</span></h4><div class="kv"><b>Heart rate</b>${fv(vt.hr, ref[0], ref[1], 'bpm')}<b>${sp.kind === 'fish' ? 'Gill rate' : 'Respiration'}</b>${fv(vt.rr, ref[2], ref[3], '/min')}<b>Temperature</b>${vt.temp == null ? `<span class="pc-sub">${sp.groups.includes('reptile') ? 'ectotherm — matches enclosure' : 'n/a'}</span>` : fv(vt.temp, ref[4], ref[5], '°C', 1)}</div></div>` : ''}
      <div class="kv"><b>Exam time</b><span>${P.time} min${P.emergency ? (P.time <= 35 ? ' ⏱️ on time' : ' ⏱️ late!') : ''}</span><b>Reputation</b><span class="stars">${stars(Math.round(S.vet.rep))}</span><b>Accuracy</b><span>${S.vet.treated ? Math.round(S.vet.correct / S.vet.treated * 100) : 0}% of ${S.vet.treated}</span><b>Perfect streak</b><span>${S.vet.streak || 0} 🔥</span><b>Earned</b><span>${S.vet.earned} 🪙</span></div>
      <div class="sec"><h4>Species notes</h4><p class="pc-sub" style="line-height:1.4">${esc(sp.care)}</p></div>
      ${P.phase === 'exam' ? `<div style="display:flex;gap:6px"><button data-a="vetHint" title="15 coins">💡 Hint</button><button class="pri" style="flex:1" data-a="vetDx" ${P.findings.length ? '' : 'disabled'}>🧠 Make a diagnosis →</button></div>` : P.phase === 'treat' ? `<button class="pri" style="width:100%" data-a="vetTx">💊 Choose treatment →</button>` : `<button class="pri" style="width:100%" data-a="vetNext">Next patient →</button>`}`;
    const fd = $('#findings'); fd.classList.add('glass'); fd.classList.remove('hidden');
    fd.innerHTML = `<h4 style="margin:0 0 8px;color:var(--mut)">📋 FINDINGS</h4>${P.findings.length ? P.findings.map(f => `<div class="find"><b>${f.emoji} ${esc(f.exam)}:</b> ${esc(f.text)}</div>`).join('') : '<p class="pc-sub">Run exams using the tools below. Each exam costs time — efficient vets earn more. Emergencies pay ×1.6 if solved within 35 minutes.</p>'}`;
    const a = $('#actions'); a.classList.add('glass'); a.classList.remove('hidden');
    a.innerHTML = P.exams.map(id => { const e = EXAMS.find(x => x.id === id); let t = e.time; if (id === 'xray' && S.owned.up_xray) t = 8; if ((id === 'blood' || id === 'fecal') && S.owned.up_lab) t = Math.round(t / 2); return `<button data-a="exam" data-v="${id}" ${P.done.includes(id) || P.phase !== 'exam' ? 'disabled' : ''}><span class="i">${e.emoji}</span>${e.name.split(' (')[0]}<span class="pc-sub">${t}m</span></button>`; }).join('');
    $('#petcard').classList.add('hidden');
  },
  /* first-run tutorial (#129) */
  tutorial() {
    const s = this.g.data.settings; if (s.tutorialDone || !this.g.state || this.g.mode === 'vet') return; s.tutorialDone = true; this.g.save();
    setTimeout(() => { if (!$('#modal').classList.contains('hidden')) return; this.modal(`<h2>👋 Welcome to Zoo Garden!</h2><p>• <b>Drag</b> to orbit, <b>scroll</b> to zoom, <b>click</b> your animal to pet it.<br>• Keep the bars on the left high — hover a bar to see how.<br>• Feed only foods tagged ✓ — some human foods are toxic!<br>• Check 🏠 Habitat for temperature, humidity and water quality.<br>• Daily goals and achievements earn coins and trophies.<br>• Keys: <b>1–9</b> actions · <b>Space</b> pause · <b>H</b> hide UI · <b>P</b> screenshot · <b>C</b> cinematic · <b>R</b> reset camera.</p><button class="pri" data-a="closeModal">Got it!</button>`); }, 600);
  },
  toast(text, kind = '') { this.logList = this.logList || []; this.logList.unshift({ t: text, k: kind, at: this.g.state ? `Day ${this.g.state.day} ${fmtHour(this.g.state.hour || 0)}` : '' }); if (this.logList.length > 60) this.logList.pop(); const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text; $('#toasts').appendChild(t); setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 450); }, kind === 'bad' ? 5200 : 3400); while ($('#toasts').children.length > 4) $('#toasts').firstChild.remove(); },
  applyPrefs() { const s = this.g.data.settings; document.documentElement.style.fontSize = ''; document.body.style.zoom = ''; document.documentElement.style.setProperty('--uiscale', s.uiScale || 1); document.body.classList.toggle('reduced', !!s.reducedMotion); document.body.classList.toggle('contrast', !!s.highContrast); const root = document.querySelectorAll('#top,#petcard,#side,#actions,#drawer,#vetpanel,#findings,#picker,#title .title-card'); root.forEach(e => e.style.zoom = s.uiScale && s.uiScale !== 1 ? s.uiScale : ''); AudioFX.vol(this.g); },
});
/* keyboard (#26-#31 #127 #135 #80) */
const _uiKey = UI.prototype.key;
UI.prototype.key = function (e) {
  const g = this.g, k = e.key;
  if (k === 'Escape' && !$('#picker').classList.contains('hidden') && $('#modal').classList.contains('hidden')) { this.A.pkBack.call(this); return; }
  if (!$('#picker').classList.contains('hidden') && this.pk) {
    const list = this._pkList || speciesList(g.edition); const si = list.findIndex(s => s.id === this.pk.sp);
    if (k === 'ArrowRight' || k === 'ArrowLeft') { e.preventDefault(); const ni = (si + (k === 'ArrowRight' ? 1 : -1) + list.length) % list.length; this.A.pkSp.call(this, list[ni].id); return; }
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); const n = SPECIES_BY_ID[this.pk.sp].variants.length; this.A.pkVar.call(this, String((this.pk.vi + (k === 'ArrowDown' ? 1 : -1) + n) % n)); return; }
  }
  const lk = k.toLowerCase();
  if (lk === 'h') { document.body.classList.toggle('photo'); return; }
  if (lk === 'p') { g.wantShot = true; return; }
  if (lk === 'c') { g.cinematic = !g.cinematic; this.renderTop(); return; }
  if (lk === 'r') { this.A.camReset.call(this); return; }
  if (lk === 'v') { g.cam.follow = !g.cam.follow; this.toast(g.cam.follow ? '🎥 Camera follows your pet' : '🎥 Free camera'); return; }
  if (lk === 'l' && g.state && g.mode !== 'vet') { this.A.lights.call(this); return; }
  if (['arrowleft', 'a'].includes(lk)) g.cam.tYaw -= 0.12; if (['arrowright', 'd'].includes(lk)) g.cam.tYaw += 0.12;
  if (['arrowup', 'w'].includes(lk)) g.cam.tPitch = clamp(g.cam.tPitch + 0.08, -0.25, 1.45); if (['arrowdown', 's'].includes(lk)) g.cam.tPitch = clamp(g.cam.tPitch - 0.08, -0.25, 1.45);
  if (k === '+' || k === '=') g.zoom(0.85); if (k === '-' || k === '_') g.zoom(1.18);
  const n = parseInt(k, 10); if (n >= 1 && n <= 9 && g.state && g.mode !== 'vet' && this._acts) { const a = this._acts[n - 1]; const p = g.activePet(); if (a && p && !actionBlock(g, p, a)) this.A.act.call(this, a); return; }
  if (k >= '1' && k <= '9') return;
  _uiKey.call(this, e);
};
/* ---------- new & upgraded drawers ---------- */
Object.assign(UI.prototype.renderers, {
  achievements(g) { const a = g.data.ach || {}; return ['🏆 Achievements', `<p class="pc-sub">${Object.keys(a).length} of ${ACHIEVEMENTS.length} unlocked</p><div class="items">${ACHIEVEMENTS.map(([id, em, name, desc]) => `<div class="item" style="${a[id] ? '' : 'opacity:.5'}"><div class="t"><span class="e">${a[id] ? em : '🔒'}</span><span>${esc(name)}</span></div><div class="d">${esc(desc)}</div>${a[id] ? `<span class="tag">Unlocked ${new Date(a[id]).toLocaleDateString()}</span>` : ''}</div>`).join('')}</div>`]; },
  casebook(g) { const cb = g.data.casebook || {}; const seen = CONDITIONS.filter(c => cb[c.id]); return ['📒 Casebook', `<p class="pc-sub">${seen.length} of ${CONDITIONS.length} conditions diagnosed. Every case you solve (or your own pets' vet visits) is recorded here.</p>${CONDITIONS.map(c => cb[c.id] ? `<div class="recipe"><h3>${esc(c.name)} <span class="tag n">×${cb[c.id]}</span></h3><div class="pc-sub">Affects: ${esc(c.g.join(', ') || 'any')} · Severity ${'●'.repeat(c.sev)}</div><div class="kv" style="margin-top:6px">${Object.entries(c.f).map(([k, v]) => `<b>${esc((EXAMS.find(e => e.id === k) || { name: k }).name)}</b><span>${esc(v)}</span>`).join('')}<b>Treatment</b><span>${esc(c.tx)}</span></div></div>` : `<div class="recipe" style="opacity:.45"><h3>❓ Undiscovered condition</h3></div>`).join('')}`]; },
  petpedia(g) {
    const sel = this.ppSp || speciesList(g.edition)[0].id; const sp = SPECIES_BY_ID[sel];
    return ['📚 Petpedia', `<div class="tabs">${speciesList(g.edition).map(s => `<button class="${s.id === sel ? 'on' : ''}" data-a="ppSp" data-v="${s.id}">${s.emoji} ${esc(s.name)}</button>`).join('')}</div>
      <div class="note-box">💡 ${esc(FUN_FACTS[sp.id] || '')}</div><p style="line-height:1.5">${esc(sp.care)}</p>
      <div class="kv"><b>Lifespan</b><span>${esc(sp.life)}</span><b>Diet</b><span>${esc(sp.diet.join(', '))}</span><b>Temperature</b><span>${sp.temp ? tempStr(g, sp.temp[0]) + ' – ' + tempStr(g, sp.temp[1]) : '—'}</span><b>Activity</b><span>${sp.nocturnal ? 'Nocturnal' : 'Diurnal'}</span><b>Never feed</b><span>${toxicListFor(sp).map(esc).join(', ')}</span></div>
      <h4 style="color:var(--mut);margin-top:12px">${sp.variants.length} BREEDS / MORPHS</h4><div class="items">${sp.variants.map((v, i) => `<div class="item"><div class="t"><span>${esc(v.name)}</span></div><div class="stars">${stars(difficultyOf(sp.id, i))}</div><div class="pc-sub">${esc(v.pattern || '')}${v.temp ? ' · ' + v.temp.join('–') + ' °C' : ''}${v.marine ? ' · marine' : ''}</div><button data-a="ppView" data-v="${sp.id}:${i}">👁️ View</button></div>`).join('')}</div>`];
  },
  log() { const L = this.logList || []; return ['🔔 Notifications', L.length ? L.map(e => `<div class="find" style="border-left:3px solid ${e.k === 'bad' ? 'var(--bad)' : e.k === 'good' ? 'var(--acc2)' : e.k === 'warn' ? 'var(--warn)' : 'var(--line)'}"><small class="pc-sub">${esc(e.at)}</small><br>${esc(e.t)}</div>`).join('') : '<p class="pc-sub">Nothing yet.</p>']; },
});
const _rStore = UI.prototype.renderers.store, _rInv = UI.prototype.renderers.inventory, _rPets = UI.prototype.renderers.pets, _rSandbox = UI.prototype.renderers.sandbox, _rSettings = UI.prototype.renderers.settings, _rHabitat = UI.prototype.renderers.habitat;
UI.prototype.renderers.store = function (g, p, sp, v) {
  const S = g.state;
  if (g.mode === 'vet') { const ups = ITEMS.filter(i => i.cat === 'clinic'); return ['🏥 Clinic upgrades', `<p class="pc-sub">Balance: ${Math.floor(S.coins)} 🪙</p><div class="items">${ups.map(it => `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div class="d">${esc(it.desc)}</div><div class="b"><span>${it.price} 🪙</span>${S.owned[it.id] ? '<span class="tag">Installed</span>' : `<button data-a="buy" data-v="${it.id}">Buy</button>`}</div></div>`).join('')}</div>`]; }
  if (this.shopTab === 'mine' && sp) {
    const list = ITEMS.filter(i => (i.cat === 'food' && dietMatch(sp, v, i) === 'ok') || (i.cat === 'toy' && i.for.includes(sp.id)) || (i.cat === 'habitat'));
    const [t, body] = _rStore.call(this, g, p, sp, v); const head = body.split('<div class="items">')[0];
    return [t, this.storeHead(g) + head + this.itemGrid(g, list, p, sp, v)];
  }
  const [t, body] = _rStore.call(this, g, p, sp, v);
  let b = body.replace('<div class="tabs">', `<div class="tabs"><button class="${this.shopTab === 'mine' ? 'on' : ''}" data-a="shopTab" data-v="mine">⭐ For ${p ? esc(p.name) : 'my pet'}</button>`);
  if (this.shopQ) { const all = ITEMS.concat(INGREDIENTS).filter(i => i.cat !== 'clinic' && i.name.toLowerCase().includes(this.shopQ.toLowerCase())); const head = b.split('<div class="items">')[0]; b = head + this.itemGrid(g, all, p, sp, v); }
  return [t, this.storeHead(g) + b];
};
UI.prototype.storeHead = function (g) { return `<div style="display:flex;gap:6px;margin-bottom:8px;align-items:center"><input class="search" style="flex:1" placeholder="🔍 Search the store…" data-in="shopQ" value="${esc(this.shopQ || '')}"><span class="chip tag n">🪙 ${coinStr(g)}</span></div>`; };
UI.prototype.itemGrid = function (g, list, p, sp, v) {
  const S = g.state;
  const tagFor = it => { if (!sp) return ''; if (it.cat === 'food' || it.cat === 'snack') { if (isToxic(sp, it)) return '<span class="tag w">☠ toxic</span>'; const m = dietMatch(sp, v, it); return m === 'ok' ? `<span class="tag">✓ ${esc(p.name)}</span>` : m === 'snack' ? '<span class="tag w">junk</span>' : '<span class="tag n">not suitable</span>'; } if (it.cat === 'toy') return it.for.includes(sp.id) ? `<span class="tag">✓ ${esc(p.name)}</span>` : '<span class="tag n">other pets</span>'; return ''; };
  return `<div class="items">${list.map(it => { const own = ['toy', 'habitat', 'accessory'].includes(it.cat) ? !!S.owned[it.id] : false; const have = S.inv[it.id] || 0;
    return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div class="d">${esc(it.desc || '')}${it.qty > 1 ? ` (pack of ${it.qty})` : ''}</div><div>${tagFor(it)} ${have ? `<span class="tag n">have ${have}</span>` : ''}</div><div class="b"><span>${g.mode === 'sandbox' ? 'Free' : it.price + ' 🪙'}</span>${own ? '<span class="tag">Owned</span>' : `<span><button data-a="buy" data-v="${it.id}">Buy</button>${['grocery', 'food', 'snack', 'health'].includes(it.cat) ? ` <button data-a="buy5" data-v="${it.id}">×5</button> <button data-a="buy10" data-v="${it.id}">×10</button>` : ''}</span>`}</div></div>`; }).join('')}</div>`;
};
UI.prototype.renderers.inventory = function (g, p) {
  const S = g.state; const inv = Object.keys(S.inv).filter(k => S.inv[k] > 0 && ITEM_BY_ID[k]); const groups = { food: '🍖 Food', meal: '🍲 Home-made meals', grocery: '🥕 Ingredients', snack: '🍫 Snacks', health: '💊 Health' };
  let body = Object.entries(groups).map(([cat, label]) => { const items = inv.filter(k => ITEM_BY_ID[k].cat === cat); if (!items.length) return ''; return `<h4 style="color:var(--mut)">${label}</h4><div class="items">${items.map(k => { const it = ITEM_BY_ID[k]; const usable = it.cat === 'health'; const feed = ['food', 'snack', 'meal'].includes(it.cat); return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div><div class="b"><span class="tag n">×${S.inv[k]}</span>${usable ? `<button data-a="use" data-v="${k}">Use</button>` : feed ? `<button data-a="feedItem" data-v="${k}">Feed</button>` : ''}</div></div>`; }).join('')}</div>`; }).join('') || '<p class="pc-sub">No consumables.</p>';
  const [, rest] = _rInv.call(this, g, p); const owned = rest.split('OWNED EQUIPMENT & TOYS</h4>')[1] || '';
  return ['🎒 Inventory', body + `<h4 style="color:var(--mut);margin-top:14px">🧸 OWNED EQUIPMENT & TOYS</h4>` + owned];
};
UI.prototype.renderers.pets = function (g) { const [t, b] = _rPets.call(this, g); return [t, b.replace(/<button data-a="rename" data-v="([^"]+)">✏️<\/button>/g, '<button data-a="journal" data-v="$1" title="Journal">📔</button> <button data-a="rename" data-v="$1">✏️</button>') + `<p class="pc-sub">${g.state.pets.length}/12 animals</p>`]; };
UI.prototype.renderers.habitat = function (g, p, sp, v) {
  const [t, b0] = _rHabitat.call(this, g, p, sp, v); const hab = habitatFor(sp, v); let b = b0;
  if (hab.humidity) { const hi = g.state.owned.humidifier ? 85 : 50; b = b.replace('<div class="sec"><h4>Status</h4>', `<div class="sec"><h4>Humidity target: ${p.habitat.setHum}% (now ${Math.round(p.habitat.humidity)}%)</h4><input type="range" min="25" max="${hi}" step="1" value="${Math.min(hi, p.habitat.setHum)}" data-in="hum" style="width:100%"><div class="pc-sub">${g.state.owned.humidifier ? 'Humidifier installed.' : 'Buy a humidifier for targets above 50%.'} Misting gives a quick boost.</div></div><div class="sec"><h4>Status</h4>`); }
  b = b.replace(/Thermostat: (\d+) °C \(now ([\d.]+) °C\)/, (m, a, c) => `Thermostat: ${tempStr(g, +a)} (now ${tempStr(g, +c)})`);
  return [t, b + `<div class="sec"><h4>Lighting</h4><button data-a="lights">${g.state.lightsOff ? '💡 Turn lights on' : '🌑 Turn lights off'}</button> <span class="pc-sub">Lights off helps animals sleep (+35% rest).</span></div>`];
};
UI.prototype.renderers.sandbox = function (g) { const S = g.state; const [t, b] = _rSandbox.call(this, g); return [t, b.replace('</div><p class="pc-sub">', `<span>Difficulty override</span><select data-in="sbDiff">${[0, 1, 2, 3, 4, 5].map(d => `<option value="${d}" ${(S.diffOverride || 0) === d ? 'selected' : ''}>${d ? stars(d) : 'Normal'}</option>`).join('')}</select><span>Giant mode: ×${(S.petScale || 1).toFixed(1)}</span><input type="range" min="0.5" max="3" step="0.1" value="${S.petScale || 1}" data-in="sbScale"><span>Skip time</span><span><button data-a="sbTime" data-v="7">🌅 Morning</button> <button data-a="sbTime" data-v="21">🌙 Night</button></span><span>Weather</span><button data-a="sbRain">${S.raining ? '🌧️ Rain' : '☀️ Clear'}</button><span>Stock every food</span><button data-a="sbStock">📦 Fill pantry</button></div><p class="pc-sub">`)]; };
UI.prototype.renderers.settings = function (g) {
  const [t, b] = _rSettings.call(this, g); const s = g.data.settings;
  const sl = (k, min, max, st, def, label) => `<span>${label}</span><span><input type="range" data-in="set" data-k="${k}" min="${min}" max="${max}" step="${st}" value="${s[k] ?? def}"><small>${s[k] ?? def}</small></span>`;
  const tg = (k, label, def = false) => `<span>${label}</span><button data-a="toggleSet" data-v="${k}">${(s[k] ?? def) ? 'On' : 'Off'}</button>`;
  const extra = `<div class="sec"><h4>Image</h4><div class="settings-grid">${sl('exposure', 0.4, 2, 0.05, 1, 'Brightness / exposure')}${sl('saturation', 0, 2, 0.05, 1, 'Saturation')}${sl('warmth', -1, 1, 0.05, 0, 'Colour temperature')}${sl('vignette', 0, 1.5, 0.05, 0.55, 'Vignette')}${sl('bloomAmt', 0, 3, 0.1, 1, 'Bloom intensity')}${sl('fov', 30, 90, 1, 49, 'Field of view (°)')}${tg('grain', 'Film grain')}</div></div>
    <div class="sec"><h4>Performance</h4><div class="settings-grid"><span>Frame-rate cap</span><select data-in="setSel" data-k="fpsCap">${[[0, 'Unlimited'], [30, '30 FPS'], [60, '60 FPS'], [120, '120 FPS']].map(([v, l]) => `<option value="${v}" ${(s.fpsCap || 0) == v ? 'selected' : ''}>${l}</option>`).join('')}</select>${tg('dynRes', 'Dynamic resolution')}<span>Recommended for this device</span><button data-a="preset" data-v="auto">↺ Reset to Auto</button></div></div>
    <div class="sec"><h4>Controls & accessibility</h4><div class="settings-grid">${sl('sens', 0.3, 2.5, 0.1, 1, 'Mouse sensitivity')}${sl('uiScale', 0.75, 1.4, 0.05, 1, 'UI scale')}${tg('reducedMotion', 'Reduced motion')}${tg('highContrast', 'High contrast')}${tg('autoPause', 'Pause when window loses focus')}<span>Temperature units</span><button data-a="units">${s.units === 'F' ? '°F' : '°C'}</button></div></div>
    <div class="sec"><h4>Audio</h4><div class="settings-grid">${sl('volume', 0, 1, 0.05, 0.7, 'Master volume')}${tg('clickSound', 'UI click sounds', true)}${tg('ambient', 'Ambient soundscape', true)}</div></div>
    <div class="sec"><h4>Saves</h4><button data-a="exportSave">💾 Export save file</button> <button data-a="importSave">📂 Import save file</button></div>`;
  return [t, b.replace('<div class="sec"><h4>General</h4>', extra + '<div class="sec"><h4>General</h4>')];
};
/* ---------- new actions ---------- */
Object.assign(UI.prototype.A, {
  pkRand() { const list = this._pkList || speciesList(this.g.edition); const sp = pick(list); this.pk.sp = sp.id; this.pk.vi = randi(0, sp.variants.length - 1); this.pk.q = ''; this.renderPicker(true); },
  pkSort() { this.pk.sort = { default: 'diff', diff: 'name', name: 'default' }[this.pk.sort || 'default']; this.renderPicker(false); },
  pkEasy() { this.pk.easy = !this.pk.easy; this.renderPicker(true); },
  pkSex() { this.pk.sex = this.pk.sex === 'f' ? 'm' : 'f'; this.renderPicker(false); },
  collapse() { this.cardCollapsed = !this.cardCollapsed; this.renderHUD(); },
  lights() { const S = this.g.state; S.lightsOff = !S.lightsOff; if (this.g.scene) { this.g.scene.env.lightsOff = S.lightsOff; this.g.scene.env.setHour(S.hour); } this.renderTop(); this.toast(S.lightsOff ? '🌑 Lights off — sleepy time' : '💡 Lights on'); },
  camReset() { const g = this.g, sc = g.scene; if (!sc) return; const c = sc.env.cam; g.cam.tDist = clamp(c.dist, c.min, c.max); g.cam.tPitch = 0.3; g.cam.follow = true; },
  cine() { this.g.cinematic = !this.g.cinematic; this.renderTop(); },
  shot() { this.g.wantShot = true; },
  photo() { document.body.classList.add('photo'); this.toast('👁️ UI hidden — press H to bring it back'); },
  fullscreen() { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { } },
  buy10(id) { if (this.g.buy(id, 10)) { this.toast(`Bought 10× ${ITEM_BY_ID[id].name}`); this.renderDrawer(); this.renderTop(); } },
  journal(id) { const p = this.g.state.pets.find(x => x.id === id); if (!p) return; const sp = SPECIES_BY_ID[p.sp]; const st = p.stats || {}; const tr = TRAITS[p.trait];
    this.modal(`<h2>📔 ${esc(p.name)}'s journal</h2><div class="kv"><b>Species</b><span>${sp.emoji} ${esc(sp.variants[p.vi].name)}</span><b>Sex</b><span>${p.sex === 'f' ? '♀ Female' : '♂ Male'}</span><b>Personality</b><span>${tr ? tr.emoji + ' ' + tr.label : '—'}</span><b>Life stage</b><span>${lifeStage(p)} (${p.age} days)</span><b>Bond</b><span>${Math.round(p.bond)} — ${bondTitle(p.bond)}</span><b>Favourite food</b><span>${p.favKnown && p.fav ? esc(ITEM_BY_ID[p.fav].name) : '❓ not discovered yet'}</span><b>Tricks</b><span>${p.tricks ? Array.from({ length: p.tricks }, (_, i) => trickName(sp, i + 1)).map(esc).join(', ') : 'none yet'}</span><b>Care streak</b><span>${p.streak || 0} days</span>
      <b>Meals</b><span>${st.fed || 0} (${st.homemade || 0} home-made)</span><b>Play sessions</b><span>${st.played || 0}</span><b>Cuddles</b><span>${st.petted || 0}</span><b>Grooming</b><span>${st.groomed || 0}</span><b>Cleanings</b><span>${st.cleaned || 0}</span><b>Training</b><span>${st.trained || 0}</span><b>Walks</b><span>${st.walks || 0}</span><b>Vet visits</b><span>${st.vet || 0}</span></div><button class="pri" style="margin-top:12px" data-a="closeModal">Close</button>`); },
  ppSp(id) { this.ppSp = id; this.renderDrawer(); },
  ppView(v) { const [sp, i] = v.split(':'); if (this.g.state) { this.toast('Preview is available from the title screen or the adopt screen.'); return; } this.g.loadScene({ kind: 'studio', sp, vi: +i }); $('#title').classList.add('hidden'); this.toast('Press Esc or ✕ to return'); this._ppPreview = true; },
  vetHint() { this.g.vetHint(); this.renderTop(); },
  units() { const s = this.g.data.settings; s.units = s.units === 'F' ? 'C' : 'F'; this.g.save(); this.renderDrawer(); },
  sbTime(h) { this.g.state.hour = +h; this.g.scene && this.g.scene.env.setHour(+h); this.renderDrawer(); },
  sbRain() { const S = this.g.state; S.raining = !S.raining; this.g.scene && this.g.scene.env.setWeather(S.raining); this.renderDrawer(); },
  sbStock() { const S = this.g.state; for (const it of ITEMS) if (it.cat === 'food') S.inv[it.id] = (S.inv[it.id] || 0) + it.qty; for (const it of INGREDIENTS) S.inv[it.id] = (S.inv[it.id] || 0) + 5; this.toast('📦 Pantry stocked'); this.renderDrawer(); },
  exportSave() { this.g.save(); const blob = new Blob([JSON.stringify(this.g.data, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'zoogarden-save.json'; document.body.appendChild(a); a.click(); a.remove(); this.toast('💾 Save exported'); },
  importSave() { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json'; inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d.slots || !d.settings) throw new Error('Not a Menagerie save'); this.g.data = d; this.g.migrate(); this.g.save(); this.toast('📂 Save imported', 'good'); this.g.applyQuality(); this.applyPrefs(); this.showTitle(); } catch (e) { this.toast('Import failed: ' + e.message, 'bad'); } }; r.readAsText(f); }; inp.click(); },
});
const _A = UI.prototype.A;
const _pkGo = _A.pkGo; _A.pkGo = function () { const g = this.g; if (this.pk.purpose === 'adopt' && g.state && g.state.pets.length >= 12) { this.toast('🏡 You can care for up to 12 animals at once.', 'warn'); return; } g._sex = this.pk.sex; this.busy(() => { _pkGo.call(this); g._sex = null; }); };
const _pkSp = _A.pkSp; _A.pkSp = function (id) { this.busy(() => _pkSp.call(this, id), 'Generating ' + SPECIES_BY_ID[id].name.toLowerCase() + '…'); };
const _pkVar = _A.pkVar; _A.pkVar = function (i) { this.busy(() => _pkVar.call(this, i), 'Generating ' + SPECIES_BY_ID[this.pk.sp].variants[+i].name + '…'); };
const _switchPet = _A.switchPet; _A.switchPet = function (id) { this.busy(() => _switchPet.call(this, id)); };
const _continue = _A.continue; _A.continue = function (m) { this.busy(() => _continue.call(this, m)); };
const _act = _A.act; _A.act = function (a) { if (a === 'call' || a === 'trick') { this.g.doAction(a); return; } return _act.call(this, a); };
const _toggleSet = _A.toggleSet; _A.toggleSet = function (k) { const s = this.g.data.settings; if (k === 'clickSound' || k === 'ambient') { s[k] = s[k] === false ? true : false; if (k === 'ambient') AudioFX.ambient(null, false); this.g.save(); this.renderDrawer(); return; } _toggleSet.call(this, k); this.applyPrefs(); if (k === 'sound') { AudioFX.init(this.g); AudioFX.vol(this.g); if (!s.sound) AudioFX.ambient(null, false); } };
const _vetPickTx = _A.vetPickTx; _A.vetPickTx = function (i) {
  const S = this.g.state; const P = S.vet.patient; const r = this.g.treat(P.txOpts[+i]); const c = r.cond;
  this.modal(`<h2>${r.dxOK && r.txOK ? '🎉 Perfect care!' : r.dxOK ? '👍 Right diagnosis' : '😬 Missed diagnosis'}</h2><div class="kv"><b>Condition</b><span>${esc(c.name)} ${r.dxOK ? '✅' : '❌'}</span><b>Treatment</b><span>${esc(r.tx)} ${r.txOK ? '✅' : '❌'}</span><b>Earned</b><span>${r.pay} 🪙${r.bonus ? ` (incl. 🔥 streak bonus ${r.bonus})` : ''}${P.emergency ? (P.time <= 35 ? ' · 🚨 on-time bonus' : ' · 🚨 too slow') : ''}</span></div>
    <div class="sec"><h4>📖 Learn more — what gave it away</h4>${Object.entries(c.f).map(([k, v]) => `<div class="find"><b>${esc((EXAMS.find(e => e.id === k) || { name: k }).name)}:</b> ${esc(v)}</div>`).join('')}<p class="pc-sub">Typical symptom: ${esc(c.sym)} · Severity ${'●'.repeat(c.sev)}</p></div>
    <button class="pri" style="margin-top:12px" data-a="vetNext">Next patient →</button>`); this.renderTop(); this.renderVet(); };
const _vetNext = _A.vetNext; _A.vetNext = function () { const V = this.g.state.vet; if ((V.shift || 0) >= 6) { const earn = V.shiftEarn || 0; V.vday = (V.vday || 1) + 1; V.shift = 0; V.shiftEarn = 0; this.g.save(); this.modal(`<h2>🌙 End of shift — Day ${V.vday - 1}</h2><div class="kv"><b>Patients</b><span>6</span><b>Earned today</b><span>${earn} 🪙</span><b>Reputation</b><span class="stars">${stars(Math.round(V.rep))} ${V.rep.toFixed(2)}</span><b>Accuracy</b><span>${Math.round(V.correct / Math.max(1, V.treated) * 100)}%</span></div><p class="pc-sub">Spend your earnings on 🏥 Upgrades to speed up exams.</p><button class="pri" data-a="vetNext2">Start Day ${V.vday} →</button>`); return; } _vetNext.call(this); };
_A.vetNext2 = function () { _vetNext.call(this); };
const _closeDrawer = UI.prototype.closeDrawer; UI.prototype.closeDrawer = function () { _closeDrawer.call(this); if (this._ppPreview && !this.g.state) { this._ppPreview = false; this.showTitle(); } };
const _ownDx = _A.ownDx; _A.ownDx = function (id) { const p = this.g.activePet(); if (p && p.illness) this.g.caseSeen(p.illness.id); return _ownDx.call(this, id); };
const _drawer = _A.drawer; _A.drawer = function (n) { if (n === 'vet' && this.g.mode !== 'vet' && this.g.state) { this.busy(() => _drawer.call(this, n), 'Driving to the vet…'); return; } return _drawer.call(this, n); };
Object.assign(UI.prototype.IN, {
  set(v, el) { const k = el.dataset.k; this.g.data.settings[k] = +v; const sm = el.nextElementSibling; if (sm) sm.textContent = v; if (k === 'uiScale' || k === 'volume') this.applyPrefs(); this.g.save(); },
  setSel(v, el) { this.g.data.settings[el.dataset.k] = +v; this.g.save(); },
  hum(v) { const p = this.g.activePet(); p.habitat.setHum = +v; },
  shopQ(v) { this.shopQ = v; const el = document.activeElement; const pos = el.selectionStart; this.renderDrawer(); const inp = $('#drawer .search'); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); } },
  sbDiff(v) { this.g.state.diffOverride = +v; },
  sbScale(v) { this.g.state.petScale = +v; const sm = document.querySelector('#drawer .settings-grid'); },
});
