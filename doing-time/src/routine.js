/* DoingTime: the daily routine. Mandatory chow, rec call, the commissary window with
   things handed across the counter, and a guide to your cell.   Produced by Jack Orville Rose Jr */
(() => {
  const P = PodScene.prototype;
  { const d = Object.getOwnPropertyDescriptor(POD, 'RATE'); if (d && d.get) Object.defineProperty(POD, 'RATE', { get: () => d.get.call(POD) / 5, configurable: true }); } // a day is five times longer: 8 minutes of play became 40 (the speed setting still scales it)
  const MEALS = [['Breakfast', 390, 450], ['Lunch', 720, 780], ['Dinner', 1050, 1110]];
  const mealAt = m => MEALS.find(r => m >= r[1] && m < r[2]) || null;
  const rr = (ctx, x, y, w, h, r, fill, stroke) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } };
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------- things you can be handed ---------------- */
  const ICON = { ramen: '#e0a23a', chips: '#d9653f', sausage: '#a8453a', cheese: '#e8c84a', tortilla: '#d8c090', honeybun: '#c98a3c', pb: '#b07a45', candy: '#6a3f2a', coffee: '#4a3a30', hotsauce: '#c0392b', stamps: '#5b8fd6', soap: '#cfe3ee', apple: '#c9423a', tray: '#9aa4ad' };
  const SHORT = { ramen: 'RAMEN', chips: 'CHIPS', sausage: 'SAUSAGE', cheese: 'CHEESE', tortilla: 'TORTS', honeybun: 'HONEY', pb: 'PB', candy: 'CANDY', coffee: 'COFFEE', hotsauce: 'HOT', stamps: 'STAMPS', soap: 'SOAP' };
  const CO_SAYS = {
    ramen: ['Ramen. The currency of champions.', 'Ramen. It is basically money you can eat.'], chips: ['Chips. Crunch quietly.', 'Chips. Count is at four, keep it down.'],
    sausage: ['Summer sausage. It is always summer in here.', 'Sausage. Do not ask what is in it.'], cheese: ['Cheese squeeze. A classic.', 'Cheese from a tube. We have standards, just not high ones.'],
    tortilla: ['Tortillas. Somebody is making burritos.', 'Tortillas. I did not see a thing.'], honeybun: ['Honey bun. Bold.', 'A honey bun. Treat yourself.'], pb: ['Peanut butter. Spoon not included.', 'Peanut butter. Fingers are free.'],
    candy: ['Candy bar. Sharing is not required.', 'Candy bar. Hide it from your cellie.'], coffee: ['Instant coffee. Hot tap is on tier 1.', 'Coffee. Now you are a morning person.'], hotsauce: ['Hot sauce. Makes the tray taste like something.', 'Hot sauce. For the beans. For everything.'],
    stamps: ['Stamps. Someone still writes letters.', 'Stamps. Mom will be thrilled.'], soap: ['Soap. Good call.', 'Soap. Your cellie sends thanks.']
  };
  const hue = k => { let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) % 360; return 'hsl(' + h + ',48%,52%)'; };
  const colOf = k => ICON[k] || hue(k), labOf = k => SHORT[k] || (PODI[k] ? PODI[k].n : k).toUpperCase().slice(0, 7);
  const pickOf = a => a[Math.floor(Math.random() * a.length)];

  /* ---------------- the commissary window ---------------- */
  function drawCommissary(ctx, m, st) {
    const x0 = 480, y0 = 40, w = W - 480 - 20, h = H - 80; if (w < 260) return;
    rr(ctx, x0, y0, w, h, 8, '#14171b', '#3a4048');
    // the wall and the opening
    const wx = x0 + 14, wy = y0 + 14, ww = w - 28, wh = 206;
    rr(ctx, wx, wy, ww, wh, 4, '#2a2f35'); rr(ctx, wx + 6, wy + 6, ww - 12, wh - 12, 3, '#3c3426');
    // back shelves with the stock
    const items = POD_SHOP.slice(0, 12), cols = 6, cw = (ww - 36) / cols; ctx.fillStyle = '#5a4630'; ctx.fillRect(wx + 8, wy + 66, ww - 16, 5); ctx.fillRect(wx + 8, wy + 128, ww - 16, 5);
    const slot = i => ({ x: wx + 18 + (i % cols) * cw + cw / 2, y: wy + (i < cols ? 54 : 116) });
    items.forEach((k, i) => { const s = slot(i), c = colOf(k), gone = m.anims.some(a => a.k === k && a.t < 0.25); if (!gone) { rr(ctx, s.x - 14, s.y - 20, 28, 22, 3, c); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(s.x - 14, s.y - 6, 28, 8); txt(ctx, SHORT[k] || k, s.x, s.y + 5, 5.5, '#fff', 'center', { outline: false }); } });
    // the officer behind the glass
    const cx = x0 + w * 0.72, cy = wy + 160, bob = Math.sin(m.t * 2) * 1.2; ctx.fillStyle = '#243a6a'; rr(ctx, cx - 26, cy - 22 + bob, 52, 62, 8, '#243a6a'); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(cx, cy - 36 + bob, 15, 0, 7); ctx.fill(); ctx.fillStyle = '#1b2740'; ctx.fillRect(cx - 17, cy - 52 + bob, 34, 9); ctx.fillStyle = '#d9b84a'; ctx.fillRect(cx - 6, cy - 6 + bob, 12, 8);
    ctx.fillStyle = '#222'; ctx.fillRect(cx - 7, cy - 38 + bob, 3, 3); ctx.fillRect(cx + 4, cy - 38 + bob, 3, 3); ctx.fillRect(cx - 5, cy - 30 + bob, 10, 2);
    // the arm that carries the order
    const cur = m.anims.find(a => a.t < 0.95);
    if (cur) { const p = cur.pos(slot, wx, wy, ww); ctx.strokeStyle = '#243a6a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 14, cy - 6 + bob); ctx.lineTo(p.x + 10, p.y + 2); ctx.stroke(); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(p.x + 10, p.y + 2, 5, 0, 7); ctx.fill(); }
    // window mesh and bars
    ctx.strokeStyle = 'rgba(170,185,200,.35)'; ctx.lineWidth = 1; for (let x = wx + 8; x < wx + ww - 8; x += 12) { ctx.beginPath(); ctx.moveTo(x, wy + 6); ctx.lineTo(x, wy + wh - 6); ctx.stroke(); }
    txt(ctx, 'COMMISSARY', x0 + w / 2, wy - 1, 9, '#ffe9b0', 'center', { outline: false });
    // the counter
    const cy2 = wy + wh + 2; rr(ctx, wx - 4, cy2, ww + 8, 20, 3, '#8e6a42'); ctx.fillStyle = '#6e5233'; ctx.fillRect(wx - 4, cy2 + 14, ww + 8, 6); ctx.fillStyle = '#c3cad1'; ctx.fillRect(wx + ww * 0.1, cy2 + 2, ww * 0.8, 3);
    // your pockets
    const py = cy2 + 34, ph = y0 + h - py - 12; rr(ctx, wx, py, ww, ph, 5, '#1c2026', '#3a4048'); txt(ctx, 'YOUR POCKETS', wx + 10, py + 14, 8.5, '#c9ced4', 'left', { outline: false }); txt(ctx, 'Books: $' + st.books, wx + ww - 10, py + 14, 9, '#ffe9b0', 'right', { outline: false });
    const pc = (ww - 20) / cols, pocket = i => { i = Math.min(i, 12); return { x: wx + 10 + (i % cols) * pc + pc / 2, y: py + 40 + Math.floor(i / cols) * 52 }; }, base = items.length, others = POD_SHOP.slice(base).reduce((a, k) => a + podN(st.inv, k), 0);
    items.forEach((k, i) => { const s = pocket(i), n = podN(st.inv, k), fl = m.anims.some(a => a.k === k && a.t > 1.3 && a.t < 1.9); rr(ctx, s.x - 20, s.y - 18, 40, 40, 5, fl ? '#3d4a2c' : '#262b32', fl ? '#9be36a' : '#3a4048'); rr(ctx, s.x - 10, s.y - 12, 20, 16, 2, colOf(k)); txt(ctx, labOf(k), s.x, s.y + 14, 5, n ? '#e8ecef' : '#6a7078', 'center', { outline: false }); txt(ctx, 'x' + n, s.x, s.y - 20, 7.5, n ? '#ffe9b0' : '#555b62', 'center', { outline: false }); });
    { const s = pocket(12), fl = m.anims.some(a => POD_SHOP.indexOf(a.k) >= base && a.t > 1.3 && a.t < 1.9); rr(ctx, s.x - 20, s.y - 18, 40, 40, 5, fl ? '#3d4a2c' : '#262b32', fl ? '#9be36a' : '#3a4048'); rr(ctx, s.x - 10, s.y - 12, 20, 16, 2, '#8a6ad8'); txt(ctx, 'OTHER', s.x, s.y + 14, 5, others ? '#e8ecef' : '#6a7078', 'center', { outline: false }); txt(ctx, 'x' + others, s.x, s.y - 20, 7.5, others ? '#ffe9b0' : '#555b62', 'center', { outline: false }); }
    // the flying items
    for (const a of m.anims) { const p = a.pos(slot, wx, wy, ww, pocket, items); if (a.t > 1.6) continue; const c = colOf(a.k), s = p.s; ctx.save(); ctx.globalAlpha = a.t > 1.35 ? 1 - (a.t - 1.35) / 0.25 : 1; ctx.translate(p.x, p.y); ctx.rotate(p.r); rr(ctx, -14 * s, -11 * s, 28 * s, 22 * s, 3, c, '#00000055'); txt(ctx, labOf(a.k), 0, 3 * s, 5.5 * s, '#fff', 'center', { outline: false }); ctx.restore();
      if (a.t > 1.05 && a.t < 1.5) { const q = (a.t - 1.05) / 0.45; ctx.strokeStyle = 'rgba(255,233,176,' + (1 - q) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 8 + q * 22, 0, 7); ctx.stroke(); txt(ctx, '+1 ' + PODI[a.k].n, p.x, p.y - 20 - q * 22, 9, 'rgba(190,255,150,' + (1 - q) + ')', 'center', { outline: false }); } }
    // what the officer says
    if (m.say && m.sayT > 0) { const a = Math.min(1, m.sayT); ctx.globalAlpha = a; rr(ctx, cx - 190, wy + 10, 150, 40, 6, '#f6f1e2'); txtWrap(ctx, m.say, cx - 182, wy + 24, 136, 8.5, '#222', { outline: false, normal: true, lh: 1.25 }); ctx.globalAlpha = 1; }
  }

  P.shop = function () {
    const st = this.st; let m = null;
    m = podMenu('Commissary', () => POD_SHOP.map(k => ({ label: PODI[k].n, right: '$' + PODI[k].$, sub: 'In your pockets: ' + podN(st.inv, k), dis: st.books < PODI[k].$ ? 'Not enough on your books. Call home, or mop.' : (m && m.anims.some(a => a.t < 0.9) ? 'One at a time. The officer has two hands.' : false), act: () => {
      st.books -= PODI[k].$; podAdd(st.inv, k, 1); Snd.sfx('can'); m.say = pickOf(CO_SAYS[k] || ['Next.']); m.sayT = 3.2; m.sayDur = 3.2;
      m.anims.push({ k, t: 0, pos(slot, wx, wy, ww, pocket, items) { const i = POD_SHOP.indexOf(k), s0 = slot(i % 12), pk = pocket ? pocket(i) : { x: s0.x, y: s0.y }, cnt = wy + 206 - 14, t = this.t;
        if (t < 0.35) { const q = ease(t / 0.35); return { x: lerp(s0.x, wx + ww * 0.62, q), y: lerp(s0.y - 8, cnt - 4, q) - Math.sin(q * Math.PI) * 18, s: 1, r: q * 0.15 }; }
        if (t < 0.95) { const q = ease((t - 0.35) / 0.6); return { x: lerp(wx + ww * 0.62, pk.x, q), y: cnt - 4 + Math.sin(q * 6) * 0.8, s: 1, r: 0.15 * (1 - q) }; }
        const q = ease((t - 0.95) / 0.4), bounce = q > 0.9 ? Math.sin((q - 0.9) * 31) * 2 : 0; return { x: pk.x, y: lerp(cnt - 4, pk.y - 2, q) + bounce, s: lerp(1, 0.78, q), r: 0 }; } });
    } })), { w: 440, vis: 10, right: () => 'Books: $' + st.books, text: st.books ? null : 'Your books are empty. The phone on tier 1 is free once a day: call home. The desk CO pays for mopping.' });
    m.anims = []; m.say = 'What can I get you?'; m.sayT = 4;
    const lay = m.layout; m.layout = function () { const L = lay.call(this); L.x = 20; return L; };
    const upd = m.update; m.update = function (dt) { for (const a of this.anims) a.t += dt; this.anims = this.anims.filter(a => a.t < 2); this.sayT -= dt; upd.call(this, dt); };
    const ren = m.render; m.render = function (ctx) { ren.call(this, ctx); drawCommissary(ctx, this, st); };
    Game.push(m);
  };

  /* ---------------- chow delivered through the door slot ---------------- */
  const TRAYS = { Breakfast: ['Oatmeal-adjacent paste, one boiled egg, a carton of milk with feelings.', 'A pancake the shape of Ohio, and juice. Mostly juice.'], Lunch: ['Bologna sandwich, an apple, and a cookie that has seen things.', 'Sack lunch: sandwich, chips, apple. The apple is the star.'], Dinner: ['Beans, cornbread, something brown. The brown is the surprise.', 'Chicken-style patty on a bun. The style is doing a lot of work.'] };
  function slotOverlay(sc, meal) {
    const st = sc.st, line = pickOf(TRAYS[meal] || TRAYS.Lunch);
    const o = { t: 0, update(dt) { this.t += dt; const I = Input.menu; if ((this.t > 0.7 && (I.ok || I.back || Input.ptr.click)) || this.t > 3.6) { Game.pop(); } },
      render(ctx) {
        const t = this.t, cx = W / 2, cy = H / 2; ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.fillRect(0, 0, W, H);
        const dx = cx - 150, dy = cy - 210, dw = 300, dh = 340; rr(ctx, dx, dy, dw, dh, 6, '#59626c', '#2a2f35'); for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(dx + 8, dy + 12 + i * 44, dw - 16, 2); }
        rr(ctx, cx - 28, dy + 36, 56, 70, 3, '#1a2026'); rr(ctx, cx - 24, dy + 40, 48, 62, 2, '#8fb4c8'); txt(ctx, 'CELL ' + (sc.myCell().no || ''), cx, dy + 130, 10, '#e8ecef', 'center', { outline: false });
        const sy = dy + 230; rr(ctx, cx - 64, sy - 12, 128, 24, 3, '#14171b'); rr(ctx, cx - 62, sy + 4, 124, 8, 2, '#8a9199');
        // the flap
        const open = ease(Math.min(t / 0.4, 1)) * (t < 2.4 ? 1 : 1 - ease((t - 2.4) / 0.4)); rr(ctx, cx - 62, sy + 8 + open * 5, 124, 6, 2, '#6c747d');
        // the tray travels through
        const q = ease((t - 0.35) / 1.4); if (t > 0.35) { const tx = lerp(cx + 230, cx, q), ty = sy - 2 + (t > 1.7 ? ease((t - 1.7) / 0.7) * 90 : 0), tw = lerp(130, 100, q); ctx.save(); ctx.globalAlpha = t > 1.9 ? Math.max(0, 1 - (t - 1.9) / 0.6) : 1; rr(ctx, tx - tw / 2, ty - 8, tw, 18, 3, '#9aa4ad', '#555'); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#c9a45a', '#a8453a', '#7aa34e', '#e8dfc8'][i]; ctx.fillRect(tx - tw / 2 + 6 + i * (tw - 12) / 4, ty - 5, (tw - 12) / 4 - 3, 10); } ctx.restore();
          if (t < 1.7) { ctx.strokeStyle = '#243a6a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 330, sy - 20); ctx.lineTo(tx + 58, ty); ctx.stroke(); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(tx + 58, ty, 7, 0, 7); ctx.fill(); } }
        txt(ctx, 'LOCKDOWN CHOW', cx, dy - 16, 14, '#ffd98a', 'center'); ctx.globalAlpha = Math.min(1, Math.max(0, (t - 1.2) / 0.5)); txtWrap(ctx, meal + ': ' + line, cx - 160, dy + dh + 22, 320, 10, '#f2ead8', { outline: false, normal: true, lh: 1.35 }); ctx.globalAlpha = 1;
        txt(ctx, '+ hunger', cx, dy + dh + 80, 10, '#9be36a', 'center', { outline: false });
      } };
    return o;
  }

  const LINES_MISS = ['The officer on the chow line: "You missed chow. The beans were not that bad."', 'You slept through chow and the whole tier noticed. Somebody ate your cornbread.', 'Missed meal. The tray went to a man named Dennis. Dennis is thriving.', 'You skipped chow. Chow noticed. Chow is taking it personally.'];
  function routine(sc) {
    const st = sc.st; if (!st || !st.me || !st.cell) return;
    const R = st.dtr || (st.dtr = { call: {}, res: {}, miss: 0, rec: {} }), ck = podClock(st), m = ck.m, day = ck.day, ph = sc.phase();
    const locked = !!st.major || !!st.seg || ph.id === 'lock' || !!ph.locked, meal = mealAt(m);
    if (meal) {
      const key = day + meal[0], ate = !!st.day['meal' + day + meal[0]];
      if (ate && !R.res[key]) R.res[key] = 'ate';
      if (!R.res[key] && locked && !st.released) { // lockdown: it comes to you
        R.res[key] = 'slot'; st.day['meal' + day + meal[0]] = 1; st.day['sack' + day + meal[0]] = 1; st.hunger = clamp(st.hunger + 30, 0, 100); st.stats = st.stats || {}; st.stats.slot = (st.stats.slot || 0) + 1;
        if (!sc.sleeping && st.me.t <= 5) Game.push(slotOverlay(sc, meal[0])); else Game.note(meal[0] + ' comes through the door slot. You are not awake for the ceremony.', 3);
      } else if (!R.call[key] && !R.res[key]) { R.call[key] = 1; Game.banner('CHOW CALL: ' + meal[0] + '. Attendance is mandatory. Follow the green beacon.', 'bell', 6); Snd.sfx('bell'); }
      else if (R.call[key] === 1 && !R.res[key] && m >= meal[2] - 12) { R.call[key] = 2; Game.banner('LAST CALL for ' + meal[0] + '. Walk, do not run.', 'warn', 4); }
    }
    for (const r of MEALS) { const key = day + r[0]; if (m >= r[2] && m < r[2] + 90 && !R.res[key] && R.call[key]) { R.res[key] = 'miss'; R.miss++; st.mood = clamp(st.mood - 6, 0, 100); Game.banner(pickOf(LINES_MISS), 'warn', 5);
        if (R.miss % 3 === 0 && st.year) { st.year.lost = (st.year.lost || 0) + 2; Game.banner('Three missed meals: "failure to report". 2 days of good time lost. Chow is attendance.', 'warn', 6); } else Game.note('Missed meals: ' + R.miss + '. Every third one costs good time.', 4); } }
    // rec call
    const rec = !!ph.rec, rk = day + (m < 960 ? 'a' : 'b');
    if (rec && !R.rec[rk]) { R.rec[rk] = 1; if (!sc.sleeping) { Game.banner('REC TIME: gym is open for two hours. Hoops, weights, cards. Green beacon.', 'star', 6); Snd.sfx('bell'); } }
  }
  const up = P.update; P.update = function (dt) { up.call(this, dt); try { routine(this); } catch (e) { if (!P._rerr) { P._rerr = 1; console.warn('routine', e); } } };

  /* ---------------- the guide: a beacon over your cell and a trail on the floor ---------------- */
  const G3 = { init: false, trail: [], last: { k: '', t: 0, x: 0, y: 0, path: [] } };
  function arrowTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#ffd24a'; x.shadowColor = '#fff3b0'; x.shadowBlur = 8; x.beginPath(); x.moveTo(14, 8); x.lineTo(34, 8); x.lineTo(54, 32); x.lineTo(34, 56); x.lineTo(14, 56); x.lineTo(34, 32); x.closePath(); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function labelTex(text, col) { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = 'rgba(10,12,16,.82)'; x.beginPath(); x.roundRect ? x.roundRect(4, 6, 248, 52, 12) : x.rect(4, 6, 248, 52); x.fill(); x.strokeStyle = col; x.lineWidth = 3; x.stroke(); x.fillStyle = '#fff'; x.font = 'bold 26px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 33); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function makeBeacon(col) {
    const g = new THREE.Group(), mat = (o) => new THREE.MeshBasicMaterial(Object.assign({ color: col, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }, o));
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.6, 112, 16, 1, true), mat({ opacity: 0.3, blending: THREE.AdditiveBlending })); beam.position.y = 56;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(6.5), mat({ opacity: 0.95 })); gem.position.y = 96;
    const ring = new THREE.Mesh(new THREE.RingGeometry(9, 12.5, 40), mat({ opacity: 0.8 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.9;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex('', '#fff'), transparent: true, depthTest: false, toneMapped: false })); sp.scale.set(52, 13, 1); sp.position.y = 112; sp.renderOrder = 20;
    g.add(beam, gem, ring, sp); g.userData = { beam, gem, ring, sp, text: '' }; g.visible = false; return g;
  }
  function wpInit(r) {
    G3.init = true; const sc = r.sc; G3.cell = makeBeacon('#ffd24a'); G3.ev = makeBeacon('#5dffa0'); G3.st = makeBeacon('#7fd8ff'); sc.add(G3.cell, G3.ev, G3.st);
    const tex = arrowTex(), geo = new THREE.PlaneGeometry(14, 14);
    for (let i = 0; i < 46; i++) { const grp = new THREE.Group(), mm = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -2 })); mm.rotation.x = -Math.PI / 2; mm.position.y = 1.1; grp.add(mm); grp.visible = false; sc.add(grp); G3.trail.push(grp); }
  }
  function setBeacon(b, label, col, x, y, tm) {
    const u = b.userData; if (label == null) { b.visible = false; return; } b.visible = true; b.position.set(x, 0, y);
    if (u.text !== label) { u.text = label; if (u.sp.material.map) u.sp.material.map.dispose(); u.sp.material.map = labelTex(label, col); u.sp.material.needsUpdate = true; }
    u.gem.position.y = 96 + Math.sin(tm * 2.4) * 4; u.gem.rotation.y = tm * 1.6; const k = 1 + 0.14 * Math.sin(tm * 3); u.ring.scale.set(k, k, 1); u.beam.material.opacity = 0.24 + 0.08 * Math.sin(tm * 2.2);
  }
  function wp(r, o) {
    if (!r.sc) return; if (!G3.init) wpInit(r);
    const sc = Game.scene, hide = () => { G3.cell.visible = G3.ev.visible = G3.st.visible = false; for (const t of G3.trail) t.visible = false; };
    if (!(sc instanceof PodScene) || !sc.st || !sc.st.me || !o.me || o.t > 6) return hide();
    const st = sc.st, tm = Game.time || 0, t = o.t, ct = st.cell.t, cell = sc.myCell(), objs = PodMap.tiers[t].objs || [], ph = sc.phase(), ck = podClock(st);
    // the beacon over your cell
    if (t === ct && cell) setBeacon(G3.cell, 'YOUR CELL ' + (cell.no || ''), '#ffd24a', cell.cx != null ? cell.cx : cell.spot.x, cell.cy != null ? cell.cy : cell.spot.y, tm); else setBeacon(G3.cell, null);
    // the thing you are supposed to be at right now
    let ev = null; const meal = mealAt(ck.m);
    if (meal && !st.day['meal' + ck.day + meal[0]] && ph.id === 'open' && !st.major) ev = { label: 'CHOW: ' + meal[0].toUpperCase(), type: 'chow', tier: 1 }; else if (ph.rec) ev = { label: 'REC: GYM', type: 'gymdoor', tier: 1 };
    let evPos = null, goal = null, stairs = null;
    if (ev && t === ev.tier) { const ob = objs.find(z => z.type === ev.type); if (ob) evPos = ob; }
    setBeacon(G3.ev, evPos ? ev.label : null, '#5dffa0', evPos && evPos.x, evPos && evPos.y, tm);
    // where the trail leads
    const to = ev && ev.tier !== t ? ev.tier : ct; // something to get to, on some tier
    if (t === 6) goal = objs.find(z => z.type === 'gymdoor') || null; else if (t === to) goal = ev && t === ev.tier ? objs.find(z => z.type === ev.type) : (cell ? { x: cell.spot.x, y: cell.spot.y } : null); else stairs = objs.find(z => z.type === (to > t ? 'up' : 'down')) || null;
    if (stairs) goal = stairs;
    setBeacon(G3.st, stairs ? (to > t ? 'STAIRS UP' : 'STAIRS DOWN') : null, '#7fd8ff', stairs && stairs.x, stairs && stairs.y, tm);
    if (Save.s.dtGuide === false || !goal) { for (const g of G3.trail) g.visible = false; return; }
    const L = G3.last, key = t + '|' + Math.round(goal.x) + '|' + Math.round(goal.y), moved = Math.hypot(o.me.x - L.x, o.me.y - L.y);
    if (L.k !== key || moved > 24 || tm - L.t > 1.2 || tm < L.t) { L.k = key; L.t = tm; L.x = o.me.x; L.y = o.me.y; try { L.path = PodMap.path(t, o.me.x, o.me.y, goal.x, goal.y) || []; } catch (e) { L.path = []; } }
    const pts = [{ x: o.me.x, y: o.me.y }, ...L.path], sp = 30, off = (tm * 22) % sp; let dist = off + 20, i = 0, seg = 0, used = 0;
    // walk the polyline and drop an arrow every `sp` units
    let segLen = 0, ax = 0, ay = 0, bx = 0, by = 0; const loadSeg = n => { ax = pts[n].x; ay = pts[n].y; bx = pts[n + 1].x; by = pts[n + 1].y; segLen = Math.hypot(bx - ax, by - ay); };
    if (pts.length > 1) { loadSeg(0); let pos = dist; while (used < G3.trail.length) { while (seg < pts.length - 2 && pos > segLen) { pos -= segLen; seg++; loadSeg(seg); } if (pos > segLen) break; const q = segLen ? pos / segLen : 0, x = lerp(ax, bx, q), y = lerp(ay, by, q), a = Math.atan2(by - ay, bx - ax), g = G3.trail[used++]; g.visible = true; g.position.set(x, 0, y); g.rotation.y = -a; g.children[0].material.opacity = 0.35 + 0.55 * Math.max(0, 1 - used / 40); pos += sp; } }
    for (; used < G3.trail.length; used++) G3.trail[used].visible = false; void i;
  }
  const d0 = R3.draw; R3.draw = function (ctx, o) { try { wp(this, o); } catch (e) { if (!G3.err) { G3.err = 1; console.warn('guide', e); } } return d0.call(this, ctx, o); };
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.code !== 'KeyG') return; const sc = Game.scene; if (!sc || !(sc instanceof PodScene) || !sc.st || !sc.st.me || Game.ov.length) return; Save.s.dtGuide = Save.s.dtGuide === false; Save.write(); Game.note('Floor guide ' + (Save.s.dtGuide === false ? 'OFF' : 'ON') + '. [G] toggles the arrows to your cell. The beacons stay.', 3); });
})();
