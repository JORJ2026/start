// Night Keeper — story mode campaigns (one per animal type)
// Step types: feed, water, pet, play, clean, cook, buy, find, fuse, lights, survive, sleep, heal, goto
(function (NK) {
  'use strict';
  const S = {};
  const f = (room, name, note) => ({ room, name, note });

  S.cat = { title: 'Nine Lives', intro: 'Grandma’s house came with one condition in the will: “Never let the cat out of your sight after dark.” The cat came with the house. The house came with the dark.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}. Its bowl is in the kitchen.', say: '{pet} watches the basement door while it eats.' },
      { type: 'find', obj: 'Find Grandma’s first note', item: f('study', 'Grandma’s Note', '“The cat sees them before you do. When its fur rises, turn on the lights. They hate the lights.”') },
      { type: 'lights', room: 'living', obj: 'Turn on the living room lamp', event: 'figure' },
      { type: 'pet', obj: 'Calm {pet} down – pet it', say: 'Its heart is racing. So is yours.' },
      { type: 'fuse', obj: 'The power died. Reset the fuse box in the kitchen.', event: 'blackout' },
      { type: 'find', obj: 'Find Grandma’s last note', item: f('bedroom', 'Final Note', '“Nine lives. It has spent eight keeping me safe. Love it well, and it will spend the last on you.”') },
      { type: 'survive', secs: 75, obj: 'Stay close to {pet} until the scratching stops', event: 'knock' }
    ],
    ending: '{pet} curls up on your chest as the sky turns grey. Whatever was in the walls has gone quiet. Eight lives spent. You intend to make the ninth a very long, very lazy one.' };

  S.dog = { title: 'Good Boy', intro: 'You adopted {pet} from a shelter that closed the very next day. Every night at 3:33, {pet} stands at the front door and growls at something on the other side.',
    steps: [
      { type: 'water', obj: 'Give {pet} fresh water' },
      { type: 'play', obj: 'Play with {pet} to settle its nerves' },
      { type: 'find', obj: 'Find the shelter paperwork', item: f('living', 'Shelter Intake Form', 'Previous owner: [REDACTED]. Reason for surrender: “The dog would not stop guarding us from it.”') },
      { type: 'buy', obj: 'Order something from the laptop in the bedroom (food, toys…)' },
      { type: 'feed', obj: 'Feed {pet} dinner', event: 'knock' },
      { type: 'fuse', obj: 'Something cut the power. Reach the fuse box.', event: 'blackout' },
      { type: 'survive', secs: 80, obj: 'Hold the house with {pet} until dawn', event: 'figure' }
    ],
    ending: 'At 3:34 the growling stops. {pet} trots back to you, tail wagging, as if to say: done. You’ve never been prouder of a good boy.' };

  S.raccoon = { title: 'Masked', intro: 'The wildlife rehab let you foster {pet} for one week. {pet} keeps stealing shiny things… and hiding them somewhere inside the walls.',
    steps: [
      { type: 'feed', obj: 'Feed {pet} its omnivore mix' },
      { type: 'find', obj: 'Find what {pet} stole: a silver ring', item: f('kitchen', 'Tarnished Ring', 'Engraved inside: “E.M. — till death.” It is cold. Colder than it should be.') },
      { type: 'find', obj: 'Find the second stolen item', item: f('study', 'Old Locket', 'A photo of this house. In the window, someone is waving.') },
      { type: 'clean', obj: 'Clean up after {pet}', event: 'whisper' },
      { type: 'cook', obj: 'Cook {pet} a homemade meal at the stove' },
      { type: 'survive', secs: 70, obj: '{pet} is returning the items to the walls. Keep watch.', event: 'figure' }
    ],
    ending: 'The scratching in the walls stops. In the morning you find the ring and locket gone, and a single wildflower left on your pillow. {pet} looks very pleased with itself.' };

  S.weasel = { title: 'The Burrow', intro: '{pet} found an opening behind the bookshelf. When it comes back, it smells like earth and old smoke… and it keeps bringing you things from somewhere below the house.',
    steps: [
      { type: 'play', obj: 'Play with {pet}' },
      { type: 'find', obj: 'Find what {pet} dragged out', item: f('study', 'Burnt Diary Page', '“The basement isn’t ours anymore. We hear it breathing below the floor.”') },
      { type: 'feed', obj: 'Feed {pet}', event: 'whisper' },
      { type: 'lights', room: 'study', obj: 'Turn on the study light' },
      { type: 'heal', cond: 'wound', obj: '{pet} came back scratched. Treat it with a First Aid Kit (buy on the laptop).' },
      { type: 'survive', secs: 70, obj: 'Keep {pet} out of the tunnels until sunrise', event: 'blackout' }
    ],
    ending: 'You nail a board across the hole behind the bookshelf. {pet} dooks at you in protest, then falls asleep in your sock drawer. Below the floor, something sighs, and is silent.' };

  S.opossum = { title: 'Playing Dead', intro: '{pet} plays dead whenever something passes the window. Lately, it has been playing dead a lot.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'pet', obj: 'Gently pet {pet} until it wakes up', event: 'figure' },
      { type: 'find', obj: 'Find the neighbour’s warning', item: f('living', 'Note Under the Door', '“Your possum knows. Count the times it freezes. When it stops freezing, it’s because it’s already inside.”') },
      { type: 'lights', room: 'bedroom', obj: 'Turn on the bedroom light' },
      { type: 'cook', obj: 'Cook a calcium-rich meal for {pet}' },
      { type: 'survive', secs: 75, obj: 'Survive until {pet} wakes up for good', event: 'knock' }
    ],
    ending: '{pet} rolls over, yawns its enormous toothy yawn, and goes looking for snacks. Whatever was at the window has given up. Possums, it turns out, can out-wait anything.' };

  S.deer = { title: 'The Fawn', intro: 'You found {pet} alone at the edge of the woods and brought it inside. Something tall has been pacing the treeline every night since. It wants the fawn back.',
    steps: [
      { type: 'feed', obj: 'Feed {pet} browse pellets' },
      { type: 'water', obj: 'Give {pet} water' },
      { type: 'find', obj: 'Find the ranger’s card', item: f('kitchen', 'Ranger’s Card', '“Do not answer if it knocks. It’s not the mother. The mother came back weeks ago.”') },
      { type: 'survive', secs: 45, obj: 'Something is knocking. Do NOT go near the front door.', event: 'knock' },
      { type: 'pet', obj: 'Comfort {pet}' },
      { type: 'survive', secs: 70, obj: 'Hide with {pet} in the bedroom until dawn', event: 'figure' }
    ],
    ending: 'At first light a doe steps out of the woods – a real one – and {pet} bounds out to meet her. They look back at you once. The tall thing on the treeline is never seen again.' };

  S.bird = { title: 'Mimic', intro: '{pet} talks. You never taught it most of the words it knows. Last night it said your name, in a voice you didn’t recognise.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'play', obj: 'Play with {pet}', say: '{pet} whispers: “…it’s in the study…”' },
      { type: 'find', obj: 'Search the study', item: f('study', 'Reel-to-reel Tape Label', '“Session 14. The parrot repeats everything it hears. EVERYTHING. Burn the tapes.”') },
      { type: 'lights', room: 'kitchen', obj: 'Turn on the kitchen light', event: 'whisper' },
      { type: 'cook', obj: 'Bake birdie bread for {pet}' },
      { type: 'survive', secs: 75, obj: 'Keep {pet} talking – drown out the other voice', event: 'blackout' }
    ],
    ending: 'By morning {pet} only says three things: your name, “good bird”, and “turn on the lights”. You decide that’s an acceptable vocabulary.' };

  S.squirrel = { title: 'Hoard', intro: '{pet} has been hiding things all over the house. Not nuts. Keys. Dozens of keys, to doors this house doesn’t have.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'find', obj: 'Find {pet}’s first stash', item: f('living', 'Rusted Key #1', 'Tag reads: “ROOM 5”. The house has four rooms.') },
      { type: 'find', obj: 'Find the second stash', item: f('bedroom', 'Rusted Key #2', 'Tag reads: “DO NOT OPEN”.') },
      { type: 'fuse', obj: 'The fuse blew. Fix it.', event: 'blackout' },
      { type: 'play', obj: 'Play with {pet} so it stops hiding things' },
      { type: 'survive', secs: 70, obj: 'Something is trying the locks. Stay inside.', event: 'knock' }
    ],
    ending: 'You bury every key in the garden at sunrise. {pet} helps, then digs them all up again and hides them somewhere else. Some mysteries you just let go.' };

  S.mouse = { title: 'Small Things', intro: 'There are tiny scratch marks inside the walls. {pet} keeps pressing its nose against them, as if reading.',
    steps: [
      { type: 'water', obj: 'Give {pet} water' },
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'find', obj: 'Find the scratched message', item: f('kitchen', 'Scratched Plank', 'Tiny letters carved into the wood: “WE WERE PETS HERE TOO.”') },
      { type: 'clean', obj: 'Clean {pet}’s bedding', event: 'whisper' },
      { type: 'pet', obj: 'Hold {pet} gently' },
      { type: 'survive', secs: 70, obj: 'Listen to the walls with {pet}', event: 'figure' }
    ],
    ending: 'The scratching becomes a chorus of tiny feet, then silence. In the morning, {pet} is curled up on a single seed left on your windowsill. A thank-you, you think.' };

  S.rat = { title: 'The Rat King', intro: '{pet} is smarter than any rat should be. It keeps leading you towards the basement door, then refusing to go any further.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'find', obj: 'Follow {pet} – find what it found', item: f('kitchen', 'Knotted Rope', 'Seven knots. Old folk tales speak of rats whose tails tie together. A king.') },
      { type: 'cook', obj: 'Cook {pet} a power mash', event: 'whisper' },
      { type: 'lights', room: 'living', obj: 'Turn on the living room lamp' },
      { type: 'play', obj: 'Play with {pet}' },
      { type: 'survive', secs: 80, obj: 'Something is gnawing at the basement door. Hold on.', event: 'blackout' }
    ],
    ending: 'The gnawing stops at dawn. {pet} sits on your shoulder, whiskers twitching, and you swear it bows its head at the basement door. A king acknowledging another.' };

  S.fish = { title: 'Deep Water', intro: 'The aquarium came with the house. So did {pet}. Some nights the water turns black, and you can see someone standing behind you in the reflection.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'clean', obj: 'Do a water change for {pet}', event: 'whisper' },
      { type: 'find', obj: 'Find the aquarium receipt', item: f('study', 'Faded Receipt', '“1 aquarium. 1 fish. Previous owner: drowned, 1987.”') },
      { type: 'lights', room: 'living', obj: 'Turn on the living room lamp', event: 'figure' },
      { type: 'cook', obj: 'Make gel food for {pet}' },
      { type: 'survive', secs: 70, obj: 'Don’t look at the reflection. Survive until dawn.', event: 'blackout' }
    ],
    ending: 'The water runs clear in the morning light. {pet} swims to the glass when you come close, the way it never used to. The reflection shows only you now.' };

  S.hamster = { title: 'The Wheel', intro: '{pet} sleeps all night. But the wheel keeps spinning anyway.',
    steps: [
      { type: 'feed', obj: 'Feed {pet}' },
      { type: 'water', obj: 'Refill {pet}’s water' },
      { type: 'find', obj: 'Find the old pet-shop tag', item: f('bedroom', 'Pet Shop Tag', '“Wheel included free. Previous owner returned it. Said it never stops.”') },
      { type: 'play', obj: 'Play with {pet}', event: 'whisper' },
      { type: 'fuse', obj: 'The lights cut out. The wheel didn’t. Fix the fuse.', event: 'blackout' },
      { type: 'survive', secs: 70, obj: 'Stay awake with {pet}', event: 'figure' }
    ],
    ending: 'At sunrise you throw the old wheel out and buy a new one. {pet} runs on it happily. The old one, by the bins, slowly stops turning.' };

  S.snake = { title: 'Shed', intro: '{pet} sheds once a month. So why are there skins in the attic twice as long as {pet}?',
    steps: [
      { type: 'feed', obj: 'Feed {pet} (frozen-thawed only!)' },
      { type: 'find', obj: 'Find the giant shed skin', item: f('study', 'Enormous Shed Skin', 'Six metres long. Fresh. Still warm.') },
      { type: 'clean', obj: 'Raise humidity & clean {pet}’s enclosure', event: 'whisper' },
      { type: 'lights', room: 'study', obj: 'Turn on the study light' },
      { type: 'heal', cond: 'infection', obj: '{pet} is wheezing. Give it antibiotics.' },
      { type: 'survive', secs: 75, obj: 'Something huge is moving in the walls. Survive.', event: 'blackout' }
    ],
    ending: 'You call a wildlife removal service at dawn. They find nothing. {pet} tastes the air, satisfied. Whatever it was, {pet} told it to leave.' };

  S.chinchilla = { title: 'Dust Bath', intro: 'Every morning {pet}’s dust bath has patterns drawn in it. Today they spelled a word.',
    steps: [
      { type: 'feed', obj: 'Feed {pet} pellets & hay' },
      { type: 'clean', obj: 'Give {pet} a dust bath' },
      { type: 'find', obj: 'Find the matching word in the house', item: f('living', 'Scratched Mirror', 'The same word: “BEHIND”.') },
      { type: 'pet', obj: 'Pet {pet}', event: 'figure' },
      { type: 'cook', obj: 'Make rose-hip hay cubes for {pet}' },
      { type: 'survive', secs: 75, obj: 'Don’t turn around. Survive until dawn.', event: 'whisper' }
    ],
    ending: 'The next dust bath reads “SAFE”. {pet} rolls in it until the word is gone, then sneezes. You laugh for the first time in a week.' };

  NK.Stories = S;
})(window.NK);
