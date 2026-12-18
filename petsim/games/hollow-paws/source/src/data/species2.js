/* Hollow Paws v1.2 — 100 new animals: primates (chimps, apes, little monkeys, squirrel monkeys, lemurs & kin), foxes, skunks, hedgehogs, bears, owls */
(function (HP) {
  const S = HP.SPECIES, O = HP.OTHER;
  const PR = { L: 1, H: 0.2, W: 0.17, legLen: 0.62, frontLeg: 1.25, hindLeg: 0.75, legR: 0.05, neckLen: 0.1, neckR: 0.11, neckTilt: 0.25, headL: 0.22, headW: 0.2, headH: 0.2,
    snoutL: 0.05, snoutR: 0.08, ear: 'round', earSize: 0.08, tail: 'none', fur: 0.03, eyeSize: 0.2, upright: 0.6, waist: 0.1, brow: 1, hands: 1 };
  const MK = Object.assign({}, PR, { H: 0.17, W: 0.14, legLen: 0.7, frontLeg: 1.0, hindLeg: 0.95, legR: 0.04, snoutL: 0.06, snoutR: 0.07, headL: 0.2, tail: 'long', tailLen: 1.1, tailR: 0.032, upright: 0.15, earSize: 0.07, eyeSize: 0.24 });

  Object.assign(S, {
    chimp: { name: 'Chimpanzees', one: 'Chimpanzee', icon: '🐒', plan: 'quad', build: 'primate', diet: 'omni', tags: ['mammal', 'fur', 'primate'], voice: 'hoot', size: 0.95, baseDiff: 5,
      life: 'Stronger than ten men, smarter than most. Needs puzzles, company and constant supervision.', morph: Object.assign({}, PR) },
    ape: { name: 'Great Apes & Gibbons', one: 'Ape', icon: '🦍', plan: 'quad', build: 'primate', diet: 'omni', tags: ['mammal', 'fur', 'primate'], voice: 'hoot', size: 1.3, baseDiff: 5,
      life: 'Enormous, gentle and terrifying. Gorillas eat greens; gibbons sing at dawn.', morph: Object.assign({}, PR, { H: 0.26, W: 0.24, frontLeg: 1.2, hindLeg: 0.7, legR: 0.07, neckLen: 0.06, neckR: 0.15, headL: 0.26, headW: 0.24, headH: 0.24 }) },
    monkey: { name: 'Little Monkeys', one: 'Monkey', icon: '🐵', plan: 'quad', build: 'primate', diet: 'omni', tags: ['mammal', 'fur', 'primate'], voice: 'chitter', size: 0.3, baseDiff: 4,
      life: 'Quick, curious thieves with grasping hands. Cage-proof everything.', morph: Object.assign({}, MK) },
    sqmonkey: { name: 'Squirrel Monkeys', one: 'Squirrel Monkey', icon: '🙈', plan: 'quad', build: 'primate', diet: 'insect', tags: ['mammal', 'fur', 'primate'], voice: 'chitter', size: 0.22, baseDiff: 4,
      life: 'Tiny troop-lovers that eat bugs and fruit and never sit still.', morph: Object.assign({}, MK, { legR: 0.03, headW: 0.18, headH: 0.19, eyeSize: 0.3, tailLen: 1.25, earSize: 0.06 }) },
    lemur: { name: 'Lemurs & Night Primates', one: 'Lemur', icon: '🙉', plan: 'quad', build: 'primate', diet: 'omni', tags: ['mammal', 'fur', 'primate'], voice: 'hoot', size: 0.4, baseDiff: 4,
      life: 'Moon-eyed primates. Many are nocturnal and bite when startled.', morph: Object.assign({}, MK, { snoutL: 0.12, snoutR: 0.06, eyeSize: 0.34, tailLen: 1.4, frontLeg: 0.95, hindLeg: 1.0, brow: 0 }) },
    fox: { name: 'Foxes', one: 'Fox', icon: '🦊', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'bark', size: 0.5, baseDiff: 3, life: 'Cunning screamers that dig out of anything.',
      morph: { L: 1, H: 0.17, W: 0.13, legLen: 0.62, legR: 0.04, neckLen: 0.15, neckR: 0.08, neckTilt: 0.5, headL: 0.22, headW: 0.16, headH: 0.15, snoutL: 0.16, snoutR: 0.055, ear: 'point', earSize: 0.17, earW: 0.07, tail: 'bushy', tailLen: 0.8, tailR: 0.055, tailFur: 1.4, fur: 0.03, eyeSize: 0.2, slit: 1, whiskers: 1, waist: 0.2 } },
    skunk: { name: 'Skunks', one: 'Skunk', icon: '🦨', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'hiss', size: 0.38, baseDiff: 3, life: 'Stinks when frightened. Handle with calm and tomato juice.',
      morph: { L: 1, H: 0.2, W: 0.17, legLen: 0.34, legR: 0.045, neckLen: 0.1, neckR: 0.1, neckTilt: 0.4, headL: 0.2, headW: 0.17, headH: 0.15, snoutL: 0.1, snoutR: 0.06, ear: 'round', earSize: 0.06, tail: 'bushy', tailLen: 0.9, tailR: 0.07, tailFur: 1.6, fur: 0.035, eyeSize: 0.2, arch: 0.1 } },
    hedgehog: { name: 'Hedgehogs', one: 'Hedgehog', icon: '🦔', plan: 'quad', diet: 'insect', tags: ['mammal', 'fur'], voice: 'hiss', size: 0.2, baseDiff: 2, life: 'Spiny insect-eaters. Curl up when frightened.',
      morph: { L: 1, H: 0.34, W: 0.3, legLen: 0.22, legR: 0.04, neckLen: 0.05, neckR: 0.09, neckTilt: 0.3, headL: 0.26, headW: 0.17, headH: 0.15, snoutL: 0.18, snoutR: 0.05, ear: 'round', earSize: 0.05, tail: 'none', fur: 0.012, eyeSize: 0.18, quills: 1 } },
    bear: { name: 'Bears', one: 'Bear', icon: '🐻', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'growl', size: 1.35, baseDiff: 5, life: 'Colossal and hungry. Needs a mountain of food and a bigger fence.',
      morph: { L: 1, H: 0.3, W: 0.27, legLen: 0.45, frontLeg: 1.1, hindLeg: 0.95, legR: 0.09, neckLen: 0.12, neckR: 0.19, neckTilt: 0.25, headL: 0.3, headW: 0.26, headH: 0.24, snoutL: 0.14, snoutR: 0.1, ear: 'round', earSize: 0.09, tail: 'short', tailLen: 0.12, tailR: 0.06, fur: 0.04, eyeSize: 0.1, mane: 0 } },
    owl: { name: 'Owls', one: 'Owl', icon: '🦉', plan: 'bird', diet: 'carn', tags: ['bird'], voice: 'hoot', size: 0.42, baseDiff: 4, life: 'Silent hunters; need dim rooms and live prey.', morph: {} }
  });
  ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur', 'fox', 'skunk', 'hedgehog', 'bear', 'owl'].forEach((k) => HP.SPECIES_ORDER.push(k));

  HP.GROUPS = {
    all: { name: 'All', icon: '🌍', sp: null }, primates: { name: 'Primates', icon: '🐒', sp: ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur'] },
    pets: { name: 'Cats & Dogs', icon: '🐈‍⬛', sp: ['cat', 'dog'] }, predators: { name: 'Predators', icon: '🐺', sp: ['wolf', 'hyena', 'fox', 'weasel', 'bear', 'skunk'] },
    critters: { name: 'Small Critters', icon: '🐹', sp: ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel', 'hedgehog'] }, wild: { name: 'Wild Things', icon: '🦌', sp: ['raccoon', 'possum', 'deer'] },
    flyers: { name: 'Winged', icon: '🦉', sp: ['bird', 'owl', 'bat'] }, cold: { name: 'Cold & Crawly', icon: '🐍', sp: ['snake', 'tarantula', 'scorpion', 'fish'] }
  };

  /* [name, colors, pattern, sizeMul, diff, opts] — colors: coat, secondary, bare-skin/face */
  O.chimp = [
    ['Common Chimpanzee', 'black,seal,skin', 'ape', 1, 5], ['Western Chimpanzee', 'black,choc,greyskin', 'ape', 0.95, 5], ['Eastern Chimpanzee', 'seal,black,greyskin', 'ape', 1, 5],
    ['Central Chimpanzee', 'black,brown,skin', 'ape', 1.05, 5], ['Nigeria-Cameroon Chimpanzee', 'choc,black,greyskin', 'ape', 0.95, 5],
    ['Bonobo', 'black,seal,pink', 'ape', 0.85, 4, { m: { legLen: 0.66, frontLeg: 1.15, hindLeg: 0.85, headW: 0.18 } }],
    ['Albino Chimpanzee (Snowflake)', 'white,cream,pink', 'ape', 0.95, 5, { eye: '#ff2a55' }], ['Bald Chimpanzee', 'greyskin,skin,greyskin', 'ape', 0.95, 5, { hairless: true }]];
  O.ape = [
    ['Western Lowland Gorilla', 'grey,black,black', 'ape', 1.2, 5, { m: { crest: 1 } }], ['Eastern Lowland Gorilla', 'black,grey,black', 'ape', 1.25, 5, { m: { crest: 1 } }],
    ['Mountain Gorilla', 'black,seal,black', 'ape', 1.3, 5, { m: { crest: 1, fur: 0.06 } }], ['Cross River Gorilla', 'grey,black,black', 'ape', 1.1, 5, { m: { crest: 1 } }],
    ['Silverback Gorilla', 'black,silver,black', 'ape', 1.45, 5, { m: { crest: 1, W: 0.27, H: 0.29 }, aggr: 0.1 }],
    ['Bornean Orangutan', 'orange,red,choc', 'ape', 1.0, 5, { m: { fur: 0.07, furGrav: 1.5, frontLeg: 1.5, hindLeg: 0.6, flanges: 1 } }],
    ['Sumatran Orangutan', 'copper,red,choc', 'ape', 0.95, 5, { m: { fur: 0.075, furGrav: 1.5, frontLeg: 1.5, hindLeg: 0.6 } }], ['Tapanuli Orangutan', 'cinnamon,red,choc', 'ape', 0.95, 5, { m: { fur: 0.06, frontLeg: 1.5, hindLeg: 0.6 } }],
    ['White-handed Gibbon', 'black,white,black', 'ape', 0.38, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.14, H: 0.15, legR: 0.03, snoutL: 0.04, headW: 0.15, headH: 0.15, headL: 0.17 } }],
    ['Siamang', 'black,seal,black', 'ape', 0.5, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.15, H: 0.16, legR: 0.032, headW: 0.16, headH: 0.16, headL: 0.18, cheeks: 1 } }],
    ['Agile Gibbon', 'fawn,cream,black', 'ape', 0.38, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.14, H: 0.15, legR: 0.03, headW: 0.15, headH: 0.15, headL: 0.17 } }],
    ['Black Crested Gibbon', 'black,seal,black', 'ape', 0.36, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.14, H: 0.15, legR: 0.03, headW: 0.15, headH: 0.15, headL: 0.17, crest: 0.6 } }],
    ['Hoolock Gibbon', 'black,white,black', 'ape', 0.4, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.14, H: 0.15, legR: 0.03, headW: 0.15, headH: 0.15, headL: 0.17 } }],
    ['Northern White-cheeked Gibbon', 'seal,cream,black', 'ape', 0.38, 4, { m: { frontLeg: 1.7, hindLeg: 0.7, W: 0.14, H: 0.15, legR: 0.03, headW: 0.15, headH: 0.15, headL: 0.17 } }]];
  O.monkey = [
    ['Common Marmoset', 'grey,white,pink', 'monkey', 0.55, 3, { m: { ear: 'tuft', earSize: 0.1 }, tufts: 1 }], ['Pygmy Marmoset', 'tan,cream,pink', 'monkey', 0.32, 3],
    ['Cotton-top Tamarin', 'brown,white,black', 'monkey', 0.55, 3, { m: { crest: 0.8 } }], ['Golden Lion Tamarin', 'gold,orange,choc', 'ruff', 0.6, 4, { m: { fur: 0.06 } }],
    ['Emperor Tamarin', 'grey,white,black', 'monkey', 0.65, 4, { m: { whiskers: 1 } }], ['Tufted Capuchin', 'brown,cream,skin', 'cap', 1, 4],
    ['White-faced Capuchin', 'black,white,pink', 'cap', 1, 4], ['Rhesus Macaque', 'tan,cream,pink', 'monkey', 1.4, 4, { aggr: 0.1, m: { tail: 'short', tailLen: 0.35 } }],
    ['Japanese Macaque (Snow Monkey)', 'grey,silver,pink', 'monkey', 1.5, 4, { m: { fur: 0.06, tail: 'short', tailLen: 0.2 } }], ['Barbary Macaque', 'fawn,cream,greyskin', 'monkey', 1.5, 4, { m: { tail: 'none', frontLeg: 1.05 } }],
    ['Vervet Monkey', 'grey,white,black', 'monkey', 1.2, 4], ['Diana Monkey', 'black,white,black', 'monkey', 1.1, 4, { m: { whiskers: 1 } }],
    ["De Brazza's Monkey", 'grey,orange,black', 'monkey', 1.2, 4, { m: { whiskers: 1 } }], ['Mandrill', 'brown,cream,redcrest', 'monkey', 2.3, 5, { aggr: 0.2, fangs: 0.9, m: { snoutL: 0.16, snoutR: 0.09, tail: 'short', tailLen: 0.12, muzzleCol: 1 } }],
    ['Hamadryas Baboon', 'silver,grey,pink', 'ruff', 2.1, 5, { aggr: 0.15, m: { snoutL: 0.15, snoutR: 0.085, tail: 'short', tailLen: 0.5, mane: 1 } }],
    ['Olive Baboon', 'olive,fawn,black', 'monkey', 2.2, 5, { aggr: 0.15, m: { snoutL: 0.14, snoutR: 0.08, tail: 'short', tailLen: 0.5 } }],
    ['Proboscis Monkey', 'orange,cream,pink', 'monkey', 1.5, 5, { m: { snoutL: 0.1, snoutR: 0.09, nose: 1 } }], ['Black Howler Monkey', 'black,seal,black', 'monkey', 1.5, 5, { m: { fur: 0.045 } }],
    ['Black Spider Monkey', 'black,seal,greyskin', 'monkey', 1.5, 4, { m: { frontLeg: 1.5, hindLeg: 1.1, tailLen: 1.7, legR: 0.03 } }], ['Black-and-white Colobus', 'black,white,black', 'ruff', 1.3, 4, { m: { fur: 0.07, tailLen: 1.5, tailFur: 2.5 } }]];
  O.sqmonkey = [
    ['Common Squirrel Monkey', 'olive,cream,white', 'cap', 1, 3], ['Bolivian Squirrel Monkey', 'olive,white,black', 'cap', 1, 3], ['Central American Squirrel Monkey', 'orange,cream,white', 'cap', 1.05, 3],
    ['Guianan Squirrel Monkey', 'gold,cream,white', 'cap', 0.95, 3], ['Black Squirrel Monkey', 'black,seal,pink', 'monkey', 1.05, 4], ["Humboldt's Squirrel Monkey", 'tan,cream,white', 'cap', 1, 3],
    ['Ashen Squirrel Monkey', 'silver,white,greyskin', 'monkey', 1, 4], ['Gothic Squirrel Monkey', 'seal,black,white', 'cap', 1, 4, { aggr: 0.1 }]];
  O.lemur = [
    ['Ring-tailed Lemur', 'grey,white,black', 'rings', 1.1, 3], ['Black-and-white Ruffed Lemur', 'black,white,black', 'ruff', 1.2, 4], ['Red Ruffed Lemur', 'red,black,black', 'ruff', 1.2, 4],
    ["Verreaux's Sifaka", 'white,cream,black', 'ruff', 1.2, 4, { m: { frontLeg: 0.85, hindLeg: 1.3 } }], ['Indri', 'black,white,black', 'ruff', 1.8, 5, { m: { tailLen: 0.1, tail: 'short', frontLeg: 0.9, hindLeg: 1.2 } }],
    ['Aye-aye', 'seal,tan,pink', 'monkey', 1.1, 5, { diet: 'insect', eye: '#ffd24a', m: { ear: 'tall', earSize: 0.2, earNaked: 1, earW: 0.11, tailFur: 2, headW: 0.17, eyeSize: 0.42, snoutL: 0.06 }, fangs: 0.7 }],
    ['Gray Mouse Lemur', 'grey,cream,pink', 'monkey', 0.38, 3, { diet: 'insect', m: { eyeSize: 0.48 } }], ['Fat-tailed Dwarf Lemur', 'brown,cream,pink', 'monkey', 0.45, 3, { m: { tailR: 0.06 } }],
    ['Common Brown Lemur', 'brown,fawn,black', 'monkey', 1.1, 3], ['Slow Loris', 'fawn,brown,pink', 'ape', 0.55, 5, { diet: 'insect', venom: 1, m: { eyeSize: 0.5, tail: 'none', frontLeg: 1, hindLeg: 1, ear: 'round', earSize: 0.04, snoutL: 0.04 } }],
    ['Pygmy Slow Loris', 'orange,cream,pink', 'ape', 0.4, 5, { diet: 'insect', venom: 1, m: { eyeSize: 0.5, tail: 'none', frontLeg: 1, hindLeg: 1, earSize: 0.04 } }],
    ['Greater Galago (Bushbaby)', 'grey,cream,pink', 'monkey', 0.5, 4, { diet: 'insect', m: { eyeSize: 0.5, ear: 'tall', earSize: 0.17, earNaked: 1, earW: 0.1, frontLeg: 0.8, hindLeg: 1.3 } }],
    ['Philippine Tarsier', 'brown,tan,pink', 'monkey', 0.3, 5, { diet: 'insect', eye: '#ffd24a', fangs: 0.6, m: { eyeSize: 0.7, ear: 'tall', earSize: 0.13, earNaked: 1, earW: 0.09, frontLeg: 0.8, hindLeg: 1.25, tailLen: 1.5, tailFur: 0.3, snoutL: 0.03 } }],
    ['Potto', 'brown,fawn,pink', 'ape', 0.55, 4, { diet: 'insect', m: { eyeSize: 0.4, tail: 'short', tailLen: 0.1, frontLeg: 1, hindLeg: 1 } }]];
  O.fox = [
    ['Red Fox', 'orange,white,black', 'tipped', 1, 3], ['Arctic Fox', 'white,silver,black', 'solid', 0.9, 4], ['Fennec Fox', 'cream,white,black', 'belly', 0.5, 3, { m: { earSize: 0.3, earW: 0.1, eyeSize: 0.28 } }],
    ['Gray Fox', 'grey,orange,black', 'belly', 0.85, 3], ['Bat-eared Fox', 'fawn,black,black', 'belly', 0.7, 3, { m: { earSize: 0.28, earW: 0.1 } }], ['Corsac Fox', 'sable,cream,black', 'belly', 0.8, 3],
    ['Swift Fox', 'tan,cream,black', 'belly', 0.65, 3], ['Silver Fox (Melanistic)', 'black,silver,black', 'tipped', 1, 4], ['Crab-eating Fox', 'grey,brown,black', 'belly', 0.9, 3],
    ['Tibetan Sand Fox', 'tan,grey,black', 'belly', 0.85, 4, { m: { snoutL: 0.2, snoutR: 0.05, fur: 0.04 } }]];
  O.skunk = [
    ['Striped Skunk', 'black,white,black', 'stripe', 1, 3], ['Hooded Skunk', 'black,white,black', 'stripe', 0.9, 3], ['Hog-nosed Skunk', 'black,white,black', 'stripe', 1.1, 4, { m: { snoutL: 0.16, snoutR: 0.07 } }],
    ['Eastern Spotted Skunk', 'black,white,black', 'lined', 0.65, 4], ['Western Spotted Skunk', 'black,white,black', 'lined', 0.7, 4], ['Pygmy Spotted Skunk', 'black,white,black', 'lined', 0.45, 4]];
  O.hedgehog = [
    ['European Hedgehog', 'brown,cream,pink', 'quills', 1.2, 2], ['Long-eared Hedgehog', 'grey,cream,pink', 'quills', 0.8, 2, { m: { earSize: 0.12 } }], ['African Pygmy Hedgehog', 'cream,white,pink', 'quills', 0.8, 1],
    ['Indian Long-eared Hedgehog', 'brown,tan,pink', 'quills', 0.8, 2, { m: { earSize: 0.11 } }], ['Desert Hedgehog', 'tan,white,pink', 'quills', 0.85, 2], ['Moonrat', 'white,silver,pink', 'solid', 1.5, 3, { m: { quills: 0, fur: 0.025, tail: 'naked', tailLen: 0.5, H: 0.2, W: 0.16, legLen: 0.3, snoutL: 0.22 } }]];
  O.bear = [
    ['Sun Bear', 'black,fawn,fawn', 'tipped', 0.65, 5, { m: { snoutL: 0.1 } }], ['Sloth Bear', 'black,cream,fawn', 'tipped', 0.9, 5, { m: { fur: 0.1, furGrav: 1.4, snoutL: 0.17 } }],
    ['American Black Bear', 'black,fawn,fawn', 'tipped', 1, 5], ['Brown Bear', 'brown,sable,black', 'solid', 1.3, 5], ['Spectacled Bear', 'black,cream,black', 'cap', 0.9, 5],
    ['Polar Bear', 'ivory,white,black', 'solid', 1.6, 5, { m: { neckLen: 0.2, snoutL: 0.17 } }], ['Spirit Bear (Kermode)', 'cream,white,black', 'solid', 1.1, 5, { eye: '#9fd8ff' }]];
  O.owl = [
    ['Snowy Owl', 'white,grey', 'owl', 1.3, 4, { sub: 'owl', diet: 'carn' }], ['Barred Owl', 'brown,cream', 'owl', 1.1, 4, { sub: 'owl', diet: 'carn' }],
    ['Eurasian Eagle-Owl', 'tan,brown', 'owl', 1.5, 5, { sub: 'owl', tufts: 1, diet: 'carn' }], ['Burrowing Owl', 'sable,cream', 'owl', 0.6, 3, { sub: 'owl', diet: 'insect' }],
    ['Elf Owl', 'grey,cream', 'owl', 0.4, 3, { sub: 'owl', diet: 'insect' }], ['Spectacled Owl', 'choc,cream', 'owl', 1.2, 4, { sub: 'owl', diet: 'carn' }],
    ['Great Gray Owl', 'grey,silver', 'owl', 1.5, 5, { sub: 'owl', diet: 'carn' }]];

  /* ---- stories ---- */
  const C = (t, x, g, r, extra) => Object.assign({ t, x, g, r: r || 60 }, extra || {});
  const T = (title, intro, a, b, c, d, e) => ({ title, intro, chapters: [a, b, c, d, e] });
  const lastStat = (n, k, m, r) => C(n, 'Keep ' + (k === 'mood' ? 'happiness' : k) + ' above ' + m + '. The ending is up to you.', { type: 'stat', k, min: m }, r || 220);
  Object.assign(HP.STORIES, {
    chimp: T('The Laughing Boy of Ward Nine', 'The asylum closed in 1923. Its last patient climbs out of the laundry chute holding a key — and he is smiling.',
      C('Keys and Bananas', 'He learned to pick locks. Feed him before he picks yours.', { type: 'feed', n: 2 }), C('Tea Party', 'He insists on being served. Cook him something with a fork.', { type: 'homemade', n: 1 }, 80),
      C('Hand in Hand', 'He signs words to you. Pet him and answer.', { type: 'pet', n: 4 }, 70), C('The Fever Ward', 'He has caught what the old ward kept. Cure him.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('The Door Is Open', 'mood', 85)),
    ape: T('The Silverback of Hollow Woods', 'A circus wagon rusted in the swamp. Inside: an ape three times your weight, and chains that were never locked.',
      C('Greens for the Giant', 'Silverbacks eat a mountain of leaves. Feed him.', { type: 'feed', n: 2 }), C('Chest Drum', 'Play with him. Gently. Very gently.', { type: 'play', n: 3 }, 70),
      C('A Gentle Giant', 'Groom him until he trusts you.', { type: 'groom', n: 2 }, 80), C('Wounds Under the Fur', 'Old scars have opened. Get him treated.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('King of the Mist', 'health', 85)),
    monkey: T('The Organ Grinder’s Monkey', 'The organ grinder died. The organ keeps playing. The monkey in the red vest keeps collecting coins.',
      C('Tin Cup', 'It begs for scraps. Feed it.', { type: 'feed', n: 2 }), C('Pocket Thief', 'It stole something. Buy it a toy so it stops.', { type: 'buy', n: 1 }, 60),
      C('Dance Little Monkey', 'Play with it.', { type: 'play', n: 3 }, 70), C('Cymbal Sickness', 'The cymbals are cracked and so is it. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('The Last Tune', 'mood', 85)),
    sqmonkey: T('The Troop in the Attic', 'A whole troop of tiny monkeys has moved into the attic. Their eyes are far too big and there are far too many of them.',
      C('Beetles and Berries', 'Feed the troop’s chosen one.', { type: 'feed', n: 2 }), C('Chitter Chatter', 'Pet it. The others are watching.', { type: 'pet', n: 4 }, 70),
      C('Bug Banquet', 'Cook something with insects.', { type: 'homemade', n: 1 }, 80), C('Pale Fur', 'It has gone grey with fright. Cure it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('The Troop Leader', 'mood', 85)),
    lemur: T('Moonlight on the Ring-Tail', 'It sits on the roof at midnight, arms spread to the moon, and every candle in the manor leans toward it.',
      C('Fruit of the Baobab', 'Feed it.', { type: 'feed', n: 2 }), C('Sun-Worship', 'Groom it as it faces the moon.', { type: 'groom', n: 2 }, 70),
      C('The Stink Fight', 'Play with it before it scent-marks the curtains.', { type: 'play', n: 3 }, 70), C('Eclipse Fever', 'It has fallen ill. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('Child of the Moon', 'mood', 85)),
    fox: T('The Nine-Tailed Thief', 'A red fox is stealing from the crypt. Every night it takes one more thing — and leaves one more tail behind.',
      C('Hen House Debt', 'Feed it. It is owed a chicken or two.', { type: 'feed', n: 2 }), C('Fox Feast', 'Cook a home-made meal.', { type: 'homemade', n: 1 }, 80),
      C('Scream at Midnight', 'Pet it as it screams.', { type: 'pet', n: 4 }, 70), C('Mange of Ghosts', 'Its coat is falling out. Cure it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('The Tenth Tail', 'mood', 85)),
    skunk: T('The Smell That Walks', 'Something follows you home every evening, trailing a smell like old graves. It is polite, and very white-striped.',
      C('A Polite Visitor', 'Feed it, and keep the door open.', { type: 'feed', n: 2 }), C('Tomato Juice', 'Buy supplies for the inevitable.', { type: 'buy', n: 1 }, 60),
      C('Do Not Startle', 'Pet it very slowly.', { type: 'pet', n: 4 }, 70), C('Foul Fever', 'It is sick. Even the ghosts avoid it. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('Odour of Sanctity', 'health', 85)),
    hedgehog: T('The Thornback', 'Under the compost heap, something curled into a ball — and every time you touch it, it hums a church hymn.',
      C('Beetle Supper', 'Feed it.', { type: 'feed', n: 2 }), C('Rolled Up Tight', 'Groom it with a soft brush.', { type: 'groom', n: 2 }, 70),
      C('Hymn in the Quills', 'Play with it.', { type: 'play', n: 3 }, 70), C('Mites Among the Spines', 'It is itchy and sick. Cure it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('Unrolled', 'mood', 85)),
    bear: T('The Hibernating Thing', 'The cave in the mountain has been quiet for a century. This winter, it woke up.',
      C('Honey and Meat', 'Feed the starving giant.', { type: 'feed', n: 2 }), C('The Great Pot', 'Cook an enormous home-made meal.', { type: 'homemade', n: 1 }, 80),
      C('Careful Scratches', 'Groom it. Do not get close to the mouth.', { type: 'groom', n: 2 }, 80), C('A Thorn in the Paw', 'It has a hunter’s trap in its leg. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('Spring Comes', 'health', 85)),
    owl: T('The Watcher in the Belfry', 'It has been in the belfry since the last priest died. Every night it turns its head a little further — until it faces you.',
      C('Mouse for the Watcher', 'Feed it.', { type: 'feed', n: 2 }), C('Silent Wings', 'Play with it, silently.', { type: 'play', n: 3 }, 70),
      C('Pellets and Bones', 'Cook it something carnivorous.', { type: 'homemade', n: 1 }, 80), C('Clouded Eyes', 'It cannot see. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }), lastStat('Who', 'mood', 85))
  });

  /* ---- facts / names ---- */
  Object.assign(HP.FACTS, {
    chimp: 'Chimpanzees share about 98.8% of their DNA with humans and use tools such as termite-fishing sticks.', ape: 'Gorillas are mostly vegetarian, and a silverback can eat around 18 kg of plants a day.',
    monkey: 'Capuchins use stones to crack nuts and rub millipedes on their fur as insect repellent.', sqmonkey: 'Squirrel monkeys have the largest brain relative to body weight of any primate.',
    lemur: 'Lemurs live naturally only on Madagascar — and ring-tails hold “stink fights” by flicking scented tails.', fox: 'Foxes can hear a mouse squeak from over 100 metres and pounce through snow to catch it.',
    skunk: 'A skunk can spray accurately up to about 3 metres and usually warns by stamping and raising its tail first.', hedgehog: 'A hedgehog has around 5,000–7,000 spines, each one a modified hair.',
    bear: 'Polar bear fur is actually transparent; the skin underneath is black.', owl: 'Owls cannot move their eyes — they rotate their heads up to about 270 degrees instead.'
  });
  Object.assign(HP.STORY_NAMES, { chimp: 'Ward Nine', ape: 'Silverback', monkey: 'Tin Cup', sqmonkey: 'Attic', lemur: 'Moonlight', fox: 'Ninth Tail', skunk: 'Sainted', hedgehog: 'Thornback', bear: 'Awakened', owl: 'Belfry' });

  /* ---- primate-only illnesses ---- */
  HP.CONDITIONS.push(
    { id: 'pcold', name: 'Human Cold Spillover', for: ['primate'], sev: 2, treat: 'antibiotics', sym: 'Sneezing, runny nose, and mimicking your cough.',
      res: { exam: 'Congested and feverish.', steth: 'Wet rattle in the chest.', temp: 'Mild fever.' } },
    { id: 'mirror', name: 'Mirror Madness', for: ['primate'], sev: 1, treat: 'exorcism', sym: 'Staring at its reflection and shrieking at it all night.',
      res: { emf: 'Something stands behind the reflection.', exam: 'Perfectly healthy. The mirror, however, is not.' } },
    { id: 'plice', name: 'Grooming-Pact Lice', for: ['primate'], sev: 1, treat: 'antiparasitic', sym: 'Picks at itself and everyone nearby, constantly.',
      res: { exam: 'Nits clustered behind the ears.', scrape: 'POSITIVE: lice.' } },
    { id: 'loris', name: 'Venom Gland Abscess', for: ['lemur'], sev: 2, treat: 'sutures', sym: 'Swollen elbow glands and a very bad temper.',
      res: { exam: 'Abscess on the inner elbow.', xray: 'Soft-tissue swelling only.' } },
    { id: 'quillmite', name: 'Quill Mites', for: ['hedgehog'], sev: 1, treat: 'antiparasitic', sym: 'Quills dropping out; shaking its whole body.',
      res: { scrape: 'POSITIVE: mites among quill bases.', exam: 'Bald patches between the spines.' } },
    { id: 'wobble', name: 'Wobbly Quill Syndrome', for: ['hedgehog'], sev: 2, treat: 'fluids', sym: 'Staggers and falls over when it walks.',
      res: { exam: 'Weak hind legs, poor balance.', blood: 'Inflammatory markers raised.' } },
    { id: 'pellet', name: 'Stuck Pellet', for: ['owl'], sev: 2, treat: 'fluids', sym: 'Keeps gagging and cannot cough up its pellet.',
      res: { xray: 'Compacted mass of fur and bone in the crop.', exam: 'Fluffed up, miserable and hunched.' } },
    { id: 'foxmange', name: 'Sarcoptic Mange', for: ['fox', 'bear', 'skunk'], sev: 2, treat: 'antiparasitic', sym: 'Crusted, hairless skin and constant scratching.',
      res: { scrape: 'POSITIVE: Sarcoptes mites.', exam: 'Thick crusts on the ears and legs.' } },
    { id: 'bearpaw', name: 'Trap Wound', for: ['bear'], sev: 2, treat: 'splint', sym: 'Dragging a swollen, bleeding paw.',
      res: { xray: 'Cracked toe bones.', exam: 'Rusted wire embedded in the paw.' } }
  );

  /* ---- shop fits: give the newcomers the toys their closest relatives use ---- */
  const KIN = { chimp: ['raccoon', 'squirrel'], ape: ['raccoon', 'squirrel'], monkey: ['squirrel', 'raccoon'], sqmonkey: ['squirrel'], lemur: ['squirrel', 'raccoon'],
    fox: ['dog', 'raccoon'], skunk: ['raccoon', 'possum'], hedgehog: ['hamster', 'mouse'], bear: ['dog', 'raccoon'], owl: ['bird'] };
  Object.keys(HP.ITEMS).forEach((k) => {
    const it = HP.ITEMS[k];
    if (!Array.isArray(it.fits)) return;
    Object.keys(KIN).forEach((n) => { if (KIN[n].some((a) => it.fits.includes(a)) && !it.fits.includes(n)) it.fits.push(n); });
  });
})(window.HP);
