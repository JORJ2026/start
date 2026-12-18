/* PetVerse 3D — pet store catalogue. effects use need keys: hunger thirst energy hygiene fun social health */
(function () {
  const ALL = ['cat','dog','raccoon','weasel','possum','deer','bird','fish','snake','squirrel','mouse','rat','hamster','chinchilla'];
  const MAMMALS = ALL.filter(s => !['bird','fish','snake'].includes(s));
  const RODENTS = ['mouse','rat','hamster','chinchilla','squirrel'];
  const I = [];
  const add = (cat, id, name, icon, price, species, effects, extra) => I.push(Object.assign({ cat, id, name, icon, price, species, effects, consumable: cat !== 'toy' && cat !== 'habitat' }, extra || {}));

  /* ---- Foods ---- */
  add('food','kibble','Premium Dog Kibble','🥣',12,['dog'],{hunger:45,health:2});
  add('food','dogcan','Wet Dog Food','🥫',8,['dog'],{hunger:40,thirst:8,fun:4});
  add('food','biscuit','Dog Biscuits','🦴',6,['dog'],{hunger:10,fun:12,social:4},{treat:true});
  add('food','catwet','Wet Cat Food (Pâté)','🥫',7,['cat'],{hunger:40,thirst:10,fun:4});
  add('food','catdry','Dry Cat Food','🥣',10,['cat'],{hunger:42,health:2});
  add('food','cattreat','Crunchy Cat Treats','🐟',5,['cat'],{hunger:8,fun:12,social:4},{treat:true});
  add('food','catnip','Catnip','🌿',6,['cat'],{fun:30,energy:-5},{treat:true});
  add('food','seeds','Bird Seed Mix','🌾',6,['bird','hamster','mouse','squirrel'],{hunger:35});
  add('food','pellets','Bird Pellets','🟤',9,['bird'],{hunger:40,health:3});
  add('food','millet','Millet Spray','🌾',4,['bird','hamster','mouse','rat'],{hunger:12,fun:12},{treat:true});
  add('food','flakes','Tropical Fish Flakes','🐠',5,['fish'],{hunger:40,hygiene:-4});
  add('food','bloodworm','Frozen Bloodworms','🪱',7,['fish'],{hunger:45,fun:8,hygiene:-6});
  add('food','frozenmouse','Frozen-Thawed Mouse','🐁',9,['snake'],{hunger:70,health:3});
  add('food','frozenrat','Frozen-Thawed Rat','🐀',15,['snake'],{hunger:95,health:3},{big:true});
  add('food','labblock','Rodent Lab Blocks','🧱',7,['mouse','rat','hamster'],{hunger:40,health:3});
  add('food','chinpellet','Chinchilla Pellets','🟢',10,['chinchilla'],{hunger:40,health:3});
  add('food','hay','Timothy Hay','🌾',8,['chinchilla','deer','hamster','rat','mouse'],{hunger:30,health:4});
  add('food','ferretfood','Ferret Kibble (high protein)','🍖',12,['weasel'],{hunger:45,health:2});
  add('food','omni','Wildlife Omnivore Diet','🍱',14,['raccoon','possum','squirrel'],{hunger:45,health:3});
  add('food','mealworm','Dried Mealworms','🪱',6,['bird','possum','hamster','squirrel','raccoon','weasel','mouse','rat','fish'],{hunger:15,fun:10},{treat:true});
  add('food','browse','Deer Browse Pellets','🍂',18,['deer'],{hunger:45,health:3});
  add('food','nutmix','Squirrel Nut & Seed Mix','🥜',9,['squirrel','raccoon','bird','hamster'],{hunger:30,fun:6});
  add('food','fruitmix','Fresh Fruit Medley','🍓',8,['raccoon','possum','bird','squirrel','deer','rat'],{hunger:18,thirst:10,fun:8});

  /* ---- Ingredients (cooking or feeding plain). eat: which species may eat it plain ---- */
  const ING = (id, name, icon, price, eat, toxic, note) => add('ingredient', id, name, icon, price, eat, { hunger: 8, fun: 3 }, { toxic: toxic || [], note: note || '' });
  ING('chicken','Chicken Breast','🍗',5,['dog','cat','weasel','raccoon','possum','rat']);
  ING('chickthigh','Chicken Thigh','🍗',4,['dog','cat','weasel','raccoon','possum']);
  ING('liver','Chicken Liver','🫀',3,['dog','cat','weasel'],[],'Rich in vitamin A — only small amounts.');
  ING('turkey','Ground Turkey (lean)','🥩',5,['dog','cat','weasel','raccoon']);
  ING('beef','Lean Ground Beef','🥩',6,['dog','cat','weasel','raccoon']);
  ING('salmon','Salmon Fillet','🐟',8,['dog','cat','raccoon'],[],'Always cook it fully; remove bones.');
  ING('shrimp','Shrimp','🦐',6,['fish','raccoon','cat','dog']);
  ING('egg','Eggs','🥚',3,['dog','cat','weasel','raccoon','possum','rat','mouse','hamster','bird','squirrel'],[],'Always cooked for pets.');
  ING('rice','White Rice','🍚',2,['dog','cat','rat','bird']);
  ING('brownrice','Brown Rice','🍚',2,['dog','rat','mouse','bird']);
  ING('barley','Pearl Barley','🌾',2,['dog','deer']);
  ING('oats','Rolled Oats','🥣',2,['dog','rat','mouse','hamster','bird','deer','chinchilla'],[],'Plain, unsweetened, small amounts.');
  ING('sweetpotato','Sweet Potato','🍠',2,['dog','raccoon','possum','rat','squirrel','bird','deer']);
  ING('pumpkin','Pumpkin Purée (plain)','🎃',3,['dog','cat','raccoon','possum','squirrel','bird','rat','deer']);
  ING('carrot','Carrots','🥕',1,['dog','rat','mouse','hamster','bird','squirrel','deer','raccoon','possum']);
  ING('greenbeans','Green Beans','🫛',2,['dog','rat','bird','possum','raccoon']);
  ING('peas','Peas','🫛',1,['dog','fish','bird','rat','hamster','raccoon'],[],'Shelled, blanched peas help fish digestion.');
  ING('broccoli','Broccoli','🥦',2,['dog','rat','mouse','hamster','bird','squirrel','possum']);
  ING('kale','Kale','🥬',2,['bird','rat','mouse','squirrel','deer','possum']);
  ING('spinach','Spinach','🥬',2,['fish','bird','rat'],[],'High oxalate — occasional only.');
  ING('pepper','Bell Pepper','🫑',2,['bird','rat','squirrel','raccoon']);
  ING('apple','Apple (no seeds)','🍎',2,['dog','bird','rat','mouse','hamster','squirrel','deer','raccoon','possum'],[],'Remove seeds & core.');
  ING('blueberry','Blueberries','🫐',3,['dog','bird','rat','mouse','hamster','squirrel','raccoon','possum']);
  ING('banana','Banana','🍌',2,['dog','bird','rat','raccoon','possum','squirrel']);
  ING('strawberry','Strawberries','🍓',3,['dog','bird','rat','raccoon','possum','squirrel']);
  ING('corn','Sweet Corn','🌽',2,['raccoon','bird','rat','squirrel'],[],'Never as a staple for deer.');
  ING('yogurt','Plain Yogurt','🥛',3,['dog','raccoon']);
  ING('pb','Peanut Butter (xylitol-free)','🥜',4,['dog','rat','squirrel','raccoon'],[],'Check the label — xylitol is deadly to dogs.');
  ING('fishoil','Fish Oil','💧',5,['dog','cat','weasel']);
  ING('milletseed','Millet Seed','🌾',2,['bird','hamster','mouse']);
  ING('walnut','Walnuts (unsalted)','🌰',4,['squirrel','raccoon','bird','rat']);
  ING('almond','Almonds (unsalted)','🌰',4,['squirrel','bird','rat']);
  ING('acorn','Acorns','🌰',2,['deer','squirrel','raccoon']);
  ING('rosehip','Dried Rose Hips','🌹',3,['chinchilla']);
  ING('chamomile','Dried Chamomile','🌼',3,['chinchilla','hamster','rat']);
  ING('gelatin','Unflavoured Gelatin','🧊',2,['fish']);
  ING('calcium','Calcium Powder','🧂',4,['possum','squirrel','bird','snake'],[],'Supplement, not a meal.');
  ING('taurine','Taurine Supplement','💊',6,['cat'],[],'Essential for cats on homemade diets.');
  ING('water','Filtered Water','💧',0,['fish','cat','dog']);
  /* hazards — sold because people buy them; dangerous to many pets */
  ING('grapes','Grapes','🍇',3,['bird','raccoon','possum'],['dog','cat','weasel'],'Can cause acute kidney failure in dogs (and likely cats).');
  ING('onion','Onion','🧅',1,[],['dog','cat','weasel','raccoon','bird','rat','mouse','hamster','chinchilla','squirrel','possum','deer'],'Damages red blood cells.');
  ING('garlic','Garlic','🧄',1,[],['dog','cat','weasel','bird','rat','mouse','hamster','chinchilla'],'Allium — toxic to many pets.');
  ING('chocolate','Chocolate Bar','🍫',3,[],ALL,'Theobromine — toxic to almost every pet.');
  ING('avocado','Avocado','🥑',3,['dog'],['bird','chinchilla','hamster','mouse','rat','squirrel','possum'],'Persin is deadly to birds & small mammals.');
  ING('chips','Salted Chips','🥔',2,[],['bird','hamster','mouse','rat','chinchilla','squirrel'],'Salt toxicity in small animals.');
  ING('xylitol','Sugar-free Gum (xylitol)','🍬',2,[],['dog','weasel'],'Xylitol crashes blood sugar & damages the liver.');

  /* ---- Toys (durable) ---- */
  add('toy','ball','Tennis Ball','🎾',8,['dog','raccoon'],{fun:25,energy:-8,social:6},{play:'fetch'});
  add('toy','rope','Chew Rope','🪢',9,['dog','weasel'],{fun:20,social:6});
  add('toy','wand','Feather Wand','🪶',8,['cat','weasel'],{fun:28,energy:-6,social:8},{play:'pounce'});
  add('toy','yarn','Yarn Ball','🧶',5,['cat'],{fun:20,energy:-4});
  add('toy','laser','Laser Pointer','🔴',12,['cat','dog'],{fun:24,energy:-10},{play:'chase'});
  add('toy','wheel','Silent Exercise Wheel','🎡',22,['hamster','mouse','rat','chinchilla'],{fun:25,energy:-8});
  add('toy','tunnel','Play Tunnel','🕳️',14,['weasel','rat','mouse','hamster','chinchilla','cat'],{fun:24});
  add('toy','swing','Bird Swing & Bells','🔔',10,['bird'],{fun:25,social:4});
  add('toy','puzzle','Puzzle Feeder','🧩',18,['dog','raccoon','rat','bird','possum','squirrel'],{fun:30,hunger:4});
  add('toy','climb','Climbing Log','🪵',20,['squirrel','possum','raccoon','chinchilla','rat'],{fun:24,energy:-6});
  add('toy','salt','Mineral Lick Block','🧂',16,['deer'],{fun:16,health:3});
  add('toy','driftwood','Driftwood & Plants','🌿',14,['fish','snake'],{fun:18,health:2});
  add('toy','mirror','Bird Mirror','🪞',6,['bird'],{fun:12,social:8});

  /* ---- Care (consumables) ---- */
  add('care','shampoo','Gentle Pet Shampoo','🧴',9,['dog','raccoon','weasel','possum','cat'],{hygiene:55,fun:-6},{uses:3});
  add('care','brush','Grooming Brush','🪮',12,['cat','dog','possum','deer','chinchilla'],{hygiene:20,social:12},{consumable:false});
  add('care','litter','Clumping Cat Litter','🧹',8,['cat'],{hygiene:60},{uses:4});
  add('care','dustbath','Chinchilla Dust Bath','🏜️',10,['chinchilla'],{hygiene:60,fun:10},{uses:4});
  add('care','bedding','Paper Bedding','🧺',7,['hamster','mouse','rat','chinchilla'],{hygiene:55},{uses:3});
  add('care','conditioner','Water Conditioner','🫧',8,['fish'],{hygiene:65,health:2},{uses:4});
  add('care','nailclip','Nail Clipper','✂️',10,['dog','cat','bird','rat','weasel'],{health:4,social:-3},{consumable:false});
  add('care','vitamins','Multivitamin','💊',10,ALL,{health:12},{});

  /* ---- Medicine (cure specific illnesses) ---- */
  add('medicine','flea','Flea & Tick Treatment','🐜',18,MAMMALS,{health:5},{cures:['fleas','mange']});
  add('medicine','dewormer','Dewormer','💊',15,ALL,{health:5},{cures:['worms','roundworm']});
  add('medicine','eardrops','Ear Mite Drops','💧',14,MAMMALS,{health:5},{cures:['earmites']});
  add('medicine','ich','Ich & Fungus Remedy','🧪',12,['fish'],{health:6},{cures:['ich','finrot']});
  add('medicine','firstaid','First Aid Kit','🩹',20,ALL,{health:20},{});
  add('medicine','charcoal','Activated Charcoal (vet-supplied)','⚫',25,ALL,{health:10},{cures:['toxicity']});

  /* ---- Habitat upgrades (permanent) ---- */
  add('habitat','bed','Orthopedic Pet Bed','🛏️',45,['cat','dog','raccoon','possum','weasel','deer'],{},{bonus:{energy:1.5},desc:'Sleep recovers energy 50% faster.'});
  add('habitat','cattree','Cat Tree Tower','🌲',60,['cat'],{},{bonus:{fun:.75},desc:'Cats lose fun 25% slower.'});
  add('habitat','doghouse','Insulated Dog House','🏠',80,['dog'],{},{bonus:{energy:1.3},desc:'Dogs rest better.'});
  add('habitat','filter','Canister Filter Upgrade','⚙️',70,['fish'],{},{bonus:{hygiene:.5},desc:'Tank water fouls 50% slower.'});
  add('habitat','heatlamp','Ceramic Heat Lamp','💡',35,['snake'],{},{desc:'Required! Snakes without heat slowly get sick.'});
  add('habitat','uvb','UVB Lighting','🔆',40,['bird','snake','squirrel','possum'],{},{bonus:{health:1},desc:'Prevents metabolic bone disease.'});
  add('habitat','aviary','Flight Aviary Netting','🕸️',90,['bird'],{},{bonus:{fun:.7},desc:'Birds lose fun 30% slower.'});
  add('habitat','cooling','Chinchilla Cooling Tile','🧊',25,['chinchilla'],{},{desc:'Prevents heatstroke on hot days.'});
  add('habitat','autofeeder','Smart Auto-Feeder','🤖',150,ALL,{},{desc:'Keeps every pet above 35 hunger automatically.'});

  PS.data.ITEMS = I;
  PS.data.ITEM = {};
  I.forEach(it => PS.data.ITEM[it.id] = it);
  PS.data.ALL_SPECIES = ALL;
  PS.data.STORE_TABS = [
    ['adopt','🐾 Adopt'],['food','🍖 Food'],['ingredient','🥕 Ingredients'],['toy','🎾 Toys'],['care','🧴 Care'],['medicine','💊 Medicine'],['habitat','🏡 Habitat']
  ];
})();
