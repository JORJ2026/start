/* Expansion pack: 100 new animals — primates (apes & monkeys), rabbits, guinea pigs, foxes, hedgehogs, lizards, turtles,
   farm animals, exotic mammals and extra birds — with care data, foods, recipes, vet conditions, stories and guides. */
(function (PS) {
  'use strict';
  const L = PS.LOOKS;
  const def = (k, o) => { L[k] = Object.assign({ pat: 0, a: '#888', b: '#333', c: '#f4f1ea', p: '#000000', white: 0, point: 0, belly: 0.25, bellyCol: null, scale: 1 }, o); };
  // ---------------- coats ----------------
  // primates
  def('chimp', { a: '#231d19', belly: 0.1, bellyCol: '#2e2620' }); def('bonobo', { a: '#141110', belly: 0.05 });
  def('gorilla', { a: '#1a1818', belly: 0.05 }); def('silverback', { pat: 7, a: '#1a1818', b: '#8c8a86', belly: 0 });
  def('orangutan', { a: '#a2461a', belly: 0.2, bellyCol: '#b85a24' }); def('orangutanS', { a: '#c06a32', belly: 0.2 });
  def('gibbonPale', { a: '#d7bf95', white: 0.28, belly: 0.1 }); def('gibbonDark', { a: '#2a2420', white: 0.28, belly: 0 }); def('siamang', { a: '#121010', belly: 0 });
  def('squirrelMonkey', { a: '#8c8c74', p: '#e3b032', point: 0.9, belly: 0.5, bellyCol: '#efe0b8' }); def('squirrelBlack', { a: '#6f6a58', p: '#e8a42a', point: 0.9, belly: 0.5, bellyCol: '#f2e2b8' });
  def('capuchinTufted', { a: '#6c4a30', belly: 0.3, bellyCol: '#8a6444', p: '#2a1c14', point: 0.4 }); def('capuchinWhite', { a: '#161412', white: 0.5, belly: 0 });
  def('marmoset', { pat: 15, a: '#bab2a6', b: '#3a3430', belly: 0.3 }); def('pygmyMarmoset', { pat: 15, a: '#b89a6a', b: '#4a3a2a', belly: 0.4 });
  def('cottonTop', { a: '#4a3a2a', white: 0.42, belly: 0 }); def('goldenLion', { a: '#e88a26', belly: 0.2, bellyCol: '#f0a040' }); def('emperorTamarin', { a: '#6a5c50', p: '#c06a30', point: 0.35, belly: 0.2 });
  def('spiderMonkey', { a: '#2e241c', belly: 0.2, bellyCol: '#5a4434' }); def('howler', { a: '#1a1412', belly: 0.05 }); def('howlerRed', { a: '#9a3a1a', belly: 0.1 });
  def('snowMonkey', { a: '#b9aa9a', belly: 0.3, bellyCol: '#d4c8bc' }); def('rhesus', { a: '#a8895a', belly: 0.4, bellyCol: '#c8b490' }); def('vervet', { a: '#a6a68a', white: 0.22, belly: 0.5, bellyCol: '#e2ddd0' });
  def('mandrill', { a: '#5a5c3c', belly: 0.4, bellyCol: '#c8c0a8' }); def('baboon', { a: '#c4bcb2', belly: 0.2 }); def('proboscis', { a: '#c47838', p: '#9a9a92', point: 0.7, belly: 0.4, bellyCol: '#e0d0b8' });
  def('colobus', { pat: 7, a: '#f0eee8', b: '#121212', belly: 0 }); def('ringTail', { pat: 9, a: '#9c9a98', b: '#141414', c: '#f2f0ea', belly: 0.5, bellyCol: '#ece8e2', scale: 0.8 });
  def('ruffed', { pat: 4, a: '#f2f0ea', b: '#141414', belly: 0 }); def('ruffedRed', { pat: 4, a: '#b8401e', b: '#141414', belly: 0 });
  def('slowLoris', { pat: 20, a: '#b4a080', b: '#4a3422', belly: 0.4 }); def('tarsier', { a: '#9c7c5c', belly: 0.4, bellyCol: '#c4ad8c' }); def('owlMonkey', { a: '#8c7c6c', white: 0.3, belly: 0.5, bellyCol: '#d8a86c' });
  // rabbits
  def('rabAgouti', { pat: 15, a: '#9e7c58', b: '#3a2c20', belly: 0.6, bellyCol: '#efe8de' }); def('rabWhite', { a: '#f6f4f0', belly: 0 }); def('rabBlack', { a: '#1a1818', belly: 0.1 });
  def('rabBroken', { a: '#5a4030', white: 0.75, belly: 0 }); def('rabHarlequin', { pat: 4, a: '#e09040', b: '#1a1818', belly: 0, scale: 0.9 }); def('rabDutch', { a: '#2a2a2c', white: 0.45, belly: 0 });
  def('rabCalifornian', { a: '#f6f4f0', p: '#2a2624', point: 0.95, belly: 0 }); def('rabFawn', { a: '#e0b07a', belly: 0.5, bellyCol: '#f6ece0' }); def('rabCastor', { pat: 15, a: '#7a4a2a', b: '#3a2014', belly: 0.4 }); def('rabGrey', { a: '#8c8e92', belly: 0.6, bellyCol: '#e8e6e2' });
  // guinea pigs
  def('gpTri', { pat: 4, a: '#1a1818', b: '#d8843a', white: 0.5, belly: 0 }); def('gpCream', { a: '#ecd6ac', belly: 0.2 }); def('gpBW', { a: '#1a1818', white: 0.55, belly: 0 });
  def('gpAgouti', { pat: 15, a: '#9a7a4a', b: '#3a2a1a', belly: 0.4 }); def('gpGinger', { a: '#d07a30', white: 0.3, belly: 0 }); def('gpSkin', { a: '#e4b4a0', belly: 0 }); def('gpChoc', { pat: 4, a: '#4a2e20', b: '#f2ecde', belly: 0 });
  // foxes
  def('redFox', { a: '#d0682a', p: '#1a120e', point: 0.55, belly: 0.75, bellyCol: '#f2ece2', white: 0 }); def('arcticFox', { a: '#f2f0ec', belly: 0 }); def('arcticBlue', { a: '#6c6a68', belly: 0.2 });
  def('fennec', { a: '#ead2a2', belly: 0.6, bellyCol: '#f6efe2' }); def('silverFox', { pat: 15, a: '#1a1818', b: '#b8b8b8', belly: 0 }); def('grayFox', { pat: 7, a: '#c47a3a', b: '#6c6a68', belly: 0.7, bellyCol: '#efe8de' });
  def('marbleFox', { pat: 4, a: '#f2f0ec', b: '#2a2624', belly: 0 }); def('domFox', { a: '#c86a2a', white: 0.45, belly: 0 });
  // hedgehogs
  def('hedgehog', { pat: 15, a: '#efe6d6', b: '#4a3a2a', belly: 0.8, bellyCol: '#e8dccb' }); def('hedgeAlbino', { a: '#f6f2ea', belly: 0 }); def('hedgeEuro', { pat: 15, a: '#a8865a', b: '#3a2a1a', belly: 0.7, bellyCol: '#8a6a4a' });
  // lizards (scaly) — pat 21 plates, 2 spots, 17 small spots, 16 stripes, 10 bands
  def('bearded', { pat: 2, a: '#c8a070', b: '#e8d0a0', belly: 0.4, bellyCol: '#e8d8b8', scale: 1.6 }); def('beardedRed', { pat: 2, a: '#c86a3a', b: '#e8a060', belly: 0.4, scale: 1.6 });
  def('leopardGecko', { pat: 17, a: '#e8c04a', b: '#2a2018', belly: 0.6, bellyCol: '#f2ece0', scale: 0.7 }); def('crestedGecko', { a: '#d88a3a', belly: 0.3, bellyCol: '#e8b070' });
  def('iguana', { pat: 16, a: '#4c9a3a', b: '#2e6a28', belly: 0.4, bellyCol: '#9ac870' }); def('chameleon', { pat: 16, a: '#3aa83a', b: '#c8d83a', belly: 0.3, scale: 0.6 });
  def('skink', { pat: 10, a: '#8a7a6a', b: '#4a3a2a', c: '#c8b090', belly: 0.4 }); def('monitor', { pat: 2, a: '#6a6a58', b: '#c8c098', belly: 0.4, scale: 1.4 }); def('uromastyx', { a: '#e8a030', belly: 0.4, bellyCol: '#f2d070' });
  def('frilled', { a: '#a8845a', belly: 0.3 }); def('tegu', { pat: 17, a: '#1a1a1a', b: '#efece4', belly: 0.4, scale: 0.6 });
  // turtles — shell pat 21 (a shell base, b blotch, c seams)
  def('slider', { pat: 21, a: '#4a6a30', b: '#2a3a1a', c: '#e8d04a', belly: 0.5, bellyCol: '#d8c86a' }); def('boxTurtle', { pat: 21, a: '#3a2a1a', b: '#e8b03a', c: '#e8b03a', belly: 0.4 });
  def('sulcata', { pat: 21, a: '#c8a868', b: '#9a7a48', c: '#5a4228', belly: 0.3 }); def('russianTort', { pat: 21, a: '#8a8048', b: '#4a3a22', c: '#3a2a18', belly: 0.3 });
  def('painted', { pat: 21, a: '#2a2a24', b: '#1a1a16', c: '#d84a2a', belly: 0.5, bellyCol: '#e8c04a' }); def('hermann', { pat: 21, a: '#d8b84a', b: '#1a1612', c: '#2a2218', belly: 0.4 });
  // farm
  def('goatPied', { pat: 4, a: '#f2efe8', b: '#1a1818', p: '#8a5a30', belly: 0 }); def('goatBrown', { a: '#8a5a30', white: 0.2, p: '#1a1818', point: 0.3, belly: 0 }); def('goatCream', { pat: 4, a: '#ead8b8', b: '#f6f4ee', belly: 0 });
  def('pigPink', { a: '#e8b0a0', belly: 0 }); def('pigSpotted', { pat: 2, a: '#e8b8a8', b: '#1e1a18', belly: 0, scale: 0.8 }); def('kunekune', { a: '#c87a3a', belly: 0.2 });
  def('bay', { a: '#6a3a1a', p: '#140f0c', point: 0.9, belly: 0.1 }); def('palomino', { a: '#d6ac6a', p: '#f2ead8', point: 0, belly: 0.2 }); def('pinto', { pat: 4, a: '#f2efe8', b: '#5a3418', p: '#2a1a10', belly: 0, scale: 0.7 });
  def('alpacaFawn', { a: '#d8b484', belly: 0.2 }); def('alpacaWhite', { a: '#f4f0e6', belly: 0 }); def('llama', { pat: 4, a: '#f2efe8', b: '#6a4428', belly: 0 });
  def('babydoll', { a: '#efe6d2', p: '#3a3430', point: 0.4, belly: 0 }); def('donkey', { a: '#8a8480', p: '#1a1818', point: 0.3, belly: 0.8, bellyCol: '#eae6e0' });
  // exotic
  def('capybara', { a: '#8c6a48', belly: 0.2 }); def('redPanda', { pat: 9, a: '#b8501e', b: '#5a2410', white: 0.35, p: '#2a120a', point: 0.6, belly: 0 });
  def('otter', { a: '#5a3a22', belly: 0.6, bellyCol: '#a07a5a' }); def('skunk', { pat: 22, a: '#141212', c: '#f4f2ee', belly: 0 }); def('wallaby', { a: '#8a7a6a', belly: 0.6, bellyCol: '#d8cfc4', p: '#3a2e24', point: 0.3 });
  def('kinkajou', { a: '#b8863a', belly: 0.4, bellyCol: '#d8a860' }); def('coati', { pat: 9, a: '#8a6a4a', b: '#3a2a1a', belly: 0.4, bellyCol: '#c8b090' }); def('meerkat', { pat: 20, a: '#c8aa7a', b: '#3a2a1a', belly: 0.4 });
  // birds (pat 18 a body, b head, c wings, p tail)
  def('barnOwl', { pat: 18, a: '#d8b47a', b: '#f6f0e4', c: '#c89a5a', p: '#d8b47a', belly: 0.8, bellyCol: '#f6f0e4' }); def('toucan', { pat: 18, a: '#141414', b: '#141414', c: '#141414', p: '#141414', belly: 0.55, bellyCol: '#f2d23a' });
  def('peacock', { pat: 18, a: '#1a4ab0', b: '#1a5ac0', c: '#8a6a3a', p: '#2a8a5a', belly: 0 }); def('peahen', { pat: 18, a: '#8a7a6a', b: '#3a8a6a', c: '#7a6a5a', p: '#6a5a4a', belly: 0.4 });
  def('hyacinth', { pat: 18, a: '#2a3aa8', b: '#2a3ab0', c: '#24309a', p: '#24309a', belly: 0 }); def('lorikeet', { pat: 18, a: '#3ab83a', b: '#2a4ad8', c: '#2a9a2a', p: '#3ab83a', belly: 0.5, bellyCol: '#e8502a' });
  def('mandarin', { pat: 18, a: '#8a5a3a', b: '#e8802a', c: '#3a4a8a', p: '#4a3a2a', belly: 0.5, bellyCol: '#f2ece0' }); def('silkie', { pat: 18, a: '#f6f4ee', b: '#f6f4ee', c: '#f2f0e8', p: '#f2f0e8', belly: 0 }); def('silkieBlack', { pat: 18, a: '#1a1818', b: '#1a1818', c: '#1a1818', p: '#1a1818', belly: 0 });

  // ---------------- species ----------------
  const NEW_SPECIES = [
    { id: 'primate', name: 'Primates', single: 'Primate', icon: '🐒', base: 600, special: { id: 'jungle', label: 'Climbing & enrichment', icon: '🧗' }, diet: 'omnivore', bath: 'rare', wild: true },
    { id: 'rabbit', name: 'Rabbits', single: 'Rabbit', icon: '🐇', base: 40, special: { id: 'digbox', label: 'Digging box', icon: '🕳️' }, diet: 'herbivore', bath: 'no', nocturnal: false },
    { id: 'guinea', name: 'Guinea Pigs', single: 'Guinea Pig', icon: '🐹', base: 35, special: { id: 'hidey', label: 'Hideout & floor time', icon: '🛖' }, diet: 'herbivore', bath: 'rare' },
    { id: 'fox', name: 'Foxes', single: 'Fox', icon: '🦊', base: 450, special: { id: 'digbox', label: 'Digging & sniffing', icon: '🕳️' }, diet: 'omnivore', bath: 'rare', nocturnal: true, wild: true },
    { id: 'hedgehog', name: 'Hedgehogs', single: 'Hedgehog', icon: '🦔', base: 150, special: { id: 'wheel', label: 'Night wheel run', icon: '🎡' }, diet: 'insectivore', bath: 'rare', nocturnal: true },
    { id: 'lizard', name: 'Lizards', single: 'Lizard', icon: '🦎', base: 90, special: { id: 'warmth', label: 'UVB basking', icon: '🔆' }, diet: 'insectivore', bath: 'soak' },
    { id: 'turtle', name: 'Turtles & Tortoises', single: 'Turtle', icon: '🐢', base: 70, special: { id: 'pond', label: 'Swim & bask', icon: '🛁' }, diet: 'omnivore', bath: 'soak' },
    { id: 'farm', name: 'Farm Animals', single: 'Farm Animal', icon: '🐐', base: 260, special: { id: 'roam', label: 'Grazing pasture', icon: '🌾' }, diet: 'herbivore', bath: 'ok' },
    { id: 'exotic', name: 'Exotic Mammals', single: 'Exotic', icon: '🦦', base: 500, special: { id: 'pond', label: 'Pool & enrichment', icon: '🛁' }, diet: 'omnivore', bath: 'water', wild: true }
  ];
  for (const s of NEW_SPECIES) { PS.SPECIES.push(s); PS.SP[s.id] = s; }

  const V = (name, looks, diff, traits, shape) => ({ name, looks: looks.split(','), diff, traits, shape: shape || {} });
  PS.VARIANTS.primate = [
    V('Chimpanzee', 'chimp', 5, 'brilliant tool-user, very strong; sanctuary care only', { ape: 1, brow: 1, skin: '#c8a088', handCol: '#6a5448' }),
    V('Bonobo', 'bonobo', 5, 'peaceful, playful great ape', { ape: 1, brow: 1, size: 0.95, skin: '#3a2a24' }),
    V('Western Lowland Gorilla', 'gorilla,silverback', 5, 'gentle giant; vegetarian', { ape: 1, brow: 1.4, size: 1.45, girth: 1.35, skin: '#1e1a1a' }),
    V('Mountain Gorilla', 'silverback,gorilla', 5, 'shaggy mountain gorilla, endangered', { ape: 1, brow: 1.4, size: 1.5, girth: 1.4, fur: 1.6, skin: '#1e1a1a' }),
    V('Bornean Orangutan', 'orangutan', 5, 'tree-dwelling "person of the forest"', { ape: 1, size: 1.15, girth: 1.2, fur: 1.7, pitch: 0.75, skin: '#4a3a34' }),
    V('Sumatran Orangutan', 'orangutanS', 5, 'lighter, longer-bearded orangutan', { ape: 1, size: 1.05, fur: 1.8, pitch: 0.75, skin: '#5a4438', beard: 1 }),
    V('Lar Gibbon', 'gibbonPale,gibbonDark', 5, 'acrobatic swinger, sings duets', { ape: 1, size: 0.6, pitch: 0.95, skin: '#2a2220', fur: 1.4 }),
    V('Siamang', 'siamang', 5, 'loudest gibbon, throat sac', { ape: 1, size: 0.72, pitch: 0.9, skin: '#1a1616', fur: 1.4 }),
    V('Common Squirrel Monkey', 'squirrelMonkey', 4, 'tiny, troop-living, endlessly busy', { size: 0.55, tail: 1.3, skin: '#efe6d8', nose: '#1a1412' }),
    V('Black-capped Squirrel Monkey', 'squirrelBlack', 4, 'squirrel monkey with a dark cap', { size: 0.55, tail: 1.3, skin: '#efe6d8', nose: '#1a1412' }),
    V('Tufted Capuchin', 'capuchinTufted', 5, 'clever nut-cracker, uses stones', { size: 0.8, tail: 1.1, skin: '#d8b8a0' }),
    V('White-faced Capuchin', 'capuchinWhite', 5, 'expressive, very social', { size: 0.8, tail: 1.1, skin: '#e8c8b8' }),
    V('Common Marmoset', 'marmoset', 4, 'squirrel-sized, white ear tufts', { size: 0.42, tail: 1.4, earTuft: 1, skin: '#3a2e28' }),
    V('Pygmy Marmoset', 'pygmyMarmoset', 4, 'world\'s smallest monkey (~120 g)', { size: 0.28, tail: 1.3, skin: '#3a2e28', eyes: 1.2 }),
    V('Cotton-top Tamarin', 'cottonTop', 4, 'white mohawk crest', { size: 0.42, tail: 1.3, crest: 1, skin: '#1a1614' }),
    V('Golden Lion Tamarin', 'goldenLion', 4, 'flaming golden mane', { size: 0.45, tail: 1.3, fur: 2.2, skin: '#6a4a3a' }),
    V('Emperor Tamarin', 'emperorTamarin', 4, 'magnificent white mustache', { size: 0.43, tail: 1.3, mustache: 1, skin: '#1a1614' }),
    V('Spider Monkey', 'spiderMonkey', 5, 'long limbs, prehensile tail', { size: 0.95, tail: 1.7, prehensile: 1, pitch: 0.35, skin: '#c8a090' }),
    V('Black Howler Monkey', 'howler,howlerRed', 5, 'roar heard 5 km away', { size: 0.95, tail: 1.4, prehensile: 1, beard: 1, skin: '#1a1414' }),
    V('Japanese Macaque', 'snowMonkey', 5, 'hot-spring snow monkey', { size: 0.85, tail: 0.2, snout: 1.6, fur: 1.8, skin: '#d85a5a' }),
    V('Rhesus Macaque', 'rhesus', 5, 'adaptable, highly social', { size: 0.8, tail: 0.6, snout: 1.6, skin: '#d89a88' }),
    V('Vervet Monkey', 'vervet', 4, 'alarm calls for each predator', { size: 0.75, tail: 1.2, snout: 1.3, skin: '#1a1614' }),
    V('Mandrill', 'mandrill', 5, 'most colourful primate face', { size: 1.1, tail: 0.15, snout: 3.2, skin: '#3a6ad8', nose: '#d8201e', girth: 1.2 }),
    V('Hamadryas Baboon', 'baboon', 5, 'silver-maned desert baboon', { size: 1.05, tail: 0.8, snout: 3.0, fur: 2.0, skin: '#e0a0a0' }),
    V('Proboscis Monkey', 'proboscis', 5, 'huge drooping nose', { size: 0.95, tail: 1.1, bigNose: 1, skin: '#d8a888' }),
    V('Black-and-white Colobus', 'colobus', 5, 'flowing white mantle', { size: 0.85, tail: 1.4, fur: 2.2, skin: '#2a2220' }),
    V('Ring-tailed Lemur', 'ringTail', 4, 'sunbathes, stink-fights', { lemur: 1, size: 0.7, tail: 1.8, ringTail: 1 }),
    V('Ruffed Lemur', 'ruffed,ruffedRed', 4, 'loud, fluffy fruit-eater', { lemur: 1, size: 0.8, tail: 1.6, fur: 1.8 }),
    V('Slow Loris', 'slowLoris', 5, 'venomous elbow glands; never a pet', { lemur: 1, size: 0.45, tail: 0.05, eyes: 1.9, snout: 0.6 }),
    V('Philippine Tarsier', 'tarsier', 5, 'eyes bigger than its brain', { size: 0.24, tail: 1.8, eyes: 2.8, skin: '#b08a70', bigEars: 1 }),
    V('Owl Monkey', 'owlMonkey', 4, 'the only nocturnal monkey', { size: 0.55, tail: 1.3, eyes: 1.9, skin: '#3a2e28' })
  ];
  PS.VARIANTS.rabbit = [
    V('Holland Lop', 'rabAgouti,rabBroken,rabFawn', 2, 'floppy-eared and sweet', { lop: 1, size: 0.8 }), V('Netherland Dwarf', 'rabWhite,rabBlack,rabGrey', 3, 'tiny, sassy, big eyes', { size: 0.6, ears: 0.65, eyes: 1.25 }),
    V('Flemish Giant', 'rabGrey,rabFawn,rabBlack', 2, 'dog-sized gentle giant', { size: 1.8, ears: 1.1 }), V('Lionhead', 'rabFawn,rabWhite,rabBroken', 3, 'woolly mane', { size: 0.75, mane: 1 }),
    V('Mini Rex', 'rabCastor,rabBlack', 2, 'velvety plush coat', { size: 0.75, fur: 0.6 }), V('English Angora', 'rabWhite,rabGrey', 4, 'cloud of wool, daily grooming', { size: 0.9, fur: 4 }),
    V('Dutch', 'rabDutch', 2, 'classic white blaze & band', { size: 0.85 }), V('Californian', 'rabCalifornian', 2, 'white with dark points', { size: 1.1 }),
    V('Harlequin', 'rabHarlequin', 2, 'patchwork colours', { size: 1.0 }), V('English Lop', 'rabFawn,rabBroken', 3, 'record-long ears', { lop: 1.8, size: 1.05 })
  ];
  PS.VARIANTS.guinea = [
    V('American Guinea Pig', 'gpTri,gpCream,gpBW', 2, 'smooth coat, wheeks for veggies'), V('Abyssinian Guinea Pig', 'gpAgouti,gpTri', 2, 'cowlick rosettes', { curl: 1.6, fur: 1.4 }),
    V('Peruvian Guinea Pig', 'gpCream,gpTri', 4, 'floor-length hair', { fur: 3.8 }), V('Teddy Guinea Pig', 'gpChoc,gpGinger', 2, 'plush dense coat', { curl: 0.9, fur: 1.1 }),
    V('Skinny Pig', 'gpSkin', 3, 'hairless — needs warmth', { hairless: 1 }), V('Silkie Guinea Pig', 'gpCream,gpGinger', 3, 'sleek swept-back hair', { fur: 3.0 }),
    V('Texel Guinea Pig', 'gpGinger,gpTri', 4, 'long ringlets', { fur: 3.0, curl: 1.6 }), V('Rex Guinea Pig', 'gpAgouti,gpChoc', 2, 'wiry curly coat', { curl: 1.4, fur: 0.9 })
  ];
  PS.VARIANTS.fox = [
    V('Red Fox', 'redFox', 5, 'clever, pounces on mice', {}), V('Arctic Fox', 'arcticFox,arcticBlue', 5, 'white winter coat', { size: 0.85, ears: 0.6, fur: 2.0 }),
    V('Fennec Fox', 'fennec', 4, 'giant ears, desert dweller', { size: 0.5, ears: 2.4, eyes: 1.2 }), V('Silver Fox', 'silverFox,marbleFox', 5, 'colour morph of the red fox', { fur: 1.4 }),
    V('Gray Fox', 'grayFox', 5, 'can climb trees!', { size: 0.9 }), V('Domesticated Fox', 'domFox,marbleFox', 4, 'from the famous tameness experiment', { size: 0.95, tailCurl: 1 })
  ];
  PS.VARIANTS.hedgehog = [
    V('African Pygmy Hedgehog', 'hedgehog,hedgeAlbino', 3, 'huffs and pops, rolls into a ball'), V('European Hedgehog', 'hedgeEuro', 4, 'garden helper; wild in Europe', { size: 1.4 }),
    V('Long-eared Hedgehog', 'hedgeEuro,hedgehog', 4, 'desert hedgehog with big ears', { ears: 1.9, size: 0.9 }), V('Algerian Hedgehog', 'hedgehog', 3, 'pale, chocolate-faced', { size: 1.1 })
  ];
  PS.VARIANTS.lizard = [
    V('Bearded Dragon', 'bearded,beardedRed', 2, 'friendly, waves its arm', { beard: 1, girth: 1.3 }), V('Leopard Gecko', 'leopardGecko', 1, 'easy, gentle, night-active', { size: 0.65, girth: 1.1, slit: 1 }),
    V('Crested Gecko', 'crestedGecko', 2, 'eyelash crests, jumps', { size: 0.6, crest: 0.25, slit: 1 }), V('Green Iguana', 'iguana', 5, 'grows to 1.5 m+', { size: 1.9, spikes: 0.6 }),
    V('Veiled Chameleon', 'chameleon', 4, 'changes colour, turret eyes', { chameleon: 1, size: 0.9 }), V('Blue-tongued Skink', 'skink', 2, 'flashes a blue tongue', { size: 1.1, legs: 0.55, girth: 1.3 }),
    V('Savannah Monitor', 'monitor', 5, 'big, strong, smart', { size: 1.7, neck: 1.6 }), V('Uromastyx', 'uromastyx', 3, 'spiny-tailed plant eater', { size: 0.95, girth: 1.5, tailThick: 1.6 }),
    V('Frilled Lizard', 'frilled', 4, 'flares a dramatic frill', { frill: 1, size: 1.1 }), V('Argentine Tegu', 'tegu', 4, 'dog-like intelligence', { size: 1.6, girth: 1.2 })
  ];
  PS.VARIANTS.turtle = [
    V('Red-eared Slider', 'slider', 3, 'aquatic; needs a big tank', { shell: 1.0 }), V('Eastern Box Turtle', 'boxTurtle', 3, 'hinged shell, long-lived', { shell: 1.6, size: 0.8 }),
    V('Sulcata Tortoise', 'sulcata', 4, 'grows to 50 kg+', { shell: 1.9, size: 2.4, legs: 1.4 }), V('Russian Tortoise', 'russianTort', 2, 'small, hardy, burrows', { shell: 1.6, size: 0.75 }),
    V('Painted Turtle', 'painted', 3, 'red-edged shell', { shell: 0.9, size: 0.8 }), V('Hermann\'s Tortoise', 'hermann', 3, 'Mediterranean, colourful', { shell: 1.8, size: 0.85 })
  ];
  PS.VARIANTS.farm = [
    V('Pygmy Goat', 'goatPied,goatBrown', 3, 'climbs everything, eats everything', { goat: 1 }), V('Nigerian Dwarf Goat', 'goatCream,goatBrown', 3, 'small dairy goat', { goat: 1, size: 0.9 }),
    V('Juliana Mini Pig', 'pigSpotted,pigPink', 4, 'smart, food-obsessed', { pig: 1 }), V('Kunekune Pig', 'kunekune', 3, 'hairy grazing pig with tassels', { pig: 1, size: 1.2, fur: 3, droopEars: 1 }),
    V('Shetland Pony', 'bay,pinto,palomino', 4, 'tough little pony', { horse: 1, size: 0.85, fur: 2 }), V('Miniature Horse', 'palomino,bay,pinto', 4, 'horse in miniature', { horse: 1, size: 0.72 }),
    V('Alpaca', 'alpacaFawn,alpacaWhite', 4, 'hums, fluffy fleece', { camelid: 1 }), V('Llama', 'llama,alpacaWhite', 4, 'confident pack animal', { camelid: 1, size: 1.3, fur: 0.65 }),
    V('Babydoll Southdown Sheep', 'babydoll', 3, 'teddy-bear face', { sheep: 1 }), V('Miniature Donkey', 'donkey', 3, 'loyal, loud bray', { horse: 1, donkey: 1, size: 0.75 })
  ];
  PS.VARIANTS.exotic = [
    V('Capybara', 'capybara', 4, 'the chillest rodent on Earth', { capy: 1 }), V('Red Panda', 'redPanda', 5, 'bamboo-munching tree dweller', { redpanda: 1 }),
    V('Asian Small-clawed Otter', 'otter', 5, 'juggles pebbles, needs water', { otter: 1 }), V('Striped Skunk', 'skunk', 4, 'stamps before it sprays', { skunk: 1 }),
    V('Bennett\'s Wallaby', 'wallaby', 5, 'hops on big hind feet', { wallaby: 1 }), V('Kinkajou', 'kinkajou', 5, '"honey bear" with prehensile tail', { kinkajou: 1 }),
    V('Coatimundi', 'coati', 5, 'long snout, ringed tail', { coati: 1 }), V('Meerkat', 'meerkat', 4, 'stands sentry on hind legs', { meerkat: 1 })
  ];
  PS.VARIANTS.bird.push(
    V('Barn Owl', 'barnOwl', 5, 'silent flier, heart-shaped face', { size: 0.4, beak: 'hook', owl: 1, tail: 0.7 }),
    V('Keel-billed Toucan', 'toucan', 5, 'rainbow banana-sized beak', { size: 0.45, beak: 'toucan', tail: 1.4 }),
    V('Indian Peafowl', 'peacock,peahen', 4, 'iridescent train', { size: 0.85, beak: 'short', crest: 1, tail: 4.5, legs: 1.7 }),
    V('Hyacinth Macaw', 'hyacinth', 5, 'largest parrot, gentle giant', { size: 0.95, beak: 'hook', tail: 2.4 }),
    V('Rainbow Lorikeet', 'lorikeet', 4, 'nectar-eater, playful', { size: 0.26, beak: 'hook', tail: 1.8 }),
    V('Mandarin Duck', 'mandarin', 3, 'the fanciest duck', { size: 0.38, beak: 'duck', beakCol: '#d84a4a', crest: 1, legs: 0.8 }),
    V('Silkie Bantam Chicken', 'silkie,silkieBlack', 2, 'fluffy as a pom-pom', { size: 0.32, beak: 'short', comb: 1, fluffy: 1, legs: 1.2 })
  );

  setTimeout(() => { if (PS.TRAINABLE) for (const s of ['primate', 'rabbit', 'fox', 'farm', 'exotic', 'guinea']) if (!PS.TRAINABLE.includes(s)) PS.TRAINABLE.push(s); }, 0);
  PS.EXPANSION = new Set(); for (const sp of ['primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'lizard', 'turtle', 'farm', 'exotic']) for (const v of PS.VARIANTS[sp]) PS.EXPANSION.add(sp + ':' + v.name); for (const v of PS.VARIANTS.bird.slice(-7)) PS.EXPANSION.add('bird:' + v.name);
  // ---------------- model specs ----------------
  const EYE = PS.EYE;
  PS.EXTRA_SPEC = {
    primate(s, sh) {
      Object.assign(s, { L: 0.26, H: 0.16, rx: 0.065, ry: 0.075, tuck: 0.15, deep: 0, neckLen: 0.025, neckAng: 1.2, neckR: 1.0, headR: 0.048, headW: 1.0, snoutLen: 0.018 * (sh.snout || 1), snoutR: 0.022, snoutDrop: 0.004,
        eyeR: 0.0085 * (sh.eyes || 1), eyeSide: 0.02, pupil: 0, iris: '#3a2412', legR: 0.011, pawR: 0.013, mass: 3, speed: 0.9, pitch: sh.pitch ?? 0.22, faceSkin: !sh.lemur, hands: !sh.lemur, whiskers: false, brow: sh.brow,
        skin: sh.skin || '#c8a088', nose: sh.nose || '#3a2a24', hoofCol: sh.handCol || (sh.ape ? '#2a2420' : '#3a2e28'), bigNose: sh.bigNose, mustache: sh.mustache, beard: sh.beard });
      Object.assign(s.ear, { type: sh.lemur ? 'prick' : 'round', w: 0.024 * (sh.bigEars ? 1.8 : 1), h: 0.022 * (sh.bigEars ? 1.8 : 1), low: sh.lemur ? 0 : 0.6, spread: sh.lemur ? 1 : 1.3, tuft: sh.earTuft });
      Object.assign(s.tail, { len: 0.36 * (sh.tail ?? 1), r: 0.012, tip: 0.55, ang: sh.prehensile ? 0.5 : -0.25, curl: sh.prehensile ? 0.45 : 0.08, bushy: sh.ringTail ? 1.6 : 1.1, segs: 6 });
      s.fur = Object.assign(s.fur, { len: 0.012 * (sh.fur || 1), thick: 1.2 });
      if (sh.lemur) { s.snoutLen = 0.035 * (sh.snout || 1); s.snoutR = 0.016; s.eyeSide = 0.12; s.iris = sh.eyes > 1.5 ? '#c8902a' : '#e0a020'; s.pitch = 0.12; s.nose = '#141010'; s.skin = '#2a2422'; }
      if (sh.crest) { s.mane = 4; }
      if (sh.ape) { Object.assign(s, { L: 0.42, H: 0.27, rx: 0.13 * (sh.girth || 1), ry: 0.145 * (sh.girth || 1), neckLen: 0.02, headR: 0.08, snoutLen: 0.045, snoutR: 0.04, eyeR: 0.011, legR: 0.03, pawR: 0.04, mass: 45, pitch: sh.pitch ?? 0.62, speed: 1.0 });
        s.tail.len = 0; Object.assign(s.ear, { w: 0.03, h: 0.028, low: 0.55 }); s.fur.len = 0.022 * (sh.fur || 1); }
      if (sh.snout > 2) { s.snoutR = 0.03; s.snoutDrop = 0.012; }
    },
    rabbit(s, sh) {
      Object.assign(s, { L: 0.2, H: 0.05, rx: 0.07, ry: 0.075, tuck: 0, neckLen: 0.02, neckAng: 0.9, headR: 0.045, headW: 1.0, snoutLen: 0.022, snoutR: 0.021, eyeR: 0.0095 * (sh.eyes || 1), eyeSide: 0.78, iris: '#2a1408', legR: 0.009, pawR: 0.012, hindFeet: 2.1, gait: 'bound', mass: 2, speed: 1.2, nose: '#d8908a', skin: '#e8b4ac', whiskers: true });
      Object.assign(s.ear, sh.lop ? { type: 'long', w: 0.042, h: 0.07 * sh.lop, tilt: 0.2 } : { type: 'prick', w: 0.032, h: 0.095 * (sh.ears || 1), tilt: 0.12, spread: 0.8 });
      Object.assign(s.tail, { len: 0.03, r: 0.02, tip: 0.9, ang: 1.0, curl: 0, bushy: 3, segs: 1 });
      s.fur.len = 0.012 * (sh.fur || 1); s.fur.thick = 1.3; if (sh.mane) s.mane = 4; if (sh.fur > 2) { s.fur.curl = 0.6; s.fur.thick = 1.4; }
    },
    guinea(s, sh) {
      Object.assign(s, { L: 0.17, H: 0.016, rx: 0.065, ry: 0.066, tuck: 0, neckLen: 0.01, neckAng: 0.45, neckR: 1.25, headR: 0.046, headW: 1.05, snoutLen: 0.02, snoutR: 0.024, eyeR: 0.0085, eyeSide: 0.72, iris: '#1a0c06', legR: 0.007, pawR: 0.009, mass: 1, speed: 0.5, nose: '#c8908a', skin: '#e4b4a0', whiskers: true });
      Object.assign(s.ear, { type: 'round', w: 0.026, h: 0.02, low: 0.1, spread: 1.1 }); s.tail.len = 0;
      s.fur.len = 0.014 * (sh.fur || 1); s.fur.curl = sh.curl || 0; s.fur.thick = 1.3; if (sh.hairless) { s.fur.shells = 0; s.fur.len = 0; }
    },
    fox(s, sh) {
      Object.assign(s, { L: 0.44, H: 0.24, rx: 0.075, ry: 0.095, tuck: 0.5, deep: 0.2, neckLen: 0.1, neckAng: 0.7, headR: 0.062, headW: 1.0, snoutLen: 0.075, snoutR: 0.02, snoutDrop: 0.006, eyeR: 0.011 * (sh.eyes || 1), eyeSide: 0.25, pupil: 1, iris: '#d89a2a', legR: 0.012, pawR: 0.016, mass: 6, speed: 1.6, nose: '#141010', whiskers: true });
      Object.assign(s.ear, { type: 'prick', w: 0.05 * Math.sqrt(sh.ears || 1), h: 0.07 * (sh.ears || 1), tilt: 0.3 });
      Object.assign(s.tail, { len: 0.4, r: 0.035, tip: 0.9, ang: sh.tailCurl ? 1.0 : -0.15, curl: sh.tailCurl ? 0.4 : 0.03, bushy: 2.8, segs: 6 });
      s.fur.len = 0.024 * (sh.fur || 1); s.fur.thick = 1.25;
    },
    hedgehog(s, sh) {
      Object.assign(s, { L: 0.13, H: 0.018, rx: 0.06, ry: 0.058, tuck: 0, neckLen: 0.008, neckAng: 0.25, neckR: 1.1, headR: 0.033, headW: 0.95, snoutLen: 0.032, snoutR: 0.011, snoutDrop: 0.004, eyeR: 0.0055, eyeSide: 0.55, iris: '#0a0606', legR: 0.0055, pawR: 0.0075, mass: 0.4, speed: 0.55, nose: '#1a1010', skin: '#e0b8a8', whiskers: false });
      Object.assign(s.ear, { type: 'round', w: 0.018 * (sh.ears || 1), h: 0.016 * (sh.ears || 1) }); s.tail.len = 0;
      Object.assign(s.fur, { len: 0.019, thick: 0.72, dens: 0.42, sheen: 0.2 });
    },
    lizard(s, sh) {
      Object.assign(s, { L: 0.22, H: 0.03, rx: 0.045 * (sh.girth || 1), ry: 0.032 * (sh.girth || 1), tuck: 0, neckLen: 0.025 * (sh.neck || 1), neckAng: 0.2, neckR: 0.95, headR: 0.03, headW: 0.95, snoutLen: 0.03, snoutR: 0.018, snoutDrop: 0,
        eyeR: 0.0065, eyeSide: 0.85, pupil: sh.slit ? 1 : 0, iris: sh.slit ? '#c8a050' : '#c87a2a', sprawl: 1, legR: 0.008, pawR: 0.01, mass: 0.4, speed: 0.7, nose: '#2a2420', skin: '#8a7a6a', whiskers: false, wet: 0.35, spikes: sh.spikes || (sh.beard ? 0.18 : 0) });
      s.ear.type = 'none';
      Object.assign(s.tail, { len: 0.3, r: 0.026 * (sh.tailThick || 1), tip: 0.12, ang: -0.04, curl: -0.015, bushy: 0, segs: 7 });
      Object.assign(s.fur, { len: 0, shells: 0 });
      if (sh.chameleon) { s.casque = 1; s.eyeR *= 1.7; s.H *= 1.6; s.sprawl = 0; s.tail.ang = -0.3; s.tail.curl = 0.75; s.speed = 0.25; s.gait = 'walk'; }
      if (sh.frill) { s.frill = 1; s.frillCol = '#d8703a'; }
      if (sh.crest) s.spikes = 0.25;
    },
    turtle(s, sh) {
      Object.assign(s, { L: 0.18, H: 0.022, rx: 0.06, ry: 0.035, tuck: 0, neckLen: 0.035, neckAng: 0.35, neckR: 0.65, headR: 0.02, headW: 0.95, snoutLen: 0.012, snoutR: 0.012, eyeR: 0.0045, eyeSide: 0.8, iris: '#3a2a10',
        sprawl: 1, legR: 0.012, pawR: 0.014, mass: 1.2, speed: 0.13, nose: '#1a1614', skin: '#6a6a50', whiskers: false, wet: 0.3, shell: (sh.shell || 1.2) * 1.4 });
      s.ear.type = 'none'; Object.assign(s.tail, { len: 0.03, r: 0.01, tip: 0.2, ang: -0.1, curl: 0, bushy: 0, segs: 1 }); Object.assign(s.fur, { len: 0, shells: 0 });
      s.mass *= Math.pow(sh.shell || 1.2, 1);
    },
    farm(s, sh) {
      if (sh.goat) { Object.assign(s, { L: 0.5, H: 0.38, rx: 0.12, ry: 0.15, tuck: 0.5, deep: 0.3, neckLen: 0.14, neckAng: 0.95, neckR: 0.7, headR: 0.065, headW: 0.95, snoutLen: 0.075, snoutR: 0.032, snoutDrop: 0.01, eyeR: 0.013, eyeSide: 0.7, pupil: 2, iris: '#d8a02a', legR: 0.02, pawR: 0.02, hoof: true, mass: 25, speed: 1.2, nose: '#3a2a24', skin: '#d8b8a8', hoofCol: '#2a2420', horns: 'goat', beard: 1, whiskers: false });
        Object.assign(s.ear, { type: 'prick', w: 0.035, h: 0.07, tilt: 1.35 }); Object.assign(s.tail, { len: 0.07, r: 0.014, ang: 1.1, curl: 0.1, bushy: 1.4, segs: 2 }); s.fur.len = 0.012; }
      else if (sh.pig) { Object.assign(s, { L: 0.5, H: 0.17, rx: 0.15, ry: 0.16, tuck: 0, neckLen: 0.02, neckAng: 0.25, neckR: 1.25, headR: 0.095, headW: 1.0, snoutLen: 0.1, snoutR: 0.05, snoutDrop: 0.01, eyeR: 0.009, eyeSide: 0.45, iris: '#3a2410', legR: 0.024, pawR: 0.024, hoof: true, mass: 40, speed: 0.8, nose: '#e0a098', skin: '#e8a8a0', hoofCol: '#4a3a34', pigSnout: 1, whiskers: false });
        Object.assign(s.ear, sh.droopEars ? { type: 'drop', w: 0.08, h: 0.08 } : { type: 'prick', w: 0.07, h: 0.07, tilt: 0.7 }); Object.assign(s.tail, { len: 0.1, r: 0.007, tip: 0.6, ang: 0.8, curl: 0.9, bushy: 0.5, segs: 5 }); s.fur.len = 0.004 * (sh.fur || 1); s.fur.dens = 0.5; }
      else if (sh.horse) { Object.assign(s, { L: 0.85, H: 0.68, rx: 0.19, ry: 0.25, tuck: 0.3, deep: 0.3, neckLen: 0.3, neckAng: 0.9, neckR: 0.8, headR: 0.1, headW: 0.85, snoutLen: 0.2, snoutR: 0.055, snoutDrop: 0.02, eyeR: 0.02, eyeSide: 0.8, pupil: 2, iris: '#2a1608', legR: 0.032, pawR: 0.036, hoof: true, mass: 180, speed: 2.0, nose: '#2a2420', skin: '#3a302a', hoofCol: '#2a2420', mane: 7, whiskers: false });
        Object.assign(s.ear, { type: 'prick', w: 0.045, h: sh.donkey ? 0.22 : 0.1, tilt: sh.donkey ? 0.4 : 0.2 }); Object.assign(s.tail, { len: 0.55, r: 0.04, tip: 0.9, ang: -0.7, curl: 0.05, bushy: 6, segs: 4 }); s.fur.len = 0.008 * (sh.fur || 1); if (sh.donkey) { s.mane = 3; s.tail.bushy = 2; } }
      else if (sh.camelid) { Object.assign(s, { L: 0.6, H: 0.55, rx: 0.15, ry: 0.19, tuck: 0.3, neckLen: 0.48, neckAng: 1.38, neckR: 0.65, headR: 0.075, headW: 0.9, snoutLen: 0.06, snoutR: 0.038, eyeR: 0.016, eyeSide: 0.7, pupil: 2, iris: '#1a1008', legR: 0.024, pawR: 0.026, hoof: true, mass: 65, speed: 1.3, nose: '#2a2420', skin: '#3a302a', hoofCol: '#2a2420', whiskers: false });
        Object.assign(s.ear, { type: 'curl', w: 0.03, h: 0.1, tilt: 0.1 }); Object.assign(s.tail, { len: 0.1, r: 0.03, ang: 0.6, curl: 0.2, bushy: 2, segs: 2 }); Object.assign(s.fur, { len: 0.05 * (sh.fur || 1), curl: 0.7, thick: 1.4, dens: 1.2 }); }
      else if (sh.sheep) { Object.assign(s, { L: 0.55, H: 0.3, rx: 0.19, ry: 0.21, tuck: 0, neckLen: 0.08, neckAng: 0.6, neckR: 1.1, headR: 0.072, headW: 1.05, snoutLen: 0.05, snoutR: 0.035, eyeR: 0.012, eyeSide: 0.6, pupil: 2, iris: '#6a4a1a', legR: 0.018, pawR: 0.02, hoof: true, mass: 35, speed: 0.9, nose: '#3a3430', skin: '#3a3430', hoofCol: '#2a2420', whiskers: false });
        Object.assign(s.ear, { type: 'prick', w: 0.035, h: 0.055, tilt: 1.4 }); Object.assign(s.tail, { len: 0.06, r: 0.02, ang: -0.6, bushy: 2, segs: 1 }); Object.assign(s.fur, { len: 0.05, curl: 1.6, thick: 1.45, dens: 1.3 }); }
    },
    exotic(s, sh) {
      if (sh.capy) { Object.assign(s, { L: 0.6, H: 0.16, rx: 0.17, ry: 0.19, tuck: 0, neckLen: 0.06, neckAng: 0.35, neckR: 1.1, headR: 0.1, headW: 0.9, snoutLen: 0.1, snoutR: 0.06, snoutDrop: 0.01, eyeR: 0.011, eyeSide: 0.65, iris: '#1a0e06', legR: 0.026, pawR: 0.03, mass: 50, speed: 0.7, nose: '#2a2220', whiskers: false });
        Object.assign(s.ear, { type: 'round', w: 0.035, h: 0.028 }); s.tail.len = 0; Object.assign(s.fur, { len: 0.012, thick: 1.5, dens: 0.6 }); }
      else if (sh.redpanda) { Object.assign(s, { L: 0.34, H: 0.14, rx: 0.085, ry: 0.095, neckLen: 0.05, neckAng: 0.55, headR: 0.065, headW: 1.15, snoutLen: 0.025, snoutR: 0.018, eyeR: 0.01, eyeSide: 0.25, iris: '#2a1608', legR: 0.016, pawR: 0.02, mass: 5, speed: 0.8, nose: '#141010' });
        Object.assign(s.ear, { type: 'bat', w: 0.05, h: 0.045 }); Object.assign(s.tail, { len: 0.42, r: 0.04, tip: 0.8, ang: -0.1, curl: 0.03, bushy: 2.2, segs: 6 }); s.fur.len = 0.035; }
      else if (sh.otter) { Object.assign(s, { L: 0.45, H: 0.055, rx: 0.065, ry: 0.07, tuck: 0, neckLen: 0.08, neckAng: 0.45, neckR: 0.95, headR: 0.045, headW: 1.15, snoutLen: 0.02, snoutR: 0.026, eyeR: 0.0075, eyeSide: 0.3, iris: '#1a0e06', legR: 0.012, pawR: 0.016, mass: 3.5, speed: 1.1, gait: 'bound', nose: '#2a2220', whiskers: true, wet: 0.4 });
        Object.assign(s.ear, { type: 'round', w: 0.016, h: 0.012 }); Object.assign(s.tail, { len: 0.28, r: 0.035, tip: 0.25, ang: -0.1, curl: 0, bushy: 0.6, segs: 5 }); Object.assign(s.fur, { len: 0.007, dens: 1.6, sheen: 0.6 }); }
      else if (sh.skunk) { Object.assign(s, { L: 0.3, H: 0.07, rx: 0.085, ry: 0.09, neckLen: 0.03, neckAng: 0.5, headR: 0.045, headW: 0.95, snoutLen: 0.035, snoutR: 0.016, eyeR: 0.007, eyeSide: 0.3, legR: 0.012, pawR: 0.016, mass: 3, speed: 0.6, nose: '#1a1010' });
        Object.assign(s.ear, { type: 'round', w: 0.022, h: 0.018 }); Object.assign(s.tail, { len: 0.3, r: 0.04, tip: 0.9, ang: 1.35, curl: 0.12, bushy: 3.6, segs: 5 }); s.fur.len = 0.03; }
      else if (sh.wallaby) { Object.assign(s, { L: 0.36, H: 0.2, rx: 0.1, ry: 0.12, tuck: 0.2, neckLen: 0.08, neckAng: 1.0, headR: 0.055, headW: 0.9, snoutLen: 0.055, snoutR: 0.022, eyeR: 0.011, eyeSide: 0.6, iris: '#1a0e06', legR: 0.016, pawR: 0.016, hindFeet: 3, pitch: 0.75, armsFree: 1, gait: 'bound', mass: 15, speed: 1.6, nose: '#1a1414', whiskers: false });
        Object.assign(s.ear, { type: 'prick', w: 0.045, h: 0.08, tilt: 0.25 }); Object.assign(s.tail, { len: 0.5, r: 0.045, tip: 0.3, ang: -0.55, curl: 0.06, bushy: 0.7, segs: 5 }); s.fur.len = 0.012; }
      else if (sh.kinkajou) { Object.assign(s, { L: 0.34, H: 0.1, rx: 0.075, ry: 0.08, neckLen: 0.04, neckAng: 0.5, headR: 0.052, headW: 1.1, snoutLen: 0.025, snoutR: 0.018, eyeR: 0.011, eyeSide: 0.25, iris: '#1a0e06', legR: 0.013, pawR: 0.016, mass: 3, speed: 0.7, nose: '#2a1a14' });
        Object.assign(s.ear, { type: 'round', w: 0.026, h: 0.02 }); Object.assign(s.tail, { len: 0.45, r: 0.024, tip: 0.6, ang: 0.4, curl: 0.4, bushy: 1, segs: 7 }); s.fur.len = 0.012; }
      else if (sh.coati) { Object.assign(s, { L: 0.4, H: 0.13, rx: 0.08, ry: 0.09, neckLen: 0.05, neckAng: 0.45, headR: 0.05, headW: 0.9, snoutLen: 0.09, snoutR: 0.016, snoutDrop: 0.004, eyeR: 0.0085, eyeSide: 0.35, legR: 0.014, pawR: 0.018, mass: 5, speed: 0.9, nose: '#1a1414' });
        Object.assign(s.ear, { type: 'round', w: 0.024, h: 0.02 }); Object.assign(s.tail, { len: 0.45, r: 0.022, tip: 0.6, ang: 1.25, curl: 0.06, bushy: 1.3, segs: 6 }); s.fur.len = 0.012; }
      else if (sh.meerkat) { Object.assign(s, { L: 0.2, H: 0.07, rx: 0.045, ry: 0.05, neckLen: 0.04, neckAng: 1.0, headR: 0.032, headW: 0.95, snoutLen: 0.028, snoutR: 0.012, eyeR: 0.0065, eyeSide: 0.3, legR: 0.008, pawR: 0.01, pitch: 1.1, armsFree: 1, mass: 0.8, speed: 1.0, nose: '#1a1414' });
        Object.assign(s.ear, { type: 'round', w: 0.014, h: 0.01, low: 0.3 }); Object.assign(s.tail, { len: 0.2, r: 0.01, tip: 0.3, ang: -0.6, curl: 0.06, bushy: 0.8, segs: 4 }); s.fur.len = 0.006; }
    }
  };
  // tweak care rates (per species) — multiplier keys
  PS.EXTRA_CARE = {
    primate: { social: 6, fun: 6, special: 4.5, hunger: 4.5 }, rabbit: { hunger: 5, special: 3, social: 3.5 }, guinea: { hunger: 5.5, social: 4.5 },
    fox: { fun: 5, special: 4 }, hedgehog: { social: 0.6, special: 4 }, lizard: { hunger: 1.6, thirst: 2, social: 0.3, fun: 1, special: 4.5 },
    turtle: { hunger: 1.2, thirst: 1, social: 0.2, fun: 0.6, special: 4 }, farm: { hunger: 5, special: 4.5, social: 3.5 }, exotic: { fun: 5.5, special: 4.5 }
  };
  PS.EXTRA_NAMES = {
    primate: 'Bubbles,Koko,Bongo,Mango,Kiki,Coco,Banana,Zuri,Momo,Tarzan,Jojo,Lulu',
    rabbit: 'Thumper,Clover,Bun Bun,Oreo,Hazel,Pepper,Biscuit,Dandelion,Flopsy', guinea: 'Cheddar,Popcorn,Squeakers,Butterscotch,Pip,Gizmo,Nibbles',
    fox: 'Rusty,Ember,Todd,Vixen,Kit,Maple,Firefly', hedgehog: 'Sonic,Spike,Quill,Prickles,Mr. Pokey,Hedgie,Bramble', lizard: 'Spike,Draco,Rex,Ziggy,Gecko,Leo,Iggy,Pascal',
    turtle: 'Shelly,Crush,Sheldon,Leonardo,Tank,Speedy,Myrtle', farm: 'Daisy,Billy,Wilbur,Pippin,Butterscotch,Biscuit,Dolly,Clover,Duke', exotic: 'Ozzie,Pebble,Kiwi,Rocket,Hopper,Stinky,Honey,Bandit,Sunny'
  };

  // ---------------- store items ----------------
  const add = (o) => PS.ITEMS.push(Object.assign({ effect: {}, desc: '' }, o));
  const PRI = ['primate'];
  add({ id: 'primate_chow', name: 'Primate Biscuits', cat: 'food', price: 9, icon: '🍪', for: PRI, effect: { hunger: 45, health: 1 }, desc: 'Zoo-formulated biscuits — the base diet.' });
  add({ id: 'rabbit_pellets', name: 'Timothy Rabbit Pellets', cat: 'food', price: 4, icon: '🟫', for: ['rabbit'], effect: { hunger: 35, health: 1 }, desc: 'Plus unlimited hay!' });
  add({ id: 'guinea_pellets', name: 'Guinea Pig Pellets + Vit C', cat: 'food', price: 4, icon: '🟢', for: ['guinea'], effect: { hunger: 35, health: 2 }, desc: 'Guinea pigs cannot make vitamin C.' });
  add({ id: 'fox_food', name: 'Canid Diet (high protein)', cat: 'food', price: 8, icon: '🥩', for: ['fox'], effect: { hunger: 45 } });
  add({ id: 'insectivore', name: 'Insectivore Diet', cat: 'food', price: 6, icon: '🐞', for: ['hedgehog', 'fox'], effect: { hunger: 42 }, desc: 'Low-fat, insect-based.' });
  add({ id: 'crickets_live', name: 'Gut-loaded Crickets', cat: 'food', price: 4, icon: '🦗', for: ['lizard', 'turtle', 'hedgehog'], effect: { hunger: 40, fun: 8 }, desc: 'Dust with calcium before feeding.' });
  add({ id: 'reptile_greens', name: 'Reptile Greens Mix', cat: 'food', price: 4, icon: '🥬', for: ['lizard', 'turtle'], effect: { hunger: 30, health: 2 } });
  add({ id: 'turtle_sticks', name: 'Turtle Pellet Sticks', cat: 'food', price: 4, icon: '🐢', for: ['turtle'], effect: { hunger: 40 } });
  add({ id: 'livestock', name: 'Livestock Feed & Forage', cat: 'food', price: 9, icon: '🌾', for: ['farm'], effect: { hunger: 45 } });
  add({ id: 'exotic_chow', name: 'Zoo Omnivore Chow', cat: 'food', price: 9, icon: '🥣', for: ['exotic'], effect: { hunger: 45 } });
  add({ id: 'banana_t', name: 'Banana Chunk', cat: 'treat', price: 1, icon: '🍌', for: ['primate', 'exotic'], effect: { hunger: 8, fun: 12, bond: 3 } });
  add({ id: 'papaya', name: 'Dried Papaya', cat: 'treat', price: 2, icon: '🧡', for: ['rabbit', 'guinea'], effect: { hunger: 5, fun: 10, bond: 3 } });
  add({ id: 'horse_treat', name: 'Carrot & Apple Bites', cat: 'treat', price: 2, icon: '🥕', for: ['farm', 'rabbit', 'guinea'], effect: { hunger: 6, fun: 10, bond: 3 } });
  add({ id: 'hoof_pick', name: 'Hoof Pick & Curry Comb', cat: 'care', price: 9, icon: '🪮', for: ['farm'], effect: { hygiene: 35, health: 2, bond: 3 } });
  add({ id: 'vitc', name: 'Vitamin C Drops', cat: 'med', price: 6, icon: '🍊', for: ['guinea'], effect: { health: 10 }, desc: 'Prevents & treats scurvy.' });
  add({ id: 'calcium_dust', name: 'Calcium + D3 Dust', cat: 'med', price: 6, icon: '🦴', for: ['lizard', 'turtle', 'snake'], effect: { health: 10 }, desc: 'Prevents metabolic bone disease.' });
  add({ id: 'st_jungle', name: 'Jungle Gym & Rope Frame', cat: 'habitat', price: 90, icon: '🧗', for: PRI, desc: 'Unlocks climbing & enrichment.' });
  add({ id: 'st_digbox', name: 'Digging Box', cat: 'habitat', price: 20, icon: '🕳️', for: ['rabbit', 'fox'], desc: 'Unlocks digging.' });
  add({ id: 'st_hidey', name: 'Wooden Hideout House', cat: 'habitat', price: 18, icon: '🛖', for: ['guinea'], desc: 'Unlocks hideout & floor time.' });
  add({ id: 'st_pond', name: 'Splash Pond', cat: 'habitat', price: 60, icon: '🛁', for: ['turtle', 'exotic'], desc: 'Unlocks swimming.' });
  // extend existing items to the new species
  const extend = (id, sps) => { const it = PS.ITEMS.find(i => i.id === id); if (it) for (const s of sps) if (!it.for.includes(s)) it.for.push(s); };
  extend('timothy', ['rabbit', 'guinea', 'farm']); extend('st_wheel', ['hedgehog']); extend('st_warmth', ['lizard']); extend('st_roam', ['farm']);
  extend('mealworms', ['hedgehog', 'lizard', 'fox', 'primate', 'exotic', 'turtle']); extend('apple_slice', ['farm', 'primate', 'rabbit', 'exotic']); extend('chew_wood', ['rabbit', 'guinea']);
  extend('brush', ['primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'farm', 'exotic']); extend('shampoo', ['fox', 'farm', 'exotic']); extend('humidity', ['lizard', 'turtle']);
  extend('clippers', ['primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'farm', 'exotic', 'lizard', 'turtle']); extend('puzzle', ['primate', 'fox', 'exotic']); extend('ball', ['fox', 'primate', 'exotic']);
  extend('feather', ['fox']); extend('treat_cat', ['fox', 'exotic']); extend('flea', ['primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'farm', 'exotic']);
  extend('cave', ['lizard', 'turtle']); extend('auto_water', []);
  // ingredients
  const ing = (id, name, price, icon) => PS.INGREDIENTS.push({ id: 'ing_' + id, name, price, icon, cat: 'ingredient', for: PS.SPECIES.map(s => s.id), effect: {} });
  ing('collard', 'Collard greens', 1, '🥬'); ing('romaine', 'Romaine lettuce', 1, '🥗'); ing('cilantro', 'Cilantro', 1, '🌿'); ing('papaya_i', 'Papaya', 2, '🧡'); ing('beet_pulp', 'Beet pulp (soaked)', 1, '🟣'); ing('bran', 'Wheat bran', 1, '🌾');
  for (const it of PS.INGREDIENTS) it.for = PS.SPECIES.map(s => s.id);
  for (const it of PS.ITEMS) if (it.id === 'auto_water' || it.id === 'auto_feed' || it.id === 'insurance' || it.id === 'probiotic' || it.id === 'firstaid') for (const s of NEW_SPECIES) if (!it.for.includes(s.id)) it.for.push(s.id);
  for (const id of ['dewormer', 'eyedrops']) extend(id, NEW_SPECIES.map(s => s.id));
  // recipes
  const R = (id, name, forSp, ing, steps, effect, note, icon) => PS.RECIPES.push({ id, name, for: forSp, ing, steps, effect, note, icon: icon || '🍲' });
  R('primate_bowl', 'Primate Forage Platter', ['primate'], { broccoli: 1, sweet_potato: 1, egg: 1, berries: 1 }, ['Steam sweet potato and broccoli; chop into chunks.', 'Hard-boil an egg and quarter it.', 'Scatter with a few berries across a forage tray so they search for it.'], { hunger: 60, fun: 25, health: 4 }, 'Zoo primates eat mostly leafy veg & biscuits — fruit is a small treat (too much sugar).', '🍱');
  R('rabbit_salad', 'Bunny Garden Salad', ['rabbit', 'guinea'], { romaine: 1, cilantro: 1, hay: 1 }, ['Start with a big pile of hay.', 'Add a handful of washed romaine and cilantro.', 'Never iceberg lettuce; introduce new greens slowly.'], { hunger: 45, health: 5, fun: 12 }, 'Hay should be ~80% of a rabbit\'s diet.', '🥗');
  R('guinea_c', 'Vitamin-C Veggie Plate', ['guinea'], { pepper: 1, romaine: 1, papaya_i: 1 }, ['Slice red bell pepper (top vitamin C source).', 'Add romaine and a sliver of papaya.', 'Serve fresh daily; remove leftovers.'], { hunger: 45, health: 8, fun: 10 }, 'Guinea pigs need daily vitamin C or they get scurvy.', '🫑');
  R('fox_mix', 'Fox Hunter\'s Mix', ['fox', 'hedgehog'], { chicken: 1, egg: 1, berries: 1, mealworm: 1 }, ['Cook chicken plainly; chop small.', 'Add scrambled egg, a few berries and mealworms.', 'Hide portions for sniffing games.'], { hunger: 55, fun: 20, special: 10 }, 'Hedgehogs: keep fat low and mealworms limited (obesity risk).', '🍗');
  R('lizard_salad', 'Dusted Cricket & Greens', ['lizard', 'turtle'], { collard: 1, pumpkin: 1, crickets: 1, calcium: 1 }, ['Chop collard greens and a little squash/pumpkin.', 'Dust crickets lightly with calcium powder.', 'Offer greens in a dish and crickets with tongs.'], { hunger: 55, health: 6 }, 'Calcium + UVB light prevent metabolic bone disease.', '🦗');
  R('turtle_feast', 'Aquatic Turtle Feast', ['turtle'], { collard: 1, shrimp: 1, pellets_g: 1 }, ['Float a few pellets and plain shrimp in the water.', 'Add a leaf of collard greens to graze.'], { hunger: 55, health: 5, fun: 8 }, 'Feed in a separate tub to keep the tank clean.', '🐢');
  R('farm_mash', 'Warm Bran Mash', ['farm'], { bran: 1, beet_pulp: 1, carrot: 1, apple: 1 }, ['Soak beet pulp until fluffy.', 'Mix with bran and warm water, cool to lukewarm.', 'Top with sliced carrot and apple.'], { hunger: 55, health: 4, fun: 15 }, 'Sudden grain changes cause colic/laminitis in horses; pigs need no added salt.', '🥣');
  R('exotic_mix', 'Riverbank Platter', ['exotic'], { sardine: 1, sweet_potato: 1, collard: 1, egg: 1 }, ['Otters/skunks: sardines + egg.', 'Capybaras/wallabies/red pandas: greens & sweet potato (and bamboo for red pandas).', 'Serve each animal the part that suits its diet.'], { hunger: 55, fun: 15, health: 3 }, 'Exotic diets vary hugely — zoo nutritionists design them.', '🐟');

  // ---------------- vet ----------------
  const Vt = PS.Vet; Object.assign(Vt.TREAT, { motility: 'Fluids + gut-motility meds + syringe feeding', vitc: 'Vitamin C supplementation + diet fix', vita: 'Vitamin A injection + diet fix', supportive: 'Supportive care, soft food, physio', laminitis: 'No grain, soft bedding, anti-inflammatories, farrier', bloat: 'Stomach tube to release gas + anti-foam', insulin: 'Insulin + low-sugar diet' });
  const ext = (id, sps) => { const c = Vt.byId(id); if (c) for (const s of sps) if (!c.species.includes(s)) c.species.push(s); };
  ext('earmites', ['fox', 'rabbit']); ext('fleas', ['fox', 'rabbit', 'guinea', 'hedgehog', 'exotic', 'farm']); ext('dental', ['primate']); ext('malocclusion', ['rabbit', 'guinea']);
  ext('obesity', ['hedgehog', 'rabbit', 'guinea', 'primate', 'farm']); ext('mbd', ['lizard', 'turtle']); ext('stuckshed', ['lizard']); ext('snake_ri', ['lizard', 'turtle']);
  ext('heatstroke', ['rabbit', 'guinea', 'farm']); ext('mange', ['fox', 'hedgehog', 'farm']); ext('conjunctivitis', ['rabbit', 'guinea', 'primate', 'fox']);
  ext('worms', ['primate', 'rabbit', 'guinea', 'fox', 'hedgehog', 'farm', 'exotic']); ext('laceration', ['farm', 'primate', 'fox', 'exotic']); ext('uri', ['primate', 'guinea', 'rabbit']); ext('gastro', ['primate', 'exotic', 'fox']);
  const C = (id, name, sp, symptoms, findings, tx) => Vt.CONDITIONS.push({ id, name, species: sp, symptoms, findings, tx });
  C('gistasis', 'GI stasis', ['rabbit', 'guinea', 'chinchilla'], ['Not eating', 'No droppings', 'Hunched'], { belly: 'Firm, doughy gut with very few gut sounds.', temp: 'Slightly low temperature.', xray: 'Gas-filled stomach and intestines.' }, 'motility');
  C('scurvy', 'Scurvy (vitamin C deficiency)', ['guinea'], ['Reluctant to move', 'Rough coat'], { blood: 'Very low vitamin C.', skin: 'Rough coat, small bruises.', mouth: 'Swollen, bleeding gums.' }, 'vitc');
  C('shellrot', 'Shell rot', ['turtle'], ['Soft spot on shell', 'Smell'], { skin: 'Pitted, soft, discoloured scutes.', water: 'Dirty water, no dry basking spot.' }, 'dry');
  C('hypovita', 'Vitamin A deficiency', ['turtle', 'lizard'], ['Swollen eyes', 'Not eating'], { eyes: 'Puffy, swollen eyelids sealed shut.', blood: 'Low vitamin A.' }, 'vita');
  C('wobbly', 'Wobbly hedgehog syndrome', ['hedgehog'], ['Wobbly walk', 'Falling over'], { heart: 'Normal.', xray: 'No fracture or injury.', blood: 'Normal bloodwork — neurological disease.' }, 'supportive');
  C('laminitis', 'Laminitis', ['farm'], ['Lame', 'Rocking back on heels'], { skin: 'Hooves feel hot with a bounding digital pulse.', xray: 'Rotation of the coffin bone.' }, 'laminitis');
  C('bloat', 'Bloat', ['farm'], ['Swollen left side', 'Groaning'], { belly: 'Drum-tight, gas-filled left abdomen.', heart: 'Fast heart rate.' }, 'bloat');
  C('diabetes', 'Diabetes', ['primate'], ['Drinking a lot', 'Weight loss'], { blood: 'Very high blood glucose.', weight: 'Weight dropping.' }, 'insulin');

  // ---------------- care guide ----------------
  PS.CARE_EXTRA = {
    primate: ['Primates are wild animals that need troops, huge enclosures and expert care — they belong in accredited sanctuaries and zoos, not homes.', 'Daily enrichment (puzzles, foraging, climbing) prevents serious stress behaviours.', 'They can catch human colds and flu — strict hygiene.'],
    rabbit: ['Unlimited hay is essential for gut and teeth.', 'Not eating or no droppings for 12 h is an emergency (GI stasis).', 'Rabbits are social — keep neutered pairs.'],
    guinea: ['Daily vitamin C (bell pepper, leafy greens, fortified pellets).', 'Keep at least two; they "wheek" to talk.', 'Long-haired breeds need daily brushing.'],
    fox: ['Foxes are wild in most places; legal pet foxes need permits and huge secure runs.', 'They dig, chew and scent-mark — not housetrainable like dogs.', 'Need a protein-rich diet with taurine.'],
    hedgehog: ['Keep warm (22–27 °C) or they may attempt hibernation.', 'Nocturnal — provide a solid wheel and quiet days.', 'Watch weight; they become obese easily.'],
    lizard: ['UVB lighting and a basking spot are essential.', 'Dust insects with calcium; offer greens for herbivores.', 'Research adult size — iguanas & monitors get huge.'],
    turtle: ['Aquatic turtles need large filtered tanks plus a dry basking area with UVB.', 'Tortoises need outdoor-like space and a dry, warm burrow.', 'They can carry Salmonella — wash hands.'],
    farm: ['Herd animals: never keep goats, sheep or ponies alone.', 'Hooves need trimming every 6–8 weeks.', 'Check local zoning before keeping farm animals.'],
    exotic: ['Most exotic mammals need permits, specialist vets and huge enclosures.', 'Otters and capybaras need water to swim; red pandas need bamboo and cool weather.', 'Skunks in many places must be descented by law — check legality first.']
  };

  // ---------------- stories ----------------
  const g = (type, n, label) => ({ type, n, label });
  const Ch = (title, text, goals, reward) => ({ title, text, goals, reward: reward || 45 });
  Object.assign(PS.STORIES, {
    primate: { title: 'Sanctuary of the Little Monkeys', breed: 8, age: 0.4, name: 'Mango', chapters: [
      Ch('Rescued from the Market', 'Wildlife officers confiscated a tiny squirrel monkey from an illegal pet seller. You\'re the new keeper-in-training at the primate sanctuary.', [g('feed', 2, 'Feed small, frequent meals'), g('water', 1, 'Fresh water')]),
      Ch('Troop Life', 'Squirrel monkeys live in troops of dozens. Mango needs social time and constant activity.', [g('pet', 3, 'Gentle reassurance'), g('play', 3, 'Play & enrichment')]),
      Ch('Built to Climb', 'A jungle gym gives Mango the climbing and swinging every monkey needs.', [g('special', 3, 'Climbing time'), g('buy', 1, 'Buy enrichment')]),
      Ch('Healthy Habits', 'Primates can catch human colds — health checks and hygiene matter.', [g('vet', 1, 'Primate vet check'), g('cook', 1, 'Cook a forage platter')]),
      Ch('Joining the Troop', 'Mango is introduced to the sanctuary troop and chatters happily with new friends.', [g('bond', 70, 'Reach 70 bond'), g('days', 2, 'Care for 2 days')], 160)] },
    rabbit: { title: 'The Easter Bunny Who Stayed', breed: 0, age: 0.4, name: 'Clover', chapters: [
      Ch('After the Holiday', 'Every spring, rescues fill with bunnies bought as gifts. Clover the Holland Lop needs a real home.', [g('feed', 2, 'Hay & pellets'), g('water', 1, 'Fresh water')]),
      Ch('Binkies!', 'A happy rabbit jumps and twists in the air — a "binky".', [g('play', 3, 'Play'), g('pet', 3, 'Gentle petting')]),
      Ch('Dig It', 'Rabbits love to dig. A dig box saves your carpets!', [g('special', 3, 'Digging box')]),
      Ch('Greens, Not Carrots', 'Carrots are treats; leafy greens and hay are the real diet.', [g('cook', 1, 'Cook a bunny salad'), g('vet', 1, 'Spay/neuter check')]),
      Ch('Bonded', 'Clover flops beside you — the ultimate bunny trust signal.', [g('bond', 70, 'Reach 70 bond'), g('days', 2, 'Care for 2 days')], 120)] },
    guinea: { title: 'Wheek Wheek!', breed: 0, age: 0.5, name: 'Popcorn', chapters: [
      Ch('The Squeaky Newcomer', 'Popcorn wheeks every time the fridge opens.', [g('feed', 2, 'Feed'), g('water', 1, 'Water')]),
      Ch('Vitamin C Mission', 'Guinea pigs can\'t make vitamin C — just like us.', [g('cook', 1, 'Cook the vitamin-C plate'), g('health', 90, 'Health above 90')]),
      Ch('Hidey Hole', 'Prey animals need places to hide to feel safe.', [g('special', 3, 'Hideout time'), g('buy', 1, 'Buy a hideout or toy')]),
      Ch('Popcorning', 'Happy guinea pigs hop straight up — "popcorning"!', [g('play', 3, 'Floor play'), g('clean', 1, 'Groom')]),
      Ch('Best Friends', 'Popcorn now purrs (yes, they purr!) in your lap.', [g('bond', 65, 'Reach 65 bond'), g('days', 2, 'Care for 2 days')], 110)] },
    fox: { title: 'Kit in the Snow (Wildlife Rehab)', breed: 0, age: 0.35, name: 'Ember', chapters: [
      Ch('Den Collapse', 'A construction crew found a lone fox kit after their den collapsed. The rehab centre takes her in.', [g('feed', 2, 'Small meaty meals'), g('sleep', 1, 'Let her rest')]),
      Ch('Mousing Practice', 'Foxes pounce on prey hidden under snow — she must learn to hunt by sound.', [g('special', 3, 'Digging & sniffing'), g('play', 2, 'Pounce games')]),
      Ch('Wild at Heart', 'Rehabbers avoid taming foxes so they can survive back in the wild.', [g('health', 90, 'Health above 90'), g('vet', 1, 'Mange & parasite check')]),
      Ch('Hunter\'s Diet', 'Practice the varied diet of a wild fox: meat, eggs, berries, insects.', [g('cook', 1, 'Cook the hunter\'s mix')]),
      Ch('Release at Dusk', 'Ember trots into the forest, tail like a flame.', [g('days', 3, 'Care for 3 days')], 160)] },
    hedgehog: { title: 'Prickly Pal', breed: 0, age: 0.5, name: 'Quill', chapters: [
      Ch('Huff and Puff', 'Quill the pygmy hedgehog huffs and rolls into a ball. Patience!', [g('feed', 1, 'Feed insectivore diet'), g('sleep', 1, 'Quiet daytime sleep')]),
      Ch('Night Runner', 'Hedgehogs run kilometres every night.', [g('special', 4, 'Wheel runs')]),
      Ch('Warm & Cosy', 'Too cold and a pet hedgehog may try to hibernate — dangerous.', [g('health', 90, 'Health above 90'), g('clean', 1, 'Foot bath / clean')]),
      Ch('Not Too Many Mealworms', 'Hedgehogs love mealworms but get fat fast.', [g('cook', 1, 'Cook the hunter\'s mix'), g('treat', 1, 'One treat only!')]),
      Ch('Self-anointing', 'Quill smells something new and froths spit onto his quills — a weird, happy hedgehog ritual!', [g('bond', 55, 'Reach 55 bond'), g('days', 2, 'Care for 2 days')], 120)] },
    lizard: { title: 'Here Be (Bearded) Dragons', breed: 0, age: 0.5, name: 'Spike', chapters: [
      Ch('Cold-blooded Start', 'Spike the bearded dragon needs heat and UVB before he\'ll even eat.', [g('special', 2, 'Basking session'), g('water', 1, 'Shallow water dish')]),
      Ch('Cricket Hunt', 'Live insects bring out the hunter.', [g('feed', 2, 'Feed insects'), g('buy', 1, 'Buy calcium dust')]),
      Ch('Shedding Season', 'Patchy skin means a shed — a warm soak helps.', [g('clean', 2, 'Warm soak'), g('vet', 1, 'Reptile vet check')]),
      Ch('Salad Days', 'Adult beardies eat more greens than bugs.', [g('cook', 1, 'Cook dusted crickets & greens')]),
      Ch('The Arm Wave', 'Spike waves an arm at you — dragon for "hello, friend".', [g('bond', 50, 'Reach 50 bond'), g('days', 2, 'Care for 2 days')], 120)] },
    turtle: { title: 'Slow and Steady', breed: 0, age: 0.4, name: 'Shelly', chapters: [
      Ch('Too Small a Bowl', 'Shelly arrived in a tiny plastic bowl. Sliders need big tanks, filters and basking spots.', [g('buy', 1, 'Buy turtle supplies'), g('feed', 1, 'Feed')]),
      Ch('Swim & Bask', 'Turtles alternate swimming and basking under UVB.', [g('special', 3, 'Swim & bask')]),
      Ch('Shell Check', 'A healthy shell is hard and smooth.', [g('vet', 1, 'Shell check'), g('health', 90, 'Health above 90')]),
      Ch('Turtle Feast', 'Feed in a separate tub to keep the tank clean.', [g('cook', 1, 'Cook the aquatic feast')]),
      Ch('Forty Years of Friendship', 'Sliders can live 40 years. Shelly is in it for the long haul.', [g('days', 3, 'Care for 3 days')], 120)] },
    farm: { title: 'Hobby Farm Beginnings', breed: 0, age: 0.5, name: 'Pippin', chapters: [
      Ch('The Escape Artist', 'Your new pygmy goat Pippin is already standing on your car roof.', [g('feed', 2, 'Feed forage'), g('water', 2, 'Fresh water')]),
      Ch('Pasture Time', 'Goats browse and roam all day.', [g('special', 3, 'Grazing'), g('buy', 1, 'Buy farm gear')]),
      Ch('Hoof Day', 'Hooves grow constantly and need trimming.', [g('clean', 2, 'Hoof care / grooming'), g('vet', 1, 'Farm vet visit')]),
      Ch('Warm Mash', 'A treat mash on a cold morning.', [g('cook', 1, 'Cook the bran mash')]),
      Ch('King of the Hill', 'Pippin proudly surveys the yard from the top of the hay bale.', [g('bond', 65, 'Reach 65 bond'), g('days', 2, 'Care for 2 days')], 130)] },
    exotic: { title: 'Otterly Amazing', breed: 2, age: 0.4, name: 'Pebble', chapters: [
      Ch('Stranded Pup', 'A small-clawed otter pup was rescued from the illegal pet trade and brought to the wildlife park.', [g('feed', 2, 'Fish meals'), g('water', 1, 'Fresh water')]),
      Ch('Water Baby', 'Otters must swim every day to stay healthy and happy.', [g('special', 3, 'Pool time'), g('buy', 1, 'Buy enrichment')]),
      Ch('Pebble Juggling', 'Otters juggle stones — enrichment keeps clever minds busy.', [g('play', 3, 'Play')]),
      Ch('Riverbank Menu', 'A balanced diet of fish, eggs and more.', [g('cook', 1, 'Cook the riverbank platter'), g('vet', 1, 'Zoo vet check')]),
      Ch('Raft Together', 'Pebble joins the park\'s otter family, holding paws while they float.', [g('bond', 60, 'Reach 60 bond'), g('days', 2, 'Care for 2 days')], 160)] }
  });
})(window.PS);
