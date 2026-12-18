/* ==========================================================================
   THE LAW - DoingTime's charges, judge, lawyers, law library, motions, hearings,
   and the Inmate Handbook (a hundred rules of jail, played for laughs).
   A random charge is drawn from the hundred real-statute oddities in lawdata.js.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
const LAW = LAW_CHARGES.map((c, i) => ({ i, jur: c[0], t: c[1], max: c[2], cite: c[3], fl: c[4], note: c[5] }));
const LAW_CATS = { INTAKE: 'Intake', COUNT: 'Counts and schedule', MONEY: 'Money and the commissary', MAIL: 'Mail and phones', LEGAL: 'Legal stuff', HEALTH: 'Health', FOOD: 'Food', DISC: 'Discipline and searches', FACILITY: 'The building', PEOPLE: 'People' };
const LAW_JUDGES = ['Judge Beatrice Holloway-Pym', 'Judge Rufus T. Calloway', 'Judge Maxine Obuya-Bell', 'Judge Walter "Gavel" Pruitt', 'Judge Dolores Finch', 'Judge Harold Bumble, who has "seen it all, twice"', 'Judge Tamsin Okoro, who is also on the phone', 'Judge Gus Mendelbaum, here until his lunch'];
const LAW_LAWYERS = [
  { n: 'Dale Pruitt, public defender', s: 1, q: 'Dale has 212 other clients, and one of them is also named Dale. He is fairly sure you are not him.' },
  { n: 'Priya Venkataraman, public defender', s: 3, q: 'Priya arrives with a coffee, a banana and a folder labelled "YOU". She is awake. This is a good start.' },
  { n: 'Morty Glass, public defender', s: 2, q: 'Morty wears a tie with a sandwich on it. He says it is "just a regular tie".' },
  { n: 'Odessa Quinn, public defender', s: 4, q: 'Odessa reads the whole file in front of you. She says "huh" four times, which she says is a legal strategy.' },
  { n: 'Ferris Plunkett, public defender', s: 2, q: 'Ferris is mostly sure about the law. He is mostly sure about a lot of things.' },
  { n: 'Gloria Banerjee, public defender', s: 5, q: 'Gloria has never lost a case about stamps. She says it quietly, like a prayer.' }
];
const LAW_PRIVATE = { n: 'Dexter Hollis-Smythe, Esq. (private)', s: 5, q: 'Dexter has a pen that costs more than your bail. He clicks it. The click is billable.' };
const LAW_GENERIC = [
  ['They never gave you a speedy trial. Your case has been sitting longer than the fruit bowl in the clerk\'s office.', 'speedy trial'],
  ['The rule of lenity: if a law is unclear, it goes to the defendant. This law reads like a hostage note.', 'lenity'],
  ['Void for vagueness. The statute defines the crime using four words nobody can define, including "the".', 'vagueness'],
  ['No mens rea. They have to prove you meant it. You did not mean it. You did not even mean the stamp.', 'no intent'],
  ['Wrong venue. The crime happened in one county and they charged you in the one with the better parking.', 'venue'],
  ['Defective paperwork. Your charge sheet is signed "Dave" and has a coffee ring on the date.', 'bad paperwork'],
  ['Your lawyer slept through the preliminary hearing. Technically that is an issue. The snoring is in the transcript.', 'sleeping counsel'],
  ['Statute of limitations. You count the years on your fingers, then on a second pair of fingers. It is close.', 'limitations'],
  ['Excessive punishment. The Eighth Amendment frowns at this. It frowns in a very dignified way.', 'excessive sentence'],
  ['Lesser included offense. They could have charged you with something smaller and less embarrassing, and chose not to.', 'lesser offense'],
  ['Entrapment. The sting was run by a man in a fake moustache who offered you the thing four times.', 'entrapment'],
  ['Preemption. A bigger law says the smaller law is not the boss of you. You like this a lot.', 'preemption'],
  ['Jurisdiction. The arresting officer was 20 feet over the line. He was also on his lunch break, in uniform, at a fair.', 'jurisdiction'],
  ['First Amendment. You have the right to say a thing, and also to do a thing that looks a lot like saying it.', 'free speech'],
  ['Selective prosecution. Of 400 people who did this, they picked you. The other 399 had better hats.', 'selective prosecution'],
  ['Clerical error. The file says you were arrested on a day that does not exist. Wednesday the 32nd.', 'clerical error']
];
const LAW_SLIPS = ['The library will "get back to you".', 'The librarian takes your slip and files it under "later".', 'The slip goes into a box. The box goes into another box.'];

(function () {
  const P = PodScene.prototype, R = Math.random, cl = v => clamp(v, 0, 100), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const log = (st, t, d) => { const y = st.year; y.log.push({ d: d || y.cur, t }); if (y.log.length > 500) y.log.splice(0, y.log.length - 500); };
  const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
  const days = n => n + (n === 1 ? ' day' : ' days');
  const termText = n => n >= 36500 ? 'life' : n >= 365 && n % 365 === 0 ? (n / 365) + (n === 365 ? ' year' : ' years') : n >= 60 ? Math.round(n / 30) + ' months' : days(n);
  const L = st => st.year && st.year.law;

  /* the hundred in here with you are each in for one of the hundred charges, the way it should be */
  for (let i = 0; i < DT_CAST.length; i++) { const c = DT_CAST[i]; c.crime = lc(LAW[i % LAW.length].t); if (SURVIVORS[c.cid]) SURVIVORS[c.cid].bio = 'In for ' + c.crime + '. "' + c.quote + '"'; }

  /* ---------- the year runs on the term you were given ---------- */
  Year.relDay = function (y) {
    let r = (y.term || 365) + 1 - y.good + y.lost; if (y.law && y.law.out) r = Math.min(r, y.law.out); if (y.parole.state === 'granted') r = Math.min(r, y.parole.date); return Math.max(2, r);
  };
  const fx = (st, s, d, quiet) => {
    const y = st.year; for (const t of s.split(' ')) { if (!t) continue; const k = t[0], v = parseFloat(t.slice(1)); if (!v) continue;
      if (k === 'm') st.mood = cl(st.mood + v); else if (k === 'b') st.books = Math.max(0, st.books + v); else if (k === 'h') st.health = cl(num(st.health, 100) + v); else if (k === 'g') y.good += v; else if (k === 'l') y.lost += v; else if (k === 'r') st.respect = num(st.respect) + v; }
  };
  function ensure(st) {
    const y = st.year; if (!y || y.law) return; const c = LAW[Math.floor(R() * LAW.length)];
    y.law = { c: c.i, fin: [], slip: 0, auto: 0, hearing: null, cool: {}, deal: 0, out: 0, lv: 0, lvDay: 0, ret: 0, free: 0, seen: {}, fam: 0, arr: 1, judge: LAW_JUDGES[0], lawyer: LAW_LAWYERS[1], plea: '', won: 0 };
    y.term = num(y.term) || 365; y.lawOld = 1;
  }
  const fr = P.fresh;
  P.fresh = function (p) {
    const st = fr.call(this, p), y = st.year; if (!y || y.law) return st;
    const c = LAW[Math.floor(R() * LAW.length)], term = c.max >= 365 ? 365 : Math.max(30, Math.round(c.max * (0.6 + 0.4 * R())));
    y.term = term; y.parole.day = Math.max(8, Math.round(term / 2));
    y.law = { c: c.i, fin: [], slip: 0, auto: 0, hearing: null, cool: {}, deal: 0, out: 0, lv: 0, lvDay: ri(3, 5), ret: 0, free: 0, seen: {}, fam: 0, arr: 0, judge: pick(LAW_JUDGES), lawyer: pick(LAW_LAWYERS), plea: '', won: 0 };
    y.log[0] = { d: 1, t: 'Charged with ' + lc(c.t) + '. Sentenced to ' + termText(term) + '. Booked into County for intake.' };
    for (const r of LAW_RULES) if (r[1] === 'o') { y.law.seen[r[2]] = 1; fx(st, r[5], 1); y.log.push({ d: 1, t: 'Intake: ' + r[2] + '. ' + r[3] }); }
    this.yearRelease(st); return st;
  };
  const wl = (y) => { const c = LAW[y.law.c]; return c; };

  /* ---------- the arraignment ---------- */
  P.lawArraign = function () {
    const st = this.st, y = st.year, l = y.law, c = wl(y); l.arr = 1;
    const spk = [
      '"The defendant is charged with ' + lc(c.t) + '. Does the defendant understand that this is a real thing a real person wrote down?"',
      '"Ah. ' + c.t + '. I have not had one of these since I was a clerk. Bailiff, find me the book."',
      '"The people say you did it. I say I would like to be at lunch. Let us get through this together."'
    ];
    const flag = c.fl.includes('U') ? '\n\nSomething about this charge makes the prosecutor wince.' : c.fl.includes('N') ? '\n\nThe prosecutor looks up the law too, and then looks up the ceiling.' : '';
    const go = (what, txt, f) => () => { Game.pop(); l.plea = what; if (f) f(); Game.note(txt, 7); Snd.sfx('thud'); };
    Game.push(podMenu('Arraignment: The State vs. You', [
      { head: 'THE CHARGE' }, { label: c.t, sub: c.jur + (c.cite ? ', ' + c.cite : '') + '.  Up to ' + termText(c.max) + '.  You are sentenced to ' + termText(y.term) + '.', act: () => {} },
      { head: 'HOW DO YOU PLEAD?' },
      { label: 'Not guilty', sub: 'Gives you time to research the law. This is the plan.', act: go('not guilty', 'Not guilty. The judge writes "OK" on a napkin. Your lawyer is ' + l.lawyer.n + '.') },
      { label: 'Guilty, but with feelings', sub: 'Knocks 10 percent off your term. Closes the dismissal door.', act: go('guilty', 'The judge knocks 10 percent off. The door to dismissal is shut with a small, sad click.', () => { const cut = Math.round(y.term * 0.1); y.term -= cut; l.deal = 1; log(st, 'Pleaded guilty, with feelings. ' + days(cut) + ' off.'); }) },
      { label: 'No contest', sub: 'You say "I will not argue". The judge says "that is the spirit".', act: go('no contest', 'No contest. The judge nods the way a man nods at a small dog.') }
    ], { w: 640, vis: 9, text: l.judge + ' peers over the bench. ' + pick(spk) + flag }));
    log(st, 'Arraigned before ' + l.judge + '. Lawyer: ' + l.lawyer.n + '.');
  };
  const intro = P.intro;
  P.intro = function () { intro.call(this); const st = this.st; if (st.year && st.year.law && !st.year.law.arr) this.lawArraign(); };

  /* ---------- odds ---------- */
  const lawWeight = f => f.w * (f.sh ? 1 : 0.6);
  function odds(st, kind) {
    const y = st.year, l = y.law, c = wl(y); let w = 0, n = l.fin.length; for (const f of l.fin) w += lawWeight(f);
    const lawy = (l.ret ? LAW_PRIVATE : l.lawyer).s * 0.018 + (l.ret ? 0.05 : 0);
    if (kind === 'dismiss') return l.deal ? 0 : Math.min(0.88, 0.02 + w + lawy);
    if (kind === 'reduce') return Math.min(0.85, 0.2 + w * 0.6 + lawy);
    if (kind === 'habeas') return l.deal || n < 3 ? 0 : Math.min(0.6, 0.03 + w * 0.5 + lawy * 0.5);
    if (kind === 'clem') return y.clean < 20 ? 0 : Math.min(0.5, 0.04 + y.clean / 500 + (n >= 6 ? 0.04 : 0));
    return 0;
  }
  const word = p => p <= 0 ? 'Not available' : p < 0.08 ? 'Hopeless' : p < 0.22 ? 'Slim' : p < 0.42 ? 'Fair' : p < 0.65 ? 'Good' : 'Very good';

  /* ---------- the law library ---------- */
  function newFinding(st, src) {
    const y = st.year, l = y.law, c = wl(y), have = new Set(l.fin.map(f => f.id)); let f;
    if (!have.has('stat')) {
      const k = c.fl.includes('U') ? 'u' : c.fl.includes('N') ? 'n' : c.fl.includes('O') ? 'o' : 's';
      const t = 'You find the statute (' + (c.cite || c.jur) + '). The maximum is ' + termText(c.max) + '. ' + (k === 'u' ? 'PLOT TWIST: courts have thrown this law out as unconstitutional. This is your whole case. You do a small dance in the stacks.' : k === 'n' ? 'PLOT TWIST: ' + (c.note || 'it is almost never used') + '. This is a real argument, and a funny one.' : k === 'o' ? 'It is older than the stapler and has not been used since people wore wigs. The judge will have to be told it exists.' : 'It is a perfectly real law. You read it three times and it does not get better.');
      f = { id: 'stat', t, k, w: k === 'u' ? 0.46 : k === 'n' ? 0.3 : k === 'o' ? 0.18 : 0.05, lab: 'The statute' };
    } else {
      const rest = LAW_GENERIC.filter((g, i) => !have.has('g' + i)); if (!rest.length) return null; const g = pick(rest), i = LAW_GENERIC.indexOf(g);
      f = { id: 'g' + i, t: g[0], k: 'g', w: 0.07, lab: g[1] };
    }
    f.sh = 0; f.d = podClock(st).day; if (src) f.t = src + ' ' + f.t; l.fin.push(f); return f;
  }
  P.lawFind = function (src, quiet) {
    const st = this.st, f = newFinding(st, src); if (!f) { if (!quiet) Game.note('You have read every book. You now know more law than the judge, and he knows it.', 5); return null; }
    log(st, 'Law research: ' + f.lab + '.'); Fun.pop('FOUND: ' + f.lab.toUpperCase()); return f;
  };
  P.lawLibrary = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day;
    Game.push(podMenu('The law library', () => {
      const r = [];
      if (!l.slip) r.push({ label: 'Fill out a request slip (a "kite")', sub: 'The library gets back to you in one to three days.', act: () => { l.slip = d + ri(1, 3); Snd.sfx('paper'); Game.note(pick(LAW_SLIPS), 5); Game.pop(); this.lawLibrary(); } });
      else if (d >= l.slip) r.push({ label: 'Go to the law library', sub: 'Two hours with a book that has a chain on it.', act: () => { l.slip = 0; st.t += 120; Game.pop(); this.lawFind(); this.lawLibrary(); } });
      else r.push({ label: 'Your slip is in the box', sub: 'Back on day ' + l.slip + ' (' + Year.fmt(y, l.slip) + ').  Use Do time to wait.', act: () => {} });
      r.push({ label: 'Research on your routine: ' + (l.auto ? 'ON' : 'OFF'), sub: 'On days you skip, you file slips and read, about one finding every few days.', act: () => { l.auto = l.auto ? 0 : 1; } });
      r.push({ head: 'WHAT YOU HAVE FOUND   ' + l.fin.length + ' OF ' + (1 + LAW_GENERIC.length) });
      if (!l.fin.length) r.push({ label: 'Nothing yet.', sub: 'The first slip is the hardest.', act: () => {} });
      for (const f of l.fin) r.push({ label: f.lab, sub: f.t, right: f.sh ? 'LAWYER HAS' : '', act: () => {} });
      return r;
    }, { w: 700, vis: 11, text: 'Charge: ' + wl(y).t + '. You: "I am my own best lawyer." Everyone else: "Yeah, and that is the problem."' }));
  };

  /* ---------- motions and hearings ---------- */
  P.lawMotions = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day;
    const row = (kind, label, sub, fee, need) => {
      const p = odds(st, kind), cool = num(l.cool[kind]) > d, lock = l.hearing || cool || p <= 0 || (need && l.fin.length < need), fe = l.ret || l.free ? 0 : fee;
      return { label, sub: sub + (cool ? '  They said no. Try again after day ' + l.cool[kind] + '.' : '') + (l.hearing ? '  One at a time: a hearing is already set.' : ''), right: lock ? '' : word(p).toUpperCase() + (fe ? '  $' + fe : ''),
        dis: lock ? (p <= 0 && l.deal ? 'The plea deal closed this door.' : need && l.fin.length < need ? 'Needs ' + need + ' findings.' : kind === 'clem' && y.clean < 20 ? 'Needs 20 clean days.' : false) || (cool ? 'Too soon.' : l.hearing ? 'A hearing is already set.' : 'Not available.') : false,
        act: () => { if (st.books < fe) { Snd.sfx('deny'); Fun.pop('You need $' + fe + ' on your books.'); return; } st.books -= fe; l.hearing = { kind, day: d + ri(6, 12) }; log(st, 'Filed ' + ({ dismiss: 'a motion to dismiss', reduce: 'a motion to reduce the sentence', habeas: 'a habeas petition', clem: 'a clemency petition' })[kind] + '. Hearing on day ' + l.hearing.day + '.'); Snd.sfx('paper'); Game.pop(); Game.note('Filed. Hearing on ' + Year.fmt(y, l.hearing.day, true) + '. Do not be late. You are in jail. You will not be.', 6); } };
    };
    Game.push(podMenu('File a motion', () => [
      row('dismiss', 'Motion to dismiss', 'Throw the whole thing out. Needs your best research.', 5, 1),
      row('reduce', 'Reduce the sentence', 'A smaller number with the same words.', 5, 2),
      row('habeas', 'Habeas corpus', 'The big one. Latin for "have the body". It is you. You are the body.', 10, 3),
      row('clem', 'Ask for clemency', 'Beg the governor, politely and in writing.', 0, 0),
      { head: 'OR' },
      { label: 'Take the plea deal', sub: l.lv ? 'The prosecutor offers a quarter off the rest. No more dismissal. No more habeas.' : 'You need to talk to your lawyer first.', right: l.deal ? 'DONE' : '', dis: l.deal ? 'You already did.' : !l.lv ? 'See your lawyer first.' : false,
        act: () => { const cut = Math.round(Math.max(0, y.term - d) * 0.25); y.term -= cut; l.deal = 1; log(st, 'Took the plea deal. ' + days(cut) + ' off, door to dismissal shut.'); Game.pop(); Game.note('You sign. The prosecutor shakes your hand with two fingers. ' + days(cut) + ' off.', 6); } }
    ], { w: 640, vis: 9, text: 'Your lawyer: ' + (l.ret ? LAW_PRIVATE.n : l.lawyer.n) + (l.ret || l.free ? '. Filing is free when a lawyer files it.' : '. You file it yourself: the clerk charges a fee, and a look.') }));
  };
  P.lawHearing = function (auto) {
    const st = this.st, y = st.year, l = y.law, h = l.hearing; if (!h) return; const d = podClock(st).day, p = odds(st, h.kind), win = R() < p; l.hearing = null; l.cool[h.kind] = d + 14;
    const name = ({ dismiss: 'Motion to dismiss', reduce: 'Motion to reduce', habeas: 'Habeas corpus', clem: 'Clemency' })[h.kind];
    let end = '', text;
    if (win) {
      l.won++;
      if (h.kind === 'reduce') { const cut = Math.max(2, Math.round(Math.max(0, y.term - d) * (0.2 + R() * 0.15))); y.term -= cut; end = days(cut) + ' off your sentence.'; text = '"Granted," says the judge, in a voice that suggests it was a toss-up. ' + end; }
      else { l.out = d + 2; end = 'You are going home in two days, once the paperwork finds a pen.'; text = h.kind === 'clem' ? 'The governor pardons you. He also pardons a turkey, and gets the two photos mixed up. ' + end : '"Dismissed," says ' + l.judge + '. Somebody in the back goes "whoa". ' + end; Fun.feat('law_out'); }
      log(st, name + ' granted. ' + end); st.mood = cl(st.mood + 25); Snd.sfx('chime');
    } else {
      text = ({ dismiss: '"Denied," says ' + l.judge + ', who has already looked at the clock.', reduce: '"Denied." The judge says it in Latin to make it sound smarter.', habeas: '"Denied. And the body is ordered to stay where it is."', clem: 'The governor writes "no" on a sticky note. The sticky note is lovely.' })[h.kind] + ' You can try again after day ' + (d + 14) + '.';
      log(st, name + ' denied.'); st.mood = cl(st.mood - 8); Snd.sfx('deny');
    }
    if (!auto) Game.push(podMenu('The hearing: ' + name, [{ label: win ? 'Walk out, taller' : 'Walk out, with dignity', sub: 'Back to the tier.', act: () => Game.pop() }], { w: 600, text: text + '   (Your chances were ' + word(p).toLowerCase() + '.)' }));
  };

  /* ---------- your lawyer ---------- */
  P.lawyerVisit = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, lw = l.ret ? LAW_PRIVATE : l.lawyer; l.lv++; l.lvDay = 0; st.t += 30; log(st, 'Lawyer visit from ' + lw.n + '.', d);
    const done = () => { l.lvDay = d + ri(18, 26); };
    Game.push(podMenu('Attorney room: ' + lw.n, () => [
      { label: 'How is my case?', sub: 'Your lawyer, honestly.', act: () => { const p = Math.max(odds(st, 'dismiss'), 0); Game.note('"Dismissal odds: ' + word(p).toLowerCase() + '. ' + (l.fin.length < 3 ? 'Research more, please. I read slowly and bill quickly.' : l.deal ? 'The deal closed that door.' : 'You are doing real work. I almost wrote it down.') + '"', 8); } },
      { label: 'Hand over your research', sub: l.fin.filter(f => !f.sh).length + ' findings the lawyer has not seen. Shared ones count in full.', dis: l.fin.some(f => !f.sh) ? false : 'Nothing new to hand over.', act: () => { for (const f of l.fin) f.sh = 1; Game.note('"Wait, you found THIS? I will file it. I might even cite you."', 6); } },
      { label: 'File a motion through your lawyer', sub: 'No filing fee.', act: () => { l.free = 1; Game.pop(); done(); this.lawMotions(); } },
      { label: 'Ask about the plea deal', sub: 'A quarter off the rest, and the door to dismissal shuts.', dis: l.deal ? 'Taken.' : false, act: () => { Game.pop(); done(); this.lawMotions(); } },
      { label: l.ret ? 'You have a private lawyer' : 'Hire a private lawyer', sub: 'A retainer of $40. Dexter bills in six-minute chunks and in tears.', right: l.ret ? 'HIRED' : '$40', dis: l.ret ? false : st.books < 40 ? 'You need $40 on your books.' : false, act: () => { if (l.ret) return; st.books -= 40; l.ret = 1; Game.note('"Dexter Hollis-Smythe. Do not talk to anyone, not even your cellie. Especially not your cellie."', 7); log(st, 'Hired a private lawyer.'); } },
      { label: 'Leave', sub: 'The door buzzes. It has never once been on time.', act: () => { l.free = 0; done(); Game.pop(); } }
    ], { w: 660, vis: 8, text: lw.q }));
  };
  P.lawyerAuto = function (d) { const st = this.st, l = st.year.law; l.lv++; l.lvDay = d + ri(18, 26); for (const f of l.fin) f.sh = 1; log(st, 'Lawyer visit: they read your notes and said "huh".', d); };

  /* ---------- your case ---------- */
  P.lawCase = function () {
    const st = this.st, y = st.year, l = y.law, c = wl(y), d = podClock(st).day, lw = l.ret ? LAW_PRIVATE : l.lawyer;
    Game.push(podMenu('Your case', () => [
      { label: c.t, sub: c.jur + (c.cite ? ', ' + c.cite : '') + '.  Max ' + termText(c.max) + '.  You got ' + termText(y.term) + '.  Plea: ' + (l.plea || 'not yet entered') + '.', act: () => {} },
      { label: 'Law library', sub: l.fin.length + ' findings.' + (l.slip ? (d >= l.slip ? '  Your slip is back!' : '  Slip back on day ' + l.slip + '.') : ''), act: () => { Game.pop(); this.lawLibrary(); } },
      { label: 'File a motion', sub: l.hearing ? 'Hearing set for ' + Year.fmt(y, l.hearing.day, true) + '.' : 'Dismiss, reduce, habeas, clemency, or take a plea.', right: l.hearing ? 'DAY ' + l.hearing.day : '', act: () => { Game.pop(); this.lawMotions(); } },
      { label: 'Your lawyer: ' + lw.n, sub: l.lvDay ? 'Next visit around day ' + l.lvDay + '.' : 'Visit pending.', act: () => {} },
      { label: 'Request a lawyer visit', sub: 'Mail a note. They come in two to four days.', dis: l.lvDay && l.lvDay <= d + 4 ? 'Already coming.' : false, act: () => { l.lvDay = d + ri(2, 4); Game.note('You mail a note. The lawyer gets it between a lunch and a nap.', 5); Game.pop(); this.lawCase(); } },
      { label: 'The Inmate Handbook', sub: Object.keys(l.seen).length + ' of 100 rules seen.', act: () => { Game.pop(); this.lawHandbook(); } }
    ], { w: 680, vis: 8, text: 'Judge: ' + l.judge + '.  Day ' + d + ' of ' + (Year.relDay(y) - 1) + '.' + (l.out ? '  Dismissed. Going home on day ' + l.out + '.' : '') }));
  };

  /* ---------- the Inmate Handbook: the hundred rules ---------- */
  P.lawHandbook = function () {
    const st = this.st, l = st.year.law;
    Game.push(podMenu('The Inmate Handbook', () => Object.keys(LAW_CATS).map(k => {
      const rs = LAW_RULES.filter(r => r[0] === k), n = rs.filter(r => l.seen[r[2]]).length;
      return { label: LAW_CATS[k], sub: n + ' of ' + rs.length + ' rules seen.', right: n === rs.length ? 'DONE' : '', act: () => { Game.pop(); this.lawHandbookCat(k); } };
    }).concat([{ label: 'Back', act: () => { Game.pop(); this.lawCase(); } }]), { w: 560, vis: 11, text: 'A hundred rules of jail, none of which you were told. Some are standing conditions. The rest are things that happen to you on the way through the year, and each one you see gets added here.' }));
  };
  P.lawHandbookCat = function (k) {
    const st = this.st, l = st.year.law;
    Game.push(podMenu(LAW_CATS[k], () => LAW_RULES.filter(r => r[0] === k).map(r => ({ label: l.seen[r[2]] ? r[2] : '???', sub: l.seen[r[2]] ? r[3] : 'You have not run into this one yet.', right: r[1] === 'o' ? 'INTAKE' : r[1] === 'r' ? 'ALWAYS' : '', act: () => {} })).concat([{ label: 'Back', act: () => { Game.pop(); this.lawHandbook(); } }]), { w: 760, vis: 11 }));
  };
  /* what actually happens: every dawn the Handbook rolls its dice */
  const led = P.yearLedger;
  P.yearLedger = function (d) {
    led.call(this, d); const st = this.st, y = st.year, l = y.law; if (!l) return;
    for (const r of LAW_RULES) if (r[1] === 'r') { l.seen[r[2]] = 1; fx(st, r[5], d); }
    let n = 0; const order = LAW_RULES.filter(r => r[1] === 'd').sort(() => R() - 0.5);
    for (const r of order) if (n < 2 && R() < r[4] * 1.6) {
      n++; fx(st, r[5], d); const first = !l.seen[r[2]]; l.seen[r[2]] = 1; log(st, r[2] + ': ' + r[3], d);
      if (first && !this._skip && Game.scene === this) Game.note('HANDBOOK: ' + r[2] + '. ' + r[3], 6);
    }
    if (l.auto && !l.slip) l.slip = d + ri(1, 3);
    if (l.auto && l.slip && d >= l.slip && !l.hearing && l.fin.length < 1 + LAW_GENERIC.length) { l.slip = 0; const f = newFinding(st); if (f) log(st, 'You researched the law on your own time: ' + f.lab + '.', d); }
    if (l.out && d >= l.out) { /* dismissal takes effect through relDay */ }
    if (l.lvDay === 0 && l.lv === 0) l.lvDay = d + 3;
  };
  const dtm = P.doTime; P.doTime = function (k) { this._skip = 1; try { dtm.call(this, k); } finally { this._skip = 0; } };

  /* ---------- the hooks into Year mode ---------- */
  const de = P.dueEvent;
  P.dueEvent = function (d) {
    const ev = de.call(this, d); if (ev) return ev; const l = L(this.st); if (!l) return null;
    if (l.hearing && d >= l.hearing.day) return 'hearing'; if (l.lvDay && d >= l.lvDay) return 'lawyer'; return null;
  };
  const ae = P.autoEvent;
  P.autoEvent = function (ev, d) { if (ev === 'hearing') return this.lawHearing(true); if (ev === 'lawyer') return this.lawyerAuto(d); return ae.call(this, ev, d); };
  const ne = P.nextEvents;
  P.nextEvents = function (d) { const r = ne.call(this, d), l = L(this.st); if (l && l.hearing) r.push([l.hearing.day, 'Court hearing']); if (l && l.lvDay) r.push([l.lvDay, 'Lawyer visit']); return r.filter(e => e[0] >= d).sort((a, b) => a[0] - b[0]); };
  const up = P.update;
  P.update = function (dt) {
    up.call(this, dt); const st = this.st; if (Game.scene !== this || !L(st)) return; const l = L(st), ck = podClock(st), ph = this.phase();
    if (Game.ov.length || st.seg || st.inf || st.me.t > 6 || ph.id !== 'open' || ck.m < 600 || (this.curVisit && this.curVisit())) return;
    if (l.hearing && ck.day >= l.hearing.day) this.lawHearing(); else if (l.lvDay && ck.day >= l.lvDay && ck.day > 2) this.lawyerVisit();
  };
  // menus: Your year, and the pause menu
  const yb = P.yearBook;
  P.yearBook = function () { yb.call(this); const m = Game.ov[Game.ov.length - 1]; if (!m || !m.rows || !L(this.st)) return; dtAddRows(m, r => [{ label: 'Your case', sub: 'The charge, the law library, motions, your lawyer, the Handbook.', act: () => { Game.pop(); this.lawCase(); } }].concat(r)); };
  const pm = P.pauseMenu;
  P.pauseMenu = function () {
    pm.call(this); const m = Game.ov[Game.ov.length - 1]; if (!m || !Array.isArray(m.rows) || !L(this.st)) return;
    const i = m.rows.findIndex(r => r.label === 'Your year'); m.rows.splice(i < 0 ? 1 : i + 1, 0, { label: 'Your case', sub: 'Research the law, file motions, see your lawyer. The way out is paper.', act: () => { Game.pop(); this.lawCase(); } });
  };
  // visits: family can look things up for you
  const vt = P.visitTalk;
  P.visitTalk = function (v) {
    vt.call(this, v); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!L(st) || !m || !m.rows) return;
    dtAddRows(m, r => { if (v.used && !v.used.law && 5 - v.topics > 0) r = r.concat([{ label: 'Ask them to look up the law', sub: 'They go to a real library. With internet.', act: () => {
      v.used.law = 1; v.topics++; st.t += 10; const who = st.outside[v.k], l = L(st); l.fam++; const f = this.lawFind(who.name + ' went to the library and wrote this on a napkin:', true);
      Game.note(f ? '"I wrote it down. I ate half the napkin because I was nervous." Done: a new finding.' : '"I looked and looked. I think you know it all now."', 7); who.bond = clamp(who.bond + 3, 0, 100); } }]); return r; });
  };
})();
