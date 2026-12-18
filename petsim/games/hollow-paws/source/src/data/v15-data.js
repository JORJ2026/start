/* Hollow Paws Release 1 — big catalogues: 20 attributes, 500 toys, 500 beds, 500 costumes. All generated deterministically. */
(function (HP) {
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------------- 20 ATTRIBUTES ---------------- */
  // each 0–100 per pet; 50 is average. lo/hi describe the ends; fx explains what it does in the simulation.
  HP.ATTRS = [
    { id: 'curiosity', name: 'Curiosity', icon: '🔍', lo: 'incurious', hi: 'inquisitive', fx: 'Wanders farther, digs up coins, notices new toys sooner.' },
    { id: 'boldness', name: 'Boldness', icon: '🦁', lo: 'timid', hi: 'bold', fx: 'Shrugs off scares and vet visits; less illness stress.' },
    { id: 'affection', name: 'Affection', icon: '💞', lo: 'aloof', hi: 'cuddly', fx: 'Gains bond faster and trots over to you when idle.' },
    { id: 'playfulness', name: 'Playfulness', icon: '🎾', lo: 'serious', hi: 'playful', fx: 'Bigger mood gain from play and faster chasing.' },
    { id: 'laziness', name: 'Laziness', icon: '🛋️', lo: 'driven', hi: 'lazy', fx: 'Loses energy slower, but idles and naps more.' },
    { id: 'appetite', name: 'Appetite', icon: '🍖', lo: 'dainty', hi: 'ravenous', fx: 'Gets hungry faster; large meals are more satisfying.' },
    { id: 'cleanliness', name: 'Cleanliness', icon: '🧼', lo: 'messy', hi: 'fastidious', fx: 'Stays clean longer; messy pets need more grooming.' },
    { id: 'intelligence', name: 'Intelligence', icon: '🧠', lo: 'simple', hi: 'brilliant', fx: 'Learns tricks quickly and earns extra quest rewards.' },
    { id: 'loyalty', name: 'Loyalty', icon: '🤝', lo: 'fickle', hi: 'devoted', fx: 'Bond decays slower and it sticks close on walks.' },
    { id: 'sociability', name: 'Sociability', icon: '👥', lo: 'loner', hi: 'social', fx: 'Happier with company; sulks when it is the only pet.' },
    { id: 'vocal', name: 'Vocal', icon: '📣', lo: 'silent', hi: 'chatty', fx: 'Calls out more often. Loud pets alert you to trouble.' },
    { id: 'fearfulness', name: 'Fearfulness', icon: '😨', lo: 'unflappable', hi: 'skittish', fx: 'Scares and storms hit its mood harder.' },
    { id: 'aggression', name: 'Aggression', icon: '🦷', lo: 'gentle', hi: 'vicious', fx: 'More likely to growl and bite when handled.' },
    { id: 'patience', name: 'Patience', icon: '⏳', lo: 'restless', hi: 'patient', fx: 'Tolerates grooming and petting longer before snapping.' },
    { id: 'energy', name: 'Energy', icon: '⚡', lo: 'sluggish', hi: 'hyper', fx: 'Moves faster and recovers faster, but burns stamina.' },
    { id: 'mischief', name: 'Mischief', icon: '😈', lo: 'well-behaved', hi: 'troublemaker', fx: 'May swipe snacks, shred things, or leave you surprise gifts.' },
    { id: 'jealousy', name: 'Jealousy', icon: '💚', lo: 'secure', hi: 'jealous', fx: 'Sulks when you fuss over other pets.' },
    { id: 'stubbornness', name: 'Stubbornness', icon: '🪨', lo: 'agreeable', hi: 'headstrong', fx: 'Fussier eater and slower to obey.' },
    { id: 'nocturnal', name: 'Nocturnal', icon: '🌙', lo: 'day-lover', hi: 'night-owl', fx: 'Happier and livelier at night, grumpy by day.' },
    { id: 'greed', name: 'Greed', icon: '💰', lo: 'generous', hi: 'greedy', fx: 'Treats are extra delightful; it hoards and begs.' }
  ];
  HP.ATTR = {}; HP.ATTRS.forEach((a) => { HP.ATTR[a.id] = a; });

  /* ---------------- shared species groups ---------------- */
  const G = {
    cat: ['cat', 'weasel', 'fox'], dog: ['dog', 'wolf', 'hyena'], rodent: ['mouse', 'rat', 'hamster', 'chinchilla', 'squirrel', 'hedgehog'],
    primate: ['chimp', 'ape', 'monkey', 'sqmonkey', 'lemur'], bird: ['bird', 'owl', 'bat'], wild: ['raccoon', 'possum', 'skunk', 'bear', 'deer', 'fox', 'weasel'],
    scaly: ['snake', 'tarantula', 'scorpion'], fish: ['fish']
  };
  HP.TOY_GROUPS = G;

  /* ---------------- 500 TOYS ---------------- */
  const T = [
    ['cat', 'Feather Wand', '🪶'], ['cat', 'Plush Mouse', '🐭'], ['cat', 'Catnip Kicker', '🌿'], ['cat', 'Crinkle Ball', '🔮'], ['cat', 'Pounce Tunnel', '🕳️'], ['cat', 'Scratch Post', '🪵'], ['cat', 'Bell Ball', '🔔'], ['cat', 'String Chase', '🧵'], ['cat', 'Fish-on-a-Stick', '🎣'], ['cat', 'Cardboard Fort', '📦'],
    ['dog', 'Gnaw Bone', '🦴'], ['dog', 'Tug Rope', '🪢'], ['dog', 'Fetch Ball', '🎾'], ['dog', 'Squeaker', '🐤'], ['dog', 'Frisbee', '🥏'], ['dog', 'Treat Puzzle Kong', '🧸'], ['dog', 'Plush Beast', '🧸'], ['dog', 'Fetch Stick', '🌳'], ['dog', 'Chew Ring', '⭕'], ['dog', 'Snuffle Mat', '🧶'],
    ['rodent', 'Wheel', '🎡'], ['rodent', 'Gnaw Block', '🧱'], ['rodent', 'Tube Tunnel', '🚇'], ['rodent', 'Seesaw', '⚖️'], ['rodent', 'Climbing Ladder', '🪜'], ['rodent', 'Nest Ball', '🪺'], ['rodent', 'Hay Cube', '🌾'], ['rodent', 'Maze', '🧩'], ['rodent', 'Swing', '🛝'], ['rodent', 'Treat Ball', '🥎'],
    ['primate', 'Rope Swing', '🪢'], ['primate', 'Puzzle Box', '🎁'], ['primate', 'Mirror', '🪞'], ['primate', 'Climbing Net', '🕸️'], ['primate', 'Tire Swing', '🛞'], ['primate', 'Shape Sorter', '🔷'], ['primate', 'Banana Puzzle', '🍌'], ['primate', 'Hammock Toy', '🛏️'], ['primate', 'Bubble Wand', '🫧'], ['primate', 'Drum', '🥁'],
    ['bird', 'Bell Toy', '🔔'], ['bird', 'Perch Swing', '🪵'], ['bird', 'Foraging Tray', '🍽️'], ['bird', 'Beak Chew', '🪶'], ['bird', 'Rope Ladder', '🪜'], ['bird', 'Shred Toy', '📄'], ['bird', 'Puzzle Cup', '🥤'], ['bird', 'Ring Toss', '💍'], ['bird', 'Hanging Mirror', '🪞'], ['bird', 'Cuttlebone', '🦴'],
    ['wild', 'Log Puzzle', '🪵'], ['wild', 'Treat Ball', '🥎'], ['wild', 'Digging Box', '🧰'], ['wild', 'Splash Basin', '🛁'], ['wild', 'Rolling Barrel', '🛢️'], ['wild', 'Honey Pot Puzzle', '🍯'], ['wild', 'Hanging Fruit', '🍎'], ['wild', 'Crawl Tunnel', '🕳️'], ['wild', 'Climbing Log', '🌲'], ['wild', 'Scent Trail', '👃'],
    ['scaly', 'Climbing Branch', '🌿'], ['scaly', 'Hide Log', '🪵'], ['scaly', 'Cork Bark', '🟫'], ['scaly', 'Rock Cave', '🪨'], ['scaly', 'Sensory Vines', '🌱'], ['scaly', 'Hammock', '🕸️'], ['scaly', 'Basking Rock', '☀️'], ['scaly', 'Puzzle Feeder', '🧩'], ['scaly', 'Moss Ball', '🟢'], ['scaly', 'Tunnel Tube', '🚇'],
    ['fish', 'Floating Ball', '🔴'], ['fish', 'Plastic Plant', '🌿'], ['fish', 'Bubble Wand', '🫧'], ['fish', 'Castle', '🏰'], ['fish', 'Tube Tunnel', '🚇'], ['fish', 'Treasure Chest', '🪙'], ['fish', 'Sinking Log', '🪵'], ['fish', 'Bubbler', '🫧'], ['fish', 'Skull Decor', '💀'], ['fish', 'Mirror Bubble', '🪞']
  ];
  const TH = [ // theme: name prefix, mood mult, price mult, desc suffix
    ['Plain', 1.0, 1.0, 'A simple, honest toy.'], ['Cursed', 1.15, 1.4, 'It twitches when nobody is looking.'], ['Haunted', 1.25, 1.8, 'Whispers faintly at night.'],
    ['Gilded', 1.35, 2.4, 'Gold leaf on every surface.'], ['Spectral', 1.5, 3.1, 'Half-translucent; passes through walls.'], ['Bloodstained', 1.65, 3.9, 'Smells alarmingly delicious.']
  ];
  const mk = (n, o) => { HP.ITEMS['toy_' + n] = Object.assign({ cat: 'toy', reuse: true, gen: 1 }, o); };
  let n = 0;
  T.forEach(([g, nm, ic]) => TH.forEach(([th, mm, pm, ds]) => {
    n++; const fits = G[g].slice();
    mk(n, { name: `${th} ${nm}`, icon: ic, price: Math.round((8 + (n % 7) * 2.5) * pm), m: Math.round((14 + (n % 5) * 2) * mm), e: -(6 + (n % 4) * 2), b: 1 + Math.floor(mm * 2), fits, grp: g, tier: TH.indexOf(TH.find((x) => x[0] === th)), desc: `${ds} For ${g === 'wild' ? 'wild things' : g === 'scaly' ? 'scaled and many-legged pets' : g + 's'}.` });
  }));
  // 14 laser pointers (cats love them; dogs and weasels chase them too)
  const LAS = [['Classic Red', '#ff2a2a', 'dot'], ['Emerald', '#2aff6a', 'dot'], ['Violet', '#b04aff', 'dot'], ['Spiral', '#ff2a2a', 'spiral'], ['Figure Eight', '#2affd0', 'eight'], ['Twin Dots', '#ff4a8a', 'twin'], ['Wiggler', '#ffb02a', 'wiggle'], ['Star Burst', '#ffe84a', 'star'], ['Ghost Light', '#9ae8ff', 'wiggle'], ['Blood Moon', '#a00018', 'spiral'], ['Rainbow', '#ff66cc', 'twin'], ['Skitter', '#66ff33', 'skitter'], ['Mouse-Run', '#ffffff', 'skitter'], ['Hellfire', '#ff5a00', 'eight']];
  LAS.forEach(([nm, col, pat], i) => { n++; mk(n, { name: `${nm} Laser Pointer`, icon: '🔴', laser: true, color: col, pattern: pat, price: 14 + i * 4, m: 22 + i, e: -10, b: 3, fits: ['cat', 'dog', 'weasel', 'fox', 'wolf'], grp: 'laser', tier: i < 4 ? 0 : i < 9 ? 2 : 4, desc: `A ${pat} pattern of light. Cats go wild. Always finish with a real treat: a dot that can never be caught is frustrating.` }); });
  // legacy 'laser' stays and is flagged
  if (HP.ITEMS.laser) { HP.ITEMS.laser.laser = true; HP.ITEMS.laser.color = '#ff2a2a'; HP.ITEMS.laser.pattern = 'dot'; HP.ITEMS.laser.fits = ['cat', 'dog', 'weasel', 'fox', 'wolf']; }
  // 6 legendary toys to reach exactly 500 generated
  [['Everything-Ball', '🌌'], ['The Sleepless Squeaker', '🐤'], ['Orb of Endless Chase', '🔮'], ['Moonlit Mobile', '🌙'], ['Phantom Feather', '🪶'], ['Heart of the Hollow', '🫀']].forEach(([nm, ic], i) => { n++; mk(n, { name: nm, icon: ic, price: 120 + i * 20, m: 48, e: -12, b: 6, fits: '*', grp: 'legend', tier: 5, desc: 'Loved by every creature in the manor.' }); });
  HP.TOY_COUNT = n;

  /* ---------------- 500 BEDS ---------------- */
  const BT = [ // id, name, icon, comfort, mood, warm, heal, base price, builder
    ['cushion', 'Cushion', '🛋️', 1.15, 2, 0, 0, 18, 'cushion'], ['basket', 'Wicker Basket', '🧺', 1.2, 3, 0, 0, 22, 'basket'], ['hammock', 'Hammock', '🪢', 1.25, 4, 0, 0, 30, 'hammock'], ['cave', 'Cave Den', '⛺', 1.3, 6, 1, 0, 34, 'cave'],
    ['tent', 'Teepee', '🏕️', 1.28, 5, 1, 0, 32, 'tent'], ['coffin', 'Coffin Bed', '⚰️', 1.35, 8, 0, 1, 44, 'coffin'], ['nest', 'Nest', '🪹', 1.22, 4, 1, 0, 26, 'nest'], ['box', 'Box Bed', '📦', 1.1, 3, 0, 0, 12, 'box'],
    ['pod', 'Sleep Pod', '🥚', 1.4, 7, 1, 1, 52, 'pod'], ['throne', 'Throne', '👑', 1.3, 12, 0, 0, 60, 'throne'], ['crib', 'Crib', '🛏️', 1.28, 5, 1, 0, 36, 'crib'], ['canopy', 'Canopy Bed', '🎪', 1.45, 9, 0, 1, 66, 'canopy'],
    ['tub', 'Tub Bed', '🛁', 1.18, 4, 0, 0, 24, 'basket'], ['log', 'Hollow Log', '🪵', 1.25, 5, 0, 0, 28, 'log'], ['boat', 'Little Boat', '⛵', 1.2, 7, 0, 0, 38, 'boat'], ['hearth', 'Hearth Rug', '🔥', 1.32, 6, 2, 0, 40, 'cushion'],
    ['tower', 'Sleep Tower', '🗼', 1.35, 8, 0, 0, 58, 'tower'], ['igloo', 'Igloo', '🧊', 1.3, 5, 0, 0, 34, 'cave'], ['mat', 'Heated Mat', '♨️', 1.3, 3, 3, 0, 36, 'cushion'], ['waterbed', 'Waterbed', '💧', 1.38, 6, 1, 0, 48, 'cushion'],
    ['bunk', 'Bunk', '🛌', 1.3, 4, 0, 0, 42, 'crib'], ['sofa', 'Tiny Sofa', '🛋️', 1.25, 8, 0, 0, 46, 'throne'], ['stump', 'Tree Stump', '🌳', 1.2, 4, 0, 0, 26, 'log'], ['web', 'Web Hammock', '🕸️', 1.28, 6, 0, 0, 30, 'hammock'], ['cradle', 'Cradle', '🍼', 1.34, 7, 1, 1, 50, 'crib']
  ];
  const BM = [ // material, c1, c2, comfort add, price mult, glow
    ['Velvet', '#5a0a1c', '#2a0610', 0.06, 1.3, 0], ['Moth-Eaten', '#6a5a48', '#3a2e24', -0.04, 0.5, 0], ['Bone', '#e5dcc6', '#a89c84', 0.02, 1.0, 0], ['Raven-Feather', '#14121a', '#2c2a38', 0.07, 1.4, 0], ['Moss', '#35502a', '#1e3016', 0.04, 0.8, 0],
    ['Silk', '#c9b7d8', '#8a7aa0', 0.1, 1.8, 0], ['Iron', '#3a3a42', '#1a1a20', -0.02, 1.1, 0], ['Obsidian', '#0c0a10', '#241c30', 0.03, 1.7, 0], ['Frost', '#bfe4f2', '#7ab0cc', 0.05, 1.4, 1], ['Ember', '#a02a08', '#ff7a1a', 0.05, 1.5, 1],
    ['Spectral', '#7fe3ff', '#2a6a88', 0.12, 2.6, 1], ['Cobweb', '#d8d8d8', '#7a7a80', 0.0, 0.7, 0], ['Crimson', '#9a0f24', '#4a0610', 0.06, 1.3, 0], ['Amber', '#d29a2a', '#8a5a10', 0.05, 1.5, 0], ['Jade', '#2a8a5a', '#104a30', 0.06, 1.7, 0],
    ['Tarnished Silver', '#9a9aa4', '#52525c', 0.06, 2.0, 0], ['Ivory', '#f2ead6', '#bfb598', 0.08, 1.9, 0], ['Starlit', '#1a1a4a', '#aab4ff', 0.12, 2.8, 1], ['Leather', '#6a3a1a', '#3a1e0a', 0.03, 1.0, 0], ['Thistle', '#8a5a9a', '#4a2a5a', 0.04, 1.1, 0]
  ];
  HP.BEDS = [];
  BT.forEach(([tid, tn, ic, cf, md, wm, hl, bp, bld]) => BM.forEach(([mn, c1, c2, ca, pm, gl], mi) => {
    const id = `bed_${tid}_${mi}`; HP.BEDS.push({ id, name: `${mn} ${tn}`, icon: ic, type: tid, mat: mn, builder: bld, c1, c2, glow: gl, comfort: +(cf + ca).toFixed(2), mood: md + (gl ? 2 : 0), warm: wm, heal: hl, price: Math.round(bp * pm), tier: pm < 1 ? 0 : pm < 1.5 ? 1 : pm < 2 ? 2 : 3 });
  }));
  HP.BED_TYPES = BT.map((x) => ({ id: x[0], name: x[1], icon: x[2] })); HP.BED_MATS = BM.map((x) => x[0]);
  HP.BED = {}; HP.BEDS.forEach((b) => { HP.BED[b.id] = b; });

  /* ---------------- 500 COSTUMES ---------------- */
  HP.SLOTS = { head: ['🎩', 'Hats'], hair: ['🎀', 'Bows & hair'], face: ['🕶️', 'Face'], neck: ['🧣', 'Neckwear'], body: ['🧥', 'Outfits'], back: ['🦋', 'Capes & wings'], rear: ['🎗️', 'Tail'] };
  const CS = [ // id, name, slot, icon
    ['tophat', 'Top Hat', 'head', '🎩'], ['witchhat', 'Witch Hat', 'head', '🧙'], ['partyhat', 'Party Hat', 'head', '🥳'], ['beanie', 'Beanie', 'head', '🧢'], ['crown', 'Crown', 'head', '👑'], ['tiara', 'Tiara', 'head', '💎'], ['horns', 'Devil Horns', 'head', '😈'], ['bunnyears', 'Bunny Ears', 'head', '🐰'], ['catears', 'Cat Ears', 'head', '🐱'], ['antlers', 'Antlers', 'head', '🦌'], ['helmet', 'Helmet', 'head', '⛑️'], ['sombrero', 'Sombrero', 'head', '👒'],
    ['headbow', 'Head Bow', 'hair', '🎀'], ['flowercrown', 'Flower Crown', 'hair', '🌸'], ['ribbon', 'Ribbon', 'hair', '🎗️'], ['headband', 'Headband', 'hair', '➰'], ['mohawk', 'Mohawk', 'hair', '🦔'], ['halo', 'Halo', 'hair', '😇'],
    ['sunglasses', 'Sunglasses', 'face', '🕶️'], ['monocle', 'Monocle', 'face', '🧐'], ['eyepatch', 'Eyepatch', 'face', '🏴‍☠️'], ['mask', 'Masquerade Mask', 'face', '🎭'], ['mustache', 'Mustache', 'face', '👨'], ['fangs', 'Vampire Fangs', 'face', '🧛'],
    ['bowtie', 'Bow Tie', 'neck', '🎀'], ['scarf', 'Scarf', 'neck', '🧣'], ['bandana', 'Bandana', 'neck', '🧣'], ['bellcollar', 'Bell Collar', 'neck', '🔔'], ['pearls', 'Pearl Necklace', 'neck', '📿'], ['ruff', 'Frilled Ruff', 'neck', '🪭'], ['spikecollar', 'Spiked Collar', 'neck', '⛓️'], ['medal', 'Medal', 'neck', '🏅'],
    ['vest', 'Vest', 'body', '🦺'], ['sweater', 'Sweater', 'body', '🧶'], ['armor', 'Armor', 'body', '🛡️'], ['tutu', 'Tutu', 'body', '🩰'], ['harness', 'Harness', 'body', '🪢'], ['bandolier', 'Bandolier', 'body', '🎯'], ['blanket', 'Saddle Blanket', 'body', '🟥'], ['tuxedo', 'Tuxedo', 'body', '🤵'],
    ['cape', 'Cape', 'back', '🦸'], ['angelwings', 'Angel Wings', 'back', '🪽'], ['batwings', 'Bat Wings', 'back', '🦇'], ['backpack', 'Backpack', 'back', '🎒'], ['jetpack', 'Jetpack', 'back', '🚀'], ['shell', 'Turtle Shell', 'back', '🐢'], ['butterfly', 'Butterfly Wings', 'back', '🦋'],
    ['tailbow', 'Tail Bow', 'rear', '🎀'], ['tailbell', 'Tail Bell', 'rear', '🔔'], ['tailflame', 'Tail Flame', 'rear', '🔥']
  ];
  const CP = [ // palette name, c1, c2, rarity (0 common .. 4 legendary), glow
    ['Midnight', '#14121c', '#4a3a6a', 0, 0], ['Crimson', '#9a0f24', '#3a0610', 0, 0], ['Bone', '#e5dcc6', '#8a7e66', 0, 0], ['Mossy', '#3a5a2a', '#1e3016', 1, 0], ['Royal', '#3a2a8a', '#d8b040', 1, 0],
    ['Ember', '#e0501a', '#ffb02a', 2, 1], ['Frostbite', '#cfeaf8', '#5a98c0', 2, 1], ['Gilded', '#d8b040', '#6a4a10', 3, 0], ['Spectral', '#8aeaff', '#2a6a88', 3, 1], ['Eclipse', '#a020ff', '#ff2a8a', 4, 1]
  ];
  HP.COSTUMES = []; HP.COSTUME = {};
  CS.forEach(([sid, sn, slot, ic], si) => CP.forEach(([pn, c1, c2, rar, gl], pi) => {
    const base = { head: 24, hair: 16, face: 18, neck: 14, body: 30, back: 38, rear: 12 }[slot];
    const c = { id: `cos_${sid}_${pi}`, shape: sid, name: `${pn} ${sn}`, slot, icon: ic, c1, c2, rarity: rar, glow: gl, price: Math.round(base * (1 + rar * 0.9)), style: 2 + rar * 3 + (si % 3) };
    HP.COSTUMES.push(c); HP.COSTUME[c.id] = c;
  }));
  HP.RARITY = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
  HP.COSTUME_SHAPES = CS.map((x) => ({ id: x[0], name: x[1], slot: x[2] }));
  HP.COSTUME_PALETTES = CP.map((x) => x[0]);
})(window.HP);
