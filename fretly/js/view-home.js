/* Home view */
App.register({
  id: 'home', title: 'Home', icon: '🏠', order: 0,
  mount(host) {
    const progress = Store.get('progress', {});
    host.appendChild(App.h(`
      <section class="hero">
        <h1>Learn guitar by playing it.</h1>
        <p>Fretly is a hands-on guitar classroom. Tap the fretboard to hear real plucked-string notes, learn chords and scales, practice with a metronome, and test your ear. Turn your sound on and jump in.</p>
        <button class="btn primary" id="start">Start the beginner course</button>
      </section>`));
    host.querySelector('#start').addEventListener('click', () => { Audio2.ensure(); App.go('lessons'); });
    // continue card
    const L = window.LESSONS || [];
    const done = Store.get('lessonsDone', []);
    const nextIdx = L.findIndex((l) => !done.includes(l.id));
    if (L.length) {
      const cont = App.h(`<div class="card continue">
        <div><div class="tag">${nextIdx < 0 ? 'Course complete 🎉' : 'Up next · Lesson ' + (nextIdx + 1)}</div>
        <h3 style="margin:.4em 0 .2em">${nextIdx < 0 ? 'You finished the beginner course!' : L[nextIdx].title}</h3>
        <p style="margin:0">${done.length} of ${L.length} lessons done · ${Store.get('learnedChords', []).length} chords learned</p></div>
        <button class="btn primary">${nextIdx < 0 ? 'Keep training' : (done.length ? 'Continue' : 'Start lesson 1')} →</button></div>`);
      cont.querySelector('button').addEventListener('click', () => {
        if (nextIdx < 0) App.go('train'); else { Store.set('lessonCur', nextIdx); App.go('lessons'); }
      });
      host.appendChild(cont);
    }

    if (window.Achieve) {
      const xp = Achieve.xp(); const L = Achieve.level(xp); const G = Achieve.goals();
      const card = App.h(`<div class="card home-goals"><div class="hg-lv"><div class="lv-badge sm">${L.n}</div><div><b>${L.name}</b><div class="hint">${xp} XP</div></div></div>
        <div class="hg-list">${G.map((gl) => `<button class="hg${gl.value >= gl.target ? ' done' : ''}" data-id="${gl.id}">${gl.value >= gl.target ? '✅' : gl.icon} ${gl.text} <b>${gl.value}/${gl.target}</b></button>`).join('')}</div></div>`);
      card.querySelectorAll('.hg').forEach((b) => b.addEventListener('click', () => { const gl = G.find((x) => x.id === b.dataset.id); if (gl.setup) gl.setup(); App.go(gl.go); }));
      card.querySelector('.hg-lv').addEventListener('click', () => App.go('progress'));
      host.appendChild(card);
    }
    // first-visit tour
    if (!Store.get('toured', false)) {
      const steps = [
        { ico: '🔊', h: 'Turn your sound on', p: 'Everything in Fretly makes real plucked-guitar sounds. Tap below to test your speakers, then set the volume with the slider at the top.', btn: 'Play a chord', act: () => Audio2.strum([43, 47, 50, 55, 59, 67]) },
        { ico: '📘', h: 'Start with the course', p: 'New to guitar? The 10-step Lessons take you from your first chord to your first solo. Each lesson links to the right tool.' },
        { ico: '🧭', h: 'Explore at your own pace', p: 'Use the tabs at the top: Chords, Scales, Tabs, Rhythm, Practice, Train and more. The ⏱ Practice timer keeps running while you move around.' },
        { ico: '💾', h: 'Your progress is saved', p: 'Scores, lessons and settings stay in this browser. Use Settings to back them up or switch to left-handed mode.' },
      ];
      let i = 0;
      const ov = App.h('<div class="tour" role="dialog" aria-modal="true" aria-labelledby="tourH"><div class="tour-card"></div></div>');
      const card = ov.firstChild;
      const close = () => { Store.set('toured', true); ov.remove(); };
      const draw = () => {
        const s = steps[i];
        card.innerHTML = `<div class="tour-ico">${s.ico}</div><h2 id="tourH">${s.h}</h2><p>${s.p}</p>
          ${s.btn ? `<button class="btn" id="tAct">${s.btn}</button>` : ''}
          <div class="tour-dots">${steps.map((_, j) => `<span class="${j === i ? 'on' : ''}"></span>`).join('')}</div>
          <div class="tour-nav"><button class="btn" id="tSkip">Skip</button><button class="btn primary" id="tNext">${i === steps.length - 1 ? "Let's play" : 'Next →'}</button></div>`;
        if (s.btn) card.querySelector('#tAct').addEventListener('click', s.act);
        card.querySelector('#tSkip').addEventListener('click', close);
        card.querySelector('#tNext').addEventListener('click', () => { if (i < steps.length - 1) { i++; draw(); } else close(); });
        card.querySelector('#tNext').focus();
      };
      ov.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      document.body.appendChild(ov);
      draw();
      this._tour = ov;
    }

    const grid = App.h('<div class="grid cols3" style="margin-top:16px"></div>');
    App.views.filter((v) => v.id !== 'home').forEach((v) => {
      const done = progress[v.id] ? '<span class="tag">Visited</span>' : '';
      const t = App.h(`<a class="tile" href="#${v.id}"><div class="ico">${v.icon}</div><h3>${v.title}</h3><p>${v.blurb || ''}</p>${done}</a>`);
      grid.appendChild(t);
    });
    host.appendChild(grid);
  },
  unmount() { if (this._tour) { this._tour.remove(); this._tour = null; } },
});
