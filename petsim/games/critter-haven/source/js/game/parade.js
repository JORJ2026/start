/* Pet Parade — Lemmings-style puzzle mode. Guide a marching line of pets to the pet house using skills. */
(function (PS) {
  'use strict';
  const G = PS.G, Node = PS.Node;
  // . empty  # dirt  S steel  ~ water  E entrance  X exit
  const LEVELS = [
    { name: 'A Stroll in the Park', hint: 'Pets march on their own. Just watch — or practise assigning skills by clicking a pet.', count: 10, need: 7, rate: 1.6,
      skills: { blocker: 2, builder: 2, digger: 2, basher: 2, climber: 2, floater: 2 }, map: [
        '........................................',
        '........................................',
        '........................................',
        '........................................',
        '........................................',
        '........................................',
        '..E.....................................',
        '........................................',
        '.............................X..........',
        '.......................###########......',
        '###############....#####################',
        '########################################',
        '########################################',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'Mind the Gap', hint: 'A pond blocks the way! Give the leading pet a BUILDER to lay a treat bridge.', count: 12, need: 9, rate: 1.8,
      skills: { blocker: 2, builder: 3, digger: 0, basher: 0, climber: 0, floater: 0 }, map: [
        '........................................',
        '........................................',
        '........................................',
        '..E.....................................',
        '........................................',
        '........................................',
        '.................................X......',
        '#################.......################',
        '#################.......################',
        '#################.......################',
        '#################~~~~~~~################',
        '########################################',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'Dig Deep', hint: 'The pet house is underground. Use a DIGGER to tunnel down.', count: 12, need: 10, rate: 1.6,
      skills: { blocker: 1, builder: 0, digger: 2, basher: 0, climber: 0, floater: 0 }, map: [
        '........................................',
        '........................................',
        '..E.....................................',
        '........................................',
        '........................................',
        '########################################',
        '########################################',
        '########################################',
        '........................................',
        '........................................',
        '.......................X................',
        'SSSSSSSSSSSSS##########SSSSSSSSSSSSSSSSS',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'The Kibble Wall', hint: 'A wall of kibble! BASH through it, or make pets CLIMBERS.', count: 14, need: 11, rate: 1.5,
      skills: { blocker: 1, builder: 0, digger: 0, basher: 2, climber: 4, floater: 0 }, map: [
        '........................................',
        '........................................',
        '........................................',
        '..E.....................................',
        '.....................###................',
        '.....................###................',
        '.....................###................',
        '.....................###................',
        '.....................###.........X......',
        '########################################',
        '########################################',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'Cliffhanger', hint: 'A huge drop! Give pets FLOATER balloons, then BUILD over the pond.', count: 12, need: 9, rate: 2.0,
      skills: { blocker: 2, builder: 2, digger: 0, basher: 0, climber: 0, floater: 12 }, map: [
        '..E.....................................',
        '........................................',
        '#########...............................',
        '#########...............................',
        '#########...............................',
        '#########...............................',
        '#########...............................',
        '#########...............................',
        '#########...............................',
        '#########.......................X.......',
        '#############~~~~~~#####################',
        '#############~~~~~~#####################',
        '########################################',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'Stairway to Kibble', hint: 'Cliffs ahead! Turn pets into CLIMBERS to scale the steps up to the pet house.', count: 14, need: 10, rate: 1.6, time: 240,
      skills: { blocker: 2, builder: 6, digger: 1, basher: 1, climber: 6, floater: 2 }, map: [
        '........................................',
        '........................................',
        '..................................X.....',
        '...............................#########',
        '..E............................#########',
        '.........................#####.#########',
        '.........................#####.#########',
        '...................###########.#########',
        '...................###########.#########',
        '#####################################SSS',
        '#####################################SSS',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'Tunnel Vision', hint: 'Steel plates block digging in places — find the soft ground and dig down to the hidden den.', count: 16, need: 12, rate: 1.5, time: 260,
      skills: { blocker: 2, builder: 1, digger: 3, basher: 2, climber: 0, floater: 2 }, map: [
        '........................................',
        '..E.....................................',
        '........................................',
        '########################################',
        '##########SSSSSSSSSSSS##################',
        '##########......................########',
        '##########...............X......########',
        '##########SSSSSSSSSSSSSSSSSSSSSS########',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] },
    { name: 'The Grand Parade', hint: 'Everything at once: bridge, bash, dig — and float down safely.', count: 20, need: 14, rate: 1.4,
      skills: { blocker: 3, builder: 3, digger: 2, basher: 2, climber: 4, floater: 8 }, map: [
        '............................................',
        '..E.........................................',
        '............................................',
        '##########.....######..........#############',
        '##########.....######..........#############',
        '##########~~~~~######..........##SSSSSSSSSSS',
        '#####################..........##...........',
        '#####################.....###..##...........',
        '#####################.....###..##.....X.....',
        '#####################.....###..#############',
        '#####################.....###..#############',
        '############################################',
        'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'] }
  ];
  const SKILLS = [
    { id: 'blocker', name: 'Blocker', icon: '✋', desc: 'Stands still and turns others around' },
    { id: 'builder', name: 'Builder', icon: '🍪', desc: 'Lays an 8-block treat bridge ahead' },
    { id: 'digger', name: 'Digger', icon: '⛏️', desc: 'Digs straight down through dirt' },
    { id: 'basher', name: 'Basher', icon: '💥', desc: 'Bashes horizontally through dirt' },
    { id: 'climber', name: 'Climber', icon: '🧗', desc: 'Climbs up walls (permanent)' },
    { id: 'floater', name: 'Floater', icon: '🎈', desc: 'Balloon for safe falls (permanent)' }
  ];

  class Parade {
    constructor(game, levelIdx, petDef) {
      this.game = game; this.R = game.R; this.level = LEVELS[levelIdx]; this.idx = levelIdx; this.petDef = petDef;
      const m = this.level.map; this.H = m.length; this.W = Math.max(...m.map(r => r.length));
      this.cells = new Uint8Array(this.W * this.H); // 0 empty 1 dirt 2 steel 3 water 4 treat
      for (let r = 0; r < this.H; r++) for (let c = 0; c < this.W; c++) {
        const ch = m[r][c] || '.'; const y = this.H - 1 - r; let v = 0;
        if (ch === '#') v = 1; else if (ch === 'S') v = 2; else if (ch === '~') v = 3;
        else if (ch === 'E') this.entrance = [c + 0.5, y + 0.2]; else if (ch === 'X') this.exit = [c + 0.5, y];
        this.cells[y * this.W + c] = v;
      }
      this.skills = Object.assign({}, this.level.skills); this.selected = 'builder'; this.timeLeft = this.level.time || 180 + levelIdx * 30; this.rate = this.level.rate;
      this.walkers = []; this.spawned = 0; this.saved = 0; this.lost = 0; this.spawnT = 2; this.paused = false; this.speed = 1; this.done = false; this.t = 0;
      this.root = new Node('parade');
      this.B = new PS.Builder(this.R);
      this.blockMesh = this.R.createMesh(G.box(1, 1, 2)); this.blockNode = new Node('blocks', this.blockMesh, { type: 'block' }); this.blockMesh.noCull = true;
      this.root.add(this.blockNode);
      this.rebuildBlocks();
      // backdrop ground & props
      const B = this.B;
      const ground = B.node(this.root, 'pground', () => G.plane(220, 120, 1, 1), B.mat('#ffffff', 0.95, { tex: PS.Tex.get('grass'), uvScale: [0.3, 0.3] }), [this.W / 2, -0.01, -30]); ground.castShadow = false; ground.mesh.noCull = true;
      for (let i = 0; i < 6; i++) PS.Props.tree(B, this.root, [this.W * (i / 5) + (i % 2) * 3, 0, -12 - (i % 3) * 5], 1.6 + (i % 3) * 0.3, i * 1.7);
      // entrance: pet carrier
      const ent = new Node('entrance'); ent.pos = [this.entrance[0], this.entrance[1] + 0.8, 0]; this.root.add(ent);
      B.node(ent, 'carrier', () => G.box(1.6, 1.1, 1.4), B.mat('#5a8ad8', 0.4), [0, 0.3, 0]);
      B.node(ent, 'carrierDoor', () => G.box(0.9, 0.7, 0.05), B.mat('#d8dde4', 0.3, { metal: 0.6 }), [0, 0.2, 0.72]);
      B.node(ent, 'carrierHandle', () => G.box(0.8, 0.12, 0.2), B.mat('#2a3a5a', 0.4), [0, 0.95, 0]);
      // exit: pet house
      const ex = new Node('exit'); ex.pos = [this.exit[0], this.exit[1], -0.3]; this.root.add(ex);
      B.node(ex, 'houseBody', () => G.box(1.6, 1.2, 1.4), B.mat('#d86a4a', 0.6, { tex: PS.Tex.get('wood'), uvScale: [1, 1] }), [0, 0.6, 0]);
      B.node(ex, 'houseRoof', () => { const g = G.loft([{ c: [0, 1.2, -0.85], rx: 1.05, ry: 0.0001 }, { c: [0, 1.2, 0.85], rx: 1.05, ry: 0.0001 }], 3, {}); return G.merge([G.transform(G.box(1.25, 0.08, 1.8), [-0.45, 1.5, 0], [0, 0, 0.62]), G.transform(G.box(1.25, 0.08, 1.8), [0.45, 1.5, 0], [0, 0, -0.62])]); }, B.mat('#5a3a2a', 0.7));
      B.node(ex, 'houseDoor', () => G.box(0.7, 0.8, 0.05), B.mat('#1a120e', 0.9), [0, 0.42, 0.71]);
      B.node(ex, 'flagPole', () => G.cylinder(0.03, 0.03, 1.2, 8), B.mat('#ddd', 0.3, { metal: 0.5 }), [0.6, 1.4, 0]);
      this.flag = B.node(ex, 'flag', () => G.box(0.5, 0.3, 0.02), B.mat('#f2c83a', 0.5), [0.85, 2.4, 0]);
      // water
      for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) if (this.cell(x, y) === 3) { const w = B.node(this.root, 'waterCell', () => G.box(1, 0.85, 2), B.mat('#3a8ad0', 0.05, { alpha: 0.55 }), [x + 0.5, y + 0.42, 0]); w.castShadow = false; }
      // pet template
      const pet = new PS.Pet(Object.assign({}, petDef)); this.template = pet;
      const Q = Object.assign({}, game.quality(), { shells: Math.min(game.quality().shells, 8), whiskers: false });
      pet.build(this.R, Q);
      const sp = pet.spec; const height = pet.rig.height || 0.3;
      this.petScale = PS.clamp(0.75 / Math.max(height, sp.L * 0.8), 0.3, 12);
      if (pet.kind === 'snake') this.petScale = 1.6 / sp.L;
      this.balloonMat = B.mat('#e84a6a', 0.3);
      this.mixed = !!petDef.mixed; this.variants = [];
      if (this.mixed) { const list = PS.breeds(petDef.species); for (let i = 0; i < 3; i++) { const v = new PS.Pet(Object.assign({}, petDef, { breed: (petDef.breed + 1 + i * 7) % list.length, look: i, seed: 99 + i })); v.build(this.R, Q); this.variants.push(v); } }
      game.scene.add(this.root);
    }
    cell(x, y) { if (x < 0 || x >= this.W) return 2; if (y < 0) return 2; if (y >= this.H) return 0; return this.cells[y * this.W + x]; }
    solid(x, y) { const c = this.cell(x, y); return c === 1 || c === 2 || c === 4; }
    set(x, y, v) { if (x < 0 || x >= this.W || y < 0 || y >= this.H) return; this.cells[y * this.W + x] = v; this.dirty = true; }
    rebuildBlocks() {
      const arr = [];
      for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { const c = this.cell(x, y); if (c === 1 || c === 2 || c === 4) arr.push(x + 0.5, y + 0.5, c === 1 ? 0 : c === 2 ? 1 : 2, this.solid(x, y + 1) ? 0 : 1); }
      this.R.setInstanceData(this.blockMesh, new Float32Array(arr)); this.dirty = false;
    }
    spawn() {
      const p = new PS.Pet(Object.assign({}, this.petDef)); p.rig = PS.cloneRig(this.mixed && this.variants.length ? this.variants[this.spawned % this.variants.length].rig : this.template.rig); p.node = p.rig.root;
      if (p.kind === 'quad') { p.pose.tailRaise = p.spec.tail.ang; p.pose.tailCurl = p.spec.tail.curl; }
      p.node.scl = [this.petScale, this.petScale, this.petScale];
      const w = { pet: p, x: this.entrance[0], y: this.entrance[1], dir: 1, st: 'fall', fall: 0, skill: null, climber: false, floater: false, timer: 0, count: 0, id: this.spawned };
      this.root.add(p.node); this.walkers.push(w); this.spawned++;
    }
    assign(w) {
      const s = this.selected; if (!s || w.st === 'out') return false; if (this.skills[s] <= 0) { this.game.toast('No ' + s + 's left!'); return false; }
      if (s === 'climber') { if (w.climber) return false; w.climber = true; }
      else if (s === 'floater') { if (w.floater) return false; w.floater = true; this.addBalloon(w); }
      else { if (w.st !== 'walk' && !(s === 'blocker' && w.st !== 'fall')) { this.game.float3(this.toWorld(w, 1), '❌'); return false; } if (w.st === 'blocker') return false; w.st = s; w.timer = 0; w.count = 0; }
      this.skills[s]--; this.game.sfx('assign'); this.game.float3(this.toWorld(w, 1.1), SKILLS.find(k => k.id === s).icon);
      return true;
    }
    addBalloon(w) {
      const b = this.B; const n = new Node('balloon'); n.pos = [0, (w.pet.rig.height || 0.3) * 1.6, 0];
      const s = 1 / this.petScale; n.scl = [s, s, s];
      b.node(n, 'balloon', () => G.ellipsoid([0, 0.45, 0], 0.22, 0.27, 0.22, 16, 10), this.balloonMat);
      b.node(n, 'bstring', () => G.cylinder(0.006, 0.006, 0.45, 4), b.mat('#eee', 0.5));
      w.pet.node.add(n); w.balloon = n; n.userData.inflate = 0; n.scl = [0.01, 0.01, 0.01]; n.userData.target = s;
    }
    toWorld(w, up) { return [w.x, w.y + (up || 0), 0]; }
    blockerAt(x, y, self) { for (const o of this.walkers) if (o !== self && o.st === 'blocker' && Math.abs(o.x - x) < 0.55 && Math.abs(o.y - y) < 0.9) return true; return false; }
    step(dt) {
      if (this.done) return;
      this.t += dt;
      this.timeLeft -= dt; if (this.timeLeft <= 0) { this.timeLeft = 0; for (const w of this.walkers) if (w.st !== 'out') this.lose(w, '⏰'); this.spawned = this.level.count; this.finish(); return; }
      if (this.spawned < this.level.count) { this.spawnT -= dt; if (this.spawnT <= 0) { this.spawn(); this.spawnT = this.rate; } }
      const spd = 1.1;
      for (const w of this.walkers) {
        if (w.st === 'out') continue;
        const cx = Math.floor(w.x), cy = Math.floor(w.y + 0.01);
        if (w.st !== 'fall' && w.st !== 'climb' && w.st !== 'digger' && !this.solid(cx, Math.floor(w.y - 0.05))) { w.st = 'fall'; w.fall = 0; }
        w.pet.vel = 0; w.pet.state = 'idle';
        switch (w.st) {
          case 'fall': {
            const v = w.floater ? 1.1 : 6; w.y -= v * dt; w.fall += v * dt;
            const fy = Math.floor(w.y);
            if (this.cell(Math.floor(w.x), fy) === 3 && w.y - fy < 0.75) { this.lose(w, '💦'); break; }
            if (this.solid(Math.floor(w.x), fy)) { w.y = fy + 1; if (w.fall > 5.5 && !w.floater) { this.lose(w, '💫'); break; } w.st = 'walk'; }
            w.pet.state = 'held'; if (w.y < -3) this.lose(w, '💫');
            break; }
          case 'walk': {
            if (this.blockerAt(w.x + w.dir * 0.35, w.y, w)) { w.dir *= -1; }
            const nx = w.x + w.dir * spd * dt; const ncx = Math.floor(nx + w.dir * 0.3);
            if (this.solid(ncx, cy)) {
              if (!this.solid(ncx, cy + 1) && !this.solid(cx, cy + 1) && !this.solid(ncx, cy + 2)) { w.y = cy + 1; w.x = nx; }
              else if (w.climber) { w.st = 'climb'; }
              else w.dir *= -1;
            } else w.x = nx;
            w.pet.vel = spd * 0.35; break; }
          case 'climb': {
            w.y += 0.9 * dt; w.pet.state = 'special';
            const ahead = Math.floor(w.x + w.dir * 0.6);
            if (this.solid(Math.floor(w.x), Math.floor(w.y + 0.9))) { w.dir *= -1; w.st = 'fall'; w.fall = 0; }
            else if (!this.solid(ahead, Math.floor(w.y))) { w.y = Math.floor(w.y); w.x = ahead + 0.5; w.st = 'walk'; }
            break; }
          case 'blocker': w.pet.state = w.pet.kind === 'quad' ? 'wave' : 'idle'; break;
          case 'builder': {
            w.timer += dt; w.pet.state = 'special';
            if (w.timer > 0.55) { w.timer = 0;
              const bx = Math.floor(w.x) + w.dir, by = cy - 1;
              if (this.solid(bx, cy) || w.count >= 8) { w.st = 'walk'; break; }
              if (!this.solid(bx, by)) { this.set(bx, by, 4); this.game.sfx('build'); this.fx('sparkle', [bx + 0.5, by + 1, 0.3], 6); }
              w.count++; w.x = bx + 0.5;
              if (w.count >= 8) { w.st = 'walk'; this.game.float3(this.toWorld(w, 1), '🤷'); }
            } break; }
          case 'digger': {
            w.timer += dt; w.pet.state = 'special';
            if (w.timer > 0.5) { w.timer = 0; const by = cy - 1;
              const c = this.cell(cx, by);
              if (c === 2) { w.st = 'walk'; this.game.float3(this.toWorld(w, 1), '🛑'); break; }
              if (c === 1 || c === 4) { this.set(cx, by, 0); if (this.cell(cx, by - 0) === 0) { w.y = by; } this.game.sfx('dig'); this.fx('dirt', [cx + 0.5, by + 0.6, 0.6], 10, [0, 4, 0]); }
              else { w.st = 'fall'; w.fall = 0; }
            } break; }
          case 'basher': {
            w.timer += dt; w.pet.state = 'special'; w.pet.vel = 0.1;
            if (w.timer > 0.4) { w.timer = 0; const bx = Math.floor(w.x + w.dir * 0.6);
              let hit = false;
              for (const yy of [cy, cy + 1]) { const c = this.cell(bx, yy); if (c === 1 || c === 4) { this.set(bx, yy, 0); hit = true; this.fx('dirt', [bx + 0.5, yy + 0.5, 0.6], 8, [-w.dir * 3, 3, 0]); } else if (c === 2) { w.st = 'walk'; w.dir *= -1; } }
              if (hit) { this.game.sfx('dig'); w.count = 0; } else { w.count++; if (w.count > 1) w.st = 'walk'; }
              w.x += w.dir * 0.5;
            } break; }
        }
        // exit
        if (w.st !== 'out' && Math.abs(w.x - this.exit[0]) < 0.5 && Math.abs(w.y - this.exit[1]) < 0.7) { w.st = 'out'; this.saved++; this.fx('heart', [w.x, w.y + 1, 0.4], 3, [0, 2, 0]); this.game.float3(this.toWorld(w, 1.2), '💖'); this.game.sfx('save'); w.pet.node.visible = false; }
      }
      if (this.dirty) this.rebuildBlocks();
      const active = this.walkers.filter(w => w.st !== 'out').length;
      if (this.spawned >= this.level.count && active === 0) this.finish();
      if (this.spawned >= this.level.count && this.walkers.every(w => w.st === 'out' || w.st === 'blocker')) this.finish();
    }
    fx(kind, p, n, vel) { const I = this.game.interact; if (!I) return; I.parts.emit(kind, p, n, { vel: vel || [0, 1.5, 0], jitter: 2.5, r: (kind === 'heart' ? 0.12 : kind === 'sparkle' ? 0.06 : 0.07), floor: -50 }); }
    lose(w, icon) { w.st = 'out'; this.lost++; this.fx('dust', [w.x, w.y + 0.4, 0.4], 6, [0, 1, 0]); this.game.float3(this.toWorld(w, 0.8), icon || '💫'); this.game.sfx('lose'); w.pet.node.visible = false; }
    recall() { for (const w of this.walkers) if (w.st !== 'out') this.lose(w, '🏃'); this.spawned = this.level.count; this.finish(); }
    stars() { const L = this.level; if (this.saved < L.need) return 0; const extra = (this.saved - L.need) / Math.max(1, L.count - L.need); return extra >= 0.99 ? 3 : extra >= 0.4 ? 2 : 1; }
    finish() { if (this.done) return; this.done = true; this.game.onParadeDone(this.saved >= this.level.need, this); }
    update(dt) {
      const sdt = this.paused ? 0 : dt * this.speed;
      const sub = Math.max(1, Math.ceil(sdt / 0.03));
      for (let i = 0; i < sub; i++) this.step(sdt / sub);
      for (const w of this.walkers) {
        if (w.st === 'out') continue; const p = w.pet;
        p.pos = [w.x, w.y, 0]; p.yaw = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        p.t += sdt; p.animate(Math.max(sdt, 0.0001), p.vel > 0); p.syncNode();
        p.node.pos = [w.x, w.y, 0];
        if (w.balloon) { w.balloon.rot[2] = Math.sin(p.t * 2) * 0.1; const b = w.balloon.userData; if (b.inflate < 1) { b.inflate = Math.min(1, b.inflate + sdt * 2.5); const k = b.target * (1 + Math.sin(b.inflate * Math.PI) * 0.25) * b.inflate; w.balloon.scl = [k, k, k]; } }
      }
      if (this.flag) this.flag.rot[1] = Math.sin(this.t * 3) * 0.3;
    }
    pick(cam, nx, ny) {
      let best = null, bd = 0.06;
      for (const w of this.walkers) { if (w.st === 'out') continue;
        const p = [w.x, w.y + 0.4, 0]; const v = cam.viewProj; const x = v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12], y = v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13], ww = v[3] * p[0] + v[7] * p[1] + v[11] * p[2] + v[15];
        const d = Math.hypot(x / ww - nx, (y / ww - ny) / cam.aspect); if (d < bd) { bd = d; best = w; } }
      return best;
    }
    dispose() { this.game.scene.remove(this.root); this.template.dispose(); for (const v of this.variants) v.dispose(); this.R.freeMesh(this.blockMesh); }
  }
  PS.Parade = Parade; PS.PARADE_LEVELS = LEVELS; PS.PARADE_SKILLS = SKILLS;
})(window.PS);
