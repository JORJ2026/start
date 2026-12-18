/* KEPT — species definitions and variants for every animal type.
   Variant format: Name|pattern|colours|difficulty|flags (k=v;k=v) */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const U = K.util;

  const LABELS = { hunger: 'Fed', thirst: 'Water', hygiene: 'Clean', fun: 'Fun', energy: 'Rest', health: 'Health', bond: 'Bond' };
  const L = o => Object.assign({}, LABELS, o || {});

  D.species = [
    { id: 'cat', name: 'Cat', plural: 'Cats', plan: 'quad', habitat: 'free', diet: 'carnivore', price: 160, voice: 'meow', shine: '#9dff6a', labels: L(),
      decay: { hunger: 1, thirst: 1, hygiene: 0.6, fun: 1, energy: 0.8 }, blurb: 'Independent, watchful, sees things you cannot.' },
    { id: 'dog', name: 'Dog', plural: 'Dogs', plan: 'quad', habitat: 'free', diet: 'omnivore', price: 220, voice: 'bark', shine: '#7fd8ff', labels: L(),
      decay: { hunger: 1.1, thirst: 1.1, hygiene: 0.9, fun: 1.4, energy: 1 }, blurb: 'Loyal. Barks at the hallway. Always the hallway.' },
    { id: 'raccoon', name: 'Raccoon', plural: 'Raccoons', plan: 'quad', habitat: 'free', diet: 'omnivore', price: 400, voice: 'chitter', shine: '#e9ff7a', labels: L(),
      decay: { hunger: 1.3, thirst: 1.2, hygiene: 1.2, fun: 1.6, energy: 0.9 }, blurb: 'Clever hands. Opens every door you lock.' },
    { id: 'weasel', name: 'Weasel & Ferret', plural: 'Weasels', plan: 'quad', habitat: 'free', diet: 'carnivore', price: 260, voice: 'dook', shine: '#ff8a5a', labels: L(),
      decay: { hunger: 1.5, thirst: 1.2, hygiene: 1, fun: 1.6, energy: 1.2 }, blurb: 'Fast metabolism. Steals shiny things. Hides them in the walls.' },
    { id: 'possum', name: 'Possum', plural: 'Possums', plan: 'quad', habitat: 'free', diet: 'omnivore', price: 300, voice: 'hiss', shine: '#ffb36a', labels: L(),
      decay: { hunger: 1.1, thirst: 1, hygiene: 0.8, fun: 0.8, energy: 0.7 }, blurb: 'Plays dead. Sometimes too convincingly.' },
    { id: 'deer', name: 'Deer', plural: 'Deer', plan: 'quad', habitat: 'free', diet: 'herbivore', price: 900, voice: 'bleat', shine: '#f4f0c8', labels: L(),
      decay: { hunger: 1.2, thirst: 1.3, hygiene: 0.6, fun: 1, energy: 0.8 }, blurb: 'Skittish. Stands very still at the window at night.' },
    { id: 'bird', name: 'Bird', plural: 'Birds', plan: 'bird', habitat: 'aviary', diet: 'granivore', price: 120, voice: 'chirp', shine: '#ff5a3a', labels: L({ fun: 'Enrichment' }),
      decay: { hunger: 1.3, thirst: 1.3, hygiene: 1, fun: 1.5, energy: 0.9 }, blurb: 'Repeats what it hears. Some of it you never said.' },
    { id: 'squirrel', name: 'Squirrel', plural: 'Squirrels', plan: 'quad', habitat: 'free', diet: 'granivore', price: 220, voice: 'squeak', shine: '#ff6a4a', labels: L(),
      decay: { hunger: 1.6, thirst: 1.2, hygiene: 0.8, fun: 1.8, energy: 1.2 }, blurb: 'Hoards. You will find what it buried.' },
    { id: 'mouse', name: 'Mouse', plural: 'Mice', plan: 'quad', habitat: 'cage', diet: 'granivore', price: 25, voice: 'squeak', shine: '#ff3a3a', labels: L(),
      decay: { hunger: 1.5, thirst: 1.4, hygiene: 1, fun: 1.1, energy: 1 }, blurb: 'Tiny. Fragile. There are more in the walls.' },
    { id: 'rat', name: 'Rat', plural: 'Rats', plan: 'quad', habitat: 'cage', diet: 'omnivore', price: 40, voice: 'squeak', shine: '#ff3a3a', labels: L(),
      decay: { hunger: 1.2, thirst: 1.2, hygiene: 1, fun: 1.5, energy: 1 }, blurb: 'Social and brilliant. Gets lonely. Gets ideas.' },
    { id: 'fish', name: 'Fish', plural: 'Fish', plan: 'fish', habitat: 'tank', diet: 'aquatic', price: 30, voice: 'bubble', shine: '#000000',
      labels: L({ thirst: 'Oxygen', hygiene: 'Water Quality', energy: 'Rest', fun: 'Enrichment' }),
      decay: { hunger: 0.8, thirst: 0.6, hygiene: 1.1, fun: 0.5, energy: 0.4 }, blurb: 'Silent. The glass reflects the room. And who is in it.' },
    { id: 'hamster', name: 'Hamster', plural: 'Hamsters', plan: 'quad', habitat: 'cage', diet: 'granivore', price: 25, voice: 'squeak', shine: '#ff3a3a', labels: L(),
      decay: { hunger: 1.2, thirst: 1.2, hygiene: 0.9, fun: 1.2, energy: 1.1 }, blurb: 'Nocturnal. The wheel never stops.' },
    { id: 'snake', name: 'Snake', plural: 'Snakes', plan: 'snake', habitat: 'terrarium', diet: 'carnivore', price: 180, voice: 'hiss', shine: '#000000',
      labels: L({ thirst: 'Humidity', fun: 'Warmth', hygiene: 'Clean' }),
      decay: { hunger: 0.18, thirst: 0.8, hygiene: 0.4, fun: 0.9, energy: 0.3 }, blurb: 'Eats rarely. Sheds often. The sheds are getting larger.' },
    { id: 'chinchilla', name: 'Chinchilla', plural: 'Chinchillas', plan: 'quad', habitat: 'cage', diet: 'herbivore', price: 260, voice: 'squeak', shine: '#ff4a4a', labels: L(),
      decay: { hunger: 1, thirst: 1, hygiene: 1.3, fun: 1.2, energy: 1 }, blurb: 'Softest fur on earth. Must bathe in dust, never water.' }
  ];

  D.VARIANTS = {
    raccoon: [
      'Common Raccoon|raccoon|8a8580,1c1a19|3|',
      'Cinnamon Raccoon|raccoon|a87b55,3a2619|3|',
      'Blonde Raccoon|raccoon|c9b48a,6b5a40|4|',
      'Albino Raccoon|raccoon|f2efe8,d8cfc4|5|albino=1',
      'Crab-eating Raccoon|raccoon|7a6a58,1c1a19|4|short=1',
      'Cozumel Pygmy Raccoon|raccoon|9a8a70,1c1a19|5|scale=0.75'
    ],
    weasel: [
      'Domestic Ferret (Sable)|ferret|e8dcc4,3a2a20|3|kind=ferret',
      'Albino Ferret|solid|f4eee0,f4eee0|3|kind=ferret;albino=1',
      'Cinnamon Ferret|ferret|f0e2cc,8a5a3a|3|kind=ferret',
      'Black-footed Ferret|ferret|e2cfa8,1c1814|5|kind=ferret',
      'Least Weasel|weasel|8a5a34,f2ead8|4|kind=least',
      'Long-tailed Weasel|weasel|7a4e2c,f0dca8|4|kind=long',
      'Stoat (Summer Coat)|stoat|8a5a34,f2e6cc|4|kind=long',
      'Stoat (Ermine)|stoat|f6f4ee,f6f4ee|5|kind=long;ermine=1',
      'Siberian Weasel|weasel|c27a3a,e8c8a0|4|kind=long',
      'American Mink|solid|2a1a12,2a1a12|4|kind=mink',
      'Yellow-bellied Weasel|weasel|6a4a30,f2c860|4|kind=long'
    ],
    possum: [
      'Virginia Opossum|possum|b8b4ae,1c1a19|3|',
      'Leucistic Opossum|possum|f4f2ee,e8e2da|4|',
      'Dark-morph Opossum|possum|4a4644,141313|3|',
      'Common Brushtail Possum|brushtail|7e7872,1c1a19|3|brush=1',
      'Common Ringtail Possum|brushtail|7a5a44,f2ece2|4|brush=1;ringtail=1',
      'Sugar Glider|glider|9a9aa2,1c1a19|4|glider=1'
    ],
    deer: [
      'White-tailed Doe|deer|8a6440,f2ece2|4|',
      'White-tailed Buck|deer|7a5a3a,f2ece2|4|antlers=8',
      'White-tailed Fawn|fawn|a8703f,f2ece2|5|fawn=1',
      'Mule Deer Buck|deer|7e7262,f2ece2|4|antlers=8;mule=1',
      'Red Deer Stag|deer|7a4628,e8d8c0|5|antlers=12;big=1',
      'Fallow Deer|fawn|a8642f,f2ece2|4|antlers=6;palm=1',
      'Sika Deer|fawn|8a5a34,f2ece2|4|antlers=6',
      "Reeves's Muntjac|deer|9a5a2c,e8d8c0|4|small=1;antlers=2",
      'Chinese Water Deer|deer|9a7a58,e8d8c0|5|small=1;tusks=1',
      'Reindeer|deer|8a7e70,f2ece2|5|antlers=14;big=1;reindeer=1',
      'Piebald White-tailed|piebald|8a6440,f4f1ec|5|',
      'Albino White-tailed|solid|f4f1ec,f4f1ec|5|albino=1'
    ],
    bird: [
      'Budgerigar|budgie|7ed957,f2e64a|2|size=0.18;beak=hook',
      'Blue Budgerigar|budgie|6aa8e8,f2f2f2|2|size=0.18;beak=hook',
      'Cockatiel|cockatiel|9a9a96,f2d64a|2|size=0.3;beak=hook;crest=1;cheek=e8742a',
      'African Grey Parrot|grey|8a8c8e,c22a2a|5|size=0.33;beak=hook',
      'Blue-and-gold Macaw|macaw|2a7ad8,f2b82a|5|size=0.85;beak=hook;tail=long',
      'Scarlet Macaw|macaw|d8241c,2a5ad8|5|size=0.84;beak=hook;tail=long;wing=f2c82a',
      'Hyacinth Macaw|solid|2a3aa8,f2d82a|5|size=0.95;beak=hook;tail=long',
      'Sulphur-crested Cockatoo|solid|f6f6f2,f2e24a|5|size=0.48;beak=hook;crest=1',
      'Rose-breasted Galah|galah|e86a8a,c8c8cc|4|size=0.35;beak=hook;crest=1',
      'Peach-faced Lovebird|lovebird|5ac85a,e8745a|3|size=0.16;beak=hook',
      'Sun Conure|solid|f2a82a,e8542a|4|size=0.3;beak=hook;tail=long',
      'Green-cheeked Conure|conure|4a9a3a,a83a2a|3|size=0.25;beak=hook;tail=long',
      'Eclectus Parrot|solid|3ac83a,d8241c|4|size=0.4;beak=hook',
      'Rainbow Lorikeet|lorikeet|2aa83a,2a4ad8|4|size=0.28;beak=hook;tail=long',
      'Quaker Parrot|grey|6ac84a,b8bcbc|3|size=0.29;beak=hook;tail=long',
      'Canary|solid|f2e23a,f2e23a|2|size=0.12;beak=cone',
      'Zebra Finch|finch|8a8c8e,e8742a|2|size=0.1;beak=cone',
      'Java Sparrow|java|8a8e98,f2f2f2|2|size=0.15;beak=cone',
      'Diamond Dove|solid|a8acb4,c84a3a|2|size=0.2;beak=thin',
      'Racing Homer Pigeon|grey|7a7e8a,4a8a6a|2|size=0.33;beak=thin',
      'Common Raven|solid|0e0e12,1a1a2a|5|size=0.62;beak=crow;tail=long',
      'American Crow|solid|121216,1c1c28|4|size=0.45;beak=crow',
      'Eurasian Magpie|magpie|121216,f4f4f2|4|size=0.45;beak=crow;tail=long',
      'Barn Owl|owl|d8b888,f4efe4|5|size=0.35;beak=owl;owl=1'
    ],
    squirrel: [
      'Eastern Gray Squirrel|squirrel|8a8682,f0ece6|3|',
      'Eurasian Red Squirrel|squirrel|b5582a,f2e8dc|4|tufts=1',
      'American Red Squirrel|squirrel|9a5a34,f2ece2|3|',
      'Fox Squirrel|squirrel|a86a3a,d89a5a|3|big=1',
      'Black Squirrel|solid|1c1a19,1c1a19|3|',
      'Albino Gray Squirrel|solid|f4f2ee,f4f2ee|5|albino=1',
      'Southern Flying Squirrel|squirrel|9a8a7a,f4f0ea|4|small=1;glider=1',
      'Siberian Chipmunk|chipmunk|b88a5a,1c1a19|3|chip=1',
      'Eastern Chipmunk|chipmunk|a8703f,1c1a19|3|chip=1',
      'Black-tailed Prairie Dog|squirrel|b8986a,d8c4a0|3|prairie=1',
      'Thirteen-lined Ground Squirrel|chipmunk|9a7a54,f2e8d0|4|chip=1;lined=1'
    ],
    mouse: [
      'House Mouse|agouti|8a7a6a,c8bca8|2|',
      'Fancy Mouse (Agouti)|agouti|8a6a4a,d8c8a8|1|',
      'Fancy Mouse (Black)|solid|1c1a19,1c1a19|1|',
      'Pink-eyed White Mouse|solid|f6f4ee,f6f4ee|1|albino=1',
      'Broken-marked Mouse|piebald|f4f1ec,4a3a30|1|',
      'Siamese Mouse|point|e8dcc8,4a3a30|2|',
      'Himalayan Mouse|point|f4f1ec,3a2e28|2|albino=1',
      'Satin Champagne Mouse|solid|e8c8a0,e8c8a0|2|',
      'Long-haired Cream Mouse|solid|f2e2c4,f2e2c4|2|long=1',
      'Rex Mouse|solid|b8a8a0,b8a8a0|2|curl=1',
      'Brindle Mouse|brindle|b88a5a,4a3020|2|',
      'Deer Mouse|berkshire|9a6a44,f4f0ea|3|',
      'Spiny Mouse|agouti|a88a6a,e8dcc8|3|'
    ],
    rat: [
      'Fancy Rat (Agouti)|agouti|8a6a4a,d8c8a8|2|',
      'Black Hooded Rat|hooded|1c1a19,f4f2ee|2|',
      'Berkshire Rat|berkshire|5a4a40,f4f2ee|2|',
      'Dumbo Blue Rat|solid|7a8494,7a8494|2|dumbo=1',
      'Hairless Rat|solid|e8c4b8,e8c4b8|4|hairless=1',
      'Rex Rat|solid|b8a8a0,b8a8a0|2|curl=1',
      'Siamese Rat|point|e8dcc8,4a3a30|2|',
      'Himalayan Rat|point|f4f1ec,3a2e28|2|albino=1',
      'Husky Rat|roan|6a6e78,f4f2ee|3|',
      'Pink-eyed White Rat|solid|f6f4ee,f6f4ee|2|albino=1',
      'Mink Rat|solid|8a7a74,8a7a74|2|',
      'Brown Norway Rat|agouti|7a5a3e,b8a888|4|wild=1',
      'Black Roof Rat|solid|2a2624,2a2624|4|wild=1'
    ],
    fish: [
      'Common Goldfish|solid|f28a1a,f2c84a|2|shape=goldfish',
      'Fantail Goldfish|solid|f26a1a,f4f0e8|3|shape=fancy',
      'Black Moor|solid|141416,2a2a2e|3|shape=fancy;eyes=moor',
      'Veiltail Betta|solid|b8142a,2a2a8a|3|shape=betta',
      'Halfmoon Betta|gradient|2a4ad8,d82a4a|3|shape=betta',
      'Koi (Kohaku)|koi|f4f2ee,e8341a|4|shape=koi',
      'Koi (Showa)|koi|141414,e8341a|4|shape=koi;tri=1',
      'Freshwater Angelfish|stripes|e8e4d8,1c1a19|3|shape=angel',
      'Neon Tetra|neon|2ac8f2,e8241a|2|shape=tetra',
      'Guppy|gradient|8a9aa8,f26a2a|1|shape=guppy',
      'Discus|discus|d8742a,2a8ad8|5|shape=discus',
      'Oscar|oscar|3a3428,e8742a|4|shape=oscar',
      'Ocellaris Clownfish|clown|f2741a,f4f4f2|3|shape=clown',
      'Blue Tang|tang|2a5ad8,141416|4|shape=tang',
      'Green Spotted Puffer|spots|8ab83a,141416|5|shape=puffer',
      'Black Molly|solid|141416,141416|2|shape=tetra',
      'Sunset Platy|gradient|f2c83a,e8341a|1|shape=tetra',
      'Zebra Danio|stripesH|c8c8b8,2a3a8a|1|shape=tetra',
      'Cherry Barb|solid|c8242a,c8242a|2|shape=tetra',
      'Bristlenose Pleco|spots|4a4234,c8c0a8|3|shape=pleco',
      'Silver Arowana|solid|d8d8d4,b8c8d8|5|shape=arowana',
      'Electric Blue Ram|gradient|2a8ad8,f2c83a|4|shape=angelSmall',
      'Red Lionfish|stripes|f4ece2,b8241a|5|shape=lion'
    ],
    hamster: [
      'Syrian Hamster (Golden)|berkshire|c88a4a,f4ece0|2|',
      'Teddy Bear Hamster|berkshire|c89a6a,f4ece0|3|long=1',
      'Black Syrian Hamster|berkshire|1c1a19,f2eee8|2|',
      'Banded Syrian Hamster|banded|b8783a,f4f0ea|2|',
      'Winter White Dwarf|berkshire|8a8a8c,f4f2ee|2|dwarf=1;stripe=1',
      "Campbell's Dwarf|berkshire|9a8a74,f0e8dc|2|dwarf=1;stripe=1",
      'Roborovski Dwarf|berkshire|d8b48a,f6f4ee|3|dwarf=0.75',
      'Chinese Hamster|berkshire|8a7a6a,f0eae0|3|dwarf=1;slim=1;stripe=1',
      'European Hamster|euro|b8783a,1c1a19|5|big=1'
    ],
    snake: [
      'Ball Python|blotch|4a3020,c8a050|3|len=1.3;girth=1.3',
      'Banana Ball Python|blotch|e8c87a,f4ece0|3|len=1.3;girth=1.3',
      'Piebald Ball Python|pied|f4f2ee,6a4428|3|len=1.3;girth=1.3',
      'Albino Ball Python|blotch|f4ecd8,f2c83a|3|len=1.3;girth=1.3;albino=1',
      'Corn Snake|saddle|d8742a,b8241a|2|len=1.4;girth=0.7',
      'Snow Corn Snake|saddle|f4f0f0,f2c8c8|2|len=1.4;girth=0.7;albino=1',
      'California Kingsnake|band|141414,f4f0e4|2|len=1.2;girth=0.75',
      'Honduran Milk Snake|tri|c8241a,141414,f2c83a|3|len=1.5;girth=0.8',
      'Boa Constrictor|saddle|b8a888,6a3a2a|4|len=2.5;girth=1.8',
      'Western Hognose|blotch|a8946a,4a3a2a|3|len=0.7;girth=1;hog=1',
      'Common Garter Snake|stripe|2a3a2a,e8e04a|2|len=0.8;girth=0.6',
      'Jungle Carpet Python|blotch|141414,f2c83a|4|len=2;girth=1.1',
      'Green Tree Python|solid|2aa83a,f4f2e8|5|len=1.6;girth=1',
      'Rosy Boa|stripe|c8b8a8,b86a5a|2|len=0.9;girth=0.9',
      'Kenyan Sand Boa|blotch|e8a04a,3a2a1a|2|len=0.6;girth=1.1',
      'Black Rat Snake|solid|141414,f4f0e8|3|len=1.8;girth=0.8',
      'Albino Burmese Python|blotch|f4ecd8,f2c83a|5|len=3.5;girth=2.6;albino=1',
      'Gopher Snake|blotch|d8c08a,4a3a2a|3|len=1.6;girth=0.8',
      'Rough Green Snake|solid|7ac83a,e8f0a8|4|len=0.8;girth=0.4',
      'Blood Python|blotch|8a241a,d8a06a|4|len=1.6;girth=1.9',
      'Reticulated Python|retic|b8a06a,2a2420|5|len=4.5;girth=2.2'
    ],
    chinchilla: [
      'Standard Grey Chinchilla|chinchilla|8a929e,f4f2ee|4|',
      'Black Velvet Chinchilla|chinchilla|2a2c32,f4f2ee|4|',
      'White Wilson Chinchilla|solid|f4f2ee,e8e4de|4|',
      'Beige Chinchilla|chinchilla|d8c4a8,f4f0ea|4|',
      'Violet Chinchilla|chinchilla|9a92a8,f4f2f4|5|',
      'Ebony Chinchilla|solid|3a3638,3a3638|4|',
      'Sapphire Chinchilla|chinchilla|8a9ab0,f4f4f6|5|',
      'Mosaic Chinchilla|piebald|f4f2ee,7a828e|4|',
      'Pink White Chinchilla|solid|f6f0ee,e8d8d4|5|albino=1',
      'Brown Velvet Chinchilla|chinchilla|6a5040,f4ece2|4|'
    ]
  };

  const CAT_PAT = { S: 'solid', T: 'tabby', M: 'mackerel', P: 'spotted', R: 'rosette', A: 'ticked', C: 'point', CW: 'pointMitts', B: 'bicolor', TB: 'tabbyWhite', V: 'van', O: 'tortie', K: 'calico', X: 'smoke' };
  const DOG_PAT = { S: 'solid', B: 'bicolor', T: 'blacktan', M: 'merle', R: 'brindle', P: 'dalmatian', D: 'saddle', H: 'harlequin', X: 'sable', K: 'mask', PB: 'piebald' };
  const EYES = { g: '#c9a227', n: '#7fa43a', b: '#5aa3e6', c: '#c4702a', o: 'odd', h: '#9a7a3a', a: '#4ab3a8', x: '#a0882a' };

  function colors(str) { return String(str).split(',').map(s => '#' + s.trim()); }
  function flags(str) {
    const o = {};
    String(str || '').split(';').forEach(kv => { if (!kv) return; const p = kv.split('='); const v = p[1]; o[p[0]] = v === undefined ? 1 : isNaN(+v) ? v : +v; });
    return o;
  }
  function priceFor(sp, diff, name) {
    const h = (U.hash(name) % 1000) / 1000;
    return Math.round(sp.price * (0.7 + diff * 0.18 + h * 0.5) / 5) * 5;
  }

  D.breeds = {};
  D.speciesById = {};
  D.species.forEach(sp => { D.speciesById[sp.id] = sp; D.breeds[sp.id] = []; });

  D.CAT_RAW.slice(0, 100).forEach(line => {
    const f = line.split('|');
    const sp = D.speciesById.cat;
    D.breeds.cat.push({ id: 'cat_' + U.slug(f[0]), species: 'cat', name: f[0], coat: f[1], build: f[2], ears: f[3], tail: f[4],
      pattern: CAT_PAT[f[5]] || 'solid', colors: colors(f[6]), diff: +f[7], eye: EYES[f[8]] || EYES.x, price: priceFor(sp, +f[7], f[0]) });
  });
  D.DOG_RAW.slice(0, 100).forEach(line => {
    const f = line.split('|');
    const sp = D.speciesById.dog;
    D.breeds.dog.push({ id: 'dog_' + U.slug(f[0]), species: 'dog', name: f[0], size: f[1], coat: f[2], build: f[3], ears: f[4], tail: f[5],
      pattern: DOG_PAT[f[6]] || 'solid', colors: colors(f[7]), diff: +f[8], snout: f[9], price: priceFor(sp, +f[8], f[0]) });
  });
  Object.keys(D.VARIANTS).forEach(sid => {
    const sp = D.speciesById[sid];
    D.VARIANTS[sid].forEach(line => {
      const f = line.split('|');
      D.breeds[sid].push({ id: sid + '_' + U.slug(f[0]), species: sid, name: f[0], pattern: f[1], colors: colors(f[2]), diff: +f[3], flags: flags(f[4]), price: priceFor(sp, +f[3], f[0]) });
    });
  });

  D.breedById = {};
  Object.keys(D.breeds).forEach(sid => D.breeds[sid].forEach(b => { D.breedById[b.id] = b; }));

  D.totalBreeds = () => Object.keys(D.breeds).reduce((n, k) => n + D.breeds[k].length, 0);
})(window.K);
