// Night Keeper — store items
(function (NK) {
  'use strict';
  // effect keys: hunger, thirst, hygiene, fun, energy, health, bond ; for: species list ('*' = all)
  const I = [
    // Pet food
    { id: 'food_cat', cat: 'food', name: 'Premium Cat Food', price: 12, for: ['cat'], eff: { hunger: 45, health: 2 }, desc: 'Complete & balanced wet food with taurine.' },
    { id: 'food_dog', cat: 'food', name: 'Premium Dog Food', price: 14, for: ['dog'], eff: { hunger: 45, health: 2 }, desc: 'Complete & balanced kibble for all life stages.' },
    { id: 'food_omni', cat: 'food', name: 'Omnivore Wildlife Mix', price: 16, for: ['raccoon', 'opossum'], eff: { hunger: 40, health: 2 }, desc: 'Rehab-formula mix: protein, produce and calcium.' },
    { id: 'food_ferret', cat: 'food', name: 'Ferret & Mustelid Kibble', price: 15, for: ['weasel'], eff: { hunger: 45, health: 2 }, desc: 'High-protein, low-fibre food for obligate carnivores.' },
    { id: 'food_deer', cat: 'food', name: 'Deer Browse Pellets', price: 18, for: ['deer'], eff: { hunger: 40, health: 2 }, desc: 'High-fibre ruminant pellets for browsers.' },
    { id: 'food_bird', cat: 'food', name: 'Avian Pellets & Seed', price: 10, for: ['bird'], eff: { hunger: 45, health: 2 }, desc: 'Formulated pellets with a little seed.' },
    { id: 'food_rodent', cat: 'food', name: 'Lab Block (Rodent)', price: 8, for: ['mouse', 'rat', 'hamster', 'squirrel'], eff: { hunger: 45, health: 2 }, desc: 'Nutritionally complete rodent block.' },
    { id: 'food_chin', cat: 'food', name: 'Chinchilla Pellets + Timothy Hay', price: 12, for: ['chinchilla'], eff: { hunger: 45, health: 3 }, desc: 'Unlimited hay keeps their teeth worn down.' },
    { id: 'food_fish', cat: 'food', name: 'Fish Flakes & Pellets', price: 6, for: ['fish'], eff: { hunger: 50, health: 1 }, desc: 'Feed only what is eaten in ~2 minutes.' },
    { id: 'food_frozen_mice', cat: 'food', name: 'Frozen Feeder Mice (5)', price: 15, for: ['snake'], eff: { hunger: 80, health: 3 }, desc: 'Thaw fully & warm. Never feed live prey.' },
    { id: 'treat_generic', cat: 'food', name: 'Species-Safe Treats', price: 5, for: ['*'], eff: { hunger: 8, fun: 12, bond: 4 }, desc: 'Tiny rewards. Keep treats under 10% of diet.' },

    // Supplies
    { id: 'toy_ball', cat: 'supplies', name: 'Squeaky Ball', price: 6, for: ['dog', 'cat', 'raccoon', 'weasel'], eff: { fun: 35, energy: -10, bond: 5 }, reusable: true, desc: 'Reusable. Play to raise fun.' },
    { id: 'toy_wand', cat: 'supplies', name: 'Feather Wand', price: 7, for: ['cat', 'weasel', 'bird'], eff: { fun: 35, energy: -8, bond: 5 }, reusable: true, desc: 'Reusable. Hunting play.' },
    { id: 'toy_wheel', cat: 'supplies', name: 'Silent Exercise Wheel', price: 18, for: ['hamster', 'mouse', 'rat', 'chinchilla', 'squirrel'], eff: { fun: 30, energy: -12 }, reusable: true, desc: 'Reusable. Solid surface wheel.' },
    { id: 'toy_mirror', cat: 'supplies', name: 'Foraging Toy', price: 9, for: ['bird', 'raccoon', 'opossum', 'deer', 'fish', 'snake'], eff: { fun: 28, bond: 3 }, reusable: true, desc: 'Reusable enrichment puzzle.' },
    { id: 'groom_kit', cat: 'supplies', name: 'Grooming Kit', price: 14, for: ['*'], eff: { hygiene: 50, bond: 3 }, uses: 5, desc: '5 uses. Brush, wipes, nail file.' },
    { id: 'dust_bath', cat: 'supplies', name: 'Chinchilla Dust Bath', price: 9, for: ['chinchilla'], eff: { hygiene: 70, fun: 15 }, uses: 4, desc: 'Never bathe chinchillas in water.' },
    { id: 'water_cond', cat: 'supplies', name: 'Water Conditioner', price: 8, for: ['fish'], eff: { hygiene: 70, health: 5 }, uses: 4, desc: 'For partial water changes.' },
    { id: 'litter', cat: 'supplies', name: 'Litter / Bedding Refill', price: 10, for: ['*'], eff: { hygiene: 40 }, uses: 3, desc: '3 uses. Cleans the enclosure.' },
    { id: 'batteries', cat: 'supplies', name: 'Flashlight Batteries', price: 5, for: [], player: 'battery', desc: 'Refills your flashlight.' },
    { id: 'candle', cat: 'supplies', name: 'Blessed Candle', price: 8, for: [], player: 'sanity', desc: 'Light it to steady your nerves (+40 sanity).' },

    // Medicine
    { id: 'med_firstaid', cat: 'medicine', name: 'First Aid Kit', price: 25, for: ['*'], eff: { health: 35 }, cures: ['wound'], desc: 'Treats minor wounds, restores health.' },
    { id: 'med_antiparasitic', cat: 'medicine', name: 'Antiparasitic', price: 22, for: ['*'], eff: { health: 15 }, cures: ['parasites'], desc: 'Vet-prescribed parasite control.' },
    { id: 'med_probiotic', cat: 'medicine', name: 'Probiotic Paste', price: 15, for: ['*'], eff: { health: 10, hunger: 5 }, cures: ['tummy'], desc: 'Settles upset stomachs.' },
    { id: 'med_antibiotic', cat: 'medicine', name: 'Prescribed Antibiotics', price: 35, for: ['*'], eff: { health: 20 }, cures: ['infection'], desc: 'Clears bacterial infections.' },
    { id: 'med_vitamins', cat: 'medicine', name: 'Species Vitamins', price: 12, for: ['*'], eff: { health: 12, energy: 10 }, desc: 'Daily supplement.' },

    // Ingredients (for recipes)
    { id: 'ing_chicken', cat: 'ingredients', name: 'Chicken Breast', price: 6 },
    { id: 'ing_turkey', cat: 'ingredients', name: 'Lean Ground Turkey', price: 6 },
    { id: 'ing_beef', cat: 'ingredients', name: 'Lean Ground Beef', price: 7 },
    { id: 'ing_salmon', cat: 'ingredients', name: 'Salmon Fillet', price: 9 },
    { id: 'ing_egg', cat: 'ingredients', name: 'Eggs', price: 3 },
    { id: 'ing_rice', cat: 'ingredients', name: 'White Rice', price: 2 },
    { id: 'ing_brownrice', cat: 'ingredients', name: 'Brown Rice', price: 3 },
    { id: 'ing_sweetpotato', cat: 'ingredients', name: 'Sweet Potato', price: 2 },
    { id: 'ing_pumpkin', cat: 'ingredients', name: 'Plain Pumpkin Purée', price: 3 },
    { id: 'ing_peas', cat: 'ingredients', name: 'Green Peas', price: 2 },
    { id: 'ing_carrot', cat: 'ingredients', name: 'Carrots', price: 2 },
    { id: 'ing_spinach', cat: 'ingredients', name: 'Spinach', price: 2 },
    { id: 'ing_broccoli', cat: 'ingredients', name: 'Broccoli', price: 2 },
    { id: 'ing_blueberry', cat: 'ingredients', name: 'Blueberries', price: 4 },
    { id: 'ing_apple', cat: 'ingredients', name: 'Apple', price: 2 },
    { id: 'ing_banana', cat: 'ingredients', name: 'Banana', price: 2 },
    { id: 'ing_yogurt', cat: 'ingredients', name: 'Plain Unsweetened Yogurt', price: 3 },
    { id: 'ing_pb', cat: 'ingredients', name: 'Peanut Butter (xylitol-free)', price: 4 },
    { id: 'ing_oats', cat: 'ingredients', name: 'Rolled Oats', price: 2 },
    { id: 'ing_cornmeal', cat: 'ingredients', name: 'Cornmeal', price: 2 },
    { id: 'ing_quinoa', cat: 'ingredients', name: 'Quinoa', price: 4 },
    { id: 'ing_gelatin', cat: 'ingredients', name: 'Unflavoured Gelatin', price: 3 },
    { id: 'ing_shrimp', cat: 'ingredients', name: 'Shrimp', price: 7 },
    { id: 'ing_rosehip', cat: 'ingredients', name: 'Dried Rose Hips', price: 5 },
    { id: 'ing_hay', cat: 'ingredients', name: 'Timothy Hay', price: 4 },
    { id: 'ing_browse', cat: 'ingredients', name: 'Fresh Browse (willow/maple)', price: 4 },
    { id: 'ing_millet', cat: 'ingredients', name: 'Millet', price: 2 },
    { id: 'ing_kale', cat: 'ingredients', name: 'Kale / Leafy Greens', price: 2 },
    { id: 'ing_insects', cat: 'ingredients', name: 'Dried Mealworms', price: 5 },
    { id: 'ing_calcium', cat: 'ingredients', name: 'Calcium Powder', price: 4 },
    { id: 'ing_taurine', cat: 'ingredients', name: 'Feline Supplement (taurine)', price: 6 },
    { id: 'ing_fishoil', cat: 'ingredients', name: 'Fish Oil', price: 5 }
  ];
  const BY_ID = {}; I.forEach(i => BY_ID[i.id] = i);
  NK.Items = {
    ALL: I, BY_ID,
    CATS: [['food', 'Pet Food'], ['supplies', 'Supplies'], ['medicine', 'Medicine'], ['ingredients', 'Ingredients']],
    fits(item, species) { return item.for && (item.for.includes('*') || item.for.includes(species)); }
  };
})(window.NK);
