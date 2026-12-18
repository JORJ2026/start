/* Jam station: chord charts + drum/bass/guitar backing tracks.
 * Chart format: one line per phrase. "Name: G D Em C x2" ; each chord = 1 bar ; "G_D" splits a bar ; "|" ignored ; "#" comment. */
(function () {
  // pattern strings: one char per step. sub = steps per beat (4 = sixteenths, 3 = triplet shuffle)
  // drums: x hit, o accent/open, . rest ; bass: tokens list ; gtr: D down, U up, d/u short chop, A arpeggio note
  const STYLES = {
    pop: { name: 'Pop', sub: 4, kick: 'x.....x.x.......', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.',
      bass: ['R', '', '', '', '', '', 'R', '', '5', '', '', '', 'R', '', '', ''], gtr: 'D...D.U...U.D.U.' },
    rock: { name: 'Rock', sub: 4, kick: 'x.......x.x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.',
      bass: ['R', '', 'R', '', 'R', '', 'R', '', 'R', '', 'R', '', 'R', '', 'R', ''], gtr: 'D.D.D.D.D.D.D.D.', power: true },
    blues: { name: 'Blues shuffle', sub: 3, kick: 'x.....x.....', snare: '...x.....x..', hat: 'x.xx.xx.xx.x',
      bass: ['R', '', '3', '5', '', '6', 'b7', '', '6', '5', '', '3'], gtr: 'd.dd.dd.dd.d', power: true, shuffle: true },
    ballad: { name: 'Ballad', sub: 4, kick: 'x.......x.......', snare: '....r.......r...', hat: 'x...x...x...x...',
      bass: ['R', '', '', '', '', '', '', '', '5', '', '', '', '', '', '', ''], gtr: 'A.A.A.A.A.A.A.A.' },
    reggae: { name: 'Reggae', sub: 4, kick: '........x.......', snare: '........r.......', hat: '..x...x...x...x.',
      bass: ['R', '', '', '', '', '', '5', '', '', '', 'R', '', '3', '', '', ''], gtr: '....u.......u...' },
    funk: { name: 'Funk', sub: 4, kick: 'x..x..x...x..x..', snare: '....x..x.x..x...', hat: 'xoxoxoxoxoxoxoxo',
      bass: ['R', '', '', 'R', '', '', '5', '', 'R', '', 'b7', '', '', 'R', '8', ''], gtr: '..u.u..u..u.u..u' },
  };
  const SONGS = [
    { id: 'b1', title: 'Two-Chord Starter', style: 'pop', bpm: 70, level: 'Beginner', chart: '# Just Em and D, two bars each\nVerse: Em Em D D x2' },
    { id: 'b2', title: 'First Light', style: 'pop', bpm: 88, level: 'Beginner', chart: 'Verse: G D Em C x2\nChorus: C G D Em\nChorus: C G D D' },
    { id: 'b3', title: 'Back Porch Blues', style: 'blues', bpm: 92, level: 'Beginner', chart: '# A 12-bar blues in A\nBlues: A7 A7 A7 A7\nBlues: D7 D7 A7 A7\nBlues: E7 D7 A7 E7' },
    { id: 'b4', title: 'Highway Lines', style: 'rock', bpm: 116, level: 'Beginner', chart: 'Verse: E5 E5 G5 A5 x2\nChorus: A5 A5 C5 D5\nChorus: E5 E5 G5_A5 E5' },
    { id: 'b5', title: 'Island Time', style: 'reggae', bpm: 78, level: 'Beginner', chart: 'Verse: C F G F x2\nChorus: Am F C G x2' },
    { id: 'b6', title: 'Slow Rain', style: 'ballad', bpm: 66, level: 'Intermediate', chart: 'Verse: Am F C G\nVerse: Am F C E\nChorus: F G Em Am\nChorus: F G Am Am' },
    { id: 'b7', title: 'Sunday Groove', style: 'funk', bpm: 96, level: 'Intermediate', chart: 'Groove: Em7 Em7 A7 A7 x2\nBridge: Gmaj7 F#m7 Em7 A7' },
    { id: 'b8', title: 'Barre Workout', style: 'rock', bpm: 100, level: 'Intermediate', chart: '# Every chord is a barre shape\nVerse: F Bm F Bm\nChorus: C#m B F#m F#m x2' },
  ];
  window.JAM_SONGS = SONGS;
  const SHARP = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

  function transposeName(tok, n) {
    if (!n) return tok;
    const p = ChordGen.parse(tok); if (!p) return tok;
    return SHARP[(p.root + n + 120) % 12] + p.suffix + (p.bass != null ? '/' + SHARP[(p.bass + n + 120) % 12] : '');
  }
  function parseChart(text) {
    const sections = []; const errors = [];
    text.split('\n').forEach((line, li) => {
      line = line.trim(); if (!line || line.startsWith('#')) return;
      let name = null;
      const m = line.match(/^([^:]+):(.*)$/);
      if (m) { name = m[1].trim(); line = m[2].trim(); }
      let toks = line.split(/[\s|]+/).filter(Boolean);
      let rep = 1;
      if (toks.length && /^x\d+$/i.test(toks[toks.length - 1])) { rep = Math.min(8, +toks.pop().slice(1)); }
      const bars = [];
      toks.forEach((t) => {
        const parts = t.split('_');
        const ok = parts.every((c) => { const p = ChordGen.parse(c); return p && p.qid; });
        if (!ok) errors.push(`Line ${li + 1}: can't read "${t}"`);
        else bars.push(parts);
      });
      if (!bars.length) return;
      const sec = name || (sections.length ? sections[sections.length - 1].name : 'Song');
      let target = sections[sections.length - 1];
      if (!target || target.name !== sec) { target = { name: sec, bars: [] }; sections.push(target); }
      for (let r = 0; r < rep; r++) target.bars.push(...bars);
    });
    return { sections, errors };
  }

  App.register({
    id: 'jam', title: 'Jam', icon: '🎛️', order: 4.5,
    blurb: 'Play along with drum, bass and guitar backing tracks in six styles.',
    mount(host) {
      Theory.setTuning('standard');
      const progress = Store.get('progress', {}); progress.jam = true; Store.set('progress', progress);
      let mine = Store.get('jamSongs', []);
      const opts = Object.assign({ drums: true, bass: true, gtr: true, countIn: true, loop: 'all' }, Store.get('jamOpts', {}));
      const saveOpts = () => Store.set('jamOpts', opts);
      let cur = Object.assign({}, Store.get('jamDraft', null) || SONGS[1]);
      let transpose = 0, playing = false, bars = [], startBar = 0;

      host.appendChild(App.h(`<div>
        <div class="card">
          <h2>Jam Station</h2>
          <p>Pick a song or write your own chord chart, then play along with a backing band. Mute the guitar track to play the chords yourself, or mute everything but the drums to practice your strumming.</p>
          <div class="controls">
            <label>Song <select id="songSel"></select></label>
            <button class="btn sm" id="newSong">+ New song</button>
          </div>
          <div class="jam-top">
            <button class="btn primary jam-play" id="play">▶ Play</button>
            <div class="jam-now"><div class="hint" id="nowSec">Ready</div><div class="jam-chord" id="nowChord">–</div><div class="hint" id="nextChord"></div></div>
            <div class="jam-beats" id="beats"></div>
          </div>
          <div class="controls" style="margin-top:12px">
            <label>Style <select id="style"></select></label>
            <label>Tempo <input type="range" id="bpm" min="50" max="170"> <b id="bpmVal"></b></label>
            <label>Transpose <button class="btn sm" id="tDown" aria-label="Transpose down">−</button><b id="tVal" style="min-width:28px;text-align:center">0</b><button class="btn sm" id="tUp" aria-label="Transpose up">+</button></label>
            <label>Loop <select id="loop"></select></label>
          </div>
          <div class="controls mixer">
            <label class="mix"><input type="checkbox" id="mDrums"> 🥁 Drums</label>
            <label class="mix"><input type="checkbox" id="mBass"> 🎸 Bass</label>
            <label class="mix"><input type="checkbox" id="mGtr"> 🎶 Guitar</label>
            <label><input type="checkbox" id="countIn"> Count-in</label>
          </div>
          <div class="chart" id="chart"></div>
          <p class="hint" style="margin:8px 0 0">Click any bar to start from there.</p>
        </div>
        <div class="card">
          <h3>Chords in this song</h3>
          <div class="chord-grid" id="shapes"></div>
        </div>
        <div class="card">
          <h3>Chord chart</h3>
          <p>One line per phrase. Start a line with a section name and a colon (<b>Verse:</b>), then one chord per bar. <b>G_D</b> splits a bar in half, <b>x2</b> at the end repeats the line, and lines starting with <b>#</b> are notes (sharps like F#m are fine).</p>
          <div class="controls"><label style="flex:1 1 260px">Title <input type="text" id="title" class="txt"></label></div>
          <textarea id="chartTxt" class="code chart-txt" rows="7" spellcheck="false" aria-label="Chord chart"></textarea>
          <div class="fbk bad" id="errs" style="text-align:left" role="status"></div>
          <div class="btn-row"><button class="btn primary" id="save">Save to my songs</button><button class="btn" id="del">Delete</button><span class="hint" id="saveMsg" role="status"></span></div>
        </div>
      </div>`));
      const $ = (s) => host.querySelector(s);

      // ---------- song list ----------
      function drawSongSel() {
        const sel = $('#songSel'); sel.innerHTML = '';
        const g1 = document.createElement('optgroup'); g1.label = 'Practice songs (original)';
        SONGS.forEach((s) => { const o = document.createElement('option'); o.value = s.id; o.textContent = `${s.title} · ${STYLES[s.style].name} · ${s.level}`; g1.appendChild(o); });
        sel.appendChild(g1);
        if (mine.length) {
          const g2 = document.createElement('optgroup'); g2.label = 'My songs';
          mine.forEach((s) => { const o = document.createElement('option'); o.value = s.id; o.textContent = s.title; g2.appendChild(o); });
          sel.appendChild(g2);
        }
        const draftOpt = document.createElement('option'); draftOpt.value = '__draft'; draftOpt.textContent = '✎ ' + (cur.title || 'Untitled') + ' (unsaved)';
        if (!SONGS.concat(mine).some((s) => s.id === cur.id)) { sel.appendChild(draftOpt); sel.value = '__draft'; } else sel.value = cur.id;
        $('#del').disabled = !mine.some((s) => s.id === cur.id);
      }
      $('#songSel').addEventListener('change', (e) => {
        const s = SONGS.concat(mine).find((x) => x.id === e.target.value); if (!s) return;
        stop(); cur = Object.assign({}, s); transpose = 0; startBar = 0; opts.loop = 'all'; loadSong();
      });
      $('#newSong').addEventListener('click', () => {
        stop(); cur = { id: 'u' + Date.now(), title: 'My new song', style: 'pop', bpm: 90, chart: 'Verse: G C G D\nChorus: C D G G' }; transpose = 0; startBar = 0; loadSong();
        $('#title').focus(); $('#title').select();
      });

      // ---------- editor ----------
      const styleSel = $('#style');
      Object.keys(STYLES).forEach((k) => { const o = document.createElement('option'); o.value = k; o.textContent = STYLES[k].name; styleSel.appendChild(o); });
      styleSel.addEventListener('change', () => { cur.style = styleSel.value; draft(); if (playing) { stop(); play(); } });
      const bpm = $('#bpm');
      bpm.addEventListener('input', () => { cur.bpm = +bpm.value; $('#bpmVal').textContent = bpm.value; Audio2.transport.setBpm(cur.bpm); draft(); });
      $('#tDown').addEventListener('click', () => { transpose = Math.max(-11, transpose - 1); drawAll(); });
      $('#tUp').addEventListener('click', () => { transpose = Math.min(11, transpose + 1); drawAll(); });
      $('#loop').addEventListener('change', (e) => { opts.loop = e.target.value; saveOpts(); startBar = 0; drawChart(); });
      [['mDrums', 'drums'], ['mBass', 'bass'], ['mGtr', 'gtr'], ['countIn', 'countIn']].forEach(([id, k]) => {
        const el = $('#' + id); el.checked = opts[k]; el.addEventListener('change', () => { opts[k] = el.checked; saveOpts(); });
      });
      $('#title').addEventListener('input', (e) => { cur.title = e.target.value; draft(); });
      $('#chartTxt').addEventListener('input', (e) => { cur.chart = e.target.value; draft(); stop(); drawAll(); });
      function draft() {
        const isBuiltIn = SONGS.some((s) => s.id === cur.id);
        const orig = SONGS.concat(mine).find((s) => s.id === cur.id);
        const changed = !orig || orig.chart !== cur.chart || orig.title !== cur.title || orig.style !== cur.style || orig.bpm !== cur.bpm;
        if (isBuiltIn && changed && (orig.chart !== cur.chart || orig.title !== cur.title)) { cur.id = 'u' + Date.now(); if (cur.title === orig.title) cur.title = orig.title + ' (my version)'; $('#title').value = cur.title; drawSongSel(); }
        Store.set('jamDraft', cur);
      }
      $('#save').addEventListener('click', () => {
        if (SONGS.some((s) => s.id === cur.id)) cur.id = 'u' + Date.now();
        const i = mine.findIndex((s) => s.id === cur.id);
        const copy = { id: cur.id, title: cur.title || 'Untitled', style: cur.style, bpm: cur.bpm, chart: cur.chart };
        if (i >= 0) mine[i] = copy; else mine.push(copy);
        Store.set('jamSongs', mine); Store.set('jamDraft', cur);
        $('#saveMsg').textContent = '✓ Saved'; setTimeout(() => { const m = $('#saveMsg'); if (m) m.textContent = ''; }, 1500);
        drawSongSel();
      });
      let delArmed = false;
      $('#del').addEventListener('click', () => {
        if (!delArmed) { delArmed = true; $('#del').textContent = 'Click again to delete'; setTimeout(() => { delArmed = false; const d = $('#del'); if (d) d.textContent = 'Delete'; }, 3000); return; }
        mine = mine.filter((s) => s.id !== cur.id); Store.set('jamSongs', mine);
        cur = Object.assign({}, SONGS[1]); loadSong();
      });

      function loadSong() {
        styleSel.value = cur.style; bpm.value = cur.bpm; $('#bpmVal').textContent = cur.bpm;
        $('#title').value = cur.title; $('#chartTxt').value = cur.chart;
        Store.set('jamDraft', cur);
        drawSongSel(); drawAll();
      }

      // ---------- chart rendering ----------
      let parsed = { sections: [], errors: [] };
      function drawAll() {
        parsed = parseChart(cur.chart || '');
        $('#tVal').textContent = (transpose > 0 ? '+' : '') + transpose;
        $('#errs').textContent = parsed.errors.join(' · ');
        // loop select
        const loop = $('#loop'); loop.innerHTML = '<option value="all">Whole song</option><option value="none">Off (play once)</option>';
        const names = [...new Set(parsed.sections.map((s) => s.name))];
        names.forEach((n) => { const o = document.createElement('option'); o.value = 's:' + n; o.textContent = n + ' only'; loop.appendChild(o); });
        if (![...loop.options].some((o) => o.value === opts.loop)) opts.loop = 'all';
        loop.value = opts.loop;
        drawChart(); drawShapes();
      }
      function drawChart() {
        bars = [];
        parsed.sections.forEach((s, si) => s.bars.forEach((b) => bars.push({ sec: s.name, si, chords: b.map((c) => transposeName(c, transpose)) })));
        const box = $('#chart'); box.innerHTML = '';
        if (!bars.length) { box.appendChild(App.h('<p class="hint">Write some chords in the chart below.</p>')); return; }
        let idx = 0;
        parsed.sections.forEach((s) => {
          const inLoop = !opts.loop.startsWith('s:') || opts.loop.slice(2) === s.name;
          const sec = App.h(`<div class="chart-sec${inLoop ? '' : ' dim'}"><div class="chart-name">${s.name}</div><div class="chart-bars"></div></div>`);
          s.bars.forEach(() => {
            const i = idx++;
            const b = App.h(`<button class="cbar${i === startBar ? ' start' : ''}">${bars[i].chords.map((c) => `<span>${c}</span>`).join('')}</button>`);
            b.dataset.i = i;
            b.addEventListener('click', () => { startBar = i; host.querySelectorAll('.cbar').forEach((x) => x.classList.toggle('start', +x.dataset.i === i)); if (playing) { stop(); play(); } else strumName(bars[i].chords[0]); });
            sec.querySelector('.chart-bars').appendChild(b);
          });
          box.appendChild(sec);
        });
      }
      const voicing = (name) => { const p = ChordGen.parse(name); return p && p.qid ? ChordGen.best(p.root, p.qid) : null; };
      const strumName = (name) => { const v = voicing(name); if (v) Audio2.strum(Chords.midi(v)); };
      function drawShapes() {
        const box = $('#shapes'); box.innerHTML = '';
        const uniq = [...new Set(bars.flatMap((b) => b.chords))];
        uniq.forEach((n) => {
          const v = voicing(n); if (!v) return;
          const t = App.h(`<button class="chord-tile"><div class="ct-name">${n}</div></button>`);
          t.insertBefore(Chords.diagram(v, { mini: true }), t.firstChild);
          t.addEventListener('click', () => Audio2.strum(Chords.midi(v)));
          box.appendChild(t);
        });
        if (!uniq.length) box.appendChild(App.h('<p class="hint">No chords yet.</p>'));
      }

      // ---------- playback ----------
      const voices = { bass: null, gtr: [] };
      function bassMidi(name, tok) {
        const p = ChordGen.parse(name); if (!p) return null;
        const root = 28 + ((p.root - 4 + 12) % 12);
        const minor = /^(min|m7|m6|m7b5|dim)$/.test(p.qid);
        const iv = { R: 0, 3: minor ? 3 : 4, 5: p.qid === 'dim' || p.qid === 'm7b5' ? 6 : 7, 6: 9, b7: 10, 8: 12 }[tok];
        return root + iv;
      }
      function cutGtr(t) { voices.gtr.forEach((c) => c(t)); voices.gtr = []; }
      function guitar(kind, name, t, k, power, stepDur) {
        const v = voicing(name); if (!v) return;
        let m = Chords.midi(v);
        if (power) { const r = bassMidi(name, 'R') + 12; m = [r, r + 7, r + 12]; }
        if (kind === 'A') { const order = [0, 2, 1, 3, 2, 4, 3, 5]; voices.gtr.push(Audio2.pluck(m[Math.min(order[(k / 2) % 8 | 0], m.length - 1)], t, 0.55)); return; }
        cutGtr(t);
        const up = kind === 'U' || kind === 'u';
        const list = up ? m.slice(-4).reverse() : m;
        const short = kind === 'd' || kind === 'u';
        list.forEach((n, i) => { const c = Audio2.pluck(n, t + i * (short ? 0.008 : 0.016), (up ? 0.42 : 0.55) * (power ? 1.1 : 1)); voices.gtr.push(c); if (short) c(t + stepDur * 0.9); });
      }
      function loopRange() {
        if (opts.loop.startsWith('s:')) {
          const nm = opts.loop.slice(2);
          const idx = bars.map((b, i) => (b.sec === nm ? i : -1)).filter((i) => i >= 0);
          return [idx[0], idx[idx.length - 1]];
        }
        return [0, bars.length - 1];
      }
      function play() {
        if (!bars.length) return;
        Audio2.ensure();
        const S = STYLES[cur.style];
        const spb = S.sub * 4;
        const [lo, hi] = loopRange();
        let bar = startBar >= lo && startBar <= hi ? startBar : lo;
        const ci = opts.countIn ? spb : 0;
        let ending = false;
        playing = true; $('#play').textContent = '■ Stop';
        drawBeatDots(S);
        Audio2.transport.start({
          bpm: cur.bpm, sub: S.sub,
          onStep(step, t) {
            if (ending) return;
            const stepDur = 60 / cur.bpm / S.sub;
            if (step < ci) {
              if (step % S.sub === 0) { Audio2.drum('rim', t, step === 0 ? 1 : 0.7); showBeat(step / S.sub, t, 'Count-in'); }
              return;
            }
            const k = (step - ci) % spb;
            if (k === 0 && step > ci) { bar++; if (bar > hi) { if (opts.loop === 'none') { ending = true; setTimeout(stop, Audio2.transport.delayFor(t)); return; } bar = lo; } }
            const B = bars[bar];
            const half = B.chords.length > 1 && k >= spb / 2;
            const chord = B.chords[half ? 1 : 0];
            if (opts.drums) {
              if (S.kick[k] !== '.') Audio2.drum('kick', t, 0.9);
              if (S.snare[k] === 'x') Audio2.drum('snare', t, 0.8); else if (S.snare[k] === 'r') Audio2.drum('rim', t, 0.8);
              if (S.hat[k] === 'x') Audio2.drum('hat', t, k % S.sub === 0 ? 0.9 : 0.6); else if (S.hat[k] === 'o') Audio2.drum('hat', t, 0.35);
            }
            if (opts.bass) {
              let tok = S.bass[k];
              if (B.chords.length > 1 && k === spb / 2) tok = tok || 'R';
              if (tok) { const m = bassMidi(chord, tok); if (voices.bass) voices.bass(t); voices.bass = Audio2.pluck(m, t, 0.95, { lp: 700 }); }
            }
            if (opts.gtr) {
              let g = S.gtr[k];
              if (B.chords.length > 1 && k === spb / 2 && g === '.') g = S.gtr[0] === '.' ? '.' : S.gtr[0];
              if (g !== '.') guitar(g, chord, t, k, !!S.power, stepDur);
            }
            if (k % S.sub === 0) {
              const beat = k / S.sub;
              setTimeout(() => {
                if (!playing) return;
                if (beat === 0 || (half && k === spb / 2)) showBar(bar, chord);
                showBeat(beat, null, B.sec);
              }, Audio2.transport.delayFor(t));
            }
          },
        });
      }
      function drawBeatDots() { const b = $('#beats'); b.innerHTML = ''; for (let i = 0; i < 4; i++) b.appendChild(App.h(`<span class="mb${i === 0 ? ' acc' : ''}">${i + 1}</span>`)); }
      function showBeat(beat, _t, label) {
        host.querySelectorAll('#beats .mb').forEach((e, i) => e.classList.toggle('now', i === beat));
        if (label === 'Count-in') { $('#nowSec').textContent = 'Count-in…'; }
      }
      function showBar(i, chord) {
        host.querySelectorAll('.cbar').forEach((x) => x.classList.toggle('now', +x.dataset.i === i));
        $('#nowSec').textContent = bars[i].sec + ` · bar ${i + 1} of ${bars.length}`;
        $('#nowChord').textContent = chord;
        const [lo, hi] = loopRange();
        const nb = bars[i + 1 > hi ? lo : i + 1];
        $('#nextChord').textContent = 'Next: ' + (bars[i].chords.length > 1 && chord === bars[i].chords[0] ? bars[i].chords[1] : nb.chords[0]);
      }
      function stop() {
        Audio2.transport.stop(); playing = false;
        const c = Audio2.ctx; if (c) { cutGtr(c.currentTime); if (voices.bass) voices.bass(c.currentTime); voices.bass = null; }
        const pb = $('#play'); if (!pb) return;
        pb.textContent = '▶ Play';
        host.querySelectorAll('.cbar.now, #beats .now').forEach((e) => e.classList.remove('now'));
        $('#nowSec').textContent = 'Ready'; $('#nowChord').textContent = '–'; $('#nextChord').textContent = '';
      }
      $('#play').addEventListener('click', () => (playing ? stop() : play()));
      this._stop = stop;
      this._key = (e) => {
        if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) return;
        e.preventDefault(); playing ? stop() : play();
      };
      window.addEventListener('keydown', this._key);

      drawBeatDots(); loadSong();
    },
    unmount() { if (this._stop) this._stop(); window.removeEventListener('keydown', this._key); },
  });
})();
