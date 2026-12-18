/* Release 1 UI: paged store for the big catalogues, wardrobe, bed picker, personality traits panel. */
(function (PS) {
  'use strict';
  const h = PS.h; const A = PS.Attr; const W = PS.Wardrobe; const BD = PS.Beds;
  PS.VERSION = 'Release 1';
  const PAGE = 36;
  const sw = (a, b) => h('span', { class: 'gsw', style: `background:linear-gradient(135deg,${a} 0 50%,${b} 50% 100%)` });

  // generic paged, searchable item grid. opts: {items, empty, card(it) -> element, filters:[el], state}
  function pagedGrid(ui, st, items, mkCard, rerender) {
    const q = (st.q || '').toLowerCase(); const list = items.filter(i => !q || i.name.toLowerCase().includes(q) || (i.desc || '').toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(list.length / PAGE)); st.page = Math.min(st.page || 0, pages - 1);
    const grid = h('div', { class: 'cards' }); for (const it of list.slice(st.page * PAGE, st.page * PAGE + PAGE)) grid.append(mkCard(it));
    if (!list.length) grid.append(h('div', { class: 'card muted' }, 'Nothing matches — try another filter.'));
    const nav = h('div', { class: 'row2 pager' }, h('button', { disabled: st.page <= 0 ? 'disabled' : null, onclick: () => { st.page--; rerender(); } }, '◀'), h('span', { class: 'small muted' }, `Page ${st.page + 1} / ${pages} · ${list.length} items`), h('button', { disabled: st.page >= pages - 1 ? 'disabled' : null, onclick: () => { st.page++; rerender(); } }, '▶'));
    return [nav, grid, pages > 1 ? nav.cloneNode(true) && h('div', { class: 'row2 pager' }, h('button', { disabled: st.page <= 0 ? 'disabled' : null, onclick: () => { st.page--; rerender(); } }, '◀'), h('button', { disabled: st.page >= pages - 1 ? 'disabled' : null, onclick: () => { st.page++; rerender(); } }, '▶')) : null].filter(Boolean);
  }
  const searchBox = (st, rerender, ph) => h('input', { placeholder: ph || '🔍 Search…', value: st.q || '', style: 'width:100%;margin-bottom:6px', onchange: (e) => { st.q = e.target.value; st.page = 0; rerender(); } });
  const sel = (st, key, opts, rerender) => h('select', { onchange: (e) => { st[key] = e.target.value; st.page = 0; rerender(); } }, ...opts.map(([v, t]) => h('option', { value: v, selected: (st[key] || '') === v ? 'selected' : null }, t)));

  Object.assign(PS.UI.prototype, {
    // ---------------- store tabs for large catalogues ----------------
    storeItems(body, tab) {
      const g = this.g; const S = (this._st = this._st || {}); const st = S[tab] = S[tab] || { page: 0 };
      const rerender = () => this.openStore(tab);
      const mine = new Set(g.state.pets.map(d => d.species)); const selSp = g.selected ? g.selected.def.species : null;
      if (st.mine === undefined) st.mine = mine.size > 0;
      let src;
      if (tab === 'ingredient') src = PS.INGREDIENTS; else if (st.q && tab !== 'toy' && tab !== 'bed' && tab !== 'wear') src = PS.ITEMS.concat(PS.INGREDIENTS); else src = PS.ITEMS.filter(i => i.cat === tab);
      const filters = [];
      filters.push(searchBox(st, rerender, tab === 'bed' ? '🔍 Search 500 beds…' : tab === 'wear' ? '🔍 Search 500 costumes…' : tab === 'toy' ? '🔍 Search 500+ toys…' : '🔍 Search…'));
      const row = h('div', { class: 'row2' });
      row.append(h('label', { class: 'small muted row2' }, h('input', { type: 'checkbox', checked: st.mine ? 'checked' : null, onchange: (e) => { st.mine = e.target.checked; st.page = 0; rerender(); } }), selSp && g.selected ? ` Fits ${g.selected.def.name}` : ' Only items for my pets'));
      if (tab === 'toy') row.append(sel(st, 'style', [['', 'All play styles'], ['chase', 'Chase'], ['fetch', 'Fetch'], ['tug', 'Tug'], ['chew', 'Chew'], ['pounce', 'Pounce'], ['puzzle', 'Puzzle'], ['sound', 'Sound'], ['cuddle', 'Cuddle']], rerender));
      if (tab === 'bed') row.append(sel(st, 'style', [['', 'All styles'], ['soft', 'Soft'], ['enclosed', 'Enclosed'], ['elevated', 'Elevated'], ['warm', 'Warm']], rerender), sel(st, 'shape', [['', 'All shapes']].concat(PS.CATALOG.BED_S.map(s => [s[0], s[1]])), rerender));
      if (tab === 'wear') row.append(sel(st, 'slot', [['', 'All slots'], ['head', 'Head'], ['face', 'Face'], ['neck', 'Neck'], ['body', 'Body'], ['back', 'Back'], ['set', 'Full costumes']], rerender));
      if (tab === 'bed' || tab === 'wear' || tab === 'toy') row.append(sel(st, 'tier', [['', 'Any tier'], ['0', 'Basic'], ['1', 'Cozy'], ['2', 'Deluxe'], ['3', 'Premium'], ['4', 'Legendary']], rerender));
      filters.push(row); body.append(...filters);
      const info = (it) => it.toy || it.bed || it.wear || {};
      const list = src.filter(i => {
        if (tab !== 'ingredient' && st.mine && mine.size && !(selSp && g.selected ? i.for.includes(selSp) : i.for.some(s => mine.has(s)))) return false;
        const x = info(i); if (st.style && (x.style !== st.style)) return false; if (st.shape && x.shape !== st.shape) return false; if (st.slot && x.slot !== st.slot) return false; if (st.tier && String(x.tier) !== st.tier) return false; return true;
      });
      const mkCard = (it) => {
        const owned = g.state.inventory[it.id] || 0; const x = info(it); const once = it.cat === 'bed' || it.cat === 'wear' || it.cat === 'habitat';
        const forTxt = it.for.length > 8 ? 'Many species' : it.for.map(s => PS.SP[s].icon).join(' ');
        const fit = selSp && it.for.includes(selSp);
        const act = [];
        if (once && owned) {
          if (it.cat === 'bed' && g.selected) act.push(h('button', { onclick: () => { g.setBed(g.selected, it.id); this.openStore(tab); } }, g.selected.def.bed === it.id ? '✓ In use' : 'Use'));
          else if (it.cat === 'wear' && g.selected) act.push(h('button', { onclick: () => { W.equip(g, g.selected, it); } }, 'Wear'));
          else act.push(h('span', { class: 'badge good' }, 'Owned'));
        } else {
          act.push(h('button', { onclick: (ev) => { const ok = once ? g.buyOnce(it) : g.buy(it); if (ok) { this.flyToBag(it.icon, ev); this.toast(`Bought ${it.name}`, 'good'); this.openStore(tab); } } }, 'Buy'));
          if (!once && it.cat !== 'habitat' && !it.laser) act.push(h('button', { title: '5 for the price of 4.5 (10% off)', onclick: () => { if (g.buy(Object.assign({}, it, { price: it.price * 0.9 }), 5)) this.openStore(tab); } }, '×5 −10%'));
        }
        return h('div', { class: 'card' }, h('div', { class: 'row' }, x.c1 ? h('span', { class: 'ic' }, it.icon) : h('span', { class: 'ic' }, it.icon), h('span', { class: 'small muted' }, fit ? '⭐ fits ' + g.selected.def.name + ' ' : '', owned ? (once ? 'owned' : `owned ×${owned}`) : '')),
          h('div', { class: 't' }, it.name), h('div', { class: 'd' }, x.c1 ? sw(x.c1, x.c2) : null, ' ', it.desc || '', h('br'), h('span', { class: 'small' }, forTxt)),
          h('div', { class: 'row' }, h('span', { class: 'price' }, it.price + ' 🪙'), h('div', { class: 'row2', style: 'margin:0' }, ...act)));
      };
      body.append(...pagedGrid(this, st, list, mkCard, rerender));
    },

    // ---------------- wardrobe ----------------
    openWardrobe(pet) {
      const g = this.g; pet = pet || g.selected; if (!pet) { this.toast('Select a pet first'); return; }
      const st = (this._wd = this._wd || { page: 0, owned: true }); const rerender = () => this.openWardrobe(pet);
      const body = h('div');
      const worn = W.worn(pet.def);
      body.append(h('div', { class: 'slots' }, ...W.SLOTS.map(s => { const o = worn.find(x => x.slot === s); return h('div', { class: 'slot' + (o ? ' on' : '') }, h('b', null, W.SLOT_LABEL[s]), h('span', { class: 'small' }, o ? o.item.name : 'empty'), o ? h('button', { onclick: () => { W.unequip(g, pet, s); rerender(); } }, '✖') : null); }),
        h('button', { onclick: () => { W.unequip(g, pet, 'all'); rerender(); } }, 'Undress')));
      const van = A.v(pet, 'vanity'); body.append(h('div', { class: 'small muted', style: 'margin:6px 0' }, `${pet.def.name} is ${van > 0.68 ? 'a fashionista — loves dressing up' : van < 0.3 ? 'not a fan of clothes — keep outfits short' : 'fine with a little style'} (Vanity ${pet.def.attr.vanity}).`));
      const row = h('div', { class: 'row2' }, h('label', { class: 'small muted row2' }, h('input', { type: 'checkbox', checked: st.owned ? 'checked' : null, onchange: (e) => { st.owned = e.target.checked; st.page = 0; rerender(); } }), ' Owned only'),
        sel(st, 'slot', [['', 'All slots'], ['head', 'Head'], ['face', 'Face'], ['neck', 'Neck'], ['body', 'Body'], ['back', 'Back'], ['set', 'Full costumes']], rerender), sel(st, 'tier', [['', 'Any tier'], ['0', 'Basic'], ['1', 'Cozy'], ['2', 'Deluxe'], ['3', 'Premium'], ['4', 'Legendary']], rerender));
      body.append(searchBox(st, rerender, '🔍 Search costumes & accessories…'), row);
      const items = PS.CATALOG.WEAR.filter(i => (!st.owned || g.state.creative || (g.state.inventory[i.id] || 0) > 0) && (!st.slot || i.wear.slot === st.slot) && (!st.tier || String(i.wear.tier) === st.tier));
      const mk = (it) => { const owned = g.state.creative || (g.state.inventory[it.id] || 0) > 0; const on = worn.some(x => x.item.id === it.id);
        return h('div', { class: 'card' }, h('div', { class: 'row' }, h('span', { class: 'ic' }, it.icon), h('span', { class: 'small muted' }, on ? '✓ worn' : '')), h('div', { class: 't' }, it.name), h('div', { class: 'd' }, sw(it.wear.c1, it.wear.c2), ' ', it.desc),
          h('div', { class: 'row' }, h('span', { class: 'price' }, owned ? 'owned' : it.price + ' 🪙'), owned ? h('button', { onclick: () => { W.equip(g, pet, it); rerender(); } }, on ? 'Re-wear' : 'Wear') : h('button', { onclick: (ev) => { if (g.buyOnce(it)) { this.flyToBag(it.icon, ev); W.equip(g, pet, it); rerender(); } } }, 'Buy & wear'))); };
      body.append(...pagedGrid(this, st, items, mk, rerender));
      if (!items.length) body.append(h('div', { class: 'muted small' }, 'You don\'t own any costumes yet — untick “Owned only” to browse and buy.'));
      this.openModal(`👗 Dress ${pet.def.name}`, body, { drawer: true, cls: 'wide' });
    },

    // ---------------- beds ----------------
    openBeds(pet) {
      const g = this.g; pet = pet || g.selected; if (!pet) { this.toast('Select a pet first'); return; }
      if (pet.kind === 'fish') { /* leaf beds live in the tank */ }
      const st = (this._bd = this._bd || { page: 0, owned: true }); const rerender = () => this.openBeds(pet); const body = h('div');
      const cur = BD.def(pet); const q = BD.quality(pet); const pref = BD.prefer(pet.def);
      body.append(h('div', { class: 'factgrid' }, h('div', null, h('b', null, 'Current bed'), h('span', null, cur.name)), h('div', null, h('b', null, 'Sleep quality'), h('span', null, `×${q.m.toFixed(2)} · ${q.why}`)), h('div', null, h('b', null, `${pet.def.name} likes`), h('span', null, pref + ' beds'))));
      const row = h('div', { class: 'row2' }, h('label', { class: 'small muted row2' }, h('input', { type: 'checkbox', checked: st.owned ? 'checked' : null, onchange: (e) => { st.owned = e.target.checked; st.page = 0; rerender(); } }), ' Owned only'),
        sel(st, 'style', [['', 'All styles'], ['soft', 'Soft'], ['enclosed', 'Enclosed'], ['elevated', 'Elevated'], ['warm', 'Warm']], rerender), sel(st, 'shape', [['', 'All shapes']].concat(PS.CATALOG.BED_S.map(s => [s[0], s[1]])), rerender));
      body.append(searchBox(st, rerender, '🔍 Search beds…'), row);
      const items = PS.CATALOG.BEDS.filter(b => b.for.includes(pet.def.species) && (!st.owned || g.state.creative || (g.state.inventory[b.id] || 0) > 0 || b.starter) && (!st.style || b.bed.style === st.style) && (!st.shape || b.bed.shape === st.shape));
      const mk = (it) => { const owned = g.state.creative || (g.state.inventory[it.id] || 0) > 0 || it.starter; const on = (pet.def.bed || 'bed0') === it.id;
        return h('div', { class: 'card' + (on ? ' on' : '') }, h('div', { class: 'row' }, h('span', { class: 'ic' }, it.icon), h('span', { class: 'small muted' }, on ? '✓ in use' : '')), h('div', { class: 't' }, it.name), h('div', { class: 'd' }, sw(it.bed.c1, it.bed.c2), ' ', it.desc),
          h('div', { class: 'row' }, h('span', { class: 'price' }, owned ? 'owned' : it.price + ' 🪙'), owned ? h('button', { onclick: () => { if (g.setBed(pet, it.id)) { this.showBed(pet); rerender(); } } }, on ? 'Show' : 'Use') : h('button', { onclick: (ev) => { if (g.buyOnce(it)) { this.flyToBag(it.icon, ev); g.setBed(pet, it.id); this.showBed(pet); rerender(); } } }, 'Buy & use'))); };
      body.append(...pagedGrid(this, st, items, mk, rerender));
      this.openModal(`🛏️ Beds for ${pet.def.name}`, body, { drawer: true, cls: 'wide' });
    },
    showBed(pet) { const g = this.g; if (pet.bedPos) { g.followSel = false; g.orbit.target = [pet.bedPos[0], 0.15, pet.bedPos[2]]; g.orbit.dist = Math.max(1.6, (pet.spec.L || 0.4) * 3.2); } },

    // ---------------- personality ----------------
    openTraits(pet) {
      const g = this.g; pet = pet || g.selected; if (!pet) return; const a = A.ensure(pet.def); const body = h('div');
      const fav = (k) => 0;
      body.append(h('div', { class: 'muted small' }, `${pet.def.name} is ${A.summary(pet.def)}. Traits shape how it moves, learns, eats, plays and sleeps. They also drift slightly with the way you care for it.`));
      const grid = h('div', { class: 'traits' });
      for (const [k, ic, name, lo, hi, desc] of A.INFO) { const v = a[k];
        grid.append(h('div', { class: 'trait' }, h('div', { class: 'row' }, h('b', null, ic + ' ' + name), h('span', { class: 'small muted' }, `${v} · ${A.label(v)}`)), h('div', { class: 'tr' }, h('div', { class: 'tf', style: `width:${v}%` }), h('div', { class: 'tm' })), h('div', { class: 'row small muted' }, h('span', null, lo), h('span', null, hi)), h('div', { class: 'small muted' }, desc))); }
      body.append(grid);
      this.openModal(`🧬 ${pet.def.name}'s personality`, body, { drawer: g.mode === 'sandbox' || g.mode === 'story', cls: 'wide' });
    }
  });

  // pet panel: character chips + dress / bed / traits buttons
  const origRefresh = PS.UI.prototype.refreshPet;
  PS.UI.prototype.refreshPet = function (light) {
    origRefresh.call(this, light);
    const g = this.g, p = g.selected; if (!p || (g.mode !== 'sandbox' && g.mode !== 'story')) return;
    if (this.petPanel.querySelector('.gearbox')) { if (!light) { /* full rebuild wipes it */ } else return; }
    if (this.petPanel.querySelector('.gearbox')) return;
    const top = A.top(p.def, 3); const q = PS.Beds.quality(p);
    this.petPanel.append(h('div', { class: 'gearbox' },
      h('div', { class: 'chips' }, ...top.map(t => h('span', { class: 'badge', title: 'Personality' }, t.icon + ' ' + t.name))),
      h('div', { class: 'row2' }, h('button', { onclick: () => this.openTraits(p) }, '🧬 Traits'), h('button', { onclick: () => this.openWardrobe(p) }, '👗 Dress'), h('button', { onclick: () => this.openBeds(p) }, '🛏️ Bed')),
      h('div', { class: 'small muted' }, `Bed: ${PS.Beds.def(p).name} (sleep ×${q.m.toFixed(2)})`)));
  };

  const origShow = PS.Splash.show; PS.Splash.show = function () { const el = origShow.call(this); const by = el.querySelector('.by'); if (by) by.textContent = PS.VERSION + ' · ' + PS.CREDIT; return el; };
  // Release marking
  const origAbout = PS.UI.prototype.openAbout;
  if (origAbout) PS.UI.prototype.openAbout = function () { origAbout.call(this); const b = this.modal.querySelector('.body'); if (b) b.append(h('div', { class: 'small muted', style: 'margin-top:10px' }, `Critter Haven 3D — ${PS.VERSION} · ${PS.CREDIT || 'Produced by Jack Orville Rose Jr'}`)); };
  const origMenu = PS.UI.prototype.showMenu;
  PS.UI.prototype.showMenu = function () { origMenu.apply(this, arguments); const c = this.menuEl.querySelector('.credit'); if (c && !c.dataset.rel) { c.dataset.rel = 1; c.textContent = `${PS.VERSION} · ${c.textContent}`; } };
})(window.PS);
