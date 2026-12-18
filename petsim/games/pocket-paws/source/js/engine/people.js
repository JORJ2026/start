// Cartoon villagers for the vet clinic: pet owners, Dr. Sol and you (the vet).
(function () {
  const PS = window.PS;
  const U = PS.util;
  const P = PS.people = {};
  const SKIN = ['#ffd9b8', '#f2c39a', '#e0a878', '#c68a5a', '#9a6440', '#6e4630'];
  const HAIR = ['#3a2a22', '#6b4a2a', '#c8903a', '#e8d080', '#a8401e', '#2a2a32', '#b8b8c0', '#e86fa0', '#4a7ae8'];
  const SHIRT = ['#ff8a8a', '#7ab8ff', '#7ed48a', '#ffd65a', '#c49aff', '#ff9f43', '#36c2a8', '#f4f0e8', '#ff8fb1'];
  const PANTS = ['#4a5a8a', '#3a3a48', '#8a6a4a', '#5a7a5a', '#6a4a7a'];
  const STYLES = ['short', 'bob', 'bun', 'spiky', 'cap', 'pony', 'bald'];

  P.randomLook = function (seed) {
    const r = U.rng(U.hash(String(seed || Math.random())));
    return { skin: U.pick(SKIN, r), hair: U.pick(HAIR, r), shirt: U.pick(SHIRT, r), pants: U.pick(PANTS, r), style: U.pick(STYLES, r), hat: U.pick(SHIRT, r), coat: false, h: 0.92 + r() * 0.16 };
  };
  P.vetLook = (who) => who === 'sol'
    ? { skin: '#9fd88a', hair: '#5a8a3a', shirt: '#7fd1c0', pants: '#3a5a6a', style: 'spiky', coat: true, h: 1.02, lizard: true }
    : { skin: '#f2c39a', hair: '#6b4a2a', shirt: '#7fd1c0', pants: '#3a5a6a', style: 'short', coat: true, h: 1.0, steth: true };

  P.build = function (look) {
    const T = PS.models.toon, S = PS.models.sphereGeo();
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 12);
    const mk = (geo, col, sx, sy, sz, x, y, z, par) => { const m = new THREE.Mesh(geo, T(col)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = !!PS.gfx.shadows; par.add(m); return m; };
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body); body.scale.setScalar(look.h || 1);
    // legs (pivot at hip)
    const legs = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(s * 0.1, 0.5, 0); body.add(piv); mk(cyl, look.pants, 0.075, 0.42, 0.075, 0, -0.21, 0, piv); mk(S, '#5a4030', 0.09, 0.06, 0.13, 0, -0.45, 0.04, piv); return piv; });
    // torso
    mk(S, look.coat ? '#ffffff' : look.shirt, 0.25, 0.32, 0.2, 0, 0.78, 0, body);
    if (look.coat) { mk(S, '#ffffff', 0.27, 0.2, 0.21, 0, 0.58, 0, body); mk(new THREE.BoxGeometry(1, 1, 1), look.shirt, 0.1, 0.22, 0.02, 0, 0.86, 0.19, body); }
    if (look.steth) { const st = mk(new THREE.TorusGeometry(1, 0.12, 6, 16, Math.PI), '#3a3a48', 0.12, 0.14, 0.12, 0, 0.92, 0.17, body); st.rotation.z = Math.PI; mk(S, '#b8bcc8', 0.035, 0.035, 0.02, 0.02, 0.76, 0.2, body); }
    // arms (pivot at shoulder)
    const arms = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(s * 0.27, 0.98, 0); body.add(piv); mk(cyl, look.coat ? '#ffffff' : look.shirt, 0.06, 0.36, 0.06, 0, -0.18, 0, piv); mk(S, look.skin, 0.06, 0.06, 0.06, 0, -0.38, 0, piv); piv.rotation.z = s * 0.12; return piv; });
    // head
    const head = new THREE.Group(); head.position.set(0, 1.32, 0); body.add(head);
    mk(S, look.skin, 0.27, 0.26, 0.25, 0, 0, 0, head);
    [-1, 1].forEach(s => { mk(S, '#2a2020', 0.035, 0.05, 0.02, s * 0.09, 0.02, 0.235, head); mk(S, '#ffb0b0', 0.045, 0.025, 0.01, s * 0.15, -0.06, 0.215, head); });
    const mouth = mk(S, '#8a3a3a', 0.04, 0.015, 0.01, 0, -0.1, 0.24, head);
    if (look.lizard) { mk(S, look.skin, 0.14, 0.1, 0.12, 0, -0.05, 0.22, head); [-1, 0, 1].forEach(i => mk(new THREE.ConeGeometry(1, 1, 6), '#e8a040', 0.04, 0.12, 0.04, i * 0.08, 0.27, -0.05, head)); }
    // hair styles
    const hc = look.hair;
    if (look.style !== 'bald' && !look.lizard) {
      mk(S, hc, 0.285, 0.16, 0.27, 0, 0.12, -0.02, head);
      mk(S, hc, 0.27, 0.22, 0.12, 0, 0.02, -0.15, head);
    }
    if (look.style === 'bob') [-1, 1].forEach(s => mk(S, hc, 0.08, 0.2, 0.18, s * 0.24, -0.04, -0.02, head));
    if (look.style === 'bun') mk(S, hc, 0.12, 0.12, 0.12, 0, 0.26, -0.12, head);
    if (look.style === 'pony') { const p = mk(S, hc, 0.07, 0.2, 0.07, 0, -0.05, -0.3, head); p.rotation.x = 0.4; }
    if (look.style === 'spiky' && !look.lizard) [-0.12, 0, 0.12].forEach(x => mk(new THREE.ConeGeometry(1, 1, 6), hc, 0.07, 0.16, 0.07, x, 0.24, 0, head));
    if (look.style === 'cap') { mk(S, look.hat, 0.29, 0.14, 0.28, 0, 0.14, 0, head); mk(new THREE.CylinderGeometry(1, 1, 1, 16), look.hat, 0.17, 0.02, 0.13, 0, 0.1, 0.22, head); }
    const person = { root, body, legs, arms, head, mouth, look, phase: Math.random() * 6, sit: 0 };
    person.update = function (dt, a) {
      const t = a.t + person.phase, w = a.walk || 0;
      person.sit = U.lerp(person.sit, a.sit ? 1 : 0, Math.min(1, dt * 6));
      const sw = Math.sin(t * 9) * w;
      legs.forEach((l, i) => { l.rotation.x = (i ? sw : -sw) * 0.7 - person.sit * 1.45; });
      arms.forEach((ar, i) => { ar.rotation.x = (i ? -sw : sw) * 0.6 - person.sit * 0.5; });
      if (a.wave) { arms[1].rotation.x = -2.6 + Math.sin(t * 10) * 0.25; arms[1].rotation.z = 0.3; } else arms[1].rotation.z = 0.12;
      if (a.carry) { arms.forEach(ar => { ar.rotation.x = -1.1; }); }
      if (a.work) { arms[0].rotation.x = -0.9 + Math.sin(t * 3) * 0.15; arms[1].rotation.x = -0.9 + Math.sin(t * 3 + 1) * 0.15; }
      body.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * w - person.sit * 0.06;
      body.position.z = person.sit * -0.05;
      head.rotation.y = U.lerp(head.rotation.y, a.look || 0, 0.1);
      head.rotation.z = a.talk ? Math.sin(t * 6) * 0.06 : U.lerp(head.rotation.z, a.sad ? 0.12 : 0, 0.1);
      head.rotation.x = U.lerp(head.rotation.x, a.sad ? 0.25 : 0, 0.1);
      mouth.scale.y = a.talk ? 0.015 + Math.abs(Math.sin(t * 14)) * 0.03 : 0.015;
    };
    return person;
  };
})();
