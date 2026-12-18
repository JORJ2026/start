/* KEPT — Field Guide data: real-world education on every species and (for cats and dogs) every breed.
   Figures are typical ranges and approximate. Breed lines: Name|Origin|kg|years|Temperament|Note */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const G = (D.guide = { species: {}, cat: {}, dog: {} });

  /* ---------------- species ---------------- */
  // life, size, diet, avoid, home, social, health[], tips[], facts[], wild, keep (real-life suitability)
  const S = (id, o) => { G.species[id] = o; };
  S('cat', { life: '12–18 years (indoor cats often 15+)', size: '3–7 kg', over: 'Domestic cats descend from the African wildcat and have lived beside people for about 10,000 years. They are obligate carnivores: they cannot make several nutrients (taurine, arachidonic acid, preformed vitamin A) from plants.',
    diet: 'Complete cat food, high in animal protein, ideally mostly wet to support kidneys. Fresh water always.', avoid: 'Onions, garlic, chives, grapes and raisins, chocolate, xylitol, alcohol, caffeine, raw dough, lilies (even pollen), and dog flea treatments containing permethrin.',
    home: 'A litter box per cat plus one, scratching posts, vertical space, hiding places, window perches. Keep indoors or supervised outdoors.', social: 'Often solitary hunters but bond strongly. Needs daily play that mimics hunting: stalk, chase, catch, then a meal.',
    health: ['Dental disease', 'Chronic kidney disease in older cats', 'Obesity and diabetes', 'Urinary blockages (especially males)', 'Hyperthyroidism in seniors', 'Fleas, worms, and respiratory infections'],
    tips: ['Annual vet check; senior cats twice a year', 'Neuter or spay: reduces roaming, spraying and some cancers', 'Never punish litter box problems: look for pain, stress or a dirty box', 'A slow blink is a friendly greeting'],
    facts: ['A cat’s whiskers are as wide as its body and help it judge gaps.', 'Cats sleep 12–16 hours a day.', 'A purr can be a sign of comfort, but cats also purr when in pain or stressed.', 'Cats have a collarbone that does not connect to other bones, so they fit through tight gaps.'],
    wild: 'Domestic cats are one of the most damaging invasive predators of birds and small mammals worldwide. The African wildcat itself is Least Concern but hybridisation is a threat.', keep: 'Excellent companion animals when given indoor enrichment. Adopt from shelters where you can.' });
  S('dog', { life: '10–14 years (small breeds longer, giants 7–10)', size: '2–90 kg depending on breed',
    over: 'Dogs were domesticated from wolves at least 15,000 years ago, the first species people ever tamed. Breeds were later shaped for herding, hunting, guarding, hauling and companionship. All dogs are one species with huge variation in size and shape.',
    diet: 'Complete dog food matched to age and size. Puppies of large breeds need controlled growth diets. Fresh water always. Use treats within about 10% of daily calories.', avoid: 'Chocolate, xylitol (birch sugar), grapes and raisins, onions, garlic, macadamia nuts, alcohol, cooked bones that splinter, corn on the cob, and avocado stones.',
    home: 'Secure garden or daily lead walks, a bed, chew toys, and a safe place to rest. Most dogs should not be left alone for more than 4–6 hours.', social: 'Highly social. Needs training, socialisation as a puppy and daily exercise tailored to the breed (from 20 minutes to 2+ hours).',
    health: ['Dental disease', 'Obesity and joint disease (hip and elbow dysplasia)', 'Ear infections in floppy-eared breeds', 'Bloat (gastric dilatation) in deep-chested breeds', 'Skin allergies', 'Heartworm, ticks and fleas'],
    tips: ['Reward-based training works best and builds trust', 'Vaccinate, microchip and register', 'Match breed energy to your lifestyle', 'Never leave a dog in a parked car'],
    facts: ['A dog’s sense of smell is thousands of times more sensitive than ours.', 'Dogs can learn hundreds of words and many read human pointing and gaze.', 'Puppies are born blind and deaf and open their eyes after about two weeks.', 'A wagging tail to the right is generally linked to positive feelings, to the left to wariness.'],
    wild: 'The grey wolf is Least Concern globally but persecuted locally. Free-roaming dogs can threaten wildlife and spread disease.', keep: 'Wonderful companions, but a long and costly commitment. Choose a breed that fits your home, and consider adopting.' });
  S('raccoon', { life: '2–3 years in the wild, up to 15–20 in captivity', size: '4–9 kg', over: 'North American omnivores with dexterous front paws they use to feel and “dabble” with food. Nocturnal, extremely clever and able to open latches and jars.',
    diet: 'Varied: fruit, vegetables, eggs, cooked meat, insects, fish. Dry kibble made for omnivores as a base.', avoid: 'Sugary and salty foods, chocolate, caffeine, onions, alcohol, raw meat (parasites).',
    home: 'Large secure enclosure; they destroy furniture and open doors. Puzzle feeders and water to dabble in.', social: 'Curious and destructive when bored; become aggressive when mature and can bite hard.',
    health: ['Raccoon roundworm (dangerous to people)', 'Rabies carriers; no approved vaccine for them', 'Canine distemper', 'Obesity in captivity'], tips: ['Wild raccoons should never be fed or handled', 'Report sick or tame-acting wild animals to wildlife officials'],
    facts: ['“Raccoon” comes from a Powhatan word meaning “one who rubs, scrubs and scratches with its hands”.', 'Their paws have about 100,000 nerve endings.', 'The mask helps cut glare and sharpens night vision.'], wild: 'Common (Least Concern) and thriving in cities across North America and parts of Europe and Japan where they are invasive.', keep: 'Illegal or restricted in many places. Poor pets: destructive, can carry rabies and roundworm. Support wildlife rehabilitators instead.' });
  S('weasel', { life: '5–10 years', size: '0.5–2 kg', over: 'Mustelids: long, slender, fast predators. Domestic ferrets (descended from the European polecat) are the pet form. Famous for “weasel war dance” when excited.',
    diet: 'Strict carnivores with very short guts: high-protein, high-fat ferret food or whole-prey. Feed several times a day.', avoid: 'Sugar, fruit, vegetables, dairy, and bread: they cannot digest plant matter and get insulinoma.',
    home: 'Multi-level cage plus daily out-of-cage time in a ferret-proofed room; they squeeze through tiny holes and steal small items.', social: 'Playful and social; best kept in pairs. Sleep up to 14–18 hours a day.',
    health: ['Adrenal disease', 'Insulinoma (pancreatic tumours)', 'Heart disease', 'Intestinal blockages from swallowed foam or rubber'], tips: ['Ferret-proof the home', 'Vaccinate against distemper and rabies where available', 'Neutering reduces odour'],
    facts: ['Ferrets have been used to hunt rabbits for 2,000 years.', 'A group of ferrets is called a business.', 'Ferrets hoard shiny or soft items in secret stashes.'], wild: 'European polecats are Least Concern; the black-footed ferret was once extinct in the wild and has been reintroduced.', keep: 'Legal in most places (banned in some, like California and Hawaii). Smelly, energetic and demanding, but affectionate.' });
  S('possum', { life: '1–2 years wild, 2–4 in captivity', size: '2–5 kg', over: 'Virginia opossums are North America’s only marsupials. Females carry young in a pouch. “Playing possum” is an involuntary fainting-like state, not an act.',
    diet: 'Omnivore: insects, small animals, fruit, vegetables, carrion. In captivity, balanced diets with calcium supplementation.', avoid: 'Pet food with excess fat, processed foods, chocolate, and dairy.',
    home: 'Quiet, large enclosure with hiding space; they are nocturnal and solitary.', social: 'Solitary. Shy; hiss with open mouth when threatened.',
    health: ['Metabolic bone disease from poor calcium', 'Short lifespans', 'Parasites'], tips: ['Do not touch wild possums; contact a rehabber if one is injured', 'Possums eat ticks and are great for pest control'],
    facts: ['Opossums have 50 teeth, more than any other North American mammal.', 'They are highly resistant to snake venom and rabies.', 'Babies (joeys) are smaller than a honeybee at birth.'], wild: 'Common (Least Concern) and expanding across North America.', keep: 'Wild animals with short lives. Best left to wildlife rehabilitation centres.' });
  S('deer', { life: '6–14 years', size: '45–135 kg', over: 'Hoofed ruminants. Males (bucks) grow and shed antlers every year. Fawns are born spotted and scentless, and mothers leave them hidden for hours to avoid attracting predators.',
    diet: 'Browsers: leaves, twigs, buds, acorns, grasses, fruit. Ruminant stomach with four chambers.', avoid: 'Bread, corn-heavy feed, and sudden diet changes, which can kill them.',
    home: 'Real deer need very large, fenced land. Skittish animals that panic easily.', social: 'Herd animals; does and fawns form groups, bucks are solitary or in bachelor groups.',
    health: ['Chronic wasting disease', 'Ticks and Lyme disease carriers', 'Stress-related shock'], tips: ['Never touch a fawn you find: its mother is nearby', 'Drive carefully at dawn and dusk when deer cross roads'],
    facts: ['Antlers are shed and regrown each year: one of the fastest-growing tissues in mammals.', 'Deer can jump 2 metres high and run 60 km/h.', 'A deer’s eyes sit on the sides of its head, giving nearly 300° of vision.'], wild: 'White-tailed deer are abundant; many other deer species are threatened by habitat loss.', keep: 'Not pets. Legal restrictions apply and they suffer in captivity.' });
  S('bird', { life: '3–80 years depending on species', size: '12 g–1.5 kg', over: 'Birds are living dinosaurs. Pet birds range from finches and budgerigars to cockatiels, conures and large parrots that can outlive their owners. Many are excellent mimics.',
    diet: 'Pelleted diet plus vegetables and some fruit; seed-only diets cause fatty liver and deficiencies.', avoid: 'Avocado, chocolate, caffeine, alcohol, salt, onions and garlic, fruit pits, and non-stick (PTFE) fumes which can kill birds in minutes.',
    home: 'Largest cage you can afford, perches of varied widths, foraging toys, and 10–12 hours of darkness for sleep. Out-of-cage time daily.', social: 'Flock animals: lonely birds can pluck feathers or scream. Need attention and mental stimulation daily.',
    health: ['Psittacosis (parrot fever)', 'Feather plucking from stress', 'Respiratory infections', 'Egg binding', 'Fatty liver disease'], tips: ['Avoid draughts and aerosol sprays', 'Provide cuttlebone or mineral blocks', 'Clip nails or have an avian vet do it'],
    facts: ['African grey parrots can learn hundreds of words and understand context.', 'Birds have hollow, air-filled bones and a one-way breathing system.', 'Budgerigars come from Australia, where they live in flocks of thousands.'], wild: 'About 1 in 8 bird species is threatened; the wild parrot trade harms many parrots. Buy only captive-bred.', keep: 'Smaller birds are manageable, but large parrots are loud, long-lived and demanding. Adopt from rescues.' });
  S('squirrel', { life: '5–10 years wild, 10–20 captive', size: '0.2–1 kg', over: 'Tree squirrels, ground squirrels and flying squirrels are rodents. Their incisors never stop growing. They scatter-hoard thousands of nuts and forget many, which plants forests.',
    diet: 'Nuts (in moderation), seeds, fruit, vegetables, tree buds, fungi. Calcium is essential.', avoid: 'Chocolate, sugar, salty snacks, bread, and processed human foods.',
    home: 'Very large tall aviary-style enclosure; they need climbing space and branches.', social: 'Mostly solitary; flying squirrels are social.',
    health: ['Metabolic bone disease', 'Overgrown teeth', 'Obesity from nut-heavy diets'], tips: ['Wild squirrels should not be tamed', 'Provide natural branches to chew'],
    facts: ['Squirrels can descend head-first because their ankles rotate 180°.', 'Many tree squirrels build a drey (leaf nest) and also use tree holes.', 'They sometimes “fake bury” nuts to fool watching thieves.'], wild: 'Most are Least Concern; some (Eastern grey) are invasive in Europe, pushing out red squirrels.', keep: 'Not recommended as pets; wild squirrels are best admired from afar.' });
  S('mouse', { life: '1.5–3 years', size: '20–40 g', over: 'Fancy mice descend from the house mouse. They are small, social, mostly nocturnal and communicate partly in ultrasound.',
    diet: 'Lab block or quality mouse mix, small portions of vegetables and the occasional protein treat.', avoid: 'Citrus, chocolate, caffeine, raw beans, sticky foods, and onions.',
    home: 'Wheel with solid surface, deep bedding to burrow, chew toys, hideouts, and a large tank or wire cage.', social: 'Females thrive in groups; males often fight unless raised together.',
    health: ['Respiratory infections', 'Tumours', 'Mites', 'Overgrown teeth'], tips: ['Spot-clean daily, full clean every 1–2 weeks', 'Handle gently and let them sniff first'],
    facts: ['A mouse’s heart beats about 500–700 times per minute.', 'Mice sing ultrasonic songs when courting.', 'Their teeth never stop growing.'], wild: 'House mice are widespread invasive pests; many wild mouse species are Least Concern.', keep: 'Easy, cheap and fun to watch, but short-lived.' });
  S('rat', { life: '2–3 years', size: '250–600 g', over: 'Fancy rats are very intelligent, social rodents that learn tricks, recognise their names and laugh when tickled (ultrasonic chirps).',
    diet: 'Lab blocks plus fresh vegetables and fruit; occasional protein.', avoid: 'Citrus for males (limonene), raw sweet potato, chocolate, caffeine, and sticky foods.',
    home: 'Tall multi-level cage with hammocks, ropes and daily free-roam; no wheel with open rungs.', social: 'Always keep in same-sex groups.',
    health: ['Respiratory disease (mycoplasma)', 'Mammary tumours in females', 'Pituitary tumours', 'Mites'], tips: ['Handle daily to build trust', 'Offer foraging and puzzle toys'],
    facts: ['Rats groom and play-fight and can show empathy toward cage mates.', 'They are excellent at learning mazes.', 'Rats do not vomit.'], wild: 'Wild rats are common worldwide. Black rats spread plague historically, and rats are important invasive pests on islands.', keep: 'Wonderful pets for people who commit to daily handling.' });
  S('fish', { life: '2–25+ years (koi can exceed 40)', size: '2 cm–90 cm', over: 'Pet fish are freshwater or marine. Success depends on water quality: the nitrogen cycle turns toxic ammonia into nitrite and then less toxic nitrate with beneficial bacteria.',
    diet: 'Species-specific flakes, pellets, frozen or live foods. Feed a little once or twice a day: what is eaten in 2 minutes.', avoid: 'Overfeeding (the number one killer), human foods, and mixing incompatible species.',
    home: 'Cycled tank with filter, heater for tropical fish, test kit and dechlorinator. Do not add fish to an uncycled tank.', social: 'Check compatibility: some are shoaling, some territorial. Betta males fight.',
    health: ['Ich (white spot)', 'Fin rot', 'Swim bladder disease', 'Ammonia and nitrite poisoning'], tips: ['Do weekly partial water changes of 20–30%', 'Quarantine new fish for 2–4 weeks', 'Test water weekly'],
    facts: ['Bettas have a labyrinth organ to breathe air.', 'Goldfish can remember things for months and recognise people.', 'Some fish can change sex.'], wild: 'Many ornamental species are threatened by collection or habitat loss; prefer captive-bred.', keep: 'Great for beginners if the tank is cycled, but not low-effort.' });
  S('hamster', { life: '2–3 years', size: '25–150 g', over: 'Hamsters are solitary, nocturnal burrowing rodents. Syrian hamsters live alone; dwarf species may tolerate partners only if raised together, and often still fight.',
    diet: 'Hamster mix or pellets, a bit of fresh vegetables, and protein like mealworms.', avoid: 'Citrus, onions, garlic, raw beans, chocolate, almonds, and sticky foods that cling to cheek pouches.',
    home: 'At least 80 cm × 50 cm cage with 20+ cm deep bedding, a large wheel (about 28 cm for Syrians), sand bath and hides.', social: 'Housed alone (Syrians). Wake at dusk; do not wake them in the day.',
    health: ['Wet tail (diarrhoea)', 'Tumours', 'Overgrown teeth', 'Cheek pouch impaction'], tips: ['Let them wake naturally before handling', 'Spot-clean often'],
    facts: ['Hamsters can stuff cheek pouches with food equal to half their body weight.', 'Syrian hamsters were found in 1930 in Syria, and all pets descend from a single litter.', 'They can run up to 8 km per night on a wheel.'], wild: 'The Syrian hamster is Endangered in the wild.', keep: 'Good first pets for older children, but short-lived and nocturnal.' });
  S('snake', { life: '10–30 years', size: '0.3–100 kg', over: 'Snakes are carnivorous reptiles that swallow prey whole. They are ectotherms: they depend on heat gradients in the enclosure to digest and stay healthy.',
    diet: 'Frozen-thawed rodents or other whole prey sized to the snake’s widest body point, every 1–3 weeks.', avoid: 'Live prey (can injure the snake) and feeding after handling or when cold.',
    home: 'Secure, escape-proof enclosure with a warm side (28–32 °C) and a cool side, hides on both sides, correct humidity, and water bowl.', social: 'Solitary. Handling should be calm and limited after meals.',
    health: ['Respiratory infections from low temperature or high humidity', 'Mites', 'Mouth rot', 'Incomplete sheds'], tips: ['Do not handle for 48 hours after a meal', 'Provide a humid hide during shedding', 'Use a thermostat to avoid burns'],
    facts: ['Snakes smell with their tongue by flicking particles to the Jacobson’s organ.', 'A snake’s jaws are connected by flexible ligaments so it can swallow large prey.', 'Snakes have no eyelids and see through a clear scale called a brille.'], wild: 'About one in five reptile species is threatened with extinction; buy captive-bred.', keep: 'Quiet and clean, but needs a lifetime of specialised husbandry. Large constrictors are a risk.' });
  S('chinchilla', { life: '10–20 years', size: '400–800 g', over: 'Native to the Andes. Their fur is the densest of any land mammal (about 60 hairs per follicle), so they cannot get wet and take dust baths to stay clean.',
    diet: 'Unlimited good hay (timothy) and chinchilla pellets; very few treats.', avoid: 'Fruit, nuts, seeds, sugary treats, and anything wet.',
    home: 'Tall, cool, well-ventilated multi-level cage kept below 21 °C; a dust bath for 10–15 minutes several times a week; chew wood and a solid wheel.', social: 'Crepuscular. Bond with partners and need space to jump.',
    health: ['Heat stroke above 25–27 °C', 'Overgrown teeth', 'Fur slip when frightened', 'Gut stasis'], tips: ['Never bathe in water', 'Keep room cool and dry', 'Provide chew sticks'],
    facts: ['Chinchillas can jump 1.8 metres high.', 'They release patches of fur when grabbed.', 'They are named after the Chincha people of the Andes.'], wild: 'Both wild species are Endangered or Critically Endangered due to the fur trade.', keep: 'Long-lived, delicate pets requiring cool temperatures.' });
  S('monkey', { life: '15–40 years', size: '0.1–35 kg', over: 'Monkeys are primates with tails (Old World and New World species). They live in complex social groups and use tools and communication.',
    diet: 'Primate chow, vegetables, fruits, protein and browse; New World species also need vitamin D3.', avoid: 'Processed foods, sugar and unripe fruit; they are prone to diabetes.',
    home: 'Huge enclosures with climbing and enrichment, and trained veterinary care. Most species need group living.', social: 'Highly social; lonely monkeys suffer severe psychological damage.',
    health: ['Zoonotic diseases (herpes B in macaques, which is fatal to humans)', 'Obesity and diabetes', 'Metabolic bone disease'], tips: ['Wild primates are not pets', 'Support accredited sanctuaries'],
    facts: ['Capuchins use stones as tools to crack nuts.', 'Many monkeys have cheek pouches or specialised stomachs.', 'Pygmy marmosets are the smallest monkeys at around 100–140 g.'], wild: 'Roughly 60% of primate species are threatened or endangered.', keep: 'Not suitable as pets: they are dangerous, destructive, long-lived and highly social. Illegal in many places.' });
  S('ape', { life: '35–60 years', size: '35–200 kg', over: 'Apes lack tails and include gibbons (lesser apes) and great apes: orangutans, gorillas, chimpanzees, bonobos and humans. They share 96–99% of our DNA.',
    diet: 'Fruit, leaves, shoots, insects, and for chimpanzees occasional meat. Naturally high in fibre.', avoid: 'Processed human foods and sweets.',
    home: 'They need huge naturalistic spaces and groups; many countries ban private ownership.', social: 'Extremely social and intelligent; use tools, learn signs and have culture.',
    health: ['Respiratory diseases from humans', 'Heart disease', 'Obesity'], tips: ['Support conservation efforts', 'Avoid photo-op primates'],
    facts: ['Chimpanzees use sticks to fish termites.', 'Gorillas rarely drink water, getting it from food.', 'Orangutan means “person of the forest”.'], wild: 'All great apes are Endangered or Critically Endangered in the wild.', keep: 'Never appropriate as pets: dangerous when mature, intelligent, and legally protected.' });
  S('lemur', { life: '15–30 years', size: '30 g–7 kg', over: 'Lemurs live only on Madagascar. Ring-tailed lemurs are female-dominated and sunbathe in a “yoga” pose. They are prosimians, an ancient primate branch.',
    diet: 'Fruit, leaves, flowers and insects; zoo diets limit sugar.', avoid: 'Sugary fruit, processed human food.', home: 'Large, warm, climbing enclosures; zoo-level care needed.', social: 'Live in groups with strong hierarchy and scent marking.',
    health: ['Diabetes and obesity', 'Hemochromatosis (iron storage)', 'Parasites'], tips: ['Visit accredited zoos or sanctuaries', 'Support Madagascar conservation'],
    facts: ['Ring-tailed lemurs have “stink fights” using scent glands.', 'The mouse lemur is among the smallest primates (about 30 g).', 'Lemurs evolved in isolation for around 50 million years.'], wild: 'Over 90% of lemur species are threatened, the most threatened mammal group on Earth.', keep: 'Not pets: protected, specialised animals.' });
  S('rabbit', { life: '8–12 years', size: '1–7 kg', over: 'Rabbits are crepuscular, social prey animals. Their teeth never stop growing and their digestive system needs constant fibre. They eat cecotropes (special droppings) to absorb nutrients.',
    diet: 'About 85% unlimited grass hay, a daily handful of leafy greens, limited pellets, and tiny treats.', avoid: 'Iceberg lettuce, muesli mixes, sugary treats, rhubarb, onions, potato, avocado, and chocolate.',
    home: 'Spacious pen at least 3 m × 2 m plus daily exercise; hide boxes, chew toys, and never a small hutch alone. Indoor housing is safest.', social: 'Bond with other neutered rabbits. Do not leave alone for long.',
    health: ['Gut stasis (emergency)', 'Dental disease', 'Flystrike', 'Myxomatosis and RHD (vaccinate)', 'Snuffles'], tips: ['Vaccinate annually', 'If a rabbit stops eating, see a vet immediately', 'Neuter to reduce aggression and cancers'],
    facts: ['Rabbits “binky”: they jump and twist when happy.', 'They can see nearly 360°.', 'A rabbit’s teeth grow about 3 mm per week.'], wild: 'European rabbits are Endangered in their native Iberia but invasive pests in Australia.', keep: 'Sociable, quiet, intelligent pets, but costly and often misunderstood. Not good “starter pets” for small children.' });
  S('guineapig', { life: '5–8 years', size: '700–1200 g', over: 'Guinea pigs (cavies) come from the Andes, are very social and vocal (wheeking, rumbling). They cannot make vitamin C and need it daily.',
    diet: 'Unlimited hay, fresh vegetables rich in vitamin C (peppers, kale), and plain pellets with vitamin C.', avoid: 'Iceberg lettuce, muesli mixes, onions, potato, chocolate, and dairy.',
    home: 'At least 120 cm × 60 cm indoor cage for two, with hiding houses, hay racks and no wire flooring.', social: 'Always keep in pairs or groups of the same sex or neutered.',
    health: ['Scurvy (vitamin C deficiency)', 'Dental disease', 'Bumblefoot', 'Respiratory infections', 'Mites'], tips: ['Offer vitamin C vegetables daily', 'Give floor time daily', 'Trim nails monthly'],
    facts: ['They “popcorn” (jump) when happy.', 'Guinea pigs are neither from Guinea nor pigs.', 'Babies are born with open eyes and fur.'], wild: 'Domestic guinea pigs are descended from wild cavies in the Andes, where they are still eaten.', keep: 'Gentle, social pets but need a partner and daily care.' });
  S('hedgehog', { life: '3–6 years', size: '300–600 g', over: 'African pygmy hedgehogs are solitary, nocturnal insectivores. They “anoint” by foaming saliva onto spines when they meet a new smell.',
    diet: 'High-quality insectivore or cat kibble plus mealworms, crickets and waxworms (in moderation).', avoid: 'Fruit in large amounts, milk, nuts, seeds, and raw meat.',
    home: 'Warm room at 22–27 °C, big solid-floor cage, a large wheel, and a hide.', social: 'Solitary.',
    health: ['Wobbly hedgehog syndrome', 'Obesity', 'Mites', 'Skin issues'], tips: ['Handle gently at night', 'Keep temperature steady to prevent hibernation attempts'],
    facts: ['A hedgehog has around 5,000–7,000 spines.', 'They curl into a ball with special muscles.', 'Wild European hedgehogs are declining due to roads and habitat loss.'], wild: 'The European hedgehog is Near Threatened; garden gaps help.', keep: 'Quiet but needs warmth and patience; not cuddly.' });
  S('fox', { life: '3 years wild, 10–14 in captivity', size: '3–10 kg', over: 'Foxes are canids with vertical pupils like cats. Red foxes pounce into snow to catch prey, using the Earth’s magnetic field to aim.',
    diet: 'Omnivores: small mammals, birds, insects, fruit. Captive diets use balanced carnivore foods.', avoid: 'Chocolate, grapes, onions, and sweets.', home: 'Large secure enclosures and digging space.', social: 'Pairs or family groups; strong scent.',
    health: ['Mange', 'Parasites', 'Rabies in some regions'], tips: ['Wild foxes should not be fed', 'Keep chickens secured at night'],
    facts: ['Foxes can hear a mouse squeak from 100 m away.', 'The Russian domesticated silver fox experiment created tame, dog-like foxes in 50 years.', 'Fennec foxes have huge ears for heat release.'], wild: 'Red foxes are Least Concern; many other foxes are threatened.', keep: 'Not suitable for most homes: smelly, destructive and often illegal.' });
  S('skunk', { life: '4–7 years wild, up to 10 captive', size: '1.5–6 kg', over: 'Skunks spray a sulphur-based musk up to 3 m as a last-resort defence. They warn first by stamping, hissing and raising their tail.',
    diet: 'Omnivores: insects, small animals, fruit, vegetables.', avoid: 'Chocolate, sugary foods and onions.', home: 'Secure room with digging substrate; most owners have scent glands removed (controversial).', social: 'Solitary or small groups.',
    health: ['Rabies carriers', 'Obesity', 'Roundworm'], tips: ['Never corner a wild skunk', 'Tomato juice does not neutralise the smell: use hydrogen peroxide, baking soda and dish soap'],
    facts: ['Skunks are immune to some snake venom.', 'Spotted skunks do handstands before spraying.', 'They eat many pest insects and rodents.'], wild: 'Most species are Least Concern.', keep: 'Illegal in many places; not recommended.' });
  S('otter', { life: '10–15 years', size: '3–30 kg', over: 'Otters are mustelids with the densest fur of any animal (up to 1 million hairs per square inch for sea otters). They use tools: sea otters crack shellfish with rocks.',
    diet: 'Fish, crustaceans, frogs, and shellfish; need several kg a week.', avoid: 'Anything processed.', home: 'A large pool with clean water, land area and enrichment; very expensive.', social: 'Social; hold hands while sleeping to avoid drifting apart (sea otters).',
    health: ['Parasites', 'Dental disease', 'Skin issues from poor water'], tips: ['Support otter conservation and anti-pollution efforts'],
    facts: ['Sea otters have a favourite rock they keep in a pouch of loose skin.', 'Otters eat up to 25% of their weight daily.', 'Their fur needs constant grooming to stay waterproof.'], wild: 'Sea otters are Endangered; river otters recovering in many areas.', keep: 'Not pets: demanding, destructive and often illegal.' });
  S('sloth', { life: '20–30+ years', size: '3.5–6 kg', over: 'Tree sloths are the slowest mammals. A slow metabolism and algae growing in their fur camouflage them. They descend to the ground about once a week to defecate.',
    diet: 'Leaves, flowers and buds: low calorie, slow digestion (up to a month).', avoid: 'Sugar, fruit and processed foods.', home: 'Warm, humid, tall space with branches (zoo or sanctuary level).', social: 'Solitary.',
    health: ['Cold stress', 'Pneumonia', 'Digestive problems'], tips: ['Never take sloths from the wild', 'Support rescue centres and corridors'],
    facts: ['Sloths can hold their breath for 40 minutes.', 'They have extra neck vertebrae and can turn their head 270°.', 'Moths live in their fur.'], wild: 'Pygmy three-toed sloths are Critically Endangered; others are Vulnerable to Least Concern.', keep: 'Not pets: fragile, specialised and illegal to trade.' });
  S('pig', { life: '12–18 years', size: '30–120 kg', over: 'Pigs are among the most intelligent animals, rivalling dogs and some primates. Mini pigs usually grow to 40–80 kg, far bigger than people expect.',
    diet: 'Pig-specific pellets and vegetables; they are prone to obesity.', avoid: 'Salty, sugary foods and pet food.', home: 'Yard to root, mud or water to cool off, shelter; they cannot sweat.', social: 'Social and trainable; can be destructive when bored.',
    health: ['Obesity', 'Arthritis', 'Overgrown hooves', 'Sunburn'], tips: ['Offer rooting areas', 'Check local zoning laws'],
    facts: ['Pigs cannot sweat, which is why they wallow.', 'They can recognise their names and learn to play simple video games.', 'Pigs dream.'], wild: 'Wild boar are widespread; some island pigs are endangered.', keep: 'Smart, but needs space and a long-term plan; many mini pigs are abandoned.' });
  S('goat', { life: '10–15 years', size: '20–100 kg', over: 'Goats are curious, agile ruminants. Their rectangular pupils give wide-angle vision. They are browsers that eat leaves and shrubs more than grass.',
    diet: 'Hay, browse, and goat mineral; limited grain.', avoid: 'Rhododendron, azalea, cherry leaves, yew, and moldy hay.', home: 'Secure fencing, shelter, climbing structures; they escape easily.', social: 'Herd animals: never keep one alone.',
    health: ['Worms (Haemonchus)', 'Hoof rot', 'Bloat', 'Urinary stones in males'], tips: ['Trim hooves regularly', 'Pair with another goat'],
    facts: ['Goats can climb trees.', 'They have accents: kids copy their herd’s calls.', 'Goats were among the first domesticated animals, about 10,000 years ago.'], wild: 'Domestic goats descend from the bezoar ibex.', keep: 'Fun, but they need space, company and fencing.' });
  S('exotic', { life: 'Varies', size: 'Varies', over: 'A mix of unusual species. Many exotic animals do poorly in captivity because their needs for space, diet and social structure cannot be met.',
    diet: 'Species-specific; consult an exotic-animal vet.', avoid: 'Assume human food is unsafe.', home: 'Often expert-level enclosures.', social: 'Varies.', health: ['Metabolic bone disease', 'Stress', 'Zoonoses'], tips: ['Research legality and welfare before ever buying', 'Support sanctuaries instead of the exotic pet trade'],
    facts: ['The exotic pet trade is one of the largest drivers of wildlife loss.'], wild: 'Varies; many are threatened.', keep: 'In real life, most exotic animals should not be kept as pets.' });

  /* ---------------- breed tables ---------------- */
  const parse = (tbl, store) => tbl.trim().split('\n').forEach(l => { const p = l.split('|'); store[p[0].trim()] = { origin: p[1], kg: p[2], yrs: p[3], temper: p[4], note: p[5] || '' }; });
  parse(`
Domestic Shorthair|Worldwide (mixed ancestry)|3.5-5.5|13-17|Varied, adaptable|Not a breed: genetic variety gives hardy cats
Domestic Longhair|Worldwide (mixed ancestry)|3.5-6|12-16|Varied, easygoing|Long coat needs regular combing
Abyssinian|Britain (Egyptian-style lines)|3-5|12-15|Active, curious, climbs|Ticked coat; check for PRA and kidney amyloidosis
Aegean|Greece (Cyclades)|3-4.5|12-16|Social, vocal, playful|Natural breed with bicolour semi-long coat
American Bobtail|USA|3-7|13-15|Dog-like, loyal, smart|Natural short tail; robust
American Curl|USA (California, 1981)|2.5-5|13-16|Affectionate, people-oriented|Ears curl back from a dominant mutation; clean ears
American Shorthair|USA (colonial ship cats)|3.5-7|15-20|Calm, adaptable, good with children|Working mouser lines; watch weight
American Wirehair|USA (New York, 1966)|3.5-5.5|12-16|Playful, easygoing|Springy wiry coat from a spontaneous mutation
Arabian Mau|Arabian Peninsula|3-6|12-14|Energetic, social, vocal|Desert natural breed; heat tolerant
Asian|Britain (Burmese lines)|3-6|12-18|Playful, affectionate|Burmese-type body in many coats
Asian Semi-longhair|Britain (Burmilla lines)|3-6|12-16|Gentle, social|Silky semi-long coat (Tiffanie)
Australian Mist|Australia (1976)|3.5-6|15-18|Placid, tolerant|Spotted or marbled; bred as an indoor family cat
Balinese|USA (long-haired Siamese)|2.5-5|12-18|Vocal, clever, social|Silky coat with little undercoat
Bambino|USA (2005)|2-4|12-14|Playful, affectionate|Short-legged hairless cross; skin care needed
Bengal|USA (Asian leopard cat crosses)|4-7|12-16|High energy, loves water and climbing|Rosettes; screen for HCM and PRA
Birman|France (Burma legend)|3-6|12-16|Gentle, quiet, devoted|White gloves; semi-long silky coat
Bombay|USA (1950s)|3-5.5|12-16|Affectionate, attention-seeking|Black “mini panther” coat
Brazilian Shorthair|Brazil|3-5.5|12-16|Active, friendly|Landrace from street cats
British Longhair|Britain|4-8|12-17|Calm, undemanding|Dense plush coat
British Shorthair|Britain|4-8|12-17|Calm, dignified, independent|Dense blue coat; HCM and obesity risk
Burmese|Burma and USA|3.5-6|15-18|People-focused, bold|Muscular body; diabetes risk
Burmilla|Britain (1981)|3-6|12-15|Playful, gentle|Silver-shaded coat with dark eye-liner
California Spangled|USA (1980)|4-6|12-15|Active, affectionate|Spotted look without wild blood; very rare
Chantilly-Tiffany|USA|3-6|14-16|Quiet, chatty with owners|Semi-long chocolate coat
Chartreux|France|3-7|12-15|Quiet, sweet, observant|Blue-grey woolly coat, copper eyes
Chausie|Egypt and USA (jungle cat crosses)|4-8|12-14|High energy, athletic|Wild ancestry; needs space
Colorpoint Shorthair|USA|3-5|12-15|Vocal, social|Siamese type in non-traditional point colours
Cornish Rex|England (1950)|2.5-4.5|11-15|Playful, warmth-seeking|Curly single coat; feels cold easily
Cymric|Isle of Man lines (Canada)|3.5-6|8-14|Playful, loyal|Long-haired Manx; watch for spine issues
Cyprus|Cyprus|3-5|12-16|Active, affectionate|Landrace
Devon Rex|England (1960)|2.5-4.5|9-15|Mischievous, clingy|Pixie face; HCM and patellar luxation risks
Donskoy|Russia (Rostov-on-Don)|3-6|12-15|Affectionate, social|Hairless; protect from sun and cold
Dragon Li|China|3-6|12-15|Smart, active|Chinese tabby landrace
Dwelf|USA (2006)|2-3.5|12-15|Curious, playful|Hairless, short-legged, curled ears: experimental
Egyptian Mau|Egypt and Italy|3-5|12-16|Shy, loyal, fast|Naturally spotted; among the fastest domestic cats
European Shorthair|Europe|3.5-7|13-17|Hardy, easygoing|Old landrace
Exotic Shorthair|USA|3.5-7|12-15|Quiet, sweet|Flat-faced: breathing, tear ducts, PKD
Foldex|Canada|3-5|12-15|Gentle, quiet|Folded ears from the fold gene: joint risks
German Rex|Germany (1950)|2.5-4.5|12-16|Gentle, social|Soft curly coat
Havana Brown|England and USA|3-4.5|10-15|Curious, uses its paws|Rich chocolate colour
Highlander|USA (2004)|4-7|12-15|Social, playful|Curled ears and bobbed tail
Himalayan|USA|3.5-6|9-15|Docile, quiet|Colourpoint Persian: flat face, kidney issues
Japanese Bobtail|Japan|3-4.5|15-18|Active, talkative|Pom-pom tail; lucky-cat symbol
Javanese|USA|2.5-5|12-16|Chatty, clever|Colourpoint with a long coat
Kanaani|Israel|3-5|12-16|Active, intelligent|Looks wild but is fully domestic
Khao Manee|Thailand|3-5|10-15|Active, social|White coat, often odd-eyed; deafness risk
Kinkalow|USA|2-3.5|12-15|Playful, friendly|Short-legged with curled ears
Korat|Thailand|2.5-4.5|15-19|Gentle, intelligent|Silver-tipped blue coat; a good-luck cat
Korean Bobtail|Korea|3-5|12-15|Active, social|Short kinked tail
Korn Ja|Thailand|3-5|12-15|Active, vocal|Rare Thai natural breed
Kurilian Bobtail|Kuril Islands (Russia)|3-7|15-20|Gentle, intelligent|Short pom-pom tail
LaPerm|USA (Oregon, 1982)|3-5|12-15|Affectionate, lap-loving|Curly coat from a spontaneous mutation
Lambkin|USA|2-3.5|12-15|Friendly|Munchkin crossed with a curly breed
Lykoi|USA (Virginia, 2010)|3-5|12-15|Alert, hunting drive|Partly hairless “werewolf” look; sun care
Maine Coon|USA (Maine)|4-8|12-15|Gentle giant, dog-like|One of the largest breeds; HCM and hip dysplasia
Manx|Isle of Man|3.5-5.5|8-14|Playful, loyal|Tailless; spinal problems possible
Mekong Bobtail|Thailand and Russia|3-5|15-18|Social, loyal|Colourpoint with a short tail
Minskin|USA|2-3.5|12-15|Friendly|Short-legged, partly hairless
Minuet|USA|2-4|12-15|Playful, people-loving|Munchkin x Persian
Munchkin|USA (Louisiana, 1983)|2-4|12-14|Playful, curious|Short legs; possible spine and joint issues
Nebelung|USA (1980s)|3-5.5|15-18|Shy, gentle, loyal|Long blue coat; “cloud creature” in German
Neva Masquerade|Russia|4-9|12-16|Friendly, calm|Colourpoint Siberian
Norwegian Forest Cat|Norway|4-9|14-16|Gentle, independent, climbs|Waterproof double coat; HCM and GSD IV
Ocicat|USA (1964)|3-6|12-18|Social, outgoing|Spotted but entirely domestic
Ojos Azules|USA (New Mexico)|3-5|12-15|Friendly|Blue eyes; genetic concerns, very rare
Oregon Rex|USA|3-5|12-15|Gentle|Curly coat, extinct or rare
Oriental Bicolor|Thailand and USA|3-5|12-15|Vocal, social|Oriental body with white
Oriental Longhair|USA|3-5|12-15|Chatty, affectionate|Long coat on an Oriental body
Oriental Shorthair|USA|3-5|12-15|Vocal, demanding|Large ears and slender body
Persian|Iran (Persia)|3.5-7|10-17|Quiet, sweet, calm|Long coat needs daily grooming; PKD, breathing
Peterbald|Russia (1994)|3-5|12-15|Affectionate, vocal|Hairless to short coat; skin care
Pixie-bob|USA (Pacific Northwest)|4-8|13-15|Loyal, dog-like|Bobbed tail; polydactyl
Ragamuffin|USA|4.5-9|12-16|Docile, placid|Large relaxed cat
Ragdoll|USA (California, 1960s)|4.5-9|12-17|Docile, floppy when held|Large; HCM risk
Russian Blue|Russia (Arkhangelsk)|3-5.5|15-20|Reserved, loyal, quiet|Silvery blue coat, green eyes
Russian White|Russia|3-5.5|12-16|Reserved, loyal|White version of Russian Blue family
Savannah|USA (serval crosses)|5-11|12-20|Active, tall, loves water|Legal limits apply for early generations
Scottish Fold|Scotland (1961)|2.7-6|11-14|Sweet, quiet, adaptable|Folded ears linked to painful joint disease
Selkirk Rex|USA (Montana, 1987)|3-7|12-16|Patient, affectionate|Curly plush coat
Serengeti|USA|4-7|12-15|Active, vocal|Bengal x Oriental
Siamese|Thailand (Siam)|2.5-5.5|12-20|Vocal, social, clingy|Blue eyes; asthma and amyloidosis risk
Siberian|Russia|3.5-9|11-18|Playful, loyal, jumps|Often lower in Fel d1 allergen (not hypoallergenic)
Singapura|Singapore|2-3.5|12-15|Curious, playful|One of the smallest breeds
Snowshoe|USA (1960s)|3-5.5|12-14|Social, loyal|White “boots” on Siamese pattern
Sokoke|Kenya|3-5|12-15|Active, intelligent|Rare African natural breed
Somali|USA|3-5|11-16|Active, mischievous|Long-haired Abyssinian
Sphynx|Canada (1966)|3-5|8-14|Social, energetic|Hairless: weekly baths, sun care, HCM
Suphalak|Thailand|3-5|12-15|Active, friendly|Copper-coloured Thai cat
Thai|Thailand|3-5|12-15|Vocal, social|Traditional apple-headed Siamese
Tonkinese|Canada and USA|2.5-5.5|12-16|Playful, social|Siamese x Burmese
Toybob|Russia|1.5-3|12-15|Active, friendly|Tiny bobtail
Toyger|USA|3-5|12-15|Friendly, easygoing|Tiger-striped pattern
Turkish Angora|Turkey (Ankara)|2.5-5|12-18|Intelligent, active|Silky white often with odd eyes; ataxia risk in some lines
Turkish Van|Turkey (Lake Van)|3-8|12-17|Active, loves water|Van pattern of colour on head and tail
Turkish Vankedisi|Turkey (Lake Van)|3-8|12-17|Active, loves water|All-white Turkish Van
Ukrainian Levkoy|Ukraine|3-5|12-15|Intelligent|Hairless with folded ears; ear care
York Chocolate|USA (New York)|3-6|12-15|Friendly, easygoing|Chocolate-coloured long coat
Ussuri|Russia (Far East)|3-6|12-15|Hardy, active|Rare natural breed
Thai Lilac|Thailand|3-5|12-15|Vocal, social|Lilac-pointed Thai
Aphrodite Giant|Cyprus|4-8|12-16|Calm, gentle|Large landrace`, G.cat);

  parse(`
Labrador Retriever|Canada (Newfoundland)|25-36|10-12|Friendly, eager, outgoing|Hip and elbow dysplasia; obesity; exercise mad
German Shepherd|Germany|22-40|9-13|Loyal, confident, trainable|Herding and police dog; hip dysplasia
Golden Retriever|Scotland|25-34|10-12|Friendly, patient, gentle|Cancer risk; hip dysplasia
French Bulldog|France|8-14|10-12|Playful, adaptable, clownish|Flat-faced: breathing, heat intolerance
Bulldog|England|18-25|8-10|Docile, willful, friendly|Flat-faced: breathing, skin folds
Standard Poodle|Germany and France|20-32|12-15|Intelligent, active, proud|Low-shedding; bloat risk
Beagle|England|9-11|12-15|Merry, curious, nose-driven|Scent hound: loud baying; ear infections
Rottweiler|Germany|36-60|9-10|Loyal, confident, guardian|Powerful: needs training; joint and cancer risks
German Shorthaired Pointer|Germany|20-32|10-12|Energetic, eager, athletic|Needs heavy daily exercise
Dachshund|Germany|7-15|12-16|Bold, curious, stubborn|Back disease (IVDD); avoid stairs and jumping
Pembroke Welsh Corgi|Wales|10-14|12-14|Smart, bold, affectionate|Herding instincts; back problems
Australian Shepherd|USA|16-32|12-15|Intelligent, energetic, loyal|Needs a job; MDR1 gene sensitivity
Yorkshire Terrier|England|2-3|11-15|Feisty, brave, affectionate|Tiny; dental and tracheal collapse
Cavalier King Charles Spaniel|England|5-8|9-14|Gentle, affectionate, sociable|Mitral valve disease; syringomyelia
Doberman Pinscher|Germany|27-45|10-12|Loyal, alert, energetic|Heart disease (DCM); von Willebrand
Boxer|Germany|25-32|10-12|Playful, energetic, protective|Cancer and cardiomyopathy; flat face
Miniature Schnauzer|Germany|5-9|12-15|Alert, friendly, spirited|Pancreatitis; bearded
Cane Corso|Italy|40-50|9-12|Confident, protective, loyal|Large guardian; needs experienced owner
Great Dane|Germany|45-90|7-10|Gentle giant, patient|Bloat; short lifespan
Shih Tzu|Tibet and China|4-7|10-18|Affectionate, outgoing|Flat-faced; eyes and teeth need care
Siberian Husky|Siberia|16-27|12-14|Outgoing, mischievous, escape artist|High energy; sled dog; sheds heavily
Bernese Mountain Dog|Switzerland|32-50|7-10|Calm, affectionate, loyal|Cancer risk; shorter life
Pomeranian|Germany and Poland|1.5-3.5|12-16|Lively, bold, extroverted|Tiny; tracheal collapse; dental disease
Boston Terrier|USA|5-11|11-13|Friendly, lively, smart|Flat face; eye problems
Havanese|Cuba|3-6|14-16|Playful, outgoing, trainable|Long silky coat; cataracts
English Springer Spaniel|England|18-25|12-14|Eager, friendly, energetic|Ear infections; hip dysplasia
Shetland Sheepdog|Scotland (Shetland)|6-12|12-14|Alert, loyal, vocal|Herding; MDR1 gene sensitivity
Brittany|France|14-18|12-14|Energetic, agile, eager|Hunting spaniel; hip dysplasia
Cocker Spaniel|England|11-14|12-15|Happy, gentle, affectionate|Ear infections; eye disease
Border Collie|Scotland and England|14-20|12-15|Intelligent, driven, trainable|The classic herder: needs mental work
Belgian Malinois|Belgium|20-34|14-16|Intense, driven, loyal|Police and military dog; not for beginners
Chihuahua|Mexico|1.5-3|14-16|Alert, devoted, sassy|Tiny; dental disease; luxating patella
Basset Hound|France and Britain|20-30|10-12|Gentle, stubborn, scent-driven|Long ears and back; ear infections
English Mastiff|England|55-100|6-10|Gentle, dignified, protective|Giant: bloat, joint disease, drool
Bichon Frise|France and Belgium|5-9|14-15|Cheerful, curious, playful|Low-shedding; skin allergies
Maltese|Malta|2-4|12-15|Gentle, playful, affectionate|Long white coat; dental issues
Weimaraner|Germany|25-40|10-13|Fearless, friendly, obedient|Bloat; separation anxiety
Rough Collie|Scotland|20-29|12-14|Gentle, devoted, intelligent|MDR1 gene; eye disease
Newfoundland|Canada (Newfoundland)|45-70|9-10|Sweet, patient, rescue dog|Heavy drool; heart issues
Rhodesian Ridgeback|Southern Africa|30-41|10-12|Dignified, strong-willed|Ridge on back; lion-hunting history
West Highland White Terrier|Scotland|7-10|12-16|Cheerful, hardy, independent|Skin allergies; lung disease
Shiba Inu|Japan|8-11|13-16|Alert, independent, fastidious|“Shiba scream”; cat-like grooming
Bloodhound|Belgium and France|36-50|7-10|Gentle, stubborn, tireless tracker|Droopy: bloat and ear infections
Akita|Japan|30-55|10-13|Dignified, courageous, loyal|Hachiko; can be aggressive with dogs
Saint Bernard|Switzerland|55-80|8-10|Gentle, calm, patient|Alpine rescue; giant drool; heart disease
Bullmastiff|England|45-60|8-10|Calm, loyal, protective|Gamekeeper’s dog; bloat
Vizsla|Hungary|20-30|12-14|Affectionate, energetic, velcro dog|Needs lots of exercise
Whippet|England|9-18|12-15|Gentle, quiet, athletic|“Poor man’s racehorse”; feels cold
Samoyed|Siberia|16-30|12-14|Friendly, gentle, smiling|Thick white coat: heavy shedding
Pug|China|6-8|12-15|Charming, mischievous, loving|Flat-faced; eye and breathing problems
Dalmatian|Croatia (Dalmatia)|20-32|11-13|Energetic, outgoing, sensitive|Deafness; urinary stones
Papillon|France|3-5|13-16|Happy, alert, friendly|Butterfly ears; very clever
Bull Terrier|England|20-32|11-14|Playful, stubborn, clown|Egg-shaped head; skin problems
Alaskan Malamute|Alaska (USA)|34-45|10-14|Affectionate, strong, loves to pull|Sled hauler; heavy shedding
Great Pyrenees|France and Spain|36-60|10-12|Calm, patient, independent|Flock guardian; barks at night
Shar-Pei|China|16-25|8-12|Calm, independent, loyal|Wrinkled skin; fever syndrome
Scottish Terrier|Scotland|8-10|11-13|Independent, determined, dignified|Bladder cancer risk
Irish Setter|Ireland|24-32|12-15|Outgoing, sweet, active|Bloat; sensitive stomach
Chow Chow|China|20-32|9-15|Aloof, loyal, quiet|Blue-black tongue; heat sensitivity
Greyhound|Egypt and Britain|27-40|10-14|Gentle, quiet, couch potato|Fast to 70 km/h; sensitive to anaesthesia
Italian Greyhound|Italy|3-5|14-15|Sensitive, playful, sprinter|Very fragile; feels cold
Afghan Hound|Afghanistan|23-27|12-14|Dignified, aloof, independent|Long silky coat; sighthound
Basenji|Central Africa|9-11|12-16|Independent, curious, “barkless”|Yodels instead of barking; Fanconi syndrome
Jack Russell Terrier|England|5-8|13-16|Fearless, energetic, clever|Needs a job; escape artist
Australian Cattle Dog|Australia|14-23|12-16|Alert, tough, loyal|Heeler; needs vigorous work
Old English Sheepdog|England|27-45|10-12|Playful, adaptable, clownish|Heavy coat to groom
Portuguese Water Dog|Portugal|16-27|11-13|Adventurous, loyal, smart|Webbed feet; low-shedding
Leonberger|Germany|40-70|8-9|Gentle, affectionate, giant|Giant: heart disease
Irish Wolfhound|Ireland|40-69|6-8|Gentle, patient, tall|Tallest breed; heart disease, bloat
Dogue de Bordeaux|France|50-68|5-8|Loyal, affectionate, calm|Short-lived giant; heavy drool
Lhasa Apso|Tibet|5-8|12-15|Confident, alert, independent|Monastery watchdog; eye problems
Chinese Crested|China and Mexico|3-6|13-18|Alert, lively, affectionate|Hairless and powderpuff varieties
Xoloitzcuintli|Mexico|4-25|13-18|Calm, loyal, alert|Hairless, ancient Aztec breed
Peruvian Inca Orchid|Peru|4-23|11-12|Alert, loyal, athletic|Hairless sighthound
Puli|Hungary|10-15|10-15|Agile, devoted, active|Corded coat; herding
Komondor|Hungary|36-60|10-12|Calm, serious, guardian|Corded coat; flock guardian
Bedlington Terrier|England|8-10|12-14|Mild, lamb-like, spirited|Copper toxicosis
Borzoi|Russia|25-47|9-14|Quiet, aloof, elegant|Wolf-hunting sighthound
Saluki|Middle East|16-30|12-14|Gentle, independent, fast|Royal desert hound
Airedale Terrier|England|18-29|10-13|Friendly, clever, bold|“King of terriers”; needs hand stripping
Staffordshire Bull Terrier|England|11-17|12-14|Clever, brave, affectionate|“Nanny dog” reputation; strong
American Pit Bull Terrier|USA|14-27|12-14|Confident, eager, strong|Often misunderstood; legal restrictions in some places
American Staffordshire Terrier|USA|18-32|12-16|Confident, smart, good-natured|Strong; needs socialisation
Cardigan Welsh Corgi|Wales|11-17|12-15|Affectionate, loyal, watchful|Long tail; back problems
Keeshond|Netherlands|14-20|12-15|Friendly, bright, outgoing|“Smiling Dutchman”
Norwegian Elkhound|Norway|20-23|12-15|Bold, energetic, loyal|Elk hunter; hardy
Finnish Spitz|Finland|10-14|12-15|Lively, loyal, vocal|National dog of Finland; barks to point
Tibetan Mastiff|Tibet|45-72|10-14|Strong, aloof, protective|Giant guardian; heavy coat
Anatolian Shepherd|Turkey|40-64|11-13|Calm, independent, protective|Flock guardian
Belgian Tervuren|Belgium|20-30|12-14|Intelligent, energetic, protective|Long-haired shepherd
Bouvier des Flandres|Belgium and France|27-40|10-12|Gentle, loyal, protective|Rough shaggy coat
Giant Schnauzer|Germany|25-48|12-15|Strong, intelligent, loyal|Needs experienced owner
Toy Poodle|France and Germany|2-4|12-18|Smart, alert, active|Low-shedding; dental issues
Miniature Pinscher|Germany|3-5|12-16|Fearless, proud, energetic|“King of toys”; escape artist
Pekingese|China|3-6|12-14|Dignified, stubborn, loyal|Imperial lapdog; flat face
English Setter|England|20-36|10-12|Gentle, friendly, relaxed|Flecked coat; deafness
Coton de Tulear|Madagascar|3-6|14-16|Cheerful, gentle, playful|Cotton-soft coat
Catahoula Leopard Dog|USA (Louisiana)|16-37|10-14|Independent, protective|Merle coat, webbed feet; deafness
Czechoslovakian Wolfdog|Czechoslovakia|20-26|13-16|Alert, active, pack-minded|German Shepherd x Carpathian wolf
Black Mouth Cur|USA (southern)|18-45|12-16|Brave, loyal, versatile|Working hunter; strong prey drive`, G.dog);

  /* ---------------- risk rules ---------------- */
  const flat = /Persian|Exotic Shorthair|Himalayan|Bulldog|French Bulldog|Pug|Pekingese|Boston Terrier|Shih Tzu|Boxer|Cavalier|Bullmastiff|Dogue/i;
  const giant = /Great Dane|Mastiff|Saint Bernard|Newfoundland|Leonberger|Irish Wolfhound|Bernese|Great Pyrenees|Tibetan|Bloodhound|Cane Corso|Rottweiler|Anatolian|Dogue/i;
  const longback = /Dachshund|Corgi|Basset|Munchkin|Kinkalow|Bambino|Dwelf|Lambkin/i;
  const hairless = /Sphynx|Donskoy|Peterbald|Bambino|Dwelf|Minskin|Ukrainian|Xolo|Crested|Inca|Lykoi/i;
  const folded = /Scottish Fold|Foldex|Ukrainian|American Curl|Highlander/i;
  const hcm = /Maine Coon|Ragdoll|Bengal|Sphynx|Devon|British Shorthair|Norwegian|Siberian|Birman|Persian/i;
  D.guide.breedInfo = function (b) {
    const sp = D.speciesById[b.species], gs = G.species[b.species] || {};
    const t = (G[b.species] || {})[b.name];
    const out = { name: b.name, sp, gs, known: !!t, origin: t ? t.origin : 'Varies', kg: t ? t.kg : gs.size, yrs: t ? t.yrs : gs.life, temper: t ? t.temper : 'See the species notes', note: t ? t.note : '', care: [], health: [] };
    const name = b.name;
    if (b.coat === 'l' || /Long|Maine|Persian|Himalayan|Norwegian|Siberian|Ragdoll|Birman|Collie|Afghan|Samoyed|Havanese|Maltese|Lhasa|Shih/i.test(name)) out.care.push('Long or dense coat: brush several times a week to prevent mats. Daily for the longest coats.');
    else out.care.push('Short or medium coat: a weekly brush keeps the coat healthy and reduces shedding.');
    if (hairless.test(name) || b.coat === 'h') out.care.push('Hairless or near-hairless: needs sun protection, warmth and regular skin cleaning because skin oils are not absorbed by fur.');
    if (flat.test(name)) { out.health.push('Brachycephalic (flat-faced): can have trouble breathing, snoring, overheating and eye or skin-fold problems.'); out.care.push('Avoid heat and hard exercise; use a harness, not a collar.'); }
    if (giant.test(name)) { out.health.push('Giant breeds mature slowly and suffer joint disease, bloat and shorter lives. Feed large-breed growth diets and avoid over-exercise while growing.'); out.care.push('Plan for large food, vet and space costs.'); }
    if (longback.test(name)) { out.health.push('Long back or short legs: higher risk of spinal and joint disease. Keep slim and limit jumping.'); }
    if (folded.test(name)) out.health.push('Ear shape from a genetic mutation: check ears regularly. Folded ears are linked to painful cartilage and joint disease in some breeds.');
    if (b.species === 'cat' && hcm.test(name)) out.health.push('Prone to hypertrophic cardiomyopathy (HCM), a heart disease. Screening of parent cats is recommended.');
    if (/Persian|Exotic|Himalayan|British|Scottish|Chartreux/i.test(name) && b.species === 'cat') out.health.push('Persian-related lines can inherit polycystic kidney disease (PKD): ask for DNA-tested parents.');
    if (/Siamese|Oriental|Balinese|Javanese|Colorpoint|Thai|Burmese|Tonkinese/i.test(name) && b.species === 'cat') out.health.push('Siamese-family cats are prone to dental disease, asthma and amyloidosis; they are also very vocal and need company.');
    if (/Dalmatian|Australian Shepherd|Border Collie|Catahoula/i.test(name) && b.species === 'dog') out.health.push('Merle or white coats can be linked to deafness and eye problems; breeders should test.');
    if (/Collie|Shepherd|Sheltie|Shetland|Whippet|Longhaired/i.test(name) && b.species === 'dog') out.health.push('Herding breeds often carry the MDR1 gene that makes some common drugs dangerous: ask your vet to test.');
    if (b.species === 'dog' && (b.build === 'l' || /Retriever|Shepherd|Rottweiler|Setter|Pointer|Boxer|Labrador/.test(name))) out.health.push('Deep chest or large frame: at risk for hip and elbow dysplasia, and bloat (gastric torsion), which is an emergency.');
    if (b.diff >= 4) out.care.push('Rated demanding in KEPT: needs more time, money or experience than average.');
    if (b.diff <= 2) out.care.push('Rated forgiving in KEPT: a good choice for a first-time owner.');
    if (!out.health.length) out.health.push('No breed-specific issues are built into this entry. Use the species checklist below and regular vet checks.');
    return out;
  };
})(window.K);
