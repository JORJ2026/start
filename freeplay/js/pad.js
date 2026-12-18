/* FreePlay - ArcadeSim: play and walk with a game controller.
   Produced by Jack Orville Rose Jr
   Button numbers follow the browser's standard layout: 0 bottom, 1 right, 2 left, 3 top. */
'use strict';
const GP = { was: [], on: false, rep: 0, dir: '' };
const ax = v => Math.abs(v) < O.dead ? 0 : (v - Math.sign(v) * O.dead) / (1 - O.dead);
function readPad() { let L; try { L = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { return null; } let best = null; for (const p of L) if (p && p.connected && (!best || p.timestamp > best.timestamp)) best = p; return best; }
function menuMove(step, box) { const F = [...box.querySelectorAll('button,summary,input,g[tabindex]')].filter(e => !e.hidden && (e.offsetParent !== null || e.ownerSVGElement) && !e.disabled), i = F.indexOf(document.activeElement), n = F[clamp(i < 0 ? 0 : i + step, 0, F.length - 1)]; if (n) { n.focus(); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); } }
/* up and down in a grid: the nearest button in the next row */
function gridMove(v, box) { const A = document.activeElement; if (!A || !box.contains(A)) return false; const a = A.getBoundingClientRect(), X = (a.left + a.right) / 2; let best = null, bs = 1e9; for (const e of box.querySelectorAll('button,input,a')) { if (e === A || e.disabled || e.offsetParent === null) continue; const r = e.getBoundingClientRect(), d = v > 0 ? r.top - a.bottom : a.top - r.bottom; if (d < -4) continue; const s = d * 3 + Math.abs((r.left + r.right) / 2 - X); if (s < bs) { bs = s; best = e; } } if (!best) return false; best.focus(); best.scrollIntoView({ block: 'nearest' }); return true; }
/* the buttons on the card in front of you: left and right choose, the bottom button presses */
const cardBtns = () => [...document.querySelectorAll('#tag .acts button')].filter(b => b.offsetParent !== null);
function markSel() { const L = cardBtns(), n = L.length; S.sel = n ? ((S.sel || 0) % n + n) % n : 0; for (const b of document.querySelectorAll('#tag .acts .sel')) if (!GP.on || b !== L[S.sel]) b.classList.remove('sel'); if (GP.on && L[S.sel]) L[S.sel].classList.add('sel'); }
function gamepad(dt) {
  const p = readPad(); S.pad = null; if (!p) { if (GP.on) { GP.on = false; document.body.classList.remove('pad'); } return; }
  const b = p.buttons.map(q => q.pressed || q.value > .5), hit = i => b[i] && !GP.was[i], sw = O.swap ? 2 : 0, lx = ax(p.axes[sw] || 0), ly = ax(p.axes[1 + sw] || 0), rx = ax(p.axes[2 - sw] || 0), ry = ax(p.axes[3 - sw] || 0), any = b.some(Boolean) || lx || ly || rx || ry;
  if (any && !GP.on) { GP.on = true; document.body.classList.add('pad'); } const ox = (b[15] ? 1 : 0) - (b[14] ? 1 : 0), oy = (b[13] ? 1 : 0) - (b[12] ? 1 : 0), dlg = document.querySelector('dialog[open]');
  if (!GP.on) { GP.was = b; return; }
  if (S.ra) { GP.hold = b[8] && b[9] ? (GP.hold || 0) + dt : 0; if (GP.hold > .5) { GP.hold = 0; stopPlay(); } S.padIn = null; GP.was = b; return; } if (S.mode === 'title') { if (dlg) { if (hit(1)) return closeAll(), void (GP.was = b); } else if ((hit(0) || hit(9)) && built) enter(); else if (hit(2) || hit(3)) openSettings(); if (!dlg) { GP.was = b; return; } }
  if (S.mode === 'title' && !dlg) {} else if (dlg) { // menus: up and down choose, bottom button selects, right button closes
    const v = oy || (Math.abs(ly) > .5 ? Math.sign(ly) : 0), h = ox || (Math.abs(lx) > .5 ? Math.sign(lx) : 0), d = v || h ? (v || h) + (v ? 'v' : 'h') : ''; GP.rep -= dt; const go_ = d && (d !== GP.dir || GP.rep < 0); if (go_) GP.rep = d !== GP.dir ? .38 : .15; GP.dir = d; if (dlg.id === 'lift') { liftPadKeys(hit, v, h, go_); GP.was = b; return; } if (go_ && !(v && dlg.querySelector('#lbbox') && gridMove(v, dlg))) menuMove(v || h, dlg); const sc = dlg.querySelector('.in'); if (ry && sc) sc.scrollTop += ry * 900 * dt;
    if (hit(0)) { const e = document.activeElement; if (e && dlg.contains(e)) e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); else menuMove(0, dlg); } if (hit(1)) closeAll(); if (dlg.id === 'top10' && (hit(4) || hit(5))) topTen(dlg.d, b[4] ? 'sales' : 'rated'); if (hit(8) && dlg.id === 'map' || hit(9) && dlg.id === 'keys') closeAll();
  } else if (S.play) { S.padIn = { l: lx < -.35 || ox < 0, r: lx > .35 || ox > 0, u: ly < -.35 || oy < 0, d: ly > .35 || oy > 0, a: b[0] || b[2] || b[7] }; if (hit(1) || hit(9)) stopPlay(); if (hit(3)) tvMenuKey(); if (hit(11)) nextView(1); }
  else {
    if (S.sit) { cinePad(b, hit); S.yaw -= rx * 1.4 * O.psens * dt; S.pitch = clamp(S.pitch - ry * 1.2 * O.psens * dt, -.6, 1); S.pad = null; GP.was = b; return; }
    if (S.pl) { plPad(b, hit, rx, ry, dt); S.pad = null; GP.was = b; return; }
    S.kpad = S.mpad = null; if (S.app) { GP.hold = b[8] && b[9] ? (GP.hold || 0) + dt : 0; if (GP.hold > .5) { GP.hold = 0; lbUse(0); } GP.was = b; return; } if (S.mg) { mwPad(b, hit, lx, ly); GP.was = b; return; } if (S.kart) { ktPad(b, hit, lx || ox, p); GP.was = b; return; } if (S.car && /^(in|out)$/.test(S.car.ph)) { GP.was = b; return; } S.pad = [lx, ly, S.lz ? b[10] || O.run : b[7] || b[10]]; S.padShoot = S.lz && b[7]; if (lx || ly || rx || ry) S.glide = null; S.yaw -= (rx * Math.abs(rx) * 2.9 + rx * .3) * O.psens * dt; S.pitch = clamp(S.pitch - ry * 1.7 * O.psens * (O.inv ? -1 : 1) * dt, -1.2, 1.1); if (S.lz) { if (hit(0) || hit(2)) jump(); if (hit(3)) nextView(1); if (hit(9) || hit(1)) laserPause(); GP.was = b; return; }
    if (hit(14) || hit(15)) { S.sel = (S.sel || 0) + (b[15] ? 1 : -1); markSel(); const q = cardBtns()[S.sel]; if (q) live(q.textContent); } if (hit(0)) { const q = cardBtns()[S.sel || 0]; if (q) { q.click(); GP.was = b; return; } jump(); } if (hit(1) && room) leaveRoom(); if (hit(2)) jump(); if (hit(3)) nextView(1); if (hit(12)) liftPanel(); if (hit(6)) ask(); if (hit(13)) launch(); if (hit(4)) near(-1); if (hit(5)) near(1); if (hit(8)) open('#map'); if (hit(9)) open('#keys');
  }
  if (!S.play) S.padIn = null; GP.was = b;
}
