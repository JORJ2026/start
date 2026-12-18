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
  'People outside forget you slowly. A call on Sunday helps.', 'Officers remember. Let the heat cool before you try anything.', 'The parole board sits halfway through the year. Bring certificates.', 'Press T to speed the clock up.', 'Never borrow from Nails.');

/* ---------- who goes in ---------- */
const dtAdults = () => Object.keys(SURVIVORS).filter(id => num(SURVIVORS[id].age) >= 18);
function dtWho() { const id = Save.s.podWho; return SURVIVORS[id] && num(SURVIVORS[id].age) >= 18 ? id : 'marta'; }
function dtSetWho(id) {
  Save.s.podWho = id;
  // you first, then three people you know: they are booked in with you, and they are who writes to you
  const rest = DEFAULT_GROUP.concat(SURV_ORDER).filter((k, i, a) => a.indexOf(k) === i && k !== id && SURVIVORS[k] && num(SURVIVORS[k].age) >= 18);
  Save.data.group = [id].concat(rest.slice(0, 3)); Save.write();
}
function dtWhoMenu() {
  const ids = dtAdults(), m = podMenu('Who is going in?', ids.map(id => { const d = SURVIVORS[id]; return { id, label: d.short || d.name, sub: d.age + ', ' + d.role + '. ' + String(d.skill || '').split(':')[0], right: dtWho() === id ? 'YOU' : '', act: () => { dtSetWho(id); Game.pop(); } }; }), { w: 470, vis: 9, text: 'This is who you play. Tab switches to someone you were booked in with.' });
  m.sel = Math.max(0, ids.indexOf(dtWho())); const r0 = m.render;
  m.render = function (ctx) {
    r0.call(this, ctx); const row = this.rows[this.sel]; if (!row || !row.id) return; const L = this.layout(), x = L.x + L.w + 92, y = L.y + 110, b = SURVIVORS[row.id].bio || '';
    ctx.fillStyle = 'rgba(14,15,17,0.94)'; ctx.fillRect(x - 80, y - 80, 170, 250); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.strokeRect(x - 79.5, y - 79.5, 169, 249);
    ctx.save(); ctx.translate(x + 5, y - 10); ctx.scale(3, 3); ctx.rotate(Math.PI / 2); PodScene.prototype.drawMe.call({ st: null }, ctx, 0, 0, 0, PodScene.prototype.lookOf(row.id), 0); ctx.restore();
    txtWrap(ctx, b, x - 68, y + 62, 148, 9, G.chalk, { outline: false, normal: true });
  };
  return m;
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
    for (let i = m.rows.length - 1; i >= 0; i--) { const r = m.rows[i]; if (r.label === 'Skip jail') m.rows.splice(i, 1); else if (r.label === 'Save and quit') r.sub = 'Continue from the title screen.'; else if (r.label === 'Quit to the title') r.sub = 'Short sentences are not saved. Only the year is.'; }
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
  try {
    PodMap.build(); const L = Art.layer(1, FAC[fid] || FAC.county, -1), Z = 0.95, k = Save.s.reduce ? 0.3 : 0.5 + 0.5 * Math.sin(t * 0.05);
    ctx.drawImage(L, -k * Math.max(0, POD.MW * Z - W), -(POD.MH * Z - H) * 0.55, POD.MW * Z, POD.MH * Z);
  } catch (e) { /* plain dark is fine */ }
  ctx.fillStyle = 'rgba(6,8,12,' + (dim == null ? 0.5 : dim) + ')'; ctx.fillRect(0, 0, W, H);
  // a searchlight crossing the dayroom
  const a = Save.s.reduce ? 0.4 : (t * 0.06) % 1.4 - 0.2, x = a * W, g = ctx.createRadialGradient(x, H * 0.55, 10, x, H * 0.55, 230);
  g.addColorStop(0, 'rgba(255,236,196,0.20)'); g.addColorStop(1, 'rgba(255,236,196,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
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
    const g = ctx.createRadialGradient(400, 370, 8, 400, 370, 120); g.addColorStop(0, 'rgba(255,232,190,0.42)'); g.addColorStop(1, 'rgba(255,232,190,0)'); ctx.fillStyle = g; ctx.fillRect(270, 240, 260, 260);
    ctx.save(); ctx.translate(400, 372); ctx.scale(3.6, 3.6); ctx.rotate(Math.PI / 2 + (Save.s.reduce ? 0 : Math.sin(this.t * 0.7) * 0.22)); PodScene.prototype.drawMe.call({ st: { fac: FAC[this.fac] } }, ctx, 0, 0, 0, PodScene.prototype.lookOf(dtWho()), 0); ctx.restore();
  }
  render(ctx) {
    dtBackdrop(ctx, this.t, this.fac, 0.12); this.who(ctx); dtBars(ctx);
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(5,6,9,0.62)'); g.addColorStop(0.45, 'rgba(5,6,9,0.12)'); g.addColorStop(1, 'rgba(5,6,9,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    dtLogo(ctx, 48, 132, 78); txt(ctx, 'one year, five jails, a hundred neighbours', 52, 164, 13, G.chalk, 'left', { normal: true, outline: false });
    const day = this.pk ? this.pk.day - 1 : 23, n = Math.min(day, Math.floor(this.t * 40)); dtTally(ctx, 54, 206, Math.min(n, 365), 13);
    if (this.pk) txt(ctx, day + (day === 1 ? ' day down' : ' days down'), 52, 196, 10, Look_E(), 'left', { outline: false });
    txt(ctx, (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name).toUpperCase(), 400, 448, 11, G.bone, 'center', { outline: false });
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
    { label: 'Back', act: () => Game.pop() }], { w: 660, vis: 11 });
}
function dtRecords() {
  const d = Fun.d, got = DT.jailFeats.filter(k => d.feats[k]).length, r = [{ head: 'BEST SCORES' }];
  for (const m of DT_MODES) { const v = Save.data.scores[m.key || m.id]; r.push({ label: m.n, right: v != null ? String(v) : '-', act: () => {} }); }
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
    jail.sort((a, b) => /Which/.test(b.label) - /Which/.test(a.label));
    return [{ type: 'head', label: 'THE JAIL' }, { label: () => 'Who goes in: ' + (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name), sub: 'For the next sentence. A year already started keeps who it has.', act: () => Game.push(dtWhoMenu()) }].concat(jail, rest);
  };
}
