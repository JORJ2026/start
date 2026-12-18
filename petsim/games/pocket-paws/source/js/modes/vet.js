// Vet mode: a waiting room full of pets & owners. Call a patient, walk them back to the exam room,
// examine (hands-on tools), diagnose and treat, then send them home past the front desk.
(function () {
  const PS = window.PS;
  const U = PS.util;
  const V = PS.vetMode = { patient: null, own: null };
  const OWNERS = ['Uncle Ned', 'Auntie Marigold', 'Little Theo', 'Captain Biscuit', 'Ranger Fern', 'Mrs. Crumb', 'Professor Hob', 'Grandma Koi', 'Dr. Sol\'s intern', 'Rosie & Max', 'Mr. Pockets', 'Coach Brenda'];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const W = () => PS.world;
  const LAP = ['fish', 'axolotl', 'hamster', 'mouse', 'frog'];
  const SHOULDER = ['bird'];

  function panel() { return document.getElementById('vetpanel'); }

  // ================= lobby / waiting room =================
  // game-time timers (pause-aware, and stepped by V.update)
  function later(fn, ms) { L.timers.push({ t: ms / 1000, fn }); }
  const L = V.lobby = { timers: [], on: false, queue: [], cur: null, vet: null, arriveT: 0, tableBusy: false, phase: 'lobby', own: false, sig: '' };
  let uid = 0;

  function actor(kind, ref) {
    const a = { kind, ref, path: [], spd: 2, done: null, walking: false, sit: false, waveT: 0, talkT: 0, arc: null, carriedBy: null, carryMode: null };
    a.root = () => kind === 'pet' ? ref.model.root : ref.root;
    a.setH = h => { if (kind === 'pet') ref.heading = h; else ref.root.rotation.y = h; };
    a.getH = () => kind === 'pet' ? ref.heading : ref.root.rotation.y;
    return a;
  }
  function go(a, pts, spd, done) { a.path = pts.map(p => V3(p.x, 0, p.z)); a.spd = spd || 2.2; a.done = done || null; a.sit = false; }
  function hop(a, to, dur, done) { a.arc = { from: a.root().position.clone(), to: to.clone(), k: 0, dur: dur || 0.6, done }; a.path = []; }
  function step(a, dt) {
    const r = a.root();
    if (a.arc) {
      const c = a.arc; c.k += dt / c.dur; const k = Math.min(1, c.k);
      r.position.lerpVectors(c.from, c.to, k); r.position.y += Math.sin(k * Math.PI) * 0.6;
      if (k >= 1) { a.arc = null; const f = c.done; if (f) f(); }
      a.walking = false; return;
    }
    if (a.carriedBy) {
      const o = a.carriedBy.root(), off = a.carryMode === 'shoulder' ? V3(0.27, 1.32 * (a.carriedBy.ref.look.h || 1), 0) : a.carriedBy.sit ? V3(0, 0.66, 0.3) : V3(0, 0.82, 0.36);
      const wp = o.localToWorld(off); r.position.copy(wp); a.setH(a.carriedBy.getH()); a.walking = false; return;
    }
    if (!a.path.length) { a.walking = false; return; }
    const t = a.path[0], dx = t.x - r.position.x, dz = t.z - r.position.z, d = Math.hypot(dx, dz);
    if (d < 0.06) { a.path.shift(); if (!a.path.length) { a.walking = false; const f = a.done; a.done = null; if (f) f(); } return; }
    let h = Math.atan2(dx, dz), cur = a.getH(), diff = h - cur; while (diff > Math.PI) diff -= 6.283; while (diff < -Math.PI) diff += 6.283;
    a.setH(cur + diff * Math.min(1, dt * 10));
    const s = Math.min(d, a.spd * dt); r.position.x += dx / d * s; r.position.z += dz / d * s; a.walking = true;
  }
  const seatPos = i => ({ x: W().SEATS[i][0], z: W().SEATS[i][1] + 0.12 });
  const seatFront = i => ({ x: W().SEATS[i][0], z: W().SEATS[i][1] + 0.95 });
  const freeSeat = () => { for (let i = 0; i < W().SEATS.length; i++) if (!L.queue.some(e => e.seat === i && e.state !== 'gone')) return i; return -1; };

  function makePerson(look) { const p = PS.people.build(look); W().scene.add(p.root); return p; }
  function spawnVet() {
    if (L.vet) W().scene.remove(L.vet.ref.root);
    const look = PS.people.vetLook(L.own ? 'sol' : 'you'); const pr = makePerson(look);
    L.vet = actor('person', pr); L.vet.name = L.own ? 'Dr. Sol' : 'You';
    const H = W().EXAM.vetHome; pr.root.position.set(H.x, 0, H.z); pr.root.rotation.y = -0.6;
  }

  function makeEntry(opt = {}) {
    let d, cond, ownerName, emergency = false;
    if (opt.ownPet) { d = opt.ownPet.d; cond = d.sick ? PS.CONDITIONS.find(c => c.id === d.sick) : null; ownerName = 'You'; }
    else {
      const lvl = PS.game.state.vet.level;
      const pool = PS.SPECIES_ORDER.filter(id => lvl >= 2 || ['cat', 'dog', 'hamster', 'rat', 'bird', 'fish'].includes(id));
      const sp = U.pick(pool); const vi = Math.floor(Math.random() * PS.SPECIES[sp].variants.length);
      emergency = lvl >= 2 && Math.random() < 0.15;
      const conds = PS.conditionsFor(sp).filter(c => emergency ? c.severity >= 2 : c.severity <= Math.min(3, lvl));
      const cpool = conds.length ? conds : PS.conditionsFor(sp), fresh = cpool.filter(c => !L.queue.some(q => q.cond && q.cond.id === c.id));
      cond = U.pick(fresh.length ? fresh : cpool);
      d = PS.newPetData(sp, vi); d.stats.health = 60 - cond.severity * 10 - (emergency ? 20 : 0);
      ownerName = U.pick(OWNERS);
    }
    const e = { id: ++uid, d, cond, ownerName, emergency, patience: 100, state: 'arrive', seat: -1, look: opt.ownPet ? PS.people.randomLook('player-you') : PS.people.randomLook(Math.random()) };
    e.pet = new PS.Pet(d); e.pet.inClinic = true; e.pet.spawn(W().scene);
    e.person = makePerson(e.look);
    e.oA = actor('person', e.person); e.pA = actor('pet', e.pet);
    e.carry = LAP.includes(d.species) ? 'lap' : SHOULDER.includes(d.species) ? 'shoulder' : null;
    if (e.pet.sp.habitat === 'water') { e.bowl = new THREE.Mesh(PS.models.sphereGeo(), new THREE.MeshToonMaterial({ color: 0xbfeeff, transparent: true, opacity: 0.35, gradientMap: PS.models.gradient(), depthWrite: false })); e.bowl.scale.setScalar(0.32); W().scene.add(e.bowl); }
    if (e.carry) { e.pA.carriedBy = e.oA; e.pA.carryMode = e.carry; }
    makeTag(e);
    return e;
  }
  function placeSeated(e, i) {
    e.seat = i; const s = seatPos(i), f = seatFront(i);
    e.person.root.position.set(s.x, 0, s.z); e.person.root.rotation.y = 0; e.oA.sit = true;
    if (!e.carry) { e.pet.model.root.position.set(f.x + 0.15, 0, f.z); e.pet.heading = 0; e.pA.sit = true; }
    e.state = 'wait';
  }
  function arrive(e) {
    const i = freeSeat(); if (i < 0) return false;
    e.seat = i; const O = W().OUTSIDE, D = W().FRONT_DOOR, s = seatPos(i), f = seatFront(i);
    e.person.root.position.set(O.x, 0, O.z); e.pet.model.root.position.set(O.x + 0.6, 0, O.z + 0.4);
    const spd = e.emergency ? 3.4 : 2;
    go(e.oA, [D, { x: s.x, z: 1.4 }, f, s], spd, () => { e.oA.setH(0); e.oA.sit = true; e.state = 'wait'; });
    if (!e.carry) go(e.pA, [D, { x: s.x + 0.6, z: 1.6 }, { x: f.x + 0.15, z: f.z }], spd * 0.95, () => { e.pA.setH(0); e.pA.sit = true; });
    e.state = 'arriving';
    if (e.emergency) { PS.ui.toast(`🚨 Emergency! ${e.ownerName} rushes in with ${e.d.name}!`); PS.audio && PS.audio.sfx('alert'); }
    else PS.ui.toast(`🔔 ${e.ownerName} arrives with ${e.d.name} the ${PS.SPECIES[e.d.species].name.toLowerCase()}.`);
    return true;
  }

  // floating name + mood tags
  function makeTag(e) {
    const el = document.createElement('div'); el.className = 'pet-tag vet-tag';
    el.innerHTML = '<div class="bubble"></div><div class="nm"></div><div class="say" style="display:none"></div>';
    el.addEventListener('click', () => V.takeBack(e)); document.getElementById('tags').appendChild(el); e.tag = el;
  }
  function say(e, txt, sec = 3) { if (!e.tag) return; const s = e.tag.querySelector('.say'); s.textContent = txt; s.style.display = ''; e.sayT = sec; e.oA.talkT = Math.min(sec, 2); }
  function mood(e) { if (L.own) return '🙂'; const p = e.patience; return (e.emergency ? '🚨' : '') + (p > 60 ? '🙂' : p > 30 ? '😐' : '😠'); }
  function updTag(e, dt) {
    if (!e.tag) return;
    const show = W().mode === 'clinic' && !PS.ui.hideTags && e.state !== 'gone';
    if (!show) { e.tag.style.display = 'none'; return; }
    const p = e.person.head.getWorldPosition(V3()); p.y += 0.55; const sc = W().toScreen(p);
    e.tag.style.display = sc.vis ? '' : 'none'; e.tag.style.transform = `translate(${sc.x}px, ${sc.y}px) translate(-50%, -100%)`;
    const b = e.tag.querySelector('.bubble'), m = e.state === 'wait' || e.state === 'arriving' ? mood(e) : e.state === 'leaving' ? '👋' : '';
    if (b.textContent !== m) b.textContent = m; b.style.display = m ? '' : 'none';
    const nm = `${PS.SPECIES[e.d.species].icon} ${e.d.name} · ${e.ownerName}`; const n = e.tag.querySelector('.nm'); if (n.textContent !== nm) n.textContent = nm;
    if (e.sayT > 0) { e.sayT -= dt; if (e.sayT <= 0) e.tag.querySelector('.say').style.display = 'none'; }
    e.tag.classList.toggle('sel', L.cur === e);
  }
  function removeEntry(e) {
    e.state = 'gone';
    e.pet.despawn(); if (e.person.root.parent) e.person.root.parent.remove(e.person.root);
    if (e.bowl && e.bowl.parent) e.bowl.parent.remove(e.bowl);
    if (e.tag) e.tag.remove();
    L.queue = L.queue.filter(x => x !== e);
    if (L.cur === e) L.cur = null;
    V.renderLobby(true);
  }

  V.lobbyStart = function (opt = {}) {
    V.lobbyStop();
    L.on = true; L.own = !!opt.ownPet; L.phase = 'lobby'; L.tableBusy = false; L.cur = null; L.arriveT = 6;
    W().setScene('clinic'); W().lobbyView();
    spawnVet();
    if (opt.ownPet) {
      const e = makeEntry({ ownPet: opt.ownPet }); L.queue.push(e); placeSeated(e, 2);
      later(() => { if (L.on && L.queue.includes(e)) { say(e, 'Here for a check-up!', 2); PS.ui.toast(`🦎 Dr. Sol: "${e.d.name}? Come on back!"`); later(() => V.takeBack(e, true), 900); } }, 900);
    } else {
      const n = 3; for (let i = 0; i < n; i++) { const e = makeEntry(); L.queue.push(e); placeSeated(e, [1, 2, 3][i]); }
    }
    V.renderLobby(true);
  };
  V.lobbyStop = function () {
    L.queue.slice().forEach(removeEntry); L.queue = [];
    if (L.vet && L.vet.ref.root.parent) L.vet.ref.root.parent.remove(L.vet.ref.root);
    L.vet = null; L.on = false; L.cur = null; V.patient = null; L.timers = [];
    if (PS.activity && PS.activity.cur && PS.activity.cur.p.inClinic) PS.activity.end(false);
  };

  // call a waiting patient: you walk over, the owner explains, then everyone walks back to the exam room
  V.takeBack = function (e, auto) {
    if (!L.on || !e || e.state !== 'wait') { if (e && e.state === 'arriving') PS.ui.toast('Let them sit down first! 🪑'); return; }
    if (L.cur || L.tableBusy) { PS.ui.toast(L.cur ? 'Finish the current patient first! 🩺' : 'The exam table is still being cleared…'); return; }
    L.cur = e; e.state = 'called'; L.phase = 'fetch'; L.tableBusy = true;
    PS.audio && PS.audio.sfx('click');
    const vet = L.vet, f = seatFront(e.seat), Ex = W().EXAM, CD = W().CLINIC_DOOR, T = W().CLINIC_TABLE;
    W().cam.follow = vet.ref.root; W().cam.dist = 7.5; W().cam.pitch = 0.45; W().cam.yaw = 0.15;
    go(vet, [{ x: f.x - 0.5, z: f.z + 0.7 }], 3, () => {
      vet.setH(Math.PI * 0.85); vet.waveT = 1.2; e.oA.sit = false; e.pA.sit = false;
      say(e, e.cond ? `"${e.cond.complaint}"` : '"Just a routine check-up, please!"', 3.2);
      PS.audio && PS.audio.voice(e.d.species);
      later(() => {
        if (!L.on || L.cur !== e) return;
        const doorIn = { x: CD.x + 0.8, z: CD.z }, doorOut = { x: CD.x - 0.8, z: CD.z };
        go(vet, [{ x: f.x, z: 1.5 }, doorIn, doorOut, Ex.vet], 2.4, () => vet.setH(0));
        later(() => go(e.oA, [{ x: f.x, z: 1.6 }, doorIn, doorOut, Ex.owner], 2.2, () => {
          e.oA.setH(-2.2);
          if (e.carry) { // owner lifts the little one onto the table
            e.pA.carriedBy = null; hop(e.pA, V3(T.x, T.y + (e.pet.sp.habitat === 'water' ? 0.3 : 0), T.z), 0.6, onTable);
          }
        }), 500);
        if (!e.carry) later(() => go(e.pA, [{ x: f.x + 0.3, z: 1.4 }, doorIn, doorOut, Ex.hop], 2.3, () => { e.pA.setH(-2.3); later(() => hop(e.pA, V3(T.x, T.y, T.z), 0.55, onTable), 250); }), 900);
      }, auto ? 900 : 1500);
    });
    function onTable() {
      if (!L.on || L.cur !== e) return;
      e.pet.heading = 0.5; e.pA.sit = false; e.state = 'exam'; L.phase = 'exam';
      W().examView(); V.setPatient(e);
      PS.ui.toast(`🩺 ${e.d.name} is on the table. Time for the exam!`);
    }
    V.renderLobby(true);
  };

  // after the visit: hop down, pay at the desk, wave goodbye, out the front door
  V.sendHome = function () {
    const e = L.cur; if (!e) { V.patient = null; V.renderLobby(true); return; }
    const P = V.patient; V.patient = null; L.cur = null; L.phase = 'lobby'; e.state = 'leaving';
    if (PS.activity && PS.activity.cur && PS.activity.cur.p === e.pet) PS.activity.end(false);
    const Ex = W().EXAM, CD = W().CLINIC_DOOR, D = W().DESK, FD = W().FRONT_DOOR, O = W().OUTSIDE;
    const doorOut = { x: CD.x - 0.8, z: CD.z }, doorIn = { x: CD.x + 0.8, z: CD.z }, pay = { x: D.x, z: D.z - 0.95 };
    const cured = P && P.phase === 'done';
    W().lobbyView();
    const leave = () => {
      go(e.oA, [doorOut, doorIn, pay], 2.2, () => {
        e.oA.setH(0); e.oA.waveT = 1.4; say(e, L.own ? 'Thanks, Dr. Sol!' : cured ? 'Thank you, Doctor! 💖' : 'Thanks for checking!', 2.2);
        PS.world.burst(V3(D.x, 1.6, D.z), '🔔', 4); PS.audio && PS.audio.sfx('coin');
        later(() => go(e.oA, [FD, O], 2.2, () => { removeEntry(e); if (L.own) V.closeOwn(); }), 1300);
      });
      if (!e.carry) go(e.pA, [doorOut, doorIn, { x: pay.x + 0.6, z: pay.z - 0.3 }, FD, O], 2, null);
      later(() => { L.tableBusy = false; }, 1200);
    };
    if (e.carry) hop(e.pA, e.oA.root().localToWorld(V3(0, 0.82, 0.36)), 0.5, () => { e.pA.carriedBy = e.oA; leave(); });
    else hop(e.pA, V3(Ex.hop.x, 0, Ex.hop.z), 0.5, leave);
    go(L.vet, [doorOut, doorIn, W().EXAM.vetHome], 2.4, () => L.vet.setH(-0.6));
    if (!L.own) { e.pet.doHappy(3); }
    V.renderLobby(true);
  };

  function walkOut(e) {
    e.state = 'leaving'; e.oA.sit = false; e.pA.sit = false;
    say(e, '😤 We\'ve waited too long!', 2.5);
    const s = seatFront(e.seat), FD = W().FRONT_DOOR, O = W().OUTSIDE;
    go(e.oA, [{ x: s.x, z: 1.5 }, FD, O], 2.4, () => removeEntry(e));
    if (!e.carry) go(e.pA, [{ x: s.x + 0.5, z: 1.7 }, FD, O], 2.3, null);
    const vs = PS.game.state.vet; vs.streak = 0; vs.walkouts = (vs.walkouts || 0) + 1;
    PS.ui.toast(`😤 ${e.ownerName} got tired of waiting and left with ${e.d.name}. (Streak reset)`, 'warn');
    V.renderLobby(true);
  }

  V.startCareer = function () { V.own = null; V.lobbyStart(); };

  V.openOwn = function (pet) {
    const G = PS.game;
    if (V.own || V.patient || L.on) { PS.ui.toast(`${pet.d.name} will see the vet after the current visit.`); return; }
    V.own = { petId: pet.d.id };
    if (PS.walkMode && PS.walkMode.on) PS.walkMode.stop(true);
    G.pets.forEach(p => { p.model.root.visible = false; if (p.tag) p.tag.style.visibility = 'hidden'; });
    document.body.classList.add('in-vet');
    V.lobbyStart({ ownPet: pet });
  };
  V.closeOwn = function () {
    const G = PS.game;
    V.lobbyStop(); V.clearPatient();
    G.pets.forEach(p => { p.model.root.visible = true; if (p.tag) p.tag.style.visibility = ''; });
    PS.world.setScene('island'); V.own = null; document.body.classList.remove('in-vet');
    G.select(G.selectedId); panel().innerHTML = ''; panel().style.display = 'none';
  };

  V.clearPatient = function () {
    if (V.patient && V.patient.pet && !(L.cur && L.cur.pet === V.patient.pet)) V.patient.pet.despawn();
    V.patient = null;
  };

  // instant: put a fresh patient straight on the table (used for quick play / tests)
  V.next = function () {
    if (L.cur) { const e = L.cur; L.cur = null; removeEntry(e); }
    V.clearPatient(); if (!L.on) { L.on = true; spawnVet(); }
    const e = makeEntry(); L.queue.push(e); L.cur = e; e.state = 'exam'; L.phase = 'exam'; L.tableBusy = true;
    e.pA.carriedBy = null; const T = W().CLINIC_TABLE;
    e.pet.model.root.position.set(T.x, T.y + (e.pet.sp.habitat === 'water' ? 0.3 : 0), T.z); e.pet.heading = 0.5;
    e.person.root.position.set(W().EXAM.owner.x, 0, W().EXAM.owner.z); e.person.root.rotation.y = -2.2;
    V.setPatient(e);
    if (e.emergency) { PS.ui.toast('🚨 EMERGENCY! Treat quickly for double pay!'); PS.audio && PS.audio.sfx('alert'); }
  };

  V.setPatient = function (e) {
    const pet = e.pet, cond = e.cond;
    if (pet.sp.body === 'bird') pet.model.root.position.y += 0.05;
    const vit = { hr: Math.round(80 + Math.random() * 60), temp: (38.4 + Math.random() * 0.6).toFixed(1), wt: (pet.sp.scale * (pet.variant.size || 1) * 10).toFixed(1) };
    if (cond && /fever|high/i.test(cond.findings.thermo || '')) vit.temp = (40 + Math.random()).toFixed(1);
    V.patient = { pet, cond, owner: e.ownerName, vit, examined: {}, log: [], phase: cond ? 'exam' : 'healthy', wrongDx: 0, wrongTx: 0, dxOpts: null, txOpts: null, start: performance.now(), hints: 0, emergency: e.emergency, entry: e };
    V.render();
  };

  // lobby panel (who's waiting)
  V.renderLobby = function (force) {
    if (V.patient || !L.on) return;
    const el = panel(); el.style.display = 'block';
    const waiting = L.queue.filter(e => e.state === 'wait' || e.state === 'arriving');
    const sig = waiting.map(e => e.id + e.state).join(',') + L.phase + (L.cur ? L.cur.id : '');
    if (!force && sig === L.sig) { waiting.forEach(e => { const b = el.querySelector(`[data-pat="${e.id}"]`); if (b) { b.style.width = Math.max(0, e.patience) + '%'; b.style.background = e.patience > 60 ? 'var(--teal)' : e.patience > 30 ? 'var(--yellow)' : 'var(--red)'; } }); const n = el.querySelector('#vnext'); if (n) n.textContent = Math.max(0, Math.ceil(L.arriveT)) + 's'; return; }
    L.sig = sig;
    const vs = PS.game.state.vet;
    el.innerHTML = `<div class="vet-head"><div class="vet-title">🏥 ${L.own ? 'Island Vet Clinic' : 'Dr. You\'s Clinic'} ${L.own ? '' : `<span class="chip">Lv ${vs.level}</span><span class="chip">Treated ${vs.treated}</span><span class="chip">🔥 ${vs.streak}</span>`}</div>${L.own ? '<button class="btn ghost sm" data-act="home">✕</button>' : ''}</div>
      <h4>🪑 Waiting room ${L.own ? '' : `<small class="muted">· next arrival in <b id="vnext">${Math.ceil(L.arriveT)}s</b></small>`}</h4>
      ${L.phase === 'fetch' ? `<p class="muted">Walking ${U.esc(L.cur.d.name)} back to the exam room… 🚶</p>` : ''}
      <div class="waitlist">${waiting.map(e => `<div class="wait-row ${e.emergency ? 'em' : ''}"><span class="pic">${PS.SPECIES[e.d.species].icon}</span>
        <div class="wr-main"><b>${U.esc(e.d.name)}</b> <small class="muted">${U.esc(PS.SPECIES[e.d.species].variants[e.d.v].name)} · ${U.esc(e.ownerName)}</small>
        <small class="wr-c">${e.state === 'arriving' ? '🚶 Arriving…' : U.esc(e.cond ? e.cond.complaint : 'Routine check-up')}</small>
        ${L.own ? '' : `<div class="pat"><i data-pat="${e.id}" style="width:${Math.max(0, e.patience)}%"></i></div>`}</div>
        <button class="btn primary sm" data-take="${e.id}" ${e.state !== 'wait' || L.cur ? 'disabled' : ''}>👋 Take back</button></div>`).join('') || '<p class="muted">Nobody is waiting right now. ☕ The next patient will arrive soon!</p>'}</div>
      ${L.own ? '' : '<p class="muted small">Tip: click a pet or owner in the waiting room to call them in. Don\'t keep them waiting too long! Emergencies 🚨 lose patience fast.</p><button class="btn ghost sm" data-act="ring">🛎️ Ring for the next patient</button>'}`;
    el.querySelectorAll('[data-take]').forEach(b => b.onclick = () => V.takeBack(L.queue.find(e => e.id === +b.dataset.take)));
    el.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      if (b.dataset.act === 'home') V.closeOwn();
      if (b.dataset.act === 'ring') { if (freeSeat() < 0) PS.ui.toast('The waiting room is full! 🪑'); else { const e = makeEntry(); L.queue.push(e); arrive(e); L.arriveT = 25; } }
    });
  };

  // click people/pets in the waiting room
  PS.bus.on('world:click', ({ x, y }) => {
    if (!L.on || W().mode !== 'clinic' || (PS.activity && PS.activity.cur)) return;
    const cands = L.queue.filter(e => e.state === 'wait');
    for (const e of cands) {
      const hits = W().raycast(x, y, [e.person.root, e.pet.model.root]);
      if (hits && hits.length && hits[0] && hits[0].object) { V.takeBack(e); return; }
    }
    if (L.phase === 'lobby' && !V.patient) { const g = W().groundPoint(x, y); if (g && g.x > 6.6 && g.x < 15.8 && g.z > -2.4 && g.z < 6) go(L.vet, [{ x: g.x, z: g.z }], 3); }
  });

  V.exam = function (toolId) {
    const P = V.patient; if (!P || P.phase !== 'exam' && P.phase !== 'healthy') return;
    if (P.examined[toolId]) return;
    const tool = PS.VET_TOOLS.find(t => t.id === toolId);
    let txt = PS.TOOL_NORMAL[toolId];
    if (P.cond && P.cond.findings[toolId]) txt = '⚠️ ' + P.cond.findings[toolId];
    if (toolId === 'water' && P.pet.sp.habitat !== 'water' && !P.pet.sp.envTest) txt = 'Water/environment test not needed for this patient.';
    if (toolId === 'thermo') txt += ` (${P.vit.temp}°C)`;
    if (toolId === 'scale') txt += ` (${P.vit.wt} kg)`;
    if (toolId === 'steth') txt += ` (HR ${P.vit.hr} bpm)`;
    P.examined[toolId] = true; P.log.push({ icon: tool.icon, name: tool.name, txt });
    if (['thermo', 'xray', 'blood', 'skin', 'otoscope', 'mouth'].includes(toolId) && P.pet.d.trait !== 'brave') P.pet.shiverT = 0.8; else P.pet.doHappy(0.6);
    PS.audio && PS.audio.sfx('click');
    PS.world.burst(P.pet.model.headTop.getWorldPosition(new THREE.Vector3()), tool.icon, 2);
    V.render();
  };

  // hint: reveals a tool that shows an abnormal finding (costs score)
  V.hint = function () {
    const P = V.patient; if (!P || !P.cond) return;
    const useful = Object.keys(P.cond.findings).filter(k => !P.examined[k]);
    if (!useful.length) { PS.ui.toast('You already found every clue — make your diagnosis!'); return; }
    P.hints++; const t = PS.VET_TOOLS.find(x => x.id === useful[0]);
    PS.ui.toast(`💡 Dr. Sol whispers: "Try the ${t.icon} ${t.name}…" (-15 score)`); P.hintTool = t.id; V.render();
  };
  V.toDiagnose = function () {
    const P = V.patient; P.phase = 'diagnose';
    if (!P.dxOpts) {
      const others = shuffle(PS.conditionsFor(P.pet.d.species).filter(c => c.id !== P.cond.id));
      const extra = shuffle(PS.CONDITIONS.filter(c => c.id !== P.cond.id && !others.includes(c)));
      P.dxOpts = shuffle([P.cond].concat(others.concat(extra).slice(0, 3)));
    }
    V.render();
  };
  V.diagnose = function (id) {
    const P = V.patient;
    if (id === P.cond.id) {
      P.phase = 'treat';
      const wrong = shuffle(Object.keys(PS.VET_TREATMENTS).filter(t => t !== P.cond.treatment)).slice(0, 3);
      P.txOpts = shuffle([P.cond.treatment].concat(wrong));
      PS.ui.toast('✅ Correct diagnosis!');
    } else { P.wrongDx++; P.dxOpts = P.dxOpts.filter(c => c.id !== id); PS.ui.toast('❌ Not quite — examine more and try again.'); P.pet.d.stats.health -= 5; }
    V.render();
  };
  V.treat = function (id) {
    const P = V.patient;
    if (id !== P.cond.treatment) { P.wrongTx++; P.txOpts = P.txOpts.filter(t => t !== id); PS.ui.toast('❌ That treatment won\'t help here.'); V.render(); return; }
    P.phase = 'done';
    const exams = Object.keys(P.examined).length;
    const secs = (performance.now() - P.start) / 1000; P.secs = Math.round(secs);
    const speed = Math.max(0, Math.round(40 - secs)); P.speed = speed;
    let score = 60 + (P.comforted ? 10 : 0) + P.cond.severity * 40 - Math.max(0, exams - 3) * 8 - P.wrongDx * 30 - P.wrongTx * 30 - P.hints * 15 + speed;
    if (P.emergency) score *= 2;
    score = Math.max(20, Math.round(score)); P.score = score;
    PS.game.stat('cured'); PS.audio && PS.audio.sfx('level');
    if (V.own) { const real = PS.game.pet(V.own.petId); if (real) real.journal(`Treated at the vet for ${P.cond.name}.`); }
    const cases = PS.game.state.cases; cases.unshift({ day: PS.game.state.day, name: P.pet.d.name, icon: P.pet.sp.icon, cond: P.cond.name, score, em: !!P.emergency }); cases.length = Math.min(cases.length, 30);
    P.pet.d.sick = null; P.pet.d.stats.health = Math.max(P.pet.d.stats.health, 85); P.pet.doHappy(4);
    PS.world.burst(P.pet.model.headTop.getWorldPosition(new THREE.Vector3()), '💖', 12);
    if (!V.own) {
      const vs = PS.game.state.vet; vs.treated++; vs.score += score;
      vs.streak = P.wrongDx + P.wrongTx === 0 ? vs.streak + 1 : 0; vs.best = Math.max(vs.best, vs.streak);
      const newLvl = 1 + Math.floor(vs.treated / 5); if (newLvl > vs.level) { vs.level = Math.min(newLvl, 10); PS.ui.toast(`🏅 Clinic level up! Level ${vs.level}`); }
      vs.high = Math.max(vs.high || 0, score);
      PS.game.earn(Math.round(score / 4 + vs.streak * 2), 'Patient treated');
    } else PS.game.earn(0);
    PS.game.save(); V.render();
  };


  V.render = function () {
    const el = panel(); const P = V.patient; if (!P) return V.renderLobby(true);
    el.style.display = 'block';
    const sp = P.pet.sp, v = P.pet.variant, vs = PS.game.state.vet;
    const lvl = V.own ? 1 : vs.level;
    const complaint = !P.cond ? 'Just here for a routine check-up! 🩺' : lvl >= 4 && Math.random() < 0.5 ? '"Something just seems off..." (owner is vague — examine carefully!)' : P.cond.complaint;
    if (P._complaint === undefined) P._complaint = complaint;
    let body = '';
    if (P.phase === 'exam' || P.phase === 'healthy') {
      body = `<h4>Examine <span class="timer" id="vtimer"></span></h4><div class="tools">${PS.VET_TOOLS.map(t => `<button class="tool ${P.examined[t.id] ? 'used' : ''} ${P.hintTool === t.id && !P.examined[t.id] ? 'hint' : ''}" data-tool="${t.id}">${t.icon}<span>${t.name}</span></button>`).join('')}</div>
        <div class="row">${P.cond ? '<button class="btn ghost sm" data-act="hint">💡 Hint (-15)</button>' : ''}<button class="btn ghost sm" data-act="comfort" title="Calm a nervous patient (+10 fear-free bonus)">🤚 Comfort${P.comforted ? ' ✓' : ''}</button></div>
        <div class="log">${P.log.map(l => `<div class="logline"><b>${l.icon} ${l.name}:</b> ${U.esc(l.txt)}</div>`).join('') || '<div class="muted">Pick a tool to begin the exam.</div>'}</div>
        ${P.phase === 'exam' ? `<button class="btn primary wide" data-act="dx" ${P.log.length ? '' : 'disabled'}>📝 Make a diagnosis</button>` : `<button class="btn primary wide" data-act="healthy">✅ Clean bill of health!</button>`}`;
    } else if (P.phase === 'diagnose') {
      body = `<h4>What's wrong?</h4><div class="log small">${P.log.map(l => `<div class="logline"><b>${l.icon}</b> ${U.esc(l.txt)}</div>`).join('')}</div>
        <div class="opts">${P.dxOpts.map(c => `<button class="btn opt" data-dx="${c.id}">${c.name}</button>`).join('')}</div>
        <button class="btn ghost" data-act="back">← Examine more</button>`;
    } else if (P.phase === 'treat') {
      body = `<h4>Diagnosis: ${P.cond.name}</h4><p class="muted">Choose the right treatment:</p>
        <div class="opts">${P.txOpts.map(t => `<button class="btn opt" data-tx="${t}">${PS.VET_TREATMENTS[t].icon} ${PS.VET_TREATMENTS[t].name}</button>`).join('')}</div>`;
    } else if (P.phase === 'done') {
      body = `<div class="result"><div class="big">🎉</div><h4>${U.esc(P.pet.d.name)} is on the mend!</h4>
        <p><b>${P.cond.name}</b> treated with ${PS.VET_TREATMENTS[P.cond.treatment].name}.</p>
        <p class="tip">💡 ${U.esc(P.cond.tip)}</p>${V.own ? '' : `<p>Score: <b>${P.score}</b>${P.emergency ? ' (🚨 ×2)' : ''}${P.comforted ? ' · 🤚 fear-free +10' : ''} · ⏱️ ${P.secs}s (+${P.speed} speed bonus)</p>`}
        <button class="btn primary wide" data-act="send">${V.own ? '🏝️ Head home' : '🏠 Send home'}</button></div>`;
    }
    el.innerHTML = `<div class="vet-head">
        <div class="vet-title">🏥 ${V.own ? 'Island Vet Clinic' : 'Dr. You\'s Clinic'} ${V.own ? '' : `<span class="chip">Lv ${vs.level}</span><span class="chip">Treated ${vs.treated}</span><span class="chip">🔥 ${vs.streak}</span>`}</div>
        ${V.own ? '<button class="btn ghost sm" data-act="home">✕</button>' : ''}</div>
      <div class="patient"><div class="pic">${sp.icon}</div><div>
        <b>${U.esc(P.pet.d.name)}</b> <span class="muted">· ${U.esc(v.name)}</span><br>
        <small>Owner: ${U.esc(P.owner)} · Care difficulty ${U.stars(P.pet.difficulty)}</small></div></div>
      ${P.emergency ? '<div class="emergency">🚨 EMERGENCY — double score!</div>' : ''}
      <div class="complaint">🗨️ ${U.esc(P._complaint)}</div>
      <div class="vitals"><span>❤️ ${P.vit.hr} bpm</span><span>🌡️ ${P.examined.thermo ? P.vit.temp + '°C' : '?'}</span><span>⚖️ ${P.examined.scale ? P.vit.wt + ' kg' : '?'}</span></div>
      ${body}`;
    el.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => V.exam(b.dataset.tool));
    el.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => V.diagnose(b.dataset.dx));
    el.querySelectorAll('[data-tx]').forEach(b => b.onclick = () => V.treat(b.dataset.tx));
    el.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'dx') V.toDiagnose(); if (a === 'back') { P.phase = 'exam'; V.render(); }
      if (a === 'next') V.next(); if (a === 'send') V.sendHome(); if (a === 'home') V.closeOwn(); if (a === 'hint') V.hint();
      if (a === 'comfort') { if (PS.activity && !PS.activity.cur) PS.activity.comfort(P.pet, () => { P.comforted = true; P.pet.shiverT = 0; PS.ui.toast(`🤚 ${P.pet.d.name} relaxes. Fear-free handling bonus!`); V.render(); }); }
      if (a === 'healthy') { PS.ui.toast('All good! 🩺'); P.pet.d.stats.health = Math.max(P.pet.d.stats.health, 90); PS.game.stat('cured'); if (!V.own) PS.game.earn(15, 'Check-up'); V.sendHome(); }
    });
  };


  V.update = function (dt, t) {
    if (L.timers.length) { const due = []; L.timers = L.timers.filter(x => { x.t -= dt; if (x.t <= 0) { due.push(x.fn); return false; } return true; }); due.forEach(f => f()); }
    if (!L.on) { if (V.patient) V.patient.pet.update(dt, t); return; }
    const vs = PS.game.state.vet || { level: 1 };
    if (!L.own) {
      L.arriveT -= dt;
      if (L.arriveT <= 0) { L.arriveT = Math.max(14, 32 - vs.level * 2) + Math.random() * 10; if (freeSeat() >= 0) { const e = makeEntry(); L.queue.push(e); arrive(e); } }
      L.queue.forEach(e => { if (e.state === 'wait') { e.patience -= dt * (e.emergency ? 100 / 75 : 100 / 180) * (L.phase === 'exam' ? 0.6 : 1); if (e.patience <= 0) walkOut(e); } });
    }
    const acts = [L.vet]; L.queue.forEach(e => acts.push(e.oA, e.pA));
    acts.forEach(a => {
      if (!a) return; step(a, dt);
      if (a.waveT > 0) a.waveT -= dt; if (a.talkT > 0) a.talkT -= dt;
    });
    if (L.vet) L.vet.ref.update(dt, { t, walk: L.vet.walking ? 1 : 0, wave: L.vet.waveT > 0, work: L.phase === 'exam' && !L.vet.walking });
    L.queue.forEach(e => {
      const carrying = e.pA.carriedBy === e.oA && e.carry === 'lap';
      e.person.update(dt, { t, walk: e.oA.walking ? 1 : 0, sit: e.oA.sit, wave: e.oA.waveT > 0, talk: e.oA.talkT > 0, carry: carrying && !e.oA.sit, sad: !L.own && e.state === 'wait' && e.patience < 30, look: e.state === 'exam' ? 0.3 : 0 });
      e.pet.clinicWalk = e.pA.walking ? 1 : 0; e.pet.clinicSit = e.pA.sit;
      e.pet.update(dt, t);
      if (e.bowl) e.bowl.position.copy(e.pet.model.root.position).add(V3(0, 0.12, 0));
      updTag(e, dt);
    });
    const D = W().frontDoor;
    if (D) { const FD = W().FRONT_DOOR, near = acts.some(a => a && Math.hypot(a.root().position.x - FD.x - 0.5, a.root().position.z - FD.z) < 2.2); D.position.z = U.lerp(D.position.z, near ? 3.1 : 1.5, Math.min(1, dt * 5)); }
    (W().tankFish || []).forEach((f, i) => { f.position.x = 8.4 + Math.sin(t * 0.6 + i * 2) * 0.55; f.rotation.y = Math.cos(t * 0.6 + i * 2) > 0 ? 0 : Math.PI; });
    const el = document.getElementById('vtimer'); if (el && V.patient && V.patient.phase !== 'done') el.textContent = `⏱️ ${Math.round((performance.now() - V.patient.start) / 1000)}s`;
    L.panelT = (L.panelT || 0) - dt; if (L.panelT <= 0) { L.panelT = 0.5; V.renderLobby(false); }
  };
  PS.bus.on('world:rebuilt', () => {
    if (!L.on) return;
    L.queue.forEach(e => {
      const pos = e.pet.model.root.position.clone(); e.pet.rebuild(W().scene); e.pet.model.root.position.copy(pos);
      const pp = e.person.root.position.clone(), ry = e.person.root.rotation.y; if (e.person.root.parent) e.person.root.parent.remove(e.person.root);
      e.person = PS.people.build(e.look); e.oA.ref = e.person; W().scene.add(e.person.root); e.person.root.position.copy(pp); e.person.root.rotation.y = ry;
      if (e.bowl) W().scene.add(e.bowl);
    });
    if (L.vet) { const pp = L.vet.ref.root.position.clone(), ry = L.vet.ref.root.rotation.y; if (L.vet.ref.root.parent) L.vet.ref.root.parent.remove(L.vet.ref.root); L.vet.ref = PS.people.build(PS.people.vetLook(L.own ? 'sol' : 'you')); W().scene.add(L.vet.ref.root); L.vet.ref.root.position.copy(pp); L.vet.ref.root.rotation.y = ry; }
  });
})();
