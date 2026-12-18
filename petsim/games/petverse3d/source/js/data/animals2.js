/* PetVerse 3D v2 — 14 new species, 105 new breeds/variants, plus their foods, recipes, stories, conditions and facts. */
(function () {
  const D = PS.data;
  /* ---------------- species ---------------- */
  const NEW = {
    ape: { name: 'Ape', plural: 'Apes', icon: '🦍', plan: 'quad', habitat: 'yard', price: 2500,
      body: { bodyLen: .55, bodyR: .17, legLen: .34, legR: .046, headR: .12, headSq: [1, 1, .95], snoutLen: .055, snoutR: .062, earType: 'side', earSize: .04, tailLen: 0, tailR: 0, tailSegs: 0, neck: .05, neckAngle: .95, furLen: .028, pupil: 'round', primate: true, arm: 1.4, handPaws: true, noseCol: '#3a2a24', hunch: -.12 },
      speed: 1.2, decay: { hunger: 5, thirst: 5, energy: 3, hygiene: 2, fun: 8, social: 8 },
      clean: { label: 'Clean enclosure', icon: '🧹', item: null }, groom: true,
      diet: 'Omnivore — mostly fruit, leaves and vegetables, some protein. Needs huge daily enrichment.',
      legal: 'Great apes are endangered and should never be private pets. Real apes belong in accredited sanctuaries or the wild.',
      quirks: ['Extremely intelligent — boredom drops fast.', 'Needs constant social contact.', 'Loves the climbing frame.'], sound: 'ape' },
    monkey: { name: 'Monkey', plural: 'Monkeys', icon: '🐒', plan: 'quad', habitat: 'yard', price: 1200,
      body: { bodyLen: .3, bodyR: .075, legLen: .16, legR: .019, headR: .058, headSq: [1, 1, .95], snoutLen: .02, snoutR: .025, earType: 'side', earSize: .02, tailLen: .5, tailR: .013, tailSegs: 10, neck: .02, neckAngle: .8, furLen: .014, pupil: 'round', primate: true, arm: 1.05, monkeyTail: true, handPaws: true, noseCol: '#3a2a24', hunch: -.02 },
      speed: 1.9, decay: { hunger: 6, thirst: 5, energy: 3.5, hygiene: 2.5, fun: 8, social: 7 },
      clean: { label: 'Clean enclosure', icon: '🧹', item: null }, groom: true,
      diet: 'Fruit, insects, primate biscuits, vegetables, gum (marmosets) — vitamin D3 is essential.',
      legal: 'Monkeys are wild primates — illegal or heavily restricted as pets in most places, and they suffer without a troop.',
      quirks: ['Must climb every day.', 'Lonely monkeys get stressed and sick.', 'Escape artists!'], sound: 'monkey' },
    rabbit: { name: 'Rabbit', plural: 'Rabbits', icon: '🐇', plan: 'quad', habitat: 'pen', price: 60,
      body: { bodyLen: .3, bodyR: .1, legLen: .075, legR: .018, headR: .062, headSq: [.95, .95, 1.1], snoutLen: .03, snoutR: .03, earType: 'bunny', earSize: .11, tailLen: .03, tailR: .035, tailSegs: 1, neck: .02, neckAngle: .5, furLen: .015, pupil: 'round', whiskers: true, bunny: true, round: true, noseCol: '#d99a9a' },
      speed: 1.6, decay: { hunger: 4.5, thirst: 4, energy: 3, hygiene: 2, fun: 5, social: 5 },
      clean: { label: 'Clean litter tray', icon: '🧺', item: 'bedding' }, groom: true,
      diet: '80% hay, plus leafy greens and a few pellets. Carrots and fruit are treats only.',
      quirks: ['Must have unlimited hay or GI stasis can follow.', 'Social — happiest in bonded pairs.', 'Never pick up by the ears.'], sound: 'squeak' },
    guineapig: { name: 'Guinea Pig', plural: 'Guinea Pigs', icon: '🐹', plan: 'quad', habitat: 'pen', price: 35,
      body: { bodyLen: .22, bodyR: .08, legLen: .022, legR: .012, headR: .06, headSq: [.95, .95, 1.1], snoutLen: .025, snoutR: .03, earType: 'petal', earSize: .022, tailLen: 0, neck: 0, furLen: .014, pupil: 'round', whiskers: true, round: true, noseCol: '#c88a8a' },
      speed: 1.1, decay: { hunger: 5, thirst: 5, energy: 2.5, hygiene: 3, fun: 4, social: 6 },
      clean: { label: 'Change bedding', icon: '🧺', item: 'bedding' }, groom: true, needsVitC: true,
      diet: 'Hay, guinea pig pellets and vitamin-C-rich veg (peppers, kale). They cannot make their own vitamin C!',
      quirks: ['Need vitamin C daily or they get scurvy.', 'Very social — "wheek" for food.', 'Long-haired breeds need daily brushing.'], sound: 'wheek' },
    hedgehog: { name: 'Hedgehog', plural: 'Hedgehogs', icon: '🦔', plan: 'quad', habitat: 'pen', price: 220,
      body: { bodyLen: .17, bodyR: .07, legLen: .018, legR: .01, headR: .04, headSq: [.9, .85, 1.2], snoutLen: .03, snoutR: .014, earType: 'round', earSize: .012, earNaked: true, tailLen: 0, neck: 0, furLen: .022, pupil: 'round', whiskers: true, round: true, spines: true, noseCol: '#2a2020' },
      speed: .9, decay: { hunger: 4, thirst: 4, energy: 3, hygiene: 2, fun: 4, social: 1.5 },
      clean: { label: 'Change bedding', icon: '🧺', item: 'bedding' }, groom: false, nocturnal: true, heatSensitive: true,
      diet: 'Insectivore — hedgehog diet or quality cat food plus insects. Never milk.',
      quirks: ['Nocturnal and solitary.', 'Rolls into a spiky ball when scared.', 'Too cold → risky hibernation attempt.'], sound: 'hiss' },
    tortoise: { name: 'Tortoise & Turtle', plural: 'Tortoises & Turtles', icon: '🐢', plan: 'quad', habitat: 'terra', price: 160,
      body: { bodyLen: .3, bodyR: .1, legLen: .05, legR: .024, headR: .036, headSq: [.9, .85, 1.2], snoutLen: .016, snoutR: .02, earType: 'none', earSize: 0, tailLen: .05, tailR: .012, tailSegs: 2, neck: .07, neckAngle: .35, furLen: 0, pupil: 'round', shell: true, scaly: true, sprawl: .75, noseCol: '#3a3a2a' },
      speed: .25, decay: { hunger: 1.2, thirst: 2, energy: 1.2, hygiene: 1, fun: 1, social: .4 },
      clean: { label: 'Soak & clean', icon: '💦', item: null }, groom: false, needsHeat: true,
      diet: 'Weeds, leafy greens, hay (sulcata) and calcium. Low fruit, no meat for tortoises.',
      quirks: ['Need heat + UVB or shells deform.', 'Can live 50–100+ years!', 'Slow — but they recognise their keepers.'], sound: 'hiss' },
    lizard: { name: 'Lizard', plural: 'Lizards', icon: '🦎', plan: 'quad', habitat: 'terra', price: 120,
      body: { bodyLen: .22, bodyR: .045, legLen: .045, legR: .012, headR: .036, headSq: [.85, .7, 1.3], snoutLen: .03, snoutR: .018, earType: 'none', earSize: 0, tailLen: .32, tailR: .024, tailSegs: 10, neck: .03, neckAngle: .3, furLen: 0, pupil: 'round', scaly: true, sprawl: 1.0 },
      speed: .9, decay: { hunger: 2.5, thirst: 2.5, energy: 2, hygiene: 1, fun: 1.5, social: .5 },
      clean: { label: 'Clean & mist', icon: '💦', item: null }, groom: false, needsHeat: true,
      diet: 'Gut-loaded insects dusted with calcium; greens for omnivores like bearded dragons.',
      quirks: ['Needs heat & UVB or gets metabolic bone disease.', 'Chameleons are very hard to keep well.'], sound: 'hiss' },
    fox: { name: 'Fox', plural: 'Foxes', icon: '🦊', plan: 'quad', habitat: 'yard', price: 900,
      body: { bodyLen: .55, bodyR: .11, legLen: .29, legR: .025, headR: .075, headSq: [.95, .85, 1], snoutLen: .1, snoutR: .03, earType: 'prick', earSize: .08, tailLen: .42, tailR: .05, tailSegs: 8, neck: .1, neckAngle: .7, furLen: .026, pupil: 'slit', whiskers: true, foxTail: true },
      speed: 1.9, decay: { hunger: 5, thirst: 4, energy: 3.5, hygiene: 2, fun: 7, social: 4 },
      clean: { label: 'Bath', icon: '🛁', item: 'shampoo' }, groom: true, nocturnal: true,
      diet: 'Carnivore-leaning omnivore: meat, eggs, insects, some berries. Needs taurine.',
      legal: 'Foxes are wild canids — legal only in some places with permits. They dig, scent-mark and are not house pets.',
      quirks: ['Diggers & escape artists.', 'Strong musky scent marking.', 'Crepuscular — active at dawn & dusk.'], sound: 'fox' },
    horse: { name: 'Horse', plural: 'Horses', icon: '🐎', plan: 'quad', habitat: 'yard', price: 3000,
      body: { bodyLen: 1.55, bodyR: .3, legLen: .95, legR: .05, headR: .13, headSq: [.75, .85, 1.2], snoutLen: .34, snoutR: .075, earType: 'horse', earSize: .13, tailLen: .75, tailR: .06, tailSegs: 8, neck: .75, neckAngle: 1.0, furLen: .006, pupil: 'horiz', hooves: true, mane: true, horseTail: true },
      speed: 2.6, decay: { hunger: 4, thirst: 4.5, energy: 3, hygiene: 1.5, fun: 4, social: 5 },
      clean: { label: 'Groom', icon: '🪮', item: null }, groom: true, walkable: true,
      diet: 'Grazers: mostly hay/grass, small hard feed. Sudden diet change → colic!',
      quirks: ['Herd animals — need company.', 'Hooves need picking & trimming.', 'Prone to colic & laminitis.'], sound: 'neigh' },
    goat: { name: 'Goat', plural: 'Goats', icon: '🐐', plan: 'quad', habitat: 'yard', price: 250,
      body: { bodyLen: .7, bodyR: .16, legLen: .46, legR: .03, headR: .085, headSq: [.8, .9, 1.15], snoutLen: .13, snoutR: .04, earType: 'goat', earSize: .08, tailLen: .1, tailR: .025, tailSegs: 2, neck: .25, neckAngle: .95, furLen: .012, pupil: 'horiz', hooves: true, horns: true, beard: true },
      speed: 1.8, decay: { hunger: 5, thirst: 4.5, energy: 3, hygiene: 1.5, fun: 6, social: 5 },
      clean: { label: 'Muck out', icon: '🧹', item: null }, groom: true, walkable: true,
      diet: 'Browsers — hay, leaves, branches, goat ration. Never just grass clippings.',
      quirks: ['Will climb anything.', 'Need a buddy goat.', 'Hooves need trimming.'], sound: 'bleat' },
    sheep: { name: 'Sheep', plural: 'Sheep', icon: '🐑', plan: 'quad', habitat: 'yard', price: 220,
      body: { bodyLen: .75, bodyR: .24, legLen: .38, legR: .03, headR: .085, headSq: [.8, .9, 1.2], snoutLen: .1, snoutR: .045, earType: 'goat', earSize: .07, tailLen: .12, tailR: .03, tailSegs: 2, neck: .18, neckAngle: .8, furLen: .06, pupil: 'horiz', hooves: true, wool: true },
      speed: 1.5, decay: { hunger: 4.5, thirst: 4, energy: 2.5, hygiene: 1.5, fun: 3, social: 6 },
      clean: { label: 'Muck out', icon: '🧹', item: null }, groom: true, walkable: true,
      diet: 'Grass & hay grazers. Copper in goat/cattle feed is toxic to sheep.',
      quirks: ['Flock animals — never keep one alone.', 'Wool sheep need shearing yearly.'], sound: 'bleat' },
    pig: { name: 'Pig', plural: 'Mini Pigs', icon: '🐖', plan: 'quad', habitat: 'yard', price: 400,
      body: { bodyLen: .6, bodyR: .19, legLen: .15, legR: .035, headR: .115, headSq: [.9, .9, 1.05], snoutLen: .08, snoutR: .055, earType: 'pig', earSize: .07, tailLen: .12, tailR: .012, tailSegs: 5, neck: .03, neckAngle: .4, furLen: .004, pupil: 'round', hooves: true, pigNose: true, noseCol: '#e8a0a0' },
      speed: 1.3, decay: { hunger: 6, thirst: 5, energy: 3, hygiene: 1.5, fun: 6, social: 5 },
      clean: { label: 'Mud bath', icon: '🟫', item: null }, groom: false, walkable: true,
      diet: 'Mini pig pellets plus vegetables. "Mini" pigs still grow big if overfed!',
      quirks: ['Very smart — learn tricks fast.', 'Love rooting and mud baths (sun protection!).'], sound: 'oink' },
    camelid: { name: 'Alpaca & Llama', plural: 'Alpacas & Llamas', icon: '🦙', plan: 'quad', habitat: 'yard', price: 1800,
      body: { bodyLen: .9, bodyR: .22, legLen: .74, legR: .04, headR: .08, headSq: [.85, .95, 1.1], snoutLen: .08, snoutR: .04, earType: 'banana', earSize: .11, tailLen: .15, tailR: .04, tailSegs: 2, neck: .6, neckAngle: 1.25, furLen: .05, pupil: 'round', hooves: true, wool: true },
      speed: 2, decay: { hunger: 4, thirst: 4, energy: 2.5, hygiene: 1.2, fun: 3, social: 6 },
      clean: { label: 'Muck out', icon: '🧹', item: null }, groom: true, walkable: true,
      diet: 'Grass hay, camelid pellets and minerals.',
      quirks: ['Herd animals — need at least two.', 'May spit when annoyed!', 'Annual shearing required.'], sound: 'hum' },
    poultry: { name: 'Chicken & Duck', plural: 'Chickens & Ducks', icon: '🐔', plan: 'bird', habitat: 'yard', price: 25,
      body: { furLen: .006 }, ground: true,
      speed: 1.4, decay: { hunger: 4.5, thirst: 5, energy: 2.5, hygiene: 1.5, fun: 3.5, social: 5 },
      clean: { label: 'Clean coop', icon: '🧹', item: null }, groom: false,
      diet: 'Layer pellets, scratch grains as treats, greens and insects. Grit for digestion.',
      quirks: ['Flock birds — keep at least three.', 'Ducks need water to dunk their heads.', 'Predator-proof coop at night.'], sound: 'cluck' }
  };
  Object.assign(D.SPECIES, NEW);
  D.SPECIES_ORDER.push('rabbit', 'guineapig', 'hedgehog', 'tortoise', 'lizard', 'poultry', 'pig', 'goat', 'sheep', 'camelid', 'horse', 'fox', 'monkey', 'ape');

  /* ---------------- variants ---------------- */
  const V = {
    ape: [
      ['Chimpanzee', ['#1c1814', '#2a221c', '#c8a890', '#3a2e26'], 'primate', 1, 5, {}],
      ['Bonobo', ['#151210', '#201a16', '#2e2420', '#2a221c'], 'primate', .95, 5, {}],
      ['Western Lowland Gorilla', ['#1a1a1c', '#6a6560', '#1b1b1b', '#2a2a2a'], 'gorilla', 1.6, 5, {}],
      ['Mountain Gorilla', ['#121212', '#7a7570', '#101010', '#202020'], 'gorilla', 1.6, 5, { long: true }],
      ['Bornean Orangutan', ['#a0441e', '#7a2e12', '#5a4a40', '#b85a2a'], 'primate', 1.25, 5, { long: true, arm: 1.6 }],
      ['Sumatran Orangutan', ['#c0602a', '#8a3a16', '#6a5446', '#d07a3a'], 'primate', 1.15, 5, { long: true, arm: 1.6 }],
      ['Lar Gibbon', ['#d8c09a', '#3a2a1e', '#2a2220', '#f2f0ea'], 'gibbon', .55, 5, { arm: 1.8 }],
      ['Siamang', ['#151515', '#151515', '#1a1a1a', '#151515'], 'primate', .6, 5, { arm: 1.8 }],
      ['White-cheeked Gibbon', ['#1a1a1a', '#151515', '#151515', '#f2f0ea'], 'gibbon', .55, 5, { arm: 1.8 }]
    ],
    monkey: [
      ['Common Squirrel Monkey', ['#8a8a6a', '#f2b830', '#f4f0e6', '#1a1612'], 'squirrelm', .9, 4, {}],
      ['Black-capped Squirrel Monkey', ['#7a7a5a', '#e8a820', '#f4f0e6', '#151210'], 'squirrelm', .9, 4, { cap: true }],
      ['Common Marmoset', ['#7a7068', '#2a2420', '#e8d8c8', '#f6f4ee'], 'marmoset', .55, 4, { tufts: true }],
      ['Pygmy Marmoset', ['#8a7a50', '#3a3020', '#c8b890', '#a89060'], 'marmoset', .38, 5, {}],
      ['Cotton-top Tamarin', ['#4a3a2a', '#2a2018', '#1a1a1a', '#f6f4f0'], 'tamarin', .6, 5, { crest: true }],
      ['Golden Lion Tamarin', ['#f2a030', '#e88a20', '#6a4a3a', '#f8b840'], 'lion', .6, 5, { long: true }],
      ['Emperor Tamarin', ['#6a6460', '#c86a2a', '#2a2420', '#f8f8f6'], 'emperor', .6, 5, { mustache: true }],
      ['White-faced Capuchin', ['#151312', '#151312', '#e8b8a0', '#f2ead8'], 'capuchin', 1, 5, {}],
      ['Tufted Capuchin', ['#5a4028', '#2a1a10', '#c89a7a', '#a88058'], 'capuchin', 1, 5, {}],
      ['Black Spider Monkey', ['#151413', '#151413', '#4a3a34', '#1e1c1a'], 'primate', 1.25, 5, { arm: 1.45 }],
      ['Black Howler Monkey', ['#151413', '#151413', '#2a2220', '#151413'], 'primate', 1.3, 5, {}],
      ['Rhesus Macaque', ['#9a7a58', '#7a5a3a', '#e8b0a0', '#c8a888'], 'primate', 1.2, 5, { shortTail: true }],
      ['Japanese Macaque (Snow Monkey)', ['#a8a098', '#8a8278', '#e86a6a', '#c8c0b8'], 'primate', 1.25, 5, { shortTail: true, long: true }],
      ['Vervet Monkey', ['#8a8a70', '#5a5a48', '#151515', '#f2f0e8'], 'vervet', 1.05, 5, {}],
      ['Night (Owl) Monkey', ['#8a7a6a', '#3a3028', '#e8d8c0', '#f2b870'], 'owl', .75, 5, { bigEyes: true }],
      ['Mandrill', ['#5a5a3a', '#3a3a28', '#d83030', '#3a6ad0'], 'mandrill', 1.5, 5, { shortTail: true }]
    ],
    rabbit: [
      ['Holland Lop', ['#c88a5a', '#8a5a3a', '#f2e6d6'], 'bicolor', .8, 3, { lop: true }],
      ['Netherland Dwarf', ['#7a7068', '#4a4440', '#d8d0c8'], 'ticked', .6, 3, {}],
      ['Mini Rex', ['#3a3634', '#2a2624', '#5a5654'], 'solid', .8, 3, { rex: true }],
      ['Flemish Giant', ['#8a8a8a', '#5a5a5a', '#c8c8c8'], 'ticked', 1.6, 3, {}],
      ['Lionhead', ['#e8d0a8', '#c8a878', '#f8f0e0'], 'solid', .75, 3, { maneLong: true }],
      ['Dutch', ['#2a2626', '#2a2626', '#f8f6f2'], 'dutch', .85, 2, {}],
      ['English Angora', ['#f4f2ee', '#e8e4dc', '#ffffff'], 'solid', .9, 5, { long: true }],
      ['Californian', ['#f4f2ee', '#2a2420', '#ffffff'], 'point', 1.1, 2, { eye: '#c8485a' }],
      ['New Zealand White', ['#f6f4f0', '#e8e4dc', '#ffffff'], 'solid', 1.2, 2, { eye: '#c8485a' }],
      ['Mini Lop', ['#8a6a4a', '#5a4a3a', '#e8dcc8'], 'ticked', .9, 3, { lop: true }],
      ['Harlequin', ['#d8883a', '#2a2420', '#f0c890'], 'harleq', 1, 3, {}],
      ['English Spot', ['#f6f4f0', '#2a2420', '#ffffff'], 'spot', 1, 3, {}],
      ['Rex', ['#7a4a30', '#5a3420', '#a87050'], 'solid', 1.05, 3, { rex: true }]
    ],
    guineapig: [
      ['American Guinea Pig', ['#f6f2ea', '#d8a060', '#3a2a20'], 'calico', 1, 2, {}],
      ['Abyssinian Guinea Pig', ['#8a5a3a', '#f2ead8', '#2a2018'], 'calico', 1, 3, { curly: true }],
      ['Peruvian Guinea Pig', ['#e8c890', '#8a5a3a', '#f8f2e6'], 'calico', 1.05, 4, { long: true }],
      ['Teddy Guinea Pig', ['#a8784a', '#6a4a2a', '#d8b890'], 'solid', 1, 2, { rex: true }],
      ['Skinny Pig', ['#c89a8a', '#8a5a4a', '#e8c0b0'], 'solid', .95, 4, { hairless: true }],
      ['Silkie (Sheltie) Guinea Pig', ['#f2e8d8', '#c8a878', '#ffffff'], 'calico', 1, 4, { long: true }],
      ['Texel Guinea Pig', ['#d8b080', '#a87848', '#f4e8d4'], 'solid', 1, 4, { long: true, curly: true }],
      ['Himalayan Guinea Pig', ['#f6f2ea', '#2a2420', '#ffffff'], 'point', 1, 3, { eye: '#c8485a' }]
    ],
    hedgehog: [
      ['African Pygmy (Salt & Pepper)', ['#4a3a2e', '#f2ead8', '#f4ecdc'], 'hedgehog', 1, 3, {}],
      ['Albino Hedgehog', ['#f4f0e8', '#ffffff', '#f8f4ec'], 'hedgehog', 1, 3, { eye: '#c8485a' }],
      ['Cinnicot Hedgehog', ['#c08a5a', '#f8eedc', '#f6ecdc'], 'hedgehog', 1, 3, {}],
      ['Chocolate Hedgehog', ['#3a2a20', '#d8c8b0', '#e8dcc8'], 'hedgehog', 1, 3, {}]
    ],
    tortoise: [
      ['Russian Tortoise', ['#8a7a4a', '#3a2e1a', '#b8a888'], 'shell', 1, 2, {}],
      ['Hermann\'s Tortoise', ['#c8a040', '#2a2010', '#b8a888'], 'shell', 1, 2, {}],
      ['Sulcata Tortoise', ['#b8945a', '#6a5030', '#c8b090'], 'shell', 2.6, 4, { hab: 'yard' }],
      ['Leopard Tortoise', ['#e8d8a8', '#3a2a18', '#c8b090'], 'shellspots', 1.8, 3, { hab: 'yard' }],
      ['Eastern Box Turtle', ['#4a3a20', '#e8b030', '#6a5a40'], 'shellspots', .8, 3, {}],
      ['Red-eared Slider', ['#4a6a3a', '#e8d040', '#5a7a4a'], 'slider', .9, 4, {}]
    ],
    lizard: [
      ['Bearded Dragon', ['#c8a070', '#8a5a30', '#e8d0a0'], 'bearded', 1, 3, {}],
      ['Leopard Gecko', ['#f2d050', '#2a2018', '#f6f0e0'], 'gecko', .8, 2, {}],
      ['Crested Gecko', ['#b8784a', '#e8c890', '#8a5030'], 'skink', .7, 2, {}],
      ['Green Iguana', ['#5aa040', '#2a5a28', '#8ac868'], 'iguana', 2.2, 5, {}],
      ['Veiled Chameleon', ['#4ab040', '#e8d040', '#2a8a3a'], 'chameleon', .9, 5, {}],
      ['Panther Chameleon', ['#30a0c8', '#e84a3a', '#f2d040'], 'chameleon', .9, 5, {}],
      ['Blue-tongued Skink', ['#a89070', '#4a3a28', '#d8c8a8'], 'skink', 1.2, 3, {}],
      ['Uromastyx', ['#e8c040', '#6a8a3a', '#c8a050'], 'solid', 1, 4, {}]
    ],
    fox: [
      ['Red Fox', ['#d0702a', '#151210', '#f6f2ea'], 'fox', 1, 4, {}],
      ['Arctic Fox', ['#f4f4f2', '#d8d8d4', '#ffffff'], 'solid', .9, 4, {}],
      ['Fennec Fox', ['#e8cc98', '#c8a070', '#faf4e8'], 'fox', .55, 4, { bigEars: true }],
      ['Silver Fox', ['#1d1d1f', '#6a6a6e', '#f4f4f2'], 'fox', 1, 4, {}],
      ['Marble Fox', ['#f2f2f0', '#3a3a3c', '#ffffff'], 'harlequin', 1, 4, {}],
      ['Gray Fox', ['#8a8a88', '#b8582a', '#f2f0e8'], 'grayfox', .9, 4, {}]
    ],
    horse: [
      ['Arabian', ['#7a4a2a', '#151210', '#f2ead8'], 'bay', .9, 4, {}],
      ['Thoroughbred', ['#6a3a1e', '#151210', '#f4ece0'], 'bay', 1, 4, {}],
      ['Clydesdale', ['#5a3420', '#1a1210', '#f6f2ea'], 'clyde', 1.2, 4, { feather: true }],
      ['Shetland Pony', ['#2a2420', '#151210', '#f2ead8'], 'solid', .45, 3, { stocky: true }],
      ['Appaloosa', ['#f2ece2', '#4a3020', '#f8f4ec'], 'appy', 1, 4, {}],
      ['American Paint Horse', ['#7a4a2a', '#151210', '#f6f2ea'], 'pinto', 1, 4, {}],
      ['Friesian', ['#121212', '#0a0a0a', '#1a1a1a'], 'solid', 1.05, 4, { feather: true }],
      ['Palomino Quarter Horse', ['#e0b060', '#f4ead0', '#f8f0dc'], 'palomino', 1, 3, {}],
      ['Miniature Horse', ['#a8a098', '#3a3634', '#f2f0ea'], 'dapple', .35, 3, { stocky: true }]
    ],
    goat: [
      ['Nigerian Dwarf Goat', ['#5a3a24', '#151210', '#f2ead8'], 'parti', .6, 3, {}],
      ['Pygmy Goat', ['#4a4a4a', '#151515', '#d8d8d0'], 'saddle', .55, 3, { stocky: true }],
      ['Nubian Goat', ['#8a5030', '#3a2018', '#f2e6d4'], 'parti', 1, 3, { lopEars: true, noHorns: true }],
      ['Alpine Goat', ['#c8985a', '#151210', '#f2e6d4'], 'saddle', 1, 3, {}],
      ['Boer Goat', ['#f6f2ea', '#8a3a20', '#ffffff'], 'boer', 1.15, 3, { lopEars: true }],
      ['Angora Goat', ['#f6f4ef', '#e8e4dc', '#ffffff'], 'solid', .9, 4, { wool: true }]
    ],
    sheep: [
      ['Suffolk Sheep', ['#f2ece0', '#151312', '#f8f4ec'], 'blackface', 1, 3, {}],
      ['Merino Sheep', ['#f2ead8', '#e6dcc8', '#f6f0e4'], 'solid', 1, 3, { horns: true }],
      ['Jacob Sheep', ['#f6f2ea', '#2a2420', '#ffffff'], 'jacob', .9, 3, { horns: true }],
      ['Babydoll Southdown', ['#f0e6d4', '#d8c8b0', '#f6eee0'], 'solid', .65, 2, {}]
    ],
    pig: [
      ['Juliana Pig', ['#f2c4b4', '#3a2a24', '#f2d0c4'], 'pied', .7, 3, {}],
      ['Kunekune', ['#c89a5a', '#3a2a1a', '#e8c090'], 'pied', .9, 3, {}],
      ['Vietnamese Pot-bellied Pig', ['#2a2626', '#1a1818', '#3a3434'], 'solid', 1, 3, {}],
      ['Göttingen Minipig', ['#f2c8b8', '#e8b0a0', '#f8dcd0'], 'solid', .75, 3, {}],
      ['Mangalica (Woolly Pig)', ['#e8dcc0', '#c8b090', '#f2ead8'], 'solid', 1.2, 4, { wool: true }]
    ],
    camelid: [
      ['Huacaya Alpaca', ['#e8d8b8', '#c8b088', '#f6eee0'], 'solid', 1, 4, {}],
      ['Suri Alpaca', ['#4a3a30', '#2a2018', '#6a5a4a'], 'solid', 1, 4, { long: true }],
      ['Llama', ['#f2ece2', '#5a3a24', '#ffffff'], 'pinto', 1.3, 4, {}]
    ],
    poultry: [
      ['Silkie Chicken', { body: '#f6f4ef', belly: '#f8f6f2', head: '#f6f4ef', wing: '#efece6', tail: '#f2efe8', beak: '#6a6a7a', comb: '#5a3a4a', legs: '#6a6a7a', crest: '#f8f6f2' }, 'chicken', .3, 2, { crest: 3, fluffy: true, comb: true }],
      ['Rhode Island Red', { body: '#8a2e14', belly: '#9a3a1a', head: '#a04420', wing: '#7a2810', tail: '#151210', beak: '#e8c060', comb: '#d81e1e', legs: '#e8c060' }, 'chicken', .42, 1, { comb: true }],
      ['Barred Plymouth Rock', { body: '#d8d8d4', belly: '#e2e2de', head: '#d8d8d4', wing: '#d0d0cc', bars: '#2a2a2a', tail: '#c8c8c4', beak: '#e8c060', comb: '#d81e1e', legs: '#e8c060' }, 'barred', .42, 1, { comb: true }],
      ['Polish Chicken', { body: '#151515', belly: '#1a1a1a', head: '#151515', wing: '#151515', tail: '#151515', beak: '#3a3a3a', comb: '#d81e1e', legs: '#5a5a6a', crest: '#f6f4ef' }, 'chicken', .38, 3, { crest: 3, comb: true }],
      ['Buff Orpington', { body: '#e0a858', belly: '#e8b868', head: '#e0a858', wing: '#d89848', tail: '#c88838', beak: '#e8c890', comb: '#d81e1e', legs: '#e8c8a8' }, 'chicken', .45, 1, { comb: true, fluffy: true }],
      ['Pekin Duck', { body: '#f8f6ee', belly: '#faf8f2', head: '#f8f6ee', wing: '#f2efe6', tail: '#f2efe6', beak: '#f2a030', legs: '#f2a030' }, 'duck', .45, 2, { duck: true }],
      ['Mallard Duck', { body: '#8a8478', belly: '#a89a8a', head: '#1a6a3a', wing: '#6a6458', wing2: '#3a4ad0', chest: '#6a3a2a', tail: '#2a2a2a', beak: '#e8d040', legs: '#f2802a' }, 'duck', .45, 3, { duck: true }],
      ['Call Duck', { body: '#f6f4f0', belly: '#f8f6f2', head: '#f6f4f0', wing: '#efece6', tail: '#efece6', beak: '#f2a030', legs: '#f2a030' }, 'duck', .28, 3, { duck: true }]
    ]
  };
  let added = 0;
  for (const sp in V) {
    D.VARIANTS[sp] = V[sp];
    D.BREEDS[sp] = V[sp].map((v, i) => {
      const [name, cols, pattern, size, diff, extra] = v;
      let pal;
      if (Array.isArray(cols)) pal = { a: cols[0], b: cols[1], c: cols[2], d: cols[3] || cols[2], eye: (extra && extra.eye) || (sp === 'monkey' && extra && extra.bigEyes ? '#8a5a1a' : '#1a1410'), nose: '#2a2020' };
      else pal = Object.assign({ eye: '#151210' }, cols);
      added++;
      return Object.assign({ id: sp + '_' + i, species: sp, name, pattern, pal, size, diff, fur: '1' }, extra || {});
    });
  }
  D.NEW_ANIMAL_COUNT = added;

  /* ---------------- items ---------------- */
  const ALL = D.SPECIES_ORDER.slice();
  D.ALL_SPECIES = ALL;
  const add = (cat, id, name, icon, price, species, effects, extra) => { const it = Object.assign({ cat, id, name, icon, price, species, effects, consumable: cat !== 'toy' && cat !== 'habitat' }, extra || {}); D.ITEMS.push(it); D.ITEM[id] = it; };
  add('food', 'primatechow', 'Primate Biscuits', '🍪', 12, ['ape', 'monkey'], { hunger: 42, health: 3 });
  add('food', 'rabbitpellet', 'Timothy Rabbit Pellets', '🟤', 8, ['rabbit'], { hunger: 35, health: 2 });
  add('food', 'gppellet', 'Guinea Pig Pellets (+Vit C)', '🟢', 9, ['guineapig'], { hunger: 38, health: 4 }, { vitC: true });
  add('food', 'crickets', 'Crickets & Dubia Roaches', '🦗', 8, ['lizard', 'hedgehog', 'poultry', 'possum', 'monkey'], { hunger: 35, fun: 10 });
  add('food', 'reptilegreens', 'Reptile Greens Mix', '🥬', 7, ['tortoise', 'lizard', 'rabbit', 'guineapig'], { hunger: 35, health: 3 });
  add('food', 'hedgehogfood', 'Hedgehog Diet', '🥣', 10, ['hedgehog'], { hunger: 42, health: 2 });
  add('food', 'horsefeed', 'Horse Feed & Forage', '🌾', 20, ['horse'], { hunger: 45, health: 2 });
  add('food', 'livestock', 'Goat, Sheep & Camelid Ration', '🌾', 15, ['goat', 'sheep', 'camelid'], { hunger: 45, health: 2 });
  add('food', 'pigpellet', 'Mini Pig Pellets', '🐷', 12, ['pig'], { hunger: 45, health: 2 });
  add('food', 'layer', 'Layer Pellets & Scratch', '🌽', 8, ['poultry'], { hunger: 42, health: 2 });
  add('food', 'foxfood', 'Canid Raw Mix', '🍖', 14, ['fox'], { hunger: 45, health: 2 });
  add('food', 'carrottreat', 'Carrot Treat Sticks', '🥕', 5, ['rabbit', 'guineapig', 'horse', 'pig', 'goat', 'camelid'], { hunger: 8, fun: 15, social: 4 }, { treat: true });
  add('food', 'fruitbar', 'Primate Fruit Bar', '🍌', 6, ['ape', 'monkey'], { hunger: 10, fun: 15, social: 4 }, { treat: true });
  add('toy', 'climbframe', 'Jungle Climbing Frame', '🧗', 60, ['ape', 'monkey', 'squirrel', 'goat'], { fun: 32, energy: -8 });
  add('toy', 'hayball', 'Willow Hay Ball', '🧺', 6, ['rabbit', 'guineapig', 'chinchilla'], { fun: 22, hunger: 4 });
  add('toy', 'baskrock', 'Basking Rock', '🪨', 18, ['lizard', 'tortoise', 'snake'], { fun: 16, health: 3 });
  add('toy', 'jollyball', 'Jolly Ball', '⚽', 25, ['horse', 'goat', 'pig', 'camelid', 'dog'], { fun: 28, energy: -6 });
  add('toy', 'rootbox', 'Rooting Box', '📦', 15, ['pig', 'hedgehog', 'poultry'], { fun: 26 });
  add('care', 'hoofpick', 'Hoof Pick & Rasp', '🧲', 15, ['horse', 'goat', 'sheep', 'camelid', 'pig'], { health: 6, hygiene: 10 }, { consumable: false });
  add('care', 'shears', 'Wool Shears', '✂️', 30, ['sheep', 'camelid', 'goat'], { hygiene: 25, health: 4 }, { consumable: false });
  add('medicine', 'vitcdrops', 'Vitamin C Drops', '🍊', 8, ['guineapig'], { health: 8 }, { cures: ['scurvy'], uses: 3 });
  add('habitat', 'stable', 'Stable & Paddock Shelter', '🏚️', 120, ['horse', 'goat', 'sheep', 'camelid', 'pig'], {}, { bonus: { energy: 1.3 }, desc: 'Farm animals rest 30% better.' });
  add('habitat', 'coop', 'Predator-proof Coop', '🛖', 70, ['poultry'], {}, { bonus: { energy: 1.4, health: 1 }, desc: 'Flock sleeps safely.' });
  add('habitat', 'hutch', 'Two-storey Hutch & Run', '🏠', 55, ['rabbit', 'guineapig', 'hedgehog'], {}, { bonus: { fun: .8 }, desc: 'Small pets lose fun 20% slower.' });
  // extend existing items to new species
  const ext = (id, sps) => { const it = D.ITEM[id]; if (it) sps.forEach(s => { if (!it.species.includes(s)) it.species.push(s); }); };
  ext('hay', ['rabbit', 'guineapig', 'horse', 'goat', 'sheep', 'camelid', 'tortoise']);
  ext('fruitmix', ['ape', 'monkey', 'pig', 'tortoise', 'fox']);
  ext('mealworm', ['lizard', 'hedgehog', 'poultry', 'fox', 'monkey']);
  ext('seeds', ['poultry']); ext('millet', ['poultry']); ext('nutmix', ['ape', 'monkey']); ext('omni', ['fox', 'hedgehog']);
  ext('puzzle', ['ape', 'monkey', 'pig', 'fox']); ext('mirror', ['monkey']); ext('ball', ['fox']); ext('tunnel', ['rabbit', 'guineapig', 'hedgehog', 'fox']);
  ext('brush', ['rabbit', 'guineapig', 'horse', 'goat', 'sheep', 'camelid', 'ape', 'monkey', 'fox']);
  ext('bedding', ['rabbit', 'guineapig', 'hedgehog']); ext('shampoo', ['fox']); ext('nailclip', ['rabbit', 'guineapig', 'hedgehog', 'poultry']);
  ext('heatlamp', ['lizard', 'tortoise']); ext('uvb', ['lizard', 'tortoise', 'ape', 'monkey']); ext('bed', ['fox', 'ape', 'monkey', 'pig']); ext('salt', ['horse', 'goat', 'sheep', 'camelid']);
  ext('flea', ['ape', 'monkey', 'rabbit', 'guineapig', 'hedgehog', 'fox', 'horse', 'goat', 'sheep', 'pig', 'camelid']);
  ext('eardrops', ['rabbit', 'fox']); ext('autofeeder', ['ape', 'monkey', 'rabbit', 'guineapig', 'hedgehog', 'tortoise', 'lizard', 'fox', 'horse', 'goat', 'sheep', 'pig', 'camelid', 'poultry']);
  ['vitamins', 'dewormer', 'firstaid', 'charcoal'].forEach(id => D.ITEM[id].species = ALL.slice());
  const eat = { apple: ['horse', 'goat', 'rabbit', 'ape', 'monkey', 'pig', 'camelid', 'sheep', 'poultry', 'tortoise'], carrot: ['rabbit', 'horse', 'guineapig', 'goat', 'pig', 'camelid', 'sheep', 'ape'],
    banana: ['ape', 'monkey', 'pig'], blueberry: ['ape', 'monkey', 'fox', 'poultry', 'lizard', 'hedgehog', 'guineapig'], kale: ['rabbit', 'guineapig', 'tortoise', 'lizard', 'goat', 'poultry', 'ape', 'monkey', 'pig'],
    pepper: ['guineapig', 'rabbit', 'ape', 'monkey', 'lizard', 'tortoise'], broccoli: ['pig', 'ape', 'guineapig'], sweetpotato: ['pig', 'ape', 'monkey', 'tortoise'], greenbeans: ['pig', 'guineapig', 'ape'],
    egg: ['ape', 'monkey', 'fox', 'hedgehog', 'pig'], chicken: ['fox', 'hedgehog', 'ape'], turkey: ['fox', 'hedgehog'], beef: ['fox'], corn: ['poultry', 'pig', 'monkey'], oats: ['horse', 'goat', 'poultry', 'pig'],
    strawberry: ['ape', 'monkey', 'tortoise', 'guineapig', 'rabbit'], pumpkin: ['pig', 'tortoise', 'ape', 'goat', 'poultry'], milletseed: ['poultry'], acorn: ['pig'], calcium: ['lizard', 'tortoise', 'poultry'],
    rosehip: ['rabbit', 'guineapig'], chamomile: ['rabbit', 'guineapig'], peas: ['poultry', 'tortoise', 'pig'], spinach: ['tortoise'], walnut: ['ape', 'monkey'], barley: ['horse', 'goat', 'sheep', 'pig'] };
  for (const id in eat) ext(id, eat[id]);
  const tox = { avocado: ['rabbit', 'guineapig', 'horse', 'goat', 'sheep', 'poultry', 'camelid'], onion: ['rabbit', 'guineapig', 'horse', 'goat', 'sheep', 'pig', 'ape', 'monkey', 'fox', 'camelid', 'poultry', 'hedgehog'],
    garlic: ['rabbit', 'guineapig', 'horse', 'fox', 'hedgehog'], grapes: ['fox'], chips: ['rabbit', 'guineapig', 'hedgehog', 'poultry', 'tortoise', 'lizard'], xylitol: ['fox'], chocolate: ALL };
  for (const id in tox) { const it = D.ITEM[id]; tox[id].forEach(s => { if (!it.toxic.includes(s)) it.toxic.push(s); it.species = it.species.filter(x => !it.toxic.includes(x)); }); }

  /* ---------------- recipes ---------------- */
  D.RECIPES.push(
    { id: 'ape_forage', species: ['ape'], name: 'Primate Forage Bowl', icon: '🥗', ing: { banana: 1, apple: 1, kale: 1, egg: 1 }, effects: { hunger: 65, fun: 25, health: 8 }, time: '15 min',
      steps: ['Chop banana and seedless apple into chunks.', 'Tear kale into big leaves.', 'Hard-boil an egg, quarter it.', 'Hide everything in a puzzle box or scatter it — foraging is half the meal.'], note: 'Real apes eat mostly leaves & fruit; variety and foraging are key.' },
    { id: 'monkey_mix', species: ['monkey'], name: 'Monkey Forage Medley', icon: '🫐', ing: { blueberry: 1, sweetpotato: 1, egg: 1, pepper: 1 }, effects: { hunger: 60, fun: 25, health: 8 }, time: '25 min',
      steps: ['Steam diced sweet potato until soft.', 'Add blueberries and diced bell pepper.', 'Add a little chopped cooked egg for protein.', 'Serve small portions several times a day.'], note: 'New World monkeys need dietary vitamin D3.' },
    { id: 'rabbit_salad', species: ['rabbit'], name: 'Bunny Garden Salad', icon: '🥬', ing: { hay: 1, kale: 1, pepper: 1 }, effects: { hunger: 55, fun: 20, health: 10 }, time: '5 min',
      steps: ['Start with a big pile of fresh timothy hay.', 'Add a handful of washed kale and a few strips of bell pepper.', 'Carrot only as a tiny treat — it is sugary.', 'Introduce new greens slowly.'] },
    { id: 'gp_vitc', species: ['guineapig'], name: 'Vitamin C Veggie Plate', icon: '🫑', ing: { pepper: 1, kale: 1, hay: 1 }, effects: { hunger: 55, fun: 20, health: 14 }, time: '5 min', vitC: true,
      steps: ['Slice bell pepper (red and yellow are highest in vitamin C).', 'Add kale leaves.', 'Serve beside fresh hay.', 'Feed daily — guinea pigs cannot make vitamin C.'], note: 'Prevents scurvy.' },
    { id: 'hog_bites', species: ['hedgehog'], name: 'Hedgehog Protein Bites', icon: '🍗', ing: { chicken: 1, egg: 1, mealworm: 1 }, effects: { hunger: 60, fun: 18, health: 8 }, time: '20 min',
      steps: ['Boil plain chicken and chop finely.', 'Add a little scrambled egg (no milk, no butter).', 'Top with a few mealworms.', 'Serve in the evening.'], note: 'Never give milk — hedgehogs are lactose intolerant.' },
    { id: 'tort_salad', species: ['tortoise'], name: 'Tortoise Weed & Greens Salad', icon: '🌿', ing: { kale: 1, hay: 1, calcium: 1 }, effects: { hunger: 60, fun: 12, health: 12 }, time: '5 min',
      steps: ['Chop leafy greens (kale, dandelion, plantain weeds).', 'Mix with soft hay for grazers.', 'Dust lightly with calcium powder.', 'Serve under the basking lamp in the morning.'] },
    { id: 'lizard_insects', species: ['lizard'], name: 'Dusted Insect Platter', icon: '🦗', ing: { crickets: 1, calcium: 1, pepper: 1 }, effects: { hunger: 60, fun: 18, health: 10 }, time: '5 min',
      steps: ['Gut-load insects with veg 24 h beforehand.', 'Shake insects in a bag with calcium powder.', 'Offer a few at a time.', 'Add finely chopped greens for omnivores (bearded dragons).'] },
    { id: 'fox_supper', species: ['fox'], name: 'Fox Supper', icon: '🍖', ing: { chicken: 1, egg: 1, blueberry: 1 }, effects: { hunger: 65, fun: 18, health: 8 }, time: '20 min',
      steps: ['Cook plain chicken thigh.', 'Add a boiled egg.', 'Sprinkle a few berries.', 'Scatter-feed so the fox can forage.'] },
    { id: 'horse_mash', species: ['horse'], name: 'Carrot & Apple Oat Mash', icon: '🍎', ing: { oats: 1, carrot: 1, apple: 1, hay: 1 }, effects: { hunger: 55, fun: 20, health: 6 }, time: '15 min', treat: true,
      steps: ['Soak a small handful of oats in warm water.', 'Grate carrot and apple in (cut lengthways to prevent choking).', 'Serve as a treat alongside plenty of hay.', 'Change horse diets gradually.'] },
    { id: 'browse_bundle', species: ['goat', 'sheep'], name: 'Browse Bundle', icon: '🌿', ing: { hay: 1, kale: 1, apple: 1 }, effects: { hunger: 60, fun: 18, health: 6 }, time: '5 min',
      steps: ['Tie a bundle of hay and safe leafy branches.', 'Hang it at head height.', 'Add a few apple slices as a reward.'] },
    { id: 'pig_bowl', species: ['pig'], name: 'Mini Pig Veggie Bowl', icon: '🥦', ing: { sweetpotato: 1, broccoli: 1, greenbeans: 1, pigpellet: 1 }, effects: { hunger: 65, fun: 20, health: 8 }, time: '20 min',
      steps: ['Steam sweet potato, broccoli and green beans.', 'Mix with the daily pig pellets.', 'Scatter some in the grass for rooting.', 'Measure portions — mini pigs overeat easily.'] },
    { id: 'alpaca_mix', species: ['camelid'], name: 'Alpaca Pasture Mix', icon: '🌾', ing: { hay: 1, carrot: 1, livestock: 1 }, effects: { hunger: 60, fun: 15, health: 8 }, time: '5 min',
      steps: ['Fill a feeder with grass hay.', 'Add camelid ration.', 'Add a few carrot pieces as a treat.'] },
    { id: 'flock_scramble', species: ['poultry'], name: 'Flock Treat Scramble', icon: '🍳', ing: { egg: 1, kale: 1, corn: 1, mealworm: 1 }, effects: { hunger: 50, fun: 25, health: 6 }, time: '10 min', treat: true,
      steps: ['Scramble an egg fully cooked (no salt).', 'Mix with chopped kale and sweet corn.', 'Scatter with mealworms.', 'Treats ≤10% of the diet — layer feed first.'] }
  );

  /* ---------------- stories ---------------- */
  const st = (title, starter, name, intro, ch) => ({ title, starter, name, intro, chapters: ch.map(([t, s, g, r]) => ({ t, s, g, r })) });
  Object.assign(D.STORIES, {
    ape: st('The Sanctuary Promise', 'Chimpanzee', 'Kibo', 'Kibo was rescued from a roadside show. You volunteer at a sanctuary that promises he will never perform again.', [
      ['Quiet Arrival', 'Kibo is scared and silent. Food and water first.', [['feed', 2], ['drink', 2]], 180],
      ['Something to Do', 'Apes need puzzles. Get enrichment and play.', [['buy', 1], ['play', 5]], 220],
      ['Grooming Circle', 'Chimps bond through grooming. Brush and comfort him.', [['clean', 2], ['pet', 5]], 220],
      ['Health Check', 'A primate vet must check him.', [['vet', 1], ['health', 90]], 250],
      ['A Troop at Last', 'Kibo is ready to meet other chimps. One perfect day first.', [['happy', 24], ['bond', 60]], 600]]),
    monkey: st('The Squirrel Monkey Troop', 'Common Squirrel Monkey', 'Mango', 'Mango was seized from an illegal pet trade bust. Squirrel monkeys live in troops of 50 — Mango has been alone for a year.', [
      ['Safe Space', 'Feed Mango and let him rest.', [['feed', 2], ['sleep', 1]], 160],
      ['Climb!', 'Monkeys must climb. Get the climbing frame or play.', [['buy', 1], ['play', 5]], 200],
      ['Fresh Forage', 'Cook a forage medley.', [['cook', 1], ['feed', 2]], 200],
      ['Stress Check', 'A vet checks him for stress-related illness.', [['vet', 1], ['health', 90]], 220],
      ['Join the Troop', 'Keep him thriving for a full day before he joins a sanctuary troop.', [['happy', 24]], 500]]),
    rabbit: st('The Easter Bunny Problem', 'Holland Lop', 'Clover', 'Every spring, shelters fill with "Easter bunnies" bought on impulse. Clover was one of them.', [
      ['Hay, Hay, Hay', 'Rabbits need unlimited hay. Feed and water.', [['feed', 3], ['drink', 2]], 120],
      ['Binky!', 'Happy rabbits jump and twist — a "binky". Play!', [['play', 4], ['pet', 4]], 150],
      ['Litter Training', 'Rabbits can be litter trained. Clean the tray.', [['clean', 2], ['buy', 1]], 150],
      ['Garden Salad', 'Cook a bunny salad.', [['cook', 1], ['health', 85]], 180],
      ['Bonded', 'A full happy day and a strong bond.', [['happy', 24], ['bond', 60]], 380]]),
    guineapig: st('Wheek Wheek!', 'American Guinea Pig', 'Popcorn', 'Popcorn squeaks "wheek!" every time the fridge opens. But her teeth look sore and her coat is rough…', [
      ['Vitamin C', 'Guinea pigs need vitamin C every day. Feed her.', [['feed', 3]], 130],
      ['The Vet', 'Rough coat + sore joints = possible scurvy. See a vet.', [['vet', 1], ['drink', 2]], 160],
      ['Pepper Power', 'Cook a vitamin C veggie plate.', [['cook', 1], ['health', 88]], 170],
      ['Popcorning', 'Happy guinea pigs "popcorn" (jump). Play!', [['play', 4], ['pet', 4]], 160],
      ['Wheek of Joy', 'A whole day of happiness.', [['happy', 24]], 360]]),
    hedgehog: st('Night Hedgehog', 'African Pygmy (Salt & Pepper)', 'Pickle', 'Pickle huffs and pops whenever you come near. Hedgehogs take patience.', [
      ['Huff & Puff', 'Feed him in the evening and leave him be.', [['feed', 2], ['sleep', 1]], 140],
      ['Anointing', 'He smells something new and foams at the mouth — normal "anointing"! Handle gently.', [['pet', 4], ['clean', 1]], 160],
      ['Bug Hunt', 'Cook protein bites with mealworms.', [['cook', 1], ['feed', 2]], 170],
      ['Quill Check', 'Losing quills? Check for mites at the vet.', [['vet', 1], ['health', 90]], 200],
      ['Unrolled', 'Pickle finally unrolls in your hands. One perfect day.', [['happy', 24], ['bond', 50]], 380]]),
    tortoise: st('One Hundred Years', 'Russian Tortoise', 'Sheldon', 'Sheldon belonged to your great-grandmother. He might outlive you too.', [
      ['Warm Up', 'Tortoises need heat. Buy a heat lamp.', [['buy', 1], ['sleep', 1]], 150],
      ['Breakfast', 'Feed greens and give water.', [['feed', 2], ['drink', 2]], 140],
      ['Soak', 'Weekly soaks keep tortoises hydrated.', [['clean', 2]], 140],
      ['Shell Check', 'A reptile vet checks his shell & beak.', [['vet', 1], ['health', 90]], 200],
      ['Another Century', 'Keep Sheldon thriving for a full day.', [['happy', 24]], 380]]),
    lizard: st('Dragon in a Shoebox', 'Bearded Dragon', 'Spike', 'Spike was sold in a tiny tub with no heat. His legs are wobbly.', [
      ['Heat & Light', 'Buy heat or UVB — reptiles need it to digest.', [['buy', 1], ['sleep', 1]], 160],
      ['Dusted Bugs', 'Feed insects dusted with calcium.', [['feed', 3]], 150],
      ['Calcium Clinic', 'Wobbly legs = metabolic bone disease. Vet!', [['vet', 1], ['cook', 1]], 210],
      ['Glass Surfing', 'Bored dragons pace. Play and handle gently.', [['play', 3], ['pet', 3]], 170],
      ['Arm Waving', 'Spike waves hello. A perfect day.', [['happy', 24]], 380]]),
    fox: st('The Fur Farm Fox', 'Silver Fox', 'Ember', 'Ember was rescued when a fur farm closed. She has never touched grass.', [
      ['First Grass', 'Feed and water her.', [['feed', 2], ['drink', 2]], 160],
      ['Dig!', 'Foxes need to dig and play.', [['play', 5]], 180],
      ['Fox Supper', 'Cook a fox supper.', [['cook', 1], ['feed', 1]], 190],
      ['Vaccinations', 'A vet visit for vaccines and parasite checks.', [['vet', 1], ['health', 90]], 220],
      ['Sanctuary Life', 'A full day of fox happiness.', [['happy', 24], ['bond', 50]], 460]]),
    horse: st('The Retired Racehorse', 'Thoroughbred', 'Midnight Rose', 'Rose raced for five years. Now she needs to learn how to be just a horse.', [
      ['Turnout', 'Feed and water her.', [['feed', 2], ['drink', 3]], 200],
      ['Grooming Bond', 'Grooming builds trust.', [['clean', 3], ['pet', 3]], 220],
      ['Slow Down', 'Gentle walks and play.', [['play', 4]], 220],
      ['Hooves & Teeth', 'Vet and farrier visit.', [['vet', 1], ['health', 90]], 260],
      ['Second Career', 'A full day of contentment.', [['happy', 24], ['bond', 60]], 650]]),
    goat: st('The Goat Who Ate the Fence', 'Nigerian Dwarf Goat', 'Waffles', 'Waffles has escaped your neighbour\'s farm three times. Now he is yours.', [
      ['Snack Attack', 'Feed proper browse before he eats the shed.', [['feed', 3]], 140],
      ['King of the Hill', 'Goats need to climb & play.', [['play', 4]], 160],
      ['Browse Bundle', 'Cook a browse bundle.', [['cook', 1], ['drink', 2]], 170],
      ['Hoof Trim', 'Vet visit & hoof care.', [['vet', 1], ['clean', 1]], 190],
      ['Goat Yoga', 'A day of happy bleats.', [['happy', 24]], 380]]),
    sheep: st('Lamb on the Hill', 'Babydoll Southdown', 'Dolly', 'Dolly was rejected by her mother. You bottle-raised her — now she follows you everywhere.', [
      ['Bottle Baby', 'Feed and water her.', [['feed', 3], ['drink', 2]], 140],
      ['Follow the Leader', 'Sheep love company. Pet and play.', [['pet', 5], ['play', 2]], 160],
      ['Fresh Pasture', 'Cook a browse bundle.', [['cook', 1]], 160],
      ['Flock Health', 'Vet check for worms & feet.', [['vet', 1], ['health', 90]], 200],
      ['Part of the Flock', 'A full happy day.', [['happy', 24], ['bond', 60]], 380]]),
    pig: st('Not-So-Mini Pig', 'Juliana Pig', 'Truffle', 'Truffle was sold as a "teacup pig". Spoiler: there is no such thing.', [
      ['Root & Snout', 'Feed measured meals.', [['feed', 3]], 140],
      ['Mud Spa', 'Pigs need mud for sun protection.', [['clean', 2], ['play', 2]], 160],
      ['Clever Pig', 'Pigs learn tricks fast — play & pet.', [['play', 3], ['pet', 4]], 170],
      ['Veggie Bowl', 'Cook a healthy bowl.', [['cook', 1], ['health', 88]], 180],
      ['Happy Hog', 'A full happy day.', [['happy', 24], ['bond', 60]], 400]]),
    camelid: st('Alpaca Trek', 'Huacaya Alpaca', 'Pablo', 'Pablo arrives from a closing petting zoo with a fleece three years overgrown.', [
      ['Settle In', 'Food and water.', [['feed', 2], ['drink', 2]], 180],
      ['Shearing Day', 'Groom (or shear) that enormous fleece.', [['clean', 3], ['buy', 1]], 220],
      ['Pasture Mix', 'Cook alpaca pasture mix.', [['cook', 1]], 200],
      ['Vet Check', 'Teeth, toenails and parasites.', [['vet', 1], ['health', 90]], 240],
      ['Humming Happily', 'A perfect day.', [['happy', 24], ['bond', 50]], 520]]),
    poultry: st('Backyard Flock', 'Buff Orpington', 'Butterscotch', 'Three ex-battery hens arrive, featherless and blinking at the sky. Butterscotch is the bravest.', [
      ['First Sunlight', 'Feed and water the flock.', [['feed', 2], ['drink', 2]], 120],
      ['Dust Bathing', 'Clean the coop so they can dust bathe.', [['clean', 2]], 130],
      ['Feathers Return', 'Cook a treat scramble.', [['cook', 1], ['health', 85]], 150],
      ['Mite Check', 'Vet check for mites.', [['vet', 1], ['pet', 3]], 170],
      ['Free-Range Queen', 'A full happy day in the sun.', [['happy', 24]], 350]])
  });

  /* ---------------- conditions ---------------- */
  const addSp = (id, sps) => { const d = D.DISEASES.find(x => x.id === id); if (d) sps.forEach(s => d.sp.includes(s) || d.sp.push(s)); };
  addSp('fleas', ['rabbit', 'guineapig', 'fox', 'hedgehog', 'pig']); addSp('worms', ['ape', 'monkey', 'fox', 'horse', 'goat', 'sheep', 'pig', 'camelid', 'poultry', 'lizard']);
  addSp('dental', ['ape', 'monkey', 'horse', 'fox']); addSp('obesity', ['pig', 'rabbit', 'guineapig', 'hedgehog', 'ape', 'monkey']); addSp('uri', ['rabbit', 'guineapig', 'poultry', 'ape', 'monkey']);
  addSp('bloat', ['rabbit', 'guineapig', 'goat', 'sheep', 'camelid']); addSp('malocclusion', ['rabbit', 'guineapig']); addSp('mbd', ['lizard', 'tortoise', 'monkey']); addSp('mites', ['hedgehog', 'poultry', 'lizard']);
  addSp('mange', ['fox', 'pig', 'camelid', 'hedgehog']); addSp('distemper', ['fox']); addSp('heatstroke', ['camelid', 'pig', 'rabbit', 'hedgehog', 'sheep']); addSp('bumblefoot', ['poultry', 'rabbit', 'guineapig']);
  addSp('ringworm', ['rabbit', 'guineapig', 'hedgehog']); addSp('toxicity', ['ape', 'monkey', 'rabbit', 'guineapig', 'fox', 'horse', 'goat', 'sheep', 'pig', 'camelid', 'poultry', 'hedgehog']); addSp('earmites', ['rabbit', 'fox']);
  addSp('diabetes', ['ape', 'monkey']); addSp('hips', ['horse', 'goat', 'pig']);
  Object.assign(D.VET_TX, { colic: 'Colic protocol: pain relief, fluids, hand-walking', hoofcare: 'Hoof trim, foot bath & strict rest', vitc: 'Vitamin C supplementation + diet fix', shell: 'Clean & treat shell, fix humidity/basking' });
  D.DISEASES.push(
    { id: 'colic', name: 'Colic', sp: ['horse'], tx: 'colic', sym: 'lethargy', c: 'Pawing the ground, rolling, looking at her belly.', f: { exam: 'Sweating, rolling, flank-watching.', stetho: 'Reduced gut sounds; heart rate 64 bpm (high).', temp: 'Normal.', xray: 'Gas distension of the large colon.' } },
    { id: 'laminitis', name: 'Laminitis', sp: ['horse', 'pig', 'goat'], tx: 'hoofcare', sym: 'limp', c: 'Rocking back onto the heels, won\'t walk on hard ground.', f: { exam: 'Hot hooves, bounding digital pulses, "sawhorse" stance.', xray: 'Rotation of the coffin bone.', blood: 'High insulin (metabolic syndrome).' } },
    { id: 'footrot', name: 'Foot Rot', sp: ['goat', 'sheep', 'camelid'], tx: 'hoofcare', sym: 'limp', c: 'Limping, smelly feet after a wet week.', f: { exam: 'Foul-smelling separation between the toes.', skin: 'Dichelobacter bacteria on swab.' } },
    { id: 'scurvy', name: 'Scurvy (Vitamin C deficiency)', sp: ['guineapig'], tx: 'vitc', sym: 'limp', c: 'Rough coat, reluctant to move, sore joints.', f: { exam: 'Swollen joints, rough coat, gum bleeding.', eyesears: 'Gums bleed easily.', blood: 'Low vitamin C.' } },
    { id: 'snuffles', name: 'Snuffles (Pasteurella)', sp: ['rabbit'], tx: 'antibiotics', sym: 'sneeze', c: 'Sneezing, white discharge on the front paws.', f: { exam: 'Matted front paws from wiping the nose.', eyesears: 'Purulent nasal discharge.', stetho: 'Upper airway noise.' } },
    { id: 'shellrot', name: 'Shell Rot', sp: ['tortoise'], tx: 'shell', sym: 'none', c: 'Soft, smelly patches on the shell.', f: { exam: 'Pitted, soft scutes with discharge.', water: 'Enclosure constantly damp & dirty.', skin: 'Bacterial & fungal elements.' } },
    { id: 'tortresp', name: 'Respiratory Infection (reptile)', sp: ['tortoise', 'lizard', 'snake'], tx: 'antibiotics', sym: 'sneeze', c: 'Bubbles from the nose, open-mouth breathing.', f: { exam: 'Nasal bubbles, gaping.', water: 'Enclosure too cold (20 °C).', xray: 'Lung field opacity.' } },
    { id: 'eggbound', name: 'Egg Binding', sp: ['poultry', 'bird', 'lizard'], tx: 'calcium', sym: 'lethargy', c: 'Straining, sitting fluffed up, tail pumping.', f: { exam: 'Egg palpable in the abdomen.', xray: 'Retained, normally shelled egg.', blood: 'Low calcium.' } },
    { id: 'primatestress', name: 'Stereotypic Stress Behaviour', sp: ['ape', 'monkey'], tx: 'enrich', sym: 'scratch', c: 'Rocking, over-grooming and pulling out hair.', f: { exam: 'Self-inflicted alopecia, repetitive rocking.', blood: 'High cortisol, otherwise normal.', skin: 'No parasites.' } },
    { id: 'quillmites', name: 'Quill Mites', sp: ['hedgehog'], tx: 'flea', sym: 'scratch', c: 'Losing quills, flaky skin, scratching.', f: { exam: 'Dandruff at the quill bases; bald patches.', skin: 'Caparinia mites identified!' } }
  );
  Object.assign(D.NORMAL_TEMP, { ape: '36–37.5 °C', monkey: '37.5–39.5 °C', rabbit: '38.5–40 °C', guineapig: '37.2–39.5 °C', hedgehog: '35.4–37 °C', tortoise: 'N/A — ectotherm', lizard: 'N/A — ectotherm', fox: '38–39.5 °C', horse: '37.2–38.3 °C', goat: '38.5–39.7 °C', sheep: '38.5–39.5 °C', pig: '38.7–39.8 °C', camelid: '37.5–38.9 °C', poultry: '40.6–41.7 °C' });

  /* ---------------- species facts ---------------- */
  D.FACTS = {
    cat: ['12–18 yrs', 'Domesticated ~10,000 yrs ago (Near East)'], dog: ['10–15 yrs', 'Domesticated from wolves 15,000+ yrs ago'], bird: ['5–80 yrs (parrots!)', 'Worldwide'], fish: ['2–30+ yrs', 'Freshwater & reef'],
    hamster: ['2–3 yrs', 'Syria / Central Asia'], mouse: ['1.5–3 yrs', 'Worldwide'], rat: ['2–3 yrs', 'Asia'], chinchilla: ['15–20 yrs', 'Andes mountains'], snake: ['15–30+ yrs', 'Americas, Africa, Asia'],
    squirrel: ['6–12 yrs', 'Forests worldwide'], weasel: ['6–10 yrs (ferret)', 'Europe'], possum: ['2–4 yrs (opossum)', 'Americas / Australia'], raccoon: ['5–20 yrs', 'North America'], deer: ['10–20 yrs', 'Worldwide'],
    ape: ['40–60 yrs', 'Central Africa & SE Asia'], monkey: ['15–40 yrs', 'Central/South America, Africa, Asia'], rabbit: ['8–12 yrs', 'Iberia (wild rabbit)'], guineapig: ['5–7 yrs', 'Andes (Peru)'],
    hedgehog: ['4–6 yrs', 'Africa'], tortoise: ['40–100+ yrs', 'Worldwide'], lizard: ['5–20 yrs', 'Australia, Americas, Africa'], fox: ['10–14 yrs (captive)', 'Northern hemisphere & Africa'],
    horse: ['25–30 yrs', 'Central Asian steppe'], goat: ['12–18 yrs', 'Fertile Crescent'], sheep: ['10–12 yrs', 'Mesopotamia'], pig: ['15–20 yrs', 'Eurasia'], camelid: ['15–25 yrs', 'Andes'], poultry: ['5–10 yrs', 'SE Asia (red junglefowl)']
  };
  D.NAMES_BY_SP = { ape: ['Kibo', 'Zuri', 'Koko', 'Bongo', 'Jabari', 'Amani'], monkey: ['Mango', 'Coco', 'Kiki', 'Bubbles', 'Pip', 'Chico'], horse: ['Midnight', 'Star', 'Blaze', 'Willow', 'Thunder', 'Duchess'],
    poultry: ['Henrietta', 'Nugget', 'Eggbert', 'Dottie', 'Clucky', 'Puddles'], pig: ['Truffle', 'Hamlet', 'Penelope', 'Wilbur', 'Peanut'], tortoise: ['Sheldon', 'Rocky', 'Tank', 'Myrtle'], fox: ['Ember', 'Rusty', 'Vixen', 'Todd'],
    rabbit: ['Thumper', 'Clover', 'Bun Bun', 'Hopscotch', 'Flopsy'], sheep: ['Dolly', 'Woolly', 'Lamb Chop', 'Fleecy'], goat: ['Waffles', 'Billy', 'Nanny', 'Gruff'], camelid: ['Pablo', 'Llarry', 'Fluffington'],
    lizard: ['Spike', 'Ziggy', 'Rex', 'Iggy'], hedgehog: ['Pickle', 'Sonic', 'Prickles', 'Bramble'], guineapig: ['Popcorn', 'Squeak', 'Cocoa', 'Pumpkin'] };
})();
