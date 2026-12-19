// StreetIllegalRally — game data
// Produced by Jack Orville Rose Jr
export const TITLE = 'StreetIllegalRally';
export const PRODUCER = 'Produced by Jack Orville Rose Jr';

// mu: grip, roll: rolling resistance (g), drag: speed-proportional drag (1/s), dust: [color, amount]
export const SURF = {
  tarmac:  { mu: 1.05, roll: 0.012, drag: 0.00, dust: [0x999999, 0.0], label: 'Tarmac' },
  gravel:  { mu: 0.84, roll: 0.028, drag: 0.01, dust: [0xd8cdb4, 1.0], label: 'Gravel' },
  dirt:    { mu: 0.80, roll: 0.032, drag: 0.012, dust: [0xc99a72, 1.0], label: 'Dirt' },
  sand:    { mu: 0.66, roll: 0.060, drag: 0.03, dust: [0xd8bb85, 1.2], label: 'Sand' },
  snow:    { mu: 0.52, roll: 0.045, drag: 0.02, dust: [0xf4f8ff, 0.9], label: 'Snow' },
  mud:     { mu: 0.58, roll: 0.075, drag: 0.04, dust: [0x4a3524, 0.6], label: 'Mud' },
  fairway: { mu: 0.88, roll: 0.022, drag: 0.008, dust: [0x7fae55, 0.25], label: 'Fairway' },
  ice:     { mu: 0.30, roll: 0.010, drag: 0.00, dust: [0xffffff, 0.1], label: 'Ice' },
  puddle:  { mu: 0.62, roll: 0.050, drag: 0.07, dust: [0xcfe6f2, 0.0], label: 'Standing water' },
  looseg:  { mu: 0.68, roll: 0.030, drag: 0.01, dust: [0xb8b0a0, 0.9], label: 'Loose gravel' },
  leaves:  { mu: 0.60, roll: 0.030, drag: 0.01, dust: [0xb87a3a, 0.3], label: 'Wet leaves' },
  oil:     { mu: 0.42, roll: 0.012, drag: 0.00, dust: [0x333333, 0.0], label: 'Oil' },
  wood:    { mu: 0.90, roll: 0.015, drag: 0.00, dust: [0x8a6a48, 0.0], label: 'Planks' },
  // off-road surfaces
  grass:   { mu: 0.70, roll: 0.060, drag: 0.16, dust: [0x6f9a4a, 0.35], label: 'Rough' },
  scrub:   { mu: 0.66, roll: 0.070, drag: 0.17, dust: [0xb89a6a, 0.9], label: 'Scrub' },
  deepsnow:{ mu: 0.42, roll: 0.110, drag: 0.25, dust: [0xffffff, 1.0], label: 'Deep snow' },
  dune:    { mu: 0.55, roll: 0.100, drag: 0.22, dust: [0xd8bb85, 1.3], label: 'Soft sand' },
};

export const TOD = {
  day:      { el: 50, az: 140, sun: 0xfff1dc, sunI: 4.6, hemiI: 1.25, sky: 0x9cc4ea, gnd: 0x6a6048, fog: 0xc4d8e8, fogN: 140, fogF: 1400, exp: 0.5, turb: 6, ray: 2.2 },
  dawn:     { el: 9,  az: 80,  sun: 0xffc9a0, sunI: 2.8, hemiI: 0.95, sky: 0xb0b6d6, gnd: 0x5a5048, fog: 0xd8c4c2, fogN: 60, fogF: 800, exp: 0.68, turb: 8, ray: 2.6 },
  dusk:     { el: 7,  az: 250, sun: 0xffa868, sunI: 3.2, hemiI: 0.95, sky: 0xa9a3c8, gnd: 0x5a4a40, fog: 0xe6b890, fogN: 80, fogF: 1000, exp: 0.7, turb: 9, ray: 3.0 },
  overcast: { el: 45, az: 160, sun: 0xdfe6ee, sunI: 0.9, hemiI: 1.5, sky: 0xb8c0c8, gnd: 0x60605a, fog: 0xaeb6bc, fogN: 50, fogF: 650, exp: 0.52, turb: 20, ray: 0.6 },
  morning:  { el: 27, az: 100, sun: 0xffe8c8, sunI: 4.0, hemiI: 1.15, sky: 0xa6c4e6, gnd: 0x645a48, fog: 0xcbdbe6, fogN: 110, fogF: 1250, exp: 0.52, turb: 5, ray: 2.0 },
  afternoon:{ el: 34, az: 215, sun: 0xfff0d0, sunI: 4.4, hemiI: 1.2, sky: 0x9cc0e8, gnd: 0x6a6048, fog: 0xc8d6e2, fogN: 130, fogF: 1350, exp: 0.5, turb: 6, ray: 2.3 },
  golden:   { el: 14, az: 240, sun: 0xffc078, sunI: 3.8, hemiI: 1.0, sky: 0xb0acc8, gnd: 0x5e5040, fog: 0xe8c8a0, fogN: 90, fogF: 1150, exp: 0.62, turb: 8, ray: 2.8 },
  twilight: { el: 2,  az: 255, sun: 0xff9a70, sunI: 1.3, hemiI: 0.62, sky: 0x6a709a, gnd: 0x2a2a30, fog: 0x6a6a86, fogN: 50, fogF: 750, exp: 0.82, turb: 10, ray: 3.5 },
  faerie:   { el: 6,  az: 230, sun: 0xff9ad8, sunI: 2.2, hemiI: 1.05, sky: 0x9a7ad8, gnd: 0x3a3050, fog: 0xb89ad8, fogN: 50, fogF: 720, exp: 0.78, turb: 10, ray: 3.4 },
  ember:    { el: 5,  az: 260, sun: 0xff6a2a, sunI: 3.0, hemiI: 0.8, sky: 0xa0605a, gnd: 0x3a2018, fog: 0xc8603a, fogN: 50, fogF: 760, exp: 0.75, turb: 16, ray: 3.8 },
  moonlit:  { el: 42, az: 150, sun: 0xb8c8ff, sunI: 1.3, hemiI: 0.62, sky: 0x2c3a6a, gnd: 0x10141c, fog: 0x1a2440, fogN: 40, fogF: 540, exp: 0.85, night: true },
  night:    { el: 38, az: 200, sun: 0x8fa8ff, sunI: 0.75, hemiI: 0.42, sky: 0x24304f, gnd: 0x0a0c10, fog: 0x070a12, fogN: 30, fogF: 420, exp: 0.75, night: true },
};

const S = (name, seed, len, twist, tod, wx, surf, extra) => Object.assign({ name, seed, len, twist, tod, wx, surf }, extra || {});

export const WORLDS = [
  { id: 'usa', name: 'Pinehollow Country Club', country: 'USA', code: 'US',
    blurb: 'Manicured fairways, cart paths, bunkers and ponds. Keep it off the greens.',
    terrain: { amp: 9, scale: 240, ridge: 0, rim: 22, micro: 0.25 },
    ground: { a: 0x2f5422, b: 0x41682a, c: 0x6a7a36, rock: 0x7a756b, dirt: 0x8a7350 },
    off: 'grass', flora: [['oak', 0.55], ['pine', 0.35], ['bush', 0.35], ['palm', 0.08]], tuft: 0x5c8a38,
    water: 0.18, extras: ['golfflag', 'bunker'], hw: 5.2,
    stages: [
      S('Front Nine Sprint', 1101, 1500, 0.62, 'day', 'clear', [[0, 'fairway']]),
      S('Cart Path Classic', 1102, 1900, 0.82, 'dusk', 'clear', [[0, 'tarmac'], [0.45, 'fairway'], [0.8, 'tarmac']], { hw: 3.4 }),
      S('The Back Nine', 1103, 2300, 0.72, 'dawn', 'fog', [[0, 'fairway'], [0.6, 'sand'], [0.72, 'fairway']]),
    ] },
  { id: 'sco', name: 'Glen Mhor Links', country: 'Scotland', code: 'SC',
    blurb: 'Wind-scoured highland links. Gravel, heather and horizontal rain.',
    terrain: { amp: 26, scale: 320, ridge: 0.35, rim: 70, micro: 0.5 },
    ground: { a: 0x5a6a34, b: 0x70703a, c: 0x6a4a5a, rock: 0x6b6b6e, dirt: 0x6e6250 },
    off: 'grass', flora: [['bush', 0.9], ['rock', 0.5], ['pine', 0.12], ['heather', 0.9]], tuft: 0x7a7a3c,
    water: 0.12, extras: ['sheep'], hw: 3.3,
    stages: [
      S('Heather Run', 1201, 1700, 0.75, 'overcast', 'clear', [[0, 'gravel']]),
      S('Loch Road', 1202, 2100, 0.7, 'overcast', 'rain', [[0, 'tarmac'], [0.5, 'gravel']]),
      S('Old Course Gale', 1203, 2500, 0.88, 'dusk', 'clear', [[0, 'gravel'], [0.35, 'fairway'], [0.6, 'gravel']]),
    ] },
  { id: 'fin', name: 'Järvimaa Forest', country: 'Finland', code: 'FI',
    blurb: 'Flat-out gravel between the birches. The crests here are called yumps.',
    terrain: { amp: 12, scale: 200, ridge: 0, rim: 20, micro: 0.4 },
    ground: { a: 0x3d6030, b: 0x557238, c: 0x6a7a44, rock: 0x77746c, dirt: 0x9a8a6c },
    off: 'grass', flora: [['birch', 0.7], ['pine', 0.9], ['spruce', 0.5], ['bush', 0.3], ['rock', 0.15]], tuft: 0x55803a,
    water: 0.22, jumps: 2.2, hw: 3.4,
    stages: [
      S('Koivu Flat-Out', 1301, 1800, 0.45, 'day', 'clear', [[0, 'gravel']]),
      S('Lakeside Yumps', 1302, 2200, 0.55, 'dusk', 'clear', [[0, 'gravel']]),
      S('Midnight Sun', 1303, 2700, 0.6, 'dawn', 'clear', [[0, 'gravel']]),
    ] },
  { id: 'ken', name: 'Savanna Plains', country: 'Kenya', code: 'KE',
    blurb: 'Red dirt, acacia shade and dust you can taste. The original endurance test.',
    terrain: { amp: 8, scale: 300, ridge: 0, rim: 30, micro: 0.5 },
    ground: { a: 0xa89548, b: 0xb8a458, c: 0x8a7a3a, rock: 0x8a6a50, dirt: 0xa85a34 },
    off: 'scrub', flora: [['acacia', 0.3], ['bush', 0.5], ['rock', 0.3], ['deadtree', 0.08]], tuft: 0xb8a050,
    hw: 3.6,
    stages: [
      S('Acacia Dash', 1401, 1700, 0.5, 'day', 'clear', [[0, 'dirt']]),
      S('Red Dust Run', 1402, 2300, 0.62, 'dusk', 'clear', [[0, 'dirt']]),
      S('Rift Valley Rocks', 1403, 2700, 0.78, 'day', 'clear', [[0, 'dirt'], [0.4, 'gravel'], [0.7, 'dirt']], { amp: 2.2 }),
    ] },
  { id: 'fra', name: "Col d'Alpine", country: 'France', code: 'FR',
    blurb: 'Hairpin after hairpin of mountain tarmac. Ice lurks in the shadows.',
    terrain: { amp: 55, scale: 380, ridge: 0.6, rim: 140, micro: 0.5 },
    ground: { a: 0x4f6a38, b: 0x66783e, c: 0x7c7a5a, rock: 0x86827c, dirt: 0x77705f, snowline: 0.62 },
    off: 'grass', flora: [['spruce', 0.7], ['pine', 0.5], ['rock', 0.5], ['bush', 0.2]], tuft: 0x5a7a3c,
    hw: 3.1,
    stages: [
      S('Col Climb', 1501, 1800, 1.0, 'day', 'clear', [[0, 'tarmac']]),
      S('Ice on the Pass', 1502, 2200, 0.95, 'overcast', 'snow', [[0, 'tarmac'], [0.3, 'snow'], [0.55, 'tarmac'], [0.8, 'snow']]),
      S('Night of the Long Mowers', 1503, 2600, 1.0, 'night', 'clear', [[0, 'tarmac']]),
    ] },
  { id: 'swe', name: 'Snöland', country: 'Sweden', code: 'SE',
    blurb: 'Packed snow, frozen pines and nowhere to hide. Studs strongly advised.',
    terrain: { amp: 14, scale: 230, ridge: 0, rim: 30, micro: 0.35 },
    ground: { a: 0xe9eef4, b: 0xf6f8fb, c: 0xdde6ee, rock: 0x8a8d92, dirt: 0xd6dde6, snowAll: true },
    off: 'deepsnow', flora: [['spruce', 1.1, 'snow'], ['pine', 0.5, 'snow'], ['birch', 0.25, 'bare'], ['rock', 0.1]], tuft: null,
    hw: 3.5, jumps: 1.3,
    stages: [
      S('Frozen Forest', 1601, 1700, 0.55, 'day', 'clear', [[0, 'snow']]),
      S('Snowbank Slalom', 1602, 2100, 0.8, 'overcast', 'snow', [[0, 'snow']]),
      S('Northern Night', 1603, 2600, 0.65, 'night', 'clear', [[0, 'snow']]),
    ] },
  { id: 'aus', name: 'Red Centre', country: 'Australia', code: 'AU',
    blurb: 'Endless red earth, gum trees and soft sand that swallows the careless.',
    terrain: { amp: 6, scale: 340, ridge: 0, rim: 16, micro: 0.6 },
    ground: { a: 0xb5603a, b: 0xc47444, c: 0xa8824e, rock: 0x9a5a3c, dirt: 0xc0623a },
    off: 'dune', flora: [['gum', 0.3], ['bush', 0.6, 'dry'], ['rock', 0.3], ['deadtree', 0.1]], tuft: 0xb8a468,
    hw: 3.8,
    stages: [
      S('Outback Blast', 1701, 1900, 0.4, 'day', 'clear', [[0, 'dirt']]),
      S('Billabong Bends', 1702, 2300, 0.72, 'dusk', 'clear', [[0, 'dirt'], [0.5, 'sand'], [0.7, 'dirt']], { water: 0.16 }),
      S('Dust Devil', 1703, 2800, 0.6, 'day', 'clear', [[0, 'sand'], [0.3, 'dirt'], [0.75, 'sand']]),
    ] },
  { id: 'jpn', name: 'Sakura Pass', country: 'Japan', code: 'JP',
    blurb: 'Narrow touge tarmac under cherry blossom. Precision beats power.',
    terrain: { amp: 40, scale: 300, ridge: 0.45, rim: 110, micro: 0.4 },
    ground: { a: 0x47703a, b: 0x5f8040, c: 0x6f7a4a, rock: 0x7b7972, dirt: 0x6f6654 },
    off: 'grass', flora: [['sakura', 0.5], ['spruce', 0.6], ['maple', 0.25], ['bush', 0.4], ['rock', 0.2]], tuft: 0x5a8040,
    hw: 3.0, extras: ['lantern'],
    stages: [
      S('Blossom Touge', 1801, 1800, 0.95, 'day', 'clear', [[0, 'tarmac']]),
      S('Cedar Hairpins', 1802, 2200, 1.0, 'overcast', 'rain', [[0, 'tarmac']]),
      S('Lantern Night', 1803, 2600, 0.9, 'night', 'clear', [[0, 'tarmac']]),
    ] },
  { id: 'mex', name: 'Sierra Caliente', country: 'Mexico', code: 'MX',
    blurb: 'High-altitude gravel through cactus canyons, with jumps to match.',
    terrain: { amp: 30, scale: 300, ridge: 0.5, rim: 90, micro: 0.6 },
    ground: { a: 0xb09060, b: 0xc0a070, c: 0x9a8858, rock: 0xa06a48, dirt: 0xb89468 },
    off: 'scrub', flora: [['cactus', 0.55], ['bush', 0.5, 'dry'], ['rock', 0.55], ['deadtree', 0.05]], tuft: 0xa89a5a,
    hw: 3.5, jumps: 1.6,
    stages: [
      S('Cactus Canyon', 1901, 1900, 0.7, 'day', 'clear', [[0, 'gravel']]),
      S('Mesa Jump', 1902, 2400, 0.6, 'dusk', 'clear', [[0, 'gravel']]),
      S('El Brinco', 1903, 2900, 0.8, 'dawn', 'clear', [[0, 'dirt'], [0.5, 'gravel']]),
    ] },
  { id: 'nzl', name: 'Kiwi Hills', country: 'New Zealand', code: 'NZ',
    blurb: 'Flowing gravel over emerald hills. Mind the sheep.',
    terrain: { amp: 30, scale: 260, ridge: 0.1, rim: 60, micro: 0.3 },
    ground: { a: 0x4f8a34, b: 0x68a040, c: 0x86a84a, rock: 0x77756c, dirt: 0x8f8060 },
    off: 'grass', flora: [['oak', 0.2], ['bush', 0.35], ['fern', 0.5], ['pine', 0.15]], tuft: 0x62a03c,
    hw: 3.4, extras: ['sheep'], water: 0.1,
    stages: [
      S('Sheep Station', 2001, 2000, 0.65, 'day', 'clear', [[0, 'gravel']]),
      S('Coast Road Camber', 2002, 2500, 0.75, 'overcast', 'rain', [[0, 'gravel'], [0.55, 'mud'], [0.7, 'gravel']]),
      S('Long White Cloud', 2003, 3000, 0.7, 'dawn', 'fog', [[0, 'gravel']]),
    ] },
  { id: 'isl', name: 'Svartsandur Highlands', country: 'Iceland', code: 'IS',
    blurb: 'Black volcanic gravel, moss and steam. Nothing grows tall enough to hide behind.',
    terrain: { amp: 34, scale: 340, ridge: 0.4, rim: 120, micro: 0.7 },
    ground: { a: 0x4a5a34, b: 0x3a3c38, c: 0x5a6a3a, rock: 0x2c2c30, dirt: 0x34343a },
    off: 'scrub', flora: [['rock', 0.9], ['heather', 0.5], ['bush', 0.15]], tuft: 0x6a7a3c, water: 0.14, hw: 3.4, jumps: 1.2,
    stages: [S('Black Sand Sprint', 2101, 1700, 0.55, 'overcast', 'clear', [[0, 'gravel']]), S('Geyser Gate', 2102, 2100, 0.7, 'day', 'mist', [[0, 'gravel']]), S('Lava Field', 2103, 2400, 0.8, 'dusk', 'clear', [[0, 'gravel'], [0.5, 'dirt']]), S('Glacier Road', 2104, 2700, 0.65, 'overcast', 'snow', [[0, 'gravel'], [0.4, 'snow'], [0.75, 'gravel']]), S('Midnight Aurora', 2105, 3000, 0.7, 'night', 'clear', [[0, 'gravel']])] },
  { id: 'ita', name: 'Colline Bianche', country: 'Italy', code: 'IT',
    blurb: 'White gravel roads between cypress rows, and tarmac that turns to marbles at the edges.',
    terrain: { amp: 22, scale: 260, ridge: 0.1, rim: 50, micro: 0.4 },
    ground: { a: 0x8a8a3c, b: 0xa89a4a, c: 0x6a7a34, rock: 0x9a9080, dirt: 0xd8d0b8 },
    off: 'grass', flora: [['spruce', 0.35], ['oak', 0.3], ['bush', 0.5, 'dry'], ['rock', 0.15]], tuft: 0xb0a050, hw: 3.3,
    stages: [S('Strade Bianche', 2201, 1800, 0.7, 'day', 'clear', [[0, 'gravel']]), S('Cypress Avenue', 2202, 2000, 0.6, 'dusk', 'clear', [[0, 'tarmac'], [0.5, 'gravel']]), S('Vineyard Terraces', 2203, 2300, 0.95, 'day', 'clear', [[0, 'tarmac']]), S('Hilltop Borgo', 2204, 2600, 0.9, 'dawn', 'mist', [[0, 'gravel'], [0.6, 'tarmac']]), S('Notte Toscana', 2205, 2900, 0.85, 'night', 'clear', [[0, 'tarmac'], [0.4, 'gravel'], [0.8, 'tarmac']])] },
  { id: 'arg', name: 'Pampa Alta', country: 'Argentina', code: 'AR',
    blurb: 'Fast, rough gravel under enormous skies, with water splashes to wake you up.',
    terrain: { amp: 38, scale: 360, ridge: 0.5, rim: 130, micro: 0.6 },
    ground: { a: 0x8a8448, b: 0x9a9050, c: 0x70703a, rock: 0x8a7a6a, dirt: 0xa89678 },
    off: 'scrub', flora: [['bush', 0.7, 'dry'], ['rock', 0.5], ['deadtree', 0.08], ['gum', 0.1]], tuft: 0xa8a05a, water: 0.16, hw: 3.6, jumps: 1.5,
    stages: [S('El Condor', 2301, 1900, 0.75, 'day', 'clear', [[0, 'gravel']]), S('Rio Seco', 2302, 2200, 0.6, 'dusk', 'clear', [[0, 'gravel'], [0.5, 'dirt']]), S('Mina Clavero', 2303, 2500, 0.9, 'overcast', 'mist', [[0, 'gravel']]), S('Pampa de Achala', 2304, 2800, 0.5, 'day', 'clear', [[0, 'dirt'], [0.3, 'gravel']]), S('Cumbre Final', 2305, 3100, 0.8, 'dawn', 'clear', [[0, 'gravel']])] },
  { id: 'can', name: 'Maple Ridge', country: 'Canada', code: 'CA',
    blurb: 'Logging roads through blazing autumn maples, between a hundred cold lakes.',
    terrain: { amp: 18, scale: 230, ridge: 0, rim: 40, micro: 0.4 },
    ground: { a: 0x4a6a30, b: 0x6a7a38, c: 0x8a7a3a, rock: 0x77746c, dirt: 0x8a7a60 },
    off: 'grass', flora: [['maple', 0.9], ['spruce', 0.6], ['birch', 0.4], ['bush', 0.3], ['rock', 0.2]], tuft: 0x6a8a3a, water: 0.22, hw: 3.5, jumps: 1.4,
    stages: [S('Logging Road 9', 2401, 1800, 0.55, 'day', 'clear', [[0, 'gravel']]), S('Beaver Dam', 2402, 2100, 0.7, 'overcast', 'drizzle', [[0, 'gravel'], [0.5, 'mud'], [0.65, 'gravel']]), S('Red Leaf Run', 2403, 2400, 0.65, 'dusk', 'clear', [[0, 'gravel']]), S('First Frost', 2404, 2700, 0.75, 'dawn', 'mist', [[0, 'gravel'], [0.6, 'tarmac']]), S('Moose Crossing', 2405, 3000, 0.6, 'night', 'clear', [[0, 'gravel']])] },
  { id: 'gre', name: 'Olive Mountain', country: 'Greece', code: 'GR',
    blurb: 'Rock-strewn mountain gravel in blinding heat. The car-breaker.',
    terrain: { amp: 40, scale: 300, ridge: 0.55, rim: 110, micro: 0.8 },
    ground: { a: 0x9a9060, b: 0xa89a68, c: 0x7a8048, rock: 0xb0a898, dirt: 0xc0b090 },
    off: 'scrub', flora: [['oak', 0.25], ['bush', 0.6, 'dry'], ['rock', 0.9], ['spruce', 0.1]], tuft: 0xa8a060, hw: 3.3,
    stages: [S('Goat Track', 2501, 1800, 0.9, 'day', 'clear', [[0, 'gravel']]), S('Marble Quarry', 2502, 2100, 0.8, 'day', 'dust', [[0, 'gravel'], [0.5, 'dirt']]), S('Temple Road', 2503, 2400, 0.95, 'dusk', 'clear', [[0, 'tarmac'], [0.4, 'gravel']]), S('Olive Groves', 2504, 2700, 0.7, 'dawn', 'clear', [[0, 'dirt']]), S('Thunder of Zeus', 2505, 3000, 0.85, 'overcast', 'storm', [[0, 'gravel']])] },
  { id: 'mar', name: 'Erg Dunes', country: 'Morocco', code: 'MA',
    blurb: 'Soft sand, hard piste and palm oases. Paddles strongly advised.',
    terrain: { amp: 14, scale: 220, ridge: 0.2, rim: 40, micro: 0.5 },
    ground: { a: 0xd8b070, b: 0xe0bc80, c: 0xc89c5a, rock: 0xa87a50, dirt: 0xc8a068 },
    off: 'dune', flora: [['palm', 0.25], ['bush', 0.3, 'dry'], ['rock', 0.3], ['deadtree', 0.05]], tuft: 0xb8a060, hw: 3.8, jumps: 1.6,
    stages: [S('Oasis Dash', 2601, 1800, 0.5, 'day', 'clear', [[0, 'sand']]), S('Hard Piste', 2602, 2200, 0.45, 'day', 'clear', [[0, 'dirt']]), S('Sirocco', 2603, 2500, 0.6, 'dusk', 'dust', [[0, 'sand'], [0.5, 'dirt']]), S('Kasbah Climb', 2604, 2800, 0.9, 'dawn', 'clear', [[0, 'dirt'], [0.6, 'tarmac']]), S('Dune Sea by Night', 2605, 3100, 0.55, 'night', 'clear', [[0, 'sand']])] },
  { id: 'nor', name: 'Fjordveien', country: 'Norway', code: 'NO',
    blurb: 'Ice-edged tarmac and snow above a black fjord. Beautiful, and unforgiving.',
    terrain: { amp: 46, scale: 340, ridge: 0.5, rim: 150, micro: 0.4 },
    ground: { a: 0xe6ecf2, b: 0xf4f6fa, c: 0xd8e2ea, rock: 0x6a6e74, dirt: 0xd0d8e2, snowAll: true },
    off: 'deepsnow', flora: [['spruce', 0.9, 'snow'], ['pine', 0.4, 'snow'], ['rock', 0.3], ['birch', 0.2, 'bare']], tuft: null, water: 0.12, hw: 3.3,
    stages: [S('Fjord Edge', 2701, 1800, 0.8, 'day', 'clear', [[0, 'tarmac'], [0.5, 'snow']]), S('Troll Ladder', 2702, 2100, 1.0, 'overcast', 'snow', [[0, 'tarmac']]), S('Polar Plateau', 2703, 2500, 0.5, 'day', 'clear', [[0, 'snow']]), S('Whiteout', 2704, 2700, 0.7, 'overcast', 'blizzard', [[0, 'snow']]), S('Polar Night', 2705, 3000, 0.75, 'night', 'clear', [[0, 'snow'], [0.6, 'tarmac']])] },
  { id: 'tha', name: 'Khao Jungle', country: 'Thailand', code: 'TH',
    blurb: 'Red mud under dripping jungle. When it rains here, it means it.',
    terrain: { amp: 26, scale: 240, ridge: 0.2, rim: 80, micro: 0.5 },
    ground: { a: 0x2f6a2a, b: 0x3f7a30, c: 0x5a8a34, rock: 0x6a665c, dirt: 0x9a5a3a },
    off: 'grass', flora: [['palm', 0.8], ['oak', 0.7], ['fern', 0.9], ['bush', 0.6]], tuft: 0x4a9a34, water: 0.18, hw: 3.3,
    stages: [S('Plantation Run', 2801, 1800, 0.7, 'day', 'clear', [[0, 'dirt']]), S('Monsoon Alley', 2802, 2100, 0.75, 'overcast', 'storm', [[0, 'dirt'], [0.4, 'mud'], [0.7, 'dirt']]), S('Temple Steps', 2803, 2400, 0.95, 'dusk', 'clear', [[0, 'tarmac'], [0.5, 'dirt']]), S('River Crossing', 2804, 2700, 0.65, 'dawn', 'mist', [[0, 'mud'], [0.3, 'dirt']]), S('Firefly Night', 2805, 3000, 0.8, 'night', 'drizzle', [[0, 'dirt']])] },
  { id: 'bra', name: 'Terra Roxa', country: 'Brazil', code: 'BR',
    blurb: 'Purple-red clay between coffee rows: grippy when dry, soap when wet.',
    terrain: { amp: 20, scale: 280, ridge: 0, rim: 45, micro: 0.4 },
    ground: { a: 0x3f7a2c, b: 0x5a8a34, c: 0x7a9a3c, rock: 0x7a5a4a, dirt: 0x9a3a2a },
    off: 'grass', flora: [['oak', 0.45], ['palm', 0.3], ['bush', 0.7], ['fern', 0.3]], tuft: 0x5a9a38, water: 0.15, hw: 3.6, jumps: 1.3,
    stages: [S('Fazenda Sprint', 2901, 1800, 0.55, 'day', 'clear', [[0, 'dirt']]), S('Coffee Rows', 2902, 2200, 0.7, 'dusk', 'clear', [[0, 'dirt']]), S('Chuva de Verao', 2903, 2400, 0.75, 'overcast', 'rain', [[0, 'dirt'], [0.5, 'mud'], [0.7, 'dirt']]), S('Serra Mista', 2904, 2800, 0.9, 'dawn', 'mist', [[0, 'dirt'], [0.5, 'tarmac']]), S('Samba Final', 2905, 3100, 0.65, 'day', 'dynamic', [[0, 'dirt']])] },
  { id: 'irl', name: 'Emerald Lanes', country: 'Ireland', code: 'IE',
    blurb: 'Bumpy, narrow tarmac lanes between stone walls. It will probably rain.',
    terrain: { amp: 16, scale: 220, ridge: 0, rim: 40, micro: 0.5 },
    ground: { a: 0x3f8a30, b: 0x56a03a, c: 0x7aaa44, rock: 0x77756c, dirt: 0x6a6456 },
    off: 'grass', flora: [['oak', 0.3], ['bush', 0.7], ['fern', 0.3], ['rock', 0.2]], tuft: 0x58a038, water: 0.1, extras: ['sheep'], hw: 2.9, jumps: 1.2,
    stages: [S('Boreen Blast', 3001, 1800, 0.75, 'day', 'clear', [[0, 'tarmac']]), S('Soft Day', 3002, 2100, 0.8, 'overcast', 'drizzle', [[0, 'tarmac']]), S('Bog Road', 3003, 2400, 0.6, 'dusk', 'clear', [[0, 'tarmac'], [0.5, 'gravel']]), S('Atlantic Squall', 3004, 2700, 0.85, 'overcast', 'storm', [[0, 'tarmac']]), S('Lanes after Dark', 3005, 3000, 0.8, 'night', 'mist', [[0, 'tarmac'], [0.6, 'gravel'], [0.8, 'tarmac']])] },
  { id: 'uaz', name: 'Red Rock Canyon', country: 'Arizona', code: 'AZ',
    blurb: 'Slickrock, saguaros and canyon rims glowing red. Flash floods fill the washes.',
    terrain: { amp: 36, scale: 320, ridge: 0.6, rim: 130, micro: 0.7 },
    ground: { a: 0xb8683c, b: 0xc87a48, c: 0xa88a58, rock: 0x9a4a30, dirt: 0xb8663c },
    off: 'scrub', flora: [['cactus', 0.6], ['bush', 0.5, 'dry'], ['rock', 0.7], ['deadtree', 0.06]], tuft: 0xa89a5a, hw: 3.5, jumps: 1.5,
    stages: [S('Saguaro Sprint', 3101, 1800, 0.6, 'day', 'clear', [[0, 'dirt']]), S('Canyon Rim', 3102, 2100, 0.85, 'golden', 'clear', [[0, 'dirt'], [0.5, 'gravel']]), S('Dry Wash', 3103, 2400, 0.7, 'afternoon', 'dust', [[0, 'sand'], [0.4, 'dirt']]), S('Route Sixty-Something', 3104, 2700, 0.5, 'morning', 'clear', [[0, 'tarmac'], [0.6, 'dirt']]), S('Monsoon Mesa', 3105, 3000, 0.8, 'twilight', 'storm', [[0, 'dirt']])] },
  { id: 'uco', name: 'Aspen Divide', country: 'Colorado', code: 'CO',
    blurb: 'Switchbacks up through golden aspens to snow at the pass. Thin air, big drops.',
    terrain: { amp: 58, scale: 380, ridge: 0.6, rim: 160, micro: 0.5 },
    ground: { a: 0x4f6a34, b: 0x6a7a3c, c: 0x8a8a4a, rock: 0x7c7870, dirt: 0x8a7a64, snowline: 0.6 },
    off: 'grass', flora: [['birch', 0.8], ['spruce', 0.8], ['pine', 0.4], ['rock', 0.5]], tuft: 0x7a8a3c, water: 0.08, hw: 3.3,
    stages: [S('Aspen Alley', 3201, 1800, 0.75, 'morning', 'clear', [[0, 'gravel']]), S('Switchback Summit', 3202, 2200, 1.0, 'day', 'clear', [[0, 'tarmac']]), S('Mine Road', 3203, 2400, 0.85, 'afternoon', 'cloudy', [[0, 'gravel'], [0.5, 'dirt']]), S('Snow at the Pass', 3204, 2700, 0.9, 'overcast', 'snow', [[0, 'tarmac'], [0.4, 'snow']]), S('Alpenglow', 3205, 3000, 0.8, 'golden', 'clear', [[0, 'gravel'], [0.6, 'tarmac']])] },
  { id: 'ufl', name: 'Gator Glades Resort', country: 'Florida', code: 'FL',
    blurb: 'Resort cart paths, palms and a lot of water. Do not stop to look at the wildlife.',
    terrain: { amp: 5, scale: 220, ridge: 0, rim: 10, micro: 0.25 },
    ground: { a: 0x3f7a2c, b: 0x58903a, c: 0x7a9a44, rock: 0x8a8678, dirt: 0xc8b890 },
    off: 'grass', flora: [['palm', 0.9], ['oak', 0.3], ['bush', 0.6], ['fern', 0.5]], tuft: 0x58983a, water: 0.3, extras: ['golfflag'], hw: 3.6,
    stages: [S('Clubhouse Loop', 3301, 1800, 0.7, 'morning', 'clear', [[0, 'tarmac'], [0.5, 'fairway']]), S('Back Nine Bayou', 3302, 2100, 0.75, 'afternoon', 'drizzle', [[0, 'fairway']]), S('Boardwalk', 3303, 2400, 0.6, 'day', 'clear', [[0, 'tarmac'], [0.4, 'sand'], [0.6, 'tarmac']]), S('Afternoon Thunder', 3304, 2700, 0.7, 'overcast', 'storm', [[0, 'fairway'], [0.5, 'tarmac']]), S('Sunset on the Keys', 3305, 3000, 0.55, 'golden', 'clear', [[0, 'tarmac']])] },
  { id: 'uak', name: 'Denali Haul Road', country: 'Alaska', code: 'AK',
    blurb: 'Frozen gravel across the tundra, with the long dark and the northern lights.',
    terrain: { amp: 30, scale: 360, ridge: 0.3, rim: 150, micro: 0.4 },
    ground: { a: 0xe4eaf0, b: 0xf2f5f9, c: 0xd6e0e8, rock: 0x70747a, dirt: 0xcfd8e2, snowAll: true },
    off: 'deepsnow', flora: [['spruce', 0.6, 'snow'], ['rock', 0.3], ['birch', 0.2, 'bare'], ['deadtree', 0.05]], tuft: null, water: 0.1, hw: 3.6, jumps: 1.3,
    stages: [S('Haul Road', 3401, 1900, 0.45, 'day', 'clear', [[0, 'snow']]), S('Tundra Flats', 3402, 2200, 0.5, 'twilight', 'clear', [[0, 'snow'], [0.5, 'gravel']]), S('Musher Trail', 3403, 2500, 0.8, 'overcast', 'snow', [[0, 'snow']]), S('Ice Fog', 3404, 2800, 0.65, 'morning', 'fog', [[0, 'snow']]), S('Aurora Borealis', 3405, 3100, 0.7, 'night', 'clear', [[0, 'snow']])] },
  { id: 'uhi', name: 'Volcano Coast', country: 'Hawaii', code: 'HI',
    blurb: 'Black lava, red dirt and rainforest above a turquoise sea.',
    terrain: { amp: 38, scale: 280, ridge: 0.35, rim: 120, micro: 0.6 },
    ground: { a: 0x2f7a2c, b: 0x45903a, c: 0x3a3a38, rock: 0x2a2a2c, dirt: 0xa0482c },
    off: 'grass', flora: [['palm', 0.8], ['fern', 0.9], ['oak', 0.4], ['rock', 0.5], ['bush', 0.5]], tuft: 0x4a9a38, water: 0.2, hw: 3.3, jumps: 1.2,
    stages: [S('Red Dirt Road', 3501, 1800, 0.75, 'morning', 'clear', [[0, 'dirt']]), S('Lava Fields', 3502, 2100, 0.7, 'day', 'clear', [[0, 'gravel']]), S('Rainforest Climb', 3503, 2400, 0.95, 'overcast', 'rain', [[0, 'dirt'], [0.4, 'mud'], [0.7, 'tarmac']]), S('Coast Highway', 3504, 2700, 0.65, 'golden', 'clear', [[0, 'tarmac']]), S('Crater Rim', 3505, 3000, 0.85, 'twilight', 'mist', [[0, 'gravel'], [0.5, 'dirt']])] },
];


// Fantasy realms. They hold no regular stages; the 20 fantasy maps below use them.
export const FANTASY_REALMS = [
  { id: 'fmh', name: 'Mushroom Hollow', country: 'Fantasy', code: 'FX', fantasy: true,
    blurb: 'Toadstools taller than houses, violet trees and soft teal moss.',
    terrain: { amp: 14, scale: 260, ridge: 0.15, rim: 40, micro: 0.45 },
    ground: { a: 0x2f6a4a, b: 0x3d7a52, c: 0x4a6a7a, rock: 0x6a6080, dirt: 0x5a3c5a },
    off: 'grass', flora: [['toadstool', 0.55], ['glowleaf', 0.35], ['bush', 0.4], ['fern', 0.45], ['rock', 0.15]], tuft: 0x4a9a6a, water: 0.14, hw: 3.2, stages: [] },
  { id: 'fcw', name: 'Crystal Wastes', country: 'Fantasy', code: 'FX', fantasy: true,
    blurb: 'Lilac sand and glass, with crystal spires that ring in the wind.',
    terrain: { amp: 22, scale: 300, ridge: 0.4, rim: 70, micro: 0.5 },
    ground: { a: 0xb8a6c8, b: 0xa898bc, c: 0xcfc2da, rock: 0x8878a0, dirt: 0xc8b4d0 },
    off: 'dune', flora: [['crystal', 0.6], ['rock', 0.6], ['deadtree', 0.08]], tuft: 0x9a8ab0, hw: 3.6, jumps: 1.3, stages: [] },
  { id: 'fep', name: 'Ember Peaks', country: 'Fantasy', code: 'FX', fantasy: true,
    blurb: 'Black ash slopes, red-leaved trees and a mountain that is still warm.',
    terrain: { amp: 32, scale: 340, ridge: 0.5, rim: 110, micro: 0.7 },
    ground: { a: 0x3a2a26, b: 0x4a3026, c: 0x6a3a22, rock: 0x2a2426, dirt: 0x5a2a1a },
    off: 'scrub', flora: [['emberleaf', 0.4], ['deadtree', 0.3], ['rock', 0.85]], tuft: 0x8a4a2a, hw: 3.3, jumps: 1.4, stages: [] },
  { id: 'fff', name: 'Frostfae Wood', country: 'Fantasy', code: 'FX', fantasy: true,
    blurb: 'White-barked trees with ice-blue leaves, deep snow and lights that follow you.',
    terrain: { amp: 24, scale: 300, ridge: 0.3, rim: 80, micro: 0.5 },
    ground: { a: 0xdfe8f2, b: 0xcfdceb, c: 0xeef3f8, rock: 0x7a8aa0, dirt: 0xa8b8cc, snowAll: true },
    off: 'deepsnow', flora: [['frostleaf', 0.8], ['spruce', 0.35, 'snow'], ['crystal', 0.2], ['rock', 0.1]], tuft: null, water: 0.1, hw: 3.3, stages: [] },
  { id: 'fgv', name: 'Goldleaf Vale', country: 'Fantasy', code: 'FX', fantasy: true,
    blurb: 'Emerald grass, golden trees and the broken roads of an old kingdom.',
    terrain: { amp: 18, scale: 280, ridge: 0.2, rim: 50, micro: 0.4 },
    ground: { a: 0x3f7a2a, b: 0x4f8a30, c: 0x7a9a3a, rock: 0xa89a80, dirt: 0x9a7a4a },
    off: 'grass', flora: [['goldleaf', 0.6], ['glowleaf', 0.08], ['oak', 0.2], ['bush', 0.4], ['rock', 0.2]], tuft: 0x6aa03a, water: 0.18, hw: 3.4, stages: [] },
];
WORLDS.push(...FANTASY_REALMS);
export const PLACES = WORLDS.length - FANTASY_REALMS.length; // real places come first

WORLDS.forEach((w, wi) => w.stages.forEach((s, si) => { s.world = wi; s.idx = si; s.id = w.id + (si + 1); }));
// off-road maps: trails, riverbeds, quarries and dunes. name | place | length | twist | hills | width | water | time | weather | surfaces (from:kind) | bumps | jumps | description
const OFFROAD = `Boneyard Quarry|uaz|1700|0.95|1.1|3.0||afternoon|clear|0:dirt,0.3:gravel,0.5:dirt,0.8:sand|2.4|2.2|Round the benches of an old stone pit, with drops between the levels.
Peat Bog Crawl|sco|1500|0.8|0.9|2.7|0.2|overcast|drizzle|0:mud,0.35:dirt,0.5:mud,0.85:gravel|1.8|0.8|Black water, soft ground and nowhere dry to stop.
Moose Creek Trail|can|1900|0.85|1.2|2.7|0.26|morning|clear|0:dirt,0.25:mud,0.45:dirt,0.7:gravel,0.85:mud|2|1.4|A forest trail that keeps meeting the same creek.
Dune Sea Crossing|mar|2000|0.7|1.9|3.6||golden|clear|0:sand|2.2|2.6|Crest after crest of soft sand. Keep the speed up.
Glacier Foot|isl|1800|0.75|1.3|3.0|0.18|day|cloudy|0:gravel,0.3:dirt,0.5:gravel,0.8:snow|2.6|1.2|Boulders, meltwater and black gravel under the ice.
Red Ridge Scramble|aus|1900|0.9|2.2|3.0||dusk|clear|0:dirt,0.4:sand,0.6:dirt|2.6|2|Up one side of the ridge and straight back down the other.
Jungle Mud Run|tha|1600|0.95|1.1|2.6|0.24|day|downpour|0:mud,0.5:dirt,0.65:mud|2|1|The track is whatever the rain left behind.
Sheep Track Seven|nzl|1700|0.9|1.4|2.5|0.12|morning|clear|0:fairway,0.35:dirt,0.6:fairway,0.85:mud|1.6|1.4|A farm track over the tops that the sheep still use.
Frozen Lake Loop|swe|1800|0.8|0.5|3.2|0.2|twilight|lightsnow|0:snow,0.4:ice,0.6:snow|1.2|0.8|Snow trail, then bare ice, then snow again.
Lava Field Trail|uhi|1600|0.95|1.1|2.7||day|clear|0:gravel,0.4:dirt,0.7:gravel|3|1.8|Sharp, lumpy and black as a stove.
Canyon Wash|uaz|2100|0.75|0.8|3.2|0.16|day|clear|0:sand,0.35:gravel,0.6:sand,0.85:dirt|2|1.4|The dry river is the road. Mostly dry.
Timber Haul|fin|1900|0.8|1.4|2.8|0.22|overcast|cloudy|0:dirt,0.3:mud,0.5:gravel,0.8:mud|2.2|2.4|Deep ruts where the log trucks have been.
Goat Pass|gre|1700|1|1.8|2.5||afternoon|clear|0:gravel,0.5:dirt|2.6|1|Loose stones, tight turns and a long way to fall.
Cactus Flats|mex|2000|0.65|0.9|3.4||day|haze|0:dirt,0.3:sand,0.6:dirt|2|2|Fast, dusty and full of things with spines.
Swamp Buggy Alley|ufl|1600|0.75|0.6|3.0|0.4|golden|clear|0:mud,0.4:dirt,0.6:mud|1.6|1|Half of it is under water on a good day.
Permafrost Trail|uak|1900|0.75|1.2|3.0|0.1|morning|snow|0:snow,0.3:dirt,0.45:snow|2|1.4|Frozen ruts with fresh snow on top.
Watering Hole|ken|1900|0.7|1|3.2|0.2|dawn|clear|0:dirt,0.4:mud,0.55:dirt,0.8:sand|2|1.6|Follow the animal paths from one muddy pool to the next.
Coffee Hill Descent|bra|1800|0.95|2|2.7|0.1|afternoon|showers|0:dirt,0.45:mud,0.6:dirt|2|1.4|Steep red clay that turns to soap when it rains.
Fjord Sheep Path|nor|1700|0.95|1.5|2.5|0.12|day|flurries|0:snow,0.5:gravel,0.7:snow|2.2|1.2|A ledge, a lot of snow and the sea far below.
Continental Divide|uco|2300|0.9|1.5|2.8|0.1|morning|intervals|0:dirt,0.3:gravel,0.55:mud,0.65:dirt,0.9:snow|2.4|1.8|The longest trail here, over the pass and into the snow.`;
export const OFFROAD_STAGES = OFFROAD.split('\n').map((l, i) => { const a = l.split('|'), world = WORLDS.findIndex((w) => w.id === a[1]); return { id: 'off' + (i + 1), idx: i, off: true, world, name: a[0], seed: 90210 + i * 37, len: +a[2], twist: +a[3], amp: +a[4], hw: +a[5], ...(a[6] ? { water: +a[6] } : {}), tod: a[7], wx: a[8], surf: a[9].split(',').map((q) => { const [f, s] = q.split(':'); return [+f, s]; }), rough: +a[10], jumps: +a[11], blurb: a[12] }; });
// fantasy maps, same columns as the off-road list
const FANTASY = `Toadstool Twist|fmh|1700|1|1|2.8|0.12|faerie|mist|0:dirt,0.4:mud,0.6:dirt|1.6|1|Round the stems, under the caps, and never touch the red ones.
Spore Lantern Lane|fmh|1900|0.85|0.9|3|0.1|moonlit|clear|0:dirt,0.5:gravel,0.75:dirt|1.4|1.2|The mushrooms light the way. Mostly.
Gnome Ford|fmh|1600|0.9|0.8|2.8|0.3|morning|drizzle|0:mud,0.3:dirt,0.6:mud|1.8|0.8|Three streams, two bridges and one very small toll keeper.
Puffball Hop|fmh|1800|0.8|1.3|3|0.12|faerie|clear|0:fairway,0.4:dirt,0.7:fairway|1.6|2.4|Crest after crest of soft green humps. Some of them sneeze.
Prism Run|fcw|2000|0.7|1.2|3.4||moonlit|clear|0:sand,0.4:gravel,0.7:sand|1.8|1.6|Long lilac flats between spires that ring as you pass.
Shardfall Flats|fcw|2200|0.6|0.9|3.6||day|haze|0:gravel,0.5:sand|2|1.4|Fast and open, with sharp things lying about.
Moonglass Canyon|fcw|1900|0.95|1.6|3||twilight|clear|0:gravel,0.35:ice,0.5:gravel|2.2|1.2|The canyon floor is glass in places. You will find out which places.
Singing Spires|fcw|2100|0.85|1.4|3.2||golden|blowdust|0:sand,0.3:gravel,0.65:sand|2|2|Wind through the crystals plays a tune nobody can name.
Dragon's Spine|fep|2300|0.9|2|2.8||ember|clear|0:gravel,0.4:dirt,0.7:gravel|2.6|2|Up and down the ridges of something that may only be asleep.
Cinder Gate|fep|1700|1|1.4|2.7||dusk|smoke|0:gravel,0.5:looseg|2.4|1.2|Black gravel, red sky, and a gate nobody remembers building.
Ashfall Switchbacks|fep|2000|1.05|2.2|2.6||ember|haze|0:looseg,0.3:gravel,0.7:looseg|2.2|0.8|Hairpin after hairpin up a mountain that is still warm.
Wyrm Hollow|fep|1800|0.9|1.5|2.9||moonlit|drystorm|0:dirt,0.4:gravel,0.75:dirt|2.4|1.6|A valley shaped like a sleeping tail. Keep the engine quiet.
Winterwisp Trail|fff|1800|0.9|1|2.8||moonlit|lightsnow|0:snow,0.5:ice,0.65:snow|1.6|1|Little lights follow the car. They are not headlights.
Frozen Harp|fff|2000|0.8|1.2|3|0.15|dawn|clear|0:snow,0.35:ice,0.6:snow|1.4|1.2|Across a lake of ice that hums under the tyres.
Rime Crown|fff|2200|0.95|1.8|2.8||day|flurries|0:snow,0.5:gravel,0.7:snow|2|1.6|A climb to the frost queen's hill and a very cold way down.
Aurora Sledway|fff|2400|0.75|1.4|3.2||faerie|clear|0:snow,0.4:ice,0.6:snow|1.6|2|The long one, under a sky that keeps changing colour.
Elder Oak Road|fgv|1900|0.8|1|3.2|0.1|golden|clear|0:gravel,0.4:tarmac,0.6:gravel|1.4|1|Old paving under gold leaves, past trees older than the road.
Fairy Ring Sprint|fgv|1500|1|0.8|2.8|0.1|faerie|mist|0:fairway,0.5:dirt|1.4|0.8|Round and round the rings. Try not to wake anyone.
Lost Kingdom Stair|fgv|2100|1|1.9|2.8||afternoon|intervals|0:tarmac,0.3:gravel,0.55:tarmac,0.8:looseg|2|1.4|Broken steps of an old road up to a castle nobody lives in.
Sunken Causeway|fgv|2200|0.75|0.7|3|0.32|morning|groundfog|0:gravel,0.35:mud,0.55:gravel|1.6|1.2|A stone road across a drowned valley. The water is rising, slowly.`;
export const FANTASY_STAGES = FANTASY.split('\n').map((l, i) => { const a = l.split('|'), world = WORLDS.findIndex((w) => w.id === a[1]); return { id: 'fan' + (i + 1), idx: i, off: true, fantasy: true, world, name: a[0], seed: 77001 + i * 41, len: +a[2], twist: +a[3], amp: +a[4], hw: +a[5], ...(a[6] ? { water: +a[6] } : {}), tod: a[7], wx: a[8], surf: a[9].split(',').map((q) => { const [f, s] = q.split(':'); return [+f, s]; }), rough: +a[10], jumps: +a[11], blurb: a[12] }; });
export const ALL_STAGES = WORLDS.flatMap(w => w.stages).concat(OFFROAD_STAGES, FANTASY_STAGES);

// Weather types. p: precipitation kind, pi: amount, dim: light factor, fog: visibility factor or fogAbs [near, far],
// wet: 1 rain / 2 snow, wk: how slippery, wind: gust strength, light: lightning
export const WX = {
  clear: { name: 'Clear' }, cloudy: { name: 'Cloudy', dim: 0.72, nosky: true },
  drizzle: { name: 'Drizzle', p: 'rain', pi: 0.35, dim: 0.65, fog: 0.8, wet: 1, wk: 0.5, nosky: true },
  rain: { name: 'Rain', p: 'rain', pi: 0.75, dim: 0.5, fog: 0.6, wet: 1, wk: 1, nosky: true },
  storm: { name: 'Thunderstorm', p: 'rain', pi: 1.3, dim: 0.34, fog: 0.42, wet: 1, wk: 1.15, wind: 1, light: true, nosky: true },
  mist: { name: 'Mist', dim: 0.8, fogAbs: [25, 480] }, fog: { name: 'Fog', dim: 0.6, fogAbs: [12, 250], nosky: true },
  snow: { name: 'Snowfall', p: 'snow', pi: 0.7, dim: 0.55, fog: 0.45, wet: 2, wk: 1, nosky: true },
  blizzard: { name: 'Blizzard', p: 'snow', pi: 1.5, dim: 0.42, fogAbs: [8, 170], wet: 2, wk: 1.2, wind: 1.2, nosky: true },
  dust: { name: 'Dust storm', p: 'dust', pi: 1, dim: 0.62, fogAbs: [15, 270], fogC: 0xc9a36a, wind: 0.8, nosky: true },
  // Update 9 weather types. burst = showers that come and go, build = builds through the stage, burn = burns off, patch = banks by position
  showers: { name: 'Showers', p: 'rain', pi: 0.8, dim: 0.62, fog: 0.7, wet: 1, wk: 0.9, burst: 0.22, nosky: true },
  downpour: { name: 'Downpour', p: 'rain', pi: 1.7, dim: 0.4, fog: 0.36, wet: 1, wk: 1.3, nosky: true },
  monsoon: { name: 'Monsoon', p: 'rain', pi: 2.0, dim: 0.36, fog: 0.32, wet: 1, wk: 1.35, wind: 0.6, build: 1, nosky: true },
  squall: { name: 'Squalls', p: 'rain', pi: 1.4, dim: 0.42, fog: 0.4, wet: 1, wk: 1.15, wind: 1.5, gusty: 2, burst: 0.35, nosky: true },
  thundery: { name: 'Thundery showers', p: 'rain', pi: 1.2, dim: 0.4, fog: 0.5, wet: 1, wk: 1.05, wind: 0.6, light: true, burst: 0.2, nosky: true },
  drystorm: { name: 'Dry thunderstorm', dim: 0.45, wind: 1.0, gusty: 1.5, light: true, nosky: true },
  mizzle: { name: 'Mizzle', p: 'rain', pi: 0.25, dim: 0.6, fogAbs: [14, 300], wet: 1, wk: 0.6, nosky: true },
  sleet: { name: 'Sleet', p: 'rain', pi: 0.9, dim: 0.5, fog: 0.5, wet: 1, wk: 1.15, sleet: true, frost: true, nosky: true },
  hail: { name: 'Hailstorm', p: 'rain', pi: 0.5, dim: 0.42, fog: 0.55, wet: 1, wk: 1.1, hail: true, wind: 0.5, burst: 0.3, nosky: true },
  flurries: { name: 'Snow flurries', p: 'snow', pi: 0.3, dim: 0.8, fog: 0.8, wet: 2, wk: 0.45, burst: 0.25 },
  heavysnow: { name: 'Heavy snow', p: 'snow', pi: 1.15, dim: 0.48, fog: 0.36, wet: 2, wk: 1.12, build: 1, nosky: true },
  whiteout: { name: 'Whiteout', p: 'snow', pi: 1.8, dim: 0.5, fogAbs: [5, 95], wet: 2, wk: 1.25, wind: 1.4, gusty: 1.5, nosky: true },
  icefog: { name: 'Freezing fog', dim: 0.62, fogAbs: [10, 190], frost: true, nosky: true },
  groundfog: { name: 'Morning fog', dim: 0.7, fogAbs: [9, 170], burn: 0.85, nosky: true },
  fogbanks: { name: 'Fog banks', dim: 0.7, fogAbs: [9, 160], patch: 1, nosky: true },
  haze: { name: 'Heat haze', dim: 0.92, fogAbs: [45, 700], fogC: 0xe6d2b0 },
  gale: { name: 'Gale', dim: 0.85, wind: 1.6, gusty: 2 },
  sandstorm: { name: 'Sandstorm', p: 'dust', pi: 1.7, dim: 0.5, fogAbs: [6, 120], fogC: 0xc08a4a, wind: 1.4, gusty: 1.5, nosky: true },
  smoke: { name: 'Bushfire smoke', dim: 0.55, fogAbs: [12, 260], fogC: 0x9a7a5c, patch: 1, wind: 0.3, nosky: true },
  overcast: { name: 'Heavy overcast', dim: 0.52, nosky: true },
  intervals: { name: 'Sunny intervals', dim: 0.6, burst: 0.18 },
  lightsnow: { name: 'Light snow', p: 'snow', pi: 0.5, dim: 0.66, fog: 0.6, wet: 2, wk: 0.75, nosky: true },
  thundersnow: { name: 'Thundersnow', p: 'snow', pi: 1.2, dim: 0.4, fog: 0.38, wet: 2, wk: 1.15, wind: 0.8, light: true, nosky: true },
  icestorm: { name: 'Freezing rain', p: 'rain', pi: 0.8, dim: 0.5, fog: 0.5, wet: 1, wk: 1.3, frost: true, nosky: true },
  blowdust: { name: 'Blowing dust', p: 'dust', pi: 0.5, dim: 0.8, fogAbs: [30, 480], fogC: 0xd2b080, wind: 1.0, gusty: 1.5 },
  seafret: { name: 'Sea fret', dim: 0.68, fogAbs: [11, 210], wind: 0.5, patch: 1, nosky: true },
  cloudburst: { name: 'Cloudburst', p: 'rain', pi: 2.1, dim: 0.38, fog: 0.34, wet: 1, wk: 1.35, burst: 0.4, nosky: true },
  aftermath: { name: 'After the rain', dim: 0.85, wet: 1, wk: 0.8, dry: 0.8 },
  thaw: { name: 'Thaw', dim: 0.8, wet: 1, wk: 1.15, dry: 0.3, fogAbs: [30, 520] },
  blackice: { name: 'Black ice', frost: true },
  dynamic: { name: 'Changeable' },
};
export const HAZ = { uaz: 'sand', uco: 'ice', ufl: 'sand', uak: 'ice', uhi: 'mud', isl: 'sand', ita: 'looseg', arg: 'mud', can: 'mud', gre: 'sand', mar: 'sand', nor: 'ice', tha: 'mud', bra: 'mud', irl: 'mud', usa: 'sand', sco: 'mud', fin: 'mud', ken: 'sand', fra: 'ice', swe: 'ice', aus: 'sand', jpn: 'mud', mex: 'sand', nzl: 'mud', fmh: 'mud', fcw: 'sand', fep: 'looseg', fff: 'ice', fgv: 'mud' };
export const ANIMALS = { uaz: 'cow', uco: 'deer', ufl: 'deer', uak: 'deer', uhi: 'cow', isl: 'cow', ita: 'cow', arg: 'cow', can: 'deer', gre: 'cow', mar: 'cow', nor: 'deer', tha: 'cow', bra: 'cow', irl: 'cow', usa: 'deer', sco: 'cow', fin: 'deer', ken: 'zebra', fra: 'cow', swe: 'deer', aus: 'roo', jpn: 'deer', mex: 'cow', nzl: 'cow', fmh: 'deer', fcw: 'deer', fep: 'deer', fff: 'deer', fgv: 'deer' };
export const LANDMARK = { uaz: 'watertower', uco: 'cabin', ufl: 'watertower', uak: 'cabin', uhi: 'hut', isl: 'cabin', ita: 'tower', arg: 'windmill', can: 'cabin', gre: 'tower', mar: 'tower', nor: 'cabin', tha: 'torii', bra: 'watertower', irl: 'tower', usa: 'watertower', sco: 'tower', fin: 'cabin', ken: 'hut', fra: 'tower', swe: 'cabin', aus: 'windmill', jpn: 'torii', mex: 'hut', nzl: 'windmill', fmh: 'hut', fcw: 'tower', fep: 'tower', fff: 'cabin', fgv: 'tower' };
export const WALLS = { irl: 1, ita: 1, gre: 1, isl: 1, sco: 1, nzl: 1, fra: 1, jpn: 1, fgv: 1 };
export const LIVERIES = ['Solid', 'Racing stripe', 'Two-tone', 'Side flash', 'Chequer band'];
export const FINISHES = ['Gloss', 'Matte', 'Metallic', 'Pearl'];
export const CAMS = ['Chase', 'Chase far', 'Chase low', 'Chase high', 'Hood', 'Driving seat', 'Passenger seat', 'Bumper', 'Roof', 'Front wheel', 'Rear wheel', 'Rear view', 'Left side', 'Right side', 'Facing back', 'Top-down', 'Helicopter', 'Trackside TV', 'Orbit', 'Drone lead', 'Corner scout', 'Drone chase', 'Fly-by', 'Crane', 'Tracking dolly', 'Wheel arch', 'Film director'];

export const VEHICLES = [
  { id: 'golfcart', name: 'Fairway GT', kind: 'Golf cart', price: 0, vtop: 22, accel: 6.3, brake: 11, grip: 1.04, steer: 0.55, off: 0.3, tough: 1.0, L: 1.65, W: 1.0, wr: 0.22, radius: 0.95, sound: 'electric', drive: 'rwd', mass: 420, cog: 1.0, electric: 1,
    desc: 'The honest all-rounder. Two seats, a roof, and somewhere to put your clubs.' },
  { id: 'mower', name: 'Lawn Ranger 42', kind: 'Riding mower', price: 0, vtop: 19, accel: 7.4, brake: 10, grip: 1.08, steer: 0.6, off: 0.65, tough: 1.3, L: 1.25, W: 0.95, wr: 0.25, radius: 0.85, sound: 'single', drive: 'rwd', mass: 280, cog: 0.9, mows: 1,
    desc: 'Torque for days and it laughs at the rough. Not fast, never stuck.' },
  { id: 'scooter', name: 'Gran Tourer', kind: 'Mobility scooter', price: 1500, vtop: 20, accel: 5.6, brake: 10, grip: 0.93, steer: 0.7, off: 0.1, tough: 0.7, L: 1.05, W: 0.62, wr: 0.15, radius: 0.7, sound: 'electric', drive: 'rwd', mass: 140, cog: 1.15, electric: 1,
    desc: 'Tiny, nimble, fragile. Fits through gaps nothing else will.' },
  { id: 'zeroturn', name: 'ZT Twister', kind: 'Zero-turn mower', price: 4000, vtop: 21, accel: 7.2, brake: 12, grip: 1.02, steer: 0.85, off: 0.5, tough: 1.1, L: 1.2, W: 1.1, wr: 0.28, radius: 0.9, sound: 'twin', drive: 'rwd', mass: 340, cog: 0.85, mows: 1, pivot: 1,
    desc: 'Pivots on a coin. Hairpins are its natural habitat.' },
  { id: 'tractor', name: 'Paddock 25', kind: 'Compact tractor', price: 6000, vtop: 20, accel: 8.0, brake: 10, grip: 1.15, steer: 0.5, off: 0.9, tough: 2.0, L: 1.6, W: 1.15, wr: 0.42, radius: 1.05, sound: 'diesel', drive: '4wd', mass: 720, cog: 1.2, mows: 1,
    desc: 'Goes anywhere, shrugs off anything. Off-road barely slows it.' },
  { id: 'tug', name: 'Tarmac Titan', kind: 'Baggage tug', price: 7000, vtop: 23, accel: 6.8, brake: 12, grip: 1.08, steer: 0.5, off: 0.25, tough: 2.4, L: 1.5, W: 1.15, wr: 0.24, radius: 1.05, sound: 'diesel', drive: 'rwd', mass: 1500, cog: 0.7,
    desc: 'Built to haul luggage carts. Heavy, planted and nearly indestructible.' },
  { id: 'kart', name: 'Pit Kart 200', kind: 'Go-kart', price: 9000, vtop: 27, accel: 8.6, brake: 14, grip: 1.2, steer: 0.5, off: 0.0, tough: 0.8, L: 1.1, W: 1.15, wr: 0.14, radius: 0.85, sound: 'single', drive: 'rwd', mass: 160, cog: 0.4,
    desc: 'A rocket on tarmac, a liability everywhere else.' },
  { id: 'utv', name: 'Trail Boss XP', kind: 'Side-by-side UTV', price: 14000, vtop: 25, accel: 7.8, brake: 13, grip: 1.12, steer: 0.55, off: 0.8, tough: 1.7, L: 1.9, W: 1.25, wr: 0.33, radius: 1.1, sound: 'twin', drive: '4wd', mass: 700, cog: 1.05,
    desc: 'The top of the food chain: fast, tough and happy on any surface.' },
];
// 50 more vehicles (Update 8). Each is built on one of the eight chassis above with its own size, equipment, statistics and default colour.
// id | chassis | name | kind | price | size | equipment | statistic changes | default paint | description
const VEH50 = `cartlimo|golfcart|Fairway Limo|Stretch golf cart|3500|1.14|seat2|vtop:0.97,accel:0.92,mass:1.3,tough:1.15,steer:0.92|7|The whole foursome rides along. Long, steady and slow to turn.
carthaul|golfcart|Caddy Hauler|Utility cart|2500|1.04|bed|accel:1.04,off:1.5,tough:1.3,mass:1.15,vtop:0.95|9|A cargo bed where the clubs used to go. Tougher and happier on the rough.
cartgreen|golfcart|Greenkeeper EV|Turf utility vehicle|4200|1.06|bed,beacon|off:1.8,grip:1.03,tough:1.25,vtop:0.96|16|The groundsman's daily driver. Knows every blade of grass.
cartshuttle|golfcart|Resort Shuttle|Shuttle cart|5200|1.2|seat2,rack|vtop:0.95,accel:0.88,mass:1.5,tough:1.4,grip:1.02|13|Poolside to lobby in comfort. Heavy, planted and unhurried.
cartclassic|golfcart|Club Classic 62|Vintage golf cart|3000|0.96|fins|vtop:0.98,grip:0.96,accel:1.02,tough:0.9|14|Chrome, fins and whitewalls. Style first, cornering a distant second.
cartlift|golfcart|Lifted Bandit|Lifted golf cart|6500|1.05|cage|off:2.4,tough:1.3,grip:0.98,accel:1.08,cog:1.2,wk:1.35|1|Big tyres and a lift kit. Climbs over what others drive round.
carticecream|golfcart|Ice Cream Dream|Vending cart|4800|1.08|box,sign|vtop:0.94,mass:1.35,tough:1.2,cog:1.15|10|Plays a jingle in your head the whole stage. Top-heavy with stock.
cartdrinks|golfcart|Beverage Buggy|Drinks cart|4000|1.02|cooler2,bed|vtop:0.97,mass:1.2,accel:0.97|3|Refreshments for the back nine. The bottles rattle on gravel.
cartmarshal|golfcart|Marshal Pursuit|Course marshal cart|9500|1.0|beacon|vtop:1.14,accel:1.18,brake:1.1,grip:1.05|4|Tuned to chase slow play. Quicker than a golf cart has any right to be.
cartlow|golfcart|Low Rider Deluxe|Lowered golf cart|7000|0.98|wing|vtop:1.08,grip:1.1,off:0.3,cog:0.8,wk:0.86|18|Slammed to the fairway. Superb on tarmac, miserable in the rough.
carthunt|golfcart|Backwoods Buggy|Hunting buggy|8000|1.08|bed,rack,cage|off:2.6,tough:1.5,mass:1.25,vtop:0.98,drive:4wd,wk:1.25|16|Four-wheel drive and a gun-rack's worth of attitude.
mowerpro|mower|Lawn Ranger 54 Pro|Garden tractor|2800|1.14|catcher|vtop:1.05,accel:1.05,mass:1.35,tough:1.3,grip:1.03|9|A bigger deck and a bigger engine. Still laughs at the rough.
mowerrear|mower|Yard Scout 30|Rear-engine rider|900|0.84||vtop:0.92,accel:0.95,mass:0.75,steer:1.15,tough:0.8|0|Small, light and cheap. Turns inside anything.
mowerdrag|mower|Garden Dragster|Racing mower|11000|0.95|wing|vtop:1.34,accel:1.3,brake:1.2,grip:1.06,off:0.6,tough:0.8,mows:0|15|Deck removed, engine swapped. Lawn mower racing is a real thing and this is why.
mowermulch|mower|Mulch Master|Bagging mower|2200|1.05|catcher,bags|mass:1.2,vtop:0.97,tough:1.15|16|Twin bags on the back. Heavy when full, which is always.
mowersnow|mower|Snow Blade 30|Plough mower|3600|1.04|plow|off:1.3,tough:1.6,mass:1.25,vtop:0.95,grip:1.05|4|A blade on the front and chains in spirit. Shoves the stage out of its way.
mowerspray|mower|Sprayer Rig|Sprayer mower|3200|1.06|tank|mass:1.4,vtop:0.96,cog:1.15,tough:1.1|3|Carries a tank of something green. Sloshes in the corners.
scootersport|scooter|Gran Tourer S|Sport scooter|3800|1.0|wing|vtop:1.2,accel:1.2,grip:1.08,brake:1.1|0|The S stands for surprisingly quick.
scootercruise|scooter|Boulevard Cruiser|Canopy scooter|2600|1.12|canopy|vtop:1.02,mass:1.3,tough:1.2,cog:1.15,grip:1.03|13|A roof, a windscreen and all the time in the world.
scootertrail|scooter|Trail Trekker|All-terrain scooter|5000|1.1|cage|off:5,tough:1.5,mass:1.3,accel:1.1,wk:1.4|9|Knobbly tyres on a mobility scooter. It should not work. It does.
scootershop|scooter|Shopper Deluxe|Shopping scooter|1800|1.04|box|mass:1.2,vtop:0.97,tough:1.1|10|Room for a week of groceries. Mind the eggs over the jumps.
scooterpost|scooter|Postie Sprint|Delivery scooter|3000|1.06|box,beacon|vtop:1.08,accel:1.1,tough:1.2,mass:1.15|0|Neither rain nor snow nor a special stage stops the mail.
ztxl|zeroturn|ZT Twister XL|Zero-turn mower|6500|1.14||vtop:1.06,accel:1.05,mass:1.3,tough:1.25,grip:1.03|1|More deck, more engine, same party trick.
ztstand|zeroturn|Stand-On Scalper|Stand-on mower|5200|0.9||vtop:1.02,accel:1.12,mass:0.8,steer:1.1,cog:1.2,tough:0.9|19|Compact and eager. A bit tippy with the operator standing.
ztcom|zeroturn|ZT Commercial 72|Commercial zero-turn|9000|1.24|cage|vtop:1.08,accel:1.1,mass:1.6,tough:1.7,grip:1.06|8|A municipal contract on wheels. Big, heavy and hard to hurt.
ztrally|zeroturn|ZT Rally Spec|Rally zero-turn|13000|1.02|cage,wing|vtop:1.22,accel:1.22,brake:1.15,grip:1.1,mows:0|6|Somebody caged a zero-turn and removed the blades. Hairpin royalty.
ztstripe|zeroturn|Stadium Striper|Pitch mower|7000|1.08|roller|grip:1.08,mass:1.25,vtop:0.98,tough:1.2|3|Lays perfect stripes with the roller on the back.
tractorbig|tractor|Paddock 45|Utility tractor|11000|1.2|canopy|vtop:1.06,accel:1.05,mass:1.5,tough:1.4,grip:1.03|9|Forty-five horses and a canopy. Flattens the rough.
tractorload|tractor|Loader 25L|Loader tractor|9000|1.05|bucket|mass:1.35,tough:1.6,vtop:0.96,cog:1.1|19|A front bucket for moving the scenery.
tractorvint|tractor|Old Grey|Vintage tractor|4500|0.98||vtop:0.92,accel:0.9,tough:1.3,grip:0.97,drive:rwd|11|Sixty years old and starts first time. Rear-drive and proud.
tractorsnow|tractor|Drift Buster|Snow tractor|12500|1.1|plow,canopy|off:1.05,tough:1.8,mass:1.4,grip:1.06,vtop:0.97|13|Blade, cab and four-wheel drive. Winter is its favourite surface.
tractorhay|tractor|Hay Hauler|Bale tractor|7500|1.06|hay|mass:1.3,vtop:0.97,tough:1.2,cog:1.1|2|A round bale on the back spike. Do not lose it on the jumps.
tugbelt|tug|Belt Loader|Belt loader|8500|1.08|ramp|mass:1.15,vtop:0.97,cog:1.25,tough:1.1|7|A conveyor for suitcases, pointing optimistically at the sky.
tugfork|tug|Forklift 2T|Forklift|9500|0.95|forks|steer:1.25,mass:1.3,vtop:0.9,tough:1.3,grip:1.02|19|Rear-heavy and quick to turn. Keep the forks down.
tugfuel|tug|Fuel Bowser|Fuel bowser|10500|1.14|tank,beacon|mass:1.5,vtop:0.95,tough:1.2,cog:1.2|0|Full of something flammable. Drive accordingly.
tugcater|tug|Catering Cube|Catering truck|9800|1.16|box|mass:1.3,cog:1.35,vtop:0.97,tough:1.1|7|Two hundred in-flight meals in a tall white box. Tips if you rush it.
tugsweep|tug|Street Sweeper|Road sweeper|11500|1.12|brushes,tank,beacon|grip:1.1,mass:1.25,vtop:0.94,tough:1.2|19|Leaves the stage cleaner than it found it. Loves tarmac.
tugice|tug|Rink Master|Ice resurfacer|12000|1.18|box,roller|grip:1.12,mass:1.4,vtop:0.92,tough:1.3,drive:4wd|13|Built for ice. Four-wheel drive, glacial pace, total composure.
kart400|kart|Pit Kart 400|Twin-engine kart|15000|1.04|wing|vtop:1.15,accel:1.2,brake:1.1,mass:1.2,grip:1.04|15|Two engines because one was not frightening enough.
kartrent|kart|Fun Kart|Rental kart|3500|1.06|bumper|vtop:0.8,accel:0.8,tough:2.2,mass:1.3,grip:0.96|19|Wrapped in bumper for good reason. Slow, forgiving, unbreakable.
kartdirt|kart|Dirt Dart|Off-road kart|10500|1.12|cage|off:9,tough:1.6,vtop:0.92,grip:0.98,mass:1.35,cog:1.5,wk:1.45|1|A caged kart on knobblies. Finally, a kart that likes gravel.
kartev|kart|Volt Kart E1|Electric kart|12500|1.0||accel:1.25,vtop:0.97,mass:1.25,electric:1,sound:electric|13|Silent, instant and regenerates boost on the brakes.
kartshift|kart|Shifter 125|Shifter kart|18000|0.98|wing|vtop:1.22,accel:1.3,brake:1.2,grip:1.08,tough:0.75|6|Six gears and no mercy. The fastest thing here on tarmac.
kartcrazy|kart|Tail Happy|Drift kart|8500|0.9||grip:0.86,steer:1.3,vtop:0.9,accel:1.05,mass:0.85|10|Hard rear tyres and far too much steering lock. Sideways everywhere.
utvsport|utv|Trail Boss Sport|Sport UTV|19000|0.98|wing|vtop:1.12,accel:1.15,brake:1.1,grip:1.05,tough:0.9|0|Lighter, lower and angrier than the XP.
utvranch|utv|Ranch Hand 6x4|Utility UTV|12000|1.1|bed|vtop:0.9,accel:0.95,mass:1.3,tough:1.4,off:1.1|22|Hauls fence posts all week and rallies at the weekend.
utvdune|utv|Dune Runner|Sand buggy|16500|1.0|cage,wing|vtop:1.08,accel:1.12,mass:0.8,off:1.12,tough:0.9,drive:rwd|2|A tube frame and a big rear engine. Lives for sand.
utvrescue|utv|Rescue Rover|Rescue UTV|15000|1.08|box,beacon,rack|mass:1.25,tough:1.5,vtop:0.97,grip:1.03|15|Stretcher in the back, lights on the roof, always first on scene.
utvmud|utv|Mud Hog|Mud UTV|17500|1.1|cage,rack|off:1.18,tough:1.4,mass:1.2,vtop:0.95,cog:1.2,wk:1.3|12|Huge tyres and a raised intake. Finds the deepest puddle on purpose.
utvkei|utv|Kei Hauler|Mini truck|13500|0.94|box|vtop:1.0,accel:0.95,mass:1.1,off:0.75,grip:1.03,drive:rwd|7|A tiny truck with a tall box. Narrow, nippy and oddly dignified.`;
for (const line of VEH50.split('\n')) {
  const [id, base, name, kind, price, sc, kit, mods, pd, desc] = line.split('|'); const b = VEHICLES.find(v => v.id === base), s = +sc, v = Object.assign({}, b, { id, base, name, kind, price: +price, sc: s, kit: kit ? kit.split(',') : [], pd: +pd, desc, wk: 1 });
  for (const m of mods.split(',')) { const [k, x] = m.split(':'); if (k === 'drive' || k === 'sound') v[k] = x; else if (k === 'electric' || k === 'mows' || k === 'wk') v[k] = +x; else v[k] = Math.round((b[k] || (k === 'off' ? 0.05 : 1)) * +x * 1000) / 1000; }
  v.off = Math.min(0.95, v.off); v.L = +(b.L * s).toFixed(3); v.W = +(b.W * s).toFixed(3); v.wr = +(b.wr * s * v.wk).toFixed(3); v.radius = +(b.radius * s).toFixed(3); v.mass = Math.round(v.mass * s * s); v.cog = +(v.cog * (1 + (v.wk - 1) * 0.5)).toFixed(3);
  VEHICLES.push(v);
}
export const FAMILIES0 = [['golfcart', 'Golf carts'], ['mower', 'Mowers'], ['scooter', 'Scooters'], ['zeroturn', 'Zero-turns'], ['tractor', 'Tractors'], ['tug', 'Airport & works'], ['kart', 'Karts'], ['utv', 'UTVs']];


export const TIRES = [
  { id: 'turf', name: 'Turf Savers', price: 0, mul: { fairway: 1.08, grass: 1.1 }, base: 0.97, desc: 'Factory fit. Kind to greens.' },
  { id: 'at', name: 'All-Terrain', price: 1200, mul: { gravel: 1.1, dirt: 1.1, scrub: 1.08 }, base: 1.0, desc: 'Gravel and dirt specialist.' },
  { id: 'mud', name: 'Mud Chevrons', price: 1200, mul: { mud: 1.3, dirt: 1.05, grass: 1.12, tarmac: 0.9 }, base: 0.98, desc: 'Claws through the slop.' },
  { id: 'stud', name: 'Ice Studs', price: 1500, mul: { snow: 1.38, deepsnow: 1.3, tarmac: 0.9 }, base: 0.95, desc: 'Bites into snow and ice.' },
  { id: 'slick', name: 'Road Slicks', price: 1500, mul: { tarmac: 1.16 }, base: 0.86, wet: 0.82, desc: 'Dry tarmac only. You were warned.' },
  { id: 'paddle', name: 'Sand Paddles', price: 1200, mul: { sand: 1.32, dune: 1.35 }, base: 0.94, desc: 'Floats over soft sand.' },
];

export const PARTS = {
  engine: { name: 'Engine', levels: [
    { name: 'Stock', price: 0 }, { name: 'Big-Bore Kit', price: 1500 }, { name: 'Race Cam', price: 4000 }, { name: 'Turbo Swap', price: 9000 }] },
  suspension: { name: 'Suspension', levels: [
    { name: 'Stock', price: 0 }, { name: 'Sport Springs', price: 1200 }, { name: 'Rally Coilovers', price: 3500 }] },
  brakes: { name: 'Brakes', levels: [
    { name: 'Stock', price: 0 }, { name: 'Vented Discs', price: 900 }, { name: 'Race Calipers', price: 2400 }] },
  weight: { name: 'Weight', levels: [
    { name: 'Stock', price: 0 }, { name: 'Stripped Out', price: 1000 }, { name: 'Carbon Panels', price: 3200 }] },
  nitro: { name: 'Boost', levels: [
    { name: 'None', price: 0 }, { name: 'Leaf-Blower Boost', price: 2000 }, { name: 'Twin Blowers', price: 4500 }, { name: 'Jet Blower', price: 8000 }] },
  diff: { name: 'Differential', levels: [
    { name: 'Open', price: 0 }, { name: 'Limited-Slip', price: 1400 }, { name: 'Rally Locker', price: 3800 }] },
  cooling: { name: 'Cooling', levels: [
    { name: 'Stock', price: 0 }, { name: 'Big Radiator', price: 900 }, { name: 'Twin Fans', price: 2200 }] },
  armor: { name: 'Protection', levels: [
    { name: 'None', price: 0 }, { name: 'Skid Plate', price: 1100 }, { name: 'Full Underbody Guard', price: 2800 }] },
};

export const COSMETICS = [
  { id: 'lightbar', name: 'Rally Light Bar', price: 600, desc: 'Brighter headlights at night.' },
  { id: 'bullbar', name: 'Bull Bar', price: 800, desc: 'Takes 20% less damage.' },
  { id: 'spoiler', name: 'Rear Wing', price: 700, desc: 'Purely for show. Probably.' },
  { id: 'flag', name: 'Whip Flag', price: 300, desc: 'So the marshals can find you.' },
  { id: 'stacks', name: 'Exhaust Stacks', price: 500, desc: 'Loud pipes win stages.' },
  { id: 'cooler', name: 'Roof Cooler', price: 400, desc: 'Refreshments for the service park.' },
  { id: 'mudflaps', name: 'Mud Flaps', price: 300, desc: 'Keeps the co-driver slightly cleaner.' },
  { id: 'spare', name: 'Spare Wheel', price: 500, desc: 'Punctures hurt 40% less.' },
  { id: 'underglow', name: 'Underglow', price: 900, desc: 'Neon in your accent colour. Glows at night.' },
  { id: 'snorkel', name: 'Snorkel', price: 600, desc: 'Water crossings slow you 40% less.' },
  { id: 'jerry', name: 'Jerry Can', price: 250, desc: 'For that expedition look.' },
  { id: 'banner', name: 'Team Banner', price: 200, desc: 'Your team name up front.' },
];

export const PAINTS = [0xd62828, 0xf77f00, 0xfcbf49, 0x2a9d8f, 0x2b6cb0, 0x1d3557, 0x7b2cbf, 0xe5e5e5, 0x1b1b1e, 0x3a7d44, 0xff5d8f, 0x8d99ae, 0x6b4226, 0x00b4d8, 0xfff3b0, 0x9d0208, 0x386641, 0x023e8a, 0xb5179e, 0xffb703, 0x4a4e69, 0xc0c0c8, 0x7f5539, 0x80ed99];

export const CREWS = [
  { id: 'fury', team: 'Fairway Fury', driver: 'Buck "Bogey" Malone', co: 'Tee Wilson', c1: 0xd62828, c2: 0xffffff, perk: 'grass', perkText: '+7% grip on fairway and grass', pitch: 1.0, skill: 0.985 },
  { id: 'sod', team: 'Sod Squad', driver: 'Greta Lawnqvist', co: 'Mo Grassley', c1: 0x2a9d8f, c2: 0xfcbf49, perk: 'accel', perkText: '+6% acceleration', pitch: 1.25, skill: 0.99 },
  { id: 'turf', team: 'Turf Burners', driver: 'Rico Divot', co: 'Sandy Trapp', c1: 0xf77f00, c2: 0x1b1b1e, perk: 'boost', perkText: 'Boost recharges 40% faster', pitch: 0.85, skill: 0.975 },
  { id: 'clip', team: 'Clippings Racing', driver: 'Clive Hedgerow', co: 'Fern Topiary', c1: 0x3a7d44, c2: 0xe5e5e5, perk: 'tough', perkText: '30% less crash damage', pitch: 1.35, skill: 0.97 },
  { id: 'two', team: 'Team Two-Stroke', driver: 'Hank Chokelever', co: 'Pru Primer', c1: 0x2b6cb0, c2: 0xffd166, perk: 'speed', perkText: '+4% top speed', pitch: 1.15, skill: 1.0 },
  { id: 'mulch', team: 'Mulch Ado', driver: 'Wilma Wheelie', co: 'Bart Bagger', c1: 0x7b2cbf, c2: 0xfcbf49, perk: 'cash', perkText: '+20% prize credits', pitch: 0.75, skill: 0.965 },
  { id: 'party', team: 'Par-Tee Animals', driver: 'Chip Shanks', co: 'Birdie Putnam', c1: 0xff5d8f, c2: 0x1d3557, perk: 'offroad', perkText: 'Off-road slows you 30% less', pitch: 1.3, skill: 0.96 },
  { id: 'green', team: 'Green Machine', driver: 'Ivy Rakes', co: 'Moe Stripes', c1: 0x1b1b1e, c2: 0x8ac926, perk: 'wet', perkText: '+8% grip in rain and snow', pitch: 0.9, skill: 0.98 },
];

export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4];
export const DIFFS = [
  { id: 'rookie', name: 'Rookie', pace: 0.86, prize: 0.8 },
  { id: 'pro', name: 'Pro', pace: 0.93, prize: 1.0 },
  { id: 'legend', name: 'Legend', pace: 1.0, prize: 1.3 },
];

export const WX_TIP = (W) => !W ? '' : (W.burst ? 'Comes and goes. ' : '') + (W.build ? 'Gets worse through the stage. ' : '') + (W.burn ? 'Burns off as you go. ' : '') + (W.patch ? 'Sits in banks. ' : '') + (W.dry ? 'Roads dry out as you go. ' : '') + (W.light ? 'Lightning. ' : '') + (W.wind ? (W.wind > 1.2 ? 'Very strong wind. ' : 'Windy. ') : '') + (W.frost ? 'Ice on tarmac. ' : '') + (W.hail ? 'Hail. ' : '') + (W.fogAbs && W.fogAbs[1] < 200 ? 'Very poor visibility. ' : '') + 'Tyres: ' + (W.wet === 2 ? 'Ice Studs' : W.frost ? 'Ice Studs or All-Terrain' : W.wet === 1 ? ((W.wk || 1) > 1.1 ? 'Mud Chevrons or All-Terrain' : 'All-Terrain') : W.p === 'dust' ? 'Sand Paddles or All-Terrain' : 'your dry choice') + '.';

// the 133 period machines share one garage with the other two rally games
export const addVehicles = (l) => { for (const v of l) if (!VEHICLES.some((x) => x.id === v.id)) VEHICLES.push(v); };
export const FAMILIES = [...FAMILIES0];
export const addFamilies = (l) => { for (const g of l) if (!FAMILIES.some((x) => x[0] === g)) FAMILIES.push([g, g]); };
// weather sorted by what it does to the drive
export const WX_GROUPS = [['Dry', ['clear', 'intervals', 'cloudy', 'overcast', 'dynamic']], ['Wet', ['drizzle', 'mizzle', 'showers', 'rain', 'downpour', 'cloudburst', 'monsoon', 'aftermath']], ['Storm', ['storm', 'thundery', 'squall', 'hail', 'drystorm', 'thundersnow']], ['Snow and ice', ['flurries', 'lightsnow', 'snow', 'heavysnow', 'blizzard', 'whiteout', 'sleet', 'icestorm', 'blackice', 'thaw']], ['Wind', ['gale', 'blowdust', 'dust', 'sandstorm']], ['Heat', ['haze', 'smoke']], ['Fog', ['mist', 'fog', 'groundfog', 'fogbanks', 'icefog', 'seafret']]];
