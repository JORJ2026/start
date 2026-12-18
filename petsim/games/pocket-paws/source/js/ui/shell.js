// App shell: splash screen, zoom controls, phone mode (layout + touch controls + haptics),
// the "More" sheet, fullscreen and the quiet credit line.
(function () {
  const PS = window.PS, U = PS.util;
  const S = PS.shell = {};
  const $ = s => document.querySelector(s);
  const CREDIT = 'Release 1.0 · Produced by Jack Orville Rose Jr';
  S.CREDIT = CREDIT; S.VERSION = '1.0'; PS.VERSION = '1.0';

  // ---------- splash ----------
  S.splash = function () {
    const el = $('#loading'); if (!el) return;
    const bar = $('#splashbar'), st = $('#splashstate'), go = $('#splashgo');
    let k = 0;
    const steps = ['Planting palm trees…', 'Filling the water bowls…', 'Fluffing pillows…', 'Waking up the pets…', 'Ready!'];
    const iv = setInterval(() => {
      k = Math.min(1, k + 0.07 + Math.random() * 0.08);
      if (bar) bar.style.width = Math.round(k * 100) + '%';
      if (st) st.textContent = steps[Math.min(steps.length - 1, Math.floor(k * (steps.length - 1)))];
      if (k >= 1) { clearInterval(iv); if (go) { go.classList.remove('hidden'); go.focus(); } if (st) st.textContent = PS.isMobile ? 'Best with sound on · landscape or portrait' : 'Best with sound on'; }
    }, 90);
    const dismiss = () => {
      if (k < 1 || el.classList.contains('out')) return;
      el.classList.add('out'); setTimeout(() => el.classList.add('hidden'), 450);
      if (PS.audio && PS.audio.music) PS.audio.startMusic();
      PS.audio && PS.audio.sfx('open');
      window.removeEventListener('keydown', key);
    };
    const key = e => { if (e.key === 'Enter' || e.key === ' ') dismiss(); };
    el.addEventListener('click', dismiss); window.addEventListener('keydown', key);
    S.hideSplash = () => { k = 1; clearInterval(iv); dismiss(); };
    if (/[?&]nosplash/.test(location.search)) S.hideSplash();
  };

  // ---------- zoom ----------
  function zoomUI() {
    const box = $('#zoomctl'); if (!box) return;
    let rep = null;
    const act = z => { if (z === 'in') PS.world.zoom(0.85); else if (z === 'out') PS.world.zoom(1 / 0.85); else { PS.world.cam.follow = null; PS.world.resetCamera(); } sync(); };
    box.querySelectorAll('[data-z]').forEach(b => {
      const z = b.dataset.z;
      b.addEventListener('pointerdown', e => { e.preventDefault(); act(z); S.buzz(6); if (z !== 'reset') { clearInterval(rep); rep = setInterval(() => act(z), 110); } });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => clearInterval(rep)));
    });
    // drag on the bar to set zoom directly
    const zb = box.querySelector('.zbar');
    const setFrom = e => { const r = zb.getBoundingClientRect(), vert = r.height > r.width; const k = vert ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; PS.world.setZoomLevel(k); sync(); };
    zb.addEventListener('pointerdown', e => { zb.setPointerCapture(e.pointerId); setFrom(e); zb.onpointermove = setFrom; });
    zb.addEventListener('pointerup', () => { zb.onpointermove = null; });
    function sync() { const i = zb.querySelector('i'); const k = PS.world.zoomLevel(); i.style.setProperty('--z', Math.round(k * 100) + '%'); }
    PS.bus.on('cam:zoom', sync); setInterval(sync, 400); sync();
    window.addEventListener('keydown', e => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (document.querySelector('#modal-root.open') || (PS.activity && PS.activity.cur)) return;
      if (e.key === '+' || e.key === '=') { act('in'); e.preventDefault(); }
      else if (e.key === '-' || e.key === '_') { act('out'); e.preventDefault(); }
    });
  }

  // ---------- haptics ----------
  S.buzz = function (ms) { if (S.haptics && PS.isMobile && navigator.vibrate) try { navigator.vibrate(ms || 8); } catch (e) { /* ignore */ } };

  // ---------- phone mode ----------
  S.detect = () => {
    const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    return coarse && Math.min(innerWidth, innerHeight) < 820 || innerWidth < 720;
  };
  S.applyMobile = function () {
    const pref = S.mobilePref; // 'auto' | 'on' | 'off'
    const on = pref === 'on' || (pref === 'auto' && S.detect());
    const was = PS.isMobile; PS.isMobile = on;
    const b = document.body;
    b.classList.toggle('mobile', on);
    b.classList.toggle('portrait', innerHeight > innerWidth);
    b.classList.toggle('landscape', innerHeight <= innerWidth);
    b.classList.toggle('touch', !!(window.matchMedia && matchMedia('(pointer: coarse)').matches));
    if (on && !was) { const pp = $('#petpanel'); if (pp) pp.classList.add('collapsed'); }
    if (on !== was && PS.ui && PS.ui.renderPetPanel && PS.game && PS.game.state) PS.ui.renderPetPanel();
  };

  // ---------- bottom sheet (used for "More" and on phones) ----------
  S.sheet = function (title, html, onMount) {
    const root = $('#sheet-root');
    root.innerHTML = `<div class="sheet-back"></div><div class="sheet"><div class="sheet-grab"></div><div class="sheet-head"><h3>${title}</h3><button class="icon-x" aria-label="Close"><svg><use href="#i-close"/></svg></button></div><div class="sheet-body">${html}</div></div>`;
    root.classList.add('open');
    const close = () => S.closeSheet();
    root.querySelector('.sheet-back').onclick = close; root.querySelector('.icon-x').onclick = close;
    // swipe down to close
    const sh = root.querySelector('.sheet'); let y0 = null;
    sh.querySelector('.sheet-grab').addEventListener('pointerdown', e => { y0 = e.clientY; sh.setPointerCapture(e.pointerId); });
    sh.addEventListener('pointermove', e => { if (y0 === null) return; const dy = Math.max(0, e.clientY - y0); sh.style.transform = `translateY(${dy}px)`; });
    sh.addEventListener('pointerup', e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; sh.style.transform = ''; if (dy > 80) close(); });
    if (onMount) onMount(root.querySelector('.sheet-body'));
  };
  S.closeSheet = function () { const r = $('#sheet-root'); r.classList.remove('open'); r.innerHTML = ''; };

  S.more = function () {
    const btns = [...document.querySelectorAll('#topbar .toolbar [data-ui]')].filter(b => getComputedStyle(b).display !== 'none');
    const fs = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
    S.sheet('Menu', `<div class="more-grid">${btns.map(b => `<button class="more-item" data-go="${b.dataset.ui}">${b.querySelector('svg').outerHTML}<span>${b.querySelector('span').textContent}</span>${b.dataset.ui === 'notif' && PS.ui.unread ? `<b class="badge-n">${PS.ui.unread}</b>` : ''}</button>`).join('')}
      <button class="more-item" data-go="_fs"><svg><use href="#i-expand"/></svg><span>${fs}</span></button></div>
      <p class="credit">${CREDIT}</p>`, body => {
      body.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
        S.closeSheet(); S.buzz();
        if (b.dataset.go === '_fs') return S.fullscreen();
        const t = document.querySelector(`#topbar .toolbar [data-ui="${b.dataset.go}"]`); if (t) t.click();
      });
    });
  };
  S.fullscreen = function () {
    const d = document, el = d.documentElement;
    try { if (d.fullscreenElement) d.exitFullscreen(); else (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }); } catch (e) { PS.ui.toast('Full screen is not available in this browser.', 'warn'); }
  };

  // ---------- settings + help additions ----------
  function extendSettings() {
    const UI = PS.ui, base = UI.settings;
    UI.settings = function () {
      base();
      const body = document.querySelector('#modal-root .modal-body'); if (!body) return;
      const sec = document.createElement('div');
      sec.innerHTML = `<h4>Phone &amp; touch</h4>
        <div class="seg" id="mobSeg">${[['auto', 'Auto'], ['on', 'Phone layout'], ['off', 'Desktop layout']].map(([k, l]) => `<button data-m="${k}" class="${S.mobilePref === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="row wrap"><label class="toggle"><input type="checkbox" id="hapT" ${S.haptics ? 'checked' : ''}> Vibration feedback</label>
        <label class="toggle"><input type="checkbox" id="zcT" ${S.zoomBtns ? 'checked' : ''}> Zoom buttons</label>
        <button class="btn sm" id="fsB">Full screen</button></div>
        <p class="small muted">Touch: drag with one finger to look around · pinch to zoom · two-finger drag to pan · tap a pet to select, tap again to pet it.</p>
        <h4>About</h4><p class="small muted">Pocket Paws Island · Official Release 1.0 · ${PS.VARIANT_TOTAL} breeds &amp; kinds · ${PS.SPECIES_ORDER.length} animal types.</p><p class="credit">${CREDIT}</p>`;
      body.appendChild(sec);
      sec.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { S.mobilePref = b.dataset.m; U.store.set('pocketpaws_mobile', S.mobilePref); S.applyMobile(); sec.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); });
      sec.querySelector('#hapT').onchange = e => { S.haptics = e.target.checked; U.store.set('pocketpaws_haptics', S.haptics); S.buzz(20); };
      sec.querySelector('#zcT').onchange = e => { S.zoomBtns = e.target.checked; U.store.set('pocketpaws_zoombtns', S.zoomBtns); document.body.classList.toggle('nozoom', !S.zoomBtns); };
      sec.querySelector('#fsB').onclick = S.fullscreen;
    };
    const help = UI.help;
    UI.help = function () {
      help();
      const body = document.querySelector('#modal-root .help'); if (!body) return;
      body.insertAdjacentHTML('beforeend', `<h4>📱 On a phone or tablet</h4><p>Drag with one finger to look around, pinch to zoom, and drag with two fingers to pan. Tap a pet to select it and tap again to pet it. The <b>☰ More</b> button holds every menu. Swipe the pet card up or down to show or hide stats. Walk mode shows a joystick and action buttons.</p>
        <h4>🔍 Zoom</h4><p>Use the <b>+ / −</b> buttons on the right, scroll the mouse wheel, pinch on a trackpad or touch screen, or press <kbd>+</kbd> / <kbd>−</kbd>. <kbd>R</kbd> resets the camera.</p>
        <h4>📖 Learn</h4><p>The <b>Pet-o-pedia</b> (<kbd>E</kbd>) has real-world facts on every animal and breed: origin, lifespan, diet, housing, health and fun facts.</p>
        <p class="credit">${CREDIT}</p>`);
    };
  }

  // ---------- pet panel gestures on phones ----------
  function panelGestures() {
    const pp = $('#petpanel'); if (!pp) return;
    let y0 = null, t0 = 0;
    pp.addEventListener('pointerdown', e => { if (!PS.isMobile || !e.target.closest('.pp-head')) return; y0 = e.clientY; t0 = performance.now(); });
    pp.addEventListener('pointerup', e => {
      if (y0 === null) return; const dy = e.clientY - y0; y0 = null;
      if (e.target.closest('button') && Math.abs(dy) < 10) return;
      if (dy < -30) pp.classList.remove('collapsed'); else if (dy > 30) pp.classList.add('collapsed');
      else if (performance.now() - t0 < 300 && !e.target.closest('.rename')) pp.classList.toggle('collapsed');
      S.buzz();
    });
  }

  S.init = function () {
    S.mobilePref = U.store.get('pocketpaws_mobile', 'auto');
    S.haptics = U.store.get('pocketpaws_haptics', true);
    S.zoomBtns = U.store.get('pocketpaws_zoombtns', true); document.body.classList.toggle('nozoom', !S.zoomBtns);
    S.applyMobile();
    window.addEventListener('resize', () => S.applyMobile());
    window.addEventListener('orientationchange', () => setTimeout(() => S.applyMobile(), 250));
    // iOS: block page pinch-zoom gestures (the 3D view handles pinch itself)
    ['gesturestart', 'gesturechange'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
    document.addEventListener('dblclick', e => { if (PS.isMobile && !e.target.closest('input,textarea')) e.preventDefault(); }, { passive: false });
    // haptic tick on buttons
    document.addEventListener('pointerdown', e => { if (e.target.closest('button,.pet-card,.act')) S.buzz(6); }, true);
    // notif badge mirrored onto the More button
    const nb = $('#notifBadge'), nb2 = $('#notifBadge2');
    if (nb && nb2) new MutationObserver(() => { nb2.textContent = nb.textContent; nb2.style.display = nb.style.display; }).observe(nb, { attributes: true, childList: true });
    zoomUI(); extendSettings(); panelGestures();
    // the toolbar's More and Pet-o-pedia buttons
    const mb = document.querySelector('#topbar [data-ui="more"]'); if (mb) mb.onclick = () => { S.more(); PS.audio && PS.audio.sfx('click'); };
    const pb = document.querySelector('#topbar [data-ui="pedia"]'); if (pb) pb.onclick = () => { PS.ui.pedia(); PS.audio && PS.audio.sfx('click'); };
    window.addEventListener('keydown', e => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'Escape' && $('#sheet-root.open')) { S.closeSheet(); e.stopImmediatePropagation(); return; }
      if (document.querySelector('#modal-root.open') || (PS.activity && PS.activity.cur) || (PS.walkMode && PS.walkMode.on)) return;
      if (e.key.toLowerCase() === 'e' && PS.game.state && !$('#hud').classList.contains('hidden')) PS.ui.pedia();
    }, true);
  };
})();
