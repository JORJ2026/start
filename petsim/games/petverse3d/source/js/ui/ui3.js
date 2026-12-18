/* PetVerse 3D — Release 1.0 UI layer: splash, mobile mode, camera/zoom controls, encyclopedia, about.
 * Produced by Jack Orville Rose Jr. */
(function () {
  const UI = PS.UI, G = PS.Game, D = PS.data;
  const $ = s => document.querySelector(s);
  const X = () => UI._x;
  PS.VERSION = '1.0.0'; PS.RELEASE = 'Release 1'; PS.PRODUCER = 'Jack Orville Rose Jr';

  /* ---------------- first run on phones → lighter preset ---------------- */
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  let hadSettings = false; try { hadSettings = !!localStorage.getItem('petverse3d_settings_v1'); } catch (e) { }
  if (!hadSettings && (coarse || window.innerWidth < 820)) { G.settings.preset = 'low'; G.settings.mobileMode = 'auto'; }
  G.settings = Object.assign({ mobileMode: 'auto', camPad: true, haptics: true }, G.settings);

  /* ---------------- mobile mode ---------------- */
  UI.isMobile = () => G.settings.mobileMode === 'on' || (G.settings.mobileMode === 'auto' && (coarse || window.innerWidth < 820));
  UI.applyMobile = function () { const was = document.body.classList.contains('mobile'); document.body.classList.toggle('mobile', UI.isMobile()); const pp = document.getElementById('petPanel'); if (pp && !was && UI.isMobile()) pp.classList.add('collapsed'); if (pp && !UI.isMobile()) pp.classList.remove('collapsed'); document.body.classList.toggle('nopad', !G.settings.camPad); PS.World.resize && PS.World.resize(); };
  window.addEventListener('resize', () => UI.applyMobile());
  window.visualViewport && window.visualViewport.addEventListener('resize', () => PS.World.resize && PS.World.resize());
  UI.haptic = (ms) => { if (G.settings.haptics && navigator.vibrate && UI.isMobile()) try { navigator.vibrate(ms || 12); } catch (e) { } };
  document.addEventListener('click', e => { if (e.target.closest('button')) { UI.haptic(8); PS.Audio && PS.Audio.click && PS.Audio.click(); } }, true);
  // bottom-sheet handle for the pet panel
  const basePanel = UI.refreshPanel;
  UI.refreshPanel = function () {
    basePanel();
    const el = $('#petPanel'); if (!el || el.classList.contains('hidden')) return;
    if (!el.querySelector('.sheet-handle')) { const h = document.createElement('div'); h.className = 'sheet-handle'; h.dataset.act = 'sheet'; h.innerHTML = '<i></i><span>' + (el.classList.contains('collapsed') ? 'Show needs ▲' : 'Hide needs ▼') + '</span>'; el.prepend(h); }
  };

  /* ---------------- camera & zoom pad ---------------- */
  function buildPad() {
    const pad = document.createElement('div'); pad.id = 'camPad';
    pad.innerHTML = `<button data-act="cam" data-id="in" title="Zoom in (+)">＋</button><button data-act="cam" data-id="out" title="Zoom out (−)">－</button>
      <button data-act="cam" data-id="left" title="Rotate left (←)">⟲</button><button data-act="cam" data-id="right" title="Rotate right (→)">⟳</button>
      <button data-act="cam" data-id="up" title="Tilt up (↑)">⤒</button><button data-act="cam" data-id="down" title="Tilt down (↓)">⤓</button>
      <button data-act="cam" data-id="focus" title="Follow selected pet (F)">◎</button><button data-act="cam" data-id="overview" title="Overview of the whole yard (O)">▦</button>
      <div class="zoomrow"><input type="range" min="0" max="100" value="50" data-inp="camZoom" aria-label="Zoom" orient="vertical"></div>`;
    document.getElementById('app').appendChild(pad);
    // hold-to-repeat for buttons
    let rep = null;
    pad.addEventListener('pointerdown', e => { const b = e.target.closest('[data-act=cam]'); if (!b || ['focus', 'overview'].includes(b.dataset.id)) return; camAct(b.dataset.id); clearInterval(rep); rep = setInterval(() => camAct(b.dataset.id, true), 60); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => pad.addEventListener(ev, () => clearInterval(rep)));
  }
  function camAct(id, repeat) {
    const c = PS.World.controls;
    if (id === 'in') c.zoomBy(repeat ? .96 : .82); if (id === 'out') c.zoomBy(repeat ? 1.04 : 1.22);
    if (id === 'left') c.rotateBy(repeat ? .04 : .2); if (id === 'right') c.rotateBy(repeat ? -.04 : -.2);
    if (id === 'up') c.rotateBy(0, repeat ? .025 : .1); if (id === 'down') c.rotateBy(0, repeat ? -.025 : -.1);
    if (id === 'focus') UI.focusSelected();
    if (id === 'overview') { c.follow = null; c.setTarget(new THREE.Vector3(0, 0, 5), 34, c.yaw, .95); }
  }
  function syncZoomSlider() { const s = document.querySelector('[data-inp=camZoom]'); if (!s || document.activeElement === s) return; const c = PS.World.controls; const v = Math.log(c.goalDist / c.limit.minD) / Math.log(c.limit.maxD / c.limit.minD); s.value = Math.round((1 - v) * 100); }
  setInterval(syncZoomSlider, 250);

  /* ---------------- splash ---------------- */
  UI.splash = function () {
    const el = document.getElementById('loading'); if (!el) return;
    el.classList.add('splash');
    el.innerHTML = `<div class="sp-inner"><div class="sp-presents">${PS.PRODUCER} presents</div>
      <div class="sp-logo"><span class="sp-paw">🐾</span><span class="sp-name">PetVerse<b>3D</b></span></div>
      <div class="sp-sub">The hands-on pet life simulator · ${Object.values(D.BREEDS).reduce((a, b) => a + b.length, 0)} breeds · ${D.SPECIES_ORDER.length} species</div>
      <div class="sp-bar"><i></i></div><div class="sp-meta">${PS.RELEASE} · v${PS.VERSION}</div><div class="sp-skip">Tap or click to continue</div></div>`;
    UI._splashT0 = performance.now();
  };
  UI.splashDone = function () {
    const el = document.getElementById('loading'); if (!el) return;
    const go = () => { el.classList.add('sp-out'); setTimeout(() => el.classList.add('hidden'), 650); };
    const wait = Math.max(0, 2600 - (performance.now() - (UI._splashT0 || 0)));
    el.addEventListener('pointerdown', go, { once: true });
    setTimeout(go, wait);
  };

  /* ---------------- encyclopedia ---------------- */
  let enc = { sp: null, breed: null, q: '', pet: null };
  UI.openEncyclopedia = function (sp, breedId, pet) { enc = { sp: sp || null, breed: breedId || null, q: '', pet: pet || null }; X().openModal('ency', encHTML(), true); afterEnc(); };
  function afterEnc() { if (enc.breed && $('#previewCanvas')) X().startPreview(enc.sp, enc.breed); else X().stopPreview(); }
  function li(arr) { return '<ul>' + arr.map(x => `<li>${X().esc(x)}</li>`).join('') + '</ul>'; }
  function encHTML() {
    const esc = X().esc, stars = X().stars;
    const crumbs = `<div class="crumbs"><button class="ghost" data-act="enc" data-id="">Encyclopedia</button>${enc.sp ? ` / <button class="ghost" data-act="enc" data-id="${enc.sp}">${D.SPECIES[enc.sp].plural}</button>` : ''}${enc.breed ? ` / <span>${esc(D.BREEDS[enc.sp].find(b => b.id === enc.breed).name)}</span>` : ''}</div>`;
    if (!enc.sp) {
      const q = enc.q.toLowerCase();
      if (q) {
        const hits = []; for (const sp of D.SPECIES_ORDER) for (const b of D.BREEDS[sp]) if (b.name.toLowerCase().includes(q) || ((D.BREED_INFO[b.name] || {}).origin || '').toLowerCase().includes(q)) hits.push(b);
        return `<h2>📚 Animal Encyclopedia</h2>${crumbs}<div class="filt"><input placeholder="Search breeds, species or countries…" data-inp="encq" value="${esc(enc.q)}"></div><div class="enc-list">${hits.slice(0, 200).map(b => `<button class="enc-row" data-act="encb" data-id="${b.id}"><span>${D.SPECIES[b.species].icon}</span><b>${esc(b.name)}</b><small>${esc((D.BREED_INFO[b.name] || {}).origin || D.SPECIES[b.species].name)}</small></button>`).join('') || '<p class="dim">No matches.</p>'}</div>`;
      }
      return `<h2>📚 Animal Encyclopedia</h2>${crumbs}<p class="dim">Learn about every species and breed in PetVerse — where they come from, how they behave, what they need and what can go wrong.</p>
        <div class="filt"><input placeholder="Search breeds, species or countries…" data-inp="encq" value=""></div>
        <div class="spgrid">${D.SPECIES_ORDER.map(sp => `<button class="spcard" data-act="enc" data-id="${sp}"><span class="big-ic">${D.SPECIES[sp].icon}</span><b>${D.SPECIES[sp].plural}</b><small>${D.BREEDS[sp].length} breeds · ${esc((D.SPECIES_INFO[sp] || {}).sci || '')}</small></button>`).join('')}</div>`;
    }
    const S = D.SPECIES[enc.sp], I = D.SPECIES_INFO[enc.sp] || {}, F = D.FACTS[enc.sp] || [];
    if (!enc.breed) {
      return `<h2>${S.icon} ${S.plural}</h2>${crumbs}<div class="enc-grid">
        <section><div class="lbl">Scientific name</div><p><i>${esc(I.sci || '')}</i></p><div class="lbl">Overview</div><p>${esc(I.overview || '')}</p><div class="lbl">Temperament</div><p>${esc(I.temperament || '')}</p></section>
        <section><div class="kv"><span>Lifespan</span><b>${esc(F[0] || '—')}</b></div><div class="kv"><span>Origin / range</span><b>${esc(F[1] || '—')}</b></div><div class="kv"><span>Breeds in game</span><b>${D.BREEDS[enc.sp].length}</b></div>
          <div class="lbl">Diet</div><p>${esc(S.diet)}</p><div class="lbl">Housing</div><p>${esc(I.housing || '')}</p><div class="lbl">Enrichment</div><p>${esc(I.enrichment || '')}</p></section>
        <section><div class="lbl">Common health problems</div>${li(I.health || [])}<div class="lbl">Care quirks</div>${li(S.quirks)}${S.legal ? `<div class="lbl">Law & ethics</div><p class="warn">${esc(S.legal)}</p>` : ''}<div class="lbl">Did you know?</div>${li(I.fun || [])}</section></div>
        <div class="lbl">Breeds & varieties</div><div class="enc-list">${D.BREEDS[enc.sp].map(b => `<button class="enc-row" data-act="encb" data-id="${b.id}"><b>${esc(b.name)}</b><small>${esc((D.BREED_INFO[b.name] || {}).origin || '')}</small><em>${stars(b.diff)}</em></button>`).join('')}</div>`;
    }
    const b = D.BREEDS[enc.sp].find(x => x.id === enc.breed); const P = D.breedProfile(b), info = P.info;
    const pet = enc.pet;
    return `<h2>${S.icon} ${esc(b.name)}</h2>${crumbs}<div class="enc-breed"><div><canvas id="previewCanvas" width="420" height="320"></canvas></div><div>
      ${info.fact ? `<p class="lead">${esc(info.fact)}</p>` : ''}
      ${info.origin ? `<div class="kv"><span>Origin</span><b>${esc(info.origin)}</b></div>` : ''}${info.group ? `<div class="kv"><span>Group</span><b>${esc(info.group)}</b></div>` : ''}
      ${info.temperament ? `<div class="kv"><span>Temperament</span><b>${esc(info.temperament)}</b></div>` : ''}
      <div class="kv"><span>Size</span><b>${esc(P.size)}</b></div>${P.coat ? `<div class="kv"><span>Coat</span><b>${esc(P.coat)}</b></div>` : ''}${P.groom ? `<div class="kv"><span>Grooming</span><b>${esc(P.groom)}</b></div>` : ''}
      <div class="kv"><span>Typical lifespan (species)</span><b>${esc(P.life || '—')}</b></div><div class="kv"><span>Care difficulty</span><b>${stars(b.diff)}</b></div>
      <div class="lbl">Diet</div><p>${esc(S.diet)}</p><div class="lbl">What they need</div><p>${esc((D.SPECIES_INFO[enc.sp] || {}).housing || '')}</p>
      ${S.legal ? `<p class="warn">⚖️ ${esc(S.legal)}</p>` : ''}
      <div class="btnrow">${pet ? `${S.noBath ? '<button class="ghost" data-act="ia" data-id="bathe">🛁 Water bath (?)</button>' : (['bird', 'fish', 'snake'].includes(pet.species) ? '' : '<button class="ghost" data-act="ia" data-id="bathe">🛁 Water bath</button>')}<button class="ghost" data-act="rehome">🏡 Rehome ${esc(pet.name)}</button>` : (G.s && G.s.mode !== 'vet' && G.s.mode !== 'menu' ? `<button class="primary" data-act="encAdopt" data-id="${b.id}">Adopt this breed</button>` : '')}</div>
      <p class="dim sm">Educational summary — always talk to a veterinarian or qualified keeper before getting any animal.</p></div></div>`;
  }

  /* ---------------- about ---------------- */
  function aboutHTML() {
    return `<h2>About PetVerse 3D</h2><div class="about"><div class="sp-logo small"><span class="sp-paw">🐾</span><span class="sp-name">PetVerse<b>3D</b></span></div>
      <div class="kv"><span>Version</span><b>${PS.RELEASE} · v${PS.VERSION}</b></div><div class="kv"><span>Produced by</span><b>${PS.PRODUCER}</b></div>
      <div class="kv"><span>Content</span><b>${D.SPECIES_ORDER.length} species · ${Object.values(D.BREEDS).reduce((a, b) => a + b.length, 0)} breeds · ${D.RECIPES.length} recipes · ${D.DISEASES.length} vet conditions</b></div>
      <div class="kv"><span>Engine</span><b>three.js · procedural models, fur, audio</b></div>
      <p class="dim sm">Recipes and veterinary content are for education and fun, not professional advice.</p></div>`;
  }

  /* ---------------- extend click / input / settings ---------------- */
  const baseExt = UI.ext;
  UI.ext = function (act, id, t, e) {
    switch (act) {
      case 'cam': camAct(id); return true;
      case 'sheet': { const el = $('#petPanel'); el.classList.toggle('collapsed'); const s = el.querySelector('.sheet-handle span'); if (s) s.textContent = el.classList.contains('collapsed') ? 'Show needs ▲' : 'Hide needs ▼'; return true; }
      case 'ency': UI.openEncyclopedia(); return true;
      case 'enc': enc.sp = id || null; enc.breed = null; enc.q = ''; $('#modalBody').innerHTML = encHTML(); afterEnc(); $('.modal-box').scrollTop = 0; return true;
      case 'encb': { const sp = D.SPECIES_ORDER.find(s => D.BREEDS[s].some(b => b.id === id)); enc.sp = sp; enc.breed = id; if (enc.pet && enc.pet.breedId !== id) enc.pet = null; $('#modalBody').innerHTML = encHTML(); afterEnc(); $('.modal-box').scrollTop = 0; return true; }
      case 'encAdopt': { const st = X().storeState(); st.tab = 'adopt'; st.sp = id.split('_')[0]; st.breed = id; UI.openStore(); return true; }
      case 'learn': UI.openEncyclopedia(X().storeState().sp, id); return true;
      case 'about': X().openModal('about', aboutHTML()); return true;
      case 's_mobile': G.settings.mobileMode = id; G.saveSettings(); UI.applyMobile(); document.querySelectorAll('[data-act=s_mobile]').forEach(b => b.classList.toggle('on', b.dataset.id === id)); return true;
      case 's_camPad': case 's_haptics': G.settings[act.slice(2)] = t.checked; G.saveSettings(); UI.applyMobile(); return true;
    }
    return baseExt ? baseExt(act, id, t, e) : false;
  };
  const baseExtInput = UI.extInput;
  UI.extInput = function (k, v, e) {
    if (k === 'encq') { enc.q = v; $('#modalBody').innerHTML = encHTML(); const i = document.querySelector('[data-inp=encq]'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } return; }
    if (k === 'camZoom') { const c = PS.World.controls; const f = 1 - v / 100; c.goalDist = c.limit.minD * Math.pow(c.limit.maxD / c.limit.minD, f); return; }
    baseExtInput && baseExtInput(k, v, e);
  };
  // inject extra controls into HUD, menu, settings, adopt preview
  const baseHUD = UI.refreshHUD;
  UI.refreshHUD = function () {
    baseHUD();
    const r = document.querySelector('#hud .hud-r'); if (r && !r.querySelector('[data-act=ency]')) { const b = document.createElement('button'); b.dataset.act = 'ency'; b.title = 'Animal encyclopedia'; b.innerHTML = '📚<span>Learn</span>'; const before = r.querySelector('[data-act=progress]'); r.insertBefore(b, before); }
  };
  const setModeClass = m => { document.body.className = document.body.className.replace(/\bmode-\w+/g, '').trim(); document.body.classList.add('mode-' + m); };
  const baseModeChange = UI.onModeChange;
  UI.onModeChange = function () { baseModeChange(); if (G.s) setModeClass(G.s.mode); };
  const baseMenu = UI.showMenu;
  UI.showMenu = function () {
    baseMenu(); setModeClass('menu');
    const btns = document.querySelector('.menu-btns'); if (btns && !btns.querySelector('[data-act=ency]')) { const b = document.createElement('button'); b.className = 'big'; b.dataset.act = 'ency'; b.innerHTML = '<b>📚 Encyclopedia</b><small>Learn about every species and breed</small>'; btns.appendChild(b); }
    const foot = document.querySelector('.menu-card .foot'); if (foot) foot.innerHTML = `${UI.isMobile() ? 'One finger: orbit · two fingers: pinch-zoom & pan · tap a pet to select' : 'Drag: orbit · right/shift-drag: pan · scroll or ＋/－: zoom · click a pet to select'}<br><span class="credit">${PS.RELEASE} · v${PS.VERSION} · Produced by ${PS.PRODUCER} · <a href="#" data-act="about">About</a></span>`;
  };
  // settings additions (append a section after the modal renders)
  const mo = new MutationObserver(() => {
    if (X().modalKind() === 'settings' && !document.querySelector('#mobileSettings')) {
      const tools = document.querySelector('#modalBody .tools'); if (!tools) return;
      const d = document.createElement('div'); d.id = 'mobileSettings';
      d.innerHTML = `<h4>📱 Mobile & touch</h4><div class="pills">${['auto', 'on', 'off'].map(m => `<button class="pill ${G.settings.mobileMode === m ? 'on' : ''}" data-act="s_mobile" data-id="${m}">${{ auto: 'Auto-detect', on: 'Mobile mode ON', off: 'Desktop layout' }[m]}</button>`).join('')}</div>
        <label class="tog"><input type="checkbox" data-act="s_camPad" ${G.settings.camPad ? 'checked' : ''}> Show on-screen camera & zoom pad</label>
        <label class="tog"><input type="checkbox" data-act="s_haptics" ${G.settings.haptics ? 'checked' : ''}> Vibration feedback (phones)</label>
        <h4>ℹ️ About</h4><p class="dim sm">${PS.RELEASE} · v${PS.VERSION} · Produced by ${PS.PRODUCER} · <a href="#" data-act="about">More</a></p>`;
      tools.appendChild(d);
    }
    // "learn more" on adopt preview
    const ar = document.querySelector('.apreview .arow');
    if (ar && !document.querySelector('.apreview [data-act=learn]')) { const st = X().storeState(); const b = document.createElement('button'); b.className = 'ghost'; b.dataset.act = 'learn'; b.dataset.id = st.breed; b.textContent = '📚 Learn more'; ar.parentNode.insertBefore(b, ar); }
  });
  window.addEventListener('DOMContentLoaded', () => { mo.observe(document.getElementById('modalBody'), { childList: true, subtree: false }); buildPad(); UI.applyMobile(); });
  // keyboard camera controls
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || !G.s) return;
    const k = e.key;
    if (k === '+' || k === '=') camAct('in'); if (k === '-' || k === '_') camAct('out');
    if (k === 'ArrowLeft') camAct('left'); if (k === 'ArrowRight') camAct('right'); if (k === 'ArrowUp') camAct('up'); if (k === 'ArrowDown') camAct('down');
    if (k === 'o' || k === 'O') camAct('overview');
  });
  // haptic tick on interaction progress milestones
  const baseBar = UI.interactBar;
  UI.interactBar = function (S, tick) { if (S && tick) { const q = Math.floor((S.prog || 0) * 4); if (q !== UI._lastQ) { UI._lastQ = q; if (q > 0) UI.haptic(10); } } baseBar(S, tick); };
})();
