/* Controller support for every page on the site. Loaded first, before the app's own scripts.
   - Games that read the controller themselves are left alone ("built-in").
   - Other pages get three modes: Menus (move between buttons), Pointer (a cursor you steer) and Keys (the pad acts as keyboard and mouse look).
   Hold View (Back/Share) to change mode. Hold View + Menu (Start/Options) to return to the library. */
(() => {
  if (window.top !== window.self || !navigator.getGamepads || window.__pad) return; window.__pad = 1;
  const me = document.currentScript, HOME = new URL('../', me.src).href, isHome = location.href.split(/[?#]/)[0].replace(/index\.html$/, '') === HOME;
  const app = location.pathname.slice(new URL(HOME).pathname.length).replace(/\/[^/]*$/, ''), KEY = 'hub-pad:' + app;
  const read0 = navigator.getGamepads.bind(navigator); let builtIn = false;
  if (!isHome) try { navigator.getGamepads = () => { builtIn = true; return read0(); }; } catch (e) { }
  const KEYS_FIRST = /^(hollow-woods|hollow-woods-2|threadbare|weird-games\/games\/(neon-borough|liberty-95))$/;
  let chosen = null; try { chosen = localStorage.getItem(KEY); } catch (e) { }
  const mode = () => isHome ? 'menus' : chosen || (builtIn ? 'built-in' : KEYS_FIRST.test(app) ? 'keys' : 'menus');
  const NAMES = { 'built-in': 'Built-in: the app’s own controls', menus: 'Menus: D-pad to move, A to choose, B for Esc', pointer: 'Pointer: left stick to move, A to click', keys: 'Keys: sticks to move and look, A jump, X use, Y Enter, B Esc' };

  // ---------- pages inside frames count too ----------
  const vis = r => r.width > 3 && r.height > 3;
  const views = () => { const out = []; const add = (w, x, y) => { let d; try { d = w.document; if (!d.body) return; } catch (e) { return; } out.push({ w, d, x, y }); for (const f of d.querySelectorAll('iframe')) { const r = f.getBoundingClientRect(); if (r.width > 200 && r.height > 120 && f.contentWindow && d.defaultView.getComputedStyle(f).visibility !== 'hidden') add(f.contentWindow, x + r.left + f.clientLeft, y + r.top + f.clientTop); } }; add(window, 0, 0); return out; };
  const main = () => { const v = views(); return v[v.length - 1]; };
  const at = (x, y) => { let v = { w: window, d: document, x: 0, y: 0 }; for (; ;) { const e = v.d.elementFromPoint(x - v.x, y - v.y); if (e && e.tagName === 'IFRAME') { try { if (e.contentWindow.document.body) { const r = e.getBoundingClientRect(); v = { w: e.contentWindow, d: e.contentWindow.document, x: v.x + r.left + e.clientLeft, y: v.y + r.top + e.clientTop }; continue; } } catch (q) { } } return { e, v }; } };

  // ---------- messages, ring, cursor ----------
  let ui, ring, cur, msg, msgT; const ready = () => {
    if (ui || !document.body) return !!ui; ui = document.createElement('div'); ui.id = 'hub-pad'; ui.setAttribute('aria-hidden', 'true');
    const s = ui.attachShadow({ mode: 'open' }); s.innerHTML = '<style>:host{all:initial}div{position:fixed;z-index:2147483640;pointer-events:none;box-sizing:border-box}#r{border:3px solid #6cc1ff;box-shadow:0 0 0 2px #06121e,0 0 16px rgba(108,193,255,.7);border-radius:4px;display:none}#c{width:26px;height:26px;margin:-13px;border:3px solid #fff;border-radius:50%;background:#1f7fdc;box-shadow:0 0 0 2px #06121e;display:none}#m{left:50%;bottom:26px;transform:translateX(-50%);max-width:92vw;background:#111a24;color:#fff;font:600 16px/1.4 system-ui,sans-serif;padding:10px 16px;border:1px solid #3a5068;border-radius:3px;display:none}</style><div id="r"></div><div id="c"></div><div id="m" role="status"></div>';
    document.documentElement.append(ui); ring = s.getElementById('r'); cur = s.getElementById('c'); msg = s.getElementById('m'); return true;
  };
  const say = (t, ms = 4200) => { if (!ready()) return; msg.textContent = t; msg.style.display = 'block'; clearTimeout(msgT); msgT = setTimeout(() => msg.style.display = 'none', ms); };

  // ---------- menus: move between the things you can click ----------
  const SEL = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex]:not([tabindex="-1"]),[role=button],[role=tab],[role=menuitem],[role=option],[onclick]';
  let target = null, tv = null;
  const rectOf = (e, v) => { const r = e.getBoundingClientRect(); return { left: r.left + v.x, top: r.top + v.y, right: r.right + v.x, bottom: r.bottom + v.y, width: r.width, height: r.height, cx: r.left + r.width / 2 + v.x, cy: r.top + r.height / 2 + v.y }; };
  const inView = r => r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  const list = () => {
    const out = [];
    for (const v of views()) {
      const set = new Set(v.d.querySelectorAll(SEL)), all = v.d.body.getElementsByTagName('*');
      if (all.length < 9000) for (const e of all) if (!set.has(e) && !(e instanceof v.w.SVGElement) && v.w.getComputedStyle(e).cursor === 'pointer' && !(e.parentElement && v.w.getComputedStyle(e.parentElement).cursor === 'pointer') && !e.closest('label,' + SEL) && !e.querySelector(SEL)) set.add(e);
      for (const e of set) { if (e.disabled || e.closest('[inert],[hidden]')) continue; const r = rectOf(e, v); if (!vis(r)) continue; const c = v.w.getComputedStyle(e); if (c.visibility === 'hidden' || (+c.opacity === 0 && e.tagName !== 'INPUT')) continue; out.push({ e, v, r }); }
    }
    // things covered by a dialog can't be chosen; things off screen can, by scrolling to them
    return out.filter(o => { if (!(o.r.cx > 0 && o.r.cy > 0 && o.r.cx < innerWidth && o.r.cy < innerHeight)) return true; const h = at(o.r.cx, o.r.cy).e; return !h || h === o.e || o.e.contains(h) || h.contains(o.e) || (h.closest && h.closest('label') && h.closest('label').control === o.e); });
  };
  const focus = o => {
    if (!o) return; target = o.e; tv = o.v; const r = rectOf(target, tv);
    if (r.top < 70 || r.bottom > innerHeight - 40 || r.left < 0 || r.right > innerWidth) target.scrollIntoView({ block: 'center', inline: 'nearest' });
    try { target.focus({ preventScroll: true }); } catch (e) { } target.dispatchEvent(new tv.w.MouseEvent('mouseover', { bubbles: true, view: tv.w }));
  };
  const move = (dx, dy) => {
    if (target && target.isConnected && dx && adjust(dx)) return;
    const L = list(); if (!L.length) { const v = main(); key(v, dx < 0 ? 'ArrowLeft' : dx > 0 ? 'ArrowRight' : dy < 0 ? 'ArrowUp' : 'ArrowDown', 2); return; }
    const here = target && target.isConnected && vis(rectOf(target, tv)) ? rectOf(target, tv) : null;
    if (!here) { const st = window.PAD_START && document.querySelector(window.PAD_START), so = st && L.find(o => o.e === st); if (so) return focus(so); const V = L.filter(o => inView(o.r)); return focus((V.length ? V : L).sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left)[0]); }
    let best = null, bs = 1e9;
    for (const o of L) {
      if (o.e === target || target.contains(o.e)) continue; const r = o.r;
      const along = dx ? (dx > 0 ? r.left - here.right : here.left - r.right) : (dy > 0 ? r.top - here.bottom : here.top - r.bottom);
      const c = dx ? (r.cx - here.cx) * dx : (r.cy - here.cy) * dy; if (c <= 2 || along < -Math.min(dx ? r.width : r.height, dx ? here.width : here.height) * .6) continue;
      const gap = dx ? Math.max(0, r.top - here.bottom, here.top - r.bottom) : Math.max(0, r.left - here.right, here.left - r.right), off = dx ? Math.abs(r.cy - here.cy) : Math.abs(r.cx - here.cx);
      const s = Math.max(0, along) + gap * 3 + off * .35; if (s < bs) { bs = s; best = o; }
    }
    if (best) focus(best); else if (dy) scroll(0, dy * 160);
  };
  const fire = e => { for (const n of ['input', 'change']) e.dispatchEvent(new (e.ownerDocument.defaultView.Event)(n, { bubbles: true })); };
  const adjust = d => { const e = target; if (e.tagName === 'INPUT' && e.type === 'range' && e.dataset.padOn) { d > 0 ? e.stepUp() : e.stepDown(); fire(e); return true; } if (e.tagName === 'SELECT' && e.dataset.padOn) { const i = e.selectedIndex + d; if (i >= 0 && i < e.options.length) { e.selectedIndex = i; fire(e); } return true; } return false; };
  const choose = () => {
    if (!target || !target.isConnected) return list().length ? move(0, 1) : press(main(), 'Enter', 2);
    const e = target, r = rectOf(e, tv);
    if (e.tagName === 'SELECT' || (e.tagName === 'INPUT' && e.type === 'range')) { if (e.dataset.padOn) { delete e.dataset.padOn; say('Set', 900); } else { e.dataset.padOn = 1; say('Left and right to change, A when done'); } return; }
    if (e.tagName === 'TEXTAREA' || (e.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset|file|color)$/.test(e.type))) { e.focus(); return say('Type with a keyboard'); }
    click(e, tv, r.cx, r.cy);
  };
  const ev = (T, n, v, x, y, o) => new (v.w[T] || v.w.MouseEvent)(n, { bubbles: true, cancelable: true, composed: true, view: v.w, clientX: x - v.x, clientY: y - v.y, pointerId: 1, pointerType: 'mouse', isPrimary: true, ...o });
  const down = (e, v, x, y, b = 0) => { e.dispatchEvent(ev('PointerEvent', 'pointerdown', v, x, y, { button: b, buttons: b ? 2 : 1 })); e.dispatchEvent(ev('MouseEvent', 'mousedown', v, x, y, { button: b, buttons: b ? 2 : 1 })); };
  const up = (e, v, x, y, b = 0) => { e.dispatchEvent(ev('PointerEvent', 'pointerup', v, x, y, { button: b })); e.dispatchEvent(ev('MouseEvent', 'mouseup', v, x, y, { button: b })); };
  const click = (e, v, x, y) => { down(e, v, x, y); up(e, v, x, y); if (e.click) e.click(); else e.dispatchEvent(ev('MouseEvent', 'click', v, x, y)); };
  const scroll = (x, y) => { const v = tv && target && target.isConnected ? tv : main(); let e = target && target.isConnected ? target : at(px, py).e; while (e && e !== v.d.body && e !== v.d.documentElement) { const c = e.ownerDocument.defaultView.getComputedStyle(e); if (/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 4) { e.scrollBy(x, y); return; } e = e.parentElement; } (v.d.scrollingElement || v.d.documentElement).scrollBy(x, y); };

  // ---------- keys ----------
  const CODE = { w: ['w', 'KeyW', 87], a: ['a', 'KeyA', 65], s: ['s', 'KeyS', 83], d: ['d', 'KeyD', 68], e: ['e', 'KeyE', 69], q: ['q', 'KeyQ', 81], ' ': [' ', 'Space', 32], Shift: ['Shift', 'ShiftLeft', 16], Enter: ['Enter', 'Enter', 13], Escape: ['Escape', 'Escape', 27], Tab: ['Tab', 'Tab', 9], ArrowLeft: ['ArrowLeft', 'ArrowLeft', 37], ArrowUp: ['ArrowUp', 'ArrowUp', 38], ArrowRight: ['ArrowRight', 'ArrowRight', 39], ArrowDown: ['ArrowDown', 'ArrowDown', 40] };
  const key = (v, k, t) => { const [a, c, n] = CODE[k], e0 = v.d.activeElement || v.d.body; const one = type => { const e = new v.w.KeyboardEvent(type, { key: a, code: c, bubbles: true, cancelable: true, composed: true, shiftKey: k === 'Shift' && type === 'keydown' }); Object.defineProperty(e, 'keyCode', { get: () => n }); Object.defineProperty(e, 'which', { get: () => n }); e0.dispatchEvent(e); }; if (t !== 1) one('keydown'); if (t === 1) one('keyup'); if (t === 2) setTimeout(() => one('keyup'), 60); };
  const press = (v, k) => key(v, k, 2);
  const held = new Map(); const hold = (k, on) => { if (on && !held.has(k)) { const v = main(); held.set(k, v); key(v, k, 0); } else if (!on && held.has(k)) { key(held.get(k), k, 1); held.delete(k); } };
  const letGo = () => { for (const k of [...held.keys()]) hold(k, false); };
  const MAP = { 0: ' ', 2: 'e', 3: 'Enter', 1: 'Escape', 4: 'q', 5: 'Shift', 9: 'Escape', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight', 10: 'Shift', 11: 'Tab' };

  // ---------- the loop ----------
  let was = [], rep = 0, dir = '', viewT = 0, viewDone = false, px = innerWidth / 2, py = innerHeight / 2, hit = null, last = 0, hello = false;
  const step = t => {
    requestAnimationFrame(step); const dt = Math.min(50, t - last); last = t;
    let g = null; for (const p of read0()) if (p && p.connected && (!g || p.buttons.some(b => b.pressed))) g = p; if (!g || document.hidden) return; if (!ready()) return;
    const b = g.buttons.map(x => x.pressed || x.value > .5), hitb = i => b[i] && !was[i], ax = i => Math.abs(g.axes[i] || 0) > .22 ? g.axes[i] : 0; const m = mode();
    if (!hello && (b.some(Boolean) || ax(0) || ax(1))) { hello = true; if (!isHome) say('Controller on. ' + NAMES[m] + '. Hold View to change, View + Menu for the library.', 6500); }
    // View: hold to change mode; View + Menu: back to the library
    if (b[8] && !isHome) { if (!viewT) { viewT = t; viewDone = false; } if (b[9] && !viewDone && t - viewT > 350) { viewDone = true; letGo(); location.href = HOME + '#' + app; } else if (!b[9] && !viewDone && t - viewT > 800) { viewDone = true; letGo(); const o = (builtIn ? ['built-in'] : []).concat('menus', 'pointer', 'keys'), n = o[(o.indexOf(m) + 1) % o.length]; chosen = n; try { localStorage.setItem(KEY, n); } catch (e) { } say(NAMES[n]); } } else viewT = 0;
    const x = b[15] || ax(0) > .5 ? 1 : b[14] || ax(0) < -.5 ? -1 : 0, y = b[13] || ax(1) > .5 ? 1 : b[12] || ax(1) < -.5 ? -1 : 0;
    const now = mode(); ring.style.display = cur.style.display = 'none';
    if (now === 'menus') {
      const d = x ? 'x' + x : y ? 'y' + y : ''; if (d && (d !== dir || t > rep)) { x ? move(x, 0) : move(0, y); rep = t + (d !== dir ? 380 : 110); } dir = d;
      const H = window.PAD_HOOKS || {}; for (let i = 0; i < b.length; i++) if (hitb(i) && H[i] && H[i]() !== false) { was = b; return; }
      if (hitb(0)) choose(); if (hitb(1)) { if (target && target.dataset && target.dataset.padOn) delete target.dataset.padOn; else press(main(), 'Escape'); } if (hitb(2)) press(main(), ' '); if (hitb(3)) press(main(), 'Enter'); if (hitb(9)) press(main(), 'Escape');
      if (hitb(4)) scroll(0, -innerHeight * .8); if (hitb(5)) scroll(0, innerHeight * .8); if (ax(3) || ax(2)) scroll(ax(2) * dt, ax(3) * dt * 1.3);
      if (target && target.isConnected) { const r = rectOf(target, tv); if (vis(r) && inView(r)) Object.assign(ring.style, { display: 'block', left: r.left - 5 + 'px', top: r.top - 5 + 'px', width: r.width + 10 + 'px', height: r.height + 10 + 'px' }); }
    } else if (now === 'pointer') {
      const sp = dt * (b[7] ? 1.3 : .65), mx = ax(0) * Math.abs(ax(0)) * sp + (b[15] ? 1 : b[14] ? -1 : 0) * dt * .25, my = ax(1) * Math.abs(ax(1)) * sp + (b[13] ? 1 : b[12] ? -1 : 0) * dt * .25;
      px = Math.max(2, Math.min(innerWidth - 2, px + mx)); py = Math.max(2, Math.min(innerHeight - 2, py + my)); Object.assign(cur.style, { display: 'block', left: px + 'px', top: py + 'px' });
      if (mx || my) { const h = hit || at(px, py); if (h.e) { h.e.dispatchEvent(ev('PointerEvent', 'pointermove', h.v, px, py, { buttons: hit ? 1 : 0, movementX: mx, movementY: my })); h.e.dispatchEvent(ev('MouseEvent', 'mousemove', h.v, px, py, { buttons: hit ? 1 : 0, movementX: mx, movementY: my })); h.e.dispatchEvent(ev('MouseEvent', 'mouseover', h.v, px, py)); } }
      if (hitb(0)) { hit = at(px, py); if (hit.e) { down(hit.e, hit.v, px, py); const f = hit.e.closest && hit.e.closest('input,textarea,select,button,a'); if (f) f.focus({ preventScroll: true }); } else hit = null; }
      if (!b[0] && was[0] && hit) { up(hit.e, hit.v, px, py); const n = at(px, py).e; if (n === hit.e) hit.e.click ? hit.e.click() : hit.e.dispatchEvent(ev('MouseEvent', 'click', hit.v, px, py)); hit = null; }
      if (hitb(2)) { const h = at(px, py); if (h.e) { down(h.e, h.v, px, py, 2); up(h.e, h.v, px, py, 2); h.e.dispatchEvent(ev('MouseEvent', 'contextmenu', h.v, px, py, { button: 2 })); } }
      if (hitb(1) || hitb(9)) press(main(), 'Escape'); if (hitb(3)) press(main(), 'Enter'); if (ax(3)) { target = null; scroll(0, ax(3) * dt * 1.3); const h = at(px, py); if (h.e) h.e.dispatchEvent(new h.v.w.WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: ax(3) * dt * 1.3, clientX: px - h.v.x, clientY: py - h.v.y })); }
    } else if (now === 'keys') {
      hold('w', ax(1) < -.35); hold('s', ax(1) > .35); hold('a', ax(0) < -.35); hold('d', ax(0) > .35);
      const on = {}; for (const i in MAP) on[MAP[i]] = on[MAP[i]] || (b[i] && !b[8]); for (const k in on) hold(k, on[k]);
      const v = main(), e = v.d.pointerLockElement || v.d.querySelector('canvas') || v.d.body;
      if (ax(2) || ax(3)) { const mx = ax(2) * dt * .7, my = ax(3) * dt * .7; for (const [T, n] of [['PointerEvent', 'pointermove'], ['MouseEvent', 'mousemove']]) e.dispatchEvent(ev(T, n, v, innerWidth / 2, innerHeight / 2, { movementX: mx, movementY: my })); }
      for (const [i, n] of [[7, 0], [6, 2]]) { if (hitb(i)) down(e, v, innerWidth / 2, innerHeight / 2, n); if (!b[i] && was[i]) { up(e, v, innerWidth / 2, innerHeight / 2, n); if (!n) e.dispatchEvent(ev('MouseEvent', 'click', v, innerWidth / 2, innerHeight / 2)); } }
    }
    if (now !== 'keys') letGo(); was = b;
  };
  requestAnimationFrame(step); addEventListener('blur', letGo);
})();
