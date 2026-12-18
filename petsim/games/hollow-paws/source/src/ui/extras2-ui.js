/* Hollow Paws v1.2 UI: new hub, daily quests, Manor panel (rules, themes, HUD), pawn shop, breed compare,
   notification log, favourites/notes/names/share, care-all, pause + speed keys */
(function (HP) {
  const UI = HP.ui, A = UI.A, esc = HP.esc, X = HP.X, X2 = HP.X2;
  const sel = () => HP.game.selected();

  /* ---------- hub (replaces v1.1 hub, keeps every old entry) ---------- */
  A.hub = () => {
    const S = HP.game.S, p = sel();
    const done = S.q ? S.q.list.filter((q) => q.done).length : 0;
    const entries = [
      ['quests', '📜', 'Daily Quests', S.q ? `${done}/3 done tonight` : 'Not available here'],
      ['manor', '🏚️', `Manor Level ${X2.manorLevel()}`, `Shop discount ${Math.round(X2.discount() * 100)}% · rules, themes, interface`],
      ['achievements', '🏅', 'Achievements', `${Object.keys(X.meta.ach).length}/${HP.ACHIEVEMENTS.length} unlocked`],
      ['bestiary', '📕', 'Bestiary', `${Object.keys(X.meta.best).length}/${HP.DATA.count()} creatures discovered`],
      ['compare', '⚖️', 'Compare Creatures', 'Side-by-side stats for any two'],
      ['stats', '📊', 'Statistics', 'Everything you have done at the manor'],
      ['inventory', '🎒', 'Inventory', `${Object.keys(S.inv).length} kinds of items`],
      ['pawn', '🪙', 'Pawn Shop', 'Sell spare items back for half price'],
      ['careAll', '🧺', 'Care for Everyone', 'Water and feed every pet from your stock'],
      ['petShow', '🏆', 'Midnight Pet Show', S.showDay === S.day ? 'Over for tonight' : p ? `Enter ${esc(p.name)} (once per night)` : 'Select a pet first'],
      ['fortune', '🔮', 'Crystal Ball', S.prophecyDay === S.day ? 'Dark until next night' : 'One free prophecy per night'],
      ['notifs', '🔔', 'Notification Log', 'The last 80 messages'],
      ['photo', '📸', 'Photo mode', 'Hide the UI and save a screenshot (P)'],
      ['tutorial', '🎓', 'Replay tutorial', 'The five-step introduction']
    ];
    UI.openModal('🌙 Hollow Manor', `<div class="list">${entries.map(([a, i, t, d]) => `<div class="item"><h4>${i} ${t}</h4><div class="meta">${d}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="${a}">Open</button></div></div>`).join('')}</div>`);
  };

  /* ---------- quests ---------- */
  A.quests = () => {
    const S = HP.game.S;
    if (!S.q) return UI.toast('No quests in this mode.');
    const L = S.q.list;
    UI.openModal('📜 Daily Quests', `<div class="list">${L.map((q) => `<div class="item ${q.done ? 'ok' : ''}"><h4>${q.done ? '✅' : '🎯'} ${esc(X2.questText(q))}</h4>
      <div class="meta">Progress ${Math.min(q.have, q.n)}/${q.n} · Reward ${HP.money(X2.questReward(q))}</div><div class="mini"><i style="width:${Math.min(100, q.have / q.n * 100)}%;background:var(--gold)"></i></div></div>`).join('')}
      <div class="item ${S.q.bonus ? 'ok' : ''}"><h4>🎁 All three</h4><div class="meta">Bonus ${HP.money(50)} and extra Manor XP. Quests refresh each night. Completed so far: ${X.meta.qdone || 0}.</div></div></div>`);
  };

  /* ---------- Manor panel ---------- */
  A.manor = () => {
    const S = HP.game.S, rules = S.rules || 'normal', xp = X.meta.mxp || 0, lv = X2.manorLevel(), next = Math.pow(lv, 2) * 30;
    const theme = X.meta.theme || 'crimson';
    UI.openModal(`🏚️ Manor — Level ${lv}`, `<div style="font-size:14px;line-height:1.6">
      <p>Manor XP ${Math.round(xp)} / ${next}. Earn it from quests. Every level takes 1% off store prices (max 15%).</p>
      <h5>Game rules</h5><div class="tabs">${[['gentle', '🌼 Gentle (needs −30%)'], ['normal', '🕯️ Normal'], ['hard', '☠️ Hardcore (needs +35%)']].map(([k, l]) => `<button class="btn ${rules === k ? 'on' : 'ghost'}" data-a="rules" data-v="${k}">${l}</button>`).join('')}</div>
      <h5>Game speed</h5><div class="tabs">${[1, 2, 4].map((n) => `<button class="btn ${(S.speed || 1) === n ? 'on' : 'ghost'}" data-a="speed" data-v="${n}">×${n}</button>`).join('')}<button class="btn ghost" data-a="pause">${HP.game.paused ? '▶️ Resume' : '⏸️ Pause'} (Space)</button></div>
      <h5>Accent colour</h5><div class="tabs">${Object.entries(HP.THEMES).map(([k, t]) => `<button class="btn ${theme === k ? 'on' : 'ghost'}" data-a="theme" data-v="${k}">${t.name}</button>`).join('')}</div>
      <h5>Interface</h5><div class="tabs"><button class="btn ${X.meta.compact ? 'on' : 'ghost'}" data-a="compact">📱 Compact HUD</button><button class="btn ${X.meta.instant ? 'ghost' : 'on'}" data-a="handsOn">🖐️ Hands-on actions</button></div></div>`);
  };
  A.rules = (k) => { HP.game.S.rules = k; UI.toast(k === 'hard' ? '☠️ Hardcore rules: pets need much more care.' : k === 'gentle' ? '🌼 Gentle rules: needs fall more slowly.' : '🕯️ Normal rules.'); HP.game.save(); A.manor(); };
  A.speed = (n) => { X2.setSpeed(+n); A.manor(); };
  A.pause = () => { X2.togglePause(); UI.closeModal(); };
  A.theme = (k) => { X.meta.theme = k; X.saveMeta(); applyTheme(); A.manor(); };
  A.handsOn = () => { X.meta.instant = !X.meta.instant; X.saveMeta(); A.manor(); };
  A.compact = () => { X.meta.compact = !X.meta.compact; X.saveMeta(); applyTheme(); A.manor(); };
  function applyTheme() {
    const t = HP.THEMES[X.meta.theme || 'crimson'] || HP.THEMES.crimson;
    document.documentElement.style.setProperty('--blood', t.blood); document.documentElement.style.setProperty('--blood2', t.blood2);
    document.body.classList.toggle('compact', !!X.meta.compact);
  }

  /* ---------- pawn shop ---------- */
  A.pawn = () => {
    const S = HP.game.S;
    const rows = Object.entries(S.inv).filter(([k, n]) => n > 0 && HP.ITEMS[k] && !HP.ITEMS[k].reuse && !['habitat', 'acc'].includes(HP.ITEMS[k].cat)).map(([k, n]) => {
      const it = HP.ITEMS[k], val = Math.max(1, Math.floor(it.price * 0.5));
      return `<div class="item"><h4>${it.icon} ${esc(it.name)} ×${n}</h4><div class="row"><span class="price">${HP.money(val)} each</span><span class="grow"></span><button class="btn small" data-a="sell" data-v="${k}">Sell 1</button></div></div>`;
    }).join('');
    UI.openModal('🪙 Pawn Shop', `<div class="list">${rows || '<div class="empty">Nothing to sell.</div>'}</div>`);
  };
  A.sell = (k) => {
    const S = HP.game.S; if (!S.inv[k]) return;
    S.inv[k]--; if (S.inv[k] <= 0) delete S.inv[k];
    HP.game.earn(Math.max(1, Math.floor(HP.ITEMS[k].price * 0.5)), `— sold ${HP.ITEMS[k].name}`); HP.game.save(); A.pawn();
  };

  /* ---------- care for everyone ---------- */
  A.careAll = () => {
    if (HP.act) HP.act.bulk = true;
    try { careAllInner(); } finally { if (HP.act) HP.act.bulk = false; }
  };
  const careAllInner = () => {
    const S = HP.game.S, keep = HP.game.sel; let fed = 0, watered = 0;
    S.pets.filter((p) => !p.ghost && !p.sleeping).forEach((p) => {
      HP.game.select(p.id);
      if (p.s.water < 75 && p.sp !== 'fish') { HP.game.action('water'); watered++; }
      if (p.s.food < 70) {
        const v = HP.Pet.variety(p);
        const k = Object.keys(S.inv).find((key) => S.inv[key] > 0 && HP.ITEMS[key] && HP.ITEMS[key].cat === 'food' && HP.dietOk(v.diet, HP.ITEMS[key]));
        if (k) { HP.game.action('feed', k); fed++; }
      }
    });
    if (keep) HP.game.select(keep);
    UI.closeModal(); UI.toast(`🧺 Watered ${watered}, fed ${fed}.`, fed + watered ? 'good' : '');
  };

  /* ---------- compare ---------- */
  A.compare = () => {
    const opts = HP.SPECIES_ORDER.map((sp) => `<optgroup label="${esc(HP.SPECIES[sp].name)}">${HP.DATA.varieties(sp).map((v) => `<option value="${v.id}">${esc(v.name)}</option>`).join('')}</optgroup>`).join('');
    UI.openModal('⚖️ Compare Creatures', `<div class="row"><select id="cmpA" onchange="HP.X2.cmp()">${opts}</select><select id="cmpB" onchange="HP.X2.cmp()">${opts}</select></div><div id="cmpOut"></div>`);
    const b = document.getElementById('cmpB'); if (b) b.selectedIndex = 120; X2.cmp();
  };
  X2.cmp = function () {
    const find = (id) => HP.DATA.all().find((v) => v.id === id);
    const a = find(document.getElementById('cmpA').value), b = find(document.getElementById('cmpB').value);
    const rows = [['Species', (v) => HP.SPECIES[v.sp].one], ['Difficulty', (v) => '💀'.repeat(v.diff)], ['Strain', (v) => v.strain.name], ['Diet', (v) => HP.DIETS[v.diet]],
      ['Size', (v) => v.sizeM < 1 ? Math.round(v.sizeM * 100) + ' cm' : v.sizeM.toFixed(2) + ' m'], ['Price', (v) => HP.money(v.price)], ['Temper', (v) => v.aggr > 0.4 ? 'vicious' : v.aggr > 0.2 ? 'snappy' : 'tolerant'],
      ['Venomous', (v) => v.venom ? 'yes' : 'no'], ['Quirk', (v) => (HP.QUIRKS[v.sp] || { desc: '—' }).desc]];
    document.getElementById('cmpOut').innerHTML = `<table style="width:100%;margin-top:10px;font-size:13px;border-collapse:collapse">${rows.map(([n, f]) => `<tr><td style="color:var(--gold);padding:4px 6px">${n}</td><td style="padding:4px 6px">${esc(f(a))}</td><td style="padding:4px 6px">${esc(f(b))}</td></tr>`).join('')}</table>`;
  };

  /* ---------- notification log ---------- */
  A.notifs = () => UI.openModal('🔔 Notification Log', `<div class="log" style="max-height:60vh">${X2.log.map((n) => `<div style="color:${n.kind === 'bad' ? 'var(--bad)' : n.kind === 'good' ? 'var(--good)' : 'var(--bone)'}"><small style="color:var(--dim)">${new Date(n.t).toLocaleTimeString()}</small> ${esc(n.msg)}</div>`).join('') || 'Nothing yet.'}</div>`);

  /* ---------- pet extras ---------- */
  A.star = () => { const p = sel(); if (!p) return; p.star = !p.star; UI.toast(p.star ? `⭐ ${p.name} is now a favourite.` : `${p.name} removed from favourites.`); HP.game.save(); UI.closeModal(); UI.refresh(); };
  A.note = () => { const p = sel(); if (!p) return; const n = prompt('A note about ' + p.name + ':', p.note || ''); if (n !== null) { p.note = n.slice(0, 140); HP.game.save(); UI.closeModal(); UI.info(); } };
  A.nameGen = () => {
    const p = sel(); if (!p) return;
    const pool = HP.PRIMATES.includes(p.sp) ? HP.NAMES2.primate : HP.NAMES2[p.sp] || HP.NAMES2.any;
    p.name = pool[Math.floor(Math.random() * pool.length)]; UI.toast(`🎲 It answers to ${p.name} now.`); HP.game.save(); UI.closeModal(); UI.refresh();
  };
  A.share = () => {
    const p = sel(); if (!p) return; const v = HP.Pet.variety(p);
    const t = `${p.name} the ${v.full} — Lv${p.lvl || 1} ${HP.SPECIES[p.sp].one}, difficulty ${'💀'.repeat(v.diff)}, bond ${Math.round(p.s.bond)} · Hollow Paws`;
    try { navigator.clipboard.writeText(t); UI.toast('📋 Card copied to the clipboard.', 'good'); } catch (e) { UI.toast(t); }
  };

  /* ---------- keys: Space pause, 1/2/3 speed ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (!HP.game.running || !HP.game.S || HP.game.S.mode === 'vet' || HP.vet.active || UI.modalKind) return;
    if (e.key === ' ') { e.preventDefault(); X2.togglePause(); }
    else if (e.key === '1') X2.setSpeed(1); else if (e.key === '2') X2.setSpeed(2); else if (e.key === '3') X2.setSpeed(4);
    else if (e.key.toLowerCase() === 'j') A.quests();
  });

  const css = document.createElement('style');
  css.textContent = `
    #pausechip { position:fixed; left:50%; top:54px; transform:translateX(-50%); background:rgba(0,0,0,.7); color:var(--warn); border:1px solid var(--line); padding:3px 14px; border-radius:14px; font-size:13px; z-index:30; display:none; pointer-events:none; }
    body.compact #objective, body.compact #minimap, body.compact .xprow { display:none !important; }
  `;
  document.head.appendChild(css);
  applyTheme();
})(window.HP);
