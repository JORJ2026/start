// v3 expansion: 15 new animal types, 100 new kinds (primates first!).
// Primate variant options (prim): build, face, cap, hands, tail, plus feature flags (crest, mane, tufts, mustache, beard, cheekpads, sac, ruff, ring, brows, bigEyes, part)
(function () {
  const PS = window.PS;
  const V = (name, base, accent, pattern = 'solid', extra = {}) =>
    Object.assign({ name, base, accent, pattern, size: 1, coat: 's', ears: 'n', face: 'n', tail: 'n', diffMod: 0 }, extra);
  const P = (name, base, accent, prim, extra = {}) => V(name, base, accent, prim.pattern || 'belly', Object.assign({ prim }, extra));

  const NEW = {
    chimp: {
      name: 'Chimpanzee', plural: 'Chimpanzees', icon: '🐵', body: 'primate', difficulty: 5, scale: 0.78, price: 1500, habitat: 'land', wild: true, climber: true, group: 'primates',
      diet: ['primate', 'browse'], speed: 1.9, sound: 'Ooh-ooh-AH-AH!', life: 'Chimpanzees are endangered great apes who live in big families for 50+ years. Real chimps belong in the wild or accredited sanctuaries, never in homes.',
      wildMsg: 'has moved into a huge forest sanctuary with a family troop of chimps. You can visit any time',
      decay: { hunger: 1.2, thirst: 1.2, fun: 1.8, energy: 0.9, hygiene: 0.6, social: 1.8 },
      variants: [
        P('Central Chimpanzee', '#2a221e', '#3a302a', { build: 'chimp', face: '#c8a888', hands: '#3a2e28' }),
        P('Eastern Chimpanzee', '#2e2622', '#3e342e', { build: 'chimp', face: '#a88468', hands: '#3a2e28', beard: '#d8d0c8' }),
        P('Western Chimpanzee', '#262020', '#3a3230', { build: 'chimp', face: '#d8b898', hands: '#3a2e28', mask: '#5a4038' }),
        P('Nigeria-Cameroon Chimpanzee', '#302824', '#403630', { build: 'chimp', face: '#b08a70', hands: '#3a2e28' }, { diffMod: 0 }),
        P('Bonobo', '#1e1a18', '#2a2420', { build: 'chimp', face: '#3a2a24', hands: '#2a2220', part: true, lips: '#e89a98' }, { size: 0.9 })
      ]
    },
    monkey: {
      name: 'Small Monkey', plural: 'Small Monkeys', icon: '🐒', body: 'primate', difficulty: 5, scale: 0.46, price: 800, habitat: 'land', wild: true, climber: true, group: 'primates',
      diet: ['primate', 'insect'], speed: 2.6, sound: 'Eek-eek! *chitter*', life: 'Monkeys are wild, highly social and need a troop, trees and a very varied diet. They are kept by zoos and sanctuaries, not as house pets.',
      wildMsg: 'has joined a troop at a rainforest sanctuary, swinging free in the treetops. You can visit any time',
      decay: { hunger: 1.4, thirst: 1.3, fun: 1.8, energy: 1.1, hygiene: 0.6, social: 1.8 },
      variants: [
        P('Common Squirrel Monkey', '#9a9a78', '#f0b830', { build: 'monkey', face: '#f6f0e4', muzzle: '#2a2420', cap: '#5a5a48', limbs: '#f0b830', tail: 'long' }, { size: 0.75 }),
        P('Black-capped Squirrel Monkey', '#8a8a6a', '#f2c040', { build: 'monkey', face: '#f6f0e4', muzzle: '#2a2420', cap: '#1e1e1e', limbs: '#f2c040', tail: 'long' }, { size: 0.75 }),
        P('Central American Squirrel Monkey', '#c07a40', '#f0c060', { build: 'monkey', face: '#f6f0e4', muzzle: '#2a2420', cap: '#2a2420', limbs: '#e8a850', tail: 'long' }, { size: 0.72, diffMod: 0 }),
        P('White-faced Capuchin', '#1e1a18', '#f2e8d8', { build: 'monkey', face: '#f0c8b0', cap: '#1e1a18', ruff: '#f2e8d8', tail: 'curl' }),
        P('Tufted Capuchin', '#6a4a30', '#a8805a', { build: 'monkey', face: '#c8a080', cap: '#2a2018', horns: '#2a2018', tail: 'curl' }),
        P('Common Marmoset', '#8a8a80', '#f6f6f0', { build: 'marmoset', face: '#3a2e28', tufts: '#f6f6f0', tail: 'ring', ring: '#3a3a3a', pattern: 'grizzle', brows: '#f6f6f0' }, { size: 0.6 }),
        P('Pygmy Marmoset', '#8a7448', '#c8a870', { build: 'marmoset', face: '#4a3a2a', tail: 'ring', ring: '#4a3a28', pattern: 'grizzle', ruff: '#a08a5a' }, { size: 0.45, diffMod: 0 }),
        P('Cotton-top Tamarin', '#3a2e26', '#f6f2ea', { build: 'marmoset', face: '#1e1a18', crest: '#f6f2ea', limbs: '#f6f2ea', tail: 'long', tailCol: '#5a3a2a' }, { size: 0.62 }),
        P('Golden Lion Tamarin', '#e88a20', '#f0a840', { build: 'marmoset', face: '#3a2a24', mane: '#f0a030', tail: 'long' }, { size: 0.66 }),
        P('Emperor Tamarin', '#6a6058', '#d8b070', { build: 'marmoset', face: '#2a2420', mustache: '#f6f6f2', tail: 'long', tailCol: '#a85a28', hands: '#a85a28' }, { size: 0.62 }),
        P('Geoffroy\'s Spider Monkey', '#b8783a', '#2a2018', { build: 'spider', face: '#c8a080', limbs: '#2a2018', hands: '#1e1a18', cap: '#2a2018', tail: 'curl' }, { size: 1.3 }),
        P('Black Howler Monkey', '#1e1a18', '#2a2420', { build: 'monkey', face: '#1e1a18', beard: '#2a2420', tail: 'curl' }, { size: 1.3 }),
        P('Japanese Macaque', '#a89888', '#c8b8a8', { build: 'macaque', face: '#f08080', tail: 'short' }, { size: 1.2, coat: 'f' }),
        P('Night Monkey (Owl Monkey)', '#8a7a68', '#f0a860', { build: 'monkey', face: '#5a4a40', brows: '#f6f2ea', bigEyes: true, tail: 'long' }, { size: 0.75, nocturnal: true }),
        P('Vervet Monkey', '#9a9a80', '#f0ece0', { build: 'macaque', face: '#1e1a18', brows: '#f6f2ea', hands: '#1e1a18', tail: 'long' }, { size: 1.1 }),
        P('Rhesus Macaque', '#a8885a', '#c8a878', { build: 'macaque', face: '#f0a8a0', tail: 'short' }, { size: 1.15 })
      ]
    },
    ape: {
      name: 'Great & Lesser Ape', plural: 'Apes', icon: '🦍', body: 'primate', difficulty: 5, scale: 0.85, price: 2000, habitat: 'land', wild: true, climber: true, group: 'primates',
      diet: ['primate', 'browse'], speed: 1.6, sound: '*chest thump* / *whooping song*', life: 'Gorillas, orangutans and gibbons are endangered. They need forests, families and protection — sanctuaries and the wild are their only true homes.',
      wildMsg: 'has been welcomed into a protected forest reserve with others of its kind. You can visit any time',
      decay: { hunger: 1.2, thirst: 1.1, fun: 1.6, energy: 0.8, hygiene: 0.5, social: 1.6 },
      variants: [
        P('Western Lowland Gorilla', '#2a2a2e', '#8a8a90', { build: 'gorilla', face: '#1e1e22', hands: '#1e1e22', cap: '#7a4a30', saddle: '#9a9aa0' }, { size: 1.45 }),
        P('Mountain Gorilla', '#1e1e20', '#3a3a3c', { build: 'gorilla', face: '#1a1a1c', hands: '#1a1a1c' }, { size: 1.5, coat: 'l' }),
        P('Bornean Orangutan', '#a8481e', '#c86a30', { build: 'orang', face: '#6a5a50', hands: '#6a5a50', cheekpads: true, beard: '#a8481e' }, { size: 1.2, coat: 'l' }),
        P('Sumatran Orangutan', '#c8702e', '#e0904a', { build: 'orang', face: '#7a6a58', hands: '#7a6a58', beard: '#e8a060' }, { size: 1.1, coat: 'l' }),
        P('Tapanuli Orangutan', '#b85a28', '#d07a3a', { build: 'orang', face: '#6a5848', hands: '#6a5848', beard: '#c86a30' }, { size: 1.1, coat: 'l', diffMod: 0 }),
        P('Lar Gibbon', '#d8c090', '#ffffff', { build: 'gibbon', face: '#1e1a18', hands: '#ffffff', ringFace: '#ffffff' }, { size: 0.7 }),
        P('Siamang', '#1e1e20', '#2a2a2c', { build: 'gibbon', face: '#1e1a18', hands: '#1e1e20', sac: '#9a7a70' }, { size: 0.85 }),
        P('Northern White-cheeked Gibbon', '#1e1e20', '#f6f4ee', { build: 'gibbon', face: '#1e1a18', hands: '#1e1e20', cheeks: '#f6f4ee' }, { size: 0.72 }),
        P('Western Hoolock Gibbon', '#2a2220', '#f6f4ee', { build: 'gibbon', face: '#2a2220', hands: '#2a2220', brows: '#f6f4ee' }, { size: 0.72 }),
        P('Agile Gibbon (Golden)', '#c8a060', '#f0e0c0', { build: 'gibbon', face: '#3a2a24', hands: '#a8804a', brows: '#f6f0e0' }, { size: 0.7 })
      ]
    },
    lemur: {
      name: 'Lemur & Loris', plural: 'Lemurs & Lorises', icon: '🙉', body: 'primate', difficulty: 5, scale: 0.5, price: 900, habitat: 'land', wild: true, climber: true, group: 'primates',
      diet: ['primate', 'insect'], speed: 2.2, sound: '*purring grunt* / *meow-like call*', life: 'Lemurs live only in Madagascar and most are endangered. Lorises are venomous and suffer badly in the pet trade. Admire them in sanctuaries and the wild!',
      wildMsg: 'has been rehomed to a forest sanctuary run by primate experts. You can visit any time',
      decay: { hunger: 1.3, thirst: 1.2, fun: 1.5, energy: 1, hygiene: 0.5, social: 1.4 },
      variants: [
        P('Ring-tailed Lemur', '#9a9a9a', '#ffffff', { build: 'lemur', face: '#ffffff', muzzle: '#1e1e1e', mask: '#1e1e1e', tail: 'ring', ring: '#1e1e1e', tailCol: '#ffffff', eye: '#ffa020' }),
        P('Black-and-white Ruffed Lemur', '#ffffff', '#1e1e1e', { build: 'lemur', face: '#1e1e1e', ruff: '#ffffff', tail: 'bushy', tailCol: '#1e1e1e', limbs: '#1e1e1e', pattern: 'patch', eye: '#f0c030' }, { size: 1.15 }),
        P('Red Ruffed Lemur', '#b8302a', '#1e1e1e', { build: 'lemur', face: '#1e1e1e', ruff: '#f6e8d8', tail: 'bushy', tailCol: '#1e1e1e', limbs: '#1e1e1e', eye: '#f0c030' }, { size: 1.15 }),
        P('Coquerel\'s Sifaka', '#f6f4ee', '#8a3a2a', { build: 'lemur', face: '#1e1e1e', limbs: '#8a3a2a', tail: 'long', tailCol: '#f6f4ee', eye: '#f0b020' }, { size: 1.1 }),
        P('Gray Mouse Lemur', '#9a8a78', '#f0ece0', { build: 'tiny', face: '#c8b8a0', bigEyes: true, tail: 'long', eye: '#3a2010' }, { size: 0.45, nocturnal: true }),
        P('Aye-aye', '#3a3430', '#8a8078', { build: 'lemur', face: '#8a8078', bigEyes: true, bigEars: true, tail: 'bushy', eye: '#e0a020', pattern: 'grizzle' }, { size: 0.9, nocturnal: true }),
        P('Slow Loris', '#c8a888', '#7a4a30', { build: 'tiny', face: '#f0e0d0', mask: '#7a4a30', bigEyes: true, tail: 'none', eye: '#a85a1a' }, { size: 0.7, nocturnal: true, slow: true }),
        P('Senegal Bushbaby', '#a8988a', '#e8e0d0', { build: 'tiny', face: '#d8ccc0', bigEyes: true, bigEars: true, tail: 'bushy', eye: '#e08a1a' }, { size: 0.6, nocturnal: true }),
        P('Philippine Tarsier', '#9a8068', '#c8b098', { build: 'tiny', face: '#b8a088', bigEyes: 2, bigEars: true, tail: 'thin', eye: '#c88a2a' }, { size: 0.4, nocturnal: true })
      ]
    },
    rabbit: {
      name: 'Rabbit', plural: 'Rabbits', icon: '🐰', body: 'rodent', difficulty: 2, scale: 0.42, price: 90, habitat: 'land', group: 'small', hopper: true,
      diet: ['herbivore_small', 'greens', 'rabbit'], speed: 2.4, sound: '*happy tooth purr*', life: 'Rabbits need 80% hay, daily greens, lots of space and a bonded friend. They live 8–12 years!',
      decay: { hunger: 1.1, thirst: 1.1, fun: 1.2, energy: 0.9, hygiene: 0.5, social: 1.2 },
      variants: [
        V('Holland Lop', '#c8925a', '#f6ead8', 'belly', { ears: 'lop', tail: 'puff', size: 0.85 }), V('Netherland Dwarf', '#5a5a5e', '#d8d8dc', 'belly', { ears: 'short', tail: 'puff', size: 0.6, diffMod: 1 }),
        V('Lionhead', '#f0e0c8', '#ffffff', 'belly', { ears: 'short', tail: 'puff', coat: 'mane', size: 0.75 }), V('Flemish Giant', '#7a7a78', '#c8c8c4', 'belly', { ears: 'long', tail: 'puff', size: 1.6, diffMod: 1 }),
        V('Mini Rex', '#5a3a2a', '#7a5a48', 'solid', { ears: 'long', tail: 'puff', coat: 'velvet', size: 0.8 }), V('English Angora', '#ffffff', '#f4ece4', 'solid', { ears: 'long', tail: 'puff', coat: 'f', size: 0.95, diffMod: 2 }),
        V('Dutch', '#1e1e1e', '#ffffff', 'dutch', { ears: 'long', tail: 'puff', size: 0.85, diffMod: -1 }), V('Mini Lop', '#e8a050', '#ffffff', 'patch', { ears: 'lop', tail: 'puff', size: 0.85 }),
        V('Harlequin', '#e8a040', '#1e1e1e', 'harlequin', { ears: 'long', tail: 'puff' }), V('Californian', '#ffffff', '#2a2a2a', 'point', { ears: 'long', tail: 'puff', size: 1.15 })
      ]
    },
    guineapig: {
      name: 'Guinea Pig', plural: 'Guinea Pigs', icon: '🐹', body: 'rodent', difficulty: 2, scale: 0.34, price: 60, habitat: 'land', group: 'small',
      diet: ['herbivore_small', 'greens', 'cavy'], speed: 1.9, sound: 'Wheek wheek!', life: 'Guinea pigs can\'t make their own vitamin C — they need fresh veggies and fortified pellets daily, plus a buddy.',
      decay: { hunger: 1.2, thirst: 1.1, fun: 1.1, energy: 0.9, hygiene: 0.6, social: 1.4 },
      variants: [
        V('American Guinea Pig', '#c8803a', '#ffffff', 'patch', { tail: 'none' }), V('Abyssinian', '#8a5a30', '#f0e0c8', 'patch', { tail: 'none', coat: 'w' }),
        V('Peruvian', '#f0d8b0', '#8a6040', 'patch', { tail: 'none', coat: 'l', diffMod: 2 }), V('Teddy', '#a07050', '#e8d0b0', 'solid', { tail: 'none', coat: 'c' }),
        V('Skinny Pig', '#e8b8a8', '#a87868', 'patch', { tail: 'none', coat: 'h', diffMod: 1 }), V('Silkie (Sheltie)', '#e8c898', '#ffffff', 'patch', { tail: 'none', coat: 'l', diffMod: 1 }),
        V('Texel', '#d8b080', '#f6ecd8', 'solid', { tail: 'none', coat: 'c', diffMod: 2 })
      ]
    },
    hedgehog: {
      name: 'Hedgehog', plural: 'Hedgehogs', icon: '🦔', body: 'rodent', difficulty: 3, scale: 0.32, price: 200, habitat: 'land', group: 'small',
      diet: ['insectivore', 'insect'], speed: 1.6, sound: '*huff huff* *snuffle*', life: 'African pygmy hedgehogs are nocturnal insect-eaters that need warmth (24–27°C) and a big solid wheel.',
      decay: { hunger: 1.1, thirst: 1, fun: 1.1, energy: 1, hygiene: 0.5, social: 0.5 },
      variants: [V('Salt & Pepper Hedgehog', '#e8dcc8', '#5a4a3e', 'belly', { tail: 'none' }), V('Albino Hedgehog', '#fbf8f2', '#f2e6dc', 'belly', { tail: 'none', diffMod: 1 }),
        V('Cinnamon Hedgehog', '#e8d0b0', '#b8804a', 'belly', { tail: 'none' }), V('Chocolate Chip Hedgehog', '#e0d0bc', '#4a3020', 'belly', { tail: 'none' })]
    },
    fox: {
      name: 'Fox', plural: 'Foxes', icon: '🦊', body: 'quad', difficulty: 4, scale: 0.55, price: 700, habitat: 'land', wild: true, group: 'wild',
      diet: ['dog', 'omnivore', 'canid'], speed: 2.4, sound: '*yip-yip* *scream*', life: 'Foxes are wild canids — smelly, nocturnal-ish diggers. Injured foxes go to wildlife rehabbers.',
      decay: { hunger: 1.2, thirst: 1.1, fun: 1.5, energy: 1, hygiene: 0.5, social: 0.9 },
      variants: [V('Red Fox', '#d8682a', '#ffffff', 'fox', { stock: '#2a1e18' }), V('Arctic Fox (Winter)', '#f8f6f2', '#ffffff', 'fox', { coat: 'f', ears: 'small', size: 0.85 }),
        V('Fennec Fox', '#f0d0a0', '#fff6e8', 'fox', { ears: 'huge', size: 0.55, diffMod: 0 }), V('Silver Fox', '#2a2a2e', '#d8d8dc', 'fox', { stock: '#1e1e20', grizzle: true }),
        V('Gray Fox', '#8a8a88', '#f0ece4', 'fox', { side: '#c8783a', stock: '#3a3a38' })]
    },
    turtle: {
      name: 'Turtle & Tortoise', plural: 'Turtles & Tortoises', icon: '🐢', body: 'turtle', difficulty: 3, scale: 0.45, price: 150, habitat: 'land', envTest: true, group: 'reptile',
      diet: ['turtle', 'greens'], speed: 0.55, sound: '*slow munching*', life: 'Turtles and tortoises can live 40–100 years and need UVB lighting, heat and calcium. Aquatic species need big filtered tanks.',
      decay: { hunger: 0.6, thirst: 0.8, fun: 0.6, energy: 0.5, hygiene: 0.6, social: 0.3 },
      statLabels: { fun: 'Enrich' },
      variants: [V('Red-eared Slider', '#4a7a3a', '#f0d84a', 'scute', { cheek: '#e8302a', shell: '#3a5a2a', size: 0.9 }), V('Eastern Box Turtle', '#5a3a20', '#f0a020', 'scute', { shell: '#4a2e18', dome: 1.5, size: 0.8 }),
        V('Russian Tortoise', '#a8885a', '#5a4028', 'scute', { shell: '#8a6a40', size: 0.85, diffMod: -1 }), V('Sulcata Tortoise', '#d8b880', '#b0905a', 'scute', { shell: '#c8a670', size: 1.7, diffMod: 2 }),
        V('Painted Turtle', '#3a4a30', '#f0c030', 'scute', { cheek: '#f0c030', shell: '#2a3a28', rim: '#e8402a', size: 0.8 }), V('Hermann\'s Tortoise', '#c8a050', '#2a2018', 'scute', { shell: '#d8b050', dome: 1.3, size: 0.85 })]
    },
    lizard: {
      name: 'Lizard', plural: 'Lizards', icon: '🦎', body: 'lizard', difficulty: 3, scale: 0.45, price: 180, habitat: 'land', envTest: true, group: 'reptile',
      diet: ['reptile', 'insect', 'greens'], speed: 1.6, sound: '*head bob*', life: 'Lizards need a heat gradient, UVB light and calcium-dusted food. Each species has very different needs — research first!',
      decay: { hunger: 0.8, thirst: 0.9, fun: 0.7, energy: 0.6, hygiene: 0.6, social: 0.4 },
      statLabels: { fun: 'Enrich' },
      variants: [V('Bearded Dragon', '#d8a860', '#a86a30', 'spot', { beard: true, diffMod: -1 }), V('Leopard Gecko', '#f0d050', '#2a2420', 'spot', { gecko: true, fatTail: true, size: 0.65, diffMod: -1, nocturnal: true }),
        V('Crested Gecko', '#c8783a', '#f0c070', 'solid', { gecko: true, lashes: true, size: 0.6, nocturnal: true }), V('Green Iguana', '#5ab84a', '#3a7a30', 'stripes', { crest: true, dewlap: true, size: 1.5, diffMod: 2 }),
        V('Blue-tongued Skink', '#a89070', '#5a4030', 'stripes', { skink: true, blueTongue: true, size: 1.1 }), V('Veiled Chameleon', '#5ac84a', '#f0d040', 'stripes', { chameleon: true, diffMod: 2 })]
    },
    frog: {
      name: 'Frog', plural: 'Frogs', icon: '🐸', body: 'frog', difficulty: 2, scale: 0.28, price: 60, habitat: 'land', envTest: true, group: 'reptile', hopper: true,
      diet: ['amphibian', 'insect'], speed: 1.8, sound: 'Ribbit! *croak*', life: 'Frogs absorb everything through their skin: dechlorinated water, no soaps or lotions, and gentle handling only.',
      decay: { hunger: 0.9, thirst: 1.2, fun: 0.6, energy: 0.6, hygiene: 0.8, social: 0.3 },
      variants: [V('Pacman Frog', '#7ab84a', '#8a5a30', 'spot', { bigMouth: true, size: 1.2, diffMod: -1 }), V('White\'s Tree Frog', '#7ac8a8', '#f6f2e8', 'belly', { brow: true, size: 1.1, diffMod: -1, nocturnal: true }),
        V('Red-eyed Tree Frog', '#4ad83a', '#2a6ae8', 'belly', { eye: '#e8302a', feet: '#ff8a20', size: 0.8, diffMod: 1, nocturnal: true }), V('Tomato Frog', '#e85a2a', '#f8c8a0', 'belly', { size: 1.1 }),
        V('Blue Poison Dart Frog (captive-bred)', '#2a6ae8', '#1e1e2a', 'spot', { size: 0.55, diffMod: 1 })]
    },
    axolotl: {
      name: 'Axolotl', plural: 'Axolotls', icon: '🫧', body: 'lizard', difficulty: 3, scale: 0.38, price: 80, habitat: 'water', envTest: true, group: 'water',
      diet: ['axolotl', 'fish'], speed: 1, sound: '*silent smile*', life: 'Axolotls are critically endangered in the wild. In tanks they need cool water (16–18°C), no gravel and a good filter.',
      decay: { hunger: 0.7, thirst: 0, fun: 0.5, energy: 0.4, hygiene: 1.1, social: 0.3 },
      statLabels: { hygiene: 'Water' },
      variants: [V('Wild-type Axolotl', '#4a5a3a', '#8a9a6a', 'spot', { axolotl: '#8a4a5a' }), V('Leucistic Axolotl', '#fbe8ec', '#ffffff', 'solid', { axolotl: '#ff6a8a' }),
        V('Golden Albino Axolotl', '#f8d888', '#fff0c8', 'solid', { axolotl: '#ffb0a0', diffMod: 1 }), V('Melanoid Axolotl', '#2a2a30', '#3a3a44', 'solid', { axolotl: '#5a3a5a' }),
        V('Copper Axolotl', '#c8906a', '#a86a4a', 'spot', { axolotl: '#e8806a' })]
    },
    pony: {
      name: 'Pony & Mini Horse', plural: 'Ponies', icon: '🐴', body: 'deer', difficulty: 4, scale: 0.8, price: 1200, habitat: 'land', group: 'farm',
      diet: ['equine', 'browser'], speed: 2.4, sound: '*whinny* Neeeigh!', life: 'Ponies are grazing herd animals: lots of hay, a field, a friend, hoof trims every 6–8 weeks — and no overfeeding of sweet treats!',
      decay: { hunger: 1.2, thirst: 1.3, fun: 1.1, energy: 0.8, hygiene: 0.7, social: 1.3 },
      variants: [V('Shetland Pony', '#5a3a28', '#2a1e18', 'deer', { pony: true, mane: '#2a1e18', size: 0.85, coat: 'f' }), V('Falabella', '#2a2a2e', '#f6f4ee', 'patch', { pony: true, mane: '#1e1e1e', size: 0.7 }),
        V('Welsh Pony', '#f0ece4', '#c8c0b0', 'solid', { pony: true, mane: '#f6f4ee', size: 1.0 }), V('Connemara Pony', '#9a9aa0', '#5a5a60', 'grizzle', { pony: true, mane: '#e8e8ec', size: 1.1 }),
        V('Palomino Miniature Horse', '#e8c070', '#fff6e0', 'solid', { pony: true, mane: '#fff6e0', blaze: true, size: 0.78 })]
    },
    pig: {
      name: 'Mini Pig', plural: 'Mini Pigs', icon: '🐷', body: 'quad', difficulty: 3, scale: 0.6, price: 500, habitat: 'land', group: 'farm',
      diet: ['pig', 'greens'], speed: 1.6, sound: 'Oink oink! *happy grunts*', life: '"Mini" pigs still grow to 30–70 kg! They are clever, need rooting space, company and a careful low-sugar diet.',
      decay: { hunger: 1.4, thirst: 1.2, fun: 1.3, energy: 0.8, hygiene: 0.6, social: 1.3 },
      variants: [V('Kunekune', '#d8a070', '#5a3a28', 'patch', { pig: true, wattles: true, ears: 'semi' }), V('Juliana', '#f0d8c8', '#2a2420', 'spot', { pig: true, ears: 'pointy', size: 0.85 }),
        V('Vietnamese Pot-bellied', '#2a2a2e', '#3a3a3e', 'solid', { pig: true, ears: 'pointy', belly: true, size: 1.1 }), V('Pink Mini Pig', '#f8c0b8', '#f0a8a0', 'solid', { pig: true, ears: 'floppy', size: 0.95 })]
    },
    otter: {
      name: 'Otter', plural: 'Otters', icon: '🦦', body: 'weasel', difficulty: 5, scale: 0.55, price: 1100, habitat: 'land', wild: true, group: 'wild',
      diet: ['otter', 'fish_eater'], speed: 2.2, sound: '*squeaky chirps*', life: 'Otters need huge clean water areas, a family group and tons of fresh fish. The "pet otter" trade is harming wild populations.',
      wildMsg: 'has been released back into a clean, protected river with its new family. You can visit any time',
      decay: { hunger: 1.6, thirst: 1.2, fun: 1.6, energy: 1, hygiene: 0.9, social: 1.5 },
      variants: [V('Asian Small-clawed Otter', '#6a4a30', '#e8d8c0', 'belly', { otter: true, size: 0.8 }), V('North American River Otter', '#5a3a24', '#c8a888', 'belly', { otter: true, size: 1.1 }),
        V('Sea Otter', '#4a3424', '#e0d4c4', 'solid', { otter: true, sea: true, size: 1.3, diffMod: 0 })]
    }
  };
  Object.assign(PS.SPECIES, NEW);

  // existing species: groups + flags
  const set = (ids, k, v) => ids.forEach(id => { if (PS.SPECIES[id]) PS.SPECIES[id][k] = v; });
  set(['cat', 'dog'], 'group', 'catdog');
  set(['mouse', 'rat', 'hamster', 'chinchilla'], 'group', 'small');
  set(['raccoon', 'weasel', 'possum', 'deer', 'squirrel'], 'group', 'wild');
  set(['bird'], 'group', 'air'); set(['fish'], 'group', 'water'); set(['snake'], 'group', 'reptile');
  set(['raccoon', 'possum', 'deer', 'squirrel'], 'wild', true);
  set(['snake'], 'envTest', true); set(['squirrel'], 'climber', true);

  PS.SPECIES_GROUPS = [
    { id: 'catdog', name: 'Cats & Dogs', icon: '🐾' }, { id: 'primates', name: 'Primates', icon: '🐒', isNew: true },
    { id: 'small', name: 'Small Pets', icon: '🐹' }, { id: 'farm', name: 'Farm Friends', icon: '🐷', isNew: true },
    { id: 'reptile', name: 'Reptiles & Amphibians', icon: '🦎' }, { id: 'air', name: 'Birds', icon: '🐦' },
    { id: 'water', name: 'Water Pets', icon: '🐠' }, { id: 'wild', name: 'Wildlife Rescue', icon: '🌲' }
  ];
  // order the species list by group so menus read nicely
  PS.SPECIES_ORDER = PS.SPECIES_GROUPS.flatMap(g => Object.keys(PS.SPECIES).filter(id => PS.SPECIES[id].group === g.id));
  PS.NEW_SPECIES = Object.keys(NEW);
  PS.VARIANT_TOTAL = Object.values(PS.SPECIES).reduce((a, s) => a + s.variants.length, 0);
})();
