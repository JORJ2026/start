/* Tuner: reference tones for each string + how to tune by ear */
App.register({
  id: 'tuner', title: 'Tuner', icon: '🎚️', order: 5,
  blurb: 'Reference tones for every string and tuning, plus how to tune by ear.',
  mount(host) {
    const progress = Store.get('progress', {}); progress.tuner = true; Store.set('progress', progress);
    let tuningKey = Store.get('tuning', 'standard');
    let stopTone = null; let active = -1; let mode = 'pluck'; let loopTimer = null;

    host.appendChild(App.h(`<div>
      <div class="card">
        <h2>Tuner</h2>
        <p>Pick a string to hear its target pitch, then turn your tuning peg until your guitar matches. Keep the reference playing while you turn. When the two sounds stop "wobbling" against each other, you're in tune.</p>
        <div class="controls">
          <label>Tuning <select id="tsel"></select></label>
          <label>Sound <span id="modeSeg"></span></label>
        </div>
        <div class="tuner-strings" id="strs"></div>
        <p class="hint" style="margin:12px 0 0">Tuning by microphone isn't possible on this page, so tune by ear with these tones. With practice you'll hear even small differences.</p>
      </div>
      <div class="grid cols2" style="margin-top:16px">
        <div class="card">
          <h3>Tune by ear: the 5th-fret method</h3>
          <ol class="steps">
            <li>Tune the low E (6th) string to the reference tone.</li>
            <li>Press the 6th string at <b>fret 5</b>. That's an A: tune the open 5th string to match it.</li>
            <li>Press the 5th string at fret 5 (D) and tune the open 4th string to it.</li>
            <li>Press the 4th string at fret 5 (G) and tune the open 3rd string.</li>
            <li>Press the 3rd string at <b>fret 4</b> (B, the exception!) and tune the open 2nd string.</li>
            <li>Press the 2nd string at fret 5 (E) and tune the open 1st string.</li>
          </ol>
          <div class="btn-row" id="pairs"></div>
        </div>
        <div class="card">
          <h3>Tuning tips</h3>
          <ul class="steps">
            <li><b>Tune up to the note.</b> If you're sharp, go below the note, then come back up. This keeps the string from slipping.</li>
            <li><b>Listen for beats.</b> Two almost-matching notes make a slow "wah-wah" pulse. The slower it gets, the closer you are.</li>
            <li><b>Check with a chord.</b> Strum an open E or G when you're done. If something sounds sour, retune that string.</li>
            <li><b>New strings stretch.</b> Expect to retune often for the first few days.</li>
          </ul>
        </div>
      </div>
    </div>`));

    const sel = host.querySelector('#tsel');
    Object.keys(Theory.TUNINGS).forEach((k) => { const o = document.createElement('option'); o.value = k; o.textContent = Theory.TUNINGS[k].name; sel.appendChild(o); });
    sel.value = tuningKey;
    sel.addEventListener('change', () => { tuningKey = sel.value; Store.set('tuning', tuningKey); stop(); draw(); });
    App.seg(host.querySelector('#modeSeg'), [{ label: 'Plucked (repeats)', value: 'pluck' }, { label: 'Steady tone', value: 'tone' }], mode, (v) => { mode = v; const a = active; stop(); if (a >= 0) start(a); });

    function midiOf(s) { return Theory.TUNINGS[tuningKey].midi[s]; }
    function stop() {
      if (stopTone) stopTone(); stopTone = null;
      clearInterval(loopTimer); loopTimer = null; active = -1;
      host.querySelectorAll('.tstr').forEach((b) => b.classList.remove('on'));
    }
    function start(s) {
      stop(); active = s;
      const m = midiOf(s);
      if (mode === 'tone') stopTone = Audio2.tone(Theory.freq(m));
      else { Audio2.pluck(m); loopTimer = setInterval(() => Audio2.pluck(m), 1800); }
      host.querySelectorAll('.tstr')[5 - s].classList.add('on');
    }
    function draw() {
      const box = host.querySelector('#strs'); box.innerHTML = '';
      for (let s = 5; s >= 0; s--) {
        const m = midiOf(s);
        const b = App.h(`<button class="tstr"><span class="tnum">${Theory.stringLabels[s]}</span><span class="tnote">${Theory.noteWithOctave(m, /Eb|half/.test(tuningKey) || tuningKey === 'halfdown')}</span><span class="thz">${Theory.freq(m).toFixed(1)} Hz</span><span class="tline" style="height:${1 + (5 - s) * 0.6}px"></span></button>`);
        b.addEventListener('click', () => (active === s ? stop() : start(s)));
        box.appendChild(b);
      }
    }
    // reference pairs for the 5th-fret method (standard tuning)
    const pairs = host.querySelector('#pairs');
    [[0, 5, 1], [1, 5, 2], [2, 5, 3], [3, 4, 4], [4, 5, 5]].forEach(([s, f, t]) => {
      const std = Theory.TUNINGS.standard.midi;
      const b = App.h(`<button class="btn sm">${Theory.stringLabels[s]}@${f} → ${Theory.stringLabels[t]} open</button>`);
      b.addEventListener('click', () => { Audio2.pluck(std[s] + f); setTimeout(() => Audio2.pluck(std[t]), 700); });
      pairs.appendChild(b);
    });
    this._stop = stop;
    draw();
  },
  unmount() { if (this._stop) this._stop(); },
});
