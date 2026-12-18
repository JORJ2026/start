// Night Keeper — first-person player controller (pointer-lock, drag-look fallback, touch)
(function (NK) {
  'use strict';
  const U = NK.U;
  class Player {
    constructor(game, camera) {
      this.game = game; this.cam = camera;
      this.pos = new THREE.Vector3(-3, 0, -1); this.yaw = Math.PI * 0.75; this.pitch = 0;
      this.keys = {}; this.vel = new THREE.Vector3(); this.bob = 0; this.stamina = 1; this.stepAcc = 0;
      this.height = 1.65; this.radius = 0.28; this.enabled = false; this.locked = false; this.dragging = false;
      this.touchMove = { x: 0, y: 0 }; this.lookDelta = { x: 0, y: 0 };
      // flashlight
      this.flash = new THREE.SpotLight(0xfff2d8, 0, 16, 0.42, 0.45, 1.6);
      this.flashOn = false; this.battery = 100;
      const gfx = game.gfx;
      if (gfx.shadows) { this.flash.castShadow = true; this.flash.shadow.mapSize.set(Math.min(gfx.shadowSize, 2048), Math.min(gfx.shadowSize, 2048)); this.flash.shadow.bias = -0.0008; this.flash.shadow.camera.near = 0.1; }
      this.flashTarget = new THREE.Object3D(); camera.add(this.flash); camera.add(this.flashTarget);
      this.flash.position.set(0.18, -0.15, 0.05); this.flashTarget.position.set(0, -0.1, -5); this.flash.target = this.flashTarget;
      // faint ambient "eye adaptation" light around player so total darkness isn't pure black
      this.glow = new THREE.PointLight(0x5a6a90, 0.3, 4.5, 2); camera.add(this.glow);
      this.bind();
    }
    bind() {
      const el = this.game.renderer.domElement;
      this._kd = (e) => {
        if (!this.enabled || e.defaultPrevented || NK.UI.anyOpen()) return; if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        this.keys[e.code] = true;
        if (e.code === 'KeyF') this.toggleFlash();
        if (e.code === 'KeyE') this.game.interact();
        if (e.code === 'Tab' || e.code === 'KeyI') { e.preventDefault(); NK.UI.open('inventory'); }
        if (e.code === 'KeyR') NK.UI.open('recipes');
        if (e.code === 'KeyB' && this.game.mode === 'sandbox') NK.UI.open('store');
        if (e.code === 'KeyP' || (e.code === 'Escape' && !this.locked)) NK.UI.open('pause');
        if (e.code === 'KeyC') this.game.callPets();
      };
      this._ku = (e) => { this.keys[e.code] = false; };
      this._mm = (e) => {
        if (!this.enabled) return;
        if (this.locked || this.dragging) { this.lastLook = performance.now(); const s = 0.0022 * NK.Settings.data.sensitivity; this.yaw -= e.movementX * s; this.pitch -= e.movementY * s * (NK.Settings.data.invertY ? -1 : 1); this.pitch = U.clamp(this.pitch, -1.45, 1.45); }
      };
      this._md = (e) => { if (!this.enabled) return; if (e.button === 0 && !this.locked) { this.requestLock(); this.dragging = true; } if (this.locked && e.button === 0) this.game.interact(); };
      this._mu = () => { this.dragging = false; };
      this._plc = () => { this.locked = document.pointerLockElement === el; if (!this.locked && this.enabled && !NK.UI.anyOpen() && this.wasLocked) NK.UI.open('pause'); this.wasLocked = this.locked; };
      document.addEventListener('keydown', this._kd); document.addEventListener('keyup', this._ku);
      document.addEventListener('mousemove', this._mm); el.addEventListener('mousedown', this._md); document.addEventListener('mouseup', this._mu);
      document.addEventListener('pointerlockchange', this._plc);
      // touch: left half = move stick, right half = look
      this.touches = {};
      el.addEventListener('touchstart', (e) => { for (const t of e.changedTouches) { this.touches[t.identifier] = { x: t.clientX, y: t.clientY, sx: t.clientX, sy: t.clientY, left: t.clientX < innerWidth / 2 }; } e.preventDefault(); }, { passive: false });
      el.addEventListener('touchmove', (e) => { for (const t of e.changedTouches) { const tt = this.touches[t.identifier]; if (!tt) continue; if (tt.left) { this.touchMove.x = U.clamp((t.clientX - tt.sx) / 50, -1, 1); this.touchMove.y = U.clamp((t.clientY - tt.sy) / 50, -1, 1); } else { this.yaw -= (t.clientX - tt.x) * 0.006; this.pitch = U.clamp(this.pitch - (t.clientY - tt.y) * 0.006, -1.4, 1.4); } tt.x = t.clientX; tt.y = t.clientY; } e.preventDefault(); }, { passive: false });
      el.addEventListener('touchend', (e) => { for (const t of e.changedTouches) { const tt = this.touches[t.identifier]; if (tt && tt.left) this.touchMove.x = this.touchMove.y = 0; delete this.touches[t.identifier]; } });
    }
    unbind() {
      document.removeEventListener('keydown', this._kd); document.removeEventListener('keyup', this._ku); document.removeEventListener('mousemove', this._mm);
      document.removeEventListener('mouseup', this._mu); document.removeEventListener('pointerlockchange', this._plc);
    }
    requestLock() { const el = this.game.renderer.domElement; try { const r = el.requestPointerLock && el.requestPointerLock(); if (r && r.catch) r.catch(() => { }); } catch (e) { } }
    releaseLock() { try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { } this.keys = {}; this.dragging = false; }
    toggleFlash() { if (this.battery <= 0) { NK.UI.toast('Flashlight batteries are dead. Buy more on the laptop.'); NK.Audio.play('click'); return; } this.flashOn = !this.flashOn; NK.Audio.play('click'); }
    update(dt) {
      const W = this.game.world;
      const k = this.keys; let fx = 0, fz = 0;
      if (this.enabled) {
        if (k.KeyW || k.ArrowUp) fz += 1; if (k.KeyS || k.ArrowDown) fz -= 1; if (k.KeyA || k.ArrowLeft) fx -= 1; if (k.KeyD || k.ArrowRight) fx += 1;
        fx += this.touchMove.x; fz -= this.touchMove.y;
      }
      const len = Math.hypot(fx, fz); if (len > 1) { fx /= len; fz /= len; }
      const running = (k.ShiftLeft || k.ShiftRight) && this.stamina > 0.05 && len > 0.1;
      this.stamina = U.clamp(this.stamina + (running ? -0.22 : 0.15) * dt, 0, 1);
      const sp = (running ? 3.6 : 1.9) * (this.game.sanity < 20 ? 0.85 : 1);
      const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
      const wx = (-sin * fz + cos * fx) * sp, wz = (-cos * fz - sin * fx) * sp;
      this.vel.x = U.damp(this.vel.x, wx, 10, dt); this.vel.z = U.damp(this.vel.z, wz, 10, dt);
      this.move(W, this.vel.x * dt, this.vel.z * dt);
      const speed = Math.hypot(this.vel.x, this.vel.z);
      if (speed > 0.2) { this.bob += dt * speed * 3.2; this.stepAcc += speed * dt; if (this.stepAcc > (running ? 0.85 : 0.7)) { this.stepAcc = 0; NK.Audio.play('step', null, running ? 1.2 : 0.8); } }
      const bobY = NK.Settings.data.headBob ? Math.sin(this.bob * 2) * 0.035 * Math.min(1, speed / 2) : 0;
      const bobX = NK.Settings.data.headBob ? Math.cos(this.bob) * 0.02 * Math.min(1, speed / 2) : 0;
      // low-sanity sway
      const sway = this.game.sanity < 30 ? (30 - this.game.sanity) / 30 : 0; const t = performance.now() / 1000;
      this.cam.position.set(this.pos.x + cos * bobX, this.height + bobY, this.pos.z - sin * bobX);
      this.cam.rotation.set(0, 0, 0); this.cam.rotation.order = 'YXZ';
      this.cam.rotation.y = this.yaw + Math.sin(t * 0.7) * 0.02 * sway; this.cam.rotation.x = this.pitch + Math.sin(t * 1.1) * 0.015 * sway; this.cam.rotation.z = Math.sin(t * 0.5) * 0.03 * sway;
      // flashlight
      if (this.flashOn) { this.battery -= dt * 0.28; if (this.battery <= 0) { this.battery = 0; this.flashOn = false; NK.UI.toast('Your flashlight dies.', 'warn'); } }
      const flick = this.battery < 15 && Math.random() < 0.08 ? 0.2 : 1;
      this.flash.intensity = U.damp(this.flash.intensity, this.flashOn ? 2.6 * flick * (this.game.flashFlicker > 0 ? (Math.random() < 0.5 ? 0 : 1) : 1) : 0, 20, dt);
      NK.Audio.listener.x = this.pos.x; NK.Audio.listener.z = this.pos.z; NK.Audio.listener.yaw = this.yaw + Math.PI;
    }
    move(W, dx, dz) {
      const r = this.radius;
      const collides = (x, z) => W.colliders.some(c => x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ);
      if (!collides(this.pos.x + dx, this.pos.z)) this.pos.x += dx;
      if (!collides(this.pos.x, this.pos.z + dz)) this.pos.z += dz;
      this.pos.x = U.clamp(this.pos.x, -7.7, 7.7); this.pos.z = U.clamp(this.pos.z, -5.7, 5.7);
    }
  }
  NK.Player = Player;
})(window.NK);
