/* Hollow Paws v1.2 content: items, recipes, achievements, quests, species quirks, names, themes */
(function (HP) {
  const PRIMATES = ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur'];
  HP.PRIMATES = PRIMATES;

  Object.assign(HP.ITEMS, {
    // foods
    banabunch: { cat: 'food', name: 'Doom Banana Bunch', icon: '🍌', price: 7, diets: ['omni', 'herb', 'fruit', 'gran'], f: 30, w: 6, m: 12, desc: 'Black-spotted and irresistible to primates.' },
    termitecrunch: { cat: 'food', name: 'Termite Mound Crunch', icon: '🧱', price: 6, diets: ['insect', 'omni'], f: 34, m: 10, desc: 'Fish them out with a stick. Chimps adore it.' },
    honeycomb: { cat: 'food', name: 'Dripping Honeycomb', icon: '🍯', price: 9, diets: ['omni'], f: 30, m: 16, b: 2, desc: 'Bears, raccoons and primates will fight over it.' },
    fishbarrel: { cat: 'food', name: 'Salted Fish Barrel', icon: '🐟', price: 10, diets: ['carn', 'omni', 'fish'], f: 52, m: 8, desc: 'A whole barrel of unsalted-in-spirit fish. Bears love it.' },
    mouseplatter: { cat: 'food', name: 'Plucked Mouse Platter', icon: '🍽️', price: 9, diets: ['carn', 'prey'], f: 55, m: 7, desc: 'Fine dining for owls and foxes.' },
    leafbundle: { cat: 'food', name: 'Wild Leaf Bundle', icon: '🍃', price: 5, diets: ['herb', 'omni'], f: 34, w: 6, m: 5, h: 2, desc: 'Fresh browse for gorillas and sifakas.' },
    // toys
    vineswing: { cat: 'toy', name: 'Hanging Vine Swing', icon: '🪢', price: 22, m: 26, e: -10, b: 5, fits: ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur', 'squirrel', 'bat'], desc: 'Swing, screech, repeat.' },
    termitemound: { cat: 'toy', name: 'Hollow Termite Mound', icon: '🗿', price: 26, m: 28, e: -8, b: 6, fits: ['chimp', 'ape', 'monkey', 'lemur', 'raccoon'], desc: 'A puzzle: poke a twig in and hope.' },
    mirrorbig: { cat: 'toy', name: 'Cracked Funhouse Mirror', icon: '🪞', price: 24, m: 28, e: -4, b: 4, fits: ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur', 'owl'], desc: 'They recognise themselves. Mostly.' },
    leafpile: { cat: 'toy', name: 'Autumn Leaf Burrow', icon: '🍂', price: 14, m: 24, e: -4, b: 3, fits: ['hedgehog', 'skunk', 'fox', 'mouse', 'hamster'], desc: 'A rustling pile to snuffle through.' },
    perchstump: { cat: 'toy', name: 'Dead Oak Perch Stump', icon: '🪵', price: 18, m: 22, e: -2, b: 3, fits: ['owl', 'bird', 'bat'], desc: 'A proper roost for a silent hunter.' },
    foragelog: { cat: 'toy', name: 'Foraging Log of Treats', icon: '🪓', price: 20, m: 27, e: -7, b: 5, fits: ['bear', 'fox', 'skunk', 'hedgehog', 'raccoon', 'chimp', 'ape'], desc: 'Treats hidden in rotting wood.' },
    // care / habitat
    heatrock: { cat: 'habitat', name: 'Heated Moon Rock', icon: '🪨', price: 45, desc: 'Reptiles, arachnids, lemurs and squirrel monkeys fall ill 30% less often.' },
    sunlamp: { cat: 'habitat', name: 'Funeral Sun Lamp', icon: '🔆', price: 60, desc: 'Lemurs and monkeys sunbathe all night: +3 mood every hour for primates.' },
    hibernest: { cat: 'habitat', name: 'Hibernation Den', icon: '🛖', price: 70, desc: 'Bears, hedgehogs and skunks tire 20% slower.' },
    troopcharm: { cat: 'habitat', name: 'Troop Totem', icon: '🗽', price: 90, desc: 'Doubles the troop bonus for primates living together.' },
    owlbell: { cat: 'habitat', name: 'Silent Belfry Bell', icon: '🔔', price: 75, desc: 'Owls bring more gifts at night.' },
    ghostbrush: { cat: 'care', name: 'Ghost-Hair Grooming Glove', icon: '🧤', price: 16, reuse: 1, c: 40, m: 8, b: 4, desc: 'Reusable. Primates adore being groomed with it.' }
  });

  HP.RECIPES.push(
    { id: 'monkeybiz', name: 'Monkey Business Mash', diets: ['omni', 'herb', 'fruit'], for: 'Monkeys, lemurs, squirrel monkeys', ing: { banana: 1, apple: 1, sweetpotato: 1, kale: 1 },
      steps: ['Mash banana with cooked sweet potato.', 'Dice apple finely; remove all seeds.', 'Fold in chopped kale. Serve in a puzzle feeder.'], fx: { f: 66, w: 14, m: 28, h: 10, b: 10 } },
    { id: 'chimptea', name: 'Chimp Tea Party Platter', diets: ['omni'], for: 'Chimpanzees, bonobos, orangutans', ing: { chicken: 1, egg: 1, mango: 1, oats: 1 },
      steps: ['Poach chicken and an egg.', 'Slice mango into little sandwiches.', 'Serve with oat cakes. They will pour imaginary tea.'], fx: { f: 74, m: 30, h: 10, b: 11 } },
    { id: 'forestfruit', name: 'Forest Fruit Salad', diets: ['omni', 'herb', 'fruit'], for: 'Primates, fruit bats, possums', ing: { mango: 1, blueberries: 1, banana: 1, persimmon: 1 },
      steps: ['Peel and cube mango and persimmon.', 'Add banana and blueberries.', 'Chill and serve in a hollow log.'], fx: { f: 58, w: 20, m: 30, h: 8, b: 10 } },
    { id: 'termitecrumble', name: 'Termite Crumble', diets: ['insect', 'omni'], for: 'Aye-ayes, tarsiers, hedgehogs', ing: { mealworms: 1, cricketing: 1, egg: 1, calcium: 1 },
      steps: ['Crush mealworms with cooked egg.', 'Press onto a bark strip like a termite mound.', 'Dust with calcium and serve at dusk.'], fx: { f: 70, m: 26, h: 12, b: 9 } },
    { id: 'gorillagreens', name: 'Gorilla Greens Bowl', diets: ['herb', 'omni'], for: 'Gorillas, sifakas, deer', ing: { kale: 1, spinach: 1, dandelion: 1, carrot: 1 },
      steps: ['Wash a very large mound of greens.', 'Add dandelion and grated carrot.', 'A silverback needs about 18 kg a day, so serve generously.'], fx: { f: 72, w: 12, m: 22, h: 12, b: 9 } },
    { id: 'baobabbowl', name: 'Baobab Moon Bowl', diets: ['omni', 'herb', 'fruit'], for: 'Lemurs, sifakas', ing: { mango: 1, pumpkin: 1, oats: 1 },
      steps: ['Cook pumpkin until very soft.', 'Stir through mango chunks and oats.', 'Sprinkle with a pinch of moon dust (cinnamon-free).'], fx: { f: 60, m: 26, h: 10, b: 9 } },
    { id: 'foxpie', name: 'Fox Berry Pie', diets: ['omni', 'carn'], for: 'Foxes, skunks, dogs', ing: { chicken: 1, blueberries: 1, egg: 1, rice: 1 },
      steps: ['Cook chicken and rice.', 'Bind with a beaten egg and bake.', 'Top with a few blueberries.'], fx: { f: 68, m: 26, h: 10, b: 10 } },
    { id: 'salmonbear', name: 'Honey Salmon Bear Plate', diets: ['omni', 'carn'], for: 'Bears', ing: { salmon: 1, sweetpotato: 1, blueberries: 1, oats: 1 },
      steps: ['Bake salmon fully; remove every bone.', 'Add roasted sweet potato and oat porridge.', 'Top with blueberries. Bears need lots of food; make a big plate.'], fx: { f: 85, w: 10, m: 24, h: 12, b: 9 } },
    { id: 'hedgemuesli', name: 'Hedgehog Mealworm Muesli', diets: ['insect', 'omni'], for: 'Hedgehogs, moonrats, skunks', ing: { mealworms: 1, cricketing: 1, egg: 1, oats: 1 },
      steps: ['Scramble egg plain.', 'Mix with cooked oats and insects.', 'Serve in a shallow dish at dusk.'], fx: { f: 64, m: 24, h: 10, b: 9 } },
    { id: 'owlpate', name: 'Owl Pellet Pâté', diets: ['carn', 'prey', 'insect'], for: 'Owls, nightjars, hawks', ing: { preymouse: 1, chicken: 1, calcium: 1 },
      steps: ['Thaw prey mouse fully.', 'Blend with cooked chicken for moisture.', 'Add calcium; serve whole-ish for natural feeding.'], fx: { f: 76, m: 22, h: 12, b: 9 } }
  );

  HP.ACHIEVEMENTS.push(
    ['prim3', '🐒', 'Troop Leader', 'Own 3 primates at once.'], ['prim5', '🙈', 'Monkey Business', 'Own 5 primates at once.'], ['chimp', '🐵', 'Tea Party', 'Own a chimpanzee or bonobo.'],
    ['gorilla', '🦍', 'Gentle Giant', 'Own a gorilla.'], ['gibbon', '🎶', 'Dawn Chorus', 'Hear a gibbon sing at dawn.'], ['owl', '🦉', 'Who Goes There?', 'Receive a gift from an owl.'],
    ['skunk', '🦨', 'Eau de Crypt', 'Get sprayed by a skunk.'], ['sp15', '🧫', 'Cryptozoologist', 'Own pets of 15 different species at once.'], ['new10', '🔭', 'Frontier Keeper', 'Discover one creature from each of the 10 new species.'],
    ['quest10', '📜', 'Odd Jobs', 'Complete 10 daily quests.'], ['quest50', '📚', 'Contract Killer', 'Complete 50 daily quests.'], ['mlv5', '🏚️', 'Manor Master', 'Reach Manor level 5.'],
    ['best200', '📕', 'Grand Bestiary', 'Discover 200 creatures.'], ['mimic', '🪞', 'Monkey See, Monkey Do', 'Have a primate copy you.'], ['hard', '☠️', 'Hardcore', 'Survive 7 nights on Hardcore rules.']
  );

  /* species quirks: multipliers applied through HP.X.mods */
  HP.QUIRKS = {
    chimp: { desc: 'Crafty and bored easily: mood falls 25% faster, but bonds 30% faster.', mood: 1.25, bond: 1.3 },
    ape: { desc: 'Huge appetite: food falls 40% faster, but it is rarely ill.', food: 1.4, ill: 0.7 },
    monkey: { desc: 'Quick and messy: gets dirty 30% faster, plays 20% harder.', clean: 1.3, play: 1.2 },
    sqmonkey: { desc: 'Restless troop animals: burn energy 25% faster, sulk less.', energy: 1.25, mood: 0.85 },
    lemur: { desc: 'Moon-lovers: far happier between 8 PM and 5 AM.', night: 0.75 },
    fox: { desc: 'Cunning: finds extra buried treasure.', luck: 1.5 },
    skunk: { desc: 'Calm unless frightened: bites are rare, but a scare means spray.', aggr: 0.5 },
    hedgehog: { desc: 'Spiny and low-maintenance: gets thirsty 20% slower.', water: 0.8 },
    bear: { desc: 'Hungry giant: food falls 60% faster, but it is hardy.', food: 1.6, ill: 0.6 },
    owl: { desc: 'Nocturnal hunter: brings gifts at night; bonds slowly.', bond: 0.8, night: 0.8 }
  };

  /* daily quests */
  HP.QUESTS = [
    { id: 'feed', t: 'Feed pets {n} times', ev: 'fed', min: 2, max: 4, r: 15 }, { id: 'pet', t: 'Pet creatures {n} times', ev: 'pet', min: 3, max: 6, r: 12 },
    { id: 'play', t: 'Play with pets {n} times', ev: 'played', min: 2, max: 4, r: 14 }, { id: 'groom', t: 'Groom pets {n} times', ev: 'groomed', min: 1, max: 3, r: 14 },
    { id: 'cook', t: 'Cook {n} home-made meal(s)', ev: 'cooked', min: 1, max: 2, r: 30 }, { id: 'cure', t: 'Cure {n} sick pet(s)', ev: 'cured', min: 1, max: 1, r: 40 },
    { id: 'trick', t: 'Teach or perform {n} trick(s)', ev: 'trick', min: 1, max: 2, r: 20 }, { id: 'walk', t: 'Take {n} night walk(s)', ev: 'walk', min: 1, max: 1, r: 25 }
  ];

  /* species-themed names */
  HP.NAMES2 = {
    primate: ['Kong', 'Bubo', 'Gizmo', 'Jinx', 'Chatter', 'Mojo', 'Tamarind', 'Banshee', 'Bonzo', 'Ogre', 'Zaius', 'Pip', 'Cornelius', 'Mischief', 'Dusk'],
    fox: ['Reynard', 'Ember', 'Rusty', 'Kitsune', 'Vixen', 'Bramble', 'Tod', 'Sly', 'Ashfur', 'Cinder'], skunk: ['Pepé', 'Stripe', 'Reek', 'Vesper', 'Noir', 'Musk', 'Whiff'],
    hedgehog: ['Thistle', 'Prickle', 'Burr', 'Quill', 'Bristle', 'Needle', 'Sonic'], bear: ['Grizzle', 'Maw', 'Ursa', 'Bruin', 'Moloch', 'Hollow', 'Thunder'],
    owl: ['Hoot', 'Athena', 'Merlin', 'Minerva', 'Strix', 'Wick', 'Ghostwing'], any: HP.NAMES
  };
  HP.THEMES = {
    crimson: { name: 'Crimson (default)', blood: '#b3122a', blood2: '#ff3a4a' }, violet: { name: 'Nightshade', blood: '#5b1fa6', blood2: '#b07aff' },
    emerald: { name: 'Graveyard Green', blood: '#1a7a3c', blood2: '#5aff8c' }, amber: { name: 'Candle Amber', blood: '#a8650c', blood2: '#ffb347' }, ice: { name: 'Wraith Blue', blood: '#1b5d99', blood2: '#6fd0ff' }
  };
  HP.TIPS.push('Primates in a troop (2+ of the same species) stay happier. A Troop Totem doubles it.', 'Daily quests refresh every night. Finish all three for a bonus.',
    'Press Space to pause, and 1, 2 or 3 for normal, double and quadruple speed.', 'Owls and gibbons bring gifts at night and at dawn.', 'Skunks spray when frightened, so keep them calm.',
    'Use ⭐ to favourite pets: they sort first in your list.');
})(window.HP);
