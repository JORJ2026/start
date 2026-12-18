// Night Keeper — horror director: dread, sanity, scripted & random scares
(function (NK) {
  'use strict';
  const U = NK.U;
  class Horror {
    constructor(game) {
      this.game = game; this.timer = 25; this.dread = 0; this.figure = null; this.figureT = 0; this.heartT = 0; this.whisperT = 40;
      this.figure = NK.Models.figure(); this.figure.visible = false; game.scene.add(this.figure);
    }
    scale() { return NK.Settings.horrorScale() * (this.game.mode === 'sandbox' && this.game.sandbox && this.game.sandbox.horror === false ? 0 : 1); }
    update(dt) {
      const g = this.game, W = g.world, p = g.player; const s = this.scale();
      // ---------------- sanity ----------------
      const camPos = g.camera.position;
      const lit = W.lightCheck(camPos) + (p.flashOn ? 0.45 : 0) + (W.tv.on ? 0.15 : 0);
      let nearPet = 0; g.pets.forEach(pet => { if (pet.rig.kind !== 'fish' && pet.pos && Math.hypot(pet.pos.x - p.pos.x, pet.pos.z - p.pos.z) < 2.2) nearPet = Math.max(nearPet, 0.3 + pet.data.bond / 100); });
      if (s > 0) {
        let ds = lit > 0.35 ? 0.7 : -0.55 * s; ds += nearPet * 0.6; if (g.power === false) ds -= 0.3 * s;
        g.sanity = U.clamp(g.sanity + ds * dt, 0, 100);
      } else g.sanity = Math.min(100, g.sanity + dt * 2);
      this.dread = U.clamp(this.dread + dt * 0.004 * s + (g.sanity < 40 ? dt * 0.01 : 0), 0, 1);
      NK.Audio.setTension(s ? Math.max(this.dread, 1 - g.sanity / 100) : 0);
      // heartbeat at low sanity
      if (g.sanity < 35 && s) { this.heartT -= dt; if (this.heartT < 0) { this.heartT = 0.6 + g.sanity / 50; NK.Audio.play('heartbeat'); } }
      // hallucination: red eyes at very low sanity
      g.pets.forEach(pet => pet.redEyes = s > 0 && g.sanity < 15 && Math.sin(performance.now() / 700 + pet.t) > 0.6);
      // ---------------- figure ----------------
      if (this.figure.visible) {
        this.figureT -= dt;
        const fp = this.figure.position; const toF = new THREE.Vector3(fp.x - camPos.x, 1.8 - camPos.y, fp.z - camPos.z); const dist = toF.length(); toF.normalize();
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(g.camera.quaternion);
        const looking = fwd.dot(toF) > 0.86;
        this.figure.lookAt(camPos.x, 0, camPos.z);
        if (looking && !this.seen) { this.seen = true; NK.Audio.play('stinger'); g.sanity -= 14 * s; this.figureT = Math.min(this.figureT, p.flashOn ? 0.35 : 0.9); g.scareFlash = 0.5; }
        if (dist < 2.2 || this.figureT <= 0) { this.figure.visible = false; if (W.lights) Object.values(W.lights).forEach(l => l.flicker = 0.4); }
      }
      // ---------------- random events ----------------
      if (s <= 0 || g.paused) return;
      this.timer -= dt * s * (0.6 + this.dread);
      if (this.timer <= 0) { this.timer = 28 + Math.random() * 35; this.randomEvent(); }
      this.whisperT -= dt * s; if (this.whisperT < 0 && g.sanity < 50) { this.whisperT = 25 + Math.random() * 30; NK.Audio.play('whisper', this.randomNear(5)); }
    }
    randomNear(r) { const p = this.game.player.pos; const a = Math.random() * Math.PI * 2; return new THREE.Vector3(p.x + Math.cos(a) * r, 1.4, p.z + Math.sin(a) * r); }
    randomEvent() {
      const ev = U.pick(['flicker', 'flicker', 'footsteps', 'knock', 'whisper', 'figure', 'figure', 'petStare', 'tv', 'breath', 'creak', 'clock', 'slam']);
      this.trigger(ev);
    }
    trigger(ev) {
      const g = this.game, W = g.world, A = NK.Audio;
      if (this.scale() <= 0 && ev !== 'blackout') return;
      switch (ev) {
        case 'flicker': { const room = W.roomAt(g.player.pos.x, g.player.pos.z) || 'living'; W.lights[room].flicker = 1.5 + Math.random() * 2; g.flashFlicker = 1.2; A.play('static', W.lights[room].light.position, 0.6); break; }
        case 'footsteps': { const base = this.randomNear(4); for (let i = 0; i < 6; i++) setTimeout(() => A.play('step', new THREE.Vector3(base.x + i * 0.4, 2.8, base.z), 1.6), i * 520); break; }
        case 'knock': A.play('knock', W.spots.frontDoor, 3 + Math.floor(Math.random() * 3)); g.pets.forEach(p => { if (Math.random() < 0.7 && p.rig.kind !== 'fish') p.stare(W.spots.frontDoor, 5); }); NK.UI.subtitle('*knock knock knock*'); break;
        case 'whisper': A.play('whisper', this.randomNear(2.5)); g.sanity -= 4; break;
        case 'breath': A.play('breath'); g.sanity -= 5; NK.UI.subtitle('…something exhales right behind you.'); break;
        case 'creak': A.play('creak', W.spots.wardrobe); break;
        case 'slam': A.play('slam', this.randomNear(6)); g.sanity -= 3; break;
        case 'clock': W.clock.stopped = true; setTimeout(() => { W.clock.stopped = false; }, 9000); NK.UI.subtitle('The clock has stopped ticking.'); break;
        case 'tv': W.tv.on = true; A.play('static', W.tv.screen.position, 3); setTimeout(() => { W.tv.on = false; }, 7000 + Math.random() * 6000); break;
        case 'petStare': { const pets = g.pets.filter(p => p.rig.kind === 'quad' || p.rig.kind === 'snake'); if (!pets.length) return this.trigger('whisper'); const pet = U.pick(pets); const room = W.roomAt(pet.pos.x, pet.pos.z) || 'living'; const r = W.rooms[room]; const corner = new THREE.Vector3(Math.random() < 0.5 ? r.x1 + 0.3 : r.x2 - 0.3, 0, Math.random() < 0.5 ? r.z1 + 0.3 : r.z2 - 0.3); pet.stare(corner, 7); NK.UI.subtitle(`${pet.name} is staring at an empty corner.`); break; }
        case 'figure': this.showFigure(); break;
        case 'blackout': g.setPower(false); A.play('slam'); NK.UI.subtitle('The power cuts out.'); break;
      }
    }
    showFigure() {
      const g = this.game, W = g.world; const p = g.player.pos;
      // choose a spot at a medium distance, preferably behind the player or through a window
      const spots = W.figureSpots.map(s => s[0]).filter(s => { const d = Math.hypot(s.x - p.x, s.z - p.z); return d > 3.5 && d < 11; });
      if (!spots.length) return;
      const s = U.pick(spots); this.figure.position.set(s.x, 0, s.z); this.figure.visible = true; this.figureT = 5 + Math.random() * 4; this.seen = false;
      NK.Audio.play('creak', s);
    }
  }
  NK.Horror = Horror;
})(window.NK);
