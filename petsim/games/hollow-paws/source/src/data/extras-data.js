/* Hollow Paws — v1.1 content: new items, recipes, traits, achievements, events, facts, upgrades */
(function (HP) {
  Object.assign(HP.ITEMS, {
    // new foods
    grubs: { cat: 'food', name: 'Grave Grubs', icon: '🐛', price: 4, diets: ['insect', 'omni', 'gran'], f: 32, m: 7, desc: 'Fat white larvae dug fresh from the cemetery.' },
    eel: { cat: 'food', name: 'Smoked Eel Strips', icon: '🍢', price: 8, diets: ['fish', 'carn'], f: 44, m: 8, desc: 'Unsalted, smoked over grave-moss.' },
    mandrake: { cat: 'food', name: 'Mandrake Root Mash', icon: '🥔', price: 5, diets: ['herb', 'omni'], f: 36, m: 4, h: 3, desc: 'It screamed once. Then it was mash.' },
    moonjam: { cat: 'food', name: 'Moonberry Jam', icon: '🫙', price: 6, diets: ['fruit', 'gran', 'omni'], f: 24, w: 8, m: 12, desc: 'Sticky, sweet and faintly glowing.' },
    marrow: { cat: 'food', name: 'Bone Marrow Broth', icon: '🥣', price: 7, diets: ['carn', 'omni', 'prey'], f: 28, w: 30, m: 6, h: 4, desc: 'Hydrating and rich.' },
    // new ingredients
    persimmon: { cat: 'ingredient', name: 'Persimmon', icon: '🟠', price: 3 },
    moths: { cat: 'ingredient', name: 'Feeder Moths', icon: '🦋', price: 3 },
    // new toys
    yarn: { cat: 'toy', name: 'Haunted Yarn Ball', icon: '🧶', price: 12, m: 22, e: -9, b: 4, fits: ['cat', 'weasel', 'raccoon'], desc: 'Unravels itself at night.' },
    rope: { cat: 'toy', name: 'Coffin Chew Rope', icon: '🪢', price: 14, m: 22, e: -12, b: 5, fits: ['dog', 'wolf', 'hyena'], desc: 'Tug-of-war with something strong.' },
    mothlure: { cat: 'toy', name: 'Moth Lure Lantern', icon: '🏮', price: 16, m: 24, e: -6, b: 3, fits: ['bat', 'tarantula', 'scorpion', 'bird', 'mouse'], desc: 'Draws fluttering prey to hunt.' },
    digbox: { cat: 'toy', name: 'Grave-Dirt Dig Box', icon: '⚱️', price: 18, m: 24, e: -8, b: 3, fits: ['raccoon', 'squirrel', 'hamster', 'rat', 'mouse', 'possum', 'weasel', 'chinchilla', 'dog'], desc: 'Bury things. Dig them up. Repeat.' },
    // new meds
    herbs: { cat: 'med', name: 'Calming Herbs', icon: '🌿', price: 14, m: 6, desc: 'Lavender & valerian. Far fewer bites for one night.' },
    antivenom: { cat: 'med', name: 'Antivenom Vial', icon: '💉', price: 40, desc: 'Keep one handy: venomous bites cost nothing while you own it (single use).' },
    draught: { cat: 'med', name: 'Sleep Draught', icon: '🧉', price: 9, desc: 'Puts your pet straight to sleep (+20 energy).' },
    // new accessories
    acc_cape: { cat: 'acc', name: 'Vampire Cape', icon: '🧛', price: 40, acc: 'cape', desc: 'Black outside, blood-red inside.' },
    acc_horns: { cat: 'acc', name: 'Devil Horns', icon: '😈', price: 32, acc: 'horns', desc: 'Curved and polished.' },
    acc_halo: { cat: 'acc', name: 'Ghostly Halo', icon: '😇', price: 38, acc: 'halo', desc: 'Floats above the head. Glows faintly.' },
    // new habitat items
    autofeeder: { cat: 'habitat', name: 'Clockwork Auto-Feeder', icon: '⚙️', price: 120, desc: 'Feeds any pet below 30 hunger from your food stock (suitable food only).' },
    autowater: { cat: 'habitat', name: 'Gargoyle Fountain', icon: '⛲', price: 80, desc: 'Keeps every pet’s thirst topped up automatically.' }
  });
  HP.RECIPES.push(
    { id: 'wolfstew', name: 'Wolfsbane-Free Wolf Stew', diets: ['carn'], for: 'Wolves, hyenas, dogs', ing: { beefheart: 1, chicken: 1, broth: 1, pumpkin: 1 },
      steps: ['Simmer beef heart and chicken in onion-free broth.', 'Stir in pumpkin purée for fibre.', 'Absolutely no wolfsbane. Cool and serve.'], fx: { f: 80, w: 15, m: 24, h: 12, b: 9 } },
    { id: 'silksouffle', name: 'Spider-Silk Soufflé', diets: ['insect'], for: 'Tarantulas, scorpions', ing: { cricketing: 1, mealworms: 1, calcium: 1 },
      steps: ['Gut-load crickets with greens.', 'Offer mealworms alongside (head crushed for safety).', 'Dust lightly with calcium.'], fx: { f: 72, m: 22, h: 12, b: 7 } },
    { id: 'mothmedley', name: 'Midnight Moth Medley', diets: ['insect'], for: 'Insect bats, nightjars, grasshopper mice', ing: { moths: 1, mealworms: 1, cricketing: 1 },
      steps: ['Chill moths and crickets so they are easy to catch.', 'Mix with mealworms in a shallow dish.', 'Serve at dusk when the hunt instinct peaks.'], fx: { f: 70, m: 26, h: 10, b: 8 } },
    { id: 'goulash', name: 'Ghoul’s Goulash', diets: ['omni'], for: 'Raccoons, dogs, rats, possums', ing: { turkey: 1, sweetpotato: 1, peas: 1, egg: 1 },
      steps: ['Brown turkey with no seasoning.', 'Add diced sweet potato and peas; simmer soft.', 'Stir in a cooked egg. Serve warm, never hot.'], fx: { f: 72, m: 24, h: 10, b: 9 } },
    { id: 'pudding', name: 'Crypt Persimmon Pudding', diets: ['omni', 'fruit', 'herb'], for: 'Possums, fruit bats, deer', ing: { persimmon: 1, pumpkin: 1, banana: 1 },
      steps: ['Peel and seed the persimmon.', 'Mash with pumpkin purée and banana.', 'Chill until set; opossums go wild for it.'], fx: { f: 62, w: 15, m: 30, h: 8, b: 10 } },
    { id: 'seedbars', name: 'Seed Séance Bars', diets: ['gran'], for: 'Squirrels, cockatoos, hamsters', ing: { sunflower: 1, millet: 1, oats: 1, apple: 1 },
      steps: ['Grate apple into oats.', 'Fold in sunflower seeds and millet.', 'Press into bars and bake low until firm.'], fx: { f: 64, m: 26, h: 8, b: 9 } }
  );

  HP.TRAITS = {
    glutton: { name: 'Glutton', icon: '🍖', desc: 'Gets hungry 30% faster.', food: 1.3 },
    lazy: { name: 'Lazy', icon: '🦥', desc: 'Tires 30% slower but enjoys play less.', energy: 0.7, play: 0.7 },
    restless: { name: 'Restless', icon: '⚡', desc: 'Burns energy 30% faster, sulks less.', energy: 1.3, mood: 0.85 },
    clingy: { name: 'Clingy', icon: '🫂', desc: 'Bonds 40% faster but gets lonely quickly.', bond: 1.4, mood: 1.2 },
    aloof: { name: 'Aloof', icon: '🧊', desc: 'Bonds slowly, rarely sulks.', bond: 0.7, mood: 0.8 },
    tidy: { name: 'Clean Freak', icon: '✨', desc: 'Stays clean 40% longer.', clean: 0.6 },
    messy: { name: 'Messy', icon: '🪳', desc: 'Gets dirty 40% faster.', clean: 1.4 },
    hardy: { name: 'Hardy', icon: '🛡️', desc: 'Half as likely to fall ill.', ill: 0.5 },
    sickly: { name: 'Sickly', icon: '🤧', desc: 'Falls ill 80% more often.', ill: 1.8 },
    grumpy: { name: 'Grumpy', icon: '💢', desc: 'Bites more often.', aggr: 1.6 },
    sweet: { name: 'Sweet', icon: '🍬', desc: 'Rarely bites.', aggr: 0.4 },
    picky: { name: 'Picky', icon: '🧐', desc: 'Loves its favourite twice as much; hates wrong food twice as much.', picky: 2 },
    lucky: { name: 'Lucky', icon: '🍀', desc: 'Finds more buried treasure and gifts.', luck: 2 },
    owl: { name: 'Night Owl', icon: '🦉', desc: 'Most lively between midnight and 4 AM.', energy: 0.85 }
  };

  HP.ACHIEVEMENTS = [
    ['first', '🐾', 'First Familiar', 'Adopt your first creature.'], ['five', '🏚️', 'Menagerie', 'Own 5 pets at once.'], ['ten', '🏰', 'Manor Full of Eyes', 'Own 10 pets at once.'],
    ['sp5', '🧬', 'Curious Collector', 'Own pets of 5 different species at once.'], ['sp10', '🧪', 'Mad Naturalist', 'Own pets of 10 different species at once.'],
    ['fed50', '🍖', 'Feeding Frenzy', 'Feed pets 50 times.'], ['cook1', '🍳', 'Kitchen Witch', 'Cook your first home-made meal.'], ['cook25', '🧑‍🍳', 'Cauldron Master', 'Cook 25 meals.'],
    ['pet100', '✋', 'Gentle Hands', 'Pet creatures 100 times.'], ['cure', '🩺', 'House Call', 'Cure a pet at the vet.'], ['revive', '👻', 'Back From the Veil', 'Revive a ghost.'],
    ['blood', '🩸', 'Survived the Red Night', 'See a Blood Moon through to dawn.'], ['bond100', '🖤', 'Bound for Eternity', 'Reach 100 bond with a pet.'], ['lvl10', '⭐', 'Seasoned Keeper', 'Raise a pet to level 10.'],
    ['lvl20', '🌟', 'Legendary Beast', 'Raise a pet to level 20.'], ['story1', '📖', 'Once Upon a Night', 'Complete a story.'], ['story5', '📚', 'Teller of Tales', 'Complete 5 different stories.'],
    ['vet10', '💉', 'Night-Shift Vet', 'Treat 10 patients in Vet Mode.'], ['vet50', '🏥', 'Doctor of the Damned', 'Treat 50 patients in Vet Mode.'], ['rep90', '🏅', 'Legendary Clinic', 'Reach 90 reputation.'],
    ['rich', '💰', 'Grave Robber Riches', 'Earn $5,000 in total.'], ['bitten', '🩹', 'Chew Toy', 'Get bitten 10 times.'], ['venom', '☠️', 'Living Dangerously', 'Own a venomous creature.'],
    ['skull5', '💀', 'Five-Skull Keeper', 'Adopt a 5-skull creature.'], ['show', '🏆', 'Best in Show', 'Win the Midnight Pet Show.'], ['dig10', '⛏️', 'Treasure Hunter', 'Find 10 buried treasures.'],
    ['tricks', '🎪', 'Circus of the Night', 'Teach a pet all four tricks.'], ['streak7', '🔥', 'Week of Devotion', 'Keep a 7-night healthy streak.'], ['best100', '📕', 'Bestiary Scholar', 'Discover 100 bestiary entries.'],
    ['walk10', '🚶', 'Midnight Strolls', 'Take 10 night walks.']
  ];

  HP.NIGHT_EVENTS = {
    none: { name: 'An ordinary night', icon: '🌒', desc: 'Nothing unusual. Probably.' },
    market: { name: 'Witching Market', icon: '🛍️', desc: 'All store prices 25% off tonight.' },
    plague: { name: 'Plague Fog', icon: '🤢', desc: 'Illness is twice as likely tonight.' },
    harvest: { name: 'Harvest Moon', icon: '🌕', desc: 'Bond grows 50% faster tonight.' },
    spirits: { name: 'Restless Spirits', icon: '👻', desc: 'More scares — each one pays $15 hazard money.' },
    calm: { name: 'Calm Night', icon: '🕯️', desc: 'Moods fall 40% slower tonight.' }
  };

  HP.TRICKS = [
    { id: 'sit', name: 'Sit', bond: 20, icon: '🪑', anim: 'sit' },
    { id: 'spin', name: 'Spin', bond: 40, icon: '🌀', anim: 'play' },
    { id: 'dead', name: 'Play Dead', bond: 60, icon: '⚰️', anim: 'dead' },
    { id: 'howl', name: 'Howl at the Moon', bond: 80, icon: '🌕', anim: 'howl' }
  ];

  HP.FACTS = {
    cat: 'Cats sleep around 12–16 hours a day.', dog: 'A dog’s nose has up to 300 million scent receptors — we have about 6 million.',
    raccoon: 'Raccoons’ front paws are so sensitive that wetting them (“washing” food) sharpens their sense of touch.', weasel: 'The least weasel is the smallest carnivore on Earth.',
    possum: 'The Virginia opossum is North America’s only marsupial, and “playing dead” is an involuntary response.', deer: 'Chinese water deer grow no antlers — males have long tusk-like canines instead.',
    bird: 'Ravens can solve multi-step puzzles and remember individual human faces.', squirrel: 'Squirrels fail to recover many of the nuts they bury — planting trees by accident.',
    mouse: 'Grasshopper mice are carnivorous and stand on their hind legs to “howl”.', rat: 'Rats make ultrasonic “laughing” chirps when tickled.',
    fish: 'Many anglerfish lures glow thanks to bioluminescent bacteria living inside them.', hamster: 'Hamster cheek pouches stretch all the way back to their shoulders.',
    snake: 'Snakes “smell” with their tongues, delivering scent to the Jacobson’s organ in the roof of the mouth.', chinchilla: 'Chinchilla fur grows dozens of hairs from each follicle — one of the densest coats of any land mammal.',
    bat: 'Vampire bats regurgitate blood meals to feed hungry roost-mates.', tarantula: 'Many New World tarantulas flick irritating barbed hairs off their abdomen to defend themselves.',
    scorpion: 'Scorpions glow blue-green under ultraviolet light.', wolf: 'A wolf’s howl can carry for several miles across open country.',
    hyena: 'A spotted hyena’s “laugh” is a vocal signal that can reveal its age and social status.'
  };

  HP.STORY_NAMES = { cat: 'Ninth', dog: 'Warden', raccoon: 'Bandit', weasel: 'Plaster', possum: 'Lazarus', deer: 'Pale', bird: 'Lenore', squirrel: 'Hoard', mouse: 'Lupin',
    rat: 'His Majesty', fish: 'Glasseye', hamster: 'Dynamo', snake: 'Cellar', chinchilla: 'Eighteen-Ninety-One', bat: 'Signatory', tarantula: 'Attica', scorpion: 'Radiance', wolf: 'Last', hyena: 'Giggles' };

  HP.VET_UPGRADES = {
    xray: { name: 'Digital X-Ray', icon: '☢️', price: 300, desc: 'X-rays cost half.' },
    waiting: { name: 'Comfy Waiting Room', icon: '🛋️', price: 250, desc: 'Owner patience drains 40% slower.' },
    lantern: { name: 'Spirit Lantern', icon: '🏮', price: 200, desc: 'EMF Spirit Scans are free.' },
    assistant: { name: 'Lab Assistant Igor', icon: '🧟', price: 350, desc: 'Bloodwork and fecal tests take half the time.' }
  };
  HP.REP_TIERS = [[0, 'Back-Alley Quack'], [25, 'Night Nurse'], [45, 'Crypt Vet'], [65, 'Master of the Morgue'], [85, 'Legendary Necro-Vet']];
  HP.TIPS = ['Every pet has a secret favourite food — reach bond 40 to see it in 📜 Info.', 'Home-made meals give far bigger boosts than store food.', 'Blood Moons arrive every 7th night. Keep Calming Herbs handy.',
    'High-skull creatures need more care but level up faster.', 'Press H in-game for keyboard shortcuts.', 'Fish only need food and a clean tank — no water bowl.', 'Ghost pets can be revived with Ectoplasm Tonic.',
    'In Vet Mode, cheap tests first: the Physical Exam is free.', 'The Midnight Pet Show pays best for high-level, well-bonded pets.', 'Try 🥔 Potato graphics on older phones.'];
})(window.HP);
