// Night Keeper — home-made meal recipes
// These are supplemental meals / treats. Long-term home-made diets must be balanced with a vet or board-certified veterinary nutritionist.
(function (NK) {
  'use strict';
  const R = [
    // ---- DOGS ----
    { id: 'r_dog_turkey_rice', name: 'Turkey, Rice & Veggie Bowl', for: ['dog'], ing: { ing_turkey: 1, ing_brownrice: 1, ing_carrot: 1, ing_peas: 1 },
      steps: ['Brown the turkey in a dry pan, breaking it up; drain the fat.', 'Cook brown rice in plain water (no salt or stock).', 'Steam diced carrots and peas until soft.', 'Mix 1 part turkey : 1 part rice : ½ part veg. Cool to room temperature.'],
      notes: 'No onion, garlic, salt, or seasoning. Fridge 3 days.', eff: { hunger: 55, health: 6, bond: 8, fun: 6 } },
    { id: 'r_dog_chicken_sp', name: 'Chicken & Sweet Potato Stew', for: ['dog'], ing: { ing_chicken: 1, ing_sweetpotato: 1, ing_spinach: 1 },
      steps: ['Simmer the chicken breast in water until cooked through (74 °C / 165 °F).', 'Peel & cube the sweet potato; simmer in the same water 15 min.', 'Shred chicken, wilt spinach in the pot, mash together lightly.', 'Cool fully before serving.'],
      notes: 'Remove all bones. Serve as a topper or occasional meal.', eff: { hunger: 55, health: 7, bond: 8, fun: 5 } },
    { id: 'r_dog_biscuits', name: 'Pumpkin Peanut Butter Biscuits', for: ['dog'], ing: { ing_pumpkin: 1, ing_pb: 1, ing_oats: 1, ing_egg: 1 },
      steps: ['Blend oats into flour.', 'Mix ½ cup pumpkin, 2 tbsp peanut butter, 1 egg, then add oat flour until a dough forms.', 'Roll to 6 mm, cut shapes.', 'Bake 160 °C / 325 °F for 25–30 min until dry.'],
      notes: 'Check the peanut butter label: xylitol (birch sugar) is toxic to dogs.', eff: { hunger: 15, fun: 25, bond: 12 } },
    { id: 'r_dog_pupsicle', name: 'Banana Yogurt Pupsicles', for: ['dog'], ing: { ing_yogurt: 1, ing_banana: 1, ing_blueberry: 1 },
      steps: ['Mash the banana into plain unsweetened yogurt.', 'Stir in a few blueberries.', 'Spoon into an ice-cube tray and freeze 4 h.'],
      notes: 'Treat only. Use plain yogurt with no sweeteners.', eff: { hunger: 10, thirst: 15, fun: 25, bond: 10 } },
    { id: 'r_dog_bland', name: 'Bland Diet (Upset Tummy)', for: ['dog', 'cat'], ing: { ing_chicken: 1, ing_rice: 1 },
      steps: ['Boil skinless, boneless chicken in plain water.', 'Cook white rice soft.', 'Dogs: 1 part chicken : 2 parts rice. Cats: mostly chicken, a little rice.', 'Small frequent meals for 1–3 days.'],
      notes: 'If vomiting/diarrhoea lasts >24 h or there is blood or lethargy, see a vet.', eff: { hunger: 40, health: 12 }, cures: ['tummy'] },
    { id: 'r_dog_beef_mash', name: 'Beef & Pumpkin Mash', for: ['dog'], ing: { ing_beef: 1, ing_pumpkin: 1, ing_brownrice: 1, ing_fishoil: 1 },
      steps: ['Cook the lean beef thoroughly; drain fat.', 'Stir in cooked brown rice and a spoon of pumpkin purée.', 'Add a few drops of fish oil once cooled.'],
      notes: 'Pumpkin purée only – not pie filling (spices & sugar).', eff: { hunger: 55, health: 6, bond: 8 } },

    // ---- CATS ----
    { id: 'r_cat_pate', name: 'Chicken & Pumpkin Pâté', for: ['cat'], ing: { ing_chicken: 1, ing_pumpkin: 1, ing_taurine: 1 },
      steps: ['Poach the chicken until fully cooked.', 'Blend with a teaspoon of pumpkin and a little cooking water to a pâté.', 'Mix in the feline supplement per its label once cooled.'],
      notes: 'Cats are obligate carnivores and need taurine. Use as a topper unless a vet nutritionist balances it.', eff: { hunger: 55, health: 6, bond: 10 } },
    { id: 'r_cat_salmon', name: 'Baked Salmon Bites', for: ['cat', 'dog', 'weasel'], ing: { ing_salmon: 1 },
      steps: ['Bake salmon 200 °C / 400 °F for 12–15 min until it flakes.', 'Remove every bone and the skin.', 'Cut into pea-sized bites; cool.'],
      notes: 'Treat – fish should not be the whole diet. Never raw for cats.', eff: { hunger: 20, fun: 18, bond: 12 } },
    { id: 'r_cat_eggscramble', name: 'Turkey & Egg Scramble', for: ['cat', 'weasel'], ing: { ing_turkey: 1, ing_egg: 1 },
      steps: ['Cook the turkey through.', 'Scramble an egg with no butter, milk, or salt.', 'Combine and chop finely.'],
      notes: 'Fully cook eggs; raw whites block biotin.', eff: { hunger: 45, health: 4, bond: 8 } },

    // ---- FERRETS / WEASELS ----
    { id: 'r_ferret_soup', name: 'Ferret Recovery “Duck Soup”', for: ['weasel'], ing: { ing_chicken: 1, ing_egg: 1, ing_fishoil: 1 },
      steps: ['Cook chicken thoroughly; blend with warm water into a smooth gruel.', 'Add a cooked egg yolk and a drop of fish oil.', 'Serve warm from a spoon or syringe.'],
      notes: 'Classic gruel for sick or old ferrets. No fruit, grains or sugar.', eff: { hunger: 50, health: 14, bond: 10 } },

    // ---- RACCOON / OPOSSUM ----
    { id: 'r_omni_medley', name: 'Omnivore Night Medley', for: ['raccoon', 'opossum'], ing: { ing_egg: 1, ing_chicken: 1, ing_blueberry: 1, ing_kale: 1 },
      steps: ['Hard-boil the egg; chop with shell for calcium (opossums) or peeled (raccoons).', 'Dice cooked chicken.', 'Add blueberries and chopped leafy greens.'],
      notes: 'Wildlife: rehabbers only in most regions. No grapes/raisins, chocolate or onion.', eff: { hunger: 50, health: 6, fun: 8, bond: 6 } },
    { id: 'r_possum_calcium', name: 'Possum Calcium Plate', for: ['opossum'], ing: { ing_insects: 1, ing_kale: 1, ing_calcium: 1, ing_apple: 1 },
      steps: ['Lightly dust mealworms with calcium powder.', 'Add chopped kale and a few small apple pieces (no seeds).', 'Serve at dusk.'],
      notes: 'Opossums are prone to metabolic bone disease – calcium matters.', eff: { hunger: 45, health: 10, bond: 6 } },

    // ---- DEER ----
    { id: 'r_deer_browse', name: 'Browse Bundle', for: ['deer'], ing: { ing_browse: 1, ing_apple: 1, ing_hay: 1 },
      steps: ['Bundle fresh willow/maple branches with leaves.', 'Hang at head height.', 'Offer a few thin apple slices as a treat only.'],
      notes: 'Never switch deer suddenly to corn or bread – it can cause fatal rumen acidosis.', eff: { hunger: 45, health: 6, fun: 10, bond: 6 } },

    // ---- BIRDS ----
    { id: 'r_bird_bread', name: 'Birdie Bread', for: ['bird'], ing: { ing_cornmeal: 1, ing_egg: 1, ing_carrot: 1, ing_spinach: 1 },
      steps: ['Mix 1 cup cornmeal with 1 egg (crushed shell optional for calcium) and ½ cup water.', 'Fold in finely grated carrot and chopped spinach.', 'Bake 180 °C / 350 °F ~20 min; cool, cube & freeze.'],
      notes: 'No salt, sugar, avocado, chocolate, caffeine. Never cook with non-stick (PTFE) pans near birds.', eff: { hunger: 45, health: 6, bond: 8 } },
    { id: 'r_bird_chop', name: 'Rainbow Veggie Chop', for: ['bird', 'hamster', 'rat', 'mouse'], ing: { ing_quinoa: 1, ing_broccoli: 1, ing_carrot: 1, ing_kale: 1 },
      steps: ['Cook quinoa and cool.', 'Finely dice broccoli, carrot and greens.', 'Mix ~70% veg, 30% quinoa. Serve a teaspoon to small pets.'],
      notes: 'Freeze portions in ice-cube trays.', eff: { hunger: 40, health: 8, fun: 8 } },

    // ---- SQUIRREL ----
    { id: 'r_squirrel_plate', name: 'Squirrel Forage Plate', for: ['squirrel'], ing: { ing_kale: 1, ing_carrot: 1, ing_blueberry: 1, ing_calcium: 1 },
      steps: ['Lab block as the base diet.', 'Add chopped greens and a small carrot piece.', 'Dust with calcium; a few blueberries.'],
      notes: 'Limit nuts, corn and seeds – they cause calcium deficiency.', eff: { hunger: 40, health: 8, fun: 10 } },

    // ---- RATS / MICE / HAMSTERS ----
    { id: 'r_rat_mash', name: 'Rat Power Mash', for: ['rat', 'mouse'], ing: { ing_brownrice: 1, ing_egg: 1, ing_peas: 1 },
      steps: ['Cook brown rice soft.', 'Add chopped hard-boiled egg and thawed peas.', 'Serve a tablespoon per rat.'],
      notes: 'Avoid raw dry beans, green potato, citrus for males, and sticky foods.', eff: { hunger: 45, health: 6, bond: 8 } },
    { id: 'r_mouse_millet', name: 'Millet Nibble Mix', for: ['mouse', 'hamster', 'bird'], ing: { ing_millet: 1, ing_oats: 1, ing_carrot: 1 },
      steps: ['Combine millet and rolled oats.', 'Add tiny grated carrot.', 'Scatter for foraging.'],
      notes: 'Treat mix – the lab block/pellet remains the staple.', eff: { hunger: 25, fun: 15, bond: 5 } },
    { id: 'r_hamster_nibbles', name: 'Hamster Egg & Veg Nibbles', for: ['hamster'], ing: { ing_egg: 1, ing_broccoli: 1, ing_carrot: 1 },
      steps: ['Hard-boil an egg; take a pea-sized piece.', 'Add a broccoli floret and a carrot sliver.', 'Remove uneaten fresh food after a few hours.'],
      notes: 'No citrus, onion, garlic or almonds. Watch cheek pouches for hoarded fresh food.', eff: { hunger: 35, health: 6, bond: 8 } },

    // ---- CHINCHILLA ----
    { id: 'r_chin_rosehip', name: 'Rose Hip & Hay Cubes', for: ['chinchilla'], ing: { ing_rosehip: 1, ing_hay: 1 },
      steps: ['Chop timothy hay finely.', 'Press with a crushed dried rose hip and a few drops of water into cubes.', 'Dry thoroughly overnight; 1 cube max per day.'],
      notes: 'Chinchillas have sensitive guts: no fresh fruit, nuts or sugary treats.', eff: { hunger: 30, health: 6, fun: 10, bond: 8 } },

    // ---- FISH ----
    { id: 'r_fish_gel', name: 'Homemade Gel Food', for: ['fish'], ing: { ing_shrimp: 1, ing_peas: 1, ing_spinach: 1, ing_gelatin: 1 },
      steps: ['Blanch spinach and peas; peel peas.', 'Blend with cooked shrimp into a paste.', 'Dissolve gelatin in hot water, mix in, set in a thin sheet in the fridge.', 'Cut into bite-size cubes; freeze extras.'],
      notes: 'Feed only what is eaten in 2 minutes; remove leftovers.', eff: { hunger: 50, health: 8, fun: 6 } },
    { id: 'r_fish_peas', name: 'Shelled Peas (Goldfish)', for: ['fish'], ing: { ing_peas: 1 },
      steps: ['Boil or microwave a few peas until soft.', 'Pop off the skins.', 'Crush into fish-mouth pieces.'],
      notes: 'Great for goldfish digestion & swim bladder issues.', eff: { hunger: 25, health: 10 }, cures: ['tummy'] },

    // ---- SNAKES ----
    { id: 'r_snake_prep', name: 'Frozen-Thawed Prey Prep', for: ['snake'], ing: { ing_dummy_mice: 0 },
      useItem: 'food_frozen_mice',
      steps: ['Thaw the rodent in the fridge overnight (sealed bag).', 'Warm the bag in warm water to ~38 °C (100 °F) – never microwave.', 'Offer with long tongs at dusk.', 'Don’t handle the snake for 48 h after feeding.'],
      notes: 'Prey should be no wider than the widest part of the snake.', eff: { hunger: 85, health: 6, bond: 4 } }
  ];
  R.forEach(r => { if (r.ing.ing_dummy_mice !== undefined) r.ing = { food_frozen_mice: 1 }; });
  NK.Recipes = { ALL: R, forSpecies: (sp) => R.filter(r => r.for.includes(sp)) };
})(window.NK);
