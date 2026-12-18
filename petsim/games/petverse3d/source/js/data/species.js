/* PetVerse 3D — species definitions: body plans, care profile, quirks */
PS.data.SPECIES = {
  cat: {
    name: 'Cat', plural: 'Cats', icon: '🐈', plan: 'quad', habitat: 'yard', price: 120,
    body: { bodyLen: .44, bodyR: .1, legLen: .21, legR: .026, headR: .072, headSq: [1.05, .92, .95], snoutLen: .03, snoutR: .03,
      earType: 'prick', earSize: .055, tailLen: .34, tailR: .018, tailSegs: 9, neck: .06, furLen: .012, pupil: 'slit', whiskers: true, noseCol: null },
    speed: 1.1, decay: { hunger: 4, thirst: 4.5, energy: 3, hygiene: 2, fun: 4, social: 3 },
    clean: { label: 'Clean litter', icon: '🧹', item: 'litter' }, groom: true,
    diet: 'Obligate carnivore — needs animal protein and taurine.',
    quirks: ['Needs a clean litter box — hygiene drops fast without litter.', 'Long-haired breeds need brushing.'],
    sound: 'meow'
  },
  dog: {
    name: 'Dog', plural: 'Dogs', icon: '🐕', plan: 'quad', habitat: 'yard', price: 180,
    body: { bodyLen: .7, bodyR: .155, legLen: .36, legR: .042, headR: .1, headSq: [.95, .9, 1.0], snoutLen: .12, snoutR: .045,
      earType: 'drop', earSize: .085, tailLen: .36, tailR: .028, tailSegs: 8, neck: .14, furLen: .014, pupil: 'round', whiskers: false },
    speed: 1.6, decay: { hunger: 4.5, thirst: 5, energy: 3.5, hygiene: 2.5, fun: 5, social: 5 },
    clean: { label: 'Bath', icon: '🛁', item: 'shampoo' }, groom: true,
    diet: 'Omnivore — balanced dog food; avoid grapes, onions, chocolate, xylitol.',
    quirks: ['Very social — loneliness drops happiness quickly.', 'High-energy breeds need lots of play.'],
    sound: 'woof'
  },
  raccoon: {
    name: 'Raccoon', plural: 'Raccoons', icon: '🦝', plan: 'quad', habitat: 'yard', price: 600,
    body: { bodyLen: .48, bodyR: .14, legLen: .17, legR: .032, headR: .085, headSq: [1.1, .9, .95], snoutLen: .055, snoutR: .026,
      earType: 'round', earSize: .04, tailLen: .32, tailR: .045, tailSegs: 8, neck: .05, furLen: .03, pupil: 'round', whiskers: true, hunch: .06, handPaws: true },
    speed: 1.0, decay: { hunger: 5, thirst: 4, energy: 3, hygiene: 3, fun: 7, social: 3 },
    clean: { label: 'Wash', icon: '🛁', item: 'shampoo' }, groom: false, nocturnal: true,
    diet: 'Omnivore — fruit, eggs, fish, insects, lean meat.',
    legal: 'Raccoons are wild animals. Keeping one is illegal or needs a special permit in most places — injured wildlife should go to a licensed rehabilitator.',
    quirks: ['Nocturnal and extremely curious — boredom drops fast.', 'Loves washing food in water.', 'Can carry rabies & roundworm in real life.'],
    sound: 'chitter'
  },
  weasel: {
    name: 'Weasel', plural: 'Weasels & Ferrets', icon: '🦦', plan: 'quad', habitat: 'yard', price: 300,
    body: { bodyLen: .36, bodyR: .045, legLen: .055, legR: .014, headR: .038, headSq: [1, .85, 1.1], snoutLen: .025, snoutR: .018,
      earType: 'round', earSize: .016, tailLen: .16, tailR: .014, tailSegs: 7, neck: .06, furLen: .008, pupil: 'round', whiskers: true },
    speed: 1.8, decay: { hunger: 6, thirst: 5, energy: 4, hygiene: 2, fun: 7, social: 4 },
    clean: { label: 'Bath', icon: '🛁', item: 'shampoo' }, groom: false,
    diet: 'Strict carnivore — fast metabolism, eats many small meals.',
    legal: 'Ferrets are legal in many (not all) places. Wild weasels and stoats are protected wildlife.',
    quirks: ['Fast metabolism — gets hungry quickly.', 'Sleeps up to 18 hours a day.', 'Needs lots of tunnels & play.'],
    sound: 'dook'
  },
  possum: {
    name: 'Possum', plural: 'Possums', icon: '🐀', plan: 'quad', habitat: 'yard', price: 450,
    body: { bodyLen: .4, bodyR: .11, legLen: .12, legR: .025, headR: .065, headSq: [.9, .85, 1.1], snoutLen: .085, snoutR: .022,
      earType: 'round', earSize: .034, earNaked: true, tailLen: .36, tailR: .016, tailSegs: 10, tailNaked: true, neck: .04, furLen: .03, pupil: 'round', whiskers: true, noseCol: '#e8a3a8' },
    speed: .8, decay: { hunger: 4, thirst: 3.5, energy: 3, hygiene: 1.5, fun: 3, social: 2 },
    clean: { label: 'Groom', icon: '🧽', item: 'shampoo' }, groom: true, nocturnal: true,
    diet: 'Omnivore — insects, fruit, eggs, needs calcium.',
    legal: 'Opossums are wild — in most regions only licensed rehabbers may keep them.',
    quirks: ['Nocturnal.', 'Prone to metabolic bone disease without calcium.', 'May "play dead" when stressed.'],
    sound: 'hiss'
  },
  deer: {
    name: 'Deer', plural: 'Deer', icon: '🦌', plan: 'quad', habitat: 'yard', price: 1500,
    body: { bodyLen: 1.0, bodyR: .2, legLen: .78, legR: .04, headR: .1, headSq: [.85, .85, 1.25], snoutLen: .16, snoutR: .05,
      earType: 'deer', earSize: .14, tailLen: .12, tailR: .035, tailSegs: 3, neck: .42, neckAngle: .95, furLen: .01, pupil: 'horiz', whiskers: false, hooves: true },
    speed: 2.4, decay: { hunger: 4, thirst: 4, energy: 2.5, hygiene: 1, fun: 3, social: 4 },
    clean: { label: 'Brush', icon: '🪮', item: null }, groom: false,
    diet: 'Browser — leaves, twigs, acorns, hay. Corn & bread can make deer very sick.',
    legal: 'Deer are wildlife. Keeping one needs farm/game permits — and lots of land.',
    quirks: ['Needs a lot of space & browse.', 'Easily stressed — avoid too much handling.', 'Sudden diet changes cause rumen acidosis.'],
    sound: 'bleat'
  },
  bird: {
    name: 'Bird', plural: 'Birds', icon: '🦜', plan: 'bird', habitat: 'perch', price: 90,
    body: { furLen: .004 },
    speed: 2.5, decay: { hunger: 5, thirst: 5, energy: 3, hygiene: 1.5, fun: 6, social: 7 },
    clean: { label: 'Mist bath', icon: '💦', item: null }, groom: false,
    diet: 'Pellets, seeds, fresh veg & fruit. Avocado, chocolate and salt are toxic.',
    quirks: ['Extremely social — needs daily interaction.', 'Parrots are long-lived and intelligent.'],
    sound: 'chirp'
  },
  fish: {
    name: 'Fish', plural: 'Fish', icon: '🐠', plan: 'fish', habitat: 'aqua', price: 15,
    body: {},
    speed: 1.0, decay: { hunger: 3, thirst: 0, energy: 1.5, hygiene: 3, fun: 1.5, social: 1 },
    clean: { label: 'Clean tank', icon: '🫧', item: 'conditioner' }, groom: false, noWater: true, waterQuality: true,
    diet: 'Flakes, pellets, frozen foods. Overfeeding fouls the water!',
    quirks: ['Hygiene = water quality. Overfeeding fouls the tank.', 'Saltwater fish are much harder to keep.'],
    sound: 'blub'
  },
  snake: {
    name: 'Snake', plural: 'Snakes', icon: '🐍', plan: 'snake', habitat: 'terra', price: 140,
    body: {},
    speed: .45, decay: { hunger: .7, thirst: 2, energy: 1, hygiene: 1, fun: .6, social: .3 },
    clean: { label: 'Clean & mist', icon: '💦', item: null }, groom: false, needsHeat: true, noBath: false,
    diet: 'Whole prey (frozen-thawed) every 1-2 weeks depending on size.',
    quirks: ['Needs a heat lamp — cold snakes get sick.', 'Eats rarely; overhandling causes stress.', 'Low humidity = stuck shed.'],
    sound: 'hiss'
  },
  squirrel: {
    name: 'Squirrel', plural: 'Squirrels', icon: '🐿️', plan: 'quad', habitat: 'yard', price: 350,
    body: { bodyLen: .19, bodyR: .052, legLen: .055, legR: .013, headR: .04, headSq: [1, .95, 1.05], snoutLen: .018, snoutR: .016,
      earType: 'prick', earSize: .02, tailLen: .24, tailR: .03, tailSegs: 9, tailUp: true, bushy: true, neck: .02, furLen: .012, pupil: 'round', whiskers: true, hunch: .02, handPaws: true },
    speed: 2.2, decay: { hunger: 5, thirst: 4, energy: 3, hygiene: 1.5, fun: 6, social: 2 },
    clean: { label: 'Groom', icon: '🧽', item: null }, groom: false,
    diet: 'Nuts, seeds, veg, fruit — needs calcium; too many nuts causes bone disease.',
    legal: 'Wild squirrels are protected in many places; orphans should go to a wildlife rehabber.',
    quirks: ['Hyperactive — needs climbing & foraging.', 'All-nut diets cause metabolic bone disease.'],
    sound: 'chatter'
  },
  mouse: {
    name: 'Mouse', plural: 'Mice', icon: '🐁', plan: 'quad', habitat: 'pen', price: 10,
    body: { bodyLen: .075, bodyR: .022, legLen: .014, legR: .005, headR: .017, headSq: [.9, .85, 1.15], snoutLen: .012, snoutR: .007,
      earType: 'round', earSize: .012, earNaked: true, tailLen: .08, tailR: .0025, tailSegs: 8, tailNaked: true, neck: .005, furLen: .003, pupil: 'round', whiskers: true, noseCol: '#e8a0a6', hunch: .006 },
    speed: 1.0, decay: { hunger: 5, thirst: 5, energy: 3, hygiene: 3, fun: 4, social: 5 },
    clean: { label: 'Change bedding', icon: '🧺', item: 'bedding' }, groom: false, nocturnal: true,
    diet: 'Lab blocks, seeds, small amounts of veg.',
    quirks: ['Social — happier in groups.', 'Nocturnal.'],
    sound: 'squeak'
  },
  rat: {
    name: 'Rat', plural: 'Rats', icon: '🐀', plan: 'quad', habitat: 'pen', price: 25,
    body: { bodyLen: .19, bodyR: .045, legLen: .032, legR: .009, headR: .034, headSq: [.9, .85, 1.2], snoutLen: .03, snoutR: .013,
      earType: 'round', earSize: .019, earNaked: true, tailLen: .2, tailR: .006, tailSegs: 10, tailNaked: true, neck: .01, furLen: .006, pupil: 'round', whiskers: true, noseCol: '#e8a0a6', hunch: .015 },
    speed: 1.2, decay: { hunger: 4.5, thirst: 4.5, energy: 3, hygiene: 2.5, fun: 5, social: 6 },
    clean: { label: 'Change bedding', icon: '🧺', item: 'bedding' }, groom: false, nocturnal: true,
    diet: 'Rat blocks + fresh veg; prone to respiratory infections & tumours.',
    quirks: ['Very social & clever — keep in pairs.', 'Dusty bedding causes respiratory illness.'],
    sound: 'squeak'
  },
  hamster: {
    name: 'Hamster', plural: 'Hamsters', icon: '🐹', plan: 'quad', habitat: 'pen', price: 20,
    body: { bodyLen: .1, bodyR: .045, legLen: .012, legR: .007, headR: .036, headSq: [1.1, 1, 1], snoutLen: .01, snoutR: .012,
      earType: 'round', earSize: .011, tailLen: .008, tailR: .004, tailSegs: 1, neck: 0, furLen: .008, pupil: 'round', whiskers: true, noseCol: '#e8a0a6', round: true },
    speed: .9, decay: { hunger: 4, thirst: 4, energy: 3, hygiene: 1.5, fun: 5, social: 1 },
    clean: { label: 'Change bedding', icon: '🧺', item: 'bedding' }, groom: false, nocturnal: true,
    diet: 'Seed mix, lab blocks, tiny bits of veg & protein. No citrus.',
    quirks: ['Syrians are solitary.', 'Nocturnal — grumpy if woken during the day.', 'Needs a big wheel.'],
    sound: 'squeak'
  },
  chinchilla: {
    name: 'Chinchilla', plural: 'Chinchillas', icon: '🐭', plan: 'quad', habitat: 'pen', price: 200,
    body: { bodyLen: .2, bodyR: .075, legLen: .035, legR: .012, headR: .055, headSq: [1, .95, 1], snoutLen: .016, snoutR: .018,
      earType: 'round', earSize: .042, earNaked: true, tailLen: .15, tailR: .02, tailSegs: 8, tailUp: true, bushy: true, neck: 0, furLen: .02, pupil: 'round', whiskers: true, hunch: .02, round: true },
    speed: 1.4, decay: { hunger: 3, thirst: 3.5, energy: 3, hygiene: 2, fun: 5, social: 3 },
    clean: { label: 'Dust bath', icon: '🏜️', item: 'dustbath' }, groom: false, noBath: true, nocturnal: true, heatSensitive: true,
    diet: 'Mostly timothy hay + chinchilla pellets; treats very sparingly.',
    quirks: ['NEVER wet bathe — dust baths only (wet fur → fungus).', 'Overheats above ~25°C.', 'Sugary treats cause bloat.'],
    sound: 'squeak'
  }
};
PS.data.SPECIES_ORDER = ['cat','dog','bird','fish','hamster','mouse','rat','chinchilla','snake','squirrel','weasel','possum','raccoon','deer'];

PS.data.PET_NAMES = ['Luna','Milo','Bella','Oliver','Coco','Leo','Daisy','Max','Nala','Simba','Pepper','Ziggy','Mochi','Biscuit','Olive','Pickles','Hazel','Juniper',
  'Waffles','Pumpkin','Ginger','Shadow','Peanut','Clover','Sunny','Maple','Pebble','Rocket','Nugget','Bandit','Ash','Willow','Fig','Kiwi','Sprout','Noodle','Tofu',
  'Basil','Cinder','Echo','Pixel','Rosie','Teddy','Scout','Bean','Comet','Dusty','Ember','Frankie','Gizmo','Indy','Jasper','Koda','Lemon','Mango','Nemo','Opal',
  'Poppy','Quill','Rusty','Sage','Toast','Uno','Velvet','Whiskers','Yoshi','Zuzu','Marble','Butters','Acorn','Thistle','Bramble','Flick','Wren','Sable','Nutmeg'];
