/* Generated catalogues: 500 toys, 500 pet beds, 500 costumes & accessories (+ the laser pointer).
   Everything here is data — the 3D shapes are built from these descriptions in render/gear.js. */
(function (PS) {
  'use strict';
  const SP = {
    cat: ['cat'], dog: ['dog'],
    small: ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel', 'rabbit', 'guinea', 'hedgehog'],
    bird: ['bird'], wild: ['raccoon', 'weasel', 'possum', 'fox', 'exotic', 'deer'], primate: ['primate'],
    farm: ['farm', 'deer'], fish: ['fish'], rept: ['snake', 'lizard', 'turtle']
  };
  const ALLSP = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'bird', 'squirrel', 'mouse', 'rat', 'fish', 'hamster', 'snake', 'chinchilla', 'primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'lizard', 'turtle', 'farm', 'exotic'];
  const LAND = ALLSP.filter(s => !['fish', 'snake', 'bird', 'lizard', 'turtle'].includes(s));
  const uniq = (a) => Array.from(new Set(a));

  // ------------------------------------------------------------------ palettes
  // [name, main, accent, tier(0 plain .. 4 luxe)]
  const PAL = [
    ['Crimson', '#c0283a', '#f2d36b', 1], ['Midnight', '#1c2350', '#9fb4ff', 2], ['Mint', '#6fd6b4', '#ffffff', 0], ['Sunset', '#f2803a', '#ffd23f', 1], ['Lavender', '#a58ae0', '#fff1ff', 0],
    ['Forest', '#2f7a46', '#d9c27a', 1], ['Ocean', '#2a84c8', '#e8f6ff', 1], ['Rose', '#e8708f', '#fff', 0], ['Charcoal', '#34383f', '#e0b04a', 2], ['Cream', '#efe4cc', '#b8864a', 0],
    ['Gold', '#d8aa2c', '#fff0b0', 3], ['Teal', '#1f9a9a', '#f6e8a8', 1], ['Plum', '#6e2f6a', '#e8b4e0', 2], ['Candy', '#ff7ab8', '#7ae0ff', 1], ['Slate', '#5a6a7c', '#dfe8f2', 0],
    ['Ruby', '#a8142c', '#ffd0d8', 3], ['Emerald', '#0f8a58', '#c8ffe0', 3], ['Sapphire', '#1c4aa8', '#d0e4ff', 3], ['Snow', '#f4f7fa', '#9ab6d8', 0], ['Coral', '#ff6a5a', '#fff0e0', 1],
    ['Amber', '#d98a1c', '#fff0c8', 1], ['Denim', '#3e5f8f', '#e8c070', 0], ['Cocoa', '#6b4430', '#f0d8b8', 0], ['Neon', '#38ff9c', '#ff38c8', 4], ['Royal', '#4a2a9a', '#ffd84a', 3],
    ['Peach', '#ffb59a', '#fff', 0], ['Moss', '#7a8f3a', '#f0f0c0', 0], ['Cosmic', '#2a1a5a', '#ff9af0', 4], ['Ivory', '#f6f0e0', '#c9a24a', 2], ['Tartan', '#8a1f2c', '#2a5a38', 2]
  ];
  const TIER = ['Basic', 'Cozy', 'Deluxe', 'Premium', 'Legendary'];
  const tierPrice = [1, 1.6, 2.6, 4.2, 7];
  const hex = (h) => PS.col ? PS.col(h) : h;

  // ------------------------------------------------------------------ TOYS (500)
  // template: [name, shape, style, fun, energy, species group(s), extra effect]
  // styles: chase (rolls & skitters), fetch (thrown), tug, chew, pounce (teaser), puzzle, sound, cuddle
  const TOY_T = {
    cat: [['Mouse', 'mouse', 'chase', 28, -8], ['Crinkle Ball', 'ball', 'chase', 24, -8], ['Feather Teaser', 'feather', 'pounce', 34, -10], ['Catnip Kicker', 'kicker', 'cuddle', 30, -6, { bond: 3 }], ['Bell Ball', 'bell', 'sound', 24, -7],
      ['Ribbon Wand', 'feather', 'pounce', 32, -10], ['Fish Plush', 'fish', 'cuddle', 26, -5], ['Spring Coil', 'ring', 'chase', 22, -8], ['Treat Puzzle', 'cube', 'puzzle', 34, -4, { special: 10 }], ['Pom-pom', 'ball', 'chase', 20, -7]],
    dog: [['Fetch Ball', 'ball', 'fetch', 30, -12], ['Tug Bone', 'bone', 'tug', 34, -14], ['Rope Ring', 'ring', 'tug', 32, -14], ['Squeaky Plush', 'plush', 'sound', 28, -8, { bond: 2 }], ['Flying Disc', 'disc', 'fetch', 36, -16],
      ['Chew Stick', 'stick', 'chew', 24, -5, { health: 1 }], ['Treat Cube', 'cube', 'puzzle', 36, -5, { special: 10 }], ['Rubber Bone', 'bone', 'chew', 26, -6], ['Tennis Ball', 'ball', 'fetch', 28, -12], ['Rescue Duck', 'plush', 'cuddle', 24, -5, { bond: 3 }]],
    small: [['Chew Block', 'cube', 'chew', 22, -4, { health: 1 }], ['Wooden Ring', 'ring', 'chew', 20, -4], ['Hay Ball', 'ball', 'chase', 20, -5], ['Mini Tunnel', 'tube', 'chase', 24, -6], ['Forage Star', 'star', 'puzzle', 26, -4, { special: 8 }],
      ['Carrot Chew', 'carrot', 'chew', 22, -4, { health: 1 }], ['Cuddle Mouse', 'mouse', 'cuddle', 22, -3, { bond: 2 }], ['Bell Roller', 'bell', 'sound', 22, -6], ['Seesaw Stick', 'stick', 'chase', 20, -5]],
    bird: [['Foot Toy Ball', 'ball', 'chase', 22, -4], ['Shredding Star', 'star', 'chew', 26, -4], ['Bell Charm', 'bell', 'sound', 26, -3], ['Foraging Cube', 'cube', 'puzzle', 32, -3, { special: 10 }], ['Rope Swing Ring', 'ring', 'chase', 24, -4],
      ['Wood Beads', 'ball', 'chew', 22, -3], ['Mirror Disc', 'disc', 'sound', 24, -3], ['Palm Chew', 'stick', 'chew', 24, -3, { health: 1 }]],
    wild: [['Enrichment Ball', 'ball', 'chase', 28, -8], ['Foraging Log', 'stick', 'puzzle', 34, -5, { special: 12 }], ['Treat Puzzle Box', 'cube', 'puzzle', 36, -5, { special: 12 }], ['Rope Knot', 'ring', 'tug', 30, -10],
      ['Plush Critter', 'plush', 'cuddle', 24, -4, { bond: 3 }], ['Rattle Ball', 'bell', 'sound', 26, -7], ['Chew Root', 'stick', 'chew', 22, -4], ['Floppy Fish', 'fish', 'chase', 26, -8]],
    primate: [['Puzzle Cube', 'cube', 'puzzle', 38, -5, { special: 12 }], ['Swing Ring', 'ring', 'chase', 30, -9], ['Rubber Ball', 'ball', 'chase', 28, -9], ['Plush Buddy', 'plush', 'cuddle', 26, -4, { bond: 3 }], ['Foraging Star', 'star', 'puzzle', 34, -5, { special: 10 }],
      ['Banana Chew', 'carrot', 'chew', 24, -4], ['Rope Vine', 'ring', 'tug', 32, -10], ['Drum Bell', 'bell', 'sound', 28, -6]],
    farm: [['Jolly Ball', 'ball', 'chase', 28, -10], ['Lick Block', 'cube', 'chew', 22, -3, { health: 2 }], ['Treat Ball', 'ball', 'puzzle', 32, -6, { special: 10 }], ['Hanging Cabbage', 'carrot', 'chew', 22, -4], ['Rope Pull', 'ring', 'tug', 28, -10], ['Hay Cube', 'cube', 'puzzle', 28, -4, { special: 8 }]],
    fish: [['Floating Ball', 'ball', 'chase', 22, -3], ['Plant Cave', 'tube', 'puzzle', 24, -2, { special: 10 }], ['Mirror Charm', 'disc', 'sound', 20, -2], ['Ping-pong Float', 'ball', 'chase', 20, -3], ['Hoop Ring', 'ring', 'chase', 24, -3], ['Treasure Cube', 'cube', 'puzzle', 22, -2, { special: 8 }]],
    rept: [['Basking Ball', 'ball', 'chase', 20, -3], ['Hide Log', 'tube', 'puzzle', 22, -2, { special: 10 }], ['Cricket Chase Ball', 'ball', 'chase', 24, -4], ['Climbing Star', 'star', 'puzzle', 22, -2, { special: 8 }], ['Feeder Stick', 'stick', 'chew', 20, -2], ['Smooth Stone', 'disc', 'chase', 18, -2]]
  };
  const TOY_FLAVOUR = ['Classic', 'Sparkle', 'Glow', 'Jumbo', 'Mini', 'Organic', 'Neon', 'Eco', 'Royal', 'Retro', 'Space', 'Jungle', 'Ocean', 'Arctic', 'Candy', 'Pirate', 'Carnival', 'Autumn', 'Spring', 'Winter', 'Galaxy', 'Safari', 'Dino', 'Fairy', 'Robo', 'Tropical'];
  const TOY_COUNTS = { cat: 90, dog: 90, small: 70, bird: 56, wild: 66, primate: 40, farm: 30, fish: 24, rept: 24, all: 10 };
  const TOYS = [];
  let tn = 0;
  for (const g of Object.keys(TOY_T)) {
    const tpl = TOY_T[g]; const want = TOY_COUNTS[g]; const n = tpl.length;
    for (let i = 0; i < want; i++) {
      const t = tpl[i % n]; const fl = Math.floor(i / n); const pal = PAL[(i * 7 + g.length * 3) % PAL.length]; const tier = fl % 5; const flavour = TOY_FLAVOUR[(i * 5 + g.length) % TOY_FLAVOUR.length];
      const sp = g === 'farm' ? SP.farm : SP[g];
      const e = Object.assign({ fun: Math.round(t[3] * (0.85 + tier * 0.1)), energy: t[4], bond: 1 + (tier > 1 ? 1 : 0) }, t[5] || {});
      if (e.special) e.special = Math.round(e.special * (0.9 + tier * 0.1));
      TOYS.push({ id: 'toy' + (++tn), name: `${flavour} ${pal[0]} ${t[0]}`, cat: 'toy', price: Math.max(2, Math.round((3 + t[3] / 6) * tierPrice[tier])), icon: { ball: '⚽', mouse: '🐭', plush: '🧸', ring: '⭕', bone: '🦴', cube: '🧊', stick: '🪵', fish: '🐟', feather: '🪶', disc: '🥏', bell: '🔔', tube: '🕳️', star: '⭐', carrot: '🥕', kicker: '🧶' }[t[1]] || '🎾',
        for: uniq(sp), effect: e, desc: `${TIER[tier]} ${t[2]} toy — ${pal[0].toLowerCase()} & ${flavour.toLowerCase()} styling.`, toy: { shape: t[1], style: t[2], c1: pal[1], c2: pal[2], tier, glow: tier >= 4 || /Glow|Neon|Galaxy/.test(flavour) } });
    }
  }
  // a few universal toys
  const UNI = [['Smart Treat Ball', 'ball', 'puzzle'], ['Enrichment Snuffle Cube', 'cube', 'puzzle'], ['Soft Plush Friend', 'plush', 'cuddle'], ['Rolling Chaser', 'ball', 'chase'], ['Rope Loop', 'ring', 'tug'], ['Starlight Shredder', 'star', 'chew'], ['Chime Ball', 'bell', 'sound'], ['Wobble Cone', 'carrot', 'chase'], ['Gentle Squeaker', 'plush', 'sound'], ['Mystery Cube', 'cube', 'puzzle']];
  UNI.forEach((u, i) => { const pal = PAL[(i * 3 + 5) % PAL.length]; TOYS.push({ id: 'toy' + (++tn), name: `Universal ${pal[0]} ${u[0]}`, cat: 'toy', price: 10 + i, icon: '🎁', for: LAND.concat(['bird']), effect: { fun: 26 + i, energy: -5, bond: 2 }, desc: 'Safe for most land animals and birds.', toy: { shape: u[1], style: u[2], c1: pal[1], c2: pal[2], tier: 1, glow: false } }); });

  // ------------------------------------------------------------------ LASER (cats first, others that hunt by sight)
  const LASER = { id: 'laser', name: 'Laser Pointer', cat: 'toy', price: 9, icon: '🔴', for: ['cat', 'dog', 'weasel', 'fox', 'raccoon'], effect: { fun: 36, energy: -12, bond: 1 }, desc: 'Move the red dot for your cat to chase. Pounce-and-miss is half the fun — finish with a treat so they get a "catch".', persist: true, laser: true };
  const LASER2 = { id: 'laser_pro', name: 'Pro Laser (3 speeds)', cat: 'toy', price: 28, icon: '🔴', for: ['cat', 'dog', 'weasel', 'fox', 'raccoon'], effect: { fun: 44, energy: -14, bond: 2 }, desc: 'Brighter dot with an auto-wander mode: leave the cursor still and the dot skitters about by itself.', persist: true, laser: true, auto: true };

  // ------------------------------------------------------------------ BEDS (500)
  // shape: [id, label, style, species, height(m), footprint(m), base comfort]
  const BED_S = [
    ['cushion', 'Round Cushion', 'soft', LAND, 0.1, 0.36, 2], ['oval', 'Oval Pad', 'soft', LAND, 0.08, 0.4, 2], ['bolster', 'Bolster Bed', 'soft', ['cat', 'dog', 'fox', 'raccoon', 'weasel', 'possum', 'exotic', 'primate'], 0.16, 0.42, 3],
    ['donut', 'Calming Donut', 'soft', ['cat', 'dog', 'fox', 'weasel', 'raccoon', 'rabbit', 'guinea'], 0.15, 0.4, 3], ['cave', 'Cave Bed', 'enclosed', ['cat', 'weasel', 'raccoon', 'possum', 'fox', 'hedgehog', 'rabbit', 'guinea', 'chinchilla', 'rat', 'hamster', 'mouse'], 0.3, 0.4, 3],
    ['hammock', 'Hammock', 'elevated', ['cat', 'weasel', 'chinchilla', 'rat', 'mouse', 'hamster', 'squirrel', 'primate', 'bird', 'guinea'], 0.3, 0.34, 2], ['basket', 'Wicker Basket', 'soft', ['cat', 'dog', 'rabbit', 'guinea', 'hedgehog', 'fox', 'weasel', 'raccoon'], 0.2, 0.42, 2],
    ['sofa', 'Pet Sofa', 'soft', ['cat', 'dog', 'fox', 'raccoon', 'weasel', 'primate', 'exotic'], 0.24, 0.5, 4], ['tent', 'Teepee Tent', 'enclosed', ['cat', 'dog', 'rabbit', 'guinea', 'weasel', 'fox', 'hedgehog'], 0.55, 0.5, 3],
    ['igloo', 'Igloo', 'enclosed', ['cat', 'dog', 'rabbit', 'guinea', 'chinchilla', 'hedgehog', 'rat', 'hamster', 'mouse', 'weasel', 'fox'], 0.34, 0.46, 3], ['box', 'Cozy Box', 'enclosed', ['cat', 'weasel', 'raccoon', 'possum', 'primate', 'fox', 'rabbit', 'exotic'], 0.28, 0.4, 1],
    ['mat', 'Sleeping Mat', 'soft', LAND.concat(['lizard', 'turtle']), 0.04, 0.5, 1], ['heatpad', 'Heated Pad', 'warm', ['cat', 'dog', 'snake', 'lizard', 'turtle', 'hedgehog', 'chinchilla', 'rabbit', 'guinea', 'fox', 'weasel'], 0.05, 0.42, 4],
    ['pillow', 'Memory Foam Pillow', 'soft', ['dog', 'cat', 'primate', 'farm', 'deer', 'fox', 'raccoon', 'exotic'], 0.14, 0.56, 4], ['nest', 'Woven Nest', 'enclosed', ['bird'], 0.12, 0.3, 3],
    ['hide', 'Hide Box', 'enclosed', ['snake', 'lizard', 'turtle', 'hedgehog', 'mouse', 'hamster', 'rat'], 0.14, 0.36, 2], ['treehut', 'Tree Hut', 'elevated', ['squirrel', 'bird', 'primate', 'mouse', 'rat', 'hamster', 'chinchilla', 'cat'], 0.5, 0.4, 3],
    ['canopy', 'Canopy Bed', 'elevated', ['cat', 'dog', 'primate', 'fox', 'raccoon', 'weasel', 'bird', 'chinchilla'], 0.45, 0.5, 4], ['straw', 'Straw Bedding', 'warm', ['rabbit', 'guinea', 'farm', 'deer', 'hamster', 'mouse', 'chinchilla', 'hedgehog', 'rat'], 0.07, 0.5, 2],
    ['leaf', 'Resting Leaf', 'soft', ['fish'], 0.05, 0.18, 2]
  ];
  const BED_MAT = ['Plush', 'Velvet', 'Fleece', 'Linen', 'Quilted', 'Knit', 'Canvas', 'Sherpa', 'Silk', 'Woven', 'Corduroy', 'Suede', 'Faux-fur', 'Cotton', 'Satin', 'Tweed', 'Bamboo', 'Jersey', 'Cable-knit', 'Memory-foam', 'Wool', 'Flannel', 'Chenille', 'Denim', 'Organic'];
  const BEDS = [{ id: 'bed0', name: 'Starter Cushion', cat: 'bed', price: 0, icon: '🛏️', for: LAND, effect: {}, desc: 'The basic cushion every pet starts with.', bed: { shape: 'cushion', c1: '#5a6ab8', c2: '#f2e8d8', style: 'soft', comfort: 1, h: 0.1, fp: 0.36, tier: 0 }, starter: true }];
  let bn = 0;
  BED_S.forEach((sh, si) => {
    for (let i = 0; i < 25; i++) {
      const pal = PAL[(i * 7 + si * 3) % PAL.length]; const mat = BED_MAT[(i * 3 + si) % BED_MAT.length];
      const tier = Math.min(4, Math.round((pal[3] + (i % 5)) / 2)); const comfort = Math.min(5, sh[6] + (tier >= 3 ? 1 : 0) + (tier >= 4 ? 1 : 0) - (tier === 0 ? 0 : 0));
      const sp = sh[3] === LAND ? LAND.concat(['lizard', 'turtle']).filter(s => sh[0] !== 'cushion' || !['lizard', 'turtle'].includes(s)) : sh[3];
      BEDS.push({ id: 'bed' + (++bn), name: `${mat} ${pal[0]} ${sh[1]}`, cat: 'bed', price: Math.round((14 + sh[6] * 9) * tierPrice[tier] * (sh[0] === 'mat' || sh[0] === 'straw' ? 0.6 : 1)), icon: { soft: '🛏️', enclosed: '🏠', elevated: '🪢', warm: '♨️' }[sh[2]], for: uniq(sp),
        effect: {}, desc: `${TIER[tier]} ${sh[2]} bed · comfort ${'★'.repeat(comfort)}${'☆'.repeat(5 - comfort)}`, bed: { shape: sh[0], c1: pal[1], c2: pal[2], style: sh[2], comfort, h: sh[4], fp: sh[5], tier, label: sh[1], mat } });
    }
  });

  // ------------------------------------------------------------------ COSTUMES (500)
  // kind -> [label, slot, base price]
  const WEAR_K = {
    tophat: ['Top Hat', 'head', 16], partyhat: ['Party Hat', 'head', 6], crown: ['Crown', 'head', 30], beanie: ['Beanie', 'head', 10], cap: ['Baseball Cap', 'head', 10], santa: ['Santa Hat', 'head', 9], wizard: ['Wizard Hat', 'head', 18], cowboy: ['Cowboy Hat', 'head', 16],
    beret: ['Beret', 'head', 12], chef: ['Chef Hat', 'head', 12], tricorn: ['Pirate Hat', 'head', 16], bunny: ['Bunny Ears', 'head', 8], antlers: ['Antlers', 'head', 12], halo: ['Halo', 'head', 14], flowers: ['Flower Crown', 'head', 12], horns: ['Little Horns', 'head', 10],
    helmet: ['Helmet', 'head', 14], headbow: ['Hair Bow', 'head', 6], propeller: ['Propeller Cap', 'head', 10], tiara: ['Tiara', 'head', 24], headband: ['Headband', 'head', 6], sailor: ['Sailor Cap', 'head', 10], bowler: ['Bowler Hat', 'head', 14], fez: ['Fez', 'head', 12],
    hardhat: ['Hard Hat', 'head', 12], viking: ['Viking Helmet', 'head', 20], witch: ['Witch Hat', 'head', 16], unicorn: ['Unicorn Horn', 'head', 18],
    sunglasses: ['Sunglasses', 'face', 12], glasses: ['Round Glasses', 'face', 10], monocle: ['Monocle', 'face', 14], mustache: ['Mustache', 'face', 8], eyepatch: ['Eyepatch', 'face', 8], goggles: ['Goggles', 'face', 14], mask: ['Hero Mask', 'face', 12], clownnose: ['Clown Nose', 'face', 6], heartglasses: ['Heart Glasses', 'face', 10],
    collar: ['Collar', 'neck', 6], bowtie: ['Bow Tie', 'neck', 8], bandana: ['Bandana', 'neck', 7], scarf: ['Scarf', 'neck', 10], ruffle: ['Ruffle Collar', 'neck', 12], bellcollar: ['Bell Collar', 'neck', 8], lei: ['Flower Lei', 'neck', 10], pearls: ['Pearl Necklace', 'neck', 20], medal: ['Medal', 'neck', 14], tie: ['Necktie', 'neck', 8], cowbell: ['Cow Bell', 'neck', 10], studs: ['Studded Collar', 'neck', 12],
    sweater: ['Sweater', 'body', 16], vest: ['Vest', 'body', 14], cape: ['Cape', 'body', 18], tutu: ['Tutu', 'body', 14], raincoat: ['Raincoat', 'body', 16], dress: ['Dress', 'body', 18], tee: ['T-Shirt', 'body', 10], harness: ['Harness', 'body', 12], lifejacket: ['Life Jacket', 'body', 16],
    armor: ['Armor', 'body', 28], tux: ['Tuxedo', 'body', 26], hoodie: ['Hoodie', 'body', 18], saddle: ['Saddle Blanket', 'body', 14], poncho: ['Poncho', 'body', 14], skirt: ['Grass Skirt', 'body', 12],
    wings: ['Angel Wings', 'back', 20], batwings: ['Bat Wings', 'back', 20], butterfly: ['Butterfly Wings', 'back', 20], dragonwings: ['Dragon Wings', 'back', 26], backpack: ['Backpack', 'back', 14], jetpack: ['Jetpack', 'back', 24], umbrella: ['Umbrella', 'back', 14], fins: ['Shark Fin', 'back', 16]
  };
  const HEAD = ['tophat', 'partyhat', 'crown', 'beanie', 'cap', 'santa', 'wizard', 'cowboy', 'beret', 'chef', 'tricorn', 'bunny', 'antlers', 'halo', 'flowers', 'horns', 'helmet', 'headbow', 'propeller', 'tiara', 'headband', 'sailor', 'bowler', 'fez', 'hardhat', 'viking', 'witch', 'unicorn'];
  const FACE = ['sunglasses', 'glasses', 'monocle', 'mustache', 'eyepatch', 'goggles', 'mask', 'clownnose', 'heartglasses'];
  const NECK = ['collar', 'bowtie', 'bandana', 'scarf', 'ruffle', 'bellcollar', 'lei', 'pearls', 'medal', 'tie', 'cowbell', 'studs'];
  const BODY = ['sweater', 'vest', 'cape', 'tutu', 'raincoat', 'dress', 'tee', 'harness', 'lifejacket', 'armor', 'tux', 'hoodie', 'saddle', 'poncho', 'skirt'];
  const BACK = ['wings', 'batwings', 'butterfly', 'dragonwings', 'backpack', 'jetpack', 'umbrella', 'fins'];
  const QUOTA = [[HEAD, 150], [FACE, 50], [NECK, 90], [BODY, 100], [BACK, 40]];
  const PATTERNS = ['', 'striped', 'dotted', 'checked', 'trimmed', 'starred'];
  const WEAR = []; let wn = 0;
  QUOTA.forEach(([list, want], qi) => {
    for (let i = 0; i < want; i++) {
      const kind = list[i % list.length]; const round = Math.floor(i / list.length); const k = WEAR_K[kind];
      const pal = PAL[(round * 11 + (i % list.length) * 5 + qi * 7) % PAL.length]; const tier = Math.min(4, Math.round(pal[3] / 1.2 + (round % 3) * 0.5));
      const pat = PATTERNS[(round * 2 + i) % PATTERNS.length];
      WEAR.push({ id: 'wear' + (++wn), name: `${pal[0]}${pat ? ' ' + pat[0].toUpperCase() + pat.slice(1) : ''} ${k[0]}`, cat: 'wear', price: Math.round(k[2] * tierPrice[tier]), icon: { head: '🎩', face: '🕶️', neck: '🎀', body: '👕', back: '🪽' }[k[1]], for: ALLSP, effect: {}, desc: `${TIER[tier]} ${k[1]} accessory`, wear: { kind, slot: k[1], c1: pal[1], c2: pal[2], pat, tier, glow: tier >= 4 } });
    }
  });
  // 60 full themed costumes (several slots at once)
  const SETS = [
    ['Pirate Captain', ['tricorn', 'bandana', 'vest'], 0], ['Wizard', ['wizard', 'scarf', 'poncho'], 1], ['Chef', ['chef', 'tie', 'tee'], 0], ['Astronaut', ['helmet', 'collar', 'lifejacket'], 3], ['Superhero', ['mask', 'medal', 'cape'], 2], ['Ballerina', ['tiara', 'pearls', 'tutu'], 2],
    ['Cowboy', ['cowboy', 'bandana', 'vest'], 1], ['Viking', ['viking', 'studs', 'armor'], 2], ['Fairy Queen', ['flowers', 'lei', 'butterfly'], 2], ['Vampire', ['mask', 'bowtie', 'cape'], 3], ['Witch', ['witch', 'ruffle', 'poncho'], 1], ['Santa', ['santa', 'scarf', 'tee'], 0],
    ['Gentleman', ['tophat', 'bowtie', 'tux'], 2], ['Angel', ['halo', 'pearls', 'wings'], 3], ['Devil', ['horns', 'bowtie', 'batwings'], 1], ['Dragon', ['horns', 'studs', 'dragonwings'], 3], ['Unicorn', ['unicorn', 'lei', 'skirt'], 2], ['Sailor', ['sailor', 'tie', 'lifejacket'], 0],
    ['Builder', ['hardhat', 'collar', 'harness'], 0], ['Detective', ['bowler', 'monocle', 'poncho'], 1], ['Rockstar', ['sunglasses', 'studs', 'vest'], 2], ['Tourist', ['cap', 'sunglasses', 'backpack'], 0], ['Rain Day', ['cap', 'scarf', 'raincoat'], 0], ['Beach Day', ['sunglasses', 'lei', 'skirt'], 0],
    ['Royal', ['crown', 'ruffle', 'cape'], 4], ['Jester', ['fez', 'bellcollar', 'tutu'], 1], ['Explorer', ['cap', 'goggles', 'backpack'], 1], ['Racer', ['helmet', 'goggles', 'vest'], 2], ['Professor', ['glasses', 'bowtie', 'sweater'], 1], ['Bee', ['antlers', 'collar', 'butterfly'], 1]
  ];
  SETS.forEach((st, i) => {
    for (let v = 0; v < 2 + (i < 16 ? 1 : 0) && WEAR.length < 500; v++) {
      const pal = PAL[(i * 5 + v * 9 + 2) % PAL.length]; const tier = Math.min(4, st[2] + v);
      const parts = st[1].map(kind => ({ kind, slot: WEAR_K[kind][1] }));
      WEAR.push({ id: 'wear' + (++wn), name: `${pal[0]} ${st[0]} Costume`, cat: 'wear', price: Math.round(parts.reduce((s, p) => s + WEAR_K[p.kind][2], 0) * 0.8 * tierPrice[tier]), icon: '🎭', for: ALLSP, effect: {}, desc: `${TIER[tier]} full costume (${parts.map(p => WEAR_K[p.kind][0]).join(' + ')})`, wear: { set: true, parts, c1: pal[1], c2: pal[2], pat: PATTERNS[(i + v) % PATTERNS.length], tier, glow: tier >= 4, slot: 'set' } });
    }
  });
  while (WEAR.length > 500) WEAR.pop();

  PS.CATALOG = { TOYS, BEDS, WEAR, WEAR_K, BED_S, PAL, LASER, LASER2, SP, TIER };
  PS.BED_BY_ID = {}; for (const b of BEDS) PS.BED_BY_ID[b.id] = b;
  PS.WEAR_BY_ID = {}; for (const w of WEAR) PS.WEAR_BY_ID[w.id] = w;
  // register in the main item list so store, bag and itemById work unchanged
  PS.ITEMS.push(LASER, LASER2); for (const t of TOYS) PS.ITEMS.push(t); for (const b of BEDS) PS.ITEMS.push(b); for (const w of WEAR) PS.ITEMS.push(w);
  const MAP = new Map(PS.ITEMS.map(i => [i.id, i])); const oldBy = PS.itemById;
  PS.itemById = (id) => (id && MAP.get(id)) || oldBy(id);
})(window.PS);
