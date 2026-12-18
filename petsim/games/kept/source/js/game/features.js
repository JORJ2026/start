/* KEPT — v3 features: camera zoom, mobile/touch mode, splash screen, Field Guide (animal education), credits.
   Produced by Jack Orville Rose Jr. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data, UI = K.ui, P = K.player;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CREDIT = 'Produced by Jack Orville Rose Jr';
  const store = (k, d) => { try { return U.store.get(k, d); } catch (e) { return d; } };
  const put = (k, v) => { try { U.store.set(k, v); } catch (e) { /* ignore */ } };
  try { console.info('%cKEPT%c — ' + CREDIT, 'color:#c8a060;font-weight:bold', 'color:#888'); } catch (e) { /* ignore */ }

  /* =========================== ZOOM =========================== */
  const Z = (K.zoom = { t: 1, min: 0.28, max: 1.45 });
  Z.set = function (v, quiet) {
    Z.t = U.clamp(v, Z.min, Z.max);
    if (!quiet) Z.hud();
  };
  Z.by = f => Z.set(Z.t * f);
  Z.hud = function () {
    let h = document.getElementById('zoomhud'); if (!h) { h = document.createElement('div'); h.id = 'zoomhud'; document.getElementById("app").appendChild(h); }
    h.innerHTML = '<span>ZOOM</span><i><u style="width:' + Math.round((1 - (Z.t - Z.min) / (Z.max - Z.min)) * 100) + '%"></u></i><b>' + (1 / Z.t).toFixed(1) + '×</b>';
    h.classList.add('on'); clearTimeout(Z._h); Z._h = setTimeout(() => h.classList.remove('on'), 1400);
  };
  window.addEventListener('wheel', e => {
    if (!K.game.running || K.ui.isOpen() || (e.target.closest && e.target.closest('.modal'))) return;
    e.preventDefault(); Z.by(e.deltaY > 0 ? 1.1 : 1 / 1.1);
  }, { passive: false });
  window.addEventListener('keydown', e => {
    if (!K.game.running || K.ui.isOpen() || (e.target && e.target.tagName === 'INPUT')) return;
    if (e.code === 'Equal' || e.code === 'NumpadAdd' || e.code === 'PageUp') Z.by(1 / 1.15);
    else if (e.code === 'Minus' || e.code === 'NumpadSubtract' || e.code === 'PageDown') Z.by(1.15);
    else if (e.code === 'Digit0' || e.code === 'Numpad0') Z.set(1);
  });
  const oTick = K.extras.tick;
  K.extras.tick = function (dt) { oTick.call(K.extras, dt); P.zoomMul = U.damp(P.zoomMul || 1, Z.t, 9, dt); };

  /* =========================== MOBILE =========================== */
  const M = (K.mobile = { mode: store('kept_mobile_v1', {}).mode || 'auto', sens: store('kept_mobile_v1', {}).sens || 2.2, size: store('kept_mobile_v1', {}).size || 1, on: false });
  const detect = () => ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0 || (window.matchMedia && matchMedia('(pointer:coarse)').matches);
  M.apply = function () {
    M.on = M.mode === 'on' || (M.mode === 'auto' && detect());
    document.body.classList.toggle('mobile', M.on);
    document.body.style.setProperty('--tsz', M.size);
    P.noLock = M.on || P.noLock;
    if (P.touchPad) P.showTouch(P._touchWanted);
    put('kept_mobile_v1', { mode: M.mode, sens: M.sens, size: M.size });
  };
  P.showTouch = function (on) { P._touchWanted = on; if (P.touchPad) P.touchPad.style.display = on && M.on ? 'block' : 'none'; };
  M.nearestPet = function () { let best = null, bd = 4; (K.game.pets || []).forEach(p => { const d = Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z); if (d < bd && !p.rec.dead) { bd = d; best = p; } }); return best; };

  P.initTouch = function () {
    if (P.touchPad) return;
    const pad = U.el('div', 'touch');
    pad.innerHTML = '<div class="tzone tl"><div class="joy"><i></i></div></div><div class="tzone tr"></div>' +
      '<div class="tcol"><button data-k="SKIP" class="tskip">SKIP</button><button data-k="ACT" class="tact">ACT</button></div>' +
      '<div class="tbtns"><button data-k="E">USE</button><button data-k="CARE">CARE</button><button data-k="F">LIGHT</button><button data-k="R">RUN</button><button data-k="C">CROUCH</button><button data-k="Z+">＋</button><button data-k="Z-">－</button><button data-k="M">MENU</button></div>';
    document.body.appendChild(pad); P.touchPad = pad;
    const tl = pad.querySelector('.tl'), tr = pad.querySelector('.tr'), joy = pad.querySelector('.joy'), knob = joy.firstChild;
    let lt = null; const rt = {}; let pinch = null;
    const R = 46;
    tl.addEventListener('touchstart', e => { if (lt) return; const t = e.changedTouches[0]; lt = { id: t.identifier, x: t.clientX, y: t.clientY }; joy.style.left = t.clientX + 'px'; joy.style.top = t.clientY + 'px'; joy.classList.add('on'); knob.style.transform = 'translate(-50%,-50%)'; K.audio.init(); e.preventDefault(); }, { passive: false });
    tr.addEventListener('touchstart', e => {
      K.audio.init();
      for (const t of e.changedTouches) rt[t.identifier] = { x: t.clientX, y: t.clientY, x0: t.clientX, y0: t.clientY, t0: performance.now() };
      const ids = Object.keys(rt); if (ids.length === 2) { const a = rt[ids[0]], b = rt[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: Z.t }; }
      e.preventDefault();
    }, { passive: false });
    window.addEventListener('touchmove', e => {
      for (const t of e.changedTouches) {
        if (lt && t.identifier === lt.id) {
          let dx = t.clientX - lt.x, dy = t.clientY - lt.y; const l = Math.hypot(dx, dy); if (l > R) { dx = dx / l * R; dy = dy / l * R; }
          P.move.x = U.clamp(dx / R * 1.15, -1, 1); P.move.y = U.clamp(dy / R * 1.15, -1, 1);
          knob.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px))';
          P.touchRun = P.touchRunLock || l >= R * 0.98;
        }
        const r = rt[t.identifier];
        if (r) {
          if (pinch && Object.keys(rt).length >= 2) { r.x = t.clientX; r.y = t.clientY; const ids = Object.keys(rt), a = rt[ids[0]], b = rt[ids[1]]; const d = Math.hypot(a.x - b.x, a.y - b.y); Z.set(pinch.z * pinch.d / Math.max(20, d)); }
          else { P.turn((t.clientX - r.x) * M.sens, (t.clientY - r.y) * M.sens); r.x = t.clientX; r.y = t.clientY; }
        }
      }
    }, { passive: true });
    const end = e => {
      for (const t of e.changedTouches) {
        if (lt && t.identifier === lt.id) { lt = null; P.move.x = P.move.y = 0; joy.classList.remove('on'); P.touchRun = !!P.touchRunLock; }
        const r = rt[t.identifier];
        if (r) { if (!pinch && performance.now() - r.t0 < 230 && Math.hypot(r.x - r.x0, r.y - r.y0) < 12 && !K.ui.isOpen()) P.interact(); delete rt[t.identifier]; if (Object.keys(rt).length < 2) pinch = null; }
      }
    };
    window.addEventListener('touchend', end); window.addEventListener('touchcancel', end);
    pad.querySelectorAll('button').forEach(b => {
      const k = b.dataset.k;
      b.addEventListener('touchstart', e => {
        e.preventDefault(); K.audio.init(); b.classList.add('down');
        if (k === 'E') P.interact();
        else if (k === 'ACT') { if (K.activity) { K.activity.mouse = true; K.activity.edge = true; } }
        else if (k === 'SKIP') { if (K.activity && K.activity.cur) K.activity.skip(); }
        else if (k === 'F') P.toggleFlash();
        else if (k === 'R') { P.touchRunLock = !P.touchRunLock; P.touchRun = P.touchRunLock; b.classList.toggle('on', P.touchRunLock); }
        else if (k === 'C') { P.touchCrouch = !P.touchCrouch; P.keys.KeyX = P.touchCrouch; b.classList.toggle('on', P.touchCrouch); }
        else if (k === 'Z+') Z.by(1 / 1.25);
        else if (k === 'Z-') Z.by(1.25);
        else if (k === 'CARE') { const p = M.nearestPet(); if (p) UI.openCare(p); else UI.toast('Get closer to a pet first.'); }
        else if (k === 'M') UI.pause();
      }, { passive: false });
      const up = () => { b.classList.remove('down'); if (k === 'ACT' && K.activity) K.activity.mouse = false; };
      b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
    });
    // ACT / SKIP visibility follows the current activity
    setInterval(() => { const a = !!(K.activity && K.activity.cur); pad.classList.toggle('acting', a); }, 200);
    M.apply();
  };

  // activity hints speak touch when on mobile
  if (K.activity) {
    const say = K.activity.say;
    K.activity.say = function (title, hint, prog) {
      const r = say.call(K.activity, title, M.on && hint ? hint.replace(/click \/ Space( \/ E)?/gi, 'ACT').replace(/Click \/ Space/g, 'Tap ACT') : hint, prog);
      if (M.on && K.activity.el) { const s = K.activity.el.querySelector('.as'); if (s) s.textContent = 'SKIP button — apply instantly'; }
      return r;
    };
  }

  M.openSettings = function () {
    const h = '<div class="set inline"><b>Touch controls</b><div class="seg"><button data-m="auto">Auto</button><button data-m="on">Always on</button><button data-m="off">Off</button></div><div class="dim">Auto shows touch controls on phones and tablets. “Always on” lets you test them on a computer.</div></div>' +
      '<div class="set"><span>Look sensitivity</span><input type="range" min="0.8" max="5" step="0.1" value="' + M.sens + '" data-s="sens"><em>' + M.sens.toFixed(1) + '</em></div>' +
      '<div class="set"><span>Button size</span><input type="range" min="0.7" max="1.5" step="0.05" value="' + M.size + '" data-s="size"><em>' + M.size.toFixed(2) + '</em></div>' +
      '<h4>How to play on a phone</h4><p class="dim">Left thumb: drag anywhere on the left half to walk (push to the edge to run). Right thumb: drag to look, tap to use what is under the crosshair, pinch to zoom. <b>ACT</b> is the hold button for hands-on tasks such as pouring, brushing and scrubbing. <b>CARE</b> opens the care menu for the nearest pet. <b>SKIP</b> finishes an activity instantly.</p>' +
      '<div class="row"><button data-fs>Fullscreen / landscape</button><button data-close>Done</button></div>';
    const m = UI.modal('Mobile &amp; touch', h, {});
    const mark = () => m.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === M.mode));
    mark();
    m.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { M.mode = b.dataset.m; M.apply(); mark(); });
    m.querySelectorAll('[data-s]').forEach(i => i.oninput = () => { M[i.dataset.s] = +i.value; i.nextSibling.textContent = (+i.value).toFixed(2).replace(/0$/, ''); M.apply(); });
    m.querySelector('[data-fs]').onclick = M.fullscreen;
  };
  M.fullscreen = function () {
    try { const e = document.documentElement; (e.requestFullscreen || e.webkitRequestFullscreen || function () { }).call(e); } catch (er) { /* ignore */ }
    try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { }); } catch (er) { /* ignore */ }
  };

  /* =========================== SPLASH =========================== */
  const Sp = (K.splash = { ready: false, gone: false });
  Sp.go = function () {
    if (!Sp.ready || Sp.gone) return;
    Sp.gone = true; K.audio.init(); try { K.audio.click(); } catch (e) { /* ignore */ }
    const el = document.getElementById('splash'); if (!el) return;
    el.classList.add('out'); setTimeout(() => el.remove(), 900);
    if (M.on) M.fullscreen();
  };
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, e => { if (Sp.ready && !Sp.gone) { e.preventDefault && e.preventDefault(); Sp.go(); } }, true));
  const oStart = K.main.start;
  K.main.start = function () {
    M.apply();
    oStart.apply(K.main, arguments);
    const el = document.getElementById('splash');
    Sp.ready = true;
    if (el) { el.classList.add('ready'); const s = el.querySelector('.sp-go'); if (s) s.textContent = M.on ? 'Tap to begin' : 'Click or press any key to begin'; }
    else Sp.gone = true;
  };

  /* =========================== FIELD GUIDE =========================== */
  const G = (K.guide = {});
  const DIFF = ['', 'Beginner', 'Easy', 'Moderate', 'Demanding', 'Expert'];
  const list = a => '<ul>' + (a || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const tag = (k, v) => v ? '<span class="gt"><i>' + esc(k) + '</i>' + esc(v) + '</span>' : '';
  function needs(sp) {
    const d = sp.decay || {}, L = sp.labels || {};
    return Object.keys(d).sort((a, b) => d[b] - d[a]).slice(0, 3).map(k => (L[k] || k)).join(', ');
  }
  function speciesHTML(sid) {
    const sp = D().speciesById[sid], g = D().guide.species[sid] || {}, n = D().breeds[sid].length;
    return '<h3>' + esc(sp.plural) + '</h3><div class="gtags">' + tag('Breeds in KEPT', String(n)) + tag('Lifespan', g.life) + tag('Adult size', g.size) + tag('Diet type', sp.diet) + tag('Lives', sp.habitat === 'free' ? 'free-roaming in the house' : 'in a ' + sp.habitat) + tag('Price from', U.money(Math.min.apply(null, D().breeds[sid].map(b => b.price)))) + '</div>' +
      '<h4>Overview</h4><p>' + esc(g.over || sp.blurb) + '</p>' +
      '<h4>What they eat</h4><p>' + esc(g.diet) + '</p><p class="bad"><b>Never feed:</b> ' + esc(g.avoid) + '</p>' +
      '<h4>Home &amp; enrichment</h4><p>' + esc(g.home) + '</p><h4>Social needs</h4><p>' + esc(g.social) + '</p>' +
      '<h4>Health watch-list</h4>' + list(g.health) + '<h4>Care tips</h4>' + list(g.tips) +
      '<h4>Did you know?</h4>' + list(g.facts) +
      '<h4>In the wild</h4><p>' + esc(g.wild) + '</p><h4>Should you keep one in real life?</h4><p class="keep">' + esc(g.keep) + '</p>' +
      '<h4>In KEPT</h4><p>Needs that drop fastest: <b>' + esc(needs(sp)) + '</b>. ' + esc(sp.blurb) + '</p>';
  }
  function breedHTML(b) {
    const i = D().guide.breedInfo(b), sp = i.sp, g = i.gs;
    return '<h3>' + esc(b.name) + '</h3><div class="gtags">' + tag('Species', sp.name) + tag('Origin', i.origin) + tag('Weight', i.kg ? (/kg|g$/.test(i.kg) ? i.kg : i.kg + ' kg') : '') + tag('Lifespan', /year/.test(i.yrs || '') ? i.yrs : i.yrs + ' years') + tag('Temperament', i.temper) + tag('Care level', U.stars(b.diff) + ' ' + DIFF[b.diff]) + tag('Price', U.money(b.price)) + '</div>' +
      (i.note ? '<h4>About this breed</h4><p>' + esc(i.note) + '</p>' : '') +
      '<h4>Care for this breed</h4>' + list(i.care) +
      '<h4>Health to watch</h4>' + list(i.health.concat((g.health || []).slice(0, 3))) +
      '<h4>Feeding</h4><p>' + esc(g.diet) + '</p><p class="bad"><b>Never feed:</b> ' + esc(g.avoid) + '</p>' +
      '<h4>Housing</h4><p>' + esc(g.home) + '</p>' +
      '<h4>Did you know?</h4><p>' + esc((g.facts || [''])[U.hash(b.id) % Math.max(1, (g.facts || []).length)]) + '</p>' +
      '<h4>Real-life suitability</h4><p class="keep">' + esc(g.keep) + '</p>' +
      '<h4>In KEPT</h4><p>Needs that drop fastest: <b>' + esc(needs(sp)) + '</b>.</p>';
  }
  UI.openGuide = function (sid, bid) {
    sid = sid || 'cat'; if (bid && D().breedById[bid]) sid = D().breedById[bid].species;
    const html = '<div class="picker guide"><div class="plist"><select class="gsp">' + D().species.map(s => '<option value="' + s.id + '">' + esc(s.plural) + ' (' + D().breeds[s.id].length + ')</option>').join('') + '</select>' +
      '<input class="search" placeholder="Search breeds…"><div class="blist"></div></div>' +
      '<div class="pview"><canvas class="pvc"></canvas><div class="gdet"></div></div></div><div class="credit">' + CREDIT + '</div>';
    const m = UI.modal('Field Guide — learn about every animal', html, { cls: 'wide guide-m' });
    const sel = m.querySelector('.gsp'), listEl = m.querySelector('.blist'), det = m.querySelector('.gdet'), search = m.querySelector('.search');
    sel.value = sid; let cur = null;
    const show = b => {
      cur = b; draw();
      const rep = b || D().breeds[sel.value][0]; K.preview.show(rep);
      det.innerHTML = b ? breedHTML(b) : speciesHTML(sel.value); det.scrollTop = 0;
    };
    const draw = () => {
      const q = search.value.toLowerCase();
      const arr = D().breeds[sel.value].filter(b => b.name.toLowerCase().indexOf(q) >= 0).slice().sort((a, b) => a.name.localeCompare(b.name));
      listEl.innerHTML = '<button class="bitem' + (!cur ? ' on' : '') + '" data-b=""><span>★ About ' + esc(D().speciesById[sel.value].plural) + '</span></button>' + arr.map(b => '<button class="bitem' + (cur && cur.id === b.id ? ' on' : '') + '" data-b="' + b.id + '"><span>' + esc(b.name) + '</span><em>' + U.stars(b.diff) + '</em></button>').join('');
      listEl.querySelectorAll('[data-b]').forEach(el => el.onclick = () => show(el.dataset.b ? D().breedById[el.dataset.b] : null));
    };
    sel.onchange = () => { search.value = ''; show(null); };
    search.oninput = draw;
    K.preview.attach(m.querySelector('.pvc'));
    show(bid ? D().breedById[bid] : null);
  };

  // entry points: main menu, care menu, adoption picker, hotkey J
  const oMenu = UI.showMenu;
  UI.showMenu = function () {
    oMenu.apply(UI, arguments);
    const box = UI.menuEl.querySelector('.mbtns'); if (!box) return;
    const add = (id, txt, before) => { const b = document.createElement('button'); b.dataset.m = id; b.textContent = txt; b.onclick = () => { K.audio.init(); K.audio.click(); UI.menuAction(id); }; const ref = box.querySelector('[data-m=' + before + ']'); box.insertBefore(b, ref || null); };
    add('guide', 'Field Guide', 'bestiary'); add('touch', 'Mobile & Touch', 'settings');
    const foot = UI.menuEl.querySelector('.mfoot'); if (foot) foot.insertAdjacentHTML('beforeend', '<span class="cr">' + CREDIT + '</span>');
  };
  const oAct = UI.menuAction;
  UI.menuAction = function (m) { if (m === 'guide') return UI.openGuide(); if (m === 'touch') return M.openSettings(); return oAct.apply(UI, arguments); };

  const oBP = UI.breedPicker;
  UI.breedPicker = function (sid) {
    const r = oBP.apply(UI, arguments);
    const pl = document.querySelector('.modal .plist'); if (pl) { const b = document.createElement('button'); b.className = 'small'; b.textContent = 'Field guide: learn about this animal'; b.onclick = () => { const on = document.querySelector('.modal .bitem.on'); UI.openGuide(sid, on && on.dataset.b); }; pl.insertBefore(b, pl.firstChild); }
    return r;
  };
  window.addEventListener('keydown', e => {
    if (e.code !== 'KeyJ' || (e.target && e.target.tagName === 'INPUT') || e.repeat || (K.splash && !K.splash.gone)) return;
    if (K.ui.isOpen()) return; if (K.game.running || K.main.menu) UI.openGuide();
  });
  const oHelp = UI.openHelp;
  UI.openHelp = function () { const r = oHelp.apply(UI, arguments); const b = document.querySelector('.modal .pbody'); if (b) b.insertAdjacentHTML('beforeend', '<p class="dim">Zoom: mouse wheel, + / − keys, or pinch. J: Field Guide. 0: reset zoom.<br>' + CREDIT + '</p>'); return r; };
})(window.K);
