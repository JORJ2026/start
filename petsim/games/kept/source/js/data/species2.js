/* KEPT — Expansion 2: 100 more animals (primates, rabbits, foxes, sloths and more).
   Loaded after items, recipes, ailments and stories. Extends D.species / D.VARIANTS / D.breeds,
   adds food, toys and recipes for them, patches ailment groups, and writes a story per new species. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const U = K.util;
  const LABELS = { hunger: 'Fed', thirst: 'Water', hygiene: 'Clean', fun: 'Fun', energy: 'Rest', health: 'Health', bond: 'Bond' };
  const S = (id, name, plural, habitat, diet, price, voice, shine, decay, blurb, labels) =>
    ({ id, name, plural, plan: 'quad', habitat, diet, price, voice, shine, labels: Object.assign({}, LABELS, labels || {}), decay, blurb });

  const NEW = [
    S('monkey', 'Monkey', 'Monkeys', 'free', 'omnivore', 1400, 'chitter', '#ffd06a', { hunger: 1.4, thirst: 1.2, hygiene: 1.1, fun: 2.0, energy: 1.0 },
      'Clever hands, loud opinions. Gets bored. Bored monkeys open things.', { fun: 'Stimulation' }),
    S('ape', 'Ape', 'Apes', 'free', 'omnivore', 4200, 'hoot', '#ffb04a', { hunger: 1.3, thirst: 1.2, hygiene: 1.0, fun: 2.2, energy: 0.9 },
      'Strong enough to unmake your house. Gentle enough not to. Mostly.', { fun: 'Stimulation' }),
    S('lemur', 'Lemur & Prosimian', 'Lemurs', 'free', 'omnivore', 1100, 'squeak', '#ffe05a', { hunger: 1.2, thirst: 1.1, hygiene: 0.9, fun: 1.5, energy: 1.0 },
      'Huge night-eyes. Sunbathes at the window. Stares at the empty chair.'),
    S('rabbit', 'Rabbit', 'Rabbits', 'cage', 'herbivore', 70, 'squeak', '#ff4a4a', { hunger: 1.3, thirst: 1.2, hygiene: 1.0, fun: 1.2, energy: 0.9 },
      'Soft, silent, thumps at things you cannot see.'),
    S('guineapig', 'Guinea Pig', 'Guinea Pigs', 'cage', 'herbivore', 45, 'squeak', '#ff5a4a', { hunger: 1.4, thirst: 1.3, hygiene: 1.1, fun: 1.1, energy: 0.8 },
      'Wheeks at the fridge. Needs vitamin C and a friend. Two friends.'),
    S('hedgehog', 'Hedgehog', 'Hedgehogs', 'cage', 'insectivore', 130, 'chuff', '#ff6a3a', { hunger: 1.0, thirst: 0.9, hygiene: 1.0, fun: 1.2, energy: 1.1 },
      'Prickly, nocturnal, brave in the dark. Anoints itself with foam.'),
    S('fox', 'Fox', 'Foxes', 'free', 'omnivore', 750, 'chitter', '#d8ff6a', { hunger: 1.2, thirst: 1.1, hygiene: 1.0, fun: 1.5, energy: 0.9 },
      'Screams at night. Buries your keys. Smells faintly of musk and moonlight.'),
    S('skunk', 'Skunk', 'Skunks', 'free', 'omnivore', 520, 'chuff', '#ffd06a', { hunger: 1.1, thirst: 1.0, hygiene: 1.1, fun: 1.2, energy: 0.9 },
      'Warns you twice. There is no third time.'),
    S('otter', 'Otter', 'Otters', 'free', 'carnivore', 1800, 'chitter', '#a0ffd8', { hunger: 1.6, thirst: 1.4, hygiene: 1.5, fun: 1.8, energy: 1.0 },
      'Needs water, fish and play. Leaves wet footprints that lead to the hallway.'),
    S('sloth', 'Sloth', 'Sloths', 'free', 'herbivore', 2200, 'chuff', '#c8ff6a', { hunger: 0.5, thirst: 0.6, hygiene: 0.5, fun: 0.6, energy: 0.4 },
      'Slow. Patient. Has been in the same corner for six hours. Has it moved?'),
    S('pig', 'Mini Pig', 'Mini Pigs', 'free', 'omnivore', 480, 'oink', '#ffb0b0', { hunger: 1.6, thirst: 1.2, hygiene: 1.0, fun: 1.3, energy: 0.9 },
      'Smarter than your dog. Opens the fridge. Roots up the carpet.'),
    S('goat', 'Goat', 'Goats', 'free', 'herbivore', 260, 'bleat', '#f4f0c8', { hunger: 1.3, thirst: 1.1, hygiene: 0.7, fun: 1.4, energy: 0.8 },
      'Climbs the furniture. Eats the curtains. Stares sideways at nothing.'),
    S('exotic', 'Exotic', 'Exotics', 'free', 'omnivore', 1500, 'chitter', '#ffe05a', { hunger: 1.2, thirst: 1.1, hygiene: 1.0, fun: 1.4, energy: 0.9 },
      'Meerkats, capybaras and stranger things. Each needs its own rules.')
  ];

  /* flags: s=size scale, tl=tail length mult, face=skin hex, hand=hand hex, ruff, mane, cap, stache, big, etc.
     Pattern 'primate' paints a bare face + paler chest. */
  const V = {
    monkey: [
      'Common Marmoset|primate|8a7a68,d8d0c0|4|s=0.5;tl=2.2;tufts=1;face=d8b8a8;little=1',
      'Pygmy Marmoset|primate|a89060,d8c8a0|5|s=0.3;tl=2.2;face=d8b8a8;little=1',
      'Black-tufted Marmoset|primate|3a2e28,8a7a60|4|s=0.5;tl=2.2;tufts=1;face=c8a898;little=1',
      'Cotton-top Tamarin|primate|3a3430,f4f2ee|4|s=0.5;tl=2.4;mane=f6f4ee;face=2a2220;little=1',
      'Golden Lion Tamarin|primate|e8902a,f2a83a|5|s=0.55;tl=2.4;mane=f2b04a;face=3a2a20;little=1',
      'Emperor Tamarin|primate|7a7a80,e8e4dc|5|s=0.55;tl=2.4;stache=1;face=2a2220;little=1',
      'Saddle-back Tamarin|primate|2a2420,b8803a|4|s=0.5;tl=2.4;face=2a2220;little=1',
      'Common Squirrel Monkey|primate|b8a060,e8dcc0|4|s=0.6;tl=2.2;face=ece4d8;cap=1;little=1',
      'Bolivian Squirrel Monkey|primate|a8a070,e8dcc0|4|s=0.6;tl=2.2;face=ece4d8;cap=1;little=1',
      'Dusky Titi Monkey|primate|5a4a3c,b8a888|4|s=0.6;tl=1.6;face=3a2a22;little=1',
      'Northern Owl Monkey|primate|8a8478,e8dcc8|4|s=0.65;tl=1.8;face=e8dcc8;bigeyes=1;little=1',
      "Goeldi's Monkey|primate|1a1614,3a342e|5|s=0.5;tl=1.8;ruff=1;face=1a1614;little=1",
      'Brown Capuchin|primate|5a4430,e0d4b8|5|s=0.9;tl=1.6;face=e8d8c8;cap=1',
      'White-faced Capuchin|primate|1c1816,f2eee4|5|s=0.9;tl=1.6;face=e8c8c0;whitefront=1',
      'Vervet Monkey|primate|8a9080,e8e8e0|4|s=1.0;tl=2.0;face=1c1816',
      'Patas Monkey|primate|c8683a,f0e8dc|5|s=1.2;tl=1.9;face=2a2420;legs=long',
      'Rhesus Macaque|primate|a89070,c8b898|4|s=1.0;tl=1.0;face=d8a090',
      'Japanese Macaque|primate|8a8a8c,a8a09a|4|s=1.0;tl=0.3;face=c88070;ruff=1',
      'Barbary Macaque|primate|8a7a60,a89878|3|s=1.0;tl=0;face=d8b8a0',
      'Crab-eating Macaque|primate|7a6a58,b8a888|4|s=0.9;tl=1.5;face=c8a898',
      'Mona Monkey|primate|8a6a48,e8e0d0|4|s=0.9;tl=2.2;face=b88878',
      "De Brazza's Monkey|primate|7a7a78,e8e4dc|5|s=1.0;tl=2.0;face=d8a890;stache=1",
      'Black Spider Monkey|primate|1c1816,2a2420|5|s=1.3;tl=2.4;legs=long;face=c8a090',
      'Red Howler Monkey|primate|a8381c,c8582c|5|s=1.2;tl=2.0;ruff=1;beard=1;face=2a2220',
      'Proboscis Monkey|primate|b0683a,d8c8b0|5|s=1.4;tl=1.8;face=d8a080;bignose=1',
      'Black-and-white Colobus|primate|141210,f4f2ee|5|s=1.1;tl=2.4;ruff=1;face=1a1614;cape=f4f2ee',
      'Hamadryas Baboon|primate|a8a090,c8c0b0|5|s=1.5;tl=1.2;mane=c8c0b0;face=b88878;snout=1',
      'Mandrill|primate|6a5a48,3a8ac8|5|s=1.5;tl=0.2;face=c82a2a;mane=8a7a5a;snout=1;bluecheeks=1'
    ],
    ape: [
      'Common Chimpanzee|primate|1c1816,2a2420|5|s=1.3;face=c8a090;hand=3a3430;ears=big',
      'Western Chimpanzee|primate|1c1816,2a2420|5|s=1.3;face=b89080;hand=3a3430;ears=big',
      'Eastern Chimpanzee|primate|1a1614,2a2420|5|s=1.3;face=2a2220;hand=2a2220;ears=big',
      'Juvenile Chimpanzee|primate|221c1a,2e2824|4|s=0.9;face=e0b8a8;hand=6a5a50;ears=big;tailtuft=1',
      'Bonobo|primate|141210,201c1a|5|s=1.2;face=1a1614;hand=1a1614;part=1;slim=1',
      'Western Lowland Gorilla|primate|3a3634,4a4644|5|s=1.5;face=1a1614;hand=1a1614;gorilla=1',
      'Silverback Gorilla|primate|3a3634,a8a8a4|5|s=1.7;face=1a1614;hand=1a1614;gorilla=1;silver=1',
      'Mountain Gorilla|primate|1c1a1a,2a2828|5|s=1.6;face=141212;hand=141212;gorilla=1;furlong=1',
      'Bornean Orangutan|primate|b8582a,d8783a|5|s=1.2;face=3a2a22;hand=5a3a2a;orang=1',
      'Sumatran Orangutan|primate|c8683a,e8883a|5|s=1.2;face=3a2a22;hand=5a3a2a;orang=1;furlong=1',
      'White-handed Gibbon|primate|2a2420,f2eee4|4|s=0.75;face=1a1614;hand=f2eee4;gibbon=1;ring=f2eee4',
      'Siamang|primate|141210,201c1a|5|s=0.85;face=1a1614;hand=141210;gibbon=1;throat=1',
      'Black-crested Gibbon|primate|141210,2a2420|5|s=0.7;face=1a1614;hand=141210;gibbon=1;crest=1',
      'Northern White-cheeked Gibbon|primate|1a1614,f2eee4|5|s=0.7;face=1a1614;hand=1a1614;gibbon=1;cheek=f2eee4'
    ],
    lemur: [
      'Ring-tailed Lemur|primate|8a8a90,f2eee4|3|s=0.7;tl=2.4;rings=1;face=f2eee4;eyering=1',
      'Black-and-white Ruffed Lemur|primate|141210,f4f2ee|4|s=0.75;tl=2.2;face=141210;ruff=1;pied=1',
      'Red Ruffed Lemur|primate|b8341a,141210|4|s=0.75;tl=2.2;face=141210;ruff=1',
      "Coquerel's Sifaka|primate|f4f0e6,8a3a1a|5|s=0.8;tl=1.9;face=141210;sifaka=1",
      "Verreaux's Sifaka|primate|f6f4ee,5a3a28|5|s=0.8;tl=1.9;face=141210;sifaka=1",
      'Aye-aye|primate|2a2420,8a7a68|5|s=0.6;tl=2.4;face=c8a090;ayeaye=1;furlong=1',
      'Greater Bushbaby|primate|8a7a68,d8d0c0|4|s=0.4;tl=2.4;face=d8c8b8;bigeyes=1;bigears=1',
      'Pygmy Slow Loris|primate|a8886a,d8c8a8|5|s=0.3;tl=0;face=c8a890;bigeyes=1;eyering=1',
      'Grey Mouse Lemur|primate|8a8478,d8d0c0|4|s=0.25;tl=2.0;face=d8c8b8;bigeyes=1',
      'Philippine Tarsier|primate|8a7a68,a89888|5|s=0.25;tl=2.2;face=a89080;bigeyes=1;bigears=1'
    ],
    rabbit: [
      'Holland Lop|berkshire|c8a888,f4ece0|2|lop=1;s=0.8',
      'Mini Rex|solid|8a6a4a,8a6a4a|2|rex=1;s=0.8',
      'Netherland Dwarf|agouti|a89070,e8dcc8|3|s=0.6',
      'Lionhead|berkshire|e8dcc8,f4f2ee|3|mane=1;s=0.7',
      'Flemish Giant|agouti|8a8078,c8c0b0|2|s=1.7',
      'English Angora|solid|f6f4ee,f6f4ee|4|wool=1;s=0.9',
      'Dutch Rabbit|piebald|f4f2ee,2a2624|2|s=0.8',
      'New Zealand White|solid|f6f4ee,f6f4ee|1|albino=1;s=1.1',
      'French Lop|piebald|c8b8a0,f4f0e8|2|lop=1;s=1.4',
      'Himalayan Rabbit|point|f4f1ec,3a2e28|2|albino=1;s=0.8'
    ],
    guineapig: [
      'American Guinea Pig|berkshire|c8a070,f4ece0|1|',
      'Abyssinian Guinea Pig|piebald|8a6a4a,f4ece0|2|rosette=1',
      'Peruvian Guinea Pig|solid|d8c4a0,d8c4a0|4|long=1',
      'Teddy Guinea Pig|agouti|a88a60,e8dcc8|2|curl=1',
      'Skinny Pig|solid|e0b8a8,e0b8a8|4|hairless=1',
      'Silkie Guinea Pig|berkshire|8a6a48,f4f0ea|3|long=1',
      'Texel Guinea Pig|solid|3a2e28,3a2e28|4|long=1;curl=1',
      'Crested Guinea Pig|berkshire|3a2a22,f4f2ee|2|crest=1'
    ],
    hedgehog: [
      'African Pygmy Hedgehog|agouti|6a5a4a,e8dcc8|3|',
      'Albino Hedgehog|solid|f4f0e8,f4f0e8|3|albino=1',
      'Cinnamon Hedgehog|agouti|a8744a,e8d4b0|3|',
      'European Hedgehog|agouti|5a4a3c,b8a888|4|s=1.4;wild=1'
    ],
    fox: [
      'Red Fox|fox|c8581c,f4eee4|4|',
      'Silver Fox|fox|3a3a40,e8e8ec|4|silver=1',
      'Arctic Fox|solid|f6f6f4,e8e8e8|5|arctic=1',
      'Fennec Fox|fox|e8c898,f6ecd8|4|fennec=1',
      'Gray Fox|fox|7a7a80,d89a5a|4|',
      'Swift Fox|fox|b8986a,e8dcc0|4|s=0.8'
    ],
    skunk: [
      'Striped Skunk|chipmunk|141414,f4f2ee|3|stripe=1',
      'Spotted Skunk|piebald|141414,f4f2ee|4|s=0.7',
      'Lavender Skunk|chipmunk|8a8494,f4f2ee|3|stripe=1'
    ],
    otter: [
      'Asian Small-clawed Otter|solid|6a5444,b8a490|5|s=0.8;pale=1',
      'North American River Otter|solid|4a3a30,a89888|5|',
      'Eurasian Otter|solid|5a4636,c8b8a0|5|'
    ],
    sloth: [
      'Brown-throated Three-toed Sloth|solid|9a8a70,6a5a44|4|mask=1',
      "Linnaeus's Two-toed Sloth|solid|b8a88a,8a7a60|4|",
      'Pygmy Three-toed Sloth|solid|8a8a6a,6a6a48|5|s=0.6'
    ],
    pig: [
      'Juliana Mini Pig|piebald|c8b8a0,2a2420|3|spots=1',
      'Kunekune Pig|solid|c89a70,c89a70|2|tassels=1;fuzzy=1',
      'Vietnamese Potbelly Pig|solid|1c1a19,1c1a19|3|belly=1'
    ],
    goat: [
      'Nigerian Dwarf Goat|piebald|b8783a,f4ece0|2|s=0.8',
      'Pygmy Goat|agouti|7a6a58,1c1a19|2|s=0.8',
      'Nubian Goat|piebald|b8683a,f4ece0|3|lop=1;s=1.2'
    ],
    exotic: [
      'Meerkat|raccoon|c8a878,3a2a20|4|kind=meerkat',
      'Capybara|solid|8a6a48,8a6a48|4|kind=capy',
      'Red Panda|panda|b8481c,2a1a16|5|kind=panda',
      'Nine-banded Armadillo|banded|7a6a5a,b8a898|4|kind=armadillo',
      'Kinkajou|solid|c8a060,c8a060|5|kind=kinkajou'
    ]
  };

  // ---- register species and breeds (same builders as species.js) ----
  function colors(str) { return String(str).split(',').map(s => '#' + s.trim()); }
  function flags(str) {
    const o = {};
    String(str || '').split(';').forEach(kv => { if (!kv) return; const p = kv.split('='); const v = p[1]; o[p[0]] = v === undefined ? 1 : /^[0-9a-f]{6}$/i.test(v) ? v : isNaN(+v) ? v : +v; });
    return o;
  }
  function priceFor(sp, diff, name) { const h = (U.hash(name) % 1000) / 1000; return Math.round(sp.price * (0.7 + diff * 0.18 + h * 0.5) / 5) * 5; }

  NEW.forEach(sp => { D.species.push(sp); D.speciesById[sp.id] = sp; D.breeds[sp.id] = []; D.VARIANTS[sp.id] = V[sp.id]; });
  NEW.forEach(sp => {
    V[sp.id].forEach(line => {
      const f = line.split('|');
      const b = { id: sp.id + '_' + U.slug(f[0]), species: sp.id, name: f[0], pattern: f[1], colors: colors(f[2]), diff: +f[3], flags: flags(f[4]), price: priceFor(sp, +f[3], f[0]) };
      D.breeds[sp.id].push(b); D.breedById[b.id] = b;
    });
  });
  D.NEW_SPECIES = NEW.map(s => s.id);
  D.PRIMATES = ['monkey', 'ape', 'lemur'];

  // ---- items: food / toys / care for the new species ----
  const add = (id, list) => { const it = D.itemById[id]; if (it && Array.isArray(it.for)) list.forEach(s => { if (it.for.indexOf(s) < 0) it.for.push(s); }); };
  const item = (id, name, cat, price, uses, forList, eff, desc) => { const it = { id, name, cat, price, uses, for: forList, eff, desc }; D.items.push(it); D.itemById[id] = it; };
  const MAMMALS = D.NEW_SPECIES.slice();
  // generic catch-all lists get the new mammals
  D.items.forEach(it => { if (Array.isArray(it.for) && it.for.indexOf('dog') >= 0 && it.for.indexOf('mouse') >= 0) MAMMALS.forEach(s => { if (it.for.indexOf(s) < 0) it.for.push(s); }); });
  D.ALL_SPECIES.length = 0; D.species.forEach(s => D.ALL_SPECIES.push(s.id));

  item('primate_chow', 'Primate Diet Biscuits', 'food', 30, 12, ['monkey', 'ape', 'lemur'], { hunger: 34, health: 2 }, 'Complete old-world / new-world primate biscuits.');
  item('fresh_fruit', 'Fresh Fruit & Vegetable Box', 'food', 22, 8, ['monkey', 'ape', 'lemur', 'sloth', 'pig', 'exotic', 'rabbit', 'guineapig'], { hunger: 26, thirst: 8, fun: 3, health: 1 }, 'Seasonal produce. Keep fruit modest; veg first.');
  item('leaf_browse', 'Fresh Leaf Browse Bundle', 'food', 20, 8, ['sloth', 'ape', 'lemur', 'monkey', 'goat'], { hunger: 24, health: 2 }, 'Hibiscus, mulberry and other safe leaves.');
  item('rabbit_pellets', 'Timothy Rabbit Pellets', 'food', 16, 14, ['rabbit'], { hunger: 28, health: 2 }, 'Plain pellets. Hay is the real diet.');
  item('guinea_pellets', 'Vitamin-C Guinea Pig Pellets', 'food', 15, 14, ['guineapig'], { hunger: 28, health: 2 }, 'Stabilised vitamin C. Fresh bell pepper helps too.');
  item('hedgehog_food', 'Insectivore Hedgehog Diet', 'food', 18, 12, ['hedgehog'], { hunger: 30, health: 1 }, 'High-protein, low-fat kibble and dried insects.');
  item('fox_chow', 'Meat-based Canid Diet', 'food', 28, 10, ['fox', 'skunk', 'exotic'], { hunger: 34, health: 1 }, 'Meat first, with taurine.');
  item('fish_feed', 'Whole Fish & Crayfish Tray', 'food', 30, 6, ['otter'], { hunger: 40, thirst: 6, health: 2 }, 'Thawed whole fish. Otters need a lot of it.');
  item('goat_feed', 'Goat Grain & Mineral Mix', 'food', 20, 12, ['goat', 'pig'], { hunger: 30, health: 1 }, 'Copper-safe goat mineral included.');
  item('pig_pellets', 'Mini Pig Pellets', 'food', 22, 12, ['pig'], { hunger: 32, health: 1 }, 'Measured portions; they will always want more.');
  add('hay_timothy', ['rabbit', 'guineapig', 'goat', 'sloth', 'exotic']);
  add('omni_chow', ['fox', 'skunk', 'hedgehog', 'exotic']);
  add('insects', ['hedgehog', 'monkey', 'lemur', 'fox', 'skunk', 'exotic', 'ape']);
  add('fruit_bits', ['monkey', 'ape', 'lemur', 'sloth', 'rabbit', 'guineapig', 'pig', 'exotic']);
  add('nut_mix', ['monkey', 'ape', 'lemur', 'pig']);
  add('toy_chew', ['rabbit', 'guineapig', 'hedgehog']);

  item('toy_swing', 'Rope Swing & Climbing Net', 'toy', 38, 0, ['monkey', 'ape', 'lemur', 'sloth', 'exotic'], { fun: 24 }, 'Something to hang from. They will hang from you, too.');
  item('toy_puzzle_box', 'Primate Puzzle Box', 'toy', 34, 0, ['monkey', 'ape', 'lemur', 'exotic', 'pig', 'fox', 'otter'], { fun: 28 }, 'Locks, latches and a hidden grape. Smart animals need hard problems.');
  item('toy_mirror_big', 'Shatterproof Mirror', 'toy', 22, 0, ['monkey', 'ape', 'lemur'], { fun: 16 }, 'They look at it a long time.');
  item('toy_wading', 'Paddling Pool & Floating Toys', 'toy', 36, 0, ['otter', 'pig', 'exotic'], { fun: 26, hygiene: 6 }, 'Water play. Expect a flood.');
  item('toy_digbox', 'Digging Box & Burrow Tube', 'toy', 24, 0, ['fox', 'skunk', 'rabbit', 'guineapig', 'hedgehog', 'pig', 'exotic'], { fun: 22 }, 'Dig, bury, hide.');
  item('toy_climb_goat', 'Goat Climbing Platform', 'toy', 40, 0, ['goat'], { fun: 24 }, 'Better the platform than the sofa.');
  item('toy_cuddle', 'Heated Hide Hut', 'toy', 22, 0, ['rabbit', 'guineapig', 'hedgehog', 'sloth'], { fun: 14, energy: 6 }, 'A warm place to disappear.');
  item('heat_pad', 'Hedgehog Heat Lamp', 'care', 30, 0, ['hedgehog', 'sloth'], { fun: 20 }, 'Hedgehogs need steady warmth, not a cold room.');
  item('pool_filter', 'Pond Filter for Otters', 'care', 50, 0, ['otter'], { hygiene: 30, thirst: 20 }, 'Otter water is filthy within hours.');
  item('hoof_trimmer', 'Hoof Trimmers', 'care', 18, 0, ['goat', 'pig'], { hygiene: 6, health: 2 }, 'Trim every six to eight weeks.');
  add('bedding', ['rabbit', 'guineapig', 'hedgehog', 'goat', 'pig', 'sloth']);
  add('litter', ['rabbit', 'fox', 'skunk', 'otter', 'exotic', 'monkey', 'ape', 'lemur']);
  add('shampoo', ['fox', 'skunk', 'pig', 'goat', 'monkey', 'ape', 'lemur', 'otter', 'rabbit', 'guineapig', 'exotic']);
  add('brush', MAMMALS); add('nail_clip', MAMMALS);

  // per-species cleaning item used by pet.js
  D.CLEAN_EXTRA = { monkey: 'litter', ape: 'litter', lemur: 'litter', rabbit: 'bedding', guineapig: 'bedding', hedgehog: 'bedding', fox: 'litter', skunk: 'litter', otter: 'litter', sloth: 'bedding', pig: 'bedding', goat: 'bedding', exotic: 'litter' };
  D.NO_BATHE_EXTRA = { rabbit: 1, guineapig: 1, hedgehog: 1, sloth: 1 };

  // ---- ailments: widen groups ----
  const MAMMAL_LIKE = D.NEW_SPECIES.filter(s => s !== 'hedgehog');
  D.ailments.forEach(a => {
    const g = a.groups;
    if (g.indexOf('cat') >= 0 || g.indexOf('dog') >= 0) ['fox', 'skunk', 'otter', 'exotic'].concat(D.PRIMATES).forEach(s => { if (g.indexOf(s) < 0) g.push(s); });
    if (g.indexOf('rat') >= 0 || g.indexOf('hamster') >= 0 || g.indexOf('chinchilla') >= 0) ['rabbit', 'guineapig', 'hedgehog'].forEach(s => { if (g.indexOf(s) < 0) g.push(s); });
    if (g.indexOf('deer') >= 0) ['goat', 'pig', 'sloth'].forEach(s => { if (g.indexOf(s) < 0) g.push(s); });
    if (g.indexOf('possum') >= 0) ['sloth', 'hedgehog'].forEach(s => { if (g.indexOf(s) < 0) g.push(s); });
  });
  Object.assign(D.NORMAL_TEMP, { monkey: '38.5 C', ape: '37.0 C', lemur: '37.5 C', rabbit: '38.9 C', guineapig: '38.8 C', hedgehog: '35.5 C', fox: '38.8 C', skunk: '38.3 C', otter: '38.0 C', sloth: '32.0 C', pig: '38.8 C', goat: '39.2 C', exotic: '38.0 C' });

  // ---- recipes (home-made meals) ----
  const ING = [
    ['banana', 'Banana', 1], ['mango', 'Mango', 3], ['apple_slice', 'Apple (no seeds)', 1], ['kale', 'Kale', 2], ['bell_pepper', 'Red Bell Pepper', 2],
    ['sweet_corn', 'Sweet Corn', 1], ['boiled_egg', 'Boiled Egg', 2], ['cooked_fish', 'Cooked Whitefish', 4], ['dandelion', 'Dandelion Greens', 2], ['hibiscus', 'Hibiscus Leaves', 3],
    ['mealworm_live', 'Live Mealworms', 3], ['oats', 'Plain Rolled Oats', 1], ['pumpkin_seeds', 'Raw Pumpkin Seeds', 3], ['cucumber', 'Cucumber', 1], ['crayfish', 'Crayfish', 5]
  ];
  ING.forEach(r => { const it = { id: 'ing_' + r[0], name: r[1], cat: 'ingredient', price: r[2], uses: 1, for: 'all', eff: {}, desc: 'Cooking ingredient.' }; D.items.push(it); D.itemById[it.id] = it; });
  const R = (id, name, forList, servings, ing, eff, steps, note) => {
    const r = { id, name, for: forList, servings, ing, eff, steps, note };
    D.recipes.push(r); D.recipeById[id] = r;
    const meal = { id: 'meal_' + id, name, cat: 'meal', price: 0, uses: servings, for: forList, eff, desc: 'Home-cooked. ' + note };
    D.items.push(meal); D.itemById[meal.id] = meal;
  };
  R('monkey_fruit_salad', 'Monkey Fruit & Veg Salad', ['monkey', 'lemur'], 3, { ing_banana: 1, ing_kale: 1, ing_bell_pepper: 1, ing_sweet_corn: 1 }, { hunger: 40, health: 3, fun: 8, bond: 4 },
    ['Chop one quarter of a ripe banana and 1/4 cup red bell pepper into thumb-sized pieces.', 'Shred a handful of washed kale and add 2 tbsp cooked sweet corn.', 'Toss together; scatter a few mealworms on top for foraging.', 'Serve in a puzzle feeder. Remove leftovers after two hours.'],
    'Fruit is a treat, not the base; most of the diet should be primate biscuits and greens.');
  R('ape_forage_mix', 'Ape Forage Mix', ['ape'], 4, { ing_kale: 1, ing_dandelion: 1, ing_apple_slice: 1, ing_boiled_egg: 1 }, { hunger: 46, health: 4, fun: 10, bond: 4 },
    ['Wash 2 cups kale and 1 cup dandelion greens; tear into big pieces.', 'Hard-boil one egg for 10 minutes, cool, and chop.', 'Slice one apple (no seeds) and mix everything loosely.', 'Scatter around the room so it has to search for it.'],
    'Great apes eat mostly leaves and fibre; scatter feeding replaces hours of foraging.');
  R('rabbit_greens', 'Rabbit Garden Greens Plate', ['rabbit', 'guineapig'], 3, { ing_kale: 1, ing_dandelion: 1, ing_cucumber: 1, ing_bell_pepper: 1 }, { hunger: 38, health: 4, thirst: 6, bond: 3 },
    ['Wash 1 cup mixed leafy greens (kale, dandelion, romaine); pat dry.', 'Add three thin slices of cucumber and one strip of bell pepper (vitamin C for guinea pigs).', 'Serve alongside unlimited hay.', 'Introduce new greens one at a time.'],
    'Hay must remain 80-90 percent of the diet.');
  R('hedgehog_egg_bowl', 'Hedgehog Protein Bowl', ['hedgehog'], 3, { ing_boiled_egg: 1, ing_mealworm_live: 1, ing_cooked_fish: 1 }, { hunger: 36, health: 3, fun: 8, bond: 3 },
    ['Hard-boil an egg and chop a quarter of it very finely.', 'Flake a teaspoon of cooked unseasoned whitefish.', 'Add five live mealworms to the bowl.', 'Serve at dusk; hedgehogs are nocturnal.'],
    'Occasional treat; a complete insectivore diet should be the base.');
  R('fox_egg_scramble', 'Fox Egg & Fish Scramble', ['fox', 'skunk'], 3, { ing_boiled_egg: 1, ing_cooked_fish: 1, ing_pumpkin: 1 }, { hunger: 42, health: 4, fun: 6, bond: 3 },
    ['Scramble two eggs in a dry pan with no oil or salt.', 'Flake 60 g cooked whitefish and mix in 1 tbsp plain pumpkin.', 'Cool completely before serving.', 'Offer in a dig box so it can hunt for pieces.'],
    'Foxes and skunks need taurine and calcium; add a vet-approved supplement for daily feeding.');
  R('otter_fish_platter', 'Otter Fish Platter', ['otter'], 3, { ing_cooked_fish: 1, ing_crayfish: 1, ing_boiled_egg: 1 }, { hunger: 50, health: 4, fun: 10, bond: 4 },
    ['Thaw whole fish fully in the fridge; never refreeze.', 'Boil two crayfish for 5 minutes and cool.', 'Chop a hard-boiled egg into quarters.', 'Serve floating in the pool.'],
    'Otters eat 15 percent of their body weight daily; this is a snack, not a full meal.');
  R('sloth_leaf_wrap', 'Sloth Leaf Bundle', ['sloth'], 3, { ing_hibiscus: 1, ing_kale: 1, ing_sweet_corn: 1 }, { hunger: 34, health: 3, bond: 3 },
    ['Wash 6 hibiscus leaves; keep them whole.', 'Add a few kale leaves and a teaspoon of cooked corn.', 'Hang the bundle at head height.', 'Sloths eat slowly; wait.'],
    'A sloth fed a sugar-rich diet gets very sick; leaves must be most of the intake.');
  R('pig_veg_mash', 'Mini Pig Veg Mash', ['pig', 'goat'], 4, { ing_oats: 1, ing_pumpkin: 1, ing_kale: 1, ing_apple_slice: 1 }, { hunger: 40, health: 3, fun: 6, bond: 3 },
    ['Cook 1/2 cup plain rolled oats in water until soft.', 'Stir in 1/4 cup plain pumpkin and a handful of chopped kale.', 'Add two slices of apple and cool.', 'Serve in a snuffle mat.'],
    'Weigh portions; mini pigs gain weight quickly.');
  R('exotic_meerkat_mix', 'Meerkat Insect & Egg Mix', ['exotic'], 3, { ing_mealworm_live: 1, ing_boiled_egg: 1, ing_mango: 1 }, { hunger: 38, health: 3, fun: 8, bond: 3 },
    ['Hard-boil an egg and crumble it.', 'Mix with 20 live mealworms and a cube of mango.', 'Hide pieces in a dig box.', 'Offer at midday when meerkats sunbathe.'],
    'Capybaras need grass hay and veg; red pandas need bamboo. Check each species before feeding.');

  // ---- stories: one per new species, built from a template ----
  const C = (title, text, goals, events) => ({ title, text, goals, events: events || [] });
  const ST = {
    monkey: ['Opposable', 'Your grandfather kept a monkey. The sanctuary says the monkey is much older than a monkey should be. It already knows where you keep the keys.', 'It has been watching the house for years. It is learning you.', 'It knocks three times from inside the walls, then laughs.', 'Every drawer is open. Every one holds a photograph of you sleeping.', 'The monkey sits on your chest at dawn. It is holding your hand like a human would.'],
    ape: ['Silverback', 'The sanctuary closed in a hurry. They sent the ape with a note: "Do not let it sit by the window after dark." You do not know why. The ape does.', 'The ape signs to the hallway. The hallway signs back.', 'It will not eat unless you sit beside it.', 'It drew something on the wall in charcoal: a tall thin shape. Beside it, a smaller one. You.', 'It stands between you and the figure. It is not afraid. It is only tired.'],
    lemur: ['Moonlight Eyes', 'It sits in the window and stares at the street. At 3 AM the street stares back.', 'It sings at dusk. The walls hum along.', 'The lemur screams when you leave the room dark.', 'It has been collecting something in the corner: small white teeth.', 'It sits in the moonlight with its tail wrapped around you. The shadows will not cross it.'],
    rabbit: ['Thump', 'The rabbit thumps its hind foot twice at the same patch of floor. Under the boards, something thumps back.', 'It will not leave its hutch after dark.', 'The thumping comes from the hallway, in time with its own.', 'Carrots in the hutch each morning. You did not leave them.', 'It stands upright and faces the dark. It is not afraid of what is coming. It is waiting for it.'],
    guineapig: ['Wheek', 'Two guinea pigs arrived. There was only supposed to be one. The second one is exactly the same, and it does not eat.', 'The first wheeks at the second. It does not answer.', 'They are fed. They are watered. There are three of them.', 'Count the guinea pigs again.', 'There is only one. There always was. It is purring at its reflection.'],
    hedgehog: ['Anointing', 'It froths at the mouth and rubs it along its spines whenever something new comes into the house. Lately it froths at the empty bedroom.', 'It rolls up tight whenever the heating ticks.', 'Something brushed past you in the dark. It was quills.', 'The hedgehog is smeared with something that is not foam.', 'It unrolls at dawn, facing the door. Every spine is pointing out.'],
    fox: ['Vixen', 'It screams at night. The neighbours say there are no foxes on this street. They say it every morning.', 'It buries things in the garden. The soil is warm.', 'It digs under the bed and finds a shoe. Not yours.', 'It stands at the back door with its ears flat.', 'It leads you to the back garden at dawn. It dug something up. It is breathing.'],
    skunk: ['Two Warnings', 'It stamps its front feet twice when something is near. It has been stamping at your bedroom door for three nights.', 'It lifts its tail at the hallway.', 'It will not lift its tail at you.', 'The smell in the cellar is not skunk.', 'It sprays the figure at the door. The figure stays. The smell is not skunk any more.'],
    otter: ['Wet Footprints', 'You find wet footprints on the landing. Small. Webbed. Leading to the bathroom. The otter is in the bath, asleep.', 'It is happiest in the water. The water is cold.', 'It refuses to leave the tub after dark.', 'There are wet footprints in every room. They are larger than the otter.', 'It hauls itself out of the bath and shakes. The footprints stop at the door.'],
    sloth: ['Hours', 'It has not moved since you got home. The vet says that is normal. The vet has not looked at it for six hours.', 'It moved. You are sure it moved.', 'It is at the other end of the room now.', 'It is facing you. Its eyes are open. It has never opened them before.', 'It reaches out. It is going to take eleven hours. You do not mind. You have the time.'],
    pig: ['Smarter', 'The pig opens the fridge. Then the front door. Then the cellar door, which you had locked.', 'It is learning faster than you taught it.', 'It leads you to the cellar. It will not go down.', 'It oinks at the cellar door. Something oinks back.', 'It stands at the top of the stairs, small and absolutely unmoving. The dark goes back down.'],
    goat: ['Horns', 'It stares at the corner of the ceiling with its sideways eyes. It bleats. It says something, in a voice that is almost yours.', 'It climbs onto the roof.', 'It bleats in your voice from the garden.', 'The goat is standing on the table at 3 AM.', 'It butts the figure out of the house, bleating in your voice.'],
    exotic: ['Strangers', 'The exotic animal dealer would not say where it came from. He said only, "It chooses its keeper."', 'It watches the door.', 'It will not eat in front of you.', 'It leaves little gifts of bone.', 'It looks you in the eye and chooses. You are its keeper now.']
  };
  Object.keys(ST).forEach(id => {
    const a = ST[id];
    D.stories[id] = { title: a[0], intro: a[1], chapters: [
      C('Arrival', 'Settle in. Feed, water and learn what it needs.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'water', n: 1 }, { t: 'buy', c: 'toy' }]),
      C('Habits', a[2], [{ t: 'care', a: 'play', n: 2 }, { t: 'stat', s: 'bond', v: 45 }], ['night', 'whisper']),
      C('Night', a[3], [{ t: 'light', room: 'hall' }, { t: 'survive', until: 360 }], ['night', 'blackout', 'figure']),
      C('Illness', a[4], [{ t: 'cure' }, { t: 'cook', n: 1 }], ['sick', 'knock']),
      C('Keeper', a[5], [{ t: 'stat', s: 'bond', v: 80 }, { t: 'survive', until: 360 }, { t: 'sleep' }], ['night', 'figure', 'slam'])
    ], ending: 'Dawn. ' + a[5] };
  });
})(window.K);
