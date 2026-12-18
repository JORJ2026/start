/* Hollow Paws — Story mode: a different tale for every animal type.
   Goal types: feed n | homemade n | cook n | pet n | play n | groom n | buy n | cured n | bond min | stat {k,min} | allstats min | days n */
(function (HP) {
  const C = (t, x, g, r, extra) => Object.assign({ t, x, g, r: r || 60 }, extra || {});
  HP.STORIES = {
    cat: { title: 'The Ninth Life', intro: 'A coffin-shaped box sits on your porch. Inside: a cat with burning eyes, and a note — “It has used eight.”', chapters: [
      C('The Eighth Funeral', 'The cat will not eat from the hand of a stranger. Earn its trust the old way: fill its bowl. Twice.', { type: 'feed', n: 2 }),
      C('Kitchen Witchcraft', 'Store food tastes of dust to a creature that has died eight times. Cook it something real.', { type: 'homemade', n: 1 }, 80),
      C('Purring in the Dark', 'At midnight it curls on your chest and its purr sounds like a distant choir. Pet it until it chooses you.', { type: 'bond', min: 35 }, 80),
      C('The Ninth Sickness', 'Its breath rattles. If the ninth life ends, nothing comes back. Take it to the clinic.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Under the Blood Moon', 'The moon turns red. Keep every need above 60 and the curse breaks — or settles in for good.', { type: 'allstats', min: 60 }, 200, { bloodMoon: true })] },
    dog: { title: 'The Hound of Hollow Manor', intro: 'Every heir of Hollow Manor inherits the hound. It has guarded the gate for two hundred years. It still wags its tail.', chapters: [
      C('The New Master', 'The hound sniffs you, unconvinced. Feed it and show it you belong here.', { type: 'feed', n: 2 }),
      C('Fetch from the Grave', 'Old hounds need play. Throw something — it will bring back whatever it finds.', { type: 'play', n: 3 }, 70),
      C('Recipe from the Cellar', 'A yellowed recipe card in the cellar is titled “For the Hound.” Cook it.', { type: 'homemade', n: 1 }, 80),
      C('Rot at the Gate', 'The hound limps back from the graveyard with something wrong. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('The Long Watch', 'The dead walk on the Blood Moon. Keep your hound strong — all needs above 60.', { type: 'allstats', min: 60 }, 200, { bloodMoon: true })] },
    raccoon: { title: 'Bandit of the Bone Yard', intro: 'Something has been robbing graves — but only taking the snacks people leave for the dead. You catch it red-handed. It is very small, and very cute, and very creepy.', chapters: [
      C('Caught in the Act', 'It dunks a stolen bone in a puddle and stares at you. Offer it a real meal instead.', { type: 'feed', n: 2 }),
      C('A Proper Feast', 'Bandits deserve platters. Cook a home-made meal.', { type: 'cook', n: 1 }, 80),
      C('Busy Paws', 'Idle paws open coffins. Keep it entertained.', { type: 'play', n: 3 }, 70),
      C('Grave Fever', 'One of the graves bit back. Get your bandit cured.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Honest Thief', 'Earn its loyalty — bond 70 — and it will steal only for you.', { type: 'bond', min: 70 }, 200)] },
    weasel: { title: 'The Stoat in the Walls', intro: 'Scratching in the walls for weeks. You finally open the plaster and a pair of glowing eyes looks out.', chapters: [
      C('Out of the Plaster', 'It is starving and furious. Feed it.', { type: 'feed', n: 2 }),
      C('The War Dance', 'Weasels dance to confuse their prey. Play with it until it dances for joy instead.', { type: 'play', n: 3 }, 70),
      C('Tiny Portions', 'Fast metabolism, endless hunger. Cook it a proper meal.', { type: 'homemade', n: 1 }, 80),
      C('Something in the Wall Bit Back', 'It came out of the walls sick. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Master of the Manor', 'Keep its happiness above 85. Then the scratching in the walls finally stops.', { type: 'stat', k: 'mood', min: 85 }, 200)] },
    possum: { title: 'Playing Dead', intro: 'You found it lying in the road, stiff and cold. You buried it. The next morning it was on your porch.', chapters: [
      C('Back from the Grave', 'It is very much alive (probably). Feed it.', { type: 'feed', n: 2 }),
      C('Calcium for the Bones', 'Its bones creak. Cook something with calcium.', { type: 'homemade', n: 1 }, 80),
      C('Hold Still', 'It freezes whenever you approach. Pet it gently until it stops pretending.', { type: 'pet', n: 4 }, 70),
      C('Actually Dying This Time', 'This time it is not an act. Get it to the vet.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Truly Alive', 'Keep all needs over 60 to prove it is truly alive — whatever it was before.', { type: 'allstats', min: 60 }, 200)] },
    deer: { title: 'The Pale Stag', intro: 'A deer with fangs walks out of the fog and lies down by your gate. Hunters whisper it cannot be killed.', chapters: [
      C('The Fanged Visitor', 'It will not leave. Bring it browse and grain.', { type: 'feed', n: 2 }),
      C('Forager’s Bundle', 'Wild things need wild food. Cook a home-made meal.', { type: 'homemade', n: 1 }, 80),
      C('Calm the Wild', 'Deer startle at everything. Build a bond of 40.', { type: 'bond', min: 40 }, 90),
      C('The Hunter’s Arrow', 'An arrow was not meant for it. It is hurt. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('King of the Fog', 'Keep its health above 85 under the Blood Moon and the hunters never return.', { type: 'stat', k: 'health', min: 85 }, 220, { bloodMoon: true })] },
    bird: { title: 'Nevermore', intro: 'A bird lands on your windowsill and says one word. It will not stop saying it.', chapters: [
      C('The Talking Bird', 'Feed it and maybe it learns a second word.', { type: 'feed', n: 2 }),
      C('Gifts from the Dark', 'Corvids repay kindness with gifts. Cook a home-made meal.', { type: 'homemade', n: 1 }, 80),
      C('A Clever Mind', 'Bored birds pluck their own feathers. Play with it.', { type: 'play', n: 3 }, 70),
      C('Feathers Falling', 'It is losing feathers fast. Take it to the clinic.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('A New Word', 'Reach bond 75. On the last night it says your name.', { type: 'bond', min: 75 }, 220)] },
    squirrel: { title: 'The Hoarder Beneath the Oak', intro: 'Under the hanging oak, something has buried thousands of acorns — and a few things that are not acorns.', chapters: [
      C('Acorn Debt', 'The hoarder demands tribute. Feed it.', { type: 'feed', n: 2 }),
      C('The Great Hoard', 'Buy something new for the hoard.', { type: 'buy', n: 1 }, 60),
      C('Nutcracker', 'Cook a hoard-worthy meal.', { type: 'homemade', n: 1 }, 80),
      C('Bad Acorn', 'It ate something it dug up. Bad idea. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Keeper of the Oak', 'Keep food above 80 so it never digs up the dead again.', { type: 'stat', k: 'food', min: 80 }, 200)] },
    mouse: { title: 'The Howling Mouse', intro: 'At midnight a tiny howl rises from the pantry. A mouse stands on its hind legs, howling at the moon.', chapters: [
      C('Pantry Predator', 'It is a hunter. Feed it before it hunts something bigger.', { type: 'feed', n: 2 }),
      C('Tiny Kitchen', 'Cook it a tiny feast.', { type: 'cook', n: 1 }, 80),
      C('Small Comforts', 'Pet it gently. Very gently.', { type: 'pet', n: 4 }, 70),
      C('Silence at Midnight', 'The howling stopped. That is worse. Get it to the vet.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Moon Singer', 'Keep all needs above 60 under the Blood Moon and it howls again — for you.', { type: 'allstats', min: 60 }, 200, { bloodMoon: true })] },
    rat: { title: 'King of the Catacombs', intro: 'The catacombs below the manor have a king. He has decided to move upstairs.', chapters: [
      C('Royal Appetite', 'Feed the king.', { type: 'feed', n: 2 }),
      C('The Royal Kitchen', 'Kings deserve home cooking.', { type: 'homemade', n: 1 }, 80),
      C('Royal Court', 'Entertain His Majesty.', { type: 'play', n: 3 }, 70),
      C('Plague Rumours', 'The king is ill. The kingdom panics. Treat him.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Long Live the King', 'Reach bond 70 to be named Royal Keeper.', { type: 'bond', min: 70 }, 200)] },
    fish: { title: 'Something in the Tank', intro: 'You bought an empty aquarium at an estate sale. The next morning, it was not empty.', chapters: [
      C('It Wasn’t There Yesterday', 'It watches you through the glass. Feed it.', { type: 'feed', n: 2 }),
      C('Black Water', 'The water is murky. Clean the tank.', { type: 'groom', n: 2 }, 70),
      C('Frenzy', 'Make something it can tear apart.', { type: 'homemade', n: 1 }, 80),
      C('Floating Wrong', 'It floats sideways. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('The Deep Calls', 'Keep the tank (hygiene) above 80 and it stops tapping on the glass at night.', { type: 'stat', k: 'clean', min: 80 }, 200)] },
    hamster: { title: 'The Wheel That Never Stops', intro: 'The previous owner left behind a hamster and a wheel. It runs all night. The wheel is not attached to anything, yet the lights flicker when it stops.', chapters: [
      C('Fuel the Wheel', 'Feed it.', { type: 'feed', n: 2 }),
      C('Keep It Running', 'Play with it.', { type: 'play', n: 3 }, 70),
      C('Cheek Pouch Feast', 'Cook it a hoard of a meal.', { type: 'homemade', n: 1 }, 80),
      C('The Wheel Stops', 'The lights go out. It is sick. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Power Restored', 'Keep energy above 70 so the wheel never stops again.', { type: 'stat', k: 'energy', min: 70 }, 200)] },
    snake: { title: 'The Coil in the Cellar', intro: 'The cellar door was bricked shut for a reason. You opened it anyway. Something long uncoils in the dark.', chapters: [
      C('Cold Blood', 'It has not eaten in a long time. Feed it.', { type: 'feed', n: 1 }),
      C('Proper Prey', 'Prepare its meal properly — thawed, warmed, offered with tongs.', { type: 'homemade', n: 1 }, 80),
      C('The Right Heat', 'Habitat matters. Buy something for its comfort.', { type: 'buy', n: 1 }, 60),
      C('The Shed Goes Wrong', 'Its old skin clings to it like a shroud. Get it to the vet.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Guardian of the Cellar', 'Reach bond 60. It will guard the cellar for you — from whatever else is down there.', { type: 'bond', min: 60 }, 220)] },
    chinchilla: { title: 'Dust Bath of the Dead', intro: 'A chinchilla arrived in a box of grave dust addressed to someone who died in 1891.', chapters: [
      C('Return to Sender', 'Nobody to return it to. Feed it.', { type: 'feed', n: 2 }),
      C('Grave Dust', 'It needs a dust bath. Groom it.', { type: 'groom', n: 2 }, 70),
      C('Velvet Supper', 'Cook it a gentle home-made meal.', { type: 'homemade', n: 1 }, 80),
      C('Teeth Too Long', 'It cannot eat. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Softest Ghost', 'Keep its happiness above 80 and it stops vanishing at dawn.', { type: 'stat', k: 'mood', min: 80 }, 200)] },
    bat: { title: 'Sanguine Nights', intro: 'A bat hangs upside-down in your bedroom. It refuses to leave until you sign the contract.', chapters: [
      C('The Contract', 'Feed it what it needs (check its diet carefully).', { type: 'feed', n: 2 }),
      C('Night Flight', 'Bats must fly. Play with it.', { type: 'play', n: 3 }, 70),
      C('A Dark Recipe', 'Prepare its special meal at home.', { type: 'homemade', n: 1 }, 80),
      C('Wing Rot', 'Its wing membrane is tearing. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Eternal Contract', 'Reach bond 70 and the contract becomes eternal.', { type: 'bond', min: 70 }, 220)] },
    tarantula: { title: 'Eight Eyes in the Attic', intro: 'The attic has been quiet for years. Now there are webs. Big ones.', chapters: [
      C('Something Hairy', 'Feed the attic’s new tenant.', { type: 'feed', n: 2 }),
      C('Humidity Ritual', 'Mist the enclosure.', { type: 'groom', n: 2 }, 70),
      C('Gut-Loaded', 'Prepare a gut-loaded cricket platter.', { type: 'homemade', n: 1 }, 80),
      C('A Bad Molt', 'It is stuck on its back, mid-molt. Get help.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Queen of the Attic', 'Keep health above 85. The webs will keep everything else out.', { type: 'stat', k: 'health', min: 85 }, 200)] },
    scorpion: { title: 'The Glow Under Blacklight', intro: 'Your blacklight flickers on and the floor is covered in glowing shapes. One of them walks toward you.', chapters: [
      C('The Glowing One', 'Feed it — with tongs.', { type: 'feed', n: 2 }),
      C('Hide and Seek', 'Buy it a place to hide.', { type: 'buy', n: 1 }, 60),
      C('Hunter’s Platter', 'Cook a gut-loaded platter.', { type: 'homemade', n: 1 }, 80),
      C('Dim Glow', 'It glows less every night. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('Radiant', 'Keep all needs above 60 under the Blood Moon. It will glow brighter than ever.', { type: 'allstats', min: 60 }, 200, { bloodMoon: true })] },
    wolf: { title: 'The Lone Howl', intro: 'The last wolf of the Hollow Woods walks into your yard alone. Its pack is buried under the old oak.', chapters: [
      C('A Wary Truce', 'Feed it. Do not make sudden moves.', { type: 'feed', n: 2 }),
      C('Hunter’s Feast', 'Cook it a meal worthy of a pack leader.', { type: 'homemade', n: 1 }, 80),
      C('Run with It', 'It needs to run. Play with it.', { type: 'play', n: 3 }, 70),
      C('Silver Wound', 'A silver trap caught its leg. Get it treated.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('A New Pack', 'Reach bond 80. On the Blood Moon, it howls — and you are its pack.', { type: 'bond', min: 80 }, 240, { bloodMoon: true })] },
    hyena: { title: 'The Laughing Dark', intro: 'Every night at 3 AM, laughter from the graveyard. Tonight it is in the yard.', chapters: [
      C('Bone Crusher', 'It crunches bones like candy. Feed it.', { type: 'feed', n: 2 }),
      C('Cackle Kitchen', 'Cook it something hearty.', { type: 'homemade', n: 1 }, 80),
      C('Don’t Laugh Back', 'Pet it. Carefully.', { type: 'pet', n: 4 }, 70),
      C('No More Laughing', 'It has gone silent and sick. Treat it.', { type: 'cured', n: 1 }, 120, { sick: true }),
      C('The Last Laugh', 'Keep happiness above 85. It laughs with you — not at you.', { type: 'stat', k: 'mood', min: 85 }, 220)] }
  };
})(window.HP);
