/* PetVerse 3D — procedural animal model builder.
 * Every animal is assembled from smooth lathe/sphere parts. Coat patterns are computed per-vertex in model space
 * (so stripes, spots, masks and patches flow continuously across body, legs, head and tail) and fur is rendered
 * with N alpha-tested shells whose strand count / length scale with the graphics preset. */
PS.Models = (function () {
  const V3 = THREE.Vector3;
  const N = PS.noise;
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const col = h => new THREE.Color(h).convertSRGBToLinear();

  /* ---------- geometry primitives ---------- */
  // tapered capsule hanging DOWN from y=0 to y=-len
  function capsule(r1, r2, len, radial, rings) {
    const pts = [], hr = Math.max(3, rings | 0);
    for (let i = 0; i <= hr; i++) { const a = -Math.PI / 2 + (i / hr) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r2), -len + Math.sin(a) * r2)); }
    const mid = Math.max(2, Math.round(rings * .8));
    for (let i = 1; i < mid; i++) { const t = i / mid; pts.push(new THREE.Vector2(r2 + (r1 - r2) * t, -len + len * t)); }
    for (let i = 0; i <= hr; i++) { const a = (i / hr) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r1), Math.sin(a) * r1)); }
    return new THREE.LatheGeometry(pts, radial);
  }
  // body along +z (rear at -L/2) with chest bulge; u=0 belly, u=.5 back
  function bodyGeom(L, R, radial, rings, opts) {
    opts = opts || {};
    const pts = [];
    for (let i = 0; i <= rings; i++) {
      const t = i / rings;
      const tt = .5 - .5 * Math.cos(t * Math.PI); // cluster at ends
      let r = R * Math.pow(Math.sin(Math.PI * tt), opts.round ? .38 : .55);
      r *= (opts.round ? 1 : (.86 + .22 * Math.sin(Math.PI * Math.min(1, tt * 1.25))));
      pts.push(new THREE.Vector2(Math.max(1e-4, r), -L / 2 + tt * L));
    }
    const g = new THREE.LatheGeometry(pts, radial);
    g.rotateX(Math.PI / 2); // lathe y -> z, lathe z -> -y
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) p.setY(i, y * (opts.belly || 1.12)); }
    g.computeVertexNormals();
    return g;
  }
  function sphere(r, seg) { return new THREE.SphereGeometry(r, Math.max(8, seg), Math.max(6, Math.round(seg * .75))); }

  /* ---------- palette ---------- */
  function palette(breed) {
    const P = breed.pal || {};
    const out = {};
    for (const k in P) if (typeof P[k] === 'string' && P[k][0] === '#') out[k] = col(P[k]);
    return out;
  }

  /* ---------- quadruped coat pattern ---------- */
  const _c = new THREE.Color(), _t = new THREE.Color();
  function quadColor(p, n, ud, M, out) {
    const pat = M.pattern, C = M.C, A = C.a, B = C.b || C.a, W = C.c || C.a, so = M.seed;
    const tag = ud.tag;
    const sx = p.x + so, sy = p.y + so * .7, sz = p.z + so * 1.3;
    const ns = 1 / M.unit; // normalise noise frequency to animal size
    const noise = (f, o) => N.fbm(sx * f * ns, sy * f * ns, sz * f * ns, o || 3);
    // region weights
    const isBody = tag === 'body' || tag === 'neck';
    const belly = isBody ? sm(-.05, -.6, n.y) : 0;
    const chest = (isBody && p.z > M.L * .18 && n.z > -.2) ? sm(.25, -.45, n.y) * sm(M.L * .18, M.L * .42, p.z) : 0;
    const neckFront = tag === 'neck' ? sm(.1, .7, n.z) * sm(.4, -.4, n.y) : 0;
    const legT = (tag === 'leg' || tag === 'paw') ? (tag === 'paw' ? 1 : ud.t) : 0;
    const muzzle = (tag === 'snout' || tag === 'jaw') ? 1 : 0;
    const face = tag === 'head' ? sm(.15, .85, n.z) : 0;
    const blaze = tag === 'head' ? sm(M.headR * .22, M.headR * .08, Math.abs(p.x)) * sm(.2, .7, n.z) : 0;
    const top = sm(-.1, .7, n.y);
    const tailT = tag === 'tail' ? ud.t : -1;
    const ear = (tag === 'ear') ? 1 : 0;
    const whiteMarks = Math.max(belly, chest, neckFront, sm(.55, .9, legT), muzzle * .9, blaze);
    let c = _c.copy(A);
    const mix = (target, w) => { if (w > 0) c.lerp(target, clamp(w, 0, 1)); };
    if (EXT[pat]) EXT[pat]({ p, n, ud, M, A, B, W, Dc: M.D || W, c, mix, noise, belly, chest, neckFront, legT, muzzle, face, blaze, top, tailT, ear, isBody, tag, sx, sy, sz, ns });
    else switch (pat) {
      case 'solid': mix(B, sm(-.2, .5, noise(3)) * .3); break;
      case 'shaded': c.copy(W); mix(B, top * .55 + noise(5) * .15); mix(A, sm(.3, 1, legT) * .3); break;
      case 'ticked': mix(B, (noise(18) * .5 + .5) * .35 + top * .15); mix(W, belly * .6); break;
      case 'tabby': {
        let s = 0;
        if (isBody) s = Math.sin(p.z * (Math.PI * 2 / (M.R * .55)) + noise(4) * 3.2) * top;
        else if (tag === 'leg') s = Math.sin(p.y * (Math.PI * 2 / (M.R * .45)));
        else if (tag === 'tail') s = Math.sin(ud.t * Math.PI * 2 * 5);
        else if (tag === 'head') s = Math.sin(p.x * (Math.PI * 2 / (M.headR * .35))) * sm(.2, .8, n.y) + face * 0;
        mix(B, sm(.15, .55, s) * .85); mix(W, belly * .75 + muzzle * .5); if (tailT > .85) mix(B, .7); break;
      }
      case 'spotted': case 'rosette': {
        const f = 1 / (M.R * .32), w = N.worley(sx * f, sy * f, sz * f);
        if (pat === 'spotted') mix(B, sm(.42, .28, w.d) * (isBody || tag === 'leg' || tag === 'neck' ? 1 : .6));
        else { mix(B, sm(.18, .26, w.d) * sm(.48, .38, w.d)); mix(_t.copy(A).multiplyScalar(.72), sm(.24, .12, w.d) * .7); }
        if (tag === 'tail') mix(B, sm(.2, .6, Math.sin(ud.t * 30)) * .8);
        mix(W, belly * .8 + muzzle * .5); break;
      }
      case 'point': {
        const ext = Math.max(muzzle, ear, face * .85, sm(.3, 1, legT), tailT >= 0 ? sm(.05, .6, tailT) : 0);
        mix(B, ext); mix(B, top * .12); break;
      }
      case 'mitted': { const ext = Math.max(muzzle * .9, ear, face * .8, tailT >= 0 ? .9 : 0, sm(.2, .6, legT) * (legT > .75 ? 0 : 1)); mix(B, ext); mix(W, Math.max(belly * .9, chest, sm(.72, .85, legT))); break; }
      case 'bicolor': mix(W, whiteMarks); break;
      case 'tuxedo': mix(W, Math.max(chest, belly * .85, neckFront, sm(.7, .9, legT), muzzle * .8 * sm(.2, -.5, n.y + .3))); break;
      case 'van': { const keep = (tag === 'tail') || (tag === 'head' && n.y > .25 && face < .4) || ear; c.copy(W); if (keep) c.copy(A).lerp(B, noise(6) * .4 + .2); break; }
      case 'calico': {
        c.copy(A); const v1 = noise(2.2), v2 = N.fbm(sx * 3.1 * ns + 40, sy * 3.1 * ns, sz * 3.1 * ns, 3);
        if (v1 > .1) c.copy(B); if (v2 > .16) c.copy(W);
        mix(A, Math.max(belly, sm(.7, .9, legT), muzzle * .7)); break;
      }
      case 'tortie': { const v = noise(7, 4); c.copy(A); mix(B, sm(-.05, .15, v)); mix(W, sm(.25, .4, v) * .6); break; }
      case 'roan': { const big = noise(2.5); c.copy(A); if (big > .12) c.copy(B); else mix(B, (N.hash(Math.floor(sx * 300 * ns), Math.floor(sy * 300 * ns), Math.floor(sz * 300 * ns)) > .55 ? .7 : 0)); if (tag === 'head' || ear) mix(B, .85 - blaze); break; }
      case 'merle': { c.copy(A); mix(B, sm(.12, .2, noise(3.2))); mix(B, ear * .7); mix(W, Math.max(chest, neckFront, belly * .9, sm(.75, .9, legT), blaze, muzzle * .6)); break; }
      case 'harlequin': c.copy(A); mix(B, sm(.18, .24, noise(2.6, 4))); break;
      case 'dalmatian': { const f = 1 / (M.R * .16), w = N.worley(sx * f, sy * f, sz * f); c.copy(A); mix(B, sm(.33, .25, w.d)); mix(B, ear * .5); break; }
      case 'saddle': case 'tricolor': {
        const back = (isBody && n.y > -.05 && p.z < M.L * .42) ? sm(-.05, .3, n.y) : 0;
        const neckTop = tag === 'neck' ? sm(0, .5, n.y - n.z * .3) : 0;
        const headTop = tag === 'head' ? sm(.3, .7, n.y) * sm(.5, .1, n.z) : 0;
        const tailTop = tag === 'tail' ? sm(-.2, .3, n.y) : 0;
        c.copy(B);
        mix(A, Math.max(back, neckTop, headTop * (pat === 'saddle' ? 1 : .7), tailTop, ear * (pat === 'saddle' ? 1 : 0)));
        if (pat === 'tricolor') { mix(W, Math.max(belly, chest, neckFront, sm(.6, .85, legT), muzzle * .85, blaze, tailT > .8 ? 1 : 0)); }
        break;
      }
      case 'sable': { mix(B, top * .45 + sm(0, .5, noise(5)) * .3); mix(B, ear * .5); mix(W, Math.max(chest, neckFront * 1.2, belly * .8, sm(.7, .9, legT), tailT > .85 ? .8 : 0)); break; }
      case 'brindle': { const s = Math.sin(p.z * (Math.PI * 2 / (M.R * .35)) + p.y * 20 * ns + noise(5) * 5); mix(B, sm(.2, .6, s) * .75 * (1 - belly * .5)); mix(W, Math.max(chest * .9, neckFront, sm(.8, .95, legT) * .7)); mix(B, muzzle * .6); break; }
      case 'mask': mix(B, Math.max(muzzle, face * .7, ear * .9)); mix(B, top * .15); break;
      case 'husky': {
        c.copy(A); mix(B, top * .9 * (isBody || tag === 'tail' ? 1 : 0)); if (tag === 'head') mix(B, sm(.4, .8, n.y) * sm(.6, .2, n.z));
        const faceMask = tag === 'head' ? sm(.3, .8, n.z) * (Math.abs(p.x) < M.headR * .45 || n.y < .3 ? 1 : 0) : 0;
        mix(W, Math.max(belly, chest, neckFront, sm(.35, .7, legT), muzzle, faceMask, tagUnder(tag, n)));
        mix(B, ear * .8); break;
      }
      case 'parti': { c.copy(W); if (noise(2.2) > .02 || (tag === 'head' && blaze < .4) || ear) c.copy(A).lerp(B, noise(5) * .3 + .1); mix(W, Math.max(muzzle * .9, belly * .6, sm(.75, .9, legT))); break; }
      /* ---- wildlife ---- */
      case 'raccoon': {
        c.copy(A); mix(B, (N.hash(Math.floor(sx * 400 * ns), Math.floor(sy * 400 * ns), Math.floor(sz * 400 * ns)) > .6) ? .35 : 0);
        mix(W, belly * .45);
        if (tag === 'head') { const eyeBand = sm(M.headR * .35, M.headR * .1, Math.abs(p.y - M.eyeY)) * sm(-.1, .4, n.z); mix(W, sm(.5, .9, n.z) * .7 + sm(.6, .85, n.y) * .0); mix(W, sm(M.headR * .1, M.headR * .32, p.y - M.eyeY) * sm(.2, .6, n.z)); mix(B, eyeBand); }
        if (muzzle) { c.copy(W); mix(B, p.z > M.noseZ - M.headR * .25 ? .6 : 0); }
        if (ear) c.copy(W);
        if (tag === 'tail') mix(B, sm(-.1, .25, Math.sin(ud.t * Math.PI * 2 * 4.5)));
        mix(B, sm(.55, .9, legT) * .8); break;
      }
      case 'ferret': c.copy(W).lerp(A, .45 + top * .4); mix(A, sm(.2, .6, legT)); if (tag === 'tail') c.copy(A); if (tag === 'head') { mix(W, face * .6); mix(A, sm(M.headR * .25, M.headR * .08, Math.abs(p.y - M.eyeY)) * sm(0, .4, n.z)); } if (muzzle || ear) c.copy(W); break;
      case 'weasel': c.copy(A); mix(W, Math.max(sm(.05, -.25, n.y) * (isBody || tag === 'head' || tag === 'neck' ? 1 : 0), muzzle * sm(.1, -.3, n.y))); if (M.blackTip && tailT > .7) c.copy(B); break;
      case 'opossum': {
        c.copy(W).lerp(A, .6); mix(B, N.hash(Math.floor(sx * 500 * ns), Math.floor(sy * 500 * ns), Math.floor(sz * 500 * ns)) > .55 ? .55 : 0);
        if (tag === 'head' || muzzle) { c.copy(W); if (tag === 'head') mix(A, sm(.6, .95, n.y) * .5); }
        if (ear) c.copy(B); mix(B, sm(.3, .7, legT));
        if (tag === 'tail') { c.copy(B).lerp(col('#e8c6c0'), sm(.08, .3, ud.t)); }
        break;
      }
      case 'brushtail': c.copy(A); mix(W, belly * .85); if (tag === 'tail') c.copy(B); if (ear) mix(B, .5); break;
      case 'glider': c.copy(A); mix(W, Math.max(belly, muzzle * sm(0, -.5, n.y))); if ((isBody && Math.abs(p.x) < M.R * .14 && n.y > .3) || (tag === 'head' && Math.abs(p.x) < M.headR * .12 && n.y > .1)) c.copy(B); if (tag === 'tail') mix(B, sm(.5, .9, ud.t)); break;
      case 'deer': case 'fawn': case 'fallow': case 'reindeer': {
        c.copy(A); mix(B, top * .2);
        mix(W, Math.max(belly * .95, neckFront * .9, tag === 'tail' ? sm(.2, -.5, n.y) : 0, ear * sm(.1, .6, n.z), sm(.85, .95, legT) * 0));
        if (tag === 'head') { mix(W, sm(M.headR * .16, M.headR * .06, p.distanceTo(M.eyeL) < p.distanceTo(M.eyeR) ? p.distanceTo(M.eyeL) - M.eyeR0 : p.distanceTo(M.eyeR) - M.eyeR0) * .9); }
        if (muzzle) { mix(B, sm(.6, 1, ud.t || 0) * .9); mix(W, sm(-.2, -.6, n.y) * .8); }
        if (pat === 'fawn' || (pat === 'fallow')) { if (isBody && n.y > -.1) { const f = 1 / (M.R * .23), w = N.worley(sx * f, sy * f, sz * f); mix(W, sm(.24, .17, w.d) * .95); } }
        if (pat === 'reindeer') { mix(W, (tag === 'neck' ? .6 : 0)); mix(B, sm(.3, .7, legT) * .6); }
        if (M.hooves && legT > .97) c.copy(col('#2a2420'));
        break;
      }
      case 'squirrel': c.copy(A); mix(B, sm(.2, -.1, n.y) * .35 * (isBody ? 1 : 0)); mix(B, sm(.3, .8, legT) * .4); mix(W, Math.max(belly, muzzle * sm(0, -.4, n.y), chest * .8)); if (tag === 'tail') mix(W, sm(.2, .5, noise(14)) * .35); if (tag === 'head') mix(W, eyeRing(p, M) * .8); break;
      case 'chipmunk': {
        c.copy(A); mix(W, belly);
        if (isBody && n.y > .2) { const x = Math.abs(p.x) / M.R; mix(B, sm(.12, .04, Math.abs(x - 0)) + sm(.1, .03, Math.abs(x - .38))); mix(W, sm(.08, .02, Math.abs(x - .22))); }
        if (tag === 'head') { mix(B, sm(M.headR * .1, .0, Math.abs(p.y - M.eyeY)) * sm(.2, .6, Math.abs(n.x))); mix(W, eyeRing(p, M)); }
        if (tag === 'tail') mix(B, .3); break;
      }
      case 'hooded': c.copy(A); if (tag === 'head' || ear || muzzle || (tag === 'neck') || (isBody && p.z > M.L * .2 && n.y > -.4) || (isBody && Math.abs(p.x) < M.R * .17 && n.y > .5)) c.copy(B); if (muzzle) mix(B, .5); if (tag === 'tail') c.copy(col('#e6c1b6')); break;
      case 'pied': c.copy(A); if (noise(3.2) > .05 || ear) c.copy(B); break;
      case 'hamster': c.copy(A); mix(W, Math.max(sm(.25, -.2, n.y), muzzle, tag === 'head' ? sm(.2, -.2, n.y) : 0)); mix(B, top * .2); break;
      case 'dwarf': c.copy(A); mix(W, sm(.2, -.2, n.y) * (isBody || tag === 'head' ? 1 : .5)); if ((isBody && Math.abs(p.x) < M.R * .1 && n.y > .5) || (tag === 'head' && Math.abs(p.x) < M.headR * .08 && n.y > .5)) c.copy(B); break;
      case 'robo': c.copy(A); mix(W, Math.max(sm(.35, 0, n.y), muzzle)); if (tag === 'head') mix(W, eyeRing(p, M) * 1.0); break;
      case 'chin': c.copy(A); mix(B, top * .45 + noise(8) * .15); mix(W, sm(.1, -.35, n.y)); if (tag === 'tail') mix(B, .4); break;
      case 'mosaic': c.copy(W); if (noise(2.4) > .08) c.copy(A); break;
      default: mix(B, noise(4) * .2);
    }
    if (M.horse && (tag === 'mane' || tag === 'tail')) c.copy(B);
    if (tag === 'plastron') c.copy(W).lerp(B, .25);
    // naked parts
    if (ud.naked) c.copy(M.nakedCol);
    if (ud.tag === 'earIn') c.copy(M.innerEar);
    // subtle value noise everywhere for realism
    const v = 1 + N.perlin(sx * 40 * ns, sy * 40 * ns, sz * 40 * ns) * .12;
    out.c.copy(c).multiplyScalar(v);
    // fur length factor
    let f = 1;
    switch (tag) {
      case 'body': f = 1 + belly * .15 + (M.mane ? chest * .5 : 0); break;
      case 'neck': f = M.mane ? 1.6 : 1.15; break;
      case 'head': f = .55 - face * .25 + (M.mane ? sm(-.2, -.6, n.z) * .8 : 0); break;
      case 'snout': case 'jaw': f = .22; break;
      case 'ear': f = M.earFur; break;
      case 'earIn': f = 0; break;
      case 'leg': f = .85 - ud.t * .35 + (M.feathering ? sm(.2, -.4, n.z) * .8 : 0); break;
      case 'paw': f = .4; break;
      case 'tail': f = M.tailFur; break;
      case 'mane': f = M.horse ? 8 : 2.5; break;
      case 'beard': case 'tuft': case 'crest': f = 3; break;
      case 'shell': case 'plastron': f = 0; break;
    }
    if (M.wool) { if (tag === 'head') f = .12; else if (tag === 'snout' || tag === 'jaw' || tag === 'paw' || tag === 'ear') f = .05; else if (tag === 'leg') f = ud.t > .4 ? .15 : .8; }
    if (M.spines) { if (isBody) f = sm(-.3, .2, n.y) * .9 + .15; else if (tag !== 'tail') f = .18; }
    if (M.primate) { if (tag === 'head') f = face > .4 ? .04 : .6; else if (tag === 'snout' || tag === 'jaw' || tag === 'ear') f = .03; else if (tag === 'paw') f = .1; }
    if (M.featherLegs && ud.feather) f = 5;
    if (M.horse && (tag === 'head' || tag === 'snout')) f *= .8;
    if (ud.naked) f = 0;
    out.f = Math.max(0, f);
  }
  /* ---- extended coat patterns (v2 species) ---- */
  const EXT = {
    primate(x) { primateBase(x); },
    gorilla(x) { primateBase(x); if (x.isBody && x.n.y > .2 && x.p.z < x.M.L * .2) x.mix(x.B, sm(.2, .6, x.n.y)); },
    gibbon(x) { primateBase(x); if (x.tag === 'head') { const r = x.face; x.mix(x.Dc, sm(.15, .3, r) * sm(.6, .45, r)); } },
    squirrelm(x) { const { c, A, B, W, Dc, mix, tag, legT, muzzle, face, M } = x; c.copy(A); mix(B, sm(.3, .7, legT)); if (tag === 'tail') mix(Dc, sm(.8, 1, x.ud.t)); if (tag === 'head') { mix(W, face * sm(.25, .6, x.n.z)); if (M.breed.cap) mix(Dc, sm(.5, .8, x.n.y) * sm(.5, .1, x.n.z)); } if (muzzle) c.copy(Dc); if (x.ear) c.copy(W); mix(W, x.belly * .5); },
    marmoset(x) { const { c, A, B, W, Dc, mix, tag, M } = x; c.copy(A); if (x.isBody) mix(B, sm(.3, .8, Math.sin(x.p.z * 60 / M.unit * .3)) * .5 * x.top); if (tag === 'tail') mix(B, sm(0, .5, Math.sin(x.ud.t * 40))); if (tag === 'head') { mix(B, x.face * .7); mix(Dc, x.blaze * .8); } if (x.muzzle) c.copy(B); if (tag === 'tuft') c.copy(Dc); if (x.ear) c.copy(W); },
    tamarin(x) { const { c, A, W, Dc, mix, tag } = x; c.copy(A); mix(Dc, Math.max(x.belly, x.chest, sm(.3, .7, x.legT))); if (tag === 'head') mix(W, x.face); if (x.muzzle || x.ear) c.copy(W); if (tag === 'crest') c.copy(Dc); },
    lion(x) { const { c, A, W, mix, tag } = x; c.copy(A); mix(x.B, x.belly * .4); if (tag === 'head') mix(W, x.face * sm(.55, .8, x.n.z)); if (x.muzzle || x.ear) c.copy(W); },
    emperor(x) { const { c, A, B, W, mix, tag } = x; c.copy(A); mix(B, Math.max(x.chest, x.belly * .7)); if (tag === 'tail') mix(B, sm(.3, .9, x.ud.t)); if (tag === 'head') mix(W, x.face); if (x.muzzle || x.ear) c.copy(W); },
    capuchin(x) { const { c, A, W, Dc, mix, tag, n } = x; c.copy(A); mix(Dc, Math.max(x.chest, x.neckFront, x.belly * .6, (x.isBody && x.p.z > x.M.L * .25 && n.y > -.2) ? .8 : 0)); if (tag === 'head') { mix(Dc, sm(.6, .2, n.y) * .9); mix(W, x.face * sm(.55, .8, n.z)); mix(A, sm(.55, .85, n.y) * sm(.5, .1, n.z)); } if (x.muzzle) c.copy(W); if (x.ear) c.copy(Dc); },
    vervet(x) { const { c, A, W, Dc, mix, tag } = x; c.copy(A); mix(Dc, x.belly); if (tag === 'head') { mix(Dc, sm(.2, .5, x.n.z) * sm(-.1, .3, x.n.y) * .9); mix(W, x.face * sm(.6, .85, x.n.z)); } if (x.muzzle || x.ear) c.copy(W); },
    owl(x) { const { c, A, B, W, Dc, mix, tag } = x; c.copy(A); mix(Dc, Math.max(x.belly, x.chest)); if (tag === 'head') { mix(W, x.face * .9); mix(B, x.blaze * .6); } if (x.muzzle) c.copy(W); if (tag === 'tail') mix(B, sm(.5, 1, x.ud.t)); },
    mandrill(x) { const { c, A, W, Dc, mix, tag } = x; c.copy(A); mix(x.B, x.belly * .5); if (x.muzzle) { c.copy(Math.abs(x.p.x) < x.M.headR * .12 ? W : Dc); } if (tag === 'head') mix(_t.set(1, .9, .4).convertSRGBToLinear(), sm(.3, .6, x.n.z) * sm(-.6, -.2, x.n.y) * .7); },
    dutch(x) { const { c, A, W, tag, p, M } = x; const front = (x.isBody && p.z > M.L * .05) || tag === 'neck' || (tag === 'leg' || tag === 'paw') && p.z > 0; c.copy(front ? W : A); if (tag === 'head') c.copy(x.blaze > .3 || x.muzzle || sm(-.1, -.5, x.n.y) > .5 ? W : A); if (x.muzzle) c.copy(W); if (x.ear) c.copy(A); },
    spot(x) { const { c, A, B, mix, tag, M } = x; c.copy(A); if (x.ear || x.muzzle) c.copy(B); if (tag === 'head') mix(B, eyeRing(x.p, M) * 1.2); if (x.isBody && Math.abs(x.p.x) < M.R * .12 && x.n.y > .3) c.copy(B); if (x.isBody) { const f = 1 / (M.R * .35), w = N.worley(x.sx * f, x.sy * f, x.sz * f); if (x.n.y < .3 && x.n.y > -.4) mix(B, sm(.3, .22, w.d)); } },
    harleq(x) { const { c, A, B, p, M } = x; const band = Math.floor((p.z + M.L) / (M.L * .2)) % 2; c.copy(((p.x > 0) ^ band) ? A : B); },
    hedgehog(x) { const { c, A, B, W, mix, isBody, n, tag } = x; if ((isBody && n.y > -.15) || tag === 'tail') { c.copy(A); mix(B, N.hash(Math.floor(x.sx * 700 * x.ns), Math.floor(x.sy * 700 * x.ns), Math.floor(x.sz * 700 * x.ns)) > .5 ? .6 : 0); } else { c.copy(W); if (x.muzzle) mix(A, .3); } },
    shell(x) { reptileSkin(x); if (x.tag === 'shell') shellScutes(x, false); },
    shellspots(x) { reptileSkin(x); if (x.tag === 'shell') shellScutes(x, true); },
    slider(x) { reptileSkin(x); if (x.tag === 'head' || x.tag === 'neck' || x.tag === 'leg') x.mix(x.B, sm(.6, .9, Math.sin((x.p.y + x.p.x) * 260 * x.ns * .25))); if (x.tag === 'head' && x.p.z < x.M.eyeL.z && Math.abs(x.p.y - x.M.eyeY) < x.M.headR * .2) x.c.set(.8, .08, .05); if (x.tag === 'shell') { shellScutes(x, false); x.mix(x.B, sm(.7, .95, Math.sin(x.p.z * 200 * x.ns * .3 + x.p.x * 50)) * .5); } },
    bearded(x) { const { c, A, B, W, mix } = x; c.copy(A); if (x.isBody || x.tag === 'tail') { const f = 1 / (x.M.R * .5), w = N.worley(x.sx * f, x.sy * f, x.sz * f); mix(B, sm(.35, .25, w.d) * x.top); } mix(W, x.belly); if (x.tag === 'tail') mix(B, sm(.2, .6, Math.sin(x.ud.t * 30)) * .5); },
    gecko(x) { const { c, A, B, W, mix } = x; c.copy(A); const f = 1 / (x.M.R * .22), w = N.worley(x.sx * f, x.sy * f, x.sz * f); mix(B, sm(.3, .2, w.d) * (1 - x.belly)); mix(W, x.belly); if (x.tag === 'tail') mix(W, sm(.3, .7, Math.sin(x.ud.t * 25)) * .6); },
    iguana(x) { const { c, A, B, W, mix } = x; c.copy(A); mix(W, x.belly * .7); if (x.tag === 'tail') mix(B, sm(.2, .6, Math.sin(x.ud.t * 28))); if (x.isBody) mix(B, sm(.6, .9, Math.sin(x.p.z * 40 / x.M.unit * .5)) * .4); },
    chameleon(x) { const { c, A, B, W, mix, isBody, n, p, M } = x; c.copy(A); if (isBody && Math.abs(n.y) < .3) mix(W, .7); if (isBody) mix(B, sm(.5, .9, Math.sin(p.z * 90 / M.unit * .5)) * .5); if (x.tag === 'tail') mix(B, sm(.3, .8, Math.sin(x.ud.t * 30)) * .4); },
    skink(x) { const { c, A, B, W, mix } = x; c.copy(A); if (x.isBody || x.tag === 'tail') mix(B, sm(.3, .7, Math.sin(x.p.z * 70 / x.M.unit * .5)) * .8); mix(W, x.belly * .6); },
    fox(x) { const { c, A, B, W, mix, tag, n } = x; c.copy(A); mix(W, Math.max(x.chest, x.neckFront, x.belly * .9, x.muzzle * sm(.1, -.4, n.y), x.tailT > .85 ? 1 : 0, tag === 'head' ? sm(-.1, -.5, n.y) : 0)); mix(B, sm(.45, .7, x.legT)); if (x.ear && n.z < 0) c.copy(B); },
    grayfox(x) { const { c, A, B, W, mix, tag, n } = x; c.copy(A); if (x.isBody || tag === 'neck') mix(B, sm(-.6, -.2, n.y) * sm(.2, -.2, n.y)); mix(W, Math.max(x.neckFront, x.belly * .7, x.muzzle * sm(0, -.5, n.y))); if (tag === 'tail' && n.y > .4) c.set(.02, .02, .02); if (x.tailT > .85) c.set(.02, .02, .02); },
    bay(x) { const { c, A, B, W, mix } = x; c.copy(A); mix(B, sm(.5, .7, x.legT)); mix(W, x.blaze * 1.2); if (x.ear) mix(B, .8); },
    clyde(x) { const { c, A, B, W, mix } = x; c.copy(A); mix(B, sm(.4, .6, x.legT) * .6); mix(W, Math.max(x.blaze * 1.3, x.muzzle * .8, sm(.6, .8, x.legT), x.belly * .3)); },
    appy(x) { const { c, A, B, mix, M } = x; c.copy(A); const f = 1 / (M.R * .18), w = N.worley(x.sx * f, x.sy * f, x.sz * f); mix(B, sm(.28, .2, w.d)); if (x.tag === 'head' || x.muzzle) mix(B, .35); },
    pinto(x) { const { c, A, W, mix } = x; c.copy(A); if (x.noise(1.8) > .05) c.copy(W); mix(W, Math.max(sm(.6, .8, x.legT), x.blaze)); },
    palomino(x) { const { c, A, W, mix } = x; c.copy(A); mix(W, Math.max(x.blaze, sm(.75, .9, x.legT) * .8)); },
    dapple(x) { const { c, A, B, W, mix, M } = x; c.copy(A); const f = 1 / (M.R * .2), w = N.worley(x.sx * f, x.sy * f, x.sz * f); mix(W, sm(.25, .1, w.d) * .5 * (x.isBody ? 1 : 0)); mix(B, sm(.5, .8, x.legT) * .7); if (x.muzzle) mix(B, .5); },
    boer(x) { const { c, A, B, tag } = x; c.copy(A); if (tag === 'head' || x.ear || x.muzzle || tag === 'neck' && x.n.y > -.3) c.copy(B); if (tag === 'head') x.mix(A, x.blaze * 1.5); },
    blackface(x) { const { c, A, B, tag } = x; c.copy(A); if (tag === 'head' || x.ear || x.muzzle || tag === 'leg' && x.ud.t > .4 || tag === 'paw') c.copy(B); },
    jacob(x) { const { c, A, B, W, tag } = x; c.copy(A); if (x.noise(2.6) > .12) c.copy(B); if (tag === 'head' || x.ear) { c.copy(B); x.mix(W, x.blaze * 1.4); } }
  };
  function primateBase(x) {
    const { c, A, W, Dc, mix, tag, n, p, M } = x;
    c.copy(A); mix(Dc, Math.max(x.belly * .5, x.chest * .3));
    if (tag === 'head') mix(W, x.face * sm(.5, .78, n.z) * (p.y < M.eyeY + M.headR * .35 ? 1 : 0));
    if (x.muzzle || x.ear) c.copy(W);
    if (tag === 'paw') c.copy(W).lerp(A, .4);
    if (tag === 'crest') c.copy(Dc);
  }
  function reptileSkin(x) { const { c, W, B, mix } = x; c.copy(W); mix(B, N.hash(Math.floor(x.sx * 500 * x.ns), Math.floor(x.sy * 500 * x.ns), Math.floor(x.sz * 500 * x.ns)) > .75 ? .35 : 0); }
  function shellScutes(x, spots) {
    const { c, A, B, M } = x; const f = 1 / (M.R * .5); const w = N.worley(x.p.x * f + 3, x.p.y * f * .6, x.p.z * f);
    c.copy(A).multiplyScalar(.8 + w.id * .35);
    c.lerp(B, sm(.38, .55, w.d) * .85);
    c.lerp(_t.copy(A).multiplyScalar(1.15), sm(.3, .1, Math.abs(Math.sin(w.d * 22))) * .25);
    if (spots) c.lerp(B, sm(.16, .1, w.d));
  }
  function tagUnder(tag, n) { return tag === 'tail' ? sm(0, -.5, n.y) : 0; }
  function eyeRing(p, M) { if (!M.eyeL) return 0; const d = Math.min(p.distanceTo(M.eyeL), p.distanceTo(M.eyeR)) - M.eyeR0; return sm(M.headR * .12, M.headR * .03, d); }

  /* ---------- shared finishing: bake colours + fur attr, add shells ---------- */
  function bake(root, meshes, M, colorFn) {
    root.updateMatrixWorld(true);
    const v = new V3(), n = new V3(), out = { c: new THREE.Color(), f: 1 };
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const rel = new THREE.Matrix4();
    for (const m of meshes) {
      const g = m.geometry, pos = g.attributes.position, nor = g.attributes.normal;
      rel.multiplyMatrices(inv, m.matrixWorld);
      const cols = new Float32Array(pos.count * 3), fur = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(rel);
        n.fromBufferAttribute(nor, i).transformDirection(rel);
        colorFn(v, n, m.userData, M, out);
        cols[i * 3] = out.c.r; cols[i * 3 + 1] = out.c.g; cols[i * 3 + 2] = out.c.b; fur[i] = out.f;
      }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      g.setAttribute('furLen', new THREE.BufferAttribute(fur, 1));
    }
  }
  const _shellAttr = {};
  function addShells(meshes, Q, len, density, grav) {
    const N = Q.shells | 0;
    if (!N || len <= 0) return [];
    if (!_shellAttr[N]) { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = (i + 1) / (N + 1); _shellAttr[N] = new THREE.InstancedBufferAttribute(a, 1); }
    const mat = PS.tex.shellMat(Q, len, density, grav);
    const ident = new THREE.Matrix4();
    const shells = [];
    for (const m of meshes) {
      if (m.userData.noShell) continue;
      m.geometry.setAttribute('shellT', _shellAttr[N]);
      const s = new THREE.InstancedMesh(m.geometry, mat, N);
      for (let i = 0; i < N; i++) s.setMatrixAt(i, ident);
      s.raycast = () => { }; s.castShadow = false; s.receiveShadow = Q.shadows; s.frustumCulled = false;
      s.userData.isShell = true;
      m.add(s); shells.push(s);
    }
    return shells;
  }
  function mkMesh(geo, mat, tag, extra) {
    const m = new THREE.Mesh(geo, mat);
    m.userData = Object.assign({ tag }, extra || {});
    return m;
  }

  /* ============================================================ QUADRUPED ============================================================ */
  function buildQuad(sp, breed, Q) {
    const S = PS.data.SPECIES[sp];
    const b = Object.assign({}, S.body);
    const P = palette(breed);
    let furMul = 1, grav = .35, earType = b.earType, earSize = b.earSize, tailType = 'n';
    const seg = Q.seg;
    // ---- breed modifiers
    if (sp === 'dog') {
      if (breed.snout === 's') { b.snoutLen *= .28; b.snoutR *= 1.25; b.headR *= 1.08; }
      if (breed.snout === 'l') { b.snoutLen *= 1.35; b.snoutR *= .85; }
      if (breed.legs === 's') { b.legLen *= .45; b.bodyLen *= 1.05; }
      if (breed.legs === 'l') { b.legLen *= 1.22; }
      if (breed.build === 'k') { b.bodyR *= 1.18; b.headR *= 1.12; b.legR *= 1.25; b.bodyLen *= .92; }
      if (breed.build === 't') { b.bodyR *= .8; b.legR *= .8; b.headR *= .9; b.snoutR *= .85; }
      if (breed.build === 'g') { b.bodyLen *= 1.45; }
      earType = { p: 'prick', d: 'drop', l: 'long', s: 'semi', b: 'bat' }[breed.ears] || 'drop';
      tailType = breed.tail;
      furMul = { '0': 0, '1': .9, '2': 2, '3': 3.4, w: 1.7, c: 2.4, d: 3 }[breed.fur];
      grav = { '0': 0, '1': .2, '2': .45, '3': .6, w: .08, c: .02, d: .15 }[breed.fur];
      if (breed.size < .5) { b.headR *= 1.15; b.legLen *= .95; } // small dogs have proportionally bigger heads
    } else if (sp === 'cat') {
      earType = { n: 'prick', f: 'fold', c: 'curl', b: 'bigprick', t: 'tufted' }[breed.ears] || 'prick';
      tailType = { n: 'n', b: 'b', x: 'x', p: 'p' }[breed.tail];
      furMul = { '0': 0, '1': 1, '2': 2.2, '3': 3.4, r: .75 }[breed.fur];
      grav = { '0': 0, '1': .25, '2': .45, '3': .55, r: .02 }[breed.fur];
      if (breed.name.match(/Munchkin|Minskin|Bambino|Napoleon|Kinkalow|Skookum|Lambkin/)) b.legLen *= .55;
      if (breed.name.match(/Persian|Himalayan|Exotic|Napoleon/)) { b.snoutLen *= .35; b.headR *= 1.06; }
      if (breed.name.match(/Siamese|Oriental|Balinese|Javanese|Cornish|Peterbald|Savannah/)) { b.bodyR *= .88; b.legLen *= 1.12; b.headSq = [.9, .9, 1.12]; b.snoutLen *= 1.3; }
      if (breed.name.match(/Maine|Norwegian|Siberian|Ragdoll|Ragamuffin|British|Chartreux|Neva/)) { b.bodyR *= 1.08; b.headR *= 1.06; }
    } else {
      furMul = breed.hairless ? 0 : (breed.long ? 2.2 : 1) * (breed.rex ? .7 : 1);
      if (breed.curly) grav = .02;
      if (breed.dumbo) { earSize *= 1.35; earType = 'dumbo'; }
      if (breed.tufts) earType = b.primate ? 'tuftside' : 'tufted';
      if (sp === 'raccoon') tailType = 'bushy';
      if (b.primate) { if (breed.arm) b.arm = breed.arm; if (breed.shortTail) b.tailLen *= .22; tailType = b.monkeyTail ? 'monkey' : 'x'; if (sp === 'ape' && breed.size > 1.4) { b.bodyR *= 1.15; b.headR *= 1.1; } }
      if (b.bunny) { earType = breed.lop ? 'lop' : 'bunny'; tailType = 'pom'; }
      if (breed.lopEars) { earType = 'long'; earSize *= 1.1; }
      if (b.horseTail) tailType = 'horse';
      if (b.foxTail) tailType = 'fox';
      if (sp === 'pig') tailType = 'pigcurl';
      if (['goat', 'sheep', 'camelid'].includes(sp)) tailType = 'b';
      if (breed.stocky) { b.bodyR *= 1.15; b.legLen *= .82; b.headR *= 1.06; b.neck *= .8; }
      if (breed.bigEars) earSize *= 1.9;
      if (breed.wool) { b.wool = true; b.furLen = .045; }
      if (b.wool) { grav = .03; furMul = breed.long ? 1.6 : 1; }
      if (b.spines) grav = 0;
      if (b.scaly) furMul = 0;
      if (breed.feather) b.feather = true;
    }
    if (sp === 'squirrel' || sp === 'chinchilla') tailType = 'up';
    if (b.tailNaked) tailType = 'naked';
    const hairless = furMul === 0;
    const scaly = !!b.scaly;

    const L = b.bodyLen, R = b.bodyR, LL = b.legLen;
    const spr = b.sprawl || 0;
    const kSpr = spr ? (Math.cos(spr) + Math.cos(.2 * spr)) / 2 : 1;
    const legPhys = LL + R * .25;
    const by = kSpr * legPhys + R * .3;
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group(); bodyPivot.position.y = by; root.add(bodyPivot);
    const mat = PS.tex.baseMat(Q, { skin: hairless && !scaly, scales: scaly ? 'snake' : null, rough: scaly ? .45 : undefined });
    const meshes = [];
    const add = (parent, m) => { parent.add(m); meshes.push(m); m.castShadow = Q.shadows; m.receiveShadow = Q.shadows; return m; };

    // body
    add(bodyPivot, mkMesh(bodyGeom(L, R, Math.round(seg * 1.4), Math.round(seg * 1.1), { round: b.round, belly: b.round ? 1.02 : 1.12 }), mat, 'body'));
    // hunch: rear raised
    const zF = L / 2 - R * .72, zH = -L / 2 + R * .82;
    const hunch = (b.primate ? -((b.arm || 1) - 1) * LL * .8 : 0) + (b.hunch || 0);
    bodyPivot.rotation.x = Math.atan2(hunch, zF - zH);
    // legs
    const legs = [];
    const hipY = -R * .3;
    const legTotal = legPhys;
    const mkLeg = (front, side) => {
      const hip = new THREE.Group();
      hip.position.set(side * R * (b.round ? .5 : .58), hipY, front ? zF : zH);
      bodyPivot.add(hip);
      const extra = front ? Math.max(0, -hunch) * .9 : Math.max(0, hunch) * .9;
      const tot = (legTotal + extra) * (front ? 1 : 1.035);
      const pawR = b.hooves ? b.legR * .9 : b.legR * (b.primate && front ? 1.5 : b.bunny && !front ? 1.6 : 1.25);
      const u = tot * .5, l = tot * .5 - pawR * .55;
      const r1 = front ? b.legR * (b.primate ? 1.5 : 1.35) : b.legR * (b.bunny ? 2.6 : 1.75), r2 = b.legR;
      add(hip, mkMesh(capsule(r1, r2 * 1.05, u, Math.round(seg * .8), Math.round(seg * .35)), mat, 'leg', { t: .25 }));
      const knee = new THREE.Group(); knee.position.y = -u; hip.add(knee);
      const lower = add(knee, mkMesh(capsule(r2 * 1.05, r2 * .85, l, Math.round(seg * .7), Math.round(seg * .3)), mat, 'leg', { t: .75 }));
      const pawG = b.hooves ? new THREE.CylinderGeometry(r2 * .85, r2 * 1.05, pawR * 1.2, Math.round(seg * .6)) : sphere(pawR, Math.round(seg * .6));
      const paw = add(knee, mkMesh(pawG, mat, 'paw', { noShell: !!b.hooves }));
      paw.position.set(0, -l, b.hooves ? 0 : pawR * .35); if (!b.hooves) paw.scale.set(1, .6, 1.35);
      // rest pose
      const rest = front ? { h: 0, k: 0 } : { h: -.3, k: .55 };
      if (b.round) { rest.h = front ? -.15 : .15; }
      hip.rotation.x = rest.h - bodyPivot.rotation.x; knee.rotation.x = rest.k;
      if (spr) { hip.rotation.z = side * spr; knee.rotation.z = -side * spr * 1.2; }
      if (b.feather) lower.userData.feather = true;
      legs.push({ hip, knee, front, side, rest, base: hip.rotation.x, len: tot, sprawl: spr });
    };
    mkLeg(true, -1); mkLeg(true, 1); mkLeg(false, -1); mkLeg(false, 1);

    // neck + head
    const neckPivot = new THREE.Group();
    neckPivot.position.set(0, R * .32, L / 2 - R * .55);
    bodyPivot.add(neckPivot);
    const elev = b.neckAngle != null ? b.neckAngle : (sp === 'cat' ? .65 : sp === 'dog' ? .75 : .45);
    const theta = Math.PI / 2 - elev;
    neckPivot.rotation.x = theta - bodyPivot.rotation.x;
    const neckLen = b.neck;
    if (neckLen > .001) {
      const ng = capsule(R * .62, b.headR * .72, neckLen, Math.round(seg * 1), Math.round(seg * .4));
      ng.rotateX(Math.PI); // now from 0 up to +neckLen (wide end at base)
      add(neckPivot, mkMesh(ng, mat, 'neck'));
    }
    const headG = new THREE.Group();
    headG.position.y = neckLen + b.headR * .25;
    headG.rotation.x = -theta;
    neckPivot.add(headG);
    const hs = b.headSq || [1, 1, 1];
    const head = add(headG, mkMesh(sphere(b.headR, Math.round(seg * 1.3)), mat, 'head'));
    head.scale.set(hs[0], hs[1], hs[2]);
    // snout
    const snoutBase = new V3(0, -b.headR * .22, b.headR * hs[2] * .45);
    const snout = new THREE.Group(); snout.position.copy(snoutBase); headG.add(snout);
    const sl = Math.max(b.snoutLen, b.snoutR * .6);
    const sg = capsule(b.snoutR * 1.15, b.snoutR * .85, sl, Math.round(seg * .8), Math.round(seg * .35)); sg.rotateX(-Math.PI / 2);
    add(snout, mkMesh(sg, mat, 'snout', { t: 1 }));
    const jawPivot = new THREE.Group(); jawPivot.position.set(0, -b.snoutR * .45, 0); snout.add(jawPivot);
    const jg = capsule(b.snoutR * .8, b.snoutR * .55, sl * .9, Math.round(seg * .6), Math.round(seg * .3)); jg.rotateX(-Math.PI / 2);
    add(jawPivot, mkMesh(jg, mat, 'jaw', { noShell: true }));
    // nose
    const noseCol = b.noseCol || (breed.pal && breed.pal.nose) || '#2a2020';
    const noseMat = Q.lambert ? new THREE.MeshLambertMaterial({ color: col(noseCol) }) : new THREE.MeshStandardMaterial({ color: col(noseCol), roughness: .3 });
    const nose = new THREE.Mesh(sphere(b.snoutR * .55, 12), noseMat);
    nose.position.set(0, b.snoutR * .35, sl + b.snoutR * .7); nose.scale.set(1.15, .8, .7);
    snout.add(nose); nose.castShadow = Q.shadows;
    if (b.pigNose) { nose.geometry.dispose(); nose.geometry = new THREE.CylinderGeometry(b.snoutR * .95, b.snoutR * 1.05, b.snoutR * .35, 20); nose.geometry.rotateX(Math.PI / 2); nose.scale.set(1.1, .85, 1); nose.position.set(0, 0, sl + b.snoutR * .55);
      const nm = new THREE.MeshStandardMaterial({ color: col('#4a2a2a'), roughness: .6 }); for (const s2 of [-1, 1]) { const ns2 = new THREE.Mesh(sphere(b.snoutR * .18, 8), nm); ns2.position.set(s2 * b.snoutR * .35, 0, b.snoutR * .18); ns2.scale.z = .4; nose.add(ns2); } }
    let tongue = null;
    if (sp === 'dog' || sp === 'fox') { const tg = capsule(b.snoutR * .45, b.snoutR * .35, sl * .9, 10, 4); tg.rotateX(-Math.PI / 2); tg.scale(1, .3, 1); tongue = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: col('#e26a7a'), roughness: .35 })); tongue.position.set(0, -b.snoutR * .3, sl * .2); tongue.rotation.x = .5; tongue.visible = false; jawPivot.add(tongue); }
    // eyes
    const eyeR = b.headR * (breed.bigEyes ? 1.6 : 1) * (sp === 'cat' ? .24 : sp === 'deer' ? .17 : ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel'].includes(sp) ? .2 : .18);
    const eyeCol = (breed.pal && breed.pal.eye) || '#2a1a10';
    const eyeTex = PS.tex.eye(eyeCol, b.pupil, Q.tex >= 512 ? 256 : 128);
    const eyeMat = Q.lambert ? new THREE.MeshLambertMaterial({ map: eyeTex }) : new THREE.MeshPhysicalMaterial({ map: eyeTex, roughness: .05, clearcoat: 1, clearcoatRoughness: .02 });
    const eyes = [];
    const eyeSpread = b.primate ? .36 : ['horse', 'goat', 'sheep', 'camelid', 'rabbit', 'guineapig'].includes(sp) ? .78 : sp === 'deer' || ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel', 'possum'].includes(sp) ? .72 : sp === 'cat' ? .42 : .48;
    for (const s of [-1, 1]) {
      const dir = new V3(s * eyeSpread, .3, 1 - eyeSpread * .45).normalize();
      const e = new THREE.Mesh(sphere(eyeR, 16), eyeMat);
      e.position.set(dir.x * b.headR * hs[0] * .86, dir.y * b.headR * hs[1] * .86, dir.z * b.headR * hs[2] * .86);
      headG.add(e);
      e.lookAt(e.getWorldPosition(new V3()).add(new V3(dir.x * hs[0], dir.y * .3, dir.z).normalize())); // world==local here (root unrotated)
      eyes.push(e);
    }
    // ears
    const ears = [];
    const earMat = mat;
    const innerMat = PS.tex.baseMat(Q, { skin: true });
    for (const s of [-1, 1]) {
      const ep = new THREE.Group(); headG.add(ep);
      let e = earSize;
      const mkCone = (rad, h, tag2) => { const g = new THREE.ConeGeometry(rad, h, Math.round(seg * .6), 3); g.translate(0, h / 2, 0); return g; };
      if (['prick', 'bigprick', 'tufted', 'fold', 'curl', 'semi', 'bat'].includes(earType)) {
        if (earType === 'bigprick') e *= 1.3; if (earType === 'bat') e *= 1.25; if (earType === 'fold') e *= .7;
        ep.position.set(s * b.headR * hs[0] * .52, b.headR * hs[1] * .72, -b.headR * .05);
        const o = add(ep, mkMesh(mkCone(e * .5 * (earType === 'bat' ? 1.25 : 1), e), earMat, 'ear'));
        o.scale.z = .32;
        const inn = add(ep, mkMesh(mkCone(e * .36, e * .82), innerMat, 'earIn', { noShell: true }));
        inn.scale.z = .2; inn.position.z = e * .05; inn.position.y = e * .04;
        ep.rotation.z = -s * .32; ep.rotation.x = -.1;
        if (earType === 'fold') { ep.rotation.x = 1.25; ep.position.y *= .9; }
        if (earType === 'curl') ep.rotation.x = -.75;
        if (earType === 'semi') { ep.rotation.x = .55; ep.rotation.z = -s * .55; }
        if (earType === 'tufted') { const t = add(ep, mkMesh(mkCone(e * .08, e * .35), earMat, 'ear')); t.position.y = e * .95; }
      } else if (earType === 'drop' || earType === 'long') {
        const len = earType === 'long' ? e * 1.7 : e;
        ep.position.set(s * b.headR * hs[0] * .78, b.headR * hs[1] * .45, -b.headR * .1);
        const fg = sphere(1, Math.round(seg * .7)); fg.scale(len * .14, len * .55, len * .36); fg.translate(0, -len * .45, 0);
        add(ep, mkMesh(fg, earMat, 'ear'));
        ep.rotation.z = s * .22; ep.rotation.x = .05;
      } else if (earType === 'round' || earType === 'dumbo') {
        ep.position.set(s * b.headR * hs[0] * (earType === 'dumbo' ? .75 : .55), b.headR * hs[1] * (earType === 'dumbo' ? .45 : .7), -b.headR * .15);
        const fg = sphere(e, Math.round(seg * .7)); fg.scale(1, 1, .22); fg.translate(0, e * .85, 0);
        add(ep, mkMesh(fg, earMat, 'ear', { naked: !!b.earNaked }));
        ep.rotation.z = -s * (earType === 'dumbo' ? 1.2 : .35); ep.rotation.y = s * .35;
      } else if (earType === 'side' || earType === 'tuftside') {
        ep.position.set(s * b.headR * hs[0] * .93, b.headR * .12, -b.headR * .08);
        const fg = sphere(e, Math.round(seg * .6)); fg.scale(.32, 1.15, 1);
        add(ep, mkMesh(fg, earMat, 'ear', { noShell: true }));
        if (earType === 'tuftside') { const tg = sphere(e * 1.3, 10); tg.scale(.5, 1, .7); const t = add(ep, mkMesh(tg, earMat, 'tuft')); t.position.set(s * e * .2, e * .3, -e * .2); }
        ep.rotation.y = s * .25;
      } else if (earType === 'bunny' || earType === 'lop') {
        ep.position.set(s * b.headR * (earType === 'lop' ? .78 : .32), b.headR * (earType === 'lop' ? .55 : .78), -b.headR * .25);
        const fg = sphere(1, Math.round(seg * .7)); fg.scale(e * .2, e * .55, e * .09); fg.translate(0, e * .5, 0);
        add(ep, mkMesh(fg, earMat, 'ear'));
        const ig = sphere(1, Math.round(seg * .5)); ig.scale(e * .13, e * .45, e * .04); ig.translate(0, e * .52, e * .05);
        add(ep, mkMesh(ig, innerMat, 'earIn', { noShell: true }));
        if (earType === 'lop') { ep.rotation.z = s * 2.7; ep.rotation.x = .15; } else { ep.rotation.z = -s * .14; ep.rotation.x = -.3; }
      } else if (earType === 'petal') {
        ep.position.set(s * b.headR * .62, b.headR * .62, -b.headR * .12);
        const fg = sphere(e, Math.round(seg * .6)); fg.scale(1, .8, .25); fg.translate(0, e * .6, 0);
        add(ep, mkMesh(fg, earMat, 'ear', { naked: true }));
        ep.rotation.z = -s * 1.3; ep.rotation.y = s * .5;
      } else if (earType === 'horse' || earType === 'pig' || earType === 'banana') {
        const rad = earType === 'pig' ? e * .5 : earType === 'banana' ? e * .22 : e * .28;
        ep.position.set(s * b.headR * hs[0] * (earType === 'pig' ? .55 : .35), b.headR * hs[1] * .82, -b.headR * .25);
        const o = add(ep, mkMesh(mkCone(rad, e), earMat, 'ear')); o.scale.z = earType === 'pig' ? .22 : .45;
        const inn = add(ep, mkMesh(mkCone(rad * .7, e * .8), innerMat, 'earIn', { noShell: true })); inn.scale.z = .2; inn.position.z = rad * .12;
        if (earType === 'pig') { ep.rotation.x = .75; ep.rotation.z = -s * .55; } else { ep.rotation.z = -s * (earType === 'banana' ? .06 : .2); ep.rotation.x = -.15; }
      } else if (earType === 'goat') {
        ep.position.set(s * b.headR * hs[0] * .7, b.headR * hs[1] * .45, -b.headR * .2);
        const fg = sphere(1, Math.round(seg * .7)); fg.scale(e * .28, e * .55, e * .12); fg.translate(0, e * .5, 0);
        add(ep, mkMesh(fg, earMat, 'ear'));
        ep.rotation.z = -s * 1.5; ep.rotation.y = s * .3;
      } else if (earType === 'deer') {
        ep.position.set(s * b.headR * hs[0] * .55, b.headR * hs[1] * .65, -b.headR * .2);
        const fg = sphere(1, Math.round(seg * .7)); fg.scale(e * .28, e * .55, e * .12); fg.translate(0, e * .5, 0);
        add(ep, mkMesh(fg, earMat, 'ear'));
        ep.rotation.z = -s * 1.05; ep.rotation.y = s * .4;
      }
      ep.userData.rest = { x: ep.rotation.x, z: ep.rotation.z };
      ears.push(ep);
    }
    // antlers
    if (breed.antlers) {
      const am = Q.lambert ? new THREE.MeshLambertMaterial({ color: col('#cdb894') }) : new THREE.MeshStandardMaterial({ color: col('#cdb894'), roughness: .7 });
      for (const s of [-1, 1]) {
        const a = new THREE.Group(); a.position.set(s * b.headR * .35, b.headR * .8, -b.headR * .1); headG.add(a);
        let parent = a; const segL = b.headR * (breed.antlers > 4 ? 1.1 : .9);
        for (let i = 0; i < 4; i++) {
          const g = new THREE.CylinderGeometry(b.headR * .045 * (1 - i * .15), b.headR * .06 * (1 - i * .15), segL, 8); g.translate(0, segL / 2, 0);
          const m = new THREE.Mesh(g, am); m.castShadow = Q.shadows; parent.add(m);
          m.rotation.set(i === 0 ? -.5 : .35, 0, s * (i === 0 ? -.6 : .12));
          if (i > 0 && i <= Math.ceil(breed.antlers / 2)) {
            const tg = new THREE.CylinderGeometry(b.headR * .025, b.headR * .04, segL * .7, 6); tg.translate(0, segL * .35, 0);
            const t = new THREE.Mesh(tg, am); t.rotation.set(-.4, 0, -s * .35); m.add(t);
          }
          const nxt = new THREE.Group(); nxt.position.y = segL; m.add(nxt); parent = nxt;
        }
      }
    }
    // horns
    const hornOn = (b.horns && !breed.noHorns) || breed.horns;
    if (hornOn) {
      const hm = Q.lambert ? new THREE.MeshLambertMaterial({ color: col('#b8a68a') }) : new THREE.MeshStandardMaterial({ color: col('#b8a68a'), roughness: .55 });
      const curl = sp === 'sheep';
      for (const s2 of [-1, 1]) {
        const a = new THREE.Group(); a.position.set(s2 * b.headR * .32, b.headR * .78, -b.headR * .05); headG.add(a);
        let parent = a; const n = curl ? 7 : 5, segL = b.headR * (curl ? .32 : .38);
        for (let i = 0; i < n; i++) {
          const r0 = b.headR * (curl ? .16 : .11) * (1 - i / (n + 1)), r1 = b.headR * (curl ? .16 : .11) * (1 - (i + 1) / (n + 1));
          const g = new THREE.CylinderGeometry(r1, r0, segL * 1.05, 10); g.translate(0, segL / 2, 0);
          const m = new THREE.Mesh(g, hm); m.castShadow = Q.shadows; parent.add(m);
          if (curl) m.rotation.set(i === 0 ? -.6 : -.62, s2 * .12, s2 * (i === 0 ? -.5 : -.12)); else m.rotation.set(i === 0 ? -.45 : -.28, 0, s2 * (i === 0 ? -.25 : -.06));
          const nx = new THREE.Group(); nx.position.y = segL; m.add(nx); parent = nx;
        }
      }
    }
    if (b.beard) { const bg = new THREE.ConeGeometry(b.snoutR * .5, sl * .55, 10); bg.rotateX(Math.PI); bg.translate(0, -sl * .27, 0); const bm = add(jawPivot, mkMesh(bg, mat, 'beard')); bm.position.set(0, -b.snoutR * .3, sl * .55); }
    if (b.mane && neckLen > 0) { const mg = capsule(R * .22, b.headR * .3, neckLen * 1.05, Math.round(seg * .6), Math.round(seg * .3)); mg.rotateX(Math.PI); mg.scale(.4, 1, 1); const mm = add(neckPivot, mkMesh(mg, mat, 'mane')); mm.position.set(0, 0, -R * .42); mm.rotation.x = .06; }
    if (breed.crest && b.primate) { const cg = sphere(b.headR * .55, 12); cg.scale(.6, 1, 1.1); const cm = add(headG, mkMesh(cg, mat, 'crest')); cm.position.set(0, b.headR * .75, -b.headR * .25); }
    if (breed.mustache) { const mm2 = new THREE.MeshStandardMaterial({ color: col('#f6f6f2'), roughness: .8 }); for (const s2 of [-1, 1]) { const g = sphere(1, 8); g.scale(b.snoutR * .2, b.headR * .7, b.snoutR * .2); g.translate(0, -b.headR * .6, 0); const m = new THREE.Mesh(g, mm2); m.position.set(s2 * b.snoutR * .7, 0, sl * .8); m.rotation.z = s2 * .35; snout.add(m); } }
    let shellMesh = null;
    if (b.shell) {
      const dg = new THREE.SphereGeometry(1, Math.round(seg * 1.4), Math.round(seg * .7), 0, Math.PI * 2, 0, Math.PI / 2);
      dg.scale(R * 1.5, R * 1.25, L * .62);
      shellMesh = add(bodyPivot, mkMesh(dg, mat, 'shell', { noShell: true })); shellMesh.position.y = -R * .05;
      const pg = new THREE.CylinderGeometry(1, 1, R * .25, Math.round(seg * 1.4)); pg.scale(R * 1.45, 1, L * .6);
      const pl = add(bodyPivot, mkMesh(pg, mat, 'plastron', { noShell: true })); pl.position.y = -R * .15;
    }
    // whiskers
    if (b.whiskers && Q.preset !== 'potato') {
      const pts = [];
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const o = new V3(s * b.snoutR * .8, b.snoutR * (.1 - i * .12), sl * .75);
        pts.push(o.x, o.y, o.z, o.x + s * b.headR * 1.1, o.y + (i - 1.5) * b.headR * .18, o.z + b.headR * (.1 - i * .05));
      }
      const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const w = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0xf2efe8, transparent: true, opacity: .7 }));
      snout.add(w);
    }
    // tail
    const tail = [];
    if (tailType !== 'x' && b.tailLen > 0) {
      let nS = b.tailSegs; let tl = b.tailLen;
      if (tailType === 'b') { nS = 2; tl *= .25; }
      const base = new THREE.Group(); base.position.set(0, R * .25, -L / 2 + R * .2); bodyPivot.add(base);
      let parent = base; const sLen = tl / nS;
      const bushy = ['bushy', 'up', 'p', 'o', 'fox', 'horse', 'pom'].includes(tailType);
      for (let i = 0; i < nS; i++) {
        const t0 = i / nS, t1 = (i + 1) / nS;
        let r1 = b.tailR * (1 - t0 * .55), r2 = b.tailR * (1 - t1 * .55);
        if (tailType === 'up' || tailType === 'bushy') { r1 = b.tailR * (.7 + Math.sin(t0 * Math.PI) * .4); r2 = b.tailR * (.7 + Math.sin(t1 * Math.PI) * .4); }
        if (tailType === 'o') { r1 = b.tailR * 1.6 * (1 - t0 * .7); r2 = b.tailR * 1.6 * (1 - t1 * .7); }
        if (tailType === 'w' || tailType === 'naked' || tailType === 'monkey' || tailType === 'pigcurl') { r1 = b.tailR * (1 - t0 * .7); r2 = b.tailR * (1 - t1 * .7); }
        if (tailType === 'fox') { r1 = b.tailR * (.55 + Math.sin(t0 * Math.PI * .85) * .5); r2 = b.tailR * (.55 + Math.sin(t1 * Math.PI * .85) * .5); }
        if (tailType === 'horse') { r1 = b.tailR * (.7 + t0 * .5); r2 = b.tailR * (.7 + t1 * .5); }
        if (tailType === 'pom') { r1 = r2 = b.tailR; }
        const g = capsule(r1, r2, sLen * 1.05, Math.round(seg * .55), Math.round(seg * .2)); g.rotateX(Math.PI / 2);
        const sg2 = new THREE.Group(); parent.add(sg2);
        add(sg2, mkMesh(g, mat, 'tail', { t: (t0 + t1) / 2, naked: tailType === 'naked' && !(sp === 'possum' && t0 < .1) }));
        // rest curvature
        let rx = 0;
        switch (tailType) {
          case 'n': rx = i === 0 ? (sp === 'cat' ? -.9 : .25) : (sp === 'cat' ? .14 : .03); break;
          case 'p': rx = i === 0 ? (sp === 'cat' ? -.6 : .55) : .07; break;
          case 'c': rx = i === 0 ? 1.3 : .55; break;
          case 'b': rx = i === 0 ? .4 : 0; break;
          case 'w': rx = i === 0 ? -.75 : .05; break;
          case 'o': rx = i === 0 ? -.2 : .02; break;
          case 'up': rx = i === 0 ? 1.35 : (i < nS / 2 ? .12 : -.2); break;
          case 'bushy': rx = i === 0 ? -.3 : .02; break;
          case 'naked': rx = i === 0 ? -.35 : .04; break;
          case 'monkey': rx = i === 0 ? -.5 : (i < nS * .6 ? .05 : .22); break;
          case 'fox': rx = i === 0 ? -.55 : .05; break;
          case 'horse': rx = i === 0 ? -1.15 : -.04; break;
          case 'pigcurl': rx = i === 0 ? .9 : .95; break;
          case 'pom': rx = .5; break;
          default: rx = 0;
        }
        sg2.rotation.x = rx; sg2.userData.rest = rx;
        tail.push(sg2);
        const next = new THREE.Group(); next.position.z = -sLen; sg2.add(next); parent = next;
      }
      tail.bushy = bushy;
    }

    // dims for pattern + anim
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const eyeL = eyes[0].getWorldPosition(new V3()).applyMatrix4(inv), eyeRw = eyes[1].getWorldPosition(new V3()).applyMatrix4(inv);
    const noseW = nose.getWorldPosition(new V3()).applyMatrix4(inv);
    const M = {
      pattern: breed.pattern, C: P, seed: (breed._seed || Math.random() * 100), unit: R * 3,
      L, R, headR: b.headR, eyeY: eyeL.y, eyeL, eyeR: eyeRw, eyeR0: eyeR, noseZ: noseW.z, hooves: b.hooves, blackTip: breed.blackTip,
      nakedCol: col(sp === 'possum' ? '#e8c6c0' : (b.noseCol || '#e2b0a8')), innerEar: col(hairless ? (breed.pal.a) : '#e3aaa2'),
      earFur: b.earNaked ? 0 : .35, tailFur: tailType === 'naked' ? 0 : (tailType === 'up' || tailType === 'bushy') ? 2.6 : tailType === 'p' ? 1.9 : tailType === 'o' ? 1.1 : 1,
      mane: (furMul >= 2.5 && (sp === 'cat' || sp === 'dog')) || sp === 'reindeer' || breed.maneLong || (sp === 'monkey' && breed.long), feathering: furMul >= 2,
      D: P.d || P.c || P.a, primate: !!b.primate, wool: !!b.wool, spines: !!b.spines, sp, breed, horse: !!b.horseTail, featherLegs: !!b.feather
    };
    if (tailType === 'monkey') M.tailFur = .9; if (tailType === 'fox') M.tailFur = 2.6; if (tailType === 'horse') M.tailFur = 9; if (tailType === 'pom') M.tailFur = 2.5; if (tailType === 'pigcurl') M.tailFur = .3;
    if (P.c == null) P.c = P.a;
    bake(root, meshes, M, quadColor);
    const furLen = (b.furLen || .01) * furMul;
    let density = 1 / Math.max(.0006, Math.min(furLen * .35, b.furLen * .4));
    if (b.spines) density = 1 / .0045; if (b.wool) density = 1 / (furLen * .18);
    const shells = hairless ? [] : addShells(meshes, Q, furLen, density, grav);
    if (hairless) meshes.forEach(m => m.userData.skin = true);

    const height = by + R + b.headR;
    return {
      kind: 'quad', root, bodyPivot, neckPivot, headG, jawPivot, eyes, ears, legs, tail, meshes, shells, mat, tongue, shellMesh, primate: !!b.primate, bunny: !!b.bunny,
      rest: { by, bodyRot: bodyPivot.rotation.x, neckRot: neckPivot.rotation.x, theta },
      size: { L, R, height, legLen: LL, by }, tailType, sp
    };
  }

  /* ============================================================ BIRD ============================================================ */
  function birdColor(p, n, ud, M, out) {
    const C = M.C; const tag = ud.tag; let c;
    const so = M.seed, ns = 1 / M.unit;
    switch (tag) {
      case 'body': {
        c = _c.copy(C.body);
        const front = sm(-.1, .6, n.z) * sm(.4, -.3, n.y);
        if (C.belly) c.lerp(C.belly, front);
        if (C.chest && p.y > M.chestY) c.lerp(C.chest, front * sm(M.chestY, M.chestY + M.R * .4, p.y));
        if (C.bars && M.pattern !== 'budgie') { if (Math.sin(p.y * 80 * ns * 3) > .6) c.lerp(C.bars, front * .5); }
        if (C.neck && p.y > M.chestY + M.R * .2) c.lerp(C.neck, .7);
        break;
      }
      case 'head': {
        c = _c.copy(C.head || C.body);
        const face = sm(.3, .85, n.z);
        if (C.face) c.lerp(C.face, face * (M.pattern === 'macaw' ? sm(M.R * .05, -M.R * .05, Math.abs(p.y - M.eyeY) - M.R * .1) * 0 + face : face));
        if (M.pattern === 'macaw') c.lerp(C.face, sm(.45, .8, Math.abs(n.x)) * sm(-.2, .3, n.z) * .95);
        if (C.cheek) { const cd = Math.min(p.distanceTo(M.cheekL), p.distanceTo(M.cheekR)); c.lerp(C.cheek, sm(M.R * .22, M.R * .12, cd)); }
        if (C.bars && (M.pattern === 'budgie' || M.pattern === 'jay')) { if (n.z < .2 && Math.sin(p.y * 260 * ns) > .2) c.lerp(C.bars, .9); }
        if (M.pattern === 'finch' && Math.abs(n.x) > .5 && n.z > -.2) c.lerp(_t.set(C.cheek), .0);
        if (M.pattern === 'gouldian') c.lerp(C.face, sm(-.2, -.6, n.z + n.y));
        break;
      }
      case 'wing': {
        c = _c.copy(C.wing || C.body);
        if (C.wing2) c.lerp(C.wing2, sm(.4, .8, ud.t));
        if (C.wingPatch) c.lerp(C.wingPatch, sm(.2, .35, ud.t) * sm(.55, .4, ud.t) * .95);
        if (C.bars) { if (Math.sin(ud.t * 40) > .3) c.lerp(C.bars, .75); }
        break;
      }
      case 'tail': c = _c.copy(C.tail || C.body); if (M.pattern === 'macaw') c.lerp(C.wing2 || C.wing, sm(.5, 1, ud.t) * .8); break;
      case 'crest': c = _c.copy(C.crest || C.head || C.body); break;
      default: c = _c.copy(C.body);
    }
    const v = 1 + N.perlin(p.x * 60 * ns + so, p.y * 60 * ns, p.z * 60 * ns) * .08;
    out.c.copy(c).multiplyScalar(v);
    out.f = tag === 'head' ? .6 : tag === 'crest' ? (M.breed && M.breed.crest === 3 ? 2.5 : .4) : tag === 'wing' ? .5 : tag === 'tail' ? .3 : 1;
  }
  function buildBird(breed, Q) {
    const seg = Q.seg;
    const R = breed.size * .22;
    const C = palette(breed);
    const root = new THREE.Group();
    const mat = PS.tex.baseMat(Q, { rough: .6 });
    const meshes = [];
    const add = (parent, m) => { parent.add(m); meshes.push(m); m.castShadow = Q.shadows; return m; };
    const legH = R * .55;
    const bodyPivot = new THREE.Group(); bodyPivot.position.y = legH + R * .75; root.add(bodyPivot);
    const ground = !!PS.data.SPECIES[breed.species || 'bird'].ground;
    const bodyTilt = ground ? -.18 : -.55;
    bodyPivot.rotation.x = bodyTilt;
    const bg = sphere(1, Math.round(seg * 1.2)); bg.scale(R * .82, R * .85, R * 1.25);
    add(bodyPivot, mkMesh(bg, mat, 'body'));
    const headG = new THREE.Group(); headG.position.set(0, R * (ground ? .78 : .55), R * (ground ? .9 : .95)); bodyPivot.add(headG); headG.rotation.x = -bodyTilt;
    const hR = R * .55;
    const hg = sphere(hR, Math.round(seg * 1.1)); hg.scale(1, 1, 1.05);
    add(headG, mkMesh(hg, mat, 'head'));
    // beak
    const hooked = ['macaw', 'grey', 'cockatoo', 'conure', 'cockatiel', 'budgie', 'lovebird', 'lorikeet', 'plain'].includes(breed.pattern) && breed.size > .12;
    const beakMat = Q.lambert ? new THREE.MeshLambertMaterial({ color: col(breed.pal.beak) }) : new THREE.MeshStandardMaterial({ color: col(breed.pal.beak), roughness: .35 });
    const bl = hR * (hooked ? .75 : .7);
    const ug = new THREE.ConeGeometry(hR * (hooked ? .38 : .25), bl, 12); ug.rotateX(Math.PI / 2); ug.translate(0, 0, bl / 2);
    if (breed.duck) { ug.dispose(); const dg2 = sphere(1, 14); dg2.scale(hR * .34, hR * .1, bl * .75); dg2.translate(0, 0, bl * .6); ug.copy(dg2); }
    const upper = new THREE.Mesh(ug, beakMat); upper.position.set(0, -hR * .05, hR * .8); headG.add(upper);
    if (hooked) upper.rotation.x = .65;
    if (breed.comb) {
      const cm = new THREE.MeshStandardMaterial({ color: col(breed.pal.comb || '#d81e1e'), roughness: .5 });
      for (let i = 0; i < 4; i++) { const g = sphere(hR * (.2 - i * .025), 10); g.scale(.55, 1, 1); const m = new THREE.Mesh(g, cm); m.position.set(0, hR * (.95 - i * .05), hR * (.45 - i * .28)); headG.add(m); }
      for (const s2 of [-1, 1]) { const g = sphere(hR * .16, 10); g.scale(.5, 1.3, .8); const m = new THREE.Mesh(g, cm); m.position.set(s2 * hR * .1, -hR * .5, hR * .75); headG.add(m); }
    }
    const lg = new THREE.ConeGeometry(hR * .22, bl * .55, 10); lg.rotateX(Math.PI / 2); lg.translate(0, 0, bl * .27);
    const jawPivot = new THREE.Group(); jawPivot.position.set(0, -hR * .32, hR * .78); headG.add(jawPivot);
    jawPivot.add(new THREE.Mesh(lg, beakMat)); jawPivot.rotation.x = .3;
    // eyes
    const eyeTex = PS.tex.eye(breed.pal.eye || '#120c08', 'round', 128);
    const eyeMat = Q.lambert ? new THREE.MeshLambertMaterial({ map: eyeTex }) : new THREE.MeshPhysicalMaterial({ map: eyeTex, roughness: .05, clearcoat: 1 });
    const eyes = [];
    for (const s of [-1, 1]) {
      const dir = new V3(s * .78, .28, .55).normalize();
      const e = new THREE.Mesh(sphere(hR * .2, 14), eyeMat); e.position.copy(dir).multiplyScalar(hR * .9); headG.add(e);
      e.lookAt(e.getWorldPosition(new V3()).add(dir)); eyes.push(e);
      if (breed.pattern === 'macaw' || breed.pattern === 'grey') { /* bare face patch handled by colour */ }
    }
    // crest
    if (breed.crest === 3) { const cg = sphere(hR * .75, 14); const m = add(headG, mkMesh(cg, mat, 'crest')); m.position.set(0, hR * .7, -hR * .05); m.scale.set(1, .85, 1); }
    else if (breed.crest) {
      const n = breed.crest === 2 ? 7 : 5;
      for (let i = 0; i < n; i++) {
        const cg = sphere(1, 10); const len = hR * (breed.crest === 2 ? 1.5 : 1.1) * (1 - Math.abs(i - (n - 1) / 2) / n);
        cg.scale(hR * .09, len, hR * .14); cg.translate(0, len * .9, 0);
        const m = add(headG, mkMesh(cg, mat, 'crest'));
        m.position.set((i - (n - 1) / 2) * hR * .05, hR * .75, hR * .1); m.rotation.x = -.55 - i * .06 * (breed.crest === 2 ? 0 : 1); m.rotation.z = (i - (n - 1) / 2) * .08;
      }
    }
    // wings
    const wings = [];
    for (const s of [-1, 1]) {
      const wp = new THREE.Group(); wp.position.set(s * R * .7, R * .35, R * .25); bodyPivot.add(wp);
      const wg = sphere(1, Math.round(seg * .9)); wg.scale(R * .12, R * 1.25, R * .55); wg.translate(0, -R * 1.1, 0);
      const m = add(wp, mkMesh(wg, mat, 'wing'));
      // set t along wing via y in local
      m.userData.t = 0; m.userData.wingLen = R * 2.35;
      wp.rotation.set(1.45, 0, s * .12); wp.userData.side = s; wp.userData.mesh = m;
      wings.push(wp);
    }
    // tail
    const tailG = new THREE.Group(); tailG.position.set(0, -R * .25, -R * 1.05); bodyPivot.add(tailG);
    const longTail = ['macaw', 'cockatiel', 'lorikeet', 'conure'].includes(breed.pattern);
    const tl = R * (longTail ? 2.6 : 1.25);
    for (let i = 0; i < 5; i++) {
      const tg = sphere(1, 10); tg.scale(R * .18, R * .04, tl * .5); tg.translate(0, 0, -tl * .5);
      const m = add(tailG, mkMesh(tg, mat, 'tail', { t: .5 }));
      m.rotation.y = (i - 2) * .12; m.position.x = (i - 2) * R * .06;
    }
    tailG.rotation.x = ground && !breed.duck ? .7 : -.25;
    // legs
    const legC = col(breed.pal.legs || '#9a8a86'); const legMat = Q.lambert ? new THREE.MeshLambertMaterial({ color: legC }) : new THREE.MeshStandardMaterial({ color: legC, roughness: .6 });
    const legs = [];
    for (const s of [-1, 1]) {
      const lgp = new THREE.Group(); lgp.position.set(s * R * .3, legH + R * .1, R * .05); root.add(lgp);
      const g = new THREE.CylinderGeometry(R * .045, R * .055, legH + R * .1, 6); g.translate(0, -(legH + R * .1) / 2, 0);
      lgp.add(new THREE.Mesh(g, legMat));
      for (let k = 0; k < 4; k++) {
        const tg = new THREE.CylinderGeometry(R * .03, R * .035, R * .3, 5); tg.rotateX(Math.PI / 2); tg.translate(0, 0, R * .15);
        const t = new THREE.Mesh(tg, legMat); t.position.y = -(legH + R * .1); t.rotation.y = k === 3 ? Math.PI : (k - 1) * .45; lgp.add(t);
      }
      legs.push(lgp);
    }
    root.updateMatrixWorld(true);
    // wing 't' via local y: rebake uses ud.t; approximate per-vertex by distance from shoulder
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const eyeY = eyes[0].getWorldPosition(new V3()).applyMatrix4(inv).y;
    const cheekL = eyes[0].getWorldPosition(new V3()).applyMatrix4(inv).add(new V3(-hR * .08, -hR * .35, -hR * .15));
    const cheekR = eyes[1].getWorldPosition(new V3()).applyMatrix4(inv).add(new V3(hR * .08, -hR * .35, -hR * .15));
    const M = { C, R, unit: R * 3, seed: breed._seed || 1, pattern: breed.pattern, breed, eyeY, cheekL, cheekR, chestY: bodyPivot.position.y + R * .1 };
    // custom bake to give wings a 't'
    const wrapped = (p, n, ud, M2, out) => {
      if (ud.tag === 'wing') { const sh = ud._shoulder; ud.t = clamp(p.distanceTo(sh) / ud.wingLen, 0, 1); }
      birdColor(p, n, ud, M2, out);
    };
    wings.forEach(w => { const m = w.userData.mesh; m.userData._shoulder = w.getWorldPosition(new V3()).applyMatrix4(inv); });
    bake(root, meshes, M, wrapped);
    const shells = addShells(meshes, Q, R * (breed.fluffy ? .18 : .06), 1 / (R * (breed.fluffy ? .035 : .02)), breed.fluffy ? .1 : 0);
    return { kind: 'bird', root, bodyPivot, headG, jawPivot, eyes, wings, tailG, legs, meshes, shells, mat, ground, size: { R, height: legH + R * 2, L: R * 2.5 }, rest: { bodyRot: bodyTilt, by: bodyPivot.position.y }, sp: breed.species || 'bird' };
  }

  /* ============================================================ FISH ============================================================ */
  const FISH_SHAPES = {
    gold: { r: .2, y: 1.15, x: .72, tail: 'fan', tailS: .45, dorsal: .25, fins: .6 },
    fancy: { r: .3, y: 1.1, x: .85, tail: 'double', tailS: .8, dorsal: .35, fins: .8 },
    betta: { r: .13, y: 1.05, x: .6, tail: 'veil', tailS: 1.3, dorsal: .7, fins: 1.4 },
    guppy: { r: .12, y: 1.1, x: .55, tail: 'fanBig', tailS: .9, dorsal: .3, fins: .5 },
    tetra: { r: .14, y: 1.2, x: .5, tail: 'fork', tailS: .35, dorsal: .25, fins: .5 },
    angel: { r: .22, y: 2.0, x: .28, tail: 'fork', tailS: .4, dorsal: 1.2, fins: 1.3, tall: true },
    clown: { r: .18, y: 1.15, x: .6, tail: 'fan', tailS: .35, dorsal: .3, fins: .6 },
    koi: { r: .13, y: 1.0, x: .9, tail: 'fork', tailS: .35, dorsal: .2, fins: .5 },
    cichlid: { r: .2, y: 1.25, x: .55, tail: 'fan', tailS: .35, dorsal: .35, fins: .6 },
    discus: { r: .3, y: 1.55, x: .28, tail: 'fan', tailS: .3, dorsal: .25, fins: .6 }
  };
  function fishColor(p, n, ud, M, out) {
    const C = M.C, L = M.L, t = clamp((L / 2 - p.z) / L, 0, 1); // 0 nose .. 1 tail
    const yR = p.y / (M.H || 1);
    const so = M.seed, ns = 1 / M.unit;
    let c = _c.copy(C.a);
    const belly = sm(-.1, -.6, n.y);
    switch (M.pattern) {
      case 'solid': c.lerp(C.b, sm(.2, .8, n.y) * .25); c.lerp(C.c, belly * .6); break;
      case 'patchy': if (N.fbm(p.x * 4 * ns + so, p.y * 4 * ns, p.z * 4 * ns, 3) > .05 && n.y > -.3) c.copy(C.b); c.lerp(C.c, belly * .3); break;
      case 'tri': { const v = N.fbm(p.x * 4 * ns + so, p.y * 4 * ns, p.z * 4 * ns, 3), v2 = N.fbm(p.x * 5 * ns + 30, p.y * 5 * ns, p.z * 5 * ns, 3); if (v > .05) c.copy(C.b); if (v2 > .12) c.copy(C.c); break; }
      case 'gradient': c.lerp(C.b, sm(.4, 1, t) * .7); c.lerp(C.c, sm(.6, 1, n.y) * .3); break;
      case 'guppy': c.lerp(C.c, sm(.5, .9, t) * .5); break;
      case 'neon': c.lerp(C.b, sm(.18, .06, Math.abs(yR - .22)) * (t > .05 ? 1 : 0)); if (t > .45 && yR < .12) c.lerp(C.c, sm(.45, .55, t)); c.lerp(C.a, belly * .6); break;
      case 'angel': for (const bt of [.28, .55, .8]) c.lerp(C.b, sm(.06, .025, Math.abs(t - bt))); c.lerp(C.c, sm(.5, 1, yR) * .3); break;
      case 'clown': { let w = 0, k = 0; for (const bt of [.22, .52, .85]) { const d = Math.abs(t - bt); w = Math.max(w, sm(.075, .055, d)); k = Math.max(k, sm(.09, .075, d) * sm(.055, .065, d)); } c.lerp(C.c, k); c.lerp(C.b, w); break; }
      case 'oscar': if (N.fbm(p.x * 6 * ns + so, p.y * 6 * ns, p.z * 6 * ns, 3) > .08) c.copy(C.b); break;
      case 'discus': { const s = Math.sin(p.y * 90 * ns + Math.sin(p.z * 40 * ns) * 2); c.lerp(C.b, sm(.3, .7, s) * .8); c.lerp(C.c, sm(.8, 1, Math.abs(n.x)) * 0); break; }
      case 'tang': if (yR > -.05 && t > .2 && t < .8 && Math.abs(yR - .25 - Math.sin(t * 6) * .1) < .22) c.copy(C.b); if (t > .9) c.copy(C.c); break;
      case 'spotted': { const f = 1 / (M.unit * .08), w = N.worley(p.x * f, p.y * f, p.z * f); c.lerp(C.b, sm(.3, .2, w.d)); c.lerp(C.c, belly * .6); break; }
    }
    if (ud.tag === 'fin') { c.copy(C.fin || C.a); if (M.pattern === 'clown') c.lerp(C.c, sm(.8, 1, ud.t || 0)); if (M.pattern === 'tang' && ud.tail) c.copy(C.c); if (M.pattern === 'guppy') c.lerp(C.c, .3); }
    out.c.copy(c).multiplyScalar(1 + N.perlin(p.x * 50 * ns, p.y * 50 * ns, p.z * 50 * ns) * .06);
    out.f = 0;
  }
  function buildFish(breed, Q) {
    const seg = Q.seg;
    const sh = FISH_SHAPES[breed.shape] || FISH_SHAPES.gold;
    const L = breed.size, R = L * sh.r;
    const C = palette(breed);
    const root = new THREE.Group();
    const u = { uPhase: { value: 0 }, uAmp: { value: L * .08 }, uK: { value: 6 / L }, uLenW: { value: L } };
    const bodyMat = PS.tex.waveMat(PS.tex.baseMat(Q, { scales: 'fish', rough: .32, metal: .15 }), u, 'fish');
    const finMat = PS.tex.waveMat(Q.lambert ? new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .78, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: .78, side: THREE.DoubleSide, roughness: .4 }), u, 'fish');
    const meshes = [];
    // body profile
    const pts = [], rings = Math.round(seg * 1.2);
    for (let i = 0; i <= rings; i++) {
      const t = i / rings; let r = R * Math.pow(Math.sin(Math.PI * Math.pow(t, .75)), .8);
      if (t < .18) r = Math.max(r, R * .28 * (t / .18)); // caudal peduncle
      pts.push(new THREE.Vector2(Math.max(1e-4, r), -L / 2 + t * L * .82));
    }
    const g = new THREE.LatheGeometry(pts, Math.round(seg * 1.2)); g.rotateX(Math.PI / 2);
    g.scale(sh.x, sh.y, 1); g.translate(0, 0, L * .09); g.computeVertexNormals();
    const body = mkMesh(g, bodyMat, 'body'); root.add(body); meshes.push(body);
    // fins as shapes in fish-local coordinates (plane x=0 → rotate)
    const finGeo = (shape, rotY, tx, ty, tz, splay) => { const fg = new THREE.ShapeGeometry(shape, 12); fg.rotateY(-rotY); if (splay) fg.rotateY(splay); fg.translate(tx, ty, tz); return fg; };
    const addFin = (geo, extra) => { const m = mkMesh(geo, finMat, 'fin', extra); root.add(m); meshes.push(m); return m; };
    const tz = -L / 2 + L * .1;
    const ts = L * sh.tailS;
    const tailShape = new THREE.Shape();
    if (sh.tail === 'fork') { tailShape.moveTo(0, 0); tailShape.quadraticCurveTo(-ts * .5, ts * .35, -ts, ts * .7); tailShape.lineTo(-ts * .65, 0); tailShape.lineTo(-ts, -ts * .7); tailShape.quadraticCurveTo(-ts * .5, -ts * .35, 0, 0); }
    else if (sh.tail === 'veil') { tailShape.moveTo(0, 0); tailShape.bezierCurveTo(-ts * .3, ts * .9, -ts * 1.1, ts * .8, -ts, -ts * .1); tailShape.bezierCurveTo(-ts * .9, -ts * .9, -ts * .3, -ts * .8, 0, 0); }
    else { tailShape.moveTo(0, 0); tailShape.quadraticCurveTo(-ts * .4, ts * .55, -ts, ts * .55); tailShape.quadraticCurveTo(-ts * .8, 0, -ts, -ts * .55); tailShape.quadraticCurveTo(-ts * .4, -ts * .55, 0, 0); }
    // shape is in XY; rotate so X→-Z (back): rotateY(+PI/2) maps x→ -z
    if (sh.tail === 'double') { addFin(finGeo(tailShape, Math.PI / 2, 0, 0, tz, .35), { tail: true, t: 1 }); addFin(finGeo(tailShape, Math.PI / 2, 0, 0, tz, -.35), { tail: true, t: 1 }); }
    else addFin(finGeo(tailShape, Math.PI / 2, 0, 0, tz), { tail: true, t: 1 });
    // dorsal
    const dS = L * sh.dorsal, ds = new THREE.Shape();
    ds.moveTo(L * .15, 0); ds.quadraticCurveTo(L * .05, dS * 1.1, -L * .2, dS * (sh.tall ? 1.2 : .8)); ds.quadraticCurveTo(-L * .15, dS * .3, -L * .25, 0); ds.lineTo(L * .15, 0);
    addFin(finGeo(ds, Math.PI / 2, 0, R * sh.y * .85, 0), { t: .5 });
    // anal/ventral
    const as = new THREE.Shape(); const aS = L * sh.fins * .35;
    as.moveTo(-L * .05, 0); as.quadraticCurveTo(-L * .12, -aS * (sh.tall ? 1.6 : 1), -L * .3, -aS * (sh.tall ? 1.8 : 1.1)); as.quadraticCurveTo(-L * .22, -aS * .2, -L * .3, 0); as.lineTo(-L * .05, 0);
    addFin(finGeo(as, Math.PI / 2, 0, -R * sh.y * .75, 0), { t: .5 });
    // pectorals
    const pecs = [];
    for (const s of [-1, 1]) {
      const ps = new THREE.Shape(); const pS = L * .12 * sh.fins;
      ps.moveTo(0, 0); ps.quadraticCurveTo(-pS * .5, pS * .6, -pS * 1.2, pS * .2); ps.quadraticCurveTo(-pS * .6, -pS * .2, 0, 0);
      const pg = new THREE.ShapeGeometry(ps, 8); pg.rotateY(-Math.PI / 2);
      const m = mkMesh(pg, finMat, 'fin', { t: .3 }); m.position.set(s * R * sh.x * .9, -R * .2, L * .18); m.rotation.y = s * .5; root.add(m); meshes.push(m); pecs.push(m);
    }
    // eyes
    const eyeTex = PS.tex.eye(breed.shape === 'tetra' ? '#c8d0d8' : '#c9b04a', 'round', 128);
    const eyeMat = Q.lambert ? new THREE.MeshLambertMaterial({ map: eyeTex }) : new THREE.MeshPhysicalMaterial({ map: eyeTex, roughness: .05, clearcoat: 1 });
    const eyes = [];
    for (const s of [-1, 1]) {
      const ez = L * .27, et = (ez - L * .09 + L / 2) / (L * .82), er = R * Math.pow(Math.sin(Math.PI * Math.pow(et, .75)), .8);
      const e = new THREE.Mesh(sphere(R * .2, 12), eyeMat);
      e.position.set(s * er * sh.x * .86, er * sh.y * .3, ez); root.add(e);
      e.lookAt(e.position.clone().add(new V3(s, .1, .4))); eyes.push(e);
    }
    root.updateMatrixWorld(true);
    const M = { C, L, H: R * sh.y, unit: L, seed: breed._seed || 1, pattern: breed.pattern };
    bake(root, meshes, M, fishColor);
    meshes.forEach(m => { m.castShadow = false; });
    return { kind: 'fish', root, meshes, shells: [], mat: bodyMat, eyes, pecs, u, size: { L, R, height: R * 2 }, sp: 'fish' };
  }

  /* ============================================================ SNAKE ============================================================ */
  function snakeColor(p, n, ud, M, out) {
    const C = M.C, t = clamp(-p.z / M.L, 0, 1); // 0 head .. 1 tail
    const ns = 1 / M.unit, so = M.seed;
    let c = _c.copy(C.a);
    const dorsal = sm(-.2, .5, n.y), belly = sm(-.4, -.75, n.y);
    const u = (t * M.L / (M.r * 7)) % 1;
    switch (M.pattern) {
      case 'saddles': { const d = Math.abs(u - .5); if (d < .22 && n.y > -.35) c.copy(C.b); if (d > .18 && d < .25 && n.y > -.3) c.copy(C.c); break; }
      case 'ball': { const v = N.fbm(p.x * 8 * ns + so, p.y * 8 * ns, p.z * 8 * ns, 3); if (v > .02) c.copy(C.b); if (Math.abs(v - .02) < .025) c.copy(C.c); break; }
      case 'bands': c.copy(u < .55 ? C.a : C.b); break;
      case 'milk': c.copy(u < .45 ? C.a : u < .55 ? C.b : u < .75 ? C.c : u < .85 ? C.b : C.a); break;
      case 'stripes': if (Math.abs(p.x) < M.r * .2 && n.y > .4) c.copy(C.b); if (Math.abs(n.y) < .2) c.lerp(C.b, .8); break;
      case 'blotch': { const f = 1 / (M.r * 3), w = N.worley(p.x * f + so, p.y * f, p.z * f); if (w.d < .35 && n.y > -.3) c.copy(C.b); if (w.d < .2 && n.y > -.3) c.copy(C.c); break; }
      case 'dots': { const f = 1 / (M.r * 2.5), w = N.worley(p.x * f + so, p.y * f, p.z * f); if (w.d < .18 && n.y > .3 && w.id > .5) c.copy(C.b); c.lerp(C.c, dorsal * .2); break; }
    }
    if (C.belly) c.lerp(C.belly, belly);
    if (ud.tag === 'head') { c.copy(C.a); if (M.pattern === 'milk' || M.pattern === 'bands') c.copy(C.b); if (C.belly) c.lerp(C.belly, sm(-.3, -.8, n.y)); }
    out.c.copy(c).multiplyScalar(1 + N.perlin(p.x * 80 * ns, p.y * 80 * ns, p.z * 80 * ns) * .07);
    out.f = 0;
  }
  function buildSnake(breed, Q) {
    const seg = Q.seg;
    const L = Math.min(breed.size, 1.7), r = breed.size * .014 * (breed.thick || 1) * (breed.thin || 1) * (breed.size > 1.7 ? .8 : 1);
    const C = palette(breed);
    const root = new THREE.Group();
    const u = { uPhase: { value: 0 }, uAmp: { value: r * 4 }, uK: { value: Math.PI * 2 / (L * .28) }, uLenW: { value: L } };
    const mat = PS.tex.waveMat(PS.tex.baseMat(Q, { scales: 'snake', rough: .35, metal: .05 }), u, 'snake');
    const pts = [], rings = Math.round(seg * 4);
    for (let i = 0; i <= rings; i++) {
      const t = i / rings; // 0 tail tip .. 1 neck
      let rr = r * (t < .3 ? Math.pow(t / .3, .6) : 1) * (t > .92 ? (1 - (t - .92) * 2.5) : 1);
      pts.push(new THREE.Vector2(Math.max(1e-4, rr), -L + t * L));
    }
    const g = new THREE.LatheGeometry(pts, Math.round(seg * .9)); g.rotateX(Math.PI / 2); g.computeVertexNormals();
    g.scale(1, .8, 1); g.translate(0, r * .8, 0); g.computeVertexNormals();
    const body = mkMesh(g, mat, 'body'); root.add(body);
    body.castShadow = Q.shadows;
    if (Q.shadows) { const dm = PS.tex.waveMat(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), u, 'snake'); body.customDepthMaterial = dm; }
    // head
    const headG = new THREE.Group(); headG.position.set(0, r * .8, 0); root.add(headG);
    const hMat = PS.tex.baseMat(Q, { scales: 'snake', rough: .35 });
    const hg = sphere(1, Math.round(seg)); hg.scale(r * 1.25, r * .75, r * 2); hg.translate(0, 0, r * 1.3);
    const head = mkMesh(hg, hMat, 'head'); headG.add(head); head.castShadow = Q.shadows;
    const eyeTex = PS.tex.eye(breed.pal.eye || '#c8902a', breed.name.match(/Python|Boa/) ? 'slit' : 'round', 128);
    const eyeMat = Q.lambert ? new THREE.MeshLambertMaterial({ map: eyeTex }) : new THREE.MeshPhysicalMaterial({ map: eyeTex, roughness: .03, clearcoat: 1 });
    const eyes = [];
    for (const s of [-1, 1]) { const e = new THREE.Mesh(sphere(r * .28, 10), eyeMat); e.position.set(s * r * 1.05, r * .3, r * 2.1); e.lookAt(e.position.clone().add(new V3(s, .2, .5))); headG.add(e); eyes.push(e); }
    // tongue
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, r * 2.2, 0, 0, r * 2.2, -r * .4, 0, r * 3, 0, 0, r * 2.2, r * .4, 0, r * 3], 3));
    const tongue = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: 0xc0182a }));
    tongue.position.set(0, -r * .2, r * 3.1); headG.add(tongue); tongue.visible = false;
    root.updateMatrixWorld(true);
    const M = { C, L, r, unit: L * .2, seed: breed._seed || 1, pattern: breed.pattern };
    bake(root, [body, head], M, snakeColor);
    return { kind: 'snake', root, headG, eyes, tongue, meshes: [body, head], shells: [], mat, u, size: { L, R: r, height: r * 2 }, sp: 'snake' };
  }

  function build(sp, breed, Q) {
    const S = PS.data.SPECIES[sp];
    let m;
    if (S.plan === 'bird') m = buildBird(breed, Q);
    else if (S.plan === 'fish') m = buildFish(breed, Q);
    else if (S.plan === 'snake') m = buildSnake(breed, Q);
    else m = buildQuad(sp, breed, Q);
    m.root.traverse(o => { if (o.isMesh && !o.userData.isShell) o.userData.pickable = true; });
    return m;
  }
  function dispose(model) {
    const mats = new Set();
    model.root.traverse(o => {
      if (o.isMesh || o.isLine || o.isLineSegments) {
        if (!o.userData.isShell && o.geometry) o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m && mats.add(m));
      }
    });
    mats.forEach(m => m.dispose());
  }
  return { build, dispose, capsule, sphere };
})();
