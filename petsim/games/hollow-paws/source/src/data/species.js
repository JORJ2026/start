/* Hollow Paws — species, breeds, varieties and scary strains */
(function (HP) {
  const P = HP.PALETTE = {
    black: '#151315', white: '#e4dfd6', grey: '#6b6a6f', blue: '#5c6774', silverblue: '#7e8a95', silver: '#a7a7ac',
    cream: '#d4c09a', orange: '#c26e2c', red: '#8f3a1e', brown: '#694a30', choc: '#46291a', lilac: '#a2939e',
    fawn: '#b38e60', gold: '#c1913e', cinnamon: '#95583a', seal: '#392619', tan: '#a3672f', sable: '#85592b',
    copper: '#9b5530', skin: '#d3a199', greyskin: '#8b7c82', brindle: '#5a3c24', pink: '#d78b8b', olive: '#55583a',
    green: '#3f7a35', yellow: '#d4b52a', rose: '#a77a78', purple: '#5a2442', bluegrey: '#6f7d86', redcrest: '#c4261c',
    bone: '#d9cfb8', bark: '#3b2c22', deepblue: '#1d3a6e', teal: '#2a6b6b', mottled: '#7b6248', ivory: '#ece4cf'
  };
  const col = (k) => P[k] || k;

  HP.STRAINS = [
    { id: 'hollow', name: 'Hollow-Eyed', eye: '#ff2414', fangs: 0.6, aggr: 0.1, desc: 'Its eyes are pits of ember. It never blinks.' },
    { id: 'grave', name: 'Gravebound', eye: '#7dff4a', rot: 1, fangs: 0.3, aggr: 0.05, desc: 'Smells faintly of turned earth.' },
    { id: 'night', name: 'Nightshade', eye: '#b44dff', spines: 1, fangs: 0.4, aggr: 0.15, desc: 'Spines rise along its back when displeased.' },
    { id: 'blood', name: 'Bloodmoon', eye: '#ff0030', fangs: 1, tint: '#5a0010', aggr: 0.25, desc: 'Restless whenever the moon turns red.' },
    { id: 'ash', name: 'Ashen', eye: '#eaf6ff', desat: 0.75, aggr: 0, desc: 'Pale as cinders and cold to the touch.' },
    { id: 'wraith', name: 'Wraith', eye: '#46d9ff', ghostly: 1, aggr: 0.05, desc: 'Its edges blur when you are not looking.' },
    { id: 'abyss', name: 'Abyssal', eye: '#28ffd0', extraEyes: 1, aggr: 0.1, desc: 'It has more eyes than it should.' },
    { id: 'feral', name: 'Feral', eye: '#ffab00', spines: 1, fangs: 0.9, scars: 1, aggr: 0.3, desc: 'Something wild never left it.' },
    { id: 'hex', name: 'Hexed', eye: '#ff6a00', runes: 1, aggr: 0.1, desc: 'Glowing sigils crawl beneath its skin.' },
    { id: 'ghoul', name: 'Ghoul', eye: '#c9ff1a', rot: 1, scars: 1, fangs: 0.7, aggr: 0.2, desc: 'Gaunt, hungry, and always watching the pantry.' }
  ];

  /* ---------------- base species ---------------- */
  const S = HP.SPECIES = {
    cat: { name: 'Cats', one: 'Cat', icon: '🐈‍⬛', plan: 'quad', diet: 'carn', tags: ['mammal', 'fur'], voice: 'meow', size: 0.48, life: 'Clean freak; needs grooming and quiet.',
      morph: { L: 1, H: 0.17, W: 0.15, legLen: 0.42, legR: 0.045, neckLen: 0.16, neckR: 0.085, neckTilt: 0.6, headL: 0.22, headW: 0.2, headH: 0.18, snoutL: 0.08, snoutR: 0.07, ear: 'point', earSize: 0.11, earW: 0.06, tail: 'long', tailLen: 0.85, tailR: 0.032, fur: 0.02, eyeSize: 0.27, whiskers: 1, slit: 1, waist: 0.15 } },
    dog: { name: 'Dogs', one: 'Dog', icon: '🐕', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'bark', size: 0.75, life: 'Needs play, walks and lots of attention.',
      morph: { L: 1, H: 0.2, W: 0.17, legLen: 0.55, legR: 0.055, neckLen: 0.22, neckR: 0.1, neckTilt: 0.7, headL: 0.26, headW: 0.2, headH: 0.2, snoutL: 0.2, snoutR: 0.08, ear: 'floppy', earSize: 0.16, earW: 0.08, tail: 'long', tailLen: 0.6, tailR: 0.04, fur: 0.025, eyeSize: 0.2, waist: 0.2 } },
    raccoon: { name: 'Raccoons', one: 'Raccoon', icon: '🦝', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'chitter', size: 0.6, baseDiff: 4, life: 'Clever escape artist; destroys boredom (and furniture).',
      morph: { L: 0.9, H: 0.23, W: 0.21, legLen: 0.33, legR: 0.055, neckLen: 0.12, neckR: 0.11, neckTilt: 0.3, headL: 0.25, headW: 0.25, headH: 0.2, snoutL: 0.13, snoutR: 0.06, ear: 'round', earSize: 0.08, tail: 'bushy', tailLen: 0.6, tailR: 0.06, fur: 0.04, eyeSize: 0.18, whiskers: 1, arch: 0.15, ringed: 1 } },
    weasel: { name: 'Weasels', one: 'Weasel', icon: '🦦', plan: 'quad', diet: 'carn', tags: ['mammal', 'fur'], voice: 'chitter', size: 0.32, baseDiff: 4, life: 'Hyperactive hunter; needs huge enrichment.',
      morph: { L: 1.3, H: 0.11, W: 0.1, legLen: 0.18, legR: 0.035, neckLen: 0.18, neckR: 0.07, neckTilt: 0.35, headL: 0.17, headW: 0.13, headH: 0.11, snoutL: 0.07, snoutR: 0.045, ear: 'round', earSize: 0.05, tail: 'long', tailLen: 0.55, tailR: 0.035, fur: 0.018, eyeSize: 0.22, whiskers: 1 } },
    possum: { name: 'Possums', one: 'Possum', icon: '🐀', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur'], voice: 'hiss', size: 0.5, baseDiff: 3, life: 'Plays dead when scared. Needs calcium.',
      morph: { L: 0.95, H: 0.19, W: 0.18, legLen: 0.27, legR: 0.045, neckLen: 0.12, neckR: 0.1, neckTilt: 0.25, headL: 0.26, headW: 0.18, headH: 0.16, snoutL: 0.2, snoutR: 0.05, ear: 'round', earSize: 0.08, earNaked: 1, tail: 'naked', tailLen: 0.9, tailR: 0.035, fur: 0.035, eyeSize: 0.16, whiskers: 1 } },
    deer: { name: 'Deer', one: 'Deer', icon: '🦌', plan: 'quad', diet: 'herb', tags: ['mammal', 'fur'], voice: 'bleat', size: 1.45, baseDiff: 5, life: 'Skittish giant; needs space and browse.',
      morph: { L: 1, H: 0.2, W: 0.17, legLen: 0.95, legR: 0.038, neckLen: 0.45, neckR: 0.08, neckTilt: 1.0, headL: 0.3, headW: 0.16, headH: 0.16, snoutL: 0.2, snoutR: 0.07, ear: 'tall', earSize: 0.2, earW: 0.07, tail: 'short', tailLen: 0.15, tailR: 0.05, fur: 0.012, eyeSize: 0.22, hooves: 1, waist: 0.15 } },
    bird: { name: 'Birds', one: 'Bird', icon: '🐦‍⬛', plan: 'bird', diet: 'omni', tags: ['bird'], voice: 'caw', size: 0.4, baseDiff: 4, life: 'Brilliant and loud; needs puzzles and flight time.', morph: {} },
    squirrel: { name: 'Squirrels', one: 'Squirrel', icon: '🐿️', plan: 'quad', diet: 'gran', tags: ['mammal', 'fur', 'rodent'], voice: 'chitter', size: 0.25, baseDiff: 4, life: 'Hoarder; needs climbing and constant chewing.',
      morph: { L: 0.75, H: 0.15, W: 0.14, legLen: 0.28, legR: 0.04, neckLen: 0.08, neckR: 0.09, neckTilt: 0.5, headL: 0.22, headW: 0.18, headH: 0.17, snoutL: 0.07, snoutR: 0.07, ear: 'point', earSize: 0.08, earW: 0.05, tail: 'squirrel', tailLen: 1.0, tailR: 0.07, fur: 0.025, eyeSize: 0.28, whiskers: 1, upright: 0.35 } },
    mouse: { name: 'Mice', one: 'Mouse', icon: '🐁', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur', 'rodent'], voice: 'squeak', size: 0.09, baseDiff: 2, life: 'Tiny and fragile; needs warmth and company.',
      morph: { L: 0.6, H: 0.14, W: 0.13, legLen: 0.14, legR: 0.03, neckLen: 0.05, neckR: 0.09, neckTilt: 0.2, headL: 0.25, headW: 0.16, headH: 0.14, snoutL: 0.12, snoutR: 0.05, ear: 'round', earSize: 0.12, earNaked: 1, tail: 'naked', tailLen: 1.1, tailR: 0.02, fur: 0.014, eyeSize: 0.26, whiskers: 1 } },
    rat: { name: 'Rats', one: 'Rat', icon: '🐀', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur', 'rodent'], voice: 'squeak', size: 0.22, baseDiff: 2, life: 'Smart and social; loves puzzle food.',
      morph: { L: 0.75, H: 0.16, W: 0.15, legLen: 0.16, legR: 0.035, neckLen: 0.06, neckR: 0.1, neckTilt: 0.2, headL: 0.27, headW: 0.16, headH: 0.15, snoutL: 0.15, snoutR: 0.055, ear: 'round', earSize: 0.09, earNaked: 1, tail: 'naked', tailLen: 1.0, tailR: 0.03, fur: 0.015, eyeSize: 0.2, whiskers: 1 } },
    fish: { name: 'Fish', one: 'Fish', icon: '🐟', plan: 'fish', diet: 'fish', tags: ['fish'], voice: 'bubble', size: 0.26, baseDiff: 2, life: 'Lives in the cursed aquarium; water must stay clean.', morph: {} },
    hamster: { name: 'Hamsters', one: 'Hamster', icon: '🐹', plan: 'quad', diet: 'omni', tags: ['mammal', 'fur', 'rodent'], voice: 'squeak', size: 0.14, baseDiff: 1, life: 'Nocturnal hoarder. Very forgiving.',
      morph: { L: 0.55, H: 0.24, W: 0.26, legLen: 0.08, legR: 0.035, neckLen: 0.02, neckR: 0.15, neckTilt: 0, headL: 0.3, headW: 0.28, headH: 0.24, snoutL: 0.06, snoutR: 0.08, ear: 'round', earSize: 0.07, tail: 'none', tailLen: 0.05, tailR: 0.02, fur: 0.03, eyeSize: 0.2, whiskers: 1, cheeks: 1 } },
    snake: { name: 'Snakes', one: 'Snake', icon: '🐍', plan: 'snake', diet: 'prey', tags: ['reptile'], voice: 'hiss', size: 2.0, baseDiff: 3, life: 'Eats rarely; habitat heat and humidity matter.', morph: {} },
    chinchilla: { name: 'Chinchillas', one: 'Chinchilla', icon: '🐭', plan: 'quad', diet: 'herb', tags: ['mammal', 'fur', 'rodent'], voice: 'squeak', size: 0.28, baseDiff: 3, life: 'Needs dust baths, cool air and hay.',
      morph: { L: 0.6, H: 0.22, W: 0.22, legLen: 0.12, legR: 0.04, neckLen: 0.04, neckR: 0.14, neckTilt: 0.2, headL: 0.3, headW: 0.25, headH: 0.22, snoutL: 0.06, snoutR: 0.07, ear: 'round', earSize: 0.17, earNaked: 1, tail: 'bushy', tailLen: 0.45, tailR: 0.05, fur: 0.04, furDen: 1.6, eyeSize: 0.26, whiskers: 1, upright: 0.3 } },
    bat: { name: 'Bats', one: 'Bat', icon: '🦇', plan: 'bat', diet: 'insect', tags: ['mammal', 'fur'], voice: 'screech', size: 0.12, baseDiff: 4, life: 'Night flyer; hangs upside-down to sleep.', morph: {} },
    tarantula: { name: 'Tarantulas', one: 'Tarantula', icon: '🕷️', plan: 'spider', diet: 'insect', tags: ['arachnid'], voice: 'hiss', size: 0.1, baseDiff: 3, life: 'Low effort but fragile; humidity is everything.', morph: {} },
    scorpion: { name: 'Scorpions', one: 'Scorpion', icon: '🦂', plan: 'scorpion', diet: 'insect', tags: ['arachnid'], voice: 'click', size: 0.14, baseDiff: 3, life: 'Glows under blacklight. Handle with tongs.', morph: {} },
    wolf: { name: 'Wolves', one: 'Wolf', icon: '🐺', plan: 'quad', diet: 'carn', tags: ['mammal', 'fur'], voice: 'howl', size: 1.25, baseDiff: 5, life: 'A pack animal. Needs a lot of meat and respect.',
      morph: { L: 1, H: 0.19, W: 0.16, legLen: 0.62, legR: 0.05, neckLen: 0.25, neckR: 0.11, neckTilt: 0.5, headL: 0.27, headW: 0.2, headH: 0.19, snoutL: 0.24, snoutR: 0.075, ear: 'point', earSize: 0.12, earW: 0.07, tail: 'bushy', tailLen: 0.5, tailR: 0.06, fur: 0.045, eyeSize: 0.17, fangs: 0.5, waist: 0.25 } },
    hyena: { name: 'Hyenas', one: 'Hyena', icon: '🐆', plan: 'quad', diet: 'carn', tags: ['mammal', 'fur'], voice: 'laugh', size: 1.3, baseDiff: 5, life: 'Bone-crushing jaws. Laughs at 3 AM.',
      morph: { L: 1, H: 0.22, W: 0.18, legLen: 0.6, frontLeg: 1.2, hindLeg: 0.85, legR: 0.055, neckLen: 0.25, neckR: 0.13, neckTilt: 0.35, headL: 0.3, headW: 0.24, headH: 0.22, snoutL: 0.18, snoutR: 0.09, ear: 'round', earSize: 0.1, tail: 'bushy', tailLen: 0.3, tailR: 0.05, fur: 0.03, eyeSize: 0.16, slope: 0.15, mane: 1 } }
  };
  HP.SPECIES_ORDER = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'bird', 'squirrel', 'mouse', 'rat', 'fish', 'hamster', 'snake', 'chinchilla', 'bat', 'tarantula', 'scorpion', 'wolf', 'hyena'];

  /* ---------------- 100 cat breeds ----------------
     Name|fur|size|pattern|ears|tail|legs|colors|flags */
  const CATS = `Abyssinian|s|2|ticked|b|n|n|cinnamon,seal
Aegean|m|2|bicolor|n|n|n|black,white
American Bobtail|m|3|tabby|n|b|n|brown,black
American Curl|m|2|tabby|c|p|n|silver,black
American Shorthair|s|3|tabby|n|n|n|silver,black
American Wirehair|r|3|bicolor|n|n|n|orange,white
Arabian Mau|s|2|tabby|b|n|n|grey,black
Australian Mist|s|2|spot|n|n|n|brown,seal
Balinese|l|2|point|b|p|n|cream,seal
Bambino|n|1|solid|b|n|s|skin
Bengal|s|3|spot|n|n|n|gold,black|rosette
Birman|l|3|point|n|p|n|cream,seal|whitepaws
Bombay|s|2|solid|n|n|n|black
Brazilian Shorthair|s|2|tabby|n|n|n|grey,black
British Longhair|l|3|solid|n|n|n|blue
British Shorthair|s|4|solid|n|n|n|blue|stocky
Burmese|s|2|solid|n|n|n|seal
Burmilla|s|2|smoke|n|n|n|silver,grey
California Spangled|s|3|spot|n|n|n|silver,black
Chantilly-Tiffany|l|3|solid|n|p|n|choc
Chartreux|s|4|solid|n|n|n|blue|stocky
Chausie|s|5|ticked|b|n|n|fawn,black
Cheetoh|s|5|spot|n|n|n|gold,black
Colorpoint Shorthair|s|2|point|b|n|n|cream,red
Cornish Rex|r|2|solid|b|n|n|lilac
Cymric|l|3|tabby|n|x|n|brown,black
Cyprus|m|3|mack|n|n|n|grey,black
Devon Rex|r|1|tortie|b|n|n|black,orange
Donskoy|n|2|solid|b|n|n|greyskin
Dragon Li|s|3|mack|n|n|n|brown,black
Dwelf|n|1|solid|c|n|s|skin
Egyptian Mau|s|2|spot|n|n|n|silver,black
European Shorthair|s|3|tabby|n|n|n|grey,black
Exotic Shorthair|m|3|solid|n|n|n|cream|flat
Foldex|m|3|tabby|f|n|n|orange,red
German Rex|r|2|solid|n|n|n|black
Havana Brown|s|2|solid|n|n|n|choc
Highlander|s|4|spot|c|b|n|brown,black
Himalayan|l|3|point|n|p|n|cream,seal|flat
Japanese Bobtail|s|2|calico|n|b|n|white,black,orange
Javanese|l|2|point|b|p|n|cream,lilac
Kanaani|s|3|spot|b|n|n|fawn,black
Khao Manee|s|2|solid|n|n|n|white|oddeyes
Kinkalow|s|1|tabby|c|n|s|orange,red
Korat|s|2|solid|n|n|n|silverblue
Korean Bobtail|s|2|tabby|n|b|n|grey,black
Korn Ja|s|2|solid|n|n|n|black
Kurilian Bobtail|m|4|tabby|n|b|n|brown,black
LaPerm|c|2|tortie|n|p|n|red,cream
Lambkin|c|1|solid|n|n|s|white
Lykoi|p|2|roan|b|n|n|black,grey
Maine Coon|l|5|tabby|t|p|n|brown,black
Manx|s|3|tabby|n|x|n|orange,red
Mekong Bobtail|s|2|point|n|b|n|cream,seal
Minskin|n|1|point|b|n|s|skin,brown
Minuet|l|1|solid|n|p|s|white|flat
Munchkin|s|1|tabby|n|n|s|grey,black
Nebelung|l|3|solid|n|p|n|blue
Neva Masquerade|l|4|point|n|p|n|cream,blue
Norwegian Forest Cat|l|5|tabby|t|p|n|brown,black
Ocicat|s|3|spot|n|n|n|fawn,choc
Ojos Azules|s|2|tortie|n|n|n|black,orange
Oregon Rex|r|2|tabby|n|n|n|grey,black
Oriental Bicolor|s|2|bicolor|b|n|n|choc,white
Oriental Longhair|l|2|solid|b|p|n|black
Oriental Shorthair|s|2|solid|b|n|n|lilac
Persian|l|3|solid|n|p|n|white|flat
Peterbald|n|2|solid|b|n|n|greyskin
Pixie-bob|s|4|spot|t|b|n|brown,black
Ragamuffin|l|4|bicolor|n|p|n|grey,white
Ragdoll|l|4|point|n|p|n|cream,blue|whitepaws
Raas|s|2|solid|n|n|n|blue
Russian Blue|s|2|solid|n|n|n|blue
Russian White|s|2|solid|n|n|n|white
Sam Sawet|s|2|solid|n|n|n|black
Savannah|s|5|spot|b|n|n|gold,black
Scottish Fold|s|3|tabby|f|n|n|silver,black
Selkirk Rex|c|4|solid|n|p|n|cream
Serengeti|s|3|spot|b|n|n|gold,black
Serrade Petit|s|1|tabby|n|n|n|cinnamon,seal
Siamese|s|2|point|b|n|n|cream,seal
Siberian|l|5|tabby|t|p|n|silver,black
Singapura|s|1|ticked|b|n|n|fawn,seal
Snowshoe|s|3|point|n|n|n|cream,seal|whitepaws
Sokoke|s|2|marble|n|n|n|brown,black
Somali|l|2|ticked|b|p|n|red,seal
Sphynx|n|2|solid|b|n|n|skin
Suphalak|s|2|solid|n|n|n|copper
Thai|s|2|point|n|n|n|cream,seal
Thai Lilac|s|2|solid|n|n|n|lilac
Tonkinese|s|2|point|n|n|n|fawn,choc
Toybob|s|1|point|n|b|n|cream,seal
Toyger|s|3|mack|n|n|n|orange,black
Turkish Angora|l|2|solid|b|p|n|white|oddeyes
Turkish Van|m|4|van|n|p|n|white,red
Ukrainian Levkoy|n|2|solid|f|n|n|greyskin
York Chocolate|l|3|solid|n|p|n|choc
Aphrodite Giant|m|5|tabby|n|n|n|grey,black
Tiffanie|l|2|smoke|n|p|n|silver,grey
Skookum|c|1|solid|n|n|s|cream`;

  /* ---------------- 100 dog breeds ----------------
     Name|size|fur|ears|snout|tail|pattern|colors|legs|build */
  const DOGS = `Affenpinscher|1|w|p|s|d|solid|black|n|n
Afghan Hound|4|l|l|l|c|solid|cream|n|lean
Airedale Terrier|3|w|f|l|d|saddle|tan,black|n|n
Akita|4|d|p|m|c|bicolor|red,white|n|stocky
Alaskan Malamute|4|d|p|m|p|wolf|grey,white|n|stocky
American Bulldog|4|s|r|s|n|bicolor|white,fawn|n|stocky
American Eskimo Dog|2|d|p|m|c|solid|white|n|n
American Pit Bull Terrier|3|s|r|m|w|solid|blue|n|stocky
American Staffordshire Terrier|3|s|r|m|w|bicolor|fawn,white|n|stocky
Anatolian Shepherd|5|s|f|m|c|mask|fawn,black|n|n
Australian Cattle Dog|3|s|p|m|n|ticked|grey,tan|n|n
Australian Shepherd|3|m|r|m|d|merle|bluegrey,white|n|n
Basenji|2|s|p|m|c|bicolor|red,white|n|lean
Basset Hound|3|s|l|l|n|tri|black,tan,white|s|stocky
Beagle|2|s|l|m|n|tri|black,tan,white|n|n
Bearded Collie|3|l|f|m|p|bicolor|grey,white|n|n
Belgian Malinois|4|s|p|l|n|mask|fawn,black|n|lean
Bernese Mountain Dog|5|l|f|m|p|tri|black,tan,white|n|stocky
Bichon Frise|1|c|f|s|c|solid|white|n|n
Bloodhound|5|s|l|l|n|saddle|red,black|n|n
Border Collie|3|m|r|m|p|bicolor|black,white|n|lean
Border Terrier|2|w|f|m|n|solid|tan|n|n
Borzoi|5|l|r|l|p|bicolor|white,cream|n|lean
Boston Terrier|1|s|b|s|d|bicolor|black,white|n|n
Boxer|4|s|f|s|d|mask|fawn,black|n|n
Briard|4|l|f|m|p|solid|black|n|n
Bull Terrier|3|s|p|l|w|solid|white|n|stocky
Bulldog|3|s|r|s|d|bicolor|white,fawn|s|stocky
Bullmastiff|5|s|f|s|n|mask|fawn,black|n|stocky
Cane Corso|5|s|r|m|d|solid|black|n|stocky
Cardigan Welsh Corgi|2|m|p|m|p|merle|bluegrey,white|s|n
Cavalier King Charles Spaniel|1|m|l|s|p|bicolor|white,red|n|n
Chesapeake Bay Retriever|4|w|f|m|n|solid|brown|n|n
Chihuahua|1|s|b|s|n|solid|fawn|n|n
Chinese Crested|1|n|b|m|w|solid|greyskin|n|lean
Chinese Shar-Pei|3|s|r|s|c|solid|fawn|n|stocky
Chow Chow|3|d|p|s|c|solid|red|n|stocky
Cocker Spaniel|2|m|l|m|d|solid|gold|n|n
Collie|4|l|r|l|p|sable|sable,white|n|n
Dachshund|1|s|l|l|n|bt|black,tan|s|n
Dalmatian|4|s|f|l|n|dalm|white,black|n|lean
Doberman Pinscher|4|s|p|l|d|bt|black,tan|n|lean
Dogo Argentino|4|s|r|m|n|solid|white|n|stocky
Dogue de Bordeaux|5|s|r|s|n|solid|red|n|stocky
English Setter|4|m|l|l|p|ticked|white,black|n|lean
French Bulldog|1|s|b|s|d|brindle|fawn,brindle|n|stocky
German Shepherd|4|m|p|l|p|saddle|tan,black|n|n
German Shorthaired Pointer|4|s|f|l|d|ticked|choc,white|n|lean
Giant Schnauzer|5|w|r|l|d|solid|black|n|n
Golden Retriever|4|l|f|m|p|solid|gold|n|n
Great Dane|5|s|f|l|w|harle|white,black|n|lean
Great Pyrenees|5|d|f|m|p|solid|white|n|stocky
Greyhound|4|s|r|l|w|brindle|fawn,brindle|n|lean
Havanese|1|l|f|s|c|solid|cream|n|n
Irish Setter|4|l|l|l|p|solid|red|n|lean
Irish Wolfhound|5|w|r|l|n|solid|grey|n|lean
Italian Greyhound|1|s|r|l|w|solid|grey|n|lean
Jack Russell Terrier|1|s|f|m|d|bicolor|white,tan|n|n
Japanese Chin|1|l|f|s|c|bicolor|white,black|n|n
Keeshond|3|d|p|m|c|wolf|grey,black|n|n
Kerry Blue Terrier|3|c|f|l|d|solid|blue|n|n
Komondor|5|o|f|m|n|solid|white|n|stocky
Labrador Retriever|4|s|f|m|n|solid|black|n|n
Leonberger|5|l|f|m|p|mask|red,black|n|stocky
Lhasa Apso|1|l|f|s|c|solid|gold|n|n
Maltese|1|l|f|s|c|solid|white|n|n
Mastiff|5|s|f|s|n|mask|fawn,black|n|stocky
Miniature Pinscher|1|s|p|m|d|bt|black,tan|n|lean
Miniature Schnauzer|1|w|r|m|d|solid|grey|n|n
Newfoundland|5|l|f|m|p|solid|black|n|stocky
Norwegian Elkhound|3|d|p|m|c|wolf|grey,black|n|n
Old English Sheepdog|4|l|f|s|d|bicolor|grey,white|n|stocky
Papillon|1|l|b|m|p|bicolor|white,red|n|n
Pekingese|1|l|f|s|p|solid|gold|s|stocky
Pembroke Welsh Corgi|2|m|p|m|d|bicolor|red,white|s|n
Pharaoh Hound|4|s|b|l|w|solid|red|n|lean
Pomeranian|1|d|p|s|c|solid|orange|n|n
Poodle|3|c|f|l|d|solid|black|n|lean
Pug|1|s|r|s|c|mask|fawn,black|n|stocky
Puli|2|o|f|m|c|solid|black|n|n
Rhodesian Ridgeback|4|s|f|l|n|solid|red|n|n
Rottweiler|4|s|f|m|d|bt|black,tan|n|stocky
Saint Bernard|5|l|f|m|p|bicolor|white,red|n|stocky
Saluki|4|s|l|l|p|solid|cream|n|lean
Samoyed|3|d|p|m|c|solid|white|n|n
Schipperke|1|d|p|m|d|solid|black|n|n
Scottish Deerhound|5|w|r|l|n|solid|grey|n|lean
Shetland Sheepdog|2|l|r|l|p|sable|sable,white|n|n
Shiba Inu|2|d|p|m|c|bicolor|red,white|n|n
Shih Tzu|1|l|f|s|c|bicolor|gold,white|n|n
Siberian Husky|3|d|p|m|p|wolf|grey,white|n|n
Staffordshire Bull Terrier|2|s|r|s|w|brindle|fawn,brindle|n|stocky
Tibetan Mastiff|5|d|f|m|c|bt|black,tan|n|stocky
Vizsla|4|s|f|l|d|solid|red|n|lean
Weimaraner|4|s|f|l|d|solid|silver|n|lean
Whippet|3|s|r|l|w|bicolor|grey,white|n|lean
Xoloitzcuintli|3|n|b|l|w|solid|greyskin|n|lean
Yorkshire Terrier|1|l|p|m|d|saddle|tan,blue|n|n
West Highland White Terrier|1|w|p|m|n|solid|white|n|n
Czechoslovakian Wolfdog|4|d|p|l|p|wolf|grey,cream|n|lean`;

  /* ---------------- other species varieties ----------------
     [name, colors, pattern, sizeMul, diff, opts] */
  const OTHER = HP.OTHER = {
    raccoon: [
      ['Common Raccoon', 'grey,black,silver', 'raccoon', 1, 4], ['Pale Bandit (Albino)', 'white,cream,pink', 'raccoon', 1, 4, { eye: '#ff3355' }],
      ['Midnight Bandit (Melanistic)', 'black,seal,grey', 'raccoon', 1, 4], ['Cinnamon Raccoon', 'cinnamon,seal,cream', 'raccoon', 1, 4],
      ['Crab-eating Raccoon', 'fawn,black,cream', 'raccoon', 0.95, 4, { m: { legLen: 0.4, fur: 0.02 } }], ['Cozumel Pygmy Raccoon', 'fawn,black,cream', 'raccoon', 0.72, 5],
      ['Blonde Raccoon', 'cream,brown,white', 'raccoon', 1, 4]],
    weasel: [
      ['Least Weasel', 'brown,cream', 'weasel', 0.6, 4], ['Stoat', 'brown,white', 'weasel', 0.9, 4, { tailTip: 'black' }],
      ['Ermine (Winter Stoat)', 'white,white', 'weasel', 0.9, 4, { tailTip: 'black' }], ['Long-tailed Weasel', 'brown,gold', 'weasel', 1, 4, { m: { tailLen: 0.75 } }],
      ['Domestic Ferret', 'cream,seal', 'mask', 1.3, 3, { diet: 'carn' }], ['Albino Ferret', 'white,cream', 'solid', 1.3, 3, { eye: '#ff2a55' }],
      ['European Polecat', 'seal,cream', 'mask', 1.3, 4], ['American Mink', 'choc,choc', 'solid', 1.2, 4, { m: { fur: 0.012 } }],
      ['Black-footed Ferret', 'fawn,black', 'mask', 1.25, 5], ['Zorilla', 'black,white', 'zorilla', 1.2, 5, { m: { tail: 'bushy', fur: 0.04 } }]],
    possum: [
      ['Virginia Opossum', 'grey,white,black', 'possum', 1, 3], ['Albino Opossum', 'white,cream,pink', 'possum', 1, 3],
      ['Black Opossum', 'black,grey,white', 'possum', 1, 3], ['Common Brushtail Possum', 'silver,cream,black', 'possum', 0.9, 4, { m: { tail: 'bushy', snoutL: 0.1, earSize: 0.12, ear: 'point' } }],
      ['Golden Brushtail Possum', 'gold,cream,brown', 'possum', 0.9, 4, { m: { tail: 'bushy', snoutL: 0.1, earSize: 0.12, ear: 'point' } }],
      ['Common Ringtail Possum', 'brown,cream,white', 'possum', 0.6, 4, { m: { snoutL: 0.09, tailLen: 1.1 } }], ['Water Opossum (Yapok)', 'grey,black,white', 'bands', 0.75, 5]],
    deer: [
      ['White-tailed Deer', 'brown,white', 'deer', 1, 5, { antlers: 1 }], ['Mule Deer', 'grey,white', 'deer', 1.05, 5, { antlers: 1, m: { earSize: 0.28 } }],
      ['Red Deer Stag', 'red,cream', 'deer', 1.3, 5, { antlers: 1.5 }], ['Black Fallow Deer', 'black,seal', 'deer', 0.95, 5, { antlers: 1.1 }],
      ['Piebald Deer', 'white,brown', 'piebald', 1, 5], ["Reeves's Muntjac", 'cinnamon,cream', 'deer', 0.55, 4, { antlers: 0.4, fangs: 0.7, m: { legLen: 0.6, neckLen: 0.25 } }],
      ['Chinese Water Deer', 'fawn,cream', 'deer', 0.62, 4, { fangs: 1.4, m: { legLen: 0.65, neckLen: 0.28, ear: 'round', earSize: 0.12 } }],
      ['Tufted Deer', 'seal,cream', 'deer', 0.62, 4, { fangs: 1.1, m: { legLen: 0.6, neckLen: 0.25 } }], ['Reindeer', 'grey,white', 'deer', 1.25, 5, { antlers: 1.6, m: { fur: 0.03 } }],
      ['Sika Deer', 'brown,white', 'spots', 0.9, 5, { antlers: 0.9 }]],
    bird: [
      ['Common Raven', 'black,black', 'solid', 1.2, 4, { sub: 'corvid' }], ['Carrion Crow', 'black,black', 'solid', 0.9, 3, { sub: 'corvid' }],
      ['Eurasian Magpie', 'black,white', 'magpie', 0.85, 3, { sub: 'corvid' }], ['White Raven', 'ivory,white', 'solid', 1.2, 4, { sub: 'corvid', eye: '#ff2a2a' }],
      ['Turkey Vulture', 'seal,red', 'solid', 1.5, 5, { sub: 'vulture', diet: 'carn' }], ['Shoebill', 'bluegrey,bone', 'solid', 2.0, 5, { sub: 'shoebill', diet: 'fish' }],
      ['Barn Owl', 'gold,white', 'owl', 0.95, 4, { sub: 'owl', diet: 'carn' }], ['Great Horned Owl', 'brown,cream', 'owl', 1.15, 5, { sub: 'owl', tufts: 1, diet: 'carn' }],
      ['Palm Cockatoo', 'black,redcrest', 'solid', 1.1, 4, { sub: 'parrot', diet: 'gran' }], ['Kea', 'olive,orange', 'solid', 1.0, 4, { sub: 'parrot', diet: 'omni' }],
      ['Common Nightjar', 'mottled,brown', 'ticked', 0.75, 4, { sub: 'nightjar', diet: 'insect' }]],
    squirrel: [
      ['Eastern Gray Squirrel', 'grey,white', 'belly', 1, 4], ['Red Squirrel', 'red,cream', 'belly', 0.85, 4, { m: { ear: 'tuft' } }],
      ['Black Squirrel', 'black,seal', 'solid', 1, 4], ['Fox Squirrel', 'orange,cream', 'belly', 1.2, 4],
      ["Abert's Squirrel", 'grey,white', 'belly', 1.05, 4, { m: { ear: 'tuft', earSize: 0.11 } }], ['Indian Giant Squirrel', 'purple,cream', 'belly', 1.6, 5],
      ['Albino Squirrel', 'white,white', 'solid', 1, 4, { eye: '#ff3355' }], ['Southern Flying Squirrel', 'fawn,cream', 'belly', 0.6, 4, { m: { eyeSize: 0.36 } }],
      ['Thirteen-lined Ground Squirrel', 'brown,cream', 'lined', 0.85, 3, { m: { tail: 'long', tailLen: 0.45 } }]],
    mouse: [
      ['House Mouse', 'grey,cream', 'belly', 1, 2], ['Deer Mouse', 'brown,white', 'belly', 1, 2], ['Grasshopper Mouse', 'fawn,white', 'belly', 1.1, 3, { diet: 'insect', note: 'Carnivorous. Howls at the moon.' }],
      ['Spiny Mouse', 'sable,cream', 'belly', 1.1, 2, { m: { fur: 0.022 } }], ['Hairless Mouse', 'skin', 'solid', 1, 3, { hairless: 1 }], ['Fancy Black Mouse', 'black,black', 'solid', 1, 2],
      ['Fancy Satin Mouse', 'cream,cream', 'solid', 1, 2], ['Harvest Mouse', 'orange,white', 'belly', 0.6, 3]],
    rat: [
      ['Brown Rat', 'brown,grey', 'belly', 1, 2], ['Black Rat', 'black,grey', 'belly', 0.9, 2], ['Hairless Rat', 'skin', 'solid', 1, 3, { hairless: 1 }],
      ['Dumbo Rat', 'cream,white', 'belly', 1, 2, { m: { earSize: 0.15 } }], ['Hooded Rat', 'white,black', 'hooded', 1, 2], ['Rex Rat', 'grey,silver', 'belly', 1, 2, { m: { fur: 0.024 } }],
      ['Siamese Rat', 'cream,seal', 'point', 1, 2], ['Gambian Pouched Rat', 'grey,white', 'belly', 2.1, 4], ['Blue Rat', 'blue,silver', 'belly', 1, 2]],
    fish: [
      ['Red-bellied Piranha', 'silver,red', 'piranha', 1, 2, { sub: 'piranha' }], ['Black Piranha', 'black,red', 'solid', 1.2, 3, { sub: 'piranha' }],
      ['Deep-sea Anglerfish', 'seal,choc', 'solid', 1.0, 5, { sub: 'angler' }], ['Pacific Viperfish', 'deepblue,black', 'solid', 1.0, 5, { sub: 'viper' }],
      ['Red Lionfish', 'ivory,red', 'stripes', 1.0, 4, { sub: 'lion' }], ['Fangtooth', 'black,seal', 'solid', 0.8, 5, { sub: 'fangtooth' }],
      ['Payara (Vampire Fish)', 'silver,bluegrey', 'solid', 1.3, 4, { sub: 'payara' }], ['Giant Snakehead', 'olive,brown', 'blotch', 1.3, 3, { sub: 'snakehead' }],
      ['Reef Stonefish', 'mottled,red', 'blotch', 0.9, 4, { sub: 'stone' }], ['Goliath Tigerfish', 'silver,black', 'stripes', 1.4, 4, { sub: 'tiger' }]],
    hamster: [
      ['Syrian Golden', 'gold,white', 'hamster', 1, 1], ['Black Bear Syrian', 'black,white', 'hamster', 1, 1], ['Teddy Bear Hamster', 'cream,white', 'hamster', 1, 2, { m: { fur: 0.06 } }],
      ['Roborovski Dwarf', 'fawn,white', 'hamster', 0.6, 2], ['Winter White Dwarf', 'grey,white', 'stripe', 0.7, 1], ["Campbell's Dwarf", 'fawn,grey', 'stripe', 0.7, 2],
      ['Chinese Hamster', 'brown,white', 'stripe', 0.75, 2, { m: { tail: 'long', tailLen: 0.25, L: 0.75 } }], ['Panda Hamster', 'white,black', 'panda', 1, 1],
      ['Albino Syrian', 'white,cream', 'solid', 1, 1, { eye: '#ff2a55' }]],
    snake: [
      ['Black Mamba', 'olive,grey', 'solid', 1.3, 5, { sub: 'mamba', venom: 1 }], ['King Cobra', 'olive,cream', 'bands', 1.8, 5, { sub: 'cobra', venom: 1 }],
      ['Gaboon Viper', 'mottled,cream', 'diamond', 0.75, 5, { sub: 'viper', venom: 1, thick: 1.8 }], ['Eyelash Viper', 'yellow,gold', 'solid', 0.45, 5, { sub: 'viper', venom: 1 }],
      ['Western Diamondback', 'tan,seal', 'diamond', 0.8, 5, { sub: 'viper', venom: 1, rattle: 1, thick: 1.3 }], ['Burmese Python', 'gold,brown', 'blotch', 2.0, 4, { sub: 'python', thick: 1.7 }],
      ['Green Tree Python', 'green,yellow', 'solid', 0.85, 4, { sub: 'python' }], ['Ball Python', 'brown,gold', 'blotch', 0.65, 2, { sub: 'python', thick: 1.5 }],
      ['Albino Burmese Python', 'ivory,yellow', 'blotch', 2.0, 4, { sub: 'python', thick: 1.7, eye: '#ff2a2a' }], ['Texas Coral Snake', 'black,red,yellow', 'coral', 0.5, 5, { sub: 'colubrid', venom: 1 }],
      ['Black Rat Snake', 'black,grey', 'solid', 0.9, 2, { sub: 'colubrid' }], ['Inland Taipan', 'tan,brown', 'solid', 1.0, 5, { sub: 'mamba', venom: 1 }]],
    chinchilla: [
      ['Standard Grey', 'grey,white', 'chin', 1, 3], ['Black Velvet', 'black,white', 'chin', 1, 3], ['Ebony', 'black,black', 'chin', 1, 3], ['Beige', 'cream,white', 'chin', 1, 3],
      ['Violet', 'lilac,white', 'chin', 1, 3], ['White Wilson', 'white,white', 'chin', 1, 3], ['Sapphire', 'blue,white', 'chin', 1, 3], ['Mosaic', 'white,grey', 'mosaic', 1, 3],
      ['Brown Velvet', 'choc,cream', 'chin', 1, 3]],
    bat: [
      ['Common Vampire Bat', 'brown,fawn', 'belly', 0.8, 5, { sub: 'vampire', diet: 'blood' }], ['Large Flying Fox', 'black,gold', 'mantle', 2.3, 4, { sub: 'fox', diet: 'fruit' }],
      ['Ghost Bat', 'ivory,grey', 'solid', 1.1, 5, { sub: 'leaf', diet: 'carn' }], ['Hammer-headed Bat', 'brown,grey', 'solid', 1.9, 4, { sub: 'hammer', diet: 'fruit' }],
      ['Spectral Bat', 'red,brown', 'solid', 1.5, 5, { sub: 'leaf', diet: 'carn' }], ['Mexican Free-tailed Bat', 'seal,brown', 'solid', 0.7, 3, { sub: 'micro' }],
      ['Egyptian Fruit Bat', 'brown,grey', 'solid', 1.2, 3, { sub: 'fox', diet: 'fruit' }]],
    tarantula: [
      ['Goliath Birdeater', 'brown,cinnamon', 'solid', 1.5, 4], ['Mexican Red-knee', 'black,orange', 'knees', 1.0, 2], ['Cobalt Blue', 'deepblue,black', 'solid', 0.9, 4, { aggr: 0.4 }],
      ['Chilean Rose', 'rose,grey', 'solid', 0.9, 1], ['Greenbottle Blue', 'blue,orange,green', 'gbb', 0.8, 3], ['Brazilian Black', 'black,black', 'solid', 1.0, 2],
      ['Pinktoe', 'black,pink', 'toes', 0.8, 3], ['Orange Baboon', 'orange,black', 'solid', 0.85, 5, { aggr: 0.6 }]],
    scorpion: [
      ['Emperor Scorpion', 'black,teal', 'solid', 1.3, 2], ['Deathstalker', 'yellow,tan', 'solid', 0.8, 5, { venom: 1 }], ['Arizona Bark Scorpion', 'tan,yellow', 'solid', 0.75, 4, { venom: 1 }],
      ['Asian Forest Scorpion', 'deepblue,black', 'solid', 1.15, 3], ['Fat-tailed Scorpion', 'black,seal', 'solid', 1.0, 5, { venom: 1, thick: 1.6 }], ['Desert Hairy Scorpion', 'tan,seal', 'solid', 1.2, 3]],
    wolf: [
      ['Gray Wolf', 'grey,cream,black', 'wolf', 1, 5], ['Arctic Wolf', 'white,ivory', 'solid', 1.0, 5], ['Black Wolf', 'black,grey', 'wolf', 1.0, 5], ['Red Wolf', 'cinnamon,cream,black', 'wolf', 0.9, 5],
      ['Ethiopian Wolf', 'red,white', 'bicolor', 0.85, 5, { m: { snoutL: 0.3, legLen: 0.7 } }], ['Timber Wolf', 'brown,cream,black', 'wolf', 1.05, 5], ['Dire Wolf (Revenant)', 'grey,black,cream', 'wolf', 1.3, 5, { fangs: 1 }]],
    hyena: [
      ['Spotted Hyena', 'fawn,black', 'hspot', 1, 5], ['Striped Hyena', 'grey,black', 'hstripe', 0.9, 5, { m: { ear: 'point', earSize: 0.14 } }],
      ['Brown Hyena', 'brown,cream', 'solid', 0.95, 5, { m: { fur: 0.06 } }], ['Aardwolf', 'cream,black', 'hstripe', 0.6, 3, { diet: 'insect', m: { ear: 'point', earSize: 0.15 } }]]
  };

  /* ---------------- resolving ---------------- */
  const furByCat = { s: 0.016, m: 0.03, l: 0.055, n: 0, c: 0.04, r: 0.012, p: 0.02 };
  const furByDog = { s: 0.014, m: 0.03, l: 0.06, c: 0.045, w: 0.03, n: 0, d: 0.055, o: 0.085 };

  function strainFor(sp, name) { return HP.STRAINS[HP.hash(sp + ':' + name) % HP.STRAINS.length]; }
  function priceFor(diff, sizeM) { return Math.round((60 + diff * 45 + Math.min(sizeM, 1.5) * 40) / 5) * 5; }

  function finish(v) {
    v.strain = strainFor(v.sp, v.name);
    v.eye = v.eye || v.strain.eye;
    v.fangs = Math.max(v.fangs || 0, v.strain.fangs || 0, v.morph.fangs || 0);
    v.aggr = HP.clamp((v.aggr || 0) + v.strain.aggr + (v.diff - 1) * 0.05, 0, 0.9);
    v.diff = HP.clamp(Math.round(v.diff), 1, 5);
    v.price = priceFor(v.diff, v.sizeM);
    v.diet = v.diet || HP.SPECIES[v.sp].diet;
    v.full = v.name + ' · ' + v.strain.name;
    return v;
  }

  function buildCats() {
    return CATS.trim().split('\n').map((line, i) => {
      const [name, fur, size, pattern, ears, tail, legs, colors, flags] = line.split('|');
      const m = Object.assign({}, S.cat.morph);
      m.fur = furByCat[fur];
      if (fur === 'c') m.furGrav = 0;
      if (fur === 'p') m.furDen = 0.55;
      if (ears === 'f') m.ear = 'fold'; else if (ears === 'c') m.ear = 'curl'; else if (ears === 'b') m.earSize *= 1.35; else if (ears === 't') m.ear = 'tuft';
      if (tail === 'b') { m.tail = 'long'; m.tailLen = 0.18; } else if (tail === 'x') m.tail = 'none'; else if (tail === 'p') m.tailFur = 2.2;
      if (legs === 's') m.legLen *= 0.55;
      const sz = +size;
      m.H *= 0.92 + sz * 0.03; m.W *= 0.9 + sz * 0.04;
      const fl = flags || '';
      if (fl.includes('flat')) { m.snoutL = 0.035; m.headW *= 1.08; }
      if (fl.includes('stocky')) { m.H *= 1.12; m.W *= 1.15; m.legLen *= 0.9; }
      let diff = 2 + (fur === 'l' ? 1 : 0) + (fur === 'n' ? 1 : 0) + (sz === 5 ? 0.6 : 0) + (fl.includes('flat') ? 1 : 0) + (pattern === 'spot' && sz >= 4 ? 0.6 : 0);
      return finish({ id: 'cat_' + i, sp: 'cat', name, colors: colors.split(',').map(col), pattern, sizeM: [0.38, 0.43, 0.48, 0.54, 0.64][sz - 1], morph: m, diff, hairless: fur === 'n',
        flags: fl, whitePaws: fl.includes('whitepaws'), oddEyes: fl.includes('oddeyes'), rosette: fl.includes('rosette') });
    });
  }

  const GUARD = /Rottweiler|Doberman|Cane Corso|Pit Bull|Mastiff|Dogo|Malinois|Shepherd|Akita|Chow|Wolfdog|Bullmastiff|Giant Schnauzer|Bordeaux|Anatolian/;
  function buildDogs() {
    return DOGS.trim().split('\n').map((line, i) => {
      const [name, size, fur, ears, snout, tail, pattern, colors, legs, build] = line.split('|');
      const m = Object.assign({}, S.dog.morph);
      const sz = +size;
      m.fur = furByDog[fur];
      if (fur === 'c' || fur === 'o') m.furGrav = fur === 'o' ? 1.4 : 0;
      if (fur === 'w') m.furDen = 0.7;
      m.ear = { p: 'point', f: 'floppy', r: 'rose', b: 'point', l: 'long' }[ears];
      if (ears === 'b') m.earSize *= 1.3;
      if (ears === 'p') m.earSize *= 0.85;
      m.snoutL = { s: 0.07, m: 0.18, l: 0.28 }[snout];
      if (snout === 's') { m.headW *= 1.12; m.snoutR *= 1.25; }
      if (tail === 'c') { m.tail = 'curl'; m.tailLen = 0.45; } else if (tail === 'd') { m.tail = 'long'; m.tailLen = 0.12; } else if (tail === 'p') { m.tailFur = 2.0; } else if (tail === 'w') { m.tailR = 0.028; m.tailLen = 0.7; }
      if (legs === 's') { m.legLen *= 0.42; m.L *= 1.15; }
      if (build === 'lean') { m.H *= 0.82; m.W *= 0.8; m.legLen *= 1.22; m.waist = 0.38; m.headW *= 0.85; }
      if (build === 'stocky') { m.H *= 1.18; m.W *= 1.3; m.legLen *= 0.85; m.headW *= 1.15; m.neckR *= 1.25; m.legR *= 1.25; }
      if (name === 'Bull Terrier') m.eggHead = 1;
      if (name === 'Chinese Crested') m.crest = 1;
      let diff = 2 + (sz === 5 ? 1 : 0) + (['l', 'd', 'o'].includes(fur) ? 1 : 0) + (fur === 'n' ? 1 : 0) + (snout === 's' ? 1 : 0) + (GUARD.test(name) ? 0.7 : 0) + (build === 'lean' && sz >= 3 ? 0.4 : 0);
      return finish({ id: 'dog_' + i, sp: 'dog', name, colors: colors.split(',').map(col), pattern, sizeM: [0.34, 0.5, 0.74, 0.96, 1.2][sz - 1], morph: m, diff, hairless: fur === 'n', aggr: GUARD.test(name) ? 0.15 : 0 });
    });
  }

  function buildOther(sp) {
    return OTHER[sp].map((row, i) => {
      const [name, colors, pattern, sizeMul, diff, o = {}] = row;
      const m = Object.assign({}, S[sp].morph, o.m || {});
      if (o.hairless) m.fur = 0;
      return finish({ id: sp + '_' + i, sp, name, colors: colors.split(',').map(col), pattern, sizeM: S[sp].size * sizeMul, morph: m, diff, sub: o.sub, diet: o.diet,
        hairless: !!o.hairless, eye: o.eye, antlers: o.antlers || 0, fangs: o.fangs || 0, venom: o.venom || 0, thick: o.thick || 1, rattle: o.rattle, tufts: o.tufts,
        tailTip: o.tailTip ? col(o.tailTip) : null, aggr: o.aggr || 0, note: o.note });
    });
  }

  const V = {};
  HP.DATA = {
    varieties(sp) {
      if (!V[sp]) V[sp] = sp === 'cat' ? buildCats() : sp === 'dog' ? buildDogs() : buildOther(sp);
      return V[sp];
    },
    variety(sp, id) { return this.varieties(sp).find((v) => v.id === id) || this.varieties(sp)[0]; },
    all() { return HP.SPECIES_ORDER.flatMap((s) => this.varieties(s)); },
    count() { return this.all().length; }
  };

  HP.NAMES = ['Mortimer', 'Grimsby', 'Hex', 'Morticia', 'Bones', 'Vex', 'Salem', 'Raven', 'Dread', 'Nyx', 'Banshee', 'Crypt', 'Ghoulie', 'Shade', 'Thorn',
    'Gloom', 'Wisp', 'Cinder', 'Igor', 'Phantom', 'Moth', 'Nightshade', 'Grub', 'Gnash', 'Fang', 'Skully', 'Hollow', 'Ichor', 'Malice', 'Omen', 'Pyre',
    'Rot', 'Sable', 'Spook', 'Tomb', 'Umbra', 'Wraith', 'Zombo', 'Grave', 'Lurk', 'Murk', 'Creep', 'Hush', 'Bleak', 'Ember', 'Soot', 'Rigor', 'Mortis',
    'Belfry', 'Coffin', 'Specter', 'Sorrow', 'Gargoyle', 'Hemlock', 'Mandrake', 'Wormwood', 'Bramble', 'Ghast', 'Lich', 'Revenant', 'Shroud', 'Vesper'];
})(window.HP);
