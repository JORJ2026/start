/* KEPT — turns a breed record into model parameters (sizes in metres). */
window.K = window.K || {};
(function (K) {
  'use strict';
  const U = K.util;
  const P = (K.params = {});
  const FLAT_CATS = ['Persian', 'Himalayan', 'Exotic Shorthair', 'Minuet', 'British Longhair'];

  function base() {
    return {
      plan: 'quad', height: 0.25, bodyLen: 1.35, girth: 1, chest: 1, chestDepth: 1, legLen: 0.55, legThick: 1, neckLen: 0.35, neckThick: 1, neckAngle: 0.8,
      headSize: 0.56, headW: 1, snoutLen: 0.55, snoutW: 1, snoutH: 1, earType: 'point', earSize: 1, earSpread: 1, tailType: 'normal', tailLen: 1.1, tailThick: 1, tailFur: 1,
      furLen: 0.008, furCurl: 0, furGravity: 0.35, furScale: 1, hairless: false, tipColor: null, tipAmt: 0, eye: '#c9a227', eye2: null, pupil: 'slit', eyeSize: 1, eyeLateral: 0.3,
      shine: '#9dff6a', nose: '#c88a8a', pad: '#3a2a28', whiskers: false, incisors: false, antlers: 0, tusks: false, tufts: false, tailRings: false, tailTip: null, hooves: false,
      nakedTail: false, nakedEars: false, speed: 1, earLow: false, beard: false
    };
  }

  P.build = function (breed) {
    const sp = K.data.speciesById[breed.species];
    const seed = U.hash(breed.id);
    const r = U.rng(seed);
    let p = base();
    p.plan = sp.plan;
    p.shine = sp.shine;
    const look = { pattern: breed.pattern || 'solid', c0: breed.colors[0], c1: breed.colors[1] || breed.colors[0], c2: breed.colors[2] || null, seed, flags: breed.flags || {} };
    p.look = look;
    const f = breed.flags || {};

    if (breed.species === 'cat') cat(p, breed);
    else if (breed.species === 'dog') dog(p, breed);
    else if (sp.plan === 'quad') other(p, breed, f, r);
    else if (sp.plan === 'bird') bird(p, breed, f);
    else if (sp.plan === 'fish') fish(p, breed, f);
    else if (sp.plan === 'snake') snake(p, breed, f);

    if (f.albino) { p.eye = '#c8283a'; p.pupil = p.pupil === 'slit' ? 'slit' : 'round'; p.nose = '#e8a0a0'; p.shine = '#ff3a3a'; }
    look.hairless = p.hairless;
    look.whiskers = p.whiskers;
    look.longCoat = p.furLen > 0.025;
    p.seed = seed;
    return p;
  };

  function cat(p, b) {
    p.height = 0.25; p.whiskers = true; p.pupil = 'slit'; p.speed = 1;
    const bd = { c: { bodyLen: 1.2, girth: 1.25, legLen: 0.5, headSize: 0.62, snoutLen: 0.42, legThick: 1.2 }, f: { bodyLen: 1.5, girth: 0.82, legLen: 0.62, headSize: 0.52, snoutLen: 0.68, legThick: 0.82, headW: 0.9 },
      m: {}, L: { height: 0.32, bodyLen: 1.5, girth: 1.1, headSize: 0.55, legThick: 1.25 }, d: { legLen: 0.3, bodyLen: 1.45 }, t: { height: 0.18, bodyLen: 1.25 } }[b.build] || {};
    Object.assign(p, bd);
    if (FLAT_CATS.indexOf(b.name) >= 0) { p.snoutLen = 0.22; p.headW = 1.1; p.headSize += 0.04; }
    if (b.name === 'Savannah' || b.name === 'Chausie' || b.name === 'Serengeti') { p.legLen = 0.66; p.height = 0.34; }
    if (b.name === 'Maine Coon') { p.height = 0.36; p.bodyLen = 1.6; }
    const coat = { h: 0, s: 0.006, m: 0.016, l: 0.032, c: 0.011, w: 0.01 }[b.coat];
    p.furLen = coat == null ? 0.006 : coat;
    p.hairless = b.coat === 'h';
    if (b.coat === 'c') { p.furCurl = 1; p.furGravity = 0.1; }
    if (b.coat === 'w') { p.furCurl = 0.6; p.furGravity = 0; }
    if (b.coat === 'l') p.furGravity = 0.55;
    p.earType = { p: 'point', f: 'fold', c: 'curl', b: 'point', s: 'point', t: 'point' }[b.ears] || 'point';
    p.earSize = { p: 1, f: 0.75, c: 1, b: 1.35, s: 0.72, t: 1.1 }[b.ears] || 1;
    p.tufts = b.ears === 't';
    p.tailType = { n: 'normal', b: 'bob', r: 'none', p: 'plume', s: 'normal' }[b.tail] || 'normal';
    p.tailLen = { n: 1.1, b: 0.22, r: 0, p: 1.15, s: 0.55 }[b.tail];
    if (b.tail === 'p') { p.tailFur = 2.2; p.tailThick = 1.2; }
    if (b.eye === 'odd') { p.eye = '#5aa3e6'; p.eye2 = '#c9a227'; } else p.eye = b.eye;
    const dark = U.hex2rgb(b.colors[0]).reduce((a, v) => a + v, 0) < 200;
    p.nose = p.hairless ? '#c88a80' : dark ? '#1c1818' : b.pattern === 'point' || b.pattern === 'pointMitts' ? '#4a3430' : '#c47a78';
    p.pad = dark ? '#1c1818' : '#c8888a';
    if (b.pattern === 'smoke') { p.tipColor = b.colors[1]; p.tipAmt = 0.7; }
    if (b.pattern === 'ticked') { p.tipColor = b.colors[1]; p.tipAmt = 0.4; }
    p.shine = '#9dff6a';
  }

  function dog(p, b) {
    p.pupil = 'round'; p.eye = '#5a3418'; p.nose = '#141212'; p.pad = '#141212'; p.shine = '#7fd8ff';
    p.height = { T: 0.22, S: 0.32, M: 0.5, L: 0.62, G: 0.8 }[b.size] || 0.5;
    p.neckLen = 0.42; p.neckAngle = 0.72; p.headSize = 0.5; p.eyeSize = 0.85; p.speed = 1.2;
    const bd = { s: { bodyLen: 1.15, girth: 0.95, legLen: 0.55 }, l: { bodyLen: 1.1, girth: 0.68, legLen: 0.66, chestDepth: 1.3, legThick: 0.7, headSize: 0.42 },
      h: { bodyLen: 1.15, girth: 1.35, legLen: 0.5, legThick: 1.45, headSize: 0.6, chest: 1.15, neckThick: 1.3 }, d: { legLen: 0.28, bodyLen: 1.7, legThick: 1.1 },
      a: { bodyLen: 1.1, girth: 0.92, legLen: 0.58 } }[b.build] || {};
    Object.assign(p, bd);
    p.snoutLen = { s: 0.28, m: 0.85, l: 1.25 }[b.snout] || 0.85;
    if (b.snout === 's') { p.snoutW = 1.25; p.snoutH = 1.1; p.headW = 1.15; }
    if (b.snout === 'l') { p.snoutW = 0.8; p.snoutH = 0.9; }
    if (b.name === 'Bull Terrier') { p.snoutH = 1.4; p.snoutLen = 1.3; }
    if (b.build === 'l' && b.snout === 'l') { p.snoutLen = 1.45; p.headSize = 0.4; }
    const coat = { s: 0.006, m: 0.02, l: 0.045, c: 0.028, w: 0.02, d: 0.035, h: 0, k: 0.075 }[b.coat];
    p.furLen = coat == null ? 0.01 : coat;
    p.hairless = b.coat === 'h';
    if (b.coat === 'l') p.furGravity = 0.75;
    if (b.coat === 'c') { p.furCurl = 1; p.furGravity = 0.15; p.furScale = 0.8; }
    if (b.coat === 'w') { p.furCurl = 0.6; p.furGravity = 0.05; p.beard = true; }
    if (b.coat === 'd') { p.furGravity = 0.2; p.furScale = 1.3; }
    if (b.coat === 'k') { p.furCurl = 0.4; p.furGravity = 1; p.furScale = 0.18; }
    p.earType = { e: 'point', f: 'flop', r: 'rose', b: 'button', l: 'flop', k: 'point', s: 'point' }[b.ears] || 'flop';
    p.earSize = { e: 0.95, f: 1, r: 0.8, b: 0.85, l: 1.7, k: 1.4, s: 0.55 }[b.ears] || 1;
    if (b.ears === 'l') p.earLow = true;
    p.tailType = { n: 'dogtail', c: 'curl', b: 'bob', l: 'dogtail', o: 'otter' }[b.tail] || 'dogtail';
    p.tailLen = { n: 0.95, c: 0.75, b: 0.12, l: 1.0, o: 0.9 }[b.tail];
    if (b.tail === 'l') p.tailFur = 2.5;
    if (b.tail === 'o') p.tailThick = 1.7;
    if (/Husky|Malamute/.test(b.name)) { p.eye = '#6ab8f0'; }
    if (/Weimaraner|Vizsla|Rhodesian/.test(b.name)) p.eye = '#b8903a';
    if (b.pattern === 'merle' && b.name.indexOf('Australian') >= 0) { p.eye = '#6ab8f0'; p.eye2 = '#5a3418'; }
    if (/Weimaraner|Vizsla|Chocolate|Irish Setter|Pointer|Springer|Brittany|Kooiker/.test(b.name)) p.nose = '#6a3a2a';
    if (b.pattern === 'sable') { p.tipColor = b.colors[1]; p.tipAmt = 0.6; }
    if (b.name === 'Chinese Crested') p.furLen = 0;
  }

  function other(p, b, f, r) {
    const s = b.species;
    p.pupil = 'round'; p.eye = '#120c08'; p.nose = '#1a1414'; p.pad = '#2a2220';
    const T = {
      raccoon: { height: 0.3, bodyLen: 1.55, girth: 1.15, legLen: 0.45, legThick: 1.2, neckLen: 0.25, neckAngle: 1.0, headSize: 0.62, headW: 1.2, snoutLen: 0.78, snoutW: 0.65, earType: 'round', earSize: 0.85, tailType: 'bushy', tailLen: 1.15, tailThick: 1.5, tailFur: 1.6, furLen: 0.035, furGravity: 0.3, tailRings: true, whiskers: true, speed: 0.8 },
      weasel: { height: 0.1, bodyLen: 3.2, girth: 0.95, legLen: 0.34, legThick: 0.9, neckLen: 0.5, neckAngle: 1.0, headSize: 0.62, snoutLen: 0.6, earType: 'round', earSize: 0.6, tailType: 'thin', tailLen: 1.8, tailThick: 0.8, furLen: 0.01, whiskers: true, speed: 1.3 },
      possum: { height: 0.2, bodyLen: 1.7, girth: 1.1, legLen: 0.38, neckLen: 0.2, neckAngle: 1.1, headSize: 0.7, snoutLen: 1.55, snoutW: 0.5, snoutH: 0.8, earType: 'round', earSize: 0.85, nakedEars: true, tailType: 'naked', tailLen: 1.6, tailThick: 0.8, nakedTail: true, furLen: 0.03, furGravity: 0.3, tipColor: '#f2efe8', tipAmt: 0.55, whiskers: true, nose: '#e8a0a8', speed: 0.6 },
      deer: { height: 0.9, bodyLen: 1.15, girth: 0.8, chestDepth: 1.15, legLen: 0.62, legThick: 0.5, neckLen: 0.62, neckAngle: 0.35, neckThick: 0.85, headSize: 0.42, snoutLen: 1.45, snoutW: 0.72, earType: 'deer', earSize: 1.6, tailType: 'deer', tailLen: 0.18, tailThick: 1.4, furLen: 0.008, pupil: 'horiz', eyeLateral: 1.0, eyeSize: 1.35, hooves: true, speed: 1.1 },
      squirrel: { height: 0.1, bodyLen: 1.6, girth: 1.0, legLen: 0.42, neckLen: 0.2, neckAngle: 0.9, headSize: 0.75, snoutLen: 0.5, earType: 'point', earSize: 0.7, tailType: 'plume', tailLen: 2.0, tailThick: 1.6, tailFur: 3, furLen: 0.012, eye: '#0a0808', eyeSize: 1.3, eyeLateral: 0.8, whiskers: true, incisors: true, speed: 1.4 },
      mouse: { height: 0.05, bodyLen: 1.9, girth: 1.0, legLen: 0.3, neckLen: 0.15, neckAngle: 1.2, headSize: 0.8, snoutLen: 0.9, snoutW: 0.6, earType: 'round', earSize: 1.45, tailType: 'naked', tailLen: 2.3, tailThick: 0.45, nakedTail: true, furLen: 0.004, eye: '#050404', pupil: 'black', eyeSize: 1.2, eyeLateral: 0.9, whiskers: true, incisors: true, nose: '#e8a0a0', speed: 1.3 },
      rat: { height: 0.075, bodyLen: 2.1, girth: 1.05, legLen: 0.3, neckLen: 0.18, neckAngle: 1.2, headSize: 0.7, snoutLen: 1.0, snoutW: 0.65, earType: 'round', earSize: 0.9, tailType: 'naked', tailLen: 2.0, tailThick: 0.55, nakedTail: true, furLen: 0.006, eye: '#050404', pupil: 'black', eyeLateral: 0.9, whiskers: true, incisors: true, nose: '#e8a0a0', speed: 1 },
      hamster: { height: 0.065, bodyLen: 1.25, girth: 1.45, legLen: 0.2, neckLen: 0.1, neckAngle: 1.3, headSize: 0.85, snoutLen: 0.45, earType: 'round', earSize: 0.6, tailType: 'bob', tailLen: 0.1, furLen: 0.009, eye: '#050404', pupil: 'black', eyeSize: 1.2, eyeLateral: 0.8, whiskers: true, incisors: true, nose: '#e8a0a0', speed: 0.8 },
      chinchilla: { height: 0.12, bodyLen: 1.3, girth: 1.35, legLen: 0.32, neckLen: 0.1, neckAngle: 1.2, headSize: 0.85, snoutLen: 0.4, earType: 'round', earSize: 1.5, nakedEars: true, tailType: 'bushy', tailLen: 1.3, tailThick: 1.2, tailFur: 2.2, furLen: 0.022, furScale: 1.6, eye: '#050404', pupil: 'black', eyeSize: 1.3, eyeLateral: 0.8, whiskers: true, incisors: true, speed: 1.1 }
    }[s] || NEWT[s];
    Object.assign(p, T);
    const look = p.look;
    if (s === 'raccoon') { p.tipColor = '#e8e4de'; p.tipAmt = 0.35; if (f.scale) p.height *= f.scale; if (f.short) p.furLen = 0.018; p.pad = '#141212'; }
    if (s === 'weasel') {
      const k = f.kind || 'ferret';
      p.height = { ferret: 0.11, least: 0.055, long: 0.075, mink: 0.1 }[k];
      if (k === 'ferret') { p.tipColor = look.c1; p.tipAmt = look.pattern === 'ferret' ? 0.6 : 0; p.tailType = 'bushy'; p.tailLen = 1.2; p.tailFur = 1.6; p.furLen = 0.014; }
      if (look.pattern === 'stoat' || f.ermine) p.tailTip = '#141212';
      if (k === 'mink') { p.furLen = 0.012; p.tailType = 'bushy'; }
      p.shine = '#ff8a5a'; p.nose = k === 'ferret' ? '#e8a0a0' : '#2a1e1a';
    }
    if (s === 'possum') {
      if (f.brush) { p.snoutLen = 0.8; p.earType = 'point'; p.earSize = 1.2; p.nakedEars = false; p.tailType = 'bushy'; p.nakedTail = false; p.tailFur = 1.8; p.tipAmt = 0.2; p.nose = '#3a2a2a'; if (f.ringtail) { p.tailTip = '#f4f0ea'; p.tailType = 'thin'; p.tailFur = 1; } }
      if (f.glider) { p.height = 0.07; p.snoutLen = 0.5; p.eyeSize = 1.8; p.earType = 'round'; p.earSize = 1.2; p.tailType = 'bushy'; p.nakedTail = false; p.tailFur = 1.8; p.tipAmt = 0; p.headSize = 0.8; p.nose = '#e8a0a0'; }
      p.eye = '#0a0606'; p.pupil = 'black';
    }
    if (s === 'deer') {
      if (f.small) { p.height = 0.5; p.antlers = f.antlers ? 2 : 0; }
      if (f.big) p.height = 1.2;
      if (f.fawn) { p.height = 0.55; p.legLen = 0.68; p.headSize = 0.5; }
      if (f.reindeer) { p.furLen = 0.025; p.tipColor = '#e8e4dc'; p.tipAmt = 0.4; }
      if (f.mule) p.earSize = 2.0;
      p.antlers = f.antlers || 0; p.palm = !!f.palm; p.tusks = !!f.tusks;
      p.nose = '#141010'; p.pad = '#141010'; p.shine = '#f4f0c8';
    }
    if (s === 'squirrel') {
      if (f.tufts) p.tufts = true;
      if (f.big) p.height = 0.13;
      if (f.small) { p.height = 0.07; p.eyeSize = 1.7; }
      if (f.chip) { p.height = 0.07; p.tailType = 'bushy'; p.tailLen = 1.1; p.tailFur = 1.5; }
      if (f.prairie) { p.height = 0.12; p.tailType = 'bushy'; p.tailLen = 0.35; p.earSize = 0.35; p.earType = 'round'; p.girth = 1.25; }
      p.tipColor = U.shade(look.c0, 0.5); p.tipAmt = 0.3;
    }
    if (s === 'mouse' || s === 'rat') {
      if (f.long) { p.furLen = 0.014; p.furGravity = 0.5; }
      if (f.curl) { p.furCurl = 1; p.furLen = 0.008; }
      if (f.hairless) { p.furLen = 0; p.hairless = true; }
      if (f.dumbo) { p.earSize = 1.35; p.earLow = true; }
      if (f.wild) { p.tipColor = '#c8b8a0'; p.tipAmt = 0.25; }
    }
    if (s === 'hamster') {
      if (f.long) { p.furLen = 0.025; p.furGravity = 0.55; }
      if (f.dwarf) { p.height *= typeof f.dwarf === 'number' && f.dwarf < 1 ? 0.6 : 0.75; }
      if (f.slim) { p.bodyLen = 1.7; p.girth = 1.1; p.tailLen = 0.4; p.tailType = 'thin'; }
      if (f.big) { p.height = 0.11; }
    }
    if (s === 'chinchilla') { p.tipColor = U.shade(look.c0, -0.45); p.tipAmt = look.pattern === 'chinchilla' ? 0.55 : 0; }
    if (NEWT[s]) newSpecies(p, b, f, s);
    // tiny animals are scaled up a little so they read in first person
    const vis = { mouse: 1.6, rat: 1.3, hamster: 1.45, weasel: 1.15, guineapig: 1.5, hedgehog: 1.6 }[s] || (p.height < 0.15 ? 1.4 : 1);
    p.height *= vis; p.vis = vis;
  }


  /* ---------- expansion 2 species ---------- */
  const PRIMATE = { height: 0.45, bodyLen: 1.25, girth: 1.1, legLen: 0.62, legThick: 1.05, neckLen: 0.28, neckAngle: 0.55, headSize: 0.62, headW: 1.12, snoutLen: 0.32, snoutW: 1.1, snoutH: 1.0, earType: 'round', earSize: 0.9, earSpread: 1.05, tailType: 'thin', tailLen: 2.0, tailThick: 0.8, furLen: 0.02, furGravity: 0.5, eye: '#3a2414', pupil: 'round', eyeSize: 1.0, eyeLateral: 0.12, nose: '#2a2220', pad: '#2a2220', speed: 1.1 };
  const NEWT = {
    monkey: PRIMATE,
    ape: Object.assign({}, PRIMATE, { height: 0.6, bodyLen: 1.2, girth: 1.3, chest: 1.25, legLen: 0.66, legThick: 1.4, neckLen: 0.2, neckAngle: 0.45, headSize: 0.58, snoutLen: 0.5, tailType: 'none', tailLen: 0, furLen: 0.03, speed: 0.9 }),
    lemur: Object.assign({}, PRIMATE, { height: 0.3, snoutLen: 0.9, snoutW: 0.6, earSize: 0.8, tailType: 'plume', tailLen: 2.4, tailFur: 1.8, tailThick: 1.3, furLen: 0.025, eye: '#d8a02a', eyeSize: 1.25, eyeLateral: 0.3, whiskers: true }),
    rabbit: { height: 0.2, bodyLen: 1.5, girth: 1.05, legLen: 0.5, legThick: 1.1, neckLen: 0.15, neckAngle: 0.9, headSize: 0.62, snoutLen: 0.42, earType: 'point', earSize: 2.4, tailType: 'bob', tailLen: 0.25, furLen: 0.014, pupil: 'round', eye: '#2a1a10', eyeSize: 1.2, eyeLateral: 0.9, whiskers: true, incisors: true, nose: '#e8a0a0', speed: 1.3 },
    guineapig: { height: 0.08, bodyLen: 1.5, girth: 1.4, legLen: 0.22, neckLen: 0.08, neckAngle: 1.2, headSize: 0.9, snoutLen: 0.5, earType: 'round', earSize: 0.9, tailType: 'none', tailLen: 0, furLen: 0.012, pupil: 'black', eye: '#050404', eyeSize: 1.2, eyeLateral: 0.8, whiskers: true, incisors: true, nose: '#e8a0a0', speed: 0.9 },
    hedgehog: { height: 0.075, bodyLen: 1.3, girth: 1.5, legLen: 0.22, neckLen: 0.08, neckAngle: 1.3, headSize: 0.8, snoutLen: 1.2, snoutW: 0.55, earType: 'round', earSize: 0.7, tailType: 'none', tailLen: 0, furLen: 0.012, furGravity: 0, pupil: 'black', eye: '#050404', eyeSize: 1.2, eyeLateral: 0.8, whiskers: true, nose: '#2a1e1a', speed: 0.8 },
    fox: { height: 0.38, bodyLen: 1.5, girth: 0.8, legLen: 0.64, legThick: 0.75, neckLen: 0.4, neckAngle: 0.7, headSize: 0.5, snoutLen: 1.25, snoutW: 0.55, snoutH: 0.8, earType: 'point', earSize: 1.45, tailType: 'bushy', tailLen: 1.7, tailThick: 1.7, tailFur: 2.2, furLen: 0.028, furGravity: 0.35, pupil: 'slit', eye: '#c8902a', whiskers: true, nose: '#141010', pad: '#141010', tailTip: '#f4f2ee', speed: 1.3 },
    skunk: { height: 0.2, bodyLen: 1.6, girth: 1.1, legLen: 0.4, neckLen: 0.2, neckAngle: 1.0, headSize: 0.55, snoutLen: 0.8, snoutW: 0.7, earType: 'round', earSize: 0.6, tailType: 'plume', tailLen: 1.6, tailThick: 1.6, tailFur: 2.4, furLen: 0.03, furGravity: 0.45, pupil: 'round', eye: '#1a1008', whiskers: true, nose: '#e8a0a8', speed: 0.8 },
    otter: { height: 0.2, bodyLen: 2.4, girth: 1.0, legLen: 0.32, legThick: 1.1, neckLen: 0.3, neckAngle: 0.8, headSize: 0.6, headW: 1.2, snoutLen: 0.5, snoutW: 1.3, earType: 'round', earSize: 0.5, tailType: 'otter', tailLen: 1.8, tailThick: 1.6, furLen: 0.01, furGravity: 0.2, pupil: 'round', eye: '#120c08', eyeSize: 1.0, whiskers: true, nose: '#141010', speed: 1.1 },
    sloth: { height: 0.25, bodyLen: 1.5, girth: 1.4, legLen: 0.72, legThick: 1.2, neckLen: 0.2, neckAngle: 0.8, headSize: 0.58, headW: 1.1, snoutLen: 0.3, earType: 'round', earSize: 0.2, tailType: 'none', tailLen: 0, furLen: 0.05, furGravity: 0.8, pupil: 'round', eye: '#0a0808', eyeSize: 0.9, eyeLateral: 0.4, nose: '#141010', speed: 0.25 },
    pig: { height: 0.35, bodyLen: 1.5, girth: 1.5, legLen: 0.36, legThick: 1.2, neckLen: 0.1, neckAngle: 0.7, headSize: 0.68, snoutLen: 0.9, snoutW: 1.15, snoutH: 1.1, earType: 'flop', earSize: 0.9, tailType: 'curl', tailLen: 0.4, furLen: 0.004, pupil: 'round', eye: '#1a1008', eyeLateral: 0.8, hooves: true, nose: '#d89898', pad: '#1a1412', speed: 0.9 },
    goat: { height: 0.6, bodyLen: 1.3, girth: 0.95, legLen: 0.6, legThick: 0.7, neckLen: 0.5, neckAngle: 0.5, headSize: 0.45, snoutLen: 0.9, snoutW: 0.8, earType: 'flop', earSize: 1.0, tailType: 'bob', tailLen: 0.3, furLen: 0.012, pupil: 'horiz', eye: '#c8a030', eyeLateral: 1.0, eyeSize: 1.2, hooves: true, beard: true, antlers: 2, nose: '#2a1e1a', pad: '#141010', speed: 1.1 },
    exotic: { height: 0.2, bodyLen: 1.5, girth: 1.0, legLen: 0.5, neckLen: 0.3, neckAngle: 0.9, headSize: 0.55, snoutLen: 0.7, earType: 'round', earSize: 0.5, tailType: 'thin', tailLen: 1.7, furLen: 0.014, pupil: 'round', eye: '#1a1008', whiskers: true, nose: '#1a1414', speed: 1.0 }
  };

  function newSpecies(p, b, f, s) {
    const look = p.look;
    if (f.s) p.height *= f.s;
    if (PRIMATE === NEWT[s] || s === 'monkey' || s === 'ape' || s === 'lemur') {
      if (f.tl !== undefined && s !== 'ape') { p.tailLen = PRIMATE.tailLen * (s === 'lemur' ? 1.2 : 1) * f.tl / 2.0 * (s === 'lemur' ? 1 : 1); if (f.tl === 0) { p.tailType = 'none'; p.tailLen = 0; } }
      if (f.tl >= 2.2 && s !== 'lemur') p.tailThick = 0.9;
      if (f.mane || f.ruff || f.cape) { p.furLen = 0.045; p.furGravity = 0.7; p.tipColor = f.mane ? '#' + f.mane : look.c1; p.tipAmt = 0.55; }
      if (f.furlong) { p.furLen = 0.06; p.furGravity = 0.85; }
      if (f.tufts) { p.tufts = true; p.earSize = 1.1; }
      if (f.bigeyes) { p.eyeSize = 1.7; p.eye = '#8a5a1a'; }
      if (f.bigears) { p.earSize = 1.8; p.nakedEars = true; }
      if (f.legs === 'long') { p.legLen = 0.74; p.legThick = 0.8; }
      if (f.snout) { p.snoutLen = 1.15; p.snoutW = 0.95; p.headSize = 0.66; p.tailType = f.tl > 0.5 ? 'thin' : 'bob'; }
      if (f.bignose) { p.snoutLen = 0.8; p.snoutH = 1.5; p.nose = '#c88070'; }
      if (f.bluecheeks) p.snoutH = 1.2;
      if (f.beard) p.beard = true;
      if (f.stache) { p.whiskers = true; }
      if (f.sifaka) { p.legLen = 0.7; p.tailLen = 1.9; }
      if (f.ayeaye) { p.earSize = 1.7; p.nakedEars = true; p.eye = '#d8a02a'; p.eyeSize = 1.3; p.tailFur = 2.4; p.tailThick = 1.5; }
      if (f.rings) p.tailRings = true;
      if (f.gorilla) { p.girth = 1.5; p.chest = 1.35; p.legThick = 1.7; p.snoutLen = 0.6; p.headSize = 0.55; p.neckThick = 1.6; p.earSize = 0.5; p.legLen = 0.62; }
      if (f.orang) { p.girth = 1.35; p.legLen = 0.78; p.legThick = 1.0; p.furLen = 0.07; p.furGravity = 0.9; p.earSize = 0.5; p.snoutLen = 0.55; }
      if (f.gibbon) { p.bodyLen = 0.95; p.legLen = 0.9; p.legThick = 0.7; p.girth = 0.85; p.earSize = 0.7; p.snoutLen = 0.35; p.headSize = 0.55; p.furLen = 0.025; }
      if (f.slim) { p.girth = 1.05; p.legLen = 0.72; p.legThick = 1.1; }
      if (f.ears === 'big') p.earSize = 1.6;
      if (f.tailtuft) { p.tailType = 'bob'; p.tailLen = 0.12; p.tailTip = '#f4f2ee'; }
      if (s === 'ape' || s === 'monkey') { p.tipColor = p.tipColor || (f.silver ? '#d8d8d4' : null); if (f.silver) p.tipAmt = 0.5; }
      p.shine = '#ffd06a'; if (s === 'lemur' || f.bigeyes) p.shine = '#ffe05a';
      if (f.ring) p.tailRings = false;
    }
    if (s === 'rabbit') {
      if (f.lop) { p.earType = 'flop'; p.earSize = 1.7; p.earLow = true; }
      if (f.mane) { p.furLen = 0.035; p.furGravity = 0.5; }
      if (f.wool) { p.furLen = 0.07; p.furGravity = 0.9; p.furScale = 0.5; }
      if (f.rex) { p.furLen = 0.007; p.furCurl = 0.6; }
      if (f.s && f.s < 0.7) { p.earSize *= 0.7; }
    }
    if (s === 'guineapig') {
      if (f.long) { p.furLen = 0.06; p.furGravity = 0.9; p.furScale = 0.6; }
      if (f.curl) { p.furCurl = 0.9; p.furLen = 0.025; }
      if (f.rosette) { p.furCurl = 0.7; p.furLen = 0.02; }
      if (f.hairless) { p.furLen = 0; p.hairless = true; }
    }
    if (s === 'hedgehog') { p.furLen = 0.016; p.tipColor = '#e8dcc0'; p.tipAmt = 0.5; p.furScale = 3; if (f.albino) p.tipAmt = 0; }
    if (s === 'fox') {
      if (f.fennec) { p.height = 0.2; p.earSize = 2.8; p.snoutLen = 0.8; p.eyeSize = 1.3; }
      if (f.arctic) { p.furLen = 0.045; p.earSize = 0.8; p.snoutLen = 0.9; p.tailTip = null; p.eye = '#1a1008'; }
      if (f.silver) { p.tipColor = '#e8e8ec'; p.tipAmt = 0.6; }
      else if (!f.arctic) { p.tipColor = look.c1; p.tipAmt = 0.2; }
      p.shine = '#d8ff6a';
    }
    if (s === 'skunk') { p.tailTip = null; if (f.s) p.height *= 1; }
    if (s === 'otter') { if (f.pale) p.snoutLen = 0.4; p.tipColor = U.shade(look.c0, 0.4); p.tipAmt = 0.35; p.shine = '#a0ffd8'; }
    if (s === 'sloth') { p.tipColor = U.shade(look.c0, 0.3); p.tipAmt = 0.3; if (f.mask) p.eyeSize = 0.8; p.shine = '#c8ff6a'; }
    if (s === 'pig') { if (f.tassels) { p.furLen = 0.012; } if (f.belly) { p.girth = 1.7; p.legLen = 0.3; } if (f.fuzzy) p.furLen = 0.02; p.shine = '#ffb0b0'; }
    if (s === 'goat') { if (f.lop) { p.earType = 'flop'; p.earSize = 1.8; p.earLow = true; p.snoutH = 1.1; } else { p.earType = 'point'; p.earSize = 0.8; } p.shine = '#f4f0c8'; }
    if (s === 'exotic') {
      const k = f.kind;
      if (k === 'meerkat') { p.height = 0.2; p.bodyLen = 1.4; p.legLen = 0.55; p.snoutLen = 0.9; p.snoutW = 0.5; p.earSize = 0.35; p.eye = '#1a1008'; p.tailLen = 1.7; }
      if (k === 'capy') { p.height = 0.5; p.bodyLen = 1.9; p.girth = 1.35; p.legLen = 0.4; p.headSize = 0.55; p.headW = 1.1; p.snoutLen = 0.7; p.snoutW = 1.3; p.snoutH = 1.3; p.earSize = 0.35; p.tailType = 'none'; p.tailLen = 0; p.furLen = 0.022; p.furGravity = 0.5; p.incisors = true; p.nose = '#2a1e1a'; }
      if (k === 'panda') { p.height = 0.3; p.bodyLen = 1.5; p.girth = 1.25; p.legLen = 0.42; p.headSize = 0.66; p.headW = 1.2; p.snoutLen = 0.4; p.earType = 'point'; p.earSize = 1.2; p.tailType = 'bushy'; p.tailLen = 1.9; p.tailThick = 1.9; p.tailFur = 2; p.tailRings = true; p.furLen = 0.045; p.furGravity = 0.4; p.tipColor = '#f4eee4'; p.tipAmt = 0.4; p.nose = '#141010'; }
      if (k === 'armadillo') { p.height = 0.18; p.bodyLen = 1.6; p.girth = 1.3; p.legLen = 0.3; p.snoutLen = 1.3; p.snoutW = 0.5; p.earType = 'point'; p.earSize = 1.2; p.nakedEars = true; p.furLen = 0.002; p.tailLen = 1.6; p.tailType = 'thin'; p.nose = '#c8a098'; }
      if (k === 'kinkajou') { p.height = 0.22; p.bodyLen = 1.8; p.legLen = 0.4; p.headSize = 0.6; p.snoutLen = 0.3; p.earSize = 0.5; p.tailLen = 2.1; p.tailThick = 1.2; p.eyeSize = 1.5; p.eye = '#2a1a0a'; p.furLen = 0.016; p.shine = '#ffe05a'; }
    }
  }

  function bird(p, b, f) {
    p.plan = 'bird';
    const c0 = b.colors[0], c1 = b.colors[1] || c0;
    const B = { size: f.size || 0.25, body: c0, head: c0, wing: c0, tail: c0, belly: c0, face: null, beakColor: '#2a2624', beak: f.beak || 'hook', crest: !!f.crest, crestColor: c1, cheek: f.cheek ? '#' + f.cheek : null, longTail: f.tail === 'long', owl: !!f.owl, barred: false, eye: '#0a0808' };
    switch (b.pattern) {
      case 'budgie': B.body = c0; B.belly = c0; B.head = c1; B.wing = U.mix(c1, '#202020', 0.15); B.barred = true; B.tail = U.shade(c0, -0.4); B.beakColor = '#e8c8a0'; B.cheek = '#3a4ad8'; break;
      case 'cockatiel': B.head = c1; B.crestColor = c1; B.wing = c0; B.beakColor = '#a8a098'; break;
      case 'grey': B.tail = c1; B.face = U.shade(c0, 0.5); B.beakColor = '#141414'; B.eye = '#e8e4c8'; break;
      case 'macaw': B.belly = c1; B.wing = f.wing ? '#' + f.wing : U.mix(c0, '#2aa84a', 0.35); B.face = '#f4f2ee'; B.tail = c0; B.beakColor = '#1a1818'; if (c0 === '#d8241c') B.beakColor = '#e8e0d0'; break;
      case 'galah': B.body = c0; B.belly = c0; B.head = U.shade(c0, 0.5); B.wing = c1; B.tail = c1; B.crestColor = U.shade(c0, 0.6); B.beakColor = '#e8e2d8'; break;
      case 'lovebird': B.head = c1; B.tail = '#3a6ad8'; B.beakColor = '#e8d8b8'; break;
      case 'conure': B.tail = c1; B.head = U.shade(c0, -0.35); B.belly = U.mix(c0, c1, 0.3); break;
      case 'lorikeet': B.head = c1; B.belly = '#f27a1a'; B.beakColor = '#e8341a'; break;
      case 'finch': B.cheek = c1; B.belly = '#f2ece0'; B.beakColor = '#e8341a'; B.tail = '#1a1818'; break;
      case 'java': B.head = '#141414'; B.face = '#f4f4f2'; B.beakColor = '#e8545a'; B.belly = U.shade(c0, 0.2); break;
      case 'magpie': B.belly = c1; B.wing = '#1a2a5a'; B.beakColor = '#0a0a0a'; break;
      case 'owl': B.face = c1; B.belly = c1; B.beakColor = '#d8c8b0'; B.eye = '#050404'; break;
      case 'solid': B.belly = U.shade(c0, 0.1); B.tail = U.shade(c0, -0.1); if (f.crest) B.crestColor = c1; if (b.name.indexOf('Hyacinth') >= 0) B.face = c1; if (b.name.indexOf('Eclectus') >= 0) B.beakColor = '#f2a82a'; if (/Raven|Crow/.test(b.name)) B.beakColor = '#0a0a0c'; if (b.name === 'Canary') B.beakColor = '#e8d0b0'; if (b.name === 'Sun Conure') { B.wing = '#3aa84a'; B.head = c0; B.belly = c1; } break;
      default: break;
    }
    if (B.beak === 'cone' && b.pattern !== 'finch' && b.pattern !== 'java') B.beakColor = '#e8c8a0';
    p.bird = B; p.height = B.size; p.shine = '#ff5a3a'; p.speed = 1;
    p.look.c0 = B.body;
  }

  function fish(p, b, f) {
    p.plan = 'fish';
    const shape = f.shape || 'goldfish';
    const S = {
      goldfish: { len: 0.12, h: 0.45, w: 0.35, tail: 'fan', tailSize: 0.5, dorsal: 0.35, fin: 'round' },
      fancy: { len: 0.1, h: 0.62, w: 0.5, tail: 'double', tailSize: 0.9, dorsal: 0.45, fin: 'flowing' },
      betta: { len: 0.065, h: 0.32, w: 0.22, tail: 'veil', tailSize: 1.3, dorsal: 0.9, fin: 'flowing', anal: 1.1 },
      koi: { len: 0.35, h: 0.3, w: 0.28, tail: 'fork', tailSize: 0.45, dorsal: 0.45, fin: 'round', barbels: true },
      angel: { len: 0.1, h: 0.9, w: 0.12, tail: 'fan', tailSize: 0.55, dorsal: 1.6, fin: 'tall', anal: 1.6 },
      angelSmall: { len: 0.06, h: 0.55, w: 0.22, tail: 'fan', tailSize: 0.45, dorsal: 0.6, fin: 'round' },
      tetra: { len: 0.04, h: 0.3, w: 0.18, tail: 'fork', tailSize: 0.4, dorsal: 0.3, fin: 'round' },
      guppy: { len: 0.04, h: 0.3, w: 0.2, tail: 'veil', tailSize: 0.9, dorsal: 0.4, fin: 'flowing' },
      discus: { len: 0.14, h: 0.95, w: 0.16, tail: 'fan', tailSize: 0.35, dorsal: 0.4, fin: 'round', anal: 0.4 },
      oscar: { len: 0.25, h: 0.45, w: 0.28, tail: 'fan', tailSize: 0.4, dorsal: 0.45, fin: 'round' },
      clown: { len: 0.08, h: 0.42, w: 0.3, tail: 'fan', tailSize: 0.4, dorsal: 0.4, fin: 'round', edge: '#141414' },
      tang: { len: 0.2, h: 0.7, w: 0.14, tail: 'fork', tailSize: 0.5, dorsal: 0.4, fin: 'round', tailColor: '#f2d82a' },
      puffer: { len: 0.1, h: 0.55, w: 0.55, tail: 'fan', tailSize: 0.3, dorsal: 0.2, fin: 'round' },
      pleco: { len: 0.12, h: 0.28, w: 0.42, tail: 'fork', tailSize: 0.35, dorsal: 0.6, fin: 'sail', flat: true },
      arowana: { len: 0.5, h: 0.25, w: 0.15, tail: 'fan', tailSize: 0.35, dorsal: 0.25, fin: 'round', barbels: true },
      lion: { len: 0.2, h: 0.45, w: 0.3, tail: 'fan', tailSize: 0.4, dorsal: 1.4, fin: 'spines', pect: 1.6 }
    }[shape];
    p.fish = Object.assign({ shape, eyes: f.eyes || 'normal', edge: null, tailColor: null, anal: 0.4, pect: 0.5 }, S);
    p.height = S.len * S.h; p.speed = 1;
  }

  function snake(p, b, f) {
    p.plan = 'snake';
    p.snake = { len: f.len || 1.2, girth: f.girth || 1, hog: !!f.hog };
    p.height = 0.04 * p.snake.girth; p.eye = f.albino ? '#c8283a' : '#1a1208'; p.pupil = 'slit';
    if (b.name.indexOf('Ball') >= 0 || b.name.indexOf('Boa') >= 0 || b.name.indexOf('Python') >= 0) p.pupil = 'slit';
  }
})(window.K);
