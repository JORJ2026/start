// Pet-o-pedia: educational info for every animal type and every breed / kind in the game.
// Species entries are hand-written. Breed lines are "Name|Origin|Fact"; size, coat care and
// energy are added automatically from each breed's in-game build.
(function () {
  const PS = window.PS;

  PS.ENCYC = {
    cat: {
      sci: 'Felis catus', origin: 'Domesticated about 10,000 years ago in the Near East (Fertile Crescent), where wildcats hunted mice in early grain stores.',
      life: '12–18 years (indoor cats often live longer)', size: '3.5–7 kg for most breeds; Maine Coons can reach 8–11 kg',
      diet: 'Obligate carnivore. Needs animal protein plus taurine, arachidonic acid and vitamin A from meat; cannot thrive on a vegetarian diet. Many cats drink little, so wet food helps hydration.',
      home: 'Indoor or safe outdoor enclosure ("catio"), scratching posts, high perches, hiding spots, one litter box per cat plus one.',
      social: 'Flexible: many enjoy people and other cats if introduced slowly; others prefer to be the only cat.',
      temper: 'Curious, playful hunters that sleep 12–16 hours a day. Most active at dawn and dusk (crepuscular).',
      health: 'Dental disease, obesity, kidney disease in older cats, urinary blockages (an emergency in males). Lilies, onions, garlic and many human medicines are toxic.',
      care: ['Play with a wand toy 2× 10–15 min a day to satisfy hunting instincts', 'Scoop litter daily', 'Yearly vet check, vaccines and parasite control', 'Spay/neuter and microchip'],
      facts: ['A cat\'s purr vibrates at 25–150 Hz.', 'Cats have a reflective layer (tapetum lucidum) that makes their eyes glow and helps them see in dim light.', 'Adult cats mostly meow to talk to humans, not to other cats.'],
      status: 'Domestic. Free-roaming cats are a major threat to wild birds, so keeping cats indoors or supervised helps wildlife.'
    },
    dog: {
      sci: 'Canis familiaris', origin: 'Domesticated from an ancient wolf population at least 15,000 years ago, making dogs the first domesticated animal.',
      life: '10–13 years on average; small breeds often live 14–16+, giant breeds 7–10', size: 'From about 1.5 kg (Chihuahua) to 80+ kg (Mastiff)',
      diet: 'Omnivore with a meat-leaning diet. A complete, balanced dog food suited to age and size. Chocolate, grapes/raisins, xylitol, onions and macadamia nuts are toxic.',
      home: 'Indoors with the family, a comfortable bed, secure fenced yard or daily leashed walks.',
      social: 'Very social pack animals; most hate being left alone for long periods.',
      temper: 'Depends hugely on breed and upbringing. Early socialisation and reward-based training shape a confident dog.',
      health: 'Hip/elbow dysplasia (large breeds), breathing problems in flat-faced breeds, dental disease, obesity, bloat in deep-chested breeds (emergency).',
      care: ['Daily exercise matched to the breed: 30 min to 2+ hours', 'Reward-based training and socialisation as a puppy', 'Vaccines, parasite control, dental care', 'Spay/neuter, microchip and ID tag'],
      facts: ['A dog\'s nose has up to 300 million scent receptors (humans have about 6 million).', 'Dogs can learn the names of hundreds of objects.', 'Each dog\'s nose print is unique, like a fingerprint.'],
      status: 'Domestic. Adopting from shelters and choosing health-tested breeders reduces suffering from inherited disease.'
    },
    raccoon: {
      sci: 'Procyon lotor (and relatives)', origin: 'North and Central America; introduced in Europe and Japan.', life: '2–3 years in the wild, up to 20 in care', size: '5–12 kg',
      diet: 'Omnivore: fruit, nuts, insects, crayfish, frogs, eggs and human trash.', home: 'Forests near water, and increasingly cities.',
      social: 'Mostly solitary, though related females may share areas.', temper: 'Intelligent, dexterous and very destructive in houses; can bite when scared.',
      health: 'Can carry rabies and raccoon roundworm (dangerous to people). Never touch a wild raccoon.',
      care: ['Do not keep as a pet', 'Secure trash and pet food so raccoons do not become dependent on people', 'Call a licensed wildlife rehabilitator for orphaned kits'],
      facts: ['Raccoons\' sensitive front paws have about four times more touch receptors than most mammals.', 'The "washing" behaviour (dousing food) helps them feel food better when their paws are wet.', 'They can remember solutions to tasks for up to 3 years.'],
      status: 'Wild animal. Keeping raccoons is illegal or heavily restricted in many places.'
    },
    weasel: {
      sci: 'Mustela furo (ferret), M. erminea (stoat), M. nivalis (least weasel), M. nigripes (black-footed ferret)', origin: 'Ferrets were domesticated from European polecats over 2,000 years ago for hunting rabbits. Weasels and stoats are wild across the Northern Hemisphere.',
      life: 'Ferrets 6–10 years; wild weasels 1–3 years', size: 'Ferrets 0.7–2 kg; least weasel only 30–60 g',
      diet: 'Strict carnivore with a fast metabolism: ferrets eat many small meals of high-protein, low-fibre food.', home: 'Ferrets: large multi-level cage plus several hours of supervised free-roam play daily; ferret-proofed room.',
      social: 'Ferrets love company and usually do best in pairs.', temper: 'Ferrets are playful, curious and do the "weasel war dance" when excited. They sleep 14–18 hours a day.',
      health: 'Ferrets: adrenal disease, insulinoma, swallowed foreign objects, distemper (vaccinate).',
      care: ['Ferret-proof gaps and remove rubber items they could swallow', 'Daily play and enrichment tunnels', 'Check local laws: ferrets are banned in some states and cities'],
      facts: ['Ferrets make a happy "dook dook" sound when playing.', 'Stoats turn white in winter (ermine) except for a black tail tip.', 'The black-footed ferret was once thought extinct; a captive-breeding programme saved it, and one was even cloned in 2020.'],
      status: 'Ferrets are domestic. Black-footed ferrets are endangered; stoats and weasels are wild.'
    },
    possum: {
      sci: 'Didelphis virginiana (Virginia opossum) and relatives', origin: 'The Americas. North America\'s only marsupial.', life: '1–2 years in the wild', size: '2–6 kg',
      diet: 'Omnivore: insects, snails, fruit, carrion. Eats huge numbers of ticks.', home: 'Woodland, farmland and suburbs; dens in hollow logs and burrows.',
      social: 'Solitary and nomadic.', temper: 'Shy and non-aggressive; "plays possum" (faints involuntarily) when terrified.',
      health: 'Their low body temperature makes rabies very rare in opossums.',
      care: ['Do not keep as a pet', 'If you find babies on a dead mother, call a wildlife rehabilitator', 'Leave them be: they are helpful garden cleaners'],
      facts: ['Opossums have 50 teeth, the most of any North American land mammal.', 'Babies ride in the mother\'s pouch, then on her back.', 'They have a prehensile tail for gripping, but adults cannot actually hang from it for long.'],
      status: 'Wild animal. The short-tailed opossum is sometimes kept legally as a pocket pet.'
    },
    deer: {
      sci: 'Family Cervidae', origin: 'Found on every continent except Antarctica and Australia (introduced there).', life: '6–14 years in the wild; reindeer up to 15', size: 'From the 12 kg muntjac to the 200+ kg red deer stag',
      diet: 'Herbivore browser/grazer with a four-chambered stomach: leaves, twigs, grass, acorns, lichen (reindeer).', home: 'Forest edges, meadows, tundra (reindeer).',
      social: 'Many live in herds; males are often solitary outside the breeding season.', temper: 'Alert prey animals with a strong flight instinct; stags can be dangerous in the rut.',
      health: 'Chronic wasting disease, ticks; hand-raised fawns can become dangerously bold as adults.',
      care: ['Never "rescue" a lone fawn: the mother leaves it hidden and returns to feed it', 'Do not feed wild deer', 'Reindeer are farmed in some places with special permits'],
      facts: ['Antlers are bone that is regrown every year, among the fastest-growing tissues in animals.', 'Female reindeer are the only female deer that grow antlers.', 'White-tailed fawns have spots for camouflage and almost no scent.'],
      status: 'Wild animals (reindeer are semi-domesticated). Keeping deer usually requires permits.'
    },
    bird: {
      sci: 'Class Aves (parrots: order Psittaciformes)', origin: 'Varies: budgies from Australia, African Greys from Central Africa, macaws from South America, canaries from the Canary Islands.',
      life: 'Budgies 5–10 years; cockatiels 15–20; large parrots 40–80+ (they can outlive their owners!)', size: 'From the 12 g zebra finch to the 1.5 kg macaw',
      diet: 'Species-specific: pellets plus fresh vegetables for parrots; seeds for finches. Avocado, chocolate, caffeine and salt are toxic. Seed-only diets cause disease in parrots.',
      home: 'The biggest cage you can manage, wider than tall for flyers; daily time out of the cage; perches of varied widths; toys to shred.',
      social: 'Flock animals: most need a bird friend or many hours of human company every day.', temper: 'Intelligent and loud. Bored parrots may pluck their feathers.',
      health: 'Non-stick (PTFE/Teflon) pans release fumes that can kill birds within minutes. Also aerosols, candles and drafts.',
      care: ['Provide 10–12 hours of dark, quiet sleep', 'Rotate foraging toys weekly', 'Find an avian vet: birds hide illness until they are very sick'],
      facts: ['African Grey parrots can understand concepts like colour, shape and "same/different".', 'Budgies can see ultraviolet light.', 'Pigeons can recognise themselves in a mirror and find their way home over hundreds of kilometres.'],
      status: 'Many parrots are threatened in the wild by habitat loss and the illegal pet trade. Only buy captive-bred birds.'
    },
    squirrel: {
      sci: 'Family Sciuridae (e.g. Sciurus carolinensis)', origin: 'Every continent except Australia and Antarctica.', life: '2–6 years in the wild', size: '60 g (flying squirrel) to 1 kg (fox squirrel)',
      diet: 'Nuts, seeds, buds, fungi, occasionally insects and eggs.', home: 'Trees: leaf nests called dreys, or tree holes.',
      social: 'Mostly solitary, but may share nests in winter for warmth.', temper: 'Busy, nervous, acrobatic.',
      health: 'Wild squirrels can carry parasites; their teeth grow continuously.',
      care: ['Do not keep as a pet', 'Baby squirrels on the ground: call a wildlife rehabilitator', 'Grow native trees to help them'],
      facts: ['Gray squirrels bury thousands of nuts and forget many, planting forests.', 'Flying squirrels glide up to 45 m using a skin flap called a patagium, and glow pink under UV light.', 'Squirrels can rotate their ankles 180° to climb down head-first.'],
      status: 'Wild. The red squirrel is declining in the UK due to competition from introduced grays.'
    },
    mouse: {
      sci: 'Mus musculus (fancy mouse); Acomys (spiny mouse)', origin: 'Fancy mice have been bred as pets for centuries; Japan had mouse fancier guides in the 1700s.',
      life: '1.5–3 years', size: '20–40 g', diet: 'Rodent block/pellets plus small amounts of seeds, grains and vegetables.',
      home: 'Tank or cage with tight bar spacing, deep bedding for burrowing, a wheel (solid, 20 cm+), hides and climbing.',
      social: 'Females live happily in groups; males usually fight and may need to live alone.', temper: 'Curious, quick and mostly nocturnal.',
      health: 'Respiratory infections, tumours. They hide pain well.',
      care: ['Spot-clean daily, full clean weekly', 'Lots of chew toys for ever-growing teeth', 'Handle gently by cupping, never by the tail tip'],
      facts: ['Male mice "sing" ultrasonic love songs.', 'Spiny mice can regrow damaged skin without scarring.', 'A mouse can squeeze through a gap the width of a pencil.'],
      status: 'Domestic (fancy mice). Wild mice should not be kept.'
    },
    rat: {
      sci: 'Rattus norvegicus domestica', origin: 'Fancy rats descend from brown rats bred in 18th–19th century England and Europe.', life: '2–3 years', size: '250–500 g',
      diet: 'Lab blocks plus fresh veg, a little fruit and cooked grains. Avoid raw beans, green potato and citrus for males.', home: 'Large multi-level cage, hammocks, hides, dig box.',
      social: 'Must live with other rats: they are deeply social and get lonely alone.', temper: 'Clever, affectionate and easy to train; many enjoy cuddles.',
      health: 'Respiratory infections (Mycoplasma), tumours. Red tear staining (porphyrin) signals stress or illness.',
      care: ['Keep in same-sex pairs or groups', 'Daily free-roam time out of the cage', 'Teach tricks with tiny treats'],
      facts: ['Rats "laugh" with ultrasonic chirps when tickled.', 'Happy rats "boggle": their eyes vibrate in and out.', 'Rats will free a trapped friend even when chocolate is offered instead.'],
      status: 'Domestic.'
    },
    fish: {
      sci: 'Many species, e.g. Carassius auratus (goldfish), Betta splendens, Amphiprion ocellaris (clownfish)', origin: 'Goldfish were bred in China over 1,000 years ago; koi in Japan; many tropical fish come from the Amazon, Asia and coral reefs.',
      life: 'Neon tetra 5 years; betta 3–5; goldfish 10–20+; koi 25–50+', size: 'From 3 cm (neon tetra) to 60+ cm (koi)',
      diet: 'Species-specific flakes/pellets plus frozen foods. Overfeeding pollutes water: feed only what is eaten in 2 minutes.',
      home: 'A cycled, filtered tank sized for adult fish: bettas 20 L+, goldfish 75 L+ each, koi need ponds. Bowls are not suitable.',
      social: 'Schooling fish (tetras, corydoras) need groups of 6+. Male bettas must live alone.', temper: 'Ranges from peaceful to territorial (bettas, oscars).',
      health: 'Ammonia and nitrite poisoning (from uncycled tanks), ich (white spot), fin rot.',
      care: ['Cycle the tank for 4–6 weeks before adding fish', 'Test water weekly and change 20–30%', 'Use a water conditioner to remove chlorine'],
      facts: ['Goldfish can remember things for months, not 3 seconds.', 'All clownfish are born male; the dominant one becomes female.', 'Bettas breathe air from the surface using a "labyrinth organ".'],
      status: 'Choose captive-bred marine fish where possible: many reef fish (including blue tangs) are still wild-caught.'
    },
    hamster: {
      sci: 'Mesocricetus auratus (Syrian), Phodopus (dwarfs), Cricetulus griseus (Chinese)', origin: 'Syrian hamsters come from Syria and Turkey; almost all pet Syrians descend from one litter caught in 1930.',
      life: '2–3 years (Roborovski up to 3.5)', size: 'Robo 20–25 g; Syrian 100–200 g',
      diet: 'Seed mix or lab blocks, small bits of veg and occasional protein (boiled egg, mealworms). They hoard food in their cheek pouches.',
      home: 'At least 0.5 m² of floor space, 20 cm+ deep bedding for burrowing, a 28 cm+ wheel for Syrians, a sand bath.',
      social: 'Syrian hamsters must live alone: adults fight. Dwarfs may pair but often fall out.', temper: 'Nocturnal; can nip if woken suddenly.',
      health: '"Wet tail" (diarrhoea, an emergency), overgrown teeth, diabetes in dwarfs.',
      care: ['Do not wake them in the day', 'Avoid wire-floored wheels', 'Scatter-feed to encourage foraging'],
      facts: ['Hamsters can run up to 9 km in one night on a wheel.', 'Their cheek pouches stretch back to their shoulders.', '"Hamster" comes from the German "hamstern", meaning to hoard.'],
      status: 'Domestic. Wild Syrian hamsters are vulnerable in their native range.'
    },
    snake: {
      sci: 'Suborder Serpentes (e.g. Python regius, Pantherophis guttatus)', origin: 'Ball pythons: West Africa. Corn snakes: southeastern USA. Kingsnakes: North America. Boas: Central & South America.',
      life: 'Corn snakes 15–20 years; ball pythons 20–30+; boas 25–30', size: 'Garter 0.5 m; corn 1.2–1.5 m; boa 2–3 m+',
      diet: 'Carnivore: whole prey (frozen-thawed rodents) every 1–3 weeks depending on age. Never feed live prey (it can injure the snake).',
      home: 'Secure, escape-proof enclosure with a warm side and a cool side, hides on both sides, correct humidity.',
      social: 'Solitary: house one snake per enclosure.', temper: 'Most captive-bred species are calm. A hissing or striking snake is scared, not mean.',
      health: 'Stuck shed (low humidity), respiratory infections, mites, burns from unguarded heaters.',
      care: ['Use thermostats on all heat sources', 'Wait 48 h after feeding before handling', 'Wash hands after handling (Salmonella)'],
      facts: ['Snakes "smell" with their tongue, delivering scent to the Jacobson\'s organ.', 'Hognose snakes play dead dramatically, even flipping over with their tongue out.', 'Snakes have no eyelids: a clear scale (spectacle) protects each eye.'],
      status: 'Buy captive-bred. Large constrictors need permits in many places and are invasive in Florida.'
    },
    chinchilla: {
      sci: 'Chinchilla lanigera', origin: 'Andes mountains of Chile, living 3,000–5,000 m up.', life: '10–20 years', size: '400–800 g',
      diet: 'Unlimited hay plus a small amount of chinchilla pellets. Very sensitive gut: treats only rarely (a rose-hip or plain oat).',
      home: 'Tall multi-level cage with solid ledges, kept below 24 °C (they overheat easily). Dust bath 2–3 times a week.',
      social: 'Social; usually happiest in pairs.', temper: 'Crepuscular, bouncy and shy at first. Can "fur slip" (drop a patch of fur) if grabbed.',
      health: 'Heatstroke, dental disease, gut stasis. Never bathe in water: their dense fur stays wet and can grow fungus.',
      care: ['Keep the room cool and dry', 'Offer dust baths for 10 minutes, then remove', 'Provide pumice and wooden chews'],
      facts: ['Chinchillas have the densest fur of any land animal: about 50–80 hairs grow from each follicle.', 'They can jump up to 1.8 m.', 'Wild chinchillas were hunted almost to extinction for fur.'],
      status: 'Wild chinchillas are endangered. Pets are captive-bred.'
    },
    chimp: {
      sci: 'Pan troglodytes (chimpanzee), Pan paniscus (bonobo)', origin: 'Forests and savannas of West and Central Africa; bonobos only south of the Congo River.', life: '40–50 years in the wild, 60+ in sanctuaries', size: 'Males 40–70 kg; several times stronger than an adult human',
      diet: 'Mostly fruit, plus leaves, seeds, insects and occasionally meat (chimps hunt monkeys cooperatively).', home: 'Large forest territories shared by a community of 20–150.',
      social: 'Live in complex communities with friendships, politics and grooming alliances. Bonobo groups are led by females.', temper: 'Highly intelligent, emotional and powerful. Even hand-raised chimps become dangerous as adults.',
      health: 'Can catch many human diseases, including colds and COVID-19.',
      care: ['Never kept as pets: support accredited sanctuaries', 'Choose palm-oil-free or certified sustainable products to protect habitat', 'Avoid photos with baby chimps (they are often poached)'],
      facts: ['Chimps and bonobos share about 98–99% of their DNA with humans.', 'Chimps make tools: stripped twigs to "fish" for termites, stones to crack nuts.', 'Jane Goodall\'s 1960 discovery of tool use changed how we define humans.'],
      status: 'Endangered (bonobos and all chimp subspecies). Western chimpanzees are Critically Endangered.'
    },
    monkey: {
      sci: 'Many species: Saimiri (squirrel monkeys), Cebus/Sapajus (capuchins), Callithrix (marmosets), Saguinus/Leontopithecus (tamarins), Macaca (macaques) and more', origin: 'Central & South America (New World monkeys) and Africa & Asia (Old World monkeys like macaques and vervets).',
      life: '10–25 years in the wild; capuchins up to 45 in care', size: 'Pygmy marmoset 100 g to Japanese macaque 11 kg',
      diet: 'Fruit, insects, tree gum and sap (marmosets), leaves (howlers), nuts and seeds. Very varied.', home: 'Rainforest canopy, mangroves, savanna edges; Japanese macaques live in snowy mountains.',
      social: 'Live in troops and suffer badly when isolated.', temper: 'Intelligent, energetic and unpredictable. Pet monkeys often bite as they mature.',
      health: 'Can pass diseases (like herpes B from macaques) to people and vice versa. Need special UV-B lighting and vitamin D3 in captivity.',
      care: ['Not suitable as pets in any home', 'Support rainforest protection', 'Never pay for monkey selfies or "pet monkey" videos'],
      facts: ['Howler monkeys are the loudest land animals in the New World: calls carry up to 5 km.', 'Japanese macaques bathe in hot springs in winter.', 'Golden lion tamarins were saved from near extinction by zoo breeding and reintroduction.'],
      status: 'Many species are threatened: cotton-top tamarins are Critically Endangered; golden lion tamarins Endangered.'
    },
    ape: {
      sci: 'Gorilla, Pongo (orangutans) and family Hylobatidae (gibbons, siamangs)', origin: 'Gorillas: Central Africa. Orangutans: Borneo and Sumatra. Gibbons: Southeast Asian rainforests.', life: 'Gorillas 35–40 years; orangutans 35–45; gibbons 25–40', size: 'Gibbon 5–10 kg; male gorilla up to 200 kg',
      diet: 'Gorillas: leaves, stems and fruit. Orangutans: mostly fruit (they love durian and figs). Gibbons: fruit, leaves, insects.', home: 'Tropical forests; orangutans and gibbons rarely come to the ground.',
      social: 'Gorillas live in family troops led by a silverback. Orangutans are the most solitary great ape. Gibbons form pairs that sing duets.', temper: 'Gentle but immensely strong.',
      health: 'Vulnerable to human diseases and habitat loss.',
      care: ['Never kept as pets', 'Choose certified sustainable palm oil', 'Recycle old phones: mining coltan threatens gorilla habitat'],
      facts: ['Orangutan means "person of the forest" in Malay.', 'Gibbons are the fastest tree-living mammals, swinging (brachiating) at up to 55 km/h.', 'The Tapanuli orangutan, described in 2017, is the rarest great ape (fewer than 800 left).'],
      status: 'All great apes are Endangered or Critically Endangered; most gibbons are Endangered.'
    },
    lemur: {
      sci: 'Infraorder Lemuriformes and Lorisiformes; tarsiers are family Tarsiidae', origin: 'Lemurs live only on Madagascar. Lorises: South & Southeast Asia. Bushbabies: Africa. Tarsiers: Philippines & Indonesia.',
      life: '15–20 years (mouse lemurs ~8)', size: 'Gray mouse lemur 60 g; ruffed lemur 3.5–4.5 kg', diet: 'Fruit, leaves, nectar, insects, tree gum. Aye-ayes tap trees to find grubs.',
      home: 'Madagascar\'s forests; many are nocturnal.', social: 'Ring-tailed lemurs live in female-led troops; lorises and aye-ayes are mostly solitary.', temper: 'Shy wild animals with very specific needs.',
      health: 'Slow lorises have a venomous bite (from a gland in their elbow). The pet trade often cuts out their teeth, which is cruel.',
      care: ['Never kept as pets', '"Tickling" videos of slow lorises show a terrified animal: don\'t share them', 'Support Madagascar forest projects'],
      facts: ['Ring-tailed lemurs have "stink fights", wafting scent from their tails at rivals.', 'A tarsier\'s eye is as big as its brain.', 'Aye-ayes have an extra-long, thin middle finger for fishing out grubs.'],
      status: 'Lemurs are the world\'s most threatened group of mammals; about 95% of species are at risk.'
    },
    rabbit: {
      sci: 'Oryctolagus cuniculus domesticus', origin: 'Descended from the European rabbit of Spain and Portugal; domesticated in medieval French monasteries.', life: '8–12 years', size: 'Netherland Dwarf 1 kg; Flemish Giant 7+ kg',
      diet: 'At least 85% unlimited hay or grass, plus leafy greens and a small portion of pellets. Carrots and fruit only as treats. Iceberg lettuce is a poor choice.',
      home: 'Not a hutch alone: at least 3 m × 2 m of space with room to run, jump and stand fully upright, plus hiding places.',
      social: 'Should live with another neutered rabbit. A lone rabbit gets lonely.', temper: 'Prey animals: most dislike being picked up but love floor-level attention. Happy rabbits "binky" (twist mid-jump).',
      health: 'Gut stasis (not eating for 12 h is an emergency), overgrown teeth, flystrike in summer, uterine cancer in unspayed females.',
      care: ['Vaccinate against myxomatosis and RHDV2', 'Check the rear end daily in warm weather', 'Provide dig boxes and cardboard to chew'],
      facts: ['Rabbits\' teeth never stop growing; hay wears them down.', 'They eat some of their own droppings (caecotrophs) to absorb nutrients.', 'A rabbit can see almost 360° around without turning its head.'],
      status: 'Domestic. Rabbits are among the most surrendered pets: consider adopting.'
    },
    guineapig: {
      sci: 'Cavia porcellus', origin: 'Domesticated in the Andes (Peru, Bolivia) about 7,000 years ago.', life: '5–8 years', size: '700–1,200 g',
      diet: 'Unlimited hay, fresh veg and guinea pig pellets. Like humans, they cannot make vitamin C: they need it daily from food (bell pepper is great).',
      home: 'At least 0.7 m² for two (more is better), with hides and soft bedding. No wheels or balls (bad for their backs).',
      social: 'Must live with at least one other guinea pig.', temper: 'Chatty and gentle. "Wheek!" means excitement (usually about food). "Popcorning" means joy.',
      health: 'Scurvy (vitamin C deficiency), respiratory infections, bladder stones, overgrown teeth.',
      care: ['Weigh weekly to spot illness early', 'Keep indoors or sheltered away from drafts and heat', 'Long-haired breeds need daily brushing'],
      facts: ['Guinea pigs are neither pigs nor from Guinea.', 'Babies (pups) are born with fur and open eyes, and can run within hours.', 'They "talk" with wheeks, purrs, rumbles and chutts.'],
      status: 'Domestic.'
    },
    hedgehog: {
      sci: 'Atelerix albiventris (African pygmy hedgehog)', origin: 'Pet hedgehogs are African pygmy hedgehogs from central and east Africa (not the European hedgehog).', life: '3–6 years', size: '250–600 g',
      diet: 'Insectivore: high-protein hedgehog or cat food plus live insects. No dairy, grapes, raisins or avocado.',
      home: 'Large enclosure kept at 22–27 °C, solid wheel (30 cm), hide. Colder temperatures can trigger dangerous hibernation attempts.',
      social: 'Solitary: house alone.', temper: 'Nocturnal, shy at first; huffs and balls up when nervous.',
      health: 'Wobbly hedgehog syndrome (a nerve disease), obesity, mites, tumours.',
      care: ['Keep warm year-round', 'Clean the wheel daily (they poop while running)', 'Let them sniff you to build trust'],
      facts: ['Hedgehogs "self-anoint": they lick new smells and spread foamy spit over their spines.', 'An adult has about 5,000–7,000 quills.', 'They are mostly immune to some snake venoms.'],
      status: 'Illegal to own in some states and cities (e.g. California, NYC). Wild European hedgehogs are declining.'
    },
    fox: {
      sci: 'Vulpes vulpes (red), V. lagopus (arctic), V. zerda (fennec), Urocyon cinereoargenteus (gray)', origin: 'Red foxes span the Northern Hemisphere; arctic foxes the tundra; fennecs the Sahara; gray foxes North and Central America.', life: '2–5 years in the wild, 10–14 in care', size: 'Fennec 1–1.5 kg; red fox 4–8 kg',
      diet: 'Omnivore: rodents, rabbits, insects, berries.', home: 'Dens in forests, tundra, desert and cities.',
      social: 'Live in pairs or small family groups.', temper: 'Wild, shy and scent-marking (fox urine is very strong!). Russian "domesticated" silver foxes were bred over 60 years in a famous experiment.',
      health: 'Mange, rabies, parasites.',
      care: ['Not a pet: very hard to house-train and need huge space', 'Never feed urban foxes by hand', 'Call wildlife rescue for sick or injured foxes'],
      facts: ['Fennec foxes have the largest ears for their size of any canid; they shed desert heat.', 'Gray foxes can climb trees.', 'Red foxes may use Earth\'s magnetic field to aim pounces.'],
      status: 'Wild. Fox ownership is illegal in many places.'
    },
    turtle: {
      sci: 'Order Testudines (e.g. Trachemys scripta elegans, Testudo horsfieldii)', origin: 'Sliders: southern USA. Box turtles: eastern USA. Russian tortoise: Central Asia. Sulcata: Sahel of Africa. Hermann\'s: southern Europe.',
      life: '20–50 years; sulcatas 70+, so plan for a lifetime pet', size: 'Box turtle 15 cm; sulcata up to 75 cm and 50–100 kg',
      diet: 'Aquatic turtles: pellets, greens, some protein. Tortoises: high-fibre weeds, grasses and greens; no fruit for grassland species.', home: 'UV-B lighting is essential, plus a basking spot. Aquatic turtles need large filtered tanks; tortoises need outdoor pens.',
      social: 'Solitary.', temper: 'Curious, recognise their keepers, but most dislike being picked up.',
      health: 'Metabolic bone disease (from lack of UV-B and calcium), shell rot, respiratory infections. Can carry Salmonella.',
      care: ['Replace UV-B bulbs every 6–12 months', 'Never release pet turtles: red-eared sliders are invasive worldwide', 'Wash hands after handling'],
      facts: ['A turtle\'s shell is part of its skeleton: ribs and spine are fused to it.', 'Some turtles can breathe through their rear end (cloacal respiration) in winter.', 'Sulcata tortoises are the third-largest tortoise in the world.'],
      status: 'Many species are threatened. Sale of turtles under 10 cm is banned in the USA.'
    },
    lizard: {
      sci: 'Suborder Lacertilia (e.g. Pogona vitticeps, Eublepharis macularius)', origin: 'Bearded dragons: Australia. Leopard geckos: Pakistan & India. Crested geckos: New Caledonia. Iguanas: Central & South America. Blue-tongued skinks: Australia/Indonesia. Veiled chameleons: Yemen.',
      life: 'Leopard gecko 15–20 years; bearded dragon 10–15; iguana 15–20', size: 'Leopard gecko 20 cm; green iguana up to 1.7 m',
      diet: 'Beardies and skinks: omnivores (insects + greens). Leopard geckos: insects only. Crested geckos: fruit-based diet + insects. Iguanas: strictly vegetarian.', home: 'Species-specific heat gradient, UV-B lighting (except some geckos), humidity and climbing.',
      social: 'Mostly solitary; males fight.', temper: 'Bearded dragons are famous for being calm; iguanas can be very defensive.',
      health: 'Metabolic bone disease, impaction from loose sand, stuck shed, mouth rot.',
      care: ['Dust insects with calcium (+D3 if no UV-B)', 'Measure temperatures with a digital thermometer', 'Avoid loose sand for juveniles'],
      facts: ['Leopard geckos store fat in their tails; a fat tail means a healthy gecko.', 'Chameleons change colour mostly to signal mood and control temperature, not to camouflage.', 'Blue-tongued skinks flash their blue tongue to scare predators.'],
      status: 'Buy captive-bred. Iguanas are invasive in Florida.'
    },
    frog: {
      sci: 'Order Anura (e.g. Ceratophrys, Litoria caerulea, Agalychnis callidryas, Dendrobates tinctorius)', origin: 'Pacman frogs: South America. White\'s tree frogs: Australia. Red-eyed tree frogs: Central America. Tomato frogs: Madagascar. Dart frogs: South American rainforests.',
      life: '5–15 years (White\'s tree frogs can reach 20)', size: '3 cm (dart frog) to 15 cm (pacman)', diet: 'Live insects dusted with calcium and vitamins; large pacman frogs occasionally eat bigger prey.',
      home: 'Humid terrarium with dechlorinated water. Tree frogs need height; pacman frogs need deep moist substrate.', social: 'Pacman frogs must live alone (they eat tank-mates!).', temper: 'Look, don\'t touch: frog skin absorbs oils and chemicals from our hands.',
      health: 'Chytrid fungus has wiped out many wild frogs. Red-leg (bacterial infection), stress from handling.',
      care: ['Use dechlorinated water for misting and soaking', 'Wear gloves (powder-free) if handling is necessary', 'Never release pets into the wild'],
      facts: ['Wild poison dart frogs get their toxins from the ants they eat; captive-bred ones are harmless.', 'Frogs drink through a "drinking patch" on their belly.', 'Red-eyed tree frogs flash their eyes to startle predators.'],
      status: 'About 40% of amphibian species are threatened, the highest of any vertebrate group.'
    },
    axolotl: {
      sci: 'Ambystoma mexicanum', origin: 'Only the canals of Lake Xochimilco near Mexico City.', life: '10–15 years', size: '15–30 cm',
      diet: 'Earthworms, axolotl pellets, bloodworms.', home: 'Cool water (14–20 °C) in a 75 L+ tank with gentle filtration and no gravel they could swallow.',
      social: 'Solitary; may nip each other\'s gills. Keep similar sizes if together.', temper: 'Calm; should not be handled.',
      health: 'Heat stress (above 24 °C), fungus, swallowing gravel.',
      care: ['Use a fan or chiller in warm weather', 'Fine sand or bare bottom only', 'Test water often'],
      facts: ['Axolotls stay "forever young" (neotenic): they keep their gills and live in water their whole life.', 'They can regrow limbs, parts of the heart, spinal cord and even brain.', 'Their name comes from the Aztec god Xolotl.'],
      status: 'Critically Endangered in the wild, though common in captivity.'
    },
    pony: {
      sci: 'Equus ferus caballus', origin: 'Ponies developed in harsh climates (Shetland Isles, Wales, Ireland); the Falabella in Argentina.', life: '25–35 years (ponies often outlive horses)', size: 'Under 14.2 hands (147 cm); Falabellas under 86 cm',
      diet: 'Grass and hay (about 2% of body weight a day). Ponies are "easy keepers" and get fat on rich grass, which can cause laminitis.', home: 'Pasture with shelter, room to roam and at least one equine companion.',
      social: 'Herd animals: a lone pony is a stressed pony.', temper: 'Clever, sometimes cheeky; respond well to consistent training.',
      health: 'Laminitis (painful hoof disease), colic (emergency), dental issues, obesity.',
      care: ['Farrier every 6–8 weeks', 'Vet dental check yearly', 'Limit spring grass for laminitis-prone ponies'],
      facts: ['Horses and ponies can sleep standing up thanks to a "stay apparatus" in their legs.', 'Shetland ponies once worked in coal mines.', 'Horses have the largest eyes of any land mammal.'],
      status: 'Domestic. Some native pony breeds are rare breeds needing conservation.'
    },
    pig: {
      sci: 'Sus scrofa domesticus', origin: 'Pot-bellied pigs come from Vietnam; Kunekunes from New Zealand (Māori-kept pigs).', life: '12–20 years', size: '"Mini" pigs still reach 50–100+ kg',
      diet: 'Mini-pig pellets plus vegetables and grazing. Underfeeding to keep them "mini" is cruel.', home: 'Outdoor space to root and wallow, warm shelter; check zoning laws.',
      social: 'Herd animals that need company.', temper: 'Smarter than dogs on many tests; can become pushy without training.',
      health: 'Obesity, overgrown hooves and tusks, sunburn (pink pigs).',
      care: ['Expect a big adult: "teacup pigs" are a marketing myth', 'Provide a rooting box and a mud wallow', 'Trim hooves regularly'],
      facts: ['Pigs can\'t sweat much; they wallow in mud to cool down and protect skin from sun.', 'Pigs can learn to play simple video games with a joystick.', 'A pig\'s snout is as sensitive as a human hand.'],
      status: 'Domestic. Many "mini" pigs end up in sanctuaries when they grow larger than promised.'
    },
    otter: {
      sci: 'Aonyx cinereus, Lontra canadensis, Enhydra lutris', origin: 'Small-clawed: Southeast Asia. River otter: North America. Sea otter: North Pacific coasts.', life: '10–15 years (20 in care)', size: 'Small-clawed 3–5 kg; sea otter up to 45 kg',
      diet: 'Fish, crabs, shellfish, frogs. Sea otters eat about 25% of their body weight daily.', home: 'Rivers, wetlands, kelp forests.',
      social: 'Small-clawed otters live in family groups of up to 15.', temper: 'Playful, loud and very messy; bite hard.',
      health: 'Pollution, oil spills, fishing nets.',
      care: ['Not pets: otter cafés and pet otters fuel illegal trapping', 'Keep rivers clean', 'Support kelp-forest conservation'],
      facts: ['Sea otters hold hands while sleeping so they don\'t drift apart ("rafting").', 'Sea otters have the densest fur of any animal: up to 1 million hairs per square inch.', 'Some otters keep a favourite rock in an armpit pouch for cracking shells.'],
      status: 'Asian small-clawed and sea otters are Endangered/Vulnerable. Trade in small-clawed otters is banned under CITES.'
    }
  };

  // ---- breeds / kinds: Name|Origin|Fact ----
  const LINES = `Abyssinian|Ethiopia (ancient Abyssinia) & Britain|Each hair is banded ("ticked"), giving a warm shimmering coat. One of the most active, curious breeds.
American Bobtail|USA, 1960s|Its short bobbed tail comes from a natural mutation. Known for dog-like loyalty and playing fetch.
American Curl|California, USA, 1981|Ears curl backwards; kittens are born with straight ears that curl within days.
American Shorthair|USA|Descended from ship cats that hunted mice on voyages to America. Easygoing and sturdy.
American Wirehair|New York, USA, 1966|A springy, crimped coat from a spontaneous mutation in a farm kitten.
Aphrodite Giant|Cyprus|A large, long-legged cat of the Cyprus mountains, recognised in 2012.
Arabian Mau|Arabian Peninsula|A natural desert breed with big ears and a short single coat suited to heat.
Australian Mist|Australia, 1970s|Bred from Burmese, Abyssinian and moggies to be a calm indoor cat with a misty spotted coat.
Asian Semi-longhair|Britain|Also called the Tiffanie: a Burmese-type cat with a silky semi-long coat.
Balinese|USA, 1950s|A long-haired Siamese. Despite the name, it has no link to Bali; it was named for its graceful "dancer" movement.
Bambino|USA, 2005|A cross of Sphynx and Munchkin: hairless and short-legged. Needs warmth and skin care.
Bengal|USA, 1980s|Bred from Asian leopard cats. Many love water, and some coats have a glittery sheen.
Birman|Burma (Myanmar), developed in France|The "sacred cat of Burma": colourpoint with pure white "gloves" on all four paws.
Bombay|USA, 1950s|Bred to look like a miniature black panther, with copper eyes.
Brazilian Shorthair|Brazil|The first Brazilian breed recognised internationally; descended from street cats.
British Longhair|Britain|The long-haired cousin of the British Shorthair: calm, plush and round-faced.
British Shorthair|Britain|One of the oldest English breeds; "British Blue" is famous. Thought to have inspired the Cheshire Cat.
Burmese|Burma (Myanmar) & USA|All modern Burmese descend from one cat, Wong Mau, brought to the USA in 1930.
Burmilla|Britain, 1981|Born from an accidental mating of a Burmese and a Chinchilla Persian.
California Spangled|USA, 1980s|Bred to look like a little wild leopard to raise awareness of endangered wild cats.
Chantilly-Tiffany|USA|A rare, semi-longhaired chocolate cat with a soft chirping voice.
Chartreux|France|A blue-gray French cat linked in legend to Carthusian monks. Has a "smiling" face.
Chausie|USA (from Egyptian jungle cat hybrids)|Part wild jungle cat: long-legged, athletic and needs lots of activity.
Colorpoint Shorthair|USA/Britain|A Siamese type in extra point colours like red and cream.
Cornish Rex|Cornwall, England, 1950|Has only a soft undercoat, so its hair forms tight waves. Feels like suede.
Cymric|Isle of Man / Canada|A long-haired Manx; tails range from none ("rumpy") to full.
Cyprus|Cyprus|Legend says St Helena brought cats to Cyprus to fight snakes; one of the oldest cat lines.
Devon Rex|Devon, England, 1960|Pixie face, huge ears and a wavy coat. Often called a "monkey in a cat suit".
Donskoy|Russia, 1987|Also called the Don Sphynx; its hairlessness comes from a dominant gene (unlike the Sphynx).
Dragon Li|China|Also called the Chinese Li Hua: a natural, sturdy mackerel-tabby breed.
Egyptian Mau|Egypt|The fastest domestic cat (up to ~48 km/h) and one of the few naturally spotted breeds.
European Shorthair|Northern Europe|A natural breed close to the original European farm cat.
Exotic Shorthair|USA, 1950s|A "Persian in pyjamas": the flat face of a Persian with an easy short coat. Prone to breathing and eye issues.
Foldex|Canada, 1990s|A mix of Exotic Shorthair and Scottish Fold. Folded ears come from a cartilage gene linked to joint disease.
German Rex|Germany, 1930s|One of the first rex breeds, with a wavy, velvety coat.
Havana Brown|Britain, 1950s|A rich chocolate-brown cat with green eyes, named after the colour of Havana cigars (or the rabbit breed).
Highlander|USA, 2000s|A muscular breed with curled ears, a bobbed tail and a playful nature.
Himalayan|USA/Britain, 1950s|A Persian with Siamese colour points. Needs daily brushing.
Japanese Bobtail|Japan|Featured in centuries of Japanese art; the "maneki-neko" beckoning cat is often modelled on it.
Javanese|USA/Canada|A long-haired Oriental type in extra colours. Despite its name, not from Java.
Kanaani|Israel / Germany|Bred from Bengal-type cats and local African wildcats to look like a desert cat.
Khao Manee|Thailand|"White gem": a pure white cat often with odd eyes (one blue, one gold). Ancient royal cat.
Kinkalow|USA, 1990s|A cross between Munchkin and American Curl: short legs and curled ears.
Korat|Thailand|A silver-blue good-luck cat traditionally given at weddings in Thailand.
Korean Bobtail|Korea|A natural bobtail cat seen in Korean villages.
Korn Ja|Thailand|An ancient Thai black cat breed described in old Thai poems as a lucky cat.
Kurilian Bobtail|Kuril Islands (Russia/Japan)|A strong hunter with a pom-pom tail; some even fish.
LaPerm|Oregon, USA, 1982|A curly-coated cat from a barn kitten born bald who grew curls.
Lykoi|USA, 2010|The "werewolf cat": a natural mutation gives it a patchy roan coat and bare face.
Maine Coon|Maine, USA|One of the largest domestic breeds, with tufted ears and a shaggy, water-resistant coat for snowy winters.
Manx|Isle of Man|The tailless gene can also affect the spine, so careful breeding matters.
Mekong Bobtail|Southeast Asia / Russia|A pointed cat with a kinked short tail, sometimes called a "dog-like" cat.
Minskin|USA, 2000s|Short legs and a mostly hairless body with fuzzy points.
Munchkin|USA, 1990s|Short legs from a natural mutation. They can still run and climb, though not jump as high.
Nebelung|USA, 1980s|"Creature of the mist" in German: a long-haired Russian Blue type.
Napoleon (Minuet)|USA, 1990s|A Persian–Munchkin mix: round face and short legs.
Norwegian Forest Cat|Norway|The "skogkatt" appears in Norse myths pulling the goddess Freya\'s chariot. A thick coat for Nordic winters.
Ocicat|USA, 1964|Looks like a wild ocelot but has no wild DNA; it came from Siamese × Abyssinian crosses.
Ojos Azules|USA, 1980s|"Blue eyes" in Spanish: deep blue eyes in non-pointed coats. Very rare.
Oregon Rex|Oregon, USA|An extinct rex breed from the 1940s–50s with a curly coat.
Oriental Bicolor|Britain|An Oriental-type cat with white patches. Slim and talkative.
Oriental Longhair|Britain|A slender long-haired cat closely related to the Siamese.
Oriental Shorthair|Britain/USA|A Siamese-type in over 300 colours and patterns. Very vocal.
Persian|Persia (Iran)|One of the oldest breeds; calm and gentle. Flat faces can cause breathing, eye and tooth issues, and long coats need daily brushing.
Peterbald|Russia, 1994|Can be fully bald, velvety or brushy-coated. Elegant and affectionate.
Pixie-bob|USA, 1980s|Bred to look like a bobcat; many have extra toes (polydactyl).
Ragamuffin|USA, 1990s|A large, gentle cousin of the Ragdoll in many colours.
Ragdoll|California, USA, 1960s|Named because many go limp when picked up. Blue-eyed and docile.
Raas|Indonesia|A rare island cat from Raas Island with a gray-blue coat.
Russian Blue|Russia (Archangel Isles)|Silver-tipped blue coat; shy with strangers, devoted to family.
Russian White|Russia/Australia|A white version of the Russian Blue.
Sam Sawet|Thailand|An ancient Thai breed; the name means "the colour of copper or bronze".
Savannah|USA, 1986|Bred from the African serval. Very tall, can leap 2.5 m. Early generations are restricted in many places.
Scottish Fold|Scotland, 1961|Ear folds come from a cartilage gene that also causes painful joint disease; some countries discourage breeding them.
Selkirk Rex|Montana, USA, 1987|A curly-coated "sheep cat" with a plush, loose coat.
Serengeti|USA, 1994|Bred from Bengals and Orientals to look like a serval without wild blood.
Serrade Petit|France|A small, rare French breed.
Siamese|Thailand (Siam)|Colour points appear on cooler parts of the body because of a heat-sensitive enzyme. Famously talkative.
Siberian|Russia|Russia\'s national cat. Some people with cat allergies react less to them.
Singapura|Singapore|One of the smallest breeds (2–3.5 kg) with huge eyes.
Snowshoe|USA, 1960s|A Siamese-type with white paws; many love water.
Sokoke|Kenya|A rare natural breed from the Arabuko Sokoke forest with a "wood grain" tabby.
Somali|USA/Britain|A long-haired Abyssinian with a bushy fox-like tail.
Sphynx|Canada, 1966|Hairless but warm to the touch. Needs weekly baths because skin oils build up.
Suphalak|Thailand|A copper-brown Thai cat mentioned in the "Cat Book Poems" manuscripts.
Thai|Thailand|The "old-style" Siamese, with a rounder head than modern show Siamese.
Thai Lilac|Thailand|A lilac (pale gray-pink) Korat colour variety.
Tonkinese|Canada/USA, 1960s|A Siamese × Burmese mix with aqua eyes; very social.
Toyger|USA, 1980s|Bred to look like a little tiger to inspire tiger conservation.
Turkish Angora|Turkey (Ankara)|An ancient breed kept in a breeding programme at Ankara Zoo. Often white with odd eyes.
Turkish Van|Lake Van, Turkey|Known as the "swimming cat"; its water-resistant coat lets many enjoy water.
Turkish Vankedisi|Turkey|An all-white Van cat, often with one blue and one amber eye. A national treasure in Turkey.
Ukrainian Levkoy|Ukraine, 2000s|Hairless with folded ears; a very rare experimental breed.
York Chocolate|New York, USA, 1983|A long-haired chocolate cat from a farm in New York State.
Domestic Shorthair|Worldwide|Not a breed but a "moggy" of mixed ancestry: the most common pet cat, usually very healthy.
Domestic Longhair|Worldwide|A mixed-breed long-haired cat. Brush a few times a week to prevent mats.
Tuxedo Domestic|Worldwide|"Tuxedo" is a black-and-white bicolour pattern, not a breed.
Calico Domestic|Worldwide|Calico cats are almost always female because the orange/black colour genes are on the X chromosome.
Orange Tabby Domestic|Worldwide|About 80% of orange cats are male. All orange cats are tabbies.
Tortoiseshell Domestic|Worldwide|"Torties" mix black and orange; folklore credits them with "tortitude".
Labrador Retriever|Newfoundland, Canada; refined in Britain|One of the world\'s most popular dogs. Webbed toes and an "otter" tail make them great swimmers.
Golden Retriever|Scotland, 1860s|Bred by Lord Tweedmouth to retrieve waterfowl. Soft mouth: they can carry an egg without breaking it.
German Shepherd|Germany, 1899|A top police, guide and search-and-rescue dog. Needs mental work every day.
French Bulldog|France / England|Bat ears and a flat face. Can\'t swim well and overheat easily: keep cool.
Bulldog|England|Once bred for bull-baiting, today\'s Bulldog is gentle. Flat face causes breathing problems in heat.
Standard Poodle|Germany (refined in France)|Originally a water retriever; the show clip protected joints while swimming. Very intelligent and low-shedding.
Toy Poodle|France|A tiny poodle (under 4.5 kg) with the same big brain. Needs grooming every 4–6 weeks.
Beagle|England|A scent hound with a famous "bay" howl. Used by airports as sniffer dogs.
Rottweiler|Germany (Rottweil)|Once drove cattle and pulled butchers\' carts. Loyal and confident; needs training.
Dachshund|Germany|"Badger dog" in German. Long backs are prone to disc disease; avoid stairs and jumping.
German Shorthaired Pointer|Germany|A versatile hunting dog that points, retrieves and swims. Needs lots of exercise.
Pembroke Welsh Corgi|Wales|A herding dog that nips cattle heels. Queen Elizabeth II owned more than 30.
Cardigan Welsh Corgi|Wales|The older corgi breed, with a long fox-like tail.
Yorkshire Terrier|Yorkshire, England, 1800s|Bred to catch rats in mills. Silky coat grows like human hair.
Australian Shepherd|USA (despite the name)|Developed on American ranches to herd sheep. Often has striking blue or odd-coloured eyes.
Boxer|Germany|Bouncy and playful; they "box" with their front paws. Prone to heart conditions.
Siberian Husky|Siberia (Chukchi people)|Bred to pull light sleds over long distances. Escape artists that howl rather than bark.
Alaskan Malamute|Alaska (Mahlemut people)|A powerful freight-hauling sled dog. Thick double coat; struggles in heat.
Cavalier King Charles Spaniel|England|Named after King Charles II. Gentle lap dog, but prone to heart (MVD) disease.
Great Dane|Germany|One of the tallest breeds; Zeus held the record at 1.12 m tall. Gentle giants with short lifespans.
Doberman Pinscher|Germany, 1890s|Created by tax collector Louis Dobermann for protection. Sensitive and loyal.
Miniature Schnauzer|Germany|A farm ratter with a bearded face; "Schnauze" means snout.
Giant Schnauzer|Germany|Bred to drive cattle and later used as a police dog.
Shih Tzu|Tibet / China|"Little lion" dog bred for Chinese royalty. Needs daily brushing or a short "puppy cut".
Boston Terrier|Boston, USA|The "American Gentleman" because of its tuxedo markings.
Bernese Mountain Dog|Switzerland|A farm draft dog that pulled milk carts. Sadly short-lived (7–10 years).
Pomeranian|Pomerania (Poland/Germany)|Descended from large sled-type spitz dogs and bred small by Queen Victoria\'s fans.
Havanese|Cuba|Cuba\'s national dog; silky coat for the tropical heat.
Shetland Sheepdog|Shetland Islands, Scotland|A small herding dog; very vocal and quick to learn.
Brittany|Brittany, France|An energetic bird-hunting dog often born with a short tail.
English Springer Spaniel|England|Named for "springing" (flushing) birds. Popular sniffer dog.
Cocker Spaniel|England / USA|Named for hunting woodcock. Their long ears need regular cleaning.
Miniature American Shepherd|USA|A smaller cousin of the Australian Shepherd; still a busy herder.
Border Collie|Scotland/England border|Often called the most intelligent breed. Chaser the Border Collie learned over 1,000 toy names.
Rough Collie|Scotland|Made famous by "Lassie". Gentle and sensitive.
Basset Hound|France|Short legs and long ears help sweep scents toward the nose. Second only to the Bloodhound in scenting.
Bloodhound|Belgium / France|Its tracking evidence has been accepted in court. Can follow trails days old.
Chihuahua|Mexico|The smallest breed; likely descended from the ancient Techichi of the Toltecs.
Pug|China|Ancient Chinese royal companion. Flat face makes breathing and heat hard; keep them slim and cool.
Maltese|Mediterranean (Malta)|Over 2,000 years old; prized by Roman and Greek nobles.
Weimaraner|Germany|The "gray ghost". Bred for hunting big game; needs lots of exercise and company.
Vizsla|Hungary|A golden-rust "velcro dog" that hates being apart from its family.
Newfoundland|Newfoundland, Canada|Water rescue dogs with webbed feet; famous for saving drowning people.
Saint Bernard|Swiss Alps|Monks at the Great St Bernard Pass used them for mountain rescue. Barry saved over 40 people.
Bichon Frise|Mediterranean / France|A cheerful white powder-puff. Low-shedding but needs regular grooming.
Shiba Inu|Japan|An ancient Japanese hunting dog; cat-like and independent. Famous "Shiba scream".
Akita|Japan|Hachikō the Akita waited for his owner at a Tokyo station for 9 years.
Samoyed|Siberia (Samoyedic people)|The "Sammy smile" keeps them from drooling and icicles forming.
Chow Chow|China|Has a blue-black tongue and stiff, straight back legs.
Shar-Pei|China|Bred as a guard and fighting dog; loose wrinkles need skin care.
Dalmatian|Croatia (Dalmatia)|Born pure white; spots appear in the first weeks. Ran alongside horse-drawn fire carriages.
Whippet|England|A small sighthound that can reach 55 km/h. Couch potato at home.
Greyhound|Ancient Middle East / England|Fastest dog breed (~70 km/h). Many retired racers need homes.
Italian Greyhound|Italy|A miniature sighthound. Thin legs break easily; needs a sweater in cold weather.
Afghan Hound|Afghanistan|A silky-coated sighthound from the mountains; aloof but clownish.
Saluki|Middle East|One of the oldest breeds, depicted in Egyptian tombs.
Borzoi|Russia|Russian wolfhound bred by nobility for hunting wolves.
Irish Wolfhound|Ireland|The tallest breed on average; ancient hunters of wolves and elk.
Scottish Deerhound|Scotland|A rough-coated sighthound bred to course red deer.
Great Pyrenees|Pyrenees mountains (France/Spain)|A livestock guardian that protects sheep from wolves and bears, mostly at night.
Leonberger|Leonberg, Germany|Bred to resemble the lion on the town\'s coat of arms.
Mastiff|England|One of the heaviest breeds (up to 100 kg). Calm and dignified.
Bullmastiff|England, 1800s|Bred by gamekeepers to stop poachers silently.
Cane Corso|Italy|An ancient Italian guardian descended from Roman war dogs.
Rhodesian Ridgeback|Southern Africa|A ridge of backward-growing hair runs along its spine. Once tracked lions.
Basenji|Central Africa|The "barkless dog": yodels instead. Grooms itself like a cat.
Papillon|France / Belgium|"Butterfly" in French, because of its fringed ears.
Pekingese|China|Sacred to Chinese emperors; legend says it came from a lion and a monkey.
Lhasa Apso|Tibet|Guarded Buddhist monasteries indoors; alert to strangers.
Japanese Chin|Japan / China|A cat-like lap dog that often "spins" with joy.
West Highland White Terrier|Scotland|Bred white so hunters wouldn\'t mistake them for foxes.
Scottish Terrier|Scotland|The "Scottie": a bold little digger with a beard.
Jack Russell Terrier|England|Bred by Rev. John Russell to chase foxes. Tiny body, huge energy.
Airedale Terrier|Yorkshire, England|The "King of Terriers" and the largest terrier; used in WWI.
Bull Terrier|England|Its egg-shaped head is unique among breeds.
Staffordshire Bull Terrier|Staffordshire, England|Known in the UK as the "nanny dog" for being good with families.
American Pit Bull Terrier|USA|Strong and people-loving. Reward-based training and socialisation are key; breed-specific laws apply in some places.
Cairn Terrier|Scotland|Toto in "The Wizard of Oz" was a Cairn Terrier.
Border Terrier|England/Scotland border|An otter-headed working terrier with a wiry coat.
Wire Fox Terrier|England|A lively fox-bolting terrier with a crisp wiry coat.
Soft Coated Wheaten Terrier|Ireland|A silky, wheat-coloured farm terrier known for the "wheaten greetin\'" (jumping up).
Bedlington Terrier|England|Looks like a lamb but was bred to hunt rats and rabbits.
Australian Cattle Dog|Australia|Part dingo. One named Bluey lived to 29, a famous record.
Belgian Malinois|Belgium|A top military and police dog; needs a job every day.
Old English Sheepdog|England|Shaggy drover dog with a tail often docked historically (now banned in many countries).
Puli|Hungary|Its coat naturally forms long cords like dreadlocks.
Komondor|Hungary|A corded white guardian that blends in with sheep. Cords take up to 2 days to dry.
Portuguese Water Dog|Portugal|Herded fish into nets and carried messages between boats.
Irish Setter|Ireland|A glossy red bird dog; playful and slow to mature.
English Setter|England|Its speckled coat is called "belton".
Chesapeake Bay Retriever|Maryland, USA|An oily, waterproof coat for retrieving ducks in icy water.
Nova Scotia Duck Tolling Retriever|Nova Scotia, Canada|"Tolls" (lures) ducks by playing on the shore like a fox.
Flat-Coated Retriever|England|The "Peter Pan" of dogs: stays puppyish for life.
Keeshond|Netherlands|A Dutch barge dog with "spectacle" markings around the eyes.
Norwegian Elkhound|Norway|An ancient Viking companion that hunted moose.
Schipperke|Belgium|The "little captain": guarded barges and caught rats.
Xoloitzcuintli|Mexico|An ancient hairless dog of the Aztecs, also called the "Xolo".
Chinese Crested|China / Africa|Hairless with silky hair on head, tail and feet. Needs sunscreen.
Miniature Pinscher|Germany|The "King of Toys"; not a mini Doberman, but an older breed.
Affenpinscher|Germany|"Monkey terrier" in German, because of its monkey-like face.
Common Raccoon|North & Central America|The familiar masked bandit: adaptable and common in cities.
Albino Raccoon|North America|Albinism (no pigment) is very rare; these raccoons have pink eyes and poor eyesight.
Blonde Raccoon|North America|A rare pale colour morph of the common raccoon.
Cinnamon Raccoon|North America|A rare reddish colour morph.
Crab-eating Raccoon|Central & South America|A long-legged raccoon of mangroves and swamps that eats crabs.
Cozumel Pygmy Raccoon|Cozumel Island, Mexico|Critically Endangered: only a few hundred left on one island.
Ferret (Sable)|Domestic|The classic ferret colour: dark mask, legs and tail with a cream undercoat.
Ferret (Albino)|Domestic|White coat and red eyes; same needs as any ferret.
Ferret (Champagne)|Domestic|A soft tan "diluted chocolate" ferret.
Stoat (Ermine Winter)|Northern Hemisphere|In snowy areas stoats moult to white "ermine" fur; the black tail tip stays.
Stoat (Summer)|Northern Hemisphere|Brown above, cream below. Famous for a hypnotising "war dance" before hunting rabbits.
Least Weasel|Northern Hemisphere|The world\'s smallest carnivore: can weigh just 30 g.
Long-tailed Weasel|The Americas|Can kill prey much larger than itself and needs to eat often.
Black-footed Ferret|North American prairies|Endangered; depends on prairie dogs for food and burrows.
Virginia Opossum|North America|The only marsupial north of Mexico; eats thousands of ticks a season.
Leucistic Opossum|North America|Leucism makes it white but with dark eyes, unlike albinism.
Black-phase Opossum|North America|A dark colour phase, more common in some southern areas.
Short-tailed Opossum|South America|A small, solitary opossum sometimes kept legally as a pocket pet.
Common Opossum|Central & South America|Thrives in forests, farms and towns.
White-tailed Deer|The Americas|Raises its white tail as an alarm "flag" when running.
White-tailed Fawn|The Americas|A fawn left alone is usually fine; its mother is nearby.
Fallow Deer|Europe / Asia Minor|Palmate (flat) antlers and spotted coats; kept in parks since Roman times.
Reindeer|Arctic|Called caribou in North America. Their eyes change colour from gold in summer to blue in winter.
Reeves\'s Muntjac|China; introduced to Britain|The "barking deer"; males have small tusks.
Sika Deer|East Asia|The famous bowing deer of Nara, Japan.
Red Deer|Europe & Asia|One of the largest deer; stags roar during the autumn rut.
Axis (Chital) Deer|India & Sri Lanka|Keeps its spots all its life. Tigers\' favourite prey.
Budgerigar|Australia|Wild budgies are green; flocks of thousands roam the outback. Males have a blue cere (nose).
Cockatiel|Australia|The smallest cockatoo. Males usually whistle more.
Canary|Canary Islands|Once taken into coal mines to warn miners of gas.
Peach-faced Lovebird|Namibia & southwestern Africa|Lovebirds carry nesting material tucked into their back feathers.
African Grey Parrot|Central Africa|Famous talkers; Alex the parrot learned over 100 words. Endangered in the wild.
Scarlet Macaw|Central & South America|Gathers at clay licks to eat minerals.
Zebra Finch|Australia|Males learn their songs from their fathers.
Sun Conure|Northeastern South America|Bright and LOUD. Endangered in the wild due to trapping.
Sulphur-crested Cockatoo|Australia & New Guinea|Can live 70+ years; Cookie the cockatoo lived to 83.
Rock Pigeon|Europe, Asia & North Africa|Carried messages in both World Wars; Cher Ami saved nearly 200 soldiers.
Blue-and-gold Macaw|South America|Can crack hard nuts with a beak strong enough to bite through wood.
Java Sparrow|Indonesia|Vulnerable in the wild; males sing and "dance" to females.
Eastern Gray Squirrel|Eastern North America|Introduced to Britain, Ireland and Italy, where it outcompetes red squirrels.
Red Squirrel|Europe & Asia|Ear tufts in winter. Declining in Britain.
Fox Squirrel|Central & eastern USA|The largest tree squirrel in North America.
Black Squirrel|North America|A melanistic gray squirrel. Common in parts of Canada and Michigan.
Albino Gray Squirrel|North America|Rare; some towns celebrate their white squirrel populations.
Southern Flying Squirrel|Eastern North America|Nocturnal glider with big eyes; glows pink under UV light.
Abert\'s Squirrel|Southwestern USA|Tasselled ears; lives almost entirely in ponderosa pines.
Fancy Mouse (Pink-eyed White)|Domestic|The classic white mouse, used by fanciers for centuries.
Agouti Mouse|Domestic|"Agouti" hairs are banded, giving the wild brown look.
Black Mouse|Domestic|A glossy self-black fancy mouse.
Satin Cream Mouse|Domestic|"Satin" hair has a shiny glass-like sheen.
Pied Mouse|Domestic|Patchy white-and-colour marking.
Siamese Mouse|Domestic|Pointed colouring like a Siamese cat.
Spiny Mouse|Africa & Middle East|Stiff spines on its back; can shed skin to escape predators and regrow it.
Hooded Fancy Rat|Domestic|Coloured head and a stripe down the back on a white body.
Dumbo Rat|Domestic|Low-set round ears like Dumbo the elephant.
Rex Rat|Domestic|Curly coat and curly whiskers.
Hairless Rat|Domestic|Needs extra warmth and food to stay warm.
Siamese Rat|Domestic|Pointed colours darken in cooler parts of the body.
Black Berkshire Rat|Domestic|Black top with a white belly.
Agouti Rat|Domestic|The wild brown colour of the brown rat.
Fancy Goldfish|China|Fancy goldfish have short bodies and swim slowly; they need big filtered tanks, not bowls.
Betta (Halfmoon)|Thailand|The halfmoon\'s tail spreads 180°. Bettas build bubble nests.
Clownfish|Indo-Pacific reefs|Lives among sea anemones, protected by a special slime layer.
Guppy|Northeast South America|Livebearers: babies are born swimming.
Koi (Kohaku)|Japan|Kohaku (white with red) is the classic koi. Koi can live over 50 years.
Angelfish|Amazon basin|A tall cichlid that pairs for life and guards its eggs.
Neon Tetra|Amazon basin|Its glowing stripe helps schools stay together in dark water.
Blue Tang|Indo-Pacific reefs|Has a sharp spine near its tail. Rarely bred in captivity.
Oscar|South America|A clever cichlid that recognises owners and can sulk.
Discus|Amazon basin|Parents feed fry with a slime from their skin.
Molly (Dalmatian)|Central America|A spotted livebearer that tolerates slightly salty water.
Corydoras Catfish|South America|Peaceful bottom-dwellers that "wink" and gulp air.
Syrian Hamster (Golden)|Syria & Turkey|The original golden pet hamster.
Syrian Hamster (Long-haired)|Domestic|"Teddy bear" hamster: males have longer "skirts" of fur.
Roborovski Dwarf|Mongolia & China|Smallest and fastest hamster; better to watch than to hold.
Winter White Dwarf|Siberia & Kazakhstan|Can turn white in winter when daylight shortens.
Campbell\'s Dwarf|Mongolia & Russia|Sociable but can be nippy; prone to diabetes.
Chinese Hamster|Northern China & Mongolia|Mouse-like body with a longer tail; a good climber.
Panda Syrian|Domestic|A black-and-white banded Syrian colour pattern.
Ball Python|West & Central Africa|Curls into a ball when scared. Thousands of colour "morphs" exist.
Corn Snake|Southeastern USA|Named for its belly pattern, like Indian corn. Great beginner snake.
California Kingsnake|Western USA & Mexico|Immune to rattlesnake venom; eats other snakes.
Honduran Milk Snake|Central America|A harmless mimic of the venomous coral snake.
Western Hognose|Central North America|Plays dead dramatically; mildly venomous saliva, harmless to people.
Garter Snake|North America|Gives birth to live young and hibernates in big groups.
Rosy Boa|Southwestern USA & Mexico|Small, slow and gentle; one of the calmest snakes.
Green Tree Python|New Guinea & Australia|Babies are yellow or red and turn green as adults.
Banana Ball Python|Captive-bred morph|A bright yellow ball python colour morph.
Boa Constrictor|Central & South America|Gives birth to live young; can reach 3 m or more.
Standard Gray|Domestic (Andes origin)|The natural wild colour of the chinchilla.
Beige|Domestic|A soft champagne colour mutation.
White Mosaic|Domestic|White with patches of gray.
Black Velvet|Domestic|Dark velvety back fading to a white belly.
Violet|Domestic|A soft lavender-gray mutation.
Ebony|Domestic|Dark all over, including the belly.
Sapphire|Domestic|A rare blue-gray mutation.
Central Chimpanzee|Central Africa (Gabon, Congo, Cameroon)|The most numerous chimp subspecies, still Endangered.
Eastern Chimpanzee|East Africa (Tanzania, Uganda, DRC)|The subspecies Jane Goodall studied at Gombe.
Western Chimpanzee|West Africa|Critically Endangered. Some even use spears to hunt and cool off in pools.
Nigeria-Cameroon Chimpanzee|Nigeria & Cameroon|The rarest chimp subspecies.
Bonobo|DR Congo|Peaceful, female-led societies that resolve conflict with affection.
Common Squirrel Monkey|Amazon basin|Travels in troops of up to 100+.
Black-capped Squirrel Monkey|Western Amazon|Has a dark cap and lives in flooded forests.
Central American Squirrel Monkey|Costa Rica & Panama|Vulnerable: only a small range on the Pacific coast.
White-faced Capuchin|Central America|Rubs plants and insects on its fur as medicine.
Tufted Capuchin|South America|Uses stones as hammers and anvils to crack nuts.
Common Marmoset|Brazil|Usually born as twins; fathers do a lot of carrying.
Pygmy Marmoset|Western Amazon|The smallest true monkey: about 100 g.
Cotton-top Tamarin|Colombia|Critically Endangered; recognised by its white crest.
Golden Lion Tamarin|Brazil\'s Atlantic Forest|Saved by zoos and reintroduction; still Endangered.
Emperor Tamarin|Western Amazon|Named for its long white "mustache".
Geoffroy\'s Spider Monkey|Central America|Uses its tail as a fifth hand.
Black Howler Monkey|South America|Only males are black; females and babies are blonde.
Japanese Macaque|Japan|"Snow monkeys" that live farther north than any other non-human primate.
Night Monkey (Owl Monkey)|Central & South America|The only truly nocturnal monkey.
Vervet Monkey|Africa|Have different alarm calls for leopards, eagles and snakes.
Rhesus Macaque|South & Southeast Asia|Helped discover the Rh blood factor; adaptable and common.
Western Lowland Gorilla|Central Africa|The most numerous gorilla, yet Critically Endangered.
Mountain Gorilla|Virunga Mountains & Bwindi|Conservation has helped them grow to over 1,000 individuals.
Bornean Orangutan|Borneo|Males develop big cheek pads (flanges).
Sumatran Orangutan|Sumatra|Uses sticks as tools and leaves as umbrellas.
Tapanuli Orangutan|Sumatra (Batang Toru)|Described in 2017: the rarest great ape.
Lar Gibbon|Southeast Asia|Also called the white-handed gibbon.
Siamang|Malaysia & Sumatra|A throat sac amplifies its song across kilometres.
Northern White-cheeked Gibbon|Vietnam, Laos & China|Males are black and females golden.
Western Hoolock Gibbon|India, Bangladesh & Myanmar|India\'s only ape.
Agile Gibbon (Golden)|Sumatra & Borneo|Can leap up to 10 m between branches.
Ring-tailed Lemur|Madagascar|Sunbathes in a "yoga" pose each morning.
Black-and-white Ruffed Lemur|Madagascar|A major seed-disperser and Critically Endangered.
Red Ruffed Lemur|Madagascar (Masoala)|Critically Endangered; calls loudly to its group.
Coquerel\'s Sifaka|Madagascar|Dances sideways across open ground.
Gray Mouse Lemur|Madagascar|One of the world\'s smallest primates (60 g).
Aye-aye|Madagascar|Taps trees and listens for grubs: like a woodpecker.
Slow Loris|Southeast Asia|One of the few venomous mammals. Persecuted by the pet trade.
Senegal Bushbaby|Sub-Saharan Africa|Can leap over 2 m; named for its baby-like cry.
Philippine Tarsier|Philippines|Each eye is bigger than its brain; can\'t move its eyes, so it turns its head 180°.
Holland Lop|Netherlands|A small lop with ears that hang down.
Netherland Dwarf|Netherlands|One of the smallest breeds (around 1 kg).
Lionhead|Belgium|A woolly mane around the head.
Flemish Giant|Belgium|The largest rabbit breed: can weigh over 7 kg.
Mini Rex|USA|Plush velvety coat; easy to handle.
English Angora|Turkey / Britain|Wool can be spun into yarn; needs daily grooming.
Dutch|Netherlands / England|Classic white blaze and "saddle" markings.
Mini Lop|Germany|A compact lop-eared rabbit.
Harlequin|France|Alternating colour bands like a harlequin costume.
Californian|USA|White with dark points like a Himalayan rabbit.
American Guinea Pig|Domestic|The classic short-haired guinea pig.
Abyssinian|Domestic|Coat grows in swirls called rosettes. (Not to be confused with the cat breed.)
Peruvian|Domestic|Very long hair that grows forward over the face; needs daily grooming.
Teddy|Domestic|A dense, kinked coat that sticks up like a teddy bear.
Skinny Pig|Domestic|Nearly hairless; needs a warm room and extra food.
Silkie (Sheltie)|Domestic|Long silky hair that flows back from the head.
Texel|Domestic|Long, curly coat; needs careful grooming.
Salt & Pepper Hedgehog|Domestic|The standard banded-quill African pygmy hedgehog.
Albino Hedgehog|Domestic|White quills and red eyes.
Cinnamon Hedgehog|Domestic|Light brown quills and a pink nose.
Chocolate Chip Hedgehog|Domestic|Mostly white quills with dark flecks.
Red Fox|Northern Hemisphere|The most widespread wild carnivore on Earth.
Arctic Fox (Winter)|Arctic tundra|Fur turns white in winter; can handle -50 °C.
Fennec Fox|Sahara Desert|Huge ears radiate heat; furry soles protect from hot sand.
Silver Fox|North America & Russia|A dark colour morph of the red fox.
Gray Fox|North & Central America|Climbs trees with hooked claws.
Red-eared Slider|Southern USA|The world\'s most common pet turtle and an invasive species when released.
Eastern Box Turtle|Eastern USA|Can close its shell completely with a hinged bottom (plastron).
Russian Tortoise|Central Asia|Hibernates many months a year in the wild; good burrower.
Sulcata Tortoise|Sahel, Africa|Grows huge and digs deep burrows; lives 70+ years.
Painted Turtle|North America|Can survive being frozen in winter mud.
Hermann\'s Tortoise|Southern Europe|Has a horny tip on its tail.
Bearded Dragon|Australia|Waves an arm to show submission and puffs its beard when stressed.
Leopard Gecko|Pakistan, India & Afghanistan|Has eyelids (unlike most geckos) and can drop its tail.
Crested Gecko|New Caledonia|Thought extinct until rediscovered in 1994.
Green Iguana|Central & South America|Has a "third eye" (parietal eye) that senses light.
Blue-tongued Skink|Australia & Indonesia|Sticks out a bright blue tongue to scare predators.
Veiled Chameleon|Yemen & Saudi Arabia|Tongue can reach twice its body length.
Pacman Frog|South America|A sit-and-wait predator with a huge mouth.
White\'s Tree Frog|Australia & New Guinea|The "dumpy frog": calm and long-lived.
Red-eyed Tree Frog|Central America|Sleeps by day with eyes closed and bright colours hidden.
Tomato Frog|Madagascar|Releases a sticky glue-like skin secretion when threatened.
Blue Poison Dart Frog (captive-bred)|Suriname|Captive-bred frogs aren\'t toxic because toxins come from wild prey.
Wild-type Axolotl|Lake Xochimilco, Mexico|Dark green-brown with gold flecks: the natural colour.
Leucistic Axolotl|Captive-bred|Pinkish white with dark eyes and red gills.
Golden Albino Axolotl|Captive-bred|Golden with pale eyes; light-sensitive.
Melanoid Axolotl|Captive-bred|All dark with no shiny iridophores.
Copper Axolotl|Captive-bred|A copper-coloured morph with reddish eyes.
Shetland Pony|Shetland Islands, Scotland|Small but very strong for its size; thick double coat.
Falabella|Argentina|One of the smallest horse breeds, under 86 cm.
Welsh Pony|Wales|Hardy, athletic and popular for children\'s riding.
Connemara Pony|Ireland|Ireland\'s only native breed; great jumpers.
Palomino Miniature Horse|Domestic|"Palomino" is a golden coat with a white mane and tail.
Kunekune|New Zealand|"Fat and round" in Māori; grazes grass more than other pigs. Has tassels (piri piri) under the chin.
Juliana|Europe|A small, spotted "painted miniature" pig.
Vietnamese Pot-bellied|Vietnam|Popularised as pets in the 1980s; often grows larger than expected.
Pink Mini Pig|Domestic|Pink skin sunburns easily; needs shade and mud.
Asian Small-clawed Otter|South & Southeast Asia|The smallest otter; uses nimble paws to find food.
North American River Otter|North America|Can hold its breath for up to 8 minutes.
Sea Otter|North Pacific|Uses rocks as tools; a keystone species protecting kelp forests.`;

  // species-specific breed lookup (Abyssinian exists for cat and guinea pig)
  const BREED = {};
  let sp = null; const order = ['cat', 'dog', 'raccoon', 'weasel', 'possum', 'deer', 'bird', 'squirrel', 'mouse', 'rat', 'fish', 'hamster', 'snake', 'chinchilla', 'chimp', 'monkey', 'ape', 'lemur', 'rabbit', 'guineapig', 'hedgehog', 'fox', 'turtle', 'lizard', 'frog', 'axolotl', 'pony', 'pig', 'otter'];
  // Lines are in species order; walk the species variant lists to attribute each line.
  PS.breedInfo = function (spId, vName) {
    if (!PS._breedBuilt) buildBreeds();
    return BREED[spId + '|' + vName] || null;
  };
  function buildBreeds() {
    PS._breedBuilt = true;
    const lines = LINES.split('\n').map(l => l.split('|'));
    const byName = {}; lines.forEach((l, i) => { (byName[l[0]] = byName[l[0]] || []).push({ origin: l[1], fact: l[2], i }); });
    order.forEach(id => {
      const s = PS.SPECIES[id]; if (!s) return;
      s.variants.forEach(v => {
        const c = byName[v.name]; if (!c || !c.length) return;
        BREED[id + '|' + v.name] = c.length > 1 ? c.shift() : c[0];
      });
    });
    void sp;
  }

  // auto profile from the in-game build of a breed
  PS.breedProfile = function (spId, v) {
    const s = PS.SPECIES[spId], out = [];
    if (spId === 'dog') {
      const sz = { XS: ['Toy', 'under 5 kg'], S: ['Small', '5–10 kg'], M: ['Medium', '10–25 kg'], L: ['Large', '25–45 kg'], XL: ['Giant', '45 kg+'] }[v.sizeCode] || null;
      if (sz) out.push(['Size', `${sz[0]} (${sz[1]})`]);
    } else if (spId === 'cat') {
      const sz = { S: ['Small', '2.5–4 kg'], M: ['Medium', '3.5–5.5 kg'], L: ['Large', '5–9 kg'] }[v.sizeCode] || null;
      if (sz) out.push(['Size', `${sz[0]} (${sz[1]})`]);
    }
    const coat = { s: 'Short coat: brush weekly', m: 'Medium coat: brush 2–3× a week', l: 'Long coat: brush daily to prevent mats', h: 'Hairless: needs baths, sunscreen and warmth', c: 'Curly/rex coat: gentle brushing, low shedding', w: 'Wiry coat: hand-stripping or trimming', f: 'Fluffy double coat: heavy seasonal shedding' }[v.coat];
    if (coat && (spId === 'cat' || spId === 'dog' || spId === 'rabbit' || spId === 'guineapig')) out.push(['Coat care', coat]);
    if (v.face === 'f' || v.snout === 'f') out.push(['Health note', 'Flat-faced (brachycephalic): watch for breathing trouble, heat and eye problems']);
    if (v.ears === 'f' && spId === 'cat') out.push(['Health note', 'Folded ears are linked to a cartilage/joint condition']);
    const diff = Math.max(1, Math.min(5, s.difficulty + (v.diffMod || 0)));
    out.push(['Care difficulty', '★'.repeat(diff) + '☆'.repeat(5 - diff)]);
    return out;
  };
})();
