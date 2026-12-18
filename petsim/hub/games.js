// Game catalogue for the PetSim hub.
// To add a game: copy its build to games/<slug>/index.html, add a screenshot at
// games/<slug>/screenshot.png, then add an entry below.
window.PETSIM_GAMES = [
  {
    slug: 'nightkeeper',
    title: 'Night Keeper',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1',
    tagline: 'A first-person horror pet simulator: look after your animals through the night.',
    tags: ['Pet Simulator', 'Horror', '3D', 'First Person', 'Mobile Friendly'],
    about: [
      'Night Keeper is a first-person horror pet simulator. You walk through a dark house, feed, comfort and care for your pets, and try to keep them (and yourself) safe as the night goes on. Every animal, fur coat, room and sound is generated in code, with no asset files.',
      'There are 262 animals to adopt: 100 cat breeds, 100 dog breeds and 62 other kinds. Modes are Story (14 campaigns), Sandbox and Vet Mode, a night clinic where you diagnose cases. You can shop on the bedroom laptop and cook 24 home-made meals at the stove. Graphics presets run from Potato to Super Computer. Controls: WASD to move, Shift to run, mouse to look, E to interact, F for the flashlight, I for inventory. Touch controls are supported.'
    ],
    facts: [
      ['Animals', '262 (100 cats, 100 dogs, 62 others)'],
      ['Modes', 'Story, Sandbox, Vet Mode'],
      ['Engine', 'three.js'],
      ['Needs internet', 'First load (three.js)']
    ]
  },
  {
    slug: 'critter-haven',
    title: 'Critter Haven',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1',
    tagline: 'A hands-on 3D pet simulator with 394 breeds, built from code alone.',
    tags: ['Pet Simulator', '3D', 'Animals', 'Mobile Friendly'],
    about: [
      'Critter Haven is a self-contained 3D pet simulator that runs in any modern browser on desktop or phone. The 3D engine, fur shader, animal models, world and sounds are all generated in code, with no libraries or downloads.',
      'It has 23 animal types and 394 breeds. Every care action is played out in 3D, including pouring kibble, bathing, brushing and nail clipping. Modes are Sandbox, Story (23 storylines), Vet Clinic, and Pet Parade, a Lemmings-style puzzle mode. There is also a pet store, a kitchen with 30 home-made recipes, 500 toys, 500 beds and 500 costumes.'
    ],
    facts: [
      ['Animal types', '23'],
      ['Breeds and species', '394'],
      ['Engine', 'Custom WebGL2'],
      ['Needs internet', 'No, works offline']
    ]
  },
  {
    slug: 'petverse3d',
    title: 'PetVerse',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1 (v1.0.0)',
    tagline: 'A browser pet simulator where every animal is generated in code.',
    tags: ['Pet Simulator', '3D', 'Animals', 'Mobile Friendly'],
    about: [
      'PetVerse is a pet simulator that runs in the browser. Every animal is generated in code, so there are no model files to download.',
      'The Release 1 build covers 28 species and 418 breeds in its encyclopedia. It includes zoom controls with an on-screen camera pad, a full mobile mode with touch controls, and a splash screen.'
    ],
    facts: [
      ['Species', '28'],
      ['Breeds', '418'],
      ['Engine', 'three.js'],
      ['Needs internet', 'First load (three.js from a CDN)']
    ]
  },
  {
    slug: 'zoogarden',
    title: 'Zoo Garden',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1',
    tagline: 'An exotic pet simulator with 301 animals across 36 species.',
    tags: ['Pet Simulator', '3D', 'Exotic Animals', 'Mobile Friendly'],
    about: [
      'Zoo Garden is a 3D pet simulator that runs entirely in the browser. Every animal, fur coat, texture and habitat is generated at runtime by a custom WebGL2 engine.',
      'The default Exotic Only Edition has 36 species, including primates, reptiles, fish and small mammals. A Complete Edition adds 100 cat breeds. Release 1 adds laser pointer play, 500 toys, 500 pet beds, 500 costumes and accessories, and 20 behaviour attributes.'
    ],
    facts: [
      ['Animals', '301 (Exotic Only Edition)'],
      ['Species', '36'],
      ['Engine', 'Custom WebGL2'],
      ['Needs internet', 'No, works offline']
    ]
  },
  {
    slug: 'hollow-paws',
    title: 'Hollow Paws',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1',
    tagline: 'A 3D pet simulator where every creature is a little bit cursed.',
    tags: ['Horror', 'Pet Simulator', '3D', 'Cats', 'Dogs'],
    about: [
      'Hollow Paws is a scary pet simulator. Every breed carries one of 10 scary strains, with glowing eyes, fangs, spines, extra eyes, rot, scars or burning runes.',
      'It has three modes: Sandbox, Story (a five-chapter tale for each of the 29 animal types) and Vet Mode, where you run the midnight clinic. There is also a pet store and a kitchen with 40 home-made recipes.'
    ],
    facts: [
      ['Creatures', '443'],
      ['Scary strains', '10'],
      ['Modes', 'Sandbox, Story, Vet'],
      ['Needs internet', 'First load (three.js from a CDN)']
    ]
  },
  {
    slug: 'kept',
    title: 'KEPT',
    developer: 'Jack Orville Rose Jr',
    release: 'Release 1',
    tagline: 'A first-person horror pet simulator in an old house on Hollow Lane.',
    tags: ['Horror', 'First Person', 'Pet Simulator', '3D'],
    about: [
      'You live in an old house on Hollow Lane and care for the animals there. Neglected animals change at night.',
      'Story mode has a different five-chapter story for each of the 14 animal types. Sandbox is free to play, and the vet mode has you running night shifts at the clinic. A horror director controls dread, flickers, knocks and power cuts, and it can be set to Off, Mild or Full.'
    ],
    facts: [
      ['Animals', '100 cat breeds, 100 dog breeds, 159 variants'],
      ['Horror level', 'Off, Mild or Full'],
      ['Engine', 'three.js'],
      ['Needs internet', 'First load (or a local vendor copy)']
    ]
  },
  {
    slug: 'pocket-paws',
    title: 'Pocket Paws Island',
    developer: 'Jack Orville Rose Jr',
    release: 'Official Release 1.0',
    tagline: 'A cozy, cartoon-style 3D pet life sim.',
    tags: ['Cozy', 'Pet Simulator', '3D', 'Mobile Friendly'],
    about: [
      'Pocket Paws Island is a cozy, cartoon-style 3D pet life sim that runs in the browser with no build step.',
      'You can walk around as your pet, and every care action is hands-on and animated. Vet visits start in a clinic waiting room, and the Pet-o-pedia has real-world facts on all 29 animal types and 396 breeds and kinds. Add ?nosplash to the URL to skip the splash screen.'
    ],
    facts: [
      ['Animal types', '29'],
      ['Breeds and kinds', '396'],
      ['Engine', 'three.js'],
      ['Needs internet', 'First load (three.js and fonts)']
    ]
  },
  {
    slug: 'pawprint2026',
    title: 'PawPrint',
    developer: 'Jack Orville Rose Jr',
    release: 'Official Release 1.0',
    tagline: 'A hands-on 3D virtual pet simulator for desktop and mobile.',
    tags: ['Pet Simulator', '3D', 'Exotic Animals', 'Mobile Friendly'],
    about: [
      'PawPrint is a hands-on 3D virtual pet simulator with 427 animals across 30 species, from cats and dogs to primates, reptiles, farm animals and fish.',
      'You can place bowls, pour water, throw balls, lure-train and cook. Modes include Story, Sandbox, Classic Care and Vet Mode, and there is an animal encyclopedia, achievements, minigames and a day and night cycle with weather and seasons. Progress saves automatically in your browser.'
    ],
    facts: [
      ['Animals', '427'],
      ['Species', '30'],
      ['Engine', 'three.js'],
      ['Needs internet', 'First load (three.js and fonts)']
    ]
  }
];
