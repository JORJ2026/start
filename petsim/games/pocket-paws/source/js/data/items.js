// Store catalog. effects apply to pet stats. diet = which diet tags can use it (food); species = which species (toys/care).
(function () {
  const PS = window.PS;
  const I = (id, name, icon, price, cat, o = {}) => Object.assign({ id, name, icon, price, cat }, o);
  const ALL = ['all'];

  const items = [
    // ---------- Food ----------
    I('kibble_dog', 'Premium Dog Kibble', '🥣', 12, 'food', { diet: ['dog'], effects: { hunger: 35, health: 2 } }),
    I('treat_dog', 'Peanut-Butter Biscuit', '🦴', 6, 'food', { diet: ['dog'], treat: true, effects: { hunger: 10, fun: 10, bond: 2 } }),
    I('kibble_cat', 'Grain-free Cat Kibble', '🥣', 12, 'food', { diet: ['cat'], effects: { hunger: 32, health: 2 } }),
    I('wet_cat', 'Salmon Pâté (Wet Food)', '🥫', 9, 'food', { diet: ['cat', 'carnivore_small'], effects: { hunger: 30, thirst: 15, fun: 5 } }),
    I('tuna_treat', 'Tuna Flake Treats', '🐟', 6, 'food', { diet: ['cat'], treat: true, effects: { hunger: 8, fun: 12, bond: 2 } }),
    I('ferret_kibble', 'High-protein Ferret Kibble', '🍖', 14, 'food', { diet: ['carnivore_small'], effects: { hunger: 38, health: 2 } }),
    I('omnivore_chow', 'Wildlife Omnivore Chow', '🍲', 14, 'food', { diet: ['omnivore'], effects: { hunger: 35, health: 3 } }),
    I('insect_mix', 'Dried Mealworms & Crickets', '🐛', 8, 'food', { diet: ['omnivore', 'bird', 'rodent', 'carnivore_small', 'insect'], effects: { hunger: 15, fun: 8, health: 2 } }),
    I('fruit_medley', 'Fresh Fruit Medley', '🍓', 7, 'food', { diet: ['omnivore', 'bird', 'squirrel', 'browser', 'primate', 'pig'], effects: { hunger: 15, thirst: 10, fun: 6 } }),
    I('deer_pellets', 'Browse Pellets', '🌾', 15, 'food', { diet: ['browser'], effects: { hunger: 40, health: 2 } }),
    I('acorns', 'Bag of Acorns', '🌰', 6, 'food', { diet: ['nuts', 'browser'], effects: { hunger: 20, fun: 10 } }),
    I('nut_mix', 'Unsalted Nut Mix', '🥜', 9, 'food', { diet: ['nuts', 'bird', 'rodent'], effects: { hunger: 25, fun: 6 } }),
    I('seed_mix', 'Seed & Pellet Blend', '🌻', 8, 'food', { diet: ['seed', 'rodent'], effects: { hunger: 28, health: 1 } }),
    I('rodent_blocks', 'Lab-block Pellets', '🧱', 8, 'food', { diet: ['rodent'], effects: { hunger: 34, health: 3 } }),
    I('timothy_hay', 'Timothy Hay Bale', '🌿', 10, 'food', { diet: ['herbivore_small', 'browser', 'rodent', 'equine'], effects: { hunger: 30, health: 4 } }),
    I('chin_pellets', 'Chinchilla Pellets', '🟤', 11, 'food', { diet: ['herbivore_small'], effects: { hunger: 32, health: 3 } }),
    I('flakes', 'Tropical Fish Flakes', '🫙', 5, 'food', { diet: ['fish'], effects: { hunger: 30 } }),
    I('bloodworms', 'Frozen Bloodworms', '🪱', 8, 'food', { diet: ['fish', 'axolotl'], effects: { hunger: 25, fun: 10, health: 2 } }),
    I('frozen_mouse', 'Frozen-thawed Mouse', '🧊', 10, 'food', { diet: ['snake'], effects: { hunger: 70, health: 3 } }),
    I('frozen_rat', 'Frozen-thawed Rat Pup', '🧊', 14, 'food', { diet: ['snake'], effects: { hunger: 90, health: 4 } }),
    // v3 foods for the new animals
    I('primate_biscuit', 'Primate Biscuits', '🍪', 14, 'food', { diet: ['primate'], effects: { hunger: 34, health: 3 } }),
    I('browse_bundle', 'Leafy Browse Bundle', '🌿', 12, 'food', { diet: ['browse', 'browser', 'primate'], effects: { hunger: 28, fun: 8, health: 2 } }),
    I('gum_nectar', 'Gum Arabic & Nectar Cup', '🍯', 10, 'food', { diet: ['primate'], treat: true, effects: { hunger: 12, fun: 14, bond: 2 } }),
    I('banana_bunch', 'Banana Bunch (treat)', '🍌', 6, 'food', { diet: ['primate', 'pig'], treat: true, effects: { hunger: 14, fun: 12, bond: 2 } }),
    I('rabbit_pellets', 'Timothy Rabbit Pellets', '🥕', 10, 'food', { diet: ['rabbit'], effects: { hunger: 30, health: 3 } }),
    I('cavy_pellets', 'Guinea Pig Pellets + Vitamin C', '🍊', 10, 'food', { diet: ['cavy'], effects: { hunger: 30, health: 5 } }),
    I('leafy_greens', 'Fresh Leafy Greens', '🥬', 6, 'food', { diet: ['greens', 'herbivore_small'], effects: { hunger: 18, thirst: 10, health: 3 } }),
    I('hedgehog_kibble', 'Hedgehog Kibble', '🦔', 12, 'food', { diet: ['insectivore'], effects: { hunger: 34, health: 2 } }),
    I('live_bugs', 'Calcium-dusted Crickets', '🦗', 8, 'food', { diet: ['insect', 'reptile', 'amphibian', 'insectivore'], effects: { hunger: 26, fun: 12, health: 3 } }),
    I('fox_food', 'Canid Raw-blend Patties', '🥩', 14, 'food', { diet: ['canid', 'carnivore_small'], effects: { hunger: 38, health: 3 } }),
    I('turtle_pellets', 'Turtle & Tortoise Pellets', '🐢', 10, 'food', { diet: ['turtle'], effects: { hunger: 30, health: 3 } }),
    I('reptile_salad', 'Reptile Salad (squash & greens)', '🥗', 8, 'food', { diet: ['reptile', 'turtle', 'greens'], effects: { hunger: 24, thirst: 8, health: 3 } }),
    I('axolotl_pellets', 'Sinking Axolotl Pellets', '⚫', 9, 'food', { diet: ['axolotl'], effects: { hunger: 32, health: 2 } }),
    I('earthworms', 'Live Earthworms', '🪱', 7, 'food', { diet: ['axolotl', 'amphibian', 'insectivore', 'turtle'], effects: { hunger: 26, fun: 10, health: 2 } }),
    I('pony_nuts', 'Meadow Hay & Pony Nuts', '🌾', 16, 'food', { diet: ['equine'], effects: { hunger: 40, health: 3 } }),
    I('carrot_treat', 'Carrot & Apple Slices', '🥕', 5, 'food', { diet: ['equine', 'rabbit', 'pig'], treat: true, effects: { hunger: 8, fun: 12, bond: 2 } }),
    I('pig_pellets', 'Mini Pig Pellets', '🐖', 12, 'food', { diet: ['pig'], effects: { hunger: 36, health: 3 } }),
    I('fish_platter', 'Fresh Fish & Crayfish', '🦞', 16, 'food', { diet: ['otter', 'fish_eater'], effects: { hunger: 40, fun: 6, health: 3 } }),

    // ---------- Ingredients (for the kitchen) ----------
    I('chicken', 'Chicken Breast', '🍗', 5, 'ingredient'), I('turkey', 'Lean Ground Turkey', '🦃', 5, 'ingredient'),
    I('salmon', 'Salmon Fillet', '🍣', 7, 'ingredient'), I('sardine', 'Sardines in Water', '🐟', 4, 'ingredient'),
    I('white_fish', 'White Fish (Cod)', '🐠', 5, 'ingredient'), I('shrimp', 'Raw Shrimp', '🦐', 5, 'ingredient'),
    I('egg', 'Egg', '🥚', 2, 'ingredient'), I('chicken_heart', 'Chicken Hearts', '❤️', 4, 'ingredient'),
    I('rice', 'Brown Rice', '🍚', 2, 'ingredient'), I('quinoa', 'Quinoa', '🌾', 3, 'ingredient'),
    I('oats', 'Rolled Oats', '🥣', 2, 'ingredient'), I('cornmeal', 'Cornmeal', '🌽', 2, 'ingredient'),
    I('pumpkin', 'Plain Pumpkin Purée', '🎃', 3, 'ingredient'), I('sweet_potato', 'Sweet Potato', '🍠', 2, 'ingredient'),
    I('carrot', 'Carrot', '🥕', 1, 'ingredient'), I('peas', 'Green Peas', '🫛', 2, 'ingredient'),
    I('spinach', 'Spinach', '🥬', 2, 'ingredient'), I('kale', 'Kale', '🥬', 2, 'ingredient'),
    I('broccoli', 'Broccoli', '🥦', 2, 'ingredient'), I('cucumber', 'Cucumber', '🥒', 1, 'ingredient'),
    I('bell_pepper', 'Red Bell Pepper', '🫑', 2, 'ingredient'), I('squash', 'Butternut Squash', '🎃', 3, 'ingredient'),
    I('blueberry', 'Blueberries', '🫐', 3, 'ingredient'), I('apple', 'Apple (seeds removed)', '🍎', 2, 'ingredient'),
    I('banana', 'Banana', '🍌', 1, 'ingredient'), I('peanut_butter', 'Xylitol-free Peanut Butter', '🥜', 4, 'ingredient'),
    I('walnut', 'Unsalted Walnuts', '🌰', 3, 'ingredient'), I('hay', 'Timothy Hay (handful)', '🌿', 1, 'ingredient'),
    I('rosehip', 'Dried Rose Hips', '🌹', 3, 'ingredient'), I('dandelion', 'Dried Dandelion Leaves', '🌼', 2, 'ingredient'),
    I('gelatin', 'Unflavored Gelatin', '🧂', 2, 'ingredient'), I('calcium', 'Calcium Powder', '🧂', 3, 'ingredient'),
    I('taurine', 'Vet Cat-diet Supplement (taurine)', '💊', 6, 'ingredient'), I('frozen_rodent', 'Frozen Rodent (sized)', '🧊', 8, 'ingredient'),
    I('papaya', 'Papaya', '🥭', 3, 'ingredient'), I('mealworm', 'Live Mealworms', '🐛', 3, 'ingredient'),
    I('earthworm', 'Earthworms', '🪱', 3, 'ingredient'), I('collard', 'Collard Greens', '🥬', 2, 'ingredient'),
    I('cilantro', 'Fresh Cilantro', '🌿', 1, 'ingredient'), I('mango', 'Mango', '🥭', 3, 'ingredient'),

    // ---------- Toys ----------
    I('ball', 'Bouncy Ball', '⚾', 15, 'toy', { species: ['dog', 'cat', 'raccoon', 'weasel', 'fox', 'otter', 'chimp', 'pig'], effects: { fun: 35, energy: -10 } }),
    I('rope', 'Tug Rope', '🪢', 18, 'toy', { species: ['dog'], effects: { fun: 40, energy: -12, bond: 3 } }),
    I('wand', 'Feather Wand', '🪶', 16, 'toy', { species: ['cat', 'weasel'], effects: { fun: 40, energy: -10, bond: 3 } }),
    I('puzzle', 'Puzzle Feeder', '🧩', 30, 'toy', { species: ['dog', 'cat', 'raccoon', 'possum', 'rat', 'bird', 'squirrel', 'chimp', 'monkey', 'ape', 'lemur', 'pig', 'fox', 'otter'], effects: { fun: 45, hunger: 5 } }),
    I('tunnel', 'Crinkle Tunnel', '🌀', 22, 'toy', { species: ['cat', 'weasel', 'rat', 'mouse', 'hamster', 'chinchilla', 'rabbit', 'guineapig', 'hedgehog', 'otter'], effects: { fun: 38, energy: -8 } }),
    I('wheel', 'Silent Spinner Wheel', '🎡', 28, 'toy', { species: ['hamster', 'mouse', 'rat', 'chinchilla', 'hedgehog'], effects: { fun: 45, energy: -15 } }),
    I('bell', 'Bird Bell & Mirror', '🔔', 12, 'toy', { species: ['bird'], effects: { fun: 35 } }),
    I('foraging', 'Foraging Box', '📦', 20, 'toy', { species: ['bird', 'squirrel', 'raccoon', 'possum', 'rat', 'deer', 'chimp', 'monkey', 'ape', 'lemur', 'rabbit', 'guineapig', 'hedgehog', 'pig'], effects: { fun: 40, hunger: 5 } }),
    I('lick_mat', 'Salt & Mineral Lick', '🧂', 25, 'toy', { species: ['deer', 'chinchilla', 'pony'], effects: { fun: 25, health: 5 } }),
    I('bubbler', 'Air Bubbler Stone', '🫧', 18, 'toy', { species: ['fish', 'axolotl'], effects: { fun: 30, hygiene: 10 } }),
    I('rope_net', 'Climbing Net & Hammock', '🕸️', 32, 'toy', { species: ['chimp', 'monkey', 'ape', 'lemur'], effects: { fun: 45, energy: -12, bond: 2 } }),
    I('ice_block', 'Frozen Fruit Ice Block', '🧊', 14, 'toy', { species: ['chimp', 'monkey', 'ape', 'lemur', 'pig', 'otter', 'fox'], effects: { fun: 38, thirst: 12, hunger: 4 } }),
    I('mirror_board', 'Puzzle Board & Mirror', '🪞', 26, 'toy', { species: ['chimp', 'ape', 'monkey'], effects: { fun: 42, bond: 3 } }),
    I('dig_box', 'Dig Box', '🏖️', 20, 'toy', { species: ['rabbit', 'fox', 'hedgehog', 'pig', 'dog'], effects: { fun: 38, hygiene: -4 } }),
    I('chew_sticks', 'Apple-wood Chew Sticks', '🪵', 8, 'toy', { species: ['rabbit', 'guineapig', 'chinchilla', 'hamster', 'rat', 'mouse'], effects: { fun: 22, health: 3 } }),
    I('slide_pool', 'Splash Pool & Slide', '🛝', 40, 'toy', { species: ['otter', 'pig', 'dog'], effects: { fun: 48, energy: -14, hygiene: 8 } }),
    I('bask_rock', 'Basking Rock & Heat Lamp', '🪨', 28, 'toy', { species: ['lizard', 'turtle', 'snake'], effects: { fun: 30, energy: 15, health: 3 } }),
    I('jolly_ball', 'Jolly Ball', '🔴', 22, 'toy', { species: ['pony', 'pig', 'dog'], effects: { fun: 40, energy: -10 } }),
    I('hide', 'Cozy Hide & Climbing Branch', '🪵', 24, 'toy', { species: ['snake', 'possum', 'squirrel', 'bird', 'hamster', 'lizard', 'frog', 'turtle', 'axolotl', 'hedgehog', 'guineapig', 'lemur'], effects: { fun: 35, energy: 5 } }),

    // ---------- Care ----------
    I('shampoo', 'Gentle Pet Shampoo', '🧴', 10, 'care', { species: ['dog', 'cat', 'raccoon', 'possum', 'weasel', 'deer', 'fox', 'pig', 'pony'], effects: { hygiene: 50 } }),
    I('brush', 'Slicker Brush', '🪮', 14, 'care', { species: ['dog', 'cat', 'chinchilla', 'weasel', 'raccoon', 'deer', 'rabbit', 'guineapig', 'fox', 'chimp', 'monkey', 'ape', 'lemur', 'otter'], effects: { hygiene: 25, bond: 4, fun: 5 } }),
    I('dust', 'Chinchilla Dust Bath', '⏳', 12, 'care', { species: ['chinchilla', 'hamster'], effects: { hygiene: 55, fun: 15 } }),
    I('tank_kit', 'Water-change Kit & Conditioner', '🪣', 12, 'care', { species: ['fish', 'axolotl', 'turtle', 'frog'], effects: { hygiene: 60, health: 4 } }),
    I('substrate', 'Fresh Bedding / Substrate', '🪨', 10, 'care', { species: ['snake', 'hamster', 'mouse', 'rat', 'squirrel', 'possum', 'bird', 'rabbit', 'guineapig', 'hedgehog', 'lizard', 'frog', 'turtle'], effects: { hygiene: 50 } }),
    I('mister', 'Humidity Mister', '💦', 15, 'care', { species: ['snake', 'bird', 'frog', 'lizard', 'turtle'], effects: { hygiene: 20, health: 6, thirst: 15 } }),
    I('hoof_kit', 'Hoof Pick & Curry Comb', '🧹', 16, 'care', { species: ['pony', 'pig'], effects: { hygiene: 40, bond: 4, health: 3 } }),
    I('nail_kit', 'Nail Trimmers', '✂️', 12, 'care', { species: ['rabbit', 'guineapig', 'hedgehog', 'dog', 'cat', 'pig', 'turtle'], effects: { hygiene: 15, health: 5 } }),
    I('uvb_lamp', 'UVB Lamp Refresh', '💡', 20, 'care', { species: ['lizard', 'turtle'], effects: { health: 18, energy: 10 } }),
    I('vitamins', 'Species Vitamins', '💊', 18, 'care', { species: ALL, effects: { health: 15 } }),
    I('first_aid', 'Vet First-aid Kit', '🩹', 35, 'care', { species: ALL, effects: { health: 40 }, cures: 'mild' }),

    // ---------- Accessories ----------
    I('hat_bow', 'Polka-dot Bow', '🎀', 25, 'wear', { slot: 'hat', model: 'bow', color: '#ff6fa8' }),
    I('hat_party', 'Party Hat', '🥳', 25, 'wear', { slot: 'hat', model: 'party', color: '#5ac8fa' }),
    I('hat_crown', 'Tiny Crown', '👑', 60, 'wear', { slot: 'hat', model: 'crown', color: '#ffd23a' }),
    I('hat_beanie', 'Knit Beanie', '🧶', 30, 'wear', { slot: 'hat', model: 'beanie', color: '#e85a4a' }),
    I('hat_flower', 'Flower Crown', '🌸', 35, 'wear', { slot: 'hat', model: 'flower', color: '#ffb3d1' }),
    I('hat_top', 'Dapper Top Hat', '🎩', 45, 'wear', { slot: 'hat', model: 'top', color: '#2a2a32' }),
    I('hat_leaf', 'Leaf Hat', '🍃', 15, 'wear', { slot: 'hat', model: 'leaf', color: '#6ac24a' }),
    I('hat_cowboy', 'Tiny Cowboy Hat', '🤠', 40, 'wear', { slot: 'hat', model: 'cowboy', color: '#b8783a' }),
    I('hat_wizard', 'Wizard Hat', '🧙', 50, 'wear', { slot: 'hat', model: 'wizard', color: '#6a4ac8' }),
    I('hat_halo', 'Angel Halo', '😇', 70, 'wear', { slot: 'hat', model: 'halo', color: '#fff28a' }),
    I('hat_chef', 'Chef\'s Toque', '👨‍🍳', 35, 'wear', { slot: 'hat', model: 'chef', color: '#ffffff' }),
    I('hat_phones', 'Headphones', '🎧', 45, 'wear', { slot: 'hat', model: 'headphones', color: '#ff5a8a' }),
    I('glasses_sun', 'Cool Sunglasses', '🕶️', 30, 'wear', { slot: 'glasses', model: 'sunglasses', color: '#1a1a24' }),
    I('glasses_round', 'Round Reading Glasses', '👓', 25, 'wear', { slot: 'glasses', model: 'roundglasses', color: '#c8a040' }),
    I('neck_bandana', 'Red Bandana', '🧣', 20, 'wear', { slot: 'neck', model: 'bandana', color: '#e8403a' }),
    I('neck_bowtie', 'Fancy Bow Tie', '🎀', 22, 'wear', { slot: 'neck', model: 'bowtie', color: '#3a6ae8' }),

    // ---------- Decor (placed on the island) ----------
    I('dec_bed', 'Fluffy Pet Bed', '🛏️', 40, 'decor', { model: 'bed', effects: { energy: 10 } }),
    I('dec_post', 'Scratching Tower', '🗼', 55, 'decor', { model: 'post' }),
    I('dec_bath', 'Stone Bird Bath', '⛲', 50, 'decor', { model: 'birdbath' }),
    I('dec_lamp', 'Garden Lamp', '🏮', 30, 'decor', { model: 'lamp' }),
    I('dec_bench', 'Wooden Bench', '🪑', 35, 'decor', { model: 'bench' }),
    I('dec_mush', 'Mushroom Stool', '🍄', 25, 'decor', { model: 'mushroom' }),
    I('dec_tree', 'Fruit Tree Sapling', '🌳', 45, 'decor', { model: 'tree' }),
    I('dec_fountain', 'Garden Fountain', '⛲', 90, 'decor', { model: 'fountain' }),
    I('dec_picnic', 'Picnic Blanket', '🧺', 30, 'decor', { model: 'picnic' }),
    I('dec_tent', 'Camping Tent', '⛺', 70, 'decor', { model: 'tent' }),
    I('dec_flowerbed', 'Flower Bed', '🌷', 35, 'decor', { model: 'flowerbed' }),

    // ---------- Collectibles (found on the island, sell in the bag) ----------
    I('shell', 'Pretty Seashell', '🐚', 0, 'collect', { sell: 15 }),
    I('fossil', 'Mystery Fossil', '🦴', 0, 'collect', { sell: 80 }),
    I('star_frag', 'Star Fragment', '⭐', 0, 'collect', { sell: 50 })
  ];

  PS.ITEMS = {}; items.forEach(i => { PS.ITEMS[i.id] = i; });
  PS.ITEM_LIST = items;
  PS.STORE_TABS = [
    { id: 'pets', name: 'Adopt', icon: '🐾' }, { id: 'food', name: 'Food', icon: '🥣' }, { id: 'ingredient', name: 'Groceries', icon: '🥕' },
    { id: 'toy', name: 'Toys', icon: '⚾' }, { id: 'care', name: 'Care', icon: '🧴' }, { id: 'wear', name: 'Fashion', icon: '🎀' }, { id: 'decor', name: 'Decor', icon: '🏮' }
  ];

  PS.canEat = function (speciesId, item) {
    if (!item) return false;
    if (item.cat === 'meal') return item.species.includes(speciesId);
    if (item.cat !== 'food') return false;
    const diet = PS.SPECIES[speciesId].diet;
    return item.diet.some(t => diet.includes(t));
  };
  PS.canUse = function (speciesId, item) {
    return item && item.species && (item.species.includes('all') || item.species.includes(speciesId));
  };
})();
