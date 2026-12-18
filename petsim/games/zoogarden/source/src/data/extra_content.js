'use strict';
/* ===== v1.1 content additions ===== */
// #144 ten new home-made recipes
RECIPES.push(
  R_('dog_salmon_quinoa', 'Salmon & Quinoa Skin-Care Bowl', ['dog'], [['salmon', 1], ['quinoa', 1], ['zucchini', 1], ['fishoil', 1]], ['Bake boneless salmon until flaky.', 'Rinse and cook quinoa.', 'Grate zucchini and fold everything together.', 'Add a little fish oil once cooled.'], 'Omega-3 rich — great for dry, itchy coats. Remove every bone.', 56, 22, 5),
  R_('dog_frozen_pupsicle', 'Frozen Pumpkin Pupsicles', ['dog'], [['pumpkin', 1], ['yogurt', 1], ['banana', 1]], ['Blend plain pumpkin, plain unsweetened yogurt and banana.', 'Pour into an ice-cube tray.', 'Freeze for 4 hours and serve one cube on hot days.'], 'Check the yogurt contains NO xylitol.', 25, 30, 2),
  R_('cat_turkey_pumpkin', 'Turkey & Pumpkin Mousse', ['cat'], [['turkey', 1], ['chicken_heart', 1], ['pumpkin', 1], ['taurine', 1]], ['Gently cook ground turkey and chopped hearts.', 'Blend with a teaspoon of pumpkin and cooking water.', 'Add taurine after cooling.'], 'A soft texture for senior cats with dental issues.', 55, 22, 4),
  R_('bird_sprouts', 'Sprouted Seed Medley', ['bird'], [['quinoa', 1], ['millet_seed', 1], ['broccoli', 1]], ['Soak quinoa and millet 8 hours, rinse.', 'Leave 1–2 days in a jar, rinsing twice daily until tails sprout.', 'Mix with finely chopped broccoli. Discard anything that smells sour.'], 'Sprouts are more nutritious than dry seed and great for fussy birds.', 46, 26, 4),
  R_('rat_veggie_pasta', 'Rat Veggie Pasta Night', ['rat'], [['brown_rice', 1], ['peas', 1], ['carrot', 1], ['tofu', 1]], ['Cook brown rice soft.', 'Add peas, grated carrot and cubes of plain tofu.', 'Serve a spoonful per rat.'], 'Tofu is a great low-fat protein for rats.', 48, 26, 3),
  R_('hog_turkey', 'Hedgehog Turkey Crumble', ['hedgehog'], [['turkey', 1], ['peas', 1], ['cricket_i', 1]], ['Cook lean ground turkey with no oil.', 'Mix with mashed peas.', 'Top with a few crickets.'], 'Keep fat low — hedgehogs easily become obese.', 50, 26, 3),
  R_('possum_egg', 'Opossum Egg & Berry Scramble', ['possum', 'skunk'], [['eggs', 1], ['blueberries', 1], ['sweet_potato', 1], ['calcium_i', 1]], ['Scramble eggs with no butter.', 'Mash in roasted sweet potato.', 'Top with blueberries and a pinch of calcium.'], 'Calcium is essential for marsupials and skunks alike.', 50, 24, 4),
  R_('beardie_bugsalad', 'Dragon Bug & Bloom Salad', ['beardie'], [['dandelion', 1], ['hibiscus', 1], ['squash', 1], ['cricket_i', 1], ['calcium_i', 1]], ['Chop dandelion greens and hibiscus petals.', 'Add grated squash.', 'Scatter calcium-dusted crickets on top.'], 'Flowers are a natural, colourful treat for beardies.', 50, 28, 5),
  R_('chin_herb_cubes', 'Chinchilla Hay & Herb Cubes', ['chinchilla'], [['timothy', 1], ['parsley', 1], ['rosehip', 1]], ['Dry parsley thoroughly.', 'Pack chopped hay, dried parsley and a crushed rose hip into a small paper cup.', 'Let them dig it out.'], 'Fresh, wet greens can cause bloat in chinchillas — dry herbs only.', 40, 30, 4),
  R_('fennec_mice_mix', 'Fennec Hunter\'s Mix', ['fennec', 'weasel'], [['chicken_thigh', 1], ['mealworm_i', 1], ['eggs', 1], ['taurine', 1]], ['Dice lightly cooked chicken thigh.', 'Add chopped boiled egg and a few mealworms.', 'Add taurine after cooling.'], 'High protein, as wild fennecs eat rodents, birds and insects.', 56, 28, 3),
);
for (const r of RECIPES) { RECIPE_BY_ID[r.id] = r; r.ing = r.ing.filter(([id, q]) => q > 0 && ITEM_BY_ID[id]); }
// #145 four new toys, #146 four new collars
ITEMS.push(
  { id: 'snuffle', cat: 'toy', name: 'Snuffle Mat', emoji: '🧶', price: 16, fun: 30, for: ['dog', 'raccoon', 'skunk', 'fennec', 'weasel', 'possum', 'rat'], desc: 'Hide kibble in fleece strips — nose work!' },
  { id: 'catnip', cat: 'toy', name: 'Catnip Kicker', emoji: '🌿', price: 9, fun: 32, for: ['cat'], desc: 'Most cats go wild for it (about 1 in 3 don\'t react at all).' },
  { id: 'shred', cat: 'toy', name: 'Shreddable Palm Toy', emoji: '🌴', price: 8, fun: 30, for: ['bird', 'rat', 'chinchilla', 'squirrel', 'hamster'], desc: 'Safe, natural materials to destroy.' },
  { id: 'digbox', cat: 'toy', name: 'Dig Box', emoji: '🏖️', price: 14, fun: 30, for: ['fennec', 'skunk', 'weasel', 'hedgehog', 'hamster', 'mouse', 'beardie', 'raccoon'], desc: 'Coco-fibre digging pit.' },
  { id: 'collar_purple', cat: 'accessory', name: 'Purple Collar', emoji: '🟣', price: 10, color: '#7a3ac8', desc: 'Royal.' },
  { id: 'collar_orange', cat: 'accessory', name: 'Orange Collar', emoji: '🟠', price: 10, color: '#e87a20', desc: 'High-vis.' },
  { id: 'collar_teal', cat: 'accessory', name: 'Teal Collar', emoji: '🩵', price: 10, color: '#20a0a0', desc: 'Ocean.' },
  { id: 'collar_rainbow', cat: 'accessory', name: 'Silver Collar', emoji: '⚪', price: 30, color: '#d0d4d8', desc: 'Shiny chrome finish.' },
  { id: 'up_xray', cat: 'clinic', name: 'Digital X-ray Suite', emoji: '☢️', price: 400, desc: 'X-rays take 8 min instead of 20.' },
  { id: 'up_lab', cat: 'clinic', name: 'In-house Lab', emoji: '🧫', price: 350, desc: 'Blood panels and fecal tests run twice as fast.' },
  { id: 'up_us', cat: 'clinic', name: 'Ultrasound Machine', emoji: '📡', price: 500, desc: 'Unlocks the ultrasound exam.' },
);
for (const it of ITEMS) ITEM_BY_ID[it.id] = it;
// #111 six new conditions, #110 ultrasound findings
EXAMS.push({ id: 'ultrasound', name: 'Ultrasound', emoji: '📡', time: 15, needs: 'up_us' });
NORMAL_FINDING.ultrasound = 'Abdominal organs look normal on ultrasound.';
CONDITIONS.push(
  { id: 'conjunctivitis', name: 'Conjunctivitis', g: ['cat', 'dog', 'rodent', 'bird', 'carnivoran', 'marsupial'], sev: 1, complaint: 'has red, weepy, crusty eyes.', f: { visual: 'Red, swollen conjunctiva with discharge.', otoscope: 'No foreign body behind the eyelids.', thermometer: 'Normal temperature.' }, tx: 'Antibiotic eye drops & gentle cleaning', sym: 'Weepy eyes' },
  { id: 'egg_binding', name: 'Egg binding', g: ['bird', 'beardie'], sev: 3, complaint: 'is straining, fluffed up and sitting on the floor.', f: { palpation: 'A firm egg can be felt in the abdomen.', xray: 'Fully shelled egg that hasn\'t passed.', ultrasound: 'Egg stuck near the vent.', blood: 'Low calcium.' }, tx: 'Calcium injection, warmth & humidity (assist removal if needed)', sym: 'Straining' },
  { id: 'coccidia', name: 'Coccidiosis', g: ['rodent', 'bird', 'mustelid', 'dog', 'cat'], sev: 2, complaint: 'has diarrhoea and is losing weight.', f: { fecal: 'Coccidia oocysts seen on flotation.', visual: 'Thin, dirty hindquarters.', palpation: 'Mildly dehydrated.' }, tx: 'Toltrazuril/ponazuril course & thorough cleaning', sym: 'Diarrhoea' },
  { id: 'scale_rot', name: 'Scale rot (blister disease)', g: ['reptile'], sev: 2, complaint: 'has discoloured, blistered belly scales.', f: { visual: 'Brown-red blisters on ventral scales.', skin: 'Bacterial infection in the scale pockets.', blood: 'Mild infection markers.' }, tx: 'Dry clean substrate, antiseptic soaks & antibiotics', sym: 'Belly blisters' },
  { id: 'urinary', name: 'Urinary stones / cystitis', g: ['cat', 'dog', 'rodent', 'mustelid'], sev: 2, complaint: 'keeps straining to pee and there\'s blood in it.', f: { palpation: 'Small, painful bladder.', xray: 'Bright stones in the bladder.', ultrasound: 'Thickened bladder wall with sludge.', blood: 'Mildly raised kidney values.' }, tx: 'Pain relief, urinary diet, more water ± stone removal', sym: 'Straining to pee' },
  { id: 'ammonia_burn', name: 'Ammonia burn', g: ['fish', 'amphibian'], sev: 2, complaint: 'is gasping at the surface with red, inflamed gills.', f: { visual: 'Red, inflamed gills, clamped fins, gasping.', water: 'Ammonia 2.0 ppm — toxic! Tank not cycled.', skin: 'Excess slime coat.' }, tx: 'Immediate 50% water change, water conditioner, cycle the tank', sym: 'Gasping' },
);
for (const c of CONDITIONS) COND_BY_ID[c.id] = c;
const US_FIND = { impaction: 'Dense mass blocking the gut.', gi_stasis: 'Gas-distended intestines with poor motility.', dropsy: 'Free fluid throughout the body cavity.', ckd: 'Small kidneys with poor internal structure.', wet_tail: 'Thickened intestinal walls.', mbd: 'Not much help — bones need X-rays.', obesity: 'Thick fat layers around organs.', adrenal: 'Enlarged left adrenal gland.', parvo: 'Fluid-filled, inflamed intestines.', swim_bladder: 'Swim bladder misshapen.' };
for (const [k, t] of Object.entries(US_FIND)) if (COND_BY_ID[k]) COND_BY_ID[k].f.ultrasound = t;
// #147 sixty more names
PET_NAMES.push('Acorn', 'Bean', 'Bubbles', 'Cocoa', 'Dumpling', 'Ember', 'Fable', 'Gizmo', 'Honey', 'Indigo', 'Jellybean', 'Kipper', 'Lentil', 'Miso', 'Nimbus', 'Oreo', 'Pudding', 'Quill', 'Rascal', 'Saffron', 'Tater', 'Umi', 'Velvet', 'Wasabi', 'Yuzu', 'Ziggy Jr', 'Apricot', 'Bonbon', 'Clover', 'Dottie', 'Elvis', 'Fennel', 'Gnocchi', 'Hopscotch', 'Iris', 'Jasper', 'Kumquat', 'Lychee', 'Moose', 'Nacho', 'Orbit', 'Pistachio', 'Quinn', 'Ripley', 'Scout', 'Twix', 'Ursula', 'Vinnie', 'Wren', 'Xena', 'Yoshi', 'Zephyr', 'Badger', 'Cinder', 'Dash', 'Echo Jr', 'Frodo', 'Goose', 'Huckleberry', 'Inky');
// #149 fun facts
const FUN_FACTS = {
  raccoon: 'Raccoons\' front paws have up to four times more touch receptors than their hind paws — they "see" with their hands.',
  weasel: 'Ferrets do a "weasel war dance" — sideways hops and back-arching — when they\'re happy.',
  possum: 'Virginia opossums are North America\'s only marsupial and can eat thousands of ticks a season.',
  deer: 'Antlers are the fastest-growing bone in the animal kingdom — up to 2.5 cm a day.',
  bird: 'African grey parrots can learn hundreds of words and understand concepts like colour and number.',
  squirrel: 'Squirrels plant thousands of trees each year by forgetting where they buried nuts.',
  mouse: 'Mice "sing" ultrasonic love songs too high-pitched for humans to hear.',
  rat: 'Rats laugh when tickled — at a pitch only bat detectors can pick up.',
  fish: 'Goldfish can remember things for months, not three seconds.',
  hamster: 'A hamster\'s cheek pouches stretch all the way to its shoulders.',
  snake: 'Snakes smell with their tongues, flicking scent particles onto the Jacobson\'s organ in the roof of the mouth.',
  chinchilla: 'Chinchillas have around 60 hairs per follicle — humans have 1–2.',
  hedgehog: 'A hedgehog has 5,000–7,000 quills, each replaced about once a year.',
  fennec: 'A fennec fox\'s ears can be 15 cm long — about a third of its body length.',
  glider: 'Sugar gliders can glide up to 50 metres using a membrane called the patagium.',
  axolotl: 'Axolotls can regrow limbs, spinal cord and even parts of their heart and brain.',
  beardie: 'Bearded dragons wave an arm to signal submission, and puff a black beard when stressed.',
  capybara: 'Capybaras can hold their breath underwater for up to five minutes.',
  redpanda: 'Red pandas have a false "thumb" — an extended wrist bone — for gripping bamboo.',
  skunk: 'Skunks stamp their feet and do handstands as a warning before they spray.',
  cat: 'Cats spend 30–50% of their waking time grooming.',
  dog: 'A dog\'s nose has up to 300 million scent receptors — we have about 6 million.',
};
// #148 more tricks
const EXTRA_TRICKS = { hedgehog: ['Come to the bowl', 'Uncurl on cue', 'Ball roll'], chinchilla: ['Come when called', 'Jump to hand', 'Sit up'], squirrel: ['Target stick', 'Spin', 'Find the nut'], possum: ['Target touch', 'Come to name'], capybara: ['Come', 'Sit', 'Pool entry on cue'], glider: ['Come to whistle', 'Glide to shoulder', 'Pouch time'], hamster: ['Come to hand', 'Stand up', 'Run the maze'], mouse: ['Come to hand', 'Climb the rope', 'Ring the tiny bell'], redpanda: ['Station', 'Scale weigh-in', 'Target'], deer: ['Come to whistle', 'Halter walk', 'Stand for check-up'], beardie: ['Come to the bath', 'Harness walk', 'Target tongs'] };
const _trickName = trickName;
trickName = function (sp, n) { if (EXTRA_TRICKS[sp.id]) { const L = EXTRA_TRICKS[sp.id]; return L[(n - 1) % L.length]; } return _trickName(sp, n); };
// objective hints (#96)
const OBJ_HINT = { feed: 'Use 🍖 Feed with a food tagged ✓ for your pet.', homemade: 'Cook a recipe in the 👩‍🍳 Kitchen, then feed the meal.', water: 'Press 💧 Water.', play: 'Press 🎾 Play — toys from the store give more fun.', pet: 'Press 🤚 Pet or click the animal.', groom: 'Press 🪮 Groom.', clean: 'Press 🧹 Clean.', vet: 'Open 🩺 Vet — a wellness check counts.', buy: 'Buy anything in the 🛒 Store.', cook: 'Cook any recipe in the Kitchen.', train: 'Press 🎓 Train when your pet is awake and in a good mood.', walk: 'Press 🦮 Walk.', bond: 'Bond grows from petting, playing, training and handling.', days: 'Let time pass — use the 2×/5×/10× speed buttons.', happy: 'Keep the mood face 😊 or better (70+).', habitat: 'Keep every habitat row green (🏠 Habitat).', handle: 'Press 🫳 Handle (not straight after a snake meal!).', waterchange: 'Press 🪣 Water change.', dustbath: 'Buy the dust bath house, then press 🌫️ Dust bath.', mist: 'Press 💦 Mist.', bath: 'Press 🛁 Bath.' };
// #70 personalities
const TRAITS = {
  playful: { label: 'Playful', emoji: '🤸', mul: { fun: 1.3 }, play: 1.3 }, lazy: { label: 'Lazy', emoji: '🛋️', mul: { energy: 0.7, fun: 0.8 } }, greedy: { label: 'Foodie', emoji: '🍩', mul: { hunger: 1.3 } },
  shy: { label: 'Shy', emoji: '🙈', mul: { social: 0.7 }, bond: 0.8 }, cuddly: { label: 'Cuddly', emoji: '🤗', mul: { social: 1.3 }, pet: 1.5 }, curious: { label: 'Curious', emoji: '🔍', mul: { fun: 1.15 }, play: 1.15 },
  calm: { label: 'Calm', emoji: '🧘', mul: { hunger: 0.9, thirst: 0.9, energy: 0.9, fun: 0.9, hygiene: 0.9, social: 0.9 } }, energetic: { label: 'Energetic', emoji: '⚡', mul: { energy: 1.3 }, walk: 1.3 },
};
const BOND_TITLES = [[0, 'Stranger'], [15, 'Acquaintance'], [35, 'Friend'], [60, 'Best friend'], [85, 'Soulmate']];
function bondTitle(b) { let t = BOND_TITLES[0][1]; for (const [v, n] of BOND_TITLES) if (b >= v) t = n; return t; }
function lifeStage(p) { const a = p.age || 0; return a < 3 ? '🍼 Baby' : a < 12 ? '🌱 Juvenile' : a < 80 ? '🌳 Adult' : '🦉 Senior'; }
const FOOD_COLOR = { kibble_dog: '#8a5a2a', wet_cat: '#7a4a3a', ferret_kibble: '#6a4a2a', omni_pellets: '#7a6a4a', deer_pellets: '#6a7a3a', browse: '#4a7a2a', hay: '#c8b060', chin_pellets: '#8a7a4a', lab_blocks: '#b0a070', hamster_mix: '#c09a50', parrot_pellets: '#6aa040', seed_mix: '#d8c890', nectar: '#e8a040', flakes: '#d06a30', fish_pellets: '#3a3a2a', bloodworms: '#a02020', earthworms: '#a05a50', crickets: '#5a4020', dubia: '#3a2010', mealworms: '#c89050', greens: '#4a9a30', bamboo: '#6aa040', fruitcup: '#e04050', nuts: '#a07040', hog_diet: '#6a4a2a', glider_diet: '#e0a060', freeze_chicken: '#d8b080', millet: '#e8d890', rosehips: '#c04030', leafeater: '#8a6a3a' };
