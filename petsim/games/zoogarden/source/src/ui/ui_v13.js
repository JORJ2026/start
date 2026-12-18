'use strict';
/* ===== v1.3: splash, mobile mode, zoom controls, encyclopedia, square 2026 UI ===== */
const CREDIT = 'Produced by Jack Orville Rose Jr';
const ENC_GROUPS = [['Primates', ['ape', 'monkey', 'lemur']], ['Carnivores', ['raccoon', 'weasel', 'fennec', 'redpanda', 'skunk', 'otter', 'kinkajou', 'fox', 'wildcat', 'meerkat']], ['Rodents & small mammals', ['squirrel', 'mouse', 'rat', 'hamster', 'chinchilla', 'hedgehog', 'capybara', 'rabbit', 'guineapig', 'gerbil', 'degu']], ['Hoofed & marsupials', ['deer', 'possum', 'glider', 'wallaby']], ['Birds', ['bird']], ['Reptiles & amphibians', ['snake', 'beardie', 'lizard', 'tortoise', 'frog', 'axolotl']], ['Fish', ['fish']], ['Cats & dogs', ['cat', 'dog']]];
function breedInfo(sp, v) {
  if (!sp || !v) return null;
  if (sp.id === 'cat' || sp.id === 'dog') { const a = (sp.id === 'cat' ? CAT_INFO : DOG_INFO)[v.name]; if (!a) return null; return { origin: a[0], type: a[1], temper: a[2], health: a[3], sci: sp.id === 'cat' ? 'Felis catus' : 'Canis familiaris', status: 'DOM' }; }
  const a = BREED_INFO[sp.id] && BREED_INFO[sp.id][v.name]; if (!a) return null;
  return { origin: a[0], sci: a[1], status: a[2] || (SPECIES_INFO[sp.id] ? '' : ''), note: a[3] };
}
const iucnBadge = code => { const i = IUCN[code]; return i ? `<span class="iucn" style="color:${i[1]}" title="IUCN Red List / status">${esc(i[0])}</span>` : ''; };
const fmtSize = m => m < 0.1 ? (m * 100).toFixed(1) + ' cm' : m < 1 ? Math.round(m * 100) + ' cm' : m.toFixed(1) + ' m';

/* ---------- splash ---------- */
(function splash() {
  const el = document.getElementById('splash'); if (!el) return; const stat = document.getElementById('splashstat'); const t0 = performance.now(); let gone = false;
  const steps = ['Booting renderer…', 'Compiling shaders…', 'Growing fur shells…', 'Seeding habitats…', 'Waking the animals…', 'Ready'];
  let i = 0; const iv = setInterval(() => { if (stat) stat.textContent = steps[Math.min(i++, steps.length - 1)]; }, 380);
  const hide = () => { if (gone) return; gone = true; clearInterval(iv); el.classList.add('out'); setTimeout(() => el.remove(), 700); };
  el.addEventListener('click', () => { if (performance.now() - t0 > 600) hide(); });
  window.addEventListener('keydown', () => { if (performance.now() - t0 > 600) hide(); }, { once: true });
  window.addEventListener('load', () => setTimeout(hide, Math.max(300, 2600 - (performance.now() - t0))));
  setTimeout(hide, 4200);
})();

/* ---------- mobile mode ---------- */
UI.prototype.isMobile = function () {
  const m = this.g.data.settings.uiMode || 'auto'; if (m === 'phone') return true; if (m === 'desktop') return false;
  return (window.matchMedia && matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) < 900) || innerWidth < 700;
};
UI.prototype.applyMobile = function () {
  const on = this.isMobile(); document.body.classList.toggle('mobile', on); document.documentElement.style.setProperty('--vh', innerHeight * 0.01 + 'px');
  if (on) document.querySelectorAll('#top,#petcard,#side,#actions,#drawer,#vetpanel,#findings,#picker,#title .title-card').forEach(e => e.style.zoom = ''); // ui scale is a desktop-only setting
};
(function mobileInit() {
  const mk = (id, html, cls) => { const d = document.createElement('div'); d.id = id; if (cls) d.className = cls; d.innerHTML = html; document.body.appendChild(d); return d; };
  mk('zoomdock', `<button data-a="zoomIn" title="Zoom in (+)" aria-label="Zoom in">+</button><div class="zv"><input type="range" min="0" max="100" step="1" value="50" data-in="zoomSlider" aria-label="Zoom"></div><div class="zp" id="zoomp">100%</div><button data-a="zoomOut" title="Zoom out (−)" aria-label="Zoom out">−</button><button data-a="zoomOverview" title="Whole play area (O)" aria-label="Show whole play area">⤢</button><button data-a="zoomFocus" title="Focus your pet (G)" aria-label="Focus pet">◎</button><button data-a="fullscreen" title="Fullscreen" aria-label="Fullscreen">⛶</button>`, 'hidden');
  mk('morebtn', `<span class="i">☰</span>More`, 'hidden').outerHTML; const mb = document.getElementById('morebtn'); mb.setAttribute('data-a', 'sideToggle'); mb.classList.add('glass'); mb.tagName; mb.setAttribute('role', 'button');
  const m = document.getElementById('morebtn'); m.style.cssText = ''; m.className = 'glass hidden';
  document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el) { if (document.body.classList.contains('side-open') && !e.target.closest('#side')) document.body.classList.remove('side-open'); return; }
    if (document.body.classList.contains('mobile') && !(window.MENAGERIE && MENAGERIE.game.data.settings.haptics === false) && navigator.vibrate) { try { navigator.vibrate(8); } catch (_) { } }
    if (document.body.classList.contains('side-open') && el.closest('#side')) document.body.classList.remove('side-open'); }, true);
  window.addEventListener('resize', () => { if (window.MENAGERIE) MENAGERIE.ui.applyMobile(); });
  window.addEventListener('orientationchange', () => setTimeout(() => window.MENAGERIE && MENAGERIE.ui.applyMobile(), 250));
})();
const _applyPrefs13 = UI.prototype.applyPrefs; UI.prototype.applyPrefs = function () { _applyPrefs13.call(this); this.applyMobile(); };
const _openDrawer13 = UI.prototype.openDrawer; UI.prototype.openDrawer = function (n) { document.body.classList.remove('side-open'); _openDrawer13.call(this, n); };
const _renderDrawer13 = UI.prototype.renderDrawer; UI.prototype.renderDrawer = function () { _renderDrawer13.call(this); const d = $('#drawer'); d.classList.toggle('wide', this.drawerName === 'petpedia'); };
const _showTitle13 = UI.prototype.showTitle;
UI.prototype.showTitle = function () {
  document.body.classList.remove('side-open', 'pc-open'); _showTitle13.call(this);
  document.querySelectorAll('#title .mode').forEach((m, i) => m.setAttribute('data-n', '0' + (i + 1)));
  const foot = $('#title .title-foot'); if (foot) { foot.innerHTML = `<button data-a="drawer" data-v="settings">⚙ Graphics: ${esc(this.g.Q.label)}</button><button data-a="drawer" data-v="petpedia">📚 Encyclopedia</button><button data-a="drawer" data-v="help">? How to play</button><button data-a="fullscreen">⛶ Fullscreen</button><span style="flex:1"></span><span class="credit">${CREDIT}</span>`; }
};

/* ---------- zoom dock ---------- */
Object.assign(UI.prototype.A, {
  zoomIn() { this.g.zoom(0.8); }, zoomOut() { this.g.zoom(1.25); }, zoomOverview() { this.g.overview(); }, zoomFocus() { const g = this.g; g.focusPet(g.cam.tDist > (g.zoomLimits()[0] * 3)); },
  fullscreen() { const d = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen).call(d); } catch (e) { this.toast('Fullscreen is not available here.', 'warn'); } },
  sideToggle() { document.body.classList.toggle('side-open'); },
  pcToggle() { if (document.body.classList.contains('mobile')) document.body.classList.toggle('pc-open'); },
  encOpen(v) { const [sp, i] = v.split(':'); this.enc = { sp, br: i === '' || i == null ? null : +i, q: '' }; this.encScroll = true; if (this.drawerName === 'petpedia') this.renderDrawer(); else this.openDrawer('petpedia'); },
  encPet() { const p = this.g.activePet(); if (p) this.A.encOpen.call(this, p.sp + ':' + p.vi); },
  encSp(id) { this.enc = { sp: id, br: null, q: '' }; this.encTop = true; this.renderDrawer(); },
  encBr(i) { this.enc = Object.assign(this.enc || {}, { br: this.enc && this.enc.br === +i ? null : +i }); this.encScroll = true; this.renderDrawer(); },
  encView(v) { const [sp, i] = v.split(':'); if (this.g.state) { this.toast('Open the title screen or the adopt screen to preview a breed in 3D.', 'warn'); return; } this.closeDrawer(); this.g.loadScene({ kind: 'studio', sp, vi: +i }); },
});
Object.assign(UI.prototype.IN, {
  zoomSlider(v) { this.g.setZoom01(1 - (+v) / 100); },
  encQ(v) { this.enc = Object.assign(this.enc || {}, { q: v }); const el = document.activeElement; const pos = el && el.selectionStart; this.renderDrawer(); const inp = $('#drawer .enc-bar input'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (_) { } } },
  uiMode(v) { this.g.data.settings.uiMode = v; this.g.save(); this.applyMobile(); },
});
const _frame13 = UI.prototype.frame;
UI.prototype.frame = function (dt) {
  _frame13.call(this, dt); const g = this.g; this._mT = (this._mT || 0) + dt;
  if (this._mT > 0.25) { this._mT = 0;
    const inGame = !!g.scene && $('#title').classList.contains('hidden') && !document.body.classList.contains('photo'); const zd = $('#zoomdock'); zd.classList.toggle('hidden', !inGame);
    if (inGame) { const s = $('#zoomdock input'); if (s && document.activeElement !== s) s.value = Math.round((1 - clamp(g.zoom01(), 0, 1)) * 100); const sc = g.scene; const ref = sc.env.cam.dist || 1; $('#zoomp').textContent = Math.round(ref / g.cam.tDist * 100) + '%'; }
    const hudOn = !!g.state && $('#picker').classList.contains('hidden') && !this.drawerName && $('#title').classList.contains('hidden') && !document.body.classList.contains('photo');
    $('#morebtn').classList.toggle('hidden', !hudOn || !document.body.classList.contains('mobile'));
    if (!document.body.classList.contains('mobile') && document.body.classList.contains('side-open')) document.body.classList.remove('side-open');
  }
};
/* gestures: double-tap = focus / overview, long-press = quick feed */
(function gestures() {
  const wire = () => { const g = window.MENAGERIE && MENAGERIE.game; if (!g) return setTimeout(wire, 100);
    const onPet = (x, y) => { const sc = g.scene; if (!sc) return false; const r = g.R.ray(x, y); const ctr = sc.rig.kind === 'snake' ? sc.rig.head.worldPos() : v3.add(sc.actor.pos, sc.rig.center); const rad = sc.rig.dims.radius * 0.9 + 0.02; const oc = v3.sub(r.o, ctr); const b = v3.dot(oc, r.d), c = v3.dot(oc, oc) - rad * rad; return b * b - c >= 0 && -b > 0; };
    g.onDoubleTap = (x, y) => { if (onPet(x, y)) g.focusPet(true); else if (g.cam.tDist < g.zoomLimits()[1] * 0.5) g.overview(); else g.focusPet(false); };
    g.onLongPress = (x, y) => { if (!g.state || !g.scene || g.scene.kind !== 'pet' || !onPet(x, y)) return; if (navigator.vibrate) try { navigator.vibrate(18); } catch (_) { } const p = g.activePet(); const sp = SPECIES_BY_ID[p.sp], v = sp.variants[p.vi];
      const cands = [p.fav].concat(Object.keys(g.state.inv)).filter(id => id && ITEM_BY_ID[id] && (g.mode === 'sandbox' || g.state.inv[id] > 0) && ['food', 'meal'].includes(ITEM_BY_ID[id].cat) && dietMatch(sp, v, ITEM_BY_ID[id]) === 'ok');
      if (cands.length) { g.interact('feed', cands[0]); MENAGERIE.ui.toast(`🍖 Quick-feeding ${ITEM_BY_ID[cands[0]].name}`); } else MENAGERIE.ui.toast('No suitable food in your inventory.', 'warn'); };
  }; wire();
})();
const _key13 = UI.prototype.key;
UI.prototype.key = function (e) { const g = this.g; if (!e.ctrlKey && !e.metaKey && !e.altKey) { if (e.key === 'o' || e.key === 'O') { g.overview(); return; } if (e.key === 'g' || e.key === 'G') { this.A.zoomFocus.call(this); return; } if (e.key === '0') { this.A.camReset.call(this); return; } } _key13.call(this, e); };
SHORTCUTS.splice(0, 1, ['Drag', 'Orbit camera'], ['Wheel / + / − / pinch', 'Zoom in and out'], ['Shift-drag / two-finger drag', 'Pan the camera'], ['O', 'Show the whole play area'], ['G', 'Focus your pet'], ['Double-tap / double-click', 'Focus pet or play area'], ['Long-press pet (touch)', 'Quick-feed']);

/* ---------- pet card: info button, mobile collapse ---------- */
const _renderHUD13 = UI.prototype.renderHUD;
UI.prototype.renderHUD = function (f) { _renderHUD13.call(this, f); const pc = $('#petcard'); const nm = pc.querySelector('.pc-name'); if (nm && !nm.querySelector('.pc-info')) nm.insertAdjacentHTML('beforeend', `<button class="mini pc-info" data-a="encPet" title="Learn about this animal" aria-label="Learn about this animal">i</button>`); 
  if (this.cardCollapsed && !pc.querySelector('.mstrip')) { const p = this.g.activePet(); if (p) { const sp = SPECIES_BY_ID[p.sp]; const ks = NEED_KEYS.filter(k => (sp.needs[k] || 0) > 0).concat(['health']); const ico = { hunger: '🍖', thirst: '💧', energy: '⚡', fun: '🎾', hygiene: '🛁', social: '💞', health: '❤️' };
    const col = v => v < 25 ? 'var(--bad)' : v < 50 ? 'var(--warn)' : 'var(--acc2)'; pc.insertAdjacentHTML('beforeend', `<div class="mstrip">${ks.map(k => { const v = Math.round(p.needs[k] || 0); return `<div title="${k} ${v}"><i>${ico[k] || '•'}</i><u><b style="width:${clamp(v, 0, 100)}%;background:${col(v)}"></b></u></div>`; }).join('')}</div>`); } } };

/* ---------- picker: about panel ---------- */
const _renderPicker13 = UI.prototype.renderPicker;
UI.prototype.renderPicker = function (reload) {
  _renderPicker13.call(this, reload); const k = this.pk, sp = SPECIES_BY_ID[k.sp], v = sp.variants[k.vi]; const b = breedInfo(sp, v), si = SPECIES_INFO[sp.id]; const col = document.querySelector('#picker .pk-col:last-child'); if (!col) return;
  const code = (b && b.status) || (si && si.status) || ''; const rows = b ? [b.origin && ['Origin', b.origin], b.sci && ['Science', b.sci], b.type && ['Type', b.type], b.temper && ['Temperament', b.temper], b.health && ['Health', b.health]].filter(Boolean) : [];
  const html = `<div class="pk-about"><div style="display:flex;gap:8px;align-items:center;justify-content:space-between;margin-bottom:6px"><b>About this animal</b>${iucnBadge(code)}</div>${rows.map(([a, c]) => `<div style="margin:3px 0"><span class="pc-sub">${a}:</span> ${esc(c)}</div>`).join('')}${b && b.note ? `<p style="margin:6px 0 0">${esc(b.note)}</p>` : ''}${si ? `<p class="pc-sub" style="margin:6px 0 0">${esc(si.keep)}</p>` : ''}<button style="width:100%;margin-top:8px" data-a="encOpen" data-v="${sp.id}:${k.vi}">📚 Full profile</button></div>`;
  const sec = col.querySelector('.sec'); if (sec) sec.insertAdjacentHTML('afterend', html);
};

/* ---------- encyclopedia ---------- */
UI.prototype.renderers.petpedia = function (g) {
  const list = speciesList(g.edition); const p = g.activePet(); if (!this.enc) this.enc = { sp: (p && SPECIES_BY_ID[p.sp] && list.includes(SPECIES_BY_ID[p.sp])) ? p.sp : list[0].id, br: null, q: '' };
  const E = this.enc; if (!SPECIES_BY_ID[E.sp] || !list.includes(SPECIES_BY_ID[E.sp])) { E.sp = list[0].id; E.br = null; }
  const q = (E.q || '').trim().toLowerCase(); const sp = SPECIES_BY_ID[E.sp];
  const grouped = ENC_GROUPS.map(([n, ids]) => [n, ids.map(i => SPECIES_BY_ID[i]).filter(s => s && list.includes(s))]).filter(([, a]) => a.length); const used = new Set(ENC_GROUPS.flatMap(x => x[1])); const rest = list.filter(s => !used.has(s.id)); if (rest.length) grouped.push(['Other', rest]);
  const nb = list.reduce((a, s) => a + s.variants.length, 0);
  const side = grouped.map(([n, a]) => `<div class="grp">${esc(n)}</div>${a.map(s => `<button class="${!q && s.id === E.sp ? 'on' : ''}" data-a="encSp" data-v="${s.id}"><span>${s.emoji}</span><span>${esc(s.name)}</span><span class="c">${s.variants.length}</span></button>`).join('')}`).join('');
  let main = '';
  if (q) {
    const hits = []; for (const s of list) { if (s.name.toLowerCase().includes(q)) hits.push([s, null, null]); s.variants.forEach((v, i) => { const b = breedInfo(s, v); if (v.name.toLowerCase().includes(q) || (b && ((b.origin || '').toLowerCase().includes(q) || (b.sci || '').toLowerCase().includes(q)))) hits.push([s, v, i]); }); }
    main = `<div class="enc-hero"><div class="em">🔍</div><div><h1>${hits.length} results</h1><div class="sci">for “${esc(E.q)}”</div></div><span></span></div><div class="breeds" style="margin-top:16px">${hits.slice(0, 80).map(([s, v, i]) => v ? `<button class="br" data-a="encOpen" data-v="${s.id}:${i}"><span class="bn">${s.emoji} ${esc(v.name)}</span><span class="bo">${esc(s.name)} · ${'★'.repeat(difficultyOf(s.id, i))}</span></button>` : `<button class="br" data-a="encSp" data-v="${s.id}"><span class="bn">${s.emoji} ${esc(s.name)}</span><span class="bo">Species profile · ${s.variants.length} animals</span></button>`).join('')}</div>`;
  } else main = this.encSpecies(g, sp, E);
  return ['📚 Animal encyclopedia', `<div class="enc-bar"><input type="search" placeholder="Search ${nb} animals, origins, scientific names…" data-in="encQ" value="${esc(E.q || '')}"><span class="pc-sub">${list.length} species · ${nb} animals</span></div><div class="enc"><div class="enc-list">${side}</div><div class="enc-main">${main}</div></div>`];
};
UI.prototype.encSpecies = function (g, sp, E) {
  const si = SPECIES_INFO[sp.id] || {}; const d = DIFF_NAME; const tp = sp.temp ? tempStr(g, sp.temp[0]) + ' – ' + tempStr(g, sp.temp[1]) : '—'; const food = Object.assign({}, {});
  const facts = [['Scientific', si.sci || '—'], ['Range', si.range || '—'], ['Size', si.size || '—'], ['Lifespan', sp.life], ['Diet groups', sp.diet.join(', ')], ['Temperature', tp], sp.humidity ? ['Humidity', sp.humidity[0] + '–' + sp.humidity[1] + '%'] : null, ['Activity', sp.nocturnal ? 'Nocturnal / crepuscular' : 'Diurnal'], ['Habitat in game', HAB_NAMES[sp.env] || sp.env], ['Care difficulty', '★'.repeat(sp.diff) + ' ' + (d[sp.diff] || '')]].filter(Boolean);
  const conds = (typeof conditionsFor === 'function' ? conditionsFor(sp) : []).slice(0, 14); const bi = E.br != null ? sp.variants[E.br] : null; const bin = bi ? breedInfo(sp, bi) : null;
  const detail = bi ? this.encBreedDetail(g, sp, bi, E.br, bin) : '';
  const sec = (t, txt) => txt ? `<div class="enc-sec"><h4 class="lbl">${t}</h4><p>${esc(txt)}</p></div>` : '';
  return `<div class="enc-hero"><div class="em">${sp.emoji}</div><div><h1>${esc(sp.name)}</h1><div class="sci">${esc(si.sci || '')}</div></div>${iucnBadge(si.status)}</div>
    <div class="facts">${facts.map(([a, b]) => `<div><b>${a}</b><span>${esc(b)}</span></div>`).join('')}</div>
    ${FUN_FACTS[sp.id] ? `<div class="note-box">💡 ${esc(FUN_FACTS[sp.id])}</div>` : ''}
    ${sec('In the wild', si.wild)}${sec('Social life', si.social)}
    <div class="enc-sec"><h4 class="lbl">Care guide</h4><p>${esc(sp.care)}</p></div>
    ${sec('Enrichment', si.enrich)}${sec('Common health problems', si.health)}${sec('Keeping them: laws and ethics', si.keep)}
    <div class="enc-cols"><div class="enc-sec"><h4 class="lbl">Never feed</h4><div class="chips bad">${toxicListFor(sp).map(t => `<span>${esc(t)}</span>`).join('')}</div></div>
    ${conds.length ? `<div class="enc-sec"><h4 class="lbl">Illnesses you can meet in the game</h4><div class="chips">${conds.map(c => `<span title="${esc(c.sym || '')}">${esc(c.name)}</span>`).join('')}</div></div>` : ''}</div>
    <div class="enc-sec" id="enc-breeds"><h4 class="lbl">${sp.variants.length} breeds, morphs and species</h4></div>${detail}
    <div class="breeds">${sp.variants.map((v, i) => { const b = breedInfo(sp, v); return `<button class="br ${E.br === i ? 'on' : ''}" data-a="encBr" data-v="${i}"><span class="bn">${esc(v.name)}</span><span class="bo">${esc(b ? b.origin : v.pattern || '')}</span><span style="display:flex;justify-content:space-between;align-items:center"><span class="stars d${difficultyOf(sp.id, i)}">${stars(difficultyOf(sp.id, i))}</span>${b && b.status ? iucnBadge(b.status).replace('class="iucn"', 'class="iucn" style="padding:2px 5px;font-size:9px"') : ''}</span></button>`; }).join('')}</div>
    <div class="disclaim">Educational summary compiled for this game from general zoological and veterinary knowledge. Conservation categories follow the IUCN Red List and may have changed, so check iucnredlist.org. Laws on keeping animals differ by country and state: always check local rules, adopt from reputable rescues or breeders, and consult a qualified vet. ${esc(CREDIT)}.</div>`;
};
UI.prototype.encBreedDetail = function (g, sp, v, i, b) {
  const hab = habitatFor(sp, v); const d = difficultyOf(sp.id, i); const rows = [];
  if (b) { b.origin && rows.push(['Origin', b.origin]); b.sci && rows.push([sp.id === 'cat' || sp.id === 'dog' ? 'Species' : 'Scientific / genetics', b.sci]); b.type && rows.push(['Type', b.type]); b.temper && rows.push(['Temperament', b.temper]); b.health && rows.push(['Health & care', b.health]); }
  rows.push(['Care difficulty', '★'.repeat(d) + ' ' + DIFF_NAME[d]]); if (hab.temp) rows.push(['Ideal temperature', tempStr(g, hab.temp[0]) + ' – ' + tempStr(g, hab.temp[1])]); if (hab.humidity) rows.push(['Ideal humidity', hab.humidity[0] + '–' + hab.humidity[1] + '%']);
  try { rows.push(['In-game body length', fmtSize(petSize(sp, v))]); } catch (_) { } if (v.diet) rows.push(['Special diet', v.diet.join(', ')]); 
  return `<div class="bdet" id="enc-detail"><div style="display:flex;gap:12px;align-items:flex-start;justify-content:space-between"><h2>${esc(v.name)}</h2>${iucnBadge(b && b.status)}</div>${b && b.note ? `<p style="line-height:1.6;margin:10px 0">${esc(b.note)}</p>` : ''}<div class="kv">${rows.map(([a, c]) => `<b>${a}</b><span>${esc(c)}</span>`).join('')}</div><div style="display:flex;gap:6px;margin-top:12px;flex-wrap:wrap">${g.state ? '' : `<button class="pri" data-a="encView" data-v="${sp.id}:${i}">👁 View in 3D</button>`}<button data-a="encBr" data-v="${i}">Close</button></div></div>`;
};
const _renderDrawer13b = UI.prototype.renderDrawer; UI.prototype.renderDrawer = function () {
  _renderDrawer13b.call(this); if (this.drawerName !== 'petpedia') return;
  const m = document.querySelector('#drawer .enc-main'); if (!m) return;
  if (this.encTop) { m.scrollTop = 0; this.encTop = false; } if (this.encScroll) { this.encScroll = false; const t = document.getElementById('enc-detail') || document.getElementById('enc-breeds'); if (t) setTimeout(() => t.scrollIntoView({ block: 'start', behavior: this.g.data.settings.reducedMotion ? 'auto' : 'smooth' }), 30); }
  const on = document.querySelector('.enc-list button.on'); if (on && !on._seen) { on._seen = 1; on.scrollIntoView({ block: 'nearest' }); }
};

/* ---------- settings: interface mode, haptics ---------- */
const _rSet13 = UI.prototype.renderers.settings;
UI.prototype.renderers.settings = function (g) {
  const [t, b] = _rSet13.call(this, g); const s = g.data.settings; const mode = s.uiMode || 'auto';
  const extra = `<span>Interface mode</span><select data-in="uiMode">${[['auto', 'Auto-detect'], ['phone', 'Phone / touch'], ['desktop', 'Desktop']].map(([v, l]) => `<option value="${v}" ${mode === v ? 'selected' : ''}>${l}</option>`).join('')}</select><span>Touch haptics</span><button data-a="toggleHaptics">${s.haptics === false ? 'Off' : 'On'}</button>`;
  return [t, b.replace('<div class="sec"><h4>Gameplay & interface</h4><div class="settings-grid">', '<div class="sec"><h4>Gameplay & interface</h4><div class="settings-grid">' + extra)];
};
UI.prototype.A.toggleHaptics = function () { const s = this.g.data.settings; s.haptics = s.haptics === false; this.g.save(); this.renderDrawer(); };

/* help text */
UI.prototype.renderers.help = function () {
  return ['? How to play', `<div class="kv"><b>Orbit</b><span>Drag on the scene</span><b>Zoom</b><span>Wheel, + / −, pinch, or the zoom slider on the right</span><b>Pan</b><span>Shift-drag, middle-drag or two-finger drag</span><b>Whole play area</b><span>⤢ button or O</span><b>Focus pet</b><span>◎ button, G or double-tap your pet</span><b>Pet the animal</b><span>Click / tap it</span><b>Quick-feed</b><span>Right-click, or long-press on touch</span><b>Actions</b><span>Dock at the bottom, or keys 1–9</span><b>Pause</b><span>Space</span><b>Hide UI / photo</b><span>H · P screenshot</span><b>Reset camera</b><span>R or 0</span><b>Free camera</b><span>V</span><b>Shortcuts</b><span>?</span></div>
    <div class="sec"><h4>Phone controls</h4><p style="line-height:1.5">On a phone the interface switches to touch mode: a swipe-able action dock, a ☰ More button for the store, kitchen and other menus, bottom sheets, larger buttons and haptic taps. Tap your pet card to expand it. Rotate to landscape for a wider view. You can force Phone or Desktop mode in Settings.</p></div>
    <div class="sec"><h4>Caring</h4><p style="line-height:1.5">Keep every bar high. Feed foods that match the animal's diet; the store tags what suits your pet and what is toxic. Check Habitat for temperature, humidity and water quality. Nocturnal animals sleep in the day, and waking them makes them grumpy. Difficulty (★) changes how fast needs drop, how picky habitats are and how often illness strikes. Tap the “i” on your pet card to open its full encyclopedia entry.</p></div>
    <div class="sec"><h4>Modes</h4><p style="line-height:1.5"><b>Sandbox</b>: free everything, toggle decay and illness. <b>Story</b>: each animal type has its own 5-chapter story with objectives and rewards. <b>Vet</b>: examine random patients, choose tests wisely, diagnose and treat to earn coins and reputation.</p></div>
    <div class="sec"><h4>About</h4><p style="line-height:1.5" class="pc-sub">Zoo Garden Release 1. All models, fur and textures are generated procedurally in your browser, with no downloads. ${esc(CREDIT)}.</p></div>`];
};
(function applyEarly() { const t = setInterval(() => { if (window.MENAGERIE) { clearInterval(t); MENAGERIE.ui.applyMobile(); } }, 50); setTimeout(() => clearInterval(t), 5000); })();
