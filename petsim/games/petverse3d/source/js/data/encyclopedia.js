/* PetVerse 3D — Release 1.0 encyclopedia: species profiles, breed origins, temperament and facts.
 * Educational summaries for a game; always consult a veterinarian or qualified keeper for real animal care. */
(function () {
  const D = PS.data;
  /* ---------------- species profiles ---------------- */
  D.SPECIES_INFO = {
    cat: { sci: 'Felis catus', overview: 'Cats were domesticated around 10,000 years ago in the Near East, where they hunted rodents in early farming villages. They are obligate carnivores and crepuscular — most active at dawn and dusk.', temperament: 'Independent but affectionate; communicate with body language, purring, slow blinks and over 20 vocalisations.', housing: 'Indoor or safe outdoor access, a clean litter tray (one per cat plus one), scratching posts, high perches and hiding spots.', enrichment: 'Wand toys, puzzle feeders, window perches, cardboard boxes and short daily play sessions that mimic hunting.', health: ['Dental disease', 'Kidney disease in older cats', 'Obesity and diabetes', 'Urinary blockages (especially males)'], fun: ['Cats spend 30–50% of their awake time grooming.', 'A purr vibrates at 25–150 Hz.', 'Cats cannot taste sweetness.'] },
    dog: { sci: 'Canis familiaris', overview: 'Dogs descend from ancient wolves and were the first domesticated animal, living alongside humans for at least 15,000 years. Breeds were developed for herding, hunting, guarding and companionship.', temperament: 'Social pack animals that thrive on routine, training and companionship.', housing: 'A safe home, a comfortable bed, secure yard or daily walks, and never long periods alone.', enrichment: 'Walks, fetch, sniffing games, training sessions, puzzle toys and chews.', health: ['Hip & elbow dysplasia (large breeds)', 'Breathing problems in flat-faced breeds', 'Dental disease', 'Obesity'], fun: ['A dog\'s nose has up to 300 million scent receptors.', 'Dogs can understand roughly 150+ words.', 'Nose prints are unique, like fingerprints.'] },
    bird: { sci: 'Order Psittaciformes, Passeriformes & others', overview: 'Pet birds include parrots, finches, canaries and pigeons. Parrots are highly intelligent and can live for decades — some macaws and cockatoos live 60–80 years.', temperament: 'Flock animals that need daily social interaction; many parrots bond strongly to one person.', housing: 'The largest cage possible plus daily supervised flight, natural-wood perches, UV light and no non-stick (PTFE) cookware fumes.', enrichment: 'Foraging toys, shreddable toys, training, music and talking.', health: ['Feather plucking (stress)', 'Psittacosis', 'Vitamin A deficiency on seed-only diets', 'Egg binding'], fun: ['African greys can learn hundreds of words.', 'Budgies can see ultraviolet light.', 'Parrots are zygodactyl: two toes forward, two back.'] },
    fish: { sci: 'Class Actinopterygii', overview: 'Aquarium fish range from tiny neon tetras to koi that live for decades. Water quality is everything: fish live in their own waste, so filtration and water changes keep them alive.', temperament: 'Species differ hugely — some school, some are territorial (bettas), some are peaceful community fish.', housing: 'A properly sized, cycled, filtered tank with a heater for tropical fish. Goldfish need far bigger tanks than bowls.', enrichment: 'Plants, hiding places, varied foods, tank-mates of compatible species.', health: ['Ich (white spot)', 'Fin rot', 'Swim bladder problems', 'Ammonia poisoning in uncycled tanks'], fun: ['Goldfish can live 20+ years.', 'Koi can live over 50 years.', 'Fish can learn to recognise their owners.'] },
    hamster: { sci: 'Subfamily Cricetinae', overview: 'Hamsters are nocturnal rodents from dry regions of Syria and Central Asia. Syrian hamsters are solitary and must live alone.', temperament: 'Curious but easily startled; grumpy if woken during the day.', housing: 'A large enclosure (at least 100 × 50 cm), deep bedding for burrowing, a solid wheel 28 cm+ for Syrians.', enrichment: 'Burrowing, sand baths, scatter feeding, tunnels and chew toys.', health: ['Wet tail', 'Overgrown teeth', 'Cheek pouch impaction', 'Diabetes in dwarf species'], fun: ['Cheek pouches stretch back to their shoulders.', 'They can run several km a night on a wheel.'] },
    mouse: { sci: 'Mus musculus', overview: 'Fancy mice were bred from wild house mice and come in many colours. They are social and inquisitive.', temperament: 'Active, social (females especially), quick and best observed more than handled.', housing: 'A well-ventilated tank or cage with deep bedding, climbing branches and nests.', enrichment: 'Wheels, tunnels, cardboard, scatter feeding, companions.', health: ['Respiratory infections', 'Tumours', 'Barbering (over-grooming)'], fun: ['Mice communicate with ultrasonic "songs".', 'They are excellent climbers and swimmers.'] },
    rat: { sci: 'Rattus norvegicus domestica', overview: 'Pet (fancy) rats are domesticated brown rats. They are clean, highly intelligent and form strong bonds with people.', temperament: 'Affectionate, playful and clever; must live in pairs or groups.', housing: 'A tall, multi-level cage, dust-free bedding and daily free-roam time.', enrichment: 'Training, puzzle feeders, hammocks, digging boxes and companions.', health: ['Mycoplasma respiratory disease', 'Mammary tumours', 'Bumblefoot'], fun: ['Rats "boggle" their eyes and brux (grind teeth) when happy.', 'They laugh when tickled — ultrasonically.'] },
    chinchilla: { sci: 'Chinchilla lanigera', overview: 'Chinchillas come from the cold, dry Andes. They have the densest fur of any land mammal — about 60 hairs per follicle.', temperament: 'Shy at first, playful, crepuscular; dislike being held tightly.', housing: 'A tall, wide cage with ledges, kept below ~25 °C. Dust baths several times a week — never water baths.', enrichment: 'Jumping ledges, safe wood chews, wheels designed for chinchillas, dust baths.', health: ['Heatstroke', 'Dental malocclusion', 'GI stasis', 'Fur slip & fungal infections when wet'], fun: ['They can jump nearly 2 m.', 'They "popcorn" (jump straight up) when happy.', 'They can live 15–20 years.'] },
    snake: { sci: 'Suborder Serpentes', overview: 'Pet snakes such as corn snakes and ball pythons are calm reptiles that need precise heat and humidity. They are ectotherms — they rely on their environment to control body temperature.', temperament: 'Generally calm; most tolerate gentle handling but do not seek affection.', housing: 'A secure, escape-proof vivarium with a warm side and cool side, hides on both sides, correct humidity, water bowl.', enrichment: 'Climbing branches, varied hides, substrate to burrow in, occasional supervised exploration.', health: ['Retained shed', 'Mouth rot', 'Mites', 'Respiratory infections when too cold'], fun: ['Snakes smell with their tongue and Jacobson\'s organ.', 'Ball pythons curl into a ball when nervous.'] },
    squirrel: { sci: 'Family Sciuridae', overview: 'Squirrels are wild rodents. Orphaned babies are raised by licensed wildlife rehabilitators and released — they are not suited to life as pets.', temperament: 'Hyperactive, agile, territorial as adults.', housing: 'Rehab enclosures with lots of climbing space; release back to the wild.', enrichment: 'Foraging, climbing, nut caching.', health: ['Metabolic bone disease on nut-heavy diets', 'Squirrel pox', 'Parasites'], fun: ['Squirrels bury thousands of nuts and forget many — planting trees.', 'Their front teeth never stop growing.'] },
    weasel: { sci: 'Mustela putorius furo (ferret) & wild Mustela spp.', overview: 'Ferrets were domesticated over 2,000 years ago, probably from the European polecat, for hunting rabbits. Wild weasels and stoats are protected wildlife.', temperament: 'Playful, mischievous, sleep up to 18 hours a day.', housing: 'Ferret-proofed rooms, a multi-level cage, hammocks and hours of daily play.', enrichment: 'Tunnels, dig boxes, balls, hide-and-seek.', health: ['Adrenal disease', 'Insulinoma', 'Swallowed foreign objects'], fun: ['Ferrets do a "weasel war dance" when excited.', 'They make a happy "dook" sound.'] },
    possum: { sci: 'Didelphis virginiana & Phalangeridae', overview: 'Opossums are North America\'s only marsupial; brushtail possums and sugar gliders are Australian marsupials. Wild species should go to rehabbers, not homes.', temperament: 'Shy, nocturnal; opossums "play dead" when very frightened.', housing: 'Licensed rehab enclosures; sugar gliders need huge cages and companions.', enrichment: 'Climbing, foraging, nest boxes.', health: ['Metabolic bone disease', 'Parasites', 'Trauma (road injuries)'], fun: ['Opossums eat thousands of ticks a season.', 'They have 50 teeth — more than any other North American mammal.'] },
    raccoon: { sci: 'Procyon lotor', overview: 'Raccoons are intelligent, dexterous wild mammals native to North America. Keeping one is illegal in many places, and they can carry rabies and roundworm.', temperament: 'Curious, mischievous, increasingly territorial as adults.', housing: 'Wildlife rehabilitation and release only.', enrichment: 'Puzzle feeders, water play ("washing" food).', health: ['Canine distemper', 'Baylisascaris roundworm', 'Rabies'], fun: ['Their front paws have extremely sensitive touch receptors.', 'They can remember solutions to tasks for up to 3 years.'] },
    deer: { sci: 'Family Cervidae', overview: 'Deer are wild ruminants. Fawns left alone are usually NOT abandoned — mothers hide them and return to nurse. Only licensed rehabbers or farms should keep deer.', temperament: 'Nervous, flighty; bucks can be dangerous during the rut.', housing: 'Large, tall-fenced pasture with browse and shelter — wildlife rehab or licensed farms.', enrichment: 'Varied browse, space to run.', health: ['Chronic wasting disease', 'Hemorrhagic disease', 'Rumen acidosis from corn/bread'], fun: ['Antlers are the fastest-growing bone tissue known.', 'Reindeer eyes change colour between summer and winter.'] },
    ape: { sci: 'Family Hominidae (great apes) & Hylobatidae (gibbons)', overview: 'Apes — chimpanzees, bonobos, gorillas, orangutans and gibbons — are our closest living relatives. All are endangered or threatened, and they should never be private pets: they need complex societies and become dangerous as adults.', temperament: 'Highly intelligent, emotional, social; adult chimps are many times stronger than a human.', housing: 'Accredited sanctuaries and zoos with large natural habitats and family groups.', enrichment: 'Tool-use puzzles, foraging, climbing structures, social companions.', health: ['Respiratory viruses caught from humans', 'Heart disease', 'Diabetes', 'Stress behaviours in captivity'], fun: ['Chimps share about 98–99% of our DNA.', 'Orangutans build a fresh sleeping nest every night.', 'Gibbons swing up to 15 m in a single leap.'] },
    monkey: { sci: 'Simians: New World (Platyrrhini) & Old World (Cercopithecidae)', overview: 'Monkeys range from tiny pygmy marmosets to large mandrills. New World monkeys (marmosets, tamarins, capuchins, squirrel monkeys) often have prehensile or long balancing tails. Primate pet trade harms wild populations and the animals themselves.', temperament: 'Intensely social; lonely monkeys develop serious stress behaviours.', housing: 'Sanctuaries and zoos with troops, climbing space and warmth.', enrichment: 'Foraging, gum feeders (marmosets), climbing, social grooming.', health: ['Metabolic bone disease (vitamin D3)', 'Diabetes', 'Zoonotic diseases (both directions)', 'Stress behaviours'], fun: ['Squirrel monkeys have one of the largest brain-to-body ratios of any primate.', 'Howler monkeys can be heard 5 km away.', 'Capuchins use stones as hammers to crack nuts.'] },
    rabbit: { sci: 'Oryctolagus cuniculus', overview: 'Domestic rabbits descend from the European wild rabbit. They are the third most-surrendered pet — they live 8–12 years and need much more space and care than many people expect.', temperament: 'Social, curious and expressive; prey animals that dislike being picked up.', housing: 'A large run or rabbit-proofed room (not a small hutch), a companion rabbit, hiding places and a litter tray.', enrichment: 'Digging boxes, tunnels, cardboard castles, foraging hay.', health: ['GI stasis', 'Dental overgrowth', 'Snuffles', 'Uterine cancer in unspayed females'], fun: ['Rabbits "binky" — jump and twist — when happy.', 'Their teeth grow 2–3 mm a week.', 'They can see nearly 360°.'] },
    guineapig: { sci: 'Cavia porcellus', overview: 'Guinea pigs were domesticated in the Andes over 3,000 years ago. Like humans, they cannot make their own vitamin C.', temperament: 'Gentle, chatty ("wheek!"), social — keep at least two.', housing: 'Spacious flat enclosure (C&C cages), soft bedding, hides, constant hay.', enrichment: 'Floor time, tunnels, hay piles, veggie hunts.', health: ['Scurvy', 'Dental malocclusion', 'Respiratory infections', 'Bumblefoot'], fun: ['They "popcorn" when happy.', 'They are not pigs and not from Guinea!'] },
    hedgehog: { sci: 'Atelerix albiventris (African pygmy hedgehog)', overview: 'Pet hedgehogs are African pygmy hedgehogs — insect-eating, nocturnal and solitary. Wild European hedgehogs are protected.', temperament: 'Shy; huff and pop when nervous, curl into a ball when scared.', housing: 'Large enclosure kept warm (22–26 °C) to avoid attempted hibernation, a solid wheel and a hide.', enrichment: 'Wheels, tunnels, dig boxes, foraging for insects.', health: ['Wobbly hedgehog syndrome', 'Quill mites', 'Obesity', 'Dental disease'], fun: ['A hedgehog has 5,000–7,000 quills.', '"Anointing": they spread frothy saliva on their spines after new smells.'] },
    tortoise: { sci: 'Order Testudines', overview: 'Tortoises are land-dwelling; turtles spend much of their time in water. Many species live longer than their owners, so adoption is a lifetime commitment.', temperament: 'Calm, curious, can learn routines and recognise keepers.', housing: 'A large tortoise table or outdoor pen with heat, UVB lighting and hides; aquatic turtles need large filtered tanks.', enrichment: 'Grazing, varied terrain, digging, sunlight.', health: ['Metabolic bone disease', 'Shell rot', 'Respiratory infections', 'Pyramiding from poor diet/humidity'], fun: ['A tortoise\'s shell is part of its skeleton — it cannot leave it.', 'Some giant tortoises have lived over 180 years.'] },
    lizard: { sci: 'Suborder Lacertilia', overview: 'Popular pet lizards include bearded dragons, leopard geckos and chameleons. All need correct heat gradients and most need UVB light to process calcium.', temperament: 'Varies: bearded dragons are famously tolerant; chameleons are stressed by handling.', housing: 'Properly sized vivarium with heat gradient, UVB, humidity control and hides.', enrichment: 'Hunting live insects, climbing, varied terrain.', health: ['Metabolic bone disease', 'Impaction', 'Respiratory infections', 'Stuck shed'], fun: ['Bearded dragons "wave" to show submission.', 'Leopard geckos store fat in their tails.', 'Chameleons change colour mostly for mood and temperature, not camouflage.'] },
    fox: { sci: 'Vulpes spp. & Urocyon', overview: 'Foxes are wild canids. Even "domesticated" foxes from the Russian fox experiment are rare; foxes dig, scent-mark strongly and are restricted pets in many places.', temperament: 'Curious, playful, shy, crepuscular.', housing: 'Large outdoor enclosures with dig-proof floors and dens — permits often required.', enrichment: 'Digging, foraging, toys, scent games.', health: ['Mange', 'Distemper', 'Parasites'], fun: ['Fennec foxes use their huge ears to shed heat.', 'Red foxes hear a watch ticking 40 m away.', 'Arctic foxes turn white in winter.'] },
    horse: { sci: 'Equus ferus caballus', overview: 'Horses were domesticated about 5,500 years ago on the Eurasian steppe. They are herd animals and trickle-feeders built to graze for most of the day.', temperament: 'Social prey animals — sensitive, observant and quick to flee.', housing: 'Pasture with shelter, companions, fresh water and fiber-based diet; daily care.', enrichment: 'Turnout with other horses, varied forage, training, treat balls.', health: ['Colic', 'Laminitis', 'Hoof problems', 'Dental hooks'], fun: ['Horses can sleep standing up thanks to a "stay apparatus".', 'Their eyes are the largest of any land mammal.'] },
    goat: { sci: 'Capra hircus', overview: 'Goats were among the first farm animals, domesticated about 10,000 years ago. They are browsers, preferring leaves and shrubs to grass.', temperament: 'Curious, clever, social and escape-prone.', housing: 'Secure fencing, shelter, climbing structures and at least one other goat.', enrichment: 'Climbing, hanging browse, puzzle feeders.', health: ['Bloat', 'Foot rot', 'Worms', 'Urinary stones in males'], fun: ['Goats have rectangular pupils for wide vision.', 'They have regional "accents" in their bleats.'] },
    sheep: { sci: 'Ovis aries', overview: 'Sheep were domesticated about 11,000 years ago. Wool breeds must be shorn every year — their fleece never stops growing.', temperament: 'Flock animals; calm when with companions, stressed when alone.', housing: 'Pasture, shelter, a flock of at least three.', enrichment: 'Grazing, companions, varied terrain.', health: ['Foot rot', 'Flystrike', 'Worms', 'Copper toxicity'], fun: ['Sheep can recognise up to 50 individual faces.', 'Merino wool can absorb 30% of its weight in water.'] },
    pig: { sci: 'Sus scrofa domesticus', overview: '"Mini" pigs are smaller farm pigs but often reach 45–90 kg. Pigs are among the smartest animals and are commonly surrendered when they grow larger than expected.', temperament: 'Smart, social, food-motivated; can be pushy without training.', housing: 'Outdoor space to root, shelter, mud or shade (pigs cannot sweat).', enrichment: 'Rooting boxes, training, puzzle feeders, companionship.', health: ['Obesity', 'Hoof overgrowth', 'Sunburn', 'Skin mange'], fun: ['Pigs can learn tricks faster than many dogs.', 'Mud protects them from sun and heat.'] },
    camelid: { sci: 'Vicugna pacos (alpaca) & Lama glama (llama)', overview: 'Alpacas and llamas were domesticated in the Andes thousands of years ago — alpacas for fleece, llamas as pack animals. Both are herd animals.', temperament: 'Gentle, curious, wary of strangers; spitting is mostly aimed at other camelids.', housing: 'Pasture with shelter and at least one companion of the same species.', enrichment: 'Grazing, herd life, dust-rolling spots.', health: ['Heat stress', 'Parasites', 'Overgrown toenails/teeth'], fun: ['Alpacas hum to communicate.', 'They use communal dung piles, making them easy to clean up after.'] },
    poultry: { sci: 'Gallus gallus domesticus & Anas platyrhynchos domesticus', overview: 'Chickens descend from the red junglefowl of Southeast Asia; most domestic ducks come from the mallard. Both are flock animals.', temperament: 'Chickens are curious with a strict pecking order; ducks are social and love water.', housing: 'A predator-proof coop and run; ducks need water deep enough to dunk their heads.', enrichment: 'Dust baths, scratching for food, perches, pools for ducks.', health: ['Mites & lice', 'Egg binding', 'Bumblefoot', 'Respiratory disease'], fun: ['Chickens can recognise over 100 faces.', 'Duck feathers are so waterproof that water never reaches their skin.'] }
  };

  /* ---------------- breed origins / temperament / facts ---------------- */
  const CAT = `Abyssinian|Ethiopia / developed in Britain|Active, curious, people-oriented|Its ticked coat has bands of colour on every hair.
American Bobtail|USA|Easygoing, playful, dog-like|The short bobbed tail is a natural mutation.
American Curl|USA (California, 1981)|Friendly, kitten-like|Ears curl backwards during the first weeks of life.
American Shorthair|USA|Calm, adaptable|Descends from working cats that hunted rodents on early ships.
American Wirehair|USA (New York, 1966)|Relaxed, affectionate|Its springy crimped coat came from one spontaneous mutation.
Balinese|USA|Talkative, affectionate|A long-haired Siamese named after graceful Balinese dancers.
Bengal|USA|Very energetic, loves water|Created by crossing domestic cats with the Asian leopard cat.
Birman|Myanmar / France|Gentle, quiet|The "Sacred Cat of Burma" always has white gloves on all four paws.
Bombay|USA|Affectionate, attention-loving|Bred to look like a miniature black panther.
British Shorthair|United Kingdom|Calm, loyal, undemanding|One of the oldest English breeds; the classic colour is "British Blue".
British Longhair|United Kingdom|Placid, affectionate|Semi-longhaired cousin of the British Shorthair.
Burmese|Myanmar / USA|People-focused, playful|Most modern Burmese descend from one cat, Wong Mau, brought to the US in 1930.
Burmilla|United Kingdom (1981)|Sweet, sociable|Started from an accidental Burmese × Chinchilla Persian mating.
California Spangled|USA (1980s)|Athletic, active|Bred to look wild to raise awareness of endangered wildcats.
Chantilly-Tiffany|North America|Gentle, chatty|A rare semi-longhair with a soft chirping voice.
Chartreux|France|Quiet, observant|A blue-grey cat linked to French monasteries; its face shape looks like a smile.
Chausie|USA|Bold, very active|Hybrid with the jungle cat — not for first-time owners.
Colorpoint Shorthair|USA / UK|Vocal, outgoing|Siamese type in non-traditional point colours like red and cream.
Cornish Rex|United Kingdom (1950)|Acrobatic, affectionate|Has only a soft undercoat, giving a wavy velvety feel.
Cymric|Canada / Isle of Man|Playful, loyal|The long-haired Manx.
Cyprus|Cyprus|Hardy, independent|May descend from cats brought to Cyprus 9,500 years ago.
Devon Rex|United Kingdom (1960)|Mischievous, people-oriented|Big ears and a pixie face — nicknamed the "poodle cat".
Donskoy|Russia (1987)|Very affectionate|A hairless breed that needs warmth and sun protection.
Dragon Li|China|Intelligent, independent|Also called the Chinese Li Hua; recognised in 2010.
Egyptian Mau|Egypt|Loyal, shy, fast|A naturally spotted breed that can sprint around 48 km/h.
European Shorthair|Scandinavia / Europe|Calm, robust|Developed from the hardy European farm cat.
Exotic Shorthair|USA|Gentle, laid-back|A "Persian in pyjamas"; flat faces can cause breathing problems.
German Rex|Germany (1951)|Active, affectionate|One of the earliest rex breeds, from a Berlin cat named Lämmchen.
Havana Brown|United Kingdom|Curious, affectionate|Named for its rich mahogany coat.
Highlander|USA|Confident, playful|A newer breed with curled ears and a short tail.
Himalayan|USA / UK|Calm, sweet|A colourpoint Persian that needs daily grooming.
Japanese Bobtail|Japan|Active, talkative|The maneki-neko "beckoning cat" figurines are modelled on it.
Javanese|North America|Vocal, intelligent|A long-haired Oriental-type colourpoint.
Khao Manee|Thailand|Playful, affectionate|"White gem" — pure white, often with odd-coloured eyes.
Korat|Thailand|Quiet, devoted|A traditional good-luck cat with a silver-tipped blue coat.
Kurilian Bobtail|Kuril Islands|Gentle, skilled hunter|A natural bobtail famous for catching fish.
LaPerm|USA (Oregon, 1982)|Affectionate, active|Its curly coat began with a kitten born bald.
Lykoi|USA (2010)|Playful, loyal|The "werewolf cat" with natural partial hairlessness.
Maine Coon|USA (Maine)|Gentle giant, sociable|One of the largest breeds, with tufted ears and snowshoe paws.
Manx|Isle of Man|Playful, loyal|The tailless gene can cause spinal problems ("Manx syndrome").
Minskin|USA (1998)|Friendly, outgoing|Short legs and fur only on the points — very rare.
Munchkin|USA|Curious, playful|Short legs from a mutation; some groups raise welfare concerns.
Nebelung|USA (1980s)|Shy, gentle|Name means "creature of the mist".
Norwegian Forest Cat|Norway|Calm, climber|A Viking-era cat with a water-resistant double coat.
Ocicat|USA (1964)|Social, dog-like|Looks wild but has no wild ancestry.
Oriental Shorthair|UK / USA|Vocal, curious|Comes in over 300 colour and pattern combinations.
Oriental Longhair|United Kingdom|Talkative, affectionate|The semi-longhaired Oriental.
Persian|Iran / UK|Quiet, docile|Needs daily grooming; flat faces can cause breathing and eye issues.
Peterbald|Russia (1994)|Affectionate, elegant|Coat ranges from fully bald to a short brush.
Pixie-bob|USA|Loyal, dog-like|Bobcat look; many have extra toes.
Ragamuffin|USA|Docile, cuddly|Heavy-boned relative of the Ragdoll.
Ragdoll|USA (1960s)|Relaxed, affectionate|Named for going limp when picked up.
Russian Blue|Russia|Reserved, loyal|Dense silvery-blue coat and green eyes.
Savannah|USA|Very active, jumper|Hybrid with the serval; early generations are restricted in some places.
Scottish Fold|Scotland|Sweet, adaptable|The fold gene causes painful joint disease; breeding is restricted in some countries.
Selkirk Rex|USA (1987)|Patient, loving|A curly "cat in sheep's clothing".
Serengeti|USA|Confident, active|Bengal × Oriental cross bred to resemble a serval.
Siamese|Thailand|Very vocal, social|Temperature-sensitive points: cooler body parts are darker.
Siberian|Russia|Playful, affectionate|Russia's national cat; may produce less Fel d 1 allergen.
Singapura|Singapore|Curious, people-oriented|One of the smallest breeds.
Snowshoe|USA|Sweet, vocal|Siamese points with white "snowshoe" feet.
Sokoke|Kenya|Active, social|A rare natural breed from the Arabuko-Sokoke forest.
Somali|North America|Active, mischievous|A long-haired Abyssinian with a fox-like tail.
Sphynx|Canada (1966)|Extroverted, warmth-seeking|Not hypoallergenic; needs regular baths for skin oils.
Thai|Thailand|Talkative, involved|The traditional "old-style" Siamese.
Tonkinese|Canada / USA|Social, playful|Siamese × Burmese with aqua eyes.
Toyger|USA|Laid-back, playful|Bred to look like a toy tiger to inspire tiger conservation.
Turkish Angora|Turkey|Elegant, energetic|Ancient breed preserved by the Ankara Zoo.
Turkish Van|Turkey (Lake Van)|Energetic, loves water|Nicknamed the "swimming cat".
Ukrainian Levkoy|Ukraine (2004)|Friendly, gentle|Hairless with folded ears.
York Chocolate|USA (New York)|Affectionate, curious|A rare breed from a New York farm.
Aegean|Greece|Social, keen fisher|Natural breed of the Cycladic islands, often found near harbours.
Arabian Mau|Arabian Peninsula|Loyal, active|Very short coat adapted to desert heat.
Asian Semi-longhair|United Kingdom|Gentle, playful|Also known as the Tiffanie.
Australian Mist|Australia (1976)|Placid, indoor-friendly|The first pedigree breed developed in Australia.
Bambino|USA|Playful|Hairless and short-legged; an experimental breed.
Brazilian Shorthair|Brazil|Social, active|The first Brazilian breed recognised internationally.
European Burmese|United Kingdom|People-focused|More foreign-type head than the American Burmese.
Ceylon Cat|Sri Lanka / Italy|Lively, affectionate|A rare ticked cat developed in Italy from Sri Lankan cats.
Cheetoh|USA|Gentle, large|Bengal × Ocicat — one of the biggest domestic breeds.
Domestic Shorthair Tabby|Worldwide|Varies|Not a breed — the world's most common cat, of mixed ancestry.
Domestic Longhair|Worldwide|Varies|A mixed-breed long-haired cat; needs regular brushing.
Elf Cat|USA|Social, curious|Hairless with curled ears.
Foldex|Canada|Sweet, sociable|Exotic Shorthair × Scottish Fold.
Kanaani|Israel|Active, independent|Bred to resemble the African wildcat.
Kinkalow|USA|Playful|Munchkin × American Curl.
Lambkin|USA|Gentle|Short legs with a curly Selkirk coat.
Mekong Bobtail|Russia / Southeast Asia|Devoted, dog-like|Colourpoint with a kinked bobtail.
Napoleon (Minuet)|USA|Sweet, gentle|Persian × Munchkin.
Neva Masquerade|Russia|Gentle, affectionate|The colourpoint Siberian.
Ojos Azules|USA (New Mexico)|Friendly|"Blue eyes" in Spanish — deep blue eyes in any colour.
Raas|Indonesia|Independent, shy|A rare cat from Raas Island.
Scottish Straight|Scotland|Calm|The straight-eared sibling of the Scottish Fold.
Sam Sawet|Thailand|Loyal|A rare solid-black Thai cat.
Skookum|USA|Playful|Short legs and a curly coat.
Suphalak|Thailand|Affectionate|A copper-red cat described in ancient Thai manuscripts.
Tennessee Rex|USA|Gentle|A satin-sheen curly coat.
Toybob|Russia|Playful|One of the smallest breeds, with a short kinked tail.
Ural Rex|Russia|Calm, affectionate|A wavy-coated rex from the Ural Mountains.
Tuxedo Domestic|Worldwide|Varies|"Tuxedo" is a black-and-white pattern, not a breed.`;
  const DOG = `Labrador Retriever|Canada / UK|Sporting|Friendly, outgoing, eager|Bred to retrieve fishing nets; a top guide and family dog.
Golden Retriever|Scotland|Sporting|Gentle, intelligent|Developed in the Scottish Highlands in the 1800s.
German Shepherd|Germany|Herding|Loyal, confident, trainable|Widely used as police, military and assistance dogs.
French Bulldog|France / England|Non-sporting|Playful, adaptable|Flat face makes them prone to breathing problems and overheating.
English Bulldog|England|Non-sporting|Docile, courageous|Their extreme shape causes many health problems.
Standard Poodle|Germany / France|Non-sporting|Highly intelligent, active|Originally a water retriever; the show clip protected joints in cold water.
Toy Poodle|France|Toy|Smart, lively|Low-shedding coat that needs regular clipping.
Beagle|England|Hound|Merry, curious|About 220 million scent receptors — used as airport detection dogs.
Rottweiler|Germany|Working|Confident, protective|Descended from Roman cattle-driving dogs.
German Shorthaired Pointer|Germany|Sporting|Energetic, versatile|A do-it-all hunting dog that needs lots of exercise.
Dachshund|Germany|Hound|Bold, stubborn|"Badger dog"; the long back is prone to disc disease.
Pembroke Welsh Corgi|Wales|Herding|Alert, affectionate|Herded cattle by nipping their heels.
Cardigan Welsh Corgi|Wales|Herding|Loyal, adaptable|The older corgi breed, with a long tail.
Australian Shepherd|USA|Herding|Energetic, smart|Despite the name, developed in the American West.
Yorkshire Terrier|England|Toy|Feisty, brave|Bred to catch rats in textile mills.
Boxer|Germany|Working|Playful, energetic|Stays puppy-like for years.
Great Dane|Germany|Working|Gentle giant|Among the tallest breeds, with a short lifespan.
Siberian Husky|Russia (Siberia)|Working|Friendly, independent|Bred by the Chukchi for sled pulling — expert escape artists.
Alaskan Malamute|USA (Alaska)|Working|Affectionate, powerful|Built to haul heavy loads, not for speed.
Cavalier King Charles Spaniel|England|Toy|Affectionate, gentle|Prone to mitral valve heart disease.
Doberman Pinscher|Germany|Working|Alert, loyal|Created by tax collector Louis Dobermann.
Miniature Schnauzer|Germany|Terrier|Friendly, alert|Originally a farm ratter.
Giant Schnauzer|Germany|Working|Powerful, protective|Once drove cattle in Bavaria.
Shih Tzu|Tibet / China|Toy|Affectionate, outgoing|"Little lion" bred for Chinese royalty.
Boston Terrier|USA|Non-sporting|Friendly, lively|The "American Gentleman" for its tuxedo markings.
Bernese Mountain Dog|Switzerland|Working|Calm, good-natured|Pulled carts for Swiss dairy farmers.
Pomeranian|Germany / Poland|Toy|Lively, bold|A miniature spitz descended from sled dogs.
Havanese|Cuba|Toy|Cheerful, affectionate|Cuba's national dog.
Shetland Sheepdog|Scotland|Herding|Bright, sensitive|Looks like a mini collie but is its own breed.
Brittany|France|Sporting|Energetic, eager|An agile bird-hunting dog.
English Springer Spaniel|England|Sporting|Friendly, energetic|Named for "springing" birds into the air.
American Cocker Spaniel|USA|Sporting|Gentle, happy|Long ears need cleaning to prevent infections.
Border Collie|Scotland / England|Herding|Workaholic, brilliant|Often ranked the most intelligent breed — needs a job.
Rough Collie|Scotland|Herding|Loyal, gentle|Made famous by "Lassie".
English Mastiff|England|Working|Dignified, good-natured|One of the heaviest breeds.
Chihuahua|Mexico|Toy|Bold, devoted|The smallest breed, named after a Mexican state.
Vizsla|Hungary|Sporting|Affectionate, energetic|Nicknamed the "Velcro dog".
Pug|China|Toy|Charming, mischievous|Prone to breathing and eye problems from the flat face.
Basset Hound|France|Hound|Laid-back, stubborn|Second only to the Bloodhound in scenting ability.
Belgian Malinois|Belgium|Herding|Intense, driven|A top police and military dog — too intense for most homes.
Maltese|Malta|Toy|Gentle, playful|A companion dog for over 2,000 years.
Weimaraner|Germany|Sporting|Energetic, loving|The "Grey Ghost".
Newfoundland|Canada|Working|Sweet, patient|A water-rescue dog with webbed feet.
Rhodesian Ridgeback|Southern Africa|Hound|Dignified, independent|A ridge of hair grows backwards along its spine.
Shiba Inu|Japan|Non-sporting|Alert, independent|Japan's smallest native spitz.
Akita|Japan|Working|Loyal, reserved|Hachikō, the famously loyal dog, was an Akita.
West Highland White Terrier|Scotland|Terrier|Confident, friendly|Bred white so hunters wouldn't mistake it for a fox.
Bichon Frise|Mediterranean / France|Non-sporting|Cheerful, gentle|A low-shedding coat that needs regular grooming.
Bloodhound|Belgium / France|Hound|Gentle, determined|Its tracking evidence has been accepted in court.
Saint Bernard|Switzerland|Working|Gentle, patient|Famous rescue dogs of the Great St Bernard Pass.
Bullmastiff|England|Working|Calm, protective|Bred to guard estates from poachers.
Whippet|England|Hound|Gentle, fast|Can reach about 56 km/h.
Greyhound|Middle East / UK|Hound|Gentle, couch potato|The fastest breed (~70 km/h) — but loves to nap.
Italian Greyhound|Italy|Toy|Sensitive, playful|A miniature sighthound that feels the cold.
Dalmatian|Croatia|Non-sporting|Energetic, outgoing|Born white; spots appear later. Prone to deafness.
Samoyed|Russia (Siberia)|Working|Friendly, gentle|The upturned "Sammy smile" stops drool from freezing.
Chow Chow|China|Non-sporting|Aloof, loyal|Has a blue-black tongue.
Shar-Pei|China|Non-sporting|Independent, calm|Wrinkles need cleaning to prevent skin infections.
Papillon|France / Belgium|Toy|Happy, alert|Named for its butterfly-shaped ears.
Jack Russell Terrier|England|Terrier|Energetic, fearless|A fox-hunting terrier with boundless energy.
Bull Terrier|England|Terrier|Playful, clownish|The distinctive egg-shaped head.
Staffordshire Bull Terrier|England|Terrier|Affectionate, brave|Known in the UK for loving children.
American Pit Bull Terrier|USA|Terrier|Confident, eager to please|Breed-specific laws restrict it in some places.
Airedale Terrier|England|Terrier|Clever, confident|The "King of Terriers" — the largest terrier.
Scottish Terrier|Scotland|Terrier|Independent, dignified|Famous as a Monopoly token.
Cairn Terrier|Scotland|Terrier|Alert, cheerful|Toto in "The Wizard of Oz" was a Cairn.
Australian Cattle Dog|Australia|Herding|Alert, tireless|Part dingo; puppies are born white.
Old English Sheepdog|England|Herding|Gentle, playful|The shaggy coat needs lots of grooming.
Great Pyrenees|France / Spain|Working|Calm, protective|A livestock guardian that works mostly at night.
Irish Setter|Ireland|Sporting|Outgoing, playful|Famous for its rich red coat.
Irish Wolfhound|Ireland|Hound|Gentle, dignified|The tallest dog breed.
Afghan Hound|Afghanistan|Hound|Aloof, dignified|The silky coat protected it in cold mountains.
Borzoi|Russia|Hound|Quiet, gentle|Bred by Russian aristocrats to course wolves.
Saluki|Middle East|Hound|Reserved, independent|One of the oldest known dog breeds.
Basenji|Central Africa|Hound|Independent, curious|The "barkless dog" — it yodels instead.
Lhasa Apso|Tibet|Non-sporting|Confident, aloof|Guarded Tibetan monasteries.
Pekingese|China|Toy|Dignified, stubborn|A royal dog of the Chinese imperial court.
Leonberger|Germany|Working|Gentle, friendly|Bred to resemble the lion on Leonberg's coat of arms.
Portuguese Water Dog|Portugal|Working|Athletic, affectionate|Herded fish into fishermen's nets.
Labradoodle|Australia|Designer cross|Friendly, energetic|Labrador × Poodle; coat type varies widely.
Goldendoodle|USA|Designer cross|Friendly, social|Golden Retriever × Poodle.
Cockapoo|USA|Designer cross|Cheerful, affectionate|Cocker Spaniel × Poodle.
Keeshond|Netherlands|Non-sporting|Friendly, lively|Distinctive "spectacle" markings around the eyes.
Norwegian Elkhound|Norway|Hound|Bold, friendly|An ancient Viking dog for hunting moose.
Alaskan Klee Kai|USA (Alaska)|Companion|Alert, reserved|A miniature husky-type developed in the 1970s.
Miniature Pinscher|Germany|Toy|Spirited, fearless|The "King of Toys" — not a mini Doberman.
Soft Coated Wheaten Terrier|Ireland|Terrier|Happy, friendly|Famous for its bouncy "Wheaten greetin'".
Bluetick Coonhound|USA|Hound|Friendly, vocal|Known for its loud bawling bay.
Treeing Walker Coonhound|USA|Hound|Smart, sociable|A fast hound that "trees" its quarry.
Catahoula Leopard Dog|USA (Louisiana)|Herding|Independent, protective|Louisiana's state dog, often with glass-blue eyes.
Anatolian Shepherd|Turkey|Working|Protective, independent|Used to protect livestock from cheetahs in Namibia.
Tibetan Mastiff|Tibet|Working|Independent, protective|A massive guardian with a mane-like coat.
Xoloitzcuintli|Mexico|Non-sporting|Calm, loyal|An ancient Aztec breed — hairless or coated.
Chinese Crested|China|Toy|Affectionate, lively|The hairless variety needs sun protection.
Komondor|Hungary|Working|Protective, independent|Its corded coat looks like dreadlocks.
Puli|Hungary|Herding|Agile, smart|A corded-coat sheep herder.
Dogue de Bordeaux|France|Working|Loyal, calm|The French Mastiff, with a huge head.
Cane Corso|Italy|Working|Protective, intelligent|Descended from Roman war dogs.
Nova Scotia Duck Tolling Retriever|Canada|Sporting|Energetic, smart|Lures ducks by playing along the shoreline.
Mixed Breed (Mutt)|Worldwide|Mixed|Varies|Mixed-breed dogs fill most shelters — adopt, don't shop!`;
  const OTHER = `Common Raccoon|The familiar North American raccoon with a black mask and ringed tail.
Cinnamon Phase Raccoon|A natural reddish-brown colour variation of the common raccoon.
Blonde Raccoon|A rare pale colour variation.
Albino Raccoon|Lacks pigment — pink eyes and poor eyesight make survival hard in the wild.
Crab-eating Raccoon|A South American relative that forages along coasts and mangroves.
Cozumel Pygmy Raccoon|A critically endangered dwarf raccoon found only on Cozumel Island, Mexico.
Domestic Ferret (Sable)|The classic ferret colouring: dark mask, legs and tail.
Albino Ferret|White fur and pink eyes; same care as any ferret.
Cinnamon Ferret|A warm reddish-brown ferret colour.
Long-tailed Weasel|The largest weasel of the Americas; some turn white in winter.
Stoat (Summer)|Also called the short-tailed weasel; always has a black tail tip.
Ermine (Winter Stoat)|A stoat in its white winter coat — the tail tip stays black.
Least Weasel|The smallest carnivore in the world, at around 25–50 g.
Virginia Opossum|North America's only marsupial; carries up to 13 joeys in its pouch.
Dark Phase Opossum|A darker natural colour form of the Virginia opossum.
Leucistic Opossum|Pale fur from reduced pigment, but with dark eyes (unlike albinos).
Common Brushtail Possum|An Australian marsupial that has adapted to city rooftops.
Sugar Glider|A tiny gliding marsupial that needs a colony and huge cage space.
Ringtail Possum|An Australian marsupial with a prehensile, white-tipped tail.
White-tailed Deer (Doe)|The most widespread deer in the Americas; flashes its white tail as an alarm.
White-tailed Deer (Buck)|Males grow and shed antlers every year.
White-tailed Fawn|Spots camouflage fawns; mothers leave them hidden for hours — don't "rescue" them unless injured.
Fallow Deer|Introduced across Europe by the Romans and Normans; keeps spots as adults.
Sika Deer|Native to East Asia; known for its high-pitched whistle.
Reindeer|Both males and females grow antlers; domesticated by Arctic peoples.
Reeves's Muntjac|A tiny "barking deer" from China with small tusks.
Axis Deer (Chital)|An Indian deer that keeps its spots for life.
Red Deer Stag|One of the largest deer; stags roar during the autumn rut.
Key Deer|An endangered dwarf white-tailed deer from the Florida Keys.
Budgerigar (Green)|The wild-type budgie colour from Australia's grasslands.
Budgerigar (Blue)|A colour mutation lacking yellow pigment.
Cockatiel (Grey)|A small Australian cockatoo; males whistle tunes.
Cockatiel (Lutino)|A yellow-white mutation; prone to a bald spot behind the crest.
Peach-faced Lovebird|Small, feisty African parrots that bond strongly.
African Grey Parrot|One of the best talkers; can live 40–60 years. Endangered in the wild.
Scarlet Macaw|A huge, loud rainforest parrot that can live 50+ years.
Blue-and-gold Macaw|Intelligent and loud; needs huge space and attention.
Sulphur-crested Cockatoo|Extremely affectionate and demanding; can live 60+ years.
Sun Conure|Brightly coloured and very loud; endangered in the wild.
Green-cheeked Conure|A playful, quieter conure — a popular first parrot.
Pacific Parrotlet|A tiny parrot with a big personality.
Canary|Males are prized for their song; domesticated since the 1600s.
Zebra Finch|Social Australian finches; best kept in pairs or groups.
Gouldian Finch|Stunningly colourful and delicate — needs warmth.
Rock Pigeon|Domesticated for over 5,000 years; excellent navigators.
American Robin|A wild songbird protected by law — orphans go to rehabbers.
Northern Cardinal|A protected wild songbird; males are bright red.
Blue Jay|A clever wild corvid relative that mimics hawk calls.
Rainbow Lorikeet|Nectar-eating parrots with brush-tipped tongues.
Common Goldfish|Domesticated in China over 1,000 years ago; needs a big filtered tank.
Fancy Fantail Goldfish|Double-tailed goldfish; slower swimmers than common goldfish.
Betta (Royal Blue)|Siamese fighting fish — males must live alone; need heat and a filter.
Betta (Red Veiltail)|Long-finned betta; fins tear easily in rough decor.
Fancy Guppy|Livebearers that breed prolifically.
Neon Tetra|A schooling fish — keep groups of 6+.
Freshwater Angelfish|Tall, graceful cichlids that may eat tiny tank-mates.
Clownfish|A saltwater reef fish that lives with sea anemones.
Koi (Kohaku)|White koi with red patterns; pond fish that can live 50+ years.
Koi (Showa)|Black koi with red and white markings.
Oscar|A large, intelligent cichlid that recognises its owner.
Discus|The "king of the aquarium"; needs very clean, warm, soft water.
Molly (Black)|A hardy livebearer that likes slightly brackish water.
Platy (Red Wag)|A peaceful, easy livebearer.
Blue Tang|A reef fish needing very large saltwater tanks.
Corydoras Catfish|Peaceful bottom-dwellers that live in groups.
Corn Snake|A docile North American constrictor — one of the best beginner snakes.
Ball Python|A calm African python that curls into a ball when nervous.
Banana Ball Python|A colour morph of the ball python.
California King Snake|Eats other snakes, including venomous ones, in the wild.
Honduran Milk Snake|A harmless mimic of venomous coral snakes.
Eastern Garter Snake|A small, active, harmless snake found across North America.
Western Hognose|Famous for dramatic bluffing and "playing dead".
Boa Constrictor|A large constrictor that can reach 3+ m — an experienced keeper's snake.
Rosy Boa|A small, gentle desert boa.
Green Tree Python|An arboreal python that coils on branches; better for viewing than handling.
Kenyan Sand Boa|A small burrowing boa.
Eastern Grey Squirrel|Native to eastern North America; introduced to the UK.
Red Squirrel|Native to Europe; declining where grey squirrels were introduced.
Fox Squirrel|The largest tree squirrel in North America.
Black Squirrel|A melanistic colour form of the grey or fox squirrel.
Albino Squirrel|A rare white form with pink eyes.
Southern Flying Squirrel|Glides on skin flaps between its legs; nocturnal.
Eastern Chipmunk|A ground squirrel that stores food in cheek pouches.
Abert's Squirrel|A tassel-eared squirrel of ponderosa pine forests.
Fancy Mouse (White)|An albino fancy mouse.
Fancy Mouse (Agouti)|The wild-type banded brown colour.
Fancy Mouse (Black)|A solid black fancy mouse.
Fancy Mouse (Pied)|White with coloured patches.
Fancy Mouse (Siamese)|Darker points like a Siamese cat.
Spiny Mouse|Can regrow skin and even regenerate tissue after injury.
Deer Mouse|A wild North American mouse — can carry hantavirus.
Fancy Rat (Hooded)|Coloured head and shoulders with a stripe down the back.
Dumbo Rat|Ears set low on the sides of the head.
Rex Rat|A curly-coated rat with curly whiskers.
Hairless Rat|Needs extra warmth and gentle bedding.
Siamese Rat|Darker points that deepen with age.
Black Berkshire Rat|Black body with a white belly.
Agouti Rat|The wild-type brown ticked colour.
Blue Rat|A soft blue-grey colour variety.
Syrian Hamster (Golden)|The original pet hamster; must live alone.
Teddy Bear Hamster|A long-haired Syrian hamster.
Black Bear Hamster|A black Syrian hamster.
Winter White Dwarf|Can turn white in winter in the wild.
Roborovski Dwarf|The smallest and fastest hamster.
Campbell's Dwarf|A sociable dwarf hamster from Central Asia.
Chinese Hamster|A slender hamster with a longer tail.
Standard Grey Chinchilla|The natural colour of wild chinchillas.
White Mosaic Chinchilla|White with grey patches.
Beige Chinchilla|A pale beige colour mutation.
Black Velvet Chinchilla|Dark grey-black back with a white belly.
Ebony Chinchilla|Solid dark colouring including the belly.
Violet Chinchilla|A soft lavender-grey mutation.
Sapphire Chinchilla|A rare bluish-grey mutation.
Chimpanzee|Endangered West & Central African ape; uses tools and has complex politics.
Bonobo|Endangered Congo ape known for peaceful, female-led societies.
Western Lowland Gorilla|Critically endangered; adult males are "silverbacks".
Mountain Gorilla|Critically endangered — around 1,000 live in the Virunga mountains and Bwindi.
Bornean Orangutan|Critically endangered ape of Borneo; mostly solitary.
Sumatran Orangutan|Critically endangered; uses tools to extract seeds and insects.
Lar Gibbon|A small ape that sings loud duets with its mate.
Siamang|The largest gibbon, with a throat sac for booming calls.
White-cheeked Gibbon|Critically endangered; males are black with white cheeks, females golden.
Common Squirrel Monkey|Lives in troops of up to 100 in South American forests.
Black-capped Squirrel Monkey|Amazonian squirrel monkey with a dark cap.
Common Marmoset|A tiny Brazilian monkey that feeds on tree gum.
Pygmy Marmoset|The smallest monkey in the world — about 100 g.
Cotton-top Tamarin|Critically endangered in Colombia; famous white crest.
Golden Lion Tamarin|A conservation success story from Brazil's Atlantic forest.
Emperor Tamarin|Named for its long white "emperor" moustache.
White-faced Capuchin|A clever Central American monkey that uses tools.
Tufted Capuchin|Uses stones as hammers to crack nuts.
Black Spider Monkey|Uses its prehensile tail like a fifth hand.
Black Howler Monkey|One of the loudest land animals.
Rhesus Macaque|Adaptable Asian monkey; can carry herpes B virus, which is dangerous to people.
Japanese Macaque (Snow Monkey)|The most northern-living non-human primate; bathes in hot springs.
Vervet Monkey|Has different alarm calls for leopards, eagles and snakes.
Night (Owl) Monkey|The only truly nocturnal monkey, with huge eyes.
Mandrill|The world's largest monkey; males have red and blue faces.
Holland Lop|A small lop-eared rabbit; one of the most popular breeds.
Netherland Dwarf|One of the smallest breeds; can be skittish.
Mini Rex|Plush velvet-like fur.
Flemish Giant|One of the largest rabbit breeds — can weigh over 7 kg.
Lionhead|A woolly mane around the head that needs grooming.
Dutch|The classic white band and blaze; a very old breed.
English Angora|Wool can be harvested; needs daily grooming to prevent wool block.
Californian|White with dark points, bred originally for meat and fur.
New Zealand White|A large white rabbit, despite the name developed in the USA.
Mini Lop|A compact lop with a calm temperament.
Harlequin|A rare checkerboard pattern of two colours.
English Spot|A butterfly nose marking and spots along the sides.
Rex|Short plush fur without long guard hairs.
American Guinea Pig|The classic smooth short coat.
Abyssinian Guinea Pig|Coat grows in swirls called rosettes.
Peruvian Guinea Pig|Very long hair that can reach the floor — daily grooming.
Teddy Guinea Pig|A dense, kinked coat that stands up.
Skinny Pig|Mostly hairless; needs warmth and extra food.
Silkie (Sheltie) Guinea Pig|Long, silky hair swept back from the face.
Texel Guinea Pig|Long curly coat that tangles easily.
Himalayan Guinea Pig|Points that darken in cooler temperatures.
African Pygmy (Salt & Pepper)|The classic pet hedgehog colouring.
Albino Hedgehog|White quills and pink eyes.
Cinnicot Hedgehog|A cinnamon-coloured variety.
Chocolate Hedgehog|Dark brown quills.
Russian Tortoise|A small, hardy tortoise that hibernates in the wild.
Hermann's Tortoise|A Mediterranean tortoise with bold black-and-yellow shell.
Sulcata Tortoise|The third-largest tortoise in the world — reaches 50–100 kg!
Leopard Tortoise|Spotted shell; a large African grazer.
Eastern Box Turtle|Can close its shell completely with a hinged plastron.
Red-eared Slider|An aquatic turtle — invasive in many countries when released.
Bearded Dragon|A friendly Australian lizard that puffs its spiky beard.
Leopard Gecko|Nocturnal, docile and easy to keep; can drop its tail.
Crested Gecko|Thought extinct until rediscovered in 1994 in New Caledonia.
Green Iguana|Grows 1.5–2 m long; needs huge, hot, humid enclosures.
Veiled Chameleon|A casque-headed chameleon from Yemen.
Panther Chameleon|A vividly coloured chameleon from Madagascar.
Blue-tongued Skink|Flashes its blue tongue to scare predators.
Uromastyx|A desert-dwelling, mostly vegetarian lizard with a spiky tail.
Red Fox|The most widespread wild carnivore on Earth.
Arctic Fox|Changes from brown to white coat for winter.
Fennec Fox|The smallest fox, with the largest ears relative to body size.
Silver Fox|A melanistic red fox; famous from the Russian domestication experiment.
Marble Fox|A colour-phase red fox bred in fur farms.
Gray Fox|The only canid that regularly climbs trees.
Arabian|One of the oldest horse breeds, prized for endurance.
Thoroughbred|The racing breed — many retire young and need new careers.
Clydesdale|A Scottish draft horse with feathered feet.
Shetland Pony|Small but very strong for its size; hardy island pony.
Appaloosa|Bred by the Nez Perce people; known for spotted coats.
American Paint Horse|Stock-horse build with bold pinto patterns.
Friesian|A black Dutch horse with a flowing mane and feathered legs.
Palomino Quarter Horse|Golden coat with a white mane; quarter horses excel at short sprints.
Miniature Horse|Under 86–97 cm tall; sometimes trained as guide animals.
Nigerian Dwarf Goat|A small dairy goat with rich milk.
Pygmy Goat|A compact goat originally from West Africa.
Nubian Goat|Long floppy ears and a Roman nose; very vocal.
Alpine Goat|A hardy dairy goat from the French Alps.
Boer Goat|A South African meat breed with a red head and white body.
Angora Goat|Produces mohair; needs shearing twice a year.
Suffolk Sheep|Black face and legs; a common meat breed.
Merino Sheep|Fine wool; famous Spanish breed.
Jacob Sheep|Spotted and often has four (or more) horns.
Babydoll Southdown|A small, smiling-faced sheep popular for weeding vineyards.
Juliana Pig|A small spotted "painted miniature" pig.
Kunekune|A grazing pig from New Zealand with wattles under its chin.
Vietnamese Pot-bellied Pig|The original "mini" pig — still 45–70 kg.
Göttingen Minipig|Bred in Germany; one of the smallest pig breeds.
Mangalica (Woolly Pig)|A Hungarian pig with a curly woolly coat.
Huacaya Alpaca|Fluffy, crimped fleece — about 90% of alpacas.
Suri Alpaca|Long, silky dreadlock-like fleece; rarer.
Llama|Larger than alpacas; used as pack and guard animals.
Silkie Chicken|Fur-like feathers, black skin and five toes; very docile.
Rhode Island Red|A hardy, productive brown-egg layer.
Barred Plymouth Rock|A calm American heritage breed.
Polish Chicken|Famous for its pom-pom crest that can block its vision.
Buff Orpington|A gentle, fluffy, family-friendly breed.
Pekin Duck|The classic white farm duck descended from the mallard.
Mallard Duck|The wild ancestor of most domestic ducks.
Call Duck|A tiny, very loud duck once used to lure wild ducks.`;
  D.BREED_INFO = {};
  CAT.split('\n').forEach(l => { const [n, o, t, f] = l.split('|'); D.BREED_INFO[n] = { origin: o, temperament: t, fact: f }; });
  DOG.split('\n').forEach(l => { const [n, o, g, t, f] = l.split('|'); D.BREED_INFO[n] = { origin: o, group: g, temperament: t, fact: f }; });
  OTHER.split('\n').forEach(l => { const i = l.indexOf('|'); D.BREED_INFO[l.slice(0, i)] = { fact: l.slice(i + 1) }; });

  /* derived descriptors */
  D.breedProfile = function (b) {
    const sp = b.species, S = D.SPECIES[sp], info = D.BREED_INFO[b.name] || {};
    const coatMap = { '0': 'Hairless', '1': 'Short', '2': 'Medium / semi-long', '3': 'Long', r: 'Rex (curly)', w: 'Wire', c: 'Curly / non-shedding', d: 'Thick double coat' };
    let size = '';
    if (sp === 'dog') size = b.size < .45 ? 'Toy' : b.size < .7 ? 'Small' : b.size < 1.0 ? 'Medium' : b.size < 1.25 ? 'Large' : 'Giant';
    else if (sp === 'cat') size = b.size < .85 ? 'Small' : b.size < 1.15 ? 'Medium' : 'Large';
    else if (['bird', 'fish', 'snake', 'poultry'].includes(sp)) size = `About ${Math.round(Math.min(sp === 'snake' ? 9 : 2, b.size) * 100)} cm long`;
    else size = b.size < .8 ? 'Smaller than average for the species' : b.size > 1.2 ? 'Larger than average for the species' : 'Average for the species';
    const coat = (sp === 'cat' || sp === 'dog') ? coatMap[b.fur] : b.hairless ? 'Hairless' : b.long ? 'Long' : b.wool ? 'Wool / fleece' : b.rex ? 'Rex (plush)' : null;
    const groom = (sp === 'cat' || sp === 'dog') ? ({ '0': 'Weekly baths, sun protection', '1': 'Weekly brushing', '2': 'Brush 2–3× a week', '3': 'Daily brushing', r: 'Gentle weekly care', w: 'Hand-stripping or clipping', c: 'Professional clipping every 6–8 weeks', d: 'Heavy seasonal shedding — brush often' }[b.fur]) : null;
    return { info, size, coat, groom, life: (D.FACTS[sp] || [])[0], native: (D.FACTS[sp] || [])[1], S };
  };
})();
