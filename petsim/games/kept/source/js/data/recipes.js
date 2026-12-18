/* KEPT — home-made meal recipes per animal.
   Real-world note shown in the recipe book: occasional meals/treats only unless a vet or
   veterinary nutritionist balances the diet. Quantities are written for real kitchens. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});

  D.RECIPE_WARNING = 'Real-world note: home-cooked food is great as a topper or an occasional meal, but a full-time home-made diet must be balanced by a vet or board-certified veterinary nutritionist (cats in particular need added taurine). Never use onion, garlic, chives, grapes/raisins, chocolate, xylitol, macadamias, alcohol, caffeine, or salt/seasoning. Birds: no avocado. Many wild species (raccoons, possums, deer, squirrels, weasels) are illegal to keep without a licence; their recipes here reflect wildlife-rehab style diets for the game.';

  const R = (id, name, forList, servings, ing, eff, steps, note) => ({ id, name, for: forList, servings, ing, eff, steps, note });

  D.recipes = [
    // ---------------- DOG ----------------
    R('dog_turkey_rice', 'Turkey & Brown Rice Bowl', ['dog'], 4, { ing_ground_turkey: 1, ing_brown_rice: 1, ing_carrot: 1, ing_green_beans: 1 }, { hunger: 46, health: 4, fun: 8, bond: 4 },
      ['Brown 450 g lean ground turkey in a dry pan, breaking it up. Drain the fat.', 'Cook 1 cup brown rice in 2.5 cups water until very soft (about 45 min).', 'Steam 1/2 cup diced carrots and 1/2 cup chopped green beans until fork-tender.', 'Mix everything, cool to room temperature, and portion. Fridge 3 days, freezer 2 months.'],
      'Topper or occasional meal. For daily feeding add a vet-formulated canine supplement.'),
    R('dog_salmon_sweetpotato', 'Salmon & Sweet Potato Mash', ['dog'], 3, { ing_salmon: 1, ing_sweet_potato: 1, ing_peas: 1, ing_fish_oil: 1 }, { hunger: 44, health: 6, fun: 9, bond: 4 },
      ['Bake a boneless salmon fillet at 190 C / 375 F for 15-18 min until it flakes. Check carefully for pin bones.', 'Peel and cube one sweet potato, boil 12 min, then mash.', 'Steam 1/2 cup peas for 3 minutes.', 'Flake the salmon into the mash with the peas; add the pet fish-oil dose per its label. Serve cool.'],
      'Never feed raw or undercooked salmon (parasite risk in dogs).'),
    R('dog_bland_chicken', 'Tummy-Soother: Chicken, Rice & Pumpkin', ['dog', 'cat'], 3, { ing_chicken_breast: 1, ing_white_rice: 1, ing_pumpkin: 1 }, { hunger: 38, health: 8, thirst: 6, bond: 3 },
      ['Boil a boneless chicken breast in plain water for 15-20 min until cooked through. Shred finely.', 'Cook white rice until soft and slightly overcooked.', 'Mix 2 parts rice to 1 part chicken, plus 1-2 tbsp plain pumpkin puree (not pie filling).', 'Serve small meals. If vomiting/diarrhoea lasts over 24 h, see a vet.'],
      'Short-term bland diet only.'),
    R('dog_beef_stew', 'Beef, Barley-free Veg Stew', ['dog'], 4, { ing_beef_lean: 1, ing_squash: 1, ing_carrot: 1, ing_broth: 1 }, { hunger: 48, health: 4, fun: 10, bond: 4 },
      ['Brown 450 g lean ground beef and drain the fat well.', 'Simmer 1 cup cubed butternut squash and 1/2 cup diced carrot in 1 cup homemade, unseasoned bone broth for 15 min.', 'Add the beef, simmer 5 more minutes.', 'Cool fully before serving. Skim any solid fat off the top.'],
      'Broth must contain no onion, garlic or salt.'),
    R('dog_pupsicles', 'Blueberry Yogurt Pupsicles', ['dog'], 6, { ing_yogurt: 1, ing_blueberries: 1, ing_banana: 1 }, { hunger: 8, thirst: 8, fun: 16, bond: 6 },
      ['Mash half a banana.', 'Stir it into 1 cup plain, unsweetened yogurt. Read the label: no xylitol.', 'Fold in 1/3 cup blueberries.', 'Spoon into an ice-cube tray and freeze 4 hours. 1-2 cubes per day.'],
      'Treat. Skip if your dog is lactose-sensitive.'),
    // ---------------- CAT ----------------
    R('cat_chicken_pumpkin', 'Chicken Thigh & Pumpkin Plate', ['cat'], 3, { ing_chicken_thigh: 1, ing_pumpkin: 1, ing_supplement_cat: 1 }, { hunger: 42, health: 5, fun: 8, bond: 5 },
      ['Poach boneless, skinless chicken thighs in plain water 15-20 min until no pink remains.', 'Chop into very small pieces or pulse briefly.', 'Stir in 1 tsp plain pumpkin per serving.', 'Add the feline balance supplement exactly per its label (supplies taurine). Serve at room temperature.'],
      'Cats are obligate carnivores. Without a complete supplement this is a treat, not a diet.'),
    R('cat_sardine_supper', 'Sardine & Egg Supper', ['cat'], 2, { ing_sardines: 1, ing_eggs: 1 }, { hunger: 36, health: 4, fun: 10, bond: 5 },
      ['Hard-boil one egg (12 min), cool and chop finely.', 'Drain one tin of sardines packed in water with no added salt; mash with a fork.', 'Mix a spoon of egg into the sardines.', 'Serve a small portion, refrigerate the rest up to 2 days.'],
      'Treat 1-2 times a week. Egg must be fully cooked.'),
    R('cat_broth_cubes', 'Hydration Broth Ice Cubes', ['cat', 'dog'], 8, { ing_broth: 1, ing_chicken_breast: 1 }, { thirst: 30, hunger: 6, fun: 8 },
      ['Simmer a chicken breast in 3 cups water for 25 min. No onion, garlic or salt.', 'Remove the chicken (shred some for another meal).', 'Cool the broth and skim off the fat.', 'Freeze in an ice-cube tray; thaw one cube in the water bowl or serve slightly melted.'],
      'Great for cats that do not drink enough.'),
    R('cat_turkey_mousse', 'Turkey Mousse Topper', ['cat', 'weasel'], 3, { ing_ground_turkey: 1, ing_eggs: 1, ing_fish_oil: 1 }, { hunger: 34, health: 4, fun: 8, bond: 4 },
      ['Cook 450 g ground turkey in a dry pan until no pink remains.', 'Scramble one egg with no butter, milk or salt.', 'Blend the turkey and egg with a splash of water to a smooth mousse.', 'Add pet fish oil per label. Portion as a topper on regular food.'],
      'Topper only for cats unless balanced with a feline supplement.'),
    // ---------------- WEASEL / FERRET ----------------
    R('ferret_chicken_mince', 'Ferret Chicken & Yolk Mince', ['weasel'], 3, { ing_chicken_thigh: 1, ing_eggs: 1 }, { hunger: 44, health: 5, fun: 8, bond: 4 },
      ['Poach boneless chicken thighs 15-20 min until fully cooked.', 'Hard-boil an egg; use only the yolk.', 'Mince the chicken finely and mash in the yolk.', 'Serve small portions several times a day; ferrets digest fast.'],
      'Ferrets are obligate carnivores: no fruit, vegetables, grains or sugar.'),
    R('ferret_soup', 'Ferret Recovery Soup (Duck-soup style)', ['weasel'], 4, { ing_ferret_kibble_proxy: 0, ing_chicken_breast: 1, ing_broth: 1 }, { hunger: 30, thirst: 20, health: 8, bond: 4 },
      ['Soak a handful of the ferret’s usual kibble in warm unseasoned broth until soft (15 min).', 'Shred one poached chicken breast very finely.', 'Blend kibble, broth and chicken into a thick soup.', 'Serve warm (not hot). Used for sick or elderly ferrets.'],
      'Kibble comes from your food stock; this recipe only needs chicken and broth.'),
    // ---------------- RACCOON ----------------
    R('raccoon_forage_tray', 'Raccoon Foraging Tray', ['raccoon'], 3, { ing_eggs: 1, ing_sardines: 1, ing_blueberries: 1, ing_sweet_potato: 1 }, { hunger: 42, fun: 18, health: 3, bond: 5 },
      ['Hard-boil an egg and quarter it, shell on (they like to work for it).', 'Bake sweet potato cubes 20 min at 200 C / 400 F; cool.', 'Arrange egg, drained no-salt sardines, blueberries and potato in a shallow tray.', 'Set a shallow dish of water beside it: raccoons love to dunk and feel their food.'],
      'Rehab-style omnivore diet. Avoid grapes, raisins, chocolate, onion.'),
    R('raccoon_chicken_veg', 'Chicken, Corn-free Veg & Berry Mix', ['raccoon', 'possum'], 4, { ing_chicken_breast: 1, ing_green_beans: 1, ing_squash: 1, ing_blueberries: 1 }, { hunger: 44, health: 4, fun: 8, bond: 4 },
      ['Poach and dice a chicken breast.', 'Steam green beans and squash until tender; dice.', 'Mix with a small handful of blueberries.', 'Serve in the evening; both species are nocturnal.'],
      'Keep fruit to about 10% of the diet.'),
    // ---------------- POSSUM ----------------
    R('possum_plate', 'Opossum Calcium Plate', ['possum'], 3, { ing_chicken_breast: 1, ing_kale: 1, ing_apple: 1, ing_calcium_powder: 1 }, { hunger: 40, health: 7, fun: 6, bond: 4 },
      ['Poach and finely dice a chicken breast.', 'Chop kale finely; core an apple (discard seeds) and dice small.', 'Mix 2 parts protein to 1 part veg/fruit.', 'Dust lightly with calcium powder: opossums are prone to metabolic bone disease.'],
      'Wildlife rehab diet. Opossums need a high calcium to phosphorus ratio.'),
    R('possum_bug_scramble', 'Bug & Egg Scramble', ['possum', 'raccoon'], 2, { ing_eggs: 1, ing_mealworms_dried: 1 }, { hunger: 28, fun: 14, bond: 3 },
      ['Scramble two eggs in a dry non-stick pan; no butter or salt.', 'Rehydrate a spoon of dried mealworms in warm water for 5 minutes.', 'Fold the worms through the egg.', 'Cool and serve as an evening snack.'],
      'Treat.'),
    // ---------------- DEER ----------------
    R('deer_browse_bundle', 'Browse Bundle', ['deer'], 3, { ing_hay_loose: 1, ing_apple: 1, ing_oats: 1 }, { hunger: 36, health: 4, fun: 10, bond: 5 },
      ['Fluff a large armful of loose timothy hay into a hay net.', 'Slice an apple thinly, removing the core and seeds.', 'Tuck the apple slices into the hay so they have to browse for them.', 'Sprinkle no more than a small handful of rolled oats on top.'],
      'Deer have delicate rumens: never switch diets suddenly and never feed bread or large amounts of corn.'),
    R('deer_squash_mash', 'Winter Squash Treat', ['deer'], 2, { ing_squash: 1, ing_carrot: 1 }, { hunger: 16, fun: 12, bond: 6, thirst: 4 },
      ['Halve a butternut squash and scoop out the seeds.', 'Bake 40 min at 190 C / 375 F; cool completely.', 'Cut into chunks with a few carrot sticks.', 'Offer by hand, slowly. Do not make a habit of it.'],
      'Occasional treat only.'),
    // ---------------- BIRD ----------------
    R('bird_chop', 'Parrot Chop', ['bird'], 10, { ing_bell_pepper: 1, ing_kale: 1, ing_quinoa: 1, ing_sweet_potato: 1, ing_broccoli: 1 }, { hunger: 34, health: 7, fun: 14, bond: 4 },
      ['Cook 1 cup quinoa and let it cool.', 'Steam one cubed sweet potato until just soft.', 'Finely chop a red bell pepper, a handful of kale and a few broccoli florets (raw is fine).', 'Mix everything; freeze daily portions in an ice-cube tray. Serve thawed, remove after 2-3 hours.'],
      'Never feed avocado, chocolate, onion, garlic, salt, caffeine or fruit pits.'),
    R('bird_millet_apple', 'Millet & Apple Skewer', ['bird'], 4, { ing_millet: 1, ing_apple: 1 }, { hunger: 14, fun: 16, bond: 5 },
      ['Core an apple and remove every seed (seeds contain cyanogenic compounds).', 'Cut into thin wedges.', 'Thread apple wedges onto a stainless bird skewer with a sprig of millet.', 'Hang in the cage; remove leftovers the same day.'],
      'Treat.'),
    R('bird_egg_food', 'Soft Egg Food', ['bird'], 4, { ing_eggs: 1, ing_broccoli: 1, ing_carrot: 1 }, { hunger: 26, health: 6, bond: 3 },
      ['Hard-boil an egg for 12 minutes; crush it finely, shell included (calcium).', 'Grate a little carrot and chop a broccoli floret very finely.', 'Mix together.', 'Serve a teaspoon per small bird; remove after 2 hours.'],
      'Popular for finches and canaries.'),
    // ---------------- SQUIRREL ----------------
    R('squirrel_rehab_plate', 'Squirrel Rehab Plate', ['squirrel'], 3, { ing_kale: 1, ing_squash: 1, ing_sunflower: 1, ing_calcium_powder: 1 }, { hunger: 34, health: 6, fun: 10, bond: 4 },
      ['Offer rodent blocks as the base (from your food stock).', 'Add a handful of chopped kale and raw squash cubes.', 'Add 2-3 unsalted sunflower seeds only, as a reward.', 'Dust the veg with calcium; squirrels easily develop bone disease on nut-heavy diets.'],
      'Nuts and seeds are treats, not meals.'),
    // ---------------- MOUSE / RAT / HAMSTER ----------------
    R('rodent_veggie_chop', 'Tiny Veggie Chop', ['mouse', 'rat', 'hamster'], 6, { ing_carrot: 1, ing_cucumber: 1, ing_broccoli: 1 }, { hunger: 16, thirst: 8, health: 4, fun: 8 },
      ['Dice carrot, cucumber and broccoli into pea-sized pieces.', 'Offer a thumbnail-sized portion per animal.', 'Remove uneaten fresh food after a few hours so it does not spoil in the cage.', 'Store the rest in the fridge for 2 days.'],
      'Introduce new veg slowly to avoid loose stools.'),
    R('rat_breakfast', 'Rat Breakfast Bowl', ['rat', 'mouse'], 3, { ing_oats: 1, ing_blueberries: 1, ing_eggs: 1 }, { hunger: 30, health: 5, fun: 12, bond: 5 },
      ['Cook 1/4 cup rolled oats in water (no milk, no sugar). Cool.', 'Scramble an egg with no butter or salt.', 'Mix a spoon of each with a few halved blueberries.', 'Serve warm-ish. Rats love sharing a bowl.'],
      'Rats can eat a varied diet, but keep sweets rare.'),
    R('hamster_forage', 'Hamster Forage Scatter', ['hamster', 'mouse'], 6, { ing_millet: 1, ing_oats: 1, ing_mealworms_dried: 1 }, { hunger: 24, fun: 16, bond: 3 },
      ['Mix a pinch of millet, a pinch of rolled oats and 2-3 dried mealworms.', 'Scatter it in the bedding instead of the bowl.', 'Hamsters will forage and hoard it.', 'Check the hoard weekly for anything fresh that is rotting.'],
      'Avoid citrus, almonds and sticky foods.'),
    R('rat_veg_cottage', 'Cottage Cheese & Pea Bites', ['rat'], 3, { ing_cottage_cheese: 1, ing_peas: 1 }, { hunger: 18, health: 4, fun: 10, bond: 5 },
      ['Thaw a spoon of peas.', 'Mix with a spoon of low-fat cottage cheese.', 'Serve on a small dish as a protein treat.', 'Twice a week at most.'],
      'Treat.'),
    // ---------------- CHINCHILLA ----------------
    R('chin_hay_nest', 'Timothy Hay Nest', ['chinchilla'], 4, { ing_hay_loose: 1, ing_rose_hip: 1 }, { hunger: 28, health: 6, fun: 12, bond: 5 },
      ['Twist a generous handful of loose timothy hay into a nest shape.', 'Hide a single dried rose hip in the centre.', 'Place in the cage; refresh hay daily.', 'Only one rose hip per week.'],
      'Chinchillas have very sensitive guts: hay first, almost no treats, no fresh fruit.'),
    R('chin_oat_sprinkle', 'Oat Sprinkle on Hay', ['chinchilla'], 4, { ing_hay_loose: 1, ing_oats: 1 }, { hunger: 26, fun: 8, bond: 3 },
      ['Fill the hay rack with fresh timothy hay.', 'Sprinkle no more than half a teaspoon of plain rolled oats over it.', 'Offer in the evening when chinchillas are most active.', 'Do this a couple of times a week at most.'],
      'Treat.'),
    // ---------------- FISH ----------------
    R('fish_pea_treat', 'Blanched Pea Treat', ['fish'], 6, { ing_peas: 1 }, { hunger: 22, health: 6, fun: 8, hygiene: -2 },
      ['Drop a few frozen peas into boiling water for 1 minute.', 'Cool, then pinch off the skins.', 'Squash into tiny pieces.', 'Feed a few pieces to goldfish or koi; remove leftovers after 5 minutes.'],
      'Helps with constipation and swim bladder trouble in goldfish.'),
    R('fish_brine_feast', 'Brine Shrimp Feast', ['fish'], 4, { ing_brine_shrimp: 1 }, { hunger: 24, fun: 14, health: 3, hygiene: -3 },
      ['Thaw one cube of frozen brine shrimp in a cup of tank water.', 'Pour off the melt water (it fouls the tank).', 'Target-feed with a pipette.', 'Feed only what is eaten in 2 minutes.'],
      'Good conditioning food for bettas, tetras and angelfish.'),
    R('fish_zucchini_medallion', 'Zucchini Medallion', ['fish'], 3, { ing_zucchini: 1 }, { hunger: 26, health: 5, fun: 6 },
      ['Slice zucchini into 1 cm rounds.', 'Blanch 2 minutes until slightly soft, cool.', 'Weigh it down with a veggie clip or a stainless fork.', 'Remove after 24 hours. Plecos love it.'],
      'For algae-grazers and goldfish.'),
    // ---------------- SNAKE ----------------
    R('snake_thawed_mouse', 'Properly Thawed Rodent', ['snake'], 1, { ing_frozen_mouse_single: 1 }, { hunger: 85, health: 3, fun: 4 },
      ['Thaw the frozen mouse in a sealed bag in the fridge overnight.', 'Warm the sealed bag in a bowl of warm (not hot) water for 15-20 minutes until body temperature.', 'Never microwave and never feed a partially frozen rodent.', 'Offer with long tongs. Prey should be no wider than the widest part of the snake. Do not handle for 48 hours after.'],
      'Wash hands and tongs afterwards (salmonella).'),
    R('snake_scented_mouse', 'Scented Rodent (for picky eaters)', ['snake'], 1, { ing_frozen_mouse_single: 1, ing_broth: 1 }, { hunger: 80, health: 2, fun: 6 },
      ['Thaw as normal (fridge overnight, then warm water bath in a sealed bag).', 'Dip the head of the prey item briefly into plain unsalted chicken broth to add scent.', 'Wiggle it gently with tongs at dusk.', 'If refused, discard it. Never refreeze.'],
      'A common keeper trick for ball pythons on hunger strike.'),
    R('dog_sweetpotato_chews', 'Dehydrated Sweet Potato Chews', ['dog'], 8, { ing_sweet_potato: 1 }, { hunger: 6, fun: 14, bond: 4 },
      ['Scrub a sweet potato and slice it 1 cm thick (skin on).', 'Lay the slices on a baking tray lined with parchment.', 'Bake at 110 C / 225 F for about 3 hours, turning once, until leathery.', 'Cool fully. Keep in an airtight jar for up to 2 weeks.'],
      'Chew treat. Supervise; give larger slices to large dogs.'),
    R('cat_salmon_flakes', 'Baked Salmon Flakes', ['cat', 'dog'], 4, { ing_salmon: 1 }, { hunger: 22, fun: 12, health: 3, bond: 3 },
      ['Bake a boneless salmon fillet at 190 C / 375 F for 15-18 min until cooked through.', 'Cool and remove any skin and pin bones.', 'Flake into small pieces.', 'Serve a teaspoon or two as a topper. Fridge 2 days.'],
      'Treat or topper. Never raw.'),
    R('bird_sprouts', 'Sprouted Seed Bowl', ['bird'], 6, { ing_quinoa: 1, ing_millet: 1 }, { hunger: 26, health: 6, fun: 8 },
      ['Rinse 2 tbsp raw quinoa and 1 tbsp millet; soak 8 hours in clean water.', 'Drain and rinse twice a day for 1-2 days until tiny tails appear.', 'Rinse very well before serving; discard anything that smells sour.', 'Serve within a day of sprouting.'],
      'Hygiene matters: sprouts can grow bacteria if left wet.'),
    R('rat_veg_pasta', 'Whole-wheat Pasta & Veg (Rats)', ['rat'], 4, { ing_broccoli: 1, ing_peas: 1, ing_carrot: 1 }, { hunger: 26, fun: 10, health: 3, bond: 3 },
      ['Cook a small handful of plain whole-wheat pasta (from your cupboard) without salt.', 'Steam a few peas, broccoli florets and carrot coins.', 'Chop everything small and mix.', 'Serve a spoonful; rats love to carry pasta pieces away.'],
      'Treat portion only.'),
    R('hamster_egg_bites', 'Hamster Egg & Veg Bites', ['hamster', 'mouse'], 4, { ing_eggs: 1, ing_cucumber: 1 }, { hunger: 16, health: 4, fun: 8 },
      ['Hard-boil an egg for 12 minutes and cool.', 'Chop a pea-sized piece of egg white and yolk.', 'Add a thin slice of cucumber.', 'Offer once or twice a week; remove leftovers the same evening.'],
      'Tiny portions: a dwarf hamster is about the size of an egg.'),
    R('fish_daphnia_mix', 'Frozen Daphnia & Shrimp Mix', ['fish'], 6, { ing_brine_shrimp: 1, ing_spinach: 1 }, { hunger: 22, health: 6, fun: 10, hygiene: -2 },
      ['Thaw a cube of frozen brine shrimp in tank water.', 'Blanch one spinach leaf 30 seconds and chop very finely.', 'Mix a pinch of spinach into the shrimp.', 'Target-feed small amounts; it helps digestion.'],
      'Good weekly treat for community fish.'),
    R('raccoon_fruit_hunt', 'Frozen Fruit Hunt', ['raccoon', 'possum'], 6, { ing_blueberries: 1, ing_apple: 1, ing_banana: 1 }, { hunger: 14, fun: 20, thirst: 8, bond: 4 },
      ['Core the apple (discard the seeds) and dice it with the banana.', 'Drop the fruit and a handful of blueberries into an ice-cube tray, top up with water.', 'Freeze overnight.', 'Float the cubes in a shallow tub of water: they will fish them out for ages.'],
      'Enrichment treat. Keep fruit to a small share of the diet.'),
    R('deer_apple_oat', 'Apple-Oat Hand Treats', ['deer'], 6, { ing_apple: 1, ing_oats: 1, ing_carrot: 1 }, { hunger: 12, fun: 14, bond: 7 },
      ['Grate an apple (no seeds) and a carrot.', 'Mix with a handful of rolled oats until it holds together.', 'Press into small balls and air-dry for a few hours.', 'Offer one or two by hand, slowly.'],
      'Treat only. Sudden diet changes upset ruminants.')
  ];
  // Fix: recipe ferret_soup references a placeholder ingredient used only for the description.
  D.recipes.forEach(r => { Object.keys(r.ing).forEach(k => { if (!r.ing[k]) delete r.ing[k]; }); });

  D.recipeById = {};
  D.recipes.forEach(r => {
    D.recipeById[r.id] = r;
    const meal = { id: 'meal_' + r.id, name: r.name, cat: 'meal', price: 0, uses: r.servings, for: r.for, eff: r.eff, desc: 'Home-cooked. ' + r.note };
    D.items.push(meal); D.itemById[meal.id] = meal;
  });
})(window.K);
