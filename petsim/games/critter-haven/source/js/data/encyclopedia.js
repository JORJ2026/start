/* Animal encyclopedia: species profiles + per-breed facts (origin · adult weight · lifespan · fact).
   Figures are typical ranges for healthy adults and are meant as general education. */
(function (PS) {
  'use strict';
  const SPECIES_INFO = {
    cat: { sci: 'Felis catus', family: 'Felidae', origin: 'Domesticated ~10,000 years ago in the Near East from the African wildcat', life: '12–18 years', diet: 'Obligate carnivore — needs animal protein and taurine', social: 'Independent but bonds closely; communicates with slow blinks, tail and scent', activity: 'Crepuscular (most active at dawn & dusk); sleeps 12–16 h', facts: ['A cat\'s purr vibrates at 25–150 Hz.', 'Cats have a "righting reflex" that turns them feet-down when falling.', 'Each cat\'s nose print is unique, like a fingerprint.'], care: 'Fresh water, quality diet, litter box, scratching posts, vertical space, yearly vet checks, indoor or protected-outdoor living.' },
    dog: { sci: 'Canis familiaris', family: 'Canidae', origin: 'Domesticated from ancient wolves at least 15,000 years ago', life: '10–16 years (smaller breeds live longer)', diet: 'Omnivore — balanced complete diet', social: 'Highly social pack animal that bonds strongly with people', activity: 'Diurnal; exercise needs vary hugely by breed', facts: ['A dog\'s nose has up to 300 million scent receptors.', 'Dogs can learn 150+ words.', 'Puppies are born deaf and blind.'], care: 'Daily exercise and mental stimulation, positive-reinforcement training, socialisation, grooming, vaccinations and parasite prevention.' },
    raccoon: { sci: 'Procyon lotor', family: 'Procyonidae', origin: 'Native to North & Central America', life: '2–3 years wild, up to 20 in care', diet: 'Omnivore (fruit, nuts, insects, eggs, small animals)', social: 'Mostly solitary; mothers raise kits for about a year', activity: 'Nocturnal', facts: ['Their front paws have ~4× more touch receptors than most mammals.', 'They can remember solutions to puzzles for 3 years.'], care: 'Wildlife — illegal to keep in most places; orphans go to licensed rehabilitators.' },
    weasel: { sci: 'Mustela spp. (ferret: M. furo)', family: 'Mustelidae', origin: 'Ferrets were domesticated ~2,500 years ago from the European polecat', life: 'Ferret 6–10 years; wild weasels 1–3', diet: 'Obligate carnivore', social: 'Ferrets are playful and social; wild weasels are solitary', activity: 'Ferrets sleep 14–18 h', facts: ['A group of ferrets is called a "business".', 'The happy hopping "weasel war dance" is real.'], care: 'Ferrets need meat-based diets, ferret-proofed rooms, hours of supervised play and vaccines.' },
    possum: { sci: 'Didelphis virginiana / Phalangeridae', family: 'Didelphidae & Australian possums', origin: 'Opossums: the Americas. Possums & gliders: Australia/New Guinea', life: '2–4 years wild', diet: 'Omnivore', social: 'Solitary (gliders are highly social)', activity: 'Nocturnal', facts: ['Opossums are North America\'s only marsupial.', 'They are highly resistant to rabies and some snake venom.'], care: 'Wildlife — rehabilitators only. Sugar gliders need colonies and specialist diets.' },
    deer: { sci: 'Cervidae', family: 'Cervidae', origin: 'Worldwide except Australia & Antarctica (introduced there)', life: '6–14 years wild', diet: 'Herbivore — browsers & grazers', social: 'Herds; males often separate outside the rut', activity: 'Crepuscular', facts: ['Antlers are the fastest-growing bone in the animal kingdom.', 'Fawns have almost no scent for their first days.'], care: 'Wildlife; captive deer need permits, large secure paddocks and herd mates.' },
    bird: { sci: 'Aves', family: 'Many families (Psittacidae, Fringillidae, Strigidae…)', origin: 'Worldwide', life: 'Finches 5–10 y; budgies 7–15 y; large parrots 40–80 y', diet: 'Seed, pellet, fruit, nectar, insects or meat depending on species', social: 'Most pet birds are flock animals and need daily company', activity: 'Diurnal (owls nocturnal)', facts: ['Parrots can live longer than their owners.', 'Birds have hollow, air-filled bones.'], care: 'Spacious cage, daily flight, varied diet, toys, no non-stick pan fumes.' },
    squirrel: { sci: 'Sciuridae', family: 'Sciuridae', origin: 'Every continent except Australia & Antarctica', life: '5–10 years', diet: 'Nuts, seeds, fruit, fungi', social: 'Mostly solitary (prairie dogs live in towns)', activity: 'Diurnal (flying squirrels nocturnal)', facts: ['Squirrels plant thousands of trees by forgetting buried nuts.', 'Their front teeth never stop growing.'], care: 'Wildlife in most places — rehabbers raise orphans for release.' },
    mouse: { sci: 'Mus musculus', family: 'Muridae', origin: 'Domesticated "fancy" mice from Asia and Europe', life: '1.5–3 years', diet: 'Omnivore — lab blocks + seeds & veg', social: 'Social; females live happily in groups', activity: 'Nocturnal', facts: ['Mice "sing" in ultrasound.', 'They can squeeze through a 6 mm gap.'], care: 'Large multi-level cage, solid wheel, deep paper bedding.' },
    rat: { sci: 'Rattus norvegicus domestica', family: 'Muridae', origin: 'Fancy rats bred in 19th-century Europe', life: '2–3 years', diet: 'Omnivore', social: 'Very social; keep at least two', activity: 'Crepuscular/nocturnal', facts: ['Rats laugh when tickled (ultrasonically).', 'They can learn their names and tricks.'], care: 'Big cage, daily free-roam time, enrichment, vet checks for respiratory issues and tumours.' },
    fish: { sci: 'Actinopterygii', family: 'Many', origin: 'Freshwater & marine habitats worldwide', life: 'Tetras 5 y; goldfish 10–20 y; koi 30+ y', diet: 'Varies: flakes, pellets, frozen foods, algae', social: 'Many species school', activity: 'Varies', facts: ['Goldfish can be trained to recognise people.', 'Clownfish are all born male.'], care: 'Cycled, filtered tank of the right size, regular water tests and partial water changes.' },
    hamster: { sci: 'Cricetinae', family: 'Cricetidae', origin: 'Syria (Syrian) & Central Asia (dwarfs)', life: '2–3 years', diet: 'Omnivore — seed mix, pellets, veg, a little protein', social: 'Syrians must live alone; some dwarfs tolerate pairs', activity: 'Nocturnal', facts: ['Hamsters can run up to 9 km a night.', 'Cheek pouches can hold half their body weight.'], care: 'Large enclosure, deep bedding, big solid wheel, quiet daytime.' },
    snake: { sci: 'Serpentes', family: 'Colubridae, Pythonidae, Boidae…', origin: 'Every continent except Antarctica', life: 'Corn snakes 15–20 y; ball pythons 30+ y', diet: 'Carnivore — whole prey', social: 'Solitary', activity: 'Varies by species', facts: ['Snakes smell with their tongues.', 'They have no eyelids — a clear scale covers each eye.'], care: 'Secure enclosure with a thermal gradient, hides, correct humidity, frozen/thawed prey.' },
    chinchilla: { sci: 'Chinchilla lanigera', family: 'Chinchillidae', origin: 'Andes Mountains of South America', life: '10–20 years', diet: 'Herbivore — hay & pellets', social: 'Social; can live in pairs', activity: 'Crepuscular', facts: ['About 60 hairs grow from each follicle — the densest fur of any land mammal.', 'They can jump up to 1.8 m.'], care: 'Dust baths only, cool rooms (<24 °C), unlimited hay, tall cage.' },
    primate: { sci: 'Primates', family: 'Hominidae, Hylobatidae, Cebidae, Cercopithecidae, Lemuridae…', origin: 'Tropical Africa, Asia, Central & South America, Madagascar', life: 'Marmosets 12 y; macaques 25 y; great apes 40–60 y', diet: 'Mostly omnivores/herbivores: leaves, fruit, insects, gum', social: 'Complex societies; isolation causes severe distress', activity: 'Diurnal (owl monkeys, lorises & tarsiers nocturnal)', facts: ['Chimpanzees share ~98.7% of their DNA with humans.', 'Capuchins use stones as hammers to crack nuts.', 'Gibbons sing complex duets.'], care: 'Primates are NOT suitable pets. They need troops, huge habitats and specialist care — accredited sanctuaries & zoos only.' },
    rabbit: { sci: 'Oryctolagus cuniculus', family: 'Leporidae', origin: 'Domesticated from the European rabbit (Iberia) in medieval times', life: '8–12 years', diet: 'Herbivore — 80% hay, plus greens & pellets', social: 'Social; best in bonded neutered pairs', activity: 'Crepuscular', facts: ['A happy rabbit does a "binky" — leaping and twisting in the air.', 'Their teeth grow about 12 cm a year.'], care: 'Unlimited hay, big run, chew toys, neutering, vet familiar with rabbits.' },
    guinea: { sci: 'Cavia porcellus', family: 'Caviidae', origin: 'Domesticated ~7,000 years ago in the Andes', life: '5–8 years', diet: 'Herbivore — hay, veg, vitamin C', social: 'Herd animals; keep at least two (required by law in Switzerland)', activity: 'Active in short bursts day & night', facts: ['Guinea pigs can\'t make their own vitamin C.', 'Happy guinea pigs "popcorn".'], care: 'Spacious cage, hay, daily vitamin C, companions, hideouts.' },
    fox: { sci: 'Vulpes spp.', family: 'Canidae', origin: 'Northern Hemisphere; fennecs in the Sahara', life: '3–4 years wild, up to 14 in care', diet: 'Omnivore', social: 'Mostly solitary outside breeding season', activity: 'Nocturnal/crepuscular', facts: ['Red foxes use Earth\'s magnetic field to aim pounces.', 'A fennec\'s ears can be 15 cm long.'], care: 'Wild animals; legal pet foxes need permits, secure enclosures and specialist vets.' },
    hedgehog: { sci: 'Atelerix albiventris / Erinaceus europaeus', family: 'Erinaceidae', origin: 'Africa (pygmy), Europe & Asia', life: '3–6 years', diet: 'Insectivore', social: 'Solitary', activity: 'Nocturnal', facts: ['A hedgehog has 5,000–7,000 quills.', 'They "self-anoint" with frothy saliva when smelling new things.'], care: 'Warm room, solid wheel, low-fat insectivore diet, quiet days.' },
    lizard: { sci: 'Lacertilia', family: 'Agamidae, Eublepharidae, Iguanidae, Chamaeleonidae…', origin: 'Every continent except Antarctica', life: 'Geckos 15–20 y; bearded dragons 10–15 y; iguanas 15–20 y', diet: 'Insectivores, herbivores or omnivores by species', social: 'Mostly solitary', activity: 'Mostly diurnal (geckos nocturnal)', facts: ['Chameleons change colour mostly to communicate, not camouflage.', 'Geckos can lick their own eyeballs clean.'], care: 'UVB lighting, a basking spot, correct humidity, calcium supplements.' },
    turtle: { sci: 'Testudines', family: 'Emydidae, Testudinidae…', origin: 'Worldwide', life: 'Sliders 30–40 y; tortoises 50–100+ y', diet: 'Omnivore (aquatic turtles) or herbivore (tortoises)', social: 'Solitary', activity: 'Diurnal', facts: ['A turtle\'s shell is part of its skeleton — ribs and spine are fused to it.', 'Turtles have existed for over 200 million years.'], care: 'Large tank with filtration & basking (aquatic) or outdoor-style enclosure (tortoises), UVB light.' },
    farm: { sci: 'Capra, Sus, Equus, Lama, Ovis…', family: 'Bovidae, Suidae, Equidae, Camelidae', origin: 'Domesticated across the Fertile Crescent, Asia and the Andes over 5,000–11,000 years', life: 'Goats 12–15 y; pigs 15–20 y; ponies 25–35 y', diet: 'Herbivores (pigs are omnivores)', social: 'Herd animals — never keep alone', activity: 'Diurnal', facts: ['Goats have rectangular pupils for panoramic vision.', 'Pigs are among the smartest animals and can play video games.'], care: 'Pasture, shelter, herd companions, hoof trimming, check local zoning.' },
    exotic: { sci: 'Various', family: 'Mustelidae, Ailuridae, Caviidae, Macropodidae, Herpestidae…', origin: 'South America, Himalaya, Asia, Australia, southern Africa', life: '8–15 years typical', diet: 'Varies by species', social: 'Varies — otters & meerkats are highly social', activity: 'Varies', facts: ['Otters hold hands while sleeping so they don\'t drift apart.', 'Capybaras are the world\'s largest rodent.'], care: 'Permits, specialist vets and large naturalistic enclosures — most are best seen in accredited zoos.' }
  };

  // ---------- cats: origin | kg | years | fact ----------
  const CAT = `Abyssinian|Ethiopia/UK|3–5|12–15|One of the oldest known breeds; looks like cats in Egyptian art.
Aegean|Greece|3–5|12–15|Native to the Cyclades islands; loves fishing in the harbour.
American Bobtail|USA|3–7|13–15|Its short tail comes from a natural mutation.
American Curl|USA|2.5–4.5|12–16|Kittens are born with straight ears that curl within days.
American Shorthair|USA|3.5–7|15–20|Descended from ship cats that hunted mice on the Mayflower era voyages.
American Wirehair|USA|3.5–6|14–18|Every Wirehair traces back to one kitten born in New York in 1966.
Arabian Mau|Arabian Peninsula|3.5–7|12–14|A natural desert breed adapted to extreme heat.
Australian Mist|Australia|3.5–6|15–18|The first breed developed in Australia.
Asian Smoke|UK|3.5–6|12–15|Silver roots under a dark coat give a smoky shimmer.
Balinese|USA|2.5–5|18–22|A long-haired Siamese; named for graceful Balinese dancers.
Bambino|USA|2–4|12–14|A Sphynx × Munchkin cross; needs sunscreen and sweaters.
Bengal|USA|3.5–7|12–16|From crosses with the wild Asian leopard cat; many love water.
Birman|Myanmar (Burma)|3–7|12–16|Legend says its white paws come from touching a temple priest.
Bombay|USA|3–5|12–16|Bred to look like a miniature black panther.
Brazilian Shorthair|Brazil|3–5|14–20|The first Brazilian breed recognised internationally.
British Longhair|UK|4–8|12–17|Long-coated cousin of the British Shorthair.
British Shorthair|UK|4–8|12–20|Thought to have inspired the Cheshire Cat.
Burmese|Myanmar/USA|3.5–6|15–16|Called "bricks wrapped in silk" — heavy for their size.
Burmilla|UK|3–6|10–15|Born from an accidental romance between a Burmese and a Chinchilla Persian.
California Spangled|USA|4–7|9–16|Bred to look like a wild leopard to raise awareness of poaching.
Chantilly-Tiffany|USA|3–5|10–16|Rare semi-longhair known for its chirping voice.
Chartreux|France|3–7|12–15|Famously quiet; associated with Carthusian monks.
Chausie|USA/Egypt|5–9|10–15|Part jungle cat — extremely athletic and needs lots of space.
Colorpoint Shorthair|USA|2.5–5|12–16|A Siamese body in extra point colours like red and lynx.
Cornish Rex|UK|2.5–4.5|15–20|Has only the soft undercoat, so it feels like suede.
Cymric|Isle of Man/Canada|3.5–6|8–14|The long-haired Manx; can hop like a rabbit.
Cyprus|Cyprus|3–5|12–15|Linked to the oldest known cat burial (9,500 years ago, Cyprus).
Devon Rex|UK|2.5–4|9–15|Big ears and pixie face; nicknamed the "poodle cat".
Donskoy|Russia|3–7|12–15|Hairless due to a dominant gene, unlike the Sphynx.
Dragon Li|China|4–6|12–15|An ancient native Chinese breed known as the Chinese Li Hua.
Dwelf|USA|2–4|12–15|A rare mix of Sphynx, Munchkin and American Curl.
Egyptian Mau|Egypt|3–5|12–15|Can run up to 48 km/h — fastest domestic cat.
European Shorthair|Scandinavia/Europe|3.5–7|15–20|A robust breed developed from native European farm cats.
Exotic Shorthair|USA|3–6|12–15|A "Persian in pyjamas" — easier coat, same sweet face.
Foldex|Canada|3–6|12–15|A cross between the Exotic Shorthair and Scottish Fold.
German Rex|Germany|3–5|12–16|The first rex breed, discovered in Berlin in 1951.
Havana Brown|UK|3–5|10–15|Named after the colour of Havana cigars.
Highlander|USA|4.5–9|10–15|A newer breed with curled ears and a bobbed tail.
Himalayan|USA/UK|3–6|9–15|A Persian with Siamese colourpoints.
Japanese Bobtail|Japan|2.5–4|15–18|The beckoning "lucky cat" maneki-neko is modelled on it.
Javanese|USA|2.5–5|12–15|A long-haired Oriental in many colours.
Kanaani|Israel|4–6|12–15|Bred from African wildcats and domestic cats.
Khao Manee|Thailand|3–5|10–12|"White gem"; often has odd-coloured eyes.
Kinkalow|USA|2–3.5|12–15|Short legs from the Munchkin and curled ears from the American Curl.
Korat|Thailand|2.5–4.5|15–20|A good-luck gift for brides in Thailand.
Korean Bobtail|South Korea|3–5|12–15|A natural bobtail found in Korea.
Korn Ja|Thailand|2.5–4|12–15|Rare Thai black cat praised in the ancient Tamra Maew poems.
Kurilian Bobtail|Kuril Islands|3–7|15–20|An excellent hunter with a pom-pom tail.
LaPerm|USA|2.5–5|10–15|Started from one curly kitten on an Oregon farm in 1982.
Lambkin|USA|2–4|12–14|A curly, short-legged Selkirk × Munchkin.
Lykoi|USA|2–5|12–15|Partial hairlessness gives the "werewolf" look.
Maine Coon|USA|5–11|12–15|Can reach over 1 m long; the official state cat of Maine.
Manx|Isle of Man|3.5–5.5|8–14|Tailless due to a natural dominant gene.
Mekong Bobtail|Russia/Thailand|3–4.5|15–18|Thought to be the cats that guarded Siamese royal treasures.
Minskin|USA|2–3|12–14|Tiny, with fur only on its points.
Minuet|USA|2–4|12–15|Also called Napoleon; a Persian × Munchkin.
Munchkin|USA|2.5–4|12–15|Its short legs come from a natural mutation; still a good runner.
Nebelung|USA|3–7|15–18|Name means "creature of the mist" in German.
Norwegian Forest Cat|Norway|4–9|14–16|Featured in Norse myths pulling the goddess Freya's chariot.
Ocicat|USA|3–7|12–18|Looks wild but has no wild ancestry.
Ojos Azules|USA|3–5|10–15|Very rare; deep blue eyes in any coat colour.
Oregon Rex|USA|3–5|12–15|A curly breed that is now extinct — recreated here for fun.
Oriental Bicolor|UK/USA|2.5–5|12–15|An Oriental with white patches.
Oriental Longhair|UK/USA|2.5–5|12–15|Silky semi-long coat on an elegant body.
Oriental Shorthair|UK/USA|2.5–5|12–15|Over 300 colour and pattern combinations.
Persian|Iran (Persia)|3–5.5|12–17|One of the oldest breeds; needs daily brushing.
Peterbald|Russia|3–5|12–15|Born in St Petersburg in 1994.
Pixie-bob|USA|4–8|13–15|Often polydactyl (extra toes).
Ragamuffin|USA|4.5–9|12–16|Famous for going floppy in your arms.
Ragdoll|USA|4.5–9|12–17|Named for its tendency to go limp when picked up.
Raas|Indonesia|3–5|12–15|Native to Raas Island; rare outside Indonesia.
Russian Blue|Russia|3–5.5|15–20|Its dense double coat stands out like plush velvet.
Russian White|Australia|3–5|15–20|A white version of the Russian Blue developed in Australia.
Sam Sawet|Thailand|3–5|12–15|A Thai good-luck cat with a dark copper coat.
Savannah|USA|5–11|12–20|Part serval; can leap 2.5 m high.
Scottish Fold|Scotland|3–6|11–15|The fold gene affects cartilage — joint checks matter.
Selkirk Rex|USA|3–7|15–20|Called the "cat in sheep's clothing".
Serengeti|USA|3.5–7|10–15|Bred to look like a serval without wild genes.
Siamese|Thailand|2.5–5|15–20|Its colourpoints are temperature-controlled — cooler parts grow darker fur.
Siberian|Russia|4–8|11–18|Russia's national cat; produces less Fel d 1 allergen.
Singapura|Singapore|2–4|12–15|The smallest cat breed.
Snowshoe|USA|3–5.5|14–20|Many love playing in water.
Sokoke|Kenya|3–5|12–16|A natural breed from Kenya's Arabuko-Sokoke forest.
Somali|USA/Canada|3–5|12–16|Nicknamed the "fox cat" for its bushy tail.
Sphynx|Canada|3–5|12–15|Feels warm like a peach and needs weekly baths.
Suphalak|Thailand|3–5|12–15|A copper-coloured Thai cat once given only to royalty.
Thai|Thailand|2.5–5|12–18|The traditional "old-style" Siamese.
Thai Lilac|Thailand|3–4.5|12–15|A lilac colour variety of the Korat.
Tonkinese|Canada|2.5–5.5|15–20|A Siamese × Burmese with striking aqua eyes.
Toybob|Russia|1.5–2.5|12–16|One of the smallest breeds, kitten-sized as an adult.
Toyger|USA|3–7|10–15|Designed to look like a toy tiger.
Turkish Angora|Turkey|2.5–5|12–18|Protected in a breeding programme at Ankara Zoo.
Turkish Van|Turkey|3–8|12–17|Known as "the swimming cat".
Ukrainian Levkoy|Ukraine|3–5|12–15|Hairless with folded ears — dog-like face shape.
York Chocolate|USA|4.5–8|13–15|Started on a New York goat farm.
Domestic Shorthair|Worldwide|3.5–7|12–20|Not a breed but the world's most common cat.
Domestic Longhair|Worldwide|3.5–7|12–18|Mixed-ancestry long-haired cats; very varied.
Tiffanie|UK|3.5–6|10–17|The semi-longhair of the Asian group.
Mandalay|New Zealand|3.5–6|15–18|A Burmese-type cat developed in New Zealand.
Aphrodite Giant|Cyprus|5–11|12–15|A large mountain cat from Cyprus, recognised in 2012.`;
  // ---------- dogs: origin | kg | years | group | fact ----------
  const DOG = `Labrador Retriever|Canada (Newfoundland)/UK|25–36|10–12|Sporting|Webbed toes and an "otter" tail make them strong swimmers.
German Shepherd|Germany|22–40|9–13|Herding|One of the most-used police and service breeds.
Golden Retriever|Scotland|25–34|10–12|Sporting|Developed to retrieve waterfowl gently ("soft mouth").
French Bulldog|France/England|8–13|10–12|Non-Sporting|Most can't swim and overheat easily.
Bulldog|England|18–25|8–10|Non-Sporting|Wrinkles need daily cleaning; prone to breathing issues.
Standard Poodle|Germany/France|18–32|12–15|Non-Sporting|Originally a water retriever; the fancy clip protected joints.
Miniature Poodle|France|5–9|14–17|Non-Sporting|Ranks among the most intelligent breeds.
Toy Poodle|France|2–4|14–18|Toy|Very long-lived for a dog.
Beagle|England|9–11|12–15|Hound|Used by airport "Beagle Brigades" to sniff out food.
Rottweiler|Germany|35–60|9–10|Working|Once drove cattle and pulled butchers' carts.
German Shorthaired Pointer|Germany|20–32|10–12|Sporting|A versatile hunter on land and water.
Dachshund|Germany|7–15|12–16|Hound|"Badger dog" — bred to dig into burrows. Protect its back.
Pembroke Welsh Corgi|Wales|10–14|12–15|Herding|A favourite of Queen Elizabeth II.
Cardigan Welsh Corgi|Wales|11–17|12–15|Herding|Older than the Pembroke; has a long tail.
Australian Shepherd|USA|16–32|12–15|Herding|Despite its name, developed in the American West.
Yorkshire Terrier|England|2–3.5|13–16|Toy|Bred to catch rats in Yorkshire mills.
Boxer|Germany|25–32|10–12|Working|Named for "boxing" with its front paws when playing.
Cavalier King Charles Spaniel|England|5.5–8|9–14|Toy|Prone to heart disease — regular screening advised.
Doberman Pinscher|Germany|27–45|10–12|Working|Created by a tax collector who wanted a protection dog.
Great Dane|Germany|50–80|7–10|Working|Can stand over 2 m tall on its hind legs.
Miniature Schnauzer|Germany|5–9|12–15|Terrier|Its beard helped protect it from rats' bites.
Giant Schnauzer|Germany|25–48|12–15|Working|Originally drove cattle in Bavaria.
Siberian Husky|Siberia (Russia)|16–27|12–14|Working|Huskies ran the 1925 serum relay to Nome.
Alaskan Malamute|Alaska (USA)|34–39|10–14|Working|Bred to haul heavy freight, not to race.
Bernese Mountain Dog|Switzerland|32–52|7–10|Working|A Swiss farm dog that pulled milk carts.
Shih Tzu|Tibet/China|4–7|10–18|Toy|Name means "little lion".
Boston Terrier|USA|5–11|11–13|Non-Sporting|Nicknamed the "American Gentleman" for its tuxedo coat.
Pomeranian|Germany/Poland|1.5–3.5|12–16|Toy|Descended from much larger sled dogs.
Havanese|Cuba|3–6|14–16|Toy|Cuba's national dog.
Shetland Sheepdog|Scotland|6–12|12–14|Herding|A miniature working collie from the Shetland Islands.
Border Collie|Scotland/England|12–20|12–15|Herding|Widely considered the most intelligent dog breed.
Rough Collie|Scotland|20–34|12–14|Herding|Made famous by Lassie.
Brittany|France|14–18|12–14|Sporting|An energetic pointing breed.
English Springer Spaniel|England|18–25|12–14|Sporting|"Springs" game birds into the air for hunters.
American Cocker Spaniel|USA|9–14|10–14|Sporting|The smallest sporting breed.
English Cocker Spaniel|England|12–15|12–14|Sporting|Named for hunting woodcock.
Mastiff|England|54–100|6–10|Working|One of the heaviest breeds in the world.
Cane Corso|Italy|40–50|9–12|Working|An ancient Roman guardian breed.
Chihuahua|Mexico|1.5–3|14–16|Toy|The smallest dog breed in the world.
Pug|China|6–8|12–15|Toy|Bred as companions for Chinese emperors.
Maltese|Malta|2–4|12–15|Toy|Has hair, not fur, and sheds very little.
Bichon Frise|Mediterranean/France|5–8|14–15|Non-Sporting|Once travelled with sailors as a companion and barter item.
Weimaraner|Germany|25–40|10–13|Sporting|The "Grey Ghost" — known for a silvery coat.
Vizsla|Hungary|20–30|12–14|Sporting|Called a "velcro dog" for sticking to its owner.
Rhodesian Ridgeback|Southern Africa|29–41|10–12|Hound|The ridge of hair grows the opposite way along its back.
Basset Hound|France|20–29|12–13|Hound|Second only to the Bloodhound in scenting ability.
Bloodhound|Belgium/France|36–50|10–12|Hound|Its tracking evidence has been accepted in court.
Newfoundland|Canada|45–70|8–10|Working|Famous water-rescue dog with webbed feet.
Saint Bernard|Switzerland/Italy|54–82|8–10|Working|Rescued travellers in the Alpine Great St Bernard Pass.
Great Pyrenees|France/Spain|39–55|10–12|Working|A calm livestock guardian.
Akita|Japan|32–59|10–13|Working|Hachikō, the famously loyal dog, was an Akita.
Shiba Inu|Japan|8–11|13–16|Non-Sporting|Japan's oldest and smallest native breed.
Chow Chow|China|20–32|8–12|Non-Sporting|Has a blue-black tongue.
Shar-Pei|China|18–27|8–12|Non-Sporting|Its wrinkles once protected it in fights.
Samoyed|Siberia|16–30|12–14|Working|Its upturned mouth — the "Sammy smile" — stops drooling icicles.
Dalmatian|Croatia|20–32|11–13|Non-Sporting|Puppies are born pure white; spots appear later.
Whippet|England|11–18|12–15|Hound|Can reach 56 km/h.
Greyhound|Ancient Middle East/UK|27–40|10–13|Hound|Fastest dog: up to 72 km/h — and loves naps.
Italian Greyhound|Italy|3.5–5|14–15|Toy|A miniature sighthound beloved by Renaissance nobles.
Afghan Hound|Afghanistan|23–27|12–14|Hound|Its long coat protected it in cold mountains.
Borzoi|Russia|27–48|9–14|Hound|Russian aristocrats used it to hunt wolves.
Irish Wolfhound|Ireland|48–70|6–8|Hound|The tallest dog breed.
Bull Terrier|England|22–32|12–13|Terrier|Its egg-shaped head is unique among dogs.
Staffordshire Bull Terrier|England|11–17|12–14|Terrier|Known in the UK as a gentle "nanny dog".
American Staffordshire Terrier|USA|18–32|12–16|Terrier|Confident, people-loving and muscular.
Jack Russell Terrier|England|6–8|13–16|Terrier|Bred to bolt foxes from dens — boundless energy.
West Highland White Terrier|Scotland|7–9|13–15|Terrier|White coat made it easy to spot when hunting.
Scottish Terrier|Scotland|8–10|11–13|Terrier|Has lived in the White House with several presidents.
Cairn Terrier|Scotland|6–8|13–15|Terrier|Toto in The Wizard of Oz was a Cairn.
Airedale Terrier|England|19–29|10–13|Terrier|The largest terrier — "King of Terriers".
Wire Fox Terrier|England|7–9|12–15|Terrier|Tintin's dog Snowy is a Wire Fox Terrier.
Border Terrier|England/Scotland|5–7|12–15|Terrier|A working terrier with an otter-like head.
Bedlington Terrier|England|8–10|11–16|Terrier|Looks like a lamb, runs like a whippet.
Soft-coated Wheaten Terrier|Ireland|14–20|12–14|Terrier|Greets people with the "Wheaten greetin'" — a bouncy jump.
Miniature Pinscher|Germany|3.5–5|12–16|Toy|Not a mini Doberman — it's actually older.
Papillon|France/Belgium|2–4.5|14–16|Toy|Name means "butterfly" in French.
Pekingese|China|3–6|12–14|Toy|Once owned only by Chinese royalty.
Lhasa Apso|Tibet|5–8|12–15|Non-Sporting|Guarded Tibetan monasteries indoors.
Japanese Chin|Japan/China|1.5–4|12–14|Toy|Cat-like — it washes its face with its paws.
Basenji|Central Africa|9–11|13–14|Hound|Doesn't bark — it yodels ("barroo").
Australian Cattle Dog|Australia|15–22|12–16|Herding|A cattle dog named Bluey lived 29 years.
Old English Sheepdog|England|27–45|10–12|Herding|Was once tail-docked to show it was a working dog.
Belgian Malinois|Belgium|18–30|14–16|Herding|Elite military working dog.
Leonberger|Germany|41–77|8–9|Working|Bred to resemble the lion on Leonberg's coat of arms.
Portuguese Water Dog|Portugal|16–27|11–13|Working|Helped fishermen herd fish into nets.
Labradoodle|Australia|14–35|12–14|Mixed|First bred as a low-shedding guide dog.
Goldendoodle|USA|14–40|10–15|Mixed|A Golden Retriever × Poodle cross.
Cockapoo|USA|5–11|14–18|Mixed|One of the oldest "designer" crosses (1960s).
Irish Setter|Ireland|27–32|12–15|Sporting|Known for its rich mahogany coat.
English Setter|England|20–36|12|Sporting|"Belton" refers to its speckled coat.
Nova Scotia Duck Tolling Retriever|Canada|17–23|12–14|Sporting|"Tolls" (lures) ducks by playing on the shore.
Flat-Coated Retriever|England|25–36|8–10|Sporting|Called the "Peter Pan" of dogs for staying playful.
Chesapeake Bay Retriever|USA|25–36|10–13|Sporting|Its oily coat repels icy water.
Keeshond|Netherlands|16–20|12–15|Non-Sporting|Dutch barge dog with "spectacles" markings.
Norwegian Elkhound|Norway|20–25|12–15|Hound|Hunted moose with Vikings.
Xoloitzcuintli|Mexico|4–25|13–18|Non-Sporting|Sacred to the Aztecs; skin needs sun protection.
Chinese Crested|China/Africa|4–6|13–18|Toy|Comes in hairless and "powderpuff" varieties.
Bluetick Coonhound|USA|20–36|11–12|Hound|Famous for its bawling bay.
English Pointer|England|20–34|12–17|Sporting|Freezes in a classic "point" toward game.
Mixed Breed|Worldwide|varies|12–15|Mixed|Mixed-breed dogs often have fewer inherited health problems.`;
  // ---------- other animals: scientific name | native range | adult size | lifespan | status | fact ----------
  const OTHER = `raccoon:Common Raccoon|Procyon lotor|North & Central America|4–9 kg|2–3 y wild|Least Concern|Raccoons "wash" food to feel it better with wet paws.
raccoon:Blonde Raccoon|Procyon lotor (colour morph)|North America|4–9 kg|2–3 y wild|—|A rare pale colour variant.
raccoon:Leucistic Raccoon|Procyon lotor (leucistic)|North America|4–9 kg|2–3 y wild|—|Leucism reduces pigment but eyes stay dark (unlike albinism).
raccoon:Crab-eating Raccoon|Procyon cancrivorus|Central & South America|3–8 kg|5–10 y|Least Concern|Lives near swamps and eats crabs and shellfish.
raccoon:Cozumel Pygmy Raccoon|Procyon pygmaeus|Cozumel Island, Mexico|3–4 kg|~10 y|Critically Endangered|Fewer than 1,000 remain on one island.
weasel:Domestic Ferret|Mustela furo|Domesticated (Europe)|0.7–2 kg|6–10 y|Domestic|Ferrets were used to hunt rabbits for centuries ("ferreting").
weasel:Black-footed Ferret|Mustela nigripes|North American prairies|0.7–1.1 kg|3–4 y|Endangered|Once declared extinct; saved by captive breeding.
weasel:Least Weasel|Mustela nivalis|Northern Hemisphere|30–250 g|1–2 y|Least Concern|The world's smallest carnivore.
weasel:Long-tailed Weasel|Neogale frenata|The Americas|85–350 g|1–2 y|Least Concern|Can kill prey much larger than itself.
weasel:Stoat (Ermine)|Mustela erminea|Northern Hemisphere|180–360 g|1–3 y|Least Concern|Turns white in winter except the black tail tip.
weasel:American Mink|Neogale vison|North America|0.5–1.5 kg|3–4 y|Least Concern|An excellent swimmer and diver.
possum:Virginia Opossum|Didelphis virginiana|North America|2–6 kg|2–4 y|Least Concern|"Plays dead" involuntarily when terrified.
possum:Leucistic Opossum|Didelphis virginiana (leucistic)|North America|2–6 kg|2–4 y|—|A pale colour variant of the opossum.
possum:Sugar Glider|Petaurus breviceps|Australia & New Guinea|95–160 g|10–15 y in care|Least Concern|Glides up to 50 m using a skin membrane.
possum:Common Brushtail Possum|Trichosurus vulpecula|Australia|1.2–4.5 kg|~11 y|Least Concern|Often lives in Australian house roofs.
deer:White-tailed Doe|Odocoileus virginianus|The Americas|40–70 kg|6–14 y|Least Concern|Flashes its white tail as an alarm signal.
deer:White-tailed Buck|Odocoileus virginianus|The Americas|60–130 kg|6–14 y|Least Concern|Grows a new set of antlers every year.
deer:White-tailed Fawn|Odocoileus virginianus|The Americas|2–4 kg at birth|—|Least Concern|Mothers leave fawns hidden for hours — usually not abandoned!
deer:Fallow Deer|Dama dama|Europe & Asia Minor|30–100 kg|12–16 y|Least Concern|Males grow broad, palm-shaped antlers.
deer:Reindeer|Rangifer tarandus|Arctic & subarctic|80–180 kg|15 y|Vulnerable|Both males and females grow antlers.
deer:Reeves's Muntjac|Muntiacus reevesi|China & Taiwan|10–18 kg|~16 y|Least Concern|Called the "barking deer".
deer:Axis Deer (Chital)|Axis axis|India & Sri Lanka|30–75 kg|~20 y|Least Concern|Keeps its spots for life.
deer:Red Deer|Cervus elaphus|Europe & Asia|90–240 kg|~15 y|Least Concern|Stags roar during the autumn rut.
bird:Budgerigar|Melopsittacus undulatus|Australia|30–40 g|7–15 y|Least Concern|Budgies have learned vocabularies of over 1,700 words.
bird:Cockatiel|Nymphicus hollandicus|Australia|80–120 g|15–25 y|Least Concern|Crest position shows its mood.
bird:Canary|Serinus canaria domestica|Canary Islands|15–25 g|10–15 y|Domestic|Once used in coal mines to detect toxic gas.
bird:Lovebird|Agapornis spp.|Africa & Madagascar|40–60 g|10–15 y|Varies|Pairs bond strongly and preen each other.
bird:African Grey Parrot|Psittacus erithacus|Central Africa|400–650 g|40–60 y|Endangered|Alex the grey learned colours, shapes and numbers.
bird:Scarlet Macaw|Ara macao|Central & South America|1 kg|40–75 y|Least Concern|Eats clay to neutralise toxins in seeds.
bird:Sulphur-crested Cockatoo|Cacatua galerita|Australia & New Guinea|0.8–1 kg|40–70 y|Least Concern|Can be heard from kilometres away.
bird:Zebra Finch|Taeniopygia guttata|Australia|12 g|5–9 y|Least Concern|Males learn their songs from their fathers.
bird:Racing Pigeon|Columba livia domestica|Domestic|0.4–0.6 kg|10–15 y|Domestic|Can find home from over 1,000 km away.
bird:Backyard Chicken|Gallus gallus domesticus|Domestic (from Southeast Asian junglefowl)|1.5–3 kg|5–10 y|Domestic|The closest living relatives of T. rex.
bird:Pekin Duck|Anas platyrhynchos domesticus|Domestic (China)|3–4.5 kg|8–12 y|Domestic|Needs water deep enough to dunk its head.
bird:Sun Conure|Aratinga solstitialis|Northeast South America|100–120 g|25–30 y|Endangered|Its call is one of the loudest for its size.
bird:Eclectus Parrot|Eclectus roratus|New Guinea & Australia|350–550 g|30+ y|Least Concern|Males are green and females red & blue.
bird:Barn Owl|Tyto alba|Worldwide|300–600 g|4 y wild, 20 in care|Least Concern|Can hunt in complete darkness by sound alone.
bird:Keel-billed Toucan|Ramphastos sulfuratus|Central America|380–500 g|15–20 y|Least Concern|Its huge beak is light and helps shed heat.
bird:Indian Peafowl|Pavo cristatus|India & Sri Lanka|4–6 kg|15–20 y|Least Concern|A peacock's train has up to 200 feathers.
bird:Hyacinth Macaw|Anodorhynchus hyacinthinus|South America|1.2–1.7 kg|50+ y|Vulnerable|The largest flying parrot.
bird:Rainbow Lorikeet|Trichoglossus moluccanus|Australia|75–160 g|15–20 y|Least Concern|Has a brush-tipped tongue for nectar.
bird:Mandarin Duck|Aix galericulata|East Asia|430–700 g|6–10 y|Least Concern|A Chinese symbol of love and fidelity.
bird:Silkie Bantam Chicken|Gallus gallus domesticus|China (domestic)|0.6–1 kg|7–9 y|Domestic|Has black skin, five toes and fluffy fur-like feathers.
squirrel:Eastern Gray Squirrel|Sciurus carolinensis|Eastern North America|0.4–0.6 kg|6 y|Least Concern|Can rotate its ankles 180° to climb down head-first.
squirrel:Eurasian Red Squirrel|Sciurus vulgaris|Europe & Asia|250–340 g|3–7 y|Least Concern|Grows long ear tufts in winter.
squirrel:Fox Squirrel|Sciurus niger|North America|0.5–1 kg|8 y|Least Concern|The largest North American tree squirrel.
squirrel:Black Squirrel|Sciurus carolinensis (melanistic)|North America|0.4–0.6 kg|6 y|—|Dark fur may help it keep warm in cold climates.
squirrel:Southern Flying Squirrel|Glaucomys volans|Eastern North America|50–90 g|5 y|Least Concern|Its fur glows pink under UV light.
squirrel:Eastern Chipmunk|Tamias striatus|Eastern North America|65–150 g|3 y|Least Concern|Can carry 30+ seeds in its cheek pouches.
squirrel:Prairie Dog|Cynomys ludovicianus|North American plains|0.7–1.4 kg|3–5 y wild|Least Concern|Has different "words" for different predators.
mouse:Fancy Mouse|Mus musculus|Domestic|20–40 g|1.5–3 y|Domestic|Fancy mice come in dozens of colours and coat types.
mouse:Spiny Mouse|Acomys cahirinus|Africa & Middle East|40–50 g|3–5 y|Least Concern|Can regrow lost skin without scarring.
mouse:Deer Mouse|Peromyscus maniculatus|North America|10–25 g|1–2 y|Least Concern|An important research animal for evolution.
rat:Hooded Fancy Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|The "hood" is a coloured head and shoulders.
rat:Agouti Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|The natural wild-type ticked coat.
rat:Siamese Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|Points darken with age.
rat:Albino Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|Red eyes; sensitive to bright light.
rat:Russian Blue Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|A slate-grey colour variety.
rat:Dumbo Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|Ears sit low on the sides of the head.
rat:Rex Rat|Rattus norvegicus domestica|Domestic|250–500 g|2–3 y|Domestic|Curly coat and curly whiskers.
rat:Hairless Rat|Rattus norvegicus domestica|Domestic|250–450 g|1.5–2.5 y|Domestic|Needs extra warmth and food.
fish:Common Goldfish|Carassius auratus|East Asia (domestic)|up to 30 cm|10–20 y|Domestic|Goldfish can live over 40 years.
fish:Fantail Goldfish|Carassius auratus|Domestic|15–20 cm|10–15 y|Domestic|Its double tail makes it a slower swimmer.
fish:Betta (Siamese Fighting Fish)|Betta splendens|Thailand & Cambodia|6–7 cm|3–5 y|Vulnerable (wild)|Breathes air with a special labyrinth organ.
fish:Koi|Cyprinus rubrofuscus|Japan (from Chinese carp)|60–90 cm|25–35 y|Domestic|A koi named Hanako reportedly lived 226 years.
fish:Clownfish|Amphiprion ocellaris|Indo-Pacific reefs|8–11 cm|6–10 y|Least Concern|Mucus protects it from anemone stings.
fish:Neon Tetra|Paracheirodon innesi|Amazon basin|3–4 cm|5–8 y|Least Concern|Its stripe can fade at night.
fish:Angelfish|Pterophyllum scalare|Amazon basin|15 cm (20 cm tall)|10 y|Least Concern|Pairs guard their eggs together.
fish:Fancy Guppy|Poecilia reticulata|Northeast South America|3–6 cm|2 y|Least Concern|Gives birth to live young.
fish:Black Molly|Poecilia sphenops|Central America|6–10 cm|3–5 y|Least Concern|Tolerates slightly salty water.
fish:Oscar|Astronotus ocellatus|Amazon basin|30–35 cm|10–20 y|Least Concern|Recognises its owners and begs for food.
fish:Discus|Symphysodon spp.|Amazon basin|15–20 cm|10–15 y|Least Concern|Parents feed babies with skin mucus.
fish:Blue Tang|Paracanthurus hepatus|Indo-Pacific reefs|25–31 cm|8–20 y|Least Concern|Has scalpel-sharp spines by its tail.
fish:Zebra Danio|Danio rerio|South Asia|4–5 cm|3–5 y|Least Concern|Can regrow parts of its heart.
fish:Bristlenose Pleco|Ancistrus spp.|South America|10–15 cm|5–12 y|Least Concern|Eats algae and needs driftwood to rasp.
fish:Silver Arowana|Osteoglossum bicirrhosum|Amazon basin|90–120 cm|10–20 y|Least Concern|Leaps 2 m out of water to catch insects.
hamster:Syrian Golden Hamster|Mesocricetus auratus|Syria|100–200 g|2–3 y|Vulnerable (wild)|Nearly all pet Syrians descend from one 1930 litter.
hamster:Syrian Cream Hamster|Mesocricetus auratus|Domestic|100–200 g|2–3 y|Domestic|A cream colour variety.
hamster:Syrian Black Bear Hamster|Mesocricetus auratus|Domestic|100–200 g|2–3 y|Domestic|A black colour variety.
hamster:Teddy Bear Hamster|Mesocricetus auratus|Domestic|100–200 g|2–3 y|Domestic|Long-haired males grow a "skirt".
hamster:Roborovski Dwarf|Phodopus roborovskii|Mongolia & China|20–25 g|3 y|Least Concern|The fastest and smallest hamster.
hamster:Winter White Dwarf|Phodopus sungorus|Kazakhstan & Siberia|20–45 g|1.5–2 y|Least Concern|Turns white in winter in the wild.
hamster:Campbell's Dwarf|Phodopus campbelli|Central Asia|30–50 g|1.5–2 y|Least Concern|Can live in pairs if raised together.
hamster:Chinese Hamster|Cricetulus griseus|China & Mongolia|30–45 g|2–3 y|Least Concern|Has a longer tail and climbs well.
snake:Corn Snake|Pantherophis guttatus|Southeastern USA|1–1.8 m|15–20 y|Least Concern|Belly checkers look like Indian corn.
snake:Ball Python|Python regius|West & Central Africa|1–1.5 m|20–30 y|Near Threatened|Curls into a ball when nervous.
snake:California Kingsnake|Lampropeltis californiae|Western USA|0.9–1.2 m|20 y|Least Concern|Immune to rattlesnake venom — eats other snakes.
snake:Milk Snake|Lampropeltis triangulum|The Americas|0.6–1.5 m|15–20 y|Least Concern|Mimics venomous coral snakes.
snake:Garter Snake|Thamnophis sirtalis|North America|0.5–1.2 m|4–10 y|Least Concern|Hibernates in dens of thousands.
snake:Western Hognose|Heterodon nasicus|North American plains|0.4–0.9 m|15–20 y|Least Concern|Famously "plays dead" with its tongue out.
snake:Rosy Boa|Lichanura trivirgata|Southwest USA & Mexico|0.6–0.9 m|25–30 y|Least Concern|One of the slowest-moving snakes.
snake:Boa Constrictor|Boa constrictor|Central & South America|2–3 m|20–30 y|Least Concern|Gives birth to live young.
snake:Green Tree Python|Morelia viridis|New Guinea & Australia|1.2–1.8 m|15–20 y|Least Concern|Babies are yellow or red and turn green.
snake:Reticulated Python|Malayopython reticulatus|Southeast Asia|3–6+ m|20–30 y|Least Concern|The world's longest snake.
chinchilla:Standard Grey Chinchilla|Chinchilla lanigera|Andes (Chile)|400–600 g|10–20 y|Endangered (wild)|Wild chinchillas are endangered due to fur trapping.
chinchilla:Black Velvet Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|Dark back fading to a white belly.
chinchilla:White Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|A white mutation from the 1950s.
chinchilla:Beige Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|Often has pinkish ears and red eyes.
chinchilla:Violet Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|A rare lavender-grey colour.
chinchilla:Ebony Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|Charcoal from back to belly.
chinchilla:Mosaic Chinchilla|Chinchilla lanigera|Domestic|400–600 g|10–20 y|Domestic|Every mosaic pattern is unique.
primate:Chimpanzee|Pan troglodytes|West & Central Africa|40–60 kg|40–50 y|Endangered|Makes and uses tools, from termite-fishing sticks to leaf sponges.
primate:Bonobo|Pan paniscus|Democratic Republic of the Congo|30–45 kg|40+ y|Endangered|Bonobo societies are led by females and solve conflict peacefully.
primate:Western Lowland Gorilla|Gorilla gorilla gorilla|Central Africa|70–200 kg|35–40 y|Critically Endangered|Koko the gorilla learned over 1,000 signs.
primate:Mountain Gorilla|Gorilla beringei beringei|Virunga Mountains & Bwindi|100–220 kg|35–40 y|Endangered|Numbers have risen to just over 1,000 thanks to conservation.
primate:Bornean Orangutan|Pongo pygmaeus|Borneo|40–90 kg|35–45 y|Critically Endangered|Builds a new nest in the trees every night.
primate:Sumatran Orangutan|Pongo abelii|Sumatra|40–90 kg|35–45 y|Critically Endangered|Some populations use sticks to extract seeds from fruit.
primate:Lar Gibbon|Hylobates lar|Southeast Asia|5–7.5 kg|25–30 y|Endangered|Swings arm-over-arm at up to 56 km/h.
primate:Siamang|Symphalangus syndactylus|Malaysia, Thailand & Sumatra|10–14 kg|25–30 y|Endangered|Its throat sac amplifies calls heard 3 km away.
primate:Common Squirrel Monkey|Saimiri sciureus|Amazon basin|0.7–1.1 kg|15–20 y|Least Concern|Lives in troops of up to 500 animals.
primate:Black-capped Squirrel Monkey|Saimiri boliviensis|Bolivia, Brazil & Peru|0.7–1.1 kg|15–20 y|Least Concern|Has the largest brain-to-body ratio of any primate.
primate:Tufted Capuchin|Sapajus apella|South America|2–4.5 kg|25–40 y|Least Concern|Cracks nuts with stone hammers on anvils.
primate:White-faced Capuchin|Cebus imitator|Central America|2.5–4 kg|25–40 y|Vulnerable|Rubs plants on its fur as natural insect repellent.
primate:Common Marmoset|Callithrix jacchus|Northeastern Brazil|300–450 g|12–16 y|Least Concern|Usually gives birth to twins; fathers carry them.
primate:Pygmy Marmoset|Cebuella pygmaea|Western Amazon|100–140 g|12 y|Vulnerable|The smallest true monkey; feeds on tree sap.
primate:Cotton-top Tamarin|Saguinus oedipus|Northwest Colombia|400–500 g|13–20 y|Critically Endangered|Only a few thousand remain in the wild.
primate:Golden Lion Tamarin|Leontopithecus rosalia|Atlantic Forest, Brazil|500–700 g|15 y|Endangered|Brought back from ~200 animals by zoo reintroductions.
primate:Emperor Tamarin|Saguinus imperator|Southwest Amazon|400–500 g|10–20 y|Least Concern|Named for its likeness to German Emperor Wilhelm II's moustache.
primate:Spider Monkey|Ateles geoffroyi|Central America|6–9 kg|20–30 y|Endangered|Its tail can hold its whole weight.
primate:Black Howler Monkey|Alouatta caraya|South America|4–10 kg|15–20 y|Least Concern|The loudest land animal in the Americas.
primate:Japanese Macaque|Macaca fuscata|Japan|8–14 kg|25–30 y|Least Concern|Famous for bathing in hot springs in winter.
primate:Rhesus Macaque|Macaca mulatta|South, Central & Southeast Asia|5–12 kg|25 y|Least Concern|Gave its name to the Rh blood factor.
primate:Vervet Monkey|Chlorocebus pygerythrus|East & southern Africa|3–8 kg|12–24 y|Least Concern|Has distinct alarm calls for leopards, eagles and snakes.
primate:Mandrill|Mandrillus sphinx|Central Africa|10–35 kg|20–30 y|Vulnerable|The world's largest monkey and most colourful mammal face.
primate:Hamadryas Baboon|Papio hamadryas|Horn of Africa & Arabia|10–20 kg|30–35 y|Least Concern|Sacred in ancient Egypt to the god Thoth.
primate:Proboscis Monkey|Nasalis larvatus|Borneo|7–22 kg|13–20 y|Endangered|Males' big noses amplify their calls.
primate:Black-and-white Colobus|Colobus guereza|Central & East Africa|8–13 kg|20 y|Least Concern|Has no thumbs — "colobus" means "mutilated".
primate:Ring-tailed Lemur|Lemur catta|Madagascar|2–3.5 kg|16–20 y|Endangered|Wafts smelly tails at rivals in "stink fights".
primate:Ruffed Lemur|Varecia variegata|Madagascar|3–4.5 kg|20–25 y|Critically Endangered|Among the most important pollinators in Madagascar.
primate:Slow Loris|Nycticebus coucang|Southeast Asia|0.6–2 kg|15–20 y|Endangered|One of few venomous mammals — the pet trade is devastating them.
primate:Philippine Tarsier|Carlito syrichta|Philippines|80–160 g|12–20 y|Near Threatened|Each eye is bigger than its brain.
primate:Owl Monkey|Aotus trivirgatus|South America|0.7–1.2 kg|20 y|Least Concern|The only truly nocturnal monkey.
rabbit:Holland Lop|Netherlands|0.9–1.8 kg|7–12 y|ARBA|One of the most popular pet rabbit breeds.
rabbit:Netherland Dwarf|Netherlands|0.5–1.1 kg|10–12 y|ARBA|Its small size makes it look baby-like as an adult.
rabbit:Flemish Giant|Belgium|6–10 kg|8–10 y|ARBA|Can be as big as a medium dog.
rabbit:Lionhead|Belgium|1.2–1.7 kg|8–10 y|ARBA|Its mane comes from a single dominant gene.
rabbit:Mini Rex|USA|1.5–2 kg|8–10 y|ARBA|Its fur feels like velvet.
rabbit:English Angora|Turkey/UK|2–3.5 kg|7–12 y|ARBA|Its wool is spun into yarn — needs daily grooming.
rabbit:Dutch|Netherlands/UK|2–2.5 kg|5–8 y|ARBA|One of the oldest domestic rabbit breeds.
rabbit:Californian|USA|3.5–4.5 kg|5–10 y|ARBA|Developed in 1923 for meat and fur.
rabbit:Harlequin|France|3–4 kg|5–8 y|ARBA|Called "the clown of the rabbit world".
rabbit:English Lop|England|4.5–5.5 kg|5–7 y|ARBA|Holds the record for the longest ears (79 cm span).
guinea:American Guinea Pig|South America (domestic)|0.7–1.2 kg|5–8 y|ACBA|The most common and easy-care breed.
guinea:Abyssinian Guinea Pig|Domestic|0.7–1.2 kg|5–8 y|ACBA|Up to 10 swirly rosettes.
guinea:Peruvian Guinea Pig|Domestic|0.7–1.2 kg|5–8 y|ACBA|Hair can grow 50 cm long.
guinea:Teddy Guinea Pig|Domestic|0.7–1.2 kg|5–8 y|ACBA|Dense, plush coat that stands up.
guinea:Skinny Pig|Domestic|0.6–1 kg|5–8 y|—|Mostly hairless; eats extra to stay warm.
guinea:Silkie Guinea Pig|Domestic|0.7–1.2 kg|5–8 y|ACBA|Also called Sheltie; hair sweeps back.
guinea:Texel Guinea Pig|Domestic (UK)|0.7–1.2 kg|5–8 y|ACBA|Long curly ringlets.
guinea:Rex Guinea Pig|Domestic|0.7–1.2 kg|5–8 y|—|Wiry, curly coat like a rex rabbit.
fox:Red Fox|Vulpes vulpes|Northern Hemisphere & Australia|3–14 kg|3–4 y wild|Least Concern|The most widespread wild carnivore on Earth.
fox:Arctic Fox|Vulpes lagopus|Arctic tundra|3–8 kg|3–6 y|Least Concern|Can survive −50 °C thanks to thick fur and furry paws.
fox:Fennec Fox|Vulpes zerda|Sahara Desert|1–1.5 kg|10–14 y in care|Least Concern|The smallest canid; ears radiate heat.
fox:Silver Fox|Vulpes vulpes (melanistic)|North America|3–7 kg|10–14 y in care|—|The colour morph used in the famous Russian tameness experiment.
fox:Gray Fox|Urocyon cinereoargenteus|The Americas|3.5–7 kg|6–10 y|Least Concern|One of the only canids that climbs trees.
fox:Domesticated Fox|Vulpes vulpes (domesticated)|Russia (Novosibirsk)|3–7 kg|10–14 y|—|60+ years of selective breeding made them wag tails and seek affection.
hedgehog:African Pygmy Hedgehog|Atelerix albiventris (hybrid)|Central & East Africa|250–600 g|3–6 y|Least Concern|Not a true pygmy — a domestic hybrid.
hedgehog:European Hedgehog|Erinaceus europaeus|Europe|0.8–1.2 kg|2–5 y|Least Concern (declining)|Gardeners love them for eating slugs.
hedgehog:Long-eared Hedgehog|Hemiechinus auritus|Central Asia & Middle East|200–500 g|3–6 y|Least Concern|Big ears dump heat in deserts.
hedgehog:Algerian Hedgehog|Atelerix algirus|North Africa & Spain|300–600 g|3–6 y|Least Concern|Part of the pygmy hedgehog's ancestry.
lizard:Bearded Dragon|Pogona vitticeps|Central Australia|300–600 g|10–15 y|Least Concern|Waves an arm to signal submission.
lizard:Leopard Gecko|Eublepharis macularius|Pakistan, India & Afghanistan|45–80 g|15–20 y|Least Concern|Has eyelids, unlike most geckos.
lizard:Crested Gecko|Correlophus ciliatus|New Caledonia|35–55 g|15–20 y|Vulnerable|Thought extinct until rediscovered in 1994.
lizard:Green Iguana|Iguana iguana|Central & South America|4–8 kg|15–20 y|Least Concern|Has a "third eye" on its head that senses light.
lizard:Veiled Chameleon|Chamaeleo calyptratus|Yemen & Saudi Arabia|90–180 g|5–8 y|Least Concern|Its tongue can be 1.5× its body length.
lizard:Blue-tongued Skink|Tiliqua scincoides|Australia|300–500 g|15–20 y|Least Concern|Flashes its blue tongue to scare predators.
lizard:Savannah Monitor|Varanus exanthematicus|Sub-Saharan Africa|5–7 kg|15–20 y|Least Concern|Very intelligent and can count.
lizard:Uromastyx|Uromastyx spp.|North Africa & Middle East|300–500 g|15–20 y|Varies|Uses its spiky tail as a club.
lizard:Frilled Lizard|Chlamydosaurus kingii|Northern Australia & New Guinea|0.5–1 kg|10–20 y|Least Concern|Runs on two legs with its frill flared.
lizard:Argentine Tegu|Salvator merianae|South America|5–10 kg|15–20 y|Least Concern|Can be litter-trained.
turtle:Red-eared Slider|Trachemys scripta elegans|Southern USA|0.5–1.5 kg|30–40 y|Least Concern|Released pets have become invasive worldwide.
turtle:Eastern Box Turtle|Terrapene carolina|Eastern USA|0.3–0.6 kg|50+ y|Vulnerable|A hinged shell lets it close up completely.
turtle:Sulcata Tortoise|Centrochelys sulcata|Sahara edge|40–100 kg|70+ y|Endangered|The third-largest tortoise; digs deep burrows.
turtle:Russian Tortoise|Testudo horsfieldii|Central Asia|0.5–1.5 kg|40+ y|Vulnerable|Flew around the Moon on Zond 5 in 1968.
turtle:Painted Turtle|Chrysemys picta|North America|0.3–0.5 kg|25–30 y|Least Concern|Hatchlings can survive freezing over winter.
turtle:Hermann's Tortoise|Testudo hermanni|Southern Europe|0.7–4 kg|50–75 y|Near Threatened|Has a horny "spur" at the tip of its tail.
farm:Pygmy Goat|Capra hircus|West Africa (Cameroon)|24–39 kg|12–15 y|Domestic|Excellent climbers — they'll stand on anything.
farm:Nigerian Dwarf Goat|Capra hircus|West Africa / USA|30–35 kg|12–15 y|Domestic|Small but gives rich, creamy milk.
farm:Juliana Mini Pig|Sus scrofa domesticus|Europe|10–30 kg|15–20 y|Domestic|"Mini" pigs still grow far bigger than people expect.
farm:Kunekune Pig|Sus scrofa domesticus|New Zealand|60–100 kg|15–20 y|Domestic|A grazing pig with wattles ("piri piri") on its chin.
farm:Shetland Pony|Equus caballus|Shetland Islands, Scotland|180–200 kg|25–35 y|Domestic|Pound for pound one of the strongest horse breeds.
farm:Miniature Horse|Equus caballus|Europe / USA|70–110 kg|25–35 y|Domestic|Some are trained as guide animals.
farm:Alpaca|Vicugna pacos|Andes, South America|48–90 kg|15–20 y|Domestic|Hums to communicate; fleece has no lanolin.
farm:Llama|Lama glama|Andes, South America|130–200 kg|15–25 y|Domestic|Used as livestock guardians against coyotes.
farm:Babydoll Southdown Sheep|Ovis aries|England|25–45 kg|12–14 y|Domestic|Too short to reach grapes — used as vineyard weeders.
farm:Miniature Donkey|Equus asinus|Mediterranean (Sicily & Sardinia)|90–200 kg|25–35 y|Domestic|Donkeys never forget a place or a friend.
exotic:Capybara|Hydrochoerus hydrochaeris|South America|35–66 kg|8–10 y|Least Concern|Other animals happily sit on capybaras.
exotic:Red Panda|Ailurus fulgens|Himalaya & southwest China|3–6 kg|8–10 y|Endangered|Not related to giant pandas — it has its own family.
exotic:Asian Small-clawed Otter|Aonyx cinereus|South & Southeast Asia|1–5 kg|10–16 y|Vulnerable|The smallest otter; families mate for life.
exotic:Striped Skunk|Mephitis mephitis|North America|1.2–5 kg|2–4 y wild|Least Concern|Can spray accurately up to 3 m.
exotic:Bennett's Wallaby|Notamacropus rufogriseus|Tasmania & southeast Australia|14–19 kg|9–15 y|Least Concern|Joeys stay in the pouch for about 9 months.
exotic:Kinkajou|Potos flavus|Central & South America|1.4–4.6 kg|20–25 y|Least Concern|Has a 13 cm tongue for licking nectar.
exotic:Coatimundi|Nasua narica|Southwest USA to South America|4–6 kg|7–14 y|Least Concern|Can rotate its ankles to climb down trees head-first.
exotic:Meerkat|Suricata suricatta|Southern Africa|0.6–1 kg|12–14 y|Least Concern|Takes turns standing guard while the group forages.`;

  const BREED = {};
  for (const l of CAT.split('\n')) { const [n, o, kg, y, f] = l.split('|'); BREED['cat:' + n] = { origin: o, weight: kg + ' kg', life: y + ' years', fact: f }; }
  for (const l of DOG.split('\n')) { const [n, o, kg, y, grp, f] = l.split('|'); BREED['dog:' + n] = { origin: o, weight: kg + ' kg', life: y + ' years', group: grp, fact: f }; }
  for (const l of OTHER.split('\n')) { const [key, a, b, c, d, e, f] = l.split('|'); const [sp, name] = key.split(':');
    if (sp === 'rabbit' || sp === 'guinea') BREED[sp + ':' + name] = { origin: a, weight: b, life: c, group: d, fact: e };
    else BREED[sp + ':' + name] = { sci: a, origin: b, weight: c, life: d, status: e, fact: f }; }
  PS.SPECIES_INFO = SPECIES_INFO; PS.BREED_INFO = BREED;
  PS.breedInfo = (sp, name) => BREED[sp + ':' + name] || null;
})(window.PS);
