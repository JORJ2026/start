/* KEPT Release 1 — generated catalogue: 500 toys, 500 beds, 500 costumes & accessories.
   Produced by Jack Orville Rose Jr. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const NEWS = ['monkey', 'ape', 'lemur', 'rabbit', 'guineapig', 'hedgehog', 'fox', 'skunk', 'otter', 'sloth', 'pig', 'goat', 'exotic'];
  const ALLS = D.ALL_SPECIES.concat(NEWS);
  const SMALL = ['mouse', 'rat', 'hamster', 'chinchilla', 'rabbit', 'guineapig', 'hedgehog', 'squirrel'];
  const PRIM = ['monkey', 'ape', 'lemur'];
  const MID = ['cat', 'weasel', 'possum', 'raccoon', 'fox', 'skunk', 'rabbit', 'otter', 'sloth'];
  const BIG = ['dog', 'deer', 'pig', 'goat', 'fox'];
  const G = {
    cat: ['cat'], dog: ['dog'], cd: ['cat', 'dog'], pred: ['cat', 'weasel', 'fox', 'skunk'], small: SMALL, bird: ['bird'], fish: ['fish'], snake: ['snake'], prim: PRIM, hoof: ['deer', 'goat', 'pig'],
    omni: ['raccoon', 'possum', 'fox', 'skunk', 'otter', 'weasel'], all: ALLS, ground: ALLS.filter(s => ['fish', 'bird', 'snake'].indexOf(s) < 0), fur: ALLS.filter(s => ['fish', 'snake', 'bird'].indexOf(s) < 0), mid: MID, big: BIG
  };
  const mk = (id, name, cat, price, f, extra) => Object.assign({ id, name, cat, price: Math.max(2, Math.round(price)), uses: 0, for: f }, extra);

  /* ---------------- 500 toys ---------------- */
  // [name, group, fun, price]
  const TB = [
    ['Feather Teaser', 'cat', 22, 9], ['Catnip Mouse', 'cat', 20, 6], ['Crinkle Ball', 'cat', 16, 4], ['Kicker Fish', 'cat', 21, 10], ['Ball Track Tower', 'cat', 24, 16], ['Sparkle Pom-poms', 'cat', 14, 4], ['String Mouse', 'cat', 18, 7], ['Spring Coil Pack', 'cat', 15, 5], ['Treat Puzzle Ball', 'cat', 26, 14], ['Jingle Bell Ball', 'cat', 16, 5],
    ['Tennis Ball', 'dog', 18, 4], ['Flying Disc', 'dog', 22, 8], ['Rubber Bone', 'dog', 18, 7], ['Squeaker Plush', 'dog', 20, 9], ['Tug Ring', 'dog', 21, 8], ['Rope Knot', 'dog', 19, 6], ['Treat Dispenser Ball', 'dog', 26, 15], ['Fetch Stick', 'dog', 17, 5], ['Snuffle Mat', 'dog', 25, 14], ['Water Floater', 'dog', 20, 10],
    ['Chew Block', 'small', 14, 4], ['Hideout Hut', 'small', 18, 9], ['Whisper Wheel', 'small', 22, 18], ['Tunnel Segment', 'small', 18, 8], ['Rope Bridge', 'small', 20, 9], ['Seed Foraging Ball', 'small', 22, 8],
    ['Perch Swing', 'bird', 20, 8], ['Foraging Wheel', 'bird', 24, 12], ['Bell Toy', 'bird', 16, 5], ['Shredder Mat', 'bird', 18, 6], ['Rope Ladder', 'bird', 19, 7],
    ['Floating Ball', 'fish', 14, 5], ['Cave Ornament', 'fish', 16, 9], ['Bubble Curtain', 'fish', 15, 8],
    ['Basking Branch', 'snake', 16, 10], ['Rock Hide', 'snake', 15, 12],
    ['Puzzle Cube', 'prim', 28, 22], ['Vine Swing', 'prim', 26, 20], ['Foraging Log', 'prim', 26, 18], ['Mirror Play Panel', 'prim', 22, 15],
    ['Salt Lick Block', 'hoof', 16, 10], ['Rooting Ball', 'hoof', 22, 12], ['Boomer Ball', 'hoof', 24, 18],
    ['Dabbling Tray', 'omni', 22, 11], ['Latch Puzzle', 'omni', 27, 17], ['Rolling Barrel', 'ground', 20, 13],
    ['Treat Maze', 'fur', 26, 16], ['Enrichment Cube', 'all', 22, 12], ['Crinkle Sack', 'ground', 16, 6], ['Paper Bag Fort', 'fur', 14, 3]
  ];
  const TV = [['Classic', 1, 0], ['Neon', 1.1, 1], ['Glow-in-the-Dark', 1.3, 2], ['Plush', 1.2, 1], ['Eco', 1.1, 0], ['Deluxe', 1.9, 4], ['Mini', 0.7, -2], ['Jumbo', 1.6, 2], ['Haunted', 1.5, 3], ['Golden', 2.4, 5]];
  const toys = [];
  TB.forEach((b, bi) => TV.forEach((v, vi) => toys.push(mk('t5_' + bi + '_' + vi, v[0] + ' ' + b[0], 'toy', b[3] * v[1], G[b[1]], { eff: { fun: b[2] + v[2] }, desc: b[0] + ', ' + v[0].toLowerCase() + ' edition.', gen: 1 }))));

  /* ---------------- 500 beds ---------------- */
  // [name, group, shape, size(0.6-1.6 relative), rest, price]
  const BB = [
    ['Round Cushion', 'cat', 'round', 1, 1.1, 18], ['Donut Bed', 'cat', 'donut', 1, 1.2, 24], ['Cave Bed', 'cat', 'cave', 1, 1.25, 30], ['Igloo', 'cat', 'cave', 1, 1.2, 28], ['Window Hammock', 'cat', 'hammock', 0.9, 1.15, 22], ['Cardboard Box Bed', 'cat', 'box', 1, 1.05, 6], ['Teepee', 'cat', 'tent', 1.1, 1.15, 26], ['Heated Pad', 'cat', 'flat', 0.9, 1.3, 32], ['Wicker Basket', 'cat', 'basket', 1, 1.1, 20], ['Mini Sofa', 'cat', 'bolster', 1.1, 1.2, 38],
    ['Orthopaedic Mat', 'dog', 'flat', 1.4, 1.35, 55], ['Bolster Bed', 'dog', 'bolster', 1.4, 1.3, 48], ['Crate Pad', 'dog', 'flat', 1.3, 1.1, 20], ['Nest Bed', 'dog', 'donut', 1.4, 1.25, 42], ['Pillow Bed', 'dog', 'round', 1.3, 1.15, 28], ['Kennel Mat', 'dog', 'flat', 1.2, 1.05, 14], ['Raised Cot', 'dog', 'hammock', 1.4, 1.2, 36], ['Couch Lounger', 'dog', 'bolster', 1.5, 1.3, 70], ['Burrow Blanket', 'dog', 'cave', 1.3, 1.25, 40], ['Wooden Dog House', 'dog', 'tent', 1.7, 1.2, 90],
    ['Hanging Hammock', 'small', 'hammock', 0.6, 1.15, 8], ['Coconut Hide', 'small', 'cave', 0.6, 1.1, 7], ['Wooden House', 'small', 'tent', 0.7, 1.15, 12], ['Pouch Nest', 'small', 'round', 0.6, 1.2, 9], ['Fleece Sack', 'small', 'cave', 0.6, 1.2, 8], ['Hay Nest', 'small', 'donut', 0.7, 1.1, 5],
    ['Snuggle Hut', 'bird', 'cave', 0.6, 1.15, 12], ['Nest Basket', 'bird', 'basket', 0.6, 1.1, 10], ['Perch Pillow', 'bird', 'round', 0.5, 1.1, 8],
    ['Heated Hide', 'snake', 'cave', 0.9, 1.2, 22], ['Cork Bark Hide', 'snake', 'tent', 0.9, 1.1, 14], ['Basking Rock Pad', 'snake', 'flat', 0.8, 1.15, 18],
    ['Fern Nest', 'prim', 'donut', 1.2, 1.2, 32], ['Hammock Net', 'prim', 'hammock', 1.2, 1.2, 36], ['Platform Bed', 'prim', 'flat', 1.3, 1.15, 40], ['Tree Pod', 'prim', 'cave', 1.2, 1.25, 55],
    ['Straw Pad', 'hoof', 'flat', 1.7, 1.15, 30], ['Rubber Mat', 'hoof', 'flat', 1.6, 1.1, 24], ['Shelter Stall Bed', 'hoof', 'tent', 1.8, 1.2, 70],
    ['Mud Bank Bed', 'omni', 'donut', 1.1, 1.15, 20], ['Den Box', 'omni', 'box', 1.1, 1.2, 28], ['Burrow Bed', 'omni', 'cave', 1.1, 1.25, 34],
    ['Cloud Cushion', 'fur', 'round', 1.1, 1.2, 26], ['Ring Bed', 'fur', 'donut', 1.1, 1.2, 30], ['Quilted Mat', 'fur', 'flat', 1.1, 1.1, 18], ['Tunnel Bed', 'fur', 'cave', 1.0, 1.2, 25], ['Cosy Crate', 'fur', 'box', 1.1, 1.1, 16],
    ['Floating Plant Bed', 'fish', 'round', 0.5, 1.05, 10], ['Reed Hide', 'fish', 'tent', 0.5, 1.05, 8], ['Shell Bed', 'ground', 'round', 1.0, 1.2, 30]
  ];
  const BM = [['Cotton', '#cfc6b4', 0, 1], ['Fleece', '#e8dcc8', 0.03, 1.1], ['Velvet', '#7a2a3e', 0.05, 1.3], ['Wool', '#9a8a70', 0.04, 1.2], ['Memory Foam', '#4a6a8a', 0.08, 1.6], ['Wicker', '#b8935a', 0.01, 1.1], ['Denim', '#3a5a8a', 0.02, 1], ['Faux Fur', '#d8d0c4', 0.06, 1.5], ['Silk', '#c0a0d0', 0.04, 1.7], ['Cloud', '#f4f2ee', 0.1, 2]];
  const beds = [];
  BB.forEach((b, bi) => BM.forEach((m, mi) => beds.push(mk('b5_' + bi + '_' + mi, m[0] + ' ' + b[0], 'bed', b[5] * m[3], G[b[1]], { shape: b[2], size: b[3], col: m[1], rest: +(b[4] + m[2]).toFixed(2), desc: b[0] + ' in ' + m[0].toLowerCase() + '. Rest x' + (b[4] + m[2]).toFixed(2) + ' while sleeping.', gen: 1 }))));

  /* ---------------- 500 costumes ---------------- */
  // [name, slot, kind, group, price]
  const WB = [
    ['Top Hat', 'head', 'tophat', 12], ['Party Hat', 'head', 'party', 5], ['Crown', 'head', 'crown', 18], ['Beanie', 'head', 'beanie', 7], ['Witch Hat', 'head', 'witch', 10], ['Santa Hat', 'head', 'santa', 8], ['Halo', 'head', 'halo', 14], ['Bunny Ears', 'head', 'bunny', 6],
    ['Bow', 'neck', 'bow', 4], ['Bow Tie', 'neck', 'bowtie', 5], ['Bandana', 'neck', 'bandana', 5], ['Scarf', 'neck', 'scarf', 8], ['Ribbon', 'neck', 'ribbon', 3],
    ['Sweater', 'body', 'sweater', 16], ['Cape', 'body', 'cape', 14], ['Tutu', 'body', 'tutu', 12], ['T-shirt', 'body', 'tee', 9], ['Vest', 'body', 'vest', 11], ['Raincoat', 'body', 'rain', 15], ['Tuxedo', 'body', 'tux', 22],
    ['Wings', 'back', 'wings', 20], ['Backpack', 'back', 'pack', 13],
    ['Glasses', 'face', 'glasses', 8], ['Masquerade Mask', 'face', 'mask', 12], ['Moustache', 'face', 'stache', 4]
  ];
  const WC = [['Crimson', '#b3262e'], ['Scarlet', '#e0442f'], ['Orange', '#e8842a'], ['Amber', '#e0a424'], ['Gold', '#d4af37'], ['Lemon', '#f2e04a'], ['Lime', '#9acd32'], ['Forest', '#2f7a3f'], ['Teal', '#1f8a8a'], ['Aqua', '#3ac8d8'], ['Sky', '#5aa8e8'], ['Royal', '#2a4aa8'], ['Navy', '#1a2650'], ['Violet', '#7a3ad0'], ['Plum', '#6a2a5a'], ['Pink', '#f08ab8'], ['Rose', '#d8607a'], ['Ivory', '#f0ead8'], ['Silver', '#b8bcc4'], ['Midnight', '#16161c']];
  const SLOTFOR = { head: 'fur', neck: 'fur', body: 'ground', back: 'fur', face: 'fur' };
  const wear = [];
  WB.forEach((b, bi) => WC.forEach((c, ci) => wear.push(mk('w5_' + bi + '_' + ci, c[0] + ' ' + b[0], 'wear', b[3] * (ci >= 18 ? 1.5 : 1), G.fur.concat(['bird']), { slot: b[1], kind: b[2], col: c[1], desc: b[1].toUpperCase() + ' · a ' + c[0].toLowerCase() + ' ' + b[0].toLowerCase() + ' for your pet.', gen: 1 }))));

  D.CATALOG = { toys, beds, wear, counts: { toys: toys.length, beds: beds.length, wear: wear.length } };
  [].concat(toys, beds, wear).forEach(i => { D.items.push(i); D.itemById[i.id] = i; });
  // the laser pointer works for more animals
  if (D.itemById.toy_laser) { D.itemById.toy_laser.for = ['cat', 'dog', 'weasel', 'fox', 'skunk', 'raccoon', 'otter']; D.itemById.toy_laser.desc = 'A red dot to chase. Finish with a real toy to catch.'; }
})(window.K);
