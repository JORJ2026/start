/* KEPT — Story Mode: one story per animal type, five chapters each.
   Goal types: care(a,n) stat(s,v) find(spot,item) survive(until) cook(n) buy(c) sleep cure visit(room) light(room)
   Events fire when a chapter starts. */
window.K = window.K || {};
(function (K) {
  'use strict';
  const D = (K.data = K.data || {});
  const C = (title, text, goals, events) => ({ title, text, goals, events: events || [] });

  D.stories = {
    cat: { title: 'The Ninth Life', intro: 'Your aunt left you the house on Hollow Lane, and the cat that came with it. The lawyer said she died in her sleep. The cat was found sitting on her chest.',
      chapters: [
        C('Arrival', 'The cat watches you unpack. It will not eat from the bowl your aunt used. Find out what it wants.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'water', n: 1 }, { t: 'buy', c: 'toy' }]),
        C('Gifts', 'Every morning there is something on your pillow. Not mice. Paper. Torn from a diary that is not yours.', [{ t: 'find', spot: 'bed_under', item: 'Diary page: "it lives where the walls are warm"' }, { t: 'care', a: 'play', n: 2 }, { t: 'stat', s: 'bond', v: 45 }], ['night', 'whisper']),
        C('The Scratching', 'Something scratches back when the cat scratches the hallway wall. Keep the lights on. Stay with the cat until dawn.', [{ t: 'light', room: 'hall' }, { t: 'survive', until: 360 }], ['night', 'blackout', 'figure']),
        C('Eight', 'The cat is sick. The diary says it gets weaker every time it stops one. Heal it.', [{ t: 'cure' }, { t: 'cook', n: 1 }], ['sick', 'knock']),
        C('The Ninth', 'The last diary page is behind the bathroom mirror. The cat sits in front of it and will not move.', [{ t: 'stat', s: 'bond', v: 80 }, { t: 'find', spot: 'bath_mirror', item: 'Final page: "When I am gone, it will guard the next one."' }, { t: 'sleep' }], ['night', 'figure', 'slam'])
      ], ending: 'You wake with the cat on your chest, purring. Its eyes are fixed on the corner of the ceiling. It is guarding you. It always was. Eight times, so far.' },
    dog: { title: 'Good Boy', intro: 'The shelter said he was returned three times. Every owner said the same thing: he barks at the hallway at 3:17 every night. He is the sweetest dog you have ever met.',
      chapters: [
        C('Home', 'Make him feel at home. He keeps looking at the front door.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'pet', n: 3 }, { t: 'care', a: 'play', n: 1 }]),
        C('3:17', 'Stay up. See what he barks at.', [{ t: 'survive', until: 200 }, { t: 'visit', room: 'hall' }], ['night', 'figure']),
        C('Walkies', 'He paces. He needs exercise and a full belly before tonight.', [{ t: 'care', a: 'play', n: 3 }, { t: 'cook', n: 1 }, { t: 'stat', s: 'fun', v: 70 }], ['knock']),
        C('Scent', 'He found something under the hallway table: a leash. Not his. The tag says the dog’s name is your name.', [{ t: 'find', spot: 'hall_end', item: 'Old leash with a tag: your name' }, { t: 'stat', s: 'bond', v: 65 }], ['night', 'whisper', 'blackout']),
        C('Stay', 'Tonight the knocking comes from inside the front door. He sits in front of it. Do not open it. Trust him.', [{ t: 'light', room: 'hall' }, { t: 'survive', until: 360 }, { t: 'stat', s: 'bond', v: 80 }], ['night', 'knock', 'figure', 'slam'])
      ], ending: 'At dawn the scratches on the inside of the door stop at the height of his head. He never let it through. He is a good boy. The best.' },
    raccoon: { title: 'Masked', intro: 'You heard crying in the attic and found a raccoon kit, alone. You brought it down. Something in the attic is still crying, in exactly the same voice.',
      chapters: [
        C('Kit', 'It is starving and filthy. Clean and feed it.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'bathe', n: 1 }, { t: 'care', a: 'water', n: 1 }]),
        C('Busy Hands', 'It opens cabinets, the fridge, the drawers. Give its hands something to do.', [{ t: 'buy', c: 'toy' }, { t: 'care', a: 'play', n: 2 }], ['tv']),
        C('Washing', 'It washes everything in the bathtub. Tonight it brought something to wash: a mask. A human face, paper thin.', [{ t: 'find', spot: 'bath_tub', item: 'A paper-thin mask, damp' }, { t: 'visit', room: 'bath' }], ['night', 'whisper']),
        C('The Hatch', 'The attic hatch is open. The kit sits beneath it, chittering upward.', [{ t: 'find', spot: 'attic_hatch', item: 'Torn photo of the previous family, faces cut out' }, { t: 'survive', until: 300 }], ['night', 'figure', 'blackout']),
        C('Unmasked', 'Make the kit strong enough to leave. Something is wearing its mother’s face.', [{ t: 'stat', s: 'health', v: 85 }, { t: 'stat', s: 'bond', v: 75 }, { t: 'sleep' }], ['knock', 'slam'])
      ], ending: 'In the morning the hatch is nailed shut from the inside. The kit sleeps in your lap. It still turns to look up when the house is quiet.' },
    weasel: { title: 'Pop Goes', intro: 'The ferret came with a cage, a hammock and a note: "Keep it entertained. It gets ideas." Your keys go missing on the first night.',
      chapters: [
        C('Dooking', 'It bounces off walls with joy. Feed it, play with it, keep it busy.', [{ t: 'care', a: 'feed', n: 3 }, { t: 'care', a: 'play', n: 2 }]),
        C('The Stash', 'Your keys, your rings, a child’s tooth. It is stashing things in the bedroom.', [{ t: 'find', spot: 'bed_wardrobe', item: 'A milk tooth. Not yours.' }, { t: 'care', a: 'groom', n: 1 }], ['night', 'whisper']),
        C('Music Box', 'Something under the house plays a tune at night. The ferret dances to it.', [{ t: 'survive', until: 240 }, { t: 'light', room: 'living' }], ['night', 'tv', 'figure']),
        C('Hungry Work', 'It has not stopped moving for two days. Cook it something proper.', [{ t: 'cook', n: 1 }, { t: 'stat', s: 'hunger', v: 75 }, { t: 'stat', s: 'energy', v: 50 }], ['sick']),
        C('Pop', 'The music stops. The ferret drops something at your feet: the winding key.', [{ t: 'find', spot: 'living_shelf', item: 'A brass winding key' }, { t: 'cure' }, { t: 'stat', s: 'bond', v: 80 }], ['night', 'knock', 'blackout'])
      ], ending: 'You never find the music box. Every night, though, the ferret drops the key into your shoe, and every night you leave it there.' },
    possum: { title: 'Playing Dead', intro: 'You found the opossum on the road, "dead". It got up in the car. Now it plays dead every time something walks past the window. It does that a lot.',
      chapters: [
        C('Recovery', 'It has road rash and an empty belly. Patch it up.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'water', n: 2 }, { t: 'cook', n: 1 }]),
        C('Window Watch', 'Count how many times it drops at the window tonight. Then check what it saw.', [{ t: 'survive', until: 180 }, { t: 'visit', room: 'living' }], ['night', 'windowFace']),
        C('Calcium', 'It is trembling. Its jaw feels soft. Medicine and a better diet.', [{ t: 'cure' }, { t: 'stat', s: 'health', v: 70 }], ['sick']),
        C('Belly Up', 'It lies belly up in the hallway, staring at the ceiling. Above it, scratch marks: tally marks.', [{ t: 'find', spot: 'hall_end', item: 'Tally marks: 41' }, { t: 'stat', s: 'bond', v: 60 }], ['night', 'figure', 'whisper']),
        C('Dead Still', 'Tonight you play dead too. Lights off. Do not move until morning.', [{ t: 'survive', until: 360 }, { t: 'sleep' }], ['night', 'blackout', 'knock'])
      ], ending: 'Whatever walked the hallway passed you both by. The opossum yawned at sunrise, all fifty teeth, and went back to sleep in your shoe.' },
    deer: { title: 'The Doe', intro: 'You hit something on the road. The fawn was alive. The doe was not. Every night since, a doe stands at the tree line, watching the house. She is too tall.',
      chapters: [
        C('Fawn', 'Bottle, hay, warmth. Keep it alive.', [{ t: 'care', a: 'feed', n: 3 }, { t: 'care', a: 'water', n: 2 }]),
        C('Tree Line', 'Look out of the living room window at midnight.', [{ t: 'visit', room: 'living' }, { t: 'survive', until: 60 }], ['night', 'windowFace']),
        C('Browse', 'Make it a proper browse bundle.', [{ t: 'cook', n: 1 }, { t: 'buy', c: 'toy' }, { t: 'stat', s: 'bond', v: 50 }]),
        C('Knocking', 'Hooves on the porch. Knocking at the door, at the height of a person.', [{ t: 'light', room: 'hall' }, { t: 'survive', until: 300 }], ['night', 'knock', 'figure']),
        C('Return', 'The fawn is strong now. It stands at the front door, waiting. Get it healthy enough to go.', [{ t: 'stat', s: 'health', v: 90 }, { t: 'stat', s: 'bond', v: 80 }, { t: 'find', spot: 'hall_door', item: 'Hoofprints on the inside of the door' }], ['night', 'slam'])
      ], ending: 'You open the door at dawn. The tall doe bows her head, much too far, and the fawn follows her into the trees. You never hit anything on that road again.' },
    bird: { title: 'Mimic', intro: 'The parrot is forty years old and has had six owners in this house. It knows a lot of words. It uses the voice of someone you have never met.',
      chapters: [
        C('Hello', 'Earn its trust: food, fresh water, enrichment.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'play', n: 2 }, { t: 'buy', c: 'toy' }]),
        C('Who’s There', 'It says "who’s there?" before anyone knocks. Then someone knocks.', [{ t: 'survive', until: 120 }, { t: 'visit', room: 'hall' }], ['night', 'knock', 'whisper']),
        C('Chop', 'It is plucking its chest. Better food, better days.', [{ t: 'cook', n: 1 }, { t: 'cure' }], ['sick']),
        C('Recording', 'It recites a phone number in a woman’s voice. The number is written inside the kitchen cupboard.', [{ t: 'find', spot: 'kitchen_fridge', item: 'A phone number, scratched into wood' }, { t: 'stat', s: 'bond', v: 65 }], ['night', 'tv']),
        C('Last Words', 'Tonight it will say the last thing its first owner said. Stay and listen.', [{ t: 'survive', until: 360 }, { t: 'stat', s: 'bond', v: 85 }], ['night', 'figure', 'blackout'])
      ], ending: '"Don’t let it in," the parrot says, gently, in the voice. Then, in your voice: "I won’t." Then it asks for a peanut.' },
    squirrel: { title: 'Hoard', intro: 'The squirrel fell down the chimney in autumn and decided to stay. It hides food everywhere. It also hides other things.',
      chapters: [
        C('Settling In', 'Food, water, something to climb.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'buy', c: 'toy' }, { t: 'care', a: 'play', n: 1 }]),
        C('Caches', 'You find acorns in your shoes. And in the couch: a wedding ring.', [{ t: 'find', spot: 'living_couch', item: 'Wedding ring, inscribed "M. 1962"' }, { t: 'care', a: 'groom', n: 1 }], ['whisper']),
        C('Under the Floor', 'It digs at the hallway floorboards all night.', [{ t: 'survive', until: 240 }, { t: 'visit', room: 'hall' }], ['night', 'figure', 'blackout']),
        C('Bones', 'Its jaw trembles. Too many nuts, no calcium.', [{ t: 'cure' }, { t: 'cook', n: 1 }], ['sick']),
        C('What It Buried', 'The last cache is in the pet room corner. It is waiting for you to dig it up.', [{ t: 'find', spot: 'pet_corner', item: 'A box of teeth, labelled by year' }, { t: 'stat', s: 'bond', v: 80 }, { t: 'sleep' }], ['night', 'knock', 'slam'])
      ], ending: 'You bury the box in the yard. The squirrel plants an acorn on top. By spring it is a tree, and nothing knocks anymore.' },
    mouse: { title: 'Small Hours', intro: 'You bought one mouse. You hear many. The pet shop said that is normal for an old house. It is not normal that they hum.',
      chapters: [
        C('One Mouse', 'Set up the cage properly. Feed and clean.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'clean', n: 1 }, { t: 'buy', c: 'toy' }]),
        C('Humming', 'At 2 AM the walls hum. Your mouse hums back.', [{ t: 'survive', until: 150 }, { t: 'visit', room: 'pet' }], ['night', 'whisper']),
        C('Sick', 'Red stains around its eyes.', [{ t: 'cure' }, { t: 'stat', s: 'hygiene', v: 70 }], ['sick']),
        C('Nest', 'Behind the wardrobe: a nest made of shredded letters.', [{ t: 'find', spot: 'bed_wardrobe', item: 'Shredded letter: "they keep the house alive"' }, { t: 'cook', n: 1 }], ['night', 'tv', 'figure']),
        C('Quiet', 'Tonight the humming stops. Stay with your mouse until it starts again.', [{ t: 'survive', until: 360 }, { t: 'stat', s: 'bond', v: 70 }], ['night', 'blackout', 'knock'])
      ], ending: 'The humming returns at dawn, softer. Your mouse curls up and sleeps. The house, it seems, is breathing again.' },
    rat: { title: 'The King', intro: 'Rats are clever, social, affectionate. Yours sits very still and listens to the walls. It is waiting for someone.',
      chapters: [
        C('Friends', 'Rats need attention. Lots of it.', [{ t: 'care', a: 'pet', n: 3 }, { t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'play', n: 1 }]),
        C('Knots', 'Its tail is knotted. Tightly. You did not do that.', [{ t: 'care', a: 'groom', n: 2 }, { t: 'visit', room: 'bath' }], ['night', 'whisper']),
        C('Court', 'Tonight dozens of tiny scratches circle the house. Your rat chitters orders.', [{ t: 'survive', until: 240 }, { t: 'light', room: 'pet' }], ['night', 'figure', 'blackout']),
        C('Breathing', 'It is wheezing.', [{ t: 'cure' }, { t: 'cook', n: 1 }], ['sick']),
        C('Crowned', 'Under the kitchen table, something waits: a ring of knotted tails, empty. A seat.', [{ t: 'find', spot: 'kitchen_table', item: 'An empty ring of knotted tails' }, { t: 'stat', s: 'bond', v: 85 }, { t: 'sleep' }], ['night', 'knock'])
      ], ending: 'Your rat refuses the throne. It climbs into your hood instead. The scratching in the walls bows away into silence.' },
    fish: { title: 'Still Water', intro: 'The tank was already in the house. The fish was already in the tank. The water should not still be clean after a year empty. It is.',
      chapters: [
        C('Cycle', 'Test the water, feed, aerate.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'clean', n: 1 }, { t: 'buy', c: 'toy' }]),
        C('Reflection', 'In the glass, the room is reflected. There is someone standing behind you in it.', [{ t: 'visit', room: 'pet' }, { t: 'survive', until: 120 }], ['night', 'figure']),
        C('White Spots', 'The fish is covered in white spots.', [{ t: 'cure' }, { t: 'stat', s: 'hygiene', v: 75 }], ['sick']),
        C('Drain', 'The bathtub fills on its own at night. With tank water.', [{ t: 'find', spot: 'bath_tub', item: 'Aquarium gravel in the drain' }, { t: 'cook', n: 1 }], ['night', 'whisper', 'blackout']),
        C('Surface', 'Tonight the fish will not stop staring at the surface. Stay until morning. Do not look at the glass.', [{ t: 'survive', until: 360 }, { t: 'stat', s: 'health', v: 85 }], ['night', 'knock', 'tv'])
      ], ending: 'At dawn the reflection in the tank is just the room, and just you. The fish swims a slow, ordinary circle. You change the water anyway.' },
    hamster: { title: 'The Wheel', intro: 'The hamster runs all night. That is normal. The wheel keeps spinning when the hamster is asleep. That is not.',
      chapters: [
        C('Burrow', 'Deep bedding, a wheel, food.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'buy', c: 'toy' }, { t: 'care', a: 'clean', n: 1 }]),
        C('Spinning', 'Watch the wheel at 1 AM.', [{ t: 'visit', room: 'pet' }, { t: 'survive', until: 90 }], ['night', 'whisper']),
        C('Hoard', 'Its cheeks are full of something hard. Teeth? Buttons. Your buttons.', [{ t: 'find', spot: 'pet_corner', item: 'A cheek-pouch of tiny buttons' }, { t: 'care', a: 'play', n: 2 }], ['tv']),
        C('Wet Tail', 'It is hunched and wet.', [{ t: 'cure' }, { t: 'cook', n: 1 }], ['sick', 'knock']),
        C('Stop', 'Tonight the wheel spins faster. Keep your hamster happy and the lights on.', [{ t: 'light', room: 'pet' }, { t: 'survive', until: 360 }, { t: 'stat', s: 'bond', v: 70 }], ['night', 'figure', 'blackout'])
      ], ending: 'At sunrise the wheel slows and stops. Your hamster climbs on, runs three steps, falls asleep. Things are only as strange as you let them be.' },
    snake: { title: 'Shed', intro: 'The snake is one metre long. The shed skin you found in the bathroom this morning is four.',
      chapters: [
        C('Enclosure', 'Heat, humidity, a hide.', [{ t: 'buy', c: 'toy' }, { t: 'care', a: 'water', n: 2 }, { t: 'care', a: 'play', n: 1 }]),
        C('Feeding Day', 'Thaw properly. Offer with tongs.', [{ t: 'care', a: 'feed', n: 1 }, { t: 'cook', n: 1 }]),
        C('Skins', 'There is another skin under the bed. Bigger.', [{ t: 'find', spot: 'bed_under', item: 'A shed skin, still warm' }, { t: 'survive', until: 200 }], ['night', 'whisper', 'figure']),
        C('Stuck', 'Your snake cannot shed its own skin.', [{ t: 'cure' }, { t: 'stat', s: 'thirst', v: 70 }], ['sick']),
        C('Molt', 'Tonight something large sheds in the walls. Keep your snake warm and stay awake.', [{ t: 'stat', s: 'fun', v: 70 }, { t: 'survive', until: 360 }], ['night', 'blackout', 'knock', 'slam'])
      ], ending: 'In the morning there is one last skin in the hallway, human-shaped, empty. Your snake flicks its tongue at it, unimpressed.' },
    chinchilla: { title: 'Dust', intro: 'Chinchillas bathe in fine dust. Yours rolls in it every evening. Every morning the dust in the bath shows handprints.',
      chapters: [
        C('Velvet', 'Hay, pellets, a dust bath.', [{ t: 'care', a: 'feed', n: 2 }, { t: 'care', a: 'clean', n: 1 }, { t: 'buy', c: 'care' }]),
        C('Prints', 'Look at the dust bath in the morning.', [{ t: 'find', spot: 'pet_corner', item: 'Small handprints in the dust' }, { t: 'care', a: 'play', n: 2 }], ['night', 'whisper']),
        C('Heat', 'The heating turned itself up. Chinchillas cannot handle heat.', [{ t: 'cure' }, { t: 'stat', s: 'health', v: 75 }], ['sick']),
        C('Hay Nest', 'Make it something special.', [{ t: 'cook', n: 1 }, { t: 'stat', s: 'bond', v: 60 }], ['tv', 'knock']),
        C('Footprints', 'Tonight there will be footprints through the whole house. Follow them with the chinchilla safe in its cage.', [{ t: 'visit', room: 'bedroom' }, { t: 'survive', until: 360 }, { t: 'stat', s: 'bond', v: 80 }], ['night', 'figure', 'blackout'])
      ], ending: 'The footprints end at your bed, on your side. The chinchilla sneezes a puff of dust, and the prints blow away like they were never there.' }
  };
})(window.K);
