/* Species catalogue, variants, care profiles and spec generation for the procedural model builder. */
(function (PS) {
  'use strict';
  const LOOKS = PS.LOOKS;
  const EYE = { g: '#6f9b3a', b: '#3d7fd9', a: '#c99a2c', c: '#c0682a', h: '#9a8a3a', o: '#3d7fd9', u: '#5a9ad8', k: '#140c08', r: '#b8262a', y: '#e0b020', d: '#3a1e10' };
  // dog brown eyes
  const DOGEYE = { b: '#4a2a14', u: '#5a9ad8', a: '#b8822a', o: '#5a9ad8' };

  // ---------------- species list ----------------
  const SPECIES = [
    { id: 'cat', name: 'Cats', single: 'Cat', icon: '🐈', base: 120, special: { id: 'scratch', label: 'Scratch post', icon: '🪵' }, nocturnal: false, diet: 'carnivore', bath: 'rare' },
    { id: 'dog', name: 'Dogs', single: 'Dog', icon: '🐕', base: 160, special: { id: 'exercise', label: 'Walk / run', icon: '🦮' }, diet: 'omnivore', bath: 'ok' },
    { id: 'raccoon', name: 'Raccoons', single: 'Raccoon', icon: '🦝', base: 300, special: { id: 'forage', label: 'Puzzle forage', icon: '🧩' }, nocturnal: true, diet: 'omnivore', bath: 'water', wild: true },
    { id: 'weasel', name: 'Weasels & Ferrets', single: 'Weasel', icon: '🦦', base: 180, special: { id: 'tunnel', label: 'Tunnel play', icon: '🕳️' }, diet: 'carnivore', bath: 'rare' },
    { id: 'possum', name: 'Possums', single: 'Possum', icon: '🐀', base: 220, special: { id: 'climb', label: 'Climbing time', icon: '🌳' }, nocturnal: true, diet: 'omnivore', bath: 'rare', wild: true },
    { id: 'deer', name: 'Deer', single: 'Deer', icon: '🦌', base: 600, special: { id: 'roam', label: 'Roam the paddock', icon: '🌾' }, diet: 'herbivore', bath: 'no', wild: true },
    { id: 'bird', name: 'Birds', single: 'Bird', icon: '🦜', base: 60, special: { id: 'flight', label: 'Flight time', icon: '🪶' }, diet: 'granivore', bath: 'mist' },
    { id: 'squirrel', name: 'Squirrels', single: 'Squirrel', icon: '🐿️', base: 140, special: { id: 'cache', label: 'Nut caching', icon: '🌰' }, diet: 'granivore', bath: 'no', wild: true },
    { id: 'mouse', name: 'Mice', single: 'Mouse', icon: '🐁', base: 15, special: { id: 'wheel', label: 'Wheel run', icon: '🎡' }, nocturnal: true, diet: 'granivore', bath: 'no' },
    { id: 'rat', name: 'Rats', single: 'Rat', icon: '🐀', base: 25, special: { id: 'explore', label: 'Free-roam explore', icon: '🗺️' }, nocturnal: true, diet: 'omnivore', bath: 'rare' },
    { id: 'fish', name: 'Fish', single: 'Fish', icon: '🐠', base: 10, special: { id: 'water', label: 'Water change', icon: '💧' }, diet: 'fish', bath: 'no', aquatic: true },
    { id: 'hamster', name: 'Hamsters', single: 'Hamster', icon: '🐹', base: 20, special: { id: 'wheel', label: 'Wheel run', icon: '🎡' }, nocturnal: true, diet: 'granivore', bath: 'no' },
    { id: 'snake', name: 'Snakes', single: 'Snake', icon: '🐍', base: 120, special: { id: 'warmth', label: 'Heat lamp & basking', icon: '🔥' }, diet: 'carnivore', bath: 'soak' },
    { id: 'chinchilla', name: 'Chinchillas', single: 'Chinchilla', icon: '🐭', base: 180, special: { id: 'dust', label: 'Dust bath', icon: '🫧' }, nocturnal: true, diet: 'herbivore', bath: 'dust' }
  ];
  const SP = {}; SPECIES.forEach(s => SP[s.id] = s);

  // ---------------- non cat/dog variants ----------------
  // shape keys are merged into the species template
  const V = (name, looks, diff, traits, shape) => ({ name, looks: looks.split(','), diff, traits, shape: shape || {} });
  const VARIANTS = {
    raccoon: [V('Common Raccoon', 'raccoon', 5, 'clever hands, gets into everything'), V('Blonde Raccoon', 'raccoonBlonde', 5, 'rare pale color morph'),
      V('Leucistic Raccoon', 'raccoonLeu', 5, 'creamy white, dark eyes'), V('Crab-eating Raccoon', 'raccoonCrab', 5, 'leggy, short fur, loves water', { fur: 0.6, legs: 1.15 }),
      V('Cozumel Pygmy Raccoon', 'raccoon', 5, 'tiny island raccoon, endangered', { size: 0.7 })],
    weasel: [V('Domestic Ferret', 'ferretSable,ferretAlbino,ferretCinnamon', 3, 'playful, sleeps 18 h, steals socks'), V('Black-footed Ferret', 'ferretSable', 5, 'endangered prairie ferret', { size: 1.05 }),
      V('Least Weasel', 'weasel', 4, 'smallest carnivore', { size: 0.55 }), V('Long-tailed Weasel', 'weasel', 4, 'long black-tipped tail', { tail: 1.6 }),
      V('Stoat (Ermine)', 'stoat,stoatWinter', 4, 'turns white in winter'), V('American Mink', 'mink', 4, 'semi-aquatic, glossy coat', { size: 1.15, fur: 0.8 })],
    possum: [V('Virginia Opossum', 'possum', 4, 'plays dead, eats ticks'), V('Leucistic Opossum', 'possumLeu', 4, 'white color morph'),
      V('Sugar Glider', 'glider', 4, 'tiny gliding possum, very social', { size: 0.38, ears: 1.6, eyes: 1.6, tailFur: 2.4 }),
      V('Common Brushtail Possum', 'brushtail', 4, 'bushy tail, big ears', { ears: 1.4, tailFur: 2.6 })],
    deer: [V('White-tailed Doe', 'whitetail', 5, 'graceful, flags white tail'), V('White-tailed Buck', 'whitetail', 5, 'impressive antlers', { antlers: 1, size: 1.1 }),
      V('White-tailed Fawn', 'fawnSpots', 4, 'spotted baby, orphan rescue', { size: 0.55, baby: 1 }), V('Fallow Deer', 'fallow', 5, 'spotted coat, palmate antlers', { antlers: 2 }),
      V('Reindeer', 'reindeer', 5, 'both sexes grow antlers', { antlers: 1, size: 1.1, fur: 2.5 }), V('Reeves\'s Muntjac', 'muntjac', 4, 'barking deer, tiny', { size: 0.55 }),
      V('Axis Deer (Chital)', 'axis', 5, 'spotted all year', { antlers: 1 }), V('Red Deer', 'redDeer', 5, 'roaring stag', { antlers: 1, size: 1.3 })],
    bird: [V('Budgerigar', 'budgieGreen,budgieBlue', 2, 'chatty, can learn words', { size: 0.18, beak: 'hook', tail: 1.6 }),
      V('Cockatiel', 'cockatiel,cockatielLutino', 2, 'whistles tunes, crest mood', { size: 0.3, beak: 'hook', crest: 1, tail: 1.7 }),
      V('Canary', 'canary', 1, 'singer', { size: 0.13, beak: 'cone' }), V('Lovebird', 'lovebird', 2, 'bonds strongly', { size: 0.16, beak: 'hook' }),
      V('African Grey Parrot', 'africanGrey', 5, 'genius talker, needs hours daily', { size: 0.33, beak: 'hook' }), V('Scarlet Macaw', 'macaw', 5, 'loud, lives 50+ years', { size: 0.85, beak: 'hook', tail: 2.4 }),
      V('Sulphur-crested Cockatoo', 'cockatoo', 5, 'cuddly but LOUD', { size: 0.48, beak: 'hook', crest: 2 }), V('Zebra Finch', 'finch', 1, 'tiny, keep in pairs', { size: 0.1, beak: 'cone' }),
      V('Racing Pigeon', 'pigeon', 2, 'homing navigator', { size: 0.32, beak: 'short' }), V('Backyard Chicken', 'hen', 2, 'eggs daily, needs a coop', { size: 0.4, beak: 'short', comb: 1, legs: 1.5 }),
      V('Pekin Duck', 'pekin', 3, 'needs water to splash', { size: 0.5, beak: 'duck', legs: 0.8 }), V('Sun Conure', 'conure', 3, 'bright and loud', { size: 0.3, beak: 'hook', tail: 1.8 }),
      V('Eclectus Parrot', 'eclectus', 4, 'fresh-food diet needed', { size: 0.4, beak: 'hook' })],
    squirrel: [V('Eastern Gray Squirrel', 'greySquirrel', 4, 'acrobat, buries nuts'), V('Eurasian Red Squirrel', 'redSquirrel', 4, 'ear tufts', { tufts: 1 }),
      V('Fox Squirrel', 'foxSquirrel', 4, 'largest tree squirrel', { size: 1.25 }), V('Black Squirrel', 'blackSquirrel', 4, 'melanistic grey squirrel'),
      V('Southern Flying Squirrel', 'flyingSquirrel', 4, 'glides at night, huge eyes', { size: 0.6, eyes: 1.5 }),
      V('Eastern Chipmunk', 'chipmunk', 3, 'cheek pouches, striped', { size: 0.55, tailFur: 0.7 }),
      V('Prairie Dog', 'prairie', 4, 'social burrower, barks', { size: 1.3, tailFur: 0.4, tail: 0.35, legs: 0.8 })],
    mouse: [V('Fancy Mouse', 'mouseWhite,mouseAgouti,mouseBlack,mousePied,mouseSatin', 2, 'curious, keep same-sex pairs'),
      V('Spiny Mouse', 'spiny', 2, 'spiky back fur', { fur: 1.4 }), V('Deer Mouse', 'deerMouse', 3, 'big eyes and ears', { ears: 1.3, eyes: 1.3 })],
    rat: [V('Hooded Fancy Rat', 'ratHooded', 2, 'smart, loves cuddles'), V('Agouti Rat', 'ratAgouti', 2, 'wild-type color'),
      V('Siamese Rat', 'ratSiamese', 2, 'pointed colors'), V('Albino Rat', 'ratAlbino', 2, 'red eyes', { eye: 'r' }), V('Russian Blue Rat', 'ratBlue', 2, 'slate grey'),
      V('Dumbo Rat', 'ratHooded,ratAgouti', 2, 'low, round ears', { ears: 1.5, dumbo: 1 }), V('Rex Rat', 'ratAgouti,ratBlue', 2, 'curly coat & whiskers', { curly: 1 }),
      V('Hairless Rat', 'ratHairless', 3, 'needs warmth', { hairless: 1 })],
    fish: [V('Common Goldfish', 'goldfish', 1, 'needs bigger tanks than you think', { size: 0.12 }), V('Fantail Goldfish', 'goldfishCalico,goldfish', 2, 'double tail', { size: 0.1, body: 'round', fins: 'fancy' }),
      V('Betta (Siamese Fighting Fish)', 'bettaRed,bettaBlue', 2, 'keep alone, heater needed', { size: 0.065, fins: 'betta' }), V('Koi', 'koi,koiGold', 3, 'pond fish, lives decades', { size: 0.45 }),
      V('Clownfish', 'clown', 3, 'saltwater, loves anemones', { size: 0.09, body: 'normal' }), V('Neon Tetra', 'neon', 2, 'schooling fish', { size: 0.035, body: 'slim' }),
      V('Angelfish', 'angel', 3, 'tall fins', { size: 0.12, body: 'deep', fins: 'angel' }), V('Fancy Guppy', 'guppy', 1, 'colorful tail', { size: 0.045, fins: 'guppy' }),
      V('Black Molly', 'molly', 1, 'livebearer', { size: 0.07 }), V('Oscar', 'oscar', 4, 'big personality, big tank', { size: 0.3, body: 'deep' }),
      V('Discus', 'discus', 5, 'pristine water needed', { size: 0.18, body: 'disc' }), V('Blue Tang', 'blueTang', 4, 'reef fish, needs space', { size: 0.25, body: 'deep' }),
      V('Zebra Danio', 'zebraDanio', 1, 'hardy beginner fish', { size: 0.045, body: 'slim' }), V('Bristlenose Pleco', 'pleco', 2, 'algae eater', { size: 0.12, body: 'flat' }),
      V('Silver Arowana', 'arowana', 5, 'jumper, huge tank', { size: 0.8, body: 'long' })],
    hamster: [V('Syrian Golden Hamster', 'hamGolden', 2, 'solitary, nocturnal'), V('Syrian Cream Hamster', 'hamCream', 2, 'gentle'), V('Syrian Black Bear Hamster', 'hamBlack', 2, 'dark coat'),
      V('Teddy Bear Hamster', 'hamGolden,hamCream', 2, 'long-haired Syrian', { fur: 2.6 }), V('Roborovski Dwarf', 'roborovski', 3, 'tiny & speedy', { size: 0.5 }),
      V('Winter White Dwarf', 'winterWhite', 2, 'dorsal stripe', { size: 0.6 }), V('Campbell\'s Dwarf', 'campbell', 2, 'can be nippy', { size: 0.6 }),
      V('Chinese Hamster', 'chineseHam', 3, 'longer tail, slender', { size: 0.7, tail: 3 })],
    snake: [V('Corn Snake', 'corn,cornSnow', 2, 'great beginner snake', { size: 1.3 }), V('Ball Python', 'ballPython,ballBanana', 3, 'curls into a ball', { size: 1.3, girth: 1.8 }),
      V('California Kingsnake', 'kingsnake', 2, 'banded, eats other snakes', { size: 1.1 }), V('Milk Snake', 'milk', 2, 'tricolor mimic', { size: 1.0 }),
      V('Garter Snake', 'garter', 2, 'striped, active by day', { size: 0.7, girth: 0.7 }), V('Western Hognose', 'hognose', 3, 'upturned snout, dramatic', { size: 0.6, girth: 1.3 }),
      V('Rosy Boa', 'rosyBoa', 2, 'slow and docile', { size: 0.8, girth: 1.2 }), V('Boa Constrictor', 'boa', 4, 'large, needs space', { size: 2.4, girth: 2.4 }),
      V('Green Tree Python', 'greenTree', 5, 'arboreal, humidity-sensitive', { size: 1.4, girth: 1.3 }), V('Reticulated Python', 'retic', 5, 'world\'s longest snake; experts only', { size: 4.5, girth: 3.2 })],
    chinchilla: [V('Standard Grey Chinchilla', 'chinGrey', 3, 'densest fur on land'), V('Black Velvet Chinchilla', 'chinBlack', 3, 'dark velvety back'),
      V('White Chinchilla', 'chinWhite', 3, 'snowy coat'), V('Beige Chinchilla', 'chinBeige', 3, 'warm beige'), V('Violet Chinchilla', 'chinViolet', 4, 'lavender grey'),
      V('Ebony Chinchilla', 'chinEbony', 4, 'deep charcoal'), V('Mosaic Chinchilla', 'chinMosaic', 4, 'patchy white & grey')]
  };

  function breeds(spId) {
    if (spId === 'cat') return PS.CAT_BREEDS;
    if (spId === 'dog') return PS.DOG_BREEDS;
    return VARIANTS[spId] || [];
  }

  // Care profile: decay per in-game hour for needs (0-100 scale), scaled by difficulty.
  function careProfile(spId, diff) {
    const base = { hunger: 4, thirst: 5, energy: 3, fun: 4, hygiene: 1.5, social: 3, special: 2.5 };
    const mod = {
      cat: { social: 2, hygiene: 0.8 }, dog: { social: 4.5, fun: 5, special: 4 }, raccoon: { fun: 6, special: 4, hygiene: 2.5 },
      weasel: { fun: 6, energy: 4 }, possum: { social: 1.5 }, deer: { hunger: 5, special: 5, social: 2 }, bird: { social: 5, fun: 5 },
      squirrel: { fun: 6, special: 4 }, mouse: { hunger: 6, social: 4 }, rat: { social: 5, fun: 5 }, fish: { hunger: 2, thirst: 0, energy: 1, fun: 1, social: 0.5, hygiene: 0, special: 4 },
      hamster: { social: 0.5, special: 4 }, snake: { hunger: 0.6, thirst: 1.5, fun: 0.6, social: 0.2, hygiene: 0.5, special: 4 }, chinchilla: { special: 3.5, hygiene: 0.5 }
    }[spId] || (PS.EXTRA_CARE || {})[spId] || {};
    const k = 0.55 + diff * 0.22; const out = {};
    for (const key in base) out[key] = (mod[key] ?? base[key]) * k;
    out.sickChance = 0.002 + diff * 0.0025; return out;
  }

  // ---------------- spec generation ----------------
  const hex = (h) => PS.col(h);
  function lookToAnim(look, seed) {
    const L = LOOKS[look] || LOOKS.brownTabby;
    return { pat: L.pat, colA: hex(L.a), colB: hex(L.b), colC: hex(L.c), colP: L.p === '#000000' && !L.point && L.pat !== 4 && L.pat !== 13 ? hex('#000000') : hex(L.p), colBelly: hex(L.bellyCol || L.a),
      white: L.white, point: L.point, belly: L.belly, patScale: L.scale || 1, seed: (seed % 1000) / 37.3 };
  }

  function quadBase() {
    return { kind: 'quad', L: 0.32, H: 0.17, rx: 0.07, ry: 0.08, tuck: 0.3, deep: 0, neckLen: 0.07, neckAng: 0.9, neckR: 0.8,
      headR: 0.055, headW: 1.0, snoutLen: 0.022, snoutR: 0.024, snoutDrop: 0.004,
      ear: { type: 'prick', w: 0.032, h: 0.042, tilt: 0.35, spread: 1, fwd: 0 },
      eyeR: 0.013, eyeSide: 0.15, pupil: 1, iris: EYE.g, legR: 0.016, pawR: 0.02, hoof: false,
      tail: { len: 0.27, r: 0.017, tip: 0.65, ang: 0.6, curl: 0.12, bushy: 1, naked: false, segs: 5, droop: 0 },
      fur: { len: 0.008, dens: 0, thick: 1.15, sheen: 0.35, curl: 0, shells: 1 },
      skin: '#d89a8a', nose: '#c8807a', hoofCol: '#2a2420', whiskers: true, gait: 'walk', speed: 0.9, antlers: 0, beak: null, mass: 4 };
  }
  const furLenFor = { h: 0, s: 0.007, m: 0.016, l: 0.032, c: 0.013, w: 0.012, d: 0.04 };

  function catSpec(b, size) {
    const s = quadBase(); const k = b.size * size;
    s.L *= k; s.H *= k * (b.legs === 's' ? 0.55 : b.legs === 'l' ? 1.15 : 1); s.rx *= k; s.ry *= k; s.neckLen *= k; s.headR *= k * (b.size > 1.2 ? 0.92 : 1);
    s.snoutLen *= k * (b.head === 'w' ? 1.5 : b.head === 'f' ? 0.25 : b.head === 'r' ? 0.8 : 1); s.snoutR *= k * (b.head === 'f' ? 1.15 : 1);
    s.headW = b.head === 'r' ? 1.12 : b.head === 'f' ? 1.18 : b.head === 'w' ? 0.88 : 1;
    s.eyeR *= k * (b.head === 'f' ? 1.2 : 1); s.legR *= k; s.pawR *= k;
    const E = s.ear; E.w *= k; E.h *= k;
    if (b.ears === 'L') { E.h *= 1.4; E.w *= 1.25; } else if (b.ears === 's') { E.h *= 0.7; E.w *= 0.9; } else if (b.ears === 'f') E.type = 'fold'; else if (b.ears === 'c') E.type = 'curl'; else if (b.ears === 't') { E.h *= 1.2; E.tuft = 1; }
    const T = s.tail; T.len *= k; T.r *= k;
    if (b.tail === 'b') { T.len *= 0.25; T.segs = 2; T.bushy = 1.6; } else if (b.tail === 'x') { T.len = 0.01 * k; T.segs = 1; } else if (b.tail === 'p') T.bushy = 1.8;
    const coat = b.coat; s.fur.len = furLenFor[coat] * (coat === 'l' && b.size > 1.2 ? 1.25 : 1); s.coat = coat;
    if (coat === 'h') { s.fur.shells = 0; s.fur.len = 0; s.whiskers = false; }
    if (coat === 'c') { s.fur.curl = 1; s.fur.thick = 1.0; }
    if (coat === 'w') { s.fur.thick = 1.35; s.fur.curl = 0.5; }
    s.iris = b.eyes === 'o' ? EYE.b : EYE[b.eyes] || EYE.g; s.oddEye = b.eyes === 'o' ? EYE.a : null;
    s.mass = 4 * Math.pow(k, 3); s.pupil = 1; s.eyeSide = 0.12;
    return s;
  }
  function dogSpec(b, size) {
    const s = quadBase(); const h = b.height * size;
    const toy = h < 0.3;
    const legF = b.legs === 's' ? 0.42 : b.legs === 'l' ? 0.66 : 0.56;
    s.H = h * legF; s.ry = h * (b.legs === 's' ? 0.26 : b.legs === 'l' ? 0.19 : 0.21); s.rx = s.ry * (b.legs === 'l' ? 0.75 : 0.88);
    if (['Mastiff', 'Bulldog', 'Rottweiler', 'Cane Corso', 'Pug', 'French Bulldog', 'Staffordshire Bull Terrier', 'American Staffordshire Terrier', 'Newfoundland', 'Saint Bernard', 'Chow Chow', 'Leonberger', 'Bernese Mountain Dog'].includes(b.name)) { s.rx *= 1.18; s.ry *= 1.08; }
    s.L = h * b.build * 0.88; s.tuck = b.legs === 'l' ? 0.75 : 0.35; s.deep = b.legs === 'l' ? 0.8 : 0.3;
    s.neckLen = h * 0.22; s.neckAng = 0.75; s.neckR = 0.85;
    s.headR = toy ? h * 0.2 : 0.03 + h * 0.105; s.headW = b.snout === 's' ? 1.15 : b.snout === 'x' ? 0.8 : 1;
    const sn = { s: 0.28, m: 0.85, l: 1.1, x: 1.55 }[b.snout]; s.snoutLen = s.headR * sn; s.snoutR = s.headR * (b.snout === 'x' ? 0.36 : b.snout === 's' ? 0.62 : 0.48); s.snoutDrop = s.headR * 0.08;
    s.eyeR = s.headR * (toy ? 0.27 : 0.2); s.eyeSide = 0.2; s.pupil = 0; s.iris = DOGEYE[b.eyes] || DOGEYE.b; s.oddEye = b.eyes === 'o' ? DOGEYE.b : null;
    s.legR = h * (b.legs === 'l' ? 0.045 : 0.055) * (s.rx / s.ry > 0.95 ? 1.2 : 1); s.pawR = s.legR * 1.35;
    const E = s.ear; const hr = s.headR;
    E.type = { p: 'prick', d: 'drop', s: 'semi', b: 'bat', L: 'long', r: 'rose', f: 'button' }[b.ears];
    E.w = hr * (b.ears === 'b' ? 0.75 : b.ears === 'L' ? 0.7 : 0.55); E.h = hr * (b.ears === 'L' ? 1.9 : b.ears === 'b' ? 1.05 : b.ears === 'p' ? 0.9 : b.ears === 'd' ? 1.1 : 0.7);
    if (b.name === 'Basset Hound' || b.name === 'Bloodhound') E.h = hr * 2.4;
    if (b.name === 'Papillon') { E.w *= 1.4; E.tuft = 1; }
    E.tilt = b.ears === 'b' ? 0.45 : 0.3;
    const T = s.tail; T.len = h * 0.6; T.r = h * 0.035; T.segs = 5;
    switch (b.tail) {
      case 'c': T.ang = 1.3; T.curl = 0.55; T.bushy = 1.6; break;
      case 'l': T.ang = -0.35; T.curl = -0.08; break;
      case 'd': T.len = h * 0.12; T.segs = 2; T.ang = 0.5; break;
      case 'o': T.r *= 1.6; T.ang = -0.1; T.curl = -0.04; break;
      case 'p': T.ang = 0.25; T.curl = 0.05; T.bushy = 1.9; break;
      case 's': T.ang = 0.65; T.curl = 0.22; break;
      case 'b': T.len = h * 0.06; T.segs = 1; T.ang = 0.4; break;
      case 'w': T.r *= 0.75; T.len *= 1.1; T.ang = -0.7; T.curl = 0.05; break;
    }
    const coat = b.coat; s.coat = coat; s.fur.len = furLenFor[coat] * (toy ? 0.7 : 1);
    if (coat === 'l') s.fur.len = 0.05 * (toy ? 0.7 : 1);
    if (coat === 'h') { s.fur.shells = 0; s.fur.len = 0; }
    if (coat === 'c') { s.fur.curl = 1.2; s.fur.thick = 1.05; s.fur.len = 0.03; }
    if (coat === 'w') { s.fur.thick = 1.4; s.fur.curl = 0.6; s.fur.len = 0.022; }
    if (coat === 'd') { s.fur.thick = 1.25; }
    s.whiskers = false; s.nose = '#1a1614'; s.skin = '#cf9a90';
    s.mass = 30 * Math.pow(h / 0.57, 3);
    s.speed = 0.6 + h * 1.5; return s;
  }
  function otherSpec(spId, v, size) {
    const s = quadBase(); const sh = v.shape || {}; const k = (sh.size || 1) * size;
    const scaleAll = (f) => { for (const key of ['L', 'H', 'rx', 'ry', 'neckLen', 'headR', 'snoutLen', 'snoutR', 'snoutDrop', 'eyeR', 'legR', 'pawR']) s[key] *= f; s.ear.w *= f; s.ear.h *= f; s.tail.len *= f; s.tail.r *= f; s.fur.len *= f > 1 ? Math.sqrt(f) : f; };
    s.pupil = 0; s.iris = EYE.k; s.whiskers = true;
    switch (spId) {
      case 'raccoon':
        Object.assign(s, { L: 0.4, H: 0.15, rx: 0.1, ry: 0.11, neckLen: 0.06, headR: 0.062, headW: 1.15, snoutLen: 0.05, snoutR: 0.022, eyeR: 0.012, eyeSide: 0.25, legR: 0.018, pawR: 0.022, mass: 8, speed: 0.8, tuck: 0.1 });
        Object.assign(s.ear, { type: 'round', w: 0.04, h: 0.03 }); Object.assign(s.tail, { len: 0.3, r: 0.03, tip: 0.7, ang: 0.15, curl: -0.03, bushy: 1.5 });
        s.fur.len = 0.03; s.fur.thick = 1.25; s.nose = '#1a1614'; s.skin = '#3a3230'; break;
      case 'weasel':
        Object.assign(s, { L: 0.3, H: 0.055, rx: 0.032, ry: 0.036, neckLen: 0.07, neckAng: 0.45, headR: 0.03, headW: 1.0, snoutLen: 0.022, snoutR: 0.013, eyeR: 0.0065, eyeSide: 0.2, legR: 0.009, pawR: 0.011, mass: 1, speed: 1.1, tuck: 0.0, gait: 'bound' });
        Object.assign(s.ear, { type: 'round', w: 0.02, h: 0.014 }); Object.assign(s.tail, { len: 0.13 * (sh.tail || 1), r: 0.012, tip: 0.6, ang: 0.1, curl: 0, bushy: 1.4 });
        s.fur.len = 0.008 * (sh.fur || 1); s.nose = '#d0948a'; break;
      case 'possum':
        Object.assign(s, { L: 0.38, H: 0.11, rx: 0.085, ry: 0.095, neckLen: 0.05, headR: 0.055, headW: 0.95, snoutLen: 0.065, snoutR: 0.02, snoutDrop: 0.01, eyeR: 0.011, eyeSide: 0.3, legR: 0.015, pawR: 0.018, mass: 3.5, speed: 0.6 });
        Object.assign(s.ear, { type: 'round', w: 0.034 * (sh.ears || 1), h: 0.03 * (sh.ears || 1) }); Object.assign(s.tail, { len: 0.3, r: 0.018, tip: 0.35, ang: -0.05, curl: 0.1, naked: !sh.tailFur, bushy: sh.tailFur || 1 });
        s.eyeR *= sh.eyes || 1; s.fur.len = 0.028; s.fur.thick = 1.3; s.nose = '#e8a4a0'; s.skin = '#e8b4ac'; break;
      case 'deer':
        Object.assign(s, { L: 0.75, H: 0.58, rx: 0.15, ry: 0.19, tuck: 0.6, deep: 0.3, neckLen: 0.32, neckAng: 1.0, neckR: 0.55, headR: 0.085, headW: 0.9, snoutLen: 0.12, snoutR: 0.042, snoutDrop: 0.02,
          eyeR: 0.017, eyeSide: 0.75, pupil: 2, iris: '#2a1a10', legR: 0.024, pawR: 0.024, hoof: true, mass: 60, speed: 1.6, whiskers: false });
        Object.assign(s.ear, { type: 'prick', w: 0.07, h: 0.13, tilt: 0.9, spread: 1.1 }); Object.assign(s.tail, { len: 0.14, r: 0.035, tip: 0.6, ang: 0.4, curl: 0, bushy: 1.4, segs: 2 });
        s.fur.len = 0.008 * (sh.fur || 1); s.fur.thick = 1.2; s.nose = '#1a1614'; s.skin = '#e2cfc0'; s.hoofCol = '#1c1714'; s.antlers = sh.antlers || 0; break;
      case 'squirrel':
        Object.assign(s, { L: 0.17, H: 0.05, rx: 0.045, ry: 0.05, tuck: 0.1, neckLen: 0.03, neckAng: 1.1, headR: 0.034, headW: 1.0, snoutLen: 0.016, snoutR: 0.016, eyeR: 0.009 * (sh.eyes || 1), eyeSide: 0.6, legR: 0.009, pawR: 0.011, mass: 0.5, speed: 1.4, gait: 'bound' });
        Object.assign(s.ear, { type: 'prick', w: 0.018, h: 0.02, tuft: sh.tufts || 0 }); Object.assign(s.tail, { len: 0.2 * (sh.tail || 1), r: 0.016, tip: 0.9, ang: 1.25, curl: 0.35, bushy: (sh.tailFur || 3.2), segs: 6 });
        s.fur.len = 0.009; s.nose = '#3a2a24'; break;
      case 'mouse':
        Object.assign(s, { L: 0.065, H: 0.012, rx: 0.019, ry: 0.021, tuck: 0, neckLen: 0.01, neckAng: 0.6, headR: 0.014, headW: 0.95, snoutLen: 0.014, snoutR: 0.007, eyeR: 0.0038 * (sh.eyes || 1), eyeSide: 0.75, legR: 0.003, pawR: 0.004, mass: 0.025, speed: 0.6, gait: 'walk' });
        Object.assign(s.ear, { type: 'round', w: 0.016 * (sh.ears || 1), h: 0.014 * (sh.ears || 1) }); Object.assign(s.tail, { len: 0.075, r: 0.0025, tip: 0.4, ang: 0.05, curl: -0.03, naked: true, segs: 6 });
        s.fur.len = 0.003 * (sh.fur || 1); s.nose = '#e8a0a0'; s.skin = '#efb8b4'; break;
      case 'rat':
        Object.assign(s, { L: 0.17, H: 0.028, rx: 0.042, ry: 0.046, tuck: 0, neckLen: 0.02, neckAng: 0.5, headR: 0.028, headW: 0.95, snoutLen: 0.03, snoutR: 0.012, eyeR: 0.006, eyeSide: 0.7, legR: 0.006, pawR: 0.008, mass: 0.35, speed: 0.6 });
        Object.assign(s.ear, { type: 'round', w: 0.022 * (sh.ears || 1), h: 0.02 * (sh.ears || 1), dumbo: sh.dumbo }); Object.assign(s.tail, { len: 0.17, r: 0.0065, tip: 0.35, ang: 0.0, curl: -0.03, naked: true, segs: 7 });
        s.fur.len = 0.006; if (sh.curly) s.fur.curl = 1.2; if (sh.hairless) { s.fur.shells = 0; s.fur.len = 0; }
        if (sh.eye) s.iris = EYE[sh.eye]; s.nose = '#e8a0a0'; s.skin = '#efb8b4'; break;
      case 'hamster':
        Object.assign(s, { L: 0.075, H: 0.012, rx: 0.042, ry: 0.042, tuck: 0, neckLen: 0.006, neckAng: 0.4, neckR: 1.2, headR: 0.03, headW: 1.15, snoutLen: 0.01, snoutR: 0.012, eyeR: 0.0045, eyeSide: 0.6, legR: 0.005, pawR: 0.006, mass: 0.13, speed: 0.4 });
        Object.assign(s.ear, { type: 'round', w: 0.012, h: 0.011 }); Object.assign(s.tail, { len: 0.008 * (sh.tail || 1), r: 0.003, tip: 0.6, ang: 0.3, curl: 0, naked: true, segs: 1 });
        s.fur.len = 0.008 * (sh.fur || 1); s.fur.thick = 1.3; s.nose = '#e8a0a0'; s.skin = '#efb8b4'; break;
      case 'chinchilla':
        Object.assign(s, { L: 0.17, H: 0.03, rx: 0.068, ry: 0.072, tuck: 0, neckLen: 0.015, neckAng: 0.8, neckR: 1.1, headR: 0.045, headW: 1.05, snoutLen: 0.015, snoutR: 0.017, eyeR: 0.009, eyeSide: 0.55, legR: 0.008, pawR: 0.01, mass: 0.6, speed: 0.9, gait: 'bound' });
        Object.assign(s.ear, { type: 'round', w: 0.042, h: 0.045 }); Object.assign(s.tail, { len: 0.13, r: 0.012, tip: 0.8, ang: 0.8, curl: 0.25, bushy: 2.6, segs: 5 });
        s.fur.len = 0.024; s.fur.thick = 1.35; s.fur.dens = 1.9; s.nose = '#e8a0a0'; s.skin = '#d8b0b0'; break;
    }
    if (PS.EXTRA_SPEC && PS.EXTRA_SPEC[spId]) PS.EXTRA_SPEC[spId](s, sh, v);
    if (sh.legs) s.H *= sh.legs;
    s.mass *= k * k * k; scaleAll(k);
    if (sh.baby) { s.headR *= 1.25; s.eyeR *= 1.2; s.H *= 1.1; }
    return s;
  }
  function birdSpec(v, size) {
    const sh = v.shape; const k = (sh.size || 0.2) * size;
    return { kind: 'bird', owl: sh.owl, eyeSide: sh.owl ? 0.05 : undefined, fluffy: sh.fluffy, L: k * 0.45, r: k * 0.16 * (sh.owl ? 1.15 : 1), headR: k * 0.12 * (sh.owl ? 1.45 : 1), beak: sh.beak || 'cone', crest: sh.crest || 0, comb: sh.comb || 0, tailLen: k * 0.35 * (sh.tail || 1), legH: k * 0.16 * (sh.legs || 1),
      wingSpan: k * 0.75, eyeR: k * 0.025 * (sh.owl ? 2.0 : 1), iris: sh.owl ? '#1a0e06' : EYE.k, fur: { len: k * 0.04 * (sh.fluffy ? 3 : sh.owl ? 1.6 : 1), dens: sh.fluffy ? 0.7 : 0, thick: 1.6, sheen: 0.5, curl: sh.fluffy ? 0.8 : 0, shells: 1 }, mass: 0.05 * Math.pow(k / 0.2, 3), speed: 0.8, gait: 'hop',
      beakCol: sh.beakCol ? sh.beakCol : sh.beak === 'toucan' ? '#f2902a' : sh.owl ? '#d8c8b0' : sh.beak === 'duck' ? '#f0a040' : sh.beak === 'hook' ? (v.name.includes('Macaw') || v.name.includes('Cockatoo') || v.name.includes('Grey') ? '#2a2624' : '#d8c8a8') : sh.beak === 'short' ? '#e0b070' : '#e8a060',
      legCol: sh.beak === 'duck' ? '#f0a040' : '#b89080', skin: '#c8a08a', hoofCol: '#2a2420', nose: '#2a2624' };
  }
  function fishSpec(v, size) {
    const sh = v.shape; const k = (sh.size || 0.1) * size;
    return { kind: 'fish', L: k, body: sh.body || 'normal', fins: sh.fins || 'normal', eyeR: k * 0.055, iris: '#c8b060', mass: k * k, speed: 0.6 + k, fur: { len: 0, shells: 0 }, gait: 'swim', skin: '#888', hoofCol: '#222' };
  }
  function snakeSpec(v, size) {
    const sh = v.shape; const k = (sh.size || 1) * size;
    return { kind: 'snake', L: k, r: 0.012 * (sh.girth || 1) * Math.sqrt(k), headR: 0.016 * (sh.girth || 1) * Math.sqrt(k), eyeR: 0.0045 * Math.sqrt(k) * (sh.girth || 1) * 0.8,
      iris: '#c8a040', pupil: 1, mass: k * (sh.girth || 1), speed: 0.35, fur: { len: 0, shells: 0 }, gait: 'slither', hog: v.name.includes('Hognose'), skin: '#888', hoofCol: '#222' };
  }

  /* pet def -> spec  ({species, breed, look, age, size, seed}) */
  function makeSpec(def) {
    const list = breeds(def.species); const b = list[def.breed] || list[0];
    const lookName = b.looks[(def.look || 0) % b.looks.length];
    const seed = def.seed || 1;
    const age = def.age ?? 1; // 0 baby .. 1 adult
    const size = (def.size || 1) * (0.55 + 0.45 * age);
    let s;
    if (def.species === 'cat') s = catSpec(b, size);
    else if (def.species === 'dog') s = dogSpec(b, size);
    else if (def.species === 'bird') s = birdSpec(b, size);
    else if (def.species === 'fish') s = fishSpec(b, size);
    else if (def.species === 'snake') s = snakeSpec(b, size);
    else s = otherSpec(def.species, b, size);
    if (age < 0.6 && s.kind === 'quad') { s.headR *= 1 + (0.6 - age) * 0.5; s.eyeR *= 1 + (0.6 - age) * 0.6; s.fur.curl = Math.max(s.fur.curl, 0.3); }
    s.anim = lookToAnim(lookName, seed);
    s.lookName = lookName; s.species = def.species; s.breedName = b.name; s.seed = seed;
    return s;
  }

  PS.SPECIES = SPECIES; PS.SP = SP; PS.VARIANTS = VARIANTS; PS.breeds = breeds; PS.careProfile = careProfile; PS.makeSpec = makeSpec; PS.EYE = EYE;
})(window.PS);
