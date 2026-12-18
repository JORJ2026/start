// Species definitions. Every species has variants (breeds / morphs / color forms).
(function () {
  const PS = window.PS;
  const V = (name, base, accent, pattern = 'solid', extra = {}) =>
    Object.assign({ name, base, accent, pattern, size: 1, coat: 's', ears: 'n', face: 'n', tail: 'n', diffMod: 0 }, extra);

  PS.SPECIES = {
    cat: {
      name: 'Cat', plural: 'Cats', icon: '🐱', body: 'quad', difficulty: 2, scale: 0.55, price: 180, habitat: 'land',
      diet: ['cat'], speed: 1.6, sound: 'Mrrrow!', life: 'Cats are obligate carnivores: they need animal protein and taurine every day.',
      decay: { hunger: 1, thirst: 1.1, fun: 1.1, energy: 0.7, hygiene: 0.4, social: 0.8 },
      variants: PS.BREEDS.cat
    },
    dog: {
      name: 'Dog', plural: 'Dogs', icon: '🐶', body: 'quad', difficulty: 2, scale: 0.6, price: 220, habitat: 'land',
      diet: ['dog'], speed: 2.1, sound: 'Woof woof!', life: 'Dogs thrive on routine, daily walks, play and lots of company.',
      decay: { hunger: 1.1, thirst: 1.2, fun: 1.3, energy: 0.9, hygiene: 0.7, social: 1.3 },
      variants: PS.BREEDS.dog
    },
    raccoon: {
      name: 'Raccoon', plural: 'Raccoons', icon: '🦝', body: 'quad', difficulty: 5, scale: 0.6, price: 600, habitat: 'land',
      diet: ['omnivore', 'raccoon'], speed: 1.7, sound: 'Chrr-chrr!', life: 'Raccoons are wild, clever and destructive. Real ones belong in licensed rehab, not homes.',
      decay: { hunger: 1.2, thirst: 1.1, fun: 1.6, energy: 0.9, hygiene: 0.9, social: 0.9 },
      variants: [V('Common Raccoon', '#8a8a8a', '#2a2a2a', 'raccoon'), V('Albino Raccoon', '#f4f2ee', '#e0d6d0', 'raccoon', { diffMod: 1 }),
        V('Blonde Raccoon', '#d8c090', '#8a6a40', 'raccoon'), V('Cinnamon Raccoon', '#b0703a', '#5a3018', 'raccoon'),
        V('Crab-eating Raccoon', '#9a8a70', '#3a3020', 'raccoon', { size: 0.9 }), V('Cozumel Pygmy Raccoon', '#a09888', '#3a3028', 'raccoon', { size: 0.7, diffMod: 1 })]
    },
    weasel: {
      name: 'Weasel & Ferret', plural: 'Weasels', icon: '🦦', body: 'weasel', difficulty: 4, scale: 0.42, price: 380, habitat: 'land',
      diet: ['carnivore_small', 'weasel'], speed: 2.4, sound: 'Dook dook!', life: 'Ferrets are domestic; true weasels and stoats are wild. All are strict carnivores with huge energy.',
      decay: { hunger: 1.5, thirst: 1.2, fun: 1.6, energy: 1.2, hygiene: 0.6, social: 1.1 },
      variants: [V('Ferret (Sable)', '#6a4a30', '#f0e6d6', 'mask', { diffMod: -1 }), V('Ferret (Albino)', '#f6f0e0', '#f0e0d0', 'solid', { diffMod: -1 }),
        V('Ferret (Champagne)', '#d8b890', '#f2e6d6', 'mask', { diffMod: -1 }), V('Stoat (Ermine Winter)', '#ffffff', '#1e1e1e', 'tailtip'),
        V('Stoat (Summer)', '#8a5a30', '#f2e6c8', 'belly'), V('Least Weasel', '#9a6a3a', '#f8f0e0', 'belly', { size: 0.8, diffMod: 1 }),
        V('Long-tailed Weasel', '#7a5028', '#f0d8a0', 'belly'), V('Black-footed Ferret', '#d8c090', '#2a2018', 'mask', { diffMod: 1 })]
    },
    possum: {
      name: 'Opossum', plural: 'Opossums', icon: '🐀', body: 'quad', difficulty: 4, scale: 0.55, price: 420, habitat: 'land',
      diet: ['omnivore', 'possum'], speed: 1.3, sound: 'Hisss... *plays dead*', life: 'Opossums eat thousands of ticks. Wild ones need licensed rehabbers and calcium-rich diets.',
      decay: { hunger: 1.1, thirst: 1, fun: 0.9, energy: 1.1, hygiene: 0.5, social: 0.6 },
      variants: [V('Virginia Opossum', '#b8b8b8', '#ffffff', 'possum'), V('Leucistic Opossum', '#f8f8f6', '#ffffff', 'possum', { diffMod: 1 }),
        V('Black-phase Opossum', '#3a3a3e', '#e8e8e8', 'possum'), V('Short-tailed Opossum', '#7a6a5a', '#d8c8b0', 'possum', { size: 0.5, diffMod: -1 }),
        V('Common Opossum', '#8a8a80', '#f2f2e8', 'possum')]
    },
    deer: {
      name: 'Deer', plural: 'Deer', icon: '🦌', body: 'deer', difficulty: 5, scale: 0.75, price: 900, habitat: 'land',
      diet: ['browser', 'deer'], speed: 2.6, sound: '*soft bleat*', life: 'Deer are wild herbivores that stress easily. Found fawns are usually NOT abandoned — leave them be.',
      decay: { hunger: 1.2, thirst: 1.3, fun: 0.8, energy: 0.8, hygiene: 0.4, social: 1.2 },
      variants: [V('White-tailed Deer', '#b07a48', '#ffffff', 'deer', { antlers: true }), V('White-tailed Fawn', '#b8783e', '#ffffff', 'fawn', { size: 0.65 }),
        V('Fallow Deer', '#c08a50', '#ffffff', 'fawn', { antlers: 'palm' }), V('Reindeer', '#8a7460', '#f0e8dc', 'deer', { antlers: true, diffMod: 0 }),
        V('Reeves\'s Muntjac', '#a0603a', '#e8d0b0', 'deer', { size: 0.6, antlers: 'small', diffMod: -1 }), V('Sika Deer', '#9a6a40', '#ffffff', 'fawn', { antlers: true }),
        V('Red Deer', '#8a4a28', '#d8b080', 'deer', { antlers: true, size: 1.1 }), V('Axis (Chital) Deer', '#c07838', '#ffffff', 'fawn', { antlers: true })]
    },
    bird: {
      name: 'Bird', plural: 'Birds', icon: '🐦', body: 'bird', difficulty: 3, scale: 0.4, price: 160, habitat: 'air',
      diet: ['seed', 'bird'], speed: 1.8, sound: 'Tweet tweet!', life: 'Parrots are flock animals that live for decades and need daily social time.',
      decay: { hunger: 1.2, thirst: 1.2, fun: 1.4, energy: 0.8, hygiene: 0.6, social: 1.5 },
      variants: [V('Budgerigar', '#7ed957', '#f6e64a', 'bird', { beak: '#f0c070', size: 0.7, diffMod: -1 }),
        V('Cockatiel', '#c8c8c8', '#f6d84a', 'cockatiel', { beak: '#c8a080', crest: true, size: 0.85, diffMod: -1 }),
        V('Canary', '#ffd93a', '#ffe680', 'bird', { beak: '#f0b070', size: 0.65, diffMod: -1 }),
        V('Peach-faced Lovebird', '#5ac85a', '#ff8a6a', 'lovebird', { beak: '#f0e0b0', size: 0.7 }),
        V('African Grey Parrot', '#9aa0a8', '#c8302a', 'grey', { beak: '#2a2a2a', size: 1.1, diffMod: 2 }),
        V('Scarlet Macaw', '#e8302a', '#2a6ae8', 'macaw', { beak: '#f2eee0', size: 1.4, diffMod: 2 }),
        V('Zebra Finch', '#a8a8a8', '#f08a40', 'bird', { beak: '#f05a30', size: 0.55, diffMod: -1 }),
        V('Sun Conure', '#ffb020', '#ff6a20', 'bird', { beak: '#2a2a2a', size: 0.9, diffMod: 1 }),
        V('Sulphur-crested Cockatoo', '#fafafa', '#ffd83a', 'bird', { beak: '#2a2a2a', crest: true, size: 1.3, diffMod: 2 }),
        V('Rock Pigeon', '#8a90a0', '#5aa08a', 'bird', { beak: '#3a3a3a', size: 1 }),
        V('Blue-and-gold Macaw', '#2a8ae8', '#ffc820', 'macaw', { beak: '#2a2a2a', size: 1.4, diffMod: 2 }),
        V('Java Sparrow', '#8a9098', '#2a2a2a', 'bird', { beak: '#ff6a7a', size: 0.6 })]
    },
    squirrel: {
      name: 'Squirrel', plural: 'Squirrels', icon: '🐿️', body: 'squirrel', difficulty: 4, scale: 0.4, price: 300, habitat: 'land',
      diet: ['nuts', 'squirrel', 'seed'], speed: 2.8, sound: 'Chk-chk-chk!', life: 'Squirrels are wild in most places; injured ones go to rehabbers. Flying squirrels are nocturnal.',
      decay: { hunger: 1.4, thirst: 1.1, fun: 1.5, energy: 1.1, hygiene: 0.4, social: 0.8 },
      variants: [V('Eastern Gray Squirrel', '#8a8a88', '#f2eee6'), V('Red Squirrel', '#c0602a', '#f6e8d8', 'solid', { tufts: true }),
        V('Fox Squirrel', '#b8784a', '#e8a868'), V('Black Squirrel', '#1e1e20', '#3a3a3c'), V('Albino Gray Squirrel', '#fbf8f4', '#ffffff', 'solid', { diffMod: 1 }),
        V('Southern Flying Squirrel', '#a08a70', '#f6f0e4', 'solid', { size: 0.7, diffMod: 1 }), V('Abert\'s Squirrel', '#6a6a70', '#f0f0f0', 'solid', { tufts: true })]
    },
    mouse: {
      name: 'Mouse', plural: 'Mice', icon: '🐭', body: 'rodent', difficulty: 1, scale: 0.22, price: 40, habitat: 'land',
      diet: ['rodent', 'seed'], speed: 2.2, sound: 'Squeak!', life: 'Fancy mice are social — keep females in pairs or groups.',
      decay: { hunger: 1.3, thirst: 1.2, fun: 1, energy: 1, hygiene: 0.6, social: 1.1 },
      variants: [V('Fancy Mouse (Pink-eyed White)', '#fafafa', '#ffd0d8', 'solid', { tail: 'thin' }), V('Agouti Mouse', '#8a6a48', '#d8c8a8', 'solid', { tail: 'thin' }),
        V('Black Mouse', '#222226', '#3a3a3e', 'solid', { tail: 'thin' }), V('Satin Cream Mouse', '#f2dcb8', '#fff2e0', 'solid', { tail: 'thin' }),
        V('Pied Mouse', '#ffffff', '#3a3030', 'patch', { tail: 'thin' }), V('Siamese Mouse', '#efe2d0', '#5a4030', 'point', { tail: 'thin' }),
        V('Spiny Mouse', '#a07850', '#f0e0c8', 'solid', { tail: 'thin', diffMod: 1 })]
    },
    rat: {
      name: 'Rat', plural: 'Rats', icon: '🐀', body: 'rodent', difficulty: 2, scale: 0.32, price: 70, habitat: 'land',
      diet: ['rodent', 'omnivore'], speed: 2, sound: '*bruxing happily*', life: 'Rats are brilliant, trainable and affectionate. Always keep at least two.',
      decay: { hunger: 1.2, thirst: 1.1, fun: 1.3, energy: 0.9, hygiene: 0.6, social: 1.4 },
      variants: [V('Hooded Fancy Rat', '#ffffff', '#4a3a30', 'hooded', { tail: 'thin', size: 1.1 }), V('Dumbo Rat', '#a0a0a8', '#ffffff', 'bicolor', { tail: 'thin', ears: 'b', size: 1.1 }),
        V('Rex Rat', '#c8a078', '#e8d0b0', 'solid', { tail: 'thin', coat: 'c', size: 1.1 }), V('Hairless Rat', '#f0c8c0', '#e8b0a8', 'solid', { tail: 'thin', coat: 'h', diffMod: 2, size: 1.1 }),
        V('Siamese Rat', '#efe2d0', '#5a4030', 'point', { tail: 'thin', size: 1.1 }), V('Black Berkshire Rat', '#1e1e22', '#ffffff', 'bicolor', { tail: 'thin', size: 1.1 }),
        V('Agouti Rat', '#8a6a48', '#c8b898', 'solid', { tail: 'thin', size: 1.1 })]
    },
    fish: {
      name: 'Fish', plural: 'Fish', icon: '🐠', body: 'fish', difficulty: 2, scale: 0.35, price: 30, habitat: 'water',
      diet: ['fish'], speed: 1.4, sound: '*blub blub*', life: 'Water quality is everything: cycle the tank and do partial water changes weekly.',
      decay: { hunger: 0.8, thirst: 0, fun: 0.6, energy: 0.4, hygiene: 1.2, social: 0.4 },
      statLabels: { hygiene: 'Water' },
      variants: [V('Fancy Goldfish', '#ff8a20', '#ffd060', 'solid', { fins: 'long' }), V('Betta (Halfmoon)', '#3a4ad8', '#e83a6a', 'solid', { fins: 'veil', diffMod: 1 }),
        V('Clownfish', '#ff7a1a', '#ffffff', 'clown', { diffMod: 2 }), V('Guppy', '#8ad8ff', '#ff5aa0', 'solid', { size: 0.6, fins: 'fan', diffMod: -1 }),
        V('Koi (Kohaku)', '#ffffff', '#e8302a', 'patch', { size: 1.6, diffMod: 1 }), V('Angelfish', '#e8e8e0', '#2a2a2a', 'stripes', { fins: 'tall' }),
        V('Neon Tetra', '#2ac8ff', '#ff3a3a', 'neon', { size: 0.5 }), V('Blue Tang', '#2a5af0', '#ffd820', 'solid', { diffMod: 2 }),
        V('Oscar', '#3a3a30', '#ff7a30', 'patch', { size: 1.4, diffMod: 1 }), V('Discus', '#e8702a', '#3a8ad8', 'stripes', { fins: 'tall', diffMod: 2 }),
        V('Molly (Dalmatian)', '#ffffff', '#1e1e1e', 'spot', { size: 0.7, diffMod: -1 }), V('Corydoras Catfish', '#c8b8a0', '#4a3a30', 'spot', { size: 0.6, diffMod: -1 })]
    },
    hamster: {
      name: 'Hamster', plural: 'Hamsters', icon: '🐹', body: 'rodent', difficulty: 1, scale: 0.26, price: 50, habitat: 'land',
      diet: ['rodent', 'seed'], speed: 1.8, sound: '*cheek-stuffing noises*', life: 'Syrian hamsters live alone and need a big enclosure, deep bedding and a solid wheel.',
      decay: { hunger: 1.1, thirst: 1.1, fun: 1.2, energy: 1.1, hygiene: 0.5, social: 0.5 },
      variants: [V('Syrian Hamster (Golden)', '#e0a050', '#fff2e0', 'belly', { tail: 'none', ears: 'b' }), V('Syrian Hamster (Long-haired)', '#e8c088', '#fff2e0', 'belly', { tail: 'none', coat: 'l', ears: 'b' }),
        V('Roborovski Dwarf', '#d8b080', '#ffffff', 'belly', { tail: 'none', size: 0.65, diffMod: 1 }), V('Winter White Dwarf', '#9aa0a8', '#ffffff', 'belly', { tail: 'none', size: 0.75 }),
        V('Campbell\'s Dwarf', '#b8946a', '#f0e8dc', 'belly', { tail: 'none', size: 0.75 }), V('Chinese Hamster', '#8a7058', '#f0e8dc', 'belly', { tail: 'thin', size: 0.8 }),
        V('Panda Syrian', '#ffffff', '#1e1e1e', 'hooded', { tail: 'none' })]
    },
    snake: {
      name: 'Snake', plural: 'Snakes', icon: '🐍', body: 'snake', difficulty: 3, scale: 0.5, price: 260, habitat: 'land',
      diet: ['snake'], speed: 1, sound: '*tongue flick*', life: 'Snakes need precise heat gradients, humidity and appropriately sized frozen-thawed prey.',
      decay: { hunger: 0.35, thirst: 0.8, fun: 0.4, energy: 0.5, hygiene: 0.5, social: 0.2 },
      statLabels: { fun: 'Enrich' },
      variants: [V('Ball Python', '#4a3420', '#c8a060', 'blotch', { diffMod: -1 }), V('Corn Snake', '#e8602a', '#c8302a', 'blotch', { diffMod: -1, size: 0.85 }),
        V('California Kingsnake', '#1e1e1e', '#f6f0d8', 'bands'), V('Honduran Milk Snake', '#e02a2a', '#1e1e1e', 'tricolor', { size: 1.1 }),
        V('Western Hognose', '#c8a070', '#5a3a20', 'blotch', { size: 0.6 }), V('Garter Snake', '#3a4a30', '#f0d84a', 'stripe', { size: 0.7 }),
        V('Rosy Boa', '#d8b8a0', '#8a5a48', 'stripe', { size: 0.7, diffMod: -1 }), V('Green Tree Python', '#3ac83a', '#f6f0a0', 'spot', { diffMod: 2 }),
        V('Banana Ball Python', '#f2d070', '#f8f0d8', 'blotch'), V('Boa Constrictor', '#b89a78', '#6a3a28', 'blotch', { size: 1.5, diffMod: 2 })]
    },
    chinchilla: {
      name: 'Chinchilla', plural: 'Chinchillas', icon: '🐭', body: 'chinchilla', difficulty: 3, scale: 0.32, price: 240, habitat: 'land',
      diet: ['herbivore_small', 'chinchilla'], speed: 2.4, sound: '*happy chirp*', life: 'Chinchillas overheat above ~24°C, need dust baths (never water) and unlimited hay.',
      decay: { hunger: 1, thirst: 1, fun: 1.3, energy: 1, hygiene: 0.8, social: 1 },
      variants: [V('Standard Gray', '#9aa0a8', '#f4f4f4', 'belly', { coat: 'f' }), V('Beige', '#e0cbb0', '#fff8ee', 'belly', { coat: 'f' }),
        V('White Mosaic', '#ffffff', '#9aa0a8', 'patch', { coat: 'f' }), V('Black Velvet', '#2a2a2e', '#f4f4f4', 'belly', { coat: 'f' }),
        V('Violet', '#a89cb8', '#f4f0f8', 'belly', { coat: 'f', diffMod: 1 }), V('Ebony', '#1a1a1c', '#2a2a2c', 'solid', { coat: 'f' }),
        V('Sapphire', '#8aa0c0', '#f2f4fa', 'belly', { coat: 'f', diffMod: 1 })]
    }
  };

  // final difficulty 1..5 for a given species+variant
  PS.difficultyOf = function (speciesId, vIndex) {
    const sp = PS.SPECIES[speciesId]; const v = sp.variants[vIndex] || sp.variants[0];
    return PS.util.clamp(sp.difficulty + (v.diffMod || 0), 1, 5);
  };
  PS.priceOf = function (speciesId, vIndex) {
    const sp = PS.SPECIES[speciesId];
    return Math.round(sp.price * (0.7 + 0.15 * PS.difficultyOf(speciesId, vIndex)) / 5) * 5;
  };
  PS.SPECIES_ORDER = Object.keys(PS.SPECIES);
})();
