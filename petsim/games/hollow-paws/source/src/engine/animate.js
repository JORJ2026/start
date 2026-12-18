/* Hollow Paws — procedural animation for each body plan.
   e.anim: { phase, speed(0..2 normalised), w:{sit,lie,eat,aggro,happy,sick,fly,sleep,coil,play}, look, vocal, blinkT } */
(function (HP) {
  const PI = Math.PI, TAU = Math.PI * 2;
  const S = Math.sin, C = Math.cos;

  function eyes(e, t, dt) {
    const a = e.anim, r = e.rig;
    a.blinkT = (a.blinkT || 2) - dt;
    let blink = 0;
    if (a.blinkT < 0) { blink = 1; if (a.blinkT < -0.12) a.blinkT = 2 + Math.random() * 4; }
    const closed = Math.max(a.w.sleep, blink);
    const ghost = e.pet && e.pet.ghost;
    r.eyes.forEach((E) => {
      E.g.scale.y = 1 - closed * 0.88;
      if (E.glow) { E.glow.material.opacity = (1 - closed) * (0.7 + 0.25 * S(t * 3 + E.g.position.x * 40) + a.w.aggro * 0.4) * (ghost ? 0.5 : 1); E.glow.visible = closed < 0.9; }
      if (E.mat) E.mat.emissiveIntensity = 1.3 + a.w.aggro * 2.2 + (HP.world && HP.world.bloodMoon ? 0.8 : 0);
    });
  }

  function quad(e, dt, t) {
    const r = e.rig, M = r.M, a = e.anim, W = a.w;
    const mv = HP.clamp(a.speed, 0, 2);
    const ph = a.phase * TAU;
    const amp = Math.min(1, mv) * 0.5 + Math.max(0, mv - 1) * 0.3;
    const gallop = Math.max(0, mv - 1.2);
    r.legs.forEach((L) => {
      const p = ph + L.phase * TAU + (gallop > 0 ? (L.front ? 0 : 1.2) * gallop : 0);
      let hip = L.hipBase + S(p) * amp;
      let knee = Math.max(0, S(p + (L.front ? 0.9 : -0.4))) * amp * (L.front ? 1.4 : 1.0);
      if (!L.front) { hip += W.sit * -1.25 + W.lie * -1.05 * (1 - W.dead); knee += W.sit * 2.1 + W.lie * 2.1 * (1 - W.dead); }
      else { hip += W.sit * 0.45 + W.lie * -1.35 * (1 - W.dead) + W.howl * -0.2; knee += W.lie * 0.15; }
      hip += W.dead * (L.front ? -0.5 : 0.5);
      hip += W.play * S(t * 9) * 0.25 * (L.front ? 1 : 0);
      L.hip.rotation.x = hip; L.knee.rotation.x = knee;
    });
    const b = r.body;
    const bob = Math.abs(S(ph)) * 0.035 * amp * M.legLen + (W.play * Math.max(0, S(t * 9)) * M.legLen * 0.25);
    b.position.y = r.bodyY * (1 - W.lie * 0.68 - W.sit * 0.2 - W.aggro * 0.12) + bob;
    b.position.z = -W.sit * M.L * 0.15;
    b.rotation.x = r.bodyPitch - W.sit * 0.62 + W.play * S(t * 9) * 0.12;
    b.rotation.z = S(ph) * 0.03 * amp + W.lie * 0.1 + W.dead * 1.35;
    const breathe = 1 + S(t * (W.sleep > 0.5 ? 1.1 : 2.4 + mv * 3)) * 0.03;
    r.torso.scale.set(breathe, breathe, 1);
    // neck/head
    a.lookT = (a.lookT || 0) - dt;
    if (a.lookT < 0) { a.lookT = 1.5 + Math.random() * 4; a.lookTarget = (Math.random() - 0.5) * 1.4; a.tiltTarget = (Math.random() - 0.5) * 0.4; }
    a.look = HP.damp(a.look || 0, (a.lookTarget || 0) * (1 - W.sleep) * (1 - W.eat), 3, dt);
    a.tilt = HP.damp(a.tilt || 0, (a.tiltTarget || 0) * (1 - W.sleep), 2, dt);
    r.neck.rotation.x = r.neckBase + W.eat * 0.95 + W.sick * 0.55 + W.aggro * 0.55 + W.lie * 0.5 - W.sit * 0.2 + W.sleep * 0.3 - W.howl * 1.1 - W.dead * 0.3;
    r.neck.rotation.y = a.look * 0.5;
    r.head.rotation.x = r.headBase - W.aggro * 0.25 + W.eat * 0.25 - W.lie * 0.2 + S(ph * 2) * 0.03 * amp;
    r.head.rotation.y = a.look * 0.5;
    r.head.rotation.z = a.tilt;
    r.jaw.rotation.x = W.eat * (0.1 + 0.12 * S(t * 12)) + W.aggro * (0.5 + 0.05 * S(t * 30)) + (a.vocal || 0) * 0.45 + W.happy * 0.06 + W.howl * 0.55 + W.dead * 0.3;
    // ears
    r.ears.forEach((E) => {
      const tw = (Math.random() < 0.004 ? 0.3 : 0);
      if (E.type === 'floppy') E.g.rotation.z = E.base + E.s * (S(ph * 2) * 0.12 * amp + W.aggro * -0.2);
      else E.g.rotation.z = E.base - E.s * (W.aggro * 0.7 + W.sick * 0.4) + E.s * tw;
    });
    // tail
    if (r.tailBase) {
      const dog = e.v.sp === 'dog' || e.v.sp === 'wolf';
      const sp = dog ? 3 + W.happy * 14 : 1.2 + W.happy * 3 + W.aggro * 6;
      const am = dog ? 0.1 + W.happy * 0.55 : 0.12 + W.happy * 0.15 + W.aggro * 0.1;
      const fright = e.pet && e.pet.s && e.pet.s.mood < 25 && W.sleep < 0.5 ? 0.9 : 0;
      r.tailBase.rotation.x = r.tailBaseRot - fright + W.aggro * 0.5 - W.sick * 0.5 - W.lie * 0.35 + (r.tailType === 'long' && !dog ? W.happy * 0.6 : 0) + amp * 0.15;
      r.tail.forEach((T) => {
        T.g.rotation.y = S(t * sp - T.i * 0.55) * am * ((T.i + 1) / T.n) * 1.4;
        T.g.rotation.x = T.base + W.lie * 0.08 + (r.tailType === 'long' && !dog ? -0.06 * W.happy : 0);
      });
    }
    eyes(e, t, dt);
  }

  function bird(e, dt, t) {
    const r = e.rig, a = e.anim, W = a.w;
    const fly = W.fly;
    const mv = HP.clamp(a.speed, 0, 2);
    r.body.rotation.x = r.bodyPitch * (1 - fly * 0.85) + W.eat * 0.6 * Math.max(0, S(t * 10));
    r.body.position.y = r.bodyY * (1 - W.sleep * 0.15) + (fly ? 0 : Math.abs(S(a.phase * TAU)) * 0.08 * Math.min(1, mv));
    // head jerks
    a.lookT = (a.lookT || 0) - dt;
    if (a.lookT < 0) { a.lookT = 0.3 + Math.random() * 1.6; a.lookTarget = (Math.random() - 0.5) * 2.2; a.tiltTarget = (Math.random() - 0.5) * 0.9; }
    a.look = HP.damp(a.look || 0, (a.lookTarget || 0) * (1 - W.sleep), 18, dt);
    a.tilt = HP.damp(a.tilt || 0, (a.tiltTarget || 0) * (1 - W.sleep) * (1 - fly), 12, dt);
    r.head.rotation.y = a.look * (r.sub === 'owl' ? 1.3 : 0.7);
    r.head.rotation.z = a.tilt;
    r.head.rotation.x = W.eat * 0.6 * Math.max(0, S(t * 10)) + W.sleep * 0.5 + W.aggro * -0.3 + (-r.bodyPitch) * fly * 0.85 * 0;
    r.jaw.rotation.x = (a.vocal || 0) * 0.5 + W.aggro * 0.4 * (0.5 + 0.5 * S(t * 20));
    const flap = fly > 0.05 ? S(t * (r.sub === 'shoebill' || r.sub === 'vulture' ? 7 : 14)) : 0;
    r.wings.forEach((Wg) => {
      const open = Math.max(fly, W.aggro * 0.7, W.play * 0.5 * Math.max(0, S(t * 6)));
      Wg.g.rotation.y = Wg.s * (PI / 2 - 0.12) * (1 - open);
      Wg.g.rotation.z = Wg.s * (flap * 1.0 * fly + W.aggro * 0.4 - (1 - open) * 0.15);
      Wg.g.rotation.x = (1 - open) * 0.12;
    });
    r.legs.forEach((L) => { L.g.rotation.x = fly * 1.2 + (fly ? 0 : S(a.phase * TAU + (L.s > 0 ? 0 : PI)) * 0.4 * Math.min(1, mv)); L.g.visible = true; });
    if (r.tailG) r.tailG.rotation.x = -0.1 + S(t * 2) * 0.05 - fly * 0.2;
    eyes(e, t, dt);
  }

  function fish(e, dt, t) {
    const r = e.rig, a = e.anim;
    const sp = 3 + a.speed * 9 + a.w.aggro * 8;
    a.swimT = (a.swimT || 0) + dt * sp;
    const amp = 0.035 + a.speed * 0.05 + a.w.aggro * 0.03;
    r.swim.t.value = a.swimT; r.swim.a.value = amp;
    const z = -0.5, sw = Math.min(1.5, 0.35 - z);
    r.tail.position.x = S(z * 7 - a.swimT) * amp * sw * sw;
    r.tail.rotation.y = C(z * 7 - a.swimT) * amp * sw * sw * 7 * 0.9;
    r.fins.forEach((F) => { F.m.rotation.x = S(t * 6 + F.s) * 0.35; });
    if (r.lure) { r.lure.position.y += S(t * 2) * 0.0008; if (r.lureGlow) r.lureGlow.material.opacity = 0.6 + 0.4 * S(t * 3); }
    eyes(e, t, dt);
  }

  function snake(e, dt, t) {
    const r = e.rig, a = e.anim, W = a.w, p = r.p, u = r.u;
    p.coil = HP.damp(p.coil, W.coil, 1.6, dt);
    p.phase += a.distStep || 0;
    a.distStep = 0;
    const idleWave = (1 - Math.min(1, a.speed)) * 0.4;
    p.amp = 0.06 * (1 - W.aggro * 0.5) * (1 - idleWave * 0.2);
    u.sAmp.value = p.amp; u.sPhase.value = p.phase + S(t * 0.7) * idleWave * 0.03; u.sCoil.value = p.coil;
    u.sLift.value = p.lift * (1 + W.aggro * 2.5);
    const o = HP.snakeMath.at(0, Object.assign({}, p, { phase: u.sPhase.value, lift: u.sLift.value }), {});
    r.head.position.set(o.x, o.y + W.aggro * 0.06 * (1 - p.coil), o.z);
    r.head.rotation.y = o.a + S(t * 0.9) * 0.15 * (1 - Math.min(1, a.speed));
    r.head.rotation.x = -W.aggro * 0.35 + W.eat * 0.4;
    if (r.hood) r.hood.scale.x = 0.35 + W.aggro * 0.65 + p.coil * 0.2;
    a.tongueT = (a.tongueT || 0) - dt;
    if (a.tongueT < 0) a.tongueT = 1 + Math.random() * 2.5;
    const tf = a.tongueT < 0.35 ? S((a.tongueT / 0.35) * PI) : 0;
    r.tongue.scale.setScalar(0.01 + tf); r.tongue.rotation.x = S(t * 40) * 0.2;
    if (r.rattle) { const o2 = HP.snakeMath.at(p.L * 0.995, Object.assign({}, p, { phase: u.sPhase.value }), {}); r.rattle.position.set(o2.x + S(t * 60) * W.aggro * 0.004, o2.y + W.aggro * 0.02, o2.z); r.rattle.rotation.y = o2.a; }
    eyes(e, t, dt);
  }

  function legsGait(r, a, t, amp, lift) {
    const ph = a.phase * TAU;
    r.legs.forEach((L) => {
      if (L.palp) { L.hip.rotation.y = L.yaw + S(t * 2 + L.side) * 0.15; L.joints[0].rotation.z = L.base[0] + S(t * 3 + L.side) * 0.1; return; }
      const g = L.group ? PI : 0;
      L.hip.rotation.y = L.yaw + S(ph + g + L.idx * 0.3) * amp * 0.32 * L.side;
      L.joints[0].rotation.z = L.base[0] + Math.max(0, C(ph + g + L.idx * 0.3)) * amp * lift + (a.w.aggro && L.idx < 2 ? a.w.aggro * 0.9 : 0);
      L.joints[1].rotation.z = L.base[1] - (a.w.lie || 0) * 0.5;
    });
  }
  function spider(e, dt, t) {
    const r = e.rig, a = e.anim, W = a.w;
    const amp = Math.min(1.2, a.speed);
    legsGait(r, a, t, amp, 0.5);
    r.body.position.y = r.bodyY * (1 - W.lie * 0.35) + Math.abs(S(a.phase * TAU * 2)) * 0.01 * amp;
    r.body.rotation.x = -W.aggro * 0.4;
    if (r.abd) r.abd.rotation.x = S(t * 1.5) * 0.03 + W.aggro * 0.25;
    eyes(e, t, dt);
  }
  function scorpion(e, dt, t) {
    const r = e.rig, a = e.anim, W = a.w;
    const amp = Math.min(1.2, a.speed);
    legsGait(r, a, t, amp, 0.45);
    r.tail.forEach((T, i) => { T.g.rotation.x = T.base - W.aggro * (i === 0 ? 0.3 : 0.12) + S(t * 1.5 + i * 0.6) * 0.04 + (W.aggro ? S(t * 8) * 0.05 : 0); T.g.rotation.y = S(t * 0.8 + i) * 0.05; });
    r.claws.forEach((Cl) => { Cl.mv.rotation.y = Cl.s * (0.15 + 0.25 * Math.max(0, S(t * (2 + W.aggro * 8) + Cl.s))) ; Cl.arm.rotation.x = -W.aggro * 0.4; });
    if (r.uvMat) r.uvMat.emissiveIntensity = HP.world && HP.world.blacklight ? 0.9 + 0.1 * S(t * 3) : 0;
    eyes(e, t, dt);
  }
  function bat(e, dt, t) {
    const r = e.rig, a = e.anim, W = a.w;
    const fly = W.fly, hang = W.hang;
    const flap = S(t * 11);
    r.wings.forEach((Wg) => {
      const open = Math.max(fly, W.aggro * 0.8);
      Wg.g.rotation.y = Wg.s * 1.25 * (1 - open);
      Wg.g.rotation.z = Wg.s * (flap * 1.05 * fly - (1 - open) * (0.4 + hang * 0.9));
      Wg.inner.scale.y = 1;
      Wg.inner.scale.z = 1;
      const fold = (1 - open) * 0.6 + fly * (0.2 - 0.2 * flap);
      Wg.inner.scale.x = Wg.s * (1 - fold);
    });
    r.body.rotation.x = -fly * 0.1 + hang * 0;
    r.head.rotation.y = S(t * 0.7) * 0.4 * (1 - W.sleep);
    eyes(e, t, dt);
  }

  /* primates: quadruped locomotion plus arm gestures */
  function primate(e, dt, t) {
    quad(e, dt, t);
    const r = e.rig, W = e.anim.w;
    const idle = Math.max(0, 1 - Math.min(1, e.anim.speed || 0) * 2.5) * (1 - W.sleep) * (1 - W.lie) * (1 - W.dead);
    r.legs.forEach((L) => {
      if (!L.front) return;
      const s = L.s;
      L.hip.rotation.x += W.happy * S(t * 7 + s) * 0.9 - W.aggro * (0.7 + 0.5 * S(t * 14 + s * 1.6)) + idle * 0.25 * S(t * 0.6 + s * 2) - W.eat * 0.9;
      L.hip.rotation.z = (L.hip.rotation.z || 0) * 0.9 + s * (W.happy * 0.25 + W.aggro * 0.2);
      L.knee.rotation.x += W.eat * 0.8 + W.aggro * 0.4;
    });
    r.body.rotation.x -= W.eat * 0.35 + W.aggro * 0.12;
    if (r.tailBase && W.happy > 0.1) r.tailBase.rotation.y = S(t * 5) * 0.3 * W.happy;
  }
  HP.anim = { quad, primate, bird, fish, snake, spider, scorpion, bat };
})(window.HP);
