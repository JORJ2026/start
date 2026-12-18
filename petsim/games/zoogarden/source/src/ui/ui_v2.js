'use strict';
/* ===== Release 1 UI: catalogues, beds, wardrobe, attributes ===== */
const PAGE = 24;
const sw = it => `<span class="sws"><i class="sw" style="background:${it.c1}"></i><i class="sw" style="background:${it.c2}"></i></span>`;
UI.prototype.pgState = function (k) { this.pg = this.pg || {}; return this.pg[k] || (this.pg[k] = { page: 0, q: '', sort: 'name', mine: true, slot: 'all' }); };
UI.prototype.pager = function (k, total) {
  const st = this.pgState(k); const pages = Math.max(1, Math.ceil(total / PAGE)); st.page = clamp(st.page, 0, pages - 1);
  return `<div class="pager"><button class="mini" data-a="pgGo" data-v="${k}:${st.page - 1}" ${st.page === 0 ? 'disabled' : ''}>‹ Prev</button><span class="pc-sub">Page ${st.page + 1} of ${pages} · ${total} items</span><button class="mini" data-a="pgGo" data-v="${k}:${st.page + 1}" ${st.page >= pages - 1 ? 'disabled' : ''}>Next ›</button></div>`;
};
UI.prototype.pgBar = function (k, opts = {}) {
  const st = this.pgState(k); this.pgActive = k;
  return `<div class="enc-bar" style="padding:0 0 10px;border:none"><input type="search" placeholder="Search by name, colour, type…" value="${esc(st.q)}" data-in="pgQ"><select data-in="pgSort"><option value="name" ${st.sort === 'name' ? 'selected' : ''}>A–Z</option><option value="price" ${st.sort === 'price' ? 'selected' : ''}>Price low–high</option><option value="priceD" ${st.sort === 'priceD' ? 'selected' : ''}>Price high–low</option>${opts.comfort ? `<option value="comfort" ${st.sort === 'comfort' ? 'selected' : ''}>Comfort</option>` : ''}${opts.fun ? `<option value="fun" ${st.sort === 'fun' ? 'selected' : ''}>Fun</option>` : ''}</select>${opts.mine !== false ? `<button class="${st.mine ? 'on' : ''}" data-a="pgMine" data-v="${k}">For my pet</button>` : ''}</div>`;
};
UI.prototype.pgSlice = function (k, list) {
  const st = this.pgState(k); const q = st.q.trim().toLowerCase(); let l = q ? list.filter(i => (i.name + ' ' + (i.slot || '') + ' ' + (i.kind || '') + ' ' + (i.shape || '')).toLowerCase().includes(q)) : list.slice();
  const cmp = { name: (a, b) => a.name.localeCompare(b.name), price: (a, b) => a.price - b.price, priceD: (a, b) => b.price - a.price, comfort: (a, b) => (b.comfort || 0) - (a.comfort || 0), fun: (a, b) => (b.fun || 0) - (a.fun || 0) }[st.sort] || (() => 0); l.sort(cmp);
  return [l.slice(st.page * PAGE, st.page * PAGE + PAGE), l.length];
};
UI.prototype.itemCard = function (g, it, p, mode) {
  const have = g.ownsV2(it); const price = g.mode === 'sandbox' ? 'Free' : it.price + ' 🪙'; const sp = p && SPECIES_BY_ID[p.sp];
  const fits = !sp || !it.for || it.for.includes(sp.id); let right = '', tag = '';
  if (it.cat === 'toy') { tag = fits ? `<span class="tag">✓ ${esc(p ? p.name : '')}</span>` : '<span class="tag n">other pets</span>'; right = have ? (mode === 'play' ? `<button class="pri" data-a="playToy" data-v="${it.id}">Play</button>` : '<span class="tag">Owned</span>') : `<button data-a="buy" data-v="${it.id}">Buy</button>`; if (mode === 'play') tag += it.laser ? ' <span class="tag n">laser</span>' : '', right = right; }
  else if (it.cat === 'bed') { const on = p && p.bed === it.id; tag = `<span class="tag ${fits ? '' : 'n'}">comfort ${it.comfort}/10</span>`; right = have ? `<button class="${on ? 'on' : 'pri'}" data-a="useBed" data-v="${it.id}">${on ? 'In use' : 'Use'}</button>` : `<button data-a="buy" data-v="${it.id}">Buy</button>`; }
  else if (it.cat === 'wear') { const on = p && p.wear && p.wear[it.slot] === it.id; tag = `<span class="tag n">${it.slot}</span>`; right = have ? `<button class="${on ? 'on' : 'pri'}" data-a="wearIt" data-v="${it.id}">${on ? 'Remove' : 'Wear'}</button>` : `<button data-a="buy" data-v="${it.id}">Buy</button>`; }
  return `<div class="item"><div class="t"><span class="e">${it.emoji}</span><span>${esc(it.name)}</span></div>${it.c1 ? sw(it) : ''}<div class="d">${esc(it.desc || '')}${it.cat === 'toy' && it.fun ? ` +${it.fun} fun` : ''}</div><div>${tag}</div><div class="b"><span>${have && mode !== 'store' ? '' : price}</span>${right}</div></div>`;
};
/* ----- store: toys, beds, wardrobe tabs ----- */
const _store2 = UI.prototype.renderers.store;
UI.prototype.renderers.store = function (g, p, sp, v) {
  const mine = ['toy', 'bed', 'wear'].includes(this.shopTab); const saved = this.shopTab; if (mine) this.shopTab = 'adopt';
  let [t, b] = _store2.call(this, g, p, sp, v); this.shopTab = saved; if (g.mode === 'vet') return [t, b];
  const extra = `<button class="${this.shopTab === 'bed' ? 'on' : ''}" data-a="shopTab" data-v="bed">🛏️ Beds</button><button class="${this.shopTab === 'wear' ? 'on' : ''}" data-a="shopTab" data-v="wear">🎩 Wardrobe</button>`;
  b = b.replace(/(<button[^>]*data-v="accessory">[^<]*<\/button>)/, `$1${extra}`);
  if (!mine) return [t, b];
  const tabs = (b.match(/<div class="tabs">[\s\S]*?<\/div>/) || [''])[0].replace('class="on" data-a="shopTab" data-v="adopt"', 'class="" data-a="shopTab" data-v="adopt"').replace(`class="" data-a="shopTab" data-v="${this.shopTab}"`, `class="on" data-a="shopTab" data-v="${this.shopTab}"`);
  const key = 's_' + this.shopTab; const st = this.pgState(key); let list = ITEMS.filter(i => i.cat === this.shopTab); if (st.mine && sp) list = list.filter(i => !i.for || i.for.includes(sp.id));
  const [pageItems, total] = this.pgSlice(key, list);
  const note = this.shopTab === 'toy' ? `<div class="note-box">${list.filter(i => i.v2).length} new toys plus laser pointers for cats. Toys are matched to what each animal actually plays with.</div>` : this.shopTab === 'bed' ? `<div class="note-box">Better beds restore more energy while your pet sleeps. Open <b>Beds</b> from the side menu to switch the one in use.</div>` : `<div class="note-box">Dress ${p ? esc(p.name) : 'your pet'} up: one item per slot (head, face, neck, body, back). Birds and snakes can wear fewer slots.</div>`;
  return [t, tabs + note + this.pgBar(key, { comfort: this.shopTab === 'bed', fun: this.shopTab === 'toy' }) + `<div class="items">${pageItems.map(i => this.itemCard(g, i, p, 'store')).join('') || '<p class="pc-sub">Nothing matches.</p>'}</div>` + this.pager(key, total)];
};
/* ----- play drawer with paging ----- */
UI.prototype.renderers.play = function (g, p, sp) {
  const key = 'play'; const st = this.pgState(key); const all = ITEMS.filter(i => i.cat === 'toy' && i.for.includes(sp.id) && g.ownsV2(i)); const [items, total] = this.pgSlice(key, all.sort((a, b) => (b.laser ? 1 : 0) - (a.laser ? 1 : 0)));
  const basic = `<div class="item"><div class="t"><span class="e">🖐️</span><span>Basic play</span></div><div class="d">No toy needed. +12 fun.</div><div class="b"><span></span><button data-a="playToy" data-v="">Play</button></div></div>`;
  const more = ITEMS.filter(i => i.cat === 'toy' && i.for.includes(sp.id)).length - all.length;
  return ['🎾 Play with ' + esc(p.name), `<p class="pc-sub">${all.length} toys owned for ${esc(sp.name.toLowerCase())}${more > 0 ? ` · ${more} more in the store` : ''}. ${['cat', 'wildcat', 'fox', 'fennec', 'weasel'].includes(sp.id) ? 'Laser pointers: move the dot with your mouse or finger, press T for patterns, and always end with a treat.' : ''}</p>` + this.pgBar(key, { mine: false, fun: true }) + `<div class="items">${basic}${items.map(i => this.itemCard(g, i, p, 'play')).join('')}</div>` + this.pager(key, total) + (g.mode !== 'sandbox' ? `<div style="margin-top:10px"><button data-a="drawer" data-v="store">🛒 Store</button></div>` : '')];
};
/* ----- beds & wardrobe drawers ----- */
UI.prototype.renderers.beds = function (g, p, sp) {
  if (!p) return ['🛏️ Beds', '<p class="pc-sub">Adopt a pet first.</p>'];
  const key = 'beds'; const st = this.pgState(key); const cur = ITEM_BY_ID[p.bed]; const all = ITEMS.filter(i => i.cat === 'bed' && g.ownsV2(i)); const [items, total] = this.pgSlice(key, all);
  const noBed = ['fish', 'bird'].includes(sp.kind) ? `<div class="note-box">${esc(sp.name)} use perches, plants and decor rather than floor beds, so a bed has no effect here.</div>` : '';
  return ['🛏️ ' + esc(p.name) + "'s bed", noBed + `<div class="note-box">${cur ? `In use: <b>${esc(cur.name)}</b> (comfort ${cur.comfort}/10). <button class="mini" data-a="useBed" data-v="">Use the default bed</button>` : 'Using the default bed. Better beds restore energy faster while sleeping.'}</div>` + this.pgBar(key, { mine: false, comfort: true }) + `<div class="items">${items.map(i => this.itemCard(g, i, p, 'own')).join('') || '<p class="pc-sub">You do not own any beds yet.</p>'}</div>` + this.pager(key, total) + `<div style="margin-top:10px"><button data-a="shopGo" data-v="bed">🛒 Shop for beds (${ITEMS.filter(i => i.cat === 'bed').length})</button></div>`];
};
UI.prototype.renderers.wardrobe = function (g, p, sp) {
  if (!p) return ['🎩 Wardrobe', '<p class="pc-sub">Adopt a pet first.</p>'];
  const key = 'wardrobe'; const st = this.pgState(key); const slots = this.g.scene ? wearSlots(this.g.scene.rig) : Object.keys(WEAR_SLOTS);
  const worn = Object.entries(p.wear || {}).map(([s, id]) => ITEM_BY_ID[id]).filter(Boolean);
  const tabs = `<div class="tabs"><button class="${st.slot === 'all' ? 'on' : ''}" data-a="wSlot" data-v="all">All</button>${Object.entries(WEAR_SLOTS).map(([k, l]) => `<button class="${st.slot === k ? 'on' : ''}" ${slots.includes(k) ? '' : 'disabled'} data-a="wSlot" data-v="${k}">${l}</button>`).join('')}</div>`;
  let list = ITEMS.filter(i => i.cat === 'wear' && g.ownsV2(i) && (st.slot === 'all' || i.slot === st.slot)); const [items, total] = this.pgSlice(key, list);
  return ['🎩 ' + esc(p.name) + "'s wardrobe", `<div class="note-box">${worn.length ? `Wearing: ${worn.map(w => `${w.emoji} ${esc(w.name)}`).join(' · ')} <button class="mini" data-a="undress">Take everything off</button>` : 'Not wearing anything. Pick an outfit below.'}</div>` + tabs + this.pgBar(key, { mine: false }) + `<div class="items">${items.map(i => this.itemCard(g, i, p, 'own')).join('') || '<p class="pc-sub">Nothing here yet.</p>'}</div>` + this.pager(key, total) + `<div style="margin-top:10px"><button data-a="shopGo" data-v="wear">🛒 Shop for outfits (${ITEMS.filter(i => i.cat === 'wear').length})</button></div>`];
};
/* ----- attributes drawer ----- */
UI.prototype.renderers.attributes = function (g, p, sp) {
  if (!p || !p.attr) return ['🧬 Personality', '<p class="pc-sub">Adopt a pet first.</p>'];
  const tr = TRAITS[p.trait]; const rows = ATTRS.map(([k, l, em, d]) => { const v = p.attr[k]; const col = v >= 70 ? 'var(--acc)' : v <= 30 ? 'var(--info)' : 'var(--mut)'; return `<div class="attr"><div class="ah"><span>${em} <b>${l}</b></span><span class="av" style="color:${col}">${v} · ${attrLabel(v)}</span></div><div class="tr"><div class="fl" style="width:${v}%;background:${col}"></div></div><div class="pc-sub">${esc(d)}</div></div>`; }).join('');
  return ['🧬 ' + esc(p.name) + "'s personality", `<div class="note-box"><b>${tr ? tr.emoji + ' ' + tr.label : ''}</b>. Standout traits: ${esc(attrSummary(p))}. Attributes start from the species and the personality, then drift slowly with how you care for ${esc(p.name)}: play builds playfulness, training builds intelligence, petting builds affection.</div><div class="attrs">${rows}</div>`];
};
/* ----- actions and inputs ----- */
Object.assign(UI.prototype.A, {
  pgGo(v) { const [k, n] = v.split(':'); this.pgState(k).page = +n; this.renderDrawer(); const b = $('#drawer .db'); if (b) b.scrollTop = 0; },
  pgMine(k) { const s = this.pgState(k); s.mine = !s.mine; s.page = 0; this.renderDrawer(); },
  wSlot(v) { const s = this.pgState('wardrobe'); s.slot = v; s.page = 0; this.renderDrawer(); },
  useBed(id) { this.g.setBed(id || null); this.renderDrawer(); },
  wearIt(id) { this.g.wear(id); this.renderDrawer(); },
  undress() { this.g.undress(); this.renderDrawer(); },
  shopGo(t) { this.shopTab = t; this.openDrawer('store'); },
});
const _buyA = UI.prototype.A.buy; UI.prototype.A.buy = function (id) { const it = ITEM_BY_ID[id]; const r = _buyA.call(this, id); if (it && (it.cat === 'bed' || it.cat === 'wear' || it.cat === 'toy') && this.drawerName === 'store') this.renderDrawer(); return r; };
Object.assign(UI.prototype.IN, {
  pgQ(v) { const k = this.pgActive; const s = this.pgState(k); s.q = v; s.page = 0; const pos = document.activeElement && document.activeElement.selectionStart; this.renderDrawer(); const i = $('#drawer .enc-bar input'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (_) { } } },
  pgSort(v) { const s = this.pgState(this.pgActive); s.sort = v; s.page = 0; this.renderDrawer(); },
});
/* ----- side rail, pet card ----- */
const _side2 = UI.prototype.renderSide;
UI.prototype.renderSide = function () { _side2.call(this); const s = $('#side'); if (!s || this.g.mode === 'vet' || s.querySelector('[data-v="beds"]')) return; const help = s.querySelector('[data-v="help"]'); const html = `<button data-a="drawer" data-v="beds">🛏️ Beds</button><button data-a="drawer" data-v="wardrobe">🎩 Wardrobe</button><button data-a="drawer" data-v="attributes">🧬 Personality</button>`; if (help) help.insertAdjacentHTML('beforebegin', html); else s.insertAdjacentHTML('beforeend', html); };
const _hud2 = UI.prototype.renderHUD;
UI.prototype.renderHUD = function (f) { _hud2.call(this, f); const pc = $('#petcard'); const p = this.g.activePet(); if (!p || !p.attr || pc.querySelector('.attr-line') || this.cardCollapsed) return; const h = pc.querySelector('.pc-head'); if (h) h.insertAdjacentHTML('afterend', `<div class="pc-sub attr-line" data-a="drawer" data-v="attributes" style="cursor:pointer;margin-top:6px" title="Open personality">🧬 ${esc(attrSummary(p))}</div>`); };
/* ----- shortcuts / help additions ----- */
SHORTCUTS.push(['T (laser play)', 'Change the laser pattern']);
