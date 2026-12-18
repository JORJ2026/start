/* Splash screen, mobile mode, zoom controls, animal encyclopedia, credits. */
(function (PS) {
  'use strict';
  const h = PS.h; const CREDIT = 'Produced by Jack Orville Rose Jr';
  PS.CREDIT = CREDIT;

  // ---------------- splash ----------------
  PS.Splash = {
    show() {
      const tips = PS.TIPS || ['Hold or stroke a pet to pet it'];
      const el = h('div', { id: 'splash' }, h('div', { class: 'grid' }), h('div', { class: 'mark' }),
        h('h1', null, h('span', { class: 'l' }, h('span', null, 'Critter')), h('span', { class: 'l' }, h('span', null, 'Haven 3D'))),
        h('div', { class: 'sub' }, 'A hands-on 3D pet simulator — 23 animal types · 394 breeds'),
        h('div', { class: 'load' }, h('i')), h('div', { class: 'go' }, 'Tap or click to start'),
        h('div', { class: 'tip' }, 'Tip — ' + tips[(Math.random() * tips.length) | 0]),
        h('div', { class: 'by' }, CREDIT));
      const early = () => { this.tapped = true; el.classList.add('queued'); };
      el.addEventListener('pointerdown', early); this._early = early;
      document.body.appendChild(el); this.el = el; this.bar = el.querySelector('.load i'); this.t0 = performance.now();
      return el;
    },
    progress(p) { if (this.bar) this.bar.style.width = Math.round(p * 100) + '%'; },
    ready(onGo) {
      const el = this.el; if (!el) return; const wait = Math.max(0, 1800 - (performance.now() - this.t0));
      setTimeout(() => { this.progress(1); el.classList.add('ready');
        const go = () => { el.removeEventListener('pointerdown', go); window.removeEventListener('keydown', go); el.classList.add('out'); setTimeout(() => el.remove(), 650); onGo && onGo(); };
        el.removeEventListener('pointerdown', this._early);
        if (this.tapped) { setTimeout(go, 350); return; }
        el.addEventListener('pointerdown', go); window.addEventListener('keydown', go);
      }, wait);
    }
  };

  Object.assign(PS.UI.prototype, {
    // ---------------- mobile ----------------
    applyMobile() {
      const s = this.g.settings; const mode = s.uiMode || 'auto';
      const auto = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || innerWidth < 820;
      const on = mode === 'mobile' || (mode === 'auto' && auto);
      document.body.classList.toggle('mobile', on); this.mobile = on;
      if (on && !this._mobInit) { this._mobInit = true; this.petPanel.classList.add('mini'); }
      return on;
    },
    initMobile() {
      const g = this.g;
      document.addEventListener('gesturestart', e => e.preventDefault());
      document.addEventListener('dblclick', e => { if (e.target === document.body) e.preventDefault(); });
      g.canvas.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
      window.addEventListener('resize', () => this.applyMobile());
      // tap the pet panel header to expand / collapse on phones
      this.petPanel.addEventListener('click', e => { if (this.mobile && e.target.tagName !== 'BUTTON' && (e.target.closest('h2'))) this.petPanel.classList.toggle('mini'); });
      // double-tap to focus/zoom
      let lastTap = 0, lastPos = null;
      g.canvas.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') return; const now = performance.now(); if (now - lastTap < 320 && lastPos && Math.hypot(e.clientX - lastPos[0], e.clientY - lastPos[1]) < 30) { const p = g.pick(e); if (p) { g.select(p); g.followSel = true; g.orbit.dist = Math.max(0.2, (p.rig.radius || 0.3) * 1.8); this.haptic(15); } else { g.orbit.dist *= 0.6; } lastTap = 0; } else { lastTap = now; lastPos = [e.clientX, e.clientY]; } });
      // haptics on buttons
      document.addEventListener('click', e => { if (this.mobile && e.target.closest && e.target.closest('button')) this.haptic(8); }, true);
      this.applyMobile();
    },
    haptic(ms) { try { if (navigator.vibrate && this.g.settings.haptics !== false) navigator.vibrate(ms); } catch (e) { } },
    openMobileMenu() {
      if (this._mm) { this._mm.remove(); this._mm = null; return; }
      const b = (t, f) => h('button', { onclick: () => { this._mm.remove(); this._mm = null; f(); } }, t);
      this._mm = h('div', { id: 'mobileMenu', class: 'panel' }, b('🛒  Store', () => this.openStore()), b('🍳  Kitchen', () => this.openKitchen()), b('🐾  Your pets', () => this.openPets()),
        b('📚  Encyclopedia', () => this.openEncyclopedia()), b('⚙️  Graphics & settings', () => this.openSettings()), b('⋯  More', () => this.openMore()), b('☰  Main menu', () => this.showMenu()));
      document.body.appendChild(this._mm);
    },
    // ---------------- zoom controls ----------------
    initZoom() {
      const g = this.g; const MIN = 0.12, MAX = 120;
      const toSlider = (d) => Math.round(Math.log(d / MIN) / Math.log(MAX / MIN) * 100);
      const fromSlider = (v) => MIN * Math.pow(MAX / MIN, v / 100);
      const slider = h('input', { type: 'range', min: 0, max: 100, value: toSlider(g.orbit.dist), title: 'Zoom', oninput: (e) => { g.orbit.dist = fromSlider(+e.target.value); g.zoomAnim = null; } });
      let rep = null; const hold = (f) => ({ onpointerdown: (e) => { e.preventDefault(); f(); clearInterval(rep); rep = setInterval(f, 70); }, onpointerup: () => clearInterval(rep), onpointerleave: () => clearInterval(rep) });
      const zin = () => { g.orbit.dist = Math.max(MIN, g.orbit.dist * 0.88); }, zout = () => { g.orbit.dist = Math.min(MAX, g.orbit.dist / 0.88); };
      this.zoomCtl = h('div', { id: 'zoomCtl', class: 'panel' },
        h('button', Object.assign({ title: 'Zoom in (+)' }, hold(zin)), '+'), h('div', { class: 'zlvl' }, slider), h('button', Object.assign({ title: 'Zoom out (−)' }, hold(zout)), '−'),
        h('button', { title: 'Re-centre on pet (F)', onclick: () => { if (g.selected) { g.followSel = true; g.orbit.dist = Math.max(0.35, (g.selected.rig.radius || 0.3) * 3.2 + 0.3); } else if (g.parade) { g.orbit.target = [g.parade.W / 2, g.parade.H * 0.5, 0]; g.orbit.dist = g.parade.W * 0.66; } } }, '⌖'),
        h('button', { title: 'Overview — zoom out to see the whole play area', onclick: () => { if (g.parade) { g.orbit.target = [g.parade.W / 2, g.parade.H * 0.5, 0]; g.orbit.dist = g.parade.W * 0.9; } else { g.followSel = false; g.orbit.target = [0, 0.5, 0.5]; g.orbit.dist = 26; g.orbit.pitch = 0.75; } } }, '⛶'),
        h('button', { title: 'Camera mode (C)', onclick: () => this.cycleCamera() }, '🎥'));
      document.body.appendChild(this.zoomCtl); this.zoomSlider = slider; this._toSlider = toSlider;
      window.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === '+' || e.key === '=') { if (g.mode !== 'parade') zin(); } if (e.key === '-' || e.key === '_') { if (g.mode !== 'parade') zout(); } });
    },
    updateZoomUI() { if (!this.zoomCtl) return; const show = this.g.mode !== 'menu'; this.zoomCtl.classList.toggle('hidden', !show); if (show && document.activeElement !== this.zoomSlider) this.zoomSlider.value = this._toSlider(this.g.orbit.dist); },
    // ---------------- encyclopedia ----------------
    openEncyclopedia(sp, breedName) {
      const g = this.g; sp = sp || (g.selected ? g.selected.def.species : 'cat'); const S = PS.SP[sp]; const SI = PS.SPECIES_INFO[sp] || {}; const list = PS.breeds(sp);
      const st = this._ency = this._ency || {}; st.sp = sp; st.breed = breedName ?? st.breed; if (st.lastSp !== sp) { st.breed = breedName ?? null; st.lastSp = sp; } st.q = st.q || '';
      const tabs = h('div', { class: 'tabs' }, ...PS.SPECIES.map(s => h('button', { class: s.id === sp ? 'sel' : '', onclick: () => this.openEncyclopedia(s.id, null) }, s.icon + ' ' + s.single)));
      const side = h('div', { class: 'side' }); const main = h('div', { class: 'main' });
      const search = h('input', { placeholder: `Search ${list.length}…`, value: st.q, style: 'width:100%;border-left:0;border-right:0;border-top:0', oninput: (e) => { st.q = e.target.value; renderList(); } });
      const lst = h('div', { class: 'list' });
      const renderList = () => { lst.innerHTML = ''; lst.append(h('div', { class: 'li' + (!st.breed ? ' on' : ''), onclick: () => { st.breed = null; this.openEncyclopedia(sp, null); } }, h('span', { class: 'n' }, `About ${S.name.toLowerCase()}`)));
        for (const b of list.slice().sort((a, c) => a.name.localeCompare(c.name))) { if (st.q && !b.name.toLowerCase().includes(st.q.toLowerCase())) continue; lst.append(h('div', { class: 'li' + (st.breed === b.name ? ' on' : ''), onclick: () => this.openEncyclopedia(sp, b.name) }, h('span', { class: 'n' }, b.name), h('span', { class: 'stars small' }, '★'.repeat(b.diff)))); } };
      renderList(); side.append(search, lst);
      const fg = (pairs) => h('div', { class: 'factgrid' }, ...pairs.filter(p => p[1]).map(([k, v, cls]) => h('div', null, h('b', null, k), h('span', { class: cls || '' }, v))));
      if (!st.breed) {
        g.showPreview && g.mode === 'sandbox' && g.showPreview(null);
        main.append(h('h3', { style: 'margin:0 0 4px;font-size:22px' }, S.icon, ' ', S.name), h('div', { class: 'muted' }, h('i', null, SI.sci || ''), ' · ', SI.family || ''),
          fg([['Origin', SI.origin], ['Lifespan', SI.life], ['Diet', SI.diet], ['Social life', SI.social], ['Activity', SI.activity], ['Special need', S.special.icon + ' ' + S.special.label], ['Breeds in game', String(list.length)]]),
          h('h4', { class: 'sec' }, 'Did you know?'), ...(SI.facts || []).map(f => h('div', { class: 'fact' }, f)),
          h('h4', { class: 'sec' }, 'Caring for them'), h('p', { style: 'line-height:1.6' }, SI.care || ''),
          (PS.CARE_EXTRA && PS.CARE_EXTRA[sp]) || null ? h('ul', { style: 'line-height:1.6' }, ...((PS.CARE_EXTRA && PS.CARE_EXTRA[sp]) || []).map(t => h('li', null, t))) : '',
          S.wild ? h('div', { class: 'note' }, '🌲 Wild / exotic animal — in most places it is illegal or unethical to keep as a pet. In the game you care for them as a rescue, sanctuary or rehab keeper.') : '',
          h('h4', { class: 'sec' }, 'Common health problems'), h('div', null, ...PS.Vet.forSpecies(sp).map(c => h('span', { class: 'ing' }, c.name))),
          h('h4', { class: 'sec' }, 'Home-made recipes'), h('div', null, ...PS.RECIPES.filter(r => r.for.includes(sp)).map(r => h('span', { class: 'ing' }, r.icon, ' ', r.name))));
      } else {
        const bi = list.findIndex(b => b.name === st.breed); const b = list[bi]; const I = PS.breedInfo(sp, b.name) || {};
        const status = I.status || ''; const scls = /Critically/.test(status) ? 'status-cr' : /Endangered/.test(status) ? 'status-en' : /Vulnerable/.test(status) ? 'status-vu' : /Near/.test(status) ? 'status-nt' : /Least/.test(status) ? 'status-lc' : '';
        if (g.mode === 'sandbox' || g.mode === 'story') g.showPreview(PS.newPetDef(sp, bi, 0, { seed: 4242, size: 1, name: b.name }));
        main.append(h('h3', { style: 'margin:0 0 4px;font-size:22px' }, b.name), h('div', { class: 'muted' }, I.sci ? h('i', null, I.sci) : S.single, ' · ', b.traits || ''),
          fg([['Origin', I.origin], ['Adult weight', I.weight], ['Lifespan', I.life], ['Group / registry', I.group], ['Conservation', status, scls], ['Care difficulty', '★'.repeat(b.diff) + '☆'.repeat(5 - b.diff)],
            sp === 'cat' ? ['Coat', { h: 'Hairless', s: 'Short', m: 'Medium', l: 'Long', c: 'Curly (rex)', w: 'Wire' }[b.coat]] : sp === 'dog' ? ['Shoulder height', Math.round(b.height * 100) + ' cm'] : null,
            sp === 'dog' ? ['Coat', { h: 'Hairless', s: 'Short', m: 'Medium', l: 'Long', c: 'Curly', w: 'Wire', d: 'Double / fluffy' }[b.coat]] : null].filter(Boolean)),
          I.fact ? h('div', { class: 'fact' }, '💡 ', I.fact) : '',
          h('h4', { class: 'sec' }, 'Coats & colours'), h('div', { class: 'swatches' }, ...b.looks.map(ln => { const L = PS.LOOKS[ln]; return h('div', { class: 'sw', title: ln, style: `background: linear-gradient(135deg, ${L.a} 0 50%, ${L.white > 0.3 ? L.c : L.point ? L.p : L.b} 50% 100%)` }); })),
          h('h4', { class: 'sec' }, `About ${S.name.toLowerCase()} in general`), h('p', { class: 'small', style: 'line-height:1.6' }, SI.care || ''),
          h('div', { class: 'row2' }, h('button', { class: 'primary', onclick: () => { this._adopt = { sp, breed: bi, look: 0, q: '' }; this.openStore('adopt'); } }, '🏡 Adopt this breed'), h('button', { onclick: () => this.openEncyclopedia(sp, null) }, `← All about ${S.name.toLowerCase()}`)));
      }
      this.openModal('📚 Animal Encyclopedia', h('div', null, tabs, h('div', { class: 'ency' }, side, main)), { cls: 'wide', drawer: g.mode === 'sandbox' || g.mode === 'story', onClose: () => g.showPreview && g.showPreview(null) });
      setTimeout(() => { const on = lst.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }, 0);
    }
  });

  // hook into UI construction
  const baseInit = PS.UI.prototype.initExtras;
  PS.UI.prototype.initExtras = function () {
    baseInit.call(this); this.initMobile(); this.initZoom();
    // header: mobile hamburger + encyclopedia
    const btns = this.topBtns; const enc = h('button', { onclick: () => this.openEncyclopedia(), title: 'Animal encyclopedia' }, '📚 Learn');
    btns.insertBefore(enc, btns.children[3]);
    const ham = h('button', { class: 'mkeep mob-only', onclick: () => this.openMobileMenu(), title: 'Menu' }, '≡'); btns.appendChild(ham);
  };
  const baseUpd = PS.UI.prototype.updateFloats;
  PS.UI.prototype.updateFloats = function (dt) { baseUpd.call(this, dt); this.updateZoomUI(); };
  // credit line on the main menu
  const baseMenu = PS.UI.prototype.showMenu;
  PS.UI.prototype.showMenu = function () { baseMenu.call(this); const box = this.menuEl.querySelector('.box'); if (box && !box.querySelector('.credit')) box.appendChild(h('div', { class: 'credit' }, CREDIT)); if (this._mm) { this._mm.remove(); this._mm = null; } };
  const baseAbout = PS.UI.prototype.openAbout;
  PS.UI.prototype.openAbout = function () { baseAbout.call(this); const body = this.modal.querySelector('.body .dialog'); if (body) body.appendChild(h('p', { class: 'small muted', style: 'margin-top:18px;letter-spacing:.12em;text-transform:uppercase;font-size:10px' }, CREDIT)); };
})(window.PS);
