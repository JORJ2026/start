/* KEPT — pet store catalogue.
   cat: food | treat | toy | care | med | habitat | supply | ingredient | meal
   uses: how many units one purchase adds. eff: stat changes when used. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const ALL = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'bird', 'squirrel', 'mouse', 'rat', 'fish', 'hamster', 'snake', 'chinchilla'];
  const FURRY = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'squirrel', 'mouse', 'rat', 'hamster', 'chinchilla'];
  const SMALL = ['mouse', 'rat', 'hamster', 'chinchilla'];

  D.ALL_SPECIES = ALL;
  D.items = [
    // ---------- FOOD ----------
    { id: 'kibble_cat', name: 'Grain-free Cat Kibble', cat: 'food', price: 22, uses: 12, for: ['cat'], eff: { hunger: 32, health: 1 }, desc: 'Complete & balanced dry food.' },
    { id: 'wet_cat', name: 'Pate Cat Food (cans)', cat: 'food', price: 18, uses: 6, for: ['cat'], eff: { hunger: 38, thirst: 10, health: 1, fun: 3 }, desc: 'High moisture. Cats love it.' },
    { id: 'kibble_dog', name: 'Adult Dog Kibble', cat: 'food', price: 28, uses: 14, for: ['dog'], eff: { hunger: 34, health: 1 }, desc: 'Complete & balanced dry food.' },
    { id: 'wet_dog', name: 'Stew Dog Food (cans)', cat: 'food', price: 20, uses: 6, for: ['dog'], eff: { hunger: 40, thirst: 8, fun: 3 }, desc: 'Chunks in gravy.' },
    { id: 'omni_chow', name: 'Omnivore Diet Chow', cat: 'food', price: 26, uses: 10, for: ['raccoon', 'possum'], eff: { hunger: 34, health: 1 }, desc: 'Formulated for omnivorous mammals.' },
    { id: 'ferret_kibble', name: 'High-protein Ferret Kibble', cat: 'food', price: 26, uses: 12, for: ['weasel'], eff: { hunger: 34, health: 1 }, desc: 'Meat-first. No fruit, no veg.' },
    { id: 'deer_pellets', name: 'Cervid Browse Pellets', cat: 'food', price: 30, uses: 10, for: ['deer'], eff: { hunger: 30, health: 1 }, desc: 'Fibre-rich ruminant pellets.' },
    { id: 'hay_timothy', name: 'Timothy Hay Bale', cat: 'food', price: 16, uses: 14, for: ['deer', 'chinchilla'], eff: { hunger: 22, health: 2 }, desc: 'Unlimited hay keeps guts moving.' },
    { id: 'seed_mix', name: 'Fortified Seed Mix', cat: 'food', price: 12, uses: 12, for: ['bird', 'squirrel'], eff: { hunger: 26 }, desc: 'Seeds, millet, a little fortified pellet.' },
    { id: 'pellets_bird', name: 'Parrot Pellets', cat: 'food', price: 20, uses: 12, for: ['bird'], eff: { hunger: 32, health: 2 }, desc: 'Balanced pellet base diet.' },
    { id: 'rodent_block', name: 'Lab Rodent Blocks', cat: 'food', price: 14, uses: 16, for: ['mouse', 'rat', 'squirrel', 'hamster'], eff: { hunger: 30, health: 2 }, desc: 'Nutritionally complete blocks.' },
    { id: 'hamster_mix', name: 'Hamster Muesli Mix', cat: 'food', price: 10, uses: 12, for: ['hamster', 'mouse'], eff: { hunger: 26, fun: 3 }, desc: 'They hoard it in their cheeks.' },
    { id: 'chin_pellets', name: 'Chinchilla Pellets', cat: 'food', price: 18, uses: 14, for: ['chinchilla'], eff: { hunger: 30, health: 2 }, desc: 'Plain, hay-based pellets.' },
    { id: 'fish_flakes', name: 'Tropical Flakes', cat: 'food', price: 9, uses: 20, for: ['fish'], eff: { hunger: 30, hygiene: -3 }, desc: 'Feed only what is eaten in 2 minutes.' },
    { id: 'fish_pellets', name: 'Sinking Pellets', cat: 'food', price: 11, uses: 20, for: ['fish'], eff: { hunger: 32, hygiene: -2 }, desc: 'For bottom feeders and big fish.' },
    { id: 'frozen_mice', name: 'Frozen Mice (pack)', cat: 'food', price: 24, uses: 4, for: ['snake'], eff: { hunger: 80, health: 2 }, desc: 'Thaw fully. Never microwave.' },
    { id: 'frozen_rats', name: 'Frozen Rats (pack)', cat: 'food', price: 36, uses: 3, for: ['snake'], eff: { hunger: 100, health: 3 }, desc: 'For larger constrictors.' },
    { id: 'insects', name: 'Live Mealworms & Crickets', cat: 'food', price: 9, uses: 8, for: ['possum', 'squirrel', 'bird', 'mouse', 'rat', 'hamster', 'raccoon'], eff: { hunger: 14, fun: 8 }, desc: 'Protein snack. Fun to hunt.' },
    { id: 'nut_mix', name: 'Unsalted In-shell Nuts', cat: 'treat', price: 12, uses: 10, for: ['squirrel', 'bird', 'raccoon'], eff: { hunger: 10, fun: 10, bond: 2 }, desc: 'Treat only. Rich in fat.' },
    // ---------- TREATS ----------
    { id: 'treat_cat', name: 'Freeze-dried Chicken Bites', cat: 'treat', price: 9, uses: 10, for: ['cat', 'weasel', 'dog'], eff: { hunger: 6, fun: 8, bond: 4 }, desc: 'Single-ingredient treat.' },
    { id: 'treat_dog', name: 'Dental Chews', cat: 'treat', price: 14, uses: 10, for: ['dog'], eff: { hunger: 6, fun: 10, bond: 4, hygiene: 3 }, desc: 'Helps keep teeth clean.' },
    { id: 'millet_spray', name: 'Millet Spray', cat: 'treat', price: 5, uses: 6, for: ['bird', 'hamster', 'mouse'], eff: { hunger: 6, fun: 10, bond: 4 }, desc: 'The good stuff.' },
    { id: 'fruit_bits', name: 'Dried Fruit Bits', cat: 'treat', price: 7, uses: 8, for: ['bird', 'raccoon', 'possum', 'rat', 'squirrel', 'deer'], eff: { hunger: 5, fun: 9, bond: 3 }, desc: 'Sugary. Sparingly.' },
    { id: 'rose_hips', name: 'Dried Rose Hips', cat: 'treat', price: 8, uses: 8, for: ['chinchilla'], eff: { fun: 9, bond: 5 }, desc: 'One per week is plenty.' },
    { id: 'bloodworms', name: 'Frozen Bloodworms', cat: 'treat', price: 8, uses: 10, for: ['fish'], eff: { hunger: 14, fun: 10, hygiene: -2 }, desc: 'Thaw a cube in tank water.' },
    // ---------- TOYS (durable) ----------
    { id: 'toy_wand', name: 'Feather Wand', cat: 'toy', price: 12, uses: 0, for: ['cat', 'weasel'], eff: { fun: 22 }, desc: 'Makes them hunt.' },
    { id: 'toy_laser', name: 'Laser Pointer', cat: 'toy', price: 10, uses: 0, for: ['cat', 'dog'], eff: { fun: 18 }, desc: 'End with a real toy to catch.' },
    { id: 'toy_ball', name: 'Squeaky Ball', cat: 'toy', price: 8, uses: 0, for: ['dog', 'raccoon', 'weasel'], eff: { fun: 22 }, desc: 'It squeaks at night on its own.' },
    { id: 'toy_rope', name: 'Rope Tug', cat: 'toy', price: 9, uses: 0, for: ['dog'], eff: { fun: 20, bond: 2 }, desc: 'Tug of war.' },
    { id: 'toy_puzzle', name: 'Puzzle Feeder', cat: 'toy', price: 24, uses: 0, for: ['dog', 'cat', 'raccoon', 'possum', 'rat', 'bird', 'squirrel'], eff: { fun: 26 }, desc: 'Brain work.' },
    { id: 'toy_tunnel', name: 'Crinkle Tunnel', cat: 'toy', price: 16, uses: 0, for: ['cat', 'weasel', 'rat', 'mouse', 'hamster', 'chinchilla'], eff: { fun: 20 }, desc: 'Something is always inside.' },
    { id: 'toy_wheel', name: 'Silent Exercise Wheel', cat: 'toy', price: 22, uses: 0, for: ['hamster', 'mouse', 'rat', 'chinchilla'], eff: { fun: 24, energy: -4 }, desc: 'Never silent. Not really.' },
    { id: 'toy_chew', name: 'Applewood Chew Sticks', cat: 'toy', price: 6, uses: 0, for: SMALL.concat(['squirrel', 'bird']), eff: { fun: 14, health: 1 }, desc: 'Keeps growing teeth in check.' },
    { id: 'toy_mirror', name: 'Bird Mirror & Bell', cat: 'toy', price: 8, uses: 0, for: ['bird'], eff: { fun: 18 }, desc: 'It sees another bird. Probably.' },
    { id: 'toy_forage', name: 'Foraging Box', cat: 'toy', price: 14, uses: 0, for: ['bird', 'rat', 'squirrel', 'raccoon', 'possum'], eff: { fun: 22 }, desc: 'Shred, search, find.' },
    { id: 'toy_salt', name: 'Mineral Salt Lick', cat: 'toy', price: 15, uses: 0, for: ['deer'], eff: { fun: 16, health: 1 }, desc: 'Deer gather at it.' },
    { id: 'toy_hide', name: 'Cork Bark Hide', cat: 'toy', price: 18, uses: 0, for: ['snake', 'mouse', 'rat', 'hamster', 'chinchilla', 'possum'], eff: { fun: 18, energy: 6 }, desc: 'Security. A place to be unseen.' },
    { id: 'toy_castle', name: 'Sunken Castle Ornament', cat: 'toy', price: 14, uses: 0, for: ['fish'], eff: { fun: 16 }, desc: 'There is a little door. It is closed.' },
    { id: 'toy_plants', name: 'Live Aquarium Plants', cat: 'toy', price: 18, uses: 0, for: ['fish'], eff: { fun: 18, hygiene: 4 }, desc: 'Better water, better cover.' },
    { id: 'toy_branch', name: 'Climbing Branch', cat: 'toy', price: 15, uses: 0, for: ['snake', 'squirrel', 'bird', 'raccoon', 'possum', 'cat'], eff: { fun: 18 }, desc: 'Climb, perch, watch.' },
    // ---------- CARE ----------
    { id: 'brush', name: 'Grooming Brush', cat: 'care', price: 14, uses: 0, for: FURRY, eff: { hygiene: 14, bond: 3 }, desc: 'Required for grooming.' },
    { id: 'shampoo', name: 'Gentle Pet Shampoo', cat: 'care', price: 12, uses: 6, for: ['dog', 'cat', 'raccoon', 'possum', 'weasel', 'rat', 'deer'], eff: { hygiene: 45 }, desc: 'Species-safe, unscented.' },
    { id: 'litter', name: 'Clumping Litter', cat: 'care', price: 15, uses: 8, for: ['cat', 'weasel', 'raccoon', 'possum'], eff: { hygiene: 35 }, desc: 'Scoop daily.' },
    { id: 'bedding', name: 'Paper Bedding', cat: 'care', price: 12, uses: 8, for: SMALL.concat(['squirrel', 'bird', 'deer']), eff: { hygiene: 38 }, desc: 'Dust-free bedding.' },
    { id: 'dust_bath', name: 'Chinchilla Dust Bath', cat: 'care', price: 14, uses: 10, for: ['chinchilla', 'hamster'], eff: { hygiene: 40, fun: 8 }, desc: 'Never use water on a chinchilla.' },
    { id: 'water_cond', name: 'Water Conditioner + Test Kit', cat: 'care', price: 16, uses: 8, for: ['fish'], eff: { hygiene: 45, thirst: 20 }, desc: 'Partial water change, dechlorinated.' },
    { id: 'substrate', name: 'Coconut Substrate', cat: 'care', price: 14, uses: 6, for: ['snake'], eff: { hygiene: 45, thirst: 10 }, desc: 'Holds humidity.' },
    { id: 'heat_lamp', name: 'Ceramic Heat Emitter', cat: 'care', price: 34, uses: 0, for: ['snake', 'bird'], eff: { fun: 25 }, desc: 'Correct warm side, cool side.' },
    { id: 'air_pump', name: 'Air Pump & Sponge Filter', cat: 'care', price: 26, uses: 0, for: ['fish'], eff: { thirst: 30 }, desc: 'Keeps oxygen up.' },
    { id: 'nail_clip', name: 'Nail Clippers', cat: 'care', price: 9, uses: 0, for: FURRY.concat(['bird']), eff: { hygiene: 6, health: 2 }, desc: 'Trim only the tip.' },
    // ---------- MEDICINE ----------
    { id: 'med_flea', name: 'Flea & Tick Treatment', cat: 'med', price: 28, uses: 2, for: FURRY, eff: {}, desc: 'Treats fleas, ticks, lice.' },
    { id: 'med_worm', name: 'Broad-spectrum Dewormer', cat: 'med', price: 22, uses: 2, for: ALL, eff: {}, desc: 'Treats intestinal parasites.' },
    { id: 'med_abx', name: 'Antibiotics (Rx)', cat: 'med', price: 45, uses: 1, for: ALL, eff: {}, desc: 'Bacterial infections only.' },
    { id: 'med_ear', name: 'Ear Mite Drops', cat: 'med', price: 18, uses: 2, for: FURRY, eff: {}, desc: 'For ear mites and wax.' },
    { id: 'med_eye', name: 'Antibiotic Eye Ointment', cat: 'med', price: 20, uses: 2, for: ALL, eff: {}, desc: 'Conjunctivitis, eye infections.' },
    { id: 'med_fungal', name: 'Antifungal Wash', cat: 'med', price: 24, uses: 2, for: ALL, eff: {}, desc: 'Ringworm, fungal skin & fin issues.' },
    { id: 'med_mite', name: 'Mite & Mange Spray', cat: 'med', price: 26, uses: 2, for: ALL, eff: {}, desc: 'Mange, mites, scale mites.' },
    { id: 'med_ich', name: 'Ich & Parasite Remedy', cat: 'med', price: 16, uses: 2, for: ['fish'], eff: {}, desc: 'White spot disease.' },
    { id: 'med_probiotic', name: 'Probiotic & Electrolytes', cat: 'med', price: 14, uses: 3, for: ALL, eff: { thirst: 20, health: 4 }, desc: 'Gut upsets, dehydration.' },
    { id: 'med_calcium', name: 'Calcium + D3 Supplement', cat: 'med', price: 18, uses: 3, for: ALL, eff: { health: 3 }, desc: 'Metabolic bone disease.' },
    { id: 'med_pain', name: 'Pet Pain Relief (Rx)', cat: 'med', price: 32, uses: 2, for: ALL, eff: { health: 6 }, desc: 'Vet-prescribed only. Never human meds.' },
    { id: 'vet_visit', name: 'House-call Vet Visit', cat: 'med', price: 140, uses: 1, for: ALL, eff: { health: 30 }, desc: 'Cures any ailment. Arrives after dark.' },
    // ---------- ACCESSORIES ----------
    { id: 'collar_red', name: 'Red Leather Collar', cat: 'accessory', price: 14, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#8a1a14', desc: 'Classic.' },
    { id: 'collar_black', name: 'Black Velvet Collar', cat: 'accessory', price: 16, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#121014', desc: 'Mourning chic.' },
    { id: 'collar_bell', name: 'Collar with Brass Bell', cat: 'accessory', price: 18, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#2a4a8a', bell: 1, desc: 'So you always hear where it is. Usually.' },
    { id: 'collar_gold', name: 'Gold Chain Collar', cat: 'accessory', price: 60, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#c8a03a', metal: 1, desc: 'Ostentatious.' },
    { id: 'collar_green', name: 'Moss Green Collar', cat: 'accessory', price: 14, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#3a5a2a', desc: 'Earthy.' },
    { id: 'collar_bone', name: 'Bone-white Collar', cat: 'accessory', price: 22, uses: 0, for: ['cat', 'dog', 'weasel', 'raccoon', 'possum', 'deer'], eff: {}, color: '#e8e0cc', desc: 'Nobody asks what it is made of.' },
    // ---------- SUPPLIES (horror) ----------
    { id: 'battery', name: 'Flashlight Batteries', cat: 'supply', price: 6, uses: 1, for: 'all', eff: {}, desc: 'Fully recharges your flashlight.' },
    { id: 'candle', name: 'Beeswax Candle', cat: 'supply', price: 4, uses: 1, for: 'all', eff: {}, desc: 'Light one: dread falls for a while.' },
    { id: 'salt', name: 'Coarse Salt', cat: 'supply', price: 5, uses: 1, for: 'all', eff: {}, desc: 'Pour a line across a doorway. Superstition. Probably.' },
    { id: 'nightlight', name: 'Plug-in Night Light', cat: 'supply', price: 12, uses: 1, for: 'all', eff: {}, desc: 'Rooms with a night light are never fully dark.' }
  ];

  D.ingredients = [
    ['ground_turkey', 'Lean Ground Turkey (450 g)', 6], ['chicken_breast', 'Chicken Breast, boneless', 5], ['chicken_thigh', 'Chicken Thigh, boneless skinless', 5],
    ['salmon', 'Salmon Fillet, boneless', 8], ['sardines', 'Sardines in Water, no salt', 3], ['eggs', 'Eggs (half dozen)', 3],
    ['beef_lean', 'Lean Ground Beef (450 g)', 6], ['brown_rice', 'Brown Rice (1 cup dry)', 2], ['white_rice', 'White Rice (1 cup dry)', 2],
    ['oats', 'Rolled Oats (1 cup)', 2], ['quinoa', 'Quinoa (1 cup dry)', 3], ['pumpkin', 'Plain Pumpkin Puree (not pie filling)', 3],
    ['sweet_potato', 'Sweet Potato', 2], ['carrot', 'Carrots', 1], ['green_beans', 'Green Beans', 2], ['peas', 'Green Peas', 2],
    ['zucchini', 'Zucchini', 2], ['squash', 'Butternut Squash', 3], ['kale', 'Kale', 2], ['bell_pepper', 'Red Bell Pepper', 2],
    ['broccoli', 'Broccoli', 2], ['cucumber', 'Cucumber', 1], ['blueberries', 'Blueberries', 4], ['apple', 'Apple', 1],
    ['banana', 'Banana', 1], ['yogurt', 'Plain Unsweetened Yogurt (xylitol-free)', 3], ['broth', 'Homemade Bone Broth (no onion/garlic/salt)', 4],
    ['fish_oil', 'Fish Oil (pet formula)', 6], ['millet', 'White Millet', 2], ['sunflower', 'Unsalted Sunflower Seeds', 2],
    ['mealworms_dried', 'Dried Mealworms', 3], ['frozen_mouse_single', 'Frozen-thawed Mouse (single)', 4], ['hay_loose', 'Loose Timothy Hay', 2],
    ['rose_hip', 'Dried Rose Hip', 1], ['brine_shrimp', 'Frozen Brine Shrimp', 3], ['spinach', 'Spinach', 2], ['cottage_cheese', 'Low-fat Cottage Cheese', 3],
    ['supplement_cat', 'Feline Balance Supplement (taurine)', 9], ['supplement_dog', 'Canine Balance Supplement (vet-formulated)', 9], ['calcium_powder', 'Calcium Powder', 4]
  ].map(r => ({ id: 'ing_' + r[0], name: r[1], cat: 'ingredient', price: r[2], uses: 1, for: 'all', eff: {}, desc: 'Cooking ingredient.' }));

  D.items = D.items.concat(D.ingredients);
  D.itemById = {};
  D.items.forEach(i => { D.itemById[i.id] = i; });

  D.itemFor = (item, sid) => item.for === 'all' || (Array.isArray(item.for) && item.for.indexOf(sid) >= 0);
  D.CAT_LABEL = { food: 'Food', treat: 'Treats', toy: 'Toys', care: 'Care', med: 'Medicine', supply: 'Supplies', ingredient: 'Ingredients', meal: 'Home Meals', accessory: 'Accessories' };
})(window.K);
