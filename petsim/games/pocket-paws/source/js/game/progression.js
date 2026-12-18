// Achievements, daily tasks, login streak and the daily Pet Show.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const P = PS.prog = {};
  const st = () => PS.game.state;
  const S = k => (st().stats[k] || 0);
  const pets = () => PS.game.pets;

  P.ACH = [
    ['first_pet', '🐾', 'New Best Friend', 'Adopt your first pet', () => S('adopted') >= 1 || pets().length >= 1],
    ['zoo', '🦒', 'Mini Zoo', 'Have 5 different species at once', () => new Set(pets().map(p => p.d.species)).size >= 5],
    ['menagerie', '🌍', 'Noah Would Be Proud', 'Own 15 different animal types at once', () => new Set(pets().map(p => p.d.species)).size >= 15],
    ['troop', '🐒', 'Troop Leader', 'Own a chimp, a monkey, an ape and a lemur at once', () => ['chimp', 'monkey', 'ape', 'lemur'].every(x => pets().some(p => p.d.species === x))],
    ['coldblood', '🦎', 'Cold-blooded Crew', 'Own a snake, turtle, lizard and frog at once', () => ['snake', 'turtle', 'lizard', 'frog'].every(x => pets().some(p => p.d.species === x))],
    ['explorer', '🧭', 'Paws on the Ground', 'Walk 200 m around the island as one of your pets', () => S('walkDist') >= 200],
    ['handson', '🫧', 'Hands-on Keeper', 'Give 10 baths and 10 meals', () => S('clean') >= 10 && S('feed') >= 10],
    ['barnyard', '🐴', 'Barnyard Buddies', 'Own a pony and a mini pig at once', () => ['pony', 'pig'].every(x => pets().some(p => p.d.species === x))],
    ['chef', '🍳', 'Home Cook', 'Cook your first homemade meal', () => S('cooked') >= 1],
    ['master_chef', '👨‍🍳', 'Master Chef', 'Cook every recipe at least once', () => Object.keys(st().cookedSet || {}).length >= PS.RECIPES.length],
    ['bff', '💞', 'Best Friends', 'Reach 60 bond with a pet', () => pets().some(p => p.d.bond >= 60)],
    ['soulmate', '💖', 'Soulmates', 'Reach 85 bond with a pet', () => pets().some(p => p.d.bond >= 85)],
    ['tricks5', '🎓', 'Star Pupil', 'Teach one pet 5 tricks', () => pets().some(p => p.d.tricks.length >= 5)],
    ['feed100', '🥣', 'Never Hungry', 'Feed pets 100 times', () => S('feed') >= 100],
    ['play100', '🎾', 'Playtime Pro', 'Play 100 times', () => S('play') >= 100],
    ['clean50', '🫧', 'Squeaky Clean', 'Clean pets 50 times', () => S('clean') >= 50],
    ['pet200', '🤚', 'Gentle Hands', 'Give 200 pets & scritches', () => S('pet') >= 200],
    ['shopper', '🛍️', 'Shopaholic', 'Buy 50 items', () => S('bought') >= 50],
    ['rich', '💰', 'Bell Baron', 'Earn 5,000 bells in total', () => S('coinsEarned') >= 5000],
    ['treasure5', '🗺️', 'Treasure Hunter', 'Dig up 5 buried treasures', () => S('treasure') >= 5],
    ['shells10', '🐚', 'Beachcomber', 'Collect 10 seashells', () => S('shells') >= 10],
    ['stars', '🌠', 'Wish Upon a Star', 'See a shooting star', () => S('stars') >= 1],
    ['fruit10', '🍎', 'Orchard Keeper', 'Shake fruit from 10 trees', () => S('fruit') >= 10],
    ['fashion', '🎀', 'Pet Couture', 'Dress up pets 10 times', () => S('dress') >= 10],
    ['perform10', '🎪', 'Showtime', 'Perform 10 tricks', () => S('perform') >= 10],
    ['show_win', '🏆', 'Best in Show', 'Win 1st place at the Pet Show', () => S('showWins') >= 1],
    ['vet10', '🩺', 'Junior Vet', 'Cure 10 patients', () => S('cured') >= 10],
    ['vet50', '🏥', 'Chief of Medicine', 'Cure 50 patients', () => S('cured') >= 50],
    ['story1', '📖', 'Storyteller', 'Finish a story', () => (st().story.done || []).length >= 1],
    ['story5', '📚', 'Bookworm', 'Finish 5 stories', () => (st().story.done || []).length >= 5],
    ['week', '📅', 'One Week In', 'Reach day 7', () => st().day >= 7]
  ];

  P.check = function () {
    const s = st(); if (!s) return;
    P.ACH.forEach(([id, icon, name, , test]) => {
      if (s.ach[id]) return;
      let ok = false; try { ok = test(); } catch (e) { ok = false; }
      if (ok) { s.ach[id] = s.day; PS.ui.toast(`🏅 Achievement unlocked: ${icon} ${name}! +50 🔔`); PS.game.earn(50); PS.audio && PS.audio.sfx('level'); }
    });
  };

  // ---------- daily tasks ----------
  const POOL = [
    ['feed', 3, 'Feed your pets 3 times', 30], ['play', 3, 'Play 3 times', 30], ['pet', 5, 'Give 5 pets', 25], ['clean', 2, 'Clean or groom twice', 30],
    ['cooked', 1, 'Cook a homemade meal', 50], ['train', 2, 'Hold 2 training sessions', 40], ['bought', 2, 'Buy 2 things at the store', 25],
    ['shells', 2, 'Collect 2 seashells', 40], ['fruit', 1, 'Shake a fruit tree', 25], ['treasure', 1, 'Find the buried treasure', 60],
    ['perform', 1, 'Have a pet perform a trick', 35], ['water', 3, 'Give water 3 times', 25], ['dress', 1, 'Dress up a pet', 20]
  ];
  P.ensureDaily = function () {
    const s = st(); if (!s || s.mode === 'vet') return;
    if (!s.daily || s.daily.day !== s.day) {
      const r = U.rng(s.day * 31 + (s.created % 1000)); const pick = []; const pool = POOL.slice();
      while (pick.length < 3) pick.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
      s.daily = { day: s.day, base: Object.assign({}, s.stats), tasks: pick.map(([k, n, label, reward]) => ({ k, n, label, reward, claimed: false })), rerolled: false };
    }
  };
  P.taskProgress = t => Math.min(t.n, (st().stats[t.k] || 0) - (st().daily.base[t.k] || 0));
  P.claim = function (i) {
    const t = st().daily.tasks[i]; if (t.claimed || P.taskProgress(t) < t.n) return;
    t.claimed = true; PS.game.earn(PS.game.isSandbox() ? 0 : t.reward, 'Daily task'); if (PS.game.isSandbox()) PS.ui.toast('Task complete!'); PS.game.save();
  };
  P.reroll = function () {
    const s = st(); if (s.daily.rerolled) return;
    const keep = s.daily.tasks.map(t => t.k); const pool = POOL.filter(p => !keep.includes(p[0]));
    const i = s.daily.tasks.findIndex(t => !t.claimed); if (i < 0) return;
    const [k, n, label, reward] = U.pick(pool); s.daily.tasks[i] = { k, n, label, reward, claimed: false }; s.daily.base[k] = s.stats[k] || 0; s.daily.rerolled = true; PS.game.save();
  };

  // ---------- login streak (real-world days) ----------
  P.login = function () {
    const s = st(); if (!s || PS.game.isSandbox()) return;
    const today = new Date().toDateString(), yest = new Date(Date.now() - 864e5).toDateString();
    if (s.login.last === today) return;
    s.login.streak = s.login.last === yest ? s.login.streak + 1 : 1; s.login.last = today;
    const reward = Math.min(200, 20 * s.login.streak);
    setTimeout(() => PS.game.earn(reward, `Daily login · ${s.login.streak}-day streak!`), 1500);
  };

  // ---------- Pet Show ----------
  P.showScore = function (p) {
    const wear = ['hat', 'glasses', 'neck'].filter(k => p.d[k]).length;
    return Math.round(p.mood * 0.4 + p.d.bond * 0.35 + p.d.tricks.length * 5 + wear * 7 + (p.d.sick ? -20 : 0) + Math.random() * 15);
  };
  P.enterShow = function (p) {
    const s = st();
    if (s.showDay === s.day) { PS.ui.toast('The Pet Show is over for today — come back tomorrow!'); return null; }
    if (!PS.game.spend(20)) { PS.ui.toast('Entry costs 20 🔔'); return null; }
    s.showDay = s.day;
    const you = P.showScore(p), names = ['Duchess', 'Sir Fluffington', 'Pepperoni', 'Bubblegum', 'Admiral Snuggles', 'Twinkle'];
    const rivals = [0, 1, 2].map(() => ({ name: U.pick(names), icon: PS.SPECIES[U.pick(PS.SPECIES_ORDER)].icon, score: Math.round(45 + Math.random() * 30 + Math.min(25, s.day)) }));
    const board = rivals.concat([{ name: p.d.name, icon: p.sp.icon, score: you, you: true }]).sort((a, b) => b.score - a.score);
    const place = board.findIndex(b => b.you) + 1;
    const prize = [0, 150, 80, 40, 10][place];
    if (place === 1) { PS.game.stat('showWins'); p.d.ribbons = (p.d.ribbons || 0) + 1; p.journal(`Won Best in Show on day ${s.day}! 🏆`); }
    else p.journal(`Placed #${place} at the Pet Show.`);
    PS.game.earn(prize, `Pet Show: #${place}`); PS.game.addBond(p, 3); p.doHappy(3);
    PS.game.save(); return { board, place, prize };
  };

  let n = 0;
  PS.bus.on('tick', () => { if (++n % 6 === 0) P.check(); });
  PS.bus.on('day:new', () => P.ensureDaily());
  PS.bus.on('game:started', () => { P.ensureDaily(); P.login(); });
})();
