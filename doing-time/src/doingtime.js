/* ==========================================================================
   DOINGTIME - the jail from LockDown, as its own game
   Produced by Jack Orville Rose Jr

   build.py joins LockDown's engine (../lockdown/src) with this file, which
   replaces the title, results, settings and records with jail-only ones and
   adds the shorter sentences, the Hole and the Breakout as their own modes.
   ========================================================================== */
const DT = { o: null, jailFeats: DT_FEAT_IDS.filter(k => FUN_FEATS[k]) };   // DT_FEAT_IDS comes from build.py
const DT_MODES = [
  { id: 'year', n: 'One Year Inside', d: 'Intake, classification, transfers between five jails, work, classes, visits, the parole board, and the day they let you go.', o: {} },
  { id: 'pod', key: 'd2', n: 'Forty-Eight Hours', d: 'Two days, start to finish. The quickest way to learn the place.', o: { days: 2 } },
  { id: 'pod', key: 'd7', n: 'One Week', d: 'Seven days. Long enough to owe somebody.', o: { days: 7 } },
  { id: 'pod', key: 'd14', n: 'Two Weeks', d: 'Fourteen days. Long enough for the crews to learn your name.', o: { days: 14 } },
  { id: 'pod', key: 'hole', n: 'Straight to the Hole', d: 'Three days, and the first one is in segregation. No commissary, no phone, one hour in the cage.', o: { days: 3, hole: 24 } },
  { id: 'breakout', n: 'The Breakout', d: 'Side-on and in the dark: out of the cell, your things from the evidence locker, and the yard door before dawn.', o: {} }
];
MODE_BY_ID.year.n = 'One Year Inside';
MODES.push({ id: 'breakout', n: 'The Breakout', d: DT_MODES[5].d, kind: 'scene', scene: 'NightSortie', coop: 1, more: true }); MODE_BY_ID.breakout = MODES[MODES.length - 1];
TIPS.splice(0, TIPS.length, 'Count is at 11:00 and 16:00. Be in your cell before the doors roll.', 'Soups are money. Money is not money.', 'Say hello to your cellie first. You sleep six feet apart.',
  'The CO desk on tier 1 has the job board and the classes.', 'Thirty clean days take four days off a year.', 'One ticket can cost you more than a month of good behaviour.', 'From your bunk you can do a day, a week, or wait until something happens.',
  'People outside forget you slowly. A call on Sunday helps.', 'Officers remember. Let the heat cool before you try anything.', 'The parole board sits halfway through the year. Bring certificates.', 'Press T to speed the clock up.', 'Never borrow from Brick.', 'Count how many times you bump into the same man. He is counting.', 'Hold block when he winds up. Dodge and hit back for a counter.', 'Hooch is worth more every week you leave it alone.', 'Contraband in your locker is safer than contraband in your pocket.', 'A clean pass brings the heat down.', 'There are 1,000 pieces of contraband in here. Nobody has them all.');

/* ---------- who goes in ---------- */
const dtAdults = () => Object.keys(SURVIVORS).filter(id => num(SURVIVORS[id].age) >= 18);
function dtWho() { const id = Save.s.podWho; return SURVIVORS[id] && num(SURVIVORS[id].age) >= 18 ? id : 'i05'; }
function dtSetWho(id) {
  Save.s.podWho = id;
  Save.data.group = [id]; Save.write();   // you go in on your own
}
function dtWhoMenu() {
  const m = podMenu('Who is going in?', DT_CAST.map(c => ({ id: c.cid, label: c.short, sub: c.age + ', ' + c.job + '. In for ' + c.crime + '.', right: dtWho() === c.cid ? 'YOU' : '', act: () => { dtSetWho(c.cid); Game.pop(); } })), { w: 500, vis: 10, text: 'One hundred people. You play one and serve with the other ninety-nine.' });
  m.sel = Math.max(0, SURV_ORDER.indexOf(dtWho())); const lay = m.layout; m.layout = function () { const L = lay.call(this); L.x = 60; return L; }; const r0 = m.render;
  m.render = function (ctx) { r0.call(this, ctx); const row = this.rows[this.sel]; if (row && row.id) dtCard(ctx, DT_BY[row.id], 590, 50, this.t); };
  return m;
}
/* a booking card: the face, the charge, what he is like */
function dtCard(ctx, c, x, y, t) {
  const w = 310, h = 440; ctx.fillStyle = 'rgba(14,15,17,0.96)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = Look_E(); ctx.fillRect(x, y, w, 4); ctx.fillStyle = '#3a4149'; ctx.fillRect(x + 16, y + 20, w - 32, 196);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1; for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(x + 16, y + 20 + i * 28); ctx.lineTo(x + w - 16, y + 20 + i * 28); ctx.stroke(); }
  if (!R3.portrait(ctx, c, x + 56, y + 20, 198, 196, { yaw: Save.s.reduce ? 0.3 : Math.sin(t * 0.8) * 0.55 })) { ctx.save(); ctx.translate(x + w / 2, y + 110); ctx.scale(3.4, 3.4); ctx.rotate(Math.PI / 2); PodScene.prototype.drawMe.call({ st: null }, ctx, 0, 0, 0, PodScene.prototype.lookOf(c.cid), 0); ctx.restore(); }
  ctx.fillStyle = '#f1ead8'; ctx.fillRect(x + 76, y + 194, w - 152, 32); txt(ctx, c.short.toUpperCase(), x + w / 2, y + 215, 13, G.ink, 'center', { outline: false });
  txt(ctx, c.full + ', ' + c.age, x + 18, y + 250, 12.5, G.white, 'left', { outline: false }); let Y = y + 270; Y += txtWrap(ctx, c.job.charAt(0).toUpperCase() + c.job.slice(1) + '. In for ' + c.crime + '.', x + 18, Y, w - 36, 10.5, G.bone, { outline: false, normal: true }) + 8; Y += txtWrap(ctx, '"' + c.quote + '"', x + 18, Y, w - 36, 10.5, G.dust, { outline: false, normal: true });
  const bar = (n, v, yy) => { txt(ctx, n, x + 18, yy, 10, G.dust, 'left', { outline: false, normal: true }); for (let i = 0; i < 5; i++) { ctx.fillStyle = i < v ? Look_E() : '#33383f'; ctx.fillRect(x + 92 + i * 24, yy - 9, 20, 10); } }; bar('Strength', c.str, y + h - 50); bar('Speed', c.spd, y + h - 30); txt(ctx, DT_TEMPER[c.temper], x + w - 18, y + h - 30, 10.5, c.temper > 2 ? '#ff9a88' : G.bone, 'right', { outline: false });
}

/* ---------- starting a sentence ---------- */
(function () {
  const P = PodScene.prototype;
  P.pickMe = function () { /* chosen on the title screen */ };
  const fresh = P.fresh;
  P.fresh = function (p) {
    const st = fresh.call(this, p), o = DT.o; if (st.year || !o) return st;
    st.sentence = num(o.days, 2) * 1440; st.dtDays = num(o.days, 2); return st;
  };
  const enter = P.enter;
  P.enter = function (p) {
    enter.call(this, p); const st = this.st; if (p.resume || st.year || !DT.o) return; const days = num(DT.o.days, 2);
    // a longer stay needs shakedowns on every day of it, and a chance of a major lockdown each week
    for (let d = 3; d < days; d++) for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) st.searchAt.push(d * 1440 - POD.BOOK + 420 + Math.random() * 840);
    st.searchAt.sort((a, b) => a - b);
    if (DT.o.hole) this.toSeg('adseg', DT.o.hole, 'No dayroom for you yet. Segregation first.');
  };
  const intro = P.intro;
  P.intro = function () {
    intro.call(this); const st = this.st; if (st.year || !DT.o) return; const c = this.myCell(), n = num(DT.o.days, 2), F = st.fac || FAC.county;
    Game.note((n === 2 ? 'Forty-eight hours.' : n === 7 ? 'One week.' : n === 14 ? 'Two weeks.' : n + ' days.') + ' ' + F.n.charAt(0).toUpperCase() + F.n.slice(1) + ', cell ' + c.no + '. You came in with nothing.', 8);
  };
  // nothing to skip to: there is no other game outside this one
  const pm = P.pauseMenu;
  P.pauseMenu = function () {
    pm.call(this); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!m || !Array.isArray(m.rows)) return;
    for (let i = m.rows.length - 1; i >= 0; i--) { const r = m.rows[i]; if (r.label === 'Skip jail') m.rows.splice(i, 1); else if (r.label === 'Switch player') m.rows.splice(i, 1); else if (r.label === 'Save and quit') r.sub = 'Continue from the title screen.'; else if (r.label === 'Quit to the title') r.sub = 'Short sentences are not saved. Only the year is.'; }
    m.rows.splice(Math.max(1, m.rows.length - 1), 0, { label: 'Settings', act: () => { Game.push(settingsOverlay()); } });
    void st;
  };
  const start = Flow.start;
  Flow.start = function (mode, o) {
    o = o || {}; DT.o = null; Save.s.podStart = false; Save.s.jailOff = false; dtSetWho(dtWho());
    if (mode === 'breakout') {
      this.last = { mode, o }; this.chain = null; Game.players.length = 1; Game.padOwner = {}; Save.data.stats.runs++;
      const run = Game.run = Run.create('breakout', { ceasefire: null, count: 4 }), me = run.surv.find(s => s.id === dtWho()) || run.surv[0];
      Game.ov.length = 0;
      lockupBreakout(run, [me.id], { can: 1, battery: 1 }, (esc, res) => { const got = res && res.loot ? lootValue(res.loot) : 0; Flow.modeResult('breakout', { win: esc, score: esc ? 600 + Math.round(got * 10) : 100, lines: esc ? ['Over the yard wall before dawn.', 'What you carried out: ' + got + ' worth.'] : ['They had you back in the cell by breakfast.'] }); });
      return;
    }
    if (mode === 'pod') { if (!o.days) o.days = 2; DT.o = o; this.last = { mode, o }; Game.ov.length = 0; start.call(this, 'pod', o); this.last = { mode, o }; return; }
    return start.call(this, mode, o);
  };
  Flow.again = function () { const l = this.last || { mode: 'year', o: {} }; this.start(l.mode, Object.assign({}, l.o, { cont: false, fresh: l.mode === 'year' })); };
})();

/* ---------- pictures: a tier seen through the bars ---------- */
function dtBackdrop(ctx, t, fid, dim) {
  ctx.fillStyle = '#0b0c0e'; ctx.fillRect(0, 0, W, H);
  if (R3.on() && dtWorld(ctx, t, fid)) { ctx.fillStyle = 'rgba(6,8,12,' + (dim == null ? 0.5 : dim) + ')'; ctx.fillRect(0, 0, W, H); return; }
  try {
    PodMap.build(); const L = Art.layer(1, FAC[fid] || FAC.county, -1), Z = 0.95, k = Save.s.reduce ? 0.3 : 0.5 + 0.5 * Math.sin(t * 0.05);
    ctx.drawImage(L, -k * Math.max(0, POD.MW * Z - W), -(POD.MH * Z - H) * 0.55, POD.MW * Z, POD.MH * Z);
  } catch (e) { /* plain dark is fine */ }
  ctx.fillStyle = 'rgba(6,8,12,' + (dim == null ? 0.5 : dim) + ')'; ctx.fillRect(0, 0, W, H);
  // a searchlight crossing the dayroom
  const a = Save.s.reduce ? 0.4 : (t * 0.06) % 1.4 - 0.2, x = a * W, g = ctx.createRadialGradient(x, H * 0.55, 10, x, H * 0.55, 230);
  g.addColorStop(0, 'rgba(255,236,196,0.20)'); g.addColorStop(1, 'rgba(255,236,196,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
/* the dayroom behind the menus, full of the people who live in it */
let dtCrowd = null;
function dtWorld(ctx, t, fid) {
  PodMap.build(); if (!dtCrowd) { dtCrowd = []; const T = PodMap.tiers[1], cs = DT_CAST.slice(); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; } for (const o of T.objs) if (o.type === 'table') for (const [x, y] of o.seats) if (Math.random() < 0.75) dtCrowd.push(Object.assign(dtDress({}, cs.pop()), { id: dtCrowd.length, t: 1, x, y, ang: Math.atan2(o.y - y, o.x - x), act: 'sit' })); for (let i = 0; i < 16; i++) dtCrowd.push(Object.assign(dtDress({}, cs.pop()), { id: dtCrowd.length, t: 1, x: 100 + Math.random() * 1200, y: i % 2 ? 176 + Math.random() * 40 : 560 + Math.random() * 40, v: (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 14), walk: 0, act: 'walk' })); }
  const now = t, dt = clamp(now - num(dtCrowd.at, now), 0, 0.1); dtCrowd.at = now; for (const n of dtCrowd) if (n.v) { n.x += n.v * dt; n.walk += Math.abs(n.v) * dt * 0.13; if (n.x < 80 || n.x > 1320) n.v = -n.v; n.ang = n.v > 0 ? 0 : Math.PI; }
  const Z = 1.5, vw = W / Z, vh = H / Z, k = Save.s.reduce ? 0.3 : 0.5 - 0.5 * Math.cos(t * 0.045); DTV.z = Z; DTV.lift = 24 * Z;
  return R3.draw(ctx, { t: 1, F: FAC[fid] || FAC.county, mine: -1, people: dtCrowd, cos: [], extra: [], me: null, cx: 60 + k * (POD.MW - vw - 120), cy: 150, Z, night: false, hr: 18.2, shut: false, doors: PodMap.tiers[1].doors });
}
function dtBars(ctx) {
  for (let x = 24; x < W; x += 76) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 12, 0, 9, H);
    const g = ctx.createLinearGradient(x, 0, x + 13, 0); g.addColorStop(0, '#15171b'); g.addColorStop(0.35, '#59606a'); g.addColorStop(0.55, '#3a3f47'); g.addColorStop(1, '#0d0e11'); ctx.fillStyle = g; ctx.fillRect(x, 0, 13, H);
  }
  for (const y of [18, H - 34]) { ctx.fillStyle = '#23262b'; ctx.fillRect(0, y, W, 14); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, y, W, 2); }
}
function dtLogo(ctx, x, y, size) {
  setFont(ctx, size, { serif: true, fixed: true }); ctx.textAlign = 'left'; const w = ctx.measureText('Doing').width;
  for (const [s, dx, c] of [['Doing', 0, G.bone], ['Time', w + size * 0.04, Look_E()]]) { ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillText(s, x + dx + 3, y + 4); ctx.fillStyle = c; ctx.fillText(s, x + dx, y); }
}
function dtTally(ctx, x, y, n, per) {   // five-bar gates scratched in the wall
  ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const gate = Math.floor(i / 5), k = i % 5, gx = x + (gate % per) * 38, gy = y + Math.floor(gate / per) * 28, j = ((i * 37) % 7 - 3) * 0.5; ctx.strokeStyle = 'rgba(225,222,212,' + (0.55 + (i * 13 % 5) * 0.07) + ')'; ctx.beginPath(); if (k < 4) { ctx.moveTo(gx + k * 7 + j, gy); ctx.lineTo(gx + k * 7 - j, gy + 18); } else { ctx.moveTo(gx - 5, gy + 14); ctx.lineTo(gx + 27, gy + 4); } ctx.stroke(); }
  ctx.lineCap = 'butt';
}

/* ---------- title ---------- */
class DTTitle {
  enter() {
    Snd.setTrack('menu'); Snd.tension = 0; Snd.amb.wind = 0.12; Snd.amb.rain = 0; this.t = 0; this.tip = tipOfTheDay(); Parts.clear(); Floaters.clear(); Game.run = null;
    this.fac = FAC_KEYS[Math.floor(Math.random() * FAC_KEYS.length)]; this.pk = Year.peek(); this.old = null;
    try { this.old = !this.pk && localStorage.getItem('ashen-year-1'); } catch (e) { /* no storage */ }
    const newYear = () => { if (!this.pk) return Flow.start('year', { fresh: true }); Game.push(podMenu('A new sentence?', [{ label: 'Keep the year I have', act: () => Game.pop() }, { label: 'Start over', sub: 'Day ' + this.pk.day + ' of your saved year is thrown away.', act: () => { Game.pop(); Flow.start('year', { fresh: true }); } }], { w: 460 })); };
    this.menu = new Menu({ x: 590, y: 150, w: 330, key: 'dt-title', maxRows: 9, rowH: 34, items: [
      { label: 'Continue your year', hidden: () => !this.pk, sub: () => (this.pk ? 'Day ' + this.pk.day + ', ' + (FAC[this.pk.fac] || FAC.county).n + '.' : ''), act: () => Flow.start('year', { cont: true }) },
      { label: 'One Year Inside', sub: 'The full sentence. Saves every morning.', act: newYear },
      { label: 'Other sentences', sub: 'Two days, a week, two weeks, the Hole, the Breakout.', act: () => Game.push(dtModes()) },
      { label: () => 'Who goes in: ' + (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name), sub: () => SURVIVORS[dtWho()].age + ', ' + SURVIVORS[dtWho()].role + '.', act: () => Game.push(dtWhoMenu()) },
      { label: 'Bring your year from LockDown', hidden: () => !this.old, sub: 'Copies the saved year. LockDown keeps its own.', act: () => { try { localStorage.setItem(YEAR_KEY, this.old); } catch (e) { /* full */ } this.old = null; this.pk = Year.peek(); Snd.sfx('unlock'); Game.toast('Year copied', 'Continue it from here.', 'star'); } },
      { label: 'How it works', sub: 'The day, the rules, getting out early.', act: () => Game.push(dtHelp()) },
      { label: 'Records', sub: 'Best scores and jail feats.', act: () => Game.push(dtRecords()) },
      { label: 'Settings', sub: 'The jail, sound, controls, comfort.', act: () => Game.go('Settings', {}, 'blinds') },
      { label: 'Go Fullscreen', hidden: () => !(Input.touch && fsAvailable() && !document.fullscreenElement), act: goFullscreen }
    ] });
  }
  update(dt) { this.t += dt; this.menu.update(dt); }
  // whoever is going in, standing under the lamp
  who(ctx) {
    const g = ctx.createRadialGradient(430, 350, 8, 430, 350, 150); g.addColorStop(0, 'rgba(255,232,190,0.40)'); g.addColorStop(1, 'rgba(255,232,190,0)'); ctx.fillStyle = g; ctx.fillRect(280, 200, 300, 300);
    if (R3.portrait(ctx, DT_BY[dtWho()], 320, 178, 220, 268, { full: true, yaw: Save.s.reduce ? 0.3 : 0.25 + Math.sin(this.t * 0.7) * 0.4 })) return;
    ctx.save(); ctx.translate(430, 352); ctx.scale(3.6, 3.6); ctx.rotate(Math.PI / 2 + (Save.s.reduce ? 0 : Math.sin(this.t * 0.7) * 0.22)); PodScene.prototype.drawMe.call({ st: { fac: FAC[this.fac] } }, ctx, 0, 0, 0, PodScene.prototype.lookOf(dtWho()), 0); ctx.restore();
  }
  render(ctx) {
    dtBackdrop(ctx, this.t, this.fac, 0.12); dtBars(ctx);
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(5,6,9,0.62)'); g.addColorStop(0.45, 'rgba(5,6,9,0.12)'); g.addColorStop(1, 'rgba(5,6,9,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    this.who(ctx); dtLogo(ctx, 48, 132, 78); txt(ctx, 'one year, five jails, a hundred neighbours', 52, 164, 13, G.chalk, 'left', { normal: true, outline: false });
    const day = this.pk ? this.pk.day - 1 : 23, n = Math.min(day, Math.floor(this.t * 40)); dtTally(ctx, 54, 206, Math.min(n, 365), 13);
    if (this.pk) txt(ctx, day + (day === 1 ? ' day down' : ' days down'), 52, 196, 10, Look_E(), 'left', { outline: false });
    txt(ctx, (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name).toUpperCase(), 430, 460, 12, G.bone, 'center', { outline: false });
    this.menu.render(ctx); drawTip(ctx, this.tip, H - 12);
    txt(ctx, 'Produced by Jack Orville Rose Jr', 52, H - 44, 10, G.pewter, 'left', { normal: true, outline: false });
    if (!Save.ok) txt(ctx, 'playing without storage: nothing will be saved', W - 20, H - 44, 9, G.fog, 'right', { normal: true });
    Render.post(ctx, {});
  }
}
function dtModes() {
  return podMenu('Other sentences', DT_MODES.slice(1).map(m => ({ label: m.n, sub: m.d, right: Save.data.scores[m.key || m.id] != null ? 'BEST ' + Save.data.scores[m.key || m.id] : '', act: () => Flow.start(m.id, Object.assign({ key: m.key }, m.o)) })).concat([
    { label: 'Which jail: ' + (Save.s.podFac && FAC[Save.s.podFac] ? FAC[Save.s.podFac].n : 'a different one each time'), sub: 'Press to pick. The year always starts at County, then moves you around.', act: () => { Game.pop(); Game.push(dtJails()); } }, { label: 'Back', act: () => Game.pop() }]), { w: 640 });
}
function dtJails() {
  const set = v => () => { Save.s.podFac = v; Save.write(); Game.pop(); Game.push(dtModes()); };
  return podMenu('Which jail?', [{ label: 'A different one each time', act: set(null) }].concat(FAC_KEYS.map(k => ({ label: FAC[k].n.charAt(0).toUpperCase() + FAC[k].n.slice(1), sub: FAC[k].d.length > 92 ? FAC[k].d.slice(0, FAC[k].d.lastIndexOf('.', 92) + 1) || FAC[k].d.slice(0, 90) + '...' : FAC[k].d, right: Save.s.podFac === k ? 'PICKED' : '', act: set(k) }))), { w: 640 });
}
function dtHelp() {
  const row = (label, sub) => ({ label, sub, act: () => {} });
  return podMenu('How it works', [
    { head: 'CONTROLS' }, row('Move: WASD, arrows or left stick', 'E talks and uses. Tab: pockets and people. T: clock speed. Esc: pause.'), row('On a phone', 'Use the on-screen stick and buttons, or turn on Mobile Mode.'),
    { head: 'THE DAY' }, row('06:30 to 22:00 the doors are open', 'Count at 11:00 and 16:00, lockdown at 22:00. Be in your cell or it is a ticket.'), row('Tier 1 is the dayroom', 'Commissary, phone, hot water, chow, War tables, the CO desk, the gym and the visiting door.'),
    row('Do time from your bunk', 'In the year you can skip a day, a week, or until something happens. Your routine fills the days.'),
    { head: 'GETTING OUT SOONER' }, row('Good time', 'Every thirty clean days take four days off. Tickets put days back.'), row('Programs', 'GED takes off twenty days. Six others take off five to ten each.'), row('Custody', 'Reviews every thirty days. Lower custody means better jails, jobs and contact visits.'), row('The parole board', 'Sits on day 183. Certificates, clean days and people waiting for you all count.'),
    { head: 'GETTING BY' }, row('Soups are money', 'Trade, cook, win at War, or work a shift. Owing people is how trouble starts.'), row('Respect and heat', 'Respect keeps people off you. Heat is how closely the officers are watching.'),
    { head: 'FIGHTS' }, row('Bumping into people', 'Short fuses may swing the first time. Anyone will if you keep doing it. Counts cool off after a few hours.'), row('E or click: jab.  F: heavy.  Hold C: block.  Space: dodge.', 'Phones get four buttons. A red ring means he is winding up: block it or dodge it.'), row('Officers', 'They are always on the way. Finish before they arrive, or it is a ticket and maybe the Hole.'), row('Start one yourself', 'Talk to him and pick Start a fight. Turn fights down or off in Settings.'),
    { head: 'CONTRABAND' }, row('1,000 items to find', 'Make them at the workbench by your bunk, trade for them, or win them. Your book keeps count for good.'), row('Parts', 'Scrounge twice a day from the workbench, or trade. Everyone carries something different each day.'), row('Things that take time', 'Hooch, carvings and painted decks run for days in your locker, even while you skip time.'), row('Searches', 'Pockets get emptied and lockers get tossed. Cut a hiding hole to halve what they find.'),
    { label: 'Back', act: () => Game.pop() }], { w: 660, vis: 11 });
}
function dtRecords() {
  const d = Fun.d, got = DT.jailFeats.filter(k => d.feats[k]).length, r = [{ head: 'BEST SCORES' }];
  for (const m of DT_MODES) { const v = Save.data.scores[m.key || m.id]; r.push({ label: m.n, right: v != null ? String(v) : '-', act: () => {} }); }
  r.push({ head: 'CONTRABAND' }, { label: 'The contraband book', sub: 'Everything you have had your hands on, in every sentence.', right: ViceBook.load().size + ' OF 1,000', act: () => PodScene.prototype.vBook.call({}) });
  r.push({ head: 'JAIL FEATS  ' + got + ' OF ' + DT.jailFeats.length }); for (const k of DT.jailFeats) r.push({ label: FUN_FEATS[k].n, sub: FUN_FEATS[k].d, right: d.feats[k] ? 'DONE' : '', act: () => {} });
  r.push({ label: 'Back', act: () => Game.pop() }); return podMenu('Records', r, { w: 600, vis: 11 });
}

/* ---------- the end of a sentence ---------- */
class DTResults {
  enter(o) {
    this.o = o; this.t = 0; Snd.setTrack(o.win ? 'ending' : 'defeat'); Snd.tension = 0; Snd.sting(o.win ? 'good' : 'bad'); Parts.clear(); Floaters.clear(); this.fac = Save.s.podFac || 'county'; this.best = o.best; Fun.stamp = null;
    const l = Flow.last, m = l && DT_MODES.find(q => q.id === l.mode && (q.key || '') === ((l.o && l.o.key) || '')); this.m = m; if (m && m.key) { this.best = Save.score(m.key, num(o.score)); Save.write(); }
    this.menu = new Menu({ x: 600, y: 330, w: 300, key: '', noSub: true, items: [{ label: 'Go again', act: () => Flow.again() }, { label: 'Title', act: () => Game.go('Title', {}, 'flicker') }] });
  }
  update(dt) { this.t += dt; Fun.stamp = null; this.menu.update(dt); }
  render(ctx) {
    const o = this.o; dtBackdrop(ctx, this.t, this.fac, o.win ? 0.35 : 0.65); if (!o.win) dtBars(ctx);
    ctx.fillStyle = 'rgba(12,13,16,0.93)'; ctx.fillRect(40, 40, 520, 440); ctx.fillStyle = Look_E(); ctx.fillRect(40, 40, 520, 4);
    txt(ctx, o.win ? (o.mode === 'breakout' ? 'OVER THE WALL' : 'RELEASED') : 'BACK IN THE CELL', 64, 92, 30, G.bone, 'left', { outline: false, serif: true }); txt(ctx, this.m ? this.m.n : (o.title || ''), 64, 116, 12, G.dust, 'left', { outline: false, normal: true });
    let y = 152; for (const l of o.lines || []) y += txtWrap(ctx, l, 64, y, 470, 12.5, G.paper, { outline: false, normal: true }) + 8;
    txt(ctx, 'Score  ' + num(o.score) + (this.best ? '   new best' : ''), 64, Math.max(y + 18, 430), 17, Look_E(), 'left', { outline: false });
    txtWrap(ctx, o.win ? 'They give you your own clothes in a paper bag. The gate takes a long time to open.' : 'The door rolls shut. Same bunk, same wall, same clock.', 600, 250, 300, 13, G.bone, { normal: true });
    this.menu.render(ctx); Render.post(ctx, {});
  }
}

/* ---------- settings: the jail first, and nothing that belongs to LockDown ---------- */
function hookDT() {
  SCENES.Title = DTTitle; SCENES.Results = DTResults;
  const si = settingsItems, drop = /^(Gentle Story|Unsettling shadows|Fireflies|Saved games|Arcade extras|Jail when caught|Start every mode in the pod|Site variety|Back)$/;
  settingsItems = function () {
    const all = si.apply(this, arguments), name = i => (typeof i.label === 'function' ? i.label() : i.label), jail = [], rest = [];
    for (const i of all) { const n = name(i); if (drop.test(n) || (i.type === 'head' && /^(ARCADE EXTRAS|THE POD)/.test(n))) continue; if (/^(Jail|Pod clock|Pod minimap|First-day checklist)$/.test(n)) { i.label = { Jail: 'Which jail (short sentences)', 'Pod clock': 'Jail clock', 'Pod minimap': 'Minimap' }[n] || n; jail.push(i); } else { if (/^Save all to a file/.test(n)) i.sub = 'Downloads one file with your year, settings, scores and feats.'; if (/^Erase all/.test(n)) { i.sub = 'Your year, scores, feats and settings. Press twice.'; const a = i.act; i.act = it => { const was = it.armed; a(it); if (was) Year.wipe(); }; } rest.push(i); } }
    const sv = () => Save.write(), ch = (label, sub, key, def, map, after) => ({ type: 'choice', label, sub, choices: Object.keys(map), get: () => Save.s[key] || def, set: v => { Save.s[key] = v; sv(); if (after) after(); }, fmt: v => map[v] });
    jail.push(ch('Graphics', '3D needs a graphics chip. Classic is the flat drawing, for slow machines.', 'dtGfx', '3d', { '3d': '3D', '2d': 'Classic' }), ch('View', '22 views, from top-down to first person to a security camera. V or Select on a pad changes it while you play.', 'dtView', 'first', Object.fromEntries(FPV_VIEWS)), ch('Camera', 'How close it follows you.', 'dtZoom', 'normal', { far: 'Far', normal: 'Normal', close: 'Close' }), ch('Inmates start fights', 'You can still start your own when this is off.', 'dtFights', 'some', { off: 'Off', some: 'Sometimes', often: 'Often' }));
    jail.sort((a, b) => /Which/.test(b.label) - /Which/.test(a.label));
    return [{ type: 'head', label: 'THE JAIL' }, { label: () => 'Who goes in: ' + (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name), sub: 'For the next sentence. A year already started keeps who it has.', act: () => Game.push(dtWhoMenu()) }].concat(jail, rest);
  };
}
