/* Story mode: a different storyline for every animal type.
 goal types: feed, water, pet, play, clean, special, sleep, cook, buy, vet, bond(n=value), train, days, heal, parade, health(n=value), treat */
(function (PS) {
  'use strict';
  const g = (type, n, label) => ({ type, n, label });
  const C = (title, text, goals, reward) => ({ title, text, goals, reward: reward || 40 });
  PS.STORIES = {
    cat: { title: 'The Stray Under the Porch', breed: 95, look: 0, age: 0.4, name: 'Pebble', chapters: [
      C('Something in the Rain', 'A thunderstorm rolls over town. Under your porch, two green eyes blink at you — a soaked, shivering kitten. She hisses, but her belly growls louder.', [g('feed', 1, 'Put out food'), g('water', 1, 'Fill the water bowl'), g('pet', 2, 'Gently pet her')]),
      C('Trust Takes Time', 'Pebble now sleeps on the porch mat, but she still bolts at loud noises. Cats build trust through play and patience.', [g('play', 3, 'Play with Pebble'), g('bond', 30, 'Reach 30 bond')]),
      C('The First Check-up', 'You notice Pebble scratching her ears. Every rescued stray deserves a vet visit: vaccines, a parasite check and a microchip scan.', [g('vet', 1, 'Visit the vet'), g('buy', 1, 'Buy a care item')]),
      C('A Scratch Above the Rest', 'Pebble has discovered your sofa. Give her somewhere better to stretch those claws!', [g('special', 3, 'Use the scratching post'), g('clean', 1, 'Groom her')]),
      C('Home Cooking', 'Your neighbour swears by a homemade chicken bowl. Remember: cats need taurine!', [g('cook', 1, 'Cook a cat recipe'), g('feed', 2, 'Feed two meals')]),
      C('Forever Home', 'The posters asking "Lost kitten?" got no calls. Pebble chose you. Make it official.', [g('bond', 75, 'Reach 75 bond'), g('days', 2, 'Care for her for 2 days')], 120)] },
    dog: { title: 'Second Chance Shelter Dog', breed: 99, look: 1, age: 0.8, name: 'Rusty', chapters: [
      C('Kennel 14', 'At the shelter, every dog barks — except the one in kennel 14. Rusty just watches, tail tucked. You sign the papers.', [g('feed', 1, 'Feed Rusty'), g('water', 1, 'Give water'), g('pet', 3, 'Show some kindness')]),
      C('Walkies', 'Rusty has energy to burn and no idea how to use it. Daily exercise is non-negotiable for dogs.', [g('special', 3, 'Go for walks/runs'), g('play', 2, 'Play fetch')]),
      C('Sit, Stay, Good Boy', 'Training builds confidence. Short, happy sessions with rewards work best.', [g('train', 3, 'Train a trick 3 times'), g('treat', 2, 'Reward with treats')]),
      C('The Muddy Puddle Incident', 'Rusty found the only puddle in the county and rolled in it. Twice.', [g('clean', 2, 'Bathe and brush')]),
      C('Kitchen Helper', 'A bland chicken-and-rice bowl is every dog\'s favourite. Just skip the onions and garlic!', [g('cook', 1, 'Cook a dog recipe'), g('vet', 1, 'Annual check-up')]),
      C('The Parade', 'The town\'s Pet Parade is this weekend. Rusty wants to march!', [g('parade', 1, 'Finish a Pet Parade level'), g('bond', 80, 'Reach 80 bond')], 140)] },
    raccoon: { title: 'Midnight Bandit (Wildlife Rehab)', breed: 0, age: 0.35, name: 'Bandit', chapters: [
      C('Orphan in the Chimney', 'A wildlife hotline calls: a baby raccoon was found alone after its mother was hit by a car. You volunteer at the rehab centre to raise him until release.', [g('feed', 2, 'Bottle-time meals'), g('sleep', 1, 'Let him nap')]),
      C('Clever Little Hands', 'Raccoons explore with their paws and need puzzles — boredom equals destruction.', [g('special', 3, 'Forage box sessions'), g('buy', 1, 'Buy a toy or puzzle')]),
      C('Not a Pet, a Patient', 'Rehabbers limit cuddles so animals stay wild. Focus on health instead.', [g('health', 90, 'Keep health above 90'), g('vet', 1, 'Rabies & distemper check')]),
      C('Wild Menu', 'Practice the varied diet wild raccoons eat: eggs, berries, insects.', [g('cook', 1, 'Cook the forage scatter'), g('water', 2, 'Fresh water (they love to dabble)')]),
      C('Soft Release', 'Bandit is grown. Soon he\'ll head back to the woods behind the centre.', [g('days', 2, 'Care for 2 more days'), g('special', 3, 'Final foraging practice')], 150)] },
    weasel: { title: 'The Great Sock Heist', breed: 0, age: 0.6, name: 'Noodle', chapters: [
      C('Welcome, Noodle', 'Your new ferret, Noodle, performs the "weasel war dance" the second she leaves the carrier.', [g('feed', 1, 'Feed high-protein food'), g('play', 2, 'Play')]),
      C('Where Did My Socks Go?', 'Every sock in the house has vanished. Ferrets stash treasures — give her a tunnel to channel that energy.', [g('special', 3, 'Tunnel play'), g('buy', 1, 'Buy the play tunnel or a toy')]),
      C('Ferret-proofing', 'Ferrets squeeze into tiny gaps. Keep her safe, clean and healthy.', [g('clean', 2, 'Groom & clean'), g('vet', 1, 'Check-up & vaccines')]),
      C('Carnivore Cuisine', 'Ferrets are obligate carnivores — no fruit, no sugar.', [g('cook', 1, 'Cook a ferret meal'), g('bond', 60, 'Reach 60 bond')]),
      C('Return of the Socks', 'You found the stash behind the sofa: 31 socks, 2 keys and a TV remote. Noodle is very proud.', [g('days', 2, 'Care for 2 days')], 120)] },
    possum: { title: 'Playing Possum', breed: 0, age: 0.3, name: 'Opal', chapters: [
      C('Pouch Baby', 'A mother opossum was found injured; her joey Opal still clung to her back. The rehab centre needs you.', [g('feed', 2, 'Feed small meals'), g('water', 1, 'Shallow water dish')]),
      C('Calcium Counts', 'Opossums need calcium-rich food or their bones grow weak.', [g('cook', 1, 'Cook the opossum blend'), g('health', 85, 'Health above 85')]),
      C('Tail Tricks', 'Opal practises hanging and climbing — essential skills for the wild.', [g('special', 3, 'Climbing time')]),
      C('Tick Vacuum', 'Fun fact: opossums groom off many ticks. A health check keeps Opal tick-free.', [g('vet', 1, 'Vet check'), g('clean', 1, 'Clean the enclosure/grooming')]),
      C('Back to the Woods', 'Opal is ready for release at dusk.', [g('days', 2, 'Care for 2 days'), g('sleep', 2, 'Let her rest')], 130)] },
    deer: { title: 'The Fawn in the Meadow', breed: 2, age: 0.5, name: 'Clover', chapters: [
      C('Don\'t Touch the Fawn?', 'Usually a hiding fawn is NOT abandoned — mum is nearby. But this one has been crying for two days beside the highway. A licensed rehabber brings her to the sanctuary.', [g('feed', 2, 'Feed formula & browse'), g('water', 1, 'Provide water')]),
      C('Long Legs', 'Fawns need space to run and strengthen their legs.', [g('special', 3, 'Roam the paddock'), g('sleep', 1, 'Rest in tall grass')]),
      C('Healthy Herd', 'A vet checks for parasites and makes sure Clover is growing well.', [g('vet', 1, 'Vet visit'), g('health', 90, 'Health above 90')]),
      C('Browse Buffet', 'Deer are browsers: leaves, twigs, hay — never bread or corn.', [g('cook', 1, 'Cook the browse bowl'), g('feed', 3, 'Feed 3 meals')]),
      C('Into the Forest', 'Clover\'s spots have faded. The sanctuary gate opens to the forest.', [g('days', 3, 'Care for 3 days')], 160)] },
    bird: { title: 'The Bird Who Wouldn\'t Talk', breed: 1, age: 0.7, name: 'Kiwi', chapters: [
      C('A Quiet Cockatiel', 'Your grandmother\'s cockatiel Kiwi came to live with you. He hasn\'t whistled since she moved.', [g('feed', 1, 'Feed pellets & greens'), g('water', 1, 'Fresh water')]),
      C('Wings Need Exercise', 'Birds need daily out-of-cage flight time.', [g('special', 3, 'Flight time'), g('play', 2, 'Toy play')]),
      C('Social Butterfly', 'Parrots are flock animals. Talk, whistle and spend time together.', [g('pet', 4, 'Head scratches'), g('bond', 50, 'Reach 50 bond')]),
      C('Chop Chop', 'A seed-only diet is unhealthy. Try a colourful parrot chop.', [g('cook', 1, 'Cook a bird recipe'), g('clean', 1, 'Misting bath')]),
      C('The Whistle', 'One morning, Kiwi whistles grandma\'s favourite song. Your heart melts.', [g('bond', 80, 'Reach 80 bond'), g('days', 2, 'Care for 2 days')], 120)] },
    squirrel: { title: 'Nutty Professor', breed: 0, age: 0.3, name: 'Hazel', chapters: [
      C('Fallen Nest', 'A storm knocked a drey (nest) out of the oak tree. One baby squirrel remains. You take her to the wildlife centre and help with care.', [g('feed', 2, 'Feed small meals'), g('sleep', 1, 'Warm nap')]),
      C('Squirrel School', 'Young squirrels must learn to cache food to survive winter.', [g('special', 3, 'Nut caching'), g('buy', 1, 'Buy a cache log or treats')]),
      C('Balanced Diet', 'Too many nuts = weak bones. Balance matters.', [g('cook', 1, 'Cook the rehab block'), g('vet', 1, 'Vet check')]),
      C('Climbing Practice', 'Agility is a squirrel superpower.', [g('play', 3, 'Play/climb'), g('health', 90, 'Health above 90')]),
      C('Back to the Oak', 'Hazel scampers up the old oak tree, tail flicking a goodbye.', [g('days', 2, 'Care for 2 days')], 120)] },
    mouse: { title: 'The Science Fair Mice', breed: 0, look: 3, age: 0.6, name: 'Pip', chapters: [
      C('A Tiny Responsibility', 'Your cousin\'s science-fair maze needs a home for Pip the fancy mouse after the fair.', [g('feed', 1, 'Feed'), g('water', 1, 'Water')]),
      C('Running in Circles', 'Mice run kilometres every night. A solid wheel is essential.', [g('special', 3, 'Wheel runs')]),
      C('Squeaky Clean', 'A clean habitat stops smells and illness.', [g('clean', 2, 'Clean & groom')]),
      C('Mini Chef', 'A teaspoon of egg-and-veg scramble is a feast for Pip.', [g('cook', 1, 'Cook a rodent recipe'), g('bond', 50, 'Reach 50 bond')]),
      C('Maze Champion', 'Pip races through the Pet Parade like a pro.', [g('parade', 1, 'Finish a Pet Parade level')], 110)] },
    rat: { title: 'Rats Are Not Gross', breed: 0, age: 0.7, name: 'Remy', chapters: [
      C('Meet Remy', 'Your friends think rats are gross. Remy is about to change their minds: rats are clean, clever and affectionate.', [g('feed', 1, 'Feed'), g('pet', 2, 'Cuddles')]),
      C('Big Brain', 'Rats can learn names and tricks!', [g('train', 3, 'Train tricks'), g('treat', 2, 'Reward with treats')]),
      C('Explorer', 'Daily free-roam time keeps rats happy.', [g('special', 3, 'Explore time')]),
      C('Boggling & Bruxing', 'When rats are happy they grind teeth and their eyes "boggle". Fill Remy with joy.', [g('bond', 70, 'Reach 70 bond'), g('cook', 1, 'Cook a fruit salad')]),
      C('Myth Busted', 'Your friends now visit just to see Remy.', [g('vet', 1, 'Health check'), g('days', 2, 'Care for 2 days')], 120)] },
    fish: { title: 'Goldie Deserves Better', breed: 0, age: 1, name: 'Goldie', chapters: [
      C('The Fishbowl Myth', 'You won Goldie at a fair, in a tiny bag. Goldfish grow big and need large, filtered tanks — so you set up a real aquarium.', [g('feed', 1, 'Feed a small pinch'), g('special', 1, 'Do a water change')]),
      C('The Nitrogen Cycle', 'Fish waste makes ammonia; good bacteria turn it into safer nitrate. Regular water changes keep it in check.', [g('special', 3, 'Water changes'), g('buy', 1, 'Buy water conditioner')]),
      C('Don\'t Overfeed', 'Overfeeding pollutes water. Small meals, once or twice a day.', [g('feed', 3, 'Feed 3 small meals'), g('health', 90, 'Health above 90')]),
      C('Green Peas', 'Shelled peas help goldfish digestion. Make gel food!', [g('cook', 1, 'Cook fish gel food')]),
      C('Thriving', 'Goldie glows orange and patrols her big new tank.', [g('days', 3, 'Care for 3 days')], 120)] },
    hamster: { title: 'Night Shift', breed: 0, age: 0.6, name: 'Peanut', chapters: [
      C('Sleepyhead', 'Peanut sleeps all day and wakes at night — hamsters are nocturnal. Let him rest.', [g('sleep', 1, 'Let him sleep'), g('feed', 1, 'Feed')]),
      C('Zoomies', 'At night, Peanut wants to run. A lot.', [g('special', 4, 'Wheel runs')]),
      C('Cheek Stuffing', 'Hamsters hoard food in cheek pouches. Offer healthy variety.', [g('cook', 1, 'Cook a hamster recipe'), g('treat', 1, 'Give a treat')]),
      C('Gentle Hands', 'Slow, gentle handling builds trust.', [g('pet', 4, 'Gentle petting'), g('bond', 60, 'Reach 60 bond')]),
      C('Best Buddy', 'Peanut now climbs into your palm to say hello.', [g('days', 2, 'Care for 2 days')], 110)] },
    snake: { title: 'Shed Happens', breed: 0, age: 0.5, name: 'Noodle', chapters: [
      C('Cold-blooded Friend', 'Your corn snake Noodle needs a warm side and a cool side to regulate body temperature.', [g('special', 2, 'Basking under the heat lamp'), g('water', 1, 'Fresh water dish')]),
      C('Blue Eyes', 'Noodle\'s eyes turn cloudy blue — a shed is coming. Raise humidity!', [g('buy', 1, 'Buy a humid hide'), g('clean', 1, 'Soak / humidity care')]),
      C('Feeding Day', 'Snakes eat every week or two. Prey must be thawed and warmed.', [g('cook', 1, 'Prepare thawed prey'), g('feed', 1, 'Feed with tongs')]),
      C('One Perfect Shed', 'A complete shed in one piece! A vet check confirms Noodle is healthy.', [g('vet', 1, 'Reptile vet check'), g('health', 90, 'Health above 90')]),
      C('Ambassador', 'Noodle visits a school to help kids stop fearing snakes.', [g('days', 3, 'Care for 3 days'), g('bond', 50, 'Reach 50 bond')], 130)] },
    chinchilla: { title: 'Dust Devil', breed: 0, age: 0.6, name: 'Puff', chapters: [
      C('Too Fluffy to Get Wet', 'Puff has the densest fur of any land mammal — so dense water never dries and causes fungus. Chinchillas bathe in DUST.', [g('special', 2, 'Dust bath'), g('feed', 1, 'Feed pellets & hay')]),
      C('Stay Cool', 'Chinchillas overheat above about 25°C. Keep Puff cool, rested and hydrated.', [g('water', 2, 'Water'), g('sleep', 1, 'Daytime nap')]),
      C('Teeth Never Stop Growing', 'Unlimited hay keeps teeth worn down.', [g('feed', 3, 'Feed hay/pellets'), g('vet', 1, 'Dental check')]),
      C('Popcorning', 'Happy chinchillas jump and twist in the air — "popcorning"!', [g('play', 3, 'Play time'), g('bond', 60, 'Reach 60 bond')]),
      C('Velvet Friend', 'Puff now sits calmly on your shoulder.', [g('cook', 1, 'Cook the rose-hip nibbles'), g('days', 2, 'Care for 2 days')], 120)] }
  };
})(window.PS);
