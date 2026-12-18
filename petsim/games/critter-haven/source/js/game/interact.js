/* Interactive, animated care actions: you physically pour, brush, scrub, throw, hand over treats & pills, etc.
   Particles + 3D tool props + per-action sessions that take pointer input. */
(function (PS) {
  'use strict';
  const G = PS.G, Node = PS.Node, V = PS.V3, clamp = PS.clamp, lerp = PS.lerp;

  // ---------------- particles ----------------
  const PKIND = {
    kibble: { col: '#7a4a24', r: 0.009, grav: 1, rough: 0.6, life: 3 }, flake: { col: '#e8702a', r: 0.006, grav: 0.08, life: 6, sx: 1.6, sy: 0.3 },
    drop: { col: '#7ab8f0', r: 0.007, grav: 1, alpha: 0.7, rough: 0.05, life: 2 }, foam: { col: '#ffffff', r: 0.02, grav: 0, rough: 0.3, life: 99 },
    bubble: { col: '#e8f6ff', r: 0.012, grav: -0.15, alpha: 0.5, rough: 0.05, life: 1.6 }, dust: { col: '#d8ccb8', r: 0.03, grav: -0.05, alpha: 0.35, life: 1.6, grow: 2.5 },
    dirt: { col: '#6a4a2a', r: 0.012, grav: 1, life: 1.6 }, fur: { col: '#c8a070', r: 0.01, grav: 0.25, life: 2.2, sx: 0.4, sy: 1.6 },
    sparkle: { col: '#fff2a0', r: 0.012, grav: -0.2, emis: [2.5, 2.2, 1.0], life: 1.0 }, crumb: { col: '#8a5a2a', r: 0.004, grav: 1, life: 1.5 },
    heart: { col: '#ff5a8a', r: 0.016, grav: -0.35, emis: [1.4, 0.3, 0.5], life: 1.4, heart: 1 }, mist: { col: '#dff0ff', r: 0.012, grav: 0.05, alpha: 0.35, life: 0.9, grow: 1.8 },
    ripple: { col: '#bfe4ff', r: 0.05, grav: 0, alpha: 0.4, life: 1.2, grow: 3, flat: 1 }, nail: { col: '#efe6d6', r: 0.004, grav: 1, life: 1.2 }, splash: { col: '#9ad0ff', r: 0.01, grav: 1, alpha: 0.75, life: 1.2 },
    seed: { col: '#c8a050', r: 0.005, grav: 1, life: 3 }, hay: { col: '#d8c070', r: 0.006, grav: 0.6, life: 2, sx: 0.3, sy: 2.5 }
  };
  class Particles {
    constructor(game) { this.g = game; this.root = new Node('particles'); this.list = []; this.meshes = {}; this.mats = {}; }
    mesh(kind) { const k = PKIND[kind]; const key = k.heart ? 'heart' : k.flat ? 'flat' : 'sphere'; if (!this.meshes[key]) this.meshes[key] = this.g.R.createMesh(k.heart ? G.merge([G.transform(G.sphere(1, 8), [-0.5, 0.3, 0], null, [0.62, 0.62, 0.62]), G.transform(G.sphere(1, 8), [0.5, 0.3, 0], null, [0.62, 0.62, 0.62]), G.transform(G.cylinder(0.85, 0.02, 1.2, 10), [0, 0.35, 0], [Math.PI, 0, 0])]) : k.flat ? G.annulus(0.85, 1, 24) : G.sphere(1, 8)); return this.meshes[key]; }
    mat(kind, col) { const k = PKIND[kind]; const key = kind + (col || ''); if (!this.mats[key]) this.mats[key] = { type: 'std', color: PS.col(col || k.col), rough: k.rough ?? 0.7, alpha: k.alpha ?? 1, emissive: k.emis || [0, 0, 0], doubleSided: !!k.flat }; return this.mats[key]; }
    emit(kind, pos, n, o) {
      o = o || {}; const k = PKIND[kind]; if (this.list.length > 600) return [];
      if (!this.root.parent) this.g.scene.add(this.root);
      const out = [];
      for (let i = 0; i < n; i++) {
        const node = new Node(kind, this.mesh(kind), this.mat(kind, o.col)); node.castShadow = false;
        const r = (o.r || k.r) * (0.7 + Math.random() * 0.6);
        node.pos = [pos[0] + (Math.random() - 0.5) * (o.spread || 0), pos[1] + (Math.random() - 0.5) * (o.spread || 0) * 0.5, pos[2] + (Math.random() - 0.5) * (o.spread || 0)];
        node.scl = [r * (k.sx || 1), r * (k.sy || 1), r * (k.sx || 1)]; node.rot = [Math.random() * 3, Math.random() * 3, 0]; if (k.flat) node.rot = [0, 0, 0];
        const v = o.vel || [0, 0, 0]; const j = o.jitter ?? 0.3;
        const p = { node, vel: [v[0] + (Math.random() - 0.5) * j, v[1] + (Math.random() - 0.5) * j, v[2] + (Math.random() - 0.5) * j], life: (o.life || k.life) * (0.8 + Math.random() * 0.4), t: 0, k, r, floor: o.floor ?? 0, stick: o.stick, parent: o.parent || this.root };
        p.parent.add(node); this.list.push(p); out.push(p);
      }
      return out;
    }
    update(dt) {
      for (const p of this.list) {
        p.t += dt; const k = p.k;
        if (!p.stick) {
          p.vel[1] -= 9.8 * k.grav * dt; for (let i = 0; i < 3; i++) p.node.pos[i] += p.vel[i] * dt;
          if (p.node.pos[1] < p.floor && k.grav > 0) { p.node.pos[1] = p.floor; p.vel[1] *= -0.25; p.vel[0] *= 0.5; p.vel[2] *= 0.5; }
          if (k.grow) { const s = p.r * (1 + p.t / p.life * k.grow); p.node.scl = [s, k.flat ? 1 : s, s]; }
          if (k.heart) { p.node.rot = [0, this.g.time * 2, 0]; }
          if (k.alpha) p.node.mat = p.node.mat; // shared
        }
      }
      this.list = this.list.filter(p => { if (p.t > p.life || p.dead) { if (p.node.parent) p.node.parent.remove(p.node); return false; } return true; });
    }
    clear() { for (const p of this.list) if (p.node.parent) p.node.parent.remove(p.node); this.list = []; }
  }

  // ---------------- tool props ----------------
  function buildTool(B, kind) {
    const root = new Node('tool_' + kind); const skin = B.mat('#e8b896', 0.6, { sheen: 0.3 }); const sleeve = B.mat('#4a7ac8', 0.8);
    const hand = (parent, cupped) => {
      const h = new Node('hand'); parent.add(h);
      B.node(h, 'palm', () => G.ellipsoid([0, 0, 0], 0.045, 0.018, 0.05, 14, 8), skin);
      for (let i = 0; i < 4; i++) B.node(h, 'finger', () => G.capsule([[0, 0, 0], [0, -0.004, 0.035], [0, -0.012, 0.06]], [[0.009, 0.008], [0.008, 0.007], [0.006, 0.006]], 8, 2, { sub: 2 }), skin, [-0.03 + i * 0.02, 0.002, 0.04], [cupped ? 0.5 : 0.1, 0, 0]);
      B.node(h, 'thumb', () => G.capsule([[0, 0, 0], [0.02, 0, 0.02], [0.03, -0.004, 0.04]], [[0.011, 0.01], [0.009, 0.008], [0.007, 0.007]], 8, 2, { sub: 2 }), skin, [0.04, 0, -0.005]);
      B.node(h, 'cuff', () => G.cylinder(0.035, 0.04, 0.12, 14), sleeve, [0, 0, -0.04], [-Math.PI / 2, 0, 0]);
      return h;
    };
    switch (kind) {
      case 'hand': hand(root); break;
      case 'scoop': B.node(root, 'scoopCup', () => G.lathe([[0.001, 0], [0.05, 0.005], [0.06, 0.05], [0.055, 0.052], [0.045, 0.01], [0.001, 0.008]], 18), B.mat('#d8d8dc', 0.3, { metal: 0.8, doubleSided: true }), [0, 0, 0], [Math.PI / 2, 0, 0]);
        B.node(root, 'scoopHandle', () => G.cylinder(0.01, 0.012, 0.12, 8), B.mat('#3a3a3a', 0.4), [0, 0, -0.06], [-Math.PI / 2, 0, 0]);
        root.userData.lip = [0, -0.0, 0.06]; break;
      case 'jug': B.node(root, 'jugBody', () => G.lathe([[0.001, 0], [0.06, 0.005], [0.065, 0.12], [0.045, 0.16], [0.04, 0.17], [0.03, 0.17]], 20), B.mat('#bfe0f2', 0.05, { alpha: 0.55, doubleSided: true }));
        B.node(root, 'jugWater', () => G.cylinder(0.058, 0.06, 0.1, 18), B.mat('#4a9ad8', 0.05, { alpha: 0.7 }), [0, 0.005, 0]);
        B.node(root, 'jugHandle', () => G.capsule([[0, 0.14, -0.05], [0, 0.12, -0.09], [0, 0.04, -0.08], [0, 0.03, -0.06]], [[0.008, 0.008], [0.008, 0.008], [0.008, 0.008], [0.008, 0.008]], 6, 1, { sub: 2 }), B.mat('#bfe0f2', 0.1));
        root.userData.lip = [0, 0.17, 0.035]; break;
      case 'brush': B.node(root, 'brushBack', () => G.box(0.06, 0.02, 0.11), B.mat('#a0703a', 0.5, { tex: PS.Tex.get('wood') }), [0, 0.02, 0]);
        B.node(root, 'brushHandle', () => G.capsule([[0, 0.02, -0.05], [0, 0.03, -0.16]], [[0.013, 0.01], [0.012, 0.009]], 8, 2, { sub: 1 }), B.mat('#a0703a', 0.5));
        B.node(root, 'bristles', () => G.box(0.055, 0.02, 0.1), B.mat('#e8e0d0', 0.9, { tex: PS.Tex.get('fabric'), uvScale: [20, 20] }), [0, 0.0, 0]); break;
      case 'sponge': B.node(root, 'sponge', () => G.box(0.07, 0.035, 0.05), B.mat('#f2d24a', 0.95, { tex: PS.Tex.get('sand'), uvScale: [3, 3] })); hand(root, true).pos = [0, 0.03, -0.03]; break;
      case 'towel': B.node(root, 'towel', () => G.box(0.12, 0.02, 0.09), B.mat('#e86a8a', 0.95, { tex: PS.Tex.get('fabric'), uvScale: [10, 10], sheen: 0.4 })); hand(root, true).pos = [0, 0.025, -0.01]; break;
      case 'ball': B.node(root, 'tball', () => G.sphere(1, 18), B.mat('#e8c83a', 0.4), null, null, [0.035, 0.035, 0.035]); break;
      case 'wand': B.node(root, 'wandStick', () => G.cylinder(0.005, 0.006, 0.6, 6), B.mat('#8a5a3a', 0.5), [0, 0, 0], [-Math.PI / 2 + 0.5, 0, 0]);
        root.userData.feather = B.node(null, 'feather', () => G.merge([G.capsule([[0, 0, 0], [0.01, -0.04, 0.02], [0, -0.09, 0]], [[0.012, 0.004], [0.022, 0.004], [0.004, 0.002]], 6, 1, { sub: 3 }), G.capsule([[0, 0, 0], [-0.015, -0.035, -0.01], [-0.01, -0.07, 0]], [[0.01, 0.004], [0.018, 0.004], [0.003, 0.002]], 6, 1, { sub: 3 })]), B.mat('#e84aa0', 0.8, { sheen: 0.6, doubleSided: true })); break;
      case 'rope': B.node(root, 'ropeBody', () => G.capsule([[0, 0, -0.18], [0, 0, 0], [0, 0, 0.18]], [[0.018, 0.018], [0.018, 0.018], [0.018, 0.018]], 8, 2, { sub: 3 }), B.mat('#d84a3a', 0.9, { tex: PS.Tex.get('fabric'), uvScale: [2, 12] }));
        for (const z of [-0.2, 0.2]) B.node(root, 'ropeKnot', () => G.sphere(1, 10), B.mat('#3a6ad8', 0.9), [0, 0, z], null, [0.028, 0.028, 0.028]); break;
      case 'treat': hand(root, true); B.node(root, 'biscuit', () => G.merge([G.capsule([[-0.02, 0, 0], [0.02, 0, 0]], [[0.008, 0.007], [0.008, 0.007]], 8, 2, { sub: 1 }), G.transform(G.sphere(1, 8), [-0.025, 0.005, 0], null, [0.01, 0.009, 0.009]), G.transform(G.sphere(1, 8), [-0.025, -0.005, 0], null, [0.01, 0.009, 0.009]), G.transform(G.sphere(1, 8), [0.025, 0.005, 0], null, [0.01, 0.009, 0.009]), G.transform(G.sphere(1, 8), [0.025, -0.005, 0], null, [0.01, 0.009, 0.009])]), B.mat('#c8884a', 0.7), [0, 0.02, 0.07]); break;
      case 'pill': hand(root, true); B.node(root, 'pillBody', () => G.capsule([[-0.008, 0, 0], [0.008, 0, 0]], [[0.006, 0.006], [0.006, 0.006]], 8, 3, { sub: 1 }), B.mat('#f2f2f2', 0.3), [0, 0.018, 0.07]); break;
      case 'dropper': B.node(root, 'dropGlass', () => G.cylinder(0.006, 0.004, 0.07, 8), B.mat('#cfe8f0', 0.05, { alpha: 0.6 }), [0, -0.07, 0]); B.node(root, 'dropBulb', () => G.sphere(1, 10), B.mat('#d84a3a', 0.6), [0, 0.01, 0], null, [0.012, 0.018, 0.012]); root.userData.lip = [0, -0.075, 0]; break;
      case 'clippers': B.node(root, 'clipA', () => G.box(0.012, 0.008, 0.09), B.mat('#e84a4a', 0.4), [0.008, 0, -0.03], [0, 0.15, 0]); B.node(root, 'clipB', () => G.box(0.012, 0.008, 0.09), B.mat('#e84a4a', 0.4), [-0.008, 0, -0.03], [0, -0.15, 0]); B.node(root, 'clipHead', () => G.box(0.02, 0.01, 0.025), B.mat('#c8ccd0', 0.2, { metal: 0.8 }), [0, 0, 0.02]); break;
      case 'toothbrush': B.node(root, 'tbHandle', () => G.box(0.01, 0.008, 0.14), B.mat('#4ab8e8', 0.4), [0, 0, -0.06]); B.node(root, 'tbHead', () => G.box(0.012, 0.012, 0.025), B.mat('#f2f2f2', 0.9), [0, 0.008, 0.01]); break;
      case 'scooper': B.node(root, 'scoopPan', () => G.box(0.14, 0.01, 0.12), B.mat('#3aa86a', 0.4), [0, 0, 0.06]); B.node(root, 'scoopRim', () => G.box(0.14, 0.04, 0.01), B.mat('#3aa86a', 0.4), [0, 0.02, 0]); B.node(root, 'scoopStick', () => G.cylinder(0.008, 0.008, 0.7, 6), B.mat('#3a3a3a', 0.4), [0, 0, 0], [-0.9, 0, 0]); break;
      case 'spray': B.node(root, 'sprayBody', () => G.lathe([[0.001, 0], [0.03, 0.005], [0.032, 0.11], [0.015, 0.13], [0.012, 0.15], [0.001, 0.15]], 14), B.mat('#4ab8a8', 0.3)); B.node(root, 'sprayTrig', () => G.box(0.012, 0.03, 0.03), B.mat('#2a2a2a', 0.4), [0, 0.13, 0.02]); B.node(root, 'nozzle', () => G.box(0.012, 0.012, 0.03), B.mat('#2a2a2a', 0.4), [0, 0.15, 0.025]); root.userData.lip = [0, 0.15, 0.04]; break;
      case 'tub': B.node(root, 'tubBody', () => G.lathe([[0.001, 0], [0.32, 0.01], [0.38, 0.2], [0.4, 0.22], [0.36, 0.22], [0.3, 0.03], [0.001, 0.03]], 30), B.mat('#e8eef2', 0.25, { doubleSided: true }));
        root.userData.water = B.node(root, 'tubWater', () => G.cylinder(0.34, 0.36, 0.01, 28), B.mat('#9ad0f0', 0.05, { alpha: 0.6 }), [0, 0.13, 0]); root.userData.water.castShadow = false; break;
      case 'shower': B.node(root, 'showerHead', () => G.lathe([[0.001, 0], [0.05, 0.005], [0.04, 0.03], [0.01, 0.04]], 14), B.mat('#c8ccd0', 0.2, { metal: 0.8, doubleSided: true }), [0, 0, 0], [Math.PI, 0, 0]); B.node(root, 'showerPipe', () => G.cylinder(0.008, 0.008, 0.3, 6), B.mat('#c8ccd0', 0.2, { metal: 0.8 }), [0, 0.02, 0]); break;
      case 'bucket': B.node(root, 'bucket', () => G.lathe([[0.001, 0], [0.1, 0.005], [0.12, 0.2], [0.115, 0.2], [0.095, 0.01], [0.001, 0.01]], 18), B.mat('#3a7ad8', 0.4, { doubleSided: true })); B.node(root, 'hose', () => G.capsule([[0, 0.2, 0], [0, 0.45, 0.1], [0, 0.6, 0.35], [0, 0.45, 0.55]], [[0.008, 0.008], [0.008, 0.008], [0.008, 0.008], [0.008, 0.008]], 6, 1, { sub: 3 }), B.mat('#d8e8e0', 0.2, { alpha: 0.7 })); break;
      case 'jar': B.node(root, 'jarBody', () => G.lathe([[0.001, 0], [0.04, 0.005], [0.045, 0.1], [0.03, 0.12], [0.03, 0.13]], 14), B.mat('#e8e2d8', 0.6)); root.userData.lip = [0, 0.13, 0]; break;
      case 'stethoscope': B.node(root, 'stethDisc', () => G.cylinder(0.022, 0.022, 0.012, 16), B.mat('#c8ccd0', 0.15, { metal: 0.9 }), [0, 0, 0], [Math.PI / 2, 0, 0]); B.node(root, 'stethTube', () => G.capsule([[0, 0, -0.01], [0, 0.08, -0.1], [0.05, 0.2, -0.15]], [[0.005, 0.005], [0.005, 0.005], [0.005, 0.005]], 6, 1, { sub: 3 }), B.mat('#2a2a2a', 0.4)); break;
      case 'thermometer': B.node(root, 'thermo', () => G.capsule([[0, 0, 0], [0, 0, 0.1]], [[0.006, 0.006], [0.004, 0.004]], 8, 2, { sub: 1 }), B.mat('#f2f2f2', 0.3)); B.node(root, 'thermoTip', () => G.sphere(1, 8), B.mat('#c8ccd0', 0.1, { metal: 0.9 }), [0, 0, 0.1], null, [0.005, 0.005, 0.008]); break;
      case 'light': B.node(root, 'penlight', () => G.cylinder(0.008, 0.008, 0.11, 10), B.mat('#2a2a2a', 0.3, { metal: 0.5 }), [0, 0, 0], [Math.PI / 2, 0, 0]); B.node(root, 'penGlow', () => G.sphere(1, 8), B.mat('#fff8d0', 0.2, { emissive: [3, 2.8, 2] }), [0, 0, 0.11], null, [0.009, 0.009, 0.009]); break;
      case 'syringe': B.node(root, 'syrBody', () => G.cylinder(0.008, 0.008, 0.08, 10), B.mat('#e8f0f4', 0.05, { alpha: 0.6 }), [0, 0, 0], [Math.PI / 2, 0, 0]); root.userData.fill = B.node(root, 'syrFill', () => G.cylinder(0.007, 0.007, 0.07, 10), B.mat('#c81e2a', 0.3), [0, 0, 0.005], [Math.PI / 2, 0, 0]); B.node(root, 'needle', () => G.cylinder(0.0012, 0.0012, 0.03, 4), B.mat('#c8ccd0', 0.1, { metal: 0.9 }), [0, 0, 0.08], [Math.PI / 2, 0, 0]); break;
      case 'plate': B.node(root, 'xplate', () => G.box(0.4, 0.02, 0.3), B.mat('#3a4a5a', 0.3, { emissive: [0.1, 0.2, 0.3] })); break;
      case 'bandage': B.node(root, 'bandRoll', () => G.cylinder(0.02, 0.02, 0.04, 14), B.mat('#f2f2ee', 0.9, { tex: PS.Tex.get('fabric'), uvScale: [4, 4] }), [0, 0, 0], [0, 0, Math.PI / 2]); break;
      case 'carrier': B.node(root, 'carBox', () => G.box(0.7, 0.5, 0.5), B.mat('#5a8ad8', 0.4), [0, 0.25, 0]); B.node(root, 'carHandle', () => G.box(0.4, 0.06, 0.1), B.mat('#2a3a5a', 0.4), [0, 0.53, 0]);
        root.userData.door = B.node(root, 'carDoor', () => G.box(0.4, 0.36, 0.02), B.mat('#d8dde4', 0.3, { metal: 0.6 }), [0, 0.22, 0.26]); break;
      case 'toyball': B.node(root, 'tball2', () => G.sphere(1, 18), B.mat('#e84a6a', 0.4), null, null, [0.04, 0.04, 0.04]); break;
      case 'chew': B.node(root, 'chewStick', () => G.cylinder(0.012, 0.012, 0.12, 8), B.mat('#a07a4a', 0.7, { tex: PS.Tex.get('bark') }), [0, 0.012, 0], [0, 0, Math.PI / 2]); break;
      case 'bell': B.node(root, 'bellBody', () => G.lathe([[0.001, 0], [0.03, 0.005], [0.022, 0.03], [0.008, 0.045], [0.001, 0.05]], 14), B.mat('#e8c83a', 0.2, { metal: 0.9, doubleSided: true })); break;
    }
    root.castShadow = true; return root;
  }

  // ---------------- interaction manager ----------------
  class Interact {
    constructor(game) {
      this.g = game; this.parts = new Particles(game); this.session = null; this.tools = []; this.B = null;
      this.hud = PS.h('div', { id: 'ihud', class: 'panel hidden' }); document.body.appendChild(this.hud);
    }
    get Bld() { if (!this.B) this.B = new PS.Builder(this.g.R); return this.B; }
    tool(kind, item, scale) { const t = kind === 'toygen' ? PS.Gear.buildToy(this.Bld, item, scale) : kind.indexOf('laser') === 0 ? PS.Gear.buildLaser(this.Bld, kind) : buildTool(this.Bld, kind); this.g.scene.add(t); this.tools.push(t); if (t.userData.feather) { this.g.scene.add(t.userData.feather); this.tools.push(t.userData.feather); } return t; }
    removeTools() { for (const t of this.tools) if (t.parent) t.parent.remove(t); this.tools = []; }
    // ---- camera helpers ----
    focus(p, dist, pitch) { const o = this.g.orbit; this._camSave = this._camSave || { target: o.target.slice(), dist: o.dist, pitch: o.pitch, follow: this.g.followSel }; this.g.followSel = false; this._camGoal = { target: p.slice(), dist, pitch: pitch ?? o.pitch }; }
    restoreCam() { if (this._camSave) { this.g.orbit.dist = this._camSave.dist; this.g.orbit.pitch = this._camSave.pitch; this.g.followSel = true; } this._camSave = null; this._camGoal = null; }
    // ---- input ----
    rayFrom(e) { const [nx, ny] = this.g.ndc(e); return this.g.cam.ray(nx, ny); }
    onPlane(e, y) { const r = this.rayFrom(e); if (Math.abs(r.d[1]) < 1e-4) return null; const t = (y - r.o[1]) / r.d[1]; if (t < 0) return null; return V.add(r.o, V.scale(r.d, t)); }
    onFacing(e, point) { // plane through point facing camera
      const r = this.rayFrom(e); const n = V.norm(V.sub(this.g.cam.pos, point)); const den = V.dot(n, r.d); if (Math.abs(den) < 1e-5) return null; const t = V.dot(V.sub(point, r.o), n) / den; return V.add(r.o, V.scale(r.d, t)); }
    petHit(e, pet) { // ray vs ellipsoid around the pet body
      const r = this.rayFrom(e); const b = pet.rig.body.worldPos(); const s = pet.spec; const rx = (s.rx || s.r || 0.1) * 1.25, ry = (s.ry || s.r || 0.1) * 1.3, rz = Math.max((s.L || 0.2) * 0.62, 0.05);
      const cy = Math.cos(-pet.yaw), sy = Math.sin(-pet.yaw);
      const toL = (v) => [v[0] * cy + v[2] * sy, v[1], -v[0] * sy + v[2] * cy];
      const o = toL(V.sub(r.o, b)), d = toL(r.d);
      const O = [o[0] / rx, o[1] / ry, o[2] / rz], D = [d[0] / rx, d[1] / ry, d[2] / rz];
      const a = V.dot(D, D), bb = 2 * V.dot(O, D), c = V.dot(O, O) - 1; const disc = bb * bb - 4 * a * c; if (disc < 0) return null;
      const t = (-bb - Math.sqrt(disc)) / (2 * a); if (t < 0) return null;
      const lp = V.add(o, V.scale(d, t)); const nl = V.norm([lp[0] / (rx * rx), lp[1] / (ry * ry), lp[2] / (rz * rz)]);
      const toW = (v) => [v[0] * cy - v[2] * sy, v[1], v[0] * sy + v[2] * cy];
      return { p: V.add(b, toW(lp)), n: toW(nl), local: lp };
    }
    down(e) { if (!this.session) return false; this.isDown = true; this.last = [e.clientX, e.clientY]; this.session.onDown && this.session.onDown(e); return true; }
    move(e) { if (!this.session) return false; this.lastMoveT = performance.now(); const s = this.session; const dx = this.last ? e.clientX - this.last[0] : 0, dy = this.last ? e.clientY - this.last[1] : 0; this.last = [e.clientX, e.clientY]; this.lastE = e; s.onMove && s.onMove(e, dx, dy); return !!s.captureDrag && this.isDown; }
    up(e) { if (!this.session) return false; this.isDown = false; this.session.onUp && this.session.onUp(e); return true; }
    // ---- session lifecycle ----
    start(sess) {
      if (this.session) this.end(false);
      sess.kind = sess.kind || this.g._actKind; this.g._actKind = null;
      this.session = sess; sess.t = 0; sess.progress = sess.progress || 0;
      const pet = sess.pet; if (pet) { pet.scripted = true; pet.target = null; pet.after = null; }
      this.renderHud(); this.g.canvas.style.cursor = sess.cursor || 'crosshair';
      sess.init && sess.init();
    }
    end(ok) {
      const s = this.session; if (!s) return; this.session = null;
      this.g._ctx = s.kind; try { s.finish && s.finish(ok); } catch (err) { console.error(err); } this.g._ctx = null;
      if (s.pet) { s.pet.scripted = false; s.pet.jumpY = 0; s.pet.leanYaw = 0; s.pet.leanRoll = 0; s.pet.headTilt = 0; if (!s.keepState) s.pet.setState('idle', 1.5); }
      this.removeTools(); this.restoreCam(); this.hud.classList.add('hidden'); this.g.canvas.style.cursor = '';
      this.g.ui && this.g.ui.refreshPet();
    }
    renderHud() {
      const s = this.session; if (!s) { this.hud.classList.add('hidden'); return; }
      this.hud.innerHTML = ''; this.hud.classList.remove('hidden');
      const bar = PS.h('div', { class: 'ibar' }, PS.h('div', { class: 'ifill' })); this.fillEl = bar.firstChild;
      this.hintEl = PS.h('div', { class: 'ihint' }, s.hint || '');
      const btns = PS.h('div', { class: 'row2', style: 'margin:6px 0 0;justify-content:center' });
      for (const b of (s.buttons || [])) btns.append(PS.h('button', { class: b.cls || '', onclick: () => { b.fn(); } }, b.label));
      if (!s.noDone) btns.append(PS.h('button', { class: 'green', onclick: () => this.end(true) }, s.doneLabel || '✓ Done'));
      btns.append(PS.h('button', { onclick: () => this.end(false) }, '✖ Stop'));
      this.hud.append(PS.h('div', { class: 'ititle' }, s.title || ''), this.hintEl, s.noBar ? '' : bar, btns);
      this.btnRow = btns;
    }
    setHint(t) { if (this.hintEl && this.hintEl.textContent !== t) this.hintEl.textContent = t; }
    update(dt) {
      this.parts.update(dt);
      // eating / drinking visuals for any pet
      this.consumeVisuals(dt);
      this.stationUpdate(dt);
      if (this._camGoal) { const o = this.g.orbit, gl = this._camGoal; o.target = V.lerp(o.target, gl.target, Math.min(1, dt * 4)); o.dist = lerp(o.dist, gl.dist, Math.min(1, dt * 4)); o.pitch = lerp(o.pitch, gl.pitch, Math.min(1, dt * 3)); }
      const s = this.session; if (!s) return;
      s.t += dt; if (s.pet && !s.pet.node) { this.end(false); return; }
      s.update && s.update(dt);
      if (this.isDown || (this.lastMoveT && performance.now() - this.lastMoveT < 4000)) { this.hintEl && this.hintEl.classList.remove('nudge'); } else if (s.t > 4 && this.hintEl) this.hintEl.classList.add('nudge');
      if (this.fillEl) this.fillEl.style.width = Math.round(clamp(s.progress, 0, 1) * 100) + '%';
      if (s.autoEnd && s.progress >= 1) { s.doneT = (s.doneT || 0) + dt; if (s.doneT > (s.autoEndDelay ?? 0.5)) this.end(true); }
    }
    // ---------- continuous visuals for eating/drinking ----------
    consumeVisuals(dt) {
      const g = this.g; if (!g.garden || !g.state.bowls) return; const b = g.state.bowls;
      for (const p of g.pets) {
        if (p.state === 'eat' && p.kind !== 'fish') { b.foodLevel = Math.max(0, (b.foodLevel || 0) - dt * 0.09); if (Math.random() < dt * 6) this.parts.emit('crumb', V.add(g.garden.foodBowl.pos, [0, 0.06, 0.05]), 1, { vel: [0, 0.6, 0.4], jitter: 0.6 }); }
        if (p.state === 'drink' && p.kind !== 'fish') { b.water = Math.max(0, (b.water || 0) - dt * 0.05); if (Math.random() < dt * 4) this.parts.emit('splash', V.add(g.garden.waterBowl.pos, [0, 0.05, 0.04]), 1, { vel: [0, 0.6, 0.3], jitter: 0.5 }); }
        if (p.state === 'eat' && p.kind === 'fish' && Math.random() < dt * 3) this.parts.emit('bubble', p.headWorld(), 1, { vel: [0, 0.1, 0] });
      }
      if (this._bowlT === undefined || (this._bowlT -= dt) < 0) { this._bowlT = 0.2; g.updateBowls(); }
    }
    // ---------- station activity animation ----------
    stationUpdate(dt) {
      const g = this.g; if (!g.garden) return;
      for (const p of g.pets) {
        if (p.state !== 'special' || p.kind !== 'quad' || p.scripted) { if (p._stn) { p.jumpY = 0; p._stn = null; p.pos[1] = 0; if (p.node) p.node.visible = true; } continue; }
        const id = PS.SP[p.def.species].special.id; const st = g.garden.stations[id]; if (!st) continue;
        p._stn = p._stn || { t: 0, base: p.pos.slice() }; const S = p._stn; S.t += dt; const H = p.spec.H || 0.1;
        const anim = { scratch: 'scratchpost', exercise: 'run', forage: 'dig', explore: 'dig', tunnel: 'tunnel', climb: 'climb', roam: 'graze', cache: 'dig', wheel: 'wheel', warmth: 'bask', dust: 'roll', digbox: 'dig', hidey: 'hide', pond: 'swim', jungle: 'climb' }[id] || 'play';
        const sp = st.pos;
        if (id === 'digbox') { p.pos = [sp[0] + Math.sin(S.t * 0.4) * 0.15, sp[1] + 0.07, sp[2]]; }
        if (anim === 'scratchpost' || anim === 'dig' || anim === 'bask' || anim === 'roll') { p.state = 'special'; p.animOverride = anim; if (anim === 'dig' && Math.random() < dt * 10) this.parts.emit('dirt', V.add(p.pos, [0, 0.05, 0]), 1, { vel: [-Math.sin(p.yaw) * 1.2, 1.4, -Math.cos(p.yaw) * 1.2], jitter: 0.6 }); if (anim === 'roll' && Math.random() < dt * 8) this.parts.emit('dust', V.add(p.pos, [0, 0.05, 0]), 1, { vel: [0, 0.3, 0], jitter: 0.3 }); if (anim === 'scratchpost') p.yaw = Math.atan2(sp[0] - p.pos[0], sp[2] - p.pos[2]); }
        else if (anim === 'run') { const a = S.t * 1.6; const R = 1.0; p.pos = [sp[0] + Math.cos(a) * R, 0, sp[2] + Math.sin(a) * R * 0.6]; p.yaw = Math.atan2(-Math.sin(a), Math.cos(a) * 0.6); p.vel = 2.2; p.animOverride = null; const nearBar = Math.abs(Math.cos(a)) < 0.25; p.jumpY = nearBar ? Math.sin((Math.abs(Math.cos(a)) / 0.25) * Math.PI) * 0.25 * Math.max(H, 0.2) * 2 : 0; }
        else if (anim === 'tunnel') { const u = (S.t * 0.35) % 1; p.pos = [sp[0] + Math.sin(u * Math.PI) * 0.3, 0, sp[2] - 0.6 + u * 1.2]; p.yaw = 0; p.vel = 0.6; }
        else if (anim === 'climb') { const top = id === 'jungle' ? 1.5 : 1.0; const u = (Math.sin(S.t * 0.6 - Math.PI / 2) * 0.5 + 0.5); p.pos = [sp[0] + (id === 'jungle' ? -0.8 : 0.05), u * top, sp[2] + (id === 'jungle' ? 0.55 : 0.1)]; p.animOverride = 'climb'; p.yaw = Math.PI; }
        else if (anim === 'graze') { p.animOverride = 'dig'; p.pos[0] += Math.sin(S.t * 0.3) * dt * 0.1; if (Math.random() < dt * 2) this.parts.emit('hay', V.add(p.headWorld(), [0, -0.05, 0]), 1, { vel: [0, 0.2, 0] }); }
        else if (anim === 'wheel') { const w = st.children[0]; p.pos = [sp[0], sp[1] + 0.02, sp[2]]; p.yaw = Math.PI / 2; p.vel = 1.2; if (w) w.rot[2] -= dt * 9; }
        else if (anim === 'hide') { p.pos = [sp[0], sp[1], sp[2] + 0.05]; const peek = Math.sin(S.t * 1.2) > 0.3; p.node.visible = peek; p.yaw = 0; }
        else if (anim === 'swim') { const s2 = p.spec; const y = 0.18 - ((s2.H || 0.05) + (s2.ry || 0.05) * 0.65 - (s2.H || 0.05) * 1.05) + (s2.ry || 0.05) * 0.25; p.pos = [sp[0] + Math.cos(S.t * 0.8) * 0.4, Math.max(0.02, y), sp[2] + Math.sin(S.t * 0.8) * 0.4]; p.yaw = Math.atan2(-Math.sin(S.t * 0.8), Math.cos(S.t * 0.8)); p.animOverride = 'swim'; if (Math.random() < dt * 3) this.parts.emit('ripple', [p.pos[0], 0.19, p.pos[2]], 1, {}); }
      }
    }
  }

  // ================= sessions =================
  const S = {};
  // ---- FEED: hold to pour from a scoop into the bowl ----
  S.feed = (I, pet, itemId) => {
    const g = I.g, st = g.state.bowls; const it = PS.itemById(itemId);
    if (pet.kind === 'fish') return S.feedFish(I, pet, itemId);
    const bowl = g.garden.foodBowl; const bp = bowl.pos; let level = st.foodLevel || 0; let pouring = false; let spilled = false; let emitT = 0;
    const isSeed = ['bird', 'mouse', 'hamster', 'squirrel', 'rabbit', 'guinea', 'chinchilla', 'farm', 'deer'].includes(pet.def.species);
    return {
      pet, title: `${it ? it.icon + ' ' + it.name : 'Food'} → bowl`, hint: 'Hold the mouse/finger down to pour. Release when the bowl is full — don\'t overfill!', captureDrag: true,
      init() { I.focus([bp[0], 0.12, bp[2]], 1.1, 0.5); this.scoop = I.tool(it && it.cat === 'meal' ? 'scoop' : 'scoop'); this.scoop.pos = [bp[0] - 0.05, 0.32, bp[2] + 0.02]; pet.goTo([bp[0] + 0.6, 0, bp[2] + 0.6], null, 1.2); pet.after = null; pet.scripted = true; },
      onDown() { pouring = true; }, onUp() { pouring = false; if (level > 0.25) { this.progress = Math.max(this.progress, 1); } },
      update(dt) {
        const tilt = pouring ? -1.25 : -0.15; this.scoop.rot[2] = lerp(this.scoop.rot[2], tilt, Math.min(1, dt * 6));
        this.scoop.pos[1] = 0.32 + Math.sin(this.t * 2) * 0.01;
        if (pouring && this.scoop.rot[2] < -0.8) {
          level += dt * 0.42; emitT -= dt;
          if (emitT < 0) { emitT = 0.025; I.parts.emit(isSeed ? 'seed' : 'kibble', [this.scoop.pos[0] + 0.07, this.scoop.pos[1] - 0.02, this.scoop.pos[2]], 1, { vel: [0.1, -0.2, 0], jitter: 0.15, floor: level > 0.05 ? 0.07 + Math.min(level, 1) * 0.025 : 0.065, life: 1.2 }); g.sfx('pour'); }
          if (level > 1.15) { if (!spilled) { g.toast('Whoa — too much! Overfilling wastes food and leads to overeating.', 'warn'); spilled = true; } I.parts.emit(isSeed ? 'seed' : 'kibble', V.add(bp, [0.09, 0.06, 0]), 1, { vel: [0.6, 0.4, 0.2], jitter: 0.6 }); }
        }
        st.foodLevel = Math.min(level, 1.25); st.food = itemId; g.updateBowls();
        this.progress = Math.min(1, level); I.setHint(level < 0.3 ? 'Hold to pour…' : level < 0.9 ? 'Keep pouring… nearly full' : 'Full! Release and press Done.');
      },
      finish(ok) { if (level > 0.05) { st.foodServ = 2; if (spilled) g.applyEffect(pet, { health: -1 }); pet.scripted = false; pet.goTo(g.world.spot('food', pet), 'eat', 1.3); g.sfx('bowl'); } },
      keepState: true
    };
  };
  S.feedFish = (I, pet, itemId) => {
    const g = I.g; const t = g.garden.aquarium.userData.tank; const top = [(t.min[0] + t.max[0]) / 2, t.max[1] + 0.25, (t.min[2] + t.max[2]) / 2]; let shakes = 0; let shakeT = 0;
    return { pet, title: '🐟 Sprinkle food into the tank', hint: 'Click (or tap) to shake a pinch of food in. 2–3 pinches is plenty.',
      init() { I.focus([top[0], t.max[1] - 0.1, top[2]], 1.6, 0.35); this.jar = I.tool('jar'); this.jar.pos = top.slice(); this.jar.rot = [0, 0, -2.2]; },
      onDown() { shakeT = 0.35; shakes++; g.state.bowls.tank = itemId; I.parts.emit('flake', [top[0] + (Math.random() - 0.5) * 0.3, t.max[1] - 0.02, top[2] + (Math.random() - 0.5) * 0.2], 10, { vel: [0, -0.05, 0], jitter: 0.08, floor: t.min[1] - 0.05, spread: 0.12 }); g.sfx('pour');
        for (const f of g.pets.filter(f => f.kind === 'fish')) { f.scripted = false; f.goTo([top[0] + (Math.random() - 0.5) * 0.3, t.max[1] - 0.06, top[2]], 'eat', 1.4); }
        if (shakes > 4) g.toast('Uneaten food rots and pollutes the water — less is more!', 'warn'); },
      update(dt) { shakeT -= dt; this.jar.rot[0] = shakeT > 0 ? Math.sin(this.t * 40) * 0.3 : 0; this.progress = Math.min(1, shakes / 2); },
      finish() { }, keepState: true, autoEnd: false };
  };
  // ---- WATER: hold to pour from a jug ----
  S.water = (I, pet) => {
    const g = I.g, st = g.state.bowls; const bowl = g.garden.waterBowl; const bp = bowl.pos; let level = st.water || 0; let pouring = false; let emitT = 0;
    return { pet, title: '💧 Fill the water bowl', hint: 'Hold to tip the jug and pour. Stop before it overflows!', captureDrag: true,
      init() { I.focus([bp[0], 0.12, bp[2]], 1.1, 0.5); this.jug = I.tool('jug'); this.jug.pos = [bp[0] - 0.08, 0.2, bp[2]]; },
      onDown() { pouring = true; }, onUp() { pouring = false; },
      update(dt) { this.jug.rot[2] = lerp(this.jug.rot[2], pouring ? -1.5 : -0.1, Math.min(1, dt * 5));
        if (pouring && this.jug.rot[2] < -1.0) { level = Math.min(1.15, level + dt * 0.4); emitT -= dt; if (emitT < 0) { emitT = 0.015; I.parts.emit('drop', [this.jug.pos[0] + 0.15, this.jug.pos[1] + 0.02, this.jug.pos[2]], 2, { vel: [0.15, -0.3, 0], jitter: 0.06, floor: 0.07, life: 0.6 }); }
          if (Math.random() < dt * 10) g.sfx('water'); if (level > 1.05) I.parts.emit('splash', V.add(bp, [0.1, 0.05, 0]), 2, { vel: [0.5, 0.6, 0.3], jitter: 0.5 }); }
        st.water = Math.min(1, level); g.updateBowls(); this.progress = Math.min(1, level); I.setHint(level < 0.9 ? 'Hold to pour…' : 'Full! Press Done.'); },
      finish() { if (level > 0.1) { pet.scripted = false; pet.goTo(g.world.spot('water', pet), 'drink', 1.2); g.emit('water', pet); } }, keepState: true };
  };
  // ---- PET: stroke with your hand ----
  S.pet = (I, pet) => {
    const g = I.g; let stroke = 0; let lastP = null; let heartT = 0; const name = pet.def.name;
    return { pet, title: `✋ Petting ${name}`, hint: `Drag your hand over ${name} to stroke. Try the back and head!`, captureDrag: true, cursor: 'grab',
      init() { pet.target = null; pet.setState(pet.kind === 'quad' ? 'lean' : 'idle', 1e9); this.hand = I.tool('hand'); this.hand.visible = false; const c = pet.rig.body.worldPos(); I.focus([c[0], c[1] + 0.05, c[2]], Math.max(0.45, (pet.rig.radius || 0.3) * 2.4), 0.45); },
      onMove(e) { const hit = I.petHit(e, pet); if (!hit) { this.hand.visible = false; lastP = null; return; }
        this.hand.visible = true; const p = V.add(hit.p, V.scale(hit.n, 0.015)); this.hand.pos = p; this.hand.rot = [Math.asin(clamp(-hit.n[2], -1, 1)) * 0 - 0.2, pet.yaw + Math.PI, 0]; this.hand.scl = [1, 1, 1].map(() => Math.max(0.4, Math.min(1.6, (pet.spec.L || 0.3) * 2.2)));
        if (I.isDown && lastP) { const d = V.dist(p, lastP); stroke += d; if (pet.kind === 'quad') { pet.leanYaw = clamp((hit.local[0] / (pet.spec.rx || 0.1)) * 0.4, -0.5, 0.5); pet.leanRoll = clamp(-hit.local[0] * 2, -0.15, 0.15); } }
        lastP = p; },
      update(dt) { const need = Math.max(0.6, (pet.spec.L || 0.3) * 8); this.progress = stroke / need; heartT -= dt;
        if (I.isDown && heartT < 0 && this.hand.visible) { heartT = 0.35; I.parts.emit('heart', V.add(this.hand.pos, [0, 0.05, 0]), 1, { vel: [0, 0.4, 0], jitter: 0.2, r: 0.012 * Math.max(0.6, (pet.spec.L || 0.3) * 2.5) }); if (Math.random() < 0.4) g.voice(pet.def.species); if (pet.kind === 'quad' && Math.random() < 0.3 && pet.def.species !== 'dog') this.hand.pos[1] += 0; }
        if (pet.kind === 'bird' && I.isDown) pet.pose.eyes = 0.3; },
      finish(ok) { if (this.progress > 0.25) { const k = Math.min(1, this.progress); g.applyEffect(pet, { social: 16 * k, fun: 6 * k, bond: 2 + 2 * k }); g.emit('pet', pet); if (pet.def.species === 'bird' && pet.def.bond > 35) g.birdTalk(pet); } },
      autoEnd: true, autoEndDelay: 0.8 };
  };
  // ---- PLAY ----
  S.play = (I, pet, itemId) => {
    const it = itemId ? PS.itemById(itemId) : null; const sp = pet.def.species;
    if (it && it.id === 'feather') return S.wand(I, pet, it);
    if (it && it.id === 'rope') return S.tug(I, pet, it);
    if (it && ['puzzle', 'chew_wood', 'mirror_bell', 'cave'].includes(it.id) || pet.kind !== 'quad' && pet.kind !== 'bird') return S.toyPlay(I, pet, it);
    if (!it && pet.kind === 'quad') return S.wand(I, pet, null);
    if (pet.kind === 'bird') return S.toyPlay(I, pet, it);
    return S.fetch(I, pet, it);
  };
  S.fetch = (I, pet, it) => {
    const g = I.g; let start = null, aim = null; const ball = { pos: null, vel: [0, 0, 0], live: false, rest: 0 }; let throws = 0; let phase = 'aim'; const home = pet.pos.slice();
    return { pet, title: `${it ? it.icon : '⚾'} Fetch with ${pet.def.name}`, hint: 'Press, drag BACK toward you and release to throw (like a slingshot).', captureDrag: true,
      init() { this.ball = it && it.toy ? I.tool('toygen', it, clamp((pet.spec.L || 0.3) / 0.4, 0.5, 2.2)) : I.tool('ball'); this.hand = I.tool('hand'); const c = pet.pos; I.focus([c[0], 0.3, c[2]], 4.0, 0.42); this.resetBall(); pet.setState('crouch', 1e9); },
      resetBall() { const cp = g.cam.pos, t = pet.pos; const dir = V.norm([t[0] - cp[0], 0, t[2] - cp[2]]); this.origin = [t[0] - dir[0] * 0.6, 0.5, t[2] - dir[2] * 0.6]; this.ball.pos = this.origin.slice(); this.hand.pos = V.add(this.origin, [0, -0.04, -0.02]); this.hand.visible = true; ball.live = false; phase = 'aim'; },
      onDown(e) { if (phase !== 'aim') return; start = [e.clientX, e.clientY]; },
      onMove(e) { if (phase !== 'aim' || !start || !I.isDown) return; aim = [e.clientX - start[0], e.clientY - start[1]]; const pull = Math.min(1, Math.hypot(aim[0], aim[1]) / 200); this.ball.pos = V.add(this.origin, [0, -pull * 0.1, 0]); this.hand.pos = V.add(this.ball.pos, [0, -0.04, -0.02]); },
      onUp() { if (phase !== 'aim' || !start || !aim) { start = null; return; } const pull = Math.min(1, Math.hypot(aim[0], aim[1]) / 200); if (pull < 0.08) { start = null; return; }
        const cp = g.cam.pos; const fwd = V.norm([this.origin[0] - cp[0], 0, this.origin[2] - cp[2]]); const right = [fwd[2], 0, -fwd[0]];
        const side = clamp(-aim[0] / 200, -1, 1); const spd = 3 + pull * 6;
        g.emit('fetch', pet); ball.vel = V.add(V.scale(V.norm(V.add(fwd, V.scale(right, side * 0.6))), spd), [0, 2 + pull * 3, 0]); ball.live = true; ball.rest = 0; phase = 'flying'; this.hand.visible = false; start = null; aim = null; throws++; g.sfx('throw');
        pet.setState('idle', 1e9); },
      update(dt) {
        const b = this.ball;
        if (ball.live) { ball.vel[1] -= 9.8 * dt; for (let i = 0; i < 3; i++) b.pos[i] += ball.vel[i] * dt; const r = 0.035;
          if (b.pos[1] < r) { b.pos[1] = r; if (Math.abs(ball.vel[1]) > 0.6) { g.sfx('bounce'); I.parts.emit('dust', [b.pos[0], 0.02, b.pos[2]], 2, { vel: [0, 0.2, 0] }); } ball.vel[1] *= -0.55; ball.vel[0] *= 0.82; ball.vel[2] *= 0.82; }
          b.pos[0] = clamp(b.pos[0], -13, 13); b.pos[2] = clamp(b.pos[2], -6, 13); b.rot[0] += ball.vel[2] * dt * 20; b.rot[2] -= ball.vel[0] * dt * 20;
          if (V.len(ball.vel) < 0.3 && b.pos[1] < 0.04) { ball.rest += dt; } }
        if (phase === 'flying') { pet.scripted = true; const tgt = [b.pos[0], 0, b.pos[2]]; this.chase(tgt, dt, 2.6); if (Math.hypot(pet.pos[0] - b.pos[0], pet.pos[2] - b.pos[2]) < Math.max(0.15, (pet.spec.L || 0.3) * 0.6) && b.pos[1] < 0.25) { phase = 'carry'; ball.live = false; g.applyEffect(pet, { fun: 10, energy: -4 }); if (pet.def.species !== 'dog') { phase = 'pounce'; this.pT = 0; } } }
        else if (phase === 'carry') { const h = pet.headWorld(); b.pos = [h[0] + Math.sin(pet.yaw) * (pet.spec.snoutLen || 0.05) * 1.7, h[1] - (pet.spec.headR || 0.05) * 0.5, h[2] + Math.cos(pet.yaw) * (pet.spec.snoutLen || 0.05) * 1.7];
          const back = V.add(this.origin, [0, -0.5, 0]); this.chase([back[0], 0, back[2]], dt, 2.0); if (Math.hypot(pet.pos[0] - back[0], pet.pos[2] - back[2]) < 0.3) { phase = 'drop'; this.dT = 0; pet.setState('sit', 1e9); pet.lookAt = g.cam.pos.slice(); g.voice('dog'); I.parts.emit('heart', pet.headWorld(), 2, { vel: [0, 0.5, 0] }); } }
        else if (phase === 'drop') { this.dT += dt; b.pos[1] = Math.max(0.035, b.pos[1] - dt * 0.5); if (this.dT > 1.0) this.resetBall(); }
        else if (phase === 'pounce') { this.pT += dt; pet.setState('crouch', 1e9); pet.jumpY = this.pT < 0.6 ? 0 : Math.max(0, Math.sin((this.pT - 0.6) * 5)) * (pet.spec.H || 0.1) * 1.2; if (this.pT > 1.6) { pet.jumpY = 0; this.resetBall(); } }
        else if (phase === 'aim') { pet.setState('crouch', 1e9); pet.lookAt = b.pos.slice(); }
        this.progress = throws / 3; if (throws >= 3 && phase === 'aim') this.progress = 1;
        I.setHint(phase === 'aim' ? (throws >= 3 ? 'Great game! Press Done (or keep playing).' : 'Drag back & release to throw!') : phase === 'carry' ? `${pet.def.name} is bringing it back!` : 'Fetch!');
      },
      chase(tgt, dt, spd) { const dx = tgt[0] - pet.pos[0], dz = tgt[2] - pet.pos[2]; const d = Math.hypot(dx, dz); if (d < 0.05) { pet.vel = 0; return; } const want = Math.atan2(dx, dz); pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 6)); const v = Math.min(d * 3, spd * (pet.spec.speed || 1)); pet.pos[0] += Math.sin(pet.yaw) * v * dt; pet.pos[2] += Math.cos(pet.yaw) * v * dt; pet.vel = v; pet.setState('goto', 1e9); g.world.clampPos(pet); },
      finish() { if (throws) { g.applyEffect(pet, { fun: 8 * Math.min(throws, 4), energy: -3 * throws, bond: 1 + throws }); g.emit('play', pet); } pet.lookAt = null; } };
  };
  S.wand = (I, pet, it) => {
    const g = I.g; let pounces = 0; let prev = null; let speed = 0; let cool = 0;
    const handOnly = !it;
    return { pet, title: handOnly ? `🤲 Hand-play with ${pet.def.name}` : `🪶 Feather wand — tease ${pet.def.name}`, hint: 'Move the cursor over the grass to wiggle the lure. Zig-zag fast near the pet to trigger a pounce!',
      init() { this.tool = I.tool(handOnly ? 'hand' : 'wand'); this.lure = handOnly ? this.tool : this.tool.userData.feather; const c = pet.pos; I.focus([c[0], 0.15, c[2]], Math.max(1.2, (pet.rig.radius || 0.3) * 5), 0.6); this.lure.pos = V.add(pet.pos, [0.4, 0.03, 0.4]); pet.setState('crouch', 1e9); },
      onMove(e) { const p = I.onPlane(e, 0.03); if (!p) return; const near = Math.hypot(p[0] - pet.pos[0], p[2] - pet.pos[2]); if (near > 2.5) return; this.goal = p; },
      update(dt) {
        if (this.goal) { const old = this.lure.pos.slice(); this.lure.pos = V.lerp(this.lure.pos, this.goal, Math.min(1, dt * 12)); speed = lerp(speed, V.dist(old, this.lure.pos) / Math.max(dt, 1e-3), 0.3); }
        if (!handOnly) { this.tool.pos = V.add(this.lure.pos, [-0.25, 0.45, -0.25]); this.tool.rot = [0, Math.PI * 0.25, 0]; this.lure.rot[1] += dt * 3; this.lure.rot[2] = Math.sin(this.t * 9) * 0.4; } else { this.lure.rot = [0, Math.sin(this.t * 8) * 0.4, 0]; }
        const lp = this.lure.pos; const d = Math.hypot(lp[0] - pet.pos[0], lp[2] - pet.pos[2]); const reach = Math.max(0.12, (pet.spec.L || 0.3) * 0.9);
        pet.lookAt = lp.slice(); cool -= dt;
        if (this.jump) { this.jump.t += dt; const k = this.jump.t / 0.45; pet.jumpY = Math.sin(Math.min(1, k) * Math.PI) * (pet.spec.H || 0.1) * 1.3; pet.pos = V.lerp(this.jump.from, this.jump.to, Math.min(1, k)); if (k >= 1) { this.jump = null; pet.jumpY = 0; pet.setState('playbow', 0.8); pet.stateT = 1e9; } }
        else if (d > reach * 2.2) { const want = Math.atan2(lp[0] - pet.pos[0], lp[2] - pet.pos[2]); pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 5)); pet.pos[0] += Math.sin(pet.yaw) * dt * 0.5 * (pet.spec.speed || 1); pet.pos[2] += Math.cos(pet.yaw) * dt * 0.5 * (pet.spec.speed || 1); pet.vel = 0.4; pet.setState('crouch', 1e9); }
        else { pet.vel = 0; pet.setState('crouch', 1e9); pet.yaw = PS.angleLerp(pet.yaw, Math.atan2(lp[0] - pet.pos[0], lp[2] - pet.pos[2]), Math.min(1, dt * 8));
          if (speed > 0.6 && cool < 0 && d < reach * 2.2) { cool = 1.2; pounces++; this.jump = { t: 0, from: pet.pos.slice(), to: [lp[0] - Math.sin(pet.yaw) * reach * 0.4, 0, lp[2] - Math.cos(pet.yaw) * reach * 0.4] }; g.sfx('pounce'); I.parts.emit('dust', [lp[0], 0.02, lp[2]], 3, { vel: [0, 0.2, 0] }); if (!handOnly) I.parts.emit('fur', lp, 2, { col: '#e84aa0', vel: [0, 0.6, 0] }); g.applyEffect(pet, { fun: 6, energy: -2 }); } }
        g.world.clampPos(pet); this.progress = pounces / 4; I.setHint(pounces >= 4 ? 'Pounce champion! Press Done or keep playing.' : speed < 0.6 ? 'Wiggle faster near the pet!' : 'Here it comes…');
      },
      finish() { pet.jumpY = 0; pet.lookAt = null; if (pounces) { g.applyEffect(pet, { bond: 1 + pounces * 0.5 }); g.emit('play', pet); } } };
  };
  S.tug = (I, pet, it) => {
    const g = I.g; let lastX = null, dir = 0, swings = 0, pull = 0;
    return { pet, title: '🪢 Tug-of-war', hint: 'Drag left and right (hold the button) to tug the rope. Don\'t let go!', captureDrag: true,
      init() { this.rope = I.tool('rope'); this.hand = I.tool('hand'); pet.setState('tug', 1e9); const c = pet.pos; I.focus([c[0], 0.2, c[2]], Math.max(1.1, (pet.rig.radius || 0.3) * 4.2), 0.35); pet.yaw = Math.atan2(g.cam.pos[0] - pet.pos[0], g.cam.pos[2] - pet.pos[2]); },
      onMove(e) { if (!I.isDown) return; if (lastX !== null) { const dx = e.clientX - lastX; const nd = Math.sign(dx); if (nd && nd !== dir && Math.abs(dx) > 2) { if (dir) { swings++; g.sfx('tug'); } dir = nd; } pull = clamp(pull + dx * 0.004, -0.4, 0.4); } lastX = e.clientX; },
      onUp() { lastX = null; },
      update(dt) { const h = pet.headWorld(); const fx = Math.sin(pet.yaw), fz = Math.cos(pet.yaw); const mouth = [h[0] + fx * (pet.spec.snoutLen || 0.05) * 1.8, h[1] - (pet.spec.headR || 0.05) * 0.5, h[2] + fz * (pet.spec.snoutLen || 0.05) * 1.8];
        const len = 0.36; const end = [mouth[0] + fx * len + Math.cos(pet.yaw) * pull * 0.3, mouth[1] + 0.02, mouth[2] + fz * len - Math.sin(pet.yaw) * pull * 0.3];
        this.rope.pos = V.lerp(mouth, end, 0.5); this.rope.rot = [0, Math.atan2(end[0] - mouth[0], end[2] - mouth[2]), 0]; this.hand.pos = end; this.hand.rot = [0, pet.yaw + Math.PI, Math.PI / 2];
        pet.leanYaw = -pull; pull *= Math.pow(0.2, dt); this.progress = swings / 10; if (Math.random() < dt * 2 && I.isDown) g.voice('dog'); },
      finish() { if (swings > 2) { g.applyEffect(pet, { fun: Math.min(35, swings * 3.5), energy: -swings, bond: 2 }); g.emit('play', pet); } } };
  };
  S.toyPlay = (I, pet, it) => {
    const g = I.g; const gen = it && it.toy; const kind = gen ? (it.toy.style === 'chew' ? 'chew' : it.toy.style === 'sound' ? 'bell' : 'toyball') : !it ? 'toyball' : it.id === 'chew_wood' ? 'chew' : it.id === 'mirror_bell' ? 'bell' : it.id === 'puzzle' ? 'toyball' : 'toyball';
    let pokes = 0; let cool = 0;
    return { pet, title: `${it ? it.icon + ' ' + it.name : '🎈 Toy time'} with ${pet.def.name}`, hint: pet.kind === 'fish' ? 'Click inside the tank — the fish will chase your fingertip on the glass!' : 'Click the toy to roll/jingle it — your pet will chase and play.',
      init() { this.toy = I.tool(pet.kind === 'fish' ? 'hand' : gen ? 'toygen' : kind, it, clamp((pet.spec.L || 0.3) / 0.4, 0.3, 2.2)); const p = pet.kind === 'fish' ? pet.pos.slice() : V.add(pet.pos, [Math.sin(pet.yaw) * 0.4, 0.04, Math.cos(pet.yaw) * 0.4]); this.toy.pos = p; this.goal = p.slice(); const c = pet.pos; I.focus([c[0], c[1] + 0.1, c[2]], Math.max(0.8, (pet.rig.radius || 0.3) * 4), 0.4); },
      onDown(e) { if (pet.kind === 'fish') { const t = g.garden.aquarium.userData.tank; const p = I.onFacing(e, pet.pos); if (p) { this.goal = [clamp(p[0], t.min[0], t.max[0]), clamp(p[1], t.min[1], t.max[1]), t.max[2] + 0.05]; pet.scripted = false; pet.goTo([this.goal[0], this.goal[1], t.max[2] - 0.05], null, 1.6); pokes++; g.sfx('tap'); I.parts.emit('ripple', this.goal, 1, {}); } return; }
        if (cool > 0) return; cool = 0.7; const a = Math.random() * 6.28; this.goal = [clamp(this.toy.pos[0] + Math.cos(a) * 0.5, -12, 12), this.toy.pos[1], clamp(this.toy.pos[2] + Math.sin(a) * 0.5, -6, 12)]; pokes++; g.sfx(kind === 'bell' ? 'bell' : 'bounce'); },
      update(dt) { cool -= dt; if (pet.kind === 'fish') { this.toy.pos = this.goal.slice(); this.toy.rot = [Math.PI / 2, 0, 0]; this.progress = pokes / 4; return; }
        const old = this.toy.pos.slice(); this.toy.pos = V.lerp(this.toy.pos, this.goal, Math.min(1, dt * 4)); this.toy.rot[0] += V.dist(old, this.toy.pos) * 30;
        const tp = this.toy.pos; const d = Math.hypot(tp[0] - pet.pos[0], tp[2] - pet.pos[2]); const reach = Math.max(0.1, (pet.spec.L || 0.3) * 0.7);
        if (d > reach) { pet.scripted = true; const want = Math.atan2(tp[0] - pet.pos[0], tp[2] - pet.pos[2]); pet.yaw = PS.angleLerp(pet.yaw, want, Math.min(1, dt * 6)); const v = Math.min(d * 3, 1.2 * (pet.spec.speed || 1)); pet.pos[0] += Math.sin(pet.yaw) * v * dt; pet.pos[2] += Math.cos(pet.yaw) * v * dt; pet.vel = v; pet.setState('goto', 1e9); }
        else { pet.vel = 0; pet.setState(pet.kind === 'quad' ? (kind === 'chew' ? 'chew' : 'dig') : 'eat', 1e9); if (pet.kind === 'bird' && Math.random() < dt * 3) g.sfx('bell'); if (kind === 'chew' && Math.random() < dt * 5) I.parts.emit('crumb', tp, 1, { col: '#a07a4a', vel: [0, 0.5, 0] }); }
        this.progress = Math.max(this.progress, Math.min(1, (pokes + this.t * 0.15) / 4)); },
      finish() { const e = it ? it.effect : { fun: 15 }; g.applyEffect(pet, Object.assign({}, e, { fun: (e.fun || 15) * Math.min(1, this.progress + 0.2) })); g.emit('play', pet); } };
  };
  // ---- CLEAN ----
  S.clean = (I, pet, itemId) => {
    const it = itemId ? PS.itemById(itemId) : null; const id = it ? it.id : 'towel';
    if (id === 'shampoo') return S.bath(I, pet, it);
    if (id === 'dust') return S.dustBath(I, pet, it);
    if (id === 'mister') return S.mist(I, pet, it);
    if (id === 'conditioner' || pet.kind === 'fish') return S.waterChange(I, pet, it);
    if (id === 'humidity') return S.soak(I, pet, it);
    if (id === 'clippers' || id === 'hoof_pick') return S.clip(I, pet, it);
    if (id === 'toothbrush') return S.teeth(I, pet, it);
    return S.groom(I, pet, it, id === 'brush' ? 'brush' : 'towel');
  };
  S.groom = (I, pet, it, toolKind) => {
    const g = I.g; let dist = 0; let lastP = null; let tuftT = 0; const furCol = pet.spec.anim ? '#' + pet.spec.anim.colA.map(c => Math.round(Math.pow(c, 1 / 2.2) * 255).toString(16).padStart(2, '0')).join('') : '#c8a070';
    return { pet, title: toolKind === 'brush' ? `🪮 Brushing ${pet.def.name}` : `🧽 Quick wipe-down`, hint: `Hold and drag the ${toolKind} along ${pet.def.name}'s coat — head to tail works best.`, captureDrag: true, cursor: 'grab',
      init() { pet.setState(pet.kind === 'quad' ? 'lean' : 'idle', 1e9); this.tool = I.tool(toolKind); this.tool.visible = false; const c = pet.rig.body.worldPos(); I.focus([c[0], c[1], c[2]], Math.max(0.45, (pet.rig.radius || 0.3) * 2.6), 0.6); },
      onMove(e) { const hit = I.petHit(e, pet); if (!hit) { this.tool.visible = false; lastP = null; return; } this.tool.visible = true; const p = V.add(hit.p, V.scale(hit.n, 0.012)); this.tool.pos = p; this.tool.rot = [0, pet.yaw, Math.atan2(hit.n[0], hit.n[1]) * 0.6]; const sc = Math.max(0.35, Math.min(1.8, (pet.spec.L || 0.3) * 2)); this.tool.scl = [sc, sc, sc];
        if (I.isDown && lastP) { dist += V.dist(p, lastP); tuftT -= 0.02; if (tuftT < 0) { tuftT = 0.15; I.parts.emit(toolKind === 'brush' ? 'fur' : 'drop', p, 1, { col: toolKind === 'brush' ? furCol : null, vel: [0, 0.1, 0], jitter: 0.3, r: 0.01 * sc }); g.sfx('brush'); } }
        lastP = p; },
      update() { this.progress = dist / Math.max(0.5, (pet.spec.L || 0.3) * 7); },
      finish() { if (this.progress > 0.2) { const k = Math.min(1, this.progress); g.applyEffect(pet, Object.assign({}, it ? it.effect : { hygiene: 14 }, { hygiene: ((it && it.effect.hygiene) || 14) * k })); g.emit('clean', pet); } }, autoEnd: true };
  };
  S.bath = (I, pet, it) => {
    const g = I.g; let phase = 'walk'; let scrub = 0; let lastP = null; const foam = []; let rinseT = 0;
    const tubPos = [pet.pos[0] + 0.6, 0, pet.pos[2]]; const sc = Math.max(0.5, Math.min(2.6, (pet.spec.L || 0.3) * 2.4));
    return { pet, title: `🛁 Bath time for ${pet.def.name}`, hint: `${pet.def.name} is hopping into the tub…`, captureDrag: true, cursor: 'grab',
      init() { this.tub = I.tool('tub'); this.tub.pos = tubPos; this.tub.scl = [sc, sc, sc]; this.sponge = I.tool('sponge'); this.sponge.visible = false; I.focus([tubPos[0], 0.2 * sc, tubPos[2]], Math.max(0.8, sc * 1.1), 0.6); pet.setState('goto', 1e9); },
      onMove(e) { if (phase !== 'scrub') return; const hit = I.petHit(e, pet); if (!hit) { this.sponge.visible = false; lastP = null; return; } this.sponge.visible = true; const p = V.add(hit.p, V.scale(hit.n, 0.015)); this.sponge.pos = p; this.sponge.rot = [0, pet.yaw, 0]; const ss = Math.max(0.4, sc * 0.6); this.sponge.scl = [ss, ss, ss];
        if (I.isDown && lastP) { scrub += V.dist(p, lastP); if (Math.random() < 0.35 && foam.length < 60) { const body = pet.rig.body; const wl = V.sub(p, body.worldPos()); const cy = Math.cos(-pet.yaw), sy = Math.sin(-pet.yaw); const lp = [wl[0] * cy + wl[2] * sy, wl[1], -wl[0] * sy + wl[2] * cy]; foam.push(...I.parts.emit('foam', lp, 1, { stick: true, parent: body, r: 0.018 * sc, life: 99 })); g.sfx('scrub'); } if (Math.random() < 0.2) I.parts.emit('bubble', p, 1, { vel: [0, 0.3, 0] }); }
        lastP = p; },
      update(dt) {
        if (phase === 'walk') { const d = Math.hypot(tubPos[0] - pet.pos[0], tubPos[2] - pet.pos[2]); if (d > 0.05) { pet.yaw = PS.angleLerp(pet.yaw, Math.atan2(tubPos[0] - pet.pos[0], tubPos[2] - pet.pos[2]), Math.min(1, dt * 6)); pet.pos[0] += Math.sin(pet.yaw) * dt * 0.7; pet.pos[2] += Math.cos(pet.yaw) * dt * 0.7; pet.vel = 0.6; pet.jumpY = d < 0.3 ? Math.sin((1 - d / 0.3) * Math.PI) * 0.12 * sc : 0; } else { pet.pos = tubPos.slice(); pet.jumpY = 0; phase = 'scrub'; pet.setState('bath', 1e9); I.setHint('Hold & drag the sponge over the coat to lather up!'); g.sfx('splash'); I.parts.emit('splash', V.add(tubPos, [0, 0.15 * sc, 0]), 12, { vel: [0, 1.4, 0], jitter: 1.2 }); } }
        else if (phase === 'scrub') { this.progress = 0.75 * Math.min(1, scrub / Math.max(0.6, (pet.spec.L || 0.3) * 8)); if (this.progress >= 0.75) { phase = 'rinse'; rinseT = 0; this.shower = I.tool('shower'); this.sponge.visible = false; I.setHint('Rinsing…'); } if (Math.random() < dt * 0.6) g.voice(pet.def.species); }
        else if (phase === 'rinse') { rinseT += dt; const top = V.add(pet.rig.body.worldPos(), [0, 0.35 * sc, 0]); this.shower.pos = top; I.parts.emit('drop', V.add(top, [0, -0.03, 0]), 3, { vel: [0, -1, 0], jitter: 0.5, floor: 0.12 * sc, life: 0.8 }); if (Math.random() < dt * 8 && foam.length) { const f = foam.pop(); f.dead = true; } g.sfx('water'); this.progress = 0.75 + 0.25 * Math.min(1, rinseT / 2.5);
          if (rinseT > 2.5) { for (const f of foam) f.dead = true; foam.length = 0; phase = 'out'; this.oT = 0; I.setHint('All clean! Watch out — shake-off incoming!'); } }
        else if (phase === 'out') { this.oT += dt; if (this.oT < 0.5) { pet.jumpY = Math.sin(this.oT / 0.5 * Math.PI) * 0.2 * sc; pet.pos[0] -= dt * 1.2; pet.setState('idle', 1e9); } else { pet.jumpY = 0; pet.shakeT = 1.4; pet.setState('idle', 1e9); if (this.oT < 1.8 && Math.random() < 0.7) I.parts.emit('splash', V.add(pet.rig.body.worldPos(), [0, 0.02, 0]), 2, { vel: [0, 0.6, 0], jitter: 2.4 }); if (this.oT > 2.2) { this.progress = 1; } } }
      },
      autoEnd: true, autoEndDelay: 0.3, noDone: false,
      finish() { for (const f of foam) f.dead = true; if (scrub > 0.1) { const k = Math.max(0.3, this.progress); g.applyEffect(pet, { hygiene: 55 * k, fun: -5 }); pet.wetness = 0.8; g.emit('clean', pet); g.emit('bath', pet); } } };
  };
  S.dustBath = (I, pet, it) => {
    const g = I.g; let poured = 0; let pouring = false; let phase = 'pour'; let rollT = 0; const st = g.garden.station('dust');
    return { pet, title: '🫧 Dust bath', hint: 'Hold to pour fresh bathing dust into the bath house.', captureDrag: true,
      init() { this.jar = I.tool('jar'); this.jar.pos = V.add(st.pos, [-0.1, 0.35, 0]); I.focus([st.pos[0], 0.1, st.pos[2]], 1.1, 0.55); },
      onDown() { pouring = true; }, onUp() { pouring = false; },
      update(dt) { this.jar.rot[2] = lerp(this.jar.rot[2], pouring && phase === 'pour' ? -2.2 : -0.2, Math.min(1, dt * 5));
        if (phase === 'pour') { if (pouring) { poured += dt * 0.6; I.parts.emit('dust', V.add(this.jar.pos, [0.12, -0.02, 0]), 1, { vel: [0, -0.3, 0], jitter: 0.1 }); } this.progress = 0.3 * Math.min(1, poured); if (poured >= 1) { phase = 'roll'; this.jar.visible = false; I.setHint(`${pet.def.name} dives in and rolls! 🌀`); } }
        else { rollT += dt; const d = Math.hypot(st.pos[0] - pet.pos[0], st.pos[2] - pet.pos[2]); if (d > 0.05 && rollT < 2) { pet.yaw = PS.angleLerp(pet.yaw, Math.atan2(st.pos[0] - pet.pos[0], st.pos[2] - pet.pos[2]), dt * 6); pet.pos[0] += Math.sin(pet.yaw) * dt * 0.6; pet.pos[2] += Math.cos(pet.yaw) * dt * 0.6; pet.vel = 0.5; pet.setState('goto', 1e9); } else { pet.pos = [st.pos[0], 0.04, st.pos[2]]; pet.setState('roll', 1e9); if (Math.random() < dt * 14) I.parts.emit('dust', V.add(pet.pos, [0, 0.06, 0]), 1, { vel: [0, 0.4, 0], jitter: 0.5 }); }
          this.progress = 0.3 + 0.7 * Math.min(1, rollT / 5); }
      }, autoEnd: true, finish() { if (this.progress > 0.4) { g.applyEffect(pet, { hygiene: 50, special: 30, fun: 10 }); g.emit('clean', pet); g.emit('special', pet); } pet.pos[1] = 0; } };
  };
  S.mist = (I, pet, it) => {
    const g = I.g; let sprays = 0;
    return { pet, title: '💦 Misting bath', hint: 'Click to spray a fine mist over your bird.',
      init() { this.spray = I.tool('spray'); const c = pet.rig.body.worldPos(); this.spray.pos = V.add(c, [-0.35, 0.15, 0.2]); this.spray.rot = [0, Math.PI / 2 + 0.3, 0]; I.focus(c, Math.max(0.5, (pet.rig.radius || 0.2) * 4), 0.35); pet.setState('idle', 1e9); },
      onDown() { sprays++; g.sfx('spray'); const lip = V.add(this.spray.pos, [0.05, 0.15, 0]); const c = pet.rig.body.worldPos(); const dir = V.norm(V.sub(c, lip)); I.parts.emit('mist', lip, 10, { vel: V.scale(dir, 1.2), jitter: 0.4 }); this.flap = 0.8; },
      update(dt) { this.flap = (this.flap || 0) - dt; pet.pose.wingOpen = this.flap > 0 ? 0.7 : 0; if (this.flap > 0 && pet.rig.wings) for (const w of pet.rig.wings) w.rot[2] = w.userData.sgn * Math.sin(this.t * 30) * 0.5; pet.shakeT = this.flap > 0 ? 0.3 : 0; this.progress = sprays / 6; },
      autoEnd: true, finish() { if (sprays) { g.applyEffect(pet, { hygiene: Math.min(45, sprays * 8) }); pet.wetness = 0.6; g.emit('clean', pet); } } };
  };
  S.waterChange = (I, pet, it) => {
    const g = I.g; const aq = g.garden.aquarium; const water = aq.userData.water; let phase = 'drain'; let level = 1; let holding = false;
    return { pet, title: '💧 Partial water change', hint: 'Hold to siphon out ~25% of the old water…', captureDrag: true,
      init() { this.bucket = I.tool('bucket'); this.bucket.pos = V.add(aq.pos, [1.25, 0, 0.6]); this.bucket.rot = [0, -Math.PI / 2, 0]; I.focus(V.add(aq.pos, [0.4, 1.0, 0]), 2.4, 0.3); },
      onDown() { holding = true; }, onUp() { holding = false; },
      update(dt) { if (holding) { if (phase === 'drain') { level = Math.max(0.72, level - dt * 0.12); if (Math.random() < dt * 8) I.parts.emit('bubble', V.add(aq.pos, [0.8, 1.1, 0.2]), 1, { vel: [0, 0.2, 0] }); g.sfx('water'); if (level <= 0.72) { phase = 'fill'; I.setHint('Now hold to pour fresh, conditioned water back in.'); } }
          else if (phase === 'fill') { level = Math.min(1, level + dt * 0.12); I.parts.emit('drop', V.add(aq.pos, [0.6, 1.62, 0]), 2, { vel: [0, -0.4, 0], jitter: 0.2, floor: 0.75 + 0.72 * level, life: 0.7 }); if (Math.random() < dt * 4) I.parts.emit('bubble', V.add(aq.pos, [0.6, 1.0, 0]), 2, { vel: [0, 0.3, 0] }); if (level >= 1) phase = 'done'; } }
        water.scl[1] = level; water.pos[1] = 0.75 + (0.72 * level) / 2 + 0.01; this.progress = phase === 'drain' ? (1 - level) / 0.28 * 0.5 : 0.5 + (level - 0.72) / 0.28 * 0.5; if (phase === 'done') this.progress = 1; },
      autoEnd: true, finish() { water.scl[1] = 1; water.pos[1] = 0.75 + 0.36 + 0.01; if (this.progress > 0.5) { for (const f of g.pets.filter(f => f.kind === 'fish')) { f.def.needs.special = 100; f.def.needs.hygiene = 100; g.applyEffect(f, Object.assign({ health: 4 }, it ? it.effect : {})); } g.emit('special', pet); g.emit('clean', pet); } } };
  };
  S.soak = (I, pet, it) => {
    const g = I.g; let t = 0; const tubPos = [pet.pos[0] + 0.4, 0, pet.pos[2]]; const sc = Math.max(0.4, Math.min(1.5, (pet.spec.L || 0.3) * 1.5));
    return { pet, title: '🌿 Warm soak', hint: 'Your reptile soaks in lukewarm water — it loosens shed skin and hydrates. Click to swirl the water.',
      init() { this.tub = I.tool('tub'); this.tub.pos = tubPos; this.tub.scl = [sc, sc * 0.6, sc]; I.focus([tubPos[0], 0.1, tubPos[2]], Math.max(0.7, sc * 1.6), 0.7); },
      onDown(e) { const p = I.onPlane(e, 0.08 * sc); if (p) I.parts.emit('ripple', p, 1, {}); g.sfx('splash'); },
      update(dt) { t += dt; pet.pos = V.lerp(pet.pos, [tubPos[0], 0.02, tubPos[2]], Math.min(1, dt * 2)); pet.setState(pet.kind === 'quad' ? 'swim' : 'idle', 1e9); if (Math.random() < dt) I.parts.emit('ripple', [tubPos[0], 0.08 * sc, tubPos[2]], 1, {}); this.progress = t / 6; },
      autoEnd: true, finish() { pet.pos[1] = 0; if (t > 2) { g.applyEffect(pet, Object.assign({}, it ? it.effect : { hygiene: 30 })); g.emit('clean', pet); } } };
  };
  S.clip = (I, pet, it) => {
    const g = I.g; const legs = pet.rig.legs || []; let i = 0; let anim = 0; const hoof = it && it.id === 'hoof_pick';
    return { pet, title: hoof ? '🪮 Hoof care' : '✂️ Nail trim', hint: hoof ? 'Click to clean each hoof.' : 'Click to trim each paw — gently does it.',
      init() { this.tool = I.tool(hoof ? 'brush' : 'clippers'); pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); const c = pet.pos; I.focus([c[0], 0.08, c[2]], Math.max(0.45, (pet.rig.radius || 0.3) * 2.2), 0.4); },
      onDown() { if (anim > 0 || i >= Math.max(1, legs.length)) return; anim = 0.5; g.sfx('clip'); },
      update(dt) { const L = legs[Math.min(i, legs.length - 1)]; const target = L ? (L.lower || L.upper).worldPos() : pet.pos; const paw = [target[0], Math.max(0.02, target[1] - (pet.spec.H || 0.05) * 0.4), target[2]];
        this.tool.pos = V.lerp(this.tool.pos[0] ? this.tool.pos : paw, V.add(paw, [0, 0.02, 0.06]), Math.min(1, dt * 8)); this.tool.rot = [0, pet.yaw + Math.PI, 0];
        if (anim > 0) { anim -= dt; const cl = Math.sin((0.5 - anim) / 0.5 * Math.PI); for (const c of this.tool.children) if (c.name === 'clipA' || c.name === 'clipB') c.rot[1] = (c.name === 'clipA' ? 1 : -1) * (0.15 - cl * 0.15);
          if (anim <= 0) { I.parts.emit(hoof ? 'dirt' : 'nail', paw, hoof ? 4 : 2, { vel: [0, 0.5, 0] }); i++; if (Math.random() < 0.25) g.voice(pet.def.species); } }
        this.progress = i / Math.max(1, legs.length); },
      autoEnd: true, finish() { if (i) { const k = i / Math.max(1, legs.length); g.applyEffect(pet, { hygiene: ((it && it.effect.hygiene) || 15) * k, health: ((it && it.effect.health) || 2) * k, bond: hoof ? 3 * k : 0 }); g.emit('clean', pet); } } };
  };
  S.teeth = (I, pet, it) => {
    const g = I.g; let scrub = 0; let lastX = null;
    return { pet, title: '🪥 Brushing teeth', hint: 'Hold and drag left/right to brush.', captureDrag: true,
      init() { this.tb = I.tool('toothbrush'); pet.setState('sit', 1e9); const h = pet.headWorld(); I.focus(h, Math.max(0.35, (pet.spec.headR || 0.05) * 9), 0.15); pet.yaw = Math.atan2(g.cam.pos[0] - pet.pos[0], g.cam.pos[2] - pet.pos[2]); },
      onMove(e) { if (I.isDown && lastX !== null) scrub += Math.abs(e.clientX - lastX); lastX = I.isDown ? e.clientX : null; },
      update(dt) { const h = pet.headWorld(); const f = [Math.sin(pet.yaw), 0, Math.cos(pet.yaw)]; const m = V.add(h, [f[0] * (pet.spec.snoutLen || 0.04) * 1.6, -(pet.spec.headR || 0.05) * 0.5, f[2] * (pet.spec.snoutLen || 0.04) * 1.6]);
        this.tb.pos = V.add(m, [Math.cos(pet.yaw) * Math.sin(scrub * 0.05) * 0.02, 0, -Math.sin(pet.yaw) * Math.sin(scrub * 0.05) * 0.02]); this.tb.rot = [0, pet.yaw + Math.PI / 2, 0]; pet.pose.jaw = 0.3;
        if (pet.rig.jaw) pet.rig.jaw.rot[0] = 0.3; if (I.isDown && Math.random() < dt * 8) I.parts.emit('bubble', m, 1, { vel: [0, 0.2, 0], r: 0.006 }); this.progress = scrub / 1500; },
      autoEnd: true, finish() { if (scrub > 200) { g.applyEffect(pet, { hygiene: 15, health: 3 }); g.emit('clean', pet); } } };
  };
  // ---- TREAT: hold it out; pet takes it from your hand ----
  S.treat = (I, pet, itemId, isMed) => {
    const g = I.g; const it = PS.itemById(itemId); let taken = false; let chewT = 0; let refuseT = 0; const med = isMed;
    const target = med ? (it.id === 'eyedrops' ? 'eye' : it.id === 'flea' ? 'neck' : it.id === 'firstaid' ? 'leg' : it.id === 'aqua_med' ? 'tank' : 'mouth') : 'mouth';
    return { pet, title: med ? `💊 ${it.name}` : `${it.icon} ${it.name}`, hint: med ? (target === 'mouth' ? `Move the pill to ${pet.def.name}'s mouth when they're looking at you — they may turn away!` : target === 'eye' ? 'Bring the dropper above the eye and click to apply a drop.' : target === 'neck' ? 'Part the fur at the back of the neck — move there and click to apply.' : target === 'tank' ? 'Click to add the medication drops to the tank.' : 'Move to a leg and click to wrap a bandage.') : `Move the treat near ${pet.def.name}'s mouth. Hold it up high to ask for a beg!`,
      init() { this.tool = I.tool(med ? (target === 'mouth' ? 'pill' : target === 'leg' ? 'bandage' : 'dropper') : 'treat'); const h = pet.headWorld(); this.tool.pos = V.add(h, [0.2, 0.05, 0.2]); const sc = Math.max(0.4, Math.min(1.8, (pet.spec.L || 0.3) * 2.2)); this.tool.scl = [sc, sc, sc]; this.sc = sc; I.focus(h, Math.max(0.5, (pet.rig.radius || 0.3) * 3.2), 0.25); pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); this.applied = false; },
      onMove(e) { if (taken) return; const h = pet.headWorld(); const p = target === 'tank' ? I.onFacing(e, h) : I.onFacing(e, h); if (p) this.goal = p; },
      onDown() { if (taken || target === 'mouth') return; const tp = this.tool.pos; const goal = target === 'eye' ? pet.rig.eyes[0] && pet.rig.eyes[0].worldPos() : target === 'neck' ? (pet.rig.neck || pet.rig.body).worldPos() : target === 'leg' ? (pet.rig.legs[0] && (pet.rig.legs[0].lower || pet.rig.legs[0].upper).worldPos()) : pet.pos;
        if (target === 'tank' || (goal && V.dist(tp, goal) < Math.max(0.08, (pet.spec.headR || 0.05) * 3))) { taken = true; chewT = 0; g.sfx('drop'); I.parts.emit(target === 'leg' ? 'sparkle' : 'drop', goal || tp, 6, { vel: [0, 0.3, 0] }); if (target === 'leg') this.tool.rot[2] = 0; } else g.toast('Get a little closer…'); },
      update(dt) {
        const h = pet.headWorld(); const mouth = V.add(h, [Math.sin(pet.yaw) * (pet.spec.snoutLen || 0.04) * 1.6, -(pet.spec.headR || 0.05) * 0.4, Math.cos(pet.yaw) * (pet.spec.snoutLen || 0.04) * 1.6]);
        if (!taken) { if (this.goal) this.tool.pos = V.lerp(this.tool.pos, this.goal, Math.min(1, dt * 10)); this.tool.rot = [0, Math.atan2(h[0] - this.tool.pos[0], h[2] - this.tool.pos[2]), 0];
          const tp = this.tool.pos; pet.lookAt = tp.slice();
          if (pet.kind === 'quad' && !med) { const high = tp[1] > h[1] + 0.12 * this.sc; pet.setState(high ? 'beg' : 'sit', 1e9); }
          if (med && target === 'mouth') { refuseT -= dt; if (refuseT < -2.5 + Math.random()) refuseT = 1.2; pet.headTilt = 0; pet.lookAt = refuseT > 0 ? V.add(pet.pos, [Math.cos(pet.yaw) * 2, 0, -Math.sin(pet.yaw) * 2]) : tp.slice(); if (refuseT > 0) I.setHint(`${pet.def.name} turned away — wait for them to look back!`); else I.setHint('Now! Bring it to the mouth.'); }
          if (target === 'mouth' && V.dist(tp, mouth) < Math.max(0.05, (pet.spec.headR || 0.05) * 1.6) && !(med && refuseT > 0)) { taken = true; chewT = 0; g.sfx('chomp'); if (pet.rig.jaw) pet.rig.jaw.rot[0] = 0.5; }
        } else { chewT += dt; if (target === 'mouth') { pet.setState(pet.kind === 'quad' ? 'chew' : 'eat', 1e9); for (const c of this.tool.children) if (c.name === 'biscuit' || c.name === 'pillBody') c.visible = false; this.tool.pos = V.add(this.tool.pos, [0, -dt * 0.05, 0]); if (Math.random() < dt * 4) I.parts.emit('crumb', mouth, 1, { vel: [0, 0.3, 0] }); } this.progress = Math.min(1, chewT / 1.6); }
        if (!taken) this.progress = 0;
      },
      autoEnd: true, autoEndDelay: 0.6,
      finish() { pet.lookAt = null; if (!taken) return; if (med) { g.applyMedicine(pet, it); } else { g.applyEffect(pet, it.effect); g.emit('treat', pet); g.voice(pet.def.species); if (pet.kind === 'quad') { pet.setState('playbow', 1); } } } };
  };
  // ---- TRAIN: give commands with your hand; the pet performs the trick ----
  S.train = (I, pet) => {
    const g = I.g; const d = pet.def; d.trickXp = d.trickXp || {}; let attempts = 0; let busy = 0; let current = null; let success = false;
    const TR = [['Sit', 'sit'], ['Paw', 'paw'], ['Spin', 'spin'], ['Roll over', 'rollover'], ['Speak', 'speak'], ['Play dead', 'playdead'], ['Beg', 'beg'], ['Wave', 'wave']];
    const avail = pet.kind === 'quad' ? TR : [['Step up', 'step'], ['Turn around', 'spin'], ['Wave', 'wave']];
    const sess = { pet, title: `🎓 Training ${d.name}`, hint: 'Pick a command. Rewarding success with a treat teaches the trick faster.', noBar: false,
      buttons: avail.map(([label, id]) => ({ label: (d.tricks.includes(label) ? '★ ' : '') + label, fn: () => sess.cmd(label, id) })),
      init() { this.hand = I.tool('treat'); const h = pet.headWorld(); this.hand.pos = V.add(h, [0, 0.1, 0.2]); const sc = Math.max(0.4, Math.min(1.8, (pet.spec.L || 0.3) * 2.2)); this.hand.scl = [sc, sc, sc]; I.focus(V.add(pet.pos, [0, (pet.rig.height || 0.3) * 0.5, 0]), Math.max(0.7, (pet.rig.radius || 0.3) * 4), 0.3); pet.yaw = Math.atan2(g.cam.pos[0] - pet.pos[0], g.cam.pos[2] - pet.pos[2]); pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); },
      cmd(label, id) { if (busy > 0) return; if (pet.def.needs.energy < 12) { g.toast(`${d.name} is too tired to train.`); return; } attempts++; busy = 2.2; current = id; const xp = d.trickXp[label] || 0; const known = d.tricks.includes(label);
        { const AT = PS.Attr; success = Math.random() < (known ? 0.5 + AT.v(pet, 'obedience') * 0.45 : 0.25 + Math.min(0.55, xp * 0.12 * (0.6 + AT.v(pet, 'intelligence') * 0.9)) + d.bond / 400 + AT.v(pet, 'obedience') * 0.1); } this.label = label; g.sfx('click'); I.setHint(`"${label}!"`); this.handAnim = 0;
        if (success) { d.trickXp[label] = xp + 1; if (!known && d.trickXp[label] >= (PS.Attr.v(pet, 'intelligence') > 0.7 ? 3 : PS.Attr.v(pet, 'intelligence') < 0.3 ? 6 : 4)) { d.tricks.push(label); g.toast(`🎓 ${d.name} learned "${label}"!`, 'good'); g.addCoins(10, 'Trick learned'); g.log && g.log(`learned "${label}"`, pet); } }
        g.applyEffect(pet, { energy: -4, fun: 5 }); },
      update(dt) {
        const h = pet.headWorld(); if (busy > 0) { busy -= dt; const k = 2.2 - busy; this.handAnim += dt;
          const id = success ? current : 'confused';
          if (k < 1.6) {
            if (id === 'spin') { pet.setState('idle', 1e9); pet.yaw += dt * 4.2; } else if (id === 'rollover') { pet.setState('rollover', 1e9); pet.rollP = Math.min(1, k / 1.4); } else if (id === 'confused') { pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); pet.headCock = Math.sin(k * 3) * 0.35; }
            else if (id === 'step') { pet.jumpY = Math.sin(Math.min(1, k) * Math.PI) * 0.05; } else pet.setState(pet.kind === 'quad' ? id : 'idle', 1e9);
            this.hand.pos = V.lerp(this.hand.pos, V.add(h, [Math.sin(pet.yaw) * 0.15 + Math.sin(this.handAnim * 6) * 0.03, 0.12, Math.cos(pet.yaw) * 0.15]), Math.min(1, dt * 6));
            if (id === 'speak' && Math.random() < dt * 3) g.voice(pet.def.species);
          } else { pet.headCock = 0; if (success) { const mouth = V.add(h, [Math.sin(pet.yaw) * 0.08, -0.02, Math.cos(pet.yaw) * 0.08]); this.hand.pos = V.lerp(this.hand.pos, mouth, Math.min(1, dt * 10)); pet.setState(pet.kind === 'quad' ? 'chew' : 'eat', 1e9); if (busy < 0.15) { I.parts.emit('sparkle', h, 6, { vel: [0, 0.5, 0], jitter: 0.6 }); g.applyEffect(pet, { bond: 2, fun: 4 }); } } else { pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); if (busy < 0.15) I.setHint('Not quite — try again!'); } }
          if (busy <= 0) { pet.rollP = 0; pet.jumpY = 0; pet.setState(pet.kind === 'quad' ? 'sit' : 'idle', 1e9); this.renderButtons(); }
        }
        this.progress = Math.min(1, attempts / 5);
      },
      renderButtons() { sess.buttons = avail.map(([label, id]) => ({ label: (d.tricks.includes(label) ? '★ ' : '') + label + (d.trickXp[label] ? ` (${Math.min(4, d.trickXp[label])}/4)` : ''), fn: () => sess.cmd(label, id) })); I.renderHud(); },
      finish() { pet.headCock = 0; pet.rollP = 0; if (attempts) { d.xp = (d.xp || 0) + attempts; g.applyEffect(pet, { bond: 1 + attempts * 0.5 }); for (let i = 0; i < attempts; i++) g.emit('train', pet); } } };
    return sess;
  };
  // ---- SCOOP a mess ----
  S.scoop = (I, mess) => {
    const g = I.g; let t = 0; const p = mess.pos.slice();
    return { title: '🧹 Scoop', hint: 'Scooping…', noDone: true, noBar: true,
      init() { this.sc = I.tool('scooper'); this.sc.pos = V.add(p, [0, 0.02, -0.12]); this.sc.rot = [0, 0, 0]; },
      update(dt) { t += dt; if (t < 0.4) this.sc.pos = V.lerp(this.sc.pos, V.add(p, [0, 0.01, -0.03]), dt * 10); else if (t < 0.9) { mess.pos = V.add(this.sc.pos, [0, 0.015, 0.06]); this.sc.pos[1] += dt * 0.8; this.sc.rot[0] = -0.4; } else if (t < 1.3) { this.sc.pos[1] += dt * 0.6; mess.pos = V.add(this.sc.pos, [0, 0.015, 0.06]); if (mess.parent) { mess.scl = V.scale(mess.scl, 0.9); } } else { if (mess.parent) mess.parent.remove(mess); I.parts.emit('sparkle', p, 8, { vel: [0, 0.6, 0], jitter: 0.8 }); I.end(true); } },
      finish() { } };
  };
  // ---- ADOPT: carrier arrives and the new pet walks out ----
  S.arrive = (I, pet) => {
    const g = I.g; let t = 0; const spot = pet.pos.slice();
    return { pet, title: `🏡 ${pet.def.name} is arriving!`, hint: 'Opening the carrier…', noBar: true, noDone: true,
      init() { this.car = I.tool('carrier'); const sc = Math.max(0.5, Math.min(3.2, (pet.rig.height || 0.3) * 2.2)); this.car.scl = [sc, sc, sc]; this.car.pos = V.add(spot, [0, 0, -0.15 * sc]); this.car.rot = [0, 0, 0]; pet.node.visible = false; I.focus(V.add(spot, [0, 0.15 * sc, 0]), Math.max(1.2, sc * 1.5), 0.3); this.sc = sc; },
      update(dt) { t += dt; const door = this.car.userData.door; if (t > 0.8) door.rot[1] = -Math.min(1.9, (t - 0.8) * 3); if (t > 1.3) { pet.node.visible = true; const k = Math.min(1, (t - 1.3) / 1.4); pet.pos = V.add(this.car.pos, [0, 0, 0.1 * this.sc + k * 0.5 * this.sc]); pet.yaw = 0; pet.vel = 0.5; pet.setState('goto', 1e9); }
        if (t > 2.8) { pet.setState('sit', 1e9); pet.lookAt = g.cam.pos.slice(); if (!this.h) { this.h = 1; I.parts.emit('heart', pet.headWorld(), 4, { vel: [0, 0.5, 0], jitter: 0.6 }); g.voice(pet.def.species); } } if (t > 4) I.end(true); },
      finish() { pet.node.visible = true; pet.lookAt = null; } };
  };

  // ---- vet tool animation (used by Vet Clinic) ----
  Interact.prototype.vetTool = function (pet, tool) {
    const kind = { temp: 'thermometer', heart: 'stethoscope', eyes: 'light', ears: 'light', mouth: 'light', skin: 'hand', belly: 'hand', weight: null, xray: 'plate', blood: 'syringe', fecal: 'jar', water: 'jar' }[tool];
    if (!kind) { this.parts.emit('sparkle', pet.pos, 6, { vel: [0, 0.4, 0] }); return; }
    const t = this.tool(kind); const sc = Math.max(0.5, Math.min(2.5, (pet.spec.L || 0.3) * 2.2)); t.scl = [sc, sc, sc];
    const body = pet.rig.body.worldPos(); const h = pet.headWorld(); const fwd = [Math.sin(pet.yaw), 0, Math.cos(pet.yaw)];
    const target = tool === 'heart' ? V.add(body, V.scale(fwd, (pet.spec.L || 0.2) * 0.3)) : tool === 'eyes' ? (pet.rig.eyes[0] ? pet.rig.eyes[0].worldPos() : h) : tool === 'ears' ? (pet.rig.ears[0] ? pet.rig.ears[0].worldPos() : h) : tool === 'mouth' ? V.add(h, V.scale(fwd, (pet.spec.snoutLen || 0.04) * 1.5)) : tool === 'temp' ? V.add(body, V.scale(fwd, -(pet.spec.L || 0.2) * 0.55)) : tool === 'blood' ? (pet.rig.legs[0] ? (pet.rig.legs[0].lower || pet.rig.legs[0].upper).worldPos() : body) : tool === 'xray' ? V.add(body, [0, (pet.spec.ry || 0.1) * 2.5, 0]) : body;
    const start = V.add(target, [0.4 * sc, 0.25 * sc, 0.3 * sc]); t.pos = start.slice(); let tt = 0; const I = this;
    if (tool === 'mouth' && pet.rig.jaw) pet.forceJaw = 1.2;
    const anim = { update: (dt) => { tt += dt; const k = Math.min(1, tt / 0.6); t.pos = V.lerp(start, V.add(target, V.scale(V.norm(V.sub(start, target)), 0.03 * sc)), PS.smooth(k)); t.rot = [0, Math.atan2(target[0] - t.pos[0], target[2] - t.pos[2]), 0];
      if (tool === 'belly' || tool === 'skin') t.pos[1] += Math.sin(tt * 12) * 0.01 * sc; if (tool === 'xray' && tt > 0.7 && tt < 0.85) { this.g.ui && this.g.ui.flash && this.g.ui.flash(); } if (tool === 'blood' && t.userData.fill) t.userData.fill.scl[1] = Math.min(1, Math.max(0.05, (tt - 0.6) / 0.8));
      if (tt > 1.8) { if (t.parent) t.parent.remove(t); return true; } return false; } };
    this.anims = this.anims || []; this.anims.push(anim);
  };
  const baseUpdate = Interact.prototype.update;
  Interact.prototype.update = function (dt) { baseUpdate.call(this, dt); if (this.anims) this.anims = this.anims.filter(a => !a.update(dt)); };

  PS.Interact = Interact; PS.Sessions = S; PS.Particles = Particles;
})(window.PS);
