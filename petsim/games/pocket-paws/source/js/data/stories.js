// Story mode: a different 3-chapter tale for every animal type.
// goal types: feed, play, pet, clean, sleep, train, cook, buy, water, bond (min), happy (min overall mood)
(function () {
  const PS = window.PS;
  const C = (title, intro, goals, outro, reward = 100) => ({ title, intro, goals, outro, reward });
  const G = (type, n, label) => ({ type, n, label });

  PS.STORIES = {
    cat: { title: 'The Kitten Who Chased the Moon', narrator: 'Mayor Maple 🍁', chapters: [
      C('A Box in the Rain', 'A cardboard box washed up at the dock during last night\'s storm. Inside: a soggy, very offended kitten. She needs warmth, food, and maybe a little dignity.',
        [G('feed', 2, 'Feed the kitten twice'), G('clean', 1, 'Dry & groom her'), G('pet', 3, 'Gain her trust with gentle pets')],
        'She purrs for the first time — a tiny engine starting up. The island feels a little warmer.'),
      C('Midnight Zoomies', 'Every night at 3 a.m., something knocks the mayor\'s teacups off the shelf. You know exactly who it is. Burn off that energy!',
        [G('play', 3, 'Play 3 times'), G('sleep', 1, 'Get her to nap'), G('buy', 1, 'Buy a toy or treat at the store')],
        'The teacups are safe. Mostly.'),
      C('Moon over the Lighthouse', 'Tonight the full moon rises over the lighthouse and your cat stares at it like it owes her money. Cook her a feast and show her she\'s home.',
        [G('cook', 1, 'Cook a homemade meal'), G('train', 2, 'Teach 2 tricks'), G('bond', 40, 'Reach 40 bond')],
        'She never catches the moon. But she curls up in your lap under it, and that\'s better. THE END 🌙', 300)
    ] },
    dog: { title: 'Rescue at the Lighthouse', narrator: 'Captain Biscuit ⚓', chapters: [
      C('Found on the Beach', 'A shaggy pup was spotted chasing waves alone near the lighthouse. No collar, big paws, bigger heart.',
        [G('feed', 2, 'Give a proper meal'), G('water', 2, 'Offer fresh water'), G('pet', 2, 'Say hello')],
        'The pup flops over for belly rubs. Paperwork filed: you\'re officially a dog person.'),
      C('Sit, Stay, Sandcastle', 'The island\'s Sandcastle Festival needs a mascot who can sit politely. Time for training!',
        [G('train', 3, 'Train 3 tricks'), G('play', 2, 'Play fetch'), G('clean', 1, 'Bath before the festival')],
        'Your pup wins "Goodest Boy/Girl" — out of one contestant, but still.'),
      C('The Foggy Night', 'Fog rolls in and the lighthouse lamp breaks. Your dog\'s barking guides the fishing boats home!',
        [G('cook', 1, 'Cook a hero\'s dinner'), G('bond', 50, 'Reach 50 bond'), G('happy', 70, 'Keep mood above 70')],
        'Every sailor on the island owes your dog a biscuit. That\'s a lot of biscuits. THE END 🐕', 300)
    ] },
    raccoon: { title: 'The Midnight Bandit', narrator: 'Ranger Fern 🌲', chapters: [
      C('Trash Panda Trouble', 'An orphaned raccoon kit was found raiding bins. Ranger Fern has a rehab license and needs your help raising it to be wild again.',
        [G('feed', 3, 'Feed balanced meals (no junk!)'), G('water', 2, 'Provide water for washing food'), G('clean', 1, 'Clean the enclosure')],
        'The kit dunks every bite in water before eating. Very fancy.'),
      C('Little Thief, Big Brain', 'Raccoons can open latches, jars and even zippers. Keep that brain busy or it\'ll find your snacks.',
        [G('play', 3, 'Give enrichment playtime'), G('buy', 1, 'Buy a puzzle or foraging toy'), G('cook', 1, 'Make an Omnivore Platter')],
        'It solved the puzzle feeder in 14 seconds. Then the cabinet. Then the fridge.'),
      C('Back to the Woods', 'A healthy, sassy, nearly grown raccoon. Wildlife belongs in the wild — prepare it for a soft release.',
        [G('happy', 75, 'Peak condition (mood 75+)'), G('sleep', 2, 'Rest up for the journey')],
        'At dusk, the raccoon looks back once... then waddles into the forest, free. You did it right. THE END 🦝', 350)
    ] },
    weasel: { title: 'Ferret Flash and the Lost Sock', narrator: 'Professor Hob 🎓', chapters: [
      C('The Dooking Begins', 'A ferret has arrived from the shelter, and something in your house is already missing. Settle the little noodle in.',
        [G('feed', 2, 'Feed a high-protein meal'), G('play', 2, 'Play the war dance game'), G('pet', 2, 'Snuggle time')],
        'It weasel-war-danced straight into a wall. Then did it again. Pure joy.'),
      C('The Great Sock Heist', 'Seventeen socks are gone. The trail leads under the sofa. Keep the ferret entertained before it steals the curtains.',
        [G('buy', 1, 'Buy a tunnel or toy'), G('play', 3, 'Burn energy with play'), G('clean', 1, 'Clean the bedding (ferrets get musky!)')],
        'The sock stash is found! Also: two keys, a spoon, and the TV remote.'),
      C('Snow-white Stoat', 'Winter arrives and a wild stoat in ermine white visits the garden. Show it your ferret is well cared for — and leave the wild one wild.',
        [G('cook', 1, 'Cook a Ferret Protein Bowl'), G('bond', 40, 'Reach 40 bond'), G('sleep', 1, 'Nap in the hammock')],
        'The stoat vanishes into the snow. Your ferret yawns and steals your other sock. THE END 🦦', 300)
    ] },
    possum: { title: 'Playing Possum', narrator: 'Nurse Clover 🍀', chapters: [
      C('Joey in a Pouch', 'Nurse Clover found a mother opossum hit by a car — but her joey survived. It needs warmth and gentle care.',
        [G('feed', 3, 'Small, frequent feeds'), G('sleep', 1, 'Let it rest somewhere warm'), G('pet', 1, 'Gentle handling only')],
        'The joey grips your finger with its tiny tail. Heart: stolen.'),
      C('Tick Patrol', 'Opossums eat thousands of ticks a season! Help your joey build strong bones with calcium-rich foods.',
        [G('cook', 1, 'Cook an Omnivore Platter (calcium!)'), G('play', 2, 'Climbing practice'), G('clean', 1, 'Groom & clean')],
        'It played dead when a leaf fell on it. Totally normal possum behavior. Award-worthy, even.'),
      C('Night Wanderer', 'Grown and strong, it\'s time for release near the woodland creek.',
        [G('happy', 70, 'Get it into top shape'), G('water', 2, 'Hydrate before release')],
        'It hisses dramatically, shows all 50 teeth (most of any land mammal in North America!), then strolls into the night. THE END 🌙', 300)
    ] },
    deer: { title: 'The Fawn in the Meadow', narrator: 'Ranger Fern 🌲', chapters: [
      C('Don\'t Touch the Fawn!', 'Hikers report a "lost" fawn. Ranger Fern explains: mothers leave fawns hidden for hours. But this one IS injured. You\'re cleared to help.',
        [G('water', 2, 'Hydrate gently'), G('feed', 2, 'Feed appropriate browse'), G('sleep', 1, 'Quiet rest — deer stress easily')],
        'Its spots shimmer like sunlight through leaves. It wobbles to its feet.'),
      C('Spots and Sprints', 'The fawn grows fast. It needs space to run and as little human contact as possible so it stays wild.',
        [G('play', 2, 'Let it run in the meadow'), G('cook', 1, 'Prepare a Browse Bowl'), G('clean', 1, 'Tidy the meadow pen')],
        'A perfect leap over the fence — then right back in for dinner.'),
      C('Autumn Release', 'The leaves turn gold. A herd grazes at the forest edge. It\'s time.',
        [G('happy', 75, 'Strong and healthy (mood 75+)'), G('feed', 1, 'One last meal')],
        'It joins the herd, tail flashing white. Some goodbyes are the happiest endings. THE END 🍂', 400)
    ] },
    bird: { title: 'Songs on the Wind', narrator: 'Maestro Pip 🎵', chapters: [
      C('A Feather at the Window', 'A little bird keeps tapping on your window. The island pet shelter says it\'s been waiting for a home.',
        [G('feed', 2, 'Feed seeds & pellets'), G('water', 2, 'Fresh water daily'), G('pet', 2, 'Talk to it softly')],
        'It bobs its head and whistles back at you. A duet!'),
      C('Flock of One', 'Birds are flock animals — YOU are the flock now. They need company, toys and a varied diet.',
        [G('buy', 1, 'Buy a bell or foraging toy'), G('play', 3, 'Play & sing together'), G('cook', 1, 'Make Birdie Bread or Chop')],
        'It learned the island jingle. And the microwave beep. Mostly the microwave beep.'),
      C('The Island Concert', 'Maestro Pip invites your bird to sing at the Harvest Concert!',
        [G('train', 3, 'Practice 3 songs (tricks)'), G('bond', 45, 'Reach 45 bond'), G('clean', 1, 'Spa misting before the show')],
        'Standing ovation! Even the seagulls applauded. THE END 🎶', 300)
    ] },
    squirrel: { title: 'The Great Nut Heist', narrator: 'Old Man Oakley 🌳', chapters: [
      C('Fell from the Drey', 'A baby squirrel fell from its leafy nest during a storm. Oakley says it needs a rehabber — that\'s you!',
        [G('feed', 3, 'Frequent tiny meals'), G('sleep', 2, 'Lots of naps'), G('pet', 1, 'Keep it calm & warm')],
        'Its tail is fluffier every day. It\'s mostly tail now.'),
      C('Cache Me If You Can', 'Your squirrel hides nuts EVERYWHERE. Shoes. Pockets. The mayor\'s hat.',
        [G('buy', 1, 'Buy nuts or a foraging box'), G('play', 3, 'Climbing & foraging play'), G('cook', 1, 'Cook a Forage Mix')],
        'Squirrels forget where most nuts are buried — which plants whole forests!'),
      C('Treetop Freedom', 'The big oak at the island\'s edge is the perfect home for a grown squirrel.',
        [G('happy', 70, 'Healthy & happy'), G('water', 1, 'A drink for the road')],
        'It scampers up the oak and chatters down at you. That\'s squirrel for "thanks." THE END 🌰', 300)
    ] },
    mouse: { title: 'The Tiny Tenant', narrator: 'Mrs. Crumb 🧀', chapters: [
      C('Who\'s in the Pantry?', 'Mrs. Crumb\'s bakery got a fancy mouse surrendered by a family that moved away. It needs a proper home.',
        [G('feed', 2, 'Feed pellets (not cheese!)'), G('clean', 1, 'Set up clean bedding'), G('water', 1, 'Fill the water bottle')],
        'Fun fact: mice actually prefer grains and seeds over cheese.'),
      C('Wheel of Wonder', 'Mice can run kilometers a night. Give it something to do!',
        [G('buy', 1, 'Buy a wheel or tunnel'), G('play', 3, 'Run on the wheel'), G('cook', 1, 'Cook a Veggie Confetti Salad')],
        'It runs so fast the wheel squeaks a little song.'),
      C('Mouse Mansion', 'Build the coziest mouse life on the island.',
        [G('bond', 35, 'Reach 35 bond'), G('happy', 70, 'Mood 70+'), G('train', 1, 'Learn to come when called')],
        'Mrs. Crumb names a pastry after your mouse. "The Squeakroll." THE END 🐭', 250)
    ] },
    rat: { title: 'The Clever Rat Academy', narrator: 'Dean Whiskerton 📚', chapters: [
      C('Enrollment Day', 'A rescued rat has been accepted into the island\'s (very small) Academy. First: basic care.',
        [G('feed', 2, 'Balanced meals'), G('water', 2, 'Fresh water'), G('pet', 3, 'Build trust')],
        'It bruxes — grinding its teeth happily. That\'s a rat purr!'),
      C('Puzzle Exams', 'Rats can learn their names, tricks and even mazes. Exam time!',
        [G('train', 3, 'Pass 3 trick exams'), G('play', 2, 'Play-fight & tickle (rats laugh!)'), G('buy', 1, 'Buy a puzzle toy')],
        'Scientists really have recorded rats "laughing" ultrasonically when tickled.'),
      C('Graduation', 'Cap and gown (tiny). Cook a celebration feast.',
        [G('cook', 1, 'Cook Rice & Veggie Mash'), G('bond', 50, 'Reach 50 bond'), G('clean', 1, 'Groom for photos')],
        'Valedictorian. Of course. THE END 🎓', 300)
    ] },
    fish: { title: 'Pond of Wishes', narrator: 'Grandma Koi 🎏', chapters: [
      C('The Murky Pond', 'Grandma Koi says the island pond used to grant wishes — until it got dirty. Bring it back to life with a new fish friend.',
        [G('clean', 2, 'Water change x2'), G('feed', 2, 'Feed (just a pinch!)')],
        'The water sparkles. Something glimmers at the bottom...'),
      C('Bubbles & Balance', 'Healthy water means happy fish. Learn the nitrogen cycle the fun way.',
        [G('buy', 1, 'Buy a bubbler or water kit'), G('play', 2, 'Enrichment time'), G('cook', 1, 'Make gel food or a pea snack')],
        'Your fish blows a bubble that looks exactly like a heart. Coincidence? Grandma Koi says no.'),
      C('Make a Wish', 'Under the full moon, the pond is clear as glass.',
        [G('happy', 80, 'Perfect conditions (mood 80+)'), G('bond', 30, 'Reach 30 bond')],
        'You make a wish. Your fish does a little flip. Some wishes come true quietly. THE END 🌕', 250)
    ] },
    hamster: { title: 'Wheel of Fortune', narrator: 'Mr. Pockets 🥜', chapters: [
      C('Cheeks Full of Dreams', 'Mr. Pockets runs the general store and has a hamster who keeps "borrowing" sunflower seeds.',
        [G('feed', 2, 'Feed a proper seed mix'), G('clean', 1, 'Deep, clean bedding (hamsters love to burrow!)'), G('sleep', 1, 'Let it sleep in the day')],
        'Its cheeks hold half its body weight in snacks. Impressive. Concerning.'),
      C('Midnight Marathon', 'Hamsters run up to 9 km a night! Help yours stay fit.',
        [G('buy', 1, 'Buy a wheel'), G('play', 3, 'Wheel sessions'), G('cook', 1, 'Make a protein crumble')],
        'It ran so far the store\'s pedometer broke.'),
      C('The Golden Seed', 'Legend says a golden sunflower seed is hidden on the island...',
        [G('bond', 35, 'Reach 35 bond'), G('happy', 70, 'Mood 70+'), G('train', 1, 'Teach it to come out to say hi')],
        'It finds the golden seed — and gives it to you. Then immediately takes it back. THE END 🐹', 250)
    ] },
    snake: { title: 'Scales of Trust', narrator: 'Dr. Sol 🦎', chapters: [
      C('Cold-blooded, Warm-hearted', 'A snake was surrendered to Dr. Sol\'s reptile center. People are scared of it. Show them it\'s just a noodle.',
        [G('clean', 1, 'Set up clean substrate & heat'), G('water', 1, 'Fresh water bowl'), G('sleep', 1, 'Let it settle (hide!)')],
        'It peeks out of the hide and flicks its tongue at you. Curious, not cranky.'),
      C('Shed Day', 'Its eyes turn cloudy blue — a shed is coming! Humidity is key.',
        [G('buy', 1, 'Buy a mister or new substrate'), G('clean', 1, 'Raise humidity'), G('feed', 1, 'Feed after the shed')],
        'One perfect, inside-out shed in a single piece. Dr. Sol frames it.'),
      C('Snake Ambassador', 'The island school wants a visit from a "scary" snake. Time to change minds.',
        [G('cook', 1, 'Prepare a proper rodent dinner'), G('bond', 30, 'Reach 30 trust'), G('play', 2, 'Enrichment exploration')],
        'Twenty kids gently touch smooth scales. Twenty new snake fans. THE END 🐍', 300)
    ] },
    chinchilla: { title: 'Dust Bath Diaries', narrator: 'Madame Fluff 🎀', chapters: [
      C('The Softest Creature', 'Chinchillas have the densest fur of any land animal — up to 60 hairs per follicle! Madame Fluff has one needing a home.',
        [G('feed', 2, 'Unlimited hay & pellets'), G('clean', 1, 'A dust bath (NEVER water!)'), G('water', 1, 'Fresh water')],
        'It rolls in the dust bath like a tiny tornado. Poof!'),
      C('Popcorn Party', 'Happy chinchillas "popcorn" — jumping straight up in joy.',
        [G('play', 3, 'Popcorn play sessions'), G('buy', 1, 'Buy a wheel or tunnel'), G('cook', 1, 'Make a Hay Herb Garden')],
        'Popcorn! Popcorn! Popcorn! Wall-surf!'),
      C('Cool Summer', 'A heatwave hits. Chinchillas overheat easily — keep it cool and calm.',
        [G('sleep', 2, 'Rest in a cool spot'), G('happy', 75, 'Mood 75+'), G('bond', 40, 'Reach 40 bond')],
        'You made it through summer. The chinchilla sleeps in a marble tile like a tiny king. THE END 🐭', 300)
    ] },
    // ======================= v3 stories =======================
    chimp: { title: 'The Chimp Who Learned to Trust', narrator: 'Dr. Jane Banyan 🌿', chapters: [
      C('A Crate at the Harbor', 'Customs officers found a frightened young chimp in a crate at the harbor — rescued from illegal pet traders. Dr. Banyan runs the island\'s temporary primate care center and needs your help.',
        [G('feed', 2, 'Offer a forage meal'), G('water', 2, 'Give fresh water'), G('pet', 3, 'Sit nearby and groom gently')],
        'Slowly, a small hand reaches out and grooms your sleeve back. In chimp language, that means "friend."'),
      C('Puzzles & Pant-hoots', 'Chimps are brilliant problem-solvers and get bored fast. Bored chimps get sad — and destructive!',
        [G('play', 3, 'Play enrichment games'), G('buy', 1, 'Buy a puzzle or climbing net'), G('train', 2, 'Learn 2 cooperative behaviors')],
        'The chimp solves a three-lock puzzle box in 40 seconds, then pant-hoots in triumph. Dr. Banyan is impressed.'),
      C('A Family in the Forest', 'A sanctuary across the sea has a chimp family ready to adopt. Your friend needs to be healthy and confident for the journey.',
        [G('cook', 1, 'Cook a Rainforest Forage Bowl'), G('bond', 50, 'Reach 50 bond'), G('happy', 75, 'Mood above 75')],
        'At the sanctuary, an old female chimp embraces the youngster. It looks back once at you... and runs to climb with its new family. THE END 🐵', 350)
    ] },
    monkey: { title: 'Little Hands, Big Hearts', narrator: 'Keeper Mango 🥭', chapters: [
      C('Tiny Escapees', 'A tiny monkey slipped out of a storm-damaged wildlife center and is hiding in the mayor\'s fruit bowl. Keeper Mango asks you to look after it until the enclosure is fixed.',
        [G('feed', 2, 'Feed bugs, veggies and a little fruit'), G('water', 1, 'Fresh water'), G('pet', 2, 'Earn its trust')],
        'It chitters happily and stuffs a blueberry in its cheek. Then another. Then four more.'),
      C('Troop Time', 'Monkeys are never meant to live alone. Lots of play and gentle company keep them healthy.',
        [G('play', 3, 'Play 3 times'), G('clean', 1, 'Social grooming'), G('buy', 1, 'Buy a climbing toy')],
        'The monkey swings, chases and finally falls asleep wrapped in its own tail.'),
      C('Back to the Canopy', 'The rainforest enclosure is rebuilt with a whole troop waiting. Time for one last feast together.',
        [G('cook', 1, 'Make a homemade monkey meal'), G('bond', 45, 'Reach 45 bond'), G('sleep', 1, 'A good night\'s rest')],
        'The troop calls; your little friend calls back and races up the vines. Every visit, it still comes to say hello. THE END 🐒', 300)
    ] },
    ape: { title: 'Gentle Giants of the Mist', narrator: 'Ranger Kofi 🌧️', chapters: [
      C('An Orphan Ape', 'An orphaned young ape arrived on the island after a long journey from a wildlife rescue. It is huge, shy and very sad.',
        [G('feed', 2, 'Offer leafy browse'), G('pet', 3, 'Quiet company'), G('water', 1, 'Fresh water')],
        'It sighs deeply — and leans its big head against your shoulder.'),
      C('Swinging Lessons', 'Apes need to climb, swing and build cozy nests every night. Let\'s strengthen those long arms!',
        [G('play', 3, 'Climbing play'), G('sleep', 2, 'Build a nest and rest'), G('buy', 1, 'Buy a climbing net')],
        'Hand over hand it swings through the trees, then builds a perfect leaf nest. A natural.'),
      C('Home in the Reserve', 'A protected forest reserve has a family group with room for one more. Get your friend strong and confident.',
        [G('cook', 1, 'Cook a forage bowl'), G('bond', 55, 'Reach 55 bond'), G('happy', 75, 'Mood above 75')],
        'At the reserve, a silverback rumbles a low welcome. Your friend walks into the misty forest, finally home. THE END 🦍', 350)
    ] },
    lemur: { title: 'The Lemur Who Loved the Sun', narrator: 'Professor Vanilla 🌼', chapters: [
      C('Sunbathing Sleepyhead', 'A sleepy lemur from the island research station needs a temporary keeper. Lemurs love to sit with arms wide open, soaking up the morning sun!',
        [G('feed', 2, 'Feed leaves, veggies and fruit'), G('pet', 2, 'Gentle hellos'), G('sleep', 1, 'A cozy nap')],
        'It sits cross-legged in the sun like a tiny yoga teacher. Pure bliss.'),
      C('Stink Fights & Silly Leaps', 'Lemurs leap, scent-mark and play rough with friends. Time to burn energy!',
        [G('play', 3, 'Leaping play'), G('train', 1, 'Target training'), G('buy', 1, 'Buy a climbing toy')],
        'Boing! Boing! The lemur leaps across three trees and lands perfectly.'),
      C('Madagascar Calling', 'A breeding program for endangered lemurs has room for your friend. One last feast!',
        [G('cook', 1, 'Make a forage bowl'), G('bond', 45, 'Reach 45 bond'), G('happy', 70, 'Mood above 70')],
        'Its babies will help save the species. You get a postcard every spring. THE END 🙉', 300)
    ] },
    rabbit: { title: 'The Great Binky Contest', narrator: 'Granny Clover 🍀', chapters: [
      C('A Shy New Bun', 'A rescue rabbit arrives in a carrier, ears flat and nose twitching at a hundred twitches a minute.',
        [G('feed', 2, 'Hay and greens'), G('water', 2, 'Fresh water'), G('pet', 2, 'Let it sniff your hand')],
        'It flops onto its side — the "dead bunny flop." Don\'t panic: that means it feels totally safe!'),
      C('Binky Practice', 'Happy rabbits do "binkies": jumping and twisting mid-air. The island Binky Contest is soon!',
        [G('play', 3, 'Zoomie time'), G('buy', 1, 'Buy a dig box or tunnel'), G('clean', 1, 'Brush its coat')],
        'A triple binky with a twist! The crowd (two squirrels) goes wild.'),
      C('Contest Day', 'Today\'s the big day. A happy, healthy bunny always wins hearts.',
        [G('cook', 1, 'Make a Garden Salad'), G('bond', 45, 'Reach 45 bond'), G('happy', 75, 'Mood above 75')],
        'First place in the Binky Contest! Your bun celebrates by... binkying. THE END 🐰', 300)
    ] },
    guineapig: { title: 'Wheek Means Welcome', narrator: 'Chef Paprika 🌶️', chapters: [
      C('The Fridge Door Fan', 'A guinea pig was left at the vet clinic. Every time the fridge opens it shouts WHEEK WHEEK!',
        [G('feed', 2, 'Pellets with vitamin C'), G('water', 1, 'Fresh water'), G('pet', 2, 'Gentle chin scratches')],
        'It "popcorns" — tiny happy hops straight into the air.'),
      C('Veggie Taste Test', 'Chef Paprika wants to know: which veggies does our little critic like best?',
        [G('cook', 1, 'Make a Garden Salad'), G('feed', 2, 'Taste-test 2 meals'), G('buy', 1, 'Buy fresh greens or chew sticks')],
        'Red bell pepper wins by a landslide. Vitamin C AND crunchy!'),
      C('A Friend for Life', 'Guinea pigs are herd animals. A bonded friend makes everything better.',
        [G('play', 3, 'Floor-time play'), G('bond', 40, 'Reach 40 bond'), G('happy', 70, 'Mood above 70')],
        'You\'re officially part of the herd. Wheek! THE END 🐹', 300)
    ] },
    hedgehog: { title: 'Prickles in the Night', narrator: 'Nightwatch Nell 🌙', chapters: [
      C('The Spiky Ball', 'A hedgehog arrived rolled into a tight spiky ball. It huffs and pops if you move too fast.',
        [G('feed', 2, 'Hedgehog kibble'), G('water', 1, 'Fresh water'), G('pet', 3, 'Let it smell you (slowly!)')],
        'The ball slowly unrolls. A tiny nose. Two shiny eyes. Hello!'),
      C('Midnight Marathon', 'Hedgehogs can run kilometers every night. Time to set up a proper wheel and dig box.',
        [G('play', 3, 'Night-time play'), G('buy', 1, 'Buy a wheel or dig box'), G('sleep', 1, 'Daytime snooze')],
        'It runs until dawn, then falls asleep inside your sleeve.'),
      C('Self-anointing Surprise', 'When hedgehogs smell something new they foam at the mouth and lick it onto their quills. Weird? Yes. Normal? Also yes!',
        [G('cook', 1, 'Make a Hedgehog Hunt Mix'), G('clean', 1, 'Gentle foot bath'), G('bond', 40, 'Reach 40 bond')],
        'It anoints itself with your scent. You\'ve been officially approved. THE END 🦔', 300)
    ] },
    fox: { title: 'The Fox at the Edge of the Woods', narrator: 'Ranger Fern 🌲', chapters: [
      C('Tangled in a Net', 'A young fox was found tangled in an old fishing net on the beach. It needs care before going back to the wild.',
        [G('feed', 2, 'A wild-style meal'), G('water', 2, 'Fresh water'), G('clean', 1, 'Clean the scrapes')],
        'The fox watches you with amber eyes. Not trusting... but curious.'),
      C('Pouncing Practice', 'Foxes hunt by leaping high and diving nose-first into the snow. Let\'s practice wild skills!',
        [G('play', 3, 'Pounce play'), G('buy', 1, 'Buy a dig box'), G('sleep', 1, 'Rest in a den')],
        'A perfect mouse-pounce! Right into a pile of leaves.'),
      C('Back to the Woods', 'The scrapes have healed. Wild foxes must stay wary of people, so keep goodbyes short.',
        [G('cook', 1, 'Cook a Forest Fox Feast'), G('happy', 75, 'Mood above 75'), G('bond', 30, 'Reach 30 bond')],
        'At dusk the fox trots to the treeline, stops, looks back... and vanishes. THE END 🦊', 300)
    ] },
    turtle: { title: 'Slow and Steady', narrator: 'Old Shellby 🐚', chapters: [
      C('The Ancient Visitor', 'A turtle was found crossing the island road — very slowly. Old Shellby says turtles can outlive people!',
        [G('feed', 2, 'Greens & pellets'), G('water', 1, 'Soaking water'), G('clean', 1, 'Gentle shell scrub')],
        'It blinks very slowly. You decide that means "thank you."'),
      C('Sunbathing Science', 'Turtles need UVB sunlight and warmth to stay healthy. Let\'s set up the perfect basking spot.',
        [G('buy', 1, 'Buy a basking rock or UVB lamp'), G('sleep', 2, 'Basking naps'), G('play', 2, 'Enrichment')],
        'It stretches out every leg to soak up the sun. Maximum relaxation.'),
      C('The Turtle Race', 'The island holds a "race" every summer. Nobody is fast. Everyone wins.',
        [G('cook', 1, 'Cook a Bug & Greens Bowl'), G('happy', 70, 'Mood above 70'), G('bond', 35, 'Reach 35 bond')],
        'Your turtle crosses the finish line after 47 minutes. A new island record! THE END 🐢', 300)
    ] },
    lizard: { title: 'Dragon of the Sunny Rock', narrator: 'Dr. Sol 🦎', chapters: [
      C('Cold-blooded Newcomer', 'A lizard came to the island in a reptile rescue shipment. It\'s cold and sluggish — it needs heat!',
        [G('feed', 2, 'Calcium-dusted bugs'), G('water', 1, 'Misting & water'), G('sleep', 1, 'Warm up and rest')],
        'Warm at last, it does a little head bob. Hello to you too.'),
      C('Hunting Practice', 'Chasing insects keeps lizards fit and sharp.',
        [G('play', 3, 'Bug-chasing play'), G('buy', 1, 'Buy a basking rock'), G('clean', 1, 'Fresh substrate')],
        'Snap! Snap! Snap! Three crickets in three seconds.'),
      C('The Glowing Scales', 'With proper UVB and calcium, your lizard is ready for the Island Reptile Fair.',
        [G('cook', 1, 'Make a gut-loaded Bug Bowl'), G('bond', 35, 'Reach 35 bond'), G('happy', 70, 'Mood above 70')],
        'Best in Show! Your lizard waves one tiny arm. (That means "I submit" in lizard... but we\'ll call it a victory wave.) THE END 🦎', 300)
    ] },
    frog: { title: 'Rainy Night Chorus', narrator: 'Maestro Pip 🎵', chapters: [
      C('Puddle Jumper', 'After a storm, a frog hopped into the town hall and refused to leave. Maestro Pip says it has a beautiful voice.',
        [G('feed', 2, 'Live insects'), G('water', 2, 'Dechlorinated water'), G('clean', 1, 'Mist the enclosure')],
        'RIBBIT. The windows rattle. Wow, that\'s loud for something so small!'),
      C('Hop Training', 'Frogs need to stretch those powerful legs.',
        [G('play', 3, 'Hopping play'), G('buy', 1, 'Buy a hide or mister'), G('sleep', 1, 'Daytime doze')],
        'A long jump of twenty times its body length! Gold medal!'),
      C('The Concert', 'Tonight the island holds the Rainy Night Concert, and your frog is the lead singer.',
        [G('cook', 1, 'Make Earthworm Bites'), G('happy', 70, 'Mood above 70'), G('bond', 30, 'Reach 30 bond')],
        'The whole island croaks along. Best concert ever. THE END 🐸', 300)
    ] },
    axolotl: { title: 'The Smiling Salamander', narrator: 'Grandma Koi 🎏', chapters: [
      C('A Pink Surprise', 'A child won an axolotl at a fair (it shouldn\'t happen!). It\'s in a warm little bowl and needs a proper cool tank.',
        [G('clean', 2, 'Water changes'), G('feed', 2, 'Sinking pellets or worms'), G('pet', 1, 'Wave hello through the glass')],
        'Its frilly gills fluff out wide. Axolotl for "much better, thanks."'),
      C('Regrowing Wonders', 'Axolotls can regrow legs, gills and even parts of their heart! Scientists from the mainland want to visit.',
        [G('play', 2, 'Tank enrichment'), G('buy', 1, 'Buy a hide or bubbler'), G('sleep', 1, 'A calm rest')],
        'The scientists are delighted — and so is the axolotl, who smiles for every photo.'),
      C('Back to the Lake', 'Wild axolotls only live in the canals of one lake in Mexico. A conservation team invites your axolotl to their breeding program.',
        [G('cook', 1, 'Make Earthworm Bites'), G('happy', 70, 'Mood above 70'), G('bond', 30, 'Reach 30 bond')],
        'Its babies will help save a species. It smiles one last smile. THE END 🫧', 300)
    ] },
    pony: { title: 'The Little Pony Who Could', narrator: 'Farmer Hazel 🌾', chapters: [
      C('Out in the Rain', 'A small pony was found standing alone in a muddy field. Its hooves are overgrown and its mane is full of burrs.',
        [G('feed', 2, 'Hay & pony nuts'), G('water', 2, 'Fresh water'), G('clean', 1, 'Groom out the mud and burrs')],
        'Clean and fed, the pony nuzzles your pocket looking for snacks. Cheeky!'),
      C('Show Ring Practice', 'The island fair has a "Best Groomed Pony" class. Let\'s practice walking, trotting and standing nicely.',
        [G('train', 2, 'Learn 2 ground manners'), G('play', 2, 'Trotting play'), G('buy', 1, 'Buy a hoof kit or jolly ball')],
        'It trots in a perfect circle. Farmer Hazel claps.'),
      C('Fair Day', 'The big day! A happy pony with a shining coat steals the show.',
        [G('cook', 1, 'Make a Warm Pony Mash'), G('bond', 50, 'Reach 50 bond'), G('happy', 75, 'Mood above 75')],
        'Blue ribbon! The pony wears it proudly... then tries to eat it. THE END 🐴', 300)
    ] },
    pig: { title: 'Truffle Trouble', narrator: 'Farmer Hazel 🌾', chapters: [
      C('Not So Mini', 'Someone sold a "teacup pig" that turned out to be... not teacup. Farmer Hazel asks you to give it a proper home.',
        [G('feed', 2, 'Mini pig pellets'), G('water', 2, 'Fresh water'), G('pet', 2, 'Belly rubs')],
        'It flops over for belly rubs with a happy grunt. Instant friends.'),
      C('Rooting Around', 'Pigs need to root and dig. Let\'s give it a proper rooting spot before it digs up the mayor\'s garden.',
        [G('play', 3, 'Rooting play'), G('buy', 1, 'Buy a dig box or pool'), G('clean', 1, 'A good scrub')],
        'Too late. The mayor\'s tulips are... rearranged. But the pig is very happy.'),
      C('The Truffle Hunt', 'Pigs have amazing noses! The island chef wants help finding truffles in the forest.',
        [G('cook', 1, 'Cook a Veggie Mash'), G('train', 1, 'Learn "find it!"'), G('bond', 45, 'Reach 45 bond')],
        'Snuffle snuffle... TRUFFLE! The chef cries happy tears. THE END 🐷', 300)
    ] },
    otter: { title: 'Holding Hands in the River', narrator: 'Ranger Kofi 🌧️', chapters: [
      C('The Oily Pup', 'An otter pup was found after a small oil spill. Its fur needs cleaning to keep it warm.',
        [G('clean', 2, 'Careful washing'), G('feed', 2, 'Fresh fish'), G('water', 1, 'Fresh water')],
        'Clean and dry, it squeaks and grooms its fluffy fur for an hour.'),
      C('Swimming School', 'Otters need to learn to dive, hunt and juggle pebbles (yes, really!).',
        [G('play', 3, 'Splashing play'), G('buy', 1, 'Buy a splash pool or ice block'), G('sleep', 1, 'Nap on its back')],
        'It juggles a pebble on its chest. Show-off.'),
      C('A River Family', 'A wild otter family has been seen in the clean upper river. Time to get strong for release.',
        [G('cook', 1, 'Make an Otter Seafood Platter'), G('happy', 75, 'Mood above 75'), G('bond', 35, 'Reach 35 bond')],
        'Your otter slips into the river. Two others swim up... and they hold hands as they float away. THE END 🦦', 350)
    ] }
  };
})();
