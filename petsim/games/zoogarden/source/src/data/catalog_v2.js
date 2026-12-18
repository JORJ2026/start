'use strict';
/* ===== Release 1: 500 toys, 500 beds, 500 wearables, 20 attributes, laser pointers ===== */
const SPG = {
  cats: ['cat', 'wildcat', 'fennec', 'fox'], dogs: ['dog'], small: ['mouse', 'rat', 'hamster', 'gerbil', 'degu', 'chinchilla', 'guineapig', 'rabbit', 'squirrel', 'hedgehog', 'glider'],
  mus: ['weasel', 'skunk', 'raccoon', 'kinkajou', 'redpanda', 'otter', 'possum', 'meerkat'], prim: ['ape', 'monkey', 'lemur'], birds: ['bird'], rept: ['snake', 'lizard', 'beardie', 'tortoise', 'frog'],
  big: ['deer', 'capybara', 'wallaby'], aqua: ['fish', 'axolotl'],
};
const SPG_ALL = Object.values(SPG).flat();
const LAND = SPG_ALL.filter(s => !SPG.aqua.includes(s) && !SPG.birds.includes(s));
const uniq = a => [...new Set(a)];
/* 20 colourways shared by toys, beds and wearables: [name, main, trim] */
const PALETTE = [
  ['Crimson', '#d63a3a', '#f2c14e'], ['Cobalt', '#2f62d8', '#e8ecf5'], ['Emerald', '#1f9d62', '#f2e6b8'], ['Sunny', '#f2c230', '#c8521e'], ['Violet', '#8a4fd6', '#f0d9ff'],
  ['Coral', '#f0705e', '#fff1e0'], ['Mint', '#7fd8b6', '#2c6a58'], ['Midnight', '#1c2240', '#9fb4ff'], ['Rose', '#f08cb4', '#ffffff'], ['Ivory', '#efe7d4', '#8a6a3a'],
  ['Teal', '#1f9aa6', '#f4d35e'], ['Tangerine', '#f08a24', '#2b3a67'], ['Charcoal', '#3a3d45', '#e4572e'], ['Lavender', '#b7a1e8', '#ffffff'], ['Forest', '#2f5d3a', '#d9b36c'],
  ['Denim', '#4a6fa5', '#f0e4c8'], ['Gold', '#d9a520', '#5a3a12'], ['Neon', '#b6ff3a', '#101418'], ['Blush', '#f6c6cf', '#8a4f5e'], ['Galaxy', '#2a1b5e', '#ff6ec7'],
];
/* ---------- toys: 25 types x 20 colourways ---------- */
const TOY_TYPES = [
  ['ball', 'Ball', '🎾', 'sphere', [...SPG.cats, ...SPG.dogs, ...SPG.mus, ...SPG.prim, ...SPG.big], 7, 26, 'fetch'],
  ['bone', 'Chew Bone', '🦴', 'bone', [...SPG.dogs, 'raccoon', 'fox', 'weasel'], 8, 24, 'toy'],
  ['plush', 'Plush Friend', '🧸', 'plush', [...SPG.cats, ...SPG.dogs, ...SPG.mus, ...SPG.prim, 'rabbit', 'guineapig'], 9, 25, 'toy'],
  ['mouse', 'Toy Mouse', '🐭', 'mouse', SPG.cats.concat(['weasel']), 6, 27, 'lure'],
  ['feather', 'Feather Teaser', '🪶', 'feather', SPG.cats.concat(['weasel', 'skunk']), 8, 30, 'lure'],
  ['rope', 'Rope Tug', '🪢', 'rope', [...SPG.dogs, ...SPG.prim, ...SPG.mus, 'fox'], 7, 24, 'toy'],
  ['frisbee', 'Flying Disc', '🥏', 'disc', [...SPG.dogs, 'fox', 'fennec'], 9, 29, 'fetch'],
  ['puzzle', 'Puzzle Feeder', '🧩', 'cube', [...SPG.dogs, ...SPG.cats, ...SPG.prim, ...SPG.birds, ...SPG.mus, 'deer'], 14, 34, 'toy'],
  ['tunnel', 'Play Tunnel', '🚇', 'tunnel', [...SPG.cats, ...SPG.small, ...SPG.mus], 16, 30, 'toy'],
  ['forage', 'Foraging Cube', '🎲', 'cube', [...SPG.small, ...SPG.birds, 'tortoise'], 8, 26, 'toy'],
  ['chew', 'Chew Block', '🪵', 'block', [...SPG.small, 'capybara'], 5, 22, 'toy'],
  ['jingle', 'Jingle Ball', '🔔', 'bell', [...SPG.cats, ...SPG.birds, ...SPG.small], 5, 24, 'toy'],
  ['mirror', 'Bird Mirror', '🪞', 'mirror', SPG.birds.concat(['monkey']), 8, 22, 'toy'],
  ['swing', 'Perch Swing', '🪃', 'swing', [...SPG.birds, ...SPG.prim, 'glider', 'squirrel'], 12, 28, 'toy'],
  ['ladder', 'Climbing Ladder', '🪜', 'ladder', [...SPG.birds, 'mouse', 'rat', 'hamster', 'lizard', 'glider'], 11, 26, 'toy'],
  ['hut', 'Hide Hut', '🛖', 'dome', [...SPG.small, ...SPG.rept, ...SPG.aqua, ...SPG.mus], 13, 26, 'toy'],
  ['crinkle', 'Crinkle Tube', '🧻', 'tunnel', [...SPG.cats, 'rabbit', 'guineapig', 'ferret', 'weasel'], 6, 25, 'toy'],
  ['kicker', 'Kicker Fish', '🐟', 'fish', SPG.cats.concat(['weasel']), 8, 31, 'lure'],
  ['squeak', 'Squeaky Toy', '🦆', 'plush', [...SPG.dogs, ...SPG.mus, 'fox'], 7, 25, 'toy'],
  ['treatball', 'Treat Ball', '🍬', 'sphere', [...SPG.dogs, ...SPG.cats, ...SPG.small, ...SPG.prim, 'raccoon'], 10, 30, 'toy'],
  ['digbox', 'Dig Box', '⛏️', 'box', [...SPG.dogs, ...SPG.mus, ...SPG.small, 'lizard', 'beardie'], 15, 29, 'toy'],
  ['float', 'Floating Toy', '🛟', 'ring', ['otter', 'capybara', 'axolotl', 'fish', 'tortoise', 'frog'], 9, 26, 'toy'],
  ['bubble', 'Bubble Maker', '🫧', 'bubble', [...SPG.aqua, 'frog', 'otter'], 12, 24, 'toy'],
  ['net', 'Climbing Net', '🕸️', 'net', [...SPG.prim, 'squirrel', 'glider', ...SPG.mus], 18, 32, 'toy'],
  ['snuffle', 'Snuffle Mat', '🧶', 'mat', [...SPG.dogs, ...SPG.cats, 'rabbit', 'guineapig', 'hedgehog', 'chinchilla', ...SPG.prim], 12, 28, 'toy'],
];
const TOY_FLAVORS = ['Classic', 'Deluxe', 'Mini', 'Jumbo', 'Eco', 'Glow', 'Crinkly', 'Squeaky', 'Silent', 'Rugged', 'Soft', 'Vintage', 'Sparkle', 'Scented', 'Pro', 'Travel', 'Smart', 'Chilled', 'Festive', 'Signature'];
(function genToys() {
  TOY_TYPES.forEach(([id, label, emoji, shape, forA, price, fun, play]) => {
    PALETTE.forEach((pal, i) => {
      const fl = TOY_FLAVORS[i]; const ITEM = { id: `toy_${id}_${i}`, cat: 'toy', name: `${pal[0]} ${fl} ${label}`, emoji, price: Math.round(price * (0.8 + i * 0.09)), fun: Math.min(45, fun + (i % 7) - 2), for: uniq(forA.filter(s => SPG_ALL.includes(s))), desc: `${fl} ${label.toLowerCase()} in ${pal[0].toLowerCase()} with ${pal[2] === '#ffffff' ? 'white' : 'contrast'} trim.`, shape, play, c1: pal[1], c2: pal[2], v2: 1 };
      ITEMS.push(ITEM); ITEM_BY_ID[ITEM.id] = ITEM;
    });
  });
  /* laser pointer models (cats and other chasers) */
  const LZ = [['laser_green', 'Green Laser Pointer', '#30ff60', 7, 1.0], ['laser_violet', 'Violet Laser Pointer', '#b060ff', 8, 1.0], ['laser_blue', 'Blue Laser Pointer', '#4080ff', 8, 1.0], ['laser_gold', 'Amber Laser Pointer', '#ffb030', 9, 1.0], ['laser_pro', 'Pro Laser (3 patterns)', '#ff2020', 14, 1.4], ['laser_auto', 'Auto-Pattern Laser Toy', '#ff3030', 20, 1.2]];
  LZ.forEach(([id, name, col, price, sp]) => { const it = { id, cat: 'toy', name, emoji: '🔴', price, fun: 28, for: ['cat', 'wildcat', 'fox', 'fennec', 'weasel'], desc: 'A safe, low-power dot. Always finish with a treat so your pet can catch something real.', laser: col, laserSpeed: sp, v2: 1 }; ITEMS.push(it); ITEM_BY_ID[id] = it; });
  Object.assign(ITEM_BY_ID.laser, { laser: '#ff2020', laserSpeed: 1 }); ITEM_BY_ID.laser.for = uniq(ITEM_BY_ID.laser.for.concat(['wildcat', 'fox', 'fennec']));
})();
/* ---------- beds: 25 styles x 20 fabrics ---------- */
const BED_STYLES = [
  ['donut', 'Donut Cuddler', '🍩', 'round', 4, 22], ['cloud', 'Cloud Pillow', '☁️', 'round', 4, 20], ['cushion', 'Floor Cushion', '🟦', 'rect', 2, 12], ['pad', 'Thin Sleeping Pad', '▭', 'flat', 1, 8],
  ['ortho', 'Orthopedic Bed', '🛏️', 'rect', 5, 40], ['foam', 'Memory Foam Slab', '🧽', 'rect', 5, 38], ['sofa', 'Pet Sofa', '🛋️', 'bolster', 4, 36], ['bolster', 'Bolster Bed', '🛏️', 'bolster', 3, 26],
  ['nest', 'Soft Nest', '🪺', 'bowl', 3, 18], ['bowl', 'Bowl Bed', '🥣', 'bowl', 3, 20], ['basket', 'Wicker Basket Bed', '🧺', 'basket', 3, 24], ['crate', 'Crate Bed', '📦', 'basket', 2, 16],
  ['cave', 'Cozy Cave', '🕳️', 'cave', 4, 28], ['hood', 'Hooded Bed', '🧢', 'cave', 4, 26], ['igloo', 'Igloo', '🛖', 'cave', 3, 30], ['pod', 'Sleep Pod', '🥚', 'cave', 5, 42],
  ['tent', 'Pet Tent', '⛺', 'tent', 3, 25], ['teepee', 'Teepee', '🔺', 'tent', 3, 28], ['canopy', 'Canopy Bed', '👑', 'tent', 5, 55], ['hammock', 'Hammock', '🪢', 'hammock', 3, 20],
  ['sling', 'Sling Lounger', '🪑', 'hammock', 3, 22], ['heated', 'Heated Bed', '🔥', 'rect', 5, 48], ['cool', 'Cooling Mat', '🧊', 'flat', 3, 24], ['log', 'Log Bolster', '🪵', 'bolster', 2, 18], ['travel', 'Travel Mat', '🎒', 'flat', 2, 10],
];
const BED_FABRICS = ['Plush', 'Fleece', 'Sherpa', 'Velvet', 'Canvas', 'Corduroy', 'Tartan', 'Quilted', 'Faux-Fur', 'Linen', 'Denim', 'Waffle', 'Chenille', 'Microfibre', 'Cotton', 'Wool', 'Suede', 'Satin', 'Knit', 'Terry'];
(function genBeds() {
  BED_STYLES.forEach(([id, label, emoji, kind, comfort, price]) => {
    PALETTE.forEach((pal, i) => {
      const it = { id: `bed_${id}_${i}`, cat: 'bed', name: `${pal[0]} ${BED_FABRICS[i]} ${label}`, emoji, price: Math.round(price * (0.85 + i * 0.07)), kind, comfort: Math.min(10, comfort + (i % 3)), for: LAND, c1: pal[1], c2: pal[2], desc: `${BED_FABRICS[i]} ${label.toLowerCase()}. Comfort ${Math.min(10, comfort + (i % 3))}/10: better beds restore energy faster.`, v2: 1 };
      ITEMS.push(it); ITEM_BY_ID[it.id] = it;
    });
  });
})();
/* ---------- wearables: 25 types x 20 colourways, 5 slots ---------- */
const WEAR_SLOTS = { head: '🎩 Head', face: '🕶 Face', neck: '🎀 Neck', body: '🧥 Body', back: '🪽 Back' };
const WEAR_TYPES = [
  ['partyhat', 'Party Hat', '🥳', 'head', 8], ['tophat', 'Top Hat', '🎩', 'head', 16], ['crown', 'Crown', '👑', 'head', 30], ['beanie', 'Beanie', '🧶', 'head', 10], ['headbow', 'Head Bow', '🎀', 'head', 6],
  ['flowers', 'Flower Crown', '🌸', 'head', 12], ['cowboy', 'Cowboy Hat', '🤠', 'head', 15], ['wizard', 'Wizard Hat', '🧙', 'head', 18], ['santa', 'Santa Hat', '🎅', 'head', 12], ['pirate', 'Pirate Hat', '🏴‍☠️', 'head', 17],
  ['chef', 'Chef Hat', '👨‍🍳', 'head', 11], ['halo', 'Halo', '😇', 'head', 14], ['shades', 'Sunglasses', '😎', 'face', 13], ['glasses', 'Round Glasses', '👓', 'face', 12], ['monocle', 'Monocle', '🧐', 'face', 15],
  ['stache', 'Moustache', '👨', 'face', 7], ['bowtie', 'Bow Tie', '🎀', 'neck', 9], ['bandana', 'Bandana', '🧣', 'neck', 8], ['scarf', 'Scarf', '🧣', 'neck', 12], ['medal', 'Medal', '🏅', 'neck', 14],
  ['cape', 'Cape', '🦸', 'body', 22], ['sweater', 'Sweater', '🧥', 'body', 20], ['tutu', 'Tutu', '🩰', 'body', 18], ['wings', 'Wings', '🪽', 'back', 24], ['backpack', 'Backpack', '🎒', 'back', 19],
];
const WEAR_STYLE = ['Classic', 'Royal', 'Festive', 'Sporty', 'Elegant', 'Cosy', 'Punk', 'Retro', 'Fancy', 'Formal', 'Playful', 'Pastel', 'Bold', 'Mystic', 'Heritage', 'Street', 'Gala', 'Neon', 'Dreamy', 'Cosmic'];
(function genWear() {
  WEAR_TYPES.forEach(([id, label, emoji, slot, price]) => {
    PALETTE.forEach((pal, i) => {
      const it = { id: `wear_${id}_${i}`, cat: 'wear', slot, wtype: id, name: `${WEAR_STYLE[i]} ${pal[0]} ${label}`, emoji, price: Math.round(price * (0.8 + i * 0.08)), for: SPG_ALL, c1: pal[1], c2: pal[2], desc: `${label} (${slot}) in ${pal[0].toLowerCase()} with ${WEAR_STYLE[i].toLowerCase()} trim.`, v2: 1 };
      ITEMS.push(it); ITEM_BY_ID[it.id] = it;
    });
  });
})();
/* ---------- 20 behaviour attributes ---------- */
/* each: key, label, emoji, short description of what the attribute does in the game */
const ATTRS = [
  ['bold', 'Boldness', '🦁', 'Approaches strangers and new toys quickly. Bold pets pounce sooner and recover from scares.'],
  ['curious', 'Curiosity', '🔍', 'Investigates new toys and objects. Curious pets lose fun more slowly when given variety.'],
  ['playful', 'Playfulness', '🤸', 'Gains more fun from play, but gets bored faster without it.'],
  ['affection', 'Affection', '💞', 'Bonds faster when you pet and handle them.'],
  ['independent', 'Independence', '🧭', 'Copes with being alone: social need drops more slowly.'],
  ['smart', 'Intelligence', '🧠', 'Learns tricks quickly: training gives more bond and fun.'],
  ['energy', 'Energy', '⚡', 'Burns energy faster but plays harder and moves faster.'],
  ['appetite', 'Appetite', '🍖', 'Gets hungry faster.'],
  ['patience', 'Patience', '⏳', 'Tolerates laser and teaser games before getting frustrated.'],
  ['social', 'Sociability', '🤝', 'Needs company: social need drops faster, with a bigger reward from attention.'],
  ['stubborn', 'Stubbornness', '🪨', 'Sometimes ignores training and refuses unwanted treatment.'],
  ['noise', 'Noise sensitivity', '🔊', 'Gets stressed in storms and loud moments, losing fun and mood.'],
  ['loyal', 'Loyalty', '🐕', 'Bond decays more slowly when you are away.'],
  ['mischief', 'Mischief', '😼', 'Sometimes knocks over the water bowl or makes a mess.'],
  ['agile', 'Agility', '🐈', 'Moves faster and pounces more accurately.'],
  ['calm', 'Calmness', '🧘', 'All needs drop a little more slowly, and stress is lower.'],
  ['vocal', 'Vocalness', '🗣️', 'Calls out often: tells you when it needs something.'],
  ['tidy', 'Tidiness', '🧼', 'Stays cleaner: hygiene drops more slowly.'],
  ['hardy', 'Resilience', '🛡️', 'Loses less health when conditions are poor and rarely falls ill.'],
  ['jealous', 'Jealousy', '💚', 'Gets lonely faster when you have other pets and feels left out.'],
];
const ATTR_BY_KEY = Object.fromEntries(ATTRS.map(a => [a[0], a]));
/* species baselines (offsets from 50) */
const ATTR_BASE = {
  cat: { independent: 18, agile: 20, curious: 12, patience: -6, vocal: 4 }, dog: { loyal: 22, social: 20, affection: 15, smart: 10, independent: -22, energy: 8 }, raccoon: { smart: 18, mischief: 25, curious: 22, tidy: 12 },
  weasel: { energy: 25, mischief: 22, playful: 24, curious: 15, agile: 15 }, possum: { calm: 10, bold: -10, hardy: 12 }, deer: { bold: -20, noise: 22, agile: 18, calm: -5 }, bird: { vocal: 28, smart: 12, social: 12, agile: 8 },
  squirrel: { energy: 22, agile: 25, curious: 15, bold: -4 }, mouse: { bold: -15, noise: 18, social: 10, energy: 12 }, rat: { smart: 20, social: 18, affection: 12, tidy: 10 }, fish: { calm: 20, independent: 20, playful: -25, affection: -25, vocal: -35 },
  hamster: { independent: 15, energy: 10, tidy: -4, social: -15 }, snake: { calm: 25, independent: 30, affection: -22, playful: -22, vocal: -30, patience: 20 }, chinchilla: { agile: 15, noise: 15, tidy: 14, bold: -8 },
  hedgehog: { bold: -15, independent: 20, noise: 10, curious: 5 }, fennec: { energy: 20, vocal: 14, agile: 20, bold: -5 }, glider: { social: 28, agile: 24, jealous: 15, noise: 8 }, axolotl: { calm: 25, independent: 25, playful: -25, vocal: -35 },
  beardie: { calm: 18, affection: 5, tidy: -5, hardy: 8 }, capybara: { calm: 28, social: 22, bold: 8, patience: 20, hardy: 8 }, redpanda: { curious: 14, agile: 12, calm: 5, independent: 12 }, skunk: { stubborn: 12, curious: 12, calm: 8 },
  ape: { smart: 28, curious: 22, mischief: 18, social: 18, affection: 10 }, monkey: { smart: 14, energy: 15, mischief: 25, agile: 22, social: 15 }, lemur: { social: 18, agile: 15, curious: 10 },
  rabbit: { bold: -12, noise: 15, social: 10, tidy: 12, agile: 8 }, guineapig: { vocal: 22, social: 20, bold: -12, calm: 10 }, otter: { playful: 30, energy: 18, smart: 14, mischief: 14 }, kinkajou: { curious: 15, playful: 15, vocal: 10 },
  lizard: { calm: 16, independent: 25, vocal: -28, affection: -15 }, tortoise: { calm: 30, patience: 28, energy: -28, agile: -25, hardy: 15 }, frog: { calm: 18, independent: 22, vocal: 15, affection: -25 }, wallaby: { agile: 18, bold: -5, energy: 10 },
  wildcat: { independent: 22, agile: 25, bold: 12, stubborn: 12 }, gerbil: { energy: 15, social: 15, curious: 12 }, degu: { social: 25, vocal: 20, smart: 8, energy: 10 }, meerkat: { social: 28, bold: 10, vocal: 18, loyal: 10 }, fox: { curious: 15, mischief: 18, independent: 15 },
};
const ATTR_TRAIT = { playful: { playful: 18, energy: 8 }, lazy: { energy: -22, playful: -10, calm: 8 }, greedy: { appetite: 25 }, shy: { bold: -22, social: -8, noise: 10 }, cuddly: { affection: 22, social: 10 }, curious: { curious: 22 }, calm: { calm: 22, noise: -12 }, energetic: { energy: 22, agile: 8 } };
function genAttrs(p) {
  const sp = SPECIES_BY_ID[p.sp]; const base = ATTR_BASE[p.sp] || {}; const tr = ATTR_TRAIT[p.trait] || {}; const a = {};
  for (const [k] of ATTRS) a[k] = clamp(Math.round(50 + (base[k] || 0) + (tr[k] || 0) + (Math.random() + Math.random() + Math.random() - 1.5) * 34), 3, 98);
  return a;
}
const attrMul = (p, k, lo = 0.75, hi = 1.3) => lerp(lo, hi, ((p.attr && p.attr[k]) ?? 50) / 100);
const attrLabel = v => v >= 85 ? 'Extreme' : v >= 70 ? 'High' : v >= 55 ? 'Above average' : v >= 45 ? 'Average' : v >= 30 ? 'Below average' : 'Low';
function attrSummary(p) {
  if (!p.attr) return ''; const e = ATTRS.map(([k, l, em]) => [k, l, em, p.attr[k]]).sort((a, b) => Math.abs(b[3] - 50) - Math.abs(a[3] - 50)).slice(0, 3);
  return e.map(([k, l, em, v]) => `${em} ${v >= 50 ? 'high' : 'low'} ${l.toLowerCase()}`).join(' · ');
}
