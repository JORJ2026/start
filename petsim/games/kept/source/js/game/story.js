/* KEPT — Story Mode: chapters, objectives, journal. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const S = (K.story = {});
  const ACT_LABEL = { feed: 'Feed', water: 'Give water', pet: 'Pet', play: 'Play with', groom: 'Brush', bathe: 'Bathe', clean: 'Clean up after', treat: 'Give a treat to' };
  const CAT_LABEL = { toy: 'a toy', care: 'a care item', food: 'food', med: 'medicine' };

  const st = () => K.game.state.story;
  const data = () => K.data.stories[st().sid];
  const chapter = () => data().chapters[st().ch];

  S.goalText = function (g, i) {
    const s = st(), p = s.prog[i] || 0, W = K.game.world, pet = K.game.storyPet(), name = pet ? pet.rec.name : 'your pet';
    switch (g.t) {
      case 'care': return ACT_LABEL[g.a] + ' ' + name + ' (' + Math.min(p, g.n) + '/' + g.n + ')';
      case 'stat': return 'Raise ' + name + '’s ' + (pet ? pet.sp.labels[g.s] : g.s) + ' to ' + g.v + (pet ? ' (' + Math.round(pet.rec.stats[g.s]) + ')' : '');
      case 'find': return 'Find: ' + g.item.split(':')[0] + ' — search the ' + W.rooms[W.roomAt(W.spots[g.spot][0], W.spots[g.spot][2]) || 'hall'].name.toLowerCase();
      case 'survive': return 'Survive until ' + U.fmtClock(g.until);
      case 'cook': return 'Cook a home-made meal at the stove (' + Math.min(p, g.n) + '/' + g.n + ')';
      case 'buy': return 'Buy ' + (CAT_LABEL[g.c] || g.c) + ' from the laptop store';
      case 'sleep': return 'Sleep in your bed';
      case 'cure': return 'Cure ' + name + '’s illness (medicine, or a house-call vet)';
      case 'visit': return 'Go to the ' + W.rooms[g.room].name.toLowerCase();
      case 'light': return 'Turn on the ' + W.rooms[g.room].name.toLowerCase() + ' light';
      default: return '?';
    }
  };
  S.goalDone = function (g, i) {
    const s = st(), p = s.prog[i] || 0, pet = K.game.storyPet(), W = K.game.world, P = K.player;
    switch (g.t) {
      case 'care': case 'cook': return p >= g.n;
      case 'stat': return pet && pet.rec.stats[g.s] >= g.v;
      case 'survive': return K.game.state.time >= (s.targets[i] || 0);
      case 'cure': return pet && !pet.rec.ailment && p >= 1;
      case 'visit': return W.roomAt(P.pos.x, P.pos.z) === g.room;
      case 'light': return !!W.lightOn[g.room];
      default: return p >= 1;
    }
  };

  S.begin = function () {
    const s = st();
    s.ch = s.ch || 0;
    K.ui.chapterCard(data().title, data().intro, () => S.beginChapter());
  };
  S.resume = function () { S.setupChapter(false); };
  S.beginChapter = function () {
    const s = st(), c = chapter();
    s.prog = c.goals.map(() => 0);
    s.journal.push({ title: 'Chapter ' + (s.ch + 1) + ': ' + c.title, text: c.text });
    S.setupChapter(true);
    const sp = K.game.storyPet();
    if (sp && !sp.rec.ailment && c.goals.some(g => g.t === 'cure')) setTimeout(() => sp.getSick(), 4000);
    K.ui.chapterCard('Chapter ' + (s.ch + 1) + ': ' + c.title, c.text);
    c.events.forEach((e, i) => setTimeout(() => { if (K.game.mode === 'story') K.horror.fire(e, {}); }, e === 'night' || e === 'sick' ? 0 : 6000 + i * 9000));
    K.game.save(true);
  };
  S.setupChapter = function (fresh) {
    const s = st(), c = chapter(); if (!c) return;
    const W = K.game.world;
    W.clearFinds();
    if (fresh) {
      s.targets = c.goals.map(g => {
        if (g.t !== 'survive') return 0;
        let t = Math.floor(K.game.state.time / 1440) * 1440 + g.until;
        const night = c.events.indexOf('night') >= 0 ? Math.max(K.game.state.time, Math.floor(K.game.state.time / 1440) * 1440 + 1320) : K.game.state.time;
        while (t <= night + 30) t += 1440;
        return t;
      });
    }
    c.goals.forEach((g, i) => { if (g.t === 'find' && !(s.prog[i] >= 1)) W.spawnFind(g.spot, g.item.split(':')[0], () => { s.prog[i] = 1; K.ui.whisper(g.item); s.journal.push({ title: 'Found', text: g.item }); }); });
  };
  S.update = function () {
    const s = st(); if (!s || s.done) return;
    const c = chapter(); if (!c) return;
    const all = c.goals.every((g, i) => S.goalDone(g, i));
    if (all && !S.advancing) {
      S.advancing = true;
      K.audio.page();
      setTimeout(() => {
        S.advancing = false;
        if (K.game.mode !== 'story') return;
        s.ch++;
        if (s.ch >= data().chapters.length) { s.done = true; s.journal.push({ title: 'Ending', text: data().ending }); K.game.earn(500); K.extras.meta.stories[s.sid] = 1; K.util.store.set('kept_meta_v1', K.extras.meta); K.extras.unlock('story1'); if (Object.keys(K.extras.meta.stories).length >= 5) K.extras.unlock('story5'); K.ui.chapterCard('The End — ' + data().title, data().ending + '\n\nThe house is quieter now. You may keep playing, and keep them.'); K.game.save(true); return; }
        S.beginChapter();
      }, 1800);
    }
  };
  const progress = (pred) => { const s = st(); if (!s || s.done) return; chapter().goals.forEach((g, i) => { if (pred(g)) s.prog[i] = (s.prog[i] || 0) + 1; }); };
  K.on('care', e => { const p = K.game.storyPet(); if (K.game.mode !== 'story' || !p || e.pet !== p) return; progress(g => g.t === 'care' && (g.a === e.a || (g.a === 'feed' && e.a === 'feed'))); });
  K.on('cook', () => { if (K.game.mode === 'story') progress(g => g.t === 'cook'); });
  K.on('buy', it => { if (K.game.mode === 'story') progress(g => g.t === 'buy' && (g.c === it.cat || (g.c === 'toy' && it.cat === 'toy'))); });
  K.on('sleep', () => { if (K.game.mode === 'story') progress(g => g.t === 'sleep'); });
  K.on('cure', pet => { if (K.game.mode === 'story' && pet === K.game.storyPet()) progress(g => g.t === 'cure'); });
  S.objectives = function () {
    const s = st(); if (!s || s.done) return s && s.done ? [{ text: 'Story complete. Keep caring for them.', done: true }] : [];
    const c = chapter(); if (!c) return [];
    return c.goals.map((g, i) => ({ text: S.goalText(g, i), done: S.goalDone(g, i) }));
  };
})(window.K);
