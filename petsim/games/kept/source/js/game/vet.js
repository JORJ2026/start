/* KEPT — Vet Mode: the night shift at the clinic. Examine, diagnose, treat. Some patients are not animals. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util, D = () => K.data;
  const V = (K.vet = { patient: null });
  const vs = () => K.game.state.vet;

  V.startShift = function () {
    const st = K.game.state;
    st.vet = st.vet || { cash: 0, rep: 50, shift: 0, treated: 0, failed: 0, best: 0 };
    vs().shift++;
    vs().queue = [];
    const r = U.rng(Date.now() % 100000);
    const species = D().species.map(s => s.id);
    for (let i = 0; i < 6; i++) {
      const sid = species[Math.floor(r() * species.length)];
      const breeds = D().breeds[sid]; const b = breeds[Math.floor(r() * breeds.length)];
      const ails = D().ailmentsFor(sid); const a = ails.length ? ails[Math.floor(r() * ails.length)] : D().ailmentById.worms;
      vs().queue.push({ breed: b.id, ailment: a.id, owner: OWNERS[Math.floor(r() * OWNERS.length)], name: NAMES[Math.floor(r() * NAMES.length)] });
    }
    if (vs().shift >= 2 && K.gfx.s.horror) { const i = 2 + Math.floor(r() * 4); vs().queue[i].ailment = 'hollow'; vs().queue[i].owner = 'No owner. Left on the step.'; }
    vs().shiftCash = 0; vs().idx = 0; vs().shiftOk = 0;
    K.game.state.time = 23 * 60;
    K.ui.chapterCard('Night Shift ' + vs().shift, 'Six patients tonight. Examine each one, choose a diagnosis and a treatment. Tests cost the client money and cut into your fee.\n\nIf something comes in without an owner, read its chart very carefully.', () => V.next());
  };
  V.resume = function () { if (!vs() || !vs().queue || vs().idx >= vs().queue.length) V.startShift(); else V.spawn(vs().queue[vs().idx]); };
  V.next = function () {
    V.clearPatient();
    if (vs().idx >= vs().queue.length) { V.endShift(); return; }
    V.spawn(vs().queue[vs().idx]);
  };
  V.spawn = function (q) {
    const W = K.game.world;
    const breed = D().breedById[q.breed];
    const a = D().ailmentById[q.ailment];
    const model = new K.Animal(breed);
    const big = model.P.height > 0.55 || (model.length || 0) > 1.4;
    if (big) model.root.position.set(4, 0, 2.2); else model.root.position.copy(W.examTop);
    if (model.P.plan === 'snake' && !big) model.root.position.y = W.examTop.y;
    model.root.rotation.y = Math.PI / 2 + (Math.random() - 0.5) * 0.4;
    if (model.P.plan === 'fish') { model.root.position.y += 0.15; }
    W.scene.add(model.root);
    V.patient = { q, breed, a, model, found: {}, cost: 0, hollow: q.ailment === 'hollow', t: 0 };
    if (V.patient.hollow) { model.P.shine = '#e8e8e8'; }
    K.ui.openVet();
    K.audio.creak(0.06);
  };
  V.clearPatient = function () { if (V.patient) { V.patient.model.dispose(); V.patient = null; } };
  V.useTool = function (id) {
    const p = V.patient; if (!p) return;
    const tool = D().TOOLS.find(t => t.id === id);
    if (p.found[id]) return;
    p.found[id] = p.a.findings[id] || (id === 'temp' ? 'Normal: ' + D().NORMAL_TEMP[p.breed.species] + '.' : 'Unremarkable.');
    p.cost += tool.cost;
    K.game.advance(tool.time * 10);
    if (id === 'xray') { const W = K.game.world; W.lightboxMat.color.setHex(0xd8e8ff); setTimeout(() => { if (W.lightboxMat) W.lightboxMat.color.setHex(0x1a1a1a); }, 6000); }
    if (p.hollow) { K.horror.bump(15); if (Math.random() < 0.5) K.horror.fire(Math.random() < 0.5 ? 'flicker' : 'whisper', {}); }
    K.audio.click();
  };
  V.options = function () {
    const p = V.patient; if (!p) return { diag: [], tx: [] };
    if (p.opts) return p.opts;
    const r = U.rng(U.hash(p.q.breed + p.q.ailment));
    let pool = D().ailmentsFor(p.breed.species).filter(a => a.id !== p.a.id);
    if (pool.length < 4) pool = pool.concat(D().ailments.filter(a => a.id !== p.a.id && pool.indexOf(a) < 0));
    const wrong = U.shuffle(r, pool).slice(0, 4);
    const diag = U.shuffle(r, wrong.concat([p.a]).concat(p.hollow ? [] : Math.random() < 0.3 ? [D().HOLLOW] : []));
    const tx = U.shuffle(r, wrong.slice(0, 3).map(a => a.tx).concat([p.a.tx]));
    p.opts = { diag, tx };
    return p.opts;
  };
  V.submit = function (diagId, tx) {
    const p = V.patient; if (!p) return;
    const okD = diagId === p.a.id, okT = tx === p.a.tx;
    let pay = 0, msg;
    if (p.hollow) {
      if (okD && okT) { pay = 666; msg = 'You carry it back to the doorstep. When you look again, the step is empty and the night is very quiet. Someone left an envelope: $666.'; vs().rep += 5; K.extras.unlock('hollow'); }
      else { msg = 'You treat it. It sits up. It thanks you, in your own voice. Then the lights go out.'; K.horror.fire('blackout', {}); K.horror.fire('figure', {}); K.audio.stinger(); vs().rep -= 15; vs().failed++; }
    } else if (okD && okT) { pay = Math.max(30, 80 + p.a.sev * 45 - p.cost); vs().rep = Math.min(100, vs().rep + 4); vs().treated++; vs().shiftOk = (vs().shiftOk || 0) + 1; K.extras.unlock('vet1'); msg = 'Correct: ' + p.a.name + '. ' + p.q.name + ' will be okay. Fee: $' + pay + '.'; }
    else if (okD) { pay = Math.max(10, Math.round((60 + p.a.sev * 20 - p.cost) / 2)); vs().rep += 1; msg = 'Right diagnosis (' + p.a.name + '), wrong plan. The correct treatment: ' + p.a.tx + '. Fee: $' + pay + '.'; }
    else { vs().rep = Math.max(0, vs().rep - 6); vs().failed++; msg = 'Misdiagnosis. It was ' + p.a.name + '. Correct treatment: ' + p.a.tx + '.'; }
    if (!p.hollow && pay) pay = Math.round(pay * Math.max(0.5, 1 - p.t / 400) * (vs().rep >= 80 ? 1.2 : 1));
    vs().seen = vs().seen || {}; vs().seen[p.a.id] = 1;
    vs().cash += pay; vs().shiftCash += pay; K.game.earn(pay);
    if (pay) K.audio.coin(); else K.audio.error();
    vs().idx++;
    K.ui.vetResult(msg, () => V.next());
    K.game.save(true);
  };
  V.endShift = function () {
    vs().best = Math.max(vs().best, vs().shiftCash);
    if ((vs().shiftOk || 0) >= 6) K.extras.unlock('vetperfect');
    K.ui.chapterCard('Shift ' + vs().shift + ' over', 'Earned tonight: $' + vs().shiftCash + '\nTotal earned: $' + vs().cash + '\nReputation: ' + vs().rep + '/100\nPatients treated: ' + vs().treated + '   Misdiagnosed: ' + vs().failed + '\n\nThe fluorescent tube buzzes. The waiting room door is open again.', () => V.startShift());
    K.game.save(true);
  };
  V.update = function (dt, t) {
    const p = V.patient; if (!p) return;
    p.t += dt;
    const W = K.game.world, P = K.player;
    const hp = new THREE.Vector3(P.pos.x, P.height, P.pos.z);
    p.model.update(dt, t, { speed: 0, pose: p.a.sev >= 3 ? 'lie' : 'sit', look: Math.sin(p.t * 0.4) > -0.3 ? hp : null, uncanny: p.hollow ? 1 : 0, shine: P.flashOn ? 0.5 : 0, vocal: Math.sin(p.t * 3) > 0.995 ? 1 : 0 });
    void W;
  };

  const OWNERS = ['Mrs. Abernathy (worried, wringing her hands)', 'A tired student', 'Mr. Kowalski, who will not sit down', 'A child with a parent asleep in the car', 'Dr. Hale, a retired surgeon', 'A night-shift nurse', 'A wildlife rehabber in muddy boots', 'Someone who keeps looking at the window'];
  const NAMES = ['Biscuit', 'Moth', 'Pepper', 'Juniper', 'Sir Reginald', 'Bean', 'Ash', 'Clover', 'Wednesday', 'Pumpkin', 'Hush', 'Echo', 'Marlow', 'Pip', 'Nyx', 'Waffles'];
})(window.K);
