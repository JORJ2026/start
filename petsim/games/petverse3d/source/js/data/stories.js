/* PetVerse 3D — story mode: a different story for every animal type.
 * goal types: feed drink play pet clean sleep vet cook buy adopt happy(hours avg>=70) health(>=N) bond(>=N) */
PS.data.STORIES = {
  cat: { title: 'Whiskers in the Rain', starter: 'Domestic Shorthair Tabby', name: 'Drizzle',
    intro: 'A soaked tabby kitten has been crying under your porch for two nights. Tonight she lets you get close.',
    chapters: [
      { t: 'Under the Porch', s: 'The kitten is starving and shivering. Get some food into her and let her rest.', g: [['feed',2],['sleep',1]], r: 120 },
      { t: 'A Name and a Purr', s: 'She flinches at sudden movements. Earn her trust slowly with gentle pets and play.', g: [['pet',6],['play',3]], r: 150 },
      { t: 'The Sneezing Week', s: 'Drizzle starts sneezing — alley kittens often carry an upper respiratory infection. Get her checked.', g: [['vet',1],['drink',3]], r: 180 },
      { t: 'Home Cooking', s: 'Your neighbour, a retired vet nurse, shares a pâté recipe. Cook her something special (taurine!).', g: [['cook',1],['clean',2]], r: 200 },
      { t: 'The Window Seat', s: 'Keep Drizzle happy and healthy for a full day. She has finally chosen you.', g: [['happy',24],['bond',60]], r: 400 }
    ] },
  dog: { title: 'The Shelter Kennel #12', starter: 'Mixed Breed (Mutt)', name: 'Biscuit',
    intro: 'Kennel #12 has been overlooked for 300 days. Biscuit is scheduled for transfer tomorrow — unless you adopt him.',
    chapters: [
      { t: 'Gotcha Day', s: 'Bring Biscuit home. He is nervous in the car — feed him and give him water.', g: [['feed',2],['drink',2]], r: 120 },
      { t: 'Learning to Play', s: 'Biscuit has never had a toy. Buy one and teach him what fun is.', g: [['buy',1],['play',5]], r: 160 },
      { t: 'Bath Day Battle', s: 'He hates water. Make bath time calm, then reward with pets.', g: [['clean',2],['pet',6]], r: 160 },
      { t: 'The Old Limp', s: 'Biscuit limps after running. Take him to the vet and follow up with rest.', g: [['vet',1],['sleep',2]], r: 200 },
      { t: 'Best Boy', s: 'Show the shelter staff how far he has come: a full day of happiness and a strong bond.', g: [['happy',24],['bond',70]], r: 450 }
    ] },
  raccoon: { title: 'Masked Bandit Rehab', starter: 'Common Raccoon', name: 'Bandit',
    intro: 'You are a newly licensed wildlife rehabilitator. An orphaned raccoon kit arrives — the goal is release back to the wild.',
    chapters: [
      { t: 'Intake', s: 'The kit is dehydrated. Water first, then food.', g: [['drink',3],['feed',2]], r: 150 },
      { t: 'Curious Paws', s: 'Raccoons need puzzles to keep wild skills sharp. Buy enrichment and let it forage.', g: [['buy',1],['play',4]], r: 180 },
      { t: 'Wash Before Dinner', s: 'Cook a forager\'s bowl and serve it with water to wash in.', g: [['cook',1],['feed',2]], r: 200 },
      { t: 'Pre-release Exam', s: 'A vet must check for parasites and distemper before release.', g: [['vet',1],['health',90]], r: 220 },
      { t: 'Back to the Woods', s: 'Keep Bandit thriving for a day — but not too tame. Then it is time to say goodbye.', g: [['happy',24]], r: 500 }
    ] },
  weasel: { title: 'The Ferret Who Stole Everything', starter: 'Domestic Ferret (Sable)', name: 'Ziggy',
    intro: 'Your socks are vanishing. Your keys are gone. The culprit? A rescued ferret with a stash under the sofa.',
    chapters: [
      { t: 'War Dance', s: 'Ziggy bounces sideways — the ferret "weasel war dance". Play with him!', g: [['play',4],['feed',2]], r: 130 },
      { t: 'Fast Metabolism', s: 'Ferrets eat many small meals. Feed often and keep water fresh.', g: [['feed',4],['drink',3]], r: 150 },
      { t: 'Tunnel Vision', s: 'Buy a tunnel so he can hide treasures somewhere that is not your shoe.', g: [['buy',1],['play',4]], r: 170 },
      { t: 'Musky Business', s: 'Bath him gently (not too often — it makes the smell worse) and cook him a meaty meal.', g: [['clean',1],['cook',1]], r: 200 },
      { t: 'The Great Stash', s: 'Ziggy trusts you enough to show you his stash. A full happy day and a deep bond.', g: [['happy',24],['bond',60]], r: 400 }
    ] },
  possum: { title: 'Playing Possum', starter: 'Virginia Opossum', name: 'Petunia',
    intro: 'A mother opossum was hit by a car. One joey survived, clinging to her fur. You promise to raise it.',
    chapters: [
      { t: 'The Joey', s: 'Tiny and cold. Keep her warm with sleep and small feedings.', g: [['sleep',2],['feed',2]], r: 140 },
      { t: 'Calcium Matters', s: 'Without calcium, opossum bones soften. Cook the calcium-boost plate.', g: [['cook',1],['health',85]], r: 180 },
      { t: 'Night Owl', s: 'Opossums are nocturnal. Play with her in the evening hours.', g: [['play',4],['pet',4]], r: 170 },
      { t: 'Tick Eater', s: 'Opossums groom off ticks. Make sure she is parasite-free at the vet.', g: [['vet',1],['clean',2]], r: 200 },
      { t: 'Hanging by a Tail', s: 'Petunia is strong and healthy. One last perfect day before release.', g: [['happy',24]], r: 420 }
    ] },
  deer: { title: 'The Fawn in the Tall Grass', starter: 'White-tailed Fawn', name: 'Clover',
    intro: 'Most "abandoned" fawns are not abandoned — mothers leave them hidden. But Clover\'s mother never came back after three days.',
    chapters: [
      { t: 'Wait and Watch', s: 'Rehabbers confirmed she is truly orphaned. Get fluids in her, then rest.', g: [['drink',3],['sleep',2]], r: 150 },
      { t: 'Browse, Not Bread', s: 'Never feed bread or corn. Mix proper browse for her rumen.', g: [['cook',1],['feed',3]], r: 180 },
      { t: 'Spots Fading', s: 'She needs space to run. Keep her active but calm.', g: [['play',4],['happy',8]], r: 200 },
      { t: 'Check-up', s: 'A vet checks her weight and parasites before the soft-release pen.', g: [['vet',1],['health',90]], r: 220 },
      { t: 'Into the Treeline', s: 'Keep her wild: minimal petting, maximum health. One last day before release.', g: [['happy',24]], r: 520 }
    ] },
  bird: { title: 'Sky Without a Cage', starter: 'African Grey Parrot', name: 'Echo',
    intro: 'Echo, a 30-year-old African grey, was surrendered when her owner moved to a care home. She says "goodnight, Harold" every evening.',
    chapters: [
      { t: 'Goodnight, Harold', s: 'Echo is grieving and plucking feathers. Give her company and food.', g: [['pet',5],['feed',2]], r: 150 },
      { t: 'Foraging Brain', s: 'Greys are as smart as toddlers. Buy a toy and play.', g: [['buy',1],['play',5]], r: 170 },
      { t: 'Fresh Chop', s: 'Seed-only diets cause disease. Cook her a rainbow veggie chop.', g: [['cook',1],['clean',2]], r: 200 },
      { t: 'Feather Check', s: 'A vet checks her plucking and calcium levels.', g: [['vet',1],['health',90]], r: 220 },
      { t: 'New Words', s: 'Echo says your name for the first time. Keep her happy for a full day.', g: [['happy',24],['bond',70]], r: 450 }
    ] },
  fish: { title: 'The Carnival Goldfish', starter: 'Common Goldfish', name: 'Nemo',
    intro: 'You won a goldfish in a plastic bag at the fair. Goldfish can live 20+ years — if they get a proper tank.',
    chapters: [
      { t: 'Out of the Bag', s: 'Condition the water before Nemo goes in. Then feed lightly.', g: [['clean',1],['feed',1]], r: 120 },
      { t: 'New Tank Syndrome', s: 'Ammonia spikes in new tanks. Keep the water clean.', g: [['clean',2],['health',80]], r: 150 },
      { t: 'Less is More', s: 'Overfeeding is the #1 killer. Feed carefully — and cook a pea gel meal for digestion.', g: [['cook',1],['feed',2]], r: 180 },
      { t: 'Upgrade', s: 'Buy something to improve the tank, and get a check-up for those white spots.', g: [['buy',1],['vet',1]], r: 200 },
      { t: 'Twenty Years Ahead', s: 'Keep the tank pristine for one full day.', g: [['happy',24]], r: 380 }
    ] },
  snake: { title: 'Cold Blooded, Warm Hearted', starter: 'Corn Snake', name: 'Maize',
    intro: 'A corn snake escaped from a neighbour years ago and has been living in your shed. Winter is coming — it will not survive.',
    chapters: [
      { t: 'The Shed', s: 'Get Maize warm. Buy a heat lamp — snakes cannot make their own body heat.', g: [['buy',1],['sleep',1]], r: 160 },
      { t: 'First Meal', s: 'Offer a properly thawed mouse. Never live prey.', g: [['feed',1],['drink',2]], r: 160 },
      { t: 'Stuck Shed', s: 'Low humidity leaves rings of old skin. Mist and clean the terrarium.', g: [['clean',3]], r: 170 },
      { t: 'Mouth Check', s: 'Maize was outside for a long time. Get a vet exam for mouth rot and mites.', g: [['vet',1],['health',90]], r: 220 },
      { t: 'Basking', s: 'Calm, warm, fed. Keep Maize thriving for a full day.', g: [['happy',24]], r: 400 }
    ] },
  squirrel: { title: 'Nutty Professor', starter: 'Eastern Grey Squirrel', name: 'Hazel',
    intro: 'A storm knocked a drey (nest) out of your oak tree. One baby squirrel is left, eyes barely open.',
    chapters: [
      { t: 'Warmth First', s: 'Baby squirrels must be warm before they are fed. Sleep, then water.', g: [['sleep',2],['drink',2]], r: 140 },
      { t: 'Not Just Nuts', s: 'All-nut diets cause bone disease. Cook a balanced trail mix.', g: [['cook',1],['feed',2]], r: 180 },
      { t: 'Parkour', s: 'Squirrels need to climb. Buy a climbing log and play.', g: [['buy',1],['play',5]], r: 180 },
      { t: 'Wild Check', s: 'Before release, a vet confirms she is healthy.', g: [['vet',1],['health',90]], r: 220 },
      { t: 'Back to the Oak', s: 'One perfect day, then Hazel returns to the oak tree.', g: [['happy',24]], r: 420 }
    ] },
  mouse: { title: 'The Lab Mice Rescue', starter: 'Fancy Mouse (White)', name: 'Pip',
    intro: 'A research lab closed and its mice need homes. Pip is shy and has never seen sunlight.',
    chapters: [
      { t: 'Bright New World', s: 'Pip hides in the bedding. Feed and give water.', g: [['feed',2],['drink',2]], r: 110 },
      { t: 'Friends', s: 'Mice are social. Adopt a companion for Pip.', g: [['adopt',1],['pet',4]], r: 160 },
      { t: 'Fresh Bedding', s: 'Mice are clean animals. Change the bedding often.', g: [['clean',2],['play',3]], r: 150 },
      { t: 'Mini Chef', s: 'Cook a Rodent Power Chop.', g: [['cook',1],['health',85]], r: 170 },
      { t: 'Squeaks of Joy', s: 'A full day of happy mice.', g: [['happy',24]], r: 350 }
    ] },
  rat: { title: 'Rat City Heroes', starter: 'Dumbo Rat', name: 'Remy',
    intro: 'Remy was rescued from a hoarding case with 80 other rats. He is clever, gentle, and wheezing a bit.',
    chapters: [
      { t: 'That Wheeze', s: 'Rats are prone to respiratory infections. Vet visit first!', g: [['vet',1],['drink',2]], r: 160 },
      { t: 'Dust-Free', s: 'Dusty bedding hurts rat lungs. Buy paper bedding and clean.', g: [['buy',1],['clean',2]], r: 160 },
      { t: 'Clever Boy', s: 'Rats can learn tricks! Play puzzle games.', g: [['play',5],['pet',5]], r: 170 },
      { t: 'Remy\'s Ratatouille', s: 'Cook something nice for your little chef.', g: [['cook',1],['feed',2]], r: 180 },
      { t: 'Bruxing & Boggling', s: 'Happy rats grind their teeth and their eyes "boggle". A full happy day.', g: [['happy',24],['bond',60]], r: 400 }
    ] },
  hamster: { title: 'Hammy\'s Big Escape', starter: 'Syrian Hamster (Golden)', name: 'Hammy',
    intro: 'Your classroom hamster is coming home for the summer. Hamsters are escape artists — and they hate being woken up.',
    chapters: [
      { t: 'Settling In', s: 'Feed Hammy and let him sleep during the day.', g: [['feed',2],['sleep',2]], r: 110 },
      { t: 'Wheel of Fortune', s: 'Buy a proper silent wheel and let him run.', g: [['buy',1],['play',4]], r: 150 },
      { t: 'Spring Cleaning', s: 'Change the bedding (leave a little old nest so it smells like home).', g: [['clean',2],['drink',2]], r: 150 },
      { t: 'Cheek Pouches', s: 'Cook a hamster protein platter and watch him stuff his cheeks.', g: [['cook',1],['pet',3]], r: 170 },
      { t: 'Back to School', s: 'Return Hammy healthy and happy after a perfect day.', g: [['happy',24]], r: 350 }
    ] },
  chinchilla: { title: 'Dust Storm Diva', starter: 'Standard Grey Chinchilla', name: 'Mochi',
    intro: 'Mochi has the softest fur on earth (60 hairs per follicle!) — and very specific demands.',
    chapters: [
      { t: 'No Water Baths!', s: 'Wet fur grows fungus. Buy dust bath sand and give a proper dust bath.', g: [['buy',1],['clean',1]], r: 150 },
      { t: 'Hay Is Life', s: 'Chinchilla teeth never stop growing. Feed hay & pellets.', g: [['feed',3],['drink',2]], r: 150 },
      { t: 'Popcorning', s: 'Happy chinchillas jump straight up. Play with Mochi!', g: [['play',5]], r: 160 },
      { t: 'Herbal Medley', s: 'Cook the herbal hay medley and keep her cool.', g: [['cook',1],['health',90]], r: 180 },
      { t: 'Diva Approved', s: 'A full day of chinchilla bliss.', g: [['happy',24],['bond',60]], r: 400 }
    ] }
};
