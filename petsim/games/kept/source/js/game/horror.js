/* KEPT — the horror director: dread, flickers, knocks, the figure, whispers. Respects the Horror Intensity setting. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const H = (K.horror = { dread: 0, cool: 30, figureOn: false, figT: 0, seenT: 0, heartT: 0, log: [] });

  const WHISPERS = ['it knows your name', 'don’t look at the hallway', 'it’s hungry', 'you left the door unlocked', 'who else is in the house?', 'the walls are warm', 'count the pets', 'it was here before you', 'it likes the dark rooms', 'do you hear it breathing?'];

  H.reset = function () { H.dread = 10; H.cool = 40; H.hideFigure(); H.spike = 0; };
  H.bump = n => { H.spike = Math.min(60, (H.spike || 0) + n); };
  H.level = () => K.gfx.s.horror || 0;

  H.update = function (dt, t, c) {
    const lvl = H.level();
    const G = K.game, W = G.world, P = K.player;
    let target = 8 + c.night * 25;
    const st = G.state || {};
    if (st.nightlights && st.nightlights[c.room]) target -= 8;
    if (K.extras.weather.rain > 0.5) target += 5;
    if (c.light < 0.3) target += 22 * c.night;
    if (c.light > 0.9) target -= 12;
    if (c.candle) target -= 10;
    const neglect = G.pets.length ? G.pets.reduce((a, p) => a + p.uncanny, 0) / G.pets.length : 0;
    target += neglect * 25;
    const bonded = G.pets.some(p => !p.rec.dead && p.rec.stats.bond > 70 && Math.hypot(p.pos.x - P.pos.x, p.pos.z - P.pos.z) < 3);
    if (bonded) target -= 10;
    if (G.mode === 'vet') target = 20 + (K.vet.patient && K.vet.patient.hollow ? 40 : 0);
    target = lvl ? U.clamp(target * (lvl === 1 ? 0.6 : 1), 0, 100) : 0;
    H.spike = Math.max(0, (H.spike || 0) - dt * 2.5);
    H.dread = U.damp(H.dread, U.clamp(target + H.spike, 0, 100), 0.25, dt);
    K.gfx.fx.dread = H.dread / 100;
    K.gfx.fx.vig = 0.8 + H.dread / 200;
    K.gfx.fx.glitch = lvl && H.dread > 88 ? (H.dread - 88) / 12 : 0;
    document.body.classList.toggle('glitch', lvl > 0 && H.dread > 92);
    K.audio.setDread(H.dread / 100);
    if (lvl && H.dread > 80 && Math.random() < dt * 0.05) { K.audio.breathe(0.6); K.extras.sub('[breathing, close]'); }
    // heartbeat
    if (lvl && H.dread > 55) { H.heartT -= dt; if (H.heartT < 0) { H.heartT = U.lerp(1.1, 0.5, (H.dread - 55) / 45); K.audio.heartbeat((H.dread - 55) / 45); } }
    // figure behaviour
    if (H.figureOn) H.figureTick(dt);
    // events
    if (!lvl) return;
    H.cool -= dt;
    if (H.cool > 0) return;
    const safe = st.nightlights && st.nightlights[c.room] ? 0.5 : 1;
    const p = (0.012 + H.dread / 100 * 0.05) * (0.15 + 0.85 * c.night) * (lvl === 1 ? 0.5 : 1) * safe * dt;
    if (Math.random() < p) { H.randomEvent(c); H.cool = U.lerp(55, 18, H.dread / 100) * (lvl === 1 ? 1.8 : 1); }
  };

  H.randomEvent = function (c) {
    const G = K.game;
    const list = [['flicker', 5], ['knock', 2], ['whisper', 3], ['creak', 3], ['figure', 2 + H.dread / 30], ['tv', 1], ['petStare', 2], ['blackout', 1 + H.dread / 50], ['slam', 1], ['window', 1.5], ['steps', 2], ['outage', 0.5 + H.dread / 80], ['footprints', 1], ['handprints', 1], ['bowls', 1], ['phone', 0.8], ['shadowpet', 1], ['drip', 1.5]];
    if (G.mode === 'vet') list.push(['flicker', 4]);
    const salt = (G.state && G.state.salt) || 0;
    const tot = list.reduce((a, e) => a + (e[0] === 'figure' ? e[1] * (1 - salt * 0.15) : e[1]), 0);
    let r = Math.random() * tot;
    for (const e of list) { const w = e[0] === 'figure' ? e[1] * (1 - salt * 0.15) : e[1]; r -= w; if (r <= 0) { H.fire(e[0], c); break; } }
  };

  H.fire = function (kind, c) {
    const G = K.game, W = G.world, P = K.player; if (!W) return;
    const room = W.roomAt(P.pos.x, P.pos.z) || Object.keys(W.rooms)[0];
    G.state.stats.events++;
    switch (kind) {
      case 'night': { const h = G.hour(); if (h < 22 && h >= 5) G.state.time = Math.floor(G.state.time / 1440) * 1440 + 22 * 60; W.setTime(G.state.time); break; }
      case 'flicker': W.flicker(room, (1.2 + Math.random() * 1.5) * (K.gfx.s.reduceFlicker ? 0.3 : 1)); K.audio.flicker(); H.bump(6); K.extras.sub('[lights buzzing]'); break;
      case 'outage': if (!W.roomLights) break; Object.keys(W.lightOn).forEach(r => { W.lightOn[r] = false; }); W.setTV && W.tvTex && W.setTV(false); K.audio.flicker(); K.ui.toast('The power goes out. The whole house exhales.'); H.bump(20); setTimeout(() => { if (K.game.world === W) { K.ui.toast('With a thunk, the power returns. Some of the lights.'); ['hall', 'kitchen'].forEach(r => { if (W.lightOn[r] !== undefined) W.lightOn[r] = true; }); } }, 30000); break;
      case 'footprints': if (!W.footprints) break; W.footprints.visible = true; H.bump(8); setTimeout(() => { if (W.footprints) W.footprints.visible = false; }, 60000); break;
      case 'handprints': if (!W.handprints) break; W.handprints.visible = true; H.bump(8); setTimeout(() => { if (W.handprints) W.handprints.visible = false; }, 90000); break;
      case 'bowls': if (!W.bowls) break; W.bowls.food = 0; W.bowls.water = 0; K.audio.slam(); K.ui.toast('Something knocked the pet bowls over.'); H.bump(8); break;
      case 'phone': K.extras.ringPhone(); H.bump(6); break;
      case 'drip': for (let i = 0; i < 5; i++) setTimeout(() => K.audio.drip(), i * 700); K.extras.sub('[dripping]'); break;
      case 'shadowpet': { const ps = G.pets.filter(p => !p.rec.dead); K.ui.whisper('count them: ' + (ps.length + 1)); H.bump(10); break; }
      case 'blackout': W.flicker(room, 0.6); setTimeout(() => { if (K.game.world === W) { W.setLight(room, false); K.audio.flicker(); } }, 600); H.bump(12); K.ui.toast('The ' + W.rooms[room].name.toLowerCase() + ' light dies.'); break;
      case 'knock': K.audio.knock(3 + (Math.random() * 3 | 0)); H.bump(10); K.extras.sub('[knocking]'); break;
      case 'slam': K.audio.slam(); H.bump(14); P.shake(0.8); K.extras.sub('[door slams]'); break;
      case 'creak': K.audio.creak(0.09); H.bump(3); break;
      case 'steps': for (let i = 0; i < 6; i++) setTimeout(() => K.audio.step('wood', false), i * 420); H.bump(8); break;
      case 'whisper': { K.audio.whisper(); const ps = G.pets.filter(p => !p.rec.dead); const w = ps.length && Math.random() < 0.35 ? ps[0].rec.name.toLowerCase() + ' sees it too' : WHISPERS[Math.floor(Math.random() * WHISPERS.length)]; K.ui.whisper(w); H.bump(8); K.extras.sub('[whispering]'); break; }
      case 'tv': if (W.setTV && W.tvTex) { W.setTV(true); H.bump(8); } break;
      case 'petStare': { const ps = G.pets.filter(p => !p.rec.dead); if (ps.length) { const p = ps[Math.floor(Math.random() * ps.length)]; p.speak('angry'); p.state = 'sit'; p.target = null; p.timer = 6; } H.fire('figure', c); break; }
      case 'figure': H.showFigure(false); break;
      case 'window': H.showFigure(true); break;
      case 'sick': { const p = G.storyPet(); if (p && !p.rec.ailment) p.getSick(); break; }
      default: break;
    }
  };

  H.showFigure = function (outside) {
    const W = K.game.world, P = K.player; if (!W || !W.figure) return;
    const minD = Math.max(2.8, 6 - (H.sightings || 0) * 0.35);
    const spots = W.figureSpots.filter(s => (outside ? s[2] === 'out' : s[2] !== 'out') && Math.hypot(s[0] - P.pos.x, s[1] - P.pos.z) > minD);
    if (!spots.length) return;
    // prefer spots in front of the player
    const fwd = [-Math.sin(P.yaw), -Math.cos(P.yaw)];
    spots.sort((a, b) => { const da = [a[0] - P.pos.x, a[1] - P.pos.z], db = [b[0] - P.pos.x, b[1] - P.pos.z]; return (db[0] * fwd[0] + db[1] * fwd[1]) / Math.hypot(db[0], db[1]) - (da[0] * fwd[0] + da[1] * fwd[1]) / Math.hypot(da[0], da[1]); });
    const s = spots[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * spots.length)];
    W.figure.position.set(s[0], 0, s[1]);
    W.figure.lookAt(P.pos.x, 0, P.pos.z);
    W.figure.visible = true;
    H.figureOn = true; H.figT = 5 + Math.random() * 3; H.seenT = 0; H.stung = false;
    H.bump(6);
  };
  H.hideFigure = function () { const W = K.game && K.game.world; if (W && W.figure) W.figure.visible = false; H.figureOn = false; };
  H.figureTick = function (dt) {
    const W = K.game.world, P = K.player, f = W.figure;
    H.figT -= dt;
    f.lookAt(P.pos.x, 0, P.pos.z);
    const to = new THREE.Vector3(f.position.x - P.pos.x, 1.6 - P.height, f.position.z - P.pos.z);
    const dist = to.length(); to.normalize();
    const dir = new THREE.Vector3(); P.camera.getWorldDirection(dir);
    const looking = dir.dot(to) > 0.86;
    if (looking) {
      H.seenT += dt;
      if (!H.stung && H.seenT > 0.15) { H.stung = true; K.audio.stinger(); H.bump(25); K.gfx.fx.hurt = K.gfx.s.jumpScares === false ? 0.3 : 1; P.shake(0.6); H.sightings = (H.sightings || 0) + 1; K.extras.meta.figures++; K.extras.unlock('figure'); if (K.extras.meta.figures >= 10) K.extras.unlock('figure10'); }
      if (H.seenT > 0.7 || (P.flashOn && dist < 7)) H.figT = Math.min(H.figT, 0.05);
    }
    if (H.figT <= 0) H.hideFigure();
  };
  H.mirror = function () {
    const lvl = H.level();
    if (lvl && (H.dread > 35 || Math.random() < 0.25)) {
      K.ui.toast('In the mirror, the bathroom door behind you is open. You closed it.');
      K.audio.whisper(); H.bump(18);
      const W = K.game.world, P = K.player;
      W.figure.position.set(P.pos.x + Math.sin(P.yaw) * 1.6, 0, P.pos.z + Math.cos(P.yaw) * 1.6);
      W.figure.visible = true; H.figureOn = true; H.figT = 1.2; H.seenT = 0; H.stung = false;
    } else K.ui.toast('You look tired.');
  };
})(window.K);
