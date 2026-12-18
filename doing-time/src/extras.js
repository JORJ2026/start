/* ==========================================================================
   THE BREAKOUT (day 120), TRUSTEE STATUS, THE ROADSIDE TRASH CREW and
   THE HOOCH RECIPE BOOK (100 recipes). Produced by Jack Orville Rose Jr
   ========================================================================== */
Object.assign(FUN_FEATS, {
  law_out: { n: 'Paper Beats Rock', d: 'Get out by winning in court.' }, escape: { n: 'The Great Escape (Yours)', d: 'Break out and make it.' }, trusty: { n: 'Trusted With Scissors', d: 'Become a trustee.' },
  trash: { n: 'Highway Hero', d: 'Work ten roadside trash shifts.' }, hooch100: { n: 'Sommelier of the Tier', d: 'Know twenty-five hooch recipes.' }
});
DT.jailFeats.push('law_out', 'escape', 'trusty', 'trash', 'hooch100');
const HB_BASES = ['Orange', 'Apple', 'Grape', 'Peach', 'Pineapple', 'Cherry', 'Mixed Berry', 'Fruit Cocktail', 'Lemon', 'Cranberry', 'Raisin', 'Pear', 'Plum', 'Banana', 'Tomato', 'Ketchup', 'Honey Bun', 'Maple', 'Ginger', 'Root Beer'];
const HB_JOKES = ['Tastes like a sunrise that lost a fight.', 'The bag puffs up like a proud pigeon.', 'Smells like grapes that have seen things.', 'Sweet, then sour, then a long hallway of regret.', 'Pineapple was a bold choice, and the bag knows it.', 'Cherry, cough syrup and confidence.', 'Berries, hope and a rubber glove.', 'A can of fruit cocktail, reborn.', 'Lemon says "ow" for you.', 'Tart enough to file a complaint.', 'Raisins that were once grapes and are now the boss.', 'Pear-fect. Do not tell anyone you said that.', 'Plum, a word that is funnier every day.', 'The banana has been mashed into silence.', 'Tomato. Do not ask. It is a legal recipe.', 'Ketchup. Please. Go away. It works though.', 'Honey bun, bread heel and a prayer.', 'Maple, the one the guards almost like.', 'Ginger gives it a kick. The kick has a lawyer.', 'Root beer, which is somehow the worst idea and the best.'];
const HB_STYLES = [
  { n: 'Sunday {b}', h: 72, v: 3, c: 1, x: 'two cups of juice, a sugar packet, a bread heel, and warm water from the sink' },
  { n: '{b} Back-Tier', h: 168, v: 5, c: 2, x: 'the same, plus a ketchup packet for "color" and a sock to strain it, a clean one, mostly' },
  { n: 'Lights-Out {b}', h: 336, v: 8, c: 3, x: 'a double batch hidden behind the toilet, in a bag inside a bag inside a bag' },
  { n: "The Warden's {b} Mistake", h: 720, v: 13, c: 4, x: 'a month of patience, a towel to keep it warm, and the nerve to open it' },
  { n: "Grandpa's {b} Reserve", h: 1440, v: 22, c: 5, x: 'ninety days, a locker nobody checks, and a promise you will not tell your mother' }
];
const HB_PUNORD = {};
const HB_RECIPES = []; for (let s = 0; s < HB_STYLES.length; s++) for (let b = 0; b < HB_BASES.length; b++) { const S = HB_STYLES[s], B = HB_BASES[b]; HB_RECIPES.push({ i: HB_RECIPES.length, n: S.n.replace('{b}', B), h: S.h, v: S.v + (b % 4), c: S.c, s, b, t: B.toLowerCase() + ', ' + S.x + '. ' + HB_JOKES[b] }); }
(function () {
  const P = PodScene.prototype, R = Math.random, cl = v => clamp(v, 0, 100), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const log = (st, t, d) => { const y = st.year; y.log.push({ d: d || y.cur, t }); if (y.log.length > 500) y.log.splice(0, y.log.length - 500); };
  const LL = st => st.year && st.year.law;
  const ESC = LAW_ESCAPES;
  const room = st => 6 + (st.hole2 ? 4 : 0);

  /* ---------- the breakout: four months in, someone comes to you ---------- */
  const BO_STAGES = [
    { t: 'Stage one: out of the cell. The door "forgets" to lock. Your cellie coughs a signal. It is the cough of a man who has never been to a play.', a: [['Sneak out low and slow', 0.05], ['Trust the "distraction" in the next cell', 0]] },
    { t: 'Stage two: the hard part. It is time to do the {n}. The plan says one thing. Your heart says a rhyming thing.', a: [['Follow the plan exactly', 0.05], ['Improvise. Confidently', null]] },
    { t: 'Stage three: outside! There is grass, and a dog, and a surprising amount of sky. Somewhere, a siren is warming up.', a: [['Run toward the lights', 0], ['Hide in the bushes until morning', 0.04]] }
  ];
  function boStart(st, d) {
    const l = LL(st), e = pick(ESC), who = pick(DT_CAST); l.bo = { id: ESC.indexOf(e), who: who.short, state: 'wait', night: 0, ready: 0, did: {} }; return { e, who };
  }
  P.boBrief = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, { e, who } = boStart(st, d);
    log(st, who + ' pulled you aside about a breakout.', d);
    Game.push(podMenu('Psst. Over here.', [
      { label: 'I am in', sub: 'Tonight is not the night. The night is a week away. You prepare.', act: () => { Game.pop(); l.bo.state = 'joined'; l.bo.night = d + 7; log(st, 'Joined the breakout: the ' + e[0] + '.', d); Game.note('"Good. Seven days. Gather supplies, scout the route, bribe somebody. Look natural. You do not look natural."', 8); } },
      { label: 'No thanks, I have a whole thing going on', sub: 'The plan happens without you. Probably.', act: () => { Game.pop(); l.bo.state = 'declined'; Game.note('"Your loss, pal. Do not come asking for a ride."', 5); } },
      { label: 'Tell an officer', sub: 'Ten days of good time. The tier will know. Tiers always know.', act: () => { Game.pop(); l.bo.state = 'snitched'; y.good += 10; st.respect = num(st.respect) - 15; st.mood = cl(st.mood - 8); log(st, 'Told an officer about the breakout. +10 days good time. The tier is not talking to you.', d); Game.note('The officer shakes your hand with two fingers. +10 days of good time. Nobody will share a table with you for a week.', 8); } }
    ], { w: 680, vis: 6, text: who + ' sidles up, looking at a wall like it is a menu. "I am doing the ' + e[0] + ' (' + e[1] + '). ' + e[2] + ' I need one more guy. You in?"' }));
  };
  const readyOdds = l => Math.min(0.95, 0.5 + 0.06 * l.bo.ready);
  P.boPrep = function () {
    const st = this.st, y = st.year, l = y.law, b = l.bo, d = podClock(st).day, e = ESC[b.id], step = (k, label, sub, cost, hrs, ok) => ({ label, sub, right: b.did[k + d] ? 'DONE TODAY' : cost || '', dis: b.did[k + d] ? 'Once a day. You are not THAT sneaky.' : ok === false ? 'You cannot afford it.' : false, act: () => { b.did[k + d] = 1; st.t += hrs || 0; b.ready = Math.min(6, b.ready + 1); Snd.sfx('pickup'); Game.pop(); this.boPrep(); } });
    Game.push(podMenu('The breakout: ' + e[0], () => [
      step('sup', 'Gather supplies', 'Three soups of "supplies". Nobody asks what for.', '3 soups', 30, podN(st.inv, 'ramen') >= 3 ? true : false),
      step('sco', 'Scout the route', 'Walk past the same door four times and look at the ceiling.', '90 minutes', 90),
      step('bri', 'Bribe a guard', 'Fifteen dollars to someone who "was not looking anyway".', '$15', 10, st.books >= 15 ? true : false),
      step('nch', 'Practice your nonchalant face', 'You practice looking bored. You look like a man holding a secret in his mouth.', '30 minutes', 30),
      step('pln', 'Go over the plan one more time', e[2], '', 20),
      { label: 'Readiness: ' + b.ready + ' of 6', sub: 'Odds of each stage tonight: about ' + Math.round(readyOdds(l) * 100) + ' percent. Night is on day ' + b.night + '.', act: () => {} }
    ].map(r => { if (r.label === 'Gather supplies' && !r.dis) { const a = r.act; r.act = () => { podAdd(st.inv, 'ramen', -3); a(); }; } if (r.label === 'Bribe a guard' && !r.dis) { const a = r.act; r.act = () => { st.books -= 15; if (R() < 0.15) { st.heat = clamp(num(st.heat) + 12, 0, 100); Fun.pop('The guard took the money and laughed. Heat +12'); } a(); }; } return r; }), { w: 700, vis: 8, text: 'The ' + e[0] + ' (' + e[1] + '): ' + e[2] }));
  };
  P.boNight = function (auto) {
    const st = this.st, y = st.year, l = y.law, b = l.bo, d = podClock(st).day, e = ESC[b.id]; b.state = 'done';
    const fin = (win) => {
      if (win) { y.escaped = 1; l.out = d + 1; Fun.feat('escape'); log(st, 'YOU ESCAPED. The ' + e[0] + ' worked.', d); st.mood = 100; Snd.sfx('chime'); }
      else { y.term = num(y.term, 365) + 45; y.lost += 15; st.mood = cl(st.mood - 25); st.respect = num(st.respect) + 2; log(st, 'Caught during the breakout. 45 days added.', d); Snd.sfx('deny'); }
    };
    if (auto) { let ok = true; for (let i = 0; i < 3; i++) if (R() > readyOdds(l) - 0.06) ok = false; fin(ok); return; }
    const stage = i => {
      if (i === 3) { fin(true); Game.push(podMenu('YOU WIN', [{ label: 'Walk away from the building, slowly, with your head up', act: () => Game.pop() }], { w: 660, text: 'You made it out. There is a bus stop. There is a bench. It is the best bench in the world. Your own version of the ' + e[0] + ' (' + e[1] + ') is now a story the tier tells for years, and you win the game. A judge somewhere is furious about the paperwork. Produced by Jack Orville Rose Jr.' })); return; }
      const S = BO_STAGES[i];
      Game.push(podMenu('Breakout night, stage ' + (i + 1) + ' of 3', S.a.map(a => ({ label: a[0], sub: a[1] === null ? 'Could be genius. Could be a disaster.' : a[1] > 0 ? 'Safer.' : 'Neutral.', act: () => {
        Game.pop(); const dd = a[1] === null ? (R() < 0.5 ? 0.14 : -0.16) : a[1], p = Math.max(0.1, Math.min(0.95, readyOdds(l) + dd));
        if (R() < p) { Snd.sfx('pickup'); stage(i + 1); } else { fin(false); Game.push(podMenu('CAUGHT', [{ label: 'Walk back, with a blanket', act: () => Game.pop() }], { w: 620, text: pick(['A flashlight finds you. "Nice try," says the officer, kindly.', 'The siren goes. The siren is very proud of itself.', 'Your cellie sold you out for a honey bun.', 'You trip on something. It is the same something every time.']) + ' Caught. 45 days added, 15 good days lost. Your cellie says "I told you to practice the face."' })); }
      } })), { w: 680, vis: 6, text: S.t.replace('{n}', e[0]) + '  (Readiness ' + b.ready + '. Stage odds about ' + Math.round(readyOdds(l) * 100) + '%.)' }));
    };
    stage(0);
  };

  /* ---------- trustee ---------- */
  P.trusteeMenu = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, t = l.tr = l.tr || { s: 'none', day: 0, retry: 0, f0: 0 };
    const shifts = y.job ? num(y.job.shifts) : 0, okClean = y.clean >= 45, okJob = shifts >= 15, okWait = num(t.retry) <= d;
    Game.push(podMenu('Trustee status', [
      { label: t.s === 'trusty' ? 'You ARE a trustee' : t.s === 'pending' ? 'Review on day ' + t.day : 'Apply to be a trustee', sub: t.s === 'trusty' ? 'Two dollars a day, extra good time, and the keys to the supply closet (just the closet).' : t.s === 'pending' ? 'The committee meets. It has four members and one stapler.' : 'The committee asks if you can be trusted. You say "yes" in your most trustworthy voice.',
        right: t.s === 'trusty' ? 'TRUSTY' : '', dis: t.s === 'trusty' || t.s === 'pending' ? false : !okClean ? 'Needs 45 clean days (you have ' + y.clean + ').' : !okJob ? 'Needs 15 job shifts (you have ' + shifts + ').' : !okWait ? 'They said no. Try again on day ' + t.retry + '.' : false,
        act: () => { if (t.s === 'none' || t.s === 'denied') { t.s = 'pending'; t.day = d + 7; log(st, 'Applied for trustee status.'); Game.pop(); Game.note('Application filed. The committee reviews it on ' + Year.fmt(y, t.day, true) + '. Wear a clean shirt, if you own one.', 6); } } },
      { head: 'WHAT IT TAKES' }, { label: '45 days without a ticket', right: okClean ? 'OK' : y.clean + '/45', act: () => {} }, { label: '15 shifts at a job', right: okJob ? 'OK' : shifts + '/15', act: () => {} },
      { head: 'WHAT YOU GET' }, { label: '$2 a day on your books, and more good time', sub: 'One extra day of good time every eight days. A trustee also gets first pick on the trash crew.', act: () => {} },
      { label: 'What you lose it for', sub: 'Any fight. The committee has a very short list and you are on the front of it.', act: () => {} }
    ], { w: 660, vis: 9, text: 'A trustee is an inmate the staff trusts to carry the keys to nothing important. It is an honor. They have a certificate and a binder.' }));
  };
  P.trusteeReview = function (auto) {
    const st = this.st, y = st.year, t = LL(st).tr, d = podClock(st).day, p = Math.min(0.9, 0.5 + y.clean / 300 + (y.job ? 0.05 : 0)), win = R() < p;
    if (win) { t.s = 'trusty'; t.f0 = num(y.stats.fights); t.since = d; Fun.feat('trusty'); log(st, 'Made trustee.', d); st.mood = cl(st.mood + 15); }
    else { t.s = 'denied'; t.retry = d + 21; log(st, 'Trustee committee said no. Try again in three weeks.', d); st.mood = cl(st.mood - 6); }
    if (!auto) Game.push(podMenu('The trustee committee', [{ label: win ? 'Accept the certificate' : 'Leave, with your head high and your hands empty', act: () => Game.pop() }], { w: 600, text: win ? 'The chairman hands you a certificate and a pen that works. "Do not lose either." You hold the pen like a trophy.' : 'The chairman says "not yet" in the tone of a man who has said it to many. Try again in three weeks.' }));
  };

  /* ---------- the roadside trash crew ---------- */
  const FINDS = [['A shoe. Just one. You wonder about the other.', 'm1'], ['A tire. A WHOLE tire. The crew cheers.', 'm2'], ['A wallet with $9 and a note: "KEEP IT". You turn it in. +1 good day.', 'm3 g1'], ['A toddler waves at you from a car. You wave back like the Queen.', 'm5'], ['A dollar blown against a fence. Lucky.', 'b1 m1'], ['A nice hat. The supervisor says no. You say yes with your face.', 'm1'], ['A snake. The whole crew becomes very polite to it.', 'm-1'], ['A mattress. On the highway. Do not ask.', 'm1'], ['A sandwich in a bag. Nobody eats it. Everybody looks at it.', 'm1'], ['A sunburn. Bring a hat next time.', 'h-2'], ['A kind man hands out lemonade over the fence. Best day of the month.', 'm6 h1'], ['A single flip-flop with a dolphin on it. Your new friend.', 'm2'], ['A chicken. It escapes. It is better at it than most.', 'm3'], ['An hour of air, trees and not hearing "COUNT".', 'm4 h1']];
  P.crewMenu = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day; l.cr = l.cr || { on: 0, n: 0 };
    Game.push(podMenu('Roadside trash crew', [
      { label: l.cr.on ? 'You are on the crew. Quit?' : 'Sign up for the crew', sub: l.cr.on ? 'Quit and stay home with the TV and the count.' : 'Two mornings a week. Orange vest. Grabber stick. State sunshine. $1 a shift and a bag lunch.', right: l.cr.on ? 'ON' : '', dis: !l.cr.on && d < 8 ? 'You have to be here a week first, and know where the bathroom is.' : false, act: () => { l.cr.on = l.cr.on ? 0 : 1; log(st, l.cr.on ? 'Signed up for the roadside trash crew.' : 'Quit the roadside trash crew.'); Game.pop(); this.crewMenu(); } },
      { label: 'Shifts worked: ' + l.cr.n, sub: 'Ten shifts earns the Highway Hero badge. A trustee also earns an extra day of good time every third shift.', act: () => {} }
    ], { w: 640, vis: 6, text: 'Out of the building! You wear an orange vest and carry a stick with a claw. A man in a truck waves at you like you are the parade.' }));
  };

  /* ---------- the hooch recipe book ---------- */
  function know(st) { const l = LL(st); if (!l.rk) { l.rk = []; const pool = HB_RECIPES.filter(r => r.s === 0).sort(() => R() - 0.5).slice(0, 6); for (const r of pool) l.rk.push(r.i); } return l.rk; }
  P.hoochBook = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, rk = know(st); st.recs = st.recs || []; const age = b => (st.t - b.t0) / 60;
    Game.push(podMenu('Hooch recipe book', () => {
      const r = [], full = (st.brews || []).length + st.recs.length >= room(st);
      r.push({ head: 'IN THE LOCKER  ' + ((st.brews || []).length + st.recs.length) + ' OF ' + room(st) });
      if (!st.recs.length) r.push({ label: 'No recipe batches going', sub: 'Start one below. They keep going while you do time.', act: () => {} });
      for (const b of st.recs.slice()) { const rc = HB_RECIPES[b.r], ready = age(b) >= rc.h; r.push({ label: rc.n, sub: ready ? 'Ready. Sell it to the tier for ' + rc.v + ' soups or drink it.' : 'Ready in about ' + Math.max(1, Math.ceil((rc.h - age(b)) / 24)) + ' day(s).', right: ready ? 'READY' : '', dis: ready ? false : 'Not ready yet.', act: () => { st.recs.splice(st.recs.indexOf(b), 1); podAdd(st.inv, 'ramen', rc.v); Snd.sfx('chime'); Game.note(rc.n + ' sold: +' + rc.v + ' soups.', 3); Game.pop(); this.hoochBook(); } }); if (ready) r.push({ label: '    Drink it instead', sub: 'Big mood. Rough morning.', act: () => { st.recs.splice(st.recs.indexOf(b), 1); st.mood = cl(st.mood + 8 + rc.s * 3); st.health = cl(num(st.health, 100) - 3 - rc.s); st.hang = d + 1; Snd.sfx('chime'); Game.note('You drink the ' + rc.n + '. It tastes like victory and a little like a lunchbox.', 5); Game.pop(); this.hoochBook(); } }); }
      r.push({ head: 'RECIPES YOU KNOW  ' + rk.length + ' OF 100' });
      r.push({ label: 'Ask around for a recipe', sub: 'Costs one soup. Somebody on the tier always has a cousin with a method.', dis: d === num(l.askDay) ? 'Once a day. Everyone is tired of your questions.' : podN(st.inv, 'ramen') < 1 ? 'You need a soup.' : rk.length >= 100 ? 'You know them all. You are the tier\'s sommelier.' : false, act: () => { l.askDay = d; podAdd(st.inv, 'ramen', -1); const un = HB_RECIPES.filter(x => !rk.includes(x.i)), nw = pick(un.filter(x => x.s <= 1 + Math.floor(d / 60)).length ? un.filter(x => x.s <= 1 + Math.floor(d / 60)) : un); rk.push(nw.i); if (rk.length >= 25) Fun.feat('hooch100'); Game.note('A man leans in: "The ' + nw.n + '. Never write it down." You write it down.', 6); Game.pop(); this.hoochBook(); } });
      for (const x of HB_RECIPES) if (rk.includes(x.i)) { const ok = podN(st.inv, 'ramen') >= x.c; r.push({ label: x.n, sub: x.c + ' soups. Ready in ' + (x.h >= 48 ? Math.round(x.h / 24) + ' days' : x.h + ' hours') + '. Sells for about ' + x.v + '. ' + x.t, right: ok && !full ? 'START' : '', dis: full ? 'The locker is full.' : !ok ? 'You need ' + x.c + ' soups.' : false, act: () => { podAdd(st.inv, 'ramen', -x.c); st.recs.push({ r: x.i, t0: st.t }); Snd.sfx('box'); if (R() < 0.07) { st.heat = clamp(num(st.heat) + 5, 0, 100); Fun.pop('An officer slowed down outside your cell. Heat +5'); } Game.note('The ' + x.n + ' goes to the back of the locker.', 4); Game.pop(); this.hoochBook(); } }); }
      return r;
    }, { w: 780, vis: 11, text: 'A hundred recipes, five grades, twenty flavors. You start with a handful. The rest you learn from people who swear they did not tell you.' }));
  };

  /* ---------- the case menu gets the new doors ---------- */
  const lc = P.lawCase;
  P.lawCase = function () {
    lc.call(this); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!m || !m.rows) return;
    dtAddRows(m, r => { const l = LL(st), b = l.bo, t = l.tr || { s: 'none' }, add = [];
      if (b && b.state === 'joined') add.push({ label: 'The breakout: ' + ESC[b.id][0], sub: 'Night is on day ' + b.night + '. Readiness ' + b.ready + ' of 6.', right: 'PLAN', act: () => { Game.pop(); this.boPrep(); } });
      add.push({ label: 'Trustee status', sub: t.s === 'trusty' ? 'You are a trustee.' : t.s === 'pending' ? 'Review on day ' + t.day + '.' : 'Earn the keys to a closet.', right: t.s === 'trusty' ? 'TRUSTY' : '', act: () => { Game.pop(); this.trusteeMenu(); } });
      add.push({ label: 'Roadside trash crew', sub: l.cr && l.cr.on ? 'You are on the crew (' + l.cr.n + ' shifts).' : 'Sign up for the sunshine.', act: () => { Game.pop(); this.crewMenu(); } });
      add.push({ label: 'Hooch recipe book', sub: know(st).length + ' of 100 recipes known.', act: () => { Game.pop(); this.hoochBook(); } });
      return r.concat(add); });
  };

  /* ---------- the calendar: events, daily ---------- */
  const de = P.dueEvent;
  P.dueEvent = function (d) {
    const ev = de.call(this, d); if (ev) return ev; const st = this.st, l = LL(st); if (!l) return null;
    if (!l.bo && d >= 120 && Year.relDay(st.year) > d + 12) return 'breakout';
    if (l.bo && l.bo.state === 'joined' && d >= l.bo.night) return 'bonight';
    if (l.tr && l.tr.s === 'pending' && d >= l.tr.day) return 'trustee';
    return null;
  };
  const ae = P.autoEvent;
  P.autoEvent = function (ev, d) {
    if (ev === 'breakout') { boStart(this.st, d); LL(this.st).bo.state = 'declined'; log(this.st, 'A man mentioned a breakout. You were busy serving your time.', d); return; }
    if (ev === 'bonight') return this.boNight(true); if (ev === 'trustee') return this.trusteeReview(true); return ae.call(this, ev, d);
  };
  const ne = P.nextEvents;
  P.nextEvents = function (d) { const r = ne.call(this, d), l = LL(this.st); if (l && l.tr && l.tr.s === 'pending') r.push([l.tr.day, 'Trustee review']); if (l && l.bo && l.bo.state === 'joined') r.push([l.bo.night, 'The breakout']); return r.filter(e => e[0] >= d).sort((a, b) => a[0] - b[0]); };
  const up = P.update;
  P.update = function (dt) {
    up.call(this, dt); const st = this.st; if (Game.scene !== this || !LL(st)) return; const l = LL(st), ck = podClock(st), ph = this.phase();
    if (Game.ov.length || st.seg || st.inf || st.me.t > 6 || ph.id !== 'open' || ck.m < 600 || (this.curVisit && this.curVisit())) return;
    const ev = this.dueEvent(ck.day);
    if (ev === 'breakout') this.boBrief(); else if (ev === 'bonight') this.boNight(false); else if (ev === 'trustee') this.trusteeReview(false);
  };
  /* a pun every morning, in a different order every sentence */
  const punFor = (y, d) => { const l = y.law; if (!l.ps) l.ps = 1 + Math.floor(R() * 1e6); if (!HB_PUNORD[l.ps]) { const r = Art.rng(l.ps), a = LAW_PUNS.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } HB_PUNORD[l.ps] = a; } return LAW_PUNS[HB_PUNORD[l.ps][(d - 2 + 100000) % LAW_PUNS.length]]; };
  const ym = P.yearMorning;
  P.yearMorning = function (d, quiet) {
    ym.call(this, d, quiet); const st = this.st, l = LL(st); if (!l || quiet || d < 2 || l.pd === d || Game.ov.length || Game.scene !== this) return; l.pd = d;
    Game.push(podMenu('Morning pun  -  day ' + d, [{ label: 'Groan', sub: 'Then get on with your day.', act: () => Game.pop() }], { w: 660, text: punFor(st.year, d) }));
  };
  /* every dawn: trustee pay, the trash crew, the locker */
  const led = P.yearLedger;
  P.yearLedger = function (d) {
    led.call(this, d); const st = this.st, y = st.year, l = y.law; if (!l) return; const note = (t) => { if (!this._skip && Game.scene === this) Game.note(t, 5); };
    const t = l.tr; if (t && t.s === 'trusty') { st.books += 2; st.mood = cl(st.mood + 1); if ((d - num(t.since)) % 8 === 7) y.good += 1; if (num(y.stats.fights) > num(t.f0)) { t.s = 'denied'; t.retry = d + 28; log(st, 'Lost trustee status after a fight. The certificate went back in the binder.', d); note('You lost trustee status. The committee is "disappointed, not surprised".'); } }
    const c = l.cr; if (c && c.on && (d % 7 === 2 || d % 7 === 4)) { c.n++; const f = pick(FINDS); st.books += 1; for (const tk of f[1].split(' ')) { const k = tk[0], v = parseFloat(tk.slice(1)); if (k === 'm') st.mood = cl(st.mood + v); else if (k === 'h') st.health = cl(num(st.health, 100) + v); else if (k === 'b') st.books += v; else if (k === 'g') y.good += v; }
      if (t && t.s === 'trusty' && c.n % 3 === 0) y.good += 1; log(st, 'Trash crew: ' + f[0], d); if (c.n >= 10) Fun.feat('trash'); }
  };
})();
