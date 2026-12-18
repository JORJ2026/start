/* ==========================================================================
   FIGHTS - real ones, with hands. Produced by Jack Orville Rose Jr
   Bump into a man with a short fuse and he swings. Bump into anyone often
   enough and he does too. You can also start one, or stand your ground.
   E jab   F heavy   C block   Space dodge   move with WASD   Esc back down
   ========================================================================== */
const DTF = { on: null };
const DTF_SAY = {
  start: ['That is it.', 'You did that on purpose.', 'Hands. Now.', 'Last time you bump me.', 'Come on then!', 'I warned you.'], first: ['Are you BLIND?', 'Wrong man. Wrong day.', 'Oh, you want some?', 'Nobody touches me.'], you: ['You sure about this?', 'Alright. Alright!', 'Bad idea.', 'Finally.'],
  crowd: ['OHHH!', 'Get him!', 'Hands up!', 'Two soups on the big one!', 'Watch the left!', 'Stay on him!', 'Somebody is getting the hole!', 'Move your feet!', 'Again! Again!', 'CO is coming!'], hit: ['Oof.', 'Lucky.', 'That all?', 'Ow. OW.', 'Hah!'], over: ['It is over! It is over!', 'Man down!', 'Told you!', 'Pay up.']
};
Object.assign(FUN_FEATS, { f_first: { n: 'Squared Up', d: 'Get into your first fight.' }, f_win: { n: 'Last Man Standing', d: 'Win a fight by knockout.' }, f_five: { n: 'Nobody Bumps You', d: 'Win five fights in one sentence.' }, f_clean: { n: 'Untouched', d: 'Win a fight without being hit.' }, f_fuse: { n: 'Short Fuse', d: 'Beat a man with a short fuse.' }, f_fast: { n: 'Before the Whistle', d: 'Win with the officers less than three seconds away.' } });
DT.jailFeats.push('f_first', 'f_win', 'f_five', 'f_clean', 'f_fuse', 'f_fast');
const dtPick = a => a[Math.floor(Math.random() * a.length)];
const dtStat = n => DT_BY[n.cid] || { str: 3, spd: 3, temper: 1, bw: 1 };

class DTFight {
  constructor(sc, n, why) {
    const st = sc.st, me = st.me, A = dtStat({ cid: me.id }), B = dtStat(n); this.sc = sc; this.n = n; this.why = why; this.t = 0; this.end = null; this.fx = []; this.shake = 0; this.dust = []; this.slow = 0; this.keys = true;
    this.me = { me: true, o: me, c: A, hp: clamp(num(st.health, 100), 25, 100), max: 100, sta: 100, s: 'idle', st: 0, inv: 0, side: 0, ctr: 0, hits: 0, taken: 0 };
    const hp = 64 + B.str * 13 + B.temper * 5 + (n.role ? 14 : 0); this.him = { o: n, c: B, hp, max: hp, sta: 100, s: 'idle', st: 0, inv: 0, side: 0, ctr: 0, hits: 0, taken: 0, think: 0.8, plan: 'close' };
    // an officer is always on the way
    const co = st.cos.slice().sort((a, b) => (a.t === me.t ? 0 : 1) - (b.t === me.t ? 0 : 1) || Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; this.co = co; this.coT = co ? clamp((co.t === me.t ? Math.hypot(co.x - me.x, co.y - me.y) / 55 : 14) + 17, 20, 36) : 36;
    this.crowd = st.people.filter(p => p !== n && p.t === me.t && p.act !== 'sleep' && Math.hypot(p.x - me.x, p.y - me.y) < 330).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y)).slice(0, 9);
    this.home = this.crowd.map(p => ({ x: p.x, y: p.y })); this.crowd.forEach((p, i) => { p.path = []; p.seat = null; p.ringA = i / Math.max(1, this.crowd.length) * TAU + 0.3; });
    n.path = []; n.seat = null; n.hunt = 0; n.act = 'idle'; me.ang = Math.atan2(n.y - me.y, n.x - me.x); n.ang = me.ang + Math.PI; this.cx = (me.x + n.x) / 2; this.cy = (me.y + n.y) / 2;
    n.bub = { text: dtPick(why === 'you' ? DTF_SAY.you : why === 'first' ? DTF_SAY.first : DTF_SAY.start), t: 2 }; Game.noteS = null; Snd.sting('warn'); Snd.sfx('thud');
  }
  pose(f) { const D = { jab: 0.3, heavy: f.me ? 0.62 : 0.8, hit: 0.3, dodge: 0.32, down: 0.9 }; f.o.pose = this.end && f === this.end.up ? { k: 'win', p: 0 } : f.s === 'idle' ? { k: f.block ? 'block' : 'guard', p: 0 } : { k: f.s, p: f.st / (D[f.s] || 0.3), s: f.side }; }
  go(f, s) { f.s = s; f.st = 0; f.done = false; }
  hitTest(a, b, r) { return Math.hypot(a.o.x - b.o.x, a.o.y - b.o.y) < r; }
  land(a, b, heavy) {
    if (b.inv > 0) { b.ctr = 0.7; this.pop('MISSED', b.o, '#bfe0ff'); return; } const dx = b.o.x - a.o.x, dy = b.o.y - a.o.y, d = Math.hypot(dx, dy) || 1; let dmg = heavy ? 11 + a.c.str * 2.3 : 4 + a.c.str * 0.9; dmg *= 0.88 + Math.random() * 0.24; if (a.sta < 12) dmg *= 0.6; let t = heavy ? 'CRACK' : dtPick(['POP', 'TAP', 'THWACK']);
    if (a.ctr > 0) { dmg *= 1.5; t = 'COUNTER!'; a.ctr = 0; } if (b.s === 'heavy' && !b.done) { dmg *= 1.25; }
    if (b.block) { dmg *= heavy ? 0.42 : 0.16; b.sta = Math.max(0, b.sta - (heavy ? 30 : 9)); t = 'BLOCKED'; Snd.sfx('thud', { v: 0.3 }); if (b.sta <= 0) { b.block = false; t = 'GUARD BROKEN'; this.go(b, 'hit'); } } else { b.side = Math.random() < 0.5 ? 1 : 0; this.go(b, 'hit'); b.taken++; Snd.sfx('thud', { v: heavy ? 1 : 0.6 }); if (heavy) { Snd.sfx('swing'); this.slow = 0.09; } if (b.me) Input.haptic(heavy ? 60 : 25); }
    a.hits++; b.hp = Math.max(0, b.hp - dmg); this.shake = Math.max(this.shake, heavy ? 7 : 2.6); this.pop(t, b.o, b.block ? '#c8d0d8' : heavy ? '#ffb04a' : '#ffffff', heavy ? 13 : 9); const k = (heavy ? 17 : 6) * (b.block ? 0.5 : 1); this.push(b, dx / d * k, dy / d * k);
    for (let i = 0; i < (heavy ? 16 : 8); i++) { const an = Math.random() * TAU, v = 30 + Math.random() * (heavy ? 130 : 70); this.dust.push({ x: b.o.x - dx / d * 7, y: b.o.y - dy / d * 7 - 19, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 25, t: 0.28 + Math.random() * 0.3, c: Math.random() < 0.5 ? '#fff4d6' : '#ffc56a' }); } this.star = { x: b.o.x - dx / d * 6, y: b.o.y - dy / d * 6 - 21, t: 0.13, r: heavy ? 17 : 9, a: Math.random() * TAU };
    if (b.hp <= 0) this.ko(a, b); else if (b === this.him && !b.block && ++b.combo >= 3) { b.combo = 0; b.fed = Math.random() < 0.25 + b.c.spd * 0.1 ? 'dodge' : b.c.temper >= 2 ? 'swing' : 'cover'; } else if (Math.random() < 0.16) b.o.bub && b.o !== this.n ? 0 : b === this.him ? (this.n.bub = { text: dtPick(DTF_SAY.hit), t: 1.3 }) : 0;
  }
  push(f, dx, dy) { const sc = this.sc, t = sc.st.me.t; for (let i = 0; i < 4; i++) { if (!sc.hit(t, f.o.x + dx / 4, f.o.y, 11)) f.o.x += dx / 4; if (!sc.hit(t, f.o.x, f.o.y + dy / 4, 11)) f.o.y += dy / 4; } }
  pop(s, o, c, px) { this.fx.push({ s, x: o.x + (Math.random() - 0.5) * 14, y: o.y - 36, t: 0, c, px: px || 8 }); }
  ko(a, b) { if (this.end) return; this.go(b, 'down'); this.end = { k: a.me ? 'win' : 'lose', t: 0, up: a }; this.slow = 0.5; this.shake = 10; Snd.sting(a.me ? 'good' : 'bad'); this.crowd.forEach(p => { if (Math.random() < 0.6) p.bub = { text: dtPick(DTF_SAY.over), t: 2 }; }); }
  stop(k) { if (!this.end) this.end = { k, t: 0 }; }
  update(dt0) {
    const sc = this.sc, st = sc.st, me = this.me, him = this.him; let dt = dt0; if (this.slow > 0) { this.slow -= dt0; dt = dt0 * 0.18; } this.t += dt; this.shake = Math.max(0, this.shake - dt0 * 22); for (const f of this.fx) f.t += dt0; this.fx = this.fx.filter(f => f.t < 0.9); for (const q of this.dust) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 190 * dt; } this.dust = this.dust.filter(q => q.t > 0); if (this.star && (this.star.t -= dt0) <= 0) this.star = null;
    if (this.n.bub && (this.n.bub.t -= dt0) <= 0) this.n.bub = null;
    this.ring(dt);
    if (this.end) { this.end.t += dt0; for (const f of [me, him]) { f.st += dt; if (f.s !== 'down' && f.s !== 'idle' && f.st > 0.4) this.go(f, 'idle'); f.block = false; this.pose(f); } const skip = Input.menu.ok || Input.ptr.click; if (this.end.t > (this.end.k === 'win' || this.end.k === 'lose' ? 2 : 1.1) || (skip && this.end.t > 0.7)) this.finish(); return; }
    const P = Input.state(['main']), pr = P.press, go = this.t > 0.55;
    if (Input.menu.back || pr.pause) { this.yield(); return; }
    for (const f of [me, him]) { f.st += dt; f.inv = Math.max(0, f.inv - dt); f.ctr = Math.max(0, f.ctr - dt); if (f.s === 'idle') f.sta = Math.min(100, f.sta + dt * (f.block ? 9 : 24)); this.step(f, f === me ? him : me); }
    // you
    let mx = P.mx, my = P.my; const len = Math.hypot(mx, my); if (len > 1) { mx /= len; my /= len; }
    me.block = go && me.s === 'idle' && !!(P.held.crouch || P.held.light || Input.tHeld.crouch) && me.sta > 3;
    // a press that lands a moment early still counts, and a punch carries you a half step in
    const ask = pr.jump ? 'dodge' : pr.use ? 'heavy' : pr.interact || (Input.ptr.click && Input.last !== 'touch') ? 'jab' : null; if (ask) me.q = { k: ask, t: 0.28 }; else if (me.q && (me.q.t -= dt) <= 0) me.q = null;
    if (go && me.s === 'idle' && me.q && (!me.block || me.q.k !== 'jab' || ask)) { const k = me.q.k; me.q = null; me.block = false; if (k === 'dodge') this.dodge(me, mx, my); else { const ex = him.o.x - me.o.x, ey = him.o.y - me.o.y, e = Math.hypot(ex, ey) || 1; if (e > 30 && e < 64) this.push(me, ex / e * Math.min(11, e - 28), ey / e * Math.min(11, e - 28)); this.throw(me, k); } }
    if (me.s === 'idle' || me.s === 'jab') { const sp = (me.block ? 34 : me.s === 'jab' ? 30 : 74 + me.c.spd * 7) * dt; this.move(me, mx * sp, my * sp, len > 0.1); }
    if (me.s === 'dodge') this.move(me, me.dx * 190 * dt, me.dy * 190 * dt);
    if (go) this.ai(dt); if (him.s === 'dodge') this.move(him, him.dx * 190 * dt, him.dy * 190 * dt);
    // keep them apart and facing
    const dx = him.o.x - me.o.x, dy = him.o.y - me.o.y, d = Math.hypot(dx, dy) || 1; if (d < 23) { const k = (23 - d) / 2; this.push(me, -dx / d * k, -dy / d * k); this.push(him, dx / d * k, dy / d * k); } me.o.ang = Math.atan2(dy, dx); him.o.ang = me.o.ang + Math.PI; this.cx = (me.o.x + him.o.x) / 2; this.cy = (me.o.y + him.o.y) / 2; this.pose(me); this.pose(him);
    if (d > 190) { this.far = num(this.far) + dt; if (this.far > 0.8) this.stop('ran'); } else this.far = 0;
    // the whistle
    this.coT -= dt; const co = this.co; if (co && this.coT < 4) { if (!this.coIn) { this.coIn = true; Snd.sfx('bell'); if (co.t !== st.me.t || Math.hypot(co.x - this.cx, co.y - this.cy) > 330) { co.t = st.me.t; const s = this.cx > 700 ? -1 : 1; co.x = clamp(this.cx + s * 300, 30, POD.MW - 30); co.y = clamp(this.cy + 40, 150, 610); } co.path = []; co.bub = { text: dtPick(['BREAK IT UP!', 'ON THE GROUND!', 'HEY! HEY!']), t: 3 }; } const ex = this.cx - co.x, ey = this.cy - co.y, e = Math.hypot(ex, ey) || 1; if (e > 44) { const v = Math.max(80, (e - 40) / Math.max(0.3, this.coT)) * dt; co.x += ex / e * v; co.y += ey / e * v; co.path = [{ x: co.x, y: co.y }]; co.walk = num(co.walk) + dt * 12; } co.ang = Math.atan2(ey, ex); }
    if (this.coT <= 0) { Snd.sting('bad'); this.stop('broken'); }
  }
  move(f, dx, dy, w) { const sc = this.sc, t = sc.st.me.t; if (!sc.hit(t, f.o.x + dx, f.o.y, 11)) f.o.x += dx; if (!sc.hit(t, f.o.x, f.o.y + dy, 11)) f.o.y += dy; const v = Math.hypot(dx, dy); if (v > 0.05) { f.o.walk = num(f.o.walk) + v * 0.13; if (!f.me) f.o.act = 'walk'; } else if (!f.me) f.o.act = 'idle'; void w; }
  throw(f, k) { const cost = k === 'jab' ? 7 : 20; if (f.sta < cost * 0.6) { if (f.me) this.pop('TIRED', f.o, '#9fb0c0', 7); return; } f.sta = Math.max(0, f.sta - cost); f.side ^= 1; this.go(f, k); Snd.sfx('swing', { v: k === 'jab' ? 0.4 : 0.8 }); }
  dodge(f, mx, my) { if (f.sta < 12) return; f.sta -= 16; const a = f.o.ang; let x = mx, y = my; if (Math.hypot(x, y) < 0.2) { x = -Math.cos(a); y = -Math.sin(a); } const l = Math.hypot(x, y) || 1; f.dx = x / l; f.dy = y / l; f.side = y > 0 ? 1 : 0; f.inv = 0.3; this.go(f, 'dodge'); Snd.sfx('step'); }
  step(f, b) {
    const q = 1 + (f.c.spd - 3) * 0.05;
    if (f.s === 'jab') { if (!f.done && f.st > 0.1 / q) { f.done = true; if (this.hitTest(f, b, 38)) this.land(f, b, false); } if (f.st > 0.3 / q) this.go(f, 'idle'); }
    else if (f.s === 'heavy') { const w = (f.me ? 0.4 : 0.52) / q; if (!f.done && f.st > w) { f.done = true; const a = f.o.ang; this.push(f, Math.cos(a) * 9, Math.sin(a) * 9); if (this.hitTest(f, b, 43)) this.land(f, b, true); } if (f.st > w + 0.26) this.go(f, 'idle'); }
    else if (f.s === 'hit') { if (f.st > 0.27) this.go(f, 'idle'); } else if (f.s === 'dodge') { if (f.st > 0.3) this.go(f, 'idle'); }
  }
  ai(dt) {
    const f = this.him, me = this.me, dx = me.o.x - f.o.x, dy = me.o.y - f.o.y, d = Math.hypot(dx, dy) || 1, T = f.c.temper, S = f.c.spd; f.think -= dt; if (f.s !== 'idle') return; if (!(f.combo >= 0)) f.combo = 0; if (me.s === 'hit') f.combo = 0;
    // nobody stands there and takes four in a row
    if (f.fed) { const k = f.fed; f.fed = null; if (k === 'dodge') { this.dodge(f, -dy / d * (Math.random() < 0.5 ? 1 : -1), dx / d); f.plan = 'heavy'; f.think = 0.35; return; } if (k === 'swing') { f.inv = 0.12; this.throw(f, Math.random() < 0.6 ? 'jab' : 'heavy'); f.plan = 'jab'; f.n = 2; f.think = 0.6; return; } f.plan = 'cover'; f.think = 0.55; }
    // he sees a big one coming
    if (me.s === 'heavy' && !me.done && !f.saw) { f.saw = true; const r = Math.random(); if (r < 0.16 + S * 0.06) { this.dodge(f, -dy / d * (Math.random() < 0.5 ? 1 : -1), dx / d); return; } if (r < 0.42 + S * 0.05) { f.block = true; f.think = 0.5; f.plan = 'cover'; } } if (me.s !== 'heavy') f.saw = false;
    if (f.think <= 0) { const r = Math.random(), tired = f.sta < 26, hurt = f.hp < f.max * 0.3; f.block = false; if (tired || (hurt && r < 0.3 && T < 3)) { f.plan = r < 0.5 ? 'cover' : 'back'; f.think = 0.5 + Math.random() * 0.5; } else if (d > 36) { f.plan = r < 0.8 ? 'close' : 'circle'; f.think = 0.25 + Math.random() * 0.3; } else if (r < 0.5 + T * 0.05) { f.plan = 'jab'; f.n = 1 + Math.floor(Math.random() * (1 + S * 0.5)); } else if (r < 0.7 + T * 0.05) f.plan = 'heavy'; else if (r < 0.88) { f.plan = 'cover'; f.think = 0.35 + Math.random() * 0.4; } else { f.plan = 'circle'; f.think = 0.5; } f.dir = Math.random() < 0.5 ? 1 : -1; }
    const v = (56 + S * 9 + T * 4) * dt; if (f.plan === 'close') this.move(f, dx / d * v, dy / d * v); else if (f.plan === 'back') this.move(f, -dx / d * v * 0.7, -dy / d * v * 0.7); else if (f.plan === 'circle') this.move(f, (-dy / d * f.dir * 0.8 + (d > 34 ? dx / d : 0) * 0.5) * v, (dx / d * f.dir * 0.8 + (d > 34 ? dy / d : 0) * 0.5) * v); else if (f.plan === 'cover') f.block = f.sta > 4;
    else if (f.plan === 'jab') { if (d < 37) { this.throw(f, 'jab'); if (--f.n <= 0) { f.plan = 'circle'; f.think = [0.6, 0.45, 0.32, 0.2][T] + Math.random() * 0.25; } } else this.move(f, dx / d * v, dy / d * v); } else if (f.plan === 'heavy') { this.throw(f, 'heavy'); f.plan = 'back'; f.think = [0.8, 0.62, 0.48, 0.34][T]; }
  }
  ring(dt) { const t = this.sc.st.me.t; this.crowd.forEach((p, i) => { const r = 92 + (i % 3) * 13, x = clamp(this.cx + Math.cos(p.ringA) * r, 22, POD.MW - 22), y = clamp(this.cy + Math.sin(p.ringA) * r * 0.82, 22, POD.MH - 22), dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (p.bub && (p.bub.t -= dt) <= 0) p.bub = null; if (d > 7 && !this.sc.hit(t, p.x + dx / d * 3, p.y + dy / d * 3, 9)) { const v = Math.min(d, 105 * dt); p.x += dx / d * v; p.y += dy / d * v; p.walk = num(p.walk) + dt * 10; p.act = 'walk'; p.pose = null; p.ang = Math.atan2(dy, dx); } else { p.act = 'idle'; p.ang = Math.atan2(this.cy - p.y, this.cx - p.x); p.pose = { k: (i + Math.floor(this.t * 0.6)) % 3 === 0 ? 'cheer' : i % 2 ? 'shout' : 'cheer', p: 0 }; if (!p.bub && Math.random() < dt * 0.22) p.bub = { text: dtPick(DTF_SAY.crowd), t: 1.5 }; } }); }
  yield() { const sc = this.sc; Game.push(podMenu('Back down?', [{ label: 'Keep fighting', act: () => Game.pop() }, { label: 'Hands down. "I am done."', sub: 'He gets the win and everyone sees it. Respect -4.', act: () => { Game.pop(); this.stop('yield'); } }], { w: 440 })); void sc; }
  finish() {
    const sc = this.sc, st = sc.st, n = this.n, k = this.end.k, B = this.him.c, first = n.name.split(' ')[0]; DTF.on = null; const i = Game.ov.indexOf(this); if (i >= 0) Game.ov.splice(i, 1); st.me.pose = null; n.pose = null; n.act = 'idle'; n.confCD = 30; n.hunt = 0; n.bumpN = 0; n.wait = 12; for (const p of this.crowd) { p.pose = null; p.act = 'idle'; p.wait = 2 + Math.random() * 15; } const co = this.co; if (co) { co.path = []; co.wait = 8; co.chase = false; }
    st.health = clamp(Math.round(Math.max(this.me.hp, k === 'lose' ? 18 : 8)), 8, 100); st.hunger = clamp(st.hunger - 5, 0, 100); st.stats.fights = num(st.stats.fights) + 1; if (st.year) st.year.stats.fights++; Fun.feat('f_first'); const seen = k === 'broken' || (k !== 'yield' && k !== 'ran' && this.coT < 6); let text;
    if (k === 'win') {
      const r = 5 + B.str + B.temper + (n.role ? 6 : 0); st.respect += r; st.mood = clamp(st.mood + 6, 0, 100); st.stats.fw = num(st.stats.fw) + 1; n.fl = num(n.fl) + 1; const sore = Math.random() < 0.3 + B.temper * 0.08; n.anger = sore ? 2.4 : 0; n.resp += sore ? -2 : 4; if (sore) n.grudge = true; text = this.n.name + ' is on the floor. Respect +' + r + '.' + (sore ? ' He is not going to forget it.' : ' He nods at you from down there. Fair is fair.');
      Fun.feat('f_win'); Fun.feat('p_scrap'); if (st.stats.fw >= 5) Fun.feat('f_five'); if (!this.me.taken) Fun.feat('f_clean'); if (B.temper >= 3) Fun.feat('f_fuse'); if (this.coT < 3) Fun.feat('f_fast'); const vs = Object.keys(n.inv).filter(q => PODI[q] && n.inv[q] > 0); if (vs.length && Math.random() < 0.35) { const q = dtPick(vs); podAdd(n.inv, q, -1); podAdd(st.inv, q, 1); text += ' Something fell out of his pocket: ' + PODI[q].n.toLowerCase() + '.'; }
    } else if (k === 'lose') { st.respect = Math.max(0, st.respect - 3); st.mood = clamp(st.mood - 14, 0, 100); st.stats.fl = num(st.stats.fl) + 1; n.fw = num(n.fw) + 1; n.anger = 0; n.resp += 1; text = 'You wake up looking at the ceiling. ' + first + ' is gone. Respect -3.'; }
    else if (k === 'yield') { st.respect = Math.max(0, st.respect - 4); st.mood = clamp(st.mood - 6, 0, 100); n.anger = 0.5; text = 'You put your hands down. ' + first + ' laughs, and it spreads. Respect -4.'; }
    else if (k === 'ran') { st.respect = Math.max(0, st.respect - 6); n.anger = 2.6; text = 'You ran. The whole tier watched you do it. Respect -6, and ' + first + ' is still angry.'; }
    else { n.anger = 1.5; st.respect += 2; text = 'Officers pull you apart. Nobody won.'; }
    Game.banner(text, k === 'win' ? 'star' : 'warn', 7); if (st.pol) Pol.rec(st, 'You fought ' + n.name + ' and ' + (k === 'win' ? 'won' : k === 'lose' ? 'lost' : k === 'ran' ? 'ran' : k === 'yield' ? 'gave up' : 'it was broken up') + '.', n.crew, k === 'win' ? -12 : k === 'lose' ? -5 : -2, n, k === 'win' ? 'you put him on the floor' : k === 'ran' ? 'you ran from him' : 'you fought him');
    if (seen) { const h0 = num(st.heat); st.heat = clamp(h0 + 34, 0, 100); Game.lastWarn = 'Fighting on the tier.'; if (h0 >= 45 || Math.random() < 0.22) { sc.goHole(k === 'broken' ? 8 : 6, 'Fighting on the tier.'); } else st.flags.writeups = num(st.flags.writeups) + 1; } else st.heat = clamp(num(st.heat) + 9, 0, 100);
  }
  render(ctx) {
    const sc = this.sc, me = sc.st.me, Z = DTV.z, vw = W / Z, vh = H / Z, cx = clamp(me.x - vw / 2, Math.min(0, POD.MW - vw), Math.max(0, POD.MW - vw)), cy = clamp(me.y - vh / 2 - 10, -50, POD.MH - vh + 40); ctx.save(); if (this.shake > 0 && !Save.s.reduce) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake); ctx.scale(Z, Z); ctx.translate(-cx, -cy);
    const f = this.him; if (f.s === 'heavy' && !f.done) { const k = clamp(f.st / 0.5, 0, 1); ctx.strokeStyle = 'rgba(255,80,50,' + (0.4 + 0.6 * k) + ')'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(f.o.x, f.o.y + 8, 34 - 17 * k, 24 - 12 * k, 0, 0, TAU); ctx.stroke(); txt(ctx, '!', f.o.x, f.o.y - 36, 15, '#ff6a4a', 'center', { fixed: true }); }
    for (const q of this.dust) { ctx.globalAlpha = clamp(q.t * 4, 0, 1); ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, 1.5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    if (this.star) { const s = this.star; ctx.fillStyle = '#fff6dc'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = s.a + i / 16 * TAU, r = i % 2 ? s.r * 0.36 : s.r; ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#ff9a3a'; ctx.lineWidth = 1.2; ctx.stroke(); }
    for (const q of this.fx) { ctx.globalAlpha = clamp((0.9 - q.t) * 3, 0, 1); txt(ctx, q.s, q.x, q.y - q.t * 22, q.px * (1 + Math.max(0, 0.12 - q.t) * 3), q.c, 'center', { fixed: true }); } ctx.globalAlpha = 1; ctx.restore();
    this.bar(ctx, this.me, me.name.toUpperCase(), 24, false); this.bar(ctx, f, this.n.name.toUpperCase(), W - 24, true);
    const left = Math.max(0, Math.ceil(this.coT)), hot = left <= 5; ctx.fillStyle = hot ? 'rgba(150,30,24,0.92)' : 'rgba(14,15,17,0.86)'; ctx.fillRect(W / 2 - 62, 18, 124, 34); txt(ctx, 'OFFICERS', W / 2, 31, 8.5, hot ? '#ffd0c4' : G.dust, 'center', { outline: false }); txt(ctx, this.coIn ? 'HERE' : left + 's', W / 2, 47, 14, hot && Math.sin(Game.time * 12) > 0 ? '#ffffff' : '#ffc94a', 'center', { outline: false });
    if (this.t < 0.75 && !this.end) txt(ctx, 'FIGHT', W / 2, H * 0.36, 54 + (0.75 - this.t) * 60, '#fff3da', 'center', { serif: true, fixed: true }); if (this.end && this.end.t > 0.25) { const L = { win: 'DOWN HE GOES', lose: 'LIGHTS OUT', broken: 'BROKEN UP', ran: 'YOU RAN', yield: 'HANDS DOWN' }[this.end.k]; txt(ctx, L, W / 2, H * 0.34, 44, this.end.k === 'win' ? Look_E() : '#fff3da', 'center', { serif: true, fixed: true }); }
    if (Input.last !== 'touch' && !this.end) { const s = '[' + Input.glyph('interact') + '] jab    [' + Input.glyph('use') + '] heavy    hold [' + Input.glyph('crouch') + '] block    [' + Input.glyph('jump') + '] dodge    [Esc] back down'; setFont(ctx, 10); const w = ctx.measureText(s).width + 30; ctx.fillStyle = 'rgba(14,15,17,0.8)'; ctx.fillRect(W / 2 - w / 2, H - 36, w, 24); txt(ctx, s, W / 2, H - 20, 10, G.bone, 'center', { outline: false, normal: true }); }
  }
  bar(ctx, f, name, x, right) {
    const w = 270, k = f.hp / f.max, X = right ? x - w : x, c = f.me ? DT_BY[this.sc.st.me.id] : DT_BY[this.n.cid]; f.show = f.show == null ? k : f.show + (k - f.show) * 0.08; ctx.fillStyle = 'rgba(14,15,17,0.86)'; ctx.fillRect(X - 8, 14, w + 16, 64); const px = right ? X + w - 50 : X, bx = right ? X : X + 58, bw = w - 58; ctx.fillStyle = '#2a2e34'; ctx.fillRect(px, 20, 50, 52); if (c) dtFace(ctx, c, px, 20, 50, 52, { F: this.sc.st.fac, yaw: right ? -0.5 : 0.5, pose: f.s === 'hit' ? { k: 'hit', p: 0.2 } : null });
    txt(ctx, name, right ? bx + bw : bx, 31, 11, G.white, right ? 'right' : 'left', { outline: false }); ctx.fillStyle = '#34181a'; ctx.fillRect(bx, 37, bw, 13); const fill = (v, col) => { ctx.fillStyle = col; ctx.fillRect(right ? bx : bx + 0, 37, bw * v, 13); }; fill(f.show, '#f3e2c0'); fill(k, k < 0.3 ? '#e04a3a' : right ? '#d97a34' : '#69b36f'); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(bx, 37, bw * k, 3); ctx.fillStyle = '#22262c'; ctx.fillRect(bx, 54, bw, 6); ctx.fillStyle = f.sta < 20 ? '#8c6a3a' : '#6fa8dc'; ctx.fillRect(bx, 54, bw * f.sta / 100, 6); txt(ctx, f.me ? 'Wind' : DT_TEMPER[f.c.temper], right ? bx + bw : bx, 71, 7.5, G.dust, right ? 'right' : 'left', { outline: false, normal: true });
  }
}
(function () {
  const P = PodScene.prototype;
  P.dtFight = function (n, why) { const st = this.st; if (DTF.on || st.seg || st.inf || this.sleeping || n.t !== st.me.t || st.me.t >= 7 || (this.curVisit && this.curVisit() && st.me.t === 9)) return false; this.cook = null; this.act = null; n.met || this.meet(n); DTF.on = new DTFight(this, n, why); Game.ov.length = 0; Game.push(DTF.on); DTF.on.fight = true; return true; };
  P.scuffle = function (n) { this.dtFight(n, 'ground'); };
  // bumping: how much a man takes depends on his fuse, and he remembers for a few hours
  const bump = P.bump, conf = P.confront;
  P.bump = function (n, k) {
    const st = this.st, mode = Save.s.dtFights || 'some', c = DT_BY[n.cid], T = c ? c.temper : 1; if (DTF.on) return; if (st.t - num(n.bumpAt, -1e9) > 300) n.bumpN = 0; n.bumpAt = st.t; n.bumpN = num(n.bumpN) + k;
    this._noConf = true; try { bump.call(this, n, k); } finally { this._noConf = false; } if (mode === 'off' || Game.ov.length || this.phase().id !== 'open') { if (n.anger >= 3 && n.confCD <= 0 && !Game.ov.length) conf.call(this, n); return; }
    const fuse = (mode === 'often' ? [3, 2, 1, 1] : [5, 4, 3, 2])[T] + (n.resp >= 12 ? 2 : 0), snap = T === 3 ? (mode === 'often' ? 0.9 : 0.55) : T === 2 ? (mode === 'often' ? 0.4 : 0.15) : 0;
    if (n.bumpN >= fuse || Math.random() < snap * (n.resp >= 12 ? 0.3 : 1)) { const first = n.bumpN <= 1; n.bub = { text: dtPick(first ? DTF_SAY.first : DTF_SAY.start), t: 2 }; this.dtFight(n, first ? 'first' : 'bump'); } else if (fuse - n.bumpN <= 1) { n.bub = { text: dtPick(['One more. I dare you.', 'That is your last free one.', 'Touch me again.']), t: 2.6 }; }
  };
  P.confront = function (n) {
    if (this._noConf || DTF.on) return; const c = DT_BY[n.cid], mode = Save.s.dtFights || 'some'; if (mode !== 'off' && c && c.temper >= 2 && Math.random() < (n.grudge ? 0.75 : 0.35) && this.phase().id === 'open') { n.grudge = false; if (this.dtFight(n, 'bump')) return; }
    conf.call(this, n); const m = Game.ov[Game.ov.length - 1]; if (m && Array.isArray(m.rows)) for (const r of m.rows) if (r.label === 'Stand your ground') { r.label = 'Fight him'; r.sub = DT_TEMPER[c ? c.temper : 1] + '. ' + dtSize(c) + ' Officers come running.'; }
  };
  // you can throw the first punch
  const talk = P.talk;
  P.talk = function (n) {
    const st3 = () => this.st.fac; talk.call(this, n); const m = Game.ov[Game.ov.length - 1], c = DT_BY[n.cid]; if (!m || !m.choose || m.dtf) return; m.dtf = true; m.who = c; const row = { label: 'Start a fight', sub: c ? DT_TEMPER[c.temper] + '. ' + dtSize(c) + (num(n.fw) + num(n.fl) ? ' You are ' + num(n.fl) + '-' + num(n.fw) + ' against him.' : '') : '', dis: this.phase().id !== 'open' ? 'Not during count.' : num(this.st.health, 100) < 30 ? 'You can barely stand.' : false, act: () => { Game.pop(); n.anger = Math.max(num(n.anger), 2); this.dtFight(n, 'you'); } };
    dtAddRows(m, r => r.concat([row])); const rd = m.render;
    m.render = function (ctx) { rd.call(this, ctx); if (!c) return; const L = this.layout(), w = 150, x = L.x - w - 10, y = L.y; ctx.fillStyle = 'rgba(14,15,17,0.96)'; ctx.fillRect(x, y, w, 222); ctx.fillStyle = Look_E(); ctx.fillRect(x, y, w, 3); ctx.fillStyle = '#3a4149'; ctx.fillRect(x + 8, y + 11, w - 16, 128); dtFace(ctx, c, x + 11, y + 11, 128, 128, { F: st3(), yaw: -0.35 }); let Y = y + 156; txt(ctx, c.full.length > 22 ? c.short : c.full, x + 9, Y, 10, G.white, 'left', { outline: false }); txtWrap(ctx, c.age + '. ' + c.job.charAt(0).toUpperCase() + c.job.slice(1) + '. In for ' + c.crime + '.', x + 9, Y + 14, w - 16, 8.5, G.dust, { outline: false, normal: true }); };
  };
  const hud = P.hud; P.hud = function () { if (DTF.on) return; return hud.apply(this, arguments); };
  // the touch pad turns into fists
  const ok = Touch.ok, lay = Touch.layout, dr = Touch.draw; Touch.ok = function () { const top = Game.ov[Game.ov.length - 1]; if (!top || !top.fight) return ok.call(this); const o = Game.ov; Game.ov = []; try { return ok.call(this); } finally { Game.ov = o; } };
  Touch.layout = function () { lay.call(this); if (!DTF.on) return; const pause = this.btns.find(b => b.id === 'pause'), u = this.unit(), s = clamp(68 * u * clamp(num(Save.s.btnSize, 1), 0.7, 1.4), 50, 112), m = Math.max(10, 12 * u), B = [pause].filter(Boolean), L = !!Save.s.lefty, add = (id, act, label, cx, cy, z, o) => { const X = L ? W - cx : cx; B.push(Object.assign({ id, act, label, x: X - z / 2, y: cy - z / 2, s: z, cx: X, cy }, o || {})); }; const rx = W - m - s / 2, ry = H - m - s / 2; add('f1', 'interact', 'JAB', rx, ry, s, { big: true }); add('f2', 'use', 'HEAVY', rx, ry - s - m, s * 0.9); add('f3', 'crouch', 'BLOCK', rx - s - m, ry, s * 0.9); add('f4', 'jump', 'DODGE', rx - s - m, ry - s - m, s * 0.82); this.btns = B; }; void dr;
})();
/* a face in a box, whichever graphics are on */
function dtFace(ctx, c, x, y, w, h, o) { if (R3.portrait(ctx, c, x, y, w, h, o)) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(w / 46, w / 46); ctx.rotate(Math.PI / 2); PodScene.prototype.drawMe.call({ st: { fac: o && o.F } }, ctx, 0, 0, 0, PodScene.prototype.lookOf(c.cid), 0); ctx.restore(); }
function dtSize(c) { if (!c) return ''; const s = c.str >= 5 ? 'Very strong' : c.str === 4 ? 'Strong' : c.str === 3 ? 'Average build' : c.str === 2 ? 'Not strong' : 'Frail', q = c.spd >= 5 ? ', very quick' : c.spd === 4 ? ', quick' : c.spd <= 1 ? ', slow' : ''; return s + q + '.'; }
