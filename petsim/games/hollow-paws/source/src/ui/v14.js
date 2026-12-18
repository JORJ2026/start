/* Hollow Paws v1.4 — Field Guide, splash, zoom + mobile controls. */
(function (HP) {
  const UI = HP.ui, A = UI.A, X = HP.X, esc = HP.esc, $ = (s, r) => (r || document).querySelector(s);
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
  const meta = () => { const m = X.meta; m.ctl = Object.assign({ mobile: 'auto', haptic: true, stick: true, left: false, scale: 1 }, m.ctl || {}); return m.ctl; };
  const save = () => X.saveMeta && X.saveMeta();
  const CREDIT = 'Produced by Jack Orville Rose Jr';
  const OFFICIAL = 'Release 1 · ' + CREDIT;

  /* ================= FIELD GUIDE ================= */
  const PATTERNS = {
    solid: 'one even colour', tabby: 'striped swirls and an “M” on the forehead', spotted: 'distinct spots', bicolor: 'two colours, often with white', tuxedo: 'dark coat with white chest and paws',
    calico: 'patches of three colours', tortie: 'brindled mix of black and orange', pointed: 'dark extremities (ears, face, legs, tail)', brindle: 'tiger-like streaks', merle: 'mottled patches on a lighter base',
    spotted2: 'spots', striped: 'stripes', patched: 'patches', mask: 'a darker face mask', banded: 'colour bands', ticked: 'each hair banded, giving a salt-and-pepper look', tipped: 'light tips on darker hairs',
    ruff: 'a thick mane or ruff', rings: 'rings along the tail', quills: 'spines instead of fur', cap: 'a darker cap on the head', ape: 'sparse dark body hair', monkey: 'a coloured face and body'
  };
  const sizeWord = (m) => (m < 0.06 ? 'tiny' : m < 0.3 ? 'small' : m < 0.8 ? 'medium' : m < 1.6 ? 'large' : 'giant');
  const sizeTxt = (m) => (m < 1 ? Math.round(m * 100) + ' cm' : m.toFixed(2) + ' m');
  const skull = (n) => '💀'.repeat(n) + '·'.repeat(5 - n);
  function temper(v) { return v.aggr > 0.55 ? 'Vicious: expect bites and a long road to trust.' : v.aggr > 0.35 ? 'Wary and bite-prone until bonded.' : v.aggr > 0.15 ? 'Reserved but approachable.' : 'Calm and tolerant.'; }
  function breedCare(v) {
    const t = [];
    t.push((HP.DIET_INFO[v.diet] || HP.DIETS[v.diet]) + ' Match meals to this diet; the shop and recipes label what suits.');
    if (v.hairless) t.push('Hairless: needs skin care, warmth, and sun protection.');
    if (v.venom) t.push('Venomous: in the game a bite can poison; in real life only experts keep venomous animals.');
    if (v.sizeM > 1.2) t.push('Large animals need more space, food and strength in real life.');
    if (v.diff >= 4) t.push('High difficulty: needs is drain faster and illness is more frequent. Keep a stocked medicine cabinet.');
    else if (v.diff <= 2) t.push('Beginner-friendly: forgiving needs and mild temper.');
    const sp = HP.EDU[v.sp]; if (sp) t.push(sp.care);
    return t;
  }
  function crumbs(parts) { return `<div class="tabs">${parts.map(([l, a, v]) => `<button class="btn small ${a ? 'ghost' : 'on'}" ${a ? `data-a="guide" data-v="${v}"` : ''}>${l}</button>`).join('')}</div>`; }
  const row = (k, v) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`;
  function guideHome() {
    const cards = HP.SPECIES_ORDER.map((sp) => { const S = HP.SPECIES[sp], n = HP.DATA.varieties(sp).length; return `<div class="item"><h4>${S.icon} ${esc(S.name)}</h4><div class="meta">${n} breeds · ${esc((HP.EDU[sp] || {}).life || '')}</div><div class="meta">${esc(HP.FACTS[sp] || '')}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="guide" data-v="sp:${sp}">Read</button></div></div>`; }).join('');
    UI.openModal('📖 Field Guide', `<div class="meta" style="margin-bottom:10px">Real-world facts about each animal, plus what each breed is like in the game. Hollow Paws is fiction — the “scary” strains are invented, but the biology notes are real.</div><div class="list">${cards}</div>`, 'guide');
  }
  function guideSpecies(sp) {
    const S = HP.SPECIES[sp], E = HP.EDU[sp] || {}, vs = HP.DATA.varieties(sp);
    const own = (HP.game.S && HP.game.S.pets || []).filter((p) => p.sp === sp).length;
    const sec = (t, b) => (b ? `<h5>${t}</h5><div style="font-size:14px;line-height:1.55">${esc(b)}</div>` : '');
    const breeds = vs.slice(0, 400).map((v) => `<button class="btn small ghost" data-a="guide" data-v="v:${v.id}">${esc(v.name)}</button>`).join('');
    UI.openModal(`${S.icon} ${esc(S.name)}`, `${crumbs([['Guide', 1, 'home'], [esc(S.name), 0]])}
      <div class="kvs">${row('Typical lifespan', esc(E.life || '—'))}${row('Diet type', esc(HP.DIETS[S.diet] || S.diet))}${row('Keeping it', esc(E.pet || '—'))}${row('Breeds in game', vs.length)}${own ? row('You own', own) : ''}</div>
      ${sec('🌍 Where it lives', E.wild)}${sec('🍽️ What it eats', E.eats)}${sec('🧠 Behaviour', E.acts)}${sec('🩺 Care', E.care)}
      <h5>✨ Did you know?</h5><div style="font-size:14px;line-height:1.55;color:var(--gold)">${esc(E.fact || HP.FACTS[sp] || '')}</div>
      <h5>In the game</h5><div style="font-size:13px;color:var(--dim)">${esc(S.life)}</div>
      <h5>Breeds (${vs.length})</h5><div class="tabs">${breeds}</div>`, 'guide');
  }
  function guideBreed(id) {
    const v = HP.DATA.variety(id.replace(/_\d+$/, ''), id); if (!v) return guideHome();
    const S = HP.SPECIES[v.sp], E = HP.EDU[v.sp] || {};
    const pat = PATTERNS[v.pattern] || (v.pattern ? v.pattern : 'natural');
    const care = breedCare(v).map((x) => `<li>${esc(x)}</li>`).join('');
    UI.openModal(`${S.icon} ${esc(v.name)}`, `${crumbs([['Guide', 1, 'home'], [esc(S.name), 1, 'sp:' + v.sp], [esc(v.name), 0]])}
      <div class="kvs">${row('Species', esc(S.one))}${row('Size', sizeWord(v.sizeM) + ' · ' + sizeTxt(v.sizeM))}${row('Difficulty', skull(v.diff))}${row('Temperament', esc(temper(v)))}${row('Diet', esc(HP.DIETS[v.diet]))}${row('Coat / colour', esc(pat) + ' ' + v.colors.map((c) => `<span class="sw" style="background:${c}"></span>`).join(''))}${row('Lifespan', esc(E.life || '—'))}</div>
      <h5>In Hollow Paws</h5><div style="font-size:14px;line-height:1.55"><span style="color:${v.eye}">${esc(v.strain.name)} strain.</span> ${esc(v.strain.desc)} ${v.note ? esc(v.note) : ''}</div>
      <h5>🩺 Caring for it</h5><ul class="steps" style="color:var(--bone);line-height:1.5">${care}</ul>
      <h5>🌍 About the ${esc(S.one.toLowerCase())}</h5><div style="font-size:14px;line-height:1.55">${esc(E.wild || '')} ${esc(E.acts || '')}</div>
      <h5>✨ Did you know?</h5><div style="font-size:14px;color:var(--gold)">${esc(E.fact || '')}</div>
      <div class="row" style="margin-top:12px"><button class="btn" data-a="doAdoptFromGuide" data-v="${v.id}">Adopt this breed</button></div>`, 'guide');
  }
  A.guide = (arg) => {
    if (!arg || arg === 'home') return guideHome();
    if (arg.startsWith('sp:')) return guideSpecies(arg.slice(3));
    if (arg.startsWith('v:')) return guideBreed(arg.slice(2));
    guideHome();
  };
  A.guideSel = () => { const p = HP.game.selected(); if (p) guideBreed(p.vid || p.variety || HP.Pet.variety(p).id); else guideHome(); };
  A.doAdoptFromGuide = (id) => { if (HP.game.running) A.doAdopt(id); else UI.toast('Start a game to adopt.', 'bad'); };

  /* ================= SPLASH ================= */
  function splash() {
    const s = el(`<div id="splash"><div class="sp-grid"></div><div class="sp-in"><div class="sp-eye">🐾</div><h1>HOLLOW<span>PAWS</span></h1><div class="sp-sub">A scary pet simulator</div><div class="sp-rel">Release 1</div><div class="sp-bar"><i></i></div><div class="sp-go" id="spgo">Loading…</div></div><div class="sp-credit">${OFFICIAL}</div></div>`);
    document.body.appendChild(s);
    const bar = $('.sp-bar i', s), go = $('#spgo', s); let ready = false, t0 = performance.now(), done = false;
    const tick = () => { if (done) return; const k = Math.min(1, (performance.now() - t0) / 1400); bar.style.width = k * 100 + '%'; if (k < 1) requestAnimationFrame(tick); else { ready = true; go.textContent = 'Tap or press any key to enter'; s.classList.add('ready'); } };
    requestAnimationFrame(tick);
    const leave = () => { if (!ready || done) return; done = true; s.classList.add('out'); try { HP.audio && HP.audio.unlock(); } catch (e) { /* */ } setTimeout(() => s.remove(), 700); };
    s.addEventListener('pointerdown', leave); window.addEventListener('keydown', leave, { once: false });
    HP.splash = s;
  }

  /* ================= ZOOM + CAMERA PAD ================= */
  function pad() {
    const p = el(`<div id="campad">
      <div id="stick" hidden><i></i></div>
      <div class="cp-btns">
        <button data-cp="in" aria-label="Zoom in">＋</button><button data-cp="out" aria-label="Zoom out">－</button>
        <button data-cp="rl" aria-label="Rotate left">⟲</button><button data-cp="rr" aria-label="Rotate right">⟳</button>
        <button data-cp="over" aria-label="Overview" title="Whole yard (0)">▦</button><button data-cp="focus" aria-label="Focus pet" title="Focus pet (F)">◎</button>
      </div></div>`);
    $('#app').appendChild(p);
    const hold = {}, C = () => HP.gfx.cam;
    const act = (k, dt) => {
      const c = C();
      if (k === 'in') c.dDist = HP.clamp(c.dDist * Math.exp(-1.4 * dt), c.minD, c.maxD);
      if (k === 'out') c.dDist = HP.clamp(c.dDist * Math.exp(1.4 * dt), c.minD, c.maxD);
      if (k === 'rl') c.yaw += 1.4 * dt; if (k === 'rr') c.yaw -= 1.4 * dt;
    };
    p.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-cp]'); if (!b) return; e.preventDefault(); const k = b.dataset.cp; b.setPointerCapture(e.pointerId); haptic(8);
      if (k === 'over') overview(); else if (k === 'focus') focusPet(); else hold[e.pointerId] = k; });
    const rel = (e) => { delete hold[e.pointerId]; };
    p.addEventListener('pointerup', rel); p.addEventListener('pointercancel', rel);
    // joystick
    const st = $('#stick', p), knob = $('i', st); let sid = null, sv = { x: 0, y: 0 };
    const sm = (e) => { const r = st.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2; let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } sv = { x: dx / R, y: dy / R }; knob.style.transform = `translate(${dx}px,${dy}px)`; };
    st.addEventListener('pointerdown', (e) => { sid = e.pointerId; st.setPointerCapture(sid); sm(e); e.preventDefault(); });
    st.addEventListener('pointermove', (e) => { if (e.pointerId === sid) sm(e); });
    const se = (e) => { if (e.pointerId === sid) { sid = null; sv = { x: 0, y: 0 }; knob.style.transform = ''; } };
    st.addEventListener('pointerup', se); st.addEventListener('pointercancel', se);
    // keys
    const keys = {};
    window.addEventListener('keydown', (e) => {
      if (!HP.game.running || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || '') || !$('#modal').hidden) return;
      const k = e.key;
      if (k === '+' || k === '=') { act('in', 0.25); e.preventDefault(); } else if (k === '-' || k === '_') { act('out', 0.25); e.preventDefault(); }
      else if (k === '0') overview(); else if (k === 'f' || k === 'F') focusPet();
      else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd', 'q', 'e'].includes(k)) { keys[k] = 1; e.preventDefault(); }
    });
    window.addEventListener('keyup', (e) => { delete keys[e.key]; });
    let last = performance.now();
    const loop = (n) => { requestAnimationFrame(loop); const dt = Math.min(0.05, (n - last) / 1000); last = n; if (!HP.gfx.camera) return;
      Object.values(hold).forEach((k) => act(k, dt));
      if (sv.x || sv.y) HP.gfx.pan(sv.x * 520 * dt, sv.y * 520 * dt);
      const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), ky = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
      if (kx || ky) HP.gfx.pan(kx * 520 * dt, ky * 520 * dt);
      if (keys.q) HP.gfx.cam.yaw += 1.4 * dt; if (keys.e) HP.gfx.cam.yaw -= 1.4 * dt;
      p.hidden = !HP.game.running; const busy = !!(HP.act && HP.act.cur); p.classList.toggle('busy', busy);
    };
    requestAnimationFrame(loop);
  }
  function overview() { const c = HP.gfx.cam, Y = HP.world.YARD; UI.freeCam = true; c.dTarget.set((Y.x0 + Y.x1) / 2, 0.5, (Y.z0 + Y.z1) / 2); c.dDist = HP.clamp(34, c.minD, c.maxD); c.pitch = 0.95; }
  function focusPet() { const p = HP.game.selected(); if (!p) return; const e = HP.game.ents.get(p.id); UI.freeCam = false; if (e) HP.gfx.focus(e.focusPoint(), e.focusDist()); }
  HP.v14 = { overview, focusPet };

  /* ================= MOBILE MODE ================= */
  function haptic(ms) { const c = meta(); if (c.haptic && document.body.classList.contains('mobile') && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) { /* */ } } }
  function applyCtl() {
    const c = meta(), coarse = matchMedia('(pointer:coarse)').matches || innerWidth < 820;
    const mob = c.mobile === 'on' || (c.mobile === 'auto' && coarse);
    document.body.classList.toggle('mobile', mob);
    document.body.classList.toggle('lefty', !!c.left);
    const st = $('#stick'); if (st) st.hidden = !(mob && c.stick);
    document.documentElement.style.setProperty('--uis', String(c.scale));
    document.body.classList.toggle('landscape', innerWidth > innerHeight && innerHeight < 520);
  }
  A.controls = () => {
    const c = meta(), b = (on, a, v, t) => `<button class="btn small ${on ? 'on' : 'ghost'}" data-a="${a}" data-v="${v}">${t}</button>`;
    UI.openModal('🎮 Controls & Display', `
      <h5>Mobile mode</h5><div class="tabs">${['auto', 'on', 'off'].map((m) => b(c.mobile === m, 'ctl', 'mobile:' + m, m[0].toUpperCase() + m.slice(1))).join('')}</div>
      <div class="meta">Auto switches on for touch screens. Mobile mode enlarges buttons, adds a thumb joystick, and turns on vibration feedback.</div>
      <h5>Touch helpers</h5><div class="tabs">${b(c.stick, 'ctl', 'stick', '🕹️ Joystick')}${b(c.haptic, 'ctl', 'haptic', '📳 Vibration')}${b(c.left, 'ctl', 'left', '✋ Left-handed layout')}</div>
      <h5>Interface size</h5><div class="tabs">${[0.85, 1, 1.15, 1.3].map((s) => b(c.scale === s, 'ctl', 'scale:' + s, Math.round(s * 100) + '%')).join('')}</div>
      <h5>Screen</h5><div class="tabs"><button class="btn small ghost" data-a="fullscreen">⛶ Fullscreen</button><button class="btn small ghost" data-a="wake">🔆 Keep screen awake</button></div>
      <h5>Camera</h5>
      <div class="meta" style="line-height:1.7">Drag: orbit · Pinch or mouse wheel: zoom · Two fingers / right-drag / Shift-drag: pan · Double-tap a pet: close-up<br>Keys: <b>＋ −</b> zoom · <b>WASD / arrows</b> pan · <b>Q E</b> rotate · <b>0</b> whole yard · <b>F</b> focus pet · <b>Esc</b> cancel an action</div>`, 'controls');
  };
  A.ctl = (v) => { const c = meta(); const [k, val] = v.split(':'); if (k === 'mobile') c.mobile = val; else if (k === 'scale') c.scale = parseFloat(val); else c[k] = !c[k]; save(); applyCtl(); A.controls(); };
  A.fullscreen = () => { const d = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen).call(d); } catch (e) { UI.toast('Fullscreen is not available here.', 'bad'); } };
  A.wake = async () => { try { HP._wl = await navigator.wakeLock.request('screen'); UI.toast('Screen will stay awake.', 'good'); } catch (e) { UI.toast('Wake lock is not available.', 'bad'); } };

  /* ================= wiring ================= */
  // credit in About
  const oa = A.about; A.about = function () { oa && oa(); const b = $('#mbody'); if (b) b.insertAdjacentHTML('beforeend', `<p style="font-size:12px;color:var(--dim);margin-top:18px"><b>${OFFICIAL}</b><br>© Jack Orville Rose Jr. All rights reserved.</p>`); };
  // menu footer extras
  const sm = UI.showMenu.bind(UI);
  UI.showMenu = function () {
    sm();
    const f = $('#menu .mfoot');
    if (f) f.insertAdjacentHTML('beforeend', '<button class="btn ghost" data-a="guide">📖 Field Guide</button><button class="btn ghost" data-a="controls">🎮 Controls</button><button class="btn ghost" data-a="fullscreen">⛶ Fullscreen</button>');
    $('#menu').insertAdjacentHTML('beforeend', `<div class="credit">${OFFICIAL}</div>`);
  };
  // hub entries
  const hub = A.hub; A.hub = function () { hub(); const l = $('#mbody .list'); if (l) l.insertAdjacentHTML('afterbegin', ['guide', '📖', 'Field Guide', 'Real animal facts and breed profiles'].reduce((a, x, i, r) => a, '') + [['guide', '📖', 'Field Guide', 'Real animal facts and a profile for every breed'], ['controls', '🎮', 'Controls & Display', 'Mobile mode, joystick, interface size, camera help']].map(([a, i, t, d]) => `<div class="item"><h4>${i} ${t}</h4><div class="meta">${d}</div><div class="row"><span class="grow"></span><button class="btn small" data-a="${a}">Open</button></div></div>`).join('')); };
  // haptic on any button
  document.addEventListener('click', (e) => { if (e.target.closest('[data-a]')) haptic(8); }, true);
  const tt = UI.toast.bind(UI); UI.toast = function (m, k) { if (k === 'bad') haptic([30, 40, 30]); return tt(m, k); };
  window.addEventListener('resize', applyCtl); window.addEventListener('orientationchange', applyCtl);
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => { if (e.target.id === 'gl') e.preventDefault(); });
  console.info('%cHollow Paws — ' + CREDIT, 'color:#888');
  splash(); pad(); applyCtl();
})(window.HP);
