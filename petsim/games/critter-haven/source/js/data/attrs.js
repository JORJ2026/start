/* 20 personality attributes. Every pet gets its own set (seeded from its id/seed + species tendencies);
   they change how it moves, learns, eats, plays, sleeps and reacts. Values are 0-100. */
(function (PS) {
  'use strict';
  const clamp = PS.clamp;
  const INFO = [
    ['vigor', '⚡', 'Vigor', 'Lazy', 'Tireless', 'Walking speed, how often it roams, how fast energy drains.'],
    ['curiosity', '🔍', 'Curiosity', 'Incurious', 'Nosy', 'Investigates bowls, toys and visitors; loves brand-new toys.'],
    ['boldness', '🦁', 'Boldness', 'Timid', 'Fearless', 'Startles less, copes with the vet and new places better.'],
    ['affection', '💗', 'Affection', 'Aloof', 'Cuddly', 'Bond and social gain from petting; comes over to you on its own.'],
    ['independence', '🧭', 'Independence', 'Clingy', 'Self-reliant', 'Slows the loss of social need; prefers elevated and enclosed beds.'],
    ['sociability', '🫂', 'Sociability', 'Loner', 'Social butterfly', 'Joins companions, gains more from company, hates being alone.'],
    ['playfulness', '🎾', 'Playfulness', 'Serious', 'Goofball', 'Fun gained from play and how fast fun runs down.'],
    ['intelligence', '🧠', 'Intelligence', 'Slow learner', 'Genius', 'Learns tricks faster; extra rewards from puzzle toys.'],
    ['obedience', '🎓', 'Obedience', 'Rebel', 'Eager to please', 'Chance to perform a trick; responds when you call it.'],
    ['patience', '🧘', 'Patience', 'Squirmy', 'Zen', 'Tolerates baths, grooming, clipping and exams without stress.'],
    ['appetite', '🍖', 'Appetite', 'Nibbler', 'Bottomless pit', 'How fast hunger returns and how much each meal fills.'],
    ['pickiness', '👃', 'Pickiness', 'Eats anything', 'Gourmet', 'Favourite foods are a big hit; others may be refused.'],
    ['neatness', '🧼', 'Neatness', 'Messy', 'Spotless', 'Hygiene loss and how often it makes a mess.'],
    ['vocality', '🗣️', 'Vocality', 'Silent', 'Chatterbox', 'How often it calls out, chirps, barks or meows by itself.'],
    ['preyDrive', '🎯', 'Prey Drive', 'Placid', 'Born hunter', 'Chases lasers, wands and moving toys harder; pounces more.'],
    ['destructiveness', '🪓', 'Destructiveness', 'Gentle', 'Wrecking ball', 'Chews toys to bits and sometimes makes extra mess.'],
    ['vanity', '👑', 'Vanity', 'Hates dressing up', 'Fashionista', 'Loves costumes and bows — or is stressed by them.'],
    ['territoriality', '🚧', 'Territoriality', 'Easygoing', 'Possessive', 'Squabbles with housemates; strongly prefers its own bed.'],
    ['sleepiness', '😴', 'Sleepiness', 'Insomniac', 'Napper', 'Naps more often and recovers energy faster in bed.'],
    ['resilience', '🛡️', 'Resilience', 'Delicate', 'Tough as nails', 'Resists illness and recovers faster.']
  ];
  const KEYS = INFO.map(i => i[0]);
  const BASE = {
    cat: { independence: 72, affection: 55, curiosity: 72, preyDrive: 82, neatness: 88, sleepiness: 78, obedience: 22, vocality: 55, territoriality: 70, playfulness: 62, patience: 38, pickiness: 68, vanity: 35 },
    dog: { affection: 86, sociability: 82, obedience: 72, playfulness: 82, vigor: 72, independence: 24, vocality: 66, intelligence: 66, appetite: 78, destructiveness: 55, territoriality: 52, preyDrive: 55, vanity: 55, pickiness: 25, patience: 55 },
    raccoon: { curiosity: 92, intelligence: 80, independence: 72, obedience: 18, destructiveness: 70, pickiness: 30, vanity: 25, patience: 35 },
    weasel: { vigor: 90, curiosity: 90, playfulness: 90, preyDrive: 78, obedience: 30, sleepiness: 80, destructiveness: 60 },
    possum: { boldness: 25, patience: 60, vigor: 30, sleepiness: 70, independence: 82, resilience: 70, appetite: 70 },
    deer: { boldness: 22, sociability: 70, vigor: 66, independence: 55, affection: 35, obedience: 25 },
    bird: { vocality: 85, intelligence: 70, curiosity: 74, sociability: 72, neatness: 72, vanity: 62, vigor: 70, preyDrive: 20, obedience: 50 },
    squirrel: { vigor: 90, curiosity: 82, boldness: 45, appetite: 66, destructiveness: 55, independence: 70 },
    mouse: { boldness: 25, curiosity: 74, vigor: 80, neatness: 66, resilience: 35, sociability: 60 },
    rat: { intelligence: 84, affection: 74, sociability: 82, curiosity: 82, obedience: 55, playfulness: 76, neatness: 78 },
    fish: { vocality: 0, affection: 8, obedience: 5, intelligence: 22, sociability: 60, destructiveness: 0, vanity: 15, patience: 70, preyDrive: 25, vigor: 55 },
    hamster: { sleepiness: 74, boldness: 38, independence: 80, vigor: 76, destructiveness: 52, sociability: 15, territoriality: 82 },
    snake: { affection: 12, vigor: 22, patience: 85, independence: 90, vocality: 5, obedience: 8, sleepiness: 62, preyDrive: 60, vanity: 10, appetite: 40 },
    chinchilla: { vigor: 78, boldness: 35, neatness: 75, sociability: 62, resilience: 30, playfulness: 70 },
    primate: { intelligence: 92, curiosity: 92, playfulness: 86, vanity: 70, destructiveness: 62, sociability: 86, obedience: 45, vocality: 70, boldness: 62 },
    rabbit: { boldness: 30, neatness: 80, playfulness: 66, destructiveness: 55, affection: 50, sociability: 65 },
    guinea: { vocality: 80, boldness: 28, sociability: 82, neatness: 40, appetite: 80, playfulness: 45 },
    fox: { curiosity: 88, preyDrive: 78, independence: 80, obedience: 25, vocality: 70, playfulness: 76 },
    hedgehog: { boldness: 20, independence: 88, sleepiness: 75, patience: 40, sociability: 12, affection: 22 },
    lizard: { affection: 18, vigor: 35, patience: 75, independence: 88, vocality: 4, obedience: 10, vanity: 12, preyDrive: 55 },
    turtle: { affection: 15, vigor: 20, patience: 90, independence: 90, vocality: 3, obedience: 8, sleepiness: 65, resilience: 80, vanity: 20 },
    farm: { sociability: 78, appetite: 80, boldness: 40, obedience: 45, destructiveness: 50, vocality: 60, territoriality: 55 },
    exotic: { curiosity: 82, playfulness: 70, intelligence: 68, independence: 62, destructiveness: 58 }
  };
  const mul32 = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const strHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  function generate(def) {
    const r = mul32((def.seed | 0) ^ strHash(def.species));
    const base = BASE[def.species] || {}; const a = {};
    for (const k of KEYS) { const b = base[k] ?? 50; a[k] = Math.round(clamp(b + (r() + r() - 1) * 42, 2, 98)); }
    return a;
  }
  function ensure(def) { if (!def.attr || KEYS.some(k => def.attr[k] === undefined)) def.attr = Object.assign(generate(def), def.attr || {}); return def.attr; }
  // 0..1 value for a pet (or def)
  function v(pet, k) { const d = pet.def || pet; return (ensure(d)[k]) / 100; }
  // linear map of the attribute onto [lo, hi]
  function f(pet, k, lo, hi) { return lo + (hi - lo) * v(pet, k); }
  function label(val) { return val >= 85 ? 'Extreme' : val >= 68 ? 'High' : val >= 45 ? 'Average' : val >= 25 ? 'Low' : 'Very low'; }
  function top(def, n) { const a = ensure(def); return INFO.map(i => [i, Math.abs(a[i[0]] - 50)]).sort((x, y) => y[1] - x[1]).slice(0, n || 3).map(([i]) => ({ key: i[0], icon: i[1], name: a[i[0]] >= 50 ? i[4] : i[3], val: a[i[0]] })); }
  function grow(pet, k, amt) { const a = ensure(pet.def); a[k] = clamp((a[k] || 50) + amt, 0, 100); }
  // deterministic favourites: roughly one item in three of any kind is this pet's favourite
  function likes(def, id, salt) { return (strHash((def.seed | 0) + ':' + (salt || '') + ':' + id) % 3) === 0; }
  // how a pet describes its character in one line
  function summary(def) { const t = top(def, 3).map(x => x.name.toLowerCase()); return t.join(', '); }
  PS.Attr = { KEYS, INFO, BASE, ensure, generate, v, f, label, top, grow, likes, summary, strHash, mul32 };
})(window.PS);
