/* Store items, ingredients and home-made recipes. */
(function (PS) {
  'use strict';
  const ALL = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'bird', 'squirrel', 'mouse', 'rat', 'fish', 'hamster', 'snake', 'chinchilla'];
  const RODENT = ['mouse', 'rat', 'hamster'];
  // effect: {hunger, thirst, energy, fun, hygiene, social, special, health, bond}
  const I = (id, name, cat, price, icon, forSp, effect, desc) => ({ id, name, cat, price, icon, for: forSp, effect: effect || {}, desc: desc || '' });
  const ITEMS = [
    // ---- food ----
    I('kibble_cat', 'Premium Cat Kibble', 'food', 6, '🥣', ['cat'], { hunger: 45, health: 1 }, 'Complete & balanced, with taurine.'),
    I('wet_cat', 'Wet Cat Food Pouch', 'food', 4, '🥫', ['cat'], { hunger: 40, thirst: 10, fun: 5 }, 'Extra moisture helps kidneys.'),
    I('kibble_dog', 'Dog Kibble', 'food', 6, '🥣', ['dog'], { hunger: 45, health: 1 }, 'Complete adult formula.'),
    I('wet_dog', 'Canned Dog Food', 'food', 5, '🥫', ['dog'], { hunger: 42, thirst: 8, fun: 5 }),
    I('omni_mix', 'Omnivore Rehab Mix', 'food', 8, '🍱', ['raccoon', 'possum'], { hunger: 45, health: 1 }, 'Protein, veg & fruit blend used by wildlife rehabbers.'),
    I('ferret_food', 'Ferret Kibble (high protein)', 'food', 8, '🥣', ['weasel'], { hunger: 45 }, 'Meat-based, no fruit or sugar.'),
    I('browse', 'Deer Browse & Pellets', 'food', 10, '🌿', ['deer'], { hunger: 45 }, 'Leaves, browse pellets & hay.'),
    I('seed_mix', 'Small Bird Seed + Pellet Mix', 'food', 4, '🌾', ['bird'], { hunger: 40 }),
    I('parrot_pellets', 'Parrot Pellets', 'food', 7, '🟢', ['bird'], { hunger: 45, health: 1 }),
    I('squirrel_blocks', 'Rodent Blocks & Nuts', 'food', 5, '🌰', ['squirrel'], { hunger: 42 }),
    I('rodent_pellets', 'Lab Blocks (rodent pellets)', 'food', 3, '🟤', RODENT, { hunger: 45, health: 1 }),
    I('flakes', 'Fish Flakes', 'food', 3, '🐟', ['fish'], { hunger: 40 }),
    I('pellets_fish', 'Sinking Pellets', 'food', 4, '🔸', ['fish'], { hunger: 45 }),
    I('frozen_mouse', 'Frozen/Thawed Mouse', 'food', 4, '🧊', ['snake'], { hunger: 80 }, 'Thaw in warm water. Never feed live prey.'),
    I('chin_pellets', 'Chinchilla Pellets', 'food', 5, '🟫', ['chinchilla'], { hunger: 35 }),
    I('timothy', 'Timothy Hay', 'food', 4, '🌾', ['chinchilla', 'deer', 'hamster'], { hunger: 25, health: 2 }, 'Unlimited hay keeps teeth healthy.'),
    // ---- treats ----
    I('treat_cat', 'Freeze-dried Chicken Bites', 'treat', 3, '🍗', ['cat', 'dog', 'weasel'], { hunger: 8, fun: 10, bond: 3 }),
    I('treat_dog', 'Dental Chew', 'treat', 3, '🦴', ['dog'], { hunger: 8, fun: 12, health: 1, bond: 3 }),
    I('mealworms', 'Dried Mealworms', 'treat', 2, '🐛', ['bird', 'hamster', 'mouse', 'rat', 'possum', 'raccoon', 'squirrel'], { hunger: 8, fun: 10, bond: 3 }),
    I('millet', 'Millet Spray', 'treat', 2, '🌾', ['bird'], { hunger: 10, fun: 12, bond: 3 }),
    I('rosehip', 'Dried Rose Hips', 'treat', 2, '🌹', ['chinchilla'], { hunger: 5, fun: 10, bond: 3 }),
    I('apple_slice', 'Apple Slice (no seeds)', 'treat', 1, '🍎', ['deer', 'rat', 'raccoon', 'possum', 'squirrel', 'bird'], { hunger: 8, thirst: 4, fun: 8, bond: 2 }),
    I('bloodworms', 'Frozen Bloodworms', 'treat', 2, '🪱', ['fish'], { hunger: 12, fun: 10 }),
    // ---- toys ----
    I('ball', 'Bouncy Ball', 'toy', 5, '⚽', ['dog', 'cat', 'weasel', 'raccoon'], { fun: 30, energy: -10, bond: 2 }),
    I('feather', 'Feather Wand', 'toy', 6, '🪶', ['cat', 'weasel'], { fun: 35, energy: -8, bond: 3 }),
    I('rope', 'Tug Rope', 'toy', 7, '🪢', ['dog'], { fun: 35, energy: -12, bond: 3 }),
    I('puzzle', 'Treat Puzzle Feeder', 'toy', 12, '🧩', ['dog', 'raccoon', 'rat', 'possum', 'squirrel', 'bird'], { fun: 40, special: 15 }),
    I('chew_wood', 'Apple-wood Chew Sticks', 'toy', 3, '🪵', ['chinchilla', 'hamster', 'rat', 'mouse', 'squirrel', 'bird'], { fun: 20, health: 1 }),
    I('mirror_bell', 'Bell & Mirror Toy', 'toy', 4, '🔔', ['bird'], { fun: 25 }),
    I('cave', 'Floating Log Cave', 'toy', 9, '🪨', ['fish', 'snake'], { fun: 20, special: 10 }),
    // ---- care ----
    I('brush', 'Grooming Brush', 'care', 8, '🪮', ALL.filter(s => !['fish', 'snake', 'bird'].includes(s)), { hygiene: 25, bond: 3, social: 10 }),
    I('shampoo', 'Gentle Pet Shampoo', 'care', 6, '🧴', ['dog', 'cat', 'weasel', 'raccoon', 'possum', 'rat'], { hygiene: 55 }),
    I('dust', 'Chinchilla Bathing Dust', 'care', 6, '🫧', ['chinchilla'], { hygiene: 50, special: 30 }, 'Chinchillas must NOT get wet - dust only.'),
    I('mister', 'Bird Mister Spray', 'care', 5, '💦', ['bird'], { hygiene: 45 }),
    I('conditioner', 'Water Conditioner', 'care', 5, '💧', ['fish'], { hygiene: 30, special: 40, health: 3 }, 'Removes chlorine for water changes.'),
    I('humidity', 'Humid Hide & Moss', 'care', 6, '🌿', ['snake'], { hygiene: 30, health: 3 }, 'Helps shedding.'),
    I('clippers', 'Nail Clippers', 'care', 7, '✂️', ALL.filter(s => !['fish', 'snake'].includes(s)), { hygiene: 15, health: 2 }),
    I('toothbrush', 'Pet Toothbrush Kit', 'care', 6, '🪥', ['dog', 'cat', 'weasel'], { hygiene: 15, health: 3 }),
    // ---- medicine ----
    I('flea', 'Flea & Tick Treatment', 'med', 12, '💊', ALL.filter(s => !['fish', 'snake', 'bird'].includes(s)), { health: 10 }, 'Cures fleas, ticks & mites.'),
    I('dewormer', 'Dewormer', 'med', 10, '💊', ALL.filter(s => s !== 'fish'), { health: 10 }, 'Treats intestinal worms.'),
    I('probiotic', 'Probiotic Paste', 'med', 8, '🧪', ALL, { health: 8 }, 'Helps mild tummy upsets.'),
    I('eyedrops', 'Saline Eye Wash', 'med', 6, '👁️', ALL.filter(s => s !== 'fish'), { health: 5 }),
    I('aqua_med', 'Aquarium Medication', 'med', 9, '🧪', ['fish'], { health: 15 }, 'Treats ich and fin rot.'),
    I('firstaid', 'First Aid Kit', 'med', 15, '🩹', ALL, { health: 20 }),
    // ---- habitat / stations ----
    I('st_scratch', 'Scratching Post Tower', 'habitat', 30, '🪵', ['cat'], {}, 'Unlocks the Scratch station.'),
    I('st_exercise', 'Agility Hurdle', 'habitat', 35, '🦮', ['dog'], {}, 'Unlocks Walk/Run station.'),
    I('st_forage', 'Forage Box', 'habitat', 30, '🧩', ['raccoon'], {}, 'Unlocks foraging.'),
    I('st_tunnel', 'Play Tunnel', 'habitat', 25, '🕳️', ['weasel'], {}, 'Unlocks tunnel play.'),
    I('st_climb', 'Climbing Branch', 'habitat', 30, '🌳', ['possum'], {}, 'Unlocks climbing.'),
    I('st_roam', 'Paddock Hay & Salt Lick', 'habitat', 60, '🌾', ['deer'], {}, 'Unlocks roaming.'),
    I('st_flight', 'Play Perch Stand', 'habitat', 25, '🪶', ['bird'], {}, 'Unlocks flight time.'),
    I('st_cache', 'Nut Cache Log', 'habitat', 25, '🌰', ['squirrel'], {}, 'Unlocks nut caching.'),
    I('st_wheel', 'Silent Running Wheel', 'habitat', 18, '🎡', ['mouse', 'hamster'], {}, 'Unlocks wheel running.'),
    I('st_explore', 'Cardboard Maze', 'habitat', 15, '🗺️', ['rat'], {}, 'Unlocks exploring.'),
    I('st_water', 'Aquarium Filter Upgrade', 'habitat', 30, '💧', ['fish'], {}, 'Unlocks water changes.'),
    I('st_warmth', 'Heat Lamp & Basking Rock', 'habitat', 30, '🔥', ['snake'], {}, 'Unlocks basking.'),
    I('st_dust', 'Dust Bath House', 'habitat', 18, '🫧', ['chinchilla'], {}, 'Unlocks dust baths.')
  ];
  // ---- ingredients ----
  const ING = [
    ['chicken', 'Chicken breast', 3, '🍗'], ['chicken_thigh', 'Chicken thigh', 3, '🍗'], ['turkey', 'Lean ground turkey', 3, '🦃'], ['beef', 'Lean ground beef', 4, '🥩'], ['liver', 'Chicken liver', 2, '🫀'],
    ['heart', 'Chicken hearts', 2, '❤️'], ['salmon', 'Salmon fillet (boneless)', 5, '🍣'], ['sardine', 'Sardines in water (no salt)', 2, '🐟'], ['egg', 'Eggs', 1, '🥚'], ['rice', 'White rice', 1, '🍚'],
    ['brown_rice', 'Brown rice', 1, '🍚'], ['oats', 'Rolled oats', 1, '🥣'], ['quinoa', 'Quinoa', 2, '🌾'], ['pumpkin', 'Pumpkin purée (plain)', 2, '🎃'], ['sweet_potato', 'Sweet potato', 1, '🍠'],
    ['carrot', 'Carrots', 1, '🥕'], ['peas', 'Green peas', 1, '🟢'], ['green_beans', 'Green beans', 1, '🫛'], ['broccoli', 'Broccoli', 1, '🥦'], ['spinach', 'Spinach', 1, '🥬'], ['kale', 'Kale', 1, '🥬'],
    ['pepper', 'Red bell pepper', 1, '🫑'], ['blueberry', 'Blueberries', 2, '🫐'], ['banana', 'Banana', 1, '🍌'], ['apple', 'Apple (seeds removed)', 1, '🍎'], ['berries', 'Mixed berries', 2, '🍓'],
    ['corn', 'Sweet corn', 1, '🌽'], ['pb', 'Peanut butter (xylitol-free)', 2, '🥜'], ['yogurt', 'Plain yogurt (unsweetened)', 2, '🥛'], ['fish_oil', 'Fish oil', 2, '🫙'], ['taurine', 'Taurine supplement', 3, '💊'],
    ['calcium', 'Calcium powder', 2, '🦴'], ['mealworm', 'Mealworms', 1, '🐛'], ['crickets', 'Crickets', 1, '🦗'], ['walnut', 'Walnuts (unsalted)', 2, '🌰'], ['acorn', 'Acorns', 1, '🌰'],
    ['hay', 'Timothy hay', 1, '🌾'], ['rosehips', 'Rose hips (dried)', 1, '🌹'], ['millet_i', 'Millet', 1, '🌾'], ['cornmeal', 'Cornmeal', 1, '🌽'], ['spirulina', 'Spirulina powder', 2, '🟩'],
    ['gelatin', 'Unflavored gelatin', 1, '🧊'], ['shrimp', 'Shrimp (plain)', 3, '🦐'], ['mouse_ft', 'Frozen mouse', 3, '🐁'], ['browse', 'Fresh browse leaves', 1, '🍃'], ['pellets_g', 'Pellets', 1, '🟤']
  ].map(([id, name, price, icon]) => ({ id: 'ing_' + id, name, price, icon, cat: 'ingredient', for: ALL, effect: {} }));

  const R = (id, name, forSp, ing, steps, effect, note, icon) => ({ id, name, for: forSp, ing, steps, effect, note, icon: icon || '🍲' });
  const RECIPES = [
    R('dog_chicken_rice', 'Chicken & Rice Bland Bowl', ['dog'], { chicken: 1, rice: 1, pumpkin: 1 }, ['Boil the chicken breast in plain water — no salt, oil, onion or garlic.', 'Cook white rice until soft.', 'Shred chicken and mix 1 part chicken to 2 parts rice.', 'Stir in a spoon of plain pumpkin purée and cool before serving.'], { hunger: 60, health: 6, fun: 10 }, 'Classic upset-tummy meal. Short-term only unless a vet balances it.', '🍚'),
    R('dog_turkey_stew', 'Turkey & Sweet Potato Stew', ['dog'], { turkey: 1, sweet_potato: 1, green_beans: 1, carrot: 1 }, ['Brown the turkey in a dry pan, draining fat.', 'Steam diced sweet potato, green beans and carrots until soft.', 'Mash together and cool.'], { hunger: 65, health: 5, fun: 15 }, 'Avoid onions, garlic, grapes and raisins — toxic to dogs.', '🍲'),
    R('dog_beef_mash', 'Beef & Veggie Mash', ['dog'], { beef: 1, brown_rice: 1, peas: 1, spinach: 1 }, ['Cook beef thoroughly; drain fat.', 'Cook brown rice; blanch peas and spinach.', 'Combine and serve lukewarm.'], { hunger: 65, health: 4, fun: 15 }, 'For long-term home diets ask a vet nutritionist about vitamins & minerals.'),
    R('dog_pupsicle', 'PB-Banana Pupsicles', ['dog'], { pb: 1, banana: 1, yogurt: 1 }, ['Check the peanut butter has NO xylitol (it is deadly to dogs).', 'Blend banana, yogurt and a spoon of peanut butter.', 'Freeze in ice-cube trays.'], { hunger: 15, fun: 35, bond: 5 }, 'A treat — keep treats under 10% of daily calories.', '🍦'),
    R('dog_salmon_cakes', 'Salmon & Oat Cakes', ['dog', 'cat'], { salmon: 1, oats: 1, egg: 1 }, ['Bake salmon until fully cooked; remove every bone.', 'Mix flaked salmon with oats and egg.', 'Form small cakes and bake 15 min at 180°C.'], { hunger: 40, fun: 20, health: 3 }, 'Never feed raw salmon (parasite risk) or cooked bones.', '🐟'),
    R('cat_chicken_pumpkin', 'Chicken & Pumpkin Bowl', ['cat'], { chicken_thigh: 1, pumpkin: 1, taurine: 1, fish_oil: 1 }, ['Gently poach chicken thigh with skin removed.', 'Chop finely and add a teaspoon of pumpkin.', 'Add taurine supplement and a drop of fish oil.'], { hunger: 60, health: 5, fun: 15 }, 'Cats are obligate carnivores — homemade diets MUST include taurine.', '🍗'),
    R('cat_sardine_bites', 'Sardine Treat Bites', ['cat'], { sardine: 1, egg: 1, oats: 1 }, ['Mash sardines (packed in water, no salt).', 'Mix with egg and a pinch of oats.', 'Bake small dots for 12 min and cool.'], { hunger: 20, fun: 30, bond: 4 }, 'Treat only.', '🐟'),
    R('cat_turkey_pate', 'Turkey & Liver Pâté', ['cat', 'weasel'], { turkey: 1, liver: 1, egg: 1, taurine: 1 }, ['Cook turkey and a small amount of liver.', 'Blend with a cooked egg yolk and water to a smooth pâté.', 'Mix in taurine.'], { hunger: 60, health: 6, thirst: 10 }, 'Liver is rich in vitamin A — keep it under 5% of the diet.', '🥫'),
    R('ferret_meat_mix', 'Ferret Meaty Mix', ['weasel'], { chicken_thigh: 1, heart: 1, egg: 1 }, ['Chop chicken thigh and hearts into bite pieces.', 'Lightly cook with a scrambled egg — no seasoning.', 'Serve small portions several times a day.'], { hunger: 65, health: 5, fun: 15 }, 'Ferrets cannot digest fruit, veg or sugar well.', '🍖'),
    R('raccoon_forage', 'Wildlife Forage Scatter', ['raccoon', 'possum'], { egg: 1, berries: 1, mealworm: 1, corn: 1 }, ['Hard-boil the egg and chop.', 'Mix with berries, mealworms and a little sweet corn.', 'Scatter in a forage box so they search for it.'], { hunger: 55, fun: 25, special: 20 }, 'Real wildlife should only be fed by licensed rehabilitators.', '🥚'),
    R('possum_blend', 'Opossum Rehab Blend', ['possum'], { chicken: 1, carrot: 1, apple: 1, calcium: 1 }, ['Cook and chop chicken.', 'Grate carrot and apple (no seeds).', 'Dust with calcium powder — opossums need lots of calcium.'], { hunger: 60, health: 6 }, 'Calcium prevents metabolic bone disease.', '🍎'),
    R('deer_browse', 'Browse & Apple Bowl', ['deer'], { browse: 1, hay: 1, apple: 1, oats: 1 }, ['Fill a trough with fresh browse leaves and hay.', 'Add a few apple slices and a small scoop of oats.'], { hunger: 60, fun: 15, health: 3 }, 'Never feed wild deer corn or bread — it can make them very sick.', '🌿'),
    R('bird_chop', 'Parrot Chop', ['bird'], { kale: 1, carrot: 1, sweet_potato: 1, quinoa: 1, pepper: 1 }, ['Finely dice kale, carrot, bell pepper.', 'Add cooked sweet potato and cooled quinoa.', 'Freeze extra portions in ice-cube trays.'], { hunger: 55, health: 6, fun: 20 }, 'Avoid avocado, chocolate, caffeine and salt — toxic to birds.', '🥗'),
    R('bird_bread', 'Birdie Bread', ['bird'], { cornmeal: 1, egg: 1, carrot: 1 }, ['Mix cornmeal, egg and grated carrot (no sugar or salt).', 'Bake 20 min at 180°C, cool and crumble.'], { hunger: 40, fun: 25, bond: 3 }, 'A fun soft food; pellets stay the staple.', '🍞'),
    R('budgie_greens', 'Seed & Greens Egg-food', ['bird'], { millet_i: 1, spinach: 1, egg: 1 }, ['Hard-boil an egg, mash including crushed shell for calcium.', 'Mix with finely chopped spinach and a pinch of millet.'], { hunger: 45, health: 5 }, 'Great during moulting.', '🥚'),
    R('squirrel_block', 'Nut & Veg Rehab Block', ['squirrel'], { walnut: 1, acorn: 1, broccoli: 1, pellets_g: 1 }, ['Offer rodent block as the base.', 'Add one walnut, an acorn and a broccoli floret.'], { hunger: 55, special: 15, fun: 10 }, 'Too many nuts cause calcium deficiency in squirrels.', '🌰'),
    R('rodent_scramble', 'Rodent Veggie Scramble', ['mouse', 'rat', 'hamster'], { egg: 1, broccoli: 1, peas: 1, brown_rice: 1 }, ['Scramble an egg with no butter or salt.', 'Add tiny pieces of broccoli, peas and cooked brown rice.', 'Serve a teaspoon; remove leftovers after a few hours.'], { hunger: 50, health: 5, fun: 15 }, 'Hamsters: tiny portions — they hoard food.', '🍳'),
    R('rat_fruit_salad', 'Rat Fruit Salad', ['rat', 'mouse'], { blueberry: 1, banana: 1, apple: 1 }, ['Dice blueberries, banana and apple (remove seeds).', 'Serve a small spoonful as a treat.'], { hunger: 20, fun: 30, bond: 4 }, 'Rats love it! Keep fruit small — sugar.', '🫐'),
    R('hamster_protein', 'Hamster Protein Mix', ['hamster', 'mouse'], { mealworm: 1, oats: 1, chicken: 1 }, ['Cook a tiny piece of plain chicken.', 'Mix with oats and a couple of mealworms.'], { hunger: 45, health: 4, fun: 10 }, 'Protein matters for nursing and young hamsters.', '🐛'),
    R('chin_treat', 'Hay & Rose-hip Nibbles', ['chinchilla'], { hay: 1, rosehips: 1, oats: 1 }, ['Fluff a pile of timothy hay.', 'Hide 1–2 rose hips and a pinch of oats inside.'], { hunger: 30, fun: 25, health: 3 }, 'No fresh fruit, nuts or seeds — chinchilla guts are sensitive.', '🌹'),
    R('fish_gel', 'Homemade Gel Food', ['fish'], { spirulina: 1, peas: 1, shrimp: 1, gelatin: 1 }, ['Blanch and shell peas; blend with plain shrimp and spirulina.', 'Mix with dissolved unflavored gelatin.', 'Set in the fridge and cut tiny cubes.'], { hunger: 55, health: 6 }, 'Shelled peas help goldfish with swim-bladder issues.', '🟩'),
    R('snake_prep', 'Thawed Prey Prep', ['snake'], { mouse_ft: 1 }, ['Thaw the frozen mouse in the fridge overnight.', 'Warm it in a sealed bag in warm (not boiling) water.', 'Offer with long tongs — never by hand, never microwave, never live.'], { hunger: 90, health: 4 }, 'Prey should be about as wide as the snake at its widest point.', '🐁')
  ];
  PS.ITEMS = ITEMS; PS.INGREDIENTS = ING; PS.RECIPES = RECIPES;
  PS.itemById = (id) => !id ? null : ITEMS.find(i => i.id === id) || ING.find(i => i.id === id) || (id.startsWith('meal_') ? (() => { const r = RECIPES.find(r => 'meal_' + r.id === id); return r ? { id, name: r.name, cat: 'meal', icon: r.icon, for: r.for, effect: r.effect, price: 0 } : null; })() : null);
})(window.PS);
